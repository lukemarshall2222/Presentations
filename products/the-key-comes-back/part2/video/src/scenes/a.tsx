// Cold open; One value, several threads.
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard} from '../rustkit';
import {Lab, Illus} from '../motifs';
import {V, Tx, mono, lerp, smooth, seg, cl01, mix, dk, Seed, PlantingBoard, holeAt, BOARD, Corridor, proj, wallAffine, wallMatrix, applyM, Plate, KeyShape, Cord, Tag, Pt, Jar, Keeper, walker, onFig, Wall, Room, roomPts, KeyOnCord, PLATE} from '../world';
import {CM_NEW, RC_NEW, ARC_NEW, GAP_READ, RESULT_10, RESULT_1} from '../code';

// ------------------------------------------------------------------ S0001 Ten threads, plus one each
export const S0001: React.FC = () => {
  const S = useS();
  const f = S.f;
  const tries = [
    {code: CM_NEW, cue: 'first', res: 'E0382', c: C.red, rAt: S.at('first', 30)},
    {code: RC_NEW, cue: 'second', res: 'E0277', c: C.red, rAt: S.at('second', 30)},
    {code: ARC_NEW, cue: 'third', res: RESULT_10, c: C.green, rAt: S.at('prints', 4)},
    {code: GAP_READ, cue: 'fourth', res: RESULT_1, c: C.gold, rAt: S.at('one', 4)},
  ];
  const cs = 25, pos = (i: number) => [150 + (i % 2) * 880, 204 + Math.floor(i / 2) * 178];
  // the board, in its own units, placed at the right
  const BX = 560, BY = 720, BS = 0.92;
  const cover = seg(f, S.at('first'), S.at('first', 22)) * (1 - seg(f, S.at('prints', -6), S.at('prints', 12)));
  const stamp2 = S.on('second') ? S.sp('second', 6, {damping: 11}) : 0;
  // where seed i is (board units)
  const seed = (i: number): [number, number, number] => {
    const [hx, hy] = holeAt(0, 0, i);
    const appear = S.on('ten', i * 3) ? S.sp('ten', i * 3) : 0;
    const restY = -120;
    let x = hx, y = restY - (1 - appear) * 60, r = -20 + i * 4;
    const d1 = S.at('prints', 6 + i * 5);
    if (f >= d1) { const t = cl01((f - d1) / 13); y = lerp(restY, hy - 2, t * t); r = lerp(r, 8, t); if (t >= 1) y = hy - 2 - Math.max(0, Math.sin((f - d1 - 13) / 3) * 10 * Math.exp(-(f - d1 - 13) / 6)); }
    const up = S.at('one', -14 + i * 1.5);
    if (f >= up) { const t = smooth((f - up) / 14); y = lerp(hy - 2, restY, t); x = hx; }
    const d2 = S.at('one', 6 + i * 4);
    if (f >= d2) { const [h0x, h0y] = holeAt(0, 0, 0); const t = cl01((f - d2) / 14); x = lerp(hx, h0x + (i % 2 ? 5 : -5), smooth(t)); y = lerp(restY, h0y - 2 - i * 20, t * t); r = lerp(r, (i % 2 ? 1 : -1) * (8 + i), t); }
    return [x, y, r * (appear > 0 ? 1 : 1)];
  };
  // the count shown on the board's end plate
  let count = 0;
  for (let i = 0; i < 10; i++) if (f >= S.at('prints', 6 + i * 5 + 12)) count = i + 1;
  if (f >= S.at('one', -6)) count = 0;
  if (f >= S.at('one', 6 + 4 + 12)) count = 1;
  const endGlow = S.on('end') ? S.ease('end', 16) : 0;
  return (<>
    {tries.map((t, i) => {
      const [CX, y] = pos(i);
      const r = f >= t.rAt ? Math.min(1, (f - t.rAt) / 8) : 0;
      return <React.Fragment key={i}>
        {S.on(t.cue) ? <div style={{position: 'absolute', left: CX - 64, top: y + 18, width: 46, height: 46, borderRadius: 23, background: rgba(C.text, 0.1), border: `2px solid ${rgba(C.text, 0.5)}`, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.text, textAlign: 'center', lineHeight: '42px', opacity: S.ease(t.cue, 10)}}>{i + 1}</div> : null}
        <RustCard x={CX} y={y} s={cs} at={t.cue} code={t.code} w={660} />
        {r > 0 ? <div style={{position: 'absolute', left: CX, top: y + 96, transform: `scale(${0.6 + 0.4 * S.sp(0, t.rAt)})`, transformOrigin: 'left top', opacity: r,
          fontFamily: mono, fontSize: 28, fontWeight: 700, color: t.c, background: rgba(t.c, 0.12 + 0.1 * endGlow), border: `2.5px solid ${rgba(t.c, 0.75)}`, borderRadius: 12, padding: '6px 16px', whiteSpace: 'pre', boxShadow: endGlow ? `0 0 ${24 * endGlow}px ${rgba(t.c, 0.35)}` : undefined}}>{t.res}</div> : null}
      </React.Fragment>;
    })}
    {S.on('fourth') ? <Illus x={pos(3)[0] + 200} y={pos(3)[1] + 106} t="for example" o={S.ease('fourth', 12)} /> : null}
    <Svg>
      <g transform={`translate(${BX},${BY}) scale(${BS})`} opacity={S.ease('ten', 14)}>
        <PlantingBoard x={0} y={0}>
          {/* the count plate at the board's end */}
          <g transform="translate(-150,30)">
            <rect x={0} y={0} width={124} height={130} rx={14} fill={V.brassD} />
            <rect x={6} y={6} width={112} height={118} rx={10} fill={V.brass} />
            <rect x={20} y={24} width={84} height={82} rx={8} fill="#1a1510" />
            <Tx x={62} y={88} s={64} m c={V.brassL}>{count}</Tx>
          </g>
        </PlantingBoard>
        {Array.from({length: 10}, (_, i) => { const [x, y, r] = seed(i); return S.on('ten', i * 3) ? <Seed key={i} x={x} y={y} rot={r} s={1.5} /> : null; })}
        {cover > 0 ? <g transform={`translate(0,${(1 - cover) * -420})`} opacity={Math.min(1, cover * 2)}>
          <rect x={-24} y={-26} width={BOARD.w + 48} height={BOARD.h + 52} rx={20} fill="#3a4250" />
          <rect x={-24} y={-26} width={BOARD.w + 48} height={18} rx={9} fill="#566072" />
          {Array.from({length: 7}, (_, i) => <rect key={i} x={10 + i * 148} y={0} width={4} height={BOARD.h} fill="#2c333e" />)}
          <g transform={`translate(${BOARD.w / 2},${BOARD.h / 2 + 34}) rotate(-4)`}>
            <g opacity={1 - stamp2}><rect x={-200} y={-86} width={400} height={112} rx={12} fill="none" stroke={C.red} strokeWidth={8} /><Tx x={0} y={0} s={92} m c={C.red}>E0382</Tx></g>
            {stamp2 > 0 ? <g transform={`scale(${1.6 - 0.6 * stamp2})`} opacity={Math.min(1, stamp2 * 1.5)}><rect x={-200} y={-86} width={400} height={112} rx={12} fill="none" stroke={C.red} strokeWidth={8} /><Tx x={0} y={0} s={92} m c={C.red}>E0277</Tx></g> : null}
          </g>
        </g> : null}
      </g>
    </Svg>
    {S.on('ten', 10) ? <Lab x={BX} y={BY + 192} w={BOARD.w * BS} center s={26} o={S.ease('ten', 12, 10)}>ten threads, one number</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const f = S.f;
  // the plate on the right wall, between the first two doors
  const ZP = 640, YH = -10, U = 0.62;
  const M = wallAffine(1, ZP, YH, U);
  const hook = applyM(M, [0, 0]), reel = applyM(M, [PLATE.reelDx, PLATE.reelDy]);
  // the key: from the foreground to the hook, along the corridor (world coordinates, then projected)
  const t0 = S.at('pull', 4), t1 = t0 + 44;
  const raw = cl01((f - t0) / (t1 - t0)), tt = raw * raw * (3 - 2 * raw) * 0.4 + raw * raw * 0.6;
  const A: [number, number, number] = [-40, 40, 300], B: [number, number, number] = [300 - 4, YH, ZP];
  const W = A.map((a, i) => lerp(a, B[i], tt)) as [number, number, number];
  let kp = raw < 1 ? proj(...W) : hook;
  const k = 0.62 * P(W[2]);
  // the tap, then two swings
  const after = f - t1;
  const swing = after > 0 ? 26 * Math.exp(-after / 22) * Math.sin(after / 6.2) : (raw > 0 ? -18 * raw : -10);
  if (after > 0 && after < 6) kp = [hook[0] - 6 * Math.sin(after / 6 * Math.PI), hook[1]];
  const turn = after > 30 ? Math.cos(Math.PI * (1 - smooth((after - 30) / 26))) : -1; // the tag turns to face us
  const tagTurn = Math.abs(turn) < 0.08 ? 0.08 * Math.sign(turn || 1) : turn;
  const ttl = S.ease('title', 22), sub = S.ease('sub', 20);
  return (<>
    <Svg>
      <Corridor lights={[0.55, 0.5, 0.45, 0.4, 0.35, 0.3]} />
      <g transform={wallMatrix(1, ZP, YH, U)}><Plate x={0} y={0} /></g>
      <Cord pts={[reel, kp]} rest={110} s={Math.max(0.7, k * 0.9)} />
      <g transform={`translate(${kp[0]},${kp[1]}) rotate(${swing}) scale(${k})`}>
        <KeyShape tagTurn={tagTurn} tag={<Tag w={330} h={96}>{tagTurn > 0 ? <Tx x={-180} y={59} s={30} c={V.ink} w={800}>The Key Comes Back</Tx> : null}</Tag>} />
      </g>
    </Svg>
    <div style={{position: 'absolute', left: 110, top: 176, opacity: ttl, transform: `translateY(${(1 - ttl) * 30}px)`, fontFamily: FONT, fontWeight: 800, fontSize: 112, lineHeight: 1.02, color: C.text, textShadow: '0 6px 30px rgba(0,0,0,.6)'}}>The Key<br />Comes Back</div>
    <div style={{position: 'absolute', left: 116, top: 424, opacity: sub, transform: `translateY(${(1 - sub) * 20}px)`, fontFamily: FONT, fontWeight: 600, fontSize: 40, color: C.dim}}>sharing data between threads in Rust</div>
  </>);
};
const P = (Z: number) => 800 / Z;

// ------------------------------------------------------------------ S0101 Sending, or sharing
export const S0101: React.FC = () => {
  const S = useS();
  const f = S.f, FL = 880, ks = 0.92;
  const t0 = S.at('thread');
  const cr = walker(f, [[t0, -160], [t0 + 110, 250]], ks), or = walker(f, [[t0 + 10, -160], [t0 + 140, 760]], ks), bl = walker(f, [[t0 + 20, -160], [t0 + 150, 1150]], ks);
  const orTurned = f > t0 + 140; // orange turns round to face the counter
  const split = S.ease('send', 18);
  const cnt = S.on('send') ? S.sp('send', 6) : 0;
  // the jar in the left half: in cream's hands, over the counter, in orange's
  const handC = onFig(cr.x, FL, ks, [92, -214]), handO = onFig(or.x, FL, ks, [92, -214], orTurned);
  const pass = S.on('one') ? smooth(S.lin('one', 30)) : 0;
  const jx = lerp(handC[0], handO[0], pass), jy = lerp(handC[1], handO[1], pass) - Math.sin(pass * Math.PI) * 120;
  const holdC = S.on('send', 10) && pass < 0.05, holdO = pass > 0.95;
  const empty = S.on('gone') ? S.ease('gone', 14) : 0;
  // right half
  const lit = S.ease('other', 24);
  const SX = 1450, SY = 620; // shelf top centre
  const come = (k: number) => S.on('same', k * 10) ? smooth(S.lin('same', 56, k * 10)) : 0;
  const reachP = (k: number) => (S.on('several', k * 8) ? smooth(S.lin('several', 22, k * 8)) : 0) - (S.on('out', k * 5) ? 0.3 * smooth(S.lin('out', 16, k * 5)) : 0);
  const b2x = lerp(1150, 1200, come(0)), o2x = lerp(2080, 1700, come(1)), c2x = lerp(2080, 1600, come(2));
  const w2 = (k: number, a: number, b: number) => come(k) > 0 && come(k) < 1 ? Math.abs(b - a) * come(k) / (38 * ks) : undefined;
  // hand targets (figure units) towards the jar, stopping short
  const tgt = (x: number, flip: boolean, s: number, k: number, fy = FL): Pt => {
    const dx = ((flip ? x - SX : SX - x) - 112) / s, dy = (SY - 70 - fy) / s;
    const rest: Pt = [8, -46 - 186 + 186 - 100];
    const p = reachP(k);
    return [lerp(rest[0], dx, p), lerp(rest[1], dy, p)];
  };
  const cS = 0.74, cY = 790; // the keeper behind the shelf
  return (<>
    <Svg>
      <Wall y={FL} />
      {/* right half: the shelf, lit on "the other way" */}
      <rect x={960} y={-60} width={1000} height={FL + 60} fill={V.warm} opacity={0.07 * lit} />
      <ellipse cx={SX} cy={SY - 40} rx={330} ry={260} fill={V.warm} opacity={0.12 * lit} />
      {lit > 0 ? <Keeper x={c2x} y={cY} s={cS} flip color={C.text} walk={w2(2, 2080, 1600)} hand={tgt(c2x, true, cS, 2, cY)} o={lit} /> : null}
      <g opacity={0.25 + 0.75 * lit}>
        <rect x={SX - 190} y={SY} width={380} height={22} rx={4} fill={V.wood} /><rect x={SX - 190} y={SY + 18} width={380} height={8} fill={V.woodD} />
        {[-160, 140].map(d => <rect key={d} x={SX + d} y={SY + 24} width={20} height={FL - SY - 24} fill={V.woodD} />)}
        <rect x={SX - 160} y={SY + 120} width={320} height={12} fill={V.woodD} />
        <Jar x={SX} y={SY} s={0.9} label="5" ls={44} />
      </g>
      {lit > 0 ? <>
        <Keeper x={b2x} y={FL} s={ks} color={C.blue} hand={tgt(b2x, false, ks, 0)} walk={w2(0, 1150, 1200)} />
        <Keeper x={o2x} y={FL} s={ks} flip color={C.orange} walk={w2(1, 2080, 1700)} hand={tgt(o2x, true, ks, 1)} />
      </> : <Keeper x={bl.x} y={FL} s={ks} color={C.blue} walk={bl.walk} />}
      {/* left half: the counter and the pass */}
      {cnt > 0 ? <g transform={`translate(0,${(1 - cnt) * 60})`} opacity={Math.min(1, cnt * 1.4)}>
        <rect x={400} y={FL - 230} width={190} height={230} fill={V.woodD} /><rect x={386} y={FL - 246} width={218} height={24} rx={5} fill={V.wood} />
        <rect x={386} y={FL - 246} width={218} height={7} rx={3} fill={V.woodL} />
        {[0, 1].map(i => <rect key={i} x={420 + i * 82} y={FL - 200} width={68} height={170} rx={6} fill="none" stroke={V.wood} strokeWidth={4} opacity={0.6} />)}
      </g> : null}
      <Keeper x={cr.x} y={FL} s={ks} color={C.text} walk={cr.walk} hand={holdC ? [92, -214] : S.on('one') ? [lerp(92, 74, empty), lerp(-214, -168, empty)] : undefined} hand2={holdC ? [104, -222] : S.on('one') ? [lerp(104, 88, empty), lerp(-222, -176, empty)] : undefined} />
      <Keeper x={or.x} y={FL} s={ks} flip={orTurned} color={C.orange} walk={or.walk} hand={holdO ? [92, -214] : (orTurned && S.on('one', -10) ? [92, -214] : undefined)} hand2={holdO ? [104, -222] : undefined} />
      {S.on('send', 10) ? <Jar x={jx} y={jy + 56} s={0.62} label="5" ls={44} o={S.ease('send', 10, 10)} /> : null}
      <line x1={960} y1={220} x2={960} y2={FL - 10} stroke={C.line} strokeWidth={4} opacity={split} />
    </Svg>
    <In0 at="thread" out="send" x={0} w={1920} y={200}><span style={{color: C.dim}}>threads: parts of a program running alongside each other</span></In0>
    <In0 at="send" x={0} w={960} y={200}><span style={{color: C.orange}}>send</span><span style={{color: C.dim}}>: one owner at a time</span></In0>
    <In0 at="other" x={960} w={960} y={200}><span style={{color: C.gold}}>share</span><span style={{color: C.dim}}>: one value, several owners</span></In0>
  </>);
};
/** A centred caption line that fades in (and out). */
const In0: React.FC<{at: string; out?: string; x: number; w: number; y: number; children: React.ReactNode}> = ({at, out, x, w, y, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const o = S.ease(at, 14) * (out ? 1 - S.lin(out, 10) : 1);
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text, opacity: o, transform: `translateY(${(1 - o) * 14}px)`}}>{children}</div>;
};

// ------------------------------------------------------------------ S0102 Mutual exclusion
/** A keeper going into a room: outside until the step, then inside the doorway (room units). */
export const S0102: React.FC = () => {
  const S = useS();
  const f = S.f, FL = 900, RS = 1.15, RX = 700, ks = 0.95;
  const R = roomPts(RX, FL, RS);
  const doorC = RX + 110 * RS;
  // orange: comes from the right to the plate, takes the key, goes in; comes out on "the next one" and leaves left
  const a = S.at('one'), k = S.at('ask'), n = S.at('next');
  const oW = walker(f, [[a, 2080], [a + 70, R.hook[0] + 120], [k + 16, R.hook[0] + 120], [k + 60, doorC], [n + 5, doorC], [n + 42, -200]], ks);
  const oIn = f >= k + 70 && f < n + 5;
  const oFlip = f < k + 60 || f >= n + 5;
  // blue: arrives on "waits", reaches for the empty plate, stands; takes the key after it comes home, goes in
  const w = S.at('waits');
  const bW = walker(f, [[w, 2080], [w + 54, R.hook[0] + 130], [n + 18, R.hook[0] + 130], [n + 32, doorC]], ks);
  const bIn = f >= n + 37;
  const doorOpen = Math.max(seg(f, k + 56, k + 66) * (1 - seg(f, k + 76, k + 88)), seg(f, n, n + 5) * (1 - seg(f, n + 40, n + 46)), seg(f, n + 30, n + 35));
  // the key: on the plate; in orange's hand; through the door; home; in blue's hand; through the door
  const hand = (x: number, fl: boolean): Pt => onFig(x, FL, ks, [86, -250], fl);
  const takeO = seg(f, k, k + 14), home1 = f >= n + 6, takeB = seg(f, n + 14, n + 19);
  let key: Pt = R.hook, keyHidden = false, rot = 0, via: Pt[] = [];
  if (takeO > 0 && !home1) { const h = hand(oW.x, oFlip); key = [lerp(R.hook[0], h[0], takeO), lerp(R.hook[1], h[1], takeO)]; rot = -30 * takeO; }
  if (oIn && !home1) { key = R.gap; keyHidden = true; }
  if (home1) { const t = (f - n - 6) / 10; const e = t >= 1 ? 1 : 1 - Math.exp(-4 * t) * Math.cos(5 * t); key = [lerp(R.gap[0], R.hook[0], cl01(e)), lerp(R.gap[1], R.hook[1], e)]; rot = t < 1.6 ? 20 * Math.exp(-3 * t) * Math.sin(t * 9) : 0; }
  if (takeB > 0) { const h = hand(bW.x, true); key = [lerp(R.hook[0], h[0], takeB), lerp(R.hook[1], h[1], takeB)]; rot = -30 * takeB; }
  if (bIn) { key = R.gap; keyHidden = true; }
  const bReach = S.on('waits', 54) ? smooth(S.lin('waits', 12, 54)) * (1 - smooth(S.lin('waits', 14, 80))) : 0;
  const inside = <>
    {oIn ? <Keeper x={110} y={-14} s={ks / RS * 0.94} color={C.orange} dim={0.15} hand={[90, -230]} /> : null}
    {bIn ? <Keeper x={110} y={-14} s={ks / RS * 0.94} color={C.blue} dim={0.15} hand={[90, -230]} /> : null}
  </>;
  const occupied = (oIn || bIn) ? 1 : 0;
  return (<>
    <Svg>
      <Wall y={FL} />
      <Room x={RX} y={FL} s={RS} door="data" open={doorOpen} lit={Math.max(occupied, doorOpen)} jar={<Jar x={0} y={0} label="5" />} inside={inside} />
      <KeyOnCord hook={R.hook} key0={key} via={via} rot={rot} s={RS} hideKey={keyHidden} />
      {!oIn && f >= a ? <Keeper x={oW.x} y={FL} s={ks} flip={oFlip} color={C.orange} walk={oW.walk} hand={takeO > 0 && !home1 && !oIn ? [86, -250] : undefined} /> : null}
      {!bIn && f >= w ? <Keeper x={bW.x} y={FL} s={ks} flip color={C.blue} walk={bW.walk} hand={takeB > 0 ? [86, -250] : bReach > 0 ? [lerp(40, 96, bReach), lerp(-150, -268, bReach)] : undefined} /> : null}
    </Svg>
    <H at="tool" color={C.teal}>Mutual exclusion</H>
    {S.on('mutual') ? <Lab x={1240} y={250} s={40} c={C.text} o={S.ease('mutual', 14)}><span style={{fontFamily: mono, color: C.teal}}>mutex</span> = <span style={{color: C.gold}}>mut</span>ual <span style={{color: C.gold}}>ex</span>clusion</Lab> : null}
    {S.on('one') ? <Lab x={1240} y={316} s={30} o={S.ease('one', 14)}>one room, one key: one thread at a time</Lab> : null}
    {S.on('waits', 50) ? <Lab x={1240} y={382} s={30} c={C.blue} o={S.ease('waits', 14, 50) * (1 - S.lin('next', 10, 20))}>the plate is empty: wait</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0103 Two rules people forget
export const S0103: React.FC = () => {
  const S = useS();
  const f = S.f, FL = 900, RS = 1.05, RX = 560, ks = 0.92;
  const R = roomPts(RX, FL, RS), doorC = RX + 110 * RS;
  const swap = S.ease('rust', 26, 26); // the plain door and hook give way to the real lock and the cord
  const peel = S.on('rust') ? S.lin('rust', 30) : 0;
  const f1 = S.at('f1'), f2 = S.at('f2');
  const bW = walker(f, [[f1, 2080], [f1 + 62, doorC]], ks);
  const bIn = f >= f1 + 66;
  const oOut = f >= f2;
  const oW = walker(f, [[f2 + 6, doorC], [f2 + 70, -220]], ks);
  const open = Math.max(seg(f, f1 + 50, f1 + 60) * (1 - seg(f, f1 + 72, f1 + 84)), seg(f, f2, f2 + 8) * (1 - seg(f, f2 + 20, f2 + 30)));
  const pocket = seg(f, f2 + 6, f2 + 18);
  const inside = <>
    {(!oOut || f < f2 + 6) ? <Keeper x={70} y={-14} s={ks / RS * 0.92} color={C.orange} dim={0.15} hand={[120, -236]} hand2={[130, -226]} /> : null}
    {bIn ? <Keeper x={150} y={-14} s={ks / RS * 0.92} flip color={C.blue} dim={0.15} hand={[130, -236]} /> : null}
  </>;
  // the queue at the hook
  const q = [0, 1, 2, 3].map(i => {
    const at = i < 2 ? S.at('bad') - 20 : S.at('forever', (i - 2) * 16);
    const w = walker(f, [[at, 2080 + i * 40], [at + 56, 1010 + i * 150]], ks);
    return {w, at};
  });
  const qO = 1 - swap;
  return (<>
    <Svg>
      <Wall y={FL} />
      <g opacity={1 - swap}>
        <Room x={RX} y={FL} s={RS} plain plate={false} open={open} lit={0.35} jar={<Jar x={0} y={0} label="5" />} inside={inside} />
        {/* the plain hook */}
        <g transform={`translate(${R.hook[0]},${R.hook[1]})`}><rect x={-14} y={-24} width={28} height={40} rx={6} fill={V.woodD} /><path d="M0,0 L0,22 Q0,34 12,34 Q22,34 22,24" stroke="#59606b" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
      </g>
      {swap > 0 ? <g opacity={swap}>
        <Room x={RX} y={FL} s={RS} jar={<Jar x={0} y={0} label="5" />} />
        <KeyOnCord hook={R.hook} key0={R.hook} s={RS} />
      </g> : null}
      {q.map(({w, at}, i) => f >= at ? <Keeper key={i} x={w.x} y={FL} s={ks} flip color={i % 2 ? '#7d8796' : '#8e8a80'} walk={w.walk} o={qO} /> : null)}
      {!bIn && f >= f1 ? <Keeper x={bW.x} y={FL} s={ks} flip color={C.blue} walk={bW.walk} /> : null}
      {oOut && f >= f2 + 6 ? <Keeper x={oW.x} y={FL} s={ks} flip color={C.orange} walk={oW.walk} hand={[lerp(90, 20, pocket), lerp(-240, -150, pocket)]}
        over={<g transform="translate(28,-136) rotate(30) scale(0.55)" opacity={pocket}><KeyShape /></g>} /> : null}
      {oOut && f < f2 + 6 ? null : null}
    </Svg>
    {/* the printed notice, taped beside the hook */}
    {peel < 1 ? <div style={{position: 'absolute', left: 1010, top: 236, width: 470, padding: '20px 26px', boxSizing: 'border-box', background: '#ece6d6', borderRadius: 4, boxShadow: '0 10px 24px rgba(0,0,0,.45)', fontFamily: FONT, color: V.ink,
      transformOrigin: '50% 0%', transform: `translate(${peel * 120}px,${peel * peel * 700}px) rotate(${-1.5 + peel * 38}deg)`, opacity: 1 - seg(f, S.at('rust', 18), S.at('rust', 30))}}>
      <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: '#8a3b32', marginBottom: 10}}>Store room rules</div>
      {['Take the lock before you touch the data.', "Give it back when you've finished."].map((t, i) => {
        const hl = S.on(i ? 'r2' : 'r1') ? S.ease(i ? 'r2' : 'r1', 14) : 0, bad = S.on(i ? 'f2' : 'f1') ? S.ease(i ? 'f2' : 'f1', 12) : 0;
        return <div key={i} style={{fontSize: 28, fontWeight: 600, lineHeight: 1.3, margin: '6px 0', padding: '2px 6px', borderRadius: 6, background: `rgba(255,191,94,${0.35 * hl})`, display: 'flex', gap: 12}}>
          <span style={{fontWeight: 800}}>{i + 1}.</span><span style={{textDecoration: bad > 0.5 ? 'line-through' : undefined, textDecorationColor: '#b23a32', textDecorationThickness: 4}}>{t}</span></div>;
      })}
      {[[-12, -10], [420, -12]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: 64, height: 24, background: 'rgba(230,222,180,.75)', transform: `rotate(${i ? 20 : -16}deg)`}} />)}
    </div> : null}
    <H at="bad" color={C.orange}>Two rules people forget</H>
    <Illus x={1520} y={144} t="illustration" o={1 - swap} />
    {S.on('rust', 40) ? <>
      <Lab x={RX - 20} y={440} s={30} c={C.teal} o={S.ease('rust', 14, 40)}>a real lock</Lab>
      <Lab x={R.hook[0] + 70} y={R.hook[1] + 60} s={30} c={V.cordL} o={S.ease('rust', 14, 54)}>and a cord that brings the key home</Lab>
    </> : null}
  </>);
};
