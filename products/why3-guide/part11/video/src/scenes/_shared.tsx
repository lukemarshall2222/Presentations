// Shared helpers for Part 11's scene files (not a scene module).
import React, {useContext} from 'react';
import {C, FONT, MONO, In, rgba, useS, interpolate, CL, SceneCtx} from '../kit';
import {GoalChip, W, type Status} from '../series';
import {SCENES} from '../script.mjs';
export {Fx, Illus, GoalChip, Code, Verdict, W} from '../series';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
type K = string | number;

const hx = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const mix = (a: string, b: string, t: number) => {
  const A = hx(a), B = hx(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(t))).join(',')})`;
};

/** Positioned text that fades or springs in on a cue. */
export const Lb: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; mono?: boolean; center?: boolean; it?: boolean; wt?: number; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, at = 0, d = 0, out, s = 28, c = C.text, mono, center, it, wt = 600, from = 'fade', style, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, color: c, fontWeight: wt, fontStyle: it ? 'italic' : undefined, textAlign: center ? 'center' : undefined, lineHeight: 1.25, whiteSpace: w ? undefined : 'nowrap', ...style}}>{children}</div>
    </In>
  );

/** Inline mono span. */
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.text, children}) => <span style={{fontFamily: MONO, color: c}}>{children}</span>;

/** The series status chip placed on the board, appearing on a cue (optionally flipping status later). */
export const ChipAt: React.FC<{x: number; y: number; name?: string; status: Status; from?: Status; flip?: K; at?: K; d?: number; size?: number; out?: K; word?: boolean}> =
  ({x, y, name = '', status, from, flip, at = 0, d = 0, size = 26, out, word}) => (
    <In at={at} d={d} x={x} y={y} from="pop" out={out}>
      <GoalChip name={name} status={status} from={from} at={flip} size={size} word={word} />
    </In>
  );

/** The detached chip (this part's addition to the chip family): hollow and grey, with the word. */
export const Detached: React.FC<{name: string; size?: number; word?: boolean}> = ({name, size = 26, word = true}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: size * 0.4, padding: `${size * 0.22}px ${size * 0.55}px ${size * 0.22}px ${size * 0.25}px`,
    borderRadius: size, border: `3px dashed ${W.timeout}`, background: 'transparent', color: C.text, fontFamily: MONO, fontSize: size, fontWeight: 600, whiteSpace: 'nowrap'}}>
    <span style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size * 1.25, height: size * 1.25, borderRadius: '50%', boxSizing: 'border-box',
      border: `3px solid ${W.timeout}`, color: W.timeout, fontFamily: FONT, fontWeight: 800, fontSize: size * 0.8}}>○</span>
    <span style={{color: C.text}}>{name}</span>
    {word ? <span style={{fontFamily: FONT, fontSize: Math.max(24, size * 0.75), color: W.timeout}}>detached</span> : null}
  </div>
);

/** The obsolete chip: amber, with the word. */
export const Obsolete: React.FC<{name: string; size?: number}> = ({name, size = 26}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: size * 0.4}}>
    <GoalChip name={name} status="unknown" size={size} />
    <span style={{fontFamily: FONT, fontSize: Math.max(24, size * 0.8), fontWeight: 700, color: W.unknown}}>obsolete</span>
  </div>
);

/** A bump that rises on a cue and settles part-way: 0 -> 1 -> rest. */
export const useBump = () => {
  const S = useS();
  return (k: K, rest = 0.35, d = 0) => {
    if (!S.on(k, d)) return 0;
    const t = S.f - S.at(k, d);
    return interpolate(t, [0, 8, 22], [0, 1, rest], CL);
  };
};

/** Typing reveal: how many characters of `s` show, starting on a cue. */
export const useType = () => {
  const S = useS();
  return (s: string, k: K, cps = 40, d = 0) => {
    if (!S.on(k, d)) return '';
    const n = Math.floor(((S.f - S.at(k, d)) / 30) * cps);
    return s.slice(0, Math.max(0, n));
  };
};

// ---- the tree rings (recurring element) ---------------------------------------------------------
export const RING_NAMES = ['the session', 'replay', 'the session command', 'strategies'];
const RADII = [84, 150, 216, 284];        // outer radius of each ring at full size (R = 284)
const WOOD = ['#7a5a3a', '#6a4d31', '#7a5a3a', '#5a3f27'];
const wob = (i: number, a: number) => 1 + 0.028 * Math.sin(3 * a + i * 1.7) + 0.018 * Math.sin(5 * a + i * 0.9) + 0.012 * Math.sin(8 * a + i * 2.3);
const ringPath = (cx: number, cy: number, r: number, i: number) => {
  const n = 72;
  let d = '';
  for (let k = 0; k <= n; k++) {
    const a = (k / n) * Math.PI * 2;
    const rr = r * wob(i, a);
    d += `${k === 0 ? 'M' : 'L'}${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`;
  }
  return d + 'Z';
};
/** The trunk cross-section. draw[i]: ring i's outline drawn (0..1); fill[i]: its wood shown; warm[i]: warmed to green; label[i]: label opacity; lit[i]: glow. */
export const RingsSvg: React.FC<{cx: number; cy: number; s?: number; draw?: number[]; fill?: number[]; warm?: number[]; label?: number[]; lit?: number[]; uid?: string}> =
  ({cx, cy, s = 1, draw = [1, 1, 1, 1], fill = [1, 1, 1, 1], warm = [0, 0, 0, 0], label = [0, 0, 0, 0], lit = [0, 0, 0, 0], uid = 'r'}) => (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      {[3, 2, 1, 0].map(i => {
        const r = RADII[i];
        const d = ringPath(0, 0, r, i);
        const len = 2 * Math.PI * r * 1.05;
        const base = mix(WOOD[i], W.proved, warm[i] * 0.85);
        return (
          <g key={i}>
            {fill[i] > 0 ? <path d={d} fill={base} opacity={fill[i]} /> : null}
            {lit[i] > 0 ? <path d={d} fill="none" stroke={W.proved} strokeWidth={14} opacity={0.5 * lit[i]} /> : null}
            {draw[i] > 0 ? <path d={d} fill="none" stroke={i === 3 ? '#3b2716' : '#2e1f12'} strokeWidth={i === 3 ? 12 : 5} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - draw[i])} /> : null}
          </g>
        );
      })}
      {/* fine growth lines inside each ring */}
      {[0, 1, 2, 3].map(i => fill[i] > 0 ? (
        <path key={'g' + i} d={ringPath(0, 0, RADII[i] - (i === 0 ? 40 : 30), i + 7)} fill="none" stroke={rgba('#2e1f12', 0.45)} strokeWidth={2} opacity={fill[i]} />
      ) : null)}
      <circle cx={0} cy={0} r={8} fill="#2e1f12" opacity={fill[0]} />
      <defs>
        {[0, 1, 2, 3].map(i => {
          const r = i === 0 ? 50 : (RADII[i] + RADII[i - 1]) / 2 - 2;
          return <path key={i} id={`${uid}-arc${i}`} d={`M ${-r},0 A ${r},${r} 0 0 1 ${r},0`} />;
        })}
      </defs>
      {[0, 1, 2, 3].map(i => label[i] > 0 ? (
        <text key={'t' + i} fontFamily={FONT} fontWeight={800} fontSize={i === 0 ? 24 : 28} fill={warm[i] > 0.5 ? '#0d2a18' : '#f3e2c8'} opacity={label[i]} letterSpacing={1}>
          <textPath href={`#${uid}-arc${i}`} startOffset="50%" textAnchor="middle">{RING_NAMES[i]}</textPath>
        </text>
      ) : null)}
    </g>
  );

const MINI = {cx: 1770, cy: 120, s: 0.25};
const chOf = (id: string) => (SCENES.find((x: any) => x.id === id) as any)?.ch ?? 0;
/** The rings in the top-right corner: earlier parts' rings warm, the current part's ring bright. */
export const MiniRings: React.FC<{o?: number}> = ({o = 1}) => {
  const {id} = useContext(SceneCtx);
  const ch = chOf(id);
  const warm = [0, 1, 2, 3].map(i => (i < ch - 1 ? 0.55 : i === ch - 1 ? 1 : 0));
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none', opacity: o}}>
      <RingsSvg cx={MINI.cx} cy={MINI.cy} s={MINI.s} warm={warm} uid="mini" />
    </svg>
  );
};

/** Chapter opener: the full rings at the centre; this part's ring warms, then the rings shrink into the corner. */
export const RingIntro: React.FC = () => {
  const S = useS();
  const {id} = useContext(SceneCtx);
  const ch = chOf(id);
  const k = ch - 1;
  const w = S.ease(0, 18, 4);
  const sh = S.ease(0, 26, 30);
  const warm = [0, 1, 2, 3].map(i => (i < k ? 0.55 : i === k ? w : 0));
  const cx = lerp(960, MINI.cx, sh), cy = lerp(560, MINI.cy, sh), s = lerp(1, MINI.s, sh);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
      <RingsSvg cx={cx} cy={cy} s={s} warm={warm} label={[1, 1, 1, 1].map(() => 1 - sh)} lit={[0, 1, 2, 3].map(i => (i === k ? w * (1 - sh) : 0))} uid="intro" />
    </svg>
  );
};

// ---- part-local cards in the series' code-card look (XML and the strategy language) -------------
const frame = (style?: React.CSSProperties): React.CSSProperties => ({background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 16, padding: '18px 26px', color: C.text, boxSizing: 'border-box', ...style});
const Head: React.FC<{title?: string; tag?: string; size: number}> = ({title, tag, size}) => title || tag ? (
  <div style={{display: 'flex', justifyContent: 'space-between', gap: 24, marginBottom: 10, fontFamily: FONT, fontSize: Math.max(24, size * 0.72), color: C.dim}}>
    <span style={{fontFamily: MONO, color: C.slate}}>{title}</span><span style={{fontStyle: 'italic'}}>{tag}</span>
  </div>
) : null;

/** XML: tags in the series green, attribute values in amber. */
const paintXml = (ln: string) => {
  const out: React.ReactNode[] = [];
  let k = 0;
  for (const tok of ln.split(/("[^"]*"|<\/?[A-Za-z0-9_]+|\/?>|…)/)) {
    if (!tok) continue;
    const col = /^"/.test(tok) ? W.unknown : /^<|^\/?>$/.test(tok) ? W.proved : tok === '…' ? C.dim : C.text;
    out.push(<span key={k++} style={{color: col, fontWeight: /^</.test(tok) ? 700 : 500}}>{tok}</span>);
  }
  return out;
};
/** The strategy language: labels flush left in green, the instruction letter in blue, bars in gold. */
const paintStrat = (ln: string) => {
  if (/^[A-Za-z_]+:$/.test(ln.trim())) return [<span key={0} style={{color: W.proved, fontWeight: 700}}>{ln}</span>];
  const out: React.ReactNode[] = [];
  let k = 0;
  const m = /^(\s*)([ctg])(\s)(.*)$/.exec(ln);
  // a wrapped continuation line: only its bars are coloured
  if (!m) return ln.split(/(\|)/).map((t, i) => <span key={i} style={t === '|' ? {color: C.gold, fontWeight: 700} : {color: C.text}}>{t}</span>);
  out.push(<span key={k++}>{m[1]}</span>, <span key={k++} style={{color: W.kw, fontWeight: 700}}>{m[2]}</span>, <span key={k++}>{m[3]}</span>);
  for (const tok of m[4].split(/(\|)/)) {
    if (tok === '|') { out.push(<span key={k++} style={{color: C.gold, fontWeight: 700}}>|</span>); continue; }
    if (m[2] !== 'c') {
      const parts = tok.split(' ');
      out.push(<span key={k++} style={{color: C.text}}>{parts[0]}</span>);
      if (parts[1]) out.push(<span key={k++} style={{color: W.proved}}>{' ' + parts.slice(1).join(' ')}</span>);
    } else out.push(<span key={k++} style={{color: C.text}}>{tok}</span>);
  }
  return out;
};
export const Card2: React.FC<{code: string; kind: 'xml' | 'strat'; size?: number; hl?: number[]; hlColor?: string; dimOthers?: boolean; show?: number; title?: string; tag?: string; w?: number | string; style?: React.CSSProperties; lineStyle?: (i: number) => React.CSSProperties | undefined}> =
  ({code, kind, size = 26, hl = [], hlColor = W.proved, dimOthers, show = 1, title, tag, w, style, lineStyle}) => {
    const lines = code.replace(/^\n+|\s+$/g, '').split('\n');
    const visible = Math.ceil(lines.length * show - 1e-6);
    return (
      <div style={frame({width: w, ...style})}>
        <Head title={title} tag={tag} size={size} />
        <div style={{fontFamily: MONO, fontSize: size, lineHeight: 1.38, whiteSpace: 'pre'}}>
          {lines.map((ln, i) => {
            const lit = hl.includes(i + 1);
            const op = i < visible ? (dimOthers && hl.length && !lit ? 0.35 : 1) : 0;
            return (
              <div key={i} style={{opacity: op, background: lit ? rgba(hlColor, 0.16) : undefined, boxShadow: lit ? `inset 5px 0 0 ${hlColor}` : undefined,
                margin: '0 -26px', padding: '0 26px', color: C.text, ...(lineStyle?.(i + 1) ?? {})}}>{ln ? (kind === 'xml' ? paintXml(ln) : paintStrat(ln)) : ' '}</div>
            );
          })}
        </div>
      </div>
    );
  };
/** Line metrics for Card2 / Code (y of the centre of 1-based line i, relative to the card's top). */
export const lineMid = (i: number, size: number, head = false) => 18 + 2 + (head ? Math.max(24, size * 0.72) * 1.2 + 10 : 0) + (i - 0.5) * size * 1.38;

/** A plain schematic panel (menus, dialogs). */
export const Panel: React.FC<{title?: React.ReactNode; w?: number | string; h?: number | string; style?: React.CSSProperties; children?: React.ReactNode}> = ({title, w, h, style, children}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', background: '#141b33', border: `2px solid ${C.line}`, borderRadius: 14, color: C.text, fontFamily: FONT, overflow: 'hidden', ...style}}>
    {title ? <div style={{background: '#1d2747', borderBottom: `2px solid ${C.line}`, padding: '8px 18px', fontSize: 24, fontWeight: 700, color: C.dim}}>{title}</div> : null}
    {children}
  </div>
);

/** Small grey italic note, bottom left. */
export const Note: React.FC<{at?: K; d?: number; y?: number; x?: number; children?: React.ReactNode}> = ({at = 0, d = 0, y = 968, x = 100, children}) => (
  <In at={at} d={d} x={x} y={y} from="fade">
    <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim, whiteSpace: 'nowrap'}}>{children}</div>
  </In>
);
