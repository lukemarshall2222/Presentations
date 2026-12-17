// Shared helpers for Part 15's scene files (not a scene module).
import React from 'react';
import {C, FONT, MONO, In, Svg, rgba, useS} from '../kit';
import {GoalChip, Illus, W, type Status} from '../series';
export {Fx, Illus, GoalChip, Code, W} from '../series';
export {rgba};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export type K = string | number;

/** The four inks of the click pen (recurring element), one per part of the video. */
export const INK = [
  {c: C.blue, name: 'teaching languages'},
  {c: C.violet, name: 'graphs with gotos'},
  {c: C.teal, name: 'small commands'},
  {c: C.amber, name: 'older code'},
];
export const TEACH = C.blue, GRAPH = C.violet, CMD = C.teal, OLD = C.amber;
export const PAPER = '#e9dfc6', PINK = '#2a1f12';
export const YEL = '#ffd24d'; // the micro-Python edge
export const AMB = W.unknown; // old syntax

const hex = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const mix = (a: string, b: string, t: number) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(t))).join(',')})`;
};

// ---- listings with annotation lines in green, and MLCFG's keywords -------------------------------
// The series Code card colours every comment grey and doesn't know cfg/goto/switch; this part-local card has
// the same look, and adds an edge colour, green annotation lines and openable gaps between lines.
type L = 'c' | 'py' | 'cfg' | 'whyml' | 'plain' | 'old';
const KW: Record<string, string[]> = {
  c: ['int', 'void', 'return', 'if', 'else', 'while', 'for', 'do', 'break', 'goto', '#include'],
  py: ['def', 'return', 'if', 'elif', 'else', 'while', 'for', 'in', 'and', 'or', 'not', 'import', 'from', 'range'],
  cfg: ['let', 'rec', 'cfg', 'with', 'var', 'ghost', 'goto', 'switch', 'end', 'return', 'absurd', 'True', 'False', 'module', 'scope', 'forall', 'exists'],
  whyml: ['let', 'rec', 'in', 'ref', 'use', 'import', 'module', 'end', 'match', 'with', 'fun', 'val', 'any', 'inductive', 'forall', 'exists', 'function', 'predicate',
    'lemma', 'axiom', 'goal', 'begin', 'while', 'true', 'do', 'done', 'label', 'at', 'type', 'abstract', 'scope', 'namespace', 'meta', 'loop', 'model', 'if', 'then', 'else', 'diverges', 'clone'],
  plain: [], old: [],
};
const SPEC = ['requires', 'ensures', 'invariant', 'variant', 'raises', 'writes', 'reads'];
/** Paint a fragment of code in the series palette. */
export const pw = (s: string, lang: L = 'whyml', base: string = C.text): React.ReactNode[] => {
  if (lang === 'old') return [<span key={0} style={{color: AMB, fontWeight: 600}}>{s}</span>];
  if ((lang === 'c' && /^\s*(\/\/@|\/\*@|@)/.test(s)) || (lang === 'py' && /^\s*#@/.test(s))) return [<span key={0} style={{color: W.proved, fontWeight: 600}}>{s}</span>];
  const kw = new Set(KW[lang]);
  return s.split(/(\(\*.*?\*\)|\/\*.*?\*\/|\/\/.*$|\[@[^\]]*\]|"[^"]*"|#?[A-Za-z_][A-Za-z0-9_']*|\d[\d_]*)/).filter(t => t !== undefined && t !== '').map((t, i) => {
    let col = base, wt = 500;
    if ((/^\(\*/.test(t) && lang !== 'c') || (lang === 'c' && /^\/[/*]/.test(t))) return <span key={i} style={{color: W.comment, fontStyle: 'italic'}}>{t}</span>;
    if (/^"/.test(t)) col = W.str;
    else if (/^\[@/.test(t)) col = W.ghost;
    else if ((lang === 'cfg' || lang === 'whyml') && SPEC.includes(t)) { col = W.spec; wt = 700; }
    else if (kw.has(t)) { col = W.kw; wt = 700; }
    else if (/^\d/.test(t)) col = W.num;
    return <span key={i} style={{color: col, fontWeight: wt}}>{t}</span>;
  });
};
export const LH = 1.38, PADX = 26, PADY = 18, TH = 42;
export const cw = (s: number) => s * 0.6;
/** Top of line i (0-based) and left of column c inside a Lst placed at (x, y). */
export const lY = (y: number, i: number, s: number, title = false) => y + 2 + PADY + (title ? TH : 0) + i * s * LH;
export const lX = (x: number, c: number, s: number) => x + 6 + PADX + c * cw(s);
export const lstH = (n: number, s: number, title = false) => 4 + 2 * PADY + (title ? TH : 0) + n * s * LH;
export const Lst: React.FC<{code: string; lang?: L; s?: number; edge?: string; title?: React.ReactNode; tag?: string; w?: number; hl?: number[]; hlColor?: string; op?: (i: number) => number;
  gap?: Record<number, number>; nodes?: Record<number, React.ReactNode>; dy?: (i: number) => number; bg?: string; style?: React.CSSProperties}> =
  ({code, lang = 'whyml', s = 26, edge = W.proved, title, tag, w, hl = [], hlColor = C.gold, op, gap = {}, nodes = {}, dy, bg = W.code, style}) => {
    const lines = code.replace(/^\n+|\s+$/g, '').split('\n');
    return (
      <div style={{width: w, boxSizing: 'border-box', background: bg, border: `2px solid ${W.codeEdge}`, borderLeft: `6px solid ${edge}`, borderRadius: 16, padding: `${PADY}px ${PADX}px`, color: C.text,
        boxShadow: '0 16px 40px rgba(0,0,0,0.4)', ...style}}>
        {title || tag ? (
          <div style={{display: 'flex', justifyContent: 'space-between', gap: 24, height: TH, fontFamily: FONT, fontSize: 24, lineHeight: '30px', color: C.dim, whiteSpace: 'nowrap'}}>
            <span style={{fontFamily: MONO, color: C.slate}}>{title}</span><span style={{fontStyle: 'italic'}}>{tag}</span>
          </div>
        ) : null}
        {lines.map((ln, i) => {
          const lit = hl.includes(i + 1);
          return (
            <div key={i} style={{height: s * LH, lineHeight: `${s * LH}px`, marginTop: gap[i + 1] || 0, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text, opacity: op ? op(i + 1) : 1,
              transform: dy ? `translateY(${dy(i + 1)}px)` : undefined, marginLeft: -PADX, marginRight: -PADX, paddingLeft: PADX, paddingRight: PADX,
              background: lit ? rgba(hlColor, 0.17) : undefined, boxShadow: lit ? `inset 5px 0 0 ${hlColor}` : undefined}}>{nodes[i + 1] ?? (ln ? pw(ln, lang) : ' ')}</div>
          );
        })}
      </div>
    );
  };

// ---- positioned bits ----------------------------------------------------------------------------
export const Lb: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; mono?: boolean; center?: boolean; it?: boolean; wt?: number; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, at = 0, d = 0, out, s = 28, c = C.text, mono, center, it, wt = 600, from = 'fade', style, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, color: c, fontWeight: wt, fontStyle: it ? 'italic' : undefined, textAlign: center ? 'center' : undefined, lineHeight: 1.28, whiteSpace: w ? undefined : 'nowrap', ...style}}>{children}</div>
    </In>
  );
/** Inline mono. */
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.text, children}) => <span style={{fontFamily: MONO, color: c, fontSize: '0.95em', whiteSpace: 'pre'}}>{children}</span>;
export const Note: React.FC<{at?: K; d?: number; y?: number; x?: number; out?: K; c?: string; children?: React.ReactNode}> = ({at = 0, d = 0, y = 976, x = 100, out, c = C.dim, children}) => (
  <In at={at} d={d} x={x} y={y} from="fade" out={out}>
    <div style={{fontFamily: FONT, fontSize: 25, fontStyle: 'italic', color: c, whiteSpace: 'nowrap'}}>{children}</div>
  </In>
);
/** A term and its definition, said once where it first appears. */
export const Term: React.FC<{at?: K; d?: number; x: number; y: number; w?: number; word: React.ReactNode; out?: K; c?: string; s?: number; children?: React.ReactNode}> = ({at = 0, d = 0, x, y, w, word, out, c = C.gold, s = 26, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{fontFamily: FONT, fontSize: s, lineHeight: 1.3, color: C.slate, whiteSpace: w ? 'normal' : 'nowrap', boxSizing: 'border-box', padding: '8px 18px', borderRadius: 10, background: rgba(C.panel, 0.92), border: `1.5px solid ${rgba(c, 0.5)}`}}>
      <span style={{color: c, fontWeight: 800}}>{word}</span>{': '}{children}
    </div>
  </In>
);
export const ChipAt: React.FC<{x: number; y: number; name?: string; status: Status; from?: Status; flip?: K; at?: K; d?: number; size?: number; out?: K}> =
  ({x, y, name = '', status, from, flip, at = 0, d = 0, size = 26, out}) => (
    <In at={at} d={d} x={x} y={y} from="pop" out={out}><GoalChip name={name} status={status} from={from} at={flip} size={size} style={{background: W.code}} /></In>
  );
export const StatusKey: React.FC<{x: number; y: number; at?: K; d?: number; size?: number; center?: boolean}> = ({x, y, at = 0, d = 0, size = 24}) => (
  <In at={at} d={d} x={x} y={y} from="fade">
    <div style={{display: 'flex', gap: 22}}>
      <GoalChip name="proved" status="proved" size={size} /><GoalChip name="unknown" status="unknown" size={size} /><GoalChip name="invalid" status="invalid" size={size} /><GoalChip name="timeout" status="timeout" size={size} />
    </div>
  </In>
);

// ---- the four-colour click pen (recurring) -------------------------------------------------------
/** The pen, upright. Local box 170 x 600; press[i] (0..1) pushes tab i down and shows that ink at the tip. */
export const Pen: React.FC<{x: number; y: number; k?: number; press: number[]}> = ({x, y, k = 1, press}) => {
  const best = press.reduce((b, p, i) => (p > press[b] ? i : b), 0);
  const tip = press[best];
  return (
    <svg viewBox="0 0 170 600" width={170 * k} height={600 * k} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      {INK.map((q, i) => <rect key={i} x={16 + i * 36} y={8 + press[i] * 46} width={30} height={110} rx={10} fill={q.c} stroke={rgba('#000000', 0.35)} strokeWidth={2} />)}
      <path d={`M66,548 L104,548 L92,${560 + tip * 30} Q85,${572 + tip * 30} 78,${560 + tip * 30} Z`} fill={tip > 0.05 ? INK[best].c : '#8a93ab'} opacity={tip > 0.05 ? 1 : 0.4} />
      <path d="M22,440 L148,440 L106,552 L64,552 Z" fill="#c9cfdf" />
      <path d="M22,440 L70,440 L78,552 L64,552 Z" fill="#eef1f8" />
      <rect x={8} y={74} width={154} height={372} rx={26} fill="#eef1f8" />
      <rect x={118} y={74} width={44} height={372} rx={22} fill="#c9cfdf" />
      <rect x={8} y={396} width={154} height={22} fill="#7d88a6" />
      <rect x={34} y={150} width={18} height={180} rx={9} fill="#ffffff" />
    </svg>
  );
};
/** The small pen at the top right that clicks as a part begins. */
export const PenCorner: React.FC<{tab: number; at?: K}> = ({tab, at = 0}) => {
  const S = useS();
  const p = S.ease(at, 9, 12);
  return (
    <div style={{opacity: S.lin(0, 8), color: C.text}}>
      <Pen x={1764} y={34} k={0.32} press={[0, 1, 2, 3].map(i => (i === tab ? p : 0))} />
      <div style={{position: 'absolute', right: 1920 - 1746, top: 96, textAlign: 'right', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 800, fontSize: 28, color: INK[tab].c, opacity: S.lin(at, 10, 18)}}>{INK[tab].name}</div>
    </div>
  );
};

// ---- the treasure map (recurring: S2-2, called back in S2-5) ---------------------------------------
export const ISLE = {
  entry: [150, 150], L: [520, 200], invariant: [1050, 215], cond: [1090, 590], exit: [1380, 480], do: [500, 580],
} as const;
export type Isle = keyof typeof ISLE;
export const EDGES: {k: string; a: Isle; b: Isle; t: string; bend: number; off?: number}[] = [
  {k: 'i0', a: 'entry', b: 'L', t: 'i <- 0', bend: -30},
  {k: 'ma', a: 'L', b: 'invariant', t: 'm <- a[i]', bend: -50},
  {k: 'inc', a: 'invariant', b: 'cond', t: 'i <- i+1', bend: -50},
  {k: 'ge', a: 'cond', b: 'exit', t: 'i >= n', bend: 34, off: 44},
  {k: 'lt', a: 'cond', b: 'do', t: 'i < n', bend: 40, off: 46},
  {k: 'le', a: 'do', b: 'invariant', t: 'a[i] <= m', bend: 20},
  {k: 'gt', a: 'do', b: 'L', t: 'a[i] > m', bend: -40},
];
const bez = (a: readonly number[], c: number[], b: readonly number[], t: number) => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]];
const edgeGeo = (a: readonly number[], b: readonly number[], bend: number) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
  return {c: [(a[0] + b[0]) / 2 - (dy / len) * bend * 2, (a[1] + b[1]) / 2 + (dx / len) * bend * 2], len};
};
/** The map, in a 1500 x 720 local box scaled to width w. */
export const TMap: React.FC<{x: number; y: number; w: number; unroll?: number; isle: Partial<Record<Isle, number>>; path: Partial<Record<string, number>>; labels?: boolean; fs?: number; rose?: number;
  trace?: {edges: string[]; p: number}[]; names?: Partial<Record<Isle, string>>; pos?: Partial<Record<Isle, readonly [number, number]>>; flags?: React.ReactNode}> =
  ({x, y, w, unroll = 1, isle, path, labels = true, fs = 34, rose = 0, trace = [], names = {}, pos = {}, flags}) => {
    const P = (i: Isle) => pos[i] ?? ISLE[i];
    const ink = '#4a3018';
    const seg = (a: Isle, b: Isle, bend: number) => {
      const g = edgeGeo(P(a), P(b), bend);
      const t0 = Math.min(0.3, 84 / g.len), t1 = 1 - Math.min(0.3, 92 / g.len);
      return {...g, t0, t1, at: (t: number) => bez(P(a), g.c, P(b), t0 + (t1 - t0) * t)};
    };
    return (
      <svg viewBox="0 0 1500 720" width={w} height={w * 0.48} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
        <defs>
          <clipPath id={`unr${Math.round(x)}`}><rect x={-30} y={-40} width={60 + 1500 * unroll} height={800} /></clipPath>
          <radialGradient id="parch" cx="50%" cy="45%" r="75%"><stop offset="0%" stopColor="#efe0b8" /><stop offset="75%" stopColor="#dcc592" /><stop offset="100%" stopColor="#b99a62" /></radialGradient>
        </defs>
        <g clipPath={`url(#unr${Math.round(x)})`}>
          <path d="M6,14 L210,2 L520,12 L880,0 L1240,10 L1490,4 L1498,180 L1488,420 L1496,706 L1200,716 L820,706 L430,718 L120,708 L4,714 L12,470 L2,230 Z" fill="url(#parch)" stroke="#8d6c3a" strokeWidth={5} />
          {[[300, 640], [820, 420], [1300, 130], [760, 90]].map(([a, b], i) => <path key={i} d={`M${a - 40},${b} q10,-12 20,0 t20,0 t20,0 t20,0`} fill="none" stroke="#a5854f" strokeWidth={4} opacity={0.7} />)}
          {EDGES.map(e => {
            const p = path[e.k] ?? 0; if (p <= 0) return null;
            const g = seg(e.a, e.b, e.bend), n = Math.max(6, Math.round((g.len - 160) / 22));
            const mid = g.at(0.5), q = g.at(0.52); let ang = Math.atan2(q[1] - mid[1], q[0] - mid[0]) * 180 / Math.PI; if (ang > 90 || ang < -90) ang += 180;
            const tip = g.at(1), pr = g.at(0.96), ta = Math.atan2(tip[1] - pr[1], tip[0] - pr[0]) * 180 / Math.PI;
            return (
              <g key={e.k}>
                {Array.from({length: n + 1}, (_, i) => i / n).filter(t => t <= p + 1e-6 && t < 0.97).map(t => { const [cx, cy] = g.at(t); return <circle key={t} cx={cx} cy={cy} r={labels ? 5 : 8} fill="#8c2f1b" />; })}
                {p > 0.95 ? <polygon points={labels ? '6,0 -20,-12 -20,12' : '10,0 -30,-18 -30,18'} fill="#8c2f1b" transform={`translate(${tip[0]},${tip[1]}) rotate(${ta})`} /> : null}
                {labels ? <text transform={`translate(${mid[0]},${mid[1]}) rotate(${ang})`} y={e.off ?? -16} textAnchor="middle" fontFamily={MONO} fontSize={fs * 0.94} fontWeight={700} fill={ink} opacity={clamp01(p * 2 - 1)}>{e.t}</text> : null}
              </g>
            );
          })}
          {trace.map((tr, k) => tr.p > 0 ? (
            <g key={k}>{tr.edges.map((ek, j) => {
              const e = EDGES.find(q => q.k === ek)!; const loc = clamp01(tr.p * tr.edges.length - j); if (loc <= 0) return null;
              const g = edgeGeo(P(e.a), P(e.b), e.bend);
              const pts = Array.from({length: 31}, (_, i) => bez(P(e.a), g.c, P(e.b), (i / 30) * loc)).map(q => `${q[0]},${q[1]}`).join(' ');
              return <polyline key={ek} points={pts} fill="none" stroke={k ? '#b14fd1' : '#6b35c9'} strokeWidth={k ? 9 : 18} opacity={k ? 0.95 : 0.5} strokeLinecap="round" />;
            })}</g>
          ) : null)}
          {(Object.keys(ISLE) as Isle[]).map(i => {
            const o = isle[i] ?? 0; if (o <= 0) return null;
            const [cx, cy] = P(i);
            const nm = names[i] ?? i, rw = Math.max(78, nm.length * fs * 0.32 + 26);
            return (
              <g key={i} opacity={o} transform={`translate(${cx},${cy})`}>
                <path d={`M${-rw},6 q${-6},-44 ${rw * 0.55},-48 q${rw * 0.45},-16 ${rw * 0.9},2 q${rw * 0.62},6 ${rw * 0.55},48 q-10,44 ${-rw * 0.7},44 q${-rw * 0.5},16 ${-rw * 0.85},0 q${-rw * 0.5},0 ${-rw * 0.45},-46 Z`} fill="#9dab6b" stroke={ink} strokeWidth={5} />
                <text y={fs * 0.34} textAnchor="middle" fontFamily={FONT} fontSize={fs} fontWeight={800} fill="#23180b">{nm}</text>
              </g>
            );
          })}
          {rose > 0 ? (
            <g transform={`translate(${P('invariant')[0] + 190},${P('invariant')[1] - 60}) scale(${0.6 + 0.4 * rose}) rotate(${(1 - rose) * -60})`} opacity={rose}>
              <circle r={46} fill="#f5ead0" stroke={ink} strokeWidth={4} />
              {[0, 90, 180, 270].map(a => <polygon key={a} points="0,-60 11,-11 -11,-11" fill={a ? '#7a5a2c' : '#8c2f1b'} transform={`rotate(${a})`} />)}
              {[45, 135, 225, 315].map(a => <polygon key={a} points="0,-38 8,-8 -8,-8" fill="#b79a63" transform={`rotate(${a})`} />)}
            </g>
          ) : null}
          {flags}
        </g>
        {unroll < 0.995 && unroll > 0 ? <rect x={1500 * unroll - 8} y={-10} width={50} height={740} rx={24} fill="#c9a868" stroke="#8d6c3a" strokeWidth={4} /> : null}
      </svg>
    );
  };

/** A little person, standing at the origin (feet at 0,0), about 120 tall. */
export const Person: React.FC<{c?: string; hat?: React.ReactNode; step?: number; arm?: [number, number]}> = ({c = '#8fa3cf', hat, step = 0, arm = [34, -70]}) => (
  <g stroke={c} strokeWidth={9} strokeLinecap="round" fill="none">
    <line x1={0} y1={-42} x2={-12 - step * 8} y2={0} /><line x1={0} y1={-42} x2={12 + step * 8} y2={0} />
    <line x1={0} y1={-84} x2={0} y2={-42} strokeWidth={16} />
    <line x1={0} y1={-80} x2={arm[0]} y2={arm[1]} /><line x1={0} y1={-80} x2={-20} y2={-50} />
    <circle cx={0} cy={-104} r={14} fill={c} stroke="none" />{hat}
  </g>
);
export {Svg};
