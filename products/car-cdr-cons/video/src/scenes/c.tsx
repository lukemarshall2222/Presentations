// Chapters 4 and 5: the differentiator (the jeweller's loupe, periscopes, mise en place) and the simplifier
// (a printed form, a distillation train, a garden bed). Every value, list and tree comes from the Scheme engine.
import React from 'react';
import {C, FONT, MONO, In, H, rgba, useS, Arrow, Ring, interpolate, CL} from '../kit';
import {scm, evalV, ListTree, Listing, Code1, PRELUDE, Illus, lerp, clamp01, charW, treeLayout} from '../motifs';
import timingJson from '../timing.json';
import {LEAD} from '../timeline.mjs';

type SS = ReturnType<typeof useS>;
type Kk = string | number;
/** A frame a fraction f of the way from cue a to cue b ('END' = end of the scene). */
const btw = (S: SS, a: Kk | 'END', b: Kk | 'END', f: number) => {
  const A = a === 'END' ? S.dur - 20 : S.at(a), B = b === 'END' ? S.dur - 20 : S.at(b);
  return Math.round(A + (B - A) * f);
};
const ramp = (S: SS, fr: number, len = 14) => interpolate(S.f, [fr, fr + len], [0, 1], CL);
const ez = (S: SS, fr: number, len = 18) => interpolate(S.f, [fr, fr + len], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
/** Frames of a sequence of spoken words, each found after the previous (lower case, punctuation stripped). */
const timing = timingJson as Record<string, {words: {w: string; s: number}[]}>;
const wseq = (id: string, words: string[]): number[] => {
  const ws = timing[id].words; const out: number[] = []; let j = 0;
  for (const w of words) {
    while (j < ws.length && ws[j].w.toLowerCase().replace(/[^a-z0-9-]/g, '') !== w) j++;
    if (j >= ws.length) throw new Error(`${id}: no word ${w}`);
    out.push(Math.max(0, Math.round((ws[j].s + LEAD) * 30) - 2)); j++;
  }
  return out;
};
/** Checks that a reformatted listing is the same code as the definition it shows. */
const same = (pretty: string, orig: string) => {
  const n = (s: string) => s.replace(/\s+/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')').trim();
  if (n(pretty) !== n(orig)) throw new Error('listing differs from its definition: ' + n(pretty));
  return pretty;
};
const Cap: React.FC<{x: number; y: number; w?: number; c?: string; s?: number; o?: number; center?: boolean; children?: React.ReactNode}> = ({x, y, w, c = C.text, s = 28, o = 1, center, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, lineHeight: 1.3, whiteSpace: w ? undefined : 'nowrap'}}>{children}</div>
);
const Mono: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; children?: React.ReactNode}> = ({x, y, c = C.text, s = 28, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'pre', opacity: o}}>{children}</div>
);
const W = (t: string, s: number) => t.length * charW(s);

// ================================================================ S0401 Syntax-directed differentiation: the loupe
const D_CODE = same(`(define (d x E)
  (cond ((constant? E) (diff-constant x E))
        ((variable? E) (diff-variable x E))
        ((sum? E) (diff-sum x E))
        ((product? E) (diff-product x E))
        (else (error "d: cannot parse" E))))`, PRELUDE.d);
const PREDS = ['constant?', 'variable?', 'sum?', 'product?'];
const WORK = ['diff-constant', 'diff-variable', 'diff-sum', 'diff-product'];
const KINDS = ['constant', 'variable', 'sum', 'product'];
const kindOf = (e: string) => PREDS.findIndex(p => scm(`(${p} '${e})`) === '#t');
const EXS = ['5', 'v', '(+ u v w)', '(* v (+ u v w))'];
const BAD = '(- v 1)';
const headOf = (e: string) => e.startsWith('(') ? scm(`(car '${e})`) : e;
const readsAs = (e: string) => {
  if (scm(`(number? '${e})`) === '#t') return 'a number';
  if (scm(`(symbol? '${e})`) === '#t') return 'a symbol';
  return `a list headed by ${headOf(e)}`;
};
/** A jeweller's loupe centred at (cx, cy), magnifying one token. */
const Loupe: React.FC<{cx: number; cy: number; r?: number; t: string; o?: number}> = ({cx, cy, r = 60, t, o = 1}) => (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <div style={{position: 'absolute', left: cx + r - 6, top: cy - 15, width: 130, height: 30, borderRadius: 12, background: 'linear-gradient(180deg,#5a3d22,#8a6238,#5a3d22)', transform: 'rotate(-22deg)', transformOrigin: 'left center', boxShadow: '0 6px 14px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{transform: 'rotate(22deg)', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: '#f4e2c0'}}>d</div>
    </div>
    <div style={{position: 'absolute', left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: '50%', boxSizing: 'border-box', border: '10px solid #c9a24a', background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.22), rgba(20,30,60,0.92) 60%)', boxShadow: '0 10px 26px rgba(0,0,0,0.55), inset 0 0 18px rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: t.length > 2 ? 34 : 58, fontWeight: 700, color: C.gold}}>{t}</div>
  </div>
);
/** A card that flips (p 0 → 1) from its patterned back to its face: kind, check and work. */
const FlipCard: React.FC<{x: number; y: number; w: number; h: number; p: number; kind: string; check: string; work: string; lit?: number}> = ({x, y, w, h, p, kind, check, work, lit = 0}) => {
  const front = p >= 0.5, sx = Math.max(0.02, Math.abs(Math.cos(Math.PI * p)));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scaleX(${sx})`}}>
      {front ? (
        <div style={{width: w, height: h, boxSizing: 'border-box', borderRadius: 16, background: '#141d3a', border: `3px solid ${rgba(C.gold, 0.5 + 0.5 * lit)}`, boxShadow: lit ? `0 0 26px ${rgba(C.gold, 0.35 * lit)}` : '0 10px 24px rgba(0,0,0,0.4)', display: 'flex', flexDirection: 'column'}}>
          <div style={{padding: '14px 0 10px', textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.text, borderBottom: `2px solid ${C.line}`}}>{kind}</div>
          <div style={{flex: 1, padding: '10px 12px', borderBottom: `2px dashed ${C.line}`}}>
            <div style={{fontFamily: FONT, fontSize: 17, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>check</div>
            <div style={{fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.teal, marginTop: 4, whiteSpace: 'nowrap'}}>{check}</div>
          </div>
          <div style={{flex: 1, padding: '10px 12px'}}>
            <div style={{fontFamily: FONT, fontSize: 17, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>work</div>
            <div style={{fontFamily: MONO, fontSize: 18, fontWeight: 700, color: C.gold, marginTop: 4, whiteSpace: 'nowrap'}}>{work}</div>
          </div>
        </div>
      ) : (
        <div style={{width: w, height: h, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.line}`, background: `repeating-linear-gradient(45deg, #1f2b55 0 14px, #18224a 14px 28px)`, boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}} />
      )}
    </div>
  );
};
export const S0401: React.FC = () => {
  const S = useS();
  const [fKind, ...fEx] = wseq('S0401', ['kind', 'constant', 'variable', 'sum', 'product']);
  const fChips = wseq('S0401', ['syntax-directed', 'expressions', 'higher-order']);
  const cardsAt = S.at('cards'), errAt = S.at('error');
  const flipAt = [0, 1, 2, 3].map(i => cardsAt + 6 + i * 26);
  // which example is under the loupe: phase A (reading), phase B (each card flips as its example settles), phase C (the bad one)
  const sched: {at: number; e: string}[] = [...EXS.map((e, i) => ({at: fEx[i] - 6, e})), ...EXS.map((e, i) => ({at: flipAt[i] - 12, e})), {at: errAt, e: BAD}];
  let cur = -1; sched.forEach((s, i) => { if (S.f >= s.at) cur = i; });
  const ex = cur >= 0 ? sched[cur] : null;
  const exP = ex ? ez(S, ex.at, 12) : 0;
  const CX = 1080, CY = 470, CS = 42;
  const k = ex ? kindOf(ex.e) : -1;
  const headIdx = ex && ex.e.startsWith('(') ? 1 : 0;
  const head = ex ? headOf(ex.e) : '';
  const headX = CX + (headIdx + head.length / 2) * charW(CS), lensX = headX, lensY = 372;
  const loupeIn = S.sp(fKind - 20);
  const bad = ex?.e === BAD;
  const errText = scm(`(d 'v '${BAD})`);
  const hlLine = bad ? 6 : (cur >= 4 && k >= 0 ? k + 2 : 0);
  return (
    <>
      <H color={C.amber}>Syntax-directed differentiation</H>
      <In at={0} d={6} x={100} y={290} w={860}>
        <Listing x={0} y={0} w={860} s={23} code={D_CODE} rainbow hl={hlLine ? [{at: 0, a: hlLine, b: hlLine, c: bad ? C.red : C.gold}] : []} />
      </In>
      {['syntax-directed translation', 'expressions as data', 'higher-order functions'].map((t, i) => (
        <In key={t} at={fChips[i]} x={100 + [0, 330, 600][i]} y={600} from="pop">
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.text, padding: '8px 16px', borderRadius: 999, border: `2px solid ${rgba(C.violet, 0.7)}`, background: rgba(C.violet, 0.14), whiteSpace: 'nowrap'}}>{t}</div>
        </In>
      ))}
      {/* the bench under the loupe */}
      <In at={0} d={10} x={1000} y={300} w={820} from="fade">
        <div style={{width: 820, height: 300, borderRadius: 22, background: 'linear-gradient(180deg,#1a2347,#121a36)', border: `2px solid ${rgba(C.slate, 0.3)}`}} />
      </In>
      {ex ? (
        <div style={{opacity: exP, transform: `translateX(${(1 - exP) * -40}px)`}}>
          <Code1 x={CX} y={CY} t={ex.e} s={CS} />
          {bad ? <div style={{position: 'absolute', left: 1580, top: 320}}><Illus x={0} y={0} /></div> : null}
        </div>
      ) : null}
      {ex ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: loupeIn * exP}} width={1} height={1}><line x1={headX} y1={lensY + 60} x2={headX} y2={CY + 2} stroke={C.gold} strokeWidth={2.5} strokeDasharray="5 5" /></svg> : null}
      {ex ? <Loupe cx={lensX} cy={lensY} r={54} t={head} o={loupeIn} /> : null}
      {ex && exP > 0.5 ? (
        <Cap x={1040} y={545} s={24} c={bad ? C.red : C.dim} o={ramp(S, ex.at + 8, 10)}>
          reads {readsAs(ex.e)}{bad ? ': no card' : <> → <span style={{color: C.gold}}>{KINDS[k]}</span></>}
        </Cap>
      ) : null}
      {/* four cards, face down until their example settles */}
      {KINDS.map((kind, i) => {
        const p = ez(S, flipAt[i], 14);
        const lit = !bad && cur >= 4 && cur - 4 === i ? 1 : 0;
        return (
          <In key={kind} at={0} d={14 + i * 3} x={0} y={0} from="fade">
            <FlipCard x={1000 + i * 208} y={650} w={192} h={250} p={p} kind={kind} check={PREDS[i]} work={WORK[i]} lit={lit} />
          </In>
        );
      })}
      {bad ? (
        <In at={errAt + 20} x={100} y={720} w={860} from="pop">
          <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>(d 'v '{BAD})</div>
          <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.red, fontStyle: 'italic', marginTop: 8, paddingLeft: 60}}>{errText}</div>
        </In>
      ) : null}
    </>
  );
};

// ================================================================ S0402 Constants, variables and sums: the periscopes
const DIFFSUM = same(`(define (diff-sum x E)
  (make-sum
    (map (lambda (expr) (d x expr))
         (args E))))`, PRELUDE.diffSum);
export const S0402: React.FC = () => {
  const S = useS();
  const [fMaps, fFree, fZero] = wseq('S0402', ['maps', 'free', 'zero']);
  const mapAt = S.at('map'), andAt = S.at('and');
  const s = '(+ u v w)';
  const els = scm(`(args '${s})`).slice(1, -1).split(' ');
  const res = els.map(e => scm(`(d 'v '${e})`));
  const total = scm(`(d 'v '${s})`);
  const TX = [1060, 1340, 1620];
  const goAt = (i: number) => fMaps + i * 10;
  const periAt = (i: number) => fFree + 10 + i * 14;
  const resAt = (i: number) => periAt(i) + 30;
  const sumAt = Math.max(fZero - 30, resAt(2) + 20);
  const BOXR = 810;
  return (
    <>
      <H color={C.amber}>Constants, variables and sums</H>
      {/* the two simplest cards */}
      {[["(d 'v 'v)", 'variable'], ["(d 'v 'w)", 'variable'], ["(d 'v 5)", 'constant']].slice(0, 2).map(([e, kind], i) => (
        <In key={e} at={0} d={8 + i * 18} x={100 + i * 520} y={280} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700}}>{e}</div>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.teal, fontStyle: 'italic'}}>⇒ {scm(e)}</div>
            <div style={{fontFamily: MONO, fontSize: 18, fontWeight: 700, color: C.gold, padding: '4px 10px', border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 8}}>diff-{kind}</div>
          </div>
        </In>
      ))}
      <In at={0} d={40} x={1180} y={284} from="fade">
        <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.dim, lineHeight: 1.5}}>constant? = number?  ⇒ 0<br />variable? = symbol?</div>
      </In>
      {/* diff-sum's box, holding x */}
      <In at={mapAt} x={100} y={420} from="left">
        <div style={{position: 'relative', width: BOXR - 100, height: 330, boxSizing: 'border-box', borderRadius: 20, border: `3px solid ${rgba(C.blue, 0.7)}`, background: rgba(C.blue, 0.07)}}>
          <div style={{position: 'absolute', left: 22, top: 14, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.blue}}>diff-sum</div>
          <div style={{position: 'absolute', right: 22, top: 12, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 10, padding: '2px 14px'}}>x = v</div>
        </div>
      </In>
      <In at={mapAt} d={6} x={124} y={500} from="fade">
        <Listing x={0} y={0} w={660} s={23} code={DIFFSUM} rainbow />
      </In>
      <In at={mapAt} d={14} x={TX[0] - 40} y={420} from="fade">
        <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700}}>s = {s}</div>
      </In>
      {els.map((e, i) => (
        <In key={e} at={mapAt} d={20 + i * 4} x={TX[i] - 40} y={800} from="pop">
          <div style={{width: 80, height: 64, borderRadius: 12, border: `3px solid ${C.slate}`, background: '#101833', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700}}>{e}</div>
        </In>
      ))}
      {/* the lambda copies and their periscopes */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        {els.map((e, i) => {
          const p = ez(S, periAt(i), 22);
          if (p <= 0) return null;
          const cx = TX[i], y0 = 668, yh = 530 - i * 30, len = (y0 - yh) + (cx - BOXR);
          const dpath = `M${cx},${y0} V${yh} H${BOXR + 12}`;
          return (
            <g key={e}>
              <path d={dpath} fill="none" stroke="#2a3350" strokeWidth={16} strokeDasharray={len} strokeDashoffset={len * (1 - p)} strokeLinejoin="round" />
              <path d={dpath} fill="none" stroke={C.slate} strokeWidth={8} strokeDasharray={len} strokeDashoffset={len * (1 - p)} strokeLinejoin="round" />
              {p > 0.97 ? <circle cx={BOXR + 12} cy={yh} r={11} fill={rgba(C.teal, 0.5)} stroke={C.teal} strokeWidth={3} /> : null}
            </g>
          );
        })}
      </svg>
      {els.map((e, i) => {
        const p = ez(S, goAt(i), 20);
        if (p <= 0) return null;
        const x = lerp(BOXR - 60, TX[i] - 110, p), y = lerp(640, 668, p);
        const r = ramp(S, resAt(i), 10);
        return (
          <div key={e} style={{position: 'absolute', left: x, top: y, width: 220, height: 56, borderRadius: 12, background: '#1c2550', border: `2.5px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.text, boxShadow: '0 6px 16px rgba(0,0,0,0.4)'}}>
            <span style={{color: C.violet}}>λ</span>(d x expr){r > 0 ? <span style={{color: C.teal, opacity: r}}> ⇒ {res[i]}</span> : null}
          </div>
        );
      })}
      {/* make-sum puts the + back */}
      {S.on(sumAt) ? (
        <div style={{opacity: ramp(S, sumAt, 12)}}>
          <div style={{position: 'absolute', left: 1040, top: 918, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.dim}}>make-sum</div>
          <Code1 x={1180} y={900} t={total} s={44} />
        </div>
      ) : null}
      {/* the short-circuit gate: sum? on the symbol u */}
      <In at={andAt} x={100} y={800} from="up">
        <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.dim}}>(sum? 'u)</div>
      </In>
      {S.on(andAt) ? (() => {
        const g1 = ramp(S, andAt + 14, 10), g2 = ramp(S, andAt + 34, 10);
        const p1 = scm(`(pair? 'u)`);
        return (
          <>
            <div style={{position: 'absolute', left: 100, top: 850, opacity: g1, padding: '10px 16px', borderRadius: 12, border: `3px solid ${C.red}`, background: rgba(C.red, 0.12), fontFamily: MONO, fontSize: 24, fontWeight: 700}}>(pair? E) <span style={{color: C.red}}>⇒ {p1}</span></div>
            <div style={{position: 'absolute', left: 352, top: 866, opacity: g1, fontFamily: MONO, fontSize: 26, color: C.dim}}>→</div>
            <div style={{position: 'absolute', left: 392, top: 850, opacity: 0.35 + 0.0 * g2, padding: '10px 16px', borderRadius: 12, border: `3px dashed ${C.line}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.dim}}>(equal? '+ (car E))</div>
            <div style={{position: 'absolute', left: 392, top: 920, opacity: g2, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>never evaluated: car is applied only to a pair</div>
            <div style={{position: 'absolute', left: 260, top: 800, opacity: g2, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.teal, fontStyle: 'italic'}}>⇒ {scm(`(sum? 'u)`)}</div>
          </>
        );
      })() : null}
    </>
  );
};

// ================================================================ S0403 Products: mise en place
export const S0403: React.FC = () => {
  const S = useS();
  const E = '(* v (+ u v w))';
  const argl = scm(`(args '${E})`);
  const E1 = scm(`(car '${argl})`);
  const EP = scm(`(make-product (cdr '${argl}))`);
  const DE1 = scm(`(d 'v '${E1})`);
  const DEP = scm(`(d 'v '${EP})`);
  const term1 = scm(`(make-product (list '${DE1} '${EP}))`);
  const term2 = scm(`(make-product (list '${E1} '${DEP}))`);
  const result = scm(`(make-sum (list '${term1} '${term2}))`);
  if (result !== scm(`(d 'v '${E})`)) throw new Error('S0403: bowls do not add up to d');
  const BOWLS: {id: string; v: string; deps: number[]}[] = [
    {id: 'E1', v: E1, deps: []}, {id: 'EP', v: EP, deps: []}, {id: 'DE1', v: DE1, deps: [0]},
    {id: 'DEP', v: DEP, deps: [1]}, {id: 'term1', v: term1, deps: [2, 1]}, {id: 'term2', v: term2, deps: [0, 3]},
  ];
  const ruleAt = S.at('rule'), resAt = S.at('result');
  const fillAt = BOWLS.map((_, i) => btw(S, 'rule', 'result', 0.22 + i * 0.13));
  let lit = -1; fillAt.forEach((f, i) => { if (S.f >= f) lit = i; });
  const litId = lit >= 0 ? BOWLS[lit].id : '';
  const seg: [string, string[]][] = [
    ['d(x, ', []], ['E₁', ['E1']], [' * ', []], ['E′', ['EP']], [')  =  ', []],
    ['d(x, E₁)', ['DE1', 'term1']], [' * ', ['term1']], ['E′', ['EP', 'term1']], ['  +  ', []],
    ['E₁', ['E1', 'term2']], [' * ', ['term2']], ['d(x, E′)', ['DEP', 'term2']],
  ];
  const BW = 270, BX = (i: number) => 110 + i * 284, BY = 560;
  return (
    <>
      <H color={C.amber}>Products</H>
      <In at={0} d={4} x={100} y={262} from="left"><Code1 x={0} y={0} t={`(d 'v '${E})`} s={34} /></In>
      <In at={0} d={30} x={1060} y={268} from="fade">
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}><span style={{fontFamily: MONO, color: C.violet}}>let*</span>: each bowl may use the bowls before it</div>
      </In>
      <In at={ruleAt} x={100} y={340} from="up">
        <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 700, whiteSpace: 'pre'}}>
          {seg.map(([t, ids], i) => {
            const on = ids.includes(litId);
            return <span key={i} style={{color: on ? C.gold : C.text, background: on ? rgba(C.gold, 0.16) : undefined, borderRadius: 6}}>{t}</span>;
          })}
          <span style={{color: C.dim, fontSize: 28}}>      where E′ = E₂ * … * Eₖ</span>
        </div>
      </In>
      {BOWLS.map((b, i) => {
        const fp = ez(S, fillAt[i], 16);
        return (
          <In key={b.id} at={0} d={10 + i * 4} x={BX(i)} y={BY} from="up">
            <svg width={BW} height={150} style={{position: 'absolute', left: 0, top: 40, overflow: 'visible'}}>
              <ellipse cx={BW / 2} cy={22} rx={BW / 2 - 14} ry={16} fill={rgba(C.teal, 0.08 + 0.18 * fp)} stroke="#c7d0e8" strokeWidth={3} />
              <path d={`M14,22 C14,110 ${BW - 14},110 ${BW - 14},22`} fill={rgba('#e8edf8', 0.10)} stroke="#c7d0e8" strokeWidth={3} />
              <ellipse cx={BW / 2} cy={100} rx={38} ry={7} fill="#8892b0" />
            </svg>
            <div style={{position: 'absolute', left: 0, top: 160, width: BW, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.gold}}>{b.id}</div>
            {fp > 0 ? (
              <div style={{position: 'absolute', left: 0, top: 18 - (1 - fp) * 40, width: BW, opacity: fp, display: 'flex', justifyContent: 'center'}}>
                <div style={{position: 'relative', width: W(b.v, 21), height: 30}}><Code1 x={0} y={0} t={b.v} s={21} /></div>
              </div>
            ) : null}
          </In>
        );
      })}
      {/* where each bowl's contents come from */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        {BOWLS.flatMap((b, i) => b.deps.map(j => {
          const p = ez(S, fillAt[i] - 10, 14), o = 1 - ramp(S, fillAt[i] + 40, 14);
          if (p <= 0 || o <= 0) return null;
          const x1 = BX(j) + BW / 2, x2 = BX(i) + BW / 2, y = BY + 8, hgt = 40 + Math.abs(x2 - x1) * 0.12;
          const d = `M${x1},${y} C${x1},${y - hgt} ${x2},${y - hgt} ${x2},${y}`;
          const len = Math.abs(x2 - x1) + hgt;
          return <path key={b.id + j} d={d} fill="none" stroke={C.teal} strokeWidth={3.5} strokeDasharray={`${len * p} ${len}`} opacity={o} />;
        }))}
      </svg>
      {/* make-sum pours term1 and term2 into a result that overflows its box */}
      {S.on(resAt) ? (
        <>
          <Arrow x1={BX(4) + BW / 2} y1={BY + 190} x2={700} y2={818} at={resAt} color={C.amber} w={4} />
          <Arrow x1={BX(5) + BW / 2} y1={BY + 190} x2={1150} y2={818} at={resAt} d={4} color={C.amber} w={4} />
          <div style={{position: 'absolute', left: 560, top: 820, width: 740, height: 92, boxSizing: 'border-box', border: `3px dashed ${rgba(C.slate, 0.7)}`, borderRadius: 14, opacity: ramp(S, resAt + 8, 10)}} />
          <div style={{position: 'absolute', left: 452, top: 846, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.dim, opacity: ramp(S, resAt + 8, 10)}}>make-sum</div>
          <div style={{position: 'absolute', left: 580, top: 842, opacity: ramp(S, resAt + 18, 14)}}><Code1 x={0} y={0} t={result} s={36} /></div>
          <Cap x={560} y={935} s={30} c={C.amber} o={ramp(S, btw(S, 'result', 'END', 0.45), 12)}>Correct, and hard to read.</Cap>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0501 Cleaning up: a printed form
/** Mono characters of a, each sliding to its place in b (a subsequence of a); the rest lift away. */
const matchSub = (a: string, b: string): number[] | null => {
  const m: number[] = []; let i = 0;
  for (const ch of b) { while (i < a.length && a[i] !== ch) i++; if (i >= a.length) return null; m.push(i++); }
  return m;
};
const Morph: React.FC<{x: number; y: number; a: string; b: string; s: number; lift: number; slide: number; color?: (i: number, kept: boolean) => string | undefined; weed?: (i: number) => number}> = ({x, y, a, b, s, lift, slide, color, weed}) => {
  const m = matchSub(a, b);
  if (!m) throw new Error(`Morph: ${b} is not a subsequence of ${a}`);
  const to = new Map(m.map((ai, bi) => [ai, bi]));
  const cw = charW(s);
  // depth colouring of parentheses in a and b
  const depthA: number[] = []; { let d = 0; for (const ch of a) { if (ch === ')') d--; depthA.push(d); if (ch === '(') d++; } }
  const depthB: number[] = []; { let d = 0; for (const ch of b) { if (ch === ')') d--; depthB.push(d); if (ch === '(') d++; } }
  const PC = [C.blue, C.gold, C.teal, C.violet, C.amber, C.green];
  return (
    <div style={{position: 'absolute', left: x, top: y}}>
      {a.split('').map((ch, i) => {
        if (ch === ' ') return null;
        const kept = to.has(i);
        const xi = kept ? lerp(i, to.get(i)!, slide) : i;
        const wp = weed ? weed(i) : 0;
        const o = kept ? 1 : 1 - (weed && wp > 0 ? wp : lift);
        const dy = kept ? 0 : -(weed && wp > 0 ? wp : lift) * s * 1.1;
        const paren = ch === '(' || ch === ')';
        const pc = paren ? PC[((kept && slide > 0.5 ? depthB[to.get(i)!] : depthA[i]) % 6 + 6) % 6] : undefined;
        return <div key={i} style={{position: 'absolute', left: xi * cw, top: dy, opacity: Math.max(0, o), fontFamily: MONO, fontSize: s, fontWeight: 700, color: color?.(i, kept) ?? pc ?? C.text}}>{ch}</div>;
      })}
    </div>
  );
};
const SIMPLIFY = same(`(define (simplify E)
  (cond ((sum? E) (simplify-sum E))
        ((product? E) (simplify-product E))
        (else E)))`, PRELUDE.simplify);
const formOf = (def: string) => {
  const m = /\(define \((\S+) E\) \(simpl (\S+) (\S+) (\S+) E\)\)/.exec(def);
  if (!m) throw new Error('form');
  return {name: m[1], blanks: [m[2], m[3], m[4]]};
};
const PrintedForm: React.FC<{x: number; y: number; name: string; blanks: string[]; at: number[]; S: SS; under: number}> = ({x, y, name, blanks, at, S, under}) => {
  const s = 30, cw = charW(s);
  const parts: React.ReactNode[] = [<span key="o">(simpl </span>];
  const pen: {x: number; on: boolean} = {x: 0, on: false};
  let col = 7;
  blanks.forEach((b, i) => {
    const slot = Math.max(b.length, 4);
    const p = ez(S, at[i], 16);
    const isId = i === 2;
    parts.push(
      <span key={i} style={{display: 'inline-block', position: 'relative', width: slot * cw, borderBottom: `2.5px solid ${isId && under > 0 ? C.amber : '#6b6252'}`, verticalAlign: 'bottom'}}>
        <span style={{display: 'inline-block', overflow: 'hidden', width: p * b.length * cw, verticalAlign: 'bottom', color: '#1d3a8a', fontFamily: '"Marker Felt","Comic Sans MS",' + FONT, fontWeight: 700}}>{b}</span>
        {isId && under > 0 ? <span style={{position: 'absolute', left: -6, right: -6, bottom: -12, height: 5, borderRadius: 3, background: C.amber, transformOrigin: 'left', transform: `scaleX(${under})`}} /> : null}
      </span>
    );
    if (p > 0 && p < 1) { pen.x = (col + p * b.length) * cw; pen.on = true; }
    col += slot + 1;
    parts.push(<span key={'s' + i}> </span>);
  });
  parts.push(<span key="e">E)</span>);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 780, height: 190, boxSizing: 'border-box', borderRadius: 6, background: 'linear-gradient(180deg,#f3eedf,#e6dfca)', boxShadow: '0 14px 30px rgba(0,0,0,0.45)', padding: '18px 28px'}}>
      <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: '#7a705a'}}>form · {name}</div>
      <div style={{position: 'relative', marginTop: 34, fontFamily: MONO, fontSize: s, fontWeight: 700, color: '#2a2620', whiteSpace: 'pre'}}>
        {parts}
        {pen.on ? <div style={{position: 'absolute', left: pen.x - 4, top: -54, width: 12, height: 70, borderRadius: '6px 6px 2px 2px', background: 'linear-gradient(180deg,#2b4fa8,#1d3a8a 80%,#c9c9c9 80%)', transform: 'rotate(28deg)', transformOrigin: 'bottom left'}} /> : null}
      </div>
    </div>
  );
};
export const S0501: React.FC = () => {
  const S = useS();
  const A = '(+ a (+ b c) d)';
  const B = scm(`(simplify '${A})`);
  const [fBecomes] = wseq('S0501', ['becomes']);
  const [fNothing] = wseq('S0501', ['nothing']);
  const routeAt = S.at('route'), formAt = S.at('form');
  const forms = [formOf(PRELUDE.simplifySum), formOf(PRELUDE.simplifyProduct)];
  const writeAt = forms.map((_, k) => [0, 1, 2].map(i => formAt + 16 + k * 60 + i * 18));
  const underAt = writeAt[1][2] + 40;
  const under = ez(S, underAt, 16);
  const ER = [['(+ …)', 'simplify-sum', C.teal, -1], ['(* …)', 'simplify-product', C.violet, 0], ['else', 'E, unchanged', C.dim, 1]] as const;
  return (
    <>
      <H color={C.green}>Cleaning up</H>
      <In at={0} d={4} x={100} y={262} from="fade">
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>remove <span style={{color: C.gold}}>0</span> from sums · remove <span style={{color: C.gold}}>1</span> from products · flatten</div>
      </In>
      <In at={0} d={10} x={100} y={330} from="fade">
        <Morph x={0} y={0} a={A} b={B} s={46} lift={ez(S, fBecomes, 16)} slide={ez(S, fBecomes + 12, 18)} />
      </In>
      {[['(+)', `(simplify '(+))`], ['(*)', `(simplify '(*))`]].map(([e, q], i) => (
        <In key={e} at={fNothing + i * 26} x={100 + i * 300} y={430} from="up">
          <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700}}>{e} <span style={{color: C.teal}}>⇒ {scm(q)}</span></div>
        </In>
      ))}
      <In at={fNothing + 70} x={100} y={510} from="fade">
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>simplification in general is hard; this is a small simplifier</div>
      </In>
      {/* simplify routes */}
      <In at={routeAt} x={1040} y={262} from="right">
        <Listing x={0} y={0} w={780} s={22} code={SIMPLIFY} rainbow hl={[{at: routeAt, a: 2, b: 4, c: C.green}]} />
      </In>
      {ER.map(([k, to, col, dyi], i) => {
        const p = ez(S, routeAt + 12 + i * 8, 16);
        return (
          <div key={k} style={{position: 'absolute', left: 1040, top: 455 + i * 44, opacity: p, display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 24, fontWeight: 700}}>
            <span style={{width: 110}}>{k}</span>
            <span style={{display: 'inline-block', height: 3, width: 120 * p, background: col}} />
            <span style={{color: col}}>{to}</span>
          </div>
        );
      })}
      {forms.map((fm, k) => (
        <In key={fm.name} at={formAt} d={k * 8} x={0} y={0} from="up">
          <PrintedForm x={100 + k * 840} y={640} name={fm.name} blanks={fm.blanks} at={writeAt[k]} S={S} under={under} />
        </In>
      ))}
      <Cap x={100} y={865} w={1720} center s={32} c={C.amber} o={ramp(S, underAt + 10, 12)}>0 is to sums what 1 is to products</Cap>
    </>
  );
};

// ================================================================ S0502 Five named steps: the distillation train
const Flask: React.FC<{cx: number; top: number; fill: number; children?: React.ReactNode; o?: number; s?: number}> = ({cx, top, fill, children, o = 1, s = 1}) => {
  const nW = 30 * s, nTop = top, nBot = top + 46 * s, bW = 172 * s, bot = top + 320 * s;
  const body = `M${cx - nW},${nTop} V${nBot} L${cx - bW},${bot - 24 * s} Q${cx - bW},${bot} ${cx - bW + 24 * s},${bot} H${cx + bW - 24 * s} Q${cx + bW},${bot} ${cx + bW},${bot - 24 * s} L${cx + nW},${nBot} V${nTop}`;
  const lvl = bot - fill * 70 * s;
  const halfAt = (y: number) => y >= nBot ? nW + (bW - nW) * (y - nBot) / (bot - 24 * s - nBot) : nW;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        {fill > 0 ? <path d={`M${cx - halfAt(lvl)},${lvl} L${cx - bW},${bot - 24 * s} Q${cx - bW},${bot} ${cx - bW + 24 * s},${bot} H${cx + bW - 24 * s} Q${cx + bW},${bot} ${cx + bW},${bot - 24 * s} L${cx + halfAt(lvl)},${lvl} Z`} fill={rgba(C.teal, 0.22)} /> : null}
        <path d={body} fill={rgba('#dfe8ff', 0.06)} stroke="#cfd8f0" strokeWidth={3.5 * s} strokeLinejoin="round" />
        <line x1={cx - nW - 6 * s} y1={nTop} x2={cx + nW + 6 * s} y2={nTop} stroke="#cfd8f0" strokeWidth={4 * s} strokeLinecap="round" />
      </svg>
      {children}
    </div>
  );
};
export const S0502: React.FC = () => {
  const S = useS();
  const E = '(* 1 (* a (+ 0 b 0)))';
  const answer = scm(`(simplify '${E})`);
  const u = scm(`(args '${E})`);
  const v = scm(`(map simplify '${u})`);
  const w = scm(`(flat product? '${v})`);
  const x = scm(`(remove-if (lambda (z) (equal? 1 z)) '${w})`);
  const y = scm(`(proper make-product 1 '${x})`);
  if (y !== answer) throw new Error('S0502: stages do not reach simplify');
  const STG = [
    {k: 'u', t: u, step: 'args'}, {k: 'v', t: v, step: 'map simplify'}, {k: 'w', t: w, step: 'flat'},
    {k: 'x', t: x, step: 'remove-if 1'}, {k: 'y', t: y, step: 'proper'},
  ];
  // inside v: the same train on the inner product
  const inner = scm(`(car (cdr '${u}))`);
  const iu = scm(`(args '${inner})`);
  const iv = scm(`(map simplify '${iu})`), iw = scm(`(flat product? '${iv})`), ix = scm(`(remove-if (lambda (z) (equal? 1 z)) '${iw})`), iy = scm(`(proper make-product 1 '${ix})`);
  if (iy !== scm(`(simplify '${inner})`)) throw new Error('S0502: inner train');
  const INNER = [iu, iv, iw, ix, iy];
  const ansAt = S.at('ans'), recAt = S.at('rec');
  const CXS = [230, 595, 960, 1325, 1690], TOP = 590;
  const fillAt = ['u', 'v', 'w', 'x', 'y'].map(k => S.at(k));
  const flaskIn = ez(S, ansAt + 30, 20);
  return (
    <>
      <H color={C.green}>Five named steps</H>
      <Ring x={1500} y={520} />
      <In at={0} d={4} x={100} y={262} from="fade">
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>Remove <span style={{color: C.gold}}>0</span>s from sums and <span style={{color: C.gold}}>1</span>s from products, and flatten nested ones.</div>
      </In>
      <In at={0} d={8} x={100} y={320} from="up">
        <div style={{position: 'relative', height: 60}}>
          <Code1 x={0} y={0} t={E} s={44} />
          <div style={{position: 'absolute', left: W(E, 44) + 30, top: 0, fontFamily: MONO, fontSize: 44, fontWeight: 700, color: S.on(ansAt) ? C.green : C.dim, whiteSpace: 'nowrap'}}>⇒ {S.on(ansAt) ? <span style={{opacity: ramp(S, ansAt, 10)}}>{answer}</span> : '?'}</div>
        </div>
      </In>
      {/* the train: tubes, flasks, stage trees */}
      {flaskIn > 0 ? (
        <div style={{opacity: flaskIn}}>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
            {CXS.slice(0, -1).map((cx, i) => {
              const fl = ramp(S, fillAt[i + 1] - 14, 14);
              return (
                <g key={i}>
                  <path d={`M${cx + 14},${TOP} V${TOP - 50} H${CXS[i + 1] - 14} V${TOP}`} fill="none" stroke="#cfd8f0" strokeWidth={14} strokeLinejoin="round" opacity={0.55} />
                  <path d={`M${cx + 14},${TOP} V${TOP - 50} H${CXS[i + 1] - 14} V${TOP}`} fill="none" stroke={C.teal} strokeWidth={6} strokeLinejoin="round" strokeDasharray="14 12" strokeDashoffset={-S.f * 2} opacity={fl * (1 - ramp(S, fillAt[i + 1] + 10, 10))} />
                </g>
              );
            })}
            {/* the pour into u */}
            <line x1={CXS[0]} y1={395} x2={CXS[0]} y2={TOP} stroke={C.teal} strokeWidth={6} strokeDasharray="10 10" strokeDashoffset={-S.f * 2} opacity={ramp(S, fillAt[0] - 16, 8) * (1 - ramp(S, fillAt[0] + 14, 8))} />
          </svg>
          {STG.map((st, i) => {
            const fp = ez(S, fillAt[i], 18);
            const val = evalV(`'${st.t}`);
            const lay = treeLayout(val, 11, 19);
            return (
              <React.Fragment key={st.k}>
                <Flask cx={CXS[i]} top={TOP} fill={fp}>
                  {fp > 0 ? <div style={{opacity: fp}}><ListTree v={val} x={CXS[i] - 34 - lay.nodes.find(n => n.id === '')!.x} y={TOP + 300 - Math.max(lay.h, 150) - 14} dx={11} dy={19} s={16} dot={4} lw={2} /></div> : null}
                </Flask>
                <div style={{position: 'absolute', left: CXS[i] - 170, top: TOP + 330, width: 340, textAlign: 'center', opacity: fp}}>
                  <div style={{display: 'inline-block', position: 'relative', width: W(st.t, 21), height: 30}}><Code1 x={0} y={0} t={st.t} s={21} /></div>
                </div>
                <div style={{position: 'absolute', left: CXS[i] - 170, top: TOP + 370, width: 340, textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700}}>
                  <span style={{color: C.gold, fontSize: 30}}>{st.k}</span><span style={{color: C.dim}}> · {st.step}</span>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      ) : null}
      {/* the recursion, in miniature, inside v */}
      {S.on(recAt) ? (
        <div style={{position: 'absolute', left: 250, top: 408, opacity: ramp(S, recAt, 12), transform: `scale(${0.9 + 0.1 * ez(S, recAt, 14)})`, transformOrigin: '345px 120px'}}>
          <div style={{position: 'relative', width: 1060, height: 112, borderRadius: 16, background: '#101935', border: `2.5px solid ${C.teal}`, boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: 18, top: 8, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.teal}}>inside v, the same train: <span style={{fontFamily: MONO}}>(simplify '{inner})</span></div>
            {INNER.map((t, i) => (
              <div key={i} style={{position: 'absolute', left: 18 + i * 208, top: 52, display: 'flex', alignItems: 'center', gap: 8, opacity: ramp(S, recAt + 10 + i * 8, 8)}}>
                <span style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.gold}}>{'uvwxy'[i]}</span>
                <div style={{position: 'relative', width: W(t, 20), height: 30}}><Code1 x={0} y={0} t={t} s={20} /></div>
              </div>
            ))}
            <div style={{position: 'absolute', left: 345 - 14, top: 102, width: 0, height: 0, borderLeft: '14px solid transparent', borderRight: '14px solid transparent', borderTop: `14px solid ${C.teal}`}} />
          </div>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0503 The helpers, and the payoff: the garden bed
const SOIL = '#4a3522', WOOD = '#d0a066', PLANT = '#8ee39b', WEED = '#d9774f';
/** A garden bed under a morphing line of Scheme: fences are parentheses, plants are atoms, weeds are pulled. */
const Bed: React.FC<{x: number; y: number; a: string; b: string; s: number; lift: number; slide: number; weedP?: (i: number) => number; isWeed?: (i: number) => boolean; o?: number}> = ({x, y, a, b, s, lift, slide, weedP, isWeed, o = 1}) => {
  const cw = charW(s);
  const wid = lerp(a.length, b.length, slide) * cw;
  const m = matchSub(a, b)!;
  const kept = new Set(m);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      <div style={{position: 'absolute', left: -22, top: s * 0.55, width: wid + 44, height: s * 1.0, borderRadius: 10, background: `linear-gradient(180deg,${SOIL},#33251a)`, boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.5)'}} />
      {/* leaves above atoms (plants green, weeds rust) */}
      {a.split('').map((ch, i) => {
        if (!/[a-z0-9]/i.test(ch)) return null;
        const weed = isWeed?.(i) ?? false;
        const to = kept.has(i) ? m.indexOf(i) : i;
        const xi = kept.has(i) ? lerp(i, to, slide) : i;
        const wp = weed ? (weedP?.(i) ?? 0) : 0;
        const go = kept.has(i) ? 0 : (weed ? wp : lift);
        return (
          <svg key={'l' + i} width={cw} height={s * 0.6} style={{position: 'absolute', left: xi * cw, top: -s * 0.5 - go * s * 1.1, opacity: 1 - go, overflow: 'visible'}}>
            <path d={`M${cw / 2},${s * 0.6} C${cw / 2},${s * 0.2} ${cw * 0.1},${s * 0.25} 0,0 C${cw * 0.5},${s * 0.05} ${cw / 2},${s * 0.3} ${cw / 2},${s * 0.6} C${cw / 2},${s * 0.3} ${cw * 0.6},${s * 0.05} ${cw},${s * 0.05} C${cw * 0.9},${s * 0.3} ${cw / 2},${s * 0.25} ${cw / 2},${s * 0.6}`} fill={weed ? WEED : PLANT} opacity={0.9} />
          </svg>
        );
      })}
      <Morph x={0} y={0} a={a} b={b} s={s} lift={lift} slide={slide} weed={isWeed ? (i => isWeed(i) ? (weedP?.(i) ?? 0) : 0) : undefined}
        color={(i) => { const ch = a[i]; if (ch === '(' || ch === ')') return WOOD; if (isWeed?.(i)) return WEED; if (/[a-z0-9]/i.test(ch)) return PLANT; return C.gold; }} />
    </div>
  );
};
export const S0503: React.FC = () => {
  const S = useS();
  const A1 = '(2 (+ 3 4) 5 (* 6 7))';
  const B1 = scm(`(flat sum? '${A1})`);
  const out = scm(`(d 'v '(* v (+ u v w)))`);
  const fin = scm(`(simplify '${out})`);
  const [fGives] = wseq('S0503', ['gives']);
  const [fRemove, fProper] = wseq('S0503', ['remove-if', 'proper']);
  const [fCouple] = wseq('S0503', ['couple']);
  const weedsAt = S.at('weeds'), payAt = S.at('payoff');
  const m = matchSub(out, fin)!;
  const keptOut = new Set(m);
  const weedIdx = out.split('').map((ch, i) => (/[0-9]/.test(ch) && !keptOut.has(i)) ? i : -1).filter(i => i >= 0);
  const weedP = (i: number) => ez(S, weedsAt + 10 + weedIdx.indexOf(i) * 12, 14);
  return (
    <>
      <H color={C.green}>The helpers, and the payoff</H>
      <In at={0} d={4} x={100} y={262} from="fade"><Code1 x={0} y={0} t={`(flat sum? '${A1})`} s={28} /></In>
      <In at={0} d={12} x={130} y={360} from="up">
        <Bed x={0} y={0} a={A1} b={B1} s={50} lift={ez(S, fGives, 16)} slide={ez(S, fGives + 12, 18)} />
      </In>
      <In at={fGives + 30} x={130} y={460} from="fade">
        <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.teal, fontStyle: 'italic'}}>⇒ {B1}   <span style={{fontFamily: FONT, fontStyle: 'normal', color: C.dim, fontSize: 22}}>the product keeps its fence</span></div>
      </In>
      <In at={fRemove} x={1100} y={350} from="right">
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text, lineHeight: 1.4}}><span style={{fontFamily: MONO, color: C.gold}}>remove-if</span> copies elements<br />unless a test holds</div>
      </In>
      <In at={fProper} x={1100} y={450} from="right">
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text}}><span style={{fontFamily: MONO, color: C.gold}}>proper</span>: the function from before</div>
      </In>
      {/* the payoff: the differentiator's output */}
      <In at={weedsAt} x={100} y={570} from="fade">
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>the differentiator's output, <span style={{fontFamily: MONO}}>(d 'v '(* v (+ u v w)))</span></div>
      </In>
      <In at={weedsAt} d={6} x={150} y={680} from="up">
        <Bed x={0} y={0} a={out} b={fin} s={42} isWeed={i => weedIdx.includes(i)} weedP={weedP} lift={ez(S, btw(S, 'weeds', 'payoff', 0.7), 16)} slide={ez(S, payAt, 20)} />
      </In>
      <In at={payAt + 20} x={150} y={790} from="fade">
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.teal, fontStyle: 'italic'}}>(simplify …) ⇒ {fin}</div>
      </In>
      <Cap x={100} y={880} w={1720} center s={30} c={C.green} o={ramp(S, fCouple - 10, 12)}>A differentiator and a simplifier: a couple of pages, because the expressions are lists.</Cap>
    </>
  );
};
