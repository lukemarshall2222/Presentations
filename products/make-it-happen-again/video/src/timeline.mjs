// Lays scenes and chapter bumpers out on one timeline. Shared by the video and the tools.
import { SCENES, CHAPTERS } from './script.mjs';
export const FPS = 30;
export const LEAD = 0.2;      // seconds of picture before the voice starts in a scene
export const TAIL = 0.45;     // seconds held after the voice ends (about 0.6 s between scenes with LEAD)
export const END_HOLD = 1.5;  // extra hold on the last scene (the final title)
export const BUMPER = 42;     // frames for a chapter bumper card
export const ANTICIPATE = 2;  // frames an animation starts before its word

export function sceneFrames(t, last = false, hold = 0) {
  // hold: extra seconds (at most 0.5) for a scene that closes on a reveal
  return Math.round((LEAD + t.duration + TAIL + hold + (last ? END_HOLD : 0)) * FPS);
}
export function cueFrames(t) {
  const o = {};
  for (const k in t.cues) o[k] = Math.max(0, Math.round((t.cues[k] + LEAD) * FPS) - ANTICIPATE);
  return o;
}
export function buildTimeline(timing) {
  const items = []; let f = 0; const chStart = [];
  SCENES.forEach((s, i) => {
    const newCh = i === 0 || SCENES[i - 1].ch !== s.ch;
    if (newCh) {
      chStart[s.ch] = f;
      if (s.ch > 0) { items.push({ type: 'bumper', ch: s.ch, from: f, dur: BUMPER }); f += BUMPER; }
    }
    const dur = sceneFrames(timing[s.id], i === SCENES.length - 1, s.hold || 0);
    items.push({ type: 'scene', id: s.id, ch: s.ch, from: f, dur });
    f += dur;
  });
  const chapters = CHAPTERS.map((name, c) => ({ name, from: chStart[c], to: c + 1 < CHAPTERS.length ? chStart[c + 1] : f }));
  return { items, total: f, chapters };
}
