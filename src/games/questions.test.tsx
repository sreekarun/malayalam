import { describe, expect, it } from 'vitest';
import { lessons } from '../data/lessons';
import { aksharas } from '../lib/akshara';
import { buildRounds, memoryDeck, memoryStars, quizMakers, QUESTIONS_PER_ROUND } from './questions';

const scopes = [...lessons.map((l) => l.id), 'all' as const];

describe.each(Object.entries(quizMakers))('%s questions', (_kind, make) => {
  it.each(scopes)('scope %s: 3 distinct options including the answer', (scope) => {
    for (let run = 0; run < 20; run++) {
      const qs = make(scope);
      expect(qs.length).toBeGreaterThan(0);
      expect(qs.length).toBeLessThanOrEqual(QUESTIONS_PER_ROUND);
      expect(new Set(qs.map((q) => q.id)).size).toBe(qs.length);
      for (const q of qs) {
        const keys = q.options.map((o) => o.key);
        expect(keys).toHaveLength(3);
        expect(new Set(keys).size).toBe(3);
        expect(keys).toContain(q.answer);
      }
    }
  });
});

describe('buildRounds', () => {
  it.each(scopes)('scope %s: tiles contain every syllable of the word', (scope) => {
    for (const r of buildRounds(scope)) {
      expect(r.parts).toEqual(aksharas(r.word.ml));
      const tileTexts = r.tiles.map((t) => t.text);
      for (const p of r.parts) expect(tileTexts).toContain(p);
      expect(r.tiles).toHaveLength(r.parts.length + 2);
    }
  });
});

describe('memoryDeck', () => {
  it.each(scopes)('scope %s: 6 pairs, each with a picture card and a word card', (scope) => {
    const deck = memoryDeck(scope);
    expect(deck).toHaveLength(12);
    for (let p = 0; p < 6; p++) {
      expect(deck.filter((c) => c.pair === p).map((c) => c.face).sort()).toEqual(['pic', 'word']);
    }
  });

  it('scores fewer stars for more moves', () => {
    expect(memoryStars(6)).toBe(6);
    expect(memoryStars(10)).toBe(4);
    expect(memoryStars(40)).toBe(2);
  });
});
