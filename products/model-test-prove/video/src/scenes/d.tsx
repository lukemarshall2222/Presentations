// Chapters 4 and 5: The spec theorem; Specs of the examples (S0401, S0501, S0502).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {P, monoStack} from '../palette';
import {paintLean} from '../lean';
import {Illus, Lab, Listing, Rail, Tabs, listingLineY, colX, lerp, lineH} from '../motifs';
import {SPEC_OK, ATTR_SIMPS, DOUBLED_OK, THEOREMS} from '../code';

// ================================================================ S0401 Written for the caller
export const S0401: React.FC = () => {
  const S = useS();
  const s = 25, X = 100, Y = 300;
  const L = SPEC_OK.split('\n');
  const hfLine = 3, concl = 5;
  const c1 = L[hfLine].indexOf('post value'), c2 = L[concl].indexOf('post value mapped');
  const band = (line: number, col: number, len: number) => ({x: colX(X, s, col), y: listingLineY(Y, s, line, false) + s * 1.28, w: len * s * 0.6});
  const A = band(hfLine, c1, 'post'.length), B = band(concl, c2, 'post'.length);
  const travel = S.ease('out', 26);
  const bandOn = S.on('hyp');
  const bx = lerp(A.x, B.x, travel), by = lerp(A.y, B.y, travel);
  const inf = S.on('infer');
  const fill = S.ease('infer', 18, 26);
  const reqs = [{k: 'apply', t: 'step applies it without help'}, {k: 'pre', t: 'its preconditions: ones step can discharge'}, {k: 'post', t: 'its postcondition: what callers\' proofs need'}];
  return (
    <>
      <Tabs lit={2} />
      <H at={0}>Written for the caller</H>
      <In at="caller" x={100} y={232}><T s={28} c={C.dim} w={600}>Each model gets a step theorem: <span style={{color: C.text}}>proofs about code calling it</span> should be effortless.</T></In>
      {S.on('caller') ? <Listing x={X} y={Y} w={1520} code={SPEC_OK} s={s} show={() => S.lin('caller', 12) * (0.4 + 0.6 * S.lin('spec', 10))} hl={[{at: 'spec', a: 1, b: 1, c: P.attr, until: 'hyp'}]} /> : null}
      {/* the same post, in and out: a band under it, travelling from the hypothesis to the conclusion */}
      {bandOn ? <div style={{position: 'absolute', left: bx - 3, top: by, width: A.w + 6, height: 7, borderRadius: 4, background: C.teal, opacity: S.lin('hyp', 8)}} /> : null}
      {S.on('out', 26) ? <div style={{position: 'absolute', left: A.x - 3, top: A.y, width: A.w + 6, height: 7, borderRadius: 4, background: rgba(C.teal, 0.85)}} /> : null}
      {/* +inferPost: step reads the closure's own spec and fills post in */}
      {inf ? (
        <>
          <div style={{position: 'absolute', left: colX(X, s, c1) - 6, top: listingLineY(Y, s, hfLine, false) - 2, width: 'post value'.length * s * 0.6 + 12, height: lineH(s) + 4, boxSizing: 'border-box', border: `3px dashed ${rgba(C.teal, 1 - fill)}`, borderRadius: 8, background: rgba(C.teal, 0.22 * fill)}} />
          <In at="infer" d={6} x={colX(X, s, L[hfLine].length) + 24} y={listingLineY(Y, s, hfLine, false) + 2} from="left"><span style={{fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 800, color: C.bg, background: C.teal, borderRadius: 8, padding: '2px 12px'}}>step* +inferPost</span></In>
        </>
      ) : null}
      {reqs.map((r, k) => (
        <In key={r.k} at={r.k} x={100 + k * 500} y={680} w={470}>
          <div style={{borderRadius: 14, border: `2px solid ${rgba(C.green, 0.5)}`, background: rgba(C.green, 0.07), padding: '14px 18px', height: 110, boxSizing: 'border-box'}}>
            <T s={27} w={700}>{r.t}</T>
          </div>
        </In>
      ))}
      <In at="out" d={20} x={100} y={840} w={1450}><T s={27} c={C.dim} w={500}>the closure's own spec goes in as <span style={{fontFamily: monoStack(MONO), color: C.teal}}>post</span>, and comes out on <span style={{fontFamily: monoStack(MONO), color: C.green}}>.Ok mapped</span></T></In>
      <Rail before={8} />
    </>
  );
};

// ================================================================ S0501 Every facet
export const S0501: React.FC = () => {
  const S = useS();
  const plates = [{fn: 'doubled', x: 160}, {fn: 'scale', x: 900}];
  const PY = 470;
  const dockAt = (i: number) => (i < 2 ? S.at('names', 8 + i * 16) : S.at('scale', 6 + (i - 2) * 16));
  return (
    <>
      <Tabs lit={2} />
      <H at={0}>Every facet</H>
      <In at="back" x={100} y={232}><T s={28} c={C.dim} w={600}>a spec for each example function, in <span style={{fontFamily: monoStack(MONO), color: C.slate}}>tests/lean/Results/Properties.lean</span></T></In>
      {S.on('attr') ? <Listing x={100} y={290} w={1240} code={ATTR_SIMPS} s={22} show={() => S.lin('attr', 10)} hl={[{at: 'sees', a: 2, b: 3, c: C.teal}]} /> : null}
      {plates.map((p, k) => (
        <In key={p.fn} at="facets" d={k * 8} x={p.x} y={PY}>
          <div style={{width: 640, height: 74, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 36, fontWeight: 800, color: C.text}}>{p.fn}</div>
        </In>
      ))}
      {plates.map((p, k) => ['Ok', 'Err'].map((f, j) => {
        const i = k * 2 + j;
        const th = THEOREMS[i];
        const docked = S.f >= dockAt(i);
        const g = docked ? S.lin(dockAt(i), 10, 10) : 0;
        const tx = p.x + 40 + j * 320;
        return (
          <React.Fragment key={p.fn + f}>
            {S.on('facets', 10 + k * 8) ? (
              <>
                <div style={{position: 'absolute', left: tx + 120, top: PY + 74, width: 3, height: 40, background: rgba(C.slate, 0.7), opacity: S.lin('facets', 8, 10 + k * 8)}} />
                <div style={{position: 'absolute', left: tx + 50, top: PY + 112, width: 140, height: 50, boxSizing: 'border-box', borderRadius: '8px 8px 22px 22px', border: `3px solid ${g > 0 ? rgba(C.green, 0.5 + 0.5 * g) : C.slate}`, background: g > 0 ? rgba(C.green, 0.2 * g) : rgba(C.slate, 0.1),
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 800, color: g > 0.5 ? C.green : C.slate, opacity: S.lin('facets', 8, 12 + k * 8)}}>{f}</div>
              </>
            ) : null}
            {docked ? (
              <In at={dockAt(i)} x={tx - 10} y={PY + 184} from="up">
                <div style={{width: 280, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 800, color: C.text}}>{th.name}</div>
              </In>
            ) : null}
          </React.Fragment>
        );
      }))}
      <In at="facets" d={20} x={100} y={780} w={1480}><T s={27} c={C.dim} w={500}>every facet: each constructor, the empty input, the failure</T></In>
      <Rail before={8} />
    </>
  );
};

// ================================================================ S0502 Unfold, then step
export const S0502: React.FC = () => {
  const S = useS();
  const s = 24, X = 100, Y = 262;
  const spill = S.ease('more', 18) * (1 - S.ease('fix', 18));
  const extra = ['  simp only [doubled.closure.Insts.CoreOpsFunctionFnOnceTupleI32I32.call_once]', '  split', '  · simp_all', '    scalar_tac', '  · …'];
  // the box is sized for unfold + step* + one short line
  const bTop = listingLineY(Y, s, 2), bH = lineH(s) * 3 + 10;
  const checks = [{k: 'lake', t: 'lake build Aeneas --wfail'}, {k: 'verify', t: 'make -C tests/lean verify'}, {k: 'cargo', t: 'make cargo-test'}];
  return (
    <>
      <Tabs lit={2} />
      <H at={0}>Unfold, then step</H>
      <In at="two" x={0} y={0} from="fade"><Listing x={X} y={Y} w={1200} code={DOUBLED_OK} s={s} title="Properties.lean" hl={[{at: 'two', a: 3, b: 4, c: C.teal, until: 'more'}, {at: 'ip', a: 4, b: 4, c: C.gold, until: 'more'}]} /></In>
      {S.on('two') ? <div style={{position: 'absolute', left: X - 12, top: bTop - 6, width: 760, height: bH, boxSizing: 'border-box', border: `3px dashed ${rgba(C.teal, 0.8)}`, borderRadius: 12, opacity: S.lin('two', 10, 8)}} /> : null}
      <In at="aim" x={X + 780} y={bTop + 20}><T s={28} w={700} c={C.teal}>the aim: two lines</T></In>
      {/* a longer proof pushed in spills over the box's edge (illustration), then retracts */}
      {spill > 0.01 ? (
        <div style={{position: 'absolute', left: X + 7, top: bTop + lineH(s) * 2, opacity: spill}}>
          {extra.map((l, i) => <div key={i} style={{fontFamily: monoStack(MONO), fontSize: s, lineHeight: `${lineH(s)}px`, whiteSpace: 'pre', padding: `0 ${s * 0.8}px`, transform: `translateY(${(1 - spill) * -20 * (i + 1)}px)`, color: i >= 1 ? rgba('#ffffff', 0.9) : undefined}}>{paintLean(l)}</div>)}
          <div style={{position: 'absolute', left: 820, top: 30}}><Illus t="illustration" rel /></div>
        </div>
      ) : null}
      {S.on('fix') ? (
        <>
          <In at="fix" d={8} x={1050} y={560}>
            <div style={{width: 520, borderRadius: 14, border: `3px solid ${rgba(C.gold, 0.5 + 0.5 * S.lin('fix', 10, 14))}`, background: rgba(C.gold, 0.06 + 0.12 * S.lin('fix', 10, 14)), padding: '14px 20px', boxShadow: `0 0 ${30 * S.lin('fix', 10, 14)}px ${rgba(C.gold, 0.35)}`}}>
              <div style={{fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 800, color: C.gold}}>map.spec_Ok</div>
              <T s={22} c={C.dim} w={500} style={{marginTop: 4}}>improve the model's spec theorem, not the proof</T>
            </div>
          </In>
          <Svg><Arrow x1={X + 760} y1={bTop + bH / 2} x2={1046} y2={600} at="fix" d={4} color={C.gold} w={4} bend={-50} /></Svg>
        </>
      ) : null}
      <In at="checks" x={100} y={700}><T s={26} w={700} c={C.dim}>before submitting</T></In>
      {checks.map((c, k) => (
        <In key={c.k} at="checks" d={6 + k * 6} x={100} y={750 + k * 66}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <span style={{width: 22, height: 22, borderRadius: 99, background: S.on(c.k, 10) ? C.green : rgba(C.dim, 0.5), display: 'inline-block', boxShadow: S.on(c.k, 10) ? `0 0 14px ${rgba(C.green, 0.7)}` : undefined}} />
            <span style={{fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 700, color: C.text}}><span style={{color: C.dim}}>$ </span>{c.t}</span>
            {c.k === 'lake' ? <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, opacity: S.lin('lake', 10, 16)}}>a warning fails the build</span> : null}
          </div>
        </In>
      ))}
      <Rail before={8} />
    </>
  );
};
