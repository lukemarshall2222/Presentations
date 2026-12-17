// Chapter 0, cold open: slides 1-1 (erased on the way out) and 1-2 (title).
import React from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {C, FONT, MONO, rgba, useS, In, T} from '../kit';
import {Fx} from '../fx';
import {Src, geo, ly, paint, Note, Strand, clamp01} from '../pl';

// the precondition, with the view on each element (see the outline's correction 3)
const SPEC = '#[requires(forall<i: Int> i >= 0 && i < list@.len() ==> list@[i]@ == 0)]';
const BODY = ['fn requires_all_zeros(list: &[i32]) {', '    // ...', '}'];
const PX = 160, PY = 300, PW = 1600, PS = 30;

const Panel: React.FC<{erase?: number; dim?: number; at?: any}> = ({erase = 0, dim = 0, at = 'code'}) => {
  const S = useS();
  const g = geo(PS, true);
  const lineY = PY + ly(PS, 0);
  // the build bar's x, as a fraction of the spec line's box
  const bx = erase;
  const fx = PX + 2, fw = PW - 4;
  const gone = clamp01((bx - 0.02) / 0.98);
  return (
    <div style={{opacity: 1 - dim}}>
      <Src x={PX} y={PY} w={PW} s={PS} title="all_zeros.rs · for example" at={at} lines={[{t: ' ', spec: true}, ...BODY.map(t => ({t}))]} />
      {S.on(at) ? (
        <Fx x={fx} y={lineY} w={fw} h={g.lh} effects={bx > 0 ? [linearProgressivePixelate({start: [Math.min(1, bx), 0.5], end: [Math.max(-0.4, bx - 0.45), 0.5], startBlockSize: 1, endBlockSize: 34})] : []}
          style={{WebkitMaskImage: bx > 0 ? `linear-gradient(90deg, transparent ${Math.max(0, bx - 0.42) * 100}%, black ${Math.max(0, bx - 0.04) * 100}%)` : undefined, maskImage: bx > 0 ? `linear-gradient(90deg, transparent ${Math.max(0, bx - 0.42) * 100}%, black ${Math.max(0, bx - 0.04) * 100}%)` : undefined, opacity: S.lin(at, 10) * (1 - (gone > 0.97 ? 1 : 0))}}>
          <div style={{position: 'absolute', left: g.padL - 2, top: 0, fontFamily: MONO, fontSize: PS, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: C.text, background: '#111318', width: fw - g.padL}}>{paint(SPEC, 0)}</div>
        </Fx>
      ) : null}
    </div>
  );
};

// ---------------------------------------------------------------- 1-1 · erased on the way out
export const S0001: React.FC = () => {
  const S = useS();
  const g = geo(PS, true);
  const lineY = PY + ly(PS, 0);
  // "for all integers i": an underline that runs off the right edge
  const u = S.ease('inf', 30);
  const ux0 = PX + g.padL + 11 * g.cw - 2;
  const bar = S.on('erase') ? clamp01((S.f - S.at('erase', 10)) / 48) : 0;
  const barX = PX + 2 + bar * (PW - 4);
  return (
    <>
      <Panel erase={bar} />
      {u > 0 ? <div style={{position: 'absolute', left: ux0, top: lineY + g.lh - 6, height: 4, width: u * (1920 - ux0 + 40), background: `linear-gradient(90deg, ${C.violet}, ${rgba(C.violet, 0.2)})`, borderRadius: 2, opacity: 1 - bar}} /> : null}
      <In at="inf" d={8} x={ux0} y={PY - 50} from="fade" out="erase"><T s={28} w={700} c={C.violet}>infinitely many</T></In>
      {S.on('erase') && bar < 1 ? (
        <div style={{position: 'absolute', left: barX - 3, top: PY - 54, width: 6, height: 300, background: C.teal, borderRadius: 3, boxShadow: `0 0 18px ${rgba(C.teal, 0.7)}`}}>
          <div style={{position: 'absolute', left: -110, top: -40, width: 226, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.teal, whiteSpace: 'nowrap'}}>cargo build</div>
        </div>
      ) : null}
      {/* the binary keeps only the body */}
      <In at="erase" d={58} x={PX} y={660} w={980} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{boxSizing: 'border-box', padding: '14px 22px', borderRadius: 12, background: rgba(C.teal, 0.08), border: `2px solid ${rgba(C.teal, 0.6)}`, fontFamily: MONO, fontSize: 24, color: C.text, whiteSpace: 'pre'}}>{paint('fn requires_all_zeros(list: &[i32]) { … }', 'b')}</div>
          <T s={26} w={700} c={C.teal}>binary</T>
        </div>
      </In>
      <In at="erase" d={64} x={PX} y={760} from="fade"><T s={30} w={600} c={C.dim}>read by the prover · thrown away by the compiler</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 1-2 · title
const STOPS = ['where it lives', 'the Rust it keeps', 'numbers and equality', "the words Rust doesn't have"];
export const S0002: React.FC = () => {
  const S = useS();
  return (
    <>
      <Panel erase={1} dim={0.8} at={0} />
      <In at="title" x={160} y={330} w={1600} from="up">
        <div style={{padding: '34px 46px', borderRadius: 26, background: rgba(C.bg, 0.92), border: `3px solid ${rgba(C.violet, 0.8)}`, width: 'fit-content'}}>
          <T s={104} w={800} lh={1.02}>Written, Never Run</T>
          <T s={38} w={600} c={C.dim} style={{marginTop: 14}}>Pearlite, the language of Creusot's specs</T>
        </div>
      </In>
      {STOPS.map((t, i) => (
        <In key={i} at="stops" d={i * 7} x={160 + i * 400} y={680} w={380} from="up">
          <div style={{borderTop: `4px solid ${i === 3 ? C.violet : rgba(C.violet, 0.45)}`, paddingTop: 12}}>
            <T s={28} w={700} c={i === 3 ? C.violet : C.text}>{t}</T>
          </div>
        </In>
      ))}
      <Strand n={0} o={S.lin('stops', 20, 30)} />
    </>
  );
};
