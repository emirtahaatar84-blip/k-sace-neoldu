// sahne5.js : doubt. The route keeps passing the same kind of places (landmarks scroll by), then a cream fact card with the places the news list,
// then Kaan looks the job up.
import * as K from '/engine/src/kit.js';
import { P, fill, glow, rgba, seg, smooth, eout, pop, wob, W, H } from '/engine/src/kit.js';
import { head } from '/engine/src/figure.js';
import { C, KAAN, street, walker, phone, OUT, cap, factCard, chips, landmark } from './ortak.js';

export function draw(g, t, u) {
  K.pal.ink = '#06041f'; K.pal.glow = '#ffd9a8'; const S = u.say, SC = t * 150;
  const street1 = 1 - smooth(seg(t, S[2] - .5, S[2])) ;
  if (t < S[2] + .6) {
    g.save(); street(g, t, SC, {});
    [['wall', 'askeri yerleşke', 0], ['party', 'siyasi parti binası', 1], ['embassy', 'büyükelçilik', 2]].forEach(([kind, label, i]) => {
      const wx = 1700 + (S[1] + .4 + i * 2.7) * 150 - SC + 0; if (wx > -700 && wx < W + 100) { landmark(g, kind, wx, 800, t); K.tag(g, label, wx + 260, 440, { size: 40, bg: [C.pink, C.violet2, C.ink][i], k: pop(t, S[1] + .6 + i * 2.7, .3) }); }
    });
    walker(g, 640, 935, 1.25, t * 1.0, { look: [.6, .1], brow: .6, bag: true });
    cap(g, 'Üçüncü gün.', 960, 200, t, S[0], S[0] + 2.2, { size: 100 });
    g.restore();
  }
  const f = smooth(seg(t, S[2] - .2, S[2] + .5)) * (1 - smooth(seg(t, S[3] - .6, S[3])));
  if (f > 0) { g.save(); g.fillStyle = rgba('#04021a', .78 * f); g.fillRect(0, 0, W, H); g.restore();
    const dy = factCard(g, f, { y: 120, h: 840 });
    g.save(); g.globalAlpha = f; K.text(g, 'Haberlere göre, şüphelilerin çevresinde dolaştığı yerler:', 960, 300 + dy, { size: 42, weight: 700, fill: C.violet2 });
    ['Kritik kamu kurumları', 'Savunma sanayii kuruluşları', 'Siyasi parti genel merkezleri', 'Askeri yerleşkeler', 'Diğer ülkelerin temsilcilikleri'].forEach((s, i) => { const k = pop(t, S[2] + 1.6 + i * 2.3, .3, 1.4); if (k <= 0) return; g.save(); g.globalAlpha *= Math.min(1, k); fill(g, P.circle(420, 400 + i * 80 + dy, 16), [C.pink, C.violet, C.mint, C.orange, C.cyan][i]); K.text(g, s, 460, 400 + i * 80 + dy, { size: 50, weight: 800, fill: C.ink, align: 'left' }); g.restore(); });
    K.text(g, 'Şüphelilerin ifadesi olarak aktarılıyor.', 960, 830 + dy, { size: 36, weight: 600, fill: '#5a4aa8', alpha: pop(t, S[2] + 13.5, .3) });
    g.restore(); g.save(); g.globalAlpha = f; chips(g, ['NTV', 'Milliyet', 'TRT Haber'], 700, 900, 260, t, S[2] + 14.5, dy); g.restore(); }
  if (t > S[3] - .6) {                                                              // Kaan searches
    const a = smooth(seg(t, S[3] - .6, S[3])); g.save(); g.globalAlpha = a; K.backdrop(g, C.night, [.7, C.night2], '#2a2290'); K.motes(g, 11, 30, t, [0, 0, W, H], '#bfe8ff', .25, 2.5, [3, -8]);
    glow(g, 480, 640, 420, C.cyan, .16); g.save(); g.translate(480, 960); g.scale(3.1, 3.1); head(g, 0, 0, { c: KAAN, hair: 'short', look: [.7, .2], blink: ((t + .8) % 3.4 > 3.28) ? 1 : 0, brow: .7, mouth: 'small', tilt: .04 * Math.sin(t * .6), light: [.7, -.3] }); g.restore();
    const txt = 'yürüyerek para kazanma işi gerçek mi?', n = Math.floor(Math.max(0, t - S[3] - .6) * 14);
    phone(g, 1400, 540, 520, 820, 0, g => { g.fillStyle = '#f4f1ff'; g.fillRect(0, 0, 520, 820); fill(g, P.rrect(30, 70, 460, 130, 36), '#ffffff'); K.text(g, txt.slice(0, n).slice(0, 22), 50, 110, { size: 34, weight: 600, fill: C.ink, align: 'left' }); K.text(g, txt.slice(22, n), 50, 160, { size: 34, weight: 600, fill: C.ink, align: 'left' }); }, { glowA: .22 }); g.restore(); }
  g.fillStyle = rgba('#04021a', 1 - OUT(t, u)); g.fillRect(0, 0, W, H); return { vig: .4, vigColor: '#04021a' };
}
