// Close: four lines with a picture from earlier beside each; control eight again on the course.
import React from 'react';
import {C, H, Svg, useS, rgba, MONO, FONT} from '../kit';
import {LeanCard, leanGeom, Info} from '../lean';
import {InstanceTable, IRow} from '../instances';
import {Course, MAP} from '../course';
import {Tx, Cell, Hedgehog, Deer, TPOS, TNAT, WARM, lerp, mix, dk} from '../world';
import {Block, Spring} from './d';
import {COURSE38} from './a';
import {HADD_EVAL1, HADD_OUT} from '../code';

// ------------------------------------------------------------------ S0601 Steering the search
const LINES = [
  {at: 'inputs', parts: [{t: 'inputs choose', c: C.teal}, {t: ', ', c: C.text}, {t: 'outputs follow', c: WARM, at: 'outp'}]},
  {at: 'starts', parts: [{t: 'defaults fill gaps', c: C.text}]},
  {at: 'every', parts: [{t: 'every operator is a class', c: C.text}]},
  {at: 'dec', parts: [{t: 'if', c: C.violet, m: true}, {t: ' needs ', c: C.text}, {t: 'Decidable', c: C.teal, m: true}]},
];
const RY = [290, 474, 664, 854]; // row centres
const PX = 1120; // pictures start
/** A small output wheel: inputs on the inner rings, the output at the rim, one path lit. */
const MiniWheel: React.FC<{cx: number; cy: number; p: number}> = ({cx, cy, p}) => {
  const ang = [-70, -20, 30, 80, 130].map(a => a * Math.PI / 180);
  const R = [0, 32, 60, 84];
  const pt = (a: number, r: number) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  return <g>
    <circle cx={cx} cy={cy} r={R[1]} fill="none" stroke={C.teal} strokeWidth={2} strokeDasharray="5 6" opacity={0.6} />
    <circle cx={cx} cy={cy} r={R[2]} fill="none" stroke={C.teal} strokeWidth={2} strokeDasharray="5 6" opacity={0.6} />
    <circle cx={cx} cy={cy} r={R[3]} fill="none" stroke={WARM} strokeWidth={2} strokeDasharray="5 6" opacity={0.6} />
    {ang.map((a, i) => {
      const [x1, y1] = pt(a, R[1]), [x2, y2] = pt(a, R[2]), [x3, y3] = pt(a, R[3]);
      const lit = i === 1;
      const c = lit ? mix(C.slate, C.gold, p) : '#4a505e';
      return <g key={i}>
        <path d={`M${cx},${cy} L${x1},${y1} L${x2},${y2} L${x3},${y3}`} fill="none" stroke={c} strokeWidth={lit ? 5 : 3} strokeLinejoin="round" />
        {[[x1, y1], [x2, y2]].map(([x, y], j) => <circle key={j} cx={x} cy={y} r={7} fill={lit ? mix('#4a505e', C.teal, p) : '#3a404d'} />)}
        <circle cx={x3} cy={y3} r={lit ? 12 : 7} fill={lit ? mix('#4a505e', WARM, p) : '#3a404d'} />
      </g>;
    })}
    <circle cx={cx} cy={cy} r={14} fill={C.violet} stroke={dk(C.violet, 0.4)} strokeWidth={2} />
  </g>;
};
export const S0601: React.FC = () => {
  const S = useS();
  const pic = (i: number) => S.sp(LINES[i].at, 6, {damping: 16});
  return (<>
    <H at="so">Steering the search</H>
    {LINES.map((l, i) => {
      const p = S.sp(l.at, 0, {damping: 18});
      return <div key={i} style={{position: 'absolute', left: 120, top: RY[i] - 30, opacity: Math.min(1, p * 1.4), transform: `translateX(${(1 - p) * -30}px)`, fontFamily: FONT, fontSize: 46, fontWeight: 800, whiteSpace: 'pre', display: 'flex', alignItems: 'baseline'}}>
        <span style={{display: 'inline-block', width: 22, height: 22, borderRadius: 11, background: C.gold, marginRight: 30, transform: 'translateY(-4px)'}} />
        {l.parts.map((q: any, j) => <span key={j} style={{color: q.c, fontFamily: q.m ? MONO : FONT, fontWeight: q.m ? 700 : 800, opacity: q.at ? S.ease(q.at, 12) : 1}}>{q.t}</span>)}
      </div>;
    })}
    <Svg>
      {/* 1: the output wheel's lit path */}
      {S.on(LINES[0].at, 6) ? <g opacity={Math.min(1, pic(0) * 1.4)}><MiniWheel cx={PX + 160} cy={RY[0]} p={S.ease('outp', 16)} /></g> : null}
      {/* 2: the tightened springs: the default has filled every block */}
      {S.on(LINES[1].at, 6) ? (() => {
        const k = 0.08 * S.ease('def', 20);
        const xs = [PX + 70, PX + 330, PX + 590];
        return <g opacity={Math.min(1, pic(1) * 1.4)}>
          <Spring xa={xs[0] + 62} xb={xs[1] - 62} y={RY[1]} k={k} />
          <Spring xa={xs[1] + 62} xb={xs[2] - 62} y={RY[1]} k={k} />
          {xs.map((x, i) => <Block key={i} cx={x} cy={RY[1]} w={124} h={84} s={30} fill={S.ease('def', 16, i * 4)} pin={i === 0} />)}
        </g>;
      })() : null}
      {/* 3: the Pos marker, held off the hedgehog */}
      {S.on(LINES[2].at, 6) ? (() => {
        const x0 = PX + 20, cw = 220, gap = 40, y0 = RY[2] - 64;
        const wall = x0 + cw + gap / 2;
        return <g opacity={Math.min(1, pic(2) * 1.4)}>
          <Cell x={x0} y={y0} w={cw} h={128} c={C.gold} dim={1}><Hedgehog cx={x0 + cw / 2} cy={y0 + 64} s={0.8} /></Cell>
          <Cell x={x0 + cw + gap} y={y0} w={cw} h={128} c={C.gold} lit={1}><Deer cx={x0 + cw + gap + cw / 2} cy={y0 + 64} s={0.75} /></Cell>
          <line x1={wall} y1={y0 - 30} x2={wall} y2={y0 + 140} stroke={C.red} strokeWidth={4} strokeDasharray="9 7" />
          <g transform={`translate(${wall + 34},${y0 - 12})`}>
            <path d="M0,40 L-19,6 A26,26 0 1 1 19,6 Z" fill={TPOS} stroke={dk(TPOS, 0.4)} strokeWidth={3} />
            <Tx x={0} y={-2} s={26} m c="#f2fffd">1</Tx>
          </g>
          <Tx x={x0 + 2 * cw + gap + 24} y={RY[2] + 10} s={24} a="start" c={C.dim}>[ ] is GetElem</Tx>
        </g>;
      })() : null}
      {/* 4: the vivid proposition cards, and the dull one */}
      {S.on(LINES[3].at, 6) ? (() => {
        const cards = [{t: '2 < 4', w: 110, c: C.teal}, {t: '"a" = "b"', w: 160, c: C.teal}, {t: '3 = 3 ∧ 1 < 2', w: 220, c: C.teal}, {t: 'f = g', w: 110, c: '#626262'}];
        let x = PX;
        return <g opacity={Math.min(1, pic(3) * 1.4)}>
          {cards.map((cd, i) => { const cx = x; x += cd.w + 16; return <g key={i}>
            <rect x={cx + 4} y={RY[3] - 28 + 8} width={cd.w} height={58} rx={12} fill="#000" opacity={0.35} />
            <rect x={cx} y={RY[3] - 28} width={cd.w} height={58} rx={12} fill={cd.c} stroke={dk(cd.c, 0.4)} strokeWidth={2.5} />
            <rect x={cx + 8} y={RY[3] - 23} width={cd.w - 16} height={5} rx={2.5} fill="#fff" opacity={0.25} />
            <Tx x={cx + cd.w / 2} y={RY[3] + 8} s={22} m c="#f4fbfa">{cd.t}</Tx>
          </g>; })}
        </g>;
      })() : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0602 Control eight
export const S0602: React.FC = () => {
  const S = useS();
  const sheet = S.sp('three', 0, {damping: 18});
  const run = S.lin('three', 70, 4);
  const CTR = COURSE38.map(c => ({x: 110 + (c.x - 150) * 1.5, y: 110 + (c.y - 150) * 1.3}));
  const CD = {x: 1120, y: 250, s: 34};
  const g = leanGeom(CD.x, CD.y, CD.s);
  const cw = Math.round(HADD_EVAL1.length * CD.s * 0.6 + CD.s * 1.6 + 8);
  const rows: IRow[] = [
    {id: 'a', cls: 'Add', args: ['Nat']},
    {id: 'pn', cls: 'HAdd', args: ['Pos', 'Nat', 'Pos']},
    {id: 'd', cls: 'OfNat', args: ['Pos', '(n + 1)']},
    {id: 'e', cls: 'HAdd', args: ['α', 'α', 'α'], arrow: '←', impl: 'Add α', implC: C.teal},
  ];
  const under = (c0: number, n: number, col: string, at: string) => {
    const p = S.ease(at, 12);
    return p > 0 ? <rect x={g.col(c0)} y={g.under(1) + 2} width={n * g.cw * p} height={6} rx={3} fill={col} /> : null;
  };
  return (<>
    <Svg style={{opacity: Math.min(1, sheet * 1.4), transform: `translateY(${(1 - sheet) * 40}px)`}}>
      <Course x={70} y={200} w={980} h={790} ctrls={CTR} start={false} first={3} r={34} draw={1} run={run} seed="fbs" lit={[5]} litP={S.ease('pos', 14)} />
    </Svg>
    <LeanCard x={CD.x} y={CD.y} s={CD.s} w={cw} lines={[HADD_EVAL1]} at="three" d={6} />
    <Svg>
      {under(11, 3, TPOS, 'inputs')}
      {under(23, 3, TNAT, 'inputs')}
    </Svg>
    <Info x={CD.x} y={CD.y + 110} w={240} s={34} lines={[HADD_OUT.split('\n')[0]]} at="eight" />
    {S.on('pos') ? <div style={{position: 'absolute', left: CD.x + 260, top: CD.y + 150, opacity: S.ease('pos', 12), fontFamily: MONO, fontSize: 34, fontWeight: 700, color: TPOS,
      background: rgba(TPOS, 0.14), border: `2.5px solid ${TPOS}`, borderRadius: 14, padding: '4px 18px'}}>: Pos</div> : null}
    <InstanceTable x={CD.x} y={560} w={700} s={26} rows={rows} at="three" tag={null}
      lookups={[{at: 'table', to: 'pn', per: 4, hold: 400, cols: [1, 2]}, {at: 'pos', to: 'pn', per: 2, hold: 400, cols: [3]}]} />
  </>);
};
