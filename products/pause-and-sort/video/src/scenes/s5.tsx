// Chapter 5: Problem 3, which feature next? (P3-Q, P3-W1, P3-W2).
import React from 'react';
import {C, FONT, MONO, rgba, useS, Ring, interpolate, CL} from '../kit';
import {QCard, QStrip, Answer, Banner, Work, Lab, MiniGauge, GChip, ez, lin, clamp01, lerp} from '../motifs';

const CARD = {x: 100, y: 130, w: 1500, h: 860};
// rows: A, B, C, class
export const T8 = [[0, 1, 1, 1], [1, 1, 1, 1], [1, 0, 0, 0], [0, 1, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 1, 1, 0], [1, 1, 0, 1]];
const STRIP3 = 'Node 1 split on A. Which feature should split node 3: B or C?';
const clsC = (v: number) => (v === 1 ? C.blue : C.red);

/** A small tree: node 1 with two branches. */
const Tree3: React.FC<{x: number; y: number; draw: number; lit3?: number; s?: number}> = ({x, y, draw, lit3 = 0, s = 1}) => {
  const n1 = [x, y], n2 = [x - 200 * s, y + 190 * s], n3 = [x + 200 * s, y + 190 * s];
  const node = (q: number[], t: string, lit = 0, o = 1) => (
    <div style={{position: 'absolute', left: q[0] - 90 * s, top: q[1] - 34 * s, width: 180 * s, height: 68 * s, borderRadius: 16, border: `2.5px solid ${lit > 0 ? C.gold : C.slate}`, background: lit > 0 ? rgba(C.gold, 0.15) : rgba(C.panel2, 0.95),
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30 * s, fontWeight: 800, color: C.text, opacity: o}}>{t}</div>
  );
  const edge = (a: number[], b: number[], t: string, p: number) => (
    p <= 0 ? null : <g>
      <line x1={a[0]} y1={a[1] + 34 * s} x2={lerp(a[0], b[0], p)} y2={lerp(a[1] + 34 * s, b[1] - 34 * s, p)} stroke={C.slate} strokeWidth={3.5} />
      <text x={(a[0] + b[0]) / 2 + (b[0] < a[0] ? -18 : 18)} y={(a[1] + b[1]) / 2 + 6} fill={C.dim} fontFamily={MONO} fontSize={26 * s} fontWeight={700} textAnchor={b[0] < a[0] ? 'end' : 'start'} opacity={p}>{t}</text>
    </g>
  );
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {edge(n1, n2, 'A = 0', clamp01(draw * 2))}
        {edge(n1, n3, 'A = 1', clamp01(draw * 2 - 0.6))}
      </svg>
      {node(n1, 'node 1')}
      {node(n2, 'node 2', 0, 0.5 + 0.5 * clamp01(draw * 2))}
      {node(n3, 'node 3', lit3, 0.5 + 0.5 * clamp01(draw * 2 - 0.6))}
    </>
  );
};

/** A table cell row. */
const Cells: React.FC<{vals: (number | string)[]; w: number[]; h?: number; s?: number; colors?: (string | undefined)[]; lit?: (number | undefined)[]; o?: number; bg?: string}> = ({vals, w, h = 50, s = 30, colors = [], lit = [], o = 1, bg}) => (
  <div style={{display: 'flex', gap: 6, opacity: o}}>
    {vals.map((v, i) => {
      const c = colors[i];
      const l = lit[i] ?? 0;
      return <div key={i} style={{width: w[i], height: h, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700,
        color: c ? C.text : C.text, background: c ? rgba(c, 0.55) : l > 0 ? rgba(C.gold, 0.25 * l) : bg ?? rgba(C.panel2, 0.9), border: `2px solid ${c ? c : l > 0 ? rgba(C.gold, l) : rgba(C.line, 0.9)}`}}>{v}</div>;
    })}
  </div>
);

// ================================================================ S0501 P3-Q: the next question
export const S0501: React.FC = () => {
  const S = useS();
  const lit = ez(S, 'splita', 12);
  const draw = ez(S, 'splita', 40, 6);
  const W = [100, 100, 100, 120];
  return (
    <>
      <QCard k={3} {...CARD} tx={720} tw={720} ty={520} s={34} paras={[
        {at: 'splita', runs: ['Node 1 of this decision tree was split on feature A.']},
        {at: 'node3', runs: ['Now we want to split node 3. Which feature should we use?']},
        {at: 'bc', runs: ['Show your work.']},
      ]}>
        <div style={{position: 'absolute', left: 60, top: 96}}>
          <Cells vals={['A', 'B', 'C', 'class']} w={W} h={44} s={26} bg="transparent" lit={[lit, 0, 0, 0]} />
          {T8.map((r, i) => <div key={i} style={{marginTop: 6}}><Cells vals={r} w={W} h={52} lit={[lit * 0.7, 0, 0, 0]} /></div>)}
        </div>
        <Tree3 x={1080} y={150} draw={draw} />
      </QCard>
      <Ring x={1760} y={190} />
    </>
  );
};

// ================================================================ S0502 P3-W1: the rows that pass
const RW = [100, 100, 100, 120];
const node3Rows = [1, 2, 4, 7];
export const S0502: React.FC = () => {
  const S = useS();
  const lift = ez(S, 'only', 34);
  const col = [0, 1, 2, 3].map(j => ez(S, 'cls', 10, j * 6));
  const g = ez(S, 'cls', 16, 26);
  const mixed = ez(S, 'mixed', 14);
  const T0 = {x: 150, y: 250}, N3 = {x: 1180, y: 500};
  return (
    <>
      <QStrip k={3} text={STRIP3} shrink from={CARD} />
      <Tree3 x={1250} y={250} draw={1} lit3={lin(S, 'only', 12)} s={0.9} />
      <div style={{position: 'absolute', left: T0.x, top: T0.y - 54}}><Cells vals={['A', 'B', 'C', 'class']} w={RW} h={44} s={26} bg="transparent" /></div>
      {T8.map((r, i) => {
        const k = node3Rows.indexOf(i);
        const y0 = T0.y + i * 60;
        if (k < 0) return <div key={i} style={{position: 'absolute', left: T0.x, top: y0 + 20 * lift, opacity: 1 - 0.6 * lift}}><Cells vals={r} w={RW} h={52} /></div>;
        // lift a row-height, then slide right under node 3
        const up = clamp01(lift * 2), across = clamp01(lift * 2 - 1);
        const x = lerp(T0.x, N3.x, across), y = lerp(y0 - 60 * up, N3.y + k * 60, across);
        return <div key={i} style={{position: 'absolute', left: x, top: y}}>
          <Cells vals={r} w={RW} h={52} colors={[undefined, undefined, undefined, col[k] > 0.5 ? clsC(r[3]) : undefined]} lit={[1 - across * 0.3, 0, 0, 0]} />
        </div>;
      })}
      {lift > 0.9 ? <Lab x={N3.x} y={N3.y - 50} s={24} c={C.dim} o={lin(S, 'four', 12)}>the four rows with A = 1</Lab> : null}
      <MiniGauge x={1720 - 70} y={N3.y + 20} v={0.811 * g} t="0.811" o={g} r={70} />
      <Lab x={1650} y={N3.y + 190} s={26} c={C.teal} w={190} center o={g}>three to one</Lab>
      <Work x={T0.x} y={820} dy={64} s={32} w={1500} lines={[
        {at: 'four', t: 'node 3: 4 rows', r: 'only A = 1 reaches it'},
        {at: 'cls', t: 'classes 1, 0, 1, 1', r: 'mixed, three to one: 0.811'},
      ]} />
      {mixed > 0 ? <div style={{position: 'absolute', left: N3.x - 10, top: N3.y - 10, width: 458, height: 4 * 60 + 12, borderRadius: 14, border: `2.5px dashed ${rgba(C.teal, 0.7 * mixed)}`}} /> : null}
    </>
  );
};

// ================================================================ S0503 P3-W2: the table sorts itself
// node-3 rows as (B, C, class)
const N3R = [[1, 1, 1], [0, 0, 0], [1, 1, 1], [1, 0, 1]];
const byB = [0, 2, 3, 1];      // B = 1 rows on top, then B = 0
const byC = [0, 2, 1, 3];      // C = 1 rows on top, then C = 0
export const S0503: React.FC = () => {
  const S = useS();
  // Each sort runs in three phases so no two rows ever overlap: the one row that must jump the queue steps
  // sideways into a lane right of the table, travels there while the others close up, then slides back in.
  const PH = (p: number, a: number, b: number) => { const t = clamp01((p - a) / (b - a)); return t * t * (3 - 2 * t); };
  const pB = lin(S, 'tryb', 60, 10), pC = lin(S, 'tryc', 60, 10);
  const X0 = 140, Y0 = 270, RH = 112, GAP = 40, H = 96;
  const W3 = [195, 195, 220];
  const TW = W3[0] + W3[1] + W3[2] + 12, LANE = TW + 44;
  const yAt = (order: number[] | null, row: number) => {
    if (!order) return Y0 + row * RH;
    const k = order.indexOf(row);
    const split = order === byB ? 3 : 2;
    return Y0 + k * RH + (k >= split ? GAP : 0);
  };
  const ruleB = ez(S, 'tryb', 14, 72), ruleC = ez(S, 'tryc', 14, 72);
  const ruleBOff = ez(S, 'tryc', 8);
  const chipB = ez(S, 'pureb', 12) * (1 - ez(S, 'tryc', 8)), chipC = ez(S, 'halfc', 12);
  const avg = ez(S, 'avg', 14);
  const match = ez(S, 'match', 14);
  const bWin = ez(S, 'avg', 12, 20);
  const ruleY = (order: number[]) => (order === byB ? Y0 + 3 * RH + GAP / 2 - (RH - H) / 2 : Y0 + 2 * RH + GAP / 2 - (RH - H) / 2);
  return (
    <>
      <QStrip k={3} text={STRIP3} />
      <div style={{position: 'absolute', left: X0, top: Y0 - 70}}><Cells vals={['B', 'C', 'class']} w={W3} h={57} s={36} bg="transparent" lit={[S.on('tryc') ? 0 : lin(S, 'tryb', 10), S.on('tryc') ? lin(S, 'tryc', 10) : 0, 0]} /></div>
      {N3R.map((r, i) => {
        // B sort: row 1 (0,0,|0) is the mover; C sort: row 1 again (it moves up past row 3)
        const inC = S.on('tryc', 10);
        const p = inC ? pC : pB;
        const from = inC ? yAt(byB, i) : yAt(null, i), to = inC ? yAt(byC, i) : yAt(byB, i);
        const mover = i === 1;
        const out = PH(p, 0, 0.3), mid = PH(p, 0.3, 0.7), back = PH(p, 0.7, 1);
        const x = X0 + (mover ? LANE * (out - back) : 0);
        const y = lerp(from, to, mid);
        return <div key={i} style={{position: 'absolute', left: x, top: y}}>
          <Cells vals={r} w={W3} h={H} s={48} colors={[undefined, undefined, clsC(r[2])]} lit={[match, 0, 0]} />
        </div>;
      })}
      {match > 0 ? <div style={{position: 'absolute', left: X0 - 10, top: Y0 - 10, width: TW + 20, height: 3 * RH + GAP + H + 20, borderRadius: 14, border: `3px solid ${rgba(C.gold, match)}`, boxShadow: `0 0 30px ${rgba(C.gold, 0.25 * match)}`}} /> : null}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {ruleB > 0 && ruleBOff < 1 ? <line x1={X0 - 20} y1={ruleY(byB)} x2={X0 - 20 + (TW + 40) * ruleB} y2={ruleY(byB)} stroke={C.gold} strokeWidth={5} strokeLinecap="round" opacity={1 - ruleBOff} /> : null}
        {ruleC > 0 ? <line x1={X0 - 20} y1={ruleY(byC)} x2={X0 - 20 + (TW + 40) * ruleC} y2={ruleY(byC)} stroke={C.gold} strokeWidth={5} strokeLinecap="round" /> : null}
      </svg>
      {/* striping for the mixed block */}
      {chipC > 0 ? <div style={{position: 'absolute', left: X0 + W3[0] + W3[1] + 12, top: Y0 + 2 * RH + GAP, width: W3[2], height: RH + H, borderRadius: 9, opacity: chipC,
        background: `repeating-linear-gradient(45deg, ${rgba(C.red, 0.5)} 0 14px, ${rgba(C.blue, 0.5)} 14px 28px)`}} /> : null}
      {/* gauge chips per block (top = block centre − 28) */}
      <GChip x={X0 + TW + 30} y={Y0 + RH + H / 2 - 28} v={0} t="0" s={34} o={chipB} />
      <GChip x={X0 + TW + 30} y={Y0 + 3 * RH + GAP + H / 2 - 28} v={0} t="0" s={34} o={chipB} />
      <GChip x={X0 + TW + 30} y={Y0 + RH / 2 + H / 2 - 28} v={0} t="0" s={34} o={ez(S, 'tryc', 12, 72)} />
      <GChip x={X0 + TW + 30} y={Y0 + 2 * RH + GAP + RH / 2 + H / 2 - 28} v={chipC} t="1" s={34} o={chipC} />
      {/* score chips */}
      {avg > 0 ? <div style={{position: 'absolute', left: X0, top: 800, display: 'flex', gap: 24, opacity: avg}}>
        <div style={{padding: '12px 28px', borderRadius: 999, fontFamily: MONO, fontSize: 38, fontWeight: 700, color: bWin > 0.5 ? C.bg : C.text, background: bWin > 0.5 ? C.gold : rgba(C.slate, 0.15), border: `2.5px solid ${bWin > 0.5 ? C.gold : C.slate}`}}>B: 0</div>
        <div style={{padding: '12px 28px', borderRadius: 999, fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.text, background: rgba(C.slate, 0.15), border: `2.5px solid ${C.slate}`}}>C: 0.5</div>
      </div> : null}
      <Work x={1000} y={250} dy={74} s={31} w={820} lines={[
        {at: 'tryb', d: 20, t: 'B = 1: 1, 1, 1', r: 'pure', c: C.blue},
        {at: 'pureb', t: 'B = 0: 0', r: 'pure', c: C.red},
        {at: 'tryc', d: 20, t: 'C = 1: 1, 1', r: 'pure', c: C.blue},
        {at: 'halfc', t: 'C = 0: 0, 1', r: 'half and half: 1'},
        {at: 'avg', t: 'C: 2/4 × 0 + 2/4 × 1 = 0.5'},
        {at: 'avg', d: 20, t: 'B: 0', r: 'nothing left mixed', c: C.gold},
      ]} />
      <Lab x={1000} y={700} s={28} c={C.gold} o={match}>In node 3, column B matches the class column exactly.</Lab>
      <Answer x={1000} y={770} at="split">Split node 3 on B.</Answer>
      <Banner at="r5">Pick the question whose answers leave the purest groups.</Banner>
    </>
  );
};
