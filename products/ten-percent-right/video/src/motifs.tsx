// Recurring pieces of Ten Percent Right:
//   engine.ts      port of check/check.py: bsearch traces, the test plan, the coffee can, 32-bit arithmetic
//   ArrayRow       a row of cells X[1..N] with indices below, values that can be hidden, greyed or lit
//   Corral         the corral: L and U as fence posts with a rope enclosing where T must be (S2-1 .. S2-6, S8-3)
//   Pseudo         Bentley's pseudocode: keywords violet, assertions in braces in the assertion colour (teal)
//   Printout       the fanfold printout of the 28-line annotated program (S3-1 .. S3-4, S8-2)
//   TraceTable     rows of L U M X[M]
//   Fx, Illus      effect wrapper, "for example" / "illustration" tag
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, T, rgba, useS, interpolate, CL} from './kit';

export * from './engine';
export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const ASSERT = C.teal, KWC = C.violet;
export const SERIF = 'Georgia, "Times New Roman", serif';
export const HAND = '"Bradley Hand","Segoe Print","Comic Sans MS",cursive';
export const WOOD = '#9a6a3c', WOOD2 = '#6e4824', ROPE = '#e3c48d';

// ================================================================ programs
export const PROGRAM = [
  'L:=1; U:=N',
  'loop',
  '    { MustBe(L,U) }',
  '    if L>U then',
  '        P:=0; break',
  '    M := (L+U) div 2',
  '    case',
  '        X[M] < T:  L:=M+1',
  '        X[M] = T:  P:=M; break',
  '        X[M] > T:  U:=M-1',
  'endloop',
];
export const SKETCH = [
  'initialize range to designate X[1..N]',
  'loop',
  '    { invariant: MustBe(range) }',
  '    if range is empty,',
  '        return that T is nowhere in the array',
  '    compute M, the middle of the range',
  '    use M as a probe to shrink the range',
  '        if T is found during the shrinking process,',
  '            return its position',
  'endloop',
];
export const ANNOTATED = [
  '{ MustBe(1,N) }',
  'L := 1; U := N',
  '{ MustBe(L,U) }',
  'loop',
  '    { MustBe(L,U) }',
  '    if L>U then',
  '        { L>U and MustBe(L,U) }',
  '        { T is nowhere in the array }',
  '        P := 0; break',
  '    { MustBe(L,U) and L<=U }',
  '    M := (L+U) div 2',
  '    { MustBe(L,U) and L<=M<=U }',
  '    case',
  '        X[M] < T:',
  '            { MustBe(L,U) and CantBe(1,M) }',
  '            { MustBe(M+1,U) }',
  '            L := M+1',
  '            { MustBe(L,U) }',
  '        X[M] = T:',
  '            { X[M] = T }',
  '            P := M; break',
  '        X[M] > T:',
  '            { MustBe(L,U) and CantBe(M,N) }',
  '            { MustBe(L,M-1) }',
  '            U := M-1',
  '            { MustBe(L,U) }',
  '    { MustBe(L,U) }',
  'endloop',
];
export const BASIC = [
  "1000 '",
  "1010 ' BINARY SEARCH FOR T IN X(1..N)",
  "1020 '   PRE:  X(1..N) IS SORTED IN NONDECREASING ORDER",
  "1030 '   POST: P=0  =>  T IS NOT IN X(1..N)",
  "1040 '         P>0  =>  P<N+1 AND X(P)=T",
  "1045 '   SIDE EFFECTS: L, U AND M ARE ALTERED",
  "1050 '",
  '1060 L=1: U=N',
  "1070 ' MAIN LOOP",
  "1080 '   INVARIANT: IF T IS ANYWHERE IN THE ARRAY,",
  "1090 '              THEN IT MUST BE BETWEEN L AND U",
  '1100 IF L>U THEN P=0: RETURN',
  '1110 M=CINT((L+U)/2)',
  '1120 IF X(M)<T THEN L=M+1: GOTO 1070',
  '1130 IF X(M)>T THEN U=M-1: GOTO 1070',
  "1140 '   X(M)=T",
  '1150 P=M: RETURN',
];

// ================================================================ pseudocode
const KW = /\b(loop|endloop|if|then|break|case|div|and)\b/g;
/** Colours one line of pseudocode: {assertions} teal, keywords violet, := gold. */
export const paintPs = (ln: string, light = false): React.ReactNode[] => {
  const out: React.ReactNode[] = []; let k = 0;
  const base = light ? '#1d2433' : C.text, asc = light ? '#0b7d72' : ASSERT, kwc = light ? '#6b3fb3' : KWC, opc = light ? '#9a5b00' : C.gold;
  const bi = ln.indexOf('{');
  const code = bi >= 0 ? ln.slice(0, bi) : ln, as = bi >= 0 ? ln.slice(bi) : '';
  let last = 0; let m: RegExpExecArray | null; const re = /\b(loop|endloop|if|then|break|case|div)\b|:=/g;
  while ((m = re.exec(code))) {
    out.push(<span key={k++} style={{color: base}}>{code.slice(last, m.index)}</span>);
    out.push(<span key={k++} style={{color: m[0] === ':=' ? opc : kwc, fontWeight: 700}}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  out.push(<span key={k++} style={{color: base}}>{code.slice(last)}</span>);
  if (as) out.push(<span key={k++} style={{color: asc, fontWeight: 700}}>{as}</span>);
  return out;
};
void KW;
/** A pseudocode card. show(i) gives line i's opacity (typing), hl(i) a highlight 0..1. */
export const Pseudo: React.FC<{x: number; y: number; w: number; lines: string[]; s?: number; show?: (i: number) => number; hl?: (i: number) => number; hc?: string; o?: number; title?: string; nums?: boolean; style?: React.CSSProperties; bare?: boolean}> =
  ({x, y, w, lines, s = 30, show, hl, hc = C.gold, o = 1, title, nums, style, bare}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: bare ? undefined : '#0d1328', border: bare ? undefined : `2px solid ${rgba(C.slate, 0.4)}`, boxShadow: bare ? undefined : '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
      {title ? <div style={{fontFamily: FONT, fontSize: s * 0.7, fontWeight: 700, color: C.dim, padding: `${s * 0.3}px ${s * 0.8}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9), letterSpacing: 1.5, textTransform: 'uppercase'}}>{title}</div> : null}
      <div style={{padding: `${s * 0.45}px 0`}}>
        {lines.map((ln, i) => {
          const h = hl ? hl(i) : 0;
          return (
            <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', padding: `0 ${s * 0.8}px`, opacity: show ? show(i) : 1, borderLeft: `6px solid ${rgba(hc, h)}`, background: rgba(hc, 0.12 * h)}}>
              {nums ? <span style={{color: C.dim, fontWeight: 500}}>{String(i + 1).padStart(2, ' ')}  </span> : null}
              {paintPs(ln || ' ')}
            </div>
          );
        })}
      </div>
    </div>
  );
export const psLineY = (y: number, s: number, i: number, title = false) => y + 2 + (title ? s * 0.7 * 1.2 + s * 0.6 + 1 : 0) + s * 0.45 + i * s * 1.42;

// ================================================================ the array
export type ArrGeo = {x: number; y: number; cw: number; ch: number; gap: number};
export const cellL = (g: ArrGeo, i: number) => g.x + (i - 1) * (g.cw + g.gap);
export const cellC = (g: ArrGeo, i: number) => cellL(g, i) + g.cw / 2;
/** Cells X[1..n]. vals[i-1] is the value text; valO(i) shows it; grey(i) fades a cell to "can't be here"; lit(i) glows. */
export const ArrayRow: React.FC<{g: ArrGeo; n: number; vals?: (string | number)[]; valO?: (i: number) => number; grey?: (i: number) => number; lit?: (i: number) => number; litC?: string; idx?: boolean; s?: number; o?: number; cellO?: (i: number) => number}> =
  ({g, n, vals, valO = () => 1, grey = () => 0, lit = () => 0, litC = C.gold, idx = true, s, o = 1, cellO = () => 1}) => {
    const fs = s || Math.min(44, g.cw * 0.42);
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
        {Array.from({length: n}, (_, k) => {
          const i = k + 1, gr = grey(i), li = lit(i);
          const bg = `linear-gradient(180deg, ${rgba(C.blue, 0.22 * (1 - gr))}, ${rgba(C.blue, 0.1 * (1 - gr))})`;
          return (
            <div key={i} style={{position: 'absolute', left: cellL(g, i), top: g.y, width: g.cw, height: g.ch, opacity: cellO(i)}}>
              <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 12, background: gr > 0.98 ? rgba('#ffffff', 0.04) : bg, border: `2.5px solid ${li > 0 ? rgba(litC, 0.4 + 0.6 * li) : rgba(gr > 0.5 ? C.line : C.blue, 0.8)}`, boxShadow: li > 0 ? `0 0 ${26 * li}px ${rgba(litC, 0.6 * li)}` : undefined}} />
              {vals ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: fs, color: gr > 0.5 ? C.dim : C.text, opacity: valO(i)}}>{vals[k]}</div> : null}
              {idx ? <div style={{position: 'absolute', left: 0, width: g.cw, top: g.ch + 8, textAlign: 'center', fontFamily: MONO, fontSize: Math.min(24, g.cw * 0.22), color: C.dim}}>{i}</div> : null}
            </div>
          );
        })}
      </div>
    );
  };

// ================================================================ the corral
/** L and U as fence posts with a rope between them. L, U are (fractional) cell positions: the L post stands at the left
    edge of cell L, the U post at the right edge of cell U. liftL/liftU raise a post (replanting). slack 0..1 drops the rope. */
export const Corral: React.FC<{g: ArrGeo; L: number; U: number; liftL?: number; liftU?: number; slack?: number; tag?: string; tagO?: number; o?: number; pulse?: number; labels?: boolean}> =
  ({g, L, U, liftL = 0, liftU = 0, slack = 0, tag, tagO = 1, o = 1, pulse = 0, labels = true}) => {
    // once L passes U the two posts stand at the same boundary: nudge them apart so the crossing shows (L right of U)
    const cross = clamp01(L - U);
    const xL = cellL(g, L) - g.gap / 2 + 20 * cross, xU = cellL(g, U) + g.cw + g.gap / 2 - 20 * cross;
    const top = g.y - 64, base = g.y + g.ch + 56, ph = base - top;
    const ropeTop = top + 18, ropeLow = g.y + g.ch + 42;
    const floor = base + 6;
    const yLt = ropeTop - liftL, yUt = ropeTop - liftU;
    const sag = 18 + slack * 0;
    const mid = (xL + xU) / 2;
    // slack: both ropes droop to the floor and the corral empties
    const top1 = lerp(Math.max(yLt, yUt) + sag, floor, slack), low1 = lerp(ropeLow - Math.min(liftL, liftU) + 6, floor + 10, slack);
    const ropeC = pulse > 0 ? rgba(ASSERT, 0.6 + 0.4 * pulse) : ROPE;
    const post = (x: number, lift: number, lab: string) => (
      <g transform={`translate(${x}, ${-lift})`}>
        <rect x={-12} y={top} width={24} height={ph} rx={5} fill={WOOD} stroke={WOOD2} strokeWidth={3} />
        <rect x={-15} y={top - 8} width={30} height={14} rx={4} fill={WOOD2} />
        <line x1={-6} y1={top + 26} x2={-6} y2={base - 10} stroke={rgba('#000000', 0.18)} strokeWidth={3} />
        {labels ? <text x={0} y={base + 44 + lift} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={38} fill={C.gold}>{lab}</text> : null}
      </g>
    );
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {/* ropes */}
          <path d={`M${xL},${yLt} Q${mid},${top1 + (slack ? 0 : sag)} ${xU},${yUt}`} fill="none" stroke={ropeC} strokeWidth={6 + 3 * pulse} strokeLinecap="round" opacity={1 - 0.5 * slack} />
          <path d={`M${xL},${ropeLow - liftL} Q${mid},${low1 + (slack ? 0 : 10)} ${xU},${ropeLow - liftU}`} fill="none" stroke={ropeC} strokeWidth={6 + 3 * pulse} strokeLinecap="round" opacity={1 - 0.5 * slack} />
          {post(xL, liftL, 'L')}
          {post(xU, liftU, 'U')}
        </svg>
        {tag ? (
          <div style={{position: 'absolute', left: mid - 230, width: 460, top: top - 70, textAlign: 'center', opacity: tagO}}>
            <span style={{fontFamily: FONT, fontWeight: 700, fontSize: 26, color: pulse > 0 ? C.bg : C.text, background: pulse > 0 ? rgba(ASSERT, 0.5 + 0.5 * pulse) : rgba(C.panel2, 0.95), border: `2px solid ${ASSERT}`, borderRadius: 10, padding: '4px 14px', whiteSpace: 'nowrap'}}>{tag}</span>
          </div>
        ) : null}
      </div>
    );
  };
/** Replanting a post: a lift that rises and falls while it moves. */
export const hop = (p: number, h = 70) => Math.sin(Math.PI * clamp01(p)) * h;

// ================================================================ the fanfold printout
const PAPER = '#f3f0e4', GREENBAR = '#dbeedd', INK = '#1d2433';
export const prLineH = (s: number) => Math.round(s * 1.34);
/** The fanfold printout: tractor holes, green bars every three lines, line numbers. clip (px) shows only the top part.
    ticks(i) draws a pencil tick beside line i (0-based) with progress 0..1; hl(i) tints a line. */
export const Printout: React.FC<{x: number; y: number; w: number; lines?: string[]; s?: number; clip?: number; ticks?: (i: number) => number; hl?: (i: number) => number; hc?: string; o?: number; first?: number; dimLine?: (i: number) => number}> =
  ({x, y, w, lines = ANNOTATED, s = 22, clip, ticks = () => 0, hl = () => 0, hc = '#ffcf5c', o = 1, first = 1, dimLine = () => 1}) => {
    const lh = prLineH(s), pad = 22, hole = 44;
    const H = lines.length * lh + 2 * pad;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: clip ?? H, overflow: 'hidden', opacity: o, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: w, height: H, background: PAPER}}>
          {lines.map((_, i) => Math.floor(i / 3) % 2 === 0 ? <div key={'g' + i} style={{position: 'absolute', left: hole, right: hole, top: pad + i * lh, height: lh, background: GREENBAR}} /> : null)}
          {Array.from({length: Math.ceil(H / 40)}, (_, k) => (
            <React.Fragment key={'h' + k}>
              <div style={{position: 'absolute', left: 14, top: 12 + k * 40, width: 16, height: 16, borderRadius: 8, background: '#0a0f1f', opacity: 0.85}} />
              <div style={{position: 'absolute', right: 14, top: 12 + k * 40, width: 16, height: 16, borderRadius: 8, background: '#0a0f1f', opacity: 0.85}} />
            </React.Fragment>
          ))}
          <div style={{position: 'absolute', left: hole - 2, top: 0, bottom: 0, borderLeft: '2px dashed rgba(0,0,0,0.18)'}} />
          <div style={{position: 'absolute', right: hole - 2, top: 0, bottom: 0, borderLeft: '2px dashed rgba(0,0,0,0.18)'}} />
          {lines.map((ln, i) => {
            const h = hl(i);
            return (
              <div key={i} style={{position: 'absolute', left: hole + 8, right: hole + 8, top: pad + i * lh, height: lh, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: INK, background: h > 0 ? rgba(hc, 0.45 * h) : undefined, borderRadius: 4, opacity: dimLine(i)}}>
                <span style={{color: '#7a7f8c', width: s * 2.2, display: 'inline-block', textAlign: 'right', marginRight: s * 0.8}}>{i + first}.</span>
                {paintPs(ln, true)}
              </div>
            );
          })}
          {lines.map((_, i) => {
            const t = ticks(i);
            if (t <= 0) return null;
            const yy = pad + i * lh + lh * 0.55, xx = w - hole - 46;
            const len = 46;
            return (
              <svg key={'t' + i} width={60} height={40} style={{position: 'absolute', left: xx, top: yy - 22, overflow: 'visible'}}>
                <path d="M4,20 L16,32 L44,4" fill="none" stroke="#3a3a46" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${len * 1.3} ${len * 1.3}`} strokeDashoffset={len * 1.3 * (1 - t)} />
              </svg>
            );
          })}
        </div>
      </div>
    );
  };
export const prLineMid = (y: number, s: number, i: number) => y + 22 + i * prLineH(s) + prLineH(s) / 2;

// ================================================================ trace table
export const TraceTable: React.FC<{x: number; y: number; rows: (string | number)[][]; show: (i: number) => number; head?: string[]; s?: number; cw?: number; lit?: number}> =
  ({x, y, rows, show, head = ['L', 'U', 'M', 'X[M]'], s = 32, cw = 104, lit = -1}) => (
    <div style={{position: 'absolute', left: x, top: y}}>
      <div style={{display: 'flex', fontFamily: MONO, fontWeight: 700, fontSize: s * 0.8, color: C.dim, borderBottom: `2px solid ${C.line}`, paddingBottom: 6}}>
        {head.map(h => <div key={h} style={{width: cw, textAlign: 'center'}}>{h}</div>)}
      </div>
      {rows.map((r, i) => (
        <div key={i} style={{display: 'flex', fontFamily: MONO, fontWeight: 700, fontSize: s, color: C.text, opacity: show(i), height: s * 1.5, alignItems: 'center', background: i === lit ? rgba(C.gold, 0.12) : undefined, borderRadius: 8}}>
          {r.map((c, k) => <div key={k} style={{width: cw, textAlign: 'center', color: k === 3 ? C.gold : C.text}}>{c}</div>)}
        </div>
      ))}
    </div>
  );

// ================================================================ effects and tags
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>;
};
export const Illus: React.FC<{x: number; y: number; t?: string; o?: number}> = ({x, y, t = 'for example', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);
/** A question card for pause beats (stays still during the countdown). */
export const Question: React.FC<{x: number; y: number; w: number; o?: number; children: React.ReactNode}> = ({x, y, w, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', padding: '18px 26px', borderRadius: 18, background: rgba(C.amber, 0.1), border: `2.5px solid ${rgba(C.amber, 0.75)}`, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, lineHeight: 1.3}}>{children}</div>
);
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; italic?: boolean; mono?: boolean; weight?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, o = 1, italic, mono, weight = 700, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: weight, fontStyle: italic ? 'italic' : undefined, color: c, whiteSpace: w ? undefined : 'pre', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);
export {interpolate, CL, T};
