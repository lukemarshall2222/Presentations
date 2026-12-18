// S6 Windows: plates with names (bevelAlpha), two keys to one book (SVG), the queue that closes on itself (Rough.js),
// one shape, three shadows (three.js, T13 with a third light). S7 close: two candles, again (callback to S0001).
import React from 'react';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {C, FONT, MONO, HAND, rgba, useS, Sv, Lbl, Night, StoneWall, Cell, Roll, CCards, SysTab, Laptop, Prov, M, TH, SYS, mix, cl01, sm, gen, RP} from '../world';
import {Fx, Illus, Note} from '../series';
import {Stage3D, project, Settle, V3} from '../lib3d';
import {THREE} from '../world3d';
import {OPEN} from './a';

const NOT_RUN = 'Windows: not run here';

// ------------------------------------------------------------------ S0601 plates with names (bevelAlpha)
const PL = {x: 140, y: 250, w: 1360, h: 230};
const PLATES = ['Mutex', 'Event', 'WaitableTimer'];
export const S0601: React.FC = () => {
  const S = useS();
  const rise = (i: number) => S.ease('heavy', 24, 6 + i * 20);
  const bev = Math.min(...PLATES.map((_, i) => rise(i)));
  const send = S.ease('shared', 40, 6);
  const plateC = (i: number) => [PL.x + 40 + i * 450 + 200, PL.y + 40 + 65] as const;
  const fam = S.ease('family', 30);
  const targets: [number, number][] = [plateC(0), plateC(1), plateC(2), [1110, 640], [1290, 640]].map(([x, y]) => [x, y + (y < 500 ? 80 : 0)]);
  return <>
    <Night />
    <div style={{position: 'absolute', left: 100, top: 124, display: 'flex', gap: 16, alignItems: 'center'}}><SysTab sys="win" s={28} />
      <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.text}}>heavyweight objects, managed entirely by the kernel</span></div>
    <Fx x={PL.x} y={PL.y} w={PL.w} h={PL.h} effects={bev > 0.01 ? [bevelAlpha({edgeThickness: 2 + 14 * bev, lightAngle: -50, lightIntensity: 0.85 * bev})] : []}>
      {PLATES.map((t, i) => { const p = rise(i); return <div key={t} style={{position: 'absolute', left: 40 + i * 450, top: 40 + (1 - p) * 60, width: 400, height: 130, opacity: p, borderRadius: 14,
        background: 'linear-gradient(180deg,#6b7280,#555b67)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text}}>
        <span style={{fontFamily: MONO, fontSize: 42, fontWeight: 700, color: '#2c3038', textShadow: '0 2px 0 rgba(255,255,255,0.22)'}}>{t}</span>
      </div>; })}
    </Fx>
    <Sv>
      {PLATES.map((t, i) => <text key={t} x={plateC(i)[0]} y={PL.y + 214} fontFamily={MONO} fontSize={28} fontWeight={700} fill={C.gold} textAnchor="middle" opacity={S.lin('handle', 10, i * 5)}>→ HANDLE</text>)}
      <text x={PL.x + 1380} y={PL.y + 70} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.text} opacity={S.lin('named', 10)}>named,</text>
      <text x={PL.x + 1380} y={PL.y + 110} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.text} opacity={S.lin('named', 10, 8)}>found by name,</text>
      <text x={PL.x + 1380} y={PL.y + 150} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.text} opacity={S.lin('shared', 10)}>shared,</text>
      <text x={PL.x + 1380} y={PL.y + 190} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.text} opacity={S.lin('perms', 10)}>with permissions</text>
      {/* across the valley: another process's monastery */}
      <g opacity={S.lin('shared', 12)}>
        <path d="M1460,860 L1460,700 L1560,620 L1660,700 L1660,860 Z" fill={M.stoneL} stroke={M.mortar} strokeWidth={3} />
        <path d="M1660,860 L1660,740 L1800,740 L1800,860 Z" fill={M.stone} stroke={M.mortar} strokeWidth={3} />
        <rect x={1540} y={760} width={40} height={100} rx={18} fill="#0b0c10" />
        <text x={1630} y={900} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.dim} textAnchor="middle">another process</text>
      </g>
      {S.on('shared') ? (() => { const [x0, y0] = plateC(1); const x = mix(x0, 1590, sm(send)), y = mix(y0 + 120, 560, sm(send)) - Math.sin(Math.PI * send) * 120;
        return <g transform={`translate(${x - 120},${y - 34})`}>
          <rect width={240} height={68} rx={10} fill="#5d6470" stroke="#2c3038" strokeWidth={2} />
          <text x={120} y={30} fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.text} textAnchor="middle">Event</text>
          <g opacity={S.lin('perms', 10)}><text x={60} y={58} fontFamily={FONT} fontSize={24} fontWeight={800} fill={C.green} textAnchor="middle">wait ✓</text>
            <text x={176} y={58} fontFamily={FONT} fontSize={24} fontWeight={800} fill={C.red} textAnchor="middle" textDecoration="line-through">signal</text></g>
        </g>; })() : null}
      {/* one family of wait functions */}
      <g opacity={S.lin('family', 10)}>
        <rect x={160} y={690} width={360} height={80} rx={14} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={3} />
        <text x={340} y={741} fontFamily={FONT} fontSize={30} fontWeight={800} fill={C.gold} textAnchor="middle">one wait call</text>
        {targets.map(([x, y], i) => <path key={i} d={`M520,730 Q${(520 + x) / 2},${Math.min(y, 730) - 40} ${x},${y}`} stroke={C.gold} strokeWidth={3} fill="none" strokeDasharray="10 8" pathLength={1} strokeDashoffset={0} opacity={cl01(fam * 5 - i)} />)}
        <circle cx={1110} cy={640} r={26} fill={TH.main} /><text x={1110} y={696} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.text} textAnchor="middle">a thread</text>
        <rect x={1260} y={614} width={60} height={52} rx={8} fill="none" stroke={C.text} strokeWidth={3} /><text x={1290} y={696} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.text} textAnchor="middle">a process</text>
      </g>
    </Sv>
    <Note x={100} y={900} w={1300} at="family" d={20}>the wait functions also work on threads, processes, and input and output</Note>
    <Prov x={100} y={960} t={NOT_RUN} />
    <Illus x={1640} y={124} />
  </>;
};

// ------------------------------------------------------------------ S0602 two keys to one book (SVG)
const Key: React.FC<{x: number; y: number; rot?: number; o?: number}> = ({x, y, rot = 0, o = 1}) => <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
  <circle cx={-46} cy={0} r={18} fill="none" stroke={M.brass} strokeWidth={8} />
  <rect x={-30} y={-5} width={84} height={10} rx={3} fill={M.brass} />
  <rect x={40} y={0} width={10} height={18} fill={M.brass} /><rect x={26} y={0} width={8} height={12} fill={M.brass} />
  <text x={10} y={-14} fontFamily={MONO} fontSize={26} fontWeight={700} fill={M.brass} textAnchor="middle">&amp;mut</text>
</g>;
export const S0602: React.FC = () => {
  const S = useS();
  const leave1 = S.on('ub', 40), leave2 = S.on('ub', 60);
  const tally = leave2 ? 0 : leave1 ? 1 : S.on('again') ? 2 : S.on('enter') ? 1 : 0;
  const k1 = S.ease('enter', 30, 10), k2 = S.ease('again', 30, 10);
  const turn = S.ease('twice', 16);
  const flash = S.on('twice', 14) ? 0.5 + 0.5 * Math.sin((S.f - S.at('twice', 14)) / 3) : 0;
  const keysOut = S.lin('ub', 14, 24);
  const BOOK = {x: 1520, y: 560};
  const candleX = S.on('enter') ? mix(980, 1180, S.ease('enter', 20)) : 980;
  return <>
    <Night />
    <CCards x={100} y={130} at="cs" s={26} gap={60} step={5} sys="win" names={['CRITICAL_SECTION', 'InitializeCriticalSection', 'EnterCriticalSection', 'TryEnterCriticalSection', 'LeaveCriticalSection', 'DeleteCriticalSection']} />
    <Lbl x={100} y={510} w={700} s={30} wt={800} c={C.text} o={S.lin('cs', 12, 30)}>really a recursive mutex: enter and leave</Lbl>
    <Lbl x={100} y={560} w={700} s={28} wt={700} c={C.gold} o={S.lin('again', 12, 40)}>so entering must not hand out <span style={{fontFamily: MONO}}>&amp;mut</span></Lbl>
    <Lbl x={100} y={610} w={700} s={28} wt={700} c={C.red} o={S.lin('ub', 12)}>two exclusive references: undefined behaviour</Lbl>
    <Lbl x={100} y={660} w={700} s={28} wt={700} c={C.text} o={S.lin('moved', 10)}>and it must not be moved</Lbl>
    <Sv>
      <StoneWall x={860} y={250} w={1060} h={620} seed="s62" />
      {/* the chapel door, and its tally */}
      <path d="M900,820 L900,460 A110,110 0 0 1 1120,460 L1120,820 Z" fill="#0b0c10" stroke={M.stoneL} strokeWidth={16} />
      <rect x={940} y={290} width={140} height={90} rx={6} fill={M.slate} stroke={M.oak} strokeWidth={6} />
      <text x={1010} y={354} fontFamily={HAND} fontSize={60} fontWeight={700} fill={M.chalk} textAnchor="middle">{tally}</text>
      <text x={1010} y={276} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.dim} textAnchor="middle">entered</text>
      <g transform={`translate(${candleX},820)`}>
        <rect x={-14} y={-90} width={28} height={90} rx={4} fill={TH.main} />
        <path d="M0,-118 q10,14 0,26 q-10,-12 0,-26" fill={M.flame} />
      </g>
      {/* the lectern and the one book, with its clasp */}
      <path d={`M${BOOK.x - 40},860 L${BOOK.x - 20},${BOOK.y + 60} L${BOOK.x + 20},${BOOK.y + 60} L${BOOK.x + 40},860 Z`} fill={M.oak} />
      <rect x={BOOK.x - 130} y={BOOK.y} width={260} height={70} rx={8} fill={flash > 0 ? mixC(flash) : '#6d3b2a'} stroke={M.oakD} strokeWidth={3} transform={`rotate(-8,${BOOK.x},${BOOK.y + 35})`} />
      <rect x={BOOK.x - 14} y={BOOK.y + 14} width={28} height={40} rx={4} fill={M.brass} />
      <text x={BOOK.x} y={BOOK.y - 30} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.dim} textAnchor="middle">the data</text>
      <Key x={mix(1180, BOOK.x - 70, k1)} y={mix(700, BOOK.y + 34, k1)} rot={-turn * 60} o={k1 > 0 ? 1 - keysOut : 0} />
      <Key x={mix(1180, BOOK.x + 70, k2)} y={mix(700, BOOK.y + 34, k2)} rot={180 + turn * 60} o={k2 > 0 ? 1 - keysOut : 0} />
      <text x={BOOK.x} y={BOOK.y + 150} fontFamily={FONT} fontSize={28} fontWeight={800} fill={C.red} textAnchor="middle" opacity={S.lin('twice', 10, 16) * (1 - keysOut)}>two exclusive references</text>
    </Sv>
    <Prov x={100} y={960} t={NOT_RUN} />
    <Illus x={1640} y={124} />
  </>;
};
const mixC = (k: number) => { const a = [0x6d, 0x3b, 0x2a], b = [0xe0, 0x4a, 0x3a]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`; };

// ------------------------------------------------------------------ S0603 the queue that closes on itself (Rough.js)
const RO = {roughness: 1.4, strokeWidth: 3, bowing: 1.2};
export const S0603: React.FC = () => {
  const S = useS();
  const d = React.useMemo(() => ({
    t1: gen.rectangle(980, 330, 300, 100, {...RO, stroke: TH.main, seed: 3}),
    w: gen.rectangle(1440, 520, 300, 100, {...RO, stroke: TH.A, seed: 5}),
    t1b: gen.rectangle(980, 700, 300, 100, {...RO, stroke: TH.main, seed: 7}),
    a1: gen.curve([[1440, 560], [1330, 470], [1280, 390]], {...RO, stroke: C.text, seed: 9}),
    a2: gen.curve([[1280, 760], [1380, 700], [1460, 620]], {...RO, stroke: C.text, seed: 11}),
    loop: gen.ellipse(1300, 560, 620, 520, {...RO, stroke: C.red, fill: rgba(C.red, 0.5), fillStyle: 'hachure', hachureGap: 14, seed: 13}),
    loop2: gen.ellipse(1300, 560, 620, 520, {...RO, stroke: C.red, fill: rgba(C.red, 0.8), fillStyle: 'cross-hatch', hachureGap: 9, seed: 17}),
  }), []);
  return <>
    <Night />
    <CCards x={100} y={130} at="srw" s={26} gap={60} step={5} sys="win" names={['SRWLOCK', 'SRWLOCK_INIT', 'AcquireSRWLockExclusive', 'AcquireSRWLockShared', 'TryAcquire… / Release… pairs']} />
    <div style={{position: 'absolute', left: 100, top: 450, width: 720, opacity: S.lin('srw', 12, 40)}}>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, lineHeight: 1.45}}>one pointer in size · set up statically<br />never destroyed · may move while unused</div>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.green, marginTop: 8, opacity: S.lin('easy', 12)}}>⇒ easy to wrap in Rust</div>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.red, marginTop: 14, opacity: S.lin('second', 12)}}>one rule: no second read lock on a thread that already holds one</div>
    </div>
    <Sv>
      <RP d={d.loop} t={S.ease('loop', 30, 20)} ft={S.ease('loop', 20, 40)} o={1} />
      <RP d={d.loop2} t={0} ft={S.ease('loop', 24, 64)} o={0.5} />
      <RP d={d.t1} t={S.ease('second', 20)} ft={0} />
      <text x={1130} y={392} fontFamily={HAND} fontSize={32} fontWeight={700} fill={TH.main} textAnchor="middle" opacity={S.lin('second', 10, 10)}>thread 1: reading</text>
      <RP d={d.w} t={S.ease('writer', 20)} ft={0} />
      <text x={1590} y={582} fontFamily={HAND} fontSize={32} fontWeight={700} fill={TH.A} textAnchor="middle" opacity={S.lin('writer', 10, 10)}>a writer: waits</text>
      <RP d={d.t1b} t={S.ease('writer', 20, 40)} ft={0} />
      <text x={1130} y={762} fontFamily={HAND} fontSize={32} fontWeight={700} fill={TH.main} textAnchor="middle" opacity={S.lin('writer', 10, 50)}>thread 1, again: read</text>
      <RP d={d.a1} t={S.ease('writer', 20, 20)} />
      <text x={1420} y={450} fontFamily={HAND} fontSize={28} fontWeight={700} fill={C.text} opacity={S.lin('writer', 10, 30)}>waits for</text>
      <RP d={d.a2} t={S.ease('loop', 24)} />
      <text x={1420} y={720} fontFamily={HAND} fontSize={28} fontWeight={700} fill={C.text} opacity={S.lin('loop', 10, 14)}>waits for</text>
      <text x={1300} y={575} fontFamily={HAND} fontSize={60} fontWeight={700} fill="#ffd2c8" textAnchor="middle" opacity={S.lin('loop', 12, 70)}>deadlock</text>
    </Sv>
    <div style={{position: 'absolute', left: 100, top: 862, display: 'flex', flexWrap: 'wrap', gap: 12, width: 1720}}>
      {['CONDITION_VARIABLE', 'SleepConditionVariableSRW', 'SleepConditionVariableCS', 'WakeConditionVariable', 'WakeAllConditionVariable'].map((n, i) =>
        <div key={n} style={{opacity: S.lin('condvar', 12, i * 4), display: 'inline-flex', alignItems: 'center', gap: 10, padding: '6px 14px', borderRadius: 10, background: '#101318', border: `2px solid ${rgba(SYS.win.c, 0.45)}`, borderLeft: `6px solid ${SYS.win.c}`}}>
          <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 600, color: C.text}}>{n}</span></div>)}
    </div>
    <Prov x={1400} y={124} t={NOT_RUN} />
    <Illus x={1640} y={170} />
  </>;
};

// ------------------------------------------------------------------ S0604 one shape, three shadows (three.js)
const CAMP: V3 = [Math.sin(0.62) * 20.5, 6.4, Math.cos(0.62) * 20.5], LOOK: V3 = [-1.0, -0.4, -1.0];
export const S0604: React.FC = () => {
  const S = useS();
  const win = S.ease('woa', 30), mac = S.ease('name', 30);
  const rot = 0.32 + 0.14 * Math.sin(S.f * 0.02);
  const wall = <meshStandardMaterial color="#8d93a3" roughness={1} />;
  // where each shadow falls (the object sits at the origin, lowered by 0.5)
  const shBack = project([0.2, 0.2, -4], CAMP, LOOK, 40), shLeft = project([-4, 0.2, 0.2], CAMP, LOOK, 40), shFloor = project([0.3, -3.5, 0.3], CAMP, LOOK, 40);
  const panel = (c: string): React.CSSProperties => ({position: 'absolute', background: 'rgba(10,12,18,0.9)', border: `2px solid ${c}`, borderRadius: 10, padding: '10px 16px', color: C.text});
  const lead = (x1: number, y1: number, [x2, y2]: [number, number], c: string, o: number) => <g opacity={o}>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={3} strokeDasharray="8 6" /><circle cx={x2} cy={y2} r={7} fill={c} /></g>;
  return <>
    <Night />
    <Stage3D p={CAMP} look={LOOK} lights={false}>
      <Settle />
      <ambientLight intensity={0.55} />
      <directionalLight position={[0, 0, 12]} intensity={2.4} color="#bfe3bf" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} />
      <directionalLight position={[12, 0, 0]} intensity={2.4 * win} color="#a9ccff" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} />
      <directionalLight position={[0, 12, 0.01]} intensity={2.2 * mac} color="#e6e6f0" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} />
      <mesh position={[0, 0, -4]} receiveShadow><planeGeometry args={[8, 7]} />{wall}</mesh>
      <mesh position={[-4, 0, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow><planeGeometry args={[8, 7]} />{wall}</mesh>
      <mesh position={[0, -3.5, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[8, 8]} />{wall}</mesh>
      {/* the slate, with a sleeping candle bound to it: front-on a board with a post, side-on a slab with a post, from above a bar with a disc */}
      <group position={[0, -0.5, 0]} rotation={[0.1, rot, 0.05]} scale={1.3}>
        <mesh castShadow><boxGeometry args={[2.4, 1.7, 0.16]} /><meshStandardMaterial color={M.slate} roughness={0.8} /></mesh>
        <mesh position={[0, 0, -0.1]} castShadow><boxGeometry args={[2.7, 2.0, 0.06]} /><meshStandardMaterial color={M.oak} /></mesh>
        <mesh position={[0.6, 1.3, 0.42]} castShadow><cylinderGeometry args={[0.2, 0.2, 1.8, 24]} /><meshStandardMaterial color={TH.main} /></mesh>
        <mesh position={[0.6, 2.35, 0.42]} castShadow><coneGeometry args={[0.12, 0.32, 16]} /><meshStandardMaterial color="#6b6f7a" /></mesh>
        <mesh position={[0.6, 0.55, 0.42]} castShadow><boxGeometry args={[0.5, 0.12, 0.6]} /><meshStandardMaterial color={M.iron} /></mesh>
      </group>
    </Stage3D>
    <Sv>
      {lead(1420, 300, shBack, SYS.linux.c, 1)}
      {lead(470, 420, shLeft, SYS.win.c, win)}
      {lead(1420, 600, shFloor, SYS.mac.c, mac)}
    </Sv>
    <div style={{...panel(SYS.linux.c), left: 1420, top: 236, width: 400}}>
      <SysTab sys="linux" s={26} /><div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, marginTop: 6}}>FUTEX_WAIT / FUTEX_WAKE</div><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800}}>32 bits</div></div>
    <div style={{...panel(SYS.win.c), left: 100, top: 300, width: 370, opacity: win}}>
      <SysTab sys="win" s={26} /><div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, marginTop: 6, lineHeight: 1.3}}>WaitOnAddress<br />WakeByAddressSingle<br />WakeByAddressAll</div><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800}}>8–64 bits</div></div>
    <div style={{...panel(SYS.mac.c), left: 1420, top: 556, width: 400, opacity: mac}}>
      <div style={{display: 'flex', gap: 10}}><SysTab sys="mac" s={26} /><Laptop s={24} /></div><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, marginTop: 6}}>wait on an address (14.4 and later)</div></div>
    <Lbl x={1420} y={860} w={400} s={28} wt={800} c={C.gold}>one shape, three shadows: sleep here, if it still reads what you expect</Lbl>
    <div style={{position: 'absolute', left: 100, top: 124, width: 1000}}>
      <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, opacity: S.lin('woa', 12)}}>WaitOnAddress(address, &amp;expected, size, milliseconds)</div>
      <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, opacity: S.lin('single', 12), marginTop: 8}}>WakeByAddressSingle(address) · WakeByAddressAll(address)</div>
    </div>
    <Note x={1180} y={124} w={640} right at="woa" d={40}>8, 16, 32 or 64 bits · <span style={{fontFamily: MONO, fontStyle: 'normal'}}>u32::MAX</span> ms: no time limit</Note>
    <Lbl x={1180} y={176} w={640} s={30} wt={800} c={C.gold} right o={S.lin('name', 12, 10)}>the futex, by another name</Lbl>
    <Prov x={100} y={980} t={`${NOT_RUN} · the shadows are an illustration`} />
  </>;
};

// ------------------------------------------------------------------ S0701 two candles, again (callback to S0001)
const LINES: [string, string[]][] = [
  ['slow', ["system calls: slow;", "they go through the system's libraries"]],
  ['built', ['pthread types: made for C,', 'not for moving']],
  ['sleep', ['futex · WaitOnAddress · wait on an address:', 'sleep only if it still reads what you expect']],
  ['keep', ['keep the state yourself', '']],
];
export const S0701: React.FC = () => {
  const S = useS();
  const left = 1 - S.lin('only', 14, 20), right = 0;
  const cardsIn = S.ease('only', 14, 40);
  return <>
    <Night />
    <Sv>
      <StoneWall x={0} y={150} w={1920} h={570} seed="s71" />
      <Cell x={OPEN.L.x} y={OPEN.y - 60} w={OPEN.w} h={OPEN.h - 40} n={1} slate="0" candle={{lit: left, h: 150, smoke: S.lin('only', 20, 34) * (1 - S.lin('only', 30, 90))}} f={S.f} seed={1} />
      <Cell x={OPEN.R.x} y={OPEN.y - 60} w={OPEN.w} h={OPEN.h - 40} n={2} slate="0" candle={{lit: right, h: 150}} f={S.f} seed={2} />
      <Roll x={760} y={210} w={420} rows={[1, 2]} rowH={60} title="the roll" cards={[{row: 0, t: 'spinner', c: TH.main, p: cardsIn}, {row: 1, t: 'sleeper', c: TH.main, p: S.ease('only', 14, 48)}]} />
      {LINES.map(([cue, [a, b]], i) => { const x = 100 + (i % 2) * 870, y = 740 + Math.floor(i / 2) * 140; const p = S.ease(cue as any, 16);
        return <g key={cue} opacity={p}>
          <rect x={x - 6} y={y - 6} width={832} height={128} rx={8} fill={M.oak} stroke={M.oakD} strokeWidth={2} />
          <rect x={x} y={y} width={820} height={116} rx={4} fill={M.slate} />
          <text x={x + 24} y={y + 48} fontFamily={HAND} fontSize={32} fontWeight={700} fill={M.chalk}>{a}</text>
          <text x={x + 24} y={y + 94} fontFamily={HAND} fontSize={32} fontWeight={700} fill={M.chalk}>{b}</text>
        </g>; })}
    </Sv>
    <Illus x={1640} y={124} />
  </>;
};
void THREE; void cl01; void Roll;
