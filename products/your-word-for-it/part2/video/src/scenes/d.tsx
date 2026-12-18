// "Same name, different functions": three flys (K04 boil), the type's own first (rings), naming the trait,
// no self to go by, which Animal?, fully qualified (CCDIK arm).
import React from 'react';
import {rings} from '@remotion/effects/rings';
import {C, FONT, Svg, useS, rgba} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, paintRust} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import * as THREE from 'three';
import {CCDIKSolver} from 'three/examples/jsm/animation/CCDIKSolver.js';
import {boilSeed, Ortho} from '../gallery';
import {Tx, lerp, smooth, cl01, path, mono, dk, useUid, PILOT, WIZARD, HUMAN, DOG, ANIMAL, PAPER, BRASS, WOOD, WOOD2, WOODD, Bench, Ticket, Cap, WizHat, Peg, Sketch, Kennel, BreedSheet, youngAt} from '../world';
import {FLY_TRAITS, FLY_PILOT, FLY_WIZARD, FLY_HUMAN, FLY_DEFAULT_CALL, FLY_DEFAULT_OUT, E0034_HEAD, FLY_MAIN, FLY_OUT, HUMAN_FLY, BABY, BABY_MAIN, BABY_OUT, BABY_TRAIT_MAIN, E0790, BABY_FQ_MAIN, BABY_FQ_OUT, GENERAL} from '../code';

const first = (s: string) => s.split('\n')[0];

/** Something drawn on with a wipe from left to right (the hats, sketched on). */
const Wipe: React.FC<{x0: number; y0: number; w: number; h: number; p: number; children: React.ReactNode}> = ({x0, y0, w, h, p, children}) => {
  const id = useUid();
  if (p <= 0) return null;
  if (p >= 1) return <g>{children}</g>;
  return <g><clipPath id={id}><rect x={x0} y={y0} width={w * cl01(p)} height={h} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>;
};
/** The peg board where the hats hang. */
const PegBoard: React.FC<{x: number; y: number; w: number; h: number; pegs: number[]}> = ({x, y, w, h, pegs}) => (
  <g>
    <rect x={x + 8} y={y + 10} width={w} height={h} rx={8} fill="#000" opacity={0.35} />
    <rect x={x} y={y} width={w} height={h} rx={8} fill={WOOD} />
    {Array.from({length: 5}, (_, i) => <path key={i} d={`M${x + 10},${y + 18 + i * (h - 30) / 4} q${w / 2},${(i % 2 ? 6 : -6)} ${w - 20},0`} stroke={WOODD} strokeOpacity={0.5} strokeWidth={2} fill="none" />)}
    <rect x={x} y={y} width={w} height={6} rx={3} fill={WOOD2} />
    {pegs.map(px => <Peg key={px} x={px} y={y + 70} />)}
  </g>
);

// ------------------------------------------------------------------ S0301 Three methods called fly (K04 boil)
const HX = 1276, HY = 600; // the figure's hip centre
const HEAD = HY - 258;
const PEG1 = 1630, PEG2 = 1780, PEGY = 290;
export const S0301: React.FC = () => {
  const S = useS();
  const seed = boilSeed(S.f);
  const draw = smooth(S.lin('nothing', 45, 6));
  // the hats: sketched on at pilot / wizard, lifted to the pegs on "human"
  const capP = S.lin('pilot', 14), hatP = S.lin('wizard', 16);
  const capGo = smooth(S.lin('human', 26, 6)), hatGo = smooth(S.lin('human', 26, 0));
  const bobC = S.on('cap') ? Math.sin(cl01((S.f - S.at('cap')) / 24) * Math.PI) * 10 : 0;
  const bobH = S.on('up') ? Math.sin(cl01((S.f - S.at('up')) / 24) * Math.PI) * 14 : 0;
  const capX = lerp(HX + 4, PEG1, capGo), capY = lerp(HEAD - 26, PEGY + 70, capGo) - Math.sin(capGo * Math.PI) * 80 - bobC;
  const hatX = lerp(HX + 4, PEG2, hatGo), hatY = lerp(HEAD - 40, PEGY + 112, hatGo) - Math.sin(hatGo * Math.PI) * 120 - bobH;
  // arms: hanging, then flapping in wide arcs on "waves"
  const wave = S.on('waves', 4) ? smooth(S.lin('waves', 10, 4)) : 0;
  const ph = Math.sin((S.f - S.at('waves')) * 0.55);
  const arm = lerp(14, 92 + 64 * ph, wave);
  const tk = S.on('itself') ? S.sp('itself', 0, {damping: 14}) : 0;
  return (<>
    <RustCard x={60} y={190} s={22} code={FLY_TRAITS} at="nothing" d={10} type="nothing" typeDur={150} hl={[{line: 0, at: 'pilot', color: PILOT, from: 0, to: 11}, {line: 4, at: 'wizard', color: WIZARD, from: 0, to: 12}, {line: 8, at: 'human', color: HUMAN, from: 0, to: 13}]} />
    <RustCard x={390} y={190} s={20} code={FLY_PILOT} at="human" border={PILOT} hl={[{line: 2, at: 'cap', color: PILOT, from: 8, to: 51}]} />
    <RustCard x={390} y={404} s={20} code={FLY_WIZARD} at="human" d={10} border={WIZARD} hl={[{line: 2, at: 'up', color: WIZARD, from: 8, to: 24}]} />
    <RustCard x={390} y={618} s={20} code={FLY_HUMAN} at="own" border={HUMAN} hl={[{line: 0, at: 'itself', out: 'cap', color: C.gold, from: 0, to: 12}, {line: 2, at: 'waves', color: HUMAN, from: 8, to: 44}]} />
    <Lab x={390} y={826} s={26} c={HUMAN} o={S.ease('own', 12, 20)}>a plain impl block: a fly of Human's own</Lab>
    <Svg>
      {/* the sketch paper, pinned */}
      <g opacity={S.ease('nothing', 12)}>
        <rect x={1104} y={208} width={360} height={596} fill="#000" opacity={0.35} />
        <rect x={1096} y={200} width={360} height={596} fill={PAPER} />
        {[1118, 1434].map(px => <g key={px}><circle cx={px} cy={222} r={9} fill={BRASS} /><circle cx={px - 2} cy={220} r={3} fill="#fff6d8" /></g>)}
      </g>
      <Sketch x={HX} y={HY} seed={seed * 100} t={draw} aL={arm} aR={arm} />
      <PegBoard x={1548} y={PEGY - 70} w={312} h={210} pegs={[PEG1, PEG2]} />
      <Wipe x0={HX - 90} y0={HEAD - 120} w={180} h={120} p={capP}><Cap x={capX} y={capY} s={0.7} rot={capGo * -6} /></Wipe>
      <Wipe x0={HX - 90} y0={HEAD - 200} w={180} h={200} p={hatP}><WizHat x={hatX} y={hatY} s={0.52} rot={hatGo * 8} /></Wipe>
      {tk > 0 ? <g transform={`translate(0,${(1 - tk) * -50})`} opacity={cl01(tk * 2)}><Ticket x={1478} y={600} s={0.9} type="Human" tP={S.lin('itself', 16, 8)} tC={HUMAN} /></g> : null}
    </Svg>
    <Lab x={1478} y={804} s={24} c={C.dim} o={S.ease('itself', 12, 26)}>the order ticket</Lab>
  </>);
};

// ------------------------------------------------------------------ S0302 The type's own comes first (rings)
const CX = 380, CY = 640, SPD = 5;
const NEAR = 180, FAR = 460;
const ONWOOD: React.CSSProperties = {background: 'rgba(22,24,29,0.82)', padding: '4px 12px', borderRadius: 8};
/** rings, its only use: drawn inside a circle that grows from the call; frozen when it touches. */
const Wave: React.FC<{r: number; off: number; o: number}> = ({r, off, o}) => {
  if (r <= 0 || o <= 0) return null;
  const FX = 60, FY = 180, FW = 1180, FH = 2 * (CY - FY);
  return (
    <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: 1000 - FY, overflow: 'hidden', opacity: o}}>
      <Fx x={0} y={0} w={FW} h={FH} style={{clipPath: `circle(${r}px at ${CX - FX}px ${CY - FY}px)`}} effects={[rings({colors: ['#ffbf5ecc', '#ffbf5e66'], center: [(CX - FX) / FW, 0.5], thickness: 7, gap: 23, offset: off})]}>
        <div style={{position: 'absolute', inset: 0}} />
      </Fx>
    </div>
  );
};
const Block: React.FC<{x: number; y: number; t: string; c: string; lit?: number}> = ({x, y, t, c, lit = 0}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    <RustCard x={0} y={0} s={26} code={t} border={c} />
    {lit > 0 ? <div style={{position: 'absolute', left: -7, top: -7, width: t.length * 26 * 0.6 + 64 + 14, height: 83 + 14, borderRadius: 22, border: `4px solid ${C.gold}`, opacity: lit, boxShadow: `0 0 26px ${rgba(C.gold, 0.5 * lit)}`}} /> : null}
  </div>
);
export const S0302: React.FC = () => {
  const S = useS();
  // wave 1: from the call to impl Human, then still
  const s1 = S.at('picks'), r1 = Math.min(NEAR, Math.max(0, (S.f - s1) * SPD)), c1 = s1 + NEAR / SPD;
  const off1 = -Math.min(S.f - s1, NEAR / SPD) * SPD;
  const o1 = 1 - S.lin('if', 10);
  // wave 2: impl Human lifted away; the next ring reaches both trait blocks on "err"
  const s2 = S.at('if', 24), e2 = S.at('err'), sp2 = FAR / Math.max(1, e2 - s2);
  const r2 = Math.min(FAR, Math.max(0, (S.f - s2) * sp2)), off2 = -Math.min(Math.max(0, S.f - s2), e2 - s2) * sp2;
  const humanLit = S.f >= c1 ? cl01((S.f - c1) / 8) * (1 - S.lin('if', 8)) : 0;
  const lift = smooth(S.lin('if', 22));
  const both = S.on('err') ? cl01((S.f - e2) / 8) : 0;
  const dist = S.ease('both', 16);
  return (<>
    <Svg><Bench light={0.85} /></Svg>
    <Wave r={r1} off={off1} o={o1} />
    {S.on('if', 24) ? <Wave r={r2} off={off2} o={1} /> : null}
    {/* the call, a slip on the bench */}
    <div style={{position: 'absolute', left: CX - 140, top: CY - 32, width: 280, height: 64, borderRadius: 6, background: PAPER, boxShadow: '0 10px 22px rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 30, fontWeight: 700, color: '#2b2723'}}>person.fly();</div>
    <div style={{opacity: 1 - lift, transform: `translateY(${-lift * 160}px) scale(${1 + lift * 0.08})`, transformOrigin: '700px 640px'}}>
      <Block x={CX + NEAR} y={CY - 41} t={first(FLY_HUMAN)} c={HUMAN} lit={humanLit} />
    </div>
    <Block x={CX + 400} y={CY - 227 - 83} t={first(FLY_PILOT)} c={PILOT} lit={both} />
    <Block x={CX + 400} y={CY + 227} t={first(FLY_WIZARD)} c={WIZARD} lit={both} />
    <Lab x={CX + NEAR} y={CY + 56} s={26} c={HUMAN} o={humanLit} style={ONWOOD}>the type's own: nearest</Lab>
    {dist > 0 ? <Svg>
      {[-1, 1].map(sg => { const tx = CX + 400, ty = CY + sg * 227; return <g key={sg} opacity={dist}>
        <path d={`M${CX},${CY} L${lerp(CX, tx, dist)},${lerp(CY, ty, dist)}`} stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" />
        <circle cx={tx} cy={ty} r={7} fill={C.gold} />
      </g>; })}
    </Svg> : null}
    <Lab x={CX - 140} y={CY + 150} s={26} c={C.gold} o={dist} style={ONWOOD}>both the same distance</Lab>
    <RustCard x={1280} y={200} s={26} code={FLY_DEFAULT_CALL} at="call" />
    <TerminalCard x={1280} y={370} w={540} s={26} at="prints" d={-30} cmd="cargo run" lines={[{t: FLY_DEFAULT_OUT, at: 'prints', d: 4}]} />
    <CompilerMessage x={1240} y={720} s={20} at="err" text={E0034_HEAD} />
    <Illus x={1240} y={806} t="for example: no fly of Human's own" o={S.ease('err', 10, 8)} />
  </>);
};

// ------------------------------------------------------------------ S0303 Naming the trait
export const S0303: React.FC = () => {
  const S = useS();
  const CXc = 100, CYc = 220, cs = 34, g = rustGeom(CXc, CYc, cs);
  const TX = 660, TY = 232; // the active ticket
  const STX = 660, STY = 540, SS = 0.9, SG = 398; // the row of finished tickets
  const done = (k: string, d = 0) => smooth(S.lin(k, 18, d));
  const t1 = done('wiz', -6), t2 = done('arms', -2), t3 = cl01(S.lin('also', 34, 6));
  const tick = (i: number, mv: number) => ({x: lerp(TX, STX + i * SG, mv), y: lerp(TY, STY, mv) - Math.sin(mv * Math.PI) * 30, s: lerp(1, SS, mv)});
  // the third goes down, along under the row and up into its place, clear of the peg and the terminal
  const tick3 = (mv: number) => {
    const A = smooth(cl01(mv / 0.3)), B = smooth(cl01((mv - 0.3) / 0.45)), Cc = smooth(cl01((mv - 0.75) / 0.25));
    return {x: lerp(TX, STX + 2 * SG, B), y: lerp(lerp(TY, 770, A), STY, Cc), s: lerp(1, SS, smooth(mv))};
  };
  const a1 = tick(0, t1), a2 = tick(1, t2), a3 = tick3(t3);
  // the peg: cap for Pilot, hat for Wizard, nothing for the human's own
  const capO = S.ease('pilot', 12) * (1 - S.lin('wiz', 10)), hatO = S.ease('wiz', 12, 8) * (1 - S.lin('arms', 10));
  // the argument followed into the type box
  const refP = S.ease('ref', 18) * (1 - S.lin('wiz', 8, -8)), ref2 = S.ease('wiz', 18, 26) * (1 - S.lin('run', 8));
  const arrow = (line: number, p: number) => {
    if (p <= 0) return null;
    const x0 = g.colX(line === 1 ? 20 : 21) + 10, y0 = g.lineY(line), x1 = TX + 12, y1 = TY + 143;
    const d = `M${x0},${y0} C${x0 + 40},${y0} ${x1 - 40},${y1} ${x1},${y1}`;
    return <g><circle cx={x0} cy={y0} r={5} fill={C.teal} opacity={p} /><path d={d} fill="none" stroke={C.teal} strokeWidth={4} pathLength={1} strokeDasharray={`${p} 1`} />{p > 0.95 ? <path d={`M${x1 - 12},${y1 - 8} L${x1},${y1} L${x1 - 12},${y1 + 8}`} fill="none" stroke={C.teal} strokeWidth={4} /> : null}</g>;
  };
  const argLit = S.ease('arg', 10) * (1 - S.lin('name', 10));
  const nameLit = S.ease('name', 10);
  const box = (i: number, right: boolean, c: string, o: number) => <rect key={`${i}${right}`} x={STX + i * SG + (right ? 222 : 18) * SS - 4} y={STY + 104 * SS - 4} width={180 * SS + 8} height={78 * SS + 8} rx={6} fill="none" stroke={c} strokeWidth={4} opacity={o} />;
  return (<>
    <RustCard x={CXc} y={CYc} s={cs} code={FLY_MAIN} at="put" hl={[
      {line: 1, at: 'pilot', out: 'wiz', color: PILOT, from: 0, to: 5}, {line: 1, at: 'ref', out: 'wiz', color: C.teal, from: 11, to: 18},
      {line: 2, at: 'wiz', out: 'run', color: WIZARD, from: 0, to: 6}, {line: 2, at: 'wiz', d: 20, out: 'run', color: C.teal, from: 12, to: 19},
      {line: 3, at: 'arms', out: 'also', color: HUMAN, from: 0, to: 12},
      {line: 1, at: 'arg', out: 'name', color: C.teal, from: 11, to: 18}, {line: 2, at: 'arg', out: 'name', color: C.teal, from: 12, to: 19},
      {line: 1, at: 'name', color: C.orange, from: 0, to: 5}, {line: 2, at: 'name', color: C.orange, from: 0, to: 6},
    ]} />
    <RustCard x={CXc} y={520} s={30} code={HUMAN_FLY} at="also" border={HUMAN} />
    <Lab x={CXc} y={630} s={26} c={C.dim} o={S.ease('same', 12)}>the same as person.fly(), only longer</Lab>
    <Lab x={CXc} y={676} s={28} c={C.teal} o={S.ease('works', 12)}>fly takes self: an argument to go by</Lab>
    <Svg>
      {/* the peg beside the active ticket */}
      <g opacity={S.ease('pilot', 10)}>
        <rect x={1126} y={234} width={150} height={240} rx={8} fill="#000" opacity={0.35} />
        <rect x={1118} y={226} width={150} height={240} rx={8} fill={WOOD} />
        <rect x={1118} y={226} width={150} height={6} rx={3} fill={WOOD2} />
        <Peg x={1193} y={272} />
        <Cap x={1193} y={334} s={0.6} o={capO} />
        <WizHat x={1193} y={392} s={0.46} o={hatO} rot={4} />
      </g>
      {S.on('put', 10) ? <Ticket x={a1.x} y={a1.y} s={a1.s} o={S.ease('put', 12, 10)} no="27" type="Human" tP={S.lin('ref', 14, 20)} tC={HUMAN} trait="Pilot" rP={S.lin('pilot', 14)} rC={PILOT} lit={S.on('ref', 34) ? S.ease('ref', 8, 34) * (1 - S.lin('wiz', 8, -8)) : 0} /> : null}
      {S.on('wiz') ? <Ticket x={a2.x} y={a2.y} s={a2.s} o={S.ease('wiz', 10)} no="28" type="Human" tP={S.lin('wiz', 14, 40)} tC={HUMAN} trait="Wizard" rP={S.lin('wiz', 14, 4)} rC={WIZARD} lit={S.on('wiz', 54) ? S.ease('wiz', 8, 54) * (1 - S.lin('run', 10)) : 0} /> : null}
      {S.on('arms') ? <Ticket x={a3.x} y={a3.y} s={a3.s} o={S.ease('arms', 10)} no="29" type="Human" tP={S.lin('arms', 14, 6)} tC={HUMAN} cross={S.lin('arms', 12, 22)} /> : null}
      {arrow(1, refP)}
      {arrow(2, ref2)}
      {/* which type, which trait: lit on the filed tickets */}
      {argLit > 0 ? [0, 1].map(i => box(i, false, C.teal, argLit)) : null}
      {nameLit > 0 ? [0, 1].map(i => box(i, true, C.orange, nameLit)) : null}
    </Svg>
    <TerminalCard x={1310} y={226} w={550} s={26} at="run" cmd="cargo run" lines={FLY_OUT.split('\n').map((t, i) => ({t, at: ['cap', 'up', 'arms'][i], d: 2}))} />
  </>);
};

// ------------------------------------------------------------------ S0304 No self to go by
export const S0304: React.FC = () => {
  const S = useS();
  const KX = 1100, KY = 300, SX = 1480, SY = 290;
  const MX = 520, MY = 640, mg = rustGeom(MX, MY, 22);
  const kIn = S.on('shelter') ? S.sp('shelter', 0, {damping: 6, stiffness: 60}) : 0;
  const shIn = S.on('animal') ? S.sp('animal', 0, {damping: 14}) : 0;
  const tok = mg.colX(46);
  const ar = S.ease('call', 18, 24);
  const kLit = S.ease('spot', 10);
  return (<>
    <RustCard x={60} y={190} s={20} code={BABY} at="harder" type="harder" typeDur={46} hl={[
      {line: 1, at: 'assoc', out: 'shelter', color: C.gold, from: 4, to: 29},
      {line: 6, at: 'dog', color: DOG, from: 0, to: 10}, {line: 8, at: 'dog', d: 12, color: DOG, from: 8, to: 28},
      {line: 0, at: 'animal', color: ANIMAL, from: 0, to: 14}, {line: 12, at: 'animal', d: 40, color: ANIMAL, from: 0, to: 21},
      {line: 14, at: 'puppy', color: ANIMAL, from: 8, to: 29},
    ]} />
    <Lab x={500} y={238} s={26} c={C.gold} o={S.ease('assoc', 12) * (1 - S.lin('shelter', 12))}>no self: an associated function, not a method</Lab>
    <Svg>
      {kIn > 0 ? <g transform={`rotate(${(1 - kIn) * 16} ${KX} ${KY - 42})`} opacity={cl01(kIn * 3)}><Kennel x={KX} y={KY} name="Spot" p={S.lin('shelter', 26, 16)} lit={kLit} /></g> : null}
      {shIn > 0 ? <g transform={`translate(${(1 - shIn) * 200},0)`} opacity={cl01(shIn * 2)}><BreedSheet x={SX} y={SY} kind="Dog" young="puppy" under={S.lin('not', 16)} lit={S.ease('puppy', 10) * (1 - S.lin('call', 10, 10))} /></g> : null}
      {ar > 0 ? <g><path d={`M${tok},${MY - 6} C${tok},${MY - 70} ${KX + 20},${KY + 300} ${KX + 20},${KY + 236}`} fill="none" stroke={DOG} strokeWidth={4} pathLength={1} strokeDasharray={`${ar} 1`} />{ar > 0.95 ? <path d={`M${KX + 8},${KY + 252} L${KX + 20},${KY + 234} L${KX + 32},${KY + 252}`} fill="none" stroke={DOG} strokeWidth={4} /> : null}</g> : null}
    </Svg>
    <Lab x={690} w={240} y={436} s={26} c={DOG} o={kLit} style={{textAlign: 'right'}}>the shelter's answer</Lab>
    <Lab x={SX} y={SY + 270} s={26} c={ANIMAL} o={S.ease('not', 12, 10)}>the trait's answer</Lab>
    <RustCard x={MX} y={MY} s={22} code={BABY_MAIN} at="call" hl={[{line: 0, at: 'call', d: 8, color: C.blue, from: 38, to: 54}]} />
    <TerminalCard x={MX} y={760} w={600} s={24} at="call" d={20} cmd="cargo run" lines={[{t: BABY_OUT, at: 'spot'}]} />
  </>);
};

// ------------------------------------------------------------------ S0305 Which Animal?
const E0790_L = E0790.split('\n');
const PLUS_LINE = E0790_L[E0790_L.length - 1], PLUS_AT = PLUS_LINE.indexOf('+');
const E0790_BASE = E0790_L.slice(0, -1).join('\n') + '\n' + PLUS_LINE.replace(/\+/g, ' ') + '\u200b';
const SHEETS = [{x: 890, kind: 'Dog', young: 'puppy'}, {x: 1220, kind: 'Cat', young: 'kitten'}, {x: 1550, kind: 'Horse', young: 'foal'}];
export const S0305: React.FC = () => {
  const S = useS();
  const SY = 290, ms = 20, cw = ms * 0.6, lh = ms * 1.5;
  const sheetIn = (k: string | null) => (k === null ? S.ease('try', 12) : S.on(k) ? S.sp(k, 0, {damping: 13}) : 0);
  // the pointer: dog, then cat, then horse, then sweeping, unable to settle
  const u = S.on('guess') ? 1 + Math.sin((S.f - S.at('guess')) / 7 - Math.PI / 2) * -1 * 1 : S.on('horse') ? 1 + smooth(S.lin('horse', 10)) : S.on('cat') ? smooth(S.lin('cat', 10)) : 0;
  const uu = Math.max(0, Math.min(2, u));
  const ex = lerp(SHEETS[Math.floor(Math.min(uu, 1.999))].x, SHEETS[Math.min(2, Math.floor(Math.min(uu, 1.999)) + 1)].x, uu - Math.floor(Math.min(uu, 1.999))) + 150;
  const po = S.ease('other', 12) * (1 - S.lin('fix', 12));
  const typed = S.on('fix', 6) ? Math.round((PLUS_LINE.length - PLUS_AT) * S.lin('fix', 24, 6)) : 0;
  const flyLine = FLY_MAIN.split('\n')[1];
  const pulse = S.on('here') ? (0.5 + 0.5 * Math.sin((S.f - S.at('here')) / 4)) * (1 - S.lin('other', 10)) + S.ease('other', 10) * 0.6 : 0;
  return (<>
    <RustCard x={60} y={190} s={22} code={BABY_TRAIT_MAIN} at="try" hl={[{line: 0, at: 'an', out: 'here', color: ANIMAL, from: 38, to: 57}, {line: 0, at: 'here', color: C.red, from: 55, to: 57}]} />
    <Svg>
      <Ticket x={60} y={300} s={0.9} o={S.ease('try', 12, 6)} no="30" trait="Animal" rP={S.lin('an', 16)} />
      {pulse > 0 ? <rect x={60 + 18 * 0.9 - 5} y={300 + 104 * 0.9 - 5} width={180 * 0.9 + 10} height={78 * 0.9 + 10} rx={8} fill="none" stroke={C.red} strokeWidth={4} opacity={pulse} /> : null}
      {SHEETS.map((sh, i) => { const p = sheetIn(i === 0 ? null : i === 1 ? 'cat' : 'horse'); return p > 0 ? <g key={sh.kind} transform={`translate(0,${(1 - p) * -60})`} opacity={cl01(p * 2)}><BreedSheet x={sh.x} y={SY} kind={sh.kind} young={sh.young} /></g> : null; })}
      {po > 0 ? <g opacity={po}><path d={`M924,230 C${ex - 120},230 ${ex},236 ${ex},${SY - 8}`} fill="none" stroke={C.gold} strokeWidth={4} /><path d={`M${ex - 11},${SY - 22} L${ex},${SY - 6} L${ex + 11},${SY - 22}`} fill="none" stroke={C.gold} strokeWidth={4} /><circle cx={924} cy={230} r={6} fill={C.gold} /></g> : null}
    </Svg>
    <Illus x={1420} y={600} t="Cat and Horse: illustration" o={S.ease('cat', 10)} />
    <div style={{opacity: S.ease('with', 12) * (1 - S.lin('here', 10))}}>
      {S.on('with') ? <RustCard x={480} y={316} s={24} code={flyLine} at="with" hl={[{line: 0, at: 'with', d: 10, color: C.teal, from: 11, to: 18}]} /> : null}
      <Lab x={480} y={410} s={24} c={C.teal}>the argument gave the type</Lab>
    </div>
    <Lab x={480} y={330} w={380} s={26} c={C.red} o={S.ease('here', 12, 6) * (1 - S.lin('fix', 12))}>no argument, nothing for the type box</Lab>
    <CompilerMessage x={60} y={560} s={ms} at="doesnt" text={E0790_BASE}>
      {S.on('fix') ? <div style={{position: 'absolute', left: 32 + PLUS_AT * cw - 4, top: 22 + 11 * lh, width: 15 * cw + 8, height: lh, borderRadius: 5, background: rgba(C.green, 0.18), opacity: S.ease('fix', 10)}} /> : null}
      {typed > 0 ? <div style={{position: 'absolute', left: 32 + PLUS_AT * cw, top: 22 + 12 * lh, height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: ms, fontWeight: 700, whiteSpace: 'pre', color: C.green}}>{PLUS_LINE.slice(PLUS_AT, PLUS_AT + typed)}</div> : null}
    </CompilerMessage>
  </>);
};

// ------------------------------------------------------------------ S0306 Fully qualified (CCDIK arm, untried in the gallery)
const AX0 = 480, AY0 = 380, AW = 1380, AH = 620; // the arm's canvas
const BASE: [number, number] = [600, 922];
const LEN = [270, 250, 110];
const FQ_SHEETS = [{x: 700, kind: 'Dog', young: 'puppy'}, {x: 1030, kind: 'Cat', young: 'kitten'}, {x: 1360, kind: 'Horse', young: 'foal'}];
const FSY = 420;
const HOVER: [number, number] = [1150, 734];
const PUP: [number, number] = [youngAt(FQ_SHEETS[0].x, FSY)[0] + 6, FSY + 244];
type Pose = [number, number][];
const ARM_CACHE = new Map<string, Pose[]>();
/** Solves the arm with three.js's CCDIKSolver, frame by frame in order (each solve starts from the last pose). */
const bakeArm = (t0: number, t1: number, total: number): Pose[] => {
  const key = `${t0}:${t1}:${total}`;
  const hit = ARM_CACHE.get(key);
  if (hit) return hit;
  const Z = new THREE.Vector3(0, 0, 1);
  const root = new THREE.Bone(); root.position.set(BASE[0], -BASE[1], 0); root.rotation.z = -0.25;
  const b1 = new THREE.Bone(); b1.position.set(0, LEN[0], 0); b1.rotation.z = -1.1; root.add(b1);
  const b2 = new THREE.Bone(); b2.position.set(0, LEN[1], 0); b2.rotation.z = -0.5; b1.add(b2);
  const b3 = new THREE.Bone(); b3.position.set(0, LEN[2], 0); b2.add(b3);
  const tgt = new THREE.Bone();
  const world = new THREE.Object3D(); world.add(root); world.add(tgt);
  const mesh = {skeleton: {bones: [root, b1, b2, b3, tgt]}};
  // the solver places the wrist below the target; the hand then points straight up at it
  const solver = new CCDIKSolver(mesh as unknown as THREE.SkinnedMesh, [{target: 4, effector: 2, iteration: 16, links: [
    {index: 1, limitation: Z, rotationMin: new THREE.Vector3(0, 0, -2.7), rotationMax: new THREE.Vector3(0, 0, -0.2)}, {index: 0, limitation: Z},
  ]}] as never);
  const aim = (x: number, y: number) => {
    tgt.position.set(x, -(y + LEN[2]), 0); world.updateMatrixWorld(true); solver.update();
    b2.rotation.z = -(root.rotation.z + b1.rotation.z); world.updateMatrixWorld(true);
  };
  const pose = (): Pose => [root, b1, b2, b3].map(b => { const v = new THREE.Vector3().setFromMatrixPosition(b.matrixWorld); return [v.x, -v.y] as [number, number]; });
  const target = (f: number): [number, number] => {
    if (f < t0) return [HOVER[0] + Math.sin(f / 22) * 26, HOVER[1] + Math.sin(f / 15) * 12];
    const u = smooth((f - t0) / (t1 - t0));
    const h0: [number, number] = [HOVER[0] + Math.sin(t0 / 22) * 26, HOVER[1] + Math.sin(t0 / 15) * 12];
    return [lerp(h0[0], PUP[0], u), lerp(h0[1], PUP[1], u) - Math.sin(u * Math.PI) * 70];
  };
  for (let i = 0; i < 12; i++) aim(...target(0));
  const out: Pose[] = [];
  for (let f = 0; f <= total; f++) { aim(...target(f)); out.push(pose()); }
  ARM_CACHE.set(key, out);
  return out;
};
const ArmMesh: React.FC<{pose: Pose; lit: number[]; grip: number}> = ({pose, lit, grip}) => {
  const P = pose.map(([x, y]) => [x - AX0 - AW / 2, AY0 + AH / 2 - y] as [number, number]);
  const cols = [DOG, ANIMAL, C.blue];
  const ang = (i: number) => Math.atan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0]);
  const a3 = ang(2), [tx, ty] = P[3];
  return (<>
    {/* the clamp the arm stands on */}
    <mesh position={[P[0][0], P[0][1] - 26, -30]}><boxGeometry args={[190, 52, 70]} /><meshStandardMaterial color="#3b4150" metalness={0.3} roughness={0.5} /></mesh>
    <mesh position={[P[0][0], P[0][1] - 4, -10]}><cylinderGeometry args={[46, 56, 26, 40]} /><meshStandardMaterial color="#5a6170" metalness={0.3} roughness={0.45} /></mesh>
    {[0, 1, 2].map(i => { const [x0, y0] = P[i], [x1, y1] = P[i + 1], L = Math.hypot(x1 - x0, y1 - y0); return (
      <mesh key={i} position={[(x0 + x1) / 2, (y0 + y1) / 2, 0]} rotation={[0, 0, ang(i)]}><boxGeometry args={[L, i === 2 ? 22 : 30, 26]} /><meshStandardMaterial color="#b9c0cc" metalness={0.25} roughness={0.38} /></mesh>); })}
    {[0, 1, 2].map(i => (
      <mesh key={'j' + i} position={[P[i][0], P[i][1], 22]}><sphereGeometry args={[i === 0 ? 30 : 25, 40, 20]} /><meshStandardMaterial color={cols[i]} emissive={cols[i]} emissiveIntensity={0.12 + 0.85 * lit[i]} roughness={0.35} toneMapped={false} /></mesh>))}
    {/* the gripper: two jaws at the tip */}
    {[-1, 1].map(sg => (
      <mesh key={'g' + sg} position={[tx + Math.cos(a3) * 16 - Math.sin(a3) * sg * 14, ty + Math.sin(a3) * 16 + Math.cos(a3) * sg * 14, 10]} rotation={[0, 0, a3 + sg * 0.25]}><boxGeometry args={[40, 9, 18]} /><meshStandardMaterial color={grip > 0 ? '#ffbf5e' : '#8e96a4'} emissive="#ffbf5e" emissiveIntensity={0.8 * grip} toneMapped={false} roughness={0.4} /></mesh>))}
  </>);
};
export const S0306: React.FC = () => {
  const S = useS();
  const t0 = S.at('dogas', 20), t1 = S.at('dogas', 62);
  const poses = bakeArm(t0, t1, Math.round(S.dur * 30) + 2);
  const pose = poses[Math.max(0, Math.min(poses.length - 1, S.f))];
  const all = S.ease('every', 12) * (1 - S.lin('only', 12));
  const lit = [S.ease('type', 8), S.ease('trait', 8), S.ease('fn', 8)].map(v => Math.max(v * (1 - S.lin('every', 10)), all));
  const grip = Math.max(S.ease('args', 8) * (1 - S.lin('every', 10)), all);
  const arrived = S.on('dogas', 62);
  const gx = 844, gy = 880;
  return (<>
    <RustCard x={60} y={190} s={22} code={BABY_FQ_MAIN} at="fq" hl={[
      {line: 0, at: 'dogas', out: 'cc', color: C.gold, from: 38, to: 53}, {line: 0, at: 'cc', out: 'type', color: C.blue, from: 53, to: 66},
      {line: 0, at: 'type', color: DOG, from: 39, to: 42}, {line: 0, at: 'trait', color: ANIMAL, from: 46, to: 52}, {line: 0, at: 'fn', color: C.blue, from: 55, to: 64},
    ]} />
    <TerminalCard x={60} y={300} w={600} s={24} at="cc" d={-6} cmd="cargo run" lines={[{t: BABY_FQ_OUT, at: 'puppy'}]} />
    <Svg>
      <Ticket x={1120} y={190} s={0.9} no="30" type="Dog" tP={S.lin('dogas', 16, 6)} tC={DOG} trait="Animal" lit={S.ease('dogas', 10, 24) * (1 - S.lin('cc', 10))} />
      {FQ_SHEETS.map((sh, i) => <BreedSheet key={sh.kind} x={sh.x} y={FSY} kind={sh.kind} young={sh.young} lit={i === 0 && arrived ? S.ease('dogas', 10, 62) : 0} dim={i > 0 && arrived ? 0.35 * S.ease('dogas', 14, 62) : 0} />)}
      {/* the arm's shadow on the bench */}
      <path d={`M${pose.map(([x, y]) => `${x + 18},${y + 24}`).join(' L')}`} fill="none" stroke="#000" strokeOpacity={0.3} strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" />
    </Svg>
    <Illus x={1520} y={FSY - 34} />
    <Ortho x={AX0} y={AY0} w={AW} h={AH}><ArmMesh pose={pose} lit={lit} grip={grip} /></Ortho>
    <RustCard x={gx} y={gy} s={26} code={GENERAL} at="type" d={-4} hl={[
      {line: 0, at: 'type', color: DOG, from: 1, to: 5}, {line: 0, at: 'trait', color: ANIMAL, from: 9, to: 14}, {line: 0, at: 'fn', color: C.blue, from: 17, to: 25}, {line: 0, at: 'args', color: C.gold, from: 26, to: 59},
    ]} />
    <Illus x={gx} y={gy - 40} t="the general form" o={S.ease('type', 10)} />
    <Lab x={60} y={520} w={600} s={28} c={C.text} o={S.ease('every', 12)}>Every call could be written this way.</Lab>
    <Lab x={60} y={600} w={600} s={28} c={C.gold} o={S.ease('only', 12)}>Spell it out only when names clash.</Lab>
  </>);
};
