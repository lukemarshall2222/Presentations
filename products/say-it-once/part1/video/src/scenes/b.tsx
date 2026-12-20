// Checking for none: first and third, the nesting as a leaning stack (Matter.js), two jobs split apart (chromaticAberration),
// and andThen on the coupling.
import React, {useMemo} from 'react';
// @ts-ignore: matter-js ships no types here
import Matter from 'matter-js';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {C, FONT, MONO, H, Svg, useS, rgba} from '../kit';
import {LeanCard, Info, leanGeom, paintLean} from '../lean';
import {Fx, Illus, Lab} from '../motifs';
import {Coupling, Ctor, couplingGeom} from '../coupling';
import {Code, codeW, codeH, VChip, Sketch, cl01, lerp, smooth, mix} from '../world';
import {FIRST, FT_MATCH, FT_EVALS, FT_OUT, FTFS_MATCH, ANDTHEN_OPT, ANDTHEN_EVALS, ANDTHEN_OUT, SKETCH_CS} from '../code';

const stagger = (S: ReturnType<typeof useS>, k: string, i: number, per = 4, d = 0) => S.at(k, d + i * per);

// ------------------------------------------------------------------ S0201 First and third
const FTL = [...FT_MATCH.split('\n'), ...FT_EVALS.split('\n')];
const FT = {x: 100, y: 330, s: 28};
export const S0201: React.FC = () => {
  const S = useS();
  const g = leanGeom(FT.x, FT.y, FT.s);
  const mv = S.on('two') ? smooth(S.lin('two', 24)) : 0;
  const fx = lerp(100, 1110, mv), fy = lerp(300, 236, mv), fs = lerp(34, 24, mv);
  const W = codeW(FTL, FT.s);
  const box = (k: string, a: number, b: number, col: number, d: number) => {
    if (!S.on(k, d)) return null;
    const p = S.ease(k, 18, d);
    const x = g.col(col) - 10, y = g.line(a) - 3, w = g.col(28) - x, h = g.line(b + 1) - y + 2;
    const per = 2 * (w + h);
    return <rect x={x} y={y} width={w} height={h} rx={10} fill={rgba(C.violet, 0.05 * p)} stroke={C.violet} strokeWidth={3} strokeDasharray={`${per} ${per}`} strokeDashoffset={per * (1 - p)} />;
  };
  // the chips run down the code: 10 to some first, 30 to some third, the pair at the last line
  const rowX = [1230, 1360, 1490], rowY = 470;
  const f10 = S.on('run', 6) ? smooth(S.lin('run', 18, 6)) : 0, f30 = S.on('run', 22) ? smooth(S.lin('run', 18, 22)) : 0;
  const pair = S.on('run', 40) ? S.sp('run', 40) : 0;
  const gone = S.on('short') ? S.ease('short', 10) : 0;
  const short2 = S.on('short', 8) ? S.sp('short', 8) : 0;
  const t10 = [g.col(19) + 40, g.mid(4)], t30 = [g.col(21) + 40, g.mid(7)], tp = [g.col(26) + 80, g.mid(8)];
  const arc = (p: number) => -Math.sin(Math.PI * p) * 80;
  return (<>
    <H at="first">First and third</H>
    <LeanCard x={fx} y={fy} w={codeW(FIRST.split('\n'), fs)} s={fs} at="first" lines={FIRST.split('\n').map((t, i) => ({t, at: S.at('first', i * 6)}))}
      marks={[{at: 'nofirst', line: 1, a: 26, b: 34, c: C.teal}]} />
    {S.on('nofirst') ? <Lab x={fx + 26 * fs * 0.6} y={fy + 2 * fs * 1.45 + fs + 18} s={24} c={C.teal} o={S.ease('nofirst', 10) * (1 - mv)}>an empty list has no first entry</Lab> : null}
    <LeanCard x={FT.x} y={FT.y} w={W} s={FT.s} at="two" d={20}
      lines={FTL.map((t, i) => (i < 8 ? {t, at: stagger(S, 'two', i, 3, 20)} : {t, at: i === 8 ? 'run' : 'short'}))}
      hl={[{at: 'if1', a: 3, b: 3, c: C.violet, until: 'if2'}, {at: 'if2', a: 4, b: 5, c: C.violet, until: 'run'}, {at: S.at('short', 16), a: 6, b: 6, c: C.violet}]} />
    <Svg>{box('match', 2, 8, 2, 0)}{box('match', 5, 8, 4, 12)}</Svg>
    {/* the list, then its values running down the code */}
    {S.on('run') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - gone}}>
      <Lab x={rowX[0] - 60} y={rowY - 90} s={26} c={C.dim} mono wt={600}>[10, 20, 30]</Lab>
      <VChip x={lerp(rowX[0], t10[0], f10)} y={lerp(rowY, t10[1], f10) + arc(f10)} t="10" s={34} o={S.ease('run', 8)} />
      <VChip x={rowX[1]} y={rowY} t="20" s={34} o={S.ease('run', 8) * (1 - 0.6 * f10)} />
      <VChip x={lerp(rowX[2], t30[0], f30)} y={lerp(rowY, t30[1], f30) + arc(f30)} t="30" s={34} o={S.ease('run', 8)} />
      {pair > 0 ? <VChip x={tp[0]} y={tp[1]} t="(10, 30)" s={30} o={Math.min(1, pair * 1.5)} style={{transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * pair})`}} /> : null}
    </div> : null}
    {short2 > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, short2 * 1.5)}}>
      <Lab x={rowX[0] - 60} y={rowY - 90} s={26} c={C.dim} mono wt={600}>[10, 20]</Lab>
      <VChip x={rowX[0]} y={rowY} t="10" s={34} /><VChip x={rowX[1]} y={rowY} t="20" s={34} />
      <div style={{position: 'absolute', left: rowX[2] - 44, top: rowY - 30, width: 88, height: 60, border: `2.5px dashed ${rgba(C.slate, 0.55)}`, borderRadius: 12}} />
      {S.on('short', 16) ? <div style={{position: 'absolute', left: g.col(18) + 20, top: g.mid(6), transform: 'translateY(-50%)', opacity: S.ease('short', 10, 16)}}><Ctor k="none" s={26} /></div> : null}
    </div> : null}
    <Info x={1130} y={600} w={560} s={28} at="run" d={46} lines={[{t: FT_OUT.split('\n')[0], at: S.at('run', 46)}, {t: FT_OUT.split('\n')[1], at: S.at('short', 24)}]} />
    <Illus x={1130} y={560} t="for example" o={S.ease('run', 10, 46)} />
  </>);
};

// ------------------------------------------------------------------ S0202 And another, and another (Matter.js composite stack)
const FL = FTFS_MATCH.split('\n');
const SLABS = [[1, 4], [4, 7], [7, 10], [10, 14]].map(([a, b], i) => ({lines: FL.slice(a, b).map(l => l.slice(2 + 2 * i)), indent: 2 + 2 * i}));
const SS = 24, SW = 640, PAD = 12, GY = 930, SX0 = 150;
const slabH = (n: number) => n * SS * 1.45 + PAD * 2;
type Snap = {x: number; y: number; a: number}[];
const bakeStack = (F5: number, F7: number, N: number): Snap[] => {
  const {Engine, Bodies, Body, Composite} = Matter;
  (Matter.Common as any)._seed = 5;
  const e = Engine.create();
  e.gravity.y = 1;
  const ground = Bodies.rectangle(960, GY + 50, 2400, 100, {isStatic: true, friction: 1});
  let top = GY;
  const mk = (i: number, yTop: number) => {
    const h = slabH(SLABS[i].lines.length);
    return Bodies.rectangle(SX0 + SLABS[i].indent * SS * 0.6 + SW / 2, yTop + h / 2, SW, h, {friction: 0.95, frictionStatic: 1, restitution: 0.05, density: 0.002, chamfer: {radius: 6}});
  };
  const b0 = mk(0, top - slabH(3)); top -= slabH(3);
  const b1 = mk(1, top - slabH(3)); top -= slabH(3);
  Composite.add(e.world, [ground, b0, b1]);
  const bodies: any[] = [b0, b1, null, null];
  for (let k = 0; k < 20; k++) Engine.update(e, 1000 / 30 / 4);
  const out: Snap[] = [];
  for (let f = 0; f < N; f++) {
    if (f === F5 + 10) { const t = bodies[1].bounds.min.y; bodies[2] = mk(2, t - slabH(3) - 300); Composite.add(e.world, bodies[2]); }
    if (f === F7 + 4) { const t = bodies[2].bounds.min.y; bodies[3] = mk(3, t - slabH(4) - 300); Composite.add(e.world, bodies[3]); }
    out.push(bodies.map(b => (b ? {x: b.position.x, y: b.position.y, a: b.angle} : {x: 0, y: -999, a: 0})));
    for (let k = 0; k < 6; k++) Engine.update(e, 1000 / 30 / 6);
  }
  return out;
};
export const S0202: React.FC = () => {
  const S = useS();
  const F5 = S.at('fifth'), F7 = S.at('seventh'), N = F7 + 60;
  const lean = S.on('seventh', 30) ? smooth(S.lin('seventh', 26, 30)) : 0;
  const snaps = useMemo(() => bakeStack(F5, F7, N), [F5, F7, N]);
  const snap = snaps[Math.max(0, Math.min(N - 1, S.f))];
  const noneLit = (i: number) => (S.on('none', i * 5) ? S.ease('none', 10, i * 5) : 0);
  const sameLit = S.on('same') ? S.ease('same', 10) * (1 - S.lin('count', 10)) : 0;
  const count = S.on('count') ? S.sp('count') : 0;
  return (<>
    <H at={0}>And another, and another</H>
    {/* the ground plate: the def line */}
    <div style={{position: 'absolute', left: SX0 - 20, top: GY, width: 1080, height: 52, boxSizing: 'border-box', borderRadius: 10, background: 'linear-gradient(180deg, #2c3240, #1c2029)', border: `2px solid ${C.line}`, fontFamily: MONO, fontSize: SS, lineHeight: '48px', paddingLeft: 20, whiteSpace: 'pre'}}>{paintLean(FL[0], 'def')}</div>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, clipPath: 'inset(204px 0 0 0)'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${SX0 + 8 * SS * 0.6 + SW}px ${GY}px`, transform: `rotate(${4.5 * lean}deg)`}}>
    {SLABS.map((sl, i) => {
      const p = snap[i];
      if (p.y < -900) return null;
      const h = slabH(sl.lines.length);
      return (
        <div key={i} style={{position: 'absolute', left: p.x - SW / 2, top: p.y - h / 2, width: SW, height: h, transform: `rotate(${p.a}rad)`, boxSizing: 'border-box', borderRadius: 8,
          background: 'linear-gradient(180deg, #343b4b, #232834 70%, #1a1e27)', border: `2px solid #4d5668`, borderBottom: '7px solid #141820', boxShadow: '0 14px 26px rgba(0,0,0,0.5)', padding: `${PAD - 2}px 0`}}>
          <div style={{position: 'absolute', left: 6, right: 6, top: 4, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.12)'}} />
          {sl.lines.map((l, j) => {
            const lit = j === 1 ? noneLit(i) : 0;
            const sl2 = i === 3 && j < 3 ? sameLit : 0;
            return <div key={j} style={{fontFamily: MONO, fontSize: SS, lineHeight: `${SS * 1.45}px`, whiteSpace: 'pre', paddingLeft: 18, background: lit > 0 ? rgba(C.gold, 0.18 * lit) : sl2 > 0 ? rgba(C.blue, 0.14 * sl2) : undefined, boxShadow: lit > 0 ? `inset 5px 0 0 ${rgba(C.gold, lit)}` : undefined}}>{paintLean(l, `s${i}${j}`)}</div>;
          })}
        </div>
      );
    })}
    </div>
    </div>
    {count > 0 ? <div style={{position: 'absolute', left: 1240, top: 380, opacity: Math.min(1, count * 1.5), transform: `translateY(${(1 - count) * 30}px)`, fontFamily: FONT}}>
      <div style={{fontSize: 120, fontWeight: 800, color: C.text, lineHeight: 1}}>14 <span style={{fontSize: 48, fontWeight: 700, color: C.dim}}>lines</span></div>
      <div style={{fontSize: 120, fontWeight: 800, color: C.text, lineHeight: 1.1}}>4 <span style={{fontSize: 48, fontWeight: 700, color: C.dim}}>lookups</span></div>
      {S.on('none') ? <div style={{marginTop: 34, fontFamily: MONO, fontSize: 34, fontWeight: 700, opacity: S.ease('none', 12, 16)}}><span style={{color: C.gold}}>4 ×</span> {paintLean('| none => none', 'n4')}</div> : null}
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 Two jobs at once (chromaticAberration)
const TJ = {x: 100, y: 240, s: 26};
const NONE_LINES = [2, 5, 8, 11]; // 0-based lines of FTFS_MATCH that are "| none => none"
export const S0203: React.FC = () => {
  const S = useS();
  const g = leanGeom(TJ.x, TJ.y, TJ.s);
  const W = codeW(FL, TJ.s), Hh = codeH(FL.length, TJ.s);
  const amt = S.on('two') ? 46 * smooth(S.lin('two', 30)) : 0;
  const swap = S.on('two', 26) ? smooth(S.lin('two', 14, 26)) : 0; // from the aberrated card to two clean layers
  const sep = S.on('two', 30) ? smooth(S.lin('two', 36, 30)) : 0;
  const goldLit = S.on('get') ? S.ease('get', 10) * (1 - 0.5 * S.lin('check', 10)) : 0;
  const blueLit = S.on('check') ? S.ease('check', 10) : 0;
  const col = S.on('four') ? smooth(S.lin('four', 24)) : 0;
  const fold = S.on('lift') ? smooth(S.lin('lift', 16)) : 0;
  const up = S.on('lift', 14) ? smooth(S.lin('lift', 24, 14)) : 0;
  const GOLD = mix(C.gold, C.text, 0.35), BLUE = '#9cc4ff';
  const colX = 1400, colY0 = 420;
  return (<>
    <H at={0}>Two jobs at once</H>
    {swap < 1 ? (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 1}}>
        <Fx x={TJ.x - 30} y={TJ.y - 30} w={W + 60} h={Hh + 60} effects={[chromaticAberration({amount: amt, angle: 0})]}>
          <div style={{position: 'absolute', left: 20, top: 20, width: W + 20, height: Hh + 20, borderRadius: 20, background: '#0b0d11'}} />
          <LeanCard x={30} y={30} w={W} s={TJ.s} lines={FL} />
        </Fx>
      </div>
    ) : null}
    {swap > 0 ? <>
      {/* the card's frame stays as a faint outline */}
      <div style={{position: 'absolute', left: TJ.x - 30 * sep, top: TJ.y, width: W, height: Hh, borderRadius: 16, border: `2px solid ${rgba(C.line, 1 - 0.6 * sep)}`, background: rgba('#111318', 1 - 0.85 * sep), opacity: swap}} />
      <Code x={TJ.x - 30 * sep} y={TJ.y} w={W} s={TJ.s} lines={FL} plain={GOLD} show={i => (NONE_LINES.includes(i) ? 0 : 1)} o={swap}
        style={{background: 'transparent', border: '2px solid transparent', boxShadow: 'none', textShadow: goldLit > 0 ? `0 0 ${14 * goldLit}px ${rgba(C.gold, 0.6 * goldLit)}` : undefined}} />
      {NONE_LINES.map((li, k) => {
        const ind = 2 + 2 * k;
        const x0 = g.col(ind) + 560 * sep, y0 = g.line(li + 1);
        const x1 = colX, y1 = colY0 + k * TJ.s * 1.6;
        let x = lerp(x0, x1, col), y = lerp(y0, y1, col);
        let o = swap;
        if (fold > 0) { y = lerp(y, colY0, fold); if (k > 0) o *= 1 - fold; }
        if (up > 0) { x = lerp(x, 1520, up); y = lerp(y, 212, up); }
        return <div key={k} style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: TJ.s, lineHeight: `${TJ.s * 1.45}px`, whiteSpace: 'pre', color: BLUE, opacity: o,
          textShadow: blueLit > 0 ? `0 0 ${14 * blueLit}px ${rgba(C.blue, 0.8 * blueLit)}` : undefined}}>| none =&gt; none</div>;
      })}
      {up > 0 ? <div style={{position: 'absolute', left: 1520 - 200, top: 208, width: 180, height: TJ.s * 1.45 + 8, boxSizing: 'border-box', border: `2.5px dashed ${rgba(C.blue, 0.7)}`, borderRadius: 10, opacity: up,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>a name?</div> : null}
      {S.on('get') ? <Lab x={TJ.x - 30 * sep} y={TJ.y + Hh + 20} s={28} c={C.gold} o={S.ease('get', 12)}>getting the entries out</Lab> : null}
      {S.on('check') ? <Lab x={TJ.x + 560} y={TJ.y + Hh + 20} s={28} c={C.blue} o={S.ease('check', 12) * (1 - col)}>checking each is there</Lab> : null}
      {S.on('copy') ? <Lab x={colX} y={colY0 - 70} s={28} c={C.blue} o={S.ease('four', 12) * (1 - fold)}>the same line, four times</Lab> : null}
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0204 andThen
const AL = [...ANDTHEN_OPT.split('\n'), '', ...ANDTHEN_EVALS.split('\n')];
const AC = {x: 100, y: 230, s: 26};
export const S0204: React.FC = () => {
  const S = useS();
  const CP = {x: 100, y: 600, s: 0.9};
  const cg = couplingGeom(CP.x, CP.y, CP.s);
  const noneP = S.on('none') ? S.lin('none', 46) : 0;
  const someP = S.on('some') ? S.lin('some', 54, 4) : 0;
  const isSome = S.on('some');
  const oldNone = isSome ? 1 - S.ease('some', 8) : 0;
  const cIn = S.on('helper', 10) ? S.sp('helper', 10) : 0;
  const qd = S.on('qd') ? S.sp('qd') : 0;
  return (<>
    <H at="helper">and-Then</H>
    <LeanCard x={AC.x} y={AC.y} w={codeW(AL, AC.s)} s={AC.s} at="helper" lines={AL.map((t, i) => (i === 5 ? {t, at: 'none'} : i === 6 ? {t, at: 'some'} : t))}
      hl={[{at: 'none', a: 3, b: 3, c: C.violet, until: 'some'}, {at: 'some', a: 4, b: 4, c: C.violet, until: 'qd'}]} />
    <Info x={1200} y={AC.y} w={420} s={28} at="none" d={30} lines={[{t: ANDTHEN_OUT.split('\n')[0], at: S.at('none', 30)}, {t: ANDTHEN_OUT.split('\n')[1], at: S.at('some', 52)}]} />
    <Illus x={1200} y={AC.y + 150} t="for example" o={S.ease('none', 10, 30)} />
    <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, cIn * 1.5), transform: `translateY(${(1 - cIn) * 40}px)`}}>
      <Coupling x={CP.x} y={CP.y} s={CP.s} label="andThen" tag="Option" left="opt" right="fun x => some (x + 1)"
        leftLit={S.on('opt') ? S.ease('opt', 10) * (1 - S.lin('fn', 10)) : 0} rightLit={S.on('fn') ? S.ease('fn', 10) * (1 - S.lin('none', 10)) : 0}
        kind={isSome ? 'pass' : 'drop'} p={isSome ? someP : noneP} frame={isSome ? {k: 'some', v: '4'} : {k: 'none'}} result={{k: 'some', v: '5'}}
        payloadO={isSome ? S.ease('some', 8) : 1} />
      {oldNone > 0 ? <div style={{position: 'absolute', left: cg.jx, top: cg.landY, transform: 'translate(-50%, -50%)', opacity: oldNone}}><Ctor k="none" s={28 * CP.s} /></div> : null}
    </div>
    {qd > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, qd * 1.5), transform: `translateX(${(1 - qd) * 40}px)`}}>
      <Sketch x={1110} y={cg.jy - 60} w={620} head="C#, Kotlin" lines={[SKETCH_CS]} s={30} />
      <Lab x={1110} y={cg.jy + 90} s={26} c={C.dim}>question-mark-dot does this job</Lab>
    </div> : null}
  </>);
};
void cl01;
