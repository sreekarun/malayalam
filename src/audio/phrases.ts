/* Every piece of Malayalam text the app can read aloud.
 * tools/generate-audio.mjs records one audio file per phrase; keep this in sync when adding
 * new things to tap. (A unit test checks the games only speak phrases from this list.)
 */
import { alphabet } from '../data/alphabet';
import { plurals, riddles, sounds } from '../data/extras';
import { lessons } from '../data/lessons';

export const normalize = (text: string) => text.trim().replace(/\s+/g, ' ');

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

  return [...out];
}
