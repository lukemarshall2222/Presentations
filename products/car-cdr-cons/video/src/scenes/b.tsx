// Chapters 2 and 3: the structure of lists; list manipulation.
import React, {useContext} from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, interpolate, CL, SceneCtx} from '../kit';
import {Listing, Illus, Code1, ListTree, treeLayout, Ladybug, scm, evalV, lerp, clamp01, charW, lineY, show as printV} from '../motifs';
import type {TN} from '../motifs';
import timingJson from '../timing.json';

type K = string | number;
type SS = ReturnType<typeof useS>;

// ---------------------------------------------------------------- helpers
/** Frame of the n-th occurrence of a spoken word in this scene (follows real audio once it exists). */
const useW = () => {
  const id = useContext(SceneCtx).id;
  const words: {w: string; s: number}[] = ((timingJson as any)[id]?.words) || [];
  const fr = (x: {s: number}) => Math.max(0, Math.round((x.s + 0.2) * 30) - 2);
  const norm = (w: string) => String(w).toLowerCase().replace(/[^a-z0-9'-]/g, '');
  const W = (w: string, n = 0, d = 0) => {
    let c = 0;
    for (const x of words) if (norm(x.w) === w) { if (c === n) return fr(x) + d; c++; }
    return d;
  };
  /** First occurrence of a word at or after frame f0. */
  const after = (w: string, f0: number, d = 0) => {
    for (const x of words) if (norm(x.w) === w && fr(x) >= f0) return fr(x) + d;
    return f0 + d;
  };
  return Object.assign(W, {after});
};
/** A frame a fraction of the way from one cue to the next ('END' = end of scene). */
const btw = (S: SS, a: K, b: K | 'END', fr: number) => {
  const fa = S.at(a), fb = b === 'END' ? S.dur - 12 : S.at(b);
  return Math.round(fa + (fb - fa) * fr);
};
const ez = (S: SS, f0: number, dur = 18) => interpolate(S.f, [f0, f0 + dur], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o}}>{children}</div>
);
const Mono: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, c = C.text, s = 34, o = 1, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'pre', opacity: o, ...style}}>{children}</div>
);
/** Position of the ladybug walking a path ('d', 'da', …) from the root of a laid-out tree; p counts steps (0..path.length). */
const bugAt = (by: Record<string, TN>, path: string, p: number) => {
  const k = Math.max(0, Math.min(path.length, p));
  const i = Math.min(path.length - 1, Math.floor(k));
  if (path.length === 0) { const n = by['']; return {x: n.x, y: n.y, rot: 180}; }
  const a = by[path.slice(0, i)], b = by[path.slice(0, i + 1)];
  const t = k >= path.length ? 1 : k - i;
  const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const rot = path[i] === 'a' ? 215 : 145;
  return {x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), rot};
};
/** A gold circle drawn around a point, to single it out. */
const Halo: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 30, o = 1}) => (
  <svg style={{position: 'absolute', left: x - r - 6, top: y - r - 6, overflow: 'visible', opacity: o}} width={2 * r + 12} height={2 * r + 12}>
    <circle cx={r + 6} cy={r + 6} r={r} fill="none" stroke={C.gold} strokeWidth={4} />
  </svg>
);
/** A typed string: the first p (0..1) of it. */
const typed = (t: string, p: number) => t.slice(0, Math.round(t.length * clamp01(p)));

// ---------------------------------------------------------------- S0201 Lists and trees
const L_FLAT = '(it seems that you like me)';
const L_NEST = '((it seems that) you (like) me)';
export const S0201: React.FC = () => {
  const S = useS();
  const vFlat = evalV(`'${L_FLAT}`), vNest = evalV(`'${L_NEST}`);
  const tF = treeLayout(vFlat, 44, 50), tN = treeLayout(vNest, 40, 50);
  // typing drives the tree: the k-th node (in-order) shows once the typing passes k/N
  const pF = S.lin('flat', 75, 6), pN = S.lin('nested', 75, 4);
  const grow = (nodes: TN[], p: number) => {
    const order = Object.fromEntries(nodes.map((n, i) => [n.id, i]));
    return (id: string) => clamp01((p * nodes.length - order[id]) / 1.5);
  };
  const like = S.on('like');
  const small = [
    {t: 'like', note: 'a symbol', c: C.gold},
    {t: '(like)', note: '1 element', c: C.teal},
    {t: '(a ())', note: '2 elements', c: C.violet},
    {t: '(a)', note: '1 element', c: C.blue},
  ];
  return (
    <>
      <H color={C.blue}>Lists and trees</H>
      <Code1 x={110} y={270} t={typed(L_FLAT, pF)} s={38} />
      <Lab x={110} y={322} s={22} o={S.lin('flat', 12, 70)}>6 elements, one leaf each</Lab>
      <ListTree v={vFlat} x={150} y={385} dx={44} dy={50} s={26} show={grow(tF.nodes, pF)} />
      {S.on('nested') ? (
        <>
          <Code1 x={960} y={270} t={typed(L_NEST, pN)} s={38} />
          <Lab x={960} y={322} s={22} o={S.lin('nested', 12, 70)}>4 elements: the first and third are lists</Lab>
          <ListTree v={vNest} x={1000} y={385} dx={40} dy={50} s={26} show={grow(tN.nodes, pN)}
            color={id => (S.on('nested', 80) && (id.startsWith('a') || id.startsWith('dda')) && id !== '' ? C.teal : undefined)} />
        </>
      ) : null}
      {like ? small.map((it, i) => {
        const v = evalV(`'${it.t}`);
        const x0 = 150 + i * 430, o = S.sp('like', i * 18 + (i >= 2 ? 90 : 0));
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
            <div style={{position: 'absolute', left: x0 - 40, top: 790, width: 380, height: 250, borderRadius: 16, border: `2px solid ${rgba(it.c, 0.5)}`, background: rgba(it.c, 0.06)}} />
            <Mono x={x0 - 20} y={800} s={30} c={it.c}>{it.t}</Mono>
            <ListTree v={v} x={x0 + 150} y={870} dx={34} dy={40} s={24} />
            <Lab x={x0 - 20} y={1000 - 10} s={22}>{it.note}</Lab>
          </div>
        );
      }) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0202 Expression or list?
/** A cone of light falling from above onto a span. */
const Beam: React.FC<{x: number; w: number; y: number; o: number}> = ({x, w, y, o}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1} height={1}>
    <defs><linearGradient id={'bm' + y} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.gold} stopOpacity={0.05} /><stop offset="1" stopColor={C.gold} stopOpacity={0.32} /></linearGradient></defs>
    <polygon points={`${x + w / 2 - 30},${y - 190} ${x + w / 2 + 30},${y - 190} ${x + w + 30},${y + 70} ${x - 30},${y + 70}`} fill={`url(#bm${y})`} />
  </svg>
);
/** An umbrella whose canopy spans w pixels, opened by p (0..1). */
const Umbrella: React.FC<{x: number; y: number; w: number; p: number; c?: string}> = ({x, y, w, p, c = C.violet}) => {
  const cw = Math.max(20, w * (0.12 + 0.88 * p)), cx = x + w / 2, top = y - 70 - 40 * p;
  const left = cx - cw / 2, right = cx + cw / 2;
  const n = 5, scal = Array.from({length: n}, (_, i) => left + (cw * (i + 1)) / n);
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <path d={`M${left},${y - 40} Q${cx},${top - 30} ${right},${y - 40} ${scal.map((sx, i) => `Q${sx - cw / n / 2},${y - 52} ${scal[n - 1 - i] === sx ? sx : sx},${y - 40}`).join(' ')} Z`} fill={rgba(c, 0.85)} stroke={c} strokeWidth={3} />
      <line x1={cx} y1={top - 18} x2={cx} y2={y - 40} stroke="#2a2f45" strokeWidth={4} />
      <circle cx={cx} cy={top - 22} r={5} fill={c} />
    </svg>
  );
};
export const S0202: React.FC = () => {
  const S = useS();
  const rows = [
    {cue: 'beam', t: '(+ 2 3)', quoted: false, y: 400},
    {cue: 'umbrella', t: "'(+ 2 3)", quoted: true, y: 650},
    {cue: 'nested', t: "'(no quotes at (nested levels))", quoted: true, y: 900},
  ];
  const s = 50, cw = charW(s), X = 180;
  return (
    <>
      <H color={C.gold}>Expression or list?</H>
      {rows.map((r, i) => {
        if (!S.on(r.cue)) return null;
        const res = scm(r.t);
        const fall = S.at(r.cue, r.quoted ? 40 : 24);
        const beam = interpolate(S.f, [fall, fall + 10, fall + 40, fall + 60], [0, 1, 1, 0], CL);
        const done = ez(S, fall + 18, 14);
        const w = r.t.length * cw;
        const span = r.quoted ? (r.t.length - 1) * cw : w;
        const umb = r.quoted ? ez(S, S.at(r.cue, 6), 26) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: S.sp(r.cue)}}>
            <Beam x={X} w={w} y={r.y} o={beam} />
            {r.quoted ? <Umbrella x={X + cw * 0.5} y={r.y} w={span} p={umb} /> : null}
            {r.quoted || done < 1 ? <Code1 x={X} y={r.y} t={r.t} s={s} o={r.quoted ? 1 : 1 - done} /> : null}
            {!r.quoted ? <Mono x={X + w / 2 - cw / 2} y={r.y} s={s} c={C.gold} o={done}>{res}</Mono> : null}
            <Lab x={1160} y={r.y - 34} s={22} o={done}>{r.quoted ? 'a list, standing for itself' : 'an expression, evaluated'}</Lab>
            <Mono x={1160} y={r.y + 4} s={34} c={C.teal} o={done}>{res}</Mono>
          </div>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0203 car, cdr, cons
const X203 = '((it seems that) you (like) me)';
const cx203 = (e: string) => scm(`(define x '${X203}) ${e}`);
const ROWS203 = [
  {e: 'x', sh: 'x', path: ''},
  {e: '(car x)', sh: '(car x)', path: 'a'},
  {e: '(car (car x))', sh: '(caar x)', path: 'aa'},
  {e: '(cdr (car x))', sh: '(cdar x)', path: 'ad'},
  {e: '(cdr x)', sh: '(cdr x)', path: 'd'},
  {e: '(car (cdr x))', sh: '(cadr x)', path: 'da'},
  {e: '(cdr (cdr x))', sh: '(cddr x)', path: 'dd'},
];
export const S0203: React.FC = () => {
  const S = useS();
  const W = useW();
  const vx = evalV(`'${X203}`);
  const TX = 1240, TY = 330, DX = 36, DY = 62;
  const lay = treeLayout(vx, DX, DY);
  const by = Object.fromEntries(lay.nodes.map(n => [n.id, n]));
  // when each table row appears: rows 0-4 across walk..cadr, row 5 on cadr, row 6 after it
  const t0 = S.at('walk'), t1 = S.at('cadr');
  const rowAt = [t0, t0 + (t1 - t0) * 0.14, t0 + (t1 - t0) * 0.34, t0 + (t1 - t0) * 0.52, t0 + (t1 - t0) * 0.72, -1, -1].map(Math.round);
  const dLit = W.after('could-er', t1 + 60), aLit = W.after('car', dLit);
  rowAt[5] = dLit; rowAt[6] = Math.round(btw(S, 'cadr', 'nil', 0.86));
  const cur = rowAt.reduce((k, f, i) => (S.f >= f && f >= 0 ? i : k), -1);
  const walking = S.on('walk');
  // the ladybug: on cadr it steps right on the d, left on the a; on nil it walks d,d,d,d to ()
  let bug = {x: by[''].x, y: by[''].y, rot: 180}, bo = 0;
  if (S.on('nil')) {
    const p = interpolate(S.f, [S.at('nil', 10), S.at('nil', 130)], [0, 4], CL);
    bug = bugAt(by, 'dddd', p); bo = 1;
  } else if (S.on('cadr') && S.f >= dLit) {
    const p = S.f < aLit ? interpolate(S.f, [dLit, dLit + 18], [0, 1], CL) : 1 + interpolate(S.f, [aLit, aLit + 18], [0, 1], CL);
    bug = bugAt(by, 'da', p); bo = 1;
  } else if (walking && cur >= 0) {
    const r = ROWS203[cur]; const p = interpolate(S.f, [rowAt[cur], rowAt[cur] + 16 * Math.max(1, r.path.length)], [0, r.path.length], CL);
    bug = bugAt(by, r.path, p); bo = 1;
  }
  const hiPath = S.on('nil') ? (S.f > S.at('nil', 130) ? 'dddd' : null) : cur >= 0 ? ROWS203[cur === 6 && S.f < rowAt[6] ? 5 : cur].path : null;
  const color = (id: string) => (hiPath !== null && walking && id.startsWith(hiPath) ? C.gold : undefined);
  const opsO = 1 - S.lin('walk', 12);
  const sCadr = S.on('cadr');
  return (
    <>
      <H color={C.teal}>car, cdr, cons</H>
      {/* the four operations */}
      {opsO > 0 ? (
        <div style={{opacity: opsO}}>
          <Listing x={110} y={260} w={900} s={30} code={`(null? x)    ; is x the empty list?\n(car x)      ; the first element\n(cdr x)      ; the rest ("could-er")\n(cons a x)   ; a value with car a, cdr x`} />
          <In at={'ops'} d={200} x={110} y={560} w={900}>
            <Mono x={0} y={0} s={30}>{'(car (cons a x)) = a'}</Mono>
            <Mono x={0} y={50} s={30}>{'(cdr (cons a x)) = x'}</Mono>
          </In>
        </div>
      ) : null}
      {/* the tree of x */}
      <In at={'ops'} d={20} x={0} y={0} from="fade">
        <Mono x={TX - 70} y={250} s={28}>{'x = ' + X203}</Mono>
        <ListTree v={vx} x={TX} y={TY} dx={DX} dy={DY} s={26} color={color} />
        <Ladybug x={TX + bug.x} y={TY + bug.y - 2} rot={bug.rot} s={0.8} o={bo} />
      </In>
      {/* Fig. 10.4: take x apart */}
      {walking ? (
        <div style={{position: 'absolute', left: 110, top: 270}}>
          <div style={{display: 'flex', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>
            <div style={{width: 280}}>expression</div><div style={{width: 190}}>shorthand</div><div>value</div>
          </div>
          {ROWS203.map((r, i) => {
            const o = rowAt[i] >= 0 ? ez(S, rowAt[i], 12) : 0;
            const isCur = i === cur;
            return (
              <div key={i} style={{position: 'absolute', left: -14, top: 44 + i * 62, width: 1010, height: 54, opacity: o, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 26, whiteSpace: 'nowrap', fontWeight: 700, borderRadius: 10, background: isCur ? rgba(C.gold, 0.12) : undefined, paddingLeft: 14, boxSizing: 'border-box'}}>
                <div style={{width: 280, color: C.text}}>{r.e}</div>
                <div style={{width: 190, color: C.teal}}>{r.sh}</div>
                <div style={{color: C.gold}}>{cx203(r.e)}</div>
              </div>
            );
          })}
        </div>
      ) : null}
      {/* cadr read right to left */}
      {sCadr && !S.on('nil') ? (
        <In at={'cadr'} x={110} y={760} w={900}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 26}}>
            {'cadr'.split('').map((ch, i) => {
              const lit = (i === 2 && S.f >= dLit) || (i === 1 && S.f >= aLit);
              return <div key={i} style={{fontFamily: MONO, fontSize: 84, fontWeight: 800, color: lit ? C.gold : i === 0 || i === 3 ? C.dim : C.text, transform: `scale(${lit ? 1.12 : 1})`}}>{ch}</div>;
            })}
            <T s={28} c={C.dim}>read right to left: <span style={{color: C.text}}>d</span> then <span style={{color: C.text}}>a</span></T>
          </div>
          <Lab x={0} y={110} s={26} o={ez(S, aLit + 20)} c={C.gold}>(cadr x) = {cx203('(cadr x)')}</Lab>
        </In>
      ) : null}
      {S.on('nil') ? (
        <In at={'nil'} x={110} y={760} w={900}>
          <Mono x={0} y={0} s={32}>{"(null? '())"}</Mono>
          <Mono x={360} y={0} s={32} c={C.teal} o={ez(S, S.at('nil', 130))}>{scm("(null? '())")}</Mono>
          <div style={{position: 'absolute', left: 0, top: 80, opacity: S.sp('nil', 160)}}>
            <Mono x={0} y={0} s={32} c={C.dim}>nil</Mono>
            <svg style={{position: 'absolute', left: -6, top: 6, overflow: 'visible'}} width={70} height={40}><line x1={0} y1={34} x2={66} y2={4} stroke={C.red} strokeWidth={5} /></svg>
            <Lab x={100} y={4} s={26}>not the empty list: <span style={{fontFamily: MONO, color: C.text}}>()</span> is</Lab>
          </div>
        </In>
      ) : null}
      {S.on('nil') && S.f > S.at('nil', 130) ? <Halo x={TX + by['dddd'].x} y={TY + by['dddd'].y + 14} r={30} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0204 Dotted pairs
const DOTTED = "'(it . (seems . (that . ())))";
export const S0204: React.FC = () => {
  const S = useS();
  const v = evalV("'(it seems that)");
  const TX = 230, TY = 320, DX = 72, DY = 78;
  const lay = treeLayout(v, DX, DY);
  const by = Object.fromEntries(lay.nodes.map(n => [n.id, n]));
  const s = 46, cw = charW(s), PX = 820, PY = 420;
  const dotIdx = DOTTED.split('').map((ch, i) => (ch === '.' ? i : -1)).filter(i => i >= 0);
  const pairs = ['', 'd', 'dd'];
  const fly = (k: number) => ez(S, S.at('dots', 70 + k * 22), 26);
  const allLanded = fly(2) >= 1;
  const textShown = DOTTED.split('').map((ch, i) => (ch === '.' ? ' ' : ch)).join('');
  const chainP = interpolate(S.f, [S.at('chain', 10), S.at('chain', 100)], [0, 3], CL);
  const bug = bugAt(by, 'ddd', chainP);
  const vl = evalV("(list 'it 'seems 'that)"), vc = evalV("(cons 'it (cons 'seems (cons 'that '())))");
  return (
    <>
      <H color={C.violet}>Dotted pairs</H>
      <Mono x={TX - 60} y={250} s={30}>(it seems that)</Mono>
      <ListTree v={v} x={TX} y={TY} dx={DX} dy={DY} s={30} dot={9} show={id => (pairs.includes(id) ? (fly(pairs.indexOf(id)) > 0 ? 0.25 : 1) : 1)} />
      {/* the dots fly into the text */}
      <In at={'dots'} d={40} x={0} y={0} from="fade">
        <Code1 x={PX} y={PY} t={textShown} s={s} />
        <Lab x={PX} y={PY - 50} s={24}>every dot is a cons</Lab>
      </In>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        {pairs.map((id, k) => {
          const p = fly(k); if (p <= 0) return null;
          const a = {x: TX + by[id].x, y: TY + by[id].y}, b = {x: PX + dotIdx[k] * cw + cw / 2, y: PY + s * 0.78};
          const x = lerp(a.x, b.x, p), y = lerp(a.y, b.y, p) - Math.sin(p * Math.PI) * 120;
          return <circle key={id} cx={x} cy={y} r={lerp(9, 6, p)} fill={p >= 1 ? C.text : C.gold} />;
        })}
      </svg>
      <Mono x={PX} y={PY + 80} s={38} c={C.teal} o={allLanded ? ez(S, S.at('dots', 70 + 2 * 22 + 30)) : 0}>{'⇒ ' + scm(DOTTED)}</Mono>
      {/* the ladybug walks cdr, cdr, cdr */}
      {S.on('chain') ? (
        <>
          <Ladybug x={TX + bug.x} y={TY + bug.y - 2} rot={bug.rot} s={0.85} />
          {chainP >= 3 ? <Halo x={TX + by['ddd'].x} y={TY + by['ddd'].y + 16} r={32} /> : null}
          <In at={'chain'} d={100} x={PX} y={PY + 170} w={1000}>
            <T s={32} w={700}>A list is a chain of pairs ending in <span style={{fontFamily: MONO, color: C.gold}}>()</span></T>
          </In>
        </>
      ) : null}
      {/* list and nested conses build the same tree */}
      {S.on('list') ? (
        <>
          {[{t: "(list 'it 'seems 'that)", v: vl, y: 760, x: 1250}, {t: "(cons 'it (cons 'seems (cons 'that '())))", v: vc, y: 880, x: 1590}].map((r, i) => (
            <div key={i} style={{opacity: S.sp('list', i * 40)}}>
              <Code1 x={110} y={r.y} t={r.t} s={30} />
              <Mono x={110 + r.t.length * charW(30) + 30} y={r.y} s={30} c={C.teal}>{'⇒ ' + printV(r.v)}</Mono>
              <ListTree v={r.v} x={r.x} y={740} dx={34} dy={44} s={22} />
            </div>
          ))}
          <Lab x={1250} y={1000} s={22} o={S.sp('list', 80)}>the same tree, both ways</Lab>
        </>
      ) : null}
    </>
  );
};


// ---------------------------------------------------------------- S0301 Functions from equations
const LEN_CODE = `(define (length x)\n  (cond ((null? x) 0)\n        (else (+ 1 (length (cdr x))))))`;
const APP_CODE = `(define (append x z)\n  (cond ((null? x) z)\n        (else (cons (car x) (append (cdr x) z)))))`;
const EqBlock: React.FC<{y: number; at: number; slide: number; eqs: [string, string][]; code: string; rewrites: string; o?: number}> = ({y, at, slide, eqs, code, rewrites, o = 1}) => {
  const S = useS();
  const p = ez(S, slide, 26);
  return (
    <div style={{opacity: o}}>
      {eqs.map((e, i) => {
        const yy = y + 24 + i * 56;
        const ty = lineY(y, 26, i + 2) - 18;
        return (
          <div key={i} style={{position: 'absolute', left: lerp(110, 1010, p), top: lerp(yy, ty, p), opacity: (1 - p) * S.sp(at, i * 20), fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
            {e[0]}<span style={{color: C.gold}}>{' ≡ '}</span>{e[1]}
          </div>
        );
      })}
      <div style={{opacity: p}}>
        <Listing x={1000} y={y} w={820} s={26} code={code} />
      </div>
      <Lab x={1010} y={y + 140} s={24} c={C.teal} o={p}>{rewrites}</Lab>
    </div>
  );
};
export const S0301: React.FC = () => {
  const S = useS();
  const W = useW();
  const wWrite = W.after('write', S.at('eqs'));
  const calls = ["(append '(a b c) '(d))", "(append '(b c) '(d))", "(append '(c) '(d))", "(append '() '(d))"];
  const waits = ['a', 'b', 'c', ''];
  const r0 = S.at('run', 10);
  const callAt = (i: number) => r0 + i * 26;
  const backAt = (i: number) => r0 + 4 * 26 + 20 + (3 - i) * 34; // results come back bottom-up
  return (
    <>
      <H color={C.green}>Functions from equations</H>
      <EqBlock y={270} at={0} slide={wWrite} eqs={[["(length '())       ", '0'], ['(length (cons a y))', '(+ 1 (length y))']]} code={LEN_CODE} rewrites={'(cons a y) → x,   y → (cdr x)'} />
      {S.on('append') ? (
        <EqBlock y={490} at={S.at('append')} slide={S.at('append', 150)} eqs={[["(append '() z)       ", 'z'], ['(append (cons a y) z)', '(cons a (append y z))']]} code={APP_CODE} rewrites={'(cons a y) → x,   a → (car x),   y → (cdr x)'} />
      ) : null}
      {S.on('run') ? calls.map((c, i) => {
        const y = 730 + i * 74;
        const res = scm(c);
        return (
          <div key={i} style={{opacity: ez(S, callAt(i), 12)}}>
            {waits[i] ? <div style={{position: 'absolute', left: 110, top: y - 4, width: 54, height: 54, borderRadius: 12, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700}}>{waits[i]}</div> : null}
            <Lab x={180} y={y + 8} s={20} o={waits[i] ? 1 : 0}>waits</Lab>
            <Code1 x={270 + i * 30} y={y} t={c} s={30} />
            <Mono x={1060} y={y} s={30} c={C.teal} o={ez(S, backAt(i), 12)}>{'⇒ ' + res}</Mono>
          </div>
        );
      }) : null}
      {S.on('run') ? <Lab x={1060} y={690} s={22} o={ez(S, backAt(3))}>on the way back, each element is consed on</Lab> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0302 Flatten (pause beat 2)
const FL_LIST = '((a) ((b b)) (((c c))))';
const FL_CODE = `(define (flatten x)\n  (cond ((null? x) x)\n        ((not (pair? x)) (list x))\n        (else (append (flatten (car x))\n                      (flatten (cdr x))))))`;
/** A flat iron seen from the side, pointing right. */
const Iron: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg style={{position: 'absolute', left: x - 150, top: y - 110, overflow: 'visible'}} width={180} height={120}>
    <path d="M10,100 L150,100 Q178,100 170,78 Q150,40 90,40 L40,40 Q12,40 10,70 Z" fill="#c9cfdd" stroke="#6d7590" strokeWidth={3} />
    <path d="M10,100 L150,100" stroke="#ffffff" strokeWidth={5} />
    <path d="M50,40 Q60,8 100,8 Q128,8 128,40" fill="none" stroke="#3a4466" strokeWidth={12} strokeLinecap="round" />
    <circle cx={72} cy={66} r={7} fill={C.red} />
  </svg>
);
export const S0302: React.FC = () => {
  const S = useS();
  const qOn = S.on('q'), ansOn = S.on('ans');
  const preO = 1 - S.lin('q', 8);
  const s = 56, cw = charW(s), LX = 260, LY = 420;
  const ironX = interpolate(S.f, [S.at('ans', 6), S.at('ans', 100)], [LX - 40, LX + FL_LIST.length * cw + 60], CL);
  const passed = (i: number) => LX + i * cw + cw / 2 < ironX - 10;
  const res = scm(`(flatten '${FL_LIST})`);
  const v = evalV(`'${FL_LIST}`);
  const lay = treeLayout(v, 30, 40);
  const leaves = lay.nodes.filter(n => n.kind === 'atom');
  const leafAt = (k: number) => S.at('leaves', 12 + k * 14);
  // which case of flatten the iron is meeting: the character just under it
  const under = Math.floor((ironX - 10 - LX) / cw);
  const chU = ansOn && under >= 0 && under < FL_LIST.length ? FL_LIST[under] : '';
  const caseLine = chU === '(' ? 4 : chU === ')' ? 2 : /[a-z]/.test(chU) ? 3 : 0;
  return (
    <>
      <H color={C.amber}>Flatten</H>
      {preO > 0 ? (
        <div style={{opacity: preO}}>
          <Listing x={110} y={270} w={900} s={28} code={FL_CODE} />
          <In at={'idea'} d={30} x={1080} y={290} w={760}>
            <T s={34} w={700} lh={1.35}>The <span style={{color: C.gold}}>flattened form</span> drops every parenthesis but the outermost pair.</T>
            <T s={28} c={C.dim} style={{marginTop: 18}}>It reads off the leaves of the tree.</T>
          </In>
        </div>
      ) : null}
      {qOn && !ansOn ? (
        <>
        <In at={'q'} x={0} y={0} from="fade">
          <Code1 x={260} y={420} t={`(flatten '${FL_LIST})`} s={56} />
          <Lab x={260} y={540} s={40} c={C.text}>What comes back?</Lab>
        </In>
        <Ring x={1640} y={330} />
        </>
      ) : null}
      {ansOn ? (
        <>
          <Mono x={LX - 170 * 0 - 0} y={LY - 70} s={26} c={C.dim}>{"(flatten '…)"}</Mono>
          <div style={{position: 'absolute', left: LX, top: LY, fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre'}}>
            {FL_LIST.split('').map((ch, i) => {
              const outer = i === 0 || i === FL_LIST.length - 1;
              const paren = ch === '(' || ch === ')';
              const gone = paren && !outer && passed(i);
              return <span key={i} style={{color: paren ? (outer ? C.text : C.slate) : C.gold, opacity: gone ? 0.08 : 1}}>{ch}</span>;
            })}
          </div>
          <Iron x={ironX} y={LY + 6} />
          <Mono x={LX} y={LY + 100} s={48} c={C.teal} o={ez(S, S.at('ans', 104))}>{'⇒ ' + res}</Mono>
          <Listing x={110} y={640} w={800} s={24} code={FL_CODE} hl={caseLine && ironX < LX + FL_LIST.length * cw + 40 ? [{at: 0, a: caseLine, b: caseLine === 4 ? 5 : caseLine, c: C.amber}] : []} />
          <Lab x={110} y={600} s={22} o={1}>the case the iron is meeting</Lab>
        </>
      ) : null}
      {S.on('leaves') ? (
        <>
          <ListTree v={v} x={1030} y={640} dx={30} dy={40} s={24}
            color={id => { const k = leaves.findIndex(n => n.id === id); return k >= 0 && S.f >= leafAt(k) ? C.gold : k >= 0 ? C.dim : undefined; }}
            show={() => S.sp('leaves')} />
          <div style={{position: 'absolute', left: 1030, top: 985, display: 'flex', gap: 18}}>
            {leaves.map((n, k) => <span key={k} style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, opacity: ez(S, leafAt(k), 10)}}>{n.label}</span>)}
          </div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0303 map
const MAP_CODE = `(define (map f x)\n  (cond ((null? x) '())\n        (else (cons (f (car x)) (map f (cdr x))))))`;
/** An ink roller (brayer) seen from the front: a drum over a row, with its handle. */
const Roller: React.FC<{x: number; y: number; h: number; c: string; label: string; spin: number; o?: number}> = ({x, y, h, c, label, spin, o = 1}) => (
  <div style={{position: 'absolute', left: x - 26, top: y - 14, opacity: o}}>
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={52} height={h + 28}>
      <line x1={26} y1={-60} x2={26} y2={0} stroke="#3a4466" strokeWidth={10} strokeLinecap="round" />
      <line x1={26} y1={-60} x2={70} y2={-110} stroke="#3a4466" strokeWidth={14} strokeLinecap="round" />
      <rect x={0} y={0} width={52} height={h + 28} rx={24} fill={rgba(c, 0.9)} stroke={c} strokeWidth={3} />
      {[0, 1, 2].map(i => { const yy = ((spin * 40 + i * (h + 28) / 3) % (h + 28)); return <line key={i} x1={6} y1={yy} x2={46} y2={yy} stroke="rgba(0,0,0,0.25)" strokeWidth={3} />; })}
    </svg>
    <div style={{position: 'absolute', left: 64, top: -132, fontFamily: MONO, fontSize: 28, fontWeight: 800, color: c, whiteSpace: 'nowrap'}}>{label}</div>
  </div>
);
const Cell: React.FC<{x: number; y: number; w: number; h?: number; t: string; c?: string; s?: number}> = ({x, y, w, h = 72, t, c = C.blue, s = 32}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${rgba(c, 0.85)}`, background: '#101833', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{t}</div>
);
/** A row of cells rolled over: a cell shows its new value once the roller has passed its middle. */
const RolledRow: React.FC<{x: number; y: number; before: string[]; after: string[]; w: number; gap?: number; rx: number; c: string; h?: number; s?: number}> = ({x, y, before, after, w, gap = 16, rx, c, h = 72, s = 32}) => (
  <>
    {before.map((b, i) => {
      const mid = x + i * (w + gap) + w / 2, done = rx > mid;
      return <Cell key={i} x={x + i * (w + gap)} y={y} w={w} h={h} s={s} t={done ? after[i] : b} c={done ? c : C.blue} />;
    })}
  </>
);
export const S0303: React.FC = () => {
  const S = useS();
  const W = useW();
  const sq = {b: scm("'(1 2 3 4 5)"), a: scm("(map square '(1 2 3 4 5))")};
  const items = (s: string) => { const v = evalV(`'${s}`); const out: string[] = []; let p: any = v; while (p && p.car !== undefined) { out.push(printV(p.car)); p = p.cdr; } return out; };
  const r1b = items(sq.b), r1a = items(sq.a);
  const r2src = '((a 1) (b 2) (c 3) (d 4))';
  const r2b = items(r2src), r2a = items(scm(`(map car '${r2src})`));
  const r3a = items(scm("(map list '(a b c) '(1 2 3))"));
  const roll = (cue: string, d: number, x0: number, x1: number) => interpolate(S.f, [S.at(cue, d), S.at(cue, d + 80)], [x0, x1], CL);
  const X1 = 110, Y1 = 330, W1 = 110, G = 16;
  const rx1 = roll('roll', 30, X1 - 40, X1 + 5 * (W1 + G) + 20);
  const Y2 = 590, W2 = 140;
  const rx2 = roll('car', 20, X1 - 40, X1 + 4 * (W2 + G) + 20);
  const Y3 = 820, W3 = 110;
  const rx3 = roll('two', 40, X1 - 40, X1 + 3 * (W3 + G) + 20);
  const codeAt = W.after('empty', S.at('roll'), -6);
  return (
    <>
      <H color={C.gold}>map</H>
      <Code1 x={X1} y={Y1 - 64} t="(map square '(1 2 3 4 5))" s={30} />
      <RolledRow x={X1} y={Y1} before={r1b} after={r1a} w={W1} gap={G} rx={rx1} c={C.gold} />
      <Roller x={rx1} y={Y1} h={72} c={C.gold} label="square" spin={S.f / 6} o={1 - S.lin('roll', 12, 112)} />
      <Mono x={X1 + 5 * (W1 + G) + 30} y={Y1 + 14} s={30} c={C.teal} o={ez(S, S.at('roll', 112))}>{'⇒ ' + sq.a}</Mono>
      <In at={codeAt} x={1080} y={300} w={760} from="right">
        <Listing x={0} y={0} w={760} s={22} code={MAP_CODE} />
        <div style={{marginTop: 150, fontFamily: MONO, fontSize: 22, color: C.dim, lineHeight: 1.6}}>
          <div>{"(map f '())        ≡ '()"}</div>
          <div>{'(map f (cons a y)) ≡ (cons (f a) (map f y))'}</div>
        </div>
      </In>
      {S.on('car') ? (
        <div style={{opacity: S.sp('car')}}>
          <Code1 x={X1} y={Y2 - 64} t={`(map car '${r2src})`} s={30} />
          <RolledRow x={X1} y={Y2} before={r2b} after={r2a} w={W2} gap={G} rx={rx2} c={C.teal} />
          <Roller x={rx2} y={Y2} h={72} c={C.teal} label="car" spin={S.f / 6} o={1 - S.lin('car', 12, 102)} />
          <Mono x={X1 + 4 * (W2 + G) + 30} y={Y2 + 14} s={30} c={C.teal} o={ez(S, S.at('car', 102))}>{'⇒ ' + scm(`(map car '${r2src})`)}</Mono>
        </div>
      ) : null}
      {S.on('two') ? (
        <div style={{opacity: S.sp('two')}}>
          <Code1 x={X1} y={Y3 - 64} t="(map list '(a b c) '(1 2 3))" s={30} />
          {['a', 'b', 'c'].map((t, i) => {
            const mid = X1 + i * (W3 + G) + W3 / 2, done = rx3 > mid;
            return done
              ? <Cell key={i} x={X1 + i * (W3 + G)} y={Y3} w={W3} h={150} t={r3a[i]} c={C.violet} s={28} />
              : <React.Fragment key={i}><Cell x={X1 + i * (W3 + G)} y={Y3} w={W3} h={70} t={t} /><Cell x={X1 + i * (W3 + G)} y={Y3 + 80} w={W3} h={70} t={String(i + 1)} /></React.Fragment>;
          })}
          <Roller x={rx3} y={Y3} h={150} c={C.violet} label="list" spin={S.f / 6} o={1 - S.lin('two', 12, 122)} />
          <Mono x={X1 + 3 * (W3 + G) + 30} y={Y3 + 54} s={30} c={C.teal} o={ez(S, S.at('two', 122))}>{'⇒ ' + scm("(map list '(a b c) '(1 2 3))")}</Mono>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0304 Association lists
/** A Rolodex: cards front to back; the front card is cards[0]. flip (0..n) flips cards over the top. hit lights a card. */
const Rolodex: React.FC<{x: number; y: number; cards: {t: string; o?: number; c?: string; note?: string}[]; flip?: number; hit?: number}> = ({x, y, cards, flip = 0, hit = -1}) => {
  const n = cards.length;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 520, height: 420, perspective: 1200}}>
      {/* the drum and stand */}
      <div style={{position: 'absolute', left: 40, top: 300, width: 440, height: 40, borderRadius: 20, background: '#2a3150', border: `3px solid ${C.line}`}} />
      <div style={{position: 'absolute', left: 90, top: 336, width: 30, height: 70, background: '#2a3150'}} />
      <div style={{position: 'absolute', left: 400, top: 336, width: 30, height: 70, background: '#2a3150'}} />
      {cards.map((c, i) => i).reverse().map(i => {
        const c = cards[i];
        const flipped = clamp01(flip - i);           // 0..1: this card turning over
        const depth = Math.max(0, i - Math.floor(flip));
        const visible = flipped < 1;
        if (!visible) return null;
        const yOff = -depth * 30, sc = 1 - depth * 0.04;
        return (
          <div key={i} style={{position: 'absolute', left: 60, top: 110 + yOff, width: 400, height: 200, transformOrigin: '50% 0%', transform: `scale(${sc}) rotateX(${flipped * 100}deg)`, opacity: (c.o ?? 1) * (1 - flipped * 0.6), borderRadius: 12, background: i === hit ? '#fff7dc' : depth === 0 ? '#f3f1ea' : '#d9d6cc', border: `3px solid ${i === hit ? C.gold : '#9a968a'}`, boxShadow: '0 6px 18px rgba(0,0,0,0.4)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 52, fontWeight: 800, color: c.c || '#1d2235'}}>{c.t}</div>
            {c.note ? <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: '#6b6658'}}>{c.note}</div> : null}
          </div>
        );
      })}
    </div>
  );
};
export const S0304: React.FC = () => {
  const S = useS();
  const W = useW();
  const items = (s: string) => { const v = evalV(`'${s}`); const out: string[] = []; let p: any = v; while (p && p.car !== undefined) { out.push(printV(p.car)); p = p.cdr; } return out; };
  const ENV = '((d 4))';
  const afterBind = items(scm(`(bind 'a 1 '${ENV})`));
  const afterAll = items(scm(`(bind-all '(a b c) '(1 2 3) '${ENV})`));
  const fBind = W.after('bind', S.at('file')), fAll = W.after('bind-all', fBind + 10);
  const AL = '((a 1) (b 2) (a 3))';
  const alist = items(AL);
  const resA = scm(`(assoc 'a '${AL})`), resZ = scm(`(assoc 'z '${AL})`);
  const fZ = W.after('binding', S.at('assoc', 120));
  const inAssoc = S.on('assoc');
  let cards: {t: string; o?: number; c?: string; note?: string}[];
  let flip = 0, hit = -1;
  if (!inAssoc) {
    if (S.f < fBind) cards = items(ENV).map(t => ({t, note: 'env'}));
    else if (S.f < fAll) cards = afterBind.map((t, i) => ({t, o: i === 0 ? ez(S, fBind, 14) : 1, note: i === 0 ? 'new' : 'env'}));
    else cards = afterAll.map((t, i) => ({t, o: i < 3 ? ez(S, fAll + i * 8, 14) : 1, note: i < 3 ? 'new' : 'env'}));
  } else {
    cards = alist.map((t, i) => ({t, note: i === 2 && S.f < fZ ? 'never reached' : undefined}));
    if (S.f < fZ) hit = S.f > S.at('assoc', 40) ? 0 : -1;
    else flip = interpolate(S.f, [fZ + 10, fZ + 70], [0, 3], CL);
  }
  return (
    <>
      <H color={C.teal}>Association lists</H>
      {!inAssoc ? (
        <>
          <Listing x={110} y={280} w={880} s={24} code={`(define (bind key value env)\n  (cons (list key value) env))\n\n(define (bind-all keys values env)\n  (append (map list keys values) env))`} hl={[{at: fBind, a: 1, b: 2, c: C.teal, until: fAll}, {at: fAll, a: 4, b: 5, c: C.teal}]} />
          <Code1 x={110} y={600} t={`(bind 'a 1 '${ENV})`} s={28} o={ez(S, fBind)} />
          <Mono x={110} y={650} s={28} c={C.teal} o={ez(S, fBind + 20)}>{'⇒ ' + scm(`(bind 'a 1 '${ENV})`)}</Mono>
          <Code1 x={110} y={740} t={`(bind-all '(a b c) '(1 2 3) '${ENV})`} s={28} o={ez(S, fAll)} />
          <Mono x={110} y={790} s={28} c={C.teal} o={ez(S, fAll + 30)}>{'⇒ ' + scm(`(bind-all '(a b c) '(1 2 3) '${ENV})`)}</Mono>
          <Illus x={110} y={900} t="env = ((d 4)), for example" />
        </>
      ) : (
        <>
          <Code1 x={110} y={320} t={`(assoc 'a '${AL})`} s={32} />
          <Mono x={110} y={380} s={32} c={C.teal} o={ez(S, S.at('assoc', 50))}>{'⇒ ' + resA}</Mono>
          <Lab x={110} y={440} s={26} o={ez(S, S.at('assoc', 70))}>the first binding wins; the older <span style={{fontFamily: MONO, color: C.text}}>(a 3)</span> is never reached</Lab>
          {S.f >= fZ ? (
            <>
              <Code1 x={110} y={600} t={`(assoc 'z '${AL})`} s={32} o={ez(S, fZ)} />
              <Mono x={110} y={660} s={32} c={C.teal} o={ez(S, fZ + 80)}>{'⇒ ' + resZ}</Mono>
              <Lab x={110} y={720} s={26} o={ez(S, fZ + 90)}>every card checked: no binding</Lab>
            </>
          ) : null}
        </>
      )}
      <In at={'file'} d={6} x={1180} y={300} from="fade">
        <Rolodex x={0} y={0} cards={cards} flip={flip} hit={hit} />
        <Lab x={60} y={440} s={22}>front card first</Lab>
      </In>
      {inAssoc && S.f >= fZ + 70 ? <Mono x={1380} y={480} s={60} c={C.red} o={ez(S, fZ + 72)}>#f</Mono> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0305 Lists of subexpressions
const PS_CODE = `(define (proper-sum x)\n  (cond ((null? x) 0)\n        ((null? (cdr x)) (car x))\n        (else (cons '+ x))))`;
const PR_CODE = `(define (proper make-kind id x)\n  (cond ((null? x) id)\n        ((null? (cdr x)) (car x))\n        (else (make-kind x))))`;
/** An adding machine with its paper tape. blocks print one after another, each with entries and a total. */
const Adder: React.FC<{x: number; y: number; op: string; blocks: {at: number; expr: string; entries: string[]; total: string}[]}> = ({x, y, op, blocks}) => {
  const S = useS();
  const shown = blocks.filter(b => S.f >= b.at);
  const lineH = 34;
  let rows: {t: string; total?: boolean; expr?: boolean; o: number}[] = [];
  shown.forEach(b => {
    rows.push({t: b.expr, expr: true, o: ez(S, b.at, 10)});
    b.entries.forEach((e, i) => rows.push({t: e, o: ez(S, b.at + 12 + i * 10, 8)}));
    rows.push({t: b.total, total: true, o: ez(S, b.at + 14 + b.entries.length * 10, 8)});
  });
  const tapeH = Math.max(60, rows.length * lineH + 30);
  return (
    <div style={{position: 'absolute', left: x, top: y}}>
      {/* paper tape, rising out of the machine */}
      <div style={{position: 'absolute', left: 60, top: 300 - tapeH, width: 220, height: tapeH, background: 'linear-gradient(180deg,#f6f1e3,#ebe4d0)', boxShadow: '0 4px 14px rgba(0,0,0,0.4)'}}>
        {rows.map((r, i) => (
          <div key={i} style={{position: 'absolute', right: 16, left: 12, top: 14 + i * lineH, fontFamily: MONO, fontSize: r.expr ? 18 : 24, fontWeight: 700, color: r.expr ? '#7d7766' : '#222', textAlign: r.expr ? 'left' : 'right', borderTop: r.total ? '2px solid #222' : undefined, opacity: r.o}}>{r.total ? r.t + ' ' + (op === '+' ? 'T' : '*') : r.t}</div>
        ))}
      </div>
      {/* the machine */}
      <div style={{position: 'absolute', left: 0, top: 296, width: 340, height: 200, borderRadius: 22, background: 'linear-gradient(180deg,#3b4468,#262d4a)', border: `3px solid ${C.line}`, boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 40, top: -6, width: 260, height: 18, borderRadius: 9, background: '#141a30'}} />
        {Array.from({length: 12}, (_, i) => <div key={i} style={{position: 'absolute', left: 30 + (i % 4) * 58, top: 36 + Math.floor(i / 4) * 48, width: 44, height: 36, borderRadius: 8, background: '#cfd5e6'}} />)}
        <div style={{position: 'absolute', left: 266, top: 36, width: 50, height: 132, borderRadius: 10, background: op === '+' ? C.gold : C.violet, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 800, color: '#1a1f33'}}>{op}</div>
      </div>
    </div>
  );
};
export const S0305: React.FC = () => {
  const S = useS();
  const W = useW();
  const b1 = S.at('tape', 20), b2 = W.after('argument', S.at('tape'), -4), b3 = W.after('none', S.at('tape'), -4);
  const b4 = W.after('times', b3 + 30, -4);
  const fMc = W.after('mccarthy', S.at('tape'));
  const fSim = W.after('similar', S.at('proper'));
  const blank = ez(S, fSim + 14, 16), toProper = ez(S, fSim + 60, 18);
  // where '+ and 0 sit in the proper-sum card (line 2 '0', line 4 "'+")
  const s = 26, cw = charW(s), CX = 1000, CY = 290;
  const pos = (line: number, col: number) => ({x: CX + 2 + s * 0.9 + col * cw, y: lineY(CY, s, line, true) - s * 0.62});
  const zero = pos(2, PS_CODE.split('\n')[1].indexOf(' 0)') + 1), plus = pos(4, PS_CODE.split('\n')[3].indexOf("'+"));
  return (
    <>
      <H color={C.gold}>Lists of subexpressions</H>
      <Adder x={110} y={340} op="+" blocks={[
        {at: b1, expr: '(+ 2 3 5)', entries: ['2', '3', '5'], total: scm('(+ 2 3 5)')},
        {at: b2, expr: '(+ 2)', entries: ['2'], total: scm('(+ 2)')},
        {at: b3, expr: '(+)', entries: [], total: scm('(+)')},
      ]} />
      <Adder x={520} y={340} op="*" blocks={[{at: b4, expr: '(*)', entries: [], total: scm('(*)')}]} />
      <In at={fMc} x={110} y={890} w={800}>
        <T s={24} c={C.dim} lh={1.35}>McCarthy: <span style={{color: C.text, fontStyle: 'italic'}}>“map was obviously wanted for differentiating sums of arbitrarily many subterms”</span></T>
      </In>
      {S.on('proper') ? (
        <>
          <div style={{opacity: S.sp('proper') * (1 - toProper)}}>
            <Listing x={CX} y={CY} w={820} s={s} title="proper-sum" code={PS_CODE} />
            {[{p: zero, w: 1, lab: 'id'}, {p: plus, w: 2, lab: 'make-kind'}].map((b, i) => (
              <div key={i} style={{position: 'absolute', left: b.p.x - 4, top: b.p.y - 2, width: b.w * cw + 8, height: s * 1.3, borderRadius: 6, background: rgba(C.gold, 0.95 * blank), border: `2px dashed ${rgba('#1a1f33', blank)}`}}>
              </div>
            ))}
            <Lab x={CX} y={CY + 245} s={24} c={C.gold} o={blank}>the blanks become parameters: <span style={{fontFamily: MONO}}>'+</span> → <span style={{fontFamily: MONO}}>make-kind</span>, <span style={{fontFamily: MONO}}>0</span> → <span style={{fontFamily: MONO}}>id</span></Lab>
          </div>
          <div style={{opacity: toProper}}>
            <Listing x={CX} y={CY} w={820} s={s} title="proper" code={PR_CODE} />
          </div>
          {[["(proper make-sum 0 '(a b c))", 0], ["(proper make-product 1 '(a))", 1]].map(([t, i]) => (
            <div key={t as string} style={{opacity: ez(S, fSim + 90 + (i as number) * 40)}}>
              <Code1 x={CX} y={590 + (i as number) * 110} t={t as string} s={28} />
              <Mono x={CX} y={636 + (i as number) * 110} s={28} c={C.teal}>{'⇒ ' + scm(t as string)}</Mono>
            </div>
          ))}
        </>
      ) : null}
    </>
  );
};
