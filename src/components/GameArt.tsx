/* Small hand-drawn pictures for the game and tool tiles, in the same style as the word pictures.
 * Each is a 64×64 drawing on a soft colour disc, so every game is easy to recognise at a glance.
 */
import type { ReactNode } from 'react';

const INK = '#4a2c1a';

function Art({ bg, children, label }: { bg: string; children: ReactNode; label?: string }) {
  return (
    <svg className="art" viewBox="0 0 64 64" width="56" height="56" aria-hidden={label ? undefined : true} role={label ? 'img' : undefined} aria-label={label}>
      <circle cx="32" cy="32" r="31" fill={bg} />
      {children}
    </svg>
  );
}

/** Malayalam text inside a drawing, in the app's chosen font */
function Ml({ x, y, size, children, fill = INK }: { x: number; y: number; size: number; children: string; fill?: string }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={600} textAnchor="middle" fill={fill} style={{ fontFamily: 'var(--ml)' }}>
      {children}
    </text>
  );
}

/** ചിത്രം നോക്കാം — a framed picture of a kite in the sky */
export function PictureArt() {
  return (
    <Art bg="#fde9b0">
      <rect x="12" y="15" width="40" height="34" rx="4" fill="#fff" stroke="#8b5a2b" strokeWidth="3" />
      <rect x="17" y="20" width="30" height="24" fill="#bfe6ff" />
      <path d="M17 38 Q32 32 47 37 V44 H17 Z" fill="#8fd27a" />
      <circle cx="41" cy="26" r="3.5" fill="#ffd84d" />
      <path d="M27 22 L32 28 L27 35 L22 28 Z" fill="#e63946" stroke="#9b1c26" strokeWidth="1" />
      <path d="M27 35 Q24 38 27 41" fill="none" stroke="#6b5d4f" strokeWidth="1" />
    </Art>
  );
}

/** വാക്കുണ്ടാക്കാം — syllable tiles snapping together */
export function BuildArt() {
  return (
    <Art bg="#ffe0d6">
      <g transform="rotate(-8 20 34)">
        <rect x="8" y="25" width="23" height="23" rx="5" fill="#c99504" />
        <rect x="8" y="22" width="23" height="23" rx="5" fill="#f2b705" />
        <Ml x={19.5} y={39} size={15}>പ</Ml>
      </g>
      <g transform="rotate(7 44 32)">
        <rect x="33" y="22" width="23" height="23" rx="5" fill="#c99504" />
        <rect x="33" y="19" width="23" height="23" rx="5" fill="#f2b705" />
        <Ml x={44.5} y={36} size={13}>ട്ടം</Ml>
      </g>
      <path d="M30 12 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 Z" fill="#e63946" />
    </Art>
  );
}

/** അക്ഷരം ഏത്? — the word വാതിൽ with its middle letter missing, and തി dropping into the gap */
export function MissingArt() {
  const tile = (x: number) => <rect x={x} y="33" width="16" height="18" rx="4" fill="#fff" stroke="#3d7be0" strokeWidth="2" />;
  return (
    <Art bg="#dbeafe">
      {tile(6)}
      <Ml x={14} y={46} size={11}>വാ</Ml>
      <rect x="24" y="33" width="16" height="18" rx="4" fill="#eef5ff" stroke="#3d7be0" strokeWidth="1.5" strokeDasharray="3 2" />
      {tile(42)}
      <Ml x={50} y={46} size={11}>ൽ</Ml>
      <path d="M32 26 V30 M29.5 28 L32 30.5 L34.5 28" fill="none" stroke="#3d7be0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="rotate(-8 32 16)">
        <rect x="23" y="9" width="18" height="16" rx="4" fill="#c99504" />
        <rect x="23" y="7" width="18" height="16" rx="4" fill="#f2b705" />
        <Ml x={32} y={19} size={11}>തി</Ml>
      </g>
    </Art>
  );
}

/** ഓർമ്മക്കളി — one card face down, one turned over */
export function MemoryArt() {
  return (
    <Art bg="#f9dde8">
      <g transform="rotate(-12 22 32)">
        <rect x="9" y="15" width="25" height="34" rx="5" fill="#f2b705" stroke="#c99504" strokeWidth="1.5" />
        <g transform="translate(21.5 32)" fill="#fff">
          {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx="0" cy="-5" r="3" transform={`rotate(${a})`} />)}
          <circle r="2.6" fill="#e8577e" />
        </g>
      </g>
      <g transform="rotate(10 42 32)">
        <rect x="30" y="15" width="25" height="34" rx="5" fill="#fff" stroke="#e8577e" strokeWidth="2" />
        <path d="M42.5 25 L48 32 L42.5 40 L37 32 Z" fill="#e63946" />
      </g>
    </Art>
  );
}

/** എഴുതാം — a pencil tracing a letter shape */
export function TraceArt() {
  return (
    <Art bg="#e2f3e8">
      <path d="M14 46 Q10 30 22 28 Q32 27 29 38 Q27 44 20 42" fill="none" stroke="#cbbfa9" strokeWidth="3" strokeDasharray="2 3" strokeLinecap="round" />
      <path d="M14 46 Q10 30 22 28 Q32 27 29 38" fill="none" stroke="#e63946" strokeWidth="3.5" strokeLinecap="round" />
      <g transform="rotate(40 42 26)">
        <rect x="37" y="6" width="10" height="34" rx="2" fill="#f2b705" stroke="#c99504" strokeWidth="1" />
        <rect x="37" y="6" width="10" height="6" rx="2" fill="#e8577e" />
        <path d="M37 40 L42 50 L47 40 Z" fill="#f6d5a8" />
        <path d="M40.5 47 L42 50 L43.5 47 Z" fill={INK} />
      </g>
    </Art>
  );
}

/** ഒന്ന് – പലത് — one ball becomes many */
export function PluralArt() {
  return (
    <Art bg="#dff3e4">
      <circle cx="17" cy="33" r="8" fill="#e63946" />
      <circle cx="14.5" cy="30.5" r="2" fill="#fff" opacity="0.6" />
      <path d="M28 33 H35 M32 29.5 L35.5 33 L32 36.5" fill="none" stroke="#2f9e5b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {[[46, 25], [53, 37], [41, 39]].map(([x, y], k) => (
        <g key={k}>
          <circle cx={x} cy={y} r="6.5" fill={['#e63946', '#3d7be0', '#f2b705'][k]} />
          <circle cx={x - 2} cy={y - 2} r="1.6" fill="#fff" opacity="0.6" />
        </g>
      ))}
    </Art>
  );
}

/** ശബ്ദമുണ്ടാക്കാം — a little bird singing */
export function SoundsArt() {
  return (
    <Art bg="#ffe6cc">
      <ellipse cx="26" cy="38" rx="14" ry="11" fill="#3d7be0" />
      <circle cx="33" cy="27" r="9" fill="#4f8ff0" />
      <path d="M26 38 Q20 30 14 36 Q20 42 26 38 Z" fill="#2a5db3" />
      <path d="M41 26 L48 28 L41 31 Z" fill="#f28c28" />
      <circle cx="35" cy="25" r="1.8" fill={INK} />
      <path d="M22 49 V53 M30 49 V53" stroke="#f28c28" strokeWidth="2" strokeLinecap="round" />
      <g fill={INK}>
        <path d="M49 12 V22" stroke={INK} strokeWidth="1.8" />
        <ellipse cx="46.5" cy="22" rx="3" ry="2.2" />
        <path d="M55 18 V26" stroke={INK} strokeWidth="1.6" />
        <ellipse cx="53" cy="26" rx="2.5" ry="1.8" />
      </g>
    </Art>
  );
}

/** കടങ്കഥ — a speech bubble with a big question mark */
export function RiddleArt() {
  return (
    <Art bg="#e0f2fe">
      <path d="M12 16 H52 A5 5 0 0 1 57 21 V40 A5 5 0 0 1 52 45 H28 L19 53 L20 45 H12 A5 5 0 0 1 7 40 V21 A5 5 0 0 1 12 16 Z" fill="#fff" stroke="#3d7be0" strokeWidth="2.5" strokeLinejoin="round" />
      <Ml x={32} y={39} size={22} fill="#e8577e">?</Ml>
      <path d="M50 8 l1.2 3.2 3.2 1.2 -3.2 1.2 -1.2 3.2 -1.2 -3.2 -3.2 -1.2 3.2 -1.2 Z" fill="#f2b705" />
    </Art>
  );
}

/** അക്ഷരമാല — toy letter blocks */
export function AlphabetArt() {
  return (
    <Art bg="#fde9b0">
      {[
        { x: 8, y: 32, c: '#e63946', t: 'അ', r: -6 },
        { x: 33, y: 32, c: '#3d7be0', t: 'ആ', r: 5 },
        { x: 20, y: 9, c: '#2fae66', t: 'ഇ', r: -2 },
      ].map((b) => (
        <g key={b.t} transform={`rotate(${b.r} ${b.x + 11} ${b.y + 11})`}>
          <rect x={b.x} y={b.y} width="23" height="23" rx="4" fill={b.c} />
          <Ml x={b.x + 11.5} y={b.y + 17} size={14} fill="#fff">{b.t}</Ml>
        </g>
      ))}
    </Art>
  );
}

/** കളികൾ — a game controller */
export function GamesArt() {
  return (
    <Art bg="#dbeafe">
      <path d="M16 22 H48 Q58 22 58 34 Q58 48 50 48 Q45 48 42 42 H22 Q19 48 14 48 Q6 48 6 34 Q6 22 16 22 Z" fill="#3d7be0" />
      <path d="M17 29 V39 M12 34 H22" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="44" cy="31" r="3" fill="#f2b705" />
      <circle cx="50" cy="36" r="3" fill="#e63946" />
      <circle cx="44" cy="40" r="3" fill="#2fae66" />
    </Art>
  );
}
