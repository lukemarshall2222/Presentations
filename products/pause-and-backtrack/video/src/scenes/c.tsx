// Chapter 3: Problem 2, shuffle and pair (P2-Q1 … P2-W3).
import React from 'react';
import {saturation} from '@remotion/effects/saturation';
import {rings} from '@remotion/effects/rings';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {QCard, Paras, QStrip, Answer, Banner, Listing, Pane, SvgBox, ez, lin, clamp01, lerp} from '../motifs';
import {V, N, LST, queryText, paneText, val, listOf, answers} from '../values';
import {runLines, runLine} from './b';

const RING = {x: 1760, y: 190};
const interaction = (keys: string[]) => keys.flatMap(k => [queryText(k), ...paneText(k)]).join('\n');

// ================================================================ S0301 P2-Q1
export const S0301: React.FC = () => {
  const block = interaction(['perm_t', 'perm_f', 'perm']);
  const n = block.split('\n').length;
  return (
    <>
      <QCard k={2} s={34} tw={760} paras={[
        {at: 'def', runs: ['Define ', {t: 'permute(L1, L2)', mono: true, b: true}, ', which holds when ', {t: 'L1', mono: true}, ' and ', {t: 'L2', mono: true}, ' are lists and ', {t: 'L2', mono: true}, ' is a permutation of ', {t: 'L1', mono: true}, '.'], gap: 20},
        {at: 'given', runs: ['You may assume ', {t: 'L1', mono: true}, ' is fully given; ', {t: 'L2', mono: true}, ' may or may not be.'], gap: 20},
        {at: 'scratch', runs: ["Don't use a built-in permutation predicate. It should behave like this:"], gap: 20},
        {at: 'scratch', d: 50, runs: ['(The answers may come in any order, but all six must come.)'], c: C.dim, s: 28},
      ]}>
        <Paras x={900} y={96} s={34} paras={[{at: 'given', d: 36, pre: block, brace: {at: 'six', a: n - 6, b: n - 1, label: `all ${N.perms}`}}]} />
      </QCard>
      <Ring {...RING} />
    </>
  );
};

// ================================================================ S0302 P2-W1: take one out, permute the rest (a fern frond)
const PERMS = V.runs.perm.sols.map((_, i) => listOf(val('perm', i, 'L')) as number[]);
const SX = 1240, TOPY = 250, DY = 96, X1 = 1350, X2 = 1450, XT = 1545;
const ty = (i: number) => TOPY + i * DY;
const Leaflet: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; w?: number; c?: string; lab?: string; s?: number}> = ({x1, y1, x2, y2, p, w = 6, c = '#6fa84a', lab, s = 28}) => {
  if (p <= 0) return null;
  const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 14;
  const len = Math.hypot(x2 - x1, y2 - y1) * 1.15;
  const coil = (1 - p) * 16;
  return (
    <g>
      <path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} />
      {[0.35, 0.6, 0.85].map((t, i) => p > t ? <ellipse key={i} cx={lerp(x1, x2, t)} cy={lerp(y1, y2, t) - 12} rx={10} ry={5} fill={c} transform={`rotate(-30 ${lerp(x1, x2, t)} ${lerp(y1, y2, t) - 12})`} /> : null)}
      {coil > 1 ? <circle cx={lerp(x1, x2, p)} cy={lerp(y1, y2, p)} r={coil} fill="none" stroke={c} strokeWidth={4} /> : null}
      {lab && p > 0.8 ? <text x={x2} y={y2 - 14} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={s} textAnchor="middle">{lab}</text> : null}
    </g>
  );
};
export const S0302: React.FC = () => {
  const S = useS();
  const st = ez(S, 'starts', 22), c1 = ez(S, 'cont', 20), c2 = ez(S, 'cont', 20, 22);
  const col = ez(S, 'order', 14);
  const sat = (i: number) => ez(S, 'order', 14, 22 + i * 16);
  const wr = ez(S, 'wrong', 24);
  const grp = [0, 1, 2].map(g => (ty(2 * g) + ty(2 * g + 1)) / 2);
  const cardLines = answers('perm').map(a => a + ' ;');
  const [first, second] = listOf(V.runs.perm_f.q.match(/\[2,1\]/)![0]) as number[];
  return (
    <>
      <QStrip k={2} shrink text="Define permute(L1, L2), without a built-in permutation" />
      <Listing x={100} y={204} w={1030} s={22} code={LST.permute} type={[['take', 4, 5, 18], ['empty', 1, 2, 22]]} hl={[{at: 'three', a: 4, b: 5, until: 'empty'}, {at: 'starts', a: 2, b: 2, until: 'order'}]} />
      <Pane x={100} y={396} w={1030} s={22} title="takeout on [1,2,3]" lines={runLines('takeout', 'three', 0, 12)} />
      <SvgBox>
        {/* main stem */}
        <path d={`M${SX},820 C${SX - 14},640 ${SX + 10},420 ${SX},${TOPY - 30}`} stroke="#5f9440" strokeWidth={10} fill="none" strokeLinecap="round" opacity={lin(S, 0, 12, 6)} />
        {[0, 1, 2].map(g => <Leaflet key={g} x1={SX} y1={grp[g] + 10} x2={X1} y2={grp[g]} p={st > 0 ? ez(S, 'starts', 18, g * 8) : 0} w={7} lab={String(PERMS[2 * g][0])} />)}
        {PERMS.map((pm, i) => <Leaflet key={'b' + i} x1={X1} y1={grp[i >> 1]} x2={X2} y2={ty(i)} p={c1} w={5} c="#7fb556" lab={String(pm[1])} s={24} />)}
        {PERMS.map((pm, i) => <Leaflet key={'c' + i} x1={X2} y1={ty(i)} x2={XT - 10} y2={ty(i)} p={c2} w={4} c="#8fc463" />)}
        {/* the stunted frond for [2,1] */}
        {wr > 0 ? <g opacity={clamp01(wr * 2)}>
          <text x={100} y={662} fill={C.dim} fontFamily={MONO} fontWeight={600} fontSize={22}>{queryText('perm_f').slice(3)}</text>
          <path d="M140,790 C150,760 160,730 170,700" stroke="#7b8a5a" strokeWidth={8} fill="none" strokeLinecap="round" />
          <Leaflet x1={170} y1={712} x2={320} y2={706} p={ez(S, 'wrong', 16, 6)} w={6} c="#8a9a62" lab={String(first)} />
          <Leaflet x1={320} y1={706} x2={460} y2={706} p={ez(S, 'wrong', 16, 20)} w={5} c="#8a9a62" lab={String(second)} />
          <path d="M460,706 C480,704 490,716 482,726 C474,734 462,726 468,718" stroke="#8a9a62" strokeWidth={4} fill="none" opacity={ez(S, 'wrong', 10, 34)} />
          {S.on('wrong', 34) ? <text x={500} y={724} fill={C.slate} fontFamily={MONO} fontWeight={700} fontSize={26}>3 stays curled: no tip</text> : null}
          {S.on('aside') ? <text x={500} y={760} fill={C.red} fontFamily={MONO} fontWeight={700} fontSize={28}>{paneText('perm_f')[0]}</text> : null}
        </g> : null}
        {col > 0 ? cardLines.map((t, i) => <text key={i} x={1700} y={ty(i) + 8} fill={C.amber} fontFamily={MONO} fontWeight={600} fontSize={22} opacity={col}>{t}</text>) : null}
        {col > 0 ? <text x={1700} y={TOPY - 50} fill={C.amber} fontFamily={FONT} fontWeight={700} fontSize={20} opacity={col}>the card's order</text> : null}
      </SvgBox>
      {/* the six tips: pale until matched against the card, then saturation brings each to full green */}
      {c2 > 0.95 ? PERMS.map((pm, i) => (
        <Fx key={i} x={XT - 14} y={ty(i) - 26} w={150} h={52} effects={[saturation({amount: sat(i)})]}>
          <svg width={150} height={52}>
            <ellipse cx={14} cy={26} rx={13} ry={9} fill="#4fd06a" />
            <text x={34} y={35} fill="#b8ff9a" fontFamily={MONO} fontWeight={700} fontSize={24}>[{pm.join(',')}]</text>
          </svg>
        </Fx>
      )) : null}
      <Illus x={1640} y={790} />
      {S.on('aside') ? <div style={{position: 'absolute', left: 100, top: 790, fontFamily: FONT, fontSize: 23, fontWeight: 500, color: C.dim, opacity: lin(S, 'aside', 12)}}>
        Aside: <span style={{fontFamily: MONO}}>{queryText('perm11').slice(3)}</span> gives <span style={{fontFamily: MONO}}>L = {val('perm11', 0, 'L')}</span> twice, one answer for each 1 taken first.
      </div> : null}
      <Answer x={100} y={846} at="box" s={23} mono>{`${LST.permute.split('\n')[0]}   ${LST.permute.split('\n')[1]}`}</Answer>
    </>
  );
};

// ================================================================ S0303 P2-Q2
export const S0303: React.FC = () => (
  <>
    <QCard k={2} s={48} ty={150} paras={[
      {at: 'def', runs: ['Define a unary relation ', {t: 'evenLength(L)', mono: true, b: true}, ' that holds exactly when ', {t: 'L', mono: true}, ' is a list with an even number of elements.']},
    ]} />
    <Ring {...RING} />
  </>
);

// ================================================================ S0304 P2-W2: two at a time (a pea pod)
const P4 = listOf(V.runs.even4.q.match(/\[a,b,c,d\]/)![0]) as string[];
const P3 = listOf(V.runs.even3.q.match(/\[a,b,c\]/)![0]) as string[];
const Pod: React.FC<{x: number; y: number; peas: string[]; out: (i: number) => number; open: number; lone?: number}> = ({x, y, peas, out, open, lone = 0}) => {
  const W = 120 * 4 + 60;
  return (
    <g>
      <path d={`M${x},${y} C${x + 40},${y - 70 - 20 * open} ${x + W - 40},${y - 70 - 20 * open} ${x + W},${y} C${x + W - 40},${y + 70} ${x + 40},${y + 70} ${x},${y} Z`} fill="#4f8a36" stroke="#2f5a20" strokeWidth={4} />
      <path d={`M${x + 20},${y - 6} C${x + 60},${y - 56 - 26 * open} ${x + W - 60},${y - 56 - 26 * open} ${x + W - 20},${y - 6}`} fill="none" stroke="#9fd06f" strokeWidth={4} strokeDasharray={open > 0 ? '14 8' : undefined} />
      {peas.map((t, i) => {
        const o = out(i); const px = x + 70 + i * 120, py = y - 4 - 130 * o;
        return o >= 1 ? null : (
          <g key={i} opacity={1 - o}>
            <circle cx={px} cy={py} r={38} fill={lone > 0 && i === peas.length - 1 ? '#c9e08a' : '#9ad15f'} stroke={lone > 0 && i === peas.length - 1 ? C.red : '#3f6b25'} strokeWidth={lone > 0 && i === peas.length - 1 ? 5 * lone : 3} />
            <text x={px} y={py + 11} fill="#1a2a10" fontFamily={MONO} fontWeight={700} fontSize={32} textAnchor="middle">{t}</text>
          </g>
        );
      })}
    </g>
  );
};
const Thumbs: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => p <= 0 || p >= 1 ? null : (
  <g opacity={Math.sin(Math.PI * p)}>
    <rect x={x - 70 - 20 * p} y={y - 120} width={56} height={90} rx={28} fill="#e0b48c" stroke="#8a5a3a" strokeWidth={3} transform={`rotate(-20 ${x - 40} ${y - 70})`} />
    <rect x={x + 14 + 20 * p} y={y - 120} width={56} height={90} rx={28} fill="#e0b48c" stroke="#8a5a3a" strokeWidth={3} transform={`rotate(20 ${x + 40} ${y - 70})`} />
  </g>
);
export const S0304: React.FC = () => {
  const S = useS();
  const a1 = ez(S, 'two', 22), a2 = ez(S, 'drop', 22), done = ez(S, 'drop', 12, 30);
  const b0 = ez(S, 'abc', 14), b1 = ez(S, 'abc', 22, 18), lone = ez(S, 'one', 12);
  const PX = 1100, PY1 = 400, PY2 = 700;
  return (
    <>
      <QStrip k={2} shrink text="Define evenLength(L): L has an even number of elements" />
      <Listing x={100} y={204} w={900} s={28} code={LST.even} type={[[4, 1, 2, 20]]} hl={[{at: 'empty', a: 1, b: 1, until: 'two'}, {at: 'two', a: 2, b: 2, until: 'box'}]} />
      <Pane x={100} y={360} w={900} s={25} lines={[runLine('even0', 'empty', 10, 30), runLine('even4', 'drop', 20, 30), runLine('even3', 'one', 10, 30)]} />
      <SvgBox>
        <text x={PX} y={PY1 - 120} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>[{P4.join(',')}]: a pod of four</text>
        <Pod x={PX} y={PY1} peas={P4} open={a1} out={i => (i < 2 ? a1 : a2)} />
        <Thumbs x={PX + 130} y={PY1} p={a1} />
        <Thumbs x={PX + 370} y={PY1} p={a2} />
        {done > 0 ? <text x={PX + 580} y={PY1 + 12} fill={C.green} fontFamily={MONO} fontWeight={700} fontSize={36} opacity={done}>✓ true.</text> : null}
        {b0 > 0 ? <g opacity={b0}>
          <text x={PX} y={PY2 - 120} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>[{P3.join(',')}]: a pod of three</text>
          <Pod x={PX} y={PY2} peas={P3} open={b1} out={i => (i < 2 ? b1 : 0)} lone={lone} />
          <Thumbs x={PX + 130} y={PY2} p={b1} />
          {lone > 0 ? <text x={PX + 580} y={PY2 + 12} fill={C.red} fontFamily={MONO} fontWeight={700} fontSize={36} opacity={lone}>false.</text> : null}
          {lone > 0 ? <text x={PX} y={PY2 + 110} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={24} opacity={lone}>one pea left: neither clause takes a single pea</text> : null}
        </g> : null}
      </SvgBox>
      <Illus x={1640} y={890} />
      <Answer x={100} y={560} at="box" s={26} mono>{LST.even.split('\n').join('   ')}</Answer>
    </>
  );
};

// ================================================================ S0305 P2-Q3
export const S0305: React.FC = () => (
  <>
    <QCard k={2} s={48} ty={150} paras={[
      {at: 'q', runs: ['What happens if you call ', {t: 'evenLength', mono: true, b: true}, ' with a variable, as in ', {t: '?- evenLength(L).', mono: true, b: true}, '?']},
    ]} />
    <Ring {...RING} />
  </>
);

// ================================================================ S0306 P2-W3: it generates, forever (growth rings)
export const S0306: React.FC = () => {
  const S = useS();
  const lines = paneText('evenL');                      // L = [] ; … L = [_1,…,_6] ; …
  const ats: [string, number][] = [['first', 0], ['two', 0], ['four', 0], ['four', 26], ['always', 6]];
  const FX = {x: 960, y: 196, w: 900, h: 728};
  const cx = 470, cy = 380, P = 76;                     // centre in the effect box; ring period
  // rings so far: one per answer after the first (L = [] is the pith); past 'always' they keep forming
  const nAns = ats.slice(0, 4).filter(([k, d]) => S.on(k, d)).length;
  const grow = S.on('always') ? (S.f - S.at('always')) / 22 : 0;
  const RMAX = Math.min(cx, cy, FX.w - cx, FX.h - cy) - 4;
  const R = nAns === 0 ? 0 : Math.min(RMAX, 18 + P * Math.max(0, nAns - 1) + P * grow + (nAns > 1 ? 10 : 0));
  const labels = V.runs.evenL.sols.map(s => s.replace('L=', ''));
  return (
    <>
      <QStrip k={2} shrink text="What happens with a variable, as in ?- evenLength(L). ?" />
      <Pane x={100} y={204} w={800} s={27} lines={[
        {t: queryText('evenL'), at: 2},
        ...lines.map((t, i) => ({t, at: ats[i][0], d: ats[i][1], kind: t === '…' ? 'end' as const : 'a' as const})),
      ]} />
      {R > 0 ? <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={nAns > 1 ? [rings({colors: ['#6b4a2c', 'rgba(0,0,0,0)'], center: [cx / FX.w, cy / FX.h], thickness: 7, gap: P - 7, offset: 18 - P + 10 + 3, maskToSourceAlpha: true})] : []}>
        <svg width={FX.w} height={FX.h}>
          <circle cx={cx} cy={cy} r={R} fill="#c09466" />
        </svg>
      </Fx> : null}
      <SvgBox>
        {R > 0 ? <circle cx={FX.x + cx} cy={FX.y + cy} r={9} fill="#3e2a18" /> : null}
        {R > 0 ? <circle cx={FX.x + cx} cy={FX.y + cy} r={R} fill="none" stroke="#5b3d27" strokeWidth={5} /> : null}
        {labels.map((t, i) => {
          if (i >= nAns) return null;
          const r = i === 0 ? 0 : 18 + P * i + 0;
          return <g key={i} opacity={lin(S, ats[i][0], 10, ats[i][1] + 4)}>
            <rect x={FX.x + cx - 8 * t.length - 10} y={FX.y + cy - r - 52} width={16 * t.length + 20} height={36} rx={10} fill={rgba(C.bg, 0.85)} />
            <text x={FX.x + cx} y={FX.y + cy - r - 26} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="middle">{t}</text>
          </g>;
        })}
      </SvgBox>
      <Illus x={1700} y={200} />
      {S.on('aT') ? <div style={{position: 'absolute', left: 100, top: 520, width: 800, fontFamily: FONT, fontSize: 25, fontWeight: 500, color: C.dim, opacity: lin(S, 'aT', 12), lineHeight: 1.4}}>
        Given part of a list, it fills in the rest:<br />
        <span style={{fontFamily: MONO, fontSize: 24}}>{queryText('evenaT')}  {paneText('evenaT').join(' ')}</span>
      </div> : null}
      <Answer x={100} y={660} w={800} at="box" s={28}>It lists every even-length list of fresh variables, one per <span style={{fontFamily: MONO}}>;</span>, forever; it never says <span style={{fontFamily: MONO}}>false.</span></Answer>
      <Banner at="take" s={29}>A relation can run backwards: given a variable, a test becomes a generator, and a generator can be endless.</Banner>
    </>
  );
};
