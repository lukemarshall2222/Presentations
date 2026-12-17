// Chapters 5–7: Arguments ride along; Tasks that never end; Priority zero.
import React from 'react';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {brightness} from '@remotion/effects/brightness';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {SER, Fx, Illus, Listing, Console, Facts, M, D, ez, ln, win, clamp01, lerp, span, paintRust, colX} from '../rtic';
import {Y, YardView, Ground, Bays, Office, Lanes, Cones, Van, BayPass, Chit, Floodlight, keys, pullIn, bayX, bayCx, slotX, toScreen, Cam} from '../yard';
import {FLAT_FILLS} from './b';
import {Hand} from './c';
import {V, lineOf, returningShape} from '../values';

const STEEL = Y.steel, MINT = Y.mint;
type View = {x: number; y: number; w: number; h: number; cam: Cam};

// ---------------------------------------------------------------- S0501
const V51: View = {x: 1000, y: 150, w: 860, h: 780, cam: {cx: 500, cy: 385, s: 0.86}};
const FRANK = {x: 540, y: 500};
const COUNTER = {x: Y.office.x + Y.office.w + 52, y: Y.office.y + 64};
const POSTA = {x: bayX(1) - 2, y: 250};
const FrankHead: React.FC<{x: number; y: number; thump: number}> = ({x, y, thump}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-70} y={-120} width={140} height={60} rx={10} fill="#4a5466" stroke="#0d1117" strokeWidth={3} />
    <rect x={-14} y={-60} width={28} height={30 + thump * 34} fill="#6b7588" />
    <rect x={-56} y={-34 + thump * 34} width={112} height={22} rx={6} fill="#8b2a2a" stroke="#0d1117" strokeWidth={2} />
    <text x={0} y={-82} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={18} fill={rgba(Y.ink, 0.8)}>FRANKING</text>
  </g>
);
/** a chit's journey: from init's desk, under the franking head (thump), then on toward `to` */
const chitPath = (f: number, f0: number, to: {x: number; y: number}) => {
  const from = {x: Y.office.x + 120, y: Y.office.y + 40};
  const a = span(f, f0, f0 + 12), b = span(f, f0 + 22, f0 + 40);
  const x = f < f0 + 22 ? lerp(from.x, FRANK.x, a) : lerp(FRANK.x, to.x, b);
  const y = f < f0 + 22 ? lerp(from.y, FRANK.y, a) : lerp(FRANK.y, to.y, b);
  const thump = f > f0 + 12 && f < f0 + 22 ? Math.sin(((f - f0 - 12) / 10) * Math.PI) : 0;
  return {x, y, thump, frankP: clamp01((f - f0 - 15) / 3)};
};
export const S0501: React.FC = () => {
  const S = useS();
  const f = S.f;
  const code = V.listings.spawn_arguments;
  const [a1, a2] = V.args;
  const lSig = lineOf(code, 'async fn foo'), l1 = lineOf(code, `foo::spawn(${a1[0]}, ${a1[1]})`), l2 = lineOf(code, `foo::spawn(${a2[0]}, ${a2[1]})`);
  const one = S.at('one'), four = S.at('four'), pr = S.at('print');
  const c1 = chitPath(f, one, COUNTER);
  // the second chit heads for the bay pass slot, finds it empty, and slides back out crossed
  const toSlot = {x: POSTA.x - 70, y: POSTA.y - 50};
  let c2 = chitPath(f, four, toSlot);
  const back = span(f, four + 54, four + 76);
  if (f > four + 54) c2 = {...c2, x: lerp(toSlot.x, 420, back), y: lerp(toSlot.y, 400, back)};
  const cross = clamp01((f - four - 44) / 8);
  const passOut = clamp01((f - one - 36) / 10);
  const vk = keys(f, pullIn(pr + 14, slotX(0), Y.dockY, -1, 44));
  const picked = f > pr + 30;
  // the two franked numbers lift off the chit into the console line
  const flyT = span(f, pr + 60, pr + 84);
  const [sx, sy] = toScreen(V51, vk.x, vk.y + 50);
  const line = V.out.spawn_arguments[0];
  const tx = (k: number) => 50 + 2 + 21 * 0.8 + 6 + 12 + 4 + k * 21 * 0.6, ty = 758 + 21 * 0.45 + 21 * 1.42 * 1.5;
  const digitCols = [line.indexOf(String(a1[0])), line.lastIndexOf(String(a1[1]))];
  return (
    <>
      <Listing x={50} y={118} w={930} s={18} code={code}
        hl={[{at: 'sig', a: lSig, b: lSig, c: MINT}, {at: 'one', a: l1, b: l1, c: C.gold}, {at: 'four', a: l2, b: l2, c: SER.err}]}
        unders={[{at: 'four', d: 44, line: l2, sub: '.is_err()', c: SER.err}]} />
      <Console x={50} y={758} w={920} h={130} s={21} cmd={V.cmd.spawn_arguments} lines={[{t: line, at: 'print', d: 82, c: MINT}]} />
      {flyT > 0 && flyT < 1 ? digitCols.map((c, k) => (
        <div key={k} style={{position: 'absolute', left: lerp(sx + (k ? 20 : -20), tx(c), flyT), top: lerp(sy, ty, flyT) - 16, fontFamily: MONO, fontWeight: 800, fontSize: lerp(26, 21, flyT), color: lerp(0, 1, flyT) > 0.8 ? SER.out : '#e05555'}}>{k ? a1[1] : a1[0]}</div>
      )) : null}
      <YardView {...V51}>
        <Ground />
        <Bays fills={FLAT_FILLS} />
        <Office initO={1 - ln(S, 'print', 10)} />
        <Lanes names={V.lanes} />
        <Cones names={V.lanes} p={1} lift={ez(S, 'print', 14)} />
        <FrankHead x={FRANK.x} y={FRANK.y} thump={Math.max(c1.thump, f > four ? c2.thump : 0)} />
        <BayPass x={POSTA.x} y={POSTA.y} name="foo" out={passOut} s={1.3} />
        {S.on('print', 14) ? <Van x={vk.x} y={vk.y} r={vk.r} kind="sw" name="foo" prio={0} chit={picked ? `x ${a1[0]} · y ${a1[1]}` : null} doors={ez(S, 'print', 8, 58)} light={SER.prio[0]} /> : null}
        {S.on('one') && !picked ? <Chit x={c1.x} y={c1.y} text="foo" frank={`x ${a1[0]} · y ${a1[1]}`} frankP={c1.frankP} w={120} r={-4} /> : null}
        {S.on('four') ? <Chit x={c2.x} y={c2.y} text="foo" frank={`x ${a2[0]} · y ${a2[1]}`} frankP={c2.frankP} cross={cross} w={120} r={5} o={1 - clamp01((f - four - 90) / 20) * 0.35} /> : null}
      </YardView>
    </>
  );
};

// ---------------------------------------------------------------- S0601
const SigCard: React.FC<{x: number; y: number; w: number; code: string; lit?: number}> = ({x, y, w, code, lit = 0}) => {
  const i = code.indexOf(' -> !');
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', borderRadius: 12, background: SER.panel, border: `1.5px solid ${SER.border}`, padding: '16px 24px', fontFamily: MONO, fontSize: 30, whiteSpace: 'pre', color: SER.text}}>
      {i < 0 ? paintRust(code) : <>{paintRust(code.slice(0, i))}<span style={{background: rgba(C.gold, 0.25 * lit), outline: lit ? `2px solid ${rgba(C.gold, lit)}` : undefined, borderRadius: 6}}>{paintRust(code.slice(i))}</span></>}
    </div>
  );
};
export const S0601: React.FC = () => {
  const S = useS();
  const f = S.f;
  const sig = V.listings.divergent;
  const AX = {y: 470};
  const L0 = 100, L1 = 880, R0 = 1000;
  const shortBars = [[0.04, 0.26], [0.37, 0.6], [0.7, 0.93]];
  const sh = S.at('short');
  const nv = S.at('never');
  const grow = span(f, nv + 10, nv + 40);
  const scroll = span(f, nv + 40, nv + 90) * 160;
  const st = ez(S, 'static', 30);
  const lab = ez(S, 'labels', 14);
  return (
    <>
      <SigCard x={L0} y={190} w={L1 - L0} code={returningShape(sig)} />
      <SigCard x={R0} y={190} w={820} code={sig} lit={ez(S, 'never', 10)} />
      <div style={{position: 'absolute', left: L0, top: 160, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim}}>returns</div>
      <div style={{position: 'absolute', left: R0, top: 160, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim}}>never returns</div>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {/* axes */}
        {[[L0, L1], [R0, 1920]].map(([a, b], k) => (
          <g key={k}>
            <line x1={a} y1={AX.y} x2={b} y2={AX.y} stroke={C.dim} strokeWidth={3} />
            {Array.from({length: 14}, (_, j) => a + 20 + j * 80 - (k ? scroll % 80 : 0)).filter(x => x > a && x < b).map(x => <line key={x} x1={x} y1={AX.y - 7} x2={x} y2={AX.y + 7} stroke={C.dim} strokeWidth={2} />)}
            <text x={a} y={AX.y + 44} fontFamily={FONT} fontWeight={600} fontSize={22} fill={C.dim}>program runs →</text>
          </g>
        ))}
        {shortBars.map(([a, b], k) => {
          const p = span(f, sh + k * 22, sh + k * 22 + 18);
          if (p <= 0) return null;
          const xa = L0 + a * (L1 - L0), xb = L0 + (a + (b - a) * p) * (L1 - L0);
          return (
            <g key={k}>
              <rect x={xa} y={AX.y - 46} width={xb - xa} height={30} rx={8} fill={rgba(MINT, 0.85)} />
              <polygon points={`${xa},${AX.y - 8} ${xa - 9},${AX.y + 8} ${xa + 9},${AX.y + 8}`} fill={MINT} />
              {p >= 1 ? <rect x={xb - 3} y={AX.y - 56} width={6} height={50} fill={C.text} /> : null}
            </g>
          );
        })}
        {S.on('never') ? (() => {
          const xa = Math.max(R0 + 6, R0 + 40 - scroll * 0.25);
          const xb = lerp(xa, 1960, grow);
          return (
            <g>
              <rect x={xa} y={AX.y - 46} width={Math.max(0, xb - xa)} height={30} rx={8} fill={rgba(MINT, 0.85)} />
              <polygon points={`${xa},${AX.y - 8} ${xa - 9},${AX.y + 8} ${xa + 9},${AX.y + 8}`} fill={MINT} />
              {st > 0 ? (
                <g opacity={Math.min(1, st * 2)}>
                  <line x1={xa + 60} y1={AX.y - 16} x2={xa + 60} y2={AX.y + 74} stroke={MINT} strokeWidth={2} strokeDasharray="4 4" />
                  <rect x={xa + 40} y={AX.y + 74} width={lerp(60, 1960 - xa - 40, st)} height={40} rx={8} fill={rgba(MINT, 0.18)} stroke={MINT} strokeWidth={2.5} />
                  <text x={xa + 56} y={AX.y + 101} fontFamily={FONT} fontWeight={700} fontSize={21} fill={C.text}>local resource</text>
                  <text x={xa + 240} y={AX.y + 101} fontFamily={MONO} fontWeight={700} fontSize={22} fill={SER.kw} opacity={clamp01(st * 3 - 2)}>'static</text>
                </g>
              ) : null}
            </g>
          );
        })() : null}
        {lab > 0 ? (
          <g opacity={lab}>
            {shortBars.map(([a, b], k) => <text key={k} x={L0 + ((a + b) / 2) * (L1 - L0)} y={AX.y - 62} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={MINT}>short job</text>)}
            <text x={R0 + 300} y={AX.y - 62} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.gold}>permanent</text>
          </g>
        ) : null}
      </svg>
      <Illus x={100} y={640} />
      <Facts x={100} y={700} w={1720} s={28} gap={12} items={[
        {at: 'div', t: <D t="divergent" c={C.gold}>never returns</D>, c: C.gold},
        {at: 'static', t: <>context and local resources are <M c={SER.kw}>'static</M>: they live for the whole program</>},
        {at: 'labels', t: <>says "this one is permanent"</>},
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- S0602
const V62: View = {x: 60, y: 140, w: 1180, h: 780, cam: {cx: bayCx(2), cy: 180, s: 2.25}};
const VW = 66, VL = 150;
export const S0602: React.FC = () => {
  const S = useS();
  const f = S.f;
  const xs = [0, 1, 2].map(k => slotX(2, k, 3, VW));
  const lp = S.at('loops'), aw = S.at('await');
  const amt = 6 * ez(S, 'loops', 24, 10) * (1 - ez(S, 'await', 16));
  // after {await}: the stick passes roof to roof, one turn each
  const T = 46;
  const pass = f < aw + 24 ? -1 : Math.floor((f - aw - 24) / T);
  const holder = pass < 0 ? 0 : (pass + 1) % 3;
  const prev = pass < 0 ? 0 : pass % 3;
  const within = pass < 0 ? 1 : clamp01(((f - aw - 24) % T) / 14);
  const stickX = lerp(xs[pass < 0 ? 0 : prev], xs[holder], pass < 0 ? 1 : within);
  const doors = (k: number) => k === holder ? clamp01(within * 1.4 - 0.4) : 0;
  const Vans = ({only}: {only: number[]}) => (
    <>{only.map(k => <Van key={k} x={xs[k]} y={Y.dockY} w={VW} l={VL} kind="sw" name={`t${k + 1}`} prio={2} doors={pass < 0 ? (k === 0 ? 1 : 0) : doors(k)} light={SER.prio[2]}
      loopA={k === 0 && S.on('loops') ? (f - lp) * 7 : undefined} awaitBadge={k === 0 ? ez(S, 'await', 12) : 0} />)}</>
  );
  const [ax, ay] = toScreen(V62, xs[1] - VW / 2 - 20, Y.dockY - VL / 2 - 70);
  const [bx, by] = toScreen(V62, xs[2] + VW / 2 + 20, Y.dockY + VL / 2 + 30);
  return (
    <>
      <YardView {...V62}>
        <Ground />
        <Bays fills={FLAT_FILLS} />
        <Vans only={[0]} />
        {amt <= 0.01 ? <Vans only={[1, 2]} /> : null}
      </YardView>
      {amt > 0.01 ? (
        <Fx x={ax} y={ay} w={bx - ax} h={by - ay} effects={[turbulentDisplace({displacement: 'turbulent', amount: amt, size: 40, evolution: (f - lp) * 9, pinning: 'all', seed: 7})]}>
          <YardView x={0} y={0} w={bx - ax} h={by - ay} cam={{...V62.cam, cx: V62.cam.cx + (ax + (bx - ax) / 2 - (V62.x + V62.w / 2)) / V62.cam.s, cy: V62.cam.cy + (ay + (by - ay) / 2 - (V62.y + V62.h / 2)) / V62.cam.s}}>
            <Vans only={[1, 2]} />
          </YardView>
        </Fx>
      ) : null}
      <YardView {...V62}>
        {/* the talking stick, on the holder's roof */}
        <g transform={`translate(${stickX} ${Y.dockY - VL / 2 + 112 - (pass >= 0 && within < 1 ? Math.sin(within * Math.PI) * 40 : 0)}) rotate(-28)`}>
          <rect x={-36} y={-6} width={72} height={12} rx={6} fill="#a0703c" stroke="#5a3a18" strokeWidth={2} />
          <rect x={-36} y={-6} width={13} height={12} rx={4} fill="#c9935a" />
        </g>
      </YardView>
      <Illus x={76} y={926} />
      <Facts x={1290} y={200} w={570} s={28} gap={16} items={[
        {at: 'turns', t: 'same priority: no interrupting, only taking turns', c: SER.prio[2]},
        {at: 'gives', t: <>a turn ends only at an <M>await</M></>},
        {at: 'loops', t: <>no <M>await</M> in the loop: everyone else at that level starves</>, c: SER.err},
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- S0701
const V71: View = {x: 100, y: 130, w: 1720, h: 520, cam: {cx: 500, cy: 165, s: 1.5}};
const BENCH = {x: bayX(0) + 14, y: 20, w: Y.bayW - 28, h: 26};
const Tool: React.FC<{x: number; y: number; label: string; kind: 'wrench' | 'clamp'}> = ({x, y, label, kind}) => (
  <g transform={`translate(${x} ${y})`}>
    {kind === 'wrench'
      ? <g><rect x={-22} y={-5} width={40} height={10} rx={5} fill="#c9d1d9" /><circle cx={22} cy={0} r={9} fill="#c9d1d9" /><circle cx={22} cy={0} r={4} fill="#1a2029" /></g>
      : <g><rect x={-18} y={-9} width={36} height={18} rx={3} fill="#c9d1d9" /><rect x={-4} y={-14} width={8} height={28} fill="#8b949e" /></g>}
    {[-14, 14].map(dx => <g key={dx}><circle cx={dx} cy={12} r={4} fill="#5b6270" stroke="#0d1117" strokeWidth={1.5} /><line x1={dx - 3} y1={12} x2={dx + 3} y2={12} stroke="#0d1117" strokeWidth={1.5} /></g>)}
    <text x={0} y={-14} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={16} fill={C.gold}>{label}</text>
  </g>
);
export const S0701: React.FC = () => {
  const S = useS();
  const f = S.f;
  const dark = ez(S, 'only', 24);
  const fl = S.at('flick');
  const flick = clamp01((f - fl) / 4) * (1 - clamp01((f - fl - 28) / 6));
  // bay 0's background work: parcels shuttle between bench and vans, frozen while bay 2 is lit
  const workT = f - Math.min(28, Math.max(0, f - fl)) * (f > fl ? 1 : 0);
  const bob = (k: number) => (Math.sin((workT + k * 20) / 12) + 1) / 2;
  const tools = ez(S, 'send', 12);
  const tryP = span(f, S.at('send', 20), S.at('send', 50));
  const [b1x, b1y] = toScreen(V71, bayX(1), 0);
  const [b4x, b4y] = toScreen(V71, bayX(4), Y.bayBot + 4);
  const Bay0Work = () => (
    <>
      <rect x={BENCH.x} y={BENCH.y} width={BENCH.w} height={BENCH.h} rx={4} fill="#7a5a36" stroke="#3a2a18" strokeWidth={2} />
      {[0, 1].map(k => <Van key={k} x={slotX(0, k, 2, 80)} y={Y.dockY + 40} w={80} kind="sw" name="bg" prio={0} doors={1} light={SER.prio[0]} />)}
      {[0, 1].map(k => <rect key={'p' + k} x={slotX(0, k, 2, 80) - 10} y={lerp(BENCH.y + 30, Y.dockY - 30, bob(k))} width={20} height={16} rx={3} fill="#c79a5b" stroke="#6b4a1e" strokeWidth={2} />)}
    </>
  );
  return (
    <>
      <YardView {...V71}>
        <Ground dusk={1} />
        <Bays fills={[FLAT_FILLS[0], null, null, null]} only={[0]} />
        <Floodlight i={0} on={1} />
        <Bay0Work />
        {tools > 0 ? <g opacity={tools}><Tool x={BENCH.x + 50} y={BENCH.y + 8} label="x" kind="wrench" /><Tool x={BENCH.x + BENCH.w - 50} y={BENCH.y + 8} label="y" kind="clamp" /></g> : null}
      </YardView>
      {/* bays 1–3 on their own layer, which darkens */}
      <Fx x={b1x} y={V71.y} w={b4x - b1x} h={b4y - V71.y} effects={[brightness({amount: -0.6 * dark})]}>
        <YardView x={0} y={0} w={b4x - b1x} h={b4y - V71.y} cam={{...V71.cam, cx: V71.cam.cx + (b1x + (b4x - b1x) / 2 - (V71.x + V71.w / 2)) / V71.cam.s, cy: V71.cam.cy + (V71.y + (b4y - V71.y) / 2 - (V71.y + V71.h / 2)) / V71.cam.s}}>
          <Ground dusk={1} />
          <Bays fills={[null, FLAT_FILLS[1], FLAT_FILLS[2], FLAT_FILLS[3]]} only={[1, 2, 3]} />
          {[1, 2, 3].map(i => <Floodlight key={i} i={i} on={1} />)}
        </YardView>
      </Fx>
      {/* once: bay 2 lit as a van there opens its doors (an interruption) */}
      {flick > 0 ? (
        <YardView {...V71} style={{opacity: flick}}>
          <Floodlight i={2} on={1} />
          <Van x={slotX(2)} y={Y.dockY} kind="sw" name="urgent" prio={2} doors={flick} light={SER.prio[2]} />
        </YardView>
      ) : null}
      {flick > 0.5 ? <div style={{position: 'absolute', left: toScreen(V71, slotX(0), 0)[0] - 60, top: V71.y + 30, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.gold, background: rgba('#0d1117', 0.8), padding: '0 10px', borderRadius: 6}}>bay 0 paused</div> : null}
      {tryP > 0 ? (
        <YardView {...V71}>
          <PaintArrowDotted x1={BENCH.x + BENCH.w - 50} y1={BENCH.y + 50} x2={lerp(BENCH.x + BENCH.w - 40, bayX(1) - 8, tryP)} y2={BENCH.y + 90} />
          {tryP >= 1 ? <g transform={`translate(${bayX(1)} ${BENCH.y + 90})`}><line x1={-10} y1={-16} x2={-10} y2={16} stroke={SER.err} strokeWidth={5} strokeLinecap="round" /></g> : null}
        </YardView>
      ) : null}
      {tryP >= 1 ? <div style={{position: 'absolute', left: toScreen(V71, bayX(1), 0)[0] + 14, top: toScreen(V71, 0, BENCH.y + 70)[1], fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.gold, opacity: ez(S, 'send', 10, 52)}}>never needs to leave</div> : null}
      <Illus x={110} y={660} />
      <Facts x={100} y={700} w={1720} s={28} gap={12} items={[
        {at: 'bg', t: <><D t="priority 0" c={C.dim}>background work, no deadline</D></>, c: SER.prio[0]},
        {at: 'main', t: <>runs like the program's main thread</>, c: SER.prio[0]},
        {at: 'send', t: <><D t="Send" c={MINT}>safe to move to another thread of execution: not needed at priority 0</D></>},
      ]} />
    </>
  );
};
const PaintArrowDotted: React.FC<{x1: number; y1: number; x2: number; y2: number}> = ({x1, y1, x2, y2}) => (
  <g>
    <path d={`M${x1},${y1} Q${(x1 + x2) / 2},${y2 + 30} ${x2},${y2}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="3 9" strokeLinecap="round" />
    <circle cx={x2} cy={y2} r={6} fill={C.gold} />
  </g>
);

// ---------------------------------------------------------------- S0702
const V72: View = {x: 1000, y: 118, w: 860, h: 822, cam: {cx: 345, cy: 385, s: 1.07}};
const BOX = {y: {x: 46, w: 92}, x: {x: 142, w: 124}, top: 22, h: 74};
const Hatched: React.FC<{x: number; w: number; label: string; id: string; p: number}> = ({x, w, label, id, p}) => (
  p <= 0 ? null :
  <g opacity={p}>
    <defs><pattern id={id} width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1={0} y1={0} x2={0} y2={12} stroke={Y.cone} strokeWidth={3} /></pattern></defs>
    <rect x={x} y={BOX.top} width={w} height={BOX.h * p} fill={`url(#${id})`} opacity={0.55} />
    <rect x={x} y={BOX.top} width={w} height={BOX.h} fill="none" stroke={Y.cone} strokeWidth={3} />
    <g transform={`translate(${x + w / 2} ${BOX.top + 44})`}>
      <rect x={-34} y={-14} width={68} height={28} rx={3} fill="#8a6a3c" stroke="#3a2a18" strokeWidth={2} />
      <text x={0} y={5} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={12} fill="#f4f1e8">NotSend</text>
    </g>
    <text x={x + w / 2} y={BOX.top + 15} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={16} fill={Y.cone}>{label}</text>
  </g>
);
export const S0702: React.FC = () => {
  const S = useS();
  const f = S.f;
  const code = V.listings.zero_prio;
  const out = V.out.zero_prio;
  const lApp = lineOf(code, '#[rtic::app'), lSh = lineOf(code, '#[shared]'), lLo = lineOf(code, 'struct Local'), lIn = lineOf(code, 'async_task::spawn()'),
    lT1 = lineOf(code, 'async fn async_task(') - 1, lT2 = lineOf(code, 'async fn async_task2(') - 1;
  const n = code.split('\n').length, VIS = 23;
  const stops: [string, number][] = [['xy', lSh - 3], ['spawns', lIn - 6], ['first', lT1 - 10], ['second', n - VIS], ['nodisp', 0]];
  let scroll = 0;
  for (const [k, target] of stops) if (S.on(k)) { const p = ez(S, k, 22); scroll = lerp(scroll, Math.min(n - VIS, Math.max(0, target)), p); }
  const sp = S.at('spawns');
  const v1 = keys(f, pullIn(sp + 16, 100, 179, -1, 40));
  const v2 = keys(f, pullIn(sp + 30, 226, 179, -1, 40));
  return (
    <>
      <Listing x={50} y={118} w={920} h={VIS * 19 * 1.42 + 14} s={19} code={code} scroll={scroll}
        hl={[{at: 'xy', a: lSh, b: lLo + 2, c: Y.cone}, {at: 'spawns', a: lIn - 1, b: lIn + 1, c: STEEL}, {at: 'first', a: lT1, b: lT1 + 3, c: MINT}, {at: 'second', a: lT2, b: lT2 + 4, c: MINT}, {at: 'nodisp', a: lApp, b: lApp, c: C.gold}]} />
      <Console x={50} y={790} w={920} h={150} s={20} cmd={V.cmd.zero_prio} lines={[
        {t: out[0], at: 'spawns', d: 4, c: STEEL},
        {t: out[1], at: 'first', d: 10, c: MINT},
        {t: out[2], at: 'second', d: 10, c: MINT},
      ]} />
      <YardView {...V72}>
        <Ground />
        <Bays fills={FLAT_FILLS} />
        <Office initO={1 - ln(S, 'spawns', 10, 10)} />
        <Lanes names={V.lanes} flash={S.on('nodisp') ? Object.fromEntries(V.lanes.map(l => [l, 0])) : {}} />
        <Cones names={V.lanes} p={1} lift={ez(S, 'spawns', 14, 4)} />
        <Hatched x={BOX.x.x} w={BOX.x.w} label="x (shared)" id="hx" p={ez(S, 'xy', 16)} />
        <Hatched x={BOX.y.x} w={BOX.y.w} label="y (local)" id="hy" p={ez(S, 'xy', 16, 10)} />
        {S.on('spawns', 16) ? <Van x={v1.x} y={v1.y} r={v1.r} w={80} kind="sw" name="async_task" prio={0} doors={ez(S, 'first', 8)} light={SER.prio[0]} s={11} /> : null}
        {S.on('spawns', 30) ? <Van x={v2.x} y={v2.y} r={v2.r} w={80} kind="sw" name="async_task2" prio={0} doors={ez(S, 'second', 8)} light={SER.prio[0]} s={10} /> : null}
        {S.on('nodisp') ? (
          <g opacity={ez(S, 'nodisp', 12, 8)}>
            {V.lanes.map((l, i) => <circle key={l} cx={330 + i * 110} cy={Y.laneTop - 22} r={9} fill="none" stroke={C.gold} strokeWidth={3} />)}
            <text x={605} y={Y.laneTop - 44} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.gold}>no sign on any lane</text>
          </g>
        ) : null}
      </YardView>
    </>
  );
};

// ---------------------------------------------------------------- S0703
const V73: View = {x: 70, y: 140, w: 1120, h: 770, cam: {cx: bayCx(0) + 130, cy: 235, s: 1.85}};
const Tractor: React.FC<{x: number; y: number; spin: number; shake: number}> = ({x, y, spin, shake}) => (
  <g transform={`translate(${x + shake} ${y}) rotate(90)`}>
    <rect x={-46} y={-70} width={22} height={44} rx={6} fill="#1b1f26" />
    <rect x={24} y={-70} width={22} height={44} rx={6} fill="#1b1f26" />
    <rect x={-40} y={30} width={16} height={28} rx={5} fill="#1b1f26" />
    <rect x={24} y={30} width={16} height={28} rx={5} fill="#1b1f26" />
    <rect x={-26} y={-76} width={52} height={150} rx={12} fill={Y.grey} stroke="#0d1117" strokeWidth={3} />
    <rect x={-22} y={-20} width={44} height={6} rx={3} fill="#5b6270" /><rect x={-20} y={-72} width={40} height={14} rx={4} fill="#5b6270" />
    <text x={0} y={30} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={18} fill="#0d1117" transform="rotate(-90 0 30)">idle</text>
    <g transform={`translate(0 -45) rotate(${spin})`}><circle r={13} fill="#0d1117" opacity={0.8} /><path d="M8,-6 A10,10 0 1,0 9,4" fill="none" stroke={C.text} strokeWidth={3} /><polygon points="4,-11 12,-5 4,-1" fill={C.text} /></g>
  </g>
);
export const S0703: React.FC = () => {
  const S = useS();
  const f = S.f;
  const sf = S.at('safe');
  const swap = ez(S, 'safe', 16);
  const vA = keys(f, pullIn(S.at('never'), bayCx(0) - 52, 300, -1, 40));
  const vB = keys(f, pullIn(S.at('never', 14), bayCx(0) + 52, 300, -1, 40));
  const reach = clamp01((f - sf - 18) / 16) * (1 - clamp01((f - sf - 80) / 14));
  const dots = span(f, sf + 34, sf + 74);
  const CARD = {x: 300, y: 300, w: 640, h: 300};
  return (
    <>
      {swap < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - swap}}>
          <YardView {...V73}>
            <Ground />
            <Bays fills={FLAT_FILLS} />
            {/* bay 0's one loading slot at the back wall */}
            <rect x={bayCx(0) - 60} y={Y.bayTop + 6} width={120} height={60} fill="none" stroke={rgba(Y.paint, 0.8)} strokeWidth={3} strokeDasharray="10 6" />
            <Tractor x={bayCx(0)} y={Y.bayTop + 70} spin={(f % 360) * 3} shake={Math.sin(f * 1.3) * 1.2} />
            {S.on('never') ? <Van x={vA.x} y={vA.y} r={vA.r} kind="sw" name="task" prio={0} waiting={ez(S, 'never', 10, 44)} /> : null}
            {S.on('never', 14) ? <Van x={vB.x} y={vB.y} r={vB.r} kind="sw" name="task" prio={0} waiting={ez(S, 'never', 10, 58)} /> : null}
            {S.on('choose') ? (
              <g transform={`translate(${bayCx(0)} ${Y.bayTop + 150})`} opacity={ez(S, 'choose', 12)}>
                <rect x={-100} y={-20} width={200} height={40} rx={6} fill="#f4f1e8" stroke="#0d1117" strokeWidth={2.5} />
                <text x={0} y={7} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#0d1117">one or the other</text>
              </g>
            ) : null}
          </YardView>
          <Illus x={86} y={922} />
        </div>
      ) : null}
      {swap > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: swap}}>
          <Fx x={CARD.x} y={CARD.y} w={CARD.w} h={CARD.h} effects={dots > 0 ? [halftoneLinearGradient({colorMode: 'source', firstStopDotSize: lerp(60, 4, dots), secondStopDotSize: lerp(60, 40, dots), firstStopPosition: [0, 0.5], secondStopPosition: [1, 0.5], gridSize: 40})] : []}>
            <div style={{width: CARD.w, height: CARD.h, boxSizing: 'border-box', borderRadius: 22, background: MINT, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, color: '#0d1117'}}>
              <div style={{fontSize: 30, fontWeight: 700, opacity: 0.75}}>future</div>
              <div style={{fontSize: 64, fontWeight: 900}}>complete</div>
            </div>
          </Fx>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <Hand x={CARD.x + CARD.w + 10} y={CARD.y + CARD.h / 2} reach={reach} />
          </svg>
          {reach > 0.3 ? <div style={{position: 'absolute', left: CARD.x + CARD.w + 90, top: CARD.y + CARD.h / 2 - 90, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, opacity: reach}}>the executor</div> : null}
        </div>
      ) : null}
      <Facts x={1260} y={640} w={600} s={29} gap={18} items={[
        {at: 'choose', t: <>priority 0 software tasks and idle: <span style={{color: C.gold}}>one or the other</span></>, c: C.gold},
        {at: 'safe', t: <>the executor never polls a completed future</>},
      ]} />
    </>
  );
};
