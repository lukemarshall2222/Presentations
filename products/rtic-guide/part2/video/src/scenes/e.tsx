// Chapter 6: Hardware tasks (S0601, S0602, S0603, S0604, S0605).
import React from 'react';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {C, FONT, MONO, useS, Svg, rgba, Ring} from '../kit';
import {H, SERIF, HAND, Fx, Illus, Lab, Note, M, Sheet, CodePanel, Console, BellBoard, winBox, boardW, boardH, HouseView, room, DrawLine, polyLen, clamp01, lerp} from '../motifs';
import {V, L, num, lastNum} from '../values';

// ================================================================ S0601 Bind a task to an interrupt: a bell wire run through the walls
const H6 = {ox: 140, oy: 440, k: 1.25};
const HB6 = {x: 800, y: 268, k: 0.38};
const NAMES6 = ['GPIOA', 'SSI0', 'UART1', 'UART0'];
const BIND = 'binds = UART0';
export const S0601: React.FC = () => {
  const S = useS();
  const r = room(0, 1);
  const wb = winBox(3);
  const bx = HB6.x + wb.cx * HB6.k, by = HB6.y + (wb.y + wb.h + 18) * HB6.k;
  const pts: [number, number][] = [[r.x + r.w - 16, r.y + r.h], [r.x + r.w - 16, 286], [628, 286], [628, 382], [bx, 382], [bx, by]];
  const wp = S.lin('binds', 50, 6);
  const L6 = polyLen(pts);
  const arrived = S.at('binds') + 56;
  const ring = S.f > arrived && S.f < arrived + 22 ? Math.sin((S.f - arrived) * 1.4) * 16 * (1 - (S.f - arrived) / 22) : 0;
  // staples every 40 units along the drawn part of the wire
  const staples: [number, number][] = [];
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [cx, cy] = pts[i];
    const l = Math.hypot(cx - ax, cy - ay);
    for (let d = 20; d < l; d += 40) if ((acc + d) / L6 <= wp) staples.push([ax + (cx - ax) * d / l, ay + (cy - ay) * d / l]);
    acc += l;
  }
  const pulse = S.on('event') ? clamp01((S.f - S.at('event') - 10) / 24) : 0;
  const outside: [number, number][] = [[1330, 300], [1180, 300], [1180, by - 20], [bx + 40, by - 20]];
  const pp = polyLen(outside);
  const at = (q: number) => { let d = q * pp; for (let i = 1; i < outside.length; i++) { const l = Math.hypot(outside[i][0] - outside[i - 1][0], outside[i][1] - outside[i - 1][1]); if (d <= l) return [lerp(outside[i - 1][0], outside[i][0], d / l), lerp(outside[i - 1][1], outside[i][1], d / l)]; d -= l; } return outside[outside.length - 1]; };
  const pulseFlag = pulse >= 1 ? clamp01((S.f - S.at('event') - 34) / 4) : 0;
  return (
    <>
      <CodePanel x={90} y={140} w={1000} s={28} code={L.binds} o={S.lin('nvic', 10)} mark={[{at: 'binds', line: 1, from: L.binds.indexOf(BIND), len: BIND.length}]} />
      <Note x={1140} y={130} at="binds" d={20} w={740} s={27}><M>binds = InterruptName</M>: this task becomes the interrupt's handler</Note>
      <Note x={1140} y={222} at="event" w={740} s={27}>hardware task: started by a hardware event</Note>
      <Svg>
        <g opacity={S.lin('nvic', 12)}>
          <HouseView ox={H6.ox} oy={H6.oy} k={H6.k} wing={500} id="s61"
            rooms={[{f: 0, slot: 0}, {f: 0, slot: 1, label: 'uart0', mono: true, lit: 1, c: H.hw}, {f: 0, slot: 2}, {f: 1, slot: 0}, {f: 1, slot: 1}, {f: 1, slot: 2}]}
            board={{wins: NAMES6.map((n, i) => ({name: n, ring: i === 3 ? ring : 0, flag: i === 3 ? pulseFlag : 0})), hb: HB6, nameS: 40}}>
            {/* the door frame the wire goes round */}
            <rect x={530} y={300} width={80} height={90} fill="#24170f" stroke={H.ink} strokeWidth={2} />
            <DrawLine pts={pts} p={wp} w={3.5} />
            {staples.map(([x, y], i) => <rect key={i} x={x - 4} y={y - 4} width={8} height={8} fill={H.brassL} />)}
            {/* outside: a serial port sends a pulse along a short wire into the same window */}
            <g opacity={S.lin('event', 10)}>
              <path d="M1300,280 L1370,280 L1362,322 L1308,322 Z" fill="#3a4049" stroke={H.ink} strokeWidth={2} />
              {[0, 1, 2, 3, 4].map(i => <circle key={i} cx={1314 + i * 11} cy={294} r={3} fill={H.ink} />)}
              <text x={1335} y={260} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={22} fill={H.ink}>serial port</text>
              <polyline points={outside.map(p => p.join(',')).join(' ')} fill="none" stroke={H.copper} strokeWidth={2.5} strokeDasharray="6 5" />
              {pulse > 0 && pulse < 1 ? <circle cx={at(pulse)[0]} cy={at(pulse)[1]} r={9} fill="#ffe08a" style={{filter: 'drop-shadow(0 0 8px #ffd060)'}} /> : null}
            </g>
          </HouseView>
        </g>
      </Svg>
      <Illus at="nvic" />
    </>
  );
};

// ================================================================ S0602 Names come from the chip: an enamel plate that crumbles
const B62 = {x: 100, y: 300, k: 1};
const GOOD = ['GPIOA', 'SSI0', 'UART1'];
const BAD = 'UART9';
const Hand: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-40} y={-80} width={80} height={70} rx={24} fill="#c99a72" stroke="#7a5236" strokeWidth={2} />
    {[0, 1, 2, 3].map(i => <rect key={i} x={-36 + i * 19} y={-22} width={16} height={34} rx={8} fill="#c99a72" stroke="#7a5236" strokeWidth={2} />)}
    <rect x={-30} y={-150} width={60} height={80} fill="#4a5a7a" />
  </g>
);
export const S0602: React.FC = () => {
  const S = useS();
  const slot = (i: number) => S.ease('plates', 16, 10 + i * 26);
  const bad = S.lin('bad', 30);
  const fall = clamp01((S.f - S.at('bad') - 32) / 22);
  const fix = S.sp('fixed', 6);
  const paint = S.ease('internal', 30, 8);
  const W5 = boardW(5) * B62.k;
  const plateY = (i: number, p: number) => B62.y + (winBox(i).y + 4) * B62.k - (1 - p) * 220;
  let hand: [number, number] | null = null;
  GOOD.forEach((_, i) => { const p = slot(i); if (p > 0 && p < 1) hand = [B62.x + winBox(i).cx * B62.k, plateY(i, p) - 4]; });
  const badOffer = S.ease('bad', 14, -16);
  if (S.on('bad', -16) && fall <= 0) hand = [1180, lerp(150, 400, badOffer) - 4];
  return (
    <>
      <Note x={1360} y={170} at="plates" w={520} s={27}>names come from the PAC or HAL</Note>
      <Note x={1360} y={290} at="bad" w={520} s={27}>unknown name → compile error</Note>
      <Note x={1360} y={410} at="fixed" w={520} s={27}>some devices fix some interrupts' priorities (e.g. the nRF SoftDevice)</Note>
      <Note x={1360} y={570} at="internal" w={520} s={27}>avoid vectors the hardware uses internally</Note>
      <Svg>
        <g opacity={S.lin('plates', 10, -10)}>
          {/* the spare rail runs on past the last window: no window there */}
          <rect x={B62.x + W5 - 20} y={B62.y} width={300} height={boardH * B62.k} rx={12} fill={H.mahogany} stroke={H.brass} strokeWidth={3} />
          <rect x={B62.x + W5 - 20} y={B62.y + 10} width={290} height={26} rx={5} fill={rgba(H.brass, 0.85)} />
          <BellBoard x={B62.x} y={B62.y} k={B62.k} id="s62" wins={[
            ...GOOD.map(() => ({name: '', hideName: true})),
            {name: '', hideName: true, prio: S.on('fixed', 6) ? '' : undefined, pinY: -(1 - fix) * 200, pinColor: '#8b949e'},
            {name: '', hideName: true, painted: paint},
          ]} />
          {/* the template behind the board: dashed outlines where real plates fit */}
          {GOOD.map((_, i) => { const b = winBox(i); return <rect key={i} x={B62.x + b.x + 10} y={B62.y + b.y + 4} width={b.w - 20} height={32} rx={4} fill="none" stroke={rgba(H.enamelInk, 0.6)} strokeWidth={2} strokeDasharray="6 4" />; })}
          {GOOD.map((n, i) => { const b = winBox(i); const p = slot(i); if (p <= 0) return null;
            return <g key={i}><rect x={B62.x + b.x + 10} y={plateY(i, p)} width={b.w - 20} height={32} rx={4} fill={H.enamel} stroke="#8a7a5c" strokeWidth={2} />
              <text x={B62.x + b.cx} y={plateY(i, p) + 24} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={H.enamelInk}>{n}</text></g>; })}
          {S.on('fixed', 6) ? <g opacity={fix}><circle cx={B62.x + winBox(3).cx + 18} cy={B62.y + winBox(3).y + winBox(3).h + 62} r={9} fill="#cdd3dc" /><circle cx={B62.x + winBox(3).cx - 16} cy={B62.y + winBox(3).y + winBox(3).h + 64} r={7} fill="#cdd3dc" /></g> : null}
          {hand ? <Hand x={(hand as any)[0]} y={(hand as any)[1]} /> : null}
        </g>
      </Svg>
      {/* the plate for a name that doesn't exist: its edges break away, then it drops */}
      {S.on('bad', -16) && fall < 1 ? (
        <div style={{position: 'absolute', left: 1030, top: lerp(150, 400, badOffer) - 70 + fall * fall * 400, width: 300, height: 220, transform: `rotate(${fall * 40}deg) scale(${1 - 0.5 * fall})`}}>
          <Fx w={300} h={220} effects={bad > 0 ? [roughenEdges({amount: bad, border: 40 * bad, scale: 0.12, seed: 77})] : []}>
            <div style={{position: 'absolute', left: 70, top: 75, width: 160, height: 70, borderRadius: 6, background: H.enamel, border: '3px solid #8a7a5c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 32, color: H.enamelInk}}>{BAD}</div>
          </Fx>
        </div>
      ) : null}
      <Lab x={1080} y={500} s={28} c={C.red} wt={800} o={S.lin('bad', 10, 30)}>compile error</Lab>
      <Lab x={B62.x + winBox(3).x * B62.k - 20} y={B62.y + boardH + 16} w={190} s={22} c={H.ink} serif o={S.lin('fixed', 10, 16)} style={{textAlign: 'center'}}>fixed by the device</Lab>
      <Lab x={B62.x + winBox(4).x * B62.k - 20} y={B62.y + boardH + 16} w={190} s={22} c={H.ink} serif o={S.lin('internal', 10, 30)} style={{textAlign: 'center'}}>in use by the hardware</Lab>
      <Illus at="plates" d={-10} />
    </>
  );
};

// ================================================================ S0603 A hardware task, start to finish: each pend drops the flag
const TIMES0 = num(L.hw_task, /times: u32 = (\d+)/);
const B63 = {x: 1340, y: 170, k: 1.7};
const Tally: React.FC<{x: number; y: number; v: string; flipP?: number; o?: number}> = ({x, y, v, flipP = 0, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: '10px 26px', borderRadius: 8, background: `linear-gradient(180deg, ${H.brassL}, ${H.brass})`, border: '3px solid #7a5c22', fontFamily: MONO, fontWeight: 800, fontSize: 34, color: H.enamelInk, boxShadow: '0 8px 18px rgba(0,0,0,0.5)'}}>
    times: <span style={{display: 'inline-block', transform: `scaleY(${Math.abs(Math.cos(Math.PI * flipP))})`}}>{v}</span>
  </div>
);
export const S0603: React.FC = () => {
  const S = useS();
  const p1 = S.on('pend1') ? clamp01((S.f - S.at('pend1')) / 5) : 0;
  const bounce = S.on('pend1') && S.f < S.at('pend1') + 10 ? Math.sin((S.f - S.at('pend1') - 5) / 5 * Math.PI) * 0.06 : 0;
  const ghost = S.lin('pend2', 10);
  const two = S.on('task');
  return (
    <>
      <CodePanel x={80} y={150} w={1100} s={21} code={L.hw_init_idle} o={S.lin('list', 10) * (1 - S.lin('task', 8))} hl={[{at: 'pend1', a: 5, b: 5}, {at: 'pend2', a: 15, b: 15}]} />
      {two ? <CodePanel x={80} y={150} w={1100} s={22} code={L.hw_task} o={S.lin('task', 10)} hl={[{at: 'task', a: 1, b: 1}, {at: 'tally', a: 4, b: 4}]} /> : null}
      <Svg><BellBoard x={B63.x} y={B63.y} k={B63.k} id="s63" nameS={26} wins={[{name: 'UART0', prio: V.priority.hardware, flag: Math.max(0, p1 - bounce), ghost}]} /></Svg>
      <Lab x={B63.x + 390} y={B63.y + 260} s={36} c="#f4f1e8" hand wt={700} o={S.lin('pend1', 10, 6)}>waiting</Lab>
      {S.on('pend1', 6) ? <div style={{position: 'absolute', left: B63.x + 390, top: B63.y + 306, width: 120 * S.lin('pend1', 10, 6), height: 3, background: '#e8e4da', opacity: 0.8}} /> : null}
      <Lab x={B63.x + 390} y={B63.y + 340} s={34} c={H.flag} hand wt={700} o={ghost}>later</Lab>
      {S.on('tally') ? <Tally x={B63.x + 30} y={B63.y + boardH * B63.k + 30} v={TIMES0} o={S.lin('tally', 10)} /> : null}
      <Illus at="list" />
    </>
  );
};

// ================================================================ S0604 Which line comes when? (pause beat)
const OUT = V.outputs.hardware;
const B64 = {x: 1290, y: 300, k: 1.15};
const tallyOf = (line: string) => lastNum(line.replace(/ times?$/, ''));
export const S0604: React.FC = () => {
  const S = useS();
  const f = S.f;
  const A1 = S.at('a1'), A2 = S.at('a2'), A4 = S.at('a4');
  const after = S.on('a1');
  let flag = 1;
  if (f >= A2) flag = 1 - clamp01((f - A2) / 4);
  if (f >= A4) flag = clamp01((f - A4) / 4) * (1 - clamp01((f - A4 - 6) / 4));
  const ring2 = f >= A2 + 2 && f < A2 + 34 ? Math.sin((f - A2 - 2) / 16 * 2 * Math.PI * 2) * 16 : 0;
  const ring4 = f >= A4 + 6 && f < A4 + 22 ? Math.sin((f - A4 - 6) / 16 * 2 * Math.PI) * 16 : 0;
  const tv = f >= A4 + 8 ? tallyOf(OUT[3]) : f >= A2 + 8 ? tallyOf(OUT[1]) : TIMES0;
  const tflip = f >= A4 + 2 && f < A4 + 14 ? (f - A4 - 2) / 12 : f >= A2 + 2 && f < A2 + 14 ? (f - A2 - 2) / 12 : 0;
  return (
    <>
      <div style={{position: 'absolute', left: 80, top: 140, width: 1760, padding: '18px 30px', boxSizing: 'border-box', borderRadius: 12, background: rgba(C.amber, 0.08), border: `2px solid ${rgba(C.amber, 0.6)}`, opacity: S.lin('q', 10),
        fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, lineHeight: 1.35}}>
        <M>init</M> pends <M>UART0</M>, then prints. <M>idle</M> prints, then pends <M>UART0</M> again. In what order do the four lines appear?
      </div>
      <CodePanel x={80} y={300} w={1080} s={20} code={L.hw_init_idle} o={S.lin('q', 10, 6)} />
      <Ring x={1560} y={560} r={80} />
      {after ? <>
        <Svg><BellBoard x={B64.x} y={B64.y} k={B64.k} id="s64" nameS={24} wins={[{name: 'UART0', prio: V.priority.hardware, flag, ring: ring2 || ring4}]} /></Svg>
        <Tally x={B64.x + 300} y={B64.y + 150} v={tv} flipP={tflip} o={S.lin('a1', 10)} />
        <Console x={1220} y={740} w={640} s={20} cmd={V.commands.hardware} o={S.lin('a1', 8)} lines={[
          {t: OUT[0], at: A1 + 4}, {t: OUT[1], at: A2 + 6}, {t: OUT[2], at: 'a3'}, {t: OUT[3], at: A4 + 8}]} />
      </> : null}
    </>
  );
};

// ================================================================ S0605 Why, on one line of time: the flag's trace on squared paper
const TR = V.trace;
const PX = {x0: 260, unit: 230, base: 700, row: 70, flagLo: 470, flagHi: 360};
const tx = (t: number) => PX.x0 + t * PX.unit;
export const S0605: React.FC = () => {
  const S = useS();
  const unroll = S.ease('paper', 30);
  const segs = TR.segments.map(([who, a, b], i) => {
    const prev = TR.segments[i - 1], next = TR.segments[i + 1];
    const raised = who === 'uart0' && prev && prev[0] === 'idle' && next && next[0] === 'idle';
    const cue = who === 'init' ? 'init' : i === 1 ? 'ret' : i === 2 ? 'idle' : 'pend';
    return {who, a, b, raised, cue, d: i === 4 ? 10 : 0};
  });
  const [f1, f2] = TR.flag;
  // the flag trace drawn up to the moment the narration has reached
  let prog = 0;
  if (S.on('init')) prog = lerp(0, 2, S.lin('init', 30));
  if (S.on('ret')) prog = lerp(2, 3, S.lin('ret', 20));
  if (S.on('idle')) prog = lerp(3, 3.99, S.lin('idle', 20));
  if (S.on('pend')) prog = lerp(3.99, TR.end + 0.3, S.lin('pend', 30));
  const trace: [number, number][] = [[tx(0), PX.flagLo], [tx(f1[0]), PX.flagLo], [tx(f1[0]), PX.flagHi], [tx(f1[1]), PX.flagHi], [tx(f1[1]), PX.flagLo],
    [tx(f2[0]) - 6, PX.flagLo], [tx(f2[0]), PX.flagHi], [tx(f2[1]) + 6, PX.flagLo], [tx(TR.end) + 60, PX.flagLo]];
  const clipX = tx(prog);
  return (
    <>
      <div style={{position: 'absolute', left: 140, top: 250, width: 1680 * unroll, height: 580, overflow: 'hidden', borderRadius: 8, background: H.panel,
        backgroundImage: `linear-gradient(${rgba(H.ink, 0.1)} 1px, transparent 1px), linear-gradient(90deg, ${rgba(H.ink, 0.1)} 1px, transparent 1px)`, backgroundSize: '40px 40px', border: `1.5px solid ${rgba(H.brass, 0.4)}`}} />
      <Svg>
        <defs>
          <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill={rgba(H.idle, 0.25)} /><line x1="0" y1="0" x2="0" y2="14" stroke={H.idle} strokeWidth="4" /></pattern>
          <clipPath id="trclip"><rect x={0} y={0} width={clipX} height={1080} /></clipPath>
        </defs>
        <g opacity={unroll}>
          <line x1={180} y1={790} x2={1780} y2={790} stroke={H.ink} strokeWidth={3} />
          <path d="M1780,790 l-18,-10 l0,20 z" fill={H.ink} />
          <text x={1770} y={826} textAnchor="end" fontFamily={SERIF} fontWeight={700} fontSize={24} fill={H.ink}>time</text>
          <text x={180} y={PX.flagLo - 16} fontFamily={MONO} fontWeight={700} fontSize={22} fill="#e0574a" textAnchor="start">UART0 flag</text>
        </g>
        {segs.map((s, i) => {
          if (!S.on(s.cue, s.d)) return null;
          const p = S.lin(s.cue, 24, s.d);
          const y = s.raised ? PX.base - PX.row - 14 : PX.base;
          const x1 = tx(s.a), x2 = tx(s.a) + (tx(s.b) - tx(s.a)) * p + (i === segs.length - 1 ? 60 * p : 0);
          const col = s.who === 'uart0' ? H.hw : H.idle;
          return (
            <g key={i}>
              <rect x={x1} y={y} width={Math.max(0, x2 - x1)} height={PX.row - 10} rx={6} fill={s.who === 'init' ? 'url(#hatch)' : rgba(col, 0.85)} stroke={col} strokeWidth={2} />
              {p > 0.6 ? <text x={(tx(s.a) + tx(s.b)) / 2} y={y + PX.row / 2 + 4} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={s.who === 'init' ? 22 : 24} fill={s.who === 'init' ? '#f0ebe0' : '#0d1117'}>
                {s.who === 'init' ? 'init: interrupts masked' : s.who}</text> : null}
            </g>
          );
        })}
        {prog > 0 ? <g clipPath="url(#trclip)"><polyline points={trace.map(q => q.join(',')).join(' ')} fill="none" stroke="#e0574a" strokeWidth={5} strokeLinejoin="round" /></g> : null}
        {S.on('rules') ? <g opacity={S.lin('rules', 12)}>
          <text x={(tx(0) + tx(2)) / 2} y={PX.base - 20} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={36} fill={H.brassL}>masked</text>
          <text x={(tx(4) + tx(5)) / 2} y={PX.base - PX.row - 34} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={36} fill={H.brassL}>preempts</text>
        </g> : null}
      </Svg>
      <Note x={140} y={150} at="init" d={20} w={1600} s={28}><M c="#e0574a">UART0</M> flag: raised at pend, lowered when the handler runs</Note>
      <Note x={140} y={870} at="rules" d={10} w={1600} s={30}>two rules: masked during init; higher priority preempts</Note>
      <Illus at="paper" />
    </>
  );
};
void SERIF; void Sheet; void HAND;
