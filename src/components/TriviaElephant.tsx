/* A little Indian elephant that walks in with a Kerala or Malayalam trivia question when the page has
 * been quiet for a while. Nothing plays by itself: the question and answer are read aloud only when
 * the child taps a speaker button. It only visits calm pages (never during a game, tracing or a story),
 * and after it is sent away it waits a few minutes before coming back.
 */
import { RefreshCw, Volume2, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { trivia, type Trivia } from '../data/trivia';
import { useSpeak } from '../hooks/useSpeak';
import { trackEvent } from '../lib/analytics';
import { stopSpeaking } from '../lib/speech';
import { icon } from './icon';

/** How long the page must be quiet before the elephant comes */
const IDLE_MS = import.meta.env.DEV && location.search.includes('elephant') ? 1500 : 25_000;
/** How long it stays away after being sent off */
const AWAY_MS = 3 * 60_000;
const WALK_MS = 2200;

const CALM_PAGE = /^\/($|lesson\/|alphabet$|games$)/;
const ACTIVITY = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'] as const;

/** Questions in a fresh random order each visit, so they don't repeat until all have been asked. */
const order = trivia.map((_, i) => i).sort(() => Math.random() - 0.5);
let pointer = 0;
const nextTrivia = (): Trivia => trivia[order[pointer++ % order.length]];

type Phase = 'away' | 'in' | 'out';

export function TriviaElephant() {
  const { pathname } = useLocation();
  const calm = CALM_PAGE.test(pathname);
  const speak = useSpeak();
  const [phase, setPhase] = useState<Phase>('away');
  const [walking, setWalking] = useState(false);
  const [item, setItem] = useState<Trivia>(trivia[0]);
  const [revealed, setRevealed] = useState(false);
  const notBefore = useRef(0);

  // Wait for a quiet spell on a calm page, then walk in.
  useEffect(() => {
    if (!calm || phase !== 'away') return;
    let timer = 0;
    const arm = () => {
      window.clearTimeout(timer);
      const wait = Math.max(IDLE_MS, notBefore.current - Date.now());
      timer = window.setTimeout(() => {
        // Not while the tab is hidden or the settings dialog is open
        if (document.visibilityState !== 'visible' || document.querySelector('dialog[open]')) return arm();
        setItem(nextTrivia());
        setRevealed(false);
        setPhase('in');
        setWalking(true);
        trackEvent('elephant/visit');
      }, wait);
    };
    arm();
    ACTIVITY.forEach((e) => window.addEventListener(e, arm, { passive: true }));
    return () => {
      window.clearTimeout(timer);
      ACTIVITY.forEach((e) => window.removeEventListener(e, arm));
    };
  }, [calm, phase]);

  // Stop the walking legs once it has arrived or left.
  useEffect(() => {
    if (!walking) return;
    const t = window.setTimeout(() => {
      setWalking(false);
      if (phase === 'out') setPhase('away');
    }, WALK_MS);
    return () => window.clearTimeout(t);
  }, [walking, phase]);

  const sendAway = useCallback(() => {
    stopSpeaking();
    notBefore.current = Date.now() + AWAY_MS;
    setPhase('out');
    setWalking(true);
  }, []);

  // Leaving a calm page (into a game, tracing or a story) sends it off straight away.
  useEffect(() => {
    if (!calm && phase === 'in') {
      notBefore.current = Date.now() + AWAY_MS;
      setPhase('away');
      setWalking(false);
    }
  }, [calm, phase]);

  if (phase === 'away') return null;

  const another = () => {
    stopSpeaking();
    setItem(nextTrivia());
    setRevealed(false);
  };

  return (
    <aside className={`elephant-visit ${phase} ${walking ? 'walking' : ''}`} aria-label="Trivia from the elephant">
      {phase === 'in' && !walking && (
        <div className="trivia-bubble" aria-live="polite">
          <button type="button" className="trivia-close" aria-label="Send the elephant away" onClick={sendAway}>
            <X {...icon(16)} />
          </button>
          <p className="trivia-kicker">ആനയുടെ ചോദ്യം <span className="en">· Elephant's question</span></p>
          <div className="trivia-line">
            <b>{item.q.ml}</b>
            <button type="button" className="btn-round sm" aria-label="Hear the question" onClick={() => speak(item.q.ml)}>
              <Volume2 {...icon(16)} />
            </button>
          </div>
          <p className="en trivia-en">{item.q.en}</p>

          {revealed ? (
            <div className="trivia-answer">
              <div className="trivia-line">
                <b>{item.a.ml}</b>
                <button type="button" className="btn-round sm" aria-label="Hear the answer" onClick={() => speak(item.a.ml)}>
                  <Volume2 {...icon(16)} />
                </button>
              </div>
              <p className="en trivia-en">{item.a.en}</p>
              <button type="button" className="btn ghost sm" onClick={another}>
                <RefreshCw {...icon(16)} /> അടുത്തത് <span className="en">Another</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn sm"
              onClick={() => {
                setRevealed(true);
                trackEvent('elephant/answer');
              }}
            >
              ഉത്തരം <span className="en">Answer</span>
            </button>
          )}
        </div>
      )}
      <ElephantArt />
    </aside>
  );
}

/** Original drawing: an Indian elephant (domed head, small ears) in a gold nettipattam, facing left. */
function ElephantArt() {
  const grey = '#8f8b96';
  const dark = '#77737e';
  return (
    <svg className="elephant-art" viewBox="0 0 124 104" aria-hidden="true">
      <ellipse cx="66" cy="100" rx="44" ry="3.5" fill="rgba(31,27,22,0.12)" />
      <g className="el-body">
        {/* tail */}
        <path d="M103 52 Q112 60 108 74" fill="none" stroke={dark} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M108 74 l-3 6 M108 74 l1 6 M108 74 l4 5" stroke="#4a4550" strokeWidth="1.6" strokeLinecap="round" />
        {/* far legs */}
        <rect className="leg leg-b" x="52" y="70" width="11" height="26" rx="5" fill={dark} />
        <rect className="leg leg-a" x="86" y="70" width="11" height="26" rx="5" fill={dark} />
        {/* body */}
        <ellipse cx="72" cy="58" rx="33" ry="25" fill={grey} />
        {/* festival cloth on the back */}
        <path d="M58 36 Q74 30 92 38 L90 58 Q74 64 60 58 Z" fill="#c0392b" />
        <path d="M60 58 Q74 64 90 58" fill="none" stroke="#f2b705" strokeWidth="2.4" />
        <g fill="#f2b705">
          <circle cx="66" cy="60.5" r="1.6" /><circle cx="74" cy="61.6" r="1.6" /><circle cx="82" cy="61" r="1.6" />
        </g>
        {/* near legs */}
        <rect className="leg leg-a" x="44" y="72" width="12" height="26" rx="5" fill={grey} />
        <rect className="leg leg-b" x="78" y="72" width="12" height="26" rx="5" fill={grey} />
        <g fill="#ece6da">
          <ellipse cx="47" cy="96" rx="1.8" ry="1.2" /><ellipse cx="51" cy="96.4" rx="1.8" ry="1.2" />
          <ellipse cx="81" cy="96" rx="1.8" ry="1.2" /><ellipse cx="85" cy="96.4" rx="1.8" ry="1.2" />
        </g>
        {/* head with the two domes of an Indian elephant */}
        <circle cx="36" cy="46" r="20" fill={grey} />
        <circle cx="30" cy="30" r="9.5" fill={grey} />
        <circle cx="43" cy="29" r="9.5" fill={grey} />
        {/* small ear */}
        <path className="el-ear" d="M46 34 Q62 34 60 52 Q58 64 46 60 Z" fill="#a7a2ad" stroke={dark} strokeWidth="1" />
        {/* trunk */}
        <g className="el-trunk">
          <path d="M23 54 Q12 66 15 80 Q17 90 9 90" fill="none" stroke={grey} strokeWidth="9" strokeLinecap="round" />
          <path d="M16 66 h5 M15 72 h5 M15.5 78 h5" stroke={dark} strokeWidth="1" strokeLinecap="round" />
        </g>
        {/* tusk */}
        <path d="M28 60 Q24 67 17 67" fill="none" stroke="#fffaf0" strokeWidth="3.2" strokeLinecap="round" />
        {/* nettipattam: the gold festival headpiece */}
        <path d="M31 22 Q45 23 42 38 Q38 50 27 57 Q21 48 21 38 Q21 25 31 22 Z" fill="#f2b705" stroke="#b98900" strokeWidth="1" />
        <g fill="#e63946">
          <circle cx="31" cy="29" r="2" /><circle cx="36" cy="35" r="1.6" /><circle cx="27" cy="36" r="1.6" />
          <circle cx="32" cy="42" r="1.6" /><circle cx="28" cy="49" r="1.4" />
        </g>
        <g fill="#fff4c2">
          <circle cx="24" cy="44" r="1" /><circle cx="38" cy="30" r="1" /><circle cx="35" cy="47" r="1" />
        </g>
        {/* friendly face */}
        <circle cx="41" cy="44" r="2.6" fill="#2b211a" className="el-eye" />
        <circle cx="41.9" cy="43.1" r="0.8" fill="#fff" />
        <path d="M38.4 40.4 q2.4 -1.6 5 -0.2" fill="none" stroke="#2b211a" strokeWidth="0.9" strokeLinecap="round" />
        <circle cx="45" cy="50" r="3" fill="#f49ac1" opacity="0.55" />
        <path d="M30 58 Q34 61 38 58.5" fill="none" stroke="#4a4550" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
