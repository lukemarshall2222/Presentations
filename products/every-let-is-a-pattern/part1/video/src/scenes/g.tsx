// "Refutable or irrefutable": let...else, and a let else that can't fail. The cursor is the point the program has reached.
import React from 'react';
import {C, FONT, H, useS, rgba} from '../kit';
import {TerminalCard, CompilerMessage, msgGeom, paintRust} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {Tile} from '../template';
import {lerp, cl01, smooth, mono, CodeCard, L, CL} from '../world';
import {LET_ELSE, LET_ELSE_NONE, LET_ELSE_OUT, LET_ELSE_NONE_OUT, E0308_DIVERGE, LET_ELSE_IRR, W_LET_ELSE, MATCH_ONE_ARM} from '../code';

/** The program's cursor: a bright wedge in the margin, pointing at the line it has reached. */
const Cursor: React.FC<{x: number; y: number; o?: number; s?: number}> = ({x, y, o = 1, s = 1}) => o <= 0 ? null : (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <defs><filter id="cglow" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="5" /></filter></defs>
    <path d={`M${x - 16 * s},${y - 14 * s} L${x + 10 * s},${y} L${x - 16 * s},${y + 14 * s} Z`} fill={C.gold} filter="url(#cglow)" opacity={0.8} />
    <path d={`M${x - 16 * s},${y - 14 * s} L${x + 10 * s},${y} L${x - 16 * s},${y + 14 * s} Z`} fill="#ffe3a8" stroke={C.gold} strokeWidth={2} strokeLinejoin="round" />
  </svg>
);
/** Moves between rows: from row a to row b over [f0, f0 + dur], with an arc out to the left when it skips lines. */
const hop = (f: number, f0: number, dur: number, a: number, b: number) => { const u = smooth((f - f0) / dur); return {r: lerp(a, b, u), arc: Math.abs(b - a) > 1.2 ? Math.sin(Math.PI * u) : 0}; };

// ------------------------------------------------------------------ S0304 let...else
export const S0304: React.FC = () => {
  const S = useS();
  const X = 130, Y = 226, s = 42, lh = s * 1.5, cwd = s * 0.6, CW = 1030;
  const A = L(LET_ELSE_NONE);             // let / println nothing / return / }; / println x
  const ins = S.ease('not', 14);          // the None run's println comes in
  const sem = S.at('semi');
  const lift = S.f < sem ? S.ease('forget', 14) : 1 - S.ease('semi', 14);   // return lifted out, then put back
  const rowOf = (id: number) => id === 0 ? 0 : id === 1 ? 1 : id === 2 ? 1 + ins : id === 3 ? 2 + ins - lift : 3 + ins - lift;
  const red = S.f < sem ? S.ease('forget', 12, 56) : 1 - S.ease('semi', 12);
  const lines: CL[] = [
    {t: A[0]},
    {t: A[1], o: ins, dx: (1 - ins) * -30},
    {t: A[2], dy: rowOf(2) - 2, dx: 60 * lift, o: 1 - lift},
    {t: A[3], dy: rowOf(3) - 3},
    {t: A[4], dy: rowOf(4) - 4, red},
  ];
  const rows = 4 + ins - lift;
  const rowY = (r: number) => Y + 22 + (r + 0.5) * lh;
  // the parts, named one at a time
  const parts = [{n: 'let', c0: 0, c1: 3}, {n: 'the pattern', c0: 4, c1: 11}, {n: 'equals', c0: 12, c1: 13}, {n: 'the value', c0: 14, c1: 31}, {n: 'else', c0: 32, c1: 36}, {n: 'and a block', c0: 37, c1: 38}];
  const w0 = S.at('write', 2), STEP = 22;
  const cur = Math.floor((S.f - w0) / STEP);
  const partO = S.on('write', 2) && S.f < S.at('match') ? 1 - S.lin('match', 8, -8) : 0;
  // the cursor's line, by frame
  const c = S.at('carry'), n0 = S.at('not'), r0 = S.at('runs'), lv = S.at('leave'), fg = S.at('forget');
  let cr = 0, arc = 0, cx = X - 30, co = S.ease('gives', 10);
  if (S.f >= c && S.f < n0) { const h = hop(S.f, c, 18, 0, 3); cr = h.r; arc = h.arc; }
  else if (S.f >= n0 && S.f < r0) { cr = lerp(3 + ins, 0, smooth((S.f - n0) / 12)); }
  else if (S.f >= r0 && S.f < fg) {
    cr = S.f < lv ? hop(S.f, r0, 10, 0, 1).r : hop(S.f, lv, 10, 1, rowOf(2)).r;
    const out = smooth((S.f - lv - 18) / 20); cx = lerp(X - 30, X - 90, out); co = 1 - out;
  } else if (S.f >= fg && S.f < sem) {
    co = S.ease('forget', 10, 14);
    cr = S.f < fg + 30 ? hop(S.f, fg + 22, 8, 0, 1).r : S.f < fg + 42 ? hop(S.f, fg + 30, 8, 1, rowOf(3)).r : hop(S.f, fg + 42, 10, rowOf(3), rowOf(4)).r;
  } else if (S.f >= sem) { cr = rowOf(4); co = 1 - S.lin('semi', 10); }
  const xVal = S.on('match', 10) ? S.ease('match', 10, 10) * (1 - S.lin('not', 8)) : 0;
  const flip = S.ease('not', 12);
  const hollow = S.f >= S.at('nox') ? S.ease('nox', 10) * (1 - S.lin('semi', 10)) : 0;
  const fallX = S.on('fall') ? S.ease('fall', 12) * (1 - S.lin('forget', 10)) : 0;
  const semiPulse = S.on('semi', 14) ? Math.abs(Math.sin(Math.PI * 2 * cl01((S.f - sem - 14) / 36))) : 0;
  return (<>
    <H at="gives">let...else</H>
    <CodeCard x={X} y={Y} s={s} w={CW} lines={lines} rows={rows} o={S.ease('gives', 12)}>
      {/* the parts, in turn */}
      {partO > 0 && cur >= 0 && cur < parts.length ? (() => { const p = parts[cur]; const k = cl01((S.f - w0 - cur * STEP) / 6);
        return cur < 5 ? <div style={{position: 'absolute', left: 32 + p.c0 * cwd - 5, top: 22 + 2, width: (p.c1 - p.c0) * cwd + 10, height: lh - 4, borderRadius: 7, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.12), opacity: k * partO}} />
          : <div style={{position: 'absolute', left: 24, top: 22 + lh + 2, width: CW - 48, height: (rows - 2) * lh - 4, borderRadius: 9, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.08), opacity: k * partO}} />; })() : null}
      {S.on('not') ? <div style={{position: 'absolute', left: 32 + 31 * cwd, top: 22 + lh + 12}}><Illus x={0} y={0} t="for example" o={S.lin('not', 10, 6)} /></div> : null}
      {/* has to leave */}
      {S.on('leave') ? <div style={{position: 'absolute', left: 32 + 14 * cwd, top: 22 + rowOf(2) * lh + 8, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.teal, opacity: S.ease('leave', 12) * (1 - lift)}}>has to leave: <span style={{fontFamily: mono}}>return</span>, <span style={{fontFamily: mono}}>break</span>, or <span style={{fontFamily: mono}}>panic!</span></div> : null}
      {/* {x} with nothing in it */}
      {hollow > 0 ? <>
        <div style={{position: 'absolute', left: 32 + 14 * cwd - 3, top: 22 + rowOf(4) * lh + 4, width: 3 * cwd + 6, height: lh - 8, borderRadius: 7, border: `2.5px dashed ${C.red}`, background: C.bg, opacity: hollow}} />
        <div style={{position: 'absolute', left: 32 + 22 * cwd, top: 22 + rowOf(4) * lh + 10, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.red, opacity: hollow}}>no x to carry on with</div>
      </> : null}
      {semiPulse > 0 ? <div style={{position: 'absolute', left: 32 + 1 * cwd - 6, top: 22 + rowOf(3) * lh + 4, width: cwd + 12, height: lh - 8, borderRadius: 8, border: `3px solid ${C.gold}`, boxShadow: `0 0 ${18 * semiPulse}px ${rgba(C.gold, 0.9)}`, opacity: semiPulse}} /> : null}
    </CodeCard>
    {partO > 0 && cur >= 0 && cur < parts.length ? <Lab x={X + 32 + parts[Math.min(cur, 5)].c0 * cwd} y={Y + 44 + rows * lh + 14} s={28} c={C.gold} o={partO * cl01((S.f - w0 - cur * STEP) / 6)}>{parts[cur].n}</Lab> : null}
    {/* it can't fall through */}
    {fallX > 0 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: fallX}}>
      <path d={`M${X - 26},${rowY(rowOf(3)) - 8} V${rowY(rowOf(4)) - 6}`} stroke={C.red} strokeWidth={3} strokeDasharray="6 6" />
      <path d={`M${X - 34},${rowY(rowOf(4)) - 16} l8,10 l8,-10`} stroke={C.red} strokeWidth={3} fill="none" />
      <path d={`M${X - 40},${(rowY(rowOf(3)) + rowY(rowOf(4))) / 2 - 12} l24,24 M${X - 16},${(rowY(rowOf(3)) + rowY(rowOf(4))) / 2 - 12} l-24,24`} stroke={C.red} strokeWidth={4} strokeLinecap="round" />
    </svg> : null}
    <Cursor x={cx - arc * 40} y={rowY(cr)} o={co} />
    {/* the value, and what the pattern makes of it */}
    {S.on('match') ? <div style={{position: 'absolute', left: 1230, top: 230, display: 'flex', alignItems: 'center', gap: 16, opacity: S.ease('match', 12) * (1 - S.lin('forget', 10))}}>
      <span style={{fontFamily: mono, fontSize: 30, color: C.text}}>some_option_value</span>
    </div> : null}
    {S.on('match') && !S.on('forget', 10) ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('match', 12) * (1 - S.lin('forget', 10))}}>
      <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '1640px 252px', transform: `scaleY(${Math.abs(Math.cos(Math.PI * flip))})`}}>
        <Tile x={1640} y={252} v={flip < 0.5 ? 'Some(7)' : 'None'} s={0.8} />
      </div>
    </div> : null}
    {xVal > 0 ? <Lab x={1230} y={306} s={30} mono c={C.gold} o={xVal}>x = 7</Lab> : null}
    {S.on('not', 8) && !S.on('forget', 10) ? <Lab x={1230} y={306} s={28} c={C.red} o={S.ease('not', 10, 8) * (1 - S.lin('forget', 10))}>no match</Lab> : null}
    <TerminalCard x={1230} y={400} s={30} w={600} at="match" d={4} out="not" lines={[{t: LET_ELSE_OUT, at: 'carry', d: 20}]} />
    <TerminalCard x={1230} y={400} s={30} w={600} at="not" d={8} out="forget" lines={[{t: LET_ELSE_NONE_OUT, at: 'runs', d: 12}]} />
    {/* forget to leave */}
    <CompilerMessage text={E0308_DIVERGE} x={X} y={Y + 44 + 5 * lh + 30} s={24} at="msg" out="semi" />
    {S.on('msg') ? <Illus x={X} y={Y + 44 + 5 * lh + 30 + 92} t="for example · output trimmed" o={S.lin('msg', 10, 6) * (1 - S.lin('semi', 8))} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0305 a let else that can't fail
export const S0305: React.FC = () => {
  const S = useS();
  const X = 130, Y = 210, s = 40, lh = s * 1.5, cwd = s * 0.6;
  const A = L(LET_ELSE_IRR);
  const nv = S.at('never');
  const skip = hop(S.f, nv, 18, 0, 3);
  const shell = S.ease('never', 16, 12);
  const cr = S.f < nv ? 0 : skip.r;
  const lines: CL[] = A.map((t, i) => ({t, o: i === 0 ? 1 : 1 - 0.75 * shell}));
  const mg = msgGeom(X, 520, 24);
  // the one-arm match folds into a let
  const M = L(MATCH_ONE_ARM), MX = 1160, MY = 210, ms = 30, mcw = ms * 0.6, mlh = ms * 1.5;
  const fold = S.ease('fold', 26);
  const matchO = S.ease('match', 12);
  const mrow = (txt: string, x: number, o: number, key: string, r = 0) => o <= 0 ? null : <div key={key} style={{position: 'absolute', left: 32 + x * mcw, top: 22 + r * mlh, height: mlh, lineHeight: `${mlh}px`, fontFamily: mono, fontSize: ms, whiteSpace: 'pre', opacity: o}}>{paintRust(txt)}</div>;
  const patFrom = {x: 4, r: 1}, patTo = {x: 4, r: 0};
  return (<>
    <H at="opp">A let else that can't fail</H>
    <CodeCard x={X} y={Y} s={s} w={560} lines={lines} rows={4}>
      {S.on('always') ? <div style={{position: 'absolute', left: 32 + 4 * cwd - 5, top: 22 + 3, width: cwd + 10, height: lh - 6, borderRadius: 7, border: `2.5px solid ${C.gold}`, opacity: S.ease('always', 10, 4)}} /> : null}
      {/* the block it never enters: walls, and nothing inside */}
      {shell > 0 ? <div style={{position: 'absolute', left: 18, top: 22 + lh - 4, width: 560 - 36, height: 2 * lh + 8, borderRadius: 10, border: `2.5px dashed ${rgba(C.slate, 0.9)}`, opacity: shell}} /> : null}
    </CodeCard>
    {S.on('always') ? <Lab x={X + 560 + 20} y={Y + 32} s={28} c={C.gold} o={S.ease('always', 10, 8)}>always matches</Lab> : null}
    {S.on('never', 12) ? <Lab x={X + 560 + 20} y={Y + 22 + 1.5 * lh} s={28} c={C.slate} o={S.ease('never', 10, 24)}>never entered</Lab> : null}
    <Cursor x={X - 30 - skip.arc * 40} y={Y + 22 + (cr + 0.5) * lh} o={S.ease('opp', 10)} />
    <CompilerMessage text={W_LET_ELSE} x={X} y={520} s={24} at="warn" stagger={3} />
    {S.on('warn') ? <Illus x={X} y={520 + 44 + 9 * 36 + 12} t="output trimmed" o={S.lin('warn', 10, 20)} /> : null}
    {S.on('warn', 20) ? <div style={{position: 'absolute', left: mg.colX(18) - 4, top: mg.lineTop(4) - 2, width: 4 * mg.cw + 8, height: mg.lh + 4, borderRadius: 6, border: `2px solid ${C.gold}`, opacity: S.ease('warn', 10, 20)}} /> : null}
    {/* match: one arm that catches everything is a let written the long way */}
    {S.on('match') ? <div style={{position: 'absolute', left: MX, top: MY, width: lerp(690, 20 * mcw + 72, fold), height: 44 + lerp(3, 1, fold) * mlh, opacity: matchO, transform: `translateY(${(1 - S.ease('match', 16)) * 24}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      {mrow('match', 0, 1 - cl01(fold * 2), 'm')}
      {mrow('let', 0, cl01(fold * 2 - 1), 'l')}
      {mrow('(1, 2)', lerp(6, 13, fold), 1, 'v')}
      {mrow('{', 13, 1 - cl01(fold * 3), 'b')}
      {mrow('=', 11, cl01(fold * 2 - 1), 'e')}
      {mrow(';', 19, cl01(fold * 2 - 1), 's')}
      {mrow('(a, b)', lerp(patFrom.x, patTo.x, fold), 1, 'p', lerp(patFrom.r, patTo.r, fold))}
      {mrow(M[1].slice(10), 10, 1 - cl01(fold * 3), 'a', 1)}
      {mrow(M[2], 0, 1 - cl01(fold * 3), 'c', 2)}
    </div> : null}
    {S.on('comp') && !S.on('fold') ? <Lab x={MX} y={MY + 44 + 3 * mlh + 14} s={28} c={C.green} o={S.ease('comp', 10)}>compiles ✓</Lab> : null}
    {S.on('fold', 20) ? <Illus x={MX} y={MY + 44 + mlh + 14} t="for example" o={S.lin('fold', 10, 20)} /> : null}
    {S.on('fold', 26) ? <Lab x={MX + 206} y={MY + 44 + mlh + 12} s={28} c={C.dim} o={S.ease('fold', 10, 26)}>a let, written the long way</Lab> : null}
  </>);
};
