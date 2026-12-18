// "Using each other".
import React from 'react';
import {C, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {TomlCard} from '../tomlcard';
import {Basket, Bench, Fig, FolderTree, Loaf, Rack, Spike, lerp, smooth, clamp01, mono, PAPER, INK} from '../world';
import {WsRoom, ADD} from './b';
import {TREE_BOTH, WS_MEMBERS2, ADD_ONE_FN, E0433, ADDER_DEP, CARGO_ADD, MAIN_RS, DEP_BUILD, RUN_P, RUN_OUT} from '../code';

// ------------------------------------------------------------------ S0301 A library next door
export const S0301: React.FC = () => {
  const S = useS();
  const grow = smooth(S.lin('lib', 26, 44));
  const lines = TREE_BOTH.map((t, i) => ({t, at: i >= 2 && i <= 5 ? grow : 1, lit: i === 2 ? S.ease('lib', 12, 60) * (1 - S.lin('fn', 12)) : 0}));
  const bench = S.sp('lib', 46, {damping: 14});
  const lamp = smooth(S.lin('joins', 26)), lit = interpolate(S.f, [S.at('joins', 26), S.at('joins', 30), S.at('joins', 34), S.at('joins', 40)], [0, 0.8, 0.3, 1], CL);
  const turn = smooth(S.lin('fn', 16)), lift = smooth(S.lin('fn', 18, 18));
  const view = {cx: 1700, cy: 500, s: 0.44, fx: 1280, fy: 400};
  // the basket's position in world units: over add_one's bench, then lifted away
  const bx = ADD.addOne, by = 660 - lerp(220, 0, turn) - 260 * lift;
  return (<>
    <FolderTree x={90} y={226} root="add" lines={lines} s={26} title="the real tree" />
    <Svg>
      <defs><clipPath id="r0301"><rect x={700} y={180} width={1160} height={420} /></clipPath></defs>
      <g clipPath="url(#r0301)">
        <WsRoom {...view} ls={56} f={S.f} fire={1} labels={1} benches={[{x: ADD.adder, name: 'adder', lamp: 1, lit: 1}, {x: ADD.addOne, name: 'add_one', dy: (1 - bench) * -120, o: Math.min(1, bench * 1.5), lamp, lit}]}>
          {S.on('fn', 14) ? <Loaf x={ADD.addOne} y={660} s={0.75} pattern="x + 1" ps={46} /> : null}
          {S.on('lib', 46) && lift < 1 ? <Basket x={bx} y={by + (turn > 0.5 ? 0 : 0)} s={0.8} flip={turn} o={1 - lift} /> : null}
        </WsRoom>
      </g>
    </Svg>
    <TerminalCard x={90} y={840} s={26} at="lib" cmd="cargo new add_one --lib" cmdAt="lib" lines={[]} />
    <TomlCard x={700} y={640} s={26} at="joins" d={-4} code={WS_MEMBERS2} hl={[{line: 2, at: 'joins', d: 8, color: '#ffd58a', from: 10, to: 19}]} />
    <RustCard x={1270} y={640} s={26} at="fn" d={10} title="add_one/src/lib.rs" code={ADD_ONE_FN} hl={[{line: 1, at: 'adds', from: 4, to: 9}]} />
    {S.on('joins') ? <Lab x={700} y={850} s={24} c={C.dim} o={S.ease('joins', 12, 10)}>cargo keeps the list in order</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 Neighbours aren't partners
export const S0302: React.FC = () => {
  const S = useS();
  const FL = 990, AX = 470, OX = 1450;
  const reach = smooth(S.lin('expect', 30, 10)) * (1 - smooth(S.lin('doesnt', 14, 6)) * 0.35);
  const flap = S.on('doesnt') ? smooth(S.lin('doesnt', 14)) : 0;
  const up = smooth(S.lin('write', 18, 30));
  const slipT = S.lin('say', 40, 8);
  const push = S.on('say', 52) ? smooth(S.lin('say', 18, 52)) : 0;
  const hand = smooth(S.lin('write', 36, 46));
  const loafX = lerp(OX, AX + 20, hand), loafY = FL - 240 - Math.sin(hand * Math.PI) * 120;
  const slipTxt = 'add_one = { path = "../add_one" }';
  const typed = slipTxt.slice(0, Math.floor(slipTxt.length * slipT));
  // the baker's hand reaches across, stops at the flap, then takes the loaf
  const hx = lerp(70, 300, reach) + hand * 0;
  return (<>
    <H at="expect">Neighbours aren't partners</H>
    <Svg>
      <Fig x={AX + 190} y={FL - 30} s={0.9} color="#4a5a6e" hat="toque" apron hl={[-60, -140]} hr={[hx, -250 - 30 * reach]} o={1} />
      <Bench x={AX} y={FL} w={520} name="adder" />
      <Bench x={OX} y={FL} w={520} name="add_one" />
      <Spike x={AX - 170} y={FL - 240} s={1.1} ss={24} slips={[]} />
      {hand < 1 ? <Loaf x={loafX} y={loafY} s={0.8} pattern="x + 1" ps={40} /> : <Loaf x={AX + 20} y={FL - 240} s={0.8} pattern="x + 1" ps={40} />}
      {/* the slip, written, then pushed onto the spike */}
      {S.on('say', 8) ? (() => {
        const w = slipTxt.length * 22 * 0.6 + 40, sx = AX - 170, sy = lerp(FL - 450, FL - 360, push);
        return <g transform={`translate(${sx},${sy}) rotate(${lerp(0, -3, push)})`}>
          <rect x={-w / 2 + 5} y={-31} width={w} height={60} fill="#000" opacity={0.3} />
          <rect x={-w / 2} y={-36} width={w} height={60} fill={PAPER} />
          <text x={-w / 2 + 20} y={4} fontFamily={mono} fontSize={22} fontWeight={700} fill={INK}>{typed}</text>
          {push > 0.9 ? <circle cx={0} cy={-6} r={5} fill="#b9c1cc" /> : null}
        </g>;
      })() : null}
    </Svg>
    {/* the compiler card, dropping between them like a counter flap */}
    {flap > 0 ? <div style={{position: 'absolute', left: 430, top: 250, transformOrigin: '50% 0', transform: `translateY(${-up * 360}px) scaleY(${flap})`, opacity: 1 - up}}>
      <CompilerMessage text={E0433} x={0} y={0} s={20} at={0} stagger={0} />
      <Illus x={0} y={212} t="output trimmed" />
    </div> : null}
    {S.on('doesnt') ? <Lab x={430} y={196} s={26} c={C.red} o={S.ease('doesnt', 10, 8) * (1 - up)}>never assumed: you have to say so</Lab> : null}
    <TomlCard x={1060} y={226} s={28} at="write" d={34} title="adder/Cargo.toml" code={ADDER_DEP} hl={[{line: 1, at: 'write', d: 44}]} />
    <TerminalCard x={1060} y={430} s={24} at="or" cmd="cargo add add_one" cmdAt="or" title="/projects/adder" lines={[{t: CARGO_ADD, at: 'finds', d: -4}]} />
    {S.on('finds') ? <Lab x={1060} y={604} s={26} c={C.green} o={S.ease('finds', 12, 8)}>(local): the one next door</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 Build and run
export const S0303: React.FC = () => {
  const S = useS();
  const RX = 1330, RW = 440, FL = 990;
  const lo = S.ease('lib', 24, 4), hi = S.ease('prog', 24, 4);
  const swing = S.on('p') ? Math.sin(S.lin('p', 30, 10) * Math.PI * 3) * (1 - S.lin('p', 30, 10)) * 40 + 30 * smooth(S.lin('p', 10, 10)) : 0;
  const take = smooth(S.lin('p', 30, 26));
  const wrap = S.ease('eleven', 14);
  const ax = lerp(RX + RW / 2, RX + RW / 2 - 40, take), ay = lerp(FL - 420, FL - 40, take) - Math.sin(take * Math.PI) * 60;
  return (<>
    <RustCard x={100} y={200} s={22} at="now" title="adder/src/main.rs" code={MAIN_RS} hl={[{line: 4, at: 'now', d: 8, from: 8, to: 29}]} />
    <TerminalCard x={100} y={545} s={22} at="build" title="/projects  (the top folder)" cmd="cargo build" cmdAt="build" lines={[{t: DEP_BUILD[0], at: 'lib'}, {t: DEP_BUILD[1], at: 'prog'}]} rows={3} />
    <TerminalCard x={100} y={762} s={22} at="p" d={-50} title="/projects" cmd="cargo run -p adder" cmdAt={S.at('p', -40)} lines={[{t: RUN_P[0], at: 'p', d: 26}, {t: RUN_P[1], at: 'p', d: 34}, {t: RUN_OUT, at: 'eleven', d: 4, c: C.text}]} />
    <Svg>
      <Rack x={RX} y={FL} w={RW} shelves={[200, 420]} />
      {lo > 0 ? <Loaf x={lerp(RX + RW + 260, RX + RW / 2, lo)} y={FL - 200} s={0.85} o={Math.min(1, lo * 2)} burnt="add_one" ps={30} /> : null}
      {hi > 0 ? <Loaf x={take > 0 ? ax : lerp(RX + RW + 260, RX + RW / 2, hi)} y={take > 0 ? ay : FL - 420} s={0.85} o={Math.min(1, hi * 2)} burnt="adder" ps={30} /> : null}
      {/* shelf labels */}
      {[{t: 'add_one', y: FL - 200, a: 'lib', sw: 0}, {t: 'adder', y: FL - 420, a: 'prog', sw: swing}].map(l => S.on(l.a) ? (
        <g key={l.t} transform={`translate(${RX - 100},${l.y + 10}) rotate(${l.sw})`} opacity={S.ease(l.a, 10)}>
          <line x1={94} y1={-4} x2={0} y2={26} stroke="#d8cfb8" strokeWidth={3} />
          <rect x={-l.t.length * 13 - 14} y={26} width={l.t.length * 26 + 28} height={44} rx={5} fill={PAPER} stroke="#b9ab88" strokeWidth={2} />
          <text x={0} y={58} fontFamily={mono} fontSize={26} fontWeight={700} fill={INK} textAnchor="middle">{l.t}</text>
        </g>
      ) : null)}
    </Svg>
    {S.on('lib') ? <Lab x={RX + RW + 20} y={FL - 230} s={24} c={C.dim} o={S.ease('lib', 12, 10)}>first</Lab> : null}
    {S.on('prog') ? <Lab x={RX + RW + 20} y={FL - 450} s={24} c={C.dim} o={S.ease('prog', 12, 10) * (1 - take)}>then</Lab> : null}
    {S.on('build') ? <Illus x={810} y={716} t="0.00s: yours will differ" o={S.ease('build', 12, 20)} /> : null}
    {wrap > 0 ? <div style={{position: 'absolute', left: 1285, top: 898, width: 450, textAlign: 'center', boxSizing: 'border-box', opacity: wrap, transform: `translateY(${(1 - wrap) * 16}px)`, background: PAPER, color: INK, fontFamily: mono, fontWeight: 700, fontSize: 22, padding: '8px 14px', borderRadius: 4, boxShadow: '0 8px 18px rgba(0,0,0,.45)', whiteSpace: 'nowrap'}}>{RUN_OUT}</div> : null}
  </>);
};
