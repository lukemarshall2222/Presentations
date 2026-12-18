// Physics bakes for part 8, kept free of React so they can be tuned in node:
//   node --experimental-strip-types -e "import('./src/bakes.ts').then(async m => …)"
// Every bake is a pure function of its arguments (seeded), run once per browser tab.
import R3 from '@dimforge/rapier3d-compat';
import Matter from 'matter-js';

export type V3 = [number, number, number];
export type Q4 = [number, number, number, number];
export type Pose = {p: V3; q: Q4};

// ------------------------------------------------------------------ seeded noise
const hash = (i: number, j: number, s: number) => { let h = (i * 374761393 + j * 668265263 + s * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177; h = h ^ (h >>> 16); return ((h >>> 0) % 100000) / 100000; };
const smooth = (t: number) => t * t * (3 - 2 * t);
/** Value noise on a lattice of spacing 1, in [-1, 1]. */
export const noise = (x: number, z: number, s: number) => {
  const i = Math.floor(x), j = Math.floor(z), fx = smooth(x - i), fz = smooth(z - j);
  const a = hash(i, j, s), b = hash(i + 1, j, s), c = hash(i, j + 1, s), d = hash(i + 1, j + 1, s);
  return (a + (b - a) * fx + (c - a) * fz + (a - b - c + d) * fx * fz) * 2 - 1;
};

// ------------------------------------------------------------------ S0103 three roads up the hill (Rapier vehicle on a height field)
// The hill rises along +z from z = -HILL.L/2 (the foot, near the camera) to the gate at the top.
// Columns run along x, rows along z; Rapier's heights are indexed [row + col * (rows + 1)].
export const HILL = {L: 22, Wd: 18, n: 72, slope: 0.21, track: -2.6, road: 2.6, half: 0.9, gateZ: 8.6};
/** A hillside: `version` 0 is the Linux hill (one fixed seed, every version); 1..3 are the macOS hillsides, one seed each.
    The track (Linux) or the direct line (macOS) runs at x = HILL.track; the paved road at x = HILL.road keeps one profile. */
export const K2 = {cross: 0.35, ridge: 1.0};
export const hillHeight = (x: number, z: number, version: number) => {
  const inRoad = Math.max(0, 1 - Math.abs(x - HILL.road) / (HILL.half + 0.6));
  const inTrack = Math.max(0, 1 - Math.abs(x - HILL.track) / (HILL.half + 0.6));
  const base = HILL.slope * (z + HILL.L / 2) + 0.35 * Math.cos(x * 0.45) * (1 - smooth(Math.min(1, Math.max(inRoad, inTrack) * 1.6)));
  const rim = 1.2 * smooth(Math.max(0, Math.min(1, (Math.abs(x) - 5.6) / 2.6))); // the hill's shoulders
  const n0 = 0.35 * noise(x * 0.35 + 3, z * 0.35, 7) + 0.12 * noise(x * 0.9, z * 0.9, 11);
  if (version === 0) {
    // Linux: the track is graded flat across, the rest is the same rough ground every time
    return base + rim + n0 * (1 - smooth(Math.min(1, inTrack * 1.6)));
  }
  // macOS: new bumps and ruts for each version; the paved road is rebuilt to the same profile
  const amp = [0, 0.07, 0.3, 0.3][version], fine = [0, 0.03, 0.06, 0.06][version];
  let r = amp * noise(x * 0.5, z * 0.5, 100 + version) + fine * noise(x * 1.1, z * 1.1, 200 + version);
  const across = x - HILL.track;
  if (version === 2) r += K2.cross * Math.max(0, Math.min(1, (z + 6) / 2)) * Math.max(0, Math.min(1, (2 - z) / 2)) * Math.max(-1.6, Math.min(1.6, across)); // the ground tilts across the line: the cart slews
  if (version === 3) r += K2.ridge * Math.max(0, Math.min(1, (z + 6.5) / 3.5)) * Math.max(0, 1 - Math.max(0, z + 3) / 0.6) * smooth(Math.max(0, Math.min(1, (across + 0.1) / 0.5))) * Math.max(0, 1 - Math.max(0, across - 1.2) / 0.8); // a ramp under one side: it rolls over
  const start = smooth(Math.max(0, Math.min(1, (z + 8) / 2.5))); // the foot of the hill is the same yard every time
  return base + rim + n0 * (1 - smooth(Math.min(1, Math.max(inRoad, inTrack) * 1.6))) + r * start * (1 - smooth(Math.min(1, inRoad * 1.6)));
};
export const hillGrid = (version: number) => {
  const n = HILL.n, h = new Float32Array((n + 1) * (n + 1));
  for (let c = 0; c <= n; c++) for (let r = 0; r <= n; r++) {
    const x = -HILL.Wd / 2 + (c / n) * HILL.Wd, z = -HILL.L / 2 + (r / n) * HILL.L;
    h[r + c * (n + 1)] = hillHeight(x, z, version);
  }
  return h;
};
/** first: what happened first to each cart ('arrived' at the gate, 'slewed' off its line, 'tipped' over), at frame `at`. */
export type CartRun = {frames: Pose[][]; arrived: boolean[]; tipped: boolean[]; offLine: boolean[]; first: {kind: 'arrived' | 'slewed' | 'tipped' | 'none'; at: number}[]};
/** Drives one cart per entry of `xs` straight up the hill for `frames` frames (30 fps, 4 sub-steps). */
export const CART = {vmax: 5, steer: 0.35, kx: 0.6, kh: 1.2, eng: 40, stiff: 60, dens: 20, slip: 1.6, side: 0.6, travel: 0.25, rest: 0.3};
export const bakeHill = async (version: number, xs: number[], frames = 120, o: Partial<typeof CART> = {}): Promise<CartRun> => {
  const K = {...CART, ...o};
  await R3.init();
  const w = new R3.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / 4;
  w.createCollider(R3.ColliderDesc.heightfield(HILL.n, HILL.n, hillGrid(version), {x: HILL.Wd, y: 1, z: HILL.L}).setFriction(1.0));
  const carts = xs.map(x => {
    const z0 = -HILL.L / 2 + 1.6, y0 = hillHeight(x, z0, version) + 0.9;
    const body = w.createRigidBody(R3.RigidBodyDesc.dynamic().setTranslation(x, y0, z0).setCanSleep(false).setAngularDamping(0.4).setLinearDamping(0.1));
    w.createCollider(R3.ColliderDesc.cuboid(0.42, 0.22, 0.7).setDensity(K.dens), body);
    const v = w.createVehicleController(body);
    (v as any).setIndexForwardAxis = 2;
    for (const [cx, cz] of [[-0.48, 0.5], [0.48, 0.5], [-0.48, -0.5], [0.48, -0.5]]) {
      v.addWheel({x: cx, y: -0.1, z: cz}, {x: 0, y: -1, z: 0}, {x: -1, y: 0, z: 0}, K.rest, 0.2);
    }
    for (let i = 0; i < 4; i++) { v.setWheelSuspensionStiffness(i, K.stiff); v.setWheelFrictionSlip(i, K.slip); v.setWheelSideFrictionStiffness(i, K.side); v.setWheelMaxSuspensionTravel(i, K.travel); }
    return {body, v, x0: x, gaveUp: false};
  });
  const out: CartRun = {frames: [], arrived: xs.map(() => false), tipped: xs.map(() => false), offLine: xs.map(() => false), first: xs.map(() => ({kind: 'none' as const, at: -1}))};
  for (let f = 0; f < frames; f++) {
    out.frames.push(carts.map(c => { const t = c.body.translation(), q = c.body.rotation(); return {p: [t.x, t.y, t.z], q: [q.x, q.y, q.z, q.w]}; }));
    carts.forEach((c, k) => {
      if (out.first[k].kind !== 'none') return;
      const t = c.body.translation(), q = c.body.rotation(), up = 1 - 2 * (q.x * q.x + q.z * q.z);
      if (up < 0.4) out.first[k] = {kind: 'tipped', at: f};
      else if (Math.abs(t.x - c.x0) > 1.1) out.first[k] = {kind: 'slewed', at: f};
      else if (t.z > HILL.gateZ - 0.8) out.first[k] = {kind: 'arrived', at: f};
    });
    for (let s = 0; s < 4; s++) {
      carts.forEach(c => {
        // the driver keeps to the line: steer back toward x0 and straight up the hill, within a limited lock
        const t = c.body.translation(), q = c.body.rotation(), hx = 2 * (q.x * q.z + q.w * q.y);
        const st = Math.max(-K.steer, Math.min(K.steer, -K.kx * (t.x - c.x0) - K.kh * hx));
        const lost = Math.abs(t.x - c.x0) > 1.1 || 1 - 2 * (q.x * q.x + q.z * q.z) < 0.4; // off the line or over: the driver gives up
        if (lost) c.gaveUp = true;
        for (let i = 0; i < 4; i++) { c.v.setWheelEngineForce(i, !c.gaveUp && f < frames - 10 ? Math.max(0, Math.min(K.eng, K.eng * (K.vmax - c.v.currentVehicleSpeed()))) : 0); c.v.setWheelBrake(i, c.gaveUp ? 12 : 0); if (i < 2) c.v.setWheelSteering(i, c.gaveUp ? 0 : st); }
        c.v.updateVehicle(w.timestep);
      });
      w.step();
    }
  }
  carts.forEach((c, k) => {
    const t = c.body.translation(), q = c.body.rotation();
    const up = 1 - 2 * (q.x * q.x + q.z * q.z); // the cart's up vector, y component
    out.tipped[k] = up < 0.4;
    out.offLine[k] = Math.abs(t.x - c.x0) > 1.1;
    out.arrived[k] = !out.tipped[k] && !out.offLine[k] && t.z > HILL.gateZ - 0.8;
  });
  w.free();
  return out;
};

// ------------------------------------------------------------------ S0201 a second peg in the same door (Matter.js)
// Local pixels, y down, origin at the latch's staple. The first peg sits in the staple (static); the second falls from y = -230.
export type Snap2 = {x: number; y: number; a: number};
export const PEG = {w: 18, h: 96};
export type PegKind = 'errcheck' | 'normal' | 'recursive';
export const bakePeg = (kind: PegKind, frames = 90): Snap2[] => {
  (Matter.Common as any)._seed = 0;
  const e = Matter.Engine.create({positionIterations: 12, velocityIterations: 10});
  const st = (x: number, y: number, w: number, h: number, a = 0, o: any = {}) => Matter.Bodies.rectangle(x, y, w, h, {isStatic: true, angle: a, friction: 0.9, ...o});
  const parts: Matter.Body[] = [
    st(-15, 18, 8, 44), st(15, 18, 8, 44), st(0, 42, 40, 8),           // staple A
    st(0, -6, PEG.w, PEG.h, 0, {restitution: kind === 'errcheck' ? 0.9 : 0.1}), // the first peg, seated
    st(0, 196, 400, 20),                                                // the cell's floor
  ];
  if (kind === 'normal') parts.push(st(48, -24, 22, 110, 0, {friction: 1}));          // the jamb, close by
  if (kind === 'recursive') parts.push(st(31, 18, 8, 44), st(61, 18, 8, 44), st(46, 42, 40, 8)); // staple B
  const x0 = kind === 'errcheck' ? 3 : kind === 'normal' ? 20 : 46, a0 = kind === 'normal' ? 0.32 : kind === 'errcheck' ? 0.04 : 0;
  const peg = Matter.Bodies.rectangle(x0, -230, PEG.w, PEG.h, {angle: a0, restitution: kind === 'errcheck' ? 0.7 : 0.05, friction: kind === 'normal' ? 1 : 0.4, density: 0.002, frictionAir: 0.01});
  Matter.Composite.add(e.world, [...parts, peg]);
  const out: Snap2[] = [];
  for (let k = 0; k < frames; k++) { out.push({x: peg.position.x, y: peg.position.y, a: peg.angle}); for (let j = 0; j < 4; j++) Matter.Engine.update(e, 1000 / 30 / 4); }
  return out;
};

// ------------------------------------------------------------------ S0203 the cloister clock, carried (Rapier pendulum on a hinge)
// Metres, y up. The clock's case is kinematic and follows `path(t)` (t in seconds); the pendulum hangs on a revolute joint.
export type ClockRun = {caseP: V3[]; bob: Pose[]; hit: number[]};
export const bakeClock = async (frames: number, path: (t: number) => V3): Promise<ClockRun> => {
  await R3.init();
  const w = new R3.World({x: 0, y: -9.81, z: 0});
  const p0 = path(0);
  const kase = w.createRigidBody(R3.RigidBodyDesc.kinematicPositionBased().setTranslation(p0[0], p0[1], p0[2]));
  // the case's inner walls, to strike: two thin plates either side of the pendulum's swing
  w.createCollider(R3.ColliderDesc.cuboid(0.01, 0.35, 0.08).setTranslation(-0.3, -0.3, 0), kase);
  w.createCollider(R3.ColliderDesc.cuboid(0.01, 0.35, 0.08).setTranslation(0.3, -0.3, 0), kase);
  const bob = w.createRigidBody(R3.RigidBodyDesc.dynamic().setTranslation(p0[0] + 0.12, p0[1] - 0.48, p0[2]).setAngularDamping(0.02).setLinearDamping(0.02).setCcdEnabled(true));
  w.createCollider(R3.ColliderDesc.ball(0.07).setDensity(800).setRestitution(0.5), bob);
  w.createCollider(R3.ColliderDesc.cuboid(0.008, 0.25, 0.008).setTranslation(0, 0.25, 0).setDensity(50), bob);
  const j = R3.JointData.revolute({x: 0, y: 0, z: 0}, {x: 0, y: 0.5, z: 0}, {x: 0, y: 0, z: 1});
  w.createImpulseJoint(j, kase, bob, true);
  w.timestep = 1 / 120;
  const caseP: V3[] = [], bobs: Pose[] = [], hit: number[] = [];
  const ev = new R3.EventQueue(true);
  for (let k = 0; k < frames; k++) {
    const t = bob.translation(), q = bob.rotation(), c = kase.translation();
    caseP.push([c.x, c.y, c.z]); bobs.push({p: [t.x, t.y, t.z], q: [q.x, q.y, q.z, q.w]});
    let h = 0;
    for (let s = 0; s < 4; s++) {
      const p = path((k * 4 + s + 1) / 120); kase.setNextKinematicTranslation({x: p[0], y: p[1], z: p[2]});
      w.step(ev); ev.drainContactForceEvents(() => { h = 1; });
    }
    // a strike: the pendulum's angle beyond the case walls' reach
    const a = Math.abs(2 * Math.asin(q.z));
    hit.push(a > 0.42 ? 1 : h);
  }
  w.free();
  return {caseP, bob: bobs, hit};
};

// ------------------------------------------------------------------ S0204 the winding key (Rapier): tossed tray to tray
// Metres, y up. Three trays along x at y = 0; the key is thrown from tray 1 at `t1` frames and from tray 2 at `t2` frames.
export const TRAYS: V3[] = [[-2.4, 0, 0], [0, 0, 0], [2.4, 0, 0]];
export const bakeKey = async (frames: number, t1: number, t2: number): Promise<Pose[]> => {
  await R3.init();
  const w = new R3.World({x: 0, y: -9.81, z: 0});
  for (const [x, y, z] of TRAYS) {
    const b = w.createRigidBody(R3.RigidBodyDesc.fixed().setTranslation(x, y, z));
    w.createCollider(R3.ColliderDesc.cuboid(0.55, 0.03, 0.4).setFriction(0.9), b);
    for (const [dx, dz, hx, hz] of [[-0.55, 0, 0.03, 0.4], [0.55, 0, 0.03, 0.4], [0, -0.4, 0.55, 0.03], [0, 0.4, 0.55, 0.03]]) w.createCollider(R3.ColliderDesc.cuboid(hx, 0.08, hz).setTranslation(dx, 0.08, dz), b);
  }
  const key = w.createRigidBody(R3.RigidBodyDesc.dynamic().setTranslation(TRAYS[0][0], 0.12, 0).setAngularDamping(0.4).setLinearDamping(0.1).setCcdEnabled(true));
  w.createCollider(R3.ColliderDesc.cuboid(0.22, 0.02, 0.04).setDensity(2000).setFriction(0.8).setRestitution(0.2), key);   // the shank
  w.createCollider(R3.ColliderDesc.cuboid(0.07, 0.02, 0.07).setTranslation(-0.25, 0, 0).setDensity(2000).setFriction(0.8), key); // the bow
  w.timestep = 1 / 120;
  const out: Pose[] = [];
  // a throw: aim the key's flight to land at the next tray in `T` seconds
  const toss = (from: V3, to: V3) => { const T = 0.75, p = key.translation(); key.setLinvel({x: (to[0] - p.x) / T, y: (to[1] + 0.1 - p.y) / T + 9.81 * T / 2, z: 0}, true); key.setAngvel({x: 0.4, y: 0, z: -9}, true); void from; };
  for (let k = 0; k < frames; k++) {
    if (k === t1) toss(TRAYS[0], TRAYS[1]);
    if (k === t2) toss(TRAYS[1], TRAYS[2]);
    const t = key.translation(), q = key.rotation(); out.push({p: [t.x, t.y, t.z], q: [q.x, q.y, q.z, q.w]});
    for (let s = 0; s < 4; s++) w.step();
  }
  w.free();
  return out;
};
/** The carry for S0203: hung on its hook until `tm` seconds, then 3 s of walking 6 m to the right, with a rocking stride. */
export const clockPath = (tm: number) => (t: number): V3 => {
  const c = Math.max(0, Math.min(1, (t - tm) / 3)), s = c * c * (3 - 2 * c), on = c > 0 && c < 1 ? Math.sin(Math.PI * c) : 0;
  return [s * 6 + 0.3 * on * Math.sin(2 * Math.PI * t / 1.42), 0.3 * Math.sin(Math.PI * s) + 0.1 * on * Math.abs(Math.sin(Math.PI * t * 1.6)), 0];
};

// ------------------------------------------------------------------ S0403 one doorway, eight candles (Matter.js)
// Pixels, y down. Eight candles are pushed toward a doorway in a wall at x = DOORWAY.x; once one is through, the doorway
// is closed behind it (the count is set, not left to the physics).
export const DOORWAY = {x: 1300, top: 690, floor: 800, wall: 330};
export const CAND = {w: 26, h: 74};
export const bakeCrowd = (frames = 200): {snaps: Snap2[][]; through: number; at: number} => {
  (Matter.Common as any)._seed = 0;
  const e = Matter.Engine.create({positionIterations: 10, velocityIterations: 8});
  const st = (x: number, y: number, w: number, h: number) => Matter.Bodies.rectangle(x, y, w, h, {isStatic: true, friction: 0.4});
  const gate = Matter.Bodies.rectangle(DOORWAY.x, (DOORWAY.top + DOORWAY.floor) / 2, 30, DOORWAY.floor - DOORWAY.top, {isStatic: true, collisionFilter: {category: 0x0002, mask: 0xffff}});
  Matter.Composite.add(e.world, [st(950, DOORWAY.floor + 15, 1800, 30), st(DOORWAY.x, (DOORWAY.wall + DOORWAY.top) / 2, 30, DOORWAY.top - DOORWAY.wall), st(80, 560, 30, 500), st(1840, 560, 30, 500), gate]);
  const xs = [300, 360, 420, 480, 540, 600, 660, 720];
  const c = xs.map((x, i) => Matter.Bodies.rectangle(x, DOORWAY.floor - CAND.h / 2 - 2 - (i % 2) * 6, CAND.w, CAND.h, {friction: 0.3, restitution: 0.15, density: 0.002, angle: (i % 3 - 1) * 0.05, collisionFilter: i === 7 ? {category: 0x0001, mask: 0xffff & ~0x0002} : {category: 0x0001, mask: 0xffff}}));
  Matter.Composite.add(e.world, c);
  let through = -1, at = -1;
  const snaps: Snap2[][] = [];
  for (let k = 0; k < frames; k++) {
    snaps.push(c.map(b => ({x: b.position.x, y: b.position.y, a: b.angle})));
    for (let j = 0; j < 4; j++) {
      c.forEach((b, i) => { if (i === through) return; const dx = 1500 - b.position.x; Matter.Body.applyForce(b, b.position, {x: Math.sign(dx) * 0.003 * b.mass * (k < 150 ? 1 : 0.3), y: -0.0004 * b.mass * Math.max(0, Math.min(1, (b.position.x - 1150) / 150))}); });
      Matter.Engine.update(e, 1000 / 30 / 4);
      if (through < 0 && c[7].position.x > DOORWAY.x + 40) { through = 7; at = k; }
    }
  }
  return {snaps, through, at};
};

// ------------------------------------------------------------------ S0404 a machine for one job (Matter.js marble run)
// Pixels, y down. Ramp 1 runs right to the counter lever; ramp 2 runs back left to the bell on row one; the marble drops
// into a cup that is tipped `tipDelay` frames after the bell; ramp 3 carries it right to the bell on row two.
export const MARBLE = {r: 14};
export const RAMPS: [number, number, number, number][] = [[800, 440, 1380, 540], [1450, 600, 960, 700], [960, 840, 1640, 920]];
export const CUP = {x: 935, y: 770};
export type MarbleRun = {snaps: Snap2[]; cup: number[]; events: {lever: number; bell1: number; tip: number; bell2: number}};
export const bakeMarble = (frames: number, tipDelay: number): MarbleRun => {
  (Matter.Common as any)._seed = 0;
  const e = Matter.Engine.create({positionIterations: 10, velocityIterations: 8});
  e.gravity.scale = 0.004;
  const seg = ([x1, y1, x2, y2]: number[]) => Matter.Bodies.rectangle((x1 + x2) / 2, (y1 + y2) / 2, Math.hypot(x2 - x1, y2 - y1), 12, {isStatic: true, angle: Math.atan2(y2 - y1, x2 - x1), friction: 0.002, restitution: 0.1});
  const walls = [seg(RAMPS[0]), seg(RAMPS[1]), seg(RAMPS[2]), seg([1440, 470, 1440, 590]), seg([895, 620, 895, 700]), seg([1665, 850, 1665, 930])];
  // the cup: a static U that is turned (as a compound) when it tips
  const cupParts = [Matter.Bodies.rectangle(0, 26, 70, 10), Matter.Bodies.rectangle(-35, 0, 10, 60), Matter.Bodies.rectangle(35, 0, 10, 60)];
  const cup = Matter.Body.create({parts: cupParts, isStatic: true});
  Matter.Body.setPosition(cup, {x: CUP.x, y: CUP.y});
  Matter.Composite.add(e.world, [...walls, cup]);
  const m = Matter.Bodies.circle(RAMPS[0][0] + 20, RAMPS[0][1] - 30, MARBLE.r, {friction: 0.002, frictionAir: 0.004, restitution: 0.2, density: 0.004});
  Matter.Composite.add(e.world, m);
  const ev = {lever: -1, bell1: -1, tip: -1, bell2: -1};
  const snaps: Snap2[] = [], cupA: number[] = [];
  let ang = 0;
  for (let k = 0; k < frames; k++) {
    snaps.push({x: m.position.x, y: m.position.y, a: m.angle}); cupA.push(ang);
    if (ev.lever < 0 && m.position.x > RAMPS[0][2] - 20) ev.lever = k;
    if (ev.bell1 < 0 && ev.lever >= 0 && m.position.x < RAMPS[1][2] + 10 && m.position.y > 600) ev.bell1 = k;
    if (ev.bell1 >= 0 && ev.tip < 0 && k >= ev.bell1 + tipDelay) ev.tip = k;
    if (ev.tip >= 0 && ang < 1.9) { ang = Math.min(1.9, ang + 0.12); Matter.Body.setAngle(cup, ang); }
    if (ev.bell2 < 0 && ev.tip >= 0 && m.position.x > RAMPS[2][2] - 30) ev.bell2 = k;
    for (let j = 0; j < 4; j++) Matter.Engine.update(e, 1000 / 30 / 4);
  }
  return {snaps, cup: cupA, events: ev};
};
