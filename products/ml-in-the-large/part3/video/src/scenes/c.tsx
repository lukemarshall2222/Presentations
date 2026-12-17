// Chapter 4: instances (gridlines: the two decorations ruled into one grid, the realisation filling hollow chips),
// matching (tvSignalOff: forgotten components go dark; polymorphism forgotten; type vs datatype).
import React from 'react';
import {gridlines} from '@remotion/effects/gridlines';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {C, FONT, MONO, H, In, rgba, useS} from '../kit';
import {Fx, Lab, Mark, ez, lerp, clamp01, paintSml} from '../motifs';
import {DecoListing, decoGeom, NameChip, chipKind} from '../deco';
import {STACKN_D, STACKSIGA_D, ODDSTR_D, WRONGSIG_D, TREE_D, TREESIG_D, plain} from '../code';
import {match, STACK_N, STACKSIG_A, STACKSIG_B, ODDSTR, WRONGSIG, wrongPulls, TREE, TREESIG, treeConstraint, typeVsDatatype, showTy, Ty} from '../names';

// ================================================================ S0401 Instances
const RA = match(STACK_N, STACKSIG_A, true), RB = match(STACK_N, STACKSIG_B, true), RW = match(ODDSTR, WRONGSIG, true), PULL = wrongPulls();
if (!RA.ok || !RB.ok || RW.ok) throw new Error('S0401: model disagrees with the narration');
const show = (t: Ty | undefined) => (t === undefined ? '?' : showTy(t));
const GRID = {x: 150, y: 600, unit: 50, label: 350, col: 300, row: 100};
const colCx = (c: number) => GRID.x + GRID.label + c * GRID.col + GRID.col / 2;
const rowCy = (r: number) => GRID.y + r * GRID.row + GRID.row / 2;
const LS = 28;
export const S0401: React.FC = () => {
  const S = useS();
  const g = ez(S, S.at('grid'), 24);
  const fSub = S.at('sub');
  const sigb = S.on('sigb') ? ez(S, S.at('sigb'), 14) : 0;
  const fail = S.on('fail') ? ez(S, S.at('fail'), 16) : 0;
  const pull = S.on('pull') ? ez(S, S.at('pull'), 30) : 0;
  const def = S.on('def') ? ez(S, S.at('def'), 14) : 0;
  // columns: the structure/signature itself, then each component
  const A = {heads: ['name', 'elt', 'stack', 'new'], top: [STACK_N.name, show(STACK_N.types.elt), show(STACK_N.types.stack), show(STACK_N.vals.new)],
    bot: [STACKSIG_A.name, show(STACKSIG_A.types.elt), show(STACKSIG_A.types.stack), show(STACKSIG_A.vals.new)]};
  const realA = (i: number) => [show(RA.real.m1), show(RA.real.s1), show(RA.real.s2), show({c: '->', a: ['unit', RA.real.s2]})][i];
  const W = {heads: ['name', 'elt', 'test'], top: [ODDSTR.name, show(ODDSTR.types.elt), show(ODDSTR.vals.test)], bot: [WRONGSIG.name, show(WRONGSIG.types.elt), show(WRONGSIG.vals.test)]};
  // fills: column i of A fills at fSub + i * 14 (the realisation), undone at sigb, where B's realisation fills only m1 and s1
  const fillA = (i: number) => (S.on('sub') ? ez(S, fSub + 10 + i * 16, 10) : 0);
  const fillB = (i: number) => (i < 2 ? (S.on('sigb') ? ez(S, S.at('sigb') + 20 + i * 14, 10) : 0) : 1);
  const chipCell = (label: string, cx: number, cy: number, o = 1, kind?: ReturnType<typeof chipKind>, glow?: string) => {
    // a decoration like unit→s2 is drawn as chips with an arrow
    const parts = label.split('→');
    if (parts.length === 1) return <NameChip key={label + cx} x={cx} y={cy} name={label} s={28} o={o} kind={kind} glow={glow} />;
    return <div key={label + cx} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <NameChip x={cx - 50} y={cy} name={parts[0]} s={26} />
      <div style={{position: 'absolute', left: cx - 14, top: cy - 20, fontFamily: MONO, fontSize: 28, color: C.slate}}>→</div>
      <NameChip x={cx + 46} y={cy} name={parts[1]} s={26} kind={kind} glow={glow} /></div>;
  };
  const stage = fail > 0.5 ? W : A;
  const rowsO = fail > 0 ? (fail < 0.5 ? 1 - fail * 2 : fail * 2 - 1) : 1;
  return (
    <>
      <H>Instances</H>
      {/* the two decorated listings */}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - fail}}>
        <DecoListing x={70} y={230} s={LS} code={STACKN_D} />
        <DecoListing x={990} y={230} s={LS} code={STACKSIGA_D} lineO={i => (i === 3 || i === 0 ? 1 - 0.45 * sigb : 1)} />
        {sigb > 0 ? <Lab x={990} y={548} s={26} c={C.teal} o={sigb}>Stack Sig B: as A, but its <span style={{fontFamily: MONO}}>stack</span> shares with <span style={{fontFamily: MONO}}>Stack.stack</span></Lab> : null}
      </div>
      {fail > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: fail}}>
        <DecoListing x={70} y={250} s={LS} code={ODDSTR_D} />
        <DecoListing x={990} y={250} s={LS} code={WRONGSIG_D} />
      </div> : null}
      {/* the grid, ruled by gridlines */}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: g}}>
        <Fx x={GRID.x} y={GRID.y} w={GRID.label + 4 * GRID.col} h={3 * GRID.row} effects={[gridlines({gridSize: GRID.unit, lineWidth: 1.5, lineColor: rgba(C.slate, 0.28), offsetX: -GRID.unit * (1 - g) * 3})]}>
          <div style={{position: 'absolute', inset: 0, background: rgba(C.panel, 0.55), borderRadius: 4}} />
        </Fx>
        {/* row labels and column heads */}
        <div style={{opacity: rowsO}}>
          {stage.heads.map((h, i) => h ? <Lab key={'h' + i} x={colCx(i) - 140} y={GRID.y + 30} w={280} center s={28} c={C.dim} style={{fontFamily: MONO}}>{h}</Lab> : null)}
          <Lab x={GRID.x + 24} y={rowCy(1) - 20} s={30} c={C.blue} style={{fontFamily: MONO}}>{fail > 0.5 ? 'OddStr' : 'Stack'}</Lab>
          <Lab x={GRID.x + 24} y={rowCy(2) - 20} s={30} c={C.gold} style={{fontFamily: MONO}}>{fail > 0.5 ? 'WrongSig' : sigb > 0.5 ? 'StackSigB' : 'StackSigA'}</Lab>
          {stage.top.map((t, i) => chipCell(t, colCx(i), rowCy(1), ez(S, S.at('grid') + 10 + i * 6, 10)))}
          {stage === A ? A.bot.map((b, i) => {
            const fa = sigb > 0.5 ? fillB(i) : fillA(i);
            const bLabel = sigb > 0.5 && i >= 2 ? (i === 2 ? 't1' : 'unit→t1') : b;
            const lab = fa > 0.5 ? (sigb > 0.5 ? [show(RB.real.m1), show(RB.real.s1), 't1', 'unit→t1'][i] : realA(i)) : bLabel;
            return chipCell(lab, colCx(i), rowCy(2), ez(S, S.at('grid') + 16 + i * 6, 10), undefined, fa > 0 && fa < 1 ? C.gold : undefined);
          }) : W.bot.map((b, i) => chipCell(b, colCx(i), rowCy(2), i === 0 ? 1 : 1 - pull))}
        </div>
        {/* the realisation, as text */}
        {S.on('sub') && fail === 0 ? <Lab x={GRID.x} y={GRID.y + 3 * GRID.row + 24} s={30} c={C.gold} o={ez(S, fSub + 70, 12)} style={{fontFamily: MONO}}>
          {sigb > 0.5 ? `{m1 ↦ ${show(RB.real.m1)}, s1 ↦ ${show(RB.real.s1)}}` : `{m1 ↦ ${show(RA.real.m1)}, s1 ↦ ${show(RA.real.s1)}, s2 ↦ ${show(RA.real.s2)}}`}
          <span style={{fontFamily: FONT, color: C.dim, marginLeft: 26, fontSize: 28}}>a realisation{def > 0.5 ? ': bound names only; free names stay' : ''}</span></Lab> : null}
        {/* WrongSig's s1, pulled two ways, splits */}
        {pull > 0 ? (
          <div style={{position: 'absolute', left: 0, top: 0}}>
            {[0, 1].map(h => {
              const cx = lerp((colCx(1) + colCx(2)) / 2, colCx(1 + h), pull) + (h ? 8 : -8) * pull;
              const lab = pull > 0.5 ? (h ? PULL.test : PULL.elt) : 's1';
              return <div key={h} style={{position: 'absolute', left: cx - 60, top: rowCy(2) - 22, width: 120, height: 44, overflow: 'hidden', clipPath: pull < 0.15 ? (h ? 'inset(0 0 0 50%)' : 'inset(0 50% 0 0)') : undefined}}>
                <NameChip x={60} y={22} name={lab} s={28} kind={pull > 0.5 ? 'type' : 'bound'} style={pull > 0.5 && h ? {background: C.red, borderColor: C.red} : undefined} /></div>;
            })}
            <Mark x={(colCx(1) + colCx(2)) / 2 - 22} y={rowCy(2) - 22} ok={false} o={clamp01(pull * 2 - 1)} />
            <Lab x={GRID.x} y={GRID.y + 3 * GRID.row + 24} s={28} c={C.dim} o={clamp01(pull * 2 - 1)} weight={600}>
              <span style={{fontFamily: MONO, color: C.gold}}>s1</span> must be <span style={{fontFamily: MONO, color: C.teal}}>{PULL.elt}</span> for elt and <span style={{fontFamily: MONO, color: C.red}}>{PULL.test}</span> for test: not an instance</Lab>
          </div>
        ) : null}
      </div>
    </>
  );
};

// ================================================================ S0402 Matching
const TS4 = 24;
const TP = {x: 60, y: 230}, SP = {x: 1250, y: 230};
const G_T = decoGeom(TREE_D, TP.x, TP.y, TS4);
const RT = match(TREE, TREESIG), TC = treeConstraint(), TVD = typeVsDatatype();
if (!RT.ok || RT.forgotten.join() !== 'LEAF,NODE,max') throw new Error('S0402: model disagrees');
const TL = plain(TREE_D).split('\n');
const realLab: Record<string, string> = {m1: showTy(RT.real.m1), s1: showTy(RT.real.s1), s2: showTy(RT.real.s2)};
const CON_A = TL[2].indexOf('= LEAF'), CON_B = TL[2].length;
const MAX_A = 2, MAX_B = TL[4].length;
/** One run of plain text of the Tree listing, drawn on its own so tvSignalOff can switch it off. */
const Dying: React.FC<{line: number; a: number; b: number; p: number}> = ({line, a, b, p}) => {
  // tvSignalOff swaps the source for colour bars (masked to its alpha): the run fills with a test card, then the
  // picture collapses to a bright line and goes dark, like a set switched off
  const x = G_T.col(line, a), y = G_T.oy + line * G_T.LH;
  const w = G_T.col(line, b) - x + 6;
  const text = TL[line].slice(a, b);
  if (p >= 1) return null;
  const amt = clamp01(p / 0.35);
  const sy = 1 - 0.96 * clamp01((p - 0.45) / 0.3);
  const glow = clamp01((p - 0.6) / 0.15) * (1 - clamp01((p - 0.8) / 0.2));
  const o = 1 - clamp01((p - 0.8) / 0.2);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <div style={{position: 'absolute', left: x - 3, top: y, width: w, height: G_T.LH, transform: `scaleY(${sy})`, transformOrigin: '50% 50%', filter: glow > 0 ? `brightness(${1 + 2 * glow})` : undefined}}>
        <Fx x={0} y={0} w={w} h={G_T.LH} effects={[tvSignalOff({amount: amt})]}>
          <div style={{position: 'absolute', inset: '3px 0', background: rgba('#ffffff', amt), borderRadius: 4}} />
          <div style={{position: 'absolute', left: 3, top: 0, fontFamily: MONO, fontSize: TS4, lineHeight: `${G_T.LH}px`, whiteSpace: 'pre', color: C.text}}>{paintSml(text)}</div>
        </Fx>
      </div>
    </div>
  );
};
export const S0402: React.FC = () => {
  const S = useS();
  const tree = S.on('tree') ? ez(S, S.at('tree'), 14) : 0;
  const real = (i: number) => (S.on('real') ? ez(S, S.at('real') + 12 + i * 16, 10) : 0);
  const off = S.on('forget') ? interp(S.f, S.at('forget') + 4, 46) : 0;
  const poly = S.on('poly') ? ez(S, S.at('poly') + 6, 20) : 0;
  const table = S.on('table') ? ez(S, S.at('table'), 14) : 0;
    const order = ['m1', 's1', 's2'];
  return (
    <>
      <H>Matching</H>
      {/* the two steps, as a caption until Tree arrives */}
      <div style={{position: 'absolute', left: 120, top: 260, opacity: 1 - tree, fontFamily: FONT, fontSize: 40, fontWeight: 600, color: C.text, lineHeight: 1.6, whiteSpace: 'nowrap'}}>
        <In at="two"><div><span style={{color: C.gold}}>1</span>  instantiation: bound names ↦ the structure’s names</div>
          <div><span style={{color: C.gold}}>2</span>  cut down: forget components, forget polymorphism</div></In>
      </div>
      {tree > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: tree}}>
        <DecoListing x={TP.x} y={TP.y} s={TS4} code={TREE_D} hide={off > 0 ? [{line: 2, a: CON_A, b: CON_B}, {line: 4, a: MAX_A, b: MAX_B}] : []} />
        {off > 0 ? <><Dying line={2} a={CON_A} b={CON_B} p={off} /><Dying line={4} a={MAX_A} b={MAX_B} p={off} /></> : null}
        <DecoListing x={SP.x} y={SP.y} s={TS4} code={TREESIG_D} wide={realLab} chip={(k, j, n) => {
          const i = order.indexOf(n);
          if (i < 0 || !S.on('real')) return undefined;
          const r = real(i);
          return r > 0.5 ? {label: realLab[n], kind: 'type' as const, glow: r < 1 ? C.gold : undefined} : {glow: r > 0 ? C.gold : undefined};
        }} />
        {S.on('real') ? <Lab x={SP.x} y={SP.y + decoGeom(TREESIG_D, SP.x, SP.y, TS4, realLab).height + 20} s={26} c={C.gold} o={real(2)} style={{fontFamily: MONO}}>
          {`{m1 ↦ ${realLab.m1}, s1 ↦ ${realLab.s1}, s2 ↦ ${realLab.s2}}`}</Lab> : null}
        {off > 0 ? <Lab x={TP.x} y={TP.y + G_T.height + 20} s={28} c={C.dim} o={clamp01(off * 3)} weight={600}>forgotten: <span style={{fontFamily: MONO, color: C.text}}>{RT.forgotten.join(', ')}</span></Lab> : null}
        {/* forgetting polymorphism: 'a is replaced by int */}
        {S.on('poly') ? <div style={{position: 'absolute', left: TP.x, top: TP.y + G_T.height + 74, fontFamily: MONO, fontSize: 34, fontWeight: 600, whiteSpace: 'pre', opacity: ez(S, S.at('poly'), 10)}}>
          <span style={{color: C.text}}>depth : </span>
          <span style={{display: 'inline-block', position: 'relative', width: 3 * 0.6 * 34, height: 40, verticalAlign: 'bottom'}}>
            <span style={{position: 'absolute', left: 0, top: -12 * poly, opacity: 1 - poly, color: C.gold}}>'a</span>
            <span style={{position: 'absolute', left: 0, top: 14 * (1 - poly), opacity: poly, color: C.teal}}>int</span></span>
          <span style={{color: C.text}}> t1 → int</span>
          <span style={{fontFamily: FONT, fontSize: 26, color: C.dim, marginLeft: 30, opacity: poly}}>was {showTy(TC.depthBefore).replace('→', ' → ')}</span>
        </div> : null}
        {/* type or datatype */}
        {table > 0 ? (
          <div style={{position: 'absolute', left: 1180, top: 640, opacity: table, fontFamily: FONT}}>
            <Lab x={0} y={0} s={24} c={C.dim}>declared ↓  specified →</Lab>
            {['datatype', 'type'].map((h, j) => <Lab key={h} x={300 + j * 170} y={0} w={170} center s={26} c={C.gold} style={{fontFamily: MONO}}>{h}</Lab>)}
            {['datatype', 'type'].map((r, i) => (
              <React.Fragment key={r}>
                <Lab x={0} y={60 + i * 80} s={26} c={C.blue} style={{fontFamily: MONO}}>{r === 'type' ? 'type (abbrev.)' : r}</Lab>
                {['datatype', 'type'].map((c, j) => {
                  const cs = TVD.find(x => x.decl === r && x.spec === c)!;
                  return <Mark key={c} x={300 + j * 170 + 63} y={56 + i * 80} ok={cs.ok} o={ez(S, S.at('table') + 10 + (i * 2 + j) * 8, 8)} />;
                })}
              </React.Fragment>
            ))}
          </div>
        ) : null}
      </div> : null}
    </>
  );
};
const interp = (f: number, f0: number, d: number) => clamp01((f - f0) / d);
