// Scenes for section 3: Directions of spread
import React from 'react';
import {mirror} from '@remotion/effects/mirror';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {D, TOY, TM, SIG, L1, L2, A1, U1, U2, quad, varAt, proj, Plane, px, py, Grid, Dots, Lbl, Txt, Fm, Note, lerp, clamp01, smooth, PAPER, INKD} from '../motifs';

const DEG = 180 / Math.PI;
const A1D = A1 * DEG; // 30.7°

/** An arrow in SVG from (x1,y1) to (x2,y2). */
const Arr: React.FC<{x1: number; y1: number; x2: number; y2: number; c: string; w?: number; o?: number; dash?: boolean; head?: number}> = ({x1, y1, x2, y2, c, w = 5, o = 1, dash, head = 18}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 1) return null;
  const hs = Math.min(head, L * 0.5);
  return <g opacity={o}>
    <line x1={x1} y1={y1} x2={x2 - Math.cos(a) * hs * 0.8} y2={y2 - Math.sin(a) * hs * 0.8} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? '10 8' : undefined} />
    <polygon points={`0,0 ${-hs},${-hs * 0.5} ${-hs},${hs * 0.5}`} fill={c} transform={`translate(${x2},${y2}) rotate(${a * DEG})`} />
  </g>;
};
/** A 2 x 2 matrix in brackets (HTML). */
const Mat: React.FC<{v: string[][]; c?: string | string[]; s?: number; colC?: string[]}> = ({v, c = C.violet, s = 34, colC}) => (
  <span style={{display: 'inline-grid', gridTemplateColumns: 'auto auto', columnGap: 26, rowGap: 4, padding: '4px 14px', borderLeft: `3px solid ${C.text}`, borderRight: `3px solid ${C.text}`, borderRadius: 6, verticalAlign: 'middle', fontFamily: MONO, fontSize: s, fontWeight: 600}}>
    {[0, 1].flatMap(r => [0, 1].map(k => <span key={r + '' + k} style={{textAlign: 'right', color: colC ? colC[k] : (c as string)}}>{v[r][k]}</span>))}
  </span>
);

// ---------------------------------------------------------------- S3-1 Project onto a direction
const P11: Plane = {cx: 620, cy: 520, s: 120};
const PK = 22; // the point tagged with its coordinates
/** A photographic paper strip along a unit direction through the mean, exposed by perpendicular drops, then lifted off
    to lie flat as a 1-D print at (tx, ty). */
const Photogram: React.FC<{u: [number, number]; k: string; dropD: number; liftK: string | number; liftD: number; ty: number; hiK?: string; crowd?: number}> = ({u, k, dropD, liftK, liftD, ty, hiK, crowd = 0}) => {
  const S = useS();
  const lay = S.ease(k, 16);
  const lift = S.ease(liftK, 22, liftD);
  const ang = -Math.atan2(u[1], u[0]) * DEG; // screen rotation of the strip
  const mx = px(P11, TM[0]), my = py(P11, TM[1]);
  const gx = lerp(mx, P11.cx, lift), gy = lerp(my, ty, lift), ga = lerp(ang, 0, lift);
  const half = 3.4 * P11.s;
  const hi = hiK ? S.lin(hiK, 10) : 0;
  return <g>
    {/* perpendicular drops (on the plot), fading as the print lifts */}
    {TOY.map((p, i) => {
      const z = proj(p, u), fx = TM[0] + z * u[0], fy = TM[1] + z * u[1];
      const d = S.ease(k, 10, dropD + i * 0.5);
      if (d <= 0) return null;
      const isHi = i === PK && hi > 0;
      return <line key={i} x1={px(P11, p[0])} y1={py(P11, p[1])} x2={lerp(px(P11, p[0]), px(P11, fx), d)} y2={lerp(py(P11, p[1]), py(P11, fy), d)}
        stroke={isHi ? C.gold : rgba(C.blue, 0.55)} strokeWidth={isHi ? 3 : 1.5} opacity={1 - lift} />;
    })}
    <g transform={`translate(${gx},${gy}) rotate(${ga})`}>
      <rect x={-half * lay} y={-15} width={2 * half * lay} height={30} rx={3} fill={PAPER} opacity={0.92} />
      {TOY.map((p, i) => {
        const z = proj(p, u);
        const d = S.ease(k, 10, dropD + i * 0.5 + 8);
        const isHi = i === PK && hi > 0;
        return d > 0 ? <circle key={i} cx={z * P11.s} cy={0} r={(isHi ? 8 : 6) + crowd * 3} fill={isHi ? '#b07a10' : INKD} opacity={d * 0.8} /> : null;
      })}
    </g>
  </g>;
};
/** Animation S3-1: the cloud; a unit arrow w; a photogram along w's line, lifted off as a 1-D print; a second print
    along the perpendicular; their variances. */
export const F11: React.FC = () => {
  const S = useS();
  const p = TOY[PK];
  const zs = TOY.map(q => proj(q, U1)), zs2 = TOY.map(q => proj(q, U2));
  const mx = px(P11, TM[0]), my = py(P11, TM[1]);
  const wP = S.sp('6.2s', 0);
  const br = (y: number, a: number, b: number, k: string) => S.on(k) ? <g opacity={S.lin(k, 10)}>
    <path d={`M${P11.cx + a * P11.s},${y + 10} v-14 H${P11.cx + b * P11.s} v14`} fill="none" stroke={C.teal} strokeWidth={3} />
  </g> : null;
  const plotO = 1;
  return (
    <>
      <H color={C.gold}>Project onto a direction</H>
      <Svg>
        {S.on('2.64s') ? <g opacity={S.lin('2.64s', 12) * plotO}>
          <Grid P={P11} x0={-3.2} x1={3.2} y0={-2} y1={2} labels={['x₁', 'x₂']} />
          <Dots P={P11} r={7} c={i => i === PK && S.on('4.4s') ? C.text : C.blue} />
        </g> : null}
        {S.on('9.12s') ? <Photogram u={U1} k="9.12s" dropD={10} liftK="21.04s" liftD={0} ty={850} hiK="13.12s" /> : null}
        {S.on('28.56s') ? <Photogram u={U2} k="28.56s" dropD={6} liftK="28.56s" liftD={40} ty={950} crowd={S.ease('32.8s', 14)} /> : null}
        {S.on('6.2s') ? <g>
          <line x1={px(P11, TM[0] - 3.4 * U1[0])} y1={py(P11, TM[1] - 3.4 * U1[1])} x2={px(P11, TM[0] + 3.4 * U1[0])} y2={py(P11, TM[1] + 3.4 * U1[1])} stroke={rgba(C.text, 0.35)} strokeWidth={2} strokeDasharray="6 7" opacity={S.lin('6.2s', 10)} />
          <Arr x1={mx} y1={my} x2={mx + U1[0] * P11.s * wP} y2={my - U1[1] * P11.s * wP} c={C.text} w={6} />
        </g> : null}
        {br(822, Math.min(...zs), Math.max(...zs), '23.76s')}
        {br(922, Math.min(...zs2), Math.max(...zs2), '30.56s')}
      </Svg>
      <Illus x={px(P11, -3.2)} y={py(P11, -2) + 12} t="one simulation" at="2.64s" />
      <Lbl at="4.4s" out="9.12s" x={px(P11, p[0]) - 40} y={py(P11, p[1]) - 62} s={28} mono c={C.text}>(2.77, 0.69)</Lbl>
      <Lbl at="6.2s" x={mx + U1[0] * P11.s + 8} y={my - U1[1] * P11.s - 58} s={34} w={800} c={C.text}>w</Lbl>
      <Lbl at="6.96s" x={1120} y={300} s={30} c={C.dim}>a unit vector, ‖<b>w</b>‖ = 1</Lbl>
      <Lbl at="13.12s" out="21.04s" x={px(P11, TM[0] + proj(p, U1) * U1[0]) + 14} y={py(P11, TM[1] + proj(p, U1) * U1[1]) + 6} s={34} mono w={700} c={C.gold}>z</Lbl>
      <Lbl at="17.44s" x={1120} y={370}><Fm t="z = [w]ᵀ[x]" s={48} c={C.gold} /></Lbl>
      <Lbl at="21.04s" x={1120} y={460} s={34} w={700} c={C.text}>two numbers ⇒ one</Lbl>
      <Lbl at="26.56s" x={1060} y={826} s={30} w={700} c={C.teal}>variance 2.16</Lbl>
      <Lbl at="30.56s" x={1060} y={926} s={30} w={700} c={C.teal}>variance 0.23</Lbl>
      <Lbl at="32.8s" x={1310} y={926} s={30} w={600} c={C.red}>differences vanish</Lbl>
      <Lbl at="38.8s" x={1310} y={826} s={30} w={800} c={C.gold}>the most spread</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S3-2 Turning the direction
const FC = {x: 430, y: 590, r: 200};
const PL = {x: 880, y: 320, w: 840, h: 500};
const plx = (deg: number) => PL.x + (deg / 180) * PL.w;
const ply = (v: number) => PL.y + PL.h - (v / 2.4) * PL.h;
const A2D = A1D + 90;
/** Animation S3-2: a polarising filter turns from 0° to 180° while the variance curve draws in step; its glass is as
    bright as the variance; markers at the peak (31°) and the trough (121°), 90° apart; both directions from one Σ. */
export const F12: React.FC = () => {
  const S = useS();
  const sweep = S.lin('0s', S.at('6.6s') - S.at('0s'));
  let th = 180 * sweep;
  if (S.on('s1')) th = lerp(180, A1D, S.ease('s1', 24));
  if (S.on('13.04s')) th = lerp(A1D, A2D, S.ease('13.04s', 22));
  const v = varAt(th);
  const bright = clamp01((v - L2) / (L1 - L2));
  const drawTo = S.on('s1') ? 180 : th;
  const curve = Array.from({length: 181}, (_, d) => d).filter(d => d <= drawTo).map((d, i) => `${i ? 'L' : 'M'}${plx(d).toFixed(1)},${ply(varAt(d)).toFixed(1)}`).join('');
  const thr = -th / DEG;
  const same = S.ease('20.76s', 18);
  return (
    <>
      <H color={C.gold}>Turning the direction</H>
      <Svg>
        {/* the filter */}
        <circle cx={FC.x} cy={FC.y} r={FC.r + 24} fill="#20232a" stroke={C.slate} strokeWidth={3} />
        {Array.from({length: 90}, (_, k) => { const a = (k * 4 + th) / DEG; return <line key={k} x1={FC.x + Math.cos(a) * (FC.r + 8)} y1={FC.y + Math.sin(a) * (FC.r + 8)} x2={FC.x + Math.cos(a) * (FC.r + 22)} y2={FC.y + Math.sin(a) * (FC.r + 22)} stroke={rgba(C.slate, 0.6)} strokeWidth={2} />; })}
        <circle cx={FC.x} cy={FC.y} r={FC.r} fill={`rgb(${Math.round(30 + 215 * bright)},${Math.round(30 + 200 * bright)},${Math.round(34 + 160 * bright)})`} stroke={C.line} strokeWidth={3} />
        {/* degree scale on the bezel: 0° .. 180° */}
        {[0, 45, 90, 135, 180].map(d => { const a = -d / DEG; return <g key={d}>
          <line x1={FC.x + Math.cos(a) * (FC.r + 26)} y1={FC.y + Math.sin(a) * (FC.r + 26)} x2={FC.x + Math.cos(a) * (FC.r + 40)} y2={FC.y + Math.sin(a) * (FC.r + 40)} stroke={C.dim} strokeWidth={3} />
          <text x={FC.x + Math.cos(a) * (FC.r + 72)} y={FC.y + Math.sin(a) * (FC.r + 72) + 9} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{d}°</text>
        </g>; })}
        {/* index line */}
        <line x1={FC.x - Math.cos(thr) * FC.r} y1={FC.y - Math.sin(thr) * FC.r} x2={FC.x + Math.cos(thr) * FC.r} y2={FC.y + Math.sin(thr) * FC.r} stroke={bright > 0.6 ? INKD : C.text} strokeWidth={4} />
        <polygon points="0,0 -26,-12 -26,12" fill={C.gold} transform={`translate(${FC.x + Math.cos(thr) * (FC.r + 22)},${FC.y + Math.sin(thr) * (FC.r + 22)}) rotate(${thr * DEG + 180})`} />
        {/* the plot */}
        <line x1={PL.x} y1={PL.y + PL.h} x2={PL.x + PL.w + 10} y2={PL.y + PL.h} stroke={C.dim} strokeWidth={3} />
        <line x1={PL.x} y1={PL.y + PL.h} x2={PL.x} y2={PL.y - 10} stroke={C.dim} strokeWidth={3} />
        {[0, 45, 90, 135, 180].map(d => <g key={d}><line x1={plx(d)} y1={PL.y + PL.h} x2={plx(d)} y2={PL.y + PL.h + 8} stroke={C.dim} strokeWidth={2} /><text x={plx(d)} y={PL.y + PL.h + 36} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{d}°</text></g>)}
        {[0, 1, 2].map(t => <g key={t}><line x1={PL.x - 8} y1={ply(t)} x2={PL.x} y2={ply(t)} stroke={C.dim} strokeWidth={2} /><text x={PL.x - 16} y={ply(t) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>{t}</text></g>)}
        <path d={curve} fill="none" stroke={C.teal} strokeWidth={5} />
        {!S.on('s1') ? <circle cx={plx(th)} cy={ply(v)} r={9} fill={C.text} /> : null}
        {S.on('s1') ? <circle cx={plx(A1D)} cy={ply(L1)} r={13} fill={C.gold} opacity={S.lin('s1', 10, 20)} /> : null}
        {S.on('13.04s') ? <circle cx={plx(A2D)} cy={ply(L2)} r={13} fill={C.red} opacity={S.lin('13.04s', 10, 18)} /> : null}
        {S.on('14.48s') ? <g opacity={S.lin('14.48s', 10)}>
          <line x1={plx(A1D)} y1={ply(L1) + 16} x2={plx(A1D)} y2={PL.y + PL.h + 54} stroke={rgba(C.gold, 0.5)} strokeWidth={2} strokeDasharray="5 6" />
          <line x1={plx(A2D)} y1={ply(L2) + 16} x2={plx(A2D)} y2={PL.y + PL.h + 54} stroke={rgba(C.red, 0.5)} strokeWidth={2} strokeDasharray="5 6" />
          <path d={`M${plx(A1D)},${PL.y + PL.h + 50} v14 H${plx(A2D)} v-14`} fill="none" stroke={C.teal} strokeWidth={3} />
        </g> : null}
        {same > 0 ? <g opacity={same}>
          <Arr x1={1140} y1={990} x2={1140 + Math.cos(A1) * 100} y2={990 - Math.sin(A1) * 100} c={C.gold} w={5} />
          <Arr x1={1140} y1={990} x2={1140 - Math.sin(A1) * 100} y2={990 - Math.cos(A1) * 100} c={C.red} w={5} />
        </g> : null}
      </Svg>
      <Txt x={PL.x + 14} y={PL.y - 46} s={28} c={C.dim}>Var(z)</Txt>
      <Txt x={PL.x + PL.w} y={PL.y + PL.h + 50} anchor="r" width={400} s={26} c={C.dim}>angle of <b>w</b></Txt>
      <Lbl at="9.2s" x={plx(A1D) + 22} y={236} s={30} w={700} c={C.gold}>31°, variance 2.16</Lbl>
      <Lbl at="10.96s" x={plx(A1D) + 22} y={276} s={28} w={600} c={C.text}>first principal component</Lbl>
      <Lbl at="13.04s" d={18} x={plx(A2D) + 26} y={ply(L2) + 2} s={26} w={700} c={C.red}>121°, variance 0.23</Lbl>
      <Lbl at="14.48s" x={(plx(A1D) + plx(A2D)) / 2} y={PL.y + PL.h + 68} anchor="c" width={200} s={30} w={800} c={C.teal}>90°</Lbl>
      <Lbl at="20.76s" x={1040} y={940} s={44} w={800} c={C.violet}>Σ</Lbl>
      <Lbl at="20.76s" x={1290} y={946} s={32} w={700} c={C.text}>both from one matrix</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S3-3 The answer is an eigenvector
const CC = {x: 470, y: 600, R: 115};
const FX = 1040;
const mul = (u: [number, number]): [number, number] => [SIG[0][0] * u[0] + SIG[0][1] * u[1], SIG[1][0] * u[0] + SIG[1][1] * u[1]];
const SIGS = [[SIG[0][0].toFixed(2), SIG[0][1].toFixed(2)], [SIG[1][0].toFixed(2), SIG[1][1].toFixed(2)]];
/** Animation S3-3: the formula column builds; w on the unit circle, stretched to show the variance grows without limit;
    twelve unit arrows and their images under Σ; only the two eigenvectors keep their line. */
export const F13: React.FC = () => {
  const S = useS();
  const circ = S.lin('s1', 12);
  const stretch = S.ease('15.84s', 14) * (1 - S.ease('15.84s', 14, 44));
  const wl = 1 + stretch;
  const ringO = S.lin('25.36s', 14);
  const pick = S.lin('29.76s', 14);
  const wO = 1 - S.lin('s2', 12);
  const angs = Array.from({length: 12}, (_, k) => A1 + k * Math.PI / 6);
  const at = (u: [number, number], L: number) => [CC.x + u[0] * L, CC.y - u[1] * L];
  return (
    <>
      <H color={C.violet}>The answer is an eigenvector</H>
      <Svg>
        {circ > 0 ? <g opacity={circ}>
          <circle cx={CC.x} cy={CC.y} r={CC.R} fill="none" stroke={rgba(C.slate, 0.7)} strokeWidth={2.5} />
          <line x1={CC.x - 300} y1={CC.y} x2={CC.x + 300} y2={CC.y} stroke={rgba(C.slate, 0.25)} strokeWidth={1.5} />
          <line x1={CC.x} y1={CC.y - 280} x2={CC.x} y2={CC.y + 280} stroke={rgba(C.slate, 0.25)} strokeWidth={1.5} />
          {wO > 0 ? <Arr x1={CC.x} y1={CC.y} x2={at(U1, CC.R * wl)[0]} y2={at(U1, CC.R * wl)[1]} c={C.blue} w={6} o={wO} /> : null}
        </g> : null}
        {ringO > 0 ? angs.map((a, k) => {
          const u: [number, number] = [Math.cos(a), Math.sin(a)], im = mul(u);
          const eig = k === 0 ? C.gold : k === 3 ? C.red : null;
          const o = eig ? 1 : 1 - 0.85 * pick;
          const [ux, uy] = at(u, CC.R), [ix, iy] = [CC.x + im[0] * CC.R, CC.y - im[1] * CC.R];
          return <g key={k} opacity={ringO * o}>
            <Arr x1={CC.x} y1={CC.y} x2={ux} y2={uy} c={eig && pick > 0 ? eig : C.blue} w={3.5} head={13} />
            <Arr x1={CC.x} y1={CC.y} x2={ix} y2={iy} c={eig && pick > 0 ? eig : C.violet} w={2.5} head={11} dash o={eig && pick > 0 ? 0.9 : 0.6} />
          </g>;
        }) : null}
      </Svg>
      {/* formula column */}
      <Lbl at="6.56s" x={FX} y={250}><Fm t="Var(z) = [w]ᵀΣ[w]" s={40} /></Lbl>
      <Lbl at="3.84s" x={FX} y={320} s={40} mono c={C.violet}>Σ = <Mat v={SIGS} /></Lbl>
      <Lbl at="18.8s" x={FX} y={470}><Fm t="maximise [w]ᵀΣ[w] − α([w]ᵀ[w] − 1)" s={34} /></Lbl>
      <Lbl at="18.8s" d={8} x={FX} y={520} s={26} w={600} c={C.dim}><span style={{fontFamily: MONO, color: C.gold}}>α</span>: Lagrange multiplier</Lbl>
      <Lbl at="21.36s" x={FX} y={590}><Fm t="2Σ[w] − 2α[w] = 0  ⇒  Σ[w] = α[w]" s={34} /></Lbl>
      <Lbl at="29.76s" x={FX} y={644} s={28} w={600} c={C.dim}><b style={{color: C.text}}>w</b> is an eigenvector of Σ</Lbl>
      <Lbl at="33.44s" x={FX} y={720}><Fm t="[w]ᵀΣ[w] = α [w]ᵀ[w] = α" s={34} c={C.gold} /></Lbl>
      {/* circle labels */}
      <Lbl at="12.24s" out="s2" x={CC.x - CC.R - 10} y={CC.y + CC.R - 4} anchor="r" width={300} s={28} c={C.dim}>‖<b>w</b>‖ = 1</Lbl>
      <Lbl at="15.84s" out="s2" x={CC.x} y={850} anchor="c" width={700} s={34} mono c={C.text}>{fmW(stretch)}</Lbl>
      <Lbl at="15.84s" out="s2" x={CC.x} y={904} anchor="c" width={800} s={28} c={C.dim}>stretch w, and the variance grows without limit</Lbl>
      <Lbl at="29.76s" out="s3" x={CC.x} y={890} anchor="c" width={700} s={30} w={700} c={C.text}>Σ only stretches these</Lbl>
      <Lbl at="36.16s" x={CC.x + Math.cos(A1) * L1 * CC.R + 12} y={CC.y - Math.sin(A1) * L1 * CC.R - 44} s={26} w={700} c={C.gold}>α = 2.16 = the variance</Lbl>
      <Lbl at="36.16s" x={CC.x - 112} y={CC.y - 10} s={26} mono w={700} c={C.red}>0.23</Lbl>
      <Lbl at="42.56s" x={CC.x + Math.cos(A1) * L1 * CC.R + 12} y={CC.y - Math.sin(A1) * L1 * CC.R - 8} s={26} w={600} c={C.text}>largest eigenvalue</Lbl>
      <Note at="44.8s" x={FX} y={820} w={620} c={C.gold} s={36}>first principal component</Note>
    </>
  );
};
const fmW = (st: number) => <>wᵀΣw = <span style={{color: st > 0.5 ? C.red : C.gold}}>{st > 0.5 ? (4 * quad(U1)).toFixed(2) : quad(U1).toFixed(2)}</span></>;

// ---------------------------------------------------------------- S3-4 The second component
const P14: Plane = {cx: 470, cy: 560, s: 105};
const MC = {x: 1400, y: 470, t: 150, g: 8};
/** Animation S3-4: a dashed second direction turns and locks at 90° to w₁; the constraint lines; the covariance tiles
    turned on their corner and mirrored across the diagonal onto themselves (mirror): Σ = Σᵀ; uncorrelated
    coordinates; a singular cloud whose zero-eigenvalue direction has no spread. */
export const F14: React.FC = () => {
  const S = useS();
  const mx = px(P14, TM[0]), my = py(P14, TM[1]);
  const turn = S.lin('0.32s', S.at('5.76s') - S.at('0.32s'));
  const a2 = lerp(A1D + 200, A2D + 360, smooth(turn)) / DEG;
  const arrO = (1 - S.lin('s2', 12)) + S.lin('32.76s', 14);
  const redraw = S.on('s2') ? S.ease('32.76s', 18) : 1;
  const L = 1.5 * P14.s;
  const fO = 1 - S.lin('s2', 14);
  // mirror window
  const t0 = S.at('30.48s'), f = S.f;
  const rot = 45 * (S.ease('30.48s', 12) - S.ease('32.76s', 14));
  const mpos = lerp(1, 0.5, smooth((f - t0 - 12) / 26));
  const mOn = f >= t0 + 12 && f < t0 + 62;
  const tilesO = S.lin('s2', 14);
  const bFilled = f >= t0 + 62 || f < t0;
  const vals = [SIG[0][0], SIG[0][1], SIG[1][0], SIG[1][1]];
  const tile = (k: number) => {
    const r = Math.floor(k / 2), c = k % 2;
    return [(c - 0.5) * (MC.t + MC.g), (r - 0.5) * (MC.t + MC.g)];
  };
  const rp = (x: number, y: number) => { const a = rot / DEG; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; };
  const zs = TOY.map(p => [proj(p, U1), proj(p, U2)]);
  const sing = Array.from({length: 24}, (_, i) => { const t = ((i * 0.618) % 1) * 2 - 1; return t * 1.0; });
  const close = S.ease('41.44s', 20);
  return (
    <>
      <H color={C.red}>The second component</H>
      <Svg>
        <g>
          <Grid P={P14} x0={-3.2} x1={3.2} y0={-2.2} y1={2.2} labels={['x₁', 'x₂']} />
          <Dots P={P14} r={6} o={0.85} />
          {arrO > 0 ? <g opacity={Math.min(1, arrO)}>
            <Arr x1={mx} y1={my} x2={mx + U1[0] * L * redraw} y2={my - U1[1] * L * redraw} c={C.gold} w={6} />
            {S.on('0.32s') ? <Arr x1={mx} y1={my} x2={mx + Math.cos(a2) * L * 0.8 * redraw} y2={my - Math.sin(a2) * L * 0.8 * redraw} c={C.red} w={5} dash={!S.on('5.76s')} /> : null}
            {S.on('5.76s') && redraw > 0.8 ? <path d={`M${mx + U1[0] * 22},${my - U1[1] * 22} L${mx + U1[0] * 22 + U2[0] * 22},${my - U1[1] * 22 - U2[1] * 22} L${mx + U2[0] * 22},${my - U2[1] * 22}`} fill="none" stroke={C.text} strokeWidth={2.5} /> : null}
          </g> : null}
        </g>
        {/* insets */}
        {S.on('35.04s') ? <g opacity={S.lin('35.04s', 12)}>
          <rect x={1000} y={790} width={360} height={200} rx={14} fill={rgba(C.slate, 0.06)} stroke={C.line} strokeWidth={2} />
          <line x1={1020} y1={890} x2={1340} y2={890} stroke={C.gold} strokeWidth={2} />
          <line x1={1180} y1={800} x2={1180} y2={980} stroke={C.red} strokeWidth={2} />
          {zs.map(([a, b], i) => <circle key={i} cx={1180 + a * 42} cy={890 - b * 42} r={4.5} fill={C.blue} />)}
        </g> : null}
        {S.on('37.28s') ? <g opacity={S.lin('37.28s', 12)}>
          <rect x={1420} y={790} width={360} height={200} rx={14} fill={rgba(C.slate, 0.06)} stroke={C.line} strokeWidth={2} />
          {(() => {
            const cx = 1600, cy = 890, a = 20 / DEG, ux = Math.cos(a), uy = -Math.sin(a), nx = -uy, ny = ux;
            const ax = S.lin('39.28s', 12);
            return <g>
              <line x1={cx - ux * 150} y1={cy - uy * 150} x2={cx + ux * 150} y2={cy + uy * 150} stroke={rgba(C.gold, 0.6)} strokeWidth={2} />
              {ax > 0 ? <line x1={cx - nx * 90} y1={cy - ny * 90} x2={cx + nx * 90} y2={cy + ny * 90} stroke={C.red} strokeWidth={2.5} opacity={ax} /> : null}
              {sing.map((t, i) => <circle key={i} cx={cx + ux * t * 140 * (1 - close)} cy={cy + uy * t * 140 * (1 - close)} r={5} fill={C.blue} opacity={close > 0 ? 0.6 : 1} />)}
            </g>;
          })()}
        </g> : null}
      </Svg>
      {/* formula column */}
      <div style={{opacity: fO}}>
        <Lbl at="s1" x={1000} y={250}><Fm t="maximise [w]₂ᵀΣ[w]₂" s={36} /></Lbl>
        <Lbl at="s1" d={8} x={1000} y={310}><Fm t="with [w]₂ᵀ[w]₂ = 1 and [w]₂ᵀ[w]₁ = 0" s={32} c={C.dim} /></Lbl>
        <Lbl at="s1" d={16} x={1000} y={380}><Fm t="− α([w]₂ᵀ[w]₂ − 1)" s={36} /><span style={{opacity: 1 - S.lin('16.48s', 14)}}>{S.on('14.64s') ? <Fm t=" − β [w]₂ᵀ[w]₁" s={36} c={C.red} /> : null}</span></Lbl>
        <Lbl at="16.48s" x={1000} y={444} s={32} mono w={700} c={C.red}>β = 0</Lbl>
        <Lbl at="19.2s" x={1000} y={520}><Fm t="Σ[w]₂ = α[w]₂" s={40} c={C.gold} /></Lbl>
        <Lbl at="24.72s" x={1000} y={600} s={32} w={700} c={C.text}>second largest eigenvalue: <span style={{fontFamily: MONO, color: C.red}}>0.23</span></Lbl>
      </div>
      <Lbl at="8.8s" out="s2" x={P14.cx} y={850} anchor="c" width={800} s={30} w={600} c={C.text}>the new numbers don’t repeat each other</Lbl>
      <Lbl at="0.32s" out="s2" x={mx + U1[0] * L + 10} y={my - U1[1] * L - 40} s={30} mono w={700} c={C.gold}>w₁</Lbl>
      <Lbl at="5.76s" out="s2" x={mx + U2[0] * L * 0.8 - 60} y={my - U2[1] * L * 0.8 - 40} s={30} mono w={700} c={C.red}>w₂</Lbl>
      {/* the tile matrix (tiles only go through the mirror; the numbers sit above it) */}
      {tilesO > 0 ? <>
        <Fx x={MC.x - 300} y={MC.y - 300} w={600} h={600} effects={mOn ? [mirror({direction: 'horizontal', position: Math.max(0.5, Math.min(1, mpos)), invert: false})] : []} style={{opacity: tilesO}}>
          <div style={{position: 'absolute', left: 300, top: 300, transform: `rotate(${rot}deg)`}}>
            {vals.map((v, k) => {
              const [x, y] = tile(k);
              const isB = k === 1;
              const fill = rgba(C.violet, 0.15 + 0.55 * (v / SIG[0][0]));
              return <div key={k} style={{position: 'absolute', left: x - MC.t / 2, top: y - MC.t / 2, width: MC.t, height: MC.t, boxSizing: 'border-box', borderRadius: 10,
                background: isB && !bFilled ? 'transparent' : fill, border: isB && !bFilled ? `3px dashed ${C.violet}` : `2px solid ${C.violet}`}} />;
            })}
          </div>
        </Fx>
        {vals.map((v, k) => {
          const [x, y] = tile(k), [rx, ry] = rp(x, y);
          return <Txt key={k} x={MC.x + rx} y={MC.y + ry - 22} anchor="c" width={140} s={36} mono w={700} c={C.text} o={tilesO}>{v.toFixed(2)}</Txt>;
        })}
        {mOn ? <div style={{position: 'absolute', left: MC.x - 300 + 600 * mpos - 2, top: MC.y - 250, width: 4, height: 500, background: rgba(C.text, 0.8), borderRadius: 2}} /> : null}
      </> : null}
      <Lbl at="s2" x={MC.x - 300} y={MC.y - 190} anchor="r" width={200} s={44} w={800} c={C.violet}>Σ =</Lbl>
      <Lbl at="30.48s" d={36} x={MC.x} y={MC.y + 200} anchor="c" width={500} s={40} mono w={700} c={C.violet}>Σ = Σᵀ</Lbl>
      <Lbl at="35.04s" x={1020} y={798} s={24} w={600} c={C.dim}>(z₁, z₂): no tilt</Lbl>
      <Illus x={1600} y={800} at="37.28s" />
      <Lbl at="37.28s" x={1440} y={798} s={24} w={600} c={C.dim}>singular</Lbl>
      <Lbl at="39.28s" x={1436} y={950} s={24} w={700} c={C.red}>eigenvalue 0</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S3-5 Centre, then rotate
const FR = {x: 150, y: 270, w: 820, h: 600};
const FCX = FR.x + FR.w / 2, FCY = FR.y + FR.h / 2;
const SC = 125;
/** Animation S3-5: the cloud in a photo frame; the mean marked and moved to the centre cross; a level grid turns onto
    the eigenvectors and the picture turns back by 31° (z₁ level); W's columns; the variances; letterbox bars crop to a
    panorama round z₁, and the dropped offsets flash rose. */
export const F15: React.FC = () => {
  const S = useS();
  const cen = S.ease('6.96s', 24);
  const gridO = S.lin('8.96s', 12);
  const gridT = S.ease('10.88s', 22);
  const rr = S.ease('10.88s', 34, 30);
  const keep = S.ease('35.2s', 26);
  const lostO = S.lin('39.48s', 8) * (1 - S.lin('39.48s', 10, 50));
  const ra = -A1 * rr; // math rotation applied to the picture
  const tr = (x: number, y: number): [number, number] => {
    const a = x - cen * TM[0], b = y - cen * TM[1];
    return [a * Math.cos(ra) - b * Math.sin(ra), a * Math.sin(ra) + b * Math.cos(ra)];
  };
  const sx = (x: number) => FCX + x * SC, sy = (y: number) => FCY - y * SC;
  const pts = TOY.map(p => { const [a, b] = tr(p[0], p[1]); return [a, b * (1 - keep)]; });
  const z2 = TOY.map(p => proj(p, U2));
  const gA = (A1 * gridT + ra) * DEG; // grid angle (math degrees)
  const axA = A1 + ra;
  const lb = keep * (FR.h / 2 - 44);
  return (
    <>
      <H color={C.gold}>Centre, then rotate</H>
      <Svg>
        <defs><clipPath id="frame15"><rect x={FR.x} y={FR.y} width={FR.w} height={FR.h} rx={6} /></clipPath></defs>
        <rect x={FR.x - 14} y={FR.y - 14} width={FR.w + 28} height={FR.h + 28} rx={10} fill={PAPER} opacity={0.9} />
        <rect x={FR.x} y={FR.y} width={FR.w} height={FR.h} fill="#15171c" />
        <g clipPath="url(#frame15)">
          {/* original axes, turning with the picture */}
          <g transform={`rotate(${-ra * DEG} ${FCX} ${FCY})`} opacity={1 - 0.7 * gridT}>
            <line x1={FR.x - 200} y1={FCY + cen * TM[1] * SC} x2={FR.x + FR.w + 200} y2={FCY + cen * TM[1] * SC} stroke={rgba(C.slate, 0.5)} strokeWidth={2} />
            <line x1={FCX - cen * TM[0] * SC} y1={FR.y - 200} x2={FCX - cen * TM[0] * SC} y2={FR.y + FR.h + 200} stroke={rgba(C.slate, 0.5)} strokeWidth={2} />
          </g>
          {/* ghost of the cloud before centring */}
          {S.on('6.96s') ? TOY.map((p, i) => { const a = p[0], b = p[1]; const [x, y] = [a * Math.cos(ra) - b * Math.sin(ra), a * Math.sin(ra) + b * Math.cos(ra)]; return <circle key={'g' + i} cx={sx(x)} cy={sy(y)} r={6} fill="none" stroke={rgba(C.blue, 0.35)} strokeWidth={1.5} opacity={1 - S.lin('8.96s', 14)} />; }) : null}
          {/* the level grid */}
          {gridO > 0 ? <g transform={`rotate(${-gA} ${FCX} ${FCY})`} opacity={gridO * (1 - 0.6 * keep)}>
            {Array.from({length: 21}, (_, k) => (k - 10) * 60).map(d => <g key={d}>
              <line x1={FCX - 700} y1={FCY + d} x2={FCX + 700} y2={FCY + d} stroke={rgba(C.text, 0.12)} strokeWidth={1.5} />
              <line x1={FCX + d} y1={FCY - 700} x2={FCX + d} y2={FCY + 700} stroke={rgba(C.text, 0.12)} strokeWidth={1.5} />
            </g>)}
          </g> : null}
          {gridT > 0 ? <g opacity={gridT}>
            <line x1={FCX - Math.cos(axA) * 600} y1={FCY + Math.sin(axA) * 600} x2={FCX + Math.cos(axA) * 600} y2={FCY - Math.sin(axA) * 600} stroke={C.gold} strokeWidth={3.5} />
            <line x1={FCX + Math.sin(axA) * 600} y1={FCY + Math.cos(axA) * 600} x2={FCX - Math.sin(axA) * 600} y2={FCY - Math.cos(axA) * 600} stroke={C.red} strokeWidth={3} opacity={1 - keep} />
          </g> : null}
          {pts.map((p, i) => <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r={7} fill={C.blue} stroke={C.bg} strokeWidth={1.5} />)}
          {/* the mean */}
          {S.on('4.56s') ? (() => { const [x, y] = tr(TM[0], TM[1]); return <g opacity={S.lin('4.56s', 10) * (1 - S.lin('8.96s', 12))}>
            <path d={`M${sx(x) - 12},${sy(y) - 12} L${sx(x) + 12},${sy(y) + 12} M${sx(x) + 12},${sy(y) - 12} L${sx(x) - 12},${sy(y) + 12}`} stroke={C.gold} strokeWidth={5} />
          </g>; })() : null}
          {/* letterbox */}
          {keep > 0 ? <>
            <rect x={FR.x} y={FR.y} width={FR.w} height={lb} fill="#000" />
            <rect x={FR.x} y={FR.y + FR.h - lb} width={FR.w} height={lb} fill="#000" />
          </> : null}
          {/* brackets of spread */}
          {S.on('26.48s') && !S.on('s3') ? <path d={`M${sx(-Math.sqrt(L1))},${FCY + 170} v-14 H${sx(Math.sqrt(L1))} v14`} fill="none" stroke={C.teal} strokeWidth={3} opacity={S.lin('26.48s', 10) * (1 - S.lin('s3', 10))} /> : null}
          {S.on('27.88s') && !S.on('s3') ? <path d={`M${FCX + 330},${sy(Math.sqrt(L2))} h-14 V${sy(-Math.sqrt(L2))} h14`} fill="none" stroke={C.teal} strokeWidth={3} opacity={S.lin('27.88s', 10) * (1 - S.lin('s3', 10))} /> : null}
        </g>
        {/* lost offsets */}
        {lostO > 0 ? TOY.map((p, i) => <line key={i} x1={sx(proj(p, U1))} y1={FCY} x2={sx(proj(p, U1))} y2={FCY - z2[i] * SC} stroke={C.red} strokeWidth={2.5} opacity={lostO} />) : null}
        {/* centre cross */}
        <path d={`M${FCX - 16},${FCY} h32 M${FCX},${FCY - 16} v32`} stroke={rgba(C.text, 0.8)} strokeWidth={2} />
      </Svg>
      <Lbl at="4.56s" out="8.96s" x={1010} y={320} s={30} w={600} c={C.text}><span style={{color: C.gold}}>×</span> the sample mean <b>m</b></Lbl>
      <Lbl at="6.96s" out="8.96s" x={1010} y={370} s={30} w={600} c={C.dim}>centred on the origin</Lbl>
      <Lbl at="15.84s" x={1010} y={300}><Fm t="z = [W]ᵀ([x] − [m])" s={46} /></Lbl>
      <Lbl at="19.2s" x={1010} y={390} s={40} mono c={C.text}><b>W</b> = <Mat v={[[D.toyV[0][0].toFixed(2), D.toyV[0][1].toFixed(2)], [D.toyV[1][0].toFixed(2), D.toyV[1][1].toFixed(2)]]} colC={[C.gold, C.red]} s={36} /></Lbl>
      <Lbl at="19.2s" d={8} x={1010} y={510} s={28} w={600} c={C.dim}>columns: the leading eigenvectors</Lbl>
      <Lbl at="10.88s" d={10} x={FR.x + FR.w - 80} y={FR.y + 20} s={32} mono w={700} c={C.gold}>z₁</Lbl>
      <Lbl at="26.48s" out="s3" x={FCX} y={FCY + 180} anchor="c" width={400} s={28} w={700} c={C.teal}>variance 2.16</Lbl>
      <Lbl at="27.88s" out="s3" x={FCX + 340} y={FCY - 20} s={28} mono w={700} c={C.teal}>0.23</Lbl>
      <Lbl at="30.72s" x={1010} y={580} s={32} w={700} c={C.text}>new coordinates: <span style={{color: C.teal}}>covariance 0</span></Lbl>
      <Lbl at="35.2s" x={1010} y={660} s={38} w={800} c={C.gold}>keep z₁</Lbl>
      <Lbl at="39.48s" x={1010} y={720} s={30} w={700} c={C.red}>lost: the spread along z₂, 0.23</Lbl>
      <Illus x={FR.x} y={FR.y + FR.h + 24} t="one simulation" />
    </>
  );
};
