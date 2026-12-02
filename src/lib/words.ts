import { lessonById, lessons } from '../data/lessons';
import type { Scope, Word } from '../types';

/** Words for one lesson, or every lesson's words (deduplicated) for scope 'all'. */
export function wordsFor(scope: Scope): Word[] {
  if (scope !== 'all') return lessonById(scope)?.words ?? [];
  const seen = new Set<string>();
  return lessons.flatMap((l) => l.words).filter((w) => !seen.has(w.ml) && (seen.add(w.ml), true));
}

/** A key that is equal for words showing the same emoji (drawings are unique per word). */
export const picKey = (w: Word): string => (typeof w.pic === 'string' ? w.pic : `svg:${w.ml}`);

/** Words that have a picture, with at most one word per picture so quiz options never look alike. */
export function withPictures(words: Word[]): Word[] {
  const seen = new Set<string>();
  return words.filter((w) => w.pic != null && !seen.has(picKey(w)) && (seen.add(picKey(w)), true));
}

/** Parse a route's scope segment: a lesson id or 'all'. */
export function parseScope(value: string | undefined): Scope | null {
  if (value === 'all') return 'all';
  return value && lessonById(value) ? Number(value) : null;
}
