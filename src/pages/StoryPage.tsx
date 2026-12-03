import { Pause, Play, RotateCcw, SkipBack, SkipForward, Undo2, Volume2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { icon } from '../components/icon';
import { ProgressDots } from '../components/ProgressDots';
import { TopBar } from '../components/TopBar';
import { lessonById } from '../data/lessons';
import { storyScenes } from '../data/stories';
import { useSpeak } from '../hooks/useSpeak';
import { FeedbackFaces } from '../components/FeedbackFaces';
import { trackEvent } from '../lib/analytics';
import { hasRecording, stopSpeaking } from '../lib/speech';
import { bareWord, estimateMs, splitWords, wordAt } from '../lib/story';

/** Pause between scenes once a sentence has been read. */
const NEXT_SCENE_MS = 1500;

type Mode = 'cover' | 'playing' | 'paused' | 'done';

/** Keyed by lesson so moving between stories starts fresh (React Router reuses the page otherwise). */
export function StoryPage() {
  const { id } = useParams();
  return <Story key={id} id={id} />;
}

function Story({ id }: { id: string | undefined }) {
  const lesson = id ? lessonById(id) : undefined;
  const scenes = lesson ? storyScenes[lesson.id] ?? [] : [];
  const speak = useSpeak();

  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<Mode>('cover');
  const [progress, setProgress] = useState(0);
  /** Bumped to replay the current scene. */
  const [take, setTake] = useState(0);

  const lines = lesson?.read ?? [];
  const last = Math.min(lines.length, scenes.length) - 1;
  const line = lines[index];
  const words = useMemo(() => (line ? splitWords(line.ml) : []), [line]);

  // Read the current sentence aloud, then move on to the next scene.
  useEffect(() => {
    if (mode !== 'playing' || !line) return;
    setProgress(0);
    let timer = 0;
    let frame = 0;
    const next = () => {
      timer = window.setTimeout(() => {
        if (index < last) setIndex(index + 1);
        else {
          setMode('done');
          trackEvent(`story/${id}/finished`);
        }
      }, NEXT_SCENE_MS);
    };
    const spoken = speak(line.ml, { onProgress: setProgress, onEnd: next, onError: () => setMode('paused') });
    if (!spoken) {
      // No recording or voice: pace the words on a timer so the story still moves along.
      const start = performance.now();
      const ms = estimateMs(line.ml);
      const tick = (now: number) => {
        const f = Math.min(1, (now - start) / ms);
        setProgress(f);
        if (f < 1) frame = requestAnimationFrame(tick);
        else next();
      };
      frame = requestAnimationFrame(tick);
    }
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      stopSpeaking();
    };
  }, [mode, index, take, line, last, speak, id]);

  if (!lesson || last < 0) return <Navigate to="/" replace />;

  const goTo = (k: number) => {
    setIndex(k);
    setProgress(0);
    if (mode === 'done') setMode('paused');
  };
  const play = () => {
    setMode('playing');
    setTake((t) => t + 1);
  };
  const restart = () => {
    setIndex(0);
    play();
  };
  const tapWord = (word: string) => {
    const bare = bareWord(word);
    setMode('paused');
    if (hasRecording(bare)) speak(bare);
  };

  const current = mode === 'cover' ? -1 : wordAt(words, progress);
  const SceneArt = scenes[index];

  return (
    <>
      <TopBar title={`കഥ · ഇതൾ ${lesson.id}`} back={`/lesson/${lesson.id}`} />
      <main className="wrap story">
        <div className="story-stage">
          <div className="scene-enter" key={`${index}-${mode === 'cover' ? 'c' : 'p'}`}>
            <SceneArt label={line.en} />
          </div>

          {mode === 'cover' && (
            <div className="story-overlay">
              <h2>{lesson.title}</h2>
              <p className="en">{lesson.en}</p>
              <button type="button" className="big-play" onClick={restart} aria-label="Watch the story">
                <Play {...icon(28)} />
              </button>
              <p>
                കഥ കാണാം <span className="en">· Watch the story</span>
              </p>
            </div>
          )}

          {mode === 'done' && (
            <div className="story-overlay">
              <h2>ശുഭം!</h2>
              <p className="en">The end</p>
              <div className="row center">
                <button type="button" className="btn" onClick={restart}>
                  <RotateCcw {...icon(20)} /> വീണ്ടും <span className="en">Again</span>
                </button>
                <Link className="btn ghost" to={`/lesson/${lesson.id}`}>
                  <Undo2 {...icon(20)} /> തിരികെ <span className="en">Back</span>
                </Link>
              </div>
            </div>
          )}
        </div>
        {/* Below the picture, where there is room for it on a phone */}
        {mode === 'done' && <FeedbackFaces topic={`story/${lesson.id}`} />}

        <p className="story-text" lang="ml">
          {words.map((w, k) => (
            <button
              key={`${index}-${k}`}
              type="button"
              className={`story-word ${k < current ? 'said' : ''} ${k === current ? 'now' : ''}`}
              onClick={() => tapWord(w)}
            >
              {w}
            </button>
          ))}
        </p>
        <p className="story-en en">{line.en}</p>

        <ProgressDots total={last + 1} current={index} />

        <div className="story-ctrls">
          <button type="button" className="btn-round" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous">
            <SkipBack {...icon(20)} />
          </button>
          <button
            type="button"
            className="btn-round main"
            onClick={() => (mode === 'playing' ? setMode('paused') : play())}
            aria-label={mode === 'playing' ? 'Pause' : 'Play'}
          >
            {mode === 'playing' ? <Pause {...icon(28)} /> : <Play {...icon(28)} />}
          </button>
          <button type="button" className="btn-round" onClick={play} aria-label="Hear again">
            <Volume2 {...icon(20)} />
          </button>
          <button type="button" className="btn-round" onClick={() => goTo(index + 1)} disabled={index === last} aria-label="Next">
            <SkipForward {...icon(20)} />
          </button>
        </div>
      </main>
    </>
  );
}
