// The plug socket (Say It Once, parts 2 and 3; shared byte for byte, do not edit per part).
// An empty dashed socket at the side of a code card stands for a function argument that decides how a monad behaves
// (lookup, applyDiv, applySpecial). Blue plugs, each with a teal type tag, are pushed in, pulled out and swapped;
// the card's body never moves (that is the scene's job).
//
//   <PlugSocket x={1300} y={420} side="right" name="lookup" label="how this monad looks things up" at="lookup"
//     plugs={[{name: 'fun xs i => xs[i]?', tag: 'Option', park: [1480, 640], show: 'opt', in: 'opt', out: 'swap'},
//             {name: 'getOrExcept', tag: 'Except String', park: [1480, 760], show: 'swap', in: ['swap', 18]}]} />
//
// (x, y) is the centre of the socket's mouth: where a seated plug's face sits. side is the way the mouth opens
// ('right': plugs come from the right and point left). A plug's park is where its face sits before it is pushed in
// and after it is pulled out. Cues are cue names or frame numbers; [cue, frames] adds an offset.
// Socket, Plug, socketGeom, plugSize and plugPath are exported for scenes that drive a plug by hand.
import React from 'react';
import {C, MONO, FONT, rgba, useS, interpolate, CL} from './kit';

type K = string | number;
export type Cue = K | [K, number];
type Side = 'left' | 'right';

const BLUE_HI = '#9cc8ff', BLUE = '#6aa9ff', BLUE_LO = '#3f78cf', BLUE_INK = '#0d1626';
const STEEL_HI = '#eef1f5', STEEL = '#b9c0cb', STEEL_LO = '#7d8593';
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Where a socket drawn at (x, y) with scale s puts things. mouth: the dark recess (for overlays such as static);
    face: the mouth's centre; approach: the point a plug passes on its way in, straight out from the mouth. */
export const socketGeom = (x: number, y: number, side: Side = 'right', s = 1) => {
  const sg = side === 'right' ? 1 : -1;
  const H = 128 * s, D = 64 * s;
  const back = x - sg * D;
  const mouth = {x: Math.min(x, x - sg * (D - 12 * s)), y: y - H / 2 + 14 * s, w: D - 12 * s, h: H - 28 * s};
  return {H, D, sg, back, face: [x, y] as [number, number], approach: [x + sg * 70 * s, y] as [number, number], mouth,
    box: {x: Math.min(x, back) - 6 * s, y: y - H / 2 - 6 * s, w: D + 12 * s, h: H + 12 * s}};
};

/** A plug's body size for a name at scale s. */
export const plugSize = (name: string, s = 1) => {
  const fs = 26 * s;
  return {fs, w: Math.max(150 * s, name.length * fs * 0.6 + 56 * s), h: 76 * s, prong: 38 * s};
};

/** The empty (dashed) or filled (solid, lit) socket. lit: 0 empty .. 1 a plug is seated. */
export const Socket: React.FC<{
  x: number; y: number; side?: Side; s?: number; lit?: number; color?: string; o?: number; pop?: number;
  name?: React.ReactNode; label?: React.ReactNode; labelW?: number; labelBelow?: number; labelPos?: 'below' | 'above'; rim?: React.ReactNode; rimColor?: string;
}> = ({x, y, side = 'right', s = 1, lit = 0, color = C.blue, o = 1, pop = 1, name, label, labelW = 420, labelBelow = 0, labelPos = 'below', rim, rimColor = C.teal}) => {
  const g = socketGeom(x, y, side, s);
  const {H, D, sg} = g;
  const x0 = Math.min(x, g.back), cx = x0 + D / 2;
  const edge = lit > 0 ? `color-mix(in srgb, ${color} ${Math.round(40 + 60 * lit)}%, ${C.slate})` : rgba(C.slate, 0.85);
  const id = React.useId().replace(/:/g, '');
  const pins = [-24 * s, 24 * s];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, pointerEvents: 'none', opacity: o,
      transform: `scale(${pop})`, transformOrigin: `${cx}px ${y}px`}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id={`${id}rec`} x1={side === 'right' ? 1 : 0} x2={side === 'right' ? 0 : 1} y1="0" y2="0">
            <stop offset="0" stopColor="#1c2029" /><stop offset="1" stopColor="#07080b" />
          </linearGradient>
          <linearGradient id={`${id}shell`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#323846" /><stop offset="0.5" stopColor="#262b35" /><stop offset="1" stopColor="#1a1e26" />
          </linearGradient>
        </defs>
        {/* glow when a plug is seated */}
        {lit > 0 ? <rect x={x0 - 14 * s} y={y - H / 2 - 14 * s} width={D + 28 * s} height={H + 28 * s} rx={30 * s} fill={rgba(color, 0.16 * lit)} /> : null}
        {/* the shell, its dashed outline (solid once filled), and a lighter top edge */}
        <rect x={x0} y={y - H / 2} width={D} height={H} rx={20 * s} fill={`url(#${id}shell)`} />
        <rect x={x0 + 6 * s} y={y - H / 2 + 4 * s} width={D - 12 * s} height={5 * s} rx={2.5 * s} fill="#ffffff" opacity={0.1} />
        <rect x={x0} y={y - H / 2} width={D} height={H} rx={20 * s} fill="none" stroke={edge} strokeWidth={4 * s}
          strokeDasharray={lit >= 1 ? undefined : `${12 * s} ${9 * s}`} />
        {/* the mouth: a dark recess with two pin holes */}
        <rect x={g.mouth.x} y={g.mouth.y} width={g.mouth.w} height={g.mouth.h} rx={12 * s} fill={`url(#${id}rec)`} />
        <rect x={g.mouth.x} y={g.mouth.y} width={g.mouth.w} height={g.mouth.h} rx={12 * s} fill="none" stroke="#000" strokeOpacity={0.6} strokeWidth={2 * s} />
        {pins.map((py, i) => (
          <g key={i}>
            <rect x={side === 'right' ? g.mouth.x + 6 * s : g.mouth.x + g.mouth.w - 34 * s} y={y + py - 7 * s} width={28 * s} height={14 * s} rx={7 * s} fill="#000" />
            <rect x={side === 'right' ? g.mouth.x + 8 * s : g.mouth.x + g.mouth.w - 32 * s} y={y + py - 6 * s} width={24 * s} height={4 * s} rx={2 * s} fill={STEEL_LO} opacity={0.5} />
          </g>
        ))}
        {/* the mouth's face plate */}
        <rect x={side === 'right' ? x - 7 * s : x} y={y - H / 2 + 6 * s} width={7 * s} height={H - 12 * s} rx={3 * s} fill={lit > 0 ? rgba(color, 0.5 + 0.5 * lit) : '#4a5160'} />
      </svg>
      {name !== undefined ? (
        <div style={{position: 'absolute', left: cx - 300, width: 600, top: y - H / 2 - 50 * s, textAlign: 'center', fontFamily: MONO, fontSize: 28 * s, fontWeight: 700,
          color: lit > 0 ? color : C.blue, whiteSpace: 'nowrap'}}>{name}</div>
      ) : null}
      {rim !== undefined ? (
        <div style={{position: 'absolute', left: cx - 200, width: 400, top: y + H / 2 + 6 * s, textAlign: 'center', fontFamily: MONO, fontSize: 24 * s, fontWeight: 700, color: rimColor, whiteSpace: 'nowrap'}}>{rim}</div>
      ) : null}
      {label !== undefined ? (
        <div style={{position: 'absolute', left: cx - labelW / 2, width: labelW, textAlign: 'center', fontFamily: FONT,
          fontSize: Math.max(22, 25 * s), fontWeight: 600, fontStyle: 'italic', color: C.dim, lineHeight: 1.2,
          ...(labelPos === 'below' ? {top: y + H / 2 + (rim !== undefined ? 40 : 12) * s + labelBelow}
            : {top: y - H / 2 - (name !== undefined ? 58 : 12) * s - labelBelow, transform: 'translateY(-100%)'})}}>{label}</div>
      ) : null}
    </div>
  );
};

/** One plug, drawn with its face (where the prongs leave the body) at (x, y), pointing left or right.
    tag: the teal type tag that hangs under it. swing: the tag's tilt in degrees. */
export const Plug: React.FC<{
  x: number; y: number; name: string; tag?: React.ReactNode; point?: Side; s?: number; o?: number; swing?: number;
  cord?: boolean; tagColor?: string; dim?: number; tagPos?: 'below' | 'above';
}> = ({x, y, name, tag, point = 'left', s = 1, o = 1, swing = 0, cord = true, tagColor = C.teal, dim = 0, tagPos = 'below'}) => {
  const {fs, w, h, prong} = plugSize(name, s);
  const sg = point === 'left' ? 1 : -1; // body extends to +x when the plug points left
  const bx = point === 'left' ? x : x - w;
  const id = React.useId().replace(/:/g, '');
  const cx = bx + w / 2;
  // the tag's string starts at the body's bottom edge (or, above, its top edge, the tag drawn 64 px higher)
  const tx = cx, ty = tagPos === 'below' ? y + h / 2 : y - h / 2 - 84 * s;
  const tagText = typeof tag === 'string' ? tag : '';
  const tagW = tag === undefined ? 0 : Math.max(90 * s, tagText.length * 23 * s * 0.6 + 44 * s);
  const tail = point === 'left' ? bx + w : bx;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, pointerEvents: 'none', opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id={`${id}b`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={BLUE_HI} /><stop offset="0.45" stopColor={BLUE} /><stop offset="1" stopColor={BLUE_LO} />
          </linearGradient>
          <linearGradient id={`${id}p`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={STEEL_HI} /><stop offset="0.5" stopColor={STEEL} /><stop offset="1" stopColor={STEEL_LO} />
          </linearGradient>
        </defs>
        {/* the cord, leaving the back of the plug and curving down */}
        {cord ? <path d={`M${tail + sg * 18 * s},${y} C${tail + sg * 80 * s},${y} ${tail + sg * 96 * s},${y + 30 * s} ${tail + sg * 104 * s},${y + 90 * s}`}
          fill="none" stroke="#2b3444" strokeWidth={14 * s} strokeLinecap="round" /> : null}
        {cord ? <path d={`M${tail + sg * 18 * s},${y - 3 * s} C${tail + sg * 78 * s},${y - 3 * s} ${tail + sg * 92 * s},${y + 26 * s} ${tail + sg * 99 * s},${y + 84 * s}`}
          fill="none" stroke="#56627a" strokeWidth={3 * s} strokeLinecap="round" opacity={0.7} /> : null}
        {/* strain relief at the back */}
        <path d={point === 'left'
          ? `M${tail - 2 * s},${y - 22 * s} L${tail + 22 * s},${y - 11 * s} L${tail + 22 * s},${y + 11 * s} L${tail - 2 * s},${y + 22 * s} Z`
          : `M${tail + 2 * s},${y - 22 * s} L${tail - 22 * s},${y - 11 * s} L${tail - 22 * s},${y + 11 * s} L${tail + 2 * s},${y + 22 * s} Z`} fill="#33405a" />
        {/* the prongs */}
        {[-24 * s, 24 * s].map((py, i) => (
          <rect key={i} x={point === 'left' ? x - prong : x} y={y + py - 6 * s} width={prong + 4 * s} height={12 * s} rx={4 * s} fill={`url(#${id}p)`} stroke="#5b6270" strokeWidth={1.2 * s} />
        ))}
        {/* shadow, body, top light, shade, and the darker collar at the face */}
        <rect x={bx + 6 * s} y={y - h / 2 + 10 * s} width={w} height={h} rx={18 * s} fill="#000" opacity={0.35} />
        <rect x={bx} y={y - h / 2} width={w} height={h} rx={18 * s} fill={`url(#${id}b)`} stroke={BLUE_LO} strokeWidth={2 * s} />
        <rect x={point === 'left' ? bx : bx + w - 20 * s} y={y - h / 2} width={20 * s} height={h} rx={10 * s} fill={BLUE_LO} opacity={0.75} />
        <rect x={bx + 22 * s} y={y - h / 2 + 6 * s} width={w - 44 * s} height={7 * s} rx={3.5 * s} fill="#ffffff" opacity={0.35} />
        <rect x={bx + 22 * s} y={y + h / 2 - 12 * s} width={w - 44 * s} height={5 * s} rx={2.5 * s} fill="#10213e" opacity={0.25} />
        <text x={cx + (point === 'left' ? 7 : -7) * s} y={y + fs * 0.36} textAnchor="middle" fontFamily={MONO} fontSize={fs} fontWeight={700} fill={BLUE_INK}
          style={{whiteSpace: 'pre'}}>{name}</text>
        {/* the type tag on its string */}
        {tag !== undefined ? (
          <g transform={`rotate(${swing} ${tx} ${tagPos === 'below' ? ty : ty + 86 * s})`}>
            {tagPos === 'below'
              ? <line x1={tx} y1={ty - 2 * s} x2={tx} y2={ty + 20 * s} stroke="#8a93a3" strokeWidth={2 * s} />
              : <line x1={tx} y1={ty + 64 * s} x2={tx} y2={ty + 86 * s} stroke="#8a93a3" strokeWidth={2 * s} />}
            <path d={`M${tx - tagW / 2 + 12 * s},${ty + 20 * s} L${tx + tagW / 2 - 8 * s},${ty + 20 * s} Q${tx + tagW / 2},${ty + 20 * s} ${tx + tagW / 2},${ty + 28 * s}
              L${tx + tagW / 2},${ty + 56 * s} Q${tx + tagW / 2},${ty + 64 * s} ${tx + tagW / 2 - 8 * s},${ty + 64 * s} L${tx - tagW / 2 + 12 * s},${ty + 64 * s}
              L${tx - tagW / 2},${ty + 52 * s} L${tx - tagW / 2},${ty + 32 * s} Z`}
              fill={`color-mix(in srgb, ${tagColor} 16%, #13171d)`} stroke={tagColor} strokeWidth={2.5 * s} />
            <circle cx={tx - tagW / 2 + 12 * s} cy={ty + 42 * s} r={4.5 * s} fill="#13171d" stroke={rgba(tagColor, 0.8)} strokeWidth={1.5 * s} />
            <text x={tx + 6 * s} y={ty + 50 * s} textAnchor="middle" fontFamily={MONO} fontSize={23 * s} fontWeight={700} fill={tagColor} style={{whiteSpace: 'pre'}}>{tag}</text>
          </g>
        ) : null}
        {dim > 0 ? <rect x={bx - prong - 4} y={y - h / 2 - 4} width={w + prong + 8} height={h + 8} fill="#16181d" opacity={dim} /> : null}
      </svg>
    </div>
  );
};

/** Where a plug's face is at progress p (0 parked, 1 seated): it swings round to the approach point, then goes straight in. */
export const plugPath = (park: [number, number], x: number, y: number, side: Side, s: number, p: number): [number, number] => {
  const g = socketGeom(x, y, side, s);
  const [ax, ay] = g.approach;
  if (p <= 0.72) {
    // a gentle arc: level with the mouth by the time it reaches the approach point
    const t = p / 0.72, u = 1 - t;
    const mx = lerp(park[0], ax, 0.3), my = ay;
    return [u * u * park[0] + 2 * u * t * mx + t * t * ax, u * u * park[1] + 2 * u * t * my + t * t * ay];
  }
  const t = (p - 0.72) / 0.28;
  return [lerp(ax, x, t), lerp(ay, y, t)];
};

export type PlugSpec = {
  name: string; tag?: React.ReactNode; park: [number, number];
  show?: Cue; in?: Cue; out?: Cue; hide?: Cue; dur?: number; cord?: boolean; tagColor?: string; tagPos?: 'below' | 'above';
};

const cueAt = (S: ReturnType<typeof useS>, c: Cue) => (Array.isArray(c) ? S.at(c[0], c[1]) : S.at(c));

/** A socket and its plugs, driven by cues. Each plug appears at its park on show (default: in, or the socket's at),
    is pushed in on in, pulled back to its park on out, and fades on hide. lit and the click are computed. */
export const PlugSocket: React.FC<{
  x: number; y: number; side?: Side; s?: number; at?: Cue; out?: Cue; color?: string;
  name?: React.ReactNode; label?: React.ReactNode; labelW?: number; labelBelow?: number; labelPos?: 'below' | 'above'; rim?: React.ReactNode; rimColor?: string;
  relabel?: {name?: React.ReactNode; label?: React.ReactNode; at: Cue}[];
  plugs?: PlugSpec[];
}> = ({x, y, side = 'right', s = 1, at = 0, out, color = C.blue, name, label, labelW, labelBelow, labelPos, rim, rimColor, relabel = [], plugs = []}) => {
  const S = useS();
  const t0 = cueAt(S, at);
  if (S.f < t0) return null;
  const pop = interpolate(S.f, [t0, t0 + 14], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
  const gone = out === undefined ? 0 : interpolate(S.f, [cueAt(S, out), cueAt(S, out) + 10], [0, 1], CL);
  if (gone >= 1) return null;
  // the name and label in force now; a relabel crossfades from the old one over 10 frames
  let nm: React.ReactNode = name, lb: React.ReactNode = label, pnm: React.ReactNode = undefined, plb: React.ReactNode = undefined, fadeIn = 1;
  for (const r of relabel) {
    const ra = cueAt(S, r.at);
    if (S.f >= ra) {
      pnm = nm; plb = lb;
      if (r.name !== undefined) nm = r.name;
      if (r.label !== undefined) lb = r.label;
      fadeIn = interpolate(S.f, [ra, ra + 10], [0, 1], CL);
    }
  }
  const both = (now: React.ReactNode, was: React.ReactNode) => now === undefined ? undefined : (fadeIn >= 1 || was === now || was === undefined ? now
    : <span style={{position: 'relative', display: 'inline-block'}}><span style={{opacity: fadeIn}}>{now}</span>
        <span style={{position: 'absolute', left: '50%', top: 0, transform: 'translateX(-50%)', whiteSpace: 'nowrap', opacity: 1 - fadeIn}}>{was}</span></span>);
  const progress = (P: PlugSpec, f: number) => {
    const dur = P.dur ?? 24;
    const ease = (c: Cue) => interpolate(f, [cueAt(S, c), cueAt(S, c) + dur], [0, 1], {...CL, easing: (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2});
    let p = P.in === undefined ? 0 : ease(P.in);
    if (P.out !== undefined && f >= cueAt(S, P.out)) p = 1 - ease(P.out);
    return p;
  };
  let lit = 0, click = 0;
  const drawn = plugs.map((P, i) => {
    const sh = P.show ?? P.in ?? at;
    const ts = cueAt(S, sh);
    if (S.f < ts) return null;
    const appear = interpolate(S.f, [ts, ts + 10], [0, 1], CL);
    const hide = P.hide === undefined ? 0 : interpolate(S.f, [cueAt(S, P.hide), cueAt(S, P.hide) + 10], [0, 1], CL);
    if (hide >= 1) return null;
    const p = progress(P, S.f), p2 = progress(P, S.f - 2);
    const seat = interpolate(p, [0.9, 1], [0, 1], CL);
    lit = Math.max(lit, seat);
    if (P.in !== undefined) {
      const tin = cueAt(S, P.in) + (P.dur ?? 24);
      click = Math.max(click, interpolate(S.f, [tin - 2, tin + 2, tin + 14], [0, 1, 0], CL) * (P.out === undefined || S.f < cueAt(S, P.out) ? 1 : 0));
    }
    const [px, py] = plugPath(P.park, x, y, side, s, p);
    const [qx, qy] = plugPath(P.park, x, y, side, s, p2);
    const swing = Math.max(-16, Math.min(16, (px - qx) * 0.5));
    return <Plug key={i} x={px} y={py} name={P.name} tag={P.tag} point={side === 'right' ? 'left' : 'right'} s={s}
      o={appear * (1 - hide)} swing={swing} cord={P.cord} tagColor={P.tagColor} tagPos={P.tagPos} />;
  });
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - gone}}>
      {drawn}
      <Socket x={x} y={y} side={side} s={s} lit={lit} color={color} pop={0.7 + 0.3 * pop} o={Math.min(1, pop * 1.4)}
        name={both(nm, pnm)} label={both(lb, plb)} labelW={labelW} labelBelow={labelBelow} labelPos={labelPos} rim={rim} rimColor={rimColor} />
      {click > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <circle cx={x} cy={y} r={(40 + 50 * (1 - click)) * s} fill="none" stroke={color} strokeWidth={4 * s} opacity={click * 0.7} />
        </svg>
      ) : null}
    </div>
  );
};
