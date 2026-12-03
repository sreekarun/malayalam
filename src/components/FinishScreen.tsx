import { RotateCcw, Star, Undo2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FeedbackFaces } from './FeedbackFaces';
import { icon } from './icon';

interface Props {
  score: number;
  total: number;
  onAgain: () => void;
  back: string;
  /** Names the activity for the "Did you like it?" count, e.g. "game/picture" */
  topic: string;
}

/** Twelve Kanikkonna petals that fall once when a round ends. */
const PETALS = Array.from({ length: 12 }, (_, k) => ({ left: `${6 + ((k * 37) % 88)}%`, delay: `${(k % 6) * 0.12}s` }));

export function FinishScreen({ score, total, onAgain, back, topic }: Props) {
  const perfect = score === total;
  const good = score >= total / 2;
  return (
    <main className="wrap finish">
      <div className="petals" aria-hidden="true">
        {PETALS.map((p, k) => <i key={k} style={{ left: p.left, animationDelay: p.delay }} />)}
      </div>
      <h2>{perfect ? 'കലക്കി!' : good ? 'നന്നായി!' : 'മിടുക്കൻ/മിടുക്കി!'}</h2>
      <p className="en">{perfect ? 'Perfect score' : good ? 'Well done' : 'Good try. Play again to earn more stars'}</p>
      <div className="star-row" aria-label={`${score} of ${total} stars`}>
        {Array.from({ length: total }, (_, k) => (
          <Star key={k} size={40} strokeWidth={1.5} aria-hidden className={`icon ${k < score ? 'on' : ''}`} style={{ animationDelay: `${0.3 + k * 0.08}s` }} />
        ))}
      </div>
      <p className="score">
        {score} / {total}
      </p>
      <div className="row center">
        <button type="button" className="btn" onClick={onAgain}>
          <RotateCcw {...icon(20)} /> വീണ്ടും <span className="en">Again</span>
        </button>
        <Link className="btn ghost" to={back}>
          <Undo2 {...icon(20)} /> തിരികെ <span className="en">Back</span>
        </Link>
      </div>
      <FeedbackFaces topic={topic} />
    </main>
  );
}
