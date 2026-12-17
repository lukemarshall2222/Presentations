// Chapters 4–5: Problem 3 (kept by every pass) and Problem 4 (the exit).
import React from 'react';
import {mirror} from '@remotion/effects/mirror';
import {colorKey} from '@remotion/effects/color-key';
import {halftone} from '@remotion/effects/halftone';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {L, QScene, QStrip, Answer, Wrong, Takeaway, Rows, Lab, Mono, Illus, Fx, ez, lerp, clamp01} from '../series';
import {Clip, Keys, Key, Floor, VLine, Caret, MN, Env, ENV_POS, Pips, PipState, geo, kL, kC, kH, kR, KeySpec, swapPos} from '../motifs';
import {RUN, SORTED, SELF, COPY} from '../model';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c, padding: '0 0.08em'}}>{t}</span>;
const Q3 = <>Show one pass of the body keeps the invariant: assume it and {m('k ≤ n')} at the top; two cases</>;
const Q4 = <>Show the invariant and the failed guard give all four parts of the postcondition</>;
const FINAL = RUN.arr.map(x => x.v); // 2 1 3 4 4 7 8 9
const tintOf = (j: number) => (j <= RUN.i ? {t: 1} : {a: 1});

// ================================================================ S0401 P3-Q (a hairline splits the card)
const Split: React.FC = () => {
  const S = useS();
  const p = S.on('two') ? ez(S, 'two', 22) : 0;
  return p <= 0 ? null : <div style={{position: 'absolute', left: '50%', top: 70, width: 3, height: `calc((100% - 90px) * ${p})`, background: rgba(C.copper, 0.8), borderRadius: 2}} />;
};
export const S0401: React.FC = () => (
  <>
    <QScene k={3} n={6} text={[
      'Show that one pass of the body keeps the invariant: assume the invariant and ', {t: 'k ≤ n', mono: true}, ' at the top, and show the invariant holds again after ', {t: 'k = k + 1', mono: true}, '. There are ', {t: 'two cases', c: C.copper, at: 'two', b: true}, '.',
    ]}><Split /></QScene>
    <Clip ticks={[1, 0, 0, 0]} />
  </>
);

// ================================================================ S0402 P3-W1: case A[k] ≥ v (the zipper)
export const S0402: React.FC = () => {
  const S = useS();
  const G = geo(200, 700, 90, 18, 38, 28);
  const vals = [1, 3, 6, 5, 8, 7, 2, 9];
  const zp = S.on('reach') ? ez(S, 'reach', 26) : 0;
  const firm = S.on('kept') ? ez(S, 'kept', 14) : 0;
  const keys: KeySpec[] = vals.map((v, j) => ({v, pos: j, t: j <= 1 ? 1 : 0, a: j >= 2 && j <= 4 ? 1 : j === 5 ? clamp01((zp - 0.6) / 0.4) : 0, g: j >= 5 ? (j === 5 ? 1 - clamp01((zp - 0.6) / 0.4) : 1) : 0}));
  // zipper teeth from the start of amber to the slider; open teeth beyond it
  const zx0 = kL(G, 2), slide = kR(G, 5) - kR(G, 4);
  const sx = kR(G, 4) + zp * slide, zy = G.floor + 10;
  const teeth: React.ReactNode[] = [];
  for (let x = zx0, j = 0; x < kR(G, 7); x += 14, j++) {
    const closed = x < sx;
    const off = closed ? 0 : 6 + Math.min(10, (x - sx) / 12);
    teeth.push(<div key={'a' + j} style={{position: 'absolute', left: x, top: zy - off + (j % 2 ? 6 : 0), width: 10, height: 10, borderRadius: 2, background: closed ? C.amber : rgba(C.dim, 0.6)}} />);
  }
  const top = G.floor - kH(G, 9) - 20;
  return (
    <>
      <QStrip k={3} n={6} text={Q3} shrink />
      <Floor G={G} n={8} />
      <Keys G={G} keys={keys} />
      <VLine G={G} n={8} v={4} />
      {teeth}
      <div style={{position: 'absolute', left: sx - 12, top: zy - 8, width: 24, height: 32, borderRadius: 6, background: C.gold, boxShadow: '0 4px 10px rgba(0,0,0,0.5)'}} />
      <Caret G={G} pos={1} which="i" dy={34} />
      <Caret G={G} pos={5 + zp} which="k" dy={34} />
      <div style={{position: 'absolute', left: kL(G, 2) - 8, top: top, width: kR(G, 5 + zp) - kL(G, 2) + 16, height: G.floor - top + 4, borderRadius: 12, border: `3px ${firm > 0.5 ? 'solid' : 'dashed'} ${rgba(C.amber, 0.4 + 0.6 * firm)}`}} />
      <Lab x={kL(G, 0)} y={G.floor + 120} s={24} c={C.dim}>close-up at the boundary, three keys either side</Lab>
      <Illus x={kL(G, 0) + 560} y={G.floor + 124} />
      <Rows x={1180} y={232} w={640} s={28} gap={18} rows={[
        {at: 'c1', t: <>{m('A[k] ≥ v')}: no swap, only {m('k = k + 1')}</>},
        {at: 'reach', t: <>amber gains one cell, {m('A[k]')}, which is {m('≥ v')}: the amber claim holds</>},
        {at: 'bound', t: <>{m('k ≤ n', C.dim)} before, so the new {m('k ≤ n+1', C.dim)}; {m('i', C.dim)} unchanged; nothing moved</>, c: C.dim},
        {at: 'kept', t: <>Invariant kept.</>, c: C.green},
      ]} />
      <Env />
      <Clip ticks={[1, 0, 0, 0]} />
    </>
  );
};

// ================================================================ S0403 P3-W2: case A[k] < v (leapfrog)
export const S0403: React.FC = () => {
  const S = useS();
  const G = geo(150, 720, 84, 16, 38, 28);
  const vals = [1, 3, 6, 5, 8, 2, 9];
  const lp = S.on('send') ? ez(S, 'send', 34, 6) : 0;
  const into = S.on('into') ? ez(S, 'into', 14) : 0;
  const far = S.on('far') ? ez(S, 'far', 14) : 0;
  const keys: KeySpec[] = vals.map((v, j) => {
    if (j === 5) return {v, pos: lerp(5, 2, lp), lift: Math.sin(Math.PI * lp) * 380, g: 1 - into, t: into};
    if (j === 2) return {v, pos: lerp(2, 5, lp), a: lp > 0 && far < 1 ? 1 - Math.min(1, lp * 2) * 0.7 * (1 - far) : 1, g: lp > 0.5 ? 1 - far : 0};
    return {v, pos: j, t: j <= 1 ? 1 : 0, a: j >= 3 && j <= 4 ? 1 : 0, g: j === 6 ? 1 : 0};
  });
  const pulse = S.on('same') ? Math.sin(Math.PI * S.lin('same', 30)) : 0;
  const top = G.floor - kH(G, 9) - 24;
  return (
    <>
      <QStrip k={3} n={6} text={Q3} />
      <Floor G={G} n={7} />
      <Keys G={G} keys={keys} />
      <VLine G={G} n={7} v={4} />
      <Caret G={G} pos={1 + into} which="i" />
      <Caret G={G} pos={5 + far} which="k" />
      {pulse > 0 ? <div style={{position: 'absolute', left: G.x0 - 14, top, width: kR(G, 7) - G.x0 + 28, height: G.floor - top + 8, borderRadius: 14, border: `3px dashed ${rgba(C.text, 0.85)}`, opacity: pulse}} /> : null}
      <Lab x={kL(G, 0)} y={G.floor + 100} s={24} c={C.dim}>close-up: the short key leapfrogs the amber block</Lab>
      <Illus x={kL(G, 0) + 560} y={G.floor + 104} />
      <Rows x={960} y={226} w={860} s={27} gap={14} rows={[
        {at: 'send', t: <>swap: {m('A[k]', C.teal)} ({m('< v')}) goes to {m('i+1')}; the old {m('A[i+1]', C.amber)} ({m('≥ v')}) goes to {m('k')}</>},
        {at: 'into', t: <>{m('i = i + 1')}: teal is {m('A[m..i]')}, all {m('< v')}</>},
        {at: 'far', t: <>{m('k = k + 1')}: amber is {m('A[i+1..k−1]')}, all {m('≥ v')}</>},
        {at: 'same', t: <>new {m('i+1', C.dim)} ≤ new {m('k', C.dim)}; a swap of two cells in {m('m..n', C.dim)} keeps the values</>, c: C.dim},
      ]} />
      <Answer x={960} y={530} w={520} at="same" d={20} s={28}>the small value joins the left; the first big value moves to the back of the big region</Answer>
      <Takeaway at="tk" s={29}>The swap trades the big region's first cell for the small value, so both claims survive.</Takeaway>
      <Env />
      <Clip ticks={[1, 0, 0, 0]} />
    </>
  );
};

// ================================================================ S0404 P3-W3: the self-swap (mirror)
export const S0404: React.FC = () => {
  const S = useS();
  const G = geo(520, 720, 110, 26, 40, 30);
  const vals = SELF.passes[0].arr.map(x => x.v); // 1 2 7 8: self-swaps leave it as it is
  const mp = S.on('self') ? clamp01(S.lin('self', 36, 4)) : 0;
  const first = S.on('self', 40) ? 1 : 0;
  const blink = S.on('two') ? Math.sin(Math.PI * S.lin('two', 16)) : 0;
  const second = S.on('two', 16) ? 1 : 0;
  const keys: KeySpec[] = vals.map((v, j) => ({v, pos: j, t: (j === 0 && first) || (j === 1 && second) ? 1 : 0, g: j === 0 ? 1 - first : j === 1 ? 1 - second : 1, o: j === 0 ? 0 : j === 1 ? 1 - 0.6 * blink : 1}));
  const k0 = keys[0];
  const pad = 16, bx = kL(G, 0) - pad, h0 = kH(G, vals[0]), by = G.floor - h0 - pad;
  const Gm = geo(pad, h0 + pad, G.kw, G.gap, G.unit, G.base);
  const iPos = -1 + first + second, kPos = first + second;
  return (
    <>
      <QStrip k={3} n={6} text={Q3} />
      <Floor G={G} n={4} />
      <Keys G={G} keys={keys} />
      <Fx x={bx} y={by} w={G.kw + 2 * pad} h={h0 + pad + 4} on={mp > 0 && mp < 1} effects={[mirror({direction: 'horizontal', position: 1 - 0.5 * Math.sin(Math.PI * mp)})]}>
        <Key G={Gm} k={{...k0, o: 1, pos: 0}} />
      </Fx>
      {mp > 0 && mp < 1 ? <div style={{position: 'absolute', left: kC(G, 0) - 1.5, top: by - 30, width: 3, height: h0 + 50, borderLeft: `3px dashed ${rgba(C.gold, Math.sin(Math.PI * mp))}`}} /> : null}
      <VLine G={G} n={4} v={5} />
      <Caret G={G} pos={iPos} which="i" />
      <Caret G={G} pos={kPos} which="k" />
      <Lab x={kC(G, kPos) - 80} y={G.floor - kH(G, 8) - 64} w={160} center s={26} c={C.slate} o={S.lin('corner', 10) * (1 - second)}>i+1 = k</Lab>
      <Rows x={1200} y={232} w={620} s={28} gap={18} rows={[
        {at: 'corner', t: <>big region empty: {m('i+1 = k')}</>},
        {at: 'self', t: <>the swap exchanges {m('A[k]')} with itself: nothing changes</>},
        {at: 'self', d: 60, t: <>case two still holds: {m('i')} and {m('k')} move up, the small value joins teal</>, c: C.slate},
        {at: 'two', t: <>{m('1 2 7 8')}, {m('v = 5')}: two self-swaps, then two leaves</>, c: C.slate},
      ]} />
      <Takeaway at="tk" s={29}>A swap with itself is harmless: the argument never needed the two positions to differ.</Takeaway>
      <Env />
      <Clip ticks={[1, 0, 0, 0]} />
    </>
  );
};

// ================================================================ S0501 P4-Q (four empty pips)
const QPips: React.FC = () => {
  const S = useS();
  const p = S.on('all') ? ez(S, 'all', 14) : 0;
  return p <= 0 ? null : <div style={{position: 'relative', height: 50, marginTop: 24, opacity: p}}><Pips x={0} y={6} st={['empty', 'empty', 'empty', 'empty']} /></div>;
};
export const S0501: React.FC = () => (
  <>
    <QScene k={4} n={6} text={[
      'When the loop stops, show that the invariant and the failed guard give the postcondition. Include the requirement that the values are the original ones, reordered, which a picture of the invariant does not show.',
    ]}><QPips /></QScene>
    <Clip ticks={[1, 0, 0, 0]} />
  </>
);

// ================================================================ S0502 P4-W1: k = n+1 (colorKey)
const SLIVER = '#7c869e';
export const S0502: React.FC = () => {
  const S = useS();
  const FX = {x: 220, y: 230, w: 900, h: 520};
  const Gp = geo(300, 640, 76, 16, 34, 26);
  const G = geo(Gp.x0 - FX.x, Gp.floor - FX.y, 76, 16, 34, 26);
  const kp = S.on('empty') ? clamp01(S.lin('empty', 26, 4)) : 0;
  const keyed = kp >= 1;
  const keys: KeySpec[] = FINAL.map((v, j) => ({v, pos: j, ...tintOf(j)}));
  const pip = (k: string) => S.on(k) ? 'green' as PipState : 'empty' as PipState;
  const fills = (k: string) => S.on(k) ? S.lin(k, 12) : 0;
  return (
    <>
      <QStrip k={4} n={6} text={Q4} shrink />
      <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} on={kp > 0 && !keyed} effects={[colorKey({keyColor: SLIVER, similarity: 0.13 * kp, smoothness: 0.03, spillSuppression: 0})]}>
        <Floor G={G} n={8} />
        <Keys G={G} keys={keys} />
        {keyed ? null : <>
          <div style={{position: 'absolute', left: kR(G, 8) + 4, top: G.floor - 120, width: 14, height: 124, background: SLIVER, borderRadius: 3}} />
          {[0, 1, 2, 3, 4, 5].map(j => <div key={j} style={{position: 'absolute', left: kL(G, 0) + j * 130 + 20, top: G.floor + 8, width: 60, height: 8, background: SLIVER, borderRadius: 3, transform: 'skewX(-30deg)'}} />)}
        </>}
      </Fx>
      <Lab x={kR(Gp, 8) + 30} y={Gp.floor - 110} s={24} c={C.dim} o={1 - kp}>{m('A[k..n]', C.dim)}: nothing left</Lab>
      <VLine G={Gp} n={8} v={4} />
      <MN G={Gp} n={8} y={Gp.floor - kH(Gp, 9) - 50} />
      <Caret G={Gp} pos={RUN.i} which="i" />
      <Caret G={Gp} pos={8} which="k" />
      <Rows x={1180} y={232} w={640} s={27} gap={16} rows={[
        {at: 'fail', t: <>guard false: {m('k > n')}; invariant: {m('k ≤ n+1')}; so <b>{m('k = n+1', C.text)}</b></>},
        {at: 'after', t: <>amber {m('A[i+1..k−1]')} is {m('A[i+1..n]')}: all {m('≥ v')}</>},
        {at: 'most', t: <>teal {m('A[m..i]')}: all {m('< v')}, so {m('≤ v')}</>},
        {at: 'between', t: <>{m('m ≤ i+1 ≤ n+1')} ⇒ {m('m−1 ≤ i ≤ n')}</>},
      ]} />
      <Pips x={1180} y={640} st={[pip('between'), pip('most'), pip('after'), 'empty']} fill={[fills('between'), fills('most'), fills('after'), 0]} />
      <Env />
      <Clip ticks={[1, 0, 0, 0]} />
    </>
  );
};

// ================================================================ S0503 P4-W2: what a picture can't show (halftone)
export const S0503: React.FC = () => {
  const S = useS();
  const hp = S.on('draw') ? ez(S, 'draw', 24) : 0;
  const lift = S.on('every') ? ez(S, 'every', 20) : 0;
  const ht = hp * (1 - lift);
  const two = S.on('lost') ? ez(S, 'lost', 22) : 0;
  const BOX = {w: 640, h: 380};
  const G = geo(20, 340, 64, 12, 30, 24);
  const FAKE = [2, 2, 3, 4, 4, 7, 8, 9];
  const Print: React.FC<{vals: number[]; x: number; y: number; o: number}> = ({vals, x, y, o}) => {
    const keys: KeySpec[] = vals.map((v, j) => ({v, pos: j, ...tintOf(j)}));
    const body = <><Floor G={G} n={8} pad={10} /><Keys G={G} keys={keys} /></>;
    // the printed version: solid region colours, so the dot screen reads strongly
    const solid = vals.map((v, j) => <div key={j} style={{position: 'absolute', left: kL(G, j), top: G.floor - kH(G, v), width: G.kw, height: kH(G, v), background: j <= RUN.i ? C.teal : C.amber, borderRadius: '10px 10px 4px 4px'}}><div style={{textAlign: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.bg, paddingTop: 4}}>{v}</div></div>);
    return (
      <>
        <Fx x={x} y={y} w={BOX.w} h={BOX.h} o={o * (1 - ht)} on={false} effects={[]}>{body}</Fx>
        <Fx x={x} y={y} w={BOX.w} h={BOX.h} o={o * ht} effects={[halftone({colorMode: 'source', dotSize: 15, dotSpacing: 13, shape: 'circle'})]}>{solid}</Fx>
      </>
    );
  };
  return (
    <>
      <QStrip k={4} n={6} text={Q4} />
      <Rows x={L.left} y={226} w={1700} s={29} gap={12} rows={[
        {at: 'fourth', t: <>Part four, {m('A[m..n]')} a permutation of {m('A₀[m..n]')}, is the one a picture can't carry.</>},
        {at: 'draw', d: 30, t: <>The picture shows <b>where</b> the small and big values are, not <b>which</b> values they are.</>, c: C.slate},
        {at: 'every', t: <>So it must come from the invariant's last clause, shown for every pass.</>, c: C.green},
      ]} />
      <Print vals={FINAL} x={160} y={400} o={1} />
      <Lab x={180} y={760} s={26} c={C.slate}>the real result</Lab>
      {two > 0 ? <>
        <div style={{position: 'absolute', left: 0, top: 0, opacity: two, transform: `translateX(${(1 - two) * 120}px)`}}>
          <Print vals={FAKE} x={860} y={400} o={1} />
        </div>
        <Lab x={880} y={760} s={26} c={C.slate} o={two}>a 1 lost, a 2 copied twice</Lab>
        <Illus x={1220} y={764} o={two} />
      </> : null}
      <Env />
      <Clip ticks={[1, 0, 0, 0]} />
    </>
  );
};

// ================================================================ S0504 P4-W3: why it's a permutation (fingerprint strip; pixelDissolve)
const Ridges: React.FC<{x: number; y: number; vals: number[]; w?: number; o?: number; missing?: number[]; extra?: number[]; label?: string}> = ({x, y, vals, w = 84, o = 1, missing = [], extra = [], label}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, color: C.text}}>
    <div style={{position: 'absolute', left: -12, top: -8, width: vals.length * w + 8, height: 92, borderRadius: 10, background: rgba(C.panel2, 0.9), border: `2px solid ${rgba(C.slate, 0.4)}`}} />
    {vals.map((v, j) => {
      const miss = missing.includes(j), ex = extra.includes(j);
      const c = miss ? C.red : ex ? C.red : C.slate;
      return (
        <div key={j} style={{position: 'absolute', left: j * w, top: 0, width: w - 12, height: 76}}>
          <div style={{position: 'absolute', left: (w - 12) / 2 - 7, bottom: 32, width: 14, height: 8 + v * 4, borderRadius: 4, background: miss ? 'transparent' : rgba(c, 0.8), border: miss ? `2px dashed ${C.red}` : undefined, boxSizing: 'border-box'}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: miss || ex ? C.red : C.text}}>{v}</div>
        </div>
      );
    })}
    {label ? <div style={{position: 'absolute', left: -12, top: -44, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>{label}</div> : null}
  </div>
);
export const S0504: React.FC = () => {
  const S = useS();
  const Gp = geo(380, 620, 70, 14, 30, 24);
  const out = S.on('copy') ? ez(S, 'copy', 16) : 0;
  const demo = S.on('copy', 10) ? ez(S, 'copy', 16, 10) : 0;
  const env = S.on('check') ? ez(S, 'check', 26, 6) : 0;
  const strip = S.on('check', 30) ? ez(S, 'check', 16, 30) : 0;
  const sw = S.on('keep') ? ez(S, 'keep', 22, 8) : 0;
  const keys: KeySpec[] = FINAL.map((v, j) => {
    const base = {v, ...tintOf(j)};
    if (j === 0) { const p = swapPos(0, 1, sw); return {...base, ...p, t: 1}; }
    if (j === 1) { const p = swapPos(1, 0, sw); return {...base, pos: p.pos, lift: 0, t: 1}; }
    return {...base, pos: j};
  });
  const guards = S.on('outside') ? ez(S, 'outside', 14) : 0;
  const swapCode = 'int t = A[i + 1]; A[i + 1] = A[k]; A[k] = t;';
  const copyCode = 'A[i + 1] = A[k];';
  // the copy demo: 7 2 with v = 4 becomes 2 2
  const Gd = geo(420, 600, 110, 30, 34, 26);
  const dis = S.on('writes') ? clamp01(S.lin('writes', 30, 4)) : 0;
  const newTwo = S.on('writes', 18) ? ez(S, 'writes', 20, 18) : 0;
  const pipsMain: PipState[] = ['green', 'green', 'green', S.on('fourth') ? 'green' : 'empty'];
  return (
    <>
      <QStrip k={4} n={6} text={Q4} />
      <div style={{position: 'absolute', left: L.left, top: 206, display: 'flex', alignItems: 'center', gap: 18}}>
        <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: out < 0.5 ? C.text : C.red, background: rgba(out < 0.5 ? C.gold : C.red, 0.12), border: `2px solid ${rgba(out < 0.5 ? C.gold : C.red, 0.6)}`, borderRadius: 10, padding: '4px 16px'}}>{out < 0.5 ? swapCode : copyCode}</span>
        <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>{out < 0.5 ? 'the only statements that change A' : 'a body that copies instead'}</span>
      </div>
      {/* the real loop */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - out}}>
        <Floor G={Gp} n={8} />
        <Keys G={Gp} keys={keys} />
        {guards > 0 ? <>
          <Key G={Gp} k={{v: 6, pos: -1, o: 0.35 * guards, g: 1}} />
          <Key G={Gp} k={{v: 5, pos: 8, o: 0.35 * guards, g: 1}} />
          <Lab x={kL(Gp, -1) - 40} y={Gp.floor + 12} s={24} c={C.dim} o={guards}>outside</Lab>
          <Lab x={kL(Gp, 8) - 10} y={Gp.floor + 12} s={24} c={C.dim} o={guards}>outside</Lab>
        </> : null}
        <MN G={Gp} n={8} y={Gp.floor - kH(Gp, 9) - 44} />
        <Ridges x={kL(Gp, 0)} y={716} vals={SORTED} o={strip} label="fingerprint: the values of A₀, sorted" />
      </div>
      {env > 0 && strip < 1 ? <Env x={lerp(ENV_POS.x, kL(Gp, 3), env)} y={lerp(ENV_POS.y, 720, env)} s={lerp(0.75, 1.6, env)} o={1 - strip} /> : null}
      {/* the copy demo */}
      {demo > 0 ? <div style={{position: 'absolute', inset: 0, opacity: demo}}>
        <Floor G={Gd} n={2} />
        <Fx x={kL(Gd, 0) - 10} y={Gd.floor - kH(Gd, 7) - 10} w={Gd.kw + 20} h={kH(Gd, 7) + 10} on={dis > 0 && dis < 1} o={1 - (dis >= 1 ? 1 : 0)} effects={[pixelDissolve({progress: dis, columns: 10, rows: 24, seed: 3, feather: 0.1})]}>
          <Key G={geo(10, kH(Gd, 7) + 10, Gd.kw, Gd.gap, Gd.unit, Gd.base)} k={{v: 7, pos: 0, g: 0}} />
        </Fx>
        {newTwo > 0 ? <Key G={Gd} k={{v: 2, pos: 0, t: 1, rise: newTwo, red: 0}} /> : null}
        <Key G={Gd} k={{v: 2, pos: 1, t: S.on('writes') ? 0 : 0}} />
        <VLine G={Gd} n={2} v={4} />
        <Mono x={kR(Gd, 2) + 40} y={Gd.floor - 60} s={28} c={C.dim} o={newTwo}>{`returns i = ${COPY.i}`}</Mono>
        <Ridges x={kL(Gd, 0)} y={706} w={140} vals={newTwo > 0.5 ? [...COPY.A, 7] : [2, 7]} missing={newTwo > 0.5 ? [2] : []} extra={newTwo > 0.5 ? [1] : []} label="fingerprint after" />
        <Lab x={kL(Gd, 0) + 460} y={706} s={26} c={C.red} o={newTwo}>the 7's ridge is gone; 2 appears twice</Lab>
        <Pips x={kL(Gd, 0) + 460} y={760} st={['green', 'green', 'green', newTwo > 0.5 ? 'red' : 'empty']} label={false} />
        <Lab x={kL(Gd, 0) + 460 + 210} y={762} s={24} c={C.dim}>copy version</Lab>
      </div> : null}
      <Wrong x={980} y={480} at="gone" reason="the 7 is gone: not the same values" />
      <Rows x={1180} y={286} w={640} s={27} gap={14} rows={[
        {at: 'keep', t: <>a swap keeps every value, the same number of times</>},
        {at: 'outside', t: <>both positions lie in {m('m..n')}: outside is never touched</>},
      ]} />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - out}}>
        <Answer x={1180} y={470} w={640} at="fourth" s={28}>swaps only, inside {m('m..n', C.text)} ⇒ same values, outside untouched</Answer>
        <Pips x={1180} y={660} st={pipsMain} fill={[1, 1, 1, S.on('fourth') ? S.lin('fourth', 12) : 0]} label={false} />
      </div>
      <Takeaway at="tk" s={27}>The coloured picture is a reminder, not a proof: the “same values” clause must be checked on its own.</Takeaway>
      <Clip ticks={[1, S.lin('fourth', 16), S.lin('fourth', 16, 4), 0]} />
    </>
  );
};
