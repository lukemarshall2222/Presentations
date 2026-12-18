// The template: a pattern drawn as a dark plate with one socket for each place in it, and values as gold
// tiles that seat in the sockets. Shared by both videos ("Every Let Is a Pattern", "Take It Apart"): copied
// byte for byte into each project's src/, never changed afterwards. Depends only on ./kit and ./palette.
//
//   parts: strings are the pattern's own text, engraved on the plate ("Some(", ", ", ")");
//          {lit: '3'}   an engraved socket: its value is cut into its floor, and only that value seats;
//          {name: 'a'}  a named socket: open, with a small tag carrying the name, which lights when a tile seats;
//          {wild: true} an `_` socket: open, no tag, and no floor (the ground shows through);
//          {rest: true} a flat band marked `..` (stretch it with w).
//   Any part may carry w (its width in plate units) to override the measured width.
//
// Geometry is in plate units; the plate is drawn at (x, y) top-left, scaled by s. tplGeom gives every
// socket's centre, so tiles land exactly: sockAt(g, x, y, s, k) is socket k's centre on the frame.
// Layers: 'floor' (socket floors), 'plate' (the plate with socket holes cut, transparent around it: put it
// alone inside an Fx for bevelAlpha), 'marks' (engraved text and tags); 'all' draws the three in order.
import React from 'react';
import {C, MONO, rgba} from './kit';
import {R, monoStack} from './palette';

export type Part = string | {lit: string; w?: number} | {name: string; w?: number} | {wild: true; w?: number} | {rest: true; w?: number};
type Kind = 'lit' | 'name' | 'wild' | 'rest';
export type Sock = {k: number; kind: Kind; label: string; x: number; w: number; cx: number; cy: number};
export type TplGeom = {w: number; h: number; socks: Sock[]; texts: {t: string; x: number; w: number}[]};

const mono = monoStack(MONO);
const PAD = 26, PH = 148, SH = 100, TXT_S = 44, ADV = 0.6;
export const PLATE_H = PH;
export const TAG_H = 50;          // the tag hangs below the plate: allow PH + TAG_H + 14 in total
export const TILE_H = 80;

/** Mixes two #rrggbb colours: t 0 is a, 1 is b. */
const mixHex = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b), u = Math.max(0, Math.min(1, t));
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join('');
};
const kindOf = (p: Part): Kind | null => typeof p === 'string' ? null : 'lit' in p ? 'lit' : 'name' in p ? 'name' : 'wild' in p ? 'wild' : 'rest';
const labelOf = (p: Part) => typeof p === 'string' ? p : 'lit' in p ? p.lit : 'name' in p ? p.name : 'wild' in p ? '_' : '..';

/** Plate size and socket positions, in plate units (top-left of the plate is 0, 0). */
export const tplGeom = (parts: Part[]): TplGeom => {
  let x = PAD; const socks: Sock[] = [], texts: TplGeom['texts'] = [];
  parts.forEach(p => {
    const kind = kindOf(p), label = labelOf(p);
    if (kind === null) {
      const w = typeof p === 'string' ? label.length * ADV * TXT_S : 0;
      texts.push({t: label, x, w}); x += w; return;
    }
    const w = (p as any).w ?? (kind === 'rest' ? 150 : Math.max(112, label.length * ADV * 40 + 52));
    socks.push({k: socks.length, kind, label, x: x + 6, w: w - 12, cx: x + w / 2, cy: PH / 2});
    x += w;
  });
  return {w: x + PAD, h: PH, socks, texts};
};
/** Socket k's centre on the frame, for a plate drawn at (x, y) with scale s. */
export const sockAt = (g: TplGeom, x: number, y: number, s: number, k: number): [number, number] => [x + g.socks[k].cx * s, y + g.socks[k].cy * s];

const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} H${x + r} Q${x},${y + h} ${x},${y + h - r} V${y + r} Q${x},${y} ${x + r},${y} Z`;
const sockY = (PH - SH) / 2;

export type TemplateProps = {
  parts: Part[]; x: number; y: number; s?: number; o?: number;
  layer?: 'all' | 'floor' | 'plate' | 'marks';
  shade?: number;                      // 0 a flat plate, 1 drawn with light and shade (default 1)
  lit?: Record<number, number>;        // socket k -> 0..1: its tag lights (a tile has seated)
  glow?: Record<number, number>;       // socket k -> 0..1: its rim glows (gold, or glowColor)
  glowColor?: string;
  hideTags?: boolean;
  tagO?: Record<number, number>;       // socket k -> tag opacity (default 1)
  tint?: string;                       // a colour washed into the plate face (arm colours)
};
/** The template plate. See the file header for parts and layers. */
export const Template: React.FC<TemplateProps> = ({parts, x, y, s = 1, o = 1, layer = 'all', shade = 1, lit = {}, glow = {}, glowColor = C.gold, hideTags, tagO = {}, tint}) => {
  const g = tplGeom(parts);
  const uid = 'tp' + React.useId().replace(/[^a-z0-9]/gi, '');
  const W = g.w, Hh = PH + TAG_H + 16;
  const holes = g.socks.filter(k => k.kind !== 'rest').map(k => rr(k.x, sockY, k.w, SH, 16)).join(' ');
  const face = tint ? mixHex('#2c323e', tint, 0.22) : '#2c323e';
  const floor = layer === 'all' || layer === 'floor';
  const plate = layer === 'all' || layer === 'plate';
  const marks = layer === 'all' || layer === 'marks';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: Hh, transform: `scale(${s})`, transformOrigin: '0 0', opacity: o, pointerEvents: 'none'}}>
      <svg width={W} height={Hh} viewBox={`0 0 ${W} ${Hh}`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id={uid + 'f'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#07080b" /><stop offset="0.35" stopColor="#101319" /><stop offset="1" stopColor="#151820" /></linearGradient>
          <linearGradient id={uid + 'p'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={face} /><stop offset="1" stopColor="#1f242d" /></linearGradient>
          <linearGradient id={uid + 'w'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0d11" stopOpacity="0.95" /><stop offset="0.3" stopColor="#0b0d11" stopOpacity="0.35" /><stop offset="1" stopColor="#0b0d11" stopOpacity="0" /></linearGradient>
        </defs>
        {floor ? g.socks.filter(k => k.kind !== 'rest').map(k => (
          <g key={'f' + k.k}>
            {k.kind === 'wild' ? <>
              {/* no floor: only the inside of the plate's wall shows at the top of the hole */}
              <path d={rr(k.x, sockY, k.w, SH, 16)} fill={`url(#${uid}w)`} />
              <path d={rr(k.x + 10, sockY + 12, k.w - 20, SH - 22, 10)} fill="none" stroke={rgba(C.dim, 0.28)} strokeWidth={2} strokeDasharray="6 8" />
            </> : <>
              <path d={rr(k.x, sockY, k.w, SH, 16)} fill={`url(#${uid}f)`} />
              <path d={`M${k.x + 14},${sockY + SH - 3} H${k.x + k.w - 14}`} stroke="#ffffff" strokeOpacity={0.07} strokeWidth={3} strokeLinecap="round" />
            </>}
          </g>
        )) : null}
        {plate ? <g>
          {shade > 0 ? <path d={rr(4, 12, W - 8, PH, 26)} fill="#000" opacity={0.45 * shade} /> : null}
          <path d={rr(0, 0, W, PH, 26) + ' ' + holes} fill={`url(#${uid}p)`} fillRule="evenodd" />
          {shade > 0 ? <g opacity={shade}>
            {/* the plate's own light and shade: a lit top edge, a dark lower edge, lit lower lips in each hole */}
            <path d={`M26,1.5 H${W - 26}`} stroke="#ffffff" strokeOpacity={0.22} strokeWidth={3} strokeLinecap="round" />
            <path d={rr(1.5, 1.5, W - 3, PH - 3, 25)} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={3} />
            <path d={`M26,${PH - 2} H${W - 26}`} stroke="#000" strokeOpacity={0.5} strokeWidth={4} strokeLinecap="round" />
            {g.socks.filter(k => k.kind !== 'rest').map(k => <g key={'r' + k.k}>
              <path d={rr(k.x - 2, sockY - 2, k.w + 4, SH + 4, 17)} fill="none" stroke="#000" strokeOpacity={0.55} strokeWidth={3} />
              <path d={`M${k.x + 12},${sockY + SH + 2.5} H${k.x + k.w - 12}`} stroke="#ffffff" strokeOpacity={0.2} strokeWidth={3} strokeLinecap="round" />
            </g>)}
          </g> : null}
          {g.socks.filter(k => k.kind === 'rest').map(k => <g key={'b' + k.k}>
            <path d={rr(k.x, sockY + 22, k.w, SH - 44, 12)} fill="#363d4b" stroke="#000" strokeOpacity={0.4} strokeWidth={2} />
            <path d={`M${k.x + 10},${sockY + 23.5} H${k.x + k.w - 10}`} stroke="#ffffff" strokeOpacity={0.18 * shade} strokeWidth={2.5} strokeLinecap="round" />
          </g>)}
          {g.socks.map(k => (glow[k.k] ?? 0) > 0 ? <path key={'g' + k.k} d={rr(k.x - 5, sockY - 5, k.w + 10, SH + 10, 20)} fill="none" stroke={glowColor} strokeWidth={5} opacity={glow[k.k]} style={{filter: `drop-shadow(0 0 8px ${glowColor})`}} /> : null)}
        </g> : null}
        {marks && !hideTags ? g.socks.filter(k => k.kind === 'name').map(k => {
          const l = Math.max(0, Math.min(1, lit[k.k] ?? 0)), to = tagO[k.k] ?? 1;
          const tw = Math.max(70, k.label.length * ADV * 30 + 56), tx = k.cx - tw / 2, ty = PH + 10;
          return to > 0 ? <g key={'t' + k.k} opacity={to}>
            <path d={`M${k.cx},${PH - 4} V${ty + 2}`} stroke={l > 0.5 ? C.gold : '#5b6372'} strokeWidth={4} strokeLinecap="round" />
            <path d={rr(tx, ty, tw, TAG_H - 6, 10)} fill={mixHex('#262b35', C.gold, 0.7 * l)} stroke={l > 0 ? C.gold : '#5b6372'} strokeWidth={2.5}
              style={l > 0 ? {filter: `drop-shadow(0 0 ${10 * l}px ${rgba(C.gold, 0.8)})`} : undefined} />
            <circle cx={tx + 13} cy={ty + (TAG_H - 6) / 2} r={4.5} fill={l > 0.5 ? '#3b2709' : '#16181d'} />
            <text x={k.cx + 10} y={ty + (TAG_H - 6) / 2 + 10.5} textAnchor="middle" fontFamily={mono} fontSize={30} fontWeight={700} fill={l > 0.5 ? '#2a1b05' : C.text}>{k.label}</text>
          </g> : null;
        }) : null}
      </svg>
      {marks ? <>
        {g.texts.map((t, i) => (
          <div key={'x' + i} style={{position: 'absolute', left: t.x, top: 0, height: PH, lineHeight: `${PH}px`, fontFamily: mono, fontSize: TXT_S, fontWeight: 700, whiteSpace: 'pre', color: R.punct,
            textShadow: '0 -1.5px 0 rgba(0,0,0,0.75), 0 1.5px 0 rgba(255,255,255,0.14)'}}>{colourText(t.t)}</div>
        ))}
        {g.socks.filter(k => k.kind === 'lit' || k.kind === 'rest').map(k => (
          <div key={'e' + k.k} style={{position: 'absolute', left: k.x, width: k.w, top: sockY, height: SH, lineHeight: `${SH}px`, textAlign: 'center', fontFamily: mono, fontSize: 42, fontWeight: 700, whiteSpace: 'pre',
            color: k.kind === 'lit' ? 'rgba(255,191,94,0.5)' : rgba(C.slate, 0.9), textShadow: '0 -2px 0 rgba(0,0,0,0.9), 0 1.5px 0 rgba(255,255,255,0.16)'}}>{k.label}</div>
        ))}
      </> : null}
    </div>
  );
};

/** The pattern's own text, coloured like code (keywords violet, types teal, literals gold). */
const colourText = (t: string) => t.split(/([A-Za-z_]\w*|\d+|\s+)/).filter(Boolean).map((w, i) => {
  const c = /^(let|fn|for|in|if|match|while|else|mut|ref)$/.test(w) ? R.kw : /^[A-Z]/.test(w) ? R.type : /^\d/.test(w) ? R.val : /^[a-z_]/.test(w) ? R.ident : R.punct;
  return <span key={i} style={{color: c}}>{w}</span>;
});

// ------------------------------------------------------------------------------------------ tiles
export type TileProps = {x: number; y: number; v: string; s?: number; o?: number; rot?: number; lift?: number; sx?: number; sy?: number; w?: number; color?: string; dim?: number};
/** A value: a gold tile, centred on (x, y). lift 0 is seated (small shadow), 1 is in the air. */
export const Tile: React.FC<TileProps> = ({x, y, v, s = 1, o = 1, rot = 0, lift = 0, sx = 1, sy = 1, w, color = C.gold, dim = 0}) => {
  const tw = (w ?? tileW(v)) * s, th = TILE_H * s;
  const top = mixHex(color, '#fff3d6', 0.28), bot = mixHex(color, '#8a5a12', 0.18), edge = mixHex(color, '#4a2e06', 0.4);
  return (
    <div style={{position: 'absolute', left: x - tw / 2, top: y - th / 2, width: tw, height: th, opacity: o,
      transform: `rotate(${rot}deg) scale(${(1 + 0.06 * lift) * sx}, ${(1 + 0.06 * lift) * sy})`, transformOrigin: '50% 100%'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14 * s, background: `linear-gradient(180deg, ${top}, ${bot})`,
        border: `${2.5 * s}px solid ${edge}`, boxShadow: `0 ${(4 + 18 * lift) * s}px ${(8 + 26 * lift) * s}px rgba(0,0,0,${0.45 + 0.15 * lift}), inset 0 ${3 * s}px 0 rgba(255,255,255,0.45), inset 0 ${-4 * s}px 0 rgba(0,0,0,0.18)`,
        filter: dim > 0 ? `saturate(${1 - 0.7 * dim}) brightness(${1 - 0.45 * dim})` : undefined}} />
      <div style={{position: 'absolute', inset: 0, textAlign: 'center', lineHeight: `${th}px`, fontFamily: mono, fontSize: 38 * s * (v.length > 8 ? 0.82 : 1), fontWeight: 700, color: '#2e1d04', whiteSpace: 'pre'}}>{v}</div>
    </div>
  );
};
/** A tile's width in plate units for its text. */
export const tileW = (v: string) => Math.max(TILE_H, v.length * ADV * 38 * (v.length > 8 ? 0.82 : 1) + 34);

/** A tile dropping from `from` to `to`, starting at frame f0: it falls, lands, and settles with a small bounce.
    Returns its centre, squash and lift for <Tile>. Pure in the frame. */
export const seat = (f: number, f0: number, from: [number, number], to: [number, number], dur = 16, s = 1) => {
  const t = f - f0;
  if (t <= 0) return {x: from[0], y: from[1], lift: 1, sx: 1, sy: 1, done: 0};
  if (t < dur) {
    const u = t / dur, e = u * u * (3 - 2 * u), fall = u * u;
    return {x: from[0] + (to[0] - from[0]) * e, y: from[1] + (to[1] - from[1]) * fall, lift: 1 - 0.6 * u, sx: 1, sy: 1, done: 0};
  }
  const k = t - dur;
  const bounce = -12 * s * Math.exp(-k / 3.2) * Math.abs(Math.sin(k * 0.62));
  const squash = k < 4 ? 0.06 * (1 - k / 4) : 0;
  return {x: to[0], y: to[1] + bounce, lift: Math.max(0, 0.4 - k * 0.08), sx: 1 + squash, sy: 1 - squash, done: Math.min(1, k / 6)};
};
