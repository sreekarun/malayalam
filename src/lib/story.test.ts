import { describe, expect, it } from 'vitest';
import { bareWord, splitWords, wordAt } from './story';

describe('splitWords / bareWord', () => {
  it('splits on spaces and keeps punctuation on screen', () => {
    expect(splitWords(' ഉമ  പട്ടം എടുത്തു. ')).toEqual(['ഉമ', 'പട്ടം', 'എടുത്തു.']);
  });
  it('strips punctuation for lookups', () => {
    expect(bareWord('എടുത്തു.')).toBe('എടുത്തു');
    expect(bareWord('ഹായ്,')).toBe('ഹായ്');
  });
});

describe('wordAt', () => {
  const words = splitWords('ഉമ പട്ടം എടുത്തു.'); // 2 + 2 + 3 aksharas
  it('is -1 before playback and words.length after', () => {
    expect(wordAt(words, 0)).toBe(-1);
    expect(wordAt(words, 1)).toBe(3);
  });
  it('moves through words in order', () => {
    expect(wordAt(words, 0.05)).toBe(0);
    expect(wordAt(words, 0.2)).toBe(0);
    expect(wordAt(words, 0.45)).toBe(1);
    expect(wordAt(words, 0.8)).toBe(2);
    expect(wordAt(words, 0.99)).toBe(2);
  });
  it('never goes backwards', () => {
    let last = -1;
    for (let f = 0; f <= 1; f += 0.01) {
      const i = wordAt(words, f);
      expect(i).toBeGreaterThanOrEqual(last);
      last = i;
    }
  });
});
