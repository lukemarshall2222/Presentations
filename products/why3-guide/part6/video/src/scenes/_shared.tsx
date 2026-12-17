// Shared helpers for Part 6's scene files (not a scene module).
import React from 'react';
import {C, FONT, MONO, In, rgba, useS, interpolate, CL} from '../kit';
import {GoalChip, type Status} from '../series';
export {Fx, Illus, GoalChip, Code, Verdict, W} from '../series';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
type K = string | number;

/** Positioned text that fades or springs in on a cue. */
export const Lb: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; mono?: boolean; center?: boolean; it?: boolean; wt?: number; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, at = 0, d = 0, out, s = 28, c = C.text, mono, center, it, wt = 600, from = 'fade', style, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, color: c, fontWeight: wt, fontStyle: it ? 'italic' : undefined, textAlign: center ? 'center' : undefined, lineHeight: 1.25, whiteSpace: w ? undefined : 'nowrap', ...style}}>{children}</div>
    </In>
  );

/** A small note at the bottom left: where the meaning comes from. */
export const Note: React.FC<{at?: K; d?: number; y?: number; children?: React.ReactNode}> = ({at = 0, d = 0, y = 968, children}) => (
  <In at={at} d={d} x={100} y={y} from="fade">
    <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim, whiteSpace: 'nowrap'}}>{children}</div>
  </In>
);

/** A goal-status chip placed on the board, appearing on a cue (optionally flipping status later). */
export const ChipAt: React.FC<{x: number; y: number; name?: string; status: Status; from?: Status; flip?: K; at?: K; d?: number; size?: number; out?: K}> =
  ({x, y, name = '', status, from, flip, at = 0, d = 0, size = 26, out}) => (
    <In at={at} d={d} x={x} y={y} from="pop" out={out}>
      <GoalChip name={name} status={status} from={from} at={flip} size={size} />
    </In>
  );

/** Inline mono span. */
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.text, children}) => <span style={{fontFamily: MONO, color: c}}>{children}</span>;

/** A strike-through line drawn across a block over `p` (0..1). */
export const Strike: React.FC<{p: number; c?: string}> = ({p, c = C.red}) => (
  <div style={{position: 'absolute', left: -6, top: '52%', height: 4, width: `calc(${p * 100}% + 12px)`, background: c, borderRadius: 2}} />
);

// ---- the tool roll (recurring element 1: S0001 and S0703 only) --------------------------------
export const ROLL = {x0: 140, x1: 1780, y0: 360, y1: 760};
export const POCKET_W = (ROLL.x1 - ROLL.x0) / 8;
export const TOOL_NAMES = ['contracts', 'checkpoints', 'ghost code', 'references', 'order', 'loops', 'literals', 'any'];
const INK = '#2a1c0e', METAL = '#ece4d2', COPPER = '#d0844a';

const Tool: React.FC<{i: number}> = ({i}) => {
  const s = {stroke: INK, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  switch (i) {
    case 0: return <g {...s}><rect x={-50} y={-110} width={100} height={150} rx={8} fill={METAL} /><rect x={-50} y={-110} width={100} height={34} rx={6} fill={'#d9c9a6'} />
      <text x={0} y={-84} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={INK} stroke="none">Rx</text>
      {[-56, -36, -16].map(y => <line key={y} x1={-34} y1={y} x2={34} y2={y} strokeWidth={3} />)}</g>;
    case 1: return <g {...s}><circle cx={0} cy={-100} r={18} fill="none" strokeWidth={7} stroke={INK} /><circle cx={0} cy={-100} r={18} fill="none" strokeWidth={3} stroke={METAL} />
      <polygon points="-20,-82 20,-82 4,60 -4,60" fill={METAL} /></g>;
    case 2: return <g fill="none"><path d={Array.from({length: 9}, (_, k) => `${k ? 'L' : 'M'}${-30 + (k % 2) * 60},${-110 + k * 19}`).join(' ')} stroke={INK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <path d={Array.from({length: 9}, (_, k) => `${k ? 'L' : 'M'}${-30 + (k % 2) * 60},${-110 + k * 19}`).join(' ')} stroke={COPPER} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>;
    case 3: return <g {...s}><rect x={-56} y={-110} width={112} height={150} rx={6} fill={'#6e8fc7'} /><rect x={-56} y={-110} width={16} height={150} fill={'#4a6aa3'} />
      <text x={8} y={-58} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={METAL} stroke="none">x ⇒</text>
      <text x={8} y={-28} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={16} fill={METAL} stroke="none">.contents</text></g>;
    case 4: return <g {...s}><rect x={-6} y={-90} width={12} height={150} rx={5} fill={'#b88a52'} /><rect x={-58} y={-112} width={116} height={24} rx={8} fill={METAL} /></g>;
    case 5: return <g {...s}><polygon points="0,-120 60,-50 0,20 -60,-50" fill={'#f0d6e4'} /><line x1={0} y1={-120} x2={0} y2={20} strokeWidth={2.5} /><line x1={-60} y1={-50} x2={60} y2={-50} strokeWidth={2.5} />
      <polygon points="0,-120 60,-50 0,-50" fill={'#e2bcd0'} /></g>;
    case 6: return <g {...s}><rect x={-6} y={-122} width={12} height={20} rx={3} fill={'#9aa3b8'} /><rect x={-18} y={-102} width={36} height={70} rx={14} fill={METAL} />
      <polygon points="-30,-32 30,-32 30,-4 -30,-4" fill={'#9aa3b8'} /><rect x={-16} y={-4} width={32} height={48} fill={'#b9c0cf'} />
      {[6, 16, 26, 36].map(y => <line key={y} x1={-16} y1={y} x2={16} y2={y + 4} strokeWidth={2} />)}<line x1={0} y1={44} x2={0} y2={58} strokeWidth={4} /></g>;
    default: return <g {...s} fill="none"><line x1={0} y1={-124} x2={0} y2={-70} strokeWidth={4} /><rect x={-22} y={-74} width={44} height={22} rx={6} fill={METAL} />
      <path d="M-14,-52 C-48,-20 -44,10 -20,30" strokeWidth={7} /><path d="M14,-52 C48,-20 44,10 20,30" strokeWidth={7} /><path d="M0,-52 L0,34" strokeWidth={7} />
      <path d="M-14,-52 C-48,-20 -44,10 -20,30" strokeWidth={3} stroke={METAL} /><path d="M14,-52 C48,-20 44,10 20,30" strokeWidth={3} stroke={METAL} /><path d="M0,-52 L0,34" strokeWidth={3} stroke={METAL} /></g>;
  }
};

/** The canvas tool roll. open: 0 rolled at the left, 1 flat. tie: 1 tied, 0 slipped off.
    lift[i]: tool raised (0..1); outY[i]: tool pulled out above its pocket (px); bright[i]: caption brightness. */
export const ToolRoll: React.FC<{open: number; tie: number; lift?: number[]; outY?: number[]; bright?: number[]; caps?: number[]}> = ({open, tie, lift = [], outY = [], bright = [], caps = []}) => {
  const {x0, x1, y0, y1} = ROLL;
  const rx = lerp(x0 + 40, x1, open);
  const h = y1 - y0;
  const uid = React.useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <clipPath id={`rollclip${uid}`}><rect x={0} y={0} width={rx} height={1080} /></clipPath>
        <linearGradient id={`rollcyl${uid}`} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#7a6240" /><stop offset="0.45" stopColor="#c9ad7c" /><stop offset="1" stopColor="#6a5436" /></linearGradient>
      </defs>
      <g clipPath={`url(#rollclip${uid})`}>
        <rect x={x0} y={y0} width={x1 - x0} height={h} rx={18} fill="#b4986a" stroke="#7d6640" strokeWidth={4} />
        <rect x={x0 + 14} y={y0 + 14} width={x1 - x0 - 28} height={h - 28} rx={12} fill="none" stroke="#e8dcc0" strokeWidth={2.5} strokeDasharray="10 9" />
        {TOOL_NAMES.map((_, i) => {
          const cx = x0 + POCKET_W * (i + 0.5);
          const ty = 560 - (lift[i] ?? 0) * 46 + (outY[i] ?? 0);
          return <g key={i}><g transform={`translate(${cx},${ty})`}><Tool i={i} /></g></g>;
        })}
        {TOOL_NAMES.map((_, i) => {
          const px = x0 + POCKET_W * i + 12;
          return <g key={'p' + i}>
            <rect x={px} y={575} width={POCKET_W - 24} height={165} rx={10} fill="#9c8156" stroke="#6f5a39" strokeWidth={3} />
            <rect x={px + 8} y={583} width={POCKET_W - 40} height={149} rx={7} fill="none" stroke="#e8dcc0" strokeWidth={2} strokeDasharray="8 8" />
          </g>;
        })}
      </g>
      {TOOL_NAMES.map((n, i) => {
        const cx = x0 + POCKET_W * (i + 0.5);
        const vis = clamp01((rx - cx) / 60) * (caps[i] ?? 0);
        const b = bright[i] ?? 0;
        return vis > 0 ? <text key={'c' + i} x={cx} y={812} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={b > 0 ? interpolateHex(C.dim, C.gold, b) : C.dim} opacity={vis}>{n}</text> : null;
      })}
      <g>
        <rect x={rx - 36} y={y0 - 14} width={72} height={h + 28} rx={30} fill={`url(#rollcyl${uid})`} stroke="#5a4528" strokeWidth={4} />
        <ellipse cx={rx} cy={y0 - 2} rx={30} ry={12} fill="#d8c294" stroke="#5a4528" strokeWidth={3} />
        <g opacity={tie} transform={`translate(${(1 - tie) * 40},${(1 - tie) * 260}) rotate(${(1 - tie) * 30} ${rx} ${(y0 + y1) / 2})`}>
          <rect x={rx - 44} y={(y0 + y1) / 2 - 16} width={88} height={32} rx={8} fill="#5b3b22" stroke="#2f1d0f" strokeWidth={3} />
          <path d={`M${rx + 40},${(y0 + y1) / 2} q 40,20 20,70 M${rx + 40},${(y0 + y1) / 2} q 60,0 56,56`} stroke="#5b3b22" strokeWidth={10} fill="none" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
};

const hex = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const interpolateHex = (a: string, b: string, t: number) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(t))).join(',')})`;
};

/** A bump that rises on a cue and settles part-way: 0 -> 1 -> rest. */
export const useBump = () => {
  const S = useS();
  return (k: K, rest = 0.35, d = 0) => {
    if (!S.on(k, d)) return 0;
    const t = S.f - S.at(k, d);
    return interpolate(t, [0, 8, 22], [0, 1, rest], CL);
  };
};
export {rgba};
