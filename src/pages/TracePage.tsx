import { ChevronLeft, ChevronRight, Eraser, Volume2 } from 'lucide-react';
import { useRef, useState, type CSSProperties } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { icon } from '../components/icon';
import { Speakable } from '../components/Speakable';
import { TopBar } from '../components/TopBar';
import { TraceCanvas, type TraceCanvasHandle } from '../components/TraceCanvas';
import { alphabet } from '../data/alphabet';
import { lessonById } from '../data/lessons';
import { aksharas } from '../lib/akshara';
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
  const { font } = useAppState();
  const [pen, setPen] = useState(PENS[0]);
  const canvas = useRef<TraceCanvasHandle>(null);

  const data = traceSet(set);
  if (!data) return <Navigate to="/" replace />;
  const { items, title, back } = data;
  const n = items.length;
  const i = Math.min(n - 1, Math.max(0, Number(index) || 0));
  const text = items[i];

  return (
    <>
      <TopBar title={title} back={back} />
      <main className="wrap trace">
        <p className="lead">
          വിരൽ കൊണ്ട് എഴുതി നോക്കൂ <span className="en">· Trace over the letters with your finger</span>
        </p>
        <TraceCanvas ref={canvas} text={text} fontFamily={FONT_NAMES[font]} penColor={pen} />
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
          <button type="button" className="btn ghost" onClick={() => canvas.current?.clear()}>
            <Eraser {...icon(20)} /> <span className="en">Clear</span>
          </button>
          <Link className="btn" to={`/trace/${set}/${(i + 1) % n}`} aria-label="Next">
            <ChevronRight {...icon(20)} />
          </Link>
        </div>
        <p className="counter">
          {i + 1} / {n}
        </p>
      </main>
    </>
  );
}
