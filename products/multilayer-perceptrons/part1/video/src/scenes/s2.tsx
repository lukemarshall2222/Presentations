// Scenes for section 2: The perceptron
import React from 'react';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {Lab, Tagl, Arm, Unit, Fr, fm, cm, lerp, clamp01, DATA, ax, lineClip, halfPlane, Points, pth, sig} from '../motifs';

// ---------------------------------------------------------------- F05 The perceptron
// The weight column tips over to pair with x; the line is swept into a plane.
const WCOL = ['w_0', 'w_1', '⋮', 'w_d'], XCOL = ['1', 'x_1', '⋮', 'x_d'];
const XY0 = 430;
const CY0 = 360, CDY = 80, PIV = [845, 315];
export const F05: React.FC = () => {
  const S = useS();
  const IX = 200, CX = 560, CY = 500, OX = 700;
  const vecOn = S.on('14.64s');
  const tip = S.ease('17.36s', 30);
  const pair = S.ease('17.36s', 14, 30);
  const one = S.on('20.56s') ? Math.min(1, S.lin('20.56s', 8)) : 0;
  const vecO = vecOn ? S.lin('14.64s', 12) * (1 - S.lin('s2', 14)) : 0;
  const al = -Math.PI / 2 * tip;
  const rot = (x: number, y: number) => [PIV[0] + (x - PIV[0]) * Math.cos(al) - (y - PIV[1]) * Math.sin(al), PIV[1] + (x - PIV[0]) * Math.sin(al) + (y - PIV[1]) * Math.cos(al)];
  // plot: a projection that turns from a flat y-against-x plot into a 3-D view
  const t3 = S.ease('35.92s', 30), grow = S.ease('35.92s', 34, 12);
  const shr = S.ease('42.32s', 16);
  const O = [1240, 800];
  const ex = [lerp(115, 100, t3), lerp(0, 26, t3)], ey = [0, lerp(-110, -95, t3)], ez = [lerp(0, 80, t3), lerp(0, -46, t3)];
  const P3 = (x: number, z: number, y: number): [number, number] => {
    const px = O[0] + x * ex[0] + z * ez[0] + y * ey[0], py = O[1] + x * ex[1] + z * ez[1] + y * ey[1];
    return [OX + (px - OX) * (1 - 0.94 * shr), CY + (py - CY) * (1 - 0.94 * shr)];
  };
  const fy = (x: number, z: number) => 0.6 * x + 0.25 * z + 1;
  const plotOn = S.on('s1');
  const po = S.lin('s1', 12) * (1 - S.lin('42.32s', 6, 12));
  const pts = [[0.8, 1.6], [2.0, 2.05], [3.2, 2.95]];
  const lineP = S.ease('26.88s', 18);
  const L2 = 2.5 * grow;
  const flatO = 1 - t3;
  return (
    <>
      <H color={C.violet}>The perceptron</H>
      <Unit ix={IX} cx={CX} cy={CY} ox={OX} r={66} at={0} ws={30} ls={32}
        ins={[
          {y: 300, lab: fm('x_1'), at: '1.76s', w: fm('w_1'), wAt: '4.80s'},
          {y: 410, lab: fm('x_2'), at: '1.76s', d: 4, w: fm('w_2'), wAt: '4.80s', wd: 4},
          {y: 600, lab: fm('x_d'), at: '1.76s', d: 8, w: fm('w_d'), wAt: '4.80s', wd: 8},
          {y: 730, lab: '+1', c: C.slate, at: '6.32s', w: fm('w_0'), wAt: '12.00s'},
        ]} />
      <Lab x={IX} y={505} a="c" s={36} c={C.blue} at="1.76s" d={6} bold={700}>⋮</Lab>
      <Lab x={IX} y={790} a="c" s={26} mono c={C.slate} at="6.32s" d={4}>{fm('x_0')}</Lab>
      <Lab x={120} y={880} s={42} mono c={C.text} bold={700} at="14.64s">y = {cm('Σ_j', C.violet)} {cm('w_j', C.gold)}{cm('x_j', C.blue)} + {cm('w_0', C.gold)}{S.on('17.36s') ? <> = {cm('w', C.gold)}{cm('^T', C.gold)}{cm('x', C.blue)}</> : null}</Lab>
      {vecOn ? <div style={{position: 'absolute', inset: 0, opacity: vecO}}>
        <Svg>
          <g transform={`rotate(${-90 * tip} ${PIV[0]} ${PIV[1]})`} fill="none" stroke={C.gold} strokeWidth={4}>
            <path d={`M${880 - 28},${CY0 - 36} h-12 v${CDY * 3 + 72} h12`} />
            <path d={`M${880 + 28},${CY0 - 36} h12 v${CDY * 3 + 72} h-12`} />
          </g>
          <g fill="none" stroke={C.blue} strokeWidth={4}>
            <path d={`M${1010 - 30},${XY0 - 36} h-12 v${CDY * 3 + 72} h12`} />
            <path d={`M${1010 + 30},${XY0 - 36} h12 v${CDY * 3 + 72} h-12`} />
          </g>
          {pair > 0 ? [0, 1, 3].map(j => {
            const [x, y] = rot(880, CY0 + j * CDY);
            return <line key={j} x1={x} y1={y + 22} x2={lerp(x, 966, pair)} y2={lerp(y + 22, XY0 + j * CDY, pair)} stroke={rgba(C.gold, 0.6)} strokeWidth={2.5} />;
          }) : null}
          {one > 0 ? <>
            <circle cx={1010} cy={XY0} r={30} fill="none" stroke={C.green} strokeWidth={4} opacity={one} />
            <circle cx={rot(880, CY0)[0]} cy={rot(880, CY0)[1]} r={30} fill="none" stroke={C.green} strokeWidth={4} opacity={one} />
          </> : null}
        </Svg>
        {WCOL.map((t, j) => {
          const [x, y] = rot(880, CY0 + j * CDY);
          return <Lab key={j} x={x} y={y} a="c" s={32} mono c={C.gold} bold={700}>{t === '⋮' ? (tip > 0.5 ? '…' : '⋮') : fm(t)}</Lab>;
        })}
        {XCOL.map((t, j) => <Lab key={j} x={1010} y={XY0 + j * CDY} a="c" s={32} mono c={j === 0 ? C.slate : C.blue} bold={700}>{fm(t)}</Lab>)}
        <Lab x={1010} y={XY0 + 3 * CDY + 90} a="c" s={40} mono c={C.text} bold={700} at="17.36s" d={20}>{cm('w', C.gold)}{cm('^T', C.gold)}{cm('x', C.blue)}</Lab>
        <Lab x={1010} y={XY0 + 3 * CDY + 145} a="c" s={26} c={C.green} at="20.56s" bold={600}>{fm('x_0')} = 1 pairs with {fm('w_0')}</Lab>
      </div> : null}
      {plotOn && po > 0 ? <div style={{position: 'absolute', inset: 0, opacity: po}}>
        <Svg>
          {(() => { const a = P3(0, 0, 0), b = P3(4, 0, 0), c = P3(0, 0, 4); return <g stroke={C.dim} strokeWidth={3}>
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} /><line x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} />
          </g>; })()}
          {grow > 0 ? (() => { const a = P3(0, 0, 0), b = P3(0, 2.9 * grow, 0); return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.dim} strokeWidth={3} />; })() : null}
          {grow > 0 ? <polygon points={[P3(0, 0, fy(0, 0)), P3(3.8, 0, fy(3.8, 0)), P3(3.8, L2, fy(3.8, L2)), P3(0, L2, fy(0, L2))].map(p => p.join(',')).join(' ')} fill={rgba(C.green, 0.22)} stroke={rgba(C.green, 0.6)} strokeWidth={2} /> : null}
          {lineP > 0 ? (() => { const a = P3(0, L2, fy(0, L2)), b = P3(3.8 * lineP, L2, fy(3.8 * lineP, L2)); return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.green} strokeWidth={5} strokeLinecap="round" />; })() : null}
          {pts.map(([x, y], i) => { const p = P3(x, 0, y); return <circle key={i} cx={p[0]} cy={p[1]} r={11} fill={C.paper} opacity={S.lin('s1', 10, 8 + i * 4) * flatO} />; })}
          {S.on('27.68s') ? (() => { const a = P3(1.5, 0, fy(1.5, 0)), b = P3(2.5, 0, fy(1.5, 0)), c = P3(2.5, 0, fy(2.5, 0)); return <g opacity={S.lin('27.68s', 10) * flatO} stroke={C.gold} strokeWidth={4} fill="none"><path d={`M${a[0]},${a[1]} L${b[0]},${b[1]} L${c[0]},${c[1]}`} /></g>; })() : null}
          {S.on('28.72s') ? (() => { const a = P3(0, 0, 1); return <circle cx={a[0]} cy={a[1]} r={12} fill={C.gold} opacity={S.lin('28.72s', 10) * flatO} />; })() : null}
        </Svg>
        {(() => { const b = P3(4, 0, 0), c = P3(0, 0, 4), z = P3(0, 2.9 * grow, 0); return <>
          <Lab x={b[0] + 14} y={b[1]} s={30} mono c={C.blue}>{t3 > 0.5 ? fm('x_1') : 'x'}</Lab>
          <Lab x={c[0]} y={c[1] - 26} a="c" s={30} mono c={C.violet}>y</Lab>
          {grow > 0.2 ? <Lab x={z[0] + 12} y={z[1] - 12} s={30} mono c={C.blue} o={grow}>{fm('x_2')}</Lab> : null}
        </>; })()}
        {S.on('27.68s') ? (() => { const c = P3(2.5, 0, 2.2); return <Lab x={c[0] + 16} y={c[1]} s={30} mono c={C.gold} bold={700} o={S.lin('27.68s', 10) * flatO}>w</Lab>; })() : null}
        {S.on('28.72s') ? (() => { const a = P3(0, 0, 1); return <Lab x={a[0] - 20} y={a[1]} a="r" s={30} mono c={C.gold} bold={700} o={S.lin('28.72s', 10) * flatO}>{fm('w_0')}</Lab>; })() : null}
        <Lab x={1300} y={300} s={34} mono c={C.text} bold={700} at="23.28s" o={flatO}>y = {cm('w', C.gold)}{cm('x', C.blue)} + {cm('w_0', C.gold)}</Lab>
        <Tagl x={1640} y={870} t="for example" at="s1" d={8} o={flatO} />
        <Lab x={1240} y={960} s={30} c={C.dim} at="36.88s">d inputs: a hyperplane (no picture)</Lab>
      </div> : null}
      <Lab x={760} y={420} s={32} c={C.green} at="42.32s" d={10} w={420} bold={700}>linear regression, drawn as a network</Lab>
    </>
  );
};

// ---------------------------------------------------------------- F06 A line that classifies
const A6 = {x0: 900, x1: 1780, y0: 960, y1: 290, X0: -3, X1: 2.5, Y0: -2.3, Y1: 1.9};
const W15 = DATA.W[1500];
export const F06: React.FC = () => {
  const S = useS();
  const {px, py} = ax(A6);
  // step graph and arm
  const sx = (a: number) => 370 + a * 70, sy = (v: number) => 540 - v * 170;
  const go = S.ease('4.64s', 36), back = S.ease('7.44s', 30);
  const aDot = -2 + 4 * go - 4 * back;
  const armV = S.on('4.64s') ? (aDot > 0 ? S.sp('4.64s', 18) * (1 - S.sp('7.44s', 14)) : 0) : 0;
  // the line and the platform
  const sOn = S.on('s1');
  const lineP = S.ease('12.16s', 18);
  const gap = S.ease('14.56s', 14);
  const lift = S.ease('17.12s', 20) * (1 - S.ease('20.70s', 30));
  const nrm = (() => { const nx = W15[1], ny = -W15[2], L = Math.hypot(nx, ny); return [nx / L, ny / L]; })();
  const gx = nrm[0] * 5 * gap, gy = nrm[1] * 5 * gap;
  const pos = halfPlane(W15, A6.X0, A6.X1, A6.Y0, A6.Y1, 1).map(([a, b]) => [px(a), py(b)] as [number, number]);
  const neg = halfPlane(W15, A6.X0, A6.X1, A6.Y0, A6.Y1, -1).map(([a, b]) => [px(a), py(b)] as [number, number]);
  // the tries: the line turns a little each way about its middle
  const tryT = S.lin('24.24s', 70, 14);
  const ang = S.on('24.24s') && tryT < 1 ? 13 * Math.sin(tryT * Math.PI * 2) : 0;
  const lc = lineClip(W15, A6.X0, A6.X1, A6.Y0, A6.Y1)!;
  const [l1, l2] = lc.map(([a, b]) => [px(a), py(b)]);
  const mx = (l1[0] + l2[0]) / 2, my = (l1[1] + l2[1]) / 2;
  const lineO = (1 - gap) + (S.on('s2') ? S.lin('s2', 10) : 0);
  const drop = S.on('24.24s') ? S.sp('24.24s') * (1 - S.lin('27.68s', 12)) : 0;
  const FXX = 860, FXY = 250, FW = 960, FH = 750;
  const fxOn = lift > 0.002;
  const plat = S.ease('17.12s', 10);
  return (
    <>
      <H color={C.green}>A line that classifies</H>
      <Lab x={110} y={290} s={32} mono c={C.text} bold={700} at="1.68s">s(a) = 1 if a &gt; 0, else 0</Lab>
      <Svg>
        {S.on('1.68s') ? <g opacity={S.lin('1.68s', 12)}>
          <line x1={sx(-3)} y1={sy(0)} x2={sx(3.2)} y2={sy(0)} stroke={C.dim} strokeWidth={3} />
          <line x1={sx(0)} y1={sy(0) + 14} x2={sx(0)} y2={sy(1.25)} stroke={C.dim} strokeWidth={2} strokeDasharray="5 6" />
          <path d={`M${sx(-3)},${sy(0)} L${sx(0)},${sy(0)} M${sx(0)},${sy(1)} L${sx(3)},${sy(1)}`} stroke={C.violet} strokeWidth={5} fill="none" />
          <circle cx={sx(0)} cy={sy(1)} r={7} fill={C.bg} stroke={C.violet} strokeWidth={3} />
          {S.on('4.64s') && !S.on('s2') ? <circle cx={sx(aDot)} cy={sy(aDot > 0 ? 1 : 0)} r={13} fill={C.cyan} /> : null}
          <Arm x={710} y={400} v={armV} s={0.85} post={150} />
        </g> : null}
      </Svg>
      <Lab x={sx(3.2) + 12} y={sy(0)} s={28} mono c={C.dim} at="1.68s">a</Lab>
      <Lab x={sx(0)} y={sy(0) + 36} a="c" s={26} mono c={C.dim} at="1.68s">0</Lab>
      <Lab x={sx(-3) - 14} y={sy(1)} a="r" s={26} mono c={C.dim} at="1.68s">1</Lab>
      {sOn ? <div style={{position: 'absolute', inset: 0, opacity: S.lin('s1', 12)}}>
        <Svg>
          <polygon points={neg.map(p => `${p[0] - gx},${p[1] - gy}`).join(' ')} fill="#1b1e24" stroke={rgba(C.blue, 0.25 * gap)} strokeWidth={2} />
          <rect x={A6.x0} y={A6.y1} width={A6.x1 - A6.x0} height={A6.y0 - A6.y1} fill="none" stroke={rgba(C.slate, 0.3 * (1 - gap))} strokeWidth={2} />
          <g transform={`translate(${-gx},${-gy})`}><Points px={px} py={py} only={2} r={10} /></g>
        </Svg>
        <Fx x={FXX} y={FXY} w={FW} h={FH} effects={fxOn ? [dropShadow({offsetX: -18 * lift, offsetY: 24 * lift, radius: 6 + 20 * lift, opacity: Math.min(1, 0.9 * lift), color: '#000000'})] : []}>
          <svg width={FW} height={FH} viewBox={`${FXX} ${FXY} ${FW} ${FH}`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <g transform={`translate(${gx + 10 * lift},${gy - 16 * lift})`}>
              <polygon points={pos.map(p => p.join(',')).join(' ')} fill={plat > 0.5 ? '#2a2e37' : '#1b1e24'} stroke={rgba(C.gold, 0.75 * plat)} strokeWidth={2} />
              <Points px={px} py={py} only={1} r={10} />
            </g>
          </svg>
        </Fx>
        <Svg>
          {lineP > 0 ? <g transform={`rotate(${ang} ${mx} ${my})`} opacity={Math.min(1, lineO)}>
            <line x1={l1[0]} y1={l1[1]} x2={lerp(l1[0], l2[0], lineP)} y2={lerp(l1[1], l2[1], lineP)} stroke={C.green} strokeWidth={5} strokeLinecap="round" />
          </g> : null}
          {drop > 0 ? <g opacity={Math.min(1, drop * 1.4)}>
            <circle cx={px(-1.15)} cy={py(-0.62) - 60 * (1 - drop)} r={12} fill={C.gold} stroke={C.bg} strokeWidth={2} />
            <circle cx={px(-1.15)} cy={py(-0.62) - 60 * (1 - drop)} r={24} fill="none" stroke={C.gold} strokeWidth={3} />
          </g> : null}
        </Svg>
        <Lab x={px(1.9)} y={py(-0.25)} s={30} mono c={C.green} bold={700} at="12.16s" d={10} out="14.56s">{cm('w', C.green)}{cm('^T', C.green)}x = 0</Lab>
        <Tagl x={1780} y={968} t="one simulation" a="r" at="s1" d={6} />
        <Lab x={1780} y={262} a="r" s={30} mono c={C.gold} bold={700} at="17.12s" d={8}>{fm('w^T')}x &gt; 0: choose {fm('C_1')}</Lab>
        <Lab x={915} y={935} s={30} mono c={C.blue} bold={700} at="19.84s">{fm('w^T')}x &lt; 0: choose {fm('C_2')}</Lab>
        {drop > 0 ? <Tagl x={px(-1.15) - 150} y={py(-0.62) + 60} t="for example" o={Math.min(1, drop * 1.4)} /> : null}
      </div> : null}
      <Lab x={110} y={760} s={36} c={C.green} w={680} at="27.68s" d={10} bold={700}>linearly separable: some line splits the classes</Lab>
    </>
  );
};

// ---------------------------------------------------------------- F07 Probabilities and many classes
const OV = [1.2, 2.6, 0.3];
const EV = OV.map(Math.exp), ES = EV.reduce((a, b) => a + b, 0), PV = EV.map(e => e / ES);
const TY7 = [400, 590, 780];
export const F07: React.FC = () => {
  const S = useS();
  // phase 0: the arm freed, the sigmoid traced
  const p0 = 1 - S.lin('14.80s', 10);
  const pins = 1 - S.ease('5.04s', 14);
  const tr = S.lin('7.32s', 80);
  const aD = -6 + 12 * tr;
  const qx = (a: number) => 1060 + a * 66, qy = (v: number) => 690 - v * 340;
  const armV = S.on('7.32s') ? sig(aD) : 0;
  const curve = S.on('7.32s') ? pth(Array.from({length: 121}, (_, i) => -6 + (12 * i) / 120).filter(a => a <= aD).map(a => [qx(a), qy(sig(a))])) : '';
  // phase 1: the gantry
  const p1 = S.on('14.80s') ? (1 - S.lin('s2', 12)) : 0;
  const gan = S.ease('14.80s', 16);
  const wires = S.ease('16.64s', 20);
  const pack = S.ease('21.52s', 24);
  const INS = [{y: 400, t: 'x_0', c: C.slate}, {y: 520, t: 'x_1', c: C.blue}, {y: 760, t: 'x_d', c: C.blue}];
  const rowY = (i: number) => lerp(TY7[i] - 46, 520 + i * 66, pack);
  // phase 2: softmax bars
  const p2 = S.on('s2');
  const grow = S.ease('30.08s', 22), stack = S.ease('31.84s', 26);
  const BASE = 900, BXs = [230, 390, 550];
  const hPx = (i: number) => lerp(lerp(OV[i] * 60, EV[i] * 38, grow), PV[i] * 500, stack);
  // phase 3
  const p3 = S.on('s3');
  return (
    <>
      <H color={C.violet}>Probabilities and many classes</H>
      {p0 > 0 ? <div style={{position: 'absolute', inset: 0, opacity: p0}}>
        <Svg>
          <Arm x={300} y={520} v={armV} pins={pins} s={1.4} post={150} />
          {S.on('5.04s') ? <g opacity={S.lin('5.04s', 10)}>
            <line x1={qx(-6.3)} y1={qy(0)} x2={qx(6.4)} y2={qy(0)} stroke={C.dim} strokeWidth={3} />
            <line x1={qx(0)} y1={qy(0)} x2={qx(0)} y2={qy(1.12)} stroke={C.dim} strokeWidth={2} strokeDasharray="5 6" />
            <line x1={qx(-6.3)} y1={qy(1)} x2={qx(6.3)} y2={qy(1)} stroke={rgba(C.dim, 0.5)} strokeWidth={2} strokeDasharray="5 8" />
          </g> : null}
          {curve ? <path d={curve} fill="none" stroke={C.violet} strokeWidth={5} /> : null}
          {S.on('7.32s') ? <circle cx={qx(aD)} cy={qy(sig(aD))} r={13} fill={C.cyan} /> : null}
        </Svg>
        <Lab x={qx(6.4) + 14} y={qy(0)} s={28} mono c={C.dim} at="5.04s">a</Lab>
        <Lab x={qx(-6.3) - 14} y={qy(1)} a="r" s={26} mono c={C.dim} at="5.04s">1</Lab>
        <Lab x={qx(-6.3) - 14} y={qy(0)} a="r" s={26} mono c={C.dim} at="5.04s">0</Lab>
        <Lab x={qx(-6)} y={qy(0) + 40} s={26} mono c={C.dim} at="5.04s">−6</Lab>
        <Lab x={qx(6)} y={qy(0) + 40} a="r" s={26} mono c={C.dim} at="5.04s">6</Lab>
        <Lab x={qx(0)} y={830} a="c" s={40} mono c={C.text} bold={700} at="10.24s">y = sigmoid({fm('w^T')}x) ≈ P({fm('C_1')} | x)</Lab>
      </div> : null}
      {p1 > 0 ? <div style={{position: 'absolute', inset: 0, opacity: p1}}>
        <Svg>
          {wires > 0 ? INS.map((n, i) => TY7.map((ty, k) => <line key={i + '_' + k} x1={300} y1={n.y} x2={lerp(300, 1452, wires)} y2={lerp(n.y, ty, wires)} stroke={rgba(n.c, 0.5)} strokeWidth={2.5} opacity={1 - 0.7 * pack} />)) : null}
          {gan > 0 ? <g opacity={gan}>
            <rect x={1470} y={300} width={20} height={600} rx={4} fill={C.slate} />
            {TY7.map((ty, k) => <g key={k}>
              <line x1={1500} y1={ty - 10} x2={1820} y2={ty - 10} stroke={C.paper} strokeWidth={3} opacity={0.8} />
              <line x1={1500} y1={ty + 10} x2={1820} y2={ty + 10} stroke={C.paper} strokeWidth={3} opacity={0.8} />
              {Array.from({length: 9}, (_, j) => <line key={j} x1={1520 + j * 34} y1={ty - 20} x2={1520 + j * 34} y2={ty + 20} stroke={rgba(C.slate, 0.4)} strokeWidth={4} />)}
              <rect x={1452} y={ty - 40} width={56} height={80} rx={14} fill="#0d0f13" stroke={C.violet} strokeWidth={3.5} />
              <circle cx={1480} cy={ty} r={14} fill={C.violet} />
            </g>)}
          </g> : null}
          {pack > 0 ? <g fill="none" stroke={C.violet} strokeWidth={4} opacity={pack}>
            <path d="M1058,476 h-14 v176 h14" /><path d="M1404,476 h14 v176 h-14" />
          </g> : null}
        </Svg>
        {INS.map((n, i) => <React.Fragment key={i}>
          <Lab x={270} y={n.y} a="r" s={34} mono c={n.c} bold={700} at="16.64s">{fm(n.t)}</Lab>
        </React.Fragment>)}
        <Lab x={258} y={642} a="c" s={34} c={C.blue} at="16.64s" bold={700}>⋮</Lab>
        {['y_1', 'y_2', 'y_K'].map((t, k) => <Lab key={k} x={1700} y={TY7[k] - 46} a="c" s={30} mono c={C.violet} bold={700} at="14.80s">{fm(t)}</Lab>)}
        <Tagl x={1500} y={930} at="14.80s" />
        {['1', '2', 'K'].map((i, k) => (
          <Lab key={k} x={1230} y={rowY(k)} a="c" s={30} mono c={C.gold} bold={700} at="18.84s" d={k * 5} style={{background: rgba(C.bg, 0.9), padding: '4px 12px', borderRadius: 10}}>
            {fm(`w_{${i}0}`)} {fm(`w_{${i}1}`)} … {fm(`w_{${i}d}`)}
          </Lab>
        ))}
        <Lab x={1230} y={440} a="c" s={32} c={C.violet} bold={700} at="21.52s" d={14}>W, K × (d + 1)</Lab>
        <Lab x={1230} y={720} a="c" s={44} mono c={C.text} bold={700} at="24.48s">y = {cm('W', C.violet)}{cm('x', C.blue)}</Lab>
      </div> : null}
      {p2 ? <div style={{position: 'absolute', inset: 0, opacity: S.lin('s2', 12)}}>
        <Lab x={120} y={300} s={40} mono c={C.text} bold={700} at="28.80s">{fm('y_i')} = <Fr n={<>exp {fm('o_i')}</>} d={<>{fm('Σ_k')} exp {fm('o_k')}</>} /></Lab>
        <Svg>
          <line x1={180} y1={BASE} x2={1000} y2={BASE} stroke={C.dim} strokeWidth={3} />
          {OV.map((_, i) => {
            const below = PV.slice(0, i).reduce((a, b) => a + b * 500, 0);
            const x = lerp(BXs[i], 760, stack), y = BASE - hPx(i) - below * stack;
            const cols = [C.violet, C.cyan, C.gold];
            return <rect key={i} x={x} y={y} width={110} height={hPx(i)} rx={6} fill={rgba(cols[i], 0.7)} stroke={stack > 0.5 ? C.bg : 'none'} strokeWidth={3} />;
          })}
          {S.on('35.04s') ? <path d={`M890,${BASE} h16 v-500 h-16`} fill="none" stroke={C.text} strokeWidth={4} opacity={S.lin('35.04s', 10)} /> : null}
          {stack > 0.5 ? <g opacity={(stack - 0.5) * 2}>
            <line x1={740} y1={BASE - 500} x2={880} y2={BASE - 500} stroke={C.dim} strokeWidth={2} strokeDasharray="5 6" />
          </g> : null}
        </Svg>
        {OV.map((o, i) => {
          const nm = ['o_1', 'o_2', 'o_K'][i];
          const below = PV.slice(0, i).reduce((a, b) => a + b * 500, 0);
          const yTop = BASE - hPx(i) - below * stack;
          return <React.Fragment key={i}>
            {stack < 0.5 ? <Lab x={BXs[i] + 55} y={BASE + 34} a="c" s={28} mono c={C.text} o={1 - stack * 2}>{fm(nm)}</Lab> : null}
            {stack < 0.3 ? <Lab x={BXs[i] + 55} y={yTop - 26} a="c" s={26} mono c={C.paper} o={1 - stack * 3}>{grow > 0.5 ? EV[i].toFixed(1) : o.toFixed(1)}</Lab> : null}
            {stack > 0.7 ? <Lab x={815} y={yTop + hPx(i) / 2} a="c" s={26} mono c={C.bg} bold={800} o={(stack - 0.7) * 3.3}>{PV[i].toFixed(2)}</Lab> : null}
          </React.Fragment>;
        })}
        <Lab x={720} y={BASE - 500} a="r" s={26} mono c={C.dim} at="31.84s" d={20}>1</Lab>
        <Lab x={230} y={390} s={26} c={C.dim} at="30.08s" w={380}>{grow > 0.5 && stack < 0.5 ? 'exp of each output' : ''}</Lab>
        <Lab x={926} y={BASE - 250} s={28} c={C.text} w={240} at="35.04s" bold={700}>needs every output at once</Lab>
        <Tagl x={180} y={960} t="for example" at="s2" d={6} />
      </div> : null}
      {p3 ? <div style={{position: 'absolute', inset: 0}}>
        <Svg>
          {S.on('37.76s') ? [0, 1, 2, 3, 4].map(i => <circle key={i} cx={1300} cy={420 + i * 100} r={18} fill={C.blue} opacity={S.lin('37.76s', 10, i * 2)} />) : null}
          {S.on('37.76s') ? [0, 1].map(k => <circle key={k} cx={1700} cy={570 + k * 200} r={22} fill={rgba(C.violet, 0.3)} stroke={C.violet} strokeWidth={4} opacity={S.lin('37.76s', 10, 12)} />) : null}
          {S.on('41.52s') ? [0, 1, 2, 3, 4].flatMap(i => [0, 1].map(k => {
            const p = S.ease('41.52s', 14);
            return <line key={i + '' + k} x1={1320} y1={420 + i * 100} x2={lerp(1320, 1676, p)} y2={lerp(420 + i * 100, 570 + k * 200, p)} stroke={rgba(C.violet, 0.6)} strokeWidth={3} />;
          })) : null}
        </Svg>
        <Lab x={1300} y={350} a="c" s={30} mono c={C.blue} bold={700} at="37.76s">d = 5</Lab>
        <Lab x={1700} y={500} a="c" s={30} mono c={C.violet} bold={700} at="37.76s" d={12}>K = 2</Lab>
        <Lab x={1500} y={950} a="c" s={32} c={C.violet} bold={700} at="41.52s" d={4}>a linear map to fewer dimensions</Lab>
        <Tagl x={1780} y={300} t="for example" a="r" at="37.76s" d={12} />
      </div> : null}
    </>
  );
};
