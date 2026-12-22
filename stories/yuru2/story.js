// story.js : "Sadece Yürü" v2 (engine upgrade pilot). Only the cold open is rebuilt; timings are the real ElevenLabs narration (voice from ../ilan).
import * as a from './acilis.js';
export const DUR = 40, FPS = 30, NAME = 'sadece-yuru-v2';
export const LINES = [['L01', 1.0], ['L02', 3.6], ['L03', 11.0], ['L04', 16.4], ['L05', 20.0], ['L06', 24.0]];
const at = id => LINES.find(l => l[0] === id)[1];
export const SHOTS = [{ id: 'acilis', m: a, t0: 0, t1: 40, say: ['L01', 'L02', 'L03', 'L04', 'L05', 'L06'] }];
export const CUES = [];
export function frame(g, t, ctx) { const s = SHOTS[0]; return s.m.draw(g, t - s.t0, { dur: s.t1 - s.t0, T: t, fps: ctx.fps, say: s.say.map(id => at(id) - s.t0) }); }
