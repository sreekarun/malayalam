import { BookOpen } from 'lucide-react';
import type { Word } from '../types';
import { icon } from './icon';
import { Speakable } from './Speakable';

export function WordCard({ word }: { word: Word }) {
  return (
    <Speakable text={word.ml} className="word-card">
      {word.pic != null ? (
        <span className="wc-pic">{word.pic}</span>
      ) : (
        <span className="wc-pic book" title="See the picture in the book">
          <BookOpen {...icon(28)} />
          <small>p. {word.page}</small>
        </span>
      )}
      <span className="wc-ml">{word.ml}</span>
      <span className="wc-tr tr">{word.tr}</span>
      <span className="wc-en en">{word.en}</span>
    </Speakable>
  );
}
