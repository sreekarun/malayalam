import { describe, expect, it } from 'vitest';
import { lessons } from '../data/lessons';
import { parseScope, picKey, withPictures, wordsFor } from './words';

describe('wordsFor', () => {
  it('returns one lesson’s words', () => {
    expect(wordsFor(2)).toBe(lessons[1].words);
  });

  it('returns all words without duplicates', () => {
    const all = wordsFor('all').map((w) => w.ml);
    expect(new Set(all).size).toBe(all.length);
    expect(all.length).toBeGreaterThan(80);
  });
});

describe('withPictures', () => {
  it('drops words without a picture and repeated emoji', () => {
    const ws = withPictures(wordsFor('all'));
    expect(ws.every((w) => w.pic != null)).toBe(true);
    const keys = ws.map(picKey);
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe('parseScope', () => {
  it('accepts lesson ids and "all" only', () => {
    expect(parseScope('3')).toBe(3);
    expect(parseScope('all')).toBe('all');
    expect(parseScope('9')).toBeNull();
    expect(parseScope(undefined)).toBeNull();
  });
});
