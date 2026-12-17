// Chapters 7 and 8: Making it precise; Close (S0701–S0801).
import React from 'react';
import {sphere} from '@remotion/effects/sphere';
import {lut} from '@remotion/effects/lut';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Chip, interpolate, CL} from '../kit';
import {DATA, DictCard, Slot, MiniCard, HsLine, Hs, Fx, Illus, Lab, Bool, lerp, clamp01, charW} from '../motifs';

const V = DATA.value;
const KWS = /\b(over|inst|let|in)\b/g;
/** Formula text: x_{sub} becomes a subscript, the keywords over / inst / let / in are bold violet. */
const F: React.FC<{t: string; c?: string}> = ({t, c = C.text}) => {
  const parts = t.split(/(_\{[^}]*\})/);
  return (
    <span style={{color: c}}>
      {parts.map((p, i) => {
        if (p.startsWith('_{')) return <sub key={i} style={{fontSize: '0.62em', verticalAlign: '-0.25em'}}>{p.slice(2, -1)}</sub>;
        const out: React.ReactNode[] = []; let last = 0; let m: RegExpExecArray | null; KWS.lastIndex = 0;
        while ((m = KWS.exec(p))) { out.push(p.slice(last, m.index)); out.push(<b key={m.index} style={{color: C.violet}}>{m[0]}</b>); last = m.index + m[0].length; }
        out.push(p.slice(last));
        return <React.Fragment key={i}>{out}</React.Fragment>;
      })}
    </span>
  );
};
const FLine: React.FC<{t: string; s?: number; c?: string; style?: React.CSSProperties}> = ({t, s = 28, c, style}) => (
  <div style={{fontFamily: MONO, fontSize: s, fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.45, ...style}}><F t={t} c={c} /></div>
);
/** An inference rule: premises stacked over a bar, the name at the left, a side condition at the right. */
const Rule: React.FC<{x: number; y: number; w: number; name: string; prem: string[]; concl: string; side?: string; s?: number; o?: number; color?: string; children?: React.ReactNode}> = ({x, y, w, name, prem, concl, side, s = 22, o = 1, color = C.blue, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: s * 4.2, fontFamily: FONT, fontSize: s * 1.05, fontWeight: 800, color, letterSpacing: 1}}>{name}</div>
      <div style={{flex: 1}}>
        {prem.map((p, i) => <FLine key={i} t={p} s={s} />)}
        <div style={{height: 3, background: color, borderRadius: 2, margin: '6px 0'}} />
        <FLine t={concl} s={s} />
      </div>
    </div>
    {side ? <div style={{position: 'absolute', right: 0, top: -s * 1.4, fontFamily: MONO, fontSize: s * 0.85, color: C.dim}}><F t={side} c={C.dim} /></div> : null}
    {children}
  </div>
);

// ================================================================ S0701 A small language
const GRAMMAR = [
  ['e', '::=', 'x  |  e0 e1  |  λx.e  |  let x = e0 in e1'],
  ['', '|', 'over x :: σ in e'],
  ['', '|', 'inst x :: σ = e0 in e1'],
  ['τ', '::=', '(τ → τ\')  |  α  |  χ(τ1 … τn)'],
  ['ρ', '::=', '(x :: τ). ρ  |  τ'],
  ['σ', '::=', '∀α. σ  |  ρ'],
];
const EQPROG = `over eq :: ∀α. Eq α in
inst eq :: Eq Int = eqInt in
inst eq :: Eq Char = eqChar in
inst eq :: ∀α.∀β.(eq :: Eq α).(eq :: Eq β).Eq (α,β)
        = λp.λq. eq (fst p) (fst q) ∧ eq (snd p) (snd q) in
eq (1,'a') (2,'b')`;
export const S0701: React.FC = () => {
  const S = useS();
  const pr = S.ease('pred', 20);
  const pure = S.ease('pure', 14) * (1 - S.ease('controls', 14));
  const rowO = (i: number) => (i === 4 ? pr : i === 1 ? S.ease('over', 14) : i === 2 ? S.ease('inst', 14) : S.ease('grammar', 14, i * 5));
  return (
    <>
      <H color={C.blue}>A small language</H>
      <div style={{position: 'absolute', left: 100, top: 250, width: 860, boxSizing: 'border-box', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.45)}`, padding: '18px 26px', opacity: S.lin('grammar', 10)}}>
        {GRAMMAR.map(([a, b, c], i) => (
          <div key={i} style={{display: 'flex', fontFamily: MONO, fontSize: 28, fontWeight: 600, lineHeight: 1.55, opacity: rowO(i), transform: i === 4 ? `translateY(${(1 - pr) * 24}px)` : undefined, background: i === 4 && pr > 0 ? rgba(C.gold, 0.1 * pr) : undefined}}>
            <span style={{width: 40, color: i === 4 ? C.gold : C.text}}>{a}</span><span style={{width: 70, color: C.dim}}>{b}</span><F t={c} c={i === 1 || i === 2 ? C.violet : C.text} />
          </div>
        ))}
      </div>
      <In at="pred" d={12} x={100} y={630} w={860} from="up">
        <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
          <FLine t="member :: ∀α.(eq :: Eq α).[α] → α → Bool" s={28} />
          <div style={{fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 28, color: C.slate}}>eq must have an instance at type Eq α</div>
        </div>
      </In>
      {/* the judgement as two tracks: the type above, the translation below */}
      {S.on('judge') ? (
        <div style={{position: 'absolute', left: 1040, top: 260, opacity: S.lin('judge', 12)}}>
          <div style={{width: 760, height: 96, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), display: 'flex', alignItems: 'center', paddingLeft: 30, fontFamily: MONO, fontSize: 46, fontWeight: 700}}>A ⊢ e :: σ<span style={{marginLeft: 'auto', marginRight: 22, fontFamily: FONT, fontSize: 22, color: C.blue}}>type</span></div>
          <div style={{width: 760, height: 96, marginTop: 14, boxSizing: 'border-box', borderRadius: 16, border: `3px ${pure > 0.5 ? 'dashed' : 'solid'} ${C.teal}`, background: rgba(C.teal, 0.12 * (1 - pure)), display: 'flex', alignItems: 'center', paddingLeft: 30, fontFamily: MONO, fontSize: 46, fontWeight: 700, color: C.teal}}>
            <span style={{opacity: 1 - 0.85 * pure}}>\ ē</span><span style={{marginLeft: 'auto', marginRight: 22, fontFamily: FONT, fontSize: 22, opacity: 1 - 0.6 * pure}}>translation</span>
          </div>
          <div style={{marginTop: 14, fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 26, color: C.slate}}>under A, e has type σ and translates to ē</div>
          {S.on('controls') ? <div style={{marginTop: 8, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.teal, opacity: S.lin('controls', 10)}}>the typing controls the translation</div> : null}
        </div>
      ) : null}
      <In at="prog" x={1000} y={600} w={830} from="up">
        <div style={{boxSizing: 'border-box', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.violet, 0.5)}`, padding: '14px 20px'}}>
          {EQPROG.split('\n').map((l, i) => <FLine key={i} t={l} s={21} />)}
        </div>
      </In>
    </>
  );
};

// ================================================================ S0702 The rules
const R = {
  PRED: {prem: ['A, (x :: τ \\ x_{τ}) ⊢ e :: ρ \\ ē'], concl: 'A ⊢ e :: (x :: τ). ρ \\ (λx_{τ}. ē)', side: '(x ::_{o} σ) ∈ A'},
  REL: {prem: ['A ⊢ e :: (x :: τ). ρ \\ ē', 'A ⊢ x :: τ \\ ē\''], concl: 'A ⊢ e :: ρ \\ (ē ē\')', side: '(x ::_{o} σ) ∈ A'},
  OVER: {prem: ['A_{x}, (x ::_{o} σ) ⊢ e :: τ \\ ē'], concl: 'A ⊢ (over x :: σ in e) :: τ \\ ē'},
  INST: {prem: ['A, (x ::_{i} σ\' \\ x_{σ\'}) ⊢ e\' :: σ\' \\ ē\'', 'A, (x ::_{i} σ\' \\ x_{σ\'}) ⊢ e :: τ \\ ē'], concl: 'A ⊢ (inst x :: σ\' = e\' in e) :: τ \\ (let x_{σ\'} = ē\' in ē)', side: '(x ::_{o} σ) ∈ A'},
  GEN: {prem: ['A ⊢ e :: σ \\ ē', 'α not free in A'], concl: 'A ⊢ e :: ∀α. σ \\ ē'},
  SPEC: {prem: ['A ⊢ e :: ∀α. σ \\ ē'], concl: 'A ⊢ e :: [α \\ τ]σ \\ ē'},
};
const PAIRTR = [
  'let eq_{Int} = eqInt in',
  'let eq_{Char} = eqChar in',
  'let eq_{pair} = λeq_{a}.λeq_{b}.λp.λq.',
  '      eq_{a} (fst p) (fst q) ∧ eq_{b} (snd p) (snd q) in',
  'eq_{pair} eq_{Int} eq_{Char} (1,\'a\') (2,\'b\')',
];
export const S0702: React.FC = () => {
  const S = useS();
  const dmDim = S.ease('dm', 14, 40);
  const pr = S.ease('new', 14) * (1 - S.ease('oi', 12));
  const oi = S.ease('oi', 14) * (1 - S.ease('mirror', 12));
  const mir = S.ease('mirror', 16) * (1 - S.ease('pair', 12));
  const pa = S.at('pair');
  const val = S.ease('valid', 16);
  return (
    <>
      <H color={C.blue}>The rules</H>
      <In at="dm" x={100} y={240} w={1720} from="fade">
        <div style={{display: 'flex', gap: 14, alignItems: 'center', opacity: 1 - 0.6 * dmDim}}>
          <Lab x={0} y={0} s={22} style={{position: 'relative', marginRight: 10}}>Damas and Milner, with translations:</Lab>
          {['TAUT', 'TAUT', 'SPEC', 'GEN', 'COMB', 'ABS', 'LET'].map((t, i) => <Chip key={i} color={C.slate} size={22}>{t}</Chip>)}
        </div>
      </In>
      {pr > 0 ? (
        <>
          <Rule x={100} y={380} w={830} name="PRED" {...R.PRED} s={24} o={pr} color={C.gold} />
          <Rule x={1000} y={380} w={820} name="REL" {...R.REL} s={24} o={pr} color={C.gold} />
          <Lab x={220} y={540} s={24} c={C.gold} o={pr}>adds a predicate: translation is a λ over a dictionary</Lab>
          <Lab x={1120} y={580} s={24} c={C.gold} o={pr}>removes one: translation applies a dictionary</Lab>
        </>
      ) : null}
      {oi > 0 ? (
        <>
          <Rule x={100} y={380} w={830} name="OVER" {...R.OVER} s={22} o={oi} color={C.violet} />
          <Rule x={100} y={560} w={1500} name="INST" {...R.INST} s={22} o={oi} color={C.violet} />
        </>
      ) : null}
      {/* PRED and REL mirror GEN and SPEC */}
      {mir > 0 ? (
        <div style={{opacity: mir}}>
          <Lab x={100} y={330} s={26} c={C.teal}>introduce</Lab>
          <Lab x={1000} y={330} s={26} c={C.amber}>eliminate</Lab>
          <Rule x={130} y={400} w={800} name="GEN" {...R.GEN} s={21} color={C.slate} />
          <Rule x={130} y={580} w={800} name="PRED" {...R.PRED} s={21} color={C.gold}>
            <div style={{position: 'absolute', left: 120, top: 120, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.gold}}>λ over a dictionary</div>
          </Rule>
          <Rule x={1030} y={400} w={790} name="SPEC" {...R.SPEC} s={21} color={C.slate} />
          <Rule x={1030} y={580} w={790} name="REL" {...R.REL} s={21} color={C.gold}>
            <MiniCard x={500} y={150} w={200} h={46} s={22} name="dictionary" color={C.gold} />
          </Rule>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
            {[100, 1000].map(x => <path key={x} d={`M${x + 16},${400} L${x},${400} L${x},${760} L${x + 16},${760}`} fill="none" stroke={x === 100 ? C.teal : C.amber} strokeWidth={4} />)}
          </svg>
          <Lab x={100} y={820} w={1720} s={26} c={C.text}>no translation contains over or inst: translations are plain Hindley Milner</Lab>
        </div>
      ) : null}
      {/* the pair example, assembled term by term */}
      {S.on('pair') ? (
        <div style={{position: 'absolute', left: 100, top: 320, opacity: S.lin('pair', 10)}}>
          <Lab x={0} y={-6} s={22}>the pair example, translated</Lab>
          <div style={{marginTop: 30}}>
            {PAIRTR.map((l, i) => <div key={i} style={{opacity: S.ease(pa, 12, 6 + i * 14)}}><FLine t={l} s={28} /></div>)}
          </div>
          {S.on(pa, 80) ? <div style={{position: 'absolute', left: charW(28) * 40, top: 30 + 4 * 28 * 1.45, opacity: S.lin(pa, 10, 80)}}><div style={{position: 'relative'}}><Bool x={0} y={0} v={V['formal pair']} s={28} /></div></div> : null}
        </div>
      ) : null}
      {/* valid assumptions: no two instances may overlap */}
      {val > 0 ? (
        <div style={{position: 'absolute', left: 1080, top: 640, opacity: val}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 520, height: 260, borderRadius: 20, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.08)}}>
            <div style={{position: 'absolute', left: 20, top: 14, fontFamily: MONO, fontSize: 28, fontWeight: 700}}>eq at Eq (α, β)</div>
          </div>
          <div style={{position: 'absolute', left: 280, top: 110, width: 420, height: 200, borderRadius: 20, border: `3px solid ${C.red}`, background: rgba(C.red, 0.12 + 0.1 * S.ease('valid', 14, 20)), opacity: S.ease('valid', 14, 10)}}>
            <div style={{position: 'absolute', right: 20, bottom: 14, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.red}}>eq at Eq (Char, γ)</div>
          </div>
          <div style={{position: 'absolute', left: -360, top: 250, whiteSpace: 'nowrap', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.red, opacity: S.ease('valid', 12, 30)}}>overlap: invalid</div>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0703 Principal types
export const S0703: React.FC = () => {
  const S = useS();
  const cl = S.at('clash');
  const gl = S.at('global'), op = S.at('open');
  const glob = S.ease(gl, 40);
  const fade = 1 - S.ease(gl, 14);
  const rot = (Math.min(S.f, op) - gl) * 1.2;   // the bubble turns until "left open", then stops
  const A = (DATA.principal.EqInt as string).split(' '), B = (DATA.principal.EqChar as string).split(' ');
  const clash = S.ease(cl, 12, 40);
  const SP = 840, CX = 960, CY = 640;
  const tex = Array.from({length: 14}, (_, i) => (i % 3 === 0 ? 'over eq :: ∀α. Eq α' : i % 3 === 1 ? 'inst eq :: Eq Int' : 'inst eq :: Eq Char'));
  return (
    <>
      <H color={C.blue}>Principal types</H>
      <div style={{opacity: fade}}>
        <In at="principal" x={660} y={260} w={600} from="fade">
          <div style={{textAlign: 'center'}}><FLine t="eq :: ∀α. Eq α" s={44} /></div>
        </In>
        <Svg>
          <Arrow x1={900} y1={330} x2={760} y2={420} at="principal" d={20} color={C.slate} w={4} head={false} />
          <Arrow x1={1020} y1={330} x2={1160} y2={420} at="principal" d={26} color={C.slate} w={4} head={false} />
        </Svg>
        <In at="principal" d={26} x={620} y={424} from="pop"><Chip color={C.blue} size={30} mono>Eq Int</Chip></In>
        <In at="principal" d={32} x={1080} y={424} from="pop"><Chip color={C.amber} size={30} mono>Eq Char</Chip></In>
        <In at="principal" d={40} x={100} y={520} w={1720} from="fade"><Lab x={0} y={0} w={1720} center s={24} style={{position: 'relative'}}>conjectured: without over or inst, every typable expression has a principal type</Lab></In>
        {/* the problematic expression: two types, neither above the other */}
        <In at="clash" x={100} y={600} from="left">
          <div style={{boxSizing: 'border-box', borderRadius: 16, background: '#0d1328', border: `2px solid ${rgba(C.red, 0.5)}`, padding: '12px 22px'}}>
            {['inst eq :: Eq Int = eqInt in', 'inst eq :: Eq Char = eqChar in', 'eq'].map(l => <FLine key={l} t={l} s={26} />)}
          </div>
        </In>
        {S.on('clash') ? [A, B].map((row, r) => (
          <div key={r} style={{position: 'absolute', left: 820, top: 610 + r * 76, display: 'flex', gap: 18, opacity: S.lin(cl, 10, 14 + r * 8)}}>
            <div style={{width: 150, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: r ? C.amber : C.blue}}>{r ? 'Eq Char' : 'Eq Int'}</div>
            {row.map((t, k) => {
              const bad = k === 0 && clash > 0;
              return <div key={k} style={{minWidth: 90, textAlign: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: bad ? C.red : C.text, background: bad ? rgba(C.red, 0.18 * clash) : undefined, borderRadius: 8, padding: '0 6px'}}>{t}</div>;
            })}
          </div>
        )) : null}
        {S.on(cl, 50) ? <div style={{position: 'absolute', left: 820, top: 780, opacity: S.lin(cl, 10, 50)}}>
          <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.red}}>no principal type</div>
          <div style={{fontFamily: MONO, fontSize: 20, color: C.dim}}>unify: {DATA.principal.IntVsChar}</div>
        </div> : null}
      </div>
      {/* global scope: the scope bubble inflates into a sphere around the whole program */}
      {S.on(gl) ? (
        <>
          <div style={{opacity: S.lin(gl, 12) * 0.9}}>
            <Fx x={CX - SP / 2} y={CY - SP / 2} w={SP} h={SP} effects={[sphere({radius: lerp(110, 400, glob), rotationY: rot, rotationX: 12, shading: 0.5})]}>
              <div style={{width: SP, height: SP, background: `linear-gradient(180deg, ${rgba(C.violet, 0.55)}, ${rgba(C.blue, 0.45)})`, padding: 20, boxSizing: 'border-box'}}>
                {tex.map((t, i) => <div key={i} style={{fontFamily: MONO, fontSize: 34, fontWeight: 800, color: rgba('#ffffff', 0.55), whiteSpace: 'nowrap', marginLeft: (i % 2) * 120}}>{t}   {t}</div>)}
              </div>
            </Fx>
          </div>
          <div style={{position: 'absolute', left: CX - 330, top: CY - 120, width: 660, opacity: S.ease(gl, 14, 30), boxSizing: 'border-box', borderRadius: 16, background: rgba('#0d1328', 0.88), border: `2px solid ${rgba(C.violet, 0.7)}`, padding: '14px 22px'}}>
            {['over eq :: ∀α. Eq α in', 'inst eq :: Eq Int = eqInt in', 'inst eq :: Eq Char = eqChar in', '…  the whole program  …'].map(l => <FLine key={l} t={l} s={26} />)}
          </div>
          <Lab x={100} y={300} s={30} c={C.violet} o={S.ease(gl, 14, 40)}>global scope</Lab>
          <Lab x={100} y={345} w={420} s={24} o={S.ease(gl, 14, 48)}>as class and instance declarations have: no declaration in an inner scope</Lab>
          <Lab x={1420} y={900} w={420} s={26} c={C.dim} o={S.ease(op, 14)}>anything less drastic: left open</Lab>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0801 Less ad hoc
const OLD = [
  'class Num a where',
  '  (+), (*) :: a -> a -> a',
  '  negate   :: a -> a',
  '',
  'squares :: Num a, Num b, Num c => (a,b,c) -> (a,b,c)',
  'instance Eq a, Eq b => Eq (a,b) where',
  '  (u,v) == (x,y) = (u == x) & (v == y)',
];
const NEW = [
  'class Num a where',
  '  (+), (-), (*) :: a -> a -> a',
  '  negate, abs, signum :: a -> a',
  '  fromInteger :: Integer -> a',
  'squares :: (Num a, Num b, Num c) => (a,b,c) -> (a,b,c)',
  'instance (Eq a, Eq b) => Eq (a,b) where',
  '  (u,v) == (x,y) = (u == x) && (v == y)',
];
/** A 3D .cube LUT: an aged print grade (warm, low contrast, lifted blacks) blended with identity by k. */
const cube = (k: number) => {
  const N = 9; let s = `LUT_3D_SIZE ${N}\n`;
  for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) {
    const R = r / (N - 1), G = g / (N - 1), B = b / (N - 1);
    const y = 0.3 * R + 0.59 * G + 0.11 * B;
    const old = [0.1 + y * 0.92, 0.07 + y * 0.78, 0.04 + y * 0.55];
    const o = [R, G, B].map((v, i) => Math.min(1, v * (1 - k) + old[i] * k));
    s += `${o[0].toFixed(4)} ${o[1].toFixed(4)} ${o[2].toFixed(4)}\n`;
  }
  return s;
};
export const S0801: React.FC = () => {
  const S = useS();
  const td = S.ease('today', 40);
  const k = Math.round((1 - td) * 8) / 8;   // the grade, in eight steps
  const ln = S.at('line');
  const fadeAll = 1 - S.ease(ln, 16);
  const dock = S.sp('core', 8);
  return (
    <>
      <div style={{opacity: fadeAll}}>
        <H color={C.gold}>Less ad hoc</H>
        <In at="haskell" x={1300} y={150} from="right"><Chip color={C.gold} size={26}>Haskell report, 1990</Chip></In>
        <In at="haskell" x={160} y={240} w={1300} h={460} from="fade">
          <Fx w={1300} h={460} effects={[lut({content: cube(k)})]}>
            <div style={{width: 1300, height: 460, boxSizing: 'border-box', background: '#0d1328', borderRadius: 18, border: `2px solid ${C.slate}`, padding: '22px 30px', position: 'relative'}}>
              {OLD.map((l, i) => {
                const p = S.ease('today', 16, i * 6);
                return (
                  <div key={i} style={{position: 'relative', height: 56}}>
                    <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - p}}><HsLine abs={false} t={l} s={30} /></div>
                    <div style={{position: 'absolute', left: 0, top: 0, opacity: p}}><HsLine abs={false} t={NEW[i]} s={30} /></div>
                  </div>
                );
              })}
            </div>
          </Fx>
        </In>
        <div style={{position: 'absolute', left: 1500, top: 300, opacity: S.lin('haskell', 10)}}>
          <div style={{fontFamily: MONO, fontSize: 64, fontWeight: 800, color: C.amber, opacity: 1 - td}}>1989</div>
          <div style={{fontFamily: MONO, fontSize: 64, fontWeight: 800, color: C.teal, opacity: td, marginTop: -78}}>today</div>
        </div>
        <In at="today" d={40} x={160} y={722} w={1640} from="fade"><T s={24} w={600} c={C.dim}>today: more Num methods, overloaded literals with defaulting, Num no longer under Eq, contexts in parentheses, multi-parameter classes an extension</T></In>
        {/* the core: a class in the type, a dictionary at run time */}
        <In at="core" x={160} y={810} from="fade">
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <HsLine abs={false} t="square 3" s={34} />
            <span style={{fontFamily: MONO, fontSize: 34, color: C.teal, fontWeight: 700}}>--&gt;</span>
            <HsLine abs={false} t="square'" s={34} />
            <div style={{position: 'relative', width: 240, height: 70}}>
              <Slot x={0} y={0} w={240} h={70} lit={dock} />
              {S.on('core', 8) ? <MiniCard x={10} y={lerp(-120, 8, dock)} w={220} h={54} s={24} name="numDInt" /> : null}
            </div>
            <HsLine abs={false} t="3" s={34} />
          </div>
        </In>
      </div>
      {S.on(ln) ? (
        <div style={{position: 'absolute', left: 160, right: 160, top: 400, textAlign: 'center', opacity: S.ease(ln, 20, 8)}}>
          <T s={58} w={800} lh={1.3} center>Put the operations in a <span style={{color: C.gold}}>dictionary</span>, put the class in the <span style={{color: C.violet}}>type</span>, and let the compiler <span style={{color: C.teal}}>pass the dictionary</span>.</T>
        </div>
      ) : null}
    </>
  );
};
