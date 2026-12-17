// Chapter 5: Control in Prolog (S0501–S0506).
// Every goal, unifier, answer and tree here is computed by the engine in ../prolog.ts.
import React from 'react';
import {xyTranslate} from '@remotion/effects/translate';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL} from '../kit';
import {SearchTree, PlListing, Pl1, paintPl, Fx, Illus, trace, ask, session, solText, PROGS, Var, mklist, showT, Str} from '../motifs';
import type {Term, TNode, TPos, Sol} from '../motifs';
import timingJson from '../timing.json';
import {LEAD} from '../timeline.mjs';

// ================================================================ helpers
const TIMING = timingJson as Record<string, {words: {w: string; s: number}[]}>;
/** The frame (scene-local) of the nth word matching re in a scene's narration: follows the real audio once it exists. */
const wordF = (id: string, re: RegExp, nth = 0) => {
  let k = 0;
  for (const w of TIMING[id].words) if (re.test(w.w) && k++ === nth) return Math.round((w.s + LEAD) * 30) - 2;
  throw new Error(`${id}: no word ${re}`);
};
type SS = ReturnType<typeof useS>;
const ez = (S: SS, f0: number, dur = 18) => interpolate(S.f, [f0, f0 + dur], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
const lin = (S: SS, f0: number, dur = 18) => interpolate(S.f, [f0, f0 + dur], [0, 1], CL);
const val = (s: Sol, n: string) => { const p = s.find(([k]) => k === n); if (!p) throw new Error('no binding ' + n); return p[1]; };
const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, o = 1, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);
/** Splits a goal string at its top-level ', ' (between subgoals; terms print their own commas without spaces). */
const splitGoals = (g: string) => {
  const out: string[] = []; let d = 0, cur = '';
  for (let i = 0; i < g.length; i++) {
    const ch = g[i];
    if (ch === '(' || ch === '[') d++;
    if (ch === ')' || ch === ']') d--;
    if (d === 0 && ch === ',' && g[i + 1] === ' ') { out.push(cur); cur = ''; i++; continue; }
    cur += ch;
  }
  if (cur) out.push(cur);
  return out;
};
const pathTo = (nodes: TNode[], id: number) => { const p: number[] = []; let n: TNode | undefined = nodes[id]; while (n) { p.unshift(n.id); n = n.parent === null ? undefined : nodes[n.parent]; } return p; };
/** Shortens a long printed list (e.g. a cyclic one) to its first n elements. */
const trunc = (v: string, n = 6) => {
  if (!v.startsWith('[')) return v;
  const items = v.slice(1, -1).split(',');
  return items.length <= n ? v : '[' + items.slice(0, n).join(',') + ',…]';
};
const FIG = PROGS.fig1113;

// ================================================================ S0501 Unification, precisely
const SIG = ask('', 'append([],Y,Y) = append([],[a|V],[a,b,c])', 1).sols[0];
const SV = val(SIG, 'V'), SY = val(SIG, 'Y');
const SAME = ask('', 'T1 = append([],Y,Y), T2 = append([],[a|V],[a,b,c]), T1 = T2', 1).sols[0];
const T1F = val(SAME, 'T1'), T2F = val(SAME, 'T2');
const MG = ask('', 'f(X) = f(Y)', 1).sols[0];
const MG_SHARED = val(MG, 'X') === val(MG, 'Y'); // the most general unifier just ties X to Y
const OTH = ask('', 'F = f(X), f(X) = f(Y), X = a', 1).sols[0];
const OTH_F = val(OTH, 'F'), OTH_X = val(OTH, 'X'), OTH_Y = val(OTH, 'Y');
const INST = ask('', 'f(Y) = f(a)', 1).sols.length > 0;
const SUBST: Record<string, string> = {V: SV, Y: SY};

type Seg = string | {v: string; below?: boolean};
const PAPER = '#efe6cf', INK = '#2b2418', RED = '#b23a2a', PENCIL = '#55606e';
const ProofLine: React.FC<{x: number; y: number; segs: Seg[]; s?: number; mark: number; strike: number; rep: number; o?: number}> = ({x, y, segs, s = 46, mark, strike, rep, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 600, color: INK, whiteSpace: 'pre', opacity: o}}>
    {segs.map((g, i) => typeof g === 'string' ? <span key={i}>{g}</span> : (
      <span key={i} style={{position: 'relative', display: 'inline-block'}}>
        <span style={{color: rep > 0.5 ? rgba(INK, 0.55) : INK}}>{g.v}</span>
        <span style={{position: 'absolute', left: -8, top: -4, right: -8, bottom: -4, border: `3px solid ${RED}`, borderRadius: 999, opacity: mark * (1 - strike)}} />
        <span style={{position: 'absolute', left: -4, right: -4, top: '52%', height: 4, background: RED, transformOrigin: 'left', transform: `scaleX(${strike})`}} />
        <span style={{position: 'absolute', left: '50%', ...(g.below ? {top: '90%'} : {bottom: '88%'}), transform: 'translateX(-50%)', fontSize: s * 0.62, color: RED, opacity: rep, whiteSpace: 'nowrap'}}>{SUBST[g.v]}</span>
      </span>
    ))}
  </div>
);
export const S0501: React.FC = () => {
  const S = useS();
  const card = {x: 100, y: 270, w: 1200, h: 600};
  const mark = ez(S, S.at('proof', 20), 16);
  const marg = (i: number) => ez(S, S.at('proof', 40 + i * 14), 16);
  const strike = ez(S, S.at('apply', 8), 14);
  const rep = ez(S, S.at('apply', 22), 14);
  const zNote = ez(S, S.at('apply', 40), 14);
  const same = ez(S, S.at('same', 6), 20);
  const mgu = S.at('mgu');
  const m1 = ez(S, wordF('S0501', /^mapping$/, 0), 16);
  const m2 = ez(S, wordF('S0501', /^mapping$/, 1), 16);
  const drop = ez(S, wordF('S0501', /^instance/, 1), 22);
  const L1: Seg[] = ['append([],', {v: 'Y'}, ',', {v: 'Y', below: true}, ')'];
  const L2: Seg[] = ['append([],[a|', {v: 'V'}, '],[a,b,c])'];
  const fin = (t: string, y: number, o: number) => <div style={{position: 'absolute', left: 60, top: y, fontFamily: MONO, fontSize: 46, fontWeight: 600, color: INK, whiteSpace: 'pre', opacity: o}}>{t}</div>;
  return (
    <>
      <H color={C.violet}>Unification, precisely</H>
      <In at="proof" x={card.x} y={card.y} from="fade">
        <div style={{position: 'relative', width: card.w, height: card.h, background: PAPER, borderRadius: 8, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
          <div style={{position: 'absolute', left: 60, top: 24, fontFamily: FONT, fontSize: 22, fontWeight: 700, letterSpacing: 2, color: rgba(INK, 0.6), textTransform: 'uppercase'}}>proof</div>
          {/* the two terms, proofed; after {same}, the corrected lines */}
          <ProofLine x={60} y={120} segs={L1} mark={mark} strike={strike} rep={rep} o={1 - same} />
          <ProofLine x={60} y={250} segs={L2} mark={mark} strike={strike} rep={rep} o={1 - same} />
          {fin(T1F, 120, same)}
          {fin(T2F, 250, same)}
          <div style={{position: 'absolute', left: 60, top: 190, fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.green, opacity: same, filter: 'brightness(0.7)'}}>≡</div>
          {/* an unmarked variable */}
          <div style={{position: 'absolute', left: 60, top: 400, fontFamily: MONO, fontSize: 46, fontWeight: 600, color: INK}}>Z</div>
          <div style={{position: 'absolute', left: 130, top: 410, fontFamily: '"Bradley Hand","Segoe Print","Comic Sans MS",cursive', fontSize: 32, color: PENCIL, opacity: zNote}}>Zσ = Z: not in σ, left alone</div>
          {/* margin */}
          <div style={{position: 'absolute', left: 820, top: 30, bottom: 30, width: 2, background: rgba(RED, 0.45)}} />
          <div style={{position: 'absolute', left: 850, top: 90, fontFamily: '"Bradley Hand","Segoe Print","Comic Sans MS",cursive', color: RED}}>
            <div style={{fontSize: 40, fontWeight: 700, opacity: marg(0)}}>σ =</div>
            <div style={{fontSize: 36, marginTop: 14, opacity: marg(1)}}>V → {SV}</div>
            <div style={{fontSize: 36, marginTop: 10, opacity: marg(2)}}>Y → {SY}</div>
          </div>
          <div style={{position: 'absolute', left: 850, top: 330, width: 320, fontFamily: '"Bradley Hand","Segoe Print","Comic Sans MS",cursive', fontSize: 28, color: RED, opacity: marg(3)}}>never X → a term that contains X</div>
          <div style={{position: 'absolute', left: 850, top: 470, width: 330, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.green, opacity: same, filter: 'brightness(0.75)'}}>σ makes them identical: a unifier</div>
        </div>
      </In>
      {/* the most general unifier, by example */}
      {S.on(mgu) ? (
        <div style={{position: 'absolute', left: 1350, top: 270, width: 480, height: 600, opacity: ez(S, mgu, 14), boxSizing: 'border-box', borderRadius: 20, background: C.panel, border: `2px solid ${C.line}`, padding: '24px 30px'}}>
          <Illus x={30} y={22} />
          <Pl1 x={30} y={78} t="f(X) = f(Y)" s={36} />
          <div style={{position: 'absolute', left: 30, top: 160, opacity: m1}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.teal}}>most general unifier</div>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color: C.violet, marginTop: 6}}>{MG_SHARED ? '{X → Y}' : '?'}</div>
          </div>
          <div style={{position: 'absolute', left: 300, top: 180, padding: '10px 22px', borderRadius: 12, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.15), fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text, opacity: m1 * (1 - 0.85 * drop)}}>{paintPl('f(Y)')}</div>
          <div style={{position: 'absolute', left: 30, top: 330, opacity: m2}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>another unifier</div>
            <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 600, color: C.violet, marginTop: 6}}>{`{X → ${OTH_X}, Y → ${OTH_Y}}`}</div>
          </div>
          <div style={{position: 'absolute', left: 300, top: lerpN(352, 180, drop), padding: '10px 22px', borderRadius: 12, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.18), fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text, opacity: m2 * (1 - 0.15 * drop), boxShadow: drop > 0.95 && INST ? `0 0 22px ${rgba(C.green, 0.8)}` : undefined}}>{paintPl(OTH_F)}</div>
          <div style={{position: 'absolute', left: 30, top: 470, width: 420, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.green, opacity: INST ? ez(S, wordF('S0501', /^instance/, 1) + 20, 12) : 0}}>{OTH_F} fits over f(Y): just an instance of it</div>
        </div>
      ) : null}
    </>
  );
};
const lerpN = (a: number, b: number, t: number) => a + (b - a) * t;

// ================================================================ S0502 One step of control
const TR2 = trace(FIG, 'suffix([a],L), prefix(L,[a,b,c])', 8, 10);
const YES2 = TR2.find(n => n.kind === 'yes')!;
const PATH2 = pathTo(TR2, YES2.id).map(i => TR2[i]);
const STATES2 = PATH2.map(n => n.kind === 'yes' ? [] : splitGoals(n.goal));
const RULES2 = FIG.split('\n').slice(0, 4).join('\n'); // append fact, append rule, prefix, suffix
/** Which listing line (1-based) took each step: prefix and suffix have one rule each; append's fact removes a goal, its rule doesn't. */
const RULE_LINE2 = STATES2.slice(0, -1).map((st, k) => {
  const fn = st[0].slice(0, st[0].indexOf('('));
  if (fn === 'prefix') return 3;
  if (fn === 'suffix') return 4;
  return STATES2[k + 1].length < st.length ? 1 : 2;
});
const SUFFIX_RULE = FIG.split('\n').find(l => l.startsWith('suffix'))!;
const PRIMED = SUFFIX_RULE.replace(/\b([A-Z])\b/g, '$1′');
const HU = ask('', 'suffix(Yp,Zp) = suffix([a],L)', 1).sols[0];
const HEAD_UNI = `{Y′ → ${val(HU, 'Yp')}, Z′ → ${val(HU, 'Zp') === val(HU, 'L') ? 'L' : val(HU, 'Zp')}}`;
const tileW = (t: string, s = 30) => t.length * s * 0.6 + 44;
const Rack: React.FC<{goals: string[]; x: number; y: number; o?: number; lift?: number; dy?: number; s?: number; glow?: number}> = ({goals, x, y, o = 1, lift = 0, dy = 0, s = 30, glow = 0}) => {
  let cx = x;
  return (
    <>
      {goals.map((g, i) => {
        const w = tileW(g, s); const left = cx; cx += w + 22;
        const up = i === 0 ? lift : 0;
        return (
          <div key={i} style={{position: 'absolute', left, top: y + dy - up, width: w, height: 84, boxSizing: 'border-box', borderRadius: 12, background: 'linear-gradient(180deg,#27315a,#1a2244)', border: `3px solid ${i === 0 && glow > 0 ? rgba(C.gold, 0.5 + 0.5 * glow) : rgba(C.slate, 0.7)}`, boxShadow: `0 10px 24px rgba(0,0,0,0.45)${i === 0 && glow > 0 ? `, 0 0 ${24 * glow}px ${rgba(C.gold, 0.6)}` : ''}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 600, whiteSpace: 'pre', opacity: o}}>{paintPl(g)}</div>
        );
      })}
    </>
  );
};
export const S0502: React.FC = () => {
  const S = useS();
  const rackY = 680, rackX = 120;
  const fStep = [
    wordF('S0502', /^Suffix$/, 1), wordF('S0502', /^fact$/, 0), wordF('S0502', /^prefix$/, 1),
    wordF('S0502', /^shorter/, 0), wordF('S0502', /^again/, 0),
  ];
  let k = 0; for (let i = 0; i < fStep.length; i++) if (S.f >= fStep[i]) k = i + 1;
  const p = k > 0 ? ez(S, fStep[k - 1], 16) : 1;
  const m = S.at('match');
  const lift = k === 0 ? 40 * ez(S, m, 14) : 0;
  const ruleIn = ez(S, m + 10, 18) * (1 - ez(S, fStep[0] + 10, 14));
  const uniIn = ez(S, m + 40, 14) * (1 - ez(S, fStep[0] + 10, 14));
  const hl = [{at: m, a: 4, b: 4}, ...fStep.map((f, i) => ({at: f, a: RULE_LINE2[i], b: RULE_LINE2[i]}))];
  const yesF = wordF('S0502', /^empty/, 0);
  const logs = PATH2.map((n, i) => ({e: n.edge, i})).filter(r => r.e);
  return (
    <>
      <H color={C.violet}>One step of control</H>
      <In at="rack" x={100} y={265} from="left">
        <PlListing x={0} y={0} w={760} s={25} title="rule book" code={RULES2} hl={hl.filter(h => S.f >= (h.at as number))} />
      </In>
      {/* the loop, in words */}
      <In at="rack" d={12} x={920} y={268} from="up">
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.text, lineHeight: 1.5}}>
          <div>1. take the <b style={{color: C.gold}}>leftmost subgoal</b></div>
          <div>2. a rule applies? use the <b style={{color: C.gold}}>first</b>: new goal</div>
          <div>3. none applies? <b style={{color: C.red}}>backtrack</b></div>
        </div>
      </In>
      {/* unifiers applied so far */}
      <In at="steps" x={920} y={430} from="fade">
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>unifiers applied</div>
      </In>
      {logs.map((r, j) => S.f >= fStep[r.i - 1] ? (
        <div key={j} style={{position: 'absolute', left: 920, top: 470 + j * 46, fontFamily: MONO, fontSize: 28, fontWeight: 600, color: C.violet, opacity: ez(S, fStep[r.i - 1] + 6, 12)}}>{r.e}</div>
      ) : null)}
      {/* the rack */}
      <div style={{position: 'absolute', left: rackX - 30, top: rackY + 84, width: 1720, height: 34, borderRadius: 8, background: 'linear-gradient(180deg,#9a6a3c,#5e3b1f)', boxShadow: '0 12px 26px rgba(0,0,0,0.5)', opacity: ez(S, S.at('rack'), 14)}} />
      {S.on('rack') ? (k === 0 ? <Rack goals={STATES2[0]} x={rackX} y={rackY} lift={lift} glow={ez(S, m, 14)} o={ez(S, S.at('rack'), 14)} /> : (
        <>
          {p < 1 ? <Rack goals={STATES2[k - 1]} x={rackX} y={rackY} o={1 - p} lift={110 * p} /> : null}
          <Rack goals={STATES2[k]} x={rackX} y={rackY} o={p} dy={-30 * (1 - p)} />
        </>
      )) : null}
      {k === STATES2.length - 1 ? (
        <div style={{position: 'absolute', left: rackX, top: rackY + 10, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.green, opacity: ez(S, yesF, 14)}}>empty goal: <span style={{fontFamily: MONO}}>yes, {YES2.ans}</span></div>
      ) : null}
      {/* labels under the rack */}
      <Lab x={rackX} y={rackY + 136} c={C.gold} o={ez(S, S.at('rack', 30), 14)}>▲ leftmost tile</Lab>
      <Lab x={rackX + 300} y={rackY + 136} c={C.dim} o={ez(S, S.at('rack', 30), 14)}>· the first applicable rule comes from the book, top down</Lab>
      {/* the renamed rule, matched against the leftmost tile */}
      {ruleIn > 0 ? (
        <>
          <div style={{position: 'absolute', left: rackX, top: 514, padding: '12px 22px', borderRadius: 14, border: `3px solid ${C.gold}`, background: '#0d1328', fontFamily: MONO, fontSize: 30, fontWeight: 600, whiteSpace: 'pre', opacity: ruleIn, transform: `translateY(${(1 - ruleIn) * -60}px)`}}>{paintPl(PRIMED)}</div>
          <Lab x={rackX + tileW(PRIMED) + 40} y={522} c={C.dim} s={24} o={ruleIn}>renamed: X′ Y′ Z′</Lab>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
            <line x1={rackX + 120} y1={586} x2={rackX + 120} y2={rackY - 42} stroke={C.gold} strokeWidth={4} strokeDasharray="8 8" opacity={uniIn} />
          </svg>
          <Lab x={rackX + 150} y={596} c={C.violet} s={26} o={uniIn} style={{fontFamily: MONO}}>head unifies: {HEAD_UNI}</Lab>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0503 Search trees and backtracking
const TR3 = trace(FIG, 'suffix([b],L), prefix(L,[a,b,c])', 11, 8);
const FAIL3 = TR3.find(n => n.kind === 'fail')!;
const YES3 = TR3.find(n => n.kind === 'yes')!;
const ROUTE_A = pathTo(TR3, FAIL3.id);   // root … dead end
const ROUTE_B = pathTo(TR3, YES3.id);    // root … yes
const FORK3 = ROUTE_A.filter(i => ROUTE_B.includes(i)).pop()!; // the goal with an untried rule
const MORE3 = TR3.some(n => n.parent === ROUTE_B[ROUTE_B.indexOf(FORK3) + 1] && !ROUTE_B.includes(n.id)); // a third branch exists
const POS3: Record<number, TPos> = {};
for (const n of TR3) {
  const y = 300 + n.depth * 88;
  if (ROUTE_A.indexOf(n.id) >= 0 && ROUTE_B.indexOf(n.id) >= 0) POS3[n.id] = {x: 960, y};
  else if (ROUTE_A.includes(n.id)) POS3[n.id] = {x: 520, y};
  else if (ROUTE_B.includes(n.id)) POS3[n.id] = {x: 1290, y};
}
const halfW3 = (id: number) => (TR3[id].kind === 'yes' ? 3 : TR3[id].goal.length) * 23 * 0.6 / 2 + 14;
const pt3 = (id: number) => ({x: POS3[id].x - halfW3(id) - 30, y: POS3[id].y});
const polyLen = (ps: {x: number; y: number}[]) => ps.slice(1).reduce((s, p, i) => s + Math.hypot(p.x - ps[i].x, p.y - ps[i].y), 0);
/** The first len px of a polyline. */
const cut = (ps: {x: number; y: number}[], len: number) => {
  const out = [ps[0]]; let left = len;
  for (let i = 1; i < ps.length && left > 0; i++) {
    const d = Math.hypot(ps[i].x - ps[i - 1].x, ps[i].y - ps[i - 1].y);
    if (d <= left) { out.push(ps[i]); left -= d; } else { const t = left / d; out.push({x: ps[i - 1].x + (ps[i].x - ps[i - 1].x) * t, y: ps[i - 1].y + (ps[i].y - ps[i - 1].y) * t}); left = 0; }
  }
  return out;
};
/** How far along a route (in nodes reached) a thread of length len gets. */
const reached = (ps: {x: number; y: number}[], len: number) => { let n = 1, s = 0; for (let i = 1; i < ps.length; i++) { s += Math.hypot(ps[i].x - ps[i - 1].x, ps[i].y - ps[i - 1].y); if (s <= len + 0.5) n = i + 1; } return n; };
const wobble = (ps: {x: number; y: number}[], seed = 0) => ps.map((p, i) => `${p.x + Math.sin(i * 1.7 + seed) * 3},${p.y}`).join(' ');
export const S0503: React.FC = () => {
  const S = useS();
  const A = ROUTE_A.map(pt3), B = ROUTE_B.slice(ROUTE_B.indexOf(FORK3)).map(pt3);
  const preB = ROUTE_B.slice(0, ROUTE_B.indexOf(FORK3) + 1).map(pt3);
  const LA = polyLen(A), LpB = polyLen(preB), LB = polyLen(B);
  const fT = S.at('thread'), fD = S.at('dead'), fBack = wordF('S0503', /^Backtrack/), fS = S.at('second');
  // the thread: down route A, rewound to the fork, then down route B
  let pts: {x: number; y: number}[]; let lenA = 0, lenB = 0;
  if (S.f < fD) lenA = LpB * ez(S, fT + 6, 30);
  else lenA = LpB + (LA - LpB) * lin(S, fD + 10, 70);
  const rew = ez(S, fBack, 26);
  if (S.f >= fBack) lenA = LA - (LA - LpB) * rew;
  if (S.f >= fS) lenB = LB * lin(S, fS + 8, 80);
  pts = cut(A, lenA);
  if (lenB > 0) pts = [...preB, ...cut(B, lenB).slice(1)];
  const nA = reached(A, Math.max(lenA, S.f >= fBack ? LA : 0)), nB = lenB > 0 ? reached(B, lenB) : 0;
  const shownSet = new Set<number>([...ROUTE_A.slice(0, S.f >= fBack ? ROUTE_A.length : nA), ...ROUTE_B.slice(ROUTE_B.indexOf(FORK3), ROUTE_B.indexOf(FORK3) + nB)]);
  const reachF = (id: number) => shownSet.has(id) ? 1 : 0;
  const endId = lenB > 0 ? ROUTE_B[ROUTE_B.indexOf(FORK3) + nB - 1] : ROUTE_A[nA - 1];
  // replay for visit(G): a marker goes down route A and returns
  const fV = S.at('visit'), fOw = wordF('S0503', /^otherwise/), fRet = wordF('S0503', /^return\.?$/), fBk = wordF('S0503', /^Backtracking/);
  const down = lin(S, fOw, 45), back = ez(S, fRet, 22);
  const repLen = LA * down - (LA - LpB) * back;
  const repOn = S.f >= fOw;
  const repPt = repOn ? cut(A, Math.max(0, repLen)).slice(-1)[0] : null;
  const depth = repOn ? reached(A, Math.max(0, repLen)) : 0;
  return (
    <>
      <H color={C.violet}>Search trees and backtracking</H>
      <In at="thread" x={100} y={350} from="fade"><Pl1 x={0} y={0} t="?- suffix([b],L), prefix(L,[a,b,c])." s={22} /></In>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        {pts.length > 1 ? <polyline points={wobble(pts)} fill="none" stroke={C.gold} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} /> : null}
      </svg>
      <SearchTree nodes={TR3} x={0} y={0} pos={POS3} s={23} edges={false} include={n => POS3[n.id] !== undefined} shown={id => reachF(id)} hot={id => (id === endId ? 1 : 0)} />
      {TR3.filter(n => POS3[n.id] && n.parent !== null && n.edge && reachF(n.id) > 0).map(n => {
        const a = POS3[n.parent!], b = POS3[n.id];
        const side = b.x < a.x ? -1 : b.x > a.x ? 1 : 0;
        return <div key={n.id} style={{position: 'absolute', left: side < 0 ? (a.x + b.x) / 2 - 16 : (a.x + b.x) / 2 + 16, top: (a.y + b.y) / 2 - 13, transform: side < 0 ? 'translateX(-100%)' : undefined, fontFamily: MONO, fontSize: 20, fontWeight: 600, color: C.violet, whiteSpace: 'nowrap', background: rgba(C.bg, 0.75), padding: '0 6px', borderRadius: 6}}>{n.edge}</div>;
      })}
      {MORE3 && S.f >= fS + 20 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1} opacity={ez(S, fS + 20, 14)}>
          <line x1={POS3[ROUTE_B[ROUTE_B.indexOf(FORK3) + 1]].x + halfW3(ROUTE_B[ROUTE_B.indexOf(FORK3) + 1]) + 6} y1={POS3[ROUTE_B[ROUTE_B.indexOf(FORK3) + 1]].y} x2={1790} y2={POS3[ROUTE_B[ROUTE_B.indexOf(FORK3) + 1]].y + 60} stroke={C.line} strokeWidth={3} strokeDasharray="6 8" />
          <text x={1800} y={POS3[ROUTE_B[ROUTE_B.indexOf(FORK3) + 1]].y + 78} fill={C.dim} fontFamily={MONO} fontSize={30}>⋯</text>
        </svg>
      ) : null}
      {/* Ariadne's thread */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        {pts.length ? <circle cx={pts[pts.length - 1].x} cy={pts[pts.length - 1].y} r={11} fill={C.gold} stroke="#fff3c4" strokeWidth={3} /> : null}
      </svg>
      <In at="thread" d={8} x={100} y={290} from="left"><Lab x={0} y={0} c={C.gold} s={26}>— the thread: every step down unwinds it</Lab></In>
      {S.f >= fBack ? <Lab x={POS3[FAIL3.id].x - 300} y={POS3[FAIL3.id].y + 44} c={C.red} s={24} o={ez(S, fBack, 12) * (1 - ez(S, fV, 14))}>rewind to the nearest goal with an untried rule</Lab> : null}
      {/* visit(G) as a procedure, with its stack of activations */}
      {S.on(fV) ? (
        <>
          <div style={{position: 'absolute', left: 80, top: 660, width: 640, opacity: ez(S, fV, 16), boxSizing: 'border-box', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.45)}`, padding: '18px 26px', fontFamily: MONO, fontSize: 23, lineHeight: 1.5, color: C.text, whiteSpace: 'pre'}}>
            <div><span style={{color: C.violet}}>procedure</span> visit(G)</div>
            <div>  <span style={{color: C.violet}}>if</span> G is empty: <span style={{color: C.green}}>succeed</span></div>
            <div>  <span style={{color: C.violet}}>else for each</span> rule that applies</div>
            <div>      to G's leftmost subgoal, in order:</div>
            <div>    visit(the new goal)</div>
            <div>  <span style={{color: C.violet}}>return</span>   <span style={{color: C.red}}>{'{ = backtrack }'}</span></div>
          </div>
          <Lab x={760} y={668} c={C.dim} s={22} o={ez(S, fV, 16)}>stack</Lab>
          {Array.from({length: depth}).map((_, i) => (
            <div key={i} style={{position: 'absolute', left: 760, top: 950 - i * 44, width: 120, height: 38, boxSizing: 'border-box', borderRadius: 8, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.14), fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>visit</div>
          ))}
          {repPt ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}><circle cx={repPt.x - 22} cy={repPt.y} r={10} fill={C.teal} /></svg> : null}
          <Lab x={80} y={980} c={C.teal} s={28} o={ez(S, fBk, 14)}>Backtracking is returning.</Lab>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0504 Goal order changes the tree
type Lvl = {cand: string; ok: boolean};
const levels = (gen: string, v: string, test: (c: string) => string, n: number): Lvl[] =>
  ask(FIG, gen, n).sols.map(s => { const cand = val(s, v); return {cand, ok: ask(FIG, test(cand), 1).sols.length > 0}; });
const LEFT_A = levels('suffix([a],L)', 'L', c => `L = ${c}, prefix(L,[a,b,c])`, 24);
const LEFT_E = levels('suffix([e],X)', 'X', c => `X = ${c}, prefix(X,[a,b,c])`, 24);
const RIGHT_A = levels('prefix(L,[a,b,c])', 'L', c => `suffix([a],${c})`, 10);
const RIGHT_E = levels('prefix(X,[a,b,c])', 'X', c => `suffix([e],${c})`, 10);
const Q4 = {
  la: 'suffix([a],L), prefix(L,[a,b,c])', ra: 'prefix(L,[a,b,c]), suffix([a],L)',
  le: 'suffix([e],X), prefix(X,[a,b,c])', re: 'prefix(X,[a,b,c]), suffix([e],X)',
};
const replies = (q: string, n: number) => session(FIG, q, n).split('\n').slice(1).map(l => l.replace(/^>\s*/, ''));
const R4 = {la: replies(Q4.la, 3), ra: replies(Q4.ra, 3), le: replies(Q4.le, 3), re: replies(Q4.re, 3)};
const STATUS4 = {la: ask(FIG, Q4.la, 3).status, ra: ask(FIG, Q4.ra, 3).status, le: ask(FIG, Q4.le, 3).status, re: ask(FIG, Q4.re, 3).status};
const Chip4: React.FC<{ok: boolean; x: number; y: number; o: number; v: string; s?: number}> = ({ok, x, y, o, v, s = 22}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: s, fontWeight: 800, color: ok ? C.green : C.red, whiteSpace: 'nowrap'}}>{ok ? `yes  ${v}` : 'backtrack'}</div>
);
/** Left panel: suffix generates candidates one level deeper each time; prefix checks each. A gauge counts the depth. */
const LeftColumn: React.FC<{lv: Lvl[]; v: string; f0: number; f1?: number; gap: number; stop: number; o: number}> = ({lv, v, f0, f1: f1in, gap, stop, o}) => {
  const S = useS();
  const t = Math.min(S.f, stop);
  const f1 = f1in ?? f0 + gap;
  const n = t < f0 ? 0 : t < f1 ? 1 : Math.min(lv.length, 2 + Math.floor((t - f1) / gap));
  const prog = t < f0 ? 0 : t < f1 ? Math.min(1, (t - f0) / 10) : Math.min(1, ((t - f1) % gap) / 10);
  const dy = 92, top = 445, vis = 6;
  const sc = n >= vis ? (n - vis + prog) * dy : 0;
  return (
    <div style={{position: 'absolute', left: 60, top: 0, width: 900, height: 1080, opacity: o}}>
      <div style={{position: 'absolute', left: 0, top: 420, width: 900, height: 590, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(180deg, #000 82%, transparent)'}}>
        <div style={{position: 'absolute', left: 0, top: top - 420 - sc}}>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
            {n > 1 ? <line x1={8} y1={20} x2={8} y2={(n - 1) * dy + 20} stroke={C.line} strokeWidth={4} /> : null}
          </svg>
          {lv.slice(0, n).map((l, i) => {
            const a = i === n - 1 ? Math.min(1, prog * 1.2 + (t >= stop ? 1 : 0)) : 1;
            const txt = `${v} = ${l.cand}`;
            return (
              <React.Fragment key={i}>
                <div style={{position: 'absolute', left: 20, top: i * dy, minWidth: 300, boxSizing: 'border-box', padding: '6px 14px', borderRadius: 10, border: `2px solid ${rgba(C.blue, 0.85)}`, background: '#16224a', fontFamily: MONO, fontSize: 22, fontWeight: 600, color: C.text, whiteSpace: 'nowrap', opacity: a}}>{paintPl(txt)}</div>
                <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}><line x1={20 + Math.max(300, txt.length * 13.2 + 28)} y1={i * dy + 22} x2={20 + Math.max(300, txt.length * 13.2 + 28) + 40} y2={i * dy + 22} stroke={C.line} strokeWidth={3} opacity={a} /></svg>
                <Chip4 ok={l.ok} x={20 + Math.max(300, txt.length * 13.2 + 28) + 52} y={i * dy + 6} o={a} v="" />
              </React.Fragment>
            );
          })}
        </div>
      </div>
      {/* depth gauge */}
      <div style={{position: 'absolute', left: 840, top: 430, width: 26, height: 560, borderRadius: 13, border: `2px solid ${C.line}`, background: rgba('#000', 0.3), overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: `${Math.min(100, (n + prog) * 6)}%`, background: `linear-gradient(180deg, ${rgba(C.amber, 0.3)}, ${C.amber})`}} />
      </div>
      <div style={{position: 'absolute', left: 640, top: 380, width: 240, textAlign: 'right', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.amber}}>depth {n}</div>
    </div>
  );
};
/** Right panel: prefix offers its four lists; suffix checks each; then the tree is closed. */
const RightFan: React.FC<{lv: Lvl[]; v: string; root: string; at: number[]; close: number; o: number}> = ({lv, v, root, at, close, o}) => {
  const S = useS();
  const rx = 1410, ry = 470, cy = 610, xs = lv.map((_, i) => 1090 + i * 225);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        {lv.map((_, i) => <line key={i} x1={rx} y1={ry + 22} x2={xs[i]} y2={cy - 22} stroke={C.line} strokeWidth={3} opacity={ez(S, at[i], 12)} />)}
        <line x1={1010} y1={760} x2={1820} y2={760} stroke={C.slate} strokeWidth={4} opacity={ez(S, close, 14)} />
      </svg>
      <div style={{position: 'absolute', left: rx, top: ry, transform: 'translate(-50%,-50%)', padding: '6px 16px', borderRadius: 10, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.14), fontFamily: MONO, fontSize: 24, fontWeight: 600, whiteSpace: 'nowrap'}}>{paintPl(root)}</div>
      {lv.map((l, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: xs[i], top: cy, transform: 'translate(-50%,-50%)', padding: '6px 12px', borderRadius: 10, border: `2px solid ${rgba(C.blue, 0.85)}`, background: rgba(C.blue, 0.12), fontFamily: MONO, fontSize: 22, fontWeight: 600, whiteSpace: 'nowrap', opacity: ez(S, at[i], 12)}}>{paintPl(`${v} = ${l.cand}`)}</div>
          <div style={{position: 'absolute', left: xs[i], top: cy + 44, transform: 'translateX(-50%)'}}><Chip4 ok={l.ok} x={0} y={0} o={ez(S, at[i] + 10, 12)} v="" s={22} /></div>
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: 1010, top: 772, width: 810, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.slate, opacity: ez(S, close, 14)}}>no more children: the tree is finished</div>
    </div>
  );
};
const Head4: React.FC<{x: number; q: string; rep: string[]; showRep: number[]; o: number; title: string; tc: string}> = ({x, q, rep, showRep, o, title, tc}) => (
  <div style={{position: 'absolute', left: x, top: 255, width: 860, opacity: o}}>
    <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: tc, letterSpacing: 1.5, textTransform: 'uppercase'}}>{title}</div>
    <div style={{fontFamily: MONO, fontSize: 25, fontWeight: 600, marginTop: 6, whiteSpace: 'nowrap'}}>{paintPl(`?- ${q}.`)}</div>
    {rep.map((r, i) => <div key={i} style={{fontFamily: MONO, fontSize: 23, fontStyle: 'italic', fontWeight: 600, color: C.teal, marginLeft: 50, opacity: showRep[i] ?? 0}}>{r}</div>)}
  </div>
);
export const S0504: React.FC = () => {
  const S = useS();
  const fL = S.at('left'), fR = S.at('right'), fE = S.at('e');
  const fFinds = wordF('S0504', /^finds$/), fAnother = wordF('S0504', /^another,?$/);
  const eMode = ez(S, fE, 16);
  // left (suffix first): level 0 on "finds", then a level every 18 frames from "another", frozen at {right}
  const leftF0 = fFinds;
  const fRp = [wordF('S0504', /^four$/), wordF('S0504', /^backtrack,?$/), wordF('S0504', /^yes,?$/), wordF('S0504', /^no\.$/)];
  const rAt = [fRp[0], fRp[2], fRp[3] - 14, fRp[3]];
  const fEr = wordF('S0504', /^prefix$/, 2), fEs = wordF('S0504', /^suffix$/, 0), fEno = wordF('S0504', /^no;?$/, 0);
  return (
    <>
      <H color={C.violet}>Goal order changes the tree</H>
      {/* left: suffix first */}
      <Head4 x={60} q={Q4.la} rep={R4.la} showRep={[ez(S, wordF('S0504', /^once;?$/), 12), ez(S, fAnother + 40, 12)]} o={ez(S, fL, 14) * (1 - eMode)} title="suffix first" tc={C.amber} />
      {S.f < fE + 16 ? <LeftColumn lv={LEFT_A} v="L" f0={leftF0} f1={fAnother} gap={30} stop={Math.max(fR, fAnother + 1)} o={ez(S, fL, 14) * (1 - 0.45 * ez(S, fR, 14)) * (1 - eMode)} /> : null}
      {S.f >= fE ? (
        <>
          <Head4 x={60} q={Q4.le} rep={R4.le} showRep={[ez(S, fEs + 30, 12)]} o={eMode} title="suffix first" tc={C.amber} />
          <LeftColumn lv={LEFT_E} v="X" f0={fEs} gap={20} stop={S.dur} o={eMode} />
        </>
      ) : null}
      {/* the leftmost-subgoal reminder sits between the panels */}
      <div style={{position: 'absolute', left: 958, top: 260, width: 3, height: 740, background: rgba(C.line, 0.8)}} />
      {/* right: prefix first */}
      <Head4 x={1010} q={Q4.ra} rep={R4.ra} showRep={[ez(S, fRp[2], 12), ez(S, fRp[3], 12)]} o={ez(S, fR, 14) * (1 - eMode)} title="prefix first" tc={C.teal} />
      {S.on(fR) && S.f < fE + 16 ? <RightFan lv={RIGHT_A} v="L" root="prefix(L,[a,b,c])" at={rAt} close={fRp[3] + 8} o={(1 - eMode)} /> : null}
      {S.f >= fE ? (
        <>
          <Head4 x={1010} q={Q4.re} rep={R4.re} showRep={[ez(S, fEno, 12)]} o={eMode} title="prefix first" tc={C.teal} />
          <RightFan lv={RIGHT_E} v="X" root="prefix(X,[a,b,c])" at={RIGHT_E.map((_, i) => fEr + 4 + i * 8)} close={fEno} o={eMode} />
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0505 Rule order changes the search
const TRA5 = trace(FIG, 'append(X,[c],Z)', 14, 6);
const SPINE_A = TRA5.filter(n => n.kind === 'goal').map(n => n.goal);
const ANS_A = ask(FIG, 'append(X,[c],Z)', 4).sols.map(solText);
const TRB5 = trace(FIG, 'appen2(X,[c],Z)', 60, 40);
const SPINE_B: string[] = []; { let n: TNode | undefined = TRB5[0]; while (n && n.kind === 'goal') { SPINE_B.push(n.goal); n = TRB5.find(m => m.parent === n!.id); } }
const STATUS_B = ask(FIG, 'appen2(X,[c],Z)', 1).status; // 'infinite'
const Shaft: React.FC<{cx: number; side: 'l' | 'r'; goals: string[]; dy: number; top: number; scroll?: number; seam: (i: number) => number; labels?: string[]; lit?: (i: number) => number}> = ({cx, side, goals, dy, top, scroll = 0, seam, labels, lit = () => 0}) => {
  const n = goals.length;
  return (
    <div style={{position: 'absolute', left: 0, top: 330, width: 1920, height: 680, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: -scroll}}>
        <div style={{position: 'absolute', left: cx - 60, top: 0, width: 120, height: top + n * dy + 400, background: 'linear-gradient(90deg,#120c06,#24170c 50%,#120c06)', borderLeft: '4px solid #4a3220', borderRight: '4px solid #4a3220'}} />
        {goals.map((g, i) => {
          const y = top + i * dy;
          const sx = side === 'l' ? cx - 470 : cx + 80;
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: cx - 70, top: y - 8, width: 140, height: 14, background: '#7a5530', borderRadius: 3}} />
              <div style={{position: 'absolute', left: side === 'l' ? cx + 80 : cx - 80 - g.length * 12 - 24, top: y - 20, fontFamily: MONO, fontSize: 20, fontWeight: 600, whiteSpace: 'nowrap', padding: '2px 10px', borderRadius: 8, background: rgba(C.bg, 0.7)}}>{paintPl(g)}</div>
              {/* the answer seam beside this level */}
              <svg style={{position: 'absolute', left: sx, top: y + 26, overflow: 'visible'}} width={1} height={1} opacity={seam(i)}>
                <path d={side === 'l' ? 'M390,0 C300,-14 220,18 140,2 C80,-10 30,10 0,4 L0,30 C40,34 90,20 150,30 C230,42 300,16 390,26 Z' : 'M0,0 C90,-14 170,18 250,2 C310,-10 360,10 390,4 L390,30 C350,34 300,20 240,30 C160,42 90,16 0,26 Z'} fill={lit(i) > 0 ? rgba(C.gold, 0.35 + 0.55 * lit(i)) : rgba('#9a8a60', 0.35)} stroke={lit(i) > 0 ? C.gold : rgba('#9a8a60', 0.6)} strokeWidth={2} />
              </svg>
              {labels && labels[i] ? <div style={{position: 'absolute', left: sx, top: y + 62, width: 400, textAlign: side === 'l' ? 'right' : 'left', fontFamily: MONO, fontSize: 21, fontWeight: 700, color: C.gold, opacity: lit(i), whiteSpace: 'nowrap'}}>{labels[i]}</div> : null}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
const Lamp: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <svg style={{position: 'absolute', left: x - 60, top: y - 60, overflow: 'visible', opacity: o}} width={120} height={120}>
    <defs><radialGradient id="lamp5"><stop offset="0" stopColor="#fff2b0" stopOpacity="0.95" /><stop offset="0.35" stopColor="#ffcf5c" stopOpacity="0.5" /><stop offset="1" stopColor="#ffcf5c" stopOpacity="0" /></radialGradient></defs>
    <circle cx={60} cy={60} r={58} fill="url(#lamp5)" />
    <circle cx={60} cy={60} r={13} fill="#fff6cf" stroke="#7a5530" strokeWidth={3} />
  </svg>
);
export const S0505: React.FC = () => {
  const S = useS();
  const fA = S.at('append'), fB = S.at('appen2');
  const lv = [wordF('S0505', /^empty;?$/), wordF('S0505', /^one$/, 1), wordF('S0505', /^two\.?$/, 0)];
  lv.push(lv[2] + 30);
  const levelsA = Math.min(SPINE_A.length, 4);
  let li = -1; lv.forEach((f, i) => { if (S.f >= f) li = i; });
  const dyA = 132, topA = 60;
  const yLv = (i: number) => 330 + topA + (i < 0 ? -50 : i * dyA);
  const lampAY = li < 0 ? yLv(-1) : yLv(li - 1) + (yLv(li) - yLv(li - 1)) * ez(S, lv[li], 14);
  // appen2: a mirror image arrives on "mirror", then the lamp sinks for good on "sinks"
  const fMir = wordF('S0505', /^mirror/), fSink = wordF('S0505', /^sinks/), fNo = wordF('S0505', /^No$/);
  const flip = ez(S, fMir, 24);
  const sinkT = Math.max(0, S.f - fSink);
  const depthB = Math.min(SPINE_B.length, 1 + Math.floor(sinkT / 14));
  const scrollB = Math.max(0, (sinkT / 14) * dyA - 3 * dyA);
  const lampBY = 330 + topA + Math.min(sinkT / 14, 3) * dyA - 40 * (S.f < fSink ? 1 : 0);
  return (
    <>
      <H color={C.violet}>Rule order changes the search</H>
      <In at="append" x={150} y={262} from="fade"><Pl1 x={0} y={0} t="?- append(X, [c], Z)." s={26} /></In>
      <Shaft cx={560} side="l" goals={SPINE_A.slice(0, levelsA)} dy={dyA} top={topA} seam={i => ez(S, fA + 6 + i * 4, 12)} labels={ANS_A} lit={i => (li >= i ? ez(S, lv[i] + 8, 12) : 0)} />
      {S.on('append') ? <Lamp x={560} y={lampAY} o={ez(S, fA, 12)} /> : null}
      <Lab x={150} y={985} c={C.gold} s={24} o={ez(S, lv[3] + 10, 12)}>one answer per level, in order</Lab>
      {/* appen2: the mirror image */}
      {S.on(fB) ? (
        <>
          <In at="appen2" x={1100} y={262} from="fade"><Pl1 x={0} y={0} t="?- appen2(X, [c], Z)." s={26} /></In>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: ez(S, fMir, 10), transform: `scaleX(${-1 + 2 * flip})`, transformOrigin: '960px 50%'}}>
            <Shaft cx={1360} side="r" goals={SPINE_B.slice(0, Math.max(4, depthB + 3))} dy={dyA} top={topA} scroll={scrollB} seam={() => 1} />
          </div>
          {S.f >= fSink ? <Lamp x={1360} y={Math.min(lampBY, 330 + topA + 3 * dyA)} /> : null}
          <div style={{position: 'absolute', left: 1500, top: 330, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.amber, opacity: ez(S, fSink, 12)}}>depth {depthB}{depthB >= SPINE_B.length ? '…' : ''}</div>
          <Lab x={1500} y={372} c={C.dim} s={22} o={ez(S, fSink + 20, 12)}>recursive rule first, every time</Lab>
          <Lab x={1100} y={985} c={C.red} s={26} o={STATUS_B === 'infinite' ? ez(S, fNo, 12) : 0}>no answer at all: the seams are never reached</Lab>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0506 The occurs check
const EV = new Var('E');
const EBASE = mklist(['a', 'b'], EV);
const substE = (t: Term, by: Term): Term => t === EV ? by : t instanceof Str ? new Str(t.name, t.args.map(a => substE(a, by))) : t;
const EXP: string[] = []; { let t: Term = EBASE; for (let i = 0; i < 3; i++) { EXP.push(showT(t, new Map([[EV, 'E']]))); t = substE(t, EBASE); } }
const OCC = ask(PROGS.append, 'append([], E, [a,b|E])', 1);
const OCC_E = trunc(val(OCC.sols[0], 'E'));
const CNT = ask(PROGS.dl, 'contents(X, dl([a,b|E], E))', 1).sols[0];
const CNT_REPLY = `X = ${val(CNT, 'X')}, E = ${trunc(val(CNT, 'E'))}`;
const PERIOD = 2 * 190; // one a-b period of the tape, px
export const S0506: React.FC = () => {
  const S = useS();
  const fC = wordF('S0506', /^containing$/), fThen = wordF('S0506', /^then$/), fLoop = S.at('loop');
  const fCyc = S.at('cycle'), fCont = S.at('contents');
  const tapeW = 1340, tapeH = 140;
  const off = S.f < fLoop ? 0 : ((S.f - fLoop) * 5.5) % PERIOD;
  const cellsN = Math.ceil((tapeW + 2 * PERIOD) / 190) + 2;
  const expIn = [fC, fThen, fLoop];
  return (
    <>
      <H color={C.violet}>The occurs check</H>
      <In at="expand" x={100} y={262} from="left">
        <PlListing x={0} y={0} w={760} s={30} code={'?- append([], E, [a,b|E]).' + (S.f >= fLoop ? `\n> E = ${OCC_E}` : '')} />
      </In>
      <In at="expand" d={10} x={900} y={276} from="fade"><Lab x={0} y={0} c={C.dim} s={26} w={900}>the fact append([], Y, Y) needs Y = E and Y = [a,b|E]: E would have to contain itself</Lab></In>
      {/* the expansion, one substitution at a time */}
      <div style={{position: 'absolute', left: 100, top: 430, fontFamily: MONO, fontSize: 36, fontWeight: 600, whiteSpace: 'nowrap', display: 'flex', gap: 18}}>
        {EXP.map((e, i) => S.f >= expIn[i] ? <span key={i} style={{opacity: ez(S, expIn[i], 12)}}>{i === 0 ? <>{paintPl('E')} = </> : '= '}{paintPl(e)}</span> : null)}
        {S.f >= fLoop ? <span style={{opacity: ez(S, fLoop + 6, 12), color: C.amber}}>= …</span> : null}
      </div>
      {/* the tape loop: a periodic strip shifted by xyTranslate, the offset taken modulo one period so there is no seam */}
      {S.f >= fLoop ? (
        <div style={{position: 'absolute', left: 170, top: 540, opacity: ez(S, fLoop, 14) * (1 - 0.4 * ez(S, fCyc, 14))}}>
          <Lab x={-90} y={44} c={C.gold} s={40} style={{fontFamily: MONO}}>E</Lab>
          {/* the canvas is one period wider than the window, so the shifted strip never shows an end */}
          <div style={{position: 'absolute', left: 0, top: 0, width: tapeW, height: tapeH, overflow: 'hidden'}}>
          <Fx w={tapeW + PERIOD} h={tapeH} effects={[xyTranslate({x: -off, y: 0})]}>
              <div style={{position: 'absolute', left: 0, top: 30, width: cellsN * 190, height: 80}}>
                {Array.from({length: cellsN}).map((_, i) => (
                  <React.Fragment key={i}>
                    <div style={{position: 'absolute', left: i * 190, top: 0, width: 110, height: 76, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.blue}`, background: '#1c2a52', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.text}}>{i % 2 === 0 ? 'a' : 'b'}</div>
                    <div style={{position: 'absolute', left: i * 190 + 116, top: 35, width: 56, height: 5, background: C.slate}} />
                    <div style={{position: 'absolute', left: i * 190 + 168, top: 28, width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderLeft: `16px solid ${C.slate}`}} />
                  </React.Fragment>
                ))}
              </div>
            </Fx>
          </div>
        </div>
      ) : null}
      {/* the cyclic term */}
      {S.f >= fCyc ? (
        <div style={{position: 'absolute', left: 160, top: 740, opacity: ez(S, fCyc, 16)}}>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
            <line x1={120} y1={40} x2={196} y2={40} stroke={C.slate} strokeWidth={5} />
            <polygon points="214,40 196,30 196,50" fill={C.slate} />
            <path d="M336,40 C420,40 420,170 230,170 C40,170 -40,150 -40,80 C-40,40 -20,40 -6,40" fill="none" stroke={C.gold} strokeWidth={5} />
            <polygon points="0,40 -18,30 -18,50" fill={C.gold} />
          </svg>
          <div style={{position: 'absolute', left: 0, top: 0, width: 120, height: 80, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.blue}`, background: '#1c2a52', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700}}>a</div>
          <div style={{position: 'absolute', left: 216, top: 0, width: 120, height: 80, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.blue}`, background: '#1c2a52', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700}}>b</div>
          <Lab x={0} y={190} c={C.gold} s={26}>some Prologs: a cyclic term, its tail pointing back</Lab>
        </div>
      ) : null}
      {/* the same thing, in contents */}
      <In at="contents" x={980} y={760} from="right">
        <PlListing x={0} y={0} w={840} s={26} code={'?- contents(X, dl([a,b|E], E)).\n> ' + CNT_REPLY} />
        <Lab x={0} y={130} c={C.dim} s={24} w={840}>the difference list's end is its own variable: E unified with [a,b|E]</Lab>
      </In>
    </>
  );
};
