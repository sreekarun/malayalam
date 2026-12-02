import type { GameKind } from '../types';

export interface GameInfo {
  icon: string;
  ml: string;
  en: string;
}

export const GAMES: Record<GameKind, GameInfo> = {
  picture: { icon: '🖼️', ml: 'ചിത്രം നോക്കാം', en: 'Picture match' },
  build: { icon: '🧩', ml: 'വാക്കുണ്ടാക്കാം', en: 'Build the word' },
  missing: { icon: '❓', ml: 'അക്ഷരം ഏത്?', en: 'Missing letter' },
  memory: { icon: '🃏', ml: 'ഓർമ്മക്കളി', en: 'Memory game' },
  plural: { icon: '🐐🐐', ml: 'ഒന്ന് – പലത്', en: 'One & many' },
  sounds: { icon: '🔉', ml: 'ശബ്ദമുണ്ടാക്കാം', en: 'Animal sounds' },
  riddles: { icon: '🤔', ml: 'കടങ്കഥ', en: 'Riddles' },
};

/** Games every lesson has (the extras depend on the lesson). */
export const CORE_GAMES: GameKind[] = ['picture', 'build', 'missing', 'memory'];

export const isGameKind = (k: string | undefined): k is GameKind => !!k && k in GAMES;
