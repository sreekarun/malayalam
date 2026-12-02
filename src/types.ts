import type { ReactNode } from 'react';

/** A picture is an emoji string or a hand-drawn SVG element (see components/pictures). */
export type Pic = ReactNode;

export interface Word {
  /** Malayalam */
  ml: string;
  /** Transliteration */
  tr: string;
  /** English meaning */
  en: string;
  /** Emoji or drawing; null when there is no good picture (the card points to the book page instead). */
  pic: Pic | null;
  /** Textbook page */
  page: number;
}

export interface TalkPrompt {
  ml: string;
  en: string;
  page: string;
}

export interface ReadLine {
  ml: string;
  en: string;
}

export type ExtraGame = 'plural' | 'sounds' | 'riddles';
export type GameKind = 'picture' | 'build' | 'missing' | 'memory' | ExtraGame;

export interface Lesson {
  id: number;
  title: string;
  en: string;
  icon: string;
  pages: string;
  color: string;
  talk: TalkPrompt[];
  letters: string[];
  words: Word[];
  read: ReadLine[];
  extras: ExtraGame[];
}

/** Which words a game uses: one lesson, or all lessons. */
export type Scope = number | 'all';

export interface Plural {
  one: string;
  many: string;
  pic: string;
}

export interface AnimalSound {
  ml: string;
  pic: string;
  sound: string;
}

export interface Riddle {
  q: string;
  en: string;
  answer: string;
  answerEn: string;
  pic: Pic;
}

export interface AlphabetLetter {
  letter: string;
  example: string | null;
  pic: Pic | null;
}

export type FontChoice = 'manjari' | 'rachana' | 'gayathri';
