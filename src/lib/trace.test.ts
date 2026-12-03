import { describe, expect, it } from 'vitest';
import { scoreTrace, starsFor, traceFeedback } from './trace';

/** A 20×20 grid with a vertical bar (columns 8–11) as the "letter". */
const W = 20;
const grid = (fill: (x: number, y: number) => boolean) => Uint8Array.from({ length: W * W }, (_, i) => (fill(i % W, Math.floor(i / W)) ? 1 : 0));
const letter = grid((x) => x >= 8 && x <= 11);
const near = grid((x) => x >= 6 && x <= 13);

describe('scoreTrace', () => {
  it('gives 3 stars for a careful trace', () => {
    const r = scoreTrace(letter, near, grid((x) => x >= 7 && x <= 12));
    expect(r.coverage).toBe(1);
    expect(r.accuracy).toBe(1);
    expect(r.stars).toBe(3);
  });

  it('scores a half-finished trace lower and marks the missed half', () => {
    const r = scoreTrace(letter, near, grid((x, y) => x >= 8 && x <= 11 && y < 10));
    expect(r.coverage).toBe(0.5);
    expect(r.stars).toBe(2);
    expect(r.missed.reduce((a, b) => a + b, 0)).toBe(40);
  });

  it('gives no stars for scribbling over the whole box, even though it covers the letter', () => {
    const r = scoreTrace(letter, near, grid(() => true));
    expect(r.coverage).toBe(1);
    expect(r.accuracy).toBeCloseTo(0.4);
    expect(r.stars).toBe(0);
    expect(r.miss).toBe('off');
  });

  it('gives no stars and says try again when the ink misses the letter', () => {
    const r = scoreTrace(letter, near, grid((x) => x <= 3));
    expect(r.coverage).toBe(0);
    expect(r.stars).toBe(0);
    expect(traceFeedback(r).en).toMatch(/Try again/);
  });

  it('gives one star for a real but rough attempt', () => {
    const r = scoreTrace(letter, near, grid((x, y) => x >= 8 && x <= 11 && y < 5));
    expect(r.stars).toBe(1);
    expect(traceFeedback(r).en).toMatch(/Good start/);
  });

  it('asks for more ink when almost nothing was drawn', () => {
    const r = scoreTrace(letter, near, grid((x, y) => x === 9 && y < 2));
    expect(r.stars).toBe(0);
    expect(traceFeedback(r).en).toMatch(/first/);
  });
});

describe('starsFor and traceFeedback', () => {
  it('maps scores to stars', () => {
    expect([0, 0.29, 0.3, 0.54, 0.55, 0.79, 0.8, 1].map(starsFor)).toEqual([0, 0, 1, 1, 2, 2, 3, 3]);
  });

  it('points at the right problem', () => {
    expect(traceFeedback({ stars: 2, coverage: 0.9, accuracy: 0.5 }).en).toMatch(/closer/);
    expect(traceFeedback({ stars: 2, coverage: 0.5, accuracy: 0.9 }).en).toMatch(/orange/);
  });
});
