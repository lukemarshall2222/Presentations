// Chapters 4–5: Montgomery reduction; Cut out the reduction (S0401–S0502).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring, Chip} from '../kit';
import {P, monoStack} from '../palette';
import {paintLean, CodePanel} from '../lean';
import {GoalView} from '../GoalView';
import {Fx, Illus} from '../motifs';
import {Register, Pallets, Cassette, QC, LN, clamp01, lerp, fmt} from '../motifs2';
import {q, R, NEG, RINV, QNEG, PALLETS, EX} from '../values';
import {fisheye} from '@remotion/effects/fisheye';

const mono = (t: React.ReactNode, s = 34, c: string = C.text) => <div style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: c, lineHeight: 1.45}}>{t}</div>;
const qv = (t: React.ReactNode) => <span style={{color: QC.q, fontWeight: 800}}>{t}</span>;
const rv = (t: React.ReactNode) => <span style={{color: QC.R, fontWeight: 800}}>{t}</span>;
const vv = (t: React.ReactNode) => <span style={{color: QC.r169, fontWeight: 800}}>{t}</span>;

// ================================================================ S0401 Dividing by 2^16 instead of q
export const S0401: React.FC = () => {
  const S = useS();
  const mul = S.on('mul'), mask = S.on('mask');
  const val = mul ? EX.i2 : EX.a;
  const div = S.on('shift') ? S.lin('shift', 12) : 0;
  const lift = S.on('rinv') ? S.ease('rinv', 24) : 0;
  return (
    <>
      <H at={0}>Dividing by 2<sup>16</sup> instead of q</H>
      <In at="div" x={1340} y={150}><T s={28} w={600} c={C.dim}>mod q needs a division: slow</T></In>
      <In at="mont" x={130} y={262}>
        <Register x={0} y={0} value={val} cw={42} label={mask ? <>inv = (a · {NEG}) mod {rv('2^16')} = {fmt(EX.inv)}</> : mul ? <>a · {NEG} = {fmt(EX.i2)}</> : <>a = {EX.a} <span style={{color: C.dim, fontWeight: 500}}>(for example)</span></>}
          dim={b => (mask && b >= 16 ? S.lin('mask', 12) : 0)} lit={b => (mask && b < 16 ? S.lin('mask', 12) : 0)} divider={div} />
      </In>
      <In at="shift" d={6} x={130} y={420}><Chip color={QC.R} size={26}>R = 2<sup>16</sup>: mod R is a mask, ÷ R is a shift</Chip></In>
      <In at="price" x={130} y={490}>
        {mono(<>a1 = (a + inv · {qv('q')}) / {rv('2^16')}</>, 36)}
        {mono(<>a1 ≡ a · {rv('R')}⁻¹ (mod {qv('q')})</>, 36)}
      </In>
      {/* the constants: 169 pallets of 65,536, one box short */}
      <In at="consts" x={130} y={650}>{mono(<>NEG_Q_INV_MOD_R = {NEG}</>, 30, C.text)}</In>
      {S.on('pallet') ? <Pallets x={130} y={712} size={18} reveal={S.lin('pallet', 30)} short={S.lin('pallet', 10, 30)} lift={lift} /> : null}
      <In at="pallet" d={30} x={470} y={712}><T s={26} w={700} c={QC.r169}>{PALLETS} pallets of {fmt(R)}, the last one box short</T></In>
      <In at="pallet" d={36} x={470} y={770}>{mono(<>{qv('3329')} · {NEG} = {fmt(QNEG)}</>, 32)}{mono(<>{'             '}= {vv('169')} · {fmt(R)} − 1</>, 32)}</In>
      <In at="pallet" d={42} x={470} y={880}><T s={26} w={600} c={C.dim}>so q · {NEG} ≡ −1 (mod 2<sup>16</sup>)</T></In>
      {S.on('rinv') ? (
        <div style={{position: 'absolute', left: lerp(560, 1350, lift), top: lerp(712, 503, lift), fontFamily: MONO, fontWeight: 700, fontSize: lerp(26, 40, lift), color: QC.r169, opacity: 0.4 + 0.6 * lift}}>{RINV}</div>
      ) : null}
      <In at="rinv" d={20} x={1080} y={500}><Chip color={QC.r169} size={30} mono>R⁻¹ mod q =</Chip></In>
    </>
  );
};

// ================================================================ S0402 Pause: why exact?
export const S0402: React.FC = () => {
  const S = useS();
  const ans = S.on('a');
  const rs = S.on('rinse') ? S.lin('rinse', 36) : 0;
  const val = rs >= 1 ? EX.i4 : EX.i3;
  return (
    <>
      <H at={0}>Why is the division exact?</H>
      <In at="q" x={130} y={262}><T s={36} w={700} c={C.amber}>Why is a + inv · q always divisible by 2<sup>16</sup>?</T></In>
      <Ring x={1700} y={420} />
      {ans ? (
        <>
          <In at="a" x={130} y={340}>
            {mono(<>inv ≡ a · {NEG}   (mod 2<sup>16</sup>)</>, 32)}
            {mono(<>{NEG} · {qv('q')} ≡ −1   (mod 2<sup>16</sup>)</>, 32)}
          </In>
          <In at="cancel" x={130} y={450}>
            {mono(<>inv · {qv('q')} ≡ −a</>, 32)}
            {mono(<>a + inv · {qv('q')} ≡ 0   (mod 2<sup>16</sup>)</>, 32, C.green)}
          </In>
        </>
      ) : null}
      {S.on('ex') ? (
        <In at="ex" x={130} y={590}>
          <Register x={0} y={0} value={val} cw={40}
            label={rs >= 1 ? <>a + inv · q = {fmt(EX.i4)}</> : <>inv · q = {fmt(EX.i3)}, then + a</>}
            zero={b => (b < 16 ? clamp01(rs * 17 - b) : 0)} />
        </In>
      ) : null}
      <In at="ex" d={4} x={1180} y={330}><T s={30} w={700}>a = {EX.a}  ⇒  inv = {fmt(EX.inv)}</T><Illus rel t="for example" /></In>
      <In at="rinse" d={36} x={1180} y={760}><T s={28} w={700} c={C.green}>low 16 bits: all zero</T></In>
      <In at="a1" x={130} y={860}>{mono(<>a1 = {fmt(EX.i4)} / 2<sup>16</sup> = {vv(String(EX.a1))}</>, 32)}</In>
      <In at="check" x={1000} y={860}>{mono(<>check: {EX.a} · {vv('169')} mod {qv('3329')} = {(EX.a * RINV) % q} ✓</>, 32, C.green)}</In>
    </>
  );
};

// ================================================================ S0501 Helper and fold (fisheye on the five lines)
const FIVE = [
  'let i2 ← lift (core.num.U32.wrapping_mul a ntt.NEG_Q_INV_MOD_R)',
  'let inv ← lift (i2 &&& ntt.RMASK)',
  'let i3 ← inv * ntt.Q',
  'let i4 ← a + i3',
  'let a1 ← i4 >>> ntt.RLOG2',
];
const HELPER = `private def reduce_add_mont_reduce (a : U32) : Result U32 := do
  let i2 ← lift (core.num.U32.wrapping_mul a ntt.NEG_Q_INV_MOD_R)
  let inv ← lift (i2 &&& ntt.RMASK)
  let i3 ← inv * ntt.Q
  let i4 ← a + i3
  let a1 ← i4 >>> ntt.RLOG2
  pure a1`;
const BEFORE = 8, AFTER = 9, LH = 30;
export const S0501: React.FC = () => {
  const S = useS();
  const bulge = S.on('inline') ? S.ease('inline', 22) * (1 - (S.on('name') ? S.ease('name', 16) : 0)) : 0;
  const out = S.on('name') ? S.ease('name', 24, 6) : 0;          // five lines slide out into the cassette
  const back = S.on('fold') ? S.ease('fold', 22) : 0;             // the cassette slots back in
  const filler = (k: number) => <div key={'f' + k} style={{height: LH, fontFamily: monoStack(MONO), fontSize: 21, whiteSpace: 'pre', opacity: 0.45}}>{paintLean(`let t${k} ← …`)}</div>;
  const gapH = lerp(5 * LH, LH, back);
  const column = (
    <div style={{position: 'absolute', left: 64, top: 10, width: 820}}>
      {Array.from({length: BEFORE}, (_, k) => filler(k + 1))}
      <div style={{position: 'relative', height: gapH}}>
        {FIVE.map((ln, i) => <div key={i} style={{position: 'absolute', left: 0, top: i * LH, fontFamily: monoStack(MONO), fontSize: 21, whiteSpace: 'pre', opacity: 1 - out}}>{paintLean(ln)}</div>)}
        {back > 0 ? <div style={{position: 'absolute', left: 0, top: 0, fontFamily: monoStack(MONO), fontSize: 21, whiteSpace: 'pre', opacity: back, background: rgba(C.gold, 0.15), border: `2px solid ${rgba(C.gold, 0.8)}`, borderRadius: 6, padding: '0 8px'}}>{paintLean('let a1 ← reduce_add_mont_reduce a')}</div> : null}
      </div>
      {Array.from({length: AFTER}, (_, k) => filler(k + 6 + BEFORE))}
    </div>
  );
  const colH = 10 + (BEFORE + AFTER) * LH + 5 * LH + 10;
  const cy = (10 + BEFORE * LH + 2.5 * LH) / colH;
  return (
    <>
      <H at={0}>Cut out the reduction</H>
      <In at={0} x={100} y={250} w={900}>
        <div style={{position: 'relative', width: 900, height: colH, borderRadius: 14, background: P.panel, border: `2px solid ${rgba(C.slate, 0.4)}`, overflow: 'hidden'}}>
          <Fx w={900} h={colH} effects={bulge > 0.02 ? [fisheye({center: [0.45, cy], radius: 0.7, fieldOfView: 0.8 * bulge, zoom: 1 + 0.02 * bulge} as any)] : []}>{column}</Fx>
        </div>
      </In>
      <Illus x={100} y={250 + colH + 12} t="illustration: the long NTT function around the five quoted lines" />
      {out > 0 ? (
        <Cassette x={1020} y={lerp(420, 300, back)} w={800} h={lerp(300, 260, back)} title="reduce_add_mont_reduce" o={Math.min(1, out * 1.5)}>
          <div style={{position: 'absolute', left: 16, top: 52, transform: `scale(${lerp(1, 0.86, back)})`, transformOrigin: '0 0'}}>
            {HELPER.split('\n').map((ln, i) => <div key={i} style={{fontFamily: monoStack(MONO), fontSize: 17, whiteSpace: 'pre', lineHeight: 1.45}}>{paintLean(ln)}</div>)}
          </div>
        </Cassette>
      ) : null}
      <In at="fold" d={8} x={1020} y={600} w={800}>
        <T s={28} w={700}>fold theorem: <span style={{color: C.dim, fontWeight: 500}}>the inline five, then anything, equals the helper, then the same thing</span></T>
      </In>
      {S.on('three') ? (
        <div style={{position: 'absolute', left: 1020, top: 740, width: 800, opacity: S.lin('three', 12)}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 22, whiteSpace: 'pre', lineHeight: 1.5}}>
            {paintLean('simp only [reduce_add_mont_reduce,')}
          </div>
          <div style={{display: 'flex', gap: 14, marginTop: 8, marginLeft: 120}}>
            {['bind_assoc_eq', 'bind_tc_ok', 'pure'].map((n, k) => {
              const l = S.on('three', 14 + k * 26) ? S.lin('three', 10, 14 + k * 26) : 0;
              return <div key={n} style={{fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 700, color: l > 0 ? C.gold : C.dim, border: `2px solid ${rgba(C.gold, 0.25 + 0.7 * l)}`, background: rgba(C.gold, 0.12 * l), borderRadius: 8, padding: '2px 10px'}}>{n}</div>;
            })}
            <div style={{fontFamily: monoStack(MONO), fontSize: 22, color: C.dim}}>]</div>
          </div>
          <div style={{fontFamily: FONT, fontSize: 22, color: C.dim, marginTop: 10}}>binds re-associate · a bind on ok passes its value on · pure is ok</div>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0502 Its spec
const SPEC = `@[local step]
theorem reduce_add_mont_reduce_spec (a : U32) (h1 : a.val ≤ reduceAddInputBound) :
  reduce_add_mont_reduce a ⦃ a1 =>
    a1.val ≤ reduceAddStepBound ∧
    (a1.val : Spec.Zq) = (a.val : Spec.Zq) * 169 ⦄`;
export const S0502: React.FC = () => {
  const S = useS();
  const st = S.on('local') ? S.lin('local', 10) : 0;
  const stepped = S.on('step');
  return (
    <>
      <H at={0}>Its spec</H>
      <In at="spec" x={100} y={262}>
        <Cassette x={0} y={0} w={620} h={150} title="reduce_add_mont_reduce" stamp={st}
          spine={<>{S.on('bound') ? <>a1.val ≤ 4711</> : null}{S.on('cong') ? <> ∧ (a1 : Zq) = a · {vv('169')}</> : null}</>} />
      </In>
      <In at="spec" d={8} x={760} y={262}>
        <CodePanel x={0} y={0} w={1060} s={21} title="its spec, as quoted" code={SPEC}
          hl={[{at: 'bound', a: 4, b: 4, until: 'cong'}, {at: 'cong', a: 5, b: 5, c: QC.r169, until: 'local'}, {at: 'local', a: 1, b: 1, c: C.green, until: 'use'}]} />
      </In>
      <In at="bound" d={6} x={760} y={500}><T s={24} c={C.dim} w={600}>reduceAddStepBound is 4711</T></In>
      <In at="use" x={100} y={560}><div style={{fontFamily: monoStack(MONO), fontSize: 26, whiteSpace: 'pre'}}>{paintLean('simp only [fold_reduce_add_mont_reduce]')}</div></In>
      {S.on('use') ? (
        <GoalView x={100} y={630} w={1720} s={26} title="the main proof's goal (schematic)" noGoals={false} count={false}
          hyps={stepped ? [{t: 'a1.val ≤ reduceAddStepBound', at: 'step', d: 8}, {t: '(a1.val : Spec.Zq) = (a.val : Spec.Zq) * 169', at: 'step', d: 14}] : []}
          goals={[{t: 'do let a1 ← reduce_add_mont_reduce a; …', at: 'use', out: 'step'}, ...(stepped ? [{t: '…', at: 'step', d: 18}] : [])]} />
      ) : null}
      <In at="step" x={1500} y={600}><Chip color={C.teal} size={26} mono solid>step</Chip></In>
    </>
  );
};
