// Chapters 9 and 10: finding the rules; close.
import React from 'react';
import {halftone} from '@remotion/effects/halftone';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Chip, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, Coin, lerp, clamp01, BASKETS, Basket, ItemIcon, Item, has, count, confidence, MINSUP, MINCONF, NC, NI, U, V, BOUGHT, ck, xx} from './_shared';
import {LossTable} from './b';

// ---------------------------------------------------------------- S0901 Frequent itemsets (the lattice)
type LN = {id: string; items: Item[]; x: number; y: number};
const SINGLES: LN[] = [{id: 'm', items: ['milk'], x: 420, y: 830}, {id: 'b', items: ['bananas'], x: 740, y: 830}, {id: 'c', items: ['chocolate'], x: 1060, y: 830}];
const PAIRS_N: LN[] = [{id: 'mb', items: ['milk', 'bananas'], x: 420, y: 630}, {id: 'mc', items: ['milk', 'chocolate'], x: 740, y: 630}, {id: 'bc', items: ['bananas', 'chocolate'], x: 1060, y: 630}];
const TRIPLE: LN = {id: 'mbc', items: ['milk', 'bananas', 'chocolate'], x: 740, y: 420};
const EDGES: [LN, LN][] = [[PAIRS_N[0], SINGLES[0]], [PAIRS_N[0], SINGLES[1]], [PAIRS_N[1], SINGLES[0]], [PAIRS_N[1], SINGLES[2]], [PAIRS_N[2], SINGLES[1]], [PAIRS_N[2], SINGLES[2]], [TRIPLE, PAIRS_N[0]], [TRIPLE, PAIRS_N[1]], [TRIPLE, PAIRS_N[2]]];
const MINI = (i: number) => ({x: 1420 + (i % 3) * 180, y: 560 + Math.floor(i / 3) * 210});
export const S0901: React.FC = () => {
  const S = useS();
  const step = (cue: string) => (S.on(cue) ? Math.min(6, Math.floor((S.f - S.at(cue, 10)) / 8) + 1) : 0);
  const k1 = step('p1'), k2 = step('p2');
  const seen = (items: Item[], k: number) => BASKETS.slice(0, Math.max(0, k)).filter(b => has(b, items)).length;
  const cursor = S.on('p2') ? k2 : S.on('p1') ? k1 : 0;
  const shrink = S.on('prune') ? 1 - S.ease('prune', 20, 24) : 1;
  const pass = S.on('count') ? 'stop: 2 passes' : S.on('p2') ? 'pass 2' : S.on('p1') ? 'pass 1' : '';
  const Node: React.FC<{n: LN; cnt: number | null; done: boolean; o?: number; s?: number}> = ({n, cnt, done, o = 1, s = 1}) => {
    const freq = cnt !== null && cnt >= MINSUP;
    const col = !done ? C.slate : freq ? C.green : P.loss;
    const w = 70 + 64 * n.items.length;
    return (
      <g opacity={o} transform={`translate(${n.x} ${n.y}) scale(${s})`}>
        <rect x={-w / 2} y={-44} width={w} height={88} rx={16} fill={done && freq ? rgba(C.green, 0.16) : C.panel} stroke={col} strokeWidth={3.5} strokeDasharray={done ? undefined : '8 6'} />
        {n.items.map((it, i) => <ItemIcon key={it} k={it} x={-w / 2 + 50 + i * 64} y={-2} s={0.8} />)}
        {cnt !== null ? <text x={w / 2 - 22} y={12} textAnchor="end" fill={col} fontFamily={MONO} fontWeight={700} fontSize={32}>{cnt}</text> : null}
      </g>
    );
  };
  return (
    <>
      <H color={C.gold}>Frequent itemsets</H>
      <Svg>
        {EDGES.map(([a, b], i) => {
          const pruned = a.id === 'mbc' && b.id === 'bc' && S.on('prune');
          return <line key={i} x1={a.x} y1={a.y + 44} x2={b.x} y2={b.y - 44} stroke={pruned ? P.loss : C.line} strokeWidth={pruned ? 5 : 3} opacity={(a.id === 'mbc' ? shrink : 1) * S.lin('lat', 12, 10)} />;
        })}
        {SINGLES.map(n => <Node key={n.id} n={n} cnt={S.on('p1') ? seen(n.items, k1) : null} done={k1 >= 6} o={S.lin('lat', 12)} />)}
        {PAIRS_N.map(n => <Node key={n.id} n={n} cnt={S.on('p2') ? seen(n.items, k2) : null} done={k2 >= 6} o={S.lin('lat', 12, 6)} />)}
        {shrink > 0.02 ? <Node n={TRIPLE} cnt={null} done={false} o={S.lin('lat', 12, 12)} s={shrink} /> : null}
        {BASKETS.map((b, i) => <Basket key={i} x={MINI(i).x} y={MINI(i).y} items={b} n={i + 1} s={0.72} lit={cursor - 1 === i} o={S.lin('p1', 10)} />)}
      </Svg>
      <In at="lat" d={20} x={140} y={300} w={760}><Chip color={C.slate} size={26}>minimum support: 2 baskets (illustration)</Chip></In>
      <Lbl at="lat" d={60} x={140} y={360} c={C.dim} s={28}>adding an item never raises support</Lbl>
      {pass ? <Txt x={1340} y={330} c={C.gold} s={40} mono>{pass}</Txt> : null}
      <Lbl at="prune" d={30} x={TRIPLE.x + 90} y={TRIPLE.y - 30} c={P.loss} s={28}>pruned, never counted</Lbl>
      <Lbl at="count" d={30} x={1340} y={390} c={C.dim} s={24}>n items in the largest: at most n + 1 passes</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0902 From itemsets to rules (the ratchet)
const RuleCard: React.FC<{x: number; y: number; t: string; conf: number; show: number; frac: string}> = ({x, y, t, conf, show, frac}) => {
  const ok = conf >= MINCONF;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 330, opacity: show, padding: '14px 18px', borderRadius: 16, background: C.panel, border: `2.5px solid ${show >= 1 ? (ok ? C.green : P.loss) : C.line}`}}>
      <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{t}</div>
      <div style={{position: 'relative', height: 26, marginTop: 12, borderRadius: 8, background: rgba('#ffffff', 0.08)}}>
        <div style={{width: `${conf * 100 * show}%`, height: '100%', borderRadius: 8, background: ok ? rgba(C.green, 0.7) : rgba(P.loss, 0.7)}} />
        <div style={{position: 'absolute', left: `${MINCONF * 100}%`, top: -6, bottom: -6, borderLeft: `3px dashed ${C.text}`}} />
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily: MONO, fontSize: 24, color: C.dim}}><span>{frac}</span>{show >= 1 ? (ok ? ck(1, C.green, 30) : xx(1, P.loss, 30)) : null}</div>
    </div>
  );
};
const Ratchet: React.FC<{x: number; y: number; r: number; rot: number; lift: number}> = ({x, y, r, rot, lift}) => {
  const n = 12;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 2 * Math.PI, a1 = ((i + 1) / n) * 2 * Math.PI;
    const p0 = [Math.cos(a0) * r * 0.78, Math.sin(a0) * r * 0.78], p1 = [Math.cos(a1 - 0.02) * r, Math.sin(a1 - 0.02) * r], p2 = [Math.cos(a1) * r * 0.78, Math.sin(a1) * r * 0.78];
    d += `${i ? 'L' : 'M'}${p0[0].toFixed(1)},${p0[1].toFixed(1)} L${p1[0].toFixed(1)},${p1[1].toFixed(1)} L${p2[0].toFixed(1)},${p2[1].toFixed(1)} `;
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`rotate(${rot})`}><path d={d + 'Z'} fill={rgba(C.gold, 0.2)} stroke={C.gold} strokeWidth={4} strokeLinejoin="round" /><circle r={r * 0.2} fill={C.gold} /></g>
      <g transform={`rotate(${-lift * 14} ${r * 1.25} ${-r * 0.9})`}><line x1={r * 1.25} y1={-r * 0.9} x2={r * 0.55} y2={-r * 0.82} stroke={C.text} strokeWidth={6} strokeLinecap="round" /><circle cx={r * 1.25} cy={-r * 0.9} r={8} fill={C.text} /></g>
    </g>
  );
};
const Tile: React.FC<{x: number; y: number; t: string; c?: string}> = ({x, y, t, c = C.blue}) => (
  <div style={{position: 'absolute', left: x - 38, top: y - 38, width: 76, height: 76, borderRadius: 14, background: rgba(c, 0.22), border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>{t}</div>
);
export const S0902: React.FC = () => {
  const S = useS();
  const s1 = S.ease('split', 26, 10), s2 = S.ease('split2', 26);
  const mv = S.ease('ratchet', 30), bk = S.ease('back', 30);
  const cPos = mv - bk; // 1 = C in the antecedent
  const TY = 780;
  const ax = (k: number) => lerp([680, 770][k], [590, 680][k], cPos);
  const cx = lerp(990, 770, cPos), cy = TY - 90 * Math.sin(Math.PI * clamp01(S.on('back') ? bk : mv)) * (S.on('ratchet') ? 1 : 0);
  return (
    <>
      <H color={C.gold}>From itemsets to rules</H>
      {/* milk + chocolate */}
      <In at="split" x={330} y={280} w={300}><Chip color={C.green} size={28}>milk + chocolate</Chip></In>
      <RuleCard x={lerp(330, 140, s1)} y={350} t="milk → chocolate" conf={confidence('milk', 'chocolate')} show={s1} frac="3/4" />
      <RuleCard x={lerp(330, 500, s1)} y={350} t="chocolate → milk" conf={confidence('chocolate', 'milk')} show={s1} frac="3/5" />
      {/* milk + bananas */}
      <In at="split2" x={1220} y={280} w={300}><Chip color={C.green} size={28}>milk + bananas</Chip></In>
      <RuleCard x={lerp(1220, 1030, s2)} y={350} t="bananas → milk" conf={confidence('bananas', 'milk')} show={s2} frac="2/2" />
      <RuleCard x={lerp(1220, 1390, s2)} y={350} t="milk → bananas" conf={confidence('milk', 'bananas')} show={s2} frac="1/2" />
      <Lbl at="split" d={30} x={860} y={300} c={C.dim} s={22}>min confidence 0.7 (illustration)</Lbl>
      {S.on('tiles') ? <div style={{opacity: S.lin('tiles', 12)}}>
        <Tile x={ax(0)} y={TY} t="A" /><Tile x={ax(1)} y={TY} t="B" />
        <Tile x={cx} y={cy} t="C" c={C.gold} />
        <Tile x={1080} y={TY} t="D" />
        <div style={{position: 'absolute', left: 868, top: TY - 34, fontFamily: MONO, fontSize: 56, fontWeight: 700, color: C.text}}>→</div>
        <Txt x={520} y={TY + 56} c={C.dim} s={24}>antecedent</Txt>
        <Txt x={960} y={TY + 56} c={C.dim} s={24}>consequent</Txt>
      </div> : null}
      <Lbl at="tiles" d={10} x={520} y={640} c={C.text} s={28}>more items in the consequent: more specific</Lbl>
      {S.on('tiles') ? <Svg><g opacity={S.lin('tiles', 12, 10)}><Ratchet x={1450} y={TY} r={90} rot={30 * mv - 30 * bk} lift={S.on('back') ? Math.sin(Math.PI * bk) : 0} /></g></Svg> : null}
      <Lbl at="ratchet" d={30} x={1240} y={TY + 120} c={C.green} s={26}>into the antecedent: confidence can only rise</Lbl>
      <Lbl at="ratchet" d={40} x={1240} y={TY + 160} c={C.dim} s={24} mono>conf(ABC → D) ≥ conf(AB → CD)</Lbl>
      <Lbl at="back" d={30} x={1240} y={TY - 170} c={P.loss} s={26}>into the consequent: it can't rise</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0903 Association is not cause (the factor split)
const GX = 1300, GY = 480, CS = 24;
export const S0903: React.FC = () => {
  const S = useS();
  const hid = S.lin('hidden', 16);
  const sp = S.ease('split', 30);
  const items: [string, number, number][] = [['baby food', 340, 820], ['diapers', 640, 860], ['milk', 940, 820]];
  return (
    <>
      <H color={C.gold}>Association is not cause</H>
      <Svg>
        {S.on('tri') ? [[0, 1], [1, 2], [0, 2]].map(([a, b], i) => (
          <path key={i} d={`M${items[a][1]},${items[a][2] - 50} Q${(items[a][1] + items[b][1]) / 2},${Math.min(items[a][2], items[b][2]) - (i === 2 ? 150 : 90)} ${items[b][1]},${items[b][2] - 50}`} fill="none" stroke={C.slate} strokeWidth={4} opacity={S.lin('tri', 12, 10 + i * 6) * (1 - hid)} />
        )) : null}
        {S.on('tri') ? items.map(([k, x, y]) => <ItemIcon key={k} k={k as any} x={x} y={y} s={1.7} o={S.lin('tri', 12)} />) : null}
        {S.on('hidden') ? items.map(([k, x, y], i) => <Arrow key={k} x1={640} y1={530} x2={x} y2={y - 60} at="hidden" d={16 + i * 6} color={P.prob} w={4} />) : null}
        {/* the recommendation table */}
        {S.on('table') ? <g opacity={S.lin('table', 14) * (1 - 0.7 * sp)}>
          {BOUGHT.map((row, i) => row.map((b, j) => (
            <g key={i + '_' + j}>
              <rect x={GX + j * CS} y={GY + i * CS} width={CS - 2} height={CS - 2} fill={rgba('#ffffff', 0.04)} stroke={rgba(C.line, 0.6)} strokeWidth={1} />
              {b ? <circle cx={GX + j * CS + CS / 2 - 1} cy={GY + i * CS + CS / 2 - 1} r={6} fill={P.prob} /> : null}
            </g>
          )))}
        </g> : null}
        {sp > 0 ? <g>
          {U.map((u, i) => u.map((w, f) => <rect key={'u' + i + f} x={lerp(GX, GX - 66, sp) + f * CS} y={GY + i * CS} width={CS - 2} height={CS - 2} fill={rgba(P.prob, 0.15 + 0.85 * w)} opacity={sp} />))}
          {V.map((row, f) => row.map((w, j) => <rect key={'v' + f + j} x={GX + j * CS} y={lerp(GY, GY - 66, sp) + f * CS} width={CS - 2} height={CS - 2} fill={rgba(C.gold, 0.15 + 0.85 * w)} opacity={sp} />))}
        </g> : null}
      </Svg>
      {items.map(([k, x, y]) => <Lbl key={k} at="tri" d={8} x={x} y={y + 50} c={C.text} s={26} center>{k}</Lbl>)}
      <In at="hidden" x={480} y={440} w={320} from="pop">
        <div style={{height: 86, borderRadius: 18, border: `3px dashed ${P.prob}`, background: rgba(P.prob, 0.12), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.text}}>baby at home<span style={{fontSize: 20, color: C.dim, fontWeight: 600}}>hidden</span></div>
      </In>
      <Lbl at="hidden" d={50} x={140} y={340} c={C.dim} s={26}>one hidden cause instead of three links</Lbl>
      <Lbl at="table" d={10} x={GX} y={GY + NC * CS + 14} c={C.dim} s={22}>customers × items · mostly empty</Lbl>
      <Illus x={GX + NI * CS + 20} y={GY + NC * CS - 34} o={S.lin('table', 10)} />
      <Lbl at="split" d={20} x={GX - 74} y={GY - 40} c={P.prob} s={22}>baby?</Lbl>
      <Lbl at="split" d={20} x={GX + NI * CS + 20} y={GY - 66} c={C.gold} s={22}>2 factors × items</Lbl>
      <Lbl at="split" d={20} x={GX - 300} y={GY + 140} c={P.prob} s={22}>customers × 2 factors</Lbl>
      <Lbl at="split" d={40} x={1150} y={880} c={C.text} s={26}>{NC} × {NI} = {NC * NI} numbers → {NC * 2} + {2 * NI} = {NC * 2 + 2 * NI}</Lbl>
      <Lbl at="split" d={50} x={1150} y={924} c={C.dim} s={24}>a much smaller description</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S1001 Back to the coin (halftone)
const STARS = [[180, 120, 34], [420, 80, 24], [330, 300, 28], [620, 160, 20], [1220, 100, 30], [1300, 320, 22], [1150, 260, 18]];
const star = (x: number, y: number, r: number) => Array.from({length: 10}, (_, i) => { const a = (i / 10) * 2 * Math.PI - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; return `${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`; }).join(' ');
export const S1001: React.FC = () => {
  const S = useS();
  const dot = 1 + 15 * S.ease('print', 50, 40);
  const printO = 1 - S.lin('coin', 20);
  const land = S.ease('land', 30);
  const old = (
    <svg width={1400} height={520}>
      <rect width={1400} height={520} fill="#e9e1cc" />
      {STARS.map(([x, y, r], i) => <polygon key={i} points={star(x, y, r)} fill="#c59a2b" />)}
      <circle cx={760} cy={250} r={150} fill="#7a6bd8" /><ellipse cx={710} cy={200} rx={50} ry={30} fill="#b8aef0" /><rect x={660} y={390} width={200} height={50} rx={12} fill="#5a4630" />
      <path d={`M1040,330 L1250,330 L1230,470 L1060,470 Z`} fill="#8a5a3c" /><path d="M1250,360 Q1310,380 1250,430" fill="none" stroke="#8a5a3c" strokeWidth={14} />
      <ellipse cx={1145} cy={330} rx={105} ry={22} fill="#3b2416" />
    </svg>
  );
  return (
    <>
      {printO > 0.01 ? <div style={{opacity: printO}}>
        <Fx x={260} y={230} w={1400} h={520} effects={dot > 1.5 ? [halftone({dotSize: dot, dotSpacing: dot, colorMode: 'source'})] : []}>{old}</Fx>
        <Lbl at="print" d={10} x={260} y={190} c={C.dim} s={26}>stars · crystal balls · coffee cups</Lbl>
        <Lbl at="print" d={90} x={260} y={790} c={C.text} s={34}>probability: a few hundred years old</Lbl>
      </div> : null}
      <Svg>
        {S.on('coin') ? <g opacity={S.lin('coin', 14, 10)}>
          <Coin x={960} y={lerp(380, 450, land)} r={lerp(90, 110, land)} sx={S.on('land') && land < 1 ? Math.cos(land * 6 * Math.PI) : 1} face={land >= 1 ? 'P(H) ≈ 2/3' : '?'} fs={land >= 1 ? 24 : undefined} />
        </g> : null}
        {S.on('r1') ? <g opacity={S.lin('r1', 12)}>
          <rect x={470} y={330} width={70} height={90} fill={rgba(P.c1, 0.8)} /><rect x={470} y={420} width={70} height={150} fill={rgba(P.c2, 0.75)} />
        </g> : null}
        {S.on('r3') ? <g opacity={S.lin('r3', 12)}>
          <defs><pattern id="hz" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={12} height={12} fill={rgba(P.doubt, 0.12)} /><line x1={0} y1={0} x2={0} y2={12} stroke={rgba(P.doubt, 0.7)} strokeWidth={4} /></pattern></defs>
          <rect x={800} y={620} width={320} height={50} rx={8} fill="url(#hz)" stroke={P.doubt} strokeWidth={2} />
        </g> : null}
      </Svg>
      <Lbl at="r1" d={6} x={505} y={590} c={P.prob} s={28} center>Bayes' rule</Lbl>
      {S.on('r2') ? <div style={{opacity: S.lin('r2', 12), position: 'absolute', left: 1240, top: 300, transform: 'scale(0.62)', transformOrigin: '0 0'}}>
        <LossTable x={0} y={0} heads={['1', '2']} c0={220} cw={150} rh={70} s={30} rows={[{a: 'choose 1', cells: ['0', '10']}, {a: 'choose 2', cells: ['5', '0']}, {a: 'reject', cells: ['1', '1']}]} />
      </div> : null}
      <Lbl at="r2" d={6} x={1400} y={590} c={P.loss} s={28} center>what mistakes cost</Lbl>
      <Lbl at="r3" d={6} x={960} y={686} c={P.doubt} s={28} center>say so</Lbl>
      <In at="land" d={30} x={260} y={780} w={1400}>
        <div style={{padding: '22px 34px', borderRadius: 22, background: rgba(C.bg, 0.9), border: `3px solid ${C.gold}`, textAlign: 'center'}}>
          <T s={38} w={700} center lh={1.3}>Turn what you know into probabilities, weigh each choice by what its mistakes would cost, and when no choice is sure enough, say so.</T>
        </div>
      </In>
      <Illus x={1520} y={190} o={S.lin('print', 10) * printO} />
    </>
  );
};
