// Scenes for section 6: Closing the loop (S6-1 … S6-4)
import React from 'react';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {tear} from '@remotion/effects/tear';
import {C, rgba, useS, Svg, H, MONO, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Tx, Draw, Grid, Slot, Sheet, Bubble, Pencil, Hand, Mark, QFlag, ChatIcon, Pill, txt, lerp, clamp01, mix, bump} from '../motifs';

// ---------------------------------------------------------------- the revision loop (S6-1, recalled in S6-2)
const LOOP = ['answer', 'ARc', 'not valid', 'evidence', 'revised answer'];
const Loop: React.FC<{cx: number; cy: number; r: number; s?: number; o?: number; draw?: number; checker?: string; pen?: number; hlAnswer?: number}> = ({cx, cy, r, s = 28, o = 1, draw = 1, checker = 'ARc', pen = -1, hlAnswer = 0}) => {
  const ang = (i: number) => -Math.PI / 2 + (i / LOOP.length) * Math.PI * 2;
  const pt = (a: number, rr = r) => ({x: cx + Math.cos(a) * rr, y: cy + Math.sin(a) * rr});
  return (
    <g opacity={o}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={rgba(C.slate, 0.5)} strokeWidth={3} strokeDasharray={`${2 * Math.PI * r * draw} 9999`} transform={`rotate(-90 ${cx} ${cy})`} />
      {LOOP.map((t, i) => {
        if (i / LOOP.length > draw) return null;
        const p = pt(ang(i));
        const name = i === 1 ? checker : t;
        const c = i === 1 ? (checker === 'ARc' ? C.green : C.violet) : i === 2 ? C.slate : i === 3 ? C.amber : C.paper;
        const w = name.length * s * 0.55 + 28;
        return <g key={i}>
          <rect x={p.x - w / 2} y={p.y - s * 0.8} width={w} height={s * 1.6} rx={s * 0.5} fill={C.bg} stroke={i === 0 && hlAnswer > 0 ? C.amber : c} strokeWidth={2.5} />
          <text x={p.x} y={p.y + s * 0.35} textAnchor="middle" fill={c} fontFamily="Figtree, sans-serif" fontWeight={700} fontSize={s}>{name}</text>
        </g>;
      })}
      {pen >= 0 ? (() => { const a = ang(0) + pen * Math.PI * 2; const p = pt(a); return <Pencil x={p.x} y={p.y} r={(a * 180) / Math.PI + 140} s={0.6} />; })() : null}
    </g>
  );
};

// S6-1: green eating amber in one stacked bar per round; a scenario pencilled into the answer
const BANDS = [
  // valid (from the source: 9% → 46%), satisfiable, invalid, other (illustrative)
  [9, 46, 30, 15], [24, 33, 28, 15], [37, 22, 27, 14], [46, 14, 27, 13],
];
const TABLE: [string, string, string, string][] = [
  ['Invalid', '83.3%', '2.40 rounds', '17.12s'], ['Satisfiable', '68.8%', '1.45', '17.40s'], ['No Translation', '40.0%', '2.33', '17.70s'], ['Ambiguous', '24.6%', '1.71', '18.00s'], ['Impossible', '0%', 'n/a', '20.12s'],
];
export const F26: React.FC = () => {
  const S = useS();
  const BX = 960, BY = 250, BH = 360, BW = 120, GAP = 70;
  const grow = S.ease('8.64s', 40);
  const val = (r: number) => (r === 0 ? 9 : lerp(9, BANDS[r][0], clamp01(grow * 4 - (r - 1))));
  const card = S.ease('10.08s', 50);
  const land = S.on('16.28s');
  const tY = 690, rowH = 50;
  return (
    <>
      <H color={C.green}>Revising answers</H>
      <Svg>
        {S.on('1.72s') ? <Loop cx={400} cy={470} r={190} draw={S.ease('1.72s', 24)} pen={S.on('3.44s') && !S.on('4.80s') ? S.lin('3.44s', 40) : -1} hlAnswer={land ? 1 : 0} /> : null}
        {/* the stacked bars */}
        {S.on('4.72s') ? [0, 1, 2, 3].map(r => {
          const x = BX + r * (BW + GAP);
          const v = val(r);
          const rest = 100 - BANDS[0][0];
          const scale = (100 - v) / rest;
          const bands = [v, BANDS[0][1] * scale, BANDS[0][2] * scale, BANDS[0][3] * scale];
          const cols = [C.green, C.amber, C.red, C.slate];
          let y = BY + BH;
          const p = S.ease('4.72s', 14, r * 3);
          return <g key={r} opacity={p}>
            {bands.map((b, k) => { const h = (b / 100) * BH * p; y -= h; return <rect key={k} x={x} y={y} width={BW} height={h} fill={rgba(cols[k], k === 0 ? 0.85 : 0.45)} stroke={C.bg} strokeWidth={2} />; })}
            <Tx x={x + BW / 2} y={BY + BH + 36} s={26} c={C.dim} w={600}>round {r}</Tx>
            {(r === 0 && S.on('7.60s')) || (r === 3 && grow >= 1) ? <Tx x={x + BW / 2} y={BY + BH - (v / 100) * BH / 2 + 12} s={34} c={C.bg} w={800}>{Math.round(v)}%</Tx> : null}
          </g>;
        }) : null}
        {/* the scenario card, from the bars into the loop */}
        {card > 0 && !land ? <g transform={`translate(${lerp(BX + 300, 300, card)},${lerp(BY + 120, 220, card)})`} opacity={clamp01(card * 3)}>
          <rect x={0} y={0} width={200} height={70} rx={8} fill={rgba(C.amber, 0.2)} stroke={C.amber} strokeWidth={2.5} />
          <text x={100} y={44} textAnchor="middle" fill={C.amber} fontFamily="Figtree, sans-serif" fontWeight={700} fontSize={26}>scenario</text>
        </g> : null}
        {/* arrows from the rows that fail, toward the grid */}
        {S.on('23.68s') ? [2, 3, 4].map(i => <Arrow key={i} x1={BX - 20} y1={tY + 40 + i * rowH + rowH / 2} x2={420} y2={880 + (i - 3) * 20} at="23.68s" d={i * 3} color={C.red} w={3.5} bend={-20} />) : null}
        {S.on('23.68s') ? <Grid x={150} y={800} q={26} ink={0.7} nums={false} sw={2} o={S.lin('23.68s', 10)} /> : null}
      </Svg>
      {land ? <div style={{position: 'absolute', left: 470, top: 258, opacity: S.lin('16.28s', 8), padding: '6px 14px', borderRadius: 10, border: `2px dashed ${C.amber}`, background: rgba(C.amber, 0.14), ...txt(26, 700, C.amber), fontStyle: 'italic'}}>+ the condition you forgot</div> : null}
      <Lb at="8.64s" d={20} x={BX + 4 * (BW + GAP) - 40} y={BY + 20} w={230} s={24} c={C.dim} wt={600} wrap>valid share from the source; other bands illustrative</Lb>
      {S.on('4.72s') ? <div style={{position: 'absolute', left: BX + 4 * (BW + GAP) - 40, top: BY + 150, opacity: S.lin('4.72s', 10)}}>
        {[['valid', C.green], ['satisfiable', C.amber], ['invalid', C.red], ['other', C.slate]].map(([t, c]) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6}}><div style={{width: 20, height: 20, background: rgba(c, 0.7)}} /><span style={{...txt(24, 600, c)}}>{t}</span></div>)}
      </div> : null}
      {/* the table: fixed within five rounds */}
      <Lb at="17.12s" x={BX} y={tY} s={26} c={C.dim} wt={700} style={{letterSpacing: 2, textTransform: 'uppercase'}}>fixed within five rounds</Lb>
      {TABLE.map(([n, p, r, k], i) => {
        if (!S.on(k)) return null;
        const red = i === 4;
        return (
          <div key={i} style={{position: 'absolute', left: BX, top: tY + 40 + i * rowH, width: 760, height: rowH - 6, display: 'flex', alignItems: 'center', gap: 0, borderRadius: 8, background: red ? rgba(C.red, 0.16) : i === 0 && !S.on('20.12s') ? rgba(C.green, 0.12) : 'transparent', opacity: S.lin(k, 8)}}>
            <div style={{width: 300, paddingLeft: 14, ...txt(30, 700, red ? C.red : C.text)}}>{n}</div>
            <div style={{width: 180, ...txt(30, 700, red ? C.red : C.green, true)}}>{p}</div>
            <div style={{...txt(28, 500, C.dim, true)}}>{r}</div>
          </div>
        );
      })}
      <Lb at="23.68s" d={8} x={420} y={760} s={30} c={C.red} wt={700}>fix the policy model</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S6-2
const CHART = {x: 1000, y: 250, w: 780, h: 300};
const LINES: {lab: string; end: number; c: string; k: number}[] = [
  {lab: 'single judges 99–100%', end: 99.5, c: C.violet, k: 2.2},
  {lab: 'three-judge ensemble 77.6%', end: 77.6, c: C.slate, k: 3.2},
  {lab: 'ARc 23.6%', end: 23.6, c: C.green, k: 5},
];
export const F27: React.FC = () => {
  const S = useS();
  const climb = S.ease('5.32s', S.at('8.88s') - S.at('5.32s'));
  // pixelDissolve: in this version progress 0 shows the layer and 1 hides it: 0 → 1 over 13.08–14.80 s
  const dp = S.lin('13.08s', S.at('14.80s') - S.at('13.08s'));
  const dOn = S.on('13.08s') && !S.on('14.80s');
  const gone = S.on('14.80s');
  const T = 36, SW = {x: 100, y: 610, c: 10, r: 4}, EW = {x: 1000, y: 610, c: 4, r: 3};
  const survS = [3, 17, 26, 38], survE = [0, 5, 7, 10];
  const tiles = (w: typeof SW, keep: number[], which: 'fall' | 'stay') => Array.from({length: w.c * w.r}, (_, i) => {
    const isKeep = keep.includes(i);
    if ((which === 'stay') !== isKeep) return null;
    const x = (i % w.c) * T, y = Math.floor(i / w.c) * T;
    return <rect key={i} x={x + 2} y={y + 2} width={T - 4} height={T - 4} rx={5} fill={rgba(C.green, 0.75)} stroke={C.green} strokeWidth={2} />;
  });
  const wallIn = S.lin('10.04s', 10);
  const curve = (end: number, k: number) => {
    const pts = Array.from({length: 11}, (_, r) => {
      const v = end * (1 - Math.exp(-k * (r / 10) * 1.6)) / (1 - Math.exp(-k * 1.6));
      return {x: CHART.x + (r / 10) * CHART.w, y: CHART.y + CHART.h - (Math.min(100, Math.max(0, v)) / 100) * CHART.h};
    });
    return pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  };
  const cards = S.on('17.68s');
  const bend = S.ease('27.92s', 16);
  return (
    <>
      <H color={C.violet}>Judges too easy to please</H>
      <Svg>
        {S.on('2.64s') ? <Loop cx={330} cy={410} r={130} s={22} checker="other checkers" o={S.lin('2.64s', 10)} /> : null}
        {S.on('27.92s') ? <path d={`M${330 - 120},${410 - 60} Q${330 - 40},${410 - 200} ${330 + 100},${410 - 100}`} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="300 300" strokeDashoffset={300 * (1 - bend)} /> : null}
        {/* the line chart */}
        {S.on('3.84s') ? <g opacity={S.lin('3.84s', 10)}>
          <line x1={CHART.x} y1={CHART.y} x2={CHART.x} y2={CHART.y + CHART.h} stroke={C.dim} strokeWidth={3} />
          <line x1={CHART.x} y1={CHART.y + CHART.h} x2={CHART.x + CHART.w} y2={CHART.y + CHART.h} stroke={C.dim} strokeWidth={3} />
          <Tx x={CHART.x - 14} y={CHART.y + 10} s={24} c={C.dim} w={600} a="end">100%</Tx>
          <Tx x={CHART.x - 14} y={CHART.y + CHART.h} s={24} c={C.dim} w={600} a="end">0%</Tx>
          <Tx x={CHART.x + CHART.w} y={CHART.y + CHART.h + 34} s={24} c={C.dim} w={600} a="end">10 rounds</Tx>
          <Tx x={CHART.x} y={CHART.y - 16} s={26} c={C.dim} w={700} a="start">share judged valid</Tx>
          {LINES.map((l, i) => <g key={i}>
            <Draw d={curve(l.end, l.k)} p={climb} c={l.c} w={5} len={1400} />
            {climb >= 1 ? <Tx x={CHART.x + CHART.w + 10} y={CHART.y + CHART.h - (l.end / 100) * CHART.h + 9} s={24} c={l.c} w={700} a="start">{l.lab.split(' ').slice(-1)[0]}</Tx> : null}
          </g>)}
        </g> : null}
      </Svg>
      {climb >= 1 ? <div style={{position: 'absolute', left: 600, top: 290, opacity: S.lin('8.88s', 8)}}>
        {LINES.map((l, i) => <div key={i} style={{...txt(24, 700, l.c), marginBottom: 2}}>{l.lab.replace(/ [\d.–%]+$/, '')}</div>)}
      </div> : null}
      <Illus x={CHART.x + CHART.w - 330} y={CHART.y - 46} t="curve shapes illustrative" at="3.84s" />
      {/* the walls of final approvals */}
      {S.on('10.04s') ? <>
        <Lb at="10.04s" x={SW.x} y={SW.y - 44} s={26} c={C.violet} wt={700}>single judges: final approvals</Lb>
        <Lb at="10.04s" x={EW.x} y={EW.y - 44} s={26} c={C.slate} wt={700}>three-judge ensemble</Lb>
        <div style={{position: 'absolute', left: SW.x, top: SW.y, opacity: wallIn}}><svg width={SW.c * T} height={SW.r * T}>{tiles(SW, survS, 'stay')}</svg></div>
        <div style={{position: 'absolute', left: EW.x, top: EW.y, opacity: wallIn}}><svg width={EW.c * T} height={EW.r * T}>{tiles(EW, survE, 'stay')}</svg></div>
        {!gone ? <>
          <Fx x={SW.x} y={SW.y} w={SW.c * T} h={SW.r * T} effects={dOn ? [pixelDissolve({progress: clamp01(dp), columns: 60, rows: 24, feather: 0.12, seed: 3})] : []}>
            <svg width={SW.c * T} height={SW.r * T} style={{position: 'absolute', left: 0, top: 0, opacity: wallIn}}>{tiles(SW, survS, 'fall')}</svg>
          </Fx>
          <Fx x={EW.x} y={EW.y} w={EW.c * T} h={EW.r * T} effects={dOn ? [pixelDissolve({progress: clamp01(dp), columns: 24, rows: 18, feather: 0.12, seed: 8})] : []}>
            <svg width={EW.c * T} height={EW.r * T} style={{position: 'absolute', left: 0, top: 0, opacity: wallIn}}>{tiles(EW, survE, 'fall')}</svg>
          </Fx>
        </> : null}
      </> : null}
      <Svg>
        {S.on('11.96s') ? <Grid x={600} y={600} q={26} ink={0.7} nums={false} sw={2} o={S.lin('11.96s', 10) * (S.on('30.16s') ? 1 - 0.6 * S.lin('30.16s', 10) : 1)} /> : null}
        {S.on('11.96s') ? <Tx x={691} y={810} s={24} c={C.blue} w={700} o={S.lin('11.96s', 10)}>policy model</Tx> : null}
      </Svg>
      <Lb at="14.80s" x={SW.x} y={SW.y + SW.r * T + 10} s={30} c={C.green} wt={800}>9.6–11.3% sound</Lb>
      <Lb at="14.80s" x={EW.x + EW.c * T + 20} y={EW.y + 30} s={30} c={C.green} wt={800}>32.2%</Lb>
      {/* fourteen unanswerable questions */}
      <Lb at="17.68s" x={100} y={826} s={26} c={C.paper} wt={700}>people: not answerable</Lb>
      {cards ? Array.from({length: 14}, (_, i) => {
        const x = 100 + i * 82;
        const vi = S.on('23.48s') ? S.lin('23.48s', 6, i) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: 868, width: 70, height: 96, boxSizing: 'border-box', borderRadius: 8, border: `2px solid ${rgba(C.paper, 0.6)}`, background: C.panel2, opacity: S.lin('17.68s', 6, i)}}>
            <div style={{...txt(40, 700, C.paper), textAlign: 'center', marginTop: 4}}>?</div>
            {i === 6 && S.on('19.68s') ? <div style={{position: 'absolute', left: 4, top: 46, ...txt(36, 800, C.green), opacity: S.lin('19.68s', 8)}}>✓</div> : null}
            {vi > 0 ? <div style={{position: 'absolute', right: 4, top: 46, ...txt(36, 800, C.violet), opacity: vi}}>✓</div> : null}
          </div>
        );
      }) : null}
      <Lb at="19.68s" x={1280} y={850} s={30} c={C.green} wt={800}>ARc: 1</Lb>
      <Lb at="23.48s" x={1280} y={892} s={30} c={C.violet} wt={800}>single judges: 14</Lb>
      <Lb at="23.48s" d={8} x={1280} y={936} s={26} c={C.slate} wt={600}>three-judge ensemble: 9</Lb>
      <Lb at="27.92s" x={600} y={430} w={380} s={26} c={C.amber} wt={700} wrap>satisfies the checker, not the policy</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S6-3
const Q28 = 64, CX28 = 1500, CY28 = 560;
const G28X = CX28 - 4.5 * Q28, G28Y = CY28 - 3.5 * Q28;
const ACROSS = [0, 1, 2, 3, 4, 5, 6], DOWN = [0, 1, 2, 3, 4, 5, 6];
/** The airline grid: one across entry (row 3) and one down entry (col 4), crossing at the refund square. */
const AirGrid: React.FC<{lit: number; ac: number; dn: number; meet: number; ox?: number; oy?: number}> = ({lit, ac, dn, meet, ox = 0, oy = 0}) => {
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
    const inA = r === 3, inD = c === 4;
    const black = !inA && !inD && (r + c) % 3 === 0;
    const x = G28X + c * Q28 - ox, y = G28Y + r * Q28 - oy;
    const on = (inA && ac > 0) || (inD && dn > 0) ? lit : 0;
    cells.push(<rect key={`${r},${c}`} x={x} y={y} width={Q28} height={Q28} fill={black ? C.bg : rgba(C.blue, 0.08 + 0.25 * on)} stroke={rgba(C.blue, 0.5 + 0.5 * on)} strokeWidth={on ? 4 : 2.5} />);
  }
  const mx = G28X + 4 * Q28 - ox, my = G28Y + 3 * Q28 - oy;
  return <g>{cells}
    {meet > 0 ? <g opacity={meet}>
      <rect x={mx} y={my} width={Q28} height={Q28} fill={rgba(C.red, 0.2)} stroke={C.red} strokeWidth={5} />
      <Mark x={mx + 20} y={my + 32} s={0.7} c={C.red} />
      <Mark x={mx + 46} y={my + 32} ok s={0.55} c={C.green} />
    </g> : null}
  </g>;
};
export const F28: React.FC = () => {
  const S = useS();
  const lit = S.lin('18.24s', 10);
  const ac = S.lin('20.24s', 10), dn = S.lin('25.44s', 10), meet = S.lin('26.88s', 10);
  // tear: progress 0 → 1.2 over 28.16 – ~29.5 s, then two static torn halves
  const tp = 1.2 * S.ease('28.16s', S.at('29.50s') - S.at('28.16s'));
  const tOn = S.on('28.16s') && !S.on('29.50s');
  const torn = S.on('29.50s');
  const LW = 9 * Q28 + 40, LH = 7 * Q28 + 40, LX = CX28 - LW / 2, LY = CY28 - LH / 2;
  const jag = Array.from({length: 15}, (_, i) => `${CX28 + (i % 2 ? 14 : -14)},${LY + (i / 14) * LH}`).join(' L');
  return (
    <>
      <H color={C.red}>The airline: Impossible</H>
      {/* the document: an early page and a page much later */}
      <Svg>
        {S.on('2.16s') ? <g opacity={S.lin('2.16s', 10)}>
          <Sheet x={100} y={240} w={300} h={260} lines={7} lit={S.on('33.76s') ? [1] : []} litC={C.amber} />
          <Tx x={250} y={540} s={28} c={C.dim} w={700}>⋮</Tx>
          <Sheet x={100} y={570} w={300} h={260} lines={7} lit={S.on('36.00s') ? [3, 4, 5] : []} litC={C.amber} />
        </g> : null}
        {S.on('38.56s') ? <Draw d={`M410,${240 + 28 + 38 * 1} C520,${300} 520,${640} 460,${660}`} p={0.62 * S.ease('38.56s', 24)} c={C.amber} w={4} len={520} /> : null}
      </Svg>
      <Lb at="2.16s" x={100} y={850} w={300} center s={26} c={C.paper} wt={600}>an airline's refund policy</Lb>
      <Lb at="33.76s" x={410} y={250} s={26} c={C.amber} wt={700} out="38.56s">no refund</Lb>
      <Lb at="36.00s" x={410} y={660} s={26} c={C.amber} wt={700}>the exceptions</Lb>
      <Lb at="38.56s" d={8} x={280} y={516} s={26} c={C.amber} wt={600} it>link missed</Lb>
      {/* the question and the answer */}
      {S.on('4.88s') ? <div style={{position: 'absolute', left: 600, top: 236, width: 600, opacity: S.lin('4.88s', 8)}}><Bubble who="visitor" s={30} w={600}>My flight operated, but I was denied boarding. Do I get a refund?</Bubble></div> : null}
      {S.on('8.96s') ? <div style={{position: 'absolute', left: 600, top: 390, opacity: S.lin('8.96s', 8)}}><Bubble who="bot" s={34}>Yes.</Bubble></div> : null}
      <Lb at="10.00s" x={600} y={490} s={26} c={C.amber} wt={700} style={{letterSpacing: 2, textTransform: 'uppercase'}}>premises</Lb>
      {[['flight operated', '11.76s'], ["didn't travel", '13.28s'], ['reason = denied boarding', '15.44s']].map(([t, k], i) => (
        <Lb key={i} at={k} x={600} y={536 + i * 62} s={30} c={C.amber} wt={700}><Pill c={C.amber} s={30}>{t}</Pill></Lb>
      ))}
      {/* the grid: tears through the crossing square */}
      {S.on('17.12s') ? (torn ? (
        <Svg>
          <defs>
            <clipPath id="tl28"><path d={`M${LX - 60},${LY} L${jag} L${LX - 60},${LY + LH} Z`} /></clipPath>
            <clipPath id="tr28"><path d={`M${LX + LW + 60},${LY} L${jag} L${LX + LW + 60},${LY + LH} Z`} /></clipPath>
          </defs>
          <g clipPath="url(#tl28)" transform={`rotate(-4 ${CX28} ${CY28 + 200}) translate(-28,0)`}><AirGrid lit={lit} ac={ac} dn={dn} meet={meet} /></g>
          <g clipPath="url(#tr28)" transform={`rotate(4 ${CX28} ${CY28 + 200}) translate(28,0)`}><AirGrid lit={lit} ac={ac} dn={dn} meet={meet} /></g>
        </Svg>
      ) : (
        <Fx x={LX} y={LY} w={LW} h={LH} effects={tOn ? [tear({progress: Math.max(0, Math.min(1.2, tp)), angle: 0, rotation: 8, jaggedness: 18})] : []}>
          <svg width={LW} height={LH} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('17.12s', 10)}}><AirGrid lit={lit} ac={ac} dn={dn} meet={meet} ox={LX} oy={LY} /></svg>
        </Fx>
      )) : null}
      {/* the two rules, written beside their entries */}
      <Lb at="20.24s" x={1100} y={LY + LH + 10} w={800} center s={28} c={C.blue} wt={600} mono>across: operated ∧ ¬travelled ⇒ ¬refund</Lb>
      <Lb at="25.44s" x={1100} y={LY - 48} w={800} center s={28} c={C.blue} wt={600} mono>down: deniedBoarding ⇒ refund</Lb>
      <Svg>
        {S.on('30.40s') ? <Slot x={600} y={800} k="IMPOSSIBLE" q={44} ink={S.lin('30.40s', 18)} /> : null}
        {S.on('39.84s') ? <Arrow x1={1125} y1={822} x2={CX28 - 30} y2={CY28 + 120} at="39.84s" color={C.red} w={5} bend={-40} /> : null}
      </Svg>
      <Lb at="30.40s" d={10} x={600} y={860} w={560} s={28} c={C.red} wt={700} wrap>the premises contradict the model itself</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S6-4
export const F29: React.FC = () => {
  const S = useS();
  const pick = S.ease('13.04s', 26);
  const hx = lerp(700, 620, pick), hy = lerp(1000, 560, pick);
  const fl = (i: number) => ({x: 560, y: 260 + i * 160});
  const bar = (label: string, y: number, a: number, b: number, ka: string, kb: string, fmt: (v: number) => string) => {
    if (!S.on(ka)) return null;
    const v = S.on(kb) ? lerp(a, b, S.ease(kb, 16)) : a;
    const W = 640;
    return (
      <div style={{position: 'absolute', left: 1180, top: y, width: W}}>
        <div style={{...txt(30, 700, C.text)}}>{label}</div>
        <div style={{position: 'relative', height: 44, marginTop: 10, background: C.panel2, borderRadius: 8, border: `2px solid ${C.line}`}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(a / 100) * 100}%`, background: rgba(C.slate, 0.5), borderRadius: 6}} />
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(v / 100) * 100 * S.ease(ka, 14)}%`, background: rgba(C.green, S.on(kb) ? 0.75 : 0.35), borderRadius: 6}} />
        </div>
        <div style={{...txt(30, 800, C.green, true), marginTop: 8}}>{fmt(a)}{S.on(kb) ? ` → ${fmt(b)}` : ''}</div>
      </div>
    );
  };
  const split = S.ease('23.08s', 20);
  return (
    <>
      <H color={C.green}>Vetting pays</H>
      <Svg>
        {S.on('1.76s') ? <g opacity={S.lin('1.76s', 10)}><Sheet x={100} y={250} w={400} h={480} lines={12} /></g> : null}
        {S.on('13.04s') ? <Hand x={hx} y={hy} s={1.1} o={S.lin('13.04s', 8)} /> : null}
      </Svg>
      <Lb at="1.76s" x={100} y={744} w={400} center s={26} c={C.paper} wt={600}>the refund document</Lb>
      {S.on('4.72s') ? <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${-30 * pick}px)`}}>
        <QFlag x={fl(0).x} y={fl(0).y} w={520} o={S.lin('4.72s', 8)}>death on the day of travel: counts, or only before?</QFlag>
      </div> : null}
      {S.on('8.92s') ? <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${-30 * pick}px)`}}>
        <QFlag x={fl(1).x} y={fl(1).y} w={520} o={S.lin('8.92s', 8)}>5-hour-delay refund: only if you didn't travel?</QFlag>
      </div> : null}
      <Lb at="13.04s" d={10} x={700} y={570} w={460} s={30} c={C.you} wt={700}>only a person can answer</Lb>
      <Lb at="15.68s" x={1180} y={236} s={28} c={C.you} wt={600}><Pill c={C.you} s={28}>several person-hours of vetting</Pill></Lb>
      {bar('soundness', 320, 96.8, 100, '17.72s', '19.64s', v => (v === 100 ? '100%' : `${v.toFixed(1)}%`))}
      {bar('recall', 500, 25, 45.5, '20.80s', '21.64s', v => (v === 25 ? '25%' : `${v.toFixed(1)}%`))}
      {/* the deck of test cards: a third held out */}
      <Svg>
        {S.on('23.08s') ? <g opacity={S.lin('23.08s', 8)}>
          {Array.from({length: 12}, (_, i) => {
            const held = i >= 8;
            const x = 700 + i * 52 + (held ? 140 * split : 0);
            return <g key={i}><rect x={x} y={760} width={80} height={110} rx={8} fill={C.panel2} stroke={held ? C.amber : C.slate} strokeWidth={2.5} /><line x1={x + 14} y1={790} x2={x + 62} y2={790} stroke={rgba(C.paper, 0.5)} strokeWidth={4} /><line x1={x + 14} y1={806} x2={x + 50} y2={806} stroke={rgba(C.paper, 0.5)} strokeWidth={4} /></g>;
          })}
          <line x1={700 + 8 * 52 + 60} y1={740} x2={700 + 8 * 52 + 60} y2={890} stroke={C.amber} strokeWidth={3} strokeDasharray="8 8" opacity={split} />
        </g> : null}
      </Svg>
      <Lb at="23.08s" d={10} x={1250} y={884} s={28} c={C.amber} wt={700}>held out from vetting</Lb>
      <Lb at="23.08s" d={10} x={700} y={890} s={26} c={C.slate} wt={600}>tests</Lb>
      <Lb at="26.96s" x={0} y={950} w={1920} center s={36} c={C.text} wt={800}>not marking its own homework</Lb>
    </>
  );
};
