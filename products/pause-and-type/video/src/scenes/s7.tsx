// Scenes for section 7: Inhabit it with what you're given
import React from 'react';
import {C, MONO, Svg, Ring, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {At, PTag, QCard, QStrip, Legend, Ans, Banner, Term, Deriv, DRow, Cap, Town, Pin, Path, Mark, txt, lerp, mo} from '../motifs';

const P7 = [
  ['(α → β) → α → γ', 'x : α → β → γ'],
  ['α → (α → β) → γ', 'x : α → β → α → γ'],
  ['(α → γ) → (β → α) → γ', 'x : (β → γ) → γ'],
];
export const P7Strip = () => (
  <QStrip>{P7.map(([g, x], i) => <span key={i} style={{fontSize: 22}}>({'abc'[i]}) {mo(g, C.lilac)} {mo(x, C.slate)}</span>)}</QStrip>
);

// ---------------------------------------------------------------- F20 Q: inhabit it with what you're given
export const F20: React.FC = () => {
  const S = useS();
  return (
    <>
      <PTag k={7} title="Inhabit it with what you're given" />
      <QCard y={200} h={640}>
        <div style={{position: 'absolute', left: 40, top: 24, ...txt(30, 600, C.text)}}>The context gives you an {mo('x')}. Find a term of each type.</div>
      </QCard>
      {P7.map(([g, x], k) => {
        const y = 360 + k * 150;
        return (
          <React.Fragment key={k}>
            <At x={140} y={y - 20} at={0} d={6 + k * 3}><span style={txt(28, 700, C.slate)}>({'abc'[k]})</span></At>
            {S.on('2.64s') ? (
              <>
                <Svg>
                  <Pin x={240} y={y + 20} c={C.amber} s={0.9} o={S.lin('2.64s', 8)} />
                  <Path d={`M260,${y + 14} L600,${y + 14}`} at="2.64s" d={0} dur={14} c={C.slate} w={6} len={360} />
                </Svg>
              </>
            ) : null}
            {S.on('3.2s') ? <div style={{position: 'absolute', left: 290, top: y - 40, opacity: S.lin('3.2s', 8), ...txt(26, 600, C.text, true), padding: '2px 12px', borderRadius: 8, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.14)}}>{x}</div> : null}
            {S.on('5.84s') ? (
              <div style={{position: 'absolute', left: 680, top: y - 12, display: 'flex', alignItems: 'center', gap: 14, opacity: S.lin('5.84s', 8, k * 2)}}>
                <span style={{...txt(30, 700, C.dim, true), padding: '0 12px', borderRadius: 8, border: `2.5px dashed ${C.dim}`, opacity: S.on('6.16s') ? S.lin('6.16s', 8) : 0}}>?</span>
                <span style={{...txt(30, 700, C.dim, true), opacity: S.on('6.16s') ? 1 : 0}}>:</span>
                <Term t={g} s={34} c={C.lilac} />
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <Illus x={140} y={780} at="2.64s" />
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- road junction pieces
const Junction: React.FC<{x: number; y: number; o?: number; lit?: number}> = ({x, y, o = 1, lit = 0}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={40} fill={rgba(C.amber, 0.15 + 0.2 * lit)} stroke={C.amber} strokeWidth={4} />
    <text x={x} y={y + 11} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={32} fontWeight={700}>x</text>
  </g>
);
const Car: React.FC<{x: number; y: number; t: string; c?: string}> = ({x, y, t, c = C.blue}) => (
  <g>
    <rect x={x - 6 - t.length * 8} y={y - 18} width={12 + t.length * 16} height={36} rx={10} fill={rgba(c, 0.3)} stroke={c} strokeWidth={3} />
    <text x={x} y={y + 9} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>{t}</text>
  </g>
);
const along = (a: number[], b: number[], t: number) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

// ---------------------------------------------------------------- F21 W: (a) and (b)
export const F21: React.FC = () => {
  const S = useS();
  const rowsA: DRow[] = [
    {k: 'f', d: 0, t: 'y : α → β', at: '3.08s', c: C.blue},
    {k: 'f', d: 1, t: 'z : α', at: '3.08s', c: C.blue},
  ];
  const rowsB: DRow[] = [
    {k: 'f', d: 0, t: 'y : α', at: '19.84s', c: C.blue},
    {k: 'f', d: 1, t: 'z : α → β', at: '19.84s', c: C.blue},
  ];
  // (a): junction x with an α road and a β road in; y's short road before the β road
  const JA = [520, 560], aS = [240, 470], bS = [280, 650], yS = [130, 650], gA = [720, 560];
  const za = S.on('8.32s') ? S.ease('8.32s', 20) : 0, zb1 = S.on('9.92s') ? S.ease('9.92s', 12) : 0, zb2 = S.on('9.92s') ? S.ease('9.92s', 18, 12) : 0;
  const litA = S.on('10.88s') ? S.lin('10.88s', 10) : 0;
  // (b): three roads in
  const JB = [1260, 560], gB = [1450, 560];
  const inB = [[1000, 460], [1000, 560], [1000, 660]];
  const roadAt = ['22.8s', '23.52s', '24.32s'], lab = ['α', 'β', 'α'];
  const zS = [860, 560];
  const d1 = S.on('26.08s') ? S.ease('26.08s', 16) : 0, d2a = S.on('26.88s') ? S.ease('26.88s', 10) : 0, d2b = S.on('26.88s') ? S.ease('26.88s', 14, 10) : 0, d3 = S.on('28.24s') ? S.ease('28.24s', 16) : 0;
  const litB = d3 > 0.95 ? 1 : 0;
  const fork = S.on('16.96s') ? S.ease('16.96s', 14) : 0;
  return (
    <>
      <P7Strip />
      <Legend glow={[['flags', '3.08s', '5.04s'], ['appl', '5.04s', 'aa'], ['flags', '19.84s', '22.0s'], ['appl', '22.0s']]} />
      <Cap x={100} y={262} at="a" s={26} c={C.text} w={800}>(a) {mo(P7[0][0], C.lilac)} with {mo(P7[0][1], C.slate)}</Cap>
      <Deriv x={110} y={300} rows={rowsA} lh={54} s={28} ind={32} />
      <Svg>
        {S.on('6.76s') ? <Path d={`M${aS[0]},${aS[1]} L${JA[0] - 40},${JA[1] - 10}`} at="6.76s" dur={12} c={C.lilac} w={6} len={320} /> : null}
        {S.on('7.28s') ? <Path d={`M${bS[0]},${bS[1]} L${JA[0] - 40},${JA[1] + 10}`} at="7.28s" dur={12} c={C.lilac} w={6} len={320} /> : null}
        {S.on('7.28s') ? <Path d={`M${yS[0]},${yS[1]} L${bS[0] - 10},${bS[1]}`} at="7.28s" dur={10} c={C.grey} w={5} len={200} /> : null}
        {S.on('6.76s') ? <Path d={`M${JA[0] + 40},${JA[1]} L${gA[0] - 30},${gA[1]}`} at="6.76s" dur={12} c={litA > 0.5 ? C.green : C.lilac} w={6} len={200} /> : null}
        {S.on('6.76s') ? <><text x={aS[0] + 20} y={aS[1] - 14} fill={C.lilac} fontFamily={MONO} fontSize={26} fontWeight={700}>α</text><Junction x={JA[0]} y={JA[1]} lit={litA} /><Town x={gA[0]} y={gA[1]} a="γ" c={litA > 0.5 ? C.green : C.lilac} /></> : null}
        {S.on('7.28s') ? <><text x={bS[0] + 20} y={bS[1] + 40} fill={C.lilac} fontFamily={MONO} fontSize={26} fontWeight={700}>β</text><text x={(yS[0] + bS[0]) / 2} y={yS[1] - 14} textAnchor="middle" fill={C.grey} fontFamily={MONO} fontSize={24} fontWeight={700}>y</text></> : null}
        {za > 0 && za < 1 ? (() => { const [x, y] = along(aS, [JA[0] - 40, JA[1] - 10], za); return <Car x={x} y={y - 24} t="z" />; })() : null}
        {zb1 > 0 && zb2 < 1 ? (() => { const [x, y] = zb2 > 0 ? along(bS, [JA[0] - 40, JA[1] + 10], zb2) : along(yS, bS, zb1); return <Car x={x} y={y + 30} t={zb1 >= 1 ? 'yz' : 'z'} />; })() : null}
      </Svg>
      <Illus x={560} y={420} at="6.76s" />
      <Ans x={110} y={730} at="12.36s" s={28}>λy : α → β. λz : α. xz(yz)</Ans>
      {fork > 0 ? (
        <div style={{position: 'absolute', left: 110, top: 810, opacity: fork, display: 'flex', alignItems: 'center', gap: 14, padding: '6px 14px', borderRadius: 12, border: `2px dashed ${rgba(C.amber, 0.6)}`}}>
          <svg width={140} height={60}>
            <path d="M10,30 L60,30 M60,30 Q90,30 120,10 M60,30 Q90,30 120,50" stroke={C.amber} strokeWidth={3} fill="none" />
            <text x={20} y={24} fill={C.text} fontFamily={MONO} fontSize={20} fontWeight={700}>z</text>
          </svg>
          <span style={txt(24, 700, C.amber)}>the fork from {mo('S', C.text)}: {mo('xz(yz)', C.text)}</span>
        </div>
      ) : null}
      {/* (b) */}
      {S.on('b') ? (
        <>
          <div style={{position: 'absolute', left: 800, top: 270, width: 3, height: 600, background: C.line}} />
          <Cap x={830} y={262} at="b" s={26} c={C.text} w={800}>(b) {mo(P7[1][0], C.lilac)} with {mo(P7[1][1], C.slate)}</Cap>
        </>
      ) : null}
      <Deriv x={840} y={300} rows={rowsB} lh={54} s={28} ind={32} />
      <Svg>
        {inB.map((p, i) => S.on(roadAt[i]) ? (
          <g key={i}>
            <Path d={`M${p[0]},${p[1]} L${JB[0] - 40},${JB[1] + (i - 1) * 16}`} at={roadAt[i]} dur={10} c={C.lilac} w={6} len={320} />
            <text x={p[0] + 10} y={p[1] - 14} fill={C.lilac} fontFamily={MONO} fontSize={26} fontWeight={700}>{lab[i]}</text>
          </g>
        ) : null)}
        {S.on('22.8s') ? (
          <>
            <Path d={`M${zS[0]},${zS[1]} L${inB[1][0] - 8},${inB[1][1]}`} at="22.8s" dur={10} c={C.grey} w={5} len={200} />
            <text x={(zS[0] + inB[1][0]) / 2} y={zS[1] - 14} textAnchor="middle" fill={C.grey} fontFamily={MONO} fontSize={24} fontWeight={700}>z</text>
            <Path d={`M${JB[0] + 40},${JB[1]} L${gB[0] - 30},${gB[1]}`} at="22.8s" dur={10} c={litB ? C.green : C.lilac} w={6} len={200} />
            <Junction x={JB[0]} y={JB[1]} lit={litB} />
            <Town x={gB[0]} y={gB[1]} a="γ" c={litB ? C.green : C.lilac} />
          </>
        ) : null}
        {d1 > 0 && d1 < 1 ? (() => { const [x, y] = along(inB[0], [JB[0] - 40, JB[1] - 16], d1); return <Car x={x} y={y - 24} t="y" />; })() : null}
        {d2a > 0 && d2b < 1 ? (() => { const [x, y] = d2b > 0 ? along(inB[1], [JB[0] - 40, JB[1]], d2b) : along(zS, inB[1], d2a); return <Car x={x} y={y + 30} t={d2a >= 1 ? 'zy' : 'y'} />; })() : null}
        {d3 > 0 && d3 < 1 ? (() => { const [x, y] = along(inB[2], [JB[0] - 40, JB[1] + 16], d3); return <Car x={x} y={y + 30} t="y" />; })() : null}
      </Svg>
      <Ans x={840} y={730} at="28.24s" s={28}>λy : α. λz : α → β. xy(zy)y</Ans>
    </>
  );
};

// ---------------------------------------------------------------- F22 W: (c), build the function x needs
export const F22: React.FC = () => {
  const S = useS();
  const rows: DRow[] = [
    {k: 'f', d: 0, t: 'y : α → γ', at: '1.68s', c: C.blue, close: '28.24s'},
    {k: 'f', d: 1, t: 'z : β → α', at: '1.68s', c: C.blue, close: '28.24s'},
    {k: 'f', d: 2, t: 'u : β', at: '20.24s', c: C.blue, close: '24.9s'},
    {k: 'l', d: 3, n: '(1)', t: 'zu : α', at: '22.32s', j: '(appl)'},
    {k: 'l', d: 3, n: '(2)', t: 'y(zu) : γ', at: '24.4s', j: '(appl on 1)'},
    {k: 'l', d: 2, n: '(3)', t: 'λu : β. y(zu) : β → γ', at: '24.9s', j: '(abst on 2)'},
    {k: 'l', d: 2, n: '(4)', t: 'x(λu : β. y(zu)) : γ', at: '25.2s', j: '(appl on x, 3)'},
  ];
  const TB = [1010, 340], TA = [1240, 340], TG = [1470, 340];
  const SG = [1050, 560];
  const red = S.on('12.44s') ? S.lin('12.44s', 12) : 0;
  const bar = S.on('12.44s') ? S.ease('12.44s', 10) : 0;
  const LY = 740;
  const L = [[1050, LY], [1260, LY], [1470, LY]];
  const hand = S.on('25.2s') ? S.ease('25.2s', 20) : 0;
  const laneY = (y: number) => lerp(y, SG[1], hand);
  const built1 = S.on('22.32s') ? S.ease('22.32s', 14) : 0, built2 = S.on('24.4s') ? S.ease('24.4s', 14) : 0;
  const goalGreen = S.on('27.44s') ? 1 : 0;
  const glowU = S.on('35.52s') ? S.lin('35.52s', 10) : 0;
  return (
    <>
      <P7Strip />
      <Legend glow={[['flags', 'flags', 'y'], ['appl', '22.32s', '25.9s'], ['abst', '24.9s', '25.2s'], ['abst', 'ans', 't']]} />
      <Cap x={100} y={248} at="flags" s={26} c={C.text} w={800}>(c) {mo(P7[2][0], C.lilac)} with {mo(P7[2][1], C.slate)}</Cap>
      <Deriv x={130} y={290} rows={rows} lh={54} s={28} ind={32} jx={680} />
      <Svg>
        <g opacity={S.lin('flags', 12)}>
          <line x1={TB[0] + 34} y1={TB[1]} x2={TA[0] - 34} y2={TA[1]} stroke={C.lilac} strokeWidth={6} />
          <line x1={TA[0] + 34} y1={TA[1]} x2={TG[0] - 34} y2={TG[1]} stroke={C.lilac} strokeWidth={6} />
          <text x={(TB[0] + TA[0]) / 2} y={TB[1] - 16} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>z</text>
          <text x={(TA[0] + TG[0]) / 2} y={TA[1] - 16} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>y</text>
          <Town x={TB[0]} y={TB[1]} a="β" />
          <Town x={TA[0]} y={TA[1]} a="α" />
          <Town x={TG[0]} y={TG[1]} a="γ" c={goalGreen ? C.green : C.lilac} />
        </g>
        {S.on('4.56s') ? <Pin x={TG[0]} y={TG[1] - 38} c={goalGreen ? C.green : C.amber} o={S.lin('4.56s', 8)} /> : null}
        {/* the route back: γ to α to β, a dead end */}
        <g opacity={1 - 0.5 * red}>
          <Path d={`M${TG[0] - 40},${TG[1] + 30} L${TA[0] + 40},${TA[1] + 30}`} at="5.52s" dur={18} c={red > 0.5 ? C.red : C.amber} w={4} dash="10 9" len={300} />
          <Path d={`M${TA[0] - 40},${TA[1] + 30} L${TB[0] + 40},${TB[1] + 30}`} at="7.76s" dur={18} c={red > 0.5 ? C.red : C.amber} w={4} dash="10 9" len={300} />
        </g>
        {bar > 0 ? (
          <g transform={`translate(${TB[0] - 80},${TB[1] - 60 + (1 - bar) * -60})`} opacity={bar}>
            <rect x={-8} y={0} width={16} height={120} rx={4} fill={C.red} />
            <rect x={-30} y={40} width={60} height={14} rx={4} fill={C.red} />
          </g>
        ) : null}
        {/* the detour to x */}
        {S.on('14.32s') ? <Path d={`M${TB[0] - 80},${TB[1] + 70} Q${TB[0] - 90},${SG[1]} ${SG[0] - 80},${SG[1]}`} at="14.32s" dur={14} c={C.amber} w={4} len={400} /> : null}
        {S.on('x') ? (
          <g opacity={S.lin('x', 10)}>
            <line x1={SG[0] + 80} y1={SG[1]} x2={TG[0] - 30} y2={TG[1] + 30} stroke={C.lilac} strokeWidth={6} />
            <text x={(SG[0] + TG[0]) / 2 + 30} y={(SG[1] + TG[1]) / 2 + 40} fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>x</text>
          </g>
        ) : null}
        {/* the road that does not exist yet, built leg by leg */}
        {S.on('18.36s') && hand < 1 ? (
          <g opacity={(1 - hand) * S.lin('18.36s', 10)}>
            <line x1={L[0][0] + 30} y1={laneY(L[0][1])} x2={L[2][0] - 30} y2={laneY(L[2][1])} stroke={rgba(C.lilac, 0.6)} strokeWidth={5} strokeDasharray="10 10" />
            <line x1={L[0][0] + 30} y1={laneY(L[0][1])} x2={lerp(L[0][0] + 30, L[1][0] - 30, built1)} y2={laneY(L[1][1])} stroke={C.lilac} strokeWidth={7} />
            <line x1={L[1][0] + 30} y1={laneY(L[1][1])} x2={lerp(L[1][0] + 30, L[2][0] - 30, built2)} y2={laneY(L[2][1])} stroke={C.lilac} strokeWidth={7} />
            <Town x={L[0][0]} y={laneY(L[0][1])} a="β" r={24} />
            {built1 > 0.9 ? <Town x={L[1][0]} y={laneY(L[1][1])} a="α" r={24} /> : null}
            {built2 > 0.9 ? <Town x={L[2][0]} y={laneY(L[2][1])} a="γ" r={24} /> : null}
            {built1 > 0 ? <text x={(L[0][0] + L[1][0]) / 2} y={laneY(LY) - 14} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>z</text> : null}
            {built2 > 0 ? <text x={(L[1][0] + L[2][0]) / 2} y={laneY(LY) - 14} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>y</text> : null}
          </g>
        ) : null}
      </Svg>
      {/* x's input sign */}
      {S.on('16.12s') ? (
        <div style={{position: 'absolute', left: SG[0] - 80, top: SG[1] - 30, width: 160, height: 60, borderRadius: 10, background: hand > 0.9 ? rgba(C.green, 0.15) : C.panel2, border: `2.5px ${hand > 0.9 ? 'solid' : 'dashed'} ${hand > 0.9 ? C.green : C.lilac}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('16.12s', 10), ...txt(26, 700, hand > 0.9 ? C.green : C.lilac, true)}}>β → γ</div>
      ) : null}
      {S.on('12.44s') ? <Cap x={TB[0] - 30} y={TB[1] + 60} at="12.44s" s={24} c={C.red} w={700}><span style={{display: 'inline-flex', alignItems: 'center', gap: 6}}><Mark ok={false} s={26} />no {mo('β')} to start from</span></Cap> : null}
      {S.on('20.24s') && hand < 1 ? <div style={{position: 'absolute', left: L[0][0] - 50, top: LY - 84, opacity: (1 - hand) * S.lin('20.24s', 10), ...txt(24, 700, C.text, true), padding: '0 10px', borderRadius: 6, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.2)}}>u : β</div> : null}
      {S.on('24.4s') && hand < 1 ? <div style={{position: 'absolute', left: L[0][0] - 20, top: LY + 40, opacity: (1 - hand) * S.lin('24.4s', 10, 10), ...txt(26, 700, C.lilac, true)}}>λu : β. y(zu) : β → γ</div> : null}
      <Illus x={1490} y={440} at="flags" />
      <Ans x={130} y={696} at="30.28s" s={28}>
        <span style={{whiteSpace: 'pre'}}>λy : α → γ. λz : β → α. x(<span style={{color: glowU > 0 ? C.blue : C.text, textShadow: glowU > 0 ? `0 0 ${14 * glowU}px ${C.blue}` : undefined}}>λu</span> : β. y(zu))</span>
      </Ans>
      <Banner>When the input you need is a function, build it with one more {mo('λ')}.</Banner>
    </>
  );
};
