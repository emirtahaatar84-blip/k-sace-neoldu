// sahne1.js : Kaan at home. Three months of "no", rent in three days, a phone that glows. Dark mode, one warm lamp.
import * as K from '/engine/src/kit.js';
import { P, fill, stroke, solid, glow, rgba, mix, dark, lite, seg, smooth, eout, pop, wob, hash, W, H } from '/engine/src/kit.js';
import { person } from '/engine/src/figure.js';
import { C, KAAN, phone, phoneHold, OUT } from './ortak.js';

export function sofa(g) {
  const S = { fill: '#e8336d', dk: '#9c1c66', lt: '#ff6a8f' };
  solid(g, P.rrect(300, 380, 560, 330, 60), { fill: S.dk, dark: [0, 10, dark(S.dk, .25)] });
  for (const cx of [326, 574]) solid(g, P.rrect(cx, 402, 252, 220, 44), { fill: S.fill, dark: [9, 9, mix(S.fill, S.dk, .6)], lite: [-5, -6, S.lt] });
  solid(g, P.rrect(320, 590, 520, 110, 34), { fill: lite(S.fill, .08), dark: [0, 9, mix(S.fill, S.dk, .5)], lite: [0, -6, S.lt] });
  for (const ax of [250, 800]) solid(g, P.rrect(ax, 470, 100, 250, 44), { fill: S.fill, dark: [8, 8, mix(S.fill, S.dk, .6)], lite: [-5, -6, S.lt] });
  fill(g, P.rrect(290, 716, 36, 22, [0, 0, 8, 8]), '#3a1470'); fill(g, P.rrect(836, 716, 36, 22, [0, 0, 8, 8]), '#3a1470');
}
const mail = (g, y, k, txt) => {                       // one row of the inbox
  if (k <= 0) return; const a = Math.min(1, k), dx = (1 - a) * 90;
  g.save(); g.globalAlpha = a; g.translate(dx, 0);
  fill(g, P.rrect(28, y, 444, 150, 24), '#ffffff'); fill(g, P.circle(78, y + 52, 26), '#d9d2ff');
  K.text(g, 'Başvuru', 118, y + 34, { size: 28, weight: 700, fill: C.ink, align: 'left' });
  K.text(g, txt[0], 50, y + 88, { size: 30, weight: 600, fill: '#5a4aa8', align: 'left' }); K.text(g, txt[1], 50, y + 124, { size: 30, weight: 600, fill: '#5a4aa8', align: 'left' });
  K.tag(g, 'olumsuz', 392, y + 34, { size: 24, bg: C.red, k: 1 });
  g.restore();
};

export function draw(g, t, u) {
  K.pal.ink = '#06041f'; K.pal.glow = '#ffd9a8';
  const S = u.say, dim = 1;
  K.backdrop(g, C.wall, C.wall);
  glow(g, 1000, 120, 520, C.orange, .10); K.motes(g, 9, 30, t, [0, 0, W, H], '#ffd9a8', .25, 2.5, [3, -6]);
  fill(g, P.rrect(-20, 830, W + 40, 300, 0), '#0c0933');                                   // floor
  // a window with a few lit buildings; a wall calendar with a ring round one date
  solid(g, P.rrect(980, 90, 300, 300, 26), { fill: '#2b2496', dark: [7, 7, '#1b1568'] });
  fill(g, P.rrect(1000, 110, 260, 260, 14), '#0a2c60'); for (let i = 0; i < 5; i++) fill(g, P.rrect(1012 + i * 48, 330 - hash(i, 3) * 90, 36, 90 + hash(i, 3) * 90, 6), '#0d3a78'); K.stars(g, 4, 12, t, [1000, 110, 260, 140], ['#ffffff'], 1);
  sofa(g);
  // Kaan, sitting, head down over the phone; the screen lights his face
  const up = smooth(seg(t, S[4] - .5, S[4] + .8));
  glow(g, 640, 470, 260, C.cyan, .18);
  person(g, { x: 580, y: 452, s: 1.15, c: KAAN, head: { look: [.1 + .3 * up, .8 - .9 * up], blink: ((t + .4) % 3.2 > 3.08) ? 1 : 0, brow: -.3, mouth: 'small', hair: 'short', tilt: .05 - .04 * up, light: [.6, -.4] },
    pose: { sit: true, breath: .5 + .5 * Math.sin(t * 1.3), handL: [-24, 136], handR: [28, 126], holdR: phoneHold, footL: [-52, 300], footR: [44, 300] } });
  // the inbox, on a phone that floats to the right so the words are big enough to read
  phone(g, 1400, 570, 500, 780, -.04, g => {
    g.fillStyle = '#f4f1ff'; g.fillRect(0, 0, 500, 780); K.text(g, 'Gelen kutusu', 250, 74, { size: 38, weight: 800, fill: C.ink });
    mail(g, 130, pop(t, S[1] + .6, .34), ['Başvurunuz için', 'teşekkür ederiz.']);
    mail(g, 300, pop(t, S[2] + .6, .34), ['Şu an pozisyon', 'kapanmıştır.']);
    mail(g, 470, pop(t, S[2] + 2.2, .34), ['Başka bir adayla', 'devam ediyoruz.']);
  }, { glowA: .2 });
  K.tag(g, 'Üç aydır iş arıyor', 560, 120, { size: 44, bg: C.pink, k: pop(t, S[1] - .2, .3) });
  K.tag(g, 'Kira gününe 3 gün', 560, 200, { size: 44, bg: C.violet2, k: pop(t, S[3] + .2, .3) });
  K.tag(g, 'Gece yarısı', 480, 280, { size: 40, bg: '#0b0830', fg: C.cyan, k: pop(t, S[4] - .1, .3) });
  g.fillStyle = rgba('#04021a', 1 - OUT(t, u)); g.fillRect(0, 0, W, H);
  return { vig: .4, vigColor: '#04021a' };
}
