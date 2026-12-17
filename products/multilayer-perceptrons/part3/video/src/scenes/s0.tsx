// Scenes for section 0: Cold open
import React from 'react';
import {C, MONO, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {D, E8, GRID, TRUE, Pl, PX, PY, Frame8, Pts8, linePath, interpAt, Lb, Unit, colY, Wires, Pill, Shelf, Spine, Cells, txt, lerp, clamp01, smooth} from '../motifs';

/** A small network icon 1–H–1 in a card; lit is 0..1 in colour c. */
const NetIcon: React.FC<{x: number; y: number; H: number; c: string; lit: number; o: number; label: string}> = ({x, y, H: nh, c, lit, o, label}) => {
  const w = 460, h = 190;
  const xi = x + 70, xh = x + 230, xo = x + 390, cy = y + h / 2;
  const hs = colY(nh, cy, nh > 4 ? 19 : 46).map(v => [xh, v] as [number, number]);
  const col = lit > 0.01 ? c : C.dim;
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={w} height={h} rx={18} fill={rgba(C.panel2, 0.9)} stroke={rgba(col, 0.35 + 0.6 * lit)} strokeWidth={2.5 + 1.5 * lit} />
      <Wires a={[[xi, cy]]} b={hs} c={col} o={0.35 + 0.4 * lit} w={2} />
      <Wires a={hs} b={[[xo, cy]]} c={col} o={0.35 + 0.4 * lit} w={2} />
      <Unit x={xi} y={cy} r={14} c={lit > 0.01 ? C.blue : C.dim} />
      {hs.map(([a, b], i) => <Unit key={i} x={a} y={b} r={nh > 4 ? 8 : 14} c={lit > 0.01 ? C.cyan : C.dim} fill={0.2 + 0.3 * lit} />)}
      <Unit x={xo} y={cy} r={14} c={lit > 0.01 ? C.violet : C.dim} />
      <text x={x + w / 2} y={y + h + 40} textAnchor="middle" fill={col} fontFamily={MONO} fontWeight={700} fontSize={30}>{label}</text>
    </g>
  );
};

const P01: Pl = {x: 150, y: 260, w: 1060, h: 660, x0: -0.5, x1: 0.5, y0: -2, y1: 2};

export const F01: React.FC = () => {
  const S = useS();
  const p = P01;
  const drop = S.lin('0.64s', 30);
  const trueO = S.lin('2.08s', 20) * 0.55;
  const icons = S.lin('3.68s', 14);
  const litA = S.lin('6.36s', 10), litB = S.lin('12.64s', 10);
  // the smooth fit draws left to right; its misses as short ticks
  const gUpto = lerp(-0.5, 0.5, S.ease('8.68s', 30));
  const ticks = S.lin('9.48s', 14);
  // the thread: first through the eyes (the part near the data), then the loops
  const thUpto = lerp(-0.5, 0.5, S.lin('16.92s', 42));
  const loopUpto = lerp(-0.5, 0.5, S.lin('18.48s', 36));
  const near = (y: number) => Math.abs(y) <= 1.25;
  const far = (y: number) => Math.abs(y) >= 1.2;
  const fresh = S.lin('25.44s', 40);
  const hair = S.lin('29.60s', 16);
  const fitEnd: number[] = E8.fit_end;
  const swingX = (x: number) => Math.abs(interpAt(GRID, fitEnd, x)) > 1.3;
  return (
    <>
      <H color={C.blue}>Two fits, eight points</H>
      <Svg>
        <Frame8 p={p} o={S.lin(0, 12)} />
        {/* the 300 fresh points */}
        {fresh > 0 ? D.fresh.x.map((x: number, i: number) => {
          const t = clamp01(fresh * 1.5 - (i % 30) / 30 * 0.5);
          return t > 0 ? <circle key={i} cx={PX(p, x)} cy={PY(p, D.fresh.r[i])} r={4} fill={C.dim} opacity={0.5 * t} /> : null;
        }) : null}
        {/* the true curve */}
        <path d={linePath(p, GRID, TRUE)} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="10 9" opacity={trueO} />
        {/* the smooth fit and its small misses */}
        {S.on('8.68s') ? <path d={linePath(p, GRID, E8.fit_h2, gUpto)} fill="none" stroke={C.green} strokeWidth={5} strokeLinecap="round" /> : null}
        {ticks > 0 ? E8.xs.map((x: number, i: number) => (
          <line key={i} x1={PX(p, x)} y1={PY(p, E8.rs[i])} x2={PX(p, x)} y2={lerp(PY(p, E8.rs[i]), PY(p, interpAt(GRID, E8.fit_h2, x)), ticks)} stroke={C.green} strokeWidth={3} opacity={0.9} />
        )) : null}
        {/* hairlines from the loops down to the fresh points beneath them */}
        {hair > 0 ? D.fresh.x.map((x: number, i: number) => {
          if (!swingX(x)) return null;
          const yc = Math.max(p.y0, Math.min(p.y1, interpAt(GRID, fitEnd, x)));
          return <line key={i} x1={PX(p, x)} y1={PY(p, yc)} x2={PX(p, x)} y2={lerp(PY(p, yc), PY(p, D.fresh.r[i]), hair)} stroke={C.rose} strokeWidth={1.2} opacity={0.32} />;
        }) : null}
        {/* the thread through the eye of every point */}
        {S.on('16.92s') ? <path d={linePath(p, GRID, fitEnd, thUpto, near)} fill="none" stroke={C.rose} strokeWidth={4} strokeLinecap="round" /> : null}
        {S.on('18.48s') ? <path d={linePath(p, GRID, fitEnd, loopUpto, far)} fill="none" stroke={C.rose} strokeWidth={4} strokeLinecap="round" /> : null}
        <Pts8 p={p} drop={drop} r={11} />
        {S.on('16.92s') ? E8.xs.map((x: number, i: number) => {
          // each point is an eye: a ring that closes round the thread as it passes
          const passed = clamp01((thUpto - x) / 0.06);
          const appear = S.lin('16.92s', 8);
          const r = lerp(24, 15, smooth(passed));
          return <circle key={i} cx={PX(p, x)} cy={PY(p, E8.rs[i])} r={r} fill="none" stroke={C.rose} strokeWidth={lerp(2, 3.5, passed)} opacity={appear * (0.4 + 0.6 * passed)} />;
        }) : null}
        <NetIcon x={1340} y={270} H={2} c={C.green} lit={litA} o={icons} label="1–2–1" />
        <NetIcon x={1340} y={590} H={8} c={C.rose} lit={litB} o={icons} label="1–8–1" />
      </Svg>
      <Lb x={PX(p, -0.36)} y={PY(p, -1.3)} at="2.08s" s={26} w={600} c={C.dim}>the true curve</Lb>
      <Lb x={1570} y={890} at="14.56s" s={28} w={700} c={C.rose} center>20,000 passes</Lb>
      {S.on('27.68s') ? <Pill x={1570} y={520} c={C.green} o={S.lin('27.68s', 12)} s={26} center>error on 300 fresh points: <span style={{fontFamily: MONO, color: C.green}}>0.23</span></Pill> : null}
      {S.on('30.64s') ? <Pill x={1570} y={942} c={C.rose} o={S.lin('30.64s', 12)} s={26} center>error on 300 fresh points: <span style={{fontFamily: MONO, color: C.rose}}>2.97</span></Pill> : null}
      <Illus x={p.x} y={p.y + p.h + 44} t="one simulation" at="3.68s" />
      <Illus x={p.x + 230} y={p.y + p.h + 44} t="illustration: the thread" at="16.92s" />
    </>
  );
};

const AISLES = [
  {n: 1, t: 'How big, how long', on: '3.12s'},
  {n: 2, t: 'The hidden space', on: '8.48s'},
  {n: 3, t: 'Autoencoders', on: '12.00s'},
  {n: 4, t: 'Word vectors', on: '17.28s'},
];
// a small handwritten 8 x 8 digit for aisle 2's icon
const ICON = D.aeimg.x;

export const F02: React.FC = () => {
  const S = useS();
  const gilt = S.lin('0.48s', 24);
  const board = S.ease('s1', 18);
  return (
    <>
      <Shelf x={130} y={930} w={400} o={S.lin(0, 10)} />
      <Spine x={250} y={930} w={160} h={700} c="#3d3353" t="What the Middle Learns" s={56} gilt={gilt} o={S.lin(0, 10)} />
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: 640, top: 180, width: 1160, height: 760, opacity: board, transform: `translateY(${(1 - board) * 30}px)`, borderRadius: 22, background: 'linear-gradient(180deg, #2b303a, #22262e)', border: `3px solid ${rgba(C.slate, 0.6)}`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>
          <div style={{position: 'absolute', left: 40, top: 26, ...txt(28, 800, C.slate), letterSpacing: 6, textTransform: 'uppercase'}}>Directory</div>
          {AISLES.map((a, i) => {
            const lit = S.lin(a.on, 12);
            return (
              <div key={i} style={{position: 'absolute', left: 40, top: 100 + i * 160, width: 1080, height: 128, borderRadius: 14, background: rgba(C.slate, 0.06 + 0.1 * lit), border: `2px solid ${rgba(lit > 0 ? C.gold : C.slate, 0.25 + 0.6 * lit)}`}}>
                <div style={{position: 'absolute', left: 26, top: 30, width: 68, height: 68, borderRadius: 34, background: lit > 0 ? rgba(C.gold, 0.15 + 0.8 * lit) : rgba(C.slate, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 800, lit > 0.5 ? C.bg : C.dim, true)}}>{a.n}</div>
                <div style={{position: 'absolute', left: 124, top: 22, ...txt(48, 800, lit > 0 ? mixText(lit) : rgba(C.dim, 0.5))}}>{a.t}</div>
              </div>
            );
          })}
        </div>
      ) : null}
      {/* aisle 2: a tiny 8 x 8 digit */}
      {S.on('10.48s') ? <Svg><Cells x={1600} y={312 + 160} cell={11} v={ICON} o={S.lin('10.48s', 12)} gap={1} /></Svg> : null}
      {/* aisle 3: a label tag fading to an empty outline */}
      {S.on('14.88s') ? (() => {
        const e = S.lin('14.88s', 24);
        return (
          <div style={{position: 'absolute', left: 1420, top: 640, opacity: S.lin('14.88s', 8)}}>
            <svg width={340} height={90} style={{position: 'absolute', left: 0, top: 0}}>
              <path d="M10,45 L40,12 H200 V78 H40 Z" fill={rgba(C.gold, 0.85 * (1 - e))} stroke={C.gold} strokeWidth={3} strokeDasharray={e > 0.5 ? '8 6' : undefined} />
              <circle cx={44} cy={45} r={7} fill={C.bg} stroke={C.gold} strokeWidth={2} />
            </svg>
            <div style={{position: 'absolute', left: 62, top: 24, opacity: 1 - e, ...txt(28, 800, C.bg)}}>label</div>
            <div style={{position: 'absolute', left: 220, top: 26, opacity: e, whiteSpace: 'nowrap', ...txt(28, 700, C.gold)}}>no labels</div>
          </div>
        );
      })() : null}
      <Lb x={1220} y={950} at="20.24s" s={34} w={700} c={C.gold} center>known by the company they keep</Lb>
      <Illus x={1640} y={140} t="illustration" at="s1" />
    </>
  );
};
const mixText = (lit: number) => lit >= 1 ? C.text : `rgba(235,231,224,${0.4 + 0.6 * lit})`;
