// Chapter 0: cold open (S0001 triptych, S0002 burlap shopping list, S0003 strata).
import React from 'react';
import {burlap} from '@remotion/effects/burlap';
import {loadFont as loadCaveat} from '@remotion/google-fonts/Caveat';
import {random} from 'remotion';
import {C, FONT, MONO, H, rgba, useS} from '../kit';
import {ModShape, Fx, Lab, Mono, Mark, Illus, ez, lerp, clamp01, smlLine} from '../motifs';
import {ModBox} from './common';

const HAND = loadCaveat('normal', {weights: ['600', '700'], subsets: ['latin']}).fontFamily;

// ================================================================ S0001 In one minute
const PANELS: {kind: 'structure' | 'signature' | 'functor'; label: string; c: string; cue: string; lines: string[]}[] = [
  {kind: 'structure', label: 'structure SymTbl', c: C.blue, cue: 'structure', lines: ['struct', '  datatype table = TBL of ...', '  exception Lookup', '  fun find ...', '  fun lookup ...', 'end']},
  {kind: 'signature', label: 'signature OTable', c: C.gold, cue: 'signature', lines: ['sig', '  type table', '  exception Lookup', '  val lookup: table * Sym.sym -> Val.value', '  ...', 'end']},
  {kind: 'functor', label: 'functor SymTblFct', c: C.violet, cue: 'functor', lines: ['functor SymTblFct(', '    structure IntMap: IntMapSig', '    structure Val: ValSig', '    structure Sym: SymSig):', '  sig ... end =', 'struct ... end']},
];
const PW = 556, PH = 330, PY = 290, PX = [86, 682, 1278];
export const S0001: React.FC = () => {
  const S = useS();
  const fC = S.at('cannot'), fA = S.at('aim');
  return (
    <>
      <H>Three constructs</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, perspective: 1800}}>
        {PANELS.map((p, i) => {
          if (!S.on(p.cue)) return null;
          const u = ez(S, S.at(p.cue), 26);
          // a triptych opening left to right: the first wing swings out about its right edge, the others about their left
          const ang = (1 - u) * (i === 0 ? 88 : -88);
          return (
            <div key={i} style={{position: 'absolute', left: PX[i], top: PY, width: PW, height: PH, transformOrigin: i === 0 ? '100% 50%' : '0% 50%', transform: `rotateY(${ang}deg)`, opacity: clamp01(u * 2), filter: `brightness(${0.55 + 0.45 * u})`}}>
              <ModShape x={0} y={0} w={PW} h={PH} kind={p.kind} label={p.label} color={p.c} p={1} labelS={24} />
              {p.lines.map((ln, k) => (
                <div key={k} style={{position: 'absolute', left: p.kind === 'functor' ? 50 : 20, top: 38 + k * 44, fontFamily: MONO, fontSize: 21, fontWeight: 600, whiteSpace: 'pre'}}>{smlLine(ln)}</div>
              ))}
            </div>
          );
        })}
        {/* hinges */}
        {[1, 2].map(i => S.on(PANELS[i].cue) ? <div key={i} style={{position: 'absolute', left: PX[i] - 25, top: PY + 40, width: 10, height: PH - 80, borderRadius: 5, background: rgba(C.slate, 0.35 * ez(S, S.at(PANELS[i].cue), 20))}} /> : null)}
      </div>
      {/* functors don't take functors: an arrow from the functor panel into another functor's notch, struck out */}
      {S.on('cannot') ? (() => {
        const p = ez(S, fC, 22), x = ez(S, fC + 26, 10);
        const AF = {x: 1360, y: 720, w: 460, h: 170};
        const nx = AF.x + 34, ny = AF.y + AF.h * 0.5;
        return (
          <>
            <ModShape x={AF.x} y={AF.y} w={AF.w} h={AF.h} kind="functor" label="another functor" color={C.violet} p={ez(S, fC, 14)} labelS={22} />
            <Lab x={AF.x + 60} y={AF.y + 66} s={24} c={C.dim} weight={600}>parameter: a structure</Lab>
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              <path d={`M${PX[2] + 120},${PY + PH + 6} C${PX[2] + 120},${ny} ${PX[2] + 40},${ny} ${nx},${ny}`} pathLength={1} fill="none" stroke={C.violet} strokeWidth={5} strokeDasharray="1 1" strokeDashoffset={1 - p} />
              {x > 0 ? <g opacity={x}><line x1={1290} y1={ny - 40} x2={1350} y2={ny + 20} stroke={C.red} strokeWidth={9} strokeLinecap="round" /><line x1={1350} y1={ny - 40} x2={1290} y2={ny + 20} stroke={C.red} strokeWidth={9} strokeLinecap="round" /></g> : null}
            </svg>
            <Lab x={AF.x} y={AF.y + AF.h + 22} s={28} c={C.red} o={x}>no functors as arguments, or as results</Lab>
          </>
        );
      })() : null}
      {S.on('aim') ? <Lab x={86} y={720} w={1000} s={34} c={C.text} weight={600} o={ez(S, fA, 16)} style={{lineHeight: 1.35}}>A whole system: written as <span style={{color: C.gold}}>signatures</span> and <span style={{color: C.violet}}>functors</span>, then built by <span style={{color: C.violet}}>applying</span> the functors.</Lab> : null}
    </>
  );
};

// ================================================================ S0002 The shopping list
// The symbol table's declarations in the order they "came to mind" (an illustration), and the bundle each belongs to.
const ITEMS: {t: string; b: number}[] = [
  {t: 'fun lookup', b: 2}, {t: 'type value', b: 1}, {t: 'fun hash', b: 0}, {t: 'exception Lookup', b: 2}, {t: 'datatype table', b: 2},
  {t: 'eqtype sym', b: 0}, {t: 'fun find', b: 2}, {t: 'val empty', b: 2}, {t: 'fun update', b: 2},
];
const BUNDLES = [{t: 'symbols', c: C.teal, x: 900, w: 300}, {t: 'values', c: C.gold, x: 1230, w: 250}, {t: 'the table', c: C.blue, x: 1510, w: 330}];
const SACK = {x: 150, y: 250, w: 600, h: 700};
export const S0002: React.FC = () => {
  const S = useS();
  const fL = S.at('list'), fU = S.at('units'), fT = S.at('tools'), fG = S.at('lang'), fS = S.at('small'), fB = S.at('large');
  const sack = S.on('list') ? ez(S, fL, 20) : 0;
  const lift = (i: number) => (S.on('units') ? ez(S, fU + i * 4, 26) : 0);
  const itemY = (i: number) => SACK.y + 190 + i * 52;
  const slot = (i: number) => {
    const b = ITEMS[i].b, k = ITEMS.slice(0, i).filter(it => it.b === b).length;
    return {x: BUNDLES[b].x + 24, y: 300 + k * 40};
  };
  const sackPath = `M${70},${40} Q${SACK.w / 2},${0} ${SACK.w - 70},${40} L${SACK.w - 20},${SACK.h - 40} Q${SACK.w / 2},${SACK.h + 10} ${20},${SACK.h - 40} Z`;
  return (
    <>
      <H>The shopping list</H>
      {sack > 0 ? (
        <div style={{opacity: sack, transform: `translateY(${(1 - sack) * 30}px)`}}>
          <Fx x={SACK.x} y={SACK.y} w={SACK.w} h={SACK.h + 20} effects={[burlap({amount: 0.75, size: 6, roughness: 0.75, seed: 3, color: '#2a1a0c'})]}>
            <svg width={SACK.w} height={SACK.h + 20} style={{position: 'absolute', left: 0, top: 0}}>
              <path d={sackPath} fill="#b9925e" stroke="#7a5a32" strokeWidth={6} />
              <path d={`M${60},${70} Q${SACK.w / 2},${40} ${SACK.w - 60},${70}`} fill="none" stroke="#6b4c28" strokeWidth={10} />
            </svg>
            {ITEMS.map((it, i) => (
              <div key={i} style={{position: 'absolute', left: 120, top: itemY(i) - SACK.y, fontFamily: HAND, fontSize: 42, fontWeight: 700, color: '#2b1d10', opacity: ez(S, fL + 10 + i * 3, 8) * (1 - 0.8 * clamp01(lift(i) * 3)), transform: `rotate(${(random('r' + i) - 0.5) * 4}deg)`}}>{it.t}</div>
            ))}
          </Fx>
        </div>
      ) : null}
      {sack > 0 ? <Illus x={SACK.x} y={SACK.y + SACK.h + 34} o={sack} /> : null}
      {/* the items regroup into three bundles */}
      {S.on('units') ? BUNDLES.map((b, i) => {
        const n = ITEMS.filter(it => it.b === i).length;
        const o = ez(S, fU + 10, 16);
        return (
          <div key={i}>
            <div style={{position: 'absolute', left: b.x, top: 270, width: b.w, height: n * 40 + 40, boxSizing: 'border-box', borderRadius: 20, border: `3px solid ${rgba(b.c, 0.8)}`, background: rgba(b.c, 0.07), opacity: o}} />
            <div style={{position: 'absolute', left: b.x + 16, top: 232, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: b.c, opacity: o, letterSpacing: 1}}>{b.t}</div>
          </div>
        );
      }) : null}
      {S.on('units') ? ITEMS.map((it, i) => {
        const p = lift(i), to = slot(i);
        const x = lerp(SACK.x + 120, to.x, p), y = lerp(itemY(i), to.y, p);
        return <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: p > 0.6 ? MONO : HAND, fontSize: lerp(42, 24, p), fontWeight: 700, color: p > 0.6 ? C.text : '#2b1d10', opacity: clamp01(p * 3), whiteSpace: 'nowrap'}}>{p > 0.6 ? smlLine(it.t) : it.t}</div>;
      }) : null}
      {S.on('units') ? <Lab x={900} y={600} s={26} c={C.dim} weight={600} o={ez(S, fU + 40, 12)}>units written, read, compiled and changed in relative isolation</Lab> : null}
      {S.on('tools') ? (
        <div style={{opacity: ez(S, fT, 14) * (1 - 0.6 * ez(S, fG, 12))}}>
          <Lab x={900} y={650} s={26} c={C.slate} weight={700}>tools outside the language + documentation in set ways</Lab>
          <Lab x={900} y={686} s={24} c={C.amber} weight={600}>keeping the documents true to the programs?</Lab>
        </div>
      ) : null}
      {S.on('lang') ? <Lab x={900} y={736} s={28} c={C.green} o={ez(S, fG, 14)}>modules in the language itself: Ada, ML</Lab> : null}
      {/* in the small, in the large */}
      {S.on('small') ? (
        <>
          <Lab x={900} y={806} s={22} c={C.dim} weight={700} o={ez(S, fS, 10)}>IN THE SMALL</Lab>
          <Mono x={900} y={842} s={40} o={ez(S, fS, 12)}>{smlLine('true + 7')}</Mono>
          <Mark x={1110} y={844} ok={false} s={48} o={ez(S, fS + 14, 8)} />
        </>
      ) : null}
      {S.on('large') ? (() => {
        const o = ez(S, fB, 12);
        return (
          <>
            <Lab x={1230} y={806} s={22} c={C.dim} weight={700} o={o}>IN THE LARGE</Lab>
            <ModBox x={1230} y={846} w={190} h={110} name="M1" c={C.blue} o={o} s={22}>
              <Mono x={22} y={18} s={26} c={C.text}>g</Mono><Mono x={22} y={56} s={26} c={C.text}>h</Mono>
            </ModBox>
            <ModBox x={1560} y={846} w={250} h={110} name="uses M1" c={C.violet} o={o} s={22}>
              <Mono x={22} y={34} s={28} c={C.text}>... M1.f ...</Mono>
            </ModBox>
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              <path d={`M1560,901 L${lerp(1556, 1426, ez(S, fB + 8, 16))},901`} stroke={C.violet} strokeWidth={4} strokeDasharray="10 8" />
            </svg>
            <Mark x={1466} y={877} ok={false} s={48} o={ez(S, fB + 26, 8)} />
            <Lab x={1230} y={966} s={22} c={C.red} weight={600} o={ez(S, fB + 30, 10)}>no f in M1</Lab>
          </>
        );
      })() : null}
    </>
  );
};

// ================================================================ S0003 Why ML's modules are a separate layer
const ST = {x: 380, w: 1440, yTop: 420, yMid: 640, yBot: 880};
const NP = 150;
const PTS = Array.from({length: NP}, (_, i) => {
  const up = i < NP / 2;
  const hx = ST.x + 30 + random('hx' + i) * (ST.w - 60), hy = up ? ST.yTop + 24 + random('hy' + i) * (ST.yMid - ST.yTop - 48) : ST.yMid + 24 + random('hy' + i) * (ST.yBot - ST.yMid - 48);
  const mx = ST.x + 30 + random('mx' + i) * (ST.w - 60), my = ST.yTop + 24 + random('my' + i) * (ST.yBot - ST.yTop - 48);
  return {up, hx, hy, mx, my};
});
export const S0003: React.FC = () => {
  const S = useS();
  const fP = S.at('pebble'), fS = S.at('strict'), fT = S.at('strat'), fR = S.at('rise'), fK = S.at('sink'), fW = S.at('words');
  const mix = (S.on('pebble') ? ez(S, fP, 40) : 0) * (1 - (S.on('strat') ? ez(S, fT, 30) : 0));
  const strata = ez(S, 0, 20);
  const rise = S.on('rise') ? ez(S, fR, 34) : 0;
  // the structure tries to sink, stops at the boundary and springs back a little
  const sk = S.on('sink') ? S.f - fK : -1;
  const sinkY = sk < 0 ? 0 : sk < 18 ? 46 * ez(S, fK, 18) : 46 - 22 * Math.sin(Math.min(1, (sk - 18) / 14) * Math.PI) * Math.exp(-(sk - 18) / 20);
  const pairs = [['package', 'structure'], ['interface', 'signature'], ['generic package', 'functor']];
  return (
    <>
      <H>Two layers</H>
      {/* the strata */}
      <div style={{opacity: strata}}>
        <div style={{position: 'absolute', left: ST.x, top: ST.yTop, width: ST.w, height: ST.yMid - ST.yTop, background: rgba(C.violet, 0.11 * (1 - mix) + 0.08 * mix), borderRadius: '18px 18px 0 0'}} />
        <div style={{position: 'absolute', left: ST.x, top: ST.yMid, width: ST.w, height: ST.yBot - ST.yMid, background: rgba(C.blue, 0.11 * (1 - mix) + 0.08 * mix), borderRadius: '0 0 18px 18px'}} />
        <div style={{position: 'absolute', left: ST.x, top: ST.yMid - 3, width: ST.w, height: 6, background: C.slate, opacity: 0.85 * (1 - mix)}} />
        <Lab x={100} y={ST.yTop + 80} s={30} c={C.violet}>modules</Lab>
        <Lab x={100} y={ST.yTop + 118} s={22} c={C.dim} weight={600}>structures, signatures,</Lab>
        <Lab x={100} y={ST.yTop + 146} s={22} c={C.dim} weight={600}>functors</Lab>
        <Lab x={100} y={ST.yMid + 80} s={30} c={C.blue}>core</Lab>
        <Lab x={100} y={ST.yMid + 118} s={22} c={C.dim} weight={600}>values, types,</Lab>
        <Lab x={100} y={ST.yMid + 146} s={22} c={C.dim} weight={600}>exceptions</Lab>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {PTS.map((p, i) => <circle key={i} cx={lerp(p.hx, p.mx, mix)} cy={lerp(p.hy, p.my, mix)} r={4.5} fill={p.up ? C.violet : C.blue} opacity={0.55} />)}
        </svg>
      </div>
      {S.on('pebble') ? <Lab x={ST.x + 30} y={ST.yBot + 22} s={26} c={C.text} weight={600} o={ez(S, fP + 6, 12) * (1 - 0.6 * (S.on('strat') ? ez(S, fT, 12) : 0))}>Pebble (Burstall and Lampson): records hold types, so a module is a value</Lab> : null}
      {S.on('strict') ? (
        <div style={{opacity: ez(S, fS, 14)}}>
          <div style={{position: 'absolute', left: 1500, top: 255, display: 'flex', alignItems: 'center', gap: 12, fontFamily: FONT, fontSize: 26, fontWeight: 700}}>
            <span style={{color: C.gold}}>compile time</span><span style={{width: 4, height: 40, background: C.slate, borderRadius: 2}} /><span style={{color: C.teal}}>run time</span>
          </div>
          <Lab x={1500} y={306} s={21} c={C.dim} weight={600}>types handled more strictly than values</Lab>
        </div>
      ) : null}
      {S.on('strat') ? <Lab x={ST.x + ST.w - 170} y={ST.yMid + 12} s={28} c={C.slate} o={ez(S, fT + 10, 12)}>stratified</Lab> : null}
      {/* a core phrase rises into the modules layer */}
      {S.on('rise') ? (
        <>
          {rise > 0.6 ? <ModBox x={ST.x + 120} y={ST.yTop + 36} w={480} h={150} name="structure" c={C.violet} s={22} o={ez(S, fR + 20, 12)} /> : null}
          <div style={{position: 'absolute', left: ST.x + 150, top: lerp(ST.yMid + 100, ST.yTop + 90, rise), fontFamily: MONO, fontSize: 30, fontWeight: 600, whiteSpace: 'pre', padding: '6px 16px', borderRadius: 10, background: rgba(C.blue, 0.2), border: `2px solid ${rgba(C.blue, 0.8)}`}}>{smlLine('fun lookup ...')}</div>
          <Mark x={ST.x + 540} y={ST.yTop + 86} ok s={44} o={ez(S, fR + 30, 8)} />
        </>
      ) : null}
      {S.on('sink') ? (
        <>
          <div style={{position: 'absolute', left: ST.x + 820, top: ST.yMid - 110 + sinkY, fontFamily: MONO, fontSize: 30, fontWeight: 600, whiteSpace: 'pre', padding: '6px 16px', borderRadius: 10, background: rgba(C.violet, 0.2), border: `2px solid ${rgba(C.violet, 0.85)}`}}>{smlLine('structure SymTbl = ...')}</div>
          <Mark x={ST.x + 1250} y={ST.yMid - 106 + sinkY} ok={false} s={44} o={ez(S, fK + 20, 8)} />
        </>
      ) : null}
      {/* words */}
      {S.on('words') ? pairs.map(([a, b], i) => (
        <div key={i} style={{position: 'absolute', left: 100 + i * 470, top: 250, opacity: ez(S, fW + 8 + i * 30, 12), fontFamily: FONT, fontSize: 28, fontWeight: 700, whiteSpace: 'nowrap'}}>
          <span style={{color: C.dim}}>{a}</span>
          <span style={{color: C.slate}}> → </span>
          <span style={{fontFamily: MONO, color: [C.blue, C.gold, C.violet][i]}}>{b}</span>
        </div>
      )) : null}
    </>
  );
};
