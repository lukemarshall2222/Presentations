// Chapters 0 and 1: cold open; talking to Scheme.
import React from 'react';
import {paper} from '@remotion/effects/paper';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring, interpolate, CL} from '../kit';
import {Listing, Code1, Tape, Fx, Illus, scm, charW, lerp, clamp01} from '../motifs';
import timingJson from '../timing.json';
import {LEAD} from '../timeline.mjs';

const TIMING = timingJson as Record<string, {words: {w: string; s: number}[]}>;
/** The frame (scene-local) of the nth word matching re in a scene's narration: follows the real audio once it exists. */
const wordF = (id: string, re: RegExp, nth = 0) => {
  let k = 0;
  for (const w of TIMING[id].words) if (re.test(w.w) && k++ === nth) return Math.round((w.s + LEAD) * 30) - 2;
  throw new Error(`${id}: no word ${re}`);
};

type K = string | number;
type SS = ReturnType<typeof useS>;
/** A frame a fraction of the way from one cue to the next ('END' = end of scene). */
const btw = (S: SS, a: K, b: K | 'END', fr: number) => {
  const fa = S.at(a), fb = b === 'END' ? S.dur - 12 : S.at(b);
  return Math.round(fa + (fb - fa) * fr);
};
const ez = (S: SS, f0: number, dur = 18) => interpolate(S.f, [f0, f0 + dur], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 24, w, center, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o}}>{children}</div>
);
const Mono: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.text, s = 34, o = 1, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'pre', opacity: o, ...style}}>{children}</div>
);
/** A value chip (a reply or an evaluated value). */
const Val: React.FC<{x: number; y: number; v: React.ReactNode; c?: string; s?: number; o?: number; style?: React.CSSProperties}> = ({x, y, v, c = C.teal, s = 34, o = 1, style}) => (
  <div style={{position: 'absolute', left: x, top: y, padding: `${s * 0.18}px ${s * 0.45}px`, borderRadius: 12, border: `3px solid ${rgba(c, 0.9)}`, background: rgba(c, 0.15), fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', opacity: o, ...style}}>{v}</div>
);
/** A cardboard box: what a name's tape gets stuck on. */
const CARD = '#a0794c', CARD2 = '#7d5b36';
const Crate: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; children?: React.ReactNode; edge?: string}> = ({x, y, w = 230, h = 120, o = 1, children, edge}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 10, background: `linear-gradient(180deg, ${CARD}, ${CARD2})`, border: `3px solid ${edge || '#5c4225'}`, boxShadow: '0 12px 30px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: '#1d150b'}}>
    {children}
  </div>
);
/** A glass bell jar (cloche) over (cx, base): the quoted item underneath is on display as itself. */
const BellJar: React.FC<{cx: number; base: number; w?: number; h?: number; drop?: number; red?: number}> = ({cx, base, w = 230, h = 200, drop = 1, red = 0}) => {
  const lift = (1 - drop) * 260;
  const col = red > 0 ? `rgba(255,107,122,${0.5 + 0.5 * red})` : 'rgba(210,235,255,0.75)';
  return (
    <svg style={{position: 'absolute', left: cx - w / 2 - 20, top: base - h - 30, overflow: 'visible'}} width={w + 40} height={h + 50}>
      <rect x={6} y={h + 22} width={w + 28} height={12} rx={6} fill="#5a6280" />
      <g transform={`translate(0,${-lift})`} opacity={drop > 0 ? Math.min(1, drop * 2) : 0}>
        <path d={`M20,${h + 22} L20,${h * 0.45} C20,${h * 0.05} ${w + 20},${h * 0.05} ${w + 20},${h * 0.45} L${w + 20},${h + 22}`} fill="rgba(180,215,255,0.12)" stroke={col} strokeWidth={red > 0 ? 5 : 3} />
        <circle cx={w / 2 + 20} cy={h * 0.13} r={11} fill="rgba(210,235,255,0.5)" stroke={col} strokeWidth={2} />
        <path d={`M44,${h * 0.75} L44,${h * 0.45} C44,${h * 0.25} ${w * 0.3},${h * 0.18} ${w * 0.42},${h * 0.17}`} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={5} strokeLinecap="round" />
      </g>
    </svg>
  );
};

// ================================================================ S0001 Five elementary functions
const FIVE = ['atom', 'eq', 'car', 'cdr', 'cons'];
const PAGE = {x: 150, y: 250, w: 1620, h: 470};
const INK = '#2b2418';
export const S0001: React.FC = () => {
  const S = useS();
  const t5 = S.at('five');
  const lifted = (i: number) => ez(S, t5 + i * 9, 26);
  const mg = (i: number) => S.lin('margin', 14, i * 26);
  const footX = (i: number) => 60 + 240 + i * 130; // x of word i on the page, relative to the page
  return (
    <>
      <H color={C.gold}>Five elementary functions</H>
      <In at={0} x={PAGE.x} y={PAGE.y} from="fade">
        <Fx w={PAGE.w} h={PAGE.h} effects={[paper({colorFront: '#cdbb94', colorBack: '#f6edd6', amount: 0.75, contrast: 0.25, roughness: 0.35, fiber: 0.45, crumples: 0.25, folds: 0.4, foldCount: 3, drops: 0.15, seed: 58})]}>
          <div style={{position: 'absolute', inset: 0, background: '#efe3c4', borderRadius: 6}} />
          <div style={{position: 'absolute', left: 1150, top: 0, bottom: 0, width: 2, background: 'rgba(170,60,50,0.45)'}} />
          <div style={{position: 'absolute', left: 60, top: 44, width: 1040, fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 35, lineHeight: 1.45, color: INK}}>
            “We shall first define a class of symbolic expressions in terms of ordered pairs and lists. Then we shall define five elementary functions and predicates, and build from them … an extensive class of functions …”
          </div>
          <div style={{position: 'absolute', left: 60, top: 300, fontFamily: 'Georgia, serif', fontSize: 28, fontWeight: 700, color: INK}}>J. McCarthy, 1960</div>
          <div style={{position: 'absolute', left: 60, top: 378, fontFamily: 'Georgia, serif', fontSize: 25, fontStyle: 'italic', color: rgba('#2b2418', 0.85)}}>the five:</div>
          {FIVE.map((w, i) => (
            <div key={w} style={{position: 'absolute', left: footX(i), top: 374, fontFamily: '"Courier New", monospace', fontSize: 30, fontWeight: 700, color: INK, opacity: 1 - 0.75 * lifted(i)}}>{w}</div>
          ))}
          {/* pencilled margin notes */}
          <div style={{position: 'absolute', left: 1190, top: 46, fontFamily: '"Bradley Hand","Segoe Print","Comic Sans MS",cursive', color: '#4a4a52', transform: 'rotate(-2deg)'}}>
            <div style={{fontSize: 36, fontWeight: 700, opacity: mg(0)}}>1958 · McCarthy</div>
            {['recursion', 'garbage collection', 'defined in itself'].map((t, i) => (
              <div key={t} style={{fontSize: 31, marginTop: 22, opacity: mg(i + 1)}}>– {t}</div>
            ))}
          </div>
        </Fx>
      </In>
      {/* the five words lift out of the page and settle in a row beneath it */}
      {FIVE.map((w, i) => {
        const p = lifted(i);
        if (p <= 0) return null;
        const x0 = PAGE.x + footX(i), y0 = PAGE.y + 374;
        const x1 = 330 + i * 270, y1 = 800;
        const x = lerp(x0, x1, p), y = lerp(y0, y1, p) - Math.sin(p * Math.PI) * 60;
        return (
          <div key={w} style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 3), fontFamily: MONO, fontSize: lerp(30, 54, p), fontWeight: 700, color: C.gold, padding: `${6 * p}px ${22 * p}px`, borderRadius: 14, border: `3px solid ${rgba(C.gold, 0.85 * p)}`, background: rgba(C.gold, 0.1 * p)}}>{w}</div>
        );
      })}
      <In at="five" d={60} x={330} y={905} w={1300}><Lab x={0} y={0} s={26}>the only building blocks the page needs</Lab></In>
    </>
  );
};

// ================================================================ S0002 Why Scheme
const SCOPE = (pname: string) => `(define x 1)\n(define (f) x)\n(define (g ${pname}) (f))\n(g 2)`;
const LEX1 = scm('(define x 1) (define (f) x) (define (g x) (f)) (g 2)');
const LEX2 = scm('(define x 1) (define (f) x) (define (g n) (f)) (g 2)');
// dynamic scope (by definition): f's free x is found in its caller g, when g has a local x
const DYN1 = '2', DYN2 = '1';
export const S0002: React.FC = () => {
  const S = useS();
  const tR = S.at('rename');
  const renamed = S.f >= tR + 14;
  const swap = interpolate(S.f, [tR + 4, tR + 14, tR + 24], [1, 0, 1], CL); // x fades out, n fades in
  const flip = S.f >= tR + 40;
  const flipP = ez(S, tR + 40, 14);
  const pname = renamed ? 'n' : 'x';
  const panel = (x: number, title: string, color: string, ans: string, note: string, dyn: boolean) => (
    <>
      <Listing x={x} y={300} w={780} s={34} title={title} color={color} code={SCOPE(pname) + '\n> ' + ans} />
      {/* the renamed parameter: x out, n in */}
      {S.f >= tR && S.f < tR + 26 ? (
        <div style={{position: 'absolute', left: x + 34 * 0.9 + charW(34) * 10 - 4, top: 300 + 34 * 0.78 * 1.2 + 34 * 0.68 + 1 + 34 * 0.5 + 2 * 34 * 1.42 - 4, width: charW(34) + 8, height: 34 * 1.42 + 4, borderRadius: 6, border: `3px solid ${rgba(C.gold, swap < 1 ? 1 : 0)}`}} />
      ) : null}
      <Lab x={x + 4} y={640} s={26} c={color} w={760}>{note}</Lab>
      {dyn && flip ? (
        <div style={{position: 'absolute', left: x + 330, top: 300 + 34 * 0.78 * 1.2 + 34 * 0.68 + 1 + 34 * 0.5 + 4 * 34 * 1.42, opacity: flipP, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.amber}}>was 2 → now 1</div>
      ) : null}
    </>
  );
  return (
    <>
      <H color={C.blue}>Why Scheme</H>
      <In at="untyped" x={136} y={214} from="fade"><Lab x={0} y={0} s={24} c={C.violet}>untyped · a functional subset: no assignment</Lab></In>
      <In at={0} d={6} x={100} y={0} from="fade">
        <div style={{position: 'absolute', left: 0, top: 0, width: 1720, height: 1080}}>
          <div style={{position: 'absolute', left: 1490, top: 250}}><Illus x={0} y={0} /></div>
        </div>
      </In>
      <In at={0} d={10} x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
          {panel(100, 'dynamic scope', C.amber, flip ? DYN2 : DYN1, "f's x is found in the caller, g", true)}
          {panel(1000, 'lexical scope', C.teal, renamed ? LEX2 : LEX1, "f's x is the one where f was written", false)}
        </div>
      </In>
      <In at="rename" d={52} x={100} y={720} w={780}>
        <div style={{boxSizing: 'border-box', borderRadius: 14, padding: '14px 22px', background: rgba(C.amber, 0.1), border: `2px solid ${rgba(C.amber, 0.55)}`}}>
          <T s={30} w={800} c={C.amber}>renaming a local changed the answer</T>
        </div>
      </In>
      <In at="rename" d={52} x={1000} y={720} w={780}>
        <div style={{boxSizing: 'border-box', borderRadius: 14, padding: '14px 22px', background: rgba(C.teal, 0.08), border: `2px solid ${rgba(C.teal, 0.45)}`}}>
          <T s={30} w={700} c={C.teal}>the answer doesn't move</T>
        </div>
      </In>
    </>
  );
};

// ================================================================ S0101 Expressions and definitions
const PI = scm('pi');
const PI_LIT = scm('3.14159');
export const S0101: React.FC = () => {
  const S = useS();
  const t0 = 20; // tape torn and pressed on
  const tapeP = S.sp(0, t0, {damping: 12});
  const tR = S.at('read');
  const slide = ez(S, tR + 14, 22);
  const echoAt = btw(S, 'read', 'rules', 0.55);
  const code = [
    '(define pi 3.14159)',
    ...(S.f >= tR ? ['pi'] : []),
    ...(S.f >= tR + 36 ? ['> ' + PI] : []),
    ...(S.f >= echoAt ? ['3.14159'] : []),
    ...(S.f >= echoAt + 16 ? ['> ' + PI_LIT] : []),
    ...(S.on('rules') ? ['; comments start with a semicolon'] : []),
  ].join('\n');
  const tRu = S.at('rules');
  const badFall = interpolate(S.f, [tRu + 50, tRu + 85], [0, 1], CL);
  return (
    <>
      <H color={C.teal}>Expressions and definitions</H>
      <Listing x={100} y={270} w={900} s={36} title="interpreter" code={code} />
      <Lab x={1480} y={385} s={26}>bind a name to a value</Lab>
      <Crate x={1150} y={330} w={300} h={140}>{PI_LIT}</Crate>
      {/* the strip of tape: torn off, written on, pressed onto the box */}
      <Tape x={lerp(1560, 1190, clamp01(tapeP))} y={lerp(250, 300, clamp01(tapeP))} t="pi" s={40} rot={lerp(14, -4, clamp01(tapeP))} o={S.lin(0, 8, 4)} />
      {/* reading the tape: the value slides out to the reply */}
      {S.on('read') ? (
        <>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
            <path d="M 260,402 C 600,500 900,430 1180,330" fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 10" opacity={S.lin('read', 10) * (1 - S.lin('read', 10, 50))} />
          </svg>
          {slide < 1 ? <Val x={lerp(1180, 175, slide)} y={lerp(360, 418, slide)} v={PI} o={slide > 0 ? 1 : 0} s={32} /> : null}
          <Lab x={1150} y={500} s={26} c={C.gold} o={S.lin('read', 12)}>pi: read the tape</Lab>
          <Lab x={1150} y={545} s={26} c={C.teal} o={S.lin(echoAt, 12)}>3.14159: no tape needed, it comes straight back</Lab>
        </>
      ) : null}
      {S.on('rules') ? (
        <>
          <Crate x={1150} y={650} w={300} h={110} o={S.lin('rules', 10)}><span style={{fontSize: 26, color: '#3b2a15'}}>a value</span></Crate>
          <Tape x={1170} y={610} t="back-at-5:00pm" s={30} rot={-3} o={S.lin('rules', 10, 12)} />
          <Tape x={1500 + badFall * 40} y={640 + badFall * badFall * 300} t="long(name" s={30} rot={-6 + badFall * 70} o={S.lin('rules', 10, 30) * (1 - badFall)} />
          <Lab x={1490} y={690} s={28} c={C.red} o={S.lin('rules', 12, 70)}>no parentheses in names</Lab>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0102 Parentheses around everything
const V35 = scm('(* 5 7)'), V39 = scm('(+ 4 (* 5 7))');
/** A pleated paper fan, pivot at (cx, cy), opening upward with the given spread (degrees). */
const Fan: React.FC<{cx: number; cy: number; r: number; spread: number; c: string; pleats?: number; o?: number}> = ({cx, cy, r, spread, c, pleats = 12, o = 1}) => {
  if (spread < 0.5) return null;
  const a0 = -spread / 2, step = spread / pleats;
  const pt = (a: number, rr: number) => `${cx + rr * Math.sin(a * Math.PI / 180)},${cy - rr * Math.cos(a * Math.PI / 180)}`;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1} height={1}>
      {Array.from({length: pleats}, (_, i) => (
        <polygon key={i} points={`${cx},${cy} ${pt(a0 + i * step, r)} ${pt(a0 + (i + 1) * step, r)}`} fill={rgba(c, i % 2 ? 0.2 : 0.32)} stroke={rgba(c, 0.6)} strokeWidth={1.5} />
      ))}
      <circle cx={cx} cy={cy} r={8} fill={c} />
    </svg>
  );
};
export const S0102: React.FC = () => {
  const S = useS();
  const s = 64, cw = charW(s), X0 = 170, Y = 560;
  const text = '(+ 4 (* 5 7))';
  const fIn = wordF('S0102', /^thirty-five/), fOut = wordF('S0102', /^thirty-nine/);
  const pIn = ez(S, fIn, 22), pOut = ez(S, fOut, 22);
  const inner = {a: 5, b: 11}, outer = {a: 0, b: 12};
  const mid = (sp: {a: number; b: number}) => X0 + ((sp.a + sp.b + 1) / 2) * cw;
  const tG = S.at('general');
  // operands fold in a shuffled order, then E1 is applied
  const ORDER = [3, 1, 2]; // E4, E2, E3
  const foldAt = (k: number) => tG + 40 + ORDER.indexOf(k) * 26;
  const applyAt = tG + 40 + 3 * 26 + 20;
  const silly = S.on('silly');
  return (
    <>
      <H color={C.blue}>Parentheses around everything</H>
      <In at="fan" d={6} x={100} y={240}>
        <div style={{display: 'flex', gap: 60, alignItems: 'baseline'}}>
          <T s={30} w={700} c={C.dim}>5 × 7 &nbsp;→&nbsp; <span style={{fontFamily: MONO, color: C.text}}>(* 5 7)</span></T>
          <T s={30} w={700} c={C.dim}>4 + 5 × 7 &nbsp;→&nbsp; <span style={{fontFamily: MONO, color: C.text}}>(+ 4 (* 5 7))</span></T>
        </div>
      </In>
      {/* the two fans */}
      <In at="fan" d={14} x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
          <Fan cx={mid(outer)} cy={Y + 150} r={330} spread={150 * (1 - pOut)} c={C.blue} pleats={16} />
          <Fan cx={mid(inner)} cy={Y + 120} r={190} spread={150 * (1 - pIn) * (1 - pOut)} c={C.gold} pleats={10} />
          {/* the text on the fans */}
          <div style={{position: 'absolute', left: X0, top: Y, fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre', color: C.text, opacity: 1 - pOut}}>
            {text.split('').map((ch, i) => {
              const inIn = i >= inner.a && i <= inner.b;
              return <span key={i} style={{opacity: inIn ? 1 - pIn : 1, color: ch === '(' || ch === ')' ? (inIn ? C.gold : C.blue) : undefined}}>{ch}</span>;
            })}
          </div>
          {pIn > 0 && pOut < 1 ? <Val x={mid(inner) - 52} y={Y - 4} v={V35} c={C.gold} s={56} o={pIn * (1 - pOut)} /> : null}
          {pOut > 0 ? <Val x={mid(outer) - 56} y={Y + 70} v={V39} c={C.blue} s={64} o={pOut} /> : null}
          <Lab x={X0} y={Y + 190} s={28} c={C.teal} o={ez(S, fOut + 14, 16)}>operands first, then the operator</Lab>
        </div>
      </In>
      {/* the general form */}
      {S.on('general') ? (
        <div style={{position: 'absolute', left: 1090, top: 330, width: 740, height: 400, boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${rgba(C.slate, 0.35)}`, background: rgba(C.panel, 0.6), opacity: S.lin('general', 10)}}>
          <Mono x={30} y={24} s={40}>(E₁ E₂ E₃ E₄)</Mono>
          {[0, 1, 2, 3].map(k => {
            const fold = k === 0 ? ez(S, applyAt, 14) : ez(S, foldAt(k), 18);
            const cx = 110 + k * 170;
            return (
              <React.Fragment key={k}>
                <Fan cx={cx} cy={260} r={80} spread={130 * (1 - fold)} c={k === 0 ? C.violet : C.teal} pleats={7} />
                <Mono x={cx - 30} y={205} s={34} o={1 - fold}>E{'₁₂₃₄'[k]}</Mono>
                {fold > 0 ? <Mono x={cx - 30} y={225} s={34} c={k === 0 ? C.violet : C.teal} o={fold}>{k === 0 ? 'apply' : 'v' + '₁₂₃₄'[k]}</Mono> : null}
              </React.Fragment>
            );
          })}
          <Lab x={30} y={300} s={24} c={C.amber} o={ez(S, foldAt(1), 14)}>order unspecified</Lab>
          <Lab x={30} y={338} s={24} c={C.teal} o={ez(S, applyAt + 10, 14)}>all operands before the operator: call-by-value</Lab>
        </div>
      ) : null}
      {/* Lots of Silly Parentheses */}
      {silly ? (
        <>
          <Code1 x={170} y={830} t="(+ 4 (* 5 7))" s={58} o={S.lin('silly', 10)} />
          <Lab x={720} y={828} s={34} c={C.text} o={S.lin('silly', 10, 6)}>“Lots of Silly Parentheses”</Lab>
          <Lab x={720} y={880} s={28} c={C.dim} o={S.lin('silly', 12, 60)}>the marks of the expression are the marks of the list: programs as data</Lab>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0103 Functions with and without names
const SQ5 = scm('(square 5)');
const LAM5 = scm('((lambda (x) (* x x)) 5)');
/** A function box: an input slot on the left, an output slot on the right. */
const FnBox: React.FC<{x: number; y: number; body: string; tape?: string; tapeP?: number; inV?: string; outV?: string; p?: number; o?: number}> = ({x, y, body, tape, tapeP = 1, inV, outV, p = 0, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <Crate x={0} y={0} w={260} h={110}><span style={{fontSize: 28}}>{body}</span></Crate>
    {tape ? <Tape x={lerp(120, 30, clamp01(tapeP))} y={lerp(-90, -26, clamp01(tapeP))} t={tape} s={30} rot={lerp(10, -4, clamp01(tapeP))} o={clamp01(tapeP * 2)} /> : null}
    {inV && p > 0 && p < 0.5 ? <Val x={lerp(-150, -10, p * 2)} y={30} v={inV} c={C.gold} s={30} o={1 - p * 1.6} /> : null}
    {outV && p >= 0.5 ? <Val x={lerp(240, 320, (p - 0.5) * 2)} y={30} v={outV} c={C.teal} s={30} /> : null}
  </div>
);
export const S0103: React.FC = () => {
  const S = useS();
  const tL = S.at('lambda'), tN = S.at('noname');
  const TTAPE = wordF('S0103', /^giving/);
  const p1 = interpolate(S.f, [30, 80], [0, 1], CL);
  const p2 = interpolate(S.f, [tL + 50, tL + 100], [0, 1], CL);
  const tapeLate = S.sp(TTAPE, 0, {damping: 12});
  const search = ez(S, tN + 30, 30);
  return (
    <>
      <H color={C.violet}>Functions with and without names</H>
      {/* with a name */}
      <Listing x={100} y={265} w={760} s={30} code={`(define (square x) (* x x))\n(square 5)\n> ${SQ5}`} />
      <FnBox x={1150} y={300} body="(* x x)" tape="square" tapeP={S.sp(0, 10, {damping: 12})} inV="5" outV={SQ5} p={p1} />
      {/* without */}
      {S.on('lambda') ? (
        <>
          <Listing x={100} y={480} w={760} s={30} o={S.lin('lambda', 10)} code={`((lambda (x) (* x x)) 5)\n> ${LAM5}`} />
          <FnBox x={1150} y={510} body="(* x x)" inV="5" outV={LAM5} p={p2} o={S.lin('lambda', 10)} />
          <Lab x={1150} y={640} s={24} c={C.violet} o={S.lin('lambda', 10, 10) * (1 - S.lin(TTAPE, 10))}>lambda: no tape</Lab>
          {S.f >= TTAPE ? (
            <>
              <Code1 x={100} y={650} t="(define square (lambda (x) (* x x)))" s={28} o={S.lin(TTAPE, 10)} />
              <Tape x={lerp(1300, 1180, clamp01(tapeLate))} y={lerp(400, 484, clamp01(tapeLate))} t="square" s={30} rot={lerp(10, -4, clamp01(tapeLate))} o={clamp01(tapeLate * 2)} />
            </>
          ) : null}
        </>
      ) : null}
      {/* no name to call */}
      {S.on('noname') ? (
        <>
          <Crate x={1150} y={790} w={300} h={130} o={S.lin('noname', 10)}><span style={{fontSize: 24}}>(… (? (- n 1)) …)</span></Crate>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
            <path d={`M 1270,835 C 1230,730 1380,720 ${lerp(1330, 1370, search)},770`} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="420" strokeDashoffset={420 * (1 - search)} />
          </svg>
          <div style={{position: 'absolute', left: 1330, top: 760, width: 110, height: 26, borderRadius: 4, border: `2px dashed ${rgba('#3b2a15', 0.8)}`, opacity: search}} />
          <Lab x={1480} y={800} s={28} c={C.amber} o={ez(S, tN + 60, 14)}>no name to call</Lab>
          <Lab x={100} y={790} s={28} c={C.text} w={900} o={S.lin('noname', 12)}>benefit: a function value can appear anywhere in an expression</Lab>
          <Lab x={100} y={850} s={28} c={C.amber} w={900} o={ez(S, tN + 60, 14)}>cost: with no name, it can't call itself directly</Lab>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0104 Conditionals
const QUEUE = ['0', "'no", '#t', '#f'];
const DOOR = QUEUE.map(v => scm(`(if ${v} 'true 'false)`)); // which door each value goes through
const FACT5 = scm('(fact 5)');
const Door: React.FC<{x: number; y: number; label: string; c: string; open: boolean}> = ({x, y, label, c, open}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 170, height: 300}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: '10px 10px 0 0', background: open ? '#0a0f1f' : rgba(c, 0.35), border: `5px solid ${c}`, boxSizing: 'border-box'}} />
    {!open ? <div style={{position: 'absolute', right: 22, top: 150, width: 14, height: 14, borderRadius: 7, background: c}} /> : null}
    <div style={{position: 'absolute', left: 0, right: 0, top: -50, textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c}}>{label}</div>
  </div>
);
const Bouncer: React.FC<{x: number; y: number; check: number}> = ({x, y, check}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={140} height={300}>
    <circle cx={60} cy={40} r={30} fill="#3a4466" stroke={C.slate} strokeWidth={3} />
    <rect x={18} y={74} width={84} height={150} rx={26} fill="#252d48" stroke={C.slate} strokeWidth={3} />
    <rect x={30} y={226} width={24} height={70} fill="#252d48" stroke={C.slate} strokeWidth={3} />
    <rect x={66} y={226} width={24} height={70} fill="#252d48" stroke={C.slate} strokeWidth={3} />
    <g transform="translate(78,110) rotate(-8)">
      <rect x={0} y={0} width={68} height={88} rx={6} fill="#e9e1cc" stroke={check > 0 ? C.gold : '#8a8a8a'} strokeWidth={check > 0 ? 5 : 2} />
      <text x={34} y={22} textAnchor="middle" fontFamily={FONT} fontSize={13} fontWeight={800} fill="#333">GUEST LIST</text>
      <text x={34} y={60} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill="#b02030">#f</text>
    </g>
  </svg>
);
export const S0104: React.FC = () => {
  const S = useS();
  const t0 = S.at('door') + 30, STEP = 62;
  const BX = 560, DF = 740, DT = 1000, QY = 640;
  const pos = (i: number) => {
    const s0 = t0 + i * STEP;
    const walk = ez(S, s0, 18), go = ez(S, s0 + 34, 22);
    const toFalse = DOOR[i] === 'false';
    const nTrueBefore = DOOR.slice(0, i).filter(d => d === 'true').length;
    const qx = 430 - i * 120;
    const bx = BX - 40;
    const dx = toFalse ? DF + 40 : DT + 30, dy = toFalse ? 470 : 390 + nTrueBefore * 70;
    const x = go > 0 ? lerp(bx, dx, go) : lerp(qx, bx, walk);
    const y = go > 0 ? lerp(QY, dy, go) - Math.sin(go * Math.PI) * 70 : QY;
    return {x, y, checking: S.f >= s0 + 18 && S.f < s0 + 34};
  };
  const checking = QUEUE.some((_, i) => pos(i).checking);
  const tF = S.at('fact');
  const tick = (k: number) => S.f >= tF + 40 + k * 16;
  return (
    <>
      <H color={C.red}>Conditionals</H>
      <Door x={DF} y={360} label="false" c={C.red} open={false} />
      <Door x={DT} y={360} label="true" c={C.green} open={true} />
      <Bouncer x={BX + 30} y={360} check={checking ? 1 : 0} />
      {QUEUE.map((v, i) => {
        const p = pos(i);
        return <Val key={v} x={p.x} y={p.y} v={v} s={34} c={DOOR[i] === 'false' ? C.red : C.green} style={{zIndex: 5}} />;
      })}
      <Lab x={100} y={720} s={26} c={C.dim} o={S.lin('door', 12, 10)}>only #f counts as false; everything else is true</Lab>
      {/* predicates */}
      {S.on('preds') ? (
        <div style={{position: 'absolute', left: 1330, top: 360}}>
          <Lab x={0} y={0} s={26} c={C.dim} o={S.lin('preds', 10)}>predicates</Lab>
          {['number', 'symbol', 'equal'].map((p, i) => (
            <In key={p} at="preds" d={8 + i * 10} x={0} y={50 + i * 84} from="down">
              <div style={{fontFamily: MONO, fontSize: 42, fontWeight: 700, color: C.text}}>{p}<span style={{color: C.gold, textShadow: `0 0 14px ${rgba(C.gold, 0.8)}`}}>?</span></div>
            </In>
          ))}
        </div>
      ) : null}
      {/* factorial under the if */}
      {S.on('fact') ? (
        <>
          <Listing x={100} y={780} w={1000} s={28} o={S.lin('fact', 10)} code={`(define (fact n)\n  (if (= n 0) 1 (* n (fact (- n 1)))))`} />
          <div style={{position: 'absolute', left: 1160, top: 790, opacity: S.lin('fact', 10)}}>
            <Lab x={0} y={0} s={24} c={C.dim}>(fact 5): which branch?</Lab>
            {[5, 4, 3, 2, 1, 0].map((n, k) => (
              <div key={n} style={{position: 'absolute', left: k * 82, top: 44, width: 70, height: 70, borderRadius: 12, boxSizing: 'border-box', border: `3px solid ${n === 0 ? C.gold : C.blue}`, background: tick(k) ? rgba(n === 0 ? C.gold : C.blue, 0.35) : 'transparent', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>n={n}</div>
            ))}
            <Lab x={0} y={128} s={22} c={C.blue} o={tick(0) ? 1 : 0}>recursive branch × 5</Lab>
            <Lab x={330} y={128} s={22} c={C.gold} o={tick(5) ? 1 : 0}>base case × 1</Lab>
            {tick(6) ? <Val x={520} y={-14} v={`→ ${FACT5}`} c={C.teal} s={30} o={ez(S, tF + 40 + 6 * 16, 12)} /> : null}
          </div>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0105 let and let*
const LET25 = scm('(let ((three-sq (square 3)) (four-sq (square 4))) (+ three-sq four-sq))');
const LET18 = scm('(let ((three-sq (square 3))) (+ three-sq three-sq))');
const LET_Y = scm('(define x 0) (let ((x 2) (y x)) y)');
const LETS_Y = scm('(define x 0) (let* ((x 2) (y x)) y)');
const OUTER_X = scm('(define x 0) x');
/** A starting gun, fired at frame f0 (muzzle flash). */
const Gun: React.FC<{x: number; y: number; f0: number; label?: string}> = ({x, y, f0, label}) => {
  const S = useS();
  const flash = interpolate(S.f, [f0, f0 + 4, f0 + 14], [0, 1, 0], CL);
  return (
    <div style={{position: 'absolute', left: x, top: y}}>
      <svg width={150} height={90} style={{overflow: 'visible'}}>
        <rect x={10} y={20} width={90} height={22} rx={6} fill="#5a6280" stroke={C.slate} strokeWidth={2} />
        <rect x={14} y={38} width={26} height={44} rx={6} fill="#3a4466" stroke={C.slate} strokeWidth={2} transform="rotate(-12 27 60)" />
        <polygon points="112,31 150,10 138,31 150,52" fill={C.gold} opacity={flash} />
        <circle cx={118} cy={31} r={10 + flash * 14} fill={rgba(C.gold, 0.5 * flash)} />
      </svg>
      {label ? <div style={{position: 'absolute', left: 0, top: 86, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>{label}</div> : null}
    </div>
  );
};
const EnvBox: React.FC<{x: number; y: number; name: string; v: string; o?: number; tp?: number; c?: string}> = ({x, y, name, v, o = 1, tp = 1, c}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <Crate x={0} y={0} w={130} h={76} edge={c}><span style={{fontSize: 32}}>{v}</span></Crate>
    <Tape x={lerp(60, 8, clamp01(tp))} y={lerp(-70, -22, clamp01(tp))} t={name} s={26} rot={-4} o={clamp01(tp * 2)} />
  </div>
);
export const S0105: React.FC = () => {
  const S = useS();
  const pre = !S.on('q');
  const ans = S.on('ans');
  const tA = S.at('ans'), tS = S.at('starans');
  const g1 = tA + 16; // let: one gun
  const evalP = ez(S, g1 + 2, 16);
  const bindP = S.sp(g1 + 34, 0, {damping: 12});
  const s1 = tS + 10, s2 = tS + 50; // let*: two guns
  const sb1 = S.sp(s1 + 14, 0, {damping: 12}), se2 = ez(S, s2 + 2, 16), sb2 = S.sp(s2 + 22, 0, {damping: 12});
  return (
    <>
      <H color={C.green}>let and let*</H>
      {pre ? (
        <>
          <Listing x={100} y={270} w={1080} s={30} code={`(let ((three-sq (square 3))\n      (four-sq (square 4)))\n  (+ three-sq four-sq))\n> ${LET25}\n(let ((three-sq (square 3)))\n  (+ three-sq three-sq))\n> ${LET18}`} hl={[{at: btw(S, 'name', 'star', 0.62), a: 5, b: 7, c: C.green}]} />
          <In at="name" d={12} x={1250} y={290} w={560}><T s={28} w={600} c={C.text} lh={1.35}>let: evaluate <b>all</b> the expressions, then bind each name</T></In>
          <In at="star" x={1250} y={470} w={560}><T s={28} w={600} c={C.amber} lh={1.35}>let*: each name is bound before the next expression is evaluated</T></In>
        </>
      ) : (
        <>
          <div style={{position: 'absolute', left: 100, top: 290, width: 1100, height: 190, boxSizing: 'border-box', borderRadius: 18, background: rgba(C.amber, 0.1), border: `2px solid ${rgba(C.amber, 0.6)}`, padding: '18px 28px', opacity: S.lin('q', 10)}}>
            <T s={22} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>try it</T>
            <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text, marginTop: 10, whiteSpace: 'pre', lineHeight: 1.35}}>{'(define x 0)\n(let ((x 2) (y x)) y)   = ?'}</div>
          </div>
          <Ring x={1500} y={385} />
        </>
      )}
      {ans ? (
        <>
          <Lab x={100} y={226} s={24} c={C.dim} o={S.lin('ans', 12)}>three-sq: computed once, used twice: {LET18}</Lab>
          {/* let: one gun, both read the panel as it stands */}
          <div style={{position: 'absolute', left: 100, top: 530, width: 800, height: 450, boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${rgba(C.green, 0.45)}`, background: rgba(C.panel, 0.55), opacity: S.lin('ans', 10)}}>
            <Mono x={24} y={16} s={28} c={C.green}>(let ((x 2) (y x)) y)</Mono>
            <Lab x={24} y={70} s={22}>outer environment</Lab>
            <EnvBox x={40} y={130} name="x" v={OUTER_X} />
            <Gun x={260} y={120} f0={g1} label="one gun" />
            <Val x={460} y={110} v="2" c={C.gold} s={30} o={evalP} />
            <Val x={460} y={180} v={`x → ${OUTER_X}`} c={C.gold} s={30} o={evalP} />
            {S.f >= g1 + 34 ? (
              <>
                <EnvBox x={40} y={300} name="x" v="2" tp={bindP} c={C.green} />
                <EnvBox x={260} y={300} name="y" v={OUTER_X} tp={bindP} c={C.green} />
              </>
            ) : null}
            <Val x={520} y={316} v={`y = ${LET_Y}`} c={C.green} s={36} o={ez(S, g1 + 56, 12)} />
          </div>
          {/* let*: two guns, one after the other */}
          {S.on('starans') ? (
            <div style={{position: 'absolute', left: 1000, top: 530, width: 820, height: 450, boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${rgba(C.amber, 0.45)}`, background: rgba(C.panel, 0.55), opacity: S.lin('starans', 10)}}>
              <Mono x={24} y={16} s={28} c={C.amber}>(let* ((x 2) (y x)) y)</Mono>
              <Lab x={24} y={70} s={22}>outer environment</Lab>
              <EnvBox x={40} y={130} name="x" v={OUTER_X} />
              <Gun x={240} y={120} f0={s1} label="gun 1: x" />
              <Gun x={440} y={120} f0={s2} label="gun 2: y" />
              {S.f >= s1 + 14 ? <EnvBox x={40} y={300} name="x" v="2" tp={sb1} c={C.amber} /> : null}
              <Val x={640} y={150} v="x → 2" c={C.gold} s={28} o={se2} />
              {S.f >= s2 + 22 ? <EnvBox x={260} y={300} name="y" v={LETS_Y} tp={sb2} c={C.amber} /> : null}
              <Val x={520} y={316} v={`y = ${LETS_Y}`} c={C.amber} s={36} o={ez(S, s2 + 44, 12)} />
            </div>
          ) : null}
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0106 Quoting
const QPI = scm("'pi"), QPI2 = scm('(quote pi)');
const F6 = scm('(define f *) (f 2 3)');
const FERR = scm("(define f '*) (f 2 3)");
export const S0106: React.FC = () => {
  const S = useS();
  const tJ = wordF('S0106', /^Quoted/);
  const morph = ez(S, wordF('S0106', /^evaluates/), 20);
  const jarDrop = ez(S, tJ, 26);
  const tS = S.at('star'), tE = S.at('err');
  const p6 = interpolate(S.f, [tS + 50, tS + 100], [0, 1], CL);
  const redP = ez(S, tE + 70, 12);
  const isErr = FERR.startsWith('ERROR');
  return (
    <>
      <H color={C.gold}>Quoting</H>
      {/* unquoted pi: the tape is read, the word becomes its value */}
      <Lab x={150} y={265} s={26} c={C.dim}>unquoted: a name</Lab>
      <Mono x={190} y={460} s={64} o={1 - morph}>pi</Mono>
      <Mono x={150} y={460} s={56} c={C.teal} o={morph}>{scm('pi')}</Mono>
      <Tape x={180} y={555} t="pi" s={28} rot={-3} />
      {/* quoted pi: the bell jar */}
      <Lab x={720} y={265} s={26} c={C.dim}>quoted: a symbol</Lab>
      <Mono x={720} y={310} s={30} c={C.gold}>{"'pi  (quote pi)"}</Mono>
      <Mono x={830} y={470} s={60}>{QPI}</Mono>
      <BellJar cx={866} base={570} w={200} h={160} drop={jarDrop} />
      <Lab x={1010} y={490} s={26} c={C.text} o={ez(S, tJ + 20, 12)}>stays {QPI === QPI2 ? QPI : '?'}: on display as itself</Lab>
      {/* f as a function, then as a symbol */}
      {S.on('star') ? (
        <>
          <Listing x={100} y={650} w={700} s={30} o={S.lin('star', 10)} code={`(define f *)\n(f 2 3)\n> ${F6}`} />
          <Crate x={960} y={680} w={200} h={100} o={S.lin('star', 10)}><span style={{fontSize: 44}}>×</span></Crate>
          <Tape x={980} y={652} t="f" s={30} rot={-4} o={S.lin('star', 10, 16)} />
          {p6 > 0 && p6 < 0.5 ? <Val x={lerp(830, 950, p6 * 2)} y={700} v="2 3" c={C.gold} s={28} o={1 - p6} /> : null}
          {p6 >= 0.5 ? <Val x={lerp(1150, 1220, (p6 - 0.5) * 2)} y={700} v={F6} c={C.teal} s={30} /> : null}
        </>
      ) : null}
      {S.on('err') ? (
        <>
          <Listing x={100} y={840} w={700} s={30} o={S.lin('err', 10)} code={`(define f '*)\n(f 2 3)\n> ${isErr ? 'error: not a procedure' : FERR}`} />
          <Mono x={1450} y={870} s={56} o={S.lin('err', 10)}>*</Mono>
          <BellJar cx={1466} base={960} w={170} h={140} drop={ez(S, tE + 8, 22)} red={redP} />
          <Tape x={1390} y={922} t="f" s={28} rot={-4} o={S.lin('err', 10, 36)} />
          <Lab x={1575} y={870} s={28} c={C.red} o={redP}>not a procedure</Lab>
          <Lab x={1575} y={910} s={22} c={C.dim} o={redP}>(Scheme's word for a function)</Lab>
        </>
      ) : null}
    </>
  );
};
