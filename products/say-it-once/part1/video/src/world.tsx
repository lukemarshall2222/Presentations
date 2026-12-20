// Say It Once (part 1): this video's own drawings and helpers. The coupling and the constructor frames are in coupling.tsx
// (shared by all four parts); the Lean card is in lean.tsx.
import React from 'react';
import {C, MONO, FONT, rgba, useS, interpolate, CL} from './kit';
import {paintLean, leanGeom, fixW} from './lean';

export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => { const u = cl01(t); return u * u * (3 - 2 * u); };
export const eo = (t: number) => 1 - Math.pow(1 - cl01(t), 3);
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b), u = cl01(t);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`;
};
export const NEVER = 1e9;
export const mono = MONO;

// ------------------------------------------------------------------------------------------ a code card with token styles
/** Styles for a column range of a line: line is 1-based, columns a..b 0-based end exclusive. */
export type Tok = {line: number; a: number; b: number; style: React.CSSProperties};
/** A code card drawn exactly like LeanCard (same padding, line height and border, so leanGeom(x, y, s) holds), but with
    per-token styles (dim, glow, lift), per-line offsets (dx, dy in px) and per-line opacity. lines are strings.
    show(i) gives line i's opacity (default 1). Lines are never collapsed, so geometry never shifts. */
export const Code: React.FC<{x: number; y: number; w: number; s?: number; lines: string[]; toks?: Tok[]; show?: (i: number) => number;
  off?: (i: number) => [number, number]; o?: number; lineBg?: (i: number) => string | undefined; plain?: string; border?: string; h?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, s = 28, lines, toks = [], show, off, o = 1, lineBg, plain, border = C.line, h, style, children}) => {
    const lh = s * 1.45, padL = s * 0.8;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 16, background: '#111318', border: `2px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', opacity: o, ...style}}>
        <div style={{padding: `${s * 0.5}px 0`, position: 'relative'}}>
          {lines.map((ln, i) => {
            const op = show ? show(i) : 1;
            const [dx, dy] = off ? off(i) : [0, 0];
            const T = toks.filter(t => t.line === i + 1).sort((p, q) => p.a - q.a);
            const runs: React.ReactNode[] = [];
            let c = 0;
            T.forEach((t, j) => {
              if (t.a > c) runs.push(<React.Fragment key={`p${j}`}>{plain ? <span style={{color: plain}}>{fixW(ln.slice(c, t.a), `p${i}${j}`)}</span> : paintLean(ln.slice(c, t.a), `p${i}${j}`)}</React.Fragment>);
              const seg = ln.slice(Math.max(c, t.a), t.b);
              runs.push(<span key={`t${j}`} style={{display: 'inline-block', whiteSpace: 'pre', ...t.style}}>{plain ? <span style={{color: plain}}>{fixW(seg, `t${i}${j}`)}</span> : paintLean(seg, `t${i}${j}`)}</span>);
              c = Math.max(c, t.b);
            });
            if (c < ln.length) runs.push(<React.Fragment key="end">{plain ? <span style={{color: plain}}>{fixW(ln.slice(c), `e${i}`)}</span> : paintLean(ln.slice(c), `e${i}`)}</React.Fragment>);
            const bg = lineBg ? lineBg(i) : undefined;
            return (
              <div key={i} style={{position: 'relative', height: lh, background: bg}}>
                {bg ? <div style={{position: 'absolute', left: 0, top: 0, width: 5, height: '100%', background: bg.replace(/[\d.]+\)$/, '1)')}} /> : null}
                <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: C.text, paddingLeft: padL, opacity: op, transform: dx || dy ? `translate(${dx}px, ${dy}px)` : undefined}}>{ln ? runs : ' '}</div>
              </div>
            );
          })}
        </div>
        {children}
      </div>
    );
  };
/** Width of a code card that fits its longest line. */
export const codeW = (lines: string[], s: number) => Math.ceil(Math.max(...lines.map(l => Array.from(l).length)) * s * 0.6 + s * 1.6 + 8);
/** Height of a LeanCard / Code with n lines (no title). */
export const codeH = (n: number, s: number) => n * s * 1.45 + s + 4;
/** A line highlight background (gold by default), for Code's lineBg. */
export const hlBg = (p: number, c: string = C.gold) => (p > 0 ? rgba(c, 0.13 * p) : undefined);

/** Typing: how many characters of a string are shown, n chars a frame from frame f0. */
export const typed = (f: number, f0: number, n: number, perFrame = 1.6) => Math.max(0, Math.min(n, Math.floor((f - f0) * perFrame)));

// ------------------------------------------------------------------------------------------ grey sketches (another language)
/** A grey card for code in another language: a small header, mono lines in slate, and a "sketch" tag. */
export const Sketch: React.FC<{x: number; y: number; w: number; head?: string; lines: string[]; s?: number; o?: number; tag?: string; dim?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, head, lines, s = 30, o = 1, tag = 'sketch', dim = 1, style, children}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', borderRadius: 18, background: `linear-gradient(180deg, #23262d, #1c1f25)`,
      border: `2px solid ${rgba(C.slate, 0.45)}`, padding: `${s * 0.5}px ${s * 0.7}px ${s * 0.6}px`, opacity: o, boxShadow: '0 16px 40px rgba(0,0,0,0.4)', ...style}}>
      {head ? <div style={{fontFamily: FONT, fontSize: Math.max(20, s * 0.72), fontWeight: 700, color: C.slate, marginBottom: s * 0.35, letterSpacing: 1, opacity: dim}}>{head}</div> : null}
      {lines.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.4, color: C.slate, whiteSpace: 'pre', opacity: dim}}>{fixW(l, i)}</div>)}
      {tag ? <div style={{position: 'absolute', right: 14, bottom: -16, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, background: '#1c1f25', border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 10px'}}>{tag}</div> : null}
      {children}
    </div>
  );

// ------------------------------------------------------------------------------------------ value chips in a row, and the probe
/** A gold value chip, centred on (x, y). */
export const VChip: React.FC<{x: number; y: number; t: React.ReactNode; s?: number; o?: number; c?: string; lift?: number; glow?: number; style?: React.CSSProperties}> =
  ({x, y, t, s = 34, o = 1, c = C.gold, lift = 0, glow = 0, style}) => (
    <div style={{position: 'absolute', left: x, top: y - lift, transform: 'translate(-50%, -50%)', opacity: o, fontFamily: MONO, fontWeight: 700, fontSize: s, lineHeight: 1.15, color: c,
      background: `linear-gradient(180deg, ${rgba(c, 0.2)}, ${rgba(c, 0.08)})`, border: `2.5px solid ${rgba(c, 0.8)}`, borderRadius: s * 0.32, padding: `${s * 0.16}px ${s * 0.42}px`, whiteSpace: 'nowrap',
      boxShadow: `0 ${8 + lift * 0.3}px ${18 + lift * 0.4}px rgba(0,0,0,${0.35 + lift * 0.004})${glow > 0 ? `, 0 0 ${20 * glow}px ${rgba(c, 0.6 * glow)}` : ''}`, ...style}}>{t}</div>
  );
/** The probe: a blue rod from a grip at (x0, y) reaching right to tipX, with a small cradle at its tip. */
export const Probe: React.FC<{x0: number; y: number; tipX: number; o?: number; lit?: number}> = ({x0, y, tipX, o = 1, lit = 0}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
    <rect x={x0 - 70} y={y - 20} width={70} height={40} rx={12} fill="#2a3a56" stroke={C.blue} strokeWidth={3} />
    {[0, 1, 2].map(i => <line key={i} x1={x0 - 54 + i * 16} y1={y - 11} x2={x0 - 54 + i * 16} y2={y + 11} stroke={rgba(C.blue, 0.7)} strokeWidth={3} strokeLinecap="round" />)}
    <rect x={x0} y={y - 5} width={Math.max(0, tipX - x0)} height={10} rx={5} fill={lit > 0 ? mix('#4b78b8', '#9cc4ff', lit) : '#4b78b8'} stroke={C.blue} strokeWidth={1.5} />
    <path d={`M${tipX - 22},${y - 5} L${tipX - 22},${y - 22} M${tipX + 22},${y - 5} L${tipX + 22},${y - 22} M${tipX - 22},${y - 5} H${tipX + 22}`} stroke={C.blue} strokeWidth={5} strokeLinecap="round" fill="none" />
  </svg>
);

// ------------------------------------------------------------------------------------------ trees
export type TNode = {id: string; x: number; y: number; label: string; kids?: [string | null, string | null]};
/** A drawn binary tree: nodes as round plates with a label, leaves as small grey dots, edges between. */
export const TreeDraw: React.FC<{nodes: TNode[]; r?: number; o?: number; lit?: Record<string, number>; leafLit?: number; label?: (n: TNode) => React.ReactNode; s?: number}> = ({nodes, r = 40, o = 1, lit = {}, leafLit = 0, label, s = 36}) => {
  const by = Object.fromEntries(nodes.map(n => [n.id, n]));
  const edges: React.ReactNode[] = [], leaves: React.ReactNode[] = [];
  nodes.forEach(n => (n.kids ?? [null, null]).forEach((k, i) => {
    const t = k ? by[k] : {x: n.x + (i ? 1 : -1) * r * 1.5, y: n.y + r * 2.1};
    edges.push(<line key={`${n.id}${i}`} x1={n.x} y1={n.y} x2={t.x} y2={t.y} stroke="#5b6372" strokeWidth={4} strokeLinecap="round" />);
    if (!k) leaves.push(<circle key={`l${n.id}${i}`} cx={t.x} cy={t.y} r={9} fill={leafLit > 0 ? mix('#6b7280', C.slate, leafLit) : '#596170'} stroke={leafLit > 0 ? rgba(C.text, 0.6 * leafLit) : 'none'} strokeWidth={3} />);
  }));
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {edges}{leaves}
        {nodes.map(n => {
          const l = lit[n.id] ?? 0;
          return (
            <g key={n.id}>
              <circle cx={n.x + 3} cy={n.y + 6} r={r} fill="#000" opacity={0.35} />
              <circle cx={n.x} cy={n.y} r={r} fill={l > 0 ? mix('#2a3140', '#3a4a66', l) : '#2a3140'} stroke={l > 0 ? mix('#7a8496', C.blue, l) : '#7a8496'} strokeWidth={3.5} />
              <ellipse cx={n.x - r * 0.25} cy={n.y - r * 0.45} rx={r * 0.5} ry={r * 0.2} fill="#fff" opacity={0.07} />
            </g>
          );
        })}
      </svg>
      {nodes.map(n => <div key={n.id} style={{position: 'absolute', left: n.x - r, top: n.y - r, width: 2 * r, height: 2 * r, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: s, color: C.gold}}>{label ? label(n) : n.label}</div>)}
    </div>
  );
};
/** A small round number badge (gold), centred on (x, y). */
export const NumBadge: React.FC<{x: number; y: number; v?: React.ReactNode; p?: number; glow?: number; blank?: boolean; s?: number}> = ({x, y, v, p = 1, glow = 0, blank, s = 26}) => (
  <div style={{position: 'absolute', left: x - s * 0.8, top: y - s * 0.8, width: s * 1.6, height: s * 1.6, borderRadius: '50%', boxSizing: 'border-box',
    background: blank ? '#1a1e26' : `radial-gradient(circle at 35% 30%, #ffd690, ${C.gold} 55%, #b77d22)`, border: blank ? `2px dashed ${rgba(C.gold, 0.5)}` : `2px solid #8a5a12`,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: s, color: '#2e1d04',
    transform: `scale(${blank ? 1 : 0.4 + 0.6 * p})`, opacity: blank ? 1 : Math.min(1, p * 1.5), boxShadow: glow > 0 ? `0 0 ${26 * glow}px ${rgba(C.gold, 0.9 * glow)}` : '0 4px 10px rgba(0,0,0,0.4)'}}>{blank ? null : v}</div>
);

// ------------------------------------------------------------------------------------------ the gliding club
/** Rolling hills in thin line art, between y0 (horizon) and y1, across x0..x1; deterministic. */
export const Hills: React.FC<{x0?: number; x1?: number; y0: number; layers?: number; c?: string; o?: number}> = ({x0 = 60, x1 = 1860, y0, layers = 3, c = '#56657a', o = 1}) => (
  <g opacity={o}>
    {Array.from({length: layers}, (_, k) => {
      const pts: string[] = [];
      for (let i = 0; i <= 48; i++) {
        const t = i / 48, x = x0 + (x1 - x0) * t;
        const y = y0 + k * 34 - 40 * Math.sin(t * Math.PI * (1.6 + k * 0.7) + k * 1.3) * (0.6 + 0.4 * Math.sin(t * 5 + k)) - 22 * Math.sin(t * 11 + k * 2);
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return <polyline key={k} points={pts.join(' ')} fill="none" stroke={c} strokeWidth={2.2 - k * 0.4} strokeLinejoin="round" opacity={1 - k * 0.22} />;
    })}
  </g>
);
/** A sailplane in thin line art, nose to the right, at (x, y) (fuselage centre), scale k. Long slender wings, T-tail. */
export const Sailplane: React.FC<{x: number; y: number; k?: number; c?: string}> = ({x, y, k = 1, c = '#c9d2df'}) => (
  <g transform={`translate(${x},${y}) scale(${k})`} fill="none" stroke={c} strokeWidth={2.4 / k} strokeLinejoin="round" strokeLinecap="round">
    {/* fuselage */}
    <path d="M-150,-4 C-90,-10 -10,-14 40,-16 C70,-17 92,-12 100,-4 C104,2 96,8 80,9 C40,10 -60,6 -150,2 Z" fill="#1b2230" />
    {/* canopy */}
    <path d="M40,-16 C52,-30 78,-28 92,-10" fill={rgba('#9fd0ff', 0.25)} />
    {/* wing, seen nearly edge-on from the front-quarter: a long thin blade */}
    <path d="M10,-6 L-30,-4 L-260,10 L-262,14 L-30,6 L16,4 Z" fill="#1b2230" />
    <path d="M30,-8 L60,-10 L330,-30 L334,-26 L64,-2 L34,0 Z" fill="#1b2230" />
    {/* T-tail */}
    <path d="M-140,-2 L-158,-46 L-146,-46 L-126,-4" fill="#1b2230" />
    <path d="M-176,-46 L-128,-46" />
    {/* wheel and wing-tip wheel resting on the grass */}
    <circle cx={10} cy={14} r={6} fill="#1b2230" />
    <circle cx={-258} cy={16} r={3} />
  </g>
);
/** The flight logger: a small dark box with a one-line display. text shows on the display; lit (0..1) lights it. */
export const Logger: React.FC<{x: number; y: number; w: number; h: number; lit?: number; text?: React.ReactNode; switchOn?: number; fs?: number}> = ({x, y, w, h, lit = 0, text, switchOn = 0, fs = 110}) => {
  const dx = w * 0.1, dy = h * 0.22, dw = w * 0.72, dh = h * 0.56;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
      <svg width={w + 160} height={h + 40} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <rect x={8} y={14} width={w} height={h} rx={26} fill="#000" opacity={0.45} />
        <rect x={0} y={0} width={w} height={h} rx={26} fill="#2a2f38" stroke="#4a515d" strokeWidth={3} />
        <rect x={6} y={6} width={w - 12} height={16} rx={8} fill="#fff" opacity={0.06} />
        {/* screws */}
        {[[22, 22], [w - 22, 22], [22, h - 22], [w - 22, h - 22]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={7} fill="#4a515d" /><line x1={a - 4} y1={b} x2={a + 4} y2={b} stroke="#2a2f38" strokeWidth={2} /></g>)}
        {/* display well */}
        <rect x={dx - 8} y={dy - 8} width={dw + 16} height={dh + 16} rx={14} fill="#161a20" />
        <rect x={dx} y={dy} width={dw} height={dh} rx={8} fill={lit > 0 ? mix('#0b0e12', '#1b2a22', lit) : '#0b0e12'} stroke={lit > 0 ? rgba(C.green, 0.25 * lit) : '#000'} strokeWidth={2} />
        {/* the switch: a toggle on a plate, to the right of the display */}
        <rect x={w * 0.86 - 26} y={h * 0.5 - 46} width={52} height={92} rx={10} fill="#1d2128" stroke="#4a515d" strokeWidth={2} />
        <g transform={`translate(${w * 0.86},${h * 0.5}) rotate(${lerp(30, -30, switchOn)})`}>
          <rect x={-7} y={-52} width={14} height={52} rx={7} fill="#c9ced8" />
          <circle cx={0} cy={-52} r={11} fill="#e6e9ef" stroke="#8b93a1" strokeWidth={2} />
        </g>
        <circle cx={w * 0.86} cy={h * 0.5 + 60} r={6} fill={lit > 0 ? C.green : '#33402f'} opacity={0.4 + 0.6 * lit} />
        <text x={w * 0.86} y={h * 0.5 + 92} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={700} fill="#7c8592">ON</text>
      </svg>
      <div style={{position: 'absolute', left: dx, top: dy, width: dw, height: dh, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: fs,
        color: mix('#1f2a24', '#b8f5cf', lit), textShadow: lit > 0 ? `0 0 ${18 * lit}px ${rgba(C.green, 0.55 * lit)}` : undefined, whiteSpace: 'pre', letterSpacing: 2}}>{text}</div>
    </div>
  );
};
/** The club's little printer (a squat box with a slot on top), at (x, y), w wide. The strip comes out of its slot upward. */
export const Printer: React.FC<{x: number; y: number; w?: number; busy?: number}> = ({x, y, w = 300, busy = 0}) => {
  const h = w * 0.55;
  return (
    <svg width={w + 40} height={h + 40} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      <rect x={8} y={14} width={w} height={h} rx={22} fill="#000" opacity={0.4} />
      <path d={`M0,${h * 0.25} Q0,0 ${w * 0.18},0 H${w * 0.82} Q${w},0 ${w},${h * 0.25} V${h - 20} Q${w},${h} ${w - 20},${h} H20 Q0,${h} 0,${h - 20} Z`} fill="#d9d3c4" stroke="#8f8774" strokeWidth={3} />
      <path d={`M${w * 0.06},${h * 0.2} H${w * 0.94}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={4} strokeLinecap="round" />
      <rect x={w * 0.2} y={-6} width={w * 0.6} height={16} rx={6} fill="#3b3a36" />
      <rect x={w * 0.08} y={h * 0.5} width={w * 0.3} height={h * 0.22} rx={6} fill="#2b2f36" />
      <circle cx={w * 0.78} cy={h * 0.62} r={12} fill={busy > 0 ? mix('#5b6b55', C.green, busy) : '#5b6b55'} />
      <circle cx={w * 0.64} cy={h * 0.62} r={9} fill="#a39b86" />
    </svg>
  );
};
/** A vertical paper strip coming up out of the printer's slot: lines bottom-up (newest nearest the slot); slot at (cx, y). */
export const PaperStrip: React.FC<{cx: number; y: number; w?: number; lines: React.ReactNode[]; shown: number; lineH?: number; s?: number; tear?: number[]; tearO?: number; o?: number}> = ({cx, y, w = 220, lines, shown, lineH = 46, s = 26, tear = [], tearO = 1, o = 1}) => {
  const n = Math.max(0, shown);
  const H = n * lineH + 14;
  return (
    <div style={{position: 'absolute', left: cx - w / 2, top: y - H, width: w, height: H, opacity: o, overflow: 'hidden'}}>
      <svg width={w} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M0,10 ${Array.from({length: 11}, (_, i) => `L${(i * w) / 10},${i % 2 ? 0 : 10}`).join(' ')} V${H} H0 Z`} fill="#ece3cc" stroke="#b9ad8f" strokeWidth={1.5} />
        {tear.map(i => i < n ? <path key={i} d={`M4,${H - i * lineH - 4} H${w - 4}`} stroke={C.blue} strokeWidth={2.5} strokeDasharray="6 5" opacity={tearO} /> : null)}
      </svg>
      {lines.slice(0, Math.ceil(n)).map((l, i) => (
        <div key={i} style={{position: 'absolute', left: 0, width: w, top: H - (i + 1) * lineH - 2, height: lineH, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: '#2e2a22', whiteSpace: 'pre'}}>{l}</div>
      ))}
    </div>
  );
};
export const useFade = (k: string | number, dur = 12, d = 0) => { const S = useS(); return S.on(k, d) ? S.ease(k, dur, d) : 0; };
export {interpolate, CL, leanGeom};
