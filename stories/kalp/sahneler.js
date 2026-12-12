// sahneler.js : six scenes, each a function draw(g, t, u). t = the shot's own clock, u.dur = its length.
// Numbers: 70 beats/min x 1.440 min = 100.800 a day; 5 L/min x 1.440 = 7.200 L a day; x 365 x 80 years = 2,94 milyar. (see SCRIPT.md)
import * as K from '/engine/src/kit.js';
import { P, fill, stroke, glow, rays, rgba, mix, seg, smooth, eout, ein, pop, wob, hash, lerp, clamp, W, H } from '/engine/src/kit.js';
import { C, BPM, beat, drawHeart, heart, mono, tones, say } from './ortak.js';

const dur = u => u.dur, OUT = (t, u) => 1 - seg(t, u.dur - .3, u.dur);   // every scene fades its words a moment before the cut

// ---- 1. hook (dark): the heart, alone
export function hook(g, t, u) {
  K.pal.ink = '#06041f'; K.pal.glow = '#ffd1dc';
  K.backdrop(g, C.night, C.night);
  const b = beat(t), cx = W / 2, cy = 470;
  for (let i = 0; i < 3; i++) {                                           // a ring leaves the heart on every beat
    const ph = (((t * BPM / 60) - i * .33) % 1 + 1) % 1; if (ph > .8) continue;
    K.glow(g, cx, cy, 250 + ph * 520, C.pink, .22 * (1 - ph / .8) * (1 - i * .25));
  }
  rays(g, cx, cy, 160, 900, 12, C.pink, .05 + .05 * b, t * .04);
  glow(g, cx, cy, 380, C.pink, .30 + .22 * b);
  K.motes(g, 4, 46, t, [0, 0, W, H], '#ffb3c7', .45, 3.2, [4, -12]);
  const k = pop(t, 0, .6, 1.4), s = 1 + .1 * b;
  g.save(); g.translate(cx, cy); g.scale(s * k, s * k); g.translate(-cx, -cy); drawHeart(g, cx, cy, 330); g.restore();
  say(g, 'Kalbin şu an atıyor.', cx, 860, t, .7, 2.3);
  say(g, 'Sen bunu izlerken de.', cx, 860, t, 2.3, 4.0);
  say(g, 'Hiç sormadan, hiç izin istemeden.', cx, 860, t, 4.0, u.dur + 1, { fill: C.cyan, size: 58 });
  return { vig: .3, vigColor: '#04021a' };
}

// ---- 2. a day: 100.000 beats (light card)
export function gun(g, t, u) {
  K.pal.ink = C.ink; K.pal.glow = '#fffbea';
  K.backdrop(g, C.cream, C.cream); tones(g, t, 3);
  K.tag(g, 'Tek bir günde', 960, 150, { size: 46, bg: C.pink, k: pop(t, .1) });
  const v = Math.round(100800 * eout(seg(t, .5, 3.3)) / 100) * 100;                    // runs up, lands on 100.800
  const w = mono(g, K.num(v), 0, 0, { size: 250, draw: false });
  g.save(); g.translate(0, 0); mono(g, K.num(v), 960 - w / 2, 470, { size: 250, fill: C.ink }); g.restore();
  K.text(g, 'kalp atışı', 960, 575, { size: 80, weight: 800, fill: C.violet2, alpha: pop(t, 2.6) });
  // twelve little hearts: each one a "two hours" of the day, beating together
  for (let i = 0; i < 12; i++) {
    const k = pop(t, 3.4 + i * .08, .3), b = beat(t, BPM, 0); if (k <= 0) continue;
    const x = 960 + (i - 5.5) * 112; g.save(); g.translate(x, 735); g.scale(k * (1 + .12 * b), k * (1 + .12 * b)); g.translate(-x, -735); drawHeart(g, x, 735, 78); g.restore();
  }
  const chips = ['70 atış / dakika', '× 60 dakika', '× 24 saat'];
  chips.forEach((c, i) => K.tag(g, c, 960 + (i - 1) * 440, 905, { size: 38, bg: [C.violet, C.violet2, C.ink][i], k: pop(t, 1.3 + i * .45, .3) }));
  return { vig: 0 };
}

// ---- 3. blood: 7.200 litres (dark)
export function kan(g, t, u) {
  K.pal.ink = '#06041f'; K.pal.glow = '#ffd1dc';
  K.backdrop(g, C.night, C.night); glow(g, 560, 560, 520, C.red, .16);
  K.motes(g, 8, 36, t, [0, 0, W, H], '#ffb3c7', .35, 3, [3, -9]);
  // a tank that fills while the number climbs
  const fillK = eout(seg(t, 1.2, 5.2)), x0 = 330, x1 = 770, y0 = 240, y1 = 880, lvl = y1 - (y1 - y0) * fillK;
  const tank = P.rrect(x0, y0, x1 - x0, y1 - y0, 46);
  fill(g, tank, rgba('#ffffff', .09));
  K.clipTo(g, tank, g => {
    g.beginPath(); g.moveTo(x0 - 10, y1 + 10); for (let x = x0 - 10; x <= x1 + 10; x += 12) g.lineTo(x, lvl + 10 * Math.sin(x * .02 + t * 3));
    g.lineTo(x1 + 10, y1 + 10); g.closePath(); g.fillStyle = C.red; g.fill();
    g.beginPath(); g.moveTo(x0 - 10, y1 + 10); for (let x = x0 - 10; x <= x1 + 10; x += 12) g.lineTo(x, lvl + 18 + 8 * Math.sin(x * .026 - t * 2.2));
    g.lineTo(x1 + 10, y1 + 10); g.closePath(); g.fillStyle = rgba('#a3123a', .65); g.fill();
  });
  K.tag(g, 'Günde', 1180, 290, { size: 46, bg: C.pink, k: pop(t, .2) });
  const v = Math.round(7200 * eout(seg(t, 1.2, 5.2)) / 10) * 10, s = K.num(v);
  const w = mono(g, '7.200', 0, 0, { size: 230, draw: false });
  mono(g, s, 1180 - w / 2 + w, 520, { size: 230, fill: '#ffffff', align: 'right' });
  K.text(g, 'litre kan', 1180, 640, { size: 84, weight: 800, fill: C.cyan, alpha: pop(t, 4.3) });
  K.text(g, 'pompalar.', 1180, 740, { size: 64, weight: 700, fill: '#ffd1dc', alpha: pop(t, 5.1) });
  K.tag(g, '5 litre / dakika × 1.440 dakika', 1180, 880, { size: 34, bg: C.violet2, k: pop(t, 6.4, .3) });
  return { vig: .35, vigColor: '#04021a' };
}

// ---- 4. a life: 2,9 billion (light counter running through 80 years)
export function omur(g, t, u) {
  K.pal.ink = C.ink; K.pal.glow = '#fffbea';
  K.backdrop(g, C.cream, C.cream); tones(g, t, 7);
  const run = eout(seg(t, .5, 6.0)), total = 2943360000, v = Math.floor(total * run);
  K.tag(g, 'Bir ömür boyu', 960, 140, { size: 46, bg: C.pink, k: pop(t, .1) });
  const s = K.num(v), w = mono(g, K.num(total), 0, 0, { size: 150, draw: false });
  mono(g, s, 960 + w / 2, 400, { size: 150, align: 'right' });
  K.text(g, 'atış', 960, 520, { size: 70, weight: 800, fill: C.violet2, alpha: pop(t, .8) });
  // the years: a track from 0 to 80, a heart rides it
  const X0 = 260, X1 = 1660, Y = 700, age = 80 * run;
  fill(g, P.pill(X0, Y, X1, Y, 26), rgba(C.violet, .22)); fill(g, P.pill(X0, Y, X0 + (X1 - X0) * run, Y, 26), C.violet);
  for (const a of [0, 20, 40, 60, 80]) { const x = X0 + (X1 - X0) * a / 80; fill(g, P.circle(x, Y, 11), C.cream); K.text(g, String(a), x, Y + 66, { size: 40, weight: 700, fill: C.ink }); }
  const hx = X0 + (X1 - X0) * run, b = beat(t); g.save(); g.translate(hx, Y - 84); g.scale(1 + .14 * b, 1 + .14 * b); g.translate(-hx, -(Y - 84)); drawHeart(g, hx, Y - 84, 100); g.restore();
  K.text(g, `${Math.floor(age)} yaş`, 960, 850, { size: 56, weight: 800, fill: C.ink, alpha: pop(t, 1) });
  K.tag(g, '≈ 2,9 milyar', 960, 975, { size: 52, bg: C.ink, k: pop(t, 5.9, .34) });
  return { vig: 0 };
}

// ---- 5. never rests (dark): the ECG
const ecg = x => {                                                 // one P-QRS-T cycle, x in 0..1 -> -1..1
  const g = (c, w, a) => a * Math.exp(-Math.pow((x - c) / w, 2));
  return g(.18, .035, .16) - g(.34, .012, .22) + g(.37, .014, 1) - g(.40, .014, .38) + g(.62, .06, .26);
};
export function sinyal(g, t, u) {
  K.pal.ink = '#06041f'; K.pal.glow = '#c8fff0';
  K.backdrop(g, C.night, C.night); glow(g, 960, 520, 900, C.mint, .07);
  const sp = 520, cyc = 60 / BPM * sp, Y = 470, head = (t * sp) % (W + 200) - 100;     // the sweep that never stops
  const pts = []; for (let x = -40; x <= W + 40; x += 4) { const d = ((head - x) % (W + 200) + (W + 200)) % (W + 200), a = d / 900; pts.push([x, Y - 230 * ecg((((x + t * 0) % cyc) + cyc) % cyc / cyc), 1 - clamp(d / 900)]); }
  for (let i = 1; i < pts.length; i++) { const p = pts[i], q = pts[i - 1], al = Math.max(0, p[2]); if (al <= 0 || Math.abs(p[0] - head) > 900 && p[0] > head) continue;
    if (p[0] > head) continue; g.strokeStyle = rgba(C.mint, .15 + .85 * al); g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(p[0], p[1]); g.stroke(); }
  const hy = Y - 230 * ecg((((head) % cyc) + cyc) % cyc / cyc); glow(g, head, hy, 90, C.mint, .8); fill(g, P.circle(head, hy, 11), '#ffffff');
  say(g, 'Uyurken de çalışır.', 960, 820, t, .5, 2.4);
  say(g, 'Mola yok. Tatil yok.', 960, 820, t, 2.4, u.dur + 1, { fill: C.cyan });
  return { vig: .3, vigColor: '#04021a' };
}

// ---- 6. title (dark)
export function baslik(g, t, u) {
  K.pal.ink = '#06041f'; K.pal.glow = '#ffd1dc';
  K.backdrop(g, '#07062a', [.55, C.night2], '#4c3ad0'); const b = beat(t);
  rays(g, 960, 330, 140, 900, 14, C.violet, .09, t * .05); glow(g, 960, 330, 520, C.pink, .30 + .2 * b);
  K.motes(g, 5, 50, t, [0, 0, W, H], '#ffd1dc', .4, 3, [5, -14]);
  const k = pop(t, 0, .5, 1.7), s = k * (1 + .08 * b); g.save(); g.translate(960, 330); g.scale(s, s); g.translate(-960, -330); drawHeart(g, 960, 330, 300); g.restore();
  const line = (str, y, size, col, shade, t0) => { const ch = [...str]; g.save(); g.font = `800 ${size}px ${K.FONT}`; const ws = ch.map(c => g.measureText(c).width), tot = ws.reduce((a, c) => a + c, 0) + 10 * (ch.length - 1); let x = 960 - tot / 2; g.textAlign = 'center'; g.textBaseline = 'middle';
    ch.forEach((c, i) => { const ti = t0 + i * .045, kk = pop(t, ti, .34, 1.9), hx = x + ws[i] / 2; x += ws[i] + 10; if (kk <= 0) return; const dy = (1 - Math.min(1, kk)) * -90, by = 3 * Math.sin(t * 2.4 + i * .7) * smooth(seg(t, ti + .4, ti + .8));
      g.globalAlpha = Math.min(1, kk * 2); g.fillStyle = shade; g.fillText(c, hx, y + dy + by + size * .055); g.fillStyle = col; g.fillText(c, hx, y + dy + by); }); g.restore(); };
  line(K.trUp('kalbin'), 640, 100, C.cyan, '#2f6bff', .5);
  line(K.trUp('hiç durmuyor'), 790, 150, C.cream, C.pink, .9);
  return { vig: .4, vigColor: '#04021a' };
}
