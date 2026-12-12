// story.js : "Kalbin Hiç Durmuyor", a 60-second trial film. No narration: on-screen words only (no voice recorded yet).
import * as S from './sahneler.js';
export const DUR = 60, FPS = 30, NAME = 'kalp';
export const LINES = [];     // no voice lines yet; when the voice is recorded, put [id, second] here (see SKILL.md)
export const CUES = [];
export const SHOTS = [
  { id: 'hook',   m: { draw: S.hook },   t0: 0,  t1: 10, say: [], fx: 960 },
  { id: 'gun',    m: { draw: S.gun },    t0: 10, t1: 20, say: [], fx: 960 },
  { id: 'kan',    m: { draw: S.kan },    t0: 20, t1: 30, say: [], fx: 1060 },
  { id: 'omur',   m: { draw: S.omur },   t0: 30, t1: 43, say: [], fx: 960 },
  { id: 'sinyal', m: { draw: S.sinyal }, t0: 43, t1: 52, say: [], fx: 960 },
  { id: 'baslik', m: { draw: S.baslik }, t0: 52, t1: 60, say: [], fx: 960 },
];
export function frame(g, t, ctx) {
  const s = SHOTS.find(s => t < s.t1) || SHOTS[SHOTS.length - 1];
  return s.m.draw(g, t - s.t0, { dur: s.t1 - s.t0, T: t, fps: ctx.fps, say: [] });
}
