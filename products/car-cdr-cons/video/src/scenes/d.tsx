// Chapters 6 and 7: lists in memory (cells, equality, garbage, collectors) and the close.
import React, {useContext} from 'react';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {uvTranslate} from '@remotion/effects/translate';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL, SceneCtx, rnd} from '../kit';
import {ConsBox, cellPts, CW, CH, Ladybug, Fx, Listing, Code1, scm, read, treeLayout, PRELUDE, REPLY, clamp01, lerp, NILC} from '../motifs';
import timingJson from '../timing.json';

type SS = ReturnType<typeof useS>;
type Kk = string | number;

// ---------------------------------------------------------------- helpers
/** A frame a fraction fr of the way from cue a to cue b ('END' = end of the scene). */
const btw = (S: SS, a: Kk | 'END', b: Kk | 'END', fr: number) => {
  const A = a === 'END' ? S.dur - 20 : S.at(a), B = b === 'END' ? S.dur - 20 : S.at(b);
  return Math.round(A + (B - A) * fr);
};
const ramp = (S: SS, f0: number, len = 14) => interpolate(S.f, [f0, f0 + len], [0, 1], CL);
const ez = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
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
  const after = (w: string, f0: number, d = 0) => {
    for (const x of words) if (norm(x.w) === w && fr(x) >= f0) return fr(x) + d;
    return f0 + d;
  };
  return Object.assign(W, {after});
};
const Show: React.FC<{S: SS; at: number; x: number; y: number; w?: number; out?: number; children?: React.ReactNode}> = ({S, at, x, y, w, out, children}) => {
  const p = ramp(S, at, 12) * (out === undefined ? 1 : 1 - ramp(S, out, 10));
  if (p <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, transform: `translateY(${(1 - Math.min(1, ramp(S, at, 12))) * 18}px)`}}>{children}</div>;
};
const Cap: React.FC<{c?: string; s?: number; w?: number; children?: React.ReactNode}> = ({c = C.text, s = 28, w = 700, children}) => (
  <div style={{fontFamily: FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.3}}>{children}</div>
);
const Mono: React.FC<{c?: string; s?: number; children?: React.ReactNode}> = ({c = C.text, s = 28, children}) => (
  <span style={{fontFamily: MONO, fontSize: s, fontWeight: 600, color: c, whiteSpace: 'pre'}}>{children}</span>
);
/** A pointer drawn p of the way (0..1), with an arrowhead once nearly drawn. For use inside an <svg>. */
const Ptr: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; c?: string; w?: number; bend?: number; o?: number; dash?: boolean}> =
  ({x1, y1, x2, y2, p = 1, c = C.teal, w = 4, bend = 0, o = 1, dash}) => {
    if (p <= 0 || o <= 0) return null;
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
    const cx = (x1 + x2) / 2 - (dy / L) * bend, cy = (y1 + y2) / 2 + (dx / L) * bend;
    const len = L + Math.abs(bend) * 0.7;
    const ang = Math.atan2(y2 - cy, x2 - cx);
    const hs = w * 3;
    const ex = x2 - Math.cos(ang) * hs * 0.9, ey = y2 - Math.sin(ang) * hs * 0.9;
    return (
      <g opacity={o}>
        <circle cx={x1} cy={y1} r={w * 1.3} fill={c} opacity={p > 0 ? 1 : 0} />
        <path d={`M${x1},${y1} Q${cx},${cy} ${ex},${ey}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round"
          strokeDasharray={dash ? `${w * 2.2} ${w * 2.4}` : `${len} ${len}`} strokeDashoffset={dash ? 0 : len * (1 - p)} />
        <polygon points={`0,0 ${-hs * 1.5},${-hs * 0.75} ${-hs * 1.5},${hs * 0.75}`} fill={c} transform={`translate(${x2},${y2}) rotate(${ang * 180 / Math.PI})`} opacity={interpolate(p, [0.8, 1], [0, 1], CL)} />
      </g>
    );
  };
const Full: React.FC<{children?: React.ReactNode; o?: number}> = ({children, o = 1}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>{children}</svg>
);
const Sym: React.FC<{x: number; y: number; t: string; c?: string; s?: number; o?: number}> = ({x, y, t, c = C.text, s = 30, o = 1}) => (
  <div style={{position: 'absolute', left: x - 150, top: y, width: 300, textAlign: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, opacity: o}}>{t}</div>
);
const Label: React.FC<{x: number; y: number; t: React.ReactNode; c?: string; s?: number; o?: number; right?: boolean}> = ({x, y, t, c = C.text, s = 30, o = 1, right}) => (
  <div style={{position: 'absolute', left: right ? x - 400 : x, top: y, width: right ? 400 : undefined, textAlign: right ? 'right' : undefined, fontFamily: MONO, fontSize: s, fontWeight: 800, color: c, opacity: o, whiteSpace: 'nowrap'}}>{t}</div>
);
/** A row of code with its computed reply beneath. */
const QA: React.FC<{S: SS; at: number; x: number; y: number; q: string; a: string; s?: number; aAt?: number; ac?: string; out?: number}> = ({S, at, x, y, q, a, s = 24, aAt, ac = REPLY, out}) => (
  <Show S={S} at={at} x={x} y={y} out={out}>
    <div style={{fontFamily: MONO, fontSize: s, fontWeight: 600, color: C.text, whiteSpace: 'pre'}}>{q}</div>
    <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, fontStyle: 'italic', color: ac, whiteSpace: 'pre', marginLeft: s * 1.6, opacity: ramp(S, aAt ?? at + 10, 10)}}>{a}</div>
  </Show>
);
const Pop: React.FC<{S: SS; at: number; children: React.ReactNode}> = ({S, at, children}) => {
  const p = S.sp(at);
  if (S.f < at) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, p * 1.4), transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: 'center'}}>{children}</div>;
};

// ================================================================ S0601 Cons allocates a cell
const LAMPX = (i: number) => 60 + i * 44;
const FIELDS = [
  {a: 0, b: 2, t: 'prefix', c: C.dim, dim: true},
  {a: 3, b: 17, t: 'decrement', c: C.teal, dim: false},
  {a: 18, b: 20, t: 'tag', c: C.dim, dim: true},
  {a: 21, b: 35, t: 'address', c: C.gold, dim: false},
];
const Word704: React.FC<{S: SS; carAt: number; cdrAt: number}> = ({S, carAt, cdrAt}) => (
  <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: 'linear-gradient(180deg,#2d3550,#1c2238)', border: `3px solid ${rgba(C.slate, 0.5)}`}}>
    <div style={{position: 'absolute', left: 34, top: 18, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.slate, letterSpacing: 1}}>IBM 704 <span style={{color: C.dim, fontWeight: 600}}>· one 36-bit word</span></div>
    <svg width={1680} height={360} style={{position: 'absolute', left: 0, top: 0}}>
      {FIELDS.map(fl => {
        const x1 = LAMPX(fl.a) - 16, x2 = LAMPX(fl.b) + 16;
        return <path key={fl.t} d={`M${x1},112 L${x1},100 L${x2},100 L${x2},112`} fill="none" stroke={fl.c} strokeWidth={3} opacity={fl.dim ? 0.55 : 1} />;
      })}
      {Array.from({length: 36}, (_, i) => {
        const lit = rnd('lamp' + i) > 0.45;
        const fl = FIELDS.find(q => i >= q.a && i <= q.b)!;
        const col = fl.dim ? '#8a8f9c' : fl.c;
        return <circle key={i} cx={LAMPX(i)} cy={150} r={15} fill={lit ? col : '#11162a'} stroke={rgba(col, 0.7)} strokeWidth={2.5} opacity={fl.dim ? 0.55 : 1} />;
      })}
    </svg>
    {FIELDS.map(fl => (
      <div key={fl.t} style={{position: 'absolute', left: (LAMPX(fl.a) + LAMPX(fl.b)) / 2 - 150, top: 62, width: 300, textAlign: 'center', fontFamily: FONT, fontSize: fl.dim ? 20 : 26, fontWeight: 800, color: fl.c, opacity: fl.dim ? 0.6 : 1}}>{fl.t}</div>
    ))}
    {Array.from({length: 36}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: LAMPX(i) - 20, top: 172, width: 40, textAlign: 'center', fontFamily: MONO, fontSize: 13, color: C.dim}}>{i === 0 ? 'S' : i}</div>
    ))}
    <div style={{position: 'absolute', left: LAMPX(3) - 16, top: 214, width: LAMPX(17) - LAMPX(3) + 32, textAlign: 'center', opacity: ramp(S, cdrAt, 12)}}>
      <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.teal}}>cdr</div>
      <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 600, color: C.text}}>Contents of the <b style={{color: C.teal}}>D</b>ecrement part of <b style={{color: C.teal}}>R</b>egister</div>
    </div>
    <div style={{position: 'absolute', left: LAMPX(21) - 16, top: 214, width: LAMPX(35) - LAMPX(21) + 32, textAlign: 'center', opacity: ramp(S, carAt, 12)}}>
      <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.gold}}>car</div>
      <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 600, color: C.text}}>Contents of the <b style={{color: C.gold}}>A</b>ddress part of <b style={{color: C.gold}}>R</b>egister</div>
    </div>
  </div>
);
export const S0601: React.FC = () => {
  const S = useS(); const W = useW();
  const names = W('names'), carAt = W.after('car', names), cdrAt = W.after('could-er', carAt);
  const off = S.at('off'), cells = S.at('cells'), ptr = S.at('pointer');
  // phase A: one cell with two pointers
  const oA = ramp(S, 4, 14) * (1 - ramp(S, names - 6, 12));
  // phase B: the 704 panel, switched off on "off"
  const panelO = ramp(S, names, 14) * (1 - ramp(S, off + 30, 10));
  const amount = interpolate(S.f, [off, off + 24], [0, 1], CL);
  // phase D: three conses
  const pop = [btw(S, 'cells', 'pointer', 0.2), btw(S, 'cells', 'pointer', 0.32), btw(S, 'cells', 'pointer', 0.44)]; // that, seems, it
  const special = W.after('special', cells);
  const CS = 1.3, cw = CW * CS, ch = CH * CS, Y = 560;
  const XS = [560, 900, 1240]; // it, seems, that
  const syms = ['it', 'seems', 'that'];
  const cellOn = (k: number) => S.f >= pop[2 - k]; // k: 0 it, 1 seems, 2 that
  const reply = scm(`(cons 'it (cons 'seems (cons 'that '())))`);
  const len = scm(`(length '(it seems that))`);
  const codeO = ramp(S, cells, 12);
  const hiIdx = S.f >= pop[2] ? 0 : S.f >= pop[1] ? 1 : S.f >= pop[0] ? 2 : -1;
  const segs = ['(cons \'it ', '(cons \'seems ', '(cons \'that \'())', '))'];
  return (
    <>
      <H color={C.blue}>Cons allocates a cell</H>
      {/* A: a cell with two pointers */}
      {oA > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: oA}}>
          <ConsBox x={800} y={470} s={2.2} />
          <Full>
            <Ptr x1={800 + CW * 2.2 * 0.25} y1={470 + CH * 2.2 / 2} x2={800 + CW * 2.2 * 0.25} y2={760} p={ramp(S, 14, 16)} c={C.gold} w={5} />
            <Ptr x1={800 + CW * 2.2 * 0.75} y1={470 + CH * 2.2 / 2} x2={1300} y2={531} p={ramp(S, 22, 16)} c={C.teal} w={5} />
          </Full>
          <Sym x={866} y={770} t="head" c={C.gold} s={32} />
          <Label x={1320} y={512} t="tail" c={C.teal} s={32} />
          <div style={{position: 'absolute', left: 560, top: 380, width: 800, textAlign: 'center'}}><Cap c={C.dim}>a cell: two pointers</Cap></div>
        </div>
      ) : null}
      {/* B: the IBM 704 word */}
      {panelO > 0 ? (
        <div style={{position: 'absolute', left: 120, top: 330, opacity: panelO}}>
          <Fx x={0} y={0} w={1680} h={340} effects={amount > 0 ? [tvSignalOff({amount})] : []}>
            <Word704 S={S} carAt={carAt} cdrAt={cdrAt} />
          </Fx>
          <div style={{position: 'absolute', left: 0, top: 370, width: 1680, textAlign: 'center', opacity: ramp(S, off, 12)}}><Cap c={C.dim} s={26}>a machine long gone</Cap></div>
        </div>
      ) : null}
      {/* D: three conses, three cells */}
      {codeO > 0 ? (
        <div style={{position: 'absolute', left: 300, top: 290, opacity: codeO, fontFamily: MONO, fontSize: 40, fontWeight: 600, whiteSpace: 'pre', color: C.text}}>
          {segs.map((sg, i) => <span key={i} style={{color: i === 3 ? C.text : i === hiIdx ? C.gold : i > hiIdx && hiIdx >= 0 ? C.text : C.text, background: i === hiIdx ? rgba(C.gold, 0.14) : undefined, borderRadius: 6}}>{sg}</span>)}
          <div style={{fontSize: 34, fontStyle: 'italic', color: REPLY, marginLeft: 64, marginTop: 6, opacity: ramp(S, pop[2] + 16, 10)}}>{reply}</div>
        </div>
      ) : null}
      {S.f >= cells ? (
        <>
          <Full>
            {XS.map((x, k) => {
              if (!cellOn(k)) return null;
              const t0 = pop[2 - k];
              const P = cellPts(x, Y, CS);
              return (
                <g key={k}>
                  <Ptr x1={P.car.x} y1={P.car.y} x2={P.car.x} y2={Y + ch + 70} p={ramp(S, t0 + 6, 12)} c={C.gold} />
                  {k < 2 ? <Ptr x1={P.cdr.x} y1={P.cdr.y} x2={XS[k + 1] - 4} y2={P.cdr.y} p={ramp(S, t0 + 8, 12)} c={C.teal} /> : <Ptr x1={P.cdr.x} y1={P.cdr.y} x2={x + cw + 92} y2={P.cdr.y} p={ramp(S, t0 + 8, 12)} c={C.teal} />}
                </g>
              );
            })}
            {S.f >= pop[2] ? <Ptr x1={330} y1={Y + ch / 2} x2={XS[0] - 4} y2={Y + ch / 2} p={ramp(S, pop[2] + 10, 12)} c={C.blue} w={5} /> : null}
            {S.f >= special ? <circle cx={XS[2] + cw + 128} cy={Y + ch / 2} r={44} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray={280} strokeDashoffset={280 * (1 - ramp(S, special, 14))} /> : null}
            {S.f >= ptr ? <Ptr x1={420} y1={880} x2={XS[0] + cw * 0.35} y2={Y + ch + 4} p={ramp(S, ptr + 10, 14)} c={C.teal} w={4} dash bend={-30} /> : null}
          </Full>
          {XS.map((x, k) => cellOn(k) ? (
            <div key={k} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
              <Pop S={S} at={pop[2 - k]}>
                <ConsBox x={x} y={Y} s={CS} />
              </Pop>
              <Sym x={x + cw * 0.25} y={Y + ch + 78} t={syms[k]} s={32} o={ramp(S, pop[2 - k] + 14, 10)} />
            </div>
          ) : null)}
          {S.f >= pop[0] ? <Label x={XS[2] + cw + 100} y={Y + ch / 2 - 20} t="()" c={NILC} s={34} o={ramp(S, pop[0] + 14, 10)} /> : null}
          {S.f >= pop[2] ? <Label x={270} y={Y + ch / 2 - 22} t="x" c={C.blue} s={38} o={ramp(S, pop[2] + 10, 10)} /> : null}
          <Show S={S} at={pop[2] + 20} x={1300} y={420} w={560}><Cap c={C.dim} s={30}>three conses, three cells</Cap></Show>
          <Show S={S} at={special} x={1250} y={800} w={600}><Cap c={C.amber} s={26}>() is a special pointer, used for nothing else</Cap></Show>
          <Show S={S} at={ptr} x={150} y={880} w={600}>
            <div style={{display: 'inline-block', padding: '14px 20px', borderRadius: 14, border: `2px solid ${rgba(C.teal, 0.6)}`, background: '#101833'}}>
              <Mono s={30}>(length x)</Mono>
              <div style={{fontFamily: MONO, fontSize: 28, fontStyle: 'italic', fontWeight: 700, color: REPLY, marginLeft: 40, opacity: ramp(S, ptr + 26, 10)}}>{len}</div>
            </div>
          </Show>
          <Show S={S} at={ptr + 20} x={760} y={900} w={760}><Cap c={C.teal}>only the pointer is copied</Cap></Show>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0602 Same contents, different cells
const XC = [470, 760, 1050], XY = 430; // x's three cells
const YC = {x: 330, y: 730};           // y's one cell
export const S0602: React.FC = () => {
  const S = useS(); const W = useW();
  const share = S.at('share'), equalC = S.at('equal'), eqC = S.at('eq'), hello = S.at('hello');
  const yAt = W.after('allocates', share), carEq = W.after('car', eqC);
  const mainO = 1 - ramp(S, hello, 12);
  const sym3 = ['it', 'seems', 'that'];
  const xs = (k: number) => cellPts(XC[k], XY);
  const yp = cellPts(YC.x, YC.y);
  const SY = 590;
  // computed verdicts
  const vEqual = scm(`(define x '(it seems that)) (define y (cons (car x) (cdr x))) (equal? x y)`);
  const vEq = scm(`(define x '(it seems that)) (define y (cons (car x) (cdr x))) (eq? x y)`);
  const vCar = scm(`(define x '(it seems that)) (define y (cons (car x) (cdr x))) (eq? (car x) (car y))`);
  const hEqual = scm(`(equal? '(hello world) '(hello world))`);
  const hEq = scm(`(eq? '(hello world) '(hello world))`);
  // ladybugs walk in step: it, seems, that, ()
  const steps = [0.12, 0.34, 0.56, 0.78].map(fr => btw(S, 'equal', 'eq', fr));
  const k = steps.filter(t => S.f >= t).length - 1;
  const posX = (i: number) => i < 3 ? {x: xs(i).car.x, y: XY - 22} : {x: 1270, y: XY + 6};
  const posY = (i: number) => i === 0 ? {x: yp.car.x, y: YC.y + 82} : i < 3 ? {x: xs(i).car.x, y: XY + CH + 26} : {x: 1270, y: XY + 62};
  const glide = (pos: (i: number) => {x: number; y: number}) => {
    if (k < 0) return pos(0);
    if (k >= 3) return pos(3);
    const t = ez((S.f - steps[k]) / 14);
    const a = pos(k), b = pos(Math.min(3, k + 1));
    return S.f < steps[k] + 14 && k > 0 ? {x: lerp(pos(k - 1).x, a.x, t), y: lerp(pos(k - 1).y, a.y, t)} : a;
  };
  void glide;
  const at = (pos: (i: number) => {x: number; y: number}) => {
    if (k < 0) return pos(0);
    const t = ez((S.f - steps[k]) / 12);
    const prev = pos(Math.max(0, k - 1)), cur = pos(k);
    return k === 0 ? cur : {x: lerp(prev.x, cur.x, t), y: lerp(prev.y, cur.y, t)};
  };
  const bugO = ramp(S, steps[0] - 8, 10) * (1 - ramp(S, eqC, 10));
  const found = ['it', 'seems', 'that', '()'];
  const PX = 1350;
  return (
    <>
      <H color={C.blue}>Same contents, different cells</H>
      {mainO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: mainO}}>
          <div style={{position: 'absolute', left: 150, top: 240}}><Code1 x={0} y={0} t={`(define x '(it seems that))`} s={30} /></div>
          {S.f >= share ? <div style={{position: 'absolute', left: 150, top: 290, opacity: ramp(S, W.after('define', share), 12)}}><Code1 x={0} y={0} t={`(define y (cons (car x) (cdr x)))`} s={30} /></div> : null}
          <Full>
            {/* x's chain */}
            {XC.map((x, i) => (
              <g key={i}>
                <Ptr x1={xs(i).car.x} y1={xs(i).car.y} x2={xs(i).car.x} y2={SY - 6} c={S.f >= carEq && i === 0 ? C.gold : rgba(C.gold, 0.8)} w={S.f >= carEq && i === 0 ? 6 : 4} />
                <Ptr x1={xs(i).cdr.x} y1={xs(i).cdr.y} x2={i < 2 ? XC[i + 1] - 4 : 1240} y2={xs(i).cdr.y} c={C.teal} />
              </g>
            ))}
            <Ptr x1={250} y1={XY + CH / 2} x2={XC[0] - 4} y2={XY + CH / 2} c={C.blue} w={S.f >= eqC && S.f < carEq ? 7 : 5} />
            {/* y's new cell */}
            {S.f >= yAt ? (
              <>
                <Ptr x1={110} y1={YC.y + CH / 2} x2={YC.x - 4} y2={YC.y + CH / 2} p={ramp(S, yAt + 6, 12)} c={C.violet} w={S.f >= eqC && S.f < carEq ? 7 : 5} />
                <Ptr x1={yp.car.x} y1={yp.car.y} x2={xs(0).car.x - 20} y2={SY + 46} p={ramp(S, yAt + 12, 14)} c={S.f >= carEq ? C.gold : rgba(C.gold, 0.8)} w={S.f >= carEq ? 6 : 4} bend={20} />
                <Ptr x1={yp.cdr.x} y1={yp.cdr.y} x2={xs(1).bottom.x} y2={XY + CH + 4} p={ramp(S, yAt + 18, 16)} c={C.teal} bend={60} />
              </>
            ) : null}
            {/* eq?: tips of x and y */}
            {S.f >= eqC + 10 && S.f < carEq ? (
              <>
                <circle cx={XC[0]} cy={XY + CH / 2} r={16} fill="none" stroke={C.red} strokeWidth={4} opacity={ramp(S, eqC + 10, 8)} />
                <circle cx={YC.x} cy={YC.y + CH / 2} r={16} fill="none" stroke={C.red} strokeWidth={4} opacity={ramp(S, eqC + 10, 8)} />
              </>
            ) : null}
            {S.f >= carEq + 10 ? <circle cx={xs(0).car.x} cy={SY + 22} r={46} fill="none" stroke={C.green} strokeWidth={5} strokeDasharray={290} strokeDashoffset={290 * (1 - ramp(S, carEq + 10, 16))} /> : null}
          </Full>
          {XC.map((x, i) => <ConsBox key={i} x={x} y={XY} />)}
          {sym3.map((t, i) => <Sym key={t} x={xs(i).car.x} y={SY} t={t} s={30} />)}
          <Label x={1250} y={XY + 6} t="()" c={NILC} s={30} />
          <Label x={200} y={XY + 6} t="x" c={C.blue} s={36} />
          {S.f >= yAt ? (
            <>
              <Pop S={S} at={yAt}><ConsBox x={YC.x} y={YC.y} c={C.violet} /></Pop>
              <Label x={64} y={YC.y + 6} t="y" c={C.violet} s={36} o={ramp(S, yAt + 6, 10)} />
              <Show S={S} at={yAt + 30} x={480} y={790} w={600}><Cap c={C.dim} s={24}>one new cell: same head, same tail</Cap></Show>
            </>
          ) : null}
          {/* the ladybugs */}
          {bugO > 0 ? (
            <>
              <Ladybug x={at(posX).x} y={at(posX).y} rot={90} o={bugO} s={0.8} />
              <Ladybug x={at(posY).x} y={at(posY).y} rot={90} o={bugO} s={0.8} />
            </>
          ) : null}
        </div>
      ) : null}
      {/* verdict panel */}
      <div style={{position: 'absolute', left: PX, top: 240, width: 520, opacity: mainO}}>
        {S.f >= equalC ? (
          <div style={{opacity: ramp(S, equalC, 10)}}>
            <Cap c={C.dim} s={26}>equal? compares contents</Cap>
            <div style={{display: 'flex', gap: 10, margin: '10px 0 6px'}}>
              {found.map((t, i) => (
                <div key={t} style={{opacity: ramp(S, steps[i] + 6, 8), padding: '4px 10px', borderRadius: 10, border: `2px solid ${rgba(C.green, 0.6)}`, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text}}>{t} <span style={{color: C.green}}>=</span></div>
              ))}
            </div>
            <div style={{position: 'relative', height: 90}}><QA S={S} at={steps[3] + 14} x={0} y={4} q="(equal? x y)" a={vEqual} s={26} /></div>
          </div>
        ) : null}
        {S.f >= eqC ? (
          <div style={{position: 'absolute', left: 0, top: 250, width: 520, opacity: ramp(S, eqC, 10)}}>
            <Cap c={C.dim} s={26}>eq? compares the pointers</Cap>
            <div style={{position: 'relative', height: 90}}><QA S={S} at={eqC + 12} x={0} y={8} q="(eq? x y)" a={vEq} s={26} ac={C.red} /></div>
            <div style={{position: 'relative', height: 90}}><QA S={S} at={carEq + 12} x={0} y={8} q="(eq? (car x) (car y))" a={vCar} s={26} ac={C.green} /></div>
          </div>
        ) : null}
      </div>
      {/* two '(hello world)s */}
      {S.f >= hello ? <Hello S={S} at={hello} vEqual={hEqual} vEq={hEq} /> : null}
    </>
  );
};
const Hello: React.FC<{S: SS; at: number; vEqual: string; vEq: string}> = ({S, at, vEqual, vEq}) => {
  const o = ramp(S, at + 6, 12);
  const TY = 420, BY = 760, X0 = 560, X1 = 880, SY = 590;
  const p = (x: number, y: number) => cellPts(x, y);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Full>
        {[TY, BY].map((y, r) => (
          <g key={r}>
            <Ptr x1={p(X0, y).car.x} y1={r === 0 ? p(X0, y).bottom.y - 28 : y + 28} x2={X0 + 30} y2={r === 0 ? SY - 4 : SY + 44} c={C.gold} p={ramp(S, at + 14 + r * 8, 12)} />
            <Ptr x1={p(X1, y).car.x} y1={r === 0 ? p(X1, y).bottom.y - 28 : y + 28} x2={X1 + 30} y2={r === 0 ? SY - 4 : SY + 44} c={C.gold} p={ramp(S, at + 18 + r * 8, 12)} />
            <Ptr x1={p(X0, y).cdr.x} y1={p(X0, y).cdr.y} x2={X1 - 4} y2={p(X1, y).cdr.y} c={C.teal} p={ramp(S, at + 14 + r * 8, 12)} />
            <Ptr x1={p(X1, y).cdr.x} y1={p(X1, y).cdr.y} x2={X1 + CW + 70} y2={p(X1, y).cdr.y} c={C.teal} p={ramp(S, at + 18 + r * 8, 12)} />
          </g>
        ))}
      </Full>
      {[TY, BY].map(y => [X0, X1].map(x => <ConsBox key={x + '_' + y} x={x} y={y} />))}
      {[TY, BY].map(y => <Label key={y} x={X1 + CW + 80} y={y + 8} t="()" c={NILC} s={28} />)}
      <Sym x={X0 + 30} y={SY} t="hello" s={30} />
      <Sym x={X1 + 30} y={SY} t="world" s={30} />
      <Label x={X0 - 40} y={TY + 6} t="'(hello world)" c={C.gold} s={28} right />
      <Label x={X0 - 40} y={BY + 6} t="'(hello world)" c={C.gold} s={28} right />
      <div style={{position: 'absolute', left: 1220, top: 330, width: 660}}>
        <Cap c={C.dim} s={28}>four cells, two chains</Cap>
        <div style={{position: 'relative', height: 100}}><QA S={S} at={at + 30} x={0} y={14} q="(equal? '(hello world) '(hello world))" a={vEqual} s={23} /></div>
        <div style={{position: 'relative', height: 100}}><QA S={S} at={at + 46} x={0} y={14} q="(eq? '(hello world) '(hello world))" a={vEq} s={23} ac={C.red} /></div>
        <div style={{marginTop: 18, opacity: ramp(S, at + 60, 12)}}><Cap c={C.text} s={28}>equal, but not eq?</Cap></div>
      </div>
    </div>
  );
};

// ================================================================ S0603 Garbage
const SLOT = (i: number) => ({x: 250 + i * 165, y: 860});
export const S0603: React.FC = () => {
  const S = useS(); const W = useW();
  const free = S.at('free'), short = S.at('short'), eager = S.at('eager'), lazy = S.at('lazy');
  const popAt = W.after('pop', free), pushAt = W.after('push', free), gcAt = W.after('garbage', free);
  const shortPop = short + 8, printed = W.after('printed', short), defAt = W.after('define', short);
  const savedPop = defAt + 8;
  const cutAt = W.after('drops', eager) - 4, backAt = cutAt + 22;
  const runsAt = W.after('runs', lazy), collectAt = W.after('collects', lazy), haltAt = W.after('halting', lazy);
  // free chain: cells c0..c5. c0 pops at shortPop, c1 at savedPop. c0 returns to the head at backAt.
  const out0 = S.f >= shortPop && !(S.f >= backAt);
  const out1 = S.f >= savedPop;
  const chain: number[] = [0, 1, 2, 3, 4, 5].filter(c => !(c === 0 && out0) && !(c === 1 && out1));
  // lazy heap: 4 grey cells pile up, returned at collectAt
  const heapT = [0.12, 0.3, 0.48, 0.62].map(fr => Math.round(lerp(lazy, runsAt, fr)));
  const heapBack = S.f >= collectAt + 14;
  const chainAll = heapBack ? [6, 7, 8, 9, ...chain] : chain;
  // positions of chain cells, gliding when the chain changes
  const slotOf = (c: number) => chainAll.indexOf(c);
  const shift = ramp(S, Math.max(shortPop, savedPop > S.f ? shortPop : savedPop), 14);
  void shift;
  const A = {x: 520, y: 450}, B = {x: 1120, y: 450};
  const HEAP = [{x: 260, y: 470}, {x: 420, y: 470}, {x: 580, y: 470}, {x: 340, y: 570}];
  const gauge = S.f < lazy ? 0.35 : interpolate(S.f, [lazy, runsAt, collectAt, collectAt + 20], [0.35, 1, 1, 0.45], CL);
  // c0's position over time
  const c0pos = () => {
    if (S.f < shortPop) return SLOT(slotOf(0));
    if (S.f < backAt) { const t = ez((S.f - shortPop) / 16); const s0 = SLOT(0); return {x: lerp(s0.x, A.x, t), y: lerp(s0.y, A.y, t)}; }
    const t = ez((S.f - backAt) / 18); const s0 = SLOT(0); return {x: lerp(A.x, s0.x, t), y: lerp(A.y, s0.y, t)};
  };
  const c1pos = () => {
    if (S.f < savedPop) return SLOT(slotOf(1));
    const t = ez((S.f - savedPop) / 16); const s = SLOT(S.f < shortPop ? 1 : 0); return {x: lerp(s.x, B.x, t), y: lerp(s.y, B.y, t)};
  };
  const shortGrey = S.f >= printed + 10 && !(S.f >= eager + 8 && S.f < cutAt + 6);
  const eagerReplay = S.f >= eager + 8;
  const replyArrow = (S.f >= shortPop + 10 && S.f < printed + 10) || (eagerReplay && S.f < cutAt);
  const replyO = S.f < printed + 10 ? 1 - ramp(S, printed, 10) : 1 - ramp(S, cutAt, 8);
  const count0 = eagerReplay ? (S.f >= cutAt + 4 ? 0 : 1) : undefined;
  const shortReply = scm(`(cons 'short-lived '())`);
  const savedReply = scm(`(define x (cons 'saved '())) x`);
  const p0 = c0pos(), p1 = c1pos();
  const inChainPos = (c: number) => {
    // glide from previous slot to current slot
    const i = slotOf(c); const s = SLOT(i);
    return s;
  };
  return (
    <>
      <H color={C.blue}>Garbage</H>
      {/* the free list */}
      <Full>
        <Ptr x1={118} y1={888} x2={(chainAll.length ? inChainPos(chainAll[0]).x : 300) - 4} y2={888} c={C.green} w={5} />
        {chainAll.map((c, i) => {
          const s = inChainPos(c);
          const nx = i + 1 < chainAll.length ? inChainPos(chainAll[i + 1]).x - 4 : s.x + CW + 60;
          return <Ptr key={c} x1={s.x + CW * 0.75} y1={s.y + CH / 2} x2={nx} y2={s.y + CH / 2} c={rgba(C.green, 0.7)} w={3} />;
        })}
      </Full>
      <Label x={30} y={866} t="free" c={C.green} s={32} />
      {chainAll.map(c => {
        const s = inChainPos(c);
        if (c === 0 && S.f >= backAt && S.f < backAt + 18) return null;
        return <ConsBox key={c} x={s.x} y={s.y} c={C.green} />;
      })}
      {chainAll.length ? <Label x={SLOT(chainAll.length - 1).x + CW + 70} y={866} t="()" c={NILC} s={28} /> : null}
      <Show S={S} at={popAt} x={250} y={760} w={300}><Cap c={C.green} s={26}>↑ pop to allocate</Cap></Show>
      <Show S={S} at={pushAt} x={560} y={760} w={300}><Cap c={C.green} s={26}>↓ push to free</Cap></Show>
      <Show S={S} at={gcAt} x={150} y={250} w={1400} out={short - 4}><Cap c={C.dim} s={30}>A cell nothing points to can go back. Garbage collection does it automatically.</Cap></Show>
      {/* the work area */}
      <Show S={S} at={short} x={150} y={250} w={900}>
        <Mono s={30}>(cons 'short-lived '())</Mono>
        <div style={{fontFamily: MONO, fontSize: 28, fontStyle: 'italic', fontWeight: 700, color: REPLY, marginLeft: 48, opacity: ramp(S, shortPop + 12, 10)}}>{shortReply}</div>
      </Show>
      <Show S={S} at={defAt} x={1000} y={250} w={900}>
        <Mono s={30}>(define x (cons 'saved '()))</Mono>
      </Show>
      <Full>
        {S.f >= shortPop + 8 && !(S.f >= backAt) ? (
          <>
            <Ptr x1={p0.x + CW * 0.25} y1={p0.y + CH / 2} x2={p0.x + CW * 0.25} y2={p0.y + CH + 60} p={ramp(S, shortPop + 10, 10)} c={shortGrey ? '#59617e' : C.gold} />
            <Ptr x1={p0.x + CW * 0.75} y1={p0.y + CH / 2} x2={p0.x + CW + 70} y2={p0.y + CH / 2} p={ramp(S, shortPop + 12, 10)} c={shortGrey ? '#59617e' : C.teal} />
          </>
        ) : null}
        {replyArrow ? <Ptr x1={A.x - 190} y1={A.y + CH / 2} x2={A.x - 4} y2={A.y + CH / 2} c={C.blue} w={5} o={replyO} p={ramp(S, eagerReplay ? eager + 8 : shortPop + 10, 12)} /> : null}
        {eagerReplay && S.f >= cutAt && S.f < backAt ? <g opacity={1 - ramp(S, cutAt + 10, 8)}><line x1={A.x - 115} y1={A.y - 2} x2={A.x - 75} y2={A.y + 58} stroke={C.red} strokeWidth={6} /><line x1={A.x - 75} y1={A.y - 2} x2={A.x - 115} y2={A.y + 58} stroke={C.red} strokeWidth={6} /></g> : null}
        {S.f >= savedPop + 8 ? (
          <>
            <Ptr x1={B.x - 150} y1={B.y + CH / 2} x2={B.x - 4} y2={B.y + CH / 2} p={ramp(S, savedPop + 14, 10)} c={C.blue} w={5} />
            <Ptr x1={p1.x + CW * 0.25} y1={p1.y + CH / 2} x2={p1.x + CW * 0.25} y2={p1.y + CH + 60} p={ramp(S, savedPop + 10, 10)} c={C.gold} />
            <Ptr x1={p1.x + CW * 0.75} y1={p1.y + CH / 2} x2={p1.x + CW + 70} y2={p1.y + CH / 2} p={ramp(S, savedPop + 12, 10)} c={C.teal} />
          </>
        ) : null}
      </Full>
      {S.f >= shortPop && !(S.f >= backAt + 18) ? (
        <>
          <ConsBox x={p0.x} y={p0.y} c={C.blue} grey={shortGrey} count={S.f >= backAt ? undefined : count0} />
          {S.f >= shortPop + 10 && S.f < backAt ? (
            <>
              <Sym x={p0.x + CW * 0.25} y={p0.y + CH + 66} t="short-lived" s={26} c={shortGrey ? '#7d84a0' : C.text} />
              <Label x={p0.x + CW + 80} y={p0.y + 10} t="()" c={NILC} s={24} />
              {replyArrow ? <Label x={A.x - 210} y={A.y + 6} t="the reply" c={C.blue} s={24} o={replyO} right /> : null}
              {shortGrey ? <Label x={A.x - 30} y={A.y - 52} t="unreachable" c="#9aa2bf" s={24} /> : null}
            </>
          ) : null}
        </>
      ) : null}
      {S.f >= savedPop ? (
        <>
          <ConsBox x={p1.x} y={p1.y} c={C.blue} count={eagerReplay ? 1 : undefined} />
          {S.f >= savedPop + 10 ? (
            <>
              <Sym x={p1.x + CW * 0.25} y={p1.y + CH + 66} t="saved" s={26} />
              <Label x={p1.x + CW + 80} y={p1.y + 10} t="()" c={NILC} s={24} />
              <Label x={B.x - 200} y={B.y + 8} t="x" c={C.blue} s={34} />
              <Show S={S} at={savedPop + 24} x={B.x - 120} y={B.y + CH + 110} w={500}><Cap c={C.dim} s={24}>reachable through x: {savedReply}</Cap></Show>
            </>
          ) : null}
        </>
      ) : null}
      {/* eager */}
      <Show S={S} at={eager} x={150} y={330} w={760} out={lazy - 6}>
        <div style={{display: 'inline-block', padding: '6px 16px', borderRadius: 10, background: rgba(C.amber, 0.18), border: `2px solid ${C.amber}`}}><Cap c={C.amber} s={26}>eager: a reference count in each cell</Cap></div>
      </Show>
      {/* lazy */}
      <Show S={S} at={lazy} x={150} y={330} w={900}>
        <div style={{display: 'inline-block', padding: '6px 16px', borderRadius: 10, background: rgba(C.violet, 0.18), border: `2px solid ${C.violet}`}}><Cap c={C.violet} s={26}>lazy: wait until memory runs out</Cap></div>
      </Show>
      {S.f >= lazy ? heapT.map((t, i) => (S.f >= t && !(S.f >= collectAt + 14)) ? (
        <div key={i} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - ramp(S, collectAt, 14)}}>
          <Pop S={S} at={t}><ConsBox x={HEAP[i].x} y={HEAP[i].y} grey /></Pop>
        </div>
      ) : null) : null}
      {S.f >= lazy ? (
        <div style={{position: 'absolute', left: 1680, top: 470, opacity: ramp(S, lazy, 10)}}>
          <div style={{width: 64, height: 300, borderRadius: 12, border: `3px solid ${C.slate}`, position: 'relative', overflow: 'hidden', background: '#101833'}}>
            <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: `${gauge * 100}%`, background: gauge > 0.97 ? C.red : C.violet}} />
          </div>
          <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim, marginTop: 8, width: 140, marginLeft: -38, textAlign: 'center'}}>memory in use</div>
          {S.f >= runsAt ? <div style={{position: 'absolute', left: -38, top: -44, width: 140, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.red}}>full</div> : null}
        </div>
      ) : null}
      <Show S={S} at={haltAt} x={150} y={680} w={480}>
        <div style={{display: 'inline-block', padding: '8px 16px', borderRadius: 10, background: rgba(C.red, 0.16), border: `2px solid ${C.red}`}}><Cap c={C.red} s={24}>❚❚ all other work halts</Cap></div>
      </Show>
    </>
  );
};

// ================================================================ S0604 Mark, sweep, copy
// memory: 2 rows x 7 cells. Roots point into cells 0 and 7.
const MX = (i: number) => 330 + (i % 7) * 210, MY = (i: number) => 330 + Math.floor(i / 7) * 230;
const EDGES: [number, number, 'car' | 'cdr'][] = [[0, 1, 'cdr'], [1, 2, 'cdr'], [1, 9, 'car'], [7, 8, 'cdr'], [8, 1, 'car'], [9, 10, 'cdr'], [3, 4, 'cdr'], [4, 11, 'car'], [12, 13, 'cdr'], [5, 6, 'cdr']];
const ROOTS = [0, 7];
const depthOf = (() => {
  const d: Record<number, number> = {}; let q = [...ROOTS]; ROOTS.forEach(r => (d[r] = 0));
  while (q.length) { const n: number[] = []; for (const a of q) for (const [s, t] of EDGES) if (s === a && d[t] === undefined) { d[t] = d[a] + 1; n.push(t); } q = n; }
  return d;
})();
const MAXD = Math.max(...Object.values(depthOf));
// the copying strip: 16 slots; working half 0..7; reachable cells at 0, 2, 5, 7 linked in order
const SLOTW = 100, STRIP_W = 1600, STRIP_H = 240;
const WORK = [{s: 0, r: true}, {s: 1, r: false}, {s: 2, r: true}, {s: 3, r: false}, {s: 4, r: false}, {s: 5, r: true}, {s: 6, r: false}, {s: 7, r: true}];
export const S0604: React.FC = () => {
  const S = useS(); const W = useW();
  const ink = S.at('ink'), sweep = S.at('sweep'), copy = S.at('copy'), swap = S.at('swap');
  const stepT = (d: number) => Math.round(lerp(ink + 20, Math.min(sweep - 10, ink + 20 + (MAXD + 1) * 40), d / (MAXD + 1)));
  const inked = (i: number) => depthOf[i] !== undefined && S.f >= stepT(depthOf[i]) + 10;
  const sweepX = interpolate(S.f, [sweep + 8, btw(S, 'sweep', 'copy', 0.85)], [200, 1820], CL);
  const swept = (i: number) => depthOf[i] === undefined && sweepX > MX(i) + CW / 2;
  const inkFade = 1 - ramp(S, btw(S, 'sweep', 'copy', 0.88), 12);
  const memO = 1 - ramp(S, copy - 4, 10);
  const nFree = Array.from({length: 14}, (_, i) => i).filter(swept).length;
  // copying
  const copyAt = (k: number) => btw(S, 'copy', 'swap', 0.45 + k * 0.1);
  const reach = WORK.filter(w => w.r);
  const u = -0.5 * ez((S.f - swap) / 26) * (S.f >= swap ? 1 : 0);
  const virt = W.after('virtual', swap);
  const INK = '#7a5cff';
  return (
    <>
      <H color={C.blue}>Mark, sweep, copy</H>
      {memO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: memO}}>
          <Full>
            {ROOTS.map((r, k) => <Ptr key={r} x1={150} y1={MY(r) + CH / 2} x2={MX(r) - 4} y2={MY(r) + CH / 2} c={inked(r) && inkFade > 0.05 ? INK : C.blue} w={5} />)}
            {EDGES.map(([s, t, f], k) => {
              const a = cellPts(MX(s), MY(s)), b = cellPts(MX(t), MY(t));
              const from = f === 'car' ? a.car : a.cdr;
              const same = MY(s) === MY(t);
              const to = same ? (MX(t) > MX(s) ? b.left : b.right) : (MY(t) > MY(s) ? b.top : b.bottom);
              const on = depthOf[s] !== undefined;
              const pInk = on ? ramp(S, stepT(depthOf[s]) + 10, 26) : 0;
              const base = <Ptr x1={from.x} y1={from.y} x2={to.x + (same ? (MX(t) > MX(s) ? -4 : 4) : 0)} y2={to.y + (same ? 0 : (MY(t) > MY(s) ? -4 : 4))} c={depthOf[s] === undefined && swept(s) ? '#3a4160' : rgba(C.slate, 0.8)} w={3} bend={same ? -22 : 26} />;
              return (
                <g key={k}>
                  {base}
                  {pInk > 0 ? <g opacity={inkFade}><Ptr x1={from.x} y1={from.y} x2={to.x + (same ? (MX(t) > MX(s) ? -4 : 4) : 0)} y2={to.y + (same ? 0 : (MY(t) > MY(s) ? -4 : 4))} c={INK} w={6} bend={same ? -22 : 26} p={pInk} /></g> : null}
                </g>
              );
            })}
          </Full>
          <Label x={40} y={MY(0) - 2} t="root" c={C.blue} s={24} />
          <Label x={40} y={MY(7) - 2} t="root" c={C.blue} s={24} />
          {Array.from({length: 14}, (_, i) => {
            const mark = inked(i) && inkFade > 0.05 ? INK : undefined;
            if (swept(i)) return <div key={i} style={{position: 'absolute', left: MX(i), top: MY(i), width: CW, height: CH, border: `3px dashed ${rgba(C.green, 0.5)}`, borderRadius: 8, boxSizing: 'border-box'}} />;
            return <ConsBox key={i} x={MX(i)} y={MY(i)} grey={depthOf[i] === undefined} mark={mark} c={C.blue} />;
          })}
          {/* the squeegee */}
          {S.f >= sweep + 8 && sweepX < 1820 ? (
            <div style={{position: 'absolute', left: sweepX - 10, top: 280, width: 20, height: 400}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: 20, height: 400, borderRadius: 8, background: 'linear-gradient(90deg,#222,#444)', boxShadow: `0 0 0 3px ${rgba(C.slate, 0.4)}`}} />
              <div style={{position: 'absolute', left: -60, top: 186, width: 60, height: 14, borderRadius: 6, background: '#8a6b3a'}} />
            </div>
          ) : null}
          {/* free chain */}
          <Label x={150} y={860} t="free" c={C.green} s={28} o={ramp(S, sweep, 10)} />
          {Array.from({length: nFree}, (_, j) => <ConsBox key={j} x={260 + j * 150} y={856} c={C.green} s={0.9} />)}
          <Show S={S} at={ink + 4} x={1100} y={760} w={760} out={sweep}><Cap c={INK}>mark: ink runs along the pointers</Cap></Show>
          <Show S={S} at={sweep + 4} x={1100} y={760} w={760}><Cap c={C.green}>sweep: every cell, one end to the other</Cap></Show>
        </div>
      ) : null}
      {/* copying collector */}
      {S.f >= copy - 4 ? (
        <div style={{position: 'absolute', inset: 0, opacity: ramp(S, copy - 4, 12)}}>
          <div style={{position: 'absolute', left: 160, top: 330, width: 800, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.blue}}>working half</div>
          <div style={{position: 'absolute', left: 960, top: 330, width: 800, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.green}}>free half</div>
          <div style={{position: 'absolute', left: 958, top: 380, width: 4, height: 300, background: rgba(C.slate, 0.6)}} />
          <div style={{position: 'absolute', left: 160, top: 400, width: STRIP_W, height: STRIP_H, background: '#0f1530', borderRadius: 16, border: `2px solid ${rgba(C.line, 0.8)}`, boxSizing: 'border-box'}} />
          <Fx x={160} y={400} w={STRIP_W} h={STRIP_H} effects={u !== 0 ? [uvTranslate({u})] : []}>
            <svg width={STRIP_W} height={STRIP_H} style={{position: 'absolute', left: 0, top: 0}}>
              {reach.slice(0, -1).map((w, k) => {
                const x1 = w.s * SLOTW + 10 + 0.75 * 80, x2 = reach[k + 1].s * SLOTW + 10;
                return <path key={k} d={`M${x1},${100} Q${(x1 + x2) / 2},${40} ${x2},${92}`} fill="none" stroke={rgba(C.slate, 0.8)} strokeWidth={3} />;
              })}
              {reach.slice(0, -1).map((w, k) => {
                const p = ramp(S, copyAt(k + 1) + 6, 12);
                if (p <= 0) return null;
                const x1 = (8 + k) * SLOTW + 10 + 60, x2 = (9 + k) * SLOTW + 10;
                return <path key={'c' + k} d={`M${x1},${110} L${x2},${110}`} fill="none" stroke={C.teal} strokeWidth={4} opacity={p} />;
              })}
            </svg>
            {WORK.map(w => <div key={w.s} style={{position: 'absolute', left: w.s * SLOTW + 10, top: 92}}><ConsBox x={0} y={0} s={0.66} grey={!w.r} c={C.blue} /></div>)}
            {Array.from({length: 16}, (_, i) => <div key={'sl' + i} style={{position: 'absolute', left: i * SLOTW + 4, top: 84, width: SLOTW - 8, height: 54, border: `1px dashed ${rgba(C.slate, 0.25)}`, borderRadius: 8}} />)}
            {reach.map((w, k) => {
              const t = copyAt(k); if (S.f < t) return null;
              const pr = ez((S.f - t) / 16);
              const x = lerp(w.s * SLOTW + 10, (8 + k) * SLOTW + 10, pr), y = lerp(92, 92, pr) - Math.sin(pr * Math.PI) * 70;
              return <div key={'cp' + k} style={{position: 'absolute', left: x, top: y}}><ConsBox x={0} y={0} s={0.66} c={C.teal} /></div>;
            })}
          </Fx>
          <Full>
            <Ptr x1={110} y1={500} x2={168} y2={510} c={C.blue} w={5} p={ramp(S, copy + 6, 10)} />
          </Full>
          <Label x={30} y={460} t="root" c={C.blue} s={22} o={ramp(S, copy + 6, 10)} />
          <Show S={S} at={copyAt(0) - 6} x={960} y={680} w={800} out={swap}><Cap c={C.teal}>reachable cells copied, packed side by side</Cap></Show>
          <Show S={S} at={swap + 20} x={160} y={680} w={1600}><Cap c={C.text}>The halves swap roles: the packed half is now the working half.</Cap></Show>
          <Show S={S} at={virt} x={160} y={760} w={1600}><Cap c={C.dim} s={26}>It touches only the reachable cells, and suits virtual memory.</Cap></Show>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0701 Where Scheme came from
const SUP = ['', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷'];
export const S0701: React.FC = () => {
  const S = useS(); const W = useW();
  const booklet = S.at('booklet'), books = S.at('books');
  const spread = W.after('dialects', booklet), std = W.after('standard', spread), fourth = W.after('fourth', std), since = W.after('since', fourth);
  const N = 6, CX = 960, CY = 600;
  const conv = ez((S.f - std) / 24);
  const out = ez((S.f - spread) / 30);
  const bookO = ramp(S, std + 14, 14);
  const exp = S.f >= fourth ? 4 : 3;
  const year = S.f >= fourth ? '1991' : '1986';
  const tick = ramp(S, fourth, 10);
  return (
    <>
      <H color={C.blue}>Where Scheme came from</H>
      <Show S={S} at={booklet + 6} x={560} y={300} w={800} out={spread + 10}>
        <div style={{textAlign: 'center'}}><Cap s={40} c={C.text}>Scheme</Cap><Cap s={28} c={C.dim}>Steele and Sussman · 1975</Cap></div>
      </Show>
      {S.f >= spread && conv < 1 ? Array.from({length: N}, (_, i) => {
        const a = (i / N) * Math.PI * 2 + 0.4;
        const r = 330 * out * (1 - conv);
        const x = CX + Math.cos(a) * r * 1.4, y = CY + Math.sin(a) * r * 0.75;
        return <div key={i} style={{position: 'absolute', left: x - 70, top: y - 22, width: 140, textAlign: 'center', padding: '6px 0', borderRadius: 22, border: `2px solid ${rgba(C.teal, 0.7)}`, background: rgba(C.teal, 0.12), fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.teal, opacity: (1 - conv) * ramp(S, spread, 10)}}>dialect</div>;
      }) : null}
      {bookO > 0 ? (
        <div style={{position: 'absolute', left: CX - 230, top: CY - 290, width: 460, height: 580, opacity: bookO, transform: `scale(${0.9 + 0.1 * bookO})`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: '6px 14px 14px 6px', background: 'linear-gradient(135deg,#f1ead6,#d9ceb0)', boxShadow: '0 24px 60px rgba(0,0,0,0.55)'}} />
          <div style={{position: 'absolute', left: 0, top: 0, width: 54, height: 580, background: '#5a3f2a', borderRadius: '6px 0 0 6px'}}>
            <div style={{position: 'absolute', left: 27, top: 290, transform: 'translate(-50%,-50%) rotate(-90deg)', whiteSpace: 'nowrap', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#f1ead6', letterSpacing: 1}}>Steele and Sussman, 1975</div>
          </div>
          <div style={{position: 'absolute', left: 90, top: 90, width: 330, fontFamily: 'Georgia, serif', color: '#2a2318'}}>
            <div style={{fontSize: 46, fontWeight: 700, lineHeight: 1.1}}>Revised<span style={{display: 'inline-block', color: '#9b2a1a', transform: `scale(${1 + 0.4 * (1 - tick) * (S.f >= fourth ? 1 : 0)})`}}>{SUP[exp]}</span> Report</div>
            <div style={{fontSize: 28, marginTop: 14, lineHeight: 1.25}}>on the Algorithmic Language Scheme</div>
            <div style={{fontSize: 30, marginTop: 120, fontWeight: 700, color: '#6b5a3a'}}>{year}</div>
          </div>
          {S.f >= since ? (
            <div style={{position: 'absolute', left: 480, top: 70, opacity: ramp(S, since, 14)}}>
              <div style={{fontFamily: 'Georgia, serif', fontSize: 40, color: rgba('#f1ead6', 0.4), letterSpacing: 6}}>⁵ ⁶ ⁷</div>
              <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, marginTop: 4, whiteSpace: 'nowrap'}}>and revised since</div>
            </div>
          ) : null}
        </div>
      ) : null}
      {S.f >= books ? (
        <>
          {[{t: 'Abelson and Sussman', y: '1985', c: C.violet}, {t: 'Friedman, Wand and Haynes', y: '1992', c: C.amber}].map((b, i) => (
            <div key={i} style={{position: 'absolute', left: 1440, top: 380 + i * 200, width: 380, opacity: ramp(S, books + i * 10, 12), transform: `translateY(${(1 - ramp(S, books + i * 10, 12)) * 20}px)`}}>
              <div style={{padding: '18px 22px', borderRadius: 10, borderLeft: `10px solid ${b.c}`, background: rgba(b.c, 0.12)}}>
                <Cap s={28} c={C.text}>{b.t}</Cap>
                <Cap s={24} c={C.dim} w={600}>{b.y}</Cap>
              </div>
            </div>
          ))}
          <Show S={S} at={books + 24} x={1440} y={800} w={400}><Cap s={24} c={C.dim}>teaching programming concepts with Scheme</Cap></Show>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0702 Programs as data
const D_CODE = `(define (d x E)
  (cond ((constant? E) (diff-constant x E))
        ((variable? E) (diff-variable x E))
        ((sum? E) (diff-sum x E))
        ((product? E) (diff-product x E))
        (else (error "d: cannot parse" E))))`;
export const S0702: React.FC = () => {
  const S = useS(); const W = useW();
  const tree = S.at('tree'), cell = S.at('cell');
  const quoted = W.after('data', tree);
  const lift = ramp(S, quoted, 18);
  const treeIn = ramp(S, quoted + 12, 20);
  const v = read(PRELUDE.d);
  const DX = 18, DY = 36;
  const {nodes, w} = treeLayout(v, DX, DY);
  const by = Object.fromEntries(nodes.map(n => [n.id, n]));
  const OX = 960 - w / 2, OY = 290;
  // the ladybug walks down the spine of the cond list
  const walk = ['', 'd', 'dd', 'dda', 'ddad', 'ddadd', 'ddaddd', 'ddadddd', 'ddaddddd'].filter(p => by[p]);
  const wStart = quoted + 40, wEnd = cell - 10;
  const wp = clamp01((S.f - wStart) / Math.max(1, wEnd - wStart)) * (walk.length - 1);
  const wi = Math.floor(wp), wf = ez(wp - wi);
  const a = by[walk[wi]], b = by[walk[Math.min(walk.length - 1, wi + 1)]];
  const bug = {x: OX + lerp(a.x, b.x, wf), y: OY + lerp(a.y, b.y, wf)};
  const shrink = ez((S.f - cell) / 22);
  const cellIn = S.sp(cell, 16);
  const recap = [{w: 'list', t: 'everything is a list'}, {w: 'quoted', t: "quote it, and it's data"}, {w: 'builds', t: 'car and cdr take apart, cons builds'}, {w: 'too', t: 'the differentiator is a list, too'}];
  return (
    <>
      <H color={C.blue}>Programs as data</H>
      {/* the code panel, whose parentheses lift away */}
      {lift < 1 ? (
        <div style={{position: 'absolute', left: 260, top: 330, opacity: 1 - lift}}>
          <Listing x={0} y={0} w={1000} s={30} code={D_CODE} rainbow />
        </div>
      ) : null}
      {lift > 0 && lift < 1 ? Array.from({length: 18}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: 300 + (i * 53) % 900, top: 400 + (i * 37) % 220 - lift * 160, fontFamily: MONO, fontSize: 38, fontWeight: 800, color: [C.blue, C.gold, C.teal, C.violet][i % 4], opacity: 1 - lift}}>{i % 2 ? ')' : '('}</div>
      )) : null}
      {/* the computed tree of d's own code */}
      {treeIn > 0 && shrink < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: treeIn * (1 - shrink), transform: `scale(${1 - 0.92 * shrink})`, transformOrigin: '960px 620px'}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {nodes.filter(n => n.parent !== undefined).map(n => {
              const p = by[n.parent!];
              return <line key={'l' + n.id} x1={OX + p.x} y1={OY + p.y} x2={OX + n.x} y2={OY + n.y} stroke={n.side === 'a' ? rgba(C.gold, 0.75) : rgba(C.teal, 0.75)} strokeWidth={2.5} />;
            })}
            {nodes.filter(n => n.kind === 'pair').map(n => <circle key={'c' + n.id} cx={OX + n.x} cy={OY + n.y} r={4.5} fill={C.text} />)}
          </svg>
          {nodes.filter(n => n.kind !== 'pair').map(n => {
            const isDef = n.id === 'a';
            return (
              <div key={'t' + n.id} style={{position: 'absolute', left: OX + n.x, top: OY + n.y + 4, transform: `rotate(${isDef ? 0 : 62}deg)`, transformOrigin: '0 0', fontFamily: MONO, fontSize: isDef ? 30 : n.kind === 'nil' ? 12 : 16, fontWeight: 700, color: isDef ? C.gold : n.kind === 'nil' ? NILC : C.text, whiteSpace: 'nowrap', marginLeft: isDef ? -50 : 0}}>{n.label}</div>
            );
          })}
          {S.f >= wStart ? <Ladybug x={bug.x} y={bug.y - 2} rot={135} s={0.7} /> : null}
        </div>
      ) : null}
      <Show S={S} at={quoted + 24} x={1300} y={230} w={560} out={cell}><Cap c={C.gold} s={28}>the code of d, as a list</Cap></Show>
      {/* recap captions */}
      <div style={{position: 'absolute', left: 0, top: 1000, width: 1920, height: 50, opacity: 1 - ramp(S, cell, 10)}}>
        {recap.map((r, i) => {
          const t = W.after(r.w, tree), t2 = i + 1 < recap.length ? W.after(recap[i + 1].w, tree) : 99999;
          const o = ramp(S, t, 10) * (1 - ramp(S, t2 - 6, 8));
          return o > 0 ? <div key={i} style={{position: 'absolute', left: 0, top: 0, width: 1920, textAlign: 'center', opacity: o}}><Cap s={30} c={C.text}>{r.t}</Cap></div> : null;
        })}
      </div>
      {/* one cons cell */}
      {S.f >= cell ? (
        <>
          <Full>
            <Ptr x1={960 - CW * 1.6 / 2 + CW * 1.6 * 0.25} y1={560 + CH * 1.6 / 2} x2={700} y2={1120} c={C.gold} w={6} p={ramp(S, cell + 16, 18)} />
            <Ptr x1={960 - CW * 1.6 / 2 + CW * 1.6 * 0.75} y1={560 + CH * 1.6 / 2} x2={1990} y2={560 + CH * 1.6 / 2} c={C.teal} w={6} p={ramp(S, cell + 20, 18)} />
          </Full>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: Math.min(1, cellIn * 1.3), transform: `scale(${0.6 + 0.4 * cellIn})`, transformOrigin: '960px 605px'}}>
            <ConsBox x={960 - CW * 1.6 / 2} y={560} s={1.6} />
          </div>
          <Show S={S} at={W.after('collector', cell)} x={560} y={330} w={800}><div style={{textAlign: 'center'}}><Cap c={C.dim} s={28}>each cons is a cell</Cap></div></Show>
        </>
      ) : null}
    </>
  );
};
