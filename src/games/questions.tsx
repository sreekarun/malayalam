/* Question generators for the multiple-choice games, plus round builders for word-build and memory.
 * Kept free of component state so they can be unit-tested.
 */
import { BookOpen, Volume2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { icon } from '../components/icon';
import { Speakable } from '../components/Speakable';
import { plurals, riddles, sounds } from '../data/extras';
import { aksharas } from '../lib/akshara';
import { pick, shuffle } from '../lib/random';
import { withPictures, wordsFor } from '../lib/words';
import type { GameKind, Scope, Word } from '../types';

export interface Option {
  key: string;
  content: ReactNode;
}

export interface Question {
  id: string;
  prompt: ReactNode;
  options: Option[];
  answer: string;
  /** Read aloud when answered correctly. */
  say: string;
}

export const QUESTIONS_PER_ROUND = 6;

/** The correct item plus `n` others, shuffled. */
const withDistractors = <T,>(correct: T, pool: T[], n = 2): T[] => shuffle([correct, ...pick(pool.filter((x) => x !== correct), n)]);

const Ask = ({ ml, en }: { ml?: string; en: string }) => (
  <p className="q-ask">
    {ml} <span className="en">{en}</span>
  </p>
);

/** Alternates "what is this picture?" with "which picture is this word?". */
export function pictureQuestions(scope: Scope): Question[] {
  const pool = withPictures(wordsFor(scope));
  return pick(pool, QUESTIONS_PER_ROUND).map((t, i) => {
    const opts = withDistractors(t, pool);
    if (i % 2 === 0) {
      return {
        id: `pic-${t.ml}`,
        prompt: (
          <>
            <div className="q-emoji">{t.pic}</div>
            <Ask ml="ഇത് എന്താണ്?" en="What is this?" />
          </>
        ),
        options: opts.map((o) => ({ key: o.ml, content: <span className="opt-ml">{o.ml}</span> })),
        answer: t.ml,
        say: t.ml,
      };
    }
    return {
      id: `word-${t.ml}`,
      prompt: (
        <>
          <Speakable as="div" className="q-word" text={t.ml}>
            {t.ml}
            <Volume2 {...icon(28)} className="icon say-ico" />
          </Speakable>
          <Ask ml="ചിത്രം ഏത്?" en="Which picture?" />
        </>
      ),
      options: opts.map((o) => ({ key: o.ml, content: <span className="opt-emoji">{o.pic}</span> })),
      answer: t.ml,
      say: t.ml,
    };
  });
}

/** Hide one akshara of a word; choose it from three. */
export function missingLetterQuestions(scope: Scope): Question[] {
  const words = wordsFor(scope);
  const pool = words.filter((w) => aksharas(w.ml).length >= 2);
  const letterPool = [...new Set(words.flatMap((w) => aksharas(w.ml)))];
  return pick(pool, QUESTIONS_PER_ROUND).map((t) => {
    const parts = aksharas(t.ml);
    const hidden = Math.floor(Math.random() * parts.length);
    const right = parts[hidden];
    return {
      id: `miss-${t.ml}`,
      prompt: (
        <>
          <div className="q-emoji">{t.pic ?? <BookOpen size={96} strokeWidth={1.25} className="icon" aria-hidden />}</div>
          <div className="q-word">
            {parts.map((p, i) => (i === hidden ? <span key={i} className="blank">?</span> : <span key={i}>{p}</span>))}
          </div>
          <Ask ml="ഏത് അക്ഷരം?" en={`${t.en} — which letter is missing?`} />
        </>
      ),
      options: withDistractors(right, letterPool).map((a) => ({ key: a, content: <span className="opt-letter">{a}</span> })),
      answer: right,
      say: t.ml,
    };
  });
}

export function pluralQuestions(): Question[] {
  return pick(plurals, QUESTIONS_PER_ROUND).map((t) => ({
    id: `plural-${t.one}`,
    prompt: (
      <>
        <div className="plural-q">
          <div>
            <div className="q-emoji sm">{t.pic}</div>
            <b>{t.one}</b>
            <small>ഒന്ന്</small>
          </div>
          <div className="arrow">→</div>
          <div>
            <div className="q-emoji sm">{t.pic.repeat(3)}</div>
            <b>?</b>
            <small>പലത്</small>
          </div>
        </div>
        <Ask en={`One ${t.one} → many?`} />
      </>
    ),
    options: withDistractors(t, plurals).map((o) => ({ key: o.many, content: <span className="opt-ml">{o.many}</span> })),
    answer: t.many,
    say: t.many,
  }));
}

export function soundQuestions(): Question[] {
  return pick(sounds, QUESTIONS_PER_ROUND).map((t) => ({
    id: `sound-${t.ml}`,
    prompt: (
      <>
        <div className="q-emoji">{t.pic}</div>
        <div className="q-word sm">{t.ml}</div>
        <Ask ml="എങ്ങനെ കരയും?" en="What sound does it make?" />
      </>
    ),
    options: withDistractors(t, sounds).map((o) => ({ key: o.sound, content: <span className="opt-ml sm">{o.sound}</span> })),
    answer: t.sound,
    say: t.sound,
  }));
}

export function riddleQuestions(): Question[] {
  return shuffle(riddles).map((t) => ({
    id: `riddle-${t.answer}`,
    prompt: (
      <>
        <Speakable as="div" className="riddle" text={t.q}>
          “{t.q}”
          <Volume2 {...icon(28)} className="icon say-ico" />
        </Speakable>
        <Ask en={`${t.en} What is it?`} />
      </>
    ),
    options: withDistractors(t, riddles).map((o) => ({
      key: o.answer,
      content: (
        <>
          <span className="opt-emoji sm">{o.pic}</span>
          <span className="opt-ml sm">{o.answer}</span>
          <span className="en opt-en">{o.answerEn}</span>
        </>
      ),
    })),
    answer: t.answer,
    say: t.answer,
  }));
}

type QuizKind = Exclude<GameKind, 'build' | 'memory'>;

export const quizMakers: Record<QuizKind, (scope: Scope) => Question[]> = {
  picture: pictureQuestions,
  missing: missingLetterQuestions,
  plural: pluralQuestions,
  sounds: soundQuestions,
  riddles: riddleQuestions,
};

// ---------- Word builder ----------

export interface BuildRound {
  word: Word;
  parts: string[];
  /** Shuffled tiles: the word's aksharas plus a couple of distractors. */
  tiles: { id: number; text: string }[];
}

export const BUILD_ROUNDS = 5;

export function buildRounds(scope: Scope): BuildRound[] {
  const words = wordsFor(scope);
  const allParts = [...new Set(words.flatMap((w) => aksharas(w.ml)))];
  const pool = withPictures(words).filter((w) => {
    const n = aksharas(w.ml).length;
    return n >= 2 && n <= 4;
  });
  return pick(pool, BUILD_ROUNDS).map((word) => {
    const parts = aksharas(word.ml);
    const extra = pick(allParts.filter((a) => !parts.includes(a)), 2);
    return { word, parts, tiles: shuffle([...parts, ...extra]).map((text, id) => ({ id, text })) };
  });
}

// ---------- Memory ----------

export interface MemoryCard {
  id: number;
  pair: number;
  face: 'pic' | 'word';
  word: Word;
}

export const MEMORY_PAIRS = 6;

export function memoryDeck(scope: Scope): MemoryCard[] {
  const words = pick(withPictures(wordsFor(scope)), MEMORY_PAIRS);
  const cards = words.flatMap((word, pair) => [
    { pair, face: 'pic' as const, word },
    { pair, face: 'word' as const, word },
  ]);
  return shuffle(cards).map((c, id) => ({ ...c, id }));
}

/** 6 stars for a perfect game, one fewer for every two extra moves, never below 2. */
export const memoryStars = (moves: number, pairs = MEMORY_PAIRS) =>
  Math.max(2, Math.min(pairs, pairs - Math.floor((moves - pairs) / 2)));

