// Chapters 5–6: Problem 5 (two names for one cell) and the recap.
import React from 'react';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {C, FONT, MONO, rgba, useS, Arrow, Svg} from '../kit';
import {L, QScene, QStrip, Takeaway, Listing, Rows, Lab, Mono, Fx, Wrong, Answer, ez, lerp, clamp01} from '../series';
import {swapTrace} from '../model';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
const P5STRIP = (k: number) => ['Aliasing: one cell, reached in more than one way. How, in Pascal or C?', 'Why does aliasing make imperative programs hard to reason about?', 'What useful capability would you lose without aliasing?'][k - 1];

// ================================================================ S0501 Q1
export const S0501: React.FC = () => (
  <QScene k={5} n={5} part={1} parts={3} text={['Aliasing means one storage cell can be reached in more than one way. How can this happen in Pascal or C?']} />
);

// ================================================================ S0502 W1: one cell, many labels
export const S0502: React.FC = () => {
  const S = useS();
  const cx = 1300, cy = 430, cw = 400, ch = 230;
  const rowY = [250, 420, 590, 730];
  const pairs: {at: string; a: string; b: string}[] = [
    {at: 'ref', a: 'x', b: 'y'}, {at: 'ptr', a: '*p', b: 'x'}, {at: 'arr', a: 'a[i]', b: 'a[j]'}, {at: 'union', a: 'u.i', b: 'u.f'},
  ];
  // eight slots round the cell, two per way
  // clipped onto the cell's edges: x/y on the sides, *p/x on the top corners, a[i]/a[j] on the bottom corners, u.i/u.f top and bottom
  const slots: [number, number][] = [[cx - 54, cy + 90], [cx + cw - 22, cy + 90], [cx - 44, cy - 26], [cx + cw - 40, cy - 26],
    [cx - 60, cy + ch - 26], [cx + cw - 60, cy + ch - 26], [cx + 160, cy - 30], [cx + 160, cy + ch - 22]];
  return (
    <>
      <QStrip k={5} n={5} part={1} parts={3} text={P5STRIP(1)} shrink />
      <Rows x={100} y={240} w={980} s={30} gap={0} rows={[{at: 'ref', t: <><b>Reference parameters:</b> {m('swap(a, a)')}; or a global passed by reference into a procedure that also uses the global.</>}]} />
      <Rows x={100} y={410} w={980} s={30} gap={0} rows={[{at: 'ptr', t: <><b>Pointers:</b> {m('p := q')} (Pascal), {m('p = &x')} (C): {m('p↑')} and {m('q↑')}, or {m('*p')} and {m('x')}, name one cell.</>}]} />
      <Rows x={100} y={580} w={980} s={30} gap={0} rows={[{at: 'arr', t: <><b>Array elements:</b> {m('a[i]')} and {m('a[j]')} when {m('i = j')}.</>}]} />
      <Rows x={100} y={720} w={980} s={30} gap={0} rows={[{at: 'union', t: <><b>C unions:</b> {m('u.i')} and {m('u.f')} share storage.</>}]} />
      <div style={{position: 'absolute', left: cx, top: cy, width: cw, height: ch, boxSizing: 'border-box', borderRadius: 16, border: `4px solid ${C.slate}`, background: rgba(C.slate, 0.16)}} />
      <Lab x={cx} y={cy + ch / 2 - 18} w={cw} center s={24} c={C.dim}>one cell</Lab>
      {pairs.flatMap((pr, k) => [pr.a, pr.b].map((lab, j) => {
        if (!S.on(pr.at, 6 + j * 6)) return null;
        const p = ez(S, pr.at, 22, 6 + j * 6);
        const [tx, ty] = slots[k * 2 + j];
        const x = lerp(1000, tx, p), y = lerp(rowY[k] + 10, ty, p);
        const col = [C.blue, C.amber, C.violet, C.teal][k];
        return (
          <div key={pr.at + j} style={{position: 'absolute', left: x, top: y, padding: '6px 16px', borderRadius: 10, background: `linear-gradient(${rgba(col, 0.25)}, ${rgba(col, 0.25)}), ${C.panel}`, border: `3px solid ${col}`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: clamp01(p * 2), whiteSpace: 'nowrap'}}>{lab}</div>
        );
      }))}
      <Takeaway at="union" d={30}>Anything that hands out a location can hand it out twice.</Takeaway>
    </>
  );
};

// ================================================================ S0503 Q2
export const S0503: React.FC = () => (
  <QScene k={5} n={5} part={2} parts={3} text={['Why does aliasing make it hard to reason about imperative programs? Be explicit, with an example.']} />
);

// ================================================================ S0504 W2: swap(a, a)
const SWAP = `procedure swap(var x, y : integer);
begin  x := x + y;  y := x - y;  x := x - y  end`;
const sub0 = (t: string) => <>{t}<sub style={{fontSize: '0.65em'}}>0</sub></>;
export const S0504: React.FC = () => {
  const S = useS();
  const ab = swapTrace({a: 3, b: 5}, 'a', 'b');
  const aa = swapTrace({a: 3}, 'a', 'a');
  const aliased = S.on('aa');
  const merge = aliased ? ez(S, 'aa', 24, 10) : 0;
  const traded = S.on('fivethree') && !aliased ? ez(S, 'fivethree', 18) : 0;
  const aVal = !aliased ? (traded >= 1 ? ab[2].a : 3) : S.on('stays') ? aa[2].a : S.on('zero') ? aa[1].a : S.on('six') ? aa[0].a : 3;
  const warp = S.on('stays') ? clamp01((S.f - S.at('stays')) / 26) : 0;
  const warpAmt = warp > 0 && warp < 1 ? Math.sin(warp * Math.PI) * 34 : 0;
  const ax = 420, bx = 700, cy = 650, cw = 170, chh = 120;
  const annot = [
    {at: 'l1', t: <>after line 1: x = {sub0('x')} + {sub0('y')}</>},
    {at: 'l2', t: <>after line 2: y = {sub0('x')}</>},
    {at: 'l3', t: <>after line 3: x = {sub0('y')}</>},
  ];
  const num = (v: number, x: number, y: number, o = 1) => <div style={{position: 'absolute', left: x, top: y, width: cw, height: chh, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 56, fontWeight: 800, color: C.text, opacity: o}}>{v}</div>;
  return (
    <>
      <QStrip k={5} n={5} part={2} parts={3} text={P5STRIP(2)} shrink />
      <Listing x={100} y={236} w={1030} s={30} code={SWAP} lang="pascal" />
      {/* the proof, line by line; it buckles under swap(a, a) */}
      <div style={{position: 'absolute', left: 1180, top: 222}}>
        <Fx w={640} h={330} effects={warpAmt > 0 ? [turbulentDisplace({amount: warpAmt, size: 60, complexity: 2, evolution: warp * 200, seed: 3, pinning: 'none'})] : []}>
          <div style={{position: 'absolute', inset: 0, padding: '10px 6px'}}>
            {annot.map((a, i) => S.on(a.at) ? <div key={i} style={{fontFamily: FONT, fontSize: 31, fontWeight: 700, color: C.text, marginBottom: 14, opacity: S.lin(a.at, 10)}}>{a.t}</div> : null)}
            {S.on('only') ? <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 600, color: C.dim, marginTop: 10, opacity: S.lin('only', 10), lineHeight: 1.3}}>each step assumes: assigning to x changes x and nothing else</div> : null}
          </div>
        </Fx>
      </div>
      <Wrong x={1190} y={560} at="stays" d={28} reason={<>with an alias, {m('a', C.red)} becomes {aa[2].a}</>} />
      {/* the cells */}
      {S.on('ab') ? <>
        <Mono x={ax} y={cy - 90} s={30} c={C.dim} o={S.lin('ab', 10)}>{aliased ? 'swap(a, a)' : 'swap(a, b)'}</Mono>
        <div style={{position: 'absolute', left: ax, top: cy, width: cw, height: chh, boxSizing: 'border-box', borderRadius: 14, border: `4px solid ${aliased && merge > 0.9 ? C.red : C.slate}`, background: rgba(C.slate, 0.15), opacity: S.lin('ab', 10)}} />
        {!aliased ? <>
          {num(3, lerp(ax, bx, traded), cy - Math.sin(traded * Math.PI) * 50, S.lin('ab', 10))}
          {num(5, lerp(bx, ax, traded), cy + Math.sin(traded * Math.PI) * 50, S.lin('ab', 10))}
        </> : num(aVal, ax, cy)}
        {/* b's cell: slides into a's place and merges with it */}
        {merge < 1 ? <div style={{position: 'absolute', left: lerp(bx, ax, merge), top: cy, width: cw, height: chh, boxSizing: 'border-box', borderRadius: 14, border: `4px solid ${C.slate}`, background: rgba(C.slate, 0.15), opacity: S.lin('ab', 10) * (1 - merge)}} /> : null}
        <Lab x={ax} y={cy + chh + 12} w={cw} center s={28} c={C.dim} style={{fontFamily: MONO}}>{aliased && merge > 0.5 ? 'a: x and y' : 'a'}</Lab>
        {merge < 0.5 ? <Lab x={lerp(bx, ax, merge)} y={cy + chh + 12} w={cw} center s={28} c={C.dim} style={{fontFamily: MONO}} o={1 - merge * 2}>b</Lab> : null}
        {traded >= 1 && !aliased ? <Lab x={bx + cw + 30} y={cy + 30} s={48} c={C.green}>✓</Lab> : null}
      </> : null}
      {aliased ? <Lab x={ax + cw + 40} y={cy + 4} s={26} c={C.dim} w={520} o={S.lin('six', 10)}>line 1: {aa[0].a} · line 2: {S.on('zero') ? aa[1].a : '…'} · line 3: {S.on('stays') ? aa[2].a : '…'}</Lab> : null}
      <Takeaway at="wrong" d={14} s={28}>Reasoning about x := e assumes nothing else changed; an alias breaks that assumption.</Takeaway>
    </>
  );
};

// ================================================================ S0505 Q3
export const S0505: React.FC = () => (
  <QScene k={5} n={5} part={3} parts={3} text={['Name one useful capability you would lose if aliasing were made impossible in Pascal or C. Say how the feature creates aliases, and what would be lost without it.']} />
);

// ================================================================ S0506 W3: sharing is aliasing
export const S0506: React.FC = () => {
  const S = useS();
  const nx = (i: number) => 330 + i * 330, ny = 640, nw = 190, nh = 86;
  const lift = S.on('sim') ? ez(S, 'sim', 22) : 0;
  const drop = S.on('sim') ? ez(S, 'sim', 22, 14) : 0;
  const pulse = (i: number) => S.on('twice', i * 10) ? Math.sin(clamp01((S.f - S.at('twice', i * 10)) / 16) * Math.PI) : 0;
  const lit = (i: number) => S.on('twice', i * 10) && !S.on('sim');
  const ay = lerp(ny, 790, drop);
  const slotX = (i: number) => lerp(nx(i), 560 + i * 200, drop);
  return (
    <>
      <QStrip k={5} n={5} part={3} parts={3} text={P5STRIP(3)} shrink />
      <Rows x={100} y={224} w={1720} s={28} gap={12} rows={[
        {at: 'take', t: <><b>Feature: pointers.</b> Aliases arise because two pointers can hold one location ({m('p := q')}).</>},
        {at: 'lose', t: <><b>What's lost: linked structures with sharing.</b> In a doubly linked list every inner node is reached twice, as {m('p↑.next')} from the node before and {m('q↑.prev')} from the node after. Graphs, shared subtrees and circular buffers depend on it.</>},
        {at: 'sim', t: <>Without pointers, simulate them with arrays and indices: the same aliasing comes back ({m('a[i]')}, {m('a[j]')}).</>},
        {at: 'refp', t: <>Alternative: reference parameters. Without them a procedure can't update its caller's variables, {m('swap', C.dim)} included, or take a large array without copying it.</>, c: C.dim},
      ]} />
      {/* the doubly linked list */}
      {S.on('lose') ? [0, 1, 2, 3].map(i => {
        const inner = i === 1 || i === 2;
        const pl = inner ? pulse(i - 1) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: slotX(i), top: ay, width: lerp(nw, 200, drop), height: nh, boxSizing: 'border-box', borderRadius: lerp(14, 4, drop), border: `3px solid ${inner && lit(i - 1) ? C.gold : C.slate}`, background: rgba(inner && lit(i - 1) ? C.gold : C.slate, 0.14 + 0.2 * pl), transform: `scale(${1 + 0.08 * pl})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: S.lin('lose', 10, i * 3)}}>
            {drop > 0.5 ? '' : `node ${i + 1}`}
            {drop > 0.5 ? <div style={{position: 'absolute', top: -34, left: 0, right: 0, textAlign: 'center', fontFamily: MONO, fontSize: 24, color: C.dim}}>{i}</div> : null}
          </div>
        );
      }) : null}
      {S.on('lose') && lift < 1 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: (1 - lift) * S.lin('lose', 10, 12)}} width={1} height={1}>
        {[0, 1, 2].map(i => {
          const nextLit = lit(i) || (i > 0 && lit(i - 1) && false);
          const hot = (k: number) => (k === 1 || k === 2) && lit(k - 1);
          return <g key={i} transform={`translate(0, ${-lift * 60})`}>
            <line x1={nx(i) + nw} y1={ny + 26} x2={nx(i + 1) - 14} y2={ny + 26} stroke={hot(i + 1) ? C.gold : C.blue} strokeWidth={4} />
            <polygon points={`${nx(i + 1) - 2},${ny + 26} ${nx(i + 1) - 18},${ny + 18} ${nx(i + 1) - 18},${ny + 34}`} fill={hot(i + 1) ? C.gold : C.blue} />
            <line x1={nx(i + 1)} y1={ny + 60} x2={nx(i) + nw + 14} y2={ny + 60} stroke={hot(i) ? C.gold : C.teal} strokeWidth={4} />
            <polygon points={`${nx(i) + nw + 2},${ny + 60} ${nx(i) + nw + 18},${ny + 52} ${nx(i) + nw + 18},${ny + 68}`} fill={hot(i) ? C.gold : C.teal} />
            {i === 0 ? <><text x={(nx(0) + nw + nx(1)) / 2} y={ny + 14} textAnchor="middle" fill={C.blue} fontFamily={MONO} fontSize={20}>next</text>
              <text x={(nx(0) + nw + nx(1)) / 2} y={ny + 90} textAnchor="middle" fill={C.teal} fontFamily={MONO} fontSize={20}>prev</text></> : null}
            {void nextLit}
          </g>;
        })}
      </svg> : null}
      {/* a[i] and a[j] clip onto one slot (as the labels clipped onto one cell, earlier) */}
      {S.on('alias') ? ['a[i]', 'a[j]'].map((t, j) => {
        const p = ez(S, 'alias', 18, j * 8);
        return <div key={t} style={{position: 'absolute', left: lerp(1500, 760 + (j ? 104 : -10), p), top: lerp(700, 884, p), padding: '4px 12px', borderRadius: 8, background: rgba(j ? C.amber : C.blue, 0.2), border: `3px solid ${j ? C.amber : C.blue}`, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, opacity: clamp01(p * 2)}}>{t}</div>;
      }) : null}
      <Takeaway at="refp" d={36} s={29}>Sharing is what makes linked structures useful, and sharing is aliasing.</Takeaway>
    </>
  );
};

// ================================================================ S0601 recap: a five-line listing, stepped through
export const S0601: React.FC = () => {
  const S = useS();
  const lines = ['three mechanisms, one fragment', 'text or caller', 'frames that outlive calls', 'pointers without free', 'one cell, two names'];
  const cues = ['l1', 'l2', 'l3', 'l4', 'l5'];
  const x = 480, y = 300, lh = 104;
  const cur = cues.reduce((a, c, i) => (S.on(c) ? i : a), -1);
  const off = S.on('l5', 54) ? ez(S, 'l5', 14, 54) : 0;
  const arrowY = cur < 0 ? y - lh : y + cur * lh + off * lh * 1.2;
  const prevY = cur <= 0 ? y - lh : y + (cur - 1) * lh;
  const moveP = cur < 0 ? 0 : ez(S, cues[cur], 10);
  const ayy = off > 0 ? arrowY : lerp(prevY, arrowY, moveP);
  return (
    <>
      <Lab x={x} y={170} s={30} c={C.dim} o={S.lin('that', 10)} style={{letterSpacing: 3, textTransform: 'uppercase'}}>Names, Cells and Frames · five problems</Lab>
      <div style={{position: 'absolute', left: x - 30, top: y - 30, width: 1100, height: lines.length * lh + 40, borderRadius: 20, background: '#0d1328', border: `2px solid ${C.line}`, opacity: S.lin('that', 10)}} />
      {lines.map((t, i) => {
        const bright = i <= cur;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y + i * lh, display: 'flex', alignItems: 'center', gap: 40, height: 70, opacity: S.lin('that', 10, i * 2)}}>
            <span style={{fontFamily: MONO, fontSize: 34, color: C.dim, width: 40, textAlign: 'right'}}>{i + 1}</span>
            <span style={{fontFamily: MONO, fontSize: 46, fontWeight: 700, color: bright ? (i === cur && off === 0 ? C.gold : C.text) : rgba('#ffffff', 0.38)}}>{t}</span>
          </div>
        );
      })}
      {cur >= 0 && off < 1 ? <div style={{position: 'absolute', left: x - 70, top: ayy + 12, fontFamily: MONO, fontSize: 44, fontWeight: 800, color: C.gold, opacity: 1 - off}}>▶</div> : null}
    </>
  );
};
