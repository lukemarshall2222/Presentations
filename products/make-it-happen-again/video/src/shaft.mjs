// S5.4 "The shaft": two task stacks as shafts in the floor, baked once with Matter.js.
// One pixel of shaft depth is one byte: a 512 B shaft, 48 B crates (one per call).
// Ten crates settle inside task A's shaft; the eleventh is dropped onto the rim, tips, and falls into task B's
// shaft, knocking B's top crate askew. tools/values-check.mjs re-runs this and asserts that outcome.
import Matter from 'matter-js';

// task: values.json's task, {frame: 48, stack: 512, fit: 10, over: 528}
export const geom = (task) => ({
  depth: task.stack, ch: task.frame, cw: 104, fit: task.fit,
  aX0: 0, aX1: 136, wall: 34, // shaft A is [aX0, aX1]; then the wall; then shaft B
  get bX0() { return this.aX1 + this.wall; }, get bX1() { return this.bX0 + (this.aX1 - this.aX0); },
  bCrates: 5, // task B's stack already holds this many frames; its second from top is a small one
  bW: (i) => (i === 3 ? 48 : 104),
});
export const DROP_EVERY = 13, ELEVENTH = 188, FRAMES = 330, SPAWN_Y = -150;
export const nA = (G) => G.fit + 1; // crates dropped into A (the last one overflows)

/** Bake the shaft. Returns per-frame snapshots of every crate: A's crates 0..10 then B's 0..6. */
export const bakeShaft = (task) => {
  const G = geom(task), NA = nA(G);
  (Matter.Common)._seed = 0;
  const {Engine, Bodies, Composite} = Matter;
  const e = Engine.create({positionIterations: 14, velocityIterations: 10});
  e.gravity.y = 1.6;
  const st = {isStatic: true, friction: 0.6};
  const D = G.depth, T = 60;
  Composite.add(e.world, [
    Bodies.rectangle(G.aX0 - 40, D / 2 - 30, 80, D + 60, st),                  // left of A (with the floor beside it)
    Bodies.rectangle(G.aX1 + G.wall / 2, D / 2, G.wall, D, st),                   // the wall between A and B
    Bodies.rectangle(G.bX1 + 40, D / 2 - 30, 80, D + 60, st),                     // right of B
    Bodies.rectangle(153, D + T / 2, 806, T, st), // the shafts' bottom
  ]);
  const opts = {friction: 0.4, frictionStatic: 0.8, restitution: 0.1, density: 0.002};
  const B = [];
  for (let i = 0; i < G.bCrates; i++) {
    const b = Bodies.rectangle((G.bX0 + G.bX1) / 2, D - G.ch / 2 - i * G.ch, G.bW(i), G.ch, opts);
    B.push(b); Composite.add(e.world, b);
  }
  const A = [];
  const snaps = [];
  for (let k = 0; k < FRAMES; k++) {
    // a call: drop the next crate; the eleventh comes down over the rim between the shafts
    const n = A.length;
    const due = n < G.fit ? n * DROP_EVERY : ELEVENTH;
    if (n < NA && k === due) {
      const x = n < G.fit ? (G.aX0 + G.aX1) / 2 : G.aX1 + G.wall * 0.5 + 48;
      const b = Bodies.rectangle(x, SPAWN_Y, G.cw, G.ch, {...opts, angle: 0});
      A.push(b); Composite.add(e.world, b);
    }
    snaps.push([...A.map(o => ({x: o.position.x, y: o.position.y, a: o.angle})), ...Array(NA - A.length).fill(null), ...B.map(o => ({x: o.position.x, y: o.position.y, a: o.angle}))]);
    for (let j = 0; j < 4; j++) Engine.update(e, 1000 / 30 / 4);
  }
  return snaps;
};

/** Where each crate ended up: which shaft its centre is in, and B's top crate's tilt. */
export const outcome = (snaps, task) => {
  const G = geom(task), NA = nA(G);
  const last = snaps[snaps.length - 1];
  const inA = (c) => c && c.x > G.aX0 && c.x < G.aX1 && c.y > 0;
  const inB = (c) => c && c.x > G.bX0 && c.x < G.bX1 && c.y > 0;
  const a = last.slice(0, NA), b = last.slice(NA);
  const bTop = b[b.length - 1];
  return {
    insideA: a.filter(inA).length,
    eleventhInB: inB(a[NA - 1]),
    firstTenInA: a.slice(0, G.fit).every(inA),
    bTopTiltDeg: Math.abs(bTop.a) * 180 / Math.PI,
    bStillInB: b.every(inB),
  };
};
