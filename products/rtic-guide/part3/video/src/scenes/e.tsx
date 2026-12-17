// Chapters 8–9: Local tasks; All in one place.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {SER, Illus, Listing, Console, Facts, M, D, ez, ln, clamp01, lerp, span} from '../rtic';
import {Y, YardView, Ground, Bays, Office, Lanes, Cones, Van, LaneSign, PaintArrow, BayPass, Floodlight, keys, viaLane, outLane, pullIn, bayX, bayCx, laneCx, slotX, Cam} from '../yard';
import {FLAT_FILLS} from './b';
import {V, lineOf} from '../values';

const STEEL = Y.steel, MINT = Y.mint;
type View = {x: number; y: number; w: number; h: number; cam: Cam};
const TW = 62, TL = 108;
const T1 = {x: bayCx(1) - 60, y: 180}, T2 = {x: bayCx(1) + 60, y: 180};

const Parcel: React.FC<{x: number; y: number; o?: number; label?: boolean}> = ({x, y, o = 1, label = true}) => (
  o <= 0 ? null :
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={-20} y={-14} width={40} height={28} rx={3} fill="#c79a5b" stroke="#6b4a1e" strokeWidth={2.5} />
    <line x1={-20} y1={0} x2={20} y2={0} stroke="#6b4a1e" strokeWidth={2} />
    {label ? <text x={0} y={-22} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={12} fill={Y.cone}>NotSendNotSync</text> : null}
  </g>
);
/** the tail-to-tail pair in bay 1: task1 nose left, task2 nose right */
const Pair: React.FC<{d1: number; d2: number; sticker?: boolean; chit2?: boolean; wait2?: number}> = ({d1, d2, sticker, chit2, wait2 = 0}) => (
  <>
    <Van x={T1.x} y={T1.y} r={90} w={TW} l={TL} kind="sw" name="task1" prio={1} doors={d1} light={SER.prio[1]} s={13} />
    <Van x={T2.x} y={T2.y} r={-90} w={TW} l={TL} kind="sw" name="task2" prio={1} doors={d2} light={SER.prio[1]} s={13} sticker={sticker ? 'local' : undefined} chit={chit2 ? 'task2' : null} />
    {wait2 > 0 ? (
      <g opacity={wait2} transform={`translate(${T2.x} ${T2.y + 52})`}>
        <rect x={-40} y={-12} width={80} height={24} rx={7} fill={rgba('#0d1117', 0.9)} stroke={C.gold} strokeWidth={2} />
        <text x={0} y={6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={14} fill={C.gold}>waiting</text>
      </g>
    ) : null}
  </>
);

// ---------------------------------------------------------------- S0801
const V81: View = {x: 1080, y: 118, w: 780, h: 560, cam: {cx: bayCx(1), cy: 228, s: 2.0}};
export const S0801: React.FC = () => {
  const S = useS();
  const f = S.f;
  const code = V.listings.spawn_local;
  const lLocal = lineOf(code, 'local_task = true'), lSp = lineOf(code, 'cx.local_spawner'), lRej = lineOf(code, '//task2::spawn');
  const sp = S.at('spawner');
  const hand = span(f, sp + 14, sp + 40);
  const d1 = clamp01((f - sp) / 10) * (1 - clamp01((f - sp - 50) / 10));
  const arrow = ez(S, 'init', 22);
  return (
    <>
      <Listing x={40} y={118} w={1010} s={17} code={code}
        hl={[{at: 'local', a: lLocal, b: lLocal, c: MINT}, {at: 'spawner', a: lSp, b: lSp, c: MINT}, {at: 'init', a: lRej, b: lRej, c: SER.err}]}
        unders={[{at: 'local', line: lLocal, sub: 'local_task = true', c: MINT}, {at: 'init', d: 12, line: lRej, sub: '//task2::spawn(Default::default()).ok();', c: SER.err, strike: true}]}
        notes={[{at: 'init', d: 16, line: lRej + 1, t: '↑ rejected: task2 is a local task', c: SER.err, col: 32}]} />
      <YardView {...V81}>
        <Ground />
        <Bays fills={FLAT_FILLS} />
        <Pair d1={d1} d2={0} sticker={S.on('local', 6)} />
        <Parcel x={lerp(T1.x + TL / 2 + 4, T2.x - TL / 2 + 14, hand)} y={T1.y - 4 - Math.sin(hand * Math.PI) * 30} o={S.on('spawner', 10) ? 1 : 0} />
        {arrow > 0 ? (
          <g>
            <PaintArrow id="a81" x1={bayX(1) - 40} y1={362} x2={lerp(bayX(1) - 40, T2.x - 20, 0.7)} y2={Y.bayBot + 12} p={arrow} c={STEEL} bend={10} head={false} />
            {arrow >= 1 ? <g transform={`translate(${lerp(bayX(1) - 40, T2.x - 20, 0.7)} ${Y.bayBot + 12})`}><circle r={13} fill="#0d1117" stroke={SER.err} strokeWidth={3} /><path d="M-6,-6 L6,6 M6,-6 L-6,6" stroke={SER.err} strokeWidth={3.5} strokeLinecap="round" /></g> : null}
            <text x={bayX(1) - 34} y={346} fontFamily={FONT} fontWeight={700} fontSize={13} fill={STEEL} opacity={arrow}>from init</text>
          </g>
        ) : null}
      </YardView>
      <Illus x={1090} y={690} />
      <Facts x={1080} y={740} w={780} s={25} items={[
        {at: 'only', t: <><D t="local task">spawned only by a software task at the same priority, through its local spawner; arguments needn't be <M c={MINT}>Send</M></D></>},
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- S0802
const V82: View = {x: 80, y: 130, w: 1000, h: 630, cam: {cx: bayCx(1), cy: 172, s: 2.1}};
const Board2: React.FC<{text: string; flip: number}> = ({text, flip}) => (
  <g transform={`translate(${bayCx(1)} 64)`}>
    <rect x={-4} y={10} width={8} height={40} fill="#5b6270" />
    <rect x={-92} y={-40} width={184} height={52} rx={6} fill="#120d05" stroke="#4a5466" strokeWidth={3} />
    <text x={0} y={-24} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={10} fill={rgba('#ffb000', 0.6)} letterSpacing={2}>NOW LOADING</text>
    <g transform={`translate(0 2) scale(1 ${Math.abs(Math.cos(flip * Math.PI))})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={22} fill="#ffb000" letterSpacing={3} style={{filter: 'drop-shadow(0 0 4px rgba(255,176,0,0.8))'}}>{text}</text>
    </g>
  </g>
);
export const S0802: React.FC = () => {
  const S = useS();
  const f = S.f;
  const out = V.out.spawn_local;
  const t1 = S.at('t1'), hd = S.at('hand'), rt = S.at('ret');
  const d1 = clamp01((f - t1) / 10) * (1 - clamp01((f - rt) / 8));
  const d2 = clamp01((f - rt - 14) / 10);
  const hand = span(f, hd + 4, hd + 30);
  const flip = f < rt + 4 ? 0 : clamp01((f - rt - 4) / 10);
  const text = !S.on('t1') ? '' : flip < 0.5 ? 'task1' : 'task2';
  const pred = S.on('pred') ? 1 + 0.6 * Math.sin(clamp01((f - S.at('pred')) / 30) * Math.PI) : 1;
  return (
    <>
      <YardView {...V82}>
        <Ground />
        <Bays fills={FLAT_FILLS} />
        <Board2 text={text} flip={flip} />
        <Pair d1={d1} d2={d2} sticker chit2={S.on('hand', 20)} wait2={ez(S, 'hand', 10, 24) * (1 - ez(S, 'ret', 8, 10))} />
        <Parcel x={lerp(T1.x + TL / 2 + 4, T2.x - TL / 2 + 14, hand)} y={T1.y - 4 - Math.sin(hand * Math.PI) * 30} o={S.on('hand') ? 1 : 0} />
      </YardView>
      <Illus x={90} y={766} />
      <Console x={80} y={800} w={1000} h={130} s={22} lines={[
        {t: out[0], at: 't1', d: 16, c: MINT, tag: 'predicted'},
        {t: out[1], at: 'ret', d: 30, c: MINT, tag: 'predicted'},
      ]} />
      <div style={{position: 'absolute', left: 1140, top: 160, width: 700, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.gold, lineHeight: 1.3, transform: `scale(${pred})`, transformOrigin: '0 0'}}>
        predicted by the scheduling rules
        <div style={{fontSize: 23, fontWeight: 600, color: C.dim, marginTop: 6}}>(no output is printed for this program)</div>
      </div>
      <Facts x={1140} y={330} w={700} s={27} items={[
        {at: 'hand', t: <><D t="Sync" c={MINT}>safe to share between threads; this type is neither</D></>},
        {at: 'ret', t: <>same priority: task2 waits until task1 returns</>, c: SER.prio[1]},
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- S0901
const V91: View = {x: 50, y: 140, w: 1040, h: 790, cam: {cx: 500, cy: 385, s: 1.0}};
const RULES: {k: string; t: React.ReactNode}[] = [
  {k: 'r1', t: <>A software task is an async function with no <M>binds</M>, started by <M>spawn</M>.</>},
  {k: 'r2', t: <>Each priority level borrows one free interrupt as its dispatcher; priority 0 runs in the main thread, never alongside idle.</>},
  {k: 'r3', t: <>Spawn fails while the task is still pending.</>},
  {k: 'r4', t: <>A task may run forever, as long as every loop awaits.</>},
  {k: 'r5', t: <>An argument that can't be <M c={MINT}>Send</M> stays on one level: priority 0, or a local task.</>},
];
const Glow: React.FC<{x: number; y: number; w: number; h: number; p: number}> = ({x, y, w, h, p}) => (
  p <= 0 ? null : <rect x={x} y={y} width={w} height={h} rx={16} fill={rgba(C.gold, 0.12 * p)} stroke={C.gold} strokeWidth={5} opacity={p} />
);
export const S0901: React.FC = () => {
  const S = useS();
  const f = S.f;
  const lit = (k: string) => S.on(k) ? clamp01((f - S.at(k)) / 8) * (1 - clamp01((f - S.at(k) - 50) / 14)) * 0.9 + 0.1 * (S.on(k) ? 1 : 0) : 0;
  const ex = V.example.dispatchers;
  const OV = {cx: 410, cy: 470};
  return (
    <>
      <YardView {...V91}>
        <Ground />
        <Bays fills={FLAT_FILLS} />
        <Office />
        <Lanes names={V.lanes} />
        {ex.map((n, k) => <LaneSign key={n} i={V.lanes.indexOf(n)} sign={{text: `bay ${k + 1}`, p: 1}} />)}
        {ex.map((n, k) => <PaintArrow key={n} id={`a91${k}`} x1={laneCx(V.lanes.indexOf(n))} y1={Y.laneTop - 10} x2={bayCx(k + 1)} y2={Y.bayBot + 14} bend={-30} p={1} c={rgba(Y.paint, 0.6)} />)}
        {/* bay 0: the hatched boxes; bay 1: a parked van with its chit; bay 2: the tail-to-tail pair; bay 3: the post with its empty slot */}
        <rect x={bayX(0) + 14} y={Y.bayTop + 10} width={Y.bayW - 28} height={60} fill="none" stroke={Y.cone} strokeWidth={3} strokeDasharray="8 5" />
        <Van x={bayCx(1)} y={Y.dockY + 10} kind="sw" name="foo" prio={1} chit="spawn()" />
        <Van x={bayCx(2) - 56} y={170} r={90} w={58} l={100} kind="sw" name="task1" prio={2} s={12} />
        <Van x={bayCx(2) + 56} y={170} r={-90} w={58} l={100} kind="sw" name="task2" prio={2} s={12} />
        <BayPass x={bayCx(3)} y={150} name="foo" out={1} />
        {/* the oval with its lay-by, on the apron */}
        <g opacity={0.9}>
          <rect x={OV.cx - 110} y={OV.cy - 45} width={220} height={90} rx={45} fill="none" stroke="#3a4352" strokeWidth={20} />
          <path d={`M${OV.cx - 30},${OV.cy + 52} q30,30 60,0`} fill="none" stroke="#3a4352" strokeWidth={16} strokeLinecap="round" />
          <circle cx={OV.cx + 60} cy={OV.cy - 45} r={9} fill={MINT} />
          <text x={OV.cx} y={OV.cy + 100} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={18} fill={MINT}>.await</text>
        </g>
        <Glow x={bayX(1) + 30} y={Y.dockY + 30} w={170} h={80} p={lit('r1')} />
        <Glow x={laneCx(3) - 80} y={Y.laneTop - 60} w={400} h={80} p={lit('r2')} />
        <Glow x={bayX(0) + 4} y={Y.bayTop + 4} w={Y.bayW - 8} h={Y.bayBot - Y.bayTop - 8} p={lit('r2') * 0.6} />
        <Glow x={bayCx(3) - 56} y={60} w={112} h={100} p={lit('r3')} />
        <Glow x={OV.cx - 140} y={OV.cy - 70} w={280} h={190} p={lit('r4')} />
        <Glow x={bayX(2) + 6} y={110} w={Y.bayW - 12} h={120} p={lit('r5')} />
        <Glow x={bayX(0) + 8} y={Y.bayTop + 4} w={Y.bayW - 16} h={74} p={lit('r5')} />
      </YardView>
      <Illus x={60} y={940} />
      {/* the yard office's cork noticeboard */}
      <div style={{position: 'absolute', left: 1130, top: 140, width: 740, height: 790, borderRadius: 14, background: '#8a6a45', border: '10px solid #5a3f22', boxSizing: 'border-box', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 10, textAlign: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 3, color: '#f4e6cf'}}>YARD OFFICE · NOTICES</div>
        {RULES.map((r, i) => {
          const p = S.on(r.k) ? S.sp(r.k, 0, {damping: 14, stiffness: 140}) : 0;
          return p > 0 ? (
            <div key={r.k} style={{position: 'absolute', left: 28 + (i % 2) * 10, top: 50 + i * 144, width: 660, minHeight: 116, boxSizing: 'border-box', padding: '16px 20px 14px 56px', background: '#f4f1e8', borderRadius: 4, boxShadow: '0 8px 16px rgba(0,0,0,0.35)', transform: `rotate(${(i % 2 ? 0.8 : -0.8) * p}deg) translateY(${(1 - p) * -30}px)`, opacity: Math.min(1, p * 1.6), fontFamily: FONT, fontSize: 26, fontWeight: 600, color: '#1d2a24', lineHeight: 1.25}}>
              <div style={{position: 'absolute', left: 16, top: 14, width: 24, height: 24, borderRadius: 12, background: '#c6282b', boxShadow: '0 2px 3px rgba(0,0,0,0.5)'}} />
              {r.t}
            </div>
          ) : null;
        })}
      </div>
    </>
  );
};

// ---------------------------------------------------------------- S0902
const V92: View = {x: 160, y: 120, w: 1600, h: 800, cam: {cx: 500, cy: 430, s: 0.86}};
export const S0902: React.FC = () => {
  const S = useS();
  const f = S.f;
  const hi = S.at('higher');
  const off = (i: number) => clamp01((f - hi - (3 - i) * 9) / 8);
  const lx = laneCx(0);
  const rv = S.at('reactions');
  const hk = f < rv + 40 ? viaLane(rv, lx, slotX(3, 1, 2), Y.dockY, 30) : outLane(rv + 40, lx, slotX(3, 1, 2), Y.dockY, 30);
  const hp = keys(f, hk);
  const hd = clamp01((f - rv - 30) / 5) * (1 - clamp01((f - rv - 36) / 4));
  const title = S.sp('higher', 40);
  const lines = [['reactions', 'Reactions on wired interrupts.'], ['sequences', 'Sequences on borrowed ones.'], ['higher', 'The higher number goes first.']];
  return (
    <>
      <YardView {...V92}>
        <Ground dusk={1} />
        <Bays fills={FLAT_FILLS} />
        <Office />
        <Lanes names={V.lanes} />
        {[0, 1, 2, 3].map(i => <Floodlight key={i} i={i} on={1 - off(i)} />)}
        {[0, 1, 2].map(i => <Van key={i} x={slotX(i, 0, i === 3 ? 2 : 1)} y={Y.dockY} kind={i === 0 ? 'idle' : 'sw'} name={i === 0 ? 'idle' : 'task'} prio={i} doors={1 - off(i)} light={SER.prio[i]} chit={i === 1 && S.on('sequences', 8) ? 'spawn()' : null} />)}
        <Van x={slotX(3, 0, 2)} y={Y.dockY} kind="sw" name="task" prio={3} doors={1 - off(3)} light={SER.prio[3]} />
        {f >= rv && f < rv + 72 ? <Van x={hp.x} y={hp.y} r={hp.r} kind="hw" name="uart0" prio={3} doors={hd} light={Y.orange} /> : null}
      </YardView>
      <div style={{position: 'absolute', inset: 0, background: '#000', opacity: 0.55 * off(0)}} />
      {lines.map(([k, t], i) => S.on(k) ? (
        <div key={k} style={{position: 'absolute', left: 0, right: 0, top: 836 + i * 56, textAlign: 'center', fontFamily: FONT, fontSize: 42, fontWeight: 800, color: i === 2 ? C.gold : C.text, opacity: ez(S, k, 10), textShadow: '0 2px 10px #000'}}>{t}</div>
      ) : null)}
      {S.on('higher', 40) ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', opacity: Math.min(1, title * 1.5), transform: `scale(${lerp(0.92, 1, title)})`}}>
          <div style={{fontFamily: FONT, fontSize: 120, fontWeight: 900, color: C.text, letterSpacing: -2, textShadow: '0 6px 30px #000'}}>Spawn and Await</div>
        </div>
      ) : null}
    </>
  );
};
