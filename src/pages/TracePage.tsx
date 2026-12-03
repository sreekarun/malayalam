import { Check, ChevronLeft, ChevronRight, Eraser, Star, Volume2 } from 'lucide-react';
import { useCallback, useRef, useState, type CSSProperties } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { icon } from '../components/icon';
import { Speakable } from '../components/Speakable';
import { TopBar } from '../components/TopBar';
import { TraceCanvas, type TraceCanvasHandle } from '../components/TraceCanvas';
import { alphabet } from '../data/alphabet';
import { lessonById } from '../data/lessons';
import { aksharas } from '../lib/akshara';
import { FeedbackFaces } from '../components/FeedbackFaces';
import { trackEvent } from '../lib/analytics';
import { sfx } from '../lib/sfx';
import { traceFeedback, type TraceResult } from '../lib/trace';
import { useAppState } from '../state/AppState';
import type { FontChoice } from '../types';

const PENS = ['#e63946', '#1d70e0', '#2a9d50', '#9b5de5', '#f08c00'];
const FONT_NAMES: Record<FontChoice, string> = { manjari: 'Manjari', rachana: 'Rachana', gayathri: 'Gayathri' };

/** What to trace: 'alpha' = whole alphabet; 'l1'…'l4' = a lesson's letters plus its short words. */
function traceSet(set: string) {
  if (set === 'alpha') return { items: alphabet.map((l) => l.letter), title: 'എഴുതാം · അക്ഷരമാല', back: '/alphabet' };
  const lesson = /^l\d$/.test(set) ? lessonById(set.slice(1)) : undefined;
  if (!lesson) return null;
  const shortWords = lesson.words.filter((w) => aksharas(w.ml).length <= 3).slice(0, 8).map((w) => w.ml);
  return { items: [...lesson.letters, ...shortWords], title: `എഴുതാം · ഇതൾ ${lesson.id}`, back: `/lesson/${lesson.id}` };
}

export function TracePage() {
  const { set = 'alpha', index = '0' } = useParams();
  const { font, awardTrace, traceBest } = useAppState();
  const [pen, setPen] = useState(PENS[0]);
  const canvas = useRef<TraceCanvasHandle>(null);
  // The result belongs to one item, so moving to the next letter hides it.
  const [checked, setChecked] = useState<{ text: string; result: TraceResult } | null>(null);

  const resetResult = useCallback(() => setChecked(null), []);

  const data = traceSet(set);
  if (!data) return <Navigate to="/" replace />;
  const { items, title, back } = data;
  const n = items.length;
  const i = Math.min(n - 1, Math.max(0, Number(index) || 0));
  const text = items[i];
  const result = checked?.text === text ? checked.result : null;
  const best = traceBest(`${set}-${text}`);

  const check = () => {
    const r = canvas.current?.check();
    if (!r) return;
    setChecked({ text, result: r });
    if (r.stars === 3) sfx.win();
    else if (r.stars > 0) sfx.right();
    else sfx.tap();
    if (r.stars > 0) awardTrace(`${set}-${text}`, r.stars);
    // Per item and star count, so the dashboard shows which letters children find hardest.
    if (r.miss !== 'blank') trackEvent(`trace/${text}/${r.stars}-stars`);
  };
  const clear = () => {
    canvas.current?.clear();
    setChecked(null);
  };

  return (
    <>
      <TopBar title={title} back={back} />
      <main className="wrap trace">
        <p className="lead">
          വിരൽ കൊണ്ട് എഴുതി നോക്കൂ <span className="en">· Trace over the letters with your finger</span>
        </p>
        <TraceCanvas ref={canvas} text={text} fontFamily={FONT_NAMES[font]} penColor={pen} onReset={resetResult} />
        <TraceFeedback result={result} />
        <div className="pens">
          {PENS.map((c) => (
            <button
              key={c}
              type="button"
              className={`pen ${c === pen ? 'on' : ''}`}
              style={{ '--pen': c } as CSSProperties}
              aria-label="Pen colour"
              onClick={() => setPen(c)}
            />
          ))}
        </div>
        <div className="row center trace-ctrls">
          <Link className="btn ghost" to={`/trace/${set}/${(i - 1 + n) % n}`} aria-label="Previous">
            <ChevronLeft {...icon(20)} />
          </Link>
          <Speakable className="btn ghost" text={text}>
            <Volume2 {...icon(20)} /> <span className="en">Hear</span>
          </Speakable>
          <button type="button" className="btn ghost" onClick={clear}>
            <Eraser {...icon(20)} /> <span className="en">Clear</span>
          </button>
          <button type="button" className={`btn ${result && result.stars > 0 ? 'ghost' : ''}`} onClick={check}>
            <Check {...icon(20)} /> കഴിഞ്ഞു <span className="en">Done</span>
          </button>
          <Link className={`btn ${result && result.stars > 0 ? '' : 'ghost'}`} to={`/trace/${set}/${(i + 1) % n}`} aria-label="Next">
            <ChevronRight {...icon(20)} />
          </Link>
        </div>
        <p className="counter">
          {i + 1} / {n}
          {best > 0 && (
            <span className="trace-best" aria-label={`Best: ${best} of 3 stars`}>
              {[1, 2, 3].map((k) => <Star key={k} size={16} strokeWidth={1.75} aria-hidden className={`icon ${k <= best ? 'on' : ''}`} />)}
            </span>
          )}
        </p>
        {/* Asked once a child has a scored attempt, and only once per alphabet set per visit */}
        {result && result.stars > 0 && <FeedbackFaces topic={`trace/${set}`} />}
      </main>
    </>
  );
}

/** Stars and a short message after the child presses Done. */
function TraceFeedback({ result }: { result: TraceResult | null }) {
  const msg = result && traceFeedback(result);
  return (
    <div className={`trace-feedback ${result ? `show s${result.stars}` : ''}`} aria-live="polite">
      {result && msg && (
        <>
          {result.stars > 0 && (
            <div className="trace-stars" aria-label={`${result.stars} of 3 stars`}>
              {[1, 2, 3].map((k) => (
                <Star key={k} size={32} strokeWidth={1.5} aria-hidden className={`icon ${k <= result.stars ? 'on' : ''}`} style={{ animationDelay: `${k * 0.08}s` }} />
              ))}
            </div>
          )}
          <div>
            <b>{msg.ml}</b>
            <span className="en">{msg.en}</span>
          </div>
        </>
      )}
    </div>
  );
}
