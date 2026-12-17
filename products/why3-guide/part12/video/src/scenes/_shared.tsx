// Shared helpers for Part 12's scene files (not a scene module).
import React from 'react';
import {C, FONT, MONO, In, Svg, rgba, useS, interpolate, CL} from '../kit';
import {GoalChip, W, type Status} from '../series';
export {Fx, Illus, GoalChip, Code, W} from '../series';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const PAPER = '#f1e8d2', INK = '#27220f';

/** A plain absolutely placed box. */
export const B: React.FC<{x: number; y: number; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', color: C.text, fontFamily: FONT, ...style}}>{children}</div>
);

/** Positioned text that arrives on a cue. */
export const Lb: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; mono?: boolean; center?: boolean; right?: boolean; it?: boolean; wt?: number; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, at = 0, d = 0, out, s = 28, c = C.text, mono, center, right, it, wt = 600, from = 'fade', style, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, color: c, fontWeight: wt, fontStyle: it ? 'italic' : undefined, textAlign: center ? 'center' : right ? 'right' : undefined, lineHeight: 1.25, whiteSpace: w ? undefined : 'nowrap', ...style}}>{children}</div>
    </In>
  );

export const ChipAt: React.FC<{x: number; y: number; name: string; status: Status; from?: Status; flip?: K; at?: K; d?: number; size?: number; out?: K; style?: React.CSSProperties}> =
  ({x, y, name, status, from, flip, at = 0, d = 0, size = 28, out, style}) => (
    <In at={at} d={d} x={x} y={y} from="pop" out={out}><GoalChip name={name} status={status} from={from} at={flip} size={size} style={style} /></In>
  );

export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = 'inherit', children}) => <span style={{fontFamily: MONO, color: c}}>{children}</span>;

/** A short swing after a cue: decaying sine, 0 before it. */
export const useSwing = () => {
  const S = useS();
  return (k: K, amp = 1, n = 34, d = 0) => {
    const t = S.f - S.at(k, d);
    return t <= 0 || t >= n ? 0 : amp * Math.sin(t / n * Math.PI * 4) * (1 - t / n);
  };
};
/** 0 -> 1 -> 0 after a cue. */
export const useBump = () => {
  const S = useS();
  return (k: K, n = 24, d = 0) => { const t = S.f - S.at(k, d); return t <= 0 || t >= n ? 0 : Math.sin(Math.PI * t / n); };
};

// ---- WhyML lines with parts that light, and counterexample comments in amber between them --------------
const KWS = /\b(let|ghost|use|ref|any|while|do|done|in|result)\b|\b(requires|ensures|invariant)\b|\b(\d+)\b/g;
export const why = (t: string, key = 'w') => {
  const out: React.ReactNode[] = []; let last = 0, m: RegExpExecArray | null; KWS.lastIndex = 0;
  while ((m = KWS.exec(t))) {
    if (m.index > last) out.push(t.slice(last, m.index));
    out.push(<span key={key + m.index} style={{color: m[1] ? W.kw : m[2] ? W.spec : W.num, fontWeight: m[3] ? 500 : 700}}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  out.push(t.slice(last));
  return out;
};
/** Text with some substrings marked: each mark is [substring, colour, amount 0..1]. First occurrence only. */
export const Marked: React.FC<{t: string; marks?: [string, string, number][]; base?: (t: string, key: string) => React.ReactNode}> = ({t, marks = [], base = x => x}) => {
  const at = marks.filter(m => m[2] > 0).map(([s, c, a]) => ({i: t.indexOf(s), s, c, a})).filter(m => m.i >= 0).sort((p, q) => p.i - q.i);
  const out: React.ReactNode[] = []; let last = 0;
  at.forEach((m, k) => {
    out.push(<React.Fragment key={'b' + k}>{base(t.slice(last, m.i), 'b' + k)}</React.Fragment>);
    out.push(<span key={'m' + k} style={{background: rgba(m.c, 0.34 * m.a), boxShadow: `0 0 0 3px ${rgba(m.c, 0.34 * m.a)}`, color: m.a > 0.5 ? m.c : undefined, fontWeight: 700, borderRadius: 3}}>{m.s}</span>);
    last = m.i + m.s.length;
  });
  out.push(<React.Fragment key="end">{base(t.slice(last), 'e')}</React.Fragment>);
  return <>{out}</>;
};
export type CeLine = {t: string; ce?: boolean; show?: number; marks?: [string, string, number][]; bright?: number};
/** A code card whose counterexample comments (`ce`) open up between the lines. Same look as the series Code card. */
export const CeCode: React.FC<{lines: CeLine[]; size?: number; title?: string; tag?: string; w?: number}> = ({lines, size = 24, title, tag, w}) => (
  <div style={{width: w, background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 16, padding: '18px 26px', color: C.text, boxSizing: 'border-box'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', gap: 24, marginBottom: 10, fontFamily: FONT, fontSize: 24, color: C.dim}}>
      <span style={{fontFamily: MONO, color: C.slate}}>{title}</span><span style={{fontStyle: 'italic'}}>{tag}</span>
    </div>
    <div style={{fontFamily: MONO, fontSize: size, lineHeight: 1.38, whiteSpace: 'pre', color: C.text}}>
      {lines.map((l, i) => {
        const p = l.show ?? 1;
        return (
          <div key={i} style={{height: size * 1.38 * p, opacity: p, overflow: 'hidden', color: l.ce ? rgba(W.unknown, 0.6 + 0.4 * (l.bright ?? 1)) : C.text, fontStyle: l.ce ? 'italic' : undefined}}>
            <Marked t={l.t || ' '} marks={l.marks} base={l.ce ? (x => x) : why} />
          </div>
        );
      })}
    </div>
  </div>
);

// ---- the rope ladder (recurring element) -------------------------------------------------------------
export const RUNGS = ["the prover's values", 'checking them by running', 'running your code', 'values as data'];
const ROPE = '#c8a873', WOOD = '#8f6a41';
/** Full-size ladder hanging from a red goal chip. drop: each rung's fall; write: its label; lit: its light. */
export const Ladder: React.FC<{cx?: number; top?: number; step?: number; drop: number[]; write: number[]; lit: number[]; chip?: number; chipName?: string}> =
  ({cx = 960, top = 220, step = 138, drop, write, lit, chip = 1, chipName = 'goal'}) => {
    const y = (i: number) => top + 130 + i * step;
    const len = drop.reduce((m, p, i) => (p > 0 ? Math.max(m, lerp(i ? y(i - 1) : top + 50, y(i), Math.min(1, p)) + 58) : m), top + 60 * chip);
    return (
      <>
        <Svg style={{opacity: chip}}>
          {drop[0] > 0 && [-1, 1].map(s => <path key={s} d={`M${cx + s * 60},${top + 40} L${cx + s * 285},${Math.min(len, top + 100)} L${cx + s * 285},${len}`} fill="none" stroke={ROPE} strokeWidth={9} strokeLinejoin="round" />)}
          {RUNGS.map((_, i) => {
            if (drop[i] <= 0) return null;
            const yy = lerp(i ? y(i - 1) : top + 60, y(i), drop[i]);
            return (
              <g key={i} opacity={Math.min(1, drop[i] * 2)}>
                <rect x={cx - 320} y={yy - 34} width={640} height={68} rx={16} fill={WOOD} stroke="#5d4326" strokeWidth={4} />
                <rect x={cx - 320} y={yy - 34} width={640} height={68} rx={16} fill={W.proved} opacity={0.75 * lit[i]} />
                {[-285, 285].map(dx => <circle key={dx} cx={cx + dx} cy={yy} r={15} fill={ROPE} stroke="#7b6136" strokeWidth={3} />)}
                <text x={cx} y={yy + 12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={35} fill="#fff8e8">{RUNGS[i].slice(0, Math.round(RUNGS[i].length * write[i]))}</text>
              </g>
            );
          })}
        </Svg>
        <B x={cx - 300} y={top - 14} w={600} style={{textAlign: 'center', opacity: chip}}><GoalChip name={chipName} status="invalid" size={38} style={{background: '#3a1a22'}} /></B>
      </>
    );
  };

/** The ladder, small, in the upper right corner; rung `i` lights on the scene's first frames. */
export const MiniLadder: React.FC<{i: number; shrink?: boolean}> = ({i, shrink}) => {
  const S = useS();
  const p = shrink ? S.ease(0, 26, 4) : 1, lit = S.ease(0, 14, shrink ? 2 : 8);
  const cx = 1730, sc = lerp(2.6, 1, p);
  return (
    <div style={{position: 'absolute', inset: 0, transform: `translate(${lerp(-770, 0, p)}px, ${lerp(300, 0, p)}px) scale(${sc})`, transformOrigin: `${cx}px 120px`, color: C.text}}>
      <Svg>
        {[-1, 1].map(s => <path key={s} d={`M${cx + s * 16},56 L${cx + s * 62},74 L${cx + s * 62},214`} fill="none" stroke={ROPE} strokeWidth={4} />)}
        <circle cx={cx} cy={46} r={20} fill={W.invalid} /><text x={cx} y={56} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.bg}>✗</text>
        {RUNGS.map((_, k) => {
          const on = k < i ? 0.45 : k === i ? lit : 0;
          return <g key={k}><rect x={cx - 74} y={84 + k * 34} width={148} height={20} rx={7} fill={WOOD} stroke="#5d4326" strokeWidth={2} /><rect x={cx - 74} y={84 + k * 34} width={148} height={20} rx={7} fill={W.proved} opacity={on} /></g>;
        })}
      </Svg>
      <div style={{position: 'absolute', left: cx - 94 - 420, top: 78 + i * 34, width: 420, textAlign: 'right', fontFamily: FONT, fontWeight: 700, fontSize: 26, color: W.proved, opacity: p * lit, whiteSpace: 'nowrap'}}>{RUNGS[i]}</div>
    </div>
  );
};

export const prog = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], CL);
