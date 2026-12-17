// Spawn and Await's own world: a messenger depot's yard seen from above (outline R1–R4), drawn in SVG in
// yard-local units (1000 × 760) and placed on screen by a YardView camera.
//   R1 Ground, Bays, Office     the yard plan: four loading bays along the back wall, the yard office by the entrance
//   R2 Lanes, Cone, LaneSign    entry lanes from the road, each with an interrupt name; cones while init runs
//   R4 Van                      a task card as a van roof: mint software, orange hardware, steel-blue init, grey idle;
//                               a running task's van has its rear doors open (only one at a time: one core)
//   PaintArrow, Chit, BayPass, Floodlight, Spanner, keys()    smaller pieces and a keyframe path for vans
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {SER, clamp01, lerp} from './rtic';

export const Y = {
  W: 1000, H: 760,
  tarmac: '#232a35', tarmacDusk: '#1a2029', paint: '#dfe3e8', ink: '#e8edf2', road: '#161a21', wall: '#3a4250',
  mint: '#5fd1b5', orange: '#ff8a3d', steel: '#7aa2d6', grey: '#9aa3ae', cone: '#e8c547', red: SER.err,
  bayTop: 14, bayBot: 330, bayW: 230, laneTop: 600, fence: 680, laneW: 96,
  office: {x: 40, y: 440, w: 200, h: 130},
  vanW: 86, vanL: 158, dockY: 128,
};
export const bayX = (i: number) => 40 + i * Y.bayW;
export const bayCx = (i: number) => bayX(i) + Y.bayW / 2;
export const laneCx = (i: number) => 330 + i * 110;
export const KIND = {sw: Y.mint, hw: Y.orange, init: Y.steel, idle: Y.grey} as const;
export type Kind = keyof typeof KIND;
/** slot k of n vans parked side by side in bay i */
export const slotX = (i: number, k = 0, n = 1, w = Y.vanW) => bayCx(i) + (k - (n - 1) / 2) * (w + 12);
/** bay colour: the series priority scale, as a flat fill */
export const bayFill = (i: number, a = 0.28) => rgba(SER.prio[i], a);

// ================================================================ camera
export type Cam = {cx: number; cy: number; s: number};
/** Places yard-local children on screen: the local point (cx, cy) lands at the centre of the w × h rectangle. */
export const YardView: React.FC<{x: number; y: number; w: number; h: number; cam: Cam; clip?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, cam, clip = true, children, style}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: x, top: y, overflow: clip ? 'hidden' : 'visible', ...style}}>
    <g transform={`translate(${w / 2} ${h / 2}) scale(${cam.s}) translate(${-cam.cx} ${-cam.cy})`}>{children}</g>
  </svg>
);
/** screen position of a yard-local point under a view */
export const toScreen = (v: {x: number; y: number; w: number; h: number; cam: Cam}, lx: number, ly: number) =>
  [v.x + v.w / 2 + (lx - v.cam.cx) * v.cam.s, v.y + v.h / 2 + (ly - v.cam.cy) * v.cam.s];

// ================================================================ R1: ground, bays, office
export const Ground: React.FC<{dusk?: number; draw?: number}> = ({dusk = 0, draw = 1}) => {
  const per = 2 * (Y.W + Y.fence);
  return (
    <g>
      <rect x={0} y={0} width={Y.W} height={Y.fence} fill={dusk ? Y.tarmacDusk : Y.tarmac} opacity={draw >= 1 ? 1 : clamp01(draw * 2 - 0.6)} />
      <rect x={-200} y={Y.fence} width={Y.W + 400} height={Y.H - Y.fence + 200} fill={Y.road} opacity={draw >= 1 ? 1 : clamp01(draw * 2 - 0.6)} />
      <line x1={-200} y1={Y.fence + 54} x2={Y.W + 200} y2={Y.fence + 54} stroke={rgba(Y.paint, 0.25)} strokeWidth={4} strokeDasharray="34 28" />
      {/* boundary wall, drawn in first */}
      <rect x={0} y={0} width={Y.W} height={Y.fence} fill="none" stroke={Y.wall} strokeWidth={10} strokeDasharray={`${per * draw} ${per}`} />
      <rect x={0} y={0} width={Y.W} height={Y.bayTop} fill={Y.wall} opacity={clamp01(draw * 3 - 2)} />
    </g>
  );
};

/** The four bays. fills[i] (a colour or null) tints bay i; labels is how many labels have set (0..4, fractional fades). */
export const Bays: React.FC<{fills?: (string | null)[]; labels?: number; draw?: number; only?: number[]; lineO?: number}> = ({fills = [], labels = 4, draw = 1, only, lineO = 0.75}) => (
  <g>
    {[0, 1, 2, 3].map(i => {
      if (only && !only.includes(i)) return null;
      const p = clamp01(draw * 4 - i);
      const x = bayX(i);
      const lo = clamp01(labels - i);
      return (
        <g key={i} opacity={p}>
          <rect x={x + 4} y={Y.bayTop} width={Y.bayW - 8} height={(Y.bayBot - Y.bayTop) * p} fill={fills[i] || rgba('#8a94a6', 0.08)} />
          <line x1={x} y1={Y.bayTop} x2={x} y2={Y.bayTop + (Y.bayBot - Y.bayTop) * p} stroke={rgba(Y.paint, lineO)} strokeWidth={5} />
          <line x1={x + Y.bayW} y1={Y.bayTop} x2={x + Y.bayW} y2={Y.bayTop + (Y.bayBot - Y.bayTop) * p} stroke={rgba(Y.paint, lineO)} strokeWidth={5} />
          <line x1={x} y1={Y.bayBot} x2={x + Y.bayW} y2={Y.bayBot} stroke={rgba(Y.paint, lineO * 0.6)} strokeWidth={3} strokeDasharray="14 10" opacity={p >= 1 ? 1 : 0} />
          {lo > 0 ? <text x={x + Y.bayW / 2} y={Y.bayBot - 16} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={23} fill={rgba(Y.paint, 0.85)} opacity={lo} letterSpacing={1}>priority {i}</text> : null}
        </g>
      );
    })}
  </g>
);

/** The yard office with its counter; init sits inside as a steel-blue card (initO), ticking on `tick`. */
export const Office: React.FC<{o?: number; initO?: number; tick?: number; glow?: number; label?: boolean}> = ({o = 1, initO = 0, tick = 0, glow = 0, label = true}) => {
  const {x, y, w, h} = Y.office;
  if (o <= 0) return null;
  return (
    <g opacity={o}>
      {glow > 0 ? <circle cx={x + w / 2} cy={y + h / 2} r={150} fill="url(#officeGlow)" opacity={glow} /> : null}
      <defs>
        <radialGradient id="officeGlow"><stop offset="0%" stopColor="#ffffff" stopOpacity={1} /><stop offset="100%" stopColor="#ffffff" stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={x} y={y} width={w} height={h} rx={6} fill="#2e3644" stroke="#4a5466" strokeWidth={4} />
      <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} rx={4} fill="none" stroke={rgba('#ffffff', 0.06)} strokeWidth={2} />
      {/* counter: a ledge on the yard side */}
      <rect x={x + w - 4} y={y + 30} width={22} height={70} rx={3} fill="#596377" />
      {label ? <text x={x + w / 2} y={y + h + 30} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={rgba(Y.ink, 0.7)}>yard office</text> : null}
      {initO > 0 ? (
        <g opacity={initO} transform={`translate(${x + w / 2 - 8} ${y + h / 2})`}>
          <Card w={120} h={56} kind="init" name="init" />
          {tick > 0 ? <g transform="translate(70 -30)" opacity={tick}><circle r={17} fill={C.green} /><path d="M-8,0 L-2,7 L9,-7" fill="none" stroke="#0d1117" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g> : null}
        </g>
      ) : null}
    </g>
  );
};

/** A task card (R4) centred at the origin. */
export const Card: React.FC<{w: number; h: number; kind: Kind; name: string; prio?: number; s?: number}> = ({w, h, kind, name, prio, s = 21}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={KIND[kind]} stroke={rgba('#000000', 0.35)} strokeWidth={2} />
    <text x={prio === undefined ? 0 : -8} y={s * 0.36} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={s} fill="#0d1117">{name}</text>
    {prio !== undefined ? (
      <g transform={`translate(${w / 2 - 22} ${-h / 2 + 2})`}>
        <rect x={-18} y={-14} width={38} height={26} rx={7} fill={SER.prio[prio]} stroke="#0d1117" strokeWidth={2} />
        <text x={1} y={6} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={17} fill="#0d1117">p{prio}</text>
      </g>
    ) : null}
  </g>
);

// ================================================================ R2: lanes, cones, signs
export type LaneSignT = {text: string; p: number; color?: string; dim?: number; spin?: number; dy?: number; dx?: number; w?: number; x?: number};
/** The entry lanes: names painted at the mouth; draw 0..1 draws them in. */
export const Lanes: React.FC<{names: string[]; draw?: number; flash?: Record<string, number>; only?: string[]; xs?: number[]}> = ({names, draw = 1, flash = {}, only, xs}) => (
  <g>
    {names.map((n, i) => {
      if (only && !only.includes(n)) return null;
      const p = clamp01(draw * names.length - i);
      if (p <= 0) return null;
      const cx = xs ? xs[i] : laneCx(i), x0 = cx - Y.laneW / 2;
      const fl = flash[n] || 0;
      return (
        <g key={n} opacity={p}>
          <rect x={x0} y={Y.laneTop} width={Y.laneW} height={(Y.H - Y.laneTop) * p} fill={rgba('#3a4352', 0.7)} />
          <line x1={x0} y1={Y.laneTop} x2={x0} y2={Y.H} stroke={rgba(Y.paint, 0.7)} strokeWidth={3} />
          <line x1={x0 + Y.laneW} y1={Y.laneTop} x2={x0 + Y.laneW} y2={Y.H} stroke={rgba(Y.paint, 0.7)} strokeWidth={3} />
          {/* the gap in the boundary wall */}
          <rect x={x0 + 2} y={Y.fence - 8} width={Y.laneW - 4} height={16} fill={rgba('#3a4352', 1)} />
          {/* painted arrow pointing in */}
          <path d={`M${cx},${Y.fence - 24} L${cx},${Y.laneTop + 28} M${cx - 12},${Y.laneTop + 42} L${cx},${Y.laneTop + 26} L${cx + 12},${Y.laneTop + 42}`} fill="none" stroke={fl > 0 ? rgba(Y.orange, 0.5 + 0.5 * fl) : rgba(Y.paint, 0.55)} strokeWidth={fl > 0 ? 6 : 4} strokeLinecap="round" />
          <text x={cx} y={Y.fence + 40} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={rgba(Y.paint, 0.9)}>{n}</text>
        </g>
      );
    })}
  </g>
);
export const laneIdx = (names: string[], n: string) => names.indexOf(n);

/** A traffic cone, top view: p drops it in, lift takes it up and out. */
export const Cone: React.FC<{x: number; y: number; p: number; lift?: number}> = ({x, y, p, lift = 0}) => {
  if (p <= 0 || lift >= 1) return null;
  const sc = lerp(1.7, 1, p) * lerp(1, 1.5, lift);
  return (
    <g transform={`translate(${x} ${y - lift * 90}) scale(${sc})`} opacity={Math.min(1, p * 2) * (1 - lift)}>
      <rect x={-20} y={-20} width={40} height={40} rx={5} fill="#2a2a2a" />
      <circle r={17} fill={Y.cone} />
      <circle r={11} fill="#f4f1e8" />
      <circle r={7} fill={Y.cone} />
      <circle r={3} fill="#a88a1f" />
    </g>
  );
};
/** A cone in each named lane (at the lane's mid-point). */
export const Cones: React.FC<{names: string[]; p: number; lift?: number; stagger?: number}> = ({names, p, lift = 0, stagger = 0.12}) => (
  <g>{names.map((n, i) => <Cone key={n} x={laneCx(i)} y={Y.laneTop + 34} p={clamp01((p - i * stagger) / (1 - stagger * (names.length - 1) || 1))} lift={clamp01((lift - i * stagger * 0.5) / (1 - stagger * 0.5 * (names.length - 1)))} />)}</g>
);

/** A sign bolted to the post at the left of lane i. spin (0..1) turns a drawn spanner once. */
export const LaneSign: React.FC<{i: number; sign: LaneSignT}> = ({i, sign}) => {
  const {text, p, color = Y.paint, dim = 0, spin, dx = 0, dy = 0, w = 96} = sign;
  if (p <= 0) return null;
  const px = (sign.x ?? laneCx(i)) - Y.laneW / 2 - 4 + dx, py = Y.laneTop - 4 + dy;
  return (
    <g transform={`translate(${px} ${py})`} opacity={Math.min(1, p * 1.4)}>
      <circle r={7} fill="#5b6270" />
      <g transform={`translate(0 ${-34 + (1 - p) * -20})`}>
        <rect x={-6} y={-20} width={w} height={38} rx={6} fill={color} stroke="#0d1117" strokeWidth={2.5} />
        {dim > 0 ? <rect x={-6} y={-20} width={w} height={38} rx={6} fill="#5b6270" opacity={dim * 0.8} /> : null}
        <circle cx={2} cy={-1} r={3.5} fill="#0d1117" opacity={0.6} />
        <text x={w / 2 + 2} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={21} fill="#0d1117">{text}</text>
      </g>
      {spin !== undefined && spin > 0 && spin < 1 ? <Spanner x={-2} y={-36} a={spin * 360} /> : null}
    </g>
  );
};
export const Spanner: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x={-4} y={-4} width={46} height={8} rx={4} fill="#c9d1d9" />
    <path d="M42,0 m-10,-12 a14,14 0 1,0 0,24 l4,-8 l8,0 l0,-8 l-8,0 z" fill="#c9d1d9" />
  </g>
);

/** A dashed arrow painted across the tarmac, revealed from its tail; stopAt cuts it short (0..1 of its length). */
export const PaintArrow: React.FC<{id: string; x1: number; y1: number; x2: number; y2: number; p: number; bend?: number; c?: string; w?: number; head?: boolean}> = ({id, x1, y1, x2, y2, p, bend = 0, c = Y.paint, w = 6, head = true}) => {
  if (p <= 0) return null;
  const L = Math.hypot(x2 - x1, y2 - y1) || 1;
  const cx = (x1 + x2) / 2 - ((y2 - y1) / L) * bend, cy = (y1 + y2) / 2 + ((x2 - x1) / L) * bend;
  const len = L + Math.abs(bend) * 0.8;
  const ang = Math.atan2(y2 - cy, x2 - cx) * 180 / Math.PI;
  const d = `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`;
  return (
    <g>
      <mask id={id} maskUnits="userSpaceOnUse" x={-500} y={-500} width={2000} height={2000}>
        <path d={d} fill="none" stroke="#fff" strokeWidth={w + 6} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} />
      </mask>
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray="18 12" strokeLinecap="round" mask={`url(#${id})`} opacity={0.9} />
      {head && p > 0.97 ? <polygon points="0,0 -24,-12 -24,12" fill={c} transform={`translate(${x2} ${y2}) rotate(${ang})`} opacity={0.9} /> : null}
    </g>
  );
};

// ================================================================ R4: the van
export type VanT = {x: number; y: number; r?: number; kind: Kind; name: string; prio?: number; doors?: number; light?: string; chit?: string | null;
  puff?: number; spin?: number; stick?: number; loopA?: number; awaitBadge?: number; sticker?: string; w?: number; l?: number; o?: number; waiting?: number; s?: number};
/** A van seen from above, nose down (r = 0), rear doors toward the back wall. doors 0..1 swings them open. */
export const Van: React.FC<VanT> = ({x, y, r = 0, kind, name, prio, doors = 0, light, chit, puff = 0, spin, stick = 0, loopA, awaitBadge = 0, sticker, w = Y.vanW, l = Y.vanL, o = 1, waiting = 0, s}) => {
  if (o <= 0) return null;
  const col = KIND[kind];
  const a = 162 * clamp01(doors);
  const lw = w / 2 - 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o}>
      {doors > 0 && light ? (
        <g opacity={clamp01(doors) * 0.85}>
          <defs><radialGradient id={`spill${name}${Math.round(x)}`} cx="50%" cy="100%" r="100%"><stop offset="0%" stopColor={light} stopOpacity={0.75} /><stop offset="100%" stopColor={light} stopOpacity={0} /></radialGradient></defs>
          <path d={`M${-w / 2 + 4},${-l / 2} L${-w * 0.95},${-l / 2 - 110} L${w * 0.95},${-l / 2 - 110} L${w / 2 - 4},${-l / 2} Z`} fill={`url(#spill${name}${Math.round(x)})`} />
        </g>
      ) : null}
      {/* shadow and body */}
      <rect x={-w / 2 + 5} y={-l / 2 + 7} width={w} height={l} rx={14} fill="rgba(0,0,0,0.35)" />
      <rect x={-w / 2} y={-l / 2} width={w} height={l} rx={14} fill={col} stroke={rgba('#000000', 0.45)} strokeWidth={3} />
      {/* cab and windscreen at the nose */}
      <rect x={-w / 2 + 7} y={l / 2 - 44} width={w - 14} height={22} rx={6} fill="#1b2430" />
      <rect x={-w / 2} y={l / 2 - 52} width={w} height={4} fill={rgba('#000000', 0.25)} />
      {chit ? (
        <g transform={`translate(0 ${l / 2 - 33})`}>
          <rect x={-w / 2 + 12} y={-9} width={w - 24} height={18} rx={2} fill="#f4f1e8" />
          <text x={0} y={5} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={12} fill="#0d1117">{chit}</text>
        </g>
      ) : null}
      {/* roof card */}
      <g transform={`translate(0 ${-l / 2 + 54})`}>
        <rect x={-w / 2 + 8} y={-34} width={w - 16} height={70} rx={9} fill={rgba('#ffffff', 0.16)} stroke={rgba('#000000', 0.25)} strokeWidth={2} />
        <text x={0} y={-6} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={s || (name.length > 8 ? 12 : name.length > 5 ? 15 : 19)} fill="#0d1117">{name}</text>
        {prio !== undefined ? (
          <g transform="translate(0 20)">
            <rect x={-19} y={-12} width={38} height={24} rx={7} fill={SER.prio[prio]} stroke="#0d1117" strokeWidth={2} />
            <text x={0} y={6} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={16} fill="#0d1117">p{prio}</text>
          </g>
        ) : null}
      </g>
      {spin !== undefined ? (
        <g transform={`translate(${w / 2 - 16} ${l / 2 - 70}) rotate(${spin})`}>
          <circle r={14} fill="#0d1117" opacity={0.8} />
          <path d="M8,-6 A10,10 0 1,0 9,4" fill="none" stroke={C.text} strokeWidth={3} />
          <polygon points="4,-11 12,-5 4,-1" fill={C.text} />
        </g>
      ) : null}
      {loopA !== undefined ? (
        <g transform={`translate(${-w / 2 + 16} ${l / 2 - 70})`}>
          <circle r={15} fill="#0d1117" opacity={0.85} />
          <g transform={`rotate(${loopA})`}><path d="M9,-7 A11,11 0 1,0 10,4" fill="none" stroke={C.gold} strokeWidth={3} /><polygon points="5,-12 13,-6 5,-2" fill={C.gold} /></g>
        </g>
      ) : null}
      {awaitBadge > 0 ? (
        <g transform={`translate(0 ${l / 2 + 22 + (1 - awaitBadge) * 16})`} opacity={awaitBadge}>
          <rect x={-36} y={-12} width={72} height={24} rx={7} fill={C.teal} stroke="#0d1117" strokeWidth={2} />
          <text x={0} y={6} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={15} fill="#0d1117">.await</text>
        </g>
      ) : null}
      {sticker ? (
        <g transform={`translate(0 ${-l / 2 + 108})`}>
          <rect x={-30} y={-11} width={60} height={22} rx={11} fill="#f4f1e8" stroke="#0d1117" strokeWidth={2} />
          <text x={0} y={6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={14} fill="#0d1117">{sticker}</text>
        </g>
      ) : null}
      {stick > 0 ? (
        <g opacity={stick} transform={`translate(0 ${-l / 2 + 110}) rotate(-28)`}>
          <rect x={-40} y={-6} width={80} height={12} rx={6} fill="#a0703c" stroke="#5a3a18" strokeWidth={2} />
          <rect x={-40} y={-6} width={14} height={12} rx={4} fill="#c9935a" />
          <circle cx={22} cy={0} r={3} fill="#5a3a18" />
        </g>
      ) : null}
      {/* rear doors, hinged at the rear corners */}
      <g transform={`translate(${-w / 2 + 1} ${-l / 2 + 2}) rotate(${-a})`}>
        <rect x={0} y={-3} width={lw} height={7} rx={2} fill={doors > 0.02 ? rgba('#0d1117', 0.9) : rgba('#000000', 0.4)} stroke={col} strokeWidth={doors > 0.02 ? 2 : 0} />
      </g>
      <g transform={`translate(${w / 2 - 1} ${-l / 2 + 2}) rotate(${a})`}>
        <rect x={-lw} y={-3} width={lw} height={7} rx={2} fill={doors > 0.02 ? rgba('#0d1117', 0.9) : rgba('#000000', 0.4)} stroke={col} strokeWidth={doors > 0.02 ? 2 : 0} />
      </g>
      {puff > 0 && puff < 1 ? [0, 1].map(k => {
        const q = clamp01(puff * 1.4 - k * 0.4);
        return q > 0 && q < 1 ? <circle key={k} cx={-w / 2 + 14 - q * 18} cy={-l / 2 - 6 - q * 30} r={6 + q * 12} fill={rgba('#c9d1d9', 0.45 * (1 - q))} /> : null;
      }) : null}
      {waiting > 0 ? (
        <g opacity={waiting} transform={`translate(0 ${l / 2 + 22})`}>
          <rect x={-42} y={-13} width={84} height={26} rx={8} fill={rgba('#0d1117', 0.85)} stroke={C.gold} strokeWidth={2} />
          <text x={0} y={6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={15} fill={C.gold}>waiting</text>
        </g>
      ) : null}
    </g>
  );
};

// ================================================================ smaller pieces
/** A paper chit; frank is the red franking mark across it. */
export const Chit: React.FC<{x: number; y: number; text?: string; r?: number; frank?: string; frankP?: number; cross?: number; o?: number; w?: number}> = ({x, y, text, r = 0, frank, frankP = 0, cross = 0, o = 1, w = 120}) => (
  o <= 0 ? null :
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o}>
    <rect x={-w / 2 + 3} y={-27} width={w} height={56} rx={3} fill="rgba(0,0,0,0.35)" />
    <rect x={-w / 2} y={-30} width={w} height={56} rx={3} fill="#f4f1e8" stroke="#bdb6a3" strokeWidth={1.5} />
    <path d={`M${-w / 2},-30 l10,0 l-10,10 z`} fill="#d8d1bd" />
    {text ? <text x={0} y={frank ? -8 : 6} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={20} fill="#0d1117">{text}</text> : null}
    {frank && frankP > 0 ? (
      <g opacity={frankP} transform={`rotate(-6) scale(${lerp(1.3, 1, frankP)})`}>
        <rect x={-w / 2 + 6} y={0} width={w - 12} height={22} rx={4} fill="none" stroke="#c6282b" strokeWidth={2.5} />
        <text x={0} y={17} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={16} fill="#c6282b">{frank}</text>
      </g>
    ) : null}
    {cross > 0 ? <g stroke={Y.red} strokeWidth={5} strokeLinecap="round" opacity={cross}><line x1={-w / 2 + 8} y1={-24} x2={-w / 2 + 8 + (w - 16) * cross} y2={-24 + 44 * cross} /><line x1={w / 2 - 8} y1={-24} x2={w / 2 - 8 - (w - 16) * cross} y2={-24 + 44 * cross} /></g> : null}
  </g>
);

/** A bay post with a slot; the laminated pass sits in it (out 0) or is drawn out (out 1). flip 0..1 turns it to its back. */
export const BayPass: React.FC<{x: number; y: number; name: string; out?: number; flip?: number; back?: string; s?: number; o?: number}> = ({x, y, name, out = 0, flip = 0, back = 'complete', s = 1, o = 1}) => {
  const fx = Math.abs(Math.cos(flip * Math.PI));
  const showBack = flip > 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {/* post */}
      <rect x={-8} y={-10} width={16} height={150} rx={4} fill="#5b6270" />
      <rect x={-46} y={-70} width={92} height={74} rx={8} fill="#2e3644" stroke="#5b6270" strokeWidth={3} />
      <rect x={-38} y={-62} width={76} height={10} rx={3} fill="#0d1117" />
      <text x={0} y={-8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={13} fill={rgba(Y.ink, 0.6)}>{out > 0.6 ? 'slot empty' : ''}</text>
      {out < 1 ? (
        <g transform={`translate(0 ${-57 - out * 110}) scale(${fx} 1)`} opacity={1 - clamp01((out - 0.7) / 0.3)}>
          <rect x={-34} y={-58} width={68} height={62} rx={6} fill={showBack ? '#d9f7ee' : '#eaf2ff'} stroke={showBack ? Y.mint : '#9fb6d9'} strokeWidth={3} />
          <rect x={-34} y={-58} width={68} height={62} rx={6} fill={rgba('#ffffff', 0.25)} />
          {showBack
            ? <text x={0} y={-22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={15} fill="#0d6b55">{back}</text>
            : <><text x={0} y={-36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={11} fill="#4a5a75">BAY PASS</text><text x={0} y={-12} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={19} fill="#0d1117">{name}</text></>}
        </g>
      ) : null}
    </g>
  );
};

/** A floodlight on the back wall over bay i; on 0..1 lights its cone. */
export const Floodlight: React.FC<{i: number; on: number; boost?: number}> = ({i, on, boost = 0}) => {
  const cx = bayCx(i);
  const k = clamp01(on + boost);
  return (
    <g>
      <defs><radialGradient id={`fl${i}`} cx="50%" cy="0%" r="100%"><stop offset="0%" stopColor="#fff6d8" stopOpacity={0.55} /><stop offset="100%" stopColor="#fff6d8" stopOpacity={0} /></radialGradient></defs>
      <path d={`M${cx - 20},${Y.bayTop} L${cx - 108},${Y.bayBot} L${cx + 108},${Y.bayBot} L${cx + 20},${Y.bayTop} Z`} fill={`url(#fl${i})`} opacity={k} />
      <rect x={cx - 22} y={-6} width={44} height={22} rx={6} fill="#4a5466" stroke="#0d1117" strokeWidth={2} />
      <rect x={cx - 16} y={8} width={32} height={8} rx={3} fill={k > 0.3 ? '#fff6d8' : '#3a4250'} opacity={0.4 + 0.6 * k} />
    </g>
  );
};

// ================================================================ motion
export type Key = {f: number; x: number; y: number; r?: number};
/** Position on a keyframed path at frame f (eased within each segment). */
export const keys = (f: number, ks: Key[]) => {
  if (f <= ks[0].f) return {x: ks[0].x, y: ks[0].y, r: ks[0].r ?? 0};
  for (let i = 1; i < ks.length; i++) {
    const a = ks[i - 1], b = ks[i];
    if (f <= b.f) {
      const t = (f - a.f) / Math.max(1, b.f - a.f);
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      return {x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), r: lerp(a.r ?? 0, b.r ?? 0, e)};
    }
  }
  const z = ks[ks.length - 1];
  return {x: z.x, y: z.y, r: z.r ?? 0};
};
/** A software van pulling in from the apron road (from the left or right edge) and reversing into a bay slot. */
export const pullIn = (f0: number, x: number, y = Y.dockY, side: -1 | 1 = -1, dur = 36, apron = 390): Key[] => [
  {f: f0, x: side < 0 ? -160 : Y.W + 160, y: apron, r: side < 0 ? -90 : 90},
  {f: f0 + dur * 0.5, x: x + side * 70, y: apron, r: side < 0 ? -90 : 90},
  {f: f0 + dur * 0.72, x, y: apron - 70, r: 0},
  {f: f0 + dur, x, y, r: 0},
];
/** Driving out of a bay, nose first, and away along the apron road. */
export const pullOut = (f0: number, x: number, y = Y.dockY, side: -1 | 1 = 1, dur = 34, apron = 390): Key[] => [
  {f: f0, x, y, r: 0},
  {f: f0 + dur * 0.35, x, y: apron - 60, r: 0},
  {f: f0 + dur * 0.55, x: x + side * 70, y: apron, r: side < 0 ? 90 : -90},
  {f: f0 + dur, x: side < 0 ? -200 : Y.W + 200, y: apron, r: side < 0 ? 90 : -90},
];
/** A hardware van along the road, swinging into lane i and reversing up it to (x, y). */
export const viaLane = (f0: number, lx: number, x: number, y: number, dur = 44): Key[] => [
  {f: f0, x: -160, y: Y.fence + 40, r: -90},
  {f: f0 + dur * 0.35, x: lx - 90, y: Y.fence + 40, r: -90},
  {f: f0 + dur * 0.55, x: lx, y: Y.fence - 20, r: 0},
  {f: f0 + dur, x, y, r: 0},
];
export const outLane = (f0: number, lx: number, x: number, y: number, dur = 36): Key[] => [
  {f: f0, x, y, r: 0},
  {f: f0 + dur * 0.45, x: lx, y: Y.fence - 20, r: 0},
  {f: f0 + dur * 0.65, x: lx + 90, y: Y.fence + 40, r: -90},
  {f: f0 + dur, x: Y.W + 220, y: Y.fence + 40, r: -90},
];
/** Only the bay labels, for drawing over an effect layer. */
export const BayLabels: React.FC<{only?: number[]}> = ({only = [0, 1, 2, 3]}) => (
  <g>{only.map(i => <text key={i} x={bayX(i) + Y.bayW / 2} y={Y.bayBot - 16} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={23} fill={rgba(Y.paint, 0.85)} letterSpacing={1}>priority {i}</text>)}</g>
);
