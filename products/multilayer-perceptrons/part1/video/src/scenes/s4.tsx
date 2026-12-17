// Scenes for section 4: Boolean functions
import React from 'react';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {lightning} from '@remotion/effects/lightning';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {Lab, Tagl, Arm, Unit, Square, SquareLabels, Truth, CORNERS, sqProj, Fr, fm, cm, lerp, clamp01, lineClip, Tick, Cross} from '../motifs';

// ---------------------------------------------------------------- shared: the square with sum columns and a barrier
const SQ = {ox: 560, oy: 860, L: 300};
const sx = (x1: number) => SQ.ox + x1 * SQ.L, sy = (x2: number) => SQ.oy - x2 * SQ.L;
/** Columns of height x₁ + x₂ on the (tilted) square, a level-crossing barrier at height lev. */
const Columns: React.FC<{t: number; h: number; lev: number; bar: number; clear: number; stay?: number}> = ({t, h, lev, bar, clear, stay = 0}) => {
  const P = sqProj(SQ.ox, SQ.oy, SQ.L, t);
  const order = [1, 3, 0, 2];
  const col = (i: number, z0: number, z1: number, c: string, fillA: number) => {
    const [a, b] = CORNERS[i];
    const [x, y0] = P(a, b, z0), [, y1] = P(a, b, z1);
    return <g key={i + '_' + z0}>
      <rect x={x - 18} y={y1} width={36} height={Math.max(0, y0 - y1)} fill={rgba(c, fillA)} stroke={c} strokeWidth={2.5} />
      <ellipse cx={x} cy={y1} rx={18} ry={7} fill={rgba(c, Math.min(1, fillA + 0.3))} stroke={c} strokeWidth={2.5} />
    </g>;
  };
  const sums = CORNERS.map(([a, b]) => (a + b) * h);
  const pl = [P(-0.2, -0.2, lev), P(1.2, -0.2, lev), P(1.2, 1.2, lev), P(-0.2, 1.2, lev)];
  return (
    <g>
      {h > 0.001 ? order.map(i => col(i, 0, sums[i], C.violet, 0.35)) : null}
      {bar > 0.01 ? <g opacity={bar}>
        <polygon points={pl.map(p => p.join(',')).join(' ')} fill={rgba(C.amber, 0.1)} stroke={rgba(C.amber, 0.35)} strokeWidth={2} />
        <line x1={pl[0][0]} y1={pl[0][1]} x2={pl[1][0]} y2={pl[1][1]} stroke={C.paper} strokeWidth={12} strokeLinecap="round" />
        <line x1={pl[0][0]} y1={pl[0][1]} x2={pl[1][0]} y2={pl[1][1]} stroke={C.red} strokeWidth={12} strokeDasharray="24 24" />
        <circle cx={pl[0][0]} cy={pl[0][1]} r={12} fill={C.slate} />
      </g> : null}
      {h > 0.001 && bar > 0.01 ? order.map(i => sums[i] > lev + 0.01 ? col(i, lev, sums[i], clear > 0.5 ? C.green : C.violet, clear > 0.5 ? 0.55 : 0.35) : null) : null}
      {stay > 0.01 ? (() => { const [x, y] = P(0, 0, 0); return <circle cx={x} cy={y} r={34} fill="none" stroke={C.blue} strokeWidth={4} opacity={stay} />; })() : null}
    </g>
  );
};
const ColLabels: React.FC<{t: number; h: number; o: number; lev: number; bar: number}> = ({t, h, o, lev, bar}) => {
  const P = sqProj(SQ.ox, SQ.oy, SQ.L, t);
  const pr = P(1.2, -0.2, lev);
  return <>
    {o > 0.01 ? CORNERS.map(([a, b], i) => { const [x, y] = P(a, b, (a + b) * h); return <Lab key={i} x={x + 26} y={y - 10} s={26} mono c={C.violet} bold={700} o={o}>{a + b}</Lab>; }) : null}
    {bar > 0.01 ? <Lab x={pr[0] + 26} y={pr[1]} s={28} mono c={C.amber} bold={700} o={bar}>{lev.toFixed(1)}</Lab> : null}
  </>;
};
const UNIT4 = {ix: 1230, cx: 1520, cy: 500, ox: 1690};

// ---------------------------------------------------------------- F14 AND, as a classifier
export const F14: React.FC = () => {
  const S = useS();
  const tilt = S.ease('24.36s', 20) * (1 - S.ease('27.20s', 20));
  const hh = S.ease('24.36s', 20, 10) * (1 - S.ease('27.20s', 18));
  const bar = S.lin('24.36s', 12, 16) * (1 - S.lin('27.20s', 12));
  const clear = S.on('25.68s') && !S.on('27.20s') ? 1 : 0;
  const arm = S.sp('25.68s', 0, {damping: 11});
  const lineP = S.ease('28.32s', 18);
  const P = (a: number, b: number): [number, number] => [sx(a), sy(b)];
  const sqO = S.lin('3.52s', 12);
  return (
    <>
      <H color={C.gold}>AND, as a classifier</H>
      <Truth x={110} y={250} rowsP={S.lin('3.52s', 12)} cols={[{h: 'AND', v: [0, 0, 0, 1], p: S.lin('9.36s', 12)}]} hl={i => (i === 3 && S.on('11.84s') ? 1 : 0)} />
      <Svg>
        {S.on('32.64s') ? <polygon points={[P(0.5, 1), P(1, 1), P(1, 0.5)].map(p => p.join(',')).join(' ')} fill={rgba(C.green, 0.25 * S.lin('32.64s', 12))} /> : null}
        {S.on('34.40s') ? <polygon points={[P(0, 0), P(1, 0), P(1, 0.5), P(0.5, 1), P(0, 1)].map(p => p.join(',')).join(' ')} fill={rgba(C.blue, 0.13 * S.lin('34.40s', 12))} /> : null}
        <Square ox={SQ.ox} oy={SQ.oy} L={SQ.L} t={tilt} o={sqO} fill={i => (i === 3 ? S.lin('11.84s', 10) : 0)} />
        <Columns t={tilt} h={hh} lev={1.5} bar={bar} clear={clear} />
        {lineP > 0 ? <line x1={sx(0.5)} y1={sy(1)} x2={lerp(sx(0.5), sx(1), lineP)} y2={lerp(sy(1), sy(0.5), lineP)} stroke={C.green} strokeWidth={6} strokeLinecap="round" /> : null}
        {S.on('s1') ? <Arm x={UNIT4.ox + 14} y={UNIT4.cy} v={arm * (S.on('27.20s') ? 1 : 1)} s={0.85} post={150} o={S.lin('s1', 10)} /> : null}
      </Svg>
      <SquareLabels ox={SQ.ox} oy={SQ.oy} L={SQ.L} t={tilt} o={sqO} />
      <ColLabels t={tilt} h={hh} o={hh > 0.9 ? 1 - S.lin('27.20s', 8) : 0} lev={1.5} bar={bar} />
      <Tagl x={SQ.ox + 460} y={SQ.oy + 20} at="24.36s" d={16} o={bar} />
      <Unit ix={UNIT4.ix} cx={UNIT4.cx} cy={UNIT4.cy} ox={UNIT4.ox} at="s1" ws={32}
        ins={[{y: 360, lab: fm('x_1'), w: '1', wAt: '14.64s'}, {y: 500, lab: fm('x_2'), w: '1', wAt: '14.64s', wd: 4}, {y: 640, lab: '+1', c: C.slate, w: '−1.5', wAt: '16.40s'}]} />
      <Lab x={1230} y={780} s={40} mono c={C.text} bold={700} at="20.24s">y = s({fm('x_1')} + {fm('x_2')} − 1.5)</Lab>
      <Lab x={1230} y={850} s={30} c={C.green} bold={700} at="25.68s">only 1 + 1 clears 1.5</Lab>
      <Lab x={sx(1) + 30} y={sy(0.5) + 6} s={30} mono c={C.green} bold={700} at="28.32s" d={10}>{fm('x_1')} + {fm('x_2')} = 1.5</Lab>
    </>
  );
};

// ---------------------------------------------------------------- F15 Pause: weights for OR
export const F15: React.FC = () => {
  const S = useS();
  const tilt = S.ease('11.32s', 20) * (1 - S.ease('25.88s', 12));
  const hh = S.ease('11.32s', 20, 6) * (1 - S.ease('25.88s', 12));
  const lev = lerp(1.5, 0.5, S.ease('13.52s', 26));
  const bar = S.lin('11.32s', 12, 14) * (1 - S.lin('25.88s', 10));
  const clear = S.on('21.80s') && !S.on('25.88s') ? 1 : 0;
  const stay = S.on('23.96s') && !S.on('25.88s') ? S.lin('23.96s', 8) : 0;
  const slide = S.ease('25.88s', 20, 10);
  const lineO = S.lin('25.88s', 8, 8);
  const c1 = 1.5 - slide;
  const P = (a: number, b: number): [number, number] => [sx(a), sy(b)];
  const seg = c1 >= 1 ? [P(c1 - 1, 1), P(1, c1 - 1)] : [P(0, c1), P(c1, 0)];
  const sqO = S.lin('1.36s', 12);
  return (
    <>
      <H color={C.gold}>Pause: weights for OR</H>
      <Truth x={110} y={250} rowsP={S.lin('1.36s', 12)} cols={[{h: 'OR', v: [0, 1, 1, 1], p: S.lin('2.64s', 12)}]} />
      <Lab x={520} y={290} s={36} c={C.text} bold={700} at="4.72s" o={S.on('s1') ? 1 - 0.6 * S.lin('s1', 10) : 1}>Which weights make a perceptron compute OR?</Lab>
      <Svg>
        {S.on('27.92s') ? <polygon points={[P(0, 0), P(0.5, 0), P(0, 0.5)].map(p => p.join(',')).join(' ')} fill={rgba(C.blue, 0.3 * S.lin('27.92s', 10))} /> : null}
        <Square ox={SQ.ox} oy={SQ.oy} L={SQ.L} t={tilt} o={sqO} fill={i => (i > 0 ? S.lin('2.64s', 10) : 0)} />
        <Columns t={tilt} h={hh} lev={lev} bar={bar} clear={clear} stay={stay} />
        {lineO > 0 ? <line x1={seg[0][0]} y1={seg[0][1]} x2={seg[1][0]} y2={seg[1][1]} stroke={C.green} strokeWidth={6} strokeLinecap="round" opacity={lineO} /> : null}
        {S.on('s1') ? <Arm x={UNIT4.ox + 14} y={UNIT4.cy} v={0} s={0.85} post={150} o={S.lin('s1', 10)} /> : null}
      </Svg>
      <SquareLabels ox={SQ.ox} oy={SQ.oy} L={SQ.L} t={tilt} o={sqO} />
      <ColLabels t={tilt} h={hh} o={hh > 0.9 ? 1 : 0} lev={lev} bar={bar} />
      <Tagl x={SQ.ox + 460} y={SQ.oy + 20} at="11.32s" d={16} o={bar} />
      <Ring x={1760} y={160} />
      <Unit ix={UNIT4.ix} cx={UNIT4.cx} cy={UNIT4.cy} ox={UNIT4.ox} at="s1" ws={32}
        ins={[{y: 360, lab: fm('x_1'), w: '1'}, {y: 500, lab: fm('x_2'), w: '1'}, {y: 640, lab: '+1', c: C.slate, w: S.on('13.52s') ? '−0.5' : '−1.5'}]} />
      <Lab x={1230} y={780} s={40} mono c={C.text} bold={700} at="19.24s">y = s({fm('x_1')} + {fm('x_2')} − 0.5)</Lab>
      <Lab x={1230} y={850} s={30} c={C.green} bold={700} at="21.80s">any single 1 clears it</Lab>
      <Lab x={1230} y={905} s={30} c={C.blue} bold={700} at="23.96s">only (0, 0) stays below</Lab>
      <Lab x={sx(0) - 30} y={sy(0.5)} a="r" s={28} mono c={C.green} bold={700} at="25.88s" d={30}>{fm('x_1')} + {fm('x_2')} = 0.5</Lab>
    </>
  );
};

// ---------------------------------------------------------------- F16 XOR
const X6 = {ox: 640, oy: 820, L: 440};
const qx = (a: number) => X6.ox + a * X6.L, qy = (b: number) => X6.oy - b * X6.L;
const CEN = [qx(0.5), qy(0.5)];
const TRY = [{a: [0.2, 1.3], b: [1.3, 0.2], wrong: 0, k: '11.04s', r: '14.00s'}, {a: [-0.3, 0.8], b: [0.8, -0.3], wrong: 3, k: '15.28s', r: '15.28s'}, {a: [-0.3, 0.2], b: [0.8, 1.3], wrong: 2, k: '16.32s', r: '16.32s'}];
export const F16: React.FC = () => {
  const S = useS();
  const SW0 = 90; // the pivoting line starts horizontal; angles clockwise from up
  const swP = S.ease('17.28s', Math.round((19.76 - 17.28) * 30));
  const phi = 180 * swP;
  const ang = SW0 - phi;
  const inWin = S.on('17.28s') && swP < 1;
  const RD = 330;
  const dir = [Math.sin(ang * Math.PI / 180), -Math.cos(ang * Math.PI / 180)];
  const cur = TRY.reduce((a, t, i) => (S.on(t.k) ? i : a), -1);
  const pulse = (k: string) => (S.on(k) ? Math.sin(Math.PI * Math.min(1, S.lin(k, 24))) : 0);
  const fan = (start: number) => (
    <Fx x={CEN[0] - RD} y={CEN[1] - RD} w={2 * RD} h={2 * RD} effects={inWin ? [radialWipe({progress: clamp01(1 - phi / 360), startAngle: start, center: [0.5, 0.5], direction: 'clockwise', feather: 2})] : []}>
      <svg width={2 * RD} height={2 * RD}><path d={start === SW0 ? `M4,${RD} A${RD - 4},${RD - 4} 0 0 1 ${2 * RD - 4},${RD} Z` : `M4,${RD} A${RD - 4},${RD - 4} 0 0 0 ${2 * RD - 4},${RD} Z`} fill={rgba(C.red, 0.3)} /></svg>
    </Fx>
  );
  return (
    <>
      <H color={C.red}>XOR</H>
      <Truth x={110} y={250} rowsP={S.lin(0, 12, 4)} cols={[{h: 'XOR', v: [0, 1, 1, 0], p: S.lin('3.52s', 12)}]} />
      {S.on('17.28s') ? <>{fan(SW0)}{fan(SW0 + 180)}</> : null}
      <Svg>
        {S.on('7.44s') ? <line x1={qx(0)} y1={qy(1)} x2={qx(1)} y2={qy(0)} stroke={rgba(C.gold, 0.45)} strokeWidth={4} opacity={S.lin('7.44s', 10)} /> : null}
        {S.on('9.84s') ? <line x1={qx(0)} y1={qy(0)} x2={qx(1)} y2={qy(1)} stroke={rgba(C.paper, 0.4)} strokeWidth={4} strokeDasharray="10 10" opacity={S.lin('9.84s', 10)} /> : null}
        {TRY.map((t, i) => S.on(t.k) && !S.on('17.28s') ? <line key={i} x1={qx(t.a[0])} y1={qy(t.a[1])} x2={lerp(qx(t.a[0]), qx(t.b[0]), S.ease(t.k, 12))} y2={lerp(qy(t.a[1]), qy(t.b[1]), S.ease(t.k, 12))} stroke={C.paper} strokeWidth={5} strokeLinecap="round" opacity={i === cur ? 1 : 0.3} /> : null)}
        <Square ox={X6.ox} oy={X6.oy} L={X6.L} cr={26} fill={i => (i === 1 || i === 2 ? S.lin('7.44s', 10) : 0)}
          ring={i => TRY.reduce((a, t, k) => (t.wrong === i && S.on(t.r) && !S.on('17.28s') ? (k === cur ? 1 : 0.35) : a), 0)}
          pulse={i => (i === 1 || i === 2 ? pulse('20.32s') : pulse('22.64s'))} />
        {S.on('17.28s') ? <line x1={CEN[0] - dir[0] * RD} y1={CEN[1] - dir[1] * RD} x2={CEN[0] + dir[0] * RD} y2={CEN[1] + dir[1] * RD} stroke={C.paper} strokeWidth={5} strokeLinecap="round" opacity={1 - 0.6 * S.lin('19.76s', 12)} /> : null}
        {S.on('17.28s') ? <circle cx={CEN[0]} cy={CEN[1]} r={9} fill={C.paper} /> : null}
      </Svg>
      <SquareLabels ox={X6.ox} oy={X6.oy} L={X6.L} />
      <Lab x={1200} y={420} s={32} c={C.text} bold={600} at="14.00s" out="17.28s">three right, one wrong</Lab>
      <Lab x={1200} y={500} s={36} c={C.red} bold={700} w={600} at="17.28s" d={10}>any angle, any offset: some corner is on the wrong side</Lab>
      <Lab x={1200} y={680} s={30} c={C.gold} bold={700} at="20.32s">filled corners: one diagonal</Lab>
      <Lab x={1200} y={740} s={30} c={C.paper} bold={700} at="22.64s">empty corners: the other</Lab>
    </>
  );
};

// ---------------------------------------------------------------- F17 Pause: weights for XOR?
const RH17 = 70, TY17 = 380;
const rowY = (i: number) => TY17 + RH17 * (i + 1) + RH17 / 2;
const PLX = 520;
const COND = ['w_0 ≤ 0', 'w_2 + w_0 > 0', 'w_1 + w_0 > 0', 'w_1 + w_2 + w_0 ≤ 0'];
const CK = ['18.99s', '25.43s', '29.71s', '35.07s'];
const plate = (x: number, y: number, t: React.ReactNode, c: string, o = 1, w?: number, lit = 0) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translateY(-50%)', width: w, opacity: o, boxSizing: 'border-box', padding: '6px 20px', borderRadius: 12, background: lit ? rgba(c, 0.16) : rgba(C.panel2, 0.95), border: `2.5px solid ${rgba(c, 0.8)}`, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{t}</div>
);
export const F17: React.FC = () => {
  const S = useS();
  const s1 = S.on('s1');
  const cur = CK.reduce((a, k, i) => (S.on(k) ? i : a), -1);
  const mv = S.ease('36.43s', 24);
  const merged = S.on('42.31s');
  const rew = S.on('46.67s');
  const p1 = S.ease('49.23s', 22);
  const chain = S.on('49.23s', 22);
  const DY = 870;
  const boltT = S.lin('50.79s', 45);
  const boltOn = S.on('50.79s') && boltT < 1;
  const BX = 780, BY = 640, BW = 520, BH = 300;
  const p0 = [1040, DY - 28], p4 = [PLX + 380, rowY(3) + 24];
  const cross = S.on('52.91s');
  const sqo = {ox: 1480, oy: 700, L: 220};
  return (
    <>
      <H color={C.red}>Pause: weights for XOR?</H>
      <Lab x={110} y={290} s={36} c={C.text} bold={700} at="2.96s" o={s1 ? 1 - 0.6 * S.lin('s1', 10) : 1}>Can you find {fm('w_0')}, {fm('w_1')}, {fm('w_2')} so that {cm('s(w_0 + w_1x_1 + w_2x_2)', C.violet)} computes XOR?</Lab>
      <Ring x={1760} y={160} />
      {s1 ? <>
        <Truth x={110} y={TY17} rh={RH17} rowsP={S.lin('12.59s', 12)} cols={[{h: 'XOR', v: [0, 1, 1, 0], p: S.lin('12.59s', 12)}]} hl={i => (i === cur && !S.on('36.43s') ? 1 : 0)} />
        <Svg>
          <g opacity={S.lin('12.59s', 12)}>
            <Square ox={sqo.ox} oy={sqo.oy} L={sqo.L} cr={18} axes={false} fill={i => (i === 1 || i === 2 ? 1 : 0)} ring={i => (i === cur && !S.on('36.43s') ? 1 : 0)} ringC={C.cyan} />
          </g>
        </Svg>
        <Lab x={sqo.ox + sqo.L / 2} y={sqo.oy + 60} a="c" s={26} c={C.dim} at="12.59s">the four corners</Lab>
        {COND.map((t, i) => {
          if (!S.on(CK[i])) return null;
          const o = S.lin(CK[i], 10);
          if (i === 0) { // slides beneath the derived line on "least"
            const x = lerp(PLX, PLX + 330, p1), y = lerp(rowY(0), DY + 70, p1);
            return chain ? null : <React.Fragment key={i}>{plate(x, y, p1 > 0.6 ? <>−{fm('w_0')} ≥ 0</> : fm(t), C.blue, o)}</React.Fragment>;
          }
          if (i === 1 || i === 2) {
            if (merged) return null;
            const x = lerp(PLX, PLX, mv), y = lerp(rowY(i), DY + (i === 1 ? -32 : 32), mv);
            return <React.Fragment key={i}>{plate(x, y, fm(t), C.gold, o)}</React.Fragment>;
          }
          return <React.Fragment key={i}>{plate(PLX, rowY(i), fm(t), C.blue, o, undefined, cross ? 1 : 0)}</React.Fragment>;
        })}
        {S.on('36.43s') && !merged ? <Lab x={PLX - 30} y={DY} a="c" s={34} mono c={C.gold} bold={700} o={mv}>+</Lab> : null}
        {merged ? plate(PLX, DY, chain ? <>{fm('w_1 + w_2 + w_0')} &gt; −{fm('w_0')} {cm('≥ 0', C.red)}</> : rew ? <>{fm('w_1 + w_2 + w_0')} &gt; −{fm('w_0')}</> : fm('w_1 + w_2 + 2w_0 > 0'), C.gold, S.lin('42.31s', 8)) : null}
        {cross ? <Svg><Cross x={1250} y={DY} s={1.6} o={S.lin('52.91s', 8)} /></Svg> : null}
        <Lab x={1300} y={DY} s={40} c={C.red} bold={800} at="52.91s">no weights exist</Lab>
        {S.on('50.79s') ? <Lab x={1120} y={(rowY(3) + DY) / 2} s={26} c={C.red} bold={700} at="50.79s">contradiction</Lab> : null}
      </> : null}
      {boltOn ? (
        <Fx x={BX} y={BY} w={BW} h={BH} effects={[lightning({lightningType: 'strike', origin: [(p0[0] - BX) / BW, (p0[1] - BY) / BH], direction: [(p4[0] - BX) / BW, (p4[1] - BY) / BH], coreColor: '#ffffff', glowColor: '#ff6b6b', glowRadius: 26, coreRadius: 3, seed: Math.floor(boltT * 10), complexity: 6, turbulence: 1.1} as any)]}>
          <div style={{width: BW, height: BH}} />
        </Fx>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F18 Three points, not four
const TRI: [number, number][] = [[0, 0], [1, 0], [0.5, 0.9]];
const SQP: [number, number][] = CORNERS.map(([a, b]) => [a, b]);
const sepLine = (pts: [number, number][], lab: number[]): number[] | null => {
  if (lab.every(l => l === lab[0])) return [-1.35, 1, 0.08]; // a line past every point
  let best: number[] | null = null, bm = -1;
  for (let d = 0; d < 180; d += 2) {
    const n = [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)];
    const pr = pts.map(p => p[0] * n[0] + p[1] * n[1]);
    for (const sgn of [1, -1]) {
      const one = pr.filter((_, i) => lab[i] === 1).map(v => v * sgn), zero = pr.filter((_, i) => lab[i] === 0).map(v => v * sgn);
      const m = Math.min(...one) - Math.max(...zero);
      if (m > 1e-6 && m > bm) { bm = m; const c = (Math.min(...one) + Math.max(...zero)) / 2; best = [-c, sgn * n[0], sgn * n[1]]; }
    }
  }
  return best;
};
const LAB3 = Array.from({length: 8}, (_, k) => [0, 1, 2].map(i => (k >> (2 - i)) & 1));
const LAB4 = Array.from({length: 16}, (_, k) => [0, 1, 2, 3].map(i => (k >> (3 - i)) & 1));
const SEP3 = LAB3.map(l => sepLine(TRI, l)), SEP4 = LAB4.map(l => sepLine(SQP, l));
const DARK = SEP4.map((s, i) => (s ? -1 : i)).filter(i => i >= 0); // [6, 9]: XOR and its opposite
const LW = 250, LH = 172, LG = 16, LX0 = 700, LY0 = 236;
const Lamp: React.FC<{i: number; pts: [number, number][]; lab: number[]; sep: number[] | null; lit: number; o: number; hot?: number}> = ({i, pts, lab, sep, lit, o, hot = 0}) => {
  const x = LX0 + (i % 4) * (LW + LG), y = LY0 + Math.floor(i / 4) * (LH + LG);
  const mx = (a: number) => x + 70 + a * 110, my = (b: number) => y + LH - 30 - b * 110;
  const lc = sep && lit > 0 ? lineClip(sep, -0.45, 1.45, -0.18, 1.18) : null;
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={LW} height={LH} rx={16} fill={lit > 0 ? rgba(C.green, 0.08) : '#0d0f13'} stroke={hot > 0 ? C.red : lit > 0 ? C.green : rgba(C.slate, 0.4)} strokeWidth={hot > 0 ? 4 : 2.5} />
      {lc ? <line x1={mx(lc[0][0])} y1={my(lc[0][1])} x2={mx(lc[1][0])} y2={my(lc[1][1])} stroke={C.green} strokeWidth={3.5} opacity={lit} /> : null}
      {pts.map(([a, b], k) => <circle key={k} cx={mx(a)} cy={my(b)} r={11} fill={lab[k] ? (lit > 0 || hot > 0 ? C.gold : rgba(C.gold, 0.45)) : C.bg} stroke={lab[k] ? C.gold : lit > 0 || hot > 0 ? C.paper : rgba(C.paper, 0.45)} strokeWidth={3} />)}
    </g>
  );
};
export const F18: React.FC = () => {
  const S = useS();
  const four = S.on('11.44s');
  const morph = S.ease('11.44s', 20);
  const BP = (a: number, b: number): [number, number] => [220 + a * 300, 700 - b * 300];
  const triS = TRI.map(([a, b]) => BP(a, b));
  const tgt = [BP(0, 0), BP(1, 0), BP(1, 1)];
  const lit3 = Math.floor(clamp01(S.lin('7.36s', Math.round((9.36 - 7.36) * 30))) * 8 + (S.on('9.36s') ? 1 : 0));
  const order4 = Array.from({length: 16}, (_, i) => i).filter(i => !DARK.includes(i));
  const n4 = S.on('13.00s') ? Math.min(14, Math.floor(S.lin('13.00s', Math.round((14.80 - 13.00) * 30)) * 14) + (S.on('14.80s') ? 1 : 0)) : 0;
  const pulse = S.on('21.56s') ? Math.sin(Math.PI * Math.min(1, S.lin('21.56s', 24))) : 0;
  const hot = S.on('25.36s') ? S.lin('25.36s', 10) : 0;
  return (
    <>
      <H color={C.violet}>Three points, not four</H>
      <Svg>
        {!four || morph < 1 ? triS.map((p, k) => <circle key={k} cx={lerp(p[0], tgt[k][0], morph)} cy={lerp(p[1], tgt[k][1], morph)} r={20} fill={C.paper} opacity={S.lin(0, 12, 6 + k * 3)} />) : null}
        {four ? SQP.map(([a, b], k) => { const [x, y] = BP(a, b); return <g key={k}>
          {pulse > 0 ? <circle cx={x} cy={y} r={34 + 10 * pulse} fill="none" stroke={C.cyan} strokeWidth={4} opacity={pulse} /> : null}
          <circle cx={x} cy={y} r={20} fill={C.paper} opacity={morph >= 1 ? 1 : k === 1 ? morph : 0} />
        </g>; }) : null}
        {Array.from({length: four ? 16 : 8}, (_, i) => {
          if (!S.on('5.76s')) return null;
          const o = four && i >= 8 ? S.lin('11.44s', 12, 4 + (i - 8) * 2) : S.lin('5.76s', 10, i * 2);
          if (!four) return <Lamp key={i} i={i} pts={TRI} lab={LAB3[i]} sep={SEP3[i]} lit={i < lit3 ? 1 : 0} o={o} />;
          const lit = order4.indexOf(i) >= 0 && order4.indexOf(i) < n4 ? 1 : 0;
          return <Lamp key={i} i={i} pts={SQP} lab={LAB4[i]} sep={SEP4[i]} lit={lit} o={o * (DARK.includes(i) && hot > 0 && i !== DARK[0] ? 0.75 : 1)} hot={i === DARK[0] ? hot : 0} />;
        })}
      </Svg>
      <Tagl x={150} y={240} at="5.76s" />
      <Lab x={150} y={800} s={48} mono c={C.green} bold={800} at="9.36s" out="11.44s">8 of 8</Lab>
      <Lab x={150} y={800} s={48} mono c={C.green} bold={800} at="14.80s">14 of 16</Lab>
      <Lab x={150} y={880} s={30} c={C.text} w={520} bold={600} at="17.36s">VC dimension of a line in the plane: 3</Lab>
      <Lab x={370} y={330} a="c" s={30} c={C.cyan} bold={700} at="21.56s">four cases</Lab>
      <Lab x={150} y={970} s={30} c={C.red} bold={700} at="25.36s">dark: XOR, and its opposite</Lab>
    </>
  );
};
