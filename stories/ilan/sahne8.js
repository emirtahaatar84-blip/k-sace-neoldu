// sahne8.js : Kaan's decision (fiction). The box goes on the table, the app closes, a message to the authorities is drafted.
import * as K from '/engine/src/kit.js';
import { P, fill, solid, glow, rgba, seg, smooth, eout, pop, wob, W, H } from '/engine/src/kit.js';
import { head } from '/engine/src/figure.js';
import { C, KAAN, phone, OUT } from './ortak.js';

export function draw(g, t, u) {
  K.pal.ink = '#06041f'; K.pal.glow = '#ffd9a8'; const S = u.say;
  K.backdrop(g, C.wall, C.wall); K.motes(g, 9, 30, t, [0, 0, W, H], '#ffd9a8', .25, 2.5, [3, -6]); fill(g, P.rrect(-20, 830, W + 40, 300, 0), '#0c0933');
  // a table with the box on it; the box slides in
  solid(g, P.rrect(100, 700, 560, 40, 14), { fill: '#7a4a2a', dark: [0, 8, '#4a2a14'], lite: [-3, -3, '#a86a3a'] }); fill(g, P.rrect(140, 740, 40, 130, 0), '#4a2a14'); fill(g, P.rrect(580, 740, 40, 130, 0), '#4a2a14');
  const s = eout(seg(t, S[0] + .3, S[0] + 1.8)), bx = 460 - (1 - s) * 280, by = 700 - (1 - s) * 120 - 140 * 0;
  solid(g, P.rrect(bx - 140, by - 140, 280, 140, 14), { fill: '#c98a4a', dark: [0, 10, '#8f5a2a'], lite: [-5, -5, '#e8b07a'] }); fill(g, P.rrect(bx - 20, by - 140, 40, 140, 0), '#e8d9a8');
  K.tag(g, 'kutu', bx, by - 190, { size: 40, bg: C.violet2, k: pop(t, S[0] + 2.0, .3) });
  // Kaan, big and calm
  const up = smooth(seg(t, S[1], S[1] + .8)); glow(g, 1000, 620, 420, C.cyan, .14);
  g.save(); g.translate(1000, 940); g.scale(3.0, 3.0); head(g, 0, 0, { c: KAAN, hair: 'short', look: [-.5 * (1 - up) , .1], blink: ((t + .8) % 3.4 > 3.28) ? 1 : 0, brow: -.1 + .7 * up, mouth: 'small', tilt: .03 * Math.sin(t * .6), light: [-.7, -.3] }); g.restore();
  K.tag(g, 'Uygulama kapatıldı', 400, 400, { size: 46, bg: C.ink, k: pop(t, S[0] + 2.8, .3) });
  // the message to the authorities
  const m = smooth(seg(t, S[1] + 1.6, S[1] + 2.2));
  if (m > 0) { g.save(); g.globalAlpha = m; phone(g, 1560, 480, 440, 700, -.04, g => { g.fillStyle = '#f4f1ff'; g.fillRect(0, 0, 440, 700); K.text(g, 'Yetkililere mesaj', 220, 60, { size: 32, weight: 800, fill: C.ink });
      const txt = ['Bir iş ilanı ve bana', 'verilen cihaz hakkında', 'bilgi vermek istiyorum.'], n = Math.floor(Math.max(0, t - S[1] - 2.4) * 16); let c = 0; txt.forEach((l, i) => { const part = l.slice(0, Math.max(0, n - c)); c += l.length; K.text(g, part, 30, 140 + i * 56, { size: 34, weight: 600, fill: C.ink, align: 'left' }); });
      fill(g, P.rrect(120, 520, 200, 80, 30), C.mint); K.text(g, 'Gönder', 220, 560, { size: 36, weight: 800, fill: C.ink }); }, { glowA: .2 }); g.restore(); }
  g.fillStyle = rgba('#04021a', 1 - OUT(t, u)); g.fillRect(0, 0, W, H); return { vig: .4, vigColor: '#04021a' };
}
