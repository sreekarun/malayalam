// Generates Kanikkonna (Cassia fistula) hanging-garland SVG tiles.
const fs = require('fs');
const out = process.argv[2];
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function flower(x, y, r, rot) {
  let p = '';
  for (let i = 0; i < 5; i++) {
    const a = rot + i * 72;
    p += `<ellipse cx="${x}" cy="${(y - r * 0.55).toFixed(1)}" rx="${(r * 0.42).toFixed(1)}" ry="${(r * 0.6).toFixed(1)}" transform="rotate(${a.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return `<g fill="#ffd21f" stroke="#e8a900" stroke-width=".8">${p}</g>` +
    `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 0.22).toFixed(1)}" fill="#c98a00"/>` +
    `<g stroke="#8a6a00" stroke-width=".7">${[ -25, 0, 25 ].map(d => { const a = (rot + 180 + d) * Math.PI / 180; return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + Math.sin(a) * r * 0.9).toFixed(1)}" y2="${(y - Math.cos(a) * r * 0.9).toFixed(1)}"/>`; }).join('')}</g>`;
}
function bud(x, y, r) {
  return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(r * 0.55).toFixed(1)}" ry="${(r * 0.8).toFixed(1)}" fill="#f3d23a" stroke="#c9a400" stroke-width=".6"/>`;
}
function raceme(x0, len, size) {
  const sway = (rnd() - 0.5) * 30;
  const pt = (t) => [x0 + sway * t * t + Math.sin(t * 3) * 4, 14 + len * t];
  let s = `<path d="M${x0} 8 Q${(x0 + sway * 0.3).toFixed(1)} ${(14 + len * 0.5).toFixed(1)} ${pt(1)[0].toFixed(1)} ${pt(1)[1].toFixed(1)}" stroke="#7d8f2a" stroke-width="1.6" fill="none"/>`;
  const n = Math.round(len / (size * 0.62));
  const items = [];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const [sx, sy] = pt(t);
    const side = (rnd() < 0.5 ? -1 : 1);
    const open = t < 0.62;
    const r = open ? size * (1.05 - t * 0.45) * (0.85 + rnd() * 0.3) : size * 0.5 * (1.2 - t);
    const reach = open ? r * (0.5 + rnd() * 0.8) : r * 0.8;
    const fx = sx + side * reach, fy = sy + r * 0.6;
    items.push(`<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${fx.toFixed(1)}" y2="${fy.toFixed(1)}" stroke="#7d8f2a" stroke-width=".9"/>` +
      (open ? flower(fx, fy, r, rnd() * 72) : bud(fx, fy, Math.max(2, r))));
  }
  return s + items.reverse().join('');
}
function leaf(x, y, ang, n, sz) {
  let s = '';
  const dx = Math.cos(ang), dy = Math.sin(ang);
  s += `<line x1="${x}" y1="${y}" x2="${(x + dx * n * sz * 1.6).toFixed(1)}" y2="${(y + dy * n * sz * 1.6).toFixed(1)}" stroke="#4d7a1f" stroke-width="1.2"/>`;
  for (let i = 1; i <= n; i++) {
    const px = x + dx * i * sz * 1.6, py = y + dy * i * sz * 1.6;
    for (const side of [-1, 1]) {
      const a = (ang * 180 / Math.PI) + side * 55;
      s += `<ellipse cx="${(px + Math.cos(ang + side * 1) * sz).toFixed(1)}" cy="${(py + Math.sin(ang + side * 1) * sz).toFixed(1)}" rx="${(sz * 1.1).toFixed(1)}" ry="${(sz * 0.45).toFixed(1)}" transform="rotate(${a.toFixed(0)} ${(px + Math.cos(ang + side * 1) * sz).toFixed(1)} ${(py + Math.sin(ang + side * 1) * sz).toFixed(1)})" fill="#5c9a2c" stroke="#3f6e1a" stroke-width=".6"/>`;
    }
  }
  return s;
}
function tile(w, h, racemes, size, leaves) {
  let body = `<path d="M-10 6 Q${w * 0.25} 14 ${w * 0.5} 6 T ${w + 10} 6" stroke="#6b4a24" stroke-width="5" fill="none"/>`;
  for (const [x, a, n, sz] of leaves) body += leaf(x, 7, a, n, sz);
  for (const [x, len] of racemes) body += raceme(x, len, size);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
}
fs.writeFileSync(out + '/konna-short.svg', tile(480, 190,
  [[30, 120], [100, 165], [175, 95], [250, 150], [330, 110], [405, 170], [460, 90]], 9,
  [[60, 1.1, 5, 7], [140, 2.0, 4, 7], [215, 1.3, 4, 7], [290, 1.9, 5, 7], [370, 1.2, 4, 7], [440, 2.1, 4, 7], [10, 0.4, 3, 6], [470, 2.8, 3, 6]]));
seed = 23;
fs.writeFileSync(out + '/konna-long.svg', tile(560, 400,
  [[35, 330], [120, 230], [205, 360], [290, 260], [380, 340], [470, 240], [535, 300]], 11,
  [[75, 1.15, 6, 8], [160, 1.95, 5, 8], [250, 1.25, 6, 8], [335, 1.9, 5, 8], [425, 1.2, 6, 8], [505, 2.0, 5, 8], [10, 0.4, 4, 7], [550, 2.8, 3, 7]]));
console.log('written');
