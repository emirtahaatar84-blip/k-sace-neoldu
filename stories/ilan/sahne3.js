// sahne3.js : the message and the parcel (fiction). Kaan on the sofa; the right half swaps: chat -> parcel -> three steps -> "no questions".
import * as K from '/engine/src/kit.js';
import { P, fill, solid, glow, rgba, mix, dark, seg, smooth, eout, pop, wob, W, H } from '/engine/src/kit.js';
import { person } from '/engine/src/figure.js';
import { C, KAAN, phone, phoneHold, OUT } from './ortak.js';
import { sofa } from './sahne1.js';

export function draw(g, t, u) {
  K.pal.ink = '#06041f'; K.pal.glow = '#ffd9a8'; const S = u.say;
  K.backdrop(g, C.wall, C.wall); K.motes(g, 9, 30, t, [0, 0, W, H], '#ffd9a8', .25, 2.5, [3, -6]); fill(g, P.rrect(-20, 830, W + 40, 300, 0), '#0c0933');
  sofa(g); glow(g, 640, 470, 260, C.cyan, .16);
  const q = smooth(seg(t, S[3], S[3] + .6));
  person(g, { x: 580, y: 452, s: 1.15, c: KAAN, head: { look: [.2, .7 - .6 * q], blink: ((t + .4) % 3.2 > 3.08) ? 1 : 0, brow: .2 + .4 * q, mouth: 'small', hair: 'short', tilt: .04, light: [.6, -.4] },
    pose: { sit: true, breath: .5 + .5 * Math.sin(t * 1.3), handL: [-24, 136], handR: [28, 126], holdR: phoneHold, footL: [-52, 300], footR: [44, 300] } });
  // right half
  const A = S[0], B = S[1], Cc = S[2], D = S[3], r = (a, b) => smooth(seg(t, a, a + .4)) * (1 - smooth(seg(t, b - .3, b)));
  g.save(); g.globalAlpha = r(A - .2, B);                                                // chat
  phone(g, 1400, 540, 500, 780, .03, g => {
    g.fillStyle = '#f4f1ff'; g.fillRect(0, 0, 500, 780); K.text(g, 'Mesajlar', 250, 60, { size: 36, weight: 800, fill: C.ink });
    const b = (s, y, mine, k) => { if (k <= 0) return; g.save(); g.globalAlpha = Math.min(1, k); g.font = `600 30px ${K.FONT}`; const w = Math.min(440, g.measureText(s).width + 44), x = mine ? 484 - w : 16; fill(g, P.rrect(x, y, w, 70, 28), mine ? C.violet : '#e6e0ff'); K.text(g, s, x + w / 2, y + 35, { size: 30, weight: 600, fill: mine ? '#fff' : C.ink }); g.restore(); };
    b('Başvurmak istiyorum.', 110, true, pop(t, A + .2, .3)); b('Tamam. Başlayabilirsin.', 210, false, pop(t, A + 1.6, .3));
  }, { glowA: .2 }); g.restore();
  K.tag(g, 'Adı bile sorulmadı', 1400, 970, { size: 40, bg: C.pink, k: pop(t, A + 2.4, .3) * r(A - .2, B) });
  g.save(); g.globalAlpha = r(B, Cc);                                                   // the parcel
  const k = pop(t, B + .2, .4, 1.5); g.translate(1330, 600); g.scale(Math.min(1, k), Math.min(1, k)); g.translate(-1330, -600);
  solid(g, P.rrect(1130, 480, 400, 280, 18), { fill: '#c98a4a', dark: [0, 14, '#8f5a2a'], lite: [-6, -6, '#e8b07a'] }); fill(g, P.rrect(1300, 480, 60, 280, 0), '#e8d9a8'); fill(g, P.rrect(1130, 560, 400, 26, 0), rgba('#8f5a2a', .5)); g.restore();
  K.tag(g, 'küçük bir kutu', 1330, 820, { size: 44, bg: C.violet2, k: pop(t, B + 1.2, .3) * r(B, Cc) });
  K.tag(g, 'uygulama bağlantısı', 1330, 900, { size: 40, bg: C.ink, k: pop(t, B + 3.4, .3) * r(B, Cc) });
  g.save(); g.globalAlpha = r(Cc, D);                                                   // three steps
  ['Kutuyu çantana koy', 'Uygulamayı aç', 'Yolda yürü'].forEach((s, i) => { const kk = pop(t, Cc + .3 + i * 1.3, .34, 1.5); if (kk <= 0) return; g.save(); g.globalAlpha *= Math.min(1, kk); fill(g, P.rrect(1010, 300 + i * 150, 740, 120, 34), '#ffffff'); fill(g, P.circle(1080, 360 + i * 150, 36), [C.violet, C.mint, C.yellow][i]); K.text(g, String(i + 1), 1080, 362 + i * 150, { size: 44, weight: 800, fill: C.ink }); K.text(g, s, 1140, 362 + i * 150, { size: 48, weight: 700, fill: C.ink, align: 'left' }); g.restore(); });
  K.tag(g, 'Ödeme: kripto para', 1380, 790, { size: 44, bg: C.pink, k: pop(t, Cc + 4.6, .3) }); g.restore();
  g.save(); g.globalAlpha = smooth(seg(t, D, D + .4)); K.text(g, 'Soru yok.', 1380, 480, { size: 120, weight: 800, fill: '#ffffff' }); K.text(g, 'Sormak, parayı kaybetmek demek olabilir.', 1380, 600, { size: 40, weight: 600, fill: '#b9aaff' }); g.restore();
  g.fillStyle = rgba('#04021a', 1 - OUT(t, u)); g.fillRect(0, 0, W, H); return { vig: .4, vigColor: '#04021a' };
}
