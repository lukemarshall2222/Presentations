// Chapter 5: Toolkit D (the routing sheet), P5-Q, P5-W1 (two-part forms), P5-W2 (flat stack, filling heap; linearGradient: the rack's fill).
import React from 'react';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {QScene, QStrip, Banner, Toolkit, Listing, Pane, paneLines, Illus, Lab, Why, Answer, q, md, ez, lin, clamp01, lerp, typeIn} from '../motifs';
import {V, LST} from '../values';

export const STRIP5 = md('`fibcc`: Fibonacci with a continuation, tail recursive');

// ================================================================ S0501 Toolkit D: the routing sheet
export const S0501: React.FC = () => {
  const S = useS();
  const rows = [
    {at: 0, d: 14, k: md('`fact`', C.steelL), t: 'must come back after each recursive call to multiply, so it keeps one frame per call on the stack.'},
    {at: 'tr', k: md('`facttr`', C.steelL), t: 'is tail recursive: the recursive call is the last thing done, so each frame can be dropped. But the rewrite was done by hand.'},
    {at: 'cc', k: md('`factcc`,', C.steelL), t: md('in continuation-passing style: instead of returning, each call receives the rest of the computation as a function `c` and passes its value to it.')},
    {at: 'id', k: 'To start, pass the identity:', t: md(`\`factcc 5 (fn x => x)\` gives \`${V.d.factcc5}\`, as do \`fact 5\` and \`facttr 5 1\`.`)},
  ];
  const show = (i: number) => i < 2 ? lin(S, 0, 20, 20) : i === 2 ? 0 : i < 5 ? lin(S, 'tr', 20) : i === 5 ? 0 : lin(S, 'cc', 20);
  // the routing sheet: factcc 5, 4, 3, 2, 1 each write a line at the top; factcc 0 hands 1 in, lines carried out top down
  const steps = V.d.steps;                       // [multiplier, running value]
  const STEP = 20, h0 = S.at('hand', 8), i0 = S.at('id', 20);
  const written = S.on('hand') ? Math.min(5, Math.floor((S.f - h0) / STEP) + 1) : 0;     // calls made so far: 5, 4, …
  const curN = written > 0 ? 6 - written : 5;
  const run = S.on('id') ? Math.min(steps.length, Math.floor((S.f - i0 - 20) / 16) + 1) : 0;   // lines carried out
  const handed = S.f >= i0;
  const LX = 1190, LY = 300, LW = 600, LH = 54;
  const sheetDrop = written * 10;
  const devO = lin(S, 0, 14, 24);
  // the lines, top down: multiply by 1 (newest) … multiply by 5, then hand over unchanged
  const lines: {t: string; n?: number; k: number}[] = [];
  for (let n = 1; n <= 5; n++) if (written >= 6 - n) lines.push({t: `multiply by ${n}, then …`, n, k: n});
  lines.push({t: 'hand the result over unchanged', k: 6});
  return (
    <>
      <Toolkit title="Passing the rest along" rows={rows} w={1000} s={25} />
      <Listing x={100} y={630} w={1000} s={19} code={LST.fact} show={show} />
      {/* the routing sheet */}
      <div style={{position: 'absolute', left: LX, top: LY + sheetDrop - 80, width: LW, opacity: devO}}>
        <div style={{position: 'relative', borderRadius: 8, background: C.paper, boxShadow: '0 14px 34px rgba(0,0,0,0.5)', padding: '16px 22px 18px'}}>
          <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: '#7a6a45', borderBottom: `2px solid ${rgba(C.ink, 0.3)}`, paddingBottom: 6, marginBottom: 6}}>routing sheet: next steps</div>
          {lines.map((l, j) => {
            const appear = l.n ? clamp01((S.f - (h0 + (5 - l.n) * STEP)) / 10) : 1;
            const doneK = l.n ? run >= l.n : handed && run >= steps.length;
            const activeK = l.n ? run === l.n : false;
            return (
              <div key={l.k} style={{display: 'flex', alignItems: 'center', height: LH, opacity: appear, borderBottom: `1px dashed ${rgba(C.ink, 0.25)}`, background: activeK ? 'rgba(255,194,46,0.35)' : undefined}}>
                <div style={{flex: 1, fontFamily: FONT, fontSize: l.k === 6 ? 22 : 26, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap', textDecoration: doneK && l.n ? 'line-through' : undefined, opacity: doneK && l.n ? 0.55 : 1}}>{l.t}{l.k === 6 ? <span style={{fontFamily: MONO, fontSize: 20, marginLeft: 10, color: '#6b5a33'}}>(fn x =&gt; x)</span> : null}</div>
                {l.n && run >= l.n ? <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, color: '#1f6b3a'}}>{steps[l.n - 1][1]}</div> : null}
                {l.k === 6 && handed && run >= steps.length ? <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, color: '#1f6b3a'}}>{steps[steps.length - 1][1]}</div> : null}
              </div>
            );
          })}
        </div>
      </div>
      {/* the call carrying the sheet */}
      {S.on('hand') ? <div style={{position: 'absolute', left: LX, top: LY - 140 + sheetDrop, padding: '6px 16px', borderRadius: 10, background: '#1b2738', border: `2px solid ${C.gold}`, fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.gold}}>
        factcc {handed ? 0 : curN}
      </div> : null}
      {handed ? <div style={{position: 'absolute', left: LX + 230, top: LY - 140 + sheetDrop, opacity: lin(S, 'id', 10), fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text}}>hands <span style={{fontFamily: MONO, color: C.gold}}>1</span> to the sheet</div> : null}
      {S.on('hand', STEP * 2) && !S.on('id') ? <Lab x={LX} y={LY + sheetDrop + 330} s={22} c={C.dim} o={lin(S, 'hand', 10, STEP * 2)}>the sheet travels down with the calls; no call waits behind</Lab> : null}
      {run > 0 ? <Lab x={LX} y={LY + sheetDrop + 340} s={26} c={C.text} o={1}>running value <span style={{fontFamily: MONO, fontWeight: 800, color: C.green}}>{steps[Math.min(run, steps.length) - 1][1]}</span></Lab> : null}
      <Illus x={LX} y={880} o={devO} t="routing sheet: illustration" />
    </>
  );
};

// ================================================================ S0502 P5-Q
export const S0502: React.FC = () => (
  <QScene k={5} y={170} s={40} text={q('Transform')} code={LST.fib} after={q('into `fibcc`, which takes an extra continuation argument and is tail recursive. Test it against `fib`:')} code2={LST.pane_fib_q} />
);

// ================================================================ S0503 P5-W1: two calls, two nested instructions
const Form: React.FC<{x: number; y: number; name: string; top: string; topCode: string; bottom: string; to: string; o?: number; tear?: number; a?: string | null; sum?: string | null}> = ({x, y, name, top, topCode, bottom, to, o = 1, tear = 0, a, sum}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, width: 300, opacity: o, transform: `translateY(${(1 - o) * -30}px)`}}>
    {/* the clip */}
    <div style={{position: 'absolute', left: 120, top: -18, width: 60, height: 26, borderRadius: 6, background: 'linear-gradient(180deg,#dfe7f0,#8796aa)', border: '2px solid #56657a', zIndex: 2}} />
    <div style={{position: 'absolute', left: -10, top: -50, fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.gold}}>{name}</div>
    <div style={{position: 'relative', zIndex: 3, height: 120, borderRadius: '8px 8px 0 0', background: C.paper, padding: '18px 16px 8px', boxSizing: 'border-box', transform: `translate(${tear * 30}px, ${tear * 170}px) rotate(${tear * 8}deg)`, opacity: 1 - clamp01((tear - 0.6) / 0.4), boxShadow: '0 8px 20px rgba(0,0,0,0.4)'}}>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.ink}}>{top}</div>
      <div style={{fontFamily: MONO, fontSize: 21, fontWeight: 700, color: '#6b5a33', marginTop: 6}}>{topCode}</div>
    </div>
    <div style={{height: 0, borderTop: `3px dashed ${rgba(C.ink, 0.5)}`, opacity: tear > 0 ? 0 : 1}} />
    <div style={{height: 165, borderRadius: '0 0 8px 8px', background: C.paper, padding: '12px 16px', boxSizing: 'border-box', boxShadow: '0 8px 20px rgba(0,0,0,0.4)'}}>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.ink}}>{bottom}</div>
      <div style={{fontFamily: MONO, fontSize: 21, fontWeight: 700, color: '#6b5a33'}}>{to}</div>
      {a ? <div style={{fontFamily: MONO, fontSize: 21, fontWeight: 700, color: '#6b5a33', marginTop: 6}}>{a}</div> : null}
      {sum ? <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 800, color: '#1f6b3a', marginTop: 4}}>{sum}</div> : null}
    </div>
  </div>
);
export const S0503: React.FC = () => {
  const S = useS();
  const show = typeIn(S, LST.fibcc, 16, 60);
  const ev = V.p5.events3;                     // call 3, call 2, call 1, k 1, call 0, k 0, k 1, call 1, k 1, id 2
  const k2gets = ev[3][1], fib0 = ev[5][1], k1gets = ev[6][1], fib1 = ev[8][1], idGets = ev[9][1];
  const tr = LST.fibcc_trace.split('\n');
  const trAt = ['follow', 'k1', 'k2', 'k2gets', 'k1adds'];
  const trShow = (i: number) => lin(S, trAt[i], 24, 4);
  const f1 = ez(S, 'k1', 16), f2 = ez(S, 'k2', 16);
  // k2 gets 1: its top part torn off; fibcc 0 returns 0; bottom adds 1 + 0, passes 1 to k1
  const t2 = ez(S, 'k2gets', 24);
  const c0 = S.f >= S.at('k2gets', 26);
  const pass1 = clamp01((S.f - S.at('k2gets', 60)) / 22);
  // k1 adds: same; 2 reaches the identity
  const t1 = ez(S, 'k1adds', 24);
  const c1 = S.f >= S.at('k1adds', 26);
  const pass2 = clamp01((S.f - S.at('k1adds', 56)) / 22);
  const K1 = {x: 1190, y: 310}, K2 = {x: 1520, y: 310}, ID = {x: 1190, y: 800};
  return (
    <>
      <QStrip k={5} text={STRIP5} shrink />
      <Listing x={100} y={206} w={1000} s={21} code={LST.fibcc} show={show} />
      <Pane x={100} y={334} w={1000} s={21} lines={paneLines(LST.pane_fibcc, [62, 76])} />
      <Why x={100} y={476} w={1000} s={23} gap={6} lines={[
        {at: 40, t: md('Compute `fib (n-1)`, with a continuation that takes its result `a`;')},
        {at: 90, t: md('that continuation computes `fib (n-2)`, with one that takes `b`;')},
        {at: 140, t: md('that one hands `a + b` to `c`.')},
      ]} />
      <Lab x={100} y={600} s={20} c={C.dim} o={lin(S, 'follow', 10)}>Trace of <span style={{fontFamily: MONO}}>fibcc 3 (fn x =&gt; x)</span>, {V.p5.calls3} calls:</Lab>
      <Listing x={100} y={632} w={1000} s={19} code={LST.fibcc_trace} lang="plain" show={trShow} o={lin(S, 'follow', 8)} />
      <Lab x={100} y={812} s={22} c={C.dim} o={lin(S, 'k1adds', 10, 60)}>Checked against <span style={{fontFamily: MONO}}>fib</span> for every 0 ≤ n ≤ 25.</Lab>
      {/* the two-part forms (the routing sheet again, one form per continuation) */}
      <Lab x={1190} y={204} s={20} c={C.dim} o={lin(S, 'follow', 10)}>the routing sheet again, as one two-part form per continuation</Lab>
      <Form x={K1.x} y={K1.y} name="k1" top="then compute fib(n−2)" topCode="fibcc 1" bottom="then add, and pass on" to="→ id" o={f1} tear={t1}
        a={pass1 >= 1 ? `a = ${k1gets}` : null} sum={pass2 > 0 ? `${k1gets} + ${fib1} = ${idGets}` : null} />
      <Form x={K2.x} y={K2.y} name="k2" top="then compute fib(n−2)" topCode="fibcc 0" bottom="then add, and pass on" to="→ k1" o={f2} tear={t2}
        a={S.on('k2gets') ? `a' = ${k2gets}` : null} sum={pass1 > 0 ? `${k2gets} + ${fib0} = ${k1gets}` : null} />
      {/* the calls the torn-off parts make */}
      {c0 && !S.on('k1adds') ? <div style={{position: 'absolute', left: K2.x + 20, top: K2.y + 312, opacity: lin(S, 'k2gets', 10, 26), padding: '6px 14px', borderRadius: 10, background: '#1b2738', border: `2px solid ${C.steel}`, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.text}}>fibcc 0 → {fib0}</div> : null}
      {c1 ? <div style={{position: 'absolute', left: K1.x + 20, top: K1.y + 312, opacity: lin(S, 'k1adds', 10, 26), padding: '6px 14px', borderRadius: 10, background: '#1b2738', border: `2px solid ${C.steel}`, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.text}}>fibcc 1 → {fib1}</div> : null}
      {/* passed values in flight */}
      {pass1 > 0 && pass1 < 1 ? <div style={{position: 'absolute', left: lerp(K2.x + 150, K1.x + 150, pass1) - 22, top: lerp(K2.y + 220, K1.y + 220, pass1) - 40 * Math.sin(pass1 * Math.PI) - 22, width: 44, height: 44, borderRadius: 22, background: C.green, fontFamily: MONO, fontSize: 26, fontWeight: 800, color: '#0a1422', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{k1gets}</div> : null}
      {pass2 > 0 && pass2 < 1 ? <div style={{position: 'absolute', left: lerp(K1.x + 150, ID.x + 300, pass2) - 22, top: lerp(K1.y + 220, ID.y + 20, pass2) - 22, width: 44, height: 44, borderRadius: 22, background: C.green, fontFamily: MONO, fontSize: 26, fontWeight: 800, color: '#0a1422', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{idGets}</div> : null}
      {/* the identity's line */}
      <div style={{position: 'absolute', left: ID.x, top: ID.y, width: 620, height: 50, opacity: lin(S, 'follow', 10), borderRadius: 8, background: C.paper, display: 'flex', alignItems: 'center', padding: '0 16px', boxSizing: 'border-box', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.ink}}>
        id: hand the result over unchanged <span style={{fontFamily: MONO, marginLeft: 10, color: '#6b5a33'}}>(fn x =&gt; x)</span>
      </div>
      <Answer x={1580} y={672} w={220} at="k1adds" d={80} s={40}>{V.p5.fibcc3}</Answer>
      <Illus x={1190} y={872} o={lin(S, 'follow', 10)} t="two-part forms: illustration" />
    </>
  );
};

// ================================================================ S0504 P5-W2: flat stack, filling heap
export const S0504: React.FC = () => {
  const S = useS();
  const ns = V.p5.calls11n, pend = V.p5.pending11;
  const N = ns.length;                        // 287
  const r0 = S.at('flat', 10), r1 = S.at('calls', 60);
  const i = S.f < r0 ? -1 : Math.min(N - 1, Math.floor((S.f - r0) / Math.max(1, r1 - r0) * N));
  const heapO = lin(S, 'heap', 14);
  const MAXP = Math.max(...pend);             // 10
  const p = i >= 0 ? pend[i] : 0;
  const RX = 1540, RY = 250, RW = 250, RH = 520, SLOT = RH / MAXP;
  const fillH = Math.round(RH * (p / MAXP));
  const cnt = S.on('calls') ? Math.round(V.p5.calls11fib * clamp01((S.f - S.at('calls', 4)) / 50)) : 0;
  const cntCC = S.on('calls') ? Math.round(V.p5.calls11cc * clamp01((S.f - S.at('calls', 4)) / 50)) : 0;
  const devO = lin(S, 0, 14, 24);
  return (
    <>
      <QStrip k={5} text={STRIP5} />
      <Why x={100} y={220} w={1060} s={25} gap={16} lines={[
        {at: 'flat', t: <><b>Every call is a tail call.</b> Nothing waits on the stack: the pending additions are inside the continuations.</>},
        {at: 'heap', t: <><b>The stack stays flat, but the heap grows.</b> {md('Each continuation is a closure on the heap, holding its `n`, its `a` and the continuation `c` it will call.')}</>},
        {at: 'calls', t: <><b>It's still exponential.</b> <span style={{fontFamily: MONO}}>fib 11</span> makes {V.p5.calls11fib} calls, and <span style={{fontFamily: MONO}}>fibcc 11</span> makes {V.p5.calls11cc} calls too. CPS moves where the waiting work is kept; it doesn't reduce the work.</>},
      ]} />
      <Lab x={100} y={566} w={1060} s={23} c={C.dim} o={lin(S, 'where', 12)}><span style={{fontFamily: MONO}}>fibcc 10 Int.toString</span> is <span style={{fontFamily: MONO}}>"{V.p5.str10}"</span>. The continuation decides what to do with the answer, even change its type.</Lab>
      <Answer x={100} y={680} w={1060} at="where" d={50} s={28}><span style={{fontFamily: MONO}}>fibcc</span> is tail recursive, with the same results as <span style={{fontFamily: MONO}}>fib</span>; the pending work has moved from the stack into continuations.</Answer>
      {/* stack: a single shallow slot */}
      <Lab x={1190} y={214} s={22} c={C.dim} o={devO}>stack</Lab>
      <div style={{position: 'absolute', left: 1190, top: 250, width: 280, height: 90, opacity: devO, borderRadius: 10, background: '#0d141f', border: `3px solid ${C.steel}`, boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.6)'}}>
        {i >= 0 ? <div style={{position: 'absolute', left: 14, top: 12, width: 248, height: 60, borderRadius: 6, background: C.paper, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.ink}}>fibcc {ns[i]} …</div> : null}
      </div>
      <Lab x={1190} y={350} w={300} s={19} c={C.dim} o={S.on('flat') ? lin(S, 'flat', 10, 20) : 0}>one card, swapped in place at each call</Lab>
      {/* heap: the filing rack; linearGradient (its only use) fills it from the bottom, cool to warm */}
      <Lab x={RX} y={214} s={22} c={C.dim} o={heapO}>heap</Lab>
      <div style={{position: 'absolute', left: RX, top: RY, width: RW, height: RH, opacity: heapO, borderRadius: 10, background: '#0d141f', border: `3px solid ${C.steel}`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: RH - fillH, width: RW, height: fillH, overflow: 'hidden'}}>
          <Fx x={0} y={-(RH - fillH)} w={RW} h={RH} effects={[linearGradient({start: [0.5, 1], end: [0.5, 0], startColor: C.blueprint, endColor: C.amber})]}>
            <div style={{position: 'absolute', inset: 0, background: '#ffffff'}} />
          </Fx>
        </div>
        {Array.from({length: MAXP}, (_, k) => <div key={k} style={{position: 'absolute', left: 0, right: 0, top: RH - (k + 1) * SLOT, height: 2, background: rgba(C.steel, 0.35)}} />)}
        {Array.from({length: p}, (_, k) => <div key={'s' + k} style={{position: 'absolute', left: 30, top: RH - (k + 1) * SLOT + 8, width: RW - 60, height: SLOT - 16, borderRadius: 5, background: rgba(C.paper, 0.92), fontFamily: MONO, fontSize: 18, fontWeight: 700, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>closure</div>)}
      </div>
      <Lab x={RX} y={RY + RH + 10} s={22} c={C.text} o={heapO}>pending continuations <span style={{fontFamily: MONO, fontWeight: 800}}>{p}</span></Lab>
      {/* the counters */}
      {S.on('calls') ? <>
        <div style={{position: 'absolute', left: 1190, top: 470, width: 300, opacity: lin(S, 'calls', 10)}}>
          {[['fib', cnt], ['fibcc', cntCC]].map(([n, v]) => (
            <div key={n as string} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '8px 16px', marginBottom: 12, borderRadius: 10, background: '#1b2738', border: `2px solid ${cnt >= V.p5.calls11fib ? C.gold : C.steelD}`}}>
              <span style={{fontFamily: MONO, fontSize: 26, color: C.dim}}>{n} 11</span>
              <span style={{fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.text}}>{v}</span>
            </div>
          ))}
          <div style={{fontFamily: FONT, fontSize: 20, color: C.dim}}>calls</div>
        </div>
      </> : null}
      <Illus x={1190} y={830} o={devO} t="stack slot and filing rack: illustration" />
      <Banner at="rec" d={30} s={27}>CPS keeps the stack flat by moving the pending work into continuations; it doesn't make the work smaller.</Banner>
    </>
  );
};
void Pane; void paneLines; void typeIn;
