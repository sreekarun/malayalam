/* Animated story scenes: one picture per "Read together" line of each lesson (same order as lesson.read).
 * The sentence is read aloud from its recording while the scene plays.
 */
import type { ComponentType } from 'react';
import {
  Brinjal, Bubble, Cabbage, Candy, Carrot, Cat, Chilli, Cloud, delay, Dog, FlowerPot, Grandma, Grandpa,
  Jar, Kite, Moon, Nest, Neyyappam, Parrot, Plant, Ravi, SmilingStar, Sparkles, Stage, Stall, Steam, Tomato,
  Tree, Uma, Vada, Window,
} from '../components/story/parts';

export type Scene = ComponentType<{ label: string }>;

// ---------- Lesson 1: ഹായ്... പട്ടം! ----------
const UmaOpensDoor: Scene = ({ label }) => (
  <Stage backdrop="indoor" label={label}>
    <Window x={28} y={44} />
    {/* doorway with a peek of the garden (and the kite in the pot) */}
    <rect x="166" y="36" width="88" height="116" fill="#8b5a2b" />
    <rect x="172" y="42" width="76" height="110" fill="#bfe6ff" />
    <path d="M172 120 Q210 112 248 118 V152 H172 Z" fill="#8fd27a" />
    <FlowerPot x={222} y={146} s={0.55} />
    <Kite x={226} y={110} s={0.45} />
    <polygon className="a-fade-in" style={delay(1.6)} points="172,152 248,152 300,200 150,200" fill="#fff3b0" opacity="0.55" />
    <g className="a-door">
      <rect x="172" y="42" width="76" height="110" fill="#b9783f" stroke="#8b5a2b" strokeWidth="2" />
      <rect x="180" y="52" width="60" height="40" rx="3" fill="none" stroke="#8b5a2b" strokeWidth="2" />
      <rect x="180" y="100" width="60" height="44" rx="3" fill="none" stroke="#8b5a2b" strokeWidth="2" />
      <circle cx="182" cy="98" r="3.5" fill="#ffd23f" stroke="#c48f00" />
    </g>
    <Uma x={140} y={156} s={1.45} arms="reach" />
  </Stage>
);

const KiteInPot: Scene = ({ label }) => (
  <Stage backdrop="day" label={label}>
    <Cloud x={70} y={36} />
    <Cloud x={200} y={22} s={0.8} d={2} />
    <FlowerPot x={180} y={160} s={1.6} />
    <g transform="translate(186 70) rotate(-14)">
      <g className="a-wiggle slow">
        <Kite x={0} y={0} s={1.3} />
      </g>
    </g>
    <Sparkles points={[[140, 60], [232, 52], [150, 108], [236, 98]]} />
    <Uma x={70} y={162} s={1.3} />
    <Bubble x={92} y={60} w={34} d={0.8}>?</Bubble>
  </Stage>
);

const UmaPicksKite: Scene = ({ label }) => (
  <Stage backdrop="day" label={label}>
    <Cloud x={60} y={40} />
    <FlowerPot x={256} y={160} s={1} />
    <Uma x={150} y={164} s={1.6} arms="up" anim="a-hop once" />
    <g className="a-hop once">
      <Kite x={178} y={52} s={1.1} anim="a-float" />
    </g>
    <Sparkles points={[[206, 40], [150, 30], [214, 84]]} />
  </Stage>
);

const RedKite: Scene = ({ label }) => (
  <Stage backdrop="day" label={label}>
    {[0, 0.9, 1.8].map((d) => (
      <g key={d} transform="translate(160 92)">
        <circle className="a-ring" style={delay(d)} r="50" fill="none" stroke="#e63946" strokeWidth="4" />
      </g>
    ))}
    <Kite x={160} y={86} s={2.4} anim="a-pulse" />
    {[[40, 150], [80, 160], [240, 156], [282, 150]].map(([x, y], k) => (
      <g key={k} transform={`translate(${x} ${y})`}>
        <g className="a-pop" style={delay(0.4 + k * 0.3)}>
          <line y1="0" y2="14" stroke="#3c9d4e" strokeWidth="2" />
          <circle r="6" fill="#e63946" />
          <circle r="2.2" fill="#ffd23f" />
        </g>
      </g>
    ))}
  </Stage>
);

const ParrotFlies: Scene = ({ label }) => (
  <Stage backdrop="day" label={label}>
    <Cloud x={80} y={40} />
    <Cloud x={220} y={60} s={0.8} d={1.5} />
    <Tree x={282} y={166} s={0.9} />
    <g className="a-fly-across">
      <g className="a-float">
        <Parrot x={0} y={70} s={1.7} />
      </g>
    </g>
    <Uma x={70} y={166} s={1.1} arms="up" />
  </Stage>
);

// ---------- Lesson 2: ഉമ കണ്ട കാഴ്ചകൾ ----------
const KiteRises: Scene = ({ label }) => (
  <Stage backdrop="day" label={label}>
    <Cloud x={120} y={50} />
    <Cloud x={250} y={90} s={0.7} d={1} />
    {[[40, 40], [60, 32]].map(([x, y], k) => (
      <path key={k} className="a-drift" style={delay(k)} d={`M${x - 6} ${y - 3} Q${x - 3} ${y - 6} ${x} ${y} Q${x + 3} ${y - 6} ${x + 6} ${y - 3}`} fill="none" stroke="#3b4a5a" strokeWidth="1.6" />
    ))}
    <path className="a-draw" d="M88 92 Q170 96 236 68" fill="none" stroke="#6b5d4f" strokeWidth="1" />
    <g transform="translate(236 44)">
      <g className="a-rise">
        <Kite x={0} y={0} s={1} anim="a-float" />
      </g>
    </g>
    <Uma x={70} y={162} s={1.15} arms="up" />
  </Stage>
);

const NestInTree: Scene = ({ label }) => (
  <Stage backdrop="day" label={label}>
    <Cloud x={60} y={36} />
    <Tree x={170} y={170} s={1.12} />
    <g className="a-pop" style={delay(0.6)}>
      <Nest x={199} y={86} s={1.1} />
    </g>
    <Sparkles points={[[176, 70], [226, 72], [206, 102]]} />
    {[0, 1.4, 2.6].map((d, k) => (
      <g key={k} transform={`translate(${130 + k * 40} 60)`}>
        <ellipse className="a-fall" style={delay(d)} rx="4" ry="2.4" fill="#4fb563" />
      </g>
    ))}
  </Stage>
);

const EggsInNest: Scene = ({ label }) => (
  <Stage backdrop="day" label={label}>
    <path d="M0 150 Q120 140 320 130" fill="none" stroke="#8b5a2b" strokeWidth="14" strokeLinecap="round" />
    {[[40, 136], [280, 126], [60, 120]].map(([x, y], k) => (
      <ellipse key={k} cx={x} cy={y} rx="14" ry="7" fill="#4fb563" transform={`rotate(${-30 + k * 25} ${x} ${y})`} />
    ))}
    <Nest x={160} y={134} s={3} eggs={3} />
    <Sparkles points={[[110, 70], [214, 66], [160, 50]]} />
  </Stage>
);

const MoonSmiles: Scene = ({ label }) => (
  <Stage backdrop="night" label={label}>
    <Moon x={210} y={70} r={34} />
    <g transform="translate(40 160)">
      <path d="M0 0 V-40 L30 -62 L60 -40 V0 Z" fill="#1a2a4f" />
      <rect x="20" y="-30" width="18" height="16" fill="#ffd96b" />
    </g>
    <Uma x={140} y={170} s={1} arms="up" />
  </Stage>
);

const StarSmiles: Scene = ({ label }) => (
  <Stage backdrop="night" label={label}>
    <Moon x={268} y={40} r={14} />
    <SmilingStar x={160} y={82} r={42} />
    <Sparkles points={[[90, 60], [230, 110], [100, 120], [214, 40]]} color="#fff6c8" />
    <Uma x={70} y={172} s={1} arms="up" />
  </Stage>
);

// ---------- Lesson 3: ശാ... ശീ... ദോശ ----------
const GrandmaMakesDosa: Scene = ({ label }) => (
  <Stage backdrop="indoor" label={label}>
    <Window x={210} y={30} />
    <rect x="150" y="116" width="150" height="36" fill="#9a9a9a" />
    <rect x="146" y="112" width="158" height="6" rx="2" fill="#777" />
    <g transform="translate(222 108)">
      <path d="M34 0 L58 -4" stroke="#333" strokeWidth="4" strokeLinecap="round" />
      <ellipse rx="36" ry="8" fill="#2b2b2b" />
      <ellipse className="a-cook" cy="-1.5" rx="27" ry="5.6" fill="#fff3d6" />
    </g>
    <Steam x={222} y={98} />
    <Grandma x={120} y={156} s={1.45} arms="reach" />
    <path d="M150 98 L200 104" stroke="#8b5a2b" strokeWidth="3" strokeLinecap="round" />
    <g transform="translate(60 112)">
      <ellipse cx="0" cy="0" rx="22" ry="5" fill="#fff" stroke="#ddd" />
      <ellipse cx="0" cy="-3" rx="16" ry="3.6" fill="#e9b45a" />
      <ellipse cx="0" cy="-6" rx="16" ry="3.6" fill="#efc06b" />
    </g>
  </Stage>
);

const UmaBuysNeyyappam: Scene = ({ label }) => (
  <Stage backdrop="day" label={label}>
    <Cloud x={70} y={30} />
    <Stall x={170} />
    <Jar x={240} y={100}>
      <Neyyappam x={-8} y={-10} />
      <Neyyappam x={8} y={-12} />
      <Neyyappam x={0} y={-26} />
    </Jar>
    <Neyyappam x={200} y={95} r={6} />
    <Uma x={128} y={160} s={1.45} arms="reach" />
    <g transform="translate(160 112)">
      <g className="a-hand-over">
        <Neyyappam x={0} y={0} r={7} />
      </g>
    </g>
    <Sparkles points={[[170, 92], [150, 120]]} />
  </Stage>
);

const RaviEatsVada: Scene = ({ label }) => (
  <Stage backdrop="indoor" label={label}>
    <Window x={30} y={40} />
    <rect x="200" y="112" width="96" height="8" rx="3" fill="#a86b40" />
    <rect x="210" y="120" width="6" height="32" fill="#a86b40" />
    <rect x="280" y="120" width="6" height="32" fill="#a86b40" />
    <ellipse cx="248" cy="110" rx="26" ry="5" fill="#fff" stroke="#ddd" />
    <Vada x={238} y={103} r={9} />
    <Vada x={258} y={102} r={9} />
    <Ravi x={150} y={160} s={1.6} arms="eat" />
    <g transform="translate(168 78)">
      <g className="a-nibble">
        <Vada x={0} y={0} r={9} />
        <circle className="a-pop" style={delay(1.4)} cx="-8" cy="-5" r="4" fill="#fbe7c6" />
        <circle className="a-pop" style={delay(1.4)} cx="-9" cy="1" r="3.5" fill="#fbe7c6" />
      </g>
    </g>
    {[0.8, 1.6, 2.4].map((d, k) => (
      <g key={k} transform={`translate(${160 + k * 6} 92)`}>
        <circle className="a-fall" style={delay(d)} r="1.4" fill="#c98a3a" />
      </g>
    ))}
  </Stage>
);

const SoTasty: Scene = ({ label }) => (
  <Stage backdrop="day" label={label}>
    <Cloud x={160} y={34} />
    <Uma x={116} y={160} s={1.4} arms="both-up" anim="a-hop" />
    <Ravi x={204} y={160} s={1.4} arms="both-up" anim="a-hop" style={delay(0.25)} />
    {[[90, 80], [160, 70], [230, 76], [130, 100], [196, 96]].map(([x, y], k) => (
      <g key={k} transform={`translate(${x} ${y})`}>
        <path className="a-float-up" style={delay(k * 0.45)} d="M0 4 C-8 -4 -4 -10 0 -5 C4 -10 8 -4 0 4 Z" fill="#ff6b8a" />
      </g>
    ))}
    <Sparkles points={[[60, 60], [262, 64], [160, 110]]} />
  </Stage>
);

const SweetsPlease: Scene = ({ label }) => (
  <Stage backdrop="indoor" label={label}>
    <Window x={240} y={36} />
    <Grandpa x={206} y={158} s={1.5} arms="reach" />
    <Jar x={238} y={118}>
      <Candy x={-8} y={-10} color="#ff6b8a" anim="a-hop small" />
      <Candy x={8} y={-14} color="#3d7be0" anim="a-hop small" d={0.3} />
      <Candy x={-2} y={-28} color="#2fae66" anim="a-hop small" d={0.6} />
    </Jar>
    <Uma x={104} y={160} s={1.3} arms="up" anim="a-hop" />
    <Bubble x={134} y={42} w={64} d={0.6}>🍬🍭</Bubble>
  </Stage>
);

// ---------- Lesson 4: കറുമ്പിയുടെ കുറുമ്പ് ----------
const WalkInGarden: Scene = ({ label }) => (
  <Stage backdrop="day" label={label}>
    <Cloud x={90} y={34} />
    {[30, 90, 150, 210, 270].map((x, k) => (
      <Plant key={x} x={x} y={150}>
        {k % 2 === 0 && <circle cx="-14" cy="-22" r="4" fill="#e63946" />}
      </Plant>
    ))}
    <g className="a-walk">
      <g className="a-bob">
        <Uma x={0} y={170} s={1.3} arms="up" />
      </g>
      <Kite x={-34} y={80} s={0.9} face anim="a-float" />
    </g>
  </Stage>
);

const LotsOfVegetables: Scene = ({ label }) => (
  <Stage backdrop="day" label={label}>
    <Cloud x={70} y={30} />
    {[156, 178].map((y) => (
      <path key={y} d={`M0 ${y} Q160 ${y - 8} 320 ${y}`} fill="none" stroke="#8b5a2b" strokeWidth="9" strokeLinecap="round" opacity="0.5" />
    ))}
    {[
      <Plant x={0} y={0}><Tomato x={-12} y={-18} r={5} /><Tomato x={10} y={-24} r={5} /></Plant>,
      <Brinjal x={0} y={-16} s={1.3} />,
      <Carrot x={0} y={-8} s={1.2} />,
      <Cabbage x={0} y={-10} s={1.2} />,
      <Chilli x={0} y={-26} s={1.3} />,
      <Plant x={0} y={0}><Tomato x={-12} y={-18} r={5} /><Tomato x={12} y={-26} r={5} /></Plant>,
    ].map((veg, k) => (
      <g key={k} transform={`translate(${36 + k * 50} ${k % 2 ? 176 : 154})`}>
        <g className="a-pop" style={delay(0.3 + k * 0.35)}>
          <g className="a-sway-soft">{veg}</g>
        </g>
      </g>
    ))}
  </Stage>
);

const IAmTomato: Scene = ({ label }) => (
  <Stage backdrop="day" label={label}>
    <Cloud x={60} y={36} />
    <Plant x={50} y={160}>
      <Tomato x={-12} y={-20} r={6} />
    </Plant>
    <Plant x={272} y={160}>
      <Tomato x={12} y={-26} r={6} />
    </Plant>
    <g transform="translate(160 98)">
      <g className="a-bounce">
        <Tomato x={0} y={0} r={46} face />
      </g>
    </g>
  </Stage>
);

const CatDrinksMilk: Scene = ({ label }) => (
  <Stage backdrop="indoor" label={label}>
    <Window x={220} y={40} />
    <Cat x={130} y={168} s={1.7} />
    <g transform="translate(196 166)">
      <path d="M-20 -10 L20 -10 L15 0 L-15 0 Z" fill="#3d7be0" />
      <ellipse cy="-10" rx="20" ry="4" fill="#fff" />
      <ellipse className="a-ripple" cy="-10" rx="6" ry="1.4" fill="none" stroke="#dde8f5" strokeWidth="1" />
    </g>
  </Stage>
);

const DogBarks: Scene = ({ label }) => (
  <Stage backdrop="day" label={label}>
    <Cloud x={70} y={34} />
    <g transform="translate(250 160)">
      <path d="M-34 0 V-40 L0 -64 L34 -40 V0 Z" fill="#e76f51" />
      <path d="M-40 -38 L0 -68 L40 -38" fill="none" stroke="#a8432c" strokeWidth="6" strokeLinecap="round" />
      <path d="M-14 0 V-22 Q0 -36 14 -22 V0 Z" fill="#5a2e1c" />
    </g>
    <Dog x={130} y={170} s={1.7} />
    <Bubble x={196} y={56} w={76} d={0.3}>ബൗ ബൗ!</Bubble>
    {[0, 0.4].map((d, k) => (
      <g key={k} transform={`translate(${186 + k * 8} ${96 - k * 4})`}>
        <path className="a-fade-loop" style={delay(d)} d="M0 -8 Q6 0 0 8" fill="none" stroke="#6b5d4f" strokeWidth="2" strokeLinecap="round" />
      </g>
    ))}
  </Stage>
);

/** Scenes for each lesson, in the same order as lesson.read. */
export const storyScenes: Record<number, Scene[]> = {
  1: [UmaOpensDoor, KiteInPot, UmaPicksKite, RedKite, ParrotFlies],
  2: [KiteRises, NestInTree, EggsInNest, MoonSmiles, StarSmiles],
  3: [GrandmaMakesDosa, UmaBuysNeyyappam, RaviEatsVada, SoTasty, SweetsPlease],
  4: [WalkInGarden, LotsOfVegetables, IAmTomato, CatDrinksMilk, DogBarks],
};
