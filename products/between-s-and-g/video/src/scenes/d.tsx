// Chapters 8 to 11: learning is ill-posed; choosing the bias; three decisions; close.
import React from 'react';
import {interpolate} from 'remotion';
import {contourLines} from '@remotion/effects/contour-lines';
import {shine} from '@remotion/effects/shine';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS, CL} from '../kit';
import {P, Illus, Lbl, lerp, rnd, ck, Fx, PLANE, Axes, Mark, RectU, Handled, PlanePts, S_RECT, G_RECT, H_RECT, Plot, Rect, px, py, CARD_BITS, INPUTS, BIG, polyfit, polyval, TRUEF, REG_X, REG_Y, FITS, UCURVES, Sockets} from './_shared';

// ---------------------------------------------------------------- the sixteen cards
const CW = 86, CG = 14, CX0 = 180, CY = 430;
const Card: React.FC<{k: number; x: number; y: number; o?: number; rot?: number; lit?: number; glowRow?: number}> = ({k, x, y, o = 1, rot = 0, lit = -1, glowRow = -1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: CW, opacity: o, transform: `rotate(${rot}deg)`, transformOrigin: 'bottom center'}}>
    <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.dim, marginBottom: 6}}>h{k + 1}</div>
    <div style={{borderRadius: 12, background: C.panel2, border: `2px solid ${C.line}`, padding: '8px 0'}}>
      {CARD_BITS[k].map((b, r) => (
        <div key={r} style={{height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: b ? P.pos : C.dim, background: r === lit ? rgba(C.gold, 0.3) : r === glowRow ? rgba(P.prob, 0.35) : undefined}}>{b}</div>
      ))}
    </div>
  </div>
);
const RowLabels: React.FC<{o?: number}> = ({o = 1}) => (
  <div style={{position: 'absolute', left: 70, top: CY + 36, opacity: o}}>
    {INPUTS.map(s => <div key={s} style={{height: 52, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 24, color: C.dim}}>x={s}</div>)}
  </div>
);

// ---------------------------------------------------------------- S0801 All the Boolean functions (the only overflowing number)
export const S0801: React.FC = () => {
  const S = useS();
  const d = S.on('d10') ? 10 : S.on('d3') ? 3 : S.on('d2') ? 2 : 1;
  const count = d === 1 ? '4' : d === 2 ? '16' : d === 3 ? '256' : '';
  const stream = S.on('d10') ? Math.floor((S.f - S.at('d10')) * 9) : 0;
  return (
    <>
      <H color={P.prob}>All the Boolean functions</H>
      <RowLabels o={S.lin('cards', 10)} />
      {Array.from({length: 16}, (_, k) => <Card key={k} k={k} x={CX0 + k * (CW + CG)} y={CY} o={S.lin('cards', 8, k * 1.5)} />)}
      <In at="cards" x={180} y={260} w={1600}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 40}}>
          <T s={52} w={700} mono c={P.prob}>2^(2^d)</T>
          <div style={{display: 'flex', gap: 10}}>{[1, 2, 3, 10].map(v => <span key={v} style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, padding: '4px 14px', borderRadius: 10, background: v === d ? rgba(P.prob, 0.3) : rgba(C.slate, 0.1), color: v === d ? C.text : C.dim}}>d={v}</span>)}</div>
          <T s={52} w={800} mono>{count}</T>
        </div>
      </In>
      {S.on('d10') ? (
        <div style={{position: 'absolute', left: 0, top: 860, width: 1920, overflow: 'hidden', whiteSpace: 'nowrap', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: P.prob}}>
          <span style={{display: 'inline-block', transform: `translateX(${1920 - stream * 8}px)`}}>{BIG}</span>
        </div>
      ) : null}
      <Lbl at="d10" d={10} x={180} y={940} c={C.dim} s={24}>2¹⁰²⁴: 309 digits</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- culling helpers
const cardX = (rank: number) => CX0 + rank * (CW + CG);
/** examples: [input row, output]; returns, per card, the step at which it is removed (Infinity if never) */
const removalStep = (examples: [number, number][]) => CARD_BITS.map(b => { const i = examples.findIndex(([r, o]) => b[r] !== o); return i < 0 ? Infinity : i; });

// ---------------------------------------------------------------- S0802 Each example halves the list
export const S0802: React.FC = () => {
  const S = useS();
  const rem = removalStep([[1, 0]]);
  const fall = S.ease('cull', 26, 14);
  const close = S.ease('cull', 26, 46);
  const alive = CARD_BITS.map((_, k) => rem[k] === Infinity);
  const rank = (k: number) => alive.slice(0, k).filter(Boolean).length;
  return (
    <>
      <H color={P.prob}>Each example halves the list</H>
      <RowLabels />
      <In at="ex" x={180} y={270} w={760}><div style={{display: 'inline-block', padding: '14px 24px', borderRadius: 16, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>x₁ = 0, x₂ = 1 → 0</div></In>
      {CARD_BITS.map((_, k) => {
        const gone = !alive[k];
        const x = gone ? cardX(k) : lerp(cardX(k), cardX(rank(k)) + 400, close);
        return <Card key={k} k={k} x={x} y={CY + (gone ? fall * 260 : 0)} o={gone ? 1 - fall : 1} rot={gone ? fall * 70 : 0} lit={S.on('cull') ? 1 : -1} />;
      })}
      <Lbl at="cull" d={50} x={1260} y={290} c={P.prob} s={44} mono>16 → 8</Lbl>
      <Lbl at="need" x={180} y={900} c={C.dim} s={28}>one function needs all 2^d examples</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0803 How many are left? (pause beat 3)
const EX3: [number, number][] = [[1, 0], [2, 1], [0, 0]];
export const S0803: React.FC = () => {
  const S = useS();
  const rem = removalStep(EX3);
  const step = S.on('ans') ? Math.min(3, Math.floor((S.f - S.at('ans')) / 24) + 1) : 0;
  const counts = [16, 8, 4, 2];
  return (
    <>
      <H color={C.amber}>Your turn</H>
      <Ring x={1740} y={190} />
      <RowLabels />
      <div style={{position: 'absolute', left: 180, top: 270, display: 'flex', gap: 20}}>
        {EX3.map(([r, o], i) => (
          <div key={i} style={{width: 260, height: 70, borderRadius: 14, border: `3px solid ${C.gold}`, background: i < step ? rgba(C.gold, 0.12) : rgba(C.slate, 0.25), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{i < step ? `x=${INPUTS[r]} → ${o}` : '?'}</div>
        ))}
        <T s={44} w={800} mono c={P.prob} style={{marginLeft: 30, alignSelf: 'center'}}>{counts[step]}</T>
      </div>
      {CARD_BITS.map((_, k) => {
        const gone = rem[k] < step;
        return <Card key={k} k={k} x={cardX(k)} y={CY + (gone ? 200 : 0)} o={gone ? 0.08 : 1} glowRow={S.on('left') && !gone ? 3 : -1} />;
      })}
      <Lbl at="ans" x={180} y={900} c={C.text} s={30}>each example halves the candidates: 16 → 8 → 4 → 2</Lbl>
      <Lbl at="left" x={180} y={950} c={P.prob} s={26}>only x = 11 is still unknown</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0804 Inductive bias
const consistent = (k: number): Rect => [lerp(G_RECT[0], S_RECT[0], rnd('a' + k)), lerp(S_RECT[1], G_RECT[1], rnd('b' + k)), lerp(G_RECT[2], S_RECT[2], rnd('c' + k)), lerp(S_RECT[3], G_RECT[3], rnd('d' + k))];
export const S0804: React.FC = () => {
  const S = useS();
  const pl: Plot = {x: 160, y: 300, w: 520, h: 520};
  const one = S.ease('margin', 24, 10);
  const rp: Plot = {x: 1060, y: 300, w: 520, h: 520};
  const many = 1 - S.ease('reg', 24, 30);
  const xs = REG_X.map(x => (x + 1) * 50), ys = REG_Y.map(y => (y + 0.8) * 30);
  const lin = polyfit(xs, ys, 1);
  return (
    <>
      <H color={P.hyp}>Inductive bias</H>
      <Svg>
        <Axes p={pl} xl="" yl="" />
        {Array.from({length: 26}, (_, k) => <RectU key={k} p={pl} r={consistent(k)} w={2} o={0.18 * (1 - one)} />)}
        {S.on('margin') ? <RectU p={pl} r={H_RECT} w={5} fill={0.08} o={one} /> : null}
        <PlanePts p={pl} s={0.8} />
        {S.on('reg') ? <>
          <Axes p={rp} xl="" yl="" />
          {Array.from({length: 14}, (_, k) => { const b = lin[1] + (rnd('lb' + k) - 0.5) * 0.4, a = lin[0] + (rnd('la' + k) - 0.5) * 18; return <line key={k} x1={px(rp, 0)} y1={py(rp, a)} x2={px(rp, 100)} y2={py(rp, a + b * 100)} stroke={P.hyp} strokeWidth={2} opacity={0.3 * many} />; })}
          <line x1={px(rp, 0)} y1={py(rp, lin[0])} x2={px(rp, 100)} y2={py(rp, lin[0] + lin[1] * 100)} stroke={P.hyp} strokeWidth={5} opacity={1 - many} />
          {xs.map((x, i) => <circle key={i} cx={px(rp, x)} cy={py(rp, ys[i])} r={9} fill={P.raw} />)}
        </> : null}
      </Svg>
      <Lbl at="vs" x={160} y={250} c={C.dim} s={26}>data alone: still many</Lbl>
      <div style={{position: 'absolute', left: 160, top: 860, display: 'flex', gap: 14}}>
        {[['rect', 'rectangle'], ['margin', 'largest margin']].map(([c, t]) => S.on(c) ? <span key={c} style={{transform: `translateY(${(1 - S.sp(c)) * -120}px)`, display: 'inline-block'}}><Chip color={P.par} size={28}>{t}</Chip></span> : null)}
      </div>
      <div style={{position: 'absolute', left: 1060, top: 860, display: 'flex', gap: 14}}>
        {S.on('reg') ? [['line', 0], ['least squared error', 30]].map(([t, d]: any) => <span key={t} style={{transform: `translateY(${(1 - S.sp('reg', d)) * -120}px)`, display: 'inline-block', opacity: S.lin('reg', 6, d)}}><Chip color={P.par} size={28}>{t}</Chip></span>) : null}
      </div>
      <Lbl at="rect" d={10} x={960} y={950} center c={P.par} s={30}>the inductive bias: assumptions that make learning possible</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0901 Matching complexity (the video's only measuring tape)
const tag = (x: number, y: number, w: number, swing: number, title: string, c: string, child: React.ReactNode) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, transformOrigin: 'top center', transform: `rotate(${swing}deg)`}}>
    <div style={{width: 3, height: 40, margin: '0 auto', background: C.slate}} />
    <div style={{borderRadius: 16, background: C.panel2, border: `3px solid ${c}`, padding: 12}}>{child}<T s={24} w={800} c={c} center style={{marginTop: 6}}>{title}</T></div>
  </div>
);
const miniCurve = (w: number[] | ((x: number) => number), W: number, H: number) => {
  const f = typeof w === 'function' ? w : (x: number) => polyval(w, x);
  let d = ''; for (let x = -0.95; x <= 0.92; x += 0.02) d += (d ? ' L' : 'M') + `${((x + 1.1) / 2.2) * W},${H - ((Math.max(-1, Math.min(2.2, f(x))) + 1) / 3.2) * H}`;
  return d;
};
export const S0901: React.FC = () => {
  const S = useS();
  const tape = S.ease('tape', 24);
  const W = 400, Hh = 230;
  const fits = [FITS[0], polyfit(REG_X, REG_Y, 3), FITS[2]];
  const cues = ['under', 'just', 'over'], titles = ['underfits', 'matches', 'overfits: learns the noise'], cols = [C.gold, P.hyp, P.neg];
  return (
    <>
      <H color={P.hyp}>Matching complexity</H>
      <div style={{position: 'absolute', left: 140, top: 250, width: 1640 * tape, height: 50, overflow: 'hidden', borderRadius: 8, background: 'linear-gradient(90deg, #f2d36b, #e8b83f)'}}>
        {Array.from({length: 60}, (_, i) => <div key={i} style={{position: 'absolute', left: i * 28, top: 0, width: 2, height: i % 5 ? 14 : 26, background: '#4a3b10'}} />)}
        <div style={{position: 'absolute', left: 14, top: 18, fontFamily: FONT, fontWeight: 800, fontSize: 22, color: '#4a3b10'}}>simple</div>
        <div style={{position: 'absolute', right: 14, top: 18, fontFamily: FONT, fontWeight: 800, fontSize: 22, color: '#4a3b10'}}>complex</div>
      </div>
      {fits.map((w, i) => S.on(cues[i]) ? <React.Fragment key={i}>{tag(200 + i * 540, 300, W + 24, 8 * Math.exp(-(S.f - S.at(cues[i])) / 14) * Math.cos((S.f - S.at(cues[i])) / 4), titles[i], cols[i], (
        <svg width={W} height={Hh}>
          <path d={miniCurve(TRUEF, W, Hh)} fill="none" stroke={rgba(P.raw, 0.3)} strokeWidth={2} strokeDasharray="6 6" />
          <path d={miniCurve(w, W, Hh)} fill="none" stroke={cols[i]} strokeWidth={4} />
          {REG_X.map((x, k) => <circle key={k} cx={((x + 1.1) / 2.2) * W} cy={Hh - ((REG_Y[k] + 1) / 3.2) * Hh} r={6} fill={P.raw} />)}
        </svg>
      ))}</React.Fragment> : null)}
      {S.on('rects') ? (
        <svg width={1000} height={260} style={{position: 'absolute', left: 460, top: 720, opacity: S.lin('rects', 10)}}>
          <rect x={60} y={40} width={180} height={150} rx={4} fill="none" stroke={P.hyp} strokeWidth={4} />
          <rect x={560} y={30} width={110} height={90} rx={4} fill="none" stroke={P.neg} strokeWidth={4} transform={`translate(${6 * Math.sin(S.f / 9)} 0)`} />
          <rect x={650} y={110} width={120} height={100} rx={4} fill="none" stroke={P.neg} strokeWidth={4} transform={`translate(0 ${6 * Math.cos(S.f / 11)})`} />
          {Array.from({length: 9}, (_, k) => [<circle key={'a' + k} cx={80 + rnd('ra' + k) * 140} cy={60 + rnd('rb' + k) * 110} r={6} fill={P.pos} />, <circle key={'b' + k} cx={580 + rnd('ra' + k) * 170} cy={50 + rnd('rb' + k) * 140} r={6} fill={P.pos} />])}
          <text x={60} y={240} fill={P.hyp} fontFamily={FONT} fontWeight={700} fontSize={24}>one rectangle on one-rectangle data</text>
          <text x={560} y={250} fill={P.neg} fontFamily={FONT} fontWeight={700} fontSize={24}>two rectangles: wandering</text>
        </svg>
      ) : null}
      <Illus x={1600} y={210} o={S.lin('under', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0902 The triple trade-off (U-curves, computed)
export const S0902: React.FC = () => {
  const S = useS();
  const pl = {x: 260, y: 300, w: 820, h: 520};
  const ymax = 0.12;
  const X = (o: number) => pl.x + ((o - 1) / 7) * pl.w, Y = (e: number) => pl.y + pl.h - (Math.min(e, ymax) / ymax) * pl.h;
  const line = (arr: {o: number; train: number; val: number}[], key: 'train' | 'val', p: number) => arr.filter(a => a.o <= 1 + 7 * p).map((a, i) => `${i ? 'L' : 'M'}${X(a.o)},${Y(a[key])}`).join(' ');
  const draw = S.ease('u', 40), more = S.ease('more', 40);
  const [U12, U40] = UCURVES;
  const best = U12.reduce((b, a) => (a.val < b.val ? a : b));
  return (
    <>
      <H color={P.hyp}>The triple trade-off</H>
      <Svg>
        <line x1={pl.x} y1={pl.y + pl.h} x2={pl.x + pl.w} y2={pl.y + pl.h} stroke={C.dim} strokeWidth={4} />
        <line x1={pl.x} y1={pl.y} x2={pl.x} y2={pl.y + pl.h} stroke={C.dim} strokeWidth={4} />
        {[1, 2, 3, 4, 5, 6, 7, 8].map(o => <text key={o} x={X(o)} y={pl.y + pl.h + 36} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{o}</text>)}
        <text x={pl.x + pl.w} y={pl.y + pl.h + 76} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>complexity (polynomial order)</text>
        <text x={pl.x + 10} y={pl.y - 16} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>error</text>
        <path d={line(U12, 'train', draw)} fill="none" stroke={P.hyp} strokeWidth={5} opacity={1 - 0.6 * more} />
        <path d={line(U12, 'val', draw)} fill="none" stroke={P.neg} strokeWidth={5} opacity={1 - 0.6 * more} />
        {draw >= 1 ? <circle cx={X(best.o)} cy={Y(best.val)} r={12} fill="none" stroke={C.gold} strokeWidth={4} opacity={1 - 0.6 * more} /> : null}
        {more > 0 ? <path d={line(U40, 'val', more)} fill="none" stroke={P.neg} strokeWidth={5} strokeDasharray="12 8" /> : null}
        {more > 0 ? <path d={line(U40, 'train', more)} fill="none" stroke={P.hyp} strokeWidth={5} strokeDasharray="12 8" /> : null}
      </Svg>
      {S.on('more') ? (
        <div style={{position: 'absolute', left: 1180, top: 560, width: 300, height: 220, borderRadius: 16, border: `2px solid ${C.line}`, background: rgba(C.panel2, 0.8), overflow: 'hidden'}}>
          {Array.from({length: 40}, (_, k) => { const t0 = k * 1.2, q = interpolate(S.f - S.at('more'), [t0, t0 + 14], [0, 1], CL); return <div key={k} style={{position: 'absolute', left: 14 + rnd('mx' + k) * 270, top: lerp(-20, 30 + rnd('my' + k) * 170, q), width: 10, height: 10, borderRadius: 5, background: P.raw, opacity: q}} />; })}
          <T s={20} w={700} c={C.dim} style={{position: 'absolute', left: 12, bottom: 8}}>12 → 40 training points</T>
        </div>
      ) : null}
      <Lbl at="u" d={10} x={1180} y={320} c={P.hyp} s={28}>training error: keeps falling</Lbl>
      <Lbl at="u" d={30} x={1180} y={366} c={P.neg} s={28}>error on new examples: a U</Lbl>
      <Lbl at="more" d={30} x={1180} y={440} c={C.text} s={26}>more data: lower, flatter (dashed)</Lbl>
      <Lbl at="more" d={50} x={1180} y={480} c={C.dim} s={24}>helps, up to a point</Lbl>
      <Lbl at="u" d={50} x={260} y={900} c={C.dim} s={24}>complexity · data · error on new examples</Lbl>
      <Illus x={1600} y={900} t="illustrative data · computed fits" o={S.lin('u', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0903 Validation and test (the video's only card deck)
const PILES = [{t: 'training', c: P.hyp, n: 18}, {t: 'validation', c: C.gold, n: 6}, {t: 'test', c: C.violet, n: 6}];
export const S0903: React.FC = () => {
  const S = useS();
  const cut = S.ease('cut', 30);
  const shuffles = S.on('shuffle') ? Math.min(5, Math.floor((S.f - S.at('shuffle')) / 22) + 1) : 0;
  const ph = S.on('shuffle') ? ((S.f - S.at('shuffle')) % 22) / 22 : 0;
  const errDots = Array.from({length: shuffles}, (_, k) => 0.42 + (rnd('ed' + k) - 0.5) * 0.12);
  return (
    <>
      <H color={C.gold}>Validation and test</H>
      {PILES.map((p, i) => Array.from({length: Math.min(p.n, 8)}, (_, k) => {
        const x0 = 220 + k * 2, y0 = 320 - k * 2;
        const x1 = 220 + i * 260 + k * 2, y1 = 320 - k * 2;
        const arc = S.on('shuffle') && ph < 0.8 ? Math.sin(ph / 0.8 * Math.PI) * (k % 2 ? -80 : 80) : 0;
        return <div key={i + '_' + k} style={{position: 'absolute', left: lerp(x0, x1, cut) + arc * 0.3, top: lerp(y0, y1, cut) - Math.abs(arc), width: 160, height: 220, borderRadius: 14, background: C.panel2, border: `3px solid ${cut > 0.5 ? p.c : C.slate}`, boxShadow: '0 6px 16px rgba(0,0,0,0.4)'}} />;
      }))}
      {PILES.map((p, i) => <Lbl key={p.t} at="cut" d={20} x={300 + i * 260} y={560} center c={p.c} s={26}>{p.t}</Lbl>)}
      {S.on('course') ? [['🧑‍🏫', 'worked examples'], ['📝', 'exams'], ['💼', 'later, at work']].map(([ic, t], i) => (
        <div key={i} style={{position: 'absolute', left: 230 + i * 260, top: 610, width: 150, textAlign: 'center', opacity: S.lin('course', 10, i * 8)}}>
          <svg width={110} height={80} style={{display: 'block', margin: '0 auto'}}>
            {i === 0 ? <><rect x={10} y={8} width={90} height={58} rx={6} fill="#1f3b2c" stroke={C.slate} strokeWidth={4} /><path d="M24,48 Q40,22 56,40 T88,26" fill="none" stroke="#e8f0e8" strokeWidth={3} /></> : null}
            {i === 1 ? <><rect x={30} y={4} width={52} height={70} rx={4} fill="#eef1f8" /><line x1={38} y1={20} x2={74} y2={20} stroke="#8b93b0" strokeWidth={3} /><line x1={38} y1={34} x2={74} y2={34} stroke="#8b93b0" strokeWidth={3} /><line x1={38} y1={48} x2={64} y2={48} stroke="#8b93b0" strokeWidth={3} /></> : null}
            {i === 2 ? <><rect x={10} y={40} width={90} height={10} rx={3} fill={C.slate} /><line x1={20} y1={50} x2={20} y2={76} stroke={C.slate} strokeWidth={5} /><line x1={90} y1={50} x2={90} y2={76} stroke={C.slate} strokeWidth={5} /><rect x={36} y={14} width={38} height={26} rx={3} fill={rgba(C.blue, 0.5)} stroke={C.blue} strokeWidth={3} /></> : null}
          </svg>
          <T s={22} w={700} c={C.dim} center>{t}</T>
          <span style={{display: 'none'}}>{ic}</span>
        </div>
      )) : null}
      {S.on('exam') ? (
        <div style={{position: 'absolute', left: 1080, top: 300, width: 680, opacity: S.lin('exam', 10)}}>
          <div style={{position: 'relative', width: 260, height: 320, borderRadius: 10, background: '#eef1f8', padding: 20, boxSizing: 'border-box'}}>
            <T s={22} w={800} c="#1a2140">EXAM</T>
            {[0, 1, 2, 3].map(i => <div key={i} style={{height: 8, borderRadius: 4, background: '#c5cbe0', marginTop: 18, width: `${90 - i * 10}%`}} />)}
            <div style={{position: 'absolute', right: 14, top: 14, transform: 'rotate(-12deg)', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: P.neg, border: `3px solid ${P.neg}`, borderRadius: 8, padding: '0 8px'}}>{S.on('exam', 26) ? '2026' : '2025'}</div>
          </div>
          <div style={{position: 'absolute', left: 300, top: 120}}><T s={26} w={700} c={P.neg}>same questions again →</T><T s={26} w={700} c={C.dim}>a student memorizes the answers</T></div>
        </div>
      ) : null}
      {S.on('shuffle') ? (
        <div style={{position: 'absolute', left: 1080, top: 720, width: 700}}>
          <svg width={700} height={130}>
            <rect x={0} y={30} width={700} height={60} rx={10} fill={rgba(C.slate, 0.1)} />
            <rect x={0.36 * 700} y={30} width={0.12 * 700} height={60} fill={rgba(C.gold, 0.25)} />
            {errDots.map((e, k) => <circle key={k} cx={e * 700} cy={60} r={11} fill={C.gold} />)}
          </svg>
          <T s={24} w={700} c={C.gold}>the usual wobble: {shuffles} splits</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1001 Model, loss, optimization (the only contour map)
export const S1001: React.FC = () => {
  const S = useS();
  const W = 420, Hh = 300;
  const basinA = [0.68, 0.62], basinB = [0.26, 0.32];
  const roll = S.ease('opt', 50, 12);
  const ball = [lerp(0.18, basinA[0], roll), lerp(0.85, basinA[1], roll)], ghost = [lerp(0.08, basinB[0], roll), lerp(0.08, basinB[1], roll)];
  const land = (
    <div style={{position: 'relative', width: W, height: Hh, background: `radial-gradient(120px 90px at ${basinA[0] * 100}% ${basinA[1] * 100}%, #0b2a36, transparent), radial-gradient(70px 60px at ${basinB[0] * 100}% ${basinB[1] * 100}%, #123241, transparent), #1b2944`}} />
  );
  const fill = [
    S.on('model') ? <div key="m" style={{padding: 20}}><div style={{display: 'flex', gap: 14, opacity: S.lin('model', 10)}}>
      <svg width={70} height={70}><rect x={8} y={14} width={54} height={42} rx={4} fill={rgba(P.hyp, 0.2)} stroke={P.hyp} strokeWidth={4} transform={`translate(0 ${(1 - S.sp('model', 6)) * -60})`} /></svg>
      <svg width={70} height={70} opacity={0.5}><line x1={6} y1={60} x2={64} y2={12} stroke={C.slate} strokeWidth={4} /></svg>
      <svg width={70} height={70} opacity={0.5}><path d="M4,60 Q30,-10 66,50" fill="none" stroke={C.slate} strokeWidth={4} /></svg>
    </div><T s={34} w={700} mono style={{marginTop: 30}}>g(x | θ)</T><T s={22} w={600} c={C.dim}>the hypothesis class; θ picks one</T></div> : null,
    S.on('loss') ? <div key="l" style={{padding: 20, opacity: S.lin('loss', 10)}}>
      <svg width={300} height={150}><path d="M30,130 A120,120 0 0 1 270,130" fill="none" stroke={C.line} strokeWidth={14} /><line x1={150} y1={130} x2={150 + 100 * Math.cos(Math.PI * (1 - 0.3 * S.ease('loss', 30, 8)))} y2={130 - 100 * Math.sin(Math.PI * (1 - 0.3 * S.ease('loss', 30, 8)))} stroke={P.neg} strokeWidth={6} strokeLinecap="round" /></svg>
      <T s={30} w={700} mono>L(r, g(x|θ))</T><T s={22} w={600} c={C.dim}>how far off, summed</T></div> : null,
    S.on('opt') ? <div key="o" style={{position: 'absolute', inset: 0, opacity: S.lin('opt', 10)}}>
      <Fx w={W} h={Hh} effects={[contourLines({lineColor: '#7fd8ff', lineWidth: 1.6, spacing: 18, scale: 150, seed: 7, opacity: 0.7})]}>{land}</Fx>
      <svg width={W} height={Hh} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={basinA[0] * W} cy={basinA[1] * Hh} r={6} fill={P.pos} /><circle cx={basinB[0] * W} cy={basinB[1] * Hh} r={6} fill={C.gold} />
        <circle cx={ball[0] * W} cy={ball[1] * Hh} r={14} fill={C.text} />
        <circle cx={ghost[0] * W} cy={ghost[1] * Hh} r={14} fill="none" stroke={C.text} strokeWidth={3} strokeDasharray="5 4" />
      </svg>
      <T s={20} w={700} c={C.dim} style={{position: 'absolute', left: 10, bottom: 6}}>θ* = arg min E(θ|X) · illustration</T>
    </div> : null,
  ];
  return (
    <>
      <H color={P.hyp}>Model, loss, optimization</H>
      <In at="panel" x={0} y={0} from="fade"><Sockets x={280} y={380} fill={fill} lit={[S.on('model') ? 0 : -1, S.on('loss') ? 1 : -1, S.on('opt') ? 2 : -1]} /></In>
      <In at="panel" x={280} y={270} w={1400}><div style={{display: 'flex', gap: 16, alignItems: 'center'}}><Chip color={C.slate} size={26}>iid sample</Chip><T s={24} w={600} c={C.dim}>outputs: 0/1 · one of K · a real number</T></div></In>
      <Lbl at="opt" d={50} x={1120} y={760} c={C.dim} s={24}>one best answer, or local ones</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S1002 What has to hold (padlocks)
const ALGS: [string, string, string][] = [['rectangle', '0/1 count', 'search S → G'], ['line', 'squared error', 'closed form'], ['curve', 'absolute error', 'iterative descent']];
export const S1002: React.FC = () => {
  const S = useS();
  const locks = [S.ease('locks', 14, 0), S.ease('locks', 14, 26), S.ease('locks', 14, 52)];
  const ai = S.on('carousel') ? Math.min(2, Math.floor((S.f - S.at('carousel')) / 30)) : -1;
  return (
    <>
      <H color={P.hyp}>What has to hold</H>
      <Sockets x={280} y={360} locks={locks.map(l => (l >= 1 ? 1 : l))} lit={locks.map((l, i) => (l >= 1 ? i : -1))} fill={ai >= 0 ? ALGS[ai].map((t, i) => <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}><T s={34} w={700} center c={ai === i || true ? C.text : C.dim}>{t}</T></div>) : []} />
      {['enough capacity', 'enough data', 'a good optimizer'].map((t, i) => <Lbl key={t} at="locks" d={i * 26 + 10} x={280 + i * 463} y={720} c={P.pos} s={28}>{t}</Lbl>)}
      {ai >= 0 ? <Lbl at="carousel" x={960} y={820} center c={C.text} s={32}>{`learner ${'ABC'[ai]}: learners differ in these three`}</Lbl> : null}
      <Illus x={1620} y={820} o={S.lin('carousel', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S1101 Back to the survey (the video's only shine)
export const S1101: React.FC = () => {
  const S = useS();
  const pl: Plot = {x: 260, y: 270, w: 560, h: 560};
  const collapse = S.ease('pick', 40, 20);
  const lit = [0, 1, 2].filter(i => S.on('pick', i * 12));
  const newPt = {x: 54, y: 57};
  const sh = S.on('line') ? interpolate(S.f, [S.at('line', 20), S.at('line', 70)], [0, 1], CL) : 0;
  return (
    <>
      <Svg>
        <Axes p={pl} xl="" yl="" />
        {Array.from({length: 40}, (_, k) => <RectU key={k} p={pl} r={consistent(k + 3)} w={2} o={0.14 * (1 - collapse)} />)}
        {S.on('pick') ? <Handled p={pl} r={H_RECT} labels={false} o={collapse} fill={0.1} /> : null}
        <PlanePts p={pl} s={0.9} />
        {S.on('new') ? <g opacity={S.lin('new', 10)}><circle cx={px(pl, newPt.x)} cy={py(pl, newPt.y)} r={18} fill="none" stroke={C.text} strokeWidth={4} /><text x={px(pl, newPt.x) + 24} y={py(pl, newPt.y) - 14} fill={P.pos} fontFamily={FONT} fontWeight={800} fontSize={36}>✓</text></g> : null}
      </Svg>
      <Lbl at="back" x={290} y={222} c={C.dim} s={26}>the surveyed cars: infinitely many rectangles fit</Lbl>
      <div style={{position: 'absolute', left: 960, top: 330, display: 'flex', flexDirection: 'column', gap: 16}}>
        {['shape: the inductive bias', 'counted mistakes: the loss', 'searched: the optimization'].map((t, i) => <div key={t} style={{padding: '14px 22px', borderRadius: 16, border: `3px solid ${lit.includes(i) ? P.hyp : C.line}`, background: lit.includes(i) ? rgba(P.hyp, 0.12) : rgba(C.panel2, 0.6), fontFamily: FONT, fontWeight: 700, fontSize: 28, color: lit.includes(i) ? C.text : C.dim, opacity: S.lin('back', 10, i * 6)}}>{t}</div>)}
      </div>
      <Lbl at="new" d={14} x={960} y={620} c={P.pos} s={28}>then checked on a car it never saw</Lbl>
      {S.on('line') ? (
        <div style={{position: 'absolute', left: 160, top: 870, opacity: S.lin('line', 12)}}>
          <Fx w={1600} h={140} effects={sh > 0 && sh < 1 ? [shine({progress: sh, angle: 20, haloIntensity: 0.45, coreIntensity: 0.6, coreSigma: 50, haloSigma: 160})] : []}>
            <div style={{width: 1600, height: 140, display: 'flex', flexDirection: 'column', justifyContent: 'center', borderRadius: 24, background: '#151c36', border: `3px solid ${rgba(P.hyp, 0.6)}`, boxSizing: 'border-box'}}>
              <T s={38} w={800} center>Many hypotheses fit the examples.</T>
              <T s={34} w={700} center c={P.hyp}>Learning picks one with an assumption you choose, and checks it on data it never saw.</T>
            </div>
          </Fx>
        </div>
      ) : null}
    </>
  );
};
