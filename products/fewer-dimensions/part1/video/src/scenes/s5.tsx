// Scenes for section 5: Cautions and reconstruction
import React from 'react';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {D, DIGX, Digit, TM, Plane, px, py, Lbl, Txt, Hat, INPUTS, lerp, clamp01, smooth, PAPER} from '../motifs';

const assert = (c: boolean, m: string) => { if (!c) throw new Error('s5 check failed: ' + m); };
const RAWV: number[] = D.irisVar;
const RAWE: number[] = D.irisRawEig;
const FIRST = RAWE[0] / RAWE.reduce((a, b) => a + b, 0);
assert(Math.round(FIRST * 100) === 92, 'raw first component carries 92 %');
assert(RAWV.map(v => v.toFixed(2)).join() === '0.69,0.19,3.12,0.58', 'raw variances');
const STD = D.irisEig[0] / 4;
assert(Math.round(STD * 100) === 73, 'standardised first component 73 %');
const OA: number[] = D.outAng;
assert(Math.round(OA[0]) === 31 && Math.round(OA[1]) === 41, 'outlier turns the axis 31° to 41°');

// ---------------------------------------------------------------- S5-1 Units and outliers
const PX0 = 130, PS = 150, PG = 40, PY0 = 330;
const pX = (i: number) => PX0 + i * (PS + PG);
const expo = (v: number) => Math.round(20 + 235 * Math.pow(v / 3.116, 0.8));
const P21: Plane = {cx: 1440, cy: 660, s: 95};
const Q: number[][] = D.toyQ;
const LOAD = ['0.36', '−0.08', '0.86', '0.36'];
/** Animation S5-1: four raw inputs as exposure patches, bright as their variances; the first component, 92 %, mostly
    petal length; standardising lifts the shadows and pulls the highlights (shadows-highlights) until all four sit at
    one mid-grey; then an outlier drags the cloud's axis 10° and lets go when removed. */
export const F21: React.FC = () => {
  const S = useS();
  const t0 = S.at('18.8s'), D_ = 75, f = S.f;
  const sh = smooth((f - t0) / D_);
  const inFx = f >= t0 && f < t0 + D_;
  const done = f >= t0 + D_;
  const barW = 560 * (S.on('28.64s') ? lerp(FIRST, STD, S.ease('28.64s', 18)) : FIRST) * S.ease('12.72s', 18);
  const swing = S.ease('38.08s', 24) * (1 - S.ease('42.28s', 24));
  const ang = lerp(OA[0], OA[1], swing) / 180 * Math.PI;
  const outO = S.lin('34.32s', 10) * (1 - S.lin('42.28s', 14));
  const outY = lerp(5.6, 4.2, S.ease('34.32s', 16));
  const mx = px(P21, TM[0]), my = py(P21, TM[1]);
  const L = 3.2 * P21.s;
  const patches = (mode: 'raw' | 'even') => [0, 1, 2, 3].map(i => {
    const g = mode === 'raw' ? expo(RAWV[i]) : 128;
    return <div key={i} style={{position: 'absolute', left: pX(i) - (PX0 - 20), top: 20, width: PS, height: PS, borderRadius: 8, background: `rgb(${g},${g},${g})`, boxShadow: '0 0 0 2px #2a2e37'}} />;
  });
  return (
    <>
      <H color={C.red}>Units and outliers</H>
      {/* the exposure row */}
      {S.on('5.2s') ? <>
        {INPUTS.map((n, i) => <Lbl key={n} at="5.2s" d={i * 3} x={pX(i) + PS / 2} y={PY0 - 44} anchor="c" width={190} s={24} w={600} c={C.dim}>{n}</Lbl>)}
        {/* plain, evened patches underneath */}
        {sh > 0 ? <div style={{position: 'absolute', left: PX0 - 20, top: PY0 - 20, width: 800, height: 190, opacity: sh}}>{patches('even')}</div> : null}
        {!done ? <Fx x={PX0 - 20} y={PY0 - 20} w={800} h={190} style={{opacity: (1 - sh) * S.lin('5.2s', 12)}}
          effects={inFx ? [shadowsHighlights({shadows: Math.max(-1, Math.min(1, sh)), highlights: Math.max(-1, Math.min(1, -sh))})] : []}>
          {patches('raw')}
        </Fx> : null}
      </> : null}
      {[0, 1, 2, 3].map(i => <Lbl key={'v' + i} at="6.56s" out={S.at('18.8s') + D_ - 10} x={pX(i) + PS / 2} y={PY0 + PS + 14} anchor="c" width={190} s={30} mono w={700} c={C.text}>{RAWV[i].toFixed(2)}</Lbl>)}
      {[0, 1, 2, 3].map(i => <Lbl key={'o' + i} at={S.at('18.8s') + D_ - 10} x={pX(i) + PS / 2} y={PY0 + PS + 14} anchor="c" width={190} s={30} mono w={700} c={C.text}>1</Lbl>)}
      <Lbl at="6.56s" out={S.at('18.8s') + D_ - 10} x={pX(3) + PS + 16} y={PY0 + PS + 18} s={24} w={600} c={C.dim}>cm²</Lbl>
      <Lbl at="8.2s" out="s1" x={pX(2) + PS / 2} y={PY0 + PS + 58} anchor="c" width={190} s={24} w={700} c={C.gold}>blown out</Lbl>
      <Lbl at="8.2s" out="s1" x={pX(1) + PS / 2} y={PY0 + PS + 58} anchor="c" width={190} s={24} w={700} c={C.dim}>almost black</Lbl>
      <Lbl at={S.at('18.8s') + D_ - 10} x={PX0} y={PY0 + PS + 58} s={28} w={700} c={C.text}>standardised: <span style={{color: C.teal}}>every input exposed alike</span></Lbl>
      <Svg>
        {S.on('12.72s') ? <rect x={PX0} y={620} width={barW} height={44} rx={8} fill={C.gold} /> : null}
        {S.on('34.32s') || S.on('s2') ? <g opacity={S.lin('s2', 14)}>
          <rect x={px(P21, -3.1)} y={py(P21, 4.8)} width={6.2 * P21.s} height={7.5 * P21.s} fill="none" stroke={rgba(C.slate, 0.2)} strokeWidth={1.5} />
          {Q.map((p, i) => <circle key={i} cx={px(P21, p[0])} cy={py(P21, p[1])} r={6.5} fill={C.blue} stroke={C.bg} strokeWidth={1.5} />)}
          {/* the principal axis */}
          <line x1={mx - Math.cos(ang) * L} y1={my + Math.sin(ang) * L} x2={mx + Math.cos(ang) * L} y2={my - Math.sin(ang) * L}
            stroke={swing > 0.05 ? C.red : C.gold} strokeWidth={4} strokeDasharray={swing > 0.05 ? '12 9' : undefined} />
          {swing > 0.05 ? <>
            <line x1={mx} y1={my} x2={mx + Math.cos(OA[0] / 180 * Math.PI) * L} y2={my - Math.sin(OA[0] / 180 * Math.PI) * L} stroke={rgba(C.gold, 0.45)} strokeWidth={3} />
            <path d={`M${mx + Math.cos(OA[0] / 180 * Math.PI) * 220},${my - Math.sin(OA[0] / 180 * Math.PI) * 220} A220,220 0 0 0 ${mx + Math.cos(ang) * 220},${my - Math.sin(ang) * 220}`} fill="none" stroke={C.teal} strokeWidth={3.5} opacity={swing} />
          </> : null}
          {outO > 0 ? <circle cx={px(P21, 1.2)} cy={py(P21, outY)} r={10} fill={C.red} stroke={C.bg} strokeWidth={2} opacity={outO} /> : null}
          {S.on('45.6s') ? <circle cx={mx} cy={my} r={3 * P21.s} fill="none" stroke={rgba(C.text, 0.35)} strokeWidth={2} strokeDasharray="6 8" opacity={S.lin('45.6s', 12)} /> : null}
        </g> : null}
      </Svg>
      <Lbl at="12.72s" x={PX0 + 20} y={626} s={28} w={800} c={'#16181d'}>first component: {Math.round((S.on('28.64s') && S.ease('28.64s', 18) > 0.5 ? STD : FIRST) * 100)} %</Lbl>
      {LOAD.map((l, i) => <Lbl key={l + i} at="14.36s" d={i * 2} out="s1" x={pX(i) + PS / 2} y={700} anchor="c" width={190} s={30} mono w={700} c={i === 2 ? C.gold : C.dim}>{l}</Lbl>)}
      <Lbl at="14.36s" d={10} out="s1" x={PX0} y={752} s={30} w={700} c={C.gold}>mostly petal length</Lbl>
      <Lbl at="24.72s" x={PX0} y={720} s={30} w={600} c={C.dim}>or use the correlation matrix</Lbl>
      <Illus x={px(P21, -3.1)} y={py(P21, -2.7) + 6} t="one simulation" at="s2" />
      <Lbl at="34.32s" out="42.28s" x={px(P21, 1.2) + 20} y={py(P21, 4.2) - 20} s={26} w={700} c={C.red}>outlier</Lbl>
      <Lbl at="38.08s" out="42.28s" x={mx + 236} y={my - 150} s={30} mono w={800} c={C.teal}>10°</Lbl>
      <Lbl at="38.08s" out="42.28s" x={px(P21, -3.1)} y={py(P21, 4.8) + 8} s={26} w={600} c={C.text}>axis: 31° → <span style={{color: C.red}}>41°</span></Lbl>
      <Lbl at="45.6s" x={mx + 150} y={my + 3 * P21.s - 40} anchor="l" width={undefined as any} s={26} w={600} c={C.dim}>far from the centre</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S5-2 Going back: reconstruction
const KS = ['1', '2', '5', '10', '21', '64'];
const KK = ['14.24s', '14.88s', '15.48s', '15.96s', '16.48s', '18.96s'];
const SL = (j: number) => 236 + j * 212; // slot left (j = 0 original, 1..6 prints)
const CELL = 22;
const PAP = {x: 200, y: 430, w: 1520, h: 380};
/** Animation S5-2: x̂ = Wz + m; a darkroom test strip under an enlarger: a masking card steps right, uncovering the three
    rebuilt from 1, 2, 5, 10, 21 and 64 components beside the original; squared errors as rose bars. */
export const F22: React.FC = () => {
  const S = useS();
  let cardX = PAP.x;
  if (S.on('11.44s')) cardX = lerp(PAP.x, SL(1) - 18, S.ease('11.44s', 10));
  KK.forEach((k, j) => { if (S.on(k)) cardX = lerp(SL(j + 1) - 18, j === 5 ? PAP.x + PAP.w : SL(j + 2) - 18, S.ease(k, 8)); });
  const errs: number[] = D.recErr;
  const errO = S.lin('32s', 12);
  const recs = [DIGX, ...KS.map(k => D.digRec[k] as number[])];
  return (
    <>
      <H color={C.blue}>Going back: reconstruction</H>
      <Lbl at="3.44s" x={100} y={230} s={46} mono w={500} c={C.text}>
        <span style={{fontFamily: FONT, fontWeight: 800}}><Hat /></span> = <span style={{color: S.on('4.32s') ? C.gold : C.text}}><b>W</b>z</span> <span style={{color: S.on('7.28s') ? C.teal : C.text}}>+ <b>m</b></span>
        <span style={{fontSize: 30, color: C.dim, marginLeft: 40}}><b>W</b>ᵀ<b>W</b> = <b>I</b></span>
      </Lbl>
      <Svg>
        {/* enlarger and its beam */}
        {S.on('11.44s') ? <g opacity={S.lin('11.44s', 10)}>
          <polygon points={`920,300 1000,300 ${PAP.x + PAP.w},${PAP.y} ${PAP.x},${PAP.y}`} fill={rgba('#ffe2b0', 0.07)} />
          <rect x={900} y={236} width={120} height={64} rx={10} fill="#2b2f38" stroke={C.slate} strokeWidth={2.5} />
          <rect x={930} y={300} width={60} height={12} fill={C.slate} />
        </g> : null}
        {S.on('11.44s') ? <g opacity={S.lin('11.44s', 10)}>
          <rect x={PAP.x} y={PAP.y} width={PAP.w} height={PAP.h} rx={6} fill="#cfc9bc" />
          {recs.map((r, j) => <Digit key={j} x={SL(j)} y={PAP.y + 26} cell={CELL} vals={r} />)}
          {errO > 0 ? errs.map((e, j) => <rect key={j} x={SL(j + 1)} y={PAP.y + 270} width={Math.max(3, (e / 780) * 176) * errO} height={18} rx={4} fill={C.red} />) : null}
          {S.on('39.24s') ? <rect x={SL(5) - 8} y={PAP.y + 260} width={192} height={84} rx={8} fill="none" stroke={C.gold} strokeWidth={3} opacity={S.lin('39.24s', 10)} /> : null}
          <rect x={cardX} y={PAP.y - 6} width={Math.max(0, PAP.x + PAP.w + 6 - cardX)} height={PAP.h + 12} fill="#050506" />
        </g> : null}
        {/* brackets above, the 'close' arc below */}
        {S.on('21.28s') ? <path d={`M${SL(1)},${PAP.y - 10} v-14 H${SL(2) + 176} v14`} fill="none" stroke={C.text} strokeWidth={3} opacity={S.lin('21.28s', 10)} /> : null}
        {S.on('23.24s') ? <path d={`M${SL(4)},${PAP.y - 10} v-14 H${SL(4) + 176} v14`} fill="none" stroke={C.green} strokeWidth={3} opacity={S.lin('23.24s', 10)} /> : null}
        {S.on('25.44s') ? <path d={`M${SL(0) + 88},${PAP.y + PAP.h + 4} Q${(SL(0) + SL(5)) / 2 + 88},${PAP.y + PAP.h + 60} ${SL(5) + 88},${PAP.y + PAP.h + 4}`} fill="none" stroke={C.teal} strokeWidth={3} opacity={S.lin('25.44s', 10)} /> : null}
      </Svg>
      {S.on('11.44s') ? [0, 1, 2, 3, 4, 5, 6].map(j => (
        <Txt key={j} x={SL(j) + 88} y={PAP.y + 210} anchor="c" width={200} s={28} mono w={700} c={'#1d2027'} o={cardX >= SL(j) + 176 ? 1 : 0}>{j === 0 ? 'original' : `k = ${KS[j - 1]}`}</Txt>
      )) : null}
      {errs.map((e, j) => <Lbl key={j} at="32s" x={SL(j + 1)} y={PAP.y + 296} s={26} mono w={700} c={'#7a1f1f'}>{e}</Lbl>)}
      <Lbl at="32s" x={SL(0)} y={PAP.y + 278} s={24} w={700} c={'#1d2027'}>squared error</Lbl>
      <Lbl at="21.28s" x={(SL(1) + SL(2) + 176) / 2} y={PAP.y - 66} anchor="c" width={300} s={30} w={700} c={C.text}>a blur</Lbl>
      <Lbl at="23.24s" x={SL(4) + 88} y={PAP.y - 66} anchor="c" width={300} s={30} w={700} c={C.green}>clearly a three</Lbl>
      <Lbl at="25.44s" x={(SL(0) + SL(5)) / 2 + 88} y={PAP.y + PAP.h + 44} anchor="c" width={200} s={28} w={700} c={C.teal}>close</Lbl>
      <Lbl at="36.84s" x={960} y={PAP.y + PAP.h + 92} anchor="c" width={1600} s={30} w={600} c={C.text}>total error = (N − 1) × (sum of the dropped eigenvalues)</Lbl>
      <Lbl at="39.24s" x={960} y={PAP.y + PAP.h + 140} anchor="c" width={1600} s={32} w={800} c={C.gold}>little variance dropped, little lost</Lbl>
    </>
  );
};
