// The twin drop (S0404, S0405), baked with Matter.js: an or-pattern's result expression, a small body above two pattern
// trays, splits into two identical copies and each falls into one tray, landing beside the pattern's own variables (static
// chips at the tray's inner end). Which copy fits is the compiler's; the fall is physics, for looks. Coordinates are frame
// pixels. One snapshot per video frame (30 fps): [left copy, right copy], each {x, y, a}.
import Matter from 'matter-js';
export const TRAY = {floor: 830, wall: 150, L: [200, 860], R: [1060, 1720], chipW: 200};
export const TWIN_START = {x: 960, y: 470};
export const bakeTwin = (w, h = 52, n = 80, start = TWIN_START, vy = -8) => {
  const {Engine, Bodies, Body, Composite} = Matter;
  Matter.Common._seed = 11;
  const e = Engine.create({positionIterations: 10, velocityIterations: 8});
  e.gravity.y = 1.25;
  const st = (x, y, ww, hh) => Bodies.rectangle(x, y, ww, hh, {isStatic: true, friction: 0.7, restitution: 0.15});
  const T = TRAY, wt = 14;
  const parts = [];
  for (const [a, b] of [T.L, T.R]) {
    parts.push(st((a + b) / 2, T.floor + 10, b - a, 20), st(a + wt / 2, T.floor - T.wall / 2, wt, T.wall), st(b - wt / 2, T.floor - T.wall / 2, wt, T.wall));
  }
  // the chips' block at each tray's inner end (left tray: right end; right tray: left end)
  parts.push(st(T.L[1] - wt - T.chipW / 2, T.floor - 24, T.chipW, 48), st(T.R[0] + wt + T.chipW / 2, T.floor - 24, T.chipW, 48));
  Composite.add(e.world, parts);
  const mk = (cat) => Bodies.rectangle(start.x, start.y, w, h, {collisionFilter: {category: cat, mask: 1}, friction: 0.6, restitution: 0.2, frictionAir: 0.012, chamfer: {radius: 8}});
  const A = mk(2), B = mk(4);
  Composite.add(e.world, [A, B]);
  Body.setVelocity(A, {x: -11.6, y: vy}); Body.setVelocity(B, {x: 11.6, y: vy});
  Body.setAngularVelocity(A, -0.004); Body.setAngularVelocity(B, 0.004);
  const out = [];
  for (let f = 0; f < n; f++) {
    out.push([A, B].map(b => ({x: b.position.x, y: b.position.y, a: b.angle})));
    for (let i = 0; i < 4; i++) Engine.update(e, 1000 / 30 / 4);
  }
  return out;
};
