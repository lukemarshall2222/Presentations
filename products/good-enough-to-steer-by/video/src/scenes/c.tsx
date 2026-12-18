// S3 Use a recipe that's already been checked: the variance in two passes, the one-pass sum of squares and its
// overflow (a drawer of blocks), and a page from the reference shelf with its failure worked in red pencil.
import React from 'react';
import {paper} from '@remotion/effects/paper';
import {C, FONT, HAND, MONO, SERIF, H, In, Ring, rgba, useS, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {V} from '../values';
import {Sheet, Slate, Chalk, Shelf, Shadow, BrassTag, Ink} from '../world';
import {LogColumn, Fm, Lbl, Note, Code, ez, li, since, span, lerp, clamp01, smooth, fmt, gen, R} from '../motifs';

const VAR = V.variance;
const XS = VAR.xs as number[];
const MEAN = VAR.mean as number;
const N = XS.length;
const SQ = XS.map(x => (x - MEAN) ** 2);                  // 4 1 0 1 4
const SUMSQ = SQ.reduce((a, b) => a + b, 0);              // 10
const SUMX2 = XS.reduce((a, x) => a + x * x, 0);          // 55
const BLOCK = VAR.sq as number;                           // 127² = 16,129
const MAX16 = 2 ** 16 - 1, MAX32 = 2 ** 32 - 1;

/** Reveals its children left to right, as if chalked or inked. */
const Wipe: React.FC<{id: string; x: number; y: number; w: number; h: number; t: number; children?: React.ReactNode}> = ({id, x, y, w, h, t, children}) => t <= 0 ? null : (
  <g>
    <defs><clipPath id={id}><rect x={x} y={y} width={w * clamp01(t)} height={h} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

// ================================================================ S0301 Two passes of the ribbon
export const S0301: React.FC = () => {
  const S = useS();
  const X0 = 280, RW = 150, Y0 = 260, RH = 66, RB = 455, SQX = 478, SQW = 205;
  const rowTop = (k: number) => Y0 + 60 + k * RH;
  const rowMid = (k: number) => rowTop(k) + RH / 2;
  const sumY = rowTop(N) + 48;
  // the ribbon's tip: down once for the mean, back up, down again for the squares
  const top = rowTop(0) - 6, bottom = rowTop(N) + 24;
  let tip = top - 40;
  if (S.on('one')) tip = lerp(top - 40, bottom, smooth(span(S, 'one', 'mean', 0, 4)));
  if (S.on('mean', 10)) tip = lerp(bottom, top, smooth(span(S, 'mean', 'squares', 10, -2)));
  if (S.on('squares')) tip = lerp(top, bottom, clamp01(since(S, 'squares') / 75));
  const pass = S.on('squares') ? 2 : S.on('one') ? 1 : 0;
  const sqA = (k: number) => S.on('squares') ? clamp01((tip - rowMid(k)) / 16 + 1) : 0;
  const inked = (i: number) => clamp01((since(S, 'vary') - i * 5) / 8);
  // the slate: rubber over the root sign
  const r0 = S.at('root');
  const rubbing = clamp01((S.f - r0 - 8) / 24);
  const rubIn = ez(S, 'root', 8), rubOut = ez(S, 'root', 10, 34);
  const rubX = 465 + 70 * (1 - rubIn) + 90 * rubOut + (S.f > r0 + 8 && S.f < r0 + 34 ? 16 * Math.sin((S.f - r0) * 0.9) : 0);
  const rubY = 70 - 60 * (1 - rubIn) - 80 * rubOut;
  const brush = ez(S, 'root', 16, 44);
  const relabel = ez(S, 'variance', 10);
  const kept = S.on('kept') ? 0.5 + 0.5 * ez(S, 'kept', 10) : 0;
  return <>
    <H>Spread, without the square root</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Sheet x={120} y={Y0 - 20} w={600} h={580} seed="var1" border={false}>{null}</Sheet>
      <LogColumn x={X0} y={Y0} w={RW} rowH={RH} values={XS} rows={N} lit={[0, N]} ink={inked} s={44} />
      {kept > 0 ? <rect x={X0 - 74} y={rowTop(0) - 4} width={RW + 78} height={N * RH + 8} rx={6} fill="none" stroke={C.lamp} strokeWidth={5} opacity={kept} /> : null}
      {/* the squares column */}
      <text x={SQX + SQW / 2} y={Y0 + 40} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={500} fontSize={30} fill={rgba(C.ink, 0.75)}>(x − {MEAN})²</text>
      <line x1={SQX} x2={SQX + SQW} y1={Y0 + 56} y2={Y0 + 56} stroke={rgba(C.ink, 0.6)} strokeWidth={2.5} />
      {Array.from({length: N + 1}, (_, k) => <line key={k} x1={SQX} x2={SQX + SQW} y1={rowTop(k)} y2={rowTop(k)} stroke={rgba(C.blue, 0.3)} strokeWidth={1.5} />)}
      {SQ.map((q, k) => <text key={k} x={SQX + SQW / 2} y={rowTop(k) + RH * 0.74} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={44} fill={C.blue} opacity={sqA(k)}>{q}</text>)}
      {/* the foot of the page: what each pass leaves */}
      <line x1={X0 - 70} x2={SQX + SQW} y1={rowTop(N) + 6} y2={rowTop(N) + 6} stroke={rgba(C.ink, 0.55)} strokeWidth={2} />
      {S.on('mean', 4) ? <text x={X0 + RW / 2} y={sumY} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={40} fill={C.ink} opacity={li(S, 'mean', 10, 4)}>mean {MEAN}</text> : null}
      {S.on('squares', 80) ? <text x={SQX + SQW / 2} y={sumY} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={40} fill={C.blue} opacity={li(S, 'squares', 10, 80)}>Σ {SUMSQ}</text> : null}
      {pass > 0 ? <text x={150} y={rowTop(N) + 130} fontFamily={HAND} fontSize={34} fill={C.pencil}>pass {pass} of 2</text> : null}
      {/* the silk ribbon bookmark */}
      {S.on('one') ? <g>
        <path d={`M ${RB - 11 + 4} ${Y0 - 40} L ${RB + 11 + 4} ${Y0 - 40} L ${RB + 11 + 4} ${tip + 6} L ${RB + 4} ${tip - 8} L ${RB - 11 + 4} ${tip + 6} Z`} fill="#000" opacity={0.25} />
        <path d={`M ${RB - 11} ${Y0 - 40} L ${RB + 11} ${Y0 - 40} L ${RB + 11} ${tip} L ${RB} ${tip - 14} L ${RB - 11} ${tip} Z`} fill="#2f5d78" />
        <line x1={RB - 4} x2={RB - 4} y1={Y0 - 40} y2={tip - 10} stroke="#7fb0cc" strokeWidth={3} opacity={0.6} />
      </g> : null}
      {/* the slate */}
      <Slate x={800} y={250} w={960} h={420}>
        {S.on('vary', 10) ? <g>
          <Wipe id="s31a" x={0} y={30} w={960} h={100} t={li(S, 'vary', 30, 10)}>
            <g opacity={1 - relabel}><Chalk x={400} y={100} s={46} anchor="end" serif>standard deviation</Chalk></g>
            <Chalk x={425} y={100} s={46} anchor="middle" serif>=</Chalk>
            <Chalk x={465} y={104} s={58} anchor="middle" serif o={1 - rubbing}>√</Chalk>
            <Chalk x={495} y={100} s={46} serif>(Σ(x − mean)² ÷ n)</Chalk>
          </Wipe>
        </g> : null}
        {relabel > 0 ? <Wipe id="s31b" x={180} y={30} w={240} h={100} t={li(S, 'variance', 16, 6)}><Chalk x={400} y={100} s={46} anchor="end" serif c={C.brassL}>variance</Chalk></Wipe> : null}
        {/* crumbs, then brushed away */}
        {S.f > r0 + 8 ? Array.from({length: 16}, (_, i) => {
          const born = r0 + 8 + i * 1.5; if (S.f < born) return null;
          const cx = 440 + 50 * rnd('cr' + i), cy = 118 + 16 * rnd('cy' + i);
          return <rect key={i} x={cx + 260 * brush * (0.6 + 0.8 * rnd('cb' + i))} y={cy + 30 * brush * rnd('cd' + i)} width={5 + 5 * rnd('cw' + i)} height={4 + 3 * rnd('ch' + i)} rx={2} fill="#c9a49a" opacity={1 - brush} />;
        }) : null}
        {S.on('root') && rubOut < 1 ? <g transform={`translate(${rubX},${rubY}) rotate(-14)`}>
          <rect x={-46} y={-24} width={92} height={50} rx={7} fill="#8f6f68" />
          <rect x={-46} y={-30} width={92} height={46} rx={7} fill="#d9bab0" stroke="#8f6f68" strokeWidth={2} />
        </g> : null}
        {S.on('root', 48) ? <g opacity={li(S, 'root', 10, 48)}><Chalk x={465} y={170} s={36} anchor="middle" c={C.lamp}>skip the √</Chalk></g> : null}
        {S.on('variance', 40) ? <Wipe id="s31c" x={0} y={200} w={960} h={70} t={li(S, 'variance', 24, 40)}><Chalk x={44} y={250} s={40}>bigger means noisier</Chalk></Wipe> : null}
        {S.on('squares', 96) ? <Wipe id="s31d" x={0} y={300} w={960} h={90} t={li(S, 'squares', 34, 96)}>
          <text x={44} y={360} fontFamily={SERIF} fontSize={48} fill={C.chalk} opacity={0.94}>({SQ.join(' + ')}) ÷ {N} = {SUMSQ} ÷ {N} = <tspan fill={C.brassL} fontWeight={700} fontSize={58}>{SUMSQ / N}</tspan></text>
        </Wipe> : null}
      </Slate>
    </svg>
    <Illus x={130} y={840} t="readings: for example" at="vary" />
    <Note at="twice" x={800} y={730} s={30}>two passes: one for the mean, one for the spread</Note>
    <Note at="kept" x={800} y={820} s={30}>so every reading must be kept</Note>
  </>;
};

// ================================================================ the chart drawer (S0302, S0303)
// Front elevation with the front cut away. y is the rim (top of the interior); D its depth in px.
// lid: how far the lid's front edge stands above the rim, in px (0 = shut). broken: the walls carry a break mark.
const DX0 = 980, DX1 = 1580, WALL = 20, RAIL = 46;
const Drawer: React.FC<{y: number; D: number; lid?: number; label: string; broken?: boolean; dx?: number; o?: number}> = ({y, D, lid = 0, label, broken, dx = 0, o = 1}) => {
  const x0 = DX0 + dx, x1 = DX1 + dx, bm = y + 34;
  return (
    <g opacity={o}>
      <Shadow x={x0 - WALL} y={y - 22} w={x1 - x0 + 2 * WALL} h={D + RAIL + 22} r={6} o={0.5} />
      <rect x={x0} y={y} width={x1 - x0} height={D} fill="#1f140e" />
      {Array.from({length: 6}, (_, i) => <line key={i} x1={x0 + 8} x2={x1 - 8} y1={y + (i + 0.5) * D / 6} y2={y + (i + 0.5) * D / 6 + 3} stroke="#2c1d14" strokeWidth={6} />)}
      <rect x={x0 - WALL} y={y} width={WALL} height={D + RAIL} fill="url(#w-mahH)" stroke="#1d0d08" strokeWidth={2} />
      <rect x={x1} y={y} width={WALL} height={D + RAIL} fill="url(#w-mahH)" stroke="#1d0d08" strokeWidth={2} />
      <rect x={x0 - WALL} y={y + D} width={x1 - x0 + 2 * WALL} height={RAIL} fill="url(#w-mah)" stroke="#1d0d08" strokeWidth={2} />
      <BrassTag x={(x0 + x1) / 2} y={y + D + RAIL / 2 + 8} t={label} s={24} />
      {broken ? [x0 - WALL - 6, x1 - 6].map((bx, i) => <g key={i}>
        <path d={`M ${bx} ${bm - 6} l ${WALL / 2 + 6} -8 l ${WALL / 2 + 6} 8 L ${bx + WALL + 12} ${bm + 10} l ${-WALL / 2 - 6} -8 l ${-WALL / 2 - 6} 8 Z`} fill={C.bg} />
      </g>) : null}
      {broken ? <text x={(x0 + x1) / 2} y={bm + 52} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={rgba(C.text, 0.7)}>far deeper than drawn</text> : null}
      {/* the lid, hinged at the back: raising it shows its underside */}
      {lid > 0 ? <rect x={x0 - WALL - 4} y={y - lid} width={x1 - x0 + 2 * WALL + 8} height={lid} fill="#3a2216" stroke="#1d0d08" strokeWidth={2} /> : null}
      {lid >= 0 ? <rect x={x0 - WALL - 4} y={y - lid - 22} width={x1 - x0 + 2 * WALL + 8} height={22} rx={4} fill="url(#w-mah)" stroke="#1d0d08" strokeWidth={2} /> : null}
      {[x0 - WALL - 14, x1 + WALL + 2].map((hx, i) => <rect key={'h' + i} x={hx} y={y - 26 - lid * 0.5} width={12} height={26 + lid * 0.5} rx={3} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={1.5} />)}
    </g>
  );
};
/** A lead block marked with its value. */
const Block: React.FC<{y: number; h: number; dx?: number; o?: number; hot?: boolean}> = ({y, h, dx = 0, o = 1, hot}) => (
  <g opacity={o}>
    <rect x={DX0 + 50 + dx} y={y} width={DX1 - DX0 - 100} height={h - 2} rx={4} fill="url(#w-lead)" stroke={hot ? C.red : '#2b2e31'} strokeWidth={hot ? 4 : 2} />
    <rect x={DX0 + 56 + dx} y={y + 3} width={DX1 - DX0 - 112} height={5} rx={2} fill="#fff" opacity={0.18} />
    <text x={(DX0 + DX1) / 2 + dx} y={y + h * 0.5 + 9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill="#f1ece0">{fmt(BLOCK)}</text>
  </g>
);
const D1 = 160, RIM1 = 330, BH = D1 * BLOCK / MAX16;       // the 16-bit drawer: four blocks fill it
const D2 = 2 * D1, RIM2 = 610;                             // the 32-bit drawer, drawn twice as deep
const restY = (rim: number, D: number, k: number) => rim + D - (k + 1) * BH;
/** Where a dropped block is: falls from above the rim to its rest, under gravity. */
const dropY = (f: number, t0: number, from: number, to: number, T = 14) => f < t0 ? from : lerp(from, to, Math.min(1, ((f - t0) / T) ** 2));

// ================================================================ S0302 An empty drawer (pause)
export const S0302: React.FC = () => {
  const S = useS();
  const slideIn = ez(S, 'sixteen', 20);
  const dropAt = S.at('sixteen', 24);
  const lid = S.f < S.at('sixteen', 40) ? 110 : 110 * (1 - ez(S, 'sixteen', 10, 40));
  const by = dropY(S.f, dropAt, RIM1 - 160, restY(RIM1, D1, 0));
  return <>
    <H>Pause: which reading overflows?</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {S.on('sixteen') ? <Drawer y={RIM1} D={D1} lid={lid} label={'16 bits · ' + fmt(MAX16)} dx={(1 - slideIn) * 700} o={clamp01(slideIn * 2)} /> : null}
      {S.on('eight', 20) ? <Block y={by} h={BH} o={li(S, 'eight', 10, 20)} /> : null}
    </svg>
    <In at="one" x={110} y={250}><Fm s={44}>one pass: keep Σx and Σx²</Fm></In>
    <In at="fifty" x={110} y={330}><Fm s={56}>{`${SUMX2} ÷ ${N} − ${MEAN}² = `}</Fm><Fm s={64} c={C.brassL} w={700}>{String(SUMX2 / N - MEAN * MEAN)}</Fm></In>
    <In at="eight" x={110} y={470}><Fm plain s={40} c={C.dim}>8-bit readings, worst case 127:</Fm></In>
    <In at="eight" d={20} x={110} y={524}><Fm s={50}>{`127² = ${fmt(BLOCK)}`}</Fm></In>
    <In at="sixteen" x={110} y={650}><Fm s={40} c={C.dim}>Σx² in an unsigned 16-bit variable:</Fm></In>
    <In at="sixteen" d={10} x={110} y={704}><Fm s={50}>{`up to ${fmt(MAX16)}`}</Fm></In>
    <Illus x={110} y={980} t="drawer: illustration" at="sixteen" />
    <Ring x={1690} y={830} />
  </>;
};

// ================================================================ S0303 The lid lifts
/** A counter with rolling drums: each drum turns as the one below it passes 9. */
const Odometer: React.FC<{x: number; y: number; v: number; digits?: number; color: string}> = ({x, y, v, digits = 5, color}) => {
  const cw = 32, ch = 58;
  const cells: React.ReactNode[] = [];
  let cx = x;
  for (let p = digits - 1; p >= 0; p--) {
    const unit = 10 ** p, q = v / unit, base = Math.floor(q), rem = v - base * unit;
    const scroll = p === 0 ? q - base : Math.max(0, rem - (unit - 1));
    const d = base % 10, id = `odo-${p}`;
    cells.push(<g key={p}>
      <defs><clipPath id={id}><rect x={cx} y={y} width={cw - 2} height={ch} /></clipPath></defs>
      <rect x={cx} y={y} width={cw - 2} height={ch} rx={3} fill="#f3ead2" />
      <g clipPath={`url(#${id})`}>
        <text x={cx + cw / 2 - 1} y={y + ch * 0.72 - scroll * ch} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill={color}>{d}</text>
        <text x={cx + cw / 2 - 1} y={y + ch * 1.72 - scroll * ch} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill={color}>{(d + 1) % 10}</text>
      </g>
    </g>);
    cx += cw;
    if (p === 3) { cells.push(<text key="c" x={cx + 4} y={y + ch * 0.8} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill={C.text}>,</text>); cx += 10; }
  }
  return <g>
    <rect x={x - 10} y={y - 10} width={cx - x + 18} height={ch + 20} rx={8} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2} />
    {cells}
  </g>;
};
export const S0303: React.FC = () => {
  const S = useS();
  // drops: blocks 2 to 4, then the fifth; the lid opens for them and shuts on the flush fourth
  const drops = [S.at('fifth', 6), S.at('fifth', 18), S.at('four', 8), S.at('five', 8)];
  const landed = (k: number) => S.f >= drops[k - 1] + 14;
  const shut4 = ez(S, 'four', 10, 30);
  const open5 = ez(S, 'five', 8), prop5 = ez(S, 'five', 10, 24);
  const proud = 5 * BH - D1;
  let lid = 110 * ez(S, 'fifth', 8);
  if (S.on('four', 30)) lid = 110 * (1 - shut4);
  if (S.on('five')) lid = lerp(110 * open5, proud + 4, prop5);
  // the 32-bit drawer slides in beneath; the shallow one is pulled out from under its blocks
  const deepIn = ez(S, 'bits', 20, 14);
  const pullOut = clamp01((S.f - S.at('bits', 36)) / 14) ** 2;
  const fallT = S.at('bits', 40);
  const blockY = (k: number) => {
    const rest1 = restY(RIM1, D1, k);
    if (k === 0) return dropY(S.f, fallT, rest1, restY(RIM2, D2, k), 16);
    const y = dropY(S.f, drops[k - 1], RIM1 - 160, rest1);
    return S.f < fallT ? y : dropY(S.f, fallT, rest1, restY(RIM2, D2, k), 16);
  };
  // the counter rolls with each landing
  const counted = (k: number) => clamp01((S.f - drops[k - 1] - 12) / 14);
  const v = BLOCK * (1 + [1, 2, 3, 4].reduce((a, k) => a + counted(k), 0));
  const moved = S.f >= fallT + 18;
  const over = v > MAX16 && !moved;
  return <>
    <H>Answer: the fifth</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {S.on('bits', 14) ? <Drawer y={RIM2} D={D2} label={'32 bits · ' + fmt(MAX32)} broken dx={-(1 - deepIn) * 1300} /> : null}
      {pullOut < 1 ? <Drawer y={RIM1} D={D1} lid={lid} label={'16 bits · ' + fmt(MAX16)} dx={pullOut * 1100} o={1 - pullOut * 0.6} /> : null}
      {[0, 1, 2, 3, 4].map(k => k === 0 || S.f >= drops[k - 1] ? <Block key={k} y={blockY(k)} h={BH} o={k === 0 ? 1 : clamp01((S.f - drops[k - 1]) / 4)} hot={k === 4 && landed(4) && !moved} /> : null)}
      <text x={1700} y={RIM1 - 34} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={34} fill={C.dim}>Σx²</text>
      <Odometer x={1626} y={RIM1 - 10} v={v} color={over ? C.red : C.ink} />
      <text x={1712} y={RIM1 + 96} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={over ? C.red : C.dim}>{moved ? '32-bit max' : 'max ' + fmt(MAX16)}</text>
      {moved ? <text x={1712} y={RIM1 + 126} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={21} fill={C.greenL}>{fmt(MAX32)}</text> : null}
    </svg>
    <In at="four" d={20} x={110} y={250}><Fm s={46}>{`4 × ${fmt(BLOCK)} = ${fmt(4 * BLOCK)}`}</Fm><Fm s={46} c={C.greenL} w={700}> ✓</Fm></In>
    <In at="five" d={20} x={110} y={330}><Fm s={46}>{`5 × ${fmt(BLOCK)} = `}</Fm><Fm s={46} c="#e88a7e" w={700}>{`${fmt(5 * BLOCK)} ✗`}</Fm></In>
    <In at="bits" x={110} y={398}><Fm s={34} c="#e88a7e" plain>{`needs ${Math.ceil(Math.log2(5 * BLOCK + 1))} bits`}</Fm></In>
    <In at="wide" x={110} y={470}><Fm plain s={40}>16-bit readings: the fifth overflows</Fm></In>
    <In at="wide" d={8} x={110} y={524}><Fm plain s={40}>32 bits → a 64-bit sum</Fm></In>
    <In at="two" x={110} y={650}><Fm plain s={40} c={C.brassL}>two passes: subtract the mean first,</Fm></In>
    <In at="two" d={8} x={110} y={704}><Fm plain s={40} c={C.brassL}>and the squares stay small</Fm></In>
    <Illus x={110} y={980} t="drawers: illustration" />
  </>;
};

// ================================================================ S0304 A page from the shelf
const WR = V.welford.real as number[][];
const WI = V.welford.int as number[][];
const num = (x: number) => (Number.isInteger(x) ? String(x) : x.toFixed(1));
// the open volume, two pages
const BX = 800, BY = 250, BW = 1020, BHt = 680, HALF = BW / 2;
const ROW0 = 190, ROWH = 54;
/** The printed spread, drawn flat (it sits inside the paper effect). */
const Spread: React.FC<{warn: number}> = ({warn}) => {
  const ty = (k: number) => ROW0 + k * ROWH;
  const old = {fontFamily: SERIF, fill: '#2b2620'} as const;
  return (
    <svg width={BW} height={BHt} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={BW} height={BHt} fill={C.paper} />
      <rect x={HALF - 18} y={0} width={36} height={BHt} fill="#d6c193" opacity={0.6} />
      <line x1={HALF} x2={HALF} y1={0} y2={BHt} stroke="#8a7650" strokeWidth={2} />
      {/* left page: the method, with its warning in the outer margin */}
      <text x={165} y={74} {...old} fontSize={29} fontWeight={700} letterSpacing={1}>RUNNING VARIANCE</text>
      <text x={165} y={112} {...old} fontSize={27} fontStyle="italic">in one pass, small numbers</text>
      <line x1={165} x2={480} y1={130} y2={130} stroke="#2b2620" strokeWidth={1.5} />
      {['For each new x:', 'n ← n + 1', 'Δ ← x − mean', 'mean ← mean + Δ ÷ n', 'M2 ← M2 + Δ × (x − mean)'].map((l, i) =>
        <text key={i} x={i ? 185 : 165} y={180 + i * 52} {...old} fontSize={28} fontStyle={i ? undefined : 'italic'}>{l}</text>)}
      <text x={165} y={470} {...old} fontSize={28}>Then variance = M2 ÷ n.</text>
      <line x1={150} x2={150} y1={40} y2={BHt - 40} stroke="#2b2620" strokeWidth={1} opacity={0.5} />
      <rect x={8} y={160} width={136} height={372} fill={C.lamp} opacity={0.3 * warn} />
      {['Caution:', 'it divides', 'at every', 'step; in', 'whole', 'numbers,', 'small', 'changes to', 'the mean', 'round away.'].map((l, i) =>
        <text key={i} x={16} y={194 + i * 35} {...old} fontSize={26} fontStyle="italic" fontWeight={i ? 400 : 700}>{l}</text>)}
      {/* right page: the worked example in real numbers */}
      <text x={HALF + 40} y={74} {...old} fontSize={28} fontStyle="italic">Example: x = {XS.join(', ')}</text>
      {['x', 'mean', 'M2'].map((h, i) => <text key={h} x={HALF + 70 + i * 120} y={150} textAnchor="middle" {...old} fontSize={26} fontWeight={700} letterSpacing={1}>{h}</text>)}
      <line x1={HALF + 30} x2={HALF + 340} y1={162} y2={162} stroke="#2b2620" strokeWidth={1.5} />
      {WR.map(([m, m2], k) => <g key={k}>
        <text x={HALF + 70} y={ty(k) + 20} textAnchor="middle" {...old} fontSize={28}>{XS[k]}</text>
        <text x={HALF + 190} y={ty(k) + 20} textAnchor="middle" {...old} fontSize={28}>{num(m)}</text>
        <text x={HALF + 310} y={ty(k) + 20} textAnchor="middle" {...old} fontSize={28}>{num(m2)}</text>
      </g>)}
      <line x1={HALF + 30} x2={HALF + 340} y1={ty(N) - 10} y2={ty(N) - 10} stroke="#2b2620" strokeWidth={1.5} />
      <text x={HALF + 40} y={ty(N) + 40} {...old} fontSize={28}>variance = {num(WR[N - 1][1])} ÷ {N} = </text>
      <text x={HALF + 300} y={ty(N) + 40} {...old} fontSize={34} fontWeight={700}>{num(WR[N - 1][1] / N)}</text>
      <line x1={HALF + 368} x2={HALF + 368} y1={40} y2={BHt - 40} stroke="#2b2620" strokeWidth={1} opacity={0.5} />
    </svg>
  );
};
/** The volume: leather boards, opening from closed (0) to flat (1). Closed, it lies over the left page's place. */
const Volume: React.FC<{open: number; x: number; y: number; w: number; h: number; o?: number}> = ({open, x, y, w, h, o = 1}) => {
  const half = w / 2, k = Math.cos(Math.PI * (1 - open));
  return <g transform={`translate(${x},${y})`} opacity={o}>
    <Shadow x={-14} y={-10} w={half + 14 + Math.max(0, k) * (half + 14)} h={h + 20} r={10} />
    <rect x={-14} y={-10} width={half + 14} height={h + 20} rx={10} fill="url(#w-leather)" stroke="#1d0d08" strokeWidth={3} />
    {open > 0.02 ? <rect x={0} y={0} width={half} height={h} fill={C.paper} /> : null}
    <g transform={`translate(${half},0) scale(${k},1)`}>
      <rect x={0} y={-10} width={half + 14} height={h + 20} rx={10} fill="url(#w-leather)" stroke="#1d0d08" strokeWidth={3} />
      {k > 0 ? <rect x={0} y={0} width={half} height={h} fill={C.paper} /> : <rect x={20} y={24} width={half - 26} height={h - 48} rx={6} fill="none" stroke={rgba(C.brass, 0.7)} strokeWidth={3} />}
    </g>
    {k < 0 ? <g transform={`translate(${half + k * half / 2},${h / 2}) scale(${-k * w / BW},${w / BW})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={44} fill={C.brassL}>METHODS</text>
      <text x={0} y={50} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={30} fill={C.brassL}>and their failings</text>
    </g> : null}
  </g>;
};
export const S0304: React.FC = () => {
  const S = useS();
  const r = S.at('refs');
  const pull = 46 * ez(S, 'refs', 12);
  const fly = smooth(clamp01((S.f - r - 12) / 28));
  const open = smooth(clamp01((S.f - r - 42) / 20));
  const shelfO = 1 - clamp01((S.f - r - 12) / 18);
  // the shelf, and the volume's place on it
  const SHX = 920, SHY = 760, books = [
    {w: 58, h: 220, c: '#2d3a2a', title: 'TABLES'}, {w: 70, h: 236, c: '#3b2a1a', title: 'TABLES II'}, {w: 48, h: 196, c: '#55301d'},
    {w: 78, h: 250, c: '#4a1e16', title: 'METHODS'}, {w: 60, h: 220, c: '#1f2c36', title: 'TIDES'}, {w: 52, h: 200, c: '#4a1e16'},
    {w: 66, h: 226, c: '#3a3320', title: 'STORES'}, {w: 48, h: 196, c: '#2d3a2a'}, {w: 62, h: 214, c: '#3b2a1a'},
  ];
  const vbx = SHX + 20 + books.slice(0, 3).reduce((a, b) => a + b.w + 3, 0);
  const flying = S.f >= r + 12;
  // the closed volume: from its spine on the shelf to the left page's place, then open
  const cx = lerp(vbx, BX, fly), cy = lerp(SHY - 250 - pull, BY, fly), cw = lerp(78, BW, fly), ch = lerp(250, BHt, fly);
  const settled = open >= 1;
  // the paper effect: ramps in as the page is first seen, off again as the red pencil starts
  const amt = clamp01((S.f - r - 62) / 16) * (1 - clamp01((S.f - S.at('rounds')) / 15));
  const warn = S.on('warn') ? ez(S, 'warn', 12) : 0;
  // the red pencil: one row at a time in the outer margin, then the hard circle
  const ro = S.at('rounds');
  const rowT = (k: number) => ro + k * 14;
  const PX1 = BX + HALF + 400, PX2 = BX + HALF + 466;
  const ty = (k: number) => BY + ROW0 + k * ROWH + 20;
  const six = S.at('six');
  let tip: [number, number] | null = null;
  if (S.f >= ro - 10 && S.f < six + 44) {
    const k = Math.min(N - 1, Math.max(0, Math.floor((S.f - ro) / 14))), ph = clamp01(((S.f - ro) % 14) / 14);
    tip = S.f < ro ? [PX1, ty(0) - 60 * (1 - li(S, 'rounds', 10, -10))] : S.f < rowT(N) ? [lerp(PX1, PX2, ph), ty(k)] : [PX2 - 6, ty(N - 1) + 30];
    if (S.f >= rowT(N)) tip = [lerp(PX2 - 6, PX2, ez(S, 'six', 10)), lerp(ty(N - 1) + 30, BY + ROW0 + N * ROWH + 40, ez(S, 'six', 10))];
    if (S.f >= six + 30) tip = [PX2 + 40 * ez(S, 'six', 14, 30), BY + ROW0 + N * ROWH + 40 - 120 * ez(S, 'six', 14, 30)];
  }
  const circ = gen.ellipse(PX2 + 2, BY + ROW0 + N * ROWH + 28, 74, 64, {roughness: 1.6, strokeWidth: 5, stroke: '#b02a20', seed: 7});
  return <>
    <H>Somebody has already done this</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {shelfO > 0 ? <g opacity={shelfO}><Shelf x={SHX} y={SHY} w={720} books={books} pull={[0, 0, 0, pull]} hide={flying ? [3] : []} /></g> : null}
      {flying && !settled ? <Volume open={open} x={cx} y={cy} w={cw} h={ch} /> : null}
      {settled ? <Volume open={1} x={BX} y={BY} w={BW} h={BHt} /> : null}
    </svg>
    {settled ? <Fx x={BX} y={BY} w={BW} h={BHt} effects={amt > 0 ? [paper({amount: amt, colorFront: '#b9a172', colorBack: '#fff4dc', contrast: 0.35, roughness: 0.45, fiber: 0.4, crumples: 0.35, crumpleSize: 0.4, folds: 0.55, foldCount: 3, drops: 0.3, seed: 12, scale: 0.7})] : []}>
      <Spread warn={warn} />
    </Fx> : null}
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {/* the red pencil's integer run */}
      {settled ? <text x={(PX1 + PX2) / 2} y={BY + 150} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={28} fill="#b02a20" opacity={li(S, 'rounds', 10, -10)}>ints</text> : null}
      {WI.map(([m, m2], k) => <g key={k}>
        {S.f >= rowT(k) ? <text x={PX1} y={ty(k)} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={36} fill="#b02a20">{m}</text> : null}
        {S.f >= rowT(k) + 7 ? <text x={PX2} y={ty(k)} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={36} fill="#b02a20">{m2}</text> : null}
      </g>)}
      {S.on('stuck') ? <path d={`M ${PX1 - 26} ${ty(0) - 34} L ${PX1 - 34} ${ty(0) - 34} L ${PX1 - 34} ${ty(N - 1) + 10} L ${PX1 - 26} ${ty(N - 1) + 10}`} fill="none" stroke="#b02a20" strokeWidth={4} opacity={li(S, 'stuck', 8)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - li(S, 'stuck', 12)} /> : null}
      {S.on('six') ? <text x={PX2 + 2} y={BY + ROW0 + N * ROWH + 42} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={42} fill="#b02a20" opacity={li(S, 'six', 6)}>{WI[N - 1][1] / N}</text> : null}
      {S.on('six', 8) ? <R d={circ} t={li(S, 'six', 18, 8)} /> : null}
      {tip ? <g transform={`translate(${tip[0]},${tip[1]}) rotate(-38)`}>
        <path d="M 0 0 L 10 -26 L -10 -26 Z" fill="#e2c49a" />
        <path d="M 0 0 L 3.5 -9 L -3.5 -9 Z" fill="#b02a20" />
        <rect x={-10} y={-226} width={20} height={200} fill="#b8352b" stroke="#7a1f18" strokeWidth={1.5} />
        <rect x={-4} y={-226} width={5} height={200} fill="#fff" opacity={0.16} />
      </g> : null}
    </svg>
    <Code at="running" x={110} y={270} s={30} title="one pass, small numbers" tag="sketch" text={'mean += Δ / n\nM2 += Δ × (x − mean)'} />
    <Lbl at="refs" x={110} y={460} s={30}>look up: running (online) variance</Lbl>
    <In at="rounds" x={110} y={570}><Fm s={36} c={C.dim}>{`real numbers: mean ${num(WR[N - 1][0])}, variance ${num(WR[N - 1][1] / N)}`}</Fm></In>
    <In at="stuck" x={110} y={640}><Fm s={36} c="#e88a7e">{`integers: mean stuck at ${WI[N - 1][0]}`}</Fm></In>
    <In at="stuck" d={8} x={110} y={692}><Fm s={32} c="#e88a7e">(Δ / n rounds away)</Fm></In>
    <In at="six" x={110} y={770}><Fm s={34}>{`M2 ${WI.map(w => w[1]).join(', ')} → variance ${WI[N - 1][1] / N}`}</Fm></In>
    <Note at="found" x={110} y={870} s={30}>a known method comes with its failures found</Note>
    <Illus x={1520} y={968} t="volume: illustration" at="refs" />
  </>;
};
