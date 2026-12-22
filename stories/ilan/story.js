// story.js : "Sadece Yürü" — chapters 0-2 (first ~2:45) of the 10-minute awareness film. Fiction (dark) vs fact (cream) are kept apart.
// LINES are the second each narration file starts (voice/satir/L01..L19.mp3, ElevenLabs, Mehmet Arpali). Scenes read them through u.say.
import * as s0 from './sahne0.js';
import * as s1 from './sahne1.js';
import * as s2 from './sahne2.js';
import * as s3 from './sahne3.js';
import * as s4 from './sahne4.js';
import * as s5 from './sahne5.js';
import * as s6 from './sahne6.js';
import * as s7 from './sahne7.js';
import * as s8 from './sahne8.js';
import * as s9 from './sahne9.js';
export const DUR = 364, FPS = 30, NAME = 'sadece-yuru';
export const LINES = [
  ['L01', 1.0], ['L02', 3.6], ['L03', 11.0], ['L04', 16.4], ['L05', 20.0], ['L06', 24.0],
  ['L07', 41.5], ['L08', 44.5], ['L09', 50.0], ['L10', 55.5], ['L11', 60.5],
  ['L12', 67.5], ['L13', 71.8], ['L14', 76.0], ['L15', 79.5], ['L16', 86.2], ['L17', 90.5], ['L18', 98.5], ['L19', 112.0],
  ['L20', 122.0], ['L21', 126.5], ['L22', 132.9], ['L23', 139.4], ['L24', 147.4], ['L25', 154.4], ['L26', 165.9], ['L27', 173.7], ['L28', 177.3], ['L29', 185.7], ['L30', 201.6], ['L31', 210.8], ['L32', 219.5], ['L33', 229.9], ['L34', 237.6], ['L35', 255.1], ['L36', 266.2], ['L37', 276.2], ['L38', 284.3], ['L39', 299.6], ['L40', 303.9], ['L41', 320.3], ['L42', 324.7], ['L43', 329.0], ['L44', 334.5], ['L45', 338.4], ['L46', 341.9], ['L47', 346.0], ['L48', 351.0],
];
const at = id => LINES.find(l => l[0] === id)[1];
export const SHOTS = [
  { id: 'acilis', m: s0, t0: 0,  t1: 40,  say: ['L01', 'L02', 'L03', 'L04', 'L05', 'L06'], fx: 960 },
  { id: 'ev',     m: s1, t0: 40, t1: 66,  say: ['L07', 'L08', 'L09', 'L10', 'L11'], fx: 960 },
  { id: 'ilan',   m: s2, t0: 66, t1: 121, say: ['L12', 'L13', 'L14', 'L15', 'L16', 'L17', 'L18', 'L19'], fx: 960 },
  { id: 'sahne3', m: s3, t0: 121.0, t1: 146.4, say: ['L20', 'L21', 'L22', 'L23'], fx: 960 },
  { id: 'sahne4', m: s4, t0: 146.4, t1: 172.7, say: ['L24', 'L25', 'L26'], fx: 960 },
  { id: 'sahne5', m: s5, t0: 172.7, t1: 209.8, say: ['L27', 'L28', 'L29', 'L30'], fx: 960 },
  { id: 'sahne6', m: s6, t0: 209.8, t1: 254.1, say: ['L31', 'L32', 'L33', 'L34'], fx: 960 },
  { id: 'sahne7', m: s7, t0: 254.1, t1: 298.6, say: ['L35', 'L36', 'L37', 'L38'], fx: 960 },
  { id: 'sahne8', m: s8, t0: 298.6, t1: 319.3, say: ['L39', 'L40'], fx: 960 },
  { id: 'sahne9', m: s9, t0: 319.3, t1: 363.5, say: ['L41', 'L42', 'L43', 'L44', 'L45', 'L46', 'L47', 'L48'], fx: 960 },
];
export const CUES = [];
export function frame(g, t, ctx) {
  const s = SHOTS.find(s => t < s.t1) || SHOTS[SHOTS.length - 1];
  return s.m.draw(g, t - s.t0, { dur: s.t1 - s.t0, T: t, fps: ctx.fps, say: s.say.map(id => at(id) - s.t0) });
}
