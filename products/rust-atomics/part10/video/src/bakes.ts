// Physics bakes for part 10, free of React so they can be tuned in node:
//   node --experimental-strip-types /path/to/test.ts  (importing this file)
// Every bake is a pure function of its arguments (event frames counted from the scene's start).
import Matter from 'matter-js';
import R3 from '@dimforge/rapier3d-compat';
import {forceSimulation, forceX, forceY, forceCollide} from 'd3-force';

const {Engine, Bodies, Body, Composite, Constraint} = Matter;
export type P2 = {x: number; y: number; a: number};
const STEPS = 4;
const fresh = () => { (Matter.Common as any)._seed = 0; return Engine.create({positionIterations: 10, velocityIterations: 8}); };
const step = (e: Matter.Engine, each?: () => void) => { for (let j = 0; j < STEPS; j++) { each?.(); Engine.update(e, 1000 / 30 / STEPS); } };
const snap = (b: Matter.Body | null): P2 | null => b ? {x: b.position.x, y: b.position.y, a: b.angle} : null;

// ------------------------------------------------------------------ S0101 the wristband basket
export const BASKET = {cx: 560, bottom: 760, left: 495, right: 625, rim: 676, ground: 822, r: 30};
export const TOSS = {dx: 0, vx: 8, vy: 0, e: 0.6};
export type BasketEv = {toss: number; takes: number[]; drop: number; take4: number; frames: number};
/** Bands in the basket. Returns per frame the position of each band (null once taken), and which band each take removed. */
export const bakeBasket = (ev: BasketEv) => {
  const e = fresh(); e.gravity.y = 1.4;
  const B = BASKET;
  const opt = {restitution: 0.35, friction: 0.5, frictionAir: 0.01, density: 0.002};
  const wall = (x: number, y: number, w: number, h: number) => Bodies.rectangle(x, y, w, h, {isStatic: true, friction: 0.4, restitution: 0.3});
  Composite.add(e.world, [wall(B.cx, B.bottom + 8, B.right - B.left + 20, 16), wall(B.left - 5, (B.rim + B.bottom) / 2 + 4, 10, B.bottom - B.rim + 24), wall(B.right + 5, (B.rim + B.bottom) / 2 + 4, 10, B.bottom - B.rim + 24),
    wall(960, B.ground + 30, 2400, 60)]);
  const bands: (Matter.Body | null)[] = [];
  for (const [x, y] of [[B.cx - 33, B.bottom - 40], [B.cx + 33, B.bottom - 40], [B.cx + 4, B.bottom - 110]]) { const b = Bodies.circle(x, y, B.r, opt); bands.push(b); Composite.add(e.world, b); }
  for (let k = 0; k < 90; k++) step(e);
  const S: (P2 | null)[][] = [], taken: {frame: number; band: number}[] = [];
  let tossed = -1, dropped = -1;
  for (let k = 0; k < ev.frames; k++) {
    if (k === ev.toss) { const b = Bodies.circle(B.cx - 210 + TOSS.dx, B.rim - 250, B.r, {...opt, restitution: TOSS.e}); Body.setVelocity(b, {x: TOSS.vx, y: TOSS.vy}); Body.setAngularVelocity(b, 0.1); bands.push(b); Composite.add(e.world, b); tossed = bands.length - 1; }
    if (k === ev.drop) { const b = Bodies.circle(B.cx + 6, B.rim - 120, B.r, opt); Body.setVelocity(b, {x: 0, y: 1}); bands.push(b); Composite.add(e.world, b); dropped = bands.length - 1; }
    for (const t of [...ev.takes, ev.take4]) if (k === t) {
      // the highest band still inside the basket
      let best = -1;
      bands.forEach((b, i) => { if (!b || i === tossed) return; const inside = b.position.x > B.left && b.position.x < B.right && b.position.y < B.bottom + 5; if (inside && (best < 0 || b.position.y < bands[best]!.position.y)) best = i; });
      if (best >= 0) { Composite.remove(e.world, bands[best]!); bands[best] = null; taken.push({frame: k, band: best}); }
    }
    S.push(bands.map(snap));
    step(e);
  }
  return {S, taken, tossed, dropped};
};

// ------------------------------------------------------------------ S0104 the lifeguard's tower (M06)
export const TOWER = {cx: 1180, ground: 960, bw: 230, bh: 118};
export const TW = {fr: 0.5};
export const bakeTower = (throwAt: number, frames: number, vx = 30, vy = -4, by = 0) => {
  const e = fresh(); e.gravity.y = 1.1;
  const T = TOWER;
  Composite.add(e.world, Bodies.rectangle(960, T.ground + 40, 3000, 80, {isStatic: true, friction: 0.8}));
  const blocks = [0, 1, 2, 3].map(i => Bodies.rectangle(T.cx, T.ground - T.bh / 2 - i * T.bh, T.bw, T.bh, {friction: TW.fr, restitution: 0.05, density: 0.0012}));
  const guard = Bodies.rectangle(T.cx + 20, T.ground - 4 * T.bh - 60, 70, 120, {friction: 0.7, density: 0.0008});
  const ball = Bodies.circle(-200, T.ground - 60, 52, {density: 0.012, restitution: 0.1, friction: 0.3});
  Composite.add(e.world, [...blocks, guard, ball]);
  for (let k = 0; k < 30; k++) step(e);
  const S: P2[][] = [];
  for (let k = 0; k < frames; k++) {
    if (k < throwAt) { Body.setPosition(ball, {x: -200, y: T.ground - 60}); Body.setVelocity(ball, {x: 0, y: 0}); }
    if (k === throwAt) { Body.setPosition(ball, {x: 120, y: T.ground - 70 + by}); Body.setVelocity(ball, {x: vx, y: vy}); }
    S.push([...blocks, guard, ball].map(b => snap(b)!));
    step(e);
  }
  return S;
};

// ------------------------------------------------------------------ S0301 the chain of rings
export const RINGS = {cleat: {x: 168, y: 300}, r: 46};
export type RingEv = {push: number; point: number; swing: number; remove: number; frames: number};
type Cord = {a: number; b: number; c: Matter.Constraint};
export const bakeRings = (ev: RingEv) => {
  const e = fresh(); e.gravity.y = 0; e.gravity.x = 0;
  const {cleat, r} = RINGS;
  const opt = {frictionAir: 0.12, restitution: 0.2, density: 0.002};
  const rings = [0, 1, 2].map(i => Bodies.circle(cleat.x + 80 + r + i * (2 * r + 40), cleat.y, r, opt));
  Composite.add(e.world, rings);
  const cords: Cord[] = [];
  const tie = (a: number, b: number, len: number) => {
    // a = -1 is the cleat; ring k's index in `all` is k
    const c = a < 0 ? Constraint.create({pointA: {...cleat}, bodyB: all[b], pointB: {x: 0, y: 0}, length: len + r, stiffness: 0.08, damping: 0.1})
      : Constraint.create({bodyA: all[a], pointA: {x: 0, y: 0}, bodyB: all[b], pointB: {x: 0, y: 0}, length: len, stiffness: 0.08, damping: 0.1});
    Composite.add(e.world, c); cords.push({a, b, c});
  };
  const untie = (a: number, b: number) => { const i = cords.findIndex(k => k.a === a && k.b === b); if (i >= 0) { Composite.remove(e.world, cords[i].c); cords.splice(i, 1); } };
  const all: Matter.Body[] = [...rings];
  tie(-1, 0, 80); tie(0, 1, 2 * r + 40); tie(1, 2, 2 * r + 40);
  const current = () => all.forEach(b => Body.applyForce(b, b.position, {x: 0.00045 * b.mass, y: 0}));
  for (let k = 0; k < 120; k++) step(e, current);
  const S: P2[][] = [], C: [number, number][][] = [];
  let loose = -1;
  for (let k = 0; k < ev.frames; k++) {
    if (k === ev.push) { const n = Bodies.circle(cleat.x + 70, cleat.y + 150, r, opt); Body.setVelocity(n, {x: 2.2, y: -1.2}); all.push(n); Composite.add(e.world, n); }
    if (k === ev.point) tie(3, 0, 2 * r + 40);
    if (k === ev.swing) { untie(-1, 0); tie(-1, 3, 80); }
    if (k === ev.remove) { untie(3, 0); untie(0, 1); tie(3, 1, 2 * r + 40); loose = 0; Body.setVelocity(all[0], {x: 1.4, y: 3.2}); }
    S.push(all.map(b => snap(b)!));
    C.push(cords.map(k => [k.a, k.b]));
    step(e, current);
  }
  return {S, C, loose};
};

// ------------------------------------------------------------------ S0302 an element and its new neighbour fall together (M04)
export const bakeFall = (B0: {x: number; y: number; w: number}, X0: {x: number; y: number; w: number}, frames: number) => {
  const e = fresh(); e.gravity.y = 1.2;
  const b = Bodies.rectangle(B0.x, B0.y, B0.w, 80, {frictionAir: 0.01});
  const x = Bodies.rectangle(X0.x, X0.y, X0.w, 80, {frictionAir: 0.01});
  Body.setAngularVelocity(b, -0.02); Body.setVelocity(b, {x: -0.4, y: 0.5});
  Composite.add(e.world, [b, x, Constraint.create({bodyA: b, pointA: {x: B0.w / 2, y: 0}, bodyB: x, pointB: {x: -X0.w / 2, y: 0}, length: X0.x - X0.w / 2 - (B0.x + B0.w / 2), stiffness: 0.6})]);
  const S: P2[][] = [];
  for (let k = 0; k < frames; k++) { S.push([snap(b)!, snap(x)!]); step(e); }
  return S;
};

// ------------------------------------------------------------------ S0103 the water slide (Rapier)
/** The chute: a quadratic curve in screen pixels, steep at the top, flattening into the pool. */
export const CHUTE = {p0: [372, 352], p1: [520, 930], p2: [1080, 846]} as const;
export const chuteAt = (t: number): [number, number] => {
  const {p0, p1, p2} = CHUTE, u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
};
/** One rider down the chute: per frame the rider's screen position, until it leaves the end. */
export const bakeSlide = async (): Promise<[number, number][]> => {
  await R3.init();
  const sc = 100;
  const w = new R3.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / 4;
  const N = 48;
  for (let i = 0; i < N; i++) {
    const [x0, y0] = chuteAt(i / N), [x1, y1] = chuteAt((i + 1) / N);
    const ax = x0 / sc, ay = -y0 / sc, bx = x1 / sc, by = -y1 / sc;
    const len = Math.hypot(bx - ax, by - ay), ang = Math.atan2(by - ay, bx - ax);
    const nx = -Math.sin(ang), ny = Math.cos(ang); // the chute's upward normal
    const q = {x: 0, y: 0, z: Math.sin(ang / 2), w: Math.cos(ang / 2)};
    w.createCollider(R3.ColliderDesc.cuboid(len / 2 + 0.02, 0.05, 0.6).setTranslation((ax + bx) / 2 - nx * 0.05, (ay + by) / 2 - ny * 0.05, 0).setRotation(q).setFriction(0.02));
  }
  const [sx, sy] = chuteAt(0.012);
  const rider = w.createRigidBody(R3.RigidBodyDesc.dynamic().setTranslation(sx / sc + 0.28, -sy / sc + 0.0, 0).enabledTranslations(true, true, false).setLinearDamping(0.05));
  w.createCollider(R3.ColliderDesc.ball(0.26).setFriction(0.02).setRestitution(0), rider);
  const out: [number, number][] = [];
  for (let f = 0; f < 150; f++) {
    const t = rider.translation();
    out.push([t.x * sc, -t.y * sc]);
    if (t.x * sc > CHUTE.p2[0] + 10) break;
    for (let i = 0; i < 4; i++) w.step();
  }
  w.free();
  return out;
};

// ------------------------------------------------------------------ S0602 the lane rope between the fences (Rapier)
export type RopeEv = {hook: number; drop: number; frames: number};
export type RopeGeom = {A: [number, number]; B: [number, number]; H0: [number, number]; H1: [number, number]; n: number; len: number};
/** A floating lane rope seen from above: n floats on spherical joints, end A and end B clipped, drifting gently to +x.
    On `hook` a kinematic hook moves from H0 to H1 and pulls the rope taut through H1; on `drop` end A is unclipped and the hook lets go. */
export const bakeRope = async (g: RopeGeom, ev: RopeEv): Promise<[number, number][][]> => {
  await R3.init();
  const sc = 100;
  const w = new R3.World({x: 0.9, y: 0, z: 0}); w.timestep = 1 / 30 / 4;
  const pts: [number, number][] = [];
  // start bowed to the right
  for (let i = 0; i < g.n; i++) {
    const t = i / (g.n - 1);
    const x = g.A[0] + (g.B[0] - g.A[0]) * t + Math.sin(Math.PI * t) * g.len * 0.32, y = g.A[1] + (g.B[1] - g.A[1]) * t;
    pts.push([x, y]);
  }
  const seg = g.len / (g.n - 1) / sc;
  const bodies = pts.map(([x, y], i) => {
    const d = (i === 0 || i === g.n - 1) ? R3.RigidBodyDesc.kinematicPositionBased() : R3.RigidBodyDesc.dynamic().setLinearDamping(2.2).setAngularDamping(2);
    const b = w.createRigidBody(d.setTranslation(x / sc, -y / sc, 0).enabledTranslations(true, true, false));
    w.createCollider(R3.ColliderDesc.ball(0.08).setDensity(1).setCollisionGroups(0x00010002), b);
    return b;
  });
  for (let i = 0; i + 1 < g.n; i++) w.createImpulseJoint(R3.JointData.rope(seg, {x: 0, y: 0, z: 0}, {x: 0, y: 0, z: 0}), bodies[i], bodies[i + 1], true);
  const dAH = Math.hypot(g.H1[0] - g.A[0], g.H1[1] - g.A[1]), dHB = Math.hypot(g.H1[0] - g.B[0], g.H1[1] - g.B[1]);
  const mid = Math.round((g.n - 1) * dAH / (dAH + dHB));
  const hook = w.createRigidBody(R3.RigidBodyDesc.kinematicPositionBased().setTranslation(g.H0[0] / sc, -g.H0[1] / sc, 0));
  let hookJ: R3.ImpulseJoint | null = null; let h0 = {x: 0, y: 0};
  const out: [number, number][][] = [];
  for (let k = -120; k < ev.frames; k++) {
    if (k === ev.hook) { const t = bodies[mid].translation(); hook.setTranslation({x: t.x, y: t.y, z: 0}, true); h0 = {x: t.x * sc, y: -t.y * sc}; hookJ = w.createImpulseJoint(R3.JointData.spherical({x: 0, y: 0, z: 0}, {x: 0, y: 0, z: 0}), hook, bodies[mid], true); }
    if (k >= ev.hook && k < ev.drop) {
      const p = Math.min(1, (k - ev.hook) / 10), e = 1 - Math.pow(1 - p, 3);
      const t0 = h0;
      hook.setNextKinematicTranslation({x: (t0.x + (g.H1[0] - t0.x) * e) / sc, y: -(t0.y + (g.H1[1] - t0.y) * e) / sc, z: 0});
    }
    if (k === ev.drop) {
      if (hookJ) { w.removeImpulseJoint(hookJ, true); hookJ = null; }
      bodies[0].setBodyType(R3.RigidBodyType.Dynamic, true); bodies[0].setLinearDamping(2.2);
      bodies[0].setLinvel({x: 0.8, y: 0.6, z: 0}, true);
    }
    if (k >= 0) out.push(bodies.map(b => { const t = b.translation(); return [t.x * sc, -t.y * sc] as [number, number]; }));
    for (let i = 0; i < 4; i++) w.step();
  }
  w.free();
  return out;
};

// ------------------------------------------------------------------ S0501 the walk to the terrace (D3 force)
export type Walker = {id: string; x: number; y: number; legs: {at: number; x: number; y: number}[]};
/** Caps as d3 force-simulated dots: each walks to its current target (the last leg whose `at` has passed), kept apart. */
export const bakeWalk = (walkers: Walker[], frames: number) => {
  const nodes = walkers.map(w => ({id: w.id, x: w.x, y: w.y, vx: 0, vy: 0, tx: w.x, ty: w.y}));
  const sim = forceSimulation(nodes as any).alphaDecay(0).alpha(1).velocityDecay(0.35)
    .force('x', forceX((d: any) => d.tx).strength(0.045)).force('y', forceY((d: any) => d.ty).strength(0.045))
    .force('c', forceCollide(30).strength(0.7)).stop();
  const S: [number, number][][] = [];
  for (let k = 0; k < frames; k++) {
    let changed = false;
    walkers.forEach((w, i) => { const leg = [...w.legs].reverse().find(l => l.at <= k); const t = leg ?? {x: w.x, y: w.y}; if (nodes[i].tx !== t.x || nodes[i].ty !== t.y) { nodes[i].tx = t.x; nodes[i].ty = t.y; changed = true; } });
    if (changed) { (sim.force('x') as any).x((d: any) => d.tx); (sim.force('y') as any).y((d: any) => d.ty); }
    sim.tick();
    // cap the walking speed, so caps walk rather than jump
    nodes.forEach(n => { const s = Math.hypot(n.vx, n.vy); if (s > 9) { n.vx *= 9 / s; n.vy *= 9 / s; } });
    S.push(nodes.map(n => [n.x, n.y]));
  }
  return S;
};
