import { describe, expect, it } from 'vitest';
import { lessons } from '../data/lessons';
import { buildRounds, memoryDeck, quizMakers } from '../games/questions';
import { allPhrases, normalize } from './phrases';
import manifest from './manifest.json';

const phrases = new Set(allPhrases());
const scopes = [...lessons.map((l) => l.id), 'all' as const];

describe('allPhrases', () => {
  it('has no duplicates or blanks', () => {
    const list = allPhrases();
    expect(new Set(list).size).toBe(list.length);
    expect(list.every((p) => p.length > 0 && p === normalize(p))).toBe(true);
  });

  it('covers everything the games read aloud', () => {
    for (let run = 0; run < 10; run++) {
      for (const scope of scopes) {
        for (const make of Object.values(quizMakers)) for (const q of make(scope)) expect(phrases).toContain(q.say);
        for (const r of buildRounds(scope)) expect(phrases).toContain(r.word.ml);
        for (const c of memoryDeck(scope)) expect(phrases).toContain(c.word.ml);
      }
    }
  });
});

describe('audio manifest', () => {
  it('only lists known phrases and audio files', () => {
    for (const [text, file] of Object.entries(manifest.files as Record<string, string>)) {
      expect(phrases).toContain(text);
      expect(file).toMatch(/^[0-9a-f]{16}\.(mp3|wav)$/);
    }
  });
});
