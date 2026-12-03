import { Flower2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { icon } from '../components/icon';
import { useSpeak } from '../hooks/useSpeak';
import { sfx } from '../lib/sfx';
import { memoryStars, type MemoryCard } from './questions';

interface Props {
  deck: MemoryCard[];
  onDone: (score: number) => void;
}

/** Flip two cards at a time to match each picture with its word. */
export function MemoryGame({ deck, onDone }: Props) {
  const speak = useSpeak();
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [moves, setMoves] = useState(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const pairs = deck.length / 2;

  function flip(card: MemoryCard) {
    if (open.length === 2 || open.includes(card.id) || matched.has(card.pair)) return;
    sfx.tap();
    const nowOpen = [...open, card.id];
    setOpen(nowOpen);
    if (nowOpen.length < 2) return;

    const totalMoves = moves + 1;
    setMoves(totalMoves);
    const [a, b] = nowOpen.map((id) => deck.find((c) => c.id === id)!);
    if (a.pair === b.pair) {
      const nowMatched = new Set(matched).add(a.pair);
      setMatched(nowMatched);
      setOpen([]);
      sfx.right();
      speak(a.word.ml);
      if (nowMatched.size === pairs) {
        timer.current = window.setTimeout(() => onDone(memoryStars(totalMoves, pairs)), 900);
      }
    } else {
      timer.current = window.setTimeout(() => setOpen([]), 900);
    }
  }

  return (
    <main className="wrap">
      <p className="lead">
        ചിത്രവും വാക്കും ചേർത്തു വെക്കൂ <span className="en">· Match each picture with its word</span>
      </p>
      <div className="mem-grid">
        {deck.map((c) => {
          const isMatched = matched.has(c.pair);
          const flipped = isMatched || open.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              className={`mem-card ${flipped ? 'flip' : ''} ${isMatched ? 'matched' : ''}`}
              onClick={() => flip(c)}
              aria-label={flipped ? c.word.ml : 'Hidden card'}
            >
              <span className="mem-back">
                <Flower2 {...icon(28)} />
              </span>
              <span className="mem-face">
                {c.face === 'pic' ? <span className="mem-emoji">{c.word.pic}</span> : <span className="mem-ml">{c.word.ml}</span>}
              </span>
            </button>
          );
        })}
      </div>
      <p className="moves">
        നീക്കങ്ങൾ <span className="en">Moves</span> {moves}
      </p>
    </main>
  );
}
