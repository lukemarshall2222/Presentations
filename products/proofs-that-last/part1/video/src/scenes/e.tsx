// Part 1 scenes, chapters 7 to 9: S0701, S0702, S0801, S0802, S0803, S0901, S0902.
import React from 'react';
import {levels} from '@remotion/effects/levels';
import {lightLeak} from '@remotion/effects/light-leak';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Chip, Ring} from '../kit';
import {GoalView} from '../GoalView';
import {CodePanel, CodeLine, paintLean} from '../lean';
import {P, monoStack} from '../palette';
import {Fx, Illus, Lab, L, Leaflet, lerp, clamp01, charW} from '../motifs';
import {LeafletCover, PanelBody, PencilGlyph, SearchGlyph, ClockGlyph} from './a';

// ================================================================ S0701 Pure constants
const PINS = [
  {t: 'simp', k: 'tags', c: C.slate},
  {t: 'agrind', k: 'agrind', c: C.teal},
  {t: 'scalar_tac', k: 'scalar', c: C.gold},
  {t: 'bvify', k: 'bv', c: C.violet},
];
export const S0701: React.FC = () => {
  const S = useS();
  const X = 460, Y = 420;
  return (
    <>
      <H at={0} color={C.gold}>Pure constants</H>
      <In at="const" x={X} y={Y - 110}><Lab x={0} y={0} s={26} style={{position: 'relative'}}>a Rust constant, translated as a plain value</Lab></In>
      <In at="const" x={X} y={Y}>
        <div style={{width: 1000, boxSizing: 'border-box', borderRadius: 18, background: P.panel, border: `2px solid ${rgba(C.gold, 0.5)}`, padding: '42px 40px 34px'}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 38, whiteSpace: 'pre'}}>{paintLean('theorem Q_val : Q.val = 3329 := by decide')}</div>
        </div>
      </In>
      {PINS.map((p, i) => S.on(p.k) ? (
        <div key={p.t} style={{position: 'absolute', left: X + 40 + i * 240, top: Y - 34, transform: `scale(${S.sp(p.k)}) rotate(${(i - 1.5) * 4}deg)`}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.bg, background: p.c, borderRadius: 999, padding: '8px 20px', boxShadow: `0 0 0 4px ${rgba(p.c, 0.35)}, 0 8px 18px rgba(0,0,0,0.45)`, whiteSpace: 'nowrap'}}>{p.t}</div>
        </div>
      ) : null)}
      {S.on('const') ? <Illus x={X} y={Y + 150} t="Q = 3329: ML-KEM's modulus" o={S.lin('const', 10)} /> : null}
    </>
  );
};

// ================================================================ S0702 Monadic constants
export const S0702: React.FC = () => {
  const S = useS();
  const crack = S.ease('compute', 22);
  const husk = S.ease('spec_ok', 26);
  const X = 100;
  return (
    <>
      <H at={0} color={C.gold}>Monadic constants</H>
      {/* the nut in its shell */}
      <In at="shell" x={X} y={300}>
        <div style={{position: 'relative', width: 300, height: 220}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 140, height: 200, borderRadius: '100px 0 0 100px', background: '#8a6a43', border: '4px solid #5b4227', transform: `translateX(${-50 * crack}px) rotate(${-14 * crack}deg)`, transformOrigin: '100% 100%'}} />
          <div style={{position: 'absolute', left: 140, top: 0, width: 140, height: 200, borderRadius: '0 100px 100px 0', background: '#8a6a43', border: '4px solid #5b4227', transform: `translateX(${50 * crack}px) rotate(${14 * crack}deg)`, transformOrigin: '0% 100%'}} />
          <div style={{position: 'absolute', left: 50, top: 70, width: 180, height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 700, color: C.text, opacity: crack}}><span style={{whiteSpace: 'pre'}}>{paintLean('ok value')}</span></div>
          <div style={{position: 'absolute', left: 0, top: 216, width: 300, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 24, color: C.dim}}>{paintLean('MyConst : Result U32')}</div>
        </div>
      </In>
      <In at="compute" x={X + 380} y={310}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre'}}>{paintLean('theorem MyConst_eq : MyConst = ok value := by native_decide')}</div>
      </In>
      <In at="spec" x={X + 380} y={380}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre'}}>{paintLean('@[step] theorem MyConst : MyConst ⦃ fun res => res = value ⦄ := by')}</div>
        <div style={{fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre'}}>{paintLean('  rw [MyConst_eq]; simp [WP.spec_ok]')}</div>
      </In>
      {/* WP.spec_ok: the husk spec (ok ·) falls away, leaving p x */}
      <In at="key" x={X + 380} y={560}>
        <div style={{position: 'relative', width: 900, height: 120, boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `2px solid ${rgba(C.violet, 0.6)}`, padding: '20px 26px'}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 24, color: C.violet, fontWeight: 700}}>WP.spec_ok</div>
          <div style={{position: 'absolute', left: 26, top: 62, display: 'flex', fontFamily: monoStack(MONO), fontSize: 32, whiteSpace: 'pre'}}>
            <span style={{opacity: 1 - husk, display: 'inline-block', transform: `translateY(${husk * 40}px) rotate(${husk * 10}deg)`}}>{paintLean('spec (ok x) p')}</span>
            <span>{paintLean('  ↔  ')}</span>
            <span style={{color: C.gold, fontWeight: 800}}>{paintLean('p x', C.gold)}</span>
          </div>
        </div>
      </In>
      <In at="call" x={X + 380} y={730}>
        <GoalView x={0} y={0} w={760} s={26} count={false} noGoals={false} title="one step"
          hyps={[{t: 'c : U32', at: 'call', d: 20}, {t: 'hc : c = value', at: 'call', d: 20}]}
          goals={[{t: 'let c ← MyConst', out: 'call', d: 0}, {t: '… ⦃ r => … ⦄', at: 'call', d: 20}]} />
      </In>
    </>
  );
};

// ================================================================ S0801 A budget
const ROWS = [
  {t: '3–5 binds', lo: 0.5, hi: 2, k: 'small'},
  {t: '10–15 binds', lo: 2, hi: 10, k: 'medium'},
  {t: '20 or more', lo: 10, hi: 60, k: 'large'},
  {t: 'over 60 s', lo: 60, hi: 90, k: 'over'},
];
const FLAGS = [
  {t: 'step … ×25 in a row', k: 'f1'},
  {t: '∀ x, ∃ y, ∀ z, …', k: 'f2'},
  {t: 'grind', k: 'f3'},
  {t: 'simp [h1, h2, …, h9]', k: 'f4'},
  {t: 'simp_all', k: 'f5'},
];
export const S0801: React.FC = () => {
  const S = useS();
  const X = 100, Y = 300, AX = 330, AW = 560, SEC = AW / 90;
  const lv = S.ease('over', 20, 14);
  const table = (
    <div style={{position: 'relative', width: 900, height: 360}}>
      {ROWS.map((r, i) => S.on(r.k) ? (
        <div key={r.t} style={{position: 'absolute', left: 0, top: 30 + i * 74, opacity: S.lin(r.k, 10)}}>
          <div style={{position: 'absolute', left: 0, top: 6, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, width: 220}}>{r.t}</div>
          <div style={{position: 'absolute', left: AX - X + 100 + r.lo * SEC, top: 0, width: (r.hi - r.lo) * SEC * S.ease(r.k, 18), height: 40, borderRadius: 8, background: i === 3 ? C.red : C.teal}} />
          <div style={{position: 'absolute', left: AX - X + 100 + r.hi * SEC + 12, top: 6, fontFamily: MONO, fontSize: 22, color: C.dim, whiteSpace: 'nowrap'}}>{i === 3 ? 'split it up' : `${r.lo}–${r.hi} s`}</div>
        </div>
      ) : null)}
      {/* the 60 s line */}
      <div style={{position: 'absolute', left: AX - X + 100 + 60 * SEC, top: 10, width: 3, height: 320, background: C.red}} />
      <div style={{position: 'absolute', left: AX - X + 100 + 60 * SEC - 20, top: 330, fontFamily: MONO, fontSize: 22, color: C.red}}>60 s</div>
    </div>
  );
  return (
    <>
      <H at={0} color={C.amber}>A budget</H>
      <In at="budget" x={X} y={Y} from="fade">
        {lv > 0 ? (
          <div style={{position: 'relative', width: 900, height: 360}}>
            <Fx w={900} h={360} effects={[levels({blackPoint: 0.72 * lv, whitePoint: 1, gamma: 1 - 0.4 * lv} as any)]}>{table}</Fx>
            {/* the over-budget bar stays at full contrast on top */}
            <div style={{position: 'absolute', left: AX - X + 100 + 60 * SEC, top: 30 + 3 * 74, width: 30 * SEC, height: 40, borderRadius: 8, background: C.red, boxShadow: `0 0 18px ${rgba(C.red, 0.7 * lv)}`}} />
            <div style={{position: 'absolute', left: AX - X + 100 + 90 * SEC + 12, top: 30 + 3 * 74 + 6, fontFamily: MONO, fontSize: 22, color: C.red, fontWeight: 700, whiteSpace: 'nowrap'}}>split it up</div>
          </div>
        ) : table}
      </In>
      {/* the proof card with red review comments */}
      <In at="flags" x={1170} y={Y}>
        <div style={{width: 520, boxSizing: 'border-box', borderRadius: 14, background: P.panel, border: `2px solid ${rgba(C.slate, 0.4)}`, padding: '14px 20px'}}>
          {FLAGS.map((f, i) => <div key={i} style={{fontFamily: monoStack(MONO), fontSize: 24, lineHeight: '52px', whiteSpace: 'pre', color: S.on(f.k) ? C.text : C.dim}}>{paintLean(f.t)}</div>)}
        </div>
      </In>
      {FLAGS.map((f, i) => S.on(f.k) ? (
        <div key={'c' + i} style={{position: 'absolute', left: 1708, top: Y + 18 + i * 52, opacity: S.lin(f.k, 8), transform: `translateX(${(1 - S.ease(f.k, 10)) * 30}px)`}}>
          <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, color: '#fff', background: C.red, borderRadius: '4px 12px 12px 12px', padding: '6px 12px', whiteSpace: 'nowrap'}}>red flag</div>
        </div>
      ) : null)}
      {S.on('flags') ? <Illus x={1170} y={Y + 300} o={S.lin('flags', 10)} /> : null}
      {/* trace */}
      <In at="trace" x={X} y={760}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 28, whiteSpace: 'pre'}}>{paintLean('set_option trace.Step true in')}<span style={{color: C.dim}}>   ·   </span>{paintLean('trace.ScalarTac')}</div>
        {['[Step] goal: let i ← x + y; …', '[Step]   trying U32.add_spec', '[Step]   applied; new goal: x.val + y.val ≤ U32.max'].map((t, i) => (
          <div key={i} style={{fontFamily: monoStack(MONO), fontSize: 22, color: C.dim, marginLeft: 30 + i * 0, opacity: S.lin('trace', 8, 14 + i * 8), whiteSpace: 'pre'}}>{t}</div>
        ))}
      </In>
      {S.on('trace') ? <Illus x={X + 1000} y={776} t="trace lines: for example" o={S.lin('trace', 10)} /> : null}
    </>
  );
};

// ================================================================ S0802 Pause: ninety seconds
export const S0802: React.FC = () => {
  const S = useS();
  const X = 200, Y = 520, SEC = 14;
  const split = S.ease('answer', 30);
  const parts = [18, 14, 16, 22]; // three helpers and a main proof (illustration)
  return (
    <>
      <H at={0} color={C.amber}>Ninety seconds</H>
      <In at="question" x={X} y={300}><T s={40} w={700} c={C.amber}>40 binds, 90 seconds to check.<br />Raise max heartbeats, or what?</T></In>
      <Ring x={1600} y={380} />
      {/* the axis and the 60 s line */}
      <div style={{position: 'absolute', left: X, top: Y + 260, width: 95 * SEC, height: 3, background: C.line}} />
      <div style={{position: 'absolute', left: X + 60 * SEC, top: Y - 20, width: 3, height: 300, background: C.red}} />
      <div style={{position: 'absolute', left: X + 60 * SEC - 20, top: Y + 270, fontFamily: MONO, fontSize: 22, color: C.red}}>60 s</div>
      {/* one 90 s bar, splitting into four short ones after the ring */}
      <div style={{position: 'absolute', left: X, top: Y, width: 90 * SEC * (1 - split) + 0.001, height: 50, borderRadius: 10, background: C.red, opacity: 1 - split}} />
      {S.on('answer') ? parts.map((p, i) => (
        <div key={i} style={{position: 'absolute', left: X, top: Y + i * 62, width: p * SEC * split, height: 46, borderRadius: 10, background: i === 3 ? C.teal : C.violet, opacity: split}}>
          <div style={{position: 'absolute', left: p * SEC * split + 12, top: 8, fontFamily: MONO, fontSize: 22, color: C.dim, whiteSpace: 'nowrap', opacity: split}}>{i === 3 ? 'main proof' : `helper ${i + 1}`}</div>
        </div>
      )) : null}
      {S.on('answer') ? <Illus x={X} y={Y + 300} t="times: illustration" o={split} /> : null}
      <In at="hatch" x={1080} y={Y + 20}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 26, whiteSpace: 'pre', opacity: 0.55}}>{paintLean('set_option maxHeartbeats … in')}</div>
        <div style={{fontFamily: monoStack(MONO), fontSize: 26, whiteSpace: 'pre', opacity: 0.55}}>{paintLean('set_option maxRecDepth … in')}</div>
        <Lab x={0} y={84} s={22}>escape hatches, for one theorem</Lab>
      </In>
      <In at="million" x={1080} y={Y + 160}>
        <div style={{position: 'relative', width: 640, height: 80}}>
          <div style={{position: 'absolute', left: 0, top: 30, width: 600, height: 3, background: C.line}} />
          <div style={{position: 'absolute', left: 420, top: 10, width: 4, height: 44, background: C.red}} />
          <div style={{position: 'absolute', left: 340, top: 56, fontFamily: MONO, fontSize: 24, color: C.red}}>1,000,000</div>
          <div style={{position: 'absolute', left: 0, top: 0, fontFamily: FONT, fontSize: 20, color: C.dim}}>heartbeats</div>
        </div>
      </In>
    </>
  );
};

// ================================================================ S0803 Then make it shorter
const LONG = ['unfold f', 'simp only [ha]', 'simp only [hb]', 'step', 'step', 'scalar_tac', 'step', 'simp_all', 'scalar_tac'];
export const S0803: React.FC = () => {
  const S = useS();
  const X = 300, Y = 300, lh = 56;
  // 9 lines: merge 2+3 → 1; drop line 7 (simp_all); step* absorbs 4,5,7 → 5 lines
  const merge = S.ease('merge', 18), go = S.ease('go', 18), more = S.ease('more', 20);
  const rows = [
    {t: 'unfold f', o: 1},
    {t: merge > 0.5 ? 'simp only [ha, hb]' : 'simp only [ha]', o: 1},
    {t: 'simp only [hb]', o: 1 - merge},
    {t: more > 0.5 ? 'step*' : 'step', o: 1},
    {t: 'step', o: 1 - more},
    {t: 'scalar_tac', o: 1 - more},
    {t: 'step', o: 1 - more},
    {t: 'simp_all', o: 1 - go},
    {t: 'scalar_tac', o: 1},
  ];
  let y = Y;
  const n = rows.filter(r => r.o > 0.5).length;
  const live = rows.reduce((a, r) => a + r.o, 0);
  return (
    <>
      <H at={0} color={C.green}>Then make it shorter</H>
      <In at="works" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: X - 30, top: Y - 24, width: 760, height: live * lh + 48, boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `2px solid ${rgba(C.slate, 0.4)}`}} />
        {rows.map((r, i) => {
          const top = y; y += lh * r.o;
          return r.o > 0.02 ? <div key={i} style={{position: 'absolute', left: X, top, height: lh * r.o, overflow: 'hidden', opacity: r.o, fontFamily: monoStack(MONO), fontSize: 32, whiteSpace: 'pre'}}>{paintLean(r.t)}</div> : null;
        })}
      </In>
      <In at="works" x={1160} y={Y}><Lab x={0} y={0} s={26} style={{position: 'relative'}}>lines</Lab><div style={{fontFamily: MONO, fontSize: 80, fontWeight: 800, color: C.gold}}>{n}</div></In>
      <In at="merge" x={1160} y={Y + 180}><Chip color={C.teal} size={24}>two simps merge</Chip></In>
      <In at="go" x={1160} y={Y + 240}><Chip color={C.teal} size={24}>a step goes</Chip></In>
      <In at="more" x={1160} y={Y + 300}><Chip color={C.teal} size={24}>step* absorbs more, with one lemma</Chip></In>
      {S.on('works') ? <Illus x={X - 30} y={Y + live * lh + 40} o={S.lin('works', 10)} /> : null}
    </>
  );
};

// ================================================================ S0901 Five things that bite
const DIFFS = [
  {m: 'unfold f; step', p: 'unfold f; split · step', k: 'd1'},
  {m: 'r = n - 1', p: 'r + 1 = n', k: 'd2'},
  {m: 'simp_all', p: 'simp [*]', k: 'd3'},
  {m: 'agrind', p: 'simp [*]; agrind', k: 'd4'},
  {m: 'omega', p: 'scalar_tac', k: 'd5'},
];
export const S0901: React.FC = () => {
  const S = useS();
  return (
    <>
      <H at={0} color={C.red}>Five things that bite</H>
      {DIFFS.map((d, i) => (
        <In key={i} at={d.k} x={300} y={280 + i * 132}>
          <div style={{width: 1320, boxSizing: 'border-box', borderRadius: 12, background: P.panel, border: `2px solid ${rgba(C.line, 0.9)}`, overflow: 'hidden'}}>
            <div style={{fontFamily: monoStack(MONO), fontSize: 28, whiteSpace: 'pre', padding: '6px 18px', background: rgba(C.red, 0.12)}}><span style={{color: C.red, fontWeight: 800}}>- </span>{paintLean(d.m)}</div>
            <div style={{fontFamily: monoStack(MONO), fontSize: 28, whiteSpace: 'pre', padding: '6px 18px', background: rgba(C.green, 0.12)}}><span style={{color: C.green, fontWeight: 800}}>+ </span>{paintLean(d.p)}</div>
          </div>
        </In>
      ))}
    </>
  );
};

// ================================================================ S0902 Close
export const S0902: React.FC = () => {
  const S = useS();
  const shut = 1 - S.ease('close', 26);           // the leaflet folds shut
  const leak = S.lin('clock', 40, 6);
  const PW = 420, PH = 560;
  const backPanel = (
    <div style={{position: 'absolute', inset: 0, padding: '60px 34px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18}}>
      {["Don't unfold:", 'find the lemma,', 'name the step,', 'shape the spec,', 'watch the clock.'].map((t, i) => (
        <div key={i} style={{fontFamily: FONT, fontSize: i === 0 ? 44 : 38, fontWeight: 800, color: i === 0 ? '#2f8f86' : '#1a2140'}}>{t}</div>
      ))}
    </div>
  );
  return (
    <>
      <div style={{position: 'absolute', left: 960 - 1.5 * PW, top: 250}}>
        {shut > 0.02 ? <Leaflet x={0} y={0} w={PW} h={PH} open={shut} cover={backPanel} back={backPanel} panels={[<PanelBody key="b" t="before" glyph={<PencilGlyph />} lit={1} />, <PanelBody key="d" t="during" glyph={<SearchGlyph />} lit={1} />, <PanelBody key="a" t="after" glyph={<ClockGlyph />} lit={1} />]} /> : (
          <div style={{position: 'absolute', left: PW, top: 0, width: PW, height: PH}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#e9edf6', boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}} />
            {leak > 0 && leak < 1 ? <Fx w={PW} h={PH} style={{opacity: 0.6 * Math.sin(Math.PI * leak)}} effects={[lightLeak({seed: 7, hueShift: 30, progress: leak})]}>
              <div style={{position: 'absolute', inset: 0, background: '#ffffff'}} />
            </Fx> : null}
            <div style={{position: 'absolute', inset: 0}}>{backPanel}</div>
          </div>
        )}
      </div>
    </>
  );
};
