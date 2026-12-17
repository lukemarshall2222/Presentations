// Chapters 7 and 8: The map of a project; Close (S0701, S0801).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS} from '../kit';
import {P, monoStack} from '../palette';
import {GoalView} from '../GoalView';
import {paintLean} from '../lean';
import {Rail, Tabs, TABS, lerp} from '../motifs';

// ================================================================ S0701 Where things live
export const S0701: React.FC = () => {
  const S = useS();
  const files = [
    {t: 'Types.lean', k: 'gen', d: 0, g: true},
    {t: 'Funs.lean', k: 'gen', d: 14, g: true},
    {t: 'FunsExternal.lean', k: 'ext', d: 0, g: false},
    {t: 'Properties/', k: 'props', d: 0, g: false},
    {t: 'Spec.lean', k: 'spec', d: 0, g: false},
  ];
  const TX = 100, TY = 262;
  // sorry, then the tactics push it out
  const push = S.ease('replace', 22, 8);
  const tactics = ['unfold doubled', 'step*'];
  return (
    <>
      <H at={0}>Where things live</H>
      <In at="shape" x={TX} y={TY}><div style={{fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 800, color: C.text}}>my_project/</div></In>
      {files.map((f, i) => (
        <In key={f.t} at={f.k} d={f.d} x={TX + 30} y={TY + 60 + i * 66} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={{fontFamily: monoStack(MONO), fontSize: 26, color: C.dim}}>├─</span>
            <span style={{fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 700, color: f.g ? C.dim : C.text, padding: '2px 12px', borderRadius: 8,
              background: f.g ? `repeating-linear-gradient(135deg, ${rgba(C.dim, 0.14)} 0 8px, transparent 8px 16px)` : rgba(C.teal, 0.08), border: `2px solid ${f.g ? rgba(C.dim, 0.4) : rgba(C.teal, 0.5)}`}}>{f.t}</span>
            <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: f.g ? C.dim : C.teal}}>{f.g ? 'generated' : 'hand-written'}</span>
          </div>
        </In>
      ))}
      {/* one theorem in Properties/: a sorry, the goal it leaves, then tactics push it out */}
      {S.on('sorry') ? (
        <In at="sorry" x={TX} y={650}>
          <div style={{width: 760, borderRadius: 14, background: P.panel, border: `2px solid ${rgba(C.slate, 0.45)}`, padding: '14px 20px', fontFamily: monoStack(MONO), fontSize: 22, lineHeight: '32px', whiteSpace: 'pre'}}>
            <div>{paintLean('theorem doubled_err :')}</div>
            <div>{paintLean('    doubled (.Err ()) ⦃ o => o = none ⦄ := by')}</div>
            <div style={{position: 'relative', height: 32 * (1 + push), marginLeft: 22}}>
              {push < 0.98 ? <span style={{position: 'absolute', left: 0, top: 0, padding: '0 10px', borderRadius: 6, background: rgba(C.gold, 0.35 * (1 - push)), color: C.gold, fontWeight: 800, transform: `translateX(${push * 300}px)`, opacity: 1 - push}}>sorry</span> : null}
              {S.on('replace') ? tactics.map((t, k) => <div key={t} style={{position: 'absolute', left: 0, top: k * 32, opacity: S.lin('replace', 10, 8 + k * 6), transform: `translateX(${(1 - S.ease('replace', 16, 8 + k * 6)) * -40}px)`}}>{paintLean(t)}</div>) : null}
            </div>
          </div>
        </In>
      ) : null}
      {S.on('goal') ? (
        <In at="goal" x={0} y={0} from="fade">
          <GoalView x={900} y={650} w={620} s={24} goals={[{t: 'doubled (.Err ()) ⦃ o => o = none ⦄', at: 'goal', closeAt: S.at('replace', 34)}]} />
        </In>
      ) : null}
      <Rail before={10} add={[
        {k: 'types', at: 'gen', d: 4, py: 300, px: 1060, hold: 26},
        {k: 'funs', at: 'gen', d: 18, py: 400, px: 1060, hold: 26},
        {k: 'ext', at: 'ext', d: 6, py: 300, px: 1060},
        {k: 'props', at: 'props', d: 6, py: 400, px: 1060},
        {k: 'specf', at: 'spec', d: 6, py: 500, px: 1060},
      ]} />
    </>
  );
};

// ================================================================ S0801 Model, test, prove
export const S0801: React.FC = () => {
  const S = useS();
  const fan = S.ease('rail', 22) * (1 - S.ease('three', 18, -8));
  const order = ['m', 't', 'p', 'follows'];
  const thumbs = [
    'def core.result.Result.map …',
    'pub fn test_scale() { … }',
    'theorem doubled_ok … := by\n  unfold doubled\n  step* +inferPost',
    '"lean_name": "tutorial.zero"',
  ];
  const W = 330, G = 26, X0 = 960 - (W * 4 + G * 3) / 2 - 80;
  return (
    <>
      {S.on('three', -8) ? TABS.map((t, i) => {
        const on = S.on(order[i], i === 3 ? 10 : 0);
        const lit = on ? S.lin(order[i], 8, i === 3 ? 10 : 0) : 0;
        const bright = i === 2 && S.on('fix') ? S.lin('fix', 10) : 0;
        return (
          <In key={t} at="three" d={-8 + i * 4} x={X0 + i * (W + G)} y={300}>
            <div style={{width: W, height: 62, boxSizing: 'border-box', borderRadius: '16px 16px 0 0', border: `3px solid ${lit > 0 ? C.gold : rgba(C.line, 1)}`, borderBottom: 'none', background: lit > 0 ? rgba(C.gold, 0.16) : C.panel2,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: lit > 0 ? C.gold : C.dim}}>{t}</div>
            <div style={{width: W, height: 170, boxSizing: 'border-box', borderRadius: '0 0 16px 16px', border: `3px solid ${lit > 0 ? rgba(C.gold, 0.6) : rgba(C.line, 1)}`, background: P.panel, padding: '14px 16px',
              boxShadow: bright > 0 ? `0 0 ${36 * bright}px ${rgba(C.gold, 0.6)}` : undefined}}>
              {thumbs[i].split('\n').map((l, k) => <div key={k} style={{fontFamily: monoStack(MONO), fontSize: 18, lineHeight: '28px', whiteSpace: 'pre', opacity: 0.4 + 0.6 * lit}}>{paintLean(l)}</div>)}
            </div>
          </In>
        );
      }) : null}
      <In at="follows" x={0} y={590} w={1560}><T s={32} w={600} center c={C.dim}>follows Rust · <span style={{color: S.on('tested') ? C.text : C.dim}}>tested twice</span> · <span style={{color: S.on('spec') ? C.text : C.dim}}>every caller's proof two lines</span> · <span style={{color: S.on('fix') ? C.gold : C.dim}}>fix the spec</span></T></In>
      <In at="end" x={0} y={720} w={1560}>
        <T s={44} w={800} center lh={1.25}>Model it like Rust, test it with Rust's own examples,<br />and spec it so every proof is <span style={{fontFamily: monoStack(MONO), color: C.teal}}>unfold</span>, <span style={{fontFamily: monoStack(MONO), color: C.teal}}>step*</span>.</T>
      </In>
      <Rail before={15} fan={fan} />
    </>
  );
};
