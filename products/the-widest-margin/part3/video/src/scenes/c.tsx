// Chapters 4 to 6: learning a distance; kernel PCA; close.
import React from 'react';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS} from '../kit';
import {Box, m} from '../lib';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, Recipe, RECIPE, RCARD, Mark, Pt, rnd, LMNN, LM, KPCA, KPCA_PCT, dot} from './_shared';
import {MiniCard} from './a';

// ---------------------------------------------------------------- S0401 Large margin nearest neighbour (barrelDistortion: the plane bends as M is learned)
export const S0401: React.FC = () => {
  const S = useS();
  const GX = 140, GY = 270, GW = 840, GH = 740;          // the warped region
  const XI = {x: 470, y: 820}, K = 220;                  // xⁱ on screen, px per unit
  const p = S.ease('stretch', 60, 6);                     // M goes from I to diag(1, 4) as it's described
  const sy = lerp(1, 2, p);                               // lengths along y double: squared distances ×4
  const amt = 0.5 * Math.sin(Math.PI * p);
  const scr = (v: number[]) => [XI.x + K * v[0], XI.y - K * v[1] * sy];
  const [jx, jy] = scr(LMNN.xj), [lx, ly] = scr(LMNN.xl);
  const dl = lerp(LM.dl0, LM.dl1, p);
  const ok = dl >= LM.dj1 + 1 - 1e-9;
  // the gauge
  const G0 = 1180, GWID = 560, gx = (v: number) => G0 + (GWID * v) / 3;
  const grid: React.ReactNode[] = [];
  for (let i = -3; i <= 3; i++) grid.push(<line key={'v' + i} x1={XI.x - GX + K * i} y1={-400} x2={XI.x - GX + K * i} y2={GH + 400} stroke={C.line} strokeWidth={2} />);
  for (let j = -4; j <= 4; j++) grid.push(<line key={'h' + j} x1={-200} y1={XI.y - GY - K * j * sy} x2={GW + 200} y2={XI.y - GY - K * j * sy} stroke={j === 0 ? C.dim : C.line} strokeWidth={2} />);
  return (
    <>
      <H color={C.violet} at="card">Learning a distance</H>
      <Recipe x={1370} y={RCARD.y} w={470} s={RCARD.s} at="card" swap={{i: 0, to: 'margin between distances', at: 'card'}} />
      <Fx x={GX} y={GY} w={GW} h={GH} style={{opacity: S.lin('setup', 12)}} effects={amt > 0.01 ? [barrelDistortion({amount: amt})] : []}>
        <svg width={GW} height={GH} style={{position: 'absolute', left: 0, top: 0}}>{grid}</svg>
      </Fx>
      <Svg>
        {S.on('setup', 20) ? <g opacity={S.lin('setup', 12, 20)}>
          <line x1={XI.x} y1={XI.y} x2={jx} y2={jy} stroke={C.teal} strokeWidth={4} />
          <line x1={XI.x} y1={XI.y} x2={lx} y2={ly} stroke={ok ? C.gold : C.red} strokeWidth={4} />
          <circle cx={XI.x} cy={XI.y} r={15} fill={C.text} />
          <Pt x={jx} y={jy} cls={1} s={16} />
          <Pt x={lx} y={ly} cls={-1} s={17} />
        </g> : null}
      </Svg>
      <Lbl at="setup" d={24} x={XI.x - 70} y={XI.y + 26} c={C.text} s={28} mono>xⁱ</Lbl>
      <Lbl at="setup" d={30} x={jx + 26} y={jy + 12} c={C.teal} s={26}>target xʲ</Lbl>
      <Lbl at="setup" d={36} x={lx + 28} y={ly - 22} c={C.amber} s={26}>impostor xˡ</Lbl>
      <Illus x={GX + 10} y={GY + 10} o={S.lin('setup', 12)} />
      {/* gauge: squared distances from xⁱ */}
      <Svg>
        {S.on('setup', 40) ? <g opacity={S.lin('setup', 12, 40)}>
          <line x1={gx(0)} y1={560} x2={gx(3)} y2={560} stroke={C.dim} strokeWidth={3} />
          {[0, 1, 2, 3].map(v => <g key={v}><line x1={gx(v)} y1={552} x2={gx(v)} y2={568} stroke={C.dim} strokeWidth={3} /><text x={gx(v)} y={600} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">{v}</text></g>)}
          <rect x={gx(0)} y={420} width={gx(LM.dj0) - gx(0)} height={36} rx={8} fill={rgba(C.teal, 0.8)} />
          <rect x={gx(0)} y={480} width={gx(dl) - gx(0)} height={36} rx={8} fill={rgba(ok ? C.gold : C.red, 0.85)} />
        </g> : null}
        {S.on('constraint') ? <g opacity={S.lin('constraint', 12)}>
          <line x1={gx(2)} y1={396} x2={gx(2)} y2={540} stroke={C.text} strokeWidth={3} strokeDasharray="8 7" />
        </g> : null}
      </Svg>
      <Lbl at="setup" d={40} x={G0 - 10} y={340} c={C.dim} s={24}>squared distance from xⁱ</Lbl>
      <Lbl at="setup" d={46} x={gx(LM.dj0) + 14} y={420} c={C.teal} s={26} mono>1</Lbl>
      <Lbl at="setup" d={46} x={gx(dl) + 14} y={480} c={ok ? C.gold : C.red} s={26} mono>{dl.toFixed(2)}</Lbl>
      <Lbl at="constraint" d={8} x={gx(2) + 12} y={372} c={C.text} s={22} mono>1 + 1 = 2</Lbl>
      <Box x={1160} y={630} w={680} at="constraint" c={C.slate} s={25} soft k="each triple" pad="12px 20px">
        <span style={{fontFamily: MONO}}>D(xⁱ, xˡ) ≥ D(xⁱ, xʲ) + 1 − ξ</span>
      </Box>
      <Box x={1160} y={745} w={680} at="warp" c={C.violet} s={25} soft k="learn M" pad="12px 20px">
        <span style={{fontFamily: MONO}}>D(x, y) = (x − y)ᵀM(x − y)</span><br />
        <span style={{fontFamily: MONO, color: S.on('stretch', 66) ? C.gold : C.dim}}>M = diag(1, 4)</span>
      </Box>
      <In at="lmnn" x={1160} y={885}><Chip color={C.green} size={26}>LMNN: convex, one minimum</Chip></In>
      <In at="lmca" x={1160} y={950}><Chip color={C.red} size={24} mono>M = LᵀL, k &lt; d: not convex</Chip></In>
    </>
  );
};

// ---------------------------------------------------------------- S0501 Kernel PCA (dropShadow: the kernel-space sheet casts its 2-D shadow)
const FL = {x: 690, y: 660, w: 620, h: 340};                   // the floor
const LIFT = 350;
const zr = [Math.min(...KPCA.Z.map((z: number[]) => z[0])), Math.max(...KPCA.Z.map((z: number[]) => z[0])), Math.min(...KPCA.Z.map((z: number[]) => z[1])), Math.max(...KPCA.Z.map((z: number[]) => z[1]))];
const ZK = Math.min((FL.w - 80) / (zr[1] - zr[0]), (FL.h - 60) / (zr[3] - zr[2]));
const zc = [(zr[0] + zr[1]) / 2, (zr[2] + zr[3]) / 2];
const zs = (z: number[]) => [FL.x + FL.w / 2 + ZK * (z[0] - zc[0]), FL.y + FL.h / 2 - ZK * (z[1] - zc[1])];
export const S0501: React.FC = () => {
  const S = useS();
  const sh = S.ease('shadow', 40);
  const crisp = S.ease('shadow', 20, 50);
  const road = S.ease('shadow', 24, 80);
  const flat = S.ease('gauss', 40);
  // the original data, left
  const DX = 350, DY = 530, DK = 38;
  // the road in the shadow plane: sg · zᵀd = thr, margins thr ± m/2
  const d = [Math.cos(KPCA.sep.ang), Math.sin(KPCA.sep.ang)], nrm = [-d[1], d[0]];
  const lineAt = (c: number) => { const p0 = [d[0] * c * KPCA.sep.sg, d[1] * c * KPCA.sep.sg]; const a = zs([p0[0] - nrm[0] * 60, p0[1] - nrm[1] * 60]), b = zs([p0[0] + nrm[0] * 60, p0[1] + nrm[1] * 60]); return {x1: a[0], y1: a[1], x2: b[0], y2: b[1]}; };
  // eigenvalue bars
  const BX = 1430, BY = 930, BW = 380, BH = 300;
  const n = Math.round(lerp(5, 10, flat));
  const val = (i: number) => lerp(i < 5 ? KPCA.eig[i] : 0, KPCA.gfrac[i] || 0, flat);
  const bw = BW / 10 - 6;
  return (
    <>
      <H color={C.teal} at="card">Kernel PCA</H>
      <Recipe {...RCARD} at="card" swap={{i: 1, to: 'variance', at: 'card'}} />
      {/* the data in the original space: a disc inside a ring */}
      <Svg>
        <g opacity={S.lin('pca', 12)}>
          <rect x={DX - 200} y={DY - 200} width={400} height={400} rx={18} fill={rgba(C.panel2, 0.8)} stroke={C.line} strokeWidth={2} />
          {KPCA.X.map((x: number[], i: number) => <Pt key={i} x={DX + DK * x[0]} y={DY - DK * x[1]} cls={KPCA.y[i]} s={8} />)}
        </g>
      </Svg>
      <Lbl at="pca" d={6} x={DX - 200} y={DY + 214} c={C.dim} s={23}>the data: a disc inside a ring</Lbl>
      <Box x={150} y={790} w={480} at="pca" d={20} c={C.slate} s={23} soft k="PCA" pad="10px 18px">eigenvectors of the <span style={{fontFamily: MONO}}>d × d</span> covariance</Box>
      <Box x={150} y={900} w={480} at="kpca" c={C.teal} s={23} soft k="kernel PCA" pad="10px 18px"><span style={{fontFamily: MONO}}>N × N</span> kernel matrix; coordinates <span style={{fontFamily: MONO}}>√λⱼ cⱼᵗ</span></Box>
      {/* the floor */}
      <Svg>
        <g opacity={S.lin('kpca', 14)}>
          <polygon points={`${FL.x + 40},${FL.y} ${FL.x + FL.w + 40},${FL.y} ${FL.x + FL.w - 20},${FL.y + FL.h} ${FL.x - 20},${FL.y + FL.h}`} fill="#3c4672" stroke={C.line} strokeWidth={2} />
        </g>
      </Svg>
      {/* the floating sheet: the data in the kernel's space, lifted; its shadow falls on the floor */}
      <Fx x={FL.x - 60} y={FL.y - LIFT - 40} w={FL.w + 120} h={FL.h + LIFT + 80} style={{opacity: S.lin('kpca', 14, 10)}}
        effects={sh > 0 ? [dropShadow({radius: lerp(2, 5, sh), offsetX: 0, offsetY: LIFT * sh, opacity: 0.9 * sh * (1 - 0.6 * crisp), color: '#05070f'})] : []}>
        <svg width={FL.w + 120} height={FL.h + LIFT + 80} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform={`translate(${-(FL.x - 60)} ${-(FL.y - LIFT - 40)})`}>
            {KPCA.Z.map((z: number[], i: number) => {
              const [a, b] = zs(z);
              const bob = 8 * Math.sin(S.f / 22 + i);
              return <Pt key={i} x={a} y={b - LIFT + bob} cls={KPCA.y[i]} s={8} />;
            })}
          </g>
        </svg>
      </Fx>
      <Svg>
        {/* the crisp shadow scatter and the road */}
        <defs><clipPath id="floorclip"><polygon points={`${FL.x + 40},${FL.y} ${FL.x + FL.w + 40},${FL.y} ${FL.x + FL.w - 20},${FL.y + FL.h} ${FL.x - 20},${FL.y + FL.h}`} /></clipPath></defs>
        {crisp > 0 ? <g opacity={crisp}>{KPCA.Z.map((z: number[], i: number) => { const [a, b] = zs(z); return <Pt key={i} x={a} y={b} cls={KPCA.y[i]} s={8} />; })}</g> : null}
        {road > 0 ? <g clipPath="url(#floorclip)" opacity={road}>
          <line {...lineAt(KPCA.sep.thr)} stroke={P.road} strokeWidth={4} />
          <line {...lineAt(KPCA.sep.thr - KPCA.sep.m / 2)} stroke={P.margin} strokeWidth={2.5} strokeDasharray="10 8" />
          <line {...lineAt(KPCA.sep.thr + KPCA.sep.m / 2)} stroke={P.margin} strokeWidth={2.5} strokeDasharray="10 8" />
        </g> : null}
      </Svg>
      <Lbl at="kpca" d={20} x={FL.x + FL.w / 2} y={FL.y - LIFT - 90} center c={C.dim} s={23}>in the kernel's space (quadratic kernel)</Lbl>
      <Lbl at="shadow" d={40} x={FL.x + FL.w / 2} y={FL.y + FL.h + 6} center c={C.text} s={23}>the top two components</Lbl>
      <Illus x={FL.x + FL.w - 120} y={FL.y - LIFT - 40} o={S.lin('kpca', 12)} t="data ours" />
      {/* eigenvalue bars */}
      <Svg>
        {S.on('bars') ? <g opacity={S.lin('bars', 12)}>
          <line x1={BX - 10} y1={BY} x2={BX + BW} y2={BY} stroke={C.dim} strokeWidth={3} />
          {Array.from({length: n}, (_, i) => { const h = (BH * val(i)) / 0.5; return <rect key={i} x={BX + i * (bw + 6)} y={BY - h * S.ease('bars', 20, i * 3)} width={bw} height={h * S.ease('bars', 20, i * 3)} rx={4} fill={i < 2 ? C.gold : C.slate} />; })}
          <line x1={BX} y1={BY - (BH * KPCA.eig[0]) / 0.5 - 18} x2={BX + 2 * bw + 6} y2={BY - (BH * KPCA.eig[0]) / 0.5 - 18} stroke={C.gold} strokeWidth={2.5} opacity={1 - flat} />
        </g> : null}
      </Svg>
      <Lbl at="bars" d={20} x={BX + 2 * bw + 20} y={BY - (BH * KPCA.eig[0]) / 0.5 - 40} c={C.gold} s={26} mono o={1 - flat}>{`top two: ${KPCA_PCT} %`}</Lbl>
      <Lbl at="bars" d={0} x={BX - 10} y={BY + 12} c={C.dim} s={22}>{flat > 0.5 ? 'Gaussian kernel: eigenvalues' : 'quadratic kernel: eigenvalues'}</Lbl>
      <Lbl at="gauss" d={30} x={BX + 120} y={BY - 150} c={C.slate} s={26} mono>{`top two: ${Math.round((KPCA.gfrac[0] + KPCA.gfrac[1]) * 100)} %`}</Lbl>
      <Box x={1430} y={290} w={410} at="mds" c={C.violet} s={23} soft k="also" pad="10px 18px">multidimensional scaling, with kernel values as similarities</Box>
    </>
  );
};

// ---------------------------------------------------------------- S0601 Why kernel machines (the hand of cards stacks back into one)
const FIELD = Array.from({length: 54}, (_, i) => ({x: 700 + 560 * rnd('fx' + i), y: 300 + 380 * rnd('fy' + i), keep: [3, 11, 19, 27, 40, 48].includes(i)}));
const JOBS2 = ['a tube', 'pairs', 'a sphere', 'neighbours', 'variance'];
const SIMS = [1, 0.82, 0.11, 0.64, 0.03, 0.47, 0.9, 0.2];
export const S0601: React.FC = () => {
  const S = useS();
  const st = S.ease('stack', 36, 24);
  const thin = S.ease('sparse', 60, 40);
  const sim = S.ease('sim', 30, 30);
  return (
    <>
      <H color={C.gold} at="stack">Why kernel machines</H>
      {JOBS2.map((t, i) => {
        const ang = (i - 2) * 9 * (1 - st), dx = 330 * (1 - st);
        return (
          <div key={i} style={{position: 'absolute', left: 230 + dx, top: 300 + (1 - st) * 40, width: 300, transformOrigin: '150px 1400px', transform: `rotate(${ang}deg)`, opacity: S.lin('stack', 8) * (1 - S.lin('stack', 10, 58))}}>
            <MiniCard t={t} j="" />
          </div>
        );
      })}
      <Recipe x={190} y={300} w={380} s={34} at="stack" o={S.lin('stack', 10, 58)} />
      <Box x={150} y={600} w={460} at="dual" c={P.alpha} s={24} soft k="the dual" pad="12px 20px">parameters written in terms of the training data: features never computed, cost bounded by <span style={{fontFamily: MONO}}>N</span></Box>
      {/* sparse: the field thins to a few support vectors */}
      <Svg>
        {S.on('sparse') ? FIELD.map((p, i) => <g key={i}>
          <circle cx={p.x} cy={p.y} r={9} fill={P.grey} opacity={S.lin('sparse', 10) * (p.keep ? 1 : 1 - clamp01(thin * 1.6 - rnd('t' + i) * 0.6))} />
          {p.keep ? <Mark x={p.x} y={p.y} kind="edge" p={S.sp('sparse', 100)} r={18} /> : null}
        </g>) : null}
      </Svg>
      <Lbl at="sparse" d={110} x={700} y={710} c={C.text} s={26}>sparse: only the support vectors are kept</Lbl>
      <Lbl at="sparse" d={130} x={700} y={750} c={C.dim} s={22}>…and kernels work on data that aren't vectors</Lbl>
      {/* convex: a bowl with one optimum */}
      <Svg>
        {S.on('convex') ? <g opacity={S.lin('convex', 12)}>
          <path d={Array.from({length: 41}, (_, i) => { const u = -1 + i / 20; return `${i ? 'L' : 'M'}${(1560 + 210 * u).toFixed(1)},${(600 - 240 * u * u).toFixed(1)}`; }).join('')} fill="none" stroke={C.teal} strokeWidth={5} />
          <circle cx={1560} cy={600} r={11} fill={C.gold} opacity={S.lin('convex', 10, 20)} />
        </g> : null}
      </Svg>
      <Lbl at="convex" d={20} x={1560} y={630} center c={C.teal} s={26}>convex: one optimum</Lbl>
      {/* similarity: attributes give way to a row of the Gram matrix */}
      <In at="sim" x={700} y={820} w={1140}>
        <div style={{position: 'relative', height: 70}}>
          <div style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO, fontSize: 30, color: C.text, opacity: 1 - sim, whiteSpace: 'nowrap'}}>x = (3.1, 0.4, 7.2, 1.0, …)</div>
          <div style={{position: 'absolute', left: 0, top: 0, display: 'flex', gap: 8, opacity: sim}}>
            {SIMS.map((v, i) => <div key={i} style={{width: 108, height: 56, borderRadius: 8, background: rgba(C.teal, 0.12 + 0.75 * v), color: v > 0.5 ? C.bg : C.text, fontFamily: MONO, fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{v.toFixed(2)}</div>)}
          </div>
        </div>
        <div style={{fontFamily: FONT, fontSize: 22, color: C.dim, marginTop: 6, opacity: sim}}>K(x, xᵗ) for each other example: one row of the Gram matrix (values illustrative)</div>
      </In>
      <Lbl at="answer" x={960} y={950} center c={C.gold} s={38}>Margin, slack, dual, support vectors: one recipe, five jobs.</Lbl>
    </>
  );
};
