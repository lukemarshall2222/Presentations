// Mixing types: two functions Add can't use (a Nat squeezed into a Pos-shaped slot), then HAdd's three slots.
import React from 'react';
import {scale} from '@remotion/effects/scale';
import {C, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom} from '../lean';
import {Fx, Illus} from '../motifs';
import {TypeCard, Slot, PosRings, Tx, LnL, Cap, TPOS, TNAT, lerp, smooth, cl01} from '../world';
import {ADD_FNS, ADD_METHOD, HADD_INSTS, HADD_EVALS} from '../code';
import {Info} from '../lean';
import {InstanceTable, IRow} from '../instances';

// ------------------------------------------------------------------ S0101 Two functions that Add can't use
const C1 = {x: 90, y: 250, s: 28};
export const S0101: React.FC = () => {
  const S = useS();
  const g = leanGeom(C1.x, C1.y, C1.s);
  const L = ADD_FNS.split('\n');
  const lines = L.map((t, i) => ({t, at: i < 4 ? 'code' : 'also', d: (i < 4 ? i : i - 4) * 6}));
  // LeanCard line `at` takes a cue only; stagger by giving numeric frames
  const ln = lines.map(l => ({t: l.t, at: S.at(l.at, l.d)}));
  const W = Math.round(Math.max(...L.map(l => l.length)) * C1.s * 0.6 + C1.s * 1.6 + 8);
  // the ring picture: addPosNat (3 : Pos) 2
  const RX = 1390, RY = 420;
  const w0 = S.at('wrap');
  const step = (k: number) => cl01((S.f - w0 - 16 - k * 22) / 14);
  const rings = 2 + step(0) + step(1);
  const count = S.f < w0 + 16 ? 2 : S.f < w0 + 38 ? 1 : 0;
  const picIn = S.ease('wrap', 14);
  // the slots
  const SY = 850, X1 = 760, X2 = 1080;
  const slotsIn = S.ease('but', 16);
  const posFly = smooth(S.lin('two', 18));
  const fixed = S.on('two', 14) ? S.ease('two', 12, 14) : 0;
  // Nat: flies in, is squeezed into the Pos shape (scale effect), springs back, drops out
  const n0 = S.at('same');
  const fly = smooth((S.f - n0) / 16);
  const q = S.f < n0 + 16 ? 0 : S.f < n0 + 28 ? smooth((S.f - n0 - 16) / 12) : S.f < n0 + 34 ? 1 : 1 - S.sp(n0 + 34, 0, {damping: 7, stiffness: 160, mass: 0.6});
  const fall = S.f < n0 + 50 ? 0 : smooth((S.f - n0 - 50) / 16);
  const natX = lerp(1480, X2, fly), natY = SY + fall * 130;
  const natO = S.on('same') ? 1 - fall : 0;
  const sx = 1 + (210 / 150 - 1) * q, sy = 1 + (112 / 170 - 1) * q;
  const FX = {x: 610, y: 690, w: 900, h: 340};
  return (<>
    <H at="code">Two functions that Add can't use</H>
    <LeanCard x={C1.x} y={C1.y} s={C1.s} w={W} lines={ln} at="code"
      marks={[{at: 'names', line: 1, a: 4, b: 13, c: C.blue}, {at: 'names', line: 5, a: 4, b: 13, c: C.blue}]}
      hl={[{at: 'wrap', a: 7, b: 7, c: C.violet, until: 'but'}]} />
    {/* addPosNat (3 : Pos) 2: the Pos gains one ring per step while the Nat counts down */}
    {S.on('wrap') ? <>
      <LnL x={RX - 300} y={258} t="addPosNat (3 : Pos) 2" s={30} o={picIn} />
      <Illus x={RX + 140} y={316} t="for example" o={picIn} />
      <Svg style={{opacity: picIn}}>
        <PosRings cx={RX - 130} cy={RY + 110} n={5} show={rings} r0={34} gap={21} />
        <rect x={RX + 70} y={RY + 50} width={150} height={120} rx={18} fill="#14171d" stroke={TNAT} strokeWidth={3} />
        <Tx x={RX + 145} y={RY + 36} s={24} c={TNAT} w={700}>the Nat</Tx>
        {[2, 1, 0].map((v, i) => {
          const a = count === v ? 1 : 0;
          return <Tx key={v} x={RX + 145} y={RY + 132 - (count === v ? 0 : (v > count ? -30 : 30))} s={64} m c={C.gold} o={a}>{String(v)}</Tx>;
        })}
        {count === 0 && S.on('wrap', 50) ? <Tx x={RX - 130} y={RY + 262} s={26} c={C.violet} o={S.ease('wrap', 10, 50)}>two more Pos.succ rings</Tx> : null}
      </Svg>
    </> : null}
    {/* Add's one method: two slots of one type */}
    {S.on('but') ? <>
      <LnL x={100} y={640} t={ADD_METHOD} s={34} o={slotsIn} />
      <Illus x={450} y={650} t="for example" o={slotsIn} />
      <Svg style={{opacity: slotsIn}}>
        <Slot cx={X1} cy={SY} w={lerp(230, 214, fixed)} h={lerp(150, 116, fixed)} label="α" lc={fixed > 0.5 ? TPOS : C.dim} c={fixed > 0.5 ? TPOS : C.line} fill={fixed} />
        <Slot cx={X2} cy={SY} w={lerp(230, 214, fixed)} h={lerp(150, 116, fixed)} label="α" lc={fixed > 0.5 ? TPOS : C.dim} c={fixed > 0.5 ? TPOS : C.line} fill={fixed} dashed={fixed > 0.5} />
        <Tx x={X1 - 220} y={SY + 12} s={40} m c={C.dim}>add</Tx>
        <Tx x={(X1 + X2) / 2} y={SY + 14} s={40} m c={C.dim}>→</Tx>
        <Tx x={X2 + 190} y={SY + 14} s={40} m c={C.dim}>→ α</Tx>
        {S.on('two') ? <TypeCard t="Pos" cx={lerp(X1 - 120, X1, posFly)} cy={lerp(SY - 260, SY, posFly)} o={Math.min(1, posFly * 2)} /> : null}
        {fixed > 0 ? <Tx x={X1} y={SY + 112} s={26} c={TPOS} o={fixed}>α is Pos now</Tx> : null}
      </Svg>
    </> : null}
    {/* the Nat card: outside the effect while it flies and falls, inside it while it is squeezed */}
    {S.on('same') && (S.f < n0 + 16 || fall > 0) ? <Svg style={{opacity: natO}}><TypeCard t="Nat" cx={natX} cy={natY} /></Svg> : null}
    {S.on('same', 16) && fall <= 0 ? (
      <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={[scale({scale: sx, vertical: false}), scale({scale: sy, horizontal: false})]}>
        <svg width={FX.w} height={FX.h} style={{position: 'absolute', left: 0, top: 0}}>
          <TypeCard t="Nat" cx={X2 - FX.x} cy={SY - FX.y} />
        </svg>
      </Fx>
    ) : null}
    {S.on('same', 40) ? <Cap x={X2 + 150} y={SY + 70} c={C.red} o={S.ease('same', 10, 40)}>doesn't fit</Cap> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 Three types in the class
export const S0102: React.FC = () => {
  const S = useS();
  const CD = {x: 90, y: 250, s: 28};
  const L = HADD_INSTS.split('\n');
  const lines = L.map((t, i) => ({t, at: i < 2 ? S.at('np', i * 6) : i === 2 ? S.at('np', 8) : S.at('pn', (i - 3) * 6)}));
  const W = Math.round(Math.max(...L.map(l => l.length)) * CD.s * 0.6 + CD.s * 1.6 + 8);
  // HAdd's three slots
  const SX = [380, 640, 900], SYc = 650;
  const slotIn = S.ease('cls', 16);
  const lab = ['left', 'right', 'result'];
  const labAt = ['left', 'right', 'result'];
  // the evals, called back from the cold open
  const EV = {x: 90, y: 820, s: 30};
  const [e1, e2] = HADD_EVALS.split('\n');
  const EW = Math.round(e1.length * EV.s * 0.6 + EV.s * 1.6 + 8);
  const rows: IRow[] = [
    {id: 'np', cls: 'HAdd', args: ['Nat', 'Pos', 'Pos'], impl: 'addNatPos', at: 'np'},
    {id: 'pn', cls: 'HAdd', args: ['Pos', 'Nat', 'Pos'], impl: 'addPosNat', at: 'pn'},
  ];
  const b0 = S.at('both');
  return (<>
    <H at="cls">Three types in the class</H>
    {/* HAdd drawn with three labelled slots */}
    {S.on('cls') ? <Svg style={{opacity: slotIn}}>
      <Tx x={SX[0] - 140} y={SYc + 14} s={40} m a="end" c={C.teal}>HAdd</Tx>
      {SX.map((x, i) => {
        const on = S.on(labAt[i]) ? S.ease(labAt[i], 10) : 0;
        return <g key={i}>
          <Slot cx={x} cy={SYc} w={200} h={100} c={on > 0.5 ? (i === 2 ? C.gold : C.teal) : C.line} fill={on} />
          <Tx x={x} y={SYc - 76} s={28} c={on > 0.5 ? (i === 2 ? C.gold : C.teal) : C.dim} w={700}>{lab[i]}</Tx>
          <Tx x={x} y={SYc + 12} s={30} m c={C.dim} o={1 - 0.5 * on}>{['α', 'β', 'γ'][i]}</Tx>
        </g>;
      })}
    </Svg> : null}
    <LeanCard x={CD.x} y={CD.y} s={CD.s} w={W} lines={lines} at="np" hl={[{at: 'np', a: 1, b: 2, c: C.teal, until: 'pn'}, {at: 'pn', a: 4, b: 5, c: C.teal, until: 'both'}]} />
    <InstanceTable x={1150} y={250} s={28} rows={rows} at="two" tag={null}
      lookups={[{at: b0 + 18, to: 'pn', cols: [1, 2], per: 7, hold: 30}, {at: b0 + 48, to: 'np', cols: [1, 2], per: 7}]} />
    {S.on('both') ? <>
      <LeanCard x={EV.x} y={EV.y} s={EV.s} w={EW} lines={[e1, e2]} at="both" hl={[{at: b0 + 18, a: 1, b: 1, c: C.green, until: b0 + 48}, {at: b0 + 48, a: 2, b: 2, c: C.green}]} />
      <Info x={EV.x + EW + 30} y={EV.y - 6} w={160} s={30} lines={[{t: '8', at: b0 + 34}, {t: '8', at: b0 + 62}]} at="both" d={10} />
    </> : null}
  </>);
};
