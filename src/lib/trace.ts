/* Scores a tracing attempt by comparing the child's ink with the letter's shape.
 *
 * All three masks are the same small grid (one byte per cell, non-zero = filled):
 * - letter: cells inside the letter
 * - near:   the letter widened by about a pen width, so ink just off the edge still counts
 * - ink:    cells the child drew on
 */

export interface TraceResult {
  /** Share of the letter the ink covered, 0–1 */
  coverage: number;
  /** Share of the ink that stayed on or near the letter, 0–1 */
  accuracy: number;
  /** Overall match, 0–1 */
  score: number;
  /** 1–3, or 0 when there is too little ink or it missed the letter */
  stars: 0 | 1 | 2 | 3;
  /** Why there are no stars: 'blank' = hardly drawn, 'off' = drawn but not on the letter */
  miss?: 'blank' | 'off';
  /** For each cell, 1 where the letter was missed (for highlighting) */
  missed: Uint8Array;
}

/** Below this much ink (as a share of the letter's size) we ask the child to trace first. */
export const MIN_INK = 0.15;

/** Overall score each star level needs. Generous, since small fingers are not precise. */
export const STAR_AT = { three: 0.8, two: 0.55, one: 0.3 } as const;

export function starsFor(score: number): 0 | 1 | 2 | 3 {
  return score >= STAR_AT.three ? 3 : score >= STAR_AT.two ? 2 : score >= STAR_AT.one ? 1 : 0;
}

export function scoreTrace(letter: ArrayLike<number>, near: ArrayLike<number>, ink: ArrayLike<number>): TraceResult {
  const n = letter.length;
  const missed = new Uint8Array(n);
  let letterCells = 0;
  let covered = 0;
  let inkCells = 0;
  let inkNear = 0;
  for (let i = 0; i < n; i++) {
    const inLetter = letter[i] !== 0;
    const inked = ink[i] !== 0;
    if (inLetter) {
      letterCells++;
      if (inked) covered++;
      else missed[i] = 1;
    }
    if (inked) {
      inkCells++;
      if (near[i] !== 0) inkNear++;
    }
  }
  if (letterCells === 0 || inkCells < letterCells * MIN_INK) {
    return { coverage: letterCells ? covered / letterCells : 0, accuracy: 0, score: 0, stars: 0, miss: 'blank', missed };
  }
  const coverage = covered / letterCells;
  const accuracy = inkNear / inkCells;
  // Harmonic mean of coverage and (accuracy squared): high only when the child both covers
  // the letter and stays on it. Squaring makes scribbling over the whole box score low
  // even though it covers everything.
  const a2 = accuracy * accuracy;
  const score = (2 * coverage * a2) / (coverage + a2 || 1);
  const stars = starsFor(score);
  return { coverage, accuracy, score, stars, miss: stars === 0 ? 'off' : undefined, missed };
}

/** What to tell the child, in Malayalam with an English hint, based on what went wrong. */
export function traceFeedback(r: Pick<TraceResult, 'stars' | 'coverage' | 'accuracy' | 'miss'>): { ml: string; en: string } {
  if (r.miss === 'off') return { ml: 'വീണ്ടും നോക്കാം', en: 'Try again. Draw on top of the orange letter' };
  if (r.stars === 0) return { ml: 'ആദ്യം എഴുതി നോക്കൂ', en: 'Trace over the grey letter first' };
  if (r.stars === 3) return { ml: 'ഗംഭീരം!', en: 'Excellent tracing' };
  const offTrack = r.accuracy < r.coverage;
  if (r.stars === 2) {
    return offTrack
      ? { ml: 'നന്നായി!', en: 'Nice. Stay closer to the letter for 3 stars' }
      : { ml: 'നന്നായി!', en: 'Nice. Fill in the orange parts for 3 stars' };
  }
  return offTrack
    ? { ml: 'കൊള്ളാം, ഒന്നുകൂടി', en: 'Good start. Try to stay on the letter' }
    : { ml: 'കൊള്ളാം, ഒന്നുകൂടി', en: 'Good start. The orange parts still need tracing' };
}
