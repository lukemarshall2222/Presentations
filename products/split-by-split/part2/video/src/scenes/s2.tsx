// Scenes for section 2: Rules learned directly
import React from 'react';
import {C, H, Svg, Ring, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {D, Txt, Say, txt, tx, lerp, mix, clamp01, RCard, RL, cardH, Pl, PX, PY, PP, PlaneG, PlaneL, Peg, Hollow, Fence, Frac, Cap, Oval} from '../motifs';

// ---------------------------------------------------------------- F07 One rule at a time
const SPACES = [{t: 'grow', c: [300, 360]}, {t: 'prune', c: [900, 360]}, {t: 'add', c: [900, 560]}, {t: 'remove', c: [300, 560]}] as const;
const TOK = Array.from({length: 22}, (_, i) => {
  const r1 = Math.sin(i * 12.9898) * 43758.5453, r2 = Math.sin(i * 78.233) * 12345.678;
  return {x: 1190 + (r1 - Math.floor(r1)) * 300, y: 300 + (r2 - Math.floor(r2)) * 280, pos: i % 2 === 0};
});
const BFS = [1, 2, 3, 4, 5, 6, 7];
const DFS = [1, 2, 4, 5, 3, 6, 7]; // growth order of the node at each position (positions in BFS layout)
const TPOS = (ox: number): [number, number][] => [[ox + 350, 790], [ox + 170, 880], [ox + 530, 880], [ox + 80, 965], [ox + 260, 965], [ox + 440, 965], [ox + 620, 965]];
const TEDGE = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];

export const F07: React.FC = () => {
  const S = useS();
  // pawn: grow → prune → add → remove → grow
  const steps = [{k: '12.6s', a: 0, b: 1}, {k: '13.4s', a: 1, b: 2}, {k: '15.0s', a: 2, b: 3}, {k: '18.1s', a: 3, b: 0}];
  let pawn: [number, number] = [...SPACES[0].c] as any;
  for (const st of steps) if (S.on(st.k)) pawn = mix(SPACES[st.a].c as any, SPACES[st.b].c as any, S.ease(st.k, 12));
  const onGrow = S.on('7.5s');
  const tick = S.on('9.9s') ? S.ease('9.9s', 40) : 0;
  const cardDrop = S.sp('13.4s');
  const sweep = S.ease('15.0s', 20);
  const trackO = S.lin('7.5s', 12);
  // the two growth-order trees
  const lvl = (i: number) => (i === 0 ? 0 : i < 3 ? 1 : 2);
  const bfsAt = (i: number) => S.lin('31.8s', 10, lvl(i) * 14);
  const dfsKey = (n: number) => (n <= 3 ? {k: '35.8s', d: (n - 1) * 12} : {k: '39.3s', d: (n - 4) * 6});
  const trees = S.on('s1') ? 1 - S.lin('s2', 14) * 0.6 : 0;
  return (
    <>
      <H color={C.green}>One rule at a time</H>
      {/* the turn card */}
      <div style={{position: 'absolute', left: 100, top: 240, width: 1000, height: 400, borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${rgba(C.violet, 0.6)}`, opacity: trackO}} />
      {onGrow ? <Cap x={130} y={256} c={S.on('22.7s') ? C.violet : C.dim} s={26}>{S.on('22.7s') ? 'sequential covering' : 'turn summary'}</Cap> : null}
      {S.on('45.6s') ? <div style={{position: 'absolute', left: 900, top: 250, opacity: S.lin('45.6s', 10), padding: '4px 18px', borderRadius: 999, border: `2.5px solid ${C.gold}`, ...txt(28, 800, C.gold)}}>Ripper</div> : null}
      <Svg>
        <g opacity={trackO}>
          <rect x={300} y={360} width={600} height={200} rx={40} fill="none" stroke={rgba(C.slate, 0.5)} strokeWidth={6} strokeDasharray="14 10" />
          {/* inner loop at grow */}
          <circle cx={520} cy={455} r={34} fill="none" stroke={rgba(C.green, 0.8)} strokeWidth={4} opacity={S.lin('9.9s', 10)} />
          {tick > 0 ? <circle cx={520 + 34 * Math.sin(tick * Math.PI * 4)} cy={455 - 34 * Math.cos(tick * Math.PI * 4)} r={9} fill={C.green} /> : null}
        </g>
      </Svg>
      {SPACES.map((sp, i) => (
        <div key={i} style={{position: 'absolute', left: sp.c[0] - 130, top: sp.c[1] - 38, width: 260, height: 76, borderRadius: 14, opacity: trackO,
          background: rgba(C.panel2, 1), border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, C.text)}}>{sp.t}</div>
      ))}
      <Say at="9.9s" x={566} y={418} s={26} w={600} c={C.green}>add one condition</Say>
      <Say at="11.7s" x={566} y={456} s={26} w={800} c={C.green}>inner loop</Say>
      <Say at="20.4s" x={600} y={608} s={28} w={800} c={C.gold} a="c">outer loop</Say>
      {onGrow ? <div style={{position: 'absolute', left: 0, top: 0}}><PawnAt p={pawn} /></div> : null}
      {/* tokens */}
      <Svg>
        {TOK.map((t, i) => {
          const at = t.pos ? '5.4s' : '6.6s';
          if (!S.on(at, (i % 11) * 1)) return null;
          const swept = t.pos && i < 10 ? sweep : 0;
          const o = S.lin(at, 8, i % 11) * (1 - swept);
          return t.pos ? <Peg key={i} x={t.x + swept * 260} y={t.y - swept * 60} o={o} r={11} /> : <Hollow key={i} x={t.x} y={t.y} o={o} r={10} />;
        })}
      </Svg>
      <Say at="5.4s" x={1190} y={600} s={26} w={700} c={C.green}>positive</Say>
      <Say at="6.6s" x={1340} y={600} s={26} w={700} c={C.slate}>negative</Say>
      {/* rule-base pile */}
      {S.on('13.4s') ? <>
        {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: 1580 + i * 6, top: 330 + i * 8, width: 200, height: 130, borderRadius: 12, border: `2.5px solid ${rgba(C.violet, 0.5)}`, background: C.panel2, opacity: S.lin('13.4s', 8)}} />)}
        <div style={{position: 'absolute', left: 1592, top: lerp(220, 346, cardDrop), width: 200, height: 130, borderRadius: 12, border: `3px solid ${C.violet}`, background: C.panel2, opacity: Math.min(1, cardDrop * 2),
          display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.violet, true)}}>rule</div>
        <Txt x={1590} y={500} s={26} w={700} c={C.violet} o={S.lin('13.4s', 8)}>rule base</Txt>
      </> : null}
      <Say at="25.1s" x={130} y={660} s={28} w={500} c={C.dim} it>greedy: not guaranteed optimal</Say>
      {/* breadth first vs depth first */}
      {trees > 0 ? [0, 1].map(side => {
        const ox = side ? 1000 : 160;
        const P = TPOS(ox);
        const shown = (i: number) => side === 0 ? bfsAt(i) : (() => { const n = DFS[i]; const k = dfsKey(n); return S.lin(k.k, 8, k.d); })();
        return (
          <React.Fragment key={side}>
            <Txt x={ox} y={720} s={30} w={800} c={side ? C.green : C.blue} o={trees}>{side ? 'depth first (rules)' : 'breadth first (a tree)'}</Txt>
            <Svg>
              {TEDGE.map(([a, b], j) => <line key={j} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} stroke={C.slate} strokeWidth={3} opacity={trees * Math.min(shown(a), shown(b))} />)}
            </Svg>
            {P.map((q, i) => <Oval key={i} x={q[0]} y={q[1]} w={64} h={46} s={26} t={String(side ? DFS[i] : BFS[i])} c={side ? C.green : C.blue} o={trees * shown(i)} />)}
          </React.Fragment>
        );
      }) : null}
      {/* tray: no rule covers it ⇒ negative */}
      {S.on('42.6s') ? (
        <div style={{position: 'absolute', left: 1160, top: 642, width: 660, height: 66, borderRadius: 14, border: `2.5px dashed ${C.slate}`, background: rgba(C.slate, 0.08), opacity: S.lin('42.6s', 10),
          display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box'}}>
          <svg width={60} height={30}><circle cx={15} cy={15} r={10} fill="none" stroke={C.slate} strokeWidth={2.5} /><circle cx={45} cy={15} r={10} fill="none" stroke={C.slate} strokeWidth={2.5} /></svg>
          <span style={txt(28, 700, C.text)}>no rule covers it ⇒ negative</span>
        </div>
      ) : null}
      <Illus x={1590} y={150} />
    </>
  );
};
const PawnAt: React.FC<{p: [number, number]}> = ({p}) => (
  <svg width={80} height={110} style={{position: 'absolute', left: p[0] + 56, top: p[1] - 84, overflow: 'visible'}}>
    <ellipse cx={40} cy={100} rx={24} ry={7} fill="rgba(0,0,0,0.45)" />
    <path d="M18,100 L62,100 L58,90 L48,84 L46,60 L34,60 L32,84 L22,90 Z" fill={C.gold} stroke={C.bg} strokeWidth={3} />
    <circle cx={40} cy={46} r={16} fill={C.gold} stroke={C.bg} strokeWidth={3} />
  </svg>
);

// ---------------------------------------------------------------- F08 Covering, computed
const P8: Pl = {x: 170, y: 270, s: 650};
const in1 = (p: number[]) => p[0] <= 4.43 && p[1] > 5.73 && p[0] > 0.77;
const in2 = (p: number[]) => p[1] <= 2.82 && p[0] > 5.93 && p[0] <= 9.13 && p[1] > 1.0;
const TRAY = [{x: 1480, y: 260, h: 257}, {x: 1480, y: 600, h: 299}];
export const F08: React.FC = () => {
  const S = useS();
  const pts = S.lin('2.2s', 14);
  const g = S.lin('5.0s', 12), ng = S.lin('5.9s', 12);
  const f = (k: string, d = 0) => S.ease(k, 18, d);
  const shrink1 = S.ease('19.6s', 20), shrink2 = S.ease('32.5s', 20);
  const lift1 = S.ease('23.5s', 26), lift2 = S.ease('32.5s', 26, 6);
  const wash = S.lin('37.9s', 14);
  const B1 = D.coverBoxes[0], B2 = D.coverBoxes[1];
  const pp = (a: number, b: number) => PP(P8, a, b);
  // fence segments: full extent while growing, then shrink to the pen's edges
  const f1 = [
    {a: mix(pp(4.43, 0), pp(4.43, 5.73), shrink1), b: pp(4.43, 10), p: f('11.4s')},
    {a: mix(pp(0, 5.73), pp(0.77, 5.73), shrink1), b: pp(4.43, 5.73), p: f('14.2s')},
    {a: pp(0.77, 5.73), b: pp(0.77, 10), p: f('17.0s')},
  ];
  const f2 = [
    {a: mix(pp(0, 2.82), pp(5.93, 2.82), shrink2), b: mix(pp(10, 2.82), pp(9.13, 2.82), shrink2), p: f('29.2s')},
    {a: mix(pp(5.93, 0), pp(5.93, 1.0), shrink2), b: pp(5.93, 2.82), p: f('29.2s', 10)},
    {a: mix(pp(9.13, 0), pp(9.13, 1.0), shrink2), b: pp(9.13, 2.82), p: f('29.2s', 20)},
    {a: pp(5.93, 1.0), b: pp(9.13, 1.0), p: f('29.2s', 30)},
  ];
  const c1 = D.pos.filter(in1), c2 = D.pos.filter(in2);
  const slot = (t: number, i: number): [number, number] => [TRAY[t].x + 40 + (i % 7) * 42, TRAY[t].y + 100 + Math.floor(i / 7) * 48];
  const card1Lines: RL[] = [{t: tx('x_1 ≤ 4.43'), o: S.lin('11.4s', 8)}, {t: tx('x_2 > 5.73'), o: S.lin('14.2s', 8)}, {t: tx('x_1 > 0.77'), o: S.lin('17.0s', 8)}];
  const card2Lines: RL[] = [tx('x_2 ≤ 2.82'), tx('x_1 > 5.93'), tx('x_1 ≤ 9.13'), tx('x_2 > 1.0')].map((t, i) => ({t, o: S.lin('29.2s', 8, i * 10)}));
  const remaining = S.on('35.9s') ? '0 positives left: done' : S.on('32.5s', 10) ? '0 positives · 50 negatives left' : '6 positives · 50 negatives left';
  return (
    <>
      <H color={C.green}>Covering, computed</H>
      <Svg>
        <PlaneG p={P8} o={pts} />
        {/* pens */}
        <rect x={pp(B1[0][0], 0)[0]} y={pp(0, B1[1][1])[1]} width={pp(B1[1][0], 0)[0] - pp(B1[0][0], 0)[0]} height={pp(0, B1[0][1])[1] - pp(0, B1[1][1])[1]} fill={rgba(lift1 > 0 ? C.slate : C.violet, 0.16 * shrink1)} />
        <rect x={pp(B2[0][0], 0)[0]} y={pp(0, B2[1][1])[1]} width={pp(B2[1][0], 0)[0] - pp(B2[0][0], 0)[0]} height={pp(0, B2[0][1])[1] - pp(0, B2[1][1])[1]} fill={rgba(lift2 > 0 ? C.slate : C.cyan, 0.16 * shrink2)} />
        {/* wash over everything not covered */}
        {wash > 0 ? <path fillRule="evenodd" fill={rgba(C.slate, 0.2 * wash)} d={`M${P8.x},${P8.y} h${P8.s} v${P8.s} h${-P8.s} Z ` +
          [B1, B2].map(B => { const [x0, y1] = pp(B[0][0], B[1][1]), [x1, y0] = pp(B[1][0], B[0][1]); return `M${x0},${y1} h${x1 - x0} v${y0 - y1} h${x0 - x1} Z`; }).join(' ')} /> : null}
        {D.neg.map((p: number[], i: number) => <Hollow key={'n' + i} x={PX(P8, p[0])} y={PY(P8, p[1])} r={8} o={pts * (0.55 + 0.45 * ng)} />)}
        {f1.map((q, i) => <Fence key={'a' + i} a={q.a} b={q.b} p={q.p} c={C.violet} />)}
        {f2.map((q, i) => <Fence key={'b' + i} a={q.a} b={q.b} p={q.p} c={C.cyan} />)}
        {D.pos.map((p: number[], i: number) => {
          const k1 = c1.indexOf(p), k2 = c2.indexOf(p);
          const L = k1 >= 0 ? lift1 : k2 >= 0 ? lift2 : 0;
          const to = k1 >= 0 ? slot(0, k1) : k2 >= 0 ? slot(1, k2) : [0, 0];
          const [x, y] = mix([PX(P8, p[0]), PY(P8, p[1])], to as any, L);
          return <Peg key={'p' + i} x={x} y={y - Math.sin(L * Math.PI) * 60} r={lerp(9, 11, g)} o={pts} c={g > 0 ? C.green : C.slate} />;
        })}
      </Svg>
      <PlaneL p={P8} o={pts} />
      <Say at="2.2s" x={P8.x} y={P8.y + P8.s + 44} s={26} w={500} c={C.dim} it>computed: 70 points, 20 positive</Say>
      {/* rule cards and trays */}
      {S.on('s1') ? <RCard x={920} y={260} w={520} name="rule 1" s={28} lines={card1Lines} then={<span style={{color: C.green}}>positive</span>} thenO={S.lin('17.0s', 8)}
        o={S.lin('s1', 10)} pip="14 +  0 −" pipO={S.lin('19.6s', 10)}>
        {S.on('46.0s') ? <div style={{position: 'absolute', left: 340, top: 50, opacity: S.lin('46.0s', 10), ...txt(44, 800, C.gold)}}>?</div> : null}
      </RCard> : null}
      {S.on('s3') ? <RCard x={920} y={600} w={520} name="rule 2" c={C.cyan} s={28} lines={card2Lines} then={<span style={{color: C.green}}>positive</span>} thenO={S.lin('29.2s', 8, 30)}
        o={S.lin('s3', 10)} pip="6 +  0 −" pipO={S.lin('32.5s', 10)} /> : null}
      {[0, 1].map(t => {
        const k = t ? 's3' : 's2';
        if (!S.on(k)) return null;
        return (
          <div key={t} style={{position: 'absolute', left: TRAY[t].x, top: TRAY[t].y, width: 340, height: TRAY[t].h, borderRadius: 16, border: `2.5px dashed ${rgba(t ? C.cyan : C.violet, 0.7)}`, background: rgba(C.panel, 0.6), opacity: S.lin(k, 10)}}>
            <div style={{position: 'absolute', left: 18, top: 12, ...txt(26, 700, t ? C.cyan : C.violet)}}>covered: removed</div>
          </div>
        );
      })}
      {S.on('24.4s') ? <Txt x={920} y={538} s={28} w={700} c={S.on('35.9s') ? C.green : C.text} o={S.lin('24.4s', 10)}>{remaining}</Txt> : null}
      <Say at="37.9s" x={920} y={930} s={30} w={700} c={C.slate}>not covered ⇒ negative</Say>
    </>
  );
};

// ---------------------------------------------------------------- F09 Foil's gain
const G0 = 960, GX = 240, PB = 240; // gauge: y of 0 bits, x, px per bit
const by = (b: number) => G0 - b * PB;
const UW = 40; // px per positive
export const Gain: React.FC<{s?: number; ul?: {n?: number; np?: number}}> = ({s = 44, ul = {}}) => {
  const u = (v: number | undefined, t: React.ReactNode) => <span style={{borderBottom: `4px solid ${rgba(C.gold, v || 0)}`, paddingBottom: 2}}>{t}</span>;
  return (
    <span style={{...txt(s, 600, C.text, true), display: 'inline-flex', alignItems: 'center', gap: s * 0.25}}>
      <span>gain = s · ( log{tx('_2')}</span>
      <Frac n={tx('N′_+')} d="N′" />
      <span>− log{tx('_2')}</span>
      <Frac n={u(ul.np, tx('N_+'))} d={u(ul.n, 'N')} />
      <span>)</span>
    </span>
  );
};
export const F09: React.FC = () => {
  const S = useS();
  const gen = S.on('12.8s') && !S.on('33.1s', 10);
  const genO = S.lin('12.8s', 10) * (1 - S.lin('33.1s', 10));
  const L0 = 1.5, L1 = 0.6;
  const second = S.ease('19.4s', 16), fill = S.ease('21.7s', 14), wide = S.ease('23.0s', 20);
  const hb = S.lin('27.8s', 10), wb = S.lin('29.8s', 10);
  // numeric phase
  const num = S.on('33.1s');
  const lev = !num ? 0 : S.on('52.2s') ? lerp(0.280, 0, S.ease('52.2s', 18)) : S.on('46.1s') ? lerp(1.193, 0.280, S.ease('46.1s', 18)) : S.on('38.0s') ? lerp(1.807, 1.193, S.ease('38.0s', 18)) : 1.807;
  const G = D.gains.slice(0, 3);
  const rects = [
    {k: '42.8s', top: 1.807, bot: 1.193, h: 0.615, g: '8.61', aside: 's2'},
    {k: '49.8s', top: 1.193, bot: 0.280, h: 0.913, g: '12.78', aside: 's3'},
    {k: '52.2s', top: 0.280, bot: 0, h: 0.280, g: '3.92', aside: '56.2s'},
  ];
  const read = !num ? null : S.on('52.2s') ? [14, 14, '0'] : S.on('46.1s') ? [17, 14, '0.280'] : S.on('38.0s') ? [32, 14, '1.193'] : [70, 20, '1.807'];
  void G;
  return (
    <>
      <H color={C.gold}>Foil's gain</H>
      {S.on('4.1s') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 236, display: 'flex', justifyContent: 'center', opacity: S.lin('4.1s', 12)}}>
        <Gain ul={{n: S.lin('6.2s', 8), np: S.lin('7.7s', 8)}} />
      </div> : null}
      {/* the bit gauge */}
      {S.on('12.8s') ? (
        <>
          <Svg>
            <g opacity={S.lin('12.8s', 10)}>
              <line x1={GX} y1={G0} x2={GX} y2={by(2.05)} stroke={C.dim} strokeWidth={4} />
              {[0, 1, 2].map(b => <line key={b} x1={GX - 12} y1={by(b)} x2={GX} y2={by(b)} stroke={C.dim} strokeWidth={3} />)}
              <line x1={GX} y1={G0} x2={GX + 620} y2={G0} stroke={rgba(C.dim, 0.5)} strokeWidth={2} />
            </g>
            {/* generic: two levels, the strip, its stretch */}
            {gen ? <g opacity={genO}>
              <line x1={GX - 20} y1={by(L0)} x2={GX + 520} y2={by(L0)} stroke={C.gold} strokeWidth={4} />
              {second > 0 ? <line x1={GX - 20} y1={by(L1)} x2={GX - 20 + 540 * second} y2={by(L1)} stroke={C.green} strokeWidth={4} /> : null}
              {fill > 0 ? <rect x={GX + 4} y={by(L0)} width={lerp(30, 400, wide)} height={(by(L1) - by(L0)) * fill} fill={rgba(C.gold, 0.28 + 0.1 * Math.max(hb, wb))} stroke={C.gold} strokeWidth={2} /> : null}
              {hb > 0 ? <line x1={GX + 4} y1={by(L0)} x2={GX + 4} y2={by(L1)} stroke={C.text} strokeWidth={8 * hb} /> : null}
              {wb > 0 ? <line x1={GX + 4} y1={by(L1)} x2={GX + 404} y2={by(L1)} stroke={C.text} strokeWidth={8 * wb} /> : null}
            </g> : null}
            {/* numeric */}
            {num ? <g opacity={S.lin('33.1s', 12)}>
              {rects.map((r, i) => {
                if (!S.on(r.k)) return null;
                const p = S.ease(r.k, 16);
                const as = r.aside && S.on(r.aside) ? S.ease(r.aside, 22) : 0;
                const x0 = GX + 4, y0 = by(r.top), w = 14 * UW, hh = by(r.bot) - by(r.top);
                const tx0 = 1020 + i * 270, sc = 0.42;
                const X = lerp(x0, tx0, as), Y = lerp(y0, G0 - hh * sc, as), W = lerp(w, w * sc, as) * p, HH = lerp(hh, hh * sc, as);
                return <rect key={i} x={X} y={Y} width={W} height={HH} fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={2.5} />;
              })}
              <line x1={GX - 20} y1={by(lev)} x2={GX + 600} y2={by(lev)} stroke={C.green} strokeWidth={5} />
            </g> : null}
          </Svg>
          {[0, 1, 2].map(b => <Txt key={b} x={GX - 20} y={by(b) - 16} s={26} w={600} c={C.dim} a="r" mono o={S.lin('12.8s', 10)}>{b}</Txt>)}
          <Txt x={GX - 70} y={by(2.05) - 50} s={26} w={700} c={C.dim} o={S.lin('12.8s', 10)}>bits to say "positive"</Txt>
          {gen ? <>
            <Txt x={GX + 530} y={by(L0) - 22} s={30} w={600} c={C.gold} mono o={genO}>−log{tx('_2')} N{tx('_+')}/N</Txt>
            <Txt x={GX + 560} y={by(L1) - 22} s={30} w={600} c={C.green} mono o={genO * second}>−log{tx('_2')} N′{tx('_+')}/N′</Txt>
            <Txt x={GX + 4 + lerp(30, 400, wide) / 2} y={(by(L0) + by(L1)) / 2 - 22} s={34} w={800} c={C.text} a="c" o={genO * wide}>gain</Txt>
            <Txt x={GX + 204} y={by(L1) + 14} s={28} w={700} c={wb > 0 ? C.text : C.dim} a="c" o={genO * wide}>s positives still covered</Txt>
            <Txt x={GX + 420} y={(by(L0) + by(L1)) / 2 + 26} s={26} w={700} c={hb > 0 ? C.text : C.dim} o={genO * fill}>bits saved per positive</Txt>
          </> : null}
          {num && read ? (
            <div style={{position: 'absolute', left: 1020, top: 420, opacity: S.lin('33.1s', 12), display: 'flex', flexDirection: 'column', gap: 8}}>
              <span style={txt(32, 700, C.text, true)}>N = {read[0]}  ·  N{tx('_+')} = {read[1]}</span>
              <span style={txt(32, 700, C.green, true)}>−log{tx('_2')} N{tx('_+')}/N = {read[2]} bits</span>
              {S.on('56.2s') ? <span style={{...txt(34, 800, C.green), opacity: S.lin('56.2s', 10)}}>0 bits: pure, stop</span> : null}
            </div>
          ) : null}
          {num ? rects.map((r, i) => {
            if (!S.on(r.k, 10)) return null;
            const as = r.aside && S.on(r.aside) ? S.ease(r.aside, 22) : 0;
            const hh = by(r.bot) - by(r.top);
            const big = <Txt x={GX + 4 + 14 * UW / 2} y={r.h > 0.4 ? (by(r.top) + by(r.bot)) / 2 - 22 : by(r.top) - 50} s={32} w={800} c={C.text} a="c" mono o={S.lin(r.k, 10, 10) * (1 - as)}>14 × {r.h.toFixed(3)} = {r.g}</Txt>;
            const small = <Txt x={1020 + i * 270 + (14 * UW * 0.42) / 2} y={G0 - hh * 0.42 - 44} s={30} w={800} c={C.gold} a="c" mono o={as}>{r.g}</Txt>;
            return <React.Fragment key={i}>{big}{small}</React.Fragment>;
          }) : null}
          {S.on('33.1s') ? <Txt x={GX + 4} y={G0 + 10} s={26} w={600} c={C.dim} o={S.lin('33.1s', 10)}>width: 14 positives kept</Txt> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F10 Pause: which condition?
const TRK = {x: 180, y: 790, w: 1550};
const tx10 = (v: number) => TRK.x + (v / 5) * TRK.w;
export const F10: React.FC = () => {
  const S = useS();
  const cards = [
    {k: '2.2s', x: 100, c: C.slate, t: 'the rule', a: 'covers 16', b: '8 positive'},
    {k: '5.4s', x: 580, c: C.violet, t: 'condition A', a: 'leaves 4', b: 'all 4 positive'},
    {k: '10.2s', x: 1060, c: C.cyan, t: 'condition B', a: 'leaves 8', b: '6 positive'},
  ];
  const hopA = S.ease('38.8s', 24), hopB = S.ease('44.9s', 24);
  const ax = tx10(4.0 * hopA), bx = tx10(3.51 * hopB);
  return (
    <>
      <H color={C.amber}>Your turn: which condition?</H>
      {cards.map((c, i) => S.on(c.k) ? (
        <div key={i} style={{position: 'absolute', left: c.x, top: 250 + (1 - S.sp(c.k)) * 20, width: 440, height: 170, opacity: S.lin(c.k, 10), borderRadius: 16, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${c.c}`, padding: '16px 24px', boxSizing: 'border-box'}}>
          <div style={txt(26, 800, c.c)}>{c.t.toUpperCase()}</div>
          <div style={{...txt(36, 700, C.text), marginTop: 10}}>{c.a}</div>
          <div style={{...txt(32, 600, i === 0 ? C.text : C.green), marginTop: 4}}>{c.b}</div>
        </div>
      ) : null)}
      <Say at="15.9s" x={800} y={452} s={34} w={600} c={C.dim} a="c" mono>hint: log{tx('_2')} 3/4 = −0.415</Say>
      <Ring x={1760} y={160} />
      {/* worked: log values under the cards */}
      <Say at="26.8s" x={320} y={520} s={32} w={700} c={C.text} a="c" mono>log{tx('_2')} 1/2 = −1</Say>
      <Say at="35.0s" x={800} y={520} s={32} w={700} c={C.violet} a="c" mono>log{tx('_2')} 1 = 0</Say>
      {/* the score track */}
      {S.on('s1') ? (
        <>
          <Svg>
            <g opacity={S.lin('s1', 12)}>
              {[0, 1, 2, 3, 4].map(i => <rect key={i} x={tx10(i)} y={TRK.y - 22} width={TRK.w / 5} height={44} fill={i % 2 ? rgba(C.slate, 0.14) : rgba(C.slate, 0.07)} stroke={rgba(C.slate, 0.5)} strokeWidth={2} />)}
              {hopA > 0 ? <circle cx={ax} cy={TRK.y - 12 - Math.sin(hopA * Math.PI) * 50} r={22} fill={C.violet} stroke={C.bg} strokeWidth={3} /> : <circle cx={tx10(0)} cy={TRK.y - 12} r={22} fill={C.violet} stroke={C.bg} strokeWidth={3} />}
              <circle cx={bx} cy={TRK.y + 12 - Math.sin(hopB * Math.PI) * 40} r={22} fill={C.cyan} stroke={C.bg} strokeWidth={3} />
              {S.on('48.4s') ? <g opacity={S.lin('48.4s', 10)}>
                <path d={`M${tx10(3.51)},${TRK.y - 70} v-14 H${tx10(4.0)} v14`} fill="none" stroke={C.gold} strokeWidth={4} />
              </g> : null}
            </g>
          </Svg>
          {[0, 1, 2, 3, 4, 5].map(i => <Txt key={i} x={tx10(i)} y={TRK.y + 30} s={26} w={600} c={C.dim} a="c" mono o={S.lin('s1', 12)}>{i}</Txt>)}
          <Txt x={TRK.x - 30} y={TRK.y - 18} s={26} w={700} c={C.dim} a="r" o={S.lin('s1', 12)}>gain</Txt>
          <Say at="38.8s" d={14} x={tx10(4.0)} y={590} s={34} w={700} c={C.violet} a="c" mono>A: 4 × (0 − (−1)) = 4.0</Say>
          <Say at="44.9s" d={14} x={tx10(3.51) - 120} y={880} s={34} w={700} c={C.cyan} a="c" mono>B: 6 × (−0.415 + 1) = 3.51</Say>
          <Say at="48.4s" x={(tx10(3.51) + tx10(4.0)) / 2} y={TRK.y - 128} s={28} w={800} c={C.gold} a="c" mono>0.49</Say>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F11 Grow, then prune
const VX = (i: number) => 120 + i * 420;
const VERS = [4, 3, 2, 1];
const SCORE = [0.45, 0.85, 0.6, 0.3];
export const F11: React.FC = () => {
  const S = useS();
  const deck = S.lin('7.8s', 12);
  const cut2 = S.ease('12.6s', 22), cut1 = S.ease('15.0s', 22);
  const vAt = [{k: 's1', d: 0}, {k: '19.5s', d: 0}, {k: '21.2s', d: 0}, {k: '21.2s', d: 14}];
  const metric = S.lin('26.8s', 12);
  const pC = S.lin('33.0s', 10), nC = S.lin('36.3s', 10);
  const kept = S.ease('39.4s', 16);
  return (
    <>
      <H color={C.red}>Grow, then prune</H>
      {/* the deck, cut 2/3 · 1/3 */}
      {deck > 0 ? (
        <>
          {Array.from({length: 12}, (_, i) => {
            const toBlue = i < 8, d = toBlue ? cut2 : cut1;
            const x0 = 160 + i * 2, y0 = 290 - i * 4;
            const x1 = toBlue ? 420 + (i % 8) * 2 : 680 + (i - 8) * 2, y1 = toBlue ? 290 - (i % 8) * 4 : 290 - (i - 8) * 4;
            const c = d > 0.5 ? (toBlue ? C.blue : C.red) : C.slate;
            return <div key={i} style={{position: 'absolute', left: lerp(x0, x1, d), top: lerp(y0, y1, d) - Math.sin(d * Math.PI) * 40, width: 130, height: 170, borderRadius: 12, opacity: deck,
              background: C.panel2, border: `3px solid ${c}`, boxShadow: '0 6px 14px rgba(0,0,0,0.4)'}} />;
          })}
          <Txt x={225} y={480} s={26} w={700} c={C.dim} a="c" o={deck * (1 - cut1)}>training data</Txt>
          <Say at="12.6s" x={492} y={476} s={28} w={800} c={C.blue} a="c">growing set · 2/3</Say>
          <Say at="15.0s" x={770} y={476} s={28} w={800} c={C.red} a="c">pruning set · 1/3</Say>
        </>
      ) : null}
      {/* the rule value metric */}
      {S.on('26.8s') ? (
        <div style={{position: 'absolute', left: 1020, top: 270, opacity: metric}}>
          <div style={txt(26, 800, C.dim)}>RULE VALUE METRIC</div>
          <div style={{...txt(60, 700, C.text, true), marginTop: 10}}>
            <Frac n={<><span style={{color: pC > 0.5 ? C.green : C.text}}>p</span> − <span style={{color: nC > 0.5 ? C.red : C.text}}>n</span></>}
              d={<><span style={{color: pC > 0.5 ? C.green : C.text}}>p</span> + <span style={{color: nC > 0.5 ? C.red : C.text}}>n</span></>} />
          </div>
        </div>
      ) : null}
      <Say at="33.0s" x={1300} y={300} s={28} w={700} c={C.green}>p: right (true positives)</Say>
      <Say at="36.3s" x={1300} y={350} s={28} w={700} c={C.red}>n: wrong (false positives)</Say>
      {/* versions */}
      {VERS.map((n, i) => {
        const a = vAt[i];
        if (!S.on(a.k, a.d)) return null;
        const p = S.ease(a.k, 18, a.d);
        const x = lerp(i === 0 ? VX(0) : VX(i - 1), VX(i), p);
        const step = i === 1 ? kept : 0;
        const lines: RL[] = [1, 2, 3, 4].map(j => ({t: tx(`c_${j}`), o: j <= n ? 1 : Math.max(0, 1 - p * 1.6), pre: j === 1 ? 'IF' : 'AND'}));
        const vis = lines.filter((_, j) => j + 1 <= n || p < 0.6);
        return (
          <React.Fragment key={i}>
            <RCard x={x} y={560 - step * 26} w={360} s={28} lines={vis} o={S.lin(a.k, 8, a.d)} glow={step} h={cardH(28, 4, false, false)} />
          </React.Fragment>
        );
      })}
      {S.on('s1') ? <Illus x={VX(3) + 200} y={520} at="s1" /> : null}
      {S.on('s1') ? <Txt x={VX(0)} y={520} s={26} w={600} c={C.dim} o={S.lin('19.5s', 10)}>drop conditions from the end</Txt> : null}
      {/* score bars, each from a handful of the pruning set */}
      <Svg>
        {VERS.map((_, i) => {
          const d = 6 + i * 6;
          if (!S.on('36.3s', d)) return null;
          const h = SCORE[i] * 150 * S.ease('36.3s', 18, d + 8);
          const hand = S.ease('36.3s', 14, d);
          const [fx, fy] = mix([750, 360], [VX(i) + 180, 800], hand);
          return (
            <g key={i}>
              {hand < 1 ? [0, 1, 2].map(j => <circle key={j} cx={fx + j * 14 - 14} cy={fy + (j % 2) * 10} r={7} fill={C.red} />) : null}
              <rect x={VX(i) + 120} y={975 - h} width={120} height={h} rx={6} fill={rgba(i === 1 ? C.green : C.slate, i === 1 ? 0.45 + 0.3 * kept : 0.4)} stroke={i === 1 ? C.green : C.slate} strokeWidth={2.5} />
            </g>
          );
        })}
      </Svg>
      <Say at="39.4s" x={VX(1) + 180} y={762} s={32} w={800} c={C.green} a="c">kept</Say>
    </>
  );
};

// ---------------------------------------------------------------- F12 Pause: keep the condition?
const TR = [{x: 160, t: 'with the last condition', g: 6, r: 2}, {x: 880, t: 'without it', g: 10, r: 2}];
const cpos = (t: number, i: number): [number, number] => [TR[t].x + 80 + (i % 6) * 88, 380 + Math.floor(i / 6) * 84];
export const F12: React.FC = () => {
  const S = useS();
  const pairT = [S.ease('19.3s', 16), S.ease('24.0s', 16)];
  const lift = S.ease('29.5s', 16);
  return (
    <>
      <H color={C.amber}>Your turn: keep the condition?</H>
      <Ring x={1760} y={160} />
      {TR.map((tr, t) => {
        // counters: greens first (row-major), reds in the second row's first slots for tray 0, after greens for tray 1
        const items: {c: 'g' | 'r'; i: number}[] = [];
        for (let i = 0; i < tr.g; i++) items.push({c: 'g', i: items.length});
        for (let i = 0; i < tr.r; i++) items.push({c: 'r', i: items.length});
        const keyG = t ? '8.4s' : '3.5s', keyR = t ? '9.7s' : '5.0s';
        // pairs: red j with green j
        const flip = (idx: number, red: boolean, rj: number) => {
          const p = pairT[t];
          if (red) return p;
          return rj < tr.r ? p : 0;
        };
        const ringed = t === 1 ? S.lin('16.8s', 10) : 0;
        return (
          <React.Fragment key={t}>
            <div style={{position: 'absolute', left: tr.x, top: 260, width: 640, height: 380, borderRadius: 20, border: `2.5px solid ${rgba(C.slate, 0.5)}`, background: rgba(C.panel, 0.7), opacity: S.lin(0, 12, 6 + t * 6)}} />
            <div style={{position: 'absolute', left: tr.x + 24, top: 276, padding: '2px 14px', borderRadius: 999, border: `3px solid ${rgba(C.gold, ringed)}`, ...txt(30, 700, C.text), opacity: S.lin(0, 12, 6 + t * 6)}}>{tr.t}</div>
            <Svg>
              {items.map(it => {
                const k = it.c === 'g' ? keyG : keyR;
                if (!S.on(k, (it.i % 6) * 2)) return null;
                const [x, y] = cpos(t, it.i);
                const gi = it.c === 'g' ? it.i : -1, ri = it.c === 'r' ? it.i - tr.g : -1;
                const f = it.c === 'r' ? flip(it.i, true, ri) : flip(it.i, false, gi);
                const sx = Math.abs(Math.cos(f * Math.PI));
                const down = f > 0.5;
                const extra = t === 1 && it.c === 'g' && it.i >= 6 && it.i < 10 ? lift : 0;
                const col = down ? C.line : it.c === 'g' ? C.green : C.red;
                const p = S.sp(k, (it.i % 6) * 2);
                return (
                  <g key={it.i} transform={`translate(${x} ${y - extra * 24 - (1 - p) * 20}) scale(${sx} 1)`} opacity={Math.min(1, p * 1.5)}>
                    <circle r={30} fill={down ? C.panel2 : rgba(col, 0.85)} stroke={down ? C.slate : col} strokeWidth={3} />
                    {extra > 0 ? <circle r={38} fill="none" stroke={C.green} strokeWidth={3} opacity={extra} /> : null}
                  </g>
                );
              })}
              {/* pair links */}
              {pairT[t] > 0 && pairT[t] < 1 ? [0, 1].map(j => {
                const a = cpos(t, j), b = cpos(t, tr.g + j);
                return <line key={j} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.gold} strokeWidth={4} opacity={Math.sin(pairT[t] * Math.PI)} />;
              }) : null}
            </Svg>
          </React.Fragment>
        );
      })}
      {S.on('10.9s') ? (
        <div style={{position: 'absolute', left: 160, width: 1360, top: 690, textAlign: 'center'}}>
          <span style={{...txt(40, 700, C.text), borderBottom: `4px solid ${C.gold}`, paddingBottom: 4, display: 'inline-block', clipPath: `inset(0 ${100 - 100 * S.ease('10.9s', 12)}% 0 0)`}}>Keep the condition, or drop it?</span>
        </div>
      ) : null}
      {!S.on('10.9s') ? <Txt x={840} y={690} s={40} w={700} c={C.text} a="c" o={S.lin(0, 12, 20)}>Keep the condition, or drop it?</Txt> : null}
      <Say at="21.4s" x={TR[0].x + 320} y={560} s={38} w={700} c={C.text} a="c" mono>(6 − 2)/8 = 0.5</Say>
      <Say at="26.1s" x={TR[1].x + 320} y={560} s={38} w={700} c={C.green} a="c" mono>(10 − 2)/12 = 0.67</Say>
      <Say at="29.5s" x={840} y={800} s={36} w={800} c={C.green} a="c">four more right, no more wrong</Say>
    </>
  );
};

// ---------------------------------------------------------------- F13 When to stop adding rules
const RB = [10, 40, 68, 95, 122, 150, 178, 206, 234];
const WB = [400, 250, 150, 100, 90, 85, 83, 80, 79];
const TOT = RB.map((r, i) => r + WB[i]);
const KT = (k: number) => (k <= 3 ? {k: '15.2s', d: (k - 1) * 21} : {k: '17.5s', d: (k - 4) * 26});
const PLT = {x: 1000, y: 300, w: 760, h: 340};
const ppx = (k: number) => PLT.x + (k / 8) * PLT.w;
const ppy = (t: number) => PLT.y + PLT.h - ((t - 150) / 280) * PLT.h;
export const F13: React.FC = () => {
  const S = useS();
  const book = S.lin('8.1s', 12);
  // thickness: interpolate between card states
  let k = 0, frac = 0;
  for (let j = 1; j <= 8; j++) { const t = KT(j); if (S.on(t.k, t.d)) { k = j - 1; frac = S.ease(t.k, 16, t.d); if (frac >= 1) { k = j; frac = 0; } } }
  const R = 1.5 * lerp(RB[k], RB[Math.min(8, k + 1)], frac), W = 1.5 * lerp(WB[k], WB[Math.min(8, k + 1)], frac);
  const BX = 160, BY = 300, BHt = 240;
  const vio = S.lin('11.1s', 10), red = S.lin('14.4s', 10);
  const minT = Math.min(...TOT), stopK = TOT.findIndex((t, i) => i > TOT.indexOf(minT) && t >= minT + 64);
  const shown = S.on('15.2s') ? (frac > 0 ? k : k) : -1;
  const ptr = S.on('27.9s') ? lerp(5, 4, S.ease('28.4s', 12)) : 5;
  const del = S.ease('29.0s', 20);
  return (
    <>
      <H color={C.violet}>When to stop adding rules</H>
      {/* the rulebook, edge-on */}
      {book > 0 ? (
        <>
          <div style={{position: 'absolute', left: BX - 14, top: BY - 14, width: R * vio + W * red + 28, height: BHt + 28, borderRadius: 12, border: `3px solid ${rgba(C.slate, 0.6)}`, background: rgba(C.panel, 0.6), opacity: book}} />
          <div style={{position: 'absolute', left: BX, top: BY, width: R * vio, height: BHt, background: `repeating-linear-gradient(90deg, ${rgba(C.violet, 0.7)} 0 3px, ${rgba(C.violet, 0.35)} 3px 6px)`}} />
          <div style={{position: 'absolute', left: BX + R * vio, top: BY, width: W * red, height: BHt, background: `repeating-linear-gradient(90deg, ${rgba(C.red, 0.7)} 0 3px, ${rgba(C.red, 0.35)} 3px 6px)`}} />
          <Txt x={BX} y={BY - 64} s={28} w={700} c={C.dim} o={book}>description length: the book's thickness</Txt>
        </>
      ) : null}
      <Say at="11.1s" x={BX} y={BY + BHt + 30} s={28} w={700} c={C.violet}>■ bits for the rules</Say>
      <Say at="14.4s" x={BX} y={BY + BHt + 70} s={28} w={700} c={C.red}>■ bits for the examples they get wrong</Say>
      {/* rule cards slipping in */}
      {[1, 2, 3, 4, 5, 6, 7, 8].map(j => {
        const t = KT(j);
        if (!S.on(t.k, t.d) || S.on(t.k, t.d + 16)) return null;
        const p = S.ease(t.k, 16, t.d);
        return <div key={j} style={{position: 'absolute', left: BX + 1.5 * RB[j - 1] - 20, top: lerp(BY - 150, BY + 40, p), width: 40, height: 60, borderRadius: 5, border: `2.5px solid ${C.violet}`, background: C.panel2, opacity: 1 - p * 0.6}} />;
      })}
      {/* the curve */}
      {S.on('15.2s') ? (
        <>
          <Svg>
            <g opacity={S.lin('15.2s', 10)}>
              <line x1={PLT.x} y1={PLT.y + PLT.h} x2={PLT.x + PLT.w + 20} y2={PLT.y + PLT.h} stroke={C.dim} strokeWidth={3} />
              <line x1={PLT.x} y1={PLT.y + PLT.h} x2={PLT.x} y2={PLT.y - 10} stroke={C.dim} strokeWidth={3} />
              <polyline fill="none" stroke={C.gold} strokeWidth={4} points={TOT.slice(0, shown + 1).map((t, i) => `${ppx(i)},${ppy(t)}`).join(' ') + (frac > 0 ? ` ${ppx(k + frac)},${ppy(lerp(TOT[k], TOT[k + 1], frac))}` : '')} />
              {TOT.slice(0, shown + 1).map((t, i) => <circle key={i} cx={ppx(i)} cy={ppy(t)} r={7} fill={C.gold} />)}
              {S.on('22.6s') ? <g opacity={S.lin('22.6s', 10)}>
                <line x1={PLT.x} y1={ppy(minT + 64)} x2={PLT.x + PLT.w} y2={ppy(minT + 64)} stroke={C.red} strokeWidth={3} strokeDasharray="12 8" />
                <line x1={ppx(3)} y1={ppy(minT)} x2={ppx(3)} y2={ppy(minT + 64)} stroke={C.red} strokeWidth={2} />
                <circle cx={ppx(stopK)} cy={ppy(TOT[stopK])} r={13} fill="none" stroke={C.red} strokeWidth={4} />
              </g> : null}
            </g>
          </Svg>
          <Txt x={PLT.x + PLT.w} y={PLT.y + PLT.h + 10} s={26} w={600} c={C.dim} a="r" o={S.lin('15.2s', 10)}>rules added →</Txt>
          <Txt x={PLT.x} y={PLT.y - 50} s={26} w={600} c={C.dim} o={S.lin('15.2s', 10)}>total thickness</Txt>
          <Illus x={PLT.x + PLT.w - 180} y={PLT.y - 50} />
          <Say at="22.6s" x={ppx(3) + 14} y={ppy(minT + 32) - 16} s={26} w={700} c={C.red}>64 bits</Say>
          <Say at="22.6s" d={8} x={ppx(stopK)} y={ppy(TOT[stopK]) - 62} s={30} w={800} c={C.red} a="c">stop</Say>
        </>
      ) : null}
      {/* s1: walk back through the kept rules */}
      {S.on('s1') ? (
        <>
          {[0, 1, 2, 3, 4, 5].map(i => {
            const gone = i === 4 ? del : 0;
            const shift = i > 4 ? del : 0;
            return <div key={i} style={{position: 'absolute', left: 160 + (i - shift) * 100, top: 720 + gone * 120, width: 80, height: 104, borderRadius: 8, border: `2.5px solid ${C.violet}`, background: C.panel2, opacity: S.lin('s1', 10, i * 2) * (1 - gone),
              display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.violet, true)}}>{i + 1}</div>;
          })}
          {S.on('27.9s') && !S.on('29.0s', 20) ? <div style={{position: 'absolute', left: 160 + ptr * 100 + 24, top: 672, width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: `26px solid ${C.gold}`}} /> : null}
          <Say at="29.0s" x={160} y={860} s={28} w={600} c={C.text}>deleted: the book got no thicker</Say>
          <Txt x={160} y={900} s={24} w={600} c={C.dim} o={S.lin('29.0s', 10)}>(illustration)</Txt>
        </>
      ) : null}
      {/* s2: two challengers */}
      {S.on('s2') ? (() => {
        const xs = [1000, 1280, 1560];
        const nm = ['replacement', 'rule', 'revision'];
        const at = ['37.0s', 's2', '39.8s'];
        const nL = [3, 2, 4];
        const thick = [0.85, 0.92, 0.7];
        const sh = S.lin('44.8s', 12);
        const keep = S.ease('44.8s', 16, 16);
        return xs.map((x, i) => {
          if (!S.on(at[i])) return null;
          const o = S.lin(at[i], 10) * (i === 2 ? 1 : 1 - 0.7 * keep);
          const grow = S.ease(at[i], 30, 6);
          return (
            <React.Fragment key={i}>
              <Txt x={x + 120} y={700} s={26} w={700} c={i === 1 ? C.violet : C.gold} a="c" o={o}>{nm[i]}</Txt>
              <div style={{position: 'absolute', left: x, top: 744, width: 240, height: 160, borderRadius: 12, border: `3px solid ${i === 1 ? C.violet : C.gold}`, background: C.panel2, opacity: o}}>
                {Array.from({length: nL[i]}, (_, j) => {
                  const base = i === 2 ? 2 : 0;
                  const w = j < base ? 1 : clamp01(grow * nL[i] - (j - base));
                  return <div key={j} style={{position: 'absolute', left: 20, top: 22 + j * 34, width: 190 * (i === 1 ? 1 : w), height: 10, borderRadius: 5, background: rgba(C.text, 0.5)}} />;
                })}
              </div>
              {sh > 0 ? <div style={{position: 'absolute', left: x, top: 916, width: 240 * thick[i] * sh, height: 26, borderRadius: 5, opacity: o, background: `repeating-linear-gradient(90deg, ${rgba(C.slate, 0.8)} 0 3px, ${rgba(C.slate, 0.4)} 3px 6px)`}} /> : null}
            </React.Fragment>
          );
        });
      })() : null}
      <Say at="44.8s" x={1000} y={952} s={26} w={600} c={C.dim}>book with it in place: the thinnest stays</Say>
      <Say at="48.3s" x={1820} y={940} s={48} w={800} c={C.gold} a="r" mono>× 2</Say>
    </>
  );
};

// ---------------------------------------------------------------- F14 More than two classes
const PCL = [{n: 'C_1', pct: 10, c: C.cyan, discs: 2}, {n: 'C_2', pct: 30, c: C.amber, discs: 6}, {n: 'C_3', pct: 60, c: C.blue, discs: 12}];
const SLOTX = [300, 560, 820];
export const F14: React.FC = () => {
  const S = useS();
  const sort = S.ease('2.3s', 24);
  const start = [2, 0, 1]; // C1 starts in slot 2, C2 in 0, C3 in 1
  const lift = [S.ease('10.5s', 24), S.ease('15.4s', 24), 0];
  const green = [S.on('s1') && !S.on('10.5s', 24) ? 1 : 0, S.on('s2') && !S.on('15.4s', 24) ? 1 : 0, 0];
  const hollow = [0, S.on('9.5s') && !S.on('s2') ? 1 : 0, (S.on('9.5s') && !S.on('s3')) ? 1 : 0];
  const cardsY = [300, 430, 560];
  const fall = S.ease('24.0s', 34);
  return (
    <>
      <H color={C.cyan}>More than two classes</H>
      <Illus x={100} y={236} />
      {PCL.map((p, i) => {
        const x = lerp(SLOTX[start[i]], SLOTX[i], sort);
        const L = lift[i];
        const o = S.lin(0, 12, 8 + i * 4) * (1 - L);
        const col = green[i] ? C.green : p.c;
        return (
          <React.Fragment key={i}>
            {Array.from({length: p.discs}, (_, j) => (
              <div key={j} style={{position: 'absolute', left: x - 80 + L * 500, top: 740 - j * 32 - L * 300, width: 160, height: 26, borderRadius: 13, opacity: o,
                background: hollow[i] ? 'transparent' : rgba(col, 0.75), border: `3px solid ${hollow[i] ? C.slate : col}`, boxSizing: 'border-box'}} />
            ))}
            <Txt x={x} y={790} s={34} w={800} c={p.c} a="c" o={o}>{tx(p.n)} <span style={{...txt(28, 600, C.dim)}}>{p.pct} %</span></Txt>
          </React.Fragment>
        );
      })}
      {S.on('4.2s') ? <Say at="4.2s" x={300} y={600} s={28} w={800} c={C.gold} a="c" out="10.5s">first</Say> : null}
      <Say at="9.5s" x={560} y={860} s={28} w={600} c={C.slate} a="c" out="s2">others: negative</Say>
      {/* the rule list */}
      {[{k: '10.5s', d: 16, t: <>rules for {tx('C_1')}</>, c: C.cyan}, {k: '15.4s', d: 16, t: <>rules for {tx('C_2')}</>, c: C.amber}, {k: '21.5s', d: 0, t: <>otherwise: {tx('C_3')}</>, c: C.blue}].map((c, i) => S.on(c.k, c.d) ? (
        <div key={i} style={{position: 'absolute', left: 1100, top: cardsY[i] + (1 - S.sp(c.k, c.d)) * 30, width: 600, height: 100, borderRadius: 14, opacity: S.lin(c.k, 10, c.d),
          background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${i === 2 ? C.blue : C.violet}`, display: 'flex', alignItems: 'center', padding: '0 28px', boxSizing: 'border-box', ...txt(36, 700, c.c),
          boxShadow: i === 2 && fall >= 1 ? `0 0 30px ${rgba(C.blue, 0.6)}` : undefined}}>{c.t}{i === 2 ? <span style={{marginLeft: 16, ...txt(26, 600, C.dim)}}>(default)</span> : null}</div>
      ) : null)}
      {S.on('24.0s') ? <svg style={{position: 'absolute', left: 1620, top: 0, overflow: 'visible'}} width={60} height={1080}>
        <circle cx={30} cy={lerp(240, 610, fall)} r={18} fill={C.gold} stroke={C.bg} strokeWidth={3} />
      </svg> : null}
      <Say at="27.7s" x={160} y={900} s={48} w={700} c={C.text} mono>O(N log² N)</Say>
      <Say at="31.0s" x={620} y={910} s={34} w={600} c={C.green}>fine for very large training sets</Say>
    </>
  );
};

// ---------------------------------------------------------------- F15 Rules with variables
const SK = (who: 'x' | 'y', name: string | null, o = 1, bad = false) => (
  <span style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 96, height: 46, margin: '0 3px', borderRadius: 8, verticalAlign: 'middle',
    border: `3px ${name ? 'solid' : 'dashed'} ${bad ? C.slate : who === 'x' ? C.amber : C.blue}`, background: name ? rgba(who === 'x' ? C.amber : C.blue, 0.22) : 'transparent', opacity: o,
    ...txt(28, 700, name ? (bad ? C.slate : C.text) : who === 'x' ? C.amber : C.blue, true)}}>{name ?? who}</span>
);
export const F15: React.FC = () => {
  const S = useS();
  const X = S.on('35.3s') ? 'Tom' : null;
  const Y = S.on('42.0s') ? 'Bob' : S.on('36.7s') ? 'Ann' : null;
  const fails = S.on('43.3s');
  const thenFill = S.on('39.9s') && !S.on('44.9s');
  const tiles = ['Father(Tom, Ann)', 'Father(Tom, Bob)', 'Female(Ann)'];
  const TX = 1490, TY = (i: number) => 262 + i * 96;
  const cardX = 560, cardY = 250, cs = 32;
  const lineY = (i: number) => cardY + cs * 1.25 + 22 + i * cs * 1.5 + cs * 0.75;
  const match = S.lin('37.3s', 12);
  const lines: RL[] = [
    {t: <>Father({SK('x', X)}, {SK('y', Y)})</>, lit: S.on('14.3s') && !S.on('16.3s') ? 1 : 0},
    {t: <>Female({SK('y', Y, 1, fails)})</>, lit: S.on('16.3s') && !S.on('18.0s') ? 1 : 0, dimmed: fails ? S.lin('43.3s', 10) : 0},
  ];
  const s2 = S.on('s2');
  return (
    <>
      <H color={C.violet}>Rules with variables</H>
      <RCard x={100} y={250} w={400} name="R1" s={26} lines={[{t: 'months > 18.5'}, {t: 'plan = A'}]} then="y = 0.77" o={S.lin('1.6s', 10) * (1 - 0.6 * S.lin('s1', 12))} />
      <Say at="1.6s" x={100} y={480} s={28} w={700} c={C.dim}>propositional: fixed values</Say>
      {S.on('6.8s') ? (
        <RCard x={cardX} y={cardY} w={880} s={cs} lines={lines} o={S.lin('6.8s', 12)} glow={thenFill ? 0.5 : 0}
          then={<span style={{opacity: fails && S.on('44.9s') ? 0.35 : 1}}>Daughter({SK('y', thenFill ? Y : null)}, {SK('x', thenFill ? X : null)})</span>} thenLit={S.on('18.0s') && !S.on('20.0s') ? 1 : thenFill ? 0.6 : 0} />
      ) : null}
      <Say at="20.0s" x={cardX} y={510} s={32} w={700} c={C.text}>Father(x, y): <span style={{color: C.amber}}>x</span> is the father of <span style={{color: C.blue}}>y</span></Say>
      {/* fact tiles */}
      {tiles.map((t, i) => S.on('28.2s', i * 6) ? (
        <div key={i} style={{position: 'absolute', left: TX, top: TY(i) + (1 - S.sp('28.2s', i * 6)) * 20, width: 330, height: 76, borderRadius: 12, opacity: S.lin('28.2s', 10, i * 6),
          background: C.panel2, border: `2.5px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text, true)}}>{t}</div>
      ) : null)}
      {S.on('37.3s') ? (
        <Svg>
          <line x1={cardX + 880} y1={lineY(0)} x2={TX} y2={TY(S.on('42.0s') ? 1 : 0) + 38} stroke={C.green} strokeWidth={4} opacity={match} />
          {!S.on('42.0s') ? <line x1={cardX + 880} y1={lineY(1)} x2={TX} y2={TY(2) + 38} stroke={C.green} strokeWidth={4} opacity={match} /> : null}
          {fails ? <line x1={cardX + 880} y1={lineY(1)} x2={TX - 30} y2={lineY(1) + 70} stroke={C.slate} strokeWidth={4} strokeDasharray="8 8" opacity={S.lin('43.3s', 10)} /> : null}
        </Svg>
      ) : null}
      <Say at="43.3s" x={TX - 20} y={lineY(1) + 70} s={26} w={700} c={C.slate} out="s2">Female(Bob): no fact</Say>
      {/* s2: Prolog and learning */}
      {s2 ? <>
        <Say at="48.6s" x={960} y={640} s={36} w={600} c={C.text} a="c" mono>daughter(Y, X) :- father(X, Y), female(Y).</Say>
        {S.on('48.6s') ? <Illus x={1580} y={596} t="for example" /> : null}
        <Say at="50.7s" x={960} y={720} s={42} w={800} c={C.violet} a="c">inductive logic programming</Say>
        {S.on('56.1s') ? (
          <div style={{position: 'absolute', left: 560, top: 810, width: 800, height: 140, borderRadius: 14, border: `3px solid ${C.violet}`, background: C.panel2, opacity: S.lin('56.1s', 10)}}>
            <div style={{position: 'absolute', left: 22, top: 14, ...txt(26, 800, C.violet)}}>FOIL: a growing rule</div>
            <div style={{position: 'absolute', left: lerp(500, 22, S.ease('56.1s', 18)), top: 60, padding: '6px 16px', borderRadius: 10, border: `2.5px solid ${C.slate}`, ...txt(30, 700, C.text, true)}}>Female(y)</div>
            {S.on('59.3s') ? <>
              <div style={{position: 'absolute', left: 300, top: 62, opacity: S.lin('59.3s', 8), padding: '4px 16px', borderRadius: 999, background: rgba(C.green, 0.2), border: `2.5px solid ${C.green}`, ...txt(28, 700, C.green)}}>+ bindings</div>
              <div style={{position: 'absolute', left: 520, top: 62, opacity: S.lin('59.3s', 8, 4), padding: '4px 16px', borderRadius: 999, background: rgba(C.red, 0.2), border: `2.5px solid ${C.red}`, ...txt(28, 700, C.red)}}>− bindings</div>
            </> : null}
          </div>
        ) : null}
        {S.on('59.3s') ? <Illus x={1380} y={820} /> : null}
      </> : null}
    </>
  );
};
void Cap; void PlaneL; void Oval; void Fence;
