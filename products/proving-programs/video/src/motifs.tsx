// Three Ways to Trust Code: this video's recorded elements (the three safe doors, the Pipeline Rail, the maker's
// plate, the trap, the Meeting Point plates, the number line, the solver machine, code cards, the cursor-hand)
// and its locksmith's and safe-maker's shop (dial, duplicator, padlock, pins, keys and keyways, face plate,
// envelope, sack, vice, blank, file, gauge, lock cylinder, gears). SVG pieces are drawn round their centre.
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const bump = (p: number) => Math.sin(Math.PI * clamp01(p));
export {CL, interpolate};

// shop tones (metaphor only): steel faces are drawn dark with steel lines so they never outshine the content
export const STEEL_F = '#4a5059';
export const STEEL_D = '#30353d';
export const WALNUT_D = '#4f3a2c';
export const PAPER = '#d8d2c4';

export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.22, whiteSpace: 'nowrap'});

/** A placed text label that springs in on a key. */
export const Lb: React.FC<{at: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; center?: boolean; right?: boolean; from?: any; out?: K; dim?: K; it?: boolean; wrap?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at, d = 0, x, y, w, s = 32, c = C.text, wt = 700, center, right, from = 'up', out, dim, it, wrap, mono, style, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
      <div style={{...txt(s, wt, c, mono), whiteSpace: wrap ? 'normal' : 'nowrap', textAlign: center ? 'center' : right ? 'right' : 'left', fontStyle: it ? 'italic' : 'normal', ...style}}>{children}</div>
    </In>
  );

/** SVG text with an explicit fill. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; it?: boolean; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 700, mono, a = 'middle', o = 1, it, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontSize={s} fontWeight={w} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : 'normal'}>{children}</text>
);

/** A path that draws itself from 0..1. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; len?: number; dash?: string; o?: number; fill?: string}> = ({d, p, c = C.text, w = 4, len = 3000, dash, o = 1, fill = 'none'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o * clamp01(p * 3)} strokeLinecap="round" />;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} opacity={o} strokeLinecap="round" strokeLinejoin="round" />;
};

/** A check or a cross, drawn round x,y. */
export const Mark: React.FC<{x: number; y: number; ok?: boolean; s?: number; c?: string; o?: number}> = ({x, y, ok, s = 1, c, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {ok ? <path d="M-16,0 L-5,12 L18,-14" fill="none" stroke={c || C.green} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      : <path d="M-13,-13 L13,13 M13,-13 L-13,13" fill="none" stroke={c || C.red} strokeWidth={7} strokeLinecap="round" />}
  </g>
);

/** The small corner tag on code cards and tool output (every listing in this video is a sketch). */
export const Tag: React.FC<{x: number; y: number; t?: string; o?: number; c?: string; rel?: boolean}> = ({x, y, t = 'illustrative', o = 1, c = C.dim, rel}) => (
  <div style={{...(rel ? {position: 'relative', display: 'inline-block'} : {position: 'absolute', left: x, top: y}), opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: c, border: `1.5px solid ${rgba(c, 0.5)}`, borderRadius: 8, padding: '2px 10px', whiteSpace: 'nowrap', background: rgba(C.bg, 0.6)}}>{t}</div>
);

// ---------------------------------------------------------------- code card
export type LS = {c?: string; o?: number; hl?: number; hc?: string; st?: number; show?: number; w?: number; sub?: string; subP?: number};
/** Line geometry of a code card: top padding and line height. */
export const codeGeo = (s: number) => ({pad: Math.round(s * 0.6), lh: Math.round(s * 1.5)});
/** The centre y of line i (0-based) of a card placed at y. */
export const lineY = (y: number, s: number, i: number) => { const g = codeGeo(s); return y + g.pad + g.lh * i + g.lh / 2; };
/** A code card: lines with per-line ink, opacity, highlight, strike and typing. tag: the corner tag (outside, above). */
export const Code: React.FC<{x: number; y: number; w: number; s?: number; lines: string[]; ln?: (i: number) => LS; tag?: string | null; tagRight?: boolean; o?: number; border?: string; bg?: string; h?: number; ink?: string; style?: React.CSSProperties}> =
  ({x, y, w, s = 28, lines, ln, tag = 'illustrative', tagRight = true, o = 1, border = C.line, bg = '#111419', h, ink = C.text, style}) => {
    const g = codeGeo(s);
    const H = h ?? g.pad * 2 + g.lh * lines.length;
    if (o <= 0) return null;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: H, opacity: o, ...style}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: bg, border: `2.5px solid ${border}`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}} />
        {lines.map((t, i) => {
          const L = ln ? ln(i) : {};
          const show = L.show ?? 1;
          if (show <= 0) return null;
          const shown = show >= 1 ? t : t.slice(0, Math.round(t.length * show));
          const hl = L.hl ?? 0;
          const hc = L.hc ?? C.amber;
          return (
            <div key={i} style={{position: 'absolute', left: 0, right: 0, top: g.pad + g.lh * i, height: g.lh}}>
              {hl > 0 ? <div style={{position: 'absolute', left: 8, right: 8, top: 2, bottom: 2, borderRadius: 8, background: rgba(hc, 0.16 * hl), borderLeft: `6px solid ${rgba(hc, hl)}`}} /> : null}
              <div style={{position: 'absolute', left: Math.round(s * 0.8), top: 0, height: g.lh, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: s, fontWeight: L.w ?? 500, whiteSpace: 'pre', color: L.c ?? ink, opacity: L.o ?? 1}}>
                {shown || ' '}
                {L.sub && (L.subP ?? 0) > 0 ? <span style={{marginLeft: 22, fontFamily: FONT, fontSize: Math.max(24, s - 2), fontWeight: 700, color: L.hc ?? C.amber, opacity: L.subP}}>{L.sub}</span> : null}
              </div>
              {(L.st ?? 0) > 0 ? <div style={{position: 'absolute', left: Math.round(s * 0.7), top: g.lh / 2 - 2, height: 4, width: (t.length * s * 0.6 + 10) * clamp01(L.st ?? 0), background: C.red, borderRadius: 2}} /> : null}
            </div>
          );
        })}
        {tag ? <div style={{position: 'absolute', top: -34, ...(tagRight ? {right: 0} : {left: 0})}}><Tag x={0} y={0} t={tag} rel /></div> : null}
      </div>
    );
  };

// ---------------------------------------------------------------- the three safe doors (recurring 1)
export const FAM = {mc: {c: C.mc, t: 'search every case', n: 'model checkers'}, dv: {c: C.dv, t: 'turn it into math', n: 'deductive verifiers'}, pa: {c: C.pa, t: 'write the proof yourself', n: 'proof assistants'}};
type DoorKind = 'dial' | 'lever' | 'key';
/** A toothed gear round cx, cy. */
export const Gear: React.FC<{cx: number; cy: number; r: number; teeth?: number; rot?: number; c?: string; fill?: string; sw?: number}> = ({cx, cy, r, teeth = 12, rot = 0, c = C.steel, fill = STEEL_D, sw = 3}) => {
  const pts: string[] = [];
  const n = teeth * 4;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = i % 4 < 2 ? r : r * 0.84;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return (
    <g transform={`rotate(${rot} ${cx} ${cy})`}>
      <polygon points={pts.join(' ')} fill={fill} stroke={c} strokeWidth={sw} strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={r * 0.28} fill="none" stroke={c} strokeWidth={sw} />
      <circle cx={cx} cy={cy} r={r * 0.08} fill={c} />
    </g>
  );
};
/** The lock face for each door, in the leaf's own coordinates. */
const LockFace: React.FC<{kind: DoorKind; lw: number; lh: number; p: number; spin: number}> = ({kind, lw, lh, p, spin}) => {
  if (p <= 0) return null;
  const cx = lw * 0.6, cy = lh * 0.42;
  const sc = 0.6 + 0.4 * p;
  if (kind === 'dial') {
    const r = lw * 0.25;
    return (
      <g opacity={clamp01(p * 1.5)} transform={`translate(${cx},${cy}) scale(${sc})`}>
        <circle r={r + 10} fill={STEEL_D} stroke={C.steel} strokeWidth={3} />
        <g transform={`rotate(${spin})`}>
          <circle r={r} fill="#22262d" stroke={C.steel} strokeWidth={2} />
          {Array.from({length: 40}, (_, i) => { const a = (i / 40) * Math.PI * 2; const l = i % 5 === 0 ? 14 : 7; return <line key={i} x1={(r - 2) * Math.cos(a)} y1={(r - 2) * Math.sin(a)} x2={(r - 2 - l) * Math.cos(a)} y2={(r - 2 - l) * Math.sin(a)} stroke={C.steel} strokeWidth={i % 5 === 0 ? 3 : 1.5} />; })}
          <circle r={r * 0.32} fill={STEEL_F} stroke={C.steel} strokeWidth={2} />
          <line x1={0} y1={-r * 0.3} x2={0} y2={-r * 0.12} stroke={C.steel} strokeWidth={4} />
        </g>
        <polygon points={`0,${-r - 8} -8,${-r - 22} 8,${-r - 22}`} fill={C.mc} />
        {/* handle */}
        <g transform={`translate(0,${r + 70})`}>
          <circle r={14} fill={STEEL_F} stroke={C.steel} strokeWidth={3} />
          {[0, 120, 240].map(a => <line key={a} x1={0} y1={0} x2={40 * Math.cos((a - 90) * Math.PI / 180)} y2={40 * Math.sin((a - 90) * Math.PI / 180)} stroke={C.steel} strokeWidth={6} strokeLinecap="round" />)}
        </g>
      </g>
    );
  }
  if (kind === 'lever') {
    return (
      <g opacity={clamp01(p * 1.5)}>
        <g transform={`translate(${cx + 20},${cy}) scale(${sc})`}>
          <rect x={-44} y={-62} width={88} height={124} rx={10} fill={STEEL_D} stroke={C.steel} strokeWidth={3} />
          <circle cx={0} cy={-8} r={12} fill="#0b0c10" />
          <path d="M-6,0 L6,0 L10,34 L-10,34 Z" fill="#0b0c10" />
          {[-44, -28].map(yy => <circle key={yy} cx={0} cy={yy} r={0} />)}
        </g>
        {/* the maker's drawing pinned beside it */}
        <g transform={`translate(${lw * 0.2},${cy - 20}) scale(${sc}) rotate(-4)`}>
          <rect x={-56} y={-70} width={112} height={140} fill={rgba(PAPER, 0.85)} stroke={PAPER} strokeWidth={1} />
          <circle cx={0} cy={-64} r={5} fill={C.red} />
          {[0, 1, 2, 3].map(i => <g key={i}>
            <rect x={-40} y={-44 + i * 26} width={58 + (i % 2) * 14} height={10} rx={3} fill="none" stroke="#3b4048" strokeWidth={2} />
            <line x1={26 + (i % 2) * 14} y1={-39 + i * 26} x2={44} y2={-39 + i * 26} stroke="#3b4048" strokeWidth={1.5} strokeDasharray="3 3" />
          </g>)}
        </g>
      </g>
    );
  }
  // key: a plain keyhole, a key blank and a hand file on a hook beside it
  return (
    <g opacity={clamp01(p * 1.5)}>
      <g transform={`translate(${cx + 20},${cy}) scale(${sc})`}>
        <ellipse cx={0} cy={0} rx={30} ry={44} fill={STEEL_D} stroke={C.steel} strokeWidth={3} />
        <circle cx={0} cy={-8} r={9} fill="#0b0c10" />
        <path d="M-4,-2 L4,-2 L7,24 L-7,24 Z" fill="#0b0c10" />
      </g>
      <g transform={`translate(${lw * 0.2},${cy - 60}) scale(${sc})`}>
        <line x1={-30} y1={0} x2={30} y2={0} stroke={C.steel} strokeWidth={4} strokeLinecap="round" />
        <circle cx={0} cy={0} r={5} fill={C.steel} />
        {/* key blank */}
        <circle cx={-14} cy={22} r={13} fill="none" stroke={C.steel} strokeWidth={4} />
        <rect x={-18} y={34} width={9} height={90} rx={2} fill={C.steel} />
        {/* hand file */}
        <rect x={10} y={10} width={9} height={30} rx={3} fill={C.walnut} />
        <rect x={8} y={40} width={13} height={96} rx={2} fill={STEEL_F} stroke={C.steel} strokeWidth={2} />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={9} y1={48 + i * 10} x2={20} y2={44 + i * 10} stroke={C.steel} strokeWidth={1.2} />)}
      </g>
    </g>
  );
};
/** One safe door in its walnut frame. open: degrees the leaf has swung; behind: what sits in the opening. */
export const Door: React.FC<{x: number; y: number; w: number; h: number; kind: DoorKind; lock?: number; open?: number; spin?: number; tag?: string; tagC?: string; tagP?: number; tagS?: number; behind?: React.ReactNode; o?: number}> =
  ({x, y, w, h, kind, lock = 1, open = 0, spin = 0, tag, tagC = C.text, tagP = 0, tagS = 30, behind, o = 1}) => {
    const fw = Math.round(w * 0.07);
    const lw = w - 2 * fw, lh = h - 2 * fw;
    if (o <= 0) return null;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
        <div style={{position: 'absolute', inset: 0, background: C.walnut, borderRadius: 10, border: `3px solid ${WALNUT_D}`, boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: fw, top: fw, width: lw, height: lh, background: '#0b0c10', overflow: 'hidden'}}>{behind}</div>
        <div style={{position: 'absolute', left: fw, top: fw, width: lw, height: lh, transformOrigin: 'left center', transform: `perspective(${Math.round(w * 3.2)}px) rotateY(${open}deg)`}}>
          <svg width={lw} height={lh} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <rect x={0} y={0} width={lw} height={lh} fill={STEEL_F} stroke={C.steel} strokeWidth={3} />
            <rect x={18} y={18} width={lw - 36} height={lh - 36} fill="none" stroke={rgba(C.steel, 0.45)} strokeWidth={2} />
            {[0.18, 0.82].map(t => <rect key={t} x={-6} y={lh * t - 24} width={14} height={48} rx={4} fill={C.steel} />)}
            <LockFace kind={kind} lw={lw} lh={lh} p={lock} spin={spin} />
          </svg>
        </div>
        {tag && tagP > 0 ? <div style={{position: 'absolute', left: -60, width: w + 120, top: h + 16, textAlign: 'center', opacity: clamp01(tagP), ...txt(tagS, 700, tagC)}}>{tag}</div> : null}
      </div>
    );
  };

// ---------------------------------------------------------------- the Pipeline Rail (recurring 2)
export const RAILS = {
  cbmc: ['C source', 'goto-cc', 'GOTO program', 'unwind', 'symbolic execution (SSA)', 'bit-blast', 'SAT', 'trace'],
  kani: ['Rust', 'rustc', 'MIR', 'kani-compiler', 'GOTO', 'CBMC', 'trace / playback test'],
  verus: ['Rust + verus!{}', 'rustc (HIR, type and borrow check)', 'VIR', 'mode check / erasure', 'AIR', 'SMT-LIB', 'Z3'],
  creusot: ['Rust + attributes', 'rustc', 'MIR (after borrowck)', 'Creusot', 'Coma (Why3)', 'VC generation', 'goal splitting', 'Alt-Ergo / Z3 / CVC5', 'proof session'],
  lean: ['Lean source', 'elaborator', 'Expr (core type theory)', 'tactics build the proof term', 'kernel type-check'],
};
export const RAIL_Y = 116, RAIL_H = 74;
/** Stage boxes along the top; lit[i] (0..1) lights stage i in the family colour. Nothing travels along it. */
export const Rail: React.FC<{stages: string[]; lit: number[]; c: string; o?: number; x0?: number; x1?: number; y?: number}> = ({stages, lit, c, o = 1, x0 = 100, x1 = 1820, y = RAIL_Y}) => {
  if (o <= 0) return null;
  const n = stages.length, gap = 24;
  const bw = (x1 - x0 - gap * (n - 1)) / n;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: x0, top: y + RAIL_H / 2 - 1.5, width: x1 - x0, height: 3, background: C.line}} />
      {stages.map((s, i) => {
        const L = clamp01(lit[i] ?? 0);
        return (
          <div key={i} style={{position: 'absolute', left: x0 + i * (bw + gap), top: y, width: bw, height: RAIL_H, boxSizing: 'border-box', borderRadius: 12, border: `2.5px solid ${mix(C.line, c, L)}`, background: L > 0 ? mix('#1b1e24', rgba(c, 0.2), L) : '#1b1e24', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 8px'}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, lineHeight: 1.05, textAlign: 'center', color: mix(C.dim, C.text, L)}}>{s}</div>
          </div>
        );
      })}
      {stages.slice(1).map((_, i) => (
        <svg key={i} width={gap} height={20} style={{position: 'absolute', left: x0 + (i + 1) * (bw + gap) - gap, top: y + RAIL_H / 2 - 10}}>
          <polygon points={`${gap / 2 - 5},3 ${gap / 2 + 6},10 ${gap / 2 - 5},17`} fill={mix(C.line, c, Math.min(clamp01(lit[i] ?? 0), clamp01(lit[i + 1] ?? 0)))} />
        </svg>
      ))}
    </div>
  );
};
/** lit array helper: the first `done` stages fully lit, then stage keys lighting in turn. */
export const useLit = (n: number, done: number, keys: (K | null)[]) => {
  const S = useS();
  return Array.from({length: n}, (_, i) => i < done ? 1 : keys[i - done] != null ? S.ease(keys[i - done] as K, 12) : 0);
};

// ---------------------------------------------------------------- the maker's plate (recurring 3)
export type PL = {at: K; t: React.ReactNode; s?: number; c?: string; badge?: boolean; mono?: boolean};
/** A steel plate screwed to a door, engraved one line at a time. */
export const Plate: React.FC<{x: number; y: number; w: number; lines: PL[]; at?: K; o?: number; lh?: number}> = ({x, y, w, lines, at = 0, o = 1, lh = 52}) => {
  const S = useS();
  if (!S.on(at) || o <= 0) return null;
  const p = S.ease(at, 14);
  const h = 40 + lines.reduce((a, l) => a + (l.s ? l.s * 1.5 : lh), 0);
  let cy = 22;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: p * o, transform: `translateY(${(1 - p) * 20}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: STEEL_F, border: `3px solid ${C.steel}`, boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}} />
      {[[14, 14], [w - 14, 14], [14, h - 14], [w - 14, h - 14]].map(([sx, sy], i) => (
        <svg key={i} width={16} height={16} style={{position: 'absolute', left: sx - 8, top: sy - 8}}><circle cx={8} cy={8} r={6} fill={STEEL_D} stroke={C.steel} strokeWidth={1.5} /><line x1={4} y1={8} x2={12} y2={8} stroke={C.steel} strokeWidth={1.5} /></svg>
      ))}
      {lines.map((l, i) => {
        const top = cy; const lhh = l.s ? l.s * 1.5 : lh; cy += lhh;
        if (!S.on(l.at)) return null;
        const e = S.lin(l.at, 16);
        return (
          <div key={i} style={{position: 'absolute', left: 30, right: 24, top, height: lhh, display: 'flex', alignItems: 'center', clipPath: `inset(0 ${(1 - e) * 100}% 0 0)`}}>
            {l.badge ? <span style={{...txt(l.s ?? 26, 800, C.bg), background: l.c, borderRadius: 999, padding: '3px 16px'}}>{l.t}</span>
              : <span style={{...txt(l.s ?? 30, l.s && l.s > 40 ? 800 : 600, l.c ?? '#e3e6ea', l.mono), textShadow: '0 1px 0 rgba(0,0,0,0.6)'}}>{l.t}</span>}
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- the trap (recurring 4)
/** A small spring catch, the size of a code glyph. shut 0..1; quiver: a small shake; outline: drawn in outline only. */
export const Trap: React.FC<{x: number; y: number; s?: number; shut?: number; c?: string; o?: number; quiver?: number; outline?: boolean}> = ({x, y, s = 1, shut = 0, c = C.red, o = 1, quiver = 0, outline}) => {
  if (o <= 0) return null;
  const a = lerp(62, 4, clamp01(shut));
  const q = Math.sin(quiver * Math.PI * 6) * 6 * bump(quiver);
  const jaw = (side: number) => (
    <g transform={`rotate(${side * (a + q)} 0 0)`}>
      <path d={`M0,0 L${side * 0},-30 Q${side * 22},-34 ${side * 24},-14`} fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" />
      {[0, 1, 2].map(k => <path key={k} d={`M${side * (4 + k * 7)},-31 l${side * 3},7`} stroke={c} strokeWidth={2.5} />)}
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={-22} y={0} width={44} height={9} rx={3} fill={outline ? 'none' : rgba(c, 0.35)} stroke={c} strokeWidth={2.5} />
      <path d="M-10,4 q3,-8 6,0 q3,-8 6,0 q3,-8 6,0" fill="none" stroke={c} strokeWidth={2} />
      {jaw(1)}{jaw(-1)}
      <circle cx={0} cy={0} r={4} fill={c} />
    </g>
  );
};

// ---------------------------------------------------------------- the solver machine
/** An automated engine: a small box with a blinking eye. eye 0 closed .. 1 open; hopper 0..1 open. */
export const Machine: React.FC<{x: number; y: number; s?: number; c?: string; label?: string; ls?: number; eye?: number; hopper?: number; o?: number; sub?: string}> = ({x, y, s = 1, c = C.green, label, ls = 30, eye = 1, hopper = 0, o = 1, sub}) => {
  if (o <= 0) return null;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <g transform={`scale(${s})`}>
        {hopper > 0 ? <path d={`M${-40 - 30 * hopper},-78 L-26,-60 L26,-60 L${40 + 30 * hopper},-78`} fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" /> : null}
        <rect x={-80} y={-60} width={160} height={120} rx={18} fill={rgba(c, 0.12)} stroke={c} strokeWidth={4} />
        <ellipse cx={0} cy={-18} rx={26} ry={Math.max(1.5, 16 * clamp01(eye))} fill={C.bg} stroke={c} strokeWidth={3} />
        {eye > 0.3 ? <circle cx={0} cy={-18} r={7 * clamp01(eye)} fill={c} /> : null}
        <rect x={-50} y={22} width={100} height={10} rx={5} fill={rgba(c, 0.4)} />
      </g>
      {label ? <Tx x={0} y={60 * s + ls + 8} s={ls} c={c} mono>{label}</Tx> : null}
      {sub ? <Tx x={0} y={60 * s + ls * 2 + 14} s={24} c={C.dim} w={600}>{sub}</Tx> : null}
    </g>
  );
};

// ---------------------------------------------------------------- the cursor-hand ("you")
export const Hand: React.FC<{x: number; y: number; s?: number; o?: number; r?: number}> = ({x, y, s = 1, o = 1, r = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-6,-46 a8,8 0 0 1 16,0 L10,-8 L16,-10 a7,7 0 0 1 13,3 L29,-4 a7,7 0 0 1 13,3 L42,4 a7,7 0 0 1 12,4 L54,22 Q54,46 34,52 L4,52 Q-12,48 -20,30 L-34,4 a8,8 0 0 1 14,-8 L-6,10 Z"
      fill={C.bg} stroke={C.you} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M10,-8 L10,12 M29,-4 L29,14 M42,4 L42,16" stroke={C.you} strokeWidth={3} strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- the number line
/** The 2³² number line: a thin band with faint points. dark: drawn very dark (for S5-1). */
export const NumLine: React.FC<{x: number; y: number; w: number; p?: number; col?: string; o?: number; ends?: boolean; es?: number; pts?: number}> = ({x, y, w, p = 1, col = C.line, o = 1, ends = true, es = 26, pts = 90}) => {
  if (p <= 0 || o <= 0) return null;
  return (
    <g opacity={o}>
      <line x1={x} y1={y} x2={x + w * p} y2={y} stroke={col} strokeWidth={4} strokeLinecap="round" />
      {Array.from({length: pts}, (_, i) => { const xx = x + (i / (pts - 1)) * w; return xx <= x + w * p ? <circle key={i} cx={xx} cy={y} r={3.2} fill={col} /> : null; })}
      {ends && p > 0.98 ? <>
        <line x1={x} y1={y - 14} x2={x} y2={y + 14} stroke={C.dim} strokeWidth={3} />
        <line x1={x + w} y1={y - 14} x2={x + w} y2={y + 14} stroke={C.dim} strokeWidth={3} />
        <Tx x={x} y={y + 50} s={es} c={C.dim} mono w={500}>0</Tx>
        <Tx x={x + w} y={y + 50} s={es} c={C.dim} mono w={500} a="end">4,294,967,295</Tx>
      </> : null}
    </g>
  );
};

// ---------------------------------------------------------------- shop pieces
/** A combination dial: ring of ticks; numbers optional. Drawn round cx, cy. */
export const DialRing: React.FC<{cx: number; cy: number; r: number; o?: number; ticks?: number; c?: string}> = ({cx, cy, r, o = 1, ticks = 60, c = C.steel}) => (
  <g opacity={o}>
    <circle cx={cx} cy={cy} r={r + 18} fill={STEEL_D} stroke={c} strokeWidth={3} />
    <circle cx={cx} cy={cy} r={r} fill="#1d2026" stroke={rgba(c, 0.7)} strokeWidth={2} />
    {Array.from({length: ticks}, (_, i) => { const a = (i / ticks) * Math.PI * 2 - Math.PI / 2; const l = i % 5 === 0 ? 18 : 9; return <line key={i} x1={cx + r * Math.cos(a)} y1={cy + r * Math.sin(a)} x2={cx + (r - l) * Math.cos(a)} y2={cy + (r - l) * Math.sin(a)} stroke={c} strokeWidth={i % 5 === 0 ? 3 : 1.5} />; })}
    <circle cx={cx} cy={cy} r={r * 0.3} fill={STEEL_F} stroke={c} strokeWidth={2.5} />
  </g>
);
/** An arc wedge (pie) from angle a0 to a1 (degrees, 0 = up, clockwise). */
export const wedge = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const pt = (a: number) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
  if (a1 - a0 >= 359.9) return `M${cx - r},${cy} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;
  const [x0, y0] = pt(a0), [x1, y1] = pt(a1);
  return `M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1},${y1} Z`;
};

/** A key duplicator: a clamp holding the master on top, a cutter, and a tray below. Drawn with its top-left at x, y (w 360, h 280). */
export const Duplicator: React.FC<{x: number; y: number; s?: number; cut?: number; hot?: number; o?: number; c?: string}> = ({x, y, s = 1, cut = 0, hot = 0, o = 1, c}) => {
  const line = c ?? mix(C.steel, C.red, hot);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={0} y={200} width={360} height={60} rx={10} fill={STEEL_D} stroke={line} strokeWidth={3} />
      <rect x={30} y={40} width={300} height={36} rx={8} fill={STEEL_F} stroke={line} strokeWidth={3} />
      <rect x={30} y={120} width={300} height={36} rx={8} fill={STEEL_F} stroke={line} strokeWidth={3} />
      <rect x={160} y={76} width={40} height={44} fill={STEEL_D} stroke={line} strokeWidth={3} />
      {/* tracer and cutter wheel */}
      <g transform={`translate(${60 + 240 * cut},0)`}>
        <polygon points="-10,30 10,30 0,40" fill={line} />
        <circle cx={0} cy={168} r={16} fill={STEEL_D} stroke={line} strokeWidth={3} />
        {[0, 60, 120].map(a => <line key={a} x1={-14 * Math.cos(a * Math.PI / 180)} y1={168 - 14 * Math.sin(a * Math.PI / 180)} x2={14 * Math.cos(a * Math.PI / 180)} y2={168 + 14 * Math.sin(a * Math.PI / 180)} stroke={line} strokeWidth={2} />)}
      </g>
      <rect x={10} y={260} width={20} height={20} fill={STEEL_D} stroke={line} strokeWidth={2} />
      <rect x={330} y={260} width={20} height={20} fill={STEEL_D} stroke={line} strokeWidth={2} />
    </g>
  );
};

/** A padlock round cx, cy (body 120 × 100 at s = 1). open 0..1 springs the shackle. */
export const Padlock: React.FC<{x: number; y: number; s?: number; open?: number; c?: string; o?: number}> = ({x, y, s = 1, open = 0, c = C.amber, o = 1}) => {
  const lift = 34 * clamp01(open), rot = -38 * clamp01((open - 0.4) / 0.6);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <g transform={`translate(0,${-lift}) rotate(${rot} 38 -20)`}>
        <path d="M-38,-20 L-38,-60 A38,38 0 0 1 38,-60 L38,-20" fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" />
      </g>
      <rect x={-60} y={-24} width={120} height={100} rx={14} fill={rgba(c, 0.2)} stroke={c} strokeWidth={5} />
      <circle cx={0} cy={18} r={11} fill={c} />
      <rect x={-4} y={22} width={8} height={26} rx={3} fill={c} />
    </g>
  );
};

/** One lock pin (a 0/1 bit): stands up for 1, sits down for 0. */
export const Pin: React.FC<{x: number; y: number; up: number; w?: number; h?: number; c?: string; o?: number}> = ({x, y, up, w = 10, h = 40, c = C.steel, o = 1}) => (
  <g opacity={o}>
    <rect x={x - w / 2} y={y - h * (0.45 + 0.55 * up)} width={w} height={h * (0.45 + 0.55 * up)} rx={w / 2} fill={rgba(c, 0.85)} />
    <line x1={x - w} y1={y} x2={x + w} y2={y} stroke={rgba(c, 0.5)} strokeWidth={2} />
  </g>
);

/** A key: bow (ring) at the left, blade to the right with cuts. cuts: depths 0..1 along the blade. */
export const Key: React.FC<{x: number; y: number; len?: number; cuts?: number[]; c?: string; s?: number; o?: number; bow?: string; bowP?: number; bs?: number}> = ({x, y, len = 300, cuts = [], c = C.steel, s = 1, o = 1, bow, bowP = 1, bs = 26}) => {
  const n = cuts.length;
  const bh = 34;
  let d = `M0,${-bh / 2} L${len},${-bh / 2} L${len + 16},0 L${len},${bh / 2}`;
  // cuts along the bottom edge, from tip back to the bow
  const pts: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const cx = 30 + ((i + 0.5) / n) * (len - 40);
    const dep = bh / 2 - 4 - (bh * 0.55) * cuts[i];
    pts.push(`L${cx + 10},${bh / 2} L${cx + 4},${dep} L${cx - 4},${dep} L${cx - 10},${bh / 2}`);
  }
  d += pts.join(' ') + ` L0,${bh / 2} Z`;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <circle cx={-44} cy={0} r={44} fill={rgba(c, 0.18)} stroke={c} strokeWidth={5} />
      <circle cx={-56} cy={0} r={11} fill={C.bg} stroke={c} strokeWidth={3} />
      <path d={d} fill={rgba(c, 0.3)} stroke={c} strokeWidth={4} strokeLinejoin="round" />
      {bow ? <Tx x={-36} y={bs * 0.36} s={bs} c={C.text} o={bowP} mono>{bow}</Tx> : null}
    </g>
  );
};

/** A face plate: the steel front of a function, entry side left, exit side right. bolt 0..1 thrown across it. */
export const FacePlate: React.FC<{x: number; y: number; w: number; h: number; o?: number; bolt?: number; children?: React.ReactNode}> = ({x, y, w, h, o = 1, bolt = 0, children}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={14} fill={STEEL_F} stroke={C.steel} strokeWidth={3} />
    {[[x + 14, y + 14], [x + w - 14, y + 14], [x + 14, y + h - 14], [x + w - 14, y + h - 14]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6} fill={STEEL_D} stroke={C.steel} strokeWidth={1.5} />)}
    {children}
    {bolt > 0 ? <g>
      <rect x={x - 40} y={y + h / 2 - 16} width={(w + 80) * clamp01(bolt)} height={32} rx={8} fill={mix(C.steel, '#9aa2ad', 0.4)} stroke={C.steel} strokeWidth={3} />
      <rect x={x - 54} y={y + h / 2 - 26} width={20} height={52} rx={5} fill={STEEL_D} stroke={C.steel} strokeWidth={3} />
    </g> : null}
  </g>
);

/** A lock cylinder seen end-on: plug (blue), shell (amber), body (violet). p0..p2 each 0..1. lit lights them. */
export const Cylinder: React.FC<{cx: number; cy: number; r?: number; p: [number, number, number]; o?: number; labels?: boolean; ls?: number}> = ({cx, cy, r = 110, p, o = 1, labels, ls = 26}) => (
  <g opacity={o}>
    {p[2] > 0 ? <g opacity={p[2]}><rect x={cx - r} y={cy - r} width={2 * r} height={2 * r * 1.2} rx={r * 0.3} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={4} /></g> : null}
    {p[1] > 0 ? <circle cx={cx} cy={cy} r={r * 0.72 * (0.8 + 0.2 * p[1])} fill={rgba(C.amber, 0.22)} stroke={C.amber} strokeWidth={4} opacity={p[1]} /> : null}
    {p[0] > 0 ? <g opacity={p[0]}>
      <circle cx={cx} cy={cy} r={r * 0.44} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={4} />
      <path d={`M${cx - 5},${cy - r * 0.3} L${cx + 5},${cy - r * 0.3} L${cx + 5},${cy + r * 0.3} L${cx - 5},${cy + r * 0.3} Z`} fill={C.bg} />
    </g> : null}
    {labels ? <>
      {p[0] > 0 ? <Tx x={cx} y={cy + r * 0.44 + ls + 2} s={ls} c={C.blue} o={p[0]}>program</Tx> : null}
    </> : null}
  </g>
);

// ---------------------------------------------------------------- the Meeting Point plates (recurring 5)
export type MPKind = 'mc' | 'mcr' | 'dv' | 'dv2' | 'pa' | 'none';
/** The inside of a Meeting Point plate, in a 480 × 300 box. k: progress values for its parts. */
export const MPContent: React.FC<{kind: MPKind; k?: number[]}> = ({kind, k = [1, 1, 1, 1]}) => {
  const k0 = k[0] ?? 1, k1 = k[1] ?? 1, k2 = k[2] ?? 1, k3 = k[3] ?? 1;
  if (kind === 'none') return null;
  if (kind === 'mc' || kind === 'mcr') {
    const melt = k0;
    return (
      <g>
        {/* blue code and amber claim, melting into one grey formula */}
        <rect x={lerp(40, 50, melt)} y={lerp(110, 95, melt)} width={lerp(170, 380, melt)} height={lerp(80, 110, melt)} rx={12} fill={mix(rgba(C.blue, 0.25), rgba(C.slate, 0.18), melt)} stroke={mix(C.blue, C.slate, melt)} strokeWidth={3} />
        {melt < 1 ? <g opacity={1 - melt}>
          <Tx x={125} y={160} s={30} c={C.blue} mono>code</Tx>
          <rect x={270} y={110} width={170} height={80} rx={12} fill={rgba(C.amber, 0.2)} stroke={C.amber} strokeWidth={3} />
          <Tx x={355} y={162} s={32} c={C.amber} mono><tspan fill={C.red}>¬</tspan>P</Tx>
        </g> : null}
        {melt > 0 ? <text x={240} y={170} textAnchor="middle" fontFamily={MONO} fontSize={60} fontWeight={700} fill={C.text} opacity={melt}>C ∧ <tspan fill={C.red}>¬</tspan>P</text> : null}
        {kind === 'mcr' && k1 > 0 ? <g opacity={k1} transform={`translate(${420},${46}) scale(${0.7 + 0.3 * k1})`}>
          <rect x={-46} y={-24} width={92} height={48} rx={10} fill={rgba(C.mc, 0.2)} stroke={C.mc} strokeWidth={3} />
          <Tx x={0} y={9} s={26} c={C.text}>Rust</Tx>
        </g> : null}
      </g>
    );
  }
  if (kind === 'dv' || kind === 'dv2') {
    const fan = kind === 'dv2';
    return (
      <g>
        {/* specs along the edges */}
        {k1 > 0 ? <g opacity={k1}>
          <rect x={90} y={40} width={300} height={14} rx={7} fill={C.amber} />
          <rect x={90} y={fan ? 196 : 246} width={300} height={14} rx={7} fill={C.amber} />
        </g> : null}
        {/* code block dissolving into obligation cards */}
        {k0 < 1 ? <rect x={110} y={70} width={260} height={fan ? 110 : 160} rx={10} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={3} opacity={1 - k0} /> : null}
        {fan && k0 > 0 && k3 < 1 ? <Tx x={240} y={136} s={26} c={C.blue} mono o={k0 * (1 - k3)}>f(s, i) = s + i</Tx> : null}
        {(fan ? k3 : k0) > 0 ? Array.from({length: 4}, (_, i) => {
          const kk = fan ? k3 : k0;
          const cx = 130 + i * 74, cy = fan ? 125 : 150;
          return <rect key={i} x={cx - 28 + (1 - kk) * (240 - cx) * 0.6} y={cy - 36} width={56} height={72} rx={8} fill={rgba(C.amber, 0.2)} stroke={C.amber} strokeWidth={3} opacity={kk} />;
        }) : null}
        {/* the clear margin round one function */}
        {!fan && k2 > 0 ? <rect x={66} y={22} width={348} height={256} rx={18} fill="none" stroke={C.dv} strokeWidth={3} strokeDasharray="10 8" opacity={k2} /> : null}
        {fan && k3 > 0 ? <g opacity={k3}>
          {[0, 1, 2].map(i => <g key={i}>
            <line x1={240} y1={214} x2={120 + i * 120} y2={250} stroke={C.green} strokeWidth={2} strokeDasharray="6 5" />
            <rect x={90 + i * 120} y={250} width={60} height={36} rx={8} fill={rgba(C.green, 0.15)} stroke={C.green} strokeWidth={3} />
            <circle cx={120 + i * 120} cy={262} r={5} fill={C.green} />
          </g>)}
        </g> : null}
      </g>
    );
  }
  // pa: the lock cylinder
  return <Cylinder cx={240} cy={140} r={105} p={[k0, k1, k2]} />;
};
/** A framed Meeting Point plate with its number, its picture and its caption beneath. */
export const MPlate: React.FC<{x: number; y: number; w: number; n: string; kind: MPKind; k?: number[]; cap?: React.ReactNode; cap2?: React.ReactNode; capP?: number; cap2P?: number; o?: number; capS?: number; glow?: number; c?: string}> =
  ({x, y, w, n, kind, k, cap, cap2, capP = 0, cap2P = 0, o = 1, capS = 30, glow = 0, c}) => {
    if (o <= 0) return null;
    const h = w * 0.625;
    const fam = c ?? (kind === 'mc' || kind === 'mcr' ? C.mc : kind === 'pa' ? C.pa : C.dv);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
        <div style={{position: 'relative', width: w, height: h, borderRadius: 14, background: C.walnut, padding: 12, boxSizing: 'border-box', boxShadow: glow > 0 ? `0 0 ${40 * glow}px ${rgba(fam, 0.5 * glow)}` : '0 18px 40px rgba(0,0,0,0.5)'}}>
          <div style={{width: '100%', height: '100%', borderRadius: 8, background: '#15181d', border: `2px solid ${rgba(fam, 0.7)}`, position: 'relative', overflow: 'hidden'}}>
            <svg viewBox="0 0 480 300" width="100%" height="100%" style={{position: 'absolute', inset: 0}}><MPContent kind={kind} k={k} /></svg>
          </div>
          <div style={{position: 'absolute', left: 22, top: -20, ...txt(Math.max(24, Math.round(w * 0.05)), 800, C.bg), background: fam, borderRadius: 8, padding: '1px 12px'}}>{n}</div>
        </div>
        {cap && capP > 0 ? <div style={{marginTop: 16, ...txt(capS, 700, C.text), whiteSpace: 'normal', textAlign: 'center', opacity: capP}}>{cap}</div> : null}
        {cap2 && cap2P > 0 ? <div style={{marginTop: 6, ...txt(capS - 2, 600, C.dim), whiteSpace: 'normal', textAlign: 'center', opacity: cap2P}}>{cap2}</div> : null}
      </div>
    );
  };

/** A curly brace spanning x0..x1 at y, opening downward (down) or upward. */
export const brace = (x0: number, x1: number, y: number, h = 22, down = true) => {
  const m = (x0 + x1) / 2, s = down ? 1 : -1;
  return `M${x0},${y + s * h} Q${x0},${y} ${x0 + h},${y} L${m - h},${y} Q${m},${y} ${m},${y - s * h * 0.8} Q${m},${y} ${m + h},${y} L${x1 - h},${y} Q${x1},${y} ${x1},${y + s * h}`;
};
