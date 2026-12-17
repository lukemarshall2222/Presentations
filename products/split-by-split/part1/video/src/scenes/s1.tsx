// Scenes for section 1: Questions and boxes
import React from 'react';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Tx, Mx, Ic, Oval, Leaf, Edge, kf, lerp, clamp01, PAPER, PAPER2, INK} from '../motifs';

// ---------------------------------------------------------------- F03 Nodes, branches, leaves
const Rail: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; c?: string; o?: number}> = ({x1, y1, x2, y2, p = 1, c = C.slate, o = 1}) => {
  if (p <= 0) return null;
  const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L * 6, ny = (x2 - x1) / L * 6;
  const ex = lerp(x1, x2, p), ey = lerp(y1, y2, p);
  const n = Math.floor(L * p / 22);
  return (
    <g opacity={o}>
      {Array.from({length: n}, (_, i) => { const t = (i + 0.5) * 22 / L; const x = lerp(x1, x2, t), y = lerp(y1, y2, t); return <line key={i} x1={x - nx * 1.6} y1={y - ny * 1.6} x2={x + nx * 1.6} y2={y + ny * 1.6} stroke={rgba(c, 0.45)} strokeWidth={3} />; })}
      <line x1={x1 + nx} y1={y1 + ny} x2={ex + nx} y2={ey + ny} stroke={c} strokeWidth={3} />
      <line x1={x1 - nx} y1={y1 - ny} x2={ex - nx} y2={ey - ny} stroke={c} strokeWidth={3} />
    </g>
  );
};
/** A points switch: a short lever inside a node, thrown left (-1) or right (+1). */
const Switch: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g transform={`translate(${x} ${y + 46}) rotate(${t * 34})`}>
    <line x1={0} y1={0} x2={0} y2={18} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
    <circle cx={0} cy={0} r={5} fill={C.text} />
  </g>
);
export const F03: React.FC = () => {
  const S = useS();
  const R = [560, 330], A = [280, 560], N = [840, 560], B = [700, 790], Cc = [980, 790], A1 = [170, 790], A2 = [400, 790];
  const tree = S.sp('s1');
  const e = (k: number) => S.lin('s1', 12, 6 + k * 4);
  // the mail car: enters at the root, rolls down outcome 2, then left at f₂ into a leaf
  const t0 = S.at('9.92s'), t1 = t0 + 14, t2 = t1 + 34, t3 = S.at('14.16s');
  const carX = kf(S.f, [t0, t1, t2, t3], [R[0] - 330, R[0], N[0], B[0]]);
  const carY = kf(S.f, [t0, t1, t2, t3], [R[1] + 60, R[1] + 60, N[1] + 60, B[1] - 62]);
  const sw1 = kf(S.f, [t1 - 6, t1 + 2], [0, -1]), sw2 = kf(S.f, [t2 - 6, t2 + 2], [0, 1]);
  // s2: leaves open into regions of a small plane
  const PX = 1240, PY = 330, PS = 520, cut1 = PX + 0.42 * PS, cut2 = PY + 0.5 * PS;
  const open = S.ease('s2', 26);
  const regions = [
    {from: A, c: C.blue, r: [PX, PY, cut1 - PX, PS]},
    {from: B, c: C.green, r: [cut1, cut2, PX + PS - cut1, PY + PS - cut2]},
    {from: Cc, c: C.gold, r: [cut1, PY, PX + PS - cut1, cut2 - PY]},
  ];
  const grow = S.ease('29.6s', 20);
  const aSplit = PY + 0.36 * PS;
  return (
    <>
      <H color={C.violet}>Nodes, branches, leaves</H>
      <Svg>
        <g opacity={tree}>
          <Rail x1={R[0] - 70} y1={R[1] + 36} x2={A[0]} y2={A[1] - 50} p={e(0)} />
          <Rail x1={R[0] + 70} y1={R[1] + 36} x2={N[0]} y2={N[1] - 46} p={e(1)} />
          <Rail x1={N[0] - 50} y1={N[1] + 40} x2={B[0]} y2={B[1] - 50} p={e(2)} />
          <Rail x1={N[0] + 50} y1={N[1] + 40} x2={Cc[0]} y2={Cc[1] - 50} p={e(3)} />
          {grow > 0 ? <>
            <Rail x1={A[0] - 40} y1={A[1] + 40} x2={A1[0]} y2={A1[1] - 50} p={grow} />
            <Rail x1={A[0] + 40} y1={A[1] + 40} x2={A2[0]} y2={A2[1] - 50} p={grow} />
          </> : null}
        </g>
      </Svg>
      <Oval x={R[0]} y={R[1]} w={250} o={tree} glow={S.lin('5.36s', 10)} style={{fontFamily: FONT, fontStyle: 'italic'}}><Mx t="f_1(x)" /></Oval>
      <Oval x={N[0]} y={N[1]} w={250} o={S.sp('s1', 8)} style={{fontFamily: FONT, fontStyle: 'italic'}}><Mx t="f_2(x)" /></Oval>
      <Leaf x={A[0]} y={A[1]} c={C.blue} o={S.sp('s1', 10) * (1 - grow)} />
      <Oval x={A[0]} y={A[1]} w={230} o={grow} style={{fontFamily: FONT, fontStyle: 'italic'}}><Mx t="f_3(x)" /></Oval>
      <Leaf x={B[0]} y={B[1]} c={C.green} o={S.sp('s1', 12)}>{S.on('17.36s') ? <span style={{opacity: S.lin('17.36s', 8)}}><Ic k={0} s={0.9} /></span> : null}</Leaf>
      <Leaf x={Cc[0]} y={Cc[1]} c={C.gold} w={120} o={S.sp('s1', 14)} s={38}>{S.on('19.36s') ? <span style={{opacity: S.lin('19.36s', 8)}}>1.7</span> : null}</Leaf>
      <Leaf x={A1[0]} y={A1[1]} c={C.teal} o={grow} />
      <Leaf x={A2[0]} y={A2[1]} c={C.blue} o={grow} />
      <Svg>
        {S.on('s1') ? <><Switch x={R[0]} y={R[1]} t={sw1} /><Switch x={N[0]} y={N[1]} t={sw2} /></> : null}
      </Svg>
      <Tx x={720} y={R[1]} s={30} c={C.violet} w={700} mid at="3.64s">decision node: a test</Tx>
      <Tx x={(R[0] - 70 + A[0]) / 2 - 40} y={(R[1] + A[1]) / 2 - 6} s={26} c={C.dim} a="r" mid at="8.24s" style={{fontStyle: 'italic'}}>outcome 1</Tx>
      <Tx x={(R[0] + 70 + N[0]) / 2 + 40} y={(R[1] + N[1]) / 2 - 6} s={26} c={C.dim} mid at="8.24s" style={{fontStyle: 'italic'}}>outcome 2</Tx>
      <Tx x={B[0]} y={B[1] + 56} s={26} c={C.dim} a="c" at="17.36s">a class</Tx>
      <Tx x={Cc[0]} y={Cc[1] + 56} s={26} c={C.dim} a="c" at="19.36s">a number</Tx>
      {S.on('9.92s') && S.f <= t3 + 400 ? (
        <div style={{position: 'absolute', left: carX - 34, top: carY - 22, width: 68, height: 44, borderRadius: 8, background: C.panel2, border: `3px solid ${C.text}`, opacity: S.lin('9.92s', 6) * (1 - S.lin('s2', 10)),
          display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: 40, height: 26, background: PAPER, borderRadius: 3, border: `2px solid ${PAPER2}`, position: 'relative'}}>
            <svg width={40} height={26} style={{position: 'absolute', left: -2, top: -2}}><polyline points="2,2 20,14 38,2" fill="none" stroke="#a3926b" strokeWidth={2} /></svg>
          </div>
        </div>
      ) : null}
      <Illus x={R[0] - 520} y={R[1] + 46} t="an input, for example" at="9.92s" />
      <Illus x={Cc[0] + 70} y={Cc[1] - 20} t="for example" at="19.36s" />
      {/* s2: leaves open into regions */}
      {S.on('s2') ? <>
        <Svg>
          <rect x={PX} y={PY} width={PS} height={PS} fill={rgba(C.panel, 0.6)} stroke={C.slate} strokeWidth={2.5} opacity={S.lin('s2', 10)} />
          {regions.map((g, i) => {
            const [rx, ry, rw, rh] = g.r;
            const x = lerp(g.from[0] - 46, rx, open), y = lerp(g.from[1] - 46, ry, open), w = lerp(92, rw, open), h = lerp(92, rh, open);
            if (i === 0 && grow > 0) {
              return <g key={i}>
                <rect x={rx + 4} y={ry + 4} width={rw - 8} height={aSplit - ry - 8} rx={8} fill={rgba(C.teal, 0.28)} stroke={C.teal} strokeWidth={3} opacity={grow} />
                <rect x={rx + 4} y={lerp(ry + 4, aSplit + 4, grow)} width={rw - 8} height={lerp(rh - 8, PY + PS - aSplit - 8, grow)} rx={8} fill={rgba(C.blue, 0.28)} stroke={C.blue} strokeWidth={3} />
              </g>;
            }
            return <rect key={i} x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx={8} fill={rgba(g.c, 0.28)} stroke={g.c} strokeWidth={3} opacity={Math.min(1, open * 3)} />;
          })}
        </Svg>
        <Tx x={PX + PS + 12} y={PY + PS} s={30} c={C.dim} w={700} mid o={S.lin('s2', 10)} style={{fontStyle: 'italic'}}><Mx t="x_1" /></Tx>
        <Tx x={PX} y={PY - 24} s={30} c={C.dim} w={700} mid o={S.lin('s2', 10)} style={{fontStyle: 'italic'}}><Mx t="x_2" /></Tx>
        <Tx x={PX + PS / 2} y={PY + PS + 34} s={30} c={C.text} w={600} a="c" at="22.16s">each leaf owns a region of input space</Tx>
      </> : null}
      <Tx x={560} y={878} s={36} c={C.green} w={700} a="c" at="34.48s"><b>nonparametric:</b> <span style={{color: C.text, fontWeight: 500}}>no shape fixed in advance</span></Tx>
    </>
  );
};

// ---------------------------------------------------------------- F04 One input per question (a guillotine trimmer)
const SW = 600, SH = 480, BX = 960, SX0 = BX - 270, SY0 = 330;
type Pc = {id: string; x: number; y: number; w: number; h: number};
const PIECES: Pc[] = [
  {id: 'A', x: 0, y: 0, w: 270, h: 480},
  {id: 'RT', x: 270, y: 0, w: 330, h: 210},
  {id: 'RB1', x: 270, y: 210, w: 160, h: 270},
  {id: 'RB2', x: 430, y: 210, w: 170, h: 270},
];
const Print: React.FC = () => (
  <div style={{position: 'absolute', left: 0, top: 0, width: SW, height: SH, background: '#232833'}}>
    <svg width={SW} height={SH} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: 9}, (_, i) => <line key={'v' + i} x1={60 + i * 60} y1={0} x2={60 + i * 60} y2={SH} stroke={rgba(C.slate, 0.12)} strokeWidth={1.5} />)}
      {Array.from({length: 7}, (_, i) => <line key={'h' + i} x1={0} y1={60 + i * 60} x2={SW} y2={60 + i * 60} stroke={rgba(C.slate, 0.12)} strokeWidth={1.5} />)}
      <line x1={40} y1={440} x2={570} y2={440} stroke={C.slate} strokeWidth={3} />
      <line x1={40} y1={440} x2={40} y2={24} stroke={C.slate} strokeWidth={3} />
    </svg>
    <div style={{position: 'absolute', left: 548, top: 400, color: C.dim, fontFamily: FONT, fontSize: 30, fontWeight: 700, fontStyle: 'italic'}}><Mx t="x_1" /></div>
    <div style={{position: 'absolute', left: 52, top: 14, color: C.dim, fontFamily: FONT, fontSize: 30, fontWeight: 700, fontStyle: 'italic'}}><Mx t="x_2" /></div>
  </div>
);
export const F04: React.FC = () => {
  const S = useS();
  const f = S.f;
  const cards = 1 - S.lin('s1', 12);
  // trimmer timeline
  const F0 = S.at('s1'), C1 = S.at('25.44s'), C2 = S.at('28.24s'), FIN = S.at('31.52s');
  const blade = (c: number) => kf(f, [c, c + 6, c + 12, c + 20], [0, 1, 1, 0]);
  const bladeP = Math.max(blade(C1), blade(C2 + 16), blade(C2 + 58));
  const enter = kf(f, [F0, F0 + 18], [-1000, 0]);
  const cut = (n: number) => f >= [C1 + 4, C2 + 20, C2 + 62][n];
  const rot = kf(f, [C2, C2 + 14, C2 + 30, C2 + 44], [0, -90, -90, 0]);
  const rdx = kf(f, [C2, C2 + 14, C2 + 30, C2 + 44], [0, -135, -135, 0]);
  const pose = (id: string) => {
    let dx = enter, dy = 0, r = 0;
    if (id === 'A') dx += kf(f, [C1 + 14, C1 + 30, FIN, FIN + 20], [0, -280, -280, -8]);
    else {
      r = rot; dx += rdx;
      if (id === 'RT') { dx += kf(f, [C2 + 22, C2 + 28], [0, -14]) * (f < C2 + 44 ? 1 : 0) + kf(f, [C2 + 44, C2 + 56, FIN, FIN + 20], [0, 200, 200, 0]); dy += kf(f, [C2 + 44, C2 + 56, FIN, FIN + 20], [0, -24, -24, -4]); }
      else {
        dx += kf(f, [C2 + 44, C2 + 56, FIN, FIN + 20], [0, -160, -160, 0]); dy += kf(f, [FIN, FIN + 20], [0, 4]);
        if (id === 'RB2') dx += kf(f, [C2 + 64, C2 + 72, FIN, FIN + 20], [0, 14, 14, 8]);
      }
    }
    return {dx, dy, r};
  };
  const RCX = 435, RCY = 240;
  const tick = S.lin('32.64s', 16);
  const side = (on: boolean) => `3px solid ${on ? C.text : 'transparent'}`;
  const edges: Record<string, [boolean, boolean, boolean, boolean]> = {
    A: [true, cut(0), true, true],
    RT: [true, true, cut(1), cut(0)],
    RB1: [cut(1), cut(2), true, cut(0)],
    RB2: [cut(1), true, true, cut(2)],
  };
  return (
    <>
      <H color={C.violet}>One input per question</H>
      {cards > 0 ? <div style={{opacity: cards}}>
        {/* a number */}
        <div style={{position: 'absolute', left: 100, top: 250, width: 800, height: 520, borderRadius: 22, background: rgba(C.panel2, 0.85), border: `2px solid ${C.line}`}} />
        <Tx x={130} y={268} s={30} c={C.dim} w={700}>a number</Tx>
        <Svg>
          <line x1={160} y1={650} x2={840} y2={650} stroke={C.slate} strokeWidth={4} />
          {S.on('12.48s') ? <>
            <rect x={160} y={630} width={340} height={40} fill={rgba(C.gold, 0.25 * S.lin('12.48s', 10))} />
            <rect x={500} y={630} width={340} height={40} fill={rgba(C.blue, 0.3 * S.lin('12.48s', 10))} />
          </> : null}
          {S.on('6.72s') ? <polygon points={`500,${650 - 4} ${486},${618} ${514},${618}`} fill={C.violet} transform={`translate(0 ${(1 - S.sp('6.72s')) * -60})`} opacity={S.lin('6.72s', 6)} /> : null}
          {S.on('10.16s') ? <g opacity={S.lin('10.16s', 10)}>
            <Edge x1={440} y1={474} x2={330} y2={610} />
            <Edge x1={560} y1={474} x2={670} y2={610} />
          </g> : null}
        </Svg>
        <Tx x={850} y={650} s={30} c={C.dim} w={700} mid style={{fontStyle: 'italic'}}><Mx t="x_j" /></Tx>
        <Tx x={500} y={680} s={32} c={C.violet} w={700} a="c" at="6.72s"><Mx t="w_m0" /></Tx>
        <Oval x={500} y={430} w={340} h={96} s={40} o={S.sp('10.16s')} style={{fontFamily: FONT, fontStyle: 'italic'}}><Mx t="x_j > w_m0" /></Oval>
        <YN0 x={350} y={535} t="No" at="10.16s" />
        <YN0 x={650} y={535} t="Yes" at="10.16s" />
        <Tx x={500} y={800} s={34} c={C.green} w={700} a="c" at="12.48s">binary split: a cut straight across one axis</Tx>
        {/* a category */}
        <div style={{position: 'absolute', left: 1000, top: 250, width: 820, height: 520, borderRadius: 22, background: rgba(C.panel2, 0.85), border: `2px solid ${C.line}`}} />
        <Tx x={1030} y={268} s={30} c={C.dim} w={700}>a category</Tx>
        <Oval x={1410} y={430} w={260} h={96} s={40} o={S.sp('17.12s')} style={{fontFamily: FONT}}>colour?</Oval>
        <Svg>
          {[['19.12s', 1170, C.red], ['19.72s', 1410, C.blue], ['20.16s', 1650, C.green]].map(([k, x, c]) => S.on(k as string) ? (
            <g key={k as string}>
              <Edge x1={1410} y1={478} x2={x as number} y2={590} p={S.ease(k as string, 8)} />
              <rect x={(x as number) - 45} y={590} width={90} height={70} rx={8} fill={rgba(c as string, 0.5)} stroke={c as string} strokeWidth={3} opacity={S.lin(k as string, 8, 4)} />
            </g>
          ) : null)}
        </Svg>
        <Tx x={1170} y={672} s={28} c={C.red} w={700} a="c" at="19.12s">red</Tx>
        <Tx x={1410} y={672} s={28} c={C.blue} w={700} a="c" at="19.72s">blue</Tx>
        <Tx x={1650} y={672} s={28} c={C.green} w={700} a="c" at="20.16s">green</Tx>
        <Tx x={1410} y={800} s={34} c={C.green} w={700} a="c" at="22.44s">n-way split: one branch per value</Tx>
      </div> : null}
      {/* s1: the trimmer */}
      {S.on('s1') ? <>
        <Illus x={1560} y={250} at="s1" />
        {PIECES.map(p => {
          const {dx, dy, r} = pose(p.id);
          const [t, rr, b, l] = edges[p.id];
          return (
            <div key={p.id} style={{position: 'absolute', left: SX0 + p.x, top: SY0 + p.y, width: p.w, height: p.h, overflow: 'hidden',
              transform: `translate(${dx}px, ${dy}px) rotate(${r}deg)`, transformOrigin: `${RCX - p.x}px ${RCY - p.y}px`, boxShadow: '0 16px 36px rgba(0,0,0,0.4)'}}>
              <div style={{position: 'absolute', left: -p.x, top: -p.y}}><Print /></div>
              <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderTop: side(t), borderRight: side(rr), borderBottom: side(b), borderLeft: side(l)}} />
            </div>
          );
        })}
        <Svg>
          <g opacity={1 - S.lin('31.52s', 12)}>
            <rect x={BX - 70} y={262} width={140} height={34} rx={8} fill="#3a4150" stroke={C.slate} strokeWidth={2} />
            <rect x={BX - 6} y={296} width={12} height={8 + 540 * bladeP} rx={3} fill="#d6dce8" />
            <line x1={BX} y1={850} x2={BX} y2={870} stroke={C.slate} strokeWidth={4} />
          </g>
          {tick > 0 ? PIECES.map((p, i) => {
            const {dx, dy} = pose(p.id);
            const x = SX0 + p.x + dx, y = SY0 + p.y + dy;
            const mids: [number, number, number, number][] = [[x + p.w / 2, y, 0, 1], [x + p.w, y + p.h / 2, 1, 0], [x + p.w / 2, y + p.h, 0, 1], [x, y + p.h / 2, 1, 0]];
            return mids.map(([mx, my, hx, hy], j) => {
              const o = S.lin('32.64s', 6, (i * 4 + j) * 1.5);
              return <line key={`${i}${j}`} x1={mx - hx * 12} y1={my - hy * 12} x2={mx + hx * 12} y2={my + hy * 12} stroke={C.green} strokeWidth={5} strokeLinecap="round" opacity={o} />;
            });
          }) : null}
        </Svg>
        <Tx x={960} y={900} s={36} c={C.green} w={700} a="c" at="32.64s">every leaf: a box with sides parallel to the axes</Tx>
      </> : null}
    </>
  );
};
const YN0: React.FC<{x: number; y: number; t: string; at: string}> = ({x, y, t, at}) => (
  <Tx x={x} y={y} s={26} c={C.dim} w={600} a="c" mid at={at} style={{fontStyle: 'italic'}}>{t}</Tx>
);

// ---------------------------------------------------------------- F05 Greedy, on purpose
type Shape = {n: number; nodes: [number, number, boolean][]; edges: [number, number][]};
const T7: Shape = {n: 7, nodes: [[0, 0, true], [-110, 110, true], [110, 110, true], [-165, 220, false], [-55, 220, false], [55, 220, false], [165, 220, false]], edges: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]};
const T5: Shape = {n: 5, nodes: [[0, 0, true], [-90, 110, false], [90, 110, true], [30, 220, false], [150, 220, false]], edges: [[0, 1], [0, 2], [2, 3], [2, 4]]};
const T3: Shape = {n: 3, nodes: [[0, 0, true], [-80, 110, false], [80, 110, false]], edges: [[0, 1], [0, 2]]};
const MiniTree: React.FC<{t: Shape; x: number; y: number; o?: number}> = ({t, x, y, o = 1}) => (
  <g opacity={o}>
    {t.edges.map(([a, b], i) => <line key={i} x1={x + t.nodes[a][0]} y1={y + t.nodes[a][1]} x2={x + t.nodes[b][0]} y2={y + t.nodes[b][1]} stroke={C.slate} strokeWidth={3} />)}
    {t.nodes.map(([nx, ny, inner], i) => inner
      ? <ellipse key={'n' + i} cx={x + nx} cy={y + ny} rx={40} ry={24} fill={rgba(C.violet, 0.3)} stroke={C.violet} strokeWidth={3} />
      : <rect key={'n' + i} x={x + nx - 24} y={y + ny - 24} width={48} height={48} rx={7} fill={rgba(C.green, 0.18)} stroke={C.green} strokeWidth={3} />)}
  </g>
);
/** A flap over a node's question that swings up through the node and latches behind it (0 → 1). */
const FlapNode: React.FC<{x: number; y: number; grow: number; latch: number; label: string}> = ({x, y, grow, latch, label}) => {
  if (grow <= 0) return null;
  const sw = clamp01(latch * 1.25), click = clamp01((latch - 0.8) * 5);
  return (
    <div style={{position: 'absolute', left: x - 120, top: y - 40, width: 240, height: 80, opacity: Math.min(1, grow * 1.5), transform: `scale(${0.7 + 0.3 * grow})`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.16 + 0.14 * click), display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text, fontFamily: MONO, fontSize: 30, fontWeight: 700}}>
        <span style={{opacity: Math.max(click, sw > 0.5 ? 1 : 0), color: C.text}}>{label}</span>
      </div>
      <div style={{position: 'absolute', left: 64, top: 12, width: 112, height: 56, perspective: 320}}>
        <div style={{width: 112, height: 56, background: PAPER, border: `2px solid ${PAPER2}`, borderRadius: 6, transformOrigin: '50% 0', transform: `rotateX(${sw * 172}deg)`, opacity: 1 - 0.75 * sw,
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: INK, fontFamily: MONO, fontSize: 30, fontWeight: 800}}>{sw < 0.5 ? '?' : ''}</div>
      </div>
      {click > 0 ? <div style={{position: 'absolute', left: 108, top: -12, width: 24, height: 16, borderRadius: 5, background: C.violet, transform: `scale(${0.4 + 0.6 * click + 0.3 * Math.sin(click * Math.PI)})`}} /> : null}
    </div>
  );
};
export const F05: React.FC = () => {
  const S = useS();
  const part1 = 1 - S.lin('s2', 12);
  const slots = [420, 960, 1500];
  const re = S.ease('5.44s', 22);
  const xs = {t5: lerp(slots[0], slots[1], re), t3: lerp(slots[1], slots[2], re), t7: lerp(slots[2], slots[0], re)};
  const fwd = S.ease('7.44s', 16);
  const dimBig = 1 - 0.55 * fwd;
  // the fan of candidate shapes
  const fanOn = S.on('s1');
  const tStop = Math.min(S.f, S.at('14.88s'));
  const nFan = fanOn ? Math.min(900, Math.floor(2 ** ((tStop - S.at('s1')) / 7.5))) : 0;
  const fanDim = 1 - 0.7 * S.lin('14.88s', 12);
  const GA = 2.39996;
  // s2: one-way flaps
  const R = [960, 400], K = [[620, 590], [1300, 590]], G = [[450, 780], [790, 780], [1130, 780], [1470, 780]];
  const l0 = S.at('21.52s'), l1 = S.at('26.52s');
  const latch = (k: number, d: number) => S.lin(k, 16, d);
  const back = kf(S.f, [S.at('30.56s'), S.at('30.56s', 14), S.at('30.56s', 20), S.at('30.56s', 30)], [0, 1, 0.82, 0.82]);
  return (
    <>
      <H color={C.violet}>Greedy, on purpose</H>
      {part1 > 0 ? <div style={{opacity: part1}}>
        <Svg>
          <defs><clipPath id="fan05"><rect x={0} y={232} width={1920} height={780} /></clipPath></defs>
          <g clipPath="url(#fan05)">
          {Array.from({length: nFan}, (_, i) => {
            const a = i * GA, r = 90 + 62 * Math.sqrt(i);
            const x = xs.t3 + Math.cos(a) * r, y = 520 + Math.sin(a) * r * 0.8, s = 0.55 + 0.35 * ((i * 7) % 5) / 4;
            const sh = i % 3;
            return <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.55 * fanDim} stroke={C.slate} strokeWidth={3} fill="none">
              <line x1={0} y1={-14} x2={-16} y2={8} /><line x1={0} y1={-14} x2={16} y2={8} />
              {sh > 0 ? <><line x1={16} y1={8} x2={6} y2={26} /><line x1={16} y1={8} x2={26} y2={26} /></> : null}
              {sh > 1 ? <><line x1={-16} y1={8} x2={-26} y2={26} /><line x1={-16} y1={8} x2={-6} y2={26} /></> : null}
            </g>;
          })}
          </g>
        </Svg>
        {[['t7', T7], ['t5', T5], ['t3', T3]].map(([k, t]) => {
          const x = xs[k as 't7'];
          const small = k === 't3';
          const sc = small ? 1 + 0.12 * fwd : 1;
          const o = (small ? 1 : dimBig) * S.lin(0, 12, k === 't7' ? 8 : k === 't5' ? 0 : 4) * (small ? 1 : 1 - 0.5 * (fanOn ? S.lin('s1', 12) : 0));
          return (
            <div key={k as string} style={{position: 'absolute', left: x - 230, top: 280, width: 460, height: 470, opacity: o, transform: `scale(${sc})`, borderRadius: 22, background: rgba(C.panel2, 0.92), border: `2px solid ${small && fwd > 0 ? rgba(C.green, fwd) : C.line}`}}>
              <svg width={460} height={330} style={{position: 'absolute', left: 0, top: 40}}><MiniTree t={t as Shape} x={230} y={40} /></svg>
              <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', color: C.text, fontFamily: FONT, fontSize: 32, fontWeight: 800}}>{(t as Shape).n} nodes</div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 392, textAlign: 'center', color: C.dim, fontFamily: FONT, fontSize: 26, fontWeight: 600}}>fits every training point</div>
            </div>
          );
        })}
        <Illus x={1660} y={210} at={0} d={6} />
        <Tx x={960} y={830} s={34} c={C.text} w={600} a="c" at="5.44s" out="s1"><span style={{color: C.green, fontWeight: 800}}>smaller is better:</span> fewer questions, simpler answers</Tx>
        <Tx x={960} y={830} s={38} c={C.text} w={700} a="c" at="12.08s" style={{background: rgba(C.bg, 0.92), padding: '6px 22px', borderRadius: 12}}>finding the smallest: <span style={{color: C.red}}>NP-complete</span></Tx>
      </div> : null}
      {S.on('s2') ? <>
        <Svg>
          {K.map(([x, y], i) => <Edge key={'k' + i} x1={R[0] + (i ? 80 : -80)} y1={R[1] + 30} x2={x} y2={y - 40} p={S.lin(l0, 12, 16 + i * 4)} />)}
          {G.map(([x, y], i) => { const par = K[i >> 1]; return <Edge key={'g' + i} x1={par[0] + (i % 2 ? 70 : -70)} y1={par[1] + 30} x2={x} y2={y - 40} p={S.lin(l1, 12, 30 + i * 6)} />; })}
          {back > 0 ? <path d={`M 1300 ${546} Q 1250 ${350} ${lerp(1300, 1000, back)} ${lerp(546, 370, back)}`} fill="none" stroke={C.red} strokeWidth={5} strokeLinecap="round" strokeDasharray="12 8" /> : null}
        </Svg>
        <FlapNode x={R[0]} y={R[1]} grow={S.sp('s2')} latch={latch('21.52s', 0)} label="best" />
        {K.map(([x, y], i) => <FlapNode key={'K' + i} x={x} y={y} grow={S.sp(l0, 24 + i * 4)} latch={latch('26.52s', i * 12)} label="best" />)}
        {G.map(([x, y], i) => <FlapNode key={'G' + i} x={x} y={y} grow={S.sp(l1, 40 + i * 6)} latch={latch('26.52s', 44 + i * 8)} label="best" />)}
        <Tx x={960} y={890} s={40} c={C.green} w={800} a="c" at="32.16s">best split now · never look back</Tx>
      </> : null}
    </>
  );
};
