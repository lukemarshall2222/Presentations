// Type classes and polymorphism (1): square brackets in a type (pixelated unknown); asking for instances (Matter.js sieve,
// pause); found in a table (class turns over into a structure; embossed value; unification vs lookup).
import React, {useMemo} from 'react';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {emboss} from '@remotion/effects/emboss';
// @ts-ignore -- matter-js ships no types here
import Matter from 'matter-js';
import {C, FONT, MONO, useS, Svg, rgba, H, Ring, Arrow} from '../kit';
import {LeanCard, Info, Nope, leanGeom, paintLean} from '../lean';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {InstanceTable, IRow, instGeom} from '../instances';
import {Trimmed, HiBox, Thread, lerp, cl01, smooth, mix, LIL, TEAL, GOLD, ROSE, GREEN, infoGeom} from '../world';
import {CHECK_PRINTLN, PRINTLN_TYPE, PRINTLN_FULL, SUM, SUM_OUT, MSG_ZERO_POS, PLUS_CLASS, PLUS_STRUCT, PLUS_NAT_VALUE, UNIF_CALL} from '../code';

// ------------------------------------------------------------------ S0501 Square brackets in a type
export const S0501: React.FC = () => {
  const S = useS();
  // the picture: three types that have ToString, all going into IO.println
  const types = ['Nat', 'String', 'Pos'];
  const box = {x: 1080, y: 226, w: 300, h: 70};
  const TX = [120, 410, 760];
  const CK = CHECK_PRINTLN.split('\n');
  // the first reply, pixelated round ?m.1 until "at"
  const FX = {x: 100, y: 490, w: 720, h: 170};
  const ig1 = infoGeom(20, 20, 34);
  const lift = S.ease('at', 22, 8);
  const blk = lerp(16, 1, lift);
  const px = S.on('unk') && lift < 0.999 ? [radialProgressivePixelate({center: [ig1.col(15) / FX.w, ig1.mid(0) / FX.h], width: 0.95, height: 1.9, start: 0, startBlockSize: blk, endBlockSize: 1})] : [];
  // the full type
  const I2 = {x: 120, y: 690, s: 34};
  const ig2 = infoGeom(I2.x, I2.y, I2.s);
  const top2 = ig2.top(0), lh2 = ig2.lh;
  const span = (a: number, b: number) => ({x: ig2.col(a) - 4, w: (b - a) * ig2.cw + 8});
  const curly = span(14, 28), sq = span(31, 43), io = span(46, 57), u = span(24, 27);
  const labs = [
    {k: 'curly', t: 'a hidden type', c: TEAL, s: curly},
    {k: 'sq', t: 'an instance to find', c: LIL, s: sq},
    {k: 'io', t: 'α, then an IO action', c: GOLD, s: io},
  ];
  return (<>
    <H at="fn" color={GOLD}>Square brackets in a type</H>
    {/* any type with ToString */}
    {types.map((t, i) => {
      const p = S.sp('fn', 8 + i * 10);
      if (p <= 0.01) return null;
      const x = TX[i];
      return <div key={t} style={{position: 'absolute', left: x, top: 222 + (1 - Math.min(1, p)) * 16, opacity: Math.min(1, p * 1.4), display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: TEAL, border: `2.5px solid ${rgba(TEAL, 0.7)}`, borderRadius: 12, padding: '4px 16px', background: rgba(TEAL, 0.08)}}>{t}</div>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: GREEN, lineHeight: 1.1}}>ToString<br />✓</div>
      </div>;
    })}
    {S.on('iop') ? <div style={{position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${rgba(C.blue, 0.8)}`, background: rgba(C.blue, 0.1),
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.blue, opacity: S.ease('iop', 12)}}>IO.println</div> : null}
    <Svg>
      {types.map((t, i) => <Arrow key={t} x1={TX[i] + 60} y1={300} x2={box.x - 10} y2={box.y + box.h / 2 + (i - 1) * 14} at="iop" d={8 + i * 8} bend={40 - i * 12} color={rgba(C.blue, 0.7)} w={3.5} />)}
    </Svg>
    {S.on('iop') ? <Lab x={box.x + box.w + 24} y={box.y + 20} s={24} o={S.ease('iop', 12, 30)}>works for any of them</Lab> : null}
    {/* the two checks */}
    <LeanCard x={120} y={360} w={560} s={30} at="ask" lines={[{t: CK[0]}, {t: CK[1], at: 'at'}]} />
    {/* reply 1, pixelated round the placeholder */}
    {S.on('unk') ? <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={px}>
      <Info x={20} y={20} w={640} s={34} at="unk" lines={[PRINTLN_TYPE]} />
    </Fx> : null}
    {S.on('unk') ? <Lab x={FX.x + 20 + ig1.col(13) - 20 - 10} y={FX.y + 150} s={22} c={C.slate} o={S.ease('unk', 12, 10) * (1 - S.ease('at', 12))}>still unknown</Lab> : null}
    {S.on('fill') ? <Lab x={820} y={548} w={560} s={26} c={C.dim} o={S.ease('fill', 12)}>Lean trying to fill in the hidden arguments, with nothing to go on</Lab> : null}
    {/* reply 2: the whole type */}
    <Info x={I2.x} y={I2.y} w={1240} s={I2.s} at="at" d={6} lines={[PRINTLN_FULL]} />
    <HiBox x={curly.x} y={top2 - 2} w={curly.w} h={lh2 + 4} c={TEAL} p={S.ease('curly', 10)} />
    <HiBox x={sq.x} y={top2 - 2} w={sq.w} h={lh2 + 4} c={LIL} p={S.ease('sq', 10)} />
    <HiBox x={io.x} y={top2 - 2} w={io.w} h={lh2 + 4} c={GOLD} p={S.ease('io', 10)} />
    {/* u_1 greyed */}
    {S.on('u') ? <div style={{position: 'absolute', left: u.x, top: top2 + 4, width: u.w, height: lh2 - 8, borderRadius: 6, background: rgba('#2a2d36', 0.82 * S.ease('u', 12)), border: `1.5px solid ${rgba(C.slate, 0.6 * S.ease('u', 12))}`}} /> : null}
    {S.on('u') ? <Lab x={u.x - 40} y={I2.y - 44} s={22} c={C.slate} o={S.ease('u', 12)}>u_1: doesn't matter here</Lab> : null}
    {labs.map(l => S.on(l.k) ? <Lab key={l.k} x={l.s.x} y={I2.y + 128} s={24} c={l.c} o={S.ease(l.k, 12)}>{l.t}</Lab> : null)}
  </>);
};

// ------------------------------------------------------------------ S0502 Asking for instances (pause)
const NAT = 0x2, POS = 0x4, ALL = 0xffff, ZS = 0x8;
const SIEVE = {
  add: {x: 1300, y: 450, w: 260, a: 0.3},
  zero: {x: 1450, y: 620, w: 480, a: -0.3},
  tray: {x: 1240, y: 880, w: 280},
  floor: {x: 1460, y: 975, w: 760},
  start: {x: 1230, y: 330},
  tok: {w: 110, h: 52},
};
/** One drop, baked once: the token's (x, y, angle) for each video frame. Shelves are static; the Zero shelf only collides
    with Nat (its mask comes from the table: Zero Nat, no Zero Pos). */
const bakeDrop = (cat: number, frames: number) => {
  (Matter.Common as any)._seed = 0;
  const B = Matter.Bodies;
  const e = Matter.Engine.create({positionIterations: 10, velocityIterations: 8});
  const o = (x: any) => ({isStatic: true, friction: 0.8, frictionStatic: 0, ...x});
  const sv = SIEVE;
  Matter.Composite.add(e.world, [
    B.rectangle(sv.add.x, sv.add.y, sv.add.w, 14, o({angle: sv.add.a, collisionFilter: {category: 0x1, mask: ALL}})),
    B.rectangle(sv.zero.x, sv.zero.y, sv.zero.w, 14, o({angle: sv.zero.a, collisionFilter: {category: ZS, mask: NAT}})),
    B.rectangle(sv.tray.x, sv.tray.y, sv.tray.w, 12, o({})),
    B.rectangle(sv.tray.x - sv.tray.w / 2 - 6, sv.tray.y - 30, 12, 70, o({})),
    B.rectangle(sv.tray.x + sv.tray.w / 2 - 6 + 12, sv.tray.y - 30, 12, 70, o({})),
    B.rectangle(sv.floor.x, sv.floor.y, sv.floor.w, 14, o({})),
    B.rectangle(1830, 600, 14, 800, o({})), B.rectangle(1090, 600, 14, 800, o({})),
  ]);
  const t = B.rectangle(sv.start.x, sv.start.y, sv.tok.w, sv.tok.h, {friction: 0, frictionStatic: 0, frictionAir: 0.004, restitution: 0.1, chamfer: {radius: 10}, collisionFilter: {category: cat, mask: ALL}});
  Matter.Composite.add(e.world, t);
  const out: {x: number; y: number; a: number}[] = [];
  for (let k = 0; k < frames; k++) {
    out.push({x: t.position.x, y: t.position.y, a: t.angle});
    if (t.position.y > 720) { t.friction = 0.8; t.frictionAir = 0.04; }
    for (let j = 0; j < 4; j++) Matter.Engine.update(e, 1000 / 30 / 4 * 1.6);
  }
  return out;
};
const Shelf: React.FC<{x: number; y: number; w: number; a: number; c: string; o?: number}> = ({x, y, w, a, c, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a * 180 / Math.PI})`} opacity={o}>
    <rect x={-w / 2} y={-7} width={w} height={14} rx={7} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} />
  </g>
);
const Token: React.FC<{p: {x: number; y: number; a: number}; t: string; c: string; o?: number}> = ({p, t, c, o = 1}) => (
  <div style={{position: 'absolute', left: p.x - SIEVE.tok.w / 2, top: p.y - SIEVE.tok.h / 2, width: SIEVE.tok.w, height: SIEVE.tok.h, transform: `rotate(${p.a}rad)`, opacity: o,
    boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${c}`, background: mix('#15171d', c, 0.22), display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: MONO, fontSize: 30, fontWeight: 800, color: c, boxShadow: '0 8px 18px rgba(0,0,0,0.45)'}}>{t}</div>
);
export const S0502: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const natRun = useMemo(() => bakeDrop(NAT, 130), []);
  const posRun = useMemo(() => bakeDrop(POS, 110), []);
  const at = (run: typeof natRun, k: string) => run[Math.max(0, Math.min(run.length - 1, S.f - S.at(k)))];
  const CX = 120, CY = 200, CS = 26;
  const g = leanGeom(CX, CY, CS);
  const L = SUM.split('\n');
  const lineAt = (i: number) => (i < 3 ? 'sum' : i < 7 ? 'nats' : 'q');
  // [OfNat α 0] lies over [Zero α] until "Zero alpha"
  const ofn = S.ease('ofnat', 12) * (1 - S.ease('zero', 12));
  const sieve = S.ease('add', 16);
  const sv = SIEVE;
  const natP = S.on('nats') ? at(natRun, 'nats') : null;
  const posShown = S.ease('q', 12);
  const posP = S.on('no') ? at(posRun, 'no') : {x: sv.start.x, y: sv.start.y, a: 0};
  const rowChip = (t: string, ok: boolean) => <span style={{color: ok ? GREEN : ROSE, marginRight: 14}}>{t} {ok ? '✓' : '✗'}</span>;
  return (<>
    <div style={{opacity: dim}}><H at="sum" color={GOLD}>Asking for instances</H></div>
    <LeanCard x={CX} y={CY} w={880} s={CS} lines={L.map((t, i) => ({t, at: lineAt(i)}))} hl={[{at: 'q', a: 9, b: 11, c: GOLD, until: 'no'}]} />
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <HiBox x={g.col(23) - 4} y={g.line(1) - 1} w={7 * g.cw + 8} h={g.lh + 2} c={LIL} p={S.ease('add', 10) * (1 - S.ease('nats', 12))} />
      <HiBox x={g.col(31) - 4} y={g.line(1) - 1} w={8 * g.cw + 8} h={g.lh + 2} c={LIL} p={S.ease('zero', 10, 8) * (1 - S.ease('nats', 12))} />
      {ofn > 0 ? <div style={{position: 'absolute', left: g.col(31) - 4, top: g.line(1) + 1, height: g.lh - 2, padding: '0 4px', background: '#111318', borderRadius: 6, border: `2px solid ${rgba(LIL, ofn)}`,
        fontFamily: MONO, fontSize: CS, lineHeight: `${g.lh - 6}px`, whiteSpace: 'pre', opacity: ofn}}>{paintLean('[OfNat α 0]', 'o')}</div> : null}
      {S.on('ofnat') ? <Lab x={1020} y={g.line(1) + 2} s={22} c={LIL} o={S.ease('ofnat', 10) * (1 - S.ease('zero', 12))}>← zero, for the empty list</Lab> : null}
      {S.on('zero') ? <Lab x={1020} y={g.line(1) + 2} s={22} c={LIL} o={S.ease('zero', 10, 6) * (1 - S.ease('lib', 12))}>← the same, more easily read</Lab> : null}
      {S.on('lib') ? <Lab x={720} y={g.line(3) + 4} s={24} c={C.dim} o={S.ease('lib', 12)}>in the library: <span style={{fontFamily: MONO, color: C.blue}}>List.sum</span></Lab> : null}
      <Info x={1012} y={g.line(7) - 34} w={140} s={26} at="ten" d={4} lines={[SUM_OUT]} />
      {/* the sieve */}
      {sieve > 0 ? <div style={{position: 'absolute', inset: 0, opacity: sieve}}>
        <Svg>
          <Shelf {...sv.add} c={LIL} />
          <Shelf {...sv.zero} c={LIL} o={S.on('zero') ? 1 : 0.35} />
          <path d={`M${sv.tray.x - sv.tray.w / 2 - 6},${sv.tray.y - 64} V${sv.tray.y + 6} H${sv.tray.x + sv.tray.w / 2 + 12} V${sv.tray.y - 64}`} fill="none" stroke={GOLD} strokeWidth={5} strokeLinejoin="round" />
          <line x1={sv.floor.x - sv.floor.w / 2 + 20} y1={sv.floor.y - 6} x2={sv.floor.x + sv.floor.w / 2 - 20} y2={sv.floor.y - 6} stroke={rgba(C.dim, 0.5)} strokeWidth={4} strokeDasharray="14 10" />
        </Svg>
        <div style={{position: 'absolute', left: 1186, top: 486, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: LIL}}>[Add α]</div>
        <div style={{position: 'absolute', left: 1186, top: 522, fontFamily: FONT, fontSize: 22, fontWeight: 700}}>{rowChip('Nat', true)}{rowChip('Pos', true)}</div>
        {S.on('zero') ? <>
          <div style={{position: 'absolute', left: 1290, top: 700, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: LIL, opacity: S.ease('zero', 12)}}>[Zero α]</div>
          <div style={{position: 'absolute', left: 1290, top: 736, fontFamily: FONT, fontSize: 22, fontWeight: 700, opacity: S.ease('zero', 12)}}>{rowChip('Nat', true)}{rowChip('Pos', false)}</div>
        </> : null}
        <div style={{position: 'absolute', left: sv.tray.x - 100, top: sv.tray.y + 18, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: GOLD}}>sumOfContents</div>
        <Lab x={1440} y={260} w={380} s={22} c={C.dim}>a shelf holds a type only if the table has that instance</Lab>
      </div> : null}
      {natP ? <Token p={natP} t="Nat" c={TEAL} /> : null}
    </div>
    {/* the Pos token: what the question is about, still through the countdown */}
    {posShown > 0 ? <Token p={posP} t="Pos" c={GOLD} o={posShown} /> : null}
    <Question at="q" x={120} y={690} w={780}>Four Pos values, one to four: does the sum work?</Question>
    <Ring x={1000} y={770} />
    <Nope x={120} y={690} w={760} at="msg" msg={MSG_ZERO_POS} plain="an empty list of Pos would need a sum of zero" plainAt="empty" />
    <Trimmed x={120} y={926} o={S.ease('msg', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0503 Found in a table
const FlipCard: React.FC<{x: number; y: number; w: number; h: number; p: number; dx: number; front: React.ReactNode; back: React.ReactNode}> = ({x, y, w, h, p, dx, front, back}) => (
  <div style={{position: 'absolute', left: x + dx * smooth(p), top: y, width: w, height: h, perspective: 1400}}>
    <div style={{position: 'absolute', inset: 0, transform: `rotateY(${180 * p}deg)`, backfaceVisibility: 'hidden', opacity: p < 0.5 ? 1 : 0}}>{front}</div>
    <div style={{position: 'absolute', inset: 0, transform: `rotateY(${180 * p - 180}deg)`, backfaceVisibility: 'hidden', opacity: p >= 0.5 ? 1 : 0}}>{back}</div>
  </div>
);
export const S0503: React.FC = () => {
  const S = useS();
  const rows: IRow[] = [
    {id: 'tsn', cls: 'ToString', args: ['Nat'], impl: '(library)', faint: true},
    {id: 'pn', cls: 'Plus', args: ['Nat'], impl: 'Nat.add', ghost: 'value'},
    {id: 'pp', cls: 'Plus', args: ['Pos'], impl: 'Pos.plus'},
    {id: 'tsp', cls: 'ToString', args: ['Pos'], impl: 'via toNat'},
  ];
  const T = {x: 1340, y: 220, s: 24, w: 480, rows, at: 'value' as const, lookups: [{at: S.at('table', 10), to: 'tsn', hold: 999}]};
  const tg = instGeom(T, S);
  const CS = 28;
  const hCard = CS * 1.45 * 2 + CS + 6;
  const flip = S.ease('struct', 26, 6);
  // the Plus Nat row pulled out and opened into a value card
  const pull = S.ease('value', 24, 4);
  const VX = 680, VY = 474, VW = 520, VH = 112;
  const rx = tg.colX(0) - 14, ry = tg.rowTop('pn');
  const vx = lerp(rx, VX, pull), vy = lerp(ry, VY, pull), vw = lerp(400, VW, pull), vh = lerp(tg.rowH, VH, pull);
  const relief = S.ease('filled', 20);
  const fxE = relief > 0 ? [emboss({amount: 0.6 * relief, size: 10, lineWidth: 3, depth: 0.8 * relief})] : [];
  // the columns
  const cols = S.ease('how', 14);
  const phaseA = 1 - 0.45 * cols;
  const callG = {x: 160, y: 690, s: 40};
  const fiveX = callG.x + 24 + 11 * callG.s * 0.6, fiveY = callG.y + 30;
  const sig = {x: 160, y: 840, s: 30};
  const sigCol = (c: number) => sig.x + c * sig.s * 0.6;
  const solved = S.ease('solves', 14, 6);
  const brk = {x: 1060, y: 700, s: 34};
  const lk = S.at('table', 10) + 3 * 5 + 5;
  const carry = S.on(lk) ? S.ease(lk, 14, 0) : 0;
  const cardFrom = {x: tg.colX(0) - 10, y: tg.rowTop('tsn')}, cardTo = {x: brk.x + 20, y: brk.y + 79};
  return (<>
    <H at="brackets" color={GOLD}>Found in a table</H>
    <div style={{position: 'absolute', inset: 0, opacity: phaseA}}>
      {/* the name */}
      <div style={{position: 'absolute', left: 120, top: 210, display: 'flex', alignItems: 'center', gap: 18, opacity: S.ease('brackets', 12)}}>
        <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: LIL, border: `2.5px solid ${rgba(LIL, 0.7)}`, borderRadius: 10, padding: '2px 14px'}}>[ToString α]</span>
        <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>an <span style={{color: LIL}}>instance implicit</span></span>
      </div>
      {/* the class, and its back: a structure */}
      <LeanCard x={120} y={300} w={500} s={CS} at="struct" lines={PLUS_CLASS.split('\n')} />
      {S.on('struct') ? <FlipCard x={120} y={300} w={560} h={hCard} p={flip} dx={540}
        front={<LeanCard x={0} y={0} w={500} s={CS} lines={PLUS_CLASS.split('\n')} />}
        back={<LeanCard x={0} y={0} w={560} s={CS} lines={PLUS_STRUCT.split('\n')} border={rgba(LIL, 0.7)} />} /> : null}
      {S.on('struct') ? <Lab x={660} y={300 + hCard + 8} s={22} c={C.dim} o={S.ease('struct', 12, 30)}>one field per method</Lab> : null}
      {S.on('struct') ? <Illus x={1060} y={262} t="behind the scenes" o={S.ease('struct', 12, 30)} /> : null}
      <InstanceTable {...T} />
      {/* the pulled-out row, opened into a value; emboss raises its filled field */}
      {S.on('value') ? <div style={{position: 'absolute', left: vx, top: vy, width: vw, height: vh, boxSizing: 'border-box', borderRadius: 14, background: mix('#15171d', GOLD, 0.1), border: `2.5px solid ${rgba(GOLD, 0.8)}`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 18, top: 10, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: GOLD, opacity: pull}}>instance : <span style={{color: LIL}}>Plus</span> <span style={{color: TEAL}}>Nat</span></div>
        {pull < 0.4 ? <div style={{position: 'absolute', left: 18, top: 4, fontFamily: MONO, fontSize: 24, whiteSpace: 'pre', opacity: 1 - pull * 2.5}}>{paintLean('Plus Nat ↦ Nat.add', 'r')}</div> : null}
      </div> : null}
      {/* emboss raises the filled field, plus := Nat.add, in relief */}
      {S.on('value') ? <div style={{position: 'absolute', left: vx + 18, top: vy + 50, fontFamily: MONO, fontSize: 32, whiteSpace: 'pre', color: C.text, opacity: cl01(pull * 2.5 - 1.2)}}>{'{'}<span style={{display: 'inline-block', width: 290}} />{'}'}</div> : null}
      {S.on('value') ? <Fx x={vx + 34} y={vy + 40} w={340} h={66} effects={fxE} style={{opacity: cl01(pull * 2.5 - 1.2)}}>
        <div style={{position: 'absolute', left: 8, top: 10 - 4 * relief, padding: '0 12px', height: 44, lineHeight: '44px', borderRadius: 8, background: GOLD, fontFamily: MONO, fontSize: 30, fontWeight: 800, color: '#15171d', whiteSpace: 'pre',
          boxShadow: `0 ${6 * relief}px ${12 * relief}px rgba(0,0,0,0.55)`}}>{PLUS_NAT_VALUE.slice(2, -2)}</div>
      </Fx> : null}
      {S.on('call') ? <>
        <div style={{position: 'absolute', left: 120, top: 482, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: LIL, border: `2.5px dashed ${rgba(LIL, 0.8)}`, borderRadius: 10, padding: '4px 14px', opacity: S.ease('call', 12)}}>[Plus α]</div>
        <Lab x={120} y={540} s={24} c={C.dim} o={S.ease('call', 12, 8)}>at each call: a value for every bracket</Lab>
      </> : null}
      <Svg><Arrow x1={VX - 14} y1={VY + 56} x2={300} y2={505} at="call" d={10} color={rgba(GOLD, 0.8)} w={4} bend={-20} /></Svg>
    </div>
    {/* two columns */}
    {cols > 0 ? <div style={{position: 'absolute', inset: 0, opacity: cols}}>
      <div style={{position: 'absolute', left: 120, top: 598, width: 1680, height: 2, background: C.line}} />
      <div style={{position: 'absolute', left: 980, top: 620, width: 2, height: 360, background: C.line}} />
      <Lab x={120} y={616} s={28} c={TEAL}>ordinary implicit: <span style={{color: C.text}}>solved from the types</span></Lab>
      <Lab x={1020} y={616} s={28} c={LIL} o={S.ease('inst', 12)}>instance implicit: <span style={{color: C.text}}>looked up in the table</span></Lab>
    </div> : null}
    {S.on('ord') ? <>
      <div style={{position: 'absolute', left: callG.x, top: callG.y, opacity: S.ease('ord', 12), border: `2px solid ${C.line}`, background: '#111318', borderRadius: 14, padding: '8px 24px', fontFamily: MONO, fontSize: callG.s, whiteSpace: 'pre'}}>{paintLean(UNIF_CALL, 'c')}</div>
      <Illus x={callG.x + 400} y={callG.y + 20} t="for example" o={S.ease('ord', 12)} />
      <div style={{position: 'absolute', left: sig.x, top: sig.y, opacity: S.ease('ord', 12, 8), fontFamily: MONO, fontSize: sig.s, whiteSpace: 'pre'}}>
        <span style={{color: C.text}}>{'{'}</span><span style={{color: solved > 0.5 ? TEAL : C.text}}>{solved > 0.5 ? 'Nat' : 'α'}</span><span style={{color: C.text}}>{'}'}</span>{paintLean(' → [ToString α] → α → IO Unit', 's')}
      </div>
    </> : null}
    {S.on('unif') ? <Lab x={fiveX - 30} y={fiveY + 44} s={24} c={TEAL} mono o={S.ease('unif', 10)}>5 : Nat</Lab> : null}
    <Svg><Thread x1={fiveX + 10} y1={fiveY + 80} x2={sigCol(1) + 8} y2={sig.y + 2} bend={-10} p={S.ease('unif', 18, 8)} /></Svg>
    <HiBox x={sigCol(0) - 4} y={sig.y - 2} w={(solved > 0.5 ? 5 : 3) * sig.s * 0.6 + 8} h={sig.s * 1.45 + 4} c={TEAL} p={solved} />
    {S.on('solves') ? <Lab x={sig.x} y={sig.y + 60} s={24} c={C.dim} o={S.ease('solves', 12, 40)}>the one value that makes the types fit</Lab> : null}
    {S.on('inst') ? <>
      <div style={{position: 'absolute', left: brk.x, top: brk.y, opacity: S.ease('inst', 12), fontFamily: MONO, fontSize: brk.s, fontWeight: 700, color: LIL, border: `2.5px solid ${rgba(LIL, 0.8)}`, borderRadius: 12, padding: '4px 18px', background: rgba(LIL, 0.08)}}>[ToString Nat]</div>
      <div style={{position: 'absolute', left: brk.x + 10, top: brk.y + 74, width: 360, height: 56, boxSizing: 'border-box', borderRadius: 12, border: `2.5px dashed ${rgba(C.dim, 0.7 * (1 - carry))}`, opacity: S.ease('inst', 12, 6)}} />
    </> : null}
    <Svg><Arrow x1={brk.x + 300} y1={brk.y} x2={tg.left - 10} y2={tg.rowMid('tsp')} at="table" color={rgba(LIL, 0.8)} w={4} dash bend={-40} dur={10} /></Svg>
    {carry > 0 ? <div style={{position: 'absolute', left: lerp(cardFrom.x, cardTo.x, carry), top: lerp(cardFrom.y, cardTo.y, carry), width: 340, height: 46, boxSizing: 'border-box', borderRadius: 10, border: `2.5px solid ${GOLD}`, background: mix('#15171d', GOLD, 0.16),
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: GOLD, whiteSpace: 'nowrap', boxShadow: '0 10px 22px rgba(0,0,0,0.5)'}}>a ToString Nat value</div> : null}
  </>);
};
