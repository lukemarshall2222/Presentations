// "Counting" and "Close".
import React from 'react';
import {whiteBalance} from '@remotion/effects/white-balance';
import {C, H, Svg, Ring, useS, rgba} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {Slot, Block, Line, Plate, slotDot, port, P2} from '../memory';
import {LD, ListBase, aDot, bDot, into5} from '../listdiagram';
import {COUNTS_MAIN, COUNTS_OUT, FIRE_DEF, FIRE_MAIN, FIRE_OUT, QUIZ_LINES, QUIZ_OUT, MUTATE_LINE, E0596_HEAD, E0277_HEAD} from '../code';
import {HutShell, Window, Lamp, Stove, Register, Table, Walker, HutOutside, SnowGround, Fittings, STOVE_PLATE, LAMPS, FLOOR, Tx, lerp, smooth, cl, keys, mix, mono,
  PAPER, INK, PARKA, LOG, LOG_L, LOG_D, SNOW, SNOW_D} from '../world';

// ------------------------------------------------------------------ S0601 Up and down
// The graph is turned on its side: the program runs down the page, the count runs across.
// Every step sits level with the line of code that makes it.
export const S0601: React.FC = () => {
  const S = useS();
  const f = S.f;
  const X = 70, Y = 214, s = 22, g = rustGeom(X, Y, s);
  const GX = 1030, U = 75;                       // count 0 at GX, one count is U px
  const cx = (n: number) => GX + n * U;
  const ly = (l: number) => g.lineY(l);
  const one = S.at('one'), two = S.at('two'), three = S.at('three'), ends = S.at('ends'), back = S.at('back');
  // the staircase as a polyline; each vertex is reached at a frame
  const V: {p: P2; at: number}[] = [
    {p: [cx(0), ly(0)], at: S.at('ask', 30)},
    {p: [cx(0), ly(1)], at: one - 30},
    {p: [cx(1), ly(1)], at: one},
    {p: [cx(1), ly(3)], at: two - 14},
    {p: [cx(2), ly(3)], at: two},
    {p: [cx(2), ly(6)], at: three - 22},
    {p: [cx(3), ly(6)], at: three},
    {p: [cx(3), ly(11)], at: ends - 4},
    {p: [cx(2), ly(11)], at: ends + 16},
    {p: [cx(2), ly(16)], at: back + 30},
  ];
  // the pen: where the drawing has got to
  let pts: P2[] = [V[0].p];
  for (let i = 1; i < V.length; i++) {
    if (f >= V[i].at) { pts.push(V[i].p); continue; }
    if (f > V[i - 1].at) {
      const t = (f - V[i - 1].at) / (V[i].at - V[i - 1].at);
      const isDown = V[i].p[0] < V[i - 1].p[0];
      const e = isDown ? t * t : smooth(t);      // the step down falls, the others are drawn
      pts.push([lerp(V[i - 1].p[0], V[i].p[0], e), lerp(V[i - 1].p[1], V[i].p[1], e)]);
    }
    break;
  }
  const drawn = f >= V[0].at;
  const pen = pts[pts.length - 1];
  const up = S.ease('up', 12), down = S.ease('down', 12);
  const OUT = COUNTS_OUT.split('\n');
  const outAt = [one + 18, two + 18, three + 26, back + 12];
  // the reading line follows the program down
  const read: {line: number; at: number; out: number}[] = [
    {line: 1, at: one - 34, out: one + 30}, {line: 3, at: two - 20, out: two + 30}, {line: 6, at: three - 26, out: three + 34}, {line: 11, at: ends - 10, out: back + 40},
  ];
  return (<>
    <H at="ask">Up and down</H>
    <RustCard code={COUNTS_MAIN} x={X} y={Y} s={s} at="ask"
      hl={[
        ...read.map(r => ({line: r.line, at: r.at, out: r.out, color: C.slate})),
        {line: 2, at: 'ask', d: 34, out: one - 30, color: C.blue, from: 44, to: 64},
        {line: 1, at: 'up', color: C.gold, from: 12, to: 19},
        {line: 3, at: 'up', d: 6, color: C.gold, from: 20, to: 33},
        {line: 6, at: 'up', d: 12, color: C.gold, from: 24, to: 37},
        {line: 11, at: 'down', color: C.red, from: 4, to: 5},
      ]} />
    <Svg>
      {/* the count's scale */}
      {[0, 1, 2, 3].map(n => <g key={n} opacity={S.ease('ask', 14, 20 + n * 4)}>
        <line x1={cx(n)} x2={cx(n)} y1={ly(0) - 12} y2={ly(16) + 10} stroke={C.line} strokeWidth={2} strokeDasharray="4 8" />
        <Tx x={cx(n)} y={ly(0) - 30} s={26} m c={C.dim}>{n}</Tx>
      </g>)}
      <Tx x={cx(1.5)} y={ly(0) - 66} s={22} c={C.dim} o={S.ease('ask', 14, 30)}>count</Tx>
      {drawn ? <polyline points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke={C.teal} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" /> : null}
      {/* the three steps up, lit with their calls; the step down, lit with its brace */}
      {up > 0 ? [[1, 0], [3, 1], [6, 2]].map(([l, n], i) => <line key={i} x1={cx(n)} x2={cx(n) + (U) * S.ease('up', 12, i * 6)} y1={ly(l)} y2={ly(l)} stroke={C.gold} strokeWidth={14} strokeLinecap="round" />) : null}
      {down > 0 ? <line x1={cx(3)} x2={cx(3) - U * down} y1={ly(11)} y2={ly(11)} stroke={C.red} strokeWidth={14} strokeLinecap="round" /> : null}
      {drawn ? <circle cx={pen[0]} cy={pen[1]} r={11} fill={C.teal} stroke="#0f1115" strokeWidth={3} /> : null}
      {/* the value at each step */}
      {[[1, 1, one], [3, 2, two], [6, 3, three], [11, 2, ends + 16]].map(([l, n, at], i) => {
        const p = S.sp(at as number, 2);
        return f >= (at as number) ? <g key={i} transform={`translate(${cx(n as number) + 30},${ly(l as number) + (i === 3 ? 30 : -24)}) scale(${p})`}>
          <circle r={18} fill={i === 3 ? C.red : C.teal} /><text y={8} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={24} fill="#111">{n}</text>
        </g> : null;
      })}
    </Svg>
    <TerminalCard x={1320} y={Y} s={22} at="one" d={10} cmdAt="one" lines={OUT.map((t, i) => ({t, at: outAt[i]}))} />
    <Lab x={1320} y={490} w={520} s={28} c={C.gold} o={up}>up: a call each time</Lab>
    <Lab x={1320} y={ly(11) - 18} w={520} s={28} c={C.red} o={down}>down: just the closing brace</Lab>
    <Lab x={1320} y={ly(11) + 44} w={520} s={28} c={C.text} wt={600} o={S.ease('drop', 14)}>dropping an Rc takes one off the count</Lab>
  </>);
};

// ------------------------------------------------------------------ S0602 Nobody left
const RK = 0.4, RX = 60, RY = 200;                 // the room, framed small at the top left
export const S0602: React.FC = () => {
  const S = useS();
  const f = S.f;
  const k = 0.85, ox = 120, oy = 200 - 220 * k;
  const sm = S.at('smaller');
  const diag = 1 - S.lin(sm, 14);
  const room = S.ease(sm, 18, 8);
  const second = S.at('second');
  const fire = keys(f, [[second, 1], [second + 26, 0]]);
  const temp = keys(f, [[second, 0.5], [second + 26, -1]]);
  const tint = keys(f, [[second, 0], [second + 26, 0.2]]);
  const OUT = FIRE_OUT.split('\n');
  const plate = [{n: 2, at: S.at('two', 16)}, {n: 1, at: S.at('first', 14)}, {n: 0, at: S.at('second', 14)}];
  const g = rustGeom(860, 200, 22);
  return (<>
    <H at="end">Nobody left</H>
    {/* first: the end of the shared list */}
    {diag > 0 ? <>
      <Svg>
        <g transform={`translate(${ox},${oy}) scale(${k})`} opacity={diag}>
          <ListBase a={1} aGhost={S.ease('a', 14)} b={1 - S.ease('b', 16)} tail={1 - S.ease('now', 24, 6)} lit5={S.ease('now', 8) * (1 - S.ease('now', 10, 8))} />
          <Plate x={LD.b5.x + LD.b5.w / 2} y={LD.b5.y - 58} p={1 - S.ease('now', 24, 6)} strong={[{n: 2}, {n: 1, at: S.at('b', 10)}, {n: 0, at: S.at('a', 10)}]} />
          <Line from={aDot} to={into5(0.25)} b={1 - S.ease('a', 16)} />
          <Line from={bDot} to={into5(0.5)} b={1 - S.ease('b', 16)} />
        </g>
      </Svg>
      <Lab x={ox + k * 130} y={oy + k * 660} s={26} c={C.dim} o={S.ease('end', 12, 20) * diag}>the end of main: b goes, then a</Lab>
      <Lab x={ox + k * 760} y={oy + k * 660} s={28} c={C.gold} o={S.ease('now', 14, 10) * diag}>count 0: the list is cleaned up</Lab>
    </> : null}
    {/* then: two owners of a fire */}
    {room > 0 ? <>
      <Fx x={RX} y={RY} w={1920 * RK} h={1080 * RK} style={{opacity: room}} effects={[whiteBalance({temperature: temp, tint})]}>
          <svg width={1920 * RK} height={1080 * RK} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
            <HutShell warm={0.05 + 0.8 * fire} />
            <Window light={lerp(0.8, 0.55, fire)} />
            {LAMPS.slice(0, 2).map(([x, y], i) => <Lamp key={i} x={x} y={y} on={0} />)}
            <Table />
            <Stove fire={fire} f={f} plate={<Plate x={STOVE_PLATE[0]} y={STOVE_PLATE[1] + 4} s={1.5} strong={plate} />} />
            <Register names={[{t: 'first', p: S.lin('two', 14), x: S.lin('first', 10, 4)}, {t: 'second', p: S.lin('two', 14, 12), x: S.lin('second', 10, 4)}]} />
          </svg>
      </Fx>
      <Svg><rect x={RX} y={RY} width={1920 * RK} height={1080 * RK} rx={16} fill="none" stroke={C.line} strokeWidth={4} opacity={room} /></Svg>
      <RustCard code={FIRE_MAIN} x={860} y={200} s={22} at={sm} d={10}
        hl={[{line: 1, at: 'two', out: 'first', color: C.teal}, {line: 2, at: 'two', d: 8, out: 'first', color: C.teal},
          {line: 5, at: 'first', out: 'second', color: C.gold}, {line: 8, at: 'second', color: C.blue}]} />
      <RustCard code={FIRE_DEF} x={RX} y={RY + 1080 * RK + 36} s={22} at={sm} d={20}
        hl={[{line: 4, at: 'out', color: C.blue, from: 8, to: 36}]} />
      <Illus x={RX} y={RY + 1080 * RK + 36 + 44 + 7 * 33 + 10} t="for example" o={S.ease(sm, 12, 30)} />
      <TerminalCard x={860} y={g.lineTop(11) + 34} s={22} at="two" d={6} cmdAt="two" lines={OUT.map((t, i) => ({t, at: [S.at('two', 22), S.at('first', 22), S.at('out'), S.at('out', 18)][i]}))} />
      <div style={{position: 'absolute', left: 1300, top: 650, width: 300, padding: '14px 22px 18px', background: PAPER, borderRadius: 6, boxShadow: '0 14px 30px rgba(0,0,0,.5)', opacity: S.ease('two', 14), color: INK}}>
        <div style={{fontFamily: 'Figtree', fontWeight: 800, fontSize: 20, letterSpacing: 3, color: '#7d6a48'}}>REGISTER</div>
        {['first', 'second'].map((n, i) => {
          const p = S.lin('two', 14, i * 12), x = S.lin(i ? 'second' : 'first', 10, 4);
          return <div key={n} style={{position: 'relative', height: 50, borderBottom: '2px solid #c9bb96', fontFamily: "'Snell Roundhand', 'Brush Script MT', cursive", fontSize: 38, lineHeight: '50px', clipPath: `inset(0 ${100 - 100 * p}% 0 0)`}}>
            {n}{x > 0 ? <div style={{position: 'absolute', left: -4, top: 25, width: `${70 * x}%`, height: 4, background: '#8b2a22'}} /> : null}
          </div>;
        })}
      </div>
      <Lab x={1300} y={850} w={540} s={28} c={C.text} wt={600} o={S.ease('nothing', 14)}>count 1: nothing else happens</Lab>
      <Lab x={1300} y={900} w={540} s={28} c={C.blue} o={S.ease('out', 14, 6)}>count 0: Fire's drop runs</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0603 Count the owners (pause)
const QS = {x: 1060, w: 140, h: 72};
const QSLOT = ['a', 'b', 'c', 'd'].map((n, i) => ({...QS, y: 286 + i * 110, name: n}));
const SOUP = {x: 1470, y: 430, w: 250, h: 92, cells: [{t: '"soup"', c: C.gold}]};
export const S0603: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const X = 90, Y = 230, s = 28;
  const lineCue = ['lines', 'b', 'c', 'd'];
  const sec = S.at('second');
  const mv = S.ease('moved', 22);
  const into = (kk: number) => port(SOUP, 'l', kk);
  return (<>
    <H at="lines">Count the owners</H>
    <RustCard code={QUIZ_LINES} x={X} y={Y} s={s} at="lines"
      hl={lineCue.map((c, i) => ({line: i, at: c, out: i < 3 ? lineCue[i + 1] : 'q', color: C.slate}))} />
    <Illus x={X} y={Y + 44 + 4 * s * 1.5 + 12} t="for example" o={S.ease('lines', 12, 20)} />
    <Svg>
      <g opacity={dim}>
        <rect x={930} y={230} width={320} height={500} rx={22} fill={rgba('#ffffff', 0.028)} stroke={C.line} strokeWidth={2} />
        <text x={954} y={270} fontFamily="Figtree" fontSize={26} fontWeight={700} letterSpacing={3} fill={C.dim}>STACK</text>
        <rect x={1310} y={230} width={540} height={500} rx={22} fill={rgba('#ffffff', 0.028)} stroke={C.line} strokeWidth={2} />
        <text x={1334} y={270} fontFamily="Figtree" fontSize={26} fontWeight={700} letterSpacing={3} fill={C.dim}>HEAP</text>
        <Block {...SOUP} p={S.ease('lines', 16, 10)} s={36} />
        {QSLOT.map((q, i) => <Slot key={q.name} {...q} ptr p={S.ease(lineCue[i], 14, 6)} ghost={i === 1 ? mv * 0.9 : 0} />)}
      </g>
      <Plate x={SOUP.x + SOUP.w / 2} y={SOUP.y - 62} s={1.1} p={S.ease('second', 14)} strong={[{n: 1, at: sec + 4}, {n: 2, at: sec + 22}]} />
      {/* the owners: thick lines from a and b; then b's swings over to c */}
      <Line from={slotDot(QSLOT[0])} to={into(0.3)} b={S.ease('second', 18)} />
      <Line from={slotDot(QSLOT[1])} from2={slotDot(QSLOT[2])} swing={mv} to={into(0.7)} to2={into(0.7)} b={S.ease('second', 18, 18)} />
      {/* d only borrows: a thin line to a's slot, not to the block */}
      <Line kind="ref" from={slotDot(QSLOT[3])} to={port(QSLOT[0], 'b', 0.92)} c1={[190, 0]} c2={[80, 220]} b={S.ease('borrows', 22)} />
    </Svg>
    <Question at="q" x={200} y={770} w={1120}>a, b, c and d: how many owners does the string have?</Question>
    <Ring x={1690} y={850} />
    <TerminalCard x={X} y={Y + 44 + 4 * s * 1.5 + 60} s={24} at="ans" cmdAt="ans" lines={[{t: QUIZ_OUT, at: 'ans', d: 12}]} />
    <Lab x={X + 360} y={Y + 44 + 4 * s * 1.5 + 60 + 120} s={34} c={C.gold} o={S.ease('ans', 14)}>two</Lab>
    <Lab x={1340} y={560} w={480} s={26} c={C.text} wt={600} o={S.ease('borrows', 14, 30)}>two thick lines: two owners</Lab>
    <Lab x={1340} y={604} w={480} s={26} c={C.blue} o={S.ease('borrows', 14, 40)}>d's thin line only borrows</Lab>
  </>);
};

// ------------------------------------------------------------------ S0604 Look, but don't change
const BOARD = {x: 330, y: 330, w: 400, h: 230};
const Chasm: React.FC<{p: number}> = ({p}) => (
  <g opacity={p} transform={`translate(${(1 - p) * 80},0)`}>
    <defs><linearGradient id="s0604g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0d12" /><stop offset="1" stopColor="#020304" /></linearGradient></defs>
    <rect x={1040} y={300} width={820} height={700} rx={20} fill="#33476a" />
    <rect x={1040} y={300} width={820} height={180} rx={20} fill="#55709a" opacity={0.5} />
    <path d="M1300,560 L1600,560 L1600,1000 L1300,1000 Z" fill="url(#s0604g)" />
    <path d="M1040,560 L1310,560 L1330,640 L1300,720 L1336,820 L1310,1000 L1040,1000 Z" fill="#4a4f5c" />
    <path d="M1860,560 L1590,560 L1570,660 L1600,760 L1566,880 L1590,1000 L1860,1000 Z" fill="#4a4f5c" />
    <path d="M1040,552 L1316,552 Q1322,566 1310,572 L1040,572 Z" fill={SNOW} />
    <path d="M1860,552 L1584,552 Q1578,566 1590,572 L1860,572 Z" fill={SNOW} />
    {[[1080, 700, 1240, 690], [1080, 820, 1210, 840], [1640, 690, 1820, 700], [1660, 860, 1830, 850]].map(([a, b, c, d], i) => <path key={i} d={`M${a},${b} L${c},${d}`} stroke="#3a3e48" strokeWidth={5} />)}
  </g>
);
export const S0604: React.FC = () => {
  const S = useS();
  const f = S.f;
  const th = S.at('thread');
  const pr = S.ease('thread', 24);
  const read = (d: number) => keys(f, [[S.at('read', d), 0], [S.at('read', d + 40), 0.5]]);  // half way through the word, and stopped there
  const reach = keys(f, [[S.at('not', 8), 0], [S.at('not', 34), 1]]);
  const stop = S.ease('not', 10, 34);
  const chalk: P2 = [lerp(850 - 64, 764, reach), lerp(800 - 108, 500, reach)];
  const hold = keys(f, [[th + 26, 0], [th + 56, 1]]);
  const page: P2 = [lerp(1210, 1322, hold), lerp(530, 470, hold)];
  const two = S.ease('two', 16), two2 = S.ease('two', 10, 14);
  return (<>
    <H at="limit">Look, but don't change</H>
    <Svg>
      {/* the hut's wall, its menu board, and three readers */}
      <rect x={60} y={290} width={900} height={510} rx={20} fill={LOG_D} />
      {Array.from({length: 8}, (_, i) => <rect key={i} x={60} y={296 + i * 62} width={900} height={56} rx={26} fill={i % 2 ? LOG : LOG_L} />)}
      <rect x={60} y={790} width={900} height={20} rx={6} fill="#2a1d12" />
      <rect x={BOARD.x - 16} y={BOARD.y - 16} width={BOARD.w + 32} height={BOARD.h + 32} rx={10} fill="#6b4a2c" stroke="#3a2617" strokeWidth={4} />
      <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx={4} fill="#22362c" />
      <text x={BOARD.x + BOARD.w / 2} y={BOARD.y + 150} textAnchor="middle" fontFamily="'Chalkboard SE', 'Comic Sans MS', cursive" fontSize={96} fill="#f1efe6" opacity={0.92}>soup</text>
      {/* how far the two other readers have got: half way through the word */}
      {[[0, PARKA[1]], [10, PARKA[3]]].map(([d, c], i) => {
        const p = read(d as number);
        return p > 0 ? <rect key={i} x={BOARD.x + 98} y={BOARD.y + 176 + i * 16} width={204 * p} height={8} rx={4} fill={c as string} /> : null;
      })}
      {/* the left reader, the one seen from behind, and the one with the chalk */}
      <Walker x={190} y={800} s={0.82} color={PARKA[1]} hat="hood" o={S.ease('read', 14)} />
      <Walker x={570} y={880} s={0.8} color={PARKA[3]} back o={S.ease('read', 14, 10)} />
      <Walker x={850} y={800} s={0.82} color={PARKA[0]} o={S.ease('read', 14, 20)} hl={reach > 0 ? [(chalk[0] - 850) / 0.82, (chalk[1] - 800) / 0.82] : undefined} />
      {reach > 0 ? <rect x={chalk[0] - 4} y={chalk[1] - 18} width={14} height={36} rx={4} fill="#f4f1e8" transform={`rotate(-30 ${chalk[0]} ${chalk[1]})`} /> : null}
      {/* the compiler's line, just short of the board */}
      {stop > 0 ? <g opacity={stop}>
        <line x1={BOARD.x + BOARD.w + 26} x2={BOARD.x + BOARD.w + 26} y1={BOARD.y - 30} y2={BOARD.y - 30 + (BOARD.h + 60) * stop} stroke={C.red} strokeWidth={6} />
        <rect x={BOARD.x + BOARD.w + 12} y={BOARD.y - 30} width={28} height={(BOARD.h + 60) * stop} fill={C.red} opacity={0.12} />
      </g> : null}
      {/* one thread: a second hut across a gorge */}
      {pr > 0 ? <>
        <Chasm p={pr} />
        <g opacity={pr}>
          <HutOutside x={1170} y={556} s={0.34} f={f} />
          <HutOutside x={1730} y={556} s={0.34} f={f} />
          <Tx x={1170} y={612} s={24} c={SNOW}>thread 1</Tx>
          <Tx x={1730} y={612} s={24} c={SNOW}>thread 2</Tx>
          {/* the register's page, held out over the edge */}
          <g transform={`translate(${page[0]},${page[1]}) rotate(${lerp(-4, 6, hold)})`}>
            <rect x={-42} y={-54} width={84} height={108} rx={4} fill={PAPER} stroke="#b8a77f" strokeWidth={2} />
            {[0, 1, 2].map(i => <line key={i} x1={-30} x2={30} y1={-30 + i * 20} y2={-30 + i * 20} stroke="#c9bb96" strokeWidth={2} />)}
            <Plate x={0} y={32} s={0.5} strong={[{n: 2}]} />
          </g>
          {hold > 0 ? <path d={`M${page[0] + 46},${page[1]} C${page[0] + 120},${page[1] - 60} 1560,${page[1] - 70} 1630,${page[1] - 20}`} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="8 10" opacity={hold * (1 - S.ease('send', 10))} /> : null}
        </g>
      </> : null}
      {/* two threads changing the count at once */}
      {two > 0 ? <g>
        <g transform={`translate(${lerp(page[0] - 110, page[0] - 30, two)},${lerp(page[1] - 120, page[1] - 40, two)})`} opacity={two}><rect x={-34} y={-22} width={68} height={44} rx={12} fill={C.teal} /><text y={10} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={28} fill="#111">+1</text></g>
        <g transform={`translate(${lerp(page[0] + 150, page[0] + 34, two)},${lerp(page[1] - 120, page[1] - 40, two)})`} opacity={two}><rect x={-34} y={-22} width={68} height={44} rx={12} fill={C.gold} /><text y={10} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={28} fill="#111">-1</text></g>
        <circle cx={page[0]} cy={page[1] + 32} r={40} fill="none" stroke={C.red} strokeWidth={5} opacity={two2} />
      </g> : null}
      {S.on('send') ? <g opacity={S.ease('send', 12)}>
        <line x1={1440} x2={1480} y1={420} y2={460} stroke={C.red} strokeWidth={8} strokeLinecap="round" />
        <line x1={1480} x2={1440} y1={420} y2={460} stroke={C.red} strokeWidth={8} strokeLinecap="round" />
      </g> : null}
    </Svg>
    <RustCard code={MUTATE_LINE} x={60} y={196} s={24} at="not" hl={[{line: 0, at: 'not', d: 8, color: C.red, from: 6, to: 14}]} />
    <Illus x={60 + 30 * 24 * 0.6 + 90} y={214} t="for example" o={S.ease('not', 12, 10)} />
    <CompilerMessage text={E0596_HEAD} x={60} y={850} s={22} at="not" d={36} />
    <Illus x={60} y={850 + 33 + 44 + 10} t="output trimmed" o={S.ease('not', 12, 44)} />
    <Lab x={60} y={812} s={24} c={C.dim} o={S.ease('rules', 14) * (1 - S.lin('thread', 10))}>one changes it while two are still reading: the borrowing rules stop that</Lab>
    <Lab x={1060} y={320} w={780} s={26} c={C.text} wt={600} o={S.ease('two', 14, 20)}>its count isn't built for two threads at once</Lab>
    <CompilerMessage text={E0277_HEAD} x={975} y={640} s={22} at="send" d={6} />
    <Illus x={975} y={640 + 33 + 44 + 10} t="output trimmed" o={S.ease('send', 12, 16)} />
  </>);
};

// ------------------------------------------------------------------ S0701 Once, by the last one out
const HX = 760, HY = 690, DOORP: P2 = [HX + 95, HY - 4];
const PATHS: P2[][] = [
  [DOORP, [700, 800], [420, 870], [120, 1010]],
  [DOORP, [960, 790], [1000, 900], [1060, 1050]],
  [DOORP, [840, 820], [880, 920], [860, 1060]],
];
const bez = (P: P2[], t: number): P2 => {
  const u = 1 - t;
  return [0, 1].map(k => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]) as P2;
};
export const S0701: React.FC = () => {
  const S = useS();
  const f = S.f;
  const ls = S.at('last');
  const leave = [S.at('once', 20), S.at('trait', 10), ls + 30];
  const DUR = [170, 170, 120];
  const doorOpen = Math.max(
    ...leave.map((t, i) => i < 2 ? keys(f, [[t - 12, 0], [t - 4, 1], [t + 18, 1], [t + 30, 0]]) : 0),
    keys(f, [[ls, 0], [ls + 8, 1], [ls + 22, 1], [ls + 34, 0]]));
  const light = 1 - S.ease(ls, 10, 34);
  const smoke = 1 - S.lin(ls, 22, 36);
  const shut = [0, 1, 2, 3].map(i => S.ease(ls, 6, 40 + i * 6));
  return (<>
    <Svg>
      <SnowGround y={640} dusk={0.75} />
      <HutOutside x={HX} y={HY} s={1} f={f} light={light} smoke={smoke} door={doorOpen} />
      {/* tracks, then walkers */}
      {PATHS.map((P, i) => {
        const t0 = i === 2 ? ls + 30 : leave[i];
        const t = cl((f - t0) / DUR[i]);
        if (f < t0 - 6) return null;
        const prints = Array.from({length: Math.floor(t * 26)}, (_, j) => {
          const q = bez(P, (j + 1) / 28), side = j % 2 ? 1 : -1;
          const q2 = bez(P, (j + 1.2) / 28), a = Math.atan2(q2[1] - q[1], q2[0] - q[0]);
          const sc = 0.6 + 0.4 * ((q[1] - 640) / 400);
          return <ellipse key={j} cx={q[0] + Math.sin(a) * 9 * side * sc} cy={q[1] - Math.cos(a) * 9 * side * sc} rx={7 * sc} ry={4 * sc} fill="#6f7895" opacity={0.7} transform={`rotate(${a * 180 / Math.PI} ${q[0]} ${q[1]})`} />;
        });
        const w = bez(P, smooth(t) * 0.98 + 0.02 * t);
        const sc = 0.32 + 0.38 * cl((w[1] - 680) / 360);
        const back = i === 2 && f < ls + 32;
        const fade = cl((f - t0 + 6) / 8) * (1 - cl((t - 0.9) / 0.1));
        return <g key={i}>
          {prints}
          {f < t0 + DUR[i] ? <Walker x={i === 2 && f < t0 ? DOORP[0] : w[0]} y={i === 2 && f < t0 ? DOORP[1] : w[1]} s={sc} color={[PARKA[1], PARKA[3], PARKA[0]][i]} hat={i === 1 ? 'hood' : 'beanie'} o={fade} walk={f > t0 ? f / 4 : undefined} back={back} /> : null}
        </g>;
      })}
      {/* the third pulls the door to */}
      {f >= ls + 8 && f < ls + 30 ? <Walker x={DOORP[0] + 30} y={DOORP[1] + 6} s={0.34} color={PARKA[0]} back hr={[-60, -200]} o={S.ease(ls, 6, 8)} /> : null}
      <rect x={1262} y={814} width={606} height={176} rx={22} fill="#1a1d26" opacity={0.92} />
      <Fittings x={1340} y={880} shut={shut} />
    </Svg>
    <H at="never">Once, by the last one out</H>
    <Lab x={1240} y={240} s={44} c={C.gold} o={S.ease('once', 12)}>once</Lab>
    <Lab x={1240} y={306} s={44} c={C.text} o={S.ease('once', 12, 30)}>at the end of its scope</Lab>
    <Lab x={1240} y={372} s={44} c={C.teal} o={S.ease(ls, 12, 8)}>by the last owner</Lab>
  </>);
};
