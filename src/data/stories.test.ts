import { describe, expect, it } from 'vitest';
import manifest from '../audio/manifest.json';
import { normalize } from '../audio/phrases';
import { lessons } from './lessons';
import { storyScenes } from './stories';

describe('story scenes', () => {
  it('every lesson has one scene per reading line', () => {
    for (const lesson of lessons) {
      expect(storyScenes[lesson.id], `lesson ${lesson.id}`).toHaveLength(lesson.read.length);
    }
  });
  it('every story sentence has a recording', () => {
    const files: Record<string, string> = manifest.files;
    for (const lesson of lessons) for (const r of lesson.read) expect(files[normalize(r.ml)], r.ml).toBeTruthy();
  });
});
