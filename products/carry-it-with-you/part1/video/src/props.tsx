// More of the world: the sealed drum, trays and deck from above, the flare, the lens; and code that moves.
import React from 'react';
import {C, FONT, rgba, rnd, useS} from './kit';
import {R} from './palette';
import {paintRust, rustGeom, LH, ADV} from './rustkit';
import {W, Tx, dk, lt, mix, mono, useUid, lerp, clamp01} from './world';

// ---------------------------------------------------------------------------------------- code that moves
/** The colour of every character of a Rust line, as paintRust colours it. */
export const charColors = (line: string): string[] => {
  const out: string[] = [];
  for (const n of paintRust(line) as any[]) {
    if (typeof n === 'string') { for (const _ of n) out.push(R.ident); continue; }
    for (const _ of String(n.props.children)) out.push(n.props.style.color);
  }
  return out;
};
export type MLine = {t: string; at: number; o?: number; hl?: string; hp?: number; ins?: {col: number; t: string; p: number; c?: string}[]; c?: string};
/** A code card whose lines sit at any (fractional) line position, so a line can be let in, moved or taken out.
    ins: text let in at a column, opening up by p. Geometry is rustGeom(x, y, s, title). */
export const MoveCard: React.FC<{x: number; y: number; w: number; rows: number; s?: number; title?: string; lines: MLine[]; border?: string; o?: number; children?: React.ReactNode}> = ({x, y, w, rows, s = 28, title, lines, border = C.violet, o = 1, children}) => {
  const g = rustGeom(0, 0, s, title);
  const h = g.lineTop(rows) + 22;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(border, 0.45)}`, borderTop: `5px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      {title ? <div style={{position: 'absolute', left: 32, top: 10, fontFamily: mono, fontSize: 22, color: C.dim}}>{title}</div> : null}
      {lines.map((l, i) => {
        const op = l.o ?? 1; if (op <= 0.01) return null;
        const body: React.ReactNode[] = []; let k = 0; const full = paintRust(l.t), cols = charColors(l.t);
        if (l.ins?.length) { for (const q of l.ins) { body.push(<span key={'a' + k}>{[...l.t.slice(k, q.col)].map((ch, j) => <span key={j} style={{color: cols[k + j]}}>{ch}</span>)}</span>); k = q.col;
          body.push(<span key={'i' + q.col} style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', width: q.t.length * s * ADV * q.p, opacity: q.p, height: s * LH}}>{q.c ? <span style={{color: q.c}}>{q.t}</span> : paintRust(q.t)}</span>); }
          body.push(<span key="z">{[...l.t.slice(k)].map((ch, j) => <span key={j} style={{color: cols[k + j]}}>{ch}</span>)}</span>); }
        return <React.Fragment key={i}>
          {l.hl ? <div style={{position: 'absolute', left: 28, right: 10, top: g.lineTop(l.at), height: g.lh, background: rgba(l.hl, 0.17 * (l.hp ?? 1)), borderRadius: 6}} /> : null}
          <div style={{position: 'absolute', left: 32, top: g.lineTop(l.at), height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: l.c ?? R.ident, opacity: op}}>{l.ins?.length ? body : full}</div>
        </React.Fragment>;
      })}
      {children}
    </div>
  );
};
/** The borrow bar, in the gutter of a code card: from line a to line b (line units), drawn down by p. Same x, y, s, title as the card. */
export const BorrowBar: React.FC<{x: number; y: number; s: number; title?: string; a: number; b: number; p: number; c?: string; w?: number}> = ({x, y, s, title, a, b, p, c = C.blue, w = 10}) => {
  const g = rustGeom(x, y, s, title); if (p <= 0) return null;
  const y0 = g.lineTop(a) + 6, y1 = g.lineTop(b + 1) - 6;
  return <div style={{position: 'absolute', left: x + 18 - w / 2, top: y0, width: w, height: (y1 - y0) * p, borderRadius: w / 2, background: `linear-gradient(90deg, ${lt(c, 0.25)}, ${c})`, boxShadow: `0 0 16px ${rgba(c, 0.6)}`}} />;
};

// ---------------------------------------------------------------------------------------- the sealed drum
/** A steel drum, cut open in front: an ordinary function. (x, y) is the middle of its base. lid: 0 shut, 1 open. */
export const Drum: React.FC<{x: number; y: number; w?: number; h?: number; s?: number; label: string; ls?: number; code?: string; cs?: number; lid?: number; rot?: number; o?: number; lidClosed?: number; children?: React.ReactNode}> = ({x, y, w = 460, h = 290, s = 1, label, ls = 28, code, cs = 25, lid = 0, rot = 0, o = 1, children}) => {
  const id = useUid(), ey = w * 0.075;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <defs><linearGradient id={id}><stop offset="0" stopColor="#48525f" /><stop offset="0.22" stopColor="#a9b4c2" /><stop offset="0.42" stopColor="#7f8b9a" /><stop offset="1" stopColor="#343d49" /></linearGradient>
        <linearGradient id={id + 'd'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#070a0e" /><stop offset="1" stopColor="#131a22" /></linearGradient></defs>
      <ellipse cx={0} cy={2} rx={w / 2 + 22} ry={ey * 0.8} fill="#000" opacity={0.35} />
      <path d={`M${-w / 2},${-h} L${-w / 2},${-ey} A${w / 2},${ey} 0 0 0 ${w / 2},${-ey} L${w / 2},${-h} Z`} fill={`url(#${id})`} />
      {lid > 0 ? <ellipse cx={0} cy={-h} rx={w / 2} ry={ey} fill="#0b0f14" /> : null}
      {[0.12, 0.9].map(t => <path key={t} d={`M${-w / 2 - 5},${-h + (h - ey) * t} A${w / 2 + 5},${ey} 0 0 0 ${w / 2 + 5},${-h + (h - ey) * t} l0,13 A${w / 2 + 5},${ey} 0 0 1 ${-w / 2 - 5},${-h + (h - ey) * t + 13} Z`} fill={`url(#${id})`} stroke="#2b333d" strokeWidth={2} />)}
      <rect x={-w / 2 + 34} y={-h * 0.69} width={w - 68} height={h * 0.34} rx={14} fill={`url(#${id}d)`} stroke="#222a33" strokeWidth={7} />
      {code ? <foreignObject x={-w / 2 + 34} y={-h * 0.69} width={w - 68} height={h * 0.34}><div style={{height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: cs, whiteSpace: 'pre', color: R.ident}}><span>{paintRust(code)}</span></div></foreignObject> : null}
      {children}
      <rect x={-(label.length * ls * 0.6 + 30) / 2} y={-h * 0.27} width={label.length * ls * 0.6 + 30} height={ls * 1.5} rx={6} fill="#e9e2d0" stroke="#39424d" strokeWidth={3} /><Tx x={0} y={-h * 0.27 + ls * 1.1} s={ls} m c="#23272f">{label}</Tx>
      {/* lid, hinged at its left */}
      <g transform={`rotate(${-lid * 72},${-w / 2},${-h})`}>
        <path d={`M${-w / 2 - 10},${-h - 16} L${-w / 2 - 10},${-h + 2} A${w / 2 + 10},${ey} 0 0 0 ${w / 2 + 10},${-h + 2} L${w / 2 + 10},${-h - 16} Z`} fill="#5d6876" />
        <ellipse cx={0} cy={-h - 16} rx={w / 2 + 10} ry={ey} fill="#98a3b1" stroke="#c4ccd6" strokeWidth={3} /><ellipse cx={0} cy={-h - 16} rx={w / 2 - 26} ry={ey * 0.68} fill="#7c8795" />
        <path d={`M-26,${-h - 20} q26,-34 52,0`} fill="none" stroke="#dfe4ea" strokeWidth={9} strokeLinecap="round" />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the deck, from straight above
export const DeckTop: React.FC<{w: number; h: number}> = ({w, h}) => {
  const id = useUid(), n = Math.ceil(h / 74);
  return <g>
    <clipPath id={id}><rect width={w} height={h} rx={24} /></clipPath>
    <g clipPath={`url(#${id})`}>{Array.from({length: n}, (_, i) => <g key={i}><rect x={0} y={i * 74} width={w} height={74} fill={mix('#8a6035', '#a4753f', rnd('pl' + i))} />
      <path d={`M0,${i * 74 + 20 + 14 * rnd('pa' + i)} Q${w * 0.3},${i * 74 + 10 + 40 * rnd('pb' + i)} ${w},${i * 74 + 22 + 30 * rnd('pc' + i)}`} fill="none" stroke="#5a3c1c" strokeWidth={2} opacity={0.4} /><path d={`M0,${i * 74 + 52} Q${w * 0.6},${i * 74 + 42 + 20 * rnd('pd' + i)} ${w},${i * 74 + 56}`} fill="none" stroke="#5a3c1c" strokeWidth={2} opacity={0.35} />
      <rect x={0} y={i * 74} width={w} height={4} fill="#3e2811" /><rect x={w * (0.2 + 0.6 * rnd('pe' + i))} y={i * 74} width={4} height={74} fill="#3e2811" /></g>)}
      <rect width={w} height={h} fill="none" stroke="#2b1b0b" strokeWidth={18} opacity={0.6} /></g>
  </g>;
};
/** A tray seen from above, centred on (x, y), with its name on a card inside and what it holds. lift raises it towards us. */
export const TopTray: React.FC<{x: number; y: number; w?: number; h?: number; label: string; ls?: number; lift?: number; o?: number; vals?: string[]; rot?: number; c?: string; children?: React.ReactNode}> = ({x, y, w = 210, h = 150, label, ls = 28, lift = 0, o = 1, vals, rot = 0, c = W.woodL, children}) => (
  <g opacity={o}>
    <rect x={x - w / 2 + 8 + 46 * lift} y={y - h / 2 + 12 + 60 * lift} width={w} height={h} rx={10} fill="#000" opacity={0.4 - 0.14 * lift} />
    <g transform={`translate(${x},${y - 34 * lift}) rotate(${rot}) scale(${1 + 0.16 * lift})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={c} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="none" stroke={lt(c, 0.35)} strokeWidth={4} />
      <rect x={-w / 2 + 17} y={-h / 2 + 17} width={w - 34} height={h - 34} rx={5} fill={dk(c, 0.62)} /><path d={`M${-w / 2 + 17},${-h / 2 + 17} l${w - 34},0 l0,10 l${-(w - 34)},0 Z`} fill="#000" opacity={0.35} />
      {children}
      {vals ? vals.map((v, i) => { const xx = (i - (vals.length - 1) / 2) * 50; return <g key={i}><rect x={xx - 21} y={-h / 2 + 28} width={42} height={42} rx={7} fill={C.gold} /><Tx x={xx} y={-h / 2 + 60} s={31} m c="#241a08">{v}</Tx></g>; }) : null}
      <rect x={-(label.length * ls * 0.6 + 22) / 2} y={h / 2 - 22 - ls * 1.3} width={label.length * ls * 0.6 + 22} height={ls * 1.25} rx={5} fill="#f1e8d3" /><Tx x={0} y={h / 2 - 22 - ls * 0.38} s={ls} m c="#2a2a30">{label}</Tx>
    </g>
  </g>
);

// ---------------------------------------------------------------------------------------- flare, lens
/** A hand flare, held upright by its foot at (x, y). burn 0..1 is the flame; used 0..1 is how much of it is spent. */
export const Flare: React.FC<{x: number; y: number; s?: number; rot?: number; burn?: number; used?: number; label?: string; f?: number; o?: number}> = ({x, y, s = 1, rot = 0, burn = 0, used = 0, label = 'value', f = 0, o = 1}) => {
  const id = useUid(), fl = 1 + 0.12 * Math.sin(f * 1.9) + 0.08 * Math.sin(f * 3.1), body = mix('#d9463c', '#4a4440', used), L = 168;
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <defs><radialGradient id={id}><stop offset="0" stopColor="#fff6e0" /><stop offset="0.18" stopColor="#ffc2a0" stopOpacity={0.95} /><stop offset="0.5" stopColor="#ff6a4d" stopOpacity={0.4} /><stop offset="1" stopColor="#ff5a3d" stopOpacity={0} /></radialGradient></defs>
    {burn > 0 ? <circle cx={0} cy={-L - 26} r={190 * burn * fl} fill={`url(#${id})`} /> : null}
    <rect x={-25} y={-L} width={50} height={L + 14} rx={8} fill={body} /><rect x={-25} y={-L} width={14} height={L + 14} rx={7} fill="#fff" opacity={0.2} /><rect x={11} y={-L} width={14} height={L + 14} rx={7} fill="#000" opacity={0.25} />
    <rect x={-29} y={-L - 10} width={58} height={20} rx={6} fill={used > 0.5 ? '#171615' : '#f1e8d3'} />{used > 0 ? <path d={`M-25,${-L + 10} L25,${-L + 10} L25,${-L + 34} L14,${-L + 48} L4,${-L + 32} L-8,${-L + 52} L-25,${-L + 30} Z`} fill="#141210" opacity={used} /> : null}
    <rect x={-29} y={-6} width={58} height={22} rx={6} fill="#2a2f38" />
    <g transform={`rotate(-90) translate(${L / 2 - 18},11)`}><rect x={-label.length * 10.5 - 8} y={-31} width={label.length * 21 + 16} height={40} rx={6} fill="#f7efdc" opacity={1 - 0.35 * used} /><Tx x={0} y={0} s={33} m c="#2a1512">{label}</Tx></g>
    {burn > 0 ? <path d={`M-20,${-L - 6} Q-34,${-L - 44 * fl} 0,${-L - 96 * fl * burn} Q34,${-L - 44 * fl} 20,${-L - 6} Z`} fill="#fff7df" /> : null}
  </g>;
};
/** A hand lens; (x, y) is the centre of its glass. */
export const Lens: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 50, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}><path d={`M${r * 0.72},${r * 0.72} L${r * 1.65},${r * 1.65}`} stroke={W.wood} strokeWidth={17} strokeLinecap="round" /><circle r={r} fill={rgba(W.glass, 0.14)} stroke={W.steelL} strokeWidth={9} /><path d={`M${-r * 0.6},${-r * 0.2} Q${-r * 0.5},${-r * 0.62} ${-r * 0.05},${-r * 0.68}`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} /></g>
);
/** A gloved hand gripping downwards from below; the fingers close over (x, y). grip 0..1. */
export const Hand: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; flip?: boolean}> = ({x, y, s = 1, rot = 0, o = 1, flip}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`} opacity={o}>
    <path d="M-34,190 L-30,74 L34,74 L40,190 Z" fill={W.suit} /><path d="M-31,86 L35,86 L36,106 L-32,106 Z" fill={W.trim} />
    <path d="M-34,80 Q-44,34 -34,8 L34,8 Q44,36 36,80 Z" fill={W.rubber} />
    {[-25, -8, 9, 26].map((d, i) => <rect key={i} x={d - 8} y={-26 - (i === 1 || i === 2 ? 7 : 0)} width={16} height={58} rx={8} fill={i % 2 ? '#2b3341' : '#252d3a'} stroke="#12161e" strokeWidth={2} />)}
    <path d="M-34,62 Q-62,40 -50,14 Q-42,4 -34,16 L-24,48 Z" fill="#2b3341" stroke="#12161e" strokeWidth={2} />
  </g>
);
/** A water scene in a rounded frame (HTML, so don't put it inside an Svg): children are SVG in its own w x h coordinates. */
export const Panel: React.FC<{x: number; y: number; w: number; h: number; o?: number; c?: string; children?: React.ReactNode}> = ({x, y, w, h, o = 1, c = '#4d6b7c', children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 20, overflow: 'hidden', border: `4px solid ${c}`, opacity: o, background: W.sea2}}><svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', left: -4, top: -4}}>{children}</svg></div>
);
export {useS, lerp, clamp01, FONT};
