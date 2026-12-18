// S6: wait for it
import React, {useMemo} from 'react';
import {invert} from '@remotion/effects/invert';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {C, FONT, MONO, HAND, rgba, useS, P, Park, Sv, Tx, mix, seg, ease, cl01, Vignette, Hand, Parcel, DropSite, dropG, LampPost, PinAt, Bench, Bell, TH, BW, BH, Wall, wallG, PinToken, KeyToken} from '../world';
import {Illus, Note, Fx, Lanes} from '../series';
import {RustCard, CompilerMessage} from '../rustkit';
import {Matter, bakeMatter, snapAt} from '../lib3d';
import {Head} from './c';
import * as code from '../code';

type K = string | number;
/** A small brass tag on a chain, engraved with a bench number. */
const BrassTag: React.FC<{x: number; y: number; t: string; o?: number; fx?: number; fy?: number}> = ({x, y, t, o = 1, fx, fy}) => (
  <g opacity={o}>
    {fx !== undefined ? <path d={`M${fx},${fy} L${x},${y - 22}`} stroke={P.brass} strokeWidth={3} strokeDasharray="5 3" /> : null}
    <rect x={x - 64} y={y - 22} width={128} height={44} rx={10} fill={P.brass} stroke={P.brassLo} strokeWidth={3} />
    <text x={x} y={y + 9} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#3a2a08">{t}</text>
  </g>
);

// ------------------------------------------------------------------ S0601 · the wrong bench
export const S0601: React.FC = () => {
  const S = useS();
  const VX = 90, VY = 420, VW = 1730, VH = 560, ground = VH * 0.86;
  const b3 = {x: 520, y: ground - 70}, b7 = {x: 1300, y: ground - 70};
  const tagIn = S.lin('handle', 14);
  const what = S.ease('moved', 40);
  const kx = mix(b3.x, b7.x, what), ky = b3.y - 40;
  const ring = seg(S.f, S.at('old', 6), S.at('old', 50));
  const night = S.lin('old', 24, 4);
  return <>
    <RustCard code={code.BLOCK_SENDER} x={90} y={130} s={30} at="handle" d={-10} hl={[{line: 2, at: 'handle', color: C.gold}]} />
    <Head x={1020} y={150} at="hand" s={34}>so far: park and unpark by hand</Head>
    <Head x={1020} y={220} at="which" s={34} c={C.gold}>which thread should send wake?</Head>
    <Head x={1020} y={290} at="catch" s={30} c={C.red}>what if the receiver moved?</Head>
    <Vignette x={VX} y={VY} w={VW} h={VH} id="v61" ground={0.86} dusk={0.9}>
      <Bench x={b3.x} y={b3.y} w={300} label="bench 3" />
      <Bench x={b7.x} y={b7.y} w={300} label="bench 7" />
      {/* the night closing in round bench 7 */}
      {night > 0 ? <rect x={0} y={0} width={VW} height={VH} fill={`rgba(5,8,14,${0.5 * night})`} /> : null}
      {/* the key waits on bench 3; in the dashed what-if it is carried to bench 7 */}
      <KeyToken x={b3.x} y={ky} s={0.8} o={what > 0 ? 0.35 : 1} />
      {what > 0 ? <g opacity={0.9}><KeyToken x={kx} y={ky} s={0.8} />
        <rect x={kx - 60} y={ky - 46} width={180} height={92} rx={14} fill="none" stroke={C.text} strokeWidth={3} strokeDasharray="10 8" /></g> : null}
      {what > 0 ? <text x={(b3.x + b7.x) / 2} y={ky - 70} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.text} opacity={S.lin('moved', 10)}>what if…</text> : null}
      {/* the pin token, with its tag on a chain: the receiving thread */}
      <PinToken x={900} y={120} s={1} o={S.lin(0, 12, 6)} />
      <BrassTag x={900} y={230} t="bench 3" o={tagIn} fx={900} fy={150} />
      <text x={900} y={50} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={TH.A} opacity={S.lin(0, 12, 6)}>Sender</text>
      {/* the bell rings over the empty bench 3 */}
      <Bell x={b3.x + 30} y={b3.y - 270} ring={ring} s={1.4} />
      {ring > 0 ? <text x={b3.x} y={b3.y - 300} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text} opacity={S.lin('old', 10)}>unpark()</text> : null}
    </Vignette>
  </>;
};

// ------------------------------------------------------------------ S0602 · a negative of a pointer (invert)
export const S0602: React.FC = () => {
  const S = useS();
  const KX = 1440, KY = 470;
  const neg = S.lin('raw', 14);
  const lay = S.ease('phantom', 30, 6);
  const chain = S.ease('never', 24);
  const px = mix(1700, KX + 70, lay), py = mix(720, KY + 10, lay);
  return <>
    <RustCard code={code.BLOCK_RECEIVER} x={90} y={130} s={26} at={0} d={4} hl={[{line: 2, at: 'phantom', from: 14, to: 36, color: C.violet}]} />
    <Head x={90} y={370} at="created" s={30} c={C.dim} out="split">keep the receiver on the thread that created it</Head>
    <RustCard code={code.BLOCK_SPLIT} x={90} y={420} s={26} at="split" d={-4} hl={[{line: 5, at: 'split', d: 10, color: TH.A}, {line: 9, at: 'split', d: 40, color: C.violet}]} />
    <Sv>
      {/* the key hangs from a paper size tag */}
      <path d={`M${KX},${KY - 140} V${KY - 40}`} stroke={P.paperLo} strokeWidth={3} />
      <rect x={KX - 80} y={KY - 200} width={160} height={60} rx={6} fill={P.paper} />
      <text x={KX} y={KY - 160} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#3a2c1c">8 bytes</text>
      <KeyToken x={KX} y={KY} s={1.3} rot={90} />
      <text x={KX - 100} y={KY - 160} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={26} fill={TH.main}>Receiver</text>
      {/* the chain to bench 3 */}
      {chain > 0 ? <g opacity={chain}>
        <path d={`M${KX},${KY + 60} Q${KX - 50},${KY + 200} ${KX - 30},${KY + 300}`} stroke={C.slate} strokeWidth={7} strokeDasharray="14 6" fill="none" />
        <rect x={KX - 140} y={KY + 300} width={220} height={60} rx={10} fill={P.wood} />
        <text x={KX - 30} y={KY + 340} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.text}>bench 3</text>
        <text x={KX + 60} y={KY + 220} fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.red}>not <tspan fontFamily={MONO}>Send</tspan></text>
      </g> : null}
      {/* the pin token's tag: the sender now carries a thread handle too */}
      <g opacity={S.lin('split', 12, 60)}>
        <PinToken x={1620} y={950} s={0.8} />
        <path d="M1590,950 H1500" stroke={P.paperLo} strokeWidth={3} />
        <rect x={1330} y={920} width={170} height={60} rx={6} fill={P.paper} />
        <text x={1415} y={960} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#3a2c1c">16 bytes</text>
        <text x={1620} y={1004} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={TH.A}>Sender</text>
      </g>
    </Sv>
    {/* a raw pointer, as a photographic negative: there in the picture, with nothing to it */}
    {neg > 0 ? <Fx x={px - 110} y={py - 70} w={220} h={140} style={{opacity: neg * (1 - 0.35 * lay)}} effects={[invert({amount: 1})]}>
      <svg width={220} height={140}>
        <path d="M20,60 H170" stroke="#2a2f3a" strokeWidth={10} strokeLinecap="round" />
        <path d="M150,34 L196,60 L150,86 Z" fill="#2a2f3a" />
        <circle cx={26} cy={60} r={14} fill="none" stroke="#2a2f3a" strokeWidth={6} />
        <text x={110} y={126} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill="#2a2f3a">*const ()</text>
      </svg>
    </Fx> : null}
    <Note x={1560} y={250} w={300} at="nospace" s={26}>takes up no space: the tag doesn't change</Note>
    <Note x={1240} y={130} w={600} at="split" d={70} s={26}><span style={{fontFamily: MONO, fontStyle: 'normal'}}>{code.BLOCK_SIZES}</span></Note>
    <Illus x={90} y={972} t="illustration" />
  </>;
};

// ------------------------------------------------------------------ S0603 · the swing that looks over the wall (Matter.js)
const SW = {px: 160, py: 110, L: 360, wallTop: 456, lampX: 585, pinY: 370};
/** A seat on two chains. Two scripted impulses: a grey gust (woken for no reason) and an orange push (unpark). Returns
    the seat's track and when each arc peaks. When the pin is already in at a peak, the seat stops there. */
const bakeSwing = (gust: number, push: number, frames: number) => {
  let stopAt = -1;
  const track = bakeMatter(frames, (e) => {
    e.gravity.y = 1;
    const {Bodies, Body, Composite, Constraint} = Matter;
    const seat = Bodies.rectangle(SW.px, SW.py + SW.L, 120, 18, {frictionAir: 0.008, collisionFilter: {mask: 0}});
    const c1 = Constraint.create({pointA: {x: SW.px - 50, y: SW.py}, bodyB: seat, pointB: {x: -50, y: 0}, stiffness: 1, length: SW.L});
    const c2 = Constraint.create({pointA: {x: SW.px + 50, y: SW.py}, bodyB: seat, pointB: {x: 50, y: 0}, stiffness: 1, length: SW.L});
    Composite.add(e.world, [seat, c1, c2]);
    let prevVx = 0;
    return {track: [seat], each: (k) => {
      if (k === gust) Body.setVelocity(seat, {x: 8, y: 0});
      if (k === push) Body.setVelocity(seat, {x: 13, y: 0});
      // the swap at the top of an arc after the push finds the pin: the seat stops there
      const vx = seat.velocity.x;
      if (k > push + 2 && stopAt < 0 && prevVx > 0 && vx <= 0) { stopAt = k; Body.setStatic(seat, true); }
      prevVx = vx;
    }};
  }, 4);
  // peaks: where the seat stops rising (its highest points), for the looks
  const peaks: number[] = [];
  for (let k = 1; k < track.length - 1; k++) if (track[k][0].y < track[k - 1][0].y && track[k][0].y <= track[k + 1][0].y && track[k][0].y < SW.wallTop && track[k][0].x > SW.px) peaks.push(k);
  return {track, peaks, stopAt};
};
export const S0603: React.FC = () => {
  const S = useS();
  const VX = 1190, VY = 130, VW = 640, VH = 800, ground = VH * 0.8;
  const gust = S.at('noreason'), push = S.at('checks', -14);
  const B = useMemo(() => bakeSwing(gust, push, S.dur + 2), [gust, push, S.dur]);
  const b = snapAt(B.track, S.f)[0];
  const pinIn = S.ease('checks', 10, -30);
  const look = B.peaks.find((k) => Math.abs(S.f - k) < 10);
  const lifted = B.stopAt > 0 ? seg(S.f, B.stopAt + 4, B.stopAt + 26) : 0;
  const D = dropG(30, ground - 4 * BH, 4, 4, 2, 1, 40);
  const pk = (k: number) => k < push;
  return <>
    <RustCard code={code.BLOCK_SEND} x={90} y={130} s={26} at={0} d={4} hl={[{line: 4, at: 'unpark', color: TH.A}]} />
    <RustCard code={code.BLOCK_RECV} x={90} y={470} s={26} at="receive" d={-6} hl={[{line: 2, at: 'receive', d: 20, color: C.gold}, {line: 3, at: 'parks', color: C.blue}]} />
    <Head x={90} y={850} at="loop" s={30}>a parked thread can wake for no reason: check again</Head>
    <Vignette x={VX} y={VY} w={VW} h={VH} id="v63" ground={0.8} dusk={0.8}>
      {/* the swing frame and the seat, behind the wall */}
      <path d={`M${SW.px - 170},${ground} L${SW.px - 120},${SW.py - 10} H${SW.px + 120} L${SW.px + 170},${ground}`} stroke={P.ironLo} strokeWidth={12} fill="none" />
      {[-50, 50].map(dx => { const ca = Math.cos(b.a), sa = Math.sin(b.a), ex = b.x + dx * ca, ey = b.y + dx * sa; return <line key={dx} x1={SW.px + dx} y1={SW.py} x2={ex} y2={ey} stroke="#9aa1ab" strokeWidth={4} strokeDasharray="6 3" />; })}
      <g transform={`translate(${b.x},${b.y}) rotate(${(b.a * 180) / Math.PI})`}>
        <rect x={-60} y={-9} width={120} height={18} rx={6} fill={P.paper} />
        {lifted > 0 ? <Parcel x={0} y={-26} w={86} h={30} o={lifted} /> : null}
      </g>
      <LampPost x={SW.lampX} y={ground} h={560} lit={0.9} pin={pinIn} pinHover={pinIn} pinY={ground - SW.pinY} id="v63lp" />
      <Wall x={D.x} y={D.y} cols={4} rows={4} lc={2} lr={1} id="w63" inside={lifted < 1 ? <Parcel x={D.cx} y={D.cy} w={D.hw - 10} h={D.hh - 10} o={1 - lifted} /> : null} out={1} />
      {/* only from the top of an arc can it see over the wall to the lamp post */}
      {look !== undefined ? <g opacity={1 - Math.abs(S.f - look) / 10}>
        <path d={`M${snapAt(B.track, look)[0].x + 30},${snapAt(B.track, look)[0].y - 10} L${SW.lampX + 30},${SW.pinY}`} stroke={pk(look) ? C.slate : C.green} strokeWidth={4} strokeDasharray="10 7" />
        <text x={snapAt(B.track, look)[0].x} y={snapAt(B.track, look)[0].y - 40} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={pk(look) ? C.slate : C.green}>{pk(look) ? 'swap: false' : 'swap: true'}</text>
      </g> : null}
      {/* the gust and the push */}
      {Math.abs(S.f - gust) < 14 ? <g opacity={1 - Math.abs(S.f - gust) / 14}>{[0, 1, 2].map(i => <path key={i} d={`M${20 + i * 10},${SW.py + SW.L - 30 + i * 22} q50,-14 100,0`} stroke={C.slate} strokeWidth={5} fill="none" strokeLinecap="round" />)}
        <text x={40} y={SW.py + SW.L + 70} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.slate}>woken for no reason</text></g> : null}
      {Math.abs(S.f - push) < 14 ? <g opacity={1 - Math.abs(S.f - push) / 14}><Hand x={b.x - 70} y={b.y} ang={0} kind="glove" s={0.4} />
        <text x={40} y={SW.py + SW.L + 70} fontFamily={MONO} fontWeight={700} fontSize={26} fill={TH.A}>unpark()</text></g> : null}
      <text x={30} y={50} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text} opacity={S.lin('parks', 12)}>parked</text>
    </Vignette>
  </>;
};

// ------------------------------------------------------------------ S0604 · chained to its thread (irisWipe)
export const S0604: React.FC = () => {
  const S = useS();
  const LX = 90, LY = 500, LW = 1730, LH = 300;
  const mainY = 590, spawnY = 720;
  const sw = S.ease('swap', 30, 10);
  const strain = seg(S.f, S.at('swap', 30), S.at('swap', 46));
  // the receive line tries to move down to the spawned lane; its key's chain to main's lane holds it partway
  const recvY = mainY + (spawnY - mainY) * Math.min(sw, 0.42) + Math.sin(strain * Math.PI * 4) * 4 * (1 - strain);
  const sendY = mix(spawnY, mainY, sw);
  const iris = S.ease('nocompile', 40, -6);
  const keyX = 700;
  const r = mix(1500, 210, iris);
  return <>
    <RustCard code={code.BLOCK_TEST} x={90} y={130} s={26} at={0} d={4} out="swap" hl={[{line: 3, at: 'short', color: TH.A}, {line: 5, at: 'short', d: 20, color: TH.main}]} />
    <RustCard code={code.SWAPPED_TEST} x={90} y={130} s={26} at="swap" d={6} border={C.red} hl={[{line: 3, at: 'swap', d: 20, color: TH.main}, {line: 5, at: 'swap', d: 20, color: TH.A}]} />
    <Head x={1060} y={150} at="short" s={34} c={C.green}>send on one thread, receive on the other</Head>
    <Head x={1060} y={220} at="flex" s={32} c={C.gold}>only the thread that called split can receive</Head>
    <Head x={1060} y={290} at="fine" s={30} c={C.dim}>fine, useful, or very inconvenient</Head>
    <div style={{position: 'absolute', left: LX, top: LY, width: LW, height: LH, color: C.text}}>
      <svg width={LW} height={LH} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={0} y={0} width={LW} height={LH} rx={16} fill={C.panel} />
        {[['main', mainY, TH.main], ['spawned', spawnY, TH.A]].map(([t, y, c]) => <g key={t as string}>
          <line x1={200} y1={(y as number) - LY} x2={LW - 30} y2={(y as number) - LY} stroke={C.line} strokeWidth={4} />
          <text x={170} y={(y as number) - LY + 10} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={28} fill={c as string}>{t}</text>
        </g>)}
        {/* the key's chain, fixed to main's lane */}
        <path d={`M${keyX - LX - 120},${mainY - LY} Q${keyX - LX - 60},${recvY - LY + 20 * (1 - strain)} ${keyX - LX - 30},${recvY - LY + 4}`} stroke={C.slate} strokeWidth={6} strokeDasharray="12 5" fill="none" />
        <rect x={keyX - LX - 132} y={mainY - LY - 12} width={24} height={24} rx={4} fill={C.slate} />
      </svg>
      <div style={{position: 'absolute', left: keyX - LX + 56, top: recvY - LY - 20, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: TH.main, whiteSpace: 'nowrap'}}>receiver.receive()</div>
      <div style={{position: 'absolute', left: 1080, top: sendY - LY - 20, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: TH.A, whiteSpace: 'nowrap'}}>sender.send("hello world!")</div>
      <svg width={LW} height={LH} style={{position: 'absolute', left: 0, top: 0}}><KeyToken x={keyX - LX} y={recvY - LY + 4} s={0.6} /></svg>
    </div>
    {/* the iris closes on main's lane: a cover whose round hole shrinks onto the key */}
    {iris > 0 ? <Fx x={LX} y={LY} w={LW} h={LH} effects={[irisWipe({center: [(keyX - LX) / LW, (recvY - LY) / LH], points: 64, outerRadius: r, feather: 30})]}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: rgba(C.bg, 0.94)}} />
    </Fx> : null}
    <CompilerMessage text={[code.E0277, code.NOTE_PD, code.NOTE_RECV].join('\n')} x={90} y={846} s={26} at="nocompile" d={30} />
    <Illus x={1500} y={972} t="output trimmed" at="nocompile" d={36} />
  </>;
};
