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
  /** Record stars for tracing one item. Only an improvement on its best adds to the total, so re-tracing can't farm stars. */
  awardTrace: (item: string, stars: number) => void;
  traceBest: (item: string) => number;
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

  const awardTrace = useCallback((item: string, stars: number) => {
    const key = `trace-${item}`;
    setState((s) => {
      const prev = s.best[key] ?? 0;
      return stars <= prev ? s : { ...s, stars: s.stars + stars - prev, best: { ...s.best, [key]: stars } };
    });
  }, []);

  const value = useMemo<AppState>(
    () => ({
      ...state,
      setShowTr: (showTr) => setState((s) => ({ ...s, showTr })),
      setShowEn: (showEn) => setState((s) => ({ ...s, showEn })),
      setFont: (font) => setState((s) => ({ ...s, font })),
      award,
      bestFor: (kind, scope) => state.best[`${kind}-${scope}`] ?? 0,
      awardTrace,
      traceBest: (item) => state.best[`trace-${item}`] ?? 0,
      resetStars: () => setState((s) => ({ ...s, stars: 0, best: {} })),
    }),
    [state, award, awardTrace],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppState(): AppState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAppState must be used inside <AppStateProvider>');
  return v;
}
