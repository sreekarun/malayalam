/* Reading Malayalam aloud.
 *
 * 1. Pre-recorded audio (public/audio/*.mp3, listed in src/audio/manifest.json) — works on every device.
 *    Generate it with `npm run audio` (see tools/generate-audio.mjs).
 * 2. Otherwise the device's own Malayalam text-to-speech voice, if it has one.
 */
import manifest from '../audio/manifest.json';
import { normalize } from '../audio/phrases';

const recordings: Record<string, string> = manifest.files;
const audioBase = `${import.meta.env.BASE_URL}audio/`;

// ---------- device voice (fallback) ----------
let voice: SpeechSynthesisVoice | null = null;
const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

function findVoice() {
  voice = speechSynthesis.getVoices().find((v) => /^ml/i.test(v.lang)) ?? null;
}
if (ttsSupported) {
  findVoice();
  speechSynthesis.addEventListener('voiceschanged', findVoice);
}

// ---------- playback ----------
let current: HTMLAudioElement | null = null;

export const recordingCount = (): number => Object.keys(recordings).length;
export const hasRecording = (text: string): boolean => normalize(text) in recordings;
export const hasMalayalamVoice = (): boolean => voice != null;
/** Whether tapping text will produce any sound on this device. */
export const canSpeak = (): boolean => recordingCount() > 0 || hasMalayalamVoice();

/** Read the text aloud; returns false when there is no recording and no device voice. */
export function speak(text: string): boolean {
  stopSpeaking();
  const file = recordings[normalize(text)];
  if (file) {
    current = new Audio(audioBase + file);
    current.play().catch(() => {
      /* autoplay blocked or file missing — nothing useful to do */
    });
    return true;
  }
  if (!ttsSupported || !voice) return false;
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = 0.8;
  speechSynthesis.speak(u);
  return true;
}

export function stopSpeaking() {
  if (current) {
    current.pause();
    current = null;
  }
  if (ttsSupported) speechSynthesis.cancel();
}
