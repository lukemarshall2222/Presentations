// Section 5, loop invariants: S5-1 (spike tape), S5-2 (the rewrite, evolve), S5-3 (two follow spots),
// S5-4 (too weak, too strong), S5-5 (pause: the house curtain, flannel), S5-6 (cue lamps, counterweight),
// S5-7 (continuity snapshots), S5-8 (dust sheets; stand-ins compose).
import React from 'react';
import {evolve} from '@remotion/effects/evolve';
import {flannel} from '@remotion/effects/flannel';
import {C, FONT, MONO, rgba, useS, In, T, Ring, Svg, Arrow} from '../kit';
import {CodeCard, Stamp, Ln, Mark, Contract, TimeChip} from '../kani';
import {Fx, Illus} from '../fx';
import {Revolve, ZChip, Out, Cap, Ask, Lbl, Tick, mix, bell, cl01} from '../motifs';
type K = string | number;

/** Screen point on a revolve's floor at angle a (deg) and radius factor k. */
const rp = (x: number, y: number, r: number, a: number, k = 1.1) => [x + r * k * Math.cos(a * Math.PI / 180), y + 0.42 * r * k * Math.sin(a * Math.PI / 180)];
const lmid = (y: number, s: number, i: number, fac?: number[]) => {
  const lh = s * 1.45;
  let acc = y + s * 0.5;
  for (let k = 0; k < i; k++) acc += lh * (fac ? fac[k] ?? 1 : 1);
  return acc + lh / 2;
};
const Chip2: React.FC<{c?: string; s?: number; children: React.ReactNode; solid?: boolean}> = ({c = C.violet, s = 26, children, solid}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontSize: s, fontWeight: 700, color: solid ? C.bg : c, background: solid ? c : rgba(c, 0.14), border: `2px solid ${c}`, borderRadius: 10, padding: '3px 12px', whiteSpace: 'nowrap'}}>{children}</span>
);

// ---------------------------------------------------------------- S5-1 · Putting an invariant on
export const F16: React.FC = () => {
  const S = useS();
  const s = 24, X = 100, Y = 150;
  const fF = S.ease('25.76s', 14);
  const lines: Ln[] = [
    {t: '#![feature(stmt_expr_attributes)]', at: '25.76s', c: C.dim},
    {t: '#![feature(proc_macro_hygiene)]', at: '25.76s', c: C.dim},
    {t: '', at: '25.76s'},
    {t: '#[kani::proof]', m: 'h'},
    {t: 'fn simple_loop_with_loop_contracts() {', m: 'h'},
    {t: '    let mut x: u64 = kani::any_where(|i| *i >= 1);', m: 'h'},
    {t: ''},
    {t: '    #[kani::loop_invariant(x >= 1)]', m: 'k', at: '4.60s', c: C.violet},
    {t: '    while x > 1 {', m: 'c'},
    {t: '        x = x - 1;', m: 'c'},
    {t: '    }', m: 'c'},
    {t: ''},
    {t: '    assert!(x == 1);', m: 'h'},
    {t: '}', m: 'h'},
  ];
  const fac = lines.map(l => (typeof l === 'object' && l.at !== undefined ? S.ease(l.at, 12) : 1));
  const yA = lmid(Y, s, 7, fac);
  const RX = 1420, RY = 380, R = 250;
  const [tx, ty] = rp(RX, RY, R, 28, 1.12);
  const tape = S.ease('4.60s', 30);
  const grey = S.ease('38.40s', 20);
  const spin = S.on('40.40s') ? Math.pow(S.f - S.at('40.40s'), 1.5) * 1.6 : 0;
  const turn = 360 * S.ease('15.76s', 40);
  const passGlow = S.on('15.76s') ? bell(S.lin('15.76s', 40, 10)) : 0;
  const path = `M ${X + 620} ${yA} L 960 ${yA} C 1040 ${yA}, 1000 700, 1100 700 L 1560 700 C 1660 700, ${tx} 620, ${tx} ${ty + 6}`;
  const chips = [['while', '17.28s'], ['loop', '18.40s'], ['for', '19.44s']];
  return (
    <>
      <CodeCard x={X} y={Y} w={850} s={s} gut lines={lines} hl={[{at: '4.60s', a: 8, b: 8, c: C.violet, until: 's1'}]} />
      <Lbl x={X + 560} y={lmid(Y, s, 0, fac) - 14} at="25.76s" d={8} s={24} c={C.dim} it>needed on a single file</Lbl>
      <Revolve x={RX} y={RY} r={R} rot={turn + spin} mark={tape > 0.95 ? 1 : 0} pen={S.sp('11.20s', 0)} label="x >= 1" grey={grey} lit={0} counter={S.on('40.40s') ? `unrolled turns: ${Math.floor(spin / 360 * 3 + 1).toLocaleString('en-US')}` : undefined} />
      <Illus x={1660} y={150} />
      {/* the tape run from the attribute to the revolve's edge */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        {tape > 0 ? <path d={path} fill="none" stroke={grey > 0 ? rgba(C.slate, 0.8) : rgba(C.violet, 0.85)} strokeWidth={14} strokeLinecap="round" strokeDasharray="2200" strokeDashoffset={2200 * (1 - tape)} style={{filter: passGlow > 0 ? `drop-shadow(0 0 ${16 * passGlow}px ${C.violet})` : undefined}} /> : null}
      </svg>
      {S.on('7.20s') ? (
        <div style={{position: 'absolute', left: 1130, top: 640, opacity: S.lin('7.20s', 10)}}>
          <Chip2 c={grey > 0.5 ? C.slate : C.violet} s={28}>{S.on('11.20s') ? 'x >= 1' : 'cond'}</Chip2>
        </div>
      ) : null}
      {chips.map(([t, k], i) => S.on(k) ? <div key={t} style={{position: 'absolute', left: 1300 + i * 110, top: 642, opacity: S.lin(k, 8) * (1 - 0.6 * grey), transform: `translateY(${(1 - S.ease(k, 10)) * -30}px)`}}><Chip2 c={C.teal} s={22}>{t}</Chip2></div> : null)}
      {S.on('21.12s') ? [0, 1].map(i => (
        <div key={i} style={{position: 'absolute', left: 1100, top: 730 + i * 50, opacity: S.lin('21.12s', 10, i * 8) * (1 - 0.6 * grey), display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{width: 440, height: 12, borderRadius: 6, background: rgba(C.violet, 0.75)}} />
          <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.violet}}>{['&& inv 2', '&& inv 3'][i]}</span>
        </div>
      )) : null}
      <Lbl x={1100} y={840} at="21.12s" d={14} s={24} c={C.violet} it>several invariants: all must hold</Lbl>
      {/* the ghost copy without the feature lines */}
      <Out x={X} y={690} w={850} s={22} at="30.48s" out="32.00s" border={rgba(C.red, 0.6)} rows={[{t: 'error[E0658]: attributes on expressions are experimental', c: C.red}]} />
      <In at="s3" x={X} y={760} from="fade">
        <div style={{boxSizing: 'border-box', whiteSpace: 'nowrap', borderRadius: 12, background: '#0b0c10', border: `2px solid ${C.line}`, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 12}}>
          <span style={{fontFamily: MONO, fontSize: 24, color: C.text}}><span style={{color: C.green}}>$ </span>kani simple_loop_with_loop_contracts.rs</span>
          {S.on('33.68s') ? <div style={{opacity: 1 - S.lin('35.84s', 10), transform: `translateY(${-50 * S.ease('35.84s', 14)}px) scale(${0.7 + 0.3 * S.sp('33.68s')})`}}><ZChip t="-Z loop-contracts" s={24} /></div> : null}
        </div>
      </In>
      <Lbl x={X} y={840} at="38.40s" s={28} c={C.dim}>no flag: no error, the invariant is ignored</Lbl>
      <Lbl x={X} y={884} at="40.40s" s={28} c={C.dim}>…and the loop is unrolled, forever</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S5-2 · How Kani uses it
const REWRITE = [
  'assert!(x >= 1); // base case',
  'x = kani::any();',
  'kani::assume(x >= 1);',
  'if x > 1 {',
  '    x = x - 1;',
  '    assert!(x >= 1); // inductive step',
  '    kani::assume(false);',
  '}',
  'assert!(x == 1); // after the loop: x <= 1 && x >= 1',
];
export const F17: React.FC = () => {
  const S = useS();
  const RX = 1540, RY = 300, R = 190;
  const t0 = S.at('4.24s'), win = 72;
  const ev = cl01((S.f - t0) / win);
  const evOn = S.f >= t0 && S.f < t0 + win;
  const s = 27, CX = 300, CY = 430, CW = 920;
  const blur = S.on('14.96s') ? bell(S.lin('14.96s', 40)) : 0;
  const rot = S.on('28.32s') ? 137 + 45 * S.ease('28.32s', 20) : S.on('14.96s') ? 137 * S.ease('14.96s', 40) + 720 * bell(S.lin('14.96s', 40)) * 0 : 0;
  const ticks = S.on('30.56s') ? 2 : S.on('9.60s') ? 1 : 0;
  const black = S.ease('34.80s', 14);
  const hl = [{at: '9.60s', a: 1, b: 1, c: C.violet, until: '14.96s'}, {at: '18.00s', a: 2, b: 2, c: C.violet}, {at: '19.28s', a: 3, b: 3, c: C.gold}, {at: '28.32s', a: 4, b: 5, c: C.blue}, {at: '30.56s', a: 6, b: 6, c: C.violet}, {at: '34.80s', a: 0, b: 0}];
  const card = (
    <CodeCard x={0} y={0} w={CW} s={s} lines={REWRITE.map((t, i) => ({t, c: i === 6 && black > 0 ? C.gold : undefined}))} hl={hl} />
  );
  return (
    <>
      <CodeCard x={100} y={160} w={600} s={22} gut title="the loop" lines={[
        {t: '#[kani::loop_invariant(x >= 1)]', m: 'k', c: C.violet}, {t: 'while x > 1 {', m: 'c'}, {t: '    x = x - 1;', m: 'c'}, {t: '}', m: 'c'}, {t: 'assert!(x == 1);', m: 'h'},
      ]} />
      <Revolve x={RX} y={RY} r={R} rot={rot} mark={1} pen={1} label="x >= 1" ticks={ticks} blur={blur} lit={S.on('19.28s') ? S.lin('19.28s', 10) : 0}
        counter={S.on('14.96s') ? 'turn: ?' : 'turn: 0 (start)'} o={1} />
      {S.on('18.00s') ? <div style={{position: 'absolute', left: RX - 30, top: RY - 34, fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.violet, opacity: S.lin('18.00s', 10) * (1 - S.lin('28.32s', 10))}}>x = ?</div> : null}
      {S.on('25.12s') && !S.on('28.32s') ? <div style={{position: 'absolute', left: RX - R - 30, top: RY - 140, width: 2 * R + 60, height: 260, background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.6), rgba(0,0,0,0.2) 70%, transparent)', opacity: S.lin('25.12s', 10), pointerEvents: 'none'}} /> : null}
      <Illus x={1660} y={110} />
      <Lbl x={RX - 220} y={RY + 190} at="13.12s" s={26} c={C.violet}>base case: before the first turn</Lbl>
      <Lbl x={RX - 220} y={RY + 230} at="32.32s" s={26} c={C.violet}>inductive step: lands back on the mark</Lbl>
      {/* the rewrite, revealed top to bottom as Kani writes it */}
      {S.on('4.24s') ? (
        <Fx x={CX} y={CY} w={CW} h={9 * s * 1.45 + s + 8} effects={evOn ? [evolve({progress: ev, direction: 'top', feather: 0.12})] : []}>{card}</Fx>
      ) : null}
      {S.on('4.24s') ? <Lbl x={CX} y={CY - 44} at="4.24s" s={26} c={C.dim} it>what Kani checks instead (illustration)</Lbl> : null}
      {black > 0 ? <div style={{position: 'absolute', left: CX + 2, top: CY + s * 0.5 + s * 1.45 * 3, width: CW - 4, height: s * 1.45 * 5, background: `rgba(5,6,8,${0.82 * black})`, borderRadius: 4}}>
        <div style={{position: 'absolute', left: s * 0.8, top: s * 1.45 * 3, fontFamily: MONO, fontSize: s, lineHeight: `${s * 1.45}px`, whiteSpace: 'pre', color: C.gold, fontWeight: 700}}>{'    kani::assume(false);'}</div>
        <div style={{position: 'absolute', right: 20, top: 8, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.gold, opacity: black}}>this path stops here</div>
      </div> : null}
      {[[0, 0], [1, 2], [3, 7]].map(([a, b], i) => S.on('7.44s', i * 6) ? (
        <div key={i} style={{position: 'absolute', left: CX - 56, top: CY + s * 0.5 + s * 1.45 * a + 2, height: s * 1.45 * (b - a + 1) - 4, width: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: `4px solid ${C.violet}`, opacity: S.lin('7.44s', 8, i * 6)}}>
          <div style={{width: 34, height: 34, borderRadius: 17, background: C.violet, color: C.bg, fontFamily: MONO, fontWeight: 800, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
        </div>
      ) : null)}
      <Cap at="40.56s" y={900} s={34}>one turn, from anywhere the flag holds, lands where it holds</Cap>
    </>
  );
};

// ---------------------------------------------------------------- the two follow spots on a row of marks
const Spots: React.FC<{x: number; y: number; step: number; n?: number; left: number; right: number; squeeze: number; lit1?: number; flood?: number; zero?: number; s?: number; tape?: [number, number] | null}> = ({x, y, step, n = 5, left, right, squeeze, lit1 = 0, flood = 0, zero = 0, s = 1, tape = null}) => {
  const mx = (v: number) => x + v * step;
  const LX = mx(0) - step * 0.3, RXp = mx(n - 1) + step * 0.3, LY = y - 300 * s;
  const lspan = [mix(mx(0) - step * 0.4, mx(1) - step * 0.35, squeeze), mx(1) + step * 0.35];
  const rspan = [mx(1) - step * 0.35, mix(mx(n - 1) + step * 0.4, mx(1) + step * 0.35, squeeze)];
  const fspan = [mx(0) - step * 0.45, mx(n - 1) + step * 0.45];
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
      {tape ? <rect x={mx(tape[0]) - step * 0.45} y={y + 18 * s} width={mx(tape[1]) - mx(tape[0]) + step * 0.9} height={14 * s} rx={5} fill={rgba(C.violet, 0.7)} /> : null}
      {left > 0 ? <polygon points={`${LX},${LY} ${lspan[0]},${y + 30 * s} ${lspan[1]},${y + 30 * s}`} fill={rgba('#fff3c4', 0.18 * left)} /> : null}
      {right > 0 && flood === 0 ? <polygon points={`${RXp},${LY} ${rspan[0]},${y + 30 * s} ${rspan[1]},${y + 30 * s}`} fill={rgba('#fff3c4', 0.18 * right)} /> : null}
      {flood > 0 ? <polygon points={`${RXp},${LY} ${fspan[0]},${y + 30 * s} ${fspan[1]},${y + 30 * s}`} fill={rgba('#fff3c4', 0.18 * flood)} /> : null}
      <circle cx={LX} cy={LY} r={16 * s} fill={left > 0 ? '#fff3c4' : '#3a404d'} />
      <circle cx={RXp} cy={LY} r={16 * s} fill={right > 0 || flood > 0 ? '#fff3c4' : '#3a404d'} />
      {Array.from({length: n}, (_, v) => {
        const isLit = (v <= 1 && left > 0) || (v >= 1 && right > 0) || flood > 0;
        const dbl = v === 1 && lit1 > 0;
        const red = v === 0 && zero > 0;
        return (
          <g key={v}>
            <rect x={mx(v) - 34 * s} y={y - 6 * s} width={68 * s} height={16 * s} rx={4} fill={red ? rgba(C.red, 0.7) : dbl ? '#fff3c4' : isLit ? rgba('#fff3c4', 0.45) : '#3a404d'} />
            <text x={mx(v)} y={y - 18 * s} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32 * s} fill={red ? C.red : dbl ? C.text : isLit ? C.text : C.dim}>{v}</text>
          </g>
        );
      })}
      <text x={mx(n - 1) + step * 0.6} y={y - 18 * s} fontFamily={MONO} fontSize={30 * s} fill={C.dim}>…</text>
    </svg>
  );
};

// ---------------------------------------------------------------- S5-3 · The way out
export const F18: React.FC = () => {
  const S = useS();
  const RX = 470, RY = 330, R = 220;
  const MX = 1150, MY = 560, ST = 140;
  return (
    <>
      <Revolve x={RX} y={RY} r={R} mark={1} pen={1} label="x >= 1" />
      <Illus x={1660} y={110} />
      {/* the exit and its path */}
      {S.on('2.96s') ? (
        <>
          <div style={{position: 'absolute', left: 760, top: 400, padding: '4px 14px', borderRadius: 6, background: '#0d3b22', border: `3px solid ${C.green}`, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.green, opacity: S.lin('2.96s', 10), boxShadow: `0 0 24px ${rgba(C.green, 0.5)}`}}>EXIT</div>
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
            <path d={`M 720 470 C 900 520, 1000 580, ${MX - 100} 580 L 1820 580`} stroke={rgba(C.slate, 0.5)} strokeWidth={44} fill="none" strokeDasharray="1400" strokeDashoffset={1400 * (1 - S.ease('2.96s', 24))} />
          </svg>
          <Lbl x={780} y={355} at="2.96s" s={24} c={C.dim}>the guard fails: out of the loop</Lbl>
        </>
      ) : null}
      {S.on('4.24s') ? <Spots x={MX} y={MY} step={ST} left={S.lin('5.52s', 10)} right={S.lin('9.04s', 10)} squeeze={S.ease('13.28s', 20)} lit1={S.on('13.28s', 18) ? 1 : 0} /> : null}
      <Lbl x={MX - 160} y={MY - 380} at="5.52s" s={28} c={C.text}>guard failed: x {'<='} 1</Lbl>
      <Lbl x={MX + 420} y={MY - 380} at="9.04s" s={28} c={C.violet}>invariant: x {'>='} 1</Lbl>
      <In at="14.24s" x={MX + ST - 70} y={MY + 34} from="pop"><Chip2 c={C.text} s={30} solid>x == 1</Chip2></In>
      <In at="16.12s" x={MX + ST - 120} y={MY + 100} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}><span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>assert!(x == 1)</span><div style={{position: 'relative', width: 44, height: 44}}><Mark x={0} y={0} s={44} kind="ok" at="16.12s" /></div></div>
      </In>
      <Out x={100} y={600} w={900} s={22} at="19.52s" rows={[
        {t: 'Check 10: simple_loop_with_loop_contracts.loop_invariant_base.1', hl: '22.40s'},
        {t: '     - Status: SUCCESS', hl: '22.40s'},
        {t: '…'},
        {t: 'Check 14: simple_loop_with_loop_contracts.loop_invariant_step.1', hl: '24.24s'},
        {t: '     - Status: SUCCESS', hl: '24.24s'},
        {t: '…'},
        {t: 'Check 17: simple_loop_with_loop_contracts.assertion.2', hl: '25.88s'},
        {t: '     - Status: SUCCESS', hl: '25.88s'},
        {t: '     - Description: "assertion failed: x == 1"', hl: '25.88s'},
        {t: '…'},
        {t: ' ** 0 of 56 failed', at: '27.52s'},
      ]} />
      <Stamp x={1180} y={780} ok at="27.52s" s={28} />
      <In at="29.96s" x={1180} y={880} from="pop"><Chip2 c={C.violet} s={30}>base</Chip2></In>
      <In at="30.40s" x={1640} y={880} from="pop"><Chip2 c={C.violet} s={30}>step</Chip2></In>
      <In at="34.56s" x={1330} y={872} from="pop"><T s={44} w={800} c={C.text}>induction</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S5-4 · Too weak, too strong
export const F19: React.FC = () => {
  const S = useS();
  const L = {x: 470, y: 300}, Rr = {x: 1430, y: 300}, R = 160;
  const spread = S.ease('7.68s', 24);
  const shrink = S.ease('21.68s', 20);
  const chipV = S.on('29.60s') ? 1 : S.on('28.80s') ? 2 - S.ease('28.80s', 20) : 2;
  const fallen = S.on('29.60s', 8) ? 1 : 0;
  const TY = 560, ST = 100;
  return (
    <>
      {/* left: loop_invariant(true): the tape spreads over the whole stage */}
      {spread > 0 ? <div style={{position: 'absolute', left: L.x - R * 1.25 * spread, top: L.y - 0.42 * R * 1.25 * spread, width: 2.5 * R * spread, height: 2 * 0.42 * R * 1.25 * spread, borderRadius: '50%', background: rgba(C.violet, 0.35)}} /> : null}
      <Revolve x={L.x} y={L.y} r={R} mark={1} pen={1} label="true" markW={1 + 4 * spread} />
      <Revolve x={Rr.x} y={Rr.y} r={R} mark={1} pen={1} label="x > 1" grey={fallen} />
      <Lbl x={L.x - 200} y={150} s={30} c={C.violet}>loop_invariant(true)</Lbl>
      <Lbl x={Rr.x - 200} y={150} s={30} c={C.violet}>loop_invariant(x {'>'} 1)</Lbl>
      <Illus x={1660} y={110} />
      <Tick x={L.x + 190} y={L.y + 40} at="10.24s" label="base" c={C.green} s={38} />
      <Tick x={L.x + 190} y={L.y + 88} at="10.24s" d={6} label="step" c={C.green} s={38} />
      {/* the exit, small: marks and spots (callback); for true, the invariant's spot floods everything */}
      {S.on('13.60s') ? <div style={{position: 'absolute', inset: 0, opacity: S.lin('13.60s', 10)}}><Spots x={L.x - 200} y={TY} step={ST} s={0.7} left={1} right={0} flood={1} squeeze={0} zero={S.on('17.84s') ? 1 : 0} /></div> : null}
      <Lbl x={L.x - 230} y={TY + 30} at="17.84s" s={24} c={C.red}>0 fits "not above 1"</Lbl>
      <Out x={100} y={640} w={800} s={22} at="20.08s" border={rgba(C.red, 0.5)} rows={[
        {t: 'Check 17: weak.assertion.2'}, {t: '     - Status: FAILURE'}, {t: '     - Description: "assertion failed: x == 1"'}, {t: ' ** 1 of 44 failed'},
      ]} />
      {/* right: loop_invariant(x > 1): a narrow strip covering only 2 and above */}
      {S.on('21.68s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('21.68s', 10)}}>
          <Spots x={Rr.x - 200} y={TY} step={ST} s={0.7} left={0} right={0} squeeze={0} tape={[mix(0, 2, shrink), 4]} />
        </div>
      ) : null}
      {S.on('26.48s') ? (
        <div style={{position: 'absolute', left: Rr.x - 200 + chipV * ST - 40, top: TY - 90 - 40 * bell(S.lin('28.80s', 24)), opacity: S.lin('26.48s', 8)}}><Chip2 c={C.violet} s={28} solid>x</Chip2></div>
      ) : null}
      <Lbl x={Rr.x - 120} y={TY + 36} at="29.60s" s={24} c={C.red}>1: off the tape</Lbl>
      <Out x={920} y={640} w={900} s={22} at="32.88s" border={rgba(C.red, 0.5)} rows={[
        {t: 'Check 6: strong.loop_invariant_step.1'}, {t: '     - Status: FAILURE'}, {t: '     - Description: "Check invariant after step for loop strong.0"'},
      ]} />
      {/* the cue sheet of symptoms, and three pieces of advice */}
      {S.on('34.88s') ? (
        <div style={{position: 'absolute', left: 360, top: 802, width: 1200, opacity: S.lin('34.88s', 10), transform: `translateY(${(1 - S.ease('34.88s', 16)) * 60}px)`, background: '#efe7d4', borderRadius: 8, padding: '10px 26px', boxSizing: 'border-box', boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}}>
          {[['39.44s', 'the assertion after the loop fails ⇒ too weak'], ['42.00s', 'the base fails ⇒ too strong'], ['44.96s', 'the step fails ⇒ either']].map(([k, t]) => (
            <div key={k} style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: '#2a2520', height: 38, opacity: S.lin(k, 10)}}>{S.on(k) ? t : ''}</div>
          ))}
        </div>
      ) : null}
      {S.on('s4') ? <div style={{position: 'absolute', inset: 0, background: 'rgba(22,24,29,0.0)'}} /> : null}
      {[['47.04s', 'start from what you need after the loop'], ['48.84s', 'add the bounds'], ['51.84s', 'add how the variables relate']].map(([k, t], i) => (
        <In key={k} at={k} x={[100, 840, 1260][i]} y={950} from="up"><span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.teal, border: `2px solid ${C.teal}`, borderRadius: 999, padding: '4px 16px', background: rgba(C.teal, 0.12), whiteSpace: 'nowrap'}}>{t}</span></In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S5-5 · Pause: the loop that never ends
export const F20: React.FC = () => {
  const S = useS();
  const RX = 1260, RY = 470, R = 240;
  const rot = 360 * S.ease('7.52s', 36) + (S.on('27.96s') ? 360 * S.ease('27.96s', 36) : 0);
  // the house curtain: drops on "prove", closes on "never"
  const drop = 0.62 * S.ease('35.24s', 40) + 0.38 * S.ease('39.24s', 30);
  const curOn = S.on('35.24s');
  const CX = 960, CY = 240, CW = 860, CH = 500;
  const hem = CY + CH * drop;
  return (
    <>
      <CodeCard x={100} y={160} w={800} s={26} gut lines={[
        {t: '#[kani::loop_invariant(x >= 1)]', m: 'k', c: C.violet},
        {t: 'while x > 1 {', m: 'c'},
        {t: '    x = x - 1;', m: 'c', out: '3.76s'},
        {t: '    x = x; // forgot: x = x - 1;', m: 'c', at: '3.76s'},
        {t: '}', m: 'c'},
        {t: 'assert!(x == 1);', m: 'h'},
      ]} marks={[{at: '1.84s', line: 3, a: 4, b: 14, c: C.red, out: '3.76s'}]} />
      <Revolve x={RX} y={RY} r={R} rot={rot} mark={1} pen={1} label="x >= 1" body={S.on('3.76s') ? 'x = x' : 'x = x - 1'} lit={S.on('8.80s') ? 0.5 * S.lin('8.80s', 10) : 0} />
      <Illus x={1000} y={160} />
      <Ask at="12.80s" out="s2" x={100} y={560} w={820} s={40}>For any x {'>'} 1 this loop never ends. What does Kani report?</Ask>
      <Stamp x={100} y={560} ok at="s2" s={30} />
      <Out x={100} y={650} w={800} s={22} at="18.80s" rows={[
        {t: 'Check 16: forgot_the_decrement.assertion.1'}, {t: '     - Status: SUCCESS'}, {t: '     - Description: "assertion failed: x == 1"'}, {t: '…'}, {t: ' ** 0 of 55 failed'},
      ]} />
      {/* the curtain, woven by flannel, over the revolve */}
      {curOn ? (
        <Fx x={CX} y={CY} w={CW} h={CH} effects={[flannel({amount: 0.9, size: 34, softness: 1, baseColor: '#8a1d2a', stripeColor: '#3a0a12'})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: CH * drop, background: `repeating-linear-gradient(90deg, #555 0px, #bbb 40px, #555 80px)`, borderRadius: '0 0 10px 10px'}} />
        </Fx>
      ) : null}
      {curOn && S.on('39.24s') ? <div style={{position: 'absolute', left: CX + CW / 2 - 60, top: hem - 44, fontFamily: MONO, fontSize: 26, color: rgba(C.slate, 0.8), opacity: S.lin('39.24s', 20, 20)}}>turn {Math.floor(1 + (S.f - S.at('39.24s')) * 7).toLocaleString('en-US')}…</div> : null}
      <Cap at="42.20s" x={CX + 40} w={CW - 80} y={CY + 180} s={40} c="#f6e7d0">partial correctness: if the loop ends, x is 1</Cap>
      {/* in front of the curtain: the three checks, all green */}
      <div style={{position: 'absolute', left: 100, top: 900, display: 'flex', gap: 24}}>
        {[['25.96s', 'base holds'], ['27.96s', 'one turn keeps x >= 1'], ['32.76s', 'the way out: x == 1']].map(([k, t]) => S.on(k) ? (
          <div key={k} style={{display: 'flex', alignItems: 'center', gap: 10, opacity: S.lin(k, 10), padding: '6px 16px', borderRadius: 12, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.12)}}>
            <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.violet}}>✓</span>
            <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>{t}</span>
          </div>
        ) : null)}
      </div>
      {S.on('32.76s') ? (
        <svg style={{position: 'absolute', left: 1500, top: 860}} width={300} height={130}>
          <polygon points="40,10 120,110 160,110" fill={rgba('#fff3c4', 0.25)} />
          <polygon points="260,10 120,110 160,110" fill={rgba('#fff3c4', 0.25)} />
          <circle cx={40} cy={10} r={8} fill="#fff3c4" /><circle cx={260} cy={10} r={8} fill="#fff3c4" />
          <rect x={110} y={110} width={60} height={12} rx={3} fill="#fff3c4" />
        </svg>
      ) : null}
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- S5-6 · Does it end?
export const F21: React.FC = () => {
  const S = useS();
  const LX = 1080, LY = 220;
  const lampOn = (i: number) => S.on('10.64s', i * 6);
  const flash = S.on('12.56s') ? (S.on('21.20s') ? 1 : 0.6 + 0.4 * Math.abs(Math.sin(S.f / 5))) : 0;
  const notch = S.ease('27.60s', 14);
  return (
    <>
      <CodeCard x={100} y={160} w={965} s={24} gut lines={[
        {t: '#[kani::proof]', m: 'h'},
        {t: '#[kani::unwind(6)]', m: 'h'},
        {t: 'fn forgot_the_decrement_bounded() {', m: 'h'},
        {t: '    let mut x: u64 = kani::any_where(|i| *i >= 1 && *i <= 5);', m: 'h'},
        {t: ''},
        {t: '    while x > 1 {', m: 'c'},
        {t: '        x = x; // forgot: x = x - 1;', m: 'c'},
        {t: '    }'},
        {t: ''},
        {t: '    assert!(x == 1);', m: 'h'},
        {t: '}', m: 'h'},
      ]} hl={[{at: '5.84s', a: 4, b: 4, c: C.gold, until: 's1'}, {at: '35.36s', a: 7, b: 7, c: C.blue}]} />
      {/* the cue-light panel: six lamps and a seventh socket */}
      {S.on('8.72s') ? (
        <div style={{position: 'absolute', left: LX, top: LY, opacity: S.lin('8.72s', 10), padding: '20px 26px', borderRadius: 14, background: '#121419', border: `3px solid ${C.line}`}}>
          <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.gold, marginBottom: 14}}>#[kani::unwind(6)]</div>
          <div style={{display: 'flex', gap: 18, alignItems: 'center'}}>
            {Array.from({length: 7}, (_, i) => {
              const on = i < 6 ? lampOn(i) : false;
              const red = i === 6 && flash > 0;
              return <div key={i} style={{width: 66, height: 66, borderRadius: 33, border: `3px ${i === 6 ? 'dashed' : 'solid'} ${i === 6 ? (red ? C.red : C.dim) : C.slate}`, background: red ? rgba(C.red, flash) : on ? '#fff3c4' : '#262a33', boxShadow: on ? '0 0 24px rgba(255,240,190,0.7)' : red ? `0 0 30px ${C.red}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: on ? C.bg : C.dim}}>{i + 1}</div>;
            })}
          </div>
          <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginTop: 10}}>one lamp per unrolled turn; the seventh is the unwinding assertion</div>
        </div>
      ) : null}
      <Illus x={1660} y={170} at="8.72s" />
      <Out x={LX} y={460} w={740} s={22} at="12.56s" border={rgba(C.red, 0.5)} rows={[
        {t: 'Check 14: forgot_the_decrement_bounded.unwind.0'}, {t: '     - Status: FAILURE'}, {t: '     - Description: "unwinding assertion loop 0"'}, {t: '…'}, {t: ' ** 1 of 14 failed (13 undetermined)'}, {t: 'VERIFICATION:- FAILED', c: C.red},
      ]} />
      <Lbl x={LX} y={700} at="17.36s" s={28} c={C.text}>unrolling notices a loop that doesn't stop</Lbl>
      {S.on('21.20s') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: 0.55 * S.lin('21.20s', 10)}}><Revolve x={1640} y={850} r={90} mark={1} pen={1} label="x >= 1" grey={1} scale={1} /></div> : null}
      <Lbl x={1360} y={940} at="21.20s" s={24} c={C.dim} it>an invariant doesn't look</Lbl>
      {/* loop_decreases: a counterweight on a fly line */}
      <In at="25.04s" x={100} y={640} from="left"><Chip2 c={C.violet} s={26}>#[kani::loop_decreases(x)]</Chip2></In>
      {S.on('25.04s') ? (
        <div style={{position: 'absolute', left: 800, top: 600, opacity: S.lin('25.04s', 10)}}>
          <div style={{position: 'absolute', left: 38, top: 0, width: 4, height: 100 + 40 * notch, background: C.dim}} />
          <div style={{position: 'absolute', left: 0, top: 100 + 40 * notch, width: 80, height: 90, borderRadius: 8, background: 'linear-gradient(180deg, #5a6170, #3a404d)', border: `2px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>x</div>
          {S.on('29.52s') ? <div style={{position: 'absolute', left: -20, top: 300, width: 120, height: 14, background: C.slate, opacity: S.lin('29.52s', 10)}} /> : null}
          <Lbl x={110} y={290} at="29.52s" s={24} c={C.dim}>bounded below</Lbl>
          <Lbl x={110} y={130} at="27.60s" s={24} c={C.dim}>down, every turn</Lbl>
        </div>
      ) : null}
      {S.on('32.12s') ? (
        <In at="32.12s" x={100} y={720} from="down">
          <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
            <ZChip t="not reliable in Kani 0.68" s={24} />
            {S.on('35.36s') ? <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.orange, opacity: S.lin('35.36s', 10)}}>on this loop it reported success</div> : null}
          </div>
        </In>
      ) : null}
      <Svg><Arrow x1={460} y1={760} x2={LX - 10} y2={330} at="39.04s" color={C.orange} w={4} bend={-80} /></Svg>
      <Lbl x={100} y={955} at="39.04s" s={28} c={C.text}>for now: check that loops end with a small bounded harness</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S5-7 · Other turns
export const F22: React.FC = () => {
  const S = useS();
  const TX = 1180, TY = 470, ST = 75;
  const steps = S.on('10.72s') ? Math.min(5, Math.floor((S.f - S.at('10.72s')) / 18)) : 0;
  const stepP = S.on('10.72s') ? cl01(((S.f - S.at('10.72s')) % 18) / 10) : 0;
  const pos = Math.min(5, steps + (steps < 5 ? stepP : 0));
  const idx = S.on('26.08s') ? Math.min(5, Math.floor((S.f - S.at('26.08s')) / 14)) : 0;
  return (
    <>
      <CodeCard x={100} y={160} w={980} s={22} gut lines={[
        {t: '#[kani::proof]', m: 'h'},
        {t: 'pub fn loop_with_old_and_prev() {', m: 'h'},
        {t: '    let mut i = 100;', m: 'h'},
        {t: '    #[kani::loop_invariant((i >= 2) && (i <= 100) && (i % 2 == 0)', m: 'k', c: C.violet},
        {t: '        && (on_entry(i) == 100) && (prev(i) == i + 2))]', m: 'k', c: C.violet},
        {t: '    while i > 2 {', m: 'c'},
        {t: '        if i == 1 {', m: 'c'},
        {t: '            break;', m: 'c'},
        {t: '        }', m: 'c'},
        {t: '        i = i - 2;', m: 'c'},
        {t: '    }', m: 'c'},
        {t: '    assert!(i == 2);', m: 'h'},
        {t: '}', m: 'h'},
      ]} marks={[{at: '9.60s', line: 5, a: 11, b: 32, c: C.gold}, {at: '10.72s', line: 5, a: 37, b: 55, c: C.violet}]} />
      {/* the instant camera and the entry snapshot */}
      {S.on('2.96s') ? (
        <div style={{position: 'absolute', left: 1700, top: 340, opacity: S.lin('2.96s', 10)}}>
          <svg width={90} height={70}><rect x={2} y={12} width={86} height={56} rx={10} fill="#3a404d" stroke={C.slate} strokeWidth={3} /><circle cx={45} cy={40} r={18} fill="#16181d" stroke={C.slate} strokeWidth={3} /><rect x={60} y={2} width={20} height={12} rx={3} fill={C.slate} /></svg>
        </div>
      ) : null}
      {S.on('4.72s') ? <div style={{position: 'absolute', inset: 0, background: '#ffffff', opacity: 0.35 * (1 - S.lin('4.72s', 6)), pointerEvents: 'none'}} /> : null}
      {S.on('4.72s') ? (
        <div style={{position: 'absolute', left: mix(1700, 1180, S.ease('4.72s', 20)), top: mix(360, 170, S.ease('4.72s', 20)), transform: `rotate(${-4 * S.ease('4.72s', 20)}deg)`, background: '#f3efe6', padding: '12px 12px 16px', borderRadius: 4, boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}}>
          <div style={{width: 240, height: 100, background: '#23262e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>i = 100</div>
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#2a2520', marginTop: 8, textAlign: 'center'}}>on_entry(i)</div>
        </div>
      ) : null}
      <Lbl x={1460} y={180} at="4.72s" d={10} s={24} c={C.dim} it>just before the loop started</Lbl>
      <Illus x={1660} y={110} />
      {/* prev(i): a ghost one step behind */}
      {S.on('10.72s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('10.72s', 10)}}>
          <div style={{position: 'absolute', left: TX - 20, top: TY + 30, width: 6 * ST + 80, height: 6, background: C.line, borderRadius: 3}} />
          {Array.from({length: 6}, (_, k) => <div key={k} style={{position: 'absolute', left: TX + k * ST + 10, top: TY + 44, fontFamily: MONO, fontSize: 24, color: C.dim}}>{100 - 2 * k}</div>)}
          {pos >= 1 ? <div style={{position: 'absolute', left: TX + (pos - 1) * ST, top: TY - 40, opacity: 0.45}}><Chip2 c={C.violet} s={26}>i</Chip2><div style={{fontFamily: MONO, fontSize: 24, color: C.violet, marginTop: -78}}>prev(i)</div></div> : null}
          <div style={{position: 'absolute', left: TX + pos * ST, top: TY - 40}}><Chip2 c={C.violet} s={26} solid>i</Chip2></div>
          {S.on('15.36s') ? <div style={{position: 'absolute', left: TX + (pos - 1) * ST + 30, top: TY + 76, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.gold, opacity: S.lin('15.36s', 10)}}>prev(i) == i + 2</div> : null}
          <Lbl x={TX} y={TY + 120} at="21.84s" s={24} c={C.teal}>at least one turn: checked</Lbl>
        </div>
      ) : null}
      {/* kani::index: which turn this is, in a for loop */}
      {S.on('26.08s') ? (
        <div style={{position: 'absolute', left: 1180, top: 700, opacity: S.lin('26.08s', 10)}}>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.blue, marginBottom: 10}}>for x in a.iter() {'{ … }'}</div>
          <div style={{display: 'flex', gap: 8}}>
            {Array.from({length: 6}, (_, k) => <div key={k} style={{width: 64, height: 54, borderRadius: 8, border: `2px solid ${k === idx ? C.violet : C.line}`, background: k === idx ? rgba(C.violet, 0.2) : 'transparent'}} />)}
          </div>
          <div style={{position: 'absolute', left: idx * 72 + 6, top: 108, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.bg, background: C.violet, borderRadius: 999, padding: '2px 10px', whiteSpace: 'nowrap'}}>kani::index = {idx}</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 100, top: 660, display: 'flex', gap: 18}}>
        {['on_entry', 'prev', 'kani::index'].map((t, i) => S.on('29.36s', i * 5) ? <div key={t} style={{opacity: S.lin('29.36s', 8, i * 5)}}><Chip2 c={C.green} s={24}>✓ {t}</Chip2></div> : null)}
      </div>
      <Out x={100} y={730} w={560} s={22} at="29.36s" d={14} rows={[{t: ' ** 0 of 157 failed (4 unreachable)'}]} />
      <Lbl x={100} y={800} at="32.00s" s={26} c={C.dim}>on while, loop and most for loops</Lbl>
      {S.on('36.56s') ? (
        <In at="36.56s" x={100} y={860} from="right">
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}><Chip2 c={C.slate} s={26}>while let</Chip2><div style={{position: 'relative', width: 300, height: 44}}><Mark x={0} y={0} s={44} kind="bad" at="36.56s" d={6} label="not supported" /></div></div>
        </In>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-8 · What the loop may touch
export const F23: React.FC = () => {
  const S = useS();
  const cells = ['i', ...Array.from({length: 20}, (_, k) => `a[${k}]`), 'n', 'flag'];
  const CW = 70, CG = 6, CX0 = 100 + (1720 - cells.length * (CW + CG)) / 2, CY0 = 210;
  const shimmer = S.on('5.68s') ? 0.5 + 0.5 * Math.sin(S.f / 5) : 0;
  const sheetAll = S.ease('13.04s', 18);
  const sheetArr = 1 - S.ease('14.88s', 16);
  const s1Out = 1 - S.lin('s2', 14);
  return (
    <>
      {s1Out > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: s1Out * S.lin('s1', 12)}}>
          {cells.map((c, k) => {
            const isI = k === 0, isA = k >= 1 && k <= 20;
            const sheet = isI ? 0 : isA ? sheetAll * sheetArr : sheetAll;
            const grey = k > 20;
            const col = grey ? C.slate : C.blue;
            const sh = S.on('5.68s') && sheet < 0.5 ? shimmer : 0;
            return (
              <div key={k} style={{position: 'absolute', left: CX0 + k * (CW + CG), top: CY0, width: CW, height: 80, borderRadius: 8, border: `2px solid ${sh ? rgba(C.violet, 0.5 + 0.5 * sh) : rgba(col, 0.7)}`, background: sh ? rgba(C.violet, 0.12 + 0.2 * sh) : rgba(col, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: grey ? C.dim : C.text}}>
                {c}
                {sheet > 0 ? <div style={{position: 'absolute', left: -4, top: -6 - 30 * (1 - sheet), width: CW + 8, height: 92, borderRadius: '14px 14px 6px 6px', background: 'linear-gradient(180deg, #e9e6dd, #c9c4b8)', opacity: sheet}} /> : null}
              </div>
            );
          })}
          <Lbl x={CX0 + (cells.length - 2) * (CW + CG) - 10} y={CY0 - 34} s={24} c={C.dim}>for example</Lbl>
          <Lbl x={CX0} y={CY0 + 100} at="5.68s" out="13.04s" s={28} c={C.violet}>might have changed</Lbl>
          <Lbl x={CX0 + 330} y={CY0 + 100} at="8.00s" out="13.04s" s={28} c={C.dim} it>usually inferred</Lbl>
          <Lbl x={CX0 + 21 * (CW + CG) - 160} y={CY0 + 100} at="15.76s" s={28} c={C.dim}>kept as it was</Lbl>
          <Lbl x={CX0} y={CY0 + 100} at="15.76s" s={28} c={C.violet}>only i and a may change</Lbl>
          <CodeCard x={100} y={420} w={820} s={26} gut lines={[
            {t: '#[kani::loop_invariant(i <= 20)]', m: 'k', c: C.violet},
            {t: '#[kani::loop_modifies(&i, &a)]', m: 'k', c: C.violet, at: '10.08s'},
            {t: 'while i < 20 {', m: 'c'},
            {t: '    a[i] = 1;', m: 'c'},
            {t: '    i = i + 1;', m: 'c'},
            {t: '}', m: 'c'},
          ]} hl={[{at: '10.08s', a: 2, b: 2, c: C.violet}]} />
        </div>
      ) : null}
      {S.on('s2') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('s2', 14, 6)}}>
          <CodeCard x={100} y={170} w={800} s={22} gut lines={[
            {t: '#[kani::requires(i>=2)]', m: 'k', c: C.violet},
            {t: '#[kani::ensures(|ret| *ret == 2)]', m: 'k', c: C.violet},
            {t: 'pub fn has_loop(mut i: u16) -> u16 {', m: 'c'},
            {t: '    #[kani::loop_invariant(i>=2)]', m: 'k', c: C.violet},
            {t: '    while i > 2 {', m: 'c'},
            {t: '        i = i - 1', m: 'c'},
            {t: '    }', m: 'c'},
            {t: '    i', m: 'c'},
            {t: '}', m: 'c'},
            {t: ''},
            {t: '#[kani::proof_for_contract(has_loop)]', m: 'h'},
            {t: 'fn contract_proof() {', m: 'h'},
            {t: '    let i: u16 = kani::any();', m: 'h'},
            {t: '    let j = has_loop(i);', m: 'h'},
            {t: '}', m: 'h'},
          ]} hl={[{at: '22.08s', a: 1, b: 1, c: C.violet}, {at: '24.44s', a: 2, b: 2, c: C.violet}, {at: '27.28s', a: 4, b: 4, c: C.violet}, {at: 's3', a: 11, b: 15, c: C.teal}]} />
          <div style={{position: 'absolute', left: 1000, top: 230, width: 420, height: 340, borderRadius: 18, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.1)}}>
            <div style={{position: 'absolute', left: 18, top: 12, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue}}>has_loop</div>
          </div>
          <Revolve x={1190} y={420} r={110} mark={S.on('27.28s') ? 1 : 0} pen={S.sp('27.28s', 0)} label="i >= 2" />
          <Contract x={1450} y={250} w={360} s={24} sig="has_loop" req={S.on('22.08s') ? [{t: 'i >= 2'}] : []} ens={S.on('24.44s') ? [{t: '*ret == 2'}] : []} topLabel="requires" botLabel="ensures" litBot={S.on('36.72s') ? '36.72s' : undefined} />
          <div style={{position: 'absolute', left: 1430, top: 240, width: 36, height: 22, borderRadius: 5, background: C.slate}} />
          <Svg><Arrow x1={1380} y1={428} x2={1450} y2={400} at="36.72s" color={C.violet} w={4} bend={-30} /></Svg>
          <div style={{position: 'absolute', left: 1000, top: 620, display: 'flex', gap: 14}}>
            {S.on('30.68s') ? <><ZChip t="-Z loop-contracts" s={24} /><ZChip t="-Z function-contracts" s={24} /></> : null}
          </div>
          <Out x={1000} y={700} w={560} s={22} at="34.40s" rows={[{t: ' ** 0 of 137 failed (1 unreachable)'}]} />
          <Stamp x={1010} y={780} ok at="34.40s" d={4} s={28} />
          <Lbl x={1000} y={580} at="36.72s" s={24} c={C.violet}>the loop's invariant proves the function's contract</Lbl>
          <Cap at="40.00s" y={900} s={44} c={C.text}>stand-ins compose</Cap>
        </div>
      ) : null}
      <Illus x={1660} y={110} />
    </>
  );
};
void Tick; void TimeChip; void Contract; void lmid;
