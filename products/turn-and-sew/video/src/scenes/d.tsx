// Chapters 9 and 10: type checking; close.
import React from 'react';
import {whiteBalance} from '@remotion/effects/white-balance';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {QuiltView, Q, qSize, Tree, Listing, Fx, lerp, clamp01, interpolate, CL, TYP, VAL} from '../motifs';
import timingJson from '../timing.json';
import {LEAD} from '../timeline.mjs';

const INT = C.blue, REAL = C.amber, STR = C.green;
const TJ = timingJson as Record<string, {words: {w: string; s: number}[]}>;
/** Frame of the nth word matching re in scene id (follows real audio once it exists). */
const wf = (id: string, re: RegExp, n = 0, fb = 0) => {
  const w = TJ[id]?.words || [];
  let k = 0;
  for (const x of w) if (re.test(x.w)) { if (k === n) return Math.max(0, Math.round((x.s + LEAD) * 30) - 2); k++; }
  return fb;
};
const Chip: React.FC<{x: number; y: number; c: string; s?: number; o?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, c, s = 28, o = 1, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: `${s * 0.25}px ${s * 0.6}px`, borderRadius: 12, border: `2.5px solid ${rgba(c, 0.9)}`, background: rgba(c, 0.15), fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const Card: React.FC<{x: number; y: number; w: number; h?: number; c?: string; o?: number; children?: React.ReactNode}> = ({x, y, w, h, c = C.line, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', padding: '20px 26px', borderRadius: 18, background: '#101833', border: `2px solid ${rgba(c, 0.6)}`}}>{children}</div>
);
/** Types a string out from frame a at cps characters a second. */
const typed = (f: number, a: number, s: string, cps = 40) => s.slice(0, Math.max(0, Math.floor(((f - a) / 30) * cps)));

// ---------------------------------------------------------------- S0901 A type for every expression
export const S0901: React.FC = () => {
  const S = useS();
  const leaf = S.ease('tree', 18, 50), root = S.ease('tree', 18, 100);
  const reply = wf('S0901', /^infers/, 0, 330);
  const col = (p: number) => (p > 0.5 ? INT : C.line);
  const ruleTxt = 'If E has type int and F has type int, then E + F also has type int.';
  return (
    <>
      <H color={TYP}>A type for every expression</H>
      <Tree s={34} w={120} show={() => S.sp('tree', 8)} nodes={[
        {id: 'p', label: '+', x: 520, y: 400, kids: ['l', 'r'], c: col(root)},
        {id: 'l', label: '2', x: 390, y: 560, c: col(leaf)},
        {id: 'r', label: '2', x: 650, y: 560, c: col(leaf)},
      ]} />
      {[[390, 560], [650, 560]].map(([x, y], i) => (
        <div key={i} style={{position: 'absolute', left: x - 40, top: y + 34, width: 80, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: INT, opacity: leaf}}>int</div>
      ))}
      <div style={{position: 'absolute', left: 580, top: 330, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: INT, opacity: root}}>int</div>
      <Svg>
        {[390, 650].map((x, i) => <Arrow key={i} x1={x + (i ? -30 : 30)} y1={520} x2={520 + (i ? 30 : -30)} y2={440} at="tree" d={100} color={INT} w={3} dur={18} />)}
      </Svg>
      <Listing x={300} y={700} w={460} s={30} o={S.sp(reply)} code={'2+2;\n> val it = 4 : int'} />
      <In at="tree" d={20} x={960} y={330} w={860}>
        <Card x={0} y={0} w={860}>
          <T s={30} w={600} lh={1.35}>A <b style={{color: TYP}}>type system</b> gives every expression a type,</T>
          <T s={30} w={600} lh={1.35}>or rejects the expression.</T>
        </Card>
      </In>
      {S.on('rule') ? (
        <Card x={960} y={560} w={860} c={INT}>
          <T s={22} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8}}>the rule for +</T>
          <T s={32} w={600} lh={1.35} mono>{typed(S.f, S.at('rule', 4), ruleTxt, 34)}</T>
        </Card>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0902 The rule at the heart
const TypeTree: React.FC<{dx: number; dy?: number; show: number; tick?: number}> = ({dx, dy = 0, show, tick = 0}) => (
  <>
    <Tree s={28} w={110} show={() => show} nodes={[
      {id: 'f', label: '->', x: 1180 + dx, y: 330 + dy, kids: ['m', 'b'], c: TYP},
      {id: 'm', label: '*', x: 1090 + dx, y: 440 + dy, kids: ['i1', 'i2'], c: TYP},
      {id: 'b', label: 'bool', x: 1280 + dx, y: 440 + dy, c: VAL},
      {id: 'i1', label: 'int', x: 1020 + dx, y: 550 + dy, c: VAL},
      {id: 'i2', label: 'int', x: 1160 + dx, y: 550 + dy, c: VAL},
    ]} />
    {tick > 0 ? [[1180, 330], [1090, 440], [1280, 440], [1020, 550], [1160, 550]].map(([x, y], i) => (
      <div key={i} style={{position: 'absolute', left: x + dx + 50, top: y + dy - 40, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.green, opacity: clamp01(tick * 5 - i)}}>✓</div>
    )) : null}
  </>
);
export const S0902: React.FC = () => {
  const S = useS();
  const qOn = S.ease('quilt', 16);
  const dimTop = 1 - 0.65 * qOn;
  // button
  const slide = S.ease('button', 50, 40);
  const bx = lerp(170, 410, slide);
  const through = S.ease('button', 24, 95);
  const wrong = S.at('button', 150);
  const wp = interpolate(S.f, [wrong, wrong + 20, wrong + 40], [0, 1, 0], CL);
  const prefix = wf('S0902', /^prefix/, 0, 330);
  // equivalence
  const merge = S.ease('equiv', 50, 150);
  const tick = S.lin('equiv', 40, 210);
  const chain = ['quilt', 'row list', 'square list list', '(texture * direction) list list'];
  return (
    <>
      <H color={TYP}>The rule at the heart</H>
      <div style={{opacity: dimTop}}>
        {/* the plate with its buttonhole */}
        <In at="button" x={140} y={300} w={720} h={250}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: '#1d2747', border: `2.5px solid ${rgba(TYP, 0.8)}`}} />
          <div style={{position: 'absolute', left: 24, top: 16, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>f : <span style={{color: VAL}}>A</span> -&gt; <span style={{color: C.green}}>B</span></div>
          <div style={{position: 'absolute', left: 240, top: 110, width: 80, height: 110, borderRadius: 40, border: `4px dashed ${rgba(VAL, 0.95)}`, background: '#0a0f1f'}} />
          <div style={{position: 'absolute', left: 240, top: 222, width: 80, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: VAL}}>A</div>
        </In>
        {/* the right button */}
        {S.on('button', 30) && through < 1 ? (
          <div style={{position: 'absolute', left: bx - 40 + 30 * through, top: 420 + 15, width: 80, height: 80, borderRadius: 40, background: rgba(VAL, 0.35), border: `3px solid ${VAL}`, opacity: 1 - through, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>a</div>
        ) : null}
        {S.on('button', 30) && through < 0.2 ? <div style={{position: 'absolute', left: bx - 50, top: 520, width: 100, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: VAL}}>a : A</div> : null}
        <In at="button" d={110} x={600} y={420} from="left"><Chip x={0} y={0} c={C.green}>f(a) : B</Chip></In>
        {/* a wrong-shaped button bounces */}
        {S.f >= wrong && S.f < wrong + 70 ? (
          <div style={{position: 'absolute', left: 160 + 120 * wp, top: 430, width: 110, height: 70, borderRadius: 10, background: rgba(C.red, 0.25), border: `3px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text, opacity: interpolate(S.f, [wrong + 50, wrong + 70], [1, 0], CL)}}>c : C ✕</div>
        ) : null}
        <In at="button" d={10} x={140} y={580} w={760}>
          <T s={30} w={700} lh={1.35}>If <span style={{fontFamily: MONO}}>f : A -&gt; B</span> and <span style={{fontFamily: MONO}}>a : A</span>,</T>
          <T s={30} w={700} lh={1.35}>then <span style={{fontFamily: MONO}}>f(a) : B</span>.</T>
        </In>
        <In at={prefix} x={140} y={690} w={800}>
          <T s={26} w={600} c={C.dim}>prefix: <span style={{fontFamily: MONO, color: C.text}}>+ : int * int -&gt; int</span>, applied to <span style={{fontFamily: MONO, color: C.text}}>(E, F)</span></T>
        </In>
        {/* structural equivalence */}
        {S.on('equiv') ? (
          <>
            <TypeTree dx={0} show={S.sp('equiv', 10)} tick={tick} />
            <div style={{opacity: 1 - merge * 0.9}}><TypeTree dx={lerp(440, 0, merge)} dy={lerp(0, 0, merge)} show={S.sp('equiv', 30)} /></div>
            <In at="equiv" d={60} x={980} y={620} w={860}>
              <T s={24} w={600} c={C.dim} lh={1.4}>structurally equal: a name equals itself · the same constructor on equal types · after <span style={{fontFamily: MONO, color: C.text}}>type n = T</span>, n equals T</T>
            </In>
          </>
        ) : null}
      </div>
      {/* the quilt type unfolds */}
      {S.on('quilt') ? (
        <>
          <Listing x={140} y={790} w={820} s={24} o={qOn} code={'[[(arcs,ne)]];\n> val it = [[(arcs,ne)]]\n>   : (texture * direction) list list'} />
          {chain.map((t, i) => (
            <div key={i} style={{position: 'absolute', left: 1020, top: 770 + i * 58, opacity: S.sp('quilt', 12 + i * 22), fontFamily: MONO, fontSize: 28, fontWeight: 700, color: i === 3 ? C.gold : C.text, whiteSpace: 'nowrap'}}>
              {i ? <span style={{color: C.dim}}>= </span> : null}{t}
            </div>
          ))}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0903 One symbol, several meanings
export const S0903: React.FC = () => {
  const S = useS();
  const fInt = wf('S0903', /^integer/, 0, 60), fReal = wf('S0903', /^real/, 0, 150);
  const fAdd = S.at('add'), fHint = S.at('hint');
  const fRules = wf('S0903', /^really/, 0, 280);
  // -1 cool (int) .. +1 warm (real)
  const temp = interpolate(S.f, [fInt, fInt + 14, fReal, fReal + 14, fAdd, fAdd + 14, fHint + 40, fHint + 60], [0, -1, -1, 1, 1, -1, -1, 1], CL);
  const side = S.f < fReal ? 0 : S.f < fAdd ? 1 : S.f < fHint + 40 ? 0 : 1;
  const ring = S.f >= fInt ? 1 : 0;
  const hintOn = S.f >= fHint + 30;
  return (
    <>
      <H color={TYP}>One symbol, several meanings</H>
      <Fx x={100} y={250} w={1720} h={760} effects={[whiteBalance({temperature: temp})]}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 24, background: '#3b3f49'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontFamily: MONO, fontSize: 200, fontWeight: 800, color: '#f2f2f2', lineHeight: 1}}>+</div>
        {[{x: 120, e: '2+2;', r: 'val it = 4 : int', c: INT}, {x: 1060, e: '2.0+2.0;', r: 'val it = 4.0 : real', c: REAL}].map((o, i) => (
          <div key={i} style={{position: 'absolute', left: o.x, top: 60, width: 540, height: 180, boxSizing: 'border-box', padding: '22px 30px', borderRadius: 18, background: '#1c202a', border: `3px solid ${ring && side === i && S.f < fAdd ? '#f2f2f2' : '#4a5060'}`}}>
            <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: '#f2f2f2'}}>{o.e}</div>
            <div style={{fontFamily: MONO, fontSize: 30, fontStyle: 'italic', color: '#c8ccd4', marginTop: 16, paddingLeft: 40}}>{o.r}</div>
          </div>
        ))}
        <div style={{position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: '#e8e8e8', opacity: S.sp(fReal, 20)}}>one symbol, two meanings: int addition, real addition</div>
        {S.f >= fRules ? (
          <div style={{position: 'absolute', left: 0, right: 0, top: 322, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: '#e8e8e8', opacity: S.sp(fRules)}}>int + int : int   ·   real + real : real</div>
        ) : null}
        {S.on('add') ? (
          <div style={{position: 'absolute', left: 260, top: 400, width: 1200, opacity: S.sp('add'), boxSizing: 'border-box', padding: '26px 34px', borderRadius: 18, background: '#1c202a', border: '3px solid #4a5060'}}>
            <div style={{fontFamily: MONO, fontSize: 38, fontWeight: 700, color: '#f2f2f2', whiteSpace: 'pre'}}>
              fun add(x, y){hintOn ? <span style={{background: 'rgba(255,255,255,0.18)', borderRadius: 6}}> : real</span> : null} = x + y;
            </div>
            <div style={{fontFamily: MONO, fontSize: 32, fontStyle: 'italic', color: '#c8ccd4', marginTop: 18, paddingLeft: 48}}>
              {hintOn ? 'val add = fn : real * real -> real' : 'val add = fn : int * int -> int'}
            </div>
          </div>
        ) : null}
        {S.on('add', 60) ? (
          <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 600, color: '#e0e0e0'}}>
            {hintOn ? 'one type anywhere settles it' : 'no hint in the function: integer addition'}
          </div>
        ) : null}
      </Fx>
    </>
  );
};

// ---------------------------------------------------------------- S0904 No coercion; polymorphism
export const S0904: React.FC = () => {
  const S = useS();
  const fMost = wf('S0904', /^Most/, 0, 60), fRej = wf('S0904', /^rejects/, 0, 200), fConv = wf('S0904', /^Conversions/, 0, 380);
  const approach = S.ease('coerce', 40, 30);
  const bump = interpolate(S.f, [fRej, fRej + 10, fRej + 22], [0, 1, 0], CL);
  const conv = S.ease(fConv + 20, 30);
  const meet = S.ease(fConv + 60, 26);
  const fStr = wf('S0904', /^string/, 0, S.at('poly', 180));
  const fAlpha = wf('S0904', /^alpha/, 0, S.at('poly', 330));
  const green = S.lin(fStr, 16), neutral = S.lin(fAlpha, 16);
  const aCol = neutral > 0.5 ? TYP : green > 0.5 ? STR : INT;
  const polyOn = S.on('poly');
  const dimTop = 1 - 0.6 * S.lin('poly', 14);
  // operands: int chip small, real chip big
  const leftX = lerp(250, 440, approach) + 18 * bump + lerp(0, 40, meet);
  return (
    <>
      <H color={TYP}>No coercion; polymorphism</H>
      <div style={{opacity: dimTop}}>
        <In at="coerce" x={140} y={270} w={900}><T s={28} w={600} c={C.dim}>A <b style={{color: C.text}}>coercion</b> is a conversion the language inserts on its own.</T></In>
        {S.on('coerce', 20) ? (
          <>
            <div style={{position: 'absolute', left: leftX, top: lerp(380, 362, conv), width: lerp(90, 170, conv), height: lerp(70, 106, conv), borderRadius: 12, border: `3px solid ${conv > 0.5 ? REAL : INT}`, background: rgba(conv > 0.5 ? REAL : INT, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: lerp(36, 40, conv), fontWeight: 700, color: C.text}}>{conv > 0.5 ? '2.0' : '2'}</div>
            <div style={{position: 'absolute', left: 660, top: 372, fontFamily: MONO, fontSize: 64, fontWeight: 800, color: C.text}}>*</div>
            <div style={{position: 'absolute', left: lerp(900, 720, approach) - lerp(0, 0, meet), top: 362, width: 200, height: 106, borderRadius: 12, border: `3px solid ${REAL}`, background: rgba(REAL, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>3.142</div>
            <div style={{position: 'absolute', left: leftX + 20, top: 480, fontFamily: MONO, fontSize: 22, color: INT, opacity: 1 - conv}}>int</div>
            <div style={{position: 'absolute', left: 780, top: 480, fontFamily: MONO, fontSize: 22, color: REAL}}>real</div>
          </>
        ) : null}
        <In at={fMost} x={1020} y={340} w={820}><T s={26} w={600} c={C.dim}>most languages: read as <span style={{fontFamily: MONO, color: C.text}}>2.0*3.142</span></T></In>
        {S.f >= fRej && S.f < fConv + 60 ? (
          <In at={fRej} x={1020} y={410} w={820}><T s={28} w={700} c={C.red}>✕ ML rejects it: <span style={{fontFamily: MONO}}>*</span> wants two operands of the same type</T></In>
        ) : null}
        {S.f >= fConv + 60 ? <In at={fConv + 60} x={1020} y={410} w={820}><T s={28} w={700} c={C.green}>✓ <span style={{fontFamily: MONO}}>2.0 * 3.142</span> fits</T></In> : null}
        <Listing x={1020} y={490} w={560} s={26} o={S.sp(fConv)} code={'real(2);\n> val it = 2.0 : real'} />
      </div>
      {polyOn ? (
        <>
          {/* the chameleon card */}
          <div style={{position: 'absolute', left: 140, top: 640, width: 640, height: 300, opacity: S.sp('poly'), borderRadius: 22, boxSizing: 'border-box', padding: '28px 34px', background: `radial-gradient(circle at 20% 30%, ${rgba(aCol, 0.35)}, ${rgba(aCol, 0.08)} 70%)`, border: `3px solid ${aCol}`}}>
            <svg width={572} height={244} style={{position: 'absolute', left: 0, top: 0}}>
              {Array.from({length: 20}, (_, i) => <circle key={i} cx={30 + (i % 10) * 58} cy={236 + Math.floor(i / 10) * 26 + (i % 2) * 8} r={9} fill={rgba(aCol, 0.25)} />)}
            </svg>
            <div style={{position: 'relative', fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim}}>the type of hd</div>
            <div style={{position: 'relative', marginTop: 14, fontFamily: MONO, fontSize: 48, fontWeight: 800, color: C.text}}>
              <span style={{color: aCol}}>'a</span> list -&gt; <span style={{color: aCol}}>'a</span>
            </div>
            <div style={{position: 'relative', marginTop: 16, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>'a is a type parameter: any type will do</div>
          </div>
          <Listing x={860} y={640} w={900} s={28} o={S.sp('poly', 20) * (1 - 0.5 * green)} code={'hd [1,2,3];\n> val it = 1 : int'} color={INT} />
          {green > 0 ? <Listing x={860} y={780} w={900} s={28} o={green * (1 - 0.5 * neutral)} code={'hd ["a","b","c"];\n> val it = "a" : string'} color={STR} /> : null}
          {neutral > 0 ? <Listing x={860} y={920 - 0} w={900} s={26} o={neutral} code={"hd;\n> val it = fn : 'a list -> 'a"} color={TYP} style={{top: 900}} /> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1001 Where it came from
type Patch = {t: string; sub?: string; x: number; y: number; w: number; c: string; re: RegExp; n?: number};
const PATCHES: Patch[] = [
  {t: 'FLPL', sub: 'list processing in Fortran', x: 320, y: 290, w: 360, c: '#7a8bb8', re: /^F-L-P-L/},
  {t: 'Lisp', x: 760, y: 290, w: 260, c: C.violet, re: /^Lisp$/},
  {t: 'ISWIM', sub: 'Landin, 1966', x: 320, y: 470, w: 360, c: C.teal, re: /^ISWIM/},
  {t: 'ML', sub: 'Milner, 1970s', x: 760, y: 470, w: 320, c: C.blue, re: /^Milner/},
  {t: 'Standard ML', sub: 'standardized from 1983', x: 1160, y: 470, w: 440, c: C.blue, re: /^Standard/},
  {t: 'SASL · KRC · Miranda', sub: 'Turner', x: 320, y: 650, w: 560, c: C.amber, re: /^Turner/},
  {t: 'Haskell', sub: "Hudak's survey, 1989", x: 960, y: 650, w: 440, c: C.gold, re: /^Haskell/},
];
const PH = 130;
export const S1001: React.FC = () => {
  const S = useS();
  const at = (p: Patch) => wf('S1001', p.re, p.n ?? 0, 0);
  const fBackus = wf('S1001', /^Backus/, 0, 1200);
  const arrows: [number, number][] = [[0, 1], [2, 3], [3, 4], [5, 6]];
  return (
    <>
      <H color={C.gold}>Where it came from</H>
      <div style={{position: 'absolute', left: 280, top: 260, width: 1360, height: 740, borderRadius: 18, background: rgba('#ffffff', 0.03), border: `2px dashed ${rgba(C.slate, 0.35)}`}} />
      {PATCHES.map((p, i) => {
        const a = at(p);
        if (S.f < a) return null;
        return (
          <div key={i} style={{position: 'absolute', left: p.x, top: p.y, width: p.w, height: PH, opacity: S.sp(a, 0)}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: `linear-gradient(135deg, ${rgba(p.c, 0.32)}, ${rgba(p.c, 0.14)})`}} />
            <svg width={p.w} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
              <rect x={8} y={8} width={p.w - 16} height={PH - 16} rx={4} fill="none" stroke={rgba('#f4ecd6', 0.75)} strokeWidth={2.5} strokeDasharray="8 7" strokeDashoffset={30 * (1 - S.ease(a, 24))} opacity={S.ease(a, 24)} />
            </svg>
            <div style={{position: 'absolute', left: 0, right: 0, top: p.sub ? 22 : 40, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.text}}>{p.t}</div>
            {p.sub ? <div style={{position: 'absolute', left: 0, right: 0, top: 74, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>{p.sub}</div> : null}
          </div>
        );
      })}
      <Svg>
        {arrows.map(([i, j]) => {
          const p = PATCHES[i], q = PATCHES[j];
          return <Arrow key={i + '_' + j} x1={p.x + p.w + 8} y1={p.y + PH / 2} x2={q.x - 10} y2={q.y + PH / 2} at={at(q)} color={C.dim} w={4} dur={12} />;
        })}
      </Svg>
      {S.f >= fBackus ? (
        <div style={{position: 'absolute', left: 320, top: 840, width: 1280, height: 92, opacity: S.sp(fBackus), borderRadius: 8, background: `linear-gradient(90deg, ${rgba(C.red, 0.28)}, ${rgba(C.red, 0.1)})`, border: `2.5px dashed ${rgba('#f4ecd6', 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>
          Backus, 1978: a critique of “von Neumann languages”
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1002 The thread
export const S1002: React.FC = () => {
  const S = useS();
  const s = 150;
  const QX = 400, QY = 290; // the quilt on the wall
  const {w: qw, h: qh} = qSize(Q.big, s);
  const LINES = [
    {t: 'values and operations, then names: a language', re: /^values/, box: [0, 0, s, s]},
    {t: 'types: products, lists and functions', re: /^Types/, box: [0, 0, 2 * s, s]},
    {t: 'evaluation: inside out, or outside in', re: /^Evaluation/, box: [0, 0, 2 * s, 2 * s]},
    {t: 'scope from renaming; types from one rule', re: /^Scope/, box: [0, 0, 2 * s, 4 * s]},
  ].map(l => ({...l, at: wf('S1002', l.re, 0, 0)}));
  let cur = -1; LINES.forEach((l, i) => { if (S.f >= l.at) cur = i; });
  const tOn = S.on('title');
  return (
    <>
      {/* the design wall */}
      <In at="wall" x={220} y={230} w={660} h={740} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#2b3832', boxShadow: 'inset 0 0 60px rgba(0,0,0,0.5)', backgroundImage: `repeating-linear-gradient(0deg, ${rgba('#ffffff', 0.04)} 0 2px, transparent 2px 60px), repeating-linear-gradient(90deg, ${rgba('#ffffff', 0.04)} 0 2px, transparent 2px 60px)`}} />
        <div style={{position: 'absolute', left: 20, top: 14, fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: rgba('#ffffff', 0.5)}}>design wall</div>
      </In>
      <div style={{opacity: S.sp('wall', 10)}}>
        <QuiltView x={QX} y={QY} q={Q.big} s={s} />
      </div>
      {cur >= 0 ? (() => {
        const b = LINES[cur].box;
        const p = S.ease(LINES[cur].at, 14);
        return <div style={{position: 'absolute', left: QX + b[0] - 8, top: QY + b[1] - 8, width: b[2] + 16, height: b[3] + 16, borderRadius: 10, border: `5px solid ${C.gold}`, boxShadow: `0 0 24px ${rgba(C.gold, 0.5)}`, opacity: p}} />;
      })() : null}
      {LINES.map((l, i) => S.f >= l.at ? (
        <div key={i} style={{position: 'absolute', left: 1000, top: 300 + i * 100, width: 840, opacity: S.sp(l.at) * (cur === i ? 1 : 0.55), fontFamily: FONT, fontSize: 34, fontWeight: 700, color: cur === i ? C.text : C.dim, transform: `translateX(${(1 - S.sp(l.at)) * 30}px)`}}>
          <span style={{color: C.gold, marginRight: 14}}>—</span>{l.t}
        </div>
      ) : null)}
      {tOn ? (
        <div style={{position: 'absolute', left: 1000, top: 760, width: 840, opacity: S.sp('title'), transform: `scale(${0.92 + 0.08 * S.sp('title')})`, transformOrigin: '0 50%', fontFamily: FONT, fontSize: 92, fontWeight: 800, color: C.text, lineHeight: 1}}>
          Turn and <span style={{color: C.gold}}>Sew</span>
        </div>
      ) : null}
    </>
  );
};
