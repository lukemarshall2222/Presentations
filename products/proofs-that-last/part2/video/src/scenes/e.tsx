// Chapters 8–10: Compression; Arrays and time; Close (S0801–S1001).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Chip} from '../kit';
import {P, monoStack} from '../palette';
import {paintLean, CodePanel} from '../lean';
import {Fx, Illus} from '../motifs';
import {Canal, canalGeom, waterY, basinCx, QC, clamp01, lerp} from '../motifs2';
import {q, C1, BANDS4, compress} from '../values';
import {contourLines} from '@remotion/effects/contour-lines';

// ================================================================ S0801 Compress through the auxiliary level
const CX = 470, CY = 620, R0 = 215, R1 = 325;
const ang = (x: number) => (x / q) * Math.PI * 2 - Math.PI / 2;
const pt = (r: number, x: number) => [CX + r * Math.cos(ang(x)), CY + r * Math.sin(ang(x))];
const sector = (x0: number, x1: number, r0 = R0, r1 = R1) => {
  const [ax, ay] = pt(r1, x0), [bx, by] = pt(r1, x1 + 1), [cx, cy] = pt(r0, x1 + 1), [dx, dy] = pt(r0, x0);
  const large = (x1 + 1 - x0) / q > 0.5 ? 1 : 0;
  return `M${ax},${ay} A${r1},${r1} 0 ${large} 1 ${bx},${by} L${cx},${cy} A${r0},${r0} 0 ${large} 0 ${dx},${dy} Z`;
};
const SPEC = `theorem compress_coeff.spec (d coeff : U32) (hd : d.val ≤ 12) (hc: coeff.val < Spec.Q) :
  compress_coefficient d coeff ⦃ coeff' =>
    (coeff'.val : ZMod (Spec.m d.val)) =
      (SpecAux.compressOpt d.val coeff.val : ZMod (Spec.m d.val)) ∧
    coeff'.val < Spec.m d.val ⦄ := by
  step with compress_coeff.spec_aux as ⟨ coeff', h1 ⟩`;
export const S0801: React.FC = () => {
  const S = useS();
  const one = S.on('one') ? S.ease('one', 20) : 0;
  const bands = S.on('bits') ? S.ease('bits', 22) : 0;
  const k = S.on('k') ? S.sp('k') : 0;
  const gate = S.on('gate') ? S.ease('gate', 24) : 0;
  const BAND_C = ['#5b9dff', '#3fd6c6'];
  const ringSvg = (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {/* d = 1: two arcs */}
      <path d={sector(0, q - 1)} fill={rgba(C.slate, 0.18)} />
      {one > 0 ? <>
        <path d={sector(0, C1.lo - 1)} fill={rgba(C.slate, 0.35 * one)} />
        <path d={sector(C1.lo, C1.hi)} fill={rgba(QC.q, 0.55 * one)} />
        <path d={sector(C1.hi + 1, q - 1)} fill={rgba(C.slate, 0.35 * one)} />
      </> : null}
    </svg>
  );
  const bandSvg = (
    <svg width={2 * R1 + 20} height={2 * R1 + 20}>
      <g transform={`translate(${-(CX - R1 - 10)},${-(CY - R1 - 10)})`}>
        {BANDS4.map((b, i) => <path key={i} d={sector(b.x0, b.x1)} fill={rgba(BAND_C[b.b % 2], 0.6)} />)}
      </g>
    </svg>
  );
  return (
    <>
      <H at={0}>Compression across the levels</H>
      {ringSvg}
      <In at="map" x={CX - 140} y={CY - 60} w={280}><T s={30} w={700} center>x mod <span style={{color: QC.q}}>q</span></T><T s={24} c={C.dim} center w={500}>0 at the top</T></In>
      {one > 0 && bands < 1 ? <>
        <div style={{position: 'absolute', left: pt(R1 + 40, (C1.lo + C1.hi) / 2)[0] - 20, top: pt(R1 + 40, (C1.lo + C1.hi) / 2)[1] - 24, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: QC.q, opacity: one * (1 - bands)}}>1</div>
        <div style={{position: 'absolute', left: pt(R1 + 40, 0)[0] - 12, top: pt(R1 + 40, 0)[1] - 30, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.slate, opacity: one * (1 - bands)}}>0</div>
        <div style={{position: 'absolute', left: 880, top: 400, opacity: one * (1 - bands)}}><T s={28} w={700}>d = 1: <span style={{fontFamily: MONO, color: QC.q}}>{C1.lo} … {C1.hi}</span> ↦ 1, the rest ↦ 0</T></div>
      </> : null}
      {bands > 0 ? (
        <div style={{position: 'absolute', left: CX - R1 - 10, top: CY - R1 - 10, opacity: bands}}>
          <Fx w={2 * R1 + 20} h={2 * R1 + 20} effects={[contourLines({lineColor: rgba('#e8f1ff', 0.7), lineWidth: 1.6, spacing: 14, scale: 120, complexity: 0.35, seed: 3, opacity: 0.6, maskToSourceAlpha: true} as any)]}>{bandSvg}</Fx>
        </div>
      ) : null}
      {bands > 0 ? <div style={{position: 'absolute', left: 880, top: 400, opacity: bands}}><T s={28} w={700}>d = 4: sixteen bands</T></div> : null}
      {k > 0 ? (() => { const [mx, my] = pt(R1 + 6, 1000); const [ix, iy] = pt(R0 - 6, 1000); return (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><line x1={ix} y1={iy} x2={mx} y2={my} stroke={C.red} strokeWidth={6} opacity={k} /></svg>
          <div style={{position: 'absolute', left: mx + 14, top: my - 22, opacity: k, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.red, background: rgba(C.bg, 0.8), borderRadius: 8, padding: '2px 8px'}}>1000 → band {compress(4, 1000)}</div>
        </>); })() : null}
      <In at="m" x={880} y={470}><div style={{fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre'}}>{paintLean('Spec.m d = 2^d')}<span style={{opacity: S.on('twelve') ? S.lin('twelve', 12) : 0}}>{paintLean(', but q at d = 12')}</span></div></In>
      {S.on('gate') ? (
        <>
          <Canal x={880} y={600} w={940} h={150} labels={false} water={[0.5, 0.5, 0.5, 0.5]} gates={[0, 0, gate]} s={18} />
          <div style={{position: 'absolute', left: 880 + basinCx(940, 150, 2) - 60, top: 580, fontFamily: FONT, fontSize: 18, fontWeight: 700, color: C.dim, opacity: gate}}>auxiliary · code</div>
          <In at="gate" d={10} x={880} y={780}><div style={{fontFamily: monoStack(MONO), fontSize: 24, whiteSpace: 'pre'}}>{paintLean("step with compress_coeff.spec_aux as ⟨ coeff', h1 ⟩")}</div></In>
        </>
      ) : null}
      <In at="finish" x={880} y={850}>
        <div style={{display: 'flex', gap: 12, alignItems: 'center'}}>
          <T s={26} c={C.dim} w={600}>then:</T>
          {['split', 'simp_all', 'zify', 'simp_scalar'].map((t, i) => <Chip key={t} color={C.teal} size={24} mono>{t}</Chip>)}
        </div>
      </In>
      {S.on('gate') ? null : <In at="map" d={20} x={860} y={560}><CodePanel x={0} y={0} w={990} s={17} title="the code-to-standard spec, as quoted" code={SPEC} /></In>}
    </>
  );
};

// ================================================================ S0901 Arrays (a table with place cards)
const PLACES = 16, PW = 190, PH = 120;
const placeX = (i: number) => 120 + (i % 8) * (PW + 22);
const placeY = (i: number) => 380 + Math.floor(i / 8) * (PH + 70);
export const S0901: React.FC = () => {
  const S = useS();
  const probe = S.on('bang') ? S.ease('bang', 20) : 0;
  const rw = S.on('rw') ? S.ease('rw', 20) : 0;
  const sp = S.on('split') ? S.ease('split', 20) : 0;
  const I = 5, W = 3, J = 11;
  return (
    <>
      <H at={0}>Arrays</H>
      <In at="arr" x={120} y={262}><div style={{fontFamily: monoStack(MONO), fontSize: 36, whiteSpace: 'pre'}}>{paintLean('Array U32 256')}</div></In>
      <In at="arr" d={8} x={560} y={270}><T s={28} c={C.dim} w={600}>every place already has its card: the type's default</T></In>
      {Array.from({length: PLACES}, (_, i) => {
        const written = i === W && rw > 0.5;
        const lit = (i === I && probe > 0 && sp === 0 && rw === 0) || (i === W && rw > 0 && sp === 0) || (sp > 0 && (i === W || i === J));
        return (
          <In key={i} at="arr" d={4 + i * 2} x={placeX(i)} y={placeY(i)}>
            <div style={{width: PW, height: PH, boxSizing: 'border-box', borderRadius: 12, background: P.panel, border: `2px solid ${rgba(lit ? C.gold : C.slate, lit ? 0.9 : 0.35)}`, position: 'relative'}}>
              <div style={{position: 'absolute', left: 10, top: 6, fontFamily: MONO, fontSize: 18, color: C.dim}}>{i}</div>
              <div style={{position: 'absolute', left: 20, right: 20, top: 40, height: 52, borderRadius: 6, background: written ? rgba(C.gold, 0.85) : '#e8e2d2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: written ? '#1a1f36' : '#8a8475', transform: i === W && rw > 0 && rw < 1 ? `rotateY(${(1 - Math.abs(rw * 2 - 1)) * 90}deg)` : undefined}}>{written ? '7#u32' : '0#u32'}</div>
            </div>
          </In>
        );
      })}
      <In at="arr" d={40} x={120} y={780}><T s={26} c={C.dim} w={600}>… 240 more places, 256 in all</T></In>
      {probe > 0 && sp === 0 && rw === 0 ? <div style={{position: 'absolute', left: placeX(I) - 30, top: placeY(I) - 64, opacity: probe}}><Chip color={C.gold} size={28} mono>a[5]!</Chip><span style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginLeft: 12}}>no bounds proof needed</span></div> : null}
      {rw > 0 && sp === 0 ? <div style={{position: 'absolute', left: placeX(W) - 20, top: placeY(W) - 64, opacity: rw}}><Chip color={C.gold} size={26} mono>(a.set 3 7#u32)[3]! = 7#u32</Chip></div> : null}
      {sp > 0 ? <div style={{position: 'absolute', left: 120, top: 830, opacity: sp, display: 'flex', gap: 40}}>
        <Chip color={C.gold} size={26} mono>j = 3: the new value</Chip>
        <Chip color={C.slate} size={26} mono>j = 11: the old value, 0#u32</Chip>
      </div> : null}
      <In at="rw" x={1300} y={830}><Chip color={C.teal} size={26} mono>agrind</Chip></In>
      <In at="split" d={10} x={1460} y={830}><Chip color={C.teal} size={26} mono>cases · simp_lists</Chip></In>
      <Illus x={1600} y={262} o={S.lin('rw', 10)} />
    </>
  );
};

// ================================================================ S0902 Time (a split-times board, illustration)
const ROWS = [{n: 'proof A', t: 3.1}, {n: 'proof B', t: 7.4}, {n: 'proof C', t: 94.0, long: true}, {n: 'proof D', t: 5.2, grind: true}];
const SPLIT = [{n: 'proof C1', t: 28.6}, {n: 'proof C2', t: 31.2}, {n: 'proof C3', t: 22.9}];
export const S0902: React.FC = () => {
  const S = useS();
  const sp = S.on('fold') ? S.ease('fold', 22) : 0;
  const ag = S.on('agrind') ? S.ease('agrind', 16) : 0;
  const rows: {n: string; t: number; long?: boolean; grind?: boolean; o?: number}[] = [];
  ROWS.forEach(r => { if (r.long && sp > 0) SPLIT.forEach(s => rows.push({...s, o: sp})); else rows.push(r); });
  const scale = 640 / 100;
  return (
    <>
      <H at={0}>Time</H>
      <In at="exp" x={120} y={262}><T s={30} w={700} c={C.dim}>check times, one row per proof</T><Illus rel t="illustration" /></In>
      <div style={{position: 'absolute', left: 120, top: 350, width: 1200}}>
        {rows.map((r, i) => (
          <div key={r.n} style={{display: 'flex', alignItems: 'center', gap: 22, height: 70, opacity: (r.o ?? 1) * S.lin('exp', 10, i * 3)}}>
            <div style={{width: 200, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{r.n}</div>
            <div style={{width: r.t * scale, height: 30, borderRadius: 6, background: r.long ? rgba(C.red, 0.7) : rgba(C.teal, 0.6)}} />
            <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: r.long ? C.red : C.text}}>{r.t.toFixed(1)} s</div>
            {r.long && sp === 0 ? <Chip color={C.red} size={22}>split it</Chip> : null}
            {r.grind ? <div style={{position: 'relative', fontFamily: MONO, fontSize: 26, color: C.dim}}>
              <span style={{opacity: 1 - ag, textDecoration: ag > 0 ? 'line-through' : undefined}}>grind</span>
              {ag > 0 ? <span style={{position: 'absolute', left: 0, top: 0, color: C.teal, fontWeight: 700, opacity: ag}}>agrind</span> : null}
            </div> : null}
          </div>
        ))}
      </div>
      <In at="heart" x={1360} y={380}><div style={{fontFamily: monoStack(MONO), fontSize: 24, whiteSpace: 'pre', color: C.dim}}>{paintLean('set_option maxHeartbeats … in')}</div><T s={24} c={C.dim} w={500}>one theorem, last resort</T></In>
      <In at="track" x={1360} y={560}><T s={26} w={700} c={C.text}>SymCrypt keeps a file</T><T s={26} w={500} c={C.dim}>of every proof's check time</T></In>
    </>
  );
};

// ================================================================ S1001 The checklist (canal callback, ten towpath stones)
const LIST = ['set up attribute switches', 'lay out the levels of spec', 'auxiliary specs shaped like the code', 'fold theorems for big functions', 'bit-vector specs for bitwise code',
  'ZMod for congruences, integers for bounds', 'register constants for every tactic', 'arrays indexed with defaults', 'watch proof times', 'shorten proofs once they work'];
export const S1001: React.FC = () => {
  const S = useS();
  const W = 1640, Hh = 300;
  const keys = LIST.map((_, i) => 'c' + (i + 1));
  const passed = keys.filter(k => S.on(k)).length;
  const lastK = passed > 0 ? keys[passed - 1] : null;
  const prog = clamp01((passed - 1 + (lastK ? S.ease(lastK, 20) : 0)) / 9);
  const endP = S.on('end') ? S.ease('end', 24) : 0;
  const p = passed === 0 ? 0 : endP > 0 ? lerp(prog, 1, endP) : prog * 0.92;
  // boat: from basin 3 to basin 0, across 3 segments
  const seg = p * 3; const si = Math.min(2, Math.floor(seg)); const sf = seg - si;
  const from = 3 - si, to = 2 - si;
  const bx = lerp(basinCx(W, Hh, from), basinCx(W, Hh, to), sf);
  const by = lerp(waterY(W, Hh, from, 0.5), waterY(W, Hh, to, 0.5), sf);
  const gates = [clamp01((p - 0.66) * 6), clamp01((p - 0.33) * 6), clamp01(p * 6)];
  return (
    <>
      <H at={0}>The checklist</H>
      <Canal x={140} y={260} w={W} h={Hh} s={22} water={[0.5, 0.5, 0.5, 0.5]} gates={gates} boat={{x: bx, y: by}} />
      {LIST.map((t, i) => {
        const on = S.on(keys[i]);
        const l = on ? S.lin(keys[i], 10) : 0;
        const x = 140 + (i % 5) * 336, y = 712 + Math.floor(i / 5) * 134;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 316, height: 118, boxSizing: 'border-box', borderRadius: '30px 30px 10px 10px', background: l > 0 ? rgba(C.gold, 0.16 + 0.1 * l) : rgba(C.slate, 0.1), border: `2px solid ${rgba(l > 0 ? C.gold : C.slate, 0.3 + 0.6 * l)}`, padding: '10px 16px', display: 'flex', gap: 12, alignItems: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: l > 0 ? C.gold : C.dim}}>{i + 1}</div>
            <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, lineHeight: 1.2, color: l > 0 ? C.text : C.dim}}>{t}</div>
          </div>
        );
      })}
      <In at="end" d={12} x={140} y={612} w={1640}><T s={32} w={800} center>Climb from the standard to the code one level at a time,<br /><span style={{color: C.teal}}>and prove each fact where it's easy.</span></T></In>
    </>
  );
};
