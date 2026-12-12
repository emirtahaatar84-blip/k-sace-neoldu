// ortak.js : shared bits for "Kalbin hiç durmuyor": the heart, its beat, a mono-digit number, soft tone-on-tone shapes.
import * as K from '/engine/src/kit.js';
import { P, fill, solid, rgba, mix, dark, lite, glow, seg, smooth, eout, pop, hash, wob, W, H } from '/engine/src/kit.js';

export const BPM = 70;                                   // a resting adult heart: 70 beats a minute (so 100.800 a day)
export const C = { night: '#100d47', night2: '#1b1568', cream: '#fffbc8', t1: '#fbf2a8', t2: '#f6e88a', t3: '#f6c962',
  ink: '#2a1470', violet: '#7b4dff', violet2: '#4c3ad0', pink: '#ff2e88', red: '#ff3b5c', mint: '#3fe0b5', cyan: '#39d7ff', yellow: '#ffd23f' };

// lub-dub: two soft bumps per beat. Returns 0..1.
export function beat(t, bpm = BPM, off = 0) {
  const ph = (((t - off) * bpm / 60) % 1 + 1) % 1, b = (c, w) => Math.exp(-Math.pow((ph - c) / w, 2));
  return Math.min(1, b(.04, .055) + .62 * b(.27, .06));
}
export const heart = (cx, cy, w) => g => {
  const s = w / 100;
  g.moveTo(cx, cy + 40 * s);
  g.bezierCurveTo(cx - 62 * s, cy - 2 * s, cx - 54 * s, cy - 50 * s, cx - 26 * s, cy - 46 * s);
  g.bezierCurveTo(cx - 9 * s, cy - 44 * s, cx, cy - 32 * s, cx, cy - 25 * s);
  g.bezierCurveTo(cx, cy - 32 * s, cx + 9 * s, cy - 44 * s, cx + 26 * s, cy - 46 * s);
  g.bezierCurveTo(cx + 54 * s, cy - 50 * s, cx + 62 * s, cy - 2 * s, cx, cy + 40 * s); g.closePath();
};
// a heart in the house style: flat body, a darker crescent below, a lighter one above, two gloss pills
export function drawHeart(g, cx, cy, w, col = C.red) {
  solid(g, heart(cx, cy, w), { fill: col, dark: [w * .05, w * .07, dark(col, .38)], lite: [-w * .03, -w * .04, lite(col, .35)],
    gloss: [[cx - w * .3, cy - w * .27, cx - w * .2, cy - w * .33, w * .05, .38]] });
}
export function mono(g, s, x, y, o) {
  const { size, weight = 800, fill: f = C.ink, align = 'left', base = 'alphabetic', draw = true } = o;
  g.save(); g.font = `${weight} ${size}px ${K.FONT}`; g.textAlign = 'center'; g.textBaseline = base; g.fillStyle = f;
  const cell = Math.max(...[...'0123456789'].map(c => g.measureText(c).width)) * .95;
  const ws = [...s].map(c => c >= '0' && c <= '9' ? cell : g.measureText(c).width), w = ws.reduce((a, b) => a + b, 0);
  let cx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  if (draw) [...s].forEach((c, i) => { g.fillText(c, cx + ws[i] / 2, y); cx += ws[i]; });
  g.restore(); return w;
}
// tone on tone on the cream ground: big flat discs a step darker than the ground, drifting slowly
export function tones(g, t, seed = 1) {
  const cols = [C.t1, C.t2, C.t3];
  for (let i = 0; i < 6; i++) {
    const r = 140 + 190 * hash(seed, i), x = W * hash(seed, i + 9) + 30 * wob(t, .06 + .02 * i, i), y = H * hash(seed, i + 19) + 24 * wob(t, .05 + .02 * i, i * 2);
    fill(g, P.circle(x, y, r), rgba(cols[i % 3], .55));
  }
}
// a line of on-screen words: slides up a little as it pops in, leaves before `out`
export function say(g, s, x, y, t, a, b, o = {}) {
  const k = pop(t, a, .34, 1.5), off = 1 - seg(t, b - .25, b); if (k <= 0 || off <= 0) return;
  g.save(); g.globalAlpha *= Math.min(1, k) * off; K.text(g, s, x, y + (1 - Math.min(1, k)) * 30, { size: 64, weight: 800, ...o }); g.restore();
}
