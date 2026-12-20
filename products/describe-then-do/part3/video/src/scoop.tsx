// The Matter.js bucket scoop (S0203, called back in S0204): the well's water as pellets, a bucket that lifts at most one
// block (20 pellets = 20 x 1,024 bytes = bufsize) per trip and tips it into the trough. The bucket's path and how many pellets
// each trip takes are computed (from the trip list and the case's block sizes); only the pellets' settling and pouring are physics.
// Everything is baked once per scene per tab and looked up by frame.
// @ts-ignore matter-js ships no types here
import Matter from 'matter-js';
import React, {useMemo} from 'react';
import {WG, lerp, smooth, cl01} from './world';

export const PR = 10;          // pellet radius
export const CAP = 20;         // pellets per full bucket (bufsize / 1,024)
type P = [number, number];
export type Snap = {pile: P[]; trough: P[]; fall: P[]; bucket: {x: number; y: number; tilt: number; carried: number}; ids: {pile: number[]; trough: number[]; fall: number[]}};
export type TripPlan = {start: number; tipAt?: number; dry?: boolean};
export type TripDone = {start: number; down: number; up: number; tip: number; back: number; end: number; took: number; dry: boolean};

const D = {down: 18, dwell: 3, up: 18, swing: 14, tip: 9, hold: 6, untip: 7, back: 14};
const TIP_X = 330, TIP_Y = WG.troughTop - 128, TIP_A = 112;

/** Bakes the scoop. trips run in order, each starting at max(its start, the end of the one before). spring: the well refills
    from the bottom after each scoop and never runs dry; drain: pellets poured into the trough run away down the channel. */
export const bakeScoop = (frames: number, trips: TripPlan[], o: {pellets?: number; spring?: boolean; drain?: boolean; repeatFrom?: number} = {}) => {
  const {pellets = 50, spring = false, drain = false} = o;
  (Matter.Common as any)._seed = 7;
  const E = Matter.Engine.create({positionIterations: 10, velocityIterations: 8});
  E.gravity.y = 1;
  const st = {isStatic: true, friction: 0.4};
  const {RI, D: DEP, troughX0, troughX1, troughTop, troughWall} = WG;
  Matter.Composite.add(E.world, [
    Matter.Bodies.rectangle(-RI - 30, 100, 60, 700, st), Matter.Bodies.rectangle(RI + 30, 100, 60, 700, st), Matter.Bodies.rectangle(0, DEP + 30, 400, 60, st),
    Matter.Bodies.rectangle(troughX0 + troughWall / 2, troughTop / 2, troughWall, -troughTop, st), Matter.Bodies.rectangle(troughX1 - troughWall / 2, troughTop / 2, troughWall, -troughTop, st),
    Matter.Bodies.rectangle((troughX0 + troughX1) / 2, -troughWall / 2 + 30, troughX1 - troughX0, 60, st),
  ]);
  const mk = (x: number, y: number) => Matter.Bodies.circle(x, y, PR, {friction: 0.05, frictionStatic: 0.2, restitution: 0.15, density: 0.002, slop: 0.02});
  let pile: any[] = [], trough: any[] = [], fall: any[] = [];
  for (let i = 0; i < pellets; i++) { const b = mk(-100 + (i % 10) * 22 + (Math.floor(i / 10) % 2) * 9, DEP - 20 - Math.floor(i / 10) * 24); pile.push(b); }
  Matter.Composite.add(E.world, pile);
  for (let k = 0; k < 90; k++) for (let j = 0; j < 4; j++) Matter.Engine.update(E, 1000 / 30 / 4); // settle first
  const done: TripDone[] = [];
  // plan each trip's frames as we reach it
  let ti = 0, cur: TripDone | null = null, carried = 0, dipY = 0;
  const out: Snap[] = [];
  const drainAt = new Map<number, number>();
  for (let f = 0; f < frames; f++) {
    if (!cur && ti < trips.length && f >= Math.max(trips[ti].start, done.length ? done[done.length - 1].end : 0)) {
      const t = trips[ti];
      const s0 = f, down = s0 + D.down + D.dwell, up = down + D.up;
      const tip = t.dry ? up : Math.max(up, t.tipAt ?? up);
      const back = t.dry ? up : tip + D.swing + D.tip + D.hold + D.untip;
      const end = t.dry ? up : back + D.back;
      cur = {start: s0, down, up, tip, back, end, took: 0, dry: !!t.dry};
      const top = pile.length ? Math.min(...pile.map(b => b.position.y)) - PR : DEP;
      dipY = Math.min(top - WG.bh + 26, DEP - WG.bh - 2);
    }
    // the bucket
    let bx = 0, by = WG.hangY, tilt = 0;
    if (cur) {
      const c = cur;
      if (f < c.start + D.down) by = lerp(WG.hangY, dipY, smooth((f - c.start) / D.down));
      else if (f < c.down) by = dipY;
      else if (f < c.up) by = lerp(dipY, WG.hangY, smooth((f - c.down) / D.up));
      else if (f < c.tip) by = WG.hangY;
      else if (f < c.tip + D.swing) { const e = smooth((f - c.tip) / D.swing); bx = lerp(0, TIP_X, e); by = lerp(WG.hangY, TIP_Y, e) - 40 * Math.sin(Math.PI * e); }
      else if (f < c.back) { bx = TIP_X; by = TIP_Y; const k = f - c.tip - D.swing; tilt = k < D.tip ? TIP_A * smooth(k / D.tip) : k < D.tip + D.hold ? TIP_A : TIP_A * (1 - smooth((k - D.tip - D.hold) / D.untip)); }
      else if (f < c.end) { const e = smooth((f - c.back) / D.back); bx = lerp(TIP_X, 0, e); by = lerp(TIP_Y, WG.hangY, e) - 30 * Math.sin(Math.PI * e); }
      // scoop: at the bottom, take at most CAP pellets (the top of the pile)
      if (f === c.start + D.down) {
        pile.sort((a, b) => a.position.y - b.position.y);
        const take = c.dry ? 0 : Math.min(CAP, pile.length);
        const gone = pile.slice(0, take); pile = pile.slice(take);
        gone.forEach(b => Matter.Composite.remove(E.world, b));
        carried = take; c.took = take;
        if (spring && take) {
          // the spring pushes the same amount back in from the bottom
          for (let i = 0; i < take; i++) { const b = mk(-90 + (i % 9) * 22, DEP - 12 - Math.floor(i / 9) * 6); Matter.Body.setVelocity(b, {x: (i % 3 - 1) * 0.6, y: -2.5 - (i % 4) * 0.4}); pile.push(b); Matter.Composite.add(E.world, b); }
        }
      }
      // pour: half way through the tip, the carried pellets leave the mouth
      if (!c.dry && f === c.tip + D.swing + Math.round(D.tip * 0.55) && carried) {
        const a = (TIP_A * 0.55) * Math.PI / 180;
        for (let i = 0; i < carried; i++) {
          const sx = -36 + (i % 5) * 18, sy = 8 + Math.floor(i / 5) * 12;
          const ly = sy - WG.bh / 2;
          const x = bx + sx * Math.cos(a) - ly * Math.sin(a), y = by + WG.bh / 2 + sx * Math.sin(a) + ly * Math.cos(a);
          const b = mk(Math.max(WG.troughX0 + 30, Math.min(WG.troughX1 - 30, x + 30)), y);
          Matter.Body.setVelocity(b, {x: 1.2 + (i % 3) * 0.5, y: 1.5});
          fall.push(b); Matter.Composite.add(E.world, b);
          if (drain) drainAt.set(b.id, f + 40 + (i % 5) * 4);
        }
        carried = 0;
      }
      if (f >= c.end - 1) { done.push(c); cur = null; ti++; if (o.repeatFrom !== undefined && ti >= trips.length) { trips = [...trips, {start: f + 1}]; } }
    }
    // pellets that have landed join the trough
    fall = fall.filter(b => { if (b.position.y > WG.troughTop + 10 && Math.abs(b.velocity.y) < 0.6) { trough.push(b); return false; } return true; });
    if (drain) { trough = trough.filter(b => { const t = drainAt.get(b.id); if (t !== undefined && f >= t) { Matter.Composite.remove(E.world, b); return false; } return true; }); }
    out.push({pile: pile.map(b => [b.position.x, b.position.y]), trough: trough.map(b => [b.position.x, b.position.y]), fall: fall.map(b => [b.position.x, b.position.y]),
      bucket: {x: bx, y: by, tilt, carried}, ids: {pile: pile.map(b => b.id), trough: trough.map(b => b.id), fall: fall.map(b => b.id)}});
    for (let j = 0; j < 4; j++) Matter.Engine.update(E, 1000 / 30 / 4);
  }
  Matter.Engine.clear(E);
  return {out, done};
};

/** Bakes once per scene per tab (keyed by the trip list) and returns the snapshot for a frame. */
export const useScoop = (frames: number, trips: TripPlan[], o: Parameters<typeof bakeScoop>[2] = {}) => {
  const key = JSON.stringify([frames, trips, o]);
  return useMemo(() => bakeScoop(frames, trips, o), [key]);
};
export const snapAt = <T,>(arr: T[], f: number) => arr[Math.max(0, Math.min(arr.length - 1, Math.floor(f)))];
export {cl01};
