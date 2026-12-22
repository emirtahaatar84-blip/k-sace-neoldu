// sahne2.js : the ad. A phone fills the frame: "Sadece yürü, para kazan." Kaan's face reacts; a chat; then a cream FACT card:
// what the news actually say (ads, crypto, assigned routes) with the sources. Fiction = dark; fact = cream, so the viewer always knows which is which.
import * as K from '/engine/src/kit.js';
import { P, fill, glow, rgba, seg, smooth, eout, pop, wob, W, H } from '/engine/src/kit.js';
import { person, head } from '/engine/src/figure.js';
import { C, KAAN, phone, OUT } from './ortak.js';

const bubble = (g, txt, y, mine, k) => {
  if (k <= 0) return; const a = Math.min(1, k); g.save(); g.globalAlpha = a; g.font = `600 30px ${K.FONT}`; const w = Math.min(500, g.measureText(txt).width + 44), x = mine ? 540 - w - 16 : 16;
  fill(g, P.rrect(x, y + (1 - a) * 20, w, 74, 30), mine ? C.violet : '#e6e0ff'); K.text(g, txt, x + w / 2, y + 37 + (1 - a) * 20, { size: 30, weight: 600, fill: mine ? '#ffffff' : C.ink }); g.restore();
};
export function draw(g, t, u) {
  K.pal.ink = '#06041f'; K.pal.glow = '#c8fff0';
  const S = u.say, FACT = S[5] - .6, factK = smooth(seg(t, FACT, FACT + .5)) * (1 - smooth(seg(t, S[7] - .5, S[7] + .1)));
  K.backdrop(g, C.night, [.7, C.night2], '#2a2290'); K.motes(g, 11, 30, t, [0, 0, W, H], '#bfe8ff', .25, 2.5, [3, -8]);
  // Kaan's face, big, on the left: the whole scene is about what he is thinking
  const think = smooth(seg(t, S[2], S[2] + .8)), smile = smooth(seg(t, S[7] - .2, S[7] + .8));
  g.save(); glow(g, 480, 640, 420, C.cyan, .16 * (1 - smile * .6)); g.translate(480, 960); g.scale(3.1, 3.1);
  head(g, 0, 0, { c: KAAN, hair: 'short', look: [.7 * (1 - smile), -.1 + .2 * Math.sin(t * .7)], blink: ((t + .8) % 3.4 > 3.28) ? 1 : 0, brow: .5 * think - .4 * smile, mouth: smile > .3 ? 'open' : 'small', tilt: .04 * Math.sin(t * .6), light: [.7, -.3] });
  g.restore();
  // a thought, only after the sentence that says he is hooked
  const tk = pop(t, S[3] + 1.2, .34, 1.4) * (1 - factK); if (tk > 0) { g.save(); g.globalAlpha = Math.min(1, tk); fill(g, P.rrect(120, 250, 700, 110, 40), '#ffffff'); fill(g, P.circle(330, 392, 14), '#ffffff'); fill(g, P.circle(300, 428, 8), '#ffffff'); K.text(g, 'Yürümek suç değil ki.', 470, 305, { size: 52, weight: 800, fill: C.ink }); g.restore(); }
  // the phone
  const rise = eout(seg(t, 0, .8)), chat = smooth(seg(t, S[4] - .2, S[4] + .3));
  g.save(); g.globalAlpha = 1 - factK * .85;
  phone(g, 1380, 560 + (1 - rise) * 500, 540, 860, 0, g => {
    g.fillStyle = '#f4f1ff'; g.fillRect(0, 0, 540, 860);
    if (chat < .5) {                                                    // the feed: grey posts go by, then THE post
      for (let i = 0; i < 3; i++) { const y = 20 + i * 170 - (t * 30 % 170) * (t < S[0] ? 1 : 0); fill(g, P.rrect(24, y, 492, 150, 22), '#e7e2fb'); fill(g, P.pill(48, y + 40, 280, y + 40, 16), '#cfc6f5'); fill(g, P.pill(48, y + 84, 420, y + 84, 14), '#d9d2fa'); }
      const k = pop(t, S[0] + .2, .4, 1.5); if (k > 0) {
        g.save(); g.translate(270, 330); g.scale(Math.min(1, k), Math.min(1, k)); g.translate(-270, -330);
        fill(g, P.rrect(24, 90, 492, 600, 34), C.yellow);
        K.text(g, 'İŞ İLANI', 270, 150, { size: 34, weight: 800, fill: C.ink, ls: 4 });
        K.text(g, 'SADECE YÜRÜ,', 270, 250, { size: 62, weight: 800, fill: C.ink }); K.text(g, 'PARA KAZAN', 270, 330, { size: 62, weight: 800, fill: C.pink });
        ['Deneyim gerekmez', 'Günlük ödeme', 'Hemen yaz'].forEach((s, i) => K.tag(g, s, 270, 450 + i * 80, { size: 38, bg: [C.violet2, C.mint, C.ink][i], fg: i === 1 ? C.ink : '#ffffff', k: pop(t, S[1] + i * .7, .3) }));
        g.restore();
      }
    } else {                                                           // the chat
      K.text(g, 'Mesajlar', 270, 60, { size: 36, weight: 800, fill: C.ink });
      bubble(g, 'Merhaba, ilan için yazıyorum.', 120, true, pop(t, S[4] + .4, .3));
      bubble(g, 'Hoş geldin. Hemen başlayalım.', 230, false, pop(t, S[4] + 1.8, .3));
      bubble(g, 'Yol ve cihaz sana gelecek.', 340, false, pop(t, S[4] + 3.0, .3));
    }
  }, { glowA: .22 });
  g.restore();
  // FACT card: cream, flat, and labelled — this is what the news say, not the story
  if (factK > 0) {
    g.save(); g.globalAlpha = factK; const dy = (1 - factK) * 40;
    fill(g, P.rrect(300, 150 + dy, 1320, 780, 44), C.cream);
    K.tag(g, 'GERÇEK OLAYDA', 960, 235 + dy, { size: 44, bg: C.ink, k: 1 });
    K.text(g, 'Talimatlar, sosyal medyadaki', 960, 380 + dy, { size: 62, weight: 800, fill: C.ink }); K.text(g, 'iş ilanlarıyla iletildi.', 960, 460 + dy, { size: 62, weight: 800, fill: C.pink });
    K.text(g, 'Ödeme, kripto para uygulamalarıyla yapıldı.', 960, 570 + dy, { size: 46, weight: 700, fill: C.violet2, alpha: pop(t, S[6] + .1, .3) });
    K.text(g, 'Şüphelilerin ifadesi olarak aktarılıyor.', 960, 640 + dy, { size: 36, weight: 600, fill: '#5a4aa8', alpha: pop(t, S[6] + 3.4, .3) });
    K.text(g, 'Tutuklu yargılanacaklar. Kesinleşmiş mahkeme kararı yok.', 960, 710 + dy, { size: 36, weight: 700, fill: C.pink, alpha: pop(t, S[6] + 6.0, .3) });
    ['NTV', 'Milliyet', 'TRT Haber'].forEach((s, i) => K.tag(g, s, 700 + i * 260, 790 + dy, { size: 38, bg: [C.violet2, C.violet, C.ink][i], k: pop(t, S[6] + 8.6 + i * .3, .3) }));
    g.restore();
  }
  g.fillStyle = rgba('#04021a', 1 - OUT(t, u)); g.fillRect(0, 0, W, H);
  return { vig: .35, vigColor: '#04021a' };
}
