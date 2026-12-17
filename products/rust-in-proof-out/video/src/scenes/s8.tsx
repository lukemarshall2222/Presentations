// Scenes for section 8: Outro
import React from 'react';
import {C, FONT, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Route, LangCard, Lab, Seal, Square, lerp, clamp01, routeX} from '../motifs';
import {RUST_ADD} from './s0';
import {PROOF} from './s6';

// ================================================================ F26 Rust in, proof out: bound under one seal
export const F26: React.FC = () => {
  const S = useS();
  const rise = S.ease(0, 22);
  const sink = S.ease('s1', 18);
  const lit = [['1.68s', 0], ['5.20s', 1], ['9.28s', 2], ['12.88s', 3], ['14.56s', 4], ['17.68s', 5]].map(([k, i]) => ({i: i as number, at: k as string}));
  const open = S.on('19.84s') ? S.ease('19.84s', 22) : 0;
  const LP = {x: 100, w: 700}, RP = {x: 810, w: 1010}, PY = 200, PH = 690;
  const sweep = S.on('22.40s') ? S.ease('22.40s', 30) : 0;
  const seal = S.on('24.28s') ? S.sp('24.28s', 0, {damping: 11}) : 0;
  const tl = S.on('26.80s') ? S.ease('26.80s', 14) : 0, tr = S.on('27.68s') ? S.ease('27.68s', 14) : 0;
  return (
    <>
      {/* the route, walked once more */}
      {sink < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: rise * (1 - sink), transform: `translateY(${(1 - rise) * 380 + sink * 300}px)`}}>
          <Route y={470} big lit={lit} />
          <Lab x={routeX(2, true) - 160} y={470 + 140} at="9.28s" d={6} s={28} c={C.gold} w={320} center>pinned to the same Lean</Lab>
          <Lab x={routeX(5, true) - 160} y={470 + 140} at="17.68s" d={4} s={28} c={C.green} w={320} center>0 errors · 0 sorry</Lab>
        </div>
      ) : null}
      {S.on('s1') ? <Route lit={[0, 1, 2, 3, 4, 5].map(i => ({i, at: 0}))} o={sink} /> : null}
      {/* the facing pages: the Rust source and its proof */}
      {open > 0 ? (
        <>
          <div style={{position: 'absolute', left: LP.x, top: PY, width: LP.w, height: PH, transformOrigin: '100% 50%', transform: `perspective(1800px) rotateY(${(1 - open) * 80}deg)`, opacity: Math.min(1, open * 2),
            boxSizing: 'border-box', borderRadius: '18px 4px 4px 18px', background: `linear-gradient(90deg, ${C.panel}, ${C.panel2})`, border: `2px solid ${rgba(C.orange, 0.35)}`}}>
            <div style={{position: 'absolute', left: 0, width: LP.w, top: 30, textAlign: 'center', fontFamily: FONT, fontSize: 72, fontWeight: 800, color: C.orange, opacity: tl, transform: `translateY(${(1 - tl) * -14}px)`}}>Rust in,</div>
            <LangCard x={28} y={170} w={650} lang="rust" code={RUST_ADD} s={22} />
          </div>
          <div style={{position: 'absolute', left: RP.x, top: PY, width: RP.w, height: PH, transformOrigin: '0% 50%', transform: `perspective(1800px) rotateY(${-(1 - open) * 80}deg)`, opacity: Math.min(1, open * 2),
            boxSizing: 'border-box', borderRadius: '4px 18px 18px 4px', background: `linear-gradient(90deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.text, 0.25)}`}}>
            <div style={{position: 'absolute', left: 0, width: RP.w, top: 30, textAlign: 'center', fontFamily: FONT, fontSize: 72, fontWeight: 800, color: C.text, opacity: tr, transform: `translateY(${(1 - tr) * -14}px)`}}>proof out.</div>
            <LangCard x={28} y={170} w={962} lang="lean" code={PROOF} s={22} />
          </div>
          <Svg>
            <Square x={LP.x + 250} y={PY + 380} s={200} id={`f26-${S.f}`} axes={open} diag={open} tri={open * (1 - sweep)} solid={sweep} labels={0} />
          </Svg>
          <Lab x={LP.x + 140} y={PY + 600} at="22.40s" d={10} s={26} c={C.gold} w={420} center>for every input</Lab>
        </>
      ) : null}
      {seal > 0 ? <Seal x={805} y={PY + 470} r={62} p={seal} /> : null}
      <Lab x={RP.x + 110} y={PY + 446} at="24.28s" d={8} s={32} c={C.green}>a spec the next proof can reuse</Lab>
    </>
  );
};
void interpolate; void CL; void lerp; void clamp01;
