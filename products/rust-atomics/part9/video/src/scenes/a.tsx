// S0 cold open, S1 wait and wake
import React, {useMemo} from 'react';
import {flannel} from '@remotion/effects/flannel';
import {C, FONT, MONO, HAND, rgba, useS, Sv, Tx, Lbl, Cd, Arena, Ice, Skater, SkaterDefs, Guards, Booth, Tally, Panel, RinkPlan, PLAN, Stopwatch, DressRoom, BenchSide, Sleeper, Zz,
  RK, MEAS, TH, mix, cl01, seg, smooth, fmt, monoStack} from '../world';
import {Fx, Illus, Note} from '../series';
import {TerminalCard} from '../rustkit';
import {Card, rnd} from '../kit';
import {bakeMatter, snapAt, Matter} from '../lib3d';
import * as code from '../code';

// ------------------------------------------------------------------ S0001 calls to an empty room (SVG)
/** The loop a skater flickers round: out of the corridor, through the gate, onto the ice and back. */
const loopAt = (t: number): [number, number] => [280 + 70 * Math.sin(2 * Math.PI * t), 345 - 215 * Math.sin(Math.PI * t)];
const Flicker: React.FC<{f: number; on: boolean; c: string}> = ({f, on, c}) => {
  if (!on) return <Skater x={280} y={345} c={c} a={-90} r={20} />;
  const path = Array.from({length: 41}, (_, i) => loopAt(i / 40)).map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  return <g>
    <path d={path} fill="none" stroke={c} strokeWidth={10} strokeOpacity={0.28} strokeLinecap="round" />
    {Array.from({length: 5}, (_, k) => { const t = (f * 0.29 + k * 0.2 + rnd('fl' + (f % 7)) * 0.05) % 1; const [x, y] = loopAt(t); return <Skater key={k} x={x} y={y} c={c} r={18} a={t < 0.5 ? -90 : 90} o={0.25 + 0.15 * k} />; })}
  </g>;
};
export const S0001: React.FC = () => {
  const S = useS();
  const s = 1.05, L = {x: 70, y: 150}, Rr = {x: 1000, y: 150};
  const runL = seg(S.f, S.at('run'), S.at('five', 15));
  const onL = S.f >= S.at('run') && runL < 1;
  const runR = seg(S.f, S.at('remembered'), S.at('remembered', 40));
  const onR = S.f >= S.at('remembered') && runR < 1;
  const lampL = onL ? 0.5 + 0.5 * Math.sin(S.f * 2.3) : 0;
  const pulse = S.on('asked') ? 0.5 + 0.5 * Math.sin((S.f - S.at('asked')) / 4) * (1 - S.lin('asked', 40, 20)) : 0;
  const rightO = S.lin('book', 14);
  const X = (P: {x: number; y: number}, lx: number) => P.x + lx * s, Y = (P: {x: number; y: number}, ly: number) => P.y + ly * s;
  return <>
    <Arena light={[50, 30]} />
    <Sv>
      <SkaterDefs />
      <RinkPlan x={L.x} y={L.y} s={s} id="s1l" lamp={lampL}>
        <Flicker f={S.f} on={onL} c={TH.A} />
        <Stopwatch x={690} y={350} r={44} t={0.606 * runL} label={runL > 0 ? `${Math.round(606 * runL)} ms` : '0 ms'} c={runL >= 1 ? C.text : C.dim} />
      </RinkPlan>
      <g opacity={rightO}>
        <RinkPlan x={Rr.x} y={Rr.y} s={s} id="s1r" lamp={0}>
          <Flicker f={S.f} on={onR} c={TH.A} />
          <Stopwatch x={690} y={350} r={44} t={0.0084 * runR} label={runR > 0 ? `${(8.4 * runR).toFixed(1)} ms` : '0 ms'} c={runR >= 1 ? C.text : C.dim} />
        </RinkPlan>
      </g>
    </Sv>
    <Tally x={X(L, 572)} y={Y(L, 176)} w={250} s={34} v={Math.round(5_000_000 * runL)} label="wake calls" />
    {pulse > 0 ? <div style={{position: 'absolute', left: X(L, 572) - 8, top: Y(L, 176) - 8, width: 266, height: 70, borderRadius: 14, border: `4px solid ${RK.coral}`, opacity: pulse}} /> : null}
    <Tally x={X(Rr, 572)} y={Y(Rr, 176)} w={250} s={34} v={0} label="wake calls" o={rightO} />
    <TerminalCard x={160} y={668} s={28} cmd="" title="two states, one thread" at="six" lines={[code.T_BASIC]} />
    <TerminalCard x={1090} y={668} s={28} cmd="" title="three states, one thread" at="eight" lines={[code.T_3STATE]} />
    <Illus x={160} y={820} t="one run of ten" at="six" />
    <Lbl x={845} y={672} w={230} s={72} wt={800} c={C.gold} center o={S.lin('seventy', 12)}>70×</Lbl>
    <Lbl x={845} y={762} w={230} s={28} wt={700} c={C.gold} center o={S.lin('seventy', 12, 4)}>faster</Lbl>
    <Note x={160} y={880} w={1600} at="six" d={20}>{MEAS}; ten runs each: 601–635 ms and 8.2–16.6 ms</Note>
  </>;
};

// ------------------------------------------------------------------ S0002 the title cut into fresh ice (SVG)
export const S0002: React.FC = () => {
  const S = useS();
  const t0 = 6, t1 = S.at('someone', 10);
  const p = smooth(seg(S.f, t0, t1));
  const x0 = 180, x1 = 1760, edge = mix(x0, x1, p);
  const tipY = 540 + Math.sin(p * 46) * 40 - 10;
  const writing = p > 0 && p < 1;
  return <>
    <Arena light={[50, 45]} />
    <Sv>
      <defs><clipPath id="s2-cut"><rect x={0} y={0} width={edge} height={1080} /></clipPath></defs>
      <Ice x={60} y={130} w={1800} h={830} r={150} id="s2" fresh marks={false} light={1.5} />
      <g clipPath="url(#s2-cut)">
        <text x={960} y={590} textAnchor="middle" fontFamily={HAND} fontSize={168} fontWeight={700} fill={rgba('#ffffff', 0.2)} stroke="#f4fbff" strokeWidth={3.5} strokeLinejoin="round">Someone Is Waiting</text>
        <text x={960} y={590} textAnchor="middle" fontFamily={HAND} fontSize={168} fontWeight={700} fill="none" stroke={rgba('#9fc4ff', 0.5)} strokeWidth={9} strokeLinejoin="round" opacity={0.35}>Someone Is Waiting</text>
      </g>
      {writing ? <g>
        {Array.from({length: 14}, (_, i) => { const a = rnd('sp' + i + (S.f % 5)), d = 10 + a * 46; return <circle key={i} cx={edge - d * (0.6 + 0.4 * rnd('dx' + i))} cy={tipY + (rnd('dy' + i + (S.f % 3)) - 0.5) * d} r={1.5 + 2 * rnd('r' + i)} fill="#ffffff" opacity={0.7 * (1 - d / 60)} />; })}
        <g transform={`translate(${edge},${tipY}) rotate(-20)`}><rect x={-36} y={-3} width={52} height={6} rx={3} fill="#e8eef5" /><rect x={-36} y={-9} width={48} height={6} rx={2} fill="#3a4250" /></g>
      </g> : null}
      <rect x={1640} y={968} width={170} height={20} rx={4} fill="#4a5262" stroke="#2a303b" strokeWidth={2} />
      <Guards x={1725} y={962} s={1.1} rot={-3} o={S.lin('someone', 12, 14)} />
    </Sv>
    <Lbl x={160} y={680} w={1600} s={40} wt={600} c={C.dim} center o={S.lin('someone', 14)}>building a mutex, a condition variable and a reader-writer lock in Rust</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0101 into the warm (SVG, with flannel)
const GATE: [number, number] = [600, 520], DOOR: [number, number] = [600, 660], BENCH: [number, number] = [780, 905];
export const S0101: React.FC = () => {
  const S = useS();
  // the blue skater: skates to the gate, stops under the panel, then (on "wait") turns and glides to the room and a bench
  const arrive = smooth(seg(S.f, 4, S.at('sleep')));
  const go = seg(S.f, S.at('wait'), S.at('wait', 60));
  let bx: number, by: number, ba: number;
  if (go <= 0) { bx = mix(280, GATE[0], arrive); by = mix(330, GATE[1] - 50, arrive); ba = mix(20, 80, arrive); }
  else if (go < 0.45) { const q = smooth(go / 0.45); bx = mix(GATE[0], DOOR[0], q); by = mix(GATE[1] - 50, DOOR[1] + 40, q); ba = 90; }
  else { const q = smooth((go - 0.45) / 0.55); bx = mix(DOOR[0], BENCH[0], q); by = mix(DOOR[1] + 40, BENCH[1], q); ba = mix(90, 0, q); }
  const inside = by > DOOR[1] + 10;
  const warm = S.ease('only', 30);
  const dimB = S.ease('only', 30, 8);
  // the second try: an orange skater reaches the gate as the panel flips to 0, and stays rink side
  const o2 = smooth(seg(S.f, S.at('doesnt'), S.at('doesnt', 34)));
  const panelV = S.f >= S.at('doesnt', 24) ? 0 : 1;
  const sight = S.on('sleep') && go <= 0 ? S.lin('sleep', 10) : 0;
  const room = {x: 330, y: DOOR[1], w: 760, h: 330};
  return <>
    <Arena light={[30, 30]} />
    <Sv>
      <SkaterDefs />
      <rect x={GATE[0] - 50} y={GATE[1]} width={100} height={DOOR[1] - GATE[1]} fill={RK.rubber} />
      <Ice x={110} y={140} w={980} h={380} r={110} id="s101" />
      <rect x={GATE[0] - 40} y={GATE[1] - 8} width={80} height={16} fill={RK.rubber} />
      <rect x={GATE[0] + 52} y={GATE[1] + 10} width={70} height={16} rx={3} fill="#4a5262" />
      {sight > 0 ? <line x1={bx} y1={by - 20} x2={865} y2={300} stroke={C.blue} strokeWidth={3} strokeDasharray="8 8" opacity={sight} /> : null}
      {!inside ? <Skater x={bx} y={by} c={TH.B} a={ba} /> : null}
      <Skater x={mix(240, GATE[0] - 70, o2)} y={mix(420, GATE[1] - 40, o2)} c={TH.A} a={mix(10, 60, o2)} o={S.lin('doesnt', 10)} />
    </Sv>
    <Fx x={room.x - 10} y={room.y - 10} w={room.w + 20} h={room.h + 20} effects={warm > 0.01 ? [flannel({amount: 0.75 * warm, size: 70, softness: 0.4, baseColor: '#8c3b2e', stripeColor: '#2b1612'})] : []}>
      <svg width={room.w + 20} height={room.h + 20} viewBox={`${room.x - 10} ${room.y - 10} ${room.w + 20} ${room.h + 20}`} style={{position: 'absolute', left: 0, top: 0}}>
        <SkaterDefs />
        <DressRoom x={room.x} y={room.y} w={room.w} h={room.h} doorX={DOOR[0] - 40} dw={80} door={go > 0 && go < 0.6 ? 1 : 0.15} id="s101r" label={false} />
        {inside ? <Skater x={bx} y={by} c={TH.B} a={ba} dim={dimB} /> : null}
      </svg>
    </Fx>
    <Sv>
      {inside ? <Zz x={bx + 20} y={by - 30} f={S.f} o={dimB} seed="b1" /> : null}
      <text x={room.x + room.w / 2} y={room.y + 150} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.dim} letterSpacing={2} opacity={1 - 0.6 * warm}>DRESSING ROOM</text>
    </Sv>
    {/* the scoreboard's state panel hangs over the ice */}
    <Panel x={770} y={170} w={190} label="state" v={panelV} />
    <Lbl x={bx - 160} y={GATE[1] - 150} w={180} s={26} wt={700} c={C.blue} right o={sight * (1 - S.lin('wait', 8))}>expects 1</Lbl>
    <Lbl x={130} y={560} w={420} s={28} wt={700} c={C.orange} o={S.lin('doesnt', 12, 30)}>expected 1, sees 0: wait returns at once</Lbl>
    <In3 />
    <Lbl x={1150} y={760} w={680} s={30} wt={700} c={RK.coral} o={S.lin('only', 14, 30)}>asleep: out of the way, costing nothing</Lbl>
  </>;
};
/** The card of three functions (S0101). */
const In3: React.FC = () => {
  const S = useS();
  if (!S.on('three')) return null;
  const o = S.lin('three', 14);
  const lit = (k: string) => S.on(k) ? 1 : 0;
  return <div style={{position: 'absolute', left: 1150, top: 150, width: 680, opacity: o, transform: `translateY(${(1 - o) * 30}px)`}}>
    <Card color={RK.coral} pad={30} fill={false}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, lineHeight: 1.25}}>three small functions that wrap the operating system's wait and wake</div>
      {[code.SIG_WAIT, code.SIG_WAKE_ONE, code.SIG_WAKE_ALL].map((sig, i) => <div key={i} style={{marginTop: i ? 16 : 28, padding: '10px 16px', borderRadius: 12, background: i === 0 && lit('wait') ? rgba(RK.coral, 0.16) : '#1b1e25', border: `2px solid ${i === 0 && lit('wait') ? RK.coral : C.line}`}}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 34, color: C.blue}}>{sig.split('(')[0]}<span style={{color: C.text}}>({sig.split('(')[1]}</span></div>
        {i === 0 ? <div style={{fontFamily: FONT, fontSize: 26, color: C.dim, marginTop: 6, opacity: S.lin('only', 12)}}>sleeps only if the value is still what you expected</div> : null}
      </div>)}
    </Card>
    <div style={{marginTop: 14}}><Illus x={0} y={0} t="signatures as used" /></div>
  </div>;
};

// ------------------------------------------------------------------ S0102 benches (Matter.js)
const FLOOR = 960, WALL = 170, DOORTOP = 830;
const BENCHES = [{x: 330, w: 250}, {x: 640, w: 250}, {x: 950, w: 230}];
const BY = 810;
const HOME: [number, number][] = [[390, BY - 30], [510, BY - 30], [700, BY - 30], [820, BY - 30], [1060, BY - 30]];
const SLEEPC = [TH.C, TH.B, TH.D, TH.A, TH.C];
const roomBodies = (e: Matter.Engine, skip: number[] = []) => {
  const st = (x: number, y: number, w: number, h: number) => Matter.Bodies.rectangle(x, y, w, h, {isStatic: true, friction: 0.6});
  const fixed = [st(700, FLOOR + 30, 2400, 60), st(WALL - 10, (140 + DOORTOP) / 2, 20, DOORTOP - 140), st(1270, 560, 20, 900), ...BENCHES.map(b => st(b.x + b.w / 2, BY + 8, b.w, 16))];
  const discs = HOME.map(([x, y], i) => Matter.Bodies.circle(x, y, 30, {friction: 0.5, frictionStatic: 0.5, restitution: 0.25, density: 0.002}));
  Matter.Composite.add(e.world, [...fixed, ...discs.filter((_, i) => !skip.includes(i))]);
  return discs;
};
const bakeOne = () => bakeMatter(100, (e) => { const d = roomBodies(e); return {track: d, each: (k) => { if (k === 2) Matter.Body.setVelocity(d[0], {x: -7.5, y: -11}); }}; });
const bakeAll = () => bakeMatter(110, (e) => { const d = roomBodies(e, [0]); return {track: d, each: (k) => { if (k === 2) d.forEach((b, i) => { if (i) Matter.Body.setVelocity(b, {x: -6 - 1.6 * (i % 3), y: -10 - (i % 2) * 3}); }); }}; });
export const S0102: React.FC = () => {
  const S = useS();
  const one = useMemo(bakeOne, []), all = useMemo(bakeAll, []);
  const kOne = S.f - S.at('one'), kAll = S.f - S.at('every'), kIt = S.f - S.at('itself');
  let pos = HOME.map(([x, y]) => ({x, y, a: 0}));
  let awake = HOME.map(() => false);
  if (kIt >= 0) {
    // reset to sleepers; one disc twitches with no lamp lit, rolls to the door, looks, and rolls back (kinematic)
    const t = kIt / 120, out = smooth(seg(t, 0.08, 0.4)), back = smooth(seg(t, 0.62, 0.95));
    const twitch = t < 0.08 ? Math.sin(kIt * 1.6) * 6 : 0;
    const p = out * (1 - back), x = mix(HOME[1][0], 250, p), lift = Math.sin(Math.PI * seg(t, 0.08, 0.2)) * 50 * (1 - back) + Math.sin(Math.PI * back) * 60;
    const y = p > 0.35 ? mix(BY - 30, FLOOR - 30, seg(p, 0.35, 0.55)) : BY - 30 - lift;
    pos[1] = {x: x + twitch, y: Math.min(y, FLOOR - 30), a: -(x - HOME[1][0]) / 30};
    awake[1] = t > 0.05 && t < 0.98;
  } else if (kAll >= 0) { const s = snapAt(all, kAll); pos = s.map(p => ({...p})); awake = HOME.map((_, i) => i > 0 && kAll > 2); }
  else if (kOne >= 0) { const s = snapAt(one, kOne); pos = s.map(p => ({...p})); awake[0] = kOne > 2; }
  const gone = (i: number) => kIt < 0 && ((kOne >= 0 && i === 0) || kAll >= 0 && i === 0);
  const lamp = Math.max(kOne >= 0 && kOne < 18 && kAll < 0 ? 1 - kOne / 18 : 0, kAll >= 0 && kAll < 18 && kIt < 0 ? 1 - kAll / 18 : 0);
  const tally = kAll >= 0 ? 2 : kOne >= 0 ? 1 : 0;
  const look = kIt >= 0 ? Math.sin(Math.PI * seg(kIt / 120, 0.4, 0.62)) : 0;
  const items: [string, string, string][] = [['one', 'wake one: one sleeper', C.text], ['every', 'wake all: every sleeper', C.text], ['check', 'wait may return for no reason: check again', C.gold], ['bits', '32-bit atomics only', C.text]];
  return <>
    <Arena light={[40, 40]} />
    <Sv>
      <SkaterDefs />
      <defs><linearGradient id="s102wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#262b35" /><stop offset="1" stopColor="#1d2129" /></linearGradient>
        <clipPath id="s102clip"><rect x={40} y={140} width={1250} height={FLOOR - 120} /></clipPath></defs>
      <rect x={WALL} y={140} width={1100} height={FLOOR - 140} fill="url(#s102wall)" />
      {Array.from({length: 11}, (_, i) => <line key={i} x1={WALL + 100 * i} y1={140} x2={WALL + 100 * i} y2={FLOOR} stroke="#000" strokeOpacity={0.15} strokeWidth={2} />)}
      <rect x={WALL} y={FLOOR} width={1100} height={28} fill={RK.woodD} />
      <rect x={40} y={FLOOR} width={WALL - 40} height={28} fill={RK.rubber} />
      <rect x={WALL - 20} y={140} width={20} height={DOORTOP - 140} fill={RK.wall} />
      <rect x={WALL - 26} y={DOORTOP - 8} width={32} height={10} fill={RK.woodL} />
      <rect x={1260} y={140} width={20} height={FLOOR - 140 + 28} fill={RK.wall} />
      <rect x={WALL} y={132} width={1110} height={12} fill={RK.wall} />
      {BENCHES.map((b, i) => <BenchSide key={i} x={b.x} y={BY} w={b.w} />)}
      {/* coat hooks on the wall */}
      {Array.from({length: 9}, (_, i) => <g key={i}><rect x={290 + i * 110} y={420} width={8} height={30} rx={3} fill="#8d95a5" /><circle cx={294 + i * 110} cy={452} r={6} fill="none" stroke="#8d95a5" strokeWidth={3} /></g>)}
      <g clipPath="url(#s102clip)">
        {pos.map((p, i) => gone(i) && p.x < 60 ? null : <Sleeper key={i} x={p.x} y={p.y} c={SLEEPC[i]} a={p.a} asleep={awake[i] ? 0 : 1} />)}
      </g>
      {pos.map((p, i) => !awake[i] && !gone(i) ? <Zz key={i} x={p.x + 12} y={p.y - 38} f={S.f} seed={'s102' + i} /> : null)}
      {look > 0.05 ? <line x1={pos[1].x - 10} y1={pos[1].y - 30} x2={130} y2={300} stroke={C.gold} strokeWidth={3} strokeDasharray="8 8" opacity={look} /> : null}
      <Booth x={1560} y={270} s={1.25} lamp={lamp} id="s102b" />
    </Sv>
    <Panel x={50} y={160} w={150} s={52} label="state" v={2} />
    <Tally x={1420} y={400} w={280} s={40} v={tally} label="calls" />
    <div style={{position: 'absolute', left: 1330, top: 540, width: 500}}>
      {items.map(([k, t, c], i) => <div key={i} style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: c, marginBottom: 22, opacity: S.lin(k, 12), transform: `translateX(${(1 - S.lin(k, 12)) * 20}px)`, lineHeight: 1.25}}>{t}</div>)}
    </div>
  </>;
};
