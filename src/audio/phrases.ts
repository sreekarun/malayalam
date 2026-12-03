/* Every piece of Malayalam text the app can read aloud.
 * tools/generate-audio.mjs records one audio file per phrase; keep this in sync when adding
 * new things to tap. (A unit test checks the games only speak phrases from this list.)
 */
import { alphabet } from '../data/alphabet';
import { plurals, riddles, sounds } from '../data/extras';
import { lessons } from '../data/lessons';
import { trivia } from '../data/trivia';

export const normalize = (text: string) => text.trim().replace(/\s+/g, ' ');

const exampleFor = new Map(alphabet.filter((a) => a.example).map((a) => [a.letter, a.example as string]));

/**
 * What the recording actually says for a phrase. A lone letter is read with its example word
 * ("അ, അമ്മ") — the way the alphabet is taught, and voices pronounce a letter far more reliably in context.
 */
export function spokenFor(text: string): string {
  const example = exampleFor.get(text);
  return example ? `${text}, ${example}` : text;
}

export function allPhrases(): string[] {
  const out = new Set<string>();
  const add = (t: string | null | undefined) => t && out.add(normalize(t));

  for (const l of lessons) {
    l.words.forEach((w) => add(w.ml));
    l.read.forEach((r) => add(r.ml));
    l.talk.forEach((t) => add(t.ml));
    l.letters.forEach(add);
  }
  for (const a of alphabet) {
    add(a.letter);
    add(a.example);
  }
  plurals.forEach((p) => (add(p.one), add(p.many)));
  sounds.forEach((s) => (add(s.ml), add(s.sound)));
  riddles.forEach((r) => (add(r.q), add(r.answer)));
  trivia.forEach((t) => (add(t.q.ml), add(t.a.ml)));

  return [...out];
}

/** Each phrase with the text the voice should read for it. */
export const phraseList = () => allPhrases().map((text) => ({ text, spoken: spokenFor(text) }));
