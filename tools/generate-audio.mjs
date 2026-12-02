#!/usr/bin/env node
/**
 * Pre-records every phrase the app can speak (src/audio/phrases.ts) with a cloud Malayalam voice,
 * so the app can read aloud on any device — Mac, iPad, Windows — even offline.
 *
 *   npm run audio              record new/changed phrases (existing files are reused)
 *   npm run audio -- --list    show available ml-IN voices and exit
 *   npm run audio -- --dry-run show what would be recorded, without calling the service
 *   npm run audio -- --prune   also delete audio files that are no longer used
 *
 * Credentials go in .env.local (git-ignored). Use one of:
 *   GOOGLE_TTS_API_KEY=...                      Google Cloud Text-to-Speech (API key with the TTS API enabled)
 *   AZURE_SPEECH_KEY=...  AZURE_SPEECH_REGION=centralindia    Azure AI Speech
 * Optional: TTS_VOICE=<voice name> to use a different voice (default: the project's chosen voice below).
 *
 * Output: public/audio/<hash>.mp3 (words, sentences) or <hash>.wav (single letters) and
 * src/audio/manifest.json (phrase → file).
 *
 * Letters that have an example word are read with it ("അ, അമ്മ"), as the alphabet is taught.
 * Single letters are recorded as WAV so each clip can be checked: cloud voices sometimes return near-silent
 * audio for a lone letter. Silent clips are retried, then recorded as "X, X" (said twice), which is reliable.
 */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const audioDir = join(root, 'public/audio');
const manifestPath = join(root, 'src/audio/manifest.json');
const args = new Set(process.argv.slice(2));

// ---------- config ----------
function loadEnvFile(file) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
loadEnvFile(join(root, '.env.local'));
loadEnvFile(join(root, '.env'));

const env = process.env;

/** Speaking speed: words and sentences a little slower than normal; letters slower still so long vowels
 *  (ആ ഈ ഊ ഏ ഓ) are clearly long. */
const RATE = { normal: 0.85, letter: 0.6 };

const google = {
  name: 'google',
  // Chosen by listening to samples; keep it so re-runs match the existing recordings.
  defaultVoice: 'ml-IN-Chirp3-HD-Sulafat',
  configured: () => !!env.GOOGLE_TTS_API_KEY,
  async voices() {
    const r = await fetch(`https://texttospeech.googleapis.com/v1/voices?languageCode=ml-IN&key=${env.GOOGLE_TTS_API_KEY}`);
    if (!r.ok) throw new Error(`Google voices: ${r.status} ${await r.text()}`);
    const { voices = [] } = await r.json();
    return voices.map((v) => ({ name: v.name, gender: v.ssmlGender }));
  },
  // Prefer the most natural voice families
  rank: (v) => ['Chirp3-HD', 'Chirp-HD', 'Neural2', 'Wavenet', 'Standard'].findIndex((k) => v.name.includes(k)),
  async synthesize(text, voice, format, rate = RATE.normal) {
    const encoding = format === 'wav' ? { audioEncoding: 'LINEAR16', sampleRateHertz: 16000 } : { audioEncoding: 'MP3' };
    const body = (withRate) => JSON.stringify({
      input: { text },
      voice: { languageCode: 'ml-IN', name: voice },
      audioConfig: { ...encoding, ...(withRate ? { speakingRate: rate } : {}) },
    });
    const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${env.GOOGLE_TTS_API_KEY}`;
    let r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body(true) });
    // Some voice families don't accept speakingRate; retry at normal speed.
    if (r.status === 400) r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body(false) });
    if (!r.ok) throw Object.assign(new Error(`Google synthesize: ${r.status} ${await r.text()}`), { status: r.status });
    return Buffer.from((await r.json()).audioContent, 'base64');
  },
};

const azure = {
  name: 'azure',
  defaultVoice: 'ml-IN-SobhanaNeural',
  configured: () => !!env.AZURE_SPEECH_KEY && !!env.AZURE_SPEECH_REGION,
  async voices() {
    const r = await fetch(`https://${env.AZURE_SPEECH_REGION}.tts.speech.microsoft.com/cognitiveservices/voices/list`, {
      headers: { 'Ocp-Apim-Subscription-Key': env.AZURE_SPEECH_KEY },
    });
    if (!r.ok) throw new Error(`Azure voices: ${r.status} ${await r.text()}`);
    return (await r.json()).filter((v) => v.Locale === 'ml-IN').map((v) => ({ name: v.ShortName, gender: v.Gender.toUpperCase() }));
  },
  rank: (v) => (v.name.includes('Neural') ? 0 : 1),
  async synthesize(text, voice, format, rate = RATE.normal) {
    const esc = text.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]);
    const ssml = `<speak version="1.0" xml:lang="ml-IN"><voice name="${voice}"><prosody rate="${Math.round((rate - 1) * 100)}%">${esc}</prosody></voice></speak>`;
    const r = await fetch(`https://${env.AZURE_SPEECH_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': env.AZURE_SPEECH_KEY,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': format === 'wav' ? 'riff-16khz-16bit-mono-pcm' : 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'kanikkonna-companion',
      },
      body: ssml,
    });
    if (!r.ok) throw Object.assign(new Error(`Azure synthesize: ${r.status} ${await r.text()}`), { status: r.status });
    return Buffer.from(await r.arrayBuffer());
  },
};

// ---------- phrases (loaded from the app's own TypeScript data) ----------
async function loadPhrases() {
  const vite = await createServer({ root, logLevel: 'error', server: { middlewareMode: true }, appType: 'custom' });
  try {
    const { phraseList } = await vite.ssrLoadModule('/src/audio/phrases.ts');
    const { aksharas } = await vite.ssrLoadModule('/src/lib/akshara.ts');
    // `spoken` can differ from `text`: a letter is read with its example word ("അ, അമ്മ").
    return phraseList().map((p) => ({ ...p, single: aksharas(p.text).length === 1 }));
  } finally {
    await vite.close();
  }
}

const fileFor = (voice, text, ext) => `${createHash('sha1').update(`${voice}\n${text}`).digest('hex').slice(0, 16)}.${ext}`;

/** Loudness (RMS) of a 16-bit PCM WAV file; near-silent clips measure well under 800. */
function wavLoudness(buf) {
  let off = 12;
  while (off + 8 <= buf.length) {
    const id = buf.toString('ascii', off, off + 4);
    const size = buf.readUInt32LE(off + 4);
    if (id === 'data') {
      const end = Math.min(buf.length, off + 8 + size);
      let sum = 0, n = 0;
      for (let i = off + 8; i + 1 < end; i += 2, n++) sum += buf.readInt16LE(i) ** 2;
      return n ? Math.sqrt(sum / n) : 0;
    }
    off += 8 + size + (size % 2);
  }
  return 0;
}
const MIN_LOUDNESS = 800;

/** Record a phrase; single letters are checked for silence and re-tried. */
async function record(provider, voice, { text, spoken, single }) {
  if (!single) return withRetry(() => provider.synthesize(spoken, voice, 'mp3', RATE.normal));
  const fallback = spoken === text ? `${text}, ${text}` : spoken;
  const attempts = [spoken, spoken, spoken, spoken, fallback, fallback, fallback];
  for (const say of attempts) {
    const audio = await withRetry(() => provider.synthesize(say, voice, 'wav', RATE.letter));
    if (wavLoudness(audio) >= MIN_LOUDNESS) return audio;
  }
  throw new Error('voice returned silent audio every time');
}

async function withRetry(fn, tries = 4) {
  for (let i = 1; ; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i >= tries || ![429, 500, 502, 503, 504].includes(e.status)) throw e;
      await new Promise((r) => setTimeout(r, 1000 * 2 ** i));
    }
  }
}

async function main() {
  const phrases = await loadPhrases();
  const provider = [google, azure].find((p) => p.configured());

  if (!provider) {
    if (args.has('--dry-run')) {
      console.log(`${phrases.length} phrases would be recorded:\n` + phrases.map((p) => p.spoken).join('\n'));
      return;
    }
    console.error(
      'No text-to-speech credentials found.\n' +
        'Create .env.local in the project folder with either:\n' +
        '  GOOGLE_TTS_API_KEY=your-key\n' +
        'or\n' +
        '  AZURE_SPEECH_KEY=your-key\n  AZURE_SPEECH_REGION=centralindia\n',
    );
    process.exit(1);
  }

  const voices = await provider.voices();
  if (!voices.length) throw new Error(`${provider.name} returned no ml-IN voices`);
  if (args.has('--list')) {
    console.log(voices.map((v) => `${v.name}  (${v.gender})`).join('\n'));
    return;
  }

  const ranked = voices
    .filter((v) => provider.rank(v) >= 0)
    .sort((a, b) => provider.rank(a) - provider.rank(b) || (a.gender === 'FEMALE' ? -1 : 1) - (b.gender === 'FEMALE' ? -1 : 1));
  const preferred = env.TTS_VOICE || provider.defaultVoice;
  const voice = voices.some((v) => v.name === preferred) && preferred ? preferred : ranked[0]?.name || voices[0].name;
  if (env.TTS_VOICE && voice !== env.TTS_VOICE) throw new Error(`Voice ${env.TTS_VOICE} not found. Run with --list to see options.`);

  const files = {};
  const todo = [];
  for (const phrase of phrases) {
    // The file name covers everything that changes the audio, so changes trigger a re-recording.
    const file = phrase.single
      ? fileFor(voice, `rate=${RATE.letter}\n${phrase.spoken}`, 'wav')
      : fileFor(voice, phrase.spoken, 'mp3');
    files[phrase.text] = file;
    if (!existsSync(join(audioDir, file))) todo.push({ ...phrase, file });
  }
  console.log(`${provider.name} · ${voice} · ${phrases.length} phrases, ${todo.length} to record`);

  if (args.has('--dry-run')) {
    todo.forEach((t) => console.log('  ' + t.spoken));
    return;
  }

  let done = 0;
  const failed = [];
  const queue = todo.slice();
  const worker = async () => {
    for (let job; (job = queue.shift()); ) {
      try {
        const audio = await record(provider, voice, job);
        writeFileSync(join(audioDir, job.file), audio);
      } catch (e) {
        failed.push(job.text);
        delete files[job.text];
        console.error(`\n  ✗ ${job.text}: ${e.message.slice(0, 200)}`);
      }
      process.stdout.write(`\r  recorded ${++done}/${todo.length}`);
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  if (todo.length) process.stdout.write('\n');

  writeFileSync(manifestPath, JSON.stringify({ voice: `${provider.name}:${voice}`, files }, null, 2) + '\n');
  console.log(`Wrote ${Object.keys(files).length} entries to src/audio/manifest.json`);

  if (args.has('--prune')) {
    const keep = new Set(Object.values(files));
    const stale = readdirSync(audioDir).filter((f) => /\.(mp3|wav)$/.test(f) && !keep.has(f));
    stale.forEach((f) => unlinkSync(join(audioDir, f)));
    console.log(`Pruned ${stale.length} unused file(s)`);
  }
  if (failed.length) {
    console.error(`${failed.length} phrase(s) failed; run again to retry them.`);
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
