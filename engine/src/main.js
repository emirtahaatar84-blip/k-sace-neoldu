// main.js : loads a story and exposes window.render(t) for frame-exact capture (no Remotion, no realtime clock).
// URL: /engine/index.html?story=durmuyorsun[&scale=0.5]
// A story module exports: DUR, FPS, NAME, LINES, CUES, optional setup(ctx), and frame(g, t, ctx) that paints one frame
// in 1920 x 1080 units and returns a look ({ grain, vig, vigColor }) for the finishing pass.
import { finish, W, H } from './kit.js';

const q = new URLSearchParams(location.search);
const STORY = q.get('story') || 'durmuyorsun';
const SCALE = parseFloat(q.get('scale') || '1');
const VERT = q.get('format') === 'vertical';   // 9:16: the same 1920x1080 scene, zoomed into a 607x1080 window (vector, so no quality loss)
const out = document.getElementById('out');
out.width = Math.round((VERT ? H : W) * SCALE); out.height = Math.round((VERT ? W : H) * SCALE);
const g = out.getContext('2d');

// every weight the kit writes with must be loaded before the first frame, or the first labels come out in a fallback face
await Promise.all(['500', '600', '700', '800', 'italic 700'].map(w => document.fonts.load(`${w} 40px Poppins`, 'Ağış İğne 0123')));
const base = `/stories/${STORY}/`;
const story = await import(base + 'story.js');
const ctx = { W, H, S: SCALE, fps: story.FPS || 30, base };
if (story.setup) await story.setup(ctx);

// vertical window: the scene is scaled by 1920/1080 so its full height fills the 1920-high canvas; fx is the scene x (0..1920) kept centred.
// A story may export FOCUS(t) -> x, or a shot may carry fx(t) / fx; default is the middle.
const VK = W / H, WIN = H * H / W;
const focusAt = t => { const s = (story.SHOTS || []).find(s => t < s.t1) || {}; const f = typeof s.fx === 'function' ? s.fx(t - s.t0) : (s.fx ?? (story.FOCUS ? story.FOCUS(t) : W / 2)); return Math.min(W - WIN / 2, Math.max(WIN / 2, f)); };
const xf = t => { if (!VERT) return [SCALE, 0, 0, SCALE, 0, 0]; const f = focusAt(t), k = SCALE * VK; return [k, 0, 0, k, -(f - WIN / 2) * k, 0]; };
window.render = t => {
  g.setTransform(...xf(t)); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none';
  const look = story.frame(g, t, ctx) || {};
  g.setTransform(...xf(t)); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  finish(g, look, Math.round(t * ctx.fps));
};
window.__meta = { DUR: story.DUR, FPS: story.FPS || 30, NAME: story.NAME || STORY, W: VERT ? H : W, H: VERT ? W : H, CUES: story.CUES || [], LINES: story.LINES || [],
  SHOTS: (story.SHOTS || []).map(s => ({ id: s.id, t0: s.t0, t1: s.t1 })) };
window.__ready = true;
if (!q.has('capture')) { const t0 = performance.now() - parseFloat(q.get('t') || '0') * 1000; const loop = () => { window.render(((performance.now() - t0) / 1000) % story.DUR); requestAnimationFrame(loop); }; loop(); }
