// S0601's crash, baked with Matter.js: R1 and three loaded wagons hit the buffer stop at the end of the siding.
// Physics for looks only; nothing here is measured. Screen units (px); everything starts at the moment of impact.
export const CR = {
  RY: 760,            // rail top
  TE: 1700,           // the table's right-hand end
  BS: 1400,           // the buffer stop's face
  LS: 0.75,           // loco scale: 225 x 147
  WS: 0.8,            // wagon scale: 157 x 32 (the physics box is the wagon's floor and frames)
  V: 8.0,             // speed at impact, px per 1/60 s (about 480 px/s)
};
export const LOCO_BOX = [300 * CR.LS, 196 * CR.LS];
export const WAGON_BOX = [196 * CR.WS, 32];
export const BUFFER_BOX = [72, 114];
// the loads, by wagon (0 = next to R1): kind, size, x offset from the wagon's centre
export const LOADS = [
  [['coal', 9, -52], ['coal', 10, -30], ['coal', 9, -8], ['coal', 11, 14], ['coal', 9, 36], ['coal', 10, 54], ['coal', 8, -20], ['coal', 9, 25]],
  [['crate', 40, -36], ['crate', 34, 22]],
  [['barrel', 19, -34], ['crate', 32, 26]],
];
/** Where everything is at the moment of impact: [x, y] of each body's centre, in the order the bake tracks them. */
export const startLayout = () => {
  const {RY, BS, LS, WS} = CR;
  const out = [];
  const front = BS - 2;
  out.push(['loco', front - LOCO_BOX[0] / 2, RY - LOCO_BOX[1] / 2]);
  const gap = 10 * WS;
  for (let w = 0; w < 3; w++) {
    const right = front - LOCO_BOX[0] - gap - w * (WAGON_BOX[0] + gap);
    out.push(['wagon', right - WAGON_BOX[0] / 2, RY - WAGON_BOX[1] / 2]);
  }
  out.push(['buffer', BS + BUFFER_BOX[0] / 2, RY - BUFFER_BOX[1] / 2]);
  LOADS.forEach((ls, w) => {
    const [, wx] = out[1 + w];
    const floor = RY - WAGON_BOX[1];
    // coal sits in two layers; crates and the barrel stand on the floor
    ls.forEach(([kind, size, dx], i) => {
      const y = kind === 'coal' ? floor - size - (i >= 6 ? 2 * size : 0) - 0.5 : kind === 'barrel' ? floor - size - 0.5 : floor - size / 2 - 0.5;
      out.push([kind, wx + dx, y, size]);
    });
  });
  void LS;
  return out;
};
/** Build the world into engine e; returns the tracked bodies and the per-frame hook (the kicks at impact). */
export const buildCrash = (Matter, e, random) => {
  const {Bodies, Body, Composite} = Matter;
  const {RY, TE, V} = CR;
  const ground = Bodies.rectangle(TE - 1600, RY + 30, 3200, 60, {friction: 0.8});
  Body.setStatic(ground, true);
  const L = startLayout();
  const bodies = L.map(([kind, x, y, size], i) => {
    // R1 and the loads share a negative group, so the loads fly past R1 (in front of it) rather than into it
    if (kind === 'loco') return Bodies.rectangle(x, y, LOCO_BOX[0], LOCO_BOX[1], {friction: 0.9, density: 0.002, chamfer: {radius: 6}, collisionFilter: {group: -1}});
    if (kind === 'wagon') return Bodies.rectangle(x, y, WAGON_BOX[0], WAGON_BOX[1], {friction: 0.3, density: 0.002});
    if (kind === 'buffer') return Bodies.rectangle(x, y, BUFFER_BOX[0], BUFFER_BOX[1], {friction: 0.6, density: 0.003});
    const g = {collisionFilter: {group: -1}};
    if (kind === 'barrel') return Bodies.circle(x, y, size, {friction: 0.05, frictionStatic: 0, density: 0.002, restitution: 0.3, ...g});
    if (kind === 'crate') return Bodies.rectangle(x, y, size, size, {friction: 0.2, density: 0.0015, restitution: 0.2, ...g});
    return Bodies.polygon(x, y, 5, size, {friction: 0.2, density: 0.002, restitution: 0.3, angle: random(`coal${i}`) * 6, ...g});
  });
  Composite.add(e.world, [ground, ...bodies]);
  // everything rolls in at the same speed
  bodies.forEach((b, i) => { if (L[i][0] !== 'buffer') Body.setVelocity(b, {x: V, y: 0}); });
  const each = (k) => {
    if (k === 2) {
      // the jolt: loads leap forward and up, the buffer stop is torn off its baulks, R1 rears and tips
      bodies.forEach((b, i) => {
        const kind = L[i][0];
        if (kind === 'coal' || kind === 'crate' || kind === 'barrel') Body.setVelocity(b, {x: V * (2.1 + 0.7 * random(`vx${i}`)), y: -(8 + 5 * random(`vy${i}`))});
        if (kind === 'coal' || kind === 'crate') Body.setAngularVelocity(b, 0.2 * (random(`w${i}`) - 0.3));
      });
      Body.setVelocity(bodies[4], {x: V * 1.3, y: -7});
      Body.setAngularVelocity(bodies[4], 0.12);
      Body.setVelocity(bodies[0], {x: 1.0, y: -2.5});
      Body.setAngularVelocity(bodies[0], 0.08);
      Body.setVelocity(bodies[1], {x: 1.5, y: -3});
      Body.setAngularVelocity(bodies[1], -0.04);
    }
  };
  return {track: bodies, each, layout: L};
};
