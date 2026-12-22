// parts.js : picture components for the flat-vector look. Every one is drawn around (x, y), scaled by s, and takes k (0..1+ pop progress) so it can arrive with anticipate().
// Icons say the sentence in a picture so the screen does not just repeat the narration.
import * as K from './kit.js';
import { P, fill, stroke, solid, rgba, dark, lite, mix, glow, hash, TAU } from './kit.js';
import { ease, anticipate, tween, spring } from './motion.js';

const at = (g, x, y, s, k, fn) => { if (k <= 0.001) return; g.save(); g.translate(x, y); g.scale(s * k, s * k); fn(g); g.restore(); };
const ring = (g, r, col, w) => stroke(g, P.circle(0, 0, r), col, w);
// "no": a circle with a slash drawn over any icon (draws the slash on with `slash` 0..1)
export function banned(g, slash, r = 150, col = '#ff4d6d') { ring(g, r, col, 22); stroke(g, q => { const a = -.78, b = a + Math.PI; q.moveTo(r * Math.cos(a), r * Math.sin(a)); q.lineTo(r * Math.cos(a) + (r * Math.cos(b) - r * Math.cos(a)) * slash, r * Math.sin(a) + (r * Math.sin(b) - r * Math.sin(a)) * slash); }, col, 22); }
export function camera(g, x, y, s, k, o = {}) { at(g, x, y, s, k, g => { solid(g, P.rrect(-110, -64, 220, 140, 26), { fill: '#eae6ff', dark: [0, 8, '#a89cf0'], lite: [-4, -4, '#ffffff'] }); fill(g, P.rrect(-60, -92, 70, 34, 10), '#eae6ff'); solid(g, P.circle(0, 6, 46), { fill: '#2a1470', lite: [-4, -4, '#4c3ad0'] }); fill(g, P.circle(0, 6, 24), '#39d7ff'); fill(g, P.circle(-10, -4, 8), '#ffffff'); fill(g, P.circle(78, -34, 9), '#ff2e88'); if (o.no != null) banned(g, o.no, 150); }); }
export function chat(g, x, y, s, k, o = {}) { at(g, x, y, s, k, g => { solid(g, P.rrect(-120, -80, 240, 150, 46), { fill: '#eae6ff', dark: [0, 8, '#a89cf0'], lite: [-4, -4, '#ffffff'] }); fill(g, P.poly([[-60, 60], [-40, 112], [0, 60]], 6), '#eae6ff'); for (let i = 0; i < 3; i++) fill(g, P.circle(-50 + i * 50, -4, 14), '#7b4dff'); if (o.no != null) banned(g, o.no, 150); }); }
export function chevrons(g, x, y, s, k, t, col = '#ffd23f') { at(g, x, y, s, k, g => { for (let i = 0; i < 3; i++) { const a = .35 + .65 * Math.max(0, Math.sin(t * 6 - i * 1.2)); g.save(); g.globalAlpha *= a; stroke(g, q => { q.moveTo(-70 + i * 70, -70); q.lineTo(-20 + i * 70, 0); q.lineTo(-70 + i * 70, 70); }, col, 30); g.restore(); } }); }
export function coins(g, x, y, s, k, t) { at(g, x, y, s, k, g => { const cs = [[0, 0], [90, 20], [-90, 24], [40, -60], [-40, -70]]; cs.forEach(([cx, cy], i) => { const bob = 8 * Math.sin(t * 2.4 + i * 1.3); solid(g, P.ellipse(cx, cy + bob, 62, 62), { fill: '#ffd23f', dark: [0, 8, '#e9a21f'], lite: [-6, -6, '#fff2a0'] }); fill(g, P.ellipse(cx, cy + bob, 40, 40), '#f2b82a'); fill(g, P.pill(cx - 14, cy + bob, cx + 14, cy + bob, 10), '#ffe27a'); }); for (let i = 0; i < 4; i++) K.sparkle(g, -120 + i * 80 + 20 * Math.sin(t * 3 + i), -110 - 14 * Math.sin(t * 2 + i * 2), 22, '#ffffff', .6 + .4 * Math.sin(t * 4 + i), t + i); }); }
export function box(g, x, y, s, k, o = {}) { at(g, x, y, s, k, g => { solid(g, P.rrect(-110, -70, 220, 140, 14), { fill: '#c98a4a', dark: [0, 10, '#8f5a2a'], lite: [-5, -5, '#e8b07a'] }); fill(g, P.rrect(-16, -70, 32, 140, 0), '#e8d9a8'); fill(g, P.rrect(-110, -20, 220, 14, 0), rgba('#8f5a2a', .5)); if (o.glow) glow(g, 0, 0, 220, o.glow, .4); }); }
export function pin(g, x, y, s, k, col = '#ff2e88') { at(g, x, y, s, k, g => { fill(g, P.poly([[-50, -40], [0, 90], [50, -40]], 40), col); solid(g, P.circle(0, -50, 60), { fill: col, lite: [-6, -6, lite(col, .4)] }); fill(g, P.circle(0, -50, 22), '#ffffff'); }); }
// a route that draws itself on (points in screen space), dashed, with a head dot; p 0..1
export function route(g, pts, p, col = '#39d7ff', w = 14, t = 0) {
  const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  let left = L * p, last = pts[0]; g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = col; g.lineWidth = w; g.setLineDash([w * 1.6, w * 1.8]); g.lineDashOffset = -t * 40; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && left > 0; i++) { const d = seg[i - 1], f = Math.min(1, left / d); last = [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]; g.lineTo(last[0], last[1]); left -= d; }
  g.stroke(); g.restore(); if (p > 0) { glow(g, last[0], last[1], w * 5, col, .6); fill(g, P.circle(last[0], last[1], w * .9), '#ffffff'); } return last;
}
// kinetic type: words (split on spaces) arrive one after another with a wind-up and overshoot, letters inside a word stagger a little.
export function kinetic(g, str, cx, y, t, t0, o = {}) {
  const { size = 110, weight = 800, fill: f = '#ffffff', shade = null, word = .16, letter = .018, rise = 46, align = 'center', ls = 0 } = o;
  g.save(); g.font = `${weight} ${size}px ${K.FONT}`; g.textBaseline = 'middle'; g.textAlign = 'left'; g.letterSpacing = ls + 'px';
  const words = str.split(' '), sp = g.measureText(' ').width, ws = words.map(w => g.measureText(w).width), total = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  let x = align === 'center' ? cx - total / 2 : cx;
  words.forEach((wd, wi) => { const wt = t0 + wi * word; let lx = x; [...wd].forEach((ch, ci) => { const cw = g.measureText(ch).width, k = anticipate(t, wt + ci * letter, .42, { wind: .12, over: .07 }); if (k > 0) { g.save(); g.globalAlpha *= Math.min(1, k * 2.2); const yy = y + (1 - Math.min(1.12, k)) * rise; if (shade) { g.fillStyle = shade; g.fillText(ch, lx, yy + size * .06); } g.fillStyle = f; g.fillText(ch, lx, yy); g.restore(); } lx += cw + ls; }); x += ws[wi] + sp; });
  g.restore(); return total;
}
// a ring that pulses out of a point: draws attention without text
export function pulse(g, x, y, t, t0, col = '#ffffff', r = 120) { const p = (t - t0) / .9; if (p < 0 || p > 1) return; g.save(); g.globalAlpha = (1 - p) * .9; stroke(g, P.circle(x, y, r * (.4 + ease.outCubic(p))), col, 10 * (1 - p) + 2); g.restore(); }
