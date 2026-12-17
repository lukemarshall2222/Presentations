// Same Clock, Fewer Rules: the HARBOUR, the setting for the protected-object slides (4-1, 5-1, 5-2, 6-1, 6-2).
// A protected object is a STORE on the quay, an entry is a JETTY where callers' BOATS tie up and wait, a barrier is
// the BOOM across the jetty's mouth (0 lowered = closed, boats wait; 1 raised = open, a boat may go in).
//
// View: a flat schematic seen from above (quay, water, jetty planks, boats, boom), with the store drawn upright on
// the quay like a map icon. All pieces are SVG <g> elements in screen px: put them inside the kit's <Svg>.
// Lay a jetty out with jettyGeom(..) first and place boats, booms and labels from it, so everything lines up.
//
// ---------------------------------------------------------------- API
// <Quay x1 y1 x2 y2 o/>                 stone quay (plan): a slab with block joints
// <Harbour x1 y1 x2 y2 calm o seed/>     a rectangle of water with slow ripples (calm 0..1 stills them)
// <Store x y w h prio name slots filled door o draw/>
//      x = centre, y = base line (where it stands on the quay). teal walls, slate roof, a door,
//      slots: number of stock windows (e.g. 8 for the mailbox), filled: how many hold stock (fractions fade the next),
//      prio: text of the small gold priority mark (a gold height post beside the wall, label at roof height),
//      name: board on the roof, door: 0..1 a teal flash at the door (a protected action running), draw 0..1 builds it
// jettyGeom({x, y, dir, posts, gap, w, ch}) -> geometry of a jetty: walkway from the quay edge at x, centred on y,
//      running in direction dir (1 right, -1 left); posts along its channel side; ch = channel width (boats sit in it)
//      .post(k) bollard k (k = 0 nearest the quay), .berth(k) where boat k lies when tied there,
//      .mouth  the boom pivot, .gate the point just inside the boom (where a boat goes when served),
//      .out    a point off the far end (where boats come from / leave to), .end x of the far end,
//      .chTop/.chBot the channel's edges, .side 1 if the channel is below the walkway, -1 above
// <Jetty {...geom props} upto label labelC o side/>
//      upto: how many posts' worth of walkway is built (fractions extend it plank by plank; default = posts)
//      side: channel below (1, default) or above (-1) the walkway; label: name board at the quay end (mono)
// <Boom x y len dir side up o c/>        a floating log on a pivot at (x, y) (use geom.mouth). up 0 = lowered across
//      the channel, 1 = raised (swung along the jetty, channel open). len = channel width + a little
// <Boat x y dir n cargo c o s tie/>      a small blue task boat (plan view), bow pointing dir (-1 = toward the quay on a
//      right-hand jetty). n: number on the bow, cargo: 'letter' | 'parcel' | any short text, tie: {x, y} draws a mooring
//      line to that bollard
// <Splash x y p c/>                      plain rings on the water, p 0..1
// <Letter/> <Parcel/>                    the cargo icons, at (x, y)
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import {ROPE, SAND, COPPER, WATER, WOOD, shade} from './ship';
export {ROPE, SAND, COPPER};

const cl = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export const STONE = '#2c3139';
export const STONE_L = '#3d444f';
export const PLANK = '#8a6f50';
export const PLANK_D = '#5c4835';
export const TEAL_D = '#173733';
export const ROOF = '#55606e';

// ---------------------------------------------------------------- quay and water
export const Quay: React.FC<{x1: number; y1: number; x2: number; y2: number; o?: number}> = ({x1, y1, x2, y2, o = 1}) => {
  const w = x2 - x1, h = y2 - y1;
  const rowsN = Math.max(1, Math.round(h / 34));
  return (
    <g opacity={o}>
      <rect x={x1} y={y1} width={w} height={h} rx={6} fill={STONE} stroke={STONE_L} strokeWidth={2.5} />
      {Array.from({length: rowsN - 1}, (_, r) => <line key={r} x1={x1 + 4} y1={y1 + (r + 1) * h / rowsN} x2={x2 - 4} y2={y1 + (r + 1) * h / rowsN} stroke={STONE_L} strokeWidth={1.2} opacity={0.7} />)}
      {Array.from({length: rowsN}, (_, r) => Array.from({length: Math.ceil(w / 70)}, (_, c) => {
        const xx = x1 + c * 70 + (r % 2 ? 35 : 0);
        return xx > x1 + 6 && xx < x2 - 6 ? <line key={`${r}-${c}`} x1={xx} y1={y1 + r * h / rowsN + 2} x2={xx} y2={y1 + (r + 1) * h / rowsN - 2} stroke={STONE_L} strokeWidth={1.2} opacity={0.7} /> : null;
      }))}
    </g>
  );
};

export const Harbour: React.FC<{x1: number; y1: number; x2: number; y2: number; calm?: number; o?: number; seed?: number}> = ({x1, y1, x2, y2, calm = 0, o = 1, seed = 1}) => {
  const S = useS();
  const t = S.f / 30, w = x2 - x1, h = y2 - y1;
  const rip = 1 - cl(calm);
  const n = Math.round((w * h) / 9000);
  return (
    <g opacity={o}>
      <rect x={x1} y={y1} width={w} height={h} rx={10} fill={rgba(WATER, 0.2)} stroke={rgba(WATER, 0.55)} strokeWidth={2} />
      {rip > 0.01 ? Array.from({length: n}, (_, k) => {
        const r1 = (k * 0.6180339 + seed * 0.31) % 1, r2 = (k * 0.7548777 + seed * 0.17) % 1;
        const lx = x1 + 10 + ((r1 * (w - 60) + t * 9 * (0.5 + r2)) % (w - 60));
        const ly = y1 + 10 + r2 * (h - 20);
        return <path key={k} d={`M${lx},${ly} q8,-4 16,0 q8,4 16,0`} fill="none" stroke={shade(WATER, 0.4)} strokeWidth={1.6} strokeLinecap="round" opacity={0.45 * rip} />;
      }) : null}
    </g>
  );
};

// ---------------------------------------------------------------- the store
export const Store: React.FC<{x: number; y: number; w?: number; h?: number; prio?: string; name?: string; slots?: number; filled?: number; door?: number; o?: number; draw?: number}> =
  ({x, y, w = 210, h = 150, prio, name, slots = 0, filled = 0, door = 0, o = 1, draw = 1}) => {
    const x0 = x - w / 2, top = y - h;
    const pW = cl(draw * 2), pR = cl(draw * 2 - 1);
    const roofH = h * 0.36;
    const cols = slots > 4 ? Math.ceil(slots / 2) : slots, rowsN = slots > 4 ? 2 : 1;
    const gx = x0 + 16, gw = w - 32 - 62, gy = top + 18, gh = h * 0.55;
    const cw = cols ? (gw - (cols - 1) * 6) / cols : 0, chh = (gh - (rowsN - 1) * 6) / rowsN;
    return (
      <g opacity={o}>
        {/* walls */}
        <rect x={x0} y={y - h * pW} width={w} height={h * pW} rx={5} fill={rgba(C.teal, 0.14)} stroke={C.teal} strokeWidth={3} />
        {/* roof (slate gable) */}
        <g opacity={pR}>
          <path d={`M${x0 - 16},${top} L${x},${top - roofH} L${x0 + w + 16},${top} Z`} fill={ROOF} stroke={shade(ROOF, 0.35)} strokeWidth={2.5} strokeLinejoin="round" />
          {Array.from({length: 4}, (_, k) => {
            const f = (k + 1) / 5;
            return <line key={k} x1={mix(x0 - 16, x, f)} y1={mix(top, top - roofH, f)} x2={mix(x0 + w + 16, x, f)} y2={mix(top, top - roofH, f)} stroke={shade(ROOF, -0.3)} strokeWidth={1.4} />;
          })}
          {name ? (
            <g>
              <rect x={x - name.length * 6.6 - 12} y={top - roofH * 0.62} width={name.length * 13.2 + 24} height={28} rx={5} fill={TEAL_D} stroke={C.teal} strokeWidth={2} />
              <text x={x} y={top - roofH * 0.62 + 20} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={C.text}>{name}</text>
            </g>
          ) : null}
          {/* door */}
          <rect x={x0 + w - 52} y={y - h * 0.55} width={34} height={h * 0.55} rx={3} fill={rgba(C.teal, 0.22 + 0.5 * cl(door))} stroke={C.teal} strokeWidth={2} />
          {door > 0.01 ? <rect x={x0 + w - 60} y={y - h * 0.55 - 8} width={50} height={h * 0.55 + 8} rx={8} fill="none" stroke={rgba(C.teal, 0.8 * door)} strokeWidth={4} /> : null}
          {/* stock slots */}
          {slots > 0 ? Array.from({length: slots}, (_, i) => {
            const r = Math.floor(i / cols), c = i % cols;
            const sx = gx + c * (cw + 6), sy = gy + r * (chh + 6);
            const f = cl(filled - i);
            return (
              <g key={i}>
                <rect x={sx} y={sy} width={cw} height={chh} rx={3} fill="#0d1114" stroke={rgba(C.teal, 0.7)} strokeWidth={1.5} />
                {f > 0 ? <rect x={sx + 3} y={sy + 3 + (chh - 6) * (1 - f) * 0.5} width={cw - 6} height={(chh - 6) * (0.5 + 0.5 * f)} rx={2} fill={rgba(SAND, 0.85 * f)} /> : null}
              </g>
            );
          }) : null}
        </g>
        {/* the gold priority mark: a short height post beside the wall, labelled at roof height */}
        {prio !== undefined ? (
          <g opacity={pR}>
            <line x1={x0 - 26} y1={y} x2={x0 - 26} y2={top} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
            {Array.from({length: Math.floor(h / 30)}, (_, k) => <line key={k} x1={x0 - 32} y1={y - (k + 1) * 30} x2={x0 - 20} y2={y - (k + 1) * 30} stroke={C.gold} strokeWidth={1.6} />)}
            <rect x={x0 - 26 - (prio.length * 11 + 18)} y={top - 30} width={prio.length * 11 + 18} height={26} rx={5} fill={rgba(C.gold, 0.16)} stroke={C.gold} strokeWidth={1.8} />
            <text x={x0 - 26 - (prio.length * 11 + 18) / 2} y={top - 11} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={800} fill={C.gold}>{prio}</text>
          </g>
        ) : null}
      </g>
    );
  };

// ---------------------------------------------------------------- jetties
export type JettyP = {x: number; y: number; dir?: 1 | -1; posts?: number; gap?: number; w?: number; ch?: number; side?: 1 | -1};
/** Geometry of a jetty (see the header). */
export const jettyGeom = ({x, y, dir = 1, posts = 3, gap = 100, w = 34, ch = 74, side = 1}: JettyP) => {
  const edge = y + side * w / 2;
  const chMid = edge + side * ch / 2;
  const px = (k: number) => x + dir * (70 + k * gap);
  return {
    x, y, dir, posts, gap, w, ch, side,
    len: (n: number) => 70 + (n - 1) * gap + 40,
    post: (k: number) => ({x: px(k), y: edge + side * 3}),
    berth: (k: number) => ({x: px(k), y: chMid}),
    mouth: {x: x + dir * 26, y: edge},
    gate: {x: x + dir * 2, y: chMid},
    end: px(posts - 1) + dir * 40,
    out: {x: px(posts - 1) + dir * 220, y: chMid},
    chTop: Math.min(edge, edge + side * ch), chBot: Math.max(edge, edge + side * ch),
  };
};

export const Jetty: React.FC<JettyP & {upto?: number; label?: string; labelC?: string; o?: number}> = (p) => {
  const g = jettyGeom(p);
  const upto = p.upto ?? g.posts;
  const L = upto <= 0 ? 0 : g.len(Math.max(1, upto)) * (upto < 1 ? upto : 1);
  const plank = 15;
  const n = Math.floor(L / plank);
  const ys = p.y - g.w / 2;
  return (
    <g opacity={p.o ?? 1}>
      {/* stringers under the planks */}
      {n > 0 ? <rect x={g.dir === 1 ? g.x : g.x - n * plank} y={ys + 4} width={n * plank} height={g.w - 8} fill={PLANK_D} /> : null}
      {Array.from({length: n}, (_, k) => {
        const xx = g.x + g.dir * (k * plank) - (g.dir === 1 ? 0 : plank);
        return <rect key={k} x={xx + 1} y={ys + (k % 3 === 1 ? 1 : 0)} width={plank - 2.5} height={g.w} rx={2} fill={k % 2 ? PLANK : shade(PLANK, 0.06)} stroke={PLANK_D} strokeWidth={1} />;
      })}
      {/* bollards */}
      {Array.from({length: g.posts}, (_, k) => {
        const P = g.post(k);
        if (Math.abs(P.x - g.x) > n * plank - 6) return null;
        return (
          <g key={k}>
            <circle cx={P.x} cy={P.y} r={8} fill="#3b4048" stroke="#9aa3b5" strokeWidth={2} />
            <circle cx={P.x} cy={P.y} r={3.5} fill="#9aa3b5" />
          </g>
        );
      })}
      {p.label ? (
        <g>
          <rect x={g.dir === 1 ? g.x + 10 : g.x - 10 - (p.label.length * 12 + 20)} y={p.y - g.side * (g.w / 2 + 40) - 14} width={p.label.length * 12 + 20} height={30} rx={6} fill="#14171c" stroke={p.labelC ?? C.teal} strokeWidth={2} />
          <text x={g.dir === 1 ? g.x + 20 + p.label.length * 6 : g.x - 20 - p.label.length * 6} y={p.y - g.side * (g.w / 2 + 40) + 7} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={700} fill={p.labelC ?? C.teal}>{p.label}</text>
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- the boom (barrier)
export const Boom: React.FC<{x: number; y: number; len?: number; dir?: 1 | -1; side?: 1 | -1; up?: number; o?: number; c?: string}> = ({x, y, len = 84, dir = 1, side = 1, up = 0, o = 1, c}) => {
  const u = cl(up);
  // lowered: across the channel (pointing to the channel side); raised: swung outward along the jetty
  // lowered: across the channel; raised: swung back toward the quay and foreshortened (lifted out of the water)
  const a0 = side === 1 ? 90 : -90, a1 = dir === 1 ? 180 : 0;
  const a = a0 + (((a1 - a0 + 540) % 360) - 180) * u;
  const k = mix(1, 0.55, u);
  return (
    <g opacity={o}>
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k} 1)`}>
        <rect x={-4} y={-7} width={len + 8} height={14} rx={7} fill={c ?? WOOD} stroke={shade(WOOD, -0.45)} strokeWidth={1.6} />
        {[0.25, 0.5, 0.75].map(f => <line key={f} x1={len * f} y1={-6} x2={len * f + 6} y2={6} stroke={shade(WOOD, -0.35)} strokeWidth={1.3} />)}
        <circle cx={len + 2} cy={0} r={4} fill={shade(WOOD, 0.2)} stroke={shade(WOOD, -0.45)} strokeWidth={1.2} />
      </g>
      <circle cx={x} cy={y} r={9} fill="#3b4048" stroke={C.slate} strokeWidth={2.4} />
      <circle cx={x} cy={y} r={3} fill={C.slate} />
    </g>
  );
};

// ---------------------------------------------------------------- boats and cargo
export const Letter: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = '#f3efe6', o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-13} y={-9} width={26} height={18} rx={2} fill={c} stroke="#8d8676" strokeWidth={1.2} />
    <path d="M-13,-9 L0,2 L13,-9" fill="none" stroke="#8d8676" strokeWidth={1.4} />
  </g>
);
export const Parcel: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-12} y={-11} width={24} height={22} rx={2} fill={SAND} stroke={shade(SAND, -0.4)} strokeWidth={1.4} />
    <line x1={0} y1={-11} x2={0} y2={11} stroke={shade(SAND, -0.4)} strokeWidth={1.6} />
    <line x1={-12} y1={0} x2={12} y2={0} stroke={shade(SAND, -0.4)} strokeWidth={1.6} />
  </g>
);

/** A small blue task boat seen from above. (x, y) = its centre; dir = the way the bow points. */
export const Boat: React.FC<{x: number; y: number; dir?: 1 | -1; n?: number | string; cargo?: string; c?: string; o?: number; s?: number; tie?: {x: number; y: number}; rock?: number}> =
  ({x, y, dir = -1, n, cargo, c = C.blue, o = 1, s = 1, tie, rock = 0}) => {
    const L = 76, B = 30;
    const hull = `M${-L / 2},${-B / 2 + 4} Q${-L / 2},${-B / 2} ${-L / 2 + 8},${-B / 2} L${L / 2 - 30},${-B / 2} C${L / 2 - 12},${-B / 2} ${L / 2 - 2},${-7} ${L / 2 + 6},0 C${L / 2 - 2},${7} ${L / 2 - 12},${B / 2} ${L / 2 - 30},${B / 2} L${-L / 2 + 8},${B / 2} Q${-L / 2},${B / 2} ${-L / 2},${B / 2 - 4} Z`;
    return (
      <g opacity={o}>
        {tie ? <path d={`M${x + dir * (L / 2 - 14) * s},${y} Q${(x + tie.x) / 2},${(y + tie.y) / 2 + 6} ${tie.x},${tie.y}`} fill="none" stroke={ROPE} strokeWidth={2} strokeLinecap="round" /> : null}
        <g transform={`translate(${x} ${y}) rotate(${rock}) scale(${dir * s} ${s})`}>
          <path d={hull} fill={rgba(c, 0.3)} stroke={c} strokeWidth={2.6} />
          <path d={`M${-L / 2 + 6},${-B / 2 + 5} L${L / 2 - 24},${-B / 2 + 5} M${-L / 2 + 6},${B / 2 - 5} L${L / 2 - 24},${B / 2 - 5}`} stroke={rgba(c, 0.45)} strokeWidth={1.4} />
          {/* the task at the stern */}
          <circle cx={-L / 2 + 15} cy={0} r={8} fill={c} />
        </g>
        {cargo === 'letter' ? <Letter x={x + dir * 2 * s} y={y} s={0.72 * s} /> : cargo === 'parcel' ? <Parcel x={x + dir * 2 * s} y={y} s={0.75 * s} /> : cargo ? (
          <text x={x + dir * 2 * s} y={y + 6 * s} textAnchor="middle" fontFamily={MONO} fontSize={16 * s} fontWeight={700} fill={C.text}>{cargo}</text>
        ) : null}
        {n !== undefined ? (
          <g>
            <circle cx={x + dir * (L / 2 - 16) * s} cy={y} r={10 * s} fill={C.bg} stroke={c} strokeWidth={2} />
            <text x={x + dir * (L / 2 - 16) * s} y={y + 5.5 * s} textAnchor="middle" fontFamily={FONT} fontSize={15 * s} fontWeight={800} fill={C.text}>{n}</text>
          </g>
        ) : null}
      </g>
    );
  };

/** Plain rings on the water (a splash), p 0..1. */
export const Splash: React.FC<{x: number; y: number; p: number; c?: string}> = ({x, y, p, c = '#cfe0f0'}) => {
  if (p <= 0 || p >= 1) return null;
  return (
    <g>
      {[0, 0.25].map((d, k) => {
        const q = cl((p - d) / 0.75);
        return q > 0 ? <ellipse key={k} cx={x} cy={y} rx={6 + 34 * q} ry={3 + 12 * q} fill="none" stroke={c} strokeWidth={2.4 * (1 - q) + 0.5} opacity={1 - q} /> : null;
      })}
      {Array.from({length: 5}, (_, k) => {
        const a = -Math.PI * (0.15 + 0.7 * k / 4), r = 34 * cl(p * 1.6);
        return <circle key={k} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r * 0.7 - 10 * Math.sin(Math.PI * cl(p * 1.6))} r={2.6} fill={c} opacity={1 - cl(p * 1.3)} />;
      })}
    </g>
  );
};
