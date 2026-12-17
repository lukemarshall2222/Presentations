// Part 1 scenes, chapters 0 and 1: S0001, S0002, S0101.
import React from 'react';
import {sphere} from '@remotion/effects/sphere';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Chip} from '../kit';
import {GoalView} from '../GoalView';
import {CodePanel, CodeLine, paintLean, paintRust} from '../lean';
import {P, monoStack} from '../palette';
import {Fx, Illus, Lab, Leaflet, lerp, clamp01, charW} from '../motifs';

// ================================================================ S0001 The unfold reflex
// The goal is unfolded, then its parts, then theirs: the panel bulges (sphere, this part's only use).
const UNF = [
  {t: '⊢ s.val.length ≤ Usize.max', k: 'unfold'},
  {t: '⊢ List.length s.val ≤ UScalar.max UScalarTy.Usize', k: 'unfold'},
  {t: '⊢ (match s.val with | [] => 0 | _ :: t => t.length + 1) ≤ …', k: 'deeper'},
  {t: '⊢ … ≤ 2 ^ UScalarTy.Usize.numBits - 1', k: 'deeper'},
  {t: '⊢ … ≤ 2 ^ System.Platform.numBits - 1', k: 'screens'},
  {t: '   UScalarTy.numBits UScalarTy.Usize = System.Platform.numBits', k: 'screens'},
  {t: '   s.property : s.val.length ≤ Usize.max', k: 'screens'},
];
const RED = [1, 3, 5]; // three internal names that change in the regenerated version
export const S0001: React.FC = () => {
  const S = useS();
  const regen = S.ease('regen', 18);
  const ball = S.ease('screens', 26);           // the goal, inflated (sphere)
  const panel = (w: number, fs: number) => (
    <GoalView x={0} y={0} w={w} s={fs} count={false} noGoals={false}
      hyps={[{t: 's : Slice U8'}]}
      goals={[{t: 'Slice.length s ≤ Usize.max', at: 'goal'}]}>
      <div style={{marginTop: 8}}>
        {UNF.map((u, i) => S.on(u.k, i * 4) ? (
          <div key={i} style={{fontFamily: monoStack(MONO), fontSize: fs * 0.82, lineHeight: 1.45, whiteSpace: 'pre', opacity: S.lin(u.k, 10, i * 4),
            color: regen > 0 && RED.includes(i) ? C.red : P.hyp}}>{u.t}</div>
        ) : null)}
      </div>
    </GoalView>
  );
  const BW = 860, BH = 700;
  return (
    <>
      <H at={0} color={C.red}>The unfold reflex</H>
      {ball < 1 ? <div style={{position: 'absolute', left: 330, top: 300, width: 1260, opacity: 1 - ball, transform: `scale(${1 - 0.15 * ball})`, transformOrigin: '50% 30%'}}>{panel(1260, 28)}</div> : null}
      {S.on('screens') ? <Fx x={960 - BW / 2} y={250} w={BW} h={BH} style={{opacity: ball, transform: `scale(${0.6 + 0.4 * S.sp('screens')})`}}
        effects={[sphere({radius: SPH_R, position: [0.5, 0.5], rotationX: 0, rotationY: 0, shading: 0.35})]}>
        <div style={{position: 'absolute', left: 30, top: 150}}>{panel(BW - 60, 22)}</div>
      </Fx> : null}
      {S.on('goal') ? <Illus x={330} y={960} t="illustration: unfolded internals" o={S.lin('goal', 10)} /> : null}
      <In at="regen" x={1500} y={330} from="pop">
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.text, background: rgba(C.panel2, 0.95), border: `2px solid ${rgba(C.amber, 0.8)}`, borderRadius: 12, padding: '8px 16px', whiteSpace: 'nowrap'}}>
          Lean <span style={{color: C.dim}}>v1</span> → <span style={{color: C.amber}}>v2</span>
        </div>
      </In>
    </>
  );
};
const SPH_R = 345;

// ================================================================ S0002 Title and road map
const ink = '#1a2140';
export const PanelBody: React.FC<{t: string; glyph: React.ReactNode; lit: number}> = ({t, glyph, lit}) => (
  <div style={{position: 'absolute', inset: 0, padding: '40px 34px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30, opacity: 0.35 + 0.65 * lit}}>
    <div style={{fontFamily: FONT, fontSize: 46, fontWeight: 800, color: ink}}>{t}</div>
    <div style={{width: 180, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{glyph}</div>
  </div>
);
export const PencilGlyph = () => (
  <svg width={180} height={180}><path d="M20 140 C 60 90, 100 150, 160 60" stroke="#3a4a8a" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="2 14" /><path d="M150 40 l20 20 l-70 70 l-26 6 l6 -26 z" fill="#ffcf5c" stroke={ink} strokeWidth={4} /></svg>
);
export const SearchGlyph = () => (
  <svg width={180} height={180}><rect x={10} y={60} width={160} height={56} rx={28} fill="#fff" stroke="#3a4a8a" strokeWidth={6} /><circle cx={44} cy={88} r={14} fill="none" stroke={ink} strokeWidth={5} /><line x1={54} y1={98} x2={66} y2={110} stroke={ink} strokeWidth={5} strokeLinecap="round" /><line x1={80} y1={88} x2={150} y2={88} stroke="#9aa3c4" strokeWidth={6} strokeLinecap="round" /></svg>
);
export const ClockGlyph = () => (
  <svg width={180} height={180}><circle cx={90} cy={90} r={70} fill="#fff" stroke="#3a4a8a" strokeWidth={7} /><line x1={90} y1={90} x2={90} y2={42} stroke={ink} strokeWidth={7} strokeLinecap="round" /><line x1={90} y1={90} x2={126} y2={104} stroke={ink} strokeWidth={6} strokeLinecap="round" /><circle cx={90} cy={90} r={6} fill={ink} /></svg>
);
export const LeafletCover: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, padding: '56px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
    <div style={{fontFamily: FONT, fontSize: 64, fontWeight: 800, lineHeight: 1.02, color: ink}}>Before You<br /><span style={{color: '#2f8f86'}}>Unfold</span></div>
    <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: '#4a5378'}}>Habits for proofs about Aeneas code</div>
  </div>
);
export const S0002: React.FC = () => {
  const S = useS();
  const open = S.ease('map', 26);
  const park = 0; // stays centred within this slide
  const lit = (k: string) => S.on(k) ? 0.4 + 0.6 * S.ease(k, 12) : open > 0.9 ? 0.4 : 0;
  const PW = 420, PH = 560;
  return (
    <>
      <In at="title" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 0, width: 1920, top: 150, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim, letterSpacing: 3, textTransform: 'uppercase', whiteSpace: 'nowrap', opacity: 1 - S.ease('map', 20)}}>Habits for proofs about Aeneas code</div>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 140, textAlign: 'center', fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.text, whiteSpace: 'nowrap', opacity: S.ease('map', 20)}}>Before You <span style={{color: C.teal}}>Unfold</span></div>
      </In>
      <Leaflet x={960 - 1.5 * PW} y={260 + park} w={PW} h={PH} open={open}
        cover={<LeafletCover />}
        panels={[
          <PanelBody key="b" t="before" glyph={<PencilGlyph />} lit={lit('before')} />,
          <PanelBody key="d" t="during" glyph={<SearchGlyph />} lit={lit('during')} />,
          <PanelBody key="a" t="after" glyph={<ClockGlyph />} lit={lit('after')} />,
        ]} />
    </>
  );
};

// ================================================================ S0101 Thirty seconds of Aeneas
const RUST = 'pub fn mul2_add1(x: u32) -> u32 {\n    (x + x) + 1\n}';
const LEAN = 'def mul2_add1 (x : Std.U32) : Result Std.U32 := do\n  let i ← x + x\n  i + 1#u32';
const SPEC = 'mul2_add1 x ⦃ r => r.val = 2 * x.val + 1 ⦄';
export const S0101: React.FC = () => {
  const S = useS();
  const s = 34, cw = charW(s), X = 260;
  const RY = 280, LY = 560, SY = 860;
  const TB = s * 0.78 * 1.22 + s * 0.6 + 1; // title bar height
  const lineY = (y0: number, i: number) => y0 + 2 + TB + s * 0.45 + (i + 0.5) * s * 1.4; // body line centre in a titled CodePanel
  const colX = (c: number) => X + 2 + 6 + s * 0.9 + (c + 0.5) * cw;
  const tie = S.ease('lean', 26, 10);
  const ties = [
    {a: [colX(7), lineY(RY, 1) + s * 0.55], b: [colX(12), lineY(LY, 1) - s * 0.55], c: C.teal},    // x + x
    {a: [colX(13), lineY(RY, 1) + s * 0.55], b: [colX(6), lineY(LY, 2) - s * 0.55], c: C.teal},    // + 1
    {a: [colX(28), lineY(RY, 0) + s * 0.55], b: [colX(39), lineY(LY, 0) - s * 0.55], c: C.slate},  // return type
  ];
  const tick = S.on('step') ? (S.on('step', 22) ? 2 : 1) : 0;
  return (
    <>
      <H at={0}>Thirty seconds of Aeneas</H>
      <In at="rust" x={0} y={0} from="fade"><CodePanel x={X} y={RY} w={1100} s={s} lang="rust" title="Rust" code={RUST} /></In>
      <In at="lean" x={0} y={0} from="up"><CodePanel x={X} y={LY} w={1100} s={s} title="Lean, generated by Aeneas" code={LEAN}
        hl={tick === 1 ? [{at: 'step', a: 2, b: 2, c: C.teal}] : tick === 2 ? [{at: 'step', a: 3, b: 3, c: C.teal}] : []} /></In>
      {tie > 0 ? <Svg>
        {ties.map((t, i) => <line key={i} x1={t.a[0]} y1={t.a[1]} x2={lerp(t.a[0], t.b[0], tie)} y2={lerp(t.a[1], t.b[1], tie)} stroke={rgba(t.c, S.on('spec') ? 0.3 : 0.95)} strokeWidth={4} strokeDasharray="8 6" />)}
      </Svg> : null}
      <In at="lean" d={12} x={1390} y={LY + 110}><Chip color={C.amber} size={24}>each ← can fail</Chip></In>
      <In at="spec" x={X} y={SY}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>spec</div>
          <div style={{fontFamily: monoStack(MONO), fontSize: 36, whiteSpace: 'pre', background: P.panel, border: `2px solid ${rgba(P.spec, 0.55)}`, borderRadius: 14, padding: '10px 22px'}}>{paintLean(SPEC)}</div>
          <Illus rel t="for example" />
        </div>
      </In>
      {S.on('step') ? <div style={{position: 'absolute', left: X - 50, top: lineY(LY, tick) - s * 0.7, fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.teal, opacity: S.lin('step', 8)}}>▸</div> : null}
    </>
  );
};
