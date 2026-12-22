// sahne0.js : the cold open. A person with a bag walks a night street; one instruction on screen; then the "fiction" card and the title.
import * as K from '/engine/src/kit.js';
import { P, fill, glow, rgba, seg, smooth, eout, pop, wob, W, H } from '/engine/src/kit.js';
import { C, street, walker, OUT } from './ortak.js';

export function draw(g, t, u) {
  K.pal.ink = '#06041f'; K.pal.glow = '#ffd9a8';
  const S = u.say, SCROLL = t * 150, cardIn = S[5] - 1.2;
  g.save(); const z = 1 + .012 * t; g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-W / 2, -H / 2);
  street(g, t, SCROLL, {});
  walker(g, 900, 935, 1.25, t * 1.0, { look: [.6, .1] });
  g.restore();
  // words on screen: they come with the sentences
  const word = (s, a, b, y, o = {}) => { const k = pop(t, a, .34, 1.5), off = 1 - seg(t, b - .25, b); if (k <= 0 || off <= 0) return; g.save(); g.globalAlpha *= Math.min(1, k) * off; K.text(g, s, 960, y + (1 - Math.min(1, k)) * 26, { size: 96, weight: 800, fill: '#ffffff', ...o }); g.restore(); };
  word('Sadece yürüyeceksin.', S[0], S[1] - .2, 220);
  K.tag(g, 'küçük bir kutu', 700, 760, { size: 40, bg: C.violet2, k: pop(t, S[1] + 2.3, .3) * (1 - smooth(seg(t, S[3] - .6, S[3]))), tip: 'r' });
  word('Durmayacaksın.', S[2], S[2] + 1.1, 220, { size: 84 });
  word('Fotoğraf çekmeyeceksin.', S[2] + 1.1, S[2] + 2.7, 220, { size: 84 });
  word('Kimseyle konuşmayacaksın.', S[2] + 2.7, S[2] + 4.5, 220, { size: 84 });
  word('Karşılığında her gün para.', S[3], S[3] + 2.4, 220, { size: 84, fill: C.yellow });
  // the fiction card, over a darkened street
  const k = smooth(seg(t, cardIn, cardIn + .6)); if (k > 0) {
    g.fillStyle = rgba('#04021a', .82 * k); g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = k; K.text(g, 'SADECE YÜRÜ', 960, 420, { size: 150, weight: 800, fill: C.cream });
    const k2 = pop(t, cardIn + .8, .4); g.globalAlpha = k * Math.min(1, k2);
    K.text(g, 'Bu film gerçek bir olaydan esinlenmiştir.', 960, 610, { size: 52, weight: 700, fill: '#ffffff' });
    K.text(g, 'Karakterler ve diyaloglar kurgudur.', 960, 690, { size: 52, weight: 700, fill: C.cyan });
    K.text(g, 'Olayla ilgili bilgiler 26 Kasım 2026 tarihli haberlere dayanır.', 960, 800, { size: 36, weight: 500, fill: '#b9aaff' });
    g.restore();
  }
  return { vig: .4, vigColor: '#04021a' };
}
