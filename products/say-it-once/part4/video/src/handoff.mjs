// The token hand-off (S0306), baked with Rapier: world tokens roll along a floor into three action blocks. A block swallows
// the token that reaches its near face and, a moment later, emits a new one from its far side. Which blocks are entered is
// EST.bind's (the ok run enters two, the error run's error is steered round the third by a curved guide); the rolling is
// physics, for looks. Three segments, each started by the scene on its own cue: A (first block), B (second block, ok run),
// C (the error run). Each returns one snapshot per video frame (30 fps): [{k, p: [x, y, z], q: [x, y, z, w]}].
export const TOKEN_R = 0.38;
export const BLOCKS = [-6, 0, 6];
export const BLOCK_H = [1.0, 0.85, 1.0];
/** The guide that steers an error round the third block: a channel's centre line in the floor plane (x, z), and its two
    rails, each offset by the token radius plus a little. */
export const GUIDE = (() => {
  const pts = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push([3 + t * 6, 2.1 * Math.sin(Math.PI * t) ** 2]); }
  return pts;
})();
export const GUIDE_HALF = TOKEN_R + 0.07;
export const railOf = (side) => GUIDE.map((p, i) => {
  const a = GUIDE[Math.max(0, i - 1)], b = GUIDE[Math.min(GUIDE.length - 1, i + 1)];
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  return [p[0] - Math.sin(ang) * GUIDE_HALF * side, p[1] + Math.cos(ang) * GUIDE_HALF * side];
});
export const STOP_X = 10.9;

const snapAll = (bodies) => bodies.filter(b => b.live).map(b => {
  const t = b.body.translation(), r = b.body.rotation();
  return {k: b.k, p: [t.x, t.y, t.z], q: [r.x, r.y, r.z, r.w]};
});

const world = (R, guide) => {
  const w = new R.World({x: 0, y: -9.81, z: 0});
  w.timestep = 1 / 120;
  w.createCollider(R.ColliderDesc.cuboid(30, 0.5, 8).setTranslation(0, -0.5, 0).setFriction(0.9));
  w.createCollider(R.ColliderDesc.cuboid(0.2, 0.6, 3).setTranslation(STOP_X + 0.2, 0.6, 0).setFriction(0.2).setRestitution(0.1));
  if (guide) {
    // the channel: both rails as thin walls, segment by segment
    for (const side of [1, -1]) {
      const rail = railOf(side);
      for (let i = 0; i < rail.length - 1; i++) {
        const [x1, z1] = rail[i], [x2, z2] = rail[i + 1];
        const len = Math.hypot(x2 - x1, z2 - z1), ang = Math.atan2(z2 - z1, x2 - x1);
        const nx = -Math.sin(ang) * side, nz = Math.cos(ang) * side; // outward normal
        const cx = (x1 + x2) / 2 + nx * 0.08, cz = (z1 + z2) / 2 + nz * 0.08;
        const q = {x: 0, y: Math.sin(-ang / 2), z: 0, w: Math.cos(-ang / 2)};
        w.createCollider(R.ColliderDesc.cuboid(len / 2 + 0.03, 0.3, 0.08).setTranslation(cx, 0.3, cz).setRotation(q).setFriction(0).setRestitution(0));
      }
    }
    // the third block is solid in the error run
    w.createCollider(R.ColliderDesc.cuboid(1, BLOCK_H[2], 1).setTranslation(BLOCKS[2], BLOCK_H[2], 0));
  }
  return w;
};

const ball = (R, w, k, x, z, v, damp = 0.02, fr = 0.8) => {
  const body = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x, TOKEN_R, z).setLinvel(v, 0, 0).setAngvel({x: 0, y: 0, z: -v / TOKEN_R})
    .setLinearDamping(damp).setAngularDamping(damp).setCcdEnabled(true));
  w.createCollider(R.ColliderDesc.ball(TOKEN_R).setFriction(fr).setFrictionCombineRule(fr < 0.5 ? R.CoefficientCombineRule.Min : R.CoefficientCombineRule.Average).setRestitution(0.05).setDensity(2), body);
  return {k, body, live: true};
};

const swallowedBy = (S, k) => S.swallowed.find(s => s.k === k);
// the frame counter the run loop keeps current, for `after`
let curF = 0;
/** Runs a script of events over n frames: each event {f, do(S)} or {when(S), do(S)}. A live token whose x passes a block's
    near face (with its z inside the block) is swallowed: removed from the world. */
const runF = (R, guide, n, events) => {
  const wrapped = events.map(e => ({...e}));
  const w = world(R, guide);
  const S = {R, w, bodies: [], swallowed: []};
  const frames = [];
  for (let f = 0; f < n; f++) {
    curF = f;
    for (const e of wrapped) if (e.f === f) e.do(S);
    for (const e of wrapped) if (e.when && !e.done && e.when(S)) { e.done = true; e.do(S); }
    frames.push(snapAll(S.bodies));
    for (let i = 0; i < 4; i++) w.step();
    for (const b of S.bodies) {
      if (!b.live || b.noSwallow) continue;
      const t = b.body.translation();
      BLOCKS.forEach((bx, j) => {
        if (b.live && Math.abs(t.z) < 1.0 && t.x > bx - 1 - TOKEN_R - 0.02 && t.x < bx) {
          b.live = false; w.removeRigidBody(b.body); S.swallowed.push({k: b.k, block: j, f});
        }
      });
    }
  }
  w.free();
  return {frames, swallowed: S.swallowed};
};
const after = (k, d) => (S) => { const s = swallowedBy(S, k); return !!s && curF >= s.f + d; };

/** All three segments. x1 is where segment A's emitted token came to rest (segment B starts it from there). */
export const bakeHandoff = async (R) => {
  await R.init();
  const A = runF(R, false, 110, [
    {f: 0, do: S => S.bodies.push(ball(R, S.w, 't0', -11, 0, 3.4))},
    {when: after('t0', 16), do: S => S.bodies.push(ball(R, S.w, 't1', BLOCKS[0] + 1 + TOKEN_R + 0.06, 0, 2.4, 1.0))},
  ]);
  const last = A.frames[A.frames.length - 1].find(s => s.k === 't1');
  const x1 = last ? last.p[0] : -3.5;
  const B = runF(R, false, 90, [
    {f: 0, do: S => S.bodies.push(ball(R, S.w, 't1', x1, 0, 4.2))},
    {when: after('t1', 14), do: S => S.bodies.push(ball(R, S.w, 't2', BLOCKS[1] + 1 + TOKEN_R + 0.06, 0, 1.6, 1.6))},
  ]);
  const Cc = runF(R, true, 190, [
    {f: 0, do: S => S.bodies.push(ball(R, S.w, 'u0', -10, 0, 4.6))},
    {when: after('u0', 10), do: S => S.bodies.push(ball(R, S.w, 'u1', BLOCKS[0] + 1 + TOKEN_R + 0.06, 0, 4.6))},
    {when: after('u1', 12), do: S => { const b = ball(R, S.w, 'e', BLOCKS[1] + 1 + TOKEN_R + 0.06, 0, 4.4, 0.02, 0.04); b.noSwallow = true; S.bodies.push(b); }},
  ]);
  return {A: A.frames, B: B.frames, C: Cc.frames, swallowed: {A: A.swallowed, B: B.swallowed, C: Cc.swallowed}};
};
