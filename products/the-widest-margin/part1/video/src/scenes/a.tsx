// Chapters 0 and 1: cold open; why kernel machines.
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS} from '../kit';
import {
  Illus, Lbl, Txt, lerp, clamp01, toS, Grid, Mark, SVR, Road, Trace, ellipsePath, contourSegs, inv2, det2, maha2,
  RX, RR, RW, RB, TRACES, V2, M2, Pl,
} from './_shared';

// ---------------------------------------------------------------- S0001 Many lines, one best
const PL0: Pl = {cx: 560, cy: 975, k: 98};
export const S0001: React.FC = () => {
  const S = useS();
  const m = toS(PL0);
  const traceO = 1 - S.lin('road', 18);
  const flash = S.on('close') ? 0.55 + 0.45 * Math.sin((S.f - S.at('close')) / 3.2) : 0;
  const few = S.lin('few', 16);
  // where the narrow trace (x1 + x2 = 4.6) passes nearest (2, 2)
  const g0 = m([2, 2]), g1 = m([2.3, 2.3]);
  return (
    <>
      <H at="plane" color={C.gold}>Many lines, one best</H>
      <Svg>
        <Grid pl={PL0} o={S.lin('plane', 14)} />
        {TRACES.map((t, k) => (
          <Trace key={k} pl={PL0} w={t.w} b={t.b} p={S.ease('lines', 16, k * 26)} o={traceO * (k === 0 && S.on('close') ? 1 : 0.6)}
            c={k === 0 && S.on('close') ? C.red : C.slate} lw={k === 0 && S.on('close') ? 4.5 : 3} />
        ))}
        {S.on('close') && traceO > 0 ? (
          <g opacity={traceO * S.lin('close', 8)}>
            <line x1={g0[0]} y1={g0[1]} x2={g1[0]} y2={g1[1]} stroke={C.red} strokeWidth={4} strokeDasharray="5 5" />
            <circle cx={g0[0]} cy={g0[1]} r={30} fill="none" stroke={C.red} strokeWidth={4} opacity={flash} />
          </g>
        ) : null}
        <Road pl={PL0} w={RW} b={RB} p={S.ease('road', 34, 8)} from={[3, 3]} />
        {RX.map((x, i) => {
          const sv = i === 0 || i === 4;
          const pop = S.sp('plane', 6 + i * 4);
          return <Mark key={i} x={x} r={RR[i]} pl={PL0} sc={pop} o={sv ? 1 : 1 - 0.5 * few} />;
        })}
        <SVR x={[2, 2]} pl={PL0} p={S.sp('few', 4)} />
        <SVR x={[4, 4]} pl={PL0} p={S.sp('few', 10)} />
      </Svg>
      <Lbl at="lines" d={60} x={1380} y={330} c={C.slate} s={30}>each one: no training errors</Lbl>
      <Lbl at="close" d={6} x={1380} y={400} c={C.red} s={30}>this one grazes a square</Lbl>
      <Lbl at="road" d={30} x={1380} y={500} c={C.gold} s={38} w={800}>the widest margin</Lbl>
      <Lbl at="road" d={70} x={1380} y={556} c={C.text} s={30}>what a support vector</Lbl>
      <Lbl at="road" d={70} x={1380} y={596} c={C.text} s={30}>machine (SVM) finds</Lbl>
      <Lbl at="few" d={20} x={1380} y={700} c={C.text} s={30}>decided by 2 of the 8</Lbl>
      <Illus x={1380} y={940} o={S.lin('plane', 14)} />
    </>
  );
};

// ---------------------------------------------------------------- S0002 What's ahead
const POSTS = ['only the boundary', 'the margin', 'by eye', 'the dual', 'overlap', 'a second dial'];
export const S0002: React.FC = () => {
  const S = useS();
  const p = S.ease('road', 40);
  // the road turns from the plane's diagonal to horizontal and stretches across the frame
  const ang = lerp(45, 0, p), len = lerp(560, 2100, p), half = lerp(70, 80, p);
  const CY = 640;
  return (
    <>
      <Svg>
        <g transform={`translate(960 ${CY}) rotate(${ang})`}>
          <rect x={-len / 2} y={-half} width={len} height={2 * half} fill={rgba(C.gold, 0.1)} />
          <line x1={-len / 2} y1={-half} x2={len / 2} y2={-half} stroke={C.slate} strokeWidth={4} strokeDasharray="16 12" />
          <line x1={-len / 2} y1={half} x2={len / 2} y2={half} stroke={C.slate} strokeWidth={4} strokeDasharray="16 12" />
          <line x1={-len / 2} y1={0} x2={len / 2} y2={0} stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
        </g>
        {POSTS.map((t, i) => {
          const up = i % 2 === 0, x = 250 + i * 284, s = S.sp(`t${i + 1}`);
          const y0 = up ? CY - 80 : CY + 80, y1 = up ? CY - 80 - 110 * s : CY + 80 + 110 * s;
          return s > 0.01 ? <line key={i} x1={x} y1={y0} x2={x} y2={y1} stroke={C.slate} strokeWidth={5} strokeLinecap="round" /> : null;
        })}
      </Svg>
      {POSTS.map((t, i) => {
        const up = i % 2 === 0, x = 250 + i * 284;
        return (
          <In key={i} at={`t${i + 1}`} d={4} x={x - 130} y={up ? CY - 250 : CY + 196} w={260} from={up ? 'down' : 'up'}>
            <div style={{boxSizing: 'border-box', width: 260, padding: '10px 12px', borderRadius: 14, background: C.panel, border: `2.5px solid ${rgba(C.gold, 0.7)}`, textAlign: 'center', color: C.text, fontFamily: FONT, fontSize: 30, fontWeight: 700}}>
              <span style={{color: C.gold, fontFamily: MONO, fontSize: 24, marginRight: 8}}>{i + 1}</span>{t}
            </div>
          </In>
        );
      })}
      <In at="road" d={20} x={0} y={210} w={1920} from="fade">
        <T s={96} w={800} center>The Widest Margin</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Only the boundary
type Gs = {m: V2; S: M2};
const MA: Gs = {m: [2.5, 2.7], S: [[1.1, 0.35], [0.35, 0.75]]};
const MB: Gs = {m: [5.2, 4.7], S: [[0.75, -0.25], [-0.25, 1.15]]};
const MO: Gs = {m: [0, 0], S: [[1.3, 0.45], [0.45, 0.8]]};
const logN = (x: V2, g: Gs) => -0.5 * maha2(x, g.m, inv2(g.S)) - 0.5 * Math.log(det2(g.S));
const EQ = contourSegs(x => logN(x, MA) - logN(x, MB), 0, [0, 0, 7.6, 7], 90);
const LEV = [2.2, 1.85, 1.5, 1.1, 0.7, 0.35];
const PLA: Pl = {cx: 150, cy: 975, k: 86};
const PLO: Pl = {cx: 1380, cy: 640, k: 92};
export const S0101: React.FC = () => {
  const S = useS();
  const ma = toS(PLA), mo = toS(PLO);
  // bands drain top first: the innermost (highest) contour goes first
  const drainA = (i: number) => 1 - S.lin('drain', 9, (LEV.length - 1 - i) * 6);
  const drainO = (i: number) => 1 - S.lin('outlier', 9, 40 + (LEV.length - 1 - i) * 6);
  const eqP = S.lin('drain', 24, 30);
  const oOn = S.on('outlier');
  return (
    <>
      <H at="mtn" color={C.gold}>Only the boundary</H>
      <Svg>
        <Grid pl={PLA} lo={0} hi={7.5} ylo={0} yhi={7} labels={false} o={S.lin('mtn', 12) * 0.7} />
        {[MA, MB].map((g, j) => LEV.map((c, i) => (
          <path key={`${j}${i}`} d={ellipsePath(g.m, g.S, c, ma)} fill={rgba(j ? C.amber : C.teal, 0.13)} stroke={rgba(j ? C.amber : C.teal, 0.7)} strokeWidth={2}
            opacity={S.lin('mtn', 12, 6 + i * 4) * drainA(i)} />
        )))}
        <g opacity={eqP}>
          {EQ.map(([a, b], k) => { const A = ma(a), B = ma(b); return <line key={k} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />; })}
        </g>
        {oOn ? (
          <g opacity={S.lin('outlier', 12)}>
            <rect x={PLO.cx - 330} y={PLO.cy - 310} width={660} height={620} rx={24} fill={rgba(C.panel, 0.6)} stroke={C.line} strokeWidth={2} />
            {LEV.map((c, i) => (
              <g key={i} opacity={S.lin('outlier', 10, i * 4)}>
                <path d={ellipsePath(MO.m, MO.S, c, mo)} fill={rgba(C.teal, 0.13)} stroke={rgba(C.teal, 0.7)} strokeWidth={2} opacity={i === 1 ? 1 - S.lin('outlier', 9, 40 + (LEV.length - 1) * 6) : drainO(i)} />
                {i === 1 ? <path d={ellipsePath(MO.m, MO.S, c, mo)} fill="none" stroke={C.gold} strokeWidth={6} opacity={S.lin('outlier', 14, 40 + LEV.length * 6)} /> : null}
              </g>
            ))}
          </g>
        ) : null}
      </Svg>
      <Lbl at="mtn" d={20} x={150} y={285} c={C.teal} s={28}>class 1 density</Lbl>
      <Lbl at="mtn" d={26} x={560} y={285} c={C.amber} s={28}>class 2 density</Lbl>
      <Lbl at="drain" d={50} x={380} y={1000} c={C.gold} s={30}>estimate this, not the mountains</Lbl>
      <Lbl at="outlier" d={6} x={1050} y={270} c={C.dim} s={28}>outliers: one class</Lbl>
      <Lbl at="outlier" d={90} x={PLO.cx + 120} y={PLO.cy + 220} c={C.gold} s={30} mono>where p(x) &lt; θ</Lbl>
      <In at="disc" d={4} x={1040} y={990} from="up">
        <T s={30} w={700} c={C.text}>discriminant-based: model the boundary, nothing else</T>
      </In>
      <Illus x={1700} y={276} o={S.lin('mtn', 14)} />
    </>
  );
};

// ---------------------------------------------------------------- S0102 Five reasons
const SLOT = {x: 150, y: 400, w: 1620, h: 300};
const TOK = ['boundary only', 'few examples', 'a sum of similarities', 'not just vectors', 'one optimum'];
const SUB = [
  'models the boundary, nothing else',
  'w is written in a few examples: the support vectors',
  'the output adds up each example\'s kernel similarity',
  'a kernel can compare graphs, strings, documents',
  'training is convex: one optimum',
];
const Icon: React.FC<{k: number}> = ({k}) => {
  const st = {fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg width={220} height={130} viewBox="0 0 220 130">
      {k === 0 ? <path d="M30,110 C70,100 80,40 120,40 S170,20 190,14" stroke={C.gold} strokeWidth={7} {...st} /> : null}
      {k === 1 ? (
        <g>
          {[[40, 90], [70, 40], [150, 30], [180, 100], [120, 110]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill={rgba(C.slate, 0.45)} />)}
          {[[90, 80], [125, 62], [105, 40]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={9} fill={i === 1 ? C.amber : C.teal} /><circle cx={x} cy={y} r={17} stroke="#fff" strokeWidth={3} {...st} /></g>)}
        </g>
      ) : null}
      {k === 2 ? <text x={110} y={80} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontSize={34} fontWeight={700}>Σ K(xᵗ, x)</text> : null}
      {k === 3 ? (
        <g>
          {[0, 110].map(ox => (
            <g key={ox} transform={`translate(${ox} 0)`}>
              <path d="M20,30 L55,25 L85,60 L50,95 L20,30" stroke={C.slate} strokeWidth={3} {...st} />
              <path d="M20,30 L55,25 L85,60" stroke={C.gold} strokeWidth={6} {...st} />
              {[[20, 30], [55, 25], [85, 60], [50, 95]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill={C.panel2} stroke={C.text} strokeWidth={3} />)}
            </g>
          ))}
        </g>
      ) : null}
      {k === 4 ? (
        <g>
          <path d="M30,20 Q110,200 190,20" stroke={C.blue} strokeWidth={6} {...st} />
          <circle cx={110} cy={108} r={11} fill={C.gold} />
        </g>
      ) : null}
    </svg>
  );
};
export const S0102: React.FC = () => {
  const S = useS();
  const cur = [5, 4, 3, 2, 1].find(i => S.on(`r${i}`)) ?? 1;
  const dial = S.sp('dial', 2);
  return (
    <>
      <H at="r1" color={C.gold}>Five reasons</H>
      <div style={{position: 'absolute', left: SLOT.x, top: SLOT.y, width: SLOT.w, height: SLOT.h, borderRadius: 26, background: rgba(C.panel, 0.7), border: `3px solid ${C.line}`, color: C.text}} />
      {TOK.map((t, i) => (
        <div key={i} style={{position: 'absolute', left: SLOT.x + 14 + i * 322, top: SLOT.y + 14, width: 304, height: SLOT.h - 28, borderRadius: 18, border: `2px dashed ${rgba(C.slate, 0.4)}`, color: C.text}} />
      ))}
      {TOK.map((t, i) => {
        const s = S.sp(`r${i + 1}`, 2, {damping: 12});
        if (s <= 0.001) return null;
        return (
          <div key={i} style={{position: 'absolute', left: SLOT.x + 22 + i * 322, top: SLOT.y + 22 - 260 * (1 - s), width: 288, height: SLOT.h - 44, opacity: clamp01(s * 1.5), borderRadius: 16, background: C.panel2, border: `2.5px solid ${rgba(C.gold, i + 1 === cur ? 0.9 : 0.35)}`, color: C.text, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
            <div style={{position: 'absolute', left: 12, top: 8, fontFamily: MONO, fontSize: 22, color: C.gold}}>{i + 1}</div>
            <Icon k={i} />
            <div style={{color: C.text, fontFamily: FONT, fontSize: 30, fontWeight: 700, textAlign: 'center', lineHeight: 1.1}}>{t}</div>
          </div>
        );
      })}
      {[1, 2, 3, 4, 5].map(i => (
        <Txt key={i} x={960} y={760} center width={1600} s={32} w={500} c={C.dim} o={S.on(`r${i}`) && cur === i ? S.lin(`r${i}`, 10, 6) * (i === 5 ? 1 - 0.6 * S.lin('dial', 10) : 1) : 0}>{SUB[i - 1]}</Txt>
      ))}
      {dial > 0.01 ? (
        <div style={{position: 'absolute', left: SLOT.x + SLOT.w - 70, top: SLOT.y + SLOT.h - 50, transform: `scale(${dial}) rotate(${-60 + 60 * dial}deg)`, color: C.text}}>
          <svg width={110} height={110}>
            <circle cx={55} cy={55} r={46} fill={C.panel2} stroke={C.violet} strokeWidth={5} />
            {[0, 1, 2, 3, 4, 5, 6].map(k => { const a = (-210 + k * 40) * Math.PI / 180; return <line key={k} x1={55 + 36 * Math.cos(a)} y1={55 + 36 * Math.sin(a)} x2={55 + 44 * Math.cos(a)} y2={55 + 44 * Math.sin(a)} stroke={C.dim} strokeWidth={3} />; })}
            <line x1={55} y1={55} x2={55 + 30 * Math.cos(-0.9)} y2={55 + 30 * Math.sin(-0.9)} stroke={C.violet} strokeWidth={6} strokeLinecap="round" />
          </svg>
        </div>
      ) : null}
      <Lbl at="dial" d={14} x={1140} y={860} c={C.violet} s={30}>still: hyperparameters to choose</Lbl>
    </>
  );
};
