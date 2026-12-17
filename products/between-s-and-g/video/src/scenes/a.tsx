// Chapters 0 to 2: cold open; a class as a rectangle; many right answers.
import React from 'react';
import {interpolate} from 'remotion';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Chip, Ring, rgba, useS, CL} from '../kit';
import {P, Illus, Lbl, lerp, rnd, ck, PLANE, px, py, Axes, Mark, RectU, Handled, CARS, PlanePts, S_RECT, G_RECT, H_RECT, C_TRUE, H_MISS, Plot, Rect, bbox} from './_shared';

// ---------------------------------------------------------------- car silhouettes (illustration)
const CAR_SHAPES = [
  'M20,70 L40,40 Q50,30 80,30 L170,30 Q190,30 200,45 L215,60 Q230,62 230,75 L230,85 L20,85 Z', // estate
  'M15,78 L55,50 Q70,42 110,40 L150,42 Q180,48 205,66 L230,72 L230,85 L15,85 Z',                // sports
  'M20,85 L20,45 Q22,25 50,25 L180,25 Q205,25 215,50 L230,62 L230,85 Z',                         // van
  'M18,75 L45,48 Q58,36 95,36 L160,36 Q180,38 195,52 L225,62 L228,85 L18,85 Z',                  // sedan
];
const Car: React.FC<{k: number; c?: string; w?: number}> = ({k, c = C.slate, w = 250}) => (
  <svg width={w} height={w * 0.42} viewBox="0 0 250 105">
    <path d={CAR_SHAPES[k % 4]} fill={rgba(c, 0.22)} stroke={c} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={65} cy={88} r={15} fill={C.bg} stroke={c} strokeWidth={5} /><circle cx={185} cy={88} r={15} fill={C.bg} stroke={c} strokeWidth={5} />
  </svg>
);
const Thumb: React.FC<{up: boolean; o?: number}> = ({up, o = 1}) => (
  <svg width={46} height={46} viewBox="0 0 46 46" style={{opacity: o, transform: `rotate(${up ? 0 : 180}deg)`}}>
    <circle cx={23} cy={23} r={21} fill={rgba(P.hum, 0.18)} stroke={P.hum} strokeWidth={3} />
    <path d="M15,30 L15,21 L20,21 L25,11 Q28,10 28,14 L27,19 L33,19 Q35,20 34,23 L32,30 Z" fill={P.hum} />
  </svg>
);
const SURVEY = [0, 1, 2, 3, 0, 2, 1, 3]; // car shapes shown
const SURVEY_PT = [0, 8, 1, 9, 4, 11, 2, 12]; // which plane points they become
export const SmallPlane: Plot = {x: 1150, y: 300, w: 540, h: 540};

// ---------------------------------------------------------------- S0001 A survey of cars
export const S0001: React.FC = () => {
  const S = useS();
  const per = Math.max(10, (S.at('flip') - S.at('show')) / 4);
  const showIdx = Math.min(3, Math.floor(Math.max(0, S.f - S.at('show')) / per));
  const flipping = S.on('flip');
  const k = flipping ? Math.min(7, Math.floor((S.f - S.at('flip')) / 14)) : showIdx;
  const t = flipping ? ((S.f - S.at('flip')) % 14) / 14 : 0;
  const pt = CARS[SURVEY_PT[k]];
  const flipX = flipping ? Math.abs(Math.cos(Math.min(1, t * 2) * Math.PI)) : 1;
  const showBack = flipping && t > 0.25;
  const vote = (i: number) => (rnd('v' + k + '_' + i) < (pt.pos ? 0.8 : 0.2));
  return (
    <>
      <In at="show" x={140} y={260} w={820} h={470} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 22, border: `10px solid #2a3150`, background: '#0b1024', boxShadow: '0 0 60px rgba(120,160,255,0.12)'}} />
        <div style={{position: 'absolute', left: 170, top: 60, width: 480, height: 300, borderRadius: 16, background: showBack ? rgba(pt.pos ? P.pos : P.neg, 0.18) : '#eef1f8', transform: `scaleX(${flipX})`, display: 'flex', alignItems: 'center', justifyContent: 'center', border: showBack ? `4px solid ${pt.pos ? P.pos : P.neg}` : 'none'}}>
          {showBack ? <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 200, color: pt.pos ? P.pos : P.neg, lineHeight: 1}}>{pt.pos ? '+' : '−'}</span> : <Car k={SURVEY[k]} c="#4a5578" w={380} />}
        </div>
        <div style={{position: 'absolute', left: 200, top: 385, display: 'flex', gap: 30}}>{[0, 1, 2, 3, 4].map(i => <Thumb key={i} up={vote(i)} o={S.lin('show', 10, 10)} />)}</div>
      </In>
      <Illus x={140} y={220} o={S.lin('show', 10)} />
      <Svg>
        {S.on('flip') ? <Axes p={SmallPlane} xl="" yl="" o={S.lin('flip', 10)} /> : null}
        {SURVEY_PT.map((pi, i) => {
          if (!S.on('flip', i * 14 + 10)) return null;
          const q = S.ease('flip', 12, i * 14 + 8);
          const c = CARS[pi];
          return <Mark key={i} x={lerp(550, px(SmallPlane, c.x), q)} y={lerp(500, py(SmallPlane, c.y), q)} pos={c.pos} s={lerp(3, 1, q)} />;
        })}
      </Svg>
      <Lbl at="flip" d={10} x={1150} y={250} c={P.pos} s={28}>+ positive examples</Lbl>
      <Lbl at="flip" d={24} x={1460} y={250} c={P.neg} s={28}>− negative examples</Lbl>
      <In at="drop" x={160} y={800} w={1600}><T s={32} w={700}>a description every <span style={{color: P.pos}}>+</span> fits and no <span style={{color: P.neg}}>−</span> fits</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0002 Too many answers
const consistent = (k: number): Rect => [lerp(G_RECT[0], S_RECT[0], rnd('a' + k)), lerp(S_RECT[1], G_RECT[1], rnd('b' + k)), lerp(G_RECT[2], S_RECT[2], rnd('c' + k)), lerp(S_RECT[3], G_RECT[3], rnd('d' + k))];
export const S0002: React.FC = () => {
  const S = useS();
  const n = S.on('pile') ? Math.min(60, Math.floor((S.f - S.at('pile')) / 3)) : 0;
  const titleP = S.sp('title');
  return (
    <>
      <Svg>
        <Axes p={PLANE} />
        {Array.from({length: n}, (_, k) => <RectU key={k} p={PLANE} r={consistent(k)} w={3} o={0.14} />)}
        <PlanePts />
      </Svg>
      <div style={{position: 'absolute', left: 1000, top: 300}}>
        <T s={30} w={700} c={C.dim}>fits:</T>
        <T s={110} w={800} mono c={P.hyp}>{S.on('inf') ? '∞' : n}</T>
      </div>
      {S.on('title') ? (
        <div style={{position: 'absolute', left: 960 - 520, top: 380, width: 1040, opacity: Math.min(1, titleP * 1.5), transform: `translateY(${(1 - titleP) * 30}px)`, padding: '30px 50px', boxSizing: 'border-box', borderRadius: 30, background: rgba(C.bg, 0.9), border: `3px solid ${P.hyp}`, boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
          <T s={100} w={800} center lh={1.05}>Between S and G</T>
          <T s={32} w={500} c={C.dim} center style={{marginTop: 12}}>what learning adds to the examples</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0101 Two numbers per car
const FEATURES = ['price', 'engine power', 'seats', 'colour', 'doors', 'boot size', 'brand'];
export const S0101: React.FC = () => {
  const S = useS();
  const dim = S.ease('dim', 26);
  const axes = S.ease('axes', 24);
  const collapse = S.ease('point', 20);
  const car = {x: 55, y: 50};
  return (
    <>
      <H color={P.raw}>Two numbers per car</H>
      <Svg>{S.on('axes') ? <Axes p={PLANE} xl="x₁: price" yl="x₂: engine power" o={axes} /> : null}</Svg>
      {collapse < 1 ? (
        <In at="card" x={1060} y={270} w={600} from="right">
          <div style={{opacity: 1 - collapse, transform: `scale(${1 - 0.8 * collapse})`, transformOrigin: 'left top', padding: 26, borderRadius: 22, background: C.panel2, border: `2px solid ${C.line}`}}>
            <Car k={0} />
            {FEATURES.map((f, i) => {
              const gone = i > 1 ? dim : 0;
              return <div key={f} style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 28, fontWeight: 600, marginTop: 6, opacity: 1 - gone * 0.85, transform: `translateX(${gone * 120}px)`, color: i < 2 ? C.text : C.dim}}><span>{f}</span><span style={{fontFamily: MONO, color: C.dim}}>{['31k', '110 kW', '5', 'grey', '5', '520 l', '—'][i]}</span></div>;
            })}
          </div>
          <Illus x={0} y={-36} />
        </In>
      ) : null}
      <Lbl at="dim" d={20} x={1660} y={560} c={C.dim} s={24}>ignored →</Lbl>
      <Svg>
        {S.on('point') ? <Mark x={lerp(1260, px(PLANE, car.x), collapse)} y={lerp(420, py(PLANE, car.y), collapse)} pos={true} s={lerp(2.5, 1.1, collapse)} /> : null}
        {S.on('rest') ? CARS.map((c, i) => <Mark key={i} x={px(PLANE, c.x)} y={py(PLANE, c.y)} pos={c.pos} o={S.lin('rest', 8, i * 1.5)} />) : null}
      </Svg>
      {S.on('point') ? <div style={{position: 'absolute', left: px(PLANE, car.x) + 26, top: py(PLANE, car.y) - 54, opacity: S.lin('point', 10, 16)}}><Chip color={P.pos} size={24} mono>r = 1</Chip></div> : null}
      <Lbl at="rest" d={30} x={1000} y={700} c={C.dim} s={26} mono>t = 1 … N</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Guess the shape first
const R12: Rect = [36, 68, 38, 70];
export const S0102: React.FC = () => {
  const S = useS();
  const bx = S.ease('bars', 20), by = S.ease('bars', 20, 10);
  const band = S.ease('cross', 24);
  const hp = S.lin('handles', 12);
  const x0 = px(PLANE, R12[0]), x1 = px(PLANE, R12[1]), y0 = py(PLANE, R12[2]), y1 = py(PLANE, R12[3]);
  return (
    <>
      <H color={P.hyp}>Guess the shape first</H>
      <In at="bubble" x={1000} y={260} w={760}>
        <div style={{padding: '18px 26px', borderRadius: '22px 22px 22px 4px', background: rgba(P.hum, 0.14), border: `2.5px solid ${P.hum}`}}>
          <T s={32} w={600}>“price in some range,<br />and power in some range”</T>
        </div>
      </In>
      <Svg>
        <Axes p={PLANE} />
        <PlanePts o={0.5} />
        {S.on('bars') ? <>
          <rect x={x0} y={PLANE.y + PLANE.h - 10} width={(x1 - x0) * bx} height={20} rx={6} fill={P.par} />
          <rect x={PLANE.x - 10} y={y0 - (y0 - y1) * by} width={20} height={(y0 - y1) * by} rx={6} fill={P.par} />
        </> : null}
        {band > 0 ? <>
          <rect x={x0} y={PLANE.y + PLANE.h - PLANE.h * band} width={x1 - x0} height={PLANE.h * band} fill={rgba(P.par, 0.1)} />
          <rect x={PLANE.x} y={y1} width={PLANE.w * band} height={y0 - y1} fill={rgba(P.par, 0.1)} />
          <rect x={x0} y={y1} width={x1 - x0} height={y0 - y1} fill={rgba(P.hyp, 0.22 * band)} stroke={P.hyp} strokeWidth={4 * band} rx={4} />
        </> : null}
        {hp > 0 ? <Handled p={PLANE} r={R12} o={hp} fill={0.12} /> : null}
      </Svg>
      <Lbl at="cross" d={14} x={1000} y={470} c={C.text} s={30} mono>p₁ ≤ price ≤ p₂ AND e₁ ≤ power ≤ e₂</Lbl>
      <Lbl at="handles" d={8} x={1000} y={540} c={P.par} s={30}>four numbers: the parameters</Lbl>
      <Lbl at="handles" d={20} x={1000} y={590} c={P.hyp} s={26}>hypothesis class H: all rectangles</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0103 Counting mistakes (the video's only tally)
export const S0103: React.FC = () => {
  const S = useS();
  const cO = S.lin('c', 12) * (1 - 0.85 * S.lin('tally', 16, 30));
  const fn = CARS[0], fp = CARS[9];
  const marks = (S.on('tally') ? 1 : 0) + (S.on('tally', 14) ? 1 : 0);
  return (
    <>
      <H color={P.neg}>Counting mistakes</H>
      <Svg>
        <Axes p={PLANE} />
        <RectU p={PLANE} r={C_TRUE} c={P.truth} dash w={3} o={cO} />
        <Handled p={PLANE} r={H_MISS} labels={false} fill={0.08} />
        <PlanePts only={(c, i) => (i === 0 || i === 9 ? 1 : S.on('fn') ? 0.45 : 1)} />
        {S.on('fn') ? <circle cx={px(PLANE, fn.x)} cy={py(PLANE, fn.y)} r={26} fill="none" stroke={P.neg} strokeWidth={4} opacity={S.lin('fn', 8)} /> : null}
        {S.on('fp') ? <circle cx={px(PLANE, fp.x)} cy={py(PLANE, fp.y)} r={26} fill="none" stroke={P.neg} strokeWidth={4} opacity={S.lin('fp', 8)} /> : null}
      </Svg>
      <Lbl at="c" x={px(PLANE, C_TRUE[0])} y={py(PLANE, C_TRUE[3]) - 40} c={P.truth} s={22}>C, the true class (unknown, illustration)</Lbl>
      <Lbl at="fn" d={6} x={px(PLANE, fn.x) - 220} y={py(PLANE, fn.y) + 30} c={P.neg} s={26}>false negative</Lbl>
      <Lbl at="fp" d={6} x={px(PLANE, fp.x) + 30} y={py(PLANE, fp.y) - 60} c={P.neg} s={26}>false positive</Lbl>
      <In at="tally" x={1150} y={330} w={560}>
        <T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>empirical error</T>
        <svg width={300} height={140} style={{marginTop: 14}}>
          {Array.from({length: marks}, (_, i) => <line key={i} x1={30 + i * 34} y1={20} x2={30 + i * 34} y2={120} stroke={P.neg} strokeWidth={9} strokeLinecap="round" />)}
        </svg>
        <T s={30} w={700}>count the mistakes: {marks}</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0201 From tightest to loosest
const hatch = (id: string, c: string) => (
  <pattern id={id} width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1={0} y1={0} x2={0} y2={14} stroke={rgba(c, 0.5)} strokeWidth={3} /></pattern>
);
const Band: React.FC<{p: Plot; outer: Rect; inner: Rect; o: number}> = ({p, outer, inner, o}) => (
  <path fillRule="evenodd" opacity={o} fill="url(#vsh)" d={`M${px(p, outer[0])},${py(p, outer[2])} H${px(p, outer[1])} V${py(p, outer[3])} H${px(p, outer[0])} Z M${px(p, inner[0])},${py(p, inner[2])} H${px(p, inner[1])} V${py(p, inner[3])} H${px(p, inner[0])} Z`} />
);
const contact = (from: Rect, to: Rect, q: number, bump: number): Rect => from.map((v, i) => lerp(v, to[i], q) + (q >= 1 ? 0 : 0) + bump * 0) as Rect;
export const S0201: React.FC = () => {
  const S = useS();
  const wrap = S.ease('s', 34), grow = S.ease('g', 34);
  const BIG: Rect = [8, 92, 8, 92];
  const sNow = contact(BIG, S_RECT, wrap, 0);
  const gNow = contact(S_RECT, G_RECT, grow, 0);
  const jit = S.ease('new', 24);
  const S2 = bbox(CARS.filter(c => c.pos).map((c, i) => (i === 0 ? [lerp(c.x, 43, jit), lerp(c.y, 47, jit)] : [c.x, c.y]) as [number, number]));
  const flash = (i: number) => (S.on('g') && !S.on('vs') && [8, 9, 10, 11].includes(i) ? 0.6 + 0.4 * Math.sin(S.f / 3) : 1);
  return (
    <>
      <H color={P.hyp}>From tightest to loosest</H>
      <Svg>
        <defs>{hatch('vsh', P.hyp)}</defs>
        <Axes p={PLANE} />
        {S.on('many') && !S.on('s') ? [1, 2, 3].map(k => <RectU key={k} p={PLANE} r={consistent(k * 7)} w={2} o={0.35 * S.lin('many', 10, k * 6)} />) : null}
        {S.on('vs') ? <Band p={PLANE} outer={G_RECT} inner={jit > 0 ? S2 : S_RECT} o={S.lin('vs', 14)} /> : null}
        {S.on('s') ? <RectU p={PLANE} r={jit > 0 ? S2 : sNow} w={5} fill={0.08} /> : null}
        {S.on('g') ? <RectU p={PLANE} r={gNow} dash w={4} /> : null}
        {CARS.map((c, i) => <Mark key={i} x={px(PLANE, i === 0 ? lerp(c.x, 43, jit) : c.x)} y={py(PLANE, i === 0 ? lerp(c.y, 47, jit) : c.y)} pos={c.pos} o={flash(i)} />)}
      </Svg>
      <Lbl at="many" d={4} x={1000} y={300} c={C.dim} s={28}>infinitely many rectangles fit</Lbl>
      <Lbl at="s" d={30} x={1000} y={380} c={P.hyp} s={34}>S: most specific</Lbl>
      <Lbl at="g" d={30} x={1000} y={440} c={P.hyp} s={34}>G - - most general</Lbl>
      <Lbl at="vs" d={10} x={1000} y={520} c={C.text} s={28}>version space: every rectangle here makes no mistakes</Lbl>
      <Lbl at="new" d={20} x={1000} y={600} c={C.dim} s={24}>a different training set: a different S, G and version space</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0202 The margin, and doubt
const SUPPORT = [0, 5, 6, 7, 8, 9, 10, 11];
export const S0202: React.FC = () => {
  const S = useS();
  const h = S.ease('half', 24);
  const hr = S_RECT.map((v, i) => lerp(v, H_RECT[i], h)) as Rect;
  const dims = S.lin('margin', 12);
  const hover = (i: number) => (S.on('pins') && !SUPPORT.includes(i) ? -26 * Math.sin(Math.min(1, (S.f - S.at('pins', 14 + i)) / 26) * Math.PI) * (S.f > S.at('pins', 14 + i) ? 1 : 0) : 0);
  const newPt = {x: 34, y: 60};
  const dimLine = (x1: number, y1: number, x2: number, y2: number, k: number) => (
    <g key={k} opacity={dims} stroke={P.par} strokeWidth={3}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <line x1={x1 - (y2 - y1 ? 8 : 0)} y1={y1 - (x2 - x1 ? 8 : 0)} x2={x1 + (y2 - y1 ? 8 : 0)} y2={y1 + (x2 - x1 ? 8 : 0)} />
      <line x1={x2 - (y2 - y1 ? 8 : 0)} y1={y2 - (x2 - x1 ? 8 : 0)} x2={x2 + (y2 - y1 ? 8 : 0)} y2={y2 + (x2 - x1 ? 8 : 0)} />
    </g>
  );
  const L = PLANE;
  return (
    <>
      <H color={P.hyp}>The margin, and doubt</H>
      <Svg>
        <defs>{hatch('vsh', P.hyp)}</defs>
        <Axes p={PLANE} />
        <Band p={PLANE} outer={G_RECT} inner={S_RECT} o={0.6} />
        <RectU p={PLANE} r={S_RECT} w={2} o={0.5} />
        <RectU p={PLANE} r={G_RECT} dash w={2} o={0.5} />
        {S.on('half') ? <RectU p={PLANE} r={hr} w={5} fill={0.06} /> : null}
        {S.on('margin') ? [
          dimLine(px(L, 28), py(L, 55), px(L, H_RECT[0]), py(L, 55), 0), dimLine(px(L, H_RECT[0]), py(L, 45), px(L, 40), py(L, 45), 1),
          dimLine(px(L, H_RECT[1]), py(L, 54), px(L, 65), py(L, 54), 2), dimLine(px(L, H_RECT[1]), py(L, 50), px(L, 78), py(L, 50), 3),
          dimLine(px(L, 52), py(L, 30), px(L, 52), py(L, H_RECT[2]), 4), dimLine(px(L, 58), py(L, H_RECT[2]), px(L, 58), py(L, 42), 5),
          dimLine(px(L, 52), py(L, H_RECT[3]), px(L, 52), py(L, 66), 6), dimLine(px(L, 50), py(L, 80), px(L, 50), py(L, H_RECT[3]), 7),
        ] : null}
        {CARS.map((c, i) => <g key={i} transform={`translate(0 ${hover(i)})`}><Mark x={px(L, c.x)} y={py(L, c.y)} pos={c.pos} o={S.on('pins') && !SUPPORT.includes(i) ? 0.55 : 1} /></g>)}
        {S.on('pins') ? SUPPORT.map((i, k) => { const c = CARS[i], q = S.sp('pins', k * 2); return <g key={i} opacity={Math.min(1, q * 1.4)} transform={`translate(${px(L, c.x) + 10} ${py(L, c.y) - 30 - (1 - q) * 30})`}><circle cx={0} cy={0} r={8} fill={C.gold} /><line x1={0} y1={8} x2={-6} y2={22} stroke={C.slate} strokeWidth={3} /></g>; }) : null}
        {S.on('doubt') ? <g opacity={S.lin('doubt', 10)}><circle cx={px(L, newPt.x)} cy={py(L, newPt.y)} r={16} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} /><text x={px(L, newPt.x)} y={py(L, newPt.y) + 10} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={800} fontSize={26}>?</text></g> : null}
        <Arrow x1={px(L, newPt.x) + 24} y1={py(L, newPt.y) - 10} x2={1060} y2={720} at="doubt" d={14} color={P.hum} bend={-60} />
      </Svg>
      <Lbl at="margin" d={10} x={1000} y={320} c={P.par} s={30}>margin: boundary to nearest examples</Lbl>
      <Lbl at="pins" d={10} x={1000} y={380} c={C.gold} s={28}>support: these define it</Lbl>
      <Lbl at="pins" d={40} x={1000} y={426} c={C.dim} s={24}>the rest could be removed: nothing changes</Lbl>
      {S.on('doubt') ? (
        <div style={{position: 'absolute', left: 1080, top: 660, display: 'flex', alignItems: 'center', gap: 18, opacity: S.lin('doubt', 10, 24)}}>
          <svg width={70} height={90}><circle cx={35} cy={24} r={20} fill={rgba(P.hum, 0.3)} stroke={P.hum} strokeWidth={4} /><path d="M8,88 Q8,50 35,50 Q62,50 62,88 Z" fill={rgba(P.hum, 0.3)} stroke={P.hum} strokeWidth={4} /></svg>
          <T s={30} w={700} c={P.hum}>reject: ask a person</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0203 Where should h sit? (pause beat 1, the video's only slider)
export const S0203: React.FC = () => {
  const S = useS();
  const knob = S.on('ans') ? lerp(0.5, 0.08, S.ease('ans', 30)) : 0.5;
  const tx = 1000, tw = 760, ty = 520;
  return (
    <>
      <H color={C.amber}>Your turn</H>
      <Ring x={1740} y={190} />
      <Svg>
        <defs>{hatch('vsh', P.hyp)}</defs>
        <Axes p={PLANE} o={0.6} />
        <Band p={PLANE} outer={G_RECT} inner={S_RECT} o={0.5} />
        <RectU p={PLANE} r={S_RECT} w={5} />
        <RectU p={PLANE} r={G_RECT} dash w={4} />
        <PlanePts o={0.8} />
        <line x1={tx} y1={ty} x2={tx + tw} y2={ty} stroke={C.line} strokeWidth={10} strokeLinecap="round" />
        <circle cx={tx + tw * 0.5} cy={ty} r={14} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="5 5" opacity={S.on('mid') ? S.lin('mid', 10) : 0} />
        <circle cx={tx + tw * knob} cy={ty} r={22} fill={P.hyp} stroke={C.text} strokeWidth={4} />
        <text x={tx} y={ty + 60} fill={P.hyp} fontFamily={FONT} fontWeight={800} fontSize={34}>S</text>
        <text x={tx + tw} y={ty + 60} textAnchor="end" fill={P.hyp} fontFamily={FONT} fontWeight={800} fontSize={34}>G</text>
      </Svg>
      <In at="q" x={1000} y={280} w={780}>
        <T s={32} w={700}>A false positive costs far more than a false negative. Where should h sit?</T>
        <div style={{display: 'flex', gap: 30, marginTop: 20}}>
          <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: P.neg}}>false positive: €€€</span>
          <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>false negative: €</span>
        </div>
      </In>
      <Lbl at="ans" d={20} x={1000} y={620} c={P.hyp} s={30}>nearer S: no false positives (on clean data)</Lbl>
      <Lbl at="g" x={1000} y={670} c={C.dim} s={28}>G: no false negatives, only false positives</Lbl>
      <Lbl at="mid" d={6} x={1000} y={720} c={C.dim} s={26}>equal costs: halfway</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0204 Asking the right questions
export const S0204: React.FC = () => {
  const S = useS();
  const near = {x: 35, y: 50}, qYes = {x: 70, y: 56}, qNo = {x: 50, y: 73};
  const gNear: Rect = [lerp(G_RECT[0], near.x, S.ease('near', 20, 20)), G_RECT[1], G_RECT[2], G_RECT[3]];
  const sNow: Rect = [S_RECT[0], lerp(S_RECT[1], qYes.x, S.ease('yes', 20, 18)), S_RECT[2], S_RECT[3]];
  const gNow: Rect = [gNear[0], gNear[1], gNear[2], lerp(G_RECT[3], qNo.y, S.ease('no', 20, 18))];
  const cursor = S.on('no') ? qNo : S.on('yes') ? qYes : {x: 60, y: 76};
  const bubble = (pt: {x: number; y: number}, t: string, c: string, cue: string) => S.on(cue, 8) ? <div style={{position: 'absolute', left: px(PLANE, pt.x) + 20, top: py(PLANE, pt.y) - 70, padding: '4px 14px', borderRadius: '14px 14px 14px 2px', background: rgba(c, 0.2), border: `2px solid ${c}`, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: c, opacity: S.lin(cue, 8, 8)}}>{t}</div> : null;
  return (
    <>
      <H color={P.hyp}>Asking the right questions</H>
      <Svg>
        <defs>{hatch('vsh', P.hyp)}</defs>
        <Axes p={PLANE} />
        <Band p={PLANE} outer={gNow} inner={sNow} o={0.6} />
        <RectU p={PLANE} r={sNow} w={5} />
        <RectU p={PLANE} r={gNow} dash w={4} />
        <PlanePts />
        {S.on('near') ? <Mark x={px(PLANE, near.x)} y={py(PLANE, near.y)} pos={false} s={1.2} o={S.lin('near', 10)} /> : null}
        {S.on('yes', 8) ? <Mark x={px(PLANE, qYes.x)} y={py(PLANE, qYes.y)} pos={true} s={1.1} /> : null}
        {S.on('no', 8) ? <Mark x={px(PLANE, qNo.x)} y={py(PLANE, qNo.y)} pos={false} s={1.1} /> : null}
        {S.on('ask') ? <g transform={`translate(${lerp(px(PLANE, 60), px(PLANE, cursor.x), 1)} ${py(PLANE, cursor.y)})`} opacity={S.lin('ask', 10)}><path d="M0,0 L0,30 L8,22 L14,36 L20,33 L14,20 L25,20 Z" fill={P.hum} stroke={C.bg} strokeWidth={2} /></g> : null}
      </Svg>
      <Lbl at="near" x={px(PLANE, near.x) - 200} y={py(PLANE, near.y) + 30} c={P.neg} s={26}>near miss</Lbl>
      {bubble(qYes, 'yes', P.pos, 'yes')}{bubble(qNo, 'no', P.neg, 'no')}
      <Lbl at="ask" x={1000} y={320} c={P.hum} s={30}>the learner asks about points between S and G</Lbl>
      <Lbl at="yes" d={20} x={1000} y={380} c={P.pos} s={26}>yes → S grows</Lbl>
      <Lbl at="no" d={20} x={1000} y={426} c={P.neg} s={26}>no → G shrinks</Lbl>
      <Lbl at="shrink" x={1000} y={500} c={C.text} s={30}>the region of doubt shrinks: active learning</Lbl>
    </>
  );
};
