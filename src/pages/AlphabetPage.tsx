import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Modal } from '../components/Modal';
import { Speakable } from '../components/Speakable';
import { TopBar } from '../components/TopBar';
import { alphabet, chillu, consonants, vowels } from '../data/alphabet';
import { useSpeak } from '../hooks/useSpeak';
import type { AlphabetLetter } from '../types';

const SECTIONS = [
  { ml: 'സ്വരാക്ഷരങ്ങൾ', en: 'Vowels', letters: vowels, cls: 'v' },
  { ml: 'വ്യഞ്ജനാക്ഷരങ്ങൾ', en: 'Consonants', letters: consonants, cls: 'c' },
  { ml: 'ചില്ലുകൾ', en: 'Chillu letters', letters: chillu, cls: 'ch' },
];

export function AlphabetPage() {
  const speak = useSpeak();
  const [selected, setSelected] = useState<AlphabetLetter | null>(null);
  const index = selected ? alphabet.indexOf(selected) : -1;

  return (
    <>
      <TopBar title="അക്ഷരമാല" back="/" />
      <main className="wrap">
        <p className="lead">
          📖 പേജ് 88 <span className="en">— tap a letter</span>
        </p>
        {SECTIONS.map((s) => (
          <section key={s.cls}>
            <h3 className="section-title">
              {s.ml} <small className="en">{s.en}</small>
            </h3>
            <div className={`alpha-grid ${s.cls}`}>
              {s.letters.map((l) => (
                <button
                  key={l.letter}
                  type="button"
                  className="alpha-cell"
                  onClick={() => {
                    speak(l.letter);
                    setSelected(l);
                  }}
                >
                  {l.letter}
                </button>
              ))}
            </div>
          </section>
        ))}
      </main>

      <Modal open={selected != null} onClose={() => setSelected(null)}>
        {selected && (
          <div className="letter-card">
            <button type="button" className="close" aria-label="Close" onClick={() => setSelected(null)}>✕</button>
            <Speakable as="div" className="big-letter" text={selected.letter}>{selected.letter}</Speakable>
            {selected.example ? (
              <Speakable className="example" text={selected.example}>
                {selected.pic != null && <span>{selected.pic}</span>}
                <b>{selected.example}</b>
              </Speakable>
            ) : (
              <p className="note en">This letter is rare in everyday words.</p>
            )}
            <div className="row center">
              <Speakable className="btn ghost" text={selected.letter}>🔊</Speakable>
              <Link className="btn" to={`/trace/alpha/${index}`}>✏️ എഴുതാം</Link>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
