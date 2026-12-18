import React from 'react';
import {C, FONT, MONO, H, T, In, Svg, rgba, useS, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage} from '../rustkit';
import {TH, Fx, Illus, Lanes} from '../series';
import {longShadows} from '@remotion/effects/long-shadows';
import {H_, mix, seg, lerp, lp, Tx, Draw, Guy, Hand, Room, Carton, Tag, Cap, House, KTable, Window, Shelf, Mug, Blanket, FoldedBlanket, Bricks} from '../world';
import * as K from '../code';

const Mn: React.FC<{c?: string; children: React.ReactNode}> = ({c = C.teal, children}) => <span style={{fontFamily: MONO, color: c, fontSize: '0.94em'}}>{children}</span>;

// ------------------------------------------------------------------ S0201: the picnic blanket
export const S0201: React.FC = () => {
  const S = useS(); const X = 1060, Y = 225, W = 790, HH = 470, fy = Y + HH - 170;
  const un = S.ease('scope', 34), on = S.ease('spawn', 30), off1 = S.ease('ends', 26, -6), hold = S.ease('ends', 16, 24) * 0.45, off2 = S.ease('joined', 26), fold = S.ease('outlive', 30), gone = S.on('outlive', 22);
  const ax = lerp(lerp(X - 70, X + 220, on), X - 80, off1), bx = lerp(lerp(X + W + 80, X + 565, on), X + W + 90, off2);
  return (
    <>
      <H>Borrowing with a deadline</H>
      <RustCard code={K.SCOPE} x={100} y={235} s={30} w={925} at={0} d={4} lineAt={[undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, 'mine']}
        hl={[{line: 0, at: 'borrow', out: 'scope'}, {line: 1, at: 'scope', out: 'ends'}, {line: 2, at: 'spawn', color: TH.A, out: 'ends'}, {line: 5, at: 'spawn', d: 8, color: TH.B, out: 'ends'}, {line: 10, at: 'ends', out: 'mine'}, {line: 11, at: 'mine', color: C.green}]} />
      <Svg>
        <Room id="s21" x={X} y={Y} w={W} h={HH} floor={170} lx={0.5}>
          <Window x={X + 90} y={Y + 50} w={110} h={130} /><g transform={`translate(${X + 560},${Y + 60})`}><rect width={150} height={110} rx={4} fill={H_.woodD} /><rect x={10} y={10} width={130} height={90} fill="#5d7c6b" /><path d="M10,100 L60,50 L95,80 L115,62 L140,100 Z" fill="#35513f" /><circle cx={112} cy={34} r={10} fill={H_.lamp} /></g>
          {!gone ? <Blanket id="s21" x={X + 70} y={fy + 26} w={600} d={112} p={un * (1 - fold)} fold={hold} /> : <FoldedBlanket x={X + 130} y={fy + 130} s={0.95} o={S.lin('outlive', 8, 22)} />}
          <Guy x={ax} y={fy + 86} who="A" s={0.95} look={0.7} walk={on > 0.02 && on < 0.98 ? on * 4 : off1 > 0.02 && off1 < 0.98 ? off1 * 4 : 0} hr={on > 0.9 && off1 < 0.1 ? [62, -104] : [44, -74]} />
          {S.on('mine', -10) ? <Guy x={lerp(X + 900, X + 520, S.ease('mine', 24, -10))} y={fy + 92} who="main" s={0.95} look={-0.8} hl={S.on('mine', 10) ? [-70, -100] : [-44, -74]} walk={S.ease('mine', 24, -10) < 0.98 ? S.ease('mine', 24, -10) * 4 : 0} /> : null}
          {S.on('borrow') ? <g opacity={S.lin('borrow', 10)}><Carton x={X + 390} y={fy + 94} w={170} h={84} label="numbers" /></g> : null}
          <Guy x={bx} y={fy + 112} who="B" s={0.98} look={-0.7} walk={on > 0.02 && on < 0.98 ? on * 4 : off2 > 0.02 && off2 < 0.98 ? off2 * 4 : 0} hl={on > 0.9 && off2 < 0.1 ? [-62, -104] : [-44, -74]} />
        </Room>
      </Svg>
      <TerminalCard x={X} y={715} w={W} s={26} cmd="" at="spawn" d={24} rows={5} lines={['length: 3', '1', '2', '3', {t: 'still mine: [1, 2, 3]', at: 'mine', c: C.green}]} />
      <Illus x={1490} y={955} t="added for this video" at="mine" d={8} />
      <In at="outlive" x={100} y={875} w={920}><T s={40} w={800} c={C.gold}>No thread can outlive the scope.</T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0202: two pencils at the fridge
const Pencil: React.FC<{x: number; y: number; rot: number; c?: string}> = ({x, y, rot, c = '#f0b63f'}) => <g transform={`translate(${x},${y}) rotate(${rot})`}><path d="M0,0 L26,-9 V9 Z" fill="#e8cfa4" /><path d="M0,0 L9,-3.2 V3.2 Z" fill="#23201d" /><rect x={26} y={-9} width={108} height={18} fill={c} /><rect x={26} y={-9} width={108} height={6} fill="#fff" opacity={0.25} /><rect x={134} y={-9} width={9} height={18} fill="#b9bfc9" /><rect x={143} y={-9} width={16} height={18} rx={5} fill="#d8606a" /></g>;
export const S0202: React.FC = () => {
  const S = useS(); const X = 930, Y = 225, W = 920, HH = 445, cx = X + W / 2;
  const rd = S.ease('read', 24), pu = S.ease('push', 20), tA = S.ease('push', 18, 18), tB = S.ease('refuse', 14, -6), wall = S.on('more');
  const reading = !S.on('push');
  return (
    <>
      <H>Two can read, two can't write</H>
      {reading ? <RustCard code={K.SCOPE} x={100} y={235} s={26} w={824} at={0} d={4} hl={[{line: 3, at: 'read', from: 31, to: 44, color: TH.A}, {line: 6, at: 'read', d: 6, from: 17, to: 25, color: TH.B}]} dimLines={[{lines: [11], at: 0}]} /> :
        <RustCard code={K.SCOPE_MUT} x={100} y={235} s={29} w={800} at="push" d={-30} hl={[{line: 3, at: 'push', from: 8, to: 24, color: TH.A}, {line: 6, at: 'push', d: 8, from: 8, to: 24, color: TH.B}]} />}
      <Svg>
        <Room id="s22" x={X} y={Y} w={W} h={HH} floor={46} lx={0.5}>
          <rect x={cx - 190} y={Y + 18} width={380} height={HH - 40} rx={26} fill="#c7d3d6" /><rect x={cx - 190} y={Y + 18} width={380} height={HH - 40} rx={26} fill="none" stroke="#8fa1a8" strokeWidth={5} /><path d={`M${cx - 178},${Y + 46} v${HH - 96}`} stroke="#fff" strokeWidth={10} opacity={0.5} strokeLinecap="round" />
          <path d={`M${cx - 190},${Y + 330} h380`} stroke="#8fa1a8" strokeWidth={6} /><rect x={cx + 150} y={Y + 70} width={16} height={180} rx={8} fill="#8fa1a8" />
          <rect x={cx - 112} y={Y + 66} width={224} height={206} rx={6} fill={H_.paper} /><circle cx={cx - 92} cy={Y + 76} r={11} fill="#d9443e" /><circle cx={cx + 92} cy={Y + 76} r={11} fill="#4f8fd9" />
          <Tx x={cx} y={Y + 106} s={32} mono c={H_.ink}>numbers</Tx><path d={`M${cx - 84},${Y + 132} h168`} stroke="#b7ab90" strokeWidth={3} />
          {['1', '2', '3'].map((t, i) => <Tx key={t} x={cx - 60 + i * 60} y={Y + 168} s={42} mono c={H_.ink}>{t}</Tx>)}
          {S.on('push', 34) ? <Draw p={S.lin('push', 12, 34)} c={TH.A} w={6} d={`M${cx - 62},${Y + 214} l12,-10 v42`} /> : null}
          <Guy x={cx - lerp(330, 236, rd) } y={Y + HH - 8} who="A" s={1.42} look={0.8} tilt={rd * 5} hr={reading ? [44, -80] : lp([70, -110], [98, -140], tA)} hl={[-44, -74]} />
          <Guy x={cx + lerp(330, 252, rd)} y={Y + HH - 8} who="B" s={1.42} look={-0.8} tilt={-rd * 5} hl={reading ? [-44, -80] : lp([-70, -110], [-84, -140], tB)} hr={[44, -74]} mouth={wall ? 'flat' : 'smile'} />
          {pu > 0 ? <><Pencil x={lerp(cx - 120, cx - 62, tA)} y={lerp(Y + 250, Y + 226, tA)} rot={170} /><Pencil x={lerp(cx + 200, cx + 138, tB)} y={lerp(Y + 250, Y + 226, tB)} rot={10} c="#79b6ff" /></> : null}
          {S.on('refuse') ? <g opacity={S.lin('refuse', 8)}><path d={`M${cx + 124},${Y + 190} q8,36 0,72`} stroke={C.red} strokeWidth={5} fill="none" strokeDasharray="7 8" /></g> : null}
        </Room>
        {S.on('more') ? <g opacity={S.lin('more', 8)}><Tx x={cx + 138} y={Y + 300} s={40} mono c={C.red}>^^</Tx><Cap x={cx + 200} y={Y + 352} t="second mutable borrow" n={21} mono s={26} c={C.red} /></g> : null}
      </Svg>
      <CompilerMessage text={K.E0499_TRIM} x={100} y={690} s={26} at="refuse" />
      <Illus x={1420} y={714} t="output trimmed" at="refuse" d={10} />
      <In at="between" x={1420} y={800} w={430} from="right"><T s={38} w={800} c={C.gold}>the same rule, now between threads</T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0203: an alarm clock in a drawer
const Clock: React.FC<{x: number; y: number; s?: number; ring?: number}> = ({x, y, s = 1, ring = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(ring * 2.2) * (ring ? 5 : 0)})`}>
    <path d="M-52,-8 l-16,20 M52,-8 l16,20" stroke={H_.ironD} strokeWidth={14} strokeLinecap="round" /><circle cx={-42} cy={-150} r={30} fill={H_.brassD} /><circle cx={42} cy={-150} r={30} fill={H_.brassD} /><circle cx={-44} cy={-154} r={24} fill={H_.brass} /><circle cx={44} cy={-154} r={24} fill={H_.brass} /><path d="M0,-134 v-34" stroke={H_.ironD} strokeWidth={9} /><rect x={-13} y={-178} width={26} height={14} rx={5} fill={H_.ironD} />
    <circle cx={0} cy={-68} r={78} fill="#a8483f" /><circle cx={0} cy={-68} r={62} fill={H_.paper} />{Array.from({length: 12}, (_, i) => <path key={i} d="M0,-116 v10" transform={`rotate(${i * 30} 0 -68)`} stroke={H_.ink} strokeWidth={i % 3 ? 3 : 6} />)}
    <path d="M0,-68 L0,-104 M0,-68 L26,-52" stroke={H_.ink} strokeWidth={7} strokeLinecap="round" /><circle cx={0} cy={-68} r={6} fill={H_.ink} />
  </g>
);
export const S0203: React.FC = () => {
  const S = useS(); const X = 100, Y = 225, W = 700, HH = 780, dy = Y + 470;
  const op = S.ease('leak', 18, -10) * (1 - S.ease('leak', 16, 56)), put = S.ease('leak', 22, 16), back = S.ease('back', 20), run = S.ease('keeps', 70);
  const dz = op * 52, lane = {x: 860, y: 235, w: 980};
  const px = (t: number) => lane.x + 150 + (t / 10) * (lane.w - 150);
  const drawer = (y: number, o: number, inside?: React.ReactNode) => <g><rect x={X + 110} y={y} width={480} height={120} rx={8} fill="#2a1a10" />{o > 0 ? inside : null}<g transform={`translate(0,${o})`}><rect x={X + 104 - o * 0.2} y={y} width={492 + o * 0.4} height={120} rx={8} fill={H_.wood} /><rect x={X + 104 - o * 0.2} y={y} width={492 + o * 0.4} height={10} rx={5} fill={H_.woodL} /><rect x={X + 124} y={y + 22} width={452} height={80} rx={5} fill="none" stroke={H_.woodD} strokeWidth={4} /><rect x={X + 300} y={y + 50} width={100} height={20} rx={10} fill={H_.brassD} /><rect x={X + 302} y={y + 50} width={96} height={12} rx={6} fill={H_.brass} /></g></g>;
  return (
    <>
      <H>Why the scope is a function</H>
      <Svg>
        <Room id="s23" x={X} y={Y} w={W} h={HH} floor={90} lx={0.5}>
          <g transform={`translate(${X + 60},${Y + 50})`}><rect width={150} height={110} rx={4} fill={H_.woodD} /><rect x={10} y={10} width={130} height={90} fill="#6b5a7c" /><path d="M10,100 L50,54 L86,84 L110,60 L140,100 Z" fill="#3f3450" /></g>
          <rect x={X + 84} y={dy - 46} width={532} height={26} rx={6} fill={H_.woodL} /><rect x={X + 94} y={dy - 22} width={512} height={HH - 470 - 30} fill={H_.woodD} /><rect x={X + 100} y={dy + 256} width={22} height={24} fill="#4b2f1b" /><rect x={X + 578} y={dy + 256} width={22} height={24} fill="#4b2f1b" />
          {drawer(dy + 126, 0)}
          {put > 0 && put < 1 && back <= 0 ? <><clipPath id="s23d"><rect x={X} y={Y} width={W} height={dy + 40 - Y} /></clipPath></> : null}
          {drawer(dy - 4, dz)}
          {back <= 0 && S.on('guard') && put < 0.98 ? <g opacity={Math.min(1, S.lin('guard', 8) * 1) * (1 - seg(put, 0.8, 0.98))}><Clock x={X + 350} y={lerp(dy - 62, dy + 60, put) - Math.sin(put * Math.PI) * 60} s={lerp(1.25, 0.75, put)} ring={S.on('will') && !S.on('leak') ? S.f : 0} /></g> : null}
          {S.on('leak', 6) && S.f < S.at('leak', 60) ? <Hand who="main" x={X + lerp(700, 440, S.ease('leak', 14, 4)) + lerp(0, 330, S.ease('leak', 14, 42))} y={lerp(dy - 140, dy - 10, put)} rot={172} s={1.15} grip /> : null}
          {S.on('leak', 66) && back <= 0 ? <g opacity={0.4 + 0.5 * Math.abs(Math.sin(S.f / 5))}><Tx x={X + 350} y={dy - 84} s={34} c={C.dim} i>rrring…</Tx></g> : null}
          {back > 0 ? <g opacity={back}><Blanket id="s23" x={X + 120} y={dy - 130} w={360 * 1} d={84} p={1 - 0.0} fold={0.25 + 0.25 * Math.sin(Math.max(0, S.f - S.at('back', 20)) / 24)} /><Cap x={X + 350} y={dy - 200} t="thread::scope" n={13} mono s={34} c={C.green} /></g> : null}
          {back <= 0 && S.on('guard') && !S.on('leak', 20) ? <Cap x={X + 350} y={dy - 350} t="guard: joins when dropped" n={25} s={30} c={C.gold} o={S.lin('guard', 10)} /> : null}
        </Room>
        <defs><pattern id="s23h" width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width={22} height={22} fill={rgba(C.red, 0.07)} /><rect width={5} height={22} fill={rgba(C.red, 0.4)} /></pattern></defs>
        {S.on('keeps') && back <= 0 ? <g opacity={S.lin('keeps', 10)}><rect x={px(6)} y={lane.y + 6} width={px(10) - px(6)} height={220} rx={10} fill="url(#s23h)" /><Tx x={px(8)} y={lane.y + 28} s={30} c={C.red}>gone</Tx></g> : null}
      </Svg>
      <Lanes {...lane} rowH={116} lw={150} t1={10} at="guard" rows={[{t: 'numbers', c: C.gold}, {t: 'thread', c: TH.A}]} bars={[
        {row: 0, a: 0, b: 6, at: 'guard', d: 4, t: 'still there'}, {row: 1, a: 1, b: 4, at: 'guard', d: 14, t: back > 0 ? '' : 'borrowing'}, {row: 1, a: 4, b: back > 0 ? 5.8 : 9.4, at: S.on('back') ? 'back' : 'keeps', dur: S.on('back') ? 16 : 60, c: back > 0 ? C.green : C.red, t: back > 0 ? 'joined' : 'still reading'}]} />
      <In at="rule" x={860} y={520} w={980} h={270}><div style={{height: '100%', boxSizing: 'border-box', borderRadius: 22, background: rgba(C.gold, 0.09), border: `2px solid ${rgba(C.gold, 0.55)}`, padding: '34px 42px', fontFamily: FONT}}><T s={50} w={800}>Safe code may leak.</T><T s={50} w={800} c={C.gold} style={{marginTop: 14}}>A safe interface can't rely on <Mn c={C.gold}>Drop</Mn>.</T></div></In>
      <In at="leak" x={860} y={830} w={980}><T s={32} c={C.dim}><Mn c={C.blue}>std::mem::forget</Mn> is a safe function: the value is never dropped</T></In>
      <In at="back" x={860} y={905} w={980}><T s={36} w={800} c={C.green}>Back in Rust 1.63: now the function does the folding.</T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0301: the foundation stone
export const S0301: React.FC = () => {
  const S = useS(); const f = S.ease('static', 20), w = S.ease('before', 40), r = S.ease('before', 16, 34), m = S.ease('before', 16, 48), ab = S.ease('never', 16), look = S.on('every'), leave = S.ease('every', 24, 46);
  const X = 1060, Y = 420, W = 660, HH = 440;
  return (
    <>
      <H>Nobody can be the owner</H>
      {!S.on('static') ? <Lanes x={100} y={300} w={1700} rowH={170} lw={150} s={40} t1={10} at="neither" rows={[{t: 'A', c: TH.A}, {t: 'B', c: TH.B}]} bars={[{row: 0, a: 0, b: 6, at: 'neither'}, {row: 1, a: 0.8, b: 5.2, at: 'neither', d: 6}, {row: 0, a: 6.1, b: 9.4, at: 'neither', d: 18, ghost: true, t: 'ends ?'}, {row: 1, a: 5.3, b: 9.8, at: 'neither', d: 24, ghost: true, t: 'ends ?'}]} /> : null}
      <In at="neither" d={30} x={100} y={720} w={1720} out="static"><T s={56} w={800} center>Which one finishes last?</T></In>
      <RustCard code={K.STATIC} x={100} y={245} s={36} at="static" />
      <RustCard code={K.STATIC_A} x={100} y={400} s={34} at="never" hl={[{line: 0, at: 'every', from: 30, to: 32, color: TH.A}, {line: 1, at: 'every', d: 6, from: 30, to: 32, color: TH.B}]} />
      <Svg>
        <defs><linearGradient id="s31s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#121a2b" /><stop offset="1" stopColor="#2a3754" /></linearGradient><clipPath id="s31c"><rect x={960} y={225} width={890} height={780} rx={26} /></clipPath></defs>
        <g clipPath="url(#s31c)" opacity={S.lin('static', 14)}><rect x={960} y={225} width={890} height={780} fill="url(#s31s)" /><circle cx={1740} cy={300} r={26} fill="#e8e3cf" opacity={0.85} /><rect x={960} y={905} width={890} height={100} fill="#2a3b2d" /><rect x={960} y={905} width={890} height={7} fill="#3e5741" />
          <House id="s31" x={X} y={Y} w={W} h={HH} found={f} walls={w} roof={r} rooms={[
            {x: 0, y: 0, w: 325, h: 210, lit: ab * (1 - 0), wall: '#5a4a40'}, {x: 335, y: 0, w: 325, h: 210, lit: ab, wall: '#40506a'},
            {x: 0, y: 220, w: 660, h: 220, lit: m, wall: '#4b5a52', el: <><Window x={60} y={40} w={80} h={84} /></>}]} />
          {f > 0 ? <g opacity={Math.min(1, f * 1.5)}><rect x={X + W / 2 - 185} y={Y + HH + 4} width={370} height={92} rx={6} fill="#8c94a0" transform={`translate(0,${(1 - f) * 40})`} /><g transform={`translate(0,${(1 - f) * 40})`}><rect x={X + W / 2 - 185} y={Y + HH + 4} width={370} height={9} rx={4} fill="#fff" opacity={0.3} /><Tx x={X + W / 2 + 1} y={Y + HH + 53} s={38} mono c="#dfe4ea">X = [1, 2, 3]</Tx><Tx x={X + W / 2} y={Y + HH + 51} s={38} mono c="#23272e">X = [1, 2, 3]</Tx>{S.on('never') ? <rect x={X + W / 2 - 185} y={Y + HH + 4} width={370} height={92} rx={6} fill="none" stroke={C.gold} strokeWidth={5} opacity={S.lin('never', 10)} /> : null}</g></g> : null}
          {m > 0 ? <Guy x={lerp(X + 400, X + 800, leave)} y={Y + HH - 14} who="main" s={0.72} o={m * (1 - seg(leave, 0.7, 1))} walk={leave > 0 && leave < 1 ? leave * 5 : 0} look={leave > 0 ? 0.8 : 0} /> : null}
          {ab > 0 ? <><Guy x={X + 190} y={Y + 196} who="A" s={0.68} o={ab} headTilt={look ? 8 : 0} look={look ? 0.5 : 0} hr={look ? [40, -50] : [44, -74]} /><Guy x={X + 470} y={Y + 196} who="B" s={0.68} o={ab} headTilt={look ? -8 : 0} look={look ? -0.5 : 0} hl={look ? [-40, -50] : [-44, -74]} /></> : null}
          {look ? <><path d={`M${X + 216},${Y + 196 - 30} C${X + 230},${Y + 330} ${X + 250},${Y + 380} ${X + 280},${Y + HH}`} stroke={TH.A} strokeWidth={5} strokeDasharray="10 9" fill="none" opacity={S.lin('every', 12)} /><path d={`M${X + 444},${Y + 196 - 30} C${X + 430},${Y + 330} ${X + 410},${Y + 380} ${X + 384},${Y + HH}`} stroke={TH.B} strokeWidth={5} strokeDasharray="10 9" fill="none" opacity={S.lin('every', 12, 6)} /></> : null}
        </g>
      </Svg>
      <In at="before" x={100} y={620} w={820}><T s={38} w={700}>there before <Mn c={TH.main}>main</Mn> starts</T></In>
      <In at="never" x={100} y={700} w={820}><T s={38} w={700}>never dropped</T></In>
      <In at="every" x={100} y={780} w={820}><T s={38} w={700} c={C.gold}>any thread can borrow it, any time</T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0302: the wardrobe on the landing
const Wardrobe: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}><path d="M-112,-322 Q0,-362 112,-322 L106,-306 H-106 Z" fill={H_.woodL} /><rect x={-100} y={-308} width={200} height={292} fill={H_.wood} /><rect x={-88} y={-294} width={84} height={262} rx={4} fill={H_.woodD} /><rect x={4} y={-294} width={84} height={262} rx={4} fill={H_.woodD} /><rect x={-80} y={-286} width={68} height={246} rx={4} fill={mix(H_.wood, '#ffffff', 0.08)} /><rect x={12} y={-286} width={68} height={246} rx={4} fill={mix(H_.wood, '#ffffff', 0.08)} /><circle cx={-18} cy={-160} r={7} fill={H_.brass} /><circle cx={18} cy={-160} r={7} fill={H_.brass} /><rect x={-108} y={-18} width={216} height={12} fill={H_.woodL} /><path d="M-96,-6 h22 v8 h-18 z M96,-6 h-22 v8 h18 z" fill={H_.woodD} /></g>
);
export const S0302: React.FC = () => {
  const S = useS(); const X = 100, Y = 475, W = 1750, HH = 530, fy = Y + HH - 110;
  const inn = S.ease('leak', 26), sun = interpolate(S.f, [S.at('leak'), S.at('loop')], [0, 1], CL), w2 = S.ease('loop', 20), w3 = S.ease('loop', 20, 20);
  const sx = lerp(X + 260, X + 1330, sun), sy = Y + 150 - Math.sin(sun * Math.PI) * 96, wx = X + 700;
  const ang = lerp(30, 150, sun), len = 60 + 260 * Math.abs(sun - 0.5) * 1.6, gauge = 0.22 * inn + 0.36 * w2 + 0.42 * w3;
  const FX = X + 12, FY = Y + 130, FW = 1450, FH = HH - 142;
  return (
    <>
      <H>Leak it on purpose</H>
      <RustCard code={K.LEAK} x={100} y={235} s={30} at={0} d={4} hl={[{line: 0, at: 'leak', from: 27, to: 36, out: 'ref'}, {line: 0, at: 'ref', from: 7, to: 24, color: C.orange, out: 'loop'}, {line: 2, at: 'ref', d: 10, from: 36, to: 37, color: TH.A}, {line: 3, at: 'ref', d: 14, from: 36, to: 37, color: TH.B}]} />
      <In at="until" x={1270} y={262} w={580} from="right"><T s={44} w={800} c={C.orange} mono>'static</T><T s={40} w={800} style={{marginTop: 6}}>= until the end</T><T s={30} c={C.dim} style={{marginTop: 6}}>not "since the start"</T></In>
      <Svg>
        <Room id="s32" x={X} y={Y} w={W} h={HH} floor={110} lx={0.2 + 0.5 * sun} wall="#4b545c">
          <path d={`M${X + 120},${Y + 250} V${Y + 190} Q${X + 800},${Y - 130} ${X + 1480},${Y + 190} V${Y + 250} Z`} fill={H_.skirt} /><path d={`M${X + 138},${Y + 236} V${Y + 198} Q${X + 800},${Y - 106} ${X + 1462},${Y + 198} V${Y + 236} Z`} fill={mix('#3f6b96', '#d98a52', Math.abs(sun - 0.5) * 1.5)} />
          <circle cx={sx} cy={sy} r={60} fill={H_.lamp} opacity={0.25} /><circle cx={sx} cy={sy} r={34} fill="#ffe9a8" />{[0.25, 0.5, 0.75].map(q => <path key={q} d={`M${X + 138 + 1324 * q},${Y + 40 + Math.abs(q - 0.5) * 120} V${Y + 236}`} stroke={H_.skirt} strokeWidth={10} />)}<rect x={X + 100} y={Y + 236} width={1400} height={14} fill={H_.cream} opacity={0.8} />
        </Room>
      </Svg>
      <Fx x={FX} y={FY} w={FW} h={FH} effects={inn > 0.6 ? [longShadows({length: len, angle: ang, color: '#15100c', opacity: 0.5})] : []}>
        <svg width={FW} height={FH} viewBox={`${FX} ${FY} ${FW} ${FH}`} style={{position: 'absolute', left: 0, top: 0}}>
          {inn > 0 ? <Wardrobe x={lerp(X + 300, wx, inn)} y={fy + 40} /> : null}{w2 > 0 ? <g opacity={Math.min(1, w2 * 2)}><Wardrobe x={lerp(X + 1250, wx + 252, w2)} y={fy + 40} /></g> : null}{w3 > 0 ? <g opacity={Math.min(1, w3 * 2)}><Wardrobe x={lerp(X + 150, wx - 252, w3)} y={fy + 40} /></g> : null}
        </svg>
      </Fx>
      <Svg>
        {S.on('ref', 10) ? <><Guy x={lerp(X + 120, X + 200, S.ease('ref', 18))} y={fy + 92} who="A" s={0.98} look={0.8} hr={[66, -120]} /><Guy x={X + 1200} y={fy + 92} who="B" s={0.98} look={-0.8} hl={[-66, -120]} /></> : null}
        <rect x={1640} y={Y + 70} width={64} height={350} rx={14} fill="#12161d" stroke={rgba(C.slate, 0.5)} strokeWidth={4} /><rect x={1648} y={Y + 78 + 334 * (1 - gauge)} width={48} height={334 * gauge} rx={8} fill={gauge > 0.9 ? C.red : gauge > 0.5 ? C.amber : C.teal} />{[0.25, 0.5, 0.75].map(q => <path key={q} d={`M1704,${Y + 78 + 334 * q} h14`} stroke={C.slate} strokeWidth={3} />)}
        <Tx x={1672} y={Y + 448} s={28} c={C.text}>allocated</Tx>{gauge > 0.95 ? <Tx x={1672} y={Y + 42} s={30} c={C.red}>full</Tx> : null}
      </Svg>
    </>
  );
};

// ------------------------------------------------------------------ S0303: toothbrushes in one mug
export const S0303: React.FC = () => {
  const S = useS(); const X = 1100, Y = 225, W = 750, HH = 780, sx = X + 400, sy = Y + 610;
  const a = S.ease('rc', 18), b = S.ease('clone', 22), bo = S.ease('drop', 24), ao = S.ease('zero', 24), away = S.ease('zero', 26, 26);
  const n = (S.on('rc', 10) ? 1 : 0) + (S.on('adds') ? 1 : 0) - (S.on('drop', 12) ? 1 : 0) - (S.on('zero', 10) ? 1 : 0);
  const lift = (p: number) => p * 330;
  return (
    <>
      <H>Count the owners</H>
      <RustCard code={K.RC_ALL} x={100} y={235} s={28} w={970} at="rc" d={-8} lineAt={['rc', 'rc', 'clone', 'adds', 'adds', 'drop', 'drop']} hl={[{line: 0, at: 'rc', out: 'clone'}, {line: 2, at: 'clone', out: 'drop'}, {line: 4, at: 'adds', d: 30, color: C.teal, out: 'drop'}, {line: 5, at: 'drop'}]} />
      <TerminalCard x={100} y={615} w={360} s={30} cmd="" at="rc" d={8} rows={3} lines={[{t: '1', at: 'rc', d: 12}, {t: '2', at: 'adds', d: 8}, {t: '1', at: 'drop', d: 18}]} />
      <In at="share" x={100} y={260} w={940} out="rc"><T s={56} w={800} lh={1.2}>Share the ownership,<br /><span style={{color: C.gold}}>and count the owners.</span></T></In>
      <In at="rc" x={520} y={640} w={540}><T s={40} w={800}><Mn>Rc</Mn>: reference counted</T></In>
      <In at="clone" x={520} y={715} w={540}><T s={34} c={C.dim}>the data is never copied</T></In>
      <In at="zero" x={520} y={775} w={540}><T s={34} w={700} c={C.gold}>the last one out frees the data</T></In>
      <Svg>
        <Room id="s33" x={X} y={Y} w={W} h={HH} floor={60} lx={0.5} wall="#3d5a5c" paper={false}>
          {Array.from({length: 7 * 9}, (_, i) => <rect key={i} x={X + (i % 9) * 86} y={Y + 360 + Math.floor(i / 9) * 60} width={82} height={56} fill="#fff" opacity={0.045} />)}
          <rect x={X + 190} y={Y + 46} width={420} height={280} rx={140} fill={H_.brassD} /><rect x={X + 202} y={Y + 58} width={396} height={256} rx={128} fill="#8fb0b8" /><path d={`M${X + 270},${Y + 270} L${X + 400},${Y + 80} M${X + 340},${Y + 290} L${X + 440},${Y + 120}`} stroke="#fff" strokeWidth={14} opacity={0.25} strokeLinecap="round" />
          <Shelf x={X + 130} y={sy} w={540} />
          {a > 0 ? <g transform={`translate(0,${-away * 860})`}><Mug x={sx} y={sy} s={1.34} ls={21} label="[1, 2, 3]" o={a} brushes={[{c: TH.A, lean: -12, lift: lift(ao), o: 1 - seg(ao, 0.8, 1)}, ...(b > 0 ? [{c: TH.B, lean: 12, lift: lift(1 - b) + lift(bo), o: Math.min(1, b * 3) * (1 - seg(bo, 0.8, 1))}] : [])]} />
            {away > 0 ? <Hand who="A" x={sx + 92} y={sy - 90} rot={180} s={1.25} grip /> : null}</g> : null}
          {S.on('clone') && b < 1 ? <Hand who="B" x={sx + 70} y={sy - 380 - lift(1 - b) * 1.34} rot={200} s={1} grip /> : null}
          {bo > 0 && bo < 1 ? <Hand who="B" x={sx + 70} y={sy - 380 - lift(bo) * 1.34} rot={200} s={1} grip /> : null}{ao > 0 && ao < 1 ? <Hand who="A" x={sx - 72} y={sy - 372 - lift(ao) * 1.34} rot={-20} s={1} grip /> : null}
          {S.on('rc', 8) ? <g><rect x={X + 260} y={sy + 44} width={280} height={76} rx={14} fill="#12161d" opacity={0.85} /><Tx x={X + 350} y={sy + 82} s={34} c={C.dim}>count</Tx><Tx x={X + 480} y={sy + 80} s={52} mono c={n ? C.gold : C.red}>{String(n)}</Tx></g> : null}
        </Room>
      </Svg>
    </>
  );
};

// ------------------------------------------------------------------ S0304: one change lost, or one piece of chalk
export const S0304: React.FC = () => {
  const S = useS(); const X = 1148, Y = 235, W = 690, HH = 360, cx = X + W / 2, cy = Y + 185;
  const arc = S.on('arc'), reach = S.ease('two', 20), wipe = S.ease('two', 16, 34), write = S.ease('two', 16, 56), outp = S.ease('lost', 18, -6);
  const h1 = S.ease('whole', 16), w1 = S.ease('whole', 14, 18), b1 = S.ease('whole', 14, 36), h2 = S.ease('whole', 16, 44), w2 = S.ease('whole', 14, 64), b2 = S.ease('whole', 14, 84);
  const num = !arc ? (write > 0.5 ? '3' : '2') : w2 > 0.5 ? '4' : w1 > 0.5 ? '3' : '2', fade = !arc ? (wipe > 0 && write < 0.5 ? 1 - wipe * 0.85 : 1) : 1;
  const hand = !arc ? reach * (1 - outp) : 0;
  const brushes = [TH.main, TH.C, TH.A, TH.B], nB = !arc ? (write > 0 ? 4 : 2) : w2 > 0.5 ? 4 : w1 > 0.5 ? 3 : 2;
  return (
    <>
      <H>A count two threads can share</H>
      {!arc ? <RustCard code={K.RC_SEND} x={100} y={235} s={32} w={860} at={0} d={4} hl={[{line: 1, at: 'stops', color: C.red}]} /> : <RustCard code={K.ARC} x={100} y={235} s={30} w={860} at="arc" hl={[{line: 0, at: 'arc', from: 8, to: 16, color: C.teal}, {line: 1, at: 'arc', d: 8, from: 8, to: 17, color: C.teal}]} />}
      <CompilerMessage text={K.E0277_RC} x={100} y={455} s={26} w={1006} at="stops" out="arc" />
      <Svg>
        <rect x={X - 18} y={Y - 18} width={W + 36} height={HH + 36} rx={10} fill={H_.wood} /><rect x={X - 18} y={Y - 18} width={W + 36} height={9} fill={H_.woodL} /><rect x={X} y={Y} width={W} height={HH} fill="#22352f" />{[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${X + 40 + i * 150},${Y + 300 - i * 30} q120,-60 220,-20`} stroke="#fff" strokeWidth={26} opacity={0.025} fill="none" />)}
        <Tx x={cx} y={Y + 46} s={30} c="#cfe0d8">owners</Tx>
        <Tx x={cx} y={cy + 20} s={210} w={500} c="#f4f1e6" o={fade}>{num}</Tx>{!arc && wipe > 0 && write < 0.6 ? <ellipse cx={cx} cy={cy + 20} rx={110} ry={70} fill="#fff" opacity={0.08} /> : null}
        <rect x={X + 60} y={Y + HH + 18} width={W - 120} height={14} rx={4} fill={H_.woodL} />
        {arc ? <rect x={cx - 34} y={Y + HH + 6} width={68} height={13} rx={6} fill="#f4f1e6" opacity={h1 > 0 && b2 < 1 ? 0 : 1} /> : null}
        {hand > 0 ? <><Hand who="A" x={lerp(X - 80, cx - 70 - wipe * 20 * Math.sin(S.f / 2), hand)} y={cy + 50} rot={-12} s={1.2} grip={wipe > 0} len={360} /><Hand who="B" x={lerp(X + W + 80, cx + 70 + wipe * 20 * Math.sin(S.f / 2), hand)} y={cy + 50} rot={192} s={1.2} grip={wipe > 0} len={360} flip /></> : null}
        {!arc && reach > 0.9 && write < 0.4 ? <><Cap x={X + 120} y={Y + 70} t="reads 2" n={7} s={30} c={TH.A} /><Cap x={X + W - 120} y={Y + 70} t="reads 2" n={7} s={30} c={TH.B} /></> : null}
        {!arc && write >= 0.4 ? <><Cap x={X + 130} y={Y + 70} t="writes 3" n={8} s={30} c={TH.A} /><Cap x={X + W - 130} y={Y + 70} t="writes 3" n={8} s={30} c={TH.B} /></> : null}
        {arc && h1 > 0 && b1 < 1 ? <Hand who="A" x={lerp(X - 80, cx - 64, h1 - b1)} y={cy + 50} rot={-12} s={1.2} grip len={360} /> : null}{arc && h2 > 0 && b2 < 1 ? <Hand who="B" x={lerp(X + W + 80, cx + 64, h2 - b2)} y={cy + 50} rot={192} s={1.2} grip len={360} flip /> : null}
        {arc && h1 > 0 && h2 <= 0.02 ? <Cap x={X + W - 120} y={Y + 70} t="waits" n={5} s={30} c={TH.B} /> : null}{arc && w1 > 0.5 && h2 <= 0.02 ? <Cap x={X + 130} y={Y + 70} t="2, then 3" n={9} s={30} c={TH.A} /> : null}{arc && w2 > 0.5 ? <><Cap x={X + 130} y={Y + 70} t="2, then 3" n={9} s={30} c={TH.A} /><Cap x={X + W - 130} y={Y + 70} t="3, then 4" n={9} s={30} c={TH.B} /></> : null}
        <Mug x={cx} y={Y + HH + 350} s={0.82} label="data" brushes={brushes.slice(0, nB).map((c, i) => ({c, lean: (i - (nB - 1) / 2) * 15}))} />
        {outp > 0 && !arc ? <g opacity={outp}><g transform={`translate(${cx + 25},${Y + HH + 334}) rotate(22) scale(0.82)`}><rect x={-20} y={-276} width={60} height={150} rx={18} fill="none" stroke={C.red} strokeWidth={7} /></g><Tx x={cx + 170} y={Y + HH + 130} a="start" s={34} c={C.red}>4 owners,</Tx><Tx x={cx + 170} y={Y + HH + 172} a="start" s={34} c={C.red}>board says 3</Tx></g> : null}
        {arc && w2 > 0.9 ? <Tx x={cx + 170} y={Y + HH + 150} a="start" s={36} c={C.green} o={S.lin('whole', 10, 78)}>4 and 4</Tx> : null}
      </Svg>
      <Illus x={1148} y={965} t="illustration: if the compiler allowed it" at="two" out="arc" />
      <In at="two" d={8} x={100} y={640} w={860} out="arc"><T s={40} w={800}>Two threads, one counter,<br />at the same moment</T></In>
      <In at="arc" d={10} x={100} y={560} w={860}><T s={44} w={800}><Mn>Arc</Mn>: <span style={{color: C.teal}}>atomically</span> reference counted</T></In>
      <In at="whole" x={100} y={650} w={860}><T s={36} c={C.dim}>each change to the counter is indivisible</T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0305: a porch, and two watching eyes
export const S0305: React.FC = () => {
  const S = useS(); const X = 960, Y = 225, W = 890, HH = 410, fy = Y + HH - 60;
  const por = S.ease('block', 24), cp = S.ease('block', 24, 24), inn = S.ease('only', 26), try_ = S.ease('sort', 18) * (1 - S.ease('no', 8, 4)), eyes = S.ease('no', 8, -6);
  const tag = (x: number, y: number, o = 1, rot = 0) => <g opacity={o} transform={`translate(${x},${y}) rotate(${rot})`}><path d="M-44,-24 h74 l20,24 l-20,24 h-74 z" fill={H_.paper} /><circle cx={30} cy={0} r={6} fill={H_.ink} /><Tx x={-8} y={-2} s={40} mono c={H_.ink}>a</Tx></g>;
  const rx = X + 520;
  const tiles: [string, number, number][] = [['3', 0, try_ * 44], ['1', 1, try_ * 30], ['2', 2, 0]];
  return (
    <>
      <H>Shared means read-only</H>
      <RustCard code={K.PORCH} x={100} y={245} s={33} w={820} at={0} d={4} hl={[{line: 0, at: 'same', from: 4, to: 5, out: 'shared'}, {line: 2, at: 'same', from: 8, to: 9, d: 8, out: 'shared'}, {line: 1, at: 'block', color: TH.A, from: 22, to: 23, out: 'shared'}, {line: 4, at: 'block', d: 6, color: TH.A, from: 0, to: 1, out: 'shared'}]} />
      <Svg>
        <defs><clipPath id="s35c"><rect x={X} y={Y} width={W} height={HH} rx={22} /></clipPath><linearGradient id="s35s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141d30" /><stop offset="1" stopColor="#2c3a56" /></linearGradient></defs>
        <g clipPath="url(#s35c)"><rect x={X} y={Y} width={W} height={HH} fill="url(#s35s)" /><rect x={X} y={fy} width={W} height={60} fill="#2a3b2d" /><circle cx={X + 80} cy={Y + 60} r={20} fill="#e8e3cf" opacity={0.8} />
          <Bricks x={rx} y={Y} w={26} h={HH - 60} bw={26} bh={15} /><rect x={rx + 26} y={Y} width={W - 520} height={HH - 60} fill="#5a4a40" /><rect x={rx + 26} y={fy - 10} width={W - 520} height={14} fill={H_.skirt} /><rect x={rx} y={fy} width={W - 500} height={60} fill="#6f7680" /><ellipse cx={rx + 200} cy={Y + 120} rx={200} ry={150} fill={H_.lamp} opacity={0.16} />
          <rect x={rx - 4} y={fy - 230} width={34} height={230} fill="#12161d" opacity={0.65} />
          <path d={`M${X + 120},${fy} v-220`} stroke={H_.woodD} strokeWidth={22} /><path d={`M${X + 115},${fy} v-220`} stroke={H_.wood} strokeWidth={10} />{tag(X + 150, fy - 180)}
          <circle cx={X + 112} cy={fy - 180} r={8} fill="#d9443e" />
          {por > 0 ? <g opacity={por} transform={`translate(0,${(1 - por) * 40})`}><rect x={rx - 226} y={fy - 16} width={226} height={18} fill={H_.woodL} /><path d={`M${rx - 210},${fy - 16} v-206 M${rx - 112},${fy - 16} v-206`} stroke={H_.cream} strokeWidth={13} /><path d={`M${rx - 254},${fy - 214} L${rx - 112},${fy - 292} L${rx + 8},${fy - 236} V${fy - 214} Z`} fill="#3f4655" /><path d={`M${rx - 258},${fy - 212} L${rx - 112},${fy - 296} L${rx + 8},${fy - 240}`} stroke="#5a6375" strokeWidth={9} fill="none" /><path d={`M${rx - 205},${fy - 66} h190 M${rx - 180},${fy - 66} v50 M${rx - 146},${fy - 66} v50 M${rx - 78},${fy - 66} v50 M${rx - 44},${fy - 66} v50`} stroke={H_.cream} strokeWidth={7} /><Tx x={rx - 112} y={fy - 238} s={34} mono c={TH.A}>{'{ }'}</Tx></g> : null}
          <Guy x={rx + 220} y={fy + 10} who="A" s={1.06} look={inn > 0.8 ? 0 : -0.8} hl={inn > 0.9 ? [-30, -110] : [-60, -110]} hr={inn > 0.9 ? [30, -110] : [44, -74]} />
          {cp > 0 ? (() => { const p = inn > 0 ? lp([rx - 60, fy - 130], [rx + 222, fy - 122], inn) : lp([X + 150, fy - 180], [rx - 60, fy - 130], cp); return tag(p[0], p[1] - Math.sin((inn > 0 ? inn : cp) * Math.PI) * 30); })() : null}
        </g><rect x={X} y={Y} width={W} height={HH} rx={22} fill="none" stroke={rgba(C.slate, 0.3)} strokeWidth={3} />
        {S.on('shared') ? <g opacity={S.lin('shared', 10)}>{tiles.map(([t, i, up]) => <g key={t} transform={`translate(${100 + 14 + i * 126 + (i === 0 ? try_ * 40 : i === 1 ? -try_ * 34 : 0)},${852 - up})`}><rect width={108} height={108} rx={14} fill="#12161d" opacity={0.5} y={6} /><rect width={108} height={108} rx={14} fill={C.gold} /><rect width={108} height={14} rx={7} fill="#fff" opacity={0.35} /><Tx x={54} y={54} s={60} mono c={C.bg}>{t}</Tx></g>)}
          {eyes > 0 ? <g transform="translate(660,906)">{[-54, 54].map(dx => <g key={dx} transform={`translate(${dx},0)`}><ellipse rx={46} ry={34 * eyes} fill="#f7f4ea" /><circle cx={-16} cy={2} r={Math.min(17, 34 * eyes)} fill={TH.B} /><circle cx={-18} cy={2} r={Math.min(8, 30 * eyes)} fill="#15181f" /><path d={`M-48,${-34 * eyes + 4} Q0,${-34 * eyes - 18} 48,${-34 * eyes + 4}`} stroke={C.slate} strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}</g> : null}</g> : null}
      </Svg>
      <RustCard code={K.SORT} x={100} y={660} s={29} w={780} at="shared" hl={[{line: 1, at: 'sort', color: C.red}]} />
      <CompilerMessage text={K.E0596} x={905} y={680} s={26} w={945} at="no" />
    </>
  );
};
void KTable; void Tag; void Cap;
