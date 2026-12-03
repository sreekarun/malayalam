/* "Did you like it?" with three faces, shown at the end of a game, a story or a tracing attempt.
 * A tap is counted as an anonymous GoatCounter event, e.g. "feedback/game/picture/loved", so the
 * dashboard shows which activities children enjoy. No text and no personal data are collected.
 * Each activity asks only once per visit, so it never nags.
 */
import { useState } from 'react';
import { trackEvent } from '../lib/analytics';
import { sfx } from '../lib/sfx';

type Mood = 'loved' | 'okay' | 'not-really';

const FACES: { mood: Mood; ml: string; en: string }[] = [
  { mood: 'loved', ml: 'ഇഷ്ടമായി', en: 'Loved it' },
  { mood: 'okay', ml: 'കൊള്ളാം', en: 'Okay' },
  { mood: 'not-really', ml: 'അത്ര പോരാ', en: 'Not really' },
];

/** Activities already rated during this visit */
const rated = new Set<string>();

/** `topic` names the activity, e.g. "game/picture", "story/3" or "trace/alpha". */
export function FeedbackFaces({ topic }: { topic: string }) {
  const [askedHere] = useState(() => !rated.has(topic));
  const [picked, setPicked] = useState<Mood | null>(null);
  if (!askedHere) return null;

  const pick = (mood: Mood) => {
    if (picked) return;
    rated.add(topic);
    setPicked(mood);
    sfx.tap();
    trackEvent(`feedback/${topic}/${mood}`);
  };

  return (
    <div className={`feedback-faces ${picked ? 'done' : ''}`} aria-live="polite">
      <p className="ff-q">
        {picked ? 'നന്ദി!' : 'ഇഷ്ടമായോ?'} <span className="en">{picked ? 'Thank you' : 'Did you like it?'}</span>
      </p>
      <div className="ff-row" role="group" aria-label="How did you like it?">
        {FACES.map((f) => (
          <button
            key={f.mood}
            type="button"
            className={`ff-face ${picked === f.mood ? 'on' : ''}`}
            aria-label={f.en}
            aria-pressed={picked === f.mood}
            disabled={picked !== null && picked !== f.mood}
            onClick={() => pick(f.mood)}
          >
            <Face mood={f.mood} />
            <span className="ff-label">{f.ml}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

const MOUTH: Record<Mood, string> = {
  loved: 'M11 19 Q16 25 21 19 Z',
  okay: 'M11.5 20.5 H20.5',
  'not-really': 'M11.5 22 Q16 18 20.5 22',
};
const FILL: Record<Mood, string> = { loved: '#f2b705', okay: '#f7d77a', 'not-really': '#e9e2d6' };

function Face({ mood }: { mood: Mood }) {
  return (
    <svg viewBox="0 0 32 32" width="40" height="40" aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill={FILL[mood]} stroke="#8a5a00" strokeOpacity="0.35" strokeWidth="1" />
      {mood === 'loved' ? (
        <>
          <path d="M9.5 13 q2 -2.4 4 0" fill="none" stroke="#2b211a" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M18.5 13 q2 -2.4 4 0" fill="none" stroke="#2b211a" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="8.5" cy="18" r="2" fill="#f49ac1" opacity="0.6" />
          <circle cx="23.5" cy="18" r="2" fill="#f49ac1" opacity="0.6" />
        </>
      ) : (
        <>
          <circle cx="11.5" cy="13" r="1.8" fill="#2b211a" />
          <circle cx="20.5" cy="13" r="1.8" fill="#2b211a" />
        </>
      )}
      <path
        d={MOUTH[mood]}
        fill={mood === 'loved' ? '#7a2e1f' : 'none'}
        stroke="#2b211a"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
