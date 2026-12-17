// Chapter 2: structures and signatures (S0201 shrinkwrap, S0202 evaporation, S0203 levels, pause 2).
import React from 'react';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {levels} from '@remotion/effects/levels';
import {C, FONT, MONO, H, rgba, useS, Ring} from '../kit';
import {SmlListing, Exchange, Fx, Lab, Mono, Mark, ModShape, ez, lerp, clamp01, paintSml, smlLine, lineY, colX} from '../motifs';
import {IntH, show} from '../heap';
import {STRUCT, SIG_ROWS, HEAP_FULL, HEAP_SHORT, CONSTRAINT, DROPPED, DT_LINE} from '../code';
import {Question, wordF} from './common';

// ================================================================ S0201 A structure
const SLINES = STRUCT.replace(/^\n/, '').split('\n');
const SCODE = SLINES.slice(0, 17).join('\n'); // structure Heap = struct … end
const LX = 30, LY = 40, LS = 23; // listing inside the wrap box
const WRAP = {x: 70, y: 200, w: 900, h: 690};
export const S0201: React.FC = () => {
  const S = useS();
  const fP = S.at('pack'), fL = S.at('long'), fC = S.at('call');
  const wrap = S.on('pack') ? ez(S, fP, 40) : 0;
  const hdr = (i: number) => (i === 0 || i === 1 || i === 16 ? (S.on('pack') ? ez(S, fP + 20, 12) : 0) : 1);
  // the film starts loose and shrinks tight round the listing
  const pad = lerp(60, 10, wrap);
  const listH = 17 * LS * 1.42 + LS + 4;
  const iY = lineY(WRAP.y + LY, LS, 14); // fun initHeap n = ...
  const pierce = S.on('long') ? ez(S, fL + 26, 20) : 0;
  const smallHeap = IntH.initHeap(1);
  const [o20, h20] = IntH.replace(20, smallHeap);
  return (
    <>
      <H>A structure</H>
      <Fx x={WRAP.x} y={WRAP.y} w={WRAP.w} h={WRAP.h} effects={wrap > 0 ? [shrinkwrap({amount: 0.9 * wrap, displacement: 2.5 * wrap, highlightIntensity: 0.55, wrinkleDensity: 0.35, edgeTension: 0.5, seed: 4})] : []}>
        <SmlListing x={LX} y={LY} w={WRAP.w - 2 * LX} s={LS} code={SCODE} show={hdr} hl={pierce > 0 ? [{at: 'long', a: 14, b: 14, c: C.gold}] : []} />
        {wrap > 0 ? <div style={{position: 'absolute', left: LX - pad, top: LY - pad, width: WRAP.w - 2 * LX + 2 * pad, height: listH + 2 * pad, borderRadius: 26, border: `3px solid ${rgba('#cfe3ff', 0.6 * wrap)}`, background: rgba('#cfe3ff', 0.05 * wrap), boxSizing: 'border-box'}} /> : null}
      </Fx>
      {wrap > 0 ? <div style={{position: 'absolute', left: WRAP.x + WRAP.w - 200, top: WRAP.y + 6, fontFamily: MONO, fontSize: 32, fontWeight: 800, color: C.bg, background: C.blue, borderRadius: 10, padding: '2px 16px', opacity: ez(S, fP + 30, 12), transform: 'rotate(-3deg)'}}>Heap</div> : null}
      {/* a long identifier: the dot pierces the wrap at initHeap's line and draws it out */}
      {S.on('long') ? (
        <>
          <Mono x={1080} y={280} s={48} c={C.text} o={ez(S, fL, 12)}>Heap<span style={{color: C.gold}}>.</span>initHeap</Mono>
          <Lab x={1080} y={356} s={26} c={C.dim} weight={600} o={ez(S, fL + 10, 12)}>"the initHeap in Heap"</Lab>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M1225,${312} C1100,${312} 1050,${iY} ${lerp(1225, WRAP.x + WRAP.w - 40, pierce)},${lerp(312, iY, pierce)}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" opacity={pierce > 0 ? 1 - ez(S, fC - 10, 10) : 0} />
          </svg>
          {pierce > 0.6 ? <div style={{position: 'absolute', left: lerp(WRAP.x + 120, 1080, ez(S, fL + 46, 20)), top: lerp(iY - 18, 410, ez(S, fL + 46, 20)), fontFamily: MONO, fontSize: 28, fontWeight: 600, whiteSpace: 'pre', padding: '4px 12px', borderRadius: 10, background: rgba(C.gold, 0.12), border: `2px solid ${rgba(C.gold, 0.6)}`, opacity: ez(S, fL + 46, 10)}}>{paintSml('fun initHeap n = ...')}</div> : null}
        </>
      ) : null}
      <Exchange x={1040} y={610} input="val smallHeap = Heap.initHeap(1);" reply={`> val smallHeap = ${show(smallHeap)} : Heap.tree`} f0={fC} s={26} />
      <Exchange x={1040} y={740} input="Heap.replace(20, smallHeap);" reply={`> val it = (${o20}, ${show(h20)}) : int * Heap.tree`} f0={fC + 60} s={26} />
    </>
  );
};

// ================================================================ S0202 A signature
const RS = 24, RH = 44, RX = 120, RY = 262;
export const S0202: React.FC = () => {
  const S = useS();
  const fE = S.at('evap'), fD = S.at('drift'), fM = S.at('match');
  // evaporation order: every row top to bottom, `type item`'s "= int" last
  const order = SIG_ROWS.map((_, i) => (i === 0 ? SIG_ROWS.length : i));
  const step = Math.max(5, Math.floor((fD - fE - 30) / (SIG_ROWS.length + 1)));
  const fRow = (i: number) => fE + order[i] * step;
  const drift = S.on('drift') ? ez(S, fD, 26) : 0;
  const x = lerp(RX, 1040, drift);
  const ghost = S.on('drift') ? ez(S, fD + 20, 14) : 0;
  return (
    <>
      <H>A signature</H>
      {ghost > 0 ? (
        <div style={{opacity: 0.5 * ghost}}>
          <ModShape x={80} y={240} w={830} h={680} kind="structure" label="structure Heap" color={C.blue} labelS={24} />
          {SIG_ROWS.map((r, i) => <div key={i} style={{position: 'absolute', left: 110, top: RY + i * RH + 10, fontFamily: MONO, fontSize: 20, whiteSpace: 'pre'}}>{paintSml(r.def)}</div>)}
        </div>
      ) : null}
      {S.on('drift') ? <ModShape x={1000} y={220} w={850} h={RH * SIG_ROWS.length + 70} kind="signature" label="signature HEAP" color={C.gold} p={ez(S, fD + 10, 24)} labelS={26} /> : null}
      {SIG_ROWS.map((r, i) => {
        const same = r.def === r.spec;
        const f0 = fRow(i);
        const e = S.on('evap') ? ez(S, f0, 16) : 0;
        const y = RY + i * RH;
        if (same) return <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: RS, whiteSpace: 'pre'}}>{paintSml(r.spec)}</div>;
        if (i === 0) {
          // type item = int: only "= int" evaporates
          return <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: RS, whiteSpace: 'pre'}}>{paintSml('type item')}
            <span style={{display: 'inline-block', opacity: 1 - e, transform: `translateY(${-30 * e}px)`, letterSpacing: `${6 * e}px`}}>{paintSml(' = int')}</span></div>;
        }
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: RS, whiteSpace: 'pre'}}>
            {e < 1 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - e, transform: `translateY(${-34 * e}px)`, letterSpacing: `${5 * e}px`}}>{paintSml(r.def)}</div> : null}
            <div style={{opacity: ez(S, f0 + 6, 12)}}>{paintSml(r.spec)}</div>
          </div>
        );
      })}
      {S.on('match') ? SIG_ROWS.map((_, i) => <Mark key={i} x={1795} y={RY + i * RH - 4} s={34} ok o={ez(S, fM + 8 + i * 4, 8)} />) : null}
      {S.on('match') ? <Lab x={80} y={960} w={1780} center s={30} c={C.green} o={ez(S, fM + 8 + SIG_ROWS.length * 4, 12)}>Heap matches HEAP: a type for every type, an exception for every exception, a value of the right type for every value</Lab> : null}
    </>
  );
};

// ================================================================ S0203 Cutting down
const HX = 560, HY = 230, HS = 23;
const SHORT_LINES = HEAP_SHORT.replace(/^\n/, '').split('\n');
export const S0203: React.FC = () => {
  const S = useS();
  const fP = S.at('prune'), fK = S.at('constraint'), fQ = S.at('q'), fA = S.at('ans'), f7 = S.at('seven'), fT = S.at('today');
  const lv = S.on('prune') ? ez(S, fP, 40) : 0;
  const away = S.on('q') ? ez(S, fQ, 10) : 0; // everything but the question leaves for the countdown
  const isDropped = (i: number) => DROPPED.includes(i + 1);
  const dt = DT_LINE - 1;
  const dtType = S.on('prune') ? ez(S, fP + 44, 12) : 0;
  const fRej1 = wordF('S0203', 'rejected', 0), fRej2 = wordF('S0203', 'rejected', 1);
  // the base listing: kept lines; dropped content is drawn on a second, identical layer that `levels` pulls to black
  const base = (i: number, ln: string): React.ReactNode | undefined => {
    if (i === 2) return <>{smlLine(ln)}{lv > 0 ? <span style={{color: C.dim, opacity: 0.45 * lv}}> = int</span> : null}</>;
    if (i === dt) return <>{'  '}<span style={{position: 'relative'}}><span style={{display: 'inline-block', verticalAlign: 'top', overflow: 'hidden', width: `${(1 - dtType) * 4 * 0.6}em`, opacity: 1 - dtType}}>{paintSml('data')}</span>{paintSml('type')}</span>{paintSml(' tree')}<span style={{opacity: lv > 0 ? 0 : 1}}>{paintSml(' = L of item | N of item * tree * tree')}</span></>;
    if (isDropped(i)) return <span style={{opacity: lv > 0 ? 0 : 1}}>{smlLine(ln)}</span>;
    return undefined;
  };
  const over = (i: number, ln: string): React.ReactNode => {
    if (i === dt) return <><span style={{opacity: 0}}>{'  datatype tree'}</span>{paintSml(' = L of item | N of item * tree * tree')}</>;
    if (isDropped(i)) return smlLine(ln);
    return <span style={{opacity: 0}}>{ln || ' '}</span>;
  };
  const exprs = ['Heap.t', 'Heap.replace(7, Heap.initHeap 3)', 'Heap.N(7, Heap.L 1, Heap.L 2)'];
  const ok = [false, true, false];
  const fMark = [fRej1, fA + 6, fRej2];
  return (
    <>
      <H>Cutting down</H>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - away}}>
        <ModShape x={90} y={250} w={400} h={560} kind="structure" label="Heap" color={C.blue} labelS={26}>
          {['item = int', 'leq', 'max, min', 'tree, L, N', 't', 'top', 'depth', 'isHeap', 'initial', 'InitHeap', 'initHeap', 'replace, insert'].map((n, i) => (
            <div key={i} style={{position: 'absolute', left: 30, top: 28 + i * 42, fontFamily: MONO, fontSize: 24, color: C.text}}>{n}</div>
          ))}
        </ModShape>
        <SmlListing x={HX} y={HY} w={830} s={HS} code={HEAP_FULL} line={base} />
        {lv > 0 ? (
          <Fx x={HX} y={HY} w={830} h={17 * HS * 1.42 + HS + 6} effects={[levels({blackPoint: Math.min(0.98, 1.1 * lv), whitePoint: 1, gamma: 1 - 0.5 * lv})]}>
            <SmlListing x={0} y={0} w={830} s={HS} code={HEAP_FULL} line={over} style={{background: 'transparent', border: '2px solid transparent', boxShadow: 'none'}} />
          </Fx>
        ) : null}
        {S.on('prune') ? <Lab x={HX} y={HY + 17 * HS * 1.42 + HS + 20} s={26} c={C.gold} o={ez(S, fP + 46, 12)}>seven lines stay lit</Lab> : null}
        {S.on('constraint') ? (
          <div style={{opacity: ez(S, fK, 14)}}>
            <Lab x={1430} y={262} s={24} c={C.dim} weight={600}>a signature constraint</Lab>
            <SmlListing x={1430} y={300} w={440} s={22} code={CONSTRAINT} hl={[{at: 'constraint', a: 1, b: 1, c: C.gold}]} />
          </div>
        ) : null}
      </div>
      {/* the countdown: only the question */}
      {S.on('q') ? (
        <>
          <Question x={160} y={240} w={1000} o={ez(S, fQ + 4, 10)}>After <span style={{fontFamily: MONO, fontSize: 30}}>{paintSml('structure Heap: HEAP = ...')}</span> with the short HEAP, which are accepted?</Question>
          {exprs.map((e, i) => <div key={i} style={{position: 'absolute', left: 360, top: 470 + i * 96, fontFamily: MONO, fontSize: 38, fontWeight: 600, whiteSpace: 'pre', opacity: ez(S, fQ + 8 + i * 4, 10)}}>{paintSml(e)}</div>)}
          {S.on('ans') ? exprs.map((_, i) => S.f >= fMark[i] ? <Mark key={i} x={270} y={470 + i * 96} ok={ok[i]} s={50} o={ez(S, fMark[i], 8)} /> : null) : null}
        </>
      ) : null}
      <Ring x={1500} y={560} />
      {S.on('ans') ? (
        <div style={{opacity: ez(S, fA + 30, 14)}}>
          <SmlListing x={1180} y={420} w={700} s={22} code={HEAP_SHORT} line={(i, ln) => i === 2 ? <>{smlLine(ln)}<span style={{color: S.on('seven') ? C.gold : C.dim, opacity: S.on('seven') ? 0.45 + 0.55 * ez(S, f7, 12) : 0.45, fontWeight: S.on('seven') ? 700 : 500}}> = int</span></> : undefined} />
          {S.on('seven') ? <Lab x={1180} y={420 + SHORT_LINES.length * 22 * 1.42 + 40} w={700} s={26} c={C.gold} o={ez(S, f7 + 6, 12)}>hidden: components. Not hidden: what item is.</Lab> : null}
        </div>
      ) : null}
      {S.on('today') ? <Lab x={160} y={900} w={1700} s={28} c={C.text} weight={500} o={ez(S, fT, 14)}>Today's Standard ML also has <span style={{fontFamily: MONO, color: C.violet}}>:&gt;</span>, an opaque constraint that hides type identities too. The <span style={{fontFamily: MONO, color: C.violet}}>:</span> here is the transparent one.</Lab> : null}
    </>
  );
};
