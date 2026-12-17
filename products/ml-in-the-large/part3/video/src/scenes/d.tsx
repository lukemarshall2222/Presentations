// Chapters 5–6: signature constraints (shine: sharing carried through), two symbol structures (pause 8),
// functors: fresh names per application, generative names (the name supply called back), external sharing (pause 9).
import React from 'react';
import {shine} from '@remotion/effects/shine';
import {C, FONT, MONO, H, In, rgba, useS, Ring, Svg, Arrow} from '../kit';
import {SmlListing, Fx, Lab, Mark, Illus, Sml1, ez, lerp, clamp01, paintSml, lineY} from '../motifs';
import {DecoListing, decoGeom, NameChip, chipW} from '../deco';
import {TREESIG_D, SYMSIG, SYM, CONCAT_NEW, CONCAT_SYM, STACKFCT, STACKFCT_D, MYPER_D, STACKFCT2_D} from '../code';
import {treeConstraint, symEx, stackFctEx, stackFct2Ex, showTy} from '../names';
import {Question, wordF} from './common';
import {cellXY} from './b';

// ================================================================ S0501 What a constraint leaves
const TC = treeConstraint();
if (!TC.shared) throw new Error('S0501: model says the sharing is lost');
const RL: Record<string, string> = Object.fromEntries(Object.entries(TC.r.real).map(([k, v]) => [k, showTy(v)]));
// the view of Tree: TreeSig with its bound names realised (the parentheses go: nothing is bound any more)
const VIEW = TREESIG_D.replace(/^signature TreeSig_\{[^}]*\} =\n/, '').replace(/_\{([^}]*)\}/g, (_, sub: string) => `_{${sub.replace(/[ms]\d+/g, (n: string) => RL[n] ?? n)}}`);
const VS = 30, VP = {x: 80, y: 330};
const G_V = decoGeom(VIEW, VP.x, VP.y, VS);
export const S0501: React.FC = () => {
  const S = useS();
  const deco = S.on('deco') ? ez(S, S.at('deco'), 12) : 0;
  const link = S.on('link') ? ez(S, S.at('link'), 14) : 0;
  const sweep = S.on('link') ? clamp01((S.f - S.at('link') - 14) / 40) : 0;
  const rule = S.on('rule') ? ez(S, S.at('rule'), 14) : 0;
  const it = G_V.chipNamed('int', 0);   // intTree's decoration chip: int t1 (first 'int' chip)
  const LK = {x: 1110, y: 360, w: 760, h: 300};
  return (
    <>
      <H>What a constraint leaves</H>
      <In at="view"><Sml1 x={VP.x} y={240} t="structure Tree : TreeSig = struct … end" s={34} /></In>
      <In at="view" d={10}>
        <DecoListing x={VP.x} y={VP.y} s={VS} code={VIEW} lineBg={i => (i === 2 && deco > 0 ? rgba(C.teal, 0.14 * deco) : undefined)} />
        <Lab x={VP.x} y={VP.y + G_V.height + 18} s={26} c={C.dim} weight={600}>the view of Tree: the instantiated signature</Lab>
        <Lab x={VP.x} y={VP.y + G_V.height + 58} s={26} c={C.dim} weight={600}>hidden: <span style={{fontFamily: MONO, color: rgba(C.text, 0.45), textDecoration: 'line-through'}}>{TC.r.forgotten.join(', ')}</span></Lab>
      </In>
      {deco > 0 && it ? <div style={{position: 'absolute', left: VP.x + G_V.width + 18, top: G_V.lineMid(2) - 16, width: 300, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.teal, opacity: deco}}>← the instance of s2</div> : null}
      {/* the sharing, carried through the realisation: a thin link, a shine travelling along it */}
      {link > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: link}}>
          <Fx x={LK.x} y={LK.y} w={LK.w} h={LK.h} effects={sweep > 0 && sweep < 1 ? [shine({progress: sweep, angle: 0, haloSigma: 110, coreSigma: 34, haloIntensity: 0.5, coreIntensity: 0.95})] : []}>
            <div style={{position: 'absolute', left: 30, top: 40, fontFamily: MONO, fontSize: 38, fontWeight: 700, whiteSpace: 'pre'}}>{paintSml('Tree.intTree')}</div>
            <div style={{position: 'absolute', left: 430, top: 40, fontFamily: MONO, fontSize: 38, fontWeight: 700, whiteSpace: 'pre'}}>{paintSml('int Tree.tree')}</div>
            <svg width={LK.w} height={LK.h} style={{position: 'absolute', left: 0, top: 0}}>
              <line x1={156} y1={150} x2={570} y2={150} stroke={C.teal} strokeWidth={4} strokeDasharray="2 0" />
            </svg>
            <NameChip x={156} y={150} name={showTy(TC.intTree)} s={30} />
            <NameChip x={570} y={150} name={showTy(TC.intOfTree)} s={30} />
            <div style={{position: 'absolute', left: 0, top: 210, width: LK.w, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.teal}}>the same type: sharing by realisation</div>
          </Fx>
          <Lab x={LK.x + 30} y={LK.y + LK.h + 10} s={24} c={C.dim} weight={600}>never written in TreeSig</Lab>
        </div>
      ) : null}
      {rule > 0 ? <Lab x={80} y={880} w={1760} s={38} c={C.text} o={rule} weight={700}>A constraint can remove components and polymorphism, <span style={{color: C.teal}}>never sharing</span>.</Lab> : null}
    </>
  );
};

// ================================================================ S0502 Two symbol structures (pause 8)
const SX = symEx();
if (!SX.newOk || SX.symOk) throw new Error('S0502: model disagrees');
const Tile: React.FC<{x: number; y: number; t: string; chip: string; o?: number; s?: number}> = ({x, y, t, chip, o = 1, s = 32}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <div style={{padding: '10px 18px', borderRadius: 14, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.5)}`, fontFamily: MONO, fontSize: s, fontWeight: 600, whiteSpace: 'pre'}}>{paintSml(t)}</div>
    <NameChip x={(t.length * 0.6 * s + 40) / 2} y={s * 1.42 + 40} name={chip} s={24} />
  </div>
);
export const S0502: React.FC = () => {
  const S = useS();
  const qO = S.on('q') ? ez(S, S.at('q'), 10) : 0;
  const ans = S.on('ans') ? ez(S, S.at('ans'), 14) : 0;
  const no = S.on('no') ? ez(S, S.at('no'), 14) : 0;
  const chips = S.on('chips') ? ez(S, S.at('chips'), 14) : 0;
  const dim = 1 - 0.75 * qO;
  const join = S.on('ans') ? ez(S, S.at('ans') + 12, 22) : 0;
  const tw = (t: string) => t.length * 0.6 * 32 + 40;
  const R1 = {x: 140, y: 650}, R2 = {x: 140, y: 820};
  const nm = showTy(SX.vNew.sym), sm = showTy(SX.vSym.sym);
  return (
    <>
      <H>Two symbol structures</H>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: dim * (1 - 0.6 * ans)}}>
        <In at="sig"><SmlListing x={70} y={230} w={560} s={24} code={SYMSIG} /></In>
        <In at="sym"><SmlListing x={680} y={230} w={720} s={24} code={SYM} hl={[{at: 'sym', a: 3, b: 3, c: C.gold}]} /></In>
        <In at="newsym" x={1450} y={240} w={420}>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, lineHeight: 1.4}}><span style={{fontFamily: MONO, color: C.text}}>NewSym : SymSig</span><br />implements <span style={{fontFamily: MONO, color: C.text}}>sym</span> as <span style={{fontFamily: MONO, color: C.text}}>string</span></div>
        </In>
        {chips > 0 ? (
          <div style={{position: 'absolute', left: 0, top: 0, opacity: chips}}>
            <Sml1 x={1450} y={400} t="Sym.sym" s={30} />
            <NameChip x={1760} y={420} name={sm} s={28} />
            <Sml1 x={1450} y={480} t="NewSym.sym" s={30} />
            <Sml1 x={1450} y={540} t="string" s={30} />
            <Svg>
              <Arrow x1={1640} y1={500} x2={1716} y2={528} at="chips" d={6} color={C.teal} w={3} />
              <Arrow x1={1580} y1={560} x2={1716} y2={548} at="chips" d={10} color={C.teal} w={3} />
            </Svg>
            <NameChip x={1780} y={538} name={nm} s={28} />
          </div>
        ) : null}
      </div>
      {S.on('q') && !S.on('ans') ? (
        <Question x={140} y={620} w={1100} o={qO}>Which is valid?
          <div style={{fontFamily: MONO, fontSize: 32, marginTop: 8}}>{paintSml(CONCAT_NEW)}</div>
          <div style={{fontFamily: MONO, fontSize: 32}}>{paintSml(CONCAT_SYM)}</div></Question>
      ) : null}
      <Ring x={1690} y={760} />
      {ans > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: ans}}>
          {/* "a" ^ NewSym.mksym "d": the chips match, the tiles join */}
          <Tile x={R1.x + join * 40} y={R1.y} t={'"a"'} chip="string" />
          <div style={{position: 'absolute', left: R1.x + tw('"a"') + 30, top: R1.y + 12, fontFamily: MONO, fontSize: 32, color: C.slate, opacity: 1 - join}}>^</div>
          <Tile x={R1.x + tw('"a"') + 80 - join * 40} y={R1.y} t={'NewSym.mksym "d"'} chip={nm} />
          {join > 0.6 ? <div style={{position: 'absolute', left: R1.x + tw('"a"') + tw('NewSym.mksym "d"') + 120, top: R1.y + 4, fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.green, whiteSpace: 'pre', opacity: clamp01(join * 3 - 2)}}>= "{SX.result}"</div> : null}
          <Mark x={R1.x + tw('"a"') + tw('NewSym.mksym "d"') + 320} y={R1.y + 8} ok o={clamp01(join * 3 - 2)} />
        </div>
      ) : null}
      {no > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: no}}>
          <Tile x={R2.x} y={R2.y} t={'"a"'} chip="string" />
          <div style={{position: 'absolute', left: R2.x + tw('"a"') + 30, top: R2.y + 12, fontFamily: MONO, fontSize: 32, color: C.slate}}>^</div>
          <Tile x={R2.x + tw('"a"') + 80 + 30 * no} y={R2.y} t={'Sym.mksym "d"'} chip={sm} />
          <Mark x={R2.x + tw('"a"') + tw('Sym.mksym "d"') + 160} y={R2.y + 8} ok={false} o={ez(S, S.at('no') + 10, 10)} />
          <Lab x={R2.x + tw('"a"') + tw('Sym.mksym "d"') + 230} y={R2.y + 14} s={26} c={C.dim} weight={600}>different chips: no join</Lab>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0601 Fresh names per application
const FS = 30, FP = {x: 80, y: 240};
const CELLS = [{x: 1250, y: 330}, {x: 1250, y: 640}];
export const S0601: React.FC = () => {
  const S = useS();
  const once = S.on('once') ? S.at('once') : 1e9;
  const diff = S.on('diff') ? ez(S, S.at('diff'), 14) : 0;
  return (
    <>
      <H>Fresh names per application</H>
      <In at="fct"><SmlListing x={FP.x} y={FP.y} w={820} s={FS} code={STACKFCT} hl={[{at: 'fct', a: 1, b: 6, c: C.violet, until: 'apply'}, {at: 'apply', a: 8, b: 9, c: C.blue}]} /></In>
      {[0, 1].map(i => {
        const f0 = once + 8 + i * 30;
        if (S.f < f0) return null;
        const p = ez(S, f0, 14);
        const c = CELLS[i];
        const ly = lineY(FP.y, FS, 8 + i);
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0}}>
            {/* the run: a pulse from the application line to its new cell */}
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              <path d={`M${FP.x + 820},${ly} C${FP.x + 980},${ly} ${c.x - 150},${c.y + 60} ${c.x - 10},${c.y + 60}`} fill="none" stroke={rgba(C.blue, 0.7)} strokeWidth={4} strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - p)} />
            </svg>
            <div style={{position: 'absolute', left: c.x, top: c.y, width: 300, height: 120, borderRadius: 14, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.08), opacity: p,
              transform: `scale(${0.8 + 0.2 * p})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>ref []</div>
            <Lab x={c.x + 316} y={c.y + 38} s={34} c={C.amber} o={p} style={{fontFamily: MONO}}>#{i + 1}</Lab>
            <Lab x={c.x} y={c.y - 46} s={28} c={C.text} o={p} style={{fontFamily: MONO}}>{`Stack${i + 1}.data`}</Lab>
          </div>
        );
      })}
      {S.on('once') ? <Illus x={1250} y={800} o={ez(S, once + 40, 10)} t="addresses: illustration" /> : null}
      {diff > 0 ? <Lab x={1250} y={880} w={620} s={32} c={C.red} o={diff} weight={700}>two references: Stack1 and Stack2 must not share</Lab> : null}
    </>
  );
};

// ================================================================ S0602 Generative names
const FX2 = stackFctEx();
if (FX2.sameStr || FX2.sameStack || FX2.sameData) throw new Error('S0602: model disagrees');
const GP = {x: 80, y: 240}, GS2 = 30;
const G_F = decoGeom(STACKFCT_D, GP.x, GP.y, GS2);
// the supply, called back as plain dots (no effect this time)
const SUP2 = {x: 1100, y: 760, cols: 22, rows: 5, grid: 30};
const sup2 = (c: number, r: number) => ({x: SUP2.x + (c + 0.5) * SUP2.grid, y: SUP2.y + (r + 0.5) * SUP2.grid});
const TAKE = [{cue: 'app1', cells: [[4, 1], [11, 3]]}, {cue: 'app2', cells: [[16, 2], [7, 4]]}];
export const S0602: React.FC = () => {
  const S = useS();
  const right = S.on('right') ? ez(S, S.at('right'), 14) : 0;
  const data = S.on('data') ? ez(S, S.at('data'), 14) : 0;
  const res = [FX2.S1, FX2.S2];
  const land = (i: number) => S.on(TAKE[i].cue) ? ez(S, S.at(TAKE[i].cue) + 22, 8) : 0;
  const taken = (c: number, r: number) => TAKE.some((t, i) => S.on(t.cue) && t.cells.some(([a, b]) => a === c && b === r));
  // the chips in the listing: the generative list (k0) and struct m1 (k1), datatype s1 (k2), data s1 (k3), Stack1 (k4), Stack2 (k5)
  const subO = (k: number) => (k === 4 ? land(0) : k === 5 ? land(1) : 1);
  const eq = G_F.chip(0, 1);
  return (
    <>
      <H>Generative names</H>
      <DecoListing x={GP.x} y={GP.y} s={GS2} code={STACKFCT_D} subO={subO} chip={k => (k === 0 && S.on('right') ? {glow: right < 1 ? C.gold : undefined} : undefined)} />
      {right > 0 && eq ? <Lab x={GP.x + G_F.width + 18} y={eq.cy - 18} s={26} c={C.gold} o={right} weight={700}>← generative names, right of the =</Lab> : null}
      {/* the name supply, called back */}
      <Lab x={SUP2.x} y={SUP2.y - 44} s={26} c={C.slate} o={ez(S, S.at('app1') - 20, 12)}>name supply</Lab>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: ez(S, S.at('app1') - 20, 12)}}>
        {Array.from({length: SUP2.cols * SUP2.rows}, (_, n) => {
          const c = n % SUP2.cols, r = Math.floor(n / SUP2.cols);
          if (taken(c, r)) return null;
          const p = sup2(c, r);
          return <div key={n} style={{position: 'absolute', left: p.x - 6, top: p.y - 6, width: 12, height: 12, borderRadius: 6, background: rgba('#c9d3f0', 0.75)}} />;
        })}
      </div>
      {/* each application takes two fresh dots: a structure name and a stack type */}
      {TAKE.map((t, i) => {
        if (!S.on(t.cue)) return null;
        const f0 = S.at(t.cue);
        const R = {x: 1150, y: 360 + i * 180};
        const ch = [res[i].name, showTy(res[i].types.stack)];
        const dest = [{x: R.x + 300, y: R.y + 30}, {x: R.x + 300, y: R.y + 100}];
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0}}>
            <Lab x={R.x} y={R.y + 8} s={34} c={C.text} o={ez(S, f0, 10)} style={{fontFamily: MONO}}>{`Stack${i + 1}`}</Lab>
            <Lab x={R.x + 30} y={R.y + 80} s={28} c={C.dim} o={ez(S, f0, 10)} style={{fontFamily: MONO}}>stack</Lab>
            {t.cells.map(([c, r], j) => {
              const from = sup2(c, r), to = dest[j];
              const p = ez(S, f0 + 2 + j * 4, 20);
              const arrived = p >= 0.98;
              return arrived ? <NameChip key={j} x={to.x} y={to.y} name={ch[j]} s={30} /> :
                <div key={j} style={{position: 'absolute', left: lerp(from.x, to.x, p) - 9, top: lerp(from.y, to.y, p) - 9 - Math.sin(p * Math.PI) * 70, width: 18, height: 18, borderRadius: 9, background: C.gold, boxShadow: `0 0 14px ${C.gold}`}} />;
            })}
          </div>
        );
      })}
      {data > 0 ? <div style={{position: 'absolute', left: 1100, top: 790, opacity: data}}>
        <Lab x={-1020} y={-80} s={30} c={C.text} style={{fontFamily: MONO}}>{`Stack1.data : ${showTy(FX2.S1.vals.data)}`}<span style={{color: C.red, margin: '0 24px'}}>≠</span>{`Stack2.data : ${showTy(FX2.S2.vals.data)}`}</Lab>
      </div> : null}
    </>
  );
};

// ================================================================ S0603 External sharing (pause 9)
const FX3 = stackFct2Ex();
const MP = {x: 60, y: 250}, KP = {x: 690, y: 250}, ES2 = 26;
const G_M = decoGeom(MYPER_D, MP.x, MP.y, ES2), G_K = decoGeom(STACKFCT2_D, KP.x, KP.y, ES2);
const L2END = G_K.col(2, 33) + 10;
const EQ3 = ["Stack1' = Stack2'", "Stack1'.MyPer = Stack2'.MyPer", "type Stack1'.stack = Stack2'.stack"];
export const S0603: React.FC = () => {
  const S = useS();
  const qO = S.on('q') ? ez(S, S.at('q'), 10) : 0;
  const myper = S.on('myper') ? ez(S, S.at('myper'), 14) : 0;
  const fct = S.on('fct') ? ez(S, S.at('fct'), 14) : 0;
  const apps = S.on('apps') ? S.at('apps') : 1e9;
  const keep = S.on('keep') ? ez(S, S.at('keep'), 14) : 0;
  const dim = 1 - 0.75 * qO;
  const src = G_M.chip(0), into = G_K.chip(2);         // MyPervasives' n1; the body's MyPer n1
  // two results: Stack1' n8 and Stack2' n9, each with MyPer n1 by cable
  const RS = [{x: 1480, y: 260, name: FX3.S1.name, label: "Stack1'"}, {x: 1480, y: 470, name: FX3.S2.name, label: "Stack2'"}];
  const A = [S.on('a1'), S.on('a2'), S.on('a3')];
  return (
    <>
      <H>External sharing</H>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: dim}}>
        <div style={{opacity: myper}}><DecoListing x={MP.x} y={MP.y} s={ES2} code={MYPER_D} chip={k => (k === 0 ? {glow: keep > 0 ? C.blue : undefined} : undefined)} /></div>
        <div style={{opacity: fct}}><DecoListing x={KP.x} y={KP.y} s={ES2} code={STACKFCT2_D} subO={k => (k >= 5 ? (k === 5 ? ez(S, apps + 20, 8) : ez(S, apps + 60, 8)) : 1)} /></div>
        {/* the cable from outside into the body */}
        {fct > 0 && src && into ? <Svg><path d={`M${src.cx + 22},${src.cy} C${KP.x - 30},${src.cy} ${KP.x - 50},${into.cy} ${KP.x + 10},${into.cy}`} fill="none" stroke={C.blue} strokeWidth={5} strokeDasharray="1200 1200" strokeDashoffset={1200 * (1 - ez(S, S.at('fct') + 10, 24))} /></Svg> : null}
        {RS.map((r, i) => {
          const f0 = apps + 10 + i * 40;
          if (S.f < f0) return null;
          const p = ez(S, f0, 16);
          return (
            <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: p}}>
              <div style={{position: 'absolute', left: r.x, top: r.y, width: 360, height: 160, borderRadius: 16, border: `2px solid ${rgba(C.blue, 0.6)}`, background: rgba(C.blue, 0.06)}} />
              <Lab x={r.x + 20} y={r.y + 16} s={30} c={C.text} style={{fontFamily: MONO}}>{r.label}</Lab>
              <NameChip x={r.x + 290} y={r.y + 36} name={r.name} s={28} />
              <Lab x={r.x + 40} y={r.y + 94} s={26} c={C.dim} style={{fontFamily: MONO}}>MyPer</Lab>
              <NameChip x={r.x + 200} y={r.y + 112} name={FX3.S1.strs.MyPer.name} s={26} glow={keep > 0 ? C.blue : undefined} />
              <Svg><path d={`M${L2END},${G_K.lineMid(2)} L${KP.x + G_K.width + 14},${G_K.lineMid(2)} C${r.x - 40},${G_K.lineMid(2)} ${r.x - 60},${r.y + 112} ${r.x + 170},${r.y + 112}`} fill="none" stroke={rgba(C.blue, 0.7)} strokeWidth={4} strokeDasharray="1600 1600" strokeDashoffset={1600 * (1 - p)} /></Svg>
            </div>
          );
        })}
        {keep > 0 ? <Lab x={1480} y={648} w={380} s={26} c={C.blue} o={keep} weight={700}>external: the same at every application</Lab> : null}
      </div>
      {S.on('q') ? (
        <div style={{position: 'absolute', left: 0, top: 0}}>
          <Question x={640} y={720} w={1000} o={qO}>Which hold?
            {EQ3.map((e, i) => (
              <div key={i} style={{position: 'relative', fontFamily: MONO, fontSize: 30, marginTop: 4}}>{paintSml(e)}
                {A[i] ? <Mark x={e.length * 18 + 30} y={-2} ok={FX3.eqs[i]} o={ez(S, S.at(['a1', 'a2', 'a3'][i]), 10)} s={40} /> : null}</div>
            ))}
          </Question>
        </div>
      ) : null}
      <Ring x={1760} y={880} />
    </>
  );
};
void FONT; void cellXY; void wordF; void chipW;
