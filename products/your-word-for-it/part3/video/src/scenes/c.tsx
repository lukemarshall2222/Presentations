// "The never type": a type with no values, every arm one type, panics and endless loops. (S0203 is in c3.tsx.)
import React from 'react';
import {cylinder} from '@remotion/effects/cylinder';
import {C, FONT, Svg, H, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, termGeom} from '../rustkit';
import {R} from '../palette';
import {Fx, Illus, Lab, Badge, Tick} from '../motifs';
import {PAPER, INK, INK2, BRASS, BRASS_D, WOOD, WOOD_L, WOOD_D, WOOD_DD, mono, lerp, smooth, dk, lt, wob, Tx, useUid} from '../world';
import {BAR_DOTS, BAR, BAR_MSG, MATCH_BAD, MATCH_BAD_HEAD, MATCH_LBL_INT, MATCH_LBL_STR, MATCH_CONT, UNWRAP, UNWRAP_CALL, PANIC_LINE, PANIC_MSG, FOREVER, FOREVER_OUT, BREAK} from '../code';

/** A value tile: a small enamelled paper block standing on its bottom edge at (x, y). */
const Tile: React.FC<{x: number; y: number; w: number; h?: number; t: string; c?: string; s?: number; o?: number; sc?: number; rot?: number; red?: number}> = ({x, y, w, h = 56, t, c = C.gold, s = 26, o = 1, sc = 1, rot = 0, red = 0}) => (
  <g transform={`translate(${x + w / 2},${y}) rotate(${rot}) scale(${sc}) translate(${-w / 2},${-h})`} opacity={o}>
    <ellipse cx={w / 2 + 4} cy={h + 2} rx={w / 2 + 2} ry={5} fill="#000" opacity={0.35} />
    <rect x={0} y={0} width={w} height={h} rx={8} fill={PAPER} stroke={red > 0 ? C.red : dk(PAPER, 0.35)} strokeWidth={red > 0 ? 3 + red * 2 : 2} />
    <rect x={2} y={2} width={w - 4} height={h * 0.32} rx={6} fill="#fff" opacity={0.28} />
    <rect x={0} y={h - 8} width={w} height={8} rx={4} fill={dk(c, 0.15)} />
    <Tx x={w / 2} y={h / 2 + s * 0.3} s={s} m c={INK}>{t}</Tx>
  </g>
);
/** A point on the quadratic curve the kit's Arrow draws. */
const qpt = (x1: number, y1: number, x2: number, y2: number, bend: number, t: number) => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const cx = (x1 + x2) / 2 - (dy / L) * bend, cy = (y1 + y2) / 2 + (dx / L) * bend;
  const u = 1 - t;
  return [u * u * x1 + 2 * u * t * cx + t * t * x2, u * u * y1 + 2 * u * t * cy + t * t * y2];
};

// ------------------------------------------------------------------ S0201 A type with no values
const SX0 = 960, SX1 = 1820, SY = [290, 410, 530, 650];
const PLATE_W = 140, PLATE_H = 58;
/** A label plate: brass rim, paper face, the type in mono. */
export const Plate: React.FC<{cx: number; cy: number; t: string; sc?: number; o?: number; glow?: number}> = ({cx, cy, t, sc = 1, o = 1, glow = 0}) => (
  <g transform={`translate(${cx},${cy}) scale(${sc})`} opacity={o}>
    <rect x={-PLATE_W / 2 + 4} y={-PLATE_H / 2 + 6} width={PLATE_W} height={PLATE_H} rx={8} fill="#000" opacity={0.35} />
    <rect x={-PLATE_W / 2} y={-PLATE_H / 2} width={PLATE_W} height={PLATE_H} rx={8} fill={BRASS} stroke={BRASS_D} strokeWidth={2} />
    <rect x={-PLATE_W / 2 + 6} y={-PLATE_H / 2 + 6} width={PLATE_W - 12} height={PLATE_H - 12} rx={5} fill={PAPER} />
    {glow > 0 ? <rect x={-PLATE_W / 2 - 6} y={-PLATE_H / 2 - 6} width={PLATE_W + 12} height={PLATE_H + 12} rx={12} fill="none" stroke={C.teal} strokeWidth={4} opacity={glow} /> : null}
    <Tx x={0} y={11} s={32} m c={INK} w={800}>{t}</Tx>
    <circle cx={-PLATE_W / 2 + 12} cy={0} r={3.5} fill={BRASS_D} /><circle cx={PLATE_W / 2 - 12} cy={0} r={3.5} fill={BRASS_D} />
  </g>
);
export const S0201: React.FC = () => {
  const S = useS();
  const id = useUid();
  // the big "!" plate, then it flies to the last shelf
  const bang = S.sp('bang', 0, {damping: 13});
  const fly = S.on('empty', 8) ? smooth(S.lin('empty', 24, 8)) : 0;
  const plateCx = lerp(560, SX0 + 24 + PLATE_W / 2, fly), plateCy = lerp(440, SY[3] - 46, fly) - Math.sin(fly * Math.PI) * 120;
  const plateSc = lerp(3.4, 1, fly);
  const row = (k: number) => S.on('empty') ? smooth(S.lin('empty', 18, k * 5)) : 0;
  const tileIn = (k: number, j: number) => S.on('empty', 20 + k * 6 + j * 2) ? S.sp('empty', 20 + k * 6 + j * 2, {damping: 12}) : 0;
  const sweep = S.on('values') ? S.lin('values', 30) : 0;
  // bar's card, and its return arrow to the bare shelf
  const g = rustGeom(100, 262, 32);
  const cardR = 100 + 15 * 32 * 0.6 + 32 * 2 + 8;
  const A = {x1: cardR + 16, y1: g.lineY(0), x2: SX0 + 300, y2: SY[3] - 34, bend: 60};
  const ride = S.on('body', 10) ? smooth(S.lin('body', 40, 10)) * 0.9 : 0;
  const red = S.on('body', 54) ? S.ease('body', 12, 54) : 0;
  const [tx, ty] = qpt(A.x1, A.y1, A.x2, A.y2, A.bend, ride);
  const jig = wob(S.f, S.at('body', 52), 10, 0.9, 0.12);
  return (<>
    <H at="bang" color={C.teal}>A type with no values</H>
    {/* the shelves: one per type */}
    <Svg>
      <defs><linearGradient id={id + 'b'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2a211a" /><stop offset="1" stopColor="#1a140f" /></linearGradient>
        <linearGradient id={id + 's'} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#fff3c4" stopOpacity={0} /><stop offset="0.5" stopColor="#fff3c4" stopOpacity={0.3} /><stop offset="1" stopColor="#fff3c4" stopOpacity={0} /></linearGradient></defs>
      <g opacity={row(0)}>
        <rect x={SX0} y={190} width={SX1 - SX0} height={SY[3] + 30 - 190} rx={6} fill={`url(#${id}b)`} stroke={WOOD_D} strokeWidth={3} />
        <rect x={SX0} y={180} width={SX1 - SX0} height={16} rx={4} fill={WOOD} />
        <rect x={SX0 - 8} y={180} width={18} height={SY[3] + 40 - 180} rx={4} fill={WOOD} /><rect x={SX1 - 10} y={180} width={18} height={SY[3] + 40 - 180} rx={4} fill={WOOD} />
      </g>
      {SY.map((y, k) => { const p = row(k); if (p <= 0) return null; return (
        <g key={k} transform={`translate(${(1 - p) * 120},0)`} opacity={p}>
          <rect x={SX0 + 10} y={y} width={SX1 - SX0 - 20} height={18} fill={WOOD_L} />
          <rect x={SX0 + 10} y={y} width={SX1 - SX0 - 20} height={4} fill={lt(WOOD_L, 0.25)} />
          <rect x={SX0 + 10} y={y + 18} width={SX1 - SX0 - 20} height={8} fill={WOOD_DD} opacity={0.7} />
          {k < 3 ? <Plate cx={SX0 + 24 + PLATE_W / 2} cy={y - 46} t={['bool', 'u8', '()'][k]} /> : null}
        </g>); })}
      {/* sample values */}
      {['true', 'false'].map((t, j) => <Tile key={t} x={1150 + j * 130} y={SY[0]} w={t.length * 18 + 30} t={t} sc={tileIn(0, j)} o={Math.min(1, tileIn(0, j) * 2)} />)}
      {Array.from({length: 10}, (_, j) => <Tile key={j} x={1150 + j * 50} y={SY[1]} w={44} t={String(j)} sc={tileIn(1, j)} o={Math.min(1, tileIn(1, j) * 2)} />)}
      {row(1) > 0 ? <Tx x={1668} y={SY[1] - 20} s={30} c={C.dim} o={Math.min(1, tileIn(1, 10) * 2)}>…</Tx> : null}
      <Tile x={1700} y={SY[1]} w={72} t="255" sc={tileIn(1, 11)} o={Math.min(1, tileIn(1, 11) * 2)} />
      <Tile x={1150} y={SY[2]} w={70} t="()" sc={tileIn(2, 0)} o={Math.min(1, tileIn(2, 0) * 2)} />
      {/* the bare shelf: a light passes along it and finds nothing */}
      {sweep > 0 && sweep < 1 ? <rect x={lerp(1110, 1760, sweep) - 70} y={SY[3] - 100} width={140} height={100} fill={`url(#${id}s)`} opacity={Math.sin(sweep * Math.PI)} /> : null}
      {/* the plate: big at first, then on the bare shelf */}
      {bang > 0 ? <Plate cx={plateCx} cy={plateCy} t="!" sc={plateSc * bang} glow={S.on('values') ? interpolate(S.f, [S.at('values'), S.at('values', 10), S.at('values', 40)], [0, 1, 0.5], CL) : 0} /> : null}
      {/* bar's return route */}
      <Arrow {...A} at="cant" dur={20} color={red > 0 ? C.red : C.teal} />
      {ride > 0 ? <Tile x={tx - 35} y={ty + 28 + jig * 0.2} w={70} t="()" c={C.slate} rot={jig} red={red} /> : null}
    </Svg>
    <Lab x={320} y={590} w={480} center s={34} c={C.teal} o={S.ease('called', 12) * (1 - fly)}>the never type</Lab>
    <Lab x={1340} y={SY[3] - 74} s={26} c={C.dim} o={S.ease('empty', 12, 34)}>the empty type{S.on('values', 30) ? <span style={{opacity: S.ease('values', 12, 30)}}> · no values</span> : null}</Lab>
    {/* the function */}
    {S.on('where') && !S.on('body') ? <RustCard code={BAR_DOTS} x={100} y={262} s={32} at="where" hl={[{line: 0, at: 'where', from: 9, to: 13, color: C.teal}, {line: 0, at: 'bar', from: 3, to: 6, color: C.gold}]} /> : null}
    {S.on('body') ? <RustCard code={BAR} x={100} y={262} s={32} at="body" border={red > 0 ? C.red : C.violet} hl={[{line: 0, at: 'body', d: 0, from: 9, to: 13, color: C.teal}, {line: 1, at: 'body', color: C.orange}]} /> : null}
    <Illus x={100} y={222} t={S.on('body') ? 'for example' : 'body left out'} o={S.ease('where', 10)} />
    <Lab x={100} y={S.on('body') ? 430 : 480} s={28} c={C.dim} o={S.ease('nev', 12)}>a function that never returns</Lab>
    {S.on('msg') ? <CompilerMessage text={BAR_MSG} x={100} y={712} s={22} at="msg" /> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 Every arm, one type
const HX0 = 1080, HX1 = 1400, HCY = 435, HTOP = 320, HBOT = 550, THROAT = 26;     // the horn: wide mouth at HX0, integer-sized throat at HX1
const hornHalf = (x: number) => lerp((HBOT - HTOP) / 2, THROAT, smooth((x - HX0) / (HX1 - HX0)) * 0.35 + ((x - HX0) / (HX1 - HX0)) * 0.65);
const BOXX = 1560, BOXW = 250, BOXY = 360, BOXH = 150;
/** A position along an arm's chute (0..1), the horn (1..2) and the pipe into the box (2..3). */
const route = (y0: number, yIn: number, t: number): [number, number] => {
  if (t <= 1) return [lerp(920, HX0, t), lerp(y0, yIn, t)];
  if (t <= 2) { const u = smooth(t - 1); return [lerp(HX0, HX1, t - 1), lerp(yIn, HCY, u)]; }
  return [lerp(HX1, BOXX + BOXW / 2, Math.min(1, t - 2)), HCY + Math.max(0, t - 2.6) * 0];
};
export const S0202: React.FC = () => {
  const S = useS();
  const id = useUid();
  const g = rustGeom(100, 262, 26);
  const y1 = g.lineY(1), y2 = g.lineY(2);
  const IN1 = 390, IN2 = 480;                   // where the chutes enter the horn's mouth
  const rig = S.ease('rule', 18, 10);
  const away = S.on('but') ? smooth(S.lin('but', 22)) : 0;   // the first match moves down and aside
  const second = S.on('cont');
  // tokens
  const five = S.on('five') ? Math.min(3, smooth(S.lin('five', 34)) * 3) : 0;
  const hello = S.on('five', 40) ? smooth(S.lin('five', 30, 40)) * 1.78 : 0;
  const jam = wob(S.f, S.at('five', 70), 7, 0.8, 0.1);
  const num = S.on('u32') ? Math.min(3, smooth(S.lin('u32', 34)) * 3) : 0;
  const qIn = S.on('u32', 34) ? S.ease('u32', 14, 34) : 0;
  const qPulse = S.on('q') ? 1 + 0.18 * Math.sin((S.f - S.at('q')) * 0.25) * Math.exp(-(S.f - S.at('q')) * 0.03) : 1;
  const tokOut = 1 - away;
  const [f1x, f1y] = route(y1, IN1, five), [h1x, h1y] = route(y2, IN2, hello), [n1x, n1y] = route(y1, IN1, num);
  const inBox = (t: number) => t >= 2.9;
  const tyName = second ? 'u32' : 'integer';
  const chute = (y0: number, yIn: number, c: string, lit: number) => (
    <g opacity={rig}>
      <path d={`M920,${y0} C1000,${y0} 1010,${yIn} ${HX0 + 6},${yIn}`} fill="none" stroke={dk(c, 0.55)} strokeWidth={30} strokeLinecap="round" />
      <path d={`M920,${y0} C1000,${y0} 1010,${yIn} ${HX0 + 6},${yIn}`} fill="none" stroke={mix2(c, lit)} strokeWidth={22} strokeLinecap="round" />
      <path d={`M920,${y0 - 6} C1000,${y0 - 6} 1010,${yIn - 6} ${HX0 + 6},${yIn - 6}`} fill="none" stroke="#fff" strokeOpacity={0.18} strokeWidth={4} strokeLinecap="round" />
      <circle cx={920} cy={y0} r={9} fill={c} />
    </g>
  );
  const xs = Array.from({length: 33}, (_, i) => HX0 + (HX1 - HX0) * i / 32);
  return (<>
    <H at="good" color={C.teal}>Every arm, one type</H>
    {/* the first match, its message; later moved down and aside */}
    <div style={{position: 'absolute', inset: 0, transform: `translate(${0}px,${away * 438}px) scale(${1 - away * 0.15})`, transformOrigin: '100px 262px', opacity: 1 - away * 0.3}}>
      {S.on('rule') ? <RustCard code={MATCH_BAD} x={100} y={262} s={26} at="rule" type="rule" typeDur={30} hl={[{line: 1, at: 'five', color: C.gold, out: 'but'}, {line: 2, at: 'five', d: 40, color: C.orange, out: 'but'}]} /> : null}
      {S.on('msg') ? <CompilerMessage text={MATCH_BAD_HEAD} x={100} y={492} s={22} at="msg" /> : null}
      <Illus x={100} y={584} t="output trimmed" o={S.ease('msg', 10)} />
    </div>
    {second ? <RustCard code={MATCH_CONT} x={100} y={262} s={26} at="cont" type="cont" typeDur={30} hl={[{line: 1, at: 'u32', color: C.gold}, {line: 2, at: 'u32', d: 34, color: C.orange}]} /> : null}
    <Svg>
      <defs>
        <linearGradient id={id + 'h'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={lt(BRASS, 0.25)} /><stop offset="0.5" stopColor={BRASS} /><stop offset="1" stopColor={BRASS_D} /></linearGradient>
        <linearGradient id={id + 'i'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1b1712" /><stop offset="1" stopColor="#2d261c" /></linearGradient>
      </defs>
      {chute(y1, IN1, C.gold, S.on('five') && !S.on('but') ? 1 : S.on('u32') ? 1 : 0)}
      {chute(y2, IN2, C.orange, S.on('five', 40) && !S.on('but') ? 1 : S.on('u32', 34) ? 1 : 0)}
      {/* the horn, wide at the mouth, integer-sized at the throat */}
      <g opacity={rig}>
        <path d={`M${HX0},${HCY - hornHalf(HX0) - 10} ${xs.map(x => `L${x},${HCY - hornHalf(x) - 10}`).join(' ')} L${HX1 + 150},${HCY - THROAT - 10} L${HX1 + 150},${HCY + THROAT + 10} ${xs.slice().reverse().map(x => `L${x},${HCY + hornHalf(x) + 10}`).join(' ')} Z`} fill={`url(#${id}h)`} stroke={BRASS_D} strokeWidth={3} />
        <path d={`M${HX0 + 8},${HCY - hornHalf(HX0) + 2} ${xs.slice(1).map(x => `L${x},${HCY - hornHalf(x)}`).join(' ')} L${HX1 + 160},${HCY - THROAT} L${HX1 + 160},${HCY + THROAT} ${xs.slice().reverse().map(x => `L${x},${HCY + hornHalf(x)}`).join(' ')} Z`} fill={`url(#${id}i)`} />
        <ellipse cx={HX0 + 4} cy={HCY} rx={16} ry={hornHalf(HX0) + 10} fill="none" stroke={lt(BRASS, 0.3)} strokeWidth={6} />
        {/* the plate on the horn */}
        <rect x={1300} y={HCY + hornHalf(1300) + 18} width={150} height={44} rx={8} fill={BRASS} stroke={BRASS_D} strokeWidth={2} />
        <rect x={1305} y={HCY + hornHalf(1300) + 23} width={140} height={34} rx={5} fill={PAPER} />
        <Tx x={1375} y={HCY + hornHalf(1300) + 48} s={24} m c={INK}>{tyName}</Tx>
        {/* the box at the end */}
        <rect x={BOXX + 6} y={BOXY + 10} width={BOXW} height={BOXH} rx={12} fill="#000" opacity={0.4} />
        <rect x={BOXX} y={BOXY} width={BOXW} height={BOXH} rx={12} fill={WOOD} stroke={WOOD_D} strokeWidth={3} />
        <rect x={BOXX + 14} y={BOXY + 14} width={BOXW - 28} height={BOXH - 28} rx={8} fill={WOOD_DD} />
      </g>
      {/* tokens */}
      {five > 0 && !inBox(five) ? <Tile x={f1x - 22} y={f1y + 22} w={44} h={44} t="5" o={tokOut} /> : null}
      {hello > 0 ? <Tile x={h1x - 60} y={h1y + 30} w={120} h={60} t={'"hello"'} c={R.str} s={22} rot={jam} o={tokOut} red={S.on('msg') ? S.ease('msg', 10) : 0} /> : null}
      {num > 0 && !inBox(num) ? <Tile x={n1x - 36} y={n1y + 22} w={72} h={44} t="num" s={22} /> : null}
      {qIn > 0 ? <g transform={`translate(970,${(y2 + IN2) / 2 + 8}) scale(${qPulse})`} opacity={qIn}>
        <rect x={-34} y={-34} width={68} height={68} rx={10} fill={rgba(C.orange, 0.12)} stroke={C.orange} strokeWidth={3} strokeDasharray="8 6" />
        <Tx x={0} y={14} s={42} c={C.orange} w={800}>?</Tx>
      </g> : null}
    </Svg>
    {/* what's in the box, and its name */}
    <Lab x={BOXX} y={BOXY - 44} w={BOXW} center s={24} mono c={R.ident} o={rig}>{second ? 'let guess: u32' : 'let guess'}</Lab>
    {inBox(five) && !S.on('but') ? <div style={{position: 'absolute', left: BOXX + BOXW / 2 - 30, top: BOXY + 46, opacity: tokOut}}><Badge t="5" color={C.gold} s={34} /></div> : null}
    {inBox(num) ? <div style={{position: 'absolute', left: BOXX + BOXW / 2 - 50, top: BOXY + 46}}><Badge t="num" color={C.gold} s={34} /></div> : null}
    {/* the message's labels, on the two arms */}
    <Lab x={930} y={256} s={22} c={C.gold} o={S.ease('msg', 12, 8) * (1 - away)}><span style={{fontFamily: mono}}>{MATCH_LBL_INT}</span></Lab>
    <Lab x={930} y={572} s={22} c={C.red} o={S.ease('msg', 12, 14) * (1 - away)}><span style={{fontFamily: mono}}>{MATCH_LBL_STR}</span></Lab>
    <Tick x={100} y={482} at="comp" s={44} />
    <Lab x={156} y={486} s={30} c={C.green} o={S.ease('comp', 10)}>compiles</Lab>
    <Lab x={930} y={572} s={28} c={C.orange} o={S.ease('q', 12)}>the type of continue?</Lab>
  </>);
};
const mix2 = (c: string, lit: number) => lit > 0 ? c : dk(c, 0.35);

// ------------------------------------------------------------------ S0204 Panics and endless loops
const DR = 160, DCX = 1300, DCY = 440, DH = 280;          // the drum
const DW = Math.round(2 * Math.PI * DR);                  // its strip, wrapped once round
export const S0204: React.FC = () => {
  const S = useS();
  const id = useUid();
  const g = rustGeom(100, 262, 24);
  const cardR = 100 + 66 * 24 * 0.6 + 72;
  const gone = S.on('loop', -4) ? smooth(S.lin('loop', 16, -4)) : 0;
  const tg = termGeom(100, 640, 24);
  // the drum turns steadily from the loop until the break, then coasts to a stop
  const v = 3.4, t0 = S.at('loop', 10), tb = S.at('brk', 4), stop = 34;
  const ft = Math.max(0, S.f - t0), fb = Math.max(0, tb - t0);
  const rot = S.f < tb ? v * ft : v * fb + v * Math.min(S.f - tb, stop) - v * Math.min(S.f - tb, stop) ** 2 / (2 * stop);
  const drum = S.on('loop', 8) ? S.ease('loop', 16, 8) : 0;
  const drop = S.on('val') ? S.lin('val', 26) : 0;
  const dropX = lerp(DCX + DR - 30, DCX + DR + 180, smooth(Math.min(1, drop * 1.6)));
  const dropY = DCY + 20 + Math.max(0, drop - 0.3) ** 2 * 420;
  const landed = Math.min(DCY + 196, dropY);
  const fg = rustGeom(100, 262, 26);
  const fs = 37.2, rowsT = 'and ever '.repeat(5);
  return (<>
    <H at="two" color={C.teal}>Panics and endless loops</H>
    {/* unwrap's match: the Some arm carries on, the None arm stops at a panic */}
    <div style={{position: 'absolute', inset: 0, opacity: 1 - gone, transform: `translateY(${-gone * 60}px)`}}>
      {S.on('panic') ? <RustCard code={UNWRAP} x={100} y={262} s={24} at="panic" hl={[{line: 2, at: 'panic', d: 20, color: C.red}, {line: 1, at: 'some', color: C.teal}]} /> : null}
      <Svg>
        <Arrow x1={cardR + 14} y1={g.lineY(2)} x2={cardR + 190} y2={g.lineY(2)} at="panic" d={30} color={C.red} head={false} />
        {S.on('panic', 40) ? <g opacity={S.ease('panic', 10, 40)}>
          <rect x={cardR + 192} y={g.lineY(2) - 30} width={14} height={60} rx={4} fill={C.red} />
          <path d={`M${cardR + 220},${g.lineY(2)} L${cardR + 330},${g.lineY(2)}`} stroke={C.dim} strokeWidth={3} strokeDasharray="4 10" opacity={0.35} />
        </g> : null}
        <Arrow x1={cardR + 14} y1={g.lineY(1)} x2={1560} y2={g.lineY(1)} at="some" dur={20} color={C.teal} />
      </Svg>
      <Lab x={cardR + 150} y={g.lineY(2) + 36} s={26} c={C.red} o={S.ease('panic', 10, 40)}>panic!: stops here</Lab>
      {S.on('some', 18) ? <div style={{position: 'absolute', left: 1580, top: g.lineY(1) - 28, opacity: S.ease('some', 10, 18)}}><Badge t="u32" color={C.teal} s={28} /></div> : null}
      {S.on('msg') ? <RustCard code={UNWRAP_CALL} x={100} y={520} s={24} at="msg" hl={[{line: 0, at: 'msg', d: 20, from: 13, to: 26, color: C.red}]} /> : null}
      <Illus x={590} y={540} t="for example" o={S.ease('msg', 10)} />
      {S.on('msg') ? <TerminalCard x={100} y={640} s={24} at="msg" cmdAt={S.at('msg', 4)} lines={[{t: '4', at: 'msg', d: 20}, {t: PANIC_LINE, at: 'msg', d: 30}, {t: PANIC_MSG, at: 'msg', d: 34}]} /> : null}
      <Lab x={980} y={tg.lineY(2) - 16} s={22} c={C.dim} o={S.ease('msg', 10, 30)}>← its thread number: yours will differ</Lab>
      <Illus x={980} y={tg.lineY(3) + 14} t="output trimmed" o={S.ease('msg', 10, 34)} />
    </div>
    {/* the endless loop, and a drum that keeps turning */}
    {S.on('loop', 6) ? <RustCard code={FOREVER} x={100} y={262} s={26} at="loop" d={6} hl={[{line: 2, at: 'drum', color: C.violet, out: 'brk'}, {line: 3, at: 'drum', color: C.violet, out: 'brk'}, {line: 4, at: 'drum', color: C.violet, out: 'brk'}]} /> : null}
    {S.on('drum', 10) ? <div style={{position: 'absolute', left: 580, top: fg.lineTop(2) - 4, opacity: S.ease('drum', 10, 10)}}><Badge t="type: !" color={C.violet} s={26} /></div> : null}
    {drum > 0 ? <>
      <Svg>
        <g opacity={drum}>
          {/* stand: base, spindle */}
          <rect x={DCX - 230} y={DCY + DH / 2 + 46} width={460} height={34} rx={8} fill={WOOD} stroke={WOOD_D} strokeWidth={3} />
          <rect x={DCX - 230} y={DCY + DH / 2 + 46} width={460} height={6} rx={3} fill={WOOD_L} />
          <rect x={DCX - 9} y={DCY - DH / 2 - 54} width={18} height={DH + 100} rx={6} fill={BRASS_D} />
          <rect x={DCX - 5} y={DCY - DH / 2 - 54} width={6} height={DH + 100} fill={lt(BRASS, 0.3)} opacity={0.6} />
          <ellipse cx={DCX} cy={DCY + DH / 2 + 14} rx={DR + 10} ry={18} fill="#000" opacity={0.35} />
        </g>
      </Svg>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: drum}}>
        <Fx x={DCX - DW / 2} y={DCY - DH / 2} w={DW} h={DH} effects={[cylinder({radius: DR, rotation: rot, render: 'front', shading: 0.55})]}>
          <div style={{position: 'absolute', inset: 0, background: '#efe6d2'}}>
            {Array.from({length: 5}, (_, i) => (
              <div key={i} style={{position: 'absolute', left: i % 2 ? -DW / 10 : 0, top: 16 + i * 52, width: DW * 1.2, fontFamily: mono, fontSize: fs, fontWeight: 700, color: i % 2 ? '#5b4a33' : INK, whiteSpace: 'pre', lineHeight: '52px'}}>{rowsT + rowsT}</div>
            ))}
          </div>
        </Fx>
      </div>
      <Svg>
        <g opacity={drum}>
          {[DCY - DH / 2, DCY + DH / 2].map((y, i) => <g key={i}>
            <ellipse cx={DCX} cy={y} rx={DR + 12} ry={16} fill={i ? BRASS_D : BRASS} stroke={BRASS_D} strokeWidth={2} />
            <ellipse cx={DCX} cy={y - 3} rx={DR + 4} ry={10} fill={i ? dk(BRASS, 0.3) : lt(BRASS, 0.2)} />
            <circle cx={DCX} cy={y - 3} r={9} fill={BRASS_D} />
          </g>)}
          {/* the tray the value lands in */}
          {S.on('brk') ? <g opacity={S.ease('brk', 12)}>
            <path d={`M${DCX + DR + 90},${DCY + 160} L${DCX + DR + 110},${DCY + 216} L${DCX + DR + 250},${DCY + 216} L${DCX + DR + 270},${DCY + 160}`} fill={WOOD_DD} stroke={WOOD_L} strokeWidth={5} strokeLinejoin="round" />
          </g> : null}
          {drop > 0 ? <Tile x={dropX - 36} y={landed + 14} w={72} h={56} t="30" s={28} rot={18 * Math.sin(Math.PI * Math.min(1, drop * 1.25)) + wob(S.f, S.at('val', 21), 4, 0.9, 0.2)} /> : null}
        </g>
      </Svg>
    </> : null}
    <Lab x={DCX + DR + 90} y={DCY + 228} w={180} center s={26} mono c={C.teal} o={S.ease('val', 10, 24)}>n = 30</Lab>
    {S.on('loop', 40) ? <TerminalCard x={820} y={740} s={22} at="loop" d={40} cmdAt={S.at('loop', 44)} lines={[{t: FOREVER_OUT, at: 'loop', d: 64}]} /> : null}
    <Illus x={820} y={906} t="output trimmed" o={S.ease('loop', 10, 64)} />
    {S.on('brk') ? <RustCard code={BREAK} x={100} y={560} s={26} at="brk" hl={[{line: 3, at: 'brk', d: 10, color: C.gold}, {line: 0, at: 'val', color: C.teal}]} /> : null}
  </>);
};
