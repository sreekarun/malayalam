import { describe, expect, it } from 'vitest';
import manifest from '../audio/manifest.json';
import { normalize } from '../audio/phrases';
import { trivia } from './trivia';

describe('elephant trivia', () => {
  it('every question and answer has Malayalam and English', () => {
    for (const t of trivia) for (const s of [t.q.ml, t.q.en, t.a.ml, t.a.en]) expect(s.trim(), JSON.stringify(t)).not.toBe('');
  });
  it('every Malayalam question and answer has a recording', () => {
    const files: Record<string, string> = manifest.files;
    for (const t of trivia) for (const s of [t.q.ml, t.a.ml]) expect(files[normalize(s)], s).toBeTruthy();
  });
  it('answers are one word', () => {
    for (const t of trivia) expect(t.a.ml.split(' '), t.a.ml).toHaveLength(1);
  });
});
