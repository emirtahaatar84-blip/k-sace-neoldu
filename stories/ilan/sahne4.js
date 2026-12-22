// sahne4.js : day one. Kaan walks; a phone inset draws the blue route someone else made; a cream banner says what the news say.
import * as K from '/engine/src/kit.js';
import { P, fill, stroke, glow, rgba, seg, smooth, eout, pop, wob, W, H } from '/engine/src/kit.js';
import { C, street, walker, phone, OUT, cap } from './ortak.js';

const ROUTE = [[40, 700], [120, 560], [260, 560], [300, 420], [200, 330], [330, 250], [440, 330], [420, 170]];
export function draw(g, t, u) {
  K.pal.ink = '#06041f'; K.pal.glow = '#ffd9a8'; const S = u.say;
  street(g, t, t * 150, {}); walker(g, 640, 935, 1.25, t * 1.0, { look: [.4, .1] });
  const prog = smooth(seg(t, S[0] + 1.0, S[0] + 5.5)), n = ROUTE.length - 1, f = prog * n, i = Math.min(n - 1, Math.floor(f)), p = ROUTE[i].map((v, k) => v + (ROUTE[i + 1][k] - v) * (f - i));
  phone(g, 1500, 620, 470, 760, -.03, g => {
    g.fillStyle = '#e9f0ff'; g.fillRect(0, 0, 470, 780); for (let k = 0; k < 6; k++) { fill(g, P.rrect(20 + k * 80, 0, 26, 780, 0), '#ffffff'); fill(g, P.rrect(0, 60 + k * 120, 470, 26, 0), '#ffffff'); }
    fill(g, P.rrect(60, 520, 120, 90, 14), '#cfe3ff'); fill(g, P.rrect(300, 380, 110, 140, 14), '#cfe3ff');
    g.beginPath(); g.moveTo(ROUTE[0][0], ROUTE[0][1]); for (let k = 1; k <= i; k++) g.lineTo(ROUTE[k][0], ROUTE[k][1]); g.lineTo(p[0], p[1]); g.strokeStyle = '#2f6bff'; g.lineWidth = 14; g.lineCap = g.lineJoin = 'round'; g.stroke();
    fill(g, P.circle(p[0], p[1], 20), '#ffffff'); fill(g, P.circle(p[0], p[1], 12), C.pink);
    K.tag(g, 'Sana verilen yol', 235, 60, { size: 30, bg: C.ink, k: pop(t, S[0] + .6, .3) });
  }, { glowA: .2 });
  // fact banner: only while the first sentence of the second line is spoken
  const b = smooth(seg(t, S[1] - .1, S[1] + .4)) * (1 - smooth(seg(t, S[1] + 5.4, S[1] + 5.8)));
  if (b > 0) { g.save(); g.globalAlpha = b; fill(g, P.rrect(300, 40, 1320, 150, 36), C.cream); K.tag(g, 'GERÇEK OLAYDA', 560, 80, { size: 32, bg: C.ink, k: 1 }); K.text(g, 'Şüpheliler kendilerine verilen güzergâhlarda dolaşmış.', 960, 145, { size: 44, weight: 800, fill: C.ink }); g.restore(); }
  const k2 = pop(t, S[1] + 6.0, .34, 1.4); if (k2 > 0) { g.save(); g.globalAlpha = Math.min(1, k2) * (1 - smooth(seg(t, S[2] - .6, S[2]))); K.text(g, 'Kaan\'ın yolu kurgu. Fikir aynı.', 960, 110, { size: 60, weight: 800, fill: '#ffffff' }); g.restore(); }
  K.tag(g, '+ ödeme geldi', 1500, 1010, { size: 48, bg: C.mint, fg: C.ink, k: pop(t, S[2] + .5, .34) });
  g.fillStyle = rgba('#04021a', 1 - OUT(t, u)); g.fillRect(0, 0, W, H); return { vig: .4, vigColor: '#04021a' };
}
