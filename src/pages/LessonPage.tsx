import { ChevronRight, Play, Volume2 } from 'lucide-react';
import type { CSSProperties } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { GameGrid } from '../components/GameGrid';
import { icon } from '../components/icon';
import { PageTag } from '../components/PageTag';
import { Speakable } from '../components/Speakable';
import { TopBar } from '../components/TopBar';
import { WordCard } from '../components/WordCard';
import { lessonById } from '../data/lessons';
import { storyScenes } from '../data/stories';
import { CORE_GAMES } from '../games/registry';

export function LessonPage() {
  const { id } = useParams();
  const lesson = id ? lessonById(id) : undefined;
  if (!lesson) return <Navigate to="/" replace />;

  return (
    <>
      <TopBar title={`ഇതൾ ${lesson.id}`} back="/" />
      <main className="wrap">
        <section className="lesson-hero" style={{ '--c': lesson.color } as CSSProperties}>
          <span className="lh-icon">{lesson.icon}</span>
          <div>
            <h2>{lesson.title}</h2>
            <p className="en">{lesson.en}</p>
            <PageTag pages={lesson.pages} />
          </div>
        </section>

        {storyScenes[lesson.id] && (
          <Link className="story-cta" to={`/story/${lesson.id}`}>
            <span className="sc-icon"><Play {...icon(20)} /></span>
            <span>
              <b>കഥ കാണാം</b>
              <small className="en">Watch the story · {lesson.read.length} scenes, read aloud</small>
            </span>
            <ChevronRight {...icon(20)} className="icon sc-go" />
          </Link>
        )}

        <h3 className="section-title">
          കളിക്കാം <small className="en">Play</small>
        </h3>
        <GameGrid scope={lesson.id} games={[...CORE_GAMES, ...lesson.extras]} traceTo={`/trace/l${lesson.id}/0`} />

        <h3 className="section-title">
          വാക്കുകൾ <small className="en">Words — tap to hear</small>
        </h3>
        <div className="word-grid">
          {lesson.words.map((w) => <WordCard key={w.ml} word={w} />)}
        </div>

        <h3 className="section-title">
          അക്ഷരങ്ങൾ <small className="en">Letters in this lesson</small>
        </h3>
        <div className="chip-row">
          {lesson.letters.map((ch, i) => (
            <Link key={ch} className="letter-chip" to={`/trace/l${lesson.id}/${i}`}>{ch}</Link>
          ))}
        </div>

        <h3 className="section-title">
          വായിക്കാം <small className="en">Read together</small>
        </h3>
        <ol className="read-list">
          {lesson.read.map((r) => (
            <li key={r.ml}>
              <Speakable className="read-line" text={r.ml}>
                <span className="rl-ml">{r.ml}</span>
                <Volume2 {...icon(20)} />
                <span className="rl-en en">{r.en}</span>
              </Speakable>
            </li>
          ))}
        </ol>

        <h3 className="section-title">
          പറയാം <small className="en">Talk about it (for grown-ups to ask)</small>
        </h3>
        <ul className="talk-list">
          {lesson.talk.map((t) => (
            <li key={t.ml}>
              <Speakable as="span" className="talk-ml" text={t.ml}>{t.ml}</Speakable>
              <span className="talk-en en">{t.en}</span>
              <PageTag pages={t.page} />
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
