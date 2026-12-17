// Chapter 3: Four levels of spec (S0301–S0303). The canal is introduced here.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring, Chip} from '../kit';
import {P, monoStack} from '../palette';
import {paintLean} from '../lean';
import {Fx, Illus} from '../motifs';
import {Canal, canalGeom, waterY, basinCx, QC, lerp, clamp01} from '../motifs2';
import {halftone} from '@remotion/effects/halftone';

// The standard's page, printed (halftone), sized to sit in the top basin.
// The ink only (transparent background), so halftone can dot the print while the paper stays outside the effect.
const StdInk: React.FC<{w: number; h: number}> = ({w, h}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', padding: '12px 16px', color: '#1a1f36', overflow: 'hidden'}}>
    <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 900}}>FIPS 203</div>
    <div style={{fontFamily: FONT, fontSize: 16, fontWeight: 800, lineHeight: 1.2, marginTop: 4}}>Module-Lattice-Based Key-Encapsulation Mechanism Standard</div>
    {[0, 1, 2, 3].map(i => <div key={i} style={{marginTop: 10, height: 8, width: `${92 - (i % 3) * 14}%`, borderRadius: 3, background: '#1a1f36'}} />)}
  </div>
);

const TAGS: (null | {t: string; c: string})[] = [null, {t: 'pure · Id', c: QC.pure}, {t: 'pure · shaped like the code', c: QC.pure}, {t: 'Result', c: QC.result}];

// ================================================================ S0301 Four levels
export const S0301: React.FC = () => {
  const S = useS();
  const keys = ['nist', 'lean', 'aux', 'code'];
  const rev = keys.map(k => S.ease(k, 18));
  const base = S.ease('four', 20);
  const W = 1640, Hh = 560;
  const ht = S.on('nist') ? 1 : 0;
  return (
    <>
      <H at={0}>Four levels of spec</H>
      <Canal x={140} y={330} w={W} h={Hh} reveal={rev.map(r => Math.max(0.25 * base, r))} water={[0.55, 0.55, 0.55, 0.55]}
        content={(i, b) => {
          const r = rev[i]; if (r <= 0) return null;
          return (
            <div style={{position: 'absolute', left: b.x + 22, top: b.y + 40, width: b.w - 44, opacity: r}}>
              {i === 0 ? (
                <div style={{position: 'relative', width: 300, height: 170, marginTop: -60, marginLeft: (b.w - 44 - 300) / 2, borderRadius: 6, background: '#efe9da', boxShadow: '0 8px 20px rgba(0,0,0,0.45)'}}>
                  {ht ? <Fx w={300} h={170} effects={[halftone({dotSize: 2.6, dotSpacing: 3, shape: 'circle', colorMode: 'solid', dotColor: '#1a1f36'} as any)]}><StdInk w={300} h={170} /></Fx> : <StdInk w={300} h={170} />}
                </div>
              ) : (
                <div style={{display: 'flex', justifyContent: 'center', marginTop: 20}}>
                  <Chip color={TAGS[i]!.c} size={26} mono={i === 3}>{TAGS[i]!.t}</Chip>
                </div>
              )}
            </div>
          );
        }} />
      <In at="four" x={140} y={268}><T s={28} w={600} c={C.dim}>highest: the standard · lowest: the code</T></In>
    </>
  );
};

// ================================================================ S0302 One level at a time
const HEADER = `/-!
\`Nist spec ⟷₁ Lean spec ⟷₂ Auxiliary spec ⟷₃ Aeneas translation\`
  - \`Nist spec\` corresponds to (4.7) (Compress) and Algorithm 5 (ByteEncode).
  - \`Lean spec\` corresponds to \`Symcrust.Spec.compress\` and \`Symcrust.Spec.byteEncode\`
    (pure definitions — may use monadic notation via Id monad, but not Result).
  - \`Auxiliary spec\` corresponds to \`Symcrust.SpecAux.compress\` and \`Stream.encode\`.
  - \`Aeneas translation\` corresponds to \`Symcrust.ntt.poly_element_compress_and_encode\`.
  - \`⟷₂\` corresponds to \`compress_eq\` and \`Stream.encode.spec\`.
  - \`⟷₃\` corresponds to \`Symcrust.SpecAux.poly_element_compress_and_encode.spec\`.
-/`;
export const S0302: React.FC = () => {
  const S = useS();
  const W = 1640, Hh = 330, X = 140, Y = 640;
  const g2 = S.ease('gate1', 22), g1 = S.ease('gate2', 22);
  const base = 0.55;
  const G = canalGeom(W, Hh);
  const eq = (from: number, to: number) => (waterY(W, Hh, to, base) - G[from].top) / G[from].depth; // fraction for basin `from` at basin `to`'s level
  // water: basin 3 rises to basin 2's level when gate 2 opens; basin 2 rises to basin 1's when gate 1 opens
  const w3 = lerp(base, eq(3, 2), g2), w2 = lerp(base, eq(2, 1), g1);
  // boat: rises in basin 3, moves into basin 2, rises, moves into basin 1
  const mv1 = S.ease('gate1', 22, 20), mv2 = S.ease('gate2', 22, 20);
  const bx = lerp(lerp(basinCx(W, Hh, 3), basinCx(W, Hh, 2), mv1), basinCx(W, Hh, 1), mv2);
  const by = mv2 > 0 ? waterY(W, Hh, 1, base) : mv1 > 0 ? waterY(W, Hh, 2, w2) : waterY(W, Hh, 3, w3);
  // ghost: tries to jump from the bottom basin to the top one, and falls back
  const gp = S.on('never') ? S.lin('never', 40) : 0;
  const arc = gp < 0.5 ? gp / 0.5 : 1 - (gp - 0.5) / 0.5;
  const gx = lerp(basinCx(W, Hh, 3), basinCx(W, Hh, 0), arc * 0.8), gy = waterY(W, Hh, 3, base) - Math.sin(arc * Math.PI * 0.9) * 230;
  const hdr = S.on('header');
  const lines = HEADER.split('\n');
  return (
    <>
      <H at={0}>One level at a time</H>
      <Canal x={X} y={Y} w={W} h={Hh} s={22} water={[base, base, w2, w3]} gates={[0, g1, g2]}
        gateLabels={[null,
          S.on('gate2') ? <Chip color={C.teal} size={22} mono solid>compress_coeff.spec</Chip> : null,
          S.on('gate1') ? <Chip color={C.teal} size={22} mono solid>compress_coeff.spec_aux</Chip> : null]}
        boat={{x: bx, y: by}} ghost={gp > 0 && gp < 1 ? {x: gx, y: gy, o: 0.9 * (1 - Math.max(0, gp - 0.85) / 0.15)} : null} />
      {hdr ? (
        <div style={{position: 'absolute', left: 140, top: 245, width: 1640, boxSizing: 'border-box', borderRadius: 14, background: P.panel, border: `2px solid ${rgba(C.slate, 0.5)}`, padding: '10px 20px', opacity: S.lin('header', 12)}}>
          {lines.map((ln, i) => {
            const lit = (i === 7 && S.on('header')) || (i === 8 && S.on('header'));
            // ⟷ is missing from the mono font and the fallback draws it tiny: draw it larger, in place
            const parts = ln.split('⟷');
            return <div key={i} style={{fontFamily: monoStack(MONO), fontSize: 20, lineHeight: 1.36, whiteSpace: 'pre', color: P.comment, background: lit ? rgba(C.teal, 0.12) : undefined}}>
              {parts.map((pt, k) => <React.Fragment key={k}>{k > 0 ? <span style={{fontSize: 30, lineHeight: 0, color: C.teal, fontWeight: 700}}>⟷</span> : null}{pt}</React.Fragment>)}
            </div>;
          })}
          <div style={{position: 'absolute', right: 16, top: 8, fontFamily: FONT, fontSize: 18, fontWeight: 700, color: C.dim}}>SymCrypt, compression and encoding: the file's header, as quoted</div>
        </div>
      ) : null}
      {gp > 0 ? <In at="never" x={1240} y={Y - 70} w={520}><T s={28} w={700} c={C.red} center>not in one theorem</T></In> : null}
    </>
  );
};

// ================================================================ S0303 Pause: which level can fail?
export const S0303: React.FC = () => {
  const S = useS();
  const a = S.on('a') ? S.lin('a', 14) : 0;
  const pure = S.on('pure');
  const W = 1640, Hh = 560;
  return (
    <>
      <H at={0}>Which level can fail?</H>
      <In at="q" x={140} y={250}><T s={36} w={700} c={C.amber}>Which level lives in Result?</T></In>
      <Ring x={1730} y={300} />
      <Canal x={140} y={440} w={W} h={Hh * 0.8} water={[0.55, 0.55, 0.55, 0.55]} s={24}
        waterColor={i => i === 3 && a > 0 ? rgba(QC.result, 0.3 + 0.35 * a) : rgba(C.slate, 0.28)} spill={a}
        content={(i, b) => (i < 3 && pure ? <div style={{position: 'absolute', left: b.x, top: b.y + 30, width: b.w, display: 'flex', justifyContent: 'center', opacity: S.lin('pure', 12, i * 5)}}><Chip color={QC.pure} size={26}>pure</Chip></div>
          : i === 3 && a > 0 ? <div style={{position: 'absolute', left: b.x, top: b.y + 30, width: b.w, display: 'flex', justifyContent: 'center', opacity: a}}><Chip color={QC.result} size={26} mono>Result</Chip></div> : null)} />
    </>
  );
};
