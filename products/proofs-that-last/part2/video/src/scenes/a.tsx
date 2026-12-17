// Chapters 0–2: Cold open; Why this code is hard; The prime (S0001–S0201).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, interpolate, CL, rnd} from '../kit';
import {P, monoStack} from '../palette';
import {paintLean, paintRust} from '../lean';
import {Fx, Illus, Lab} from '../motifs';
import {QC, clamp01, lerp, fmt} from '../motifs2';
import {q, QM1, RANKS, PER_RANK} from '../values';
import {evolve} from '@remotion/effects/evolve';

// ================================================================ S0001 Keys for after quantum computers
const KeyIcon: React.FC<{c?: string}> = ({c = C.gold}) => (
  <svg width={130} height={60} viewBox="0 0 130 60"><circle cx={26} cy={30} r={20} fill="none" stroke={c} strokeWidth={8} /><path d="M46,30 L124,30 M100,30 L100,48 M114,30 L114,44" stroke={c} strokeWidth={8} strokeLinecap="round" fill="none" /></svg>
);
const FileIcon: React.FC<{label: string; c: string; ext: string}> = ({label, c, ext}) => (
  <div style={{width: 210, height: 260, boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `3px solid ${rgba(c, 0.8)}`, position: 'relative', boxShadow: '0 14px 34px rgba(0,0,0,0.45)'}}>
    <div style={{position: 'absolute', right: -3, top: -3, width: 54, height: 54, background: C.bg, borderLeft: `3px solid ${rgba(c, 0.8)}`, borderBottom: `3px solid ${rgba(c, 0.8)}`, borderBottomLeftRadius: 10}} />
    {[0, 1, 2, 3, 4].map(k => <div key={k} style={{position: 'absolute', left: 26, top: 80 + k * 26, width: 150 - (k % 3) * 30, height: 10, borderRadius: 5, background: rgba(c, 0.35)}} />)}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: c}}>{ext}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: -44, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.text}}>{label}</div>
  </div>
);
export const S0001: React.FC = () => {
  const S = useS();
  const lat = S.lin('pq', 20);
  const slide = S.ease('verified', 24);
  const ok = S.sp('verified', 22);
  return (
    <>
      <H at={0}>Keys for after quantum computers</H>
      {/* lattice of dots behind the ampoule (illustration) */}
      {lat > 0 ? (
        <svg width={760} height={620} style={{position: 'absolute', left: 120, top: 300, opacity: 0.85 * lat}}>
          {Array.from({length: 13 * 11}, (_, k) => { const i = k % 13, j = Math.floor(k / 13); const x = 30 + i * 54 + j * 18, y = 30 + j * 52;
            return x < 740 ? <circle key={k} cx={x} cy={y} r={4} fill={rgba(C.violet, 0.55)} /> : null; })}
        </svg>
      ) : null}
      {lat > 0 ? <Illus x={130} y={930} t="illustration: a lattice" o={lat} /> : null}
      {/* the ampoule */}
      <In at="kem" x={340} y={330} from="pop">
        <div style={{position: 'relative', width: 280, height: 520}}>
          <div style={{position: 'absolute', left: 110, top: 0, width: 60, height: 90, borderRadius: '30px 30px 10px 10px', background: rgba('#cfe3ff', 0.14), border: `3px solid ${rgba('#cfe3ff', 0.6)}`}} />
          <div style={{position: 'absolute', left: 20, top: 80, width: 240, height: 420, borderRadius: 120, background: `linear-gradient(90deg, ${rgba('#cfe3ff', 0.08)}, ${rgba('#cfe3ff', 0.22)} 30%, ${rgba('#cfe3ff', 0.06)})`, border: `3px solid ${rgba('#cfe3ff', 0.7)}`, boxShadow: `inset 0 0 40px ${rgba('#cfe3ff', 0.15)}`}} />
          <div style={{position: 'absolute', left: 75, top: 250}}><KeyIcon /></div>
          <div style={{position: 'absolute', left: 30, top: 380, width: 220, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.text}}>ML-KEM</div>
        </div>
      </In>
      {/* the standard's spine label */}
      <In at="fips" x={660} y={420} from="right">
        <div style={{width: 92, height: 400, borderRadius: 10, background: 'linear-gradient(90deg, #2b3557, #1d2540)', border: `3px solid ${rgba(C.slate, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{transform: 'rotate(-90deg)', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.text, letterSpacing: 2}}>FIPS 203</div>
        </div>
      </In>
      <In at="fips" d={8} x={640} y={840}><T s={26} c={C.dim} w={600}>also known as Kyber</T></In>
      {/* Rust → Lean ✓ */}
      <In at="rust" x={1020 + 170 * slide} y={380} from="right"><FileIcon label="Rust" c={P.rust} ext=".rs" /></In>
      {S.on('verified') ? <div style={{position: 'absolute', left: 1490, top: 380, opacity: S.lin('verified', 12)}}><FileIcon label="Lean" c={C.teal} ext=".lean" /></div> : null}
      {S.on('verified') ? <div style={{position: 'absolute', left: 1414, top: 470, fontFamily: FONT, fontWeight: 900, fontSize: 70, color: C.green, opacity: ok, transform: `scale(${0.5 + 0.5 * ok})`}}>✓</div> : null}
      <In at="verified" d={16} x={1040} y={720} w={700}><T s={30} w={700} center>verified with <span style={{color: C.teal}}>Aeneas</span> and <span style={{color: C.teal}}>Lean</span></T></In>
    </>
  );
};

// ================================================================ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const digits = ['3', '3', '2', '9'];
  return (
    <>
      <In at="title" x={0} y={290} w={1920}><T s={130} w={800} center lh={1}>Modulo</T></In>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 440, display: 'flex', justifyContent: 'center', gap: 6}}>
        {digits.map((dg, k) => {
          const p = S.sp('digits', k * 7);
          return <div key={k} style={{fontFamily: MONO, fontWeight: 700, fontSize: 210, lineHeight: 1, color: QC.q, opacity: S.on('digits', k * 7) ? Math.min(1, p * 1.5) : 0, transform: `translateY(${(1 - p) * 60}px)`}}>{dg}</div>;
        })}
      </div>
      <In at="sub" x={0} y={720} w={1920}><T s={42} w={500} c={C.dim} center>Verifying cryptographic Rust with Aeneas</T></In>
    </>
  );
};

// ================================================================ S0101 Thirty seconds of Aeneas (a three-page phrasebook)
const Page: React.FC<{k: string; title: string; children: React.ReactNode; x: number}> = ({k, title, children, x}) => {
  const S = useS();
  if (!S.on(k)) return null;
  const p = S.ease(k, 22);
  return (
    <div style={{position: 'absolute', left: x, top: 330, width: 520, height: 440, perspective: 1400}}>
      <div style={{width: '100%', height: '100%', transformOrigin: '0% 50%', transform: `rotateY(${(1 - p) * -88}deg)`, opacity: Math.min(1, p * 2), boxSizing: 'border-box', borderRadius: 14, background: 'linear-gradient(180deg, #f4efe2, #e7dfcb)', boxShadow: '0 18px 40px rgba(0,0,0,0.5)', padding: '28px 30px', color: '#1a1f36'}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: '#6b6250', borderBottom: '2px solid #cfc4a8', paddingBottom: 10, marginBottom: 40}}>{title}</div>
        {children}
      </div>
    </div>
  );
};
export const S0101: React.FC = () => {
  const S = useS();
  const tick = S.on('step') ? S.lin('step', 10) : 0;
  const ink = (nodes: React.ReactNode, fs = 40) => <div style={{fontFamily: monoStack(MONO), fontSize: fs, whiteSpace: 'pre', background: '#1a1f36', borderRadius: 12, padding: '22px 22px', lineHeight: 1.4}}>{nodes}</div>;
  return (
    <>
      <H at={0}>Thirty seconds of Aeneas</H>
      <Page k="rust" x={110} title="Rust">{ink(paintRust('x + y'))}<div style={{fontFamily: FONT, fontSize: 26, marginTop: 30, color: '#4a4436'}}>an addition of two <b>u32</b>s</div></Page>
      <Page k="lean" x={700} title="Lean">{ink(paintLean('let z ← x + y'))}<div style={{fontFamily: FONT, fontSize: 26, marginTop: 30, color: '#4a4436'}}>a bind, in <b>Result</b>: it can fail on overflow</div>
        {tick > 0 ? <div style={{position: 'absolute', left: 186, top: 128, width: 46, height: 46, borderRadius: 99, border: `4px solid ${C.teal}`, opacity: tick, transform: `scale(${0.6 + 0.4 * tick})`}} /> : null}
      </Page>
      <Page k="spec" x={1290} title="Spec, its meaning">{ink(paintLean('⦃ z => z.val = x.val + y.val ⦄'), 21)}<div style={{fontFamily: FONT, fontSize: 26, marginTop: 30, color: '#4a4436'}}>it succeeds, and the result satisfies this</div></Page>
      <In at="step" d={4} x={700} y={810} w={520}><T s={30} w={700} c={C.teal} center>step: one spec per call</T></In>
    </>
  );
};

// ================================================================ S0102 Five difficulties (five specimen plates)
const Plate: React.FC<{k: string; x: number; cap: string; children: React.ReactNode}> = ({k, x, cap, children}) => (
  <In at={k} x={x} y={300} from="up">
    <div style={{width: 316, height: 520, boxSizing: 'border-box', borderRadius: 10, background: P.panel, border: `2px solid ${rgba(C.slate, 0.55)}`, outline: `6px double ${rgba(C.slate, 0.25)}`, outlineOffset: 6, position: 'relative', boxShadow: '0 14px 34px rgba(0,0,0,0.45)'}}>
      <div style={{position: 'absolute', left: 18, right: 18, top: 18, bottom: 110, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
      <div style={{position: 'absolute', left: 14, right: 14, bottom: 16, height: 80, borderTop: `2px solid ${rgba(C.slate, 0.35)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: FONT, fontSize: 27, fontWeight: 800, color: C.text}}>{cap}</div>
    </div>
  </In>
);
export const S0102: React.FC = () => {
  const mono = (t: string, s = 34) => <div style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', textAlign: 'center', lineHeight: 1.5}}>{paintLean(t)}</div>;
  return (
    <>
      <H at={0}>Five difficulties</H>
      <Plate k="mod" x={100} cap="modular arithmetic">{mono('ZMod 3329', 40)}</Plate>
      <Plate k="bits" x={444} cap="bit tricks"><div>{mono('x &&& 0xFFFF')}{mono('x >>> 16')}</div></Plate>
      <Plate k="arr" x={788} cap="fixed-size arrays">{mono('Array U32 256', 32)}</Plate>
      <Plate k="inline" x={1132} cap="long inline code"><div>{Array.from({length: 7}, (_, i) => <div key={i} style={{fontFamily: monoStack(MONO), fontSize: 24, whiteSpace: 'pre', lineHeight: 1.45, opacity: 0.55 + 0.06 * i}}>{paintLean(`let i${i + 1} ← …`)}</div>)}</div></Plate>
      <Plate k="std" x={1476} cap="meaning in a standard">
        <div style={{position: 'relative', width: 200, height: 250}}>
          {[0, 1, 2, 3, 4, 5].map(i => <div key={i} style={{position: 'absolute', left: i * 6, top: i * 6, width: 170, height: 220, borderRadius: 6, background: '#e9e3d2', border: '1px solid #b9b09a', boxShadow: '0 4px 10px rgba(0,0,0,0.3)'}} />)}
          <div style={{position: 'absolute', left: 50, top: 60, width: 150, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#1a1f36', lineHeight: 1.2}}>FIPS 203</div>
        </div>
      </Plate>
    </>
  );
};

// ================================================================ S0201 q = 3329 (3328 points evolve into 13 ranks of 256)
const FX0 = 640, FY0 = 330, DX = 4.55, DY = 22;
const pts = Array.from({length: QM1}, (_, k) => ({r: Math.floor(k / PER_RANK), c: k % PER_RANK, sx: FX0 + rnd('x' + k) * 1170, sy: FY0 - 20 + rnd('y' + k) * 320}));
const EX_ROW = Array.from({length: 8}, (_, i) => Math.floor(rnd('v' + i) * q));
export const S0201: React.FC = () => {
  const S = useS();
  const sc = S.lin('qm1', 14);                // scattered points appear
  const ev = S.on('qm1', 20) ? S.ease('qm1', 60, 20) : 0;   // evolve into formation
  const det = S.ease('poly', 26);              // one rank detaches
  const faint = 1 - 0.75 * det;
  const formation = (
    <svg width={1200} height={340}>
      {pts.map((p, k) => <circle key={k} cx={p.c * DX + 4} cy={p.r * DY + 8} r={1.9} fill={p.r === 6 ? QC.q : rgba(C.slate, 0.95)} opacity={p.r === 6 ? 1 - det : faint} />)}
    </svg>
  );
  return (
    <>
      <H at={0}>q = 3329</H>
      <In at="q" x={110} y={330}><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 130, color: QC.q, lineHeight: 1}}>3329</div><T s={34} w={700} c={C.dim} style={{marginTop: 6}}>a prime</T></In>
      <In at="qm1" x={110} y={560}><div style={{fontFamily: monoStack(MONO), fontSize: 44, whiteSpace: 'pre', color: C.text}}>q − 1 = {fmt(QM1)}</div></In>
      <In at="form" x={110} y={630}><div style={{fontFamily: monoStack(MONO), fontSize: 44, whiteSpace: 'pre', color: C.text}}>      = 2<sup>8</sup> · 13</div><T s={26} c={C.dim} w={600} style={{marginTop: 6}}>13 ranks of 256</T></In>
      {/* scattered points, fading as the formation evolves in */}
      {sc > 0 && ev < 1 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: sc * (1 - ev)}}>
          {pts.map((p, k) => <circle key={k} cx={lerp(p.sx, FX0 + p.c * DX + 4, ev * 0.4)} cy={lerp(p.sy, FY0 + p.r * DY + 8, ev * 0.4)} r={1.9} fill={rgba(C.slate, 0.8)} />)}
        </svg>
      ) : null}
      {ev > 0 ? (
        <div style={{position: 'absolute', left: FX0, top: FY0, transform: `translateY(0px)`}}>
          <Fx w={1200} h={300} effects={ev < 1 ? [evolve({progress: ev, direction: 'left', feather: 0.15} as any)] : []}>{formation}</Fx>
        </div>
      ) : null}
      <In at="ntt" x={FX0} y={660} w={1180}><T s={30} w={600} c={C.dim}>256 divides q − 1: fast multiplication by a number-theoretic transform</T></In>
      {/* one rank detached: a polynomial is 256 numbers mod q */}
      {det > 0 ? (
        <>
          <div style={{position: 'absolute', left: FX0, top: lerp(FY0 + 6 * DY, 790, det), width: 1170, height: 26, opacity: det, display: 'flex', gap: 0.6}}>
            {Array.from({length: PER_RANK}, (_, i) => <div key={i} style={{flex: 1, height: 26, background: rgba(QC.q, 0.5), borderRight: i % 32 === 31 ? `2px solid ${C.bg}` : undefined}} />)}
          </div>
          <div style={{position: 'absolute', left: FX0, top: 840, opacity: S.lin('poly', 12, 18), display: 'flex', gap: 10, alignItems: 'center'}}>
            {EX_ROW.map((v, i) => <div key={i} style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, background: P.panel, border: `2px solid ${rgba(QC.q, 0.6)}`, borderRadius: 8, padding: '4px 10px'}}>{v}</div>)}
            <div style={{fontFamily: MONO, fontSize: 28, color: C.dim}}>… 256 numbers, each below 3329</div>
          </div>
          <Illus x={FX0} y={900} o={S.lin('poly', 12, 18)} />
        </>
      ) : null}
    </>
  );
};
