// sahne7.js : what actually happened. A timeline on cream: five steps from the news; "Kaan is not these two"; then a dark, clearly labelled COMMENT card.
import * as K from '/engine/src/kit.js';
import { P, fill, rgba, seg, smooth, eout, pop, wob, W, H } from '/engine/src/kit.js';
import { C, tones, OUT, chips } from './ortak.js';

const STEPS = [['İstihbarat', 'sızma çalışması'], ['Yakın takip', 'iki kişi'], ['Ortak operasyon', 'MİT + İstanbul Emniyeti'], ['Gözaltı', '2 şüpheli'], ['Tutuklama', 'tutuklu yargılanacak']];
export function draw(g, t, u) {
  K.pal.ink = C.ink; K.pal.glow = '#fffbea'; const S = u.say;
  const cm = smooth(seg(t, S[3], S[3] + .5));
  K.backdrop(g, C.cream, C.cream); tones(g, t, 13);
  K.tag(g, 'GERÇEK OLAYDA', 960, 120, { size: 46, bg: C.ink, k: pop(t, .1) });
  const X0 = 260, X1 = 1660, Y = 460;
  fill(g, P.pill(X0, Y, X1, Y, 20), rgba(C.violet, .25)); fill(g, P.pill(X0, Y, X0 + (X1 - X0) * smooth(seg(t, S[0] + .2, S[2] + 8)) , Y, 20), C.violet);
  const times = [S[0] + .2, S[0] + 3.4, S[0] + 6.2, S[0] + 9.4, S[1] - 2.4 + 8.2];
  STEPS.forEach(([a, b], i) => { const x = X0 + (X1 - X0) * i / 4, tk = [S[0] + .6, S[0] + 2.4, S[0] + 5.2, S[0] + 8.6, S[2] + 1.0][i], k = pop(t, tk, .34, 1.6); if (k <= 0) return;
    g.save(); g.translate(x, Y); g.scale(Math.min(1, k), Math.min(1, k)); g.translate(-x, -Y); fill(g, P.circle(x, Y, 52), [C.violet2, C.violet, C.pink, C.orange, C.ink][i]); K.text(g, String(i + 1), x, Y + 2, { size: 52, weight: 800, fill: '#ffffff' }); g.restore();
    g.save(); g.globalAlpha = Math.min(1, k); K.text(g, a, x, Y + 110, { size: 44, weight: 800, fill: C.ink }); K.text(g, b, x, Y + 160, { size: 32, weight: 600, fill: '#5a4aa8' }); g.restore(); });
  K.tag(g, 'Yabancı bir ülkenin istihbarat servisi adına · ülkenin adı açıklanmadı', 960, 700, { size: 40, bg: C.violet2, k: pop(t, S[1] + .4, .3) });
  K.tag(g, 'Kaan bu iki kişi DEĞİL. Kaan kurgu bir karakter.', 960, 800, { size: 52, bg: C.pink, k: pop(t, S[2] + 2.8, .34, 1.6) });
  chips(g, ['NTV', 'Milliyet', 'TRT Haber'], 700, 950, 260, t, S[2] + 5);
  if (cm > 0) { g.save(); g.globalAlpha = cm; g.fillStyle = rgba('#0d0b3d', 1); g.fillRect(0, 0, W, H); K.tag(g, 'YORUM · KANIT DEĞİL', 960, 190, { size: 54, bg: C.yellow, fg: C.ink, k: 1 });
    K.text(g, 'Neden iş ilanı?', 960, 380, { size: 96, weight: 800, fill: '#ffffff', alpha: pop(t, S[3] + .4, .3) }); K.text(g, 'Haberlerde bunun cevabı yok.', 960, 500, { size: 54, weight: 700, fill: C.cyan, alpha: pop(t, S[3] + 2.2, .3) });
    K.text(g, 'Bir yorum: ilanla işe alınan biri, kimin adına', 960, 650, { size: 46, weight: 600, fill: '#e6e0ff', alpha: pop(t, S[3] + 4.0, .3) }); K.text(g, 'çalıştığını bilmeyebilir.', 960, 715, { size: 46, weight: 600, fill: '#e6e0ff', alpha: pop(t, S[3] + 4.0, .3) });
    K.text(g, 'Olayda öyle olduğu anlamına gelmez.', 960, 840, { size: 46, weight: 800, fill: C.pink, alpha: pop(t, S[3] + 8.0, .3) }); g.restore(); }
  g.fillStyle = rgba('#04021a', 1 - OUT(t, u)); g.fillRect(0, 0, W, H); return { vig: 0 };
}
