// story.js : "Sadece Yürü" — chapters 0-2 (first ~2:45) of the 10-minute awareness film. Fiction (dark) vs fact (cream) are kept apart.
// LINES are the second each narration file starts (voice/satir/L01..L19.mp3, ElevenLabs, Mehmet Arpali). Scenes read them through u.say.
import * as s0 from './sahne0.js';
import * as s1 from './sahne1.js';
import * as s2 from './sahne2.js';
export const DUR = 121, FPS = 30, NAME = 'sadece-yuru';
export const LINES = [
  ['L01', 1.0], ['L02', 3.6], ['L03', 11.0], ['L04', 16.4], ['L05', 20.0], ['L06', 24.0],
  ['L07', 41.5], ['L08', 44.5], ['L09', 50.0], ['L10', 55.5], ['L11', 60.5],
  ['L12', 67.5], ['L13', 71.8], ['L14', 76.0], ['L15', 79.5], ['L16', 86.2], ['L17', 90.5], ['L18', 98.5], ['L19', 112.0],
];
const at = id => LINES.find(l => l[0] === id)[1];
export const SHOTS = [
  { id: 'acilis', m: s0, t0: 0,  t1: 40,  say: ['L01', 'L02', 'L03', 'L04', 'L05', 'L06'], fx: 960 },
  { id: 'ev',     m: s1, t0: 40, t1: 66,  say: ['L07', 'L08', 'L09', 'L10', 'L11'], fx: 960 },
  { id: 'ilan',   m: s2, t0: 66, t1: 121, say: ['L12', 'L13', 'L14', 'L15', 'L16', 'L17', 'L18', 'L19'], fx: 960 },
];
export const CUES = [];
export function frame(g, t, ctx) {
  const s = SHOTS.find(s => t < s.t1) || SHOTS[SHOTS.length - 1];
  return s.m.draw(g, t - s.t0, { dur: s.t1 - s.t0, T: t, fps: ctx.fps, say: s.say.map(id => at(id) - s.t0) });
}
