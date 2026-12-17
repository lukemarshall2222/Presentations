// Chapters 3–4: Spawn; When spawn says no.
import React from 'react';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {SER, Fx, Illus, Listing, Console, Facts, QCard, M, D, ez, ln, win, clamp01, lerp, span} from '../rtic';
import {Y, YardView, Ground, Bays, Office, Lanes, Cones, Van, LaneSign, BayPass, Chit, keys, pullIn, pullOut, bayX, bayCx, slotX, Cam} from '../yard';
import {FLAT_FILLS} from './b';
import {V, lineOf} from '../values';

type SS = ReturnType<typeof useS>;
const STEEL = Y.steel, MINT = Y.mint, GREY = Y.grey;
const COUNTER = {x: Y.office.x + Y.office.w + 52, y: Y.office.y + 64};

// ---------------------------------------------------------------- S0301
const V31 = {x: 1000, y: 150, w: 860, h: 780, cam: {cx: 500, cy: 385, s: 0.86} as Cam};
export const S0301: React.FC = () => {
  const S = useS();
  const f = S.f;
  const code = V.listings.spawn;
  const out = V.out.spawn;
  const lInit = lineOf(code, 'fn init'), lSp = lineOf(code, 'foo::spawn()'), lTask = lineOf(code, '#[task]'), lFoo = lineOf(code, 'async fn foo');
  const ssi = V.lanes.indexOf('SSI0');
  const ret = S.at('ret');
  const vk = keys(f, pullIn(ret + 12, slotX(0), Y.dockY, -1, 40));
  // the chit: written by init onto the counter, then picked up by foo's van as it passes
  const chitP = ez(S, 'spawn', 14);
  const picked = f > ret + 30;
  return (
    <>
      <Listing x={50} y={118} w={920} s={20} code={code}
        hl={[{at: 'init', a: lInit, b: lInit + 3, c: STEEL}, {at: 'foo', a: lTask, b: lTask + 4, c: MINT, until: 'ret'}, {at: 'zero', a: lTask, b: lTask, c: MINT}]}
        unders={[{at: 'spawn', line: lSp, sub: 'foo::spawn()', c: C.gold}]}
        notes={[{at: 'zero', line: lTask, t: 'p0', c: MINT, col: 14}]} />
      <Console x={50} y={758} w={920} h={170} s={21} cmd={V.cmd.spawn} lines={[
        {t: out[0], at: 'init', d: 6, c: STEEL},
        {t: out[1], at: 'ret', d: 56, c: MINT},
      ]} />
      <YardView {...V31}>
        <Ground />
        <Bays fills={FLAT_FILLS} />
        <Office initO={1 - ln(S, 'ret', 10)} />
        <Lanes names={V.lanes} />
        <LaneSign i={ssi} sign={{text: 'dispatcher', p: 1, color: MINT, w: 130, dim: ez(S, 'unused', 16)}} />
        <Cones names={V.lanes} p={1} lift={ez(S, 'ret', 16)} />
        {chitP > 0 && !picked ? <Chit x={lerp(Y.office.x + 110, COUNTER.x, chitP)} y={COUNTER.y} text="foo" r={lerp(-12, 6, chitP)} w={90} /> : null}
        {S.on('ret', 12) ? <Van x={vk.x} y={vk.y} r={vk.r} kind="sw" name="foo" prio={0} chit={picked ? 'foo' : null} doors={ez(S, 'ret', 8, 52)} light={SER.prio[0]} /> : null}
      </YardView>
    </>
  );
};

// ---------------------------------------------------------------- S0302
const V32 = {x: 1000, y: 330, w: 860, h: 290, cam: {cx: 470, cy: 175, s: 0.82} as Cam};
export const S0302: React.FC = () => {
  const S = useS();
  const f = S.f;
  const code = V.listings.spawn_loop;
  const out = V.out.spawn_loop;           // init, then (foo, idle) x 3
  const lSp = lineOf(code, 'foo::spawn()'), lIdle = lineOf(code, 'hprintln!("idle")');
  const c1 = S.at('c1'), car = S.at('carries');
  // three equal rounds; the last round's "idle" (at 0.74 of a round) prints on "idle carries on", so all seven lines are out before the scene ends
  const D = Math.max(50, (car + 8 - c1) / 2.74);
  const starts = [c1, c1 + D, c1 + 2 * D];
  const durs = [D, D, D];
  const cyc = starts.map((s0, k) => {
    const d = durs[k];
    const t = (f - s0) / d;
    return {s0, d, t};
  });
  const cur = cyc.filter(c => c.t >= 0).pop();
  let fooPos: {x: number; y: number; r: number} | null = null, fooDoors = 0, idleDoors = S.on('ans') ? 1 : 1;
  let markLine = lSp, markO = 0;
  const lines: {t: string; at: number; c: string}[] = [];
  if (S.on('ans')) lines.push({t: out[0], at: S.at('ans', 4), c: STEEL});
  cyc.forEach((c, k) => {
    lines.push({t: out[1 + 2 * k], at: Math.round(c.s0 + 0.36 * c.d), c: MINT});
    lines.push({t: out[2 + 2 * k], at: Math.round(c.s0 + 0.74 * c.d), c: GREY});
  });
  if (cur && cur.t < 1.05) {
    const {s0, d, t} = cur;
    const ks = t < 0.55 ? pullIn(s0, slotX(1), Y.dockY, 1, d * 0.24) : pullOut(s0 + 0.55 * d, slotX(1), Y.dockY, 1, d * 0.3);
    fooPos = keys(f, ks);
    fooDoors = clamp01((t - 0.25) / 0.06) * (1 - clamp01((t - 0.48) / 0.06));
    idleDoors = 1 - clamp01(t / 0.06) * (1 - clamp01((t - 0.58) / 0.06));
    markLine = t < 0.64 ? lSp : lIdle;
    markO = 1;
  } else if (cur) { markLine = lIdle; markO = 1; }
  const ringP = S.on('carries') ? clamp01((f - S.at('carries')) / 22) : 0;
  return (
    <>
      <Listing x={50} y={118} w={920} s={20} code={code} marker={S.on('c1') ? {line: markLine, o: markO, ring: ringP > 0 && ringP < 1 ? 1 - ringP : 0} : undefined} />
      <QCard x={1000} y={118} w={620} s={34}>What does it print?</QCard>
      <Ring x={1760} y={205} r={62} />
      <YardView {...V32}>
        <Ground />
        <Bays fills={FLAT_FILLS} />
        <Van x={slotX(0)} y={Y.dockY} kind="idle" name="idle" prio={0} doors={idleDoors} light={SER.prio[0]} spin={S.on('ans') ? (f - S.at('ans')) * 4 : 0} />
        {fooPos ? <Van x={fooPos.x} y={fooPos.y} r={fooPos.r} kind="sw" name="foo" prio={1} doors={fooDoors} light={SER.prio[1]} /> : null}
      </YardView>
      <Console x={1000} y={640} w={860} h={290} s={20} cmd={V.cmd.spawn_loop} lines={lines.map(l => ({...l}))} />
    </>
  );
};

// ---------------------------------------------------------------- S0303
const V33 = {x: 70, y: 150, w: 940, h: 760, cam: {cx: 470, cy: 200, s: 1.85} as Cam};
const POST = {x: bayX(1) + Y.bayW + 60, y: 150};
export const S0303: React.FC = () => {
  const S = useS();
  const f = S.f;
  const runs = V.foo_runs;
  let out = 0, doors = 0, tally = 0;
  for (let k = 0; k < runs; k++) {
    const f0 = S.at('each', k * 34);
    if (f < f0) break;
    const t = f - f0;
    out = clamp01(t / 8) * (1 - clamp01((t - 24) / 8));
    doors = clamp01((t - 6) / 6) * (1 - clamp01((t - 18) / 6));
    if (t >= 30) tally = k + 1;
  }
  const flip = ez(S, 'flip', 16);
  return (
    <>
      <YardView {...V33}>
        <Ground />
        <Bays fills={FLAT_FILLS} />
        <Van x={slotX(1)} y={Y.dockY} kind="sw" name="foo" prio={1} doors={doors} light={SER.prio[1]} />
        <BayPass x={POST.x} y={POST.y} name="foo" out={out} flip={flip} />
        {tally > 0 ? <text x={POST.x} y={POST.y + 240} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} fill={C.gold}>{Array.from({length: tally}, (_, i) => i + 1).join('  ')}</text> : null}
      </YardView>
      <Illus x={86} y={920} />
      <Facts x={1060} y={240} w={790} s={30} gap={20} items={[
        {at: 'rule', t: <>spawn again only after the task has <span style={{color: C.gold}}>run to completion</span></>, c: C.gold},
        {at: 'future', t: <D t="future">the task's work in progress</D>},
        {at: 'future', d: 12, t: <>the executor polls the task's future until it's <span style={{color: MINT}}>complete</span></>},
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- S0401
const V41 = {x: 1000, y: 330, w: 860, h: 610, cam: {cx: 500, cy: 385, s: 0.79} as Cam};
const POST0 = {x: bayX(1) - 2, y: 250};
/** A drawn hand reaching from the right toward (x, y): reach 0..1. */
export const Hand: React.FC<{x: number; y: number; reach: number}> = ({x, y, reach}) => (
  reach <= 0 ? null :
  <g transform={`translate(${x + lerp(260, 40, reach)} ${y}) scale(1.4)`} opacity={Math.min(1, reach * 3)}>
    <rect x={0} y={-16} width={200} height={34} rx={14} fill="#c9a27e" stroke="#7a5638" strokeWidth={3} />
    {[0, 1, 2, 3].map(k => <rect key={k} x={-34 + k * 3} y={-18 + k * 10} width={44} height={10} rx={5} fill="#d8b48f" stroke="#7a5638" strokeWidth={2} />)}
    <rect x={8} y={-26} width={28} height={12} rx={6} fill="#d8b48f" stroke="#7a5638" strokeWidth={2} transform="rotate(-20 20 -20)" />
  </g>
);
export const S0401: React.FC = () => {
  const S = useS();
  const f = S.f;
  const code = V.listings.spawn_err;
  const out = V.out.spawn_err;
  const l1 = lineOf(code, 'foo::spawn().unwrap()'), l2 = lineOf(code, 'match foo::spawn()'), lErr = lineOf(code, 'Err(())');
  const fa = S.at('fails');
  const passO = ez(S, 'fails', 10);
  const draw = clamp01((f - fa - 8) / 10);
  const reach = f < fa + 26 ? 0 : clamp01((f - fa - 26) / 14) * (1 - clamp01((f - fa - 64) / 12));
  const empty = f > fa + 40;
  const lift = ez(S, 'out', 14, 26);
  const vk = keys(f, pullIn(S.at('out', 30), slotX(0), Y.dockY, -1, 30));
  return (
    <>
      <Listing x={50} y={118} w={920} s={18} code={code}
        hl={[{at: 'fails', d: 4, a: l1, b: l1, c: C.gold}, {at: 'fails', d: 22, a: l2, b: l2, c: C.gold}, {at: 'fails', d: 44, a: lErr, b: lErr, c: SER.err}]} />
      <Console x={50} y={790} w={920} h={150} s={20} cmd={V.cmd.spawn_err} lines={[
        {t: out[0], at: 'out', d: 2, c: STEEL},
        {t: out[1], at: 'out', d: 14, c: SER.err, err: true},
        {t: out[2], at: 'out', d: 52, c: MINT},
      ]} />
      <QCard x={1000} y={118} w={620} s={30}>Does the second spawn succeed? In what order do the lines print?</QCard>
      <Ring x={1760} y={210} r={62} />
      <YardView {...V41}>
        <Ground />
        <Bays fills={FLAT_FILLS} />
        <Office initO={1 - ln(S, 'out', 10, 22)} />
        <Lanes names={V.lanes} />
        <Cones names={V.lanes} p={1} lift={lift} />
        {S.on('out', 30) ? <Van x={vk.x} y={vk.y} r={vk.r} kind="sw" name="foo" prio={0} doors={ez(S, 'out', 8, 58)} light={SER.prio[0]} /> : null}
        {passO > 0 ? <BayPass x={POST0.x} y={POST0.y} name="foo" out={draw} s={1.5} o={passO} /> : null}
        <Hand x={POST0.x} y={POST0.y - 100} reach={reach} />
        {empty && reach > 0.5 ? <text x={POST0.x + 40} y={POST0.y - 170} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={SER.err}>empty</text> : null}
      </YardView>
    </>
  );
};

// ---------------------------------------------------------------- S0402
const V42 = {x: 1000, y: 330, w: 860, h: 610, cam: {cx: 500, cy: 385, s: 0.79} as Cam};
export const S0402: React.FC = () => {
  const S = useS();
  const f = S.f;
  const code = V.listings.spawn_err;
  const out = V.out.spawn_err;
  const lInit = lineOf(code, '#[init]'), lMatch = lineOf(code, 'match foo::spawn()'), lErr = lineOf(code, 'Err(())');
  const after = ez(S, 'after', 30);
  const amount = 1 - ez(S, 'spot', 30);
  const lift = ez(S, 'after', 14);
  return (
    <>
      <Listing x={50} y={118} w={920} h={392} s={19} code={code} scroll={lInit - 1}
        hl={[{at: 'match', a: lMatch, b: lMatch + 3, c: C.gold}]}
        notes={[{at: 'spot', d: 10, line: lErr + 1, t: '↑ Err(()) is returned by spawn, now', c: MINT, col: 14}]} />
      <Facts x={50} y={540} w={920} s={26} gap={12} items={[
        {at: 'rule', t: <>a spawn fails while the task's future isn't complete, and "spawned but not started" counts</>, c: SER.err},
        {at: 'cold', t: <>init runs with every interrupt disabled: nothing else runs until it returns</>, c: STEEL},
        {at: 'spot', t: <>spawn reports the error at once, as a result you can check</>},
      ]} />
      <Console x={1000} y={118} w={860} h={190} s={22} lines={[
        {t: out[0], at: 'cold', c: STEEL, tag: 'during init (cold)'},
        {t: out[1], at: 'cold', d: 6, c: SER.err, err: true, tag: 'during init (cold)'},
        {t: out[2], at: 'cold', d: 12, c: MINT, tag: 'after', lit: after},
      ]} />
      <Fx x={V42.x} y={V42.y} w={V42.w} h={V42.h} effects={amount > 0.001 ? [thermalVision({amount, palette: ['#081233', '#0f2f6b', '#1f8a8a', '#f2a33a', '#ffffff']})] : []}>
        <YardView x={0} y={0} w={V42.w} h={V42.h} cam={V42.cam}>
          <Ground />
          <Bays fills={FLAT_FILLS} />
          <Office initO={1 - after} glow={0} />
          <Lanes names={V.lanes} />
          <Cones names={V.lanes} p={1} lift={lift} />
          {S.on('after') ? <Van x={slotX(0)} y={Y.dockY} kind="sw" name="foo" prio={0} doors={ez(S, 'after', 10, 14)} light={SER.prio[0]} o={ez(S, 'after', 10)} /> : null}
          {/* cold: a scrim over the whole yard while the thermal view holds */}
          <rect x={-300} y={-300} width={1600} height={1400} fill="#000000" opacity={0.62 * amount} />
          <defs>
            <radialGradient id="heat"><stop offset="0%" stopColor="#ffffff" stopOpacity={1} /><stop offset="55%" stopColor="#ffd9a0" stopOpacity={0.55} /><stop offset="100%" stopColor="#ffffff" stopOpacity={0} /></radialGradient>
          </defs>
          <circle cx={Y.office.x + Y.office.w / 2} cy={Y.office.y + Y.office.h / 2} r={170} fill="url(#heat)" opacity={(1 - after) * amount} />
          <ellipse cx={bayCx(0)} cy={Y.dockY} rx={160 * (0.4 + 0.6 * after)} ry={200 * (0.4 + 0.6 * after)} fill="url(#heat)" opacity={after * amount} />
        </YardView>
      </Fx>
      {amount > 0.5 ? <div style={{position: 'absolute', left: V42.x + 14, top: V42.y + 12, fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: '#cfe3ff', opacity: amount}}>heat = can run</div> : null}
      <Illus x={V42.x + V42.w - 170} y={V42.y + 12} />
    </>
  );
};
