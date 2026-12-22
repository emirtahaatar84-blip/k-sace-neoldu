// motion.js : the motion vocabulary. Pure functions of time: the same second always gives the same value (no state between frames).
// ease.*   : curves 0..1 -> 0..1.  tween(t, t0, d, fn): progress of a move that starts at t0 and lasts d.
// anticipate: a small wind-up the wrong way, a fast move, a measured overshoot, settle (the explainer "pop" done properly).
// spring    : a damped spring step response (follow-through). noise1: smooth 1-D noise for handheld sway. keys: piecewise keyframes.
import { clamp } from './kit.js';

const c1 = 1.70158, c3 = c1 + 1;
export const ease = {
  linear: x => x,
  inQuad: x => x * x, outQuad: x => 1 - (1 - x) * (1 - x), ioQuad: x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2,
  inCubic: x => x * x * x, outCubic: x => 1 - Math.pow(1 - x, 3), ioCubic: x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2,
  outQuart: x => 1 - Math.pow(1 - x, 4), ioQuart: x => x < .5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2,
  outExpo: x => x >= 1 ? 1 : 1 - Math.pow(2, -10 * x),
  outBack: (x, s = c1) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2),
  inBack: x => c3 * x * x * x - c1 * x * x,
  outElastic: x => x <= 0 ? 0 : x >= 1 ? 1 : Math.pow(2, -9 * x) * Math.sin((x * 10 - .75) * (2 * Math.PI / 3)) + 1,
  snap: x => ease.outQuart(ease.inQuad(x) * .5 + x * .5),          // snappy start, soft stop: the kinetic-type curve
};
export const tween = (t, t0, d, fn = ease.ioCubic) => fn(clamp((t - t0) / d));

// anticipate(t, t0, d, o): 0 before t0. First 22% of d: dip backwards to -wind (the wind-up). Then a fast move that overshoots 1 by about `over` and settles at 1.
export function anticipate(t, t0, d = .5, o = {}) {
  const { wind = .1, over = .08 } = o, x = clamp((t - t0) / d); if (x <= 0) return 0; if (x >= 1) return 1;
  const a = .22; if (x < a) return -wind * Math.sin(x / a * Math.PI / 2);
  const y = (x - a) / (1 - a), up = ease.outBack(y, 1.2 + over * 10);                       // outBack runs 0 -> overshoot -> 1
  return -wind * (1 - ease.outQuad(Math.min(1, y * 2.5))) + up * (1 + wind * (1 - ease.outQuad(Math.min(1, y * 2.5))));
}
// spring(t, t0, o): damped oscillation toward 1 after t0 (k = stiffness rad/s, z = damping ratio < 1 for overshoot)
export function spring(t, t0, o = {}) {
  const { k = 22, z = .45 } = o, x = t - t0; if (x <= 0) return 0; const w = k * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * k * x) * (Math.cos(w * x) + z * k / w * Math.sin(w * x));
}
// follow(t, t0, delay): a value that echoes a move late (follow-through): returns the eased progress of the same move `delay` s later
export const follow = (t, t0, d, delay, fn = ease.outCubic) => tween(t, t0 + delay, d, fn);
// stagger: start time of the i-th of a series
export const stagger = (i, step, t0 = 0) => t0 + i * step;

// smooth value noise in [-1, 1]: for camera sway, wind, light flicker. seed picks the curve.
const h = (i, s) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
export function noise1(x, seed = 0) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return (h(i, seed) * (1 - u) + h(i + 1, seed) * u) * 2 - 1; }

// keys(t, [[time, value, ease?], ...]): piecewise keyframes; the ease belongs to the segment that STARTS at that key.
export function keys(t, ks) {
  if (t <= ks[0][0]) return ks[0][1]; const n = ks.length;
  for (let i = 0; i < n - 1; i++) if (t < ks[i + 1][0]) { const [a, va, e = ease.ioCubic] = ks[i], b = ks[i + 1]; return va + (b[1] - va) * e((t - a) / (b[0] - a)); }
  return ks[n - 1][1];
}
