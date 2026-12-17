// Chapter 4: Version 3 (S0401 ImpType corner-pinned into the TYPE slot, S0402 the 1989 report page under halftone).
import React from 'react';
import {cornerPin} from '@remotion/effects/corner-pin';
import {halftone} from '@remotion/effects/halftone';
import {C, FONT, MONO, H, rgba, useS} from '../kit';
import {SmlListing, Lab, Mono, Mark, ModShape, Illus, Fx, ez, lerp, clamp01, paintSml} from '../motifs';
import {TYPE_FCT_V2, IMPTYPE} from '../code';
import {wordF, Strike} from './common';

// ImpType's type variables, ported: a type variable is a cell (ref NONE or ref (SOME t)); mkSubst assigns; prType follows.
type IT = 'INT' | 'BOOL' | {tv: {v: IT | null}};
const prImp = (t: IT): string => t === 'INT' ? 'int' : t === 'BOOL' ? 'bool' : t.tv.v === null ? 'a?' : prImp(t.tv.v);
const mkSubst = (tv: {v: IT | null}, ty: IT) => { if (tv.v !== null) throw new Error('MkSubst'); tv.v = ty; };
const CELL = (() => { const tv = {v: null as IT | null}; const before = prImp({tv}); mkSubst(tv, 'INT'); return {before, after: prImp({tv}), contents: tv.v === 'INT' ? 'SOME int' : '?'}; })();

// ================================================================ the TYPE slot (S0401, called back small in S0402)
const SLOT = {x: 100, y: 236, w: 780, h: 740};
const LS = 19;
const Pins: React.FC<{x: number; y: number; w: number; h: number; p: number; k?: number}> = ({x, y, w, h, p, k = 1}) => (
  <>{[[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([px, py], i) => (
    <div key={i} style={{position: 'absolute', left: px - 11 * k, top: py - 11 * k, width: 22 * k, height: 22 * k, borderRadius: 11 * k, background: C.gold, boxShadow: `0 0 ${18 * p}px ${rgba(C.gold, 0.9)}`, opacity: p, transform: `scale(${0.6 + 0.4 * p})`}} />
  ))}</>
);
const Slot: React.FC<{o?: number}> = ({o = 1}) => (
  <div style={{position: 'absolute', left: SLOT.x - 16, top: SLOT.y - 16, width: SLOT.w + 32, height: SLOT.h + 32, borderRadius: 26, border: `3px dashed ${rgba(C.gold, 0.85)}`, opacity: o}}>
    <div style={{position: 'absolute', left: 22, top: -20, background: C.bg, padding: '0 10px', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.gold}}>TYPE</div>
  </div>
);

// ================================================================ S0401 Type variables as references
// cornerPin: start quad = the canvas shrunk to 0.3 about a point near its top right, turned and skewed; end = identity.
const CAN = {x: 0, y: 200, w: 1920, h: 830};
const rot = (u: number, v: number, cu: number, cv: number, s: number, th: number): [number, number] => {
  const du = (u - cu) * s, dv = (v - cv) * s * (CAN.h / CAN.w);
  const ru = du * Math.cos(th) - dv * Math.sin(th), rv = du * Math.sin(th) + dv * Math.cos(th);
  return [cu + ru, cv + rv * (CAN.w / CAN.h)];
};
export const S0401: React.FC = () => {
  const S = useS();
  const fV = S.at('v3'), fR = S.at('refs'), fW = S.at('withtype'), fF = S.at('fresh'), fA = S.at('assign'), fS = S.at('same');
  const fly = S.on('v3') ? ez(S, fV + 8, 40) : 0;
  const landed = fly >= 0.999;
  const pin = landed ? ez(S, fV + 48, 10) * (1 - 0.4 * ez(S, fV + 70, 20)) : 0;
  const start = (u: number, v: number) => rot(u, v, 0.97, 0.02, 0.3, -0.26);
  const corner = (u: number, v: number, bend = 0): [number, number] => { const [a, b] = start(u, v); return [lerp(a + bend, u, fly), lerp(b - bend * 0.5, v, fly)]; };
  const cell = S.on('fresh') ? ez(S, fF, 14) : 0;
  const fill = S.on('assign') ? ez(S, fA + 8, 14) : 0;
  const fOn = wordF('S0401', 'on');
  const same = S.on('same') ? ez(S, fS, 12) : 0;
  const imp = <SmlListing x={SLOT.x} y={SLOT.y - CAN.y} w={SLOT.w} h={SLOT.h} s={LS} code={IMPTYPE} title="functor ImpType(): TYPE" />;
  return (
    <>
      <H>Type variables as references</H>
      <Slot />
      {!landed ? <SmlListing x={SLOT.x} y={SLOT.y} w={SLOT.w} h={SLOT.h} s={16} code={TYPE_FCT_V2} title="functor Type(): TYPE" o={1 - 0.5 * fly} /> : null}
      {/* the parts that use TYPE: they never move */}
      <ModShape x={990} y={300} w={400} h={140} kind="functor" label="type checker" color={C.violet} labelS={24} />
      <ModShape x={990} y={560} w={400} h={140} kind="functor" label="unification" color={C.violet} labelS={24} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {[370, 630].map(y => <path key={y} d={`M${SLOT.x + SLOT.w + 16},${y + 20} C940,${y + 20} 940,${y} 1024,${y}`} fill="none" stroke={rgba(C.teal, 0.8)} strokeWidth={4} strokeDasharray="10 8" />)}
      </svg>
      <Lab x={1040} y={355} s={24} c={C.dim} style={{fontFamily: MONO}}>sees only TYPE</Lab>
      <Lab x={1040} y={615} s={24} c={C.dim} style={{fontFamily: MONO}}>sees only TYPE</Lab>
      {same > 0 ? <><Mark x={1410} y={346} ok o={same} /><Mark x={1410} y={606} ok o={same} /><Lab x={990} y={730} s={26} c={C.green} o={same}>unchanged: both systems build side by side</Lab></> : null}
      {S.on('v3') && !landed ? (
        <Fx x={CAN.x} y={CAN.y} w={CAN.w} h={CAN.h} effects={[cornerPin({topLeft: corner(0, 0), topRight: corner(1, 0, 0.04), bottomRight: corner(1, 1), bottomLeft: corner(0, 1, -0.03)})]}>
          {imp}
        </Fx>
      ) : null}
      {landed ? <SmlListing x={SLOT.x} y={SLOT.y} w={SLOT.w} h={SLOT.h} s={LS} code={IMPTYPE} title="functor ImpType(): TYPE"
        hl={[{at: 'withtype', a: 3, b: 4, c: C.gold, until: 'fresh'}, {at: 'fresh', a: 5, b: 5, c: C.teal, until: 'assign'}, {at: 'assign', a: 15, b: 18, c: C.teal, until: fOn}, {at: fOn, a: 19, b: 19, c: C.teal, until: 'same'}] as any} /> : null}
      <Pins x={SLOT.x} y={SLOT.y} w={SLOT.w} h={SLOT.h} p={pin} />
      {S.on('refs') ? <Lab x={990} y={800} w={860} s={30} c={C.gold} o={ez(S, fR, 12) * (1 - same)}>type variables are references: substituting is assignment</Lab> : null}
      {cell > 0 ? (
        <div style={{position: 'absolute', left: 1480, top: 300, width: 400, opacity: cell}}>
          <Lab x={0} y={0} s={26} c={C.dim} style={{fontFamily: MONO}}>a type variable</Lab>
          <div style={{position: 'absolute', left: 0, top: 46, width: 300, height: 92, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${fill > 0.5 ? C.teal : C.slate}`, background: fill > 0.5 ? rgba(C.teal, 0.18) : C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>
            {fill > 0.5 ? <span style={{opacity: clamp01(fill * 2 - 1)}}>ref ({CELL.contents})</span> : 'ref NONE'}
          </div>
          <Lab x={0} y={156} s={26} c={C.dim} o={cell} style={{fontFamily: MONO}}>prType: <span style={{color: C.text}}>"{fill > 0.5 ? CELL.after : CELL.before}"</span></Lab>
          {fill > 0 ? <Lab x={0} y={210} s={26} c={C.teal} o={fill} style={{fontFamily: MONO}}>mkSubst(tv, INT)</Lab> : null}
          {S.f >= fOn ? <Lab x={0} y={260} s={26} c={C.dim} o={ez(S, fOn, 12)} style={{fontFamily: MONO}}>on(S, t) = t</Lab> : null}
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0402 Which is faster?
const PAGE = {x: 110, y: 240, w: 880, h: 560};
export const S0402: React.FC = () => {
  const S = useS();
  const fP = S.at('page'), fN = S.at('norm'), fL = S.at('lesson'), fS = S.at('structure');
  const page = ez(S, fP, 16);
  const strike = ez(S, fP + 40, 14);
  const norm = S.on('norm') ? ez(S, fN, 12) : 0;
  const lesson = S.on('lesson') ? ez(S, fL, 14) : 0;
  const st = S.on('structure') ? ez(S, fS, 16) : 0;
  const k = 0.34;
  return (
    <>
      <H>Which is faster?</H>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: page, transform: `translateY(${(1 - page) * 30}px)`}}>
        <div style={{position: 'absolute', left: PAGE.x, top: PAGE.y, width: PAGE.w, height: PAGE.h, background: '#efe8d6', borderRadius: 6, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
        <Fx x={PAGE.x} y={PAGE.y} w={PAGE.w} h={PAGE.h} effects={[halftone({dotSize: 4, dotSpacing: 4, rotation: 45, colorMode: 'solid', dotColor: '#2a2a33'})]}>
          <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 20%, rgba(0,0,0,0) 40%, rgba(60,50,30,0.28) 100%)', borderRadius: 6}} />
          <div style={{position: 'absolute', left: 60, top: 54, right: 60, fontFamily: MONO, color: '#2a2a33'}}>
            <div style={{fontSize: 30, fontWeight: 700, letterSpacing: 1}}>Applicative vs. imperative type variables</div>
            <div style={{height: 3, background: '#2a2a33', margin: '18px 0 30px', opacity: 0.6}} />
            <div style={{fontSize: 30, lineHeight: 1.55, fontWeight: 700}}>The applicative version was sometimes twice as fast as the imperative one, and never slower.</div>
            <div style={{fontSize: 30, lineHeight: 1.55, fontWeight: 700, marginTop: 22}}>The relative speed varied a lot from expression to expression.</div>
            <div style={{fontSize: 26, fontWeight: 700, marginTop: 40, textAlign: 'right'}}>M. Tofte, 1989</div>
          </div>
        </Fx>
        <Illus x={PAGE.x} y={PAGE.y + PAGE.h + 16} />
        <Lab x={PAGE.x + 200} y={PAGE.y + PAGE.h + 18} s={24} c={C.dim} italic>reported, 1989; not re-run</Lab>
      </div>
      <div style={{position: 'absolute', left: 1080, top: 250, width: 780, opacity: page}}>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, letterSpacing: 2, textTransform: 'uppercase'}}>expected winner</div>
        <div style={{fontFamily: FONT, fontSize: 46, fontWeight: 800, color: C.text, marginTop: 6}}><Strike p={strike}>imperative</Strike></div>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.green, marginTop: 10, opacity: strike}}>applicative: never slower</div>
      </div>
      {norm > 0 ? <Lab x={1080} y={500} w={780} s={28} c={C.dim} weight={600} o={norm}>Implementors normally choose imperative; composing substitutions is easier that way.</Lab> : null}
      {lesson > 0 ? <Lab x={PAGE.x} y={880} w={1700} s={40} c={C.gold} weight={800} o={lesson * (1 - 0.5 * st)}>Don't worry about performance too early.</Lab> : null}
      {st > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: st}}>
          <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${1300 - SLOT.x * k}px, ${600 - SLOT.y * k}px) scale(${k})`}}>
            <Slot />
            <SmlListing x={SLOT.x} y={SLOT.y} w={SLOT.w} h={SLOT.h} s={LS} code={IMPTYPE} title="functor ImpType(): TYPE" />
            <Pins x={SLOT.x} y={SLOT.y} w={SLOT.w} h={SLOT.h} p={1} k={2.4} />
          </div>
          <Lab x={1080} y={620} w={190} s={24} c={C.text} weight={700} style={{textAlign: 'right'}}>the slot that made switching cheap</Lab>
          <Lab x={1570} y={640} w={300} s={24} c={C.dim} weight={600} o={ez(S, fS + 30, 12)}>Type's constructors kept out of TYPE</Lab>
          <Lab x={1570} y={730} w={300} s={24} c={C.dim} weight={600} o={ez(S, fS + 60, 12)}>unification never looks inside</Lab>
        </div>
      ) : null}
    </>
  );
};
void Mono; void paintSml;
