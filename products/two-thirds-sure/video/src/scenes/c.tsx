// Chapters 7 and 8: discriminant functions; what goes with what.
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Chip, Ring, rgba, useS} from '../kit';
import {P, Illus, Lbl, Txt, lerp, rnd, clamp01, Plot, sx_, sy_, Axes, pathOf, g3, g3post, argmax3, BLOBS, CELLS, GRID, gA, gB, XZERO, BASKETS, Basket, ItemIcon, Item, has, count} from './_shared';
import {DStrip} from './b';

// ---------------------------------------------------------------- S0701 A score per class
const GP: Plot = {x: 200, y: 330, w: 1050, h: 440};
const G_COL = [P.c1, P.c2, P.c3];
const SEGS = (() => {
  const out: {a: number; b: number; k: number}[] = [];
  let k = argmax3(0), a = 0;
  for (let v = 0.25; v <= 100; v += 0.25) { const kk = argmax3(v); if (kk !== k) { out.push({a, b: v, k}); a = v; k = kk; } }
  out.push({a, b: 100, k});
  return out;
})();
const FORMS = [['f1', '−R(αᵢ|x)', 'minus the risk'], ['f2', 'P(Cᵢ|x)', 'the posterior'], ['f3', 'p(x|Cᵢ) P(Cᵢ)', 'likelihood × prior']];
export const S0701: React.FC = () => {
  const S = useS();
  const m = S.on('f3') ? 1 - S.ease('f3', 26) : S.on('f1') ? S.ease('f1', 26) : 0; // 0 = likelihood × prior, 1 = posterior
  const v = (k: number, x: number) => lerp(g3(k, x), g3post(k, x), m);
  const dim = S.on('dim') ? S.lin('dim', 14) : 0;
  const yTop = S.on('f1') && !S.on('f2') ? '0' : S.on('f2') && !S.on('f3') ? '1' : '';
  const yBot = S.on('f1') && !S.on('f2') ? '−1' : S.on('f2') && !S.on('f3') ? '0' : '';
  return (
    <>
      <H color={P.prob}>A score per class</H>
      <Svg>
        <Axes p={GP} xl="input x" yl="score" />
        {[0, 1, 2].map(k => <path key={'d' + k} d={pathOf(GP, x => v(k, x), 0, 100, 0, 1.05)} fill="none" stroke={G_COL[k]} strokeWidth={5} opacity={S.lin('curves', 14, k * 6) * (1 - 0.7 * dim)} />)}
        {dim > 0 ? SEGS.map((s, i) => <path key={'s' + i} d={pathOf(GP, x => v(s.k, x), s.a, s.b, 0, 1.05, 60)} fill="none" stroke={G_COL[s.k]} strokeWidth={7} opacity={dim} />) : null}
        {dim > 0 ? <DStrip p={GP} y={GP.y + GP.h + 70} lo={0} hi={100} o={dim} segs={SEGS.map(s => ({a: s.a, b: s.b, c: G_COL[s.k], t: `class ${s.k + 1}`}))} /> : null}
        {yTop ? <text x={GP.x - 16} y={sy_(GP, 1, 0, 1.05) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={24}>{yTop}</text> : null}
        {yBot ? <text x={GP.x - 16} y={GP.y + GP.h + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={24}>{yBot}</text> : null}
      </Svg>
      <Lbl at="curves" d={20} x={1320} y={330} c={C.text} s={32} mono>gᵢ(x)</Lbl>
      <Lbl at="dim" d={6} x={1320} y={380} c={C.dim} s={26}>choose the highest score</Lbl>
      {FORMS.map(([cue, f, t], i) => {
        const cur = S.on(cue) && (i === 2 || !S.on(FORMS[i + 1][0]));
        return (
          <In key={cue} at={cue} x={1320} y={470 + i * 110} w={520}>
            <div style={{padding: '12px 18px', borderRadius: 14, border: `2px solid ${cur ? C.gold : C.line}`, background: cur ? rgba(C.gold, 0.1) : undefined, opacity: cur ? 1 : 0.55}}>
              <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>{f}</div>
              <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>{t}</div>
            </div>
          </In>
        );
      })}
      <Lbl at="f3" d={40} x={GP.x} y={GP.y + GP.h + 160} c={C.gold} s={30}>the scores change; the strip, the decisions, doesn't</Lbl>
      <Illus x={1050} y={272} o={S.lin('curves', 10)} t="for example" />
    </>
  );
};

// ---------------------------------------------------------------- S0702 Regions and boundaries (crystal growth)
const PL = {x: 600, y: 300, s: 640};
const cellPx = PL.s / GRID;
const PTS = BLOBS.flatMap((b, k) => Array.from({length: 7}, (_, i) => ({k, x: b.x + (rnd('bx' + k + i) - 0.5) * 22, y: b.y + (rnd('by' + k + i) - 0.5) * 22})));
const cellAt = (x: number, y: number) => CELLS[Math.min(GRID - 1, Math.max(0, Math.floor((x / 100) * GRID))) * GRID + Math.min(GRID - 1, Math.max(0, Math.floor((y / 100) * GRID)))];
const Shape: React.FC<{k: number; x: number; y: number}> = ({k, x, y}) => {
  const c = BLOBS[k].c;
  if (k === 0) return <rect x={x - 11} y={y - 11} width={22} height={22} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3.5} />;
  if (k === 1) return <circle cx={x} cy={y} r={12} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3.5} />;
  return <polygon points={`${x},${y - 13} ${x + 13},${y + 10} ${x - 13},${y + 10}`} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3.5} />;
};
export const S0702: React.FC = () => {
  const S = useS();
  const grow = S.on('grow') ? (S.f - S.at('grow')) * 1.3 : -1;
  const rej = S.lin('rej', 16);
  const X = (u: number) => PL.x + (u / 100) * PL.s, Y = (u: number) => PL.y + PL.s - (u / 100) * PL.s;
  const u = clamp01((S.f - S.at('probe')) / 150);
  const pr = {x: 50 + 36 * Math.cos(2 * Math.PI * u + 2.2), y: 50 + 32 * Math.sin(2 * Math.PI * u + 2.2)};
  const pc = cellAt(pr.x, pr.y);
  const kOf = (c: typeof CELLS[number]) => (rej > 0.5 && c.rej ? -1 : c.k);
  return (
    <>
      <H color={P.prob}>Regions and boundaries</H>
      <Svg>
        <defs><pattern id="rh" width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={10} height={10} fill={rgba(P.doubt, 0.12)} /><line x1={0} y1={0} x2={0} y2={10} stroke={rgba(P.doubt, 0.6)} strokeWidth={3} /></pattern></defs>
        {CELLS.map(c => c.d <= grow ? (
          <g key={c.i * GRID + c.j}>
            <rect x={PL.x + c.i * cellPx} y={PL.y + PL.s - (c.j + 1) * cellPx} width={cellPx + 0.3} height={cellPx + 0.3} fill={rgba(BLOBS[c.k].c, 0.3 * (c.rej ? 1 - rej : 1))} />
            {c.rej && rej > 0 ? <rect x={PL.x + c.i * cellPx} y={PL.y + PL.s - (c.j + 1) * cellPx} width={cellPx + 0.3} height={cellPx + 0.3} fill="url(#rh)" opacity={rej} /> : null}
          </g>
        ) : null)}
        {S.on('bound') ? CELLS.map(c => {
          const out = [];
          const k = kOf(c);
          if (c.i < GRID - 1 && kOf(CELLS[(c.i + 1) * GRID + c.j]) !== k) out.push(<line key={'v' + c.i + '_' + c.j} x1={PL.x + (c.i + 1) * cellPx} y1={PL.y + PL.s - (c.j + 1) * cellPx} x2={PL.x + (c.i + 1) * cellPx} y2={PL.y + PL.s - c.j * cellPx} stroke={C.text} strokeWidth={3} opacity={S.lin('bound', 14)} />);
          if (c.j < GRID - 1 && kOf(CELLS[c.i * GRID + c.j + 1]) !== k) out.push(<line key={'h' + c.i + '_' + c.j} x1={PL.x + c.i * cellPx} y1={PL.y + PL.s - (c.j + 1) * cellPx} x2={PL.x + (c.i + 1) * cellPx} y2={PL.y + PL.s - (c.j + 1) * cellPx} stroke={C.text} strokeWidth={3} opacity={S.lin('bound', 14)} />);
          return out;
        }) : null}
        <rect x={PL.x} y={PL.y} width={PL.s} height={PL.s} fill="none" stroke={C.line} strokeWidth={3} />
        {PTS.map((p, i) => S.on('pts', (i % 7) * 2) ? <Shape key={i} k={p.k} x={X(p.x)} y={Y(p.y)} /> : null)}
        {S.on('probe') ? <g>
          <circle cx={X(pr.x)} cy={Y(pr.y)} r={20} fill={pc.rej && rej > 0.5 ? P.doubt : BLOBS[pc.k].c} stroke={C.text} strokeWidth={4} />
        </g> : null}
      </Svg>
      <Txt x={PL.x + PL.s - 30} y={PL.y + PL.s + 16} c={C.dim} s={26}>x₁</Txt>
      <Txt x={PL.x - 46} y={PL.y + 4} c={C.dim} s={26}>x₂</Txt>
      <Lbl at="grow" d={20} x={1310} y={360} c={C.text} s={32}>decision regions</Lbl>
      <Lbl at="grow" d={30} x={1310} y={404} c={C.dim} s={24}>where each class's score wins</Lbl>
      <Lbl at="bound" d={10} x={1310} y={480} c={C.text} s={32}>decision boundaries</Lbl>
      <Lbl at="bound" d={20} x={1310} y={524} c={C.dim} s={24}>where the top scores tie</Lbl>
      <Lbl at="rej" d={10} x={1310} y={600} c={P.doubt} s={32}>reject</Lbl>
      <Lbl at="rej" d={20} x={1310} y={644} c={C.dim} s={24}>no class sure enough</Lbl>
      <Lbl at="probe" d={10} x={1310} y={720} c={C.text} s={28}>an input's decision: its region</Lbl>
      <Illus x={PL.x + PL.s - 150} y={PL.y - 44} o={S.lin('pts', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0703 Two classes, one function (× turns into +)
const DP: Plot = {x: 140, y: 330, w: 760, h: 420};
const Frac: React.FC<{n: string; d: string; c?: string}> = ({n, d, c = C.text}) => (
  <div style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 38, color: c, lineHeight: 1.15}}>
    <div>{n}</div><div style={{alignSelf: 'stretch', height: 4, background: c, borderRadius: 2, margin: '4px 0'}} /><div>{d}</div>
  </div>
);
export const S0703: React.FC = () => {
  const S = useS();
  const diff = (x: number) => gA(x) - gB(x);
  const Y = (v: number) => sy_(DP, v, -0.7, 0.7);
  const area = (lo: number, hi: number) => pathOf(DP, diff, lo, hi, -0.7, 0.7, 80) + ` L${sx_(DP, hi)},${Y(0)} L${sx_(DP, lo)},${Y(0)} Z`;
  const rot = S.ease('log', 24, 16);
  const eq = S.lin('eq', 20, 30);
  const logO = S.lin('log', 12);
  return (
    <>
      <H color={P.prob}>Two classes, one function</H>
      <Svg>
        <line x1={DP.x} y1={Y(0)} x2={DP.x + DP.w + 20} y2={Y(0)} stroke={C.dim} strokeWidth={3} />
        <line x1={DP.x} y1={DP.y + DP.h} x2={DP.x} y2={DP.y} stroke={C.dim} strokeWidth={3} />
        <g opacity={0.35 * S.lin('diff', 10)}>
          <path d={pathOf(DP, gA, 0, 100, -0.7, 0.7)} fill="none" stroke={P.c1} strokeWidth={3} strokeDasharray="8 6" />
          <path d={pathOf(DP, gB, 0, 100, -0.7, 0.7)} fill="none" stroke={P.c2} strokeWidth={3} strokeDasharray="8 6" />
        </g>
        {S.on('diff') ? <g opacity={S.lin('diff', 14, 16)}>
          <path d={area(0, XZERO)} fill={rgba(P.c1, 0.35)} />
          <path d={area(XZERO, 100)} fill={rgba(P.c2, 0.35)} />
          <path d={pathOf(DP, diff, 0, 100, -0.7, 0.7)} fill="none" stroke={C.text} strokeWidth={5} />
        </g> : null}
      </Svg>
      <Lbl at="diff" d={4} x={DP.x + 20} y={DP.y - 50} c={C.text} s={32} mono>g(x) = g₁(x) − g₂(x)</Lbl>
      <Lbl at="diff" d={30} x={DP.x} y={DP.y + DP.h + 14} c={P.c1} s={26}>g &gt; 0: choose class 1</Lbl>
      <Lbl at="diff" d={36} x={DP.x + 360} y={DP.y + DP.h + 14} c={P.c2} s={26}>g &lt; 0: choose class 2</Lbl>
      <Txt x={DP.x + DP.w + 16} y={Y(0) - 16} c={C.dim} s={22}>x</Txt>
      <In at="chips" x={140} y={860} w={900}>
        <div style={{display: 'flex', gap: 18}}><Chip color={C.slate} size={26}>dichotomizer: K = 2</Chip><Chip color={C.slate} size={26}>polychotomizer: K ≥ 3</Chip></div>
      </In>
      <In at="ratio" x={1020} y={330} w={860}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 38, color: C.gold, opacity: logO, width: logO > 0 ? 70 : 0, overflow: 'hidden'}}>log</span>
          <Frac n="p(x|C₁)" d="p(x|C₂)" c={P.prob} />
          <svg width={60} height={60} viewBox="-30 -30 60 60"><g transform={`rotate(${45 * (1 - rot)})`}><line x1={-18} y1={0} x2={18} y2={0} stroke={C.text} strokeWidth={6} strokeLinecap="round" /><line x1={0} y1={-18} x2={0} y2={18} stroke={C.text} strokeWidth={6} strokeLinecap="round" /></g></svg>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 38, color: C.gold, opacity: logO * (1 - eq), width: logO > 0 ? 70 : 0, overflow: 'hidden'}}>log</span>
          <div style={{opacity: 1 - 0.75 * eq, position: 'relative'}}>
            <Frac n="P(C₁)" d="P(C₂)" c={C.slate} />
            {eq > 0 ? <div style={{position: 'absolute', left: -8, right: -8, top: '50%', height: 5, background: P.loss, transform: 'rotate(-20deg)', opacity: eq}} /> : null}
          </div>
        </div>
      </In>
      <Lbl at="ratio" d={14} x={1020} y={520} c={C.dim} s={26}>likelihood ratio × prior ratio</Lbl>
      <Lbl at="log" d={40} x={1020} y={570} c={C.gold} s={28}>log odds = log likelihood ratio + log prior ratio</Lbl>
      <Lbl at="eq" d={10} x={1020} y={650} c={C.dim} s={26} mono>P(C₁) = P(C₂): log 1 = 0</Lbl>
      <Lbl at="eq" d={30} x={1020} y={700} c={P.prob} s={30}>the likelihood ratio decides alone</Lbl>
      <Illus x={DP.x + DP.w - 140} y={DP.y - 46} o={S.lin('diff', 10)} t="for example" />
    </>
  );
};

// ---------------------------------------------------------------- the six baskets: arrangement helpers
const BX0 = 250, BSTEP = 250;
const arrange = (sel: number[]) => {
  const order = [...sel, ...[0, 1, 2, 3, 4, 5].filter(i => !sel.includes(i))];
  const pos: {x: number; y: number; on: boolean}[] = [];
  order.forEach((b, k) => { pos[b] = {x: BX0 + k * BSTEP + (k >= sel.length ? 70 : 0), y: k >= sel.length ? 700 : 640, on: k < sel.length}; });
  return pos;
};
const ALL = [0, 1, 2, 3, 4, 5], MILK = [0, 1, 2, 5], BAN = [0, 2];
const Bracket: React.FC<{x1: number; x2: number; y: number; label: string; c?: string}> = ({x1, x2, y, label, c = C.gold}) => (
  <g>
    <path d={`M${x1},${y + 22} L${x1},${y} L${x2},${y} L${x2},${y + 22}`} fill="none" stroke={c} strokeWidth={5} strokeLinejoin="round" />
    <text x={(x1 + x2) / 2} y={y - 16} textAnchor="middle" fill={c} fontFamily={FONT} fontWeight={700} fontSize={26}>{label}</text>
  </g>
);
type Stage = {cue: string; sel: number[]; lit: Item[]; label: string};
const useBaskets = (stages: Stage[]) => {
  const S = useS();
  let cur = 0;
  stages.forEach((s, i) => { if (S.on(s.cue)) cur = i; });
  const prev = arrange(stages[Math.max(0, cur - 1)].sel), now = arrange(stages[cur].sel);
  const t = cur === 0 ? 1 : S.sp(stages[cur].cue, 0, {damping: 16, stiffness: 100});
  const pos = now.map((p, i) => ({x: lerp(prev[i].x, p.x, t), y: lerp(prev[i].y, p.y, t), on: p.on}));
  const st = stages[cur];
  const sx = st.sel.map(i => now[i].x);
  return {pos, st, bx1: lerp(Math.min(...stages[Math.max(0, cur - 1)].sel.map(i => prev[i].x)), Math.min(...sx), t) - 90, bx2: lerp(Math.max(...stages[Math.max(0, cur - 1)].sel.map(i => prev[i].x)), Math.max(...sx), t) + 90};
};
const BasketRow: React.FC<{pos: {x: number; y: number; on: boolean}[]; lit: Item[]; o?: number}> = ({pos, lit, o = 1}) => (
  <g opacity={o}>{BASKETS.map((b, i) => <Basket key={i} x={pos[i].x} y={pos[i].y} items={b} n={i + 1} lit={pos[i].on && has(b, lit)} o={pos[i].on ? 1 : 0.22} s={0.95} />)}</g>
);
const Ruler: React.FC<{x: number; y: number; U: number; n?: number; label1: string}> = ({x, y, U, n = 2, label1}) => (
  <g>
    <line x1={x} y1={y} x2={x + n * U + 30} y2={y} stroke={C.dim} strokeWidth={4} />
    {Array.from({length: n + 1}, (_, k) => (
      <g key={k}>
        <line x1={x + k * U} y1={y - 14} x2={x + k * U} y2={y + 14} stroke={C.dim} strokeWidth={4} />
        <text x={x + k * U} y={y + 44} textAnchor="middle" fill={k === 1 ? C.text : C.dim} fontFamily={MONO} fontWeight={700} fontSize={26}>{k}</text>
      </g>
    ))}
    <text x={x + U} y={y + 76} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={22}>{label1}</text>
  </g>
);

// ---------------------------------------------------------------- S0801 Rules from baskets
export const S0801: React.FC = () => {
  const S = useS();
  const per = Math.max(10, (S.at('slots') - S.at('baskets')) / 6.6);
  const fly = S.ease('slots', 26);
  const pos = arrange(ALL);
  return (
    <>
      <H color={C.gold}>Rules from baskets</H>
      <In at="card" x={1100} y={150} w={700}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '20px 28px', borderRadius: 22, background: C.panel, border: `3px solid ${C.gold}`}}>
          <div style={{width: 150, height: 90, borderRadius: 14, border: `3px dashed ${C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 700, color: C.text}}>{fly >= 1 ? '' : 'X'}</div>
          <div style={{fontFamily: MONO, fontSize: 56, color: C.gold, fontWeight: 700}}>→</div>
          <div style={{width: 150, height: 90, borderRadius: 14, border: `3px dashed ${C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 700, color: C.text}}>{fly >= 1 ? '' : 'Y'}</div>
        </div>
      </In>
      <Lbl at="card" d={14} x={1140} y={300} c={C.dim} s={24}>antecedent</Lbl>
      <Lbl at="card" d={18} x={1440} y={300} c={C.dim} s={24}>consequent</Lbl>
      <Lbl at="card" d={30} x={140} y={300} c={C.text} s={34}>people who buy X also buy Y</Lbl>
      <Lbl at="card" d={50} x={140} y={354} c={C.dim} s={28}>basket analysis</Lbl>
      <Svg>
        {BASKETS.map((b, i) => {
          if (!S.on('baskets', i * per)) return null;
          const t = S.sp('baskets', i * per, {damping: 12, stiffness: 120});
          return <Basket key={i} x={pos[i].x} y={lerp(-120, pos[i].y, t)} items={b} n={i + 1} s={0.95} />;
        })}
        {S.on('slots') ? <>
          <ItemIcon k="milk" x={lerp(pos[0].x - 44, 1203, fly)} y={lerp(pos[0].y - 30, 223, fly)} s={lerp(0.95, 1.5, fly)} />
          <ItemIcon k="bananas" x={lerp(pos[0].x, 1503, fly)} y={lerp(pos[0].y - 30, 223, fly)} s={lerp(0.95, 1.5, fly)} />
        </> : null}
      </Svg>
      <Lbl at="slots" d={26} x={1140} y={350} c={C.gold} s={34}>milk → bananas</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0802 Support, confidence, lift (the narrowing bracket)
export const S0802: React.FC = () => {
  const S = useS();
  const stages: Stage[] = [
    {cue: 'sup', sel: ALL, lit: ['milk', 'bananas'], label: 'all baskets'},
    {cue: 'conf', sel: MILK, lit: ['milk', 'bananas'], label: 'the milk baskets'},
    {cue: 'swap', sel: BAN, lit: ['milk', 'bananas'], label: 'the banana baskets'},
    {cue: 'lift', sel: MILK, lit: ['milk', 'bananas'], label: 'the milk baskets'},
  ];
  const {pos, st, bx1, bx2} = useBaskets(stages);
  const val = S.on('lift') ? '' : S.on('swap') ? 'bananas → milk: 2 of 2' : S.on('conf') ? 'confidence: 2 of 4' : 'support: 2 of 6';
  const U = 300, RX = 360, RY = 900;
  const lb = S.ease('lift', 26, 20);
  return (
    <>
      <H color={C.gold}>Support, confidence, lift</H>
      <In at="sup" x={1300} y={150} w={520}><Chip color={C.gold} size={34} mono>{S.on('swap') && !S.on('lift') ? 'bananas → milk' : 'milk → bananas'}</Chip></In>
      <Svg>
        <BasketRow pos={pos} lit={st.lit} />
        {S.on('sup') ? <g opacity={S.lin('sup', 10)}><Bracket x1={bx1} x2={bx2} y={470} label={st.label} /></g> : null}
        {S.on('lift') ? <g opacity={S.lin('lift', 12)}>
          <Ruler x={RX} y={RY} U={U} label1="as common as usual" />
          <rect x={RX} y={RY - 40} width={1.5 * U * lb} height={26} rx={8} fill={rgba(C.green, 0.75)} />
        </g> : null}
        {S.on('thr') ? <g opacity={S.lin('thr', 12)}>
          <circle cx={bx1} cy={470} r={9} fill={C.slate} />
          <circle cx={bx2} cy={470} r={9} fill={C.slate} />
        </g> : null}
      </Svg>
      {val ? <Txt x={140} y={300} c={C.gold} s={40} mono>{val}</Txt> : null}
      <Lbl at="conf" d={20} x={140} y={360} c={C.dim} s={26} o={S.on('swap') ? 0 : 1}>only half the milk buyers buy bananas</Lbl>
      <Lbl at="swap" d={20} x={140} y={360} c={C.dim} s={26} o={S.on('lift') ? 0 : 1}>everyone who buys bananas buys milk</Lbl>
      <Lbl at="lift" d={6} x={140} y={300} c={C.green} s={36} mono>lift = confidence ÷ how common Y is</Lbl>
      <Lbl at="lift" d={30} x={RX + 1.5 * U + 20} y={RY - 58} c={C.green} s={30}>milk → bananas: 1.5</Lbl>
      <Lbl at="lift" d={40} x={RX + 2 * U + 80} y={RY - 4} c={C.dim} s={24}>bananas are in 2 of 6 baskets anyway</Lbl>
      <Lbl at="thr" d={10} x={bx1 - 10} y={404} c={C.slate} s={24}>min support</Lbl>
      <Lbl at="thr" d={16} x={bx2 - 170} y={404} c={C.slate} s={24}>min confidence</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0803 Pause: milk and chocolate
export const S0803: React.FC = () => {
  const S = useS();
  const stages: Stage[] = [
    {cue: 'q', sel: MILK, lit: ['milk', 'chocolate'], label: 'the milk baskets'},
    {cue: 'wide', sel: ALL, lit: ['chocolate'], label: 'everyone'},
  ];
  const {pos, st, bx1, bx2} = useBaskets(stages);
  const U = 380, RX = 360, RY = 880;
  const b1 = S.ease('ruler', 26, 10), b2 = S.ease('cmp', 26, 6);
  void count;
  return (
    <>
      <H color={C.gold}>Milk and chocolate</H>
      <Ring x={1740} y={200} />
      <In at="q" x={1300} y={150} w={420}><Chip color={C.gold} size={34} mono>milk → chocolate</Chip></In>
      <Svg>
        <BasketRow pos={pos} lit={st.lit} />
        <Bracket x1={bx1} x2={bx2} y={470} label={st.label} />
        {S.on('ruler') ? <g opacity={S.lin('ruler', 12)}>
          <Ruler x={RX} y={RY} U={U} n={2} label1="as common as usual (5/6)" />
          <rect x={RX} y={RY - 40} width={0.9 * U * b1} height={26} rx={8} fill={rgba(P.loss, 0.75)} />
        </g> : null}
        {S.on('cmp') ? <rect x={RX} y={RY - 104} width={1.5 * U * b2} height={26} rx={8} fill={rgba(C.green, 0.75)} /> : null}
      </Svg>
      <Txt x={140} y={300} c={C.gold} s={40} mono>{S.on('wide') ? '5 of 6 bought chocolate anyway' : 'confidence: 3 of 4'}</Txt>
      {!S.on('wide') ? <Lbl at="q" d={30} x={140} y={360} c={C.text} s={32}>does buying milk make chocolate more likely?</Lbl> : null}
      <Lbl at="ruler" d={30} x={RX + 0.9 * U + 20} y={RY - 52} c={P.loss} s={30}>milk → chocolate: 0.9</Lbl>
      <Lbl at="ruler" d={40} x={RX + 2 * U + 80} y={RY - 30} c={C.dim} s={24}>(3/4) ÷ (5/6) = 0.9</Lbl>
      <Lbl at="cmp" d={20} x={RX + 1.5 * U + 20} y={RY - 120} c={C.green} s={30}>bananas → milk: 1.5</Lbl>
    </>
  );
};
