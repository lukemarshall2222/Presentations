// Chapters 6–7: One proof, three worlds; Constants for every tactic (S0601–S0701).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring, Chip} from '../kit';
import {P, monoStack} from '../palette';
import {paintLean, CodePanel} from '../lean';
import {Fx, Illus} from '../motifs';
import {QC, clamp01, lerp} from '../motifs2';
import {q, NEG, BOUND_OUT, RINV} from '../values';
import {lensBlur} from '@remotion/effects/lens-blur';
import {pixelate} from '@remotion/effects/pixelate';

const vv = (t: React.ReactNode) => <span style={{color: QC.r169, fontWeight: 800}}>{t}</span>;

// ================================================================ S0601 Step, name, then three facts
const LETS: [string, string][] = [
  ['amul', 'let* ⟨ amul, amul_post ⟩ ← core.num.U32.wrapping_mul.step_spec'],
  ['inv', 'let* ⟨ inv, inv_post_1, inv_post_2 ⟩ ← UScalar.and_spec'],
  ['invq', 'let* ⟨ invq, invq_post_1, invq_post_2 ⟩ ← U32.mul_bv_spec'],
  ['ainvq', 'let* ⟨ ainvq, ainvq_post_1, ainvq_post_2 ⟩ ← U32.add_bv_spec'],
  ['a1', 'let* ⟨ a1, a1_post_1, a1_post_2 ⟩ ← U32.ShiftRight_spec'],
];
const PLANES: {k: string; world: string; c: string; tac: string; lines: string[]}[] = [
  {k: 'bv', world: 'bit-vectors', c: C.blue, tac: 'bv_tac 32', lines: ['have ha1_eq : a1.val = (a.val + inv.val * Q.val) / 2^16 := by bv_tac 32']},
  {k: 'zmod', world: 'ZMod / integers', c: QC.r169, tac: 'zify; simp', lines: ['have hPost1 : (a1.val : Spec.Zq) = (a.val : Spec.Zq) * 169 := by', '  have ⟨ hMont, _ ⟩ := mont_reduce_spec 3329 (2^16) 3327 a.val ...', '  … simp [ha1_eq, hMont, Int.mul_emod]']},
  {k: 'bnd', world: 'bound', c: C.green, tac: 'scalar_tac', lines: ['have hPost2 : a1.val ≤ 4711 := by', '  … scalar_tac']},
];
export const S0601: React.FC = () => {
  const S = useS();
  const order = ['bv', 'zmod', 'bnd'];
  const cur = S.on('why') ? -1 : S.on('bnd') ? 2 : S.on('zmod') ? 1 : S.on('bv') ? 0 : -2;
  const rack = (i: number) => {
    // blur radius for plane i: sharp when current (or all after 'why'); blurred otherwise once focusing starts
    if (cur === -2 || cur === -1) return cur === -1 ? 9 * (1 - S.ease('why', 18)) * (i === 2 ? 0 : 1) : 0;
    const k = order[cur];
    const into = S.ease(k, 14);
    return i === cur ? 9 * (1 - into) : 9 * into;
  };
  return (
    <>
      <H at={0}>One proof, three worlds</H>
      <div style={{position: 'absolute', left: 100, top: 250}}>
        {LETS.map(([nm, ln], i) => (
          <In key={i} at="lets" d={i * 10} x={0} y={i * 36}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{width: 110, textAlign: 'right', fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 800, color: C.gold}}>{nm}</div>
              <div style={{fontFamily: monoStack(MONO), fontSize: 22, whiteSpace: 'pre'}}>{paintLean(ln)}</div>
            </div>
          </In>
        ))}
      </div>
      <In at="lets" d={4} x={1560} y={250}><Illus rel t="quoted" /></In>
      {PLANES.map((pl, i) => S.on('facts') ? (() => {
        const x = 130 + i * 70, y = 470 + i * 160, w = 1660 - i * 70, h = 40 + pl.lines.length * 36;
        const r = rack(i);
        const card = (
          <div style={{width: w, height: h, boxSizing: 'border-box', borderRadius: 14, background: P.panel, border: `2px solid ${rgba(pl.c, 0.7)}`, padding: '14px 22px', position: 'relative'}}>
            {pl.lines.map((ln, j) => <div key={j} style={{fontFamily: monoStack(MONO), fontSize: 22, whiteSpace: 'pre', lineHeight: 1.6}}>{paintLean(ln)}</div>)}
            <div style={{position: 'absolute', right: 18, top: 12, display: 'flex', gap: 10}}>
              <Chip color={pl.c} size={22}>{pl.world}</Chip><Chip color={C.teal} size={22} mono>{pl.tac}</Chip>
            </div>
          </div>
        );
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, opacity: S.lin('facts', 12, i * 6)}}>
            <Fx w={w} h={h} effects={r > 0.3 ? [lensBlur({radius: r, samples: 64, irisShape: 'hexagon'})] : []}>{card}</Fx>
          </div>
        );
      })() : null)}
    </>
  );
};

// ================================================================ S0602 Pause: which world? (two coat hooks)
const Hook: React.FC<{x: number; label: string; c: string}> = ({x, label, c}) => (
  <div style={{position: 'absolute', left: x, top: 470}}>
    <div style={{width: 360, height: 16, borderRadius: 8, background: C.slate}} />
    <svg width={80} height={90} style={{position: 'absolute', left: 140, top: 10}}><path d="M40,0 L40,40 Q40,74 14,70" fill="none" stroke={C.slate} strokeWidth={8} strokeLinecap="round" /></svg>
    <div style={{position: 'absolute', left: 0, top: -54, width: 360, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 800, color: c}}>{label}</div>
  </div>
);
export const S0602: React.FC = () => {
  const S = useS();
  const a = S.on('a') ? S.ease('a', 20) : 0, b = S.on('b') ? S.ease('b', 20) : 0;
  return (
    <>
      <H at={0}>Which world?</H>
      <In at="q" x={130} y={262}>
        <div style={{display: 'flex', gap: 30, alignItems: 'center'}}>
          <Chip color={C.green} size={32} mono>a1 ≤ {BOUND_OUT}</Chip><T s={32} w={600} c={C.dim}>and</T>
          <Chip color={QC.r169} size={32} mono>a1 ≡ a · {RINV} (mod q)</Chip>
        </div>
        <T s={34} w={700} c={C.amber} style={{marginTop: 22}}>Which goes to ZMod, and which stays in the integers?</T>
      </In>
      <Ring x={1700} y={330} />
      {a > 0 ? <Hook x={360} label="ZMod" c={QC.r169} /> : null}
      {a > 0 ? <Hook x={1160} label="Int / Nat" c={C.green} /> : null}
      {a > 0 ? <div style={{position: 'absolute', left: 300, top: lerp(380, 570, a), opacity: a}}><Chip color={QC.r169} size={32} mono>a1 ≡ a · {RINV} (mod q)</Chip><div style={{marginTop: 12, marginLeft: 70}}><Chip color={C.teal} size={24} mono>ring · zify</Chip></div></div> : null}
      {b > 0 ? <div style={{position: 'absolute', left: 1240, top: lerp(380, 570, b), opacity: b}}><Chip color={C.green} size={32} mono>a1 ≤ {BOUND_OUT}</Chip><div style={{marginTop: 12, marginLeft: 20}}><Chip color={C.teal} size={24} mono>scalar_tac</Chip></div></div> : null}
    </>
  );
};

// ================================================================ S0603 Barrett: three number systems (pixelate: ℚ steps to ℤ)
const CW = 1100, CH = 520, AXIS = 330;
const fx = (t: number) => 0.55 * Math.sin(t * Math.PI * 2.2 + 0.3) + 0.35 * Math.sin(t * Math.PI * 5.1) - 0.05; // illustration only
export const S0603: React.FC = () => {
  const S = useS();
  const z = S.on('z') ? S.ease('z', 26) : 0;
  const n = S.on('n') ? S.ease('n', 20) : 0;
  const pts = Array.from({length: 221}, (_, k) => k / 220);
  const yOf = (t: number) => AXIS - fx(t) * 240;
  const path = pts.map((t, k) => `${k ? 'L' : 'M'}${(t * CW).toFixed(1)},${yOf(t).toFixed(1)}`).join(' ');
  const area = `M0,${AXIS} ` + pts.map(t => `L${(t * CW).toFixed(1)},${yOf(t).toFixed(1)}`).join(' ') + ` L${CW},${AXIS} Z`;
  const draw = S.ease('q', 30);
  const block = Math.max(1, Math.round(z * 42));
  const plot = (
    <svg width={CW} height={CH}>
      <defs><clipPath id="below"><rect x={0} y={AXIS} width={CW} height={CH - AXIS} /></clipPath><clipPath id="above"><rect x={0} y={0} width={CW} height={AXIS} /></clipPath></defs>
      <path d={area} fill={rgba(C.gold, 0.55)} clipPath="url(#above)" opacity={draw} />
      <path d={area} fill={rgba(C.gold, 0.55)} clipPath="url(#below)" opacity={draw * (1 - n)} />
      <path d={path} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="4000" strokeDashoffset={4000 * (1 - draw)} opacity={1 - 0.6 * z} clipPath="url(#above)" />
      <path d={path} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="4000" strokeDashoffset={4000 * (1 - draw)} opacity={(1 - 0.6 * z) * (1 - n)} clipPath="url(#below)" />
    </svg>
  );
  return (
    <>
      <H at={0}>Barrett: three number systems</H>
      <div style={{position: 'absolute', left: 120, top: 300, width: CW, height: CH}}>
        <div style={{position: 'absolute', left: 0, top: AXIS, width: CW, height: 3, background: C.slate}} />
        {S.on('q') ? <Fx w={CW} h={CH} effects={block > 1 ? [pixelate({blockSize: block})] : []}>{plot}</Fx> : null}
        <div style={{position: 'absolute', left: CW + 10, top: AXIS - 16, fontFamily: MONO, fontSize: 24, color: C.dim}}>0</div>
      </div>
      <Illus x={120} y={840} t="illustration" />
      <div style={{position: 'absolute', left: 1290, top: 340, width: 560}}>
        <In at="q" x={0} y={0} w={560}><T s={40} w={800}><span style={{color: C.gold}}>ℚ</span> · <span style={{fontFamily: MONO, color: C.teal}}>field_simp</span></T><T s={24} c={C.dim} w={500}>the analysis</T></In>
        <In at="z" x={0} y={150} w={560}><T s={40} w={800}><span style={{color: C.gold}}>ℤ</span> · <span style={{fontFamily: MONO, color: C.teal, fontSize: 34}}>scalar_tac +nonLin</span></T><T s={24} c={C.dim} w={500}>the concrete bounds</T></In>
        <In at="n" x={0} y={300} w={560}><T s={40} w={800}><span style={{color: C.gold}}>ℕ</span></T><T s={24} c={C.dim} w={500}>the result</T></In>
      </div>
    </>
  );
};

// ================================================================ S0701 Tell everyone that Q is 3329 (a mail merge)
const QDEF = `@[simp, scalar_tac_simps, bvify, agrind =]
theorem Q_val : Q.val = 3329 := by decide`;
const NDEF = `@[simp, scalar_tac_simps, bvify, agrind =]
theorem NEG_Q_INV_MOD_R_val : NEG_Q_INV_MOD_R.val = 3327 := by decide`;
const TACS = ['simp', 'scalar_tac', 'bvify', 'agrind'];
export const S0701: React.FC = () => {
  const S = useS();
  const lq = S.on('q') ? S.lin('q', 10) : 0, ln = S.on('neg') ? S.lin('neg', 10) : 0;
  const done = S.on('done') ? S.lin('done', 10) : 0;
  return (
    <>
      <H at={0}>Constants for every tactic</H>
      <In at="prove" x={100} y={240}><CodePanel x={0} y={0} w={1720} s={24} title="Q" code={QDEF} hl={S.on('q') ? [{at: 'q', a: 2, b: 2, c: QC.q}] : []} /></In>
      <In at="prove" d={8} x={100} y={390}><CodePanel x={0} y={0} w={1720} s={24} title="NEG_Q_INV_MOD_R" code={NDEF} hl={S.on('neg') ? [{at: 'neg', a: 2, b: 2, c: QC.R}] : []} /></In>
      {TACS.map((t, k) => {
        const appear = S.on('tags', k * 12) ? S.ease('tags', 14, k * 12) : 0;
        const drop = S.on('tags', 40 + k * 12) ? S.ease('tags', 18, 40 + k * 12) : 0;
        const x = 120 + k * 430;
        return (
          <React.Fragment key={t}>
            {/* inbox */}
            <div style={{position: 'absolute', left: x, top: 840, width: 360, height: 130, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${rgba(C.teal, 0.6)}`, borderTop: 'none', background: rgba(C.teal, 0.06)}}>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.teal}}>{t}</div>
              {done > 0 ? <div style={{position: 'absolute', right: 12, top: 8, fontFamily: FONT, fontWeight: 900, fontSize: 34, color: C.green, opacity: done}}>✓</div> : null}
            </div>
            {appear > 0 ? (
              <div style={{position: 'absolute', left: x + 20, top: lerp(560, 760, drop), width: 320, opacity: appear, boxSizing: 'border-box', borderRadius: 10, background: '#efe9da', color: '#1a1f36', padding: '12px 16px', boxShadow: '0 10px 26px rgba(0,0,0,0.45)', transform: `scale(${lerp(1, 0.72, drop)})`, transformOrigin: '50% 100%'}}>
                <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, borderBottom: '1.5px solid #b9b09a', paddingBottom: 6, marginBottom: 8}}>To: <span style={{fontFamily: MONO}}>{t}</span></div>
                <div style={{fontFamily: MONO, fontSize: 21, fontWeight: 700}}>Q.val = <span style={{color: lq > 0 ? '#a07400' : '#1a1f36', background: lq > 0 ? rgba(C.gold, 0.4 * lq) : undefined}}>{q}</span></div>
                <div style={{fontFamily: MONO, fontSize: 21, fontWeight: 700}}>NEG….val = <span style={{color: ln > 0 ? '#0a7a70' : '#1a1f36', background: ln > 0 ? rgba(C.teal, 0.4 * ln) : undefined}}>{NEG}</span></div>
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <In at="neg" d={10} x={100} y={545}><T s={28} w={600} c={C.dim}><span style={{fontFamily: MONO, color: C.teal}}>decide</span> proves both</T></In>
    </>
  );
};
