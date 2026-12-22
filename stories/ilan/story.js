// story.js : "Sadece Yürü" — chapters 0-2 (first ~2:45) of the 10-minute awareness film. Fiction (dark) vs fact (cream) are kept apart.
// LINES are PLACEHOLDER times (≈2.1 words/s) until the narration is recorded; then only this file changes.
import * as s0 from './sahne0.js';
import * as s1 from './sahne1.js';
import * as s2 from './sahne2.js';
export const DUR = 165, FPS = 30, NAME = 'sadece-yuru';
export const LINES = [
  ['L01', 1.0], ['L02', 4.0], ['L03', 11.5], ['L04', 16.5], ['L05', 20.5], ['L06', 27.0],
  ['L07', 46.5], ['L08', 51.0], ['L09', 59.0], ['L10', 66.5], ['L11', 74.0],
  ['L12', 92.0], ['L13', 97.5], ['L14', 103.0], ['L15', 108.0], ['L16', 116.0], ['L17', 122.0], ['L18', 131.0], ['L19', 146.0],
];
const at = id => LINES.find(l => l[0] === id)[1];
export const SHOTS = [
  { id: 'acilis', m: s0, t0: 0,  t1: 45,  say: ['L01', 'L02', 'L03', 'L04', 'L05', 'L06'], fx: 960 },
  { id: 'ev',     m: s1, t0: 45, t1: 90,  say: ['L07', 'L08', 'L09', 'L10', 'L11'], fx: 960 },
  { id: 'ilan',   m: s2, t0: 90, t1: 165, say: ['L12', 'L13', 'L14', 'L15', 'L16', 'L17', 'L18', 'L19'], fx: 960 },
];
export const CUES = [];
export function frame(g, t, ctx) {
  const s = SHOTS.find(s => t < s.t1) || SHOTS[SHOTS.length - 1];
  return s.m.draw(g, t - s.t0, { dur: s.t1 - s.t0, T: t, fps: ctx.fps, say: s.say.map(id => at(id) - s.t0) });
}
