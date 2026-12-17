// Scenes for section 8: What carries over
import React from 'react';
import {C, H, Ring, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Term, Tag, Shelf, Cap, L, Mark, tw, lerp, txt, clamp01} from '../motifs';

// ---------------------------------------------------------------- F23: what carries over
export const F23: React.FC = () => {
  const S = useS();
  const BX = 960;
  const props = [
    {t: 'Free Variables', k: '5.3s'}, {t: 'Thinning', k: '7.1s'}, {t: 'Condensing', k: '7.1s', d: 4},
    {t: 'Generation', k: '9.6s'}, {t: 'Subterm', k: '9.6s', d: 4}, {t: 'Uniqueness of Types', k: '12.4s'},
    {t: 'Substitution', k: '13.3s'}, {t: 'Subject Reduction', k: '14.2s'}, {t: 'Church–Rosser', k: '14.2s', d: 4},
    {t: 'Strong Normalisation', k: '17.7s'},
  ];
  const ry = (i: number) => 280 + i * 58;
  const show = S.ease(0, 14);
  const perm = S.on('19.7s') ? S.ease('19.7s', 20) : 0;
  const permY = ry(10);
  const mini = S.on('24.0s') ? S.ease('24.0s', 8) : 0;
  const snap = S.on('24.0s') ? S.ease('24.0s', 10, 6) : 0;
  return (
    <>
      <H color={C.green}>What carries over</H>
      <div style={{position: 'absolute', left: BX - 2, top: 250, width: 4, height: 700, background: '#5a6170', opacity: show}} />
      <L x={200} y={220} s={28} c={C.blue} o={show} wt={700}>simple types</L>
      <L x={1020} y={220} s={28} c={C.teal} o={show} wt={700}>λ2</L>
      {props.map((p, i) => {
        const m = S.on(p.k) ? S.ease(p.k, 18, p.d || 0) : 0;
        const g = S.on(p.k) ? S.lin(p.k, 10, (p.d || 0) + 14) : 0;
        return (
          <div key={p.t} style={{position: 'absolute', left: lerp(200, 1020, m), top: ry(i), height: 46, padding: '0 18px', borderRadius: 10, opacity: show, display: 'flex', alignItems: 'center', background: g ? rgba(C.green, 0.14 * g) : rgba(C.paper, 0.06), border: `2px solid ${g ? rgba(C.green, g) : rgba(C.paper, 0.25)}`, ...txt(28, 600, g > 0.5 ? C.green : C.text)}}>{p.t}</div>
        );
      })}
      {/* permutation stops at the border */}
      <div style={{position: 'absolute', left: lerp(200, 700, perm), top: permY, height: 46, padding: '0 18px', borderRadius: 10, opacity: show, display: 'flex', alignItems: 'center', background: perm ? rgba(C.amber, 0.16 * perm) : rgba(C.paper, 0.06), border: `2px solid ${perm ? rgba(C.amber, perm) : rgba(C.paper, 0.25)}`, ...txt(28, 600, perm > 0.5 ? C.amber : C.text)}}>Permutation</div>
      <Cap x={1000} y={permY + 6} at="19.7s" s={28} c={C.amber}>only if the result is still a λ2-context</Cap>
      <Cap x={200} y={980} at="5.3s" out="19.7s" s={24} c={C.dim}>proofs not shown</Cap>
      {/* a miniature of the shelf whose thread snaps */}
      {mini > 0 ? (
        <div style={{position: 'absolute', left: 200, top: 440, opacity: mini}}>
          <Shelf x={0} y={0} w={360} h={170} label="" />
          <Tag x={24} y={18} t="x : α → α" s={30} />
          <Tag x={24} y={96} t="α : ∗" s={30} typ />
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
            {snap < 1 ? <line x1={230} y1={44} x2={140} y2={120} stroke={C.amber} strokeWidth={3} opacity={1 - snap} /> : null}
            {snap > 0 ? <g stroke={C.red} strokeWidth={4} fill="none" strokeLinecap="round"><path d={`M230,44 q${20 * snap},${8 * snap} ${14 * snap},${24 * snap}`} /><path d={`M140,120 q${20 * snap},${-8 * snap} ${14 * snap},${-24 * snap}`} /></g> : null}
          </svg>
        </div>
      ) : null}
      <Illus x={1620} y={150} at="5.3s" />
    </>
  );
};

// ---------------------------------------------------------------- F24: pause and try
const DECL = [{t: 'α : ∗', typ: true}, {t: 'β : ∗', typ: true}, {t: 'f : α → β', typ: false}, {t: 'x : α', typ: false}];
const ORDERS = ['αβfx', 'αβxf', 'αxβf', 'βαfx', 'βαxf'];
const byKey: Record<string, number> = {α: 0, β: 1, f: 2, x: 3};
export const F24: React.FC = () => {
  const S = useS();
  const shelf = S.on('1.8s') ? S.ease('1.8s', 14) : 0;
  const drop = (i: number) => (S.on('2.9s') ? S.ease('2.9s', 14, i * 3) : 0);
  const gone = S.on('five') ? S.ease('five', 10) : 0;
  const scatter = [{x: 980, y: 330, r: -6}, {x: 1300, y: 410, r: 5}, {x: 1000, y: 470, r: 4}, {x: 1330, y: 520, r: -5}];
  const NODES = [{x: 760, y: 450}, {x: 1160, y: 450}, {x: 960, y: 600}, {x: 560, y: 600}];
  const nodes = S.on('why') ? S.ease('why', 12) : 0;
  const aLit = S.on('10.2s') ? S.lin('10.2s', 10) : 0;
  const arr1 = S.on('11.9s') ? S.ease('11.9s', 14) : 0, arr2 = S.on('14.2s') ? S.ease('14.2s', 10) : 0;
  const ok = S.on('14.5s') ? S.lin('14.5s', 6) : 0;
  const ns = 30;
  const nw = (i: number) => tw(DECL[i].t, ns) + 36;
  const edge = (a: number, b: number, p: number) => {
    if (p <= 0) return null;
    const A = NODES[a], B = NODES[b];
    const x1 = A.x, y1 = A.y + 26, x2 = B.x, y2 = B.y - 36;
    const ex = lerp(x1, x2, p), ey = lerp(y1, y2, p);
    const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    return <g key={a + '-' + b}><line x1={x1} y1={y1} x2={ex} y2={ey} stroke={C.teal} strokeWidth={5} strokeLinecap="round" />{p > 0.9 ? <polygon points="0,0 -20,-10 -20,10" fill={C.teal} transform={`translate(${x2},${y2}) rotate(${ang})`} /> : null}</g>;
  };
  return (
    <>
      <H color={C.amber} sub="In how many orders can these four make a valid context?">Pause and try</H>
      {/* an empty four-place shelf, and the four tags beside it */}
      {shelf > 0 && gone < 1 ? (
        <div style={{opacity: 1 - gone}}>
          <Shelf x={360} y={320} w={420} h={300} o={shelf} label="" />
          {[0, 1, 2, 3].map(k => <div key={k} style={{position: 'absolute', left: 390, top: 340 + k * 68, width: 360, height: 56, borderRadius: 10, border: `2px dashed ${rgba(C.slate, 0.5 * shelf)}`}} />)}
          {DECL.map((d, i) => drop(i) > 0 ? <div key={i} style={{position: 'absolute', left: scatter[i].x, top: scatter[i].y - (1 - drop(i)) * 60, transform: `rotate(${scatter[i].r}deg)`}}><Tag x={0} y={0} t={d.t} s={34} typ={d.typ} o={drop(i)} /></div> : null)}
        </div>
      ) : null}
      <Ring x={1760} y={160} />
      {/* the five orders */}
      {ORDERS.map((o, j) => {
        if (!S.on('five')) return null;
        const p = S.ease('five', 14, j * 3);
        const X = 160 + j * 330, Y = 700;
        return (
          <div key={o} style={{position: 'absolute', left: X, top: Y - (1 - p) * 50, opacity: p}}>
            <Shelf x={0} y={0} w={250} h={4 * 54 + 16} label="" />
            {[...o].map((ch, k) => <Tag key={k} x={16} y={10 + k * 54} t={DECL[byKey[ch]].t} s={24} typ={DECL[byKey[ch]].typ} glow={ok * 0.6} />)}
            {ok > 0 ? <Mark x={232} y={-6} ok s={36} o={ok} /> : null}
          </div>
        );
      })}
      <Cap x={160} y={644} at="five" s={34} c={C.green} wt={800}>Five</Cap>
      {/* the precedence graph */}
      {nodes > 0 ? (
        <>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
            {edge(0, 2, arr1)}{edge(1, 2, arr1)}{edge(0, 3, arr2)}
          </svg>
          {DECL.map((d, i) => <Tag key={i} x={NODES[i].x - nw(i) / 2} y={NODES[i].y - 30 - (1 - nodes) * 30} t={d.t} s={ns} typ={d.typ} o={nodes} glow={i === 0 ? aLit : 0} />)}
          <Cap x={1300} y={560} at="11.9s" s={28} c={C.teal} w={420}>α and β before f; α before x</Cap>
        </>
      ) : null}
      <Illus x={1420} y={300} at="why" />
    </>
  );
};
