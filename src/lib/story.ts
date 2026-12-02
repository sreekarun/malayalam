/* Word timing for read-along: which word is being said, given how far through the sentence playback is. */
import { aksharas } from './akshara';

/** Speech starts and ends with a little silence; ignore that part of the recording. */
const LEAD = 0.06;
const TAIL = 0.06;

/** Words of a sentence, as shown on screen (punctuation stays attached). */
export const splitWords = (sentence: string): string[] => sentence.trim().split(/\s+/);

/** The word without punctuation, for looking up its recording. */
export const bareWord = (word: string): string => word.replace(/[.,!?;:"'“”‘’…]/g, '');

/**
 * Index of the word being spoken at `fraction` (0–1) of the sentence, or -1 before speech starts.
 * Returns words.length once the sentence has finished. Each word's share of the time is proportional
 * to its number of aksharas (syllables), which tracks speaking time well for Malayalam.
 */
export function wordAt(words: string[], fraction: number): number {
  if (fraction <= 0) return -1;
  if (fraction >= 1) return words.length;
  const weights = words.map((w) => Math.max(1, aksharas(bareWord(w)).length));
  const total = weights.reduce((a, b) => a + b, 0);
  const spoken = ((fraction - LEAD) / (1 - LEAD - TAIL)) * total;
  if (spoken < 0) return 0;
  let sum = 0;
  for (let i = 0; i < words.length; i++) {
    sum += weights[i];
    if (spoken < sum) return i;
  }
  return words.length - 1;
}

/** Rough speaking time when no recording is available (used to pace the story). */
export const estimateMs = (sentence: string): number => 600 + aksharas(sentence.replace(/\s+/g, '')).length * 380;
