// Shared helpers for Part 13's scene files (not a scene module).
import React from 'react';
import {C, FONT, MONO, In, Svg, rgba, useS, interpolate, CL} from '../kit';
import {GoalChip, Code, W, type Status} from '../series';
export {Fx, Illus, GoalChip, Code, W} from '../series';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** Sand = drivers (and configuration); orange = OCaml; green = WhyML. */
export const DRV = '#e2c48d', OCA = '#f0903c', WML = W.proved, PAPER = '#f1e8d2', INK = '#27220f';
export const prog = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], CL);

const hex = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const mix = (a: string, b: string, t: number) => {
  const A = hex(a), B = hex(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(t)).toString(16).padStart(2, '0')).join(''); // hex, so mixes nest
};

/** A plain absolutely placed box. */
export const B: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, o, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', color: C.text, fontFamily: FONT, ...style}}>{children}</div>
);
/** Positioned text that arrives on a cue. */
export const Lb: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; mono?: boolean; center?: boolean; right?: boolean; it?: boolean; wt?: number; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, at = 0, d = 0, out, s = 28, c = C.text, mono, center, right, it, wt = 600, from = 'fade', style, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, color: c, fontWeight: wt, fontStyle: it ? 'italic' : undefined, textAlign: center ? 'center' : right ? 'right' : undefined, lineHeight: 1.25, whiteSpace: w ? undefined : 'nowrap', ...style}}>{children}</div>
    </In>
  );
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = 'inherit', children}) => <span style={{fontFamily: MONO, color: c}}>{children}</span>;

/** A term and its definition, said once where it first appears. */
export const Term: React.FC<{at?: K; d?: number; x: number; y: number; w?: number; word: string; out?: K; c?: string; s?: number; children?: React.ReactNode}> = ({at = 0, d = 0, x, y, w, word, out, c = C.gold, s = 26, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{fontFamily: FONT, fontSize: s, lineHeight: 1.3, color: C.slate, whiteSpace: w ? 'normal' : 'nowrap', boxSizing: 'border-box', padding: '8px 16px', borderRadius: 10, background: rgba(C.panel, 0.92), border: `1.5px solid ${rgba(c, 0.5)}`}}>
      <span style={{color: c, fontWeight: 800}}>{word}</span>{': '}{children}
    </div>
  </In>
);
export const ChipAt: React.FC<{x: number; y: number; name: string; status: Status; from?: Status; flip?: K; at?: K; d?: number; size?: number; out?: K; style?: React.CSSProperties}> =
  ({x, y, name, status, from, flip, at = 0, d = 0, size = 28, out, style}) => (
    <In at={at} d={d} x={x} y={y} from="pop" out={out}><GoalChip name={name} status={status} from={from} at={flip} size={size} style={style} /></In>
  );
/** 0 -> 1 -> 0 after a cue. */
export const useBump = () => {
  const S = useS();
  return (k: K, n = 24, d = 0) => { const t = S.f - S.at(k, d); return t <= 0 || t >= n ? 0 : Math.sin(Math.PI * t / n); };
};
/** A short decaying swing after a cue. */
export const useSwing = () => {
  const S = useS();
  return (k: K, amp = 1, n = 40, d = 0) => { const t = S.f - S.at(k, d); return t <= 0 || t >= n ? 0 : amp * Math.cos(t / n * Math.PI * 4) * (1 - t / n); };
};

// ---- code cards with a language tab, exact overlays and typing ------------------------------------
export type Tab = 'WhyML' | 'OCaml' | 'driver' | 'config';
const TABC: Record<Tab, string> = {WhyML: WML, OCaml: OCA, driver: DRV, config: DRV};
export type Mark = {s: string; n?: number; c?: string; at?: K; d?: number; out?: K; kind?: 'u' | 'bg'};
/** The series Code card, with a tab row above it, marks that light on a cue, and optional typing.
    y is the top of the tab row when there is a tab or a name, else the top of the card. */
export const CC: React.FC<{x: number; y: number; w?: number; code: string; lang?: any; s?: number; tab?: Tab; name?: string; tag?: string; at?: K; d?: number; out?: K;
  type?: number; marks?: Mark[]; hl?: number[]; hlColor?: string; dimOthers?: boolean; show?: number; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, code, lang = 'whyml', s = 24, tab, name, tag, at = 0, d = 0, out, type, marks = [], hl, hlColor, dimOthers, show, from = 'up', style, children}) => {
    const S = useS();
    const lines = code.split('\n'), L = s * 1.38, cw = s * 0.6;
    const head = tab || name || tag ? 40 : 0;
    const width = w ?? Math.ceil(Math.max(...lines.map(l => l.length)) * cw + 58);
    let shown = code;
    if (type !== undefined) {
      const n = Math.ceil(code.length * S.lin(at, Math.max(8, type), d));
      // keep the card's full height while the text types
      shown = lines.map((l, i) => { const st = lines.slice(0, i).reduce((a, b) => a + b.length + 1, 0); return l.slice(0, Math.max(0, n - st)) || '​'; }).join('\n');
    }
    const pos = (m: Mark) => {
      let i = -1;
      for (let k = 0; k <= (m.n ?? 0); k++) i = code.indexOf(m.s, i + 1);
      if (i < 0) throw new Error(`mark not found: ${m.s}`);
      const row = code.slice(0, i).split('\n').length - 1;
      return {row, col: i - (code.lastIndexOf('\n', i - 1) + 1)};
    };
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={width} from={from} style={style}>
        {head ? (
          <div style={{display: 'flex', alignItems: 'center', gap: 14, height: 40, color: C.text, fontFamily: FONT, fontSize: 24, whiteSpace: 'nowrap'}}>
            {tab ? <span style={{background: TABC[tab], color: C.bg, fontWeight: 800, borderRadius: '10px 10px 0 0', padding: '4px 16px 5px', marginLeft: 18, alignSelf: 'flex-end', lineHeight: '29px'}}>{tab}</span> : null}
            {name ? <span style={{fontFamily: MONO, color: C.slate}}>{name}</span> : null}
            {tag ? <span style={{fontStyle: 'italic', color: C.dim, marginLeft: 'auto', paddingRight: 10}}>{tag}</span> : null}
          </div>
        ) : null}
        <div style={{position: 'relative', color: C.text}}>
          <Code code={shown} lang={lang} size={s} w={width} hl={hl} hlColor={hlColor} dimOthers={dimOthers} show={show} style={tab ? {borderColor: rgba(TABC[tab], 0.55)} : undefined} />
          {marks.map((m, k) => {
            const p = S.ease(m.at ?? at, 12, m.d ?? 0) * (m.out === undefined ? 1 : 1 - S.lin(m.out, 8));
            if (p <= 0) return null;
            const {row, col} = pos(m), c = m.c ?? DRV;
            return m.kind === 'bg'
              ? <div key={k} style={{position: 'absolute', left: 28 + col * cw - 4, top: 20 + row * L + 1, width: m.s.length * cw + 8, height: L - 2, borderRadius: 6, background: rgba(c, 0.26 * p), boxShadow: `0 0 0 2px ${rgba(c, 0.8 * p)}`}} />
              : <div key={k} style={{position: 'absolute', left: 28 + col * cw, top: 20 + (row + 1) * L - 4, width: m.s.length * cw * p, height: 4, borderRadius: 2, background: c}} />;
          })}
          {children}
        </div>
      </In>
    );
  };
/** A shell command, typed on its cue. */
export const Cmd: React.FC<{x: number; y: number; text: string; s?: number; at?: K; d?: number; out?: K; marks?: Mark[]; cps?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({text, s = 26, cps = 0.7, ...r}) => <CC {...r} code={text} lang="shell" s={s} type={Math.min(44, text.length * cps)} />;

// ---- the charm bracelet (recurring element) ---------------------------------------------------------
export type CharmK = 'press' | 'ladle' | 'shell' | 'blank' | 'radio';
export const CHARMS: {k: CharmK; c: string; label: string}[] = [
  {k: 'press', c: '#e0925a', label: 'extract and run'},
  {k: 'ladle', c: '#8fb9e8', label: 'choose what'},
  {k: 'shell', c: '#e6c069', label: 'functors'},
  {k: 'blank', c: '#f1e8d2', label: 'your own driver'},
  {k: 'radio', c: '#b89cff', label: 'prover drivers'},
];
/** One charm, hanging from (0,0); about 100 wide and 130 tall. lit 0..1. */
export const Charm: React.FC<{k: CharmK; lit?: number}> = ({k, lit = 1}) => {
  const c = CHARMS.find(x => x.k === k)!.c;
  const fill = mix('#232c4d', c, lit), dk = mix('#161d38', '#2a2030', lit), st = mix('#7c89b4', '#fff6df', lit);
  const p = {stroke: st, strokeWidth: 3.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <g>
      <circle cx={0} cy={8} r={9} fill="none" stroke={st} strokeWidth={4} />
      {k === 'press' ? <g {...p}><rect x={-5} y={18} width={10} height={24} fill={st} /><rect x={-24} y={17} width={48} height={10} rx={5} fill={fill} /><rect x={-27} y={42} width={54} height={58} rx={6} fill={fill} /><rect x={-34} y={96} width={68} height={14} rx={5} fill={fill} /><path d="M-15,110 L-8,128 L0,116 L8,128 L15,110 Z" fill={dk} /></g> : null}
      {k === 'ladle' ? <g {...p}><path d="M0,18 C-18,18 -18,36 -2,36 L-2,88" fill="none" stroke={fill} strokeWidth={10} /><path d="M-38,84 H34 C34,122 -38,122 -38,84 Z" fill={fill} /></g> : null}
      {k === 'shell' ? <g {...p}><path d="M-48,44 q8,-14 16,0 q8,-14 16,0 q8,-14 16,0 q8,-14 16,0 q8,-14 16,0 q8,-14 16,0 L34,104 H-34 Z" fill={fill} /><path d="M-30,58 L-22,96 M-10,58 L-7,96 M10,58 L7,96 M30,58 L22,96" stroke={dk} strokeWidth={3} /></g> : null}
      {k === 'blank' ? <g {...p}><rect x={-50} y={26} width={100} height={76} rx={8} fill={fill} /><path d="M-38,72 H-12 M12,72 H38 M-38,88 H4" stroke={dk} strokeWidth={4} /><path d="M-6,62 H6 M0,56 V68" stroke={dk} strokeWidth={4} /></g> : null}
      {k === 'radio' ? <g {...p}><path d="M-30,32 L26,14" strokeWidth={4} /><rect x={-50} y={32} width={100} height={72} rx={10} fill={fill} /><circle cx={-20} cy={72} r={18} fill={dk} /><rect x={8} y={46} width={32} height={14} rx={3} fill={dk} /><circle cx={17} cy={84} r={6} fill={dk} /><circle cx={35} cy={84} r={6} fill={dk} /></g> : null}
    </g>
  );
};
/** Chain with its five charms. drop: how far each has arrived; swing: degrees. */
export const Bracelet: React.FC<{x0: number; x1: number; y: number; sag: number; scale: number; draw?: number; drop?: number[]; swing?: number[]; lit?: number[]}> =
  ({x0, x1, y, sag, scale, draw = 1, drop = [1, 1, 1, 1, 1], swing = [0, 0, 0, 0, 0], lit = [1, 1, 1, 1, 1]}) => {
    const at = (t: number) => ({x: lerp(x0, x1, t), y: y + 4 * sag * t * (1 - t)});
    const n = Math.max(12, Math.round((x1 - x0) / (14 * Math.max(0.7, scale))));
    return (
      <g>
        {Array.from({length: n + 1}, (_, i) => i / n).filter(t => t <= draw).map((t, i) => {
          const p = at(t);
          return <ellipse key={i} cx={p.x} cy={p.y} rx={9 * Math.max(0.6, scale * 0.8)} ry={(i % 2 ? 3 : 6) * Math.max(0.6, scale * 0.8)} fill="none" stroke="#d8c48c" strokeWidth={Math.max(2, 2.6 * scale)} />;
        })}
        {CHARMS.map((c, i) => {
          if (drop[i] <= 0) return null;
          const p = at(0.1 + i * 0.2);
          return <g key={c.k} transform={`translate(${p.x},${p.y - (1 - drop[i]) * 260}) rotate(${swing[i]}) scale(${scale})`} opacity={clamp01(drop[i] * 2)}><Charm k={c.k} lit={lit[i]} /></g>;
        })}
      </g>
    );
  };
/** The bracelet, small, in the top right corner; charm i lights on the scene's first frames. */
export const Mini: React.FC<{i: number}> = ({i}) => {
  const S = useS();
  const l = S.ease(0, 14, 6);
  return <Svg><Bracelet x0={1440} x1={1850} y={42} sag={26} scale={0.62} lit={CHARMS.map((_, k) => (k === i ? l : 0))} /></Svg>;
};

// ---- the rocket's plume (S0-1, called back in S6-1) -------------------------------------------------
export const plume = (d: string, p: number, len: number, w = 26) => (
  <g>
    <path d={d} fill="none" stroke="#ffffff" strokeOpacity={0.16} strokeWidth={w * 2.1} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} />
    <path d={d} fill="none" stroke="#f3f6ff" strokeOpacity={0.72} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} />
  </g>
);
/** A rocket with its nose at (0,0), pointing up; body 120 x h. fin 0..1 lights the fins sand. */
export const Rocket: React.FC<{h?: number; w?: number; fin?: number; flame?: number; body?: string; children?: React.ReactNode}> = ({h = 420, w = 130, fin = 0, flame = 0, body = '#dfe5f5', children}) => {
  const r = w / 2, b = h;
  const fc = mix('#5c688f', DRV, fin);
  return (
    <g>
      {flame > 0 ? <g opacity={flame}><path d={`M${-r * 0.5},${b + 12} Q0,${b + 12 + r * 3.2} ${r * 0.5},${b + 12} Z`} fill="#ffb347" /><path d={`M${-r * 0.26},${b + 12} Q0,${b + 12 + r * 1.8} ${r * 0.26},${b + 12} Z`} fill="#fff3c4" /></g> : null}
      <path d={`M${-r},${b - r * 1.5} L${-r * 1.85},${b + r * 0.25} L${-r},${b - r * 0.1} Z M${r},${b - r * 1.5} L${r * 1.85},${b + r * 0.25} L${r},${b - r * 0.1} Z`} fill={fc} stroke={mix('#39446d', '#fff6df', fin)} strokeWidth={4} strokeLinejoin="round" />
      <rect x={-r * 0.5} y={b - 4} width={r} height={18} fill="#39446d" />
      <path d={`M${-r},${r * 1.5} Q${-r},${r * 0.6} 0,0 Q${r},${r * 0.6} ${r},${r * 1.5} V${b} H${-r} Z`} fill={body} stroke="#39446d" strokeWidth={4} />
      <path d={`M${-r * 0.97},${r * 1.15} Q${-r * 0.7},${r * 0.5} 0,0 Q${r * 0.7},${r * 0.5} ${r * 0.97},${r * 1.15} Z`} fill={C.red} opacity={0.85} />
      {children}
    </g>
  );
};
/** Svg text in the house fonts. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; mono?: boolean; wt?: number; a?: 'start' | 'middle' | 'end'; o?: number; it?: boolean; t?: string; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, mono, wt = 700, a = 'middle', o, it, t, children}) => (
  <text x={x} y={y} fontSize={s} fill={c} fontFamily={mono ? MONO : FONT} fontWeight={wt} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : undefined} transform={t} xmlSpace="preserve">{children}</text>
);
