// Part 1 scenes, chapters 3 (second half) and 4: S0303, S0304, S0401.
import React from 'react';
import {pageTurn} from '@remotion/effects/page-turn';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Chip, Ring} from '../kit';
import {GoalView} from '../GoalView';
import {CodePanel, CodeLine, paintLean} from '../lean';
import {P, monoStack} from '../palette';
import {Fx, Illus, Lab, L, lerp, clamp01, charW} from '../motifs';
import {SHIFT_X, SHIFT_N, SHIFT_R, bits16} from '../values';

// ================================================================ S0303 Pause: shift first
export const S0303: React.FC = () => {
  const S = useS();
  const ans = S.on('answer');
  const slide = S.ease('answer', 34);              // the bit row moves right four places
  const B0 = bits16(SHIFT_X), B1 = bits16(SHIFT_R);
  const CW = 70, X0 = 320, Y0 = 560;
  return (
    <>
      <H at={0} color={C.amber}>Shift first</H>
      <GoalView x={100} y={290} w={900} s={30} count={false} noGoals={false}
        hyps={[{t: 'h : x < 2 ^ 32', at: 'goal'}]} goals={[{t: '(x >>> 4) * 16 ≤ x', at: 'goal'}]} />
      {S.on('goal') ? <Illus x={100} y={480} o={S.lin('goal', 10)} /> : null}
      <In at="question" x={1060} y={300}><T s={40} w={700} c={C.amber}>Rewrite x &gt;&gt;&gt; 4 to what,<br />before simp_scalar?</T></In>
      <Ring x={1640} y={560} />
      {ans ? <>
        <Lab x={X0 - 200} y={Y0 + 18} s={28} mono c={C.text}>{slide > 0.98 ? `${SHIFT_R} =` : `${SHIFT_X} =`}</Lab>
        {/* the original row, sliding right; the low four bits fall off the edge */}
        {B0.split('').map((b, i) => {
          const pos = i + SHIFT_N * slide;
          const off = pos > 15.5;
          const fall = off ? clamp01((pos - 15.5) / 0.5) : 0;
          const drop = i >= 16 - SHIFT_N ? S.ease('answer', 14, 30 + (i - 12) * 4) : 0;
          return (
            <div key={i} style={{position: 'absolute', left: X0 + pos * CW, top: Y0 + drop * 140, width: CW - 8, height: 70, boxSizing: 'border-box', borderRadius: 10,
              border: `2px solid ${rgba(b === '1' ? C.teal : C.line, 0.9)}`, background: rgba(b === '1' ? C.teal : C.line, 0.15), opacity: 1 - drop * 0.9,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: b === '1' ? C.teal : C.dim}}>{b}</div>
          );
        })}
        {/* the four new zeros shifted in at the left */}
        {[0, 1, 2, 3].map(i => <div key={'z' + i} style={{position: 'absolute', left: X0 + i * CW, top: Y0, width: CW - 8, height: 70, boxSizing: 'border-box', borderRadius: 10, border: `2px dashed ${rgba(C.line, 0.9)}`, opacity: slide,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, color: C.dim}}>0</div>)}
        <div style={{position: 'absolute', left: X0 + 16 * CW + 20, top: Y0 + 18, fontFamily: MONO, fontSize: 30, color: C.dim, opacity: 1 - slide}}>16 bits</div>
      </> : null}
      <In at="answer" d={40} x={X0} y={Y0 + 110}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 40, whiteSpace: 'pre', color: C.text}}>{paintLean(`x >>> 4  =  x / 2 ^ 4  =  x / 16`)}</div>
      </In>
      <In at="lemma" x={X0} y={Y0 + 190}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre'}}>{paintLean('Nat.shiftRight_eq_div_pow')}</div>
      </In>
      <In at="left" x={X0} y={Y0 + 240}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre', opacity: 0.55}}>{paintLean('Nat.shiftLeft_eq_mul_pow')}</div>
      </In>
      <In at="early" x={X0 + 820} y={Y0 + 200}><Chip color={C.gold} size={28}>do it early</Chip></In>
      <In at="example" x={X0} y={Y0 + 310}>
        <div style={{display: 'flex', gap: 30, alignItems: 'center'}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 38, whiteSpace: 'pre'}}>{paintLean(`${SHIFT_X} >>> 4 = ${SHIFT_R} = ${SHIFT_X} / 16`)}</div>
          <Lab x={0} y={0} s={26} c={C.dim} style={{position: 'relative'}}>{`0b${B1.replace(/^0+/, '')} = ${SHIFT_R}`}</Lab>
        </div>
      </In>
    </>
  );
};

// ================================================================ S0304 Arithmetic in named steps
const LOG = [
  {t: 'have h1 : a * b < 2^32 := by simp_scalar', k: 'h1'},
  {t: 'have h2 : (a * b) / q < q := by simp_scalar', k: 'h2'},
  {t: 'have h3 : (a * b) % q = a * b - q * ((a * b) / q) := by simp_scalar', k: 'h3'},
  {t: 'simp only [h3]; simp_scalar', k: 'last'},
];
const CALC = 'calc a * b % (2^16)\n    _ = (a * b) - (2^16) * ((a * b) / 2^16) := by simp_scalar\n    _ = … := by simp_scalar';
export const S0304: React.FC = () => {
  const S = useS();
  const s = 26, lh = 50;
  const X = 100, Y = 270, W = 1720;
  const sign = (k: string) => (k === 'last' ? S.on('last', 10) : S.on('close', LOG.findIndex(l => l.k === k) * 8));
  const play = S.ease('n', 40);
  const markers = 7, stopAt = 3;
  const head = Math.min(stopAt, play * markers);
  return (
    <>
      <H at={0} color={C.teal}>Arithmetic in named steps</H>
      {/* the logbook page */}
      <In at="chain" x={X} y={Y} from="fade">
        <div style={{position: 'relative', width: W, height: 5 * lh + 30, boxSizing: 'border-box', borderRadius: 12, background: '#f2efe4', boxShadow: '0 14px 34px rgba(0,0,0,0.45)'}}>
          {Array.from({length: 5}, (_, i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 22 + (i + 1) * lh, height: 2, background: '#c9d3e8'}} />)}
          <div style={{position: 'absolute', left: 110, top: 0, bottom: 0, width: 2, background: '#e3a0a0'}} />
          <div style={{position: 'absolute', left: 16, top: 10, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: '#8a8270', letterSpacing: 1.5}}>LOG</div>
          {LOG.map((l, i) => S.on(l.k) ? (
            <div key={i} style={{position: 'absolute', left: 130, top: 22 + i * lh + 14, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: '#1a2140', opacity: S.lin(l.k, 10)}}>
              {l.t.slice(0, Math.round(l.t.length * S.lin(l.k, 24)))}
            </div>
          ) : null)}
          {LOG.map((l, i) => sign(l.k) ? (
            <div key={'s' + i} style={{position: 'absolute', left: 64, top: 22 + i * lh + 8, fontFamily: FONT, fontSize: 30, fontWeight: 900, color: '#2f8f5a', transform: `rotate(-8deg) scale(${S.sp(l.k === 'last' ? 'last' : 'close', l.k === 'last' ? 10 : i * 8)})`}}>✓</div>
          ) : null)}
        </div>
      </In>
      {/* calc on the right half */}
      <In at="calc" x={X} y={Y + 300}>
        <CodePanel x={0} y={0} w={1060} s={24} title="the same idea as a calc block" code={CALC} />
      </In>
      {/* lemma / extract notes */}
      <In at="lemma" x={X + 1110} y={Y + 300}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 26, whiteSpace: 'pre'}}>{paintLean('simp_scalar [my_lemma]')}</div>
        <Lab x={0} y={40} s={22}>a step that won't close: give it the lemma</Lab>
      </In>
      <In at="extract" x={X + 1110} y={Y + 400}>
        <div style={{width: 600, boxSizing: 'border-box', borderRadius: 12, background: P.panel, border: `2px solid ${rgba(C.violet, 0.6)}`, padding: '10px 16px'}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 24, whiteSpace: 'pre'}}>{paintLean('private theorem mod_step … := …')}</div>
          <Lab x={0} y={0} s={20} style={{position: 'relative', marginTop: 6}}>hard arithmetic, in its own small context</Lab>
        </div>
      </In>
      {/* the scrubber for step* n */}
      <In at="n" x={X} y={Y + 520}>
        <div style={{position: 'relative', width: 1060, height: 140}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre'}}>{paintLean('step* 3')}</div>
          <div style={{position: 'absolute', left: 0, top: 70, width: 980, height: 10, borderRadius: 5, background: rgba(C.line, 0.9)}} />
          <div style={{position: 'absolute', left: 0, top: 70, width: 980 * head / markers, height: 10, borderRadius: 5, background: C.teal}} />
          {Array.from({length: markers}, (_, i) => (
            <div key={i} style={{position: 'absolute', left: (i + 0.5) * 980 / markers - 22, top: 92, width: 44, height: 34, borderRadius: 8, fontFamily: MONO, fontSize: 20, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: i < head ? C.bg : C.dim, background: i < head ? C.teal : rgba(C.line, 0.6)}}>{i + 1}</div>
          ))}
          <div style={{position: 'absolute', left: 980 * head / markers - 10, top: 56, width: 20, height: 38, borderRadius: 6, background: C.gold}} />
        </div>
      </In>
      <In at="there" x={X + 1110} y={Y + 520}>
        <GoalView x={0} y={0} w={600} s={22} count={false} noGoals={false} title="stopped after step 3" goals={[{t: 'let d ← k c; ok (a, d) ⦃ … ⦄'}]} hyps={[{t: 'hc : c.val < 4'}]} />
      </In>
      {S.on('there') ? <Illus x={X + 1110} y={Y + 690} o={S.lin('there', 10)} /> : null}
    </>
  );
};

// ================================================================ S0401 Don't hard-code the generated names
const GEN1 = ['let i2 ← x + y', 'let i3 ← i2 * 2#u32', 'let (_, index_mut_back) ← …', 'foo_loop i3'];
const GEN2 = ['let i4 ← x + y', 'let i5 ← i4 * 2#u32', 'let (_, index_mut_back) ← …', 'foo_loop i5'];
const NAMES = ['i2_eq', 'i3_eq', 'foo_loop_eq'];
export const S0401: React.FC = () => {
  const S = useS();
  const turn = S.lin('regen', 45);
  const dead = S.on('dead');
  const collapse = S.ease('prefer', 20);
  const PX = 100, PY = 290, PW = 760, PH = 420;
  const fold = (t: number): [number, number] => [lerp(1.25, -0.45, t), lerp(1.25, -0.45, t)];
  const page = (lines: string[], ver: string) => (
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#e6eaf4', padding: '24px 30px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#4a5378', letterSpacing: 1.5}}>GENERATED LEAN · {ver}</div>
      {lines.map((l, i) => <div key={i} style={{fontFamily: monoStack(MONO), fontSize: 30, color: '#1a2140', lineHeight: 1.7, marginTop: i === 0 ? 18 : 0, whiteSpace: 'pre'}}>{l}</div>)}
    </div>
  );
  const CX = 1000, CY = 330;
  return (
    <>
      <H at={0} color={C.amber}>Don't hard-code the generated names</H>
      <In at="page" x={PX} y={PY} from="fade">
        <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH}}>{page(GEN2, 'v2')}</div>
        {turn < 1 ? (
          <Fx w={PW} h={PH} effects={turn > 0 ? [pageTurn({foldPosition: fold(turn), foldRadius: 80, backPageOpacity: 0.2, paperColor: '#dde2ee'})] : []}>
            {page(GEN1, 'v1')}
          </Fx>
        ) : null}
      </In>
      {/* the proof card with its link list */}
      <In at="links" x={CX} y={CY}>
        <div style={{width: 820, boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `2px solid ${rgba(C.slate, 0.45)}`, padding: '18px 24px'}}>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, marginBottom: 8}}>an implementation proof</div>
          <div style={{fontFamily: monoStack(MONO), fontSize: 28, whiteSpace: 'pre', height: 46, overflow: 'hidden'}}>
            {collapse < 0.5 ? (
              <span style={{opacity: 1 - 2 * collapse}}>{paintLean('simp only [')}{NAMES.map((n, i) => (
                <span key={n} style={{color: dead ? C.dim : C.blue, textDecoration: dead ? 'line-through' : 'underline', textDecorationColor: dead ? C.red : rgba(C.blue, 0.8)}}>{n}{i < NAMES.length - 1 ? ', ' : ''}</span>
              ))}{paintLean(', …]')}</span>
            ) : <span style={{opacity: 2 * collapse - 1}}>{paintLean('simp [*]')}</span>}
          </div>
        </div>
      </In>
      {/* live links from names to the page */}
      {S.on('links') && collapse < 0.5 ? <Svg>
        {[0, 1].map(i => {
          const x1 = CX + 24 + charW(28) * (12 + i * 7) + 30, y1 = CY + 104;
          const x2 = PX + 30 + charW(30) * 5, y2 = PY + 70 + 18 + i * 51 + 24;
          return <path key={i} d={`M${x1},${y1} C ${x1 - 60},${y1 + 120} ${x2 + 300},${y2} ${x2 + 60},${y2}`} fill="none" stroke={dead ? C.red : C.blue} strokeWidth={3} strokeDasharray={dead ? '6 10' : undefined} opacity={(dead ? 0.6 : 0.85) * S.lin('links', 12) * (1 - 2 * collapse)} />;
        })}
      </Svg> : null}
      {dead && collapse < 0.5 ? <In at="dead" x={CX + 620} y={CY + 130} from="pop"><Chip color={C.red} size={24}>broken links</Chip></In> : null}
      <In at="pure" x={CX} y={CY + 260}>
        <div style={{width: 820, boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `2px solid ${rgba(C.green, 0.45)}`, padding: '14px 24px'}}>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.green, marginBottom: 6}}>a proof about a pure spec: names don't move</div>
          <div style={{fontFamily: monoStack(MONO), fontSize: 26, whiteSpace: 'pre'}}>{paintLean('simp only [Spec.encode, List.length_append]')}</div>
        </div>
      </In>
      <In at="unused" x={CX} y={CY + 430}>
        <div style={{width: 820, boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `2px solid ${rgba(C.amber, 0.45)}`, padding: '14px 24px'}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 26, whiteSpace: 'pre'}}>
            {paintLean('simp only [h1, h2')}{S.ease('unused', 16, 30) < 1 ? <span style={{opacity: 1 - S.ease('unused', 16, 30)}}>{paintLean(', h3')}</span> : null}{paintLean(']')}
          </div>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.amber, marginTop: 6}}>This simp argument is unused: h3</div>
        </div>
      </In>
      {S.on('links') ? <Illus x={CX} y={CY + 590} o={S.lin('links', 10)} t="names: for example" /> : null}
    </>
  );
};
