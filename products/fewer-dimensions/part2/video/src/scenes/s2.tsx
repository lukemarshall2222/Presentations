// Scenes for section 2: Factor analysis
import React from 'react';
import {noise} from '@remotion/effects/noise';
import {C, MONO, FONT, H, Svg, rgba, useS, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {DATA, Cap, At, Eq, Frac, mx, txt, lerp, cl01, CBar, Valance, Str, Token} from '../motifs';

// ---------------------------------------------------------------- F07: arrows the other way
const LT = [170, 290, 410, 530], RT = [840, 960, 1080, 1200], TY = 640;
const LOADS = [0.9, 0.5, 0.75, 0.35]; // for example
export const F07: React.FC = () => {
  const S = useS();
  const flip = S.ease('8.32s', 26, 8);
  const rise = S.ease('10.96s', 24);
  const drop = S.ease('12.44s', 18);
  const t = S.f - S.at('15.08s');
  const tilt = S.on('15.08s') ? 7 * Math.sin(Math.PI * cl01(t / 30)) : 0;
  const bob = S.on('15.08s') ? -18 * Math.sin(Math.PI * cl01(t / 30)) : 0;
  const nz = S.on('20.40s') && S.f < S.at('s1', 8);
  const nAmt = S.on('20.40s') ? 0.7 * Math.sin(Math.PI * cl01((S.f - S.at('20.40s')) / (S.at('s1', 6) - S.at('20.40s')))) : 0;
  const wob = (i: number) => (nz ? 6 * Math.sin((S.f - S.at('20.40s')) / (2.2 + i * 0.7) + i * 1.7) * (1 - cl01((S.f - S.at('20.40s')) / 54)) : 0);
  const thick = S.ease('38.96s', 20);
  const zx = 1020, zy0 = 420, barY = 330;
  const zy = lerp(zy0, barY, rise);
  return (
    <>
      <H color={C.amber}>Arrows the other way</H>
      {/* principal components: z made from the x's */}
      <Cap x={350} y={250} center width={500} at="2.12s" c={C.dim} s={30}>principal components</Cap>
      <Svg>
        {S.on('4.20s') ? LT.map((x, i) => {
          const p = S.ease('4.20s', 16, i * 3);
          return <g key={i}><line x1={x} y1={TY - 34} x2={lerp(x, 350, p * 0.86)} y2={lerp(TY - 34, 420 + 30, p * 0.86)} stroke={C.blue} strokeWidth={4} />
            {p > 0.9 ? <polygon points="0,0 -18,-9 -18,9" fill={C.blue} transform={`translate(${lerp(x, 350, 0.86)},${lerp(TY - 34, 450, 0.86)}) rotate(${Math.atan2(450 - TY + 34, 350 - x) * 180 / Math.PI})`} /> : null}</g>;
        }) : null}
        {S.on('4.20s') ? <g opacity={S.lin('4.20s', 10)}><circle cx={350} cy={420} r={42} fill={rgba(C.amber, 0.18)} stroke={C.amber} strokeWidth={4} /><text x={350} y={433} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontSize={38} fontWeight={700}>z</text></g> : null}
        {S.on('2.12s') ? LT.map((x, i) => <Token key={i} x={x} y={TY} r={40} label={undefined} o={S.lin('2.12s', 10, i * 2)} />) : null}
        {S.on('2.12s') ? LT.map((x, i) => <text key={'l' + i} x={x} y={TY + 12} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700} opacity={S.lin('2.12s', 10, i * 2)}>x<tspan dy={8} fontSize={20}>{i + 1}</tspan></text>) : null}
      </Svg>
      <At x={350} y={740} center w={600} at="4.20s"><Eq s={40}>{mx('z = W^T(x − μ)', 'a')}</Eq></At>
      {/* factor analysis: the copy, arrows turned round, then the rig */}
      <Cap x={zx} y={236} center width={600} at="8.32s" c={C.amber} s={30}>factor analysis</Cap>
      {S.on('8.32s') ? (
        <Svg>
          <g opacity={S.lin('8.32s', 10)}>
            {RT.map((x, i) => {
              const ax = lerp(zx, x, rise), ay = zy + (rise > 0 ? 0 : 30);
              const tx = x, ty = TY - 34 + bob;
              const th = 4 + thick * LOADS[i] * 12;
              // arrowhead slides from the z end to the x end
              const hx = lerp(lerp(tx, zx, 0.86), tx, flip), hy = lerp(lerp(ty, zy0 + 30, 0.86), ty, flip);
              const ang = flip > 0.5 ? Math.atan2(ty - ay, tx - ax) : Math.atan2(zy0 + 30 - ty, zx - tx);
              return (
                <g key={i}>
                  <line x1={ax} y1={ay} x2={tx} y2={ty} stroke={rise > 0.3 ? C.text : C.blue} strokeWidth={rise > 0.3 ? th : 4} />
                  {rise < 0.3 ? <polygon points="0,0 -18,-9 -18,9" fill={C.blue} transform={`translate(${hx},${hy}) rotate(${ang * 180 / Math.PI})`} opacity={1 - rise / 0.3} /> : null}
                </g>
              );
            })}
            {rise < 0.6 ? <g opacity={1 - rise / 0.6}><circle cx={zx} cy={zy} r={42} fill={rgba(C.amber, 0.18)} stroke={C.amber} strokeWidth={4} /><text x={zx} y={zy + 13} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontSize={38} fontWeight={700}>z</text></g> : null}
            {rise > 0 ? <CBar x={zx} y={barY} w={lerp(80, 440, rise)} tilt={tilt} o={cl01(rise * 2)} /> : null}
            <Valance x={790} y={270} w={460} h={110} dropP={drop} />
          </g>
        </Svg>
      ) : null}
      {S.on('8.32s') ? RT.map((x, i) => (
        <Fx key={i} x={x - 50} y={TY - 40 + bob + wob(i)} w={100} h={80} effects={nz ? [noise({amount: Math.max(0, Math.min(1, nAmt)), seed: 11 + i * 37})] : []}>
          <div style={{position: 'absolute', left: 10, top: 8, width: 80, height: 64, boxSizing: 'border-box', borderRadius: 14, border: `4px solid ${C.blue}`, background: '#2a3a55', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.text, true), opacity: S.lin('8.32s', 10)}}>
            x<span style={{fontSize: 20, position: 'relative', top: 8}}>{i + 1}</span>
          </div>
        </Fx>
      )) : null}
      {S.on('20.40s') ? RT.map((x, i) => <div key={'e' + i} style={{position: 'absolute', left: x - 20, top: TY + 52, opacity: S.lin('20.40s', 10), ...txt(30, 700, C.slate, true)}}>{mx(`ε_${i + 1}`, 'e' + i)}</div>) : null}
      {S.on('16.56s') ? (
        <div style={{position: 'absolute', left: zx - 300, width: 600, top: 760, textAlign: 'center'}}>
          <Eq s={44}>
            <span style={{opacity: S.lin('16.56s', 8), color: C.blue}}>x − μ</span>
            <span style={{opacity: S.lin('17.3s', 8)}}> = </span>
            <span style={{opacity: S.lin('18.56s', 8), color: C.amber}}>Vz</span>
            <span style={{opacity: S.lin('20.40s', 8), color: C.slate}}> + ε</span>
          </Eq>
        </div>
      ) : null}
      <Illus x={790} y={870} at="10.96s" />
      {/* the assumptions */}
      {[['23.60s', mx('z: k independent unit normals', 'z')], ['27.60s', mx('ε_i: mean 0, its own variance ψ_i', 'p')], ['32.40s', <>uncorrelated with everything else</>]].map(([k, t], i) => (
        <At key={i} x={1340} y={330 + i * 80} at={k as string}><div style={{...txt(32, 600, i === 0 ? C.amber : C.slate), display: 'flex', alignItems: 'center', gap: 12}}><span style={{color: C.dim}}>•</span>{t}</div></At>
      ))}
      <At x={1340} y={600} at="37.84s"><div style={txt(34, 700, C.text)}>{mx('V (d × k): factor loadings', 'v')}</div></At>
      <Cap x={1340} y={660} at="38.96s" c={C.dim} s={28}>string thickness = loading (for example)</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F08: what the model implies
const GX = 150, GY = 300, CS = 110;
export const F08: React.FC = () => {
  const S = useS();
  const Sg = DATA.faSig as number[][], v = DATA.faV as number[], psi = DATA.faPsi as number[];
  const split = S.ease('4.32s', 18);
  const amb = S.lin('6.32s', 10), sla = S.lin('10.00s', 10);
  const AO = 1 - S.lin('s3', 14); // phases A–D leave at s3
  const gStand = S.ease('s1', 22);
  const gFill = S.ease('16.12s', 18), gCap = S.ease('19.04s', 18);
  // rig (two bars, two tokens)
  const lift = S.on('36.64s') ? Math.sin(Math.PI * cl01((S.f - S.at('36.64s')) / 40)) : 0;
  const B1 = [1470, 320], B2 = [1690, 360], T1 = [1450, 650], T2 = [1720, 650];
  const lit = (k: string) => S.on(k) ? 1 : 0;
  const sw = (lo: number) => 3 + lo * 10;
  const strs = [
    {b: B1, t: T1, w: sw(0.8), k: '30.80s', lab: 'v₁₁'}, {b: B1, t: T2, w: sw(0.7), k: '31.68s', lab: 'v₂₁'},
    {b: B2, t: T1, w: sw(0.2), k: '33.36s', lab: 'v₁₂'}, {b: B2, t: T2, w: sw(0.25), k: '33.36s', lab: 'v₂₂'},
  ];
  const tri = S.on('s3');
  const surplus = S.lin('65.20s', 16);
  return (
    <>
      <H color={C.amber}>What the model implies</H>
      <div style={{opacity: AO}}>
        {/* the covariance grid, splitting */}
        <Svg>
          <g opacity={S.lin(0, 12)}>
            {Sg.map((row, i) => row.map((val, j) => {
              const x = GX + j * CS, y = GY + i * CS;
              const diag = i === j;
              const common = diag ? v[i] * v[i] : val;
              const h = (CS - 12) * common;
              return (
                <g key={i + '-' + j} opacity={diag ? 1 - 0.6 * gStand : 1}>
                  <rect x={x + 3} y={y + 3} width={CS - 6} height={CS - 6} rx={8} fill={C.panel2} stroke={C.line} strokeWidth={2} />
                  {split > 0 ? <rect x={x + 9} y={y + CS - 6 - h * split} width={CS - 18} height={h * split} rx={4} fill={rgba(C.amber, 0.2 + 0.45 * amb)} /> : null}
                  {diag && split > 0 ? <rect x={x + 9} y={y + 6 + (CS - 12) * (1 - (common + psi[i] * sla))} width={CS - 18} height={(CS - 12) * psi[i] * sla} rx={4} fill={rgba(C.slate, 0.55)} /> : null}
                  <text x={x + CS / 2} y={y + CS / 2 + 11} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={600}>{val.toFixed(2)}</text>
                </g>
              );
            }))}
            <text x={GX - 20} y={GY + 2 * CS + 12} textAnchor="end" fill={C.text} fontFamily={MONO} fontSize={44} fontWeight={700}>Σ</text>
          </g>
        </Svg>
        <Cap x={GX} y={GY + 4 * CS + 16} at="8.24s" c={C.amber} s={28}>amber: shared factors</Cap>
        <Cap x={GX} y={GY + 4 * CS + 56} at="11.28s" c={C.slate} s={28}>slate, diagonal only: Ψ</Cap>
        <At x={700} y={280} at="6.32s"><Eq s={42}>Σ = <span style={{color: C.amber}}>{mx('VV^T', 'a')}</span><span style={{opacity: S.lin('10.00s', 8)}}> + <span style={{color: C.slate}}>Ψ</span></span></Eq></At>
        {/* gauges */}
        <At x={700} y={350} at="16.12s"><Eq s={36}>{mx('Var(x_i) = ', 'b')}<span style={{color: C.amber}}>{mx('Σ_j v_{ij}^2', 'c')}</span><span style={{opacity: S.lin('19.04s', 8)}}> + <span style={{color: C.slate}}>{mx('ψ_i', 'd')}</span></span></Eq></At>
        {S.on('s1') ? (
          <Svg>
            {v.map((vi, i) => {
              const x = 720 + i * 100, base = 760, H0 = 300;
              const c = vi * vi;
              return (
                <g key={i} opacity={gStand}>
                  <rect x={x} y={base - H0 * gStand} width={64} height={H0 * gStand} rx={8} fill={C.panel2} stroke={C.line} strokeWidth={2} />
                  <rect x={x + 6} y={base - 6 - (H0 - 12) * c * gFill} width={52} height={(H0 - 12) * c * gFill} rx={4} fill={rgba(C.amber, 0.7)} />
                  {gCap > 0 ? <rect x={x + 6} y={base - 6 - (H0 - 12) * (c + psi[i] * gCap)} width={52} height={(H0 - 12) * psi[i] * gCap} rx={4} fill={rgba(C.slate, 0.7)} /> : null}
                  <text x={x + 32} y={base + 36} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={600}>x<tspan dy={6} fontSize={18}>{i + 1}</tspan></text>
                </g>
              );
            })}
            {S.on('17.44s') ? <g opacity={S.lin('17.44s', 10)}><line x1={1090} y1={705} x2={1110} y2={705} stroke={C.amber} strokeWidth={3} /><text x={1118} y={715} fill={C.amber} fontFamily={FONT} fontSize={28} fontWeight={700}>common</text></g> : null}
            {S.on('19.04s') ? <g opacity={S.lin('19.04s', 10, 20)}><line x1={1090} y1={560} x2={1110} y2={560} stroke={C.slate} strokeWidth={3} /><text x={1118} y={570} fill={C.slate} fontFamily={FONT} fontSize={28} fontWeight={700}>specific</text></g> : null}
          </Svg>
        ) : null}
        {/* two bars, two tokens */}
        {S.on('s2') ? (
          <Svg>
            <g opacity={S.lin('s2', 12)}>
              {strs.map((s, i) => {
                const p = S.ease('25.52s', 14, i * 3);
                const isLit = lit(s.k);
                const dy = s.b === B1 ? -40 * lift : 0;
                const ty = -40 * lift;
                return <Str key={i} x1={s.b[0]} y1={s.b[1] + dy} x2={s.t[0]} y2={s.t[1] - 32 + ty} w={s.w} c={isLit ? C.amber : C.text} p={p} />;
              })}
              <CBar x={B1[0]} y={B1[1] - 40 * lift} w={220} />
              <CBar x={B2[0]} y={B2[1]} w={220} />
              <Valance x={1300} y={260} w={560} h={150} />
              <text x={1580} y={330} textAnchor="middle" fill={C.slate} fontFamily={FONT} fontSize={26} fontWeight={700}>two hidden factors</text>
              <Token x={T1[0]} y={T1[1] - 40 * lift} label="x₁" />
              <Token x={T2[0]} y={T2[1] - 40 * lift} label="x₂" />
            </g>
          </Svg>
        ) : null}
        {S.on('43.40s') ? strs.map((s, i) => {
          const mx_ = lerp(s.b[0], s.t[0], 0.62), my = lerp(s.b[1], s.t[1], 0.62);
          return <div key={i} style={{position: 'absolute', left: mx_ + (i % 2 ? 14 : -64), top: my - 18 + (i > 1 ? 30 : 0), opacity: S.lin('43.40s', 10), ...txt(26, 700, C.amber, true)}}>{s.lab}</div>;
        }) : null}
        {S.on('30.80s') ? (
          <div style={{position: 'absolute', left: 1240, top: 760}}>
            <Eq s={34}>
              <span style={{opacity: S.lin('30.80s', 8)}}>{mx('Cov(x_1, x_2) = v_{11}', 'f')}</span>
              <span style={{opacity: S.lin('31.68s', 8)}}>{mx('v_{21}', 'g')}</span>
              <span style={{opacity: S.lin('33.36s', 8)}}>{mx(' + v_{12}v_{22}', 'h')}</span>
            </Eq>
          </div>
        ) : null}
        <Cap x={1240} y={830} at="38.80s" c={C.amber} s={30}>only through shared factors</Cap>
        <At x={1240} y={890} at="43.40s"><Eq s={32}>{mx('Cov(x, z) = V', 'k')}<span style={{fontFamily: FONT, color: C.text, opacity: S.lin('45.60s', 8)}}>   loadings = covariances</span></Eq></At>
        <Cap x={1240} y={945} at="47.28s" c={C.dim} s={28}>(correlations when standardised)</Cap>
      </div>
      {/* the saving */}
      {tri ? (
        <Svg>
          <g opacity={S.lin('51.92s', 12)}>
            {S.on('51.92s') ? (() => {
              const out: React.ReactNode[] = []; let n = 0;
              for (let i = 0; i < 100; i++) for (let j = i; j < 100; j++) {
                n++;
                const keep = n <= 600;
                out.push(<rect key={i * 100 + j} x={150 + j * 5.4} y={300 + i * 5.4} width={4.4} height={4.4} fill={keep ? rgba(C.slate, 0.85) : rgba(C.slate, 0.85 * (1 - surplus))} stroke={keep ? 'none' : rgba(C.slate, 0.45 * surplus)} strokeWidth={0.8} />);
              }
              return out;
            })() : null}
          </g>
          {S.on('57.68s') ? <g opacity={S.lin('57.68s', 10)}>{Array.from({length: 100}, (_, i) => Array.from({length: 5}, (_, j) => <rect key={i + '-' + j} x={820 + j * 5.4} y={300 + i * 5.4} width={4.4} height={4.4} fill={C.amber} />))}</g> : null}
          {S.on('60.64s') ? <g opacity={S.lin('60.64s', 10)}>{Array.from({length: 100}, (_, i) => <rect key={i} x={880} y={300 + i * 5.4} width={4.4} height={4.4} fill={C.slate} />)}</g> : null}
        </Svg>
      ) : null}
      <Cap x={150} y={850} at="51.92s" c={C.slate} s={30}>full covariance: the free half</Cap>
      <Cap x={150} y={240} at="s3" c={C.text} s={34} w={700}>a saving in parameters</Cap>
      <Cap x={760} y={850} at="57.68s" c={C.amber} s={30}>model: V and ψ</Cap>
      <Cap x={1020} y={300} at="62.64s" c={C.text} s={36} w={700}>d = 100, k = 5</Cap>
      <At x={1020} y={390} at="51.92s"><Eq s={38}>full: <Frac n="d(d + 1)" d="2" /></Eq></At>
      <At x={1020} y={520} at="57.68s"><Eq s={38}>model: dk + d</Eq></At>
      <At x={1020} y={640} at="66.56s"><div style={txt(48, 800, C.green)}>600 instead of 5,050</div></At>
    </>
  );
};

// ---------------------------------------------------------------- F09: one general factor
const TX9 = [240, 410, 580, 750], TY9 = 650, BAR9: [number, number] = [495, 330];
export const F09: React.FC = () => {
  const S = useS();
  const v = DATA.faV as number[], pc = DATA.faPC as number[], pa = DATA.faPA as number[], Sg = DATA.faSig as number[][];
  const keys = ['7.68s', '8.96s', '10.24s', '11.60s'];
  const pinchA = S.ease('15.84s', 16) * (1 - S.ease('21.44s', 14));
  const pinchB = S.ease('21.44s', 16) * (1 - S.ease('24.40s', 14));
  const ghostIn = S.ease('31.12s', 18);
  // ghost thickness: one-step, then refit steps
  const steps = S.on('55.44s') ? (S.on('56.24s') ? 1 + 3 * S.lin('56.24s', Math.round((57.2 - 56.24) * 30)) : 1) : 0;
  const gv = (i: number) => lerp(pc[i], pa[i], cl01(steps / 4));
  const gOff = lerp(34, 8, S.ease('66.08s', 18));
  const th = (l: number) => 2 + l * 13;
  const ptX = (i: number) => (pinchA > 0 && i < 2 ? lerp(TX9[i], (TX9[0] + TX9[1]) / 2, pinchA * 0.9) : pinchB > 0 && i >= 2 ? lerp(TX9[i], (TX9[2] + TX9[3]) / 2, pinchB * 0.9) : TX9[i]);
  const PY = 470;
  // the correlation table
  const TX0 = 1000, TY0 = 300, CS9 = 120;
  const cellIn = (i: number, j: number) => (i === 0 && j === 1 ? S.on('19.20s', 16) : i === 2 && j === 3 ? S.on('22.68s', 16) : S.on('24.40s'));
  const diagH = S.lin('54.56s', 10);
  const blk = S.ease('27.04s', 20);
  return (
    <>
      <H color={C.amber}>One general factor</H>
      <Svg>
        {v.map((l, i) => {
          const sx = TX9[i];
          const kink = ptX(i);
          const k = S.on(keys[i]);
          return (
            <g key={i}>
              <path d={`M${sx},${BAR9[1]} L${kink},${PY} L${TX9[i]},${TY9 - 32}`} fill="none" stroke={C.text} strokeWidth={k ? th(l) : 2} strokeLinejoin="round" opacity={S.lin(0, 12)} />
              {ghostIn > 0 ? <path d={`M${sx + gOff},${BAR9[1]} L${TX9[i] + gOff},${TY9 - 32}`} stroke={C.rose} strokeWidth={th(gv(i))} opacity={0.55 * ghostIn} /> : null}
            </g>
          );
        })}
        <CBar x={BAR9[0]} y={BAR9[1]} w={600} />
        <Valance x={170} y={260} w={650} h={130} />
        {TX9.map((x, i) => <Token key={i} x={x} y={TY9} label={String(i + 1)} />)}
      </Svg>
      <Cap x={495} y={290} center width={600} at="5.52s" c={C.amber} s={30} w={700}>one general factor</Cap>
      {TX9.map((x, i) => <div key={'n' + i} style={{position: 'absolute', left: x - 60, width: 120, top: TY9 + 46, textAlign: 'center', ...txt(26, 600, C.dim), opacity: S.lin(0, 12)}}>test {i + 1}</div>)}
      <Cap x={495} y={TY9 + 100} center width={600} at="3.12s" c={C.dim} s={28}>standardised scores</Cap>
      {v.map((l, i) => <At key={'v' + i} x={TX9[i] - 70} y={540} at={keys[i]} out="15.84s"><div style={txt(28, 700, C.text, true)}>{l.toFixed(1)}</div></At>)}
      {/* ghost values */}
      {pc.map((l, i) => {
        const k = ['38.40s', '40.08s', '41.72s', '43.44s'][i], kf = ['58.80s', '60.56s', '62.16s', '63.76s'][i];
        if (!S.on(k)) return null;
        const fin = S.on(kf);
        return <div key={'g' + i} style={{position: 'absolute', left: TX9[i] + 20, top: 520, opacity: S.lin(k, 8), ...txt(28, 700, fin ? C.green : C.rose, true)}}>{(fin ? pa[i] : S.on('55.44s') ? gv(i) : l).toFixed(2)}</div>;
      })}
      {S.on('46.08s') && !S.on('55.44s') ? [1, 2, 3].map(i => <div key={'x' + i} style={{position: 'absolute', left: TX9[i] + 18, top: 568, opacity: S.lin('46.08s', 8), ...txt(24, 700, C.rose, true)}}>+{(pc[i] - v[i]).toFixed(2)}</div>) : null}
      <Illus x={170} y={210} at="31.12s" t="rose: estimated loadings" />
      {/* the products dropping from the pinch */}
      {S.on('19.20s') && !S.on('19.20s', 16) ? (() => {
        const p = S.ease('19.20s', 16);
        return <div style={{position: 'absolute', left: lerp(300, TX0 + CS9 + 10, p), top: lerp(PY, TY0 + 40, p), ...txt(30, 700, C.amber, true)}}>0.72</div>;
      })() : null}
      {S.on('22.68s') && !S.on('22.68s', 16) ? (() => {
        const p = S.ease('22.68s', 16);
        return <div style={{position: 'absolute', left: lerp(640, TX0 + 3 * CS9 + 10, p), top: lerp(PY, TY0 + 2 * CS9 + 40, p), ...txt(30, 700, C.amber, true)}}>0.42</div>;
      })() : null}
      <At x={180} y={PY - 52} at="19.20s" out="21.44s" style={{background: C.bg, padding: "2px 10px", borderRadius: 8}}><Eq s={32} c={C.amber}>0.9 × 0.8 = 0.72</Eq></At>
      <At x={500} y={PY - 52} at="22.68s" out="24.40s" style={{background: C.bg, padding: "2px 10px", borderRadius: 8}}><Eq s={32} c={C.amber}>0.7 × 0.6 = 0.42</Eq></At>
      {/* correlation table */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: TX0, top: TY0, opacity: S.lin('s1', 12)}}>
          {[0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => j < i ? null : (
            <div key={i + '-' + j} style={{position: 'absolute', left: j * CS9, top: i * CS9 * 0.8, width: CS9 - 10, height: CS9 * 0.8 - 10, borderRadius: 10, border: `2px solid ${C.line}`, background: C.panel2,
              display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, i === 0 && j > 0 && S.on('24.40s') ? 800 : 500, i === j ? (diagH > 0.5 ? C.amber : C.dim) : C.text, true)}}>
              {i === j ? (diagH > 0.5 ? (1 - (DATA.faPApsi as number[])[i]).toFixed(2) : '1') : cellIn(i, j) ? Sg[i][j].toFixed(2) : ''}
            </div>
          )))}
          {[0, 1, 2, 3].map(j => <div key={'h' + j} style={{position: 'absolute', left: j * CS9, width: CS9 - 10, top: -40, textAlign: 'center', ...txt(24, 600, C.dim)}}>test {j + 1}</div>)}
        </div>
      ) : null}
      <Cap x={TX0} y={TY0 + 4 * CS9 * 0.8 + 16} at="s1" out="31.12s" c={C.dim} s={28}>predicted correlations: multiply the loadings</Cap>
      <Cap x={TX0} y={800} at="54.56s" c={C.amber} s={28}>diagonal: each test's common part</Cap>
      {/* the simulated block */}
      {S.on('27.04s') ? (
        <div style={{position: 'absolute', left: lerp(1920, 1580, blk), top: 300, width: 200, opacity: S.lin('27.04s', 8)}}>
          <div style={{width: 120, height: 380, borderRadius: 8, border: `2px solid ${C.blue}`, background: `repeating-linear-gradient(180deg, ${rgba(C.blue, 0.22)} 0 3px, transparent 3px 6px), repeating-linear-gradient(90deg, transparent 0 28px, ${rgba(C.blue, 0.6)} 28px 30px)`}} />
          <div style={{...txt(26, 700, C.blue), marginTop: 10}}>2,000 × 4</div>
          <div style={{...txt(24, 600, C.dim)}}>one simulation</div>
        </div>
      ) : null}
      <Cap x={1000} y={700} at="31.12s" c={C.rose} s={30}>quick: top eigenvector × √eigenvalue</Cap>
      <Cap x={1000} y={750} at="47.48s" c={C.text} s={28}>tries to explain all of each test's variance</Cap>
      <Cap x={1000} y={850} at="55.44s" c={C.green} s={30}>take Ψ off the diagonal, refit, repeat</Cap>
      <Cap x={1000} y={900} at="66.08s" c={C.green} s={30} w={700}>close to the truth</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F10 (pause 2)
export const F10: React.FC = () => {
  const S = useS();
  const fill = S.ease('19.32s', 18), cap = S.ease('21.16s', 18);
  const GX0 = 720, GB = 720, GH = 400;
  return (
    <>
      <H color={C.amber}>Your turn</H>
      <Svg>
        <g opacity={S.lin(0, 12)}>
          <Str x1={400} y1={300} x2={400} y2={600} w={14} />
          <CBar x={400} y={300} w={300} />
          <Valance x={230} y={250} w={340} h={110} />
          <Token x={400} y={630} label="x" />
          <rect x={GX0} y={GB - GH} width={90} height={GH} rx={10} fill={C.panel2} stroke={C.line} strokeWidth={2.5} />
          {fill > 0 ? <rect x={GX0 + 8} y={GB - 8 - (GH - 16) * 0.81 * fill} width={74} height={(GH - 16) * 0.81 * fill} rx={5} fill={rgba(C.amber, 0.75)} /> : null}
          {cap > 0 ? <rect x={GX0 + 8} y={GB - 8 - (GH - 16) * (0.81 + 0.19 * cap)} width={74} height={(GH - 16) * 0.19 * cap} rx={5} fill={rgba(C.slate, 0.75)} /> : null}
        </g>
      </Svg>
      <Cap x={GX0 - 30} y={GB - GH - 50} at="3.36s" c={C.text} s={28}>variance = 1</Cap>
      <At x={130} y={440} at="5.36s"><Eq s={36}>{S.on('18.44s') ? <span style={{color: C.amber}}>{mx('0.9^2 = 0.81', 'q')}</span> : '0.9'}</Eq></At>
      <Illus x={230} y={720} />
      <At x={120} y={790} at={0}>
        <div style={{...txt(34, 600, C.text), whiteSpace: 'normal', width: 1300, lineHeight: 1.35}}>A standardised test score (variance one) loads 0.9 on a single factor. <span style={{color: C.amber, fontWeight: 800, opacity: S.lin('8.6s', 12)}}>What is its specific variance, ψ?</span></div>
        <div style={{marginTop: 12, opacity: S.lin('9.4s', 12)}}><Eq s={34} c={C.dim}>hint: {mx('v^2 + ψ = 1', 'h')}</Eq></div>
      </At>
      <Ring x={1760} y={160} />
      <At x={1080} y={380} at="s1"><Eq s={72} c={C.green} w={800}>ψ = 0.19</Eq></At>
      <Cap x={1080} y={500} at="18.44s" c={C.amber} s={32}>common part: the loading squared</Cap>
      <At x={1080} y={570} at="22.20s"><Eq s={40}>1 − 0.81 = 0.19</Eq></At>
      <Cap x={GX0 + 110} y={GB - 230} at="26.12s" c={C.amber} s={32} w={700}>81 % shared</Cap>
      <Cap x={GX0 + 110} y={GB - GH + 8} at="29.96s" c={C.slate} s={32} w={700}>19 % its own</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F11: any rotation fits
export const F11: React.FC = () => {
  const S = useS();
  const Vr = DATA.rotV as number[][], Vs = DATA.rotVs as number[][];
  const phi = (DATA.rotPhi as number) * Math.PI / 180;
  const turn = S.ease('25.36s', Math.round((26.96 - 25.36) * 30));
  const lean = S.on('35.84s') ? 9 * Math.sin(Math.PI * cl01((S.f - S.at('35.84s')) / 50)) : 0;
  const th = phi * turn; // axes turn clockwise on screen
  const O = [660, 730], U = 280;
  const a1 = [Math.cos(th), Math.sin(th)];
  const lr = lean * Math.PI / 180;
  const a2 = [Math.sin(th + lr) * 1, -Math.cos(th + lr)];
  const slack = S.ease('28.80s', 16);
  const meet = S.ease('16.16s', 12), drop = S.ease('16.16s', 14, 14);
  const topO = 1 - 0.55 * S.lin('s1', 12);
  const small = S.on('60.64s');
  return (
    <>
      <H color={C.amber}>Any rotation fits</H>
      <div style={{position: 'absolute', left: 120, top: 250, opacity: topO, display: 'flex', alignItems: 'center', gap: 40}}>
        <At x={0} y={0} at="4.16s" style={{position: 'relative'}}><Eq s={40}>V <span style={{fontFamily: FONT, fontSize: 26, color: C.green}}>fits</span></Eq></At>
        <At x={0} y={0} at="6.68s" style={{position: 'relative'}}><Eq s={40}>⇒ VT <span style={{fontFamily: FONT, fontSize: 26, color: C.green}}>fits</span></Eq></At>
        <At x={0} y={0} at="8.40s" style={{position: 'relative'}}>
          <Eq s={40}>
            {mx('(VT)(VT)^T = V ', 'a')}
            <span style={{display: 'inline-block', overflow: 'hidden', width: lerp(lerp(96, 30, meet), 0, drop), whiteSpace: 'pre', color: meet > 0.5 ? C.amber : C.text, verticalAlign: 'middle', textAlign: 'center'}}>{meet > 0.5 ? 'I' : mx('TT^T', 'b')}</span>
            {mx(' V^T', 'c')}
            <span style={{opacity: drop, color: C.green}}>{mx(' = VV^T', 'd')}</span>
          </Eq>
        </At>
      </div>
      <Cap x={120} y={330} at="18.56s" c={C.dim} s={30}>{mx('TT^T = I', 'e')}: the loadings aren't unique</Cap>
      {/* the control cross as axes */}
      {S.on('s1') ? (
        <Svg>
          <g opacity={S.lin('s1', 12) * (small ? 1 - 0.6 * S.lin('60.64s', 10) : 1)}>
            {[a1, a2].map((a, k) => (
              <g key={k}>
                <line x1={O[0] - a[0] * U * 0.55} y1={O[1] - a[1] * U * 0.55} x2={O[0] + a[0] * U} y2={O[1] + a[1] * U} stroke={C.amber} strokeWidth={16} strokeLinecap="round" opacity={0.9} />
                <text x={O[0] + a[0] * (U + 40)} y={O[1] + a[1] * (U + 40) + 10} textAnchor="middle" fill={C.amber} fontFamily={FONT} fontSize={28} fontWeight={700}>factor {k + 1}</text>
                {S.on('31.84s') ? (
                  <g opacity={S.lin('31.84s', 10)}>
                    {(() => { const n = k ? [-a[1], a[0]] : [-a[1], a[0]]; const s_ = k ? -1 : 1; const tx = O[0] + a[0] * U * 0.32 + n[0] * 46 * s_, ty = O[1] + a[1] * U * 0.32 + n[1] * 46 * s_; return (<g>
                      <rect x={tx - 34} y={ty - 22} width={68} height={44} rx={8} fill={C.panel2} stroke={C.text} strokeWidth={2} />
                      <text x={tx} y={ty + 11} textAnchor="middle" fill={C.amber} fontFamily={FONT} fontSize={30} fontWeight={800} opacity={S.lin('38.88s', 8)}>?</text></g>); })()}
                  </g>
                ) : null}
              </g>
            ))}
            <circle cx={O[0]} cy={O[1]} r={12} fill={C.amber} />
            {S.on('34.08s') ? <path d={`M${O[0] + a1[0] * 40},${O[1] + a1[1] * 40} L${O[0] + a1[0] * 40 + a2[0] * 40},${O[1] + a1[1] * 40 + a2[1] * 40} L${O[0] + a2[0] * 40},${O[1] + a2[1] * 40}`} fill="none" stroke={C.text} strokeWidth={3} opacity={S.lin('34.08s', 8) * (lean > 1 ? 0.2 : 1)} /> : null}
            {S.on('22.72s') ? Vr.map((p, i) => {
              const P = [O[0] + p[0] * U, O[1] - p[1] * U];
              const c1 = (P[0] - O[0]) * a1[0] + (P[1] - O[1]) * a1[1];
              const c2 = (P[0] - O[0]) * a2[0] + (P[1] - O[1]) * a2[1];
              const f1 = [O[0] + a1[0] * c1, O[1] + a1[1] * c1], f2 = [O[0] + a2[0] * c2, O[1] + a2[1] * c2];
              const weak = Math.abs(Vs[i][0]) < Math.abs(Vs[i][1]) ? 0 : 1; // the arm it no longer hangs from
              const o = S.lin('22.72s', 10, i * 3);
              return (
                <g key={i} opacity={o}>
                  {[f1, f2].map((f, k) => <Str key={k} x1={f[0]} y1={f[1]} x2={P[0]} y2={P[1]} w={2.5} c={C.text} o={k === weak ? 1 - 0.75 * slack : 0.9} slack={k === weak ? 30 * slack : 0} />)}
                  <circle cx={P[0]} cy={P[1]} r={14} fill={C.blue} stroke={C.bg} strokeWidth={2} />
                  <text x={P[0] + (i === 3 ? -52 : 20)} y={P[1] - 14} fill={C.blue} fontFamily={MONO} fontSize={28} fontWeight={700}>x<tspan dy={7} fontSize={19}>{i + 1}</tspan></text>
                </g>
              );
            }) : null}
          </g>
        </Svg>
      ) : null}
      <Illus x={120} y={980 - 40} at="22.72s" t="for example" />
      {S.on('35.84s') ? <Illus x={330} y={940} at="35.84s" t="oblique: illustration" /> : null}
      <Cap x={1180} y={420} at="26.96s" out="s2" c={C.amber} s={32}>turned 35°</Cap>
      {S.on('28.80s') ? (
        <At x={1180} y={480} at="28.80s" out="s2">
          <div style={txt(28, 600, C.dim)}>loadings after the turn</div>
          {Vs.map((r, i) => <div key={i} style={{...txt(30, 600, C.text, true), marginTop: 6}}>x{['₁', '₂', '₃', '₄'][i]}  ({r[0].toFixed(1)}, {r[1].toFixed(1)})</div>)}
        </At>
      ) : null}
      <Cap x={1180} y={760} at="34.08s" out="s2" c={C.text} s={28}>right angles: orthogonal · leaning: oblique</Cap>
      <Cap x={1180} y={810} at="40.92s" out="s2" c={C.amber} s={28}>interpretation is a judgement, not a way to force it</Cap>
      {/* factor scores */}
      <At x={1180} y={420} at="46.00s" style={{background: C.bg}}>
        <Eq s={48}>Z = X <span style={{color: S.on('50.32s') ? C.amber : C.text}}>{mx('S^{−1}', 'f')}</span> V</Eq>
        <div style={{...txt(28, 600, C.dim), marginTop: 10}}>factor scores, by regression</div>
      </At>
      <At x={1180} y={600} at="54.56s" style={{background: C.bg}}><div style={txt(30, 600, C.text)}>for fewer dimensions alone: no gain over PCA</div></At>
      {small ? (
        <At x={1180} y={700} at="60.64s" style={{background: C.bg}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <svg width={90} height={90}><line x1={10} y1={45} x2={80} y2={45} stroke={C.amber} strokeWidth={8} strokeLinecap="round" /><line x1={45} y1={10} x2={45} y2={80} stroke={C.amber} strokeWidth={8} strokeLinecap="round" /></svg>
            <div style={{...txt(36, 800, C.green), opacity: S.lin('62.4s', 10)}}>a few shared causes</div>
          </div>
        </At>
      ) : null}
    </>
  );
};
