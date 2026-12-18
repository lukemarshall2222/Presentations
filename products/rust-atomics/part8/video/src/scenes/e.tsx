// S4 the other futex operations: a light under the door (lightLeak), the crowd that parts (D3 force),
// one doorway (Matter.js), a machine for one job (Matter.js marble run), borrowed colour (colorCorrection).
import React, {useMemo} from 'react';
import {forceSimulation, forceX, forceY, forceCollide, SimulationNodeDatum} from 'd3-force';
import {lightLeak} from '@remotion/effects/light-leak';
import {colorCorrection} from '@remotion/effects/color-correction';
import {C, FONT, MONO, HAND, rgba, useS, Sv, Tx, Lbl, Night, StoneWall, Cell, Roll, Slate, Candle, CCard, SysTab, Laptop, Prov, M, TH, PRI, mix, cl01, sm, rnd, useUid} from '../world';
import {Fx, Illus, Note} from '../series';
import {TerminalCard, RustCard} from '../rustkit';
import {bakeCrowd, DOORWAY, CAND, bakeMarble, RAMPS, CUP, MARBLE} from '../bakes';
import * as code from '../code';

// ------------------------------------------------------------------ S0401 a light under the door (lightLeak)
export const S0401: React.FC = () => {
  const S = useS();
  const leak = S.on('nowake') ? cl01((S.f - S.at('nowake')) / 40) : 0;
  const relit = S.lin('nowake', 10, 34) * (1 - S.lin('nowake', 12, 92));
  const read = S.ease('nowake', 16, 56) * (1 - S.lin('nowake', 10, 96));
  const CX = 1180, CYY = 330, CWW = 260, CHH = 440;
  const steps: [string, number][] = [['woken (or not)', 0], ['read the slate: 0', 1], ['sleep again', 2]];
  return <>
    <Night />
    <Sv>
      <StoneWall x={860} y={250} w={1060} h={620} seed="s41" />
      <Cell x={CX} y={CYY} w={CWW} h={CHH} n={7} slate="0" slateS={64} ring={read} candle={{lit: relit, smoke: S.lin('nowake', 20, 100) * (1 - S.lin('nowake', 30, 140))}} f={S.f} seed={41} />
      <Roll x={1520} y={300} w={330} rows={[7]} rowH={64} title="the roll" cards={[{row: 0, t: 'main', c: TH.main}]} />
      {/* the loop: three steps, and an arrow that draws itself round them */}
      {S.on('loop') ? <g>
        {steps.map(([t, i]) => <g key={i} opacity={S.lin('loop', 10, i * 6)}>
          <rect x={900 + i * 310} y={902} width={280} height={56} rx={12} fill={rgba(TH.main, 0.12)} stroke={TH.main} strokeWidth={2.5} />
          <text x={1040 + i * 310} y={939} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.text} textAnchor="middle">{t}</text>
          {i < 2 ? <path d={`M${1180 + i * 310},930 l26,0`} stroke={TH.main} strokeWidth={3} markerEnd="" /> : null}
        </g>)}
        <path d="M1740,958 C1740,1005 900,1005 900,958" fill="none" stroke={C.gold} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('loop', 30, 14)} />
        <path d="M900,958 l-9,16 l18,0 z" fill={C.gold} opacity={S.lin('loop', 6, 40)} />
        <text x={1320} y={1002} fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.gold} textAnchor="middle" opacity={S.lin('loop', 10, 30)}>the while loop</text>
      </g> : null}
      <text x={CX + CWW / 2} y={CYY + CHH + 50} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.dim} textAnchor="middle" opacity={S.lin('nowake', 10, 20)}>nobody came; row 7 not struck</text>
    </Sv>
    {leak > 0 && leak < 1 ? <Fx x={CX - 24} y={CYY + 20} w={64} h={CHH - 20} style={{opacity: 0.45 * Math.sin(Math.PI * leak), mixBlendMode: 'screen', filter: 'blur(10px)'}} effects={[lightLeak({seed: 4, hueShift: 18, progress: leak})]}>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(255,190,110,0.25)'}} />
    </Fx> : null}
    <div style={{position: 'absolute', left: 100, top: 130, width: 740, display: 'flex', flexDirection: 'column', gap: 22}}>
      <div style={{opacity: S.lin(0, 12, 6)}}><CCard name="FUTEX_WAIT" sys="linux" s={28} /><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 6}}>an expected value; <span style={{color: S.on('time') ? C.text : C.dim}}>a time limit (steady clock; or wall-clock if asked)</span></div></div>
      <div style={{opacity: S.lin('howmany', 12)}}><CCard name="FUTEX_WAKE" sys="linux" s={28} /><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 6}}>how many: 1, or <span style={{fontFamily: MONO, color: C.text}}>i32::MAX</span> for all; returns the number woken</div></div>
      <div style={{opacity: S.lin(0, 12, 20), display: 'flex', gap: 12, flexWrap: 'wrap'}}><CCard name="FUTEX_PRIVATE_FLAG" s={26} /><CCard name="FUTEX_CLOCK_REALTIME" s={26} /></div>
      <div style={{opacity: S.lin(0, 12, 20), fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>flags, on any operation</div>
    </div>
    <Lbl x={100} y={700} w={720} s={32} wt={800} c={C.gold} o={S.lin('nowake', 12, 10)}>a wait may return with no wake at all</Lbl>
    <Illus x={1640} y={116} />
  </>;
};

// ------------------------------------------------------------------ S0402 the crowd that parts (D3 force)
type Nd = SimulationNodeDatum & {i: number; tag: number};
const WAKE = 0b0101;
const TAGS = Array.from({length: 24}, (_, i) => [0b1100, 0b0010, 0b1111, 0b1000, 0b0001, 0b0110, 0b1010, 0b0100][(i * 5 + Math.floor(rnd('tg' + i) * 8)) % 8]);
const bits = (n: number) => '0b' + n.toString(2).padStart(4, '0');
export const S0402: React.FC = () => {
  const S = useS();
  const cf = S.at('common', 6), total = Math.ceil(S.at('separate', 30)) + 1;
  const frames = useMemo(() => {
    // the crowd starts on a jittered 8 × 3 grid, so no tag starts on top of another; the force layout runs once it parts
    const nodes: Nd[] = TAGS.map((tag, i) => ({i, tag, x: 295 + (i % 8) * 190 + (rnd('nx' + i) - 0.5) * 50, y: 445 + Math.floor(i / 8) * 135 + (rnd('ny' + i) - 0.5) * 24}));
    const home = nodes.map(n => [n.x!, n.y!] as [number, number]);
    const sim = forceSimulation(nodes).alphaDecay(0.01).velocityDecay(0.35)
      .force('y', forceY<Nd>(605).strength(0.1)).force('c', forceCollide<Nd>(84)).stop();
    const out: [number, number][][] = [];
    for (let f = 0; f < total; f++) {
      if (f < Math.round(cf)) { out.push(home.map(([x, y], i) => [x, y + 3 * Math.sin(f / 23 + i)])); continue; }
      if (f === Math.round(cf)) { sim.force('x', forceX<Nd>(d => (d.tag & WAKE) ? 1420 : 500).strength(0.06)); sim.alpha(0.9); }
      sim.tick(); out.push(nodes.map(n => [Math.max(160, Math.min(1760, n.x!)), Math.max(430, Math.min(720, n.y!))]));
    }
    return out;
  }, [cf, total]);
  const fr = frames[Math.min(frames.length - 1, S.f)];
  // the woken settle into a loose grid (no tag over another tag or a candle) before their label shows
  const settle = S.ease('common', 30, 16);
  const wokenIdx = TAGS.map((t, i) => (t & WAKE) ? i : -1).filter(i => i >= 0);
  const spot = (i: number): [number, number] => { const k = wokenIdx.indexOf(i), n = wokenIdx.length, row = Math.floor(k / 5), inRow = Math.min(5, n - row * 5);
    return [1460 + (k % 5 - (inRow - 1) / 2) * 130, 420 + row * 150]; };
  const pos = (i: number, p: [number, number]): [number, number] => !(TAGS[i] & WAKE) || settle <= 0 ? p : [mix(p[0], spot(i)[0], settle), mix(p[1], spot(i)[1], settle)];
  const sep = S.lin('separate', 14);
  const woke = TAGS.filter(t => t & WAKE).length;
  return <>
    <Night />
    <div style={{position: 'absolute', left: 100, top: 124, display: 'flex', gap: 14}}>
      {['FUTEX_WAIT_BITSET', 'FUTEX_WAKE_BITSET'].map((n, i) => <div key={n} style={{opacity: S.lin('bitset', 12, i * 6)}}><CCard name={n} sys="linux" s={26} /></div>)}
    </div>
    <Sv>
      <text x={960} y={270} fontFamily={HAND} fontSize={48} fontWeight={700} fill={M.chalk} textAnchor="middle" opacity={S.lin('bitset', 12, 20) * (1 - sep)}>wake: {bits(WAKE)}</text>
      <g opacity={1 - sep}>
        {fr.map((p0, i) => { const [x, y] = pos(i, p0); const on = !!(TAGS[i] & WAKE); const lit = S.on('common') ? S.lin('common', 12, 8 + i) * (on ? 1 : 0) : 0;
          return <g key={i}>
            <Candle x={x} y={y + 30} h={64} w={20} lit={lit} f={S.f} seed={i} halo={0.6} />
            <text x={x} y={y + 64} fontFamily={MONO} fontSize={24} fontWeight={600} fill={on && S.on('common') ? C.gold : C.dim} textAnchor="middle">{bits(TAGS[i])}</text>
          </g>; })}
        <text x={420} y={320} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.dim} textAnchor="middle" opacity={S.lin('common', 12, 50)}>no bit in common: stay asleep</text>
        <text x={1500} y={320} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.gold} textAnchor="middle" opacity={S.lin('common', 12, 50)}>a bit in common: woken ({woke})</text>
      </g>
      {S.on('separate') ? <g opacity={sep}>
        <Roll x={560} y={330} w={800} rows={["readers' atomic", "writers' atomic"]} rowH={80} title="one list per address"
          cards={[0, 1, 2, 3].map(k => ({row: 0, t: 'reader', c: TH.B, dx: 180 + k * 130, p: S.ease('separate', 12, 10 + k * 3)})).concat([0, 1].map(k => ({row: 1, t: 'writer', c: TH.A, dx: 180 + k * 130, p: S.ease('separate', 12, 24 + k * 3)})))} />
      </g> : null}
    </Sv>
    <TerminalCard x={100} y={820} s={26} at="reaches" cmd="" rows={2} title="Terminal · this laptop" lines={[{t: code.BITS_OUT.split('\n')[0], at: 'reaches'}, {t: code.BITS_OUT.split('\n')[1], at: 'not'}]} />
    <Note x={1120} y={846} w={700} right at="reaches" d={20}>a plain <span style={{fontFamily: MONO, fontStyle: 'normal'}}>FUTEX_WAKE</span> reaches every waiter</Note>
    <Note x={1120} y={900} w={700} right at="deadline">bitset <span style={{fontFamily: MONO, fontStyle: 'normal'}}>u32::MAX</span>: a wait with an absolute deadline</Note>
    <Illus x={1640} y={116} />
  </>;
};

// ------------------------------------------------------------------ S0403 one doorway, eight candles (Matter.js)
const Cand: React.FC<{x: number; y: number; a?: number; lit: number; f: number; seed: number}> = ({x, y, a = 0, lit, f, seed}) => (
  <g transform={`translate(${x},${y}) rotate(${a * 180 / Math.PI})`}>
    <Candle x={0} y={CAND.h / 2} h={CAND.h} w={CAND.w} lit={lit} f={f} seed={seed} halo={0.5} />
  </g>
);
export const S0403: React.FC = () => {
  const S = useS();
  const crowd = useMemo(() => bakeCrowd(220), []);
  const k = S.on('all') ? Math.min(219, S.f - S.at('all')) : 0;
  const snap = crowd.snaps[k];
  const inst = S.on('instead');
  const fadeA = 1 - S.lin('instead', 10), fadeB = S.lin('instead', 10, 6);
  // waking all: all relight at "all"; after "sleep", the seven that didn't get through go out one by one
  const sleepers = snap.map((_, i) => i).filter(i => i !== crowd.through);
  const litA = (i: number) => !S.on('all') ? 0 : i === crowd.through ? 1 : S.lin('all', 8) * (1 - S.lin('sleep', 6, sleepers.indexOf(i) * 4));
  // requeue: one relights and walks through; the other seven cards slide onto the mutex's page
  const walk = S.ease('instead', 40, 14);
  return <>
    <Night />
    <div style={{position: 'absolute', left: 100, top: 124, display: 'flex', flexDirection: 'column', gap: 10}}>
      <div style={{opacity: S.lin('requeue', 12, 4), display: 'flex', gap: 14, alignItems: 'center'}}><CCard name="FUTEX_REQUEUE" sys="linux" s={26} /><span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>wake n, move m to a second atomic · <span style={{fontFamily: MONO}}>i32::MAX</span>: move all</span></div>
      <div style={{opacity: S.lin('cmp', 12), display: 'flex', gap: 14, alignItems: 'center'}}><CCard name="FUTEX_CMP_REQUEUE" sys="linux" s={26} /><span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>the same, only if the first still holds the expected value; returns woken + moved</span></div>
    </div>
    <Sv>
      {/* the scriptorium's wall and its one narrow doorway: the mutex */}
      <rect x={DOORWAY.x - 15} y={DOORWAY.wall} width={30} height={DOORWAY.top - DOORWAY.wall} fill={M.stoneL} stroke={M.mortar} strokeWidth={2} />
      <rect x={DOORWAY.x - 22} y={DOORWAY.top - 10} width={44} height={12} fill={M.oak} />
      <line x1={120} y1={DOORWAY.floor} x2={1820} y2={DOORWAY.floor} stroke={M.mortar} strokeWidth={4} />
      <text x={DOORWAY.x} y={DOORWAY.wall - 16} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.gold} textAnchor="middle">the mutex: one doorway</text>
      <g opacity={fadeA}>
        {snap.map((p, i) => <Cand key={i} x={p.x} y={p.y} a={p.a} lit={litA(i)} f={S.f} seed={i} />)}
        <text x={700} y={DOORWAY.wall + 40} fontFamily={FONT} fontSize={30} fontWeight={800} fill={C.text} textAnchor="middle" opacity={S.lin('all', 10)}>waking all</text>
        <text x={1560} y={DOORWAY.wall + 40} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.green} textAnchor="middle" opacity={S.lin('all', 10, 30)}>1 through</text>
        <text x={700} y={DOORWAY.floor - 40} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.red} textAnchor="middle" opacity={S.lin('sleep', 10, 8)}>7 back to sleep</text>
      </g>
      {inst ? <g opacity={fadeB}>
        {Array.from({length: 8}, (_, i) => { const x0 = 300 + i * 60; const me = i === 7; const x = me ? mix(x0, 1560, walk) : x0;
          return <Cand key={i} x={x} y={DOORWAY.floor - CAND.h / 2} lit={me ? S.lin('instead', 8, 6) : 0} f={S.f} seed={i} />; })}
        <text x={700} y={DOORWAY.wall + 40} fontFamily={FONT} fontSize={30} fontWeight={800} fill={C.text} textAnchor="middle">requeue</text>
        <text x={1560} y={DOORWAY.wall + 40} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.green} textAnchor="middle" opacity={S.lin('instead', 10, 50)}>1 woken</text>
      </g> : null}
      {/* the roll's two pages: the condition variable's and the mutex's */}
      {[["the condition variable's page", 120], ["the mutex's page", 1060]].map(([t, x]) => <g key={t as string} opacity={S.lin('requeue', 12, 10)}>
        <rect x={x as number} y={850} width={740} height={160} rx={6} fill={M.vellum} stroke={M.vellumD} strokeWidth={3} />
        <text x={(x as number) + 370} y={888} fontFamily={HAND} fontSize={30} fontWeight={700} fill={M.ink} textAnchor="middle">{t}</text>
      </g>)}
      {Array.from({length: 8}, (_, i) => {
        const moved = inst && i !== 7 ? S.ease('instead', 26, 40 + i * 5) : 0;
        const gone = (S.on('all') && !inst) ? (i === crowd.through ? S.lin('all', 10) : 0) : inst && i === 7 ? S.lin('instead', 10, 6) : 0;
        const x = mix(140 + i * 88, 1080 + i * 88, moved);
        return <g key={i} opacity={S.lin('requeue', 12, 14) * (1 - gone)}>
          <rect x={x} y={920} width={78} height={50} rx={6} fill="#f6efd9" stroke={M.ink} strokeWidth={2} />
          <rect x={x} y={920} width={8} height={50} rx={3} fill={TH.main} />
          <text x={x + 44} y={954} fontFamily={HAND} fontSize={26} fontWeight={700} fill={M.ink} textAnchor="middle">t{i + 1}</text>
        </g>;
      })}
      <text x={1780} y={1000} fontFamily={FONT} fontSize={26} fontWeight={700} fill="#2f6b2f" textAnchor="end" opacity={S.lin('instead', 10, 90)}>7 moved, none woken</text>
    </Sv>
    <Illus x={1640} y={116} />
  </>;
};

// ------------------------------------------------------------------ S0404 a machine for one job (Matter.js marble run)
export const S0404: React.FC = () => {
  const S = useS();
  const tipDelay = Math.round(S.at('passes') - S.at('wakes'));
  const run = useMemo(() => bakeMarble(Math.max(520, tipDelay + 340), tipDelay), [tipDelay]);
  const E = run.events;
  // time warp: bake frames [0, lever, bell1] ↔ scene frames [changes - 50, changes, wakes]; then 1:1
  const sA = S.at('changes', -50), sL = S.at('changes'), sB = S.at('wakes');
  const bf = S.f < sA ? 0 : S.f < sL ? (S.f - sA) / (sL - sA) * E.lever : S.f < sB ? E.lever + (S.f - sL) / (sB - sL) * (E.bell1 - E.lever) : E.bell1 + (S.f - sB);
  const k = Math.max(0, Math.min(run.snaps.length - 1, Math.floor(bf)));
  const m = run.snaps[k], cupA = run.cup[k];
  const lever = k >= E.lever, bell1 = k >= E.bell1, bell2 = E.bell2 >= 0 && k >= E.bell2;
  const hit = (e: number) => e >= 0 && k >= e ? Math.max(0, 1 - (k - e) / 16) : 0;
  const tagFlip = S.ease('nolonger', 14);
  return <>
    <Night />
    <RustCard code={code.WAKE_OP} x={100} y={124} s={26} at={0} d={4} border={C.gold} />
    <div style={{position: 'absolute', left: 1250, top: 130, width: 570, opacity: S.lin('wakeop', 12, 20)}}>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.gold}}>FUTEX_WAKE_OP</span>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>behaves as one atomic step</div>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, fontStyle: 'italic', color: C.dim, marginTop: 8}}>compiled with stand-ins for the operation and the test</div>
    </div>
    <Note x={100} y={378} w={1720} at="wakeop" d={30}>operations: set, add, or, and-not, xor · tests: ==, !=, &lt;, &lt;=, &gt;, &gt;=</Note>
    <Sv>
      {/* ramps and stops */}
      {RAMPS.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={M.oak} strokeWidth={12} strokeLinecap="round" />)}
      {[[1440, 470, 1440, 590], [895, 620, 895, 700], [1665, 850, 1665, 930]].map(([x1, y1, x2, y2], i) => <line key={'w' + i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={M.oakD} strokeWidth={10} strokeLinecap="round" />)}
      {/* slate two's counter, tipped by the lever */}
      <Slate x={1470} y={448} w={120} h={86} t={lever ? '4' : '3'} s={54} cord={false} />
      <text x={1530} y={436} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.dim} textAnchor="middle">atomic 2</text>
      <line x1={1380} y1={540} x2={1420} y2={lever ? 530 : 490} stroke={M.iron} strokeWidth={6} strokeLinecap="round" />
      {/* bells: row one, row two */}
      {[[930, 690, hit(E.bell1)], [1690, 905, hit(E.bell2)]].map(([x, y, h], i) => <g key={'b' + i} transform={`translate(${x},${y}) rotate(${h * 18 * Math.sin(k)})`}>
        <path d="M-14,-6 a14,14 0 0 1 28,0 l4,14 l-36,0 z" fill={M.brass} stroke={M.brassD} strokeWidth={2} />
      </g>)}
      {/* the cup that weighs slate two's old value */}
      <g transform={`translate(${CUP.x},${CUP.y}) rotate(${cupA * 180 / Math.PI})`}>
        <path d="M-35,-30 L-35,31 L35,31 L35,-30" fill="none" stroke={M.iron} strokeWidth={10} />
      </g>
      <text x={CUP.x - 50} y={CUP.y + 4} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.dim} textAnchor="end">a test on the old value</text>
      <circle cx={m.x} cy={m.y} r={MARBLE.r} fill="#cfd6e4" stroke="#7b8496" strokeWidth={2} />
      {/* the machine's paper tag */}
      <g transform={`translate(1150,400) scale(${Math.abs(1 - 2 * tagFlip)},1)`} opacity={S.lin('onelib', 10)}>
        <rect x={-150} y={-30} width={300} height={56} rx={6} fill="#efe6cf" stroke="#b9a77d" strokeWidth={2} />
        <text x={0} y={8} fontFamily={HAND} fontSize={30} fontWeight={700} fill={tagFlip < 0.5 ? M.ink : '#8a2c1c'} textAnchor="middle">{tagFlip < 0.5 ? 'built for one caller' : 'unused'}</text>
      </g>
      <Roll x={100} y={460} w={460} rows={['atomic 1', 'atomic 2']} rowH={70} title="the roll"
        cards={[{row: 0, t: 'waiter', c: TH.B, dx: 0, strike: bell1 ? cl01((k - E.bell1) / 10) : 0}, {row: 1, t: 'waiter', c: TH.A, dx: 0, strike: bell2 ? cl01((k - E.bell2) / 10) : 0}]} />
      <g fontFamily={FONT} fontSize={26} fontWeight={700}>
        <text x={100} y={760} fill={C.text} opacity={S.lin('changes', 10)}>1. change atomic 2</text>
        <text x={100} y={800} fill={C.text} opacity={S.lin('wakes', 10)}>2. wake on atomic 1</text>
        <text x={100} y={840} fill={C.text} opacity={S.lin('passes', 10)}>3. if the old value passes, wake on atomic 2</text>
      </g>
    </Sv>
    <Note x={100} y={862} w={820} at="private"><span style={{fontFamily: MONO, fontStyle: 'normal'}}>FUTEX_PRIVATE_FLAG</span>: not shared with other processes, less work for the kernel</Note>
    <Note x={100} y={936} w={1720} at="several">Linux 5.16 (2022): <span style={{fontFamily: MONO, fontStyle: 'normal'}}>futex_waitv</span>, wait on several at once</Note>
    <Note x={100} y={972} w={1720} at="several" d={20}>NetBSD: all of these · OpenBSD: wait, wake, requeue · FreeBSD: its own similar call</Note>
    <Illus x={1640} y={378} />
  </>;
};

// ------------------------------------------------------------------ S0405 borrowed colour (colorCorrection)
const WORD = '10000000000000000001000010010010';
export const S0405: React.FC = () => {
  const S = useS();
  const inh = S.ease('inheritance', 20) * (1 - S.ease('unlocks', 20, 24));
  const hand = S.ease('unlocks', 30);
  // middling candles take the desks around; the low one gets few turns until it borrows the gold
  const turn = (i: number) => { const ph = Math.floor((S.f + i * 17) / 24) % 4; return S.on('inversion') ? (ph !== 0 ? 1 : 0.25) : 0.4; };
  const lowTurn = S.on('inheritance') && !S.on('unlocks', 24) ? 1 : S.on('inversion') ? (Math.floor(S.f / 24) % 5 === 0 ? 0.9 : 0.3) : 0.6;
  const DX = 960, DY = 520;
  const fieldOn = (cue: string) => S.lin(cue, 10);
  const digit = (i: number) => i === 0 ? 'top' : i === 1 ? 'second' : 'low';
  const W0 = 160, DW = 40;
  return <>
    <Night />
    <Sv>
      {/* four middling desks around, the lamp's desk in the middle */}
      {[[420, 400], [1500, 400], [420, 590], [1500, 590]].map(([x, y], i) => <g key={i}>
        <rect x={x - 110} y={y} width={220} height={26} rx={6} fill={M.oakL} stroke={M.oakD} strokeWidth={2} />
        <Candle x={x} y={y} h={70} w={22} wax={TH.C} lit={turn(i)} f={S.f} seed={i + 3} halo={0.6} />
      </g>)}
      <rect x={DX - 170} y={DY} width={340} height={30} rx={6} fill={M.oakL} stroke={M.oakD} strokeWidth={3} />
      <rect x={DX - 150} y={DY + 30} width={300} height={70} fill={M.oak} stroke={M.oakD} strokeWidth={3} />
      {/* the lamp: the lock */}
      <g transform={`translate(${DX + 110},${DY})`}>
        <rect x={-14} y={-90} width={28} height={90} fill={M.brassD} />
        <path d="M-40,-90 L40,-90 L26,-130 L-26,-130 Z" fill={M.brass} stroke={M.brassD} strokeWidth={2} />
        <text x={0} y={-146} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.gold} textAnchor="middle">the lock</text>
      </g>
      {/* the gold waiter, unlit beside the desk until it gets the lamp */}
      <Candle x={mix(DX + 250, DX - 30, hand)} y={DY + (hand > 0 ? 0 : 0) + (1 - hand) * 120} h={92} w={28} wax={PRI.high} lit={hand > 0.9 ? 1 : 0} f={S.f} seed={9} flame={PRI.high} />
      <text x={DX + 250} y={DY + 160} fontFamily={FONT} fontSize={26} fontWeight={700} fill={PRI.high} textAnchor="middle" opacity={1 - hand}>high priority: waits</text>
    </Sv>
    {/* the holder: low priority, its flame blue-grey; colorCorrection lends it the waiter's gold */}
    <Fx x={DX - 120 - mix(0, 260, hand)} y={DY - 160} w={120} h={170} effects={inh > 0.01 ? [colorCorrection({temperature: 1 * inh, tint: 0.2 * inh, saturation: 1 + 2 * inh, exposure: 0.35 * inh})] : []}>
      <svg width={120} height={170} style={{position: 'absolute', left: 0, top: 0}}>
        <Candle x={60} y={160} h={88} w={26} wax={PRI.low} lit={lowTurn} f={S.f} seed={2} flame="#a9bcd6" halo={0} />
      </svg>
    </Fx>
    <Lbl x={DX - 200} y={DY + 112} w={400} s={26} wt={700} c={PRI.low} center o={S.lin(0, 12, 10) * (1 - hand)}>low priority: holds it</Lbl>
    <Lbl x={100} y={124} w={1200} s={32} wt={800} c={C.text} o={S.lin('inversion', 12)}>priority inversion: the waiter is stuck at the holder's priority</Lbl>
    <Lbl x={100} y={176} w={1200} s={30} wt={700} c={C.gold} o={S.lin('inheritance', 12)}>inheritance: the holder borrows the waiter's priority until it unlocks</Lbl>
    <div style={{position: 'absolute', left: 100, top: 232, display: 'flex', gap: 22, opacity: S.lin('bits', 12, 30)}}>
      {['FUTEX_LOCK_PI', 'FUTEX_UNLOCK_PI', 'FUTEX_TRYLOCK_PI', 'FUTEX_CMP_REQUEUE_PI', 'FUTEX_WAIT_REQUEUE_PI'].map(n => <span key={n} style={{fontFamily: MONO, fontSize: 26, fontWeight: 600, color: C.dim}}>{n}</span>)}
    </div>
    {/* the 32-bit word, and its three fields */}
    <Sv>
      <g opacity={S.lin('bits', 12)}>
        {WORD.split('').map((b, i) => { const fld = digit(i); const on = fieldOn(fld);
          const col = fld === 'top' ? C.gold : fld === 'second' ? C.red : TH.B;
          return <g key={i}>
            <rect x={W0 + i * DW} y={700} width={DW - 4} height={52} rx={4} fill={rgba(col, 0.18 * on)} stroke={rgba(col, 0.3 + 0.7 * on)} strokeWidth={2} />
            <text x={W0 + i * DW + (DW - 4) / 2} y={737} fontFamily={MONO} fontSize={28} fontWeight={700} fill={on > 0.5 ? col : C.text} textAnchor="middle">{b}</text>
          </g>; })}
        <text x={W0 + 18} y={786} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.gold} textAnchor="middle" opacity={fieldOn('top')}>bit 31: waiters</text>
        <text x={W0 + DW + 18} y={686} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.red} opacity={fieldOn('second')}>bit 30: owner died</text>
        <text x={W0 + 2 * DW + 30 * DW / 2} y={786} fontFamily={FONT} fontSize={24} fontWeight={700} fill={TH.B} textAnchor="middle" opacity={fieldOn('low')}>bits 0–29: the holder's thread id (4242)</text>
      </g>
    </Sv>
    <TerminalCard x={100} y={812} s={26} at="bits" d={10} cmd="" rows={2} title="Terminal · this laptop" lines={[{t: code.PI_WORD, at: 'bits', d: 16}, {t: code.PI_FIELDS, at: 'low', d: 20}]} />
    <Note x={1500} y={968} w={320} right at="second">a robust mutex: one that survives its owner dying</Note>
    <Illus x={1640} y={124} />
  </>;
};
void Tx; void StoneWall; void SysTab; void Laptop; void Prov; void sm; void useUid;
