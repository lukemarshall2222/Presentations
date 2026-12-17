// Scenes for section 4: Beyond PID (S4-1 LQR, S4-2 predictive and adaptive, S4-3 sorting control systems)
import React from 'react';
import {snowFall} from '@remotion/effects/snow-fall';
import {C, FONT, MONO, rgba, useS, In, H, Svg, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {Water, Hull, Arr, Arm2, arm2, Sans, Mono, GREY, txt, lerp, clamp01, mix, bell, useFade, useEase, eqx} from '../motifs';

const DEG = Math.PI / 180;

// ---------------------------------------------------------------- S4-1 Optimal gains: LQR
type Run = {dev: (u: number) => number; rud: (u: number) => number};
const RUNS: Record<string, Run> = {
  base: {dev: u => 46 * Math.sin(2 * Math.PI * 1.3 * u) * (1 - 0.3 * u), rud: u => 0.3 * Math.cos(2 * Math.PI * 1.3 * u)},
  err: {dev: u => 9 * Math.sin(2 * Math.PI * 5 * u), rud: u => 0.85 * Math.cos(2 * Math.PI * 5 * u)},
  eff: {dev: u => 70 * Math.sin(2 * Math.PI * 1.1 * u), rud: u => 0.12 * Math.cos(2 * Math.PI * 1.1 * u)},
  mid: {dev: u => 24 * Math.sin(2 * Math.PI * 2.4 * u), rud: u => 0.42 * Math.cos(2 * Math.PI * 2.4 * u)},
};
const WX = 100, WY = 270, WW = 960, WH = 360, CLY = 450, X0 = 190, X1 = 980;
const RS = {y: 660, h: 180, z: 750};
const wakeD = (r: Run, p: number, area = false) => {
  const n = Math.max(2, Math.round(80 * p));
  const pts = Array.from({length: n + 1}, (_, i) => { const u = (i / 80); return [lerp(X0, X1, u), CLY + r.dev(u)]; });
  const line = 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L');
  return area ? `${line} L${pts[pts.length - 1][0]},${CLY} L${X0},${CLY} Z` : line;
};
const rudD = (r: Run, p: number, area = false) => {
  const n = Math.max(2, Math.round(80 * p));
  const pts = Array.from({length: n + 1}, (_, i) => { const u = (i / 80); return [lerp(X0, X1, u), RS.z - r.rud(u) * 70]; });
  const line = 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L');
  return area ? `${line} L${pts[pts.length - 1][0]},${RS.z} L${X0},${RS.z} Z` : line;
};
const boatAt = (r: Run, p: number) => {
  const u = clamp01(p);
  const x = lerp(X0, X1, u), y = CLY + r.dev(u);
  const dy = (r.dev(Math.min(1, u + 0.01)) - r.dev(Math.max(0, u - 0.01))) / (0.02 * (X1 - X0));
  return {x, y, a: Math.atan(dy) / DEG, rud: r.rud(u) * 30};
};

export const F14: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const chips = fd('1.36s'), many = ez('4.24s', 20), lines = fd('6.80s', 14), chipsOut = fd('s1', 12);
  const card = fd('s1', 14);
  const pBase = S.on('12.48s') ? S.ease('12.48s', S.at('16.88s') - S.at('12.48s')) : 0;
  const baseO = 1 - fd('16.88s', 10);
  const pX = S.on('16.88s') ? S.ease('16.88s', 30) : 0;
  const pMid = S.on('20.88s') ? S.ease('20.88s', 30) : 0;
  const effShade = fd('14.40s', 10);
  const sweep = S.on('30.00s') ? S.ease('30.00s', 26) : 0;
  const lit = S.on('30.00s') ? bell(S.lin('30.00s', 26)) : 0;
  const grow = ez('36.80s', 26);
  const cur = S.on('20.88s') ? {r: RUNS.mid, p: pMid} : S.on('16.88s') ? null : {r: RUNS.base, p: pBase};
  // the chip cloud
  const chipPos = Array.from({length: 12}, (_, i) => [120 + (i % 4) * 250 + (Math.floor(i / 4) % 2) * 70, 300 + Math.floor(i / 4) * 170]);
  const RX = 1160;
  return (
    <>
      <H color={C.blue} at="0.20s">Optimal gains: LQR</H>
      {/* the chips of S3-3, multiplying */}
      {chips > 0 && chipsOut < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: chips * (1 - chipsOut)}}>
          <Svg>
            {lines > 0 ? chipPos.map(([x, y], i) => chipPos.map(([x2, y2], j) => (j > i && (i * 7 + j * 3) % 4 === 0) ? <line key={`${i}-${j}`} x1={x + 80} y1={y + 28} x2={x2 + 80} y2={y2 + 28} stroke={rgba(C.slate, 0.5)} strokeWidth={2} opacity={lines} /> : null)) : null}
          </Svg>
          {chipPos.map(([x, y], i) => {
            const base = i < 3;
            const o = base ? 1 : many * clamp01(many * 12 - (i - 3));
            const lab = ['Kp 12', 'Ki 30', 'Kd 0.8'][i % 3];
            const c = [C.blue, C.green, C.amber][i % 3];
            const px = base ? lerp(100 + i * 200, x, many) : x, py = base ? lerp(260, y, many) : y;
            return o > 0 ? <div key={i} style={{position: 'absolute', left: px, top: py, opacity: o, ...txt(34, 700, c, true), padding: '6px 16px', borderRadius: 999, border: `2.5px solid ${c}`, background: rgba(c, 0.14)}}>{base ? lab : `${lab.split(' ')[0]}${Math.floor(i / 3) + 1}`}</div> : null;
          })}
          {S.on('4.24s') ? <div style={{position: 'absolute', left: 1180, top: 820, width: 640, ...txt(34, 600, C.dim), whiteSpace: 'normal', opacity: many}}>many motors and sensors, all affecting each other</div> : null}
        </div>
      ) : null}
      <Svg>
        <g opacity={card}>
          <Water x={WX} y={WY} w={WW} h={WH} />
          <line x1={WX + 30} y1={CLY} x2={WX + WW - 30} y2={CLY} stroke={C.green} strokeWidth={4} />
          <Sans x={WX + WW - 30} y={WY + 40} s={24} c={C.green} w={700} a="end">course</Sans>
          <rect x={WX} y={RS.y} width={WW} height={RS.h} rx={18} fill={C.panel} stroke={C.line} strokeWidth={2} />
          <line x1={X0} y1={RS.z} x2={X1} y2={RS.z} stroke={C.dim} strokeWidth={2} />
          <Sans x={WX + 20} y={RS.y + 36} s={24} c={C.blue} w={700}>rudder angle</Sans>
          {/* baseline run */}
          {pBase > 0 && baseO > 0 ? (
            <g opacity={baseO}>
              <path d={wakeD(RUNS.base, pBase, true)} fill={rgba(C.red, 0.3)} />
              <path d={wakeD(RUNS.base, pBase)} fill="none" stroke={C.text} strokeWidth={3} opacity={0.7} />
              {effShade > 0 ? <path d={rudD(RUNS.base, pBase, true)} fill={rgba(C.blue, 0.35 * effShade)} /> : null}
              <path d={rudD(RUNS.base, pBase)} fill="none" stroke={C.blue} strokeWidth={3} />
            </g>
          ) : null}
          {/* the two extremes, faint and labelled */}
          {pX > 0 ? (
            <g opacity={0.5}>
              <path d={wakeD(RUNS.err, pX)} fill="none" stroke={C.red} strokeWidth={3} />
              <path d={wakeD(RUNS.eff, pX)} fill="none" stroke={C.amber} strokeWidth={3} strokeDasharray="10 6" />
              <path d={rudD(RUNS.err, pX)} fill="none" stroke={C.red} strokeWidth={3} />
              <path d={rudD(RUNS.eff, pX)} fill="none" stroke={C.amber} strokeWidth={3} strokeDasharray="10 6" />
            </g>
          ) : null}
          {/* the trade-off run */}
          {pMid > 0 ? (
            <g>
              <path d={wakeD(RUNS.mid, pMid, true)} fill={rgba(C.red, 0.15 + 0.35 * lit)} />
              <path d={wakeD(RUNS.mid, pMid)} fill="none" stroke={C.text} strokeWidth={4} />
              <path d={rudD(RUNS.mid, pMid, true)} fill={rgba(C.blue, 0.2 + 0.4 * lit)} />
              <path d={rudD(RUNS.mid, pMid)} fill="none" stroke={C.blue} strokeWidth={4} />
              {sweep > 0 && sweep < 1 ? <line x1={lerp(X0, X1, sweep)} y1={WY + 10} x2={lerp(X0, X1, sweep)} y2={RS.y + RS.h - 10} stroke={C.text} strokeWidth={3} opacity={0.8} /> : null}
            </g>
          ) : null}
          {cur ? (() => { const b = boatAt(cur.r, cur.p); return <Hull x={b.x} y={b.y} a={b.a} rud={b.rud} s={0.9} />; })() : null}
          {pX > 0 && !S.on('20.88s') ? <Hull x={X1} y={CLY} a={0} s={0.9} o={0.6} /> : null}
          {pMid >= 1 ? <Hull x={X1} y={CLY + RUNS.mid.dev(1)} a={0} s={0.9} /> : null}
        </g>
        {/* lines from the shadings to the cost's terms */}
        {S.on('26.24s') ? <path d={`M${X1 - 100},${CLY + 30} C1100,${CLY + 30} 1150,628 1390,622`} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray={`${S.ease('26.24s', 14) * 700} 700`} opacity={1 - fd('33.76s', 10)} /> : null}
        {S.on('28.56s') ? <path d={`M${X1 - 100},${RS.z + 20} C1150,${RS.z + 20} 1200,630 1600,622`} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray={`${S.ease('28.56s', 14) * 800} 800`} opacity={1 - fd('33.76s', 10)} /> : null}
      </Svg>
      {pX > 0 ? (
        <>
          <div style={{position: 'absolute', left: WX + 20, top: WY + 16, ...txt(26, 700, C.red), opacity: fd('16.88s', 10)}}>heavy on error: wake tight, rudder busy</div>
          <div style={{position: 'absolute', left: WX + 20, top: WY + WH - 48, ...txt(26, 700, C.amber), opacity: fd('16.88s', 10)}}>heavy on effort: rudder calm, wake wandering</div>
        </>
      ) : null}
      {S.on('12.48s') && !S.on('16.88s') ? <div style={{position: 'absolute', left: WX + 20, top: WY + 16, ...txt(26, 700, C.red), opacity: fd('12.48s')}}>error: where the wake strays</div> : null}
      {S.on('14.40s') && !S.on('16.88s') ? <div style={{position: 'absolute', left: WX + 260, top: RS.y + 14, ...txt(26, 700, C.blue), opacity: fd('14.40s')}}>effort: rudder work</div> : null}
      {/* the maths */}
      <In at="18.40s" x={RX} y={280} w={620}>
        <div style={{boxSizing: 'border-box', borderRadius: 18, background: rgba(C.blue, 0.16), border: `3px solid ${C.blue}`, padding: '18px 24px', ...txt(32, 700, C.text)}}>the maths: the best gains for the trade-off</div>
      </In>
      <In at="20.24s" x={RX} y={420} w={620}>
        <div style={{...txt(44, 700, C.text, true)}}><span style={{color: C.blue}}>u</span> = −<span style={{color: C.blue}}>K</span> <span style={{color: C.violet}}>x</span></div>
      </In>
      {S.on('24.16s') ? (
        <div style={{position: 'absolute', left: RX, top: 560, ...txt(40, 700, C.text, true), opacity: fd('24.16s')}}>
          J = <span style={{color: lit > 0.05 ? mix(C.text, C.green, lit) : C.text, textShadow: lit > 0.05 ? `0 0 ${20 * lit}px ${C.green}` : undefined}}>∫</span> (<span style={{color: C.red}}>xᵀ Q x</span> + <span style={{color: C.blue}}>uᵀ R u</span>) dt
        </div>
      ) : null}
      <In at="33.76s" x={RX} y={640} from="pop"><div style={{...txt(34, 800, C.green)}}>LQR: linear quadratic regulator</div></In>
      {/* K grows from a row into a matrix */}
      {S.on('20.24s') ? (() => {
        const rows = 1 + Math.round(4 * grow), cols = 3 + Math.round(4 * grow);
        return (
          <div style={{position: 'absolute', left: RX, top: 720, opacity: fd('20.24s'), display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{...txt(40, 800, C.blue, true)}}>K =</div>
            <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, 54px)`, gap: 6, padding: '8px 12px', borderLeft: `4px solid ${C.blue}`, borderRight: `4px solid ${C.blue}`}}>
              {Array.from({length: rows * cols}, (_, i) => <div key={i} style={{width: 54, height: 36, borderRadius: 6, background: rgba(C.blue, 0.15 + 0.5 * rnd(`k${i}`)), border: `1.5px solid ${rgba(C.blue, 0.6)}`}} />)}
            </div>
          </div>
        );
      })() : null}
      {S.on('36.80s') ? <div style={{position: 'absolute', left: RX, top: 1000 - 40, ...txt(26, 600, C.dim), opacity: fd('39.28s')}}>many inputs and outputs, one recipe</div> : null}
      <Illus x={WX} y={RS.y + RS.h + 20} at="s1" />
    </>
  );
};

// ---------------------------------------------------------------- S4-2 Look ahead; learn as you go
const chY = (x: number) => 560 + 150 * Math.sin(((x - 100) / 1720) * Math.PI * 1.6 + 0.3);
const chA = (x: number) => Math.atan((chY(x + 2) - chY(x - 2)) / 4) / DEG;
/** A dashed track from (x, y) at heading a (°), bending by k (°/px), length len: points. */
const track = (x: number, y: number, a: number, k: number, len: number, p = 1) => {
  const pts: [number, number][] = [[x, y]];
  let cx = x, cy = y, ca = a;
  const n = 24;
  for (let i = 1; i <= n * p; i++) { const ds = len / n; cx += ds * Math.cos(ca * DEG); cy += ds * Math.sin(ca * DEG); ca += k * ds; pts.push([cx, cy]); }
  return pts;
};

export const F15: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const slideOff = ez('s2', 22);
  // boat: start at x 260; step one segment on "first" (13.04), and again after the new fan (17.0)
  const step1 = ez('13.04s', 20), step2 = ez('18.24s', 24);
  const SEG = 110;
  const bx = 260 + SEG * step1 + SEG * step2;
  const by = chY(bx), ba = chA(bx);
  const Ks = [-0.12, -0.06, 0, 0.06, 0.12];
  const bestOf = (x: number) => {
    let best = 0, bd = 1e9;
    Ks.forEach((k, i) => { const p = track(x + 70 * Math.cos(chA(x) * DEG), chY(x) + 70 * Math.sin(chA(x) * DEG), chA(x), k, 420); const d = p.reduce((s, [px, py]) => s + Math.abs(py - chY(px)), 0); if (d < bd) { bd = d; best = i; } });
    return best;
  };
  const fan1At = 260, fan2At = 260 + SEG;
  const fan1 = S.on('7.36s') ? S.ease('7.36s', 18) : 0;
  const fan1Fade = fd('15.44s', 10);
  const fan2 = S.on('15.44s') ? S.ease('15.44s', 18, 6) : 0;
  const best1 = bestOf(fan1At), best2 = bestOf(fan2At);
  const bestOn = fd('11.12s', 8);
  const Fan: React.FC<{x0: number; p: number; o: number; best: number; bo: number}> = ({x0, p, o, best, bo}) => {
    const a = chA(x0), sx = x0 + 70 * Math.cos(a * DEG), sy = chY(x0) + 70 * Math.sin(a * DEG);
    return (
      <g opacity={o}>
        {Ks.map((k, i) => {
          const pts = track(sx, sy, a, k, 420, p);
          const isB = i === best && bo > 0;
          return <polyline key={i} points={pts.map(q => q.join(',')).join(' ')} fill="none" stroke={isB ? C.blue : rgba(C.text, 0.55)} strokeWidth={isB ? 6 : 3} strokeDasharray={isB ? undefined : '10 8'} />;
        })}
      </g>
    );
  };
  // horizon bracket
  const hx = lerp(fan1At, fan2At, step2) + 70;
  // adaptive half
  const SX = 470, SY = 760;
  const cup = ez('25.44s', 14);
  const ph = (S.f - S.at('s2')) / 30;
  const swing = (lag: number) => -60 + 32 * Math.sin(ph * 2.2 - lag);
  const lagNow = S.on('27.04s') ? 0.9 * (1 - ez('32.56s', 20)) : 0;
  const ghostA = swing(0), realA = swing(lagNow);
  const upd = ez('30.56s', 20);
  const half2 = fd('s2', 14, 10);
  // the load plot
  const LP = {x: 1110, y: 640, w: 640, h: 260};
  const lp = (u: number, v: number) => [LP.x + u * LP.w, LP.y + LP.h - v * LP.h];
  const ramp = S.on('35.12s') ? S.ease('35.12s', 30) : 0, stepP = S.on('38.56s') ? S.ease('38.56s', 24) : 0;
  const loadF = (u: number) => (u < 0.55 ? 0.15 + 0.4 * (u / 0.55) : u < 0.75 ? 0.55 : 0.95);
  const estF = (u: number) => (u < 0.55 ? 0.13 + 0.4 * (Math.max(0, u - 0.04) / 0.55) : u < 0.75 ? 0.53 : 0.55 + 0.4 * clamp01((u - 0.75) / 0.25) ** 0.6);
  const plotTo = ramp * 0.62 + stepP * 0.38;
  const polyF = (f: (u: number) => number, a: number, b: number) => Array.from({length: 60}, (_, i) => { const u = a + (b - a) * (i / 59); return lp(u, f(u)).join(','); }).join(' ');
  return (
    <>
      <H color={C.blue} at="0.20s">Look ahead; learn as you go</H>
      {/* predictive: the channel */}
      {slideOff < 1 ? (
        <div style={{position: 'absolute', inset: 0, transform: `translateX(${-1900 * slideOff}px)`, opacity: fd('s1', 14)}}>
          <Svg>
            <Water x={100} y={250} w={1720} h={660} />
            {[-130, 130].map(o => <polyline key={o} points={Array.from({length: 87}, (_, i) => { const x = 100 + i * 20; return `${x},${chY(x) + o}`; }).join(' ')} fill="none" stroke={rgba(C.teal, 0.55)} strokeWidth={4} />)}
            <Fan x0={fan1At} p={fan1} o={1 - fan1Fade} best={best1} bo={bestOn} />
            <Fan x0={fan2At} p={fan2} o={fan2 > 0 ? 1 : 0} best={best2} bo={fd('15.44s', 8, 18)} />
            {S.on('18.24s') ? (
              <g opacity={fd('18.24s', 10)}>
                <path d={`M${hx},${chY(hx) - 220} L${hx},${chY(hx) - 236} L${hx + 400},${chY(hx) - 236} L${hx + 400},${chY(hx) - 220}`} fill="none" stroke={C.text} strokeWidth={3} />
                <Sans x={hx + 200} y={chY(hx) - 250} s={26} c={C.text} w={700} a="middle">horizon</Sans>
              </g>
            ) : null}
            <Hull x={bx} y={by} a={ba} rud={S.on('20.80s') ? 0 : 8} s={1.1} />
            {S.on('20.80s') ? (
              <g opacity={fd('20.80s')}>
                <circle cx={bx - 70 * Math.cos(ba * DEG)} cy={by - 70 * Math.sin(ba * DEG)} r={30} fill="none" stroke={C.amber} strokeWidth={4} />
                <Sans x={bx - 70} y={by + 80} s={26} c={C.amber} w={700} a="middle">only the move for now</Sans>
              </g>
            ) : null}
          </Svg>
          <div style={{position: 'absolute', left: 130, top: 270, ...txt(30, 700, C.blue)}}>model predictive control</div>
          {S.on('7.36s') ? <div style={{position: 'absolute', left: 130, top: 860, ...txt(26, 600, C.dim), opacity: fd('7.36s')}}>predicted tracks over the next few moments</div> : null}
          <Illus x={1660} y={262} at="7.36s" />
        </div>
      ) : null}
      {/* adaptive: the model's ghost and the real arm */}
      {half2 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: half2}}>
          <div style={{position: 'absolute', left: 130, top: 260, ...txt(30, 700, C.violet)}}>adaptive control</div>
          <Svg>
            {(() => {
              const g = arm2(SX, SY, 240, 200, ghostA, 40), r = arm2(SX, SY, 240, 200, realA, 40);
              const gap = Math.abs(ghostA - realA) > 2;
              return (
                <g>
                  <Arm2 x={SX} y={SY} l1={240} l2={200} a1={ghostA} a2={40} c={rgba(C.violet, 0.3)} base={false} />
                  {gap ? <line x1={g.tx} y1={g.ty} x2={r.tx} y2={r.ty} stroke={C.red} strokeWidth={5} /> : null}
                  {S.on('29.76s') && gap ? <circle cx={(g.tx + r.tx) / 2} cy={(g.ty + r.ty) / 2} r={Math.hypot(g.tx - r.tx, g.ty - r.ty) / 2 + 18} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="8 6" opacity={fd('29.76s')} /> : null}
                  <Arm2 x={SX} y={SY} l1={240} l2={200} a1={realA} a2={40} />
                  {/* gripper and cup */}
                  <circle cx={r.tx} cy={r.ty} r={12} fill={C.slate} />
                  {cup > 0 ? <g transform={`translate(${r.tx}, ${r.ty + 16 - (1 - cup) * 120})`} opacity={cup}><path d="M-26,0 L26,0 L20,56 L-20,56 Z" fill={rgba(GREY, 0.35)} stroke={GREY} strokeWidth={4} /><path d="M26,12 q22,0 22,18 q0,16 -22,16" fill="none" stroke={GREY} strokeWidth={4} /></g> : null}
                </g>
              );
            })()}
            <Sans x={SX - 150} y={SY + 90} s={24} c={C.dim} w={600}>faint: the model's prediction</Sans>
          </Svg>
          <div style={{position: 'absolute', left: 1110, top: 290, boxSizing: 'border-box', width: 520, borderRadius: 18, background: rgba(C.blue, 0.14), border: `3px solid ${C.blue}`, padding: '18px 24px'}}>
            <div style={{...txt(28, 700, C.blue)}}>model of the arm</div>
            <div style={{position: 'relative', height: 56, overflow: 'hidden', marginTop: 6}}>
              <div style={{position: 'absolute', top: -56 * upd, ...txt(42, 700, C.text, true)}}>load: 0.2 kg</div>
              <div style={{position: 'absolute', top: 56 - 56 * upd, ...txt(42, 700, C.green, true)}}>load: 1.0 kg</div>
            </div>
          </div>
          <Illus x={1110} y={250} t="for example" />
          {S.on('s3') ? (
            <div style={{position: 'absolute', inset: 0, opacity: fd('s3')}}>
              <Svg>
                <line x1={LP.x} y1={LP.y + LP.h} x2={LP.x + LP.w} y2={LP.y + LP.h} stroke={C.dim} strokeWidth={3} />
                <line x1={LP.x} y1={LP.y} x2={LP.x} y2={LP.y + LP.h} stroke={C.dim} strokeWidth={3} />
                <Sans x={LP.x} y={LP.y - 16} s={24} c={C.dim}>load</Sans>
                <Sans x={LP.x + LP.w} y={LP.y + LP.h + 34} s={24} c={C.dim} a="end">time</Sans>
                {plotTo > 0 ? <polyline points={polyF(loadF, 0, plotTo)} fill="none" stroke={C.violet} strokeWidth={5} /> : null}
                {plotTo > 0 ? <polyline points={polyF(estF, 0, Math.min(plotTo, 0.75))} fill="none" stroke={C.blue} strokeWidth={4} strokeDasharray="10 8" /> : null}
                {plotTo > 0.75 ? <polyline points={polyF(estF, 0.75, plotTo)} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="10 8" /> : null}
                {ramp > 0.5 ? <Sans x={lp(0.28, 0.4)[0]} y={lp(0.28, 0.4)[1] - 20} s={24} c={C.blue} w={700} a="middle" o={fd('35.12s', 10, 16)}>slow: keeps up</Sans> : null}
                {stepP > 0.3 ? <Sans x={lp(0.82, 0.95)[0] - 30} y={lp(0.82, 0.95)[1] - 16} s={24} c={C.red} w={700} a="middle" o={fd('38.56s', 10, 8)}>sudden: late</Sans> : null}
              </Svg>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-3 Sorting control systems
type Pair = {name: string; at: string; l: {at: string; t: string; ex: string}; r: {at: string; t: string; ex: string}};
const PAIRS: Pair[] = [
  {name: 'open · closed loop', at: '5.12s', l: {at: '7.44s', t: 'open loop', ex: "a toaster's timer"}, r: {at: '8.96s', t: 'closed loop', ex: 'a thermostat'}},
  {name: 'linear · non-linear', at: '10.72s', l: {at: '12.96s', t: 'linear', ex: 'a spring'}, r: {at: '16.48s', t: 'non-linear', ex: 'an on-off thermostat'}},
  {name: 'time-invariant · time-varying', at: '19.52s', l: {at: '22.32s', t: 'time-invariant', ex: 'a kitchen scale'}, r: {at: '25.60s', t: 'time-varying', ex: 'a rocket burning fuel'}},
  {name: 'continuous · discrete', at: '28.72s', l: {at: '30.56s', t: 'continuous', ex: 'an analogue circuit'}, r: {at: '33.36s', t: 'discrete', ex: 'a microcontroller'}},
  {name: 'one in, one out · many in, many out', at: '37.44s', l: {at: '39.64s', t: 'single in, single out', ex: 'cruise control'}, r: {at: '45.04s', t: 'many in, many out', ex: 'an aircraft'}},
  {name: 'deterministic · stochastic', at: '46.32s', l: {at: '49.28s', t: 'deterministic', ex: 'a room heater'}, r: {at: '50.32s', t: 'stochastic', ex: 'a drone in gusts'}},
];
const ROW0 = 400, RH = 96, CW = 740, CH = 84;
const LXc = 100, RXc = 1080;

export const F16: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const flapIn = fd('2.16s', 12), rowsIn = fd('3.92s', 12);
  // current pair name and flap tilt
  let cur = -1;
  PAIRS.forEach((p, i) => { if (S.on(p.at)) cur = i; });
  let tilt = 0;
  PAIRS.forEach(p => {
    if (S.on(p.l.at) && !S.on(p.l.at, 18)) tilt = -24 * bell(S.lin(p.l.at, 18));
    if (S.on(p.r.at) && !S.on(p.r.at, 18)) tilt = 24 * bell(S.lin(p.r.at, 18));
  });
  const icon = (key: string, x: number, y: number) => {
    // small pictures, local to a card's icon box (90 × 60 at x, y)
    switch (key) {
      case "a toaster's timer": return <g><rect x={x + 10} y={y + 16} width={70} height={40} rx={12} fill="none" stroke={GREY} strokeWidth={3} /><circle cx={x + 45} cy={y + 36} r={12} fill="none" stroke={GREY} strokeWidth={3} /><line x1={x + 45} y1={y + 36} x2={x + 45} y2={y + 27} stroke={GREY} strokeWidth={3} /></g>;
      case 'a thermostat': return <g><circle cx={x + 45} cy={y + 32} r={24} fill="none" stroke={C.amber} strokeWidth={3} /><line x1={x + 45} y1={y + 32} x2={x + 58} y2={y + 20} stroke={C.amber} strokeWidth={3} /></g>;
      case 'a spring': {
        const dbl = S.on('14.80s') ? S.ease('14.80s', 12) : 0;
        return <g><line x1={x + 6} y1={y + 56} x2={x + 86} y2={y + 56} stroke={C.dim} strokeWidth={2} /><line x1={x + 6} y1={y + 56} x2={x + 6} y2={y + 4} stroke={C.dim} strokeWidth={2} /><line x1={x + 6} y1={y + 56} x2={x + 6 + 38 * (1 + dbl)} y2={y + 56 - 24 * (1 + dbl)} stroke={C.violet} strokeWidth={4} /><circle cx={x + 6 + 38 * (1 + dbl)} cy={y + 56 - 24 * (1 + dbl)} r={5} fill={C.violet} /></g>;
      }
      case 'an on-off thermostat': return <polyline points={`${x + 6},${y + 52} ${x + 44},${y + 52} ${x + 44},${y + 12} ${x + 86},${y + 12}`} fill="none" stroke={C.red} strokeWidth={4} />;
      case 'a kitchen scale': return <g><rect x={x + 10} y={y + 30} width={70} height={26} rx={6} fill="none" stroke={GREY} strokeWidth={3} /><line x1={x + 4} y1={y + 24} x2={x + 86} y2={y + 24} stroke={GREY} strokeWidth={4} /></g>;
      case 'a rocket burning fuel': {
        const burn = S.on('26.88s') ? S.ease('26.88s', 30) : 0;
        return <g><path d={`M${x + 20},${y + 32} L${x + 70},${y + 32} L${x + 88},${y + 40} L${x + 70},${y + 48} L${x + 20},${y + 48} Z`} fill="none" stroke={C.slate} strokeWidth={3} /><rect x={x + 4} y={y + 8} width={60} height={10} rx={4} fill="none" stroke={C.amber} strokeWidth={2} /><rect x={x + 5} y={y + 9} width={58 * (1 - 0.8 * burn)} height={8} rx={3} fill={C.amber} /></g>;
      }
      case 'an analogue circuit': return <polyline points={Array.from({length: 30}, (_, i) => `${x + 4 + i * 2.9},${y + 34 - 18 * Math.sin(i / 4)}`).join(' ')} fill="none" stroke={C.teal} strokeWidth={4} />;
      case 'a microcontroller': {
        const n = S.on('34.40s') ? Math.ceil(10 * S.lin('34.40s', 20)) : 0;
        return <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x + 6 + i * 8.6} cy={y + 34 - 18 * Math.sin((i * 3) / 4)} r={4} fill={C.teal} />)}</g>;
      }
      case 'cruise control': return <g><Arr x1={x + 2} y1={y + 32} x2={x + 36} y2={y + 32} c={C.text} w={3} /><rect x={x + 36} y={y + 18} width={22} height={28} rx={4} fill="none" stroke={C.text} strokeWidth={3} /><Arr x1={x + 58} y1={y + 32} x2={x + 90} y2={y + 32} c={C.text} w={3} /></g>;
      case 'an aircraft': return <g>{[14, 32, 50].map(yy => <Arr key={yy} x1={x + 2} y1={y + yy} x2={x + 34} y2={y + 32} c={C.text} w={2.5} />)}<rect x={x + 34} y={y + 18} width={22} height={28} rx={4} fill="none" stroke={C.text} strokeWidth={3} />{[14, 32, 50].map(yy => <Arr key={yy} x1={x + 56} y1={y + 32} x2={x + 90} y2={y + yy} c={C.text} w={2.5} />)}</g>;
      case 'a room heater': return <g><rect x={x + 8} y={y + 14} width={30} height={40} rx={5} fill="none" stroke={C.orange} strokeWidth={3} /><line x1={x + 46} y1={y + 30} x2={x + 88} y2={y + 30} stroke={C.orange} strokeWidth={4} /></g>;
      default: return null;
    }
  };
  const card = (side: 'l' | 'r', i: number) => {
    const p = PAIRS[i][side];
    if (!S.on(p.at)) return null;
    const k = S.ease(p.at, 16);
    const x1 = side === 'l' ? LXc : RXc, y1 = ROW0 + i * RH;
    const x = lerp(960 - CW / 2, x1, k), y = lerp(300, y1, k) - 60 * bell(k);
    const sc = lerp(0.6, 1, k);
    const c = side === 'l' ? C.teal : C.amber;
    const drone = p.ex === 'a drone in gusts';
    const body = (
      <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: CH, boxSizing: 'border-box', borderRadius: 16, background: drone ? '#14171c' : C.panel2, border: `3px solid ${c}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 18px'}}>
        <svg width={92} height={62} style={{flex: 'none'}}>{drone ? null : icon(p.ex, 0, 0)}</svg>
        <div style={{...txt(30, 800, c)}}>{p.t}</div>
        <div style={{...txt(28, 500, C.text)}}>{p.ex}</div>
      </div>
    );
    if (drone) {
      const tt = Math.max(0, (S.f - S.at(p.at)) / 30);
      const gustX = (rnd(`g${Math.floor(S.f / 6)}`) - 0.5) * 16;
      return (
        <div key={side + i} style={{position: 'absolute', left: x, top: y, transform: `scale(${sc})`, transformOrigin: 'top left'}}>
          <Fx w={CW} h={CH} effects={[snowFall({time: Math.min(10, tt), flakes: 2500, size: 4, speed: 120, wind: 900, windVariation: 0.6, color: '#ffffff', opacity: 1, seed: 5})]}>
            {body}
            <svg width={92} height={62} style={{position: 'absolute', left: 18, top: 11}}>
              <g transform={`translate(${46 + gustX}, 32)`}>
                <line x1={-30} y1={0} x2={30} y2={0} stroke={C.slate} strokeWidth={4} />
                <rect x={-10} y={-7} width={20} height={14} rx={4} fill={C.slate} />
                <ellipse cx={-30} cy={-6} rx={12} ry={3} fill={C.text} /><ellipse cx={30} cy={-6} rx={12} ry={3} fill={C.text} />
              </g>
            </svg>
          </Fx>
        </div>
      );
    }
    return <div key={side + i} style={{position: 'absolute', left: x, top: y, width: CW, height: CH, transform: `scale(${sc})`, transformOrigin: 'top left'}}>{body}</div>;
  };
  return (
    <>
      <H color={C.amber} at="0.20s">Sorting control systems</H>
      <Svg>
        <g opacity={rowsIn}>
          {PAIRS.map((_, i) => (
            <g key={i}>
              <rect x={LXc} y={ROW0 + i * RH} width={CW} height={CH} rx={16} fill="none" stroke={rgba(C.teal, 0.25)} strokeWidth={2} strokeDasharray="8 8" />
              <rect x={RXc} y={ROW0 + i * RH} width={CW} height={CH} rx={16} fill="none" stroke={rgba(C.amber, 0.25)} strokeWidth={2} strokeDasharray="8 8" />
            </g>
          ))}
        </g>
        <g opacity={flapIn} transform={`rotate(${tilt} 960 330)`}>
          <rect x={760} y={318} width={400} height={24} rx={12} fill={C.slate} />
          <circle cx={960} cy={330} r={14} fill={C.bg} stroke={C.slate} strokeWidth={4} />
        </g>
      </Svg>
      {cur >= 0 ? <div key={cur} style={{position: 'absolute', left: 0, width: 1920, top: 244, textAlign: 'center', ...txt(36, 800, C.text), opacity: S.lin(PAIRS[cur].at, 10)}}>{PAIRS[cur].name}</div> : null}
      {PAIRS.map((_, i) => <React.Fragment key={i}>{card('l', i)}{card('r', i)}</React.Fragment>)}
      <Illus x={1660} y={244} at="2.16s" />
    </>
  );
};
