// ortak.js : "Sadece Yürü" — shared pieces: palette, Kaan (the fictional main character), a phone, a street.
import * as K from '/engine/src/kit.js';
import { P, fill, stroke, solid, rgba, mix, dark, lite, glow, seg, smooth, eout, pop, wob, hash, W, H } from '/engine/src/kit.js';
import { person } from '/engine/src/figure.js';

export const C = { night: '#0d0b3d', night2: '#17126a', night3: '#241d7a', wall: '#14104f', cream: '#fffbc8', ink: '#2a1470',
  violet: '#7b4dff', violet2: '#4c3ad0', pink: '#ff2e88', mint: '#3fe0b5', cyan: '#39d7ff', yellow: '#ffd23f', red: '#ff4d6d', orange: '#ff9f43' };
// Kaan: fictional. Own palette (not the sofa-film's "you").
export const KAAN = { skin: '#ffb08a', hair: '#1f1650', top: '#ff9f43', bottom: '#3a4ad8', shoe: '#e9e4ff', cheek: '#ff6f91', eye: '#241044' };

// the bag in Kaan's hand: a plain shoulder bag, nothing printed on it
export const bag = g => { solid(g, P.rrect(-34, -6, 68, 70, 14), { fill: '#2fb6a0', dark: [4, 6, '#1d7f72'], lite: [-3, -3, '#6fe6d0'] }); fill(g, P.rrect(-20, 18, 40, 10, 5), '#1d7f72'); };
export const phoneHold = g => { g.rotate(-.18); solid(g, P.rrect(-45, -70, 50, 86, 11), { fill: '#2a1f92', dark: [5, 5, '#1b0f52'], lite: [-3, -3, '#39d7ff'] }); fill(g, P.circle(-20, -54, 5), '#4c3ad0'); };

// Kaan walking (to the right of the frame). a = walk phase in cycles.
export function walker(g, x, ground, s, a, o = {}) {
  const A = a * K.TAU, hip = 346, lift = c => 24 * Math.max(0, Math.cos(c)), sw = c => 40 * Math.sin(c);
  const bob = -5 * Math.abs(Math.sin(A));
  person(g, { x, y: ground - (hip + 14) * s + bob * s, s, c: KAAN, head: { look: o.look || [.5, .1], blink: o.blink || 0, brow: o.brow || 0, mouth: o.mouth || 'small', hair: 'short', tilt: .02 * Math.sin(A) },
    pose: { breath: .5 + .5 * Math.sin(A), footL: [-30 + sw(A), hip - lift(A)], footR: [30 + sw(A + Math.PI), hip - lift(A + Math.PI)],
      handL: [-64, 150], holdL: o.bag === false ? null : bag, handR: [70 - 22 * Math.sin(A), 150 + 6 * Math.cos(A)], bendL: 1, bendR: -1 } });
}

// a phone: (x, y) centre, w x h, rot. draw(g) paints the screen content in screen units (0,0 = top-left of the screen, size w x h)
export function phone(g, x, y, w, h, rot, draw, o = {}) {
  g.save(); g.translate(x, y); g.rotate(rot || 0);
  glow(g, 0, 0, Math.max(w, h) * .8, o.glow || C.cyan, o.glowA ?? .16);
  solid(g, P.rrect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 54), { fill: '#0b0830', dark: [0, 10, '#05031a'], lite: [-4, -5, '#3a2bb4'] });
  g.save(); g.beginPath(); P.rrect(-w / 2, -h / 2, w, h, 42)(g); g.clip(); g.translate(-w / 2, -h / 2); g.fillStyle = o.screen || '#f4f1ff'; g.fillRect(0, 0, w, h); draw(g); g.restore();
  fill(g, P.pill(-46, -h / 2 + 22, 46, -h / 2 + 22, 16), '#0b0830');
  g.restore();
}

// a night street that scrolls left: three layers of buildings (tone on tone), lamps, a pavement.
function row(g, scroll, cell, seed, baseY, hmin, hmax, col, win, t) {
  const i0 = Math.floor(scroll / cell) - 1, n = Math.ceil(W / cell) + 3;
  for (let i = i0; i < i0 + n; i++) {
    const w = cell * (.7 + .28 * hash(i, seed)), h = hmin + (hmax - hmin) * hash(i, seed + 1), x = i * cell - scroll + (cell - w) / 2;
    fill(g, P.rrect(x, baseY - h, w, h + 400, [10, 10, 0, 0]), col);
    if (win > 0) for (let r = 0; r < Math.floor(h / 70); r++) for (let c = 0; c < Math.floor(w / 56); c++) if (hash(i * 31 + r, c + seed) < win) fill(g, P.rrect(x + 16 + c * 56, baseY - h + 20 + r * 70, 26, 34, 5), rgba(C.yellow, .55 + .2 * Math.sin(t * .6 + r + c)));
  }
}
export function street(g, t, scroll, o = {}) {
  K.backdrop(g, C.night, [.6, C.night2], '#2a2290');
  K.stars(g, 3, 60, t, [0, 0, W, 380], ['#ffffff', '#bfe8ff', '#ffd9f2'], 1);
  row(g, scroll * .25, 220, 1, 640, 220, 420, '#1a1470', .10, t);
  row(g, scroll * .5, 250, 2, 760, 200, 520, '#201a85', .16, t);
  // pavement
  fill(g, P.rrect(-20, 800, W + 40, 400, 0), '#1c1668'); fill(g, P.rrect(-20, 800, W + 40, 16, 0), '#2c2490');
  fill(g, P.rrect(-20, 1010, W + 40, 120, 0), '#130f52');
  // lamps every 640 px
  const L = 640, i0 = Math.floor(scroll / L) - 1;
  for (let i = i0; i < i0 + 5; i++) {
    const x = i * L - scroll + 200;
    fill(g, P.pill(x, 800, x, 380, 12), '#0f0b3f'); fill(g, P.pill(x, 384, x + 70, 372, 10), '#0f0b3f'); glow(g, x + 70, 392, 260, C.yellow, .30); fill(g, P.circle(x + 70, 390, 14), C.cream);
    K.beam(g, x + 70, 396, 30, x + 70, 880, 240, C.yellow, .08);
  }
  // people far behind, in the same tone as the buildings: nobody looks at anybody
  for (let i = 0; i < 7; i++) {
    const sp = 40 + 70 * hash(i, 8), x = ((hash(i, 9) * (W + 400) - t * sp * (i % 2 ? 1 : -1) - scroll * .8) % (W + 400) + (W + 400)) % (W + 400) - 200, sc = .55;
    const col = '#2f27a0', yy = 905 + (i % 3) * 14;
    fill(g, P.rrect(x - 17, yy - 150, 34, 100, 14), col); fill(g, P.circle(x, yy - 168, 17), col); fill(g, P.pill(x - 8, yy - 56, x - 8 + 6 * Math.sin(t * 5 + i), yy, 14), col); fill(g, P.pill(x + 8, yy - 56, x + 8 - 6 * Math.sin(t * 5 + i), yy, 14), col);
  }
  K.motes(g, 6, 30, t, [0, 0, W, H], '#bfe8ff', .25, 2.5, [-6, -4]);
}
export const OUT = (t, u) => 1 - seg(t, u.dur - .3, u.dur);
