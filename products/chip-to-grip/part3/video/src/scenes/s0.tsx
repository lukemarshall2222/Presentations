// Scenes for section 0: Cold open (S0-1 Into the controller, S0-2 Title and road map)
import React from 'react';
import {Easing} from 'remotion';
import {C, FONT, rgba, useS, In, Svg, interpolate, CL, rnd} from '../kit';
import {Illus} from '../fx';
import {City, R, Tx, txt, lerp, clamp01, bump, mix, along, Motor, cityPt, GATES} from '../motifs';

// ---------------------------------------------------------------- the board seen from the air (S0-1, S6-2)
type Trace = [number, number][];
/** Copper traces leaving the chip footprint (board coordinates, centre 0,0, chip half-size 100). */
const TRACES: Trace[] = (() => {
  const out: Trace[] = [];
  const sides = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  sides.forEach(([sx, sy], si) => {
    for (let k = 0; k < 5; k++) {
      const off = -72 + k * 36;
      const px = sx ? sx * 100 : off, py = sy ? sy * 100 : off;
      const run1 = 60 + rnd(`t${si}${k}`) * 160;
      const bend = (rnd(`b${si}${k}`) > 0.5 ? 1 : -1);
      const p1: [number, number] = [px + sx * run1, py + sy * run1];
      const d2 = 120 + rnd(`d${si}${k}`) * 220;
      const p2: [number, number] = [p1[0] + (sx ? sx * d2 : bend * d2), p1[1] + (sy ? sy * d2 : bend * d2)];
      const p3: [number, number] = [p2[0] + sx * 1400 + (sx ? 0 : bend * 0), p2[1] + sy * 900];
      out.push([[px, py], p1, p2, p3]);
    }
  });
  return out;
})();
/** Parts sitting along the traces like buildings (board coordinates). */
const PARTS = Array.from({length: 26}, (_, i) => {
  const t = TRACES[i % TRACES.length];
  const p = along(t, 0.18 + rnd(`pp${i}`) * 0.22);
  const big = rnd(`pb${i}`) > 0.7;
  return {x: p.x + (rnd(`px${i}`) - 0.5) * 60, y: p.y + (rnd(`py${i}`) - 0.5) * 60, w: big ? 70 : 34 + rnd(`pw${i}`) * 20, h: big ? 46 : 18 + rnd(`ph${i}`) * 10, i};
});

export const BoardAir: React.FC<{draw: number; parts: number; lights: number}> = ({draw, parts, lights}) => (
  <g>
    <rect x={-1400} y={-900} width={2800} height={1800} fill="#161c25" />
    <rect x={-640} y={-400} width={1280} height={800} rx={30} fill="#18202a" stroke="#3a4655" strokeWidth={4} />
    {[[-600, -360], [600, -360], [-600, 360], [600, 360]].map(([hx, hy], i) => <circle key={i} cx={hx} cy={hy} r={16} fill="#0e1116" stroke="#4a5666" strokeWidth={3} />)}
    {TRACES.map((t, i) => <path key={'f' + i} d={`M${t.map(p => p.join(',')).join(' L')}`} fill="none" stroke={rgba('#c58a52', 0.13)} strokeWidth={9} strokeLinejoin="round" />)}
    {TRACES.map((t, i) => {
      const d = `M${t.map(p => p.join(',')).join(' L')}`;
      const L = 2600;
      const p = clamp01(draw * 1.25 - (i % 5) * 0.05);
      return (
        <g key={i}>
          <path d={d} fill="none" stroke={rgba('#c58a52', 0.55)} strokeWidth={9} strokeLinejoin="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />
          {[0.12, 0.25, 0.38, 0.5].map((u, j) => { const q = along(t, u); return p > u * 1.5 ? <circle key={j} cx={q.x} cy={q.y} r={4} fill={rgba(R.glow, 0.85 * lights)} /> : null; })}
        </g>
      );
    })}
    {PARTS.map(pt => {
      const o = clamp01(parts * 1.4 - (pt.i % 7) * 0.06);
      return (
        <g key={pt.i} opacity={o}>
          <rect x={pt.x - pt.w / 2} y={pt.y - pt.h / 2} width={pt.w} height={pt.h} rx={3} fill="#2a303b" stroke="#3d4452" strokeWidth={2} />
          {pt.w > 60 ? [0, 1, 2].map(j => <rect key={j} x={pt.x - 24 + j * 18} y={pt.y - 6} width={8} height={8} fill={rgba(R.glow, 0.7 * lights)} />) : <rect x={pt.x - 3} y={pt.y - 3} width={6} height={6} fill={rgba(R.glow, 0.6 * lights)} />}
        </g>
      );
    })}
    <rect x={-112} y={-112} width={224} height={224} rx={8} fill="none" stroke={rgba('#c58a52', 0.5 * draw)} strokeWidth={4} strokeDasharray="8 8" />
  </g>
);

/** The gates' sweep: open state for each gate as p runs 0..1 round the wall, clockwise from the north-west. */
export const sweepGate = (p: number) => (id: string) => {
  const g = GATES.find(q => q.id === id)!;
  const a = (Math.atan2(g.y - 500, g.x - 500) + Math.PI * 1.25) / (2 * Math.PI);
  return clamp01((p - (a % 1) * 0.7) / 0.3);
};

export const F01: React.FC = () => {
  const S = useS();
  // the loop of three boxes
  const BX = [[160, 'sensors', R.sense, '2.64s'], [780, 'controller', R.ctl, '4.32s'], [1400, 'actuators', R.act, '5.92s']] as const;
  const BY = 440, BW = 360, BH = 180;
  const push = S.on('8.72s') ? interpolate(S.f, [S.at('8.72s'), S.at('s1', 14)], [0, 1], {...CL, easing: Easing.in(Easing.cubic)}) : 0;
  const sc = 1 + 11 * push;
  const thin = S.on('7.84s') ? S.ease('7.84s', 14) : 0;
  const aO = 1 - (S.on('8.72s', 10) ? S.lin('8.72s', 14, 10) : 0);
  // the board, through the window
  const air = S.on('s1');
  const cam = air ? interpolate(S.f, [S.at('s1'), S.at('15.84s')], [0.7, 3.9], {...CL, easing: Easing.inOut(Easing.cubic)}) : 0.7;
  const winW = BW * sc, winH = BH * sc;
  const draw = S.on('10.56s') ? S.lin('10.56s', 66) : 0;
  const chip = S.on('13.28s') ? S.sp('13.28s', 0, {damping: 18}) : 0;
  const lit = {
    cpu: S.on('17.04s') ? S.ease('17.04s', 14) : 0,
    flash: S.on('18.00s') ? S.ease('18.00s', 14) : 0, ram: S.on('18.00s') ? S.ease('18.00s', 14) : 0,
    tim: S.on('20.28s') ? S.ease('20.28s', 14) : 0,
  };
  const gp = S.on('21.04s') ? S.lin('21.04s', 24) : 0;
  const brain = S.on('26.56s') ? bump(S.lin('26.56s', 16)) : 0;
  const allLit = (k: number) => Math.min(1, k + 0.45 * brain);
  return (
    <>
      {air ? (
        <Svg>
          <defs><clipPath id="win01"><rect x={960 - winW / 2} y={530 - winH / 2} width={winW} height={winH} rx={18} /></clipPath></defs>
          <g clipPath="url(#win01)" opacity={S.lin('s1', 10)}>
            <g transform={`translate(960,540) scale(${cam})`}>
              <BoardAir draw={draw} parts={draw} lights={S.on('10.56s') ? S.lin('10.56s', 40) : 0} />
              {chip > 0 ? (
                <g opacity={Math.min(1, chip * 1.5)} transform={`scale(${lerp(1.25, 1, chip)})`}>
                  <City x={-100} y={-100} size={200} wall={0.15 + 0.6 * brain} lit={{cpu: allLit(lit.cpu), flash: allLit(lit.flash), ram: allLit(lit.ram), tim: allLit(lit.tim)}}
                    gates={gp} open={id => sweepGate(gp)(id) * 0.6 + brain * 0.4} hand={0} />
                </g>
              ) : null}
            </g>
          </g>
        </Svg>
      ) : null}
      {aO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: aO, transformOrigin: '960px 530px', transform: `scale(${sc})`}}>
          <Svg>
            {[[520, 780], [1140, 1400]].map(([a, b], i) => S.on('1.68s', 6 + i * 6) ? (
              <line key={i} x1={a + 14} y1={530} x2={lerp(a + 14, b - 18, S.ease('1.68s', 12, 6 + i * 6))} y2={530} stroke={C.dim} strokeWidth={6} strokeLinecap="round" />
            ) : null)}
            {[[780, 530], [1400, 530]].map(([x, y], i) => S.on('1.68s', 16 + i * 6) ? <polygon key={i} points={`${x - 4},${y} ${x - 26},${y - 13} ${x - 26},${y + 13}`} fill={C.dim} /> : null)}
            {S.on('1.68s', 18) ? <path d={`M1580,${BY + BH + 8} C1580,800 340,800 340,${BY + BH + 8}`} fill="none" stroke={rgba(C.dim, 0.6)} strokeWidth={5} strokeDasharray="14 12" opacity={S.lin('1.68s', 12, 18)} /> : null}
            {S.on('1.68s', 18) ? <polygon points={`340,${BY + BH + 4} 327,${BY + BH + 28} 353,${BY + BH + 28}`} fill={rgba(C.dim, 0.6)} opacity={S.lin('1.68s', 12, 18)} /> : null}
          </Svg>
          {S.on('1.68s', 18) ? <div style={{position: 'absolute', left: 760, top: 812, width: 400, textAlign: 'center', ...txt(28, 600, C.dim), opacity: S.lin('1.68s', 12, 18)}}>the world</div> : null}
          {BX.map(([x, name, col, at], i) => {
            const l = S.on(at) ? S.ease(at, 12) : 0;
            const isCtl = i === 1;
            return (
              <In key={i} at="1.68s" d={i * 6} x={x} y={BY} w={BW} h={BH} from="pop">
                <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: rgba(col, (0.06 + 0.22 * l) * (isCtl ? 1 - thin : 1)), border: `${isCtl ? lerp(5, 3, thin) : 4}px ${isCtl && thin > 0.5 ? 'dashed' : 'solid'} ${mix('#4a5263', col, l)}`,
                  ...txt(46, 800, mix('#8b93a3', col, l))}}>{name}</div>
              </In>
            );
          })}
        </div>
      ) : null}
      {/* the name plate over the wall */}
      <In at="24.00s" x={560} y={118} w={800} from="down">
        <div style={{margin: '0 auto', width: 'fit-content', padding: '6px 34px', borderRadius: 14, background: '#11141a', border: `3px solid ${C.blue}`, ...txt(50, 800, '#dbe9ff'), boxShadow: `0 0 ${30 * brain}px ${rgba(C.blue, 0.9)}`}}>microcontroller</div>
      </In>
      {/* the echo of the loop's middle box */}
      <In at="26.56s" x={100} y={60} from="fade">
        <div style={{padding: '8px 20px', borderRadius: 12, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12 + 0.4 * brain), ...txt(28, 800, C.blue), transform: `scale(${1 + 0.12 * brain})`, transformOrigin: 'left center'}}>controller</div>
      </In>
      {air ? <Illus x={1640} y={968} at="s1" d={6} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0-2
export const F02: React.FC = () => {
  const S = useS();
  const lift = S.on('s1') ? S.ease('s1', 24) : 0;
  const X = 640, Y = 300, Z = 640;
  const P = (lx: number, ly: number) => cityPt(X, Y, Z, lx, ly);
  const seg1: [number, number][] = [[-110, 500], [500, 500]];
  const seg2: [number, number][] = [[500, 500], [500, 350], [195, 350], [195, 200]];
  const seg3: [number, number][] = [[195, 200], [195, 350], [650, 350], [650, 500], [980, 500]];
  const p1 = S.on('s1') ? interpolate(S.f, [S.at('s1', 4), S.at('3.60s')], [0, 1], CL) : 0;
  const p2 = S.on('8.56s') ? interpolate(S.f, [S.at('8.56s'), S.at('10.92s')], [0, 1], CL) : 0;
  const p3 = S.on('s3') ? interpolate(S.f, [S.at('s3', 6), S.at('14.80s')], [0, 1], CL) : 0;
  const path = (pts: [number, number][], p: number) => {
    if (p <= 0) return null;
    const out: string[] = [];
    let first = true;
    const n = 40;
    for (let i = 0; i <= n; i++) { const q = along(pts, (i / n) * p); const s = P(q.x, q.y); out.push(`${first ? 'M' : 'L'}${s.x},${s.y}`); first = false; }
    return <path d={out.join(' ')} fill="none" stroke={C.green} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />;
  };
  const Pin: React.FC<{lx: number; ly: number; n: number; at: string}> = ({lx, ly, n, at}) => {
    if (!S.on(at)) return null;
    const s = S.sp(at, 0, {damping: 11});
    const q = P(lx, ly);
    const dy = (1 - s) * -60;
    return (
      <g transform={`translate(${q.x},${q.y + dy})`} opacity={Math.min(1, s * 2)}>
        <ellipse cx={0} cy={4} rx={16} ry={6} fill={rgba('#000', 0.4)} />
        <path d="M0,0 C-10,-18 -30,-34 -30,-58 A30,30 0 1 1 30,-58 C30,-34 10,-18 0,0 Z" fill={C.green} stroke={C.bg} strokeWidth={3} />
        <Tx x={0} y={-47} s={32} c={C.bg} w={800}>{n}</Tx>
      </g>
    );
  };
  const blink = S.on('12.56s') ? bump(S.lin('12.56s', 12)) : 0;
  const mot = S.on('16.72s') ? S.ease('16.72s', 14) * 90 : 0;
  const lamp = P(195, 200);
  const east = P(980, 500);
  return (
    <>
      <Svg>
        {S.on('1.68s') ? <City x={X} y={Y} size={Z} o={lerp(0, 0.45, S.ease('1.68s', 20))} /> : null}
        {path(seg1, p1)}{path(seg2, p2)}{path(seg3, p3)}
        <Pin lx={500} ly={500} n={1} at="3.60s" />
        <Pin lx={195} ly={200} n={2} at="10.92s" />
        <Pin lx={980} ly={500} n={3} at="14.80s" />
        {S.on('10.92s') ? (
          <g opacity={S.lin('10.92s', 10)}>
            {blink > 0 ? <circle cx={lamp.x + 62} cy={lamp.y - 46} r={34} fill={rgba(R.glow, 0.5 * blink)} /> : null}
            <circle cx={lamp.x + 62} cy={lamp.y - 46} r={14} fill={mix('#2a2f3a', R.glow, blink)} stroke="#8a93a6" strokeWidth={3} />
          </g>
        ) : null}
        {S.on('14.80s') ? <g opacity={S.lin('14.80s', 10)}><line x1={east.x + 10} y1={east.y} x2={east.x + 110} y2={east.y} stroke={rgba(C.violet, 0.7)} strokeWidth={5} /><Motor x={east.x + 170} y={east.y} r={52} ang={mot} /></g> : null}
      </Svg>
      <div style={{position: 'absolute', left: 0, width: 1920, top: lerp(360, 118, lift), textAlign: 'center', opacity: S.on('1.04s') ? S.lin('1.04s', 10) : 0, transform: `scale(${S.on('1.04s') ? lerp(0.92, 1, S.ease('1.04s', 14)) : 1})`}}>
        <div style={{...txt(lerp(130, 78, lift), 800, C.text), letterSpacing: -1}}>A Computer on a Chip</div>
      </div>
      <In at="3.60s" x={110} y={470} w={500} from="right">
        <div style={{...txt(40, 800, C.text), whiteSpace: 'normal'}}>what a microcontroller is</div>
      </In>
      <In at="6.24s" x={110} y={528} w={500} from="fade">
        <div style={{...txt(32, 600, C.dim), whiteSpace: 'normal'}}>and how they differ</div>
      </In>
      <In at="10.92s" x={110} y={330} w={500} from="right">
        <div style={{...txt(40, 800, C.text), whiteSpace: 'normal'}}>from typed text to a blinking light</div>
      </In>
      <In at="14.80s" x={1330} y={380} w={500} from="left">
        <div style={{...txt(40, 800, C.text), whiteSpace: 'normal'}}>two bits that turn a motor</div>
      </In>
    </>
  );
};
