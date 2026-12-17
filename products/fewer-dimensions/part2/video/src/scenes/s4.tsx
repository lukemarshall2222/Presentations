// Scenes for section 4: Multidimensional scaling
import React from 'react';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {C, MONO, FONT, H, Svg, rgba, useS, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {DATA, CITY, CityMap, cityPts, Cap, At, Eq, Frac, mx, txt, lerp, cl01, TILT, MShape} from '../motifs';

// ---------------------------------------------------------------- F15: only distances
const P5 = [[-300, -170], [60, -260], [320, -40], [160, 230], [-230, 190]];
const PAIRS: [number, number][] = [];
for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) PAIRS.push([i, j]);
const SUB = ['₁', '₂', '₃', '₄', '₅'];
const JIT = [[40, 30], [-35, 25], [30, -40], [-30, -35], [45, -20]];
export const F15: React.FC = () => {
  const S = useS();
  const CX = 760, CY = 600;
  const fit = S.ease('22.08s', Math.round((24.24 - 22.08) * 30));
  const pts = P5.map((p, i) => [p[0] + JIT[i][0] * (1 - fit), p[1] + JIT[i][1] * (1 - fit)]);
  // the package: slide, turn, flip, then centre on the origin
  const slide = 170 * S.ease('27.76s', 18) - 170 * S.ease('35.52s', 20);
  const rot = 30 * S.ease('29.36s', 18);
  const flip = 1 - 2 * S.ease('30.08s', 22);
  const wrapOn = S.on('25.52s') && S.f < S.at('33.0s');
  const wrapAmt = wrapOn ? cl01(S.lin('25.52s', 14) * (1 - S.lin('32.5s', 14))) : 0;
  const lbl = S.on('s1');
  const D = PAIRS.map(([a, b]) => Math.hypot(P5[a][0] - P5[b][0], P5[a][1] - P5[b][1]) / 100);
  const pulse = S.on('32.16s') ? Math.sin(Math.PI * cl01((S.f - S.at('32.16s')) / 16)) : 0;
  const listO = S.lin('s1', 12) * (1 - S.lin('34.56s', 10));
  const W = 960, Hh = 700, OX = CX - W / 2, OY = CY - Hh / 2;
  const hull = P5.map(p => `${p[0] * 1.18 + W / 2},${p[1] * 1.18 + Hh / 2}`).join(' ');
  const Config: React.FC<{labels?: boolean}> = ({labels}) => (
    <svg width={W} height={Hh} style={{position: 'absolute', left: 0, top: 0}}>
      {wrapOn ? <polygon points={hull} fill="#20252e" stroke="#20252e" strokeWidth={60} strokeLinejoin="round" /> : null}
      {PAIRS.map(([a, b], k) => {
        const A = pts[a], B = pts[b];
        const ax = A[0] + W / 2, ay = A[1] + Hh / 2, bx = B[0] + W / 2, by = B[1] + Hh / 2;
        const p = S.ease('4.40s', 16, k * 2);
        const len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len;
        const given = D[k] * 100, mx_ = (ax + bx) / 2, my = (ay + by) / 2;
        return (
          <g key={k}>
            <line x1={ax} y1={ay} x2={lerp(ax, bx, p)} y2={lerp(ay, by, p)} stroke={C.cyan} strokeWidth={3} opacity={0.75} />
            {S.on('22.08s') && !S.on('s1') ? <line x1={mx_ - ux * given / 2 - uy * 9} y1={my - uy * given / 2 + ux * 9} x2={mx_ + ux * given / 2 - uy * 9} y2={my + uy * given / 2 + ux * 9} stroke={C.amber} strokeWidth={3} strokeDasharray="8 6" opacity={S.lin('22.08s', 8) * 0.9} /> : null}
          </g>
        );
      })}
      {pts.map((p, i) => <circle key={i} cx={p[0] + W / 2} cy={p[1] + Hh / 2} r={14} fill={C.cyan} stroke={C.bg} strokeWidth={3} opacity={S.lin('4.40s', 10)} />)}
      {labels && S.on('10.68s') ? pts.map((p, i) => <text key={'q' + i} x={p[0] + W / 2 + 22} y={p[1] + Hh / 2 - 16} fill={C.dim} fontFamily={FONT} fontSize={30} fontWeight={700} opacity={S.lin('10.68s', 8) * (1 - S.lin('16.64s', 10))}>?</text>) : null}
    </svg>
  );
  return (
    <>
      <H color={C.cyan}>Only distances</H>
      {/* the plane */}
      {S.on('16.64s') ? (
        <Svg>
          <g opacity={S.lin('16.64s', 12)} transform={`translate(${(1 - S.ease('16.64s', 18)) * -200},0)`}>
            <polygon points="300,350 1260,350 1200,900 240,900" fill={rgba(C.slate, 0.07)} stroke={rgba(C.slate, 0.5)} strokeWidth={2.5} />
          </g>
        </Svg>
      ) : null}
      <Cap x={250} y={910} at="18.40s" c={C.slate} s={30} w={700}>2-D</Cap>
      {S.on('34.56s') ? (
        <Svg>
          <g opacity={S.lin('34.56s', 10)} stroke={C.text} strokeWidth={2.5}>
            <line x1={CX - 60} y1={CY} x2={CX + 60} y2={CY} /><line x1={CX} y1={CY - 60} x2={CX} y2={CY + 60} />
          </g>
        </Svg>
      ) : null}
      <Fx x={OX} y={OY} w={W} h={Hh} effects={wrapOn ? [shrinkwrap({amount: wrapAmt, displacement: 6, highlightIntensity: 0.8, wrinkleDensity: 0.45, edgeTension: 0.5, phase: (S.f - S.at('25.52s')) / 60, seed: 3})] : []}>
        <div style={{position: 'absolute', inset: 0, transform: `translateX(${slide}px) rotate(${rot}deg) scaleX(${flip})`, transformOrigin: '50% 50%'}}>
          <Config labels />
        </div>
      </Fx>
      {/* distance labels on the lines before s1 */}
      {S.on('5.52s') && !lbl ? PAIRS.map(([a, b], k) => {
        const A = pts[a], B = pts[b];
        return <div key={k} style={{position: 'absolute', left: CX + (A[0] + B[0]) / 2 - 26, top: CY + (A[1] + B[1]) / 2 - 18, opacity: S.lin('5.52s', 10, k), padding: '0 4px', borderRadius: 6, background: rgba(C.bg, 0.85), ...txt(24, 700, C.cyan, true)}}>d{SUB[a]}{SUB[b]}</div>;
      }) : null}
      {/* the distance list, outside the wrap */}
      {lbl && listO > 0 ? (
        <div style={{position: 'absolute', left: 1360, top: 300, opacity: listO}}>
          <div style={{...txt(28, 600, C.dim), marginBottom: 10}}>the given distances</div>
          {PAIRS.map(([a, b], k) => <div key={k} style={{...txt(28, 600, C.cyan, true), lineHeight: 1.45, transform: `scale(${1 + 0.08 * pulse})`, transformOrigin: '0 50%'}}>d{SUB[a]}{SUB[b]} = {D[k].toFixed(2)}</div>)}
        </div>
      ) : null}
      <Cap x={1360} y={880} at="32.16s" out="34.56s" c={C.green} s={30} w={700}>not one distance changes</Cap>
      <Illus x={300} y={290} at="4.40s" t="for example" />
      <Cap x={1300} y={330} at="11.68s" out="s1" c={C.dim} s={32}>? coordinates</Cap>
      <Cap x={1300} y={390} at="11.68s" out="s1" c={C.dim} s={32}>? dimensions</Cap>
      <Cap x={1300} y={450} at="14.48s" out="s1" c={C.dim} s={32}>? how measured</Cap>
      <Cap x={1300} y={560} at="22.08s" out="s1" c={C.text} s={28}><span style={{color: C.amber}}>dashed: given</span> · <span style={{color: C.cyan}}>solid: drawn</span></Cap>
      <Cap x={1300} y={610} at="24.24s" out="s1" c={C.green} s={28}>moved until they agree</Cap>
      {/* turned and mirrored copies */}
      {S.on('37.36s') ? [0, 1].map(k => (
        <div key={k} style={{position: 'absolute', left: 1330, top: 290 + k * 330, width: W * 0.36, height: Hh * 0.36, opacity: 0.55 * S.lin('37.36s', 12, k * 4)}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: W, height: Hh, transformOrigin: '0 0', transform: 'scale(0.36)'}}>
            <div style={{position: 'absolute', inset: 0, transform: k === 0 ? 'rotate(-70deg)' : 'scaleX(-1)'}}><Config /></div>
          </div>
        </div>
      )) : null}
      <Cap x={1400} y={560} at="37.36s" c={C.dim} s={24}>turned</Cap>
      <Cap x={1400} y={890} at="37.36s" c={C.dim} s={24}>mirrored</Cap>
      {S.on('39.12s') ? [[1560, 470], [1560, 800], [CX + 220, CY + 270]].map(([x, y], k) => <div key={k} style={{position: 'absolute', left: x, top: y, opacity: S.lin('39.12s', 8), padding: '4px 14px', borderRadius: 999, border: `2px solid ${C.green}`, ...txt(24, 700, C.green)}}>just as good</div>) : null}
    </>
  );
};

// ---------------------------------------------------------------- F16: from distances to dot products
const AB = ['Lis', 'Mad', 'Dub', 'Lon', 'Par', 'Zur', 'Rom', 'Ber', 'Hel', 'Ath', 'Ist', 'Mos'];
export const F16: React.FC = () => {
  const S = useS();
  const D2 = DATA.D2 as number[][], RA = DATA.D2row as number[], GA = DATA.D2all as number;
  const TX = 120, TY = 440, CW = 66, RH = 38, LW = 64;
  const viol = S.lin('38.88s', 16);
  const peel = S.ease('38.88s', 20);
  const col = (S.on('s1') ? 1 : 0);
  const cover = S.ease('45.20s', 20);
  const lift = S.ease('48.48s', 20), stretch = S.ease('49.60s', 20), stand = S.ease('53.52s', 14);
  const margin = 1 - peel;
  // formula slots for b_rs = 1/2 ( … )
  const FY = 330;
  const slots = [{k: '30.52s', x: 1360, t: 'd^2_{r·}', from: [TX + LW + 12 * CW + 30, TY + 6 * RH]}, {k: '32.64s', x: 1470, t: '+ d^2_{·s}', from: [TX + LW + 6 * CW, TY + 12 * RH + 50]},
    {k: '34.40s', x: 1620, t: '− d^2_{··}', from: [TX + LW + 12 * CW + 30, TY + 12 * RH + 50]}, {k: '35.52s', x: 1760, t: '− d^2_{rs})', from: [TX + LW + 6 * CW, TY + 6 * RH]}];
  return (
    <>
      <H color={C.violet}>From distances to dot products</H>
      <div style={{position: 'absolute', left: 120, top: 240, display: 'flex', alignItems: 'center'}}>
        <At x={0} y={0} at="1.84s" style={{position: 'relative'}}><Eq s={40}>{mx('d^2_{rs} = ‖x^r − x^s‖^2', 'a')}</Eq></At>
        <At x={0} y={0} at="6.40s" style={{position: 'relative'}}><Eq s={40}> = <span style={{color: C.violet}}>{mx('b_{rr}', 'b')}</span></Eq></At>
        <At x={0} y={0} at="7.76s" style={{position: 'relative'}}><Eq s={40}> + <span style={{color: C.violet}}>{mx('b_{ss}', 'c')}</span></Eq></At>
        <At x={0} y={0} at="9.76s" style={{position: 'relative'}}><Eq s={40}> − 2<span style={{color: C.violet}}>{mx('b_{rs}', 'd')}</span></Eq></At>
        <At x={0} y={0} at="14.00s" style={{position: 'relative', marginLeft: 50}}><Eq s={32} c={C.dim}>{mx('b_{rs} = (x^r)^Tx^s', 'e')}</Eq></At>
      </div>
      {/* the 12 × 12 table */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: TX, top: TY, opacity: S.lin('s1', 12)}}>
          {AB.map((a, j) => <div key={'h' + j} style={{position: 'absolute', left: LW + j * CW, width: CW, top: -36, textAlign: 'center', ...txt(24, 600, C.cyan)}}>{a}</div>)}
          {AB.map((a, i) => <div key={'r' + i} style={{position: 'absolute', left: 0, width: LW - 8, top: i * RH + 4, textAlign: 'right', ...txt(24, 600, C.cyan)}}>{a}</div>)}
          {D2.map((row, i) => row.map((v, j) => (
            <div key={i + '-' + j} style={{position: 'absolute', left: LW + j * CW + 2, top: i * RH + 2, width: CW - 4, height: RH - 4, borderRadius: 4, background: rgba(viol > 0.5 ? C.violet : C.cyan, 0.05 + 0.35 * Math.min(1, v / 15)),
              display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 500, C.text, true)}}>{v.toFixed(1)}</div>
          )))}
          {/* margins */}
          {S.on('20.08s') ? <div style={{position: 'absolute', left: LW + 12 * CW + 8 + peel * 120, top: 0, opacity: margin}}>
            {RA.map((v, i) => <div key={i} style={{position: 'absolute', left: 0, top: i * RH + 2, width: CW - 4, height: RH - 4, borderRadius: 4, border: `2px solid ${C.amber}`, opacity: S.lin('20.08s', 6, i), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 600, C.amber, true)}}>{v.toFixed(1)}</div>)}
          </div> : null}
          {S.on('21.04s') ? <div style={{position: 'absolute', left: LW, top: 12 * RH + 8 + peel * 80, opacity: margin}}>
            {RA.map((v, j) => <div key={j} style={{position: 'absolute', left: j * CW + 2, top: 0, width: CW - 4, height: RH - 4, borderRadius: 4, border: `2px solid ${C.amber}`, opacity: S.lin('21.04s', 6, j), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 600, C.amber, true)}}>{v.toFixed(1)}</div>)}
          </div> : null}
          {S.on('21.92s') ? <div style={{position: 'absolute', left: LW + 12 * CW + 10 + peel * 120, top: 12 * RH + 10 + peel * 80, width: CW - 4, height: RH - 4, borderRadius: 4, background: rgba(C.amber, 0.3), border: `2px solid ${C.amber}`, opacity: S.lin('21.92s', 8) * margin, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 700, C.amber, true)}}>{GA.toFixed(1)}</div> : null}
          {S.on('42.08s') ? <div style={{position: 'absolute', left: -10, top: 12 * RH + 14, opacity: S.lin('42.08s', 8), ...txt(40, 800, C.violet, true)}}>B</div> : null}
        </div>
      ) : null}
      <Cap x={TX + LW} y={TY + 12 * RH + 56} at="s1" out="20.08s" c={C.dim} s={26}>squared distances, millions of km²</Cap>
      <Cap x={1080} y={470} at="17.60s" out="38.88s" c={C.text} s={26}>points centred at the origin</Cap>
      <Cap x={TX + LW + 12 * CW + 4} y={TY + 12 * RH + 2} at="20.08s" out="38.88s" c={C.amber} s={24}>{mx('d^2_{r·}', 'm')}</Cap>
      <Cap x={TX + LW - 64} y={TY + 12 * RH + 52} at="21.04s" out="38.88s" c={C.amber} s={24}>{mx('d^2_{·s}', 'n')}</Cap>
      <Cap x={TX + LW + 12 * CW + 80} y={TY + 12 * RH + 52} at="21.92s" out="38.88s" c={C.amber} s={24}>{mx('d^2_{··}', 'o')}</Cap>
      <Cap x={TX + LW + 4 * CW} y={TY + 12 * RH + 20} at="38.88s" c={C.violet} s={32} w={700}>double centring</Cap>
      {/* the formula, pulled term by term out of the margins */}
      <At x={1080} y={FY - 26} at="27.84s"><Eq s={40}>{mx('b_{rs} = ', 'f')}<Frac n="1" d="2" /> (</Eq></At>
      {slots.map((s, i) => {
        if (!S.on(s.k)) return null;
        const p = S.ease(s.k, 16);
        return <div key={i} style={{position: 'absolute', left: lerp(s.from[0], s.x, p), top: lerp(s.from[1], FY, p), ...txt(36, 600, p < 1 ? C.amber : C.text, true)}}>{mx(s.t, 's' + i)}</div>;
      })}
      <Cap x={1080} y={FY + 70} at="35.52s" d={14} c={C.dim} s={26}>a dot means an average</Cap>
      {/* B = XXᵀ, eigenvectors, coordinates */}
      {S.on('45.20s') ? <div style={{position: 'absolute', left: TX + LW - 6, top: lerp(TY - 600, TY - 6, cover), width: 12 * CW + 12, height: 12 * RH + 12, borderRadius: 10, border: `5px solid ${C.violet}`, opacity: S.lin('45.20s', 8),
        display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{padding: '6px 20px', borderRadius: 10, background: rgba(C.bg, 0.85), ...txt(52, 800, C.violet, true)}}>{mx('B = XX^T', 'g')}</div></div> : null}
      <Cap x={1080} y={480} at="45.20s" c={C.violet} s={28}>the similarity matrix of feature embedding</Cap>
      {S.on('48.48s') ? [0, 1].map(k => {
        const ev = (DATA.mdsEig as number[])[k];
        const h = 300 * lerp(1, Math.sqrt(ev) / 3.8, stretch);
        const x0 = TX + LW + (3 + k * 5) * CW, x1 = 1180 + k * 120;
        const x = lerp(x0, x1, lift);
        return (
          <div key={k} style={{position: 'absolute', left: x, top: lerp(TY, 580, lift), width: 30, height: h, borderRadius: 6, background: rgba(C.violet, 0.75), border: `2px solid ${C.violet}`, opacity: 1 - stand}}>
            <div style={{position: 'absolute', top: -40, left: -10, ...txt(30, 700, C.violet, true)}}>{mx(`c_${k + 1}`, 'c' + k)}</div>
            {stretch > 0.3 ? <div style={{position: 'absolute', top: h + 8, left: -20, ...txt(24, 600, C.amber, true)}}>{mx(`×√{λ_${k + 1}}`, 'l' + k)}</div> : null}
          </div>
        );
      }) : null}
      {S.on('53.52s') ? (
        <Svg>
          <g opacity={stand}>
            <line x1={1180} y1={790} x2={1800} y2={790} stroke={C.violet} strokeWidth={4} />
            <line x1={1490} y1={560} x2={1490} y2={1000} stroke={C.violet} strokeWidth={4} />
            <CityMap cx={1490} cy={790} s={0.085} t={0} names={0} r={9} />
          </g>
        </Svg>
      ) : null}
      <Cap x={1520} y={560} at="53.52s" c={C.text} s={26}>{mx('√{λ_j} c_j: the coordinates', 'h')}</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F17: the map
const HEAP = Array.from({length: 12}, (_, i) => [Math.cos(i * 2.4) * 18 * (1 + (i % 3)), Math.sin(i * 2.4) * 14 * (1 + (i % 2))]);
export const F17: React.FC = () => {
  const S = useS();
  const CX = 960, CY = 590, SC = 0.24, K = 110;
  const ev = DATA.mdsEig as number[];
  const spread = S.ease('14.64s', 26);
  const turn = S.ease('22.40s', 30);
  const P = cityPts(CX, CY, SC, turn);
  const ax = [S.ease('4.64s', 18), S.ease('5.80s', 18), S.ease('8.72s', 12)];
  const stubO = 1 - S.lin('11.28s', 12);
  const axO = 1 - S.lin('s1', 14);
  const web = S.on('25.84s') ? Math.sin(Math.PI * cl01((S.f - S.at('25.84s')) / 30)) : 0;
  const relief = S.on('37.16s') ? S.lin('37.16s', 20) * (1 - S.lin('41.9s', 22)) : 0;
  const reliefOn = S.on('37.16s') && S.f < S.at('42.64s');
  const sharp = S.ease('38.96s', 20);
  const push = S.ease('40.56s', 20);
  const south = ['Rome', 'Athens', 'Istanbul', 'Madrid', 'Lisbon'];
  const pts = (S.on('14.64s') ? P : P.map(() => [CX, CY])).map((p, i) => {
    if (!S.on('14.64s')) return [CX + HEAP[i][0], CY + HEAP[i][1]];
    const raw = [lerp(CX + HEAP[i][0], p[0], spread), lerp(CY + HEAP[i][1], p[1], spread)];
    const dy = (south.includes(CITY[i]) ? 22 : -22) * push;
    return [raw[0], raw[1] + dy];
  });
  const th = TILT * turn;
  const north = [Math.sin(TILT - th), -Math.cos(TILT - th)];
  return (
    <>
      <H color={C.cyan}>The map</H>
      {/* fractal relief under the map */}
      {relief > 0 ? (
        <Fx x={520} y={300} w={900} h={560} style={{opacity: relief * 0.7}}
          effects={reliefOn ? [fractalNoise({fractalType: 'turbulent-sharp', scale: 70, complexity: 7, evolution: (S.f - S.at('37.16s')) * 2, contrast: lerp(1.3, 2.6, sharp), brightness: -0.1, amount: 1, seed: 7})] : []}>
          <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 420px 130px at 470px 330px, ${rgba(C.slate, 0.95)}, ${rgba(C.slate, 0.0)})`}} />
        </Fx>
      ) : null}
      <Svg>
        {/* eigen-axes */}
        <g opacity={axO}>
          {ax[0] > 0 ? <line x1={CX - K * Math.sqrt(ev[0]) * ax[0]} y1={CY} x2={CX + K * Math.sqrt(ev[0]) * ax[0]} y2={CY} stroke={C.amber} strokeWidth={5} /> : null}
          {ax[1] > 0 ? <line x1={CX} y1={CY - K * Math.sqrt(ev[1]) * ax[1]} x2={CX} y2={CY + K * Math.sqrt(ev[1]) * ax[1]} stroke={C.amber} strokeWidth={5} /> : null}
          {ax[2] > 0 ? <line x1={CX} y1={CY} x2={CX - K * Math.sqrt(ev[2]) * 0.8} y2={CY + K * Math.sqrt(ev[2]) * 0.6} stroke={C.amber} strokeWidth={8} opacity={stubO} /> : null}
        </g>
        {S.on('25.84s') ? <CityMap cx={CX} cy={CY} s={SC} names={0} r={0.1} lineO={web} /> : null}
        {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={10} fill={C.cyan} stroke={C.bg} strokeWidth={2} opacity={S.lin('1.36s', 10)} />)}
        {S.on('24.00s') ? <g opacity={S.lin('24.00s', 12)}><CityMap cx={CX} cy={CY} s={SC} r={0.1} ls={28} only={[]} /></g> : null}
        {S.on('24.00s') ? pts.map((p, i) => {
          const lab: Record<string, [number, number, string]> = {Lisbon: [-14, 34, 'end'], Madrid: [14, 34, 'start'], Dublin: [-16, -8, 'end'], London: [16, -6, 'start'], Paris: [-16, 30, 'end'], Zurich: [16, 30, 'start'], Rome: [0, 40, 'middle'], Berlin: [16, -8, 'start'], Helsinki: [16, -8, 'start'], Athens: [0, 42, 'middle'], Istanbul: [16, 30, 'start'], Moscow: [0, -20, 'middle']};
          const [dx, dy, an] = lab[CITY[i]];
          return <text key={'n' + i} x={p[0] + dx} y={p[1] + dy} textAnchor={an as any} fill={C.text} fontFamily={FONT} fontWeight={600} fontSize={28} opacity={S.lin('24.00s', 12)}>{CITY[i]}</text>;
        }) : null}
        {/* north arrow vs the map's own up */}
        {S.on('16.96s') && !S.on('32.80s') ? (
          <g opacity={S.lin('16.96s', 10) * (1 - S.lin('31.4s', 10))} transform="translate(1600,420)">
            <line x1={0} y1={60} x2={0} y2={-80} stroke={C.dim} strokeWidth={4} strokeDasharray="8 6" />
            <text x={-14} y={-92} textAnchor="end" fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={600}>map's up</text>
            <line x1={0} y1={60} x2={north[0] * 140} y2={60 + north[1] * 140} stroke={S.on('21.36s') ? C.text : C.slate} strokeWidth={S.on('21.36s') ? 6 : 4} />
            <text x={north[0] * 150 + 8} y={60 + north[1] * 150 - 8} fill={S.on('21.36s') ? C.text : C.slate} fontFamily={FONT} fontSize={30} fontWeight={800}>N</text>
            {turn < 0.5 ? <text x={20} y={140} fill={C.amber} fontFamily={MONO} fontSize={28} fontWeight={700}>14°</text> : null}
          </g>
        ) : null}
        {/* the chord-and-arc inset */}
        {S.on('31.40s') ? (
          <g opacity={S.lin('31.40s', 10) * (1 - S.lin('s2', 10))} transform="translate(130,830)">
            <path d="M0,90 Q140,-10 280,90" fill="none" stroke={C.cyan} strokeWidth={4} />
            <line x1={0} y1={90} x2={280} y2={90} stroke={C.amber} strokeWidth={4} />
            <circle cx={0} cy={90} r={7} fill={C.cyan} /><circle cx={280} cy={90} r={7} fill={C.cyan} />
          </g>
        ) : null}
      </Svg>
      {ev.slice(0, 3).map((v, i) => {
        const k = ['4.64s', '5.80s', '8.72s'][i];
        const pos = [[CX + K * Math.sqrt(ev[0]) + 16, CY - 46], [CX + 16, CY - K * Math.sqrt(ev[1]) - 44], [CX - 260, CY + 40]][i];
        return <At key={i} x={pos[0]} y={pos[1]} at={k} out={i === 2 ? '11.28s' : 's1'}><div style={txt(30, 700, C.amber, true)}>{v.toFixed(2)}{i === 2 ? <span style={{fontFamily: FONT, fontSize: 26}}> million km²</span> : null}</div></At>;
      })}
      <Cap x={CX - 260} y={CY + 84} at="9.92s" out="11.28s" c={C.dim} s={28}>almost nothing</Cap>
      <Cap x={120} y={260} at="11.28s" out="s2" c={C.text} s={32}>two dimensions hold {(DATA.mdsShare2 * 100).toFixed(1)} %</Cap>
      <Cap x={120} y={260} at="s2" d={10} c={C.dim} s={30}>with road distances (illustration)</Cap>
      <Cap x={1500} y={260} at="16.96s" out="s1" c={C.amber} s={30}>raw result: tilted 14°</Cap>
      <Cap x={1500} y={260} at="22.40s" out="s2" c={C.green} s={30}>turned north-up</Cap>
      <Cap x={1340} y={900} at="28.32s" out="s2" c={C.green} s={32}>every distance back within {DATA.mdsMaxErr} km</Cap>
      <Cap x={130} y={940} at="31.40s" out="s2" c={C.dim} s={26}>through the Earth vs over it</Cap>
      <Illus x={130} y={780} at="31.40s" />
      <Cap x={1340} y={900} at="40.56s" c={C.slate} s={28}>pushed apart by detours</Cap>
      <Cap x={1340} y={945} at="40.56s" c={C.dim} s={26}>illustration, not computed</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F18 (pause 3)
export const F18: React.FC = () => {
  const S = useS();
  const L = [520, 640], R = [1290, 640], SC = 0.17;
  const mir = S.ease('2.56s', Math.round((5.84 - 2.56) * 30));
  const PL = cityPts(L[0], L[1], SC, 1, 0), PR = cityPts(R[0], R[1], SC, 1, mir);
  const lm = S.ease('15.87s', 30);
  const pinDrop = S.ease('27.11s', 14);
  const dimR = 1 - 0.6 * S.lin('28.71s', 10);
  const sweepX = R[0] + lerp(-320, 320, mir);
  const ewO = 1 - S.lin('22.67s', 12);
  return (
    <>
      <H color={C.amber}>Your turn</H>
      <Svg>
        <g opacity={S.lin(0, 12)}><CityMap cx={L[0]} cy={L[1]} s={SC} ls={24} r={8} /></g>
        {S.on('1.84s') ? <g opacity={S.lin('1.84s', 12) * dimR}><CityMap cx={R[0]} cy={R[1]} s={SC} ls={24} r={8} mirror={mir} /></g> : null}
        {S.on('2.56s') && mir < 1 ? <line x1={sweepX} y1={400} x2={sweepX} y2={880} stroke={C.text} strokeWidth={3} strokeDasharray="10 8" opacity={0.7} /> : null}
        {S.on('15.87s') ? [PL, PR].map((P, k) => (
          <g key={k} opacity={k === 1 ? dimR : 1}>
            <line x1={P[0][0]} y1={P[0][1]} x2={lerp(P[0][0], P[11][0], lm)} y2={lerp(P[0][1], P[11][1], lm)} stroke={C.amber} strokeWidth={4} />
          </g>
        )) : null}
        {/* compass rose */}
        {S.on('22.67s') ? (
          <g transform="translate(905,500)" opacity={S.lin('22.67s', 8)}>
            <circle r={44} fill="none" stroke={C.slate} strokeWidth={3} />
            <line x1={0} y1={-44} x2={0} y2={44} stroke={C.slate} strokeWidth={3} /><line x1={-44} y1={0} x2={44} y2={0} stroke={C.slate} strokeWidth={3} />
            <text y={-56} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={26} fontWeight={700}>N</text>
            <text y={76} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={26} fontWeight={700}>S</text>
            <text x={66} y={9} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={26} fontWeight={700} opacity={ewO}>E</text>
            <text x={-66} y={9} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={26} fontWeight={700} opacity={ewO}>W</text>
          </g>
        ) : null}
        {/* the pin from outside the table */}
        {S.on('24.91s') ? (
          <g transform={`translate(${PL[0][0]},${lerp(PL[0][1] - 150 + 6 * Math.sin((S.f - S.at('24.91s')) / 6) * (1 - pinDrop), PL[0][1] - 14, pinDrop)})`} opacity={S.lin('24.91s', 8)}>
            <path d="M0,0 C-16,-22 -20,-34 -20,-44 A20,20 0 1 1 20,-44 C20,-34 16,-22 0,0 Z" fill={C.green} stroke={C.bg} strokeWidth={2} />
            <circle cy={-44} r={7} fill={C.bg} />
          </g>
        ) : null}
      </Svg>
      <Cap x={L[0]} y={340} center width={600} at={0} c={C.dim} s={28}>north-up</Cap>
      <Cap x={R[0]} y={340} center width={600} at="1.84s" c={C.dim} s={28}>flipped left to right</Cap>
      <At x={960} y={890} center w={1400} at="8.08s"><div style={txt(40, 800, C.amber)}>Is the mirrored map a worse solution?</div></At>
      <Ring x={1760} y={160} />
      <At x={120} y={232} at="s1"><div style={{display: 'flex', alignItems: 'center', gap: 28}}><div style={txt(72, 800, C.green)}>No.</div>
        <div><div style={{...txt(28, 700, C.amber), opacity: S.lin('16.6s', 10)}}>Lisbon–Moscow: 3,906 km on both maps</div><div style={{...txt(28, 600, C.text), opacity: S.lin('19.39s', 10), marginTop: 4}}>all 66 distances unchanged</div></div></div></At>
      <Cap x={960} y={950} center width={1400} at="24.91s" c={C.green} s={30}>known: Lisbon is in the west (outside the table)</Cap>
      <Illus x={120} y={950} at="24.91s" />
    </>
  );
};

// ---------------------------------------------------------------- F19: MDS is PCA, and beyond
export const F19: React.FC = () => {
  const S = useS();
  const Zm = DATA.irisMDS as number[][], Zp = DATA.irisPCA as number[][], sp = DATA.irisSp as number[];
  const SW = 600, SH = 400, X0 = 130, Y0 = 300, k = 72;
  const slideP = S.ease('8.32s', 26);
  const fx = S.ease('13.20s', 16), fy = S.ease('13.20s', 16, 18);
  const sx2 = lerp(X0 + 680, X0, slideP);
  const mark = (x: number, y: number, s: number, c: string, key: number) =>
    s === 0 ? <circle key={key} cx={x} cy={y} r={6} fill="none" stroke={c} strokeWidth={2.5} /> :
      s === 1 ? <rect key={key} x={x - 5.5} y={y - 5.5} width={11} height={11} fill="none" stroke={c} strokeWidth={2.5} /> :
        <polygon key={key} points={`${x},${y - 7} ${x + 6.5},${y + 5} ${x - 6.5},${y + 5}`} fill="none" stroke={c} strokeWidth={2.5} />;
  const Sheet: React.FC<{pts: number[][]; c: string; sx?: number; sy?: number; label: string}> = ({pts, c, sx = 1, sy = 1, label}) => (
    <svg width={SW} height={SH} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={2} y={2} width={SW - 4} height={SH - 4} rx={16} fill={rgba('#ffffff', 0.03)} stroke={rgba(c, 0.6)} strokeWidth={2.5} />
      <g transform={`translate(${SW / 2},${SH / 2})`}>
        {/* the flip moves the points, not the marker shapes, so a triangle stays a triangle */}
        {pts.map((p, i) => mark(p[0] * k * sx, -p[1] * k * sy, sp[i], c, i))}
      </g>
      <text x={20} y={38} fill={c} fontFamily={FONT} fontSize={26} fontWeight={700}>{label}</text>
    </svg>
  );
  // Sammon panel
  const bend = S.ease('31.04s', 24);
  const PX = 1050;
  const pairs = [0.5, 1, 2, 4], mism = [0.2, 0.25, 0.3, 0.35];
  const resc = S.ease('40.72s', 20);
  return (
    <>
      <H color={C.cyan}>MDS is PCA, and beyond</H>
      {S.on('4.72s') ? <div style={{position: 'absolute', left: X0, top: Y0, opacity: S.lin('4.72s', 10)}}><Sheet pts={Zm} c={C.blue} label="MDS" /></div> : null}
      {S.on('6.40s') ? <div style={{position: 'absolute', left: sx2, top: Y0, opacity: S.lin('6.40s', 10) * 0.9}}><Sheet pts={Zp} c={C.cyan} sx={1 - 2 * fx} sy={1 - 2 * fy} label={S.on('8.32s') ? '' : 'PCA'} /></div> : null}
      <Cap x={X0 + SW - 150} y={Y0 + 16} at="8.32s" c={C.cyan} s={26}>PCA on top</Cap>
      <At x={X0} y={Y0 + SH + 12} at="4.72s">
        <div style={{display: 'flex', alignItems: 'center', gap: 10, ...txt(24, 600, C.dim)}}>
          Iris:
          {['setosa', 'versicolor', 'virginica'].map((nm, q) => (
            <span key={nm} style={{display: 'inline-flex', alignItems: 'center', gap: 6, marginLeft: 8}}>
              <svg width={22} height={22}>{mark(11, 12, q, C.blue, q)}</svg>{nm}
            </span>
          ))}
        </div>
      </At>
      <At x={X0} y={Y0 + SH + 60} at="11.24s"><Eq s={30} c={C.text}>largest difference 2.4 × 10<span style={{fontSize: '0.66em', position: 'relative', top: '-0.5em'}}>−14</span></Eq></At>
      <Cap x={X0 + 620} y={Y0 + SH + 60} at="13.20s" c={C.green} s={30} w={700}>up to sign</Cap>
      <Cap x={X0} y={Y0 + SH + 130} at="17.64s" c={C.text} s={28}>fewer inputs than examples: PCA's d × d is the smaller matrix</Cap>
      <At x={X0} y={Y0 + SH + 180} at="19.56s"><div style={txt(28, 600, C.text)}>standardised distances ⇔ PCA on the <span style={{opacity: S.lin('24.16s', 8)}}>correlation matrix</span></div></At>
      {/* Sammon mapping */}
      {S.on('27.68s') ? (
        <Svg>
          <g opacity={S.lin('27.68s', 10)}>
            {Array.from({length: 9}, (_, i) => <circle key={i} cx={PX + 30 + (i % 3) * 26 + (i * 7) % 11} cy={420 + Math.floor(i / 3) * 26 + (i * 5) % 9} r={7} fill={C.blue} />)}
            {/* the target plane: flat, then a bent grid */}
            {Array.from({length: 6}, (_, i) => {
              const y = 330 + i * 36;
              return <path key={'h' + i} d={`M${PX + 480},${y} Q${PX + 580},${y + bend * (i - 2.5) * 22} ${PX + 680},${y}`} fill="none" stroke={rgba(C.slate, 0.7)} strokeWidth={2} />;
            })}
            {Array.from({length: 6}, (_, i) => {
              const x = PX + 480 + i * 40;
              return <path key={'v' + i} d={`M${x},330 Q${x + bend * 30 * Math.sin(i)},420 ${x},510`} fill="none" stroke={rgba(C.slate, 0.7)} strokeWidth={2} />;
            })}
            <path d={`M${PX + 130},450 Q${PX + 300},${450 - 160 * bend} ${PX + 460},420`} fill="none" stroke={bend > 0.5 ? C.violet : C.text} strokeWidth={5} />
            <polygon points="0,0 -18,-9 -18,9" fill={bend > 0.5 ? C.violet : C.text} transform={`translate(${PX + 462},420) rotate(${lerp(-10, 10, bend)})`} />
          </g>
        </Svg>
      ) : null}
      <Illus x={PX} y={540} at="31.04s" />
      <At x={PX + 200} y={290} at="32.40s"><Eq s={34} c={C.violet}>z = g(x | θ)</Eq></At>
      <Cap x={PX} y={260} at="27.68s" out="32.40s" c={C.dim} s={28}>a straight projection</Cap>
      {/* mismatch segments */}
      {S.on('36.00s') ? (
        <Svg>
          <g opacity={S.lin('36.00s', 10)}>
            <line x1={PX} y1={960} x2={PX + 720} y2={960} stroke={C.line} strokeWidth={3} />
            {pairs.map((d, i) => {
              const h = 300 * lerp(mism[i], mism[i] / d * 0.5, resc) * 1.3;
              const x = PX + 70 + i * 170;
              return (
                <g key={i}>
                  <rect x={x} y={960 - h} width={46} height={h} rx={6} fill={rgba(C.rose, 0.75)} />
                  <text x={x + 23} y={998} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24} fontWeight={600}>d={d}</text>
                </g>
              );
            })}
          </g>
        </Svg>
      ) : null}
      <Cap x={PX} y={600} at="36.00s" c={C.rose} s={28}>mismatch: new distance − old distance, per pair</Cap>
      <At x={PX} y={650} at="40.72s"><Eq s={30}>stress = Σ <Frac n={mx('(‖z^r − z^s‖ − ‖x^r − x^s‖)^2', 'u')} d={mx('‖x^r − x^s‖^2', 'w')} /></Eq></At>
      <Cap x={PX + 420} y={790} at="43.04s" c={C.green} s={30} w={700}>short distances count more</Cap>
    </>
  );
};
void MShape;
