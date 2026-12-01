/* Hand-drawn SVG pictures for words that have no emoji.
 * Each is a 100×100 drawing sized like an emoji (1em), so it can be used anywhere an emoji is.
 */
window.PICS = (function () {
  const svg = (body) =>
    `<svg class="pic-svg" viewBox="0 0 100 100" width="1em" height="1em" role="img" aria-hidden="true">${body}</svg>`;

  // little helpers for textures
  const dots = (cx, cy, rx, ry, step, r, fill) => {
    let s = '';
    for (let y = cy - ry; y <= cy + ry; y += step) {
      const off = (Math.round((y - cy + ry) / step) % 2) * (step / 2);
      for (let x = cx - rx + off; x <= cx + rx; x += step) {
        if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 0.82) s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}"/>`;
      }
    }
    return s;
  };

  const dragonfly = svg(`
    <g fill="#bfe6ff" fill-opacity=".75" stroke="#3b82c4" stroke-width="1.6">
      <ellipse cx="27" cy="30" rx="24" ry="7" transform="rotate(-12 27 30)"/>
      <ellipse cx="73" cy="30" rx="24" ry="7" transform="rotate(12 73 30)"/>
      <ellipse cx="29" cy="42" rx="21" ry="6.5" transform="rotate(14 29 42)"/>
      <ellipse cx="71" cy="42" rx="21" ry="6.5" transform="rotate(-14 71 42)"/>
    </g>
    <path d="M47 40 L53 40 L52 92 Q50 96 48 92 Z" fill="#1f9e6e" stroke="#11634a" stroke-width="1.2"/>
    <g stroke="#11634a" stroke-width="1.2">
      <line x1="47.5" y1="50" x2="52.5" y2="50"/><line x1="47.7" y1="58" x2="52.3" y2="58"/>
      <line x1="47.9" y1="66" x2="52.1" y2="66"/><line x1="48.1" y1="74" x2="51.9" y2="74"/>
      <line x1="48.3" y1="82" x2="51.7" y2="82"/>
    </g>
    <ellipse cx="50" cy="34" rx="6" ry="8" fill="#1f9e6e" stroke="#11634a" stroke-width="1.2"/>
    <circle cx="44.5" cy="21" r="5.5" fill="#2b5fab" stroke="#1a3d73" stroke-width="1"/>
    <circle cx="55.5" cy="21" r="5.5" fill="#2b5fab" stroke="#1a3d73" stroke-width="1"/>
    <circle cx="43.3" cy="19.5" r="1.6" fill="#fff"/><circle cx="54.3" cy="19.5" r="1.6" fill="#fff"/>`);

  // കൊക്ക് — white egret (the "kokku" of Kerala paddy fields)
  const stork = svg(`
    <g stroke="#3a3a3a" stroke-width="2" stroke-linecap="round">
      <line x1="56" y1="62" x2="52" y2="93"/><line x1="62" y1="62" x2="66" y2="93"/>
      <line x1="52" y1="93" x2="45" y2="95"/><line x1="66" y1="93" x2="73" y2="95"/>
    </g>
    <path d="M44 50 Q34 40 38 30 Q42 22 34 17" fill="none" stroke="#9aa5ad" stroke-width="9" stroke-linecap="round"/>
    <path d="M44 50 Q34 40 38 30 Q42 22 34 17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
    <path d="M40 52 Q52 38 76 46 Q92 52 94 66 Q80 62 66 64 Q48 66 40 52 Z" fill="#fff" stroke="#9aa5ad" stroke-width="1.6"/>
    <path d="M56 50 Q70 46 84 56" fill="none" stroke="#c9d1d6" stroke-width="1.6"/>
    <circle cx="33" cy="17" r="6.5" fill="#fff" stroke="#9aa5ad" stroke-width="1.6"/>
    <polygon points="28,15 5,21 28,20" fill="#f2b705" stroke="#c48f00" stroke-width="1"/>
    <circle cx="32" cy="15.5" r="1.6" fill="#222"/>`);

  // പുതപ്പ് — folded checked blanket
  const blanket = svg(`
    <rect x="10" y="26" width="80" height="54" rx="7" fill="#e76f51" stroke="#a8432c" stroke-width="2"/>
    <g stroke="#f4a261" stroke-width="5" opacity=".85">
      <line x1="30" y1="27" x2="30" y2="79"/><line x1="50" y1="27" x2="50" y2="79"/><line x1="70" y1="27" x2="70" y2="79"/>
      <line x1="11" y1="44" x2="89" y2="44"/><line x1="11" y1="62" x2="89" y2="62"/>
    </g>
    <path d="M10 33 Q10 26 17 26 L90 26 L90 40 Q60 34 10 46 Z" fill="#f08a6c" stroke="#a8432c" stroke-width="2"/>
    <g stroke="#a8432c" stroke-width="2" stroke-linecap="round">
      ${[16, 24, 32, 40, 48, 56, 64, 72, 80].map((x) => `<line x1="${x}" y1="81" x2="${x}" y2="88"/>`).join('')}
    </g>`);

  // കുയിൽ — Asian koel: glossy black, red eye, pale green beak, long tail
  const cuckoo = svg(`
    <path d="M6 80 Q50 74 96 82" stroke="#7a4a21" stroke-width="5" fill="none" stroke-linecap="round"/>
    <polygon points="64,58 95,76 90,82 60,66" fill="#1c1c2b"/>
    <ellipse cx="48" cy="56" rx="22" ry="13" transform="rotate(-12 48 56)" fill="#1c1c2b"/>
    <path d="M40 52 Q56 44 70 58 Q56 56 44 62 Z" fill="#3a3a55"/>
    <circle cx="28" cy="42" r="11" fill="#1c1c2b"/>
    <polygon points="19,39 5,44 19,46" fill="#b8d08a" stroke="#7d9a52" stroke-width="1"/>
    <circle cx="25" cy="40" r="3" fill="#e63946"/><circle cx="25" cy="40" r="1.2" fill="#111"/>
    <g stroke="#444" stroke-width="2"><line x1="46" y1="68" x2="44" y2="78"/><line x1="54" y1="68" x2="54" y2="78"/></g>`);

  // കീരി — mongoose
  const mongoose = svg(`
    <path d="M70 50 Q92 52 97 30 Q90 50 72 62 Z" fill="#8c7350" stroke="#5e4a30" stroke-width="1.4"/>
    <g fill="#7a6342"><rect x="30" y="58" width="6" height="16" rx="3"/><rect x="40" y="60" width="6" height="15" rx="3"/>
      <rect x="58" y="60" width="6" height="15" rx="3"/><rect x="66" y="58" width="6" height="16" rx="3"/></g>
    <ellipse cx="50" cy="54" rx="26" ry="11" fill="#a68a64" stroke="#5e4a30" stroke-width="1.4"/>
    <path d="M40 50 Q50 46 62 50" stroke="#8c7350" stroke-width="1.4" fill="none"/>
    <ellipse cx="22" cy="49" rx="12" ry="8.5" fill="#a68a64" stroke="#5e4a30" stroke-width="1.4"/>
    <path d="M12 46 L3 54 L14 54 Z" fill="#a68a64" stroke="#5e4a30" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="4" cy="54" r="1.8" fill="#2a1d10"/>
    <circle cx="25" cy="42" r="3.5" fill="#8c7350" stroke="#5e4a30" stroke-width="1"/>
    <circle cx="17" cy="47" r="1.8" fill="#1a1208"/>`);

  // നെയ്യപ്പം — golden fried sweet with puffy bubbles
  const neyyappam = svg(`
    <ellipse cx="50" cy="80" rx="40" ry="8" fill="#e8e1d4"/>
    <circle cx="50" cy="52" r="34" fill="#a0521c" stroke="#6e3610" stroke-width="2"/>
    <circle cx="50" cy="52" r="27" fill="#c06a28"/>
    ${[[38, 40, 5], [58, 38, 4], [64, 56, 5], [44, 62, 4.5], [52, 50, 3.5], [34, 54, 3], [60, 68, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d98a42" stroke="#8a4515" stroke-width="1"/>`).join('')}
    <path d="M28 38 Q36 26 50 24" stroke="#f0b070" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`);

  // പുട്ട് — steamed rice cylinder with coconut layers on a banana leaf
  const puttu = svg(`
    <ellipse cx="50" cy="80" rx="46" ry="12" transform="rotate(-8 50 80)" fill="#4caf50" stroke="#2e7d32" stroke-width="1.6"/>
    <path d="M6 86 Q50 74 94 74" stroke="#2e7d32" stroke-width="1.4" fill="none"/>
    <rect x="30" y="22" width="40" height="56" rx="8" fill="#fbfaf5" stroke="#cfc8b8" stroke-width="2"/>
    <ellipse cx="50" cy="24" rx="20" ry="5" fill="#ffffff" stroke="#cfc8b8" stroke-width="2"/>
    ${[40, 58].map((y) => `<rect x="31" y="${y}" width="38" height="6" fill="#efe6cf"/>`).join('')}
    ${dots(50, 43, 17, 2, 4, 0.8, '#c9b98f')}${dots(50, 61, 17, 2, 4, 0.8, '#c9b98f')}`);

  // മേശ — wooden table
  const table = svg(`
    <polygon points="12,40 88,40 96,32 22,32" fill="#c98a4b" stroke="#7b4a1e" stroke-width="2" stroke-linejoin="round"/>
    <rect x="12" y="40" width="76" height="8" fill="#a0632e" stroke="#7b4a1e" stroke-width="2"/>
    <g fill="#a0632e" stroke="#7b4a1e" stroke-width="2">
      <rect x="16" y="48" width="7" height="40"/><rect x="77" y="48" width="7" height="40"/>
      <rect x="86" y="38" width="5" height="40"/>
    </g>
    <rect x="23" y="48" width="54" height="7" fill="#8a5326" stroke="#7b4a1e" stroke-width="1.6"/>`);

  // വെണ്ടയ്ക്ക — okra (ladies' finger)
  const okra = svg(`
    <g transform="rotate(-38 50 52)">
      <path d="M37 18 Q50 8 63 18 L57 90 Q50 102 43 90 Z" fill="#6cbf4a" stroke="#3f7f27" stroke-width="1.8"/>
      <g stroke="#4f9a34" stroke-width="1.4" fill="none">
        <path d="M43 20 L46.5 90"/><path d="M50 18 L50 96"/><path d="M57 20 L53.5 90"/>
      </g>
      <path d="M36 19 Q50 6 64 19 Q50 26 36 19 Z" fill="#3f7f27"/>
      <rect x="48" y="4" width="4" height="10" rx="2" fill="#5b7f2a"/>
    </g>`);

  // പാവയ്ക്ക — bitter gourd with bumpy skin
  let bumps = '';
  for (let y = 10; y <= 92; y += 5.5) {
    const off = (Math.round(y / 5.5) % 2) * 3;
    for (let x = 28 + off; x <= 72; x += 6) bumps += `<ellipse cx="${x}" cy="${y.toFixed(1)}" rx="2.3" ry="3" fill="#7fd36a"/>`;
  }
  const gourd = 'M50 6 C74 22 74 68 50 96 C26 68 26 22 50 6 Z';
  const bitterGourd = svg(`
    <defs><clipPath id="pic-gourd-clip"><path d="${gourd}"/></clipPath></defs>
    <g transform="rotate(-30 50 50)">
      <path d="${gourd}" fill="#3d9c3a"/>
      <g clip-path="url(#pic-gourd-clip)">${bumps}</g>
      <path d="${gourd}" fill="none" stroke="#256b23" stroke-width="1.8"/>
      <path d="M50 8 Q48 2 52 0" stroke="#6b5a2a" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>`);

  // ചക്ക — jackfruit with spiky skin
  const jackfruit = svg(`
    <path d="M50 18 Q52 8 60 4" stroke="#6b4a1e" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="50" cy="57" rx="31" ry="38" fill="#a5c43c" stroke="#5f7d17" stroke-width="2"/>
    ${dots(50, 57, 29, 36, 6, 1.6, '#6f9a1e')}
    <path d="M30 40 Q34 28 44 24" stroke="#d4e88a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`);

  // ഊഞ്ഞാൽ — swing hanging from a branch
  const swing = svg(`
    <path d="M2 14 Q50 6 98 16" stroke="#7a4a21" stroke-width="7" fill="none" stroke-linecap="round"/>
    <g fill="#4caf50"><ellipse cx="14" cy="10" rx="8" ry="4"/><ellipse cx="84" cy="10" rx="8" ry="4"/><ellipse cx="52" cy="6" rx="7" ry="3.5"/></g>
    <g stroke="#b08850" stroke-width="2.5"><line x1="30" y1="13" x2="28" y2="72"/><line x1="70" y1="13" x2="72" y2="72"/></g>
    <rect x="20" y="70" width="60" height="8" rx="3" fill="#c0392b" stroke="#7d2318" stroke-width="1.6"/>`);

  // രഥം — temple chariot
  const wheel = (cx) => `<circle cx="${cx}" cy="80" r="13" fill="#8b5a2b" stroke="#4e3216" stroke-width="2"/>
    <circle cx="${cx}" cy="80" r="3" fill="#4e3216"/>
    ${[0, 45, 90, 135].map((a) => `<line x1="${cx}" y1="67" x2="${cx}" y2="93" stroke="#4e3216" stroke-width="1.6" transform="rotate(${a} ${cx} 80)"/>`).join('')}`;
  const chariot = svg(`
    <line x1="50" y1="4" x2="50" y2="14" stroke="#555" stroke-width="1.6"/><polygon points="50,4 60,7 50,10" fill="#e63946"/>
    <polygon points="50,12 70,30 30,30" fill="#f2b705" stroke="#a87b00" stroke-width="1.6"/>
    <polygon points="50,22 76,40 24,40" fill="#f7c948" stroke="#a87b00" stroke-width="1.6"/>
    <rect x="28" y="40" width="44" height="20" fill="#c0392b" stroke="#7d2318" stroke-width="1.6"/>
    <rect x="44" y="44" width="12" height="16" fill="#7d2318"/>
    <rect x="18" y="60" width="64" height="9" fill="#8b5a2b" stroke="#4e3216" stroke-width="1.6"/>
    ${wheel(32)}${wheel(68)}`);

  return { dragonfly, stork, blanket, cuckoo, mongoose, neyyappam, puttu, table, okra, bitterGourd, jackfruit, swing, chariot };
})();
