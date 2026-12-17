// Scenes for section 5: Outro
import React from 'react';
import {C, H, Svg, rgba, useS} from '../kit';
import {D, Txt, Say, txt, tx, lerp, mix, RTree, Box, RCard, Pl, PX, PY, PP, PlaneG, Peg, Hollow, Fence, Mk, Bishop, Oval, StrikeL, Pen, UnbendTree} from '../motifs';

const TB: Box = {x: 90, y: 300, w: 540, h: 230};
const PB: Pl = {x: 720, y: 300, s: 360};
const PD: Pl = {x: 1300, y: 300, s: 250};
const PE: Pl = {x: 1600, y: 300, s: 230, lo: -3, hi: 3};
const in1 = (p: number[]) => p[0] <= 4.43 && p[1] > 5.73 && p[0] > 0.77;
const in2 = (p: number[]) => p[1] <= 2.82 && p[0] > 5.93 && p[0] <= 9.13 && p[1] > 1.0;

export const F23: React.FC = () => {
  const S = useS();
  // column 1: path → strip → card → pen
  const lit = S.ease('1.4s', 16);
  const toCard = S.ease('5.4s', 18);
  const strike = S.ease('7.7s', 18);
  // column 2
  const fence = S.ease('9.8s', 24);
  const lift = S.ease('14.3s', 24);
  const gain = S.lin('17.0s', 12);
  // column 3
  const bish = S.ease('21.2s', 20);
  const ell = S.ease('22.0s', 20);
  const omni = S.lin('27.4s', 12);
  const fin = S.on('s1');
  const u = [0, 1, 2, 3].map(i => S.ease('s1', 12, i * 4));
  const c1 = D.pos.filter(in1), c2 = D.pos.filter(in2);
  const B1 = D.coverBoxes[0], B2 = D.coverBoxes[1];
  const box = (B: number[][]) => { const [x0, y1] = PP(PB, B[0][0], B[1][1]), [x1, y0] = PP(PB, B[1][0], B[0][1]); return [[x0, y1], [x1, y1], [x1, y0], [x0, y0]] as [number, number][]; };
  const colO = (k: string) => S.lin(k, 10);
  return (
    <>
      <H color={C.green}>Paths, rules, slants</H>
      <Txt x={90} y={232} s={26} w={800} c={C.violet} o={colO('1.4s')} style={{letterSpacing: 2, textTransform: 'uppercase'}}>paths are rules</Txt>
      <Txt x={720} y={232} s={26} w={800} c={C.green} o={colO('9.8s')} style={{letterSpacing: 2, textTransform: 'uppercase'}}>rules grown directly</Txt>
      <Txt x={1300} y={232} s={26} w={800} c={C.cyan} o={colO('21.2s')} style={{letterSpacing: 2, textTransform: 'uppercase'}}>slanted and curved</Txt>
      {/* column 1 */}
      <RTree b={TB} s={24} o={S.lin('1.4s', 10)} lit={{rp: lit, pA: lit}} labels={false} />
      {S.on('1.4s') ? (
        <div style={{position: 'absolute', left: 90, top: 590, width: 500, height: 96, borderRadius: 10, border: `2px solid ${rgba(C.slate, 0.6)}`, background: C.panel2, opacity: S.lin('1.4s', 10, 12) * (1 - toCard),
          padding: '12px 18px', boxSizing: 'border-box', ...txt(26, 600, C.text)}}>
          More than 18.5 months and on plan A: <span style={{color: C.green, fontWeight: 800}}>77 % renew</span>
        </div>
      ) : null}
      {S.on('5.4s') ? (
        <>
          {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: 104 + i * 7, top: 620 + i * 7, width: 460, height: 230, borderRadius: 14, border: `2px solid ${rgba(C.violet, 0.4)}`, background: C.panel, opacity: toCard}} />)}
          <RCard x={lerp(90, 90, toCard)} y={lerp(590, 600, toCard)} w={460} name="R1" s={28} o={toCard} lines={[{t: 'months > 18.5'}, {t: 'plan = A'}]} then="y = 0.77">
            <StrikeL x={20 + 28 * 2.5 - 4} y={28 * 1.25 + 22 + 21} w={28 * 0.6 * 13 + 10} p={strike} />
          </RCard>
          {S.on('7.7s') && !S.on('7.7s', 26) ? <Pen x={lerp(90 + 90, 90 + 330, strike)} y={600 + 28 * 1.25 + 22 + 24} /> : null}
          <Txt x={90} y={880} s={26} w={700} c={C.violet} o={toCard}>rule base</Txt>
        </>
      ) : null}
      {/* column 2: the covering board */}
      {S.on('9.8s') ? (
        <>
          <Svg>
            <g opacity={colO('9.8s')}>
              <PlaneG p={PB} />
              {D.neg.map((p: number[], i: number) => <Hollow key={i} x={PX(PB, p[0])} y={PY(PB, p[1])} r={5} />)}
              {[box(B1), box(B2)].map((bb, j) => bb.map((a, i) => <Fence key={j + '_' + i} a={a} b={bb[(i + 1) % 4]} p={fence} c={j ? C.cyan : C.violet} />))}
              {D.pos.map((p: number[], i: number) => {
                const k1 = c1.indexOf(p), k2 = c2.indexOf(p);
                const to: [number, number] = k1 >= 0 ? [PB.x + 20 + (k1 % 7) * 22, 720 + Math.floor(k1 / 7) * 24] : [PB.x + 210 + (k2 % 7) * 22, 720];
                const q = mix([PX(PB, p[0]), PY(PB, p[1])], to, lift);
                return <Peg key={i} x={q[0]} y={q[1]} r={7} />;
              })}
            </g>
          </Svg>
          {S.on('14.3s') ? <>
            <div style={{position: 'absolute', left: PB.x, top: 696, width: 180, height: 72, borderRadius: 10, border: `2px dashed ${C.violet}`, opacity: S.lin('14.3s', 10)}} />
            <div style={{position: 'absolute', left: PB.x + 196, top: 696, width: 164, height: 48, borderRadius: 10, border: `2px dashed ${C.cyan}`, opacity: S.lin('14.3s', 10)}} />
          </> : null}
          {S.on('17.0s') ? <>
            <div style={{position: 'absolute', left: PB.x, top: 800, width: 14 * 16 * gain, height: 60, background: rgba(C.gold, 0.3), border: `2.5px solid ${C.gold}`, boxSizing: 'border-box'}} />
            <Txt x={PB.x + 240} y={806} s={30} w={800} c={C.gold} mono o={gain}>gain</Txt>
          </> : null}
        </>
      ) : null}
      {/* column 3 */}
      {S.on('21.2s') ? (
        <Svg>
          <g opacity={colO('21.2s')}>
            <PlaneG p={PD} squares={5} />
            {D.ob.filter((_: any, i: number) => i % 2 === 0).map((p: number[], i: number) => <Mk key={i} x={PX(PD, p[0])} y={PY(PD, p[1])} k={p[2]} r={4.5} />)}
            {(() => { const a = PP(PD, 0, 0.3), b = mix(a, PP(PD, 9.7, 10), bish); return <><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.cyan} strokeWidth={5} /><Bishop x={b[0]} y={b[1] + 8} z={0.5} c={C.text} o={1 - S.lin('22.0s', 10)} /></>; })()}
          </g>
          {S.on('22.0s') ? <g opacity={colO('22.0s')}>
            <PlaneG p={PE} squares={6} />
            <ellipse cx={PX(PE, 0)} cy={PY(PE, 0)} rx={(2 / 6) * PE.s} ry={(Math.SQRT2 / 6) * PE.s} fill="none" stroke={C.cyan} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ell} />
          </g> : null}
        </Svg>
      ) : null}
      {S.on('27.4s') ? (
        <>
          <Svg>
            {[[1570, 650, 1450, 740], [1570, 650, 1690, 740], [1450, 740, 1390, 820], [1450, 740, 1510, 820], [1690, 740, 1630, 820], [1690, 740, 1750, 820]].map(([a, b, c, d], i) =>
              <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={C.slate} strokeWidth={3} opacity={omni} />)}
          </Svg>
          <Oval x={1570} y={650} w={130} h={54} t="" c={C.gold} o={omni} />
          <Oval x={1450} y={740} w={100} h={44} t="" c={C.cyan} o={omni} />
          <Oval x={1690} y={740} w={100} h={44} t="" c={C.cyan} o={omni} />
          {[1390, 1510, 1630, 1750].map((x, i) => <Oval key={i} x={x} y={820} w={70} h={36} t="" c={C.violet} o={omni} />)}
          <Txt x={1300} y={880} s={26} w={600} c={C.dim} o={omni}>chosen node by node</Txt>
        </>
      ) : null}
      {/* the close */}
      {fin ? (
        <>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: rgba(C.bg, 0.94 * S.lin('s1', 10))}} />
          <UnbendTree x={380} y={420} w={300} h={300} u={u} trunkU={S.ease('s1', 12, 16)} />
          <Say at="31.8s" x={760} y={500} s={96} w={800} c={C.green}>Branches Into Rules</Say>
        </>
      ) : null}
    </>
  );
};
void tx; void Fence; void Say;
