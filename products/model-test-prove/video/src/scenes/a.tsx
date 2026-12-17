// Chapters 0 and 1: Cold open; Thirty seconds of Aeneas (S0001, S0002, S0101).
import React from 'react';
import {vignette} from '@remotion/effects/vignette';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {P, monoStack} from '../palette';
import {paintLean} from '../lean';
import {Fx, Illus, Lab, Listing, Rail, colX, listingLineY, lerp, TABS} from '../motifs';
import {RS_SCALE_FN, LEAN_SCALE, MODEL} from '../code';

// ================================================================ S0001 The library you didn't translate
export const S0001: React.FC = () => {
  const S = useS();
  const vig = S.ease('trust', 34, 24);
  // geometry
  const RX = 100, RY = 260, LX = 100, LY = 440, s = 24;
  const linkY = listingLineY(LY, s, 4) + s * 1.4 - 4; // under line 5 ("  core.result.Result.map …")
  const linkX0 = colX(LX, s, 2), linkX1 = colX(LX, s, 2 + 'core.result.Result.map'.length);
  const MX = 920, MY = 720, MW = 900;
  // the model's attribute and signature; the long lines are cut, visibly, with …
  const ml = MODEL.split('\n');
  const modelHead = [ml[2], ml[3].slice(0, ml[3].indexOf('(fnOnce')) + '…', '  …'].join('\n');
  const cards = [{x: 110, y: 760, t: 'scale_ok'}, {x: 330, y: 820, t: 'scale_err'}, {x: 550, y: 760, t: 'your proof'}];
  return (
    <Fx x={0} y={0} w={1920} h={1030} effects={[vignette({amount: 0.82 * vig, radius: 0.26, feather: 0.5, center: [(MX + MW / 2) / 1920, (MY + 90) / 1030], mode: 'alpha'})]}>
      <H at={0}>The library you didn't translate</H>
      <In at="rust" x={RX} y={RY}><Listing x={0} y={0} w={1040} code={RS_SCALE_FN} s={s} lang="rust" title="tests/src/results.rs" /></In>
      <In at="trans" x={LX} y={LY}><Listing x={0} y={0} w={1320} code={LEAN_SCALE} s={s} title="generated Lean" hl={[{at: 'call', a: 5, b: 5}]} /></In>
      {S.on('call') ? <div style={{position: 'absolute', left: linkX0, top: linkY, width: (linkX1 - linkX0) * S.ease('call', 14), height: 4, borderRadius: 2, background: C.gold}} /> : null}
      {S.on('hand') ? (
        <>
          <Svg><Arrow x1={(linkX0 + linkX1) / 2 + 80} y1={linkY + 10} x2={MX + 60} y2={MY - 6} at="hand" color={C.gold} w={4} bend={-40} /></Svg>
          <In at="hand" d={8} x={MX} y={MY} from="right">
            <div style={{position: 'relative', width: MW}}>
              <Listing x={0} y={0} w={MW} code={modelHead} s={20} title="Std/Core/CoreResult.lean" edge={C.gold} />
              <div style={{position: 'absolute', right: 18, top: 5}}><span style={{fontFamily: FONT, fontSize: 18, fontWeight: 800, color: C.bg, background: C.gold, borderRadius: 8, padding: '2px 10px', whiteSpace: 'nowrap'}}>hand-written</span></div>
            </div>
          </In>
        </>
      ) : null}
      {S.on('trust') ? (
        <>
          {cards.map((c, k) => (
            <In key={k} at="trust" d={k * 6} x={c.x} y={c.y} from="pop">
              <div style={{width: 190, height: 70, borderRadius: 12, border: `2px solid ${rgba(C.teal, 0.7)}`, background: rgba(C.teal, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 20, fontWeight: 700, color: C.teal}}>{c.t}</div>
            </In>
          ))}
          <Svg>{cards.map((c, k) => <Arrow key={k} x1={c.x + 190} y1={c.y + 35} x2={MX - 6} y2={MY + 70 + k * 30} at="trust" d={12 + k * 6} color={C.teal} w={3} bend={k === 1 ? 20 : -14} />)}</Svg>
          <Illus x={110} y={870} o={S.lin('trust', 10)} />
        </>
      ) : null}
    </Fx>
  );
};

// ================================================================ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const keys = ['model', 'test', 'prove', 'map'];
  const W = [330, 330, 330, 230], X0 = 960 - (330 * 3 + 230 + 18 * 3) / 2;
  let x = X0;
  return (
    <>
      <In at="title" x={0} y={190} w={1920}>
        <T s={128} w={800} center lh={1}>Model, Test, <span style={{color: C.teal}}>Prove</span></T>
        <T s={40} w={500} c={C.dim} center style={{marginTop: 22}}>Adding the Rust standard library to Aeneas</T>
      </In>
      {/* the index divider: three tabs cut along its top edge, and a smaller fourth that clips on */}
      <In at="title" d={10} x={X0 - 30} y={640} w={330 * 3 + 230 + 18 * 3 + 60} from="fade">
        <div style={{height: 230, borderRadius: 18, background: `linear-gradient(180deg, ${rgba(C.panel2, 0.95)}, ${rgba(C.panel, 0.95)})`, border: `2px solid ${rgba(C.line, 0.9)}`}} />
      </In>
      {keys.map((k, i) => {
        const xi = x; x += W[i] + 18;
        if (!S.on(i < 3 ? 'title' : 'map', i < 3 ? 10 : 0)) return null;
        const lift = S.sp(k, 0, {damping: 9, stiffness: 160}) * (1 - S.ease(k, 18, 22));
        const lit = S.on(k) ? 1 : 0;
        return (
          <In key={k} at={i < 3 ? 'title' : 'map'} d={i < 3 ? 10 + i * 4 : 0} x={xi} y={560 - 26 * lift} from={i === 3 ? 'right' : 'up'}>
            <div style={{width: W[i], height: i === 3 ? 72 : 86, boxSizing: 'border-box', borderRadius: '18px 18px 0 0', border: `3px solid ${lit ? C.gold : rgba(C.line, 1)}`, borderBottom: 'none',
              background: lit ? rgba(C.gold, 0.16) : rgba(C.panel2, 1), display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: i === 3 ? 14 : 0,
              fontFamily: FONT, fontSize: i === 3 ? 34 : 44, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: lit ? C.gold : C.dim}}>{TABS[i]}</div>
          </In>
        );
      })}
    </>
  );
};

// ================================================================ S0101 Words you'll need
export const S0101: React.FC = () => {
  const S = useS();
  const tint = S.ease('lean', 40);
  const nodes = ['Rust', 'Charon', 'LLBC', 'Aeneas', 'Lean'];
  const NX = 100, NW = 210, GAP = 78, NY = 470, NH = 110;
  const showN = (i: number) => (i === 0 ? S.on('charon') : i <= 2 ? S.on(i === 1 ? 'charon' : 'llbc') : S.on('lean'));
  const stripW = nodes.length * NW + (nodes.length - 1) * GAP + 20;
  return (
    <>
      <H at={0}>Words you'll need</H>
      {/* the pipeline strip, drawn neutral; linearGradientTint washes it from rust orange to Lean teal */}
      <Fx x={NX - 10} y={NY - 10} w={stripW} h={NH + 20} effects={[linearGradientTint({start: [0, 0.5], end: [1, 0.5], startColor: P.rust, endColor: C.teal, amount: 0.85 * tint})]}>
        {nodes.map((n, i) => (showN(i) ? (
          <React.Fragment key={n}>
            <div style={{position: 'absolute', left: 10 + i * (NW + GAP), top: 10, width: NW, height: NH, boxSizing: 'border-box', borderRadius: 18, border: '3px solid #e8ecf8', background: 'rgba(232,236,248,0.16)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 38, fontWeight: 800, color: '#f4f6ff', opacity: S.lin(i === 0 || i === 1 ? 'charon' : i === 2 ? 'llbc' : 'lean', 10, i === 4 ? 10 : i === 3 ? 0 : 0)}}>{n}</div>
            {i > 0 ? <div style={{position: 'absolute', left: 10 + i * (NW + GAP) - GAP + 10, top: 10 + NH / 2 - 3, width: GAP - 20, height: 6, borderRadius: 3, background: '#e8ecf8'}} /> : null}
          </React.Fragment>
        ) : null))}
      </Fx>
      <In at="result" x={NX + 3 * (NW + GAP) - 40} y={NY + NH + 40}>
        <div style={{display: 'flex', gap: 18, alignItems: 'center', fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700}}>
          <span style={{color: C.dim, fontFamily: FONT, fontWeight: 600, fontSize: 26}}>every function returns</span>
          <span style={{color: P.type}}>Result</span>
          <span style={{color: C.green, border: `2px solid ${rgba(C.green, 0.6)}`, borderRadius: 10, padding: '2px 12px'}}>ok v</span>
          <span style={{color: C.red, border: `2px solid ${rgba(C.red, 0.6)}`, borderRadius: 10, padding: '2px 12px'}}>fail</span>
        </div>
      </In>
      <In at="spec" x={NX} y={800}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 46, whiteSpace: 'pre'}}>{paintLean('f x ⦃ r => P r ⦄')}</div>
          {S.on('step') ? <span style={{fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 800, color: C.bg, background: P.attr, borderRadius: 10, padding: '4px 14px', transform: `translateY(${(1 - S.sp('step')) * -30}px)`, opacity: S.lin('step', 8)}}>@[step]</span> : null}
          {S.on('step', 10) ? <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, opacity: S.lin('step', 10, 10)}}>a step theorem: the step tactic uses it</span> : null}
        </div>
      </In>
      <Rail before={0} add={[{k: 'charon', at: 'charon'}, {k: 'llbc', at: 'llbc'}, {k: 'result', at: 'result'}, {k: 'spec', at: 'spec'}, {k: 'stepthm', at: 'step', d: 14}]} />
    </>
  );
};
