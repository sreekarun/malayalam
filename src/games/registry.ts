import type { ComponentType } from 'react';
import { BuildArt, MemoryArt, MissingArt, PictureArt, PluralArt, RiddleArt, SoundsArt } from '../components/GameArt';
import type { GameKind } from '../types';

export interface GameInfo {
  /** Small hand-drawn picture for the game's tile */
  art: ComponentType;
  ml: string;
  en: string;
}

export const GAMES: Record<GameKind, GameInfo> = {
  picture: { art: PictureArt, ml: 'ചിത്രം നോക്കാം', en: 'Picture match' },
  build: { art: BuildArt, ml: 'വാക്കുണ്ടാക്കാം', en: 'Build the word' },
  missing: { art: MissingArt, ml: 'അക്ഷരം ഏത്?', en: 'Missing letter' },
  memory: { art: MemoryArt, ml: 'ഓർമ്മക്കളി', en: 'Memory game' },
  plural: { art: PluralArt, ml: 'ഒന്ന് – പലത്', en: 'One and many' },
  sounds: { art: SoundsArt, ml: 'ശബ്ദമുണ്ടാക്കാം', en: 'Animal sounds' },
  riddles: { art: RiddleArt, ml: 'കടങ്കഥ', en: 'Riddles' },
};

/** Games every lesson has (the extras depend on the lesson). */
export const CORE_GAMES: GameKind[] = ['picture', 'build', 'missing', 'memory'];

export const isGameKind = (k: string | undefined): k is GameKind => !!k && k in GAMES;
