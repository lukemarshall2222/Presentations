// Scenes for section 1: What Verus is
import React from 'react';
import {C, M, FONT, MONO, In, H, Svg, rgba, useS, rnd} from '../kit';
import {CodeCard, Term, ErrBlock, Results, Mark, Z3, Padlock} from '../verus';
import {Hd, Ill, Lbl, lerp, clamp01, op, LineGlow, ColBox, lineTop} from '../motifs';

// ---------------------------------------------------------------- F03 The pipeline
/** The WANTED poster (illustration): a question of one shape. */
const Poster: React.FC<{w: number; h: number; culprit?: React.ReactNode; pulse?: number; small?: boolean; verdict?: React.ReactNode}> = ({w, h, culprit, pulse = 0, small, verdict}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', borderRadius: 10, background: '#efe6cf', border: '3px solid #b9a77c', padding: small ? 12 : 18, boxShadow: '0 14px 30px rgba(0,0,0,0.45)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: small ? 6 : 12}}>
    <div style={{fontFamily: FONT, fontWeight: 800, fontSize: small ? 30 : 46, letterSpacing: 4, color: '#3a2f1c'}}>WANTED</div>
    <div style={{fontFamily: FONT, fontWeight: 600, fontSize: small ? 24 : 28, color: '#3a2f1c', textAlign: 'center', lineHeight: 1.2}}>{verdict ?? 'an input that breaks this'}</div>
    <div style={{flex: 1, width: '80%', borderRadius: 8, border: `3px dashed ${rgba('#3a2f1c', 0.6)}`, background: rgba(C.amber, 0.25 * pulse), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: small ? 28 : 32, fontWeight: 700, color: '#8b2d2d'}}>{culprit}</div>
  </div>
);

export const F03: React.FC = () => {
  const S = useS();
  const into = S.ease('4.0s', 30, 34);
  const feed = S.ease('16.8s', 22);
  const cap = 'a program that decides whether a logical formula can be made true';
  const typed = Math.round(cap.length * S.lin('20.4s', 48));
  const pulse = S.on('13.8s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('13.8s')) / 3) : 0;
  const ZX = 1480, ZY = 300, slotX = ZX + 130, slotY = ZY + 10;
  // s5: the small poster goes in and straight back; the large one stalls until a hint clips on
  const sm = S.lin('36.1s', 26);
  const smX = lerp(1080, slotX - 60, Math.sin(Math.PI * sm)), smY = lerp(720, slotY - 60, Math.sin(Math.PI * sm));
  const lg = S.ease('37.8s', 16), lgIn = S.ease('38.9s', 18, 10);
  const jit = S.on('37.8s', 16) && !S.on('38.9s') ? 3 * Math.sin(S.f * 1.7) : 0;
  return (
    <>
      <H color={C.teal}>What Verus is</H>
      {/* phase A: code and specification go into Verus, which asks the question */}
      <In at="4.0s" out="s4" x={lerp(120, 560, into)} y={lerp(300, 350, into)} w={300} from="left">
        <div style={{transform: `scale(${lerp(1, 0.55, into)})`, transformOrigin: '0 0', opacity: 1 - 0.85 * S.lin('4.0s', 10, 54)}}>
          <div style={{borderRadius: 12, background: '#111318', border: `3px solid ${M.ex}`, padding: 16, height: 150}}>
            <div style={{fontFamily: MONO, fontSize: 26, color: M.ex, fontWeight: 700}}>octuple.rs</div>
            {[0, 1, 2, 3].map(i => <div key={i} style={{height: 10, width: 180 - i * 25, borderRadius: 5, background: rgba(M.ex, 0.4), marginTop: 14}} />)}
          </div>
          <div style={{marginTop: 8, borderRadius: 8, background: rgba(M.sp, 0.2), border: `3px solid ${M.sp}`, padding: '8px 16px', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: M.sp}}>specification</div>
        </div>
      </In>
      <In at="4.0s" d={8} out="s4" x={540} y={330} w={340} h={220} from="pop">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 22, border: `4px solid ${M.pf}`, background: rgba(M.pf, 0.12), display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: 16}}>
          <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: M.pf}}>Verus</div>
        </div>
      </In>
      {S.on('11.0s') && !S.on('16.8s', 22) ? (
        <div style={{position: 'absolute', left: lerp(lerp(860, 940, S.ease('11.0s', 14)), slotX - 50, feed), top: lerp(260, slotY - 120, feed), transform: `scale(${lerp(1, 0.3, feed)})`, transformOrigin: '50% 100%', opacity: S.lin('11.0s', 10)}}>
          <Poster w={330} h={400} pulse={pulse} />
        </div>
      ) : null}
      <Ill x={940} y={680} at="11.0s" out="16.8s" />
      <Z3 at="15.8s" x={ZX} y={ZY} busy={['17.6s', '23.6s']} />
      <Lbl x={ZX - 40} y={ZY + 300} s={30} c={C.slate} w={700} at="16.8s" out="s4">Z3, an SMT solver:</Lbl>
      <Lbl x={ZX - 40} y={ZY + 342} s={26} c={C.text} width={400} at="20.4s" out="s4">{cap.slice(0, typed)}</Lbl>
      {/* two answers come back */}
      <In at="s3" out="s4" x={900} y={640} w={250} from="right">
        <Poster small w={250} h={230} verdict="no such input" />
      </In>
      <Mark at="26.2s" out="s4" x={1090} y={620} kind="ok" s={50} />
      <In at="s3" d={8} out="s4" x={1180} y={640} w={250} from="right">
        <Poster small w={250} h={230} culprit={S.on('28.7s') ? 'x1 = 20' : ''} verdict="found one" />
      </In>
      <Mark at="28.7s" out="s4" x={1370} y={620} kind="bad" s={50} />
      <Lbl x={1190} y={880} s={24} c={C.dim} at="28.7s" out="s4">for example</Lbl>
      <Ill x={900} y={884} at="s3" out="s4" />
      {/* phase B: before the program runs; nothing added */}
      {[0, 1].map(i => (
        <In key={i} at="30.5s" d={i * 6} out="s5" x={120 + i * 460} y={300} w={400}>
          <div style={{borderRadius: 14, border: `2px solid ${C.line}`, background: '#111318', padding: 18}}>
            <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, marginBottom: 10}}>{i ? 'built after Verus' : 'built without Verus'}</div>
            {Array.from({length: 4}, (_, r) => <div key={r} style={{fontFamily: MONO, fontSize: 22, color: C.blue}}>{['7f 45 4c 46 02 01', '48 89 e5 40 88 7d', '0f b6 45 fc 01 c0', 'c3 0f 1f 44 00 00'][r]}</div>)}
          </div>
        </In>
      ))}
      <In at="32.4s" out="s5" x={120} y={560} w={860}>
        <div style={{borderRadius: 12, border: `2px solid ${M.ok}`, background: rgba(M.ok, 0.1), padding: '12px 20px', fontFamily: MONO, fontSize: 28, color: M.ok, fontWeight: 700}}>diff: 0 lines changed</div>
      </In>
      <Ill x={120} y={640} at="30.5s" out="s5" />
      {/* phase C: simple facts alone; harder ones with help; what Verus trusts */}
      {S.on('36.1s') && sm < 1 ? <div style={{position: 'absolute', left: smX, top: smY}}><Poster small w={130} h={130} verdict="" /></div> : null}
      {S.on('37.8s') && lgIn < 1 ? (
        <div style={{position: 'absolute', left: lerp(1060, slotX - 110 + jit, lg), top: lerp(700, slotY - 230, lg) + lerp(0, 220, lgIn), transform: `scale(${lerp(1, 0.2, lgIn)})`, transformOrigin: '50% 100%', opacity: 1 - 0.7 * lgIn}}>
          <Poster small w={220} h={230} verdict="harder" />
          {S.on('38.9s') ? <div style={{position: 'absolute', left: 130, top: 150, padding: '6px 12px', borderRadius: 8, background: rgba(M.pf, 0.9), fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.bg, opacity: S.lin('38.9s', 6)}}>hint</div> : null}
        </div>
      ) : null}
      <Lbl x={660} y={720} s={28} c={C.dim} at="36.1s" out={S.at('37.8s')}>simple: proved alone</Lbl>
      <Lbl x={660} y={720} s={28} c={M.pf} w={700} at="38.9s">harder: needs your help</Lbl>
      <Ill x={660} y={770} at="36.1s" />
      <In at="45.4s" x={300} y={600} w={260} from="pop">
        <div style={{borderRadius: 14, border: `3px solid ${C.slate}`, background: '#2b303b', padding: '16px 0', textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>compiler</div>
      </In>
      {S.on('45.4s') ? <><Padlock x={530} y={560} s={50} /><Padlock x={ZX + 236} y={ZY - 30} s={50} /></> : null}
      <Lbl x={100} y={900} s={34} c={C.text} w={600} at="42.8s">Verus covers much of Rust, not all of it, and <span style={{color: M.tr, fontWeight: 700}}>trusts the solver and the compiler</span>.</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F04 One file, one language
const FILE = [
  'use vstd::prelude::*;', 'verus! {', '',
  'spec fn min(x: int, y: int) -> int {', '    if x <= y { x } else { y }', '}', '',
  'fn main() {',
  '    assert(min(10, 20) == 10);',
  '    assert(min(-10, -20) == -20);',
  '    assert(forall|i: int, j: int| min(i, j) <= i && min(i, j) <= j);',
  '    assert(forall|i: int, j: int| min(i, j) == i || min(i, j) == j);',
  '    assert(forall|i: int, j: int| min(i, j) == min(j, i));',
  '}', '', '} // verus!',
];
const PAIRS = Array.from({length: 60}, (_, i) => i === 0 ? '(0, 0)' : i === 1 ? '(5, −3)' : i === 2 ? '(−12, 7)' : `(${Math.round((rnd('a' + i) - 0.5) * 200)}, ${Math.round((rnd('b' + i) - 0.5) * 200)})`.replace(/-/g, '−'));

export const F04: React.FC = () => {
  const S = useS();
  const X = 100, Y = 240, W = 1080, s = 24;
  const mode = (i: number) => i >= 4 && i <= 6 ? (S.on('17.3s') ? 's' : '') : i === 8 || i === 14 ? (S.on('21.6s') ? 'e' : '') : i >= 9 && i <= 13 ? (S.on('23.9s') ? 'p' : '') : '';
  const lines = FILE.map((t, k) => ({t, m: mode(k + 1) as any}));
  const scan = S.lin('30.7s', 26);
  const cardH = 2 + s * 0.5 * 2 + FILE.length * s * 1.45;
  const tick = S.on('39.4s') ? (S.f - S.at('39.4s')) * 9 : 0;
  const band = S.ease('43.6s', 14);
  const stray = S.ease('13.5s', 18);
  return (
    <>
      <H color={C.teal}>One file, one language</H>
      <CodeCard x={X} y={Y} w={W} s={s} gut plain={!S.on('5.9s')} lines={lines} />
      <LineGlow x={X} y={Y} w={W} s={s} line={1} at="5.9s" until="9.5s" c={C.teal} />
      <LineGlow x={X} y={Y} w={W} s={s} line={2} at="9.5s" until="s2" c={C.teal} />
      <LineGlow x={X} y={Y} w={W} s={s} line={16} at="9.5s" until="s2" c={C.teal} />
      <Lbl x={X + 640} y={lineTop(Y, s, 1) + 2} s={24} c={C.teal} at="5.9s" out="s2">Verus's library</Lbl>
      <Lbl x={X + 640} y={lineTop(Y, s, 2) + 2} s={24} c={C.teal} at="10.4s" out="s2">everything inside is checked</Lbl>
      {S.on('12.6s') ? (
        <div style={{position: 'absolute', left: X + 30, top: Y + cardH + 14, opacity: S.lin('12.6s', 8) * (1 - 0.75 * stray), transform: `scale(${1 - 0.15 * stray}) translateY(${stray * 10}px)`, transformOrigin: '0 50%', fontFamily: MONO, fontSize: 24, color: C.dim}}>
          fn helper() {'{ … }'} <span style={{fontFamily: FONT, color: C.dim, marginLeft: 20}}>outside: ignored (for example)</span>
        </div>
      ) : null}
      <Lbl x={X + 680} y={lineTop(Y, s, 4) + 2} s={24} c={M.sp} w={700} at="17.3s">spec function</Lbl>
      <Lbl x={X + 680} y={lineTop(Y, s, 8) + 2} s={24} c={M.ex} w={700} at="21.6s">ordinary code</Lbl>
      <Lbl x={X + 680} y={lineTop(Y, s, 9) + 2} s={24} c={M.pf} w={700} at="23.9s" out="41.7s">claims to prove</Lbl>
      {scan > 0 && scan < 1 ? <div style={{position: 'absolute', left: X, top: Y + scan * cardH, width: W, height: 3, background: C.text, boxShadow: `0 0 14px ${C.text}`}} /> : null}
      <Lbl x={1220} y={250} s={26} c={C.dim} width={600} at="30.7s" out="s3">one type checker for all three kinds</Lbl>
      <Term at="s3" x={1220} y={250} w={640} s={22} rows={[{t: 'verus getting_started.rs', cmd: true, at: 's3'}, {t: '', at: '34.4s'}]} />
      <In at="34.4s" x={1236} y={346} w={620}><Results v={1} e={0} s={22} /></In>
      {/* forall: for every pair */}
      {[11, 12, 13].map(l => <ColBox key={l} x={X} y={Y} s={s} line={l} a={18} b={32} at="38.2s" gut c={C.amber} fill={rgba(C.amber, 0.08)} />)}
      <LineGlow x={X} y={Y} w={W} s={s} line={9} at="41.7s" c={C.slate} />
      <LineGlow x={X} y={Y} w={W} s={s} line={10} at="41.7s" c={C.slate} />
      <Lbl x={X + 640} y={lineTop(Y, s, 9) + 6} s={24} c={C.slate} w={700} at="41.7s">fixed values, written down</Lbl>
      {S.on('39.4s') ? (
        <div style={{position: 'absolute', left: 1220, top: 520, width: 640, height: 150, borderRadius: 14, border: `2px solid ${C.amber}`, background: '#111318', overflow: 'hidden', opacity: S.lin('39.4s', 8)}}>
          <div style={{position: 'absolute', left: 20, top: 12, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.amber}}>i, j: every pair of integers</div>
          <div style={{position: 'absolute', left: 640 - tick, top: 64, whiteSpace: 'nowrap', fontFamily: MONO, fontSize: 32, color: C.text, opacity: 1 - band}}>{PAIRS.join('   ')}</div>
          {band > 0 ? <div style={{position: 'absolute', left: 20, top: 66, width: 600 * band, height: 52, borderRadius: 10, background: `linear-gradient(90deg, ${rgba(C.amber, 0.7)}, ${rgba(C.amber, 0.35)})`}} /> : null}
        </div>
      ) : null}
      <Lbl x={1220} y={690} s={28} c={M.ok} w={700} width={640} at="43.6s">proved for all of them</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F05 A false claim, then compile
const SIXTH = '    assert(forall|i: int, j: int| min(i, j) == min(i, i));';
export const F05: React.FC = () => {
  const S = useS();
  const X = 100, Y = 240, W = 1080, s = 24;
  const typed = Math.round(SIXTH.length * S.lin('0.5s', 40));
  const caretN = Math.max(1, Math.round(47 * S.ease('10.0s', 16)));
  const dashed = S.on('18.7s');
  const collapse1 = S.on('15.7s'), collapse2 = S.on('17.0s');
  const blink = Math.floor(S.f / 12) % 2;
  return (
    <>
      <H color={C.teal}>A false claim, then compile</H>
      <CodeCard x={X} y={Y} w={W} s={s} gut lines={[
        {t: 'fn main() {', m: 'e'},
        {t: '    assert(min(10, 20) == 10);', m: 'p', out: '33.2s'},
        {t: '    assert(min(-10, -20) == -20);', m: 'p', out: '33.2s'},
        {t: '    assert(forall|i: int, j: int| min(i, j) <= i && min(i, j) <= j);', m: 'p', out: '33.2s'},
        {t: '    assert(forall|i: int, j: int| min(i, j) == i || min(i, j) == j);', m: 'p', out: '33.2s'},
        {t: '    assert(forall|i: int, j: int| min(i, j) == min(j, i));', m: 'p', out: '33.2s'},
        {t: SIXTH.slice(0, typed), m: 'p', at: '0.5s', out: 's4'},
        {t: '}', m: 'e'},
      ]} marks={[{at: '10.0s', line: 7, a: 11, b: 58, wave: true, out: 's4'}]} />
      <Lbl x={X + 20} y={lineTop(Y, s, 3) + 20} s={26} c={M.pf} at="33.2s">asserts erased before compiling</Lbl>
      {S.on('s2') && !S.on('s4', 10) ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - S.lin('s4', 8)}}>
          <ErrBlock at="s2" x={X} y={600} w={W} msg="assertion failed" src="    assert(forall|i: int, j: int| min(i, j) == min(i, i));" caret={[11, caretN]} results={[0, 1]} />
        </div>
      ) : null}
      {/* the scratch card, worked by hand */}
      {S.on('s3') && !S.on('s4', 10) ? (
        <In at="s3" out="s4" x={1220} y={250} w={640} from="left">
          <div style={{borderRadius: 14, border: dashed ? `3px dashed ${C.dim}` : `3px solid ${C.amber}`, background: dashed ? 'transparent' : rgba(C.amber, 0.08), padding: 22}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: dashed ? C.dim : C.amber, letterSpacing: 1.5, textTransform: 'uppercase'}}>{dashed ? 'not printed by Verus' : 'worked by hand'}</div>
            <div style={{fontFamily: MONO, fontSize: 30, color: dashed ? C.dim : C.text, marginTop: 14}}>i = {S.on('12.6s') ? <b style={{color: dashed ? C.dim : C.amber}}>2</b> : '_'}, j = {S.on('14.1s') ? <b style={{color: dashed ? C.dim : C.amber}}>1</b> : '_'}</div>
            <div style={{fontFamily: MONO, fontSize: 30, color: dashed ? C.dim : C.text, marginTop: 14}}>
              {collapse1 ? <b>1</b> : 'min(i, j)'} {collapse2 ? <span style={{color: dashed ? C.dim : M.bad, fontWeight: 700}}>≠</span> : '=='} {collapse2 ? <b>2</b> : 'min(i, i)'}
            </div>
          </div>
        </In>
      ) : null}
      {/* compile */}
      <Term at="s4" d={6} x={1220} y={250} w={640} s={22} rows={[
        {t: 'verus getting_started.rs --compile', cmd: true, at: '26.2s'},
        {t: 'verification results:: 1 verified, 0 errors', c: M.ok, at: '28.8s'},
        {t: './getting_started', cmd: true, at: '30.3s'},
        {t: blink ? '▌' : ' ', at: '31.6s'},
      ]} />
      <Lbl x={1236} y={470} s={26} c={C.dim} at="31.6s">a program that does nothing</Lbl>
      <In at="38.4s" x={100} y={880} w={600} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 14, borderRadius: 12, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.1), padding: '12px 20px', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>
          <span style={{width: 26, height: 20, borderRadius: 4, border: `3px solid ${C.blue}`}} />VS Code · verus-analyzer</div>
      </In>
      <In at="41.9s" x={720} y={880} w={520} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 14, borderRadius: 12, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.1), padding: '12px 20px', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>
          <span style={{width: 26, height: 20, borderRadius: 4, border: `3px solid ${C.teal}`}} />browser playground</div>
      </In>
    </>
  );
};
