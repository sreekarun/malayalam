import { Lightbulb } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { icon } from '../components/icon';
import { ProgressDots } from '../components/ProgressDots';
import { useSpeak } from '../hooks/useSpeak';
import { sfx } from '../lib/sfx';
import { useToast } from '../state/Toast';
import type { BuildRound } from './questions';

interface Props {
  rounds: BuildRound[];
  onDone: (score: number) => void;
}

type Status = 'playing' | 'right' | 'wrong';

/** Tap syllable tiles to fill the slots and spell the pictured word. */
export function WordBuilder({ rounds, onDone }: Props) {
  const speak = useSpeak();
  const toast = useToast();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [slots, setSlots] = useState<(number | null)[]>(() => rounds[0]?.parts.map(() => null) ?? []);
  const [status, setStatus] = useState<Status>('playing');
  const [helped, setHelped] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const round = rounds[index];
  const tileText = (id: number) => round.tiles.find((t) => t.id === id)!.text;

  function check(filled: number[]) {
    if (filled.map(tileText).join('') === round.word.ml) {
      const newScore = helped ? score : score + 1;
      setScore(newScore);
      setStatus('right');
      sfx.right();
      speak(round.word.ml);
      timer.current = window.setTimeout(() => {
        if (index + 1 >= rounds.length) return onDone(newScore);
        setIndex(index + 1);
        setSlots(rounds[index + 1].parts.map(() => null));
        setStatus('playing');
        setHelped(false);
      }, 1200);
    } else {
      setHelped(true);
      setStatus('wrong');
      sfx.wrong();
      timer.current = window.setTimeout(() => {
        setSlots(round.parts.map(() => null));
        setStatus('playing');
      }, 700);
    }
  }

  function placeTile(id: number) {
    if (status !== 'playing') return;
    const k = slots.indexOf(null);
    if (k < 0) return;
    const next = slots.slice();
    next[k] = id;
    setSlots(next);
    sfx.tap();
    if (!next.includes(null)) check(next as number[]);
  }

  function clearSlot(k: number) {
    if (status !== 'playing' || slots[k] == null) return;
    const next = slots.slice();
    next[k] = null;
    setSlots(next);
    sfx.tap();
  }

  const used = new Set(slots.filter((s): s is number => s != null));

  return (
    <main className="wrap quiz">
      <ProgressDots total={rounds.length} current={index} />
      <div className="q-prompt">
        <div className="q-emoji">{round.word.pic}</div>
        <p className="q-ask">
          അക്ഷരങ്ങൾ ചേർത്ത് വാക്കുണ്ടാക്കൂ <span className="en">Make the word for “{round.word.en}”</span>
        </p>
      </div>
      <div className={`slots ${status === 'playing' ? '' : status}`}>
        {slots.map((id, k) => (
          <button key={k} type="button" className={`slot ${id != null ? 'filled' : ''}`} onClick={() => clearSlot(k)}>
            {id != null ? tileText(id) : ''}
          </button>
        ))}
      </div>
      <div className="tiles">
        {round.tiles.map((t) => (
          <button key={`${index}-${t.id}`} type="button" className="tile" disabled={used.has(t.id)} onClick={() => placeTile(t.id)}>
            {t.text}
          </button>
        ))}
      </div>
      <div className="row center">
        <button
          type="button"
          className="btn ghost sm"
          onClick={() => {
            setHelped(true);
            toast(`${round.word.ml}  (${round.word.tr})`);
            speak(round.word.ml);
          }}
        >
          <Lightbulb {...icon(20)} /> <span className="en">Hint</span>
        </button>
      </div>
    </main>
  );
}
