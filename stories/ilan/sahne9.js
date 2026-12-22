// sahne9.js : five warning signs on cream, one per sentence; then the dark closing card with the disclaimer.
import * as K from '/engine/src/kit.js';
import { P, fill, rgba, seg, smooth, eout, pop, wob, W, H } from '/engine/src/kit.js';
import { C, tones, OUT } from './ortak.js';

const SIGNS = ['Deneyim ya da kimlik sormadan para vaat ediyor', 'İş "sadece yürümek" ya da "sadece taşımak"', 'Sana bir cihaz ya da güzergâh veriyor', 'Ödeme kripto para ile isteniyor', 'Yol, hassas kurumların çevresinden geçiyor'];
export function draw(g, t, u) {
  K.pal.ink = C.ink; K.pal.glow = '#fffbea'; const S = u.say, closing = smooth(seg(t, S[7] - .4, S[7] + .3));
  K.backdrop(g, C.cream, C.cream); tones(g, t, 17);
  K.text(g, 'Bir iş ilanında 5 işaret', 960, 120, { size: 84, weight: 800, fill: C.ink, alpha: pop(t, S[0], .34) });
  SIGNS.forEach((s, i) => { const k = pop(t, S[1 + i] - .1, .34, 1.5); if (k <= 0) return; const y = 270 + i * 130; g.save(); g.globalAlpha = Math.min(1, k); g.translate((1 - Math.min(1, k)) * -80, 0);
    fill(g, P.rrect(220, y - 52, 1480, 108, 34), '#ffffff'); fill(g, P.circle(300, y, 40), [C.pink, C.violet2, C.orange, C.violet, C.ink][i]); K.text(g, String(i + 1), 300, y + 2, { size: 48, weight: 800, fill: '#ffffff' }); K.text(g, s, 370, y + 2, { size: 46, weight: 800, fill: C.ink, align: 'left' }); g.restore(); });
  K.tag(g, 'Birini görürsen: işi bırak ve yetkililere haber ver', 960, 960, { size: 54, bg: C.pink, k: pop(t, S[6], .34, 1.6) });
  if (closing > 0) { g.save(); g.globalAlpha = closing; K.backdrop(g, '#07062a', [.55, C.night2], '#4c3ad0'); K.motes(g, 5, 50, t, [0, 0, W, H], '#bfe8ff', .3, 3, [5, -14]);
    K.text(g, 'SADECE YÜRÜ', 960, 380, { size: 160, weight: 800, fill: C.cream }); K.text(g, 'Bu film gerçek bir olaydan esinlenmiştir.', 960, 600, { size: 54, weight: 700, fill: '#ffffff', alpha: pop(t, S[7] + .6, .3) });
    K.text(g, 'Karakterler kurgudur.', 960, 680, { size: 54, weight: 700, fill: C.cyan, alpha: pop(t, S[7] + 2.4, .3) }); K.text(g, 'Olayla ilgili bilgiler haberlere dayanır ve iddia aşamasındadır.', 960, 790, { size: 40, weight: 500, fill: '#b9aaff', alpha: pop(t, S[7] + 4.4, .3) }); g.restore(); }
  g.fillStyle = rgba('#04021a', 1 - OUT(t, u) * (closing > 0 ? 1 : 1)); if (u.dur - t < .3) g.fillRect(0, 0, W, H); return { vig: 0 };
}
