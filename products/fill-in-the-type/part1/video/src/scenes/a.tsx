// Cold open and "The same code twice": S0001–S0103.
import React from 'react';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, paintRust} from '../rustkit';
import {Lab, Illus, Val, Fx} from '../motifs';
import {R, monoStack} from '../palette';
import {V, VineV, Leaf, Grapes, Draw, Press, PRESS, Basket, Glass, Tx, Trellis} from '../world';
import {FN_I32, FN_CHAR, ONE, ONE_OUT, LOOP, DUP_OUT, LARGEST} from '../code';
import {tile} from '@remotion/effects/tile';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// ------------------------------------------------------------------ S0001 The same function, twice
export const S0001: React.FC = () => {
  const S = useS();
  const s = 26, Y = 270, X1 = 208, X2 = 1124, GY = 936;
  const g = rustGeom(X1, Y, s);
  const body = [1, 3, 4, 5, 6, 7, 9];
  const leafYs = body.map(l => g.lineY(l));
  const p1 = S.on('ints') ? Math.min(1, S.ease('ints', 70)) : 0, p2 = S.on('chars') ? S.ease('chars', 70) : 0;
  const lp = (i: number) => S.on('line') ? S.sp('line', i * 5) : 0;
  const gp = S.on('types') ? S.ease('types', 34) : 0;
  const bun = (d: number): [number, number][] => [[d, 345], [-d, 500], [d, 660], [-d * 0.9, 790]];
  const twice = S.on('twice') ? S.ease('twice', 16) : 0;
  const tdim = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (<>
    <H at="two">The same function, twice</H>
    <Svg>
      {[[60, 900], [976, 1860]].map(([a, b], i) => <g key={i} opacity={S.ease('two', 16)}>
        <path d={`M${a},${GY} Q${(a + b) / 2},${GY - 18} ${b},${GY} L${b - 12},${GY + 44} L${a + 12},${GY + 44} Z`} fill={V.soil} /><path d={`M${a},${GY} Q${(a + b) / 2},${GY - 18} ${b},${GY}`} stroke={V.soilL} strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
      <VineV x={126} y0={GY} y1={Y + 8} p={p1} leafYs={leafYs} leafP={lp} bunches={bun(27)} grapeP={gp} kind="pale" />
      <VineV x={1042} y0={GY} y1={Y + 8} p={p2} leafYs={leafYs} leafP={lp} bunches={bun(27)} grapeP={gp} kind="dark" />
    </Svg>
    <RustCard x={X1} y={Y} s={s} w={668} at="two" code={FN_I32} dimLines={[{lines: tdim, at: 'types'}]}
      hl={[...body.map((l, i) => ({line: l, from: 0, to: 37, at: 'line', d: i * 5, out: 'types', color: C.green})), {line: 0, at: 'types', from: 11, to: 14}, {line: 0, at: 'types', d: 4, from: 23, to: 26}, {line: 0, at: 'types', d: 8, from: 33, to: 36}]} />
    <RustCard x={X2} y={Y} s={s} at="two" d={4} code={FN_CHAR} dimLines={[{lines: tdim, at: 'types'}]}
      hl={[...body.map((l, i) => ({line: l, from: 0, to: 37, at: 'line', d: i * 5, out: 'types', color: C.green})), {line: 0, at: 'types', from: 11, to: 15, color: C.violet}, {line: 0, at: 'types', d: 4, from: 24, to: 28, color: C.violet}, {line: 0, at: 'types', d: 8, from: 35, to: 39, color: C.violet}]} />
    <Lab x={X1} y={768} w={668} center s={32} c={C.text} o={p1}>the largest in a list of integers</Lab>
    <Lab x={X2} y={768} w={712} center s={32} c={C.text} o={p2}>the largest in a list of characters</Lab>
    <Lab x={X1} y={826} w={668} center s={44} c={V.pale} o={gp}><span style={{fontFamily: monoStack(MONO)}}>i32</span></Lab>
    <Lab x={X2} y={826} w={712} center s={44} c={V.darkL} o={gp}><span style={{fontFamily: monoStack(MONO)}}>char</span></Lab>
    {twice > 0 ? <div style={{position: 'absolute', left: X1 + 6, top: g.lineTop(1) - 6, width: 656, height: g.lh * 9 + 10, border: `3px solid ${rgba(C.gold, 0.85)}`, borderRadius: 12, opacity: twice}} /> : null}
    {twice > 0 ? <div style={{position: 'absolute', left: X2 + 6, top: g.lineTop(1) - 6, width: 700, height: g.lh * 9 + 10, border: `3px solid ${rgba(C.gold, 0.85)}`, borderRadius: 12, opacity: twice}} /> : null}
    {twice > 0 ? <div style={{position: 'absolute', right: 84, top: 146, fontFamily: FONT, fontWeight: 800, fontSize: 38, color: C.gold, opacity: twice, transform: `translateY(${(1 - twice) * -16}px)`}}>one body, written twice</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const p = S.lin('title', 58);
  const q = (a: number, b: number) => interpolate(p, [a, b], [0, 1], CL);
  const tp = S.ease('title', 24, 4);
  const sub = 'Generic functions, structs, enums and methods, and what they cost';
  const n = Math.floor(sub.length * S.lin('sub', 50));
  // the stem of the F: the tendril comes in low, passes in front, goes round the back and curls on the near side
  const A = 'M-40,800 C60,760 96,860 170,810 C236,764 214,660 262,650 C292,642 330,640 356,616';
  const B = 'M356,616 C372,592 340,566 300,560 C282,557 268,548 268,534';
  const D = 'M268,534 C268,506 318,512 352,500 C392,486 396,438 360,430 C334,426 326,458 346,464 C358,467 366,456 360,448';
  return (<>
    <Svg>
      <Draw d={B} p={q(0.52, 0.64)} c={V.leafD} w={13} />
    </Svg>
    <div style={{position: 'absolute', left: 260, top: 400, fontFamily: FONT, fontSize: 210, fontWeight: 800, color: C.text, lineHeight: 1, opacity: tp, transform: `translateY(${(1 - tp) * 24}px)`, whiteSpace: 'nowrap'}}>Fill In the <span style={{color: C.teal}}>Type</span></div>
    <Svg>
      <Draw d={A} p={q(0, 0.52)} c={V.leafD} w={17} /><Draw d={A} p={q(0, 0.52)} c={V.leaf} w={11} />
      <Draw d={D} p={q(0.64, 1)} c={V.leafD} w={14} /><Draw d={D} p={q(0.64, 1)} c={V.leafL} w={9} />
      <Leaf x={96} y={806} s={0.85 * q(0.16, 0.4)} rot={-28} c={V.leaf} />
      <Leaf x={196} y={778} s={0.7 * q(0.3, 0.5)} rot={160} c={V.leafL} />
      <Leaf x={222} y={706} s={0.62 * q(0.4, 0.6)} rot={-70} c={V.leafD} />
    </Svg>
    <div style={{position: 'absolute', left: 420, top: 660, fontFamily: FONT, fontSize: 44, fontWeight: 600, color: C.dim, whiteSpace: 'nowrap'}}>{S.on('sub') ? sub.slice(0, n) : ''}</div>
  </>);
};

// ------------------------------------------------------------------ S0101 The largest number: the refractometer
export const S0101: React.FC = () => {
  const S = useS();
  const X = 80, Y = 236, s = 26;
  const CX = 1370, CY = 626, RR = 296;
  const ys = (v: number) => CY + RR * 0.78 - (v / 100) * RR * 1.56;
  const vals: [number, string, boolean][] = [[34, 'first', true], [50, 'greater', true], [25, 'alone', false], [100, 'hundred', true], [65, 'last', false]];
  let line = 0, cur = -1, best = -1;
  vals.forEach(([v, k, up], i) => { if (S.on(k)) { cur = i; if (up) { line = lerp(line, v, S.ease(k, 26, i ? 14 : 4)); if (S.f > S.at(k, 16)) best = i; } } });
  const on = S.on('first');
  const cur2 = cur >= 0 ? vals[cur] : null;
  const rd = cur2 ? S.ease(cur2[1], 12, 4) : 0;
  const ly = ys(line);
  const body = S.ease('code', 18, 4);
  return (<>
    <H at="code">The largest number</H>
    <RustCard x={X} y={Y} s={s} at="code" code={ONE}
      hl={[{line: 3, from: 0, to: 48, at: 'first', out: 'go', color: C.blue}, {line: 5, from: 0, to: 48, at: 'go', out: 'greater'}, {line: 6, from: 0, to: 48, at: 'greater', out: 'end', color: C.gold}, {line: 7, from: 0, to: 48, at: 'greater', d: 10, out: 'alone', color: C.blue}, {line: 7, from: 0, to: 48, at: 'hundred', d: 10, out: 'last', color: C.blue}, {line: 11, from: 0, to: 48, at: 'end', color: C.green}]} />
    <TerminalCard x={X} y={836} s={25} at="end" cmd="cargo run -q" lines={[ONE_OUT]} w={720} />
    <Svg>
      <g opacity={body} transform={`translate(${(1 - body) * 60},0)`}>
        {/* eyepiece */}
        <circle cx={CX} cy={CY} r={RR + 42} fill="#23272f" stroke="#0c0e12" strokeWidth={6} /><circle cx={CX} cy={CY} r={RR + 22} fill="#343a45" /><circle cx={CX} cy={CY} r={RR + 8} fill="#0f1115" />
        <path d={`M${CX - RR - 20},${CY - 130} A${RR + 30},${RR + 30} 0 0 1 ${CX - 80},${CY - RR - 18}`} fill="none" stroke="#6b7484" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
        <clipPath id="lens"><circle cx={CX} cy={CY} r={RR} /></clipPath>
        <g clipPath="url(#lens)">
          <rect x={CX - RR} y={CY - RR} width={RR * 2} height={RR * 2} fill="#e9eef2" />
          <rect x={CX - RR} y={CY - RR} width={RR * 2} height={Math.max(0, (on ? ly : ys(0)) - (CY - RR))} fill="#3f78c9" />
          <rect x={CX - RR} y={CY - RR} width={RR * 2} height={Math.max(0, (on ? ly : ys(0)) - (CY - RR))} fill="#20498a" opacity={0.35} />
          <rect x={CX - RR} y={(on ? ly : ys(0)) - 3} width={RR * 2} height={6} fill="#0f2e5c" />
          {Array.from({length: 21}, (_, i) => i * 5).map(v => {
            const dark = ys(v) > (on ? ly : ys(0)) - 12, c = dark ? '#1b2533' : '#eaf2ff', big = v % 20 === 0;
            return <g key={v}><line x1={CX - (big ? 46 : v % 10 === 0 ? 32 : 20)} y1={ys(v)} x2={CX} y2={ys(v)} stroke={c} strokeWidth={big ? 4 : 2.5} />{big ? <Tx x={CX + 18} y={ys(v)} a="start" s={28} c={c} mono>{v}</Tx> : null}</g>;
          })}
          <line x1={CX} y1={ys(100)} x2={CX} y2={ys(0)} stroke="#8fa0b5" strokeWidth={2.5} />
          {cur2 && rd > 0 ? <g opacity={rd}><line x1={CX - RR} y1={ys(cur2[0])} x2={CX + RR} y2={ys(cur2[0])} stroke={C.gold} strokeWidth={5} strokeDasharray="16 10" /></g> : null}
          <ellipse cx={CX - 110} cy={CY - 170} rx={120} ry={60} fill="#fff" opacity={0.09} transform={`rotate(-30 ${CX - 110} ${CY - 170})`} />
        </g>
      </g>
      {/* the shadow line's tag: largest */}
      {on ? <g opacity={S.ease('first', 12, 6)}>
        <path d={`M${CX + RR + 46},${ly} l22,-15 v30 Z`} fill={C.blue} /><rect x={CX + RR + 66} y={ly - 27} width={138} height={54} rx={10} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={3} /><Tx x={CX + RR + 135} y={ly} s={28} c={C.blue} mono>largest</Tx>
      </g> : null}
    </Svg>
    {/* the five numbers; the current one goes under the lens */}
    {vals.map(([v, k, up], i) => {
      const a = S.ease('code', 14, 12 + i * 3), act = S.on(k) ? S.ease(k, 12) : 0, done = cur > i ? 1 : 0;
      const isBest = best === i;
      return <div key={i} style={{position: 'absolute', left: 1112 + i * 108, top: 206 + (cur === i ? act * 10 : 0), width: 96, textAlign: 'center', opacity: a * (done && !isBest ? 0.4 : 1)}}>
        <Val t={v} s={32} color={isBest ? C.blue : C.gold} style={{background: cur === i ? rgba(C.gold, 0.3) : undefined}} /></div>;
    })}
    {cur2 ? <div style={{position: 'absolute', left: CX - RR - 196, top: ys(cur2[0]) - 28, opacity: rd, width: 136, textAlign: 'right'}}><Val t={cur2[0]} s={34} /></div> : null}
    <Lab x={CX - 340} y={992} w={680} center s={22} o={body}>a refractometer: growers read ripeness off the shadow line</Lab>
  </>);
};

// ------------------------------------------------------------------ S0102 A second list: tile
const LIST1 = '[34, 50, 25, 100, 65]', LIST2 = '[102, 34, 6000, 89, 54, 2, 43, 8]';
const RW = 1760, RH = 440;
/** One loop card filling a cell of cw×ch, on an opaque ground so tile() repeats the whole cell. */
const LoopCell: React.FC<{cw: number; ch: number; x: number; y: number}> = ({cw, ch, x, y}) => {
  const k = cw / 880, L = LOOP.split('\n');
  return (
    <div style={{position: 'absolute', left: x, top: y, width: cw, height: ch, background: '#14161b', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 440, transform: `scale(${k})`, transformOrigin: '0 0'}}>
        <div style={{position: 'absolute', left: 24, top: 24, width: 832, height: 392, borderRadius: 20, background: R.code, border: `2px solid ${rgba(C.violet, 0.5)}`, borderTop: `7px solid ${C.violet}`, boxSizing: 'border-box'}} />
        {L.map((l, i) => <div key={i} style={{position: 'absolute', left: 62, top: 52 + i * 48, fontFamily: monoStack(MONO), fontSize: 33, lineHeight: '48px', whiteSpace: 'pre', color: R.ident}}>{paintRust(l)}</div>)}
      </div>
    </div>
  );
};
export const S0102: React.FC = () => {
  const S = useS();
  const X = 80, Y = 274;
  const copy = S.on('copy') ? S.ease('copy', 24) : 0;
  const zoom = S.on('tedious') ? S.ease('tedious', 44, 4) : 0;
  const cw = Math.round(lerp(440, 220, zoom)) * 2, ch = cw / 2;
  const show = lerp(880, RW, copy);
  // tile() mirrors every other cell, so each parity of column and row gets its own source cell and shows only its own cells
  const parts: [number, number][] = copy > 0 ? (zoom > 0 ? [[0, 0], [1, 0], [0, 1], [1, 1]] : [[0, 0], [1, 0]]) : [];
  const path = (c: number, r: number) => { let d = ''; for (let i = c; i * cw < RW; i += 2) for (let j = r; j * ch < RH; j += 2) d += `M${i * cw},${j * ch}h${cw}v${ch}h${-cw}Z`; return d; };
  const cells = Array.from({length: 8}, (_, i) => [i % 4, Math.floor(i / 4)]);
  const order = [0, 1, 2, 3, 4, 5, 6];
  const mark = (i: number) => i === 0 ? (S.on('edit') ? S.ease('edit', 14, 10) : 0) : (S.on('every') ? S.ease('every', 9, (i - 1) * 11) : 0);
  let pen: [number, number] | null = null;
  const at = (i: number): [number, number] => [X + cells[i][0] * 440 + 232, Y + cells[i][1] * 220 + 112];
  if (S.on('edit') && S.f < S.at('every', 84)) {
    const t = S.f < S.at('every') ? 0 : Math.min(6, (S.f - S.at('every')) / 11 + 0.4), a = Math.floor(t), b = Math.min(6, a + 1), u = t - a;
    const [ax, ay] = at(a), [bx, by] = at(b); pen = [lerp(ax, bx, u), lerp(ay, by, u) - 26 * Math.sin(Math.PI * u)];
  }
  const miss = S.on('miss') ? S.ease('miss', 14, 4) : 0;
  return (<>
    <H at="two">A second list</H>
    <div style={{position: 'absolute', left: X, top: 214, width: 880, textAlign: 'center', opacity: S.ease('two', 14) * (1 - zoom)}}><Val t={LIST1} s={26} /></div>
    <div style={{position: 'absolute', left: X + 880, top: 214, width: 880, textAlign: 'center', opacity: S.ease('two', 14, 10) * (1 - zoom)}}><Val t={LIST2} s={26} /></div>
    <div style={{position: 'absolute', left: X, top: Y, width: show, height: RH, overflow: 'hidden', borderRadius: 18, opacity: S.ease('two', 14)}}>
      {copy > 0 ? parts.map(([c, r]) => (
        <div key={`${c}${r}`} style={{position: 'absolute', left: 0, top: 0, width: RW, height: RH, clipPath: `path("${path(c, r)}")`}}>
          <Fx w={RW} h={RH} effects={[tile({horizontal: true, vertical: true})]}><LoopCell cw={cw} ch={ch} x={c * cw} y={r * ch} /></Fx>
        </div>
      )) : <LoopCell cw={880} ch={440} x={0} y={0} />}
    </div>
    <Svg>
      {order.map(i => { const p = mark(i); if (!p) return null; const [cx, cy] = cells[i]; const x0 = X + cx * 440 + 66, y0 = Y + cy * 220 + 97;
        return <g key={i}><rect x={x0} y={y0} width={220 * p} height={27} rx={5} fill={rgba(C.gold, 0.24)} stroke={C.gold} strokeWidth={2.5} /></g>; })}
      {miss > 0 ? <g opacity={miss}><rect x={X + 3 * 440 + 14} y={Y + 220 + 14} width={412} height={192} rx={14} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="14 9" /></g> : null}
      {pen ? <g transform={`translate(${pen[0] + 60},${pen[1] + 2}) rotate(28)`} opacity={S.ease('edit', 10)}>
        <path d="M0,0 L14,-34 L14,-150 L-14,-150 L-14,-34 Z" fill={C.gold} stroke="#7a5a1d" strokeWidth={3} /><path d="M0,0 L7,-17 L-7,-17 Z" fill="#2b261d" /><path d="M14,-34 L-14,-34 L0,0 Z" fill="#ecd3a4" opacity={0.85} /><path d="M0,0 L6,-14 L-6,-14 Z" fill="#2b261d" /><rect x={-14} y={-166} width={28} height={18} fill="#c9ccd3" /><rect x={-14} y={-182} width={28} height={18} rx={6} fill={V.rose} /></g> : null}
    </Svg>
    <TerminalCard x={X} y={762} s={26} at="works" cmd="cargo run -q" lines={DUP_OUT} w={720} />
    <div style={{position: 'absolute', left: 900, top: 790, opacity: S.on('tedious') ? S.ease('tedious', 14, 22) : 0}}>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text}}>the same loop, eight times</div></div>
    <Illus x={904} y={852} o={S.on('tedious') ? S.ease('tedious', 14, 22) : 0} />
    <Lab x={900} y={910} s={32} c={C.red} o={miss}>one copy still has the old logic</Lab>
  </>);
};

// ------------------------------------------------------------------ S0103 Pull out a function: the basket press
export const S0103: React.FC = () => {
  const S = useS();
  const X = 80, Y = 222, s = 26, CX = 1270, BASE = 958, PB = BASE - 98, P = PRESS(CX, PB);
  const find = S.on('find') ? S.ease('find', 16) : 0, mv = S.on('move') ? S.ease('move', 34) : 0;
  const loops = mv < 1;
  const join = interpolate(mv, [0, 0.45], [0, 1], CL), fall = interpolate(mv, [0.45, 1], [0, 1], CL);
  const tip = (k: string) => { const a = S.on(k) ? S.ease(k, 18) : 0, b = S.on(k) ? S.ease(k, 18, 24) : 0; return {arr: a, tilt: b, spill: S.on(k) ? S.lin(k, 22, 28) : 0, press: S.on(k) ? interpolate(S.f, [S.at(k, 48), S.at(k, 64), S.at(k, 78), S.at(k, 90)], [0, 1, 1, 0], CL) : 0, drop: S.on(k) ? S.lin(k, 12, 62) : 0, got: S.on(k) ? S.ease(k, 12, 72) : 0}; };
  const A = tip('call'), B = tip('slice');
  const plate = Math.max(A.press, B.press);
  const steps: [string, string, string][] = [['1', 'Find the duplicated code', 'find'], ['2', 'Move it into a function body', 'move'], ['3', 'Replace each copy with a call', 'call']];
  const bask = (t: typeof A, side: -1 | 1, kind: 'pale' | 'dark', list: string) => t.arr <= 0 || t.spill >= 1 && t.got >= 1 ? null : (
    <g opacity={t.arr * (1 - t.got)}>
      <Basket x={CX + side * lerp(430, 250, t.arr)} y={lerp(270, 330, t.arr) - 30 * t.tilt} rot={side * -1 * 78 * t.tilt} kind={kind} s={0.95} full={1 - t.spill} />
      {t.spill > 0 && t.spill < 1 ? Array.from({length: 14}, (_, i) => { const q = interpolate(t.spill, [i / 22, i / 22 + 0.36], [0, 1], CL); if (q <= 0 || q >= 1) return null; const x = lerp(CX + side * 196, CX + side * (132 - (i % 4) * 16), q), y = 340 + 180 * q * q + (i % 3) * 8; const c = kind === 'pale' ? [V.paleD, V.pale] : [V.darkD, V.dark]; return <g key={i}><circle cx={x} cy={y} r={14} fill={c[0]} /><circle cx={x - 1} cy={y - 1} r={12} fill={c[1]} /></g>; }) : null}
      <g opacity={1 - t.tilt}><Tx x={CX + side * (side < 0 ? 330 : 372)} y={452} s={21} c={C.gold} mono>{list}</Tx></g>
    </g>
  );
  // the first glass moves along so the second can stand under the spout
  const gx = (i: number) => i ? P.spoutX + 12 : P.spoutX + 12 + 150 * B.arr;
  const sign = S.on('blank') ? 1 + 0.12 * Math.sin(Math.PI * S.lin('blank', 24)) : 1;
  const sg = S.on('sig') ? S.ease('sig', 14) : 0;
  return (<>
    <H at="cure">Pull out a function</H>
    <RustCard x={X} y={Y} s={s} at="move" d={18} code={LARGEST} hl={[{line: 0, at: 'sig', from: 11, to: 23, out: 'call'}, {line: 0, at: 'sig', d: 10, from: 25, to: 32, out: 'call', color: C.blue}, {line: 0, at: 'slice', from: 11, to: 23}]} />
    {steps.map(([n, t, k], i) => {
      const a = S.ease('cure', 14, 14 + i * 6), on = S.on(k) ? S.ease(k, 12) : 0;
      return <div key={n} style={{position: 'absolute', left: X, top: 738 + i * 76, display: 'flex', alignItems: 'center', gap: 20, opacity: a * (0.5 + 0.5 * on)}}>
        <div style={{width: 54, height: 54, borderRadius: 27, background: rgba(C.gold, 0.12 + 0.88 * on), border: `3px solid ${C.gold}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: on > 0.5 ? C.bg : C.gold}}>{n}</div>
        <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{t}</div></div>;
    })}
    <Svg>
      <path d={`M760,${BASE + 6} H1860`} stroke={V.ironD} strokeWidth={8} strokeLinecap="round" opacity={S.ease('cure', 16)} />
      <g opacity={S.ease('cure', 18, 4)}><rect x={CX - 236} y={PB + 18} width={472} height={BASE - PB - 18} rx={6} fill="#4a505c" stroke="#2d323b" strokeWidth={4} /><path d={`M${CX - 236},${PB + 44} H${CX + 236} M${CX - 80},${PB + 20} V${PB + 44} M${CX + 90},${PB + 20} V${PB + 44} M${CX - 150},${PB + 44} V${BASE} M${CX + 10},${PB + 44} V${BASE} M${CX + 160},${PB + 44} V${BASE}`} stroke="#2d323b" strokeWidth={3} /><Press cx={CX} base={PB - 12} plate={plate} name={fall >= 0.9 ? S.ease('move', 12, 32) : 0} /></g>
      {[A, B].map((t, i) => t.arr > 0 ? <Glass key={i} id={`g103${i}`} x={gx(i)} y={BASE} s={0.78} level={t.got * 0.66} c={i ? V.dark : '#cbd060'} /> : null)}
      {[A, B].map((t, i) => t.drop > 0 && t.drop < 1 ? <path key={i} d={`M${P.spoutX + 8},${P.spoutY - 16} v${50 * t.drop}`} fill="none" stroke={i ? V.darkL : '#cbd060'} strokeWidth={11} strokeLinecap="round" /> : null)}
      {bask(A, -1, 'pale', LIST1)}{bask(B, 1, 'dark', LIST2)}
    </Svg>
    {/* the two duplicated loops, sliding together and into the press */}
    {loops && S.on('find') ? [0, 1].map(i => {
      const x0 = i ? 1370 : 800, x = lerp(x0, 1290 - 250, join), y = lerp(250, 238, join) + fall * 270, sc = lerp(1, 0.32, fall);
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: 500, height: 230, opacity: find * (1 - interpolate(fall, [0.7, 1], [0, 1], CL)), transform: `scale(${sc})`, transformOrigin: '50% 20%'}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: R.code, border: `3px solid ${C.gold}`}} />
        {LOOP.split('\n').map((l, k) => <div key={k} style={{position: 'absolute', left: 22, top: 12 + k * 29, fontFamily: monoStack(MONO), fontSize: 20, lineHeight: '29px', whiteSpace: 'pre', color: R.ident}}>{paintRust(l)}</div>)}
      </div>;
    }) : null}
    {S.on('sig') ? <div style={{position: 'absolute', left: CX - 78, top: 218, width: 156, opacity: sg, transform: `scale(${sign})`, textAlign: 'center'}}><div style={{fontFamily: monoStack(MONO), fontSize: 36, fontWeight: 700, color: C.teal, background: '#132422', border: `3px solid ${C.teal}`, borderRadius: 12, padding: '6px 0'}}>&amp;[i32]</div></div> : null}
    {[A, B].map((t, i) => t.got > 0 ? <div key={i} style={{position: 'absolute', left: gx(i) - 80, top: BASE + 10, width: 160, textAlign: 'center', opacity: t.got}}><Val t={i ? '6000' : '100'} s={30} /></div> : null)}
  </>);
};
void Grapes; void Trellis;
