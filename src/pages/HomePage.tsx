import type { CSSProperties } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SettingsDialog } from '../components/SettingsDialog';
import { StarsBadge } from '../components/StarsBadge';
import { lessons } from '../data/lessons';

const TOOLS = [
  { to: '/alphabet', icon: '🔤', ml: 'അക്ഷരമാല', en: 'Alphabet', color: '#9b5de5' },
  { to: '/trace/alpha/0', icon: '✏️', ml: 'എഴുതാം', en: 'Trace letters', color: '#f15bb5' },
  { to: '/games', icon: '🎮', ml: 'കളികൾ', en: 'All games', color: '#00a6a6' },
];

export function HomePage() {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
      <header className="hero">
        <div className="hero-row">
          <div>
            <h1 className="hero-title">
              കണിക്കൊന്ന <span>കൂട്ടുകാരൻ</span>
            </h1>
            <p className="hero-sub">
              A play-along companion for <i>Kanikkonna</i> Book 1
            </p>
          </div>
          <div className="hero-actions">
            <StarsBadge big />
            <button type="button" className="btn-round" aria-label="Settings" onClick={() => setSettingsOpen(true)}>
              ⚙️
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
              <span className="lesson-num">ഇതൾ {l.id}</span>
              <span className="lesson-title">{l.title}</span>
              <span className="lesson-en en">{l.en}</span>
              <span className="lesson-pages">📖 {l.pages}</span>
            </Link>
          ))}
        </div>

        <h2 className="section-title">
          കൂടുതൽ <small className="en">More</small>
        </h2>
        <div className="tool-grid">
          {TOOLS.map((t) => (
            <Link key={t.to} className="tool-card" to={t.to} style={{ '--c': t.color } as CSSProperties}>
              <span>{t.icon}</span>
              <b>{t.ml}</b>
              <small className="en">{t.en}</small>
            </Link>
          ))}
        </div>
      </main>

      <SettingsDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}
