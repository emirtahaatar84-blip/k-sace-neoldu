// acilis.js : "Sadece Yürü" cold open, v2. Depth (six layers), a side-view walker whose feet do not slide, a camera that pushes to the bag,
// icons instead of repeated words, kinetic type, bloom + grain. Everything is a function of t.
import * as K from '/engine/src/kit.js';
import { P, fill, stroke, glow, beam, rgba, mix, seg, smooth, wob, hash, W, H } from '/engine/src/kit.js';
import { ease, anticipate, tween, keys, noise1, spring } from '/engine/src/motion.js';
import { sidePerson, stride } from '/engine/src/figure2.js';
import { camera, chat, chevrons, coins, box, kinetic, pulse, route, banned } from '/engine/src/parts.js';

const C = { night: '#0b0937', n2: '#17126a', n3: '#2a2290', cream: '#fffbc8', ink: '#2a1470', violet: '#7b4dff', pink: '#ff2e88', mint: '#3fe0b5', cyan: '#39d7ff', yellow: '#ffd23f' };
export const KAAN = { skin: '#ffb08a', hair: '#1f1650', top: '#ff9f43', bottom: '#3a4ad8', shoe: '#e9e4ff', cheek: '#ff6f91', eye: '#241044' };
const GROUND = 930, S = 1.25, CPS = .62, V = stride(S, CPS);                                   // V: the ground speed that matches his stride (no foot slide)

function skyline(g, cam, par, cell, seed, hmin, hmax, col, win, t, base) {
  const lo = cam.x * par - W, i0 = Math.floor(lo / cell) - 1, n = Math.ceil((W * 3) / cell) + 3;
  for (let i = i0; i < i0 + n; i++) {
    const w = cell * (.72 + .26 * hash(i, seed)), h = hmin + (hmax - hmin) * hash(i, seed + 1), x = i * cell + (cell - w) / 2;
    fill(g, P.rrect(x, base - h, w, h + 600, [8, 8, 0, 0]), col);
    if (hash(i, seed + 5) > .6) fill(g, P.rrect(x + w * .3, base - h - 40, w * .12, 44, 4), col);            // a rooftop box
    if (win > 0) for (let r = 0; r < Math.floor(h / 74); r++) for (let c = 0; c < Math.floor(w / 58); c++) {
      const hv = hash(i * 31 + r, c + seed); if (hv < win) fill(g, P.rrect(x + 16 + c * 58, base - h + 22 + r * 74, 28, 38, 5), rgba(hv < win * .3 ? '#ffe7a8' : '#ffd23f', .5 + .25 * Math.sin(t * .5 + r * 2 + c)));
    }
  }
}
export function draw(g, t, u) {
  K.pal.ink = '#06041f'; K.pal.glow = '#ffd9a8'; const S_ = u.say;                              // S_[i] = second the i-th line starts
  const wx = V * t + 400;                                                                       // Kaan's world x
  const dx = keys(t, [[0, 300], [3.9, 300], [4.6, 70, ease.outCubic], [7.4, 70], [8.8, 300, ease.ioCubic]]);       // camera leads him; closes on the bag, then lets go
  const z = keys(t, [[0, 1.0], [3.9, 1.06, ease.ioCubic], [4.6, 1.26, ease.outCubic], [7.4, 1.26], [8.8, 1.08, ease.ioCubic], [20, 1.16, ease.linear], [23, 1.3, ease.ioCubic]]);
  const cy = keys(t, [[0, 520], [3.9, 540], [4.6, 700, ease.outCubic], [7.4, 700], [8.8, 540, ease.ioCubic]]);
  const cam = new K.Cam(wx + dx, cy + 5 * noise1(t * .7, 1), z, .004 * noise1(t * .5, 2));      // a little handheld sway
  K.backdrop(g, C.night, [.55, C.n2], '#2c2496');
  K.layer(g, cam, .03, g => K.stars(g, 3, 70, t, [-200, -100, W + 400, 520], ['#ffffff', '#bfe8ff', '#ffd9a8'], 1.1));
  K.layer(g, cam, .16, g => skyline(g, cam, .16, 230, 1, 240, 470, '#15106a', 0, t, 650), 3.5);
  K.layer(g, cam, .38, g => skyline(g, cam, .38, 270, 2, 300, 560, '#1c167c', .11, t, 720), 2);
  K.layer(g, cam, .68, g => skyline(g, cam, .68, 330, 3, 380, 700, '#241d95', .18, t, 790), 0);
  // the plane Kaan walks on: pavement, kerb, lamps with light cones, the route line, people far behind
  K.layer(g, cam, 1, g => {
    const lo = cam.x - 1300, hi = cam.x + 1300;
    fill(g, P.rrect(lo, 800, hi - lo, 600, 0), '#1c1668'); fill(g, P.rrect(lo, 800, hi - lo, 14, 0), '#33299c'); fill(g, P.rrect(lo, 1012, hi - lo, 600, 0), '#120e52');
    for (let x = Math.floor(lo / 190) * 190; x < hi; x += 190) fill(g, P.rrect(x, 814, 5, 190, 0), rgba('#0d0a3a', .6));      // paving joints: they show the ground moving
    for (let i = Math.floor(lo / 640); i < hi / 640; i++) {
      const x = i * 640 + 200; fill(g, P.pill(x, 800, x, 380, 12), '#0f0b3f'); fill(g, P.pill(x, 384, x + 80, 370, 10), '#0f0b3f');
      beam(g, x + 80, 392, 34, x + 80 + 40, 880, 330, C.yellow, .09 + .02 * noise1(t * 3 + i, 4)); glow(g, x + 80, 392, 300, C.yellow, .34); fill(g, P.circle(x + 80, 390, 15), C.cream);
      glow(g, x + 120, 900, 260, C.yellow, .10);                                                                              // the pool of light on the pavement
    }
    for (let i = 0; i < 6; i++) {                                                                                             // far people, one flat tone, walking the other way
      const dir = i % 2 ? 1 : -1, sp = 90 + 30 * hash(i, 9), px = wx - 800 + hash(i, 3) * 2200 + dir * sp * t, tone = '#2f27a0';
      sidePerson(g, { x: ((px - cam.x + 1300 * 8) % 2600) + cam.x - 1300 - 1300 * 7, y: 880 + (i % 3) * 10, s: .5, u: (t * .55 + i * .21), walk: 1, dir, c: { skin: tone, hair: tone, top: tone, bottom: '#251f8c', shoe: '#251f8c', cheek: tone, eye: tone }, t });
    }
    const R = route; const rp = tween(t, S_[1] + 5.5, 1.8, ease.outCubic) * (1 - tween(t, S_[2] + 3.6, 1.2));          // "the road you are given": draws itself ahead of him
    if (rp > 0) R(g, [[wx + 130, 905], [wx + 600, 905], [wx + 1000, 905]], rp, C.cyan, 12, t);
    const bagK = anticipate(t, S_[1] + .6, .6) * (1 - tween(t, S_[1] + 4.0, .6));
    sidePerson(g, { x: wx, y: GROUND, s: S, u: t * CPS, walk: 1, c: KAAN, t, bag: true, brow: t > S_[4] - .1 ? .6 : 0, mouth: t > S_[4] + .3 ? 'smile' : 'small', blink: ((t + .6) % 3.3 > 3.18) ? 1 : 0, look: [.4, 0],
      onBag: g => { if (bagK > 0) glow(g, 0, 0, 130 * bagK, C.cyan, .55 * bagK); pulse(g, 0, 0, t, S_[1] + .7, '#ffffff', 90); } });
    glow(g, wx + 60, 520, 480, '#ffb347', .07);
  });
  K.layer(g, cam, 1.8, g => {                                                                                                 // close to the lens: poles that rush past, out of focus
    const lo = cam.x * 1.8 - 1200, c = 1700;
    for (let i = Math.floor(lo / c); i < (lo + 3600) / c; i++) { const x = i * c + 1100 + hash(i, 6) * 400; fill(g, P.rrect(x, -100, 46, 1400, 0), rgba('#07052a', .5)); fill(g, P.circle(x + 200, 640 - hash(i, 7) * 200, 60), rgba(C.yellow, .16)); }
  }, 14, .8);
  K.motes(g, 6, 34, t, [0, 0, W, H], '#bfe8ff', .22, 2.6, [-12, -4]);
  // --- the sentences, as pictures
  const icon = (a, b) => ({ k: anticipate(t, a, .55) * (1 - tween(t, b - .35, .35, ease.inCubic)), on: t > a - .1 && t < b });
  const kx = 1430, ky = 330;
  { const o = icon(S_[1] + 2.5, S_[2] - .6); if (o.on) { glow(g, kx, ky, 260, C.cyan, .2 * o.k); box(g, kx, ky, .95, o.k, { glow: C.cyan }); } }                                  // "küçük bir kutu"
  { const o = icon(S_[2], S_[2] + 1.15); if (o.on) chevrons(g, kx, ky, .95, o.k, t); }                                                                                  // "Durmayacaksın"
  { const o = icon(S_[2] + 1.1, S_[2] + 2.75); if (o.on) camera(g, kx, ky, .95, o.k, { no: tween(t, S_[2] + 1.7, .45, ease.outCubic) }); }                              // "Fotoğraf çekmeyeceksin"
  { const o = icon(S_[2] + 2.7, S_[3] - .4); if (o.on) chat(g, kx, ky, .95, o.k, { no: tween(t, S_[2] + 3.3, .45, ease.outCubic) }); }                                  // "Kimseyle konuşmayacaksın"
  { const o = icon(S_[3] + .1, S_[4] - .3); if (o.on) { glow(g, kx, ky, 300, C.yellow, .25 * o.k); coins(g, kx, ky, 1.0, o.k, t); } }                                // "Karşılığında her gün para"
  // title words, once
  { const a = 1 - tween(t, S_[0] + 2.7, .5); if (a > 0) { g.save(); g.globalAlpha = a; kinetic(g, 'Sadece yürüyeceksin.', 960, 190, t, S_[0] + .05, { size: 108, word: .75, shade: rgba('#06041f', .5) }); g.restore(); } }
  // the fiction card
  const cardIn = S_[5] - 1.4, f = smooth(seg(t, cardIn, cardIn + .8));
  if (f > 0) { g.fillStyle = rgba('#04021a', .84 * f); g.fillRect(0, 0, W, H);
    kinetic(g, 'SADECE YÜRÜ', 960, 400, t, cardIn + .5, { size: 168, word: .35, fill: C.cream, shade: rgba('#ff2e88', .8) });
    kinetic(g, 'Bu film gerçek bir olaydan esinlenmiştir.', 960, 610, t, S_[5] + .3, { size: 54, weight: 700, word: .12 });
    kinetic(g, 'Karakterler ve diyaloglar kurgudur.', 960, 690, t, S_[5] + 2.9, { size: 54, weight: 700, word: .12, fill: C.cyan });
    kinetic(g, 'Olayla ilgili bilgiler 26 Kasım 2026 tarihli haberlere dayanır.', 960, 800, t, S_[5] + 5.4, { size: 38, weight: 500, word: .1, fill: '#b9aaff' }); }
  const out = tween(t, u.dur - 1.2, 1.2, ease.linear); if (out > 0) { g.fillStyle = rgba('#04021a', out); g.fillRect(0, 0, W, H); }
  return { vig: .38, vigColor: '#04021a', bloom: .5, bloomSize: 30, grain: .05 };
}
