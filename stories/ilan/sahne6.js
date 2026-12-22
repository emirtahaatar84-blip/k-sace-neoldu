// sahne6.js : "what does walking collect?" Light, flat. A generic, method-free explanation of a Wi-Fi map, then the 2018 case as a fact card.
import * as K from '/engine/src/kit.js';
import { P, fill, stroke, rgba, seg, smooth, eout, pop, wob, hash, W, H } from '/engine/src/kit.js';
import { C, tones, OUT, factCard, chips } from './ortak.js';

export function draw(g, t, u) {
  K.pal.ink = C.ink; K.pal.glow = '#fffbea'; const S = u.say;
  K.backdrop(g, C.cream, C.cream); tones(g, t, 11);
  // A: a street map filling with dots (one dot = one network the walker passed)
  const a = smooth(seg(t, S[0], S[0] + .5)) * (1 - smooth(seg(t, S[1] - .4, S[1])));
  if (a > 0) { g.save(); g.globalAlpha = a; K.tag(g, 'Kablosuz ağ haritası', 960, 130, { size: 52, bg: C.pink, k: 1 });
    fill(g, P.rrect(360, 220, 1200, 700, 36), '#ffffff'); for (let k = 0; k < 7; k++) { fill(g, P.rrect(400 + k * 170, 240, 30, 660, 0), '#e7e2fb'); if (k < 4) fill(g, P.rrect(380, 300 + k * 170, 1160, 30, 0), '#e7e2fb'); }
    const n = Math.floor(80 * smooth(seg(t, S[0] + 3.2, S[0] + 7.0))); for (let i = 0; i < n; i++) { const x = 420 + hash(i, 1) * 1100, y = 260 + hash(i, 2) * 640, r = 10 + 8 * hash(i, 3); fill(g, P.circle(x, y, r), rgba([C.violet, C.mint, C.pink, C.yellow][i % 4], .85)); }
    K.text(g, 'Her nokta: yürürken görülen bir kablosuz ağ', 960, 975, { size: 40, weight: 700, fill: C.ink }); g.restore(); }
  // B: a building and signals leaving it
  const b = smooth(seg(t, S[1], S[1] + .5)) * (1 - smooth(seg(t, S[2] - .4, S[2])));
  if (b > 0) { g.save(); g.globalAlpha = b; K.tag(g, 'Görünmez sinyal', 960, 130, { size: 52, bg: C.violet2, k: 1 });
    fill(g, P.rrect(760, 360, 400, 520, 14), C.ink); for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) fill(g, P.rrect(800 + c * 120, 400 + r * 92, 70, 56, 8), rgba(C.yellow, .8));
    for (let i = 0; i < 4; i++) for (const sd of [-1, 1]) { const ph = ((t * .5 + i * .25) % 1), r = 120 + ph * 520; g.save(); g.globalAlpha *= (1 - ph) * .8; g.strokeStyle = C.pink; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.arc(960, 620, r, sd < 0 ? Math.PI * .72 : -Math.PI * .28, sd < 0 ? Math.PI * 1.28 : Math.PI * .28); g.stroke(); g.restore(); }
    K.text(g, 'Duvarlar sinyali tamamen durdurmaz', 960, 960, { size: 46, weight: 800, fill: C.ink }); g.restore(); }
  // C: why it matters (as the news put it)
  const c = smooth(seg(t, S[2], S[2] + .5)) * (1 - smooth(seg(t, S[3] - .4, S[3])));
  if (c > 0) { g.save(); g.globalAlpha = c; K.tag(g, 'GERÇEK OLAYDA', 960, 190, { size: 46, bg: C.ink, k: 1 }); K.text(g, 'Haberlere göre amaç:', 960, 400, { size: 70, weight: 700, fill: C.violet2 }); K.text(g, 'kritik kurumların ağlarına', 960, 520, { size: 84, weight: 800, fill: C.ink }); K.text(g, 'sızma hazırlığı', 960, 630, { size: 84, weight: 800, fill: C.pink });
    K.text(g, 'MİT, bu istihbarat üzerine harekete geçti.', 960, 780, { size: 44, weight: 600, fill: '#5a4aa8' }); g.restore(); chips(g, ['NTV', 'Milliyet', 'TRT Haber'], 700, 920, 260, t, S[2] + 3.5); }
  // D: 2018, The Hague
  const d = smooth(seg(t, S[3], S[3] + .5)); if (d > 0) { const dy = factCard(g, d, { y: 140, h: 800, label: 'DÜNYADAN BİR ÖRNEK · 2018' });
    g.save(); g.globalAlpha = d; K.text(g, 'Lahey, Hollanda', 960, 340 + dy, { size: 80, weight: 800, fill: C.ink });
    K.text(g, 'Hollanda hükümeti: bir örgütün yakınında park edilmiş', 960, 480 + dy, { size: 46, weight: 700, fill: C.violet2, alpha: pop(t, S[3] + 1.0, .3) }); K.text(g, 'bir araçtaki ekipmanla kablosuz ağa', 960, 545 + dy, { size: 46, weight: 700, fill: C.violet2, alpha: pop(t, S[3] + 1.0, .3) }); K.text(g, 'girilmeye çalışıldı.', 960, 610 + dy, { size: 46, weight: 700, fill: C.violet2, alpha: pop(t, S[3] + 1.0, .3) });
    K.tag(g, 'Rusya iddiayı reddetti', 960, 740 + dy, { size: 48, bg: C.pink, k: pop(t, S[3] + 11, .3) }); g.restore(); g.save(); g.globalAlpha = d; chips(g, ['DutchNews', 'Irish Times'], 780, 850, 360, t, S[3] + 12, dy); g.restore(); }
  g.fillStyle = rgba(C.cream, 1 - OUT(t, u)); g.fillRect(0, 0, W, H); return { vig: 0 };
}
