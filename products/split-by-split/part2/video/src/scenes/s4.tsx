// Scenes for section 4: Where trees fit
import React from 'react';
import {C, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {dotGrid} from '@remotion/effects/dot-grid';
import {burlap} from '@remotion/effects/burlap';
import {D, Txt, Say, txt, tx, lerp, mix, clamp01, Pl, PX, PY, PP, PlaneG, PlaneL, Mk, Oval, Leaf, MiniTree} from '../motifs';

// ---------------------------------------------------------------- F21 Trees among other methods
const P: Pl = {x: 140, y: 280, s: 600};
export const F21: React.FC = () => {
  const S = useS();
  const g0 = S.at('4.2s'), g1 = S.at('11.4s') + 12;
  const ds = Math.max(0, Math.min(50 * S.ease('4.2s', 14), 50 * (1 - S.lin('11.4s', 12))));
  const gridOn = S.f >= g0 && S.f < g1 && ds > 0.5;
  const boxes = S.lin('11.4s', 12, 6);
  const lab = S.lin('13.2s', 12);
  const ptsO = 1 - S.lin('22.6s', 14);
  const drop = S.ease('20.4s', 30);
  const newPt = mix(PP(P, 6.5, 11.5), PP(P, 6.5, 2.5), drop);
  const s0O = 1 - S.lin('s1', 12);
  const circ = S.lin('26.9s', 12);
  const x42 = PX(P, 4.2), y455 = PY(P, 4.55);
  const bx = [
    {x0: 0, x1: 4.2, y0: 0, y1: 10, c: C.blue}, {x0: 4.2, x1: 10, y0: 0, y1: 4.55, c: C.blue}, {x0: 4.2, x1: 10, y0: 4.55, y1: 10, c: C.amber},
  ];
  const lit2 = S.on('20.4s', 26) && !S.on('s1') ? S.lin('20.4s', 8, 26) : 0;
  return (
    <>
      <H color={C.blue}>Trees among other methods</H>
      <Svg><PlaneG p={P} /></Svg>
      {/* dot-grid: equal, label-blind bins */}
      {gridOn ? (
        <Fx x={P.x} y={P.y} w={P.s + 60} h={P.s + 60} effects={[dotGrid({dotSize: ds, gridSize: 60})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: P.s, height: P.s, background: '#59647a'}} />
        </Fx>
      ) : null}
      <Svg>
        {S.on('9.3s') && !S.on('11.4s', 12) ? <rect x={P.x + 360} y={P.y + 180} width={60} height={60} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={4} opacity={S.lin('9.3s', 8) * (1 - S.lin('11.4s', 12))} /> : null}
        {/* the tree's three boxes */}
        {boxes > 0 ? bx.map((b, i) => {
          const [x0, y1] = PP(P, b.x0, b.y1), [x1, y0] = PP(P, b.x1, b.y0);
          const fillO = (b.c === C.blue ? circ * 0.25 : 0) + (i === 1 ? lit2 * 0.25 : 0);
          return <rect key={i} x={x0 + 3} y={y1 + 3} width={x1 - x0 - 6} height={y0 - y1 - 6} fill={rgba(b.c, fillO)} stroke={lab > 0 ? b.c : C.slate} strokeWidth={4} opacity={boxes} />;
        }) : null}
        {D.cls.map(([a, b, k]: number[], i: number) => <Mk key={i} x={PX(P, a)} y={PY(P, b)} k={k} r={12} o={ptsO * S.lin(0, 12, 4)} />)}
        {S.on('20.4s') ? <circle cx={newPt[0]} cy={newPt[1]} r={13} fill={C.gold} stroke={C.bg} strokeWidth={3} opacity={1 - S.lin('s1', 12)} /> : null}
        {/* the class boundary, then a density bump that is not needed */}
        {S.on('34.2s') ? <path d={`M${x42},${P.y} L${x42},${y455} L${P.x + P.s},${y455}`} fill="none" stroke={C.gold} strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('34.2s', 20)} /> : null}
      </Svg>
      <PlaneL p={P} />
      {boxes > 0 && ptsO < 1 ? <>
        <Txt x={x42} y={P.y - 44} s={26} w={700} c={C.dim} a="c" mono o={1 - ptsO}>4.2</Txt>
        <Txt x={P.x + P.s + 10} y={y455 - 18} s={26} w={700} c={C.dim} mono o={1 - ptsO}>4.55</Txt>
      </> : null}
      {/* right column, part 1 */}
      <div style={{opacity: s0O}}>
        <Say at="4.2s" x={840} y={290} s={32} w={700} c={C.slate} out="11.4s">nearest neighbours, kernels: bins of one fixed size,</Say>
        <Say at="4.2s" d={6} x={840} y={334} s={32} w={700} c={C.slate} out="11.4s">laid down without looking at the labels</Say>
        {S.on('4.2s') && !S.on('11.4s', 10) ? <Illus x={840} y={384} /> : null}
        <Say at="9.3s" x={840} y={430} s={28} w={700} c={C.gold} out="11.4s">one bin</Say>
        <Say at="11.4s" d={10} x={840} y={290} s={32} w={700} c={C.text}>a tree: bins of any size,</Say>
        <Say at="13.2s" x={840} y={334} s={32} w={700} c={C.text}>placed using the labels (entropy, squared error)</Say>
        {[{t: 'x_1 ≤ 4.2?', a: 'no', d: 0}, {t: 'x_2 ≤ 4.55?', a: 'yes', d: 14}].map((g, i) => S.on('20.4s', g.d) ? (
          <div key={i} style={{position: 'absolute', left: 840, top: 420 + i * 76, opacity: S.lin('20.4s', 8, g.d), display: 'flex', gap: 18, alignItems: 'center'}}>
            <span style={{padding: '6px 18px', borderRadius: 999, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.15), ...txt(30, 700, C.text, true)}}>{tx(g.t)}</span>
            <span style={txt(30, 700, C.gold)}>{g.a}</span>
          </div>
        ) : null)}
        <Say at="20.4s" d={30} x={1240} y={478} s={28} w={600} c={C.dim}>a handful of comparisons</Say>
        <Say at="22.6s" x={840} y={600} s={34} w={800} c={C.green}>stored: the tree, not the data</Say>
      </div>
      {/* right column, part 2 */}
      {S.on('s1') ? (
        <>
          <Say at="26.9s" x={840} y={290} s={32} w={700} c={C.blue}>one class, several separate descriptions</Say>
          {S.on('30.6s') ? (() => {
            const p = S.ease('30.6s', 30);
            return (
              <>
                <Oval x={1300} y={420} t="months > 18.5" s={28} c={C.violet} o={S.lin('30.6s', 8)} />
                <div style={{position: 'absolute', left: lerp(840, 1480, p), top: 490, opacity: S.lin('30.6s', 8), padding: '8px 20px', borderRadius: 10, background: C.panel2, border: `2.5px solid ${C.gold}`, ...txt(28, 700, C.gold, true)}}>months 24 · plan B</div>
                <Txt x={840} y={560} s={26} w={600} c={C.dim} o={S.lin('30.6s', 8)}>numbers and categories mix, no conversion</Txt>
                <Illus x={1600} y={350} t="for example" />
              </>
            );
          })() : null}
          <Say at="34.2s" x={840} y={630} s={32} w={700} c={C.gold}>the boundary, modelled directly</Say>
          {S.on('38.8s') ? (() => {
            const o = S.lin('38.8s', 10), x0 = 860, y0 = 820, w = 420;
            let d = '';
            for (let i = 0; i <= 60; i++) { const t = i / 60; d += `${i ? 'L' : 'M'}${x0 + t * w},${y0 - 110 * Math.exp(-((t - 0.45) ** 2) / 0.03)}`; }
            return (
              <>
                <Svg>
                  <g opacity={o}>
                    <line x1={x0} y1={y0} x2={x0 + w} y2={y0} stroke={C.dim} strokeWidth={2} />
                    <path d={d} fill={rgba(C.blue, 0.15)} stroke={rgba(C.blue, 0.6)} strokeWidth={3} />
                    <line x1={x0 - 10} y1={y0 + 10} x2={x0 + w + 10} y2={y0 - 120} stroke={C.red} strokeWidth={5} opacity={S.lin('38.8s', 8, 10)} />
                  </g>
                </Svg>
                <Txt x={1310} y={740} s={30} w={700} c={C.red} o={S.lin('38.8s', 8, 10)}>no p(x | C) needed</Txt>
                <Illus x={1310} y={790} />
              </>
            );
          })() : null}
        </>
      ) : null}
      {/* s2: the bar to clear */}
      {S.on('45.9s') ? <Svg><line x1={100} y1={955} x2={100 + 1720 * S.ease('45.9s', 20)} y2={955} stroke={C.green} strokeWidth={6} strokeLinecap="round" /></Svg> : null}
      <Say at="45.9s" x={100} y={966} s={28} w={800} c={C.green}>tree</Say>
      <Say at="48.3s" x={1820} y={966} s={28} w={700} c={C.text} a="r">any more complicated method has to beat this</Say>
    </>
  );
};

// ---------------------------------------------------------------- F22 Soft trees and forests
const NODE = [470, 330], LL = [260, 620], LR = [680, 620], OUT = [470, 820];
// where the segment from a to b leaves a's shape: an ellipse (rx, ry) or a box (hx, hy)
const rimE = (a: number[], b: number[], rx: number, ry: number) => { const dx = b[0] - a[0], dy = b[1] - a[1]; const t = 1 / Math.hypot(dx / rx, dy / ry); return [a[0] + dx * t, a[1] + dy * t]; };
const rimB = (a: number[], b: number[], hx: number, hy: number) => { const dx = b[0] - a[0], dy = b[1] - a[1]; const t = Math.min(hx / Math.abs(dx || 1e-9), hy / Math.abs(dy || 1e-9)); return [a[0] + dx * t, a[1] + dy * t]; };
const LH = [34 * 3.1 / 2, 34 * 3.1 * 0.4], OH = [36 * 3.1 / 2, 36 * 3.1 * 0.4];
const E_L = [rimE(NODE, LL, 100, 38), rimB(LL, NODE, LH[0], LH[1])], E_R = [rimE(NODE, LR, 100, 38), rimB(LR, NODE, LH[0], LH[1])];
const P_L = [rimB(LL, OUT, LH[0], LH[1]), rimB(OUT, LL, OH[0], OH[1])], P_R = [rimB(LR, OUT, LH[0], LH[1]), rimB(OUT, LR, OH[0], OH[1])];
export const F22: React.FC = () => {
  const S = useS();
  const one = S.on('5.8s') && !S.on('7.8s') ? S.ease('5.8s', 24) : -1;
  const every = S.ease('7.8s', 20);
  const wl = lerp(16, 0.7 * 50, S.ease('16.6s', 16)), wr = lerp(16, 0.3 * 50, S.ease('19.8s', 16));
  const pour = S.ease('23.7s', 20);
  const bag = S.lin('s1', 12);
  const b0 = S.at('27.8s'), b1 = b0 + 96;
  const bOn = S.f >= b0 && S.f < b1;
  const bAmt = clamp01(Math.min((S.f - b0) / 10, (b1 - S.f) / 10)) * 0.85;
  const trees = [1080, 1340, 1600];
  const draw = (i: number) => S.ease('29.2s', 22, i * 8);
  const comb = S.ease('32.3s', 20);
  const sack = 'M1060,300 C1020,330 1000,420 1010,500 C1020,570 1080,590 1170,590 C1260,590 1320,570 1330,500 C1340,420 1320,330 1280,300 L1250,270 L1090,270 Z';
  return (
    <>
      <H color={C.green}>Soft trees and forests</H>
      {/* a soft node */}
      {S.on('3.0s') ? (
        <>
          <Svg>
            {/* edges and bands share one path each: oval rim to leaf-box edge */}
            {[[E_L, 3], [E_R, 3]].map(([e, sw]: any, i) => <line key={i} x1={e[0][0]} y1={e[0][1]} x2={e[1][0]} y2={e[1][1]} stroke={C.slate} strokeWidth={sw} opacity={S.lin('3.0s', 10)} />)}
            <defs>
              <mask id="f22cut" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
                <rect x={0} y={0} width={1920} height={1080} fill="#fff" />
                <ellipse cx={NODE[0]} cy={NODE[1]} rx={100} ry={38} fill="#000" />
                {[LL, LR].map((c, i) => <rect key={i} x={c[0] - LH[0]} y={c[1] - LH[1]} width={LH[0] * 2} height={LH[1] * 2} fill="#000" />)}
                <rect x={OUT[0] - OH[0]} y={OUT[1] - OH[1]} width={OH[0] * 2} height={OH[1] * 2} fill="#000" />
              </mask>
            </defs>
            {/* bands run centre to centre on the edge's own line; the mask trims them flush at the oval rim and the box edges */}
            <g mask="url(#f22cut)">
              {every > 0 ? [[E_L, LL, wl], [E_R, LR, wr]].map(([e, c, w]: any, i) => { const q = mix(NODE as any, c, lerp(e[0][0] === NODE[0] ? 0 : (e[0][0] - NODE[0]) / (c[0] - NODE[0]), 1, every)); return <line key={i} x1={NODE[0]} y1={NODE[1]} x2={q[0]} y2={q[1]} stroke={rgba(C.green, 0.65)} strokeWidth={w} />; }) : null}
              {pour > 0 ? [[LL, P_L, wl], [LR, P_R, wr]].map(([c, e, w]: any, i) => { const t0 = (e[0][0] - c[0]) / (OUT[0] - c[0]); const q = mix(c, OUT as any, lerp(t0, 1, pour)); return <line key={i} x1={c[0]} y1={c[1]} x2={q[0]} y2={q[1]} stroke={rgba(C.green, 0.65)} strokeWidth={w} />; }) : null}
            </g>
            {one >= 0 ? (() => { const q = mix(NODE as any, LL as any, one); return <circle cx={q[0]} cy={q[1]} r={16} fill={C.gold} stroke={C.bg} strokeWidth={3} />; })() : null}
          </Svg>
          <Oval x={NODE[0]} y={NODE[1]} w={200} h={76} t="soft node" s={28} mono={false} c={C.violet} o={S.lin('3.0s', 10)} />
          <Leaf x={LL[0]} y={LL[1]} v="0.2" s={34} c={C.red} o={S.lin('3.0s', 10, 4)} />
          <Leaf x={LR[0]} y={LR[1]} v="0.9" s={34} c={C.green} o={S.lin('3.0s', 10, 6)} />
          <Say at="16.6s" x={(NODE[0] + LL[0]) / 2 - 40} y={(NODE[1] + LL[1]) / 2 - 20} s={32} w={800} c={C.green} a="r" mono>0.7</Say>
          <Say at="19.8s" x={(NODE[0] + LR[0]) / 2 + 40} y={(NODE[1] + LR[1]) / 2 - 20} s={32} w={800} c={C.green} mono>0.3</Say>
          {S.on('23.7s') ? <Leaf x={OUT[0]} y={OUT[1]} v="0.41" s={36} c={C.gold} o={S.lin('23.7s', 10, 14)} /> : null}
          <Say at="23.7s" d={14} x={NODE[0]} y={900} s={34} w={700} c={C.text} a="c" mono>0.7 × 0.2 + 0.3 × 0.9 = 0.41</Say>
          <Say at="7.8s" x={100} y={240} s={28} w={600} c={C.dim}>every branch, each with a probability</Say>
        </>
      ) : null}
      {/* forests: a cloth draw bag */}
      {S.on('s1') ? (
        <>
          <Fx x={980} y={240} w={380} h={380} style={{opacity: bag}} effects={bOn ? [burlap({amount: bAmt, size: 6, roughness: 0.7, seed: 3, color: '#2e2011'})] : []}>
            <svg width={380} height={380} style={{position: 'absolute', left: 0, top: 0}}>
              <path d={sack} transform="translate(-980 -240)" fill="#a9875a" stroke="#6b5230" strokeWidth={4} />
            </svg>
          </Fx>
          <Svg>
            <g opacity={bag}>
              <path d="M1090,270 L1250,270" stroke="#6b5230" strokeWidth={8} strokeLinecap="round" />
              {Array.from({length: 12}, (_, i) => <rect key={i} x={1080 + (i % 4) * 46} y={380 + Math.floor(i / 4) * 52} width={36} height={36} rx={5} fill={C.panel2} stroke={C.slate} strokeWidth={2} />)}
            </g>
            {/* handfuls drawn out, one per tree */}
            {trees.map((tx0, i) => {
              const p = draw(i);
              if (p <= 0) return null;
              return (
                <g key={i}>
                  {[0, 1, 2].map(j => {
                    const q = mix([1150 + j * 20, 420], [tx0 - 40 + j * 40, 680], p);
                    const cols = i === 2 && S.on('31.4s') ? 2 : 4;
                    return <g key={j} transform={`translate(${q[0] - 16} ${q[1] - 16})`}>
                      {[0, 1, 2, 3].map(c => <rect key={c} x={c * 8} y={0} width={7} height={32} fill={c < cols ? C.blue : C.panel} stroke={C.slate} strokeWidth={1} />)}
                    </g>;
                  })}
                  <g opacity={S.lin('29.2s', 10, i * 8 + 12)}><MiniTree x={tx0 - 80} y={730} w={160} h={100} /></g>
                  {comb > 0 ? <line x1={tx0} y1={850} x2={lerp(tx0, 1340, comb)} y2={lerp(850, 920, comb)} stroke={C.gold} strokeWidth={4} /> : null}
                </g>
              );
            })}
            {comb >= 1 ? <circle cx={1340} cy={930} r={16} fill={C.gold} /> : null}
          </Svg>
          <Say at="31.4s" x={1690} y={762} s={24} w={600} c={C.dim}>some inputs</Say>
          <Say at="35.3s" x={1380} y={906} s={34} w={800} c={C.green}>decision forest</Say>
          <Say at="37.8s" x={1380} y={950} s={26} w={600} c={C.text}>usually more accurate</Say>
          <Say at="37.8s" x={1380} y={984} s={26} w={600} c={C.text}>than any one tree in it</Say>
          <Illus x={1660} y={240} />
        </>
      ) : null}
    </>
  );
};
void D; void Mk; void PlaneG;
