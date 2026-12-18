// The Key Comes Back: a seed vault. Cold rooms with a jar in each; one key per room, on a spring cord fixed beside its
// door, so the cord always pulls the key home. Keepers in coats are the threads, in the thread colours.
// Drawings only: each takes its state as props computed from the frame (useS in the scenes).
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {monoStack} from './palette';
import {paintRust} from './rustkit';

export const mono = monoStack(MONO);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };
/** 0..1 between frames a and b, smoothed. */
export const seg = (f: number, a: number, b: number) => smooth((f - a) / Math.max(1, b - a));
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl01(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
/** A damped bounce: 0 at t=0, settles at 1, overshooting `over` once. */
export const bounce = (t: number, over = 0.18, k = 2.2) => t <= 0 ? 0 : 1 - Math.exp(-5 * t) * Math.cos(k * Math.PI * t) * (1 - over * 0) ;
/** An id for gradients and clips that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');
export type Pt = [number, number];

// colours of the vault
export const V = {
  wall: '#27313e', wallD: '#1c242f', wallL: '#344152', floor: '#1e252e', floorL: '#2b3440', ceil: '#161c24',
  steel: '#b9c4d0', steelD: '#7e8a99', steelL: '#e3e9ef', frame: '#5d6876', frameD: '#3c4551',
  glass: '#0f1822', warm: '#f6c77e', warmD: '#b9824a', cold: '#8fb8d8',
  brass: '#d7a640', brassL: '#f4d27a', brassD: '#8c6a22', cord: '#c24f45', cordL: '#ee8f84', cordD: '#6e2620',
  wood: '#a7774a', woodL: '#c99a68', woodD: '#6e4a2c', seed: '#c99b55', seedD: '#7d5a2c', paper: '#eadfc4', paperD: '#c9b994', ink: '#2c2620',
  skin: '#d6b08e', boot: '#2a2420', glove: '#2b2e36', trouser: '#2f3440',
};

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; rot?: number; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, rot, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} letterSpacing={ls} transform={rot ? `rotate(${rot},${x},${y})` : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
);

// ------------------------------------------------------------------------------------------------ the key and its cord
/** The brass key, its ring centred at (0,0), hanging straight down. Drawn in its own units (about 150 long). */
export const KeyShape: React.FC<{tag?: React.ReactNode; tagTurn?: number; name?: string}> = ({tag, tagTurn = 1, name}) => (
  <g>
    {/* ring (bow) */}
    <circle cx={0} cy={0} r={27} fill={V.brassD} />
    <circle cx={0} cy={0} r={24} fill={V.brass} />
    <circle cx={0} cy={0} r={11} fill="#0d1117" />
    <path d="M-20,-12 A24,24 0 0 1 12,-21" stroke={V.brassL} strokeWidth={5} fill="none" strokeLinecap="round" />
    {/* collar and shank */}
    <rect x={-13} y={20} width={26} height={12} rx={4} fill={V.brassD} />
    <rect x={-8} y={30} width={16} height={92} rx={4} fill={V.brass} />
    <rect x={-8} y={30} width={6} height={92} rx={3} fill={V.brassL} opacity={0.75} />
    <rect x={3} y={30} width={5} height={92} rx={2} fill={V.brassD} opacity={0.6} />
    {/* bit */}
    <path d="M8,96 L34,96 L34,104 L26,104 L26,112 L34,112 L34,124 L8,124 Z" fill={V.brass} stroke={V.brassD} strokeWidth={2.5} strokeLinejoin="round" />
    {name ? <g transform="translate(0,62)"><rect x={-44} y={-20} width={88} height={40} rx={8} fill="#101216" stroke={C.gold} strokeWidth={3} /><Tx x={0} y={9} s={26} m c={C.gold}>{name}</Tx></g> : null}
    {tag ? <g transform={`translate(-6,8) scale(${tagTurn},1)`}>{tag}</g> : null}
  </g>
);

/** Points of a coiled cord along a polyline. The coils stretch out (amplitude falls) as the cord gets longer than its rest
    length; `sag` makes a stretched-but-not-taut cord droop. Returns an SVG path. */
const coilPath = (pts: Pt[], amp: number, n: number, sag: number) => {
  const segs: {a: Pt; b: Pt; L: number}[] = [];
  let total = 0;
  for (let i = 0; i + 1 < pts.length; i++) { const L = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); segs.push({a: pts[i], b: pts[i + 1], L}); total += L; }
  if (total < 1) return '';
  const N = Math.max(60, Math.round(n * 14));
  let d = '';
  for (let k = 0; k <= N; k++) {
    const t = k / N; let at = t * total, i = 0;
    while (i < segs.length - 1 && at > segs[i].L) { at -= segs[i].L; i++; }
    const s = segs[i], u = s.L ? at / s.L : 0;
    const tx = (s.b[0] - s.a[0]) / (s.L || 1), ty = (s.b[1] - s.a[1]) / (s.L || 1);
    const nx = -ty, ny = tx;
    const ph = 2 * Math.PI * n * t;
    const fade = Math.min(1, t * 10, (1 - t) * 10); // the coil starts and ends on the axis
    const x = s.a[0] + (s.b[0] - s.a[0]) * u + (tx * Math.cos(ph) * 0.55 + nx * Math.sin(ph)) * amp * fade;
    const y = s.a[1] + (s.b[1] - s.a[1]) * u + (ty * Math.cos(ph) * 0.55 + ny * Math.sin(ph)) * amp * fade + sag * 4 * t * (1 - t);
    d += (k ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
  }
  return d;
};
/** Length of a polyline. */
export const plen = (pts: Pt[]) => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

/** The spring cord from its reel (pts[0]) through any waypoints to the key's ring (last point). The coils are bunched
    when the key is home and drawn out nearly straight when it's far: `rest` is the length at which the coil is relaxed.
    s scales the cord's thickness. */
export const Cord: React.FC<{pts: Pt[]; rest?: number; s?: number; coils?: number; o?: number; taut?: number}> = ({pts, rest = 70, s = 1, coils = 16, o = 1, taut}) => {
  const L = plen(pts);
  const stretch = L / rest;
  const amp = (taut !== undefined ? lerp(9, 1.3, taut) : Math.max(1.3, 9 * Math.min(1, Math.pow(1 / Math.max(1, stretch), 0.75)))) * s;
  const sag = 0;
  const d = coilPath(pts, amp, coils * Math.min(1, 0.55 + 0.45 * Math.min(4, stretch) / 4) * (L < rest * 0.9 ? 0.8 : 1), sag);
  return (
    <g opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={V.cordD} strokeWidth={6.5 * s} />
      <path d={d} stroke={V.cord} strokeWidth={4.2 * s} />
      <path d={d} stroke={V.cordL} strokeWidth={1.4 * s} opacity={0.8} transform={`translate(${-0.8 * s},${-1 * s})`} />
    </g>
  );
};

/** The plate beside a door: a steel plate with a hook at the top and the cord's reel at the bottom. Hook at (x, y). */
export const PLATE = {hookDy: 0, reelDx: -22, reelDy: 150};
export const Plate: React.FC<{x: number; y: number; s?: number; label?: string; glow?: number}> = ({x, y, s = 1, label, glow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow > 0 ? <rect x={-62} y={-50} width={124} height={250} rx={22} fill={C.gold} opacity={0.18 * glow} /> : null}
    <rect x={-46} y={-34} width={92} height={222} rx={12} fill={V.steelD} />
    <rect x={-42} y={-30} width={84} height={214} rx={10} fill={V.steel} />
    <rect x={-42} y={-30} width={84} height={18} rx={9} fill={V.steelL} opacity={0.7} />
    {[[-30, -18], [30, -18], [-30, 172], [30, 172]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={4} fill={V.steelD} />)}
    {/* hook */}
    <path d="M-4,-14 L-4,6 Q-4,16 6,16 Q14,16 14,8" stroke="#4b5462" strokeWidth={7} fill="none" strokeLinecap="round" />
    <circle cx={-4} cy={-14} r={6} fill="#4b5462" />
    {/* reel housing */}
    <circle cx={-22} cy={150} r={24} fill="#4b5462" />
    <circle cx={-22} cy={150} r={18} fill="#69737f" />
    <circle cx={-22} cy={150} r={6} fill="#2a3038" />
    {label ? <Tx x={0} y={112} s={22} m c="#3b4350">{label}</Tx> : null}
  </g>
);

/** The whole key on its cord. hook: where the key hangs when home; key: where its ring is now; via: points the cord passes
    (under a door, round a corner); rot: the key's swing in degrees. */
export const KeyOnCord: React.FC<{hook: Pt; key0: Pt; via?: Pt[]; rot?: number; s?: number; ks?: number; tag?: React.ReactNode; tagTurn?: number; name?: string; hideKey?: boolean; o?: number}> =
  ({hook, key0, via = [], rot = 0, s = 1, ks, tag, tagTurn, name, hideKey, o = 1}) => {
    const reel: Pt = [hook[0] + PLATE.reelDx * s, hook[1] + PLATE.reelDy * s];
    const ring: Pt = key0;
    return (
      <g opacity={o}>
        <Cord pts={[reel, ...via, ring]} rest={150 * s} s={s} />
        {hideKey ? null : <g transform={`translate(${ring[0]},${ring[1]}) rotate(${rot}) scale(${ks ?? s})`}><KeyShape tag={tag} tagTurn={tagTurn} name={name} /></g>}
      </g>
    );
  };

// ------------------------------------------------------------------------------------------------ the jar
/** A seed jar, bottom centre at (x, y), about 150·s tall. label: what its paper label says. */
export const Jar: React.FC<{x: number; y: number; s?: number; label?: React.ReactNode; lc?: string; ls?: number; rot?: number; o?: number; lid?: string; wheel?: React.ReactNode; seeds?: number; children?: React.ReactNode}> =
  ({x, y, s = 1, label, lc = V.ink, ls = 46, rot = 0, o = 1, lid = V.brass, wheel, seeds = 1, children}) => (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={2} rx={66} ry={9} fill="#000" opacity={0.35} />
      {/* glass body */}
      <path d="M-58,-6 Q-62,-120 -48,-132 L48,-132 Q62,-120 58,-6 Q56,4 44,4 L-44,4 Q-56,4 -58,-6 Z" fill="#a9c9d6" fillOpacity={0.22} stroke="#cfe4ec" strokeOpacity={0.7} strokeWidth={3} />
      {/* seeds */}
      {seeds > 0 ? <path d={`M-54,-6 L-55,${-6 - 74 * seeds} Q0,${-18 - 74 * seeds} 55,${-4 - 74 * seeds} L54,-6 Q52,0 44,0 L-44,0 Q-52,0 -54,-6 Z`} fill={V.seed} /> : null}
      {seeds > 0 ? Array.from({length: 26}, (_, i) => { const px = -46 + rnd('jx' + i) * 92, py = -10 - rnd('jy' + i) * 70 * seeds; return <ellipse key={i} cx={px} cy={py} rx={5} ry={3.2} transform={`rotate(${rnd('jr' + i) * 180},${px},${py})`} fill={V.seedD} opacity={0.7} />; }) : null}
      <path d="M-44,-124 Q-52,-70 -46,-14" stroke="#fff" strokeOpacity={0.45} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* neck and lid */}
      <rect x={-50} y={-146} width={100} height={18} rx={5} fill="#cfe4ec" fillOpacity={0.35} />
      <rect x={-54} y={-170} width={108} height={28} rx={7} fill={dk(lid, 0.3)} />
      <rect x={-54} y={-170} width={108} height={12} rx={6} fill={lid} />
      {Array.from({length: 9}, (_, i) => <line key={i} x1={-46 + i * 11.5} y1={-160} x2={-46 + i * 11.5} y2={-144} stroke={dk(lid, 0.45)} strokeWidth={2} />)}
      {/* label */}
      {label !== undefined ? <g>
        <rect x={-44} y={-104} width={88} height={62} rx={5} fill={V.paper} stroke={V.paperD} strokeWidth={2} />
        <text x={0} y={-73 + ls * 0.36} fontFamily={mono} fontSize={ls} fontWeight={700} fill={lc} textAnchor="middle">{label}</text>
      </g> : null}
      {wheel}
      {children}
    </g>
  );

// ------------------------------------------------------------------------------------------------ keepers
const joint = (a: Pt, b: Pt, l1: number, l2: number, bend: number): Pt => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), u: Pt = [dx / d, dy / d];
  return [a[0] + u[0] * k - u[1] * h * bend, a[1] + u[1] * k + u[0] * h * bend];
};
const reach = (a: Pt, b: Pt, m: number): Pt => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy); return d <= m ? b : [a[0] + dx / d * m, a[1] + dy / d * m]; };
export type KeeperProps = {x: number; y: number; s?: number; flip?: boolean; color?: string; lean?: number; hand?: Pt; hand2?: Pt; walk?: number; o?: number; dim?: number; noShadow?: boolean; hood?: boolean; over?: React.ReactNode; held?: React.ReactNode};
/** A vault keeper in a long padded coat with a fur-trimmed hood, side view facing right, 400·s tall, feet at (x, y).
    hand / hand2: near and far hand targets in the figure's own units (feet at 0,0, up is negative). walk: phase in radians.
    held is drawn at the near hand (in figure units, origin at the hand). dim darkens the whole figure (0..1). */
export const Keeper: React.FC<KeeperProps> = ({x, y, s = 1, flip, color = C.orange, lean = 0, hand, hand2, walk, o = 1, dim = 0, noShadow, hood = true, over, held}) => {
  const rad = lean * Math.PI / 180, rot = (p: Pt): Pt => [p[0] * Math.cos(rad) - p[1] * Math.sin(rad), p[0] * Math.sin(rad) + p[1] * Math.cos(rad)];
  const bob = walk === undefined ? 0 : -Math.abs(Math.cos(walk)) * 6;
  const hip: Pt = [0, -186 + bob];
  const up = (p: Pt): Pt => { const q = rot(p); return [hip[0] + q[0], hip[1] + q[1]]; };
  const sh = up([2, -112]), hd = up([12, -172]);
  const sw = walk === undefined ? 0 : Math.sin(walk), cw = walk === undefined ? 0 : Math.cos(walk);
  const fN: Pt = walk === undefined ? [-22, 0] : [sw * 58, -Math.max(0, cw) * 18];
  const fF: Pt = walk === undefined ? [30, 0] : [-sw * 58, -Math.max(0, -cw) * 18];
  const D = (c: string) => mix(c, '#0b0e13', dim);
  const coat = D(color), coatD = D(dk(color, 0.32)), coatL = D(lt(color, 0.12)), fur = D('#d9d2c4'), furD = D('#a59d8f');
  const hN: Pt = hand ?? (walk === undefined ? [sh[0] - 4, sh[1] + 140] : [sh[0] - sw * 44 + 12, sh[1] + 130]);
  const hF: Pt = hand2 ?? (walk === undefined ? [sh[0] + 24, sh[1] + 138] : [sh[0] + sw * 44 + 12, sh[1] + 130]);
  const leg = (f: Pt, c: string) => {
    const k = joint(hip, [f[0], f[1] - 16], 92, 90, -1);
    return <g><path d={`M${hip[0]},${hip[1]} L${k[0]},${k[1]} L${f[0]},${f[1] - 22}`} stroke={c} strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M${f[0] - 20},${f[1]} L${f[0] - 20},${f[1] - 44} L${f[0] + 16},${f[1] - 44} L${f[0] + 20},${f[1] - 20} Q${f[0] + 44},${f[1] - 18} ${f[0] + 44},${f[1]} Z`} fill={D(V.boot)} />
      <rect x={f[0] - 22} y={f[1] - 6} width={68} height={8} rx={3} fill={D('#15110e')} /></g>;
  };
  const arm = (h0: Pt, c: string, far?: boolean) => {
    const a: Pt = [sh[0] + (far ? 10 : -6), sh[1] + 14], h = reach(a, h0, 152), e = joint(a, h, 80, 76, 1);
    const an = Math.atan2(h[1] - e[1], h[0] - e[0]);
    return <g><path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0] - 12 * Math.cos(an)},${h[1] - 12 * Math.sin(an)}`} stroke={c} strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M${h[0] - 16 * Math.cos(an)},${h[1] - 16 * Math.sin(an)} L${h[0] - 4 * Math.cos(an)},${h[1] - 4 * Math.sin(an)}`} stroke={furD} strokeWidth={30} strokeLinecap="round" />
      <circle cx={h[0]} cy={h[1]} r={15} fill={D(far ? dk(V.glove, 0.2) : V.glove)} /></g>;
  };
  // the coat: shoulders to just above the knee, flared
  const c1 = up([-36, -120]), c2 = up([34, -122]), c3 = up([52, 70]), c4 = up([-46, 72]), nk = up([4, -132]), ch = up([46, -60]);
  const hn = hN, hf = hF;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      {noShadow ? null : <ellipse cx={6} cy={2} rx={86} ry={10} fill="#000" opacity={0.32} />}
      {leg(fF, D(dk(V.trouser, 0.2)))}{arm(hf, coatD, true)}{leg(fN, D(V.trouser))}
      <path d={`M${c1[0]},${c1[1]} Q${nk[0]},${nk[1] - 12} ${c2[0]},${c2[1]} Q${ch[0]},${ch[1]} ${c3[0]},${c3[1]} L${c4[0]},${c4[1]} Z`} fill={coat} stroke={coat} strokeWidth={14} strokeLinejoin="round" />
      {/* quilting, the front edge, a pocket */}
      {[-70, -20, 30].map(v => { const a = up([-40, v]), b = up([44, v + 4]); return <path key={v} d={`M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${(a[1] + b[1]) / 2 + 8} ${b[0]},${b[1]}`} stroke={coatD} strokeWidth={4} fill="none" opacity={0.7} />; })}
      <path d={`M${up([18, -120]).join(',')} L${c2.join(',')} Q${ch.join(',')} ${c3.join(',')} L${up([20, 72]).join(',')} Z`} fill="#fff" opacity={0.1} />
      <path d={`M${up([30, -112]).join(',')} Q${up([42, -30]).join(',')} ${up([40, 70]).join(',')}`} stroke={coatD} strokeWidth={5} fill="none" />
      <rect x={up([-10, 10])[0]} y={up([-10, 10])[1]} width={30} height={8} rx={3} fill={coatD} transform={`rotate(${lean},${up([-10, 10])[0]},${up([-10, 10])[1]})`} />
      <path d={`M${c4[0]},${c4[1]} L${c3[0]},${c3[1]}`} stroke={coatL} strokeWidth={10} strokeLinecap="round" />
      {/* head in a hood */}
      <g transform={`translate(${hd[0]},${hd[1]}) rotate(${lean * 0.6})`}>
        <path d="M-6,30 L4,30 L4,46 L-6,46 Z" fill={D(dk(V.skin, 0.2))} />
        <path d="M-22,-8 C-22,-34 24,-36 27,-8 L37,8 L28,12 C29,28 14,34 0,33 C-18,32 -23,16 -22,-8 Z" fill={D(V.skin)} />
        <path d="M20,-6 L34,8 L26,10 Z" fill={D(dk(V.skin, 0.12))} />
        {hood ? <><path d="M-40,-4 C-46,-58 34,-64 36,-14 C30,-34 -6,-40 -18,-14 C-24,2 -22,30 -10,44 L-30,40 C-42,26 -42,10 -40,-4 Z" fill={coat} />
          <path d="M36,-14 C33,-34 -4,-42 -18,-14 C-26,4 -22,30 -10,44" stroke={fur} strokeWidth={11} fill="none" strokeLinecap="round" />
          <path d="M34,-16 C30,-30 4,-38 -12,-20" stroke={furD} strokeWidth={4} fill="none" opacity={0.6} /></> : null}
      </g>
      {held ? <g transform={`translate(${hn[0]},${hn[1]})`}>{held}</g> : null}
      {arm(hn, coatL)}{over}
    </g>
  );
};

/** A walking keeper between two points: phase from the distance walked, so the feet don't slide. */
export const walkPhase = (dist: number, s = 1) => dist / (s * 58) * 1.0;

// ------------------------------------------------------------------------------------------------ the cold room (front view)
export type RoomProps = {
  x: number; y: number; s?: number;       // the door's bottom-left corner on the floor line, and scale (door is 220·s by 380·s)
  open?: number;                           // 0 shut .. 1 swung open inward
  lit?: number;                            // light inside, seen through the glass and the doorway (0 cold .. 1 warm)
  door?: string;                           // lettering on the door
  jar?: React.ReactNode;                   // what stands on the shelf (in room units: shelf top at (110, -150))
  inside?: React.ReactNode;                // drawn in the doorway, behind the frame (room units)
  glass?: boolean;                         // the glass panel (default true)
  plate?: boolean; plateX?: number;        // the key plate beside the door (default true, 300 units right of the door's left edge)
  wall?: boolean;
  plain?: boolean;                         // an ordinary wooden store-room door: no lock, no glass
  hollow?: boolean;                        // leave the room behind the doorway undrawn (for effects drawn underneath)
};
/** The door's useful points, in frame coordinates: hook (where the key hangs), keyhole, glass centre, doorway centre. */
export const roomPts = (x: number, y: number, s = 1, plateX = 300) => ({
  hook: [x + plateX * s, y - 250 * s] as Pt, keyhole: [x + 190 * s, y - 180 * s] as Pt, glass: [x + 110 * s, y - 270 * s] as Pt,
  sill: [x + 110 * s, y] as Pt, gap: [x + 214 * s, y - 6 * s] as Pt, w: 220 * s, h: 380 * s,
});
export const Room: React.FC<RoomProps> = ({x, y, s = 1, open = 0, lit = 0, door, jar, inside, glass = true, plate = true, plateX = 300, wall, plain, hollow}) => {
  const id = useUid();
  const W = 220, Hh = 380, inner = mix('#121821', '#4a3520', lit), innerL = mix('#1a2330', V.warm, lit * 0.75);
  const sw = 1 - 0.86 * smooth(open); // the door's apparent width as it swings in
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <clipPath id={id + 'c'}><rect x={0} y={-Hh} width={W} height={Hh} /></clipPath>
        <radialGradient id={id + 'g'} cx={0.5} cy={0.35} r={0.8}><stop offset="0" stopColor={innerL} /><stop offset="1" stopColor={inner} /></radialGradient>
      </defs>
      {wall ? <rect x={-60} y={-Hh - 60} width={W + 120 + (plate ? 160 : 0)} height={Hh + 60} fill={V.wall} /> : null}
      {/* the room behind the doorway */}
      <g clipPath={`url(#${id}c)`}>
        {hollow ? null : <>
        <rect x={0} y={-Hh} width={W} height={Hh} fill={`url(#${id}g)`} />
        <path d={`M0,0 L40,-40 L${W - 40},-40 L${W},0 Z`} fill={dk(inner, 0.3)} />
        <rect x={34} y={-152} width={W - 68} height={12} fill={mix('#3a4350', V.woodD, lit)} />
        <g transform="translate(110,-152)">{jar}</g></>}
        {inside}
      </g>
      {/* frame */}
      <path d={`M-18,0 L-18,${-Hh - 18} L${W + 18},${-Hh - 18} L${W + 18},0 L${W},0 L${W},${-Hh} L0,${-Hh} L0,0 Z`} fill={plain ? V.woodD : V.frame} />
      <path d={`M-18,${-Hh - 18} L${W + 18},${-Hh - 18} L${W + 18},${-Hh - 10} L-18,${-Hh - 10} Z`} fill={lt(V.frame, 0.2)} />
      {/* the door, hinged on its left edge */}
      <g transform={`scale(${sw},1)`}>
        {plain ? <g>
          <rect x={0} y={-Hh} width={W} height={Hh} fill={mix(V.wood, '#4a3322', 1 - sw)} />
          {[0, 1, 2, 3].map(i => <rect key={i} x={6 + i * 53} y={-Hh + 6} width={3} height={Hh - 12} fill={V.woodD} opacity={0.6} />)}
          <rect x={16} y={-Hh + 40} width={W - 32} height={14} fill={V.woodD} opacity={0.7} /><rect x={16} y={-60} width={W - 32} height={14} fill={V.woodD} opacity={0.7} />
          <circle cx={186} cy={-190} r={11} fill="#3a2a1c" />
        </g> : <>
        <rect x={0} y={-Hh} width={W} height={Hh} fill={mix(V.steel, '#5b6573', 1 - sw)} />
        {Array.from({length: 7}, (_, i) => <rect key={i} x={10} y={-Hh + 24 + i * 50} width={W - 20} height={6} fill={V.steelD} opacity={0.45} />)}
        <rect x={0} y={-Hh} width={10} height={Hh} fill={V.steelD} opacity={0.6} />
        {glass && !plain ? <g>
          <rect x={56} y={-332} width={108} height={124} rx={8} fill={V.frameD} />
          <rect x={62} y={-326} width={96} height={112} rx={6} fill={mix(V.glass, '#6b4c2a', lit * 0.85)} />
          {/* the shelf and jar seen through the glass */}
          <rect x={64} y={-238} width={92} height={6} fill={mix('#2c3542', V.woodD, lit)} />
          <g transform="translate(110,-238) scale(0.42)">{jar}</g>
          <path d="M68,-224 L104,-322 L120,-322 L84,-224 Z" fill="#fff" opacity={0.08} />
        </g> : null}
        {/* handle and lock */}
        {plain ? null : <>
        <rect x={172} y={-214} width={18} height={70} rx={8} fill="#4b5462" />
        <circle cx={190} cy={-180} r={10} fill="#2b3038" /><rect x={187} y={-180} width={6} height={14} rx={2} fill="#2b3038" /></>}
        </>}
        {door ? <text x={110} y={-150} fontFamily={mono} fontSize={door.length > 3 ? 34 : 54} fontWeight={700} fill="#3b4350" textAnchor="middle">{door}</text> : null}
      </g>
      {plate ? <Plate x={plateX} y={-250} /> : null}
    </g>
  );
};

/** A stretch of the vault's corridor wall and floor, front view. Floor line at y. */
export const Wall: React.FC<{y?: number; x0?: number; x1?: number; top?: number; light?: number}> = ({y = 900, x0 = -80, x1 = 2000, top = -80, light = 1}) => (
  <g>
    <rect x={x0} y={top} width={x1 - x0} height={y - top} fill={V.wall} />
    {Array.from({length: Math.ceil((x1 - x0) / 160) + 1}, (_, i) => <rect key={i} x={x0 + i * 160} y={top} width={3} height={y - top} fill={V.wallD} opacity={0.7} />)}
    <rect x={x0} y={y - 70} width={x1 - x0} height={70} fill={V.wallD} />
    <rect x={x0} y={y - 74} width={x1 - x0} height={6} fill={V.wallL} />
    <rect x={x0} y={y} width={x1 - x0} height={300} fill={V.floor} />
    <rect x={x0} y={y} width={x1 - x0} height={5} fill={V.floorL} />
    {light > 0 ? <rect x={x0} y={top} width={x1 - x0} height={y - top} fill={V.cold} opacity={0.04 * light} /> : null}
  </g>
);

// ------------------------------------------------------------------------------------------------ walking
/** Where a walker is at frame f, from keyframes [frame, x]: eased between keys, with a gait phase from the distance. */
export const walker = (f: number, keys: [number, number][], s = 1) => {
  let x = keys[0][1], dist = 0, moving = false;
  for (let i = 0; i + 1 < keys.length; i++) {
    const [f0, x0] = keys[i], [f1, x1] = keys[i + 1];
    if (f <= f0) break;
    const t = cl01((f - f0) / Math.max(1, f1 - f0)), e = smooth(t);
    x = x0 + (x1 - x0) * e; dist += Math.abs(x1 - x0) * e;
    if (t > 0 && t < 1 && x1 !== x0) moving = true;
    if (f < f1) break;
  }
  return {x, walk: moving ? dist / (38 * s) : undefined};
};
/** A point in figure units on a keeper, in frame coordinates. */
export const onFig = (x: number, y: number, s: number, p: Pt, flip?: boolean): Pt => [x + (flip ? -1 : 1) * p[0] * s, y + p[1] * s];

// ------------------------------------------------------------------------------------------------ seeds and the planting board
/** One seed, centred at (x, y), about 46·s long. */
export const Seed: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; c?: string}> = ({x, y, s = 1, rot = 0, o = 1, c = V.seed}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <ellipse cx={2} cy={4} rx={23} ry={12} fill="#000" opacity={0.25} />
    <path d="M-23,0 C-18,-14 12,-15 23,0 C12,15 -18,14 -23,0 Z" fill={c} />
    <path d="M-18,-3 C-10,-10 8,-11 18,-2" stroke={lt(c, 0.35)} strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d="M-20,1 C-6,5 8,5 21,1" stroke={dk(c, 0.35)} strokeWidth={2} fill="none" />
  </g>
);
/** A wooden planting board with n holes in a row; (x, y) is its top-left. holeX(i) gives a hole's centre. */
export const BOARD = {w: 1000, h: 190, pad: 70};
export const holeAt = (x: number, y: number, i: number, n = 10): Pt => [x + BOARD.pad + i * (BOARD.w - 2 * BOARD.pad) / (n - 1), y + BOARD.h * 0.5];
export const PlantingBoard: React.FC<{x: number; y: number; n?: number; o?: number; children?: React.ReactNode}> = ({x, y, n = 10, o = 1, children}) => (
  <g opacity={o}>
    <rect x={x + 8} y={y + 14} width={BOARD.w} height={BOARD.h} rx={18} fill="#000" opacity={0.35} />
    <rect x={x} y={y} width={BOARD.w} height={BOARD.h} rx={18} fill={V.woodD} />
    <rect x={x} y={y} width={BOARD.w} height={BOARD.h - 14} rx={18} fill={V.wood} />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M${x + 20},${y + 22 + i * 17} C${x + 300},${y + 18 + i * 17 + 6 * rnd('b' + i)} ${x + 700},${y + 28 + i * 17 - 6 * rnd('c' + i)} ${x + BOARD.w - 20},${y + 22 + i * 17}`} stroke={V.woodD} strokeOpacity={0.35} strokeWidth={2} fill="none" />)}
    <rect x={x} y={y} width={BOARD.w} height={8} rx={4} fill={V.woodL} opacity={0.7} />
    {Array.from({length: n}, (_, i) => { const [hx, hy] = holeAt(x, y, i, n); return <g key={i}><ellipse cx={hx} cy={hy} rx={34} ry={26} fill="#2a1a0e" /><ellipse cx={hx} cy={hy + 4} rx={28} ry={18} fill="#160d07" /><path d={`M${hx - 33},${hy + 4} A34,26 0 0 0 ${hx + 33},${hy + 4}`} stroke={V.woodL} strokeWidth={3} fill="none" opacity={0.6} /></g>; })}
    {children}
  </g>
);

// ------------------------------------------------------------------------------------------------ the corridor in perspective
/** One-point perspective of the corridor. World units: x across (walls at ±300), y down (floor +170, ceiling -150),
    z away from the camera. */
export const P3 = {f: 800, vx: 960, vy: 470, wall: 300, floor: 170, ceil: -150};
export const proj = (X: number, Y: number, Z: number): Pt => [P3.vx + P3.f * X / Z, P3.vy + P3.f * Y / Z];
/** An affine transform for drawing on a side wall near (Z, Y): local x runs deeper, local y runs down, unit px = u world units. */
export const wallAffine = (side: 1 | -1, Z: number, Y: number, u = 1) => {
  const X = side * P3.wall, [ex, ey] = proj(X, Y, Z);
  // local x runs towards the camera on the right wall (so the drawing isn't mirrored), deeper on the left wall
  const dz = side === 1 ? -u : u;
  return [(-P3.f * X / (Z * Z)) * dz, (-P3.f * Y / (Z * Z)) * dz, 0, (P3.f / Z) * u, ex, ey];
};
export const wallMatrix = (side: 1 | -1, Z: number, Y: number, u = 1) => `matrix(${wallAffine(side, Z, Y, u).join(',')})`;
export const applyM = (m: number[], p: Pt): Pt => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]];
export const DOORS_Z = [420, 760, 1100, 1440, 1780, 2120];
/** The corridor: floor, walls, ceiling lamps (lights[i] 0..1 per lamp), doors on both sides. */
export const Corridor: React.FC<{lights?: number[]; dim?: number}> = ({lights = [1, 1, 1, 1, 1, 1], dim = 0}) => {
  const id = useUid();
  const q = (pts: [number, number, number][]) => pts.map(p => proj(...p).join(',')).join(' ');
  const W = P3.wall, F = P3.floor, Cc = P3.ceil, zN = 200, zF = 4000;
  const glow = lights.reduce((a, b) => a + b, 0) / lights.length;
  return (
    <g>
      <defs>
        <linearGradient id={id + 'f'} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={mix('#1a2029', '#2a3440', glow)} /><stop offset="1" stopColor="#0d1116" /></linearGradient>
      </defs>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#0b0e13" />
      <polygon points={q([[-W, F, zN], [W, F, zN], [W, F, zF], [-W, F, zF]])} fill={`url(#${id}f)`} />
      <polygon points={q([[-W, Cc, zN], [W, Cc, zN], [W, Cc, zF], [-W, Cc, zF]])} fill={mix('#0f141a', '#1a222c', glow)} />
      {[-1, 1].map(sd => <polygon key={sd} points={q([[sd * W, F, zN], [sd * W, Cc, zN], [sd * W, Cc, zF], [sd * W, F, zF]])} fill={mix('#141a22', V.wall, 0.35 + 0.65 * glow)} />)}
      {/* skirting and a painted line down the floor */}
      {[-1, 1].map(sd => <polygon key={'k' + sd} points={q([[sd * W, F, zN], [sd * W, F - 26, zN], [sd * W, F - 26, zF], [sd * W, F, zF]])} fill="#0e1218" opacity={0.8} />)}
      <polygon points={q([[-8, F, zN], [8, F, zN], [8, F, zF], [-8, F, zF]])} fill="#c9a14a" opacity={0.25 + 0.3 * glow} />
      {/* doors */}
      {DOORS_Z.map((z, i) => [-1, 1].map(sd => {
        const z0 = z, z1 = z + 150, top = F - 250;
        const lit = 0.3 + 0.7 * (lights[i] ?? 1);
        return <g key={i + '' + sd}>
          <polygon points={q([[sd * W, F, z0 - 12], [sd * W, top - 12, z0 - 12], [sd * W, top - 12, z1 + 12], [sd * W, F, z1 + 12]])} fill={dk(V.frame, 1 - lit)} />
          <polygon points={q([[sd * W, F, z0], [sd * W, top, z0], [sd * W, top, z1], [sd * W, F, z1]])} fill={dk(V.steel, 1 - lit * 0.85)} />
          <polygon points={q([[sd * W, top + 40, z0 + 45], [sd * W, top + 40, z1 - 45], [sd * W, top + 110, z1 - 45], [sd * W, top + 110, z0 + 45]])} fill={V.glass} />
        </g>;
      }))}
      {/* lamps */}
      {DOORS_Z.map((z, i) => {
        const l = lights[i] ?? 1, [cx, cy] = proj(0, Cc, z + 75), k = P3.f / (z + 75);
        return <g key={'l' + i}>
          {l > 0 ? <ellipse cx={cx} cy={proj(0, F, z + 75)[1]} rx={260 * k} ry={60 * k} fill={V.cold} opacity={0.12 * l} /> : null}
          <rect x={cx - 70 * k} y={cy} width={140 * k} height={14 * k} rx={4 * k} fill={mix('#2a313b', '#eaf4ff', l)} />
          {l > 0 ? <ellipse cx={cx} cy={cy + 14 * k} rx={150 * k} ry={30 * k} fill="#d8ecff" opacity={0.16 * l} /> : null}
        </g>;
      })}
      {dim > 0 ? <rect x={-60} y={-60} width={2040} height={1200} fill="#000" opacity={dim} /> : null}
    </g>
  );
};

/** A paper tag (for the key), hanging from the ring at (0,0) on a short string, its body to the left. Children are drawn in the
    tag's own box: x from -w to 0, y from 0 to h (centre at (-w/2, h/2)). */
export const Tag: React.FC<{w?: number; h?: number; children?: React.ReactNode}> = ({w = 300, h = 110, children}) => (
  <g>
    <path d="M0,0 Q-14,20 -30,30" stroke="#b9ad8e" strokeWidth={3} fill="none" />
    <g transform={`translate(-30,${30 - h / 2})`}>
      <path d={`M0,${h / 2} L-22,0 L${-w},0 L${-w},${h} L-22,${h} Z`} fill="#000" opacity={0.3} transform="translate(6,8)" />
      <path d={`M0,${h / 2} L-22,0 L${-w},0 L${-w},${h} L-22,${h} Z`} fill={V.paper} stroke={V.paperD} strokeWidth={3} strokeLinejoin="round" />
      <circle cx={-16} cy={h / 2} r={6} fill="none" stroke={V.paperD} strokeWidth={4} />
      <g transform={`translate(0,0)`}>{children}</g>
    </g>
  </g>
);

// ------------------------------------------------------------------------------------------------ code that moves
/** One line of a CodeBox: its text, its (fractional) row, a column shift, opacity, dimming, and a vertical nudge in px. */
export type MLine = {t: string; row: number; dx?: number; o?: number; dim?: number; lift?: number; key?: string; hl?: string; c?: string};
/** A code card drawn line by line, so lines can move, fade and close up (RustCard can't). Same geometry as RustCard:
    rustGeom(x, y, s) places its rows. */
export const CodeBox: React.FC<{x: number; y: number; s?: number; w: number; rows: number; lines: MLine[]; o?: number; border?: string; children?: React.ReactNode}> = ({x, y, s = 28, w, rows, lines, o = 1, border = C.violet, children}) => {
  const lh = s * 1.5, H = 44 + rows * lh;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: H, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(border, 0.45)}`, borderTop: `5px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      {lines.map((l, i) => (
        <div key={l.key ?? i} style={{position: 'absolute', left: 32 + (l.dx ?? 0) * s * 0.6, top: 22 + l.row * lh - (l.lift ?? 0), height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: C.text,
          opacity: (l.o ?? 1) * (1 - 0.7 * (l.dim ?? 0)), background: l.hl, borderRadius: 6, ...(l.c ? {color: l.c} : {})}}>{l.c ? l.t : paintRust(l.t)}</div>
      ))}
      {children}
    </div>
  );
};
