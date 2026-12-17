// Chapters 0–1: cold open, four ideas, and the queue between tasks (S0001–S0104).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Ring} from '../kit';
import {W, ez, lin, sp, win, lerp, clamp01, Title, Lab, Illus, Cap, Code, Console, TaskCard, LG, wpt, cradlePt, cradleT, canFly, Wire, Cradle, Canister, Launcher, Desk, Svg} from '../motifs';
import {V, CODE, CON} from '../values';
import {TITLE} from '../script.mjs';
void Ring;

// ---------------------------------------------------------------- S0001 Pass it on, and wait
export const S0001: React.FC = () => {
  const S = useS();
  // signal lamp: three short flashes from {pass}, then the far window answers once
  const fp = S.f - S.at('pass');
  const flash = fp >= 0 && fp < 36 && fp % 12 < 6 ? 1 : 0;
  const answer = fp >= 46 && fp < 58 ? 1 : 0;
  // star: drifts in from {wait} and crosses the wire 40 frames later
  const wp = S.f - S.at('wait');
  const sx = 1400 + lerp(-250, 160, clamp01(wp / 64));
  const crossed = wp >= 40;
  const capO = ez(S, 'caps', 16);
  const titleO = ez(S, 'caps', 20, 6);
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center', opacity: titleO, transform: `translateY(${(1 - titleO) * -16}px)`, fontFamily: FONT, fontSize: 88, fontWeight: 800, color: C.text, letterSpacing: -1}}>{TITLE}</div>
      <Svg>
        <defs>
          <clipPath id="s1field"><circle cx={1400} cy={530} r={230} /></clipPath>
          <radialGradient id="s1beam"><stop offset="0" stopColor={W.amber} stopOpacity={0.9} /><stop offset="1" stopColor={W.amber} stopOpacity={0} /></radialGradient>
        </defs>
        {/* left: two stations on facing hills */}
        <rect x={110} y={250} width={820} height={540} rx={18} fill={W.night} stroke={C.line} strokeWidth={1.5} />
        {[...Array(40)].map((_, i) => <circle key={i} cx={130 + ((i * 197) % 780)} cy={270 + ((i * 89) % 220)} r={i % 5 === 0 ? 2 : 1.2} fill={rgba(W.ink, 0.5)} />)}
        <path d="M 110 790 L 110 600 Q 220 520 330 560 Q 400 590 470 690 L 520 790 Z" fill="#1a2330" />
        <path d="M 930 790 L 930 590 Q 820 530 720 560 Q 640 590 580 700 L 540 790 Z" fill="#1a2330" />
        <rect x={250} y={520} width={60} height={46} fill="#26303e" stroke={rgba(W.brass, 0.5)} /><path d="M 244 522 L 280 498 L 316 522 Z" fill="#26303e" />
        <rect x={740} y={524} width={64} height={46} fill="#26303e" stroke={rgba(W.brass, 0.5)} /><path d="M 734 526 L 772 500 L 810 526 Z" fill="#26303e" />
        <rect x={760} y={538} width={22} height={18} fill={answer ? W.amber : '#0b0f15'} />
        {answer ? <circle cx={771} cy={547} r={34} fill="url(#s1beam)" /> : null}
        <circle cx={318} cy={512} r={8} fill={flash ? W.amber : W.brassD} />
        {flash ? <><circle cx={318} cy={512} r={44} fill="url(#s1beam)" /><path d="M 326 506 L 740 530 L 740 556 L 326 518 Z" fill={rgba(W.amber, 0.16)} /></> : null}
        {/* right: the field of a transit instrument */}
        <rect x={990} y={250} width={820} height={540} rx={18} fill={W.night} stroke={C.line} strokeWidth={1.5} />
        <circle cx={1400} cy={530} r={236} fill="#000" stroke={W.brassD} strokeWidth={10} />
        <g clipPath="url(#s1field)">
          {[...Array(26)].map((_, i) => <circle key={i} cx={1180 + ((i * 131) % 440)} cy={320 + ((i * 71) % 420)} r={1.2} fill={rgba(W.ink, 0.45)} />)}
          <line x1={1400} y1={290} x2={1400} y2={770} stroke={rgba(W.ink, 0.7)} strokeWidth={1.5} />
          <line x1={1170} y1={530} x2={1630} y2={530} stroke={rgba(W.ink, 0.25)} strokeWidth={1} />
          {wp >= 0 ? <><circle cx={sx} cy={500} r={7} fill="#fffbe6" /><circle cx={sx} cy={500} r={16} fill={rgba('#fffbe6', 0.18)} /></> : null}
        </g>
        {crossed ? <g opacity={clamp01((wp - 40) / 6)}><path d="M 1400 790 L 1388 812 L 1412 812 Z" fill={W.amber} transform="translate(0,-38)" /><text x={1400} y={800} textAnchor="middle" fill={W.amber} fontFamily={MONO} fontSize={18} fontWeight={700}>transit</text></g> : null}
      </Svg>
      <Illus x={120} y={808} />
      <Cap x={110} y={860} w={820} o={capO}>pass data between tasks</Cap>
      <Cap x={990} y={860} w={820} o={capO}>wait for time</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0002 Four ideas to start
const SLOT = (i: number) => 150 + i * 412;
export const S0002: React.FC = () => {
  const S = useS();
  const cues = ['sw', 'aw', 'init', 'hw'];
  const slideIn = (i: number) => sp(S, cues[i]);
  const caps = [
    <>software task: an async function, started by <span style={{fontFamily: MONO, color: C.fn}}>spawn</span></>,
    <><span style={{fontFamily: MONO, color: C.kw}}>await</span>: wait here, let other work run</>,
    <>init: runs first, interrupts off, sets things up</>,
    <>hardware task: runs when its interrupt fires</>,
  ];
  // the await slot: a watch set aside on a ledge while a card slides past it
  const pass = lin(S, 'aw', 40, 12);
  const bar = ez(S, 'never', 12);
  return (
    <>
      <Title>Four ideas to start</Title>
      <Svg>
        <rect x={120} y={210} width={1680} height={500} rx={16} fill={W.wood} stroke={W.woodD} strokeWidth={8} opacity={ez(S, 'board', 14)} />
        {[0, 1, 2, 3].map(i => <rect key={i} x={SLOT(i)} y={250} width={380} height={420} rx={10} fill={rgba('#000', 0.28)} stroke={rgba(W.brass, 0.35)} strokeWidth={2} opacity={ez(S, 'board', 14, i * 3)} />)}
        {/* terminal on the board's edge, wired to the hardware card */}
        {S.on('hw') ? <g opacity={ez(S, 'hw', 14, 8)}>
          <rect x={1782} y={420} width={34} height={60} rx={6} fill={W.brassD} stroke={W.brass} strokeWidth={2} />
          <path d={`M 1782 450 Q 1740 450 1720 470`} fill="none" stroke={W.orange} strokeWidth={4} />
        </g> : null}
      </Svg>
      {/* 1: software task with its spawn() chit */}
      {S.on('sw') ? <div style={{position: 'absolute', left: SLOT(0) + 40, top: 300, opacity: slideIn(0), transform: `translateY(${(1 - slideIn(0)) * -60}px)`}}>
        <TaskCard x={0} y={0} name="software task" kind="sw" w={300} s={26} />
        <div style={{position: 'absolute', left: 150, top: 64, transform: 'rotate(-6deg)', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: '#2a2210', background: W.paper, padding: '4px 12px', borderRadius: 4, boxShadow: '0 4px 10px rgba(0,0,0,0.4)'}}>spawn()</div>
        <div style={{position: 'absolute', left: 168, top: 60, width: 10, height: 10, borderRadius: 5, background: W.red}} />
      </div> : null}
      {/* 2: await: the watch on a ledge, a card sliding past it */}
      {S.on('aw') ? <div style={{position: 'absolute', left: SLOT(1), top: 260, width: 380, height: 400, opacity: slideIn(1)}}>
        <Svg w={380} h={400}>
          <rect x={30} y={170} width={150} height={10} fill={W.woodD} />
          <circle cx={105} cy={130} r={36} fill={W.paper} stroke={W.brass} strokeWidth={6} />
          <circle cx={105} cy={88} r={7} fill="none" stroke={W.brass} strokeWidth={4} />
          <line x1={105} y1={130} x2={105} y2={106} stroke="#222" strokeWidth={3} /><line x1={105} y1={130} x2={124} y2={136} stroke="#222" strokeWidth={3} />
        </Svg>
        <div style={{position: 'absolute', left: 40, top: 44, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.kw}}>.await</div>
        <TaskCard x={lerp(-20, 170, pass)} y={210} name="other work" kind="sw" s={20} o={pass > 0 ? 1 : 0} />
      </div> : null}
      {/* 3: init, first in line, interrupts off */}
      {S.on('init') ? <div style={{position: 'absolute', left: SLOT(2) + 40, top: 300, opacity: slideIn(2), transform: `translateY(${(1 - slideIn(2)) * -60}px)`}}>
        <div style={{position: 'absolute', left: 0, top: -34, fontFamily: FONT, fontSize: 20, fontWeight: 800, color: W.steel, letterSpacing: 2}}>1ST</div>
        <TaskCard x={0} y={0} name="init" kind="init" w={300} s={26} />
        <div style={{position: 'absolute', left: 60, top: 62, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.bg, background: W.steel, padding: '3px 12px', borderRadius: '0 0 8px 8px'}}>interrupts off</div>
      </div> : null}
      {/* 4: hardware task, wired to the terminal; a red bar over .await */}
      {S.on('hw') ? <div style={{position: 'absolute', left: SLOT(3) + 40, top: 300, opacity: slideIn(3), transform: `translateY(${(1 - slideIn(3)) * -60}px)`}}>
        <TaskCard x={0} y={0} name="hardware task" kind="hw" w={300} s={26} />
        <div style={{position: 'absolute', left: 180, top: 90, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.kw, border: `2px solid ${rgba(C.kw, 0.6)}`, borderRadius: 6, padding: '2px 10px', opacity: S.on('never') ? 1 : 0}}>.await</div>
        <div style={{position: 'absolute', left: 172, top: 104, width: 120 * bar, height: 6, background: C.red, transform: 'rotate(-12deg)', transformOrigin: 'left center'}} />
      </div> : null}
      {caps.map((c, i) => (
        <div key={i} style={{position: 'absolute', left: SLOT(i) + 20, top: 540, width: 340, opacity: ez(S, cues[i], 14, 10), fontFamily: FONT, fontSize: 26, fontWeight: 600, color: W.paper, lineHeight: 1.3}}>{c}</div>
      ))}
      <Illus x={130} y={726} o={ez(S, 'board', 12)} />
    </>
  );
};

// ---------------------------------------------------------------- the line as drawn in chapter 1
export const G1: LG = {x0: 560, y0: 330, x1: 1480, y1: 262, cap: 5};

/** S0101 Made in init */
export const S0101: React.FC = () => {
  const S = useS();
  const g = G1;
  const wireP = ez(S, 'wire', 30);
  const cradle = (i: number) => ez(S, 'five', 12, (4 - i) * 6);
  const stat = ez(S, 'static', 16);
  const ends = ez(S, 'ends', 16);
  const hand = ez(S, 'hands', 30);
  const clone = ez(S, 'clone', 26);
  const ghost = win(S, 'one', 'one', 8, 0, 30);
  const shake = S.on('one') ? Math.sin((S.f - S.at('one')) / 2.2) * 6 * (1 - lin(S, 'one', 30)) : 0;
  // the pattern launcher sits at (430, 420); two copies slide down-left and down-right
  const l1 = [lerp(430, 300, clone), lerp(420, 470, clone)], l2 = [lerp(430, 470, clone), lerp(420, 470, clone)];
  const cardsO = ez(S, 'clone', 14, 18);
  const xs = cradlePt(g, 4)[0] - 50, xe = cradlePt(g, 0)[0] + 50;
  return (
    <>
      <Title>Made in init</Title>
      <Svg>
        <Wire g={g} p={wireP} />
        {[0, 1, 2, 3, 4].map(i => { const [x, y] = cradlePt(g, i); return <Cradle key={i} x={x} y={y} n={i + 1} o={cradle(i) > 0 ? 1 : 0} drop={cradle(i)} />; })}
        {S.on('five') ? <text x={(xs + xe) / 2} y={cradlePt(g, 2)[1] - 76} textAnchor="middle" fill={W.brassL} fontFamily={FONT} fontSize={26} fontWeight={800} opacity={ez(S, 'five', 12, 30)}>capacity {V.consts.capacity_s1}</text> : null}
        {stat > 0 ? <g opacity={stat}>
          <polygon points={`${xs},${g.y0 - 50 + (xs - g.x0) * (g.y1 - g.y0) / (g.x1 - g.x0)} ${xe},${g.y0 - 50 + (xe - g.x0) * (g.y1 - g.y0) / (g.x1 - g.x0)} ${xe},${g.y0 + 126 + (xe - g.x0) * (g.y1 - g.y0) / (g.x1 - g.x0)} ${xs},${g.y0 + 126 + (xs - g.x0) * (g.y1 - g.y0) / (g.x1 - g.x0)}`} fill="none" stroke={rgba(W.ink, 0.55)} strokeWidth={2} strokeDasharray="5 7" />
          <g transform={`translate(${xe - 70},${g.y1 + 150}) rotate(-8) scale(${lerp(1.6, 1, stat)})`}>
            <rect x={-56} y={-22} width={112} height={38} rx={4} fill="none" stroke={W.red} strokeWidth={3} />
            <text x={0} y={7} textAnchor="middle" fill={W.red} fontFamily={MONO} fontSize={24} fontWeight={800}>static</text>
          </g>
        </g> : null}
        <g transform={`translate(${shake},0)`}><Desk g={g} o={ends} label="r" /></g>
        {/* a ghost second desk, which fades */}
        {ghost > 0 ? <g opacity={ghost * 0.5} transform="translate(170,-10)"><Desk g={g} label="r?" /></g> : null}
        {clone > 0 ? <>
          <Launcher g={g} x={l1[0]} y={l1[1]} label="s.clone()" o={clone} />
          <Launcher g={g} x={l2[0]} y={l2[1]} label="s.clone()" o={clone} />
        </> : null}
        <Launcher g={g} x={430} y={420} label="s" o={ends * (1 - 0.7 * clone)} feeder={clone === 0} />
        {/* the r tag, carried by init from its card to the receiver's */}
        {S.on('ends') ? <g transform={`translate(${lerp(820, 1500, hand)},${lerp(560, 450, hand)})`} opacity={ends}>
          <rect x={-22} y={-18} width={44} height={34} rx={6} fill={W.paper} stroke={W.brass} strokeWidth={2} />
          <text x={0} y={8} textAnchor="middle" fill="#2a2210" fontFamily={MONO} fontSize={22} fontWeight={800}>r</text>
        </g> : null}
      </Svg>
      <TaskCard x={780} y={600} name="init" kind="init" o={ends} />
      <TaskCard x={1440} y={490} name="receiver" kind="sw" o={ez(S, 'hands', 14, 20)} />
      <TaskCard x={230} y={545} name="sender1" kind="sw" o={cardsO} s={22} />
      <TaskCard x={410} y={545} name="sender2" kind="sw" o={cardsO} s={22} />
      <Illus x={1600} y={190} o={wireP} />
      <Code x={100} y={680} w={820} s={21} code={CODE.s1_init} o={ez(S, 'wire', 14, 10)} hl={[{at: 'five', a: 4, b: 4}, {at: 'ends', a: 5, b: 5}, {at: 'hands', a: 6, b: 6}, {at: 'clone', a: 7, b: 8}]} />
      <Cap x={980} y={720} w={840} o={ez(S, 'wire', 14, 20)}>a wait queue: many senders, one receiver; memory set aside at start</Cap>
    </>
  );
};

/** S0102 Send */
export const S0102: React.FC = () => {
  const S = useS();
  const g = G1;
  const L = {x: 330, y: 460};
  const load = ez(S, 'load', 14);
  const pull = S.on('goes') ? Math.sin(Math.PI * clamp01((S.f - S.at('goes')) / 14)) : 0;
  const fly = ez(S, 'goes', 34, 8);
  const [cx, cy] = fly > 0 ? canFly(g, L.x, L.y - 60, cradleT(g, 0), fly) : [L.x, L.y - 60];
  const ghost = win(S, 'full', 'never', 12);
  const real = 1 - 0.8 * ghost;
  return (
    <>
      <Title>Send</Title>
      <Svg>
        <g opacity={real}>
          <Wire g={g} />
          {[0, 1, 2, 3, 4].map(i => { const [x, y] = cradlePt(g, i); return <Cradle key={i} x={x} y={y} n={i + 1} />; })}
          <Desk g={g} />
          <Launcher g={g} x={L.x} y={L.y} label="sender1" pull={pull} />
          {load > 0 ? <Canister x={cx} y={cy - 34 + 34 * fly} v={1} o={load} /> : null}
        </g>
        {ghost > 0 ? <g opacity={ghost}>
          <Wire g={g} />
          {[0, 1, 2, 3, 4].map(i => { const [x, y] = cradlePt(g, i); return <g key={i}><Cradle x={x} y={y} n={i + 1} /><Canister x={x} y={y} v="·" ghost /></g>; })}
          <Desk g={g} />
          <Launcher g={g} x={L.x} y={L.y} label="sender1" pull={1} />
          <Canister x={L.x} y={L.y - 94} v={1} />
          <text x={(g.x0 + g.x1) / 2} y={g.y0 + 170} textAnchor="middle" fill={W.amber} fontFamily={FONT} fontSize={28} fontWeight={800}>if the queue is full: nothing moves</text>
        </g> : null}
      </Svg>
      <TaskCard x={L.x - 100} y={L.y + 60} name="sender1" kind="sw" tick={S.on('goes', 44) ? ez(S, 'goes', 10, 44) * (1 - ghost) : 0} tag="await" tagO={ghost} />
      <Illus x={1600} y={190} />
      <Code x={100} y={700} w={1240} s={23} code={CODE.s1_sender1} o={ez(S, 0, 14, 6)} hl={[{at: 'load', a: 5, b: 5}]} />
    </>
  );
};

/** S0103 Receive */
export const S0103: React.FC = () => {
  const S = useS();
  const g = G1;
  const deskT = 1.0;
  // canister 1 in cradle 0, slides to the desk on {oldest}
  const m1 = ez(S, 'oldest', 18);
  const armA = (k: string, d: number) => (S.on(k, d) ? Math.sin(Math.PI * clamp01((S.f - S.at(k, d)) / 26)) : 0);
  // {until}: a canister arrives from the wire's start and is caught
  const arr = ez(S, 'until', 30);
  // {fifo}: 3, 4, 5 queue on the wire and leave in order
  const fq = ez(S, 'fifo', 16);
  const leave = (j: number) => ez(S, 'fifo', 16, 20 + j * 18);
  let arm = Math.max(armA('oldest', 12), armA('until', 26));
  [0, 1, 2].forEach(j => { arm = Math.max(arm, armA('fifo', 30 + j * 18)); });
  const slip = (k: string, d: number) => ez(S, k, 10, d);
  const t0 = cradleT(g, 0);
  const emptyTag = win(S, 'empty', 'until', 8, 0, 26);
  return (
    <>
      <Title>Receive</Title>
      <Svg>
        <Wire g={g} />
        {[0, 1, 2, 3, 4].map(i => { const [x, y] = cradlePt(g, i); return <Cradle key={i} x={x} y={y} n={i + 1} />; })}
        <Desk g={g} arm={arm} />
        {/* canister 1 */}
        {m1 < 1 || S.f < S.at('oldest', 24) ? (() => { const [x, y] = wpt(g, lerp(t0, deskT, m1)); return <Canister x={x} y={y} v={1} o={1 - lin(S, 'oldest', 8, 20)} />; })() : null}
        {/* the canister that arrives on {until} */}
        {S.on('until') && S.f < S.at('until', 40) ? (() => { const [x, y] = wpt(g, lerp(0, deskT, arr)); return <Canister x={x} y={y} v={2} o={1 - lin(S, 'until', 6, 34)} />; })() : null}
        {/* 3, 4, 5 */}
        {S.on('fifo') ? [0, 1, 2].map(j => {
          const home = cradleT(g, j) * fq;
          const t = lerp(home, deskT, leave(j));
          const [x, y] = wpt(g, t);
          return <Canister key={j} x={x} y={y} v={3 + j} o={(1 - lin(S, 'fifo', 6, 34 + j * 18)) * Math.min(1, fq * 2)} />;
        }) : null}
      </Svg>
      {/* slips read off at the desk */}
      {[['oldest', 18, '1'], ['until', 32, '2'], ['fifo', 36, '3'], ['fifo', 54, '4'], ['fifo', 72, '5']].map(([k, d, v], i) => S.on(k as string, d as number) ? (
        <div key={i} style={{position: 'absolute', left: 1500 + i * 62, top: 410, opacity: slip(k as string, d as number), transform: `translateY(${(1 - slip(k as string, d as number)) * -16}px) rotate(${(i % 2 ? 4 : -4)}deg)`, fontFamily: MONO, fontSize: 30, fontWeight: 800, color: '#2a2210', background: W.paper, padding: '4px 14px', borderRadius: 3}}>{v}</div>
      ) : null)}
      <TaskCard x={1450} y={520} name="receiver" kind="sw" tag="await" tagO={emptyTag} />
      <Illus x={1600} y={190} />
      <Code x={100} y={620} w={1180} s={23} code={CODE.s1_receiver} o={ez(S, 0, 14, 6)} hl={[{at: 'oldest', a: 4, b: 4}, {at: 'fifo', a: 4, b: 5}]} />
    </>
  );
};

/** S0104 Three senders, room for five */
export const S0104: React.FC = () => {
  const S = useS();
  const g: LG = {x0: 1150, y0: 330, x1: 1640, y1: 290, cap: 5, t0: 0.12, t1: 0.86};
  const prog = CODE.async_channel_rs;
  const nLines = prog.split('\n').length;
  const scroll = lerp(0, nLines - 24, ez(S, 'scroll', Math.max(30, S.at('rcv') - S.at('scroll') - 10)));
  const out = CON['async-channel'];
  // phases: receiver looks and steps aside; three senders each look, print and launch; receiver returns
  const sA = S.at('senders'), sB = S.at('back');
  const seg = (sB - sA) / 3;
  const sendP = (j: number) => clamp01((S.f - (sA + j * seg)) / seg);
  const backP = clamp01((S.f - sB) / Math.max(30, S.dur - sB - 30));
  const nOut = S.f < sA ? 0 : S.f < sB ? [0, 1, 2].reduce((n, j) => n + (sendP(j) > 0.2 ? 1 : 0), 0) : 3 + Math.min(3, Math.floor(backP * 3.6));
  const names = ['receiver', 'sender1', 'sender2', 'sender3'];
  // who is at the eyepiece, and where everyone stands
  const eye = {x: 1580, y: 620};
  const rAside = ez(S, 'rcv', 16, 26) * (1 - ez(S, 'back', 16));
  const queueX = (k: number) => eye.x - 160 - k * 128;
  const cardPos = (i: number): [number, number, number] => {
    if (i === 0) {
      if (!S.on('rcv')) return [queueX(0), eye.y, 1];
      return [lerp(eye.x - 160, eye.x + 100, rAside), lerp(eye.y, eye.y - 110, rAside), 1];
    }
    const j = i - 1;
    const p = sendP(j);
    if (p <= 0) { const k = j + (S.on('rcv', 26) ? 0 : 1) - [0, 1, 2].filter(q => q < j && sendP(q) >= 1).length; return [queueX(Math.max(0, k)), eye.y, 1]; }
    if (p < 0.85) return [eye.x - 160, eye.y, 1];
    return [lerp(eye.x - 160, eye.x + 140, (p - 0.85) / 0.15), eye.y + 60, 1 - (p - 0.85) / 0.15];
  };
  const filled = (j: number) => clamp01((sendP(j) - 0.35) / 0.4);
  const taken = (j: number) => clamp01((backP - j * 0.28) / 0.22);
  return (
    <>
      <Title>Three senders, room for five</Title>
      <Code x={100} y={190} w={860} h={740} s={18} code={prog} scroll={scroll} title="async-channel.rs" o={ez(S, 0, 12, 4)} />
      <Svg>
        <Wire g={g} />
        {[0, 1, 2, 3, 4].map(i => { const [x, y] = cradlePt(g, i); return <Cradle key={i} x={x} y={y} />; })}
        <Desk g={g} arm={[0, 1, 2].reduce((a, j) => Math.max(a, Math.sin(Math.PI * clamp01((backP - j * 0.28) / 0.22))), 0)} />
        {[0, 1, 2].map(j => { const p = sendP(j); return <Launcher key={j} g={g} x={1010 + j * 70} y={460} label={String(j + 1)} pull={p > 0.25 && p < 0.45 ? Math.sin(Math.PI * (p - 0.25) / 0.2) : 0} />; })}
        {[0, 1, 2].map(j => {
          const f = filled(j), tk = taken(j);
          if (f <= 0 || tk >= 1) return null;
          const [x, y] = tk > 0 ? wpt(g, lerp(cradleT(g, j), 1, tk)) : canFly(g, 1010 + j * 70, 400, cradleT(g, j), f);
          return <Canister key={j} x={x} y={y} v={j + 1} o={1 - clamp01((tk - 0.8) / 0.2)} />;
        })}
        {/* the transit instrument's eyepiece */}
        <g transform={`translate(${eye.x},${eye.y - 30})`}>
          <rect x={-14} y={-120} width={28} height={150} rx={6} fill={W.brassD} stroke={W.brass} strokeWidth={2} transform="rotate(20)" />
          <circle cx={0} cy={36} r={22} fill={W.night} stroke={W.brass} strokeWidth={4} />
          <rect x={-60} y={64} width={120} height={14} rx={4} fill={W.woodD} />
        </g>
      </Svg>
      {names.map((n, i) => { const [x, y, o] = cardPos(i); return <TaskCard key={n} x={x - 62} y={y - 14} name={n} kind="sw" s={18} o={o} tag="await" tagO={i === 0 ? rAside : 0} />; })}
      <Illus x={1660} y={190} />
      <Console x={1000} y={720} w={820} lines={out} n={nOut} s={21} />
    </>
  );
};
