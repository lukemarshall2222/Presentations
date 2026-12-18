// "Following the pointer".
import React from 'react';
import {lensBlur} from '@remotion/effects/lens-blur';
import {mirror} from '@remotion/effects/mirror';
import {halftone} from '@remotion/effects/halftone';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL, Ring, rnd} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom, paintRust} from '../rustkit';
import {Lab, Illus, Fx, Question, Tick, useGapDim, useAfterGap} from '../motifs';
import {Slot, Block, Line, slotDot, port, OWN, REF} from '../memory';
import {Room, Hand, WRing, Cord, WBox, WoodBlock, Tray, Plaque, Tin, TIN_HOLE, Key, GluePot, Bird, TickG, Tx, ded, lerp, smooth, cl, wob, mono, dk, lt, OAK, OAK_D, OAK_L, CREAM, INK, PAPER, BRASS, BRASS_D, BENCH, SHELF, T1, T2} from '../world';
import {REF_STAR, ASSERT_BARE, E0277, BOX_STAR, BOX_COPY, OUT_COPY, MYBOX, MYBOX_STAR, E0614, DEREF_IMPL, MAIN_DEREF, TRACE_FN, OUT_TRACE, GIVE, E0507_LINE} from '../code';

// ------------------------------------------------------------------ S0401 The star
export const S0401: React.FC = () => {
  const S = useS();
  const f = smooth(S.lin('follow', 56)), R0 = 26, near = R0 * f, far = R0 * (1 - f);
  const A: [number, number] = [600, 800], B: [number, number] = [1440, 440];
  const X = 100, Y = 226, s = 32, g = rustGeom(X, Y, s);
  const pt = (t: number): [number, number] => [lerp(lerp(A[0] + 120, 1240, t), lerp(1240, B[0] - 40, t), t), lerp(lerp(A[1], 800, t), lerp(800, B[1] + 46, t), t)];
  const cord = (t0: number, t1: number) => { const n = 26; const P = Array.from({length: n + 1}, (_, i) => pt(lerp(t0, t1, i / n))); return <g>{P.slice(1).map((p, i) => { const t = lerp(t0, t1, i / n), w = lerp(20, 5, t); return <g key={i}><path d={`M${P[i]} L${p}`} stroke={i % 2 ? '#d8c39a' : '#b59d70'} strokeWidth={w} strokeLinecap="round" /></g>; })}</g>; };
  const L: React.FC<{x: number; y: number; w: number; h: number; r: number; children: React.ReactNode}> = ({x, y, w, h, r, children}) => <Fx x={x} y={y} w={w} h={h} effects={r > 0.4 ? [lensBlur({radius: r, irisShape: 'circle', samples: 180})] : []}><svg width={w} height={h} viewBox={`${x} ${y} ${w} ${h}`} style={{position: 'absolute', left: 0, top: 0}}>{children}</svg></Fx>;
  return (<>
    <Room bench={1300} lx={1440} ly={360} light={1.1} />
    <Svg>
      {/* the bench, seen along its length */}
      <path d="M-60,1140 L-60,1010 L1130,470 L1660,470 L2000,760 L2000,1140 Z" fill="#a8733f" /><path d="M1130,470 L1660,470 L1672,480 L1112,480 Z" fill="#dba873" />
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M${lerp(1150, 1640, i / 10)},478 L${lerp(120, 2500, i / 10)},1140`} stroke="#7c5230" strokeWidth={3} opacity={0.5} />)}
      <path d="M-60,1010 L1130,470" stroke="#dba873" strokeWidth={5} /><path d="M1660,470 L2000,760" stroke="#553619" strokeWidth={8} />
    </Svg>
    <H>Follow the pointer</H>
    {S.on('x') ? <>
      <L x={1300} y={300} w={360} h={330} r={far}>
        <ellipse cx={B[0] + 26} cy={B[1] + 66} rx={104} ry={14} fill="#000" opacity={0.4} /><rect x={B[0] - 62} y={B[1] - 84} width={176} height={150} rx={14} fill="#2b3240" stroke="#8b98b4" strokeWidth={4} /><Tx x={B[0] + 26} y={B[1] + 36} s={130} c={C.gold} m w={800}>5</Tx>
        <Tx x={B[0] + 26} y={B[1] + 122} s={46} m>x</Tx>
      </L>
      <L x={1000} y={380} w={480} h={420} r={lerp(near, far, 0.75) * 0.8}>{cord(0.55, 1)}</L>
      <L x={380} y={560} w={860} h={440} r={near}>
        {cord(0, 0.56)}
        <ellipse cx={A[0]} cy={A[1] + 128} rx={150} ry={22} fill="#000" opacity={0.35} /><circle cx={A[0]} cy={A[1]} r={104} fill="none" stroke={OAK_D} strokeWidth={46} /><circle cx={A[0]} cy={A[1] - 2} r={106} fill="none" stroke={OAK_L} strokeWidth={30} /><path d={`M${A[0] - 88},${A[1] - 62} A106,106 0 0 1 ${A[0] + 30},${A[1] - 104}`} fill="none" stroke="#fff" strokeWidth={9} opacity={0.5} strokeLinecap="round" />
        <Tx x={A[0]} y={A[1] + 24} s={84} m>y</Tx>
      </L></> : null}
    <RustCard x={X} y={Y} s={s} at="now" code={ded(REF_STAR)} lineAt={['x', 'x', 'x', 'star', 'star']} hl={[{line: 4, at: 'star', d: 4, from: 14, to: 15, color: C.gold}]} />
    <Tick x={X + 480} y={g.lineY(3) - 22} at="eqx" d={10} s={40} /><Tick x={X + 480} y={g.lineY(4) - 22} at="eqy" d={10} s={40} />
  </>);
};

// ------------------------------------------------------------------ S0402 Without it
export const S0402: React.FC = () => {
  const S = useS();
  const CXx = 960, beam = 300, PL = 560, PR = 1360, pan = 620;
  const sit = S.sp('leave', 4, {damping: 13}), off = smooth(S.lin('wont', 26, -10)), t = S.f - S.at('wont', 14), rock = t > 0 ? 13 * Math.sin(t / 6) * Math.exp(-t / 110) : 0;
  const X = 90, Y = 226, s = 34, g = rustGeom(X, Y, s), fall = smooth(S.lin('leave', 22, 6));
  const M = msgGeom(380, 742, 24);
  const Pan: React.FC<{x: number}> = ({x}) => <g>
    <path d={`M${x},${beam} L${x - 130},${pan} M${x},${beam} L${x + 130},${pan}`} stroke="#8d7440" strokeWidth={5} /><circle cx={x} cy={beam} r={11} fill={BRASS} />
    <path d={`M${x - 160},${pan - 4} H${x - 46} V${pan + 46} H${x + 46} V${pan - 4} H${x + 160} Q${x + 150},${pan + 84} ${x},${pan + 86} Q${x - 150},${pan + 84} ${x - 160},${pan - 4} Z`} fill={BRASS} /><path d={`M${x - 160},${pan - 4} H${x - 46} v7 H${x - 158} Z M${x + 46},${pan - 4} H${x + 160} v7 H${x + 46} Z`} fill="#f6dc9a" /><path d={`M${x - 150},${pan + 30} Q${x - 120},${pan + 84} ${x},${pan + 86} Q${x + 120},${pan + 84} ${x + 150},${pan + 30} Q${x + 90},${pan + 68} ${x},${pan + 68} Q${x - 90},${pan + 68} ${x - 150},${pan + 30} Z`} fill={BRASS_D} opacity={0.7} /></g>;
  return (<>
    <Room bench={1300} lx={960} ly={330} />
    <H color={C.red}>Leave it out</H>
    <RustCard x={X} y={Y} s={s} at={0} code={ded(ASSERT_BARE)} />
    {fall < 1 ? <div style={{position: 'absolute', left: g.colX(13.3), top: g.lineTop(0) + fall * 190, opacity: 1 - fall, transform: `rotate(${fall * 140}deg)`, fontFamily: mono, fontSize: s, lineHeight: `${g.lh}px`, fontWeight: 700, color: C.gold}}>*</div> : null}
    <Svg>
      {/* a balance whose beam is pinned */}
      <rect x={CXx - 14} y={beam - 40} width={28} height={420} fill={BRASS_D} /><rect x={CXx - 14} y={beam - 40} width={9} height={420} fill={BRASS} /><path d={`M${CXx - 130},${beam + 408} q0,-34 40,-34 h180 q40,0 40,34 Z`} fill={BRASS} />
      <rect x={PL - 30} y={beam - 11} width={PR - PL + 60} height={22} rx={11} fill={BRASS} /><rect x={PL - 30} y={beam - 11} width={PR - PL + 60} height={7} rx={3} fill="#f6dc9a" />
      <rect x={CXx - 46} y={beam - 24} width={92} height={78} rx={10} fill="#5a6270" /><rect x={CXx - 46} y={beam - 24} width={92} height={10} rx={5} fill="#8a93a3" /><path d={`M${CXx - 25},${beam - 24} v-18 a25,25 0 0 1 50,0 v18`} fill="none" stroke="#8a93a3" strokeWidth={11} /><circle cx={CXx} cy={beam + 8} r={9} fill="#1c2028" /><rect x={CXx - 4} y={beam + 8} width={8} height={24} fill="#1c2028" />
      <Pan x={PL} /><Pan x={PR} />
      <g transform={`translate(${PL},${pan + 44 + (1 - sit) * -260})`} opacity={cl(sit * 2)}><WoodBlock x={-44} y={-46} w={88} h={46} d={0} c="#8c5a2f" grain={false} /><WoodBlock x={-76} y={-176} w={152} h={132} d={20} c="#b07a45" grain={false}><Tx x={76} y={104} s={108} c={C.gold} m w={800}>5</Tx></WoodBlock></g>
      <g transform={`translate(${lerp(1700, PR, off) + rock * 1.6},${pan - 66 - (1 - off) * 130}) rotate(${rock})`} opacity={cl(off * 3)}><WRing x={0} y={0} r={62} w={26} /><Tx x={0} y={14} s={44} m>y</Tx></g>
    </Svg>
    <Lab x={PL - 180} y={pan - 206} w={150} s={32} c={C.gold} mono style={{textAlign: 'right'}} o={0}>{''}</Lab>
    <CompilerMessage x={380} y={742} s={24} at="cant" d={-8} text={E0277} />
    {S.on('cant') ? [[28, 9, C.gold], [45, 10, C.blue]].map(([c, w, k]: any) => <div key={c} style={{position: 'absolute', left: M.colX(c + 1), top: M.lineTop(0) + 33, width: w * M.cw * S.ease('cant', 12, 8), height: 4, borderRadius: 2, background: k}} />) : null}
    <Lab x={PL - 350} y={pan - 110} w={180} s={30} center c={C.gold} mono o={S.ease('cant', 12, 14)}>{'{integer}'}</Lab><Lab x={PR + 172} y={pan - 110} w={200} s={30} center c={C.blue} mono o={S.ease('cant', 12, 22)}>{'&{integer}'}</Lab>
    <Lab x={PL - 350} y={pan - 64} w={180} s={30} center c={C.text} o={S.ease('types', 12, 20)}>a number</Lab><Lab x={PR + 172} y={pan - 64} w={200} s={30} center c={C.text} o={S.ease('types', 12)}>an address</Lab>
    <Illus x={380} y={704} t="output trimmed" o={S.ease('cant', 12, 10)} />
    <Svg><TickG x={PL + 130} y={pan - 150} s={1.3} p={S.ease('guess', 10)} /><TickG x={PR + 120} y={pan - 150} s={1.2} cross p={S.ease('guess', 10, 4)} /></Svg>
  </>);
};

// ------------------------------------------------------------------ S0403 Which five? (pause)
const MIRROR_INV = true;
const Pegs: React.FC<{x: number; y: number; w: number; six?: number; c?: string; tag?: string}> = ({x, y, w, six = 0, c = OAK}) => (
  <g transform={`translate(${x},${y})`}><WoodBlock x={0} y={0} w={w} h={w} d={30} c={c} grain={false} />
    {([[0.24, 0.24], [0.76, 0.24], [0.5, 0.5], [0.24, 0.76], [0.76, 0.76]] as number[][]).map(([a, b], i) => <g key={i}><circle cx={a * w + 3} cy={b * w + 5} r={w * 0.1} fill="#000" opacity={0.35} /><circle cx={a * w} cy={b * w} r={w * 0.1} fill={BRASS} /><circle cx={a * w - 4} cy={b * w - 5} r={w * 0.04} fill="#fff0c4" /></g>)}
    {six > 0 ? <g transform={`translate(${(1 - six) * -130},0)`}><circle cx={0.24 * w + 3} cy={0.5 * w + 5} r={w * 0.1} fill="#000" opacity={0.35} /><circle cx={0.24 * w} cy={0.5 * w} r={w * 0.1} fill="#ffe08a" /><circle cx={0.24 * w - 4} cy={0.5 * w - 5} r={w * 0.04} fill="#fff" /></g> : null}</g>
);
export const S0403: React.FC = () => {
  const S = useS(), dim = useGapDim(0), after = useAfterGap();
  const X = 100, Y = 226, s = 30, g = rustGeom(X, Y, s), BT = 700, W = 210, bx = 690, by = BT - W;
  const A = ded(BOX_STAR).split('\n'), turn = S.lin('swap', 10), showB = S.on('under');
  const own = smooth(S.lin('own', 14)), pts = S.ease('points', 14, -4), six = smooth(S.lin('own', 14, 6)), room = after;
  const yb = {x: 1040, y: BT - 112, w: 140, h: 92}, B2 = {x: 1420, y: SHELF - W, w: W, h: W};
  const pre = Math.max(0, 1 - S.ease('under', 10));
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: room}}>{room > 0 ? <><Room bench={BT} store={1} labels={0} lx={700} drawers={false} />
      <svg style={{position: 'absolute', left: -60, top: 0}} width={2040} height={1140} viewBox="-60 0 2040 1140"><rect x={-60} y={BT} width={2040} height={240} fill="#6b4526" /><rect x={-60} y={BT} width={2040} height={5} fill="#dba873" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M-60,${BT + 22 + i * 28} q900,${12 * rnd('m' + i) - 6} 2040,0`} stroke="#573619" strokeWidth={2.5} fill="none" />)}<path d={`M380,${BT} h700 l160,240 h-1020 Z`} fill="#fff" opacity={0.05} /><rect x={-60} y={BT + 240} width={2040} height={60} fill="#4a2e17" /><Plaque x={1435} y={SHELF + 25} t="heap" s={26} /></svg></> : null}</div>
    <H color={C.gold}>Which five?</H>
    {pre > 0 ? <div style={{opacity: pre}}>
      <RustCard x={X} y={Y} s={s} at="same" code={A.map((l, i) => i === 1 ? ' ' : l).join('\n')} w={520} />
      <div style={{position: 'absolute', left: g.colX(0), top: g.lineTop(1), fontFamily: mono, fontSize: s, lineHeight: `${g.lh}px`, whiteSpace: 'pre', transform: `rotateX(${turn < 0.5 ? turn * 180 : (1 - turn) * 180}deg)`}}>{paintRust(turn < 0.5 ? ded(REF_STAR).split('\n')[1] : A[1])}</div>
      <Tick x={X + 450} y={g.lineY(3) - 20} at="swap" d={50} s={36} /><Tick x={X + 450} y={g.lineY(4) - 20} at="swap" d={60} s={36} /></div> : null}
    {showB ? <RustCard x={X} y={Y} s={s} at="under" d={4} code={ded(BOX_COPY)} w={520} lineAt={['x', 'y', undefined, 'add']} /> : null}
    {S.on('under') && S.f < S.at('still') + 20 ? <div style={{opacity: S.ease('under', 10)}}><Illus x={640} y={240} t="for example" /></div> : null}
    <Question at="q" y={700} x={100} w={520}>What's <span style={{fontFamily: mono}}>*y</span>?</Question><Ring x={960} y={720} r={80} />
    {void dim}
    {after > 0 ? <>
      <TerminalCard x={100} y={474} s={26} at="still" d={2} w={520} cmd="" lines={[{t: OUT_COPY, at: 'still', d: 6, c: C.text}]} /><Illus x={100} y={630} t="for example" o={S.ease('still', 10)} />
      {/* one block, seen twice: only the lower half is the mirror's work */}
      {S.on('given') && own < 1 && pts > 0 ? <div style={{position: 'absolute', inset: 0, opacity: 1}}><Fx x={bx - 20} y={BT - 235} w={W + 80} h={470} effects={[mirror({direction: 'vertical', position: 0.5, invert: MIRROR_INV})]}>
        <svg width={W + 80} height={470} viewBox={`${bx - 20} ${BT - 235} ${W + 80} 470`} style={{position: 'absolute', left: 0, top: 0}}><Pegs x={bx} y={by} w={W} /></svg></Fx>
        <div style={{position: 'absolute', left: bx - 24, top: BT, width: W + 90, height: 238, background: `linear-gradient(180deg, rgba(107,69,38,${lerp(1, 0.42, pts * (1 - own))}), rgba(107,69,38,${lerp(1, 0.86, pts * (1 - own))}))`}} /></div> : null}
      <Svg>
        {S.on('given') ? <g opacity={S.ease('given', 12)}><Pegs x={bx} y={by} w={W} six={six} /><rect x={bx} y={BT} width={W} height={5} fill="#000" opacity={0.4} /></g> : null}
        {own > 0 ? <g><g transform={`translate(0,${(1 - own) * -220})`} opacity={cl(own * 2)}><Pegs x={B2.x} y={B2.y} w={W} /></g></g> : null}
        {own > 0 ? <g opacity={own}><Tray {...yb} /><Slot {...yb} name="" ptr /><Tx x={yb.x + 70} y={yb.y - 24} s={40} m>y</Tx><Line from={slotDot(yb)} to={port(B2, 'l')} b={own} /></g> : null}
      </Svg>
      {S.on('given') ? <Lab x={bx + W / 2 - 14} y={by - 84} s={42} mono c={C.text} o={S.ease('given', 12) * (1 - own)}>x</Lab> : null}
      <Lab x={bx - 110} y={BT + 90} s={42} mono c={C.blue} o={pts * (1 - own)}>&amp;x</Lab>
      {own > 0 ? <><Lab x={bx - 40} y={BT + 34} w={W + 80} s={38} center mono c={C.gold} o={six}>x = 6</Lab><Lab x={B2.x - 40} y={B2.y - 74} w={W + 110} s={38} center mono c={C.gold} o={own}>*y = 5</Lab></> : null}
      {S.on('copy') && own < 1 ? <Lab x={B2.x - 190} y={B2.y + 60} w={W + 380} s={34} center c={C.text} o={S.ease('copy', 12) * (1 - S.lin('own', 6))}>the box was given a copy</Lab> : null}
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 A box of our own
export const S0404: React.FC = () => {
  const S = useS();
  const X = 1200, Y = 250, s = 28, g = rustGeom(X, Y, s);
  const out = smooth(S.lin('build', 44, -4)), PX = 690, PY = 330, PW = 400, PH = 430;
  const tuck = smooth(S.lin('heap', 24, 10)), five = {x: 330, y: 330, w: 130, h: 92};
  return (<>
    <Room lx={700} drawers={false} />
    <H>Build one of our own</H>
    <Svg>
      {/* the real one, and its place on the heap */}
      <rect x={250} y={424} width={330} height={12} fill="#b98a5a" /><rect x={250} y={436} width={330} height={20} fill="#85603c" /><path d="M290,456 v40 l16,-40 Z M540,456 v40 l-16,-40 Z" fill="#5d4128" />
      <Tx x={536} y={404} s={24} c={C.dim} ls={2} w={800}>HEAP</Tx>
      <Block {...five} cells={[{t: '5'}]} />
      <WBox x={110} y={748} s={0.92} w={300} h={210} d={150} fit={[1, 1]} o={S.ease(0, 14)} />
      <Line from={[262, 548]} to={port(five, 'l', 0.6)} c1={[-10, -80]} c2={[-80, 0]} b={S.ease('what', 24, 12)} />
      <Plaque x={230} y={BENCH + 62} t="Box" m w={150} />
      {/* the printing frame */}
      <rect x={PX - 46} y={PY - 64} width={PW + 92} height={50} rx={10} fill={OAK_D} /><rect x={PX - 46} y={PY - 64} width={PW + 92} height={12} rx={6} fill={OAK_L} /><circle cx={PX - 60} cy={PY - 39} r={30} fill="#5a6270" /><circle cx={PX + PW + 60} cy={PY - 39} r={30} fill="#5a6270" />
      {[PX - 60, PX + PW + 60].map((x, i) => <g key={x} transform={`rotate(${out * 400},${x},${PY - 39})`}><rect x={x - 5} y={PY - 66} width={10} height={54} rx={5} fill="#8a93a3" /></g>)}
      {[PX - 30, PX + PW + 16].map(x => <rect key={x} x={x} y={PY - 14} width={14} height={BENCH - PY + 14} fill={OAK_D} />)}
    </Svg>
    <div style={{position: 'absolute', left: PX - 14, top: PY - 14, width: PW + 28, height: PH + 44, overflow: 'hidden'}}>
      {out > 0 ? <div style={{position: 'absolute', left: 14, top: (1 - out) * -(PH + 30), width: PW, height: PH}}>
        {S.on('heap') ? <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{null}</svg> : null}
        <div style={{position: 'absolute', inset: 0, background: PAPER, boxShadow: '0 14px 30px rgba(0,0,0,.5)'}} />
        <Fx x={16} y={16} w={PW - 32} h={PH - 110} effects={[halftone({dotSize: 12, dotSpacing: 9, rotation: 22, colorMode: 'source', shape: 'circle'} as any)]}>
          <svg width={PW - 32} height={PH - 110} style={{position: 'absolute', left: 0, top: 0}}><rect width={PW - 32} height={PH - 110} fill="#e9dcb8" /><WBox x={14} y={250} s={0.92} w={250} h={180} d={110} fit={[1, 1]} /></svg></Fx>
        <div style={{position: 'absolute', left: 0, width: PW, top: PH - 78, textAlign: 'center', fontFamily: mono, fontSize: 46, fontWeight: 700, color: INK}}>MyBox</div>
      </div> : null}
    </div>
    <RustCard x={X} y={Y} s={s} at="build" d={30} code={MYBOX} lineAt={[undefined, undefined, 'new', 'new', 'new', 'new', 'new']} hl={[{line: 0, at: 'thing', from: 15, to: 18, out: 'new'}, {line: 4, at: 'new', d: 8, from: 8, to: 16, out: 'heap'}]} />
    {S.on('heap') ? <div style={{position: 'absolute', left: PX + 150, top: lerp(PY - 150, PY + 196, tuck), width: 96, height: 76, borderRadius: 12, background: '#2b3240', border: '3px solid #7b88a3', textAlign: 'center', fontFamily: mono, fontSize: 50, lineHeight: '70px', fontWeight: 700, color: C.gold, opacity: S.ease('heap', 8), clipPath: `inset(${Math.max(0, PY - 14 - lerp(PY - 150, PY + 196, tuck))}px 0 0 0)`}}>5</div> : null}
    {S.on('heap') ? <In at="heap" x={X} y={640} w={620}><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>no line to the heap: the value is inside</div></In> : null}
    <In at="behave" x={X} y={700} w={620}><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.teal}}>it only has to behave like a box</div></In>
  </>);
};

// ------------------------------------------------------------------ S0405 It can't be dereferenced
const TX = 420, FL = 846;
export const S0405: React.FC = () => {
  const S = useS();
  const k = 0.96, key = (ks: [number, number][]) => interpolate(S.f, ks.map(a => a[0]), ks.map(a => a[1]), {...CL, easing: smooth as any});
  const a = S.at('try'), b = S.at('stops');
  const tip = {x: key([[a + 4, 1150], [a + 34, TX + 100], [a + 52, TX + 20], [a + 68, TX + 120], [b - 2 > a + 70 ? b - 2 : a + 70, TX + 70]]), y: key([[a + 4, 420], [a + 34, 560], [a + 52, 640], [a + 68, 690], [b - 2 > a + 70 ? b - 2 : a + 70, 600]])};
  const bump = S.on('stops') ? wob(S.f - b, 8, 7) * 10 : 0, M = 930;
  return (<>
    <Room bench={840} lx={420} ly={240} drawers={false} />
    <H color={C.red}>It can't be dereferenced</H>
    <Svg><Tin x={TX} y={FL} s={k} /><Key x={tip.x + bump} y={tip.y} rot={4} s={0.95} /></Svg>
    <RustCard x={M} y={222} s={28} at="try" code={ded(MYBOX_STAR)} hl={[{line: 3, at: 'try', d: 12, from: 14, to: 16, color: C.gold, out: 'stops'}, {line: 3, at: 'stops', from: 14, to: 16, color: C.red}]} />
    <CompilerMessage x={M} y={464} s={24} at="stops" text={E0614} />
    <Svg>
      <g opacity={S.ease('plain', 12)}><Tx x={M + 60} y={780} s={44} m c={C.text}>&amp;x</Tx><circle cx={M + 120} cy={765} r={9} fill="#16181d" stroke={REF} strokeWidth={4} /><path d={`M${M + 130},765 H${M + 220}`} stroke={REF} strokeWidth={4} /><path d={`M${M + 234},765 l-20,-10 v20 Z`} fill={REF} /><Tx x={M + 268} y={782} s={48} m c={C.gold}>5</Tx><TickG x={M + 330} y={766} s={0.9} p={S.ease('plain', 10, 8)} /></g>
      <g opacity={S.ease('mine', 12)}><Tx x={M + 530} y={780} s={44} m c={C.teal}>MyBox</Tx><path d={`M${M + 620},765 H${M + 700}`} stroke={C.dim} strokeWidth={4} strokeDasharray="10 9" /><Tx x={M + 742} y={784} s={56} c={C.red} w={800}>?</Tx></g>
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0406 Implementing Deref
export const S0406: React.FC = () => {
  const S = useS();
  const k = 0.96, X = 960, Y = 222, s = 28, g = rustGeom(X, Y, s);
  const cut = S.ease('inside', 16, -4), go = smooth(S.lin('now', 22, -6)), turn = 180 * smooth(S.lin('now', 18, 20)), w0 = S.at('pass'), step = smooth(interpolate(S.f, [w0, w0 + 36], [0, 1], CL));
  const tx = TX + step * 70, hx = tx + TIN_HOLE[0] * k, hy = FL + TIN_HOLE[1] * k, ph = step > 0 && step < 1 ? (S.f - w0) / 36 * Math.PI * 4 : undefined;
  const punch = S.on('deref') ? Math.max(0, 1 - (S.f - S.at('deref', 10)) / 10) : 0, dh = S.on('deref', -8) ? smooth(interpolate(S.f, [S.at('deref', -8), S.at('deref', 10), S.at('deref', 16), S.at('deref', 34)], [0, 1, 1, 0], CL)) : 0;
  return (<>
    <Room bench={840} lx={420} ly={240} drawers={false} />
    <H color={C.teal}>Tell Rust how, with <span style={{fontFamily: mono}}>Deref</span></H>
    <Svg>
      <Tin x={tx} y={FL} s={k} plate={S.on('target') ? S.sp('target') : 0} stamp={S.ease('target', 6, 24)} plateText="Target: T" hole={S.on('deref', 10) ? S.sp('deref', 10) : 0} cut={cut} line={S.ease('inside', 22, 8)} walk={ph} />
      {dh > 0 ? <g transform={`translate(${hx + 30 + (1 - dh) * 500},${hy - 6})`}><rect x={0} y={-16} width={170} height={32} rx={6} fill="#8a93a3" /><rect x={0} y={-16} width={170} height={10} rx={5} fill="#c3cad6" /><path d="M6,-16 L-26,-7 V7 L6,16 Z" fill="#c3cad6" /><rect x={168} y={-34} width={28} height={68} rx={7} fill="#5a6270" /><Hand x={110} y={0} rot={0} s={0.85} /></g> : null}
      {punch > 0 && S.on('deref', 10) ? Array.from({length: 9}, (_, i) => { const a = i * 0.7, r = (1 - punch) * 90 + 34; return <circle key={i} cx={hx + Math.cos(a) * r} cy={hy + Math.sin(a) * r} r={4} fill="#ffe08a" opacity={punch} />; }) : null}
      {S.on('now', -6) ? <Key x={hx + (1 - go) * 620} y={hy - (1 - go) * 60} rot={4 + (ph === undefined ? 0 : Math.sin(ph) * 4)} s={0.95} turn={turn} ins={go >= 1 ? 1 : 0} o={cl(go * 6)} /> : null}
    </Svg>
    <RustCard x={X} y={Y} s={s} at="tell" d={20} code={DEREF_IMPL} lineAt={[undefined, 'target', undefined, 'deref', 'inside', 'deref', undefined]} hl={[{line: 1, at: 'target', from: 4, to: 20, out: 'deref'}, {line: 3, at: 'deref', from: 4, to: 12, out: 'inside', color: C.blue}, {line: 3, at: 'inside', from: 23, to: 36, out: 'zero', color: C.blue}, {line: 4, at: 'zero', from: 9, to: 15, out: 'now'}, {line: 4, at: 'zero', d: 60, from: 8, to: 9, out: 'now', color: C.blue}]} />
    <RustCard x={X} y={596} s={s} at="now" code={ded(MAIN_DEREF)} w={520} />
    <Tick x={X + 440} y={rustGeom(X, 596, s).lineY(0) - 20} at="pass" s={38} /><Tick x={X + 440} y={rustGeom(X, 596, s).lineY(1) - 20} at="pass" d={10} s={38} />
  </>);
};

// ------------------------------------------------------------------ S0407 What the star really does
export const S0407: React.FC = () => {
  const S = useS();
  const s = 108, cw = s * 0.6, X0 = 130, rows = [250, 470, 690];
  const op = smooth(S.lin('runs', 26)), call = S.ease('call', 12), ret = smooth(S.lin('call', 24, 26)), cl2 = smooth(S.lin('plain', 22, 4)), num = S.ease('number', 12);
  // second run, in step with the terminal
  const P = S.at('print'), re1 = interpolate(S.f, [P + 24, P + 30, P + 42, P + 50], [0, 1, 1, 0], CL), re2 = interpolate(S.f, [P + 40, P + 46, P + 60, P + 68], [0, 1, 1, 0.4], CL);
  const Ch: React.FC<{x: number; y: number; t: string; c?: string; o?: number; sc?: number}> = ({x, y, t, c = C.text, o = 1, sc = 1}) => <div style={{position: 'absolute', left: x, top: y, fontFamily: mono, fontSize: s, lineHeight: `${s * 1.3}px`, fontWeight: 700, whiteSpace: 'pre', color: c, opacity: o, transform: `scale(${sc})`, transformOrigin: '0 50%'}}>{t}</div>;
  const y0 = rows[0], lit = Math.max(call * (1 - 0.6 * ret), re1);
  return (<>
    <H>What the star really does</H>
    {lit > 0 ? <div style={{position: 'absolute', left: X0 + cw * 2 - 10, top: y0 + 6, width: cw * 9 + 20, height: s * 1.3 - 12, borderRadius: 16, background: rgba(C.blue, 0.2 * lit), border: `3px solid ${rgba(C.blue, 0.8 * lit)}`}} /> : null}
    <Ch x={X0} y={y0} t="*" c={C.gold} /><Ch x={X0 + cw * (1 + op)} y={y0} t="y" />
    <Ch x={X0 + cw} y={y0 - (1 - op) * 60} t="(" c={C.slate} o={op} /><Ch x={X0 + cw * 3} y={y0 + (1 - op) * 60} t=".deref()" c={C.blue} o={op} /><Ch x={X0 + cw * 11} y={y0 - (1 - op) * 60} t=")" c={C.slate} o={op} />
    {ret > 0 ? <><Ch x={X0} y={lerp(y0, rows[1], ret)} t="*" c={C.gold} /><Ch x={lerp(X0 + cw * 3, X0 + cw, ret)} y={lerp(y0, rows[1], ret)} t="&5" c={C.blue} o={cl(ret * 1.6)} /></> : null}
    {cl2 > 0 ? <><Ch x={lerp(X0 + cw * 2, X0, cl2)} y={lerp(rows[1], rows[2], cl2)} t="5" c={C.gold} />{cl2 < 1 ? <><Ch x={lerp(X0, X0 + cw * 0.5, cl2)} y={lerp(rows[1], rows[2], cl2)} t="*" c={C.gold} o={1 - cl2} /><Ch x={lerp(X0 + cw, X0 + cw * 0.6, cl2)} y={lerp(rows[1], rows[2], cl2)} t="&" c={C.blue} o={1 - cl2} /></> : null}</> : null}
    {Math.max(num * (1 - S.lin('print', 20)), re2) > 0 ? <div style={{position: 'absolute', left: X0 - 16, top: rows[2] + 4, width: cw + 32, height: s * 1.3 - 8, borderRadius: 16, border: `4px solid ${C.gold}`, opacity: Math.max(num * (1 - S.lin('print', 20)), re2)}} /> : null}
    <Lab x={X0 + cw * 3 + 60} y={rows[1] + 46} s={34} c={C.dim} o={S.ease('call', 12, 46)}>what <span style={{fontFamily: mono, color: C.blue}}>deref</span> hands back: a plain reference</Lab>
    <Lab x={X0 + cw + 90} y={rows[2] + 46} s={34} c={C.dim} o={S.ease('plain', 12, 24)}>one ordinary star follows it</Lab>
    <Lab x={X0} y={880} s={34} c={C.text} o={S.ease('once', 12)}>one star, one call to <span style={{fontFamily: mono, color: C.blue}}>deref</span></Lab>
    {S.on('print') ? <>
      <RustCard x={1120} y={232} s={26} at="print" code={ded(TRACE_FN)} hl={[{line: 1, at: 'print', d: 12, from: 4, to: 28}]} />
      <TerminalCard x={1120} y={590} s={28} w={540} at="print" d={14} cmdAt={S.at('print', 16)} lines={[{t: OUT_TRACE.split('\n')[0], at: 'print', d: 26, c: C.blue}, {t: OUT_TRACE.split('\n')[1], at: 'print', d: 42, c: C.gold}]} /><Illus x={1120} y={800} t="for example" o={S.ease('print', 12, 14)} /></> : null}
  </>);
};

// ------------------------------------------------------------------ S0408 Why a reference?
export const S0408: React.FC = () => {
  const S = useS();
  const X0 = 300, W = 440, H0 = 380, top = BENCH + 6 - H0;
  const reach = smooth(S.lin('take', 26, -10)), let1 = smooth(S.lin('lends', 18, -6)), pulling = reach >= 1 && let1 <= 0;
  const t = S.f - S.at('take', 16), strain = pulling ? smooth(t / 14) * (0.75 + 0.25 * Math.sin(t / 5)) : 0, back = S.on('lends', -6) ? wob(S.f - S.at('lends', -6), 10, 8) * 0.6 : 0, sk = strain * 4.5 - back * 2.5, jit = strain * Math.sin(S.f * 1.7) * 1.4;
  const hx = lerp(lerp(1500, 668, reach), 1010, let1) + strain * 10, hy = lerp(lerp(560, 606, reach), 640, let1);
  const tilt = strain * 5;
  return (<>
    <Room bench={BENCH} lx={560} ly={220} drawers={false} />
    <H>Why not hand over the value?</H>
    <Svg>
      <GluePot x={160} y={BENCH + 8} s={1.05} />
      <g transform={`translate(${X0 + jit},${BENCH + 6}) skewX(${-sk})`}>
        {/* the box, its front open, screwed to the bench */}
        <path d={`M0,${-H0} l46,-34 h${W} l-46,34 Z`} fill={OAK_L} /><path d={`M${W},${-H0} l46,-34 v${H0} l-46,34 Z`} fill={dk(OAK, 0.4)} /><rect x={0} y={-H0} width={W} height={H0} fill={OAK} /><rect x={32} y={-H0 + 32} width={W - 64} height={H0 - 64} fill="#1b1310" /><path d={`M32,${-H0 + 32} h${W - 64} v22 h${-W + 86} v${H0 - 86} h-22 Z`} fill="#000" opacity={0.5} />
        <rect x={32} y={-54} width={W - 64} height={22} fill={OAK_D} /><rect x={0} y={-H0} width={W} height={5} fill="#fff" opacity={0.2} />
        {[-14, W - 30].map(x => <g key={x}><path d={`M${x},0 v-54 h44 v54 h24 v-14 h-92 v14 Z`} fill="#8a93a3" /><circle cx={x + 22} cy={-36} r={7} fill="#3d4450" /></g>)}
        <Bird x={W / 2 - 4} y={-52} s={1.18} rot={tilt} />
        <path d={`M${W / 2 - 56},-52 q10,-26 40,-20 q36,-12 56,6 q14,6 10,14 Z`} fill="#e0ac45" /><path d={`M${W / 2 - 40},-58 q16,-12 34,-6`} stroke="#fff0c4" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
      {S.on('lends') ? <Line from={[hx - 40, hy + 8]} to={[X0 + 400, 620]} kind="ref" b={S.ease('lends', 22, 8)} c1={[-90, 20]} c2={[90, 0]} /> : null}
      {reach > 0 ? <Hand x={hx} y={hy} rot={-4} s={0.9} open={let1} /> : null}
    </Svg>
    <Lab x={X0 + 120} y={BENCH + 40} w={220} center s={32} c={C.gold} o={S.ease('ask', 12, 20)}>owned</Lab>
    <RustCard x={960} y={222} s={30} at="ask" d={30} code={ded(GIVE)} hl={[{line: 1, at: 'take', from: 4, to: 10, out: 'lends', color: C.red}]} /><Illus x={1500} y={232} t="for example" o={S.ease('ask', 12, 34)} />
    <CompilerMessage x={800} y={434} s={22} at="wont" d={-6} text={E0507_LINE} />
    <Lab x={900} y={720} s={34} c={C.blue} o={S.ease('lends', 12, 18)}>a reference, lent</Lab>
    {S.on('rest') ? <Lab x={1210} y={720} s={34} c={C.text} o={S.ease('rest', 10)}>+ a plain <span style={{fontFamily: mono, color: C.gold, fontSize: 42}}>*</span></Lab> : null}
  </>);
};
