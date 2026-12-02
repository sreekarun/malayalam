/* Hand-drawn SVG pictures for words that have no emoji.
 * Each is a 100×100 drawing sized like an emoji (1em), so it can sit wherever an emoji does.
 */
import { useId, type ReactNode } from 'react';

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg className="pic-svg" viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true">
      {children}
    </svg>
  );
}

/** Staggered dots inside an ellipse — used for textures (jackfruit spikes, coconut flecks). */
function dotGrid(cx: number, cy: number, rx: number, ry: number, step: number) {
  const pts: [number, number][] = [];
  for (let y = cy - ry; y <= cy + ry; y += step) {
    const off = (Math.round((y - cy + ry) / step) % 2) * (step / 2);
    for (let x = cx - rx + off; x <= cx + rx; x += step) {
      if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 0.82) pts.push([x, y]);
    }
  }
  return pts;
}

export function Dragonfly() {
  return (
    <Svg>
      <g fill="#bfe6ff" fillOpacity={0.75} stroke="#3b82c4" strokeWidth={1.6}>
        <ellipse cx="27" cy="30" rx="24" ry="7" transform="rotate(-12 27 30)" />
        <ellipse cx="73" cy="30" rx="24" ry="7" transform="rotate(12 73 30)" />
        <ellipse cx="29" cy="42" rx="21" ry="6.5" transform="rotate(14 29 42)" />
        <ellipse cx="71" cy="42" rx="21" ry="6.5" transform="rotate(-14 71 42)" />
      </g>
      <path d="M47 40 L53 40 L52 92 Q50 96 48 92 Z" fill="#1f9e6e" stroke="#11634a" strokeWidth={1.2} />
      <g stroke="#11634a" strokeWidth={1.2}>
        {[50, 58, 66, 74, 82].map((y, i) => (
          <line key={y} x1={47.5 + i * 0.2} y1={y} x2={52.5 - i * 0.2} y2={y} />
        ))}
      </g>
      <ellipse cx="50" cy="34" rx="6" ry="8" fill="#1f9e6e" stroke="#11634a" strokeWidth={1.2} />
      <circle cx="44.5" cy="21" r="5.5" fill="#2b5fab" stroke="#1a3d73" strokeWidth={1} />
      <circle cx="55.5" cy="21" r="5.5" fill="#2b5fab" stroke="#1a3d73" strokeWidth={1} />
      <circle cx="43.3" cy="19.5" r="1.6" fill="#fff" />
      <circle cx="54.3" cy="19.5" r="1.6" fill="#fff" />
    </Svg>
  );
}

/** കൊക്ക് — white egret of Kerala paddy fields */
export function Stork() {
  const neck = 'M44 50 Q34 40 38 30 Q42 22 34 17';
  return (
    <Svg>
      <g stroke="#3a3a3a" strokeWidth={2} strokeLinecap="round">
        <line x1="56" y1="62" x2="52" y2="93" />
        <line x1="62" y1="62" x2="66" y2="93" />
        <line x1="52" y1="93" x2="45" y2="95" />
        <line x1="66" y1="93" x2="73" y2="95" />
      </g>
      <path d={neck} fill="none" stroke="#9aa5ad" strokeWidth={9} strokeLinecap="round" />
      <path d={neck} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <path d="M40 52 Q52 38 76 46 Q92 52 94 66 Q80 62 66 64 Q48 66 40 52 Z" fill="#fff" stroke="#9aa5ad" strokeWidth={1.6} />
      <path d="M56 50 Q70 46 84 56" fill="none" stroke="#c9d1d6" strokeWidth={1.6} />
      <circle cx="33" cy="17" r="6.5" fill="#fff" stroke="#9aa5ad" strokeWidth={1.6} />
      <polygon points="28,15 5,21 28,20" fill="#f2b705" stroke="#c48f00" strokeWidth={1} />
      <circle cx="32" cy="15.5" r="1.6" fill="#222" />
    </Svg>
  );
}

/** പുതപ്പ് — folded checked blanket */
export function Blanket() {
  return (
    <Svg>
      <rect x="10" y="26" width="80" height="54" rx="7" fill="#e76f51" stroke="#a8432c" strokeWidth={2} />
      <g stroke="#f4a261" strokeWidth={5} opacity={0.85}>
        {[30, 50, 70].map((x) => <line key={x} x1={x} y1="27" x2={x} y2="79" />)}
        {[44, 62].map((y) => <line key={y} x1="11" y1={y} x2="89" y2={y} />)}
      </g>
      <path d="M10 33 Q10 26 17 26 L90 26 L90 40 Q60 34 10 46 Z" fill="#f08a6c" stroke="#a8432c" strokeWidth={2} />
      <g stroke="#a8432c" strokeWidth={2} strokeLinecap="round">
        {[16, 24, 32, 40, 48, 56, 64, 72, 80].map((x) => <line key={x} x1={x} y1="81" x2={x} y2="88" />)}
      </g>
    </Svg>
  );
}

/** കുയിൽ — Asian koel: glossy black, red eye, pale green beak */
export function Cuckoo() {
  return (
    <Svg>
      <path d="M6 80 Q50 74 96 82" stroke="#7a4a21" strokeWidth={5} fill="none" strokeLinecap="round" />
      <polygon points="64,58 95,76 90,82 60,66" fill="#1c1c2b" />
      <ellipse cx="48" cy="56" rx="22" ry="13" transform="rotate(-12 48 56)" fill="#1c1c2b" />
      <path d="M40 52 Q56 44 70 58 Q56 56 44 62 Z" fill="#3a3a55" />
      <circle cx="28" cy="42" r="11" fill="#1c1c2b" />
      <polygon points="19,39 5,44 19,46" fill="#b8d08a" stroke="#7d9a52" strokeWidth={1} />
      <circle cx="25" cy="40" r="3" fill="#e63946" />
      <circle cx="25" cy="40" r="1.2" fill="#111" />
      <g stroke="#444" strokeWidth={2}>
        <line x1="46" y1="68" x2="44" y2="78" />
        <line x1="54" y1="68" x2="54" y2="78" />
      </g>
    </Svg>
  );
}

/** കീരി — mongoose */
export function Mongoose() {
  const edge = { stroke: '#5e4a30', strokeWidth: 1.4 };
  return (
    <Svg>
      <path d="M70 50 Q92 52 97 30 Q90 50 72 62 Z" fill="#8c7350" {...edge} />
      <g fill="#7a6342">
        <rect x="30" y="58" width="6" height="16" rx="3" />
        <rect x="40" y="60" width="6" height="15" rx="3" />
        <rect x="58" y="60" width="6" height="15" rx="3" />
        <rect x="66" y="58" width="6" height="16" rx="3" />
      </g>
      <ellipse cx="50" cy="54" rx="26" ry="11" fill="#a68a64" {...edge} />
      <path d="M40 50 Q50 46 62 50" stroke="#8c7350" strokeWidth={1.4} fill="none" />
      <ellipse cx="22" cy="49" rx="12" ry="8.5" fill="#a68a64" {...edge} />
      <path d="M12 46 L3 54 L14 54 Z" fill="#a68a64" {...edge} strokeLinejoin="round" />
      <circle cx="4" cy="54" r="1.8" fill="#2a1d10" />
      <circle cx="25" cy="42" r="3.5" fill="#8c7350" stroke="#5e4a30" strokeWidth={1} />
      <circle cx="17" cy="47" r="1.8" fill="#1a1208" />
    </Svg>
  );
}

/** നെയ്യപ്പം — golden fried sweet */
export function Neyyappam() {
  const bubbles: [number, number, number][] = [[38, 40, 5], [58, 38, 4], [64, 56, 5], [44, 62, 4.5], [52, 50, 3.5], [34, 54, 3], [60, 68, 3]];
  return (
    <Svg>
      <ellipse cx="50" cy="80" rx="40" ry="8" fill="#e8e1d4" />
      <circle cx="50" cy="52" r="34" fill="#a0521c" stroke="#6e3610" strokeWidth={2} />
      <circle cx="50" cy="52" r="27" fill="#c06a28" />
      {bubbles.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#d98a42" stroke="#8a4515" strokeWidth={1} />
      ))}
      <path d="M28 38 Q36 26 50 24" stroke="#f0b070" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
    </Svg>
  );
}

/** പുട്ട് — steamed rice cylinder with coconut layers, on a banana leaf */
export function Puttu() {
  return (
    <Svg>
      <ellipse cx="50" cy="80" rx="46" ry="12" transform="rotate(-8 50 80)" fill="#4caf50" stroke="#2e7d32" strokeWidth={1.6} />
      <path d="M6 86 Q50 74 94 74" stroke="#2e7d32" strokeWidth={1.4} fill="none" />
      <rect x="30" y="22" width="40" height="56" rx="8" fill="#fbfaf5" stroke="#cfc8b8" strokeWidth={2} />
      <ellipse cx="50" cy="24" rx="20" ry="5" fill="#fff" stroke="#cfc8b8" strokeWidth={2} />
      {[40, 58].map((y) => (
        <g key={y}>
          <rect x="31" y={y} width="38" height="6" fill="#efe6cf" />
          {dotGrid(50, y + 3, 17, 2, 4).map(([x, dy]) => (
            <circle key={`${x}-${dy}`} cx={x} cy={dy} r={0.8} fill="#c9b98f" />
          ))}
        </g>
      ))}
    </Svg>
  );
}

/** മേശ — wooden table */
export function Table() {
  return (
    <Svg>
      <polygon points="12,40 88,40 96,32 22,32" fill="#c98a4b" stroke="#7b4a1e" strokeWidth={2} strokeLinejoin="round" />
      <rect x="12" y="40" width="76" height="8" fill="#a0632e" stroke="#7b4a1e" strokeWidth={2} />
      <g fill="#a0632e" stroke="#7b4a1e" strokeWidth={2}>
        <rect x="16" y="48" width="7" height="40" />
        <rect x="77" y="48" width="7" height="40" />
        <rect x="86" y="38" width="5" height="40" />
      </g>
      <rect x="23" y="48" width="54" height="7" fill="#8a5326" stroke="#7b4a1e" strokeWidth={1.6} />
    </Svg>
  );
}

/** വെണ്ടയ്ക്ക — okra */
export function Okra() {
  return (
    <Svg>
      <g transform="rotate(-38 50 52)">
        <path d="M37 18 Q50 8 63 18 L57 90 Q50 102 43 90 Z" fill="#6cbf4a" stroke="#3f7f27" strokeWidth={1.8} />
        <g stroke="#4f9a34" strokeWidth={1.4} fill="none">
          <path d="M43 20 L46.5 90" />
          <path d="M50 18 L50 96" />
          <path d="M57 20 L53.5 90" />
        </g>
        <path d="M36 19 Q50 6 64 19 Q50 26 36 19 Z" fill="#3f7f27" />
        <rect x="48" y="4" width="4" height="10" rx="2" fill="#5b7f2a" />
      </g>
    </Svg>
  );
}

/** പാവയ്ക്ക — bitter gourd with bumpy skin */
export function BitterGourd() {
  const clipId = useId();
  const shape = 'M50 6 C74 22 74 68 50 96 C26 68 26 22 50 6 Z';
  const bumps: [number, number][] = [];
  for (let y = 10; y <= 92; y += 5.5) {
    const off = (Math.round(y / 5.5) % 2) * 3;
    for (let x = 28 + off; x <= 72; x += 6) bumps.push([x, y]);
  }
  return (
    <Svg>
      <defs>
        <clipPath id={clipId}>
          <path d={shape} />
        </clipPath>
      </defs>
      <g transform="rotate(-30 50 50)">
        <path d={shape} fill="#3d9c3a" />
        <g clipPath={`url(#${CSS.escape(clipId)})`}>
          {bumps.map(([x, y]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.3" ry="3" fill="#7fd36a" />)}
        </g>
        <path d={shape} fill="none" stroke="#256b23" strokeWidth={1.8} />
        <path d="M50 8 Q48 2 52 0" stroke="#6b5a2a" strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    </Svg>
  );
}

/** ചക്ക — jackfruit with spiky skin */
export function Jackfruit() {
  return (
    <Svg>
      <path d="M50 18 Q52 8 60 4" stroke="#6b4a1e" strokeWidth={4} fill="none" strokeLinecap="round" />
      <ellipse cx="50" cy="57" rx="31" ry="38" fill="#a5c43c" stroke="#5f7d17" strokeWidth={2} />
      {dotGrid(50, 57, 29, 36, 6).map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={1.6} fill="#6f9a1e" />)}
      <path d="M30 40 Q34 28 44 24" stroke="#d4e88a" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
    </Svg>
  );
}

/** ഊഞ്ഞാൽ — swing hanging from a branch */
export function Swing() {
  return (
    <Svg>
      <path d="M2 14 Q50 6 98 16" stroke="#7a4a21" strokeWidth={7} fill="none" strokeLinecap="round" />
      <g fill="#4caf50">
        <ellipse cx="14" cy="10" rx="8" ry="4" />
        <ellipse cx="84" cy="10" rx="8" ry="4" />
        <ellipse cx="52" cy="6" rx="7" ry="3.5" />
      </g>
      <g stroke="#b08850" strokeWidth={2.5}>
        <line x1="30" y1="13" x2="28" y2="72" />
        <line x1="70" y1="13" x2="72" y2="72" />
      </g>
      <rect x="20" y="70" width="60" height="8" rx="3" fill="#c0392b" stroke="#7d2318" strokeWidth={1.6} />
    </Svg>
  );
}

function Wheel({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy="80" r="13" fill="#8b5a2b" stroke="#4e3216" strokeWidth={2} />
      <circle cx={cx} cy="80" r="3" fill="#4e3216" />
      {[0, 45, 90, 135].map((a) => (
        <line key={a} x1={cx} y1="67" x2={cx} y2="93" stroke="#4e3216" strokeWidth={1.6} transform={`rotate(${a} ${cx} 80)`} />
      ))}
    </g>
  );
}

/** രഥം — temple chariot */
export function Chariot() {
  return (
    <Svg>
      <line x1="50" y1="4" x2="50" y2="14" stroke="#555" strokeWidth={1.6} />
      <polygon points="50,4 60,7 50,10" fill="#e63946" />
      <polygon points="50,12 70,30 30,30" fill="#f2b705" stroke="#a87b00" strokeWidth={1.6} />
      <polygon points="50,22 76,40 24,40" fill="#f7c948" stroke="#a87b00" strokeWidth={1.6} />
      <rect x="28" y="40" width="44" height="20" fill="#c0392b" stroke="#7d2318" strokeWidth={1.6} />
      <rect x="44" y="44" width="12" height="16" fill="#7d2318" />
      <rect x="18" y="60" width="64" height="9" fill="#8b5a2b" stroke="#4e3216" strokeWidth={1.6} />
      <Wheel cx={32} />
      <Wheel cx={68} />
    </Svg>
  );
}
