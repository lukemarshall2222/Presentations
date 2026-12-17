// Chapters 4 and 5: what a call leaves behind; facts from types and lemmas.
import React from 'react';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {colorCorrection} from '@remotion/effects/color-correction';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx, GoalChip, type Status} from '../series';
import {Code4, At, Txt, Head, Thread, lerp, clamp01, codeLineY, SEC, W} from '../p4';
import {Y, REC} from '../model';

// ---------------------------------------------------------------- S0401 Pause: two subgoals, two blank chips
const G1 = `let f (x:int) : int
  requires { x > 7 }
  = x-1
let g1 (y:int) =
  let _ = f y in
  assert { y > 0 }`;
const G2 = `let f (x:int) : int
  requires { x > 7 }
  = x-1
let g2 (y:int) =
  let _ = [@vc:keep_precondition] f y in
  assert { y > 0 }`;
const SubCard: React.FC<{label: string; f: string; status: Status; from?: Status; at?: string; w?: number; children?: React.ReactNode}> = ({label, f, status, from, at, w = 760, children}) => (
  <div style={{width: w, boxSizing: 'border-box', borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${C.line}`, padding: '16px 24px', color: C.text}}>
    <Txt s={26} c={C.dim} style={{marginBottom: 10}}>{label}</Txt>
    <GoalChip name={f} status={status} from={from} at={at} size={36} />
    {children}
  </div>
);
export const S0401: React.FC = () => (
  <>
    <Head c={SEC[3]}>What a call leaves behind</Head>
    <At x={90} y={260} w={780}><Code4 code={G1} size={30} tag="copied from the source" w={780} hl={[5, 6]} hlColor={C.slate} /></At>
    <At at="two" x={1000} y={340} w={760}><SubCard label="subgoal 1 · precondition of the call to f" f="y > 7" status="pending" /></At>
    <At at="two" d={8} x={1000} y={540} w={760}><SubCard label="subgoal 2 · the assertion" f="y > 0" status="pending" /></At>
    <At at="two" d={16} x={1000} y={760} w={760}><Txt s={44} w={700} center>Which can be proved?</Txt></At>
    <Ring x={1740} y={170} />
  </>
);

// ---------------------------------------------------------------- S0402 Neither, then one: a fact that fades, then stays
export const S0402: React.FC = () => {
  const S = useS();
  const keep = S.on('keep');
  const fade = S.ease('nothing', 40, 6) * (1 - S.ease('keep', 30, 4));
  const blurTop = 26 * clamp01(fade * 1.6), blurBot = 26 * clamp01(fade * 2 - 0.6);
  const m5 = S.on('m5', 10);
  const follows = S.on('follows', 12);
  const COL = {x: 880, y: 250, w: 300};
  return (
    <>
      <Head c={SEC[3]}>Neither, then one</Head>
      <At x={70} y={260} w={790}><Code4 code={keep ? G2 : G1} size={27} tag="copied from the source" w={790} hl={keep ? [5] : [5, 6]} hlColor={keep ? C.amber : C.slate} /></At>
      {/* the context column */}
      <div style={{position: 'absolute', left: COL.x, top: COL.y, width: COL.w, height: 430, borderRadius: 18, border: `2px dashed ${rgba(C.slate, 0.6)}`, background: rgba(C.panel, 0.5), color: C.text}}>
        <Txt s={26} w={700} c={C.slate} center style={{marginTop: 16}}>known after the call</Txt>
      </div>
      {S.on('nothing') ? (
        <Fx x={COL.x + 10} y={COL.y + 100} w={COL.w - 20} h={90} effects={fade > 0.01 ? [linearProgressiveBlur({start: [0.5, 0], end: [0.5, 1], startBlur: blurTop, endBlur: blurBot})] : []}>
          <div style={{width: COL.w - 20, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: keep ? W.proved : C.text}}>y {'>'} 7</div>
        </Fx>
      ) : null}
      <At at="nothing" d={10} out="keep" x={COL.x + 16} y={COL.y + 220} w={COL.w - 32}><Txt s={24} c={C.dim} i center>“the code after the call isn't told”</Txt></At>
      <At at="keep" d={20} x={COL.x + 16} y={COL.y + 220} w={COL.w - 32}><Txt s={24} c={W.proved} i center>kept by keep_precondition</Txt></At>
      {/* the probe */}
      <At at="m5" x={1210} y={232}><span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 30, padding: '4px 18px'}}>try y = −5</span></At>
      <At x={1210} y={300} w={630}>
        <SubCard w={630} label="precondition of f" f="y > 7" status={m5 ? 'invalid' : 'pending'}>
          {S.on('m5') ? <div style={{fontFamily: MONO, fontSize: 30, color: W.invalid, marginTop: 10, opacity: S.lin('m5', 10, 6)}}>{`${'−' + -Y} > 7  false`}</div> : null}
        </SubCard>
      </At>
      <At x={1210} y={540} w={630}>
        <SubCard w={630} label="the assertion" f="y > 0" status={follows ? 'proved' : m5 ? 'invalid' : 'pending'}>
          {S.on('m5') && !follows ? <div style={{fontFamily: MONO, fontSize: 30, color: W.invalid, marginTop: 10, opacity: S.lin('m5', 10, 6)}}>{`${'−' + -Y} > 0  false`}</div> : null}
          {follows ? <div style={{fontFamily: MONO, fontSize: 30, color: W.proved, marginTop: 10}}>y {'>'} 7 ⇒ y {'>'} 0</div> : null}
        </SubCard>
      </At>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <Thread x1={COL.x + COL.w - 20} y1={COL.y + 145} x2={1206} y2={640} p={S.ease('follows', 16)} c={W.proved} w={5} bend={-30} />
      </svg>
      <At at="still" x={1210} y={780} w={630}>
        <Txt s={28} c={W.invalid} w={700}>The precondition is still unproved here.</Txt>
        <Txt s={26} c={C.dim}>g2 needs its own requires to pass it to its callers.</Txt>
      </At>
    </>
  );
};

// ---------------------------------------------------------------- S0501 Type invariants: knocked off balance, corrected
const TYPE_T = `type t = { mutable a: int; b: bool }
  invariant { b = true -> a >= 0 }
  by { a = 42; b = true }`;
const FN_F = `let f (x: t) = x.a <- x.a - 1; x.a <- 0`;
const Gate: React.FC<{x: number; y: number; h: number; label: string; lit?: number; c?: string}> = ({x, y, h, label, lit = 0, c = C.slate}) => (
  <>
    <div style={{position: 'absolute', left: x - 5, top: y, width: 10, height: h, borderRadius: 5, background: lit ? W.proved : c, boxShadow: lit ? `0 0 ${24 * lit}px ${rgba(W.proved, 0.8)}` : undefined}} />
    <div style={{position: 'absolute', left: x - 90, top: y - 40, width: 180, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: c}}>{label}</div>
  </>
);
const RecBox: React.FC<{a: number; b: boolean; w?: number; bad?: boolean}> = ({a, b, w = 200, bad}) => (
  <div style={{width: w, height: 120, boxSizing: 'border-box', borderRadius: 16, background: `linear-gradient(180deg, ${rgba(C.teal, 0.35)}, ${rgba(C.blue, 0.3)})`, border: `3px solid ${C.teal}`,
    display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: 22, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>
    <div style={{color: bad ? C.gold : C.text}}>a = {a < 0 ? '−' + -a : a}</div>
    <div style={{color: C.text}}>b = {String(b)}</div>
  </div>
);
export const S0501: React.FC = () => {
  const S = useS();
  const enter = S.ease('way', 26);
  const exit = S.ease('ret', 30, 22);
  const bx = lerp(lerp(840, 1030, enter), 1380, exit);
  const broke = S.on('brk', 10) && !S.on('ret', 12);
  const off = S.ease('brk', 20, 10) * (1 - S.ease('ret', 22, 10));
  const a = S.on('ret', 12) ? REC.a2 : S.on('brk', 10) ? REC.a1 : REC.a0;
  const drop = S.ease('built', 26);
  const wit = S.ease('wit', 24, 8);
  return (
    <>
      <Head c={SEC[4]}>Type invariants</Head>
      <At x={70} y={240} w={800}><Code4 code={TYPE_T} size={27} tag="copied from the source" w={800} show={S.on('wit') ? 1 : 2 / 3} hl={S.on('wit') ? [3] : [2]} hlColor={S.on('wit') ? C.gold : C.slate} /></At>
      <At x={70} y={470} w={800}><Code4 code={FN_F} size={27} tag="copied from the source" w={800} hl={S.on('brk') ? [1] : []} hlColor={broke ? W.invalid : W.proved} /></At>
      <At at="brk" d={8} out="ret" od={0} x={70} y={600} w={800}><Txt s={28} c={W.invalid} w={700}>after x.a {'<-'} x.a - 1: a = −1, b = true · invariant broken</Txt></At>
      <At at="ret" d={14} x={70} y={600} w={800}><Txt s={28} c={W.proved} w={700}>after x.a {'<-'} 0: a = 0 · restored before the exit check</Txt></At>
      <At at="ret" d={30} x={70} y={660} w={800}><Txt s={26} c={C.dim}>also checked before x is handed to another function</Txt></At>
      {/* the lane through f */}
      <At at="way" x={0} y={0} rise={0}>
        <Gate x={930} y={320} h={180} label="assumed" />
        <Gate x={1330} y={320} h={180} label="checked" lit={S.ease('ret', 10, 46) * (1 - S.ease('ret', 10, 80))} />
        <div style={{position: 'absolute', left: 945, top: 506, width: 370, textAlign: 'center', fontFamily: MONO, fontSize: 26, color: C.dim}}>inside f</div>
      </At>
      {S.on('way') ? (
        <Fx x={bx} y={350} w={210} h={124} style={{opacity: S.lin('way', 10), transform: `rotate(${-7 * off}deg)`}}
          effects={off > 0.01 ? [colorCorrection({temperature: 1 * off, tint: 1 * off, saturation: 1 + 1.2 * off, contrast: 1 + 0.3 * off})] : []}>
          <RecBox a={a} b={REC.b} bad={broke} />
        </Fx>
      ) : null}
      <At at="way" x={930} y={556}><Badge4 /></At>
      {/* the constructor chute */}
      <At at="built" x={1615} y={260} rise={0}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 230, height: 260, borderLeft: `4px solid ${C.line}`, borderRight: `4px solid ${C.line}`, color: C.text}} />
        <div style={{position: 'absolute', left: -10, top: 150, width: 250, height: 10, borderRadius: 5, background: drop > 0.6 ? W.proved : C.slate}} />
        <div style={{position: 'absolute', left: -5, top: -40, width: 240, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>a value is built</div>
        <div style={{position: 'absolute', left: 0, width: 230, textAlign: 'center', top: 296, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: drop > 0.6 ? W.proved : C.slate}}>checked</div>
        <div style={{position: 'absolute', left: 15, top: lerp(-10, 170, drop), opacity: S.lin('built', 8)}}><RecBox a={3} b={true} w={200} /></div>
      </At>
      {/* the declaration's own goal */}
      <At at="decl" x={940} y={700} w={900}>
        <div style={{borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${C.line}`, padding: '16px 24px', color: C.text}}>
          <Txt s={26} c={C.dim} style={{marginBottom: 10}}>the type's own goal: is it inhabited?</Txt>
          <GoalChip name="t'vc: exists a:int, b:bool. b = true -> a >= 0" status="proved" from="pending" at="wit" size={26} />
        </div>
      </At>
      <At at="incons" x={940} y={870} w={900}><Txt s={28} c={C.gold} w={700}>an empty type would let anything be proved</Txt></At>
      {S.on('wit') ? (
        <div style={{position: 'absolute', left: 1500, top: lerp(610, 676, wit), opacity: S.lin('wit', 8), fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 12, padding: '6px 16px', boxShadow: '0 10px 24px rgba(0,0,0,0.5)'}}>{'{ a = 42; b = true }'}</div>
      ) : null}
      <At at="wit" d={24} x={1512} y={640}><Txt s={26} c={C.gold} w={700}>witness</Txt></At>
    </>
  );
};
const Badge4: React.FC = () => <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 12px', whiteSpace: 'nowrap'}}>illustration: one value on its way through</span>;

// ---------------------------------------------------------------- S0502 Lemma functions: a card inside a card
const LEMMA = `let lemma f (x1: t1) ... (xn: tn): unit
  requires { Pre }
  ensures  { Post }
= body`;
const POW = `let rec lemma pow2_pos (n: int)
  requires { n >= 0 }
  ensures  { power 2 n > 0 }
  variant  { n }
= if n > 0 then pow2_pos (n - 1)`;
const Nest: React.FC<{depth: number; p: number[]; w: number; h: number}> = ({depth, p, w, h}) => {
  const lab = ['n: proved from it', 'n − 1: assumed', 'n − 2: assumed'][depth];
  const head = ['pow2_pos n', 'pow2_pos (n − 1)', 'pow2_pos (n − 2)'][depth];
  const o = p[depth] * [1, 0.85, 0.5][depth];
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: depth ? 40 : 0, top: depth ? 120 : 0, width: w, height: h, borderRadius: 18, boxSizing: 'border-box', opacity: o,
      background: rgba(C.panel2, 0.9), border: `3px solid ${depth ? C.violet : C.gold}`, color: C.text, transform: `scale(${depth ? 0.6 + 0.4 * p[depth] : 1})`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', left: 22, top: 14, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>{head}</div>
      <div style={{position: 'absolute', left: 22, top: 56, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: depth ? C.violet : C.gold}}>{lab}</div>
      {depth < 2 ? <Nest depth={depth + 1} p={p} w={w - 80} h={h - 140} /> : null}
    </div>
  );
};
export const S0502: React.FC = () => {
  const S = useS();
  const calls = S.ease('calls', 16);
  const strip = S.ease('known', 30);
  const nest = [S.ease('ih', 16), S.ease('ih', 18, 12), S.ease('ih', 18, 24)];
  return (
    <>
      <Head c={SEC[4]}>Lemma functions</Head>
      <div style={{position: 'absolute', left: 70, top: 240, opacity: 1 - calls}}><Code4 code={LEMMA} size={28} tag="copied from the source" w={830} /></div>
      {calls > 0 ? <div style={{position: 'absolute', left: 70, top: 240, opacity: calls}}><Code4 code={POW} size={28} tag="illustration" w={830} hl={S.on('ih') ? [5] : []} hlColor={C.violet} /></div> : null}
      {/* the board of known facts */}
      <div style={{position: 'absolute', left: 1000, top: 240, width: 820, height: 190, borderRadius: 18, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.6), color: C.text}}>
        <Txt s={26} c={C.dim} style={{position: 'absolute', left: 22, top: 14}}>known to every later goal in this module</Txt>
      </div>
      {S.on('known') ? (
        <div style={{position: 'absolute', left: lerp(110, 1040, strip), top: lerp(500, 320, strip), opacity: S.lin('known', 8), transform: `rotate(${(1 - strip) * -4}deg)`,
          background: rgba(W.proved, 0.2), border: `3px solid ${W.proved}`, borderRadius: 12, padding: '10px 22px', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>
          ∀ x₁ … xₙ. Pre ⇒ Post
          {strip > 0.95 ? <span style={{position: 'absolute', left: -12, top: -14, width: 24, height: 24, borderRadius: 12, background: W.unknown, boxShadow: '0 3px 6px rgba(0,0,0,0.5)'}} /> : null}
        </div>
      ) : null}
      {/* the conditions */}
      <div style={{position: 'absolute', left: 80, top: 560, color: C.text}}>
        {[['returns unit', 'nose', 0], ['no side effects', 'nose', 8], ['terminates', 'term', 0]].map(([t, k, d], i) => (
          S.on(k as string, d as number) ? <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, height: 54, opacity: S.lin(k as string, 10, d as number), fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text}}>
            <span style={{color: W.proved, fontSize: 36, fontWeight: 800}}>✓</span>{t as string}
          </div> : null
        ))}
      </div>
      {/* the nested cards */}
      <div style={{position: 'absolute', left: 1000, top: 470, width: 820, height: 470}}>
        <Nest depth={0} p={nest} w={820} h={470} />
      </div>
      <At at="ih" d={30} x={80} y={800} w={860}><Txt s={32} c={C.gold} w={700}>a recursive lemma function = a proof by induction</Txt></At>
      <At at="ih" d={36} x={80} y={850} w={860}><Txt s={26} c={C.dim}>the recursive call is the induction hypothesis</Txt></At>
    </>
  );
};
