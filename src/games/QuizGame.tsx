import { useEffect, useRef, useState } from 'react';
import { ProgressDots } from '../components/ProgressDots';
import { useSpeak } from '../hooks/useSpeak';
import { sfx } from '../lib/sfx';
import type { Question } from './questions';

interface Props {
  questions: Question[];
  /** Called with the number answered right on the first try. */
  onDone: (score: number) => void;
}

const NEXT_DELAY = 1100;

export function QuizGame({ questions, onDone }: Props) {
  const speak = useSpeak();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState<Set<string>>(new Set());
  const [solved, setSolved] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const q = questions[index];

  function choose(key: string) {
    if (solved) return;
    if (key !== q.answer) {
      setWrong((w) => new Set(w).add(key));
      sfx.wrong();
      return;
    }
    const newScore = wrong.size === 0 ? score + 1 : score;
    setScore(newScore);
    setSolved(true);
    sfx.right();
    speak(q.say);
    timer.current = window.setTimeout(() => {
      if (index + 1 >= questions.length) return onDone(newScore);
      setIndex(index + 1);
      setWrong(new Set());
      setSolved(false);
    }, NEXT_DELAY);
  }

  return (
    <main className="wrap quiz">
      <ProgressDots total={questions.length} current={index} />
      <div className="q-prompt" key={q.id}>{q.prompt}</div>
      <div className="quiz-options">
        {q.options.map((o) => {
          const isRight = solved && o.key === q.answer;
          const isWrong = wrong.has(o.key);
          return (
            <button
              key={`${q.id}-${o.key}`}
              type="button"
              className={`opt ${isRight ? 'right' : ''} ${isWrong ? 'wrong' : ''}`}
              disabled={solved || isWrong}
              onClick={() => choose(o.key)}
            >
              {o.content}
            </button>
          );
        })}
      </div>
    </main>
  );
}
