import { describe, expect, it } from 'vitest';
import { lessons } from '../data/lessons';
import { plurals } from '../data/extras';
import { aksharas } from './akshara';

describe('aksharas', () => {
  it.each([
    ['പട്ടം', ['പ', 'ട്ടം']],
    ['വാതിൽ', ['വാ', 'തി', 'ൽ']],
    ['അച്ഛൻ', ['അ', 'ച്ഛ', 'ൻ']],
    ['നക്ഷത്രം', ['ന', 'ക്ഷ', 'ത്രം']],
    ['കുപ്പായം', ['കു', 'പ്പാ', 'യം']],
    ['ബക്കറ്റ്', ['ബ', 'ക്ക', 'റ്റ്']],
    ['ഗ്ലാസ്', ['ഗ്ലാ', 'സ്']],
    ['ദുഃഖം', ['ദുഃ', 'ഖം']],
  ])('splits %s', (word, expected) => {
    expect(aksharas(word)).toEqual(expected);
  });

  it('round-trips every word in the app', () => {
    const words = [...lessons.flatMap((l) => l.words.map((w) => w.ml)), ...plurals.map((p) => p.many)];
    for (const w of words) expect(aksharas(w).join('')).toBe(w);
  });
});
