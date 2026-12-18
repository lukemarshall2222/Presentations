// Matter.js bakes for part 4, kept free of React so they can be tuned in node:
//   node --experimental-strip-types -e "import('./src/bakes.ts').then(m => …)"
import Matter from 'matter-js';
const {Engine, Bodies, Body, Composite, Constraint} = Matter;
const STEPS = 4;
const step = (e: Matter.Engine) => { for (let j = 0; j < STEPS; j++) Engine.update(e, 1000 / 30 / STEPS); };

// ------------------------------------------------------------------ S0202 the seesaw retry
export const SEE = {pivot: {x: 1110, y: 682}, half: 290, litA: -0.36, freeA: 0.13, r: 34, x0: 560, floorY: 760};
export type SeeOut = {ball: {x: number; y: number; a: number}[]; plank: number[]; backs: number[]; tip: number; through: number};
/** Ball pushed at `pushes` (bake frames); plank held tilted up while the lamp is lit; on the last push the plank tips
    once the ball is on it (`tip`), and the ball rolls down through the door (`through` = frame it passes x 1560). */
export const bakeSeesaw = (pushes: number[], frames: number, vx = 7.2, vLast = 11): SeeOut => {
  (Matter.Common as any)._seed = 0;
  const e = Engine.create({positionIterations: 10, velocityIterations: 8});
  const ball = Bodies.circle(SEE.x0, SEE.floorY - SEE.r, SEE.r, {friction: 0.0005, frictionStatic: 0, frictionAir: 0.0005, restitution: 0.05, density: 0.002});
  const floor = Bodies.rectangle(470, SEE.floorY + 20, 760, 40, {isStatic: true, friction: 0.002, frictionStatic: 0});
  const plank = Bodies.rectangle(SEE.pivot.x, SEE.pivot.y, SEE.half * 2, 20, {isStatic: true, friction: 0.002, frictionStatic: 0, angle: SEE.litA});
  const land = Bodies.rectangle(1640, SEE.floorY + 20, 520, 40, {isStatic: true, friction: 0.002, frictionStatic: 0});
  Composite.add(e.world, [ball, floor, plank, land]);
  const out: SeeOut = {ball: [], plank: [], backs: [], tip: -1, through: -1};
  let a = SEE.litA, prevVx = 0, last = pushes[pushes.length - 1];
  for (let k = 0; k < frames; k++) {
    if (pushes.includes(k)) Body.setVelocity(ball, {x: k === pushes[pushes.length - 1] ? vLast : vx, y: 0});
    if (out.tip < 0 && k >= last && ball.position.x > SEE.pivot.x - SEE.half * 0.85) out.tip = k;
    if (out.tip >= 0) { const target = SEE.freeA; a = a + (target - a) * Math.min(1, (k - out.tip + 1) / 16); }
    Body.setAngle(plank, a);
    const vxNow = ball.velocity.x;
    if (out.tip < 0 && prevVx > 0.05 && vxNow <= 0.05 && ball.position.x > SEE.pivot.x - SEE.half) out.backs.push(k);
    prevVx = vxNow;
    // a returning ball is caught gently at its start mark, so each try starts from the same place
    if (out.tip < 0 && vxNow < 0 && ball.position.x < SEE.x0) { Body.setPosition(ball, {x: SEE.x0, y: ball.position.y}); Body.setVelocity(ball, {x: 0, y: 0}); }
    if (out.through < 0 && ball.position.x > 1560) out.through = k;
    out.ball.push({x: ball.position.x, y: ball.position.y, a: ball.angle}); out.plank.push(a);
    step(e);
  }
  return out;
};

// ------------------------------------------------------------------ S0304 a clause that won't set (soft body)
export type JellyOut = {pts: {x: number; y: number}[][]; cols: number; rows: number; rest: {x0: number; y0: number; dx: number; dy: number; r: number}};
/** A slab of cols × rows particles joined by soft springs, lowered into a hard slot; released at `drop`, it sags out of it
    and slumps onto the floor. Slot: x 700..1220, top y 520, floor y 900. */
export const JEL = {x: 560, w: 800, slotY: 560, slotD: 130, floor: 940, extra: 40};
export const bakeJelly = (frames: number, drop: number, lowerF = drop, cols = 14, rows = 5): JellyOut => {
  (Matter.Common as any)._seed = 0;
  const e = Engine.create({positionIterations: 12, velocityIterations: 10, constraintIterations: 4});
  const r = 13, w = JEL.w + JEL.extra, h = 150, x0 = JEL.x - JEL.extra / 2 + r, y0 = 260;
  const dx = (w - 2 * r) / (cols - 1), dy = (h - 2 * r) / (rows - 1);
  const P: Matter.Body[] = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) P.push(Bodies.circle(x0 + i * dx, y0 + j * dy, r, {friction: 0.4, frictionStatic: 0.2, restitution: 0, frictionAir: 0.03, collisionFilter: {group: -1}, density: 0.002}));
  const C: Matter.Constraint[] = [];
  const link = (a: Matter.Body, b: Matter.Body, s: number) => C.push(Constraint.create({bodyA: a, bodyB: b, stiffness: s, damping: 0.08}));
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const p = P[j * cols + i];
    if (i < cols - 1) link(p, P[j * cols + i + 1], 0.12);
    if (j < rows - 1) link(p, P[(j + 1) * cols + i], 0.12);
    if (i < cols - 1 && j < rows - 1) { link(p, P[(j + 1) * cols + i + 1], 0.05); link(P[j * cols + i + 1], P[(j + 1) * cols + i], 0.05); }
  }
  // the hard slot: a ledge each side and a trapdoor bottom that opens at `drop`
  const L = Bodies.rectangle(JEL.x - 140, JEL.slotY + JEL.slotD / 2, 280, JEL.slotD, {isStatic: true});
  const Rr = Bodies.rectangle(JEL.x + JEL.w + 140, JEL.slotY + JEL.slotD / 2, 280, JEL.slotD, {isStatic: true});
  const floor = Bodies.rectangle(960, JEL.floor + 30, 1900, 60, {isStatic: true, friction: 0.6});
  // hands that hold the slab up until it's lowered: pins on the top corners, moved by the frame
  const pinA = Constraint.create({pointA: {x: x0, y: y0}, bodyB: P[0], stiffness: 0.2, length: 0});
  const pinB = Constraint.create({pointA: {x: x0 + (cols - 1) * dx, y: y0}, bodyB: P[cols - 1], stiffness: 0.2, length: 0});
  Composite.add(e.world, [...P, ...C, L, Rr, floor, pinA, pinB]);
  const out: JellyOut = {pts: [], cols, rows, rest: {x0, y0, dx, dy, r}};
  const lower = (k: number) => Math.min(1, k / Math.max(1, lowerF));
  for (let k = 0; k < frames; k++) {
    const y = y0 + (JEL.slotY + 20 - y0) * (1 - (1 - lower(k)) ** 2);
    pinA.pointA = {x: x0, y}; pinB.pointA = {x: x0 + (cols - 1) * dx, y};
    if (k === drop) Composite.remove(e.world, [pinA, pinB]);
    out.pts.push(P.map(p => ({x: p.position.x, y: p.position.y})));
    for (let j = 0; j < 6; j++) Engine.update(e, 1000 / 30 / 6);
  }
  return out;
};

// ------------------------------------------------------------------ S0404 reverse gravity for the guard alone
export type Tok = {t: string; x: number; y: number; w: number; guard?: boolean};
export type TokOut = {snap: {x: number; y: number; a: number}[][]; hit: number};
/** Tokens rest on their lines (static shelves under each line). From `go`, the guard token feels reversed gravity and
    rises; `hit` is the frame it reaches the lamp switch at (sx, sy). */
export const bakeTokens = (toks: Tok[], frames: number, go: number, sx: number, sy: number): TokOut => {
  (Matter.Common as any)._seed = 0;
  const e = Engine.create({positionIterations: 10, velocityIterations: 8});
  const B = toks.map(t => Bodies.rectangle(t.x, t.y, t.w, 50, {friction: 0.5, restitution: 0.3, frictionAir: 0.02, density: 0.002}));
  const shelves = [...new Set(toks.map(t => t.y))].map(y => Bodies.rectangle(960, y + 27, 1900, 4, {isStatic: true, collisionFilter: {group: -2}}));
  // the guard passes through the shelves above it; everything else rests on its own line
  const gi = toks.findIndex(t => t.guard);
  B[gi].collisionFilter = {group: -2, category: 2, mask: 0xffff};
  const sw = Bodies.rectangle(sx, sy, 60, 90, {isStatic: true, isSensor: true});
  Composite.add(e.world, [...B, ...shelves, sw]);
  const out: TokOut = {snap: [], hit: -1};
  const g = B[gi], home = {x: toks[gi].x, y: toks[gi].y};
  for (let k = 0; k < frames; k++) {
    if (out.hit < 0 && k > go && Math.abs(g.position.y - sy) < 75 && Math.abs(g.position.x - sx) < 120) out.hit = k;
    out.snap.push(B.map(b => ({x: b.position.x, y: b.position.y, a: b.angle})));
    for (let j = 0; j < STEPS; j++) {
      // until the closing brace the guard sits on its line like everything else; then gravity reverses for it alone
      if (k < go) { Body.setPosition(g, home); Body.setVelocity(g, {x: 0, y: 0}); Body.setAngle(g, 0); }
      else Body.applyForce(g, g.position, {x: (sx - g.position.x) * 0.000004 * g.mass, y: -0.00135 * g.mass});
      Engine.update(e, 1000 / 30 / STEPS);
    }
  }
  return out;
};
