// S2 the pthread locks, from Rust: pegs in three doors (Matter.js), the reading room (D3 area), the clock carried
// (Rapier pendulum), the winding key (Rapier), the pin in the floor (SVG).
import React, {useMemo} from 'react';
import {area, curveMonotoneX} from 'd3-shape';
import {C, FONT, MONO, HAND, rgba, useS, Sv, Tx, Lbl, Night, StoneWall, Cell, Roll, CCard, CCards, Laptop, Prov, M, TH, mix, cl01, sm, useUid, rnd} from '../world';
import {Illus, Note} from '../series';
import {Ring} from '../kit';
import {RustCard, TerminalCard} from '../rustkit';
import {useBaked, once} from '../lib3d';
import {bakePeg, PEG, PegKind, Snap2, bakeClock, clockPath, bakeKey, TRAYS, Pose} from '../bakes';
import * as code from '../code';

// ------------------------------------------------------------------ shared: a wooden peg, the clock
const Peg: React.FC<{x: number; y: number; a?: number; o?: number}> = ({x, y, a = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${a * 180 / Math.PI})`} opacity={o}>
    <rect x={-PEG.w / 2 + 3} y={-PEG.h / 2 + 4} width={PEG.w} height={PEG.h} rx={6} fill="rgba(0,0,0,0.45)" />
    <rect x={-PEG.w / 2} y={-PEG.h / 2} width={PEG.w} height={PEG.h} rx={6} fill={M.oakL} stroke={M.oakD} strokeWidth={2.5} />
    <rect x={-PEG.w / 2} y={-PEG.h / 2} width={PEG.w} height={14} rx={6} fill={M.oak} />
    <line x1={-2} y1={-PEG.h / 2 + 18} x2={-2} y2={PEG.h / 2 - 8} stroke={rgba(M.oakD, 0.6)} strokeWidth={2} />
  </g>
);
/** The cloister clock: a tall case with a dial (hands at `mins` minutes past), a glass window and a pendulum at angle `th`.
    (x, y) is the pendulum's pivot; `k` scales it. */
const Clock: React.FC<{x: number; y: number; th: number; mins: number; k?: number; rot?: number; latch?: boolean; dialC?: string; children?: React.ReactNode}> = ({x, y, th, mins, k = 1, rot = 0, latch, dialC = '#f3ead2', children}) => {
  const id = useUid('ck');
  const L = 150, hA = (mins / 720) * 360, mA = (mins % 60) * 6;
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
    <defs><clipPath id={id}><rect x={-62} y={10} width={124} height={180} rx={6} /></clipPath></defs>
    <rect x={-81} y={-146} width={170} height={350} rx={14} fill="rgba(0,0,0,0.45)" />
    <rect x={-85} y={-150} width={170} height={350} rx={14} fill={M.oak} stroke={M.oakD} strokeWidth={4} />
    <path d="M-95,-150 L0,-196 L95,-150 Z" fill={M.oakD} />
    <circle cx={0} cy={-80} r={60} fill={dialC} stroke={M.brassD} strokeWidth={6} />
    {Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return <line key={i} x1={Math.sin(a) * 48} y1={-80 - Math.cos(a) * 48} x2={Math.sin(a) * 55} y2={-80 - Math.cos(a) * 55} stroke={M.ink} strokeWidth={3} />; })}
    <line x1={0} y1={-80} x2={0} y2={-112} stroke={M.ink} strokeWidth={6} strokeLinecap="round" transform={`rotate(${hA},0,-80)`} />
    <line x1={0} y1={-80} x2={0} y2={-128} stroke={M.ink} strokeWidth={3.5} strokeLinecap="round" transform={`rotate(${mA},0,-80)`} />
    <circle cx={0} cy={-80} r={5} fill={M.brassD} />
    <rect x={-62} y={10} width={124} height={180} rx={6} fill="#1a140f" stroke={M.oakD} strokeWidth={3} />
    <g clipPath={`url(#${id})`}>
      <g transform={`rotate(${-th * 180 / Math.PI})`}>
        <line x1={0} y1={0} x2={0} y2={L} stroke={M.brass} strokeWidth={4} />
        <circle cx={0} cy={L} r={22} fill={M.brass} stroke={M.brassD} strokeWidth={3} />
      </g>
    </g>
    <rect x={-62} y={10} width={124} height={180} rx={6} fill="rgba(200,220,255,0.06)" />
    <circle cx={0} cy={0} r={5} fill={M.iron} />
    {latch ? <><rect x={70} y={80} width={30} height={46} rx={4} fill={M.iron} stroke="#222" strokeWidth={2} /></> : null}
    {children}
  </g>;
};
const Hook: React.FC<{x: number; y: number; o?: number; label?: string}> = ({x, y, o = 1, label}) => <g opacity={o}>
  <circle cx={x} cy={y} r={9} fill={M.iron} stroke="#1c1d22" strokeWidth={2} />
  <path d={`M${x},${y} l0,18 q0,12 -10,12`} stroke={M.iron} strokeWidth={6} fill="none" strokeLinecap="round" />
  {label ? <text x={x} y={y - 22} fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.gold} textAnchor="middle">{label}</text> : null}
</g>;

// ------------------------------------------------------------------ S0201 a second peg in the same door (Matter.js)
const DOORS: {kind: PegKind; t: string; x: number; cue: string}[] = [
  {kind: 'errcheck', t: 'error-check', x: 800, cue: 'errcheck'},
  {kind: 'normal', t: 'normal', x: 1150, cue: 'normal'},
  {kind: 'recursive', t: 'recursive', x: 1500, cue: 'recursive'},
];
const CY = 330, CW = 240, CH = 400, LY = CY + 200;   // cell top, size, and the latch's height
export const S0201: React.FC = () => {
  const S = useS();
  const bakes = useMemo(() => Object.fromEntries(DOORS.map(d => [d.kind, bakePeg(d.kind, 100)])) as Record<PegKind, Snap2[]>, []);
  const gap = S.at('gap'), still = S.f >= gap && S.f < gap + 120;
  const ff = still ? gap : S.f;                                         // candles hold still through the countdown
  const hang = S.lin('gap', 14, -40);
  const normalOut = 1 - S.lin('normal', 40, 34);
  const twoP = (d: number) => S.ease('two', 14, d);
  return <>
    <Night />
    <Sv>
      <StoneWall x={720} y={150} w={1200} h={620} seed="s21" />
      {DOORS.map((d, i) => {
        const ox = d.x + CW / 2, oy = LY;
        const run = bakes[d.kind], k = S.on(d.cue) ? S.f - S.at(d.cue) : 0;
        const s = run[Math.min(run.length - 1, k)];
        const lit = d.kind === 'normal' ? normalOut : 1;
        const p1Out = d.kind === 'recursive' ? twoP(18) : 0, p2Out = d.kind === 'recursive' ? twoP(0) : 0;
        return <g key={d.kind}>
          <Cell x={d.x} y={CY} w={CW} h={CH} n="" plaque={false} door={false} f={ff} seed={i * 7} candle={{lit, smoke: d.kind === 'normal' ? S.lin('normal', 30, 60) * (1 - S.lin('normal', 30, 120)) : 0, h: 110}} />
          <Tx x={ox} y={196} s={32} c={C.text} a="middle">{d.t}</Tx>
          {/* the latch: an iron bar across the arch, with its staple (and a second staple on the recursive door) */}
          <rect x={d.x - 8} y={oy + 26} width={CW + 16} height={14} rx={3} fill={M.iron} stroke="#202227" strokeWidth={2} />
          {[0, ...(d.kind === 'recursive' ? [46] : [])].map(sx => <path key={sx} d={`M${ox + sx - 15},${oy - 4} l0,46 l30,0 l0,-46`} stroke={M.iron} strokeWidth={8} fill="none" />)}
          {d.kind === 'normal' ? <rect x={ox + 37} y={oy - 79} width={22} height={110} rx={3} fill={M.stoneL} stroke={M.mortar} strokeWidth={2} /> : null}
          {/* the chute the second peg drops down */}
          <path d={`M${ox + (d.kind === 'recursive' ? 46 : d.kind === 'normal' ? 20 : 3) - 18},${oy - 300} l0,90 M${ox + (d.kind === 'recursive' ? 46 : d.kind === 'normal' ? 20 : 3) + 18},${oy - 300} l0,90`} stroke={M.iron} strokeWidth={5} opacity={hang} />
          <Peg x={ox} y={oy - 6 - p1Out * 60} o={1 - p1Out} />
          {S.on('gap', -40) ? <Peg x={ox + s.x} y={oy + s.y - p2Out * 60} a={s.a} o={hang * (1 - p2Out)} /> : null}
          {S.on('gap', -40) && !S.on(d.cue) ? <line x1={ox + s.x} y1={oy - 300} x2={ox + s.x} y2={oy + s.y - PEG.h / 2} stroke="#8b7a5c" strokeWidth={2} opacity={hang} /> : null}
        </g>;
      })}
      {/* error-check: the red tag */}
      <g opacity={S.lin('errcheck', 10, 24)}><rect x={830} y={LY - 200} width={180} height={50} rx={8} fill={C.red} />
        <text x={920} y={LY - 166} fontFamily={MONO} fontSize={28} fontWeight={700} fill="#fff" textAnchor="middle">EDEADLK</text></g>
      {/* recursive: a chalk 2, then two unlocks and a third that finds nothing */}
      <text x={1555} y={LY - 70} fontFamily={HAND} fontSize={64} fontWeight={700} fill={M.chalk} opacity={S.lin('recursive', 10, 30)}>2</text>
      <text x={1620} y={CY + CH + 48} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.text} textAnchor="middle" opacity={S.lin('two', 10, 0)}>unlock, unlock</text>
      <text x={1620} y={CY + CH + 84} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.red} textAnchor="middle" opacity={S.lin('two', 10, 36)}>third unlock: EPERM</text>
      {/* default: a fourth door slides in front of normal */}
      {S.on('default') ? <g transform={`translate(0,${(1 - S.ease('default', 24)) * 640})`}>
        <path d={`M1142,${CY + CH} L1142,${CY + CW / 2 + 8} A ${CW / 2 + 8} ${CW / 2 + 8} 0 0 1 ${1150 + CW + 8},${CY + CW / 2 + 8} L${1150 + CW + 8},${CY + CH} Z`} fill={M.oak} stroke={M.oakD} strokeWidth={4} />
        {[0.25, 0.5, 0.75].map(k => <line key={k} x1={1142 + (CW + 16) * k} y1={CY + 30} x2={1142 + (CW + 16) * k} y2={CY + CH} stroke={M.oakD} strokeWidth={2.5} />)}
        {[0.3, 0.82].map(k => <rect key={k} x={1142} y={CY + CH * k} width={CW + 16} height={12} fill={M.iron} />)}
        <rect x={1180} y={CY + 150} width={180} height={64} rx={6} fill={M.slate} stroke={M.oakD} strokeWidth={4} />
        <text x={1270} y={CY + 194} fontFamily={HAND} fontSize={38} fontWeight={700} fill={M.chalk} textAnchor="middle">default</text>
        <text x={1270} y={CY + 268} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.text} textAnchor="middle">here: the same</text>
        <text x={1270} y={CY + 304} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.text} textAnchor="middle">as normal</text>
      </g> : null}
    </Sv>
    {S.on('default') ? <div style={{position: 'absolute', left: 1205, top: CY + 344 + (1 - S.ease('default', 24)) * 640, opacity: S.lin('default', 10, 10)}}><Laptop s={26} /></div> : null}
    <CCards x={100} y={130} at="attrs" out="undefined" s={26} gap={62} step={5} names={['pthread_mutex_init', 'pthread_mutex_destroy', 'pthread_mutexattr_t', 'pthread_mutex_lock', 'pthread_mutex_trylock', 'pthread_mutex_unlock', ['pthread_mutex_timedlock', 'not on macOS'], 'PTHREAD_MUTEX_INITIALIZER']} />
    <Lbl x={100} y={632} s={24} wt={600} c={C.dim} i o={S.lin('attrs', 10, 40) * (1 - S.lin('undefined', 10))}>the initializer: default settings only</Lbl>
    {([['PTHREAD_MUTEX_DEFAULT', 'undefined behaviour', 'undefined', C.red], ['PTHREAD_MUTEX_ERRORCHECK', 'an error', 'error', C.gold], ['PTHREAD_MUTEX_NORMAL', 'a deadlock', 'error', C.gold], ['PTHREAD_MUTEX_RECURSIVE', 'the second lock succeeds', 'error', C.gold]] as const).map(([n, t, cue, col], i) =>
      <div key={n} style={{position: 'absolute', left: 100, top: 160 + i * 116, opacity: S.lin(cue, 12, 8 + (cue === 'error' ? (i - 1) * 10 : 0))}}>
        <CCard name={n} s={26} />
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: col, marginTop: 6, marginLeft: 4}}>locked twice: {t}</div>
      </div>)}
    <Ring x={400} y={700} />
    <TerminalCard x={100} y={796} s={26} at="normal" cmd="" title="Terminal · this laptop" lines={[{t: code.KINDS_ERR, at: 'errcheck', d: 20}, {t: code.KINDS_REC, at: 'recursive', d: 20}, {t: code.KINDS_DEF, at: 'default', d: 10}]} rows={3} />
    <Illus x={1640} y={116} />
  </>;
};

// ------------------------------------------------------------------ S0202 the reading room never empties (D3 area)
const CH0 = {x0: 160, x1: 1460, y0: 540, k: 46};
const readersFirst = Array.from({length: 121}, (_, i) => { const t = i / 120; return 1 + Math.round(2 + 1.6 * Math.sin(t * 13) + 1.2 * Math.sin(t * 31 + 1) + 0.8 * (rnd('rf' + i) - 0.5)); }).map(v => Math.max(1, Math.min(5, v)));
const TW = 0.25, TFREEZE = 0.62;
export const S0202: React.FC = () => {
  const S = useS();
  const id = useUid('rr');
  const X = (t: number) => mix(CH0.x0, CH0.x1, t), Y = (n: number) => CH0.y0 - n * CH0.k;
  const ar = area<[number, number]>().x(d => X(d[0])).y0(CH0.y0).y1(d => Y(d[1])).curve(curveMonotoneX);
  const first = readersFirst.map((v, i) => [i / 120, v] as [number, number]);
  const here = readersFirst.map((v, i) => { const t = i / 120; return [t, t < TW ? v : t < TW + 0.04 ? mix(v, 1, sm((t - TW) / 0.04)) : 1] as [number, number]; }).filter(d => d[0] <= TFREEZE);
  const nl = S.on('notlaptop');
  const reveal = nl ? S.ease('notlaptop', 40, 10) : S.lin('again', S.at('notlaptop') - S.at('again') - 6);
  const data = nl ? here : first;
  const tNow = nl ? TW + (TFREEZE - TW) * cl01(reveal * 1.6) : reveal;
  const barEnd = Math.max(TW, nl ? Math.min(TFREEZE, tNow) : tNow);
  const swap = nl ? S.lin('notlaptop', 10) : 1;
  return <>
    <Night />
    <div style={{position: 'absolute', left: 100, top: 120, display: 'flex', gap: 16}}>
      {['pthread_rwlock_rdlock', 'pthread_rwlock_wrlock', 'pthread_rwlock_unlock'].map((n, i) => <div key={n} style={{opacity: S.lin(0, 12, 6 + i * 5)}}><CCard name={n} s={26} /></div>)}
    </div>
    <Sv>
      <defs><clipPath id={id}><rect x={CH0.x0 - 4} y={200} width={(CH0.x1 - CH0.x0) * reveal + 8} height={400} /></clipPath></defs>
      <line x1={CH0.x0} y1={CH0.y0} x2={CH0.x1 + 30} y2={CH0.y0} stroke={C.dim} strokeWidth={2} />
      <line x1={CH0.x0} y1={CH0.y0} x2={CH0.x0} y2={250} stroke={C.dim} strokeWidth={2} />
      {[1, 2, 3, 4, 5].map(n => <g key={n}><line x1={CH0.x0 - 8} y1={Y(n)} x2={CH0.x0} y2={Y(n)} stroke={C.dim} strokeWidth={2} /><text x={CH0.x0 - 16} y={Y(n) + 9} fontFamily={FONT} fontSize={24} fill={C.dim} textAnchor="end">{n}</text></g>)}
      <text x={CH0.x1 + 30} y={CH0.y0 + 34} fontFamily={FONT} fontSize={26} fontWeight={600} fill={C.dim} textAnchor="end" opacity={1 - S.lin('notlaptop', 8)}>time</text>
      <g clipPath={`url(#${id})`} opacity={swap}>
        <path d={ar(data) ?? ''} fill={rgba(TH.B, 0.35)} stroke={TH.B} strokeWidth={3} />
      </g>
      {/* the writer's wait, along the zero line */}
      {tNow > TW ? <rect x={X(TW)} y={CH0.y0 + 6} width={X(barEnd) - X(TW)} height={20} rx={4} fill={TH.A} opacity={swap} /> : null}
      {nl && tNow >= TFREEZE ? <rect x={X(TFREEZE) + 8} y={CH0.y0 + 6} width={34} height={20} rx={4} fill={TH.B} stroke="#fff" strokeWidth={2} opacity={S.lin('notlaptop', 10, 36)} /> : null}
      <text x={X(TW)} y={CH0.y0 + 58} fontFamily={FONT} fontSize={26} fontWeight={700} fill={TH.A} opacity={cl01((tNow - TW) * 8) * swap}>a writer waits for an empty room</text>
      <text x={X(0.02)} y={235} fontFamily={FONT} fontSize={28} fontWeight={700} fill={TH.B} opacity={S.lin('again', 12)}>readers inside</text>
      {nl ? <text x={X(TFREEZE) + 52} y={CH0.y0 + 58} fontFamily={FONT} fontSize={26} fontWeight={700} fill={TH.B} opacity={S.lin('notlaptop', 10, 40)}>← the same reader's second read, queued behind the writer</text> : null}
    </Sv>
    <div style={{position: 'absolute', left: 1180, top: 210, width: 640, textAlign: 'right', opacity: S.lin('favour', 10) * (1 - S.lin('notlaptop', 8))}}>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>most versions: readers first</span></div>
    <Illus x={1640} y={116} out="notlaptop" />
    <Illus x={1340} y={116} t="illustration of the real result" at="notlaptop" />
    {nl ? <div style={{position: 'absolute', left: 1180, top: 210, width: 640, display: 'flex', justifyContent: 'flex-end', gap: 12, alignItems: 'center', opacity: S.lin('notlaptop', 10)}}>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>this laptop: the writer first</span><Laptop s={24} /></div> : null}
    <TerminalCard x={100} y={616} s={26} at="notlaptop" d={14} cmd="" title="Terminal · this laptop" rows={2} lines={[code.RW_WRITE, code.RW_READ]} />
    <div style={{position: 'absolute', left: 100, top: 812, display: 'flex', gap: 16}}>
      {['pthread_cond_t', 'pthread_cond_timedwait', 'pthread_cond_signal', 'pthread_cond_broadcast'].map((n, i) => <div key={n} style={{opacity: S.lin('condvar', 12, i * 5)}}><CCard name={n} s={26} /></div>)}
    </div>
    <Lbl x={100} y={900} s={28} wt={700} c={C.text} o={S.lin('wall', 12)}>the timed wait's default clock: <span style={{color: C.gold}}>real time</span> (like <span style={{fontFamily: MONO}}>SystemTime</span>); can be set to <span style={{color: C.gold}}>monotonic</span> (like <span style={{fontFamily: MONO}}>Instant</span>)</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0203 the cloister clock, carried (Rapier pendulum)
const CELLX = [900, 1120, 1340, 1560], CELLS_Y = 600, HOOK_Y = 270, PXM = 110;
export const S0203: React.FC = () => {
  const S = useS();
  const tm = S.at('moving') / 30, frames = Math.ceil(S.at('new', 120));
  const run = useBaked(() => once('clock-' + tm + '-' + frames, () => bakeClock(frames, clockPath(tm))), [tm, frames]);
  const k = Math.min(frames - 1, S.f);
  const bob = run?.bob[k], cp = run?.caseP[k] ?? [0, 0, 0];
  const piv = run && bob ? [bob.p[0] - cp[0], bob.p[1] - cp[1]] : [0, -0.5];
  const th = Math.atan2(piv[0], -piv[1]);
  // the hands: a steady tick, plus a jump for every strike on the case
  const hits = run ? run.hit.slice(0, k + 1).reduce((a, h, i) => a + (h && !run.hit[i - 1] ? 1 : 0), 0) : 0;
  const mins = 600 + Math.floor(S.f / 30) + hits * 47;
  const hx = CELLX[0] + 75 + cp[0] * PXM, hy = HOOK_Y + 70 - cp[1] * PXM;
  const ub = S.lin('address', 12);
  return <>
    <Night />
    <Sv>
      <StoneWall x={840} y={110} w={1080} h={800} seed="s23" />
      {CELLX.map((x, i) => <g key={i}><Cell x={x} y={CELLS_Y} w={150} h={260} n={12 + i} door={false} candle={{lit: 1, h: 70}} f={S.f} seed={20 + i} />
        <Hook x={x + 75} y={HOOK_Y} /></g>)}
      <Clock x={hx} y={hy} th={th} mins={mins} k={0.9} dialC={ub > 0 ? mix(0, 1, ub) > 0.5 ? '#f3d2c8' : '#f3ead2' : '#f3ead2'} />
      {/* the roll: the system's own record still lists the clock at cell 12 */}
    </Sv>
    <Lbl x={1150} y={HOOK_Y + 30} w={380} s={30} wt={800} c={C.red} right o={ub}>undefined behaviour</Lbl>
    <Sv><Roll x={100} y={840} w={520} rows={['the clock']} rowH={56} title="the system's own record" o={S.lin('address', 12, 90)} note={{row: 0, t: 'hangs at cell 12', p: S.lin('address', 12, 110)}} /></Sv>
    <RustCard code={code.STRUCT_PLAIN} x={100} y={130} s={28} at={0} d={6} dimLines={[{lines: [0, 1, 2], at: 'unsafe'}]} />
    <RustCard code={code.STRUCT_CELL} x={100} y={370} s={28} at="unsafe" border={C.teal} />
    <Lbl x={100} y={600} s={26} wt={600} c={C.dim} o={S.lin('unsafe', 12, 20)}>compiled against a stand-in for the C types: 64 bytes each</Lbl>
    <Lbl x={100} y={660} s={32} wt={800} c={C.text} o={S.lin('moving', 12)}>Rust: anything you own can move</Lbl>
    <Lbl x={100} y={712} s={32} wt={800} c={C.gold} o={S.lin('address', 12)}>C: a value may depend on its address</Lbl>
    <Lbl x={960} y={930} w={860} s={30} wt={700} c={C.text} right o={S.lin('promise', 12)}>the pthread types: no promise that they can move</Lbl>
    <Lbl x={960} y={976} w={860} s={28} wt={600} c={C.dim} right o={S.lin('new', 12)}>and even a plain <span style={{fontFamily: MONO, color: C.text}}>new()</span> moves what it returns</Lbl>
    <Illus x={1640} y={116} />
  </>;
};

// ------------------------------------------------------------------ S0204 the winding key (Rapier)
const TR = (p: [number, number, number]) => [1400 + p[0] * 150, 880 - p[1] * 150] as const;
const keyAngle = (q: [number, number, number, number]) => 2 * Math.atan2(q[2], q[3]);
export const S0204: React.FC = () => {
  const S = useS();
  const t1 = 10, t2 = 58;
  const run = useBaked(() => once('key-s0204', () => bakeKey(160, t1, t2)));
  const k = Math.max(0, Math.min(159, S.f - S.at('pointer', 20)));
  const pose: Pose | undefined = run?.[k];
  const th = 0.24 * Math.cos(2 * Math.PI * (S.f / 30) / 1.42), mins = 600 + Math.floor(S.f / 30);
  const hooks = [{x: 1110, cue: 0, n: '#1'}, {x: 1350, cue: 'costs', n: '#2'}, {x: 1560, cue: 'costs', n: '#3'}];
  return <>
    <Night />
    <Sv>
      <StoneWall x={980} y={110} w={940} h={620} seed="s24" />
      <Tx x={1020} y={160} s={28} c={C.dim} f={FONT}>the gatehouse wall</Tx>
      {hooks.map((h, i) => { const o = i === 0 ? 1 : S.lin('costs', 12, (i - 1) * 16); return <g key={i} opacity={o}>
        <Hook x={h.x} y={230} label={h.n} />
        {S.on(h.cue as any) ? <Clock x={h.x} y={330} th={i === 0 ? th : 0.24 * Math.cos(2 * Math.PI * (S.f / 30) / 1.42 + i)} mins={mins + i * 130} k={i === 0 ? 0.8 : 0.6} /> : null}
      </g>; })}
      <g opacity={S.lin('nostatic', 12)}><Hook x={1760} y={230} label="static" />
        <text x={1760} y={330} fontFamily={HAND} fontSize={32} fontWeight={700} fill={M.chalk} textAnchor="middle">bare</text></g>
      {/* the trays and the key */}
      {TRAYS.map((p, i) => { const [x, y] = TR(p); return <g key={i}>
        <path d={`M${x - 82},${y - 14} L${x - 76},${y + 6} L${x + 76},${y + 6} L${x + 82},${y - 14}`} fill={M.oakD} stroke={M.oak} strokeWidth={4} />
        <text x={x} y={y + 50} fontFamily={MONO} fontSize={26} fontWeight={600} fill={C.text} textAnchor="middle">{['Mutex::new()', 'make()', 'vec![m]'][i]}</text>
      </g>; })}
      {pose ? (() => { const [x, y] = TR(pose.p); const a = -keyAngle(pose.q) * 180 / Math.PI; return <g transform={`translate(${x},${y - 6}) rotate(${a})`}>
        <rect x={-33} y={-4} width={66} height={8} rx={3} fill={M.brass} stroke={M.brassD} strokeWidth={2} />
        <circle cx={-40} cy={0} r={12} fill="none" stroke={M.brass} strokeWidth={6} />
        <rect x={22} y={0} width={10} height={14} fill={M.brass} />
        <text x={0} y={-10} fontFamily={MONO} fontSize={26} fontWeight={700} fill={M.brass} textAnchor="middle">#1</text>
      </g>; })() : null}
      <g opacity={S.lin('sixtyfour', 12)}>
        <text x={1110} y={590} fontFamily={FONT} fontSize={30} fontWeight={800} fill={C.gold} textAnchor="middle">64 bytes: stay put</text>
        <text x={1400} y={720} fontFamily={FONT} fontSize={30} fontWeight={800} fill={M.brass} textAnchor="middle">the key, 8 bytes: moves</text>
      </g>
    </Sv>
    <RustCard code={code.STRUCT_BOX} x={100} y={130} s={26} at={0} d={6} border={C.teal} />
    <TerminalCard x={100} y={372} s={26} at="sixtyfour" d={-30} lines={code.BOX_OUT.split('\n')} />
    <div style={{position: 'absolute', left: 100, top: 716, opacity: S.lin('pointer', 12, 40)}}><span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>Rust's own Mutex did this on every Unix until 2022</span></div>
    <Lbl x={100} y={776} s={28} wt={700} c={C.text} o={S.lin('costs', 12)}>every mutex: an allocation of its own</Lbl>
    <Lbl x={100} y={826} s={28} wt={700} c={C.text} o={S.lin('nostatic', 12)}><span style={{fontFamily: MONO}}>new</span> can't be <span style={{fontFamily: MONO}}>const</span> ⇒ no <span style={{fontFamily: MONO}}>static</span> mutex</Lbl>
    <Lbl x={100} y={876} s={28} wt={700} c={C.text} o={S.lin('lock', 12)}>default settings: locking twice is undefined behaviour</Lbl>
    <Lbl x={100} y={920} s={28} wt={700} c={C.red} o={S.lin('lock', 12, 20)}>⇒ <span style={{fontFamily: MONO}}>lock</span> itself would have to be <span style={{fontFamily: MONO}}>unsafe</span></Lbl>
    <Illus x={1640} y={116} />
  </>;
};

// ------------------------------------------------------------------ S0205 the pin in the floor (SVG)
export const S0205: React.FC = () => {
  const S = useS();
  const th = 0.24 * Math.cos(2 * Math.PI * (S.f / 30) / 1.42), mins = 600 + Math.floor(S.f / 30);
  const fall = S.ease('forget', 26, 12), close = S.ease('forget', 14, 40);
  const down = S.ease('dropped', 30, 20);
  // the pin: drawn out of the latch, then dropping between two boards
  const pinX = mix(1535, 1560, fall), pinY = fall < 0.4 ? mix(396, 420, fall / 0.4) : mix(420, 900, (fall - 0.4) / 0.6), pinA = mix(0, 80, fall);
  const gapW = 26 * (1 - close);
  return <>
    <Night />
    <Sv>
      <StoneWall x={1080} y={110} w={840} h={730} seed="s25" />
      <Hook x={1450} y={160} o={1 - down} />
      <Clock x={1450} y={300 + down * 120} th={th} mins={mins} rot={down * -6} latch />
      {/* the pin: the guard */}
      {S.f < S.at('forget', 50) ? <g transform={`translate(${pinX},${pinY + (fall === 0 ? down * 120 : 0)}) rotate(${pinA})`}>
        <rect x={-6} y={-36} width={12} height={72} rx={5} fill={M.brass} stroke={M.brassD} strokeWidth={2} />
        <circle cx={0} cy={-38} r={10} fill={M.brass} stroke={M.brassD} strokeWidth={2} />
      </g> : null}
      <Tx x={1570} y={410} s={28} c={M.brass} f={FONT} o={S.lin('forget', 10, -60) * (1 - S.lin('forget', 8))}>the guard: a pin</Tx>
      {/* floorboards, with a gap that closes over the pin */}
      <rect x={1080} y={880} width={840} height={140} fill="#2a1f17" />
      {[0, 1, 2, 3, 4, 5].map(i => { const x0 = 1080 + i * 140; const g = i === 3 ? gapW : 0; return <rect key={i} x={x0 + (i >= 3 ? g / 2 : 0) - (i === 3 ? 0 : 0)} y={880} width={136 - (i === 2 || i === 3 ? g / 2 : 0)} height={34} fill={M.oak} stroke={M.oakD} strokeWidth={2} />; })}
      {[0, 1, 2, 3, 4, 5].map(i => <rect key={'b' + i} x={1080 + i * 140 + 70} y={918} width={136} height={34} fill={M.oak} stroke={M.oakD} strokeWidth={2} />)}
      {/* the stamp */}
      <g opacity={S.lin('refused', 6)} transform={`translate(1450,${300 + down * 120 + 20}) rotate(-12) scale(${1 + 0.4 * (1 - S.ease('refused', 10))})`}>
        <rect x={-140} y={-40} width={280} height={80} rx={10} fill="none" stroke={C.red} strokeWidth={7} />
        <text x={0} y={16} fontFamily={FONT} fontSize={44} fontWeight={900} fill={C.red} textAnchor="middle">still locked</text>
      </g>
    </Sv>
    <RustCard code={code.FORGET_MAIN} x={100} y={150} s={26} at={0} d={6} hl={[{line: 1, at: 0, d: 30, out: 'forget'}, {line: 2, at: 0, d: 50, out: 'forget'}, {line: 3, at: 'forget', color: C.gold, out: 'dropped'}, {line: 4, at: 'dropped', color: C.red}]} />
    <Lbl x={100} y={470} s={28} wt={700} c={C.text} o={S.lin('forget', 12, 30)}>safe: the guard can never be used again</Lbl>
    <TerminalCard x={100} y={540} s={26} at="refused" d={-20} lines={[code.FORGET_OUT]} />
    <Prov x={100} y={730} t="this laptop; elsewhere, not guaranteed (it may be undefined behaviour)" o={S.lin('refused', 12, 20)} />
    <Lbl x={100} y={860} s={34} wt={800} c={C.text} o={S.lin('fine', 12)}>fine for C. They just don't fit Rust.</Lbl>
    <Illus x={1640} y={116} />
  </>;
};
void Note; void sm;
