// "Match guards".
import React from 'react';
import Matter from 'matter-js';
import {C, FONT, H, Svg, useS, rgba, Ring} from '../kit';
import {TerminalCard, CompilerMessage, paintRust, ADV, LH} from '../rustkit';
import {Illus, Lab, Question, useGapDim} from '../motifs';
import {CodeLines, cl01, lerp, smooth, mix, mono, colX, rowY} from '../world';
import {useBaked, withSeed} from '../gallery';
import {GUARD, GUARD_OUT, GUARD_ODD_OUT, GUARD_IFLET, GUARD_NONEX, E0004, E0004_NOTE, SHADOW_ARM, GUARD_SHADOW, GUARD_SHADOW_OUT, GUARD_TEN_OUT, GUARD_OR, GUARD_OR_OUT, OR_RIGHT, OR_WRONG} from '../code';

// ------------------------------------------------------------------ S0401 An extra condition
// Matter.js: a ball rolls down a rail and drops onto a plank on a pivot. The plank is static and turned by the
// script: if the guard is true it tips forward and the ball rolls off into the first arm's bin; if not it stays
// locked, tilted back, and the ball rolls back off its left end to the next shelf. Which arm each ball ends in is
// what the match computes (4 is even, 5 is odd); the physics is for looks. One bake per ball, looked up by frame.
const D = Math.PI / 180;
const G = {r: 26, rail: [1150, 280, 1430, 340], pivot: [1560, 470], plen: 340, rest: -10, tip: 16, bin: {x0: 1745, x1: 1840, y: 580}, s2: {x0: 1190, x1: 1620, y: 700}, s3: {x0: 1190, x1: 1840, y: 880}};
const SPAWN = [1178, G.rail[1] - G.r - 4], V0 = 4, NB = 230;
type Roll = {pos: Float32Array; ang: Float32Array; check: number};
const bakeBall = async (guard: boolean): Promise<Roll> => withSeed('s0401' + guard, () => {
  const {Engine, Bodies, Body, Composite} = Matter;
  const e = Engine.create(); e.gravity.y = 1;
  const st = {isStatic: true, friction: 0.05, restitution: 0.05};
  const seg = (x0: number, y0: number, x1: number, y1: number, th = 14) => Bodies.rectangle((x0 + x1) / 2, (y0 + y1) / 2 + th / 2, Math.hypot(x1 - x0, y1 - y0), th, {...st, angle: Math.atan2(y1 - y0, x1 - x0)});
  const plank = Bodies.rectangle(G.pivot[0], G.pivot[1], G.plen, 14, {...st, angle: G.rest * D});
  const ball = Bodies.circle(SPAWN[0], SPAWN[1], G.r, {friction: 0.02, frictionAir: 0.002, restitution: 0.15, density: 0.002});
  Body.setVelocity(ball, {x: V0, y: 0});
  Composite.add(e.world, [seg(G.rail[0], G.rail[1], G.rail[2], G.rail[3]), plank, seg(G.bin.x0, G.bin.y, G.bin.x1, G.bin.y), seg(G.bin.x1, G.bin.y - 90, G.bin.x1, G.bin.y),
    seg(G.s2.x0, G.s2.y - 6, G.s2.x1, G.s2.y), seg(G.s2.x0 - 7, G.s2.y - 90, G.s2.x0 - 7, G.s2.y), ball]);
  const pos = new Float32Array(NB * 3), ang = new Float32Array(NB);
  let a = G.rest, land = -1, check = -1;
  for (let k = 0; k < NB; k++) {
    if (land < 0 && ball.position.x > 1440 && ball.position.y > 380) land = k;
    if (check < 0 && land >= 0 && k >= land + 3) check = k;
    if (guard && check >= 0) a = G.rest + (G.tip - G.rest) * smooth((k - check) / 8);
    Body.setAngle(plank, a * D);
    pos[k * 3] = ball.position.x; pos[k * 3 + 1] = ball.position.y; pos[k * 3 + 2] = ball.angle; ang[k] = a;
    for (let i = 0; i < 2; i++) Engine.update(e, 1000 / 60);
  }
  Composite.clear(e.world, false); Engine.clear(e);
  return Promise.resolve({pos, ang, check});
});
const Ball: React.FC<{x: number; y: number; a: number; v: string; tag: number}> = ({x, y, a, v, tag}) => (
  <g>
    <g transform={`translate(${x},${y}) rotate(${a / D})`}>
      <circle r={G.r} fill={C.gold} stroke="#8a5a12" strokeWidth={3} />
      <path d={`M${-G.r * 0.55},${-G.r * 0.55} A${G.r * 0.8},${G.r * 0.8} 0 0 1 ${G.r * 0.55},${-G.r * 0.55}`} fill="none" stroke="#fff3d6" strokeWidth={3} opacity={0.6} />
      <text y={11} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={30} fill="#2e1d04">{v}</text>
    </g>
    {tag > 0 ? <g opacity={tag}><rect x={x - 62} y={y - G.r - 50} width={124} height={38} rx={9} fill={C.panel2} stroke={C.gold} strokeWidth={2} />
      <text x={x} y={y - G.r - 23} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={24} fill={C.gold}>Some({v})</text></g> : null}
  </g>
);
const GL = GUARD.split('\n');
export const S0401: React.FC = () => {
  const S = useS();
  const B4 = useBaked('s0401-even', () => bakeBall(true));
  const B5 = useBaked('s0401-odd', () => bakeBall(false));
  if (!B4 || !B5) return null;
  const a4 = S.at('is') - B4.check, a5 = S.at('false') - B5.check;
  const k4 = Math.max(0, Math.min(NB - 1, S.f - a4)), k5 = Math.max(0, Math.min(NB - 1, S.f - a5));
  const ball5 = S.on('five');
  // the plank: ball 4's bake, then reset (kinematically) to rest for ball 5, then ball 5's bake (locked at rest)
  const reset = smooth(S.lin('five', 16));
  const plankA = !ball5 ? B4.ang[k4] : lerp(B4.ang[NB - 1], G.rest, reset);
  const lockO = !ball5 ? 1 - smooth(cl01((S.f - a4 - B4.check) / 6)) : reset;
  const guardC = S.f >= a5 + B5.check ? C.red : S.f >= a4 + B4.check && !ball5 ? C.green : null;
  const guardLit = guardC === C.red ? 1 - 0.6 * S.lin('belong', 12) : guardC === C.green ? 1 : 0;
  const sceneO = S.ease('even', 14);
  const [px, py] = G.pivot;
  const rad = plankA * D, hx = Math.cos(rad) * G.plen / 2, hy = Math.sin(rad) * G.plen / 2;
  const rightEnd = [px + Math.cos(G.rest * D) * G.plen / 2, py + Math.sin(G.rest * D) * G.plen / 2];
  const box = (line: number, from: number, to: number, o: number, color: string) => ({line, from, to, o, color});
  return (<>
    <H at="some">An extra condition</H>
    <CodeLines x={80} y={200} s={24} lines={GL} o={S.ease('some', 12)}
      boxes={[box(1, 12, 25, S.ease('word', 10) * (1 - S.lin('chosen', 8)), C.green), box(1, 4, 25, S.ease('chosen', 10) * (1 - S.lin('names', 8)) + S.ease('four', 10) * (1 - S.lin('five', 8)), C.gold),
        box(1, 9, 10, S.ease('names', 10) * (1 - S.lin('four', 8)), C.gold), box(1, 15, 16, S.ease('names', 10, 6) * (1 - S.lin('four', 8)), C.gold),
        box(2, 4, 11, S.ease('next', 10) * (1 - S.lin('belong', 8)), C.violet), box(0, 0, 5, S.ease('belong', 10) * (1 - S.lin('iflet', 8)), C.teal)]} />
    <TerminalCard x={80} y={470} s={26} at="p4" cmdAt={S.at('p4', -30)} lines={[{t: GUARD_OUT[0], at: 'p4', d: 4}, {t: GUARD_ODD_OUT[0], at: 'p5', d: 4}]} />
    <Illus x={80 + 400} y={618} t="for example" o={S.ease('p5', 10, 4)} />
    <CodeLines x={80} y={760} s={26} lines={[GUARD_IFLET]} o={S.ease('iflet', 12)} boxes={[box(0, 20, 22, S.ease('and', 10), C.teal)]} />
    <Illus x={80 + 666} y={786} t="for example" o={S.ease('iflet', 12)} />
    <Svg style={{opacity: sceneO}}>
      {/* the rail, the bin of the first arm, the second shelf and the third */}
      <path d={`M${G.rail[0]},${G.rail[1] + 7} L${G.rail[2]},${G.rail[3] + 7}`} stroke="#8c97ad" strokeWidth={14} strokeLinecap="round" />
      <path d={`M${G.bin.x0},${G.bin.y + 7} H${G.bin.x1} V${G.bin.y - 90}`} fill="none" stroke="#8c97ad" strokeWidth={14} strokeLinejoin="round" />
      <path d={`M${G.s2.x0 - 7},${G.s2.y - 90} V${G.s2.y + 1} L${G.s2.x1},${G.s2.y + 7}`} fill="none" stroke="#8c97ad" strokeWidth={14} strokeLinejoin="round" />
      <path d={`M${G.s3.x0},${G.s3.y} H${G.s3.x1}`} stroke="#8c97ad" strokeWidth={14} strokeLinecap="round" />
      {/* the pivot and its lock */}
      <path d={`M${px},${py + 8} L${px - 34},${py + 82} H${px + 34} Z`} fill="#3a4250" stroke={guardC ?? '#8c97ad'} strokeWidth={3} />
      {lockO > 0 ? <rect x={rightEnd[0] - 22} y={rightEnd[1] + 10 + (1 - lockO) * 30} width={30} height={36} rx={5} fill="#5b6372" stroke="#8c97ad" strokeWidth={2} opacity={lockO} /> : null}
      <line x1={px - hx} y1={py - hy} x2={px + hx} y2={py + hy} stroke="#b9a37a" strokeWidth={14} strokeLinecap="round" />
      <circle cx={px} cy={py} r={9} fill="#2a2f3a" stroke="#8c97ad" strokeWidth={3} />
      {/* the balls */}
      {S.on('four') ? <Ball x={B4.pos[k4 * 3]} y={B4.pos[k4 * 3 + 1]} a={B4.pos[k4 * 3 + 2]} v="4" tag={S.ease('four', 8) * (1 - cl01((S.f - a4) / 8))} /> : null}
      {ball5 ? <Ball x={B5.pos[k5 * 3]} y={B5.pos[k5 * 3 + 1]} a={B5.pos[k5 * 3 + 2]} v="5" tag={S.ease('five', 8) * (1 - cl01((S.f - a5) / 8))} /> : null}
    </Svg>
    {/* each shelf's pattern on its edge; the guard on the pivot */}
    <div style={{opacity: sceneO}}>
      <Lab x={(G.bin.x0 + G.bin.x1) / 2 - 80} w={160} center y={G.bin.y + 22} s={26} mono c={C.text}>Some(x)</Lab>
      <Lab x={G.s2.x0 + 80} y={G.s2.y + 22} s={26} mono c={C.text}>Some(x)</Lab>
      <Lab x={G.s3.x0 + 220} y={G.s3.y + 16} s={26} mono c={C.text}>None</Lab>
      <div style={{position: 'absolute', left: px - 110, top: py + 92, width: 220, textAlign: 'center', fontFamily: mono, fontSize: 26, fontWeight: 700, whiteSpace: 'pre', opacity: S.ease('guard', 12),
        color: guardC ?? C.text, borderRadius: 10, padding: '2px 0', background: guardC ? rgba(guardC, 0.16 * guardLit) : 'transparent', border: `2px solid ${guardC ? rgba(guardC, 0.8 * guardLit) : 'transparent'}`}}>if x % 2 == 0</div>
    </div>
  </>);
};

// ------------------------------------------------------------------ S0402 What the compiler can't see
const NX = GUARD_NONEX.split('\n');
const ARMS_X = [NX[1].trim(), NX[2].trim(), NX[3].trim()];
const BX0 = 120, BX1 = 1800, BSPLIT = 1440, BY = 560, BH = 110;
const VALS = Array.from({length: 17}, (_, i) => i - 8);
export const S0402: React.FC = () => {
  const S = useS();
  const AS = 26, AY = (i: number) => 200 + i * 96;
  const cardO = [S.ease('checks', 12), S.ease('odd', 12), S.ease('none', 12)];
  const cover = (i: number) => (i === 0 ? S.ease('inside', 12) : S.ease('odd', 12, 10)) * (1 - S.lin('end', 10));
  const shade = [S.ease('you', 14), S.ease('you', 14, 10), S.ease('none', 12, 8)];
  const says = S.ease('says', 14);
  const fixed = S.ease('end', 14, 6);
  const colW = (BSPLIT - BX0 - 40) / VALS.length;
  const colX0 = (i: number) => BX0 + 20 + i * colW;
  return (<>
    <H at="cover">What the compiler can't see</H>
    {ARMS_X.map((t, i) => <React.Fragment key={i}>
      <CodeLines x={80} y={AY(i)} s={AS} lines={[i === 1 && fixed > 0.5 ? t : t]} o={cardO[i]} border={[C.gold, C.violet, C.teal][i]} />
      {i < 2 && cover(i) > 0 ? <div style={{position: 'absolute', left: colX(80, AS, 8) - 6, top: AY(i) + 22, width: 14 * AS * ADV + 12, height: AS * LH, borderRadius: 8, background: rgba('#1b1f27', 0.78 * cover(i)), border: `2px dashed ${rgba(C.slate, 0.8 * cover(i))}`}} /> : null}
      {i === 1 && fixed > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}><path d={`M${colX(80, AS, 8)},${rowY(AY(i), AS, 0)} H${colX(80, AS, 8) + 14 * AS * ADV * fixed}`} stroke={C.green} strokeWidth={4} /></svg> : null}
    </React.Fragment>)}
    <Illus x={80 + 1060} y={AY(0) + 26} t="for example" o={cardO[1]} />
    {/* every value of Option<i32>: a Some half (a few of its values shown) and a None half */}
    <Svg style={{opacity: S.ease('cover', 14)}}>
      <rect x={BX0} y={BY} width={BSPLIT - BX0} height={BH} rx={16} fill={mix('#232936', C.red, 0.35 * says * (1 - fixed))} stroke={says > 0 && fixed < 1 ? C.red : '#5b6372'} strokeWidth={3} />
      <rect x={BSPLIT + 16} y={BY} width={BX1 - BSPLIT - 16} height={BH} rx={16} fill={mix('#232936', C.teal, 0.55 * shade[2])} stroke={shade[2] > 0 ? C.teal : '#5b6372'} strokeWidth={3} />
      {VALS.map((v, i) => { const even = v % 2 === 0, o = even ? shade[0] : shade[1], col = even ? C.gold : C.violet;
        const fill = o * (1 - says) * (1 - fixed);
        return <g key={v}>
          {o > 0 ? <rect x={colX0(i) + 3} y={BY + 12} width={colW - 6} height={BH - 24} rx={8} fill={rgba(col, 0.55 * fill)} stroke={col} strokeWidth={2.5} strokeDasharray={says > 0 ? '7 6' : undefined} opacity={Math.max(fill, says * o) * (1 - fixed)} /> : null}
          {fixed > 0 ? <rect x={colX0(i) + 3} y={BY + 12} width={colW - 6} height={BH - 24} rx={8} fill={rgba(C.green, 0.45 * fixed)} /> : null}
          <text x={colX0(i) + colW / 2} y={BY + BH / 2 + 10} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill={C.text}>{v}</text>
        </g>; })}
      <text x={BX0 + 4} y={BY - 16} fontFamily={mono} fontWeight={700} fontSize={26} fill={C.dim}>Some(…)</text>
      <text x={BSPLIT + 16 + (BX1 - BSPLIT - 16) / 2} y={BY + BH / 2 + 12} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={32} fill={C.text}>None</text>
    </Svg>
    {says > 0 ? <Lab x={BSPLIT - 380} y={BY - 48} w={360} s={28} c={C.red} o={says * (1 - fixed)} style={{textAlign: 'right'}}>Some(_) not covered</Lab> : null}
    <CompilerMessage text={E0004} x={80} y={770} s={22} at="says" d={10} />
    <Illus x={80 + 851 + 20} y={776} t="output trimmed" o={S.ease('says', 10, 10)} />
    <CompilerMessage text={E0004_NOTE} x={BX0} y={BY + BH + 8} s={22} at="note" card={false} />
  </>);
};

// ------------------------------------------------------------------ S0403 The outer y, at last
const GS = GUARD_SHADOW.split('\n');
const WS = 30, WX = 80, WY = 200;
export const S0403: React.FC = () => {
  const S = useS();
  const guarded = S.on('guard');
  const lines = GS.map((l, i) => i === 5 && !guarded ? '    ' + SHADOW_ARM : l);
  const g = (c: number) => colX(WX, WS, c), r = (i: number) => rowY(WY, WS, i);
  const wallO = S.ease('always', 14);
  const top = (i: number) => WY + 22 + i * WS * LH, XM = g(0) - 20;
  const wx0 = g(0) - 8, wx1 = g(56) + 8, wy0 = r(3) - WS * LH / 2 - 8, wy1 = r(7) + WS * LH / 2 + 8;
  const newY = S.ease('new', 12) * (1 - S.lin('guard', 10));
  const thread = smooth(S.lin('outer', 22));
  // the thread: from the guard's y (line 5, col 15) out through the wall to the outer y (line 1, col 4)
  // it runs in the gaps between lines: up to the gap above line 5, left out through the wall, up the margin, in to y
  const pathD = `M${g(15.5)},${top(5) + 4} V${top(5)} H${XM} V${top(2)} H${g(4.5)} V${top(2) - 4}`;
  const ten = S.on('ten');
  const nLen = lerp(5, 10, smooth(S.lin('ten', 16))) * 36, yLen = 10 * 36;
  const RX = 1260, RY = 300;
  const verdict = S.on('false') ? (ten ? (S.on('ten', 18) ? 'eq' : null) : 'ne') : null;
  return (<>
    <H at="names">The outer y, at last</H>
    <CodeLines x={WX} y={WY} s={WS} w={1062} lines={lines} o={S.ease('names', 12)}
      boxes={[{line: 5, from: 4, to: 11, o: S.ease('cant', 10) * (1 - S.lin('guard', 8)), color: C.violet}, {line: 1, from: 4, to: 5, o: S.ease('cant', 10) * (1 - S.lin('guard', 8)) + thread, color: C.teal},
        {line: 5, from: 9, to: 10, o: S.ease('makes', 10), color: C.violet}, {line: 5, from: 15, to: 16, o: S.ease('outer', 10), color: C.teal},
        {line: 5, from: 4, to: 21, o: verdict === 'ne' ? 1 - S.lin('ten', 10) : 0, color: C.red, dash: true, fill: 0.04}, {line: 6, from: 4, to: 5, o: S.ease('prints', 10) * (1 - S.lin('ten', 10)), color: C.gold},
        {line: 5, from: 4, to: 21, o: verdict === 'eq' ? 1 : 0, color: C.green}]} />
    <Illus x={WX} y={612} t="for example" o={ten ? 1 : 0} />
    <Svg>
      {/* the match's wall */}
      {wallO > 0 ? <g opacity={wallO}>
        <rect x={wx0} y={wy0} width={wx1 - wx0} height={wy1 - wy0} rx={14} fill="none" stroke={C.orange} strokeWidth={7} strokeDasharray={thread > 0 ? '200 0' : undefined} />
        {Array.from({length: 22}, (_, i) => <line key={i} x1={wx0 + 30 + i * ((wx1 - wx0 - 60) / 21)} y1={wy0 - 4} x2={wx0 + 30 + i * ((wx1 - wx0 - 60) / 21)} y2={wy0 + 4} stroke="#16181d" strokeWidth={3} />)}
      </g> : null}
      {/* the new y inside, which nothing connects to the outer one */}
      {newY > 0 ? <g opacity={newY}>
        <path d={`M${g(9.5)},${top(5) + 4} V${top(5)} H${g(1.6)}`} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="6 8" />
        <g transform={`translate(${g(0.9)},${top(5)})`} stroke={C.red} strokeWidth={5} strokeLinecap="round"><path d="M-9,-9 L9,9 M9,-9 L-9,9" /></g>
      </g> : null}
      {thread > 0 ? <path d={pathD} fill="none" stroke={C.teal} strokeWidth={4} pathLength={1} strokeDasharray={`${thread} 1`} /> : null}
      {/* the two values, as rods: n above, y below */}
      {S.on('five') ? <g opacity={S.ease('five', 12)}>
        <text x={RX - 20} y={RY + 22} textAnchor="end" fontFamily={mono} fontWeight={700} fontSize={32} fill={C.violet}>n</text>
        <rect x={RX} y={RY} width={nLen} height={30} rx={8} fill={C.gold} stroke="#8a5a12" strokeWidth={2} />
        <text x={RX + nLen + 14} y={RY + 25} fontFamily={mono} fontWeight={700} fontSize={30} fill={C.gold}>{ten ? (nLen >= 359 ? '10' : '…') : '5'}</text>
        <text x={RX - 20} y={RY + 92} textAnchor="end" fontFamily={mono} fontWeight={700} fontSize={32} fill={C.teal}>y</text>
        <rect x={RX} y={RY + 70} width={yLen} height={30} rx={8} fill={C.gold} stroke="#8a5a12" strokeWidth={2} />
        <text x={RX + yLen + 14} y={RY + 95} fontFamily={mono} fontWeight={700} fontSize={30} fill={C.gold}>10</text>
        <line x1={RX + yLen} y1={RY - 16} x2={RX + yLen} y2={RY + 116} stroke={C.slate} strokeWidth={2} strokeDasharray="5 6" />
        {verdict ? <text x={RX + 210} y={RY + 170} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={verdict === 'eq' ? C.green : C.red}>{verdict === 'eq' ? 'n == y: taken' : 'n != y: skipped'}</text> : null}
      </g> : null}
    </Svg>
    <div style={{opacity: 1 - 0.6 * S.lin('ten', 10)}}><TerminalCard x={1250} y={520} s={26} at="prints" cmdAt={S.at('prints', -30)} lines={GUARD_SHADOW_OUT.map((t, i) => ({t, at: 'prints', d: 4 + i * 6}))} /></div>
    <TerminalCard x={1250} y={776} s={26} at="matched" cmdAt={S.at('matched', -30)} lines={GUARD_TEN_OUT.map((t, i) => ({t, at: 'matched', d: 4 + i * 6}))} />
    <Illus x={1250 + 400} y={738} t="for example" o={S.ease('matched', 10)} />
  </>);
};

// ------------------------------------------------------------------ S0404 Four, five or six, if y (pause beat)
const OL = GUARD_OR.split('\n');
const DS = 64, DCW = DS * ADV, DX = 1080, DY = 330;      // the diagram: "4 | 5 | 6" drawn large
export const S0404: React.FC = () => {
  const S = useS();
  const gd = useGapDim(0.4);
  const whole = smooth(S.lin('whole', 18)), alone = Math.min(1, S.ease('alone', 14) * (1 - S.lin('four', 14)) + S.ease('had', 14));
  const lit4 = S.ease('four', 10), red = S.ease('false', 10);
  const dO = S.ease('no', 12, 10);
  const mid = DX + 4.5 * DCW, by = DY + DS * 0.9;
  const chip = (cx: number, y: number, col: string, o: number, dash = false) => <div style={{position: 'absolute', left: cx - 74, top: y, width: 148, height: 54, lineHeight: '50px', textAlign: 'center', fontFamily: mono, fontSize: 34, fontWeight: 700, color: col, border: `3px ${dash ? 'dashed' : 'solid'} ${col}`, borderRadius: 12, background: rgba(col, 0.1), opacity: o, boxSizing: 'border-box'}}>if y</div>;
  return (<>
    <H at="more">Four, five or six, if y</H>
    <CodeLines x={80} y={210} s={34} lines={OL} o={S.ease('more', 12)}
      boxes={[{line: 0, from: 8, to: 9, o: S.ease('xy', 10) * (1 - S.lin('first', 8)) + lit4 * 0.9, color: C.gold}, {line: 1, from: 8, to: 13, o: S.ease('xy', 10, 10) * (1 - S.lin('first', 8)) + red * 0.9, color: C.red},
        {line: 4, from: 4, to: 18, o: S.ease('first', 10) * (1 - S.lin('second', 8)), color: C.teal}, {line: 5, from: 4, to: 5, o: S.ease('second', 10) * (1 - S.lin('ask', 8)), color: C.teal}]} />
    <Question at="ask" x={1000} y={250} w={760}>
      <div style={{fontSize: 38}}>What does it print?</div>
    </Question>
    <Ring x={1380} y={520} />
    <TerminalCard x={80} y={630} s={30} at="no" cmdAt={S.at('no', -30)} lines={[{t: GUARD_OR_OUT[0], at: 'no', d: 4}]} />
    {/* the diagram */}
    {dO > 0 ? <div style={{opacity: dO * gd}}>
      <div style={{position: 'absolute', left: DX, top: DY - DS * 0.75, height: DS * 1.5, lineHeight: `${DS * 1.5}px`, fontFamily: mono, fontSize: DS, fontWeight: 700, whiteSpace: 'pre', color: C.gold, opacity: 1 - 0.45 * red}}>
        <span style={{background: lit4 > 0 ? rgba(C.gold, 0.25 * lit4) : undefined, borderRadius: 8, boxShadow: lit4 > 0 ? `0 0 ${16 * lit4}px ${rgba(C.gold, 0.7)}` : undefined}}>4</span><span style={{color: C.slate}}> | </span>5<span style={{color: C.slate}}> | </span>6
      </div>
      <svg style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
        {whole > 0 ? <g opacity={1 - 0.55 * red}>
          <path d={`M${DX},${by} v16 H${DX + 9 * DCW} v-16`} fill="none" stroke={C.teal} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${whole} 1`} />
          <path d={`M${mid},${by + 16} V${by + 60}`} stroke={C.teal} strokeWidth={4} opacity={cl01(whole * 2 - 1)} />
        </g> : null}
        {alone > 0 ? <g opacity={alone}>
          <path d={`M${DX + 8 * DCW},${by + 30} v16 H${DX + 9 * DCW} v-16`} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray="7 6" />
          <path d={`M${DX + 8.5 * DCW},${by + 46} V${by + 170}`} stroke={C.violet} strokeWidth={3} strokeDasharray="6 6" />
        </g> : null}
      </svg>
      {whole > 0.5 ? chip(mid, by + 60, red > 0.5 ? C.red : C.teal, cl01(whole * 2 - 1)) : null}
      {alone > 0 ? chip(DX + 8.5 * DCW, by + 170, C.violet, alone, true) : null}
      {/* the two readings, written out */}
      <div style={{position: 'absolute', left: DX - 60, top: 640, fontFamily: mono, fontSize: 32, fontWeight: 600, whiteSpace: 'pre', opacity: cl01(whole * 2 - 1)}}>{paintRust(OR_RIGHT)}</div>
      <div style={{position: 'absolute', left: DX - 60, top: 700, fontFamily: mono, fontSize: 32, fontWeight: 600, whiteSpace: 'pre', opacity: alone, textDecoration: 'line-through', textDecorationColor: C.violet}}>{paintRust(OR_WRONG)}</div>
      <Illus x={DX + 420} y={600} o={cl01(whole * 2 - 1)} />
    </div> : null}
    {S.on('had') ? <Lab x={DX - 60} y={762} s={30} c={C.dim} o={S.ease('had', 12)}>that reading would print yes</Lab> : null}
  </>);
};
