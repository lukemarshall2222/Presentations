// Chapter 6: Problem 4, how mixed after the split? (P4-Q … P4-W4).
import React from 'react';
import {C, FONT, MONO, rgba, useS, Ring, interpolate, CL} from '../kit';
import {Illus} from '../fx';
import {QCard, QStrip, Answer, Banner, Work, Lab, GChip, ez, lin, win, clamp01, lerp} from '../motifs';

const CARD = {x: 100, y: 130, w: 1500, h: 860};
// Age, Income, House, Approve (as the set gives them)
export const L10 = [
  ['50–', '50–100K', 'own', 'no'], ['50–', '100–200K', 'own', 'yes'], ['30–40', '50–100K', 'own', 'yes'], ['30–40', '100–200K', 'own', 'yes'],
  ['20–30', '0–50K', 'rent', 'no'], ['20–30', '0–50K', 'rent', 'no'], ['20–30', '100–200K', 'rent', 'no'], ['30–40', '50–100K', 'rent', 'no'],
  ['30–40', '100–200K', 'rent', 'yes'], ['50–', '100–200K', 'rent', 'yes'],
];
const STRIP4 = 'Renters, split by Age: the entropy of rent → 30–40, then the weighted entropy';
const BANDS = ['20–30', '30–40', '50–'];
const yn = (v: string) => (v === 'yes' ? C.blue : C.red);
const W4 = [130, 190, 130, 150];

const Row: React.FC<{r: string[]; w?: number[]; h?: number; s?: number; lit?: number[]; o?: number; color?: boolean}> = ({r, w = W4, h = 46, s = 27, lit = [], o = 1, color}) => (
  <div style={{display: 'flex', gap: 6, opacity: o}}>
    {r.map((v, i) => {
      const l = lit[i] ?? 0;
      const c = color && i === 3 ? yn(v) : undefined;
      return <div key={i} style={{width: w[i], height: h, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 600, color: c ?? C.text,
        background: l > 0 ? rgba(C.gold, 0.22 * l) : rgba(C.panel2, 0.9), border: `2px solid ${l > 0 ? rgba(C.gold, 0.4 + 0.6 * l) : rgba(C.line, 0.9)}`}}>{v}</div>;
    })}
  </div>
);
const Head: React.FC<{w?: number[]; lit?: number[]}> = ({w = W4, lit = []}) => (
  <div style={{display: 'flex', gap: 6}}>
    {['Age', 'Income', 'House', 'Approve'].map((t, i) => <div key={i} style={{width: w[i], textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: (lit[i] ?? 0) > 0.5 ? C.gold : C.dim}}>{t}</div>)}
  </div>
);

/** The tree: House → own / rent; rent → Age → three leaves. Coordinates absolute. */
const Tree: React.FC<{x: number; y: number; rent?: number; leaves?: number; ageLit?: number; s?: number; leafVals?: (string | null)[]; spread?: number}> = ({x, y, rent = 1, leaves = 1, ageLit = 0, s = 1, leafVals, spread = 150}) => {
  const root = [x, y], own = [x - 170 * s, y + 130 * s], rn = [x + 130 * s, y + 130 * s];
  const age = [x + 130 * s, y + 130 * s];
  const lv = [-spread, 0, spread].map(dx => [age[0] + dx * s, age[1] + 140 * s]);
  const box = (q: number[], t: string, c: string, w = 140, o = 1, lit = 0, dash = false) => (
    <div style={{position: 'absolute', left: q[0] - (w * s) / 2, top: q[1] - 28 * s, width: w * s, height: 56 * s, borderRadius: 12, border: `2.5px ${dash ? 'dashed' : 'solid'} ${lit > 0 ? C.gold : c}`, background: lit > 0 ? rgba(C.gold, 0.2 * lit) : rgba(C.panel2, 0.95),
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26 * s, fontWeight: 800, color: lit > 0.5 ? C.gold : C.text, opacity: o, boxShadow: lit > 0 ? `0 0 ${24 * lit}px ${rgba(C.gold, 0.4)}` : undefined}}>{t}</div>
  );
  const ln = (a: number[], b: number[], p: number, t?: string) => (p <= 0 ? null : <g>
    <line x1={a[0]} y1={a[1] + 28 * s} x2={lerp(a[0], b[0], p)} y2={lerp(a[1] + 28 * s, b[1] - 28 * s, p)} stroke={C.slate} strokeWidth={3} />
    {t ? <text x={(a[0] + b[0]) / 2 + (b[0] < a[0] ? -12 : 12)} y={(a[1] + b[1]) / 2 + 8} fill={C.dim} fontFamily={FONT} fontSize={22 * s} fontWeight={700} textAnchor={b[0] < a[0] ? 'end' : 'start'} opacity={p}>{t}</text> : null}
  </g>);
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {ln(root, own, 1, 'own')}
        {ln(root, rn, clamp01(rent * 1.5), 'rent')}
        {lv.map((q, i) => <g key={i}>{ln(age, q, clamp01(leaves * 3 - i))}</g>)}
      </svg>
      {box(root, 'House', C.slate)}
      {box(own, '', C.line, 110, 0.7, 0, true)}
      {rent > 0.5 ? box(age, 'Age', C.slate, 140, clamp01(rent * 2 - 1), ageLit) : null}
      {lv.map((q, i) => (leaves * 3 - i > 0 ? <React.Fragment key={i}>{box(q, leafVals?.[i] ?? BANDS[i], C.slate, 120, clamp01(leaves * 3 - i), 0, true)}</React.Fragment> : null))}
    </>
  );
};

// ================================================================ S0601 P4-Q: the renters by age
export const S0601: React.FC = () => {
  const S = useS();
  const house = ez(S, 'own', 12);
  const rent = ez(S, 'rent', 20);
  const leaves = ez(S, 'rent', 30, 20);
  return (
    <>
      <QCard k={4} {...CARD} tx={880} tw={590} ty={410} s={28} paras={[
        {runs: ['This table shows bank-loan decisions for 10 customers.']},
        {at: 'own', runs: ["A decision tree's first question is house ownership; if the answer is “rent”, its next question is Age."]},
        {at: 'find', runs: ['Compute the weighted entropy needed to get the information gain for choosing Age at this node.']},
        {at: 'then', runs: ['First compute the entropy of the node ', {t: 'rent → 30–40', mono: true, c: C.gold}, '.']},
      ]}>
        <div style={{position: 'absolute', left: 50, top: 100}}>
          <Head lit={[0, 0, house, 0]} />
          {L10.map((r, i) => <div key={i} style={{marginTop: 6}}><Row r={r} h={60} s={28} lit={[0, 0, house, 0]} /></div>)}
        </div>
      </QCard>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y}}>
        <Tree x={1120} y={90} rent={rent} leaves={leaves} leafVals={['', '', '']} />
      </div>
      <Ring x={1760} y={190} />
    </>
  );
};

// ---------------------------------------------------------------- drawers (P4-W1, W2)
const DR = {x: 1000, y: 560, w: 220, h: 300, gap: 20};
const dx = (i: number) => DR.x + i * (DR.w + DR.gap);
const groups = [[4, 5, 6], [7, 8], [9]];   // row indices in L10, by age band
/** Card slot inside drawer i. */
const slot = (i: number, k: number) => [dx(i) + 20 + k * 64, DR.y + 110];
const Cabinet: React.FC<{open: number[]; labels?: number}> = ({open, labels = 1}) => (
  <>
    <div style={{position: 'absolute', left: DR.x - 24, top: DR.y - 24, width: 3 * DR.w + 2 * DR.gap + 48, height: DR.h + 48, borderRadius: 20, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.slate, 0.4)}`}} />
    {[0, 1, 2].map(i => (
      <React.Fragment key={i}>
        {/* the drawer's inside */}
        <div style={{position: 'absolute', left: dx(i), top: DR.y + 40, width: DR.w, height: (DR.h - 40) * open[i], borderRadius: 10, background: rgba('#000000', 0.35), border: `2px solid ${rgba(C.slate, 0.3)}`}} />
        {/* the drawer front, pulled down */}
        <div style={{position: 'absolute', left: dx(i) - 6, top: DR.y + (DR.h - 64) * open[i] - 10, width: DR.w + 12, height: 64, borderRadius: 12, background: `linear-gradient(180deg, #2a3560, ${C.panel2})`, border: `2.5px solid ${C.slate}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, opacity: labels}}>{BANDS[i]}</div>
      </React.Fragment>
    ))}
  </>
);
const MiniCard: React.FC<{x: number; y: number; c: string; o?: number; face?: number; w?: number; h?: number}> = ({x, y, c, o = 1, face = 1, w = 56, h = 80}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `scaleX(${Math.max(0.03, Math.abs(Math.cos((1 - face) * Math.PI)))})`, borderRadius: 8,
    background: face > 0.5 ? c : `repeating-linear-gradient(45deg, ${C.panel2} 0 8px, #26305a 8px 16px)`, border: `2.5px solid ${face > 0.5 ? rgba('#ffffff', 0.35) : C.slate}`, boxShadow: '0 6px 14px rgba(0,0,0,0.4)'}} />
);

// ================================================================ S0602 P4-W1: three drawers
export const S0602: React.FC = () => {
  const S = useS();
  const T0 = {x: 120, y: 260};
  const out = ez(S, 'start', 22, 4);
  const open = [ez(S, 'sort', 22), ez(S, 'sort', 22, 6), ez(S, 'sort', 22, 12)];
  const drop = [ez(S, 'a1', 26), ez(S, 'a2', 26), ez(S, 'a3', 26)];
  return (
    <>
      <QStrip k={4} text={STRIP4} shrink from={CARD} />
      <div style={{position: 'absolute', left: T0.x, top: T0.y - 40}}><Head lit={[0, 0, 1 - out * 0.5, 0]} /></div>
      {L10.map((r, i) => {
        const rent = r[2] === 'rent';
        const g = groups.findIndex(G => G.includes(i));
        const gone = g >= 0 ? drop[g] : 0;
        return <div key={i} style={{position: 'absolute', left: T0.x + (rent ? 60 * out : 0), top: T0.y + i * 56, opacity: rent ? 1 - 0.6 * gone : 1 - 0.6 * out}}>
          <Row r={r} h={48} s={26} color={rent} lit={rent ? [0.5 * out, 0, 0, 0] : []} />
        </div>;
      })}
      <Tree x={1233} y={240} rent={1} leaves={1} s={0.9} spread={267} />
      <Cabinet open={open} labels={1} />
      <Illus x={120} y={950} t="drawers: illustration" />
      {groups.map((G, gi) => G.map((ri, k) => {
        const p = drop[gi];
        if (p <= 0) return null;
        const [sx, sy] = [T0.x + 60 + 4 * 140 + 50, T0.y + ri * 56 - 16];
        const [ex, ey] = slot(gi, k);
        const t = clamp01(p * 1.2 - k * 0.1);
        return <MiniCard key={ri} x={lerp(sx, ex, t)} y={lerp(sy, ey, t) - Math.sin(t * Math.PI) * 80} c={yn(L10[ri][3])} o={clamp01(t * 3)} />;
      }))}
      {/* six renters */}
      <Lab x={T0.x} y={T0.y + 10 * 56 + 20} s={30} c={C.text} o={lin(S, 'six', 12)}>
        <span style={{fontFamily: MONO}}>6 renters:</span> <span style={{color: C.blue}}>2 yes</span>, <span style={{color: C.red}}>4 no</span>
      </Lab>
      {['pure', 'half and half', 'pure'].map((t, i) => (
        <Lab key={i} x={dx(i)} y={DR.y + DR.h + 34} w={DR.w} center s={26} c={C.teal} o={lin(S, ['a1', 'a2', 'a3'][i], 12, 30)}>{t}</Lab>
      ))}
    </>
  );
};

// ================================================================ S0603 P4-W2: one question settles it
export const S0603: React.FC = () => {
  const S = useS();
  // compact drawers row along the top-left
  const D = {x: 120, y: 230, w: 230, g: 26};
  const ddx = (i: number) => D.x + i * (D.w + D.g);
  const flip = ez(S, 'one', 20, 24);
  const chip = ez(S, 'one', 22);
  const pureChip = ez(S, 'pure', 14);
  const formula = ez(S, 'formula', 14);
  const cut = ez(S, 'log', 22);
  const neg = ez(S, 'neg', 14);
  const chips = [ez(S, 'groups', 12), ez(S, 'groups', 12, 8), ez(S, 'groups', 12, 16)];
  const BX = {x: 1040, y: 640, w: 640, h: 44};
  return (
    <>
      <QStrip k={4} text={STRIP4} />
      {[0, 1, 2].map(i => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: ddx(i), top: D.y, width: D.w, height: 190, borderRadius: 14, background: rgba('#000000', 0.3), border: `2px solid ${rgba(C.slate, 0.4)}`}} />
          <div style={{position: 'absolute', left: ddx(i) - 4, top: D.y + 190, width: D.w + 8, height: 54, borderRadius: 10, background: `linear-gradient(180deg, #2a3560, ${C.panel2})`, border: `2.5px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{BANDS[i]}</div>
          <GChip x={ddx(i) + D.w / 2 - 50} y={D.y + 262} v={[0, 1, 0][i] * chips[i]} t={['0', '1', '0'][i]} o={chips[i]} />
        </React.Fragment>
      ))}
      {/* 20–30: three red cards, face up; its question chip greyed */}
      {[0, 1, 2].map(k => <MiniCard key={k} x={ddx(0) + 22 + k * 66} y={D.y + 70} c={C.red} />)}
      {pureChip > 0 ? <div style={{position: 'absolute', left: ddx(0) + 30, top: D.y + 14, opacity: pureChip, padding: '4px 14px', borderRadius: 10, border: `2px dashed ${C.dim}`, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, textDecoration: 'line-through'}}>approved?</div> : null}
      {pureChip > 0 ? <Lab x={ddx(0)} y={D.y - 44} s={24} c={C.dim} o={pureChip}>no question needed</Lab> : null}
      {/* 30–40: two cards standing up, face down, then flipped by one question */}
      <div style={{position: 'absolute', left: ddx(1) + 4, top: D.y + 14, width: D.w - 8, height: 170}}>
        <MiniCard x={20} y={50} c={C.blue} face={flip} w={66} h={104} />
        <MiniCard x={D.w - 8 - 86} y={50} c={C.red} face={flip} w={66} h={104} />
        {chip > 0 ? <div style={{position: 'absolute', left: (D.w - 8) / 2 - 66, top: lerp(-60, 4, chip), opacity: clamp01(chip * 2), width: 132, padding: '6px 0', textAlign: 'center', borderRadius: 10, background: rgba(C.teal, 0.2), border: `2.5px solid ${C.teal}`, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.text}}>approved?</div> : null}
      </div>
      {chip > 0 ? <Lab x={ddx(1)} y={D.y - 44} s={24} c={C.teal} o={chip}>one question settles it</Lab> : null}
      <MiniCard x={ddx(2) + 86} y={D.y + 70} c={C.blue} />
      <Illus x={ddx(0)} y={D.y + 320} t="cards: illustration" />
      {/* the plain-words reading of entropy */}
      <Work x={120} y={640} dy={70} s={30} w={860} lines={[
        {at: 0, d: 10, t: '30–40: 1 yes, 1 no', r: 'exactly half and half', c: C.text},
        {at: 'why', t: 'entropy = yes/no questions', r: 'needed, on average, to guess a label'},
        {at: 'one', t: '50–50 group: 1 question'},
        {at: 'pure', t: 'pure group: 0 questions'},
      ]} />
      {/* the formula, and the bar cut in half once */}
      <div style={{position: 'absolute', left: 1040, top: 260, opacity: formula, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: C.text, lineHeight: 1.9, whiteSpace: 'nowrap'}}>
        <div>E = −(1/2 × log₂(1/2) + 1/2 × log₂(1/2))</div>
        <div style={{opacity: neg}}>  = −(1/2 × (−1) + 1/2 × (−1))</div>
        <div style={{opacity: neg}}>  = <span style={{color: C.green, fontWeight: 800}}>1</span></div>
      </div>
      {cut > 0 || S.on('log') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={BX.x} y={BX.y} width={BX.w / 2} height={BX.h} rx={8} fill={C.teal} opacity={0.85} />
        <rect x={BX.x + BX.w / 2 + 24 * cut} y={BX.y} width={BX.w / 2} height={BX.h} rx={8} fill={C.teal} opacity={0.85 - 0.6 * cut} />
        <line x1={BX.x + BX.w / 2 + 12 * cut} y1={BX.y - 26} x2={BX.x + BX.w / 2 + 12 * cut} y2={BX.y + BX.h + 26} stroke={C.text} strokeWidth={3} strokeDasharray="6 5" opacity={cut} />
        <text x={BX.x} y={BX.y + BX.h + 50} fill={C.teal} fontFamily={MONO} fontSize={28} fontWeight={700} opacity={cut}>log₂(1/2) = −1: one halving</text>
      </svg> : null}
      <Answer x={1040} y={800} at="groups" d={18}>E(rent → 30–40) = 1.00</Answer>
    </>
  );
};

// ================================================================ S0604 P4-W3: the mixedness levels out
export const S0604: React.FC = () => {
  const S = useS();
  const R = {x: 300, y: 330, cw: 200, h: 320};
  const gx = (k: number) => R.x + k * R.cw + (k >= 3 ? 30 : 0) + (k >= 5 ? 30 : 0);
  const shares = [ez(S, 's1', 12), ez(S, 's2', 12), ez(S, 's3', 12)];
  const fillMid = ez(S, 'o1', 30);
  const level = ez(S, 'middle', 50, 6);
  const walls = 1 - ez(S, 'middle', 14);
  const dash = ez(S, 'middle', 14, 50);
  const z1 = ez(S, 'z1', 12), z2 = ez(S, 'z2', 12);
  const right = gx(5) + R.cw;
  // water: before levelling, cells 3–4 full; after, a third everywhere
  const hMid = R.h * fillMid * (1 - level) + R.h / 3 * level;
  const hSide = R.h / 3 * level;
  const cellH = (k: number) => (k === 3 || k === 4 ? hMid : hSide);
  const span = (a: number, b: number) => [gx(a), gx(b) + R.cw];
  return (
    <>
      <QStrip k={4} text={STRIP4} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {/* water */}
        {level < 1 ? [0, 1, 2, 3, 4, 5].map(k => <rect key={k} x={gx(k) + 4} y={R.y + R.h - cellH(k)} width={R.cw - 8} height={cellH(k)} fill={rgba(C.teal, 0.6)} />) : null}
        {level >= 1 ? <rect x={gx(0) + 4} y={R.y + R.h - R.h / 3} width={right - gx(0) - 8} height={R.h / 3} fill={rgba(C.teal, 0.6)} /> : null}
        {/* cells */}
        {[0, 1, 2, 3, 4, 5].map(k => (
          <g key={k}>
            <rect x={gx(k)} y={R.y} width={R.cw} height={R.h} fill="none" stroke={rgba(C.slate, 0.25 + 0.6 * walls)} strokeWidth={3} />
          </g>
        ))}
        <line x1={gx(0)} y1={R.y + R.h} x2={right} y2={R.y + R.h} stroke={C.slate} strokeWidth={4} />
        {/* top line = entropy 1 */}
        <line x1={gx(0) - 20} y1={R.y} x2={right + 20} y2={R.y} stroke={rgba(C.dim, 0.5)} strokeWidth={2} strokeDasharray="4 8" />
        <text x={gx(0) - 30} y={R.y + 10} fill={C.dim} fontFamily={MONO} fontSize={28} textAnchor="end">1</text>
        <text x={gx(0) - 30} y={R.y + R.h + 10} fill={C.dim} fontFamily={MONO} fontSize={28} textAnchor="end">0</text>
        {/* group brackets and shares */}
        {[[0, 2, '3/6', '20–30'], [3, 4, '2/6', '30–40'], [5, 5, '1/6', '50–']].map(([a, b, t, band], i) => {
          const [x0, x1] = span(a as number, b as number);
          return <g key={i} opacity={0.35 + 0.65 * shares[i]}>
            <path d={`M${x0 + 6},${R.y - 30} L${x0 + 6},${R.y - 46} L${x1 - 6},${R.y - 46} L${x1 - 6},${R.y - 30}`} fill="none" stroke={C.slate} strokeWidth={3} />
            <text x={(x0 + x1) / 2} y={R.y - 62} fill={C.dim} fontFamily={MONO} fontSize={28} textAnchor="middle">{band as string}</text>
            <text x={(x0 + x1) / 2} y={R.y + R.h + 52} fill={C.text} fontFamily={MONO} fontSize={36} fontWeight={700} textAnchor="middle" opacity={shares[i]}>{t as string}</text>
          </g>;
        })}
        {/* entropy marks on each group before levelling */}
        <text x={(span(0, 2)[0] + span(0, 2)[1]) / 2} y={R.y + R.h - 30} fill={C.teal} fontFamily={MONO} fontSize={32} fontWeight={700} textAnchor="middle" opacity={z1 * (1 - level)}>× 0</text>
        <rect x={(span(3, 4)[0] + span(3, 4)[1]) / 2 - 44} y={R.y + 18} width={88} height={44} rx={10} fill={C.teal} opacity={fillMid * (1 - level)} />
        <text x={(span(3, 4)[0] + span(3, 4)[1]) / 2} y={R.y + 50} fill={C.bg} fontFamily={MONO} fontSize={32} fontWeight={800} textAnchor="middle" opacity={fillMid * (1 - level)}>× 1</text>
        <text x={(span(5, 5)[0] + span(5, 5)[1]) / 2} y={R.y + R.h - 30} fill={C.teal} fontFamily={MONO} fontSize={32} fontWeight={700} textAnchor="middle" opacity={z2 * (1 - level)}>× 0</text>
        {dash > 0 ? <g opacity={dash}>
          <line x1={gx(0) - 20} y1={R.y + R.h * 2 / 3} x2={right + 20} y2={R.y + R.h * 2 / 3} stroke={C.text} strokeWidth={3} strokeDasharray="12 8" />
          <text x={right + 34} y={R.y + R.h * 2 / 3 + 10} fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700}>2/6 = 1/3</text>
          <text x={right + 34} y={R.y + R.h * 2 / 3 + 50} fill={C.teal} fontFamily={MONO} fontSize={30} fontWeight={700}>≈ 0.333</text>
        </g> : null}
      </svg>
      <Illus x={1300} y={880} t="water: illustration" />
      <div style={{position: 'absolute', left: 300, top: 790, fontFamily: MONO, fontSize: 34, fontWeight: 600, color: C.text, whiteSpace: 'nowrap'}}>
        <span style={{opacity: z1}}>3/6 × 0</span><span style={{opacity: lin(S, 'o1', 10)}}> + 2/6 × 1</span><span style={{opacity: z2}}> + 1/6 × 0</span><span style={{opacity: lin(S, 'middle', 12, 20), color: C.green}}> = 2/6 = 1/3 ≈ 0.333</span>
      </div>
      <Answer x={300} y={860} at="that">weighted entropy for Age = 1/3 ≈ 0.333</Answer>
    </>
  );
};

// ================================================================ S0605 P4-W4: the level drops
export const S0605: React.FC = () => {
  const S = useS();
  const B = {y: 860, u: 520, w: 150};
  const bxs = [260, 520, 780];
  const yv = (v: number) => B.y - v * B.u;
  const before = ez(S, 'before', 30), after = ez(S, 'after', 30), inc = ez(S, 'income', 30);
  const gain = ez(S, 'gain', 18), igain = ez(S, 'income', 18, 26);
  const gold = ez(S, 'income', 14, 40);
  const ageLit = ez(S, 'why', 16);
  const bar = (x: number, v: number, p: number, ghost = false) => (
    p <= 0 ? null : <rect x={x} y={yv(v * p)} width={B.w} height={v * p * B.u} rx={8} fill={ghost ? rgba(C.teal, 0.18) : rgba(C.teal, 0.7)} stroke={ghost ? rgba(C.teal, 0.6) : C.teal} strokeWidth={2.5} strokeDasharray={ghost ? '8 6' : undefined} />
  );
  return (
    <>
      <QStrip k={4} text={STRIP4} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={200} y1={B.y} x2={1000} y2={B.y} stroke={C.slate} strokeWidth={4} />
        {bar(bxs[0], 0.918, before)}
        {bar(bxs[1], 1 / 3, after)}
        {bar(bxs[2], 0.459, inc, true)}
        {before > 0 ? <line x1={bxs[0]} y1={yv(0.918)} x2={bxs[2] + B.w + 40} y2={yv(0.918)} stroke={rgba(C.dim, 0.6)} strokeWidth={2} strokeDasharray="5 6" opacity={gain} /> : null}
        {[['before', 0.918, before, C.text], ['after', 0.333, after, C.text], ['income', 0.459, inc, C.dim]].map(([t, v, p, c], i) => (p as number) > 0 ? <g key={i}>
          <text x={bxs[i] + B.w / 2} y={B.y + 40} fill={c as string} fontFamily={FONT} fontSize={28} fontWeight={700} textAnchor="middle">{t as string}</text>
          <text x={bxs[i] + B.w / 2} y={yv((v as number) * (p as number)) - 14} fill={C.teal} fontFamily={MONO} fontSize={32} fontWeight={700} textAnchor="middle">{(v as number).toFixed(3)}</text>
        </g> : null)}
        {/* the gain brackets */}
        {gain > 0 ? <g opacity={gain}>
          <path d={`M${bxs[1] + B.w + 10},${yv(0.918)} L${bxs[1] + B.w + 26},${yv(0.918)} L${bxs[1] + B.w + 26},${yv(1 / 3)} L${bxs[1] + B.w + 10},${yv(1 / 3)}`} fill="none" stroke={gold > 0.5 || !S.on('income') ? C.gold : C.gold} strokeWidth={4} />
          <text x={bxs[1] + B.w + 48} y={(yv(0.918) + yv(1 / 3)) / 2 + 10} fill={C.gold} fontFamily={MONO} fontSize={32} fontWeight={800}>0.585</text>
        </g> : null}
        {igain > 0 ? <g opacity={igain}>
          <path d={`M${bxs[2] + B.w + 10},${yv(0.918)} L${bxs[2] + B.w + 26},${yv(0.918)} L${bxs[2] + B.w + 26},${yv(0.459)} L${bxs[2] + B.w + 10},${yv(0.459)}`} fill="none" stroke={C.dim} strokeWidth={3} />
          <text x={bxs[2] + B.w + 36} y={(yv(0.918) + yv(0.459)) / 2 + 10} fill={C.dim} fontFamily={MONO} fontSize={28} fontWeight={700}>0.459</text>
        </g> : null}
        {gold > 0 ? <rect x={bxs[1] + B.w + 40} y={(yv(0.918) + yv(1 / 3)) / 2 - 26} width={118} height={48} rx={10} fill="none" stroke={C.gold} strokeWidth={3} opacity={gold} /> : null}
      </svg>
      <Tree x={1500} y={220} rent={1} leaves={1} ageLit={ageLit} s={0.85} />
      <Work x={1140} y={560} dy={62} s={28} w={700} lines={[
        {at: 'before', t: 'before: 2 yes, 4 no → 0.918'},
        {at: 'after', t: 'after the age split: 0.333'},
        {at: 'gain', t: 'gain = 0.918 − 0.333 = 0.585', c: C.gold},
        {at: 'income', t: 'by income: 3/6 × 0.918 ≈ 0.459', c: C.dim},
        {at: 'why', t: 'age lowers it more', c: C.gold},
      ]} />
      <Banner at="r5" s={29}>Average the groups' mixedness, weighted by size; the question that lowers it most goes next.</Banner>
    </>
  );
};
