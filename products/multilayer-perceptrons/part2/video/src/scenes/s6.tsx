// Scenes for section 6: In practice
import React from 'react';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {Pipe, Water, Valve, Chamber, Lb, Tx, Badge, Panel, Pt, onPoly, cl01, lerp, sig, tex, UCard, XorSq, XorLabels, sq, clipLine, D, Pl, px, py, path, fpath} from '../motifs';

// ---------------------------------------------------------------- F22 · S6.1 The whole algorithm
const CODE: [string, string, number][] = [
  ['3.84s', 'initialise all v_ih and w_hj', 0],
  ['3.84s', '  at random in (−0.01, 0.01)', 0],
  ['8.64s', 'repeat:', 0],
  ['8.64s', '  for each (x, r) in random order:', 0],
  ['11.04s', '    z_h ← sigmoid(w_hᵀx)', 1],
  ['13.44s', '    y_i ← v_iᵀz', 1],
  ['14.48s', '    Δv_i ← η (r_i − y_i) z', 2],
  ['14.48s', '    Δw_h ← η [Σ_i (r_i − y_i) v_ih] z_h(1 − z_h) x', 2],
  ['19.28s', '    v_i ← v_i + Δv_i;  w_h ← w_h + Δw_h', 3],
  ['22.08s', 'until the error stops falling', 4],
];
const LOOP: Pt[] = [[1180, 450], [1800, 450], [1800, 790], [1180, 790], [1180, 450]];
const VX = [1310, 1490, 1670];
export const F22: React.FC = () => {
  const S = useS();
  const lit = (k: string, nextK?: string) => S.lin(k, 8) * (nextK ? 1 - 0.55 * S.lin(nextK, 8) : 1);
  const next: Record<string, string> = {'3.84s': '8.64s', '8.64s': '11.04s', '11.04s': '13.44s', '13.44s': '14.48s', '14.48s': '19.28s', '19.28s': '22.08s'};
  const rnd0 = [0.18, 0.1, 0.22];
  const small = S.ease('3.84s', 14);
  const upd = S.ease('19.28s', 14);
  // token: forward along the top leg, back along the right and bottom legs, through the station
  let tok: Pt | null = null;
  if (S.on('11.04s') && !S.on('20.80s')) {
    const f1 = S.ease('11.04s', 80), f2 = S.ease('14.48s', 100), f3 = S.ease('19.28s', 30);
    const t = f3 > 0 ? 0.75 + 0.25 * f3 : f2 > 0 ? 0.25 + 0.5 * f2 : 0.25 * f1;
    tok = onPoly(LOOP, t);
  }
  const level = 1 - 0.75 * S.ease('3.84s', Math.max(1, S.at('22.08s') - S.at('3.84s')));
  const shut = S.ease('22.08s', 14);
  const order = S.on('8.64s') ? [3, 0, 4, 1, 2] : [0, 1, 2, 3, 4];
  const sh = S.ease('8.64s', 14);
  return (
    <>
      <H color={C.green}>The whole algorithm</H>
      <Panel x={100} y={250} w={900} h={720} c={C.green} at="0.80s" pad="24px 28px">
        <div style={{fontSize: 24, fontWeight: 700, color: C.green, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 14, fontFamily: FONT}}>online backpropagation</div>
        {CODE.map(([k, t], i) => {
          const o = S.on(k) ? 0.35 + 0.65 * lit(k, next[k]) : 0.3;
          return <div key={i} style={{fontFamily: MONO, fontSize: 26, lineHeight: '58px', color: S.on(k) && (!next[k] || !S.on(next[k])) ? C.text : C.dim, opacity: o, whiteSpace: 'pre', borderLeft: `5px solid ${S.on(k) && (!next[k] || !S.on(next[k])) ? C.green : 'transparent'}`, paddingLeft: 12}}>{tex(t)}</div>;
        })}
      </Panel>
      <Svg>
        <g opacity={S.lin('0.80s', 12)}>
          {/* loop */}
          <Pipe a={LOOP[0]} b={LOOP[1]} w={20} tint={rgba(C.cyan, 0.75)} />
          <Pipe a={LOOP[1]} b={LOOP[2]} w={20} />
          <Pipe a={LOOP[2]} b={LOOP[3]} w={20} tint={rgba(C.rose, 0.75)} />
          <Pipe a={LOOP[3]} b={LOOP[4]} w={20} />
          {VX.map((x, k) => <Valve key={k} a={[x - 40, 450]} b={[x + 40, 450]} t={0.5} r={15} open={lerp(0, rnd0[k], small) + 0.12 * upd} />)}
          <Chamber x={1400} y={450} r={30} />
          <Chamber x={1580} y={450} r={30} />
          <circle cx={1180} cy={790} r={36} fill={rgba(C.green, 0.2)} stroke={C.green} strokeWidth={5} />
          {upd > 0 && upd < 1 ? <circle cx={1180} cy={790} r={36 + 30 * upd} fill="none" stroke={C.green} strokeWidth={4} opacity={1 - upd} /> : null}
          {/* hopper */}
          <path d="M1110,270 L1250,270 L1200,350 L1160,350 Z" fill={C.bg} stroke={C.slate} strokeWidth={4} />
          <line x1={1180} y1={350} x2={1180} y2={430} stroke={C.slate} strokeWidth={10} />
          {order.map((o, k) => {
            const x0 = 1135 + k * 22;
            const x = lerp(x0, 1135 + o * 22, sh);
            if (S.on('20.80s') && k === 0) return <rect key={k} x={1170} y={lerp(300, 430, S.ease('20.80s', 12))} width={20} height={20} rx={4} fill={C.blue} />;
            return <rect key={k} x={x} y={292 - (k % 2) * 4} width={18} height={18} rx={4} fill={C.blue} />;
          })}
          <line x1={1158} y1={356} x2={lerp(1158, 1202, shut)} y2={lerp(356 - 30, 356, shut)} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
          {/* error tank and float */}
          <rect x={1300} y={250} width={110} height={150} rx={8} fill={C.bg} stroke={C.slate} strokeWidth={4} />
          <rect x={1304} y={396 - 140 * level} width={102} height={140 * level} fill={rgba(C.rose, 0.35)} />
          <rect x={1330} y={390 - 140 * level - 10} width={50} height={18} rx={8} fill={C.gold} />
          <line x1={1330} y1={390 - 140 * level} x2={1205} y2={lerp(326, 356, shut)} stroke={C.gold} strokeWidth={4} />
          {tok ? <rect x={tok[0] - 13} y={tok[1] - 13} width={26} height={26} rx={5} fill={C.blue} stroke={C.paper} strokeWidth={3} /> : null}
        </g>
      </Svg>
      <Lb x={1480} y={370} a="c" at="11.04s" s={26} c={C.cyan} w={700}>forward</Lb>
      <Lb x={1490} y={820} a="c" at="14.48s" s={26} c={C.rose} w={700}>errors back, changes computed</Lb>
      <Lb x={1490} y={530} a="c" at="18.08s" out="19.28s" s={26} c={C.dim} w={600}>valves still at the current weights</Lb>
      <Lb x={1180} y={850} a="c" at="19.28s" s={26} c={C.green} w={700}>update</Lb>
      <Lb x={1430} y={260} at="3.84s" s={24} c={C.rose} w={600}>error level</Lb>
      <Lb x={1430} y={300} at="22.08s" s={26} c={C.gold} w={700}>stopped falling: inlet shut</Lb>
      <Lb x={1060} y={240} a="c" at="8.64s" s={24} c={C.slate} w={600}>examples</Lb>
    </>
  );
};

// ---------------------------------------------------------------- F23 · S6.2 It does not always work
const X = D.xor;
const GX = (c: number) => 110 + c * 92, GY = (r: number) => 330 + r * 92;
const trap = (u: number) => 0.62 - 0.22 * Math.exp(-(((u - 0.3) / 0.09) ** 2)) - 0.48 * Math.exp(-(((u - 0.72) / 0.1) ** 2)) + 0.3 * (u - 0.5) ** 2;
const TP: Pl = {x: 1360, y: 330, w: 450, h: 330, x0: 0, x1: 1, y0: 0, y1: 0.8};
const waterIn = (u0: number, depth: number, tilt: number) => {
  const surf = (u: number) => trap(u0) + depth + tilt * (u - u0);
  const us = Array.from({length: 121}, (_, i) => u0 - 0.2 + (0.4 * i) / 120).filter(u => u >= 0 && u <= 1 && trap(u) < surf(u));
  // keep the contiguous run around u0
  const run: number[] = [];
  const i0 = us.findIndex(u => u >= u0);
  if (i0 < 0) return '';
  for (let i = i0; i >= 0 && (i === i0 || Math.abs(us[i + 1] - us[i] - 0.4 / 120) < 1e-6); i--) run.unshift(us[i]);
  for (let i = i0 + 1; i < us.length && Math.abs(us[i] - us[i - 1] - 0.4 / 120) < 1e-6; i++) run.push(us[i]);
  if (run.length < 2) return '';
  let d = run.map((u, i) => `${i ? 'L' : 'M'}${px(TP, u).toFixed(1)},${py(TP, surf(u)).toFixed(1)}`).join(' ');
  d += ' ' + run.slice().reverse().map(u => `L${px(TP, u).toFixed(1)},${py(TP, trap(u)).toFixed(1)}`).join(' ');
  return d + 'Z';
};
export const F23: React.FC = () => {
  const S = useS();
  const big = S.lin('2.24s', 12) * (1 - S.lin('5.36s', 12));
  const gridO = S.lin('5.36s', 12);
  const zw = S.on('8.80s') && !S.on('10.30s');
  const zp = S.lin('8.80s', 45);
  const zAmt = Math.max(0, 70 * Math.sin(Math.PI * zp));
  const zs = 1 + 0.16 * Math.sin(Math.PI * zp);
  const okFill = S.lin('s1', 10);
  const failFill = S.lin('29.00s', 10);
  const succ = S.ease('13.28s', 18) * (1 - S.lin('30.72s', 12));
  const fail = S.ease('30.72s', 18);
  const qS = {x: 960, y: 330, s: 380};
  const qF = {x: 960, y: 330, s: 330};
  const l1 = clipLine([X.cut1, -1, -1]), l2 = clipLine([-X.cut2, 1, 1]);
  const slosh = S.on('36.00s') ? 0.5 * Math.sin((S.f - S.at('36.00s')) / 3.2) * Math.exp(-(S.f - S.at('36.00s')) / 26) : 0;
  const drops = [0.12, 0.45, 0.62, 0.92];
  const grid = (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${zs})`, transformOrigin: '50% 50%'}}>
      <Svg style={{left: -90, top: -300}}>
        {Array.from({length: 40}, (_, i) => {
          const c = i % 8, r = Math.floor(i / 8), ok = X.ok[i];
          const fillC = ok ? rgba(C.green, 0.55 * okFill) : rgba(C.rose, 0.55 * failFill);
          return <g key={i} opacity={gridO * S.lin('5.36s', 8, (i % 8) + r)}>
            <rect x={GX(c)} y={GY(r)} width={76} height={76} rx={8} fill={rgba(C.panel2, 0.9)} stroke={C.slate} strokeWidth={2} />
            <rect x={GX(c)} y={GY(r)} width={76} height={76} rx={8} fill={fillC} />
            {[[0, 0], [0, 1], [1, 0], [1, 1]].map(([u, v], k) => <circle key={k} cx={GX(c) + 14 + u * 48} cy={GY(r) + 62 - v * 48} r={6} fill={(u ^ v) ? C.green : C.bg} stroke={(u ^ v) ? C.green : C.paper} strokeWidth={2} />)}
            {i === 0 && succ > 0 ? <rect x={GX(c) - 4} y={GY(r) - 4} width={84} height={84} rx={10} fill="none" stroke={C.green} strokeWidth={4} /> : null}
            {i === 1 && fail > 0 ? <rect x={GX(c) - 4} y={GY(r) - 4} width={84} height={84} rx={10} fill="none" stroke={C.rose} strokeWidth={4} /> : null}
          </g>;
        })}
      </Svg>
    </div>
  );
  const sQ = (u: number, v: number) => sq(qS, u, v);
  return (
    <>
      <H color={C.rose}>It does not always work</H>
      <Svg>{big > 0 ? <XorSq q={{x: 320, y: 360, s: 320}} o={big} /> : null}</Svg>
      <Fx x={90} y={300} w={760} h={480} effects={zw ? [zoomBlur({amount: zAmt, center: [0.5, 0.5], samples: 24})] : []}>{grid}</Fx>
      <Lb x={110} y={800} at="5.36s" s={30} c={C.text} w={600}>40 random starts · one simulation</Lb>
      <Lb x={110} y={850} at="8.80s" s={30} c={C.dim} w={600}>4000 passes each · weights from (−1, 1) · η = 0.5</Lb>
      <Lb x={110} y={910} at="s1" s={34} c={C.green} w={800}>26 of 40 learn it</Lb>
      <Lb x={480} y={910} at="29.00s" s={34} c={C.rose} w={800}>14 get stuck</Lb>
      {/* the first success */}
      {succ > 0 ? <>
        <Svg>
          <g opacity={succ}>
            <XorSq q={qS} pts={false} />
            {S.on('24.40s') ? <polygon points={[[X.cut1, 0], [1, 0], [1, X.cut2 - 1], [X.cut2 - 1, 1], [0, 1], [0, X.cut1]].map(([u, v]) => sQ(u, v).join(',')).join(' ')} fill={rgba(C.green, 0.25 * S.lin('24.40s', 10))} /> : null}
            {S.on('15.84s') ? <g opacity={S.lin('15.84s', 8) * (1 - S.lin('17.20s', 10))}>
              <line x1={sQ(0.5, 0)[0]} y1={sQ(0.5, 0)[1]} x2={sQ(1, 0.5)[0]} y2={sQ(1, 0.5)[1]} stroke={C.slate} strokeWidth={4} strokeDasharray="10 8" />
              <line x1={sQ(0, 0.5)[0]} y1={sQ(0, 0.5)[1]} x2={sQ(0.5, 1)[0]} y2={sQ(0.5, 1)[1]} stroke={C.slate} strokeWidth={4} strokeDasharray="10 8" />
            </g> : null}
            {l1 && S.on('17.44s') ? <line x1={sQ(...l1[0])[0]} y1={sQ(...l1[0])[1]} x2={lerp(sQ(...l1[0])[0], sQ(...l1[1])[0], S.ease('17.44s', 14))} y2={lerp(sQ(...l1[0])[1], sQ(...l1[1])[1], S.ease('17.44s', 14))} stroke={C.cyan} strokeWidth={5} /> : null}
            {l2 && S.on('20.72s') ? <line x1={sQ(...l2[0])[0]} y1={sQ(...l2[0])[1]} x2={lerp(sQ(...l2[0])[0], sQ(...l2[1])[0], S.ease('20.72s', 14))} y2={lerp(sQ(...l2[0])[1], sQ(...l2[1])[1], S.ease('20.72s', 14))} stroke={C.cyan} strokeWidth={5} /> : null}
            <XorSq q={qS} />
          </g>
        </Svg>
        <XorLabels q={qS} o={succ} />
        <Lb x={qS.x} y={qS.y - 56} at="13.28s" out="30.72s" s={28} c={C.green} w={700}>run 1: a different solution</Lb>
        <Lb x={sQ(0.12, 0.12)[0] + 30} y={sQ(0.12, 0.12)[1] - 70} at="17.44s" out="30.72s" s={26} c={C.cyan} mono w={700} t="z₁" />
        <Lb x={sQ(0.88, 0.88)[0] - 50} y={sQ(0.88, 0.88)[1] + 34} at="20.72s" out="30.72s" s={26} c={C.cyan} mono w={700} t="z₂" />
        <Lb x={sQ(0.5, 0.5)[0] + 10} y={sQ(0.5, 0.5)[1] - 18} at="24.40s" out="30.72s" s={30} c={C.green} mono w={800}>y = 1</Lb>
        {S.on('26.00s') ? <div style={{position: 'absolute', left: 1420, top: 340, opacity: S.lin('26.00s', 10) * (1 - S.lin('30.72s', 12)), fontFamily: MONO, fontSize: 30, color: C.text, lineHeight: '58px'}}>
          <div style={{color: C.dim}}>{tex('x₁x₂   z₁    z₂    y')}</div>
          {['00', '01', '10', '11'].map((r, i) => <div key={r} style={{whiteSpace: 'pre'}}>{`${r}   ${X.Z[i][0].toFixed(2)}  ${X.Z[i][1].toFixed(2)}  `}<span style={{color: X.y[i] > 0.5 ? C.green : C.text}}>{X.y[i].toFixed(2)}</span></div>)}
        </div> : null}
      </> : null}
      {/* a typical failure and the trap */}
      {fail > 0 ? <>
        <Svg><g opacity={fail}><XorSq q={qF} /></g></Svg>
        <XorLabels q={qF} o={fail} />
        <Lb x={qF.x} y={qF.y - 56} at="30.72s" s={28} c={C.rose} w={700}>a stuck run: outputs</Lb>
        {[[0, 0], [0, 1], [1, 0], [1, 1]].map(([u, v], i) => <Lb key={i} x={sq(qF, u, v)[0] + (u ? -16 : 16)} y={sq(qF, u, v)[1] + (v ? 18 : -58)} a={u ? 'r' : 'l'} at="30.72s" d={6} s={30} c={Math.abs(X.failY[i] - 0.5) < 0.1 ? C.rose : C.green} mono w={700}>{X.failY[i].toFixed(2)}</Lb>)}
      </> : null}
      {S.on('35.68s') ? <>
        <Svg>
          <g opacity={S.lin('35.68s', 10)}>
            <path d={fpath(TP, trap, 0, 1, 200)} fill="none" stroke={C.pipe} strokeWidth={18} strokeLinecap="round" />
            <path d={fpath(TP, trap, 0, 1, 200)} fill="none" stroke={C.bg} strokeWidth={10} strokeLinecap="round" />
            <path d={waterIn(0.3 + 0.025 * slosh, 0.05, 0.6 * slosh)} fill={rgba(C.blue, 0.8)} />
            {S.on('46.36s') ? <path d={waterIn(0.72, 0.05, 0)} fill={rgba(C.blue, 0.8)} opacity={S.lin('46.36s', 8)} /> : null}
            {S.on('44.24s') ? drops.map((u, k) => { const t = S.ease('44.24s', 18, k * 3); return t < 1 ? <circle key={k} cx={px(TP, u)} cy={lerp(TP.y - 30, py(TP, trap(u)) - 10, t)} r={9} fill={C.blue} /> : null; }) : null}
            {S.on('46.36s') ? <circle cx={px(TP, 0.72)} cy={py(TP, trap(0.72)) - 8} r={44} fill="none" stroke={C.green} strokeWidth={5} opacity={S.lin('46.36s', 8)} /> : null}
          </g>
        </Svg>
        <Badge x={1880} a="r" y={TP.y + TP.h + 64} t="illustration: error along one direction" o={S.lin('35.68s', 10)} />
        <Lb x={TP.x} y={TP.y + TP.h + 112} at="36.00s" s={28} c={C.text} w={600} width={480}>small steps no longer reduce its error</Lb>
        <Lb x={TP.x} y={TP.y + TP.h + 160} at="44.24s" s={28} c={C.text} w={600} width={480}>train from several random starts</Lb>
        <Lb x={px(TP, 0.72)} y={py(TP, trap(0.72)) + 44} a="c" at="46.36s" s={28} c={C.green} w={800}>keep the best</Lb>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- F24 · S6.3 Errors flow backward
export const F24: React.FC = () => {
  const S = useS();
  const A = 1 - S.lin('s1', 14);
  const q = {x: 130, y: 250, s: 130};
  const B = D.bumps;
  const bp: Pl = {x: 110, y: 450, w: 170, h: 120, x0: -0.5, x1: 0.5, y0: -1.2, y1: 1.2};
  const title = S.ease('25.60s', 18);
  const flow = S.ease('25.60s', 30);
  const py0 = 640, W = 60, ax = 300, bx = 1620;
  return (
    <>
      {A > 0 ? <div style={{opacity: A}}>
        <Svg>
          {S.on('1.04s') ? <g opacity={S.lin('1.04s', 10)}>
            <XorSq q={q} pts={false} />
            {[[0, 1], [1, 0]].map(([u, v], k) => <circle key={k} cx={sq(q, u, v)[0]} cy={sq(q, u, v)[1]} r={10} fill={C.green} />)}
            <circle cx={sq(q, 0, 0)[0]} cy={sq(q, 0, 0)[1]} r={10} fill={C.bg} stroke={C.paper} strokeWidth={3} />
            <circle cx={sq(q, 0, 0)[0]} cy={sq(q, 0, 0)[1]} r={17} fill="none" stroke={C.paper} strokeWidth={3} />
            {S.on('5.20s') ? <line x1={sq(q, 0.6, -0.1)[0]} y1={sq(q, 0.6, -0.1)[1]} x2={lerp(sq(q, 0.6, -0.1)[0], sq(q, -0.1, 0.6)[0], S.ease('5.20s', 14))} y2={lerp(sq(q, 0.6, -0.1)[1], sq(q, -0.1, 0.6)[1], S.ease('5.20s', 14))} stroke={C.gold} strokeWidth={5} /> : null}
          </g> : null}
          {S.on('9.24s') ? <g opacity={S.lin('9.24s', 10)}>
            <rect x={bp.x} y={bp.y} width={bp.w} height={bp.h} rx={6} fill={rgba(C.panel, 0.6)} stroke={C.line} strokeWidth={2} />
            {B.list.map((b: any, k: number) => <path key={k} d={path(bp, B.x, b.y)} fill="none" stroke={C.cyan} strokeWidth={2.5} />)}
            <path d={path(bp, B.x, B.sum)} fill="none" stroke={C.green} strokeWidth={4} />
          </g> : null}
          {S.on('11.92s') ? <g opacity={S.lin('11.92s', 10)}>
            <Pipe a={[290, 630]} b={[110, 630]} w={18} />
            <Water a={[290, 630]} b={[110, 630]} t0={0} t1={S.ease('11.92s', 24)} c={C.rose} w={10} />
          </g> : null}
        </Svg>
        <Lb x={330} y={278} at="1.04s" s={38} w={700} c={C.violet} width={1450} lh={1.25}>a nonlinear hidden layer maps the inputs to a space where a line is enough</Lb>
        <Lb x={330} y={470} at="9.24s" s={38} w={700} c={C.cyan} width={1450} lh={1.25}>one hidden layer can approximate any continuous function, given enough units</Lb>
        <Lb x={330} y={606} at="11.92s" s={38} w={700} c={C.rose} width={1450}>backpropagation: each error flows back along the weights</Lb>
        {S.on('18.32s') ? <UCard x={330} y={720} w={1300} o={S.lin('18.32s', 10)} fs={38} f={S.on('21.60s') ? 'Δw = η × (error received) × (input)' : ' '} labels={['', '', '']}
          slots={[<span style={{fontFamily: FONT, color: C.gold}}>learning factor</span>, <span style={{fontFamily: FONT, color: C.rose}}>error it receives</span>, <span style={{fontFamily: FONT, color: C.blue}}>its input</span>]}
          slotO={[1, S.lin('19.84s', 8), S.lin('21.60s', 8)]} /> : null}
      </div> : null}
      {S.on('25.60s') ? <>
        <Svg>
          <line x1={ax} y1={py0 - W / 2} x2={bx} y2={py0 - W / 2} stroke={C.pipe} strokeWidth={6} opacity={title} />
          <line x1={ax} y1={py0 + W / 2} x2={bx} y2={py0 + W / 2} stroke={C.pipe} strokeWidth={6} opacity={title} />
          <rect x={lerp(bx, ax, flow)} y={py0 - W / 2 + 7} width={Math.max(0, (bx - ax) * flow - 4)} height={W - 14} fill={rgba(C.rose, 0.75)} />
        </Svg>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 400, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 112, color: C.green, opacity: title, transform: `translateY(${(1 - title) * 30}px)`}}>Errors Flow Backward</div>
      </> : null}
    </>
  );
};
