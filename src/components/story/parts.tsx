/* Characters and props for the animated story scenes.
 *
 * Everything is drawn on a 320×200 stage (see Stage). Characters are placed by their feet: (x, y) is the
 * point between the feet, and the figure extends upwards. Animation classes (a-*) live in styles/story.css.
 * Rule: an element with an `a-*` class never has an SVG `transform` attribute (CSS would override it), so
 * positioning is always on an outer <g> and animation on an inner one.
 */
import { useId, type CSSProperties, type ReactNode } from 'react';

const SKIN = '#c98a5a';
const HAIR = '#1d1410';
const INK = '#4a2c1a';

/** Stagger an animation: style={delay(0.6)} */
export const delay = (s: number) => ({ '--d': `${s}s` }) as CSSProperties;

interface Place {
  x: number;
  y: number;
  s?: number;
  /** Animation class for the whole thing, e.g. "a-hop" */
  anim?: string;
  style?: CSSProperties;
}

/** Position (outer g) + animate (inner g). */
function At({ x, y, s = 1, anim, style, children }: Place & { children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className={anim} style={style}>
        {children}
      </g>
    </g>
  );
}

// ---------- backgrounds ----------
export type Backdrop = 'day' | 'night' | 'indoor';

export function Stage({ backdrop, label, children }: { backdrop: Backdrop; label: string; children: ReactNode }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className="scene-svg" viewBox="0 0 320 200" role="img" aria-label={label}>
      <defs>
        <linearGradient id={`${id}-day`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd0ff" />
          <stop offset="1" stopColor="#e4f5ff" />
        </linearGradient>
        <linearGradient id={`${id}-night`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141f48" />
          <stop offset="1" stopColor="#3a4f8f" />
        </linearGradient>
      </defs>
      {backdrop === 'day' && (
        <>
          <rect width="320" height="200" fill={`url(#${id}-day)`} />
          <g transform="translate(286 30)">
            <g className="a-spin">
              {Array.from({ length: 8 }, (_, k) => (
                <line key={k} x1="0" y1="-24" x2="0" y2="-31" stroke="#ffc928" strokeWidth="3" strokeLinecap="round" transform={`rotate(${k * 45})`} />
              ))}
            </g>
            <circle r="18" fill="#ffd84d" />
          </g>
          <path d="M0 150 Q80 138 160 148 T320 146 V200 H0 Z" fill="#8fd27a" />
          <path d="M0 168 Q90 160 180 170 T320 166 V200 H0 Z" fill="#79c066" />
        </>
      )}
      {backdrop === 'night' && (
        <>
          <rect width="320" height="200" fill={`url(#${id}-night)`} />
          {[[30, 30], [70, 60], [110, 20], [250, 25], [290, 70], [140, 50], [20, 95], [300, 115], [215, 60]].map(([x, y], k) => (
            <circle key={k} className="a-twinkle" style={delay(k * 0.37)} cx={x} cy={y} r={k % 3 ? 1.4 : 2} fill="#fff8d6" />
          ))}
          <path d="M0 158 Q80 148 160 156 T320 154 V200 H0 Z" fill="#244a33" />
        </>
      )}
      {backdrop === 'indoor' && (
        <>
          <rect width="320" height="200" fill="#fbe7c6" />
          <rect y="146" width="320" height="6" fill="#d9a873" />
          <rect y="152" width="320" height="48" fill="#c98f5a" />
          {[40, 110, 180, 250].map((x) => <line key={x} x1={x} y1="152" x2={x - 20} y2="200" stroke="#b37b48" strokeWidth="1.5" />)}
        </>
      )}
      {children}
    </svg>
  );
}

export function Cloud({ x, y, s = 1, d = 0 }: { x: number; y: number; s?: number; d?: number }) {
  return (
    <At x={x} y={y} s={s} anim="a-drift" style={delay(d)}>
      <g fill="#fff" opacity="0.92">
        <ellipse cx="0" cy="0" rx="22" ry="10" />
        <ellipse cx="-14" cy="3" rx="14" ry="8" />
        <ellipse cx="14" cy="3" rx="15" ry="8" />
        <ellipse cx="2" cy="-7" rx="12" ry="9" />
      </g>
    </At>
  );
}

export function Window({ x, y, night = false }: { x: number; y: number; night?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-4" y="-4" width="58" height="50" rx="3" fill="#8b5a2b" />
      <rect width="50" height="42" fill={night ? '#2a3a73' : '#bfe6ff'} />
      {!night && <path d="M0 34 Q25 26 50 32 V42 H0 Z" fill="#8fd27a" />}
      <line x1="25" y1="0" x2="25" y2="42" stroke="#8b5a2b" strokeWidth="3" />
      <line x1="0" y1="21" x2="50" y2="21" stroke="#8b5a2b" strokeWidth="3" />
    </g>
  );
}

/** Little four-point sparkles that twinkle. */
export function Sparkles({ points, color = '#ffd23f' }: { points: [number, number][]; color?: string }) {
  return (
    <>
      {points.map(([x, y], k) => (
        <g key={k} transform={`translate(${x} ${y})`}>
          <path className="a-twinkle" style={delay(k * 0.3)} d="M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8 Z" fill={color} />
        </g>
      ))}
    </>
  );
}

export function Bubble({ x, y, w, children, d = 0 }: { x: number; y: number; w: number; children: ReactNode; d?: number }) {
  return (
    <At x={x} y={y} anim="a-pop" style={delay(d)}>
      <rect x={-w / 2} y="-16" width={w} height="30" rx="14" fill="#fff" stroke="#e2d3b0" strokeWidth="1.5" />
      <path d="M-8 13 L-14 24 L0 13 Z" fill="#fff" stroke="#e2d3b0" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="-9" y="10" width="10" height="5" fill="#fff" />
      <text y="5" textAnchor="middle" fontSize="15" fontWeight="700" fill={INK} className="scene-text">
        {children}
      </text>
    </At>
  );
}

// ---------- people ----------
type Arms = 'down' | 'up' | 'reach' | 'eat' | 'both-up';
type Person = Place & { arms?: Arms };

const armPaths: Record<Arms, string> = {
  down: 'M-6 -38 Q-12 -30 -14 -22 M6 -38 Q12 -30 14 -22',
  up: 'M-6 -38 Q-12 -30 -14 -22 M6 -38 Q13 -46 16 -56',
  reach: 'M-6 -38 Q-12 -30 -14 -22 M6 -38 Q14 -36 21 -33',
  eat: 'M-6 -38 Q-12 -30 -14 -22 M6 -38 Q17 -38 10 -47',
  'both-up': 'M-6 -38 Q-13 -46 -16 -56 M6 -38 Q13 -46 16 -56',
};

function Face({ y, glasses = false }: { y: number; glasses?: boolean }) {
  return (
    <>
      <circle cx="-3.5" cy={y} r="1.4" fill={HAIR} />
      <circle cx="3.5" cy={y} r="1.4" fill={HAIR} />
      {glasses && (
        <g fill="none" stroke="#555" strokeWidth="0.9">
          <circle cx="-4" cy={y} r="3.2" />
          <circle cx="4" cy={y} r="3.2" />
          <line x1="-0.8" y1={y} x2="0.8" y2={y} />
        </g>
      )}
      <circle cx="-6.5" cy={y + 3.5} r="2" fill="#ef8f8f" opacity="0.55" />
      <circle cx="6.5" cy={y + 3.5} r="2" fill="#ef8f8f" opacity="0.55" />
      <path d={`M-3 ${y + 5} Q0 ${y + 7.8} 3 ${y + 5}`} fill="none" stroke="#6b2b1b" strokeWidth="1.2" strokeLinecap="round" />
    </>
  );
}

function Limbs({ arms, legTop }: { arms: Arms; legTop: number }) {
  return (
    <>
      <path d={`M-5 ${legTop} L-6 -2 M5 ${legTop} L6 -2`} stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="-7" cy="-1" rx="4" ry="2" fill="#7b3f2a" />
      <ellipse cx="7" cy="-1" rx="4" ry="2" fill="#7b3f2a" />
      <path d={armPaths[arms]} fill="none" stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
    </>
  );
}

/** ഉമ — girl with pigtails and a pink frock */
export function Uma({ arms = 'down', ...place }: Person) {
  return (
    <At {...place}>
      <Limbs arms={arms} legTop={-18} />
      <path d="M-6 -42 Q0 -44 6 -42 L15 -16 Q0 -12 -15 -16 Z" fill="#e8577e" stroke="#c23d63" strokeWidth="1" />
      <path d="M-11 -22 Q0 -19 11 -22" fill="none" stroke="#fff" strokeWidth="1.4" strokeDasharray="2 2" />
      <rect x="-2" y="-46" width="4" height="5" fill={SKIN} />
      <circle cx="-12" cy="-51" r="4.5" fill={HAIR} />
      <circle cx="12" cy="-51" r="4.5" fill={HAIR} />
      <circle cx="-11" cy="-56" r="2" fill="#ffd23f" />
      <circle cx="11" cy="-56" r="2" fill="#ffd23f" />
      <circle cx="0" cy="-54" r="10" fill={SKIN} />
      <path d="M-10.5 -53 Q-11 -66 0 -66 Q11 -66 10.5 -53 Q7 -60 0 -59.5 Q-7 -60 -10.5 -53 Z" fill={HAIR} />
      <Face y={-54} />
    </At>
  );
}

/** രവി — boy in a blue shirt */
export function Ravi({ arms = 'down', ...place }: Person) {
  return (
    <At {...place}>
      <Limbs arms={arms} legTop={-15} />
      <path d="M-9 -22 L9 -22 L8 -13 L1 -13 L0 -17 L-1 -13 L-8 -13 Z" fill="#2b3a55" />
      <path d="M-7 -42 L7 -42 L9 -21 L-9 -21 Z" fill="#3d7be0" stroke="#2a5db3" strokeWidth="1" />
      <rect x="-2" y="-46" width="4" height="5" fill={SKIN} />
      <circle cx="0" cy="-54" r="10" fill={SKIN} />
      <path d="M-10.5 -54 Q-10 -66 0 -66 Q10 -66 10.5 -54 Q8 -60 2 -60.5 Q-6 -61 -10.5 -54 Z" fill={HAIR} />
      <Face y={-54} />
    </At>
  );
}

/** മുത്തശ്ശി — grandmother in a white-and-gold saree */
export function Grandma({ arms = 'down', ...place }: Person) {
  return (
    <At {...place}>
      <path d={armPaths[arms]} transform="translate(0 -8)" fill="none" stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
      <path d="M-9 -50 Q0 -53 9 -50 L14 0 L-14 0 Z" fill="#fffaf0" stroke="#d9c9a8" strokeWidth="1" />
      <path d="M-13.5 -2 L13.5 -2" stroke="#e0a800" strokeWidth="3" />
      <path d="M-8 -49 L12 -18" stroke="#e0a800" strokeWidth="3" />
      <rect x="-2" y="-54" width="4" height="5" fill={SKIN} />
      <circle cx="8" cy="-71" r="4.5" fill="#d6d6d6" />
      <circle cx="0" cy="-62" r="10" fill={SKIN} />
      <path d="M-10.5 -61 Q-10 -73 0 -73 Q10 -73 10.5 -61 Q6 -67 0 -67 Q-6 -67 -10.5 -61 Z" fill="#d6d6d6" />
      <Face y={-62} glasses />
    </At>
  );
}

/** അപ്പൂപ്പൻ — grandfather in a white shirt and mundu */
export function Grandpa({ arms = 'down', ...place }: Person) {
  return (
    <At {...place}>
      <path d={armPaths[arms]} transform="translate(0 -8)" fill="none" stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
      <path d="M-10 -30 L10 -30 L11 0 L-11 0 Z" fill="#fffdf5" stroke="#d9c9a8" strokeWidth="1" />
      <path d="M-9 -50 L9 -50 L11 -28 L-11 -28 Z" fill="#f3efe2" stroke="#d9c9a8" strokeWidth="1" />
      <path d="M-8 -50 Q-3 -40 -9 -30" fill="none" stroke="#e0a800" strokeWidth="3" />
      <rect x="-2" y="-54" width="4" height="5" fill={SKIN} />
      <circle cx="0" cy="-62" r="10" fill={SKIN} />
      <path d="M-10 -64 Q-11 -58 -9 -55 M10 -64 Q11 -58 9 -55" fill="none" stroke="#dcdcdc" strokeWidth="3" strokeLinecap="round" />
      <Face y={-63} glasses />
      <path d="M-4.5 -58 Q0 -60 4.5 -58 Q0 -56 -4.5 -58 Z" fill="#e8e8e8" stroke="#bbb" strokeWidth="0.5" />
    </At>
  );
}

// ---------- animals ----------
export function Parrot(place: Place) {
  return (
    <At {...place}>
      <path d="M-12 2 L-34 12 L-30 6 L-12 5 Z" fill="#1f8a3a" />
      <ellipse cx="0" cy="0" rx="15" ry="8.5" fill="#2fb34a" />
      <circle cx="13" cy="-6" r="7.5" fill="#35c254" />
      <path d="M8 -1 Q13 2 18 -1" fill="none" stroke="#e63946" strokeWidth="1.6" />
      <path d="M18 -9 Q26 -7 21 0 Q20 -4 17 -4 Z" fill="#e63946" />
      <circle cx="14.5" cy="-8" r="1.5" fill={HAIR} />
      <g transform="translate(2 -3)">
        <path className="a-flap" d="M-8 0 Q0 -22 12 -4 Z" fill="#1f8a3a" />
      </g>
    </At>
  );
}

export function Cat(place: Place) {
  return (
    <At {...place}>
      <g transform="translate(-20 -16)">
        <path className="a-tail" d="M0 0 Q-16 -10 -12 -26" fill="none" stroke="#e8964a" strokeWidth="5" strokeLinecap="round" />
      </g>
      <ellipse cx="0" cy="-14" rx="22" ry="13" fill="#f4a65a" />
      <path d="M-8 -26 Q-6 -16 -9 -4 M2 -27 Q4 -16 1 -3" fill="none" stroke="#d9823a" strokeWidth="2.5" />
      <path d="M-14 -4 V0 M-6 -4 V0 M12 -4 V0" stroke="#e8964a" strokeWidth="5" strokeLinecap="round" />
      <g transform="translate(18 -18)">
        <g className="a-lap">
          <path d="M3 -8 L6 -18 L11 -9 Z M15 -8 L19 -17 L21 -6 Z" fill="#f4a65a" />
          <circle cx="12" cy="0" r="10" fill="#f4a65a" />
          <path d="M7 -2 Q9 0 11 -2 M15 -2 Q17 0 19 -2" fill="none" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M14 4 L22 3 M14 6 L22 7" stroke="#fff" strokeWidth="0.8" />
          <ellipse cx="17" cy="9" rx="2" ry="2.5" fill="#f08a9c" />
        </g>
      </g>
    </At>
  );
}

export function Dog(place: Place) {
  return (
    <At {...place}>
      <g transform="translate(-22 -26)">
        <path className="a-tail fast" d="M0 0 Q-10 -6 -10 -18" fill="none" stroke="#b07a46" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="M-14 -6 V0 M-6 -6 V0 M10 -6 V0 M18 -6 V0" stroke="#9a6638" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="0" cy="-18" rx="24" ry="13" fill="#b07a46" />
      <ellipse cx="-4" cy="-14" rx="10" ry="6" fill="#e9c79a" />
      <g transform="translate(22 -30)">
        <g className="a-bark">
          <circle cx="0" cy="0" r="12" fill="#b07a46" />
          <ellipse cx="11" cy="4" rx="8" ry="6" fill="#e9c79a" />
          <circle cx="18" cy="1" r="2.6" fill={HAIR} />
          <path d="M8 8 Q13 13 18 8" fill="#c0392b" stroke={INK} strokeWidth="1" />
          <circle cx="3" cy="-3" r="1.8" fill={HAIR} />
          <path d="M-8 -8 Q-16 0 -10 12 Q-4 6 -4 -6 Z" fill="#7a4e28" />
        </g>
      </g>
    </At>
  );
}

// ---------- things ----------
export function Kite({ face = false, ...place }: Place & { face?: boolean }) {
  return (
    <At {...place}>
      <g transform="translate(0 24)">
        <g className="a-wiggle">
          <path d="M0 0 Q-7 10 1 18 Q9 26 1 34" fill="none" stroke="#6b5d4f" strokeWidth="1.2" />
          {[[-3, 9], [4, 22], [1, 33]].map(([x, y], k) => (
            <path key={k} d={`M${x - 4} ${y - 3} L${x + 4} ${y + 3} M${x + 4} ${y - 3} L${x - 4} ${y + 3}`} stroke={['#ffd23f', '#3d7be0', '#2fae66'][k]} strokeWidth="2.4" />
          ))}
        </g>
      </g>
      <path d="M0 -22 L16 0 L0 24 L-16 0 Z" fill="#e63946" stroke="#9b1c26" strokeWidth="2" strokeLinejoin="round" />
      <path d="M0 -22 L16 0 L0 0 Z" fill="#ff6b6b" />
      <path d="M0 -22 V24 M-16 0 H16" stroke="#9b1c26" strokeWidth="1.2" />
      {face && (
        <>
          <circle cx="-5" cy="-3" r="1.8" fill={HAIR} />
          <circle cx="5" cy="-3" r="1.8" fill={HAIR} />
          <path d="M-4 4 Q0 8 4 4" fill="none" stroke={HAIR} strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
    </At>
  );
}

export function FlowerPot(place: Place) {
  return (
    <At {...place}>
      <path d="M-14 -36 Q-26 -54 -20 -66 M14 -36 Q26 -52 22 -64 M0 -36 Q4 -52 -2 -62" fill="none" stroke="#3c9d4e" strokeWidth="3" />
      <ellipse cx="-21" cy="-64" rx="7" ry="4" fill="#4fb563" transform="rotate(-40 -21 -64)" />
      <ellipse cx="22" cy="-62" rx="7" ry="4" fill="#4fb563" transform="rotate(40 22 -62)" />
      <circle cx="-2" cy="-64" r="5" fill="#ffd23f" />
      <path d="M-22 -30 L22 -30 L16 0 L-16 0 Z" fill="#c8643b" />
      <rect x="-25" y="-36" width="50" height="7" rx="2" fill="#d97a4a" />
      <path d="M-18 -18 Q0 -12 18 -18" fill="none" stroke="#a84f2c" strokeWidth="1.5" />
    </At>
  );
}

export function Tree(place: Place) {
  return (
    <At {...place}>
      <path d="M-9 0 Q-6 -40 -7 -70 L7 -70 Q6 -40 9 0 Z" fill="#8b5a2b" />
      <path d="M2 -58 Q16 -64 26 -78" fill="none" stroke="#8b5a2b" strokeWidth="5" strokeLinecap="round" />
      <g className="a-sway-soft">
        <circle cx="-26" cy="-88" r="28" fill="#3c9d4e" />
        <circle cx="24" cy="-94" r="30" fill="#3c9d4e" />
        <circle cx="-2" cy="-118" r="30" fill="#4fb563" />
        <circle cx="-4" cy="-86" r="24" fill="#4fb563" />
      </g>
    </At>
  );
}

export function Nest({ eggs = 0, ...place }: Place & { eggs?: number }) {
  return (
    <At {...place}>
      {[-10, 0, 10].slice(0, eggs).map((x, k) => (
        <g key={x} transform={`translate(${x} ${k === 1 ? -11 : -8})`}>
          <g className="a-pop" style={delay(0.5 + k * 0.45)}>
            <ellipse className={k === 1 ? 'a-wobble' : undefined} rx="6" ry="8" fill="#f6f1e4" stroke="#cbbf9f" strokeWidth="1" />
          </g>
        </g>
      ))}
      <path d="M-24 -6 Q0 14 24 -6 Q20 8 0 9 Q-20 8 -24 -6 Z" fill="#a0703c" />
      <path d="M-22 -4 Q-4 6 18 -2 M-18 2 Q2 10 22 -4 M-20 -6 Q0 4 20 2" fill="none" stroke="#7a5228" strokeWidth="1.2" />
    </At>
  );
}

export function Moon({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle className="a-glow" r={r * 1.5} fill="#fff6c8" opacity="0.25" />
      <circle r={r} fill="#fff2a8" />
      <circle cx={-r * 0.45} cy={-r * 0.4} r={r * 0.14} fill="#f1df84" />
      <circle cx={r * 0.5} cy={r * 0.35} r={r * 0.1} fill="#f1df84" />
      <path d={`M${-r * 0.42} ${-r * 0.08} q${r * 0.14} ${-r * 0.14} ${r * 0.28} 0 M${r * 0.14} ${-r * 0.08} q${r * 0.14} ${-r * 0.14} ${r * 0.28} 0`} fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <g transform={`translate(0 ${r * 0.28})`}>
        <path className="a-smile" d={`M${-r * 0.3} 0 Q0 ${r * 0.3} ${r * 0.3} 0`} fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <circle cx={-r * 0.5} cy={r * 0.2} r={r * 0.1} fill="#f6a5a5" opacity="0.6" />
      <circle cx={r * 0.5} cy={r * 0.2} r={r * 0.1} fill="#f6a5a5" opacity="0.6" />
    </g>
  );
}

const starPath = (r: number) =>
  Array.from({ length: 10 }, (_, k) => {
    const a = (Math.PI / 5) * k - Math.PI / 2;
    const rr = k % 2 ? r * 0.45 : r;
    return `${k ? 'L' : 'M'}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`;
  }).join(' ') + ' Z';

export function SmilingStar({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="a-pulse">
        <path d={starPath(r * 1.35)} fill="#fff6c8" opacity="0.25" />
        <path d={starPath(r)} fill="#ffd84d" stroke="#f0b400" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx={-r * 0.18} cy={-r * 0.05} r={r * 0.06} fill={INK} />
        <circle cx={r * 0.18} cy={-r * 0.05} r={r * 0.06} fill={INK} />
        <g transform={`translate(0 ${r * 0.12})`}>
          <path className="a-smile" d={`M${-r * 0.15} 0 Q0 ${r * 0.16} ${r * 0.15} 0`} fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}

export function Steam({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-12, 0, 12].map((dx, k) => (
        <g key={dx} transform={`translate(${dx} 0)`}>
          <path className="a-steam" style={delay(k * 0.6)} d="M0 0 q-5 -8 0 -16 q5 -8 0 -16" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

export function Neyyappam({ x, y, r = 8 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#9a5b22" stroke="#6e3d12" strokeWidth="1" />
      <circle cx={-r * 0.3} cy={-r * 0.3} r={r * 0.18} fill="#7a4415" />
      <circle cx={r * 0.35} cy={-r * 0.1} r={r * 0.15} fill="#7a4415" />
      <circle cx={0} cy={r * 0.4} r={r * 0.16} fill="#7a4415" />
    </g>
  );
}

export function Vada({ x, y, r = 10 }: { x: number; y: number; r?: number }) {
  const h = r * 0.32;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M${-r} 0 a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z M${-h} 0 a${h} ${h} 0 1 1 ${2 * h} 0 a${h} ${h} 0 1 1 ${-2 * h} 0 Z`}
        fill="#c98a3a"
        stroke="#8f5a1c"
        strokeWidth="1"
        fillRule="evenodd"
      />
      <circle cx={-r * 0.55} cy={-r * 0.4} r="1" fill="#6b8f2a" />
      <circle cx={r * 0.5} cy={r * 0.45} r="1" fill="#6b8f2a" />
    </g>
  );
}

export function Candy({ x, y, color, anim, d = 0 }: { x: number; y: number; color: string; anim?: string; d?: number }) {
  return (
    <At x={x} y={y} anim={anim} style={delay(d)}>
      <path d="M-7 0 L-12 -4 L-12 4 Z M7 0 L12 -4 L12 4 Z" fill={color} />
      <ellipse rx="7" ry="5" fill={color} />
      <path d="M-3 -4 Q0 0 -3 4 M2 -4 Q5 0 2 4" fill="none" stroke="#fff" strokeWidth="1" opacity="0.8" />
    </At>
  );
}

export function Tomato({ x, y, r, face = false }: { x: number; y: number; r: number; face?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx={r * 1.06} ry={r} fill="#e63946" />
      <ellipse cx={-r * 0.4} cy={-r * 0.4} rx={r * 0.22} ry={r * 0.12} fill="#fff" opacity="0.45" transform={`rotate(-30 ${-r * 0.4} ${-r * 0.4})`} />
      <path d={starPath(r * 0.42)} transform={`translate(0 ${-r * 0.85}) scale(1 0.5)`} fill="#2f8f3e" />
      <path d={`M0 ${-r * 0.95} q2 ${-r * 0.2} ${r * 0.12} ${-r * 0.28}`} fill="none" stroke="#2f8f3e" strokeWidth="2" />
      {face && (
        <>
          <circle cx={-r * 0.3} cy={-r * 0.1} r={r * 0.09} fill={INK} />
          <circle cx={r * 0.3} cy={-r * 0.1} r={r * 0.09} fill={INK} />
          <circle cx={-r * 0.33} cy={-r * 0.14} r={r * 0.03} fill="#fff" />
          <circle cx={r * 0.27} cy={-r * 0.14} r={r * 0.03} fill="#fff" />
          <circle cx={-r * 0.55} cy={r * 0.15} r={r * 0.1} fill="#ff9aa2" opacity="0.7" />
          <circle cx={r * 0.55} cy={r * 0.15} r={r * 0.1} fill="#ff9aa2" opacity="0.7" />
          <g transform={`translate(0 ${r * 0.28})`}>
            <ellipse className="a-talk" rx={r * 0.16} ry={r * 0.12} fill="#7a1c22" />
          </g>
        </>
      )}
    </g>
  );
}

export function Brinjal({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(20)`}>
      <ellipse cx="0" cy="8" rx="7" ry="12" fill="#6b3fa0" />
      <ellipse cx="-2" cy="4" rx="1.5" ry="5" fill="#fff" opacity="0.3" />
      <path d="M-6 -3 L0 -6 L6 -3 L3 0 L-3 0 Z" fill="#3c9d4e" />
      <rect x="-1" y="-11" width="2" height="6" fill="#3c9d4e" />
    </g>
  );
}

export function Carrot({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-3 0 Q-8 -12 -6 -18 M0 0 Q0 -14 2 -20 M3 0 Q8 -10 9 -16" fill="none" stroke="#3c9d4e" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M-6 0 L6 0 L0 20 Z" fill="#f28c28" />
      <path d="M-3 6 L1 6 M-1 11 L2 11" stroke="#c96a12" strokeWidth="1" />
    </g>
  );
}

export function Chilli({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 Q4 14 -6 24 Q2 14 -3 2 Z" fill="#d62828" />
      <path d="M-2 1 Q0 -4 4 -6" fill="none" stroke="#3c9d4e" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

export function Cabbage({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="13" fill="#9ccc65" />
      <path d="M-13 0 Q-6 -10 0 -13 M13 0 Q6 -10 0 -13 M-9 9 Q0 0 9 9" fill="none" stroke="#7cb342" strokeWidth="2" />
      <circle r="5" fill="#c5e1a5" />
    </g>
  );
}

/** Small round plant with a few fruit on it */
export function Plant({ x, y, children }: { x: number; y: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 V-26 M0 -12 Q-10 -18 -14 -26 M0 -16 Q10 -22 14 -30" fill="none" stroke="#3c9d4e" strokeWidth="2.5" />
      <ellipse cx="-14" cy="-28" rx="7" ry="4" fill="#4fb563" />
      <ellipse cx="14" cy="-32" rx="7" ry="4" fill="#4fb563" />
      <ellipse cx="0" cy="-30" rx="6" ry="4" fill="#4fb563" />
      {children}
    </g>
  );
}

export function Jar({ x, y, children }: { x: number; y: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-20" y="-44" width="40" height="44" rx="8" fill="#eaf6ff" opacity="0.85" stroke="#9cc4e4" strokeWidth="1.5" />
      {children}
      <rect x="-16" y="-50" width="32" height="8" rx="3" fill="#e63946" />
      <rect x="-14" y="-40" width="4" height="30" rx="2" fill="#fff" opacity="0.7" />
    </g>
  );
}

export function Stall({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="6" y="56" width="5" height="94" fill="#8b5a2b" />
      <rect x="125" y="56" width="5" height="94" fill="#8b5a2b" />
      <rect x="0" y="40" width="136" height="18" fill="#e63946" />
      {Array.from({ length: 8 }, (_, k) => (
        <g key={k}>
          <rect x={k * 17} y="40" width="8.5" height="18" fill="#fff4cc" />
          <path d={`M${k * 17} 58 a8.5 8.5 0 0 0 17 0 Z`} fill={k % 2 ? '#fff4cc' : '#e63946'} />
        </g>
      ))}
      <rect x="0" y="104" width="136" height="46" fill="#c98f5a" />
      <rect x="0" y="100" width="136" height="7" fill="#a86b40" />
    </g>
  );
}
