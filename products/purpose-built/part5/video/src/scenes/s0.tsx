// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, rgba, useS, Svg} from '../kit';
import {Illus} from '../fx';
import {SitePage, Sym, SYMS, PROC, FindTag, Tx, Draw, ToolIcon, SOIL, STRING, lerp, clamp01, mix, Lb, Peg} from '../motifs';

// S0-1: the schematic's symbols settle into an eye chart; a test pit on sheet 1 finds only power
export const F01: React.FC = () => {
  const S = useS();
  const PX = 176, PY = 140, PS = 0.98;
  const appear = S.ease('2.48s', 20);
  // three kinds brighten in turn
  const kb = S.on('6.72s') ? 1 : S.on('5.04s') ? 0.25 : S.on('s1') ? 1 : 1;
  const kw = S.on('6.72s') ? 1 : S.on('5.92s') ? 0.25 : S.on('5.04s') ? 1 : S.on('s1') ? 0.25 : 1;
  const ks = S.on('6.72s') ? 1 : S.on('5.92s') ? 1 : S.on('s1') ? 0.25 : 1;
  const glowB = S.on('s1') && !S.on('5.04s') ? 1 : 0, glowW = S.on('5.04s') && !S.on('5.92s') ? 1 : 0, glowS = S.on('5.92s') && !S.on('6.72s') ? 1 : 0;
  // eye chart
  const toChart = S.ease('8.40s', 22), back = S.ease('11.52s', 16);
  const chart = toChart * (1 - back);
  const shrink = S.ease('9.20s', 16) * (1 - back);
  // stack
  const st = S.ease('11.52s', 22, 12);
  const sx = lerp(PX, 110, st), sy = lerp(PY, 240, st), ss = lerp(PS, 0.6, st);
  const pit = S.ease('12.88s', 18), pow = S.ease('13.44s', 24);
  const rows: [number, number, number, number][] = [[2, 430, 1.5, 150], [4, 560, 1.1, 120], [6, 672, 0.8, 92], [8, 766, 0.55, 66], [3, 846, 0.45, 50]];
  const chartPos: {x: number; y: number; s: number}[] = [];
  rows.forEach(([n, y, s, gap], ri) => { for (let i = 0; i < n; i++) chartPos.push({x: 960 + (i - (n - 1) / 2) * gap, y, s: s * (ri >= 3 ? lerp(1, 0.32, shrink) : 1)}); });
  const order = [3, 12, 0, 8, 15, 18, 5, 13, 17, 9, 1, 19, 11, 6, 14, 2, 22, 10, 16, 4, 20, 7, 21];
  // pit rect (frame coords, in the stacked page's bottom-left corner)
  const pitX = sx + 20 * ss / 0.6, pitY = sy + 520 * ss, pitW = 350 * pit, pitH = 300 * ss * pit;
  return (
    <>
      <Svg>
        {/* sheets beneath, once it is a stack */}
        {st > 0 ? [2, 1].map(k => <rect key={k} x={sx - 14 * ss + k * 18 * st} y={sy - 14 * ss + k * 18 * st} width={(1600 + 28) * ss} height={(880 + 28) * ss} rx={8} fill="#11141a" stroke={rgba(C.line, 0.9)} strokeWidth={2} opacity={st} />) : null}
        <g opacity={appear}>
          <SitePage x={sx} y={sy} s={ss} o={1 - 0.85 * chart} kinds={{boxes: kb, wires: kw, syms: ks}} hideSyms={chart > 0.001} />
        </g>
        {/* glows naming each kind */}
        {glowB ? <rect x={PX + PROC.x * PS - 8} y={PY + PROC.y * PS - 8} width={PROC.w * PS + 16} height={PROC.h * PS + 16} rx={12} fill="none" stroke={rgba(C.gold, 0.6)} strokeWidth={4} opacity={S.lin('s1', 8)} /> : null}
        {/* the eye chart */}
        {chart > 0.001 ? (
          <g>
            <rect x={640} y={140} width={640} height={760} rx={18} fill={rgba('#0d0f13', 0.92 * chart)} stroke={rgba(C.slate, 0.7 * chart)} strokeWidth={3} />
            {(() => { const hx = PX + (PROC.x + PROC.w / 2) * PS, hy = PY + (PROC.y + PROC.h / 2) * PS; const x = lerp(hx, 960, chart), y = lerp(hy, 270, chart), k = lerp(PS, 0.42, chart);
              return <rect x={x - (PROC.w * k) / 2} y={y - (PROC.h * k) / 2} width={PROC.w * k} height={PROC.h * k} rx={6} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={4} />; })()}
            {order.map((si, j) => {
              const sy0 = SYMS[si];
              const hx = PX + sy0.x * PS, hy = PY + sy0.y * PS;
              const c = clamp01(toChart * 1.4 - (j / order.length) * 0.4) * (1 - back);
              const p = chartPos[j];
              return <Sym key={si} k={sy0.k} x={lerp(hx, p.x, c)} y={lerp(hy, p.y, c)} s={lerp(PS, p.s, c)} />;
            })}
          </g>
        ) : null}
        {/* the test pit */}
        {pit > 0 ? (
          <g>
            <path d={`M${pitX},${pitY + 12} Q${pitX + pitW * 0.3},${pitY - 6} ${pitX + pitW * 0.6},${pitY + 4} T${pitX + pitW},${pitY + 10} L${pitX + pitW - 6},${pitY + pitH - 8} Q${pitX + pitW * 0.5},${pitY + pitH + 8} ${pitX + 6},${pitY + pitH - 4} Z`} fill={SOIL} stroke={mix(SOIL, '#000', 0.3)} strokeWidth={4} opacity={0.96} />
            <g opacity={pow}>
              <Sym k="diode" x={pitX + 150} y={pitY + 60} lit={1} b={C.gold} c={C.gold} />
              <Sym k="diode" x={pitX + 150} y={pitY + 120} lit={1} b={C.gold} c={C.gold} />
              <rect x={pitX + 24} y={pitY + 40} width={56} height={40} rx={8} fill="none" stroke={C.gold} strokeWidth={4} />
              <circle cx={pitX + 52} cy={pitY + 60} r={9} fill="none" stroke={C.gold} strokeWidth={3} />
              <rect x={pitX + 200} y={pitY + 44} width={90} height={64} rx={6} fill="none" stroke={C.gold} strokeWidth={4} />
              <line x1={pitX + 80} y1={pitY + 60} x2={pitX + 120} y2={pitY + 60} stroke={C.gold} strokeWidth={3} />
              <line x1={pitX + 180} y1={pitY + 60} x2={pitX + 200} y2={pitY + 60} stroke={C.gold} strokeWidth={3} />
              <path d={`M${pitX + 180},${pitY + 120} L${pitX + 205},${pitY + 120} L${pitX + 205},${pitY + 60}`} fill="none" stroke={C.gold} strokeWidth={3} />
              <Sym k="gnd" x={pitX + 245} y={pitY + 130} c={C.gold} />
              <Sym k="gnd" x={pitX + 318} y={pitY + 120} c={C.gold} />
              <line x1={pitX + 290} y1={pitY + 76} x2={pitX + 318} y2={pitY + 76} stroke={C.gold} strokeWidth={3} /><line x1={pitX + 318} y1={pitY + 76} x2={pitX + 318} y2={pitY + 100} stroke={C.gold} strokeWidth={3} />
            </g>
          </g>
        ) : null}
        <FindTag x={1110} y={250} tx={sx + 1600 * ss} ty={sy + 10} p={S.ease('11.52s', 16, 20)} s={30}>sheet 1</FindTag>
        <FindTag x={600} y={880} tx={pitX + 260} ty={pitY + pitH} p={S.ease('16.88s', 14)} s={30}>sheet 1 is often power: not where software starts</FindTag>
      </Svg>
      {chart > 0.05 ? <div style={{position: 'absolute', inset: 0, opacity: chart}}><Illus x={1300} y={150} /></div> : null}
      {S.on('12.88s') ? <Illus x={1110} y={330} at="12.88s" /> : null}
    </>
  );
};

// S0-2: a dig plan with four trenches pegged out; the title set word by word
const TR = [
  {x: 985, y: 300, t: 'where to look first', k: '8.64s'},
  {x: 1415, y: 300, t: 'which few symbols to read', k: '10.24s'},
  {x: 985, y: 530, t: 'keep the board safe', k: '12.96s'},
  {x: 1415, y: 530, t: 'a toolbox', k: '14.16s'},
];
export const F02: React.FC = () => {
  const S = useS();
  const sl = S.ease('1.60s', 24);
  const PX = lerp(-200, 90, sl), PY = lerp(760, 410, sl), PS = 0.5, rot = lerp(-14, 0, sl);
  const plan = S.ease('7.44s', 18);
  const down = S.ease('s2', 20) * 70 + 40;
  const arcs = S.on('15.76s') ? S.lin('15.76s', 26) : 0;
  return (
    <>
      <Svg>
        <g transform={`rotate(${rot} ${PX + 400} ${PY + 220})`} opacity={sl}>
          <SitePage x={PX} y={PY} s={PS} grid={S.ease('7.44s', 14)} />
        </g>
        <FindTag x={96} y={320} tx={PX + 4} ty={PY + 4} p={S.ease('3.28s', 14)} s={30}>What does this schematic do?</FindTag>
        {/* the plan */}
        {plan > 0 ? (
          <g opacity={plan} transform={`translate(0,${down})`}>
            <rect x={960} y={260} width={880} height={500} rx={10} fill={rgba('#0d0f13', 0.85)} stroke={rgba(STRING, 0.5)} strokeWidth={2} />
            {Array.from({length: 9}, (_, i) => <line key={i} x1={960 + (i + 1) * 88} y1={260} x2={960 + (i + 1) * 88} y2={760} stroke={rgba(STRING, 0.12)} strokeWidth={1.5} />)}
            {Array.from({length: 4}, (_, i) => <line key={'h' + i} x1={960} y1={260 + (i + 1) * 100} x2={1840} y2={260 + (i + 1) * 100} stroke={rgba(STRING, 0.12)} strokeWidth={1.5} />)}
            {TR.map((t, i) => {
              const p = S.ease('7.44s', 14, 4 + i * 4);
              const lab = S.ease(t.k, 12);
              return (
                <g key={i} opacity={p}>
                  <rect x={t.x} y={t.y} width={400} height={200} rx={4} fill={rgba(SOIL, 0.12 + 0.18 * lab)} stroke={SOIL} strokeWidth={4} strokeDasharray={lab > 0 ? undefined : '10 8'} />
                  {[[t.x, t.y], [t.x + 400, t.y], [t.x, t.y + 200], [t.x + 400, t.y + 200]].map(([a, b], j) => <Peg key={j} x={a} y={b} p={p} />)}
                  <circle cx={t.x + 34} cy={t.y + 36} r={20} fill={STRING} />
                  <Tx x={t.x + 34} y={t.y + 46} s={26} c="#2a241d" a="middle">{i + 1}</Tx>
                  <Tx x={t.x + 66} y={t.y + 46} s={28} c={C.text} o={lab}>{t.t}</Tx>
                </g>
              );
            })}
            {/* trench 4: a meter that beeps, a scope with a probe */}
            <ToolIcon k="meter" x={1530} y={650} s={1.05} o={S.ease('15.28s', 12)} />
            {arcs > 0 ? [0, 1, 2].map(k => <path key={k} d={`M${1572 + k * 14},${618} q14,24 0,48`} fill="none" stroke={C.gold} strokeWidth={4} opacity={(1 - arcs) * (0.5 + 0.5 * Math.sin((S.f - S.at('15.76s')) / 3 - k))} />) : null}
            <g opacity={S.ease('16.64s', 12)}>
              <rect x={1650} y={600} width={120} height={84} rx={10} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={4} />
              <rect x={1662} y={610} width={96} height={52} rx={4} fill="#05070a" />
              <path d="M1666,646 L1690,646 L1690,624 L1714,624 L1714,646 L1738,646 L1738,624 L1754,624" fill="none" stroke={C.gold} strokeWidth={3} />
            </g>
            <Draw d="M1770,670 C1800,690 1800,712 1770,716 C1740,720 1745,700 1720,712" p={S.ease('17.20s', 18)} c={C.slate} w={4} len={200} />
          </g>
        ) : null}
      </Svg>
      {plan > 0 ? <div style={{position: 'absolute', inset: 0, transform: `translateY(${down}px)`}}><Illus x={1660} y={776} at="7.44s" /></div> : null}
      <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}>
        {[['Boxes,', 's2', C.slate], [' Beeps', '19.12s', C.gold], [' and Probes', '19.92s', C.teal]].map(([w, k, c]) => {
          const p = S.sp(k as string, 0);
          return <span key={w} style={{display: 'inline-block', whiteSpace: 'pre', fontFamily: 'inherit', opacity: S.on(k as string) ? Math.min(1, p * 1.5) : 0, transform: `translateY(${(1 - p) * 30}px)`}}><span style={{fontFamily: undefined}}><Lbx c={C.text} u={c as string}>{w}</Lbx></span></span>;
        })}
      </div>
    </>
  );
};
const Lbx: React.FC<{c: string; u: string; children: React.ReactNode}> = ({c, u, children}) => (
  <span style={{fontFamily: FONT, fontSize: 108, fontWeight: 800, color: c, textDecoration: 'underline', textDecorationColor: u, textDecorationThickness: 8, textUnderlineOffset: 18}}>{children}</span>
);
