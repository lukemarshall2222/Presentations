// "Weak pointers" and "Close".
import React from 'react';
import {C, FONT, H, In, Svg, useS, rgba, Ring} from '../kit';
import {R} from '../palette';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Lab, Illus, Question, useGapDim} from '../motifs';
import {Slot, Block, Line, Plate, slotDot, blockDot, port, linePoint, P2} from '../memory';
import {Tank, Person, Board, Stool, Gallery, Bubbles, Tx, Intercom, CeilLamp, WrongShape, lerp, cl, smooth, keys, mono, COATS, BRASS} from '../world';
import {WEAK_LETS, WEAK_ASK, WEAK_DROP, OUT_WEAK, NODE_DOWN, NODE_WEAK, TREE_SET, OUT_TREE, OUT_TREE_COUNTS, LEAF_NONE, MATCH_PARENT} from '../code';
import {Wall} from './a';

const Room: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y + 8} width={w} height={h} rx={10} fill="#000" opacity={0.35} />
    <rect x={x} y={y} width={w} height={h} rx={10} fill="#1a2028" stroke="#323a46" strokeWidth={6} />
    <rect x={x + 3} y={y + h - 34} width={w - 6} height={31} fill="#232a33" />
  </g>
);

// ------------------------------------------------------------------ S0601 A pointer that doesn't hold on
export const S0601: React.FC = () => {
  const S = useS();
  const R1 = {x: 760, y: 420, w: 400, h: 400}, R2 = {x: 1240, y: 420, w: 580, h: 400};
  const T = {x: 1400, y: 620, w: 300, h: 160};
  const sl = {x: 830, y: 720, w: 90, h: 64};
  const IC = {x: 1010, y: 470};
  const up = S.at('upgrade'), no = S.at('none');
  const press = (t: number) => { const k = S.f - t; return k < 0 || k > 16 ? 0 : Math.sin((k / 16) * Math.PI); };
  const lamp = keys(S.f, [[up, 0], [up + 8, 1], [up + 70, 1], [up + 84, 0]]);
  const cleared = S.ease('none', 18, 6);
  const flick = Math.sin(Math.PI * S.lin('gone', 40)) * 0.55;
  const answer = S.f >= no + 40 ? 'None' : S.f >= up + 6 && S.f < no ? 'Some(5)' : '';
  const hum = S.f >= no + 32 && S.f < no + 80;
  const ringK = (k: string) => S.ease(k, 10) * (1 - S.lin(k, 12, 60));
  return (<>
    <Wall />
    <H>A pointer that doesn't hold on</H>
    <RustCard x={100} y={230} s={26} at="weak" code={WEAK_LETS} hl={[{line: 1, at: 'down', from: 11, to: 33, color: C.gold}]} />
    <RustCard x={100} y={380} s={26} at="ask" code={WEAK_ASK} hl={[{line: 0, at: 'upgrade', from: 16, to: 30, color: C.gold}]} />
    <RustCard x={100} y={490} s={26} at="none" code={WEAK_DROP} />
    <Svg>
      <Room {...R1} o={S.ease('weak', 16)} />
      <Room {...R2} o={S.ease('weak', 16, 8)} />
      <CeilLamp x={1330} y={450} on={lamp} len={340} w={300} />
      <g opacity={S.ease('weak', 16, 8) * (1 - cleared) * (1 - flick)}>
        <Tank {...T} f={S.f} />
        <Tx x={T.x + T.w / 2} y={T.y + T.h / 2 + 26} s={64} m c={C.gold}>5</Tx>
      </g>
      <Plate x={1560} y={530} strong={[{n: 1}, {n: 0, at: no + 14}]} weak={[{n: 1, at: S.at('down', 30)}]} p={S.ease('weak', 14, 14)} />
      {ringK('strong') > 0 ? <circle cx={1560 - 29} cy={530} r={34} fill="none" stroke={C.gold} strokeWidth={4} opacity={ringK('strong')} /> : null}
      {ringK('sep') > 0 ? <circle cx={1560 + 29} cy={530} r={34} fill="none" stroke={C.slate} strokeWidth={4} opacity={ringK('sep')} /> : null}
      <Slot {...sl} ptr s={34} p={S.ease('weak', 14, 10)} />
      <Tx x={sl.x + sl.w / 2} y={sl.y - 18} s={30} m c={C.text} o={S.ease('weak', 14, 10)}>strong</Tx>
      <Line from={slotDot(sl)} to={[T.x - 18, T.y + 110]} b={S.ease('weak', 20, 20)} a={S.ease('none', 16)} />
      <Intercom x={IC.x} y={IC.y} s={0.9} press={press(S.at('ask', 10)) + press(no + 30)} lamp={lamp} o={S.ease('down', 14)} />
      <Tx x={IC.x + 54} y={IC.y - 16} s={30} m c={C.text} o={S.ease('down', 14)}>weak</Tx>
      <Line from={[IC.x + 108, IC.y + 60]} to={[T.x - 18, T.y + 40]} kind="weak" kind2="own" k={lamp} b={S.ease('down', 22, 10)} />
      {hum ? [0, 1, 2].map(i => <path key={i} d={`M${IC.x - 14 - i * 12},${IC.y + 40} q-10,20 0,40`} stroke={C.dim} strokeWidth={3} fill="none" opacity={0.5 + 0.5 * Math.sin((S.f - no) / 3 + i)} />) : null}
      <g opacity={S.ease('ask', 12)}>
        <rect x={782} y={500} width={186} height={64} rx={10} fill="#0d1412" stroke="#566074" strokeWidth={3} />
        <text x={875} y={543} textAnchor="middle" fontFamily={mono} fontSize={32} fontWeight={700} fill={answer === 'None' ? C.dim : '#9be38f'}>{answer}</text>
      </g>
    </Svg>
    <Lab x={1260} y={836} s={26} c={C.text} o={S.ease('alive', 14)}>the weak count keeps nothing alive</Lab>
    <TerminalCard x={100} y={690} s={24} at="sep" lines={OUT_WEAK.split('\n').map((t, i) => ({t, at: i === 0 ? 'sep' : i === 1 ? 'upgrade' : 'none', d: i === 0 ? 24 : i === 1 ? 8 : 42}))} rows={4} w={420} />
    <Illus x={540} y={700} t="for example" o={S.ease('sep', 10, 20)} />
  </>);
};

// ------------------------------------------------------------------ the tree (S0602, S0603)
const BR = {x: 1000, y: 560, w: 330, h: 90, cells: [{t: '5'}, {ptr: true}]};
const LF = {x: 1000, y: 830, w: 330, h: 90, cells: [{t: '3'}, {t: '[ ]', c: C.dim}]};
const SBR = {x: 700, y: 573, w: 90, h: 64}, SLF = {x: 700, y: 843, w: 90, h: 64};
const DOWN: [P2, P2, P2, P2] = [blockDot(BR, 1), port(LF, 't', 0.75), [0, 60], [0, -60]];
const UP: [P2, P2, P2, P2] = [port(LF, 't', 0.25), port(BR, 'b', 0.25), [0, -60], [0, 60]];

// ------------------------------------------------------------------ S0602 A tree
export const S0602: React.FC = () => {
  const S = useS();
  const s = 52, cw = s * 0.6, x0 = 900, ty = 300;
  const layers = [{t: 'RefCell<', a: 0, b: 8, close: '>', why: 'so we can add to it', at: 'cell', ly: 500},
    {t: 'Vec<', a: 8, b: 12, close: '>', why: 'as many as you like', at: 'value', ly: 400},
    {t: 'Rc<Node>', a: 12, b: 20, close: '', why: 'owned', at: 'rc', ly: 450}];
  const lit = layers.map(l => S.ease(l.at, 14));
  const dl = S.ease('down', 20);
  const look = S.f >= S.at('back') ? S.lin('back', 30) : 0;
  return (<>
    <Wall />
    <H>A tree</H>
    <RustCard x={100} y={230} s={26} at="job" code={NODE_DOWN} hl={[{line: 1, at: 'value', from: 4, to: 14, out: 'rc'}, {line: 2, at: 'value', d: 10, from: 4, to: 36}]} />
    <div style={{position: 'absolute', left: x0, top: ty - s * 0.75, fontFamily: mono, fontSize: s, fontWeight: 700, whiteSpace: 'pre', opacity: S.ease('value', 14, -30)}}>
      {['RefCell<', 'Vec<', 'Rc<Node>', '>', '>'].map((t, i) => {
        const k = i === 0 || i === 4 ? lit[0] : i === 1 || i === 3 ? lit[1] : lit[2];
        return <span key={i} style={{color: k > 0.5 ? C.gold : C.teal, display: 'inline-block', transform: `translateY(${-10 * k}px)`}}>{t}</span>;
      })}
    </div>
    <Svg>
      {layers.map((l, i) => lit[i] > 0 ? <line key={i} x1={x0 + (l.a + l.b) / 2 * cw} y1={ty + 22} x2={x0 + (l.a + l.b) / 2 * cw} y2={l.ly - 30} stroke={C.gold} strokeWidth={2.5} opacity={lit[i]} /> : null)}
      <Block {...BR} s={40} p={S.ease('branch', 16)} />
      <Block {...LF} s={40} p={S.ease('leaf', 16)} />
      <Slot {...SBR} name="branch" ptr s={34} p={S.ease('branch', 14, 8)} />
      <Slot {...SLF} name="leaf" ptr s={34} p={S.ease('leaf', 14, 8)} />
      <Line from={slotDot(SBR)} to={port(BR, 'l')} b={S.ease('branch', 18, 14)} />
      <Line from={slotDot(SLF)} to={port(LF, 'l')} b={S.ease('leaf', 18, 14)} />
      <Line from={DOWN[0]} to={DOWN[1]} c1={DOWN[2]} c2={DOWN[3]} b={dl} />
      {look > 0 ? <g opacity={cl(look * 3)}>
        <path d={`M${UP[0][0] - 14},${UP[0][1]} L${UP[0][0] - 60},${UP[0][1] - 150 * cl(look * 2)} L${UP[0][0] + 40},${UP[0][1] - 150 * cl(look * 2)} L${UP[0][0] + 14},${UP[0][1]} Z`} fill="#ffe7a0" opacity={0.25} />
        <text x={UP[0][0] - 10} y={UP[0][1] - 80} textAnchor="end" fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.red} opacity={cl(look * 3 - 1.2)}>no way back</text>
      </g> : null}
    </Svg>
    {layers.map((l, i) => <Lab key={i} x={x0 + (l.a + l.b) / 2 * cw - 160} w={320} center y={l.ly - 26} s={26} c={C.text} o={lit[i]}>{i === 2 ? <>owned{S.on('vars') ? <span style={{opacity: S.ease('vars', 10)}}>, and shared</span> : null}</> : l.why}</Lab>)}
  </>);
};

// ------------------------------------------------------------------ S0603 Who should own whom?
export const S0603: React.FC = () => {
  const S = useS();
  const tryUp = S.ease('rcup', 20, 10), red = S.ease('ring', 10) * (1 - S.lin('ask', 10)), offUp = S.ease('ask', 14);
  const lift = keys(S.f, [[S.at('dropb', 6), 0], [S.at('dropb', 30), 1], [S.at('dropb', 66), 1], [S.at('dropb', 90), 0]]);
  const away = keys(S.f, [[S.at('dropl', 6), 0], [S.at('dropl', 30), 1], [S.at('dropl', 66), 1], [S.at('dropl', 90), 0]]);
  const unhook = keys(S.f, [[S.at('dropl'), 0], [S.at('dropl', 12), 1], [S.at('dropl', 80), 1], [S.at('dropl', 96), 0]]);
  const swap = S.ease('weak', 16);
  const down = (o = 1, a = 0) => <Line from={DOWN[0]} to={DOWN[1]} c1={DOWN[2]} c2={DOWN[3]} color={red > 0.5 ? C.red : undefined} a={a} o={o} />;
  const hl = S.ease('parents', 10) * (1 - S.lin('parents', 12, 50));
  const names = 1 - S.lin('ask', 16);
  return (<>
    <Wall />
    <H>Who should own whom?</H>
    {swap < 1 ? <RustCard x={100} y={230} s={26} at="like" d={-10} code={NODE_DOWN} style={{opacity: 1 - swap}} /> : null}
    {swap > 0 ? <RustCard x={100} y={230} s={26} at="weak" code={NODE_WEAK} style={{opacity: swap}} hl={[{line: 2, at: 'weak', d: 6, from: 4, to: 30, color: C.slate}]} /> : null}
    <Svg>
      <g opacity={names}>
        <Slot {...SBR} name="branch" ptr s={34} />
        <Slot {...SLF} name="leaf" ptr s={34} />
        <Line from={slotDot(SBR)} to={port(BR, 'l')} />
        <Line from={slotDot(SLF)} to={port(LF, 'l')} />
      </g>
      <g transform={`translate(0,${-200 * lift})`} opacity={1 - 0.75 * lift}>
        <Block {...BR} s={40} lit={hl} />
        {lift > 0 ? <g><Block {...LF} s={40} />{down()}</g> : null}
      </g>
      {lift > 0 ? null : <g transform={`translate(${260 * away},${60 * away})`} opacity={1 - 0.75 * away}>
        <Block {...LF} s={40} />
      </g>}
      {lift > 0 ? null : <Line from={DOWN[0]} to={DOWN[1]} c1={DOWN[2]} c2={DOWN[3]} color={red > 0.5 ? C.red : undefined} b={1 - 0.6 * unhook} head={unhook < 0.05} />}
      {hl > 0 ? <path d={`M${DOWN[0][0] + 30},${DOWN[0][1] + 40} V${DOWN[1][1] - 40}`} stroke={C.gold} strokeWidth={4} opacity={hl} strokeDasharray="6 6" /> : null}
      {/* the Rc tried upwards: it closes a ring */}
      {tryUp > 0 ? <Line from={UP[0]} to={UP[1]} c1={UP[2]} c2={UP[3]} b={tryUp} a={offUp} color={red > 0.5 ? C.red : undefined} /> : null}
      {red > 0 ? <ellipse cx={(UP[0][0] + DOWN[0][0]) / 2} cy={(BR.y + LF.y + LF.h) / 2} rx={200} ry={210} fill="none" stroke={C.red} strokeWidth={5} opacity={red * 0.8} /> : null}
      <Line from={UP[0]} to={UP[1]} c1={UP[2]} c2={UP[3]} kind="weak" b={S.ease('know', 22, 4)} />
    </Svg>
    <Lab x={1420} y={570} s={28} c={C.text} o={S.ease('dropb', 12)}>drop a branch: its leaves go</Lab>
    <Lab x={1420} y={630} s={28} c={C.text} o={S.ease('dropl', 12)}>drop a leaf: the branch stays</Lab>
    <Lab x={1420} y={740} s={28} c={C.teal} o={S.ease('parents', 12)}>parents own children</Lab>
    <Lab x={1420} y={800} s={28} c={C.slate} o={S.ease('know', 12)}>children only know their parents</Lab>
  </>);
};

// ------------------------------------------------------------------ S0604 Finding the parent
export const S0604: React.FC = () => {
  const S = useS();
  const B4 = {x: 700, y: 470, w: 330, h: 90, cells: [{t: '5'}, {ptr: true}]};
  const L4 = {x: 700, y: 760, w: 330, h: 90, cells: [{t: '3'}, {t: '[ ]', c: C.dim}]};
  const IC = {x: 560, y: 770};
  const air: P2 = [640, 650], fix: P2 = port(B4, 'b', 0.25);
  const go = smooth(S.lin('set', 30, 20));
  const end: P2 = [lerp(air[0], fix[0], go), lerp(air[1], fix[1], go)];
  const press = (t: number) => { const k = S.f - t; return k < 0 || k > 16 ? 0 : Math.sin((k / 16) * Math.PI); };
  const lit5 = S.ease('again', 10, 22);
  const ans = S.f >= S.at('again', 22) ? 'Some(…)' : S.f >= S.at('ask', 18) ? 'None' : '';
  const long = OUT_TREE.split('\n')[1];
  const parts = [
    {t: 'leaf parent = Some(Node { value: 5,', x: 1100, y: 470, at: 0},
    {t: 'parent: RefCell { value: (Weak) },', x: 1140, y: 512, at: 14},
    {t: 'children: RefCell { value: [Node { value: 3,', x: 1140, y: 554, at: 28},
    {t: 'parent: RefCell { value: (Weak) },', x: 1180, y: 770, at: 50},
    {t: 'children: RefCell { value: [] } }] } })', x: 1180, y: 812, at: 64},
  ];
  void long;
  const weakHl = S.ease('word', 12);
  return (<>
    <Wall />
    <H>Finding the parent</H>
    <RustCard x={100} y={220} s={26} at="code" code={TREE_SET} hl={[{line: 0, at: 'set', from: 0, to: 51, color: C.gold}]} style={{opacity: S.ease('make', 14)}} />
    <Svg>
      <Block {...B4} s={40} p={S.ease('make', 16)} lit={lit5 * (1 - S.lin('ends', 20))} />
      <Block {...L4} s={40} p={S.ease('code', 16)} />
      <Line from={blockDot(B4, 1)} to={port(L4, 't', 0.75)} c1={[0, 60]} c2={[0, -60]} b={S.ease('make', 20, 12)} />
      <Intercom x={IC.x} y={IC.y} s={0.6} press={press(S.at('ask', 4)) + press(S.at('again', 6))} lamp={lit5} o={S.ease('empty', 12)} />
      <Line from={[IC.x + 36, IC.y]} to={end} kind="weak" c1={[0, -40]} c2={[0, 40 * go + 10]} b={S.ease('empty', 18, 6)} head={go > 0.98} />
      {go < 0.98 && S.on('empty', 24) ? <circle cx={end[0]} cy={end[1]} r={7} fill={C.slate} /> : null}
      {ans ? <g><rect x={330} y={700} width={200} height={56} rx={10} fill="#0d1412" stroke="#566074" strokeWidth={3} />
        <text x={430} y={739} textAnchor="middle" fontFamily={mono} fontSize={28} fontWeight={700} fill={ans === 'None' ? C.dim : '#9be38f'}>{ans}</text></g> : null}
      {[0, 3].map(i => S.f >= S.at('five', parts[i].at) ? <line key={i} x1={parts[i].x - 10} y1={parts[i].y - 8} x2={i ? L4.x + L4.w + 6 : B4.x + B4.w + 6} y2={i ? L4.y + 45 : B4.y + 45} stroke={C.dim} strokeWidth={2} opacity={0.7} /> : null)}
    </Svg>
    <Lab x={1100} y={350} s={24} mono c={'#c9d1dc'} o={S.ease('none', 8) * (1 - 0.6 * S.lin('again', 12))}>{LEAF_NONE}</Lab>
    {parts.map((p, i) => <Lab key={i} x={p.x} y={p.y - 26} s={24} mono c={'#c9d1dc'} o={S.ease('five', 8, p.at)}>
      {i === 3 ? <>parent: RefCell {'{'} value: <span style={{color: weakHl > 0.5 ? C.gold : '#c9d1dc', background: rgba(C.gold, 0.2 * weakHl), borderRadius: 6}}>(Weak)</span> {'}'},</> : p.t}
    </Lab>)}
    <Illus x={1180} y={830} t="output wrapped" o={S.ease('five', 10, 70)} />
    {S.on('old') ? <Lab x={1100} y={900} s={26} c={C.text} o={S.ease('old', 12)}>a weak pointer isn't followed: the print stops</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0605 One weak left (pause)
export const S0605: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const B5 = {x: 700, y: 380, w: 300, h: 90, cells: [{t: '5'}, {ptr: true}]};
  const L5 = {x: 700, y: 650, w: 300, h: 90, cells: [{t: '3'}, {t: '[ ]', c: C.dim}]};
  const sb = {x: 420, y: 393, w: 90, h: 64}, sl = {x: 420, y: 663, w: 90, h: 64};
  const down: [P2, P2, P2, P2] = [blockDot(B5, 1), port(L5, 't', 0.75), [0, 60], [0, -60]];
  const up: [P2, P2, P2, P2] = [port(L5, 't', 0.25), port(B5, 'b', 0.25), [0, -60], [0, 60]];
  const ends = S.at('ends'), drop5 = S.at('isnt', 40), hold = S.at('hold');
  const nameGone = S.ease('ends', 16);
  const b5Gone = S.ease('isnt', 18, 40);
  const downGone = S.ease('hold', 16, 4);
  const PB: P2 = [1110, 425], PL: P2 = [1110, 695];
  const tie = (from: P2, to: P2, c: string, o: number) => o > 0 ? <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={c} strokeWidth={2.5} strokeDasharray="4 6" opacity={o * 0.9} /> : null;
  const mid = (l: [P2, P2, P2, P2]) => linePoint(l[0], l[1], 0.5, l[2], l[3]);
  const nameMid = (s0: typeof sb, b: typeof B5): P2 => [(slotDot(s0)[0] + b.x) / 2, slotDot(s0)[1]];
  const zeroRing = S.ease('zero', 10) * (1 - b5Gone);
  const pass = S.ease('isnt', 14);
  const lines = OUT_TREE_COUNTS.split('\n');
  return (<>
    <Wall />
    <H>One weak left</H>
    <Svg>
      <g opacity={S.ease('inner', 14) * (1 - nameGone)}>
        <rect x={250} y={350} width={300} height={140} rx={16} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" />
        <text x={262} y={340} fontFamily={FONT} fontSize={22} fontWeight={700} fill={C.dim}>inner block</text>
      </g>
      <Slot {...sb} name="branch" ptr s={34} ghost={nameGone} />
      <Slot {...sl} name="leaf" ptr s={34} />
      <Line from={slotDot(sb)} to={port(B5, 'l')} a={nameGone} />
      <Line from={slotDot(sl)} to={port(L5, 'l')} />
      <Block {...B5} s={40} ghost={b5Gone} />
      <Block {...L5} s={40} />
      <Line from={down[0]} to={down[1]} c1={down[2]} c2={down[3]} a={downGone} />
      <Line from={up[0]} to={up[1]} c1={up[2]} c2={up[3]} kind="weak" />
      <Plate x={PB[0]} y={PB[1]} s={0.9} strong={[{n: 1}, {n: 0, at: ends + 18}]} weak={[{n: 1}]} p={S.ease('one', 14, -20)} o={1 - S.lin('isnt', 16, 44)} />
      <Plate x={PL[0]} y={PL[1]} s={0.9} strong={[{n: 2}, {n: 1, at: hold + 20}]} weak={[{n: 0}]} p={S.ease('two', 14, -20)} />
      {/* each number tied to the lines it counts */}
      {tie([PL[0] - 26, PL[1] + 30], nameMid(sl, L5), C.gold, S.ease('two', 12) * dim)}
      {tie([PL[0] - 26, PL[1] - 30], mid(down), C.gold, S.ease('two', 12, 10) * (1 - downGone) * dim)}
      {tie([PB[0] - 26, PB[1] - 30], nameMid(sb, B5), C.gold, S.ease('one', 12) * (1 - nameGone) * dim)}
      {tie([PB[0] + 26, PB[1] + 30], mid(up), C.slate, S.ease('oneweak', 12) * (1 - b5Gone) * dim)}
      {zeroRing > 0 ? <circle cx={PB[0] - 26} cy={PB[1]} r={30} fill="none" stroke={C.gold} strokeWidth={5} opacity={zeroRing} /> : null}
      {pass > 0 ? <rect x={PB[0] + 4} y={PB[1] - 26} width={46} height={52} rx={6} fill="#12171d" opacity={0.6 * pass * (1 - b5Gone)} /> : null}
    </Svg>
    <TerminalCard x={1300} y={230} s={24} w={470} at="oneweak" rows={6} lines={lines.map((t, i) => ({t, at: i < 2 ? 'oneweak' : i === 2 ? 'isnt' : i === 3 ? 'hold' : 'back', d: i === 0 ? 20 : i === 1 ? 28 : i === 2 ? 46 : i === 3 ? 30 : 0}))} style={{opacity: Math.max(dim, 0.16)}} />
    <Illus x={1300} y={550} t="for example" o={S.ease('oneweak', 10, 30) * dim} />
    <Question at="q" y={800}>The block ends; the leaf still has its weak pointer. Is the branch dropped?</Question>
    <Ring x={1720} y={890} />
    <In at="ans" x={460} y={810} out="hold"><Lab x={0} y={0} s={32} c={C.gold}>Yes. Only the strong count is asked.</Lab></In>
  </>);
};

// ------------------------------------------------------------------ S0606 Nothing dangling
export const S0606: React.FC = () => {
  const S = useS();
  const L6 = {x: 260, y: 660, w: 300, h: 90, cells: [{t: '3'}, {t: '[ ]', c: C.dim}]};
  const G6 = {x: 260, y: 380, w: 300, h: 90, cells: [{t: ''}, {t: ''}]};
  const from = port(L6, 't', 0.3), to = port(G6, 'b', 0.3);
  const shape = S.ease('freed', 16) * (1 - S.lin('ask', 14));
  const reach = 0.86 + 0.1 * smooth(S.lin('freed', 30, 10)) - 0.2 * S.ease('ask', 14);
  const strike = S.ease('freed', 12, 40) * (1 - S.lin('ask', 14));
  const word = S.ease('none', 12), drop = smooth(S.lin('deal', 26));
  const cx = 880, cy = 330, s = 22, g = rustGeom(cx, cy, s);
  const none0: P2 = [from[0] + 10, 540], none1: P2 = [g.colX(4) + 2 * g.cw, g.lineY(2)];
  const wp: P2 = [lerp(none0[0], none1[0], drop), lerp(none0[1], none1[1], drop) - Math.sin(drop * Math.PI) * 120];
  const fillSome = S.ease('both', 14), fillNone = drop >= 1 ? 1 : 0;
  const cover = (line: number, a: number, b: number, filled: number) => (
    <div style={{position: 'absolute', left: g.colX(a) - cx - 6, top: g.lineTop(line) - cy + 2, width: (b - a) * g.cw + 12, height: g.lh - 4, borderRadius: 8,
      background: rgba(R.code, 1 - filled), border: `2.5px dashed ${rgba(C.gold, 0.9 * (1 - filled) + 0.2)}`}} />
  );
  return (<>
    <Wall />
    <H>Nothing dangling</H>
    <Svg>
      <Block {...G6} s={40} ghost={1} o={S.ease('and', 14)} />
      <Block {...L6} s={40} />
      <Line from={from} to={to} kind="weak" b={reach * (1 - 0.9 * word)} o={1 - S.lin('none', 10)} />
      <WrongShape x={G6.x + G6.w / 2} y={G6.y + 45} o={shape} />
      {strike > 0 ? <g opacity={strike}>
        <path d={`M${G6.x - 10},${G6.y - 20} L${G6.x + G6.w + 10},${G6.y + G6.h + 20} M${G6.x + G6.w + 10},${G6.y - 20} L${G6.x - 10},${G6.y + G6.h + 20}`} stroke={C.red} strokeWidth={8} strokeLinecap="round" />
        <text x={G6.x + G6.w + 40} y={G6.y + 60} fontFamily={FONT} fontSize={40} fontWeight={800} fill={C.red}>never</text>
      </g> : null}
    </Svg>
    <RustCard x={cx} y={cy} s={s} at="option" code={MATCH_PARENT}>
      {cover(1, 4, 16, fillSome)}
      {cover(2, 4, 8, fillNone)}
    </RustCard>
    <Illus x={cx} y={cy + 190} t="illustration" o={S.ease('option', 10, 10)} />
    {word > 0 && drop < 1 ? <div style={{position: 'absolute', left: wp[0] - 50, top: wp[1] - 22, width: 100, textAlign: 'center', fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.gold, opacity: word}}>None</div> : null}
    <TerminalCard x={cx} y={580} s={24} w={420} at="ask" lines={[{t: LEAF_NONE, at: 'none', d: 0}]} />
    {[['both', 'pointers both ways'], ['leak', 'no leak'], ['nothing', 'nothing dangling']].map(([k, t], i) =>
      <Lab key={k} x={1360 + 0} y={600 + i * 56} s={30} c={C.text} o={S.ease(k, 12)}><span style={{color: C.green}}>✓</span> {t}</Lab>)}
  </>);
};

// ------------------------------------------------------------------ S0701 Who owns, and who only looks
export const S0701: React.FC = () => {
  const S = useS();
  const wins = [0, 1, 2].map(i => ({x: 140 + i * 580, y: 240, w: 480, h: 420}));
  const L = wins.map((_, i) => smooth(S.lin('so', 20, i * 10)));
  const flick = S.f >= S.at('watch', 10) && S.f < S.at('watch', 22) ? 0.15 : 1;
  const W3 = wins[2];
  const ta = {x: W3.x + 40, y: W3.y + 210, w: 160, h: 120}, tb = {x: W3.x + 280, y: W3.y + 210, w: 160, h: 120};
  const plaques = [{at: 'checks', a: 'RefCell', b: 'the same rules, checked later'}, {at: 'many', a: 'Rc<RefCell<…>>', b: 'shared, and it can change'}, {at: 'weak', a: 'Weak', b: "looks, doesn't own"}];
  return (<>
    <Gallery railY={760} floorY={900} wins={wins.map((w, i) => ({...w, light: L[i], children: <g>
      <Bubbles x={w.x + 20} y={w.y + 30} w={w.w - 40} h={w.h - 80} f={S.f} n={4} seed={'c' + i} o={0.35 * L[i]} />
      {i === 0 ? <g opacity={S.ease('checks', 16)}>
        <Stool x={w.x + 150} y={w.y + 250} h={140} />
        <Person x={w.x + 180} y={w.y + 340} s={0.5} sit hl={[60, -150]} hr={[150, -190]} />
        <Board x={w.x + 270} y={w.y + 150} s={0.8} readers={1} writer={false} />
      </g> : null}
      {i === 1 ? <text x={w.x + w.w / 2} y={w.y + 250} textAnchor="middle" fontFamily={mono} fontSize={110} fontWeight={700} fill="#eaf8fa" opacity={0.85 * L[1]}>{S.f >= S.at('many', 30) ? '15' : '5'}</text> : null}
      {i === 2 ? <g opacity={L[2]}>
        <Tank {...ta} f={S.f} hatch={0} /><Tank {...tb} f={S.f + 20} hatch={0} />
        <Line from={[ta.x + ta.w - 4, ta.y + 50]} to={[tb.x + 4, tb.y + 50]} />
        <Line from={[tb.x + 4, tb.y + 95]} to={[ta.x + ta.w - 4, ta.y + 95]} c1={[-50, 0]} c2={[50, 0]} kind="weak" o={flick} />
      </g> : null}
    </g>}))} />
    <Svg>
      {[0, 1, 2].map(k => <g key={k} opacity={S.ease('many', 14, k * 8)}><Person x={wins[1].x + 120 + k * 120} y={750} s={0.42} cap={null} back color={COATS[k + 1]} hair={['#3a2a20', '#6b4a2a', '#2a2a2a'][k]} /></g>)}
    </Svg>
    {plaques.map((p, i) => {
      const k = S.sp(p.at, 4);
      if (!S.on(p.at, 4)) return null;
      return <div key={i} style={{position: 'absolute', left: wins[i].x - 20, top: 800 + (1 - k) * -30, width: wins[i].w + 40, textAlign: 'center', opacity: Math.min(1, k * 1.5)}}>
        <span style={{display: 'inline-block', padding: '8px 20px', background: '#3b2f22', border: `3px solid ${BRASS}`, borderRadius: 10, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: '#f3e3bd', lineHeight: 1.3}}>
          <span style={{fontFamily: mono, fontWeight: 700}}>{p.a}</span><br />{p.b}</span>
      </div>;
    })}
    <H>Who owns, and who only looks</H>
  </>);
};
