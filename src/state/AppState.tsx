import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { FontChoice, GameKind, Scope } from '../types';
import { loadState, saveState, type SavedState } from './storage';

interface AppState extends SavedState {
  setShowTr: (v: boolean) => void;
  setShowEn: (v: boolean) => void;
  setFont: (f: FontChoice) => void;
  /** Add stars for a finished game and remember the best score. */
  award: (kind: GameKind, scope: Scope, score: number) => void;
  bestFor: (kind: GameKind, scope: Scope) => number;
  resetStars: () => void;
}

const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SavedState>(loadState);

  useEffect(() => saveState(state), [state]);

  // Display preferences are applied as classes on <html> so plain CSS can react to them.
  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('no-tr', !state.showTr);
    html.classList.toggle('no-en', !state.showEn);
    html.dataset.font = state.font;
  }, [state.showTr, state.showEn, state.font]);

  const award = useCallback((kind: GameKind, scope: Scope, score: number) => {
    const key = `${kind}-${scope}`;
    setState((s) => ({ ...s, stars: s.stars + score, best: { ...s.best, [key]: Math.max(s.best[key] ?? 0, score) } }));
  }, []);

  const value = useMemo<AppState>(
    () => ({
      ...state,
      setShowTr: (showTr) => setState((s) => ({ ...s, showTr })),
      setShowEn: (showEn) => setState((s) => ({ ...s, showEn })),
      setFont: (font) => setState((s) => ({ ...s, font })),
      award,
      bestFor: (kind, scope) => state.best[`${kind}-${scope}`] ?? 0,
      resetStars: () => setState((s) => ({ ...s, stars: 0, best: {} })),
    }),
    [state, award],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppState(): AppState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAppState must be used inside <AppStateProvider>');
  return v;
}
