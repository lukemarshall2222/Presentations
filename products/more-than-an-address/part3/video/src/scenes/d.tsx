// "Shared, and it can change" and "Cycles".
import React from 'react';
import {wave} from '@remotion/effects/wave';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {saturation} from '@remotion/effects/saturation';
import {C, FONT, H, In, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {Lab, Illus, Fx, Badge, Question, useGapDim, useAfterGap} from '../motifs';
import {Slot, Block, Line, Plate, slotDot, blockDot, port, linePoint, P2, OWN} from '../memory';
import {Tank, Person, Net, Board, Tx, Pump, Dial, hatchAt, lerp, cl, smooth, keys, mono, WATER, WATER_L, WATER_D, BRASS, CONC, CONC_L, CONC_D, WOOD_D, WOOD, Pt} from '../world';
import {Wall} from './a';
import {SHARED_ADD, OUT_SHARED, CYCLE_ENUM, OUT_CYCLE4, CYCLE_LINK, OUT_CYCLE_AFTER, OUT_CYCLE, OUT_NOCYCLE, RUNAWAY, OVERFLOW} from '../code';

/** A number shown turning over (scaleY through zero) from a to b, starting at frame t0. */
const Flip: React.FC<{x: number; y: number; a: string; b: string; f: number; t0: number; s?: number; c?: string}> = ({x, y, a, b, f, t0, s = 64, c = C.gold}) => {
  const t = cl((f - t0) / 12), sy = t < 0.5 ? 1 - t * 2 : t * 2 - 1;
  return <g transform={`translate(${x},${y}) scale(1,${Math.max(0.02, sy)})`}><text y={s * 0.36} textAnchor="middle" fontFamily={mono} fontSize={s} fontWeight={700} fill={c}>{t < 0.5 ? a : b}</text></g>;
};
const plinthPlate = (T: {x: number; y: number; w: number; h: number}): Pt => [T.x + T.w / 2, T.y + T.h + 24];

// ------------------------------------------------------------------ S0401 Two layers
export const S0401: React.FC = () => {
  const S = useS();
  const T = {x: 1000, y: 330, w: 400, h: 260};
  const ix = T.x + 16, iy = T.y + 16, iw = T.w - 32, ih = T.h - 32, wy = iy + ih * 0.16;
  const water = S.ease('useful', 20, 4), tank = S.ease('put', 22, 6), rc = S.ease('put', 22, 46);
  const lidDrop = (1 - smooth(S.lin('put', 18, 6))) * -60;
  const slots = [0, 1, 2].map(i => ({x: 640, y: 340 + i * 110, w: 90, h: 64}));
  const tgt = [0, 1, 2].map(i => [T.x - 18, T.y + 80 + i * 70] as P2);
  // the type, laid out at fixed columns so each layer fades in where it belongs
  const s = 64, cw = s * 0.6, str = 'Rc<RefCell<i32>>', x0 = T.x + T.w / 2 - str.length * cw / 2, ty = 760;
  const seg = (a: number, b: number) => x0 + (a + b) / 2 * cw;
  const lit = (k: string, out?: string) => S.ease(k, 10) * (out ? 1 - S.lin(out, 10) : 1);
  const owns = lit('outside', 'inside'), using = lit('inside');
  const parts: [string, number, string][] = [['Rc<', rc, C.teal], ['RefCell<', tank, C.teal], ['i32', water, C.teal], ['>', tank, C.dim], ['>', rc, C.dim]];
  const labels = [{t: 'who owns it', x: 760, cx: seg(0, 3), at: 'order', d: 0, hl: owns}, {t: "who's using it", x: 1110, cx: seg(3, 11), at: 'order', d: 14, hl: using}, {t: 'the value', x: 1470, cx: seg(11, 14), at: 'order', d: 28, hl: 0}];
  const chipDim = 1 - 0.5 * S.lin('put', 14);
  return (<>
    <Wall />
    <H>Two layers</H>
    <Lab x={100} y={300} o={S.ease('rc', 14) * chipDim}><Badge t="Rc<T>" s={34} /><div style={{marginTop: 14, color: C.text, fontSize: 30}}>many owners, read only</div></Lab>
    <Lab x={100} y={490} o={S.ease('cell', 14) * chipDim}><Badge t="RefCell<T>" s={34} /><div style={{marginTop: 14, color: C.text, fontSize: 30}}>one owner, can change</div></Lab>
    <Svg>
      {/* the plinth and its plate: the Rc layer */}
      <g opacity={rc} transform={`translate(0,${(1 - rc) * 30})`}>
        <rect x={T.x - 18} y={T.y + T.h} width={T.w + 36} height={50} rx={6} fill={WOOD_D} /><rect x={T.x - 18} y={T.y + T.h} width={T.w + 36} height={8} fill={WOOD} />
        <Plate x={plinthPlate(T)[0]} y={plinthPlate(T)[1] + 2} s={0.62} strong={[]} />
        {owns > 0 ? <rect x={T.x - 26} y={T.y + T.h - 6} width={T.w + 52} height={62} rx={10} fill="none" stroke={C.gold} strokeWidth={5} opacity={owns * 0.8} /> : null}
      </g>
      {/* the value alone, before the tank closes round it */}
      <g opacity={water * (1 - tank)}>
        <rect x={ix} y={wy} width={iw} height={iy + ih - wy} rx={10} fill={WATER} />
        <rect x={ix} y={wy} width={iw} height={6} fill={WATER_L} opacity={0.6} />
      </g>
      {tank > 0 ? <g opacity={tank}><Tank {...T} plinth={false} lid={false} f={S.f} hatch={0} /></g> : null}
      {tank > 0 ? <g opacity={tank} transform={`translate(0,${lidDrop})`}>
        <rect x={T.x - 6} y={T.y - 20} width={T.w + 12} height={22} rx={4} fill="#3a414d" /><rect x={T.x - 6} y={T.y - 20} width={T.w + 12} height={5} rx={2} fill="#5a6474" />
        <rect x={T.x + T.w * 0.58} y={T.y - 22} width={T.w * 0.32} height={8} rx={3} fill={BRASS} />
      </g> : null}
      {tank > 0 ? <g opacity={tank}><Board x={T.x + T.w + 34} y={T.y + 20} s={0.7} readers={0} writer={false} flash={using} /></g> : null}
      {using > 0 ? <rect x={T.x - 8} y={T.y - 30} width={T.w + 210} height={T.h + 20} rx={14} fill="none" stroke={C.gold} strokeWidth={5} opacity={using * 0.8} /> : null}
      <g opacity={water}><Tx x={T.x + T.w / 2} y={T.y + T.h / 2 + 36} s={84} m c={C.gold}>5</Tx></g>
      {/* three owners */}
      {slots.map((b, i) => <Slot key={i} {...b} ptr s={30} p={S.ease('many', 14, i * 8)} />)}
      {slots.map((b, i) => <Line key={'l' + i} from={slotDot(b)} to={tgt[i]} b={S.ease('many', 18, 10 + i * 8)} />)}
      {/* rules from the labels to the type */}
      {labels.map((l, i) => <line key={i} x1={l.x} y1={ty + 104} x2={l.cx} y2={ty + 52} stroke={l.hl > 0 ? C.gold : C.dim} strokeWidth={2.5} opacity={S.ease(l.at, 14, l.d)} />)}
    </Svg>
    <div style={{position: 'absolute', left: x0, top: ty - s * 0.75, fontFamily: mono, fontSize: s, fontWeight: 700, whiteSpace: 'pre', display: 'flex'}}>
      {parts.map(([t, o, c], i) => {
        const hl = i === 0 || i === 4 ? owns : i === 1 || i === 3 ? using : 0;
        return <span key={i} style={{opacity: o, color: hl > 0.5 ? C.gold : c, order: i === 3 ? 3 : i === 4 ? 4 : i}}>{t}</span>;
      })}
    </div>
    {labels.map((l, i) => <Lab key={i} x={l.x - 130} w={260} center y={ty + 110} s={28} c={l.hl > 0.5 ? C.gold : C.text} o={S.ease(l.at, 14, l.d)}>{l.t}</Lab>)}
  </>);
};

// ------------------------------------------------------------------ S0402 One change, seen by all
const WINS = [{n: 'a', x: 220, own: null}, {n: 'b', x: 750, own: '3'}, {n: 'c', x: 1280, own: '4'}] as const;
const WinPane: React.FC<{x: number; y: number; n: string; own: string | null; o: number; val: React.ReactNode; lit: number}> = ({x, y, n, own, o, val, lit}) => {
  const w = 420, h = 120;
  return (
    <g opacity={o}>
      <rect x={x} y={y + 8} width={w} height={h} rx={14} fill="#000" opacity={0.4} />
      <rect x={x} y={y} width={w} height={h} rx={14} fill="#0b1a20" stroke="#3a414d" strokeWidth={10} />
      <path d={`M${x + 30},${y + h - 14} L${x + 90},${y + 14} L${x + 110},${y + 14} L${x + 50},${y + h - 14} Z`} fill="#fff" opacity={0.05} />
      <text x={x + 34} y={y + 74} fontFamily={mono} fontSize={40} fontWeight={700} fill={C.text}>{n}</text>
      {own ? <g>
        <rect x={x + 100} y={y + 26} width={110} height={68} rx={10} fill={WATER_D} stroke="#566074" strokeWidth={3} />
        <text x={x + 155} y={y + 74} textAnchor="middle" fontFamily={mono} fontSize={38} fontWeight={700} fill={C.gold}>{own}</text>
        <path d={`M${x + 216},${y + 60} h28`} stroke={OWN} strokeWidth={6} /><path d={`M${x + 252},${y + 60} l-12,-8 v16 Z`} fill={OWN} />
      </g> : null}
      <rect x={x + 262} y={y + 22} width={130} height={76} rx={12} fill={WATER} stroke={lit > 0 ? C.gold : WATER_L} strokeWidth={lit > 0 ? 5 : 3} />
      {val}
    </g>
  );
};
export const S0402: React.FC = () => {
  const S = useS();
  const T = {x: 640, y: 250, w: 560, h: 280};
  const hx0 = 0.58, hp = hatchAt(T, 0.32, hx0);
  const dip = keys(S.f, [[S.at('add', 2), 0], [S.at('add', 16), 1], [S.at('add', 34), 1], [S.at('add', 50), 0]]);
  const hatch = keys(S.f, [[S.at('add', -8), 0], [S.at('add', 4), 1], [S.at('add', 56), 1], [S.at('add', 70), 0]]);
  const turn = S.at('add', 18), reach = S.at('add', 52);
  // the wave: a pulse that rises at the hatch and runs out to the windows
  const wt = (S.f - turn) / 40, amp = wt > 0 && wt < 1 ? Math.sin(wt * Math.PI) * 9 : 0;
  const eff = amp > 0.05 ? [wave({amplitude: amp, wavelength: 220, phase: -wt * Math.PI * 4, direction: 'horizontal'})] : [];
  const wy = 640, once = S.ease('once', 14);
  const g = termGeom(220, 776, 22), lines = OUT_SHARED.split('\n');
  const fifteen = S.ease('fifteen', 12);
  const grip: Pt = [1262, 356];
  return (<>
    <Wall />
    <H>One change, seen by all</H>
    <Fx x={0} y={0} w={1920} h={800} effects={eff}>
      <Svg>
        <g opacity={S.ease('value', 16)}>
          <Tank {...T} hx0={hx0} hatch={hatch} f={S.f} />
          <Flip x={T.x + T.w / 2 - 40} y={T.y + T.h / 2 + 10} a="5" b="15" f={S.f} t0={turn} s={92} />
          {once > 0 ? <rect x={T.x - 14} y={T.y - 34} width={T.w + 28} height={T.h + 104} rx={18} fill="none" stroke={C.gold} strokeWidth={6} opacity={once * 0.8} /> : null}
          <Person x={1360} y={T.y + T.h + 60} s={0.82} flip hl={[-120 - 30 * dip, -318 + 20 * dip]} hr={[60, -150]} />
          <Net gx={grip[0] - 36 * dip} gy={grip[1] + 16 * dip} hx={hp[0]} hy={hp[1] + 40 + dip * 70} r={24} o={S.ease('add', 10, -6) * (1 - S.lin('add', 10, 58))} />
        </g>
        {WINS.map((w, i) => (
          <WinPane key={w.n} x={w.x} y={wy} n={w.n} own={w.own} o={S.ease(i ? 'bc' : 'a', 14, i === 2 ? 20 : 0)} lit={fifteen}
            val={<Flip x={w.x + 327} y={wy + 60} a="5" b="15" f={S.f} t0={reach} s={40} />} />
        ))}
      </Svg>
    </Fx>
    <RustCard x={1390} y={196} s={24} at="add" d={-4} code={SHARED_ADD} />
    <TerminalCard x={220} y={776} s={22} at="print" lines={lines.map((t, i) => ({t, at: 'print', d: 8 + i * 8}))}>
      {fifteen > 0 ? lines.map((t, i) => { const c = t.indexOf('15'); return <div key={i} style={{position: 'absolute', left: g.colX(c) - 220 - 4, top: g.lineTop(i + 1) - 776, width: 2 * g.cw + 8, height: g.lh, borderRadius: 6, background: rgba(C.gold, 0.28 * fifteen), border: `2px solid ${rgba(C.gold, 0.8 * fifteen)}`}} />; }) : null}
    </TerminalCard>
  </>);
};

// ------------------------------------------------------------------ S0501 Leaks are allowed
const blobPath = (cx: number, cy: number, rx: number, ry: number, seed: number) => {
  const n = 28, pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, k = 1 + 0.07 * Math.sin(a * 3 + seed) + 0.05 * Math.sin(a * 5 + seed * 2);
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  const m = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  let d = `M${m(pts[n - 1], pts[0]).map(v => v.toFixed(1)).join(',')}`;
  for (let i = 0; i < n; i++) { const q = m(pts[i], pts[(i + 1) % n]); d += ` Q${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)} ${q[0].toFixed(1)},${q[1].toFixed(1)}`; }
  return d + ' Z';
};
export const S0501: React.FC = () => {
  const S = useS();
  const tanks = [{x: 140, y: 360, w: 340, h: 200}, {x: 640, y: 360, w: 340, h: 200}, {x: 1140, y: 360, w: 340, h: 200}];
  const floor = 610;
  const grow = smooth(S.lin('leak', S.at('hard') - S.at('leak')));
  const lobe = smooth(S.lin('leak', 150, 90));
  const main = blobPath(lerp(310, 560, grow), lerp(622, 728, grow), lerp(40, 500, grow), lerp(10, 116, grow), 1.3);
  const side = lobe > 0 ? ' ' + blobPath(lerp(980, 1250, lobe), 632, lerp(30, 210, lobe), lerp(8, 24, lobe), 2.1) : '';
  const clip = main + side;
  const phase = 3.23 + S.f / 90;
  const drip = S.lin('given', 40);
  const gaugeK = keys(S.f, [[S.at('until', 4), 0.86], [S.at('until', 64), 0.58]]);
  const paint = (k: string) => S.lin(k, 24, 4);
  return (<>
    <Svg>
      <rect x={-60} y={-60} width={2040} height={floor + 60} fill="#151a20" />
      {Array.from({length: 7}, (_, i) => <rect key={i} x={-60} y={200 + i * 60} width={2040} height={3} fill="#10141a" />)}
      <rect x={-60} y={floor} width={2040} height={1080 - floor + 60} fill={CONC} />
      {Array.from({length: 5}, (_, i) => <line key={i} x1={-60} y1={floor + 40 + i * i * 22 + i * 30} x2={1980} y2={floor + 40 + i * i * 22 + i * 30} stroke={CONC_D} strokeWidth={2} opacity={0.6} />)}
      {Array.from({length: 9}, (_, i) => <line key={'v' + i} x1={960 + (i - 4) * 220} y1={floor} x2={960 + (i - 4) * 420} y2={1080} stroke={CONC_D} strokeWidth={2} opacity={0.5} />)}
      <rect x={-60} y={floor} width={2040} height={6} fill={CONC_L} />
      {/* the sentences painted on the floor */}
      <g opacity={0.92}>
        <clipPath id="p1c"><rect x={1150} y={660} width={700 * paint('never')} height={80} /></clipPath>
        <clipPath id="p2c"><rect x={160} y={830} width={760 * paint('not')} height={80} /></clipPath>
        <g clipPath="url(#p1c)"><text x={1160} y={712} fontFamily={FONT} fontSize={32} fontWeight={800} fill="#d8d3c4" letterSpacing={1}>never used after it's freed: <tspan fill="#7ad49a">promised</tspan></text></g>
        <g clipPath="url(#p2c)"><text x={170} y={882} fontFamily={FONT} fontSize={32} fontWeight={800} fill="#d8d3c4" letterSpacing={1}>always freed: <tspan fill="#f0a08f">not promised</tspan></text></g>
      </g>
      {/* gauge of the main supply */}
      <g opacity={S.ease('trap', 16)}>
        <line x1={1700} y1={180} x2={1700} y2={230} stroke="#3a414d" strokeWidth={16} />
        <Dial x={1700} y={320} k={gaugeK} r={70} />
        <Tx x={1700} y={460} s={22} c={C.dim}>main supply</Tx>
      </g>
      {tanks.map((t, i) => <Tank key={i} {...t} f={S.f + i * 20} o={S.ease('trap', 16, i * 6)} />)}
      {/* the drip from under the first tank */}
      {drip > 0 && grow < 0.2 ? [0, 1, 2].map(k => { const ph = ((S.f - S.at('given')) / 24 + k / 3) % 1; return <ellipse key={k} cx={310} cy={590 + ph * 26} rx={5} ry={8} fill="#26343a" opacity={(1 - ph) * (1 - grow * 5)} />; }) : null}
    </Svg>
    {grow > 0 ? <Fx x={0} y={0} w={1920} h={1080} effects={[liquidContours({firstColor: '#1d2a2f', secondColor: '#2a3a41', spacing: 46, scale: 340, complexity: 0.15, smoothness: 1, seed: 7, phase})]} style={{clipPath: `path('${clip}')`}}><div /></Fx> : null}
    <Svg>
      {grow > 0 ? <path d={clip} fill="none" stroke="#141c20" strokeWidth={4} opacity={0.8} /> : null}
      {/* plinths stand in the patch: redraw their feet on top */}
      {tanks.map((t, i) => <g key={i} opacity={S.ease('trap', 16, i * 6)}><rect x={t.x - 18} y={t.y + t.h + 38} width={t.w + 36} height={8} fill={WOOD_D} /></g>)}
    </Svg>
    <H>Leaks are allowed</H>
    <In at="two" x={tanks[0].x + 40} y={tanks[0].y - 74}><Badge t="Rc + RefCell" s={28} color={C.gold} /></In>
  </>);
};

// ------------------------------------------------------------------ S0502 Two lists, so far so good
export const S0502: React.FC = () => {
  const S = useS();
  const A = {x: 1140, y: 330, w: 300, h: 90, cells: [{t: '5'}, {ptr: true}]};
  const B = {x: 1140, y: 590, w: 300, h: 90, cells: [{t: '10'}, {ptr: true}]};
  const NIL = {x: 1600, y: 330, w: 170, h: 90, cells: [{t: 'Nil', c: C.dim}]};
  const sa = {x: 860, y: 343, w: 90, h: 64}, sb = {x: 860, y: 603, w: 90, h: 64};
  const fA = 'a', fB = 'b', fBA = 'two';
  const tip = port(NIL, 'l');
  const fit = S.ease('change', 16);
  const cell = S.ease('cell', 14);
  const g = termGeom(100, 720, 24), lines = OUT_CYCLE4.split('\n');
  return (<>
    <Wall />
    <H>Two lists, so far so good</H>
    <RustCard x={100} y={230} s={26} at="rc" code={CYCLE_ENUM} hl={[{line: 1, at: 'cell', from: 14, to: 31, color: C.gold}]} />
    <Svg>
      <Slot {...sa} name="a" ptr s={36} p={S.ease(fA, 14)} />
      <Slot {...sb} name="b" ptr s={36} p={S.ease(fB, 14)} />
      <Block {...A} p={S.ease('items', 16)} s={40} />
      <Block {...B} p={S.ease('items', 16, 8)} s={40} />
      <Block {...NIL} p={S.ease(fA, 16, 8)} s={36} />
      {cell > 0 ? [A, B].map((b, i) => { const c = blockDot(b, 1); return <rect key={i} x={c[0] - 66} y={b.y - 8} width={132} height={b.h + 16} rx={14} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 7" opacity={cell} />; }) : null}
      <Line from={slotDot(sa)} to={port(A, 'l')} b={S.ease(fA, 18, 6)} />
      <Line from={blockDot(A, 1)} to={tip} b={S.ease(fA, 16, 16)} />
      <Line from={slotDot(sb)} to={port(B, 'l')} b={S.ease(fB, 18, 6)} />
      <Line from={blockDot(B, 1)} to={port(A, 'b', 0.3)} c1={[0, -60]} c2={[0, 60]} b={S.ease(fBA, 18, 4)} />
      {fit > 0 ? <g transform={`translate(${tip[0] - 26},${tip[1]}) rotate(${(1 - fit) * -90})`} opacity={fit}>
        <circle r={17} fill="none" stroke={BRASS} strokeWidth={6} /><circle r={5} fill={BRASS} />
        <path d="M-17,0 h-10 M17,0 h10" stroke={BRASS} strokeWidth={6} />
      </g> : null}
      <Plate x={A.x + A.w / 2} y={A.y - 62} strong={[{n: 1, at: S.at(fA, 22)}, {n: 2, at: S.at(fBA, 22)}]} p={S.ease(fA, 14, 10)} />
      <Plate x={B.x + B.w / 2} y={B.y + B.h + 62} strong={[{n: 1, at: S.at(fB, 22)}]} p={S.ease(fB, 14, 10)} />
      {[[A, 'two2'], [B, 'one']].map(([b, k], i) => { const o = S.ease(k as string, 10) * (1 - S.lin(k as string, 14, 40)); const bb = b as typeof A; return o > 0 ? <rect key={i} x={bb.x + bb.w / 2 - 52} y={(i ? bb.y + bb.h + 62 : bb.y - 62) - 44} width={104} height={88} rx={14} fill="none" stroke={C.gold} strokeWidth={5} opacity={o} /> : null; })}
    </Svg>
    <TerminalCard x={100} y={720} s={24} at="a" lines={[{t: lines[0], at: fA, d: 24}, {t: lines[1], at: fA, d: 40}, {t: lines[2], at: fBA, d: 24}, {t: lines[3], at: fB, d: 26}]} rows={5} />
    <Illus x={g.colX(43) + 30} y={952} t="output trimmed" o={S.ease('a', 10, 30)} />
  </>);
};

// ------------------------------------------------------------------ the ring of two tanks (S0503, S0504)
const TA = {x: 520, y: 470, w: 380, h: 220}, TB = {x: 1160, y: 470, w: 380, h: 220};
const NILB = {x: 930, y: 290, w: 140, h: 64, cells: [{t: 'Nil', c: C.dim}]};
const SA = {x: 230, y: 520, w: 84, h: 64}, SB = {x: 1640, y: 520, w: 84, h: 64};
const TOP_F: P2 = [TA.x + TA.w - 6, TA.y + 80], TOP_T: P2 = [TB.x + 6, TB.y + 80];
const BOT_F: P2 = [TB.x + 6, TB.y + 160], BOT_T: P2 = [TA.x + TA.w - 6, TA.y + 160];
const BOT_C1: P2 = [-60, 0], BOT_C2: P2 = [60, 0];
type RingState = {f: number; swing: number; top: number; bot: number; run: number; flow: number; nameA: number; nameB: number; plateA: React.ReactNode; plateB: React.ReactNode; nil: number; grey?: number; litA?: number; litB?: number};
/** Tanks, pipes and pumps (inside the saturation layer in S0504); the plates and names are drawn by the scenes. */
const RingTanks: React.FC<RingState> = ({f, swing, top, bot, run, flow}) => {
  const topTo: P2 = [lerp(port(NILB, 'b')[0], TOP_T[0], swing), lerp(port(NILB, 'b')[1], TOP_T[1], swing)];
  const c2: P2 = [lerp(0, -60, swing), lerp(60, 0, swing)];
  const dots = (from: P2, to: P2, c1: P2 | undefined, cc2: P2 | undefined, k: number) => flow > 0 ? Array.from({length: 4}, (_, i) => {
    const p = linePoint(from, to, ((k + i / 4) % 1 + 1) % 1, c1, cc2);
    return <circle key={i} cx={p[0]} cy={p[1]} r={6} fill={WATER_L} opacity={flow} />;
  }) : null;
  return (
    <g>
      <Tank {...TA} f={f} plinth />
      <Tank {...TB} f={f + 30} plinth />
      <Tx x={TA.x + TA.w / 2 - 30} y={TA.y + TA.h / 2 + 28} s={76} m c={C.gold}>5</Tx>
      <Tx x={TB.x + TB.w / 2 - 30} y={TB.y + TB.h / 2 + 28} s={76} m c={C.gold}>10</Tx>
      <Pump x={TA.x + 90} y={TA.y - 58} s={0.8} rot={run * 6} />
      <Pump x={TB.x + 90} y={TB.y - 58} s={0.8} rot={-run * 6} />
      <Line from={TOP_F} to={topTo} c2={c2} b={top} />
      <Line from={BOT_F} to={BOT_T} c1={BOT_C1} c2={BOT_C2} b={bot} />
      {dots(TOP_F, TOP_T, undefined, [-60, 0], run / 40)}
      {dots(BOT_F, BOT_T, BOT_C1, BOT_C2, run / 40)}
    </g>
  );
};
const RingNames: React.FC<RingState> = ({nameA, nameB, plateA, plateB, nil, litA = 0, litB = 0}) => (
  <g>
    <Block {...NILB} s={30} o={nil} />
    <Slot {...SA} name="a" ptr s={34} p={1} ghost={1 - nameA} lit={litA} />
    <Slot {...SB} ptr s={34} p={1} ghost={1 - nameB} lit={litB} />
    <Tx x={SB.x + SB.w / 2} y={SB.y - 20} s={34} m c={C.text} o={1 - 0.55 * (1 - nameB)}>b</Tx>
    <Line from={slotDot(SA)} to={[TA.x, TA.y + 90]} b={1} a={1 - nameA} />
    <Line from={slotDot(SB)} to={[TB.x + TB.w, TB.y + 90]} c1={[-60, 0]} c2={[60, 0]} b={1} a={1 - nameB} />
    {plateA}{plateB}
  </g>
);

// ------------------------------------------------------------------ S0503 Closing the ring
export const S0503: React.FC = () => {
  const S = useS();
  const swing = smooth(S.lin('change', 40, 10)), con = S.at('change', 50);
  const runStart = S.at('each');
  const run = Math.max(0, S.f - runStart) * smooth(S.lin('each', 30));
  const st: RingState = {f: S.f, swing, top: 1, bot: S.ease('use', 16), run, flow: S.ease('each', 20), nameA: 1, nameB: 1, nil: 1 - S.lin('change', 16, 46), plateA: null, plateB: null};
  const ringO = S.ease('ring', 16) * (1 - S.lin('both', 20, 30));
  const [pa, pb] = [plinthPlate(TA), plinthPlate(TB)];
  return (<>
    <Wall />
    <H>Closing the ring</H>
    <RustCard x={100} y={220} s={24} at="use" code={CYCLE_LINK} hl={[{line: 0, at: 'tail', from: 20, to: 28, color: C.gold, out: 'change'}, {line: 1, at: 'change', from: 4, to: 38, color: C.gold}]} />
    <Svg>
      <RingTanks {...st} />
      <RingNames {...st}
        plateA={<Plate x={pa[0]} y={pa[1]} s={0.7} strong={[{n: 2}]} />}
        plateB={<Plate x={pb[0]} y={pb[1]} s={0.7} strong={[{n: 1}, {n: 2, at: con}]} />} />
      {S.on('already') ? <rect x={TA.x + TA.w + 4} y={TA.y + 130} width={TB.x - TA.x - TA.w - 8} height={60} rx={12} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.ease('already', 10) * (1 - S.lin('already', 12, 50))} /> : null}
      {ringO > 0 ? <g opacity={ringO}>
        <ellipse cx={(TA.x + TB.x + TB.w) / 2} cy={TA.y + TA.h / 2 + 10} rx={(TB.x + TB.w - TA.x) / 2 + 50} ry={TA.h / 2 + 120} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="18 14" strokeDashoffset={-S.f * 2} />
      </g> : null}
    </Svg>
    <TerminalCard x={100} y={790} s={24} at="ring" d={18} cmdAt={S.at('ring', 18)} lines={OUT_CYCLE_AFTER.split('\n').map((t, i) => ({t, at: 'ring', d: 26 + i * 8}))} />
  </>);
};

// ------------------------------------------------------------------ S0504 Who gets cleaned up? (pause)
export const S0504: React.FC = () => {
  const S = useS();
  const dim = useGapDim(), after = useAfterGap();
  const stopAt = S.at('q'), restart = S.at('a', 20);
  const run = Math.min(S.f, stopAt) * 1 + Math.max(0, S.f - restart);
  const flow = 1 - S.lin('q', 14) + S.ease('a', 20, 20);
  const nameB = 1 - S.ease('twoone', 18), nameA = 1 - S.ease('a', 18);
  const grey = smooth(S.lin('noname', 40));
  const st: RingState = {f: S.f < stopAt ? S.f : S.f < restart ? stopAt : stopAt + S.f - restart, swing: 1, top: 1, bot: 1, run, flow: cl(flow), nameA, nameB, nil: 0,
    plateA: null, plateB: null, litA: S.ease('ends', 10) * (1 - S.lin('q', 10)), litB: S.ease('ends', 10) * (1 - S.lin('q', 10))};
  const [pa, pb] = [plinthPlate(TA), plinthPlate(TB)];
  const ring1 = S.ease('notzero', 10) * (1 - S.lin('notzero', 12, 70));
  return (<>
    <Wall />
    <H>Who gets cleaned up?</H>
    <Fx x={0} y={0} w={1920} h={780} effects={grey > 0.001 ? [saturation({amount: 1 - grey})] : []}>
      <Svg><RingTanks {...st} /></Svg>
    </Fx>
    <Svg>
      <RingNames {...st}
        plateA={<Plate x={pa[0]} y={pa[1]} s={0.7} strong={[{n: 2}, {n: 1, at: S.at('a', 18)}]} />}
        plateB={<Plate x={pb[0]} y={pb[1]} s={0.7} strong={[{n: 2}, {n: 1, at: S.at('twoone', 18)}]} />} />
      {ring1 > 0 ? [pa, pb].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={46} fill="none" stroke={C.gold} strokeWidth={5} opacity={ring1} />) : null}
    </Svg>
    <In at="ends" x={760} y={240} out="q"><Lab x={0} y={0} s={30} c={C.text}>end of <span style={{fontFamily: mono}}>main</span>: the names go</Lab></In>
    <In at="ans" x={760} y={240} out="noname"><Lab x={0} y={0} s={34} c={C.gold}>Neither.</Lab></In>
    <In at="noname" d={20} x={700} y={240}><Lab x={0} y={0} s={30} c={C.text}>no name leads to either</Lab></In>
    <Question at="q" y={800}>The names <span style={{fontFamily: mono}}>a</span> and <span style={{fontFamily: mono}}>b</span> go away. Which of the two values is cleaned up?</Question>
    <Ring x={1720} y={890} />
    <TerminalCard x={300} y={800} s={24} w={400} at="noname" d={50} cmdAt={S.at('noname', 50)} title="with the ring" lines={OUT_CYCLE.split('\n').map((t, i) => ({t, at: 'noname', d: 66 + i * 8}))} rows={4} style={{opacity: after}} />
    <TerminalCard x={900} y={800} s={24} w={400} at="stay" d={-6} cmdAt={S.at('stay', -6)} title="without it" lines={OUT_NOCYCLE.split('\n').map((t, i) => ({t, at: 'stay', d: 10 + i * 6}))} />
    <Illus x={1330} y={810} t="for example" o={S.ease('stay', 10, 10) * dim} />
  </>);
};

// ------------------------------------------------------------------ S0505 Round and round
export const S0505: React.FC = () => {
  const S = useS();
  const cx = 760, cy = 600;
  const t0 = S.at('print', 24), t1 = S.at('stopped');
  const u = cl((S.f - t0) / (t1 - t0));
  const n = Math.floor(RUNAWAY.length * u * u);
  const stopped = S.f >= t1;
  // an Archimedean spiral, clockwise from the top, 40 px further out each lap
  const r0 = 170, b = 44, pts: string[] = [];
  for (let i = 0; i <= 720; i++) { const th = (i / 720) * Math.PI * 2 * 3.4; const r = r0 + b * th / (Math.PI * 2); pts.push(`${(cx + Math.sin(th) * r).toFixed(1)},${(cy - Math.cos(th) * r).toFixed(1)}`); }
  const d = 'M' + pts.join(' L');
  const shown = RUNAWAY.slice(0, n);
  const parts = shown.split(/(Cons\(10|Cons\(5)/);
  const plates = Math.floor(n / 3.2);
  const PY = 960, PH = 15;
  const A = {x: cx - 130, y: cy - 30, w: 110, h: 60, cells: [{t: '5'}]}, B = {x: cx + 20, y: cy - 30, w: 110, h: 60, cells: [{t: '10'}]};
  const flash = stopped ? 1 - S.lin('stopped', 20) : 0;
  return (<>
    <Wall />
    <H>Round and round</H>
    <Svg>
      <g opacity={S.ease('print', 16)}>
        <Block {...A} s={30} /><Block {...B} s={30} />
        <Line from={port(A, 't', 0.7)} to={port(B, 't', 0.3)} c1={[0, -50]} c2={[0, -50]} />
        <Line from={port(B, 'b', 0.3)} to={port(A, 'b', 0.7)} c1={[0, 50]} c2={[0, 50]} />
      </g>
      <defs><path id="spiral" d={d} /></defs>
      <text fontFamily={mono} fontSize={28} fontWeight={600} fill={C.text}>
        <textPath href="#spiral">{parts.map((p, i) => <tspan key={i} fill={p === 'Cons(10' ? C.gold : p === 'Cons(5' ? C.blue : C.text}>{p}</tspan>)}</textPath>
      </text>
      {/* the stack: one thin plate per call */}
      {Array.from({length: plates}, (_, i) => <g key={i}>
        <rect x={1560} y={PY - (i + 1) * PH} width={240} height={PH - 3} rx={4} fill={i === plates - 1 && stopped ? C.red : '#56627a'} />
        <rect x={1560} y={PY - (i + 1) * PH} width={240} height={3} rx={2} fill="#7d8aa3" />
      </g>)}
      <line x1={1540} x2={1820} y1={PY + 2} y2={PY + 2} stroke={C.line} strokeWidth={4} />
      <line x1={1540} x2={1820} y1={196} y2={196} stroke={C.red} strokeWidth={4} strokeDasharray="12 10" opacity={S.ease('until', 14)} />
      {flash > 0 ? <rect x={1540} y={186} width={280} height={30} fill={C.red} opacity={0.4 * flash} /> : null}
    </Svg>
    <Lab x={1560} y={PY + 12} s={22} c={C.dim} o={S.ease('a', 14)}>the stack</Lab>
    <Lab x={100} y={960} s={26} mono c={C.red} o={S.ease('stopped', 8)}>{OVERFLOW}</Lab>
    <Illus x={840} y={964} t="output trimmed" o={S.ease('stopped', 10, 10)} />
  </>);
};

// ------------------------------------------------------------------ S0506 What to do about it
export const S0506: React.FC = () => {
  const S = useS();
  const A = {x: 600, y: 470, w: 280, h: 96, cells: [{t: '5'}, {ptr: true}]};
  const B = {x: 1100, y: 470, w: 280, h: 96, cells: [{t: '10'}, {ptr: true}]};
  const sa = {x: 300, y: 486, w: 90, h: 64}, sb = {x: 1560, y: 486, w: 90, h: 64};
  const l1: [P2, P2, P2, P2] = [blockDot(A, 1), port(B, 't', 0.3), [0, -150], [0, -150]];
  const l2: [P2, P2, P2, P2] = [blockDot(B, 1), port(A, 'b', 0.3), [0, 160], [0, 160]];
  const weak = smooth(S.lin('one', 20, 6));
  const gone = S.at('doesnt', 10);
  const nameOut = S.ease('doesnt', 16);
  const aGone = S.ease('doesnt', 18, 30), bGone = S.ease('cant', 18, 6);
  // the question mark travels the ring and stops on each line
  const q1 = linePoint(...l1.slice(0, 2) as [P2, P2], 0.5, l1[2], l1[3]), q2 = linePoint(l2[0], l2[1], 0.5, l2[2], l2[3]);
  const mv = smooth(S.lin('own', 30));
  const qp: P2 = [lerp(q1[0], q2[0], mv) + Math.sin(mv * Math.PI) * 300, lerp(q1[1], q2[1], mv)];
  const qo = S.ease('ask', 14) * (1 - S.lin('doesnt', 14));
  return (<>
    <Wall />
    <H>What to do about it</H>
    <Lab x={100} y={232} s={30} c={C.text} o={S.ease('design', 14)}>A mistake in the design: Rust compiles it.</Lab>
    <Lab x={100} y={282} s={30} c={C.dim} o={S.ease('tests', 14)}>Tests and careful reading find it.</Lab>
    <Svg>
      <Slot {...sa} name="a" ptr s={36} ghost={nameOut} />
      <Slot {...sb} ptr s={36} ghost={nameOut} />
      <Tx x={sb.x + sb.w / 2} y={sb.y - 20} s={36} m c={C.text} o={1 - 0.55 * nameOut}>b</Tx>
      <Line from={slotDot(sa)} to={port(A, 'l')} a={nameOut} />
      <Line from={slotDot(sb)} to={port(B, 'r')} c1={[-60, 0]} c2={[60, 0]} a={nameOut} />
      <Block {...A} s={40} ghost={aGone} />
      <Block {...B} s={40} ghost={bGone} />
      <Line from={l1[0]} to={l1[1]} c1={l1[2]} c2={l1[3]} a={aGone} />
      {/* the line that needn't own: drawn dashed from now on; its outline stays */}
      <Line from={l2[0]} to={l2[1]} c1={l2[2]} c2={l2[3]} kind="own" kind2="weak" k={weak} o={1 - 0.6 * bGone} />
      <Plate x={A.x + A.w / 2} y={A.y - 70} strong={[{n: 2}, {n: 1, at: S.at('one', 16)}, {n: 0, at: gone + 18}]} o={1 - S.lin('doesnt', 16, 50)} />
      <Plate x={B.x + B.w / 2} y={B.y - 70} strong={[{n: 2}, {n: 1, at: gone + 18}, {n: 0, at: gone + 48}]} o={1 - S.lin('cant', 16, 30)} />
      {qo > 0 ? <g opacity={qo} transform={`translate(${qp[0]},${qp[1]})`}><circle r={34} fill="#1d2430" stroke={C.gold} strokeWidth={4} /><text y={16} textAnchor="middle" fontFamily={FONT} fontSize={46} fontWeight={800} fill={C.gold}>?</text></g> : null}
    </Svg>
    <In at="ask" d={8} x={720} y={780}><Lab x={0} y={0} s={34} c={C.gold}>does this one need to own?</Lab></In>
    <Illus x={100} y={960} t="illustration" o={S.ease('find', 10)} />
  </>);
};
