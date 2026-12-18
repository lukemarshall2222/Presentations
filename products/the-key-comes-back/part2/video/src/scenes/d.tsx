// What the compiler can't check.
import React from 'react';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {C, FONT, H, Svg, Ring, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, termGeom} from '../rustkit';
import {Fx, Lab, Illus, Question, useGapDim, useAfterGap} from '../motifs';
import {V, Tx, mono, lerp, smooth, seg, cl01, mix, dk, Jar, Seed, Keeper, walker, onFig, Wall, Room, roomPts, KeyOnCord, KeyShape, Cord, Plate, PLATE, Pt, CodeBox, MLine} from '../world';
import {GAP_BODY, ONE_BODY, RESULT_1, DL1_A, DL1_B, DL2_A, DL2_B, DL_OUT, DLF_OUT, ARC_NEW} from '../code';

const dedent = (t: string) => { const L = t.split('\n'); const n = Math.min(...L.filter(l => l.trim()).map(l => l.length - l.trimStart().length)); return L.map(l => l.slice(n)); };

// ------------------------------------------------------------------ S0401 Look, let go, write (pause)
const Slip: React.FC<{t: string; s?: number; dark?: number}> = ({t, s = 1, dark = 0}) => (
  <g transform={`scale(${s}) rotate(-6)`}>
    <rect x={-46} y={-62} width={92} height={56} rx={4} fill={mix(V.paper, '#07090c', dark)} stroke={mix(V.paperD, '#07090c', dark)} strokeWidth={3} />
    <text x={0} y={-20} fontFamily={mono} fontSize={40} fontWeight={700} fill={mix(V.ink, '#07090c', dark * 0.5)} textAnchor="middle">{t}</text>
  </g>
);
export const S0401: React.FC = () => {
  const S = useS();
  const f = S.f, s = 28, CX = 100, CW = 800;
  const dim = useGapDim(0.1), after = useAfterGap();
  const [l0, l1, l2] = dedent(GAP_BODY);
  const BY0 = 316, BY1 = 676; // the gap between the two locks
  const RX = 1250, FL = 760, RS = 1.05, R = roomPts(RX, FL, RS);
  const lift = S.on('gap') ? smooth(S.lin('gap', 36)) : 0;
  const KD = lerp(0.93, 0.3, lift), KS = 0.55, kx = (i: number) => CX + 66 + i * 74, ky = BY1 - 18;
  const hand: Pt = [-6, -424];
  // slips carried out through the door, one after another; later, labels carried back to the jar
  const slip = (i: number) => S.on('all', i * 6) ? cl01((f - S.at('all', i * 6)) / 22) : 0;
  const write = (i: number) => S.on('wrote', i * 6) ? cl01((f - S.at('wrote', i * 6)) / 20) : 0;
  const labelAt: Pt = [RX + 110 * RS, FL - (150 + 73) * RS];
  const landed = Array.from({length: 10}, (_, i) => i).filter(i => write(i) >= 1);
    return (<>
    <div style={{opacity: dim}}>
      <Svg>
        <Wall y={FL} x0={1200} top={180} />
        <Room x={RX} y={FL} s={RS} open={1} lit={0.8} jar={<Jar x={0} y={0} label="0" />} />
        <KeyOnCord hook={R.hook} key0={R.hook} s={RS} />
      </Svg>
    </div>
    {/* the gap, in deep shadow; the ten keepers are in there from the start */}
    <Fx x={CX} y={BY0} w={CW} h={BY1 - BY0} effects={[0, 1, 2].map(() => shadowsHighlights({shadows: 0.6 * lift}))}>
      <svg width={CW} height={BY1 - BY0} viewBox={`${CX} ${BY0} ${CW} ${BY1 - BY0}`} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={CX} y={BY0} width={CW} height={BY1 - BY0} rx={8} fill="#06080b" />
        {Array.from({length: 10}, (_, i) => <Keeper key={i} x={kx(i)} y={ky} s={KS} color={i % 2 ? C.blue : C.orange} dim={KD} noShadow
          hand2={slip(i) >= 1 ? hand : undefined} over={slip(i) >= 1 ? <g transform={`translate(${hand[0]},${hand[1]})`}><Slip t="0" dark={KD} /></g> : undefined} />)}
      </svg>
      <div style={{position: 'absolute', left: 32, top: 12, fontFamily: mono, fontSize: s, color: mix('#06080b', C.text, 0.35), whiteSpace: 'pre'}}>{l1}</div>
    </Fx>
    <CodeBox x={CX} y={BY0 - 92} s={s} w={CW} rows={1} lines={[{t: l0, row: 0, hl: S.on('lock') ? rgba(C.gold, 0.16 * S.ease('lock', 10)) : undefined}]} />
    <CodeBox x={CX} y={BY1 + 6} s={s} w={CW} rows={1} lines={[{t: l2, row: 0, hl: S.on('write') ? rgba(C.gold, 0.16 * S.ease('write', 10)) : undefined}]} />
    <div style={{opacity: dim}}>
      <H at="now" color={C.red}>Look, let go, write</H>
      <Illus x={CX + CW - 156} y={BY0 - 134} t="for example" />
      {S.on('lock') ? <Lab x={CX + CW + 24} y={BY0 - 72} s={26} o={S.ease('lock', 12)}>lock, read, let go</Lab> : null}
      {S.on('wait') ? <Lab x={CX + CW + 24} y={BY0 + 14} s={26} o={S.ease('wait', 12)}>wait a moment</Lab> : null}
      {S.on('write') ? <Lab x={CX + CW + 24} y={BY1 + 26} s={26} o={S.ease('write', 12)}>lock again, write</Lab> : null}
    </div>
    <Question at="q" x={CX} y={800} w={1060}>Ten threads, all starting together. What does it print?</Question>
    <Ring x={1660} y={870} />
    {after > 0 ? <Svg>
      {Array.from({length: 10}, (_, i) => { const t = slip(i); if (t <= 0 || t >= 1) return null; const b = onFig(kx(i), ky, KS, hand); const e = smooth(t);
        return <g key={i} transform={`translate(${lerp(labelAt[0], b[0], e)},${lerp(labelAt[1], b[1], e) + Math.sin(t * Math.PI) * 60})`}><Slip t="0" s={lerp(1, KS, e)} /></g>; })}
      {Array.from({length: 10}, (_, i) => { const t = write(i); if (t <= 0 || t >= 1) return null; const a = onFig(kx(i), ky, KS, hand), e = smooth(t);
        return <g key={i} transform={`translate(${lerp(a[0], labelAt[0], e)},${lerp(a[1], labelAt[1], e) - Math.sin(t * Math.PI) * 110})`}><rect x={-44} y={-31} width={88} height={62} rx={5} fill={V.paper} stroke={V.paperD} strokeWidth={2} /><Tx x={0} y={16} s={46} m c={V.ink}>1</Tx></g>; })}
      {landed.map((i, k) => <g key={i} transform={`translate(${labelAt[0] + ((k * 7) % 3 - 1) * 0.8},${labelAt[1] + (k % 2) * 0.8}) rotate(${((k * 5) % 3 - 1) * 0.6}) scale(${RS})`}>
        <rect x={-44} y={-31} width={88} height={62} rx={5} fill={V.paper} stroke={V.paperD} strokeWidth={2} /><Tx x={0} y={16} s={46} m c={V.ink}>1</Tx></g>)}
    </Svg> : null}
    {S.on('wrote', 24) ? <Lab x={RX - 40} y={FL + 24} s={26} c={C.gold} o={S.ease('wrote', 12, 24)}>1, over 1, over 1 …</Lab> : null}
    {S.on('gap', 30) ? <Lab x={CX + CW + 24} y={BY0 + 70} s={28} w={290} c={C.red} o={S.ease('gap', 14, 30)}>not locked: all ten in here, each holding 0</Lab> : null}
    {S.on('race') ? <Lab x={CX + CW + 24} y={BY0 + 200} s={28} w={290} c={C.red} o={S.ease('race', 12)}>a race condition, and it compiles</Lab> : null}
    <TerminalCard x={CX} y={830} s={26} at="one" d={10} cmd="" w={300} lines={[{t: RESULT_1, at: 'one', d: 16}]} />
    {S.on('fast') ? <Lab x={CX + 330} y={866} s={26} o={S.ease('fast', 12)}>without the wait, 1,000 runs on one laptop: 10 in 981, fewer in 19</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 One visit
export const S0402: React.FC = () => {
  const S = useS();
  const f = S.f, s = 30, Y = 320, LX = 100, RXc = 1000, W = 850, lh = s * 1.5, DX = 1.9;
  const A = dedent(GAP_BODY), B = dedent(ONE_BODY);
  const pull = seg(f, S.at('visit'), S.at('visit', 30)), morph = seg(f, S.at('visit', 30), S.at('visit', 52));
  const top = (y: number, r: number) => y + 22 + r * lh + 5, bot = (y: number, r: number) => y + 22 + (r + 1) * lh - 5;
  const leftLines: MLine[] = [...A.map((t, i) => ({t, row: i, dx: DX, o: 1 - morph, key: 'a' + i})), ...B.map((t, i) => ({t, row: i, dx: DX, o: morph, key: 'b' + i}))];
  const gx = LX + 28, rx = RXc + 28;
  const mid = (bot(Y, 0) + top(Y, 2)) / 2;
  const that = S.on('that') ? S.ease('that', 12) : 0;
  return (<>
    <H at="fix" color={C.red}>One visit</H>
    <Lab x={LX} y={Y - 50} s={28} o={1 - morph}>lock, let go, lock again</Lab>
    <Lab x={LX} y={Y - 50} s={28} c={C.green} o={morph}>one visit</Lab>
    <Lab x={RXc} y={Y - 50} s={28} c={C.green}>one visit</Lab>
    <CodeBox x={LX} y={Y} s={s} w={W} rows={3} lines={leftLines} />
    <CodeBox x={RXc} y={Y} s={s} w={W} rows={3} lines={B.map((t, i) => ({t, row: i, dx: DX, hl: i === 2 && that ? rgba(C.gold, 0.16 * that) : undefined}))} />
    <Svg>
      {pull < 1 ? <>
        <Cord pts={[[gx, top(Y, 0)], [gx, lerp(bot(Y, 0), mid, pull)]]} rest={30} s={1.05} coils={6} />
        <Cord pts={[[gx, lerp(top(Y, 2), mid, pull)], [gx, bot(Y, 2)]]} rest={30} s={1.05} coils={6} />
      </> : <Cord pts={[[gx, top(Y, 0)], [gx, bot(Y, 2)]]} rest={110} s={1.05} coils={14} />}
      <Cord pts={[[rx, top(Y, 0)], [rx, bot(Y, 2)]]} rest={110} s={1.05} coils={14} />
    </Svg>
    {S.on('held') ? <Lab x={RXc} y={Y + 206} s={30} c={C.gold} o={S.ease('held', 12)}>one lock, held for both steps</Lab> : null}
    {S.on('right') ? <Lab x={LX} y={640} s={48} c={C.text} w={1700} o={S.ease('right', 14)}>A lock doesn't make the program right.</Lab> : null}
    {S.on('one') ? <Lab x={LX} y={716} s={40} c={C.dim} w={1700} o={S.ease('one', 14)}>It makes sure one thread at a time is inside.</Lab> : null}
    {S.on('decide') ? <Lab x={LX} y={820} s={44} c={C.gold} w={1700} o={S.ease('decide', 14)}>What has to happen together is yours to decide.</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ wheat and barley: the shared picture for S0403 and S0404
const FLw = 880, WS = 1.0, WX = 100, BX = 880;
const Rw = roomPts(WX, FLw, WS, 300), Rb = roomPts(BX, FLw, WS, -80);
const reelOf = (R: {hook: Pt}): Pt => [R.hook[0] + PLATE.reelDx * WS, R.hook[1] + PLATE.reelDy * WS];
const WheatBarley: React.FC<{keyW: Pt; keyB: Pt; rotW?: number; rotB?: number; floorNums?: number; children?: React.ReactNode}> = ({keyW, keyB, rotW = 0, rotB = 0, floorNums = 0, children}) => (
  <g>
    <Wall y={FLw} x0={40} x1={1220} top={200} />
    {floorNums > 0 ? <g opacity={floorNums * 0.85}>
      <Tx x={WX + 110} y={FLw + 100} s={96} c="#c9a14a">1</Tx>
      <Tx x={BX + 110} y={FLw + 100} s={96} c="#c9a14a">2</Tx>
    </g> : null}
    <Room x={WX} y={FLw} s={WS} door="wheat" jar={<Jar x={0} y={0} />} plateX={300} />
    <Room x={BX} y={FLw} s={WS} door="barley" jar={<Jar x={0} y={0} />} plateX={-80} />
    {children}
    <Cord pts={[reelOf(Rw), keyW]} rest={150} />
    <Cord pts={[reelOf(Rb), keyB]} rest={150} />
    <g transform={`translate(${keyW[0]},${keyW[1]}) rotate(${rotW})`}><KeyShape /></g>
    <g transform={`translate(${keyB[0]},${keyB[1]}) rotate(${rotB})`}><KeyShape /></g>
  </g>
);
const KX = 1260, KW = 620, ks = 0.92;
const Threads: React.FC<{a: MLine[]; b: MLine[]}> = ({a, b}) => (<>
  <Lab x={KX} y={222} s={24} c={C.orange}>first thread</Lab>
  <CodeBox x={KX} y={256} s={22} w={KW} rows={2} lines={a} border={C.orange} />
  <Lab x={KX} y={392} s={24} c={C.blue}>second thread</Lab>
  <CodeBox x={KX} y={426} s={22} w={KW} rows={2} lines={b} border={C.blue} />
</>);

// ------------------------------------------------------------------ S0403 Each waiting for the other
export const S0403: React.FC = () => {
  const S = useS();
  const f = S.f;
  const t1 = S.at('first'), t2 = S.at('wants'), t3 = S.at('second'), t4 = S.at('second', 50);
  // each stands at its own plate, takes the key, turns, and walks to the other door's plate; they cross in the middle
  const OA = Rw.hook[0] + 80, BA = Rb.hook[0] - 80;
  const oW = walker(f, [[0, OA], [t2 + 6, OA], [t2 + 76, BA]], ks);
  const bW = walker(f, [[0, BA], [t4, BA], [t4 + 70, OA]], ks);
  const oFlip = f < t2 + 6, bFlip = f >= t4;
  const takeO = seg(f, t1 + 4, t1 + 16), takeB = seg(f, t3 + 4, t3 + 16);
  const H0: Pt = [84, -246];
  const hO = onFig(oW.x, FLw, ks, H0, oFlip), hB = onFig(bW.x, FLw, ks, H0, bFlip);
  const keyW: Pt = [lerp(Rw.hook[0], hO[0], takeO), lerp(Rw.hook[1], hO[1], takeO)], keyB: Pt = [lerp(Rb.hook[0], hB[0], takeB), lerp(Rb.hook[1], hB[1], takeB)];
  // at the other plate: the free hand reaches for a key that isn't there
  const reachO = seg(f, t2 + 78, t2 + 90), reachB = seg(f, t4 + 72, t4 + 84);
  const blinds = S.on('never') ? smooth(S.lin('never', 44)) : 0;
  const hlA = (r: number, cue: string) => S.on(cue) ? rgba(C.orange, 0.2 * S.ease(cue, 10)) : undefined;
  const hlB = (r: number, cue: string, d = 0) => S.on(cue, d) ? rgba(C.blue, 0.22 * S.ease(cue, 10, d)) : undefined;
  const tg = termGeom(KX, 580, 22);
  const curOn = S.on('second', 30) && Math.floor(f / 15) % 2 === 0;
  return (<>
    <Svg>
      <WheatBarley keyW={keyW} keyB={keyB} rotW={(oFlip ? 30 : -30) * takeO} rotB={(bFlip ? 30 : -30) * takeB}>
        <Keeper x={oW.x} y={FLw} s={ks} flip={oFlip} color={C.orange} walk={oW.walk} hand={takeO > 0 ? H0 : undefined} hand2={reachO > 0 ? [lerp(30, 112, reachO), lerp(-60, -270, reachO)] : undefined} />
        <Keeper x={bW.x} y={FLw} s={ks} flip={bFlip} color={C.blue} walk={bW.walk} hand={takeB > 0 ? H0 : undefined} hand2={reachB > 0 ? [lerp(30, 112, reachB), lerp(-60, -270, reachB)] : undefined} />
      </WheatBarley>
    </Svg>
    {/* the building shut for the night: blinds close over the whole picture */}
    <Fx x={40} y={200} w={1180} h={800} effects={[venetianBlinds({progress: blinds, direction: 'horizontal', slats: 16})]}>
      <svg width={1180} height={800} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 16}, (_, i) => <g key={i}>
          <rect x={0} y={i * 50} width={1180} height={50} fill="#1d222a" opacity={0.9} />
          <rect x={0} y={i * 50} width={1180} height={7} fill="#454d5a" opacity={0.9} />
          <rect x={0} y={i * 50 + 43} width={1180} height={7} fill="#0c0e12" opacity={0.9} />
        </g>)}
      </svg>
    </Fx>
    <H at="other" color={C.red}>Each waiting for the other</H>
    <Illus x={KX + KW - 160} y={186} t="for example" />
    <Threads a={[{t: DL1_A, row: 0, hl: hlA(0, 'first')}, {t: DL1_B, row: 1, hl: hlA(1, 'wants')}]} b={[{t: DL2_A, row: 0, hl: hlB(0, 'second')}, {t: DL2_B, row: 1, hl: hlB(1, 'second', 40)}]} />
    <TerminalCard x={KX} y={580} s={22} at="first" cmd="" w={KW} rows={3} lines={[{t: DL_OUT.split('\n')[0], at: 'first', d: 14}, {t: DL_OUT.split('\n')[1], at: 'second', d: 14}]} />
    {curOn ? <div style={{position: 'absolute', left: KX + 32, top: tg.lineTop(2) + 4, width: 13, height: 26, background: rgba(C.text, 0.85)}} /> : null}
    {S.on('each') ? <Lab x={240} y={290} s={30} c={C.text} o={S.ease('each', 12)}>each holds what the other one needs</Lab> : null}
    {S.on('dead') ? <Lab x={240} y={340} s={34} c={C.red} o={S.ease('dead', 12)}>deadlock: no error, no panic, no end</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 Agree on an order
export const S0404: React.FC = () => {
  const S = useS();
  const f = S.f;
  const swap = seg(f, S.at('order'), S.at('order', 24));
  const nums = S.on('wheat') ? S.ease('wheat', 20) : 0;
  const n0 = S.at('now'), fin = S.at('finish');
  // orange: wheat key, then barley key, finishes and leaves; blue waits at door 1 with empty hands, then goes 1, then 2
  const OA = Rw.hook[0] + 80, BA = Rb.hook[0] - 80, WA = Rw.hook[0] - 80;
  const oW = walker(f, [[0, OA], [n0 + 14, OA], [n0 + 64, BA], [fin + 6, BA], [fin + 30, 1080]], ks);
  const oGone = 1 - seg(f, fin + 20, fin + 30);
  const bW = walker(f, [[0, -160], [n0 + 6, -160], [n0 + 60, WA], [fin + 18, WA], [fin + 40, BA]], ks);
  const oFlip = f < n0 + 14;
  const H0: Pt = [84, -246];
  const hO = onFig(oW.x, FLw, ks, H0, oFlip), hB = onFig(bW.x, FLw, ks, H0);
  const oW1 = seg(f, n0, n0 + 12), oB1 = seg(f, n0 + 66, n0 + 78);
  const bW1 = seg(f, fin + 12, fin + 20), bB1 = seg(f, fin + 40, fin + 48);
  const homeE = (f0: number) => { const t = (f - f0) / 14; return t <= 0 ? 0 : t >= 1.6 ? 1 : 1 - Math.exp(-4.2 * t) * Math.cos(4.6 * t); };
  const at = (a: Pt, b: Pt, p: number): Pt => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const off = (h: Pt, d: number): Pt => [h[0] + d, h[1] + 8];
  const H1 = fin, H2 = fin + 58;
  let keyW: Pt = Rw.hook, keyB: Pt = Rb.hook;
  if (f < H1) { keyW = at(Rw.hook, hO, oW1); keyB = at(Rb.hook, off(hO, 12), oB1); }
  else if (f < fin + 12) { keyW = at(hO, Rw.hook, homeE(H1)); keyB = at(off(hO, 12), Rb.hook, homeE(H1)); }
  else if (f < H2) { keyW = at(Rw.hook, hB, bW1); keyB = at(Rb.hook, off(hB, 12), bB1); }
  else { keyW = at(hB, Rw.hook, homeE(H2)); keyB = at(off(hB, 12), Rb.hook, homeE(H2)); }
  const oHold = f >= n0 && f < H1, bHold = f >= fin + 12 && f < H2;
  const out = DLF_OUT.split('\n');
  const outAt = [n0 + 14, n0 + 80, fin + 22, fin + 50, H2 + 4];
  return (<>
    <Svg>
      <WheatBarley keyW={keyW} keyB={keyB} floorNums={nums}>
        {oGone > 0 ? <Keeper x={oW.x} y={FLw} s={ks} flip={oFlip} color={C.orange} walk={oW.walk} hand={oHold ? H0 : undefined} o={oGone} /> : null}
        <Keeper x={bW.x} y={FLw} s={ks} color={C.blue} walk={bW.walk} hand={bHold ? H0 : undefined} />
      </WheatBarley>
    </Svg>
    <H at="cure" color={C.green}>Agree on an order</H>
    <Illus x={KX + KW - 160} y={186} t="for example" />
    <Threads a={[{t: DL1_A, row: 0}, {t: DL1_B, row: 1}]} b={[{t: DL2_A, row: lerp(0, 1, swap), key: 'a', o: 1 - 0.9 * Math.sin(Math.PI * swap)}, {t: DL2_B, row: lerp(1, 0, swap), key: 'b', o: 1 - 0.9 * Math.sin(Math.PI * swap)}]} />
    <TerminalCard x={KX} y={580} s={22} at="cure" cmd="" w={KW} rows={5} lines={out.map((t, i) => ({t, at: outAt[i]}))} />
    {S.on('holding') ? <Lab x={240} y={290} s={30} c={C.blue} o={S.ease('holding', 12)}>blue waits at door 1, holding nothing</Lab> : null}
    {S.on('check') ? <Lab x={240} y={340} s={30} c={C.gold} o={S.ease('check', 12)}>the compiler won't check the order for you</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0405 The same pair again
const Packet: React.FC<{x: number; y: number; w: number; h: number; head: string; rows: [string, string, number][]; type: string; typeP: number; warn: React.ReactNode; warnP: number; c: string}> = ({x, y, w, h, head, rows, type, typeP, warn, warnP, c}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: 'linear-gradient(180deg,#efe6cf,#ddd1b2)', borderRadius: 8, boxShadow: '0 20px 40px rgba(0,0,0,.5)', fontFamily: FONT, color: V.ink, overflow: 'hidden'}}>
    <div style={{height: 84, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontWeight: 800, color: '#fff8e8', letterSpacing: 1}}>{head}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 84, height: 14, background: `repeating-linear-gradient(90deg, ${dk(c, 0.2)} 0 10px, transparent 10px 20px)`, opacity: 0.6}} />
    <div style={{position: 'absolute', left: 36, top: 126, fontFamily: mono, fontSize: 40, fontWeight: 700, color: dk(c, 0.35), opacity: typeP}}>{type}</div>
    {rows.map(([k, v, p], i) => <div key={i} style={{position: 'absolute', left: 36, right: 36, top: 214 + i * 96, height: 84, borderTop: `3px solid ${rgba('#2c2620', 0.25)}`}}>
      <div style={{fontSize: 26, fontWeight: 700, color: '#6d6350', marginTop: 8}}>{k}</div>
      <div style={{fontFamily: mono, fontSize: 36, fontWeight: 700, color: V.ink, opacity: p, transform: `translateX(${(1 - p) * 20}px)`}}>{v}</div>
    </div>)}
    <svg width={w} height={90} style={{position: 'absolute', left: 0, top: 412}}>
      {[[0.2, 40, -18], [0.36, 58, 24], [0.5, 34, -6], [0.64, 56, 30], [0.8, 38, -24]].map(([fx, y, r], i) => <Seed key={i} x={fx * w} y={y} s={1.5} rot={r} c={i % 2 ? dk(V.seed, 0.1) : V.seed} />)}
    </svg>
    <div style={{position: 'absolute', left: 36, right: 36, bottom: 26, height: 120, borderTop: `3px dashed ${rgba('#8a3b32', 0.5)}`, display: 'flex', alignItems: 'center', gap: 22, opacity: warnP}}>{warn}</div>
  </div>
);
export const S0405: React.FC = () => {
  const S = useS();
  const f = S.f, Y = 210, W = 600, PH = 640, LX = 220, RX = 1100;
  const p = (cue: string, d = 0) => S.on(cue, d) ? S.ease(cue, 16, d) : 0;
  const edge = seg(f, S.at('same', 44), S.at('same', 84));
  const ringIcon = <svg width={110} height={100} viewBox="-55 -50 110 100"><path d="M-30,-10 A32,32 0 0 1 26,-18" fill="none" stroke="#8a3b32" strokeWidth={8} /><polygon points="26,-34 40,-12 16,-10" fill="#8a3b32" /><path d="M30,10 A32,32 0 0 1 -26,18" fill="none" stroke="#8a3b32" strokeWidth={8} /><polygon points="-26,34 -40,12 -16,10" fill="#8a3b32" /></svg>;
  const crossIcon = <svg width={120} height={100} viewBox="0 0 120 100"><path d="M10,90 C40,60 70,40 110,10" stroke={V.cord} strokeWidth={9} fill="none" /><path d="M10,10 C40,40 70,60 110,90" stroke={V.cord} strokeWidth={9} fill="none" /><circle cx={10} cy={10} r={9} fill={V.steelD} /><circle cx={110} cy={10} r={9} fill={V.steelD} /></svg>;
  return (<>
    <H at="pair" color={C.red}>The same pair again</H>
    <div style={{opacity: S.ease('pair', 16)}}>
      <Packet x={LX} y={Y} w={W} h={PH} head="one thread" c="#7d6a45" type="Rc<RefCell<T>>" typeP={p('change', 30)} rows={[['shares ownership', 'Rc<T>', p('owners')], ["changes what's inside", 'RefCell<T>', p('change')]]}
        warn={<>{ringIcon}<div style={{fontSize: 30, fontWeight: 800, color: '#8a3b32'}}>watch for: cycles</div></>} warnP={p('ring')} />
      <Packet x={RX} y={Y} w={W} h={PH} head="several threads" c="#3f6a78" type="Arc<Mutex<T>>" typeP={p('same', 30)} rows={[['shares ownership', 'Arc<T>', p('same')], ["changes what's inside", 'Mutex<T>', p('same', 16)]]}
        warn={<>{crossIcon}<div style={{fontSize: 30, fontWeight: 800, color: '#8a3b32'}}>watch for: deadlocks</div></>} warnP={p('dl')} />
    </div>
    {/* the straight edge: the lines match */}
    {edge > 0 && edge < 1 ? <div style={{position: 'absolute', left: LX - 40, top: Y + 200 + edge * 200, width: RX + W - LX + 80, height: 10, borderRadius: 5, background: '#c8ccd3', boxShadow: '0 6px 12px rgba(0,0,0,.4)'}} /> : null}
    {edge >= 1 ? [0, 1].map(i => <div key={i} style={{position: 'absolute', left: LX + W, top: Y + 214 + i * 96 + 14, width: RX - LX - W, textAlign: 'center', fontFamily: FONT, fontSize: 56, lineHeight: '56px', color: C.green, fontWeight: 800, opacity: S.ease('same', 10, 84)}}>=</div>) : null}
    <RustCard x={LX} y={Y + PH + 26} s={24} at="mut" code={ARC_NEW} />
    {S.on('mut', 10) ? <Lab x={LX + 640} y={Y + PH + 44} s={28} c={C.gold} o={S.ease('mut', 12, 10)}>no <span style={{fontFamily: mono}}>mut</span>, and the number still changed</Lab> : null}
    {S.on('interior') ? <Lab x={LX + 640} y={Y + PH + 84} s={28} c={C.text} o={S.ease('interior', 12)}>that's interior mutability</Lab> : null}
  </>);
};
