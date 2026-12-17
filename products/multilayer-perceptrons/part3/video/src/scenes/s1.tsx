// Scenes for section 1: How big, how long
import React from 'react';
import {pixelate} from '@remotion/effects/pixelate';
import {C, MONO, FONT, H, Svg, Arrow, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {D, E8, GRID, TRUE, Pl, PX, PY, Frame8, Pts8, linePath, interpAt, Lb, Unit, colY, Wires, Pill, Question, CallNo, Cells, interpolateGrey, txt, lerp, clamp01, smooth, Sub} from '../motifs';
import {Ring} from '../kit';

// ---------------------------------------------------------------- F03 Counting weights
const XI = 230, XH = 500, XO = 770, CY = 540;
const NIN = 4, NOUT = 3, CELL = 58;
const T1 = {x: 920, y: 300}, T2 = {x: 1300, y: 300};

export const F03: React.FC = () => {
  const S = useS();
  // the hidden column breathes 2 → 4 → 8 → 2 on "hidden"
  let Hc = 2;
  if (S.on('27.12s')) Hc = lerp(Hc, 4, S.ease('27.12s', 14));
  if (S.on('27.12s', 22)) Hc = lerp(Hc, 8, S.ease('27.12s', 14, 22));
  if (S.on('27.12s', 46)) Hc = lerp(Hc, 2, S.ease('27.12s', 18, 46));
  const nH = Math.ceil(Hc - 0.001);
  const inY = colY(NIN + 1, CY, 100); // index 0 is the +1 bias at the top
  const hGap = Math.min(110, 470 / (Hc + 1));
  const hY = (i: number) => CY + (i - Hc / 2) * hGap; // i = 0 bias, 1..H units
  const outY = colY(NOUT, CY, 120);
  const fold1 = S.ease('7.52s', 26), fold2 = S.ease('11.36s', 26);
  const lit1 = S.lin('6.28s', 10) * (1 - fold1);
  const biasT = S.lin('10.08s', 12);
  const net = S.lin(0, 12);
  const brk = S.lin('24.48s', 14);
  // the example card sweeping over both tables
  const sweep = S.lin('16.80s', 40);
  const cardX = lerp(T1.x - 120, T2.x + 9 * CELL + 60, sweep);
  const blink = (cx: number) => S.on('16.80s') && sweep < 1 ? Math.exp(-(((cx - cardX) / 36) ** 2)) : 0;
  // input j (0..3 inputs, 4 = bias) → table 1 column j; hidden unit h (1..H) → row h-1
  const inPos = (j: number): [number, number] => j === NIN ? [XI, inY[0]] : [XI, inY[j + 1]];
  const hPos = (h: number): [number, number] => [XH, hY(h)];
  const cells1: React.ReactNode[] = [], cells2: React.ReactNode[] = [], wires: React.ReactNode[] = [];
  for (let h = 1; h <= nH; h++) {
    const vis = clamp01(Hc - (h - 1));
    for (let j = 0; j <= NIN; j++) {
      const [ax, ay] = inPos(j), [bx, by] = hPos(h);
      wires.push(<line key={`w1${h}${j}`} x1={ax} y1={ay} x2={bx} y2={by} stroke={lit1 > 0 ? C.gold : C.violet} strokeWidth={2 + lit1} opacity={vis * (0.3 + 0.55 * lit1) * (1 - 0.7 * fold1)} />);
      if (fold1 > 0) {
        const tx = T1.x + j * CELL, ty = T1.y + (h - 1) * CELL;
        const k = clamp01(fold1 * 1.25 - (j + h) * 0.025);
        const x = lerp((ax + bx) / 2 - CELL / 2, tx, k), y = lerp((ay + by) / 2 - CELL / 2, ty, k);
        const isB = j === NIN;
        const bl = blink(tx + CELL / 2);
        cells1.push(<rect key={`c1${h}${j}`} x={x + 3} y={y + 3} width={(CELL - 6) * lerp(0.4, 1, k)} height={(CELL - 6) * lerp(0.4, 1, k)} rx={5}
          fill={isB ? rgba(C.gold, (0.25 + 0.45 * biasT) * vis + bl * 0.4) : rgba(C.violet, 0.3 * vis + bl * 0.6)} stroke={isB && biasT > 0 ? C.gold : C.violet} strokeWidth={2} opacity={vis} />);
      }
    }
  }
  for (let i = 0; i < NOUT; i++) {
    for (let h = 0; h <= nH; h++) {
      const vis = h === 0 ? 1 : clamp01(Hc - (h - 1));
      const [ax, ay] = hPos(h), bx = XO, by = outY[i];
      wires.push(<line key={`w2${i}${h}`} x1={ax} y1={ay} x2={bx} y2={by} stroke={C.violet} strokeWidth={2} opacity={vis * 0.3 * (1 - 0.7 * fold2)} />);
      if (fold2 > 0) {
        const col = h === 0 ? Hc : h - 1; // bias column last
        const tx = T2.x + col * CELL, ty = T2.y + i * CELL;
        const k = clamp01(fold2 * 1.25 - (i + h) * 0.025);
        const x = lerp((ax + bx) / 2 - CELL / 2, tx, k), y = lerp((ay + by) / 2 - CELL / 2, ty, k);
        const bl = blink(tx + CELL / 2);
        cells2.push(<rect key={`c2${i}${h}`} x={x + 3} y={y + 3} width={(CELL - 6) * lerp(0.4, 1, k)} height={(CELL - 6) * lerp(0.4, 1, k)} rx={5}
          fill={h === 0 ? rgba(C.gold, 0.55 + bl * 0.4) : rgba(C.violet, 0.3 * vis + bl * 0.6)} stroke={h === 0 ? C.gold : C.violet} strokeWidth={2} opacity={vis} />);
      }
    }
  }
  return (
    <>
      <H color={C.violet}>Counting weights</H>
      <Svg>
        <g opacity={net}>
          {wires}
          {inY.map((y, i) => <Unit key={i} x={XI} y={y} r={22} c={C.blue} />)}
          <text x={XI} y={inY[0] + 9} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>+1</text>
          {Array.from({length: nH + 1}, (_, h) => {
            const vis = h === 0 ? 1 : clamp01(Hc - (h - 1));
            return <Unit key={h} x={XH} y={hY(h)} r={h === 0 ? 22 : Math.min(22, hGap * 0.4)} c={C.cyan} o={vis} />;
          })}
          <text x={XH} y={hY(0) + 9} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>+1</text>
          {outY.map((y, i) => <Unit key={i} x={XO} y={y} r={22} c={C.violet} />)}
        </g>
        {/* brackets: set by the task */}
        {brk > 0 ? [XI, XO].map(x => <rect key={x} x={x - 52} y={300} width={104} height={480} rx={26} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="10 8" opacity={brk} />) : null}
        {cells1}{cells2}
      </Svg>
      <Lb x={XI} y={800} at="2.00s" s={40} w={700} c={C.blue} center mono>d</Lb>
      <Lb x={XH} y={800} at="3.12s" s={40} w={700} c={C.cyan} center mono>H</Lb>
      <Lb x={XO} y={800} at="4.64s" s={40} w={700} c={C.violet} center mono>K</Lb>
      <Lb x={XI} y={860} at="24.48s" s={26} w={600} c={C.slate} center>set by the task</Lb>
      <Lb x={XO} y={860} at="24.48s" s={26} w={600} c={C.slate} center>set by the task</Lb>
      <Lb x={XH} y={910} at="29.68s" s={32} w={800} c={C.cyan} center><span style={{fontFamily: MONO}}>H</span>: ours to choose</Lb>
      <Lb x={T1.x + 2.5 * CELL} y={800} at="7.52s" d={20} s={38} w={700} c={C.gold} center mono>H(d + 1)</Lb>
      <Lb x={T2.x + 1.5 * CELL} y={800} at="11.36s" d={20} s={38} w={700} c={C.gold} center mono>K(H + 1)</Lb>
      <Lb x={T1.x + 2.5 * CELL} y={258} at="10.08s" s={24} w={600} c={C.gold} center>last column: biases</Lb>
      {/* the example card */}
      {S.on('16.80s') && sweep < 1 ? (
        <div style={{position: 'absolute', left: cardX - 40, top: 240, width: 80, height: 50, borderRadius: 10, background: rgba(C.blue, 0.25), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text, true)}}>x<sup style={{fontSize: 18}}>t</sup></div>
      ) : null}
      {/* the cost line, factor by factor */}
      <div style={{position: 'absolute', left: 920, top: 918, display: 'flex', alignItems: 'baseline', gap: 14}}>
        <Lb x={0} y={0} at="16.80s" s={30} w={600} c={C.dim} style={{position: 'relative'}}>time per epoch</Lb>
      </div>
      <div style={{position: 'absolute', left: 1160, top: 910, display: 'flex', ...txt(40, 700, C.gold, true)}}>
        <span style={{opacity: S.lin('20.48s', 10)}}>O(N ·&nbsp;</span>
        <span style={{opacity: S.lin('21.60s', 10)}}>H</span>
        <span style={{opacity: S.lin('22.48s', 10)}}>(d + K))</span>
      </div>
      <Illus x={1640} y={196} t="illustration" at="7.52s" />
    </>
  );
};

// ---------------------------------------------------------------- F04 Pause: how many weights?
// a smooth handwritten 3 in a 400 x 400 card (illustration); its 8 x 8 cells are sampled where pixelate samples
const THREE = [
  [[118, 96], [150, 56], [280, 52], [286, 128]],
  [[286, 128], [292, 190], [232, 206], [186, 204]],
  [[186, 204], [248, 206], [306, 240], [300, 302]],
  [[300, 302], [292, 372], [160, 372], [108, 318]],
];
const THREE_D = `M${THREE[0][0]} ` + THREE.map(s => `C${s[1]} ${s[2]} ${s[3]}`).join(' ');
const bez = (s: number[][], t: number) => {
  const u = 1 - t;
  return [0, 1].map(k => u * u * u * s[0][k] + 3 * u * u * t * s[1][k] + 3 * u * t * t * s[2][k] + t * t * t * s[3][k]);
};
const SAMPLES = THREE.flatMap(s => Array.from({length: 60}, (_, i) => bez(s, i / 59)));
const CELLS3 = Array.from({length: 8}, (_, i) => Array.from({length: 8}, (_, j) => {
  const cx = 25 + 50 * j, cy = 25 + 50 * i;
  const d = Math.min(...SAMPLES.map(([x, y]) => Math.hypot(x - cx, y - cy)));
  return Math.round(smooth((40 - d) / 26) * 100) / 100;
}));
const GX = 160, GY = 300; // the digit card
const HX = 900, OX = 1250;
const HYS = [460, 580], OYS = colY(10, 520, 48);

export const F04: React.FC = () => {
  const S = useS();
  const card = S.lin('1.28s', 12);
  // pixelate: block size 1 → 50 between "sixty" and "in"; the plain cells take over by 5.5 s
  const px = S.ease('3.92s', Math.round((4.96 - 3.92) * 30));
  const block = Math.max(1, Math.min(50, 1 + 49 * px * px));
  const handoff = S.lin('5.00s', 12);
  const fxOn = S.on('3.92s') && handoff < 1;
  const outs = S.lin('5.60s', 12), hid = S.lin('7.40s', 12);
  const q = S.on('8.92s') ? S.lin('8.92s', 12) * (1 - S.lin('15.20s', 10)) : 0;
  const pulse = S.on('28.75s') ? Math.sin(Math.PI * S.lin('28.75s', 20)) : 0;
  const gridR = Array.from({length: 8}, (_, i) => [GX + 400, GY + 25 + 50 * i] as [number, number]);
  return (
    <>
      <H color={C.gold}>Pause: how many weights?</H>
      {/* the digit card: smooth 3, pixelated into 64 cells */}
      {S.on('1.28s') ? (
        <div style={{opacity: card}}>
          {handoff < 1 ? (
            <Fx x={GX} y={GY} w={400} h={400} effects={fxOn && block > 1 ? [pixelate({blockSize: block})] : []}>
              <svg width={400} height={400} style={{position: 'absolute', left: 0, top: 0}}>
                <defs><filter id="soft3" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={9} /></filter></defs>
                <rect x={0} y={0} width={400} height={400} fill={interpolateGrey(0)} />
                <path d={THREE_D} fill="none" stroke={interpolateGrey(1)} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" filter="url(#soft3)" />
              </svg>
            </Fx>
          ) : null}
          {handoff > 0 ? (
            <svg width={400} height={400} style={{position: 'absolute', left: GX, top: GY, opacity: handoff}}>
              {CELLS3.flatMap((row, i) => row.map((v, j) => <rect key={i * 8 + j} x={j * 50 + 1} y={i * 50 + 1} width={48} height={48} fill={interpolateGrey(v)} />))}
            </svg>
          ) : null}
          <div style={{position: 'absolute', left: GX - 3, top: GY - 3, width: 406, height: 406, borderRadius: 8, border: `3px solid ${C.line}`, boxSizing: 'border-box'}} />
        </div>
      ) : null}
      <Illus x={GX} y={GY - 44} t="illustration" at="1.28s" />
      <Lb x={GX + 200} y={GY + 420} at="4.96s" s={30} w={700} c={C.blue} center>64 pixels</Lb>
      <Svg>
        {hid > 0 ? <Wires a={gridR} b={HYS.map(y => [HX, y] as [number, number])} c={C.violet} o={0.22 * hid} /> : null}
        {hid > 0 && outs > 0 ? <Wires a={HYS.map(y => [HX, y] as [number, number])} b={OYS.map(y => [OX, y] as [number, number])} c={C.violet} o={0.22 * hid} /> : null}
        {OYS.map((y, i) => <Unit key={i} x={OX} y={y} r={18} c={C.violet} o={clamp01(outs * 1.5 - i * 0.05)} />)}
        {HYS.map((y, i) => <Unit key={i} x={HX} y={y} r={26} c={C.cyan} fill={0.25 + 0.6 * pulse} sw={3 + 3 * pulse} o={hid} />)}
      </Svg>
      <Lb x={OX + 40} y={OYS[9] - 18} at="5.60s" s={28} w={700} c={C.violet}>10 classes</Lb>
      <Lb x={HX} y={HYS[1] + 44} at="7.40s" s={28} w={700} c={C.cyan} center>2 hidden</Lb>
      {q > 0 ? <Question x={560} y={800} w={820} o={q}>How many weights, counting biases?</Question> : null}
      <Ring x={1760} y={160} />
      {/* the answer */}
      <Lb x={1560} y={360} at="15.79s" s={120} w={800} c={C.green} center mono>160</Lb>
      <Lb x={1560} y={510} at="15.79s" s={30} w={600} c={C.green} center>weights</Lb>
      <div style={{position: 'absolute', left: 730, top: 810, transform: 'translateX(-50%)', display: 'flex', whiteSpace: 'nowrap', ...txt(44, 700, C.gold, true)}}>
        <span style={{opacity: S.lin('17.99s', 10)}}>2 · 65</span><span style={{opacity: S.lin('20.51s', 10)}}>&nbsp;= 130</span>
      </div>
      <div style={{position: 'absolute', left: 1075, top: 900, transform: 'translateX(-50%)', display: 'flex', whiteSpace: 'nowrap', ...txt(44, 700, C.gold, true)}}>
        <span style={{opacity: S.lin('22.67s', 10)}}>10 · 3</span><span style={{opacity: S.lin('24.35s', 10)}}>&nbsp;= 30</span>
      </div>
      {S.on('25.31s') ? <CallNo x={lerp(1700, 1300, S.ease('25.31s', 18))} y={775} o={S.lin('25.31s', 8)} s={30} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F05 Too many units
const PL: Pl = {x: 130, y: 300, w: 760, h: 400, x0: -0.5, x1: 0.5, y0: -2, y1: 2};
const PR: Pl = {...PL, x: 1030};
const NoiseArrows: React.FC<{p: Pl; at: string}> = ({p, at}) => (
  <>{E8.xs.map((x: number, i: number) => {
    const y0 = Math.sin(6 * x), y1 = E8.rs[i];
    if (Math.abs(PY(p, y1) - PY(p, y0)) < 14) return <line key={i} x1={PX(p, x)} y1={PY(p, y0)} x2={PX(p, x)} y2={PY(p, y1)} stroke={C.blue} strokeWidth={3} />;
    return <Arrow key={i} x1={PX(p, x)} y1={PY(p, y0)} x2={PX(p, x)} y2={PY(p, y1)} at={at} d={i * 2} color={C.blue} w={3} dur={10} />;
  })}</>
);
export const F05: React.FC = () => {
  const S = useS();
  const gU = lerp(-0.5, 0.5, S.ease('s1', 30)), rU = lerp(-0.5, 0.5, S.ease('s2', 30));
  const slide = S.ease('33.60s', 22);
  const ok = S.lin('33.60s', 14, 10);
  const card = (x: number, c: string, a: string, b: string, tr: string, va: string, hideVa: number, outline: number) => (
    <div style={{position: 'absolute', left: x, top: 740, width: 760, height: 100, boxSizing: 'border-box', borderRadius: 16, background: rgba(c, 0.07), border: `${2.5 + 2 * outline}px solid ${outline > 0 ? C.green : rgba(c, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'space-around', opacity: S.lin(a, 10)}}>
      <div style={txt(32, 600, C.text)}>training <span style={{fontFamily: MONO, color: c}}>{tr}</span></div>
      <div style={{...txt(32, 600, C.text), opacity: S.on(b) ? S.lin(b, 10) : 0}}>validation <span style={{fontFamily: MONO, color: c, opacity: 1 - hideVa}}>{va}</span></div>
    </div>
  );
  return (
    <>
      <H color={C.rose}>Too many units</H>
      <Svg>
        {[PL, PR].map((p, k) => (
          <g key={k} opacity={S.lin(k ? '4.88s' : '4.24s', 12)}>
            <Frame8 p={p} s={22} />
            <path d={linePath(p, GRID, TRUE)} fill="none" stroke={C.dim} strokeWidth={2.5} strokeDasharray="9 8" opacity={0.6} />
          </g>
        ))}
        {S.on('15.52s') ? <NoiseArrows p={PL} at="15.52s" /> : null}
        {S.on('27.28s') ? <NoiseArrows p={PR} at="27.28s" /> : null}
        {S.on('s1') ? <path d={linePath(PL, GRID, E8.fit_h2, gU)} fill="none" stroke={C.green} strokeWidth={5} strokeLinecap="round" /> : null}
        {S.on('s2') ? <path d={linePath(PR, GRID, E8.fit_end, rU)} fill="none" stroke={C.rose} strokeWidth={4} strokeLinecap="round" /> : null}
        <Pts8 p={PL} drop={S.lin('4.24s', 20)} r={9} />
        <Pts8 p={PR} drop={S.lin('4.88s', 20)} r={9} />
      </Svg>
      <Lb x={PL.x} y={250} at="4.24s" s={34} w={800} c={C.green}>2 hidden units</Lb>
      <Lb x={PR.x} y={250} at="4.88s" s={34} w={800} c={C.rose}>8 hidden units</Lb>
      <Lb x={PL.x + PL.w} y={256} at="16.56s" s={28} w={600} c={C.blue} right>ignores most of the noise</Lb>
      <Lb x={PR.x + PR.w} y={256} at="27.76s" s={28} w={600} c={C.blue} right>follows the noise</Lb>
      {S.on('9.12s') ? card(PL.x, C.green, '9.12s', '12.32s', '0.061', '0.229', slide, ok) : null}
      {S.on('19.36s') ? card(PR.x, C.rose, '19.36s', '23.36s', '0.008', '2.966', slide, 0) : null}
      {/* the two validation numbers slide out onto one line */}
      {S.on('33.60s') ? (
        <>
          <div style={{position: 'absolute', left: lerp(PL.x + 560, 700, slide), top: lerp(766, 880, slide), ...txt(lerp(32, 44, slide), 700, C.green, true)}}>0.229</div>
          <div style={{position: 'absolute', left: 870, top: 886, opacity: slide, ...txt(34, 600, C.dim)}}>against</div>
          <div style={{position: 'absolute', left: lerp(PR.x + 560, 1040, slide), top: lerp(766, 880, slide), ...txt(lerp(32, 44, slide), 700, C.rose, true)}}>2.966</div>
          <Lb x={960} y={950} at="33.60s" d={10} s={32} w={800} c={C.green} center>choose H by validation error</Lb>
        </>
      ) : null}
      <Illus x={1580} y={196} t="one simulation" at="4.24s" />
    </>
  );
};

// ---------------------------------------------------------------- F06 Training too long
const PT: Pl = {x: 260, y: 270, w: 1440, h: 560, x0: 0, x1: 20000, y0: 0.005, y1: 5, log: true};
export const F06: React.FC = () => {
  const S = useS();
  const p = PT;
  // the playhead's pass, step by step
  let ph = 0;
  if (S.on('3.20s')) ph = 2000 * S.ease('3.20s', Math.round(4.64 * 30));
  if (S.on('7.84s')) ph = lerp(ph, 20000, S.ease('7.84s', 30));
  if (S.on('s1')) ph = 0;
  if (S.on('15.04s')) ph = 600 * S.ease('15.04s', Math.round((17.9 - 15.04) * 30));
  if (S.on('22.16s')) ph = lerp(600, 20000, S.ease('22.16s', Math.round((23.40 - 22.16) * 30)));
  const showPh = S.on('3.20s');
  const ep: number[] = E8.ep;
  const trUpto = S.on('s1') ? 20000 : ph;
  const vaUpto = S.on('15.04s') ? ph : -1;
  const curve = (ys: number[], upto: number) => {
    let d = '';
    ep.forEach((e, i) => { if (e <= upto + 1) d += `${i ? 'L' : 'M'}${PX(p, e).toFixed(1)},${PY(p, ys[i]).toFixed(1)} `; });
    return d;
  };
  const band = S.lin('28.32s', 20);
  const bandPath = () => {
    const a = ep.map((e, i) => [e, i] as [number, number]).filter(([e]) => e >= 600);
    return 'M' + a.map(([e, i]) => `${PX(p, e).toFixed(1)},${PY(p, E8.tr[i]).toFixed(1)}`).join(' L') + ' L' + a.reverse().map(([e, i]) => `${PX(p, e).toFixed(1)},${PY(p, E8.va[i]).toFixed(1)}`).join(' L') + ' Z';
  };
  const best = ep.indexOf(600);
  return (
    <>
      <H color={C.gold}>Training too long</H>
      <Svg>
        <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={12} fill={rgba(C.panel, 0.6)} stroke={C.line} strokeWidth={2} />
        {[0.01, 0.1, 1].map(v => (
          <g key={v}>
            <line x1={p.x} y1={PY(p, v)} x2={p.x + p.w} y2={PY(p, v)} stroke={rgba(C.dim, 0.18)} strokeWidth={1.5} />
            <text x={p.x - 14} y={PY(p, v) + 9} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={26}>{v}</text>
          </g>
        ))}
        {[0, 5000, 10000, 15000, 20000].map(v => <text key={v} x={PX(p, v)} y={p.y + p.h + 38} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26}>{v.toLocaleString('en-US')}</text>)}
        {band > 0 ? <path d={bandPath()} fill={rgba(C.rose, 0.16 * band)} stroke="none" /> : null}
        {showPh ? <path d={curve(E8.tr, trUpto)} fill="none" stroke={C.blue} strokeWidth={4.5} strokeLinejoin="round" /> : null}
        {vaUpto >= 0 ? <path d={curve(E8.va, vaUpto)} fill="none" stroke={C.gold} strokeWidth={4.5} strokeLinejoin="round" /> : null}
        {S.on('20.20s') ? <line x1={PX(p, 600)} y1={PY(p, 0.208) - 12} x2={PX(p, 760)} y2={PY(p, 1.6) + 40} stroke={C.green} strokeWidth={2} opacity={S.lin('20.20s', 10)} /> : null}
        {S.on('17.52s') ? <circle cx={PX(p, 600)} cy={PY(p, E8.va[best])} r={11} fill={C.green} stroke={C.bg} strokeWidth={3} opacity={S.lin('17.52s', 10, 12)} /> : null}
        {showPh ? (
          <g>
            <line x1={PX(p, ph)} y1={p.y - 6} x2={PX(p, ph)} y2={p.y + p.h} stroke={C.text} strokeWidth={2} opacity={0.85} />
            <rect x={PX(p, ph) - 84} y={p.y - 52} width={168} height={42} rx={10} fill={C.panel2} stroke={C.line} strokeWidth={2} />
            <text x={PX(p, ph)} y={p.y - 22} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24}>{`pass ${(Math.round(ph / 100) * 100).toLocaleString('en-US')}`}</text>
          </g>
        ) : null}
      </Svg>
      <Lb x={p.x + p.w} y={p.y + p.h + 58} s={28} w={700} c={C.dim} right>pass</Lb>
      <div style={{position: 'absolute', left: 120, top: p.y + p.h / 2, transform: 'translate(-50%, -50%) rotate(-90deg)', whiteSpace: 'nowrap', ...txt(28, 700, C.dim)}}>mean squared error</div>
      <Lb x={p.x + 14} y={p.y + p.h + 58} s={24} w={600} c={C.dim}>log scale</Lb>
      <Lb x={PX(p, 300) + 22} y={PY(p, 0.162) + 12} at="8.88s" s={30} w={700} c={C.blue} mono>0.16</Lb>
      <Lb x={p.x + p.w - 12} y={PY(p, 0.008) - 50} at="12.00s" s={30} w={700} c={C.blue} mono right>0.008</Lb>
      <Lb x={PX(p, 700)} y={PY(p, 1.6)} at="20.20s" s={30} w={700} c={C.green}>lowest: <span style={{fontFamily: MONO}}>0.21</span> at pass 600</Lb>
      <Lb x={p.x + p.w - 12} y={PY(p, 2.966) - 52} at="24.99s" s={30} w={700} c={C.gold} mono right>2.97</Lb>
      <Lb x={PX(p, 12000)} y={PY(p, 0.12)} at="31.20s" s={32} w={700} c={C.rose} center>learning the noise</Lb>
      <Lb x={PX(p, 1400)} y={PY(p, 0.38) - 48} at="15.04s" s={26} w={600} c={C.gold}>validation</Lb>
      <Lb x={PX(p, 2000)} y={PY(p, 0.06) + 14} at="3.20s" s={26} w={600} c={C.blue}>training</Lb>
      <Lb x={960} y={940} s={26} w={600} c={C.dim} center>batch gradient descent, momentum 0.9 · one simulation</Lb>
      <Illus x={1440} y={944} t="illustration: playhead" at="3.20s" />
    </>
  );
};

// ---------------------------------------------------------------- F07 Stop early
const P7: Pl = {x: 130, y: 280, w: 600, h: 380, x0: -0.5, x1: 0.5, y0: -2, y1: 2};
const SG = {x: 880, y: 270, w: 900, h: 380};
const sgX = (a: number) => SG.x + ((a + 7) / 14) * SG.w;
const sgY = (v: number) => SG.y + SG.h - v * SG.h;
const sigm = (a: number) => 1 / (1 + Math.exp(-a));
const BARS = [0.9, 0.2, 0.55, 0.12, 0.75, 0.3, 0.95, 0.4];
const TL = {x: 130, y: 830, w: 600};
const tlX = (pass: number) => pass <= 2000 ? TL.x + (pass / 2000) * (TL.w - 110) : TL.x + TL.w;
const PROF = (u: number) => 0.62 - 0.16 * Math.exp(-(((u - 0.13) / 0.06) ** 2)) - 0.28 * Math.exp(-(((u - 0.38) / 0.07) ** 2)) - 0.2 * Math.exp(-(((u - 0.63) / 0.06) ** 2)) - 0.12 * Math.exp(-(((u - 0.86) / 0.06) ** 2)) + 0.1 * Math.sin(u * 9);
const DIPS = [0.13, 0.38, 0.63, 0.86];
export const F07: React.FC = () => {
  const S = useS();
  const p = P7;
  const gU = lerp(-0.5, 0.5, S.ease('1.84s', 24)), rU = lerp(-0.5, 0.5, S.ease('3.60s', 24));
  const keep = S.lin('23.84s', 14);
  const sgO = S.lin('s1', 14) * (1 - S.lin('s3', 12));
  const halfW = S.on('16.08s') ? lerp(0.9, 5.2, S.ease('16.08s', 30)) : 0.9;
  const band = S.lin('7.92s', 12);
  const grow = S.ease('18.12s', 36);
  const prof = S.lin('31.76s', 14);
  const pw = {x: 880, y: 300, w: 900, h: 400};
  const pfx = (u: number) => pw.x + u * pw.w, pfy = (v: number) => pw.y + pw.h - v * pw.h;
  const profD = Array.from({length: 121}, (_, i) => { const u = i / 120; return `${i ? 'L' : 'M'}${pfx(u).toFixed(1)},${pfy(PROF(u)).toFixed(1)}`; }).join(' ');
  const bestDip = DIPS.reduce((b, u) => PROF(u) < PROF(b) ? u : b, DIPS[0]);
  return (
    <>
      <H color={C.green}>Stop early</H>
      <Svg>
        <Frame8 p={p} s={22} />
        <path d={linePath(p, GRID, TRUE)} fill="none" stroke={C.dim} strokeWidth={2.5} strokeDasharray="9 8" opacity={0.5} />
        {S.on('3.60s') ? <path d={linePath(p, GRID, E8.fit_end, rU)} fill="none" stroke={C.rose} strokeWidth={4} opacity={1 - 0.75 * keep} /> : null}
        {S.on('1.84s') ? <path d={linePath(p, GRID, E8.fit_best, gU)} fill="none" stroke={C.green} strokeWidth={5 + 2 * keep} opacity={0.85 + 0.15 * keep} /> : null}
        <Pts8 p={p} r={8} />
        {/* the sigmoid and its working band */}
        {sgO > 0 ? (
          <g opacity={sgO}>
            {band > 0 ? <rect x={sgX(-halfW)} y={SG.y} width={sgX(halfW) - sgX(-halfW)} height={SG.h} fill={rgba(C.cyan, 0.16 * band)} stroke={rgba(C.cyan, 0.6 * band)} strokeWidth={2} /> : null}
            <line x1={SG.x} y1={sgY(0)} x2={SG.x + SG.w} y2={sgY(0)} stroke={rgba(C.dim, 0.4)} strokeWidth={1.5} />
            <path d={Array.from({length: 141}, (_, i) => { const a = -7 + i * 0.1; return `${i ? 'L' : 'M'}${sgX(a).toFixed(1)},${sgY(sigm(a)).toFixed(1)}`; }).join(' ')} fill="none" stroke={C.cyan} strokeWidth={5} />
            {S.on('10.24s') ? <line x1={sgX(-1.7)} y1={sgY(0.5 - 1.7 / 4)} x2={sgX(1.7)} y2={sgY(0.5 + 1.7 / 4)} stroke={C.text} strokeWidth={3} strokeDasharray="10 8" opacity={S.lin('10.24s', 10) * (1 - S.lin('16.08s', 12))} /> : null}
            {/* the weight bars */}
            {S.on('18.12s') ? (
              <g>
                <line x1={SG.x + 60} y1={880 - 70} x2={SG.x + SG.w - 60} y2={880 - 70} stroke={rgba(C.dim, 0.5)} strokeWidth={2} strokeDasharray="6 6" />
                {BARS.map((b, i) => {
                  const h = 120 * b * grow;
                  const over = h > 70;
                  return <rect key={i} x={SG.x + 100 + i * 95} y={880 - h} width={52} height={h} rx={6} fill={rgba(C.cyan, over ? 0.85 : 0.25)} stroke={C.cyan} strokeWidth={over ? 2 : 1} />;
                })}
              </g>
            ) : null}
          </g>
        ) : null}
        {/* the pass timeline and the bookmark */}
        {S.on('s2') ? (
          <g opacity={S.lin('s2', 12)}>
            <line x1={TL.x} y1={TL.y} x2={TL.x + TL.w - 110} y2={TL.y} stroke={C.dim} strokeWidth={3} />
            <line x1={TL.x + TL.w - 70} y1={TL.y} x2={TL.x + TL.w} y2={TL.y} stroke={C.dim} strokeWidth={3} />
            <text x={TL.x + TL.w - 90} y={TL.y + 10} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={28}>//</text>
            {[0, 600, 2000].map(v => <g key={v}><line x1={tlX(v)} y1={TL.y - 8} x2={tlX(v)} y2={TL.y + 8} stroke={C.dim} strokeWidth={3} /><text x={tlX(v)} y={TL.y + 40} textAnchor="middle" fill={v === 600 ? C.green : C.dim} fontFamily={MONO} fontSize={24}>{v.toLocaleString('en-US')}</text></g>)}
            <circle cx={tlX(20000)} cy={TL.y} r={9} fill={C.rose} />
            <text x={tlX(20000)} y={TL.y + 40} textAnchor="middle" fill={C.rose} fontFamily={MONO} fontSize={24}>20,000</text>
            {S.on('22.56s') ? (() => {
              const d = S.sp('22.56s', 0, {damping: 11});
              const y = TL.y - 64 - (1 - d) * 80;
              return <path d={`M${tlX(600) - 16},${y} h32 v72 l-16,-14 l-16,14 Z`} fill={C.green} opacity={Math.min(1, d * 2)} />;
            })() : null}
          </g>
        ) : null}
        {/* the error profile and four random starts */}
        {prof > 0 ? (
          <g opacity={prof}>
            <path d={profD} fill="none" stroke={C.slate} strokeWidth={4} />
            {DIPS.map((u, i) => {
              const s = S.sp('31.76s', 6 + i * 8, {damping: 12});
              const x = pfx(u + (1 - s) * (i % 2 ? 0.05 : -0.05)), y = pfy(PROF(u)) - 14 - (1 - s) * 140;
              const best = u === bestDip && S.on('37.20s');
              return <circle key={i} cx={x} cy={y} r={13} fill={C.cyan} stroke={best ? C.green : C.bg} strokeWidth={best ? 6 : 3} opacity={Math.min(1, s * 2)} />;
            })}
          </g>
        ) : null}
      </Svg>
      <Lb x={P7.x + P7.w} y={232} at="1.84s" s={26} w={700} c={C.green} right>pass 600</Lb>
      <Lb x={P7.x} y={232} at="3.60s" s={26} w={700} c={C.rose}>pass 20,000</Lb>
      {sgO > 0 ? <div style={{opacity: sgO}}>
        <Lb x={sgX(0)} y={SG.y + SG.h + 14} at="7.92s" s={26} w={600} c={C.cyan} center out="16.08s">small weights: input stays near the middle</Lb>
        <Lb x={sgX(1.9)} y={sgY(0.5 + 1.9 / 4) - 10} at="10.24s" s={28} w={700} c={C.text} out="16.08s">nearly linear</Lb>
        <Lb x={sgX(0)} y={SG.y + SG.h + 14} at="16.08s" d={10} s={28} w={700} c={C.cyan} center>now it curves</Lb>
        <Lb x={SG.x + SG.w / 2} y={900} at="19.60s" s={30} w={700} c={C.text} center>effective parameters grow with time</Lb>
        <Lb x={SG.x + SG.w - 20} y={724} at="18.12s" s={22} w={600} c={C.dim} right>illustration</Lb>
      </div> : null}
      <Lb x={tlX(600) + 34} y={TL.y - 76} at="23.84s" s={28} w={700} c={C.green}>keep these weights</Lb>
      <Lb x={TL.x} y={TL.y + 66} at="27.60s" s={28} w={700} c={C.text}>and choose <span style={{fontFamily: MONO}}>H</span> the same way</Lb>
      <Lb x={pw.x} y={pw.y - 50} at="31.76s" s={26} w={600} c={C.dim}>validation error over the weights (illustration)</Lb>
      <Lb x={pw.x + pw.w / 2} y={pw.y + pw.h + 40} at="35.64s" s={32} w={700} c={C.cyan} center>average them</Lb>
      <Lb x={pw.x + pw.w / 2} y={pw.y + pw.h + 100} at="37.20s" s={32} w={700} c={C.green} center>or keep the best on validation</Lb>
    </>
  );
};
