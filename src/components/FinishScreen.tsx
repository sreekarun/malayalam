import { Link } from 'react-router-dom';

interface Props {
  score: number;
  total: number;
  onAgain: () => void;
  back: string;
}

export function FinishScreen({ score, total, onAgain, back }: Props) {
  const perfect = score === total;
  const good = score >= total / 2;
  return (
    <main className="wrap finish">
      <div className="confetti" aria-hidden="true">{'🎊🌼⭐🎈🌼🎉'.repeat(3)}</div>
      <h2>{perfect ? 'കലക്കി! 🎉' : good ? 'നന്നായി! 👏' : 'മിടുക്കൻ/മിടുക്കി! 💪'}</h2>
      <p className="en">{perfect ? 'Perfect!' : good ? 'Well done!' : 'Good try — play again!'}</p>
      <div className="star-row" aria-label={`${score} of ${total} stars`}>
        {'⭐'.repeat(score)}
        <span className="dim">{'☆'.repeat(Math.max(0, total - score))}</span>
      </div>
      <p>
        {score} / {total}
      </p>
      <div className="row center">
        <button type="button" className="btn" onClick={onAgain}>
          🔁 വീണ്ടും <span className="en">Again</span>
        </button>
        <Link className="btn ghost" to={back}>
          ↩ തിരികെ <span className="en">Back</span>
        </Link>
      </div>
    </main>
  );
}
