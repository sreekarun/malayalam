import type { FontChoice } from '../types';

export interface SavedState {
  stars: number;
  /** Best score per game, keyed `${kind}-${scope}` */
  best: Record<string, number>;
  showTr: boolean;
  showEn: boolean;
  font: FontChoice;
}

// Same key as the original static app, so existing stars carry over.
const KEY = 'kanikkonna-companion-v1';

export const defaultState: SavedState = { stars: 0, best: {}, showTr: true, showEn: true, font: 'manjari' };

/** Best-effort persistence: the app still works when storage is blocked (private mode etc.). */
export function loadState(): SavedState {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : defaultState;
  } catch {
    return defaultState;
  }
}

export function saveState(state: SavedState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}
