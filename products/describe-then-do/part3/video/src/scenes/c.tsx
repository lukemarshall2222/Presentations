// dump and the bucket scoop (S0203); why dump is partial, and the spring that never stops (S0204).
import React from 'react';
import {whiteNoise} from '@remotion/effects/white-noise';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, Nope} from '../lean';
import {Term} from '../term';
import {Fx, Illus, Lab} from '../motifs';
import {Well, Bucket, Pellet, WG, bucketSlot, lerp, smooth} from '../world';
import {useScoop, snapAt, PR, CAP, TripDone} from '../scoop';
import {DUMP, DUMP_NOPARTIAL, NOPARTIAL_MSG, BLOCKS_BIG} from '../code';

/** The scoop drawn in a well at (x, y), scale s, from one baked snapshot. */
const ScoopWell: React.FC<{x: number; y: number; s: number; snap: ReturnType<typeof useScoop>['out'][number]; mark?: boolean; spring?: number; channel?: boolean; evening?: number}> = ({x, y, s, snap, mark, spring, channel, evening}) => {
  const b = snap.bucket;
  // the handle's top, turned with the bucket about its middle
  const a = b.tilt * Math.PI / 180, hy = -26 - WG.bh / 2;
  const hx = b.x - hy * Math.sin(a), hY = b.y + WG.bh / 2 + hy * Math.cos(a);
  const drumTurn = (b.y - WG.hangY) / (2 * Math.PI * WG.drumR) / 3;
  return (
    <Well x={x} y={y} s={s} mode="cut" ropeTo={[hx, hY]} drumTurn={drumTurn} spring={spring} channel={channel} evening={evening}
      shaft={<g>{snap.pile.map(([px, py], i) => <Pellet key={snap.ids.pile[i]} x={px} y={py} r={PR} />)}</g>}
      troughFill={<g>{snap.trough.map(([px, py], i) => <Pellet key={snap.ids.trough[i]} x={px} y={py} r={PR} />)}</g>}>
      {snap.fall.map(([px, py], i) => <Pellet key={snap.ids.fall[i]} x={px} y={py} r={PR} />)}
      <Bucket x={b.x} y={b.y} tilt={b.tilt} mark={mark}>
        {Array.from({length: b.carried}, (_, i) => { const p = bucketSlot(i, PR - 1); return <Pellet key={i} x={p.x} y={p.y} r={PR - 1} />; })}
      </Bucket>
    </Well>
  );
};

// ------------------------------------------------------------------ S0203 dump
const DC = {x: 80, y: 250, s: 26};
const WX = 1330, WY = 650, WS = 0.92;
export const S0203: React.FC = () => {
  const S = useS();
  const g = leanGeom(DC.x, DC.y, DC.s);
  const {out, done} = useScoop(S.dur + 2, [
    {start: S.at('read'), tipAt: S.at('else')},
    {start: S.at('else', 40)},
    {start: S.at('else', 40)},
    {start: S.at('dry'), dry: true},
  ]);
  const snap = snapAt(out, S.f);
  // code lines lit by the narration, then in step with the trips
  const hl: {at: number; a: number; b: number; c?: string; until?: number}[] = [
    {at: S.at('read'), a: 2, b: 2},
    {at: S.at('end'), a: 3, b: 3, c: C.teal},
    {at: S.at('empty'), a: 3, b: 4, c: C.teal},
    {at: S.at('else'), a: 6, b: 7, c: C.blue},
  ];
  done.forEach((t: TripDone) => {
    if (t.start > S.at('write') - 10) hl.push({at: t.start, a: 2, b: 2});
    if (t.dry) { hl.push({at: t.up, a: 3, b: 4, c: C.green}); return; }
    hl.push({at: Math.max(t.tip, S.at('write')), a: 7, b: 7, c: C.blue});
    hl.push({at: t.back, a: 8, b: 8, c: C.violet});
  });
  hl.sort((p, q) => p.at - q.at);
  const sizes = [20480, 20480, 10240, 0];
  const logAt = done.map((t: TripDone) => t.up - 2);
  const termLines = [{t: BLOCKS_BIG[0], at: 'read'}, ...BLOCKS_BIG.slice(1).map((t: string, i: number) => ({t, at: logAt[i] ?? 99999, c: sizes[i] === 0 ? C.gold : undefined}))];
  const lab = (o: number) => o;
  const sx = (v: number) => WX + v * WS, sy = (v: number) => WY + v * WS;
  return (<>
    <H color={C.blue}>dump</H>
    <LeanCard x={DC.x} y={DC.y} w={930} s={DC.s} lines={DUMP} at="code" hl={hl as any} />
    {S.on('end') ? <Lab x={g.col(26)} y={g.mid(3) - 16} s={24} c={C.teal} o={S.ease('end', 12)}>← empty: the end of the input</Lab> : null}
    <Term x={DC.x} y={620} s={24} w={540} title="big.txt: 51,200 bytes" lines={termLines} rows={5} at="read" />
    <Illus x={DC.x + 560} y={640} t="for example" o={S.ease('read', 12)} />
    <Svg style={{opacity: Math.min(1, S.sp('code') * 1.5)}}>
      <ScoopWell x={WX} y={WY} s={WS} snap={snap} mark />
    </Svg>
    {/* labels, beside the drawing, never on it */}
    <Lab x={sx(WG.troughX0) - 8} y={sy(-4) + 12} s={24} c={C.text} o={lab(1)}>standard output</Lab>
    <Lab x={sx(-WG.RO) - 240} y={sy(WG.D) - 40} s={22} c={C.dim} w={220} style={{textAlign: 'right'}}>input: 50 pellets</Lab>
    <Illus x={sx(-WG.RO) - 250} y={sy(WG.D) + 6} t="1 pellet = 1,024 bytes" />
    {(() => { const b = snap.bucket; const home = Math.abs(b.x) < 2 && Math.abs(b.y - WG.hangY) < 3; const o = home ? 1 : 0; return o ? <Lab x={sx(-WG.bw / 2) - 118} y={sy(WG.hangY + 22) - 15} s={24} c={C.gold} mono>bufsize</Lab> : null; })()}
  </>);
};

// ------------------------------------------------------------------ S0204 Marked partial
const PC = {x: 80, y: 250, s: 26};
const W2 = {x: 1390, y: 640, s: 0.8};
export const S0204: React.FC = () => {
  const S = useS();
  const g = leanGeom(PC.x, PC.y, PC.s);
  const cut = S.on('take') && !S.on('mark');
  const struck = S.on('take') ? S.ease('take', 10) * (1 - S.ease('mark', 10)) : 0;
  const back = S.on('mark') ? S.ease('mark', 14) : 0;
  const wellIn = S.on('endless') ? S.ease('endless', 18) : 0;
  const trips = React.useMemo(() => [{start: S.at('endless', 8)}], [S.at('endless')]);
  const {out} = useScoop(S.dur + 2, trips, {spring: true, drain: true, repeatFrom: 0});
  const snap = snapAt(out, S.f);
  const noise = S.on('endless') ? S.ease('endless', 20, 6) : 0;
  const ruleOut = S.on('endless') ? S.ease('endless', 14) : 0;
  const nope = {x: PC.x, y: 610, s: 22};
  const nl = (i: number) => nope.y + 2.5 + nope.s * 0.4 + 22 * 1.21 + nope.s * 0.25 + i * nope.s * 1.45;
  const sx = (v: number) => W2.x + v * W2.s, sy = (v: number) => W2.y + v * W2.s;
  return (<>
    <H color={C.violet}>Marked partial</H>
    <LeanCard x={PC.x} y={PC.y} w={930} s={PC.s} lines={DUMP} at="part"
      marks={[{at: 'same', line: 1, a: 18, b: 24, c: C.gold}, {at: 'same', line: 8, a: 9, b: 15, c: C.gold}, ...(back > 0 ? [{at: 'mark', line: 1, a: 0, b: 7, c: C.violet}] : [])]} />
    {S.on('same') ? <Lab x={g.col(17)} y={g.mid(8) - 16} s={24} c={C.gold} o={S.ease('same', 12, 8)}>← the same stream, nothing smaller</Lab> : null}
    {/* partial struck out, then written back */}
    {struck > 0 ? <Svg><line x1={g.col(0) - 4} y1={g.mid(1)} x2={g.col(0) - 4 + (g.col(7) - g.col(0) + 8) * struck} y2={g.mid(1)} stroke={C.red} strokeWidth={4} strokeLinecap="round" /></Svg> : null}
    {back > 0 ? <div style={{position: 'absolute', left: g.col(0) - 8, top: g.line(1) + 2, width: g.col(7) - g.col(0) + 16, height: g.lh - 4, borderRadius: 8, background: rgba(C.violet, 0.22 * (1 - S.ease('mark', 20, 20))), border: `2px solid ${rgba(C.violet, 0.9 * (1 - S.ease('mark', 20, 24)))}`}} /> : null}
    <Nope x={nope.x} y={nope.y} w={760} s={nope.s} msg={NOPARTIAL_MSG} at="take" d={6} out="mark" />
    {cut ? <Illus x={nope.x + 780} y={nope.y + 8} t="output trimmed" /> : null}
    {S.on('unchanged') && !S.on('mark') ? <div style={{position: 'absolute', left: nope.x + 8, top: nl(4) - 2, width: 744, height: nope.s * 1.45 * 2 + 4, borderRadius: 6, background: rgba(C.gold, 0.16 * S.ease('unchanged', 10)), borderLeft: `5px solid ${rgba(C.gold, S.ease('unchanged', 10))}`}} /> : null}
    {S.on('price') ? <div style={{position: 'absolute', left: PC.x, top: 640, width: 900, opacity: S.ease('price', 14), fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, lineHeight: 1.35}}>
      <span style={{color: C.violet, fontFamily: MONO, fontWeight: 700}}>partial</span>: much harder to prove things about
      {S.on('unsound') ? <div style={{opacity: S.ease('unsound', 12), color: C.dim, marginTop: 10}}>infinite loops in Lean's logic would make it <span style={{color: C.red}}>unsound</span></div> : null}
      {S.on('here') ? <div style={{opacity: S.ease('here', 12), color: C.text, marginTop: 10}}>for <span style={{fontFamily: MONO, color: C.blue, fontWeight: 700}}>dump</span>: no alternative</div> : null}
    </div> : null}
    {/* Lean's rule, until the well takes its place */}
    {S.on('terminate') && ruleOut < 1 ? <div style={{position: 'absolute', left: 1090, top: 300, width: 740, opacity: S.ease('terminate', 14) * (1 - ruleOut), transform: `translateY(${-40 * ruleOut}px)`}}>
      <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, lineHeight: 1.3}}>Lean's rule: every recursive function must be shown to <span style={{color: C.green}}>terminate</span></div>
      {S.on('proof') ? <div style={{marginTop: 22, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, opacity: S.ease('proof', 12)}}>for <span style={{fontFamily: MONO, color: C.blue}}>dump</span>, no proof could exist</div> : null}
    </div> : null}
    {wellIn > 0 ? <>
      <Svg style={{opacity: wellIn}}><ScoopWell x={W2.x} y={W2.y} s={W2.s} snap={snap} spring={noise} channel /></Svg>
      {noise > 0 ? <Fx x={sx(-WG.RI)} y={sy(-WG.HW + 6)} w={WG.RI * 2 * W2.s} h={(WG.HW - 6 + WG.D) * W2.s} style={{opacity: 0.45 * noise}}
        effects={[whiteNoise({amount: 1, seed: S.f})]}>
        <div style={{position: 'absolute', inset: 0, background: '#a9cfe0'}} />
      </Fx> : null}
      <Lab x={sx(-WG.RO) - 300} y={sy(WG.D) - 50} s={24} c={C.text} w={280} o={wellIn} style={{textAlign: 'right'}}>/dev/random: a spring that never stops</Lab>
    </> : null}
  </>);
};
