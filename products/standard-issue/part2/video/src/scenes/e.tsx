// Chapters 5 (rest), 6 and 7: counting change (S0502), Hanoi (S0503), polymorphism (S0601), overloading (S0602),
// equality types (S0603) and the close (S0701).
import React from 'react';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL} from '../kit';
import {Session, ex, val0, Exchange, exReplyAt, Tower, PlateD, Fx, Mono, Cap, Illus, lerp, VALC, TYC, ERRC, CONC, KWC, paintML, TypeChip, wordAt} from '../motifs';
import {evalV, VChip, must} from './common';

const CW = (s: number) => s * 0.6;
const APPEND = 'fun append(nil, l) = l | append(hd::tl, l) = hd :: append(tl, l);';

// ---------------------------------------------------------------- S0502 Counting change
const CC_SRC = 'fun cc(0, _) = 1\n  | cc(_, []) = 0\n  | cc(amount, kinds as (h::t)) =\n      if amount < 0 then 0\n      else cc(amount-h, kinds) + cc(amount, t)\nfun count_change coins amount = cc(amount, coins);';
const s0502 = new Session();
const R_CC = ex(s0502, CC_SRC);
const R_CNT = ex(s0502, 'count_change [1,2,5,10,20,50] 100;');
const COINS = [1, 2, 5, 10, 20, 50];
/** The same recursion in TypeScript, to count its calls and to lay out its first rings. */
const CCSTAT = (() => {
  let calls = 0; const seen = new Map<string, number>();
  const cc = (a: number, k: number): number => {
    calls++; const key = `${a},${k}`; seen.set(key, (seen.get(key) || 0) + 1);
    if (a === 0) return 1; if (k === COINS.length) return 0; if (a < 0) return 0;
    return cc(a - COINS[k], k) + cc(a, k + 1);
  };
  const ways = cc(100, 0);
  return {ways, calls, distinct: seen.size};
})();
must(String(CCSTAT.ways), val0(R_CNT).value, 'S0502 count');
type CN = {a: number; k: number; d: number; a0: number; a1: number; leaf: boolean; parent?: CN};
const DEPTH = 7;
const TREE = (() => {
  const out: CN[] = [];
  const go = (a: number, k: number, d: number, a0: number, a1: number, parent?: CN) => {
    const leaf = a === 0 || k === COINS.length || a < 0;
    const n: CN = {a, k, d, a0, a1, leaf, parent}; out.push(n);
    if (leaf || d === DEPTH) return;
    const m = (a0 + a1) / 2;
    go(a - COINS[k], k, d + 1, a0, m, n);
    go(a, k + 1, d + 1, m, a1, n);
  };
  go(100, 0, 0, -Math.PI, Math.PI);
  return out;
})();
// sub-counts met more than once among the drawn nodes share a colour
const REPEATS = (() => {
  const cnt = new Map<string, number>();
  TREE.forEach(n => { const k = `${n.a},${n.k}`; cnt.set(k, (cnt.get(k) || 0) + 1); });
  const pal = [C.amber, C.teal, C.violet, C.green, C.red, '#ff8fd0'];
  const col = new Map<string, string>(); let i = 0;
  TREE.forEach(n => { const k = `${n.a},${n.k}`; if ((cnt.get(k) || 0) > 1 && !col.has(k)) col.set(k, pal[i++ % pal.length]); });
  return col;
})();
export const S0502: React.FC = () => {
  const S = useS();
  const TW = 960, TH = 790, TX = 920, TY = 235, cx = TW / 2, cy = TH / 2, RING = 54;
  const pos = (n: CN) => { const ang = (n.a0 + n.a1) / 2, r = n.d * RING; return {x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang)}; };
  const grow = S.lin('tree', 120);
  const blur = S.lin('blur', 40);
  const flash = S.on('blur') ? 0.5 + 0.5 * Math.sin((S.f - S.at('blur')) / 5) : 0;
  const shownD = grow * (DEPTH + 0.99);
  const countP = S.lin('count', 50);
  const ways = Math.round(countP * CCSTAT.ways);
  return (
    <>
      <H>Counting change</H>
      <In at="q" x={110} y={250} from="fade">
        <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
          {COINS.map(c => <div key={c} style={{width: 64, height: 64, borderRadius: 32, border: `3px solid ${VALC}`, background: rgba(VALC, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: VALC}}>{c}</div>)}
          <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.text, marginLeft: 14}}>→ 100p</div>
        </div>
      </In>
      {S.on('rule') ? (
        <div style={{position: 'absolute', left: 110, top: 360, width: 760, padding: '16px 22px', borderRadius: 16, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.9), opacity: S.lin('rule', 10) * (1 - 0.6 * S.lin('code', 10)), fontFamily: FONT, fontSize: 25, fontWeight: 600, color: C.text, lineHeight: 1.4}}>
          <div>ways(all kinds) = ways(without the first kind)</div>
          <div style={{paddingLeft: 140}}>+ ways(all kinds, amount − first coin)</div>
          <div style={{color: C.dim}}>amount 0: one way · negative, or no kinds left: none</div>
        </div>
      ) : null}
      {S.on('code') ? <Exchange x={110} y={540} e={R_CC} at="code" s={22} rate={4} /> : null}
      {S.on('count') ? <Exchange x={110} y={860} e={R_CNT} at="count" reply={S.at('count', 60)} s={26} /> : null}
      {S.on('tree') ? (
        <>
          <Mono x={TX + cx - 210} y={TY - 6} s={22} c={C.dim} o={S.lin('tree', 10)}>root: cc(100, [1,2,5,10,20,50])</Mono>
          <Fx x={TX} y={TY + 20} w={TW} h={TH - 20} effects={blur > 0 ? [radialProgressiveBlur({center: [0.5, (cy - 20) / (TH - 20)], width: 0.95 * (TH / TW) * 1.0, height: 0.95, start: 0.38, startBlur: 0, endBlur: 14 * blur})] : []}>
            <svg width={TW} height={TH - 20} style={{position: 'absolute', left: 0, top: -20}}>
              {TREE.filter(n => n.parent && n.d <= shownD).map((n, i) => { const p = pos(n), q = pos(n.parent!); return <line key={i} x1={q.x} y1={q.y} x2={p.x} y2={p.y} stroke={rgba(C.slate, 0.45)} strokeWidth={n.d < 3 ? 3 : 1.5} />; })}
              {TREE.filter(n => n.d <= shownD).map((n, i) => {
                const p = pos(n); const key = `${n.a},${n.k}`; const rc = REPEATS.get(key);
                const col = rc && flash > 0 ? rc : n.leaf ? (n.a === 0 ? C.green : C.red) : C.blue;
                const r = n.d === 0 ? 16 : n.d < 3 ? 10 : 6;
                return <circle key={i} cx={p.x} cy={p.y} r={r + (rc ? flash * 2 : 0)} fill={rgba(col, rc && flash > 0 ? 0.9 : 0.6)} stroke={col} strokeWidth={2} />;
              })}
              {TREE.filter(n => n.d === 1 && shownD >= 1).map((n, i) => { const p = pos(n); return <text key={i} x={p.x + 22} y={p.y + 7} textAnchor="start" fill={C.text} fontFamily={MONO} fontSize={20} fontWeight={700}>{`cc(${n.a}, ${COINS.length - n.k} kinds)`}</text>; })}
            </svg>
          </Fx>
          <Cap x={TX - 40} y={TY + TH - 20} w={1040} s={22} o={S.lin('tree', 10, 40)}>each call splits: use the first coin, or drop that kind (first {DEPTH} rings shown)</Cap>
          {S.on('blur') ? <Cap x={TX + TW - 250} y={TY + 40} w={260} s={24} c={C.amber} wt={700} o={blur}>same colour: the same sub-count, over and over</Cap> : null}
        </>
      ) : null}
      {S.on('count') ? (
        <div style={{position: 'absolute', left: 110, top: 940, display: 'flex', gap: 40, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, opacity: S.lin('count', 10)}}>
          <span>ways: <span style={{fontFamily: MONO, fontSize: 34, color: VALC}}>{ways}</span></span>
          <span>calls made: <span style={{fontFamily: MONO, fontSize: 30, color: C.amber}}>{CCSTAT.calls.toLocaleString('en-GB')}</span> for <span style={{fontFamily: MONO, color: C.text}}>{CCSTAT.distinct.toLocaleString('en-GB')}</span> different sub-counts</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0503 The Towers of Hanoi
const s0503 = new Session();
const HANOI_SRC = 'fun transfer(from, to, spare, 1) = [(from, to)]\n  | transfer(from, to, spare, n) =\n      transfer(from, spare, to, n-1) @ [(from, to)] @ transfer(spare, to, from, n-1);';
const R_HAN = ex(s0503, HANOI_SRC);
const R_H3 = ex(s0503, 'transfer("A", "C", "B", 3);');
const MOVES = (val0(R_H3).value.match(/\("([ABC])","([ABC])"\)/g) || []).map(m => [m[2], m[6]] as [string, string]);
if (MOVES.length !== 7) throw new Error('S0503: expected 7 moves');
/** Rod states after each computed move (disk 3 is the largest). */
const STATES = (() => {
  const st: Record<string, number[]>[] = [{A: [3, 2, 1], B: [], C: []}];
  for (const [f, t] of MOVES) { const s = JSON.parse(JSON.stringify(st[st.length - 1])); const d = s[f].pop(); if (s[t].length && s[t][s[t].length - 1] < d) throw new Error('S0503: larger on smaller'); s[t].push(d); st.push(s); }
  return st;
})();
export const S0503: React.FC = () => {
  const S = useS();
  const M = S.at('moves', 10), STEP = 17;
  let k = 0; for (let i = 1; i <= 7; i++) if (S.f >= M + i * STEP) k = i;
  const st = STATES[k];
  const RX: Record<string, number> = {A: 980, B: 1290, C: 1600}, RY = 880;
  const v = val0(R_H3).value;
  const pairIdx: number[] = []; for (let i = v.indexOf('('); i >= 0; i = v.indexOf('(', i + 1)) pairIdx.push(i);
  const rs = 20, rx0 = 110 + CW(rs) * 2, ry = 430 + rs * 1.42; // where the reply's value sits
  const idea = S.on('idea') ? S.lin('idea', 10) * (1 - S.lin('moves', 10)) : 0;
  return (
    <>
      <H>The Towers of Hanoi</H>
      <Illus x={1660} y={560} />
      {['A', 'B', 'C'].map(r => (
        <div key={r} style={{opacity: S.lin('rods', 10)}}>
          <div style={{position: 'absolute', left: RX[r] - 6, top: RY - 280, width: 12, height: 280, borderRadius: 6, background: C.slate}} />
          <div style={{position: 'absolute', left: RX[r] - 130, top: RY, width: 260, height: 14, borderRadius: 7, background: C.slate}} />
          <div style={{position: 'absolute', left: RX[r] - 20, top: RY + 24, width: 40, textAlign: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 800, color: C.text}}>{r}</div>
          {st[r].map((d, i) => <div key={d} style={{position: 'absolute', left: RX[r] - 40 - d * 30, top: RY - 46 - i * 48, width: 80 + d * 60, height: 42, borderRadius: 12, background: [C.teal, C.violet, C.amber][d - 1], border: `2px solid ${rgba('#000000', 0.3)}`}} />)}
        </div>
      ))}
      {idea > 0 ? (
        <div style={{position: 'absolute', left: 900, top: 470, width: 700, opacity: idea, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.text, lineHeight: 1.5}}>
          <div><b style={{color: C.amber}}>1</b> move n−1 disks out of the way, onto the spare</div>
          <div><b style={{color: C.amber}}>2</b> move the largest</div>
          <div><b style={{color: C.amber}}>3</b> move the n−1 back on top</div>
        </div>
      ) : null}
      {S.on('code') ? <Exchange x={110} y={260} e={R_HAN} at="code" s={22} rate={5} /> : null}
      {S.on('moves') ? <Exchange x={110} y={430} e={R_H3} at="moves" reply={S.at('moves', 14)} s={rs} /> : null}
      {k > 0 ? <div style={{position: 'absolute', left: rx0 + CW(rs) * pairIdx[k - 1] - 3, top: ry - 2, width: CW(rs) * 9 + 6, height: rs * 1.42 + 4, borderRadius: 6, border: `3px solid ${C.amber}`}} /> : null}
      {k > 0 ? <div style={{position: 'absolute', left: 110, top: 560, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.amber}}>move {k} of {MOVES.length}{k === 7 ? <span style={{color: C.text, marginLeft: 36}}>7 = 2³ − 1</span> : null}</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0601 One algorithm, many types
const s0601 = new Session();
s0601.run(APPEND);
const ROWS6 = [
  {cue: 'machine', a: '[1,2]', b: '[3]'},
  {cue: 'bool', a: '[true]', b: '[false,true]'},
  {cue: 'pairs', a: '[(1,true)]', b: '[(2,false)]'},
].map(r => ({...r, e: ex(s0601, `append(${r.a}, ${r.b});`)}));
const POLY = val0(ex(s0601, 'nil;')).type; // 'a list
/** Number of top-level elements in a printed list, e.g. [(1,true),(2,false)] has 2. */
const topCount = (v: string) => { let d = 0, n = 0, any = false; for (const ch of v.slice(1, -1)) { if (ch === '(' || ch === '[') d++; else if (ch === ')' || ch === ']') d--; else if (ch === ',' && d === 0) n++; any = true; } return any ? n + 1 : 0; };
const APPT = val0(ex(s0601, 'append;')).type;
export const S0601: React.FC = () => {
  const S = useS();
  const MX = 820, MW = 300;
  const crate = (x: number, y: number, o = 1, glow = 0) => <div style={{position: 'absolute', left: x, top: y, width: 50, height: 46, boxSizing: 'border-box', borderRadius: 6, border: `3px solid ${C.amber}`, background: `repeating-linear-gradient(90deg, ${rgba(C.amber, 0.22)} 0 8px, ${rgba(C.amber, 0.1)} 8px 16px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.amber, opacity: o, boxShadow: glow ? `0 0 ${18 * glow}px ${rgba(C.amber, 0.7)}` : undefined}}>'a</div>;
  const glow = S.on('crates') ? 0.5 + 0.5 * Math.sin((S.f - S.at('crates')) / 6) : 0;
  return (
    <>
      <H>One algorithm, many types</H>
      <In at="machine" x={MX} y={250} from="fade">
        <div style={{width: MW, height: 600, borderRadius: 24, border: `4px solid ${C.blue}`, background: `repeating-linear-gradient(180deg, ${C.panel2} 0 30px, ${C.panel} 30px 60px)`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: 0, top: -50, width: MW, textAlign: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 800, color: C.text}}>append</div>
      </In>
      {ROWS6.map((r, i) => {
        if (!S.on(r.cue)) return null;
        const y = 310 + i * 180;
        const p = S.lin(r.cue, 70, 6);
        const inA = topCount(r.a), inB = topCount(r.b);
        const out = val0(r.e);
        const outN = topCount(out.value);
        if (outN !== inA + inB) throw new Error('S0601: append lost an element');
        return (
          <div key={i}>
            <Mono x={110} y={y - 40} s={26} c={C.text} o={1 - p}>{`append(${r.a}, ${r.b})`}</Mono>
            {Array.from({length: inA + inB}, (_, j) => {
              const x0 = 110 + j * 64 + (j >= inA ? 30 : 0);
              const x = p < 0.5 ? lerp(x0, MX + 30 + j * 56, p * 2) : lerp(MX + 30 + j * 56, MX + MW + 60 + j * 64, (p - 0.5) * 2);
              return <React.Fragment key={j}>{crate(x, y, 1, glow)}</React.Fragment>;
            })}
            {p >= 1 ? <Mono x={MX + MW + 60} y={y - 44} s={24} c={VALC}>{out.value}</Mono> : null}
            {p >= 1 ? <div style={{position: 'absolute', left: MX + MW + 60 + outN * 64 + 10, top: y + 6}}><TypeChip t={out.type} s={26} /></div> : null}
          </div>
        );
      })}
      {S.on('crates') ? <Cap x={110} y={880} w={640} s={26} c={C.amber} wt={700} o={S.lin('crates', 10)}>it moves the crates, and never opens one</Cap> : null}
      {S.on('instances') ? (
        <div style={{position: 'absolute', left: 1240, top: 860, opacity: S.lin('instances', 10)}}>
          <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim, whiteSpace: 'pre'}}>append : <span style={{color: TYC}}>{APPT}</span></div>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 8}}>instances of <span style={{fontFamily: MONO, color: TYC}}>{POLY}</span>: {ROWS6.map((r, i) => <span key={i}><span style={{fontFamily: MONO, color: TYC}}>{val0(r.e).type}</span>{i < 2 ? ', ' : ''}</span>)}, …</div>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 8}}>and not only functions: <span style={{fontFamily: MONO, color: C.text}}>nil : </span><span style={{fontFamily: MONO, color: TYC}}>{POLY}</span></div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0602 One symbol, several algorithms
const s0602 = new Session();
const R6 = {i: ex(s0602, '3+2;'), r: ex(s0602, '3.0+2.0;'), plus: ex(s0602, 'fun plus(x, y) = x+y;'), plusr: ex(s0602, 'fun plusr(x:real, y) = x+y;'),
  pt: ex(s0602, '(plus, true) : (int*int->int) * bool;'), bad: ex(s0602, '3 : bool;'), id: ex(s0602, "fun id(x:'a) = x;")};
if (R6.bad.lines[0].k !== 'tyerr') throw new Error('S0602: 3 : bool should be rejected');
/** Binary floating point, as the real adder works: m × 2^e with 1 ≤ m < 2. */
const fr = (x: number) => { const e = Math.floor(Math.log2(x)); return {m: x / 2 ** e, e}; };
const RA = fr(3), RB = fr(2), RS = fr(3 + 2);
must(`${(3 + 2).toFixed(1)}`, val0(R6.r).value, 'S0602 real');
export const S0602: React.FC = () => {
  const S = useS();
  const lift = S.ease('lift', 24);
  const PX = 1000, PY = 250, PW = 820;
  const which = S.on('which') && !S.on('since');
  const intLit = S.on('since') && !S.on('real') ? 1 : S.on('lift') && !S.on('which') ? S.lin(S.at('lift', 50), 10) : 0;
  const realLit = S.on('real') && !S.on('check') ? 1 : S.on('lift') && !S.on('which') ? S.lin(S.at('lift', 90), 10) : 0;
  const plateDown = which ? 1 - lift * 0 : 0;
  const coverY = PY + (which ? 0 : -lift * 120);
  const mech = (x: number, title: string, lit: number, body: React.ReactNode) => (
    <div style={{position: 'absolute', left: x, top: PY + 20, width: 390, height: 330, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${lit > 0 ? C.amber : C.line}`, background: rgba(C.panel, 0.95), boxShadow: lit > 0 ? `0 0 ${30 * lit}px ${rgba(C.amber, 0.5 * lit)}` : undefined, padding: '16px 20px'}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: lit > 0 ? C.amber : C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>{title}</div>
      {body}
    </div>
  );
  return (
    <>
      <H>One symbol, several algorithms</H>
      <Exchange x={110} y={250} e={R6.i} at="plate" s={28} />
      <Exchange x={110} y={335} e={R6.r} at="plate" d={40} s={28} />
      {S.on('which') ? <Exchange x={110} y={430} e={R6.plus} at="which" reply={S.at('since', 10)} s={28} /> : null}
      {which ? <Cap x={110} y={510} w={800} s={24} c={ERRC} wt={700} o={S.lin(S.at('which', 60), 10)}>early compilers: Unresolvable overloaded identifier: +</Cap> : null}
      {S.on('since') ? <Cap x={110} y={510} w={800} s={24} c={C.green} wt={700} o={S.lin('since', 10)}>since 1997: defaults to int</Cap> : null}
      {S.on('real') ? <Exchange x={110} y={560} e={R6.plusr} at="real" s={28} /> : null}
      {S.on('check') ? <Exchange x={110} y={680} e={R6.pt} at="check" s={26} /> : null}
      {S.on('check') ? <Exchange x={110} y={770} e={R6.id} at="check" d={40} s={26} /> : null}
      {S.on('check') ? <Exchange x={1000} y={720} e={R6.bad} at="check" d={80} s={26} /> : null}
      {/* the two mechanisms behind one + */}
      <div style={{opacity: S.lin('lift', 10)}}>
        {mech(PX, 'int adder', intLit, (
          <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text, marginTop: 30, whiteSpace: 'pre', textAlign: 'right', width: 160, lineHeight: 1.3}}>
            <div>3</div><div>+ 2</div><div style={{borderTop: `3px solid ${C.dim}`, color: VALC}}>{val0(R6.i).value}</div>
            <div style={{position: 'absolute', left: 210, top: 80, width: 160, textAlign: 'left', fontFamily: FONT, fontSize: 21, fontWeight: 600, color: C.dim, whiteSpace: 'normal', lineHeight: 1.3}}>digit by digit, carrying (no carry here)</div>
          </div>
        ))}
        {mech(PX + 430, 'real adder', realLit, (
          <div style={{fontFamily: MONO, fontSize: 25, fontWeight: 700, color: C.text, marginTop: 18, lineHeight: 1.55, whiteSpace: 'pre'}}>
            <div>3.0 = {RA.m} × 2^{RA.e}</div>
            <div>2.0 = {RB.m} × 2^{RB.e}</div>
            <div style={{color: C.dim, fontFamily: FONT, fontSize: 21}}>align exponents, add, normalise:</div>
            <div style={{color: VALC}}>{RS.m} × 2^{RS.e} = {val0(R6.r).value}</div>
          </div>
        ))}
        <Illus x={PX} y={PY + 370} />
      </div>
      {/* the cover plate with a single + */}
      {S.on('plate') ? (
        <div style={{position: 'absolute', left: PX, top: coverY, width: PW, height: 370, borderRadius: 22, border: `3px solid ${C.slate}`, background: `linear-gradient(180deg, #2a3560, #1b2444)`, boxShadow: '0 24px 50px rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('plate', 10) * (which ? S.lin('which', 10) : 1 - lift), transform: `rotate(${which ? 0 : -lift * 4}deg)`}}>
          <div style={{fontFamily: MONO, fontSize: 200, fontWeight: 800, color: C.text}}>+</div>
          {which ? <div style={{position: 'absolute', bottom: 20, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>nothing says which</div> : null}
        </div>
      ) : null}
      {plateDown ? null : null}
    </>
  );
};

// ---------------------------------------------------------------- S0603 Equality types
const s0603 = new Session();
s0603.run('fun twice x = 2*x;');
const GAUGE = [['3', 'int'], ['"a"', 'string'], ['(1, "a")', 'int * string'], ['[1]', 'int list'], ['twice', 'int -> int']].map(([v, t]) => {
  const ty = val0(ex(s0603, v + ';')).type;
  must(ty, t, 'S0603 type');
  const r = s0603.run(`${v} = ${v};`)[0];
  return {ty, ok: r.k === 'val'};
});
if (GAUGE.slice(0, 4).some(g => !g.ok) || GAUGE[4].ok) throw new Error('S0603: gauge results changed');
const R_MEM = ex(s0603, 'fun member(x, nil) = false | member(x, h::t) = if x=h then true else member(x, t);');
const R_MBAD = ex(s0603, 'member(twice, [twice]);');
if (R_MBAD.lines[0].k !== 'tyerr') throw new Error('S0603: member of functions should be rejected');
const GC = C.amber; // the gauge's colour
export const S0603: React.FC = () => {
  const S = useS();
  const GX = 760, GY = 360;
  const t1 = wordAt('S0603', 'overloaded'), t2 = wordAt('S0603', 'polymorphic'), t3 = wordAt('S0603', 'primes');
  const slide = (i: number) => {
    const at = i < 4 ? S.at('pass', i * 22) : S.at('catch', 4);
    if (S.f < at) return null;
    const p = S.ease(at, 18);
    const ok = GAUGE[i].ok;
    const x = ok ? lerp(GX - 420, GX + 380, p) : lerp(GX - 420, GX - 60, p);
    const y = ok ? lerp(GY + 150, GY - 40 + i * 62, Math.min(1, Math.max(0, (p - 0.6) / 0.4))) : GY + 150;
    return (
      <div key={i} style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 8}}>
        <TypeChip t={GAUGE[i].ty} s={34} c={ok ? TYC : ERRC} />
        {!ok ? <div style={{width: 46, height: 32, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #c9d3ff, #6f7fb8 45%, #2d3866)', boxShadow: '0 4px 10px rgba(0,0,0,0.5)'}} /> : null}
        {ok && p >= 1 ? <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.green}}>✓</span> : null}
      </div>
    );
  };
  return (
    <>
      <H>Equality types</H>
      {/* the gauge: ''a's double prime drawn as two bars */}
      <In at="gauge" x={GX} y={GY - 120} from="fade">
        <div style={{fontFamily: MONO, fontSize: 120, fontWeight: 800, color: GC, whiteSpace: 'pre', lineHeight: 1}}>''a</div>
      </In>
      {S.on('gauge') ? (
        <>
          {[0, 1].map(k => <div key={k} style={{position: 'absolute', left: GX + 6 + k * 40, top: GY + 30, width: 16, height: 110, borderRadius: 6, background: GC, opacity: S.lin('gauge', 12, 20)}} />)}
          <Cap x={GX + 100} y={GY + 50} w={250} s={24} c={C.dim} o={S.lin('gauge', 10, 20)}>equality alpha: only types that admit equality</Cap>
        </>
      ) : null}
      <Cap x={110} y={250} w={560} s={26} c={C.text} wt={600} o={S.lin('gauge', 10)}><span style={{fontFamily: MONO}}>=</span> works on every type that admits equality</Cap>
      {S.f >= t1 ? <Cap x={110} y={330} w={560} s={26} c={C.text} wt={600} o={S.lin(t1, 10)}>not overloaded in the ad hoc way…</Cap> : null}
      {S.f >= t2 ? <Cap x={110} y={380} w={560} s={26} c={C.text} wt={600} o={S.lin(t2, 10)}>…but not truly polymorphic: functions are left out</Cap> : null}
      {S.f >= t3 ? <Cap x={110} y={460} w={560} s={26} c={GC} wt={700} o={S.lin(t3, 10)}>so ML tracks it: <span style={{fontFamily: MONO}}>''a</span>, written with two primes</Cap> : null}
      {GAUGE.map((_, i) => slide(i))}
      {S.on('catch') ? <Cap x={GX - 420} y={GY + 220} w={500} s={24} c={ERRC} wt={700} o={S.lin(S.at('catch', 20), 10)}>catches on the bars: functions don't admit equality</Cap> : null}
      {S.on('member') ? <Exchange x={110} y={700} e={R_MEM} at="member" s={26} /> : null}
      {S.on('member') ? (
        <div style={{position: 'absolute', left: 110, top: 800, fontFamily: MONO, fontSize: 40, fontWeight: 800, whiteSpace: 'pre', opacity: S.lin(exReplyAt(S, {e: R_MEM, at: 'member'}) + 20, 10)}}>
          {val0(R_MEM).type.split(/(''a)/).map((t, i) => <span key={i} style={{color: t === "''a" ? GC : TYC}}>{t}</span>)}
        </div>
      ) : null}
      {S.on('member') ? <Exchange x={1000} y={790} e={R_MBAD} at={S.at('member', 160)} s={24} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0701 Values like any other
const s0701 = new Session();
const CLOSE = [
  ['n', 'val n = 5;'], ['twice', 'fun twice x = 2*x;'], ['l', 'val l = [1,2,3,4,5];'],
  ['map', 'fun map f nil = nil | map f (hd::tl) = f(hd) :: map f tl;'], ['compose', 'fun compose(f, g)(x) = f(g(x));'],
  ['fourtimes', 'val fourtimes = compose(twice, twice);'], ['m', 'val m = fourtimes n;'],
].map(([id, p]) => { const r = val0(ex(s0701, p)); return {id, name: r.name!, value: r.value, type: r.type}; });
export const S0701: React.FC = () => {
  const S = useS();
  const plates: PlateD[] = CLOSE.map((c, i) => ({id: c.id, name: c.name, value: c.value, type: c.type, at: S.at('tower', 10 + i * 22), c: c.value === 'fn' ? C.blue : VALC}));
  return (
    <>
      <H>Values like any other</H>
      <Cap x={110} y={260} w={720} s={32} c={C.text} wt={700} o={S.lin('tower', 10)}>applied by value · defined by clauses · typed as generally as their definitions allow · passed around like numbers</Cap>
      <Cap x={110} y={520} w={700} s={28} o={S.lin('tower', 10, 160)}>Function plates and value plates: all the same shape. A function's value prints as <span style={{fontFamily: MONO, color: VALC}}>fn</span>; its type is in full.</Cap>
      <Tower plates={plates} at="tower" x={1200} w={640} base={940} label="environment" />
      {S.on('end') ? <div style={{position: 'absolute', left: 110, top: 760, fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.text, opacity: S.lin('end', 12, 40)}}>Functions are values,<br /><span style={{color: C.blue}}>like any other.</span></div> : null}
    </>
  );
};
