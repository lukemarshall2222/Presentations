// Scenes for section 1: Rules from trees
import React from 'react';
import {C, H, MONO, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {outline} from '@remotion/effects/outline';
import {D, Txt, Say, txt, tx, lerp, mix, clamp01, RTree, rtPos, Box, RCard, RL, cardH, Pl, PX, PY, PlaneG, PlaneL, Mk, Pen, StrikeL, RT_PATHS, rateC, Cap} from '../motifs';

// ---------------------------------------------------------------- F03 Trees pick their own inputs
const TB3: Box = {x: 80, y: 300, w: 960, h: 600};
const COMP = [
  {id: 'months', node: 'root', n: 200}, {id: 'calls', node: 'calls', n: 78}, {id: 'plan', node: 'plan', n: 122},
  {id: 'age', node: null, n: 0}, {id: 'region', node: null, n: 0},
] as const;
const LX = 1180, LW = 640, LY = 372, RH = 76;

export const F03: React.FC = () => {
  const S = useS();
  const sw = S.ease('27.7s', 22); // reorder: calls and plan swap
  const order = (i: number) => (i === 1 ? lerp(1, 2, sw) : i === 2 ? lerp(2, 1, sw) : i);
  const rowY = (i: number) => LY + order(i) * RH;
  const thread = S.ease('7.7s', 24);
  const keep = S.ease('33.4s', 16), hand = S.ease('35.8s', 24);
  const treeDim = 1 - 0.6 * hand;
  const bar = (k: string, d = 0) => S.ease(k, 20, d);
  const reach: Record<string, number> = {root: bar('20.8s'), plan: bar('25.0s'), calls: bar('25.0s', 6)};
  const below = {root: 46, plan: 46, calls: 46};
  // box for the kept inputs
  const BX = 1180, BY = 800, BW = 640, BH = 180;
  return (
    <>
      <H color={C.violet}>Trees pick their own inputs</H>
      {/* threads from nodes to rows */}
      <Svg>
        {COMP.map((r, i) => {
          if (!r.node || thread <= 0) return null;
          const [nx, ny] = rtPos(TB3, r.node as any);
          const x0 = nx + (r.node === 'root' ? 150 : r.node === 'plan' ? 75 : 130), y0 = ny;
          const x1 = LX - 6, y1 = rowY(i) + 34;
          const d = `M${x0},${y0} C${x0 + 200},${y0} ${x1 - 220},${y1} ${x1},${y1}`;
          return <path key={i} d={d} fill="none" stroke={C.violet} strokeWidth={3} strokeDasharray="1600" strokeDashoffset={1600 * (1 - thread)} opacity={0.75 * (1 - hand)} />;
        })}
      </Svg>
      <RTree b={TB3} s={30} below={below} o={treeDim} />
      {/* reach bars under each decision node */}
      {(['root', 'plan', 'calls'] as const).map(id => {
        const p = reach[id];
        if (p <= 0) return null;
        const [x, y] = rtPos(TB3, id);
        const n = id === 'root' ? 200 : id === 'plan' ? 122 : 78;
        const w = (n / 200) * 380 * p;
        return (
          <React.Fragment key={id}>
            <div style={{position: 'absolute', left: x - w / 2, top: y + 38, width: w, height: 24, borderRadius: 6, background: rgba(C.blue, 0.75), opacity: treeDim}} />
            <Txt x={x + (n / 200) * 190 + 12} y={y + 32} s={26} w={700} c={C.blue} mono o={clamp01(p * 2) * treeDim}>{n}</Txt>
          </React.Fragment>
        );
      })}
      {S.on('20.8s') ? <Txt x={TB3.x} y={950} s={26} w={500} c={C.dim} it o={S.lin('20.8s', 12) * treeDim}>bar: customers reaching the node</Txt> : null}
      {/* components list */}
      <div style={{position: 'absolute', left: LX - 20, top: 300, width: LW + 40, height: 470, borderRadius: 18, border: `2px solid ${rgba(C.slate, 0.4)}`, background: rgba(C.panel, 0.6)}} />
      <Cap x={LX} y={318} c={S.on('16.2s') ? C.violet : C.dim} o={1}>{S.on('16.2s') ? 'selected by the tree' : 'components'}</Cap>
      {COMP.map((r, i) => {
        const at = i < 3 ? 0 : i === 3 ? '5.6s' : '6.2s';
        if (!S.on(at)) return null;
        const p = S.sp(at);
        const used = !!r.node;
        const never = !used ? S.lin('7.7s', 14) : 0;
        const tick = used ? S.lin('7.7s', 10, 18) : 0;
        // kept rows travel into the box
        const slot = r.id === 'months' ? 0 : r.id === 'plan' ? 1 : 2;
        const from: [number, number] = [LX + keep * 24, rowY(i)];
        const to: [number, number] = [BX + 24 + slot * 200, BY + 84];
        const [x, y] = used ? mix(from, to, hand) : [LX, rowY(i)];
        const w = used ? lerp(LW, 180, hand) : LW;
        return (
          <div key={r.id} style={{position: 'absolute', left: x, top: y + (1 - p) * 20, width: w, height: RH - 12, opacity: Math.min(1, p * 1.5) * (1 - 0.6 * never) * (used ? 1 : 1 - 0.5 * hand),
            borderRadius: 10, background: used && keep > 0 ? rgba(C.violet, 0.12 + 0.12 * keep) : rgba(C.panel2, 0.9), border: `2px solid ${used ? rgba(C.violet, 0.5 + 0.4 * keep) : rgba(C.line, 1)}`,
            display: 'flex', alignItems: 'center', padding: '0 18px', boxSizing: 'border-box', gap: 16}}>
            <span style={txt(34, 700, C.text, true)}>{r.id}</span>
            {!used ? <span style={{...txt(24, 600, C.dim), fontStyle: 'italic', opacity: never}}>never asked</span> : null}
            {used && hand < 0.5 ? <span style={{marginLeft: 'auto', ...txt(34, 800, C.green), opacity: tick * (1 - hand * 2)}}>✓</span> : null}
          </div>
        );
      })}
      {S.on('5.6s') ? <Illus x={LX + LW - 160} y={LY + 3 * RH + 18} t="for example" at="5.6s" /> : null}
      {/* another learning method */}
      {S.on('35.8s') ? (
        <div style={{position: 'absolute', left: BX - 20, top: BY, width: BW + 40, height: BH, borderRadius: 18, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.08), opacity: S.lin('35.8s', 10)}}>
          <div style={{position: 'absolute', left: 22, top: 14, ...txt(28, 700, C.blue)}}>another learning method</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F04 Paths into rules
const TB4: Box = {x: 330, y: 248, w: 1260, h: 316};
const CS = 26, CW = 340, CY = 650;
const cx4 = (i: number) => 80 + i * 356;
const lineTop = (y: number, s: number, i: number) => y + s * 1.25 + 22 + i * s * 1.5 + (s * 1.5 - s * 1.2) / 2;
const thenTop = (y: number, s: number, n: number) => y + s * 1.25 + 22 + n * s * 1.5 + 14 + (s * 1.5 - s * 1.2) / 2;
const RULES4 = [
  {leaf: 'A', l: ['months > 18.5', 'plan = A'], v: 0.77},
  {leaf: 'B', l: ['months > 18.5', 'plan = B'], v: 0.72},
  {leaf: 'Cc', l: ['months > 18.5', 'plan = C'], v: 0.48},
  {leaf: 'Y', l: ['months ≤ 18.5', 'calls > 2.5'], v: 0.29},
  {leaf: 'N', l: ['months ≤ 18.5', 'calls ≤ 2.5'], v: 0.54},
];
const BUILD4 = [{k: '5.4s', d: 0}, {k: '14.9s', d: 0}, {k: '14.9s', d: 22}, {k: '14.9s', d: 44}, {k: '14.9s', d: 66}];

export const F04: React.FC = () => {
  const S = useS();
  const lit: Record<string, number> = {};
  const litC: Record<string, string> = {};
  // R1's path lights on "conjunction" and stays lit until the others build
  for (const e of RT_PATHS.A) { lit[e] = S.ease('1.0s', 16) * (1 - 0.6 * S.lin('14.9s', 12)); litC[e] = C.green; }
  RULES4.forEach((r, i) => {
    if (i === 0) return;
    const b = BUILD4[i];
    for (const e of RT_PATHS[r.leaf]) {
      const v = S.ease(b.k, 8, b.d) * (1 - S.lin(b.k, 10, b.d + 24));
      if (v > (lit[e] || 0)) { lit[e] = v; litC[e] = C.slate; }
    }
  });
  const supports = D.rules.map((r: any) => r.support as number);
  const counts = D.rules.map((r: any) => r.n as number);
  const add = S.ease('45.0s', 24);
  const BX = 80, BW = 1580, BY = 924;
  let acc = 0;
  const seg = supports.map((s: number) => { const a = acc; acc += s; return [BX + a * BW, s * BW]; });
  return (
    <>
      <H color={C.violet}>Paths into rules</H>
      <RTree b={TB4} s={26} lit={lit} litC={litC} o={1 - 0.45 * S.lin('19.6s', 20)} />
      {/* AND between the two tests on "all" */}
      {S.on('2.2s') ? (() => {
        const [x0, y0] = rtPos(TB4, 'root'), [x1, y1] = rtPos(TB4, 'plan');
        const from: [number, number] = [(x0 + x1) / 2 - 60, (y0 + y1) / 2 - 18];
        const to: [number, number] = [cx4(0) + 20, lineTop(CY, CS, 1) - 2];
        const p = S.ease('5.4s', 22);
        const [x, y] = mix(from, to, p);
        if (S.on('5.4s', 22)) return null;
        return <div style={{position: 'absolute', left: x, top: y, opacity: S.lin('2.2s', 8), padding: '2px 10px', borderRadius: 8, background: rgba(C.green, 0.2 * (1 - p)), border: `2px solid ${rgba(C.green, 1 - p)}`, ...txt(lerp(28, 22, p), 800, C.green, true)}}>AND</div>;
      })() : null}
      {/* the five cards */}
      {RULES4.map((r, i) => {
        const b = BUILD4[i];
        if (!S.on(b.k, b.d)) return null;
        const p = S.ease(b.k, 22, b.d);
        const landed = S.on(b.k, b.d + 22);
        const x = cx4(i);
        const leafP = rtPos(TB4, r.leaf as any), root = rtPos(TB4, 'root'), mid = rtPos(TB4, (i < 3 ? 'plan' : 'calls') as any);
        const lines: RL[] = r.l.map((t, j) => {
          let L = 0;
          if (i === 0 && S.on('8.1s') && !S.on('14.9s')) L = S.lin('8.1s', 8);
          if (S.on('26.0s') && !S.on('29.2s') && j === 0) L = S.lin('26.0s', 8);
          if (S.on('29.2s') && !S.on('31.3s') && j === 1 && i < 3) L = S.lin('29.2s', 8);
          if (S.on('31.3s') && !S.on('32.8s') && j === 1 && i >= 3) L = S.lin('31.3s', 8);
          return {t: r.l[j], lit: L, o: landed ? 1 : 0};
        });
        const thenLit = i === 0 && S.on('11.9s') && !S.on('14.9s') ? S.lin('11.9s', 8) : 0;
        const pip = S.on('37.0s') ? (S.on('38.9s') && i === 1 ? `54 / 200 = 0.27` : String(counts[i])) : undefined;
        const pipO = S.lin('37.0s', 10, i * 4) * (1 - add);
        const fly = (a: [number, number], bb: [number, number], t: React.ReactNode, s0: number, c: string = C.text) => {
          if (landed) return null;
          const [fx, fy] = mix(a, bb, p);
          return <div style={{position: 'absolute', left: fx, top: fy, ...txt(lerp(s0, CS, p), 600, c, true)}}>{t}</div>;
        };
        return (
          <React.Fragment key={i}>
            <RCard x={x} y={CY} w={CW} name={`R${i + 1}`} lines={lines} s={CS} then={<span style={{opacity: landed ? 1 : 0}}>y = {r.v.toFixed(2)}</span>} thenLit={thenLit}
              frame={p} o={clamp01(p * 2)} pip={pip} pipO={pipO} glow={pip && i === 1 && S.on('38.9s') ? S.lin('38.9s', 10) * (1 - add) : 0} />
            {fly([root[0] - 110, root[1] - 16], [x + 85, lineTop(CY, CS, 0)], r.l[0], 26)}
            {fly([mid[0] - 50, mid[1] + 50], [x + 85, lineTop(CY, CS, 1)], r.l[1], 26)}
            {fly([leafP[0] - 30, leafP[1] - 16], [x + 85 + 4 * CS * 0.6, thenTop(CY, CS, 2)], r.v.toFixed(2), 26, rateC(r.v))}
          </React.Fragment>
        );
      })}
      <Say at="18.4s" x={80} y={CY - 66} s={30} w={800} c={C.violet}>rule base</Say>
      {/* support bar */}
      {S.on('45.0s') ? supports.map((s: number, i: number) => {
        const [sx, sw] = seg[i];
        const from: [number, number] = [cx4(i) + CW - 30, CY - 18];
        const [x, y] = mix(from, [sx, BY], add);
        const w = lerp(60, sw, add);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: 52, borderRadius: 6, background: rgba([C.green, C.green, C.amber, C.red, C.amber][i], 0.3 + 0.2 * add),
            border: `2px solid ${[C.green, C.green, C.amber, C.red, C.amber][i]}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', ...txt(26, 700, C.text, true)}}>
            {add > 0.6 ? s.toFixed(3).replace(/0$/, '') : ''}
          </div>
        );
      }) : null}
      <Say at="47.6s" x={BX + BW + 20} y={BY + 4} s={38} w={800} c={C.green} mono>= 1</Say>
      {S.on('45.0s') ? <Txt x={BX} y={BY - 40} s={26} w={600} c={C.dim} o={S.lin('45.0s', 12, 10)}>supports, end to end</Txt> : null}
    </>
  );
};

// ---------------------------------------------------------------- F05 One class, several leaves
const P5: Pl = {x: 150, y: 300, s: 600};
const RX = 840, RW = 980;
export const F05: React.FC = () => {
  const S = useS();
  const cut1 = S.ease('8.3s', 18), cut2 = S.ease('12.8s', 18);
  const tint = S.lin('16.1s', 14);
  const lift = S.ease('19.9s', 12);
  const merge = S.ease('22.2s', 22);
  const x42 = PX(P5, 4.2), y455 = PY(P5, 4.55);
  const fxOn = S.on('35.0s') && !S.on('39.2s');
  const oo = S.lin('35.0s', 10) * (1 - S.lin('39.2s', 1, -10));
  const unionGlow = S.on('35.0s') ? 1 : 0;
  const cards = [
    {l: [tx('x_1 ≤ 4.2')], t: '●', c: C.blue},
    {l: [tx('x_1 > 4.2'), tx('x_2 ≤ 4.55')], t: '●', c: C.blue},
    {l: [tx('x_1 > 4.2'), tx('x_2 > 4.55')], t: '■', c: C.amber},
  ];
  const ys0 = [300, 452, 646];
  const ys1 = [300, 300, 470];
  const part = (k: string, next?: string) => (S.on(k) && (!next || !S.on(next)) ? S.lin(k, 8) : 0);
  const hl = (on: number, t: React.ReactNode) => <span style={{background: rgba(C.blue, 0.3 * on), borderRadius: 6, padding: '0 3px', color: on > 0.5 ? C.text : rgba(C.text, 0.85)}}>{t}</span>;
  return (
    <>
      <H color={C.blue}>One class, several leaves</H>
      <Svg><PlaneG p={P5} /></Svg>
      {/* class regions: the two circle boxes share one layer (outline traces their union) */}
      <Fx x={P5.x - 30} y={P5.y - 30} w={P5.s + 60} h={P5.s + 60} effects={fxOn ? [outline({width: 9, color: '#dcebff', opacity: oo})] : []}>
        {/* during the effect the two boxes are one opaque layer (same colour as the tint), so only their union's contour is drawn */}
        <div style={{position: 'absolute', left: 30, top: 30, width: x42 - P5.x, height: P5.s, background: fxOn ? '#374d6d' : rgba(C.blue, (0.2 + 0.1 * unionGlow) * tint)}} />
        <div style={{position: 'absolute', left: x42 - P5.x + 30, top: y455 - P5.y + 30, width: P5.x + P5.s - x42, height: P5.y + P5.s - y455, background: fxOn ? '#374d6d' : rgba(C.blue, (0.2 + 0.1 * unionGlow) * tint)}} />
      </Fx>
      <div style={{position: 'absolute', left: x42, top: P5.y, width: P5.x + P5.s - x42, height: y455 - P5.y, background: rgba(C.amber, 0.16 * tint)}} />
      <Svg>
        {D.cls.map(([a, b, k]: number[], i: number) => <Mk key={i} x={PX(P5, a)} y={PY(P5, b)} k={k} r={12} o={S.lin(0, 12, 6 + i)} />)}
        {cut1 > 0 ? <line x1={x42} y1={P5.y} x2={x42} y2={P5.y + P5.s * cut1} stroke={C.violet} strokeWidth={5} /> : null}
        {cut2 > 0 ? <line x1={x42} y1={y455} x2={x42 + (P5.x + P5.s - x42) * cut2} y2={y455} stroke={C.violet} strokeWidth={5} /> : null}
      </Svg>
      <PlaneL p={P5} />
      {cut1 > 0 ? <Txt x={x42} y={P5.y - 46} s={28} w={700} c={C.violet} a="c" mono o={cut1}>{tx('x_1 = 4.2')}</Txt> : null}
      {cut2 > 0 ? <Txt x={P5.x + P5.s - 10} y={y455 - 42} s={26} w={700} c={C.violet} a="r" mono o={cut2}>{tx('x_2 = 4.55')}</Txt> : null}
      {/* three rule cards, then two clipped into one */}
      {cards.map((c, i) => {
        if (!S.on('16.1s', i * 5)) return null;
        const p = S.sp('16.1s', i * 5);
        const y = lerp(ys0[i], ys1[i], merge) - (i < 2 ? lift * 12 * (1 - merge) : 0);
        const o = Math.min(1, p * 1.5) * (i < 2 ? 1 - S.lin('22.2s', 8, 16) : 1);
        if (o <= 0) return null;
        return <RCard key={i} x={RX + (1 - p) * 40} y={y} w={RW} lines={c.l.map(t => ({t}))} then={<span style={{color: c.c}}>{c.t}</span>} s={30} o={o} c={i < 2 ? C.violet : C.violet} glow={i < 2 ? lift * 0.6 : 0} />;
      })}
      {S.on('22.2s', 16) ? (
        <RCard x={RX} y={300} w={RW} s={30} o={S.lin('22.2s', 8, 16)} glow={0.3}
          lines={[{t: <>{hl(part('24.6s', '27.0s'), tx('x_1 ≤ 4.2'))} <span style={{color: C.gold, fontWeight: 800}}>OR</span> {hl(part('27.0s', '30.2s'), <>({tx('x_1 > 4.2')} AND</>)} {hl(part('30.2s', 's2'), <>{tx('x_2 ≤ 4.55')})</>)}</>}]}
          then={<span style={{color: C.blue}}>●</span>}>
          {/* binder clip */}
          <div style={{position: 'absolute', left: 40, top: -26, width: 96, height: 44, borderRadius: 8, background: '#2b303b', border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 800, C.gold, true)}}>OR</div>
        </RCard>
      ) : null}
      <Say at="35.0s" x={RX} y={672} s={32} w={700} c={C.blue}>one class: two leaves, one region</Say>
      {/* inset: a class made of two boxes that do not meet */}
      {S.on('43.1s') ? (() => {
        const o = S.lin('43.1s', 12), q: Pl = {x: 1560, y: 760, s: 200};
        return (
          <>
            <Svg>
              <g opacity={o}>
                <PlaneG p={q} squares={5} />
                <rect x={PX(q, 0.6)} y={PY(q, 9.2)} width={q.s * 0.3} height={q.s * 0.34} fill={rgba(C.blue, 0.35)} stroke={C.blue} strokeWidth={3} />
                <rect x={PX(q, 5.6)} y={PY(q, 3.8)} width={q.s * 0.36} height={q.s * 0.3} fill={rgba(C.blue, 0.35)} stroke={C.blue} strokeWidth={3} />
              </g>
            </Svg>
            <Txt x={RX} y={800} s={30} w={600} c={C.text} o={o}>a class can be separate patches</Txt>
            <Illus x={1560} y={718} t="for example" />
          </>
        );
      })() : null}
    </>
  );
};

// ---------------------------------------------------------------- F06 Pruning one rule
const TB6: Box = {x: 80, y: 250, w: 860, h: 390};
const R6 = [
  {name: 'R1', l: ['months > 18.5', 'plan = A'], v: '0.77'},
  {name: 'R2', l: ['months > 18.5', 'plan = B'], v: '0.72'},
  {name: 'R3', l: ['months > 18.5', 'plan = C'], v: '0.48'},
];
export const F06: React.FC = () => {
  const S = useS();
  const fold = S.ease('4.2s', 24);
  const dimPlan = S.lin('6.5s', 10);
  const fwd = S.ease('10.1s', 24);
  const s2 = S.ease('s2', 24);
  // big R1 position: forward at the right, then left for the overlap
  const BS = 34, BW = 700;
  const bx = lerp(lerp(80, 1060, fwd), 220, s2), by = lerp(lerp(700, 270, fwd), 300, s2);
  const strike = S.ease('23.5s', 22);
  const write = S.ease('27.5s', 18);
  const close = S.ease('30.3s', 20);
  const r4 = S.ease('34.8s', 22);
  const BH = cardH(BS, 2);
  // pen position: along the strike, then to the THEN value
  let pen: [number, number] | null = null;
  if (S.on('23.5s') && !S.on('29.0s')) {
    const l0y = lineTop(by, BS, 0) + BS * 0.6, l1y = lineTop(by, BS, 1) + BS * 0.6;
    if (!S.on('27.5s')) pen = strike < 0.7 ? [lerp(bx + 100, bx + 380, strike / 0.7), l0y] : [lerp(bx + 22, bx + 100, (strike - 0.7) / 0.3), l1y];
    else pen = [lerp(bx + 200, bx + 420, write), thenTop(by, BS, 2) + BS * 0.6];
  }
  const tree = 1 - 0.75 * fwd;
  const breakT = S.ease('44.8s', 26);
  return (
    <>
      <H color={C.red}>Pruning one rule</H>
      <RTree b={TB6} s={28} fold={fold} o={tree * (1 - S.lin('s2', 12))} />
      {fold > 0 ? <Txt x={TB6.x + TB6.w * 0.24} y={TB6.y + TB6.h * 0.46 + 46} s={24} w={600} c={C.dim} a="c" it o={clamp01(fold * 2 - 1) * tree * (1 - S.lin('s2', 12))}>subtree pruned</Txt> : null}
      {/* R1–R3 in a row under the tree; the plan lines dim together */}
      {R6.map((r, i) => {
        if (i === 0) return null;
        const o = S.lin(0, 12, 8 + i * 5) * (1 - fwd);
        if (o <= 0) return null;
        return <RCard key={i} x={80 + i * 400} y={700} w={370} name={r.name} lines={r.l.map((t, j) => ({t, dimmed: j === 1 ? dimPlan : 0}))} then={`y = ${r.v}`} s={26} o={o} />;
      })}
      {/* faint tree behind the cards, which comes apart (s2) */}
      {S.on('s2') ? (
        <Svg>
          <g opacity={0.22 * S.lin('s2', 14) * (1 - breakT)}>
            {[[960, 280, 640, 480], [960, 280, 1280, 480], [640, 480, 480, 720], [640, 480, 800, 720], [1280, 480, 1120, 720], [1280, 480, 1440, 720]].map(([a, b, c, d], i) => {
              const dx = (i % 2 ? 1 : -1) * 90 * breakT, dy = (i < 2 ? -40 : 60) * breakT;
              return <line key={i} x1={a + dx} y1={b + dy} x2={c + dx * 1.4} y2={d + dy} stroke={C.slate} strokeWidth={6} strokeLinecap="round" transform={`rotate(${(i - 2.5) * 8 * breakT} ${(a + c) / 2} ${(b + d) / 2})`} />;
            })}
          </g>
        </Svg>
      ) : null}
      {/* R1 forward */}
      {(() => {
        const o = S.lin(0, 12, 8);
        const prime = S.on('27.5s');
        const lines: RL[] = [
          {t: <span style={{position: 'relative'}}>months &gt; 18.5</span>, dimmed: (1 - fwd) * dimPlan * 0},
          {pre: '', t: <><span style={{...txt(BS * 0.86 * (fwd > 0.5 ? 1 : 26 / 34), 700, C.dim, true), marginLeft: -BS * 2.5, width: BS * 2.5, display: 'inline-block', opacity: 1 - 0.4 * strike}}>AND</span>plan = A</>, dimmed: (1 - fwd) * dimPlan},
        ];
        const s = lerp(26, BS, fwd);
        return (
          <RCard x={bx} y={by} w={lerp(370, BW, fwd)} name={prime ? 'R1′' : 'R1'} lines={lines} s={s} o={o}
            then={<>y = <span style={{position: 'relative'}}>0.77{write > 0 ? <span style={{position: 'absolute', left: -4, top: '45%', width: 96 * write, height: 5, background: C.red, borderRadius: 3}} /> : null}</span>
              {write > 0 ? <span style={{marginLeft: 22, fontFamily: MONO, fontWeight: 800, color: C.gold, fontSize: s * 1.1, opacity: write}}>0.73</span> : null}</>}
            glow={r4 > 0 ? S.lin('39.4s', 10) : 0}>
            {/* pen strikes */}
            {fwd > 0.95 ? <>
              <StrikeL x={20 + BS * 2.5 - 4} y={BS * 1.25 + 22 + BS * 0.75} w={BS * 0.6 * 13 + 10} p={clamp01(strike / 0.7)} />
              <StrikeL x={16} y={BS * 1.25 + 22 + BS * 1.5 + BS * 0.75} w={BS * 0.86 * 0.6 * 3 + 14} p={clamp01((strike - 0.7) / 0.3)} />
            </> : null}
          </RCard>
        );
      })()}
      {pen ? <Pen x={pen[0]} y={pen[1]} /> : null}
      {/* split bar of the 64 plan-A customers */}
      {S.on('14.4s') ? (() => {
        const x = 1060, y = 640, W = 700;
        const o = 1 - S.lin('s2', 12);
        const a = S.ease('14.4s', 16), b = S.ease('19.1s', 16);
        const w39 = (39 / 64) * W, w25 = (25 / 64) * W;
        return (
          <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
            <Txt x={x} y={y - 8} s={26} w={700} c={C.dim}>64 plan-A customers</Txt>
            <div style={{position: 'absolute', left: x, top: y + 34, width: lerp(w39, W, close) * a, height: 70, borderRadius: 8, background: rgba(C.green, 0.3), border: `2.5px solid ${C.green}`, boxSizing: 'border-box',
              display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text, true)}}>{a > 0.6 ? (close > 0.5 ? '64 · y = 0.73' : '39 · 0.77') : ''}</div>
            {b > 0 && close < 1 ? <div style={{position: 'absolute', left: x + w39 + 8 - 8 * close, top: y + 34, width: (w25 - 8) * b * (1 - close), height: 70, borderRadius: 8, background: rgba(C.amber, 0.3), border: `2.5px solid ${C.amber}`, boxSizing: 'border-box',
              display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text, true), opacity: 1 - close}}>{b > 0.6 ? '25 · 0.68' : ''}</div> : null}
            <Txt x={x} y={y + 116} s={24} w={600} c={C.dim} o={a * (1 - close)}>more than 18.5 months</Txt>
            <Txt x={x + W} y={y + 116} s={24} w={600} c={C.dim} a="r" o={b * (1 - close)}>18.5 or less</Txt>
          </div>
        );
      })() : null}
      {/* R4 overlaps R1′; a customer matches both */}
      {r4 > 0 ? <RCard x={lerp(1400, 820, r4)} y={390} w={700} name="R4" lines={[{t: 'months ≤ 18.5'}, {t: 'calls > 2.5'}]} then="y = 0.29" s={BS} o={clamp01(r4 * 2)} glow={S.lin('39.4s', 10)} /> : null}
      {S.on('37.2s') ? (() => {
        const p = S.sp('37.2s');
        return (
          <div style={{position: 'absolute', left: 880 - 250, top: lerp(560, 700, p), width: 500, textAlign: 'center', opacity: Math.min(1, p * 2)}}>
            <span style={{display: 'inline-block', padding: '10px 26px', borderRadius: 999, background: C.panel2, border: `3px solid ${C.gold}`, ...txt(30, 700, C.gold)}}>10 months · plan A · 4 calls</span>
          </div>
        );
      })() : null}
      {S.on('39.4s') ? <>
        <Say at="39.4s" x={430} y={790} s={44} w={800} c={C.amber} mono a="c">0.73</Say>
        <Say at="39.4s" d={4} x={1330} y={790} s={44} w={800} c={C.red} mono a="c">0.29</Say>
        <Svg>
          <line x1={700} y1={745} x2={470} y2={790} stroke={C.gold} strokeWidth={3} opacity={S.lin('39.4s', 10)} />
          <line x1={1060} y1={745} x2={1290} y2={790} stroke={C.gold} strokeWidth={3} opacity={S.lin('39.4s', 10)} />
        </Svg>
      </> : null}
      <Say at="44.8s" x={960} y={890} s={40} w={800} c={C.slate} a="c">no longer a tree</Say>
    </>
  );
};
void D; void tx; void PlaneL; void Txt;
