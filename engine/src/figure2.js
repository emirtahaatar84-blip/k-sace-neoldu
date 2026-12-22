// figure2.js : a side-view person with a real walk cycle (flat-vector house style, same palette keys as figure.js).
// Units: ground at y = 0, the figure is ~480 tall, facing +x. o = { x, y (ground), s, u (walk phase in cycles), walk 0..1 (0 = standing), c palette,
//   t (seconds, for secondary motion), bag (bool), look [x,y], brow, mouth ('small'|'smile'|'flat'|'o'), blink 0..1, dir 1|-1, lean }
// Feet never slide: a stance foot moves back at a constant speed, so the ground speed is  4 * A * s * (cycles per second).  Use stride() for it.
import { P, fill, stroke, solid, clipTo, mix, rgba, dark, lite, TAU, clamp } from './kit.js';
import { ik, SKIN } from './figure.js';
import { ease } from './motion.js';

export const STRIDE = 62;                                              // half-stride A, figure units
export const stride = (s, cps) => 4 * STRIDE * s * cps;                // ground speed (px/s) that matches s and cycles/second: no foot slide

const HIP = 198, L1 = 108, L2 = 108, UA = 74, FA = 70, TORSO = 150;
// foot position (relative to the hip's x, ground y = 0) for phase u in [0,1): stance 0..0.5 (constant speed backwards), swing 0.5..1 (lifts and passes)
function foot(u, walk) {
  u = ((u % 1) + 1) % 1; const A = STRIDE * walk;
  if (u < .5) return [A * (1 - 4 * u), 0];
  const k = (u - .5) / .5; return [-A + 2 * A * ease.ioCubic(k), -36 * walk * Math.sin(Math.PI * k)];
}
export function sidePerson(g, o) {
  const c = { ...SKIN, ...(o.c || {}) }, s = o.s || 1, u = o.u || 0, w = o.walk ?? 1, t = o.t || 0, dir = o.dir || 1, lean = (o.lean ?? .07) * w;
  const bob = 7 * w * Math.cos(TAU * 2 * u) + 1.6 * (1 - w) * Math.sin(t * 1.4);              // lowest at double support
  const hipX = 0, hipY = -HIP + bob;
  const fN = foot(u, w), fF = foot(u + .5, w), standOff = 22 * (1 - w);
  const kN = ik(hipX, hipY, hipX + fN[0] + standOff, fN[1] - 14, L1, L2, -1), kF = ik(hipX, hipY, hipX + fF[0] - standOff, fF[1] - 14, L1, L2, -1);   // ankle 14 above the sole
  // torso: a pill leaning forward, shoulders at its top
  const sx = hipX + Math.sin(lean) * TORSO, sy = hipY - Math.cos(lean) * TORSO;
  const armSwing = w * 52 * -Math.cos(TAU * u), breath = (1 - w) * 2.5 * Math.sin(t * 1.4);
  const handN = [sx + armSwing, sy + 128 - 6 * w * Math.abs(Math.cos(TAU * u))], handF = [sx - armSwing, sy + 128 - 6 * w * Math.abs(Math.cos(TAU * u))];
  const aN = ik(sx, sy + 6, handN[0], handN[1], UA, FA, 1), aF = ik(sx, sy + 6, handF[0], handF[1], UA, FA, 1);
  const hx = sx + 6 + 4 * Math.sin(TAU * u * 2 - .6) * w, hy = sy - 56 + 3 * Math.cos(TAU * u * 2 - .6) * w;   // the head lags the body a little
  g.save(); g.translate(o.x, o.y); g.scale(s * dir, s);
  // shadow on the ground, narrower when a foot is up
  fill(g, P.ellipse(0, 4, 120, 14), rgba('#04021a', .32));
  const limbDraw = (ax, ay, j, wd, col) => stroke(g, q => { q.moveTo(ax, ay); q.quadraticCurveTo(j.ex, j.ey, j.hx, j.hy); }, col, wd);
  const shoe = (f, col, lift) => { g.save(); g.translate(f[0], f[1]); g.rotate(-.18 * Math.min(1, (lift || 0) / 30)); solid(g, P.rrect(-30, -15, 74, 30, [14, 18, 8, 8]), { fill: col, dark: [0, 5, dark(col, .25)], lite: [-2, -3, lite(col, .3)] }); g.restore(); };
  // far limbs first (darker, behind), then torso, then near limbs
  limbDraw(hipX, hipY + 6, kF, 44, dark(c.bottom, .3)); shoe([kF.hx, kF.hy], dark(c.shoe, .3), -fF[1]);
  limbDraw(sx, sy + 6, aF, 32, dark(c.top, .34)); fill(g, P.circle(aF.hx, aF.hy, 17), dark(c.skin, .3));
  g.save(); g.translate(hipX, hipY); g.rotate(lean);
  const tp = P.rrect(-46, -TORSO, 92, TORSO + 26, 38);
  solid(g, tp, { fill: c.top, dark: [10, 8, dark(c.top, .24)], lite: [-6, -6, lite(c.top, .24)] });
  fill(g, P.rrect(-46, 4 + breath * 0, 92, 24, [0, 0, 20, 20]), dark(c.top, .18));                       // hem
  stroke(g, q => { q.moveTo(-6, -TORSO + 8); q.quadraticCurveTo(14, -TORSO + 26, 40, -TORSO + 10); }, dark(c.top, .22), 9);   // collar
  g.restore();
  limbDraw(hipX, hipY + 6, kN, 46, c.bottom); shoe([kN.hx, kN.hy], c.shoe, -fN[1]);
  // bag: in the near hand, swings late (secondary motion)
  if (o.bag) { g.save(); g.translate(aN.hx + 2, aN.hy); g.rotate(.18 * Math.sin(TAU * u - 1.1) * w + .04); solid(g, P.rrect(-36, -4, 72, 74, 15), { fill: '#2fb6a0', dark: [4, 6, '#1d7f72'], lite: [-3, -3, '#6fe6d0'] }); fill(g, P.rrect(-20, 20, 40, 10, 5), '#1d7f72'); stroke(g, q => { q.moveTo(-18, -2); q.lineTo(-6, -22); q.lineTo(6, -22); q.lineTo(18, -2); }, '#1d7f72', 6); g.restore(); if (o.onBag) { g.save(); g.translate(aN.hx + 2, aN.hy + 34); o.onBag(g); g.restore(); } }
  g.save(); g.translate(4, 7); limbDraw(sx, sy + 6, aN, 34, dark(c.top, .36)); g.restore(); limbDraw(sx, sy + 6, aN, 34, lite(c.top, .06)); fill(g, P.circle(aN.hx, aN.hy, 18), c.skin);   // dark band first, or the sleeve melts into the torso
  // head (side view): a round head, nose, ear, one eye, hair cap with a tuft that trails behind
  g.save(); g.translate(hx, hy); g.rotate(.03 * Math.sin(TAU * u * 2) * w + (o.tilt || 0));
  fill(g, P.rrect(-18, 30, 36, 40, 14), dark(c.skin, .38));                                              // neck
  const R = 54; solid(g, P.circle(0, 0, R), { fill: c.skin, dark: [-8, 8, dark(c.skin, .2)], lite: [6, -5, lite(c.skin, .28)] });
  fill(g, P.circle(R - 6, 8, 11), c.skin); fill(g, P.circle(R - 3, 10, 7), dark(c.skin, .12));          // nose
  fill(g, P.circle(-14, 4, 13), dark(c.skin, .16));                                                      // ear
  const tuft = 12 * w + 4 * Math.sin(t * 2.4);                                                           // the hair trails when he moves
  fill(g, P.blob([[-62, -4], [-50, -48], [-6, -66], [34, -52], [52, -22], [40, -22], [10, -30], [-18, -22], [-40, -10]]), c.hair);
  fill(g, P.pill(-44, -50, -58 - tuft, -34 + tuft * .3, 22), c.hair); fill(g, P.pill(-20, -60, -36 - tuft * .8, -52 + tuft * .2, 18), c.hair);
  const look = o.look || [.3, 0], blink = o.blink || 0, ex = 26 + look[0] * 3, ey = -8 + look[1] * 3;
  if (blink < .5) { fill(g, P.ellipse(ex, ey, 7.5, 10 * (1 - blink)), c.eye); fill(g, P.circle(ex + 2.5, ey - 3.5, 2.4), '#ffffff'); } else stroke(g, q => { q.moveTo(ex - 8, ey); q.quadraticCurveTo(ex, ey + 4, ex + 8, ey); }, c.eye, 4);
  const br = o.brow || 0; stroke(g, q => { q.moveTo(ex - 11, ey - 20 - br * 4 + br * 3); q.lineTo(ex + 11, ey - 20 - br * 4 - br * 3); }, c.hair, 6);
  fill(g, P.ellipse(22, 18, 12, 7), rgba(c.cheek, .4));
  const mc = mix(c.skin, '#7a0f3c', .72), m = o.mouth || 'small';
  if (m === 'smile') stroke(g, q => { q.moveTo(26, 30); q.quadraticCurveTo(36, 38, 46, 28); }, mc, 4.5); else if (m === 'flat') stroke(g, q => { q.moveTo(28, 32); q.lineTo(44, 32); }, mc, 4.5);
  else if (m === 'o') fill(g, P.ellipse(36, 32, 5, 6.5), mc); else fill(g, P.ellipse(36, 31, 5, 3.4), mc);
  g.restore(); g.restore();
}
