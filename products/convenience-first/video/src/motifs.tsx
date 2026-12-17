// The recurring pieces of Convenience First: the balance, the RAM and its programs (with a
// simulator, so every run on screen is the real run), tapes, goto arcs, and wrappers for effects.
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, T, rgba, useS, interpolate, CL} from './kit';

type K = string | number;

// ---------------------------------------------------------------- palette additions
export const P = {
  imp: C.gold, fun: C.teal, oop: C.violet, log: '#ff8fb8', conc: '#7d89ad',
  people: C.blue, machine: C.amber,
};

// ---------------------------------------------------------------- the balance
/** A beam balance. tilt in degrees: positive = the left (people) pan is lower. p draws it on (0..1). */
export const Balance: React.FC<{x: number; y: number; w?: number; tilt?: number; p?: number; left?: React.ReactNode; right?: React.ReactNode; lw?: number; rw?: number; extra?: React.ReactNode; scale?: number}> =
  ({x, y, w = 760, tilt = 0, p = 1, left, right, lw = 1, rw = 1, extra, scale = 1}) => {
    const a = (tilt * Math.PI) / 180;
    const half = w / 2;
    const lx = x - Math.cos(a) * half, ly = y + Math.sin(a) * half;
    const rx = x + Math.cos(a) * half, ry = y - Math.sin(a) * half;
    const str = 150, pw = 250;
    const pan = (cx: number, cy: number, col: string, wt: number, label: React.ReactNode) => (
      <g opacity={p}>
        <line x1={cx} y1={cy} x2={cx - pw / 2 + 16} y2={cy + str} stroke={rgba(col, 0.8)} strokeWidth={3} />
        <line x1={cx} y1={cy} x2={cx + pw / 2 - 16} y2={cy + str} stroke={rgba(col, 0.8)} strokeWidth={3} />
        <path d={`M${cx - pw / 2},${cy + str} Q${cx},${cy + str + 46} ${cx + pw / 2},${cy + str}`} fill={rgba(col, 0.2)} stroke={col} strokeWidth={5} />
        {label ? (
          <foreignObject x={cx - 170} y={cy + str - 86 * wt - 4} width={340} height={86 * wt}>
            <div style={{width: '100%', height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
              <div style={{background: rgba(col, 0.22), border: `3px solid ${col}`, borderRadius: 14, padding: '8px 16px', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.text, textAlign: 'center', lineHeight: 1.15, opacity: Math.min(1, wt * 3)}}>{label}</div>
            </div>
          </foreignObject>
        ) : null}
      </g>
    );
    return (
      <g transform={scale !== 1 ? `translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})` : undefined}>
        <path d={`M${x},${y} L${x - 70},${y + 330} L${x + 70},${y + 330} Z`} fill={rgba(C.slate, 0.12)} stroke={rgba(C.slate, 0.6)} strokeWidth={4} opacity={p} />
        <rect x={x - 130} y={y + 326} width={260} height={16} rx={8} fill={rgba(C.slate, 0.5)} opacity={p} />
        <line x1={x - (half) * p} y1={y} x2={x + half * p} y2={y} stroke={C.slate} strokeWidth={10} strokeLinecap="round" transform={`rotate(${-tilt} ${x} ${y})`} />
        <circle cx={x} cy={y} r={14} fill={C.gold} />
        {pan(lx, ly, P.people, lw, left)}
        {pan(rx, ry, P.machine, rw, right)}
        {extra}
      </g>
    );
  };

// ---------------------------------------------------------------- the RAM
export type Ins =
  | ['set', number, number] | ['sub', number, number, number] | ['add', number, number, number]
  | ['read', number] | ['write', number] | ['goto', number] | ['ge', number, number]
  | ['eq0', number, number] | ['eq', number, number, number] | ['halt'];

export const FIG11: Ins[] = [
  ['set', 0, 0], ['read', 1], ['ge', 1, 5], ['goto', 7], ['sub', 3, 0, 1], ['ge', 3, 16], ['write', 1], ['read', 2],
  ['sub', 3, 2, 1], ['ge', 3, 12], ['goto', 14], ['sub', 3, 1, 2], ['ge', 3, 8], ['add', 1, 2, 0], ['goto', 3], ['halt'],
];
export const FIG111: Ins[] = [
  ['set', 0, 0], ['read', 1], ['eq0', 1, 9], ['write', 1], ['read', 2], ['eq', 2, 1, 5], ['add', 1, 2, 0], ['goto', 3], ['halt'],
];
export const EX19: Ins[] = [
  ['read', 1], ['read', 2], ['sub', 1, 1, 2], ['ge', 1, 3], ['add', 1, 1, 2], ['write', 1], ['halt'],
];
const M = (i: number) => `M[${i}]`;
export const show = (op: Ins): string => {
  switch (op[0]) {
    case 'set': return `${M(op[1])} := ${op[2]}`;
    case 'sub': return `${M(op[1])} := ${M(op[2])} − ${M(op[3])}`;
    case 'add': return `${M(op[1])} := ${M(op[2])} + ${M(op[3])}`;
    case 'read': return `read(${M(op[1])})`;
    case 'write': return `writeln(${M(op[1])})`;
    case 'goto': return `goto ${op[1]}`;
    case 'ge': return `if ${M(op[1])} ≥ 0 then goto ${op[2]}`;
    case 'eq0': return `if ${M(op[1])} = 0 then goto ${op[2]}`;
    case 'eq': return `if ${M(op[1])} = ${M(op[2])} then goto ${op[3]}`;
    case 'halt': return 'halt';
  }
};

export type Step = {pc: number; next: number; mem: number[]; inPos: number; out: number[]; jump: boolean};
/** Runs a RAM program and records the state before each instruction, plus the final state. */
export const runRam = (prog: Ins[], input: number[], limit = 400): Step[] => {
  const mem = [0, 0, 0, 0]; let pc = 1, inPos = 0; const out: number[] = []; const steps: Step[] = [];
  for (let n = 0; n < limit; n++) {
    const op = prog[pc - 1]; let next = pc + 1;
    const rec: Step = {pc, next, mem: [...mem], inPos, out: [...out], jump: false};
    switch (op[0]) {
      case 'set': mem[op[1]] = op[2]; break;
      case 'sub': mem[op[1]] = mem[op[2]] - mem[op[3]]; break;
      case 'add': mem[op[1]] = mem[op[2]] + mem[op[3]]; break;
      case 'read': mem[op[1]] = input[inPos++]; break;
      case 'write': out.push(mem[op[1]]); break;
      case 'goto': next = op[1]; break;
      case 'ge': if (mem[op[1]] >= 0) next = op[2]; break;
      case 'eq0': if (mem[op[1]] === 0) next = op[2]; break;
      case 'eq': if (mem[op[1]] === mem[op[2]]) next = op[3]; break;
      case 'halt': next = 0; break;
    }
    rec.next = next; rec.jump = next !== pc + 1 && next !== 0;
    steps.push(rec);
    if (next === 0) { steps.push({pc: 0, next: 0, mem: [...mem], inPos, out: [...out], jump: false}); break; }
    pc = next;
  }
  return steps;
};

/** A program panel: numbered lines at known positions, so arcs and highlights can find them. */
export const Prog: React.FC<{x: number; y: number; w: number; prog: Ins[]; lh?: number; s?: number; pc?: number; lit?: [number, number, string][]; dimTo?: number; title?: string; noDim?: boolean}> =
  ({x, y, w, prog, lh = 44, s = 28, pc, lit = [], dimTo = 0, title, noDim}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w}}>
      {title ? <T s={22} w={800} c={C.dim} style={{letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: 8, marginLeft: 6}}>{title}</T> : null}
      <div style={{position: 'relative', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.amber, 0.4)}`, padding: '10px 0', boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
        {prog.map((op, i) => {
          const n = i + 1;
          const l = lit.find(([a, b]) => n >= a && n <= b);
          const isPc = pc === n;
          return (
            <div key={i} style={{height: lh, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text,
              background: isPc ? rgba(C.gold, 0.22) : l ? rgba(l[2], 0.16 * dimTo + 0.0) : undefined,
              borderLeft: `6px solid ${isPc ? C.gold : l ? rgba(l[2], dimTo) : 'transparent'}`,
              opacity: !noDim && dimTo > 0 && lit.length && !l ? 1 - 0.55 * dimTo : 1}}>
              <span style={{width: 62, textAlign: 'right', color: C.dim, marginRight: 18}}>{n}:</span>
              <span style={{color: /^(if|goto|halt)/.test(show(op)) ? C.text : C.text}}>{paintIns(show(op))}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
const paintIns = (t: string) => t.split(/(\bif\b|\bthen\b|\bgoto\b|\bhalt\b|read|writeln)/).map((p, i) =>
  /^(if|then|goto|halt)$/.test(p) ? <b key={i} style={{color: C.violet}}>{p}</b> : /^(read|writeln)$/.test(p) ? <i key={i} style={{color: C.teal}}>{p}</i> : <span key={i}>{p}</span>);

/** Goto arcs in the left margin of a Prog panel. jumps: [from, to, weight]. p: draw progress per arc. */
export const Arcs: React.FC<{x: number; y: number; lh?: number; jumps: [number, number, number][]; color?: string; p?: number[]; top?: number}> = ({x, y, lh = 44, jumps, color = C.amber, p, top = 10}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
    {jumps.map(([a, b, wgt], i) => {
      const ya = y + top + (a - 0.5) * lh, yb = y + top + (b - 0.5) * lh;
      const bulge = 40 + Math.abs(b - a) * 9;
      const d = `M${x},${ya} C${x - bulge},${ya} ${x - bulge},${yb} ${x},${yb}`;
      const len = Math.abs(yb - ya) + bulge * 1.6;
      const pp = p ? p[i] : 1;
      if (pp <= 0) return null;
      return (
        <g key={i}>
          <path d={d} fill="none" stroke={rgba(color, 0.55 + 0.45 * Math.min(1, wgt / 4))} strokeWidth={2 + Math.min(5, wgt)} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - pp)} />
          {pp >= 1 ? <polygon points={`${x},${yb} ${x - 13},${yb - 7} ${x - 13},${yb + 7}`} fill={color} /> : null}
        </g>
      );
    })}
  </svg>
);

/** A tape of cells: values shown left to right; pos marks the next cell; dim cells before pos. */
export const Tape: React.FC<{x: number; y: number; vals: (number | string)[]; pos?: number; cell?: number; color?: string; label?: string; slots?: number; consumed?: boolean}> =
  ({x, y, vals, pos = -1, cell = 66, color = C.slate, label, slots, consumed = true}) => {
    const n = Math.max(slots ?? vals.length, vals.length);
    return (
      <div style={{position: 'absolute', left: x, top: y}}>
        {label ? <T s={22} w={800} c={C.dim} style={{letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: 8}}>{label}</T> : null}
        <div style={{display: 'flex'}}>
          {Array.from({length: n}, (_, i) => {
            const v = vals[i];
            const used = consumed && pos >= 0 && i < pos;
            const cur = i === pos;
            return (
              <div key={i} style={{width: cell, height: cell, boxSizing: 'border-box', border: `2px solid ${cur ? C.gold : rgba(color, 0.6)}`, marginLeft: i ? -2 : 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: cell * 0.46,
                color: used ? rgba(C.text, 0.3) : C.text, background: cur ? rgba(C.gold, 0.18) : rgba(color, 0.06)}}>{v ?? ''}</div>
            );
          })}
        </div>
      </div>
    );
  };

/** Memory cells M[0]..M[n-1] with their values; changed cells flash. */
export const Mem: React.FC<{x: number; y: number; vals: number[]; changed?: number; cell?: number; n?: number}> = ({x, y, vals, changed = -1, cell = 120, n = 4}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    <T s={22} w={800} c={C.dim} style={{letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: 8}}>Memory</T>
    <div style={{display: 'flex'}}>
      {Array.from({length: n}, (_, i) => (
        <div key={i} style={{width: cell, marginLeft: i ? -2 : 0}}>
          <div style={{fontFamily: MONO, fontSize: 22, color: C.dim, textAlign: 'center', marginBottom: 4}}>{i}</div>
          <div style={{height: 76, boxSizing: 'border-box', border: `2px solid ${i === changed ? C.gold : rgba(C.amber, 0.6)}`, background: i === changed ? rgba(C.gold, 0.2) : rgba(C.amber, 0.06),
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 38, color: C.text}}>{vals[i] ?? ''}</div>
        </div>
      ))}
    </div>
  </div>
);

/** The distinct goto arcs taken in a run, in order of first use, with how often each was taken. */
export const jumpsOf = (steps: Step[], upto = steps.length): [number, number, number][] => {
  const map = new Map<string, [number, number, number]>();
  for (let i = 0; i < Math.min(upto, steps.length); i++) {
    const s = steps[i];
    if (!s.jump) continue;
    const k = `${s.pc}>${s.next}`;
    const e = map.get(k);
    if (e) e[2]++; else map.set(k, [s.pc, s.next, 1]);
  }
  return [...map.values()];
};

// ---------------------------------------------------------------- effects
/** Wraps HTML so a GPU effect can be applied to it. */
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w, h, effects, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>
);

/** A round zoom lens: shows its children (the same content) scaled up inside a circle. */
export const Lens: React.FC<{cx: number; cy: number; r?: number; z?: number; show?: number; children: React.ReactNode}> = ({cx, cy, r = 130, z = 1.8, show = 1, children}) => (
  <div style={{position: 'absolute', left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: r, overflow: 'hidden', border: `6px solid ${C.gold}`, boxShadow: '0 20px 50px rgba(0,0,0,0.6)', opacity: show, transform: `scale(${0.6 + 0.4 * show})`, background: C.bg}}>
    <div style={{position: 'absolute', left: -cx * z + r, top: -cy * z + r, width: 1920, height: 1080, transformOrigin: '0 0', transform: `scale(${z})`}}>{children}</div>
  </div>
);

/** A label marking something drawn for the video rather than taken from the source. */
export const Illus: React.FC<{x: number; y: number; t?: string}> = ({x, y, t = 'illustration'}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px'}}>{t}</div>
);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export {CL, interpolate, useS};
export type {K};
