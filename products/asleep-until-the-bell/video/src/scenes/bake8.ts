// Matter.js bakes for S0802 (the hourglass) and S0803 (the gate). Pure: no React, so a plain node script can run them too.
import Matter from 'matter-js';

const {Engine, Bodies, Body, Composite} = Matter;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (t: number) => t * t * (3 - 2 * t);

// ---------------------------------------------------------------- the hourglass
export const HG_R = 4.5;
const HG_N = 110, NECK = 15, HG_G = 0.09;
export const PROFILE: [number, number][] = [[-100, -170], [-100, -120], [-NECK, -10], [-NECK, 10], [-100, 120], [-100, 170]];
export type HG = {S: {x: number; y: number}[][]; th: number[]; alarms: number[]; flips: number[]; el: number[]};
const HG_CACHE = new Map<string, HG>();
/** Grains in an hourglass, simulated in the glass's own frame: gravity turns as the glass turns.
 *  side: the frame the glass is laid on its side (no flips then). Otherwise an alarm rings when wake/timeout of the top
 *  has run through, and the glass is turned over `lag` frames later. */
export const bakeHourglass = (frames: number, start: number, side: number | null, wake: number, timeout: number, lag = 18): HG => {
  const key = `${frames}-${start}-${side}-${wake}-${timeout}`;
  if (HG_CACHE.has(key)) return HG_CACHE.get(key)!;
  (Matter.Common as any)._seed = 0; (Matter.Common as any)._nextId = 0;   // ids order the collision pairs: reset them so a bake never depends on what ran before
  const e = Engine.create({positionIterations: 8, velocityIterations: 6});
  const seg = (x1: number, y1: number, x2: number, y2: number, t = 6) => Bodies.rectangle((x1 + x2) / 2, (y1 + y2) / 2, Math.hypot(x2 - x1, y2 - y1) + t, t, {isStatic: true, angle: Math.atan2(y2 - y1, x2 - x1), friction: 0});
  const W: Matter.Body[] = [];
  for (const s of [-1, 1]) for (let i = 0; i < PROFILE.length - 1; i++) W.push(seg(s * PROFILE[i][0], PROFILE[i][1], s * PROFILE[i + 1][0], PROFILE[i + 1][1]));
  W.push(seg(-100, -170, 100, -170), seg(-100, 170, 100, 170));
  const stop = Bodies.rectangle(0, -14, 60, 8, {isStatic: true});
  const hw = (y: number) => y < -120 ? 100 : NECK + (100 - NECK) * (-10 - y) / 110;
  const G: Matter.Body[] = [];
  for (let row = 0; G.length < HG_N && row < 40; row++) { const y = -160 + row * 10, w = hw(y) - 9; for (let x = -w + (row % 2) * 5; x <= w && G.length < HG_N; x += 10.5) G.push(Bodies.circle(x, y, HG_R, {friction: 0, frictionStatic: 0, restitution: 0, frictionAir: 0.02, density: 0.002})); }
  Composite.add(e.world, [...W, stop, ...G]);
  const out: HG = {S: [], th: [], alarms: [], flips: [], el: []};
  let th = 0, flipFrom = -1, th0 = 0, ref = G.length, armed = false, el = 0;
  const upperCount = () => G.filter(g => g.position.y * Math.cos(th) < 0).length;
  for (let k = 0; k < frames; k++) {
    if (k === start) { Composite.remove(e.world, stop); armed = true; }
    if (side !== null) th = k < side ? 0 : (Math.PI / 2) * smooth(clamp01((k - side) / 20));
    else if (flipFrom >= 0 && k >= flipFrom) {
      th = th0 + Math.PI * smooth(clamp01((k - flipFrom) / 24));
      if (k - flipFrom >= 24) { flipFrom = -1; th0 = th; ref = upperCount(); armed = true; el = 0; }
    }
    // elapsed time on the watchdog's clock: how much of what was on top has run through
    if (armed && flipFrom < 0 && (side === null || k < side)) el = timeout * (1 - upperCount() / ref);
    if (side === null && armed && flipFrom < 0 && el >= wake) { out.alarms.push(k); flipFrom = k + lag; out.flips.push(flipFrom); armed = false; }
    out.el.push(k < start ? 0 : el);
    e.gravity.x = HG_G * Math.sin(th); e.gravity.y = HG_G * Math.cos(th);
    out.S.push(G.map(g => ({x: g.position.x, y: g.position.y}))); out.th.push(th);
    for (let j = 0; j < 4; j++) Engine.update(e, 1000 / 30 / 4);
  }
  HG_CACHE.set(key, out);
  return out;
};

// ---------------------------------------------------------------- the gate
export const R8 = 30, GATE = 1090, P0: [number, number] = [120, 470], P1: [number, number] = [1400, 806];
export const railY = (x: number) => P0[1] + (P1[1] - P0[1]) * (x - P0[0]) / (P1[0] - P0[0]);
export type GateBake = {S: {x: number; y: number; a: number}[][]; open: boolean[]; opens: number[]};
const GATE_CACHE = new Map<string, GateBake>();
/** Balls roll down a rail to a gate. spawn: the frame each ball is let go. Before `fixedFrom` the gate opens for each ball
 *  that reaches it (its own timer); from then on it opens only at the frames in `fixedOpens`. */
export const bakeGate = (frames: number, spawn: number[], fixedFrom: number, fixedOpens: number[], v0 = 5): GateBake => {
  const key = `${frames}-${spawn.join(',')}-${fixedFrom}-${fixedOpens.join(',')}-${v0}`;
  if (GATE_CACHE.has(key)) return GATE_CACHE.get(key)!;
  (Matter.Common as any)._seed = 0; (Matter.Common as any)._nextId = 0;   // ids order the collision pairs: reset them so a bake never depends on what ran before
  const e = Engine.create({positionIterations: 10, velocityIterations: 8}); e.gravity.y = 0.5;
  const ang = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]), len = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]);
  const rail = Bodies.rectangle((P0[0] + P1[0]) / 2 - 10 * Math.sin(ang), (P0[1] + P1[1]) / 2 + 10 * Math.cos(ang), len, 20, {isStatic: true, angle: ang, friction: 0.002});
  const back = Bodies.rectangle(P0[0] - 20, P0[1] - 60, 20, 120, {isStatic: true});
  const gate = Bodies.rectangle(GATE, railY(GATE) - 80, 18, 150, {isStatic: true});
  const balls = spawn.map(() => Bodies.circle(P0[0] + 60, railY(P0[0] + 60) - R8 - 2, R8, {friction: 0.002, frictionAir: 0.004, restitution: 0.05}));
  Composite.add(e.world, [rail, back, gate]);
  const out: GateBake = {S: [], open: [], opens: []};
  let openUntil = -1, wasOpen = false;
  const live = spawn.map(() => false);
  for (let k = 0; k < frames; k++) {
    spawn.forEach((t, i) => { if (k === t) { Composite.add(e.world, balls[i]); Body.setVelocity(balls[i], {x: v0 * Math.cos(ang), y: v0 * Math.sin(ang)}); live[i] = true; } });
    const inGate = balls.some((b, i) => live[i] && b.position.x > GATE - R8 - 14 && b.position.x < GATE + R8 + 14);
    const waiting = balls.some((b, i) => live[i] && b.position.x > GATE - R8 - 22 && b.position.x < GATE - R8 + 4);
    let open = k < openUntil || (wasOpen && inGate);
    if (!open) {
      const fire = k < fixedFrom ? waiting : fixedOpens.includes(k);
      if (fire) {
        out.opens.push(k); openUntil = k + 20; open = true;
        // whatever waits at the gate is let go with a small push, so it rolls straight through
        balls.forEach((b, i) => { if (live[i] && b.speed < 2.5 && b.position.x > GATE - 5 * R8 && b.position.x < GATE) Body.setVelocity(b, {x: 2.5 * Math.cos(ang), y: 2.5 * Math.sin(ang)}); });
      }
    }
    wasOpen = open;
    Body.setPosition(gate, {x: GATE, y: railY(GATE) - 80 - (open ? 170 : 0)});
    balls.forEach((b, i) => { if (live[i] && b.position.x > 1250) { live[i] = false; Composite.remove(e.world, b); } });
    out.open.push(open);
    out.S.push(balls.map((b, i) => live[i] ? {x: b.position.x, y: b.position.y, a: b.angle} : {x: -900, y: -900, a: 0}));
    for (let j = 0; j < 4; j++) Engine.update(e, 1000 / 30 / 4);
  }
  GATE_CACHE.set(key, out);
  return out;
};
