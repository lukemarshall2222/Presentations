// Chapter 2: Problem 1, only append (P1-Q1 … P1-W3).
import React from 'react';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Illus} from '../fx';
import {QCard, QStrip, Answer, Banner, Wrong, Listing, Pane, PaneLine, SvgBox, ez, lin, clamp01, lerp, since} from '../motifs';
import {V, LST, queryText, paneText, val, listOf} from '../values';

const RING = {x: 1760, y: 190};
/** pane lines for a run: its query typed at a cue, then each reply line `step` frames apart */
export const runLines = (key: string, at: string | number, d = 0, step = 10, shortG = false): PaneLine[] => [
  {t: queryText(key, shortG), at, d},
  ...paneText(key).map((t, i) => ({t, at, d: d + 22 + i * step, kind: t === 'false.' || t === 'true.' || t === '…' ? 'end' as const : 'a' as const})),
];
/** one pane line per run: the query, then its replies printed further along the same line (as the outline lays them out) */
export const runLine = (key: string, at: string | number, d = 0, col = 40, step = 10, shortG = false): PaneLine => {
  let c = col;
  return {t: queryText(key, shortG), at, d, tail: paneText(key).map((t, i) => { const o = {t, at, d: d + 24 + i * step, col: c}; c += t.length + 2; return o; })};
};
const P1Q = LST.p1queries.split('\n');
const bare = (ln: string) => ln.split('%')[0].trim().replace(/^\?- /, '').replace(/\.$/, '');

// ================================================================ S0201 P1-Q1
export const S0201: React.FC = () => (
  <>
    <QCard k={1} s={46} ty={120} paras={[
      {at: 'code', pre: LST.append, s: 46, gap: 40},
      {at: 'only', runs: ['Using ', {t: 'only', b: true, u: 'only'}, ' the append relation, write queries to find:']},
      {at: 'items', runs: ['(a) the third element of a list,'], gap: 8},
      {at: 'items', d: 34, runs: ['(b) the last element of a list,'], gap: 8},
      {at: 'items', d: 68, runs: ['(c) all but the last element of a list.']},
    ]} />
    <Ring {...RING} />
  </>
);

// ================================================================ S0202 P1-W1: one split, read three ways (a bamboo cane)
const L5 = listOf(V.runs.a.q.match(/\[a,b[^\]]*\]/)![0]) as string[];     // [a,b,c,d,e]
const L2 = listOf(V.runs.a_short.q.match(/\[a,b\]/)![0]) as string[];     // [a,b]
const Cane: React.FC<{x: number; y: number; items: string[]; seg?: number; h?: number; off?: (i: number) => [number, number]; hl?: (i: number) => number; o?: number; grey?: boolean}> = ({x, y, items, seg = 104, h = 66, off = () => [0, 0], hl = () => 0, o = 1}) => (
  <g opacity={o}>
    {items.map((t, i) => {
      const [dx, dy] = off(i); const X = x + i * seg + dx, Y = y + dy; const l = hl(i);
      return (
        <g key={i}>
          <rect x={X + 3} y={Y} width={seg - 6} height={h} rx={14} fill="#c9b36a" stroke="#7d6b32" strokeWidth={3} />
          <rect x={X + 10} y={Y + 8} width={seg - 20} height={10} rx={5} fill={rgba('#ffffff', 0.22)} />
          <rect x={X} y={Y - 4} width={7} height={h + 8} rx={3} fill="#8a7838" />
          <rect x={X + seg - 7} y={Y - 4} width={7} height={h + 8} rx={3} fill="#8a7838" />
          {l > 0 ? <rect x={X - 4} y={Y - 10} width={seg + 8} height={h + 20} rx={18} fill="none" stroke={C.gold} strokeWidth={5} opacity={l} /> : null}
          <text x={X + seg / 2} y={Y + h / 2 + 13} fill="#2c2410" fontFamily={MONO} fontWeight={700} fontSize={38} textAnchor="middle">{t}</text>
        </g>
      );
    })}
  </g>
);
export const S0202: React.FC = () => {
  const S = useS();
  const CX = 1240, CY = 290, SEG = 104;
  const fr = ez(S, 'front', 16), bk = ez(S, 'back', 16), kp = ez(S, 'keep', 14), sh = ez(S, 'short', 16);
  const cut1 = fr * (1 - bk);                  // cut after the third joint
  const cut2 = bk;                             // cut before the last segment
  const off = (i: number): [number, number] => [(i < 3 ? -34 : 0) * cut1 + (i < 4 ? -34 : 0) * cut2 * 0, i === 4 ? 26 * cut2 : 0];
  const hl = (i: number) => (i === 2 ? cut1 : 0) + (i === 4 ? bk * (1 - kp) : 0) + (i < 4 ? kp : 0);
  const label = kp > 0 ? `B = ${val('c', 0, 'B')}` : bk > 0 ? `E = ${val('b', 0, 'E')}` : fr > 0 ? `E = ${val('a', 0, 'E')}` : '';
  const lo = kp > 0 ? lin(S, 'keep', 10) : bk > 0 ? lin(S, 'back', 10, 6) : lin(S, 'front', 10, 6);
  const ans = P1Q.map(bare);
  return (
    <>
      <QStrip k={1} shrink text="Using only append, find (a) the third element, (b) the last, (c) all but the last" />
      <Listing x={100} y={204} w={1090} s={24} code={LST.p1queries} type={[[4, 1, 3, 20]]} hl={[{at: 'front', a: 1, b: 1, until: 'back'}, {at: 'back', a: 2, b: 2, until: 'keep'}, {at: 'keep', a: 3, b: 3, until: 'short'}]} />
      <Pane x={100} y={392} w={1090} s={23} lines={[
        runLine('a', 'run', 0), runLine('b', 'run', 18), runLine('c', 'run', 36),
        runLine('a_short', 'short', 20), runLine('b_empty', 'fail', 0),
      ]} />
      <SvgBox>
        <text x={CX} y={CY - 40} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>L = [{L5.join(',')}], a cane of five segments</text>
        {/* the cut */}
        {fr > 0 ? <line x1={CX + (bk > 0 ? 4 : 3) * SEG - (bk > 0 ? 0 : 17 * cut1)} y1={CY - 22} x2={CX + (bk > 0 ? 4 : 3) * SEG - (bk > 0 ? 0 : 17 * cut1)} y2={CY + 88} stroke={C.red} strokeWidth={4} strokeDasharray="8 6" opacity={0.85} /> : null}
        <Cane x={CX} y={CY} items={L5} seg={SEG} off={off} hl={hl} />
        {lo > 0 ? <text x={CX} y={CY + 150} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={36} opacity={lo}>{label}</text> : null}
        {/* too short: the three-segment front held against [a,b] */}
        {sh > 0 ? <g opacity={sh}>
          <text x={CX} y={CY + 250} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>L = [{L2.join(',')}]</text>
          <Cane x={CX} y={CY + 280} items={L2} seg={SEG} />
          <rect x={CX - 4} y={CY + 262 - 30 * (1 - sh)} width={3 * SEG + 8} height={102} rx={18} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="12 9" />
          <text x={CX + 2.5 * SEG} y={CY + 330} fill={C.slate} fontFamily={MONO} fontWeight={700} fontSize={34} textAnchor="middle">E?</text>
          <text x={CX + 3 * SEG + 30} y={CY + 330} fill={C.red} fontFamily={MONO} fontWeight={700} fontSize={34}>false.</text>
          <text x={CX + 3 * SEG + 30} y={CY + 368} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={22}>no third segment</text>
        </g> : null}
      </SvgBox>
      <Illus x={1640} y={760} />
      <Answer x={100} y={808} at="fail" d={16} s={27} mono>{`(a) ${ans[0]}   (b) ${ans[1]}   (c) ${ans[2]}`}</Answer>
      <Banner at="take">Give append the shape of one part; it finds where to cut.</Banner>
    </>
  );
};

// ================================================================ S0203 P1-Q2
export const S0203: React.FC = () => (
  <>
    <QCard k={1} s={42} ty={130} paras={[
      {at: 8, runs: ['Still using only append, write queries to determine:'], gap: 30},
      {at: 'd', runs: ['(d) whether a list ', {t: 'L', mono: true, b: true}, ' is the concatenation of three copies of the same list,'], gap: 22},
      {at: 'e', runs: ['(e) whether a list ', {t: 'Y', mono: true, b: true}, ' is formed by inserting an element ', {t: 'A', mono: true, b: true}, ' somewhere in a list ', {t: 'X', mono: true, b: true}, '.']},
    ]} />
    <Ring {...RING} />
  </>
);

// ================================================================ S0204 P1-W2: three copies, and goal order (birdsong)
const SONG = listOf(V.runs.d1.q.match(/\[a,b,a,b,a,b\]/)![0]) as string[];
const XS = listOf(val('d1', 0, 'X')) as string[];     // [a,b]
const Note: React.FC<{x: number; y: number; t: string; c?: string; o?: number; hollow?: boolean; lab?: string; w?: number}> = ({x, y, t, c = C.blue, o = 1, hollow, lab, w = 74}) => (
  <g opacity={o}>
    <rect x={x - w / 2} y={y - 13} width={w} height={26} rx={13} fill={hollow ? 'none' : c} stroke={c} strokeWidth={hollow ? 3 : 0} />
    {!hollow ? <rect x={x - w / 2 + 8} y={y + 18} width={w - 16} height={8} rx={4} fill={rgba(c, 0.4)} /> : null}
    {lab !== undefined ? <text x={x} y={y + 9} fill={hollow ? c : '#0b110d'} fontFamily={MONO} fontWeight={700} fontSize={22} textAnchor="middle">{lab}</text> : null}
    {t ? <text x={x} y={y + 9} fill="#0b110d" fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="middle">{t}</text> : null}
  </g>
);
export const S0204: React.FC = () => {
  const S = useS();
  const SX = 1120, DX = 112, LOW = 410, HIGH = 330;
  const ny = (t: string) => (t === 'a' ? LOW : HIGH);
  const br = ez(S, 'split', 14);
  const lift = ez(S, 'twice', 14), m1 = ez(S, 'twice', 18, 14), m2 = ez(S, 'twice', 18, 40);
  const grey = ez(S, 'swap', 14);
  const copyX = SX + DX * 2 * (m1 + m2);
  const lit = (i: number) => (i < 2 ? lift : i < 4 ? m1 : m2) * (1 - grey);
  // the swapped order: X = [], [_1], [_1,_2], … each laid against the strip; past 'never' they outgrow it and keep growing
  const t0 = S.at('swap', 24), k = S.f < t0 ? -1 : Math.floor((S.f - t0) / 13);
  return (
    <>
      <QStrip k={1} shrink text="(d) Is a list L made of three copies of the same list?" />
      <Listing x={100} y={204} w={900} s={26} code={LST.dgood} type={[[4, 1, 1]]} />
      <Pane x={100} y={300} w={900} s={21} lines={[...runLines('d1', 'ans', 0), ...runLines('d2', 'ans', 44), ...runLines('d3', 'ans', 70), ...runLines('d_empty', 'ans', 100)]} />
      <SvgBox>
        <text x={SX - 50} y={226} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24} opacity={1 - 0.5 * grey}>L = [{SONG.join(',')}], sung as a phrase</text>
        <line x1={SX - 60} y1={LOW + 30} x2={SX + DX * 6 - 40} y2={LOW + 30} stroke={rgba(C.line, 0.9)} strokeWidth={2} />
        {SONG.map((t, i) => <Note key={i} x={SX + i * DX} y={ny(t)} t={t} c={lit(i) > 0.5 ? C.green : grey > 0 ? C.slate : C.blue} o={1 - 0.55 * grey} />)}
        {br > 0 ? <g opacity={br * (1 - grey)}>
          <path d={`M${SX - 44},${HIGH - 40} L${SX - 44},${HIGH - 54} L${SX + DX + 44},${HIGH - 54} L${SX + DX + 44},${HIGH - 40}`} stroke={C.gold} strokeWidth={4} fill="none" />
          <text x={SX + DX / 2} y={HIGH - 64} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={28} textAnchor="middle">X = [{XS.join(',')}]</text>
        </g> : null}
        {lift > 0 && grey < 1 ? <g opacity={0.55 * (1 - grey)} transform={`translate(${copyX - SX},${-40 * lift * (1 - Math.max(m1, m2) * 0.6)})`}>
          {XS.map((t, i) => <Note key={i} x={SX + i * DX} y={ny(t)} t={t} c={C.gold} />)}
        </g> : null}
        {m2 > 0.9 ? <text x={SX + DX * 2 + DX / 2} y={LOW + 76} fill={C.green} fontFamily={MONO} fontWeight={700} fontSize={26} textAnchor="middle" opacity={(1 - grey) * lin(S, 'twice', 10, 58)}>Y = X followed by X</text> : null}
        {/* the swapped order's growing phrases */}
        {k >= 0 ? <g>
          <text x={SX - 50} y={522} fill={C.red} fontFamily={FONT} fontWeight={700} fontSize={24}>goals swapped: X unknown, append(X, X, Y) sings on</text>
          {Array.from({length: Math.max(0, k)}, (_, i) => <Note key={i} x={SX + i * DX * 0.62} y={572} t="" lab={`_${i + 1}`} c={C.violet} hollow w={60} />)}
          <text x={SX - 50} y={626} fill={C.dim} fontFamily={MONO} fontWeight={600} fontSize={22}>X = [{k <= 4 ? Array.from({length: Math.max(0, k)}, (_, i) => `_${i + 1}`).join(',') : `_1,_2,…,_${k}`}]   ({k} {k === 1 ? 'note' : 'notes'})</text>
        </g> : null}
      </SvgBox>
      <Pane x={1060} y={660} w={760} s={21} title="run, goals swapped" lines={[
        {t: LST.dbad, at: 'swap', d: 4},
        {t: paneText('dbad')[0], at: 'swap', d: 30, kind: 'a'},
        {t: '', at: 'never', kind: 'cursor', mark: 'still searching'},
      ]} />
      <Wrong x={1600} y={738} at="never" d={50} s={24} reason="never ends" size={52} />
      <Illus x={1640} y={458} />
      <Answer x={100} y={812} at="box" s={28} mono>{`${LST.dgood.slice(3, -1)}:  split the known list first.`}</Answer>
    </>
  );
};

// ================================================================ S0205 P1-W3: inserting A (saplings in a bed)
const XB = listOf(V.runs.e.q.match(/\[a,b\]/)![0]) as string[];      // [a,b]
const Sapling: React.FC<{x: number; y: number; t: string; s?: number; c?: string; o?: number}> = ({x, y, t, s = 1, c = '#6fa84a', o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M0,0 C2,-30 -2,-60 0,-96" stroke="#5b3d27" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M0,-50 C-30,-60 -46,-84 -40,-100 C-20,-96 -4,-78 0,-50 Z" fill={c} />
    <path d="M0,-70 C30,-82 46,-104 40,-120 C20,-116 4,-98 0,-70 Z" fill={c} />
    <text x={0} y={46} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={34} textAnchor="middle">{t}</text>
  </g>
);
export const S0205: React.FC = () => {
  const S = useS();
  const BX = 1080, BY = 470, BW = 740;
  const gx = [BX + 110, BX + 370, BX + 630];                  // the three planting gaps
  const sx = [BX + 240, BX + 500];                            // the saplings a, b
  const pull = ez(S, 'split', 16), plant1 = ez(S, 'build', 16);
  const g2 = ez(S, 'zab', 18, 24), g3 = ez(S, 'zab', 18, 50), out = ez(S, 'false', 14);
  const gi = g3 > 0 ? lerp(1, 2, g3) : g2 > 0 ? lerp(0, 1, g2) : 0;
  const strX = lerp(gx[Math.floor(gi)], gx[Math.min(2, Math.floor(gi) + 1)], gi - Math.floor(gi));
  const sols = V.runs.e.sols;
  const cur = g3 > 0.5 ? 2 : g2 > 0.5 ? 1 : 0;
  const Yv = val('e', cur, 'Y');
  const zo = plant1 * (gi - Math.floor(gi) > 0.05 && gi - Math.floor(gi) < 0.95 ? 0.3 : 1);
  return (
    <>
      <QStrip k={1} shrink text="(e) Is Y the list X with one element A inserted somewhere?" />
      <Listing x={100} y={204} w={900} s={26} code={LST.equery} type={[[4, 1, 1]]} />
      <Pane x={100} y={300} w={900} s={22} lines={[
        {t: queryText('e'), at: 'split', d: 0},
        {t: paneText('e')[0], at: 'build', d: 10, kind: 'a'},
        {t: paneText('e')[1], at: 'zab', d: 40, kind: 'a'},
        {t: paneText('e')[2], at: 'zab', d: 66, kind: 'a'},
        {t: paneText('e')[3], at: 'false', d: 4, kind: 'end'},
      ]} />
      <SvgBox>
        <text x={BX} y={250} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>X = [{XB.join(',')}]: two saplings, three gaps</text>
        <rect x={BX} y={BY} width={BW} height={70} rx={20} fill={C.soil} stroke="#5a4330" strokeWidth={3} />
        {[0, 1, 2, 3, 4, 5, 6].map(i => <ellipse key={i} cx={BX + 60 + i * 104} cy={BY + 40} rx={20} ry={5} fill={rgba('#000', 0.25)} />)}
        {gx.map((x, i) => {
          const gone = i === 2 ? out : 0;
          return <g key={i} opacity={1 - gone} transform={`translate(0,${-60 * gone})`}>
            <rect x={x - 5} y={BY - 54} width={10} height={70} rx={3} fill="#c9a36b" stroke="#6b4a2c" strokeWidth={2} />
            <text x={x} y={BY + 112} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={20} textAnchor="middle">{['before', 'between', 'after'][i]}</text>
          </g>;
        })}
        {sx.map((x, i) => <Sapling key={i} x={x} y={BY + 8} t={XB[i]} />)}
        {pull > 0 && out < 1 ? <line x1={strX} y1={BY - 150} x2={strX} y2={BY + 80} stroke={C.gold} strokeWidth={3} strokeDasharray="4 6" opacity={pull * (1 - out)} /> : null}
        {plant1 > 0 ? <Sapling x={strX} y={BY + 8} t="z" s={0.62} c={C.gold} o={zo} /> : null}
        {plant1 > 0 ? <text x={BX} y={BY + 190} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={34} opacity={plant1}>Y = {Yv}</text> : null}
        {plant1 > 0 ? <text x={BX + BW} y={BY + 190} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24} textAnchor="end">planting {cur + 1} of {sols.length}</text> : null}
      </SvgBox>
      <Illus x={1640} y={204} />
      <Answer x={100} y={812} at="box" s={27} mono>{`${LST.equery.slice(3, -1)}:  one answer for each of the n + 1 gaps.`}</Answer>
      <Banner at="take">Put the goal that works on what you know first; let it hand the next goal something finite.</Banner>
    </>
  );
};
