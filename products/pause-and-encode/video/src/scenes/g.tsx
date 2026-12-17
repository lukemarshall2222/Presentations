// Chapter 4 (second half): P4-Q2, P4-W3 (gcd: the bandsaw), P4-W4 (isqrt: the growing blank).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {QScene, QStrip, Banner, Listing, Pane, paneLines, Illus, Lab, Why, q, md, ez, lin, clamp01, lerp, typeIn} from '../motifs';
import {V, LST, pair} from '../values';
import {STRIP4} from './f';

// ================================================================ S0405 P4-Q2
export const S0405: React.FC = () => (
  <QScene k={4} card={2} cards={2} y={190} s={44} text={q('Write two simple but meaningful imperative programs using only these constructs, for example gcd, integer square root, exponentiation, factorial or Fibonacci. Show each as pseudocode and as an ML expression, then run them.')} />
);

// ================================================================ S0406 P4-W3: cut the longer bar
export const S0406: React.FC = () => {
  const S = useS();
  const sp = typeIn(S, LST.gcd_pseudo, 16, 40);
  const sm = typeIn(S, LST.gcd, S.at('ml'), S.at('ml', 70));
  const states: [number, number][] = [V.p4.gcd[0].in, ...V.p4.gcdTrace];
  const evF = [S.at('cut', 4), S.at('s2', 40), S.at('s3', 8), S.at('s4', 8)];
  const done = (i: number) => S.f >= evF[i] + 14;
  const k = evF.filter((_, i) => done(i)).length;          // cuts completed
  const cur = states[k];
  const U = 12, BX = 1190, BY = [330, 430], BH = 52;
  // the saw: at the current (or next) cut position
  const next = Math.min(3, k);
  const which = states[next][0] !== states[next + 1][0] ? 0 : 1;
  const sawX = BX + states[next + 1][which] * U;
  const sawY = BY[which];
  const active = k < 4 && S.f >= evF[next] - 16;
  const down = k < 4 ? clamp01((S.f - evF[next] + 16) / 16) : 0;
  const tableO = lin(S, 0, 14, 24);
  return (
    <>
      <QStrip k={4} card={2} cards={2} text={STRIP4[1]} shrink />
      <Lab x={100} y={200} s={20} c={C.dim}>pseudocode, state <span style={{fontFamily: MONO}}>(x, y)</span>, with <span style={{fontFamily: MONO}}>x, y &gt; 0</span></Lab>
      <Listing x={100} y={232} w={960} s={21} code={LST.gcd_pseudo} lang="plain" show={sp} />
      <Listing x={100} y={340} w={960} s={20} code={LST.gcd} show={sm} o={lin(S, 'ml', 8)} />
      <Pane x={100} y={566} w={960} s={21} lines={paneLines(LST.pane_gcd, ['s4', 's4', 's4'], [30, 56, 76])} />
      <Why x={100} y={740} w={960} s={23} lines={[
        {at: 'ml', t: md('`assigny` is written like `assignx`; the body is an `ifstat`: two assignments, one test.')},
        {at: 's4', d: 90, t: md(`The states from \`${pair(states[0])}\`: ${V.p4.gcdTrace.map(p => '`' + pair(p) + '`').join(' ')}. Checked against Euclid's algorithm for every pair 1 ≤ a, b ≤ 40.`)},
      ]} />
      {/* the bandsaw table */}
      <div style={{position: 'absolute', left: 1140, top: 250, width: 680, height: 300, opacity: tableO, borderRadius: 14, background: 'linear-gradient(180deg,#26364c,#1a2738)', border: `2px solid ${rgba(C.steel, 0.4)}`}} />
      <Lab x={1150} y={214} s={20} c={C.dim} o={tableO}>bandsaw table, lengths to scale</Lab>
      {[0, 1].map(b => {
        const L = cur[b];
        return <React.Fragment key={b}>
          <div style={{position: 'absolute', left: BX, top: BY[b], width: L * U, height: BH, opacity: tableO, borderRadius: 6, background: 'linear-gradient(180deg,#dfe7f0,#8796aa)', border: '2px solid #56657a', display: 'flex', alignItems: 'center', paddingLeft: 12, boxSizing: 'border-box', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: '#0a1422'}}>{L}</div>
          <Lab x={BX - 36} y={BY[b] + 10} s={24} mono c={C.dim} o={tableO}>{b ? 'y' : 'x'}</Lab>
        </React.Fragment>;
      })}
      {/* offcuts: each drops into the bin after its cut */}
      {evF.map((f, i) => {
        if (S.f < f + 14) return null;
        const b = states[i][0] !== states[i + 1][0] ? 0 : 1;
        const from = states[i + 1][b], len = states[i][b] - from;
        const t = clamp01((S.f - f - 14) / 22);
        const x = BX + from * U + t * 30, y = lerp(BY[b], 640, t * t);
        const o = t < 1 ? 1 : 0.85;
        return <div key={i} style={{position: 'absolute', left: t < 1 ? x : 1520 + (i % 2) * 30, top: t < 1 ? y : 672 - i * 24, width: len * U, height: 24, opacity: o, transform: `rotate(${t < 1 ? t * 14 : (i % 2 ? 2 : -2)}deg)`, borderRadius: 4, background: 'linear-gradient(180deg,#b9c5d4,#6f7f93)', border: '1.5px solid #56657a', fontFamily: MONO, fontSize: 18, fontWeight: 800, color: '#0a1422', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{len}</div>;
      })}
      {/* the bin */}
      <div style={{position: 'absolute', left: 1500, top: 620, width: 300, height: 90, opacity: tableO, borderRadius: '0 0 16px 16px', border: `3px solid ${C.steelD}`, borderTop: 'none', background: rgba(C.panel, 0.6)}} />
      <Lab x={1500} y={716} w={300} center s={19} c={C.dim} o={tableO}>offcuts</Lab>
      {/* the saw blade */}
      {active ? <div style={{position: 'absolute', left: sawX - 7, top: sawY - 70 + down * 50, width: 14, height: 130, opacity: tableO, borderRadius: 4, background: `repeating-linear-gradient(180deg, ${C.steelL} 0 8px, #8796aa 8px 12px)`, boxShadow: `0 0 18px ${rgba(C.gold, down > 0.7 ? 0.6 : 0)}`}} /> : null}
      {k >= 4 ? <Lab x={BX} y={BY[1] + 70} s={22} c={C.green} wt={800} o={lin(S, evF[3] + 14, 10)}>equal at 6: the saw stops</Lab> : null}
      {/* the state readout under the table */}
      <div style={{position: 'absolute', left: 1140, top: 790, width: 680, opacity: tableO, display: 'flex', gap: 14, flexWrap: 'wrap', fontFamily: MONO, fontSize: 26, fontWeight: 700}}>
        {states.map((s, i) => <span key={i} style={{opacity: i === 0 || done(i - 1) ? 1 : 0, color: i === k ? C.gold : C.steelL}}>{pair(s)}</span>)}
      </div>
      <Lab x={1140} y={752} s={19} c={C.dim} o={tableO}>state after each pass</Lab>
      <Illus x={1600} y={214} o={tableO} t="bandsaw: illustration" />
    </>
  );
};

// ================================================================ S0407 P4-W4: grow the square past x
// the 17 unit squares, an irregular strip
const STRIP17: [number, number][] = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [8, 1], [7, 1], [9, 1]];
export const S0407: React.FC = () => {
  const S = useS();
  const sp = typeIn(S, LST.isqrt_pseudo, 16, 44);
  const sm = typeIn(S, LST.isqrt, 50, 110);
  const ys = V.p4.isqrtYs;               // 1, 2, 3, 4, 5
  const x = V.p4.isqrt[0].in[0];          // 17
  // y on the blank: 1..4 between rep and climb; 5 at climb; back to 4 at back
  const r0 = S.at('rep', 10), c0 = S.at('climb');
  let y = 0;
  if (S.on('back', 6)) y = V.p4.isqrt[0].out[1];
  else if (S.on('climb')) y = ys[ys.length - 1];
  else if (S.f >= r0) y = ys[Math.min(ys.length - 2, Math.floor((S.f - r0) / Math.max(1, (c0 - r0) / (ys.length - 1))))];
  const U = 46, GX = 1250, GY = 420;
  const tile = 26;
  const devO = lin(S, 0, 14, 30);
  const tagO = lin(S, 'type', 10);
  const filled = S.on('ann', 6);
  const qMark = <span style={{display: 'inline-block', width: 22, height: 24, verticalAlign: 'middle', borderRadius: 4, border: `2px dashed ${C.dim}`, color: C.dim, textAlign: 'center', lineHeight: '22px', fontSize: 16}}>{S.on('dummy') ? '' : '?'}</span>;
  return (
    <>
      <QStrip k={4} card={2} cards={2} text={STRIP4[1]} />
      <Lab x={100} y={200} s={20} c={C.dim}>pseudocode, state <span style={{fontFamily: MONO}}>(x, y)</span>, with <span style={{fontFamily: MONO}}>x ≥ 0</span></Lab>
      <Listing x={100} y={232} w={1010} s={20} code={LST.isqrt_pseudo} lang="plain" show={sp} />
      <Listing x={100} y={362} w={1010} s={19} code={LST.isqrt} show={sm} />
      {/* the type tag on the first code line */}
      {tagO > 0 ? <div style={{position: 'absolute', left: 660, top: 372, opacity: tagO, padding: '2px 10px', borderRadius: 8, background: filled ? rgba(C.green, 0.15) : '#1b2738', border: `2px solid ${filled ? C.green : C.steelD}`, fontFamily: MONO, fontSize: 19, color: filled ? C.text : C.dim, whiteSpace: 'nowrap'}}>
        {filled ? 'int * int -> int * int' : <>int * {qMark} -&gt; int * int</>}
      </div> : null}
      <Pane x={100} y={530} w={1010} s={20} lines={paneLines(LST.pane_isqrt, ['back', 'back', 'back'], [30, 60, 84])} />
      <Why x={100} y={694} w={1010} s={22} lines={[
        {at: 'back', d: 100, t: md(`Checked for every \`0 ≤ x ≤ 200\`: y² ≤ x < (y + 1)².`)},
        {at: 'type', t: md('The starting `y` is never read, so its type is left open; and `val isqrt = seq …` is an application, so the value restriction won\'t make it polymorphic.')},
        {at: 'dummy', t: md('Without the annotation, SML/NJ gives the open type a dummy type, and `isqrt (17, 0)` is rejected. (`gcd` reads both parts of the state, so it needs none.)')},
      ]} />
      {/* the 17 unit squares */}
      <Lab x={1190} y={214} s={20} c={C.dim} o={devO}>x = {x}: {x} unit squares</Lab>
      {STRIP17.map(([cx, cy], i) => <div key={i} style={{position: 'absolute', left: 1190 + cx * (tile + 4) + (cy ? 15 : 0), top: 254 + cy * (tile + 4), width: tile, height: tile, opacity: devO, borderRadius: 3, background: rgba(C.blue, 0.55), border: `1.5px solid ${C.blue}`}} />)}
      {/* the square blank: y × y, laid over the count; cells past 17 are overhang */}
      {y > 0 ? <div style={{position: 'absolute', left: GX, top: GY, width: y * U, height: y * U, opacity: devO}}>
        {Array.from({length: y * y}, (_, i) => {
          const over = i >= x;
          return <div key={i} style={{position: 'absolute', left: (i % y) * U, top: Math.floor(i / y) * U, width: U - 3, height: U - 3, borderRadius: 4, background: over ? rgba(C.red, 0.45) : 'linear-gradient(180deg,#c9d3df,#7d8ca0)', border: `1.5px solid ${over ? C.red : '#56657a'}`}} />;
        })}
      </div> : null}
      {y > 0 ? <Lab x={GX + 260} y={GY + 6} s={26} c={C.text} o={devO}>
        <span style={{fontFamily: MONO, fontWeight: 800}}>y = {y}</span>
        <div style={{fontFamily: MONO, fontSize: 24, marginTop: 8, color: y * y > x ? C.red : C.steelL}}>{y * y} {y * y > x ? '>' : '≤'} {x}</div>
        <div style={{fontSize: 20, marginTop: 6, color: y * y > x ? C.red : C.green, fontWeight: 800}}>{y * y > x ? `overhang ${y * y - x}: stop, step back` : S.on('back', 6) ? 'fits: the answer' : 'fits: go on'}</div>
      </Lab> : null}
      <Illus x={1190} y={680} o={devO} t="square blank: illustration" />
      <Banner at="ann" d={30} s={28}>Two loops, built only from functions on states, and they compute the right answers.</Banner>
    </>
  );
};
void FONT; void Pane; void ez;
