// Chapters 2–3: Problem 1 (pre- and postcondition) and Problem 2 (the loop).
import React from 'react';
import {shine} from '@remotion/effects/shine';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {L, QScene, QStrip, Answer, Wrong, Takeaway, Listing, Rows, Lab, Mono, Illus, Fx, ez, lerp, clamp01, typedN} from '../series';
import {Clip, Keys, Floor, VLine, Caret, MN, Env, ENV_POS, geo, kL, kC, kH, kR, KeySpec, swapPos, HATCH} from '../motifs';
import {RUN, RUN_IN, RUN_V, FILL} from '../model';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c, padding: '0 0.08em'}}>{t}</span>;
const Q1 = <>Precondition and postcondition for {m('partition')}, in terms of {m('A, m, n, v, i')}</>;
const Q2 = <>Write the body of {m('partition')}: starting values of {m('i')} and {m('k')}, the guard, the body; return {m('i')}</>;
export const CODE = `int partition(int m, int n, int v) {
  int i = m - 1, k = m;
  while (k <= n) {
    if (A[k] < v) {
      int t = A[i + 1]; A[i + 1] = A[k]; A[k] = t;
      i = i + 1;
    }
    k = k + 1;
  }
  return i;
}`;

// ================================================================ S0201 P1-Q
export const S0201: React.FC = () => (
  <>
    <QScene k={1} n={6} text={[
      'Say exactly what ', {t: 'partition', mono: true}, ' ', {t: 'needs', c: C.slate, at: 'needs', u: true}, ' and what it ', {t: 'promises', c: C.green, at: 'promises', u: true},
      ': write a precondition for the start of its body and a postcondition for its end. They should mention ', {t: 'A', mono: true}, ', ', {t: 'm', mono: true}, ', ', {t: 'n', mono: true}, ', ', {t: 'v', mono: true}, ' and ', {t: 'i', mono: true}, '.',
    ]} />
    <Clip />
  </>
);

// ================================================================ S0202 P1-W1: the precondition (the A₀ manifest)
export const S0202: React.FC = () => {
  const S = useS();
  const G = geo(160, 860, 60, 14, 32, 24);
  const ast = '{ m ≤ n+1  and  A[m..n] = A₀[m..n] }';
  const nA = typedN(S, ast.length, S.at('pre', 6), S.at('pre', 50));
  const lineAt = (j: number) => S.at('name', 16 + j * 7);
  const keys: KeySpec[] = RUN_IN.map((v, j) => {
    const g = S.f >= lineAt(j) ? Math.max(0, 1 - (S.f - lineAt(j)) / 14) : 0;
    return {v, pos: j, glow: C.gold, glowP: g, rise: S.sp('pre', 6 + j * 2)};
  });
  // the manifest: slides out, ticks a line per key, then folds and tucks into the corner as the A₀ envelope
  const mx = 880, my = 470, mw = 260;
  const out = S.on('name') ? ez(S, 'name', 18) : 0;
  const fold = S.on('so') ? ez(S, 'so', 14) : 0;
  const fly = S.on('so') ? ez(S, 'so', 22, 14) : 0;
  return (
    <>
      <QStrip k={1} n={6} text={Q1} shrink />
      <Mono x={L.left} y={226} s={36} c={C.dim}>{ast.slice(0, nA)}</Mono>
      <Rows x={L.left} y={300} w={1500} s={28} rows={[
        {at: 'first', t: <>{m('m ≤ n+1')} allows the empty stretch, {m('m = n+1')}, and rules out a nonsensical one.</>, c: C.slate},
        {at: 'second', t: <>{m('A₀')} names the original contents, so the postcondition can talk about them.</>, c: C.slate},
      ]} />
      <Floor G={G} n={8} />
      <Keys G={G} keys={keys} />
      <MN G={G} n={8} y={G.floor - kH(G, 9) - 50} />
      {out > 0 && fly <= 0 ? (
        <div style={{position: 'absolute', left: mx, top: my, width: mw, opacity: out, transform: `translateX(${(1 - out) * -160}px) scaleY(${1 - 0.55 * fold})`, transformOrigin: '50% 0', color: C.text}}>
          <div style={{boxSizing: 'border-box', width: mw, borderRadius: 8, padding: '14px 24px 18px', background: '#ece3cf', boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}}>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#4a3a26', borderBottom: '2px solid #b9a37c', paddingBottom: 6, marginBottom: 6}}>A₀ <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600}}>the original</span></div>
            {RUN_IN.map((v, j) => {
              const on = S.f >= lineAt(j);
              return <div key={j} style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 28, lineHeight: 1.32, color: '#3b2f20', opacity: on ? 1 : 0}}><span>{`A[${j}]`}</span><span style={{fontWeight: 700}}>{v}</span><span style={{color: '#3c8a4e'}}>✓</span></div>;
            })}
          </div>
        </div>
      ) : null}
      {fly > 0 ? <Env x={lerp(mx + mw / 2 - 55, ENV_POS.x, fly)} y={lerp(my + 120, ENV_POS.y, fly)} s={lerp(2.2, 0.75, fly)} /> : null}
      <Lab x={mx} y={my - 40} s={24} c={C.dim} o={out * (1 - fold)}>a manifest of the values</Lab>
      <Clip />
    </>
  );
};

// ================================================================ S0203 P1-W2: the postcondition (communicating vessels)
export const S0203: React.FC = () => {
  const S = useS();
  const tick = (d: number) => S.on('passes', d) ? <span style={{color: C.green, fontWeight: 800, marginLeft: 16, opacity: S.lin('passes', 8, d)}}>✓</span> : null;
  const ul = S.on('c4') ? ez(S, 'c4', 18) : 0;
  const flash = S.on('rules') ? Math.sin(Math.PI * Math.min(1, S.lin('rules', 24)) * 2) ** 2 : 0;
  // the vessels: 7 2 9 4, levelling to v = 4
  const vx = 1110, vb = 760, vw = 58, vg = 34, unit = 32, base = 24;
  const lev = S.on('level') ? ez(S, 'level', 46) : 0;
  const vin = S.on('fill') ? ez(S, 'fill', 18) : 0;
  const hOf = (v: number) => base + v * unit;
  const vy4 = vb - hOf(FILL.v);
  return (
    <>
      <QStrip k={1} n={6} text={Q1} />
      <Lab x={L.left} y={212} s={26} c={C.dim} o={S.lin('four', 10)}>postcondition, four parts</Lab>
      <Rows x={L.left} y={258} w={980} s={30} gap={14} num rows={[
        {at: 'c1', t: <span style={{fontFamily: MONO, fontSize: 28}}>m−1 ≤ i ≤ n</span>},
        {at: 'c2', t: <span style={{fontFamily: MONO, fontSize: 28}}>every A[j], m ≤ j ≤ i, is ≤ v{tick(0)}</span>},
        {at: 'c3', t: <span style={{fontFamily: MONO, fontSize: 28}}>every A[j], i+1 ≤ j ≤ n, is ≥ v{tick(6)}</span>},
        {at: 'forget', t: <span style={{fontFamily: MONO, fontSize: 28, textDecoration: ul > 0 ? 'underline' : undefined, textDecorationColor: rgba(C.green, 0.8 * ul), textDecorationThickness: 4, textUnderlineOffset: 8, background: rgba(C.red, 0.3 * flash), borderRadius: 6}}>A[m..n] is a permutation of A₀[m..n]</span>},
      ]} />
      <Lab x={L.left + 40} y={520} s={26} c={C.dim} o={S.on('c4', 30) ? S.lin('c4', 10, 30) : 0}>and cells outside {m('m..n', C.dim)} are unchanged (checked in Problem 4)</Lab>
      {/* the vessels */}
      {vin > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: vin}}>
        <Lab x={vx - 20} y={300} s={26} c={C.slate}>set every cell to {m('v')}, return {m('m−1')}</Lab>
        <Illus x={vx - 20} y={344} />
        <div style={{position: 'absolute', left: vx - 18, top: vb - 6, width: 4 * vw + 3 * vg + 36, height: 26, borderRadius: 10, border: `3px solid ${rgba(C.slate, 0.7)}`, background: rgba(C.blue, 0.25)}} />
        <div style={{position: 'absolute', left: vx + 2 * vw + 1.5 * vg - 15, top: vb - 9, width: 30, height: 30, borderRadius: 15, border: `3px solid ${C.gold}`, background: C.bg, transform: `rotate(${lev * 90}deg)`}}>
          <div style={{position: 'absolute', left: 11, top: 2, width: 3, height: 20, background: C.gold}} />
        </div>
        {FILL.vals.map((v, j) => {
          const x = vx + j * (vw + vg);
          const h = hOf(lerp(v, FILL.v, lev));
          return (
            <div key={j}>
              <div style={{position: 'absolute', left: x, top: vb - hOf(9) - 20, width: vw, height: hOf(9) + 20, boxSizing: 'border-box', border: `3px solid ${rgba(C.slate, 0.7)}`, borderBottom: 'none', borderRadius: '6px 6px 0 0'}} />
              <div style={{position: 'absolute', left: x + 3, top: vb - h, width: vw - 6, height: h, background: `linear-gradient(180deg, ${rgba(C.blue, 0.75)}, ${rgba(C.blue, 0.4)})`}} />
              <div style={{position: 'absolute', left: x, top: vb + 28, width: vw, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>{lev < 0.5 ? v : FILL.v}</div>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: vx - 30, top: vy4 - 1.5, width: 4 * vw + 3 * vg + 60, borderTop: `3px dashed ${C.gold}`}} />
        <Mono x={vx + 4 * vw + 3 * vg + 40} y={vy4 - 20} s={28} c={C.gold}>v = 4</Mono>
        <Mono x={vx + 190} y={340} s={28} c={C.dim} o={lev}>gives i = −1</Mono>
      </div> : null}
      <Wrong x={vx - 30} y={830} at="rules" reason="not the same values" />
      <Answer x={L.left} y={590} w={900} at="tk" d={-40}>range of {m('i', C.text)} · left part {m('≤ v', C.text)} · right part {m('≥ v', C.text)} · the same values</Answer>
      <Takeaway at="tk">A postcondition without “same values” can be met by destroying the data.</Takeaway>
      <Env />
      <Clip />
    </>
  );
};

// ================================================================ S0301 P2-Q (three blank slots)
const Slots: React.FC = () => {
  const S = useS();
  return (
    <div style={{display: 'flex', gap: 24, marginTop: 28, height: 92}}>
      {[['start', 'starting values'], ['guard', 'guard'], ['body', 'body']].map(([k, t], j) => {
        const on = S.on(k);
        const p = on ? ez(S, k, 14) : 0;
        return <div key={j} style={{flex: j === 2 ? 1.6 : 1, opacity: p, transform: `translateY(${(1 - p) * 14}px)`, boxSizing: 'border-box', borderRadius: 12, border: `2.5px dashed ${rgba(C.dim, 0.8)}`, display: 'flex', alignItems: 'flex-end', padding: '0 16px 10px', fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>{t}</div>;
      })}
    </div>
  );
};
export const S0301: React.FC = () => (
  <>
    <QScene k={2} n={6} text={[
      'Write the body of ', {t: 'partition', mono: true}, ' in C, using the invariant and the method of making progress: the initial values of ', {t: 'i', mono: true}, ' and ', {t: 'k', mono: true}, ', the loop\'s guard, and its body. Return ', {t: 'i', mono: true}, '.',
    ]}><Slots /></QScene>
    <Clip />
  </>
);

// ================================================================ S0302 P2-W1: the start (accordion bellows)
const Bellows: React.FC<{x: number; y: number; w: number; c: string; label: string; o?: number}> = ({x, y, w, c, label, o = 1}) => {
  if (o <= 0) return null;
  const folds = 8, h = 40;
  const pts = Array.from({length: folds * 2 + 1}, (_, i) => `${(i / (folds * 2)) * Math.max(w, 1)},${i % 2 ? 4 : h - 4}`).join(' ');
  return (
    <div style={{position: 'absolute', left: x, top: y, width: Math.max(w, 1), height: h, opacity: o, color: C.text}}>
      <div style={{position: 'absolute', inset: 0, background: rgba(c, 0.3), borderRadius: 6, border: `2px solid ${rgba(c, 0.9)}`}} />
      <svg width={Math.max(w, 1)} height={h} style={{position: 'absolute', left: 0, top: 0}}><polyline points={pts} fill="none" stroke={c} strokeWidth={2.5} /></svg>
      {w > 60 ? <div style={{position: 'absolute', left: 0, right: 0, top: h + 4, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{label}</div> : null}
    </div>
  );
};
const SlotRow: React.FC<{fill: (number | React.ReactNode)[]}> = ({fill}) => (
  <>{[['starting values', 100, 620], ['guard', 750, 330], ['body', 1110, 560]].map(([t, x, w], j) => (
    <div key={j} style={{position: 'absolute', left: x as number, top: 214, width: w as number, height: 64, boxSizing: 'border-box', borderRadius: 12, border: `2.5px ${fill[j] ? 'solid' : 'dashed'} ${rgba(fill[j] ? C.teal : C.dim, 0.8)}`, display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>
      {fill[j] || t}
    </div>
  ))}</>
);
export const S0302: React.FC = () => {
  const S = useS();
  const G = geo(520, 800, 64, 14, 26, 22);
  const code = 'int i = m - 1, k = m;';
  const nC = typedN(S, code.length, S.at('empty', 8), S.at('empty', 34));
  const sq = S.on('empty', 40) ? ez(S, 'empty', 22, 40) : 0;
  const gone = S.on('empty', 56) ? S.lin('empty', 12, 56) : 0;
  const keys: KeySpec[] = RUN_IN.map((v, j) => ({v, pos: j, g: gone}));
  const bx = kL(G, 0);
  const tealW = lerp(2 * (G.kw + G.gap) - G.gap, 0, sq), ambW = lerp(3 * (G.kw + G.gap) - G.gap, 0, sq);
  const puff = S.on('empty', 58) ? S.lin('empty', 16, 58) : 0;
  const iPos = lerp(1, -1, sq), kPos = lerp(5, 0, sq);
  const brace = S.on('auto') ? ez(S, 'auto', 14) : 0;
  return (
    <>
      <QStrip k={2} n={6} text={Q2} shrink />
      <SlotRow fill={[nC > 0 ? <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>{code.slice(0, nC)}</span> : null, null, null]} />
      <Mono x={L.left} y={316} s={30} c={C.text} o={S.on('check') ? S.lin('check', 10) : 0}>{'{ m ≤ i+1 = m ≤ k = m ≤ n+1 }'}</Mono>
      <Lab x={L.left + 700} y={320} s={26} c={C.dim} o={S.on('check', 60) ? S.lin('check', 10, 60) : 0}>true by the precondition</Lab>
      <Rows x={L.left} y={372} w={1300} s={28} gap={8} rows={[
        {at: 'both', t: <>{m('A[m..i]', C.teal)} and {m('A[i+1..k−1]', C.amber)} are both {m('A[m..m−1]')}: empty</>},
        {at: 'auto', t: <>“everything in it is {m('< v')}” and “… is {m('≥ v')}” are both true; nothing moved, so the values are kept</>, c: C.slate},
      ]} />
      <Floor G={G} n={8} />
      <Keys G={G} keys={keys} />
      <MN G={G} n={8} y={G.floor - kH(G, 9) - 46} />
      <Bellows x={bx} y={G.floor + 12} w={tealW} c={C.teal} label="< v" o={1 - gone * (sq >= 1 ? 1 : 0)} />
      <Bellows x={bx + tealW + (sq < 1 ? G.gap : 0)} y={G.floor + 12} w={ambW} c={C.amber} label="≥ v" o={1 - gone * (sq >= 1 ? 1 : 0)} />
      {puff > 0 && puff < 1 ? <svg style={{position: 'absolute', left: bx - 60, top: G.floor - 20, overflow: 'visible'}} width={120} height={120}>
        {[0, 1, 2, 3, 4].map(j => <circle key={j} cx={60 + Math.cos(j * 1.3) * 50 * puff} cy={52 + Math.sin(j * 1.3) * 30 * puff} r={10 * (1 - puff) + 2} fill={rgba(C.slate, 0.5 * (1 - puff))} />)}
      </svg> : null}
      <Caret G={G} pos={iPos} which="i" dy={64} />
      <Caret G={G} pos={kPos} which="k" dy={64} />
      <Mono x={kC(G, -1) - 30 - 24} y={G.floor + 14} s={40} c={C.green} o={brace} weight={700}>{'{ }'}</Mono>
      <Lab x={kL(G, -1) - 130} y={G.floor + 136} s={24} c={C.dim} o={sq}>i = m−1 sits just left of m</Lab>
      <Clip ticks={[S.lin('done', 16), 0, 0, 0]} />
    </>
  );
};

// ================================================================ S0303 P2-W2: the guard and the body (limbo bar)
export const S0303: React.FC = () => {
  const S = useS();
  const lines = CODE.split('\n');
  const showAt: [number, string, number][] = [[0, 'guard', 0], [1, 'guard', 0], [2, 'guard', 6], [3, 'small', 0], [4, 'small', 8], [5, 'small', 18], [6, 'small', 22], [7, 'either', 0], [8, 'either', 6], [9, 'ret', 0], [10, 'ret', 4]];
  const show = (i: number) => { const e = showAt.find(s => s[0] === i)!; return i <= 1 ? 1 : (S.on(e[1], e[2]) ? S.lin(e[1], 12, e[2]) : 0); };
  // the limbo bar: posts at v's height; a short key ducks under it, a tall one can't pass
  const fl = 640, bx0 = 1290, bx1 = 1460, unit = 34, base = 26;
  const barY = fl - (base + 4 * unit);
  const posts = 1 - (S.on('ret') ? ez(S, 'ret', 14, 6) : 0);
  const shortP = S.on('small') ? ez(S, 'small', 70, 10) : 0;
  const shortX = lerp(1150, 1490, shortP), shortH = base + 2 * unit;
  const shortTeal = clamp01((shortX - 1310) / 80);
  const tallP = S.on('either') ? ez(S, 'either', 26, 4) : 0;
  const aside = S.on('either', 32) ? ez(S, 'either', 18, 32) : 0;
  const tallX = lerp(1110, 1220, tallP) - aside * 60, tallH = base + 7 * unit;
  const key = (x: number, h: number, v: number, t: number, a: number, o: number, dy = 0) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: fl - h + dy, width: 56, height: h, opacity: o, boxSizing: 'border-box', borderRadius: '10px 10px 4px 4px', border: `2.5px solid ${t > 0.5 ? C.teal : a > 0.5 ? C.amber : C.slate}`, background: t > 0.5 ? rgba(C.teal, 0.42) : a > 0.5 ? rgba(C.amber, 0.42) : rgba(C.slate, 0.16), fontFamily: MONO, fontSize: 30, fontWeight: 700, textAlign: 'center', paddingTop: 4, color: C.text}}>{v}</div>
  );
  return (
    <>
      <QStrip k={2} n={6} text={Q2} />
      <Listing x={L.left} y={212} w={940} s={28} lang="c" code={CODE} show={show} hl={[{at: 'ret', a: 10, b: 10, c: C.teal}]} />
      <Lab x={1130} y={214} s={26} c={C.dim} w={660} o={S.on('guard', 10) ? S.lin('guard', 10, 10) : 0} weight={600}>guard: something is left to look at, {m('A[k..n]', C.dim)} not empty</Lab>
      <Lab x={1130} y={292} s={26} c={C.dim} w={660} o={S.on('body') ? S.lin('body', 10) : 0} weight={600}>body: the method of progress, word for word</Lab>
      {/* bar and posts */}
      <div style={{position: 'absolute', left: bx0, top: barY + (1 - posts) * (fl - barY), width: 8, height: (fl - barY) * posts, background: C.gold, borderRadius: 3}} />
      <div style={{position: 'absolute', left: bx1, top: barY + (1 - posts) * (fl - barY), width: 8, height: (fl - barY) * posts, background: C.gold, borderRadius: 3}} />
      <div style={{position: 'absolute', left: bx0 - 6, top: barY - 4 + (1 - posts) * (fl - barY), width: bx1 - bx0 + 20, height: 8, background: C.gold, borderRadius: 4, opacity: 0.4 + 0.6 * posts}} />
      <Mono x={bx1 + 30} y={barY - 22} s={28} c={C.gold} o={posts}>v</Mono>
      <div style={{position: 'absolute', left: 1090, top: fl, width: 480, height: 5, background: C.line, borderRadius: 3}} />
      {key(shortX, shortH, 2, shortTeal, 0, shortP > 0 && shortP < 1 ? 1 : shortP >= 1 ? 1 - S.lin('either', 10) : 0)}
      {key(tallX, tallH, 7, 0, aside, tallP > 0 ? 1 : 0, aside * 0)}
      <Lab x={1100} y={fl + 20} s={26} c={C.dim} o={S.on('small') ? S.lin('small', 10) : 0}>a key {m('A[k]', C.dim)} meets the bar at height {m('v', C.dim)}</Lab>
      <Lab x={1100} y={fl + 60} s={26} c={C.teal} o={S.on('small', 40) ? S.lin('small', 10, 40) * (1 - S.lin('either', 10)) : 0}>{m('< v', C.teal)}: under the bar, into the left part</Lab>
      <Lab x={1100} y={fl + 60} s={26} c={C.amber} o={S.on('either', 32) ? S.lin('either', 10, 32) : 0}>{m('≥ v', C.amber)}: can't pass, stays on the right</Lab>
      <Illus x={1100} y={fl + 108} o={S.on('small') ? S.lin('small', 10) : 0} />
      <Clip ticks={[1, 0, 0, 0]} />
    </>
  );
};

// ================================================================ S0304 P2-W3: a run (two-pen chart recorder; shine)
export const S0304: React.FC = () => {
  const S = useS();
  const FX = {x: 190, y: 200, w: 900, h: 500};
  const G = geo(250 - FX.x, 600 - FX.y, 72, 16, 34, 26);
  const Gp = geo(250, 600, 72, 16, 34, 26);
  const P = RUN.passes;
  const T = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8'].map((c, j) => c === 'p7' ? S.at('p8', -42) : S.at(c));
  const done = T.filter(t => S.f >= t).length; // passes started
  const W = 26; // frames a pass takes
  // positions and tints per key id
  const idx = (arr: {id: number}[], id: number) => arr.findIndex(x => x.id === id);
  const before = done <= 1 ? RUN_IN.map((v, id) => ({id, v})) : P[done - 2].arr;
  const after = done === 0 ? before : P[done - 1].arr;
  const pp = done === 0 ? 0 : clamp01((S.f - T[done - 1]) / W);
  const stateAt = (n: number) => n === 0 ? {i: -1, k: 0} : {i: P[n - 1].i, k: P[n - 1].kAfter};
  const s0 = stateAt(Math.max(0, done - 1)), s1 = stateAt(done);
  const tint = (pos: number, st: {i: number; k: number}) => pos <= st.i ? 't' : pos < st.k ? 'a' : 'g';
  const tp = clamp01((pp - 0.45) / 0.4);
  const rise = (j: number) => S.on('run', j * 3) ? clamp01(S.sp('run', j * 3, {damping: 12, stiffness: 150})) : 0;
  const fours = S.on('fours') ? Math.sin(Math.PI * S.lin('fours', 40)) : 0;
  const keys: KeySpec[] = RUN_IN.map((v, id) => {
    const a = idx(before, id), b = idx(after, id);
    const sw = done > 0 && P[done - 1].swap && a !== b;
    const mv = sw ? swapPos(a, b, clamp01((pp - 0.1) / 0.5)) : {pos: b, lift: 0};
    const t0 = tint(a, s0), t1 = tint(b, s1);
    const mix = (c: string) => (t0 === c ? 1 - tp : 0) + (t1 === c ? tp : 0);
    return {v, pos: mv.pos, lift: mv.lift, t: mix('t'), a: mix('a'), g: done === 0 ? 1 : mix('g'), rise: rise(id), glow: C.amber, glowP: v === 4 ? fours : 0};
  });
  const iC = lerp(s0.i, s1.i, clamp01((pp - 0.5) / 0.3)), kCp = lerp(s0.k, s1.k, clamp01((pp - 0.55) / 0.35));
  // the chart recorder: pens fixed at the right, paper scrolls left one step per pass
  const rx = 250, ry = 712, rw = 960, rh = 200, penX = rx + rw - 120, step = 92;
  const tNow = done === 0 ? 0 : done - 1 + clamp01((S.f - T[done - 1]) / 16);
  const stopped = S.on('ret');
  const yv = (v: number) => ry + rh - 22 - ((v + 1) / 9) * (rh - 44);
  const seq = (sel: (n: number) => number) => {
    const pts: string[] = [];
    for (let n = 0; n <= 8; n++) {
      if (n > tNow + 1e-6 && n > 0) { const last = sel(Math.floor(tNow)); pts.push(`${penX},${yv(last)}`); break; }
      const x0 = penX - (tNow - n) * step;
      if (n > 0) pts.push(`${x0},${yv(sel(n - 1))}`);
      pts.push(`${x0},${yv(sel(n))}`);
    }
    return pts.join(' ');
  };
  const iOf = (n: number) => stateAt(n).i, kOf = (n: number) => stateAt(n).k;
  const recO = S.on('run', 20) ? S.lin('run', 12, 20) : 0;
  const sh = S.on('halves') ? clamp01(S.lin('halves', 40, 4)) : 0;
  const shineOn = sh > 0 && sh < 1;
  const cur = done > 0 ? P[done - 1] : null;
  const status = cur ? (cur.swap ? `pass ${done}: ${cur.val} < 4, swap A[${cur.swap[0]}], A[${cur.swap[1]}]` : `pass ${done}: ${cur.val} ≥ 4, leave it`) : '';
  return (
    <>
      <QStrip k={2} n={6} text={Q2} />
      <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} on={shineOn} effects={[shine({progress: sh, angle: 20, haloIntensity: 0.5, coreIntensity: 0.9})]}>
        <Floor G={G} n={8} />
        <Keys G={G} keys={keys} />
        <VLine G={G} n={8} v={RUN_V} o={S.lin('run', 10)} />
      </Fx>
      <MN G={Gp} n={8} y={212} o={S.lin('run', 10)} />
      <Caret G={Gp} pos={iC} which="i" o={S.lin('run', 10, 10)} />
      <Caret G={Gp} pos={kCp} which="k" o={S.lin('run', 10, 10)} />
      <Mono x={1080} y={236} s={30} c={C.text} o={S.lin('run', 10)}>v = 4, m = 0, n = 7</Mono>
      <Mono x={1080} y={300} s={28} c={cur?.swap ? C.teal : C.amber} o={cur && !S.on('ret') ? 1 : 0}>{status}</Mono>
      {/* recorder */}
      <div style={{position: 'absolute', left: rx, top: ry, width: rw, height: rh, opacity: recO, borderRadius: 10, overflow: 'hidden', background: '#e9e4d6', backgroundImage: `linear-gradient(${rgba('#7a8bb0', 0.25)} 1px, transparent 1px), linear-gradient(90deg, ${rgba('#7a8bb0', 0.25)} 1px, transparent 1px)`, backgroundSize: `23px 22px`, backgroundPosition: `${-(tNow * step) % 23}px 0`, color: C.text}}>
        <svg width={rw} height={rh} style={{position: 'absolute', left: 0, top: 0}} viewBox={`${rx} ${ry} ${rw} ${rh}`}>
          <polyline points={seq(kOf)} fill="none" stroke="#c96a1a" strokeWidth={5} strokeLinejoin="round" />
          <polyline points={seq(iOf)} fill="none" stroke="#138f84" strokeWidth={5} strokeLinejoin="round" />
        </svg>
      </div>
      {recO > 0 ? <>
        <div style={{position: 'absolute', left: penX - 4, top: ry - 10, width: 8, height: rh + 20, background: rgba(C.text, 0.25), opacity: recO}} />
        <Mono x={penX + 20} y={yv(kOf(Math.floor(tNow))) - 20} s={28} c={C.amber}>{`k = ${kOf(stopped ? 8 : Math.floor(tNow))}`}</Mono>
        <Mono x={penX + 20} y={yv(iOf(Math.floor(tNow))) - 20} s={28} c={C.teal}>{`i = ${iOf(stopped ? 8 : Math.floor(tNow))}`}</Mono>
        <Lab x={rx} y={ry + rh + 8} s={24} c={C.dim}>chart recorder: teal pen traces i, amber pen traces k, one step per pass</Lab>
      </> : null}
      <Answer x={1080} y={380} w={720} at="halves" d={30}>returns {m('i = 2', C.text)}: {m('2 1 3', C.teal)} are below 4; {m('4 4 7 8 9', C.amber)} are at least 4</Answer>
      <Takeaway at="tk">Each pass looks at one cell; only a cell smaller than {m('v', C.text)} ever moves.</Takeaway>
      <Clip ticks={[1, 0, 0, 0]} />
    </>
  );
};
