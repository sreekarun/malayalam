import { hasMalayalamVoice, recordingCount } from '../lib/speech';
import { useAppState } from '../state/AppState';
import type { FontChoice } from '../types';
import { Modal } from './Modal';

const FONTS: { id: FontChoice; name: string; note: string }[] = [
  { id: 'manjari', name: 'Manjari', note: 'Rounded' },
  { id: 'rachana', name: 'Rachana', note: 'Book style' },
  { id: 'gayathri', name: 'Gayathri', note: 'Soft' },
];

export function SettingsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const s = useAppState();

  return (
    <Modal open={open} onClose={onClose}>
      <h2>
        ക്രമീകരണം <small>Settings</small>
      </h2>

      <p className="note">അക്ഷരരൂപം · Font</p>
      <div className="font-pick" role="radiogroup">
        {FONTS.map((f) => (
          <label key={f.id} style={{ fontFamily: f.name }}>
            <input type="radio" name="font" checked={s.font === f.id} onChange={() => s.setFont(f.id)} />
            <b>ക്ക ന്ത</b>
            <small>
              {f.name} · {f.note}
            </small>
          </label>
        ))}
      </div>

      <label className="switch">
        <input type="checkbox" checked={s.showTr} onChange={(e) => s.setShowTr(e.target.checked)} /> Show transliteration (pattam)
      </label>
      <label className="switch">
        <input type="checkbox" checked={s.showEn} onChange={(e) => s.setShowEn(e.target.checked)} /> Show English meanings
      </label>

      <p className="note">
        {recordingCount() > 0
          ? '🔊 Recorded Malayalam voice included — tap words to hear them.'
          : hasMalayalamVoice()
            ? '🔊 Using this device’s Malayalam voice — tap words to hear them.'
            : '🔇 No Malayalam voice available. Words can still be read aloud by a grown-up.'}
      </p>
      <p className="note">Stars are saved on this device only.</p>

      <div className="row">
        <button
          type="button"
          className="btn ghost"
          onClick={() => confirm('Reset all stars to zero?') && s.resetStars()}
        >
          Reset stars
        </button>
        <button type="button" className="btn" onClick={onClose}>
          ശരി · Done
        </button>
      </div>
    </Modal>
  );
}
