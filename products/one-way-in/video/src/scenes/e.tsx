// Chapters 8 and 9: proof rules; control flow in C.
import React from 'react';
import {scanlines} from '@remotion/effects/scanlines';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring} from '../kit';
import {Foot} from '../lib';
import {P, Code, codeY, kw, Token, Fx, Illus, Who, lerp, clamp01, CLine} from '../motifs';

const triple = (p: React.ReactNode, s: React.ReactNode, q: React.ReactNode) => (
  <span style={{fontFamily: MONO, fontWeight: 700, whiteSpace: 'pre'}}><span style={{color: P.inv}}>{'{'}{p}{'}'}</span>{' '}{s}{' '}<span style={{color: P.inv}}>{'{'}{q}{'}'}</span></span>
);

// ---------------------------------------------------------------- S0801 Triples and partial correctness
const Card: React.FC<{x: number; y: number; stamp: string; c: string}> = ({x, y, stamp, c}) => (
  <div style={{position: 'absolute', left: x - 60, top: y - 40, width: 120, height: 80, borderRadius: 12, background: '#eef1f8', boxShadow: '0 10px 24px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: c, border: `3px solid ${c}`, borderRadius: 8, padding: '0 10px', transform: 'rotate(-6deg)'}}>{stamp}</span>
  </div>
);
export const S0801: React.FC = () => {
  const S = useS();
  const u = S.lin('tunnel', 70, 30);
  const x1 = lerp(260, 1420, u);
  const y1 = 380;
  const sp = S.on('spiral') ? (S.f - S.at('spiral')) / 30 : 0;
  const ang = sp * 2.2, rad = Math.max(20, 130 - sp * 10);
  const sx = sp < 1 ? lerp(260, 900, sp) : 960 + rad * Math.cos(ang), sy = sp < 1 ? 620 : 620 + rad * Math.sin(ang) * 0.6;
  const spiral = Array.from({length: 120}, (_, i) => { const a = i * 0.18, r = 140 - i * 1.0; return `${960 + r * Math.cos(a)},${620 + r * Math.sin(a) * 0.6}`; }).join(' ');
  return (
    <>
      <H color={P.inv}>Triples</H>
      <In at="tunnel" x={160} y={240} w={1600}><T s={44} w={700}>{triple('P', <span style={{color: C.text}}>S</span>, 'Q')}<span style={{fontFamily: FONT, fontSize: 30, color: C.dim, marginLeft: 30}}>if P before, and S ends, then Q after</span></T></In>
      <In at="tunnel" x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', left: 560, top: y1 - 70, width: 760, height: 140, borderRadius: 70, background: rgba(C.slate, 0.12), border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={40} w={800} mono>S</T></div>
        {u > 0 ? <Card x={x1} y={y1} stamp={u > 0.6 ? 'Q' : 'P'} c={u > 0.6 ? C.green : C.blue} /> : <Card x={260} y={y1} stamp="P" c={C.blue} />}
      </In>
      {S.on('spiral') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><polyline points={spiral} fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={4} /></svg>
          <Card x={sx} y={sy} stamp="P" c={C.blue} />
          <T s={30} w={800} c={C.red} style={{position: 'absolute', left: 1200, top: 600}}>never ends: no promise</T>
          <T s={30} w={800} c={C.text} style={{position: 'absolute', left: 1200, top: 650}}>that is partial correctness</T>
        </>
      ) : null}
      <In at="total" x={160} y={800} w={900}><T s={32} w={800} c={C.green}>total correctness = partial correctness + it ends</T></In>
      <In at="ex" x={160} y={880} w={1600}>
        <T s={34} w={700}>{triple('j − 1 = 0', <span style={{color: C.text}}>j := j − 1</span>, 'j = 0')}<span style={{fontFamily: FONT, fontSize: 28, color: C.green, marginLeft: 30}}>with j = 1: before 0 = 0 ✓, after j = 0 ✓</span></T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0802 Rules from the shape of the statement
const Brick: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = C.blue}) => (
  <div style={{padding: '8px 18px', borderRadius: 8, background: rgba(c, 0.16), border: `2.5px solid ${c}`, fontSize: 28, color: C.text, whiteSpace: 'nowrap', boxShadow: `inset 0 -5px 0 ${rgba(c, 0.35)}`}}>{children}</div>
);
const Rule: React.FC<{y: number; cue: string; name: string; prem: React.ReactNode[]; concl: React.ReactNode; note?: string}> = ({y, cue, name, prem, concl, note}) => {
  const S = useS();
  if (!S.on(cue)) return null;
  const drop = S.ease(cue, 18);
  const press = S.on(cue, 24) ? Math.sin(Math.PI * S.lin(cue, 12, 24)) : 0;
  const out = S.ease(cue, 18, 30);
  return (
    <div style={{position: 'absolute', left: 160, top: y, width: 1600}}>
      <T s={24} w={800} c={C.gold} style={{position: 'absolute', left: 1240, top: 40, letterSpacing: 2, textTransform: 'uppercase'}}>{name}</T>
      <div style={{position: 'absolute', left: 0, top: lerp(-50, 0, drop) + press * 8, display: 'flex', gap: 24, opacity: drop}}>{prem.map((p, i) => <Brick key={i}>{p}</Brick>)}</div>
      <div style={{position: 'absolute', left: 0, top: 66, width: 1180, height: 5, borderRadius: 3, background: press > 0.1 ? C.gold : C.slate}} />
      <div style={{position: 'absolute', left: 0, top: lerp(60, 84, out), opacity: out}}><Brick c={C.green}>{concl}</Brick></div>
      {note && S.on(cue, 50) ? <T s={24} w={700} c={C.dim} style={{position: 'absolute', left: 1240, top: 80, width: 380}}>{note}</T> : null}
    </div>
  );
};
export const S0802: React.FC = () => (
  <>
    <H color={P.inv}>Rules from the shape of the statement</H>
    <Rule y={260} cue="comp" name="composition" prem={[triple('P', 'S₁', 'Q'), triple('Q', 'S₂', 'R')]} concl={triple('P', 'S₁; S₂', 'R')} />
    <Rule y={470} cue="cond" name="conditional" prem={[triple('P ∧ E', 'S₁', 'Q'), triple('P ∧ ¬E', 'S₂', 'Q')]} concl={triple('P', <>{kw('if')} E {kw('then')} S₁ {kw('else')} S₂</>, 'Q')} />
    <Rule y={680} cue="while" name="while" prem={[triple('P ∧ E', 'S', 'P')]} concl={triple('P', <>{kw('while')} E {kw('do')} S</>, 'P ∧ ¬E')} note="the body gives back P; control leaves only when E is false" />
    <Foot at="shape" y={930} s={30}>From a statement's parts to the statement: exactly what single entry, single exit allows.</Foot>
  </>
);

// ---------------------------------------------------------------- S0803 The assignment axiom
const Tri: React.FC<{x: number; y: number; t: string; w?: number; h?: number; c?: string; o?: number}> = ({x, y, t, w = 160, h = 110, c = P.inv, o = 1}) => (
  <svg width={w + 4} height={h + 4} style={{position: 'absolute', left: x - w / 2 - 2, top: y - 2, opacity: o, overflow: 'visible'}}>
    <polygon points={`${w / 2 + 2},2 ${w + 2},${h + 2} 2,${h + 2}`} fill={rgba(c, 0.14)} stroke={c} strokeWidth={3} />
    <text x={w / 2 + 2} y={h * 0.72} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={800} fontSize={30}>{t}</text>
  </svg>
);
export const S0803: React.FC = () => {
  const S = useS();
  const sub = S.ease('subst', 30, 20);
  const rows: [string, string, string][] = [['i > 0', 'j := i', 'j > 0'], ['i − 1 > 0', 'j := i − 1', 'j > 0'], ['j − 1 > 0', 'j := j − 1', 'j > 0']];
  return (
    <>
      <H color={P.inv}>The assignment axiom</H>
      <In at="axiom" x={160} y={240} w={1600}>
        <T s={44} w={700}>{triple(<>Q[E/x]</>, <span style={{color: C.text}}>x := E</span>, 'Q')}<span style={{fontFamily: FONT, fontSize: 28, color: C.dim, marginLeft: 30}}>nothing above the line: an axiom</span></T>
      </In>
      <In at="subst" x={0} y={0} w={1920} h={1080} from="fade">
        {['precondition', 'statement', 'postcondition'].map((t, i) => <T key={t} s={24} w={800} c={C.dim} center style={{position: 'absolute', left: 260 + i * 460 - 120, top: 340, width: 240, letterSpacing: 2, textTransform: 'uppercase'}}>{t}</T>)}
        {/* postcondition: Q with two x leaves */}
        <Tri x={1180} y={390} t="Q" w={220} h={130} />
        {[1130, 1230].map(x => <div key={x} style={{position: 'absolute', left: x - 14, top: 522, fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.blue}}>x</div>)}
        {/* statement */}
        <div style={{position: 'absolute', left: 640, top: 470, fontFamily: MONO, fontWeight: 800, fontSize: 36, color: C.text}}>x :=</div>
        <Tri x={790} y={440} t="E" w={100} h={80} c={C.gold} />
        {/* precondition: Q with E triangles where the x's were */}
        <Tri x={260} y={390} t="Q" w={220} h={130} />
        {[210, 310].map((x, i) => {
          const fromX = 1130 + i * 100;
          return (
            <React.Fragment key={x}>
              <div style={{position: 'absolute', left: lerp(fromX, x, sub) - 14, top: lerp(522, 470, sub) - 60 * Math.sin(Math.PI * sub), fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.blue, opacity: 1 - sub}}>x</div>
              <Tri x={x} y={lerp(380, 522, sub)} t="E" w={70} h={56} c={C.gold} o={sub} />
            </React.Fragment>
          );
        })}
        <T s={28} w={700} c={C.text} style={{position: 'absolute', left: 140, top: 640, opacity: sub, width: 700}}>Q[E/x]: every x replaced by E</T>
      </In>
      {rows.map(([pre, st, post], i) => S.on(i < 2 ? 'three' : 'old', i === 1 ? 50 : 0) ? (
        <div key={i} style={{position: 'absolute', left: 160, top: 720 + i * 66, display: 'flex', gap: 22, alignItems: 'center', fontSize: 34, opacity: S.lin(i < 2 ? 'three' : 'old', 10, i === 1 ? 50 : 0)}}>
          {triple(<span style={{background: rgba(C.gold, 0.25), borderRadius: 6}}>{pre}</span>, <span style={{color: C.text}}>{st}</span>, post)}
          {i === 2 && S.on('old', 30) ? <T s={26} w={700} c={C.gold}>old j before · new j after</T> : null}
        </div>
      ) : null)}
    </>
  );
};

// ---------------------------------------------------------------- S0804 Work backwards
export const S0804: React.FC = () => {
  const S = useS();
  const pulse = S.on('sub') ? 0 : 0.5 + 0.5 * Math.sin(S.f / 6);
  const fly = S.ease('sub', 24);
  const simp = S.ease('simp', 30);
  return (
    <>
      <H color={C.amber}>Work backwards</H>
      <Ring x={1500} y={480} />
      <In at="q" x={160} y={330} w={1200}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, fontFamily: MONO, fontWeight: 800, fontSize: 56, color: C.text}}>
          <span style={{color: P.inv}}>{'{'}</span>
          {!S.on('sub') ? <span style={{display: 'inline-block', width: 100, height: 70, borderRadius: 12, border: `3px dashed ${C.amber}`, background: rgba(C.amber, 0.1 + 0.2 * pulse), textAlign: 'center', color: C.amber}}>?</span>
            : <span style={{color: P.inv}}>{simp < 0.5 ? <><span style={{color: C.gold}}>j − 1</span> {'>'} 0</> : <>j {'>'} 1</>}</span>}
          <span style={{color: P.inv}}>{'}'}</span>
          <span>j := j − 1</span>
          <span style={{color: P.inv}}>{'{ '}<span style={{opacity: S.on('sub') ? 1 - 0.6 * fly : 1}}>j</span>{' > 0 }'}</span>
        </div>
      </In>
      {S.on('sub') && fly < 1 ? <div style={{position: 'absolute', left: lerp(830, 220, fly), top: lerp(334, 334, fly) - 120 * Math.sin(Math.PI * fly), fontFamily: MONO, fontWeight: 800, fontSize: 56, color: C.gold}}>j − 1</div> : null}
      {S.on('sub', 26) ? <T s={30} w={700} c={C.gold} style={{position: 'absolute', left: 160, top: 450}}>substitute j − 1 for j in j {'>'} 0</T> : null}
      {S.on('simp') ? (
        <div style={{position: 'absolute', left: 160, top: 560, display: 'flex', alignItems: 'center', gap: 20, fontFamily: MONO, fontWeight: 800, fontSize: 48, color: C.text}}>
          <span>j</span>
          <span style={{display: 'inline-block', transform: `translate(${lerp(0, 150, simp)}px, ${-50 * Math.sin(Math.PI * simp)}px)`, color: C.gold}}>{simp < 0.5 ? '− 1' : '+ 1'}</span>
          <span style={{transform: `translateX(${lerp(0, -110, simp)}px)`}}>{'>'} 0</span>
          {simp >= 1 ? <span style={{marginLeft: 40, color: C.green}}>→ j {'>'} 1</span> : null}
        </div>
      ) : null}
      {S.on('simp', 30) ? <T s={28} w={700} c={C.dim} style={{position: 'absolute', left: 160, top: 640}}>the rule of consequence: a precondition may be strengthened, a postcondition weakened</T> : null}
      {S.on('names') ? (
        <div style={{position: 'absolute', left: 160, top: 760, width: 1400}}>
          <T s={28} w={600} c={C.text}>Pascal's statements were designed so rules like these are easy to write.</T>
          <div style={{position: 'relative', marginTop: 40, height: 80}}>
            <div style={{position: 'absolute', left: 0, right: 600, top: 20, height: 4, background: C.line}} />
            {[{x: 80, y: '1967', t: 'invariants on flow diagrams', w: 'Robert Floyd'}, {x: 560, y: '1969', t: 'the proof rules', w: 'C. A. R. Hoare'}].map((m, i) => S.on('names', 30 + i * 30) ? (
              <div key={i} style={{position: 'absolute', left: m.x, top: 0}}>
                <div style={{width: 20, height: 20, borderRadius: 20, background: C.teal, marginTop: 12}} />
                <T s={24} w={800} c={C.teal} style={{position: 'absolute', left: 30, top: 0, whiteSpace: 'nowrap'}}>{m.y} · {m.t}</T>
                <T s={22} w={600} c={C.dim} style={{position: 'absolute', left: 30, top: 32, whiteSpace: 'nowrap', fontStyle: 'italic'}}>{m.w}</T>
              </div>
            ) : null)}
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0901 Same constructs, different spelling
const MORPH: React.ReactNode[] = [
  <>{kw('while')} x ≠ A[i] {kw('do')} i := i − 1</>,
  <>{kw('while')} x ≠ A[i]{'    '}i := i − 1</>,
  <>{kw('while')}( x ≠ A[i] ) i := i − 1</>,
  <>{kw('while')}( x <span style={{color: C.amber}}>!=</span> A[i] ) i <span style={{color: C.amber}}>=</span> i-1;</>,
  <>{kw('while')}( x != A[i] ) <span style={{color: C.amber}}>--i</span>;</>,
];
export const S0901: React.FC = () => {
  const S = useS();
  const stg = !S.on('morph', 30) ? 0 : !S.on('morph', 60) ? 1 : !S.on('ops') ? 2 : !S.on('dec') ? 3 : 4;
  const rows: [string, string][] = [['if (E) S', 'if E then S'], ['if (E) S₁ else S₂', 'if E then S₁ else S₂'], ['while (E) S', 'while E do S'], ['{ S₁ S₂ … }', 'begin S₁; S₂ … end']];
  return (
    <>
      <H color={P.cc}>Same constructs, different spelling</H>
      <In at="morph" x={160} y={260} w={1600}>
        <T s={24} w={800} c={stg >= 3 ? P.cc : P.pas} style={{letterSpacing: 2, textTransform: 'uppercase'}}>{stg >= 3 ? 'C' : stg === 0 ? 'Pascal' : 'translating…'}</T>
        <div key={stg} style={{fontFamily: MONO, fontWeight: 800, fontSize: 56, color: C.text, whiteSpace: 'pre', marginTop: 10}}>{MORPH[stg]}</div>
      </In>
      <In at="morph" d={20} x={160} y={460} w={900}>
        <div style={{display: 'grid', gridTemplateColumns: '400px 440px', rowGap: 12, fontFamily: MONO, fontWeight: 700, fontSize: 30}}>
          <T s={22} w={800} c={P.cc} style={{letterSpacing: 2}}>C</T><T s={22} w={800} c={P.pas} style={{letterSpacing: 2}}>PASCAL</T>
          {rows.map(([c, p]) => <React.Fragment key={c}><span style={{color: C.text}}>{c}</span><span style={{color: C.dim}}>{p}</span></React.Fragment>)}
        </div>
      </In>
      <In at="ops" x={1160} y={460} w={700}>
        {[['=', 'assigns'], ['==', 'tests equality'], ['!=', 'tests inequality']].map(([o, t]) => (
          <div key={o} style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 16}}>
            <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 40, color: P.cc, width: 90}}>{o}</span><T s={30} w={600}>{t}</T>
          </div>
        ))}
      </In>
      <In at="do" x={160} y={820} w={1600}>
        <T s={38} w={700} mono>{kw('do')} ++i; {kw('while')}( A[i] {'>'} v );<span style={{fontFamily: FONT, fontSize: 28, color: C.dim, marginLeft: 30}}>tests after the body, like repeat</span></T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0902 Assignments inside expressions
const INCH = ['h', 'i', '!', 'EOF'];
export const S0902: React.FC = () => {
  const S = useS();
  const per = 54;
  const k = S.on('loop') ? Math.min(INCH.length - 1, Math.floor((S.f - S.at('loop', 10)) / per)) : -1;
  const ph = S.on('loop') ? ((S.f - S.at('loop', 10)) % per) / per : 0;
  const ch = k >= 0 ? INCH[k] : null;
  const out = k >= 0 ? INCH.slice(0, k + (ph > 0.6 && INCH[k] !== 'EOF' ? 1 : 0)).filter(c => c !== 'EOF').join('') : '';
  const eof = ch === 'EOF';
  const brk = S.on('brk');
  return (
    <>
      <H color={P.cc}>Assignments inside expressions</H>
      <In at="term" x={160} y={250} w={1600}><T s={30} w={600} c={C.dim}>In C, an assignment is also an expression: it has a value.</T></In>
      <In at="getc" x={160} y={320} w={1000}>
        <T s={44} w={800} mono>c = getchar()</T>
        <T s={26} w={600} c={C.dim} style={{marginTop: 8}}>stores the character in c, and is that character</T>
      </In>
      <In at="loop" x={0} y={0} w={1920} h={1080} from="fade">
        <Fx x={160} y={470} w={1000} h={430} effects={[scanlines({amount: 0.35, spacing: 4, thickness: 1.5})]}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#060a12', border: `2px solid ${C.line}`}} />
          <div style={{position: 'absolute', left: 28, top: 22, fontFamily: MONO, fontSize: 30, color: '#cfe8d6', whiteSpace: 'pre', lineHeight: 1.5}}>
            {brk ? 'while( 1 ) {\n  c = getchar();\n  if( c == EOF ) break;\n  putchar(c);\n}' : 'while( (c = getchar()) != EOF )\n  putchar(c);'}
          </div>
          <div style={{position: 'absolute', left: 28, top: 300, fontFamily: MONO, fontSize: 30, color: '#9fb3a6'}}>input: <span style={{color: '#e8f5ec'}}>{INCH.map((c, i) => <span key={i} style={{opacity: k >= i ? 0.35 : 1, marginRight: 14}}>{c}</span>)}</span></div>
          <div style={{position: 'absolute', left: 28, top: 350, fontFamily: MONO, fontSize: 30, color: '#9fb3a6'}}>output: <span style={{color: '#e8f5ec'}}>{out}</span><span style={{opacity: S.f % 20 < 10 ? 1 : 0}}>▍</span></div>
        </Fx>
      </In>
      {ch ? (
        <div style={{position: 'absolute', left: 1250, top: 480, width: 560}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{width: 110, textAlign: 'center'}}><T s={24} w={700} c={C.dim}>c</T><div style={{height: 80, borderRadius: 12, border: `3px solid ${P.val}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: eof ? 28 : 44, color: C.text}}>{ch}</div></div>
            <T s={30} w={800} c={C.dim}>and</T>
            <div style={{padding: '10px 18px', borderRadius: 12, border: `3px solid ${eof ? C.red : C.green}`, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.text}}>{ch} != EOF → <span style={{color: eof ? C.red : C.green}}>{eof ? 'false' : 'true'}</span></div>
          </div>
          <T s={26} w={700} c={eof ? C.red : C.green} style={{marginTop: 18}}>{eof ? 'end of file: the loop ends' : 'the same value, used twice: stored, and compared'}</T>
        </div>
      ) : null}
      <In at="brk" x={1250} y={760} w={600}><T s={28} w={700} c={C.amber} lh={1.4}>while( 1 ): a nonzero test counts as true, so the only way out is the break.</T></In>
      <Illus x={160} y={912} t="input: for example" />
    </>
  );
};

// ---------------------------------------------------------------- S0903 C's for
const SKIP: CLine[] = [
  {t: <span style={{color: C.green}}>c = getchar();   <span style={{fontFamily: FONT, fontSize: 20, padding: '2px 8px', borderRadius: 6, border: `1.5px solid ${C.green}`}}>added</span></span>},
  {t: <>{kw('for')}( ; ; c = getchar() ) {'{'}</>},
  {t: <>{kw('if')}( c == ' ' || c == '\t' )</>, ind: 1},
  {t: <><b style={{color: C.green}}>continue</b>;</>, ind: 2},
  {t: <>{kw('if')}( c != '\n' )</>, ind: 1},
  {t: <><b style={{color: C.red}}>break</b>;</>, ind: 2},
  {t: <>++lineno;</>, ind: 1},
  {t: <>{'}'}</>},
];
const SKIN = [' ', ' ', '\n', '\t', ' ', '\n', ' ', ' ', 'x'];
const SHOW = (c: string) => (c === ' ' ? '␣' : c === '\n' ? '↵' : c === '\t' ? '⇥' : c);
/** The line skipper, step by step: lines visited and lineno. */
const skipSteps = () => {
  const st: {line: number; pos: number; lineno: number}[] = [];
  let pos = 0, lineno = 0;
  st.push({line: 0, pos, lineno});
  while (true) {
    st.push({line: 2, pos, lineno});
    const c = SKIN[pos];
    if (c === ' ' || c === '\t') { st.push({line: 3, pos, lineno}); pos++; st.push({line: 1, pos, lineno}); continue; }
    st.push({line: 4, pos, lineno});
    if (c !== '\n') { st.push({line: 5, pos, lineno}); break; }
    lineno++; st.push({line: 6, pos, lineno}); pos++; st.push({line: 1, pos, lineno});
  }
  return st;
};
const SK = skipSteps();
export const S0903: React.FC = () => {
  const S = useS();
  const lap = S.on('lap') ? ((S.f - S.at('lap')) % 80) / 80 : 0;
  const inf = S.ease('inf', 24);
  const run = S.on('skip');
  const i = run ? Math.min(SK.length - 1, Math.floor((S.f - S.at('skip', 30)) / 6)) : -1;
  const st = i >= 0 ? SK[i] : null;
  const cx = 1460, cy = 420, r = 130;
  return (
    <>
      <H color={P.cc}>C's for</H>
      <In at="lap" x={160} y={250} w={1100} out="skip"><T s={44} w={800} mono>{kw('for')}( E₁; E₂; E₃ ) S</T></In>
      <In at="lap" x={0} y={0} w={1920} h={1080} from="fade" out="skip">
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={rgba(C.slate, 0.55)} strokeWidth={10} opacity={1 - inf} />
          <line x1={cx - r - 160} y1={cy} x2={cx - r} y2={cy} stroke={rgba(C.slate, 0.55)} strokeWidth={10} opacity={1 - inf} />
          {inf > 0 ? <text x={cx} y={cy + 70} textAnchor="middle" fill={C.amber} fontFamily={FONT} fontWeight={800} fontSize={200} opacity={inf}>∞</text> : null}
        </svg>
        {[{t: 'E₁ once', x: cx - r - 170, y: cy - 60, c: C.blue}, {t: 'E₂ the test', x: cx - 70, y: cy - r - 60, c: C.green}, {t: 'E₃ before each next lap', x: cx + r - 20, y: cy + r + 10, c: C.gold}].map(l => (
          <T key={l.t} s={26} w={800} c={l.c} style={{position: 'absolute', left: l.x, top: l.y, opacity: 1 - inf, whiteSpace: 'nowrap'}}>{l.t}</T>
        ))}
        {inf === 0 ? <Token x={cx + r * Math.cos(Math.PI + lap * 2 * Math.PI)} y={cy + r * Math.sin(Math.PI + lap * 2 * Math.PI)} /> : null}
        {S.on('inf') ? <T s={44} w={800} mono c={C.amber} style={{position: 'absolute', left: 160, top: 360}}>{kw('for')}( ; ; ) S<span style={{fontFamily: FONT, fontSize: 30, color: C.dim, marginLeft: 26}}>a missing test counts as true: forever</span></T> : null}
      </In>
      {run ? (
        <>
          <Code x={160} y={260} w={820} lines={SKIP} lh={52} s={28} active={st ? st.line : -1} />
          {st ? <Token x={134} y={codeY(260, st.line, 52)} /> : null}
          <div style={{position: 'absolute', left: 1060, top: 300, display: 'flex', gap: 10}}>
            {SKIN.map((c, j) => <div key={j} style={{width: 66, height: 70, borderRadius: 10, border: `2.5px solid ${st && st.pos === j ? P.ctl : P.val}`, background: rgba(P.val, st && j < st.pos ? 0.04 : 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 32, color: st && j < st.pos ? C.dim : C.text}}>{SHOW(c)}</div>)}
          </div>
          <Illus x={1060} y={385} t="input: for example" />
          <div style={{position: 'absolute', left: 1060, top: 450}}>
            <T s={26} w={700} c={C.dim}>lineno</T>
            <T s={72} w={800} mono c={C.gold}>{st ? st.lineno : 0}</T>
          </div>
          {[['cont', 'blank or tab: continue', C.green], ['nl', 'newline: count it, go round', C.gold], ['out', 'anything else: break', C.red]].map(([cue, t, c], j) => S.on(cue) ? (
            <T key={cue} s={30} w={800} c={c} style={{position: 'absolute', left: 1300, top: 470 + j * 56, opacity: S.lin(cue, 10)}}>{t}</T>
          ) : null)}
        </>
      ) : null}
    </>
  );
};
void clamp01; void Who;
