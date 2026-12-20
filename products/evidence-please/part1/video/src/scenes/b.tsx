// Propositions and evidence: two columns and a grey one; the control card punched; types and propositions alike;
// rfl's two sides as silhouettes; a theorem's proof checked in a lane of its own.
import React from 'react';
import {grayscale} from '@remotion/effects/grayscale';
import {outline} from '@remotion/effects/outline';
// @ts-ignore d3 has no types here
import * as d3 from 'd3';
import {C, FONT, MONO, H, Svg, In, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, leanGeom, paintLean, fixW} from '../lean';
import {Fx, Illus, Lab, Tick} from '../motifs';
import {NopeNode} from '../goal';
import {ControlCard, cardSize, PinPunch, Chain, lerp, smooth, cl01, PAPER} from '../world';
import {RFL_TWO, RFL_FIFTEEN, RFL_ERR1, RFL_ERR2, CHECK_PROP, CHECK_PROP_OUT, THM_DEF, THM, DEFPROP_WARN} from '../code';

// ------------------------------------------------------------------ S0101 True, false, or neither
type PC = {t: string; mono?: boolean; slot: number; at: string; d?: number; world?: boolean};
const LEFT: PC[] = [
  {t: '1 + 1 = 2', mono: true, slot: 0, at: 'c1'},
  {t: 'addition is commutative', slot: 1, at: 'all', d: 0},
  {t: 'there are infinitely many prime numbers', slot: 2, at: 'all', d: 7},
  {t: '1 + 1 = 15', mono: true, slot: 3, at: 'c2'},
  {t: 'Paris is the capital of France', slot: 4, at: 'c4', world: true},
  {t: 'Buenos Aires is the capital of South Korea', slot: 5, at: 'all', d: 14, world: true},
  {t: 'all birds can fly', slot: 6, at: 'c3', world: true},
];
const RIGHT: PC[] = [
  {t: '1 + green = ice cream', mono: true, slot: 0, at: 'n1'},
  {t: 'all capital cities are prime numbers', slot: 1, at: 'aren'},
  {t: 'at least one gorg is a fleep', slot: 2, at: 'n2'},
];
const PCard: React.FC<{c: PC; x: number; y0: number; w: number; dim?: number; under?: number}> = ({c, x, y0, w, dim = 1, under = 0}) => {
  const S = useS();
  if (!S.on(c.at, c.d ?? 0)) return null;
  const p = S.sp(c.at, c.d ?? 0);
  const y = y0 + c.slot * 80;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 66, opacity: Math.min(1, p * 1.5) * dim, transform: `translateX(${(1 - p) * -30}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${C.line}`}} />
      <div style={{position: 'absolute', left: 24, top: 0, height: 66, display: 'flex', alignItems: 'center', fontFamily: c.mono ? MONO : FONT, fontSize: c.mono ? 30 : 30, fontWeight: c.mono ? 500 : 600, color: C.text, whiteSpace: 'pre'}}>
        <span>{c.mono ? paintLean(c.t, 'pc') : c.t}</span>
        {under > 0 ? <div style={{position: 'absolute', left: 0, bottom: 10, height: 4, width: `${under * 100}%`, borderRadius: 2, background: C.red}} /> : null}
      </div>
    </div>
  );
};
export const S0101: React.FC = () => {
  const S = useS();
  const worldDim = 1 - 0.5 * S.ease('defs', 18);
  const gray = S.ease('mean', 30);
  const Y0 = 290;
  return (<>
    <H at="prop" color={C.teal}>True, false, or neither</H>
    <Lab x={100} y={232} s={28} c={C.teal} o={S.ease('c1', 12)}>Propositions</Lab>
    {LEFT.map((c, i) => <PCard key={i} c={c} x={100} y0={Y0} w={800} dim={c.world ? worldDim : 1} under={c.slot === 3 ? S.ease('false', 12) : 0} />)}
    {/* the right column, the only layer the grayscale reaches */}
    <Fx x={1010} y={222} w={830} h={Y0 - 222 + 3 * 80 + 10} effects={[grayscale({amount: gray})]}>
      <div style={{position: 'absolute', left: 10, top: 10, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.orange, opacity: S.ease('aren', 12)}}>Not propositions</div>
      {RIGHT.map((c, i) => <PCard key={i} c={c} x={10} y0={Y0 - 222} w={800} />)}
    </Fx>
    {S.on('mean') ? <Lab x={1020} y={Y0 + 3 * 80 + 20} s={26} c={C.slate} o={S.ease('mean', 16, 20)} wt={600}>not false, not true: outside</Lab> : null}
    {S.on('math') ? <div style={{position: 'absolute', left: 100, top: 886, opacity: S.ease('math', 14), transform: `translateY(${(1 - S.ease('math', 14)) * 14}px)`, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text}}>Lean: <span style={{color: C.teal}}>mathematical propositions only</span></div> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 A punch on the card
export const S0102: React.FC = () => {
  const S = useS();
  const fan = S.ease('fills', 22) * (1 - S.ease('race', 16));
  const cs = cardSize(3, 190), CX0 = 960 - cs.w / 2, CY0 = 400;
  const cardIn = S.on('race') ? S.sp('race', 8, {damping: 16}) : 0;
  const cx = CX0 + (1 - cardIn) * 900;
  // the punch: arrives on "punch", strikes box 1 then 2; box 3 on "three"; on "isn't", it searches and lifts away unused
  const t1 = S.at('punch', 12), t2 = S.at('punch', 40), t3 = S.at('three', 8);
  const strike = (t: number) => interpolate(S.f, [t - 6, t, t + 8], [0, 1, 0], CL);
  const boxCx = (i: number) => cx + cs.boxX(i) + 95, topY = CY0 + cs.boxY;
  let px = boxCx(0), py = topY - 70, po = 0;
  if (S.on('punch', -4)) {
    po = S.ease('punch', 10, -4);
    px = lerp(cx + cs.w + 120, boxCx(0), S.ease('punch', 12, -4));
    if (S.on(t1 + 10)) px = lerp(boxCx(0), boxCx(1), S.ease(t1 + 10, 16));
    if (S.on(t3 - 16)) px = lerp(boxCx(1), boxCx(2), S.ease(t3 - 16, 14));
    // searching for a box 7 that isn't there, then lifting away
    if (S.on('isnt', 6)) px = lerp(boxCx(2), cx + cs.w - 110, S.ease('isnt', 26, 6)) + Math.sin((S.f - S.at('isnt', 6)) / 7) * 18 * S.ease('isnt', 14, 6);
    const lift = S.ease('isnt', 22, 40);
    py = topY - 70 - lift * 260 + 115 * (strike(t1) + strike(t2) + strike(t3));
    po *= 1 - lift;
  }
  const punched = [S.on(t1) ? 1 : 0, S.on(t2) ? 1 : 0, S.on(t3) ? 1 : 0];
  const claim = S.ease('isnt', 16);
  const steps = 12;
  return (<>
    <H at="proof" color={C.gold}>A punch on the card</H>
    <In at="proof" x={100} y={236}><div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700}}><span style={{color: C.gold}}>proof</span>: a convincing argument</div></In>
    <In at="skip" x={100} y={300}><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text}}>Lean fills in the missing steps, and checks each one</div></In>
    {/* the fan of skipped steps */}
    {fan > 0 ? <Svg>
      {Array.from({length: steps}, (_, i) => {
        const y = 372 + i * 40 * fan, rot = (1 - fan) * -8;
        const tk = S.on('fills', 14 + i * 3) ? S.ease('fills', 5, 14 + i * 3) : 0;
        return (
          <g key={i} transform={`rotate(${rot} 110 352)`} opacity={fan}>
            <rect x={110} y={y} width={560 + (i % 3) * 60} height={9} rx={4} fill={rgba(C.slate, 0.55)} />
            <text x={110 + 560 + (i % 3) * 60 + 18} y={y + 14} fill={C.green} fontFamily={FONT} fontWeight={900} fontSize={26} opacity={tk}>✓</text>
          </g>
        );
      })}
      <text x={900} y={420} fill={C.slate} fontFamily={FONT} fontWeight={600} fontSize={24} opacity={fan}>steps a person would skip</text>
    </Svg> : null}
    {/* the control card and the punch */}
    {cardIn > 0 ? <Svg>
      <ControlCard x={cx} y={CY0} punched={punched.map((p, i) => p * interpolate(S.f, [[t1, t2, t3][i], [t1, t2, t3][i] + 3], [0.4, 1], CL))} />
      {po > 0 ? <g opacity={po}>
        <Chain x1={px} y1={py - 160} x2={px} y2={py - 84} sag={0} />
        <PinPunch x={px} y={py} s={0.9} n={S.on(t3 - 16) ? 3 : S.on(t1 + 10) ? 2 : 1} squeeze={strike(t1) + strike(t2) + strike(t3)} />
      </g> : null}
    </Svg> : null}
    {cardIn > 0 ? <Illus x={cx + cs.w - 170} y={CY0 + cs.h + 16} o={cardIn} /> : null}
    {claim > 0 ? <div style={{position: 'absolute', left: CX0 + 40, top: CY0 + cs.h + 40, opacity: claim, fontFamily: FONT, fontStyle: 'italic', fontSize: 40, fontWeight: 500, color: '#c9c3b6', transform: 'rotate(-2deg)', textDecoration: 'underline', textDecorationColor: rgba('#c9c3b6', 0.4)}}>“visited control 7”</div> : null}
    {S.on('isnt', 40) ? <Lab x={CX0 + 520} y={CY0 + cs.h + 50} s={28} c={C.slate} o={S.ease('isnt', 14, 40)} wt={600}>no box 7 to punch</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0103 Propositions are types
const COLS = [380, 960, 1540];
const TypeCard: React.FC<{x: number; y: number; t: string; at: string}> = ({x, y, t, at}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at);
  return (
    <div style={{position: 'absolute', left: x - 260, top: y, width: 520, height: 92, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 24}px)`,
      borderRadius: 16, background: rgba(C.teal, 0.1), border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 42, fontWeight: 700, color: C.teal, whiteSpace: 'pre', boxShadow: '0 16px 36px rgba(0,0,0,0.4)'}}>
      {t}
    </div>
  );
};
export const S0103: React.FC = () => {
  const S = useS();
  const rise = (k: string) => (S.on(k) ? S.sp(k, 0, {damping: 14, stiffness: 90}) : 0);
  const r1 = rise('nat'), r2 = rise('give');
  const j1 = S.ease('fn', 16), j2 = S.ease('checks', 16);
  const pulse1 = interpolate(S.f, [S.at('checks'), S.at('checks', 8), S.at('checks', 22)], [0, 1, 0], CL);
  const empty = S.ease('none', 16, 8);
  const TY = 330, VY = 640;
  const cap = (x: number, k: string, t: string) => S.on(k) ? <Lab x={x - 280} w={560} center y={TY - 62} s={26} c={C.dim} wt={600} o={S.ease(k, 12)}>{t}</Lab> : null;
  return (<>
    <H at="type" color={C.teal}>Propositions are types</H>
    {cap(COLS[0], 'says', 'what counts as a program of this type')}
    {cap(COLS[1], 'counts', "what counts as evidence that it's true")}
    {cap(COLS[2], 'none', 'no evidence exists')}
    <TypeCard x={COLS[0]} y={TY} t="Nat → List String" at="type" />
    <TypeCard x={COLS[1]} y={TY} t="1 + 1 = 2" at="prop" />
    <TypeCard x={COLS[2]} y={TY} t="1 + 1 = 15" at="none" />
    <Svg>
      {/* the teal joins: a value accepted by its type */}
      {[[COLS[0], j1, pulse1], [COLS[1], j2, 0]].map(([x, j, pl], i) => j > 0 ? (
        <g key={i}>
          <line x1={x} y1={TY + 96} x2={x} y2={TY + 96 + (VY - TY - 100) * j} stroke={C.teal} strokeWidth={5 + 4 * pl} strokeLinecap="round" />
          {j >= 1 ? <circle cx={x} cy={VY - 6} r={7} fill={C.teal} /> : null}
        </g>) : null)}
      {/* the empty space under the false one */}
      {empty > 0 ? <rect x={COLS[2] - 150} y={VY} width={300} height={84} rx={16} fill="none" stroke={rgba(C.slate, 0.8)} strokeWidth={3} strokeDasharray="12 10" opacity={empty} /> : null}
    </Svg>
    {r1 > 0 ? <div style={{position: 'absolute', left: COLS[0] - 150, top: VY + (1 - r1) * 200, width: 300, height: 84, opacity: Math.min(1, r1 * 1.5), borderRadius: 16, background: rgba(C.gold, 0.12), border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.gold, whiteSpace: 'pre'}}>{fixW('fun n => …')}</div> : null}
    {r1 > 0 ? <Illus x={COLS[0] - 52} y={VY + 104} t="sketch" o={Math.min(1, r1)} /> : null}
    {r2 > 0 ? <div style={{position: 'absolute', left: COLS[1] - 150, top: VY + (1 - r2) * 200, width: 300, height: 84, opacity: Math.min(1, r2 * 1.5), borderRadius: 42, background: `radial-gradient(circle at 35% 30%, #ffe2a8, ${C.gold})`, border: '3px solid #ffe7b8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 800, color: '#3a2a10', boxShadow: '0 12px 30px rgba(0,0,0,0.45)'}}>evidence</div> : null}
    {j1 >= 1 ? <Tick x={COLS[0] + 170} y={VY + 18} at="fn" d={16} s={44} /> : null}
    {j2 >= 1 ? <Tick x={COLS[1] + 170} y={VY + 18} at="checks" d={16} s={44} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0104 Reflexivity
// The two sides of each equation as silhouettes traced by the outline effect: they coincide, or they don't.
const GL = 128, GW = GL * 0.6; // glyph size and advance in the lab
const Glyph: React.FC<{t: string; x: number; y: number; o?: number; s?: number}> = ({t, x, y, o = 1, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: GL, fontWeight: 700, lineHeight: 1, color: '#323846', whiteSpace: 'pre', opacity: o, transform: `scale(${s})`, transformOrigin: '50% 50%'}}>{t}</div>
);
export const S0104: React.FC = () => {
  const S = useS();
  const card = {x: 100, y: 230, s: 30};
  const LX = 100, LY = 450, LW = 900, LH = 440;
  // pair A: 1 + 1 against 2
  const trace = S.ease('same', 20);
  const comp = S.ease('computes', 18);
  const slide = S.ease('accepted', 22, -6);
  const ax = 40, bx = 640, rowA = 30, rowB = 250;
  const twoA = ax + 2 * GW; // where "2" sits when 1 + 1 reduces in place
  const leftX = lerp(twoA, bx, slide);
  const agree = interpolate(slide, [0.85, 1], [0, 1], CL);
  // pair B: 2 against 15
  const bIn = S.ease('fifteen', 16);
  const bComp = S.ease('fifteen', 14, 18);
  const bSlide = S.ease('fifteen', 20, 40);
  const bLeft = lerp(twoA, bx + GW / 2, bSlide);
  const box = (t: string, on: number) => <span style={{display: 'inline-block', padding: '0 4px', borderRadius: 5, outline: `2.5px solid ${rgba(C.gold, on)}`, outlineOffset: 1}}>{t}</span>;
  const shape = S.ease('shape', 12);
  const e1 = RFL_ERR1.split('\n'), e2 = RFL_ERR2.split('\n');
  return (<>
    <H at="simple" color={C.gold}>Reflexivity</H>
    <LeanCard x={card.x} y={card.y} w={900} s={card.s} at="simple" lines={[RFL_TWO, '', {t: RFL_FIFTEEN, at: 'fifteen'}]}
      marks={[{at: 'rfl', line: 1, a: 35, b: 38, c: C.gold, out: 'same'}]} />
    <Tick x={card.x + 910} y={leanGeom(card.x, card.y, card.s).line(1) + 2} at="accepted" d={18} s={40} />
    <Tick x={card.x + 910} y={leanGeom(card.x, card.y, card.s).line(3) + 2} at="mismatch" s={40} cross />
    {S.on('rfl') ? <Lab x={1060} y={250} s={28} c={C.dim} wt={600} o={S.ease('rfl', 12) * (1 - S.ease('mismatch', 10))}>R-F-L: everything is <span style={{color: C.text}}>equal to itself</span></Lab> : null}
    {/* the silhouette lab */}
    {S.on('same') ? <>
      <Fx x={LX} y={LY} w={LW} h={LH} effects={[outline({width: 3, color: agree > 0.5 ? C.green : C.gold, opacity: trace})]}>
        {/* pair A */}
        <Glyph t="1 + 1" x={ax} y={rowA} o={1 - comp} />
        <Glyph t="2" x={leftX} y={rowA} o={comp} />
        <Glyph t="2" x={bx} y={rowA} />
        {/* pair B, the left side */}
        {bIn > 0 ? <><Glyph t="1 + 1" x={ax} y={rowB} o={bIn * (1 - bComp)} /><Glyph t="2" x={bLeft} y={rowB} o={bComp} /></> : null}
      </Fx>
      {/* the 15 gets a plain rose text stroke (outline, the heavy effect, is used once, above) */}
      {bIn > 0 ? <div style={{position: 'absolute', left: LX + bx, top: LY + rowB, fontFamily: MONO, fontSize: GL, fontWeight: 700, lineHeight: 1, color: '#323846', whiteSpace: 'pre', opacity: bIn, WebkitTextStroke: `6px ${C.red}`, paintOrder: 'stroke fill'}}>15</div> : null}
      <Lab x={LX + ax} y={LY + rowA + GL + 8} s={24} c={C.dim} o={trace * (1 - comp)}>left side</Lab>
      <Lab x={LX + bx} y={LY + rowA + GL + 8} s={24} c={C.dim} o={trace * (1 - agree)}>right side</Lab>
      {comp > 0 ? <Lab x={LX + ax} y={LY + rowA + GL + 8} s={24} c={C.gold} o={comp * (1 - slide)}>1 + 1 computes to 2</Lab> : null}
      {agree > 0 ? <Lab x={LX + bx} y={LY + rowA + GL + 8} s={26} c={C.green} o={agree}>the same</Lab> : null}
      {bSlide > 0.9 ? <Lab x={LX + bx} y={LY + rowB + GL + 8} s={26} c={C.red} o={interpolate(bSlide, [0.9, 1], [0, 1], CL)}>not the same</Lab> : null}
    </> : null}
    {/* the two messages */}
    <NopeNode x={1060} y={430} w={760} s={24} at="mismatch" lines={e1.map((l, i) => i === 3 ? <span key={i}>{'  '}{box('?m.16', shape)}{' = '}{box('?m.16', shape)}</span> : fixW(l, i))} />
    <NopeNode x={1060} y={720} w={760} s={24} at="isnt" lines={e2.map((l, i) => fixW(l, i))} />
    {S.on('mismatch') ? <Illus x={1820 - 190} y={438} t="output trimmed" o={S.ease('mismatch', 12)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0105 A theorem
// Checking lanes (illustration): four cores; two runs of one small file, scheduled by a tiny scheduler from a dependency list.
type Decl = {name: string; kind: 'def' | 'theorem'; dur: number; stmt?: number; deps: number[]};
const FILE: Decl[] = [
  {name: 'double', kind: 'def', dur: 2, deps: []},
  {name: 'double_two', kind: 'theorem', dur: 3, stmt: 0.5, deps: [0]},
  {name: 'quad', kind: 'def', dur: 2, deps: [0]},
  {name: 'quad_four', kind: 'theorem', dur: 3.5, stmt: 0.5, deps: [2]},
  {name: 'quad_pos', kind: 'theorem', dur: 2.5, stmt: 0.5, deps: [2]},
];
type Bar = {lane: number; t0: number; t1: number; label: string; kind: 'def' | 'stmt' | 'proof'};
const schedule = (asTheorems: boolean): Bar[] => {
  const bars: Bar[] = [];
  if (!asTheorems) { let t = 0; for (const d of FILE) { bars.push({lane: 0, t0: t, t1: t + d.dur, label: d.name, kind: 'def'}); t += d.dur; } return bars; }
  let t = 0; const free = [0, 0, 0, 0];
  for (const d of FILE) {
    if (d.kind === 'def') { bars.push({lane: 0, t0: t, t1: t + d.dur, label: d.name, kind: 'def'}); t += d.dur; continue; }
    bars.push({lane: 0, t0: t, t1: t + d.stmt!, label: '', kind: 'stmt'}); t += d.stmt!;
    // the proof drops into the first free lane, and nothing after it waits
    let best = 1; for (let l = 2; l < 4; l++) if (free[l] < free[best]) best = l;
    const s = Math.max(t, free[best]); bars.push({lane: best, t0: s, t1: s + d.dur, label: 'proof', kind: 'proof'}); free[best] = s + d.dur;
  }
  return bars;
};
const RUN_A = schedule(false), RUN_B = schedule(true);
const END_A = Math.max(...RUN_A.map(b => b.t1)), END_B = Math.max(...RUN_B.map(b => b.t1));
const Lanes: React.FC<{bars: Bar[]; end: number; y: number; title: string; at: string}> = ({bars, end, y, title, at}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const X0 = 560, X1 = 1780;
  const x = d3.scaleLinear().domain([0, END_A]).range([X0, X1]);
  const lane = d3.scaleBand().domain([0, 1, 2, 3]).range([y, y + 150]).padding(0.16);
  const speed = END_A / 140; // units per frame, the same for both runs
  const t = Math.max(0, (S.f - S.at(at, 8)) * speed);
  const o = S.ease(at, 10);
  const col = (k: Bar['kind']) => (k === 'def' ? C.blue : k === 'stmt' ? C.violet : C.green);
  return (
    <g opacity={o}>
      <text x={100} y={y + 26} fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28}>{title}</text>
      {[0, 1, 2, 3].map(l => (
        <g key={l}>
          <rect x={X0} y={lane(l)} width={X1 - X0} height={lane.bandwidth()} rx={6} fill={rgba(C.line, 0.35)} />
          <text x={X0 - 14} y={lane(l) + lane.bandwidth() * 0.72} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={20}>{`core ${l + 1}`}</text>
        </g>
      ))}
      {bars.map((b, i) => {
        if (t <= b.t0) return null;
        const t1 = Math.min(t, b.t1);
        const w = x(t1) - x(b.t0);
        return (
          <g key={i}>
            <rect x={x(b.t0) + 1} y={lane(b.lane)} width={Math.max(0, w - 2)} height={lane.bandwidth()} rx={6} fill={rgba(col(b.kind), 0.32)} stroke={col(b.kind)} strokeWidth={2} />
            {b.label && w > 90 ? <text x={x(b.t0) + 10} y={lane(b.lane) + lane.bandwidth() * 0.72} fill={C.text} fontFamily={MONO} fontSize={20}>{b.label}</text> : null}
          </g>
        );
      })}
      {t >= end ? <g opacity={interpolate(t - end, [0, END_A / 20], [0, 1], CL)}>
        <line x1={x(end)} y1={y - 8} x2={x(end)} y2={y + 158} stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" />
        <text x={x(end) + 10} y={y + 2} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={22}>done</text>
      </g> : null}
    </g>
  );
};
export const S0105: React.FC = () => {
  const S = useS();
  return (<>
    <H at={0} color={C.violet}>A theorem</H>
    <LeanCard x={100} y={222} w={420} s={26} at="check" lines={[CHECK_PROP]} />
    <Info x={560} y={214} w={330} s={26} at="prop" lines={[CHECK_PROP_OUT]} />
    {S.on('typeT') ? <div style={{position: 'absolute', left: 960, top: 222, opacity: S.ease('typeT', 12), fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, lineHeight: 1.45}}>
      <div><span style={{fontFamily: MONO, color: C.teal}}>Type</span>: the type of data types, like <span style={{fontFamily: MONO, color: C.teal}}>Nat</span>, <span style={{fontFamily: MONO, color: C.teal}}>String</span></div>
      <div><span style={{fontFamily: MONO, color: C.teal}}>Prop</span>: the type of propositions</div>
    </div> : null}
    <LeanCard x={100} y={330} w={820} s={26} at="thm" lines={[THM_DEF, '', THM]} hl={[{at: 'readers', a: 3, b: 3, c: C.violet}]} />
    {S.on('readers') ? <Lab x={960} y={350} s={26} c={C.dim} wt={600} o={S.ease('readers', 12)}>a proof: only that there is evidence matters</Lab> : null}
    <Svg>
      <Lanes bars={RUN_A} end={END_A} y={500} title="every one a def" at="value" />
      <Lanes bars={RUN_B} end={END_B} y={690} title="proofs as theorems" at="only" />
    </Svg>
    {S.on('value') ? <Illus x={1580} y={460} o={S.ease('value', 12)} /> : null}
    {S.on('side') ? <Lab x={100} y={850} s={22} c={C.slate} wt={600} o={S.ease('side', 12)}>lane timings drawn, not measured</Lab> : null}
    <Info x={560} y={846} w={1260} s={22} at="warns" c={C.orange} title="Lean warns" lines={[{t: DEFPROP_WARN, c: C.text}]} />
    {S.on('warns') ? <Illus x={1820 - 190} y={856} t="output trimmed" o={S.ease('warns', 12)} /> : null}
  </>);
};
