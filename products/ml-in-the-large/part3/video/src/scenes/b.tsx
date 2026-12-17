// Chapters 2–3: decorating structures (the name supply under dotGrid), decorating signatures (bound and free names).
import React from 'react';
import {dotGrid} from '@remotion/effects/dot-grid';
import {C, FONT, MONO, H, In, rgba, useS, Svg, Arrow} from '../kit';
import {Fx, Lab, Illus, ez, lerp, clamp01} from '../motifs';
import {DecoListing, decoGeom, NameChip} from '../deco';
import {STACK_D, USER1_D, USER2_D, STACKSIG_D, TRANSPSIG_D, SYMBOL_D} from '../code';
import {stackEx, namesOf} from '../names';
import {wordF} from './common';

// ================================================================ the name supply (S0201; called back in S0602 without the effect)
export const SUP = {x: 960, y: 640, w: 870, h: 240, grid: 30};
/** Centre (page coordinates) of supply cell (col, row). */
export const cellXY = (c: number, r: number) => ({x: SUP.x + (c + 0.5) * SUP.grid, y: SUP.y + (r + 0.5) * SUP.grid});

// ================================================================ S0201 Generative declarations
const DS = 30;
const L_STACK = {x: 70, y: 240}, L_U1 = {x: 70, y: 600}, L_U2 = {x: 960, y: 240};
const G_STACK = decoGeom(STACK_D, L_STACK.x, L_STACK.y, DS), G_U1 = decoGeom(USER1_D, L_U1.x, L_U1.y, DS), G_U2 = decoGeom(USER2_D, L_U2.x, L_U2.y, DS);
const SE = stackEx();
// the decorations the listings show are the model's: check them once, at load
const want = {n1: SE.env.Stack.name, t1: SE.env.Stack.types.stack, n2: SE.env.StackUser1.name, n38: SE.env.StackUser2.name, t23: SE.env.StackUser2.types.stack};
if (Object.entries(want).some(([k, v]) => k !== v)) throw new Error('S0201: listing decorations differ from the names model');
type Claim = {cue: string; g: typeof G_STACK; k: number; cell: [number, number]};
// each generative declaration claims a dot (struct … end and datatype); aliases and abbreviations claim none
const CLAIMS: Claim[] = [
  {cue: 'n1', g: G_STACK, k: 0, cell: [6, 2]},
  {cue: 't1', g: G_STACK, k: 2, cell: [13, 5]},
  {cue: 'n2', g: G_U1, k: 0, cell: [20, 1]},
  {cue: 'n38', g: G_U2, k: 0, cell: [9, 6]},
  {cue: 't23', g: G_U2, k: 2, cell: [25, 4]},
];
export const S0201: React.FC = () => {
  const S = useS();
  const id = 'S0201';
  const fly = 22;
  const arrive = (c: Claim) => S.at(c.cue) + fly;
  const subO = (cue: string) => (S.on(cue) ? ez(S, S.at(cue) + fly - 4, 8) : 0);
  // which subscript shows when: claimed ones when their dot lands; the rest with their declaration
  const oStack = (k: number) => (k === 0 ? subO('n1') : k === 2 ? subO('t1') : S.on('t1') ? ez(S, S.at('t1') + 30, 10) : 0);
  const oU1 = (k: number) => (k === 0 ? subO('n2') : S.on('a1') ? ez(S, S.at('a1'), 10) : 0);
  const oU2 = (k: number) => (k === 0 ? subO('n38') : k === 1 ? (S.on('a2') ? ez(S, S.at('a2'), 10) : 0) : subO('t23'));
  // reading the equations: glow pairs in turn
  const fRead = S.at('read');
  const fBoth = S.on('read') ? wordF(id, 'both') : 1e9, fN38 = S.on('read') ? wordF(id, 'thirty-eight', 1) : 1e9, fT23 = S.on('read') ? wordF(id, 'twenty-three', 1) : 1e9;
  const phase = S.f < fRead ? -1 : S.f < fN38 - 40 ? 0 : S.f < fT23 - 40 ? 1 : 2;
  const glow = (name: string, which: 'Stack' | 'U1' | 'U2', k: number) => {
    if (phase === 0 && name === 'n1' && ((which === 'U1' && k === 1) || (which === 'U2' && k === 1))) return C.green;
    if (phase === 1 && ((which === 'U1' && k === 0) || (which === 'U2' && k === 0))) return C.red;
    if (phase === 2 && ((which === 'Stack' && k === 2) || (which === 'U2' && k === 2))) return C.red;
    return undefined;
  };
  void fBoth;
  const small = S.on('small') ? ez(S, S.at('small'), 14) : 0;
  const sup = ez(S, S.at('gen'), 20);
  const field = sup * (1 - 0.6 * small);
  return (
    <>
      <H>Generative declarations</H>
      <DecoListing x={L_STACK.x} y={L_STACK.y} s={DS} code={STACK_D} subO={oStack} chip={(k, j, n) => ({glow: glow(n, 'Stack', k)})} />
      <DecoListing x={L_U1.x} y={L_U1.y} s={DS} code={USER1_D} subO={oU1} chip={(k, j, n) => ({glow: glow(n, 'U1', k)})} />
      <DecoListing x={L_U2.x} y={L_U2.y} s={DS} code={USER2_D} subO={oU2} chip={(k, j, n) => ({glow: glow(n, 'U2', k)})} />
      {/* aliases point to n1: no dot */}
      <Svg>
        {(['a1', 'a2'] as const).map(cue => {
          const g = cue === 'a1' ? G_U1 : G_U2, ch = g.chip(1);
          const tgt = G_STACK.chip(0);
          return <Arrow key={cue} x1={ch.cx + 24} y1={ch.cy} x2={tgt.cx + 22} y2={tgt.cy + 10} at={cue} d={6} bend={cue === 'a1' ? -110 : 80} color={rgba(C.blue, 0.8)} w={3} dash out="read" />;
        })}
      </Svg>
      {/* the name supply: a field of unclaimed dots, under dotGrid */}
      <div style={{position: 'absolute', left: SUP.x, top: SUP.y - 46, opacity: field}}>
        <Lab x={0} y={0} s={28} c={C.slate}>name supply</Lab>
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: field}}>
        <Fx x={SUP.x} y={SUP.y} w={SUP.w} h={SUP.h} effects={[dotGrid({dotSize: 13, gridSize: SUP.grid})]}>
          <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 40% 50%, #c9d3f0, #7d89ad)`, borderRadius: 24}} />
          {CLAIMS.map(c => S.f >= S.at(c.cue) ? <div key={c.cue} style={{position: 'absolute', left: c.cell[0] * SUP.grid, top: c.cell[1] * SUP.grid, width: SUP.grid, height: SUP.grid, background: '#000'}} /> : null)}
        </Fx>
      </div>
      {/* claimed dots: light, then fly to their subscripts */}
      {CLAIMS.map(c => {
        if (!S.on(c.cue)) return null;
        const t = ez(S, S.at(c.cue) + 2, fly - 2);
        const from = cellXY(c.cell[0], c.cell[1]), to = c.g.chip(c.k);
        const o = 1 - ez(S, arrive(c) - 2, 6);
        if (o <= 0) return null;
        const lit = ez(S, S.at(c.cue), 6);
        return <div key={c.cue} style={{position: 'absolute', left: lerp(from.x, to.cx, t) - 10, top: lerp(from.y, to.cy, t) - 10 - Math.sin(t * Math.PI) * 60, width: 20, height: 20, borderRadius: 10,
          background: C.gold, boxShadow: `0 0 ${18 * lit}px ${C.gold}`, opacity: o}} />;
      })}
      {small > 0 ? <Lab x={70} y={880} w={800} s={30} c={C.dim} o={small} weight={600}>Usually only the top names are shown.</Lab> : null}
    </>
  );
};

// ================================================================ S0301 Bound and free names
const SS3 = 32;
const L_SS = {x: 70, y: 240}, L_TS = {x: 1000, y: 240}, L_SY = {x: 70, y: 640};
const G_SS = decoGeom(STACKSIG_D, L_SS.x, L_SS.y, SS3), G_TS = decoGeom(TRANSPSIG_D, L_TS.x, L_TS.y, SS3), G_SY = decoGeom(SYMBOL_D, L_SY.x, L_SY.y, SS3);
const NS = namesOf(STACKSIG_D), NT = namesOf(TRANSPSIG_D), NY = namesOf(SYMBOL_D);
const fmtNames = (xs: string[]) => xs.join(', ');
export const S0301: React.FC = () => {
  const S = useS();
  const fB = S.at('bound');
  const gather = S.on('bound') ? ez(S, fB + 8, 26) : 0;
  const listO = S.on('bound') ? ez(S, fB + 30, 8) : 0;
  const tr = S.on('transp') ? ez(S, S.at('transp'), 14) : 0;
  const sy = S.on('symbol') ? ez(S, S.at('symbol'), 14) : 0;
  const share = S.on('share') ? ez(S, S.at('share'), 14) : 0;
  const parser = S.on('parser') ? ez(S, S.at('parser'), 16) : 0;
  // StackSig's body chips that gather into the parentheses: sig m1 (k1), elt s1 (k2), stack s2 (k3)
  const parens = [0, 1, 2].map(j => G_SS.chip(0, 2 * j + 1));   // tokens: ( m1 , s1 , s2 ) → names at j = 1, 3, 5
  const body = [G_SS.chip(1), G_SS.chip(2), G_SS.chip(3)];
  return (
    <>
      <H>Bound and free names</H>
      <In at="sig">
        <DecoListing x={L_SS.x} y={L_SS.y} s={SS3} code={STACKSIG_D} subO={k => (k === 0 ? listO : 1)} lineO={() => 1 - 0.5 * share} />
      </In>
      {S.on('bound') && listO < 1 ? body.map((b, i) => (
        <NameChip key={i} x={lerp(b.cx, parens[i].cx, gather)} y={lerp(b.cy, parens[i].cy, gather) - Math.sin(gather * Math.PI) * 50} name={b.name} s={SS3 * 0.7} o={clamp01(gather * 5)} />
      )) : null}
      {listO > 0 ? <Lab x={L_SS.x} y={L_SS.y + G_SS.height + 16} s={26} c={C.dim} o={listO * (1 - 0.5 * share)} weight={600}>
        bound <span style={{fontFamily: MONO, color: C.gold}}>{fmtNames(NS.bound)}</span>   free <span style={{fontFamily: MONO, color: C.teal}}>{fmtNames(NS.free)}</span></Lab> : null}
      {tr > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: tr * (1 - 0.5 * share)}}>
          <DecoListing x={L_TS.x} y={L_TS.y} s={SS3} code={TRANSPSIG_D} lineBg={i => (i === 3 ? rgba(C.teal, 0.12) : undefined)} />
          <Lab x={L_TS.x} y={L_TS.y + G_TS.height + 16} s={26} c={C.dim} weight={600}>
            bound <span style={{fontFamily: MONO, color: C.gold}}>{fmtNames(NT.bound)}</span>   free <span style={{fontFamily: MONO, color: C.teal}}>{fmtNames(NT.free)}</span></Lab>
          <Lab x={L_TS.x} y={L_TS.y + G_TS.height + 56} s={26} c={C.teal}>t1: shared with Stack.stack</Lab>
        </div>
      ) : null}
      {sy > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: sy * (1 - 0.5 * share)}}>
          <DecoListing x={L_SY.x} y={L_SY.y} s={SS3} code={SYMBOL_D} />
          <Lab x={L_SY.x + G_SY.width + 30} y={L_SY.y + 40} s={28} c={C.dim} weight={600}>
            <div>bound <span style={{fontFamily: MONO, color: C.gold}}>{NY.bound.length}</span>: {fmtNames(NY.bound)}</div>
            <div style={{marginTop: 10}}>free <span style={{fontFamily: MONO, color: C.teal}}>{NY.free.length}</span>: {fmtNames(NY.free)}</div></Lab>
        </div>
      ) : null}
      {/* if two structures share, everything visible in both shares: the parser's Sym, one name m */}
      {share > 0 ? <Lab x={1000} y={680} w={860} s={32} c={C.text} o={share} weight={700}>Share statically ⇒ the same structure at run time.</Lab> : null}
      {parser > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: parser}}>
          <Lab x={1010} y={780} s={30} c={C.text} style={{fontFamily: MONO}}>Lex.Sym</Lab>
          <Lab x={1010} y={890} s={30} c={C.text} style={{fontFamily: MONO}}>Tbl.Sym</Lab>
          <Svg>
            <Arrow x1={1160} y1={800} x2={1290} y2={840} at="parser" d={6} color={C.gold} w={4} />
            <Arrow x1={1160} y1={910} x2={1290} y2={860} at="parser" d={10} color={C.gold} w={4} />
            <line x1={1380} y1={850} x2={1500} y2={785} stroke={rgba(C.slate, 0.7)} strokeWidth={4} />
            <line x1={1380} y1={850} x2={1500} y2={925} stroke={rgba(C.slate, 0.7)} strokeWidth={4} />
          </Svg>
          <NameChip x={1335} y={850} name="m" s={34} kind="bound" />
          <Lab x={1300} y={895} s={22} c={C.dim}>Sym</Lab>
          <Lab x={1512} y={763} s={28} c={C.text} style={{fontFamily: MONO}}>sym</Lab>
          <NameChip x={1640} y={781} name="s1" s={26} />
          <Lab x={1512} y={903} s={28} c={C.text} style={{fontFamily: MONO}}>hash</Lab>
          <div style={{position: 'absolute', left: 1600, top: 905, fontFamily: MONO, fontSize: 24, fontWeight: 700}}>
            <NameChip x={20} y={16} name="s1" s={22} /><span style={{position: 'absolute', left: 48, top: 0, color: C.slate}}>→</span><NameChip x={100} y={16} name="int" s={22} /></div>
        </div>
      ) : null}
    </>
  );
};
void FONT;
