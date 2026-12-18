// What Runs Next's shared pieces that aren't the town itself (the town is in town.tsx).
//   helpers, Lab, Lines, Term, Head   short on-screen text
//   Code                              the code pane (C and the source's pseudocode)
//   Stoplight, Graph, PegBoard        R2 the stoplight, its state diagram and its nine-answer board
//   Rails, RBar, RArrow               R3 time rails: time runs down
//   Tag, Arm, Panel                   event tags on a hook, the interrupt's violet arm, a plain backing
// The countdown ring (R5) is the kit's Ring.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL} from './kit';
import {CODE, LIGHT, IRQ, D} from './palette';
import {V, St} from './values';

export type KK = string | number;
export type SS = ReturnType<typeof useS>;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** eased 0..1 from a cue (0 before it) */
export const ez = (S: SS, k: KK, dur = 18, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
export const lin = (S: SS, k: KK, dur = 15, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
/** 0 before k, 1 from k, back to 0 after j */
export const win = (S: SS, k: KK, j: KK, fade = 10, dk = 0, dj = 0) => lin(S, k, fade, dk) * (1 - lin(S, j, fade, dj));
/** a quick there-and-back pulse 0 -> 1 -> 0 starting at k */
export const pulse = (S: SS, k: KK, dur = 18, d = 0) => {
  if (!S.on(k, d)) return 0;
  const t = (S.f - S.at(k, d)) / dur;
  return t >= 1 ? 0 : Math.sin(Math.PI * t);
};
/** steps a value through a list of [cue, value] pairs, easing between them */
export const steps = (S: SS, v0: number, list: [KK, number, number?][], dur = 16) => {
  let v = v0;
  for (const [k, to, d] of list) { if (S.on(k, d || 0)) v = lerp(v, to, S.ease(k, dur, d || 0)); }
  return v;
};
export const easeIO = Easing.inOut(Easing.cubic);

// ================================================================ text
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 28, w, center, right, o = 1, mono, wt = 600, style, children}) => (
    o <= 0 ? null :
    <div style={{position: 'absolute', left: center && w === undefined ? x - 400 : right && w === undefined ? x - 800 : x, top: y, width: w ?? (center || right ? 800 : undefined), textAlign: center ? 'center' : right ? 'right' : undefined,
      fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'pre', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
  );
/** inline mono run */
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.gold, children}) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c, fontWeight: 600}}>{children}</span>;
/** `code` spans in a plain string become mono runs */
export const md = (s: string, c: string = C.gold): React.ReactNode => <>{s.split('`').map((t, i) => (i % 2 ? <M key={i} c={c}>{t}</M> : <React.Fragment key={i}>{t}</React.Fragment>))}</>;

/** The on-screen statements of a beat: short lines that arrive on cues, with a coloured tick. */
export const Lines: React.FC<{x: number; y: number; w: number; items: {at: KK; d?: number; t: string; c?: string}[]; s?: number; gap?: number}> = ({x, y, w, items, s = 30, gap = 22}) => {
  const S = useS();
  let cy = y;
  return <>
    {items.map((it, i) => {
      const top = cy; cy += s * 1.3 * Math.ceil(it.t.length * s * 0.47 / (w - 40)) + gap + 18;
      if (!S.on(it.at, it.d || 0)) return null;
      const p = S.sp(it.at, it.d || 0);
      return <div key={i} style={{position: 'absolute', left: x, top, width: w, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 30}px)`, display: 'flex', gap: 16, alignItems: 'flex-start'}}>
        <div style={{width: 8, alignSelf: 'stretch', borderRadius: 4, background: it.c || C.gold, flex: 'none'}} />
        <div style={{fontFamily: FONT, fontSize: s, fontWeight: 600, color: C.text, lineHeight: 1.3, padding: '6px 0'}}>{md(it.t, it.c || C.gold)}</div>
      </div>;
    })}
  </>;
};

/** A term with its short definition, said once where it first appears. */
export const Term: React.FC<{x: number; y: number; at: KK; d?: number; word: string; def: string; c?: string; w?: number}> = ({x, y, at, d = 0, word, def, c = C.gold, w}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 16}px)`, fontFamily: FONT, fontSize: 25, color: C.dim, background: rgba(C.panel, 0.92), border: `1.5px solid ${rgba(c, 0.6)}`, borderRadius: 12, padding: '8px 16px', whiteSpace: w ? undefined : 'nowrap'}}>
    <span style={{color: c, fontWeight: 800}}>{word}</span><span style={{fontWeight: 500}}>{'  '}{def}</span>
  </div>;
};

/** A plain dark backing for words that sit over the town. */
export const Panel: React.FC<{x: number; y: number; w: number; h: number; o?: number; c?: string; children?: React.ReactNode}> = ({x, y, w, h, o = 1, c = C.line, children}) =>
  o <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', background: 'rgba(16,23,41,0.9)', border: `2px solid ${c}`, borderRadius: 18, boxShadow: '0 16px 40px rgba(0,0,0,0.4)'}}>{children}</div>;

// ================================================================ the code pane
const KW = /^(case|if|else|break|while|switch|struct|for|each|return)$/;
const TY = /^(sStateTableEntry|k[A-Z]\w*)$/;
const FN = /^(main|interrupt|function)$/;
/** Colours one line of C or pseudocode: keywords, the table's names, comments, numbers. */
export const paintC = (ln: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let i = 0, k = 0;
  const push = (t: string, c?: string, it?: boolean) => out.push(<span key={k++} style={{color: c, fontStyle: it ? 'italic' : undefined}}>{t}</span>);
  while (i < ln.length) {
    const rest = ln.slice(i);
    let m: RegExpExecArray | null;
    if (rest.startsWith('//')) { push(rest, CODE.com, true); break; }
    if ((m = /^\d+\b/.exec(rest))) { push(m[0], CODE.num); i += m[0].length; continue; }
    if ((m = /^[A-Za-z_]\w*/.exec(rest))) {
      const w = m[0];
      push(w, KW.test(w) ? CODE.kw : TY.test(w) ? CODE.type : FN.test(w) ? CODE.fn : CODE.text);
      i += w.length; continue;
    }
    push(ln[i], /[{}();=[\],:]/.test(ln[i]) ? CODE.com : CODE.text); i++;
  }
  return out;
};

export type CHL = {at: KK; d?: number; until?: KK; a: number; b?: number; sub?: string; c?: string};
export const LH = 1.42;
/** The code pane. code is shown verbatim, rows = visible lines, scroll = [[cue, firstLine], ...];
    hl lights a line (or a substring of it) from a cue and dims the rest. */
export const Code: React.FC<{x: number; y: number; w: number; rows: number; s?: number; code: string; scroll?: [KK, number, number?][]; hl?: CHL[]; o?: number; at?: KK; d?: number; dim?: number; children?: React.ReactNode}> =
  ({x, y, w, rows, s: s0 = 24, code, scroll = [], hl = [], o = 1, at, d = 0, dim = 0, children}) => {
    let s = s0;
    const S = useS();
    if (at !== undefined && !S.on(at, d)) return null;
    const p = at !== undefined ? S.sp(at, d) : 1;
    const lines = code.split('\n');
    const first = steps(S, 0, scroll, 24);
    // shrink the face so the longest line fits the pane
    const maxLen = Math.max(...lines.map(l => l.length));
    s = Math.min(s, (w - 16) / (0.6 * maxLen + 1.6));
    const lh = s * LH;
    const pad = s * 0.5;
    const h = rows * lh + pad * 2;
    const live = hl.filter(hh => S.on(hh.at, hh.d || 0) && !(hh.until !== undefined && S.on(hh.until)));
    const cur = live[live.length - 1];
    const lp = cur ? S.lin(cur.at, 8, cur.d || 0) : 0;
    return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o * Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 30}px)`, boxSizing: 'border-box', borderRadius: 14, background: CODE.bg, border: `2px solid ${CODE.border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: pad - first * lh}}>
        {lines.map((ln, i) => {
          const on = cur && i >= cur.a && i <= (cur.b ?? cur.a);
          const hc = (cur && cur.c) || C.gold;
          const fade = dim && !on ? 1 - dim : 1;
          const base: React.CSSProperties = {height: lh, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: CODE.text, padding: `0 ${s * 0.8}px`, borderLeft: `5px solid ${on ? rgba(hc, lp) : 'transparent'}`, background: on && !cur!.sub ? rgba(hc, 0.13 * lp) : undefined, opacity: cur && !on ? 1 - 0.35 * lp * (cur.sub ? 0 : 1) : fade, position: 'relative'};
          if (on && cur!.sub && ln.includes(cur!.sub)) {
            const a = ln.indexOf(cur!.sub);
            return <div key={i} style={base}>
              <span style={{position: 'absolute', left: s * 0.8 + a * s * 0.6 - 4, top: 3, width: cur!.sub.length * s * 0.6 + 8, height: lh - 6, borderRadius: 6, background: rgba(hc, 0.28 * lp), boxShadow: `0 0 0 2px ${rgba(hc, 0.8 * lp)}`}} />
              <span style={{position: 'relative'}}>{paintC(ln)}</span>
            </div>;
          }
          return <div key={i} style={base}>{paintC(ln || ' ')}</div>;
        })}
      </div>
      {children}
    </div>;
  };
/** y (page) of the middle of line i in a Code pane at (x, y) with the given first visible line. */
export const codeLineY = (y: number, s: number, i: number, first = 0) => y + s * 0.5 + (i - first + 0.5) * s * LH;
export const codeColX = (x: number, s: number, c: number) => x + 2 + 5 + s * 0.8 + c * s * 0.6;

// ================================================================ R2: the stoplight
const LAMPS: St[] = ['Red', 'Yellow', 'Green'];
/** Three lamps and the state's name under them. (x, y) is the top centre; the housing is 132 x 332 at s = 1. */
export const Stoplight: React.FC<{x: number; y: number; s?: number; lit: St | null | Partial<Record<St, number>>; name?: string | null; post?: number; o?: number; nameO?: number}> = ({x, y, s = 1, lit, name, post = 0, o = 1, nameO = 1}) => {
  const lv = (c: St) => (lit === null ? 0 : typeof lit === 'string' ? (lit === c ? 1 : 0) : lit[c] || 0);
  const nm = name === undefined ? (typeof lit === 'string' ? lit.toLowerCase() : null) : name;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {post ? <g><rect x={-11} y={330} width={22} height={post} fill="#2b3346" /><rect x={-11} y={330} width={7} height={post} fill="#46516b" /><path d={`M -34 ${330 + post} L 34 ${330 + post} L 24 ${310 + post} L -24 ${310 + post} Z`} fill="#2b3346" /></g> : null}
    <rect x={-20} y={-16} width={40} height={20} rx={6} fill="#2b3346" />
    <rect x={-66} y={0} width={132} height={332} rx={26} fill="#1c2335" stroke="#4a5675" strokeWidth={4} />
    <rect x={-58} y={8} width={14} height={316} rx={7} fill="#2c364f" />
    {LAMPS.map((c, i) => {
      const cy = 62 + 104 * i, l = lv(c);
      return <g key={c}>
        {l > 0 ? <circle cx={0} cy={cy} r={92} fill={LIGHT[c]} opacity={0.17 * l} /> : null}
        {l > 0 ? <circle cx={0} cy={cy} r={64} fill={LIGHT[c]} opacity={0.22 * l} /> : null}
        <circle cx={0} cy={cy} r={42} fill="#0d121f" />
        <circle cx={0} cy={cy} r={38} fill={LIGHT[c]} opacity={0.16 + 0.84 * l} />
        {l > 0 ? <ellipse cx={-11} cy={cy - 13} rx={14} ry={9} fill="#fff" opacity={0.55 * l} transform={`rotate(-30 -11 ${cy - 13})`} /> : null}
        <path d={`M -48 ${cy - 6} A 48 48 0 0 1 48 ${cy - 6} L 40 ${cy - 10} A 41 38 0 0 0 -40 ${cy - 10} Z`} fill="#313c57" />
      </g>;
    })}
    {nm ? <g opacity={nameO}><rect x={-74} y={344} width={148} height={46} rx={10} fill="#101729" stroke="#4a5675" strokeWidth={2} /><text x={0} y={377} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill={LIGHT[nm[0].toUpperCase() + nm.slice(1)] || C.text}>{nm}</text></g> : null}
  </g>;
};

/** The stoplight's state diagram: red at the top, green lower right, yellow lower left; arrows go, stop, timeout. */
export const gAng: Record<St, number> = {Red: -90, Green: 30, Yellow: 150};
export const gPos = (cx: number, cy: number, R: number, s: St) => ({x: cx + R * Math.cos(gAng[s] * Math.PI / 180), y: cy + R * Math.sin(gAng[s] * Math.PI / 180)});
export const Graph: React.FC<{cx: number; cy: number; R: number; r: number; go?: number; stop?: number; timeout?: number; lit?: St | null; circles?: number; dot?: number; curl?: number; glow?: string | null; fs?: number}> =
  ({cx, cy, R, r, go = 1, stop = 1, timeout = 1, lit = null, circles = 1, dot, curl = 0, glow, fs = 30}) => {
    const pad = (Math.asin(Math.min(1, (r + 10) / (2 * R))) * 2) * 180 / Math.PI;
    const P = (a: number, rr = R) => `${cx + rr * Math.cos(a * Math.PI / 180)} ${cy + rr * Math.sin(a * Math.PI / 180)}`;
    const edge = (from: St, p: number, label: string) => {
      const a0 = gAng[from] + pad, a1 = gAng[from] + 120 - pad - 3;
      if (p <= 0) return null;
      const a = a0 + (a1 - a0) * p;
      const c = glow === label ? C.gold : '#aab6d2';
      const mid = gAng[from] + 60;
      const lx = cx + (R + 34) * Math.cos(mid * Math.PI / 180), ly = cy + (R + 34) * Math.sin(mid * Math.PI / 180);
      const anchor = Math.cos(mid * Math.PI / 180) > 0.3 ? 'start' : Math.cos(mid * Math.PI / 180) < -0.3 ? 'end' : 'middle';
      return <g key={label}>
        <path d={`M ${P(a0)} A ${R} ${R} 0 0 1 ${P(a)}`} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" />
        <polygon points="16,0 -14,-15 -14,15" fill={c} transform={`translate(${P(a).replace(' ', ',')}) rotate(${a + 90})`} />
        <text x={lx} y={ly + (anchor === 'middle' ? 34 : 10)} textAnchor={anchor} fontFamily={MONO} fontWeight={700} fontSize={fs} fill={glow === label ? C.gold : C.text} opacity={p}>{label}</text>
      </g>;
    };
    const nodes = (['Red', 'Green', 'Yellow'] as St[]).map(s => {
      const p = gPos(cx, cy, R, s), l = lit === s ? 1 : 0;
      return <g key={s} opacity={circles}>
        {l ? <circle cx={p.x} cy={p.y} r={r + 22} fill={LIGHT[s]} opacity={0.2} /> : null}
        <circle cx={p.x} cy={p.y} r={r} fill={rgba(LIGHT[s], l ? 0.95 : 0.14)} stroke={LIGHT[s]} strokeWidth={6} />
        <text x={p.x} y={p.y + fs * 0.35} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fs} fill={l ? '#141a2a' : C.text}>{s.toLowerCase()}</text>
      </g>;
    });
    const y = gPos(cx, cy, R, 'Yellow');
    return <g>
      {edge('Red', go, 'go')}{edge('Green', stop, 'stop')}{edge('Yellow', timeout, 'timeout')}
      {nodes}
      {curl > 0 ? <Curl x={y.x} y={y.y} r={r} p={curl} ang={150} c={LIGHT.Yellow} /> : null}
      {dot !== undefined ? (() => { const a = -90 + dot * 120; return <circle cx={cx + R * Math.cos(a * Math.PI / 180)} cy={cy + R * Math.sin(a * Math.PI / 180)} r={17} fill="#fff" stroke={C.gold} strokeWidth={6} />; })() : null}
    </g>;
  };
/** An arrow that curls out of a circle and back into it, on the side given by ang. */
export const Curl: React.FC<{x: number; y: number; r: number; p: number; ang: number; c: string; w?: number}> = ({x, y, r, p, ang, c, w = 7}) => {
  const rad = (d: number) => d * Math.PI / 180;
  const at = (a: number, d: number) => [x + d * Math.cos(rad(a)), y + d * Math.sin(rad(a))];
  const [ax, ay] = at(ang - 32, r + 4), [bx, by] = at(ang + 32, r + 12), [c1x, c1y] = at(ang - 38, r * 2.35), [c2x, c2y] = at(ang + 38, r * 2.35);
  const L = r * 3.4;
  const tip = Math.atan2(by - c2y, bx - c2x) * 180 / Math.PI;
  return <g><path d={`M ${ax} ${ay} C ${c1x} ${c1y} ${c2x} ${c2y} ${bx} ${by}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />
    {p > 0.85 ? <polygon points={`${w * 2},0 ${-w * 1.6},${-w * 1.9} ${-w * 1.6},${w * 1.9}`} fill={c} transform={`translate(${bx},${by}) rotate(${tip})`} /> : null}</g>;
};

/** The nine answers as a pegboard: states are rows and events columns, until `turn` takes it through a quarter turn.
    (x, y) is the centre; u is the cell size. pegs: 0..9 pegs seated (fractional = the next one falling). */
export const PegBoard: React.FC<{x: number; y: number; u: number; pegs?: number; lit?: number; curls?: number; turn?: number; sel?: [number, number] | null; fs?: number; labels?: number; stayDim?: number}> =
  ({x, y, u, pegs = 9, lit = 1, curls = 1, turn = 0, sel = null, fs = 30, labels = 1, stayDim = 0}) => {
    const a = turn * Math.PI / 2;
    const rot = (dx: number, dy: number) => ({x: x + dx * Math.cos(a) - dy * Math.sin(a), y: y + dx * Math.sin(a) + dy * Math.cos(a)});
    const H = 1.5 * u + u * 0.16;
    return <g>
      <g transform={`translate(${x},${y}) rotate(${turn * 90})`}>
        <rect x={-H} y={-H + 12} width={2 * H} height={2 * H} rx={u * 0.16} fill="#2a1a10" opacity={0.6} />
        <rect x={-H} y={-H} width={2 * H} height={2 * H} rx={u * 0.16} fill="#7b5233" stroke="#a9764b" strokeWidth={5} />
        {[-1.15, -0.55, 0.1, 0.62, 1.2].map((g, i) => <path key={i} d={`M ${-H + 12} ${g * u} Q 0 ${g * u + (i % 2 ? 12 : -10)} ${H - 12} ${g * u + 4}`} stroke="#6a4429" strokeWidth={3} fill="none" opacity={0.7} />)}
        {[-0.5, 0.5].map(g => <g key={g}><line x1={g * u} x2={g * u} y1={-H + 14} y2={H - 14} stroke="#5a3820" strokeWidth={4} /><line y1={g * u} y2={g * u} x1={-H + 14} x2={H - 14} stroke="#5a3820" strokeWidth={4} /></g>)}
      </g>
      {V.states.map((s, i) => { const p = rot(-H - 26, (i - 1) * u);
        const left = turn < 0.5; return labels <= 0 ? null : <g key={s} opacity={labels * (Math.abs(turn - 0.5) > 0.2 ? 1 : 0)}>
          <text x={p.x} y={p.y + (left ? fs * 0.35 : -4)} textAnchor={left ? 'end' : 'middle'} fontFamily={FONT} fontWeight={800} fontSize={fs} fill={LIGHT[s]}>{s.toLowerCase()}</text></g>; })}
      {V.events.map((e, j) => { const p = rot((j - 1) * u, -H - 22);
        const left = turn < 0.5; return labels <= 0 ? null : <text key={e} x={p.x} y={p.y + (left ? 0 : fs * 0.35)} textAnchor={left ? 'middle' : 'start'} fontFamily={MONO} fontWeight={700} fontSize={fs} fill={C.text} opacity={labels * (Math.abs(turn - 0.5) > 0.2 ? 1 : 0)}>{e}</text>; })}
      {V.cells.map((r, i) => r.map((to, j) => {
        const k = i * 3 + j, p = rot((j - 1) * u, (i - 1) * u);
        const drop = clamp01(pegs - k), ch = to !== V.states[i];
        const R = u * 0.29, col = ch ? LIGHT[to] : '#8b93a8';
        const on = sel && sel[0] === i && sel[1] === j;
        return <g key={k} transform={`translate(${p.x},${p.y})`}>
          <circle r={R + 7} fill="#3f2716" /><circle r={R + 7} fill="none" stroke="#54341d" strokeWidth={4} />
          {drop > 0 ? <g transform={`translate(0,${-(1 - drop) * (1 - drop) * u * 1.6}) scale(${1 + 0.25 * (1 - drop)})`} opacity={Math.min(1, drop * 3)}>
            {ch && lit > 0 ? <circle r={R * 1.75} fill={col} opacity={0.3 * lit} /> : null}
            <circle r={R} fill={ch ? mixHex('#8b93a8', col, lit) : '#737c94'} opacity={ch ? 1 : 1 - 0.45 * stayDim} />
            <circle r={R * 0.72} cx={-R * 0.1} cy={-R * 0.12} fill="#fff" opacity={ch ? 0.22 : 0.14} />
            {!ch && curls > 0 ? <g opacity={curls}><path d={`M ${-R * 0.42} ${R * 0.2} A ${R * 0.46} ${R * 0.46} 0 1 1 ${R * 0.26} ${R * 0.38}`} fill="none" stroke="#eef2fb" strokeWidth={Math.max(3, R * 0.14)} strokeLinecap="round" /><polygon points={`${-R * 0.3},0 ${R * 0.14},${-R * 0.26} ${R * 0.14},${R * 0.26}`} fill="#eef2fb" transform={`translate(${R * 0.16},${R * 0.42}) rotate(-12)`} /></g> : null}
          </g> : null}
          {on ? <circle r={R * 1.55} fill="none" stroke={C.gold} strokeWidth={6} /> : null}
        </g>;
      }))}
    </g>;
  };
export const mixHex = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), q = clamp01(t);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - q) + ((pb >> s) & 255) * q);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};

// ================================================================ event tags and the violet arm
/** An event as a luggage tag with a hole and a string; (x, y) is the hole. */
export const Tag: React.FC<{x: number; y: number; t: string; s?: number; rot?: number; o?: number; c?: string; string?: number}> = ({x, y, t, s = 34, rot = 0, o = 1, c = D.cream, string = 0}) => {
  const w = t.length * s * 0.62 + s * 1.7, h = s * 1.65;
  return <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    {string ? <path d={`M 0 0 q -10 ${-string * 0.5} 4 ${-string}`} stroke="#d9c79c" strokeWidth={3.5} fill="none" /> : null}
    <path d={`M ${-s * 0.5} 0 L ${s * 0.15} ${-h / 2} L ${w - s * 0.5} ${-h / 2} L ${w - s * 0.5} ${h / 2} L ${s * 0.15} ${h / 2} Z`} fill={c} stroke="#8a744e" strokeWidth={3} strokeLinejoin="round" />
    <circle r={s * 0.17} cx={s * 0.12} fill="#0e1524" stroke="#8a744e" strokeWidth={3} />
    <text x={(w - s * 0.3) / 2 + s * 0.1} y={s * 0.35} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={s} fill="#2a2f3d">{t}</text>
  </g>;
};

/** The interrupt's arm: a violet sleeve from (x0, y0) to a mitten at (x1, y1), by way of an elbow. */
export const Arm: React.FC<{x0: number; y0: number; x1: number; y1: number; bend?: number; w?: number; o?: number; c?: string; dk?: string; hi?: string; via?: [number, number]; grip?: React.ReactNode}> = ({x0, y0, x1, y1, bend = 60, w = 34, o = 1, c = IRQ, dk = '#5b48a0', hi = '#c9b6ff', via, grip}) => {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
  const ex = via ? 2 * via[0] - (x0 + x1) / 2 : (x0 + x1) / 2 - dy / L * bend, ey = via ? 2 * via[1] - (y0 + y1) / 2 : (y0 + y1) / 2 + dx / L * bend;
  const ang = Math.atan2(y1 - ey, x1 - ex) * 180 / Math.PI;
  return o <= 0 ? null : <g opacity={o}>
    <path d={`M ${x0} ${y0} Q ${ex} ${ey} ${x1} ${y1}`} stroke={dk} strokeWidth={w + 6} fill="none" strokeLinecap="round" />
    <path d={`M ${x0} ${y0} Q ${ex} ${ey} ${x1} ${y1}`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" />
    <path d={`M ${x0} ${y0} Q ${ex} ${ey} ${x1} ${y1}`} stroke={hi} strokeWidth={w * 0.2} fill="none" strokeLinecap="round" opacity={0.7} transform={`translate(0,${-w * 0.22})`} />
    <g transform={`translate(${x1},${y1}) rotate(${ang})`}>
      {grip}
      <rect x={-w * 0.55} y={-w * 0.72} width={w * 0.42} height={w * 1.44} rx={w * 0.16} fill="#efe6ff" />
      <ellipse cx={w * 0.42} cy={0} rx={w * 0.72} ry={w * 0.56} fill={c} stroke={dk} strokeWidth={3} />
      <ellipse cx={w * 0.34} cy={-w * 0.6} rx={w * 0.34} ry={w * 0.2} fill={c} stroke={dk} strokeWidth={3} transform={`rotate(-38 ${w * 0.34} ${-w * 0.6})`} />
    </g>
  </g>;
};

// ================================================================ R3: time rails
export type Lane = {name: string; c: string; x: number};
/** Vertical lanes with time running down. Bars and arrows are drawn on top with RBar and RArrow. */
export const Rails: React.FC<{lanes: Lane[]; y: number; h: number; p?: number; fs?: number; time?: boolean; tx?: number}> = ({lanes, y, h, p = 1, fs = 28, time = true, tx}) => (
  <g>
    {lanes.map(l => <g key={l.name}>
      <text x={l.x} y={y - 22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fs} fill={l.c} opacity={p}>{l.name}</text>
      <line x1={l.x} y1={y} x2={l.x} y2={y + h * p} stroke={rgba(l.c, 0.4)} strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" />
      <circle cx={l.x} cy={y} r={7} fill={l.c} />
    </g>)}
    {time ? <g opacity={p}><line x1={tx ?? lanes[0].x - 110} y1={y} x2={tx ?? lanes[0].x - 110} y2={y + h - 10} stroke={C.dim} strokeWidth={3} /><polygon points="0,10 -9,-8 9,-8" fill={C.dim} transform={`translate(${tx ?? lanes[0].x - 110},${y + h - 4})`} /><text x={(tx ?? lanes[0].x - 110) - 14} y={y + 36} textAnchor="end" fontFamily={FONT} fontWeight={600} fontSize={22} fill={C.dim}>time</text></g> : null}
  </g>
);
/** A bar of work on a rail, from y0 down to y1, filled to p. */
export const RBar: React.FC<{x: number; y0: number; y1: number; c: string; w?: number; p?: number; t?: string; fs?: number; hatch?: boolean; o?: number; torn?: boolean}> = ({x, y0, y1, c, w = 54, p = 1, t, fs = 24, hatch, o = 1, torn}) => {
  const h = (y1 - y0) * p;
  if (h <= 0 || o <= 0) return null;
  const n = Math.floor((y1 - y0) / 18);
  return <g opacity={o}>
    <rect x={x - w / 2} y={y0} width={w} height={h} rx={Math.min(10, h / 2)} fill={rgba(c, 0.9)} />
    {hatch ? Array.from({length: n + 1}, (_, i) => { const yy = y0 + i * 18 + 6; return yy + 12 < y0 + h ? <line key={i} x1={x - w / 2 + 6} x2={x + w / 2 - 6} y1={yy + 12} y2={yy} stroke="#0e1524" strokeWidth={4} opacity={0.35} /> : null; }) : null}
    {torn && p >= 1 ? <path d={`M ${x - w / 2 - 2} ${y1 + 2} l ${w / 6} -9 l ${w / 6} 9 l ${w / 6} -9 l ${w / 6} 9 l ${w / 6} -9 l ${w / 6 + 4} 9 Z`} fill={C.bg} /> : null}
    {t && h > fs ? <text x={x} y={y0 + h / 2 + fs * 0.35} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fs} fill="#0e1524">{t}</text> : null}
  </g>;
};
export const RArrow: React.FC<{x0: number; x1: number; y: number; c: string; p?: number; label?: string; fs?: number; dash?: boolean; w?: number}> = ({x0, x1, y, c, p = 1, label, fs = 24, dash, w = 5}) => {
  if (p <= 0) return null;
  const d = Math.sign(x1 - x0), xe = x0 + (x1 - x0) * p;
  return <g>
    <line x1={x0} y1={y} x2={xe - d * 12} y2={y} stroke={c} strokeWidth={w} strokeDasharray={dash ? '10 9' : undefined} strokeLinecap="round" />
    <polygon points="4,0 -16,-11 -16,11" fill={c} transform={`translate(${xe},${y}) rotate(${d > 0 ? 0 : 180})`} />
    {label ? <text x={(x0 + x1) / 2} y={y - 12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={fs} fill={c} opacity={p}>{label}</text> : null}
  </g>;
};

/** Headline for a beat (top left, under the chapter pill). */
export const Head: React.FC<{children: React.ReactNode; sub?: React.ReactNode; at?: KK; y?: number}> = ({children, sub, at = 0, y = 110}) => {
  const S = useS();
  const p = S.ease(at, 20, 2);
  return <div style={{position: 'absolute', left: 100, top: y, opacity: p, transform: `translateX(${(1 - p) * -24}px)`, display: 'flex', gap: 20, alignItems: 'stretch'}}>
    <div style={{width: 8, borderRadius: 4, background: C.gold}} />
    <div>
      <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.text, lineHeight: 1.05}}>{children}</div>
      {sub ? <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 500, color: C.dim, marginTop: 6}}>{sub}</div> : null}
    </div>
  </div>;
};

export const SvgL: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);
export {interpolate, CL};
