import { Settings } from 'lucide-react';
import type { ComponentType, CSSProperties } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlphabetArt, GamesArt, TraceArt } from '../components/GameArt';
import { icon } from '../components/icon';
import { PageTag } from '../components/PageTag';
import { SettingsDialog } from '../components/SettingsDialog';
import { StarsBadge } from '../components/StarsBadge';
import { lessons } from '../data/lessons';

const TOOLS: { to: string; ml: string; en: string; Art: ComponentType }[] = [
  { to: '/alphabet', Art: AlphabetArt, ml: 'അക്ഷരമാല', en: 'Alphabet' },
  { to: '/trace/alpha/0', Art: TraceArt, ml: 'എഴുതാം', en: 'Trace letters' },
  { to: '/games', Art: GamesArt, ml: 'കളികൾ', en: 'All games' },
];

export function HomePage() {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
      <header className="hero">
        <div className="hero-row">
          <div>
            <h1 className="hero-title">
              കണിക്കൊന്ന <span>പഠനസഹായി</span>
            </h1>
            <p className="hero-sub">Hear, match and trace the words of Kanikkonna Book 1</p>
          </div>
          <div className="hero-actions">
            <StarsBadge big />
            <button type="button" className="btn-round" aria-label="Settings" onClick={() => setSettingsOpen(true)}>
              <Settings {...icon(20)} />
            </button>
          </div>
        </div>
      </header>

      <main className="wrap">
        <h2 className="section-title">
          ഇതളുകൾ <small className="en">Lessons</small>
        </h2>
        <div className="lesson-grid">
          {lessons.map((l) => (
            <Link key={l.id} className="lesson-card" to={`/lesson/${l.id}`} style={{ '--c': l.color } as CSSProperties}>
              <span className="lesson-icon">{l.icon}</span>
              <span className="lesson-num">
                <span className="lesson-dot" />
                ഇതൾ {l.id}
              </span>
              <span className="lesson-title">{l.title}</span>
              <span className="lesson-en en">{l.en}</span>
              <PageTag pages={l.pages} />
            </Link>
          ))}
        </div>

        <h2 className="section-title">
          കൂടുതൽ <small className="en">More</small>
        </h2>
        <div className="tool-grid">
          {TOOLS.map(({ to, ml, en, Art }) => (
            <Link key={to} className="tool-card" to={to}>
              <Art />
              <span>
                <b>{ml}</b>
                <small className="en">{en}</small>
              </span>
            </Link>
          ))}
        </div>

        <footer className="credits">
          <h2>കടപ്പാട് <small>Credits</small></h2>
          <p>
            Based on the <i>Kanikkonna</i> Book 1 textbook by{' '}
            <a href="https://mm.kerala.gov.in/" target="_blank" rel="noopener noreferrer">
              Malayalam Mission
            </a>
            , Department of Cultural Affairs, Government of Kerala.
          </p>
          <p>
            Inspired by the Malayalam classes at{' '}
            <a href="https://gamaatl.org/language-classes/" target="_blank" rel="noopener noreferrer">
              GAMA Malayalam Academy
            </a>{' '}
            (Greater Atlanta Malayalee Association).
          </p>
          <p className="credits-note">
            An independent companion for learners. It is not an official Malayalam Mission or GAMA product.
          </p>
        </footer>
      </main>

      <SettingsDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}
