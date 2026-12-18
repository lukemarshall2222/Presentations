// "Jobs down a channel", continued: what a job is, and the worker's loop.
import React from 'react';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {R} from '../palette';
import {Illus, Lab} from '../motifs';
import {RustCard, rustGeom, paintRust, ADV} from '../rustkit';
import {Shop, Person, Bench, Bell, Door, BELL_SPOT, CHAIR_SIT, BENCH_SIT, shopLayout, WORKER} from '../shop';
import {lerp, cl01, smooth, path, mono, Say, Hl, IdGuard, CREAM, SPAWNED, JobCard, RoomClip} from '../world';
import {JOB_ALIAS, EXECUTE_FULL, WORKER_LOOP, JOB_CAPTURES} from '../code';

// ------------------------------------------------------------------ S0604 What a job is
const JA = {x: 90, y: 226, s: 32};
const JA_SEG = (() => {
  const a = JOB_ALIAS.indexOf('Box'), b = JOB_ALIAS.indexOf(' + Send'), c = JOB_ALIAS.length - 1;
  return [JOB_ALIAS.slice(0, a), JOB_ALIAS.slice(a, b), JOB_ALIAS.slice(b, c), JOB_ALIAS.slice(c)];
})();                                                           // 'type Job = ', 'Box<dyn FnOnce()', " + Send + 'static>", ';'
const LONG = JA_SEG[1] + JA_SEG[2];                             // Box<dyn FnOnce() + Send + 'static>
const CAPS = JOB_CAPTURES.split('|');                           // what each closure holds: a stream; a stream and a number; nothing
const CLOS = [
  {w: 290, h: 170, caps: [CAPS[0]]},
  {w: 380, h: 214, caps: [CAPS[1], CAPS[2]]},
  {w: 170, h: 120, caps: [] as string[]},
];
const BOXW = 530, BOXH = 190, BOXY = 392, BOXX = [80, 660, 1240];
const EX = {x: 90, y: 640, s: 24};
const EXG = rustGeom(EX.x, EX.y, EX.s);
const EXL = EXECUTE_FULL.split('\n');
const DOOR = {x: 1120, y: 962, s: 0.36}, BENCH = {x: 1520, y: 962, s: 0.62};
/** A closure, drawn as a rounded body whose size depends on what it captures. */
const Closure: React.FC<{w: number; h: number; caps: string[]; o?: number}> = ({w, h, caps, o = 1}) => (
  <div style={{position: 'absolute', left: -w / 2, top: -h / 2, width: w, height: h, borderRadius: 18, background: '#1b1712', border: `3px solid ${SPAWNED}`, opacity: o, boxSizing: 'border-box'}}>
    <div style={{position: 'absolute', left: 16, top: 8, fontFamily: mono, fontSize: 26, color: '#f5e7d6'}}>{'|| {'}</div>
    <div style={{position: 'absolute', left: 16, bottom: 6, fontFamily: mono, fontSize: 26, color: '#f5e7d6'}}>{'}'}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: h / 2 - 22, display: 'flex', gap: 12, justifyContent: 'center'}}>
      {caps.map((c, i) => <div key={i} style={{padding: '2px 12px', borderRadius: 9, background: rgba(C.teal, 0.16), border: `2px solid ${C.teal}`, fontFamily: mono, fontSize: 26, lineHeight: '36px', color: C.teal}}>{c}</div>)}
    </div>
  </div>
);
/** The crate every job travels in: the same size for every closure, with its type on the label. */
const Crate: React.FC<{x: number; y: number; w: number; h: number; fold: number; o?: number; s?: number}> = ({x, y, w, h, fold, o = 1, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `scale(${s})`, transformOrigin: '50% 50%', borderRadius: 14, background: 'linear-gradient(#a77b4f, #8a6240)', border: '3px solid #5e3f25', boxShadow: '0 10px 26px rgba(0,0,0,0.4)'}}>
    {[0.33, 0.66].map(t => <div key={t} style={{position: 'absolute', left: 0, right: 0, top: h * t, height: 3, background: '#6d4a2c'}} />)}
    <div style={{position: 'absolute', left: '50%', top: h / 2 - 26, transform: 'translateX(-50%)', height: 52, padding: '0 14px', borderRadius: 8, background: CREAM, border: '2px solid #7d7461', display: 'flex', alignItems: 'center', fontFamily: mono, fontSize: 22, color: '#2a2418', whiteSpace: 'pre', overflow: 'hidden', width: lerp(LONG.length * 22 * ADV + 28, 3 * 30 * ADV + 28, fold), boxSizing: 'border-box', justifyContent: 'center'}}>
      <span style={{position: 'absolute', opacity: 1 - fold}}>{LONG}</span>
      <span style={{position: 'absolute', opacity: fold, fontSize: 30, fontWeight: 700}}>Job</span>
    </div>
  </div>
);
export const S0604: React.FC = () => {
  const S = useS();
  const segO = [S.ease('alias', 14), S.ease('boxed', 14), S.ease('plus', 14), S.ease('alias', 14)];
  const into = [0, 1, 2].map(k => smooth(S.lin('box', 24, k * 10)));
  const fold = smooth(S.lin('alias', 24, 20));
  const row = S.ease('own', 12, -40);
  const se = S.at('sends');
  const trip = smooth(cl01((S.f - (se + 30)) / 70));            // the first crate goes down, through the door, onto the bench
  const tripX = path(S.f, [[se + 30, BOXX[0] + BOXW / 2], [se + 70, DOOR.x], [se + 100, BENCH.x - 60]]);
  const tripY = path(S.f, [[se + 30, BOXY + BOXH / 2], [se + 70, DOOR.y - 90], [se + 100, BENCH.y - 120]]);
  const tripS = path(S.f, [[se + 30, 1], [se + 60, 0.3]]);
  return (<>
    <H at="now">What a job is</H>
    {/* the type, built as it's said, then named */}
    <div style={{position: 'absolute', left: JA.x, top: JA.y, height: 44 + JA.s * 1.5, padding: '0 32px', borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, opacity: S.ease('boxed', 12), display: 'flex', alignItems: 'center', fontFamily: mono, fontSize: JA.s, whiteSpace: 'pre'}}>
      {JA_SEG.map((t, i) => <span key={i} style={{opacity: segO[i]}}>{paintRust(t)}</span>)}
    </div>
    {/* three closures, three types */}
    {[0, 1, 2].map(k => {
      const c = CLOS[k], cx = BOXX[k] + BOXW / 2, cy = BOXY + BOXH / 2, sc = lerp(1, Math.min((BOXW - 60) / c.w, 0.62), into[k]);
      const o = row * (1 - cl01((into[k] - 0.7) / 0.3));
      return o > 0 ? <div key={k} style={{position: 'absolute', left: cx, top: cy - 40 * into[k], transform: `scale(${sc})`}}><Closure w={c.w} h={c.h} caps={c.caps} o={o} /></div> : null;
    })}
    <Illus x={BOXX[2] + BOXW - 170} y={BOXY - 46} o={row} />
    <Lab x={BOXX[0]} y={BOXY + BOXH + 18} s={28} c={C.dim} o={row * (1 - S.lin('box', 10))}>three closures: three different types</Lab>
    {[0, 1, 2].map(k => into[k] > 0.4 ? <Crate key={k} x={BOXX[k]} y={BOXY} w={BOXW} h={BOXH} fold={fold} o={cl01((into[k] - 0.4) / 0.3) * (k === 0 && S.f >= se + 30 ? 0 : 1)} /> : null)}
    <Lab x={BOXX[0]} y={BOXY + BOXH + 18} s={28} c={C.text} o={S.ease('box', 12, 30) * (1 - S.lin('sends', 10))}>one size, one type: they can share a channel</Lab>
    {/* execute: box it, send it */}
    <RustCard code={EXECUTE_FULL} x={EX.x} y={EX.y} s={EX.s} at="sends" d={-10} />
    <Hl x={EX.x + 10} y={EXG.lineTop(4)} w={EXL[4].length * EX.s * ADV + 50} h={EX.s * 1.5} at="sends" d={4} color={C.gold} out="fail" />
    <Hl x={EX.x + 10} y={EXG.lineTop(6)} w={EXL[6].length * EX.s * ADV + 50} h={EX.s * 1.5} at="sends" d={34} color={C.teal} out="unwrap" />
    <Hl x={EXG.colX(EXL[6].indexOf('.unwrap')) - 4} y={EXG.lineTop(6)} w={'.unwrap()'.length * EX.s * ADV + 8} h={EX.s * 1.5} at="unwrap" color={C.gold} />
    <Svg>
      <g opacity={S.ease('sends', 14, 10)}>
        <Door x={DOOR.x} y={DOOR.y} s={DOOR.s} open={smooth(S.lin('sends', 16, 46)) * (1 - smooth(S.lin('sends', 16, 84)))} sign={null} />
        <Bench x={BENCH.x} y={BENCH.y} s={BENCH.s}>
          {[0, 1].map(k => <JobCard key={k} x={40 + k * 110} y={-170} n={undefined} w={86} h={58} c="#a77b4f" />)}
        </Bench>
      </g>
    </Svg>
    {/* the crate goes down, through the door, and stays on the bench with the others */}
    {S.f >= se + 30 ? <div style={{position: 'absolute', left: tripX - BOXW / 2, top: tripY - BOXH / 2}}><Crate x={0} y={0} w={BOXW} h={BOXH} fold={1} s={tripS} /></div> : null}
    <Lab x={BENCH.x - 140} y={BENCH.y - 186} s={26} c={C.dim} o={S.ease('sends', 12, 110)}>on the channel</Lab>
    <Say x={720} y={650} at="fail" s={28} c={C.text}><span style={{fontFamily: mono, color: C.blue}}>send</span> fails only if every receiver is gone</Say>
    <Say x={720} y={698} at="cant" s={28} c={C.green}>not while the pool exists: so, <span style={{fontFamily: mono}}>unwrap</span></Say>
  </>);
};

// ------------------------------------------------------------------ S0605 The worker's loop
const WL = {x: 60, y: 222, s: 22};
const WLG = rustGeom(WL.x, WL.y, WL.s, 'src/lib.rs');
const WLL = WORKER_LOOP.split('\n');
const WLW = Math.round(Math.max(...WLL.map(l => l.length)) * WL.s * ADV + 56);
const R2 = WLL[2];
const span = (from: string, nth = 0) => { let i = -1; for (let k = 0; k <= nth; k++) i = R2.indexOf(from, i + 1); return i; };
const SEGS: {c: number; len: number; at: string; out: string; color: string}[] = [
  {c: span('receiver.lock()'), len: 'receiver.lock()'.length, at: 'lock', out: 'unw', color: C.teal},
  {c: span('.unwrap()', 0), len: 9, at: 'unw', out: 'recv', color: C.gold},
  {c: span('.recv()'), len: 7, at: 'recv', out: 'unw2', color: C.blue},
  {c: span('.unwrap()', 1), len: 9, at: 'unw2', out: 'print', color: C.gold},
];
// the shop strip: a long room, the bench by the door, the chairs far along
const SX5 = 60, SY5 = 948, SS5 = 0.4, RW5 = 4500;
const L5 = shopLayout(4, {bench: 720, stations: [2050, 2560, 3070, 3580]});
const WAIT = [1080, 1230, 1380, 1530];                         // where the barbers stand, waiting their turn at the bench
const BELL_BENCH = {x: L5.bench + 170, y: BELL_SPOT[1]};
const HAND: [number, number] = [84, -300];
export const S0605: React.FC = () => {
  const S = useS();
  const pr = S.at('print');
  // the customer: in at the door, a moment on the bench, then taken to chair 0
  const cIn = pr - 44;
  const cx = path(S.f, [[cIn, L5.door], [cIn + 26, L5.bench - 100], [pr + 10, L5.bench - 100], [pr + 52, L5.stations[0]]]);
  const cOnBench = S.f >= cIn + 26 && S.f < pr + 10, cSeated = S.f >= pr + 52;
  const cWalk = S.f >= cIn && !cOnBench && !cSeated;
  // barber 0: takes the bell on "lock", waits with it, sets it down and goes to his chair
  const b0x = path(S.f, [[pr + 14, WAIT[0]], [pr + 54, L5.stations[0] + 140]]);
  const b0walk = S.f >= pr + 14 && S.f < pr + 54;
  const b1x = path(S.f, [[pr + 30, WAIT[1]], [pr + 50, WAIT[0]]]);
  const b2x = path(S.f, [[pr + 36, WAIT[2]], [pr + 56, WAIT[1]]]);
  const b3x = path(S.f, [[pr + 42, WAIT[3]], [pr + 62, WAIT[2]]]);
  const up0 = smooth(S.lin('lock', 16)) * (1 - smooth(S.lin('print', 12, 6)));  // bell in barber 0's hand
  const up1 = smooth(S.lin('print', 14, 54));                                     // ... then in barber 1's
  const hand0: [number, number] = [WAIT[0] - HAND[0], HAND[1]], hand1: [number, number] = [WAIT[0] - HAND[0], HAND[1]];
  const bellAt: [number, number] = up1 > 0 ? [lerp(BELL_BENCH.x, hand1[0], up1), lerp(BELL_BENCH.y, hand1[1] + 92, up1)] : [lerp(BELL_BENCH.x, hand0[0], up0), lerp(BELL_BENCH.y, hand0[1] + 92, up0)];
  const bellLift = Math.sin(Math.PI * (up1 > 0 ? up1 : up0)) * 40;
  const trim = cSeated ? Math.sin((S.f - pr - 52) / 2.4) * 10 : 0;
  const waitO = S.ease('yet', 12) * (1 - S.lin('unw2', 12));
  return (<>
    <IdGuard />
    <H at="last">The worker's loop</H>
    <RustCard code={WORKER_LOOP} x={WL.x} y={WL.y} s={WL.s} w={WLW} title="src/lib.rs" at="last" />
    <Hl x={WL.x + 10} y={WLG.lineTop(1)} w={WLW - 20} h={WL.s * 1.5} at="forever" color={C.violet} out="lock" />
    {SEGS.map((g, i) => <Hl key={i} x={WLG.colX(g.c) - 3} y={WLG.lineTop(2)} w={g.len * WL.s * ADV + 6} h={WL.s * 1.5} at={g.at} color={g.color} out={g.out} />)}
    <Hl x={WL.x + 10} y={WLG.lineTop(4)} w={WLW - 20} h={WL.s * 1.5} at="print" color={C.gold} out="call" />
    <Hl x={WL.x + 10} y={WLG.lineTop(6)} w={WLW - 20} h={WL.s * 1.5} at="call" color={C.green} out="one" />
    {/* what each step does, and when it fails */}
    <Say x={1010} y={240} at="lock" s={30} c={C.teal} o={1 - S.lin('recv', 12)}><span style={{fontFamily: mono}}>lock</span>: take the bell</Say>
    <Say x={1010} y={288} at="unw" s={30} c={C.text} o={1 - S.lin('recv', 12)}>fails only if its holder panicked</Say>
    <Say x={1010} y={336} at="panicked" s={30} c={C.gold} o={1 - S.lin('recv', 12)}>so panic here too</Say>
    <Say x={1010} y={400} at="recv" s={30} c={C.blue} o={1 - S.lin('print', 12)}><span style={{fontFamily: mono}}>recv</span>: wait for a job</Say>
    <Say x={1010} y={448} at="yet" s={30} c={C.text} o={1 - S.lin('print', 12)}>none yet: the thread sleeps</Say>
    <Say x={1010} y={512} at="unw2" s={30} c={C.gold} o={1 - S.lin('print', 12)}>fails only if the sending end is gone</Say>
    {/* the shop: one bench, one bell, four barbers */}
    <Svg>
      <g opacity={S.ease('last', 16, 10)}>
        <RoomClip x={SX5} y={SY5} s={SS5} w={RW5}><Shop x={SX5} y={SY5} s={SS5} w={RW5} chairs={4} layout={{bench: L5.bench, stations: L5.stations}} lamps={[1, 1, 1, 1]}
          sitters={[cSeated ? <Person x={0} y={CHAIR_SIT.feet} sit={1} seat={CHAIR_SIT.seat} /> : null]}
          benchItems={cOnBench ? <><Person x={-100} y={BENCH_SIT.feet} sit={1} seat={BENCH_SIT.seat} /><JobCard x={-100} y={-420} n={undefined} /></> : null}>
          <Bell x={bellAt[0]} y={bellAt[1] - bellLift} tilt={S.on('one') ? Math.sin((S.f - S.at('one')) / 3) * 10 * cl01(1 - (S.f - S.at('one')) / 40) : 0} shine={S.ease('lock', 10) * 0.6} />
          {/* barber 0 */}
          <Person x={b0x} y={-6} view="side" flip={!b0walk} walk={b0walk ? (S.f - pr - 14) / 3 : undefined} c={WORKER[0]}
            hr={b0walk ? undefined : cSeated ? [128 + trim, -300] : up0 > 0.05 ? HAND : [40, -160]} hl={cSeated ? [60, -230] : undefined} />
          {[1, 2, 3].map(k => <Person key={k} x={[b1x, b2x, b3x][k - 1]} y={-6} view="side" flip c={WORKER[k]} hr={k === 1 && up1 > 0.05 ? HAND : [40, -160]} />)}
          {cWalk ? <><Person x={cx} y={0} view="side" walk={(S.f - cIn) / 3} flip={false} /><JobCard x={cx} y={-440} n={undefined} o={cl01((pr + 30 - S.f) / 10)} /></> : null}
          {/* sleeping: a slow pulse round the waiting thread */}
          {waitO > 0 ? <circle cx={WAIT[0]} cy={-220} r={150 + 10 * Math.sin(S.f / 9)} fill="none" stroke={C.blue} strokeWidth={6} strokeDasharray="20 16" opacity={0.6 * waitO} /> : null}
        </Shop></RoomClip>
      </g>
    </Svg>
    <Lab x={SX5 + WAIT[0] * SS5 - 210} y={SY5 - 520 * SS5 - 44} w={420} center s={26} c={C.blue} o={waitO}>asleep, holding the bell</Lab>
    <Say x={1010} y={240} at="one" s={30} c={C.gold}>one at a time at the bench</Say>
  </>);
};
