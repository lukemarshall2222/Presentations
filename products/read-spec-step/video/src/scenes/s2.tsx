// Scenes for section 2: Handing back a borrow (S2-1 region bubble, S2-2 the type parsed, S2-3 the lens, S2-4 value trace, S2-5 pause)
import React from 'react';
import {magnify} from '@remotion/effects/magnify';
import {C, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {P} from '../palette';
import {KCard, cg, cardH, Mark, Lbl, VChip, Slot, Tick, LeanLine, QTag, txt, lerp, clamp01, mix, useF, MONOF, MAG} from '../motifs';

const idx = (ln: string, t: string, from = 0) => ln.indexOf(t, from);

// ================================================================ S2-1 A function that returns a borrow
const CHOOSE_RS = `pub fn choose<'a, T>(b: bool, x: &'a mut T, y: &'a mut T) -> &'a mut T {
    if b { x } else { y }
}`;
export const F07: React.FC = () => {
  const {S, fi, fo} = useF();
  const g = cg(100, 250, 28);
  const L0 = CHOOSE_RS.split('\n')[0];
  const sp = [
    {k: '7.36s', a: idx(L0, 'b: bool'), b: idx(L0, 'b: bool') + 7},
    {k: '9.76s', a: idx(L0, 'x: &'), b: idx(L0, 'x: &') + 12},
    {k: '10.40s', a: idx(L0, 'y: &'), b: idx(L0, 'y: &') + 12},
    {k: '11.36s', a: idx(L0, '-> &'), b: idx(L0, '-> &') + 12},
  ];
  const XS = {x: 220, y: 650}, YS = {x: 470, y: 650}, SW = 170;
  const BX = 1000, BY = 720, BRX = 250, BRY = 150;
  const ZX = 1520, ZY = 720;
  const pop = S.on('23.68s') ? S.lin('23.68s', 12) : 0;
  const bubbleO = fi('s1', 10) * (1 - pop);
  const pulse = S.on('29.52s') ? Math.sin(Math.PI * clamp01(S.lin('29.52s', 14))) : 0;
  const w = S.on('21.12s') ? S.sp('21.12s') : 0;
  return (
    <>
      <H color={MAG} at="0.00s">A function that returns a borrow</H>
      <In at="6.40s" x={0} y={0} from="up"><KCard x={100} y={250} w={1360} s={28} title="Rust" lang="rust" code={CHOOSE_RS} /></In>
      {sp.map((q, i) => <Mark key={i} g={g} l={0} a={q.a} b={q.b} c={i === 0 ? C.slate : P.rust} kind="box" o={fi(q.k, 8)} />)}
      {S.on('s1') ? (
        <>
          <Slot x={XS.x} y={XS.y} w={SW} label="x" c={C.slate} o={fi('s1', 10)}><span style={txt(36, 700, C.dim, true)}>T</span></Slot>
          <Slot x={YS.x} y={YS.y} w={SW} label="y" c={C.slate} o={fi('s1', 10)}><span style={txt(36, 700, C.dim, true)}>T</span></Slot>
          <Svg>
            {bubbleO > 0 ? <ellipse cx={BX} cy={BY} rx={BRX} ry={BRY} fill={rgba(P.rust, 0.08)} stroke={rgba(P.rust, 0.6)} strokeWidth={3} opacity={bubbleO} /> : null}
            {pop > 0 && pop < 1 ? <ellipse cx={BX} cy={BY} rx={BRX * (1 + 0.35 * pop)} ry={BRY * (1 + 0.35 * pop)} fill="none" stroke={P.rust} strokeWidth={3} strokeDasharray="20 26" opacity={1 - pop} /> : null}
            <g opacity={1 - pop}>
              <Arrow x1={XS.x + SW / 2} y1={XS.y + 120} x2={BX - BRX + 40} y2={BY + 70} at="13.04s" color={P.rust} w={4} bend={70} />
              <Arrow x1={YS.x + SW + 8} y1={YS.y + 40} x2={BX - BRX + 6} y2={BY - 10} at="13.04s" d={4} color={P.rust} w={4} />
              <Arrow x1={BX + BRX - 10} y1={BY} x2={ZX - 70} y2={ZY} at="14.72s" color={P.rust} w={4} />
            </g>
            {/* landing paths */}
            <path d={`M${ZX},${ZY + 50} C${ZX - 200},${980} ${XS.x + 300},${990} ${XS.x + SW / 2},${XS.y + 116}`} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="10 10" opacity={fi('25.84s', 10)} />
            <path d={`M${ZX},${ZY + 50} C${ZX - 250},${930} ${YS.x + 300},${940} ${YS.x + SW / 2},${YS.y + 116}`} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="10 10" opacity={fi('26.80s', 10)} />
          </Svg>
          <Lbl x={BX} y={BY - BRY + 18} center width={200} s={44} w={800} mono c={P.rust} o={fi('18.16s', 10) * (1 - pop)}>'a</Lbl>
          <Lbl x={BX} y={BY + 10} center width={400} s={26} c={C.dim} italic o={fi('18.16s', 10) * (1 - pop)}>one region</Lbl>
          {S.on('15.52s') ? <VChip x={ZX} y={ZY} c={P.rust} s={40} o={fi('15.52s', 8)}>z</VChip> : null}
          {w > 0 ? <VChip x={ZX} y={ZY - 80 + 0 * w} c={C.gold} s={30} o={Math.min(1, w * 1.5)}>write</VChip> : null}
          <Lbl x={BX} y={BY - 20} center width={400} s={30} c={P.rust} w={700} italic o={fi('23.68s', 8, 6)}>'a ends</Lbl>
          <QTag x={XS.x + SW / 2 + 70} y={XS.y + 150} s={40} o={fi('25.84s', 10)} pulse={pulse} />
          <QTag x={YS.x + SW / 2 + 70} y={YS.y + 150} s={40} o={fi('26.80s', 10)} pulse={pulse} />
          <Lbl x={1150} y={560} s={32} c={C.gold} italic o={fi('29.52s', 10)}>which one, and with what value?</Lbl>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S2-2 Reading the type
const SIG = `def choose {T : Type _} (b : Bool) (x : T) (y : T) :
  Result (T × (T → (T × T)))`;
export const F08: React.FC = () => {
  const {S, fi, fo} = useF();
  const g = cg(100, 240, 32);
  const L0 = SIG.split('\n')[0];
  const ax = idx(L0, '(x : T)');
  const TT = 'Result (T × (T → (T × T)))';
  const s = 56, cw = s * 0.6, TX = 960 - (TT.length * cw) / 2, TY = 600, lh = s * 1.3;
  const col = (n: number) => TX + n * cw;
  const base = TY + lh + 2;
  const parseO = fo('s4', 16);
  const fn = fi('26.00s', 10);
  const levels = [[0, 26], [7, 26], [12, 25], [17, 24]];
  const lab = (k: string, x: number, y: number, t: string, c: string, ax0: number) => (
    <>
      <Svg><line x1={ax0} y1={base + 46} x2={ax0} y2={y - 4} stroke={rgba(c, 0.7)} strokeWidth={2.5} opacity={fi(k, 8) * parseO} /></Svg>
      <Lbl x={x} y={y} s={32} c={c} w={700} italic o={fi(k, 10) * parseO}>{t}</Lbl>
    </>
  );
  const ghost = S.on('4.00s') ? 1 - S.lin('4.00s', 34) : 0;
  return (
    <>
      <H color={MAG} at="0.00s">Reading the type</H>
      <In at="0.88s" x={0} y={0} from="up"><KCard x={100} y={240} w={1180} s={32} title="Lean · generated by Aeneas" code={SIG} /></In>
      <Mark g={g} l={0} a={ax} b={ax + 15} c={C.slate} kind="fill" o={fi('6.08s', 8)} />
      {ghost > 0 && S.on('4.00s') ? <div style={{position: 'absolute', left: g.col(ax) - 10, top: g.line(0) - 46 + 30 * (1 - ghost), opacity: ghost, ...txt(32, 700, P.rust, true)}}>x: &'a mut T</div> : null}
      {/* the parse */}
      {S.on('0.88s') && parseO > 0 ? (
        <>
          <div style={{opacity: parseO * fi('11.36s', 12), position: 'absolute', inset: 0}}>
            <LeanLine x={TX} y={TY} t={TT} s={s} spans={fn > 0 ? [{l: 0, a: 12, b: 25, c: mix(C.slate, MAG, fn)}] : []} />
            <Svg>
              {levels.map(([a, b], i) => (
                <line key={i} x1={col(a) + 2} x2={col(a) + 2 + (col(b) - col(a) - 4) * (S.on('11.36s', i * 4) ? S.ease('11.36s', 14, i * 4) : 0)} y1={base + 40 - i * 11} y2={base + 40 - i * 11}
                  stroke={i === 2 ? mix(C.slate, MAG, fn) : rgba(C.slate, 0.75)} strokeWidth={4} strokeLinecap="round" />
              ))}
              {/* the backward function's bracket and the final value */}
              <path d={`M${col(12) + 4},${TY - 6} L${col(12) + 4},${TY - 22} L${col(25) - 4},${TY - 22} L${col(25) - 4},${TY - 6}`} fill="none" stroke={MAG} strokeWidth={4} opacity={fn} />
              <Arrow x1={col(13.5) - 150} y1={TY - 150} x2={col(13.5)} y2={TY + 4} at="31.60s" color={C.gold} w={4} bend={30} />
            </Svg>
          </div>
          <Lbl x={(col(12) + col(25)) / 2} y={TY - 80} center width={600} s={34} c={MAG} w={800} italic o={fn * parseO}>the backward function</Lbl>
          <Lbl x={col(13.5) - 470} y={TY - 180} width={300} s={30} c={C.gold} w={700} italic o={fi('31.60s', 10) * parseO} style={{textAlign: 'right'}}>final value</Lbl>
          {lab('13.36s', col(1), base + 80, 'may fail', C.slate, col(3))}
          {lab('17.60s', col(10), base + 140, 'a pair', C.slate, col(10.5))}
          {lab('19.84s', col(8), base + 200, 'the value you chose', C.gold, col(8.5))}
          {lab('35.20s', col(19), base + 80, 'new x, new y', MAG, col(20.5))}
        </>
      ) : null}
      {/* folded into two chips */}
      <In at="40.24s" x={260} y={500} w={600} from="up">
        <div style={{display: 'inline-block', padding: '18px 34px', borderRadius: 20, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), ...txt(44, 700, C.gold)}}>a value</div>
      </In>
      <In at="41.28s" x={900} y={500} w={800} from="up">
        <div style={{display: 'inline-block', padding: '18px 34px', borderRadius: 20, border: `3px solid ${MAG}`, background: rgba(MAG, 0.12), ...txt(44, 700, MAG)}}>a way to put it back</div>
      </In>
      <Lbl x={960} y={680} center width={1400} s={34} c={C.dim} italic o={fi('39.04s', 12)}>a returned borrow becomes two things</Lbl>
    </>
  );
};

// ================================================================ S2-3 Get and put
const BODY = `  if b
  then ok (x, fun z => (z, y))
  else ok (y, fun z => (x, z))`;
export const F09: React.FC = () => {
  const {S, fi, fo} = useF();
  const FX = 360, FY = 560, FW = 1100, FH = 380;
  const XC = {x: 700, y: 770}, YC = {x: 1120, y: 770}; // slot centres
  const SW = 200, SH = 130;
  // phases
  const ph1 = S.on('s1') && !S.on('s2'), ph2 = S.on('s2') && !S.on('s3'), ph3 = S.on('s3');
  const lift = (k: string) => S.on(k) ? S.ease(k, 18) : 0;
  const drop = (k: string) => S.on(k) ? S.ease(k, 20) : 0;
  const xLift = ph1 ? lift('8.32s') : 0, yLift = ph2 ? lift('18.80s') : 0;
  const zx = ph1 ? drop('12.88s') : 0, zy = ph2 ? drop('20.80s') : 0;
  const xVal = ph1 && zx >= 1 ? 'z' : 'x', yVal = ph2 && zy >= 1 ? 'z' : 'y';
  // the lens
  const lensIn = ph3 ? S.sp('22.64s') : 0;
  const slide = ph3 && S.on('35.76s') ? Math.sin(Math.PI * clamp01(S.lin('35.76s', 48))) : 0;
  const lx = lerp(XC.x, YC.x, slide), ly = XC.y;
  const magAmt = ph3 && S.on('26.24s') ? Math.min(S.lin('26.24s', 14), 1 - S.lin('32.60s', 30)) : 0;
  const magOn = ph3 && S.on('26.24s') && !S.on('33.60s') && magAmt > 0.01;
  const putV = ph3 && S.on('31.52s') ? S.ease('31.52s', 20) : 0;
  const xValL = ph3 && putV >= 1 ? "x'" : xVal;
  const getV = ph3 ? lift('27.36s') : 0;
  const slotEl = (c: {x: number; y: number}, label: string, v: string, vc: string) => (
    <Slot x={c.x - FX - SW / 2} y={c.y - FY - SH / 2} w={SW} h={SH} label={label} c={C.slate}><span style={txt(52, 800, vc, true)}>{v}</span></Slot>
  );
  return (
    <>
      <H color={MAG} at="0.00s">Get and put</H>
      <In at="0.56s" x={0} y={0} from="up">
        <KCard x={100} y={240} w={1000} s={32} title="Lean · the body (closure written inline)" code={BODY}
          lit={i => i === 0 ? 0 : (S.on('2.08s') && !S.on('7.20s') ? fi('2.08s', 8) : 0) + (i === 1 && ph1 && S.on('7.20s') ? 1 : 0) + (i === 2 && ph2 && S.on('16.24s') ? 1 : 0)}
          litC={i => i === 1 ? C.gold : C.gold} />
      </In>
      {S.on('2.08s') ? (
        <div style={{opacity: fi('2.08s', 10)}}>
          <Fx x={FX} y={FY} w={FW} h={FH} effects={magOn ? [magnify({center: [clamp01((lx - FX) / FW), clamp01((ly - FY) / FH)], magnification: Math.max(100, Math.min(400, 100 + 50 * magAmt)), size: 118, feather: 8, scaling: 'soft'})] : []}>
            {slotEl(XC, 'x', (xLift > 0.5 && zx < 1) ? '' : xValL, xValL === 'z' ? MAG : xValL === "x'" ? MAG : C.text)}
            {slotEl(YC, 'y', yLift > 0.5 && zy < 1 ? '' : yVal, yVal === 'z' ? MAG : C.text)}
          </Fx>
        </div>
      ) : null}
      {/* phase 1 and 2: the value you get, and z put back */}
      {xLift > 0 ? <VChip x={XC.x} y={XC.y - 230 * xLift} c={C.gold} s={44} o={1}>x</VChip> : null}
      {yLift > 0 ? <VChip x={YC.x} y={YC.y - 230 * yLift} c={C.gold} s={44} o={1}>y</VChip> : null}
      <Lbl x={XC.x + 60} y={XC.y - 262} s={30} c={C.gold} italic w={700} o={ph1 ? fi('8.32s', 10, 8) : 0}>you get x</Lbl>
      <Lbl x={YC.x + 60} y={YC.y - 262} s={30} c={C.gold} italic w={700} o={ph2 ? fi('18.80s', 10, 8) : 0}>you get y</Lbl>
      {ph1 && S.on('11.04s') && zx < 1 ? <VChip x={lerp(XC.x - 260, XC.x, zx)} y={lerp(XC.y + 10, XC.y, zx) - Math.sin(Math.PI * zx) * 120} c={MAG} s={44} o={fi('11.04s', 8)}>z</VChip> : null}
      {ph2 && S.on('18.80s') && zy < 1 ? <VChip x={lerp(YC.x + 260, YC.x, zy)} y={lerp(YC.y + 10, YC.y, zy) - Math.sin(Math.PI * zy) * 120} c={MAG} s={44} o={fi('18.80s', 8, 20)}>z</VChip> : null}
      <Svg>
        {ph1 && S.on('12.88s') ? <path d={`M${XC.x - 260},${XC.y + 10} Q${XC.x - 130},${XC.y - 150} ${XC.x},${XC.y - 70}`} fill="none" stroke={MAG} strokeWidth={4} strokeDasharray="10 8" opacity={0.8 * fo('15.60s', 6)} /> : null}
        {ph2 && S.on('20.80s') ? <path d={`M${YC.x + 260},${YC.y + 10} Q${YC.x + 130},${YC.y - 150} ${YC.x},${YC.y - 70}`} fill="none" stroke={MAG} strokeWidth={4} strokeDasharray="10 8" opacity={0.8} /> : null}
      </Svg>
      {ph1 ? <Tick x={YC.x + SW / 2 + 36} y={YC.y - SH / 2} o={fi('14.40s', 10)} /> : null}
      <Lbl x={XC.x - 380} y={XC.y + 90} s={28} c={MAG} italic o={ph1 ? fi('12.88s', 10, 10) : 0}>z in x's place</Lbl>
      {ph2 ? <Lbl x={YC.x + 150} y={YC.y + 90} s={28} c={MAG} italic o={fi('20.80s', 10, 10)}>z in y's place</Lbl> : null}
      {ph2 ? <Tick x={XC.x - SW / 2 - 36} y={XC.y - SH / 2} o={fi('20.80s', 10, 10)} /> : null}
      {/* phase 3: the lens */}
      {ph3 && lensIn > 0 ? (
        <>
          <Svg>
            <g opacity={Math.min(1, lensIn * 1.5)} transform={`translate(${lx},${ly}) scale(${0.8 + 0.2 * lensIn})`}>
              <circle r={122} fill="none" stroke={C.text} strokeWidth={6} />
              <line x1={88} y1={88} x2={170} y2={170} stroke={C.text} strokeWidth={14} strokeLinecap="round" />
            </g>
          </Svg>
          {getV > 0 ? <VChip x={XC.x - 230} y={XC.y - 160 - 60 * getV} c={C.gold} s={40} o={Math.min(1, getV * 2) * fo('31.52s', 10)}>x</VChip> : null}
          <Lbl x={XC.x - 360} y={XC.y - 244} s={36} c={C.gold} w={800} o={fi('27.36s', 10)}>get</Lbl>
          <Svg>
            <Arrow x1={XC.x - 150} y1={XC.y - 120} x2={XC.x - 230} y2={XC.y - 180} at="27.36s" color={C.gold} w={4} />
            <Arrow x1={XC.x + 230} y1={XC.y - 200} x2={XC.x + 140} y2={XC.y - 110} at="31.52s" color={MAG} w={5} />
          </Svg>
          {S.on('31.52s') ? <VChip x={XC.x + 250} y={XC.y - 240} c={MAG} s={40} o={fi('31.52s', 10)}>x'</VChip> : null}
          <Lbl x={XC.x + 310} y={XC.y - 264} s={36} c={MAG} w={800} o={fi('31.52s', 10)}>put</Lbl>
          <Lbl x={1260} y={260} s={32} c={C.text} w={700} o={fi('22.64s', 12)}>a lens</Lbl>
          <Lbl x={1260} y={310} s={28} c={C.dim} width={560} o={fi('26.24s', 12)} style={{whiteSpace: 'normal'}}><span style={{color: C.gold}}>get</span> reads a view of the data; <span style={{color: MAG}}>put</span> writes a changed view back</Lbl>
          {S.on('38.24s') ? <VChip x={(XC.x + YC.x) / 2} y={FY + FH - 10} c={C.slate} s={34} o={fi('38.24s', 10)}>b</VChip> : null}
          <Lbl x={(XC.x + YC.x) / 2 + 50} y={FY + FH - 30} s={30} c={C.slate} italic o={fi('38.24s', 10, 4)}>decided at run time</Lbl>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S2-4 The caller
const TEST = `def choose_test : Result Unit := do
  let (z, choose_back) ← choose true 0#i32 0#i32
  let z1 ← z + 1#i32
  massert (z1 = 1#i32)
  let (x, y) := choose_back z1
  massert (x = 1#i32)
  massert (y = 0#i32)`;
export const F10: React.FC = () => {
  const {S, fi, fo} = useF();
  const CX = 420, CY = 250, s = 32;
  const g = cg(CX, CY, s);
  const LN = TEST.split('\n');
  // which line is lit (1-based as in the outline)
  let cur = 0;
  [['5.28s', 2], ['11.52s', 3], ['13.04s', 4], ['16.16s', 5], ['28.96s', 6], ['30.16s', 7], ['35.76s', 5]].forEach(([k, l]) => { if (S.on(k as string)) cur = l as number; });
  const magLine = S.on('20.80s');
  const VX = 1470;
  const rustRowO = fi('18.32s', 10) * fo('32.80s', 14);
  const cb = idx(LN[1], 'choose_back');
  return (
    <>
      <H color={MAG} at="0.00s">The caller</H>
      <In at="0.48s" x={0} y={0} from="up">
        <KCard x={CX} y={CY} w={1020} s={s} title="Lean · the translated test for choose" code={TEST}
          op={i => (S.on('5.28s') ? 1 : 0.45)} lit={i => i + 1 === cur ? 1 : 0} litC={i => (i === 4 && magLine) ? MAG : C.gold}
          spans={magLine ? [{l: 4, a: 2, b: LN[4].length, c: MAG}] : []} />
      </In>
      <Mark g={g} l={1} a={cb} b={cb + 11} c={MAG} kind="under" o={fi('9.44s', 10)} />
      {/* values in this run */}
      <In at="0.48s" x={VX} y={CY} w={360} from="fade">
        <div style={{...txt(28, 700, C.dim)}}>values in this run</div>
        <div style={{height: 2, background: rgba(C.line, 1), marginTop: 8}} />
      </In>
      <Lbl x={VX} y={g.line(1) + 4} s={34} mono c={C.text} w={700} o={fi('7.76s', 10)}>z = 0</Lbl>
      <Lbl x={VX} y={g.line(2) + 4} s={34} mono c={C.text} w={700} o={fi('11.52s', 10)}>z1 = 1</Lbl>
      <Lbl x={VX} y={g.line(4) + 4} s={34} mono c={MAG} w={700} o={fi('25.20s', 10)}>(x, y) = (1, 0)</Lbl>
      <Tick x={g.col(LN[3].length + 1.5)} y={g.mid(3)} o={fi('13.04s', 10)} s={34} />
      <Tick x={g.col(LN[5].length + 1.5)} y={g.mid(5)} o={fi('28.96s', 10)} s={34} />
      <Tick x={g.col(LN[6].length + 1.5)} y={g.mid(6)} o={fi('30.16s', 10)} s={34} />
      {/* the Rust lane */}
      {S.on('18.32s') ? (
        <div style={{position: 'absolute', left: 100, top: CY, width: 300, height: cardH(s, 7), opacity: fi('18.32s', 12), borderRadius: 16, background: rgba(P.rust, 0.07), border: `2px solid ${rgba(P.rust, 0.45)}`}}>
          <div style={{position: 'absolute', left: 18, top: 10, ...txt(26, 700, P.rust)}}>Rust</div>
          <div style={{position: 'absolute', left: 14, right: 14, top: g.line(4) - CY + 4, height: g.lh - 8, borderRadius: 8, border: `2.5px dashed ${P.rust}`, opacity: rustRowO / Math.max(0.01, fi('18.32s', 12))}} />
          <div style={{position: 'absolute', left: 14, right: 10, top: g.line(5) - CY + 6, ...txt(24, 600, P.rust), whiteSpace: 'normal', fontStyle: 'italic', opacity: rustRowO / Math.max(0.01, fi('18.32s', 12))}}>nothing written here in Rust</div>
        </div>
      ) : null}
      <Lbl x={CX} y={CY + cardH(s, 7) + 40} s={34} c={C.text} w={600} width={1400} o={fi('32.80s', 12)}>The borrow has disappeared from the code; <span style={{color: MAG}}>its effect is spelled out.</span></Lbl>
    </>
  );
};

// ================================================================ S2-5 Pause: choose false
export const F11: React.FC = () => {
  const {S, fi} = useF();
  const XS = {x: 260, y: 690}, YS = {x: 560, y: 690}, SW = 180, SH = 120;
  const drop = S.on('17.97s') ? S.ease('17.97s', 20) : 0;
  const lift7 = S.on('15.73s') ? S.ease('15.73s', 18) : 0;
  return (
    <>
      <H color={MAG} at="0.00s">Your turn</H>
      <In at="0.40s" x={100} y={250} w={1300} h={330} from="up">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 24, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.07), padding: '34px 44px'}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 28}}>
            <span style={txt(56, 700, C.gold, true)}>choose false 3 7</span>
            <span style={{...txt(36, 600, C.dim), fontStyle: 'italic'}}>gives (z, back)</span>
          </div>
          <div style={{...txt(40, 700, C.text), marginTop: 34, opacity: fi('4.64s', 10)}}>What is <span style={{fontFamily: MONOF, color: C.gold}}>z</span>?</div>
          <div style={{...txt(40, 700, C.text), marginTop: 14, opacity: fi('6.56s', 10)}}>What is <span style={{fontFamily: MONOF, color: MAG}}>back 10</span>?</div>
        </div>
      </In>
      <Ring x={1760} y={190} />
      {S.on('s1') ? (
        <>
          <Slot x={XS.x} y={XS.y} w={SW} h={SH} label="x" c={C.slate} o={fi('s1', 10)}><span style={txt(56, 800, C.text, true)}>3</span></Slot>
          <Slot x={YS.x} y={YS.y} w={SW} h={SH} label="y" c={C.slate} o={fi('s1', 10)} glow={fi('13.65s', 10)}><span style={txt(56, 800, drop >= 1 ? MAG : C.text, true)}>{drop >= 1 ? '10' : lift7 > 0.4 ? '' : '7'}</span></Slot>
          <Lbl x={YS.x + SW + 20} y={YS.y - 40} s={28} c={P.rust} w={700} italic o={fi('13.65s', 10)}>borrowed</Lbl>
          {lift7 > 0 ? <VChip x={lerp(YS.x + SW / 2, 1100, lift7)} y={lerp(YS.y + SH / 2, YS.y - 20, lift7)} c={C.gold} s={44}>{lift7 > 0.6 ? 'z = 7' : '7'}</VChip> : null}
          {S.on('17.97s') && drop < 1 ? <VChip x={lerp(1000, YS.x + SW / 2, drop)} y={lerp(YS.y + 230, YS.y + SH / 2, drop) - Math.sin(Math.PI * drop) * 120} c={MAG} s={44}>10</VChip> : null}
          <Svg>{S.on('17.97s') ? <path d={`M1000,${YS.y + 230} Q${(1000 + YS.x + SW / 2) / 2},${YS.y + 260} ${YS.x + SW / 2},${YS.y + SH + 6}`} fill="none" stroke={MAG} strokeWidth={4} strokeDasharray="10 8" opacity={0.8 * fi('17.97s', 8)} /> : null}</Svg>
          <Lbl x={1000} y={YS.y + 270} center width={300} s={30} c={MAG} w={700} o={fi('17.97s', 8)}>back 10</Lbl>
          <Tick x={XS.x + SW / 2} y={XS.y + SH + 34} o={fi('20.29s', 10)} />
          <In at="21.89s" x={1260} y={YS.y + 10} w={500} from="pop">
            <div style={{display: 'inline-block', padding: '16px 34px', borderRadius: 20, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), ...txt(60, 800, C.gold, true)}}>(3, 10)</div>
          </In>
        </>
      ) : null}
    </>
  );
};
