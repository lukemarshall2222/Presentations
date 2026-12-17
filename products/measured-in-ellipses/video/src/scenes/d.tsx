// Chapters 8 to 10: discrete features; regression on many inputs; close.
import React from 'react';
import {burlap} from '@remotion/effects/burlap';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Chip, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, V2, Pl, toS, ellipsePath, SIG, A_PT, B_PT, DA, DB, WORDS, TOPICS, PW, SENTENCE, FLAGS, COLOURS, TALLY,
  CARS, XR, RR, W_FIT, W0, sse, LIFT, FLIP, PTS4, Ladder} from './_shared';
import {ColdPlane, PL0} from './a';

// ---------------------------------------------------------------- S0801 Yes-or-no inputs (the burlap sack)
export const S0801: React.FC = () => {
  const S = useS();
  const sackX = 470, sackY = 700;
  const wordX = (i: number) => 140 + SENTENCE.slice(0, i).reduce((s, w) => s + w.length * 17 + 34, 0);
  const TC = [C.red, C.teal, C.violet];
  return (
    <>
      <H color={C.teal}>Yes-or-no inputs: a bag of words</H>
      {/* the sentence; words drop into the sack one at a time */}
      {SENTENCE.map((w, i) => {
        const t = S.ease('words', 24, 20 + i * 10);
        const x = lerp(wordX(i), sackX - 40 + ((i * 37) % 80), t), y = lerp(320, sackY - 40 + ((i * 23) % 40), t);
        return <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: WORDS.includes(w) ? C.gold : C.text, opacity: S.on('words') ? 1 - 0.85 * t : 0, transform: `rotate(${t * ((i % 2 ? 1 : -1) * 25)}deg)`}}>{w}</div>;
      })}
      {S.on('words') ? <Fx x={sackX - 230} y={sackY - 160} w={460} h={360} effects={[burlap({amount: 0.85, size: 7, roughness: 0.6, color: '#b08a56', seed: 4})]}>
        <svg width={460} height={360}>
          <path d="M120,70 Q100,40 150,36 L310,36 Q360,40 340,70 Q420,150 400,270 Q380,340 230,345 Q80,340 60,270 Q40,150 120,70 Z" fill="#9c7444" stroke="#6b4a24" strokeWidth={6} />
          <path d="M140,70 Q230,96 320,70" fill="none" stroke="#5a3d1c" strokeWidth={7} />
        </svg>
      </Fx> : null}
      <Lbl at="words" d={80} x={sackX - 120} y={sackY + 200} c={C.dim} s={24}>word order: gone</Lbl>
      {/* the five flags */}
      {WORDS.map((w, i) => (
        <In key={w} at="flags" d={i * 6} x={120 + i * 150} y={420} w={140}>
          <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: i < 3 ? C.text : C.dim}}>{w}</div>
          <div style={{margin: '8px auto 0', width: 58, height: 58, borderRadius: 12, border: `3px solid ${FLAGS[i] ? C.gold : C.line}`, background: FLAGS[i] ? rgba(C.gold, 0.25) : 'transparent', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: FLAGS[i] ? C.gold : C.dim, textAlign: 'center', lineHeight: '54px'}}>{FLAGS[i]}</div>
        </In>
      ))}
      {/* per-class chances */}
      <Svg>
        {S.on('bars') ? WORDS.map((w, i) => (
          <g key={w} opacity={S.lin('bars', 10, i * 6) * (i >= 3 ? 0.45 : 1)}>
            <text x={1010} y={318 + i * 96 + 30} fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={26}>{w}</text>
            {TOPICS.map((t, k) => <rect key={t} x={1160} y={300 + i * 96 + k * 22} width={PW[i][k] * 560 * S.ease('bars', 20, i * 6)} height={18} rx={5} fill={TC[k]} />)}
          </g>
        )) : null}
      </Svg>
      {TOPICS.map((t, k) => <Lbl key={t} at="bars" d={4} x={1160 + k * 170} y={262} c={TC[k]} s={22}>{t}</Lbl>)}
      <Lbl at="bars" d={40} x={1500} y={318 + 3 * 96 + 18} c={C.dim} s={22}>about level: no information</Lbl>
      <In at="score" x={1000} y={800} w={880}>
        <T s={26} w={700} mono c={C.text}>gᵢ(x) = Σⱼ [xⱼ log pᵢⱼ + (1 − xⱼ) log(1 − pᵢⱼ)] + log P(Cᵢ)</T>
        <div style={{marginTop: 12}}><Chip color={C.teal} size={24}>linear in the inputs</Chip> <Chip color={C.slate} size={24}>spam filters</Chip> <Chip color={C.slate} size={24} mono>ACGT…</Chip></div>
      </In>
      <Illus x={1700} y={262} t="for example" o={S.lin('bars', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0802 Many values: dummy variables (radio buttons, tallies)
const EXAMPLES = [0, 1, 0, 3, 2, 0, 1, 3]; // colour indices of arriving examples
const TallyMarks: React.FC<{x: number; y: number; n: number; c: string}> = ({x, y, n, c}) => (
  <g>{Array.from({length: n}, (_, k) => { const grp = Math.floor(k / 5), i = k % 5, gx = x + grp * 52; return i < 4 ? <line key={k} x1={gx + i * 10} y1={y} x2={gx + i * 10} y2={y + 34} stroke={c} strokeWidth={4} strokeLinecap="round" /> : <line key={k} x1={gx - 6} y1={y + 28} x2={gx + 38} y2={y + 6} stroke={c} strokeWidth={4} strokeLinecap="round" />; })}</g>
);
export const S0802: React.FC = () => {
  const S = useS();
  const step = S.on('radio') ? Math.min(EXAMPLES.length - 1, Math.floor((S.f - S.at('radio', 30)) / 22)) : -1;
  const on = step >= 0 ? EXAMPLES[step] : -1;
  const CC = ['#ff5d6c', '#5b9dff', '#5fe08a', '#5d6684'];
  const tal = S.ease('tally', 40);
  return (
    <>
      <H color={C.teal}>Many values: dummy variables</H>
      <Svg>
        {COLOURS.map((c, i) => (
          <g key={c} opacity={S.lin('radio', 10, i * 5)}>
            <circle cx={360 + i * 260} cy={420} r={34} fill="none" stroke={CC[i]} strokeWidth={5} />
            {on === i ? <circle cx={360 + i * 260} cy={420} r={20} fill={CC[i]} /> : null}
            <text x={360 + i * 260} y={500} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={30}>{c}</text>
            <text x={360 + i * 260} y={340} textAnchor="middle" fill={on === i ? C.gold : C.dim} fontFamily={MONO} fontWeight={700} fontSize={30}>{on === i ? 1 : 0}</text>
          </g>
        ))}
        {S.on('tally') ? ['sports car', 'family car'].map((cl, r) => (
          <g key={cl} opacity={S.lin('tally', 10, r * 8)}>
            <text x={120} y={640 + r * 150} fill={r ? C.teal : C.amber} fontFamily={FONT} fontWeight={700} fontSize={26}>{cl}</text>
            {COLOURS.map((c, i) => <TallyMarks key={c} x={300 + i * 260} y={612 + r * 150} n={Math.round(TALLY[r][i] * tal)} c={r ? C.teal : C.amber} />)}
            {COLOURS.map((c, i) => <text key={c + 'f'} x={360 + i * 260} y={692 + r * 150} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={26} opacity={S.lin('tally', 10, 50)}>{TALLY[r][i]}/12</text>)}
          </g>
        )) : null}
      </Svg>
      <Lbl at="radio" d={40} x={1420} y={404} c={C.gold} s={26}>exactly one is on</Lbl>
      <Lbl at="tally" d={60} x={120} y={940} c={C.dim} s={24}>each class: a chance per value, by counting</Lbl>
      <Illus x={1660} y={940} t="for example" o={S.lin('tally', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0901 A weighted sum and least squares (residual squares, drawers)
const PR: Pl = {cx: 0, cy: 0, k: 1};
export const S0901: React.FC = () => {
  const S = useS();
  const t = S.ease('squares', 70, 20);
  const w = W0.map((v, i) => lerp(v, W_FIT[i], t));
  const pred = XR.map(x => x[0] * w[0] + x[1] * w[1] + x[2] * w[2]);
  const lo = 14, hi = 44, X = (v: number) => 180 + ((v - lo) / (hi - lo)) * 600, Y = (v: number) => 920 - ((v - lo) / (hi - lo)) * 600;
  const total = sse(w);
  const dr = (k: number) => S.ease('drawers', 16, k * 8);
  const two = S.ease('two', 20);
  void PR;
  return (
    <>
      <H color={C.green}>A weighted sum and least squares</H>
      <In at="sum" x={120} y={240} w={900}><T s={32} w={700} mono c={C.text}>price = w₀ + w₁ · age + w₂ · income + noise</T></In>
      <Svg>
        {S.on('squares') ? <g opacity={S.lin('squares', 12)}>
          <line x1={X(lo)} y1={Y(lo)} x2={X(hi)} y2={Y(lo)} stroke={C.dim} strokeWidth={3} /><line x1={X(lo)} y1={Y(lo)} x2={X(lo)} y2={Y(hi)} stroke={C.dim} strokeWidth={3} />
          <line x1={X(lo)} y1={Y(lo)} x2={X(hi)} y2={Y(hi)} stroke={C.slate} strokeWidth={2.5} strokeDasharray="8 8" />
          {RR.map((r, i) => {
            const e = pred[i] - r, side = Math.abs(e) * 20;
            const x = X(r), y = Y(pred[i]);
            return <g key={i}>
              <rect x={x} y={e > 0 ? y : y - side} width={side} height={side} fill={rgba(C.red, 0.18)} stroke={C.red} strokeWidth={2} />
              <circle cx={x} cy={y} r={7} fill={P.raw} />
            </g>;
          })}
          <text x={X(hi)} y={Y(lo) + 44} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>actual price ($ thousands)</text>
          <text x={X(lo) + 12} y={Y(hi) - 12} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>predicted</text>
        </g> : null}
      </Svg>
      <Lbl at="squares" d={20} x={420} y={340} c={C.red} s={26} mono>sum of squares: {total.toFixed(0)}</Lbl>
      {/* the drawers */}
      {S.on('drawers') ? <div style={{position: 'absolute', left: 1000 - 30 * two, top: 340, width: 420, opacity: S.lin('drawers', 10)}}>
        {['Σ r = N w₀ + w₁ Σ x₁ + w₂ Σ x₂', 'Σ x₁ r = w₀ Σ x₁ + w₁ Σ x₁² + …', 'Σ x₂ r = w₀ Σ x₂ + … + w₂ Σ x₂²'].map((q, k) => (
          <div key={k} style={{position: 'relative', left: lerp(380, 0, dr(k)), height: 64, marginBottom: 10, borderRadius: 10, background: C.panel2, border: `2px solid ${C.line}`, fontFamily: MONO, fontSize: 19, fontWeight: 600, color: C.text, padding: '18px 14px', boxSizing: 'border-box', whiteSpace: 'nowrap', overflow: 'hidden'}}>{q}</div>
        ))}
        <div style={{marginTop: 12, opacity: S.lin('drawers', 10, 40), fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.green}}>XᵀX w = Xᵀr</div>
        <div style={{marginTop: 8, opacity: S.lin('drawers', 10, 60), fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold}}>w = (XᵀX)⁻¹ Xᵀr</div>
      </div> : null}
      {S.on('two') ? <div style={{position: 'absolute', left: 1460, top: 340, width: 380, opacity: two}}>
        <div style={{height: 64 * 3 + 20, borderRadius: 10, border: `2px dashed ${C.line}`, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, padding: 16, boxSizing: 'border-box'}}>second output: same X, solved separately</div>
        <div style={{marginTop: 12, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.green}}>XᵀX w′ = Xᵀr′</div>
      </div> : null}
      <Lbl at="two" d={20} x={1000} y={720} c={C.text} s={26}>"multiple" regression: one output</Lbl>
      <Lbl at="two" d={28} x={1000} y={764} c={C.dim} s={24}>"multivariate": several outputs</Lbl>
      <Lbl at="squares" d={60} x={1000} y={860} c={C.dim} s={22} mono>{`w = [${W_FIT.map(v => v.toFixed(2)).join(', ')}]`}</Lbl>
      <Illus x={120} y={975} t="for example" o={S.lin('squares', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0902 New inputs from old (sprouting columns, lift and drop)
export const S0902: React.FC = () => {
  const S = useS();
  const heads = ['x₁', 'x₂', 'x₁x₂', 'x₁²', 'x₂²'];
  const rows = [[1.2, 0.5], [0.3, 2.0], [2.5, 1.1]];
  const lift = S.ease('lift', 30), drop = S.ease('drop', 30);
  const up = lift * (1 - drop);
  const ax = {x0: 1040, x1: 1820, y: 900}, X = (v: number) => (ax.x0 + ax.x1) / 2 + v * 170, Yp = (v: number) => ax.y - v * 140;
  return (
    <>
      <H color={C.green}>New inputs from old</H>
      {heads.map((h, k) => {
        const sp = k < 2 ? 1 : S.sp('sprout', 14 + (k - 2) * 14, {damping: 12});
        return (
          <div key={h} style={{position: 'absolute', left: 120 + k * 150, top: 290, width: 140, transformOrigin: 'left center', transform: `scaleX(${sp})`, opacity: k < 2 ? 1 : sp}}>
            <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: k < 2 ? C.text : C.green, textAlign: 'center'}}>{h}</div>
            {rows.map((r, i) => { const v = [r[0], r[1], r[0] * r[1], r[0] ** 2, r[1] ** 2][k]; return <div key={i} style={{marginTop: 8, height: 46, borderRadius: 8, background: k < 2 ? rgba('#eef1f8', 0.08) : rgba(C.green, 0.12), border: `1.5px solid ${k < 2 ? C.line : C.green}`, fontFamily: MONO, fontSize: 24, fontWeight: 600, color: C.text, textAlign: 'center', lineHeight: '44px'}}>{v.toFixed(2)}</div>; })}
          </div>
        );
      })}
      <Lbl at="sprout" d={60} x={120} y={540} c={C.green} s={26}>a straight-line fit in five inputs = a curved fit in two</Lbl>
      <Lbl at="sprout" d={90} x={120} y={590} c={C.dim} s={24}>basis functions: powers, sines, anything that helps</Lbl>
      <Svg>
        {S.on('line1') ? <g opacity={S.lin('line1', 12)}>
          <line x1={ax.x0} y1={ax.y} x2={ax.x1} y2={ax.y} stroke={C.dim} strokeWidth={3.5} />
          {lift > 0 ? <path d={Array.from({length: 61}, (_, i) => { const v = -2.1 + i * 0.07; return `${i ? 'L' : 'M'}${X(v)},${Yp(v * v)}`; }).join('')} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="6 8" opacity={up} /> : null}
          {S.on('lift', 30) ? <line x1={ax.x0} y1={Yp(1)} x2={ax.x1} y2={Yp(1)} stroke={C.gold} strokeWidth={4} opacity={S.lin('lift', 10, 30) * (1 - drop)} /> : null}
          {drop > 0 ? <rect x={X(-1)} y={ax.y - 16} width={X(1) - X(-1)} height={32} fill={rgba(C.amber, 0.25 * drop)} /> : null}
          {drop > 0 ? [-1, 1].map(v => <line key={v} x1={X(v)} y1={ax.y - 40} x2={X(v)} y2={ax.y + 40} stroke={C.gold} strokeWidth={5} opacity={drop} />) : null}
          {LIFT.map((p, i) => <circle key={i} cx={X(p.x)} cy={lerp(ax.y, Yp(p.x * p.x), up)} r={11} fill={p.k ? C.teal : C.amber} />)}
        </g> : null}
      </Svg>
      <Lbl at="line1" d={10} x={ax.x0} y={ax.y + 50} c={C.dim} s={22}>one input: no single cut separates the classes</Lbl>
      {!S.on('drop') ? <Lbl at="lift" d={40} x={ax.x1 - 220} y={Yp(1) - 44} c={C.gold} s={24}>a straight line</Lbl> : null}
      <Lbl at="drop" d={30} x={ax.x0} y={ax.y - 130} c={C.gold} s={24}>two cuts: curved in the old space</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0903 Reading the weights (bars and a clamp)
export const S0903: React.FC = () => {
  const S = useS();
  const BARS = [{t: 'age', v: W_FIT[1] * 12}, {t: 'income', v: W_FIT[2] * 18}, {t: 'postcode digit', v: 0.05}];
  const age = S.on('clamp') ? 42 + 14 * Math.sin(((S.f - S.at('clamp', 20)) / 40) * Math.PI) * S.lin('clamp', 10, 20) : 42;
  const predict = W_FIT[0] + W_FIT[1] * age + W_FIT[2] * 60;
  return (
    <>
      <H color={C.green}>Reading the weights</H>
      <Svg>
        <line x1={180} y1={860} x2={900} y2={860} stroke={C.dim} strokeWidth={3} />
        {BARS.map((b, i) => {
          const o = i === 2 && S.on('fade') ? 1 - 0.75 * S.lin('fade', 14) : 1;
          const h = b.v * 60 * S.ease('bars', 20, i * 8);
          return <g key={b.t} opacity={o}>
            <rect x={240 + i * 230} y={h > 0 ? 860 - h : 860} width={120} height={Math.abs(h) + 2} rx={8} fill={rgba(C.green, 0.75)} />
            <text x={300 + i * 230} y={904} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={26}>{b.t}</text>
          </g>;
        })}
      </Svg>
      <Lbl at="bars" d={20} x={180} y={300} c={C.dim} s={24}>weights, per standard deviation of each input (for example)</Lbl>
      {/* sliders with a clamp */}
      {S.on('clamp') ? <div style={{position: 'absolute', left: 1040, top: 320, width: 820, opacity: S.lin('clamp', 10)}}>
        {[['age', age, 20, 70], ['income ($k)', 60, 20, 100]].map(([t, v, lo, hi], i) => (
          <div key={t as string} style={{position: 'relative', height: 110}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text}}>{t as string}: {(v as number).toFixed(0)}</div>
            <div style={{position: 'absolute', top: 54, left: 0, width: 560, height: 8, borderRadius: 4, background: C.line}} />
            <div style={{position: 'absolute', top: 40, left: (((v as number) - (lo as number)) / ((hi as number) - (lo as number))) * 560 - 16, width: 32, height: 36, borderRadius: 8, background: C.gold}} />
            {i === 1 ? <div style={{position: 'absolute', top: 26, left: (((v as number) - 20) / 80) * 560 - 40, width: 80, height: 64, border: `6px solid ${C.slate}`, borderRadius: 8, boxSizing: 'border-box'}} /> : null}
          </div>
        ))}
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.green, marginTop: 10}}>predicted price: {predict.toFixed(1)}k</div>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, marginTop: 6}}>income held fixed: the price moves by age's weight</div>
      </div> : null}
      <Lbl at="fade" d={10} x={640} y={930} c={C.dim} s={22}>near zero: can be dropped</Lbl>
      {S.on('flip') ? <div style={{position: 'absolute', left: 1040, top: 720, width: 820, opacity: S.lin('flip', 12)}}>
        <div style={{display: 'flex', gap: 30, alignItems: 'center'}}>
          <Chip color={C.green} size={26} mono>correlation with output: +{FLIP.corr.toFixed(2)}</Chip>
        </div>
        <div style={{marginTop: 14}}><Chip color={C.red} size={26} mono>its weight: {FLIP.w2.toFixed(2)}</Chip></div>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, marginTop: 10}}>the same input, strongly correlated with another (illustration)</div>
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S1001 Trust the shape you can pay for
export const S1001: React.FC = () => {
  const S = useS();
  const gridO = S.lin('grid', 12) * (1 - S.lin('back', 14));
  const m = toS(PL0);
  return (
    <>
      {gridO > 0 ? <div style={{position: 'absolute', left: 300, top: 230, opacity: gridO}}>
        <svg width={800} height={800}>
          {[0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => (
            <g key={`${i}${j}`} transform={`translate(${j * 196} ${i * 196})`}>
              <rect width={184} height={184} rx={10} fill={C.panel} stroke={C.line} strokeWidth={2} />
              {i === j ? <text x={92} y={100} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontWeight={700} fontSize={30}>x{['₁', '₂', '₃', '₄'][i]}</text>
                : PTS4.map((p, k) => <circle key={k} cx={92 + p[j] * 26} cy={92 - p[i] * 26} r={2.6} fill={P.raw} opacity={0.8} />)}
            </g>
          )))}
        </svg>
      </div> : null}
      <In at="grid" d={10} out="back" x={1180} y={300} w={680}><T s={30} w={700}>"Bayes optimal" only if the classes are truly normal, and the data is enough</T><T s={24} w={600} c={C.dim} style={{marginTop: 12}}>quick check: plot the inputs two at a time; each pair should look roughly elliptical</T></In>
      {S.on('back') ? <div style={{opacity: S.lin('back', 14)}}>
        <Svg>
          <ColdPlane ticks={0} />
          <defs><clipPath id="c1001"><rect x={PL0.cx - 3.3 * PL0.k} y={PL0.cy - 3.3 * PL0.k} width={6.7 * PL0.k} height={6.5 * PL0.k} /></clipPath></defs>
          <g clipPath="url(#c1001)">{[1, 2, 3, 4].map(c => <path key={c} d={ellipsePath([0, 0], SIG, c, m)} fill="none" stroke={C.violet} strokeWidth={3} opacity={0.75} />)}</g>
        </Svg>
        <div style={{position: 'absolute', left: m(A_PT)[0] + 62, top: m(A_PT)[1] - 44}}><Chip color={C.gold} mono size={30}>{DA.toFixed(1)}</Chip></div>
        <div style={{position: 'absolute', left: m(B_PT)[0] + 62, top: m(B_PT)[1] - 10}}><Chip color={C.gold} mono size={30}>{DB.toFixed(1)}</Chip></div>
      </div> : null}
      {S.on('ladder') ? <div style={{opacity: S.lin('ladder', 12)}}><Ladder x={1380} y={560} w={110} h={300} lit={[1, 1, 1, 1]} /></div> : null}
      <In at="last" x={1290} y={240} w={590}>
        <div style={{padding: '22px 30px', borderRadius: 22, border: `3px solid ${C.violet}`, background: rgba(C.bg, 0.92), fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: 1.25}}>
          Learn the shape of the cloud, measure distance in its terms, and trust only as much shape as your data can pay for.
        </div>
      </In>
    </>
  );
};
