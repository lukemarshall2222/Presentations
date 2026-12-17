// Scenes for section 4: How many to keep
import React from 'react';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {duotone} from '@remotion/effects/duotone';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {D, EIG, EIGC, DIGC, Digit, grey, Lbl, Txt, Note, Frac, fm, Ck, lerp, clamp01, smooth} from '../motifs';

const assert = (c: boolean, m: string) => { if (!c) throw new Error('s4 check failed: ' + m); };
const TOT = EIG.reduce((a, b) => a + b, 0);
const CUM = EIG.map((_, i) => EIG.slice(0, i + 1).reduce((a, b) => a + b, 0));
assert(Math.round(100 * CUM[0] / TOT) === 73 && Math.round(100 * CUM[1] / TOT) === 96, 'iris shares 73 % and 96 %');
const POV: number[] = D.digPov, FRAC: number[] = D.digEigFrac;
assert(POV[19] < 0.9 && POV[20] >= 0.9 && (POV[20] * 100).toFixed(1) === '90.3' && (POV[19] * 100).toFixed(1) === '89.4', 'digits: 21 components pass 90 %');
assert((POV[1] * 100).toFixed(1) === '28.5', 'digits: two components 28.5 %');

// ---------------------------------------------------------------- S4-1 Proportion of variance
const BF = {x: 560, base: 700, w: 110, pitch: 180, vs: 85};
const SF = {x: 260, y: 790, s: 300, th: 60};
/** Animation S4-1: the proportion formula; the eigenvalue bars rise as read; they tip over end to end into one strip of
    total variance under a focal-plane shutter, which opens across 73 % and then 96 %; an equal-eigenvalue strip opens 25 %. */
export const F16: React.FC = () => {
  const S = useS();
  const tip = S.ease('25.88s', 22);
  const cover = S.ease('25.88s', 12, 20);
  const open = S.ease('27.04s', 16) * (CUM[0] / TOT) + S.ease('29.84s', 16) * (EIG[1] / TOT);
  const cx = SF.x + (4 * SF.s) * (open > 0 ? open : 0);
  const keys = ['18.84s', '20.36s', '21.92s', '23.8s'];
  const open2 = S.ease('44.24s', 16) * 0.25;
  const Shutter: React.FC<{x0: number; x1: number; y: number; from: number; to: number}> = ({x0, x1, y, from, to}) => (
    <g>
      <rect x={from} y={y - SF.th / 2 - 4} width={Math.max(0, to - from)} height={SF.th + 8} fill="#0a0b0e" />
      {Array.from({length: 6}, (_, k) => <line key={k} x1={from} y1={y - SF.th / 2 + 4 + k * 11} x2={to} y2={y - SF.th / 2 + 4 + k * 11} stroke={rgba(C.slate, 0.18)} strokeWidth={1.5} />)}
      {to > from ? <line x1={from} y1={y - SF.th / 2 - 8} x2={from} y2={y + SF.th / 2 + 8} stroke={C.slate} strokeWidth={4} /> : null}
    </g>
  );
  return (
    <>
      <H color={C.gold}>Proportion of variance</H>
      <Lbl at="2.8s" x={960} y={236} anchor="c" width={900} s={30} c={C.text}>
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 22}}>
          <span style={{fontFamily: FONT, fontWeight: 600, fontSize: 32, color: C.dim}}>share kept =</span>
          <Frac s={42} nc={S.on('8.56s') ? C.gold : C.dim} dc={S.on('12.64s') ? C.teal : C.dim}
            n={<>{fm('λ₁ + … + λ_k')}</>} d={<>{fm('λ₁ + … + λ_d')}</>} />
        </span>
      </Lbl>
      <Svg>
        {EIG.map((v, i) => {
          if (!S.on(keys[i])) return null;
          const rise = S.ease(keys[i], 14);
          const vx = BF.x + i * BF.pitch, hx = SF.x + (CUM[i] - v) * SF.s;
          const gx = lerp(vx, hx, tip), gy = lerp(BF.base, SF.y, tip);
          const len = v * lerp(BF.vs, SF.s, tip) * rise, th = lerp(BF.w, SF.th, tip);
          const rot = lerp(-90, 0, tip);
          return <g key={i} transform={`translate(${gx},${gy}) rotate(${rot})`}>
            <rect x={0} y={lerp(0, -th / 2, tip)} width={len} height={th} fill={EIGC[i]} stroke={C.bg} strokeWidth={2} />
          </g>;
        })}
        {cover > 0 ? <Shutter x0={SF.x} x1={SF.x + 4 * SF.s} y={SF.y} from={Math.max(cx, SF.x)} to={SF.x + 4 * SF.s * cover} /> : null}
        {S.on('38.88s') ? <g opacity={S.lin('38.88s', 12)}>
          {[0, 1, 2, 3].map(k => <rect key={k} x={SF.x + k * SF.s} y={920 - SF.th / 2} width={SF.s} height={SF.th} fill={rgba(C.slate, 0.55)} stroke={C.bg} strokeWidth={2} />)}
          <Shutter x0={SF.x} x1={SF.x + 4 * SF.s} y={920} from={SF.x + 4 * SF.s * open2} to={SF.x + 4 * SF.s} />
        </g> : null}
      </Svg>
      {EIG.map((v, i) => <Lbl key={i} at={keys[i]} d={6} out="25.88s" x={BF.x + i * BF.pitch + BF.w / 2} y={BF.base - v * BF.vs - 50} anchor="c" width={160} s={32} mono w={700} c={C.text}>{v.toFixed(2)}</Lbl>)}
      {EIG.map((v, i) => <Lbl key={'l' + i} at={keys[i]} out="25.88s" x={BF.x + i * BF.pitch + BF.w / 2} y={BF.base + 12} anchor="c" width={160} s={30} mono c={C.dim}>{`λ${'₁₂₃₄'[i]}`}</Lbl>)}
      <Lbl at="s1" out="25.88s" x={BF.x - 40} y={BF.base - 200} anchor="r" width={360} s={28} c={C.dim}>standardised Iris</Lbl>
      <Lbl at="25.88s" d={20} x={SF.x + 4 * SF.s + 30} y={SF.y - 24} s={28} c={C.dim}>total variance = 4</Lbl>
      <Lbl at="27.6s" out="30.4s" x={SF.x + (CUM[0] / TOT) * 2 * SF.s} y={SF.y - 22} anchor="c" width={200} s={34} mono w={800} c={C.bg}>73 %</Lbl>
      <Lbl at="30.4s" x={SF.x + CUM[1] / TOT * 2 * SF.s} y={SF.y - 22} anchor="c" width={200} s={34} mono w={800} c={C.bg}>96 %</Lbl>
      <Lbl at="34.08s" x={SF.x} y={SF.y - 110} s={30} w={700} c={C.gold}>correlated inputs: a few big eigenvalues</Lbl>
      <Illus x={SF.x} y={962} t="illustration: uncorrelated inputs" at="38.88s" />
      <Lbl at="44.24s" x={SF.x + 4 * SF.s + 30} y={896} s={28} w={700} c={C.text}>first component: 25 %</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S4-2 Pause: how many for 90 percent?
const COL = {x: 840, w: 130, top: 300, base: 860};
const cy = (pct: number) => COL.base - (pct / 100) * (COL.base - COL.top);
/** Animation S4-2: small eigenvalue bars light as read; an empty column with a dashed 90 % target; the countdown;
    the column fills to 73 % (short) and then 96 % (through the line, which turns solid). */
export const F17: React.FC = () => {
  const S = useS();
  const keys = ['2.4s', '3.92s', '5.68s', '7.6s'];
  const f1 = S.ease('20.62s', 18), f2 = S.ease('24.94s', 18);
  const p1 = 100 * CUM[0] / TOT, p2 = 100 * CUM[1] / TOT;
  const solid = S.on('25.86s');
  return (
    <>
      <H color={C.gold}>How many for 90 percent?</H>
      <Ring x={1760} y={160} />
      <Svg>
        {EIG.map((v, i) => <g key={i} opacity={S.on(keys[i]) ? 1 : 0.25}>
          <rect x={150 + i * 110} y={820 - v * 80} width={76} height={v * 80} fill={EIGC[i]} />
        </g>)}
        <line x1={130} y1={820} x2={590} y2={820} stroke={C.dim} strokeWidth={2.5} />
        {S.on('13.52s') ? <g opacity={S.lin('13.52s', 12)}>
          <rect x={COL.x} y={COL.top} width={COL.w} height={COL.base - COL.top} rx={8} fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={2.5} />
          {[0, 50, 100].map(p => <text key={p} x={COL.x - 14} y={cy(p) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>{p} %</text>)}
          {f1 > 0 ? <rect x={COL.x + 4} y={cy(p1 * f1)} width={COL.w - 8} height={cy(0) - cy(p1 * f1)} fill={C.gold} /> : null}
          {f2 > 0 ? <rect x={COL.x + 4} y={cy(p1 + (p2 - p1) * f2)} width={COL.w - 8} height={cy(p1) - cy(p1 + (p2 - p1) * f2)} fill="#d9b97a" /> : null}
          <line x1={COL.x - 30} y1={cy(90)} x2={COL.x + COL.w + 30} y2={cy(90)} stroke={C.gold} strokeWidth={4} strokeDasharray={solid ? undefined : '10 8'} />
        </g> : null}
      </Svg>
      {EIG.map((v, i) => <Lbl key={i} at={keys[i]} x={150 + i * 110 + 38} y={820 - v * 80 - 40} anchor="c" width={110} s={26} mono w={700} c={C.text}>{v.toFixed(2)}</Lbl>)}
      <Lbl at="9.68s" x={130} y={840} s={30} w={700} c={C.text}>total <span style={{fontFamily: MONO}}>4</span></Lbl>
      <Lbl at="13.52s" x={COL.x + COL.w + 40} y={cy(90) - 20} s={30} mono w={700} c={C.gold}>90 %</Lbl>
      <Note at="13.52s" x={1100} y={850} w={720} c={C.gold} k="question" s={32}>How many components keep at least 90 %?</Note>
      <Lbl at="s1" x={1400} y={500} s={84} w={800} c={C.green}>Two</Lbl>
      <Lbl at="20.62s" d={12} x={COL.x + COL.w + 40} y={cy(p1) - 20} s={30} mono w={700} c={C.text}>73 %</Lbl>
      <Lbl at="23.22s" x={COL.x + COL.w + 150} y={cy(p1) - 20} s={30} w={600} c={C.red}>not enough</Lbl>
      <Lbl at="25.86s" x={COL.x + COL.w + 150} y={cy(90) - 20} s={30} mono w={700} c={C.text}>96 %<Ck s={34} /></Lbl>
      <Lbl at="25.86s" d={6} x={1400} y={630} s={40} w={800} c={C.text}>Two: <span style={{fontFamily: MONO}}>73 % → 96 %</span></Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S4-3 Sixty-four pixels
const SG = {x0: 230, x1: 1560, base: 900, h: 540, top: 16};
const bx = (k: number) => SG.x0 + (k - 0.5) * ((SG.x1 - SG.x0) / 40); // k = 1..40
const by = (pct: number) => SG.base - (pct / SG.top) * SG.h; // left axis: 0..16 %
const cyy = (pct: number) => SG.base - (pct / 100) * SG.h; // right axis: 0..100 %
const ELBOW = 6;
/** Animation S4-3: the share of variance per eigenvector as 40 falling bars; the gold cumulative curve crosses 90 % at 21;
    the plot is a scree graph; past the elbow the tail falls out of focus (linear-progressive-blur). */
export const F18: React.FC = () => {
  const S = useS();
  const bw = (SG.x1 - SG.x0) / 40 * 0.7;
  const trace = S.ease('11.92s', 24);
  const gold = S.ease('16s', 40);
  const cpath = POV.map((v, i) => `${i ? 'L' : 'M'}${bx(i + 1).toFixed(1)},${cyy(v * 100).toFixed(1)}`).join('');
  const tpath = FRAC.map((v, i) => `${i ? 'L' : 'M'}${bx(i + 1).toFixed(1)},${by(v * 100).toFixed(1)}`).join('');
  const blur = S.ease('31.92s', 20) * (1 - clamp01((S.f - (S.dur - 15)) / 15));
  const ex = (bx(ELBOW) + bx(ELBOW + 1)) / 2;
  const FXX = 150, FXW = 1550;
  return (
    <>
      <H color={C.gold}>Sixty-four pixels</H>
      <Fx x={FXX} y={300} w={FXW} h={700} effects={blur > 0.01 ? [linearProgressiveBlur({start: [clamp01((ex - FXX) / FXW), 0.5], end: [1, 0.5], startBlur: 0, endBlur: Math.max(0, Math.min(40, 14 * blur))})] : []}>
        <svg width={FXW} height={700} viewBox={`${FXX} 300 ${FXW} 700`} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={SG.x0} y1={SG.base} x2={SG.x1 + 10} y2={SG.base} stroke={C.dim} strokeWidth={3} />
          <line x1={SG.x0} y1={SG.base} x2={SG.x0} y2={SG.base - SG.h - 10} stroke={C.dim} strokeWidth={3} />
          <line x1={SG.x1 + 10} y1={SG.base} x2={SG.x1 + 10} y2={SG.base - SG.h - 10} stroke={rgba(C.gold, 0.6)} strokeWidth={3} />
          {[0, 5, 10, 15].map(p => <text key={p} x={SG.x0 - 14} y={by(p) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>{p}%</text>)}
          {S.on('16s') ? [0, 50, 100].map(p => <text key={p} x={SG.x1 + 22} y={cyy(p) + 8} fill={C.gold} fontFamily={MONO} fontSize={22}>{p}%</text>) : null}
          {[1, 10, 20, 30, 40].map(k => <text key={k} x={bx(k)} y={SG.base + 32} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{k}</text>)}
          {S.on('6.96s') ? FRAC.map((v, i) => {
            const g = S.ease('6.96s', 10, i * 1.6);
            return <rect key={i} x={bx(i + 1) - bw / 2} y={by(v * 100 * g)} width={bw} height={SG.base - by(v * 100 * g)} fill={rgba(C.slate, 0.75)} />;
          }) : null}
          {trace > 0 ? <path d={tpath} fill="none" stroke={C.teal} strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - trace} /> : null}
          {gold > 0 ? <path d={cpath} fill="none" stroke={C.gold} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - gold} /> : null}
        </svg>
      </Fx>
      <Svg>
        {S.on('18.48s') ? <line x1={SG.x0} y1={cyy(90)} x2={SG.x1 + 10} y2={cyy(90)} stroke={rgba(C.text, 0.7)} strokeWidth={2.5} strokeDasharray="8 7" opacity={S.lin('18.48s', 10)} /> : null}
        {S.on('19.6s') ? <g opacity={S.lin('19.6s', 10)}>
          <line x1={bx(21)} y1={cyy(POV[20] * 100)} x2={bx(21)} y2={SG.base} stroke={C.gold} strokeWidth={2.5} strokeDasharray="5 5" />
          <circle cx={bx(21)} cy={cyy(POV[20] * 100)} r={10} fill={C.gold} stroke={C.bg} strokeWidth={2} />
        </g> : null}
        {S.on('24.64s') ? <path d={`M${bx(21) - 20},${cyy(100)} h-12 V${cyy(POV[20] * 100)} h12`} fill="none" stroke={C.red} strokeWidth={3} opacity={S.lin('24.64s', 10)} /> : null}
        {S.on('34.24s') ? <path d={`M${ex - 26},${by(FRAC[ELBOW - 1] * 100) - 70} q26,40 52,40`} fill="none" stroke={C.teal} strokeWidth={4} opacity={S.lin('34.24s', 10)} /> : null}
        {S.on('2.24s') ? <Digit x={1690} y={168} cell={16} o={S.lin('2.24s', 10)} hi={[19, 20]} hiO={S.lin('13.2s', 8)} /> : null}
      </Svg>
      <Lbl at="2.24s" x={1660} y={196} anchor="r" width={600} s={30} w={700} c={C.text}>1,797 digits · 64 pixels each</Lbl>
      <Lbl at="13.2s" x={1660} y={240} anchor="r" width={600} s={26} w={600} c={C.gold}>neighbours move together</Lbl>
      <Txt x={SG.x0 + 14} y={SG.base - SG.h - 50} s={26} c={C.dim} o={S.lin('6.96s', 10)}>share of variance, per eigenvector</Txt>
      <Lbl at="16s" x={SG.x1 - 10} y={SG.base - SG.h - 50} anchor="r" width={400} s={26} c={C.gold}>cumulative</Lbl>
      <Txt x={SG.x1} y={SG.base + 44} anchor="r" width={400} s={24} c={C.dim} o={S.lin('6.96s', 10)}>component k</Txt>
      <Lbl at="18.48s" x={SG.x0 + 40} y={cyy(90) - 40} s={26} mono w={700} c={C.text}>90 %</Lbl>
      <Lbl at="19.6s" x={bx(21) + 18} y={cyy(POV[20] * 100) + 14} s={30} mono w={800} c={C.gold}>k = 21: {(POV[20] * 100).toFixed(1)} %</Lbl>
      <Lbl at="19.6s" d={8} x={bx(21) + 18} y={cyy(POV[20] * 100) + 52} s={24} mono w={500} c={C.dim}>20: {(POV[19] * 100).toFixed(1)} %</Lbl>
      <Lbl at="22.8s" x={bx(28)} y={cyy(60)} s={44} mono w={800} c={C.text}>64 ⇒ 21</Lbl>
      <Lbl at="24.64s" x={bx(21) - 40} y={cyy(100) - 6} anchor="r" width={320} s={26} w={700} c={C.red}>about a tenth lost</Lbl>
      <Lbl at="28.32s" x={bx(10)} y={by(12)} s={36} w={800} c={C.teal}>scree graph</Lbl>
      <Lbl at="34.24s" x={ex + 34} y={by(FRAC[ELBOW - 1] * 100) - 96} s={30} w={800} c={C.teal}>the elbow</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S4-4 Pause: the average-eigenvalue rule
const B4 = {x: 290, w: 100, pitch: 150, base: 880, s: 110};
const COLX = 1000;
/** Animation S4-4: the rule card; the eigenvalue bars stack to one column (the total) and unstack; the question and
    countdown; the column returns as the trace, 4, cut into four slabs of 1; a gold line at the average; only 2.92 clears it. */
export const F19: React.FC = () => {
  const S = useS();
  const st = S.ease('7.76s', 20) * (1 - S.ease('7.76s', 20, 64));
  const back = S.lin('28.69s', 14);
  const slabs = S.lin('29.65s', 12);
  const avg = S.ease('31.01s', 18);
  const pass = S.on('33.01s');
  return (
    <>
      <H color={C.gold}>The average-eigenvalue rule</H>
      <Ring x={1760} y={160} />
      <Note at="0s" x={100} y={226} w={1200} c={C.teal} s={32}>keep components whose eigenvalue is above the average</Note>
      <Svg>
        <line x1={B4.x - 30} y1={B4.base} x2={COLX + 160} y2={B4.base} stroke={C.dim} strokeWidth={2.5} />
        {EIG.map((v, i) => {
          const x = lerp(B4.x + i * B4.pitch, COLX, st), y0 = B4.base - lerp(0, CUM[i] - v, st) * B4.s;
          return <rect key={i} x={x} y={y0 - v * B4.s} width={B4.w} height={v * B4.s} fill={EIGC[i]} stroke={C.bg} strokeWidth={2} opacity={pass && i > 0 ? 0.4 : 1} />;
        })}
        {back > 0 ? <g opacity={back}>
          {EIG.map((v, i) => <rect key={i} x={COLX} y={B4.base - CUM[i] * B4.s} width={B4.w} height={v * B4.s} fill={EIGC[i]} stroke={C.bg} strokeWidth={2} opacity={0.85} />)}
          {slabs > 0 ? [1, 2, 3].map(k => <line key={k} x1={COLX - 14} y1={B4.base - k * B4.s} x2={COLX + B4.w + 14} y2={B4.base - k * B4.s} stroke={C.text} strokeWidth={4} opacity={slabs} />) : null}
        </g> : null}
        {avg > 0 ? <line x1={B4.x - 30} y1={B4.base - B4.s} x2={B4.x - 30 + (3 * B4.pitch + B4.w + 60) * avg} y2={B4.base - B4.s} stroke={C.gold} strokeWidth={5} /> : null}
      </Svg>
      {EIG.map((v, i) => <Txt key={i} x={B4.x + i * B4.pitch + B4.w / 2} y={B4.base - v * B4.s - 44} anchor="c" width={140} s={28} mono w={700} c={C.text} o={1 - st}>{v.toFixed(2)}{i === 0 && pass ? <Ck s={30} /> : null}</Txt>)}
      {EIG.map((v, i) => <Txt key={'l' + i} x={B4.x + i * B4.pitch + B4.w / 2} y={B4.base + 10} anchor="c" width={140} s={28} mono c={C.dim}>{`λ${'₁₂₃₄'[i]}`}</Txt>)}
      <Lbl at="7.76s" out={S.at('7.76s') + 64} x={COLX + B4.w + 30} y={B4.base - 4 * B4.s} s={28} w={600} c={C.text} width={460}>the eigenvalues add up to the total variance</Lbl>
      <Lbl at="15.44s" x={100} y={340} s={32} w={700} c={C.text}>standardised Iris, <span style={{fontFamily: MONO}}>d = 4</span></Lbl>
      <Note at="17.44s" x={1180} y={860} w={640} c={C.gold} k="question" s={32}>How many does the rule keep?</Note>
      <Lbl at="s1" x={1180} y={360} s={72} w={800} c={C.green}>Just one</Lbl>
      {[0, 1, 2, 3].map(i => <Lbl key={i} at="26.45s" d={i * 3} x={1180 + i * 165} y={470} s={24} w={700} c={C.teal} style={{border: `2px solid ${rgba(C.teal, 0.7)}`, background: rgba(C.teal, 0.12), borderRadius: 999, padding: '4px 12px'}}>{`x${'₁₂₃₄'[i]}`}: variance 1</Lbl>)}
      <Lbl at="28.69s" x={COLX + B4.w / 2} y={B4.base - 4 * B4.s - 50} anchor="c" width={300} s={30} mono w={700} c={C.text}>trace = 4</Lbl>
      <Lbl at="31.01s" x={B4.x - 40} anchor="r" width={300} y={B4.base - B4.s - 18} s={26} w={700} c={C.gold}>average = 1</Lbl>
      <Lbl at="36.93s" x={1180} y={600} s={32} w={700} c={C.text}>90 % rule: <span style={{color: C.gold}}>two</span> · average rule: <span style={{color: C.green}}>one</span></Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S4-5 Digits in two dimensions
const PC: number[][] = D.digPC;
const TH: number[][] = D.digThumb;
const MX = 800, MY = 640;
const pcx = (v: number) => MX + v * 20, pcy = (v: number) => MY - v * 12.5;
/** Animation S4-5: a contact sheet of 160 thumbnails flies to the digits' first two principal components and turns into
    labels; zeros, fours, threes and nines stand out in turn; then the map prints in two tones (duotone): positions only. */
export const F20: React.FC = () => {
  const S = useS();
  const sheet = S.lin('7.6s', 12);
  const fly = (i: number) => S.ease('9.52s', 22, (i % 40) * 0.4 + Math.floor(i / 40) * 2);
  const lab = S.lin('13.12s', 12);
  const only = S.on('19.76s') ? null : S.on('17.56s') ? [3, 9] : S.on('16.08s') ? [4] : S.on('14.16s') ? [0] : null;
  const duo = S.on('25.52s');
  const dIn = S.lin('25.52s', 10);
  return (
    <>
      <H color={C.blue}>Digits in two dimensions</H>
      <Lbl at="1.76s" x={100} y={226} s={32} w={700} c={C.text}>two components: <span style={{fontFamily: MONO, color: C.gold}}>{(POV[1] * 100).toFixed(1)} %</span> of the variance</Lbl>
      <Fx x={180} y={290} w={1260} h={720} effects={duo ? [duotone({darkColor: '#16181d', lightColor: '#ebe7e0', threshold: Math.max(0, Math.min(1, lerp(0.02, 0.22, dIn)))})] : []}>
        <svg width={1260} height={720} viewBox="180 290 1260 720" style={{position: 'absolute', left: 0, top: 0}}>
          {duo ? <rect x={180} y={290} width={1260} height={720} fill="#16181d" /> : null}
          {S.on('9.52s') ? <g opacity={S.lin('9.52s', 10)}>
            <line x1={pcx(-30)} y1={MY} x2={pcx(31)} y2={MY} stroke={rgba(C.slate, 0.5)} strokeWidth={2} />
            <line x1={MX} y1={pcy(-27)} x2={MX} y2={pcy(28)} stroke={rgba(C.slate, 0.5)} strokeWidth={2} />
            <text x={pcx(31) - 70} y={MY + 36} fill={C.dim} fontFamily={FONT} fontSize={26} fontWeight={700}>PC 1</text>
            <text x={MX + 12} y={Math.max(pcy(28) + 4, 320)} fill={C.dim} fontFamily={FONT} fontSize={26} fontWeight={700}>PC 2</text>
          </g> : null}
          {S.on('7.6s') ? PC.map((r, i) => {
            const f = fly(i);
            const sx0 = MX - 368 + (i % 16) * 46, sy0 = MY - 230 + Math.floor(i / 16) * 46;
            const size = lerp(40, 22, f);
            const x = lerp(sx0 + 20, pcx(r[0]), f), y = lerp(sy0 + 20, pcy(r[1]), f);
            const dimO = only ? (only.includes(r[2]) ? 1 : 0.12) : 1;
            const thO = (1 - lab) * sheet * Math.min(1, sheet * 1.5 + 0);
            return <g key={i} opacity={dimO}>
              {thO > 0.01 ? <g opacity={thO * S.lin('7.6s', 4, (i % 16) * 0.4)}>
                {TH[i].map((v, k) => v > 0 ? <rect key={k} x={x - size / 2 + (k % 8) * size / 8} y={y - size / 2 + Math.floor(k / 8) * size / 8} width={size / 8 + 0.3} height={size / 8 + 0.3} fill={grey(v)} /> : null)}
                <rect x={x - size / 2} y={y - size / 2} width={size} height={size} fill="none" stroke={rgba(C.slate, 0.35)} strokeWidth={1} />
              </g> : null}
              {lab > 0 ? <text x={x} y={y + 9} textAnchor="middle" fill={DIGC[r[2]]} fontFamily={MONO} fontWeight={800} fontSize={26} opacity={lab}>{r[2]}</text> : null}
            </g>;
          }) : null}
        </svg>
      </Fx>
      <Lbl at="14.16s" x={1470} y={360} s={32} w={800} c={DIGC[0]}>zeros: one region</Lbl>
      <Lbl at="16.08s" x={1470} y={410} s={32} w={800} c={DIGC[4]}>fours: another</Lbl>
      <Lbl at="17.56s" x={1470} y={460} s={32} w={800} c={C.text}><span style={{color: DIGC[3]}}>threes</span> and <span style={{color: DIGC[9]}}>nines</span> overlap</Lbl>
      <Lbl at="19.76s" x={1470} y={540} s={30} w={700} c={C.text} width={400} lh={1.25}>better than any pair of raw pixels</Lbl>
      <Lbl at="25.52s" x={1470} y={680} s={30} w={700} c={C.text} width={400} lh={1.25}>what P-C-A saw: <span style={{color: C.dim}}>positions only, no labels</span></Lbl>
    </>
  );
};
