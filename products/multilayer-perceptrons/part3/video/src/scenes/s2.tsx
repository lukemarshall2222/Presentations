// Scenes for section 2: The hidden space
import React from 'react';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {C, MONO, FONT, H, Svg, Arrow, rgba, useS, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {D, DIGC, Lb, Unit, colY, Wires, Panel, CallNo, Cells, txt, lerp, clamp01, smooth, mix, Sub} from '../motifs';

// ---------------------------------------------------------------- F08 Learned basis functions
const lit = (S: any, k: string, c: string) => S.on(k) ? {color: c, background: rgba(c, 0.16 * S.lin(k, 10)), borderRadius: 8, boxShadow: `0 0 0 ${3 * S.lin(k, 10)}px ${rgba(c, 0.5)}`} : {};
const sigP = (x0: number, y0: number, w: number, h: number, c: number, a: number) =>
  Array.from({length: 81}, (_, i) => { const u = -1 + i / 40; const v = 1 / (1 + Math.exp(-a * (u - c))); return `${i ? 'L' : 'M'}${(x0 + (u + 1) / 2 * w).toFixed(1)},${(y0 + h - v * h).toFixed(1)}`; }).join(' ');
const powP = (x0: number, y0: number, w: number, h: number, k: number) =>
  Array.from({length: 81}, (_, i) => { const u = -1 + i / 40; const v = u ** k; return `${i ? 'L' : 'M'}${(x0 + (u + 1) / 2 * w).toFixed(1)},${(y0 + h / 2 - v * h / 2).toFixed(1)}`; }).join(' ');
const CENT = [-0.6, -0.2, 0.25, 0.65], SLOPE = [12, 3, 8, 2];
const LP = {x: 160, y: 600, w: 680, h: 300}, RP = {x: 1070, y: 600, w: 680, h: 300};

export const F08: React.FC = () => {
  const S = useS();
  const write = S.lin('4.16s', 24);
  const split = S.lin('14.08s', 14);
  const slide = S.ease('25.08s', 18), tilt = S.ease('25.60s', 18);
  const terms = [1, 2, 3, 4];
  return (
    <>
      <H color={C.cyan}>Learned basis functions</H>
      <div style={{position: 'absolute', left: 960, top: 236, transform: 'translateX(-50%)', clipPath: `inset(-20px ${100 - write * 100}% -30px -20px)`, whiteSpace: 'nowrap', ...txt(64, 600, C.text, true)}}>
        <span>y = Σ<Sub>h</Sub> </span>
        <span style={{padding: '0 4px', ...lit(S, '5.20s', C.violet)}}>v<Sub>h</Sub></span>
        <span> </span>
        <span style={{padding: '0 4px', ...lit(S, '6.48s', C.cyan)}}>φ(x | <span style={{padding: '0 2px', ...lit(S, '10.96s', C.gold)}}>w<Sub>h</Sub></span>)</span>
        <span> + </span>
        <span style={{padding: '0 4px', ...lit(S, '7.76s', C.violet)}}>v<Sub>0</Sub></span>
      </div>
      {/* the sum split into terms, each a small curve with its weight */}
      {split > 0 ? (
        <div style={{position: 'absolute', left: 960, top: 380, transform: `translateX(-50%) translateY(${(1 - split) * -30}px)`, opacity: split, display: 'flex', alignItems: 'center', gap: 14, whiteSpace: 'nowrap', ...txt(40, 600, C.text, true)}}>
          <span>y =</span>
          {terms.map(i => (
            <React.Fragment key={i}>
              <span style={{color: C.violet}}>v<Sub>{i}</Sub></span>
              <svg width={110} height={64} style={{background: rgba(C.cyan, 0.08), border: `2px solid ${rgba(C.cyan, 0.5)}`, borderRadius: 10}}>
                <path d={sigP(8, 8, 94, 48, slide ? lerp(0, CENT[i - 1], slide) : 0, lerp(5, SLOPE[i - 1], tilt))} fill="none" stroke={C.cyan} strokeWidth={3.5} />
              </svg>
              <span>+</span>
            </React.Fragment>
          ))}
          <span style={{color: C.violet}}>v<Sub>0</Sub></span>
        </div>
      ) : null}
      {/* fixed bases, engraved */}
      {S.on('16.64s') ? (
        <Panel x={LP.x - 50} y={LP.y - 80} w={LP.w + 100} h={LP.h + 130} o={S.lin('16.64s', 12)} title="fixed bases" c={C.slate}>
          <svg width={LP.w + 100} height={LP.h + 130} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={50} y1={80 + LP.h / 2} x2={50 + LP.w} y2={80 + LP.h / 2} stroke={rgba(C.dim, 0.3)} strokeWidth={1.5} />
            {[0, 1, 2, 3].map(k => (
              <g key={k}>
                <path d={powP(50, 81.5, LP.w, LP.h, k)} fill="none" stroke="#0b0c10" strokeWidth={5} opacity={0.9} />
                <path d={powP(50, 80, LP.w, LP.h, k)} fill="none" stroke={C.dim} strokeWidth={3} />
              </g>
            ))}
          </svg>
          {[['1', -0.9, 1, 10, 6], ['x²', -0.8, 0.64, -64, -20], ['x', -0.72, -0.72, 18, 0], ['x³', 0.72, 0.37, 0, 8]].map(([t, u, v, ox, oy], i) => (
            <div key={i} style={{position: 'absolute', left: 50 + ((u as number) + 1) / 2 * LP.w + (ox as number), top: 80 + LP.h / 2 - (v as number) * LP.h / 2 + (oy as number), ...txt(30, 700, C.dim, true)}}>{t}</div>
          ))}
        </Panel>
      ) : null}
      <Lb x={LP.x + LP.w / 2} y={LP.y + LP.h + 64} at="19.24s" s={30} w={700} c={C.dim} center>chosen before seeing any data</Lb>
      {/* learned bases: four sigmoids that slide and tilt */}
      {S.on('s2') ? (
        <Panel x={RP.x - 50} y={RP.y - 80} w={RP.w + 100} h={RP.h + 130} o={S.lin('s2', 12)} title="learned bases" c={C.cyan}>
          <svg width={RP.w + 100} height={RP.h + 130} style={{position: 'absolute', left: 0, top: 0}}>
            {CENT.map((c, i) => <path key={i} d={sigP(50, 80, RP.w, RP.h, lerp(0, c, slide), lerp(5, SLOPE[i], tilt))} fill="none" stroke={C.cyan} strokeWidth={4} opacity={0.55 + 0.15 * i} />)}
          </svg>
          <Illus x={RP.w + 100 - 170} y={20} t="for example" />
        </Panel>
      ) : null}
      <Lb x={RP.x + RP.w / 2} y={RP.y + RP.h + 64} at="28.48s" s={30} w={700} c={C.violet} center>the same backpropagation sets both</Lb>
      <Svg>
        <Arrow x1={1480} y1={420} x2={1640} y2={640} at="28.48s" color={C.violet} w={5} bend={-60} />
        <Arrow x1={1250} y1={610} x2={1215} y2={478} at="28.48s" d={14} color={C.violet} w={5} bend={-30} />
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- F09 Making similar inputs similar
const SQ = 440;
const LS = {x: 200, y: 320}, RS = {x: 1200, y: 320};
const sq = (o: {x: number; y: number}, a: number, b: number): [number, number] => [o.x + ((a + 0.15) / 1.3) * SQ, o.y + SQ - ((b + 0.15) / 1.3) * SQ];
const XOR = [{p: [0, 0], z: [0, 0], y: 0}, {p: [0, 1], z: [0, 1], y: 1}, {p: [1, 0], z: [1, 0], y: 1}, {p: [1, 1], z: [0, 0], y: 0}];

export const F09: React.FC = () => {
  const S = useS();
  const sqO = (o: {x: number; y: number}, title: React.ReactNode, c: string, op: number, extra?: React.ReactNode) => (
    <div style={{position: 'absolute', left: o.x, top: o.y, width: SQ, height: SQ, opacity: op, boxSizing: 'border-box', borderRadius: 18, background: rgba(C.panel, 0.7), border: `2.5px solid ${rgba(c, 0.6)}`}}>
      <div style={{position: 'absolute', left: 0, top: -50, ...txt(32, 800, c), whiteSpace: 'nowrap'}}>{title}</div>{extra}
    </div>
  );
  const move = S.ease('20.64s', 40);
  const merged = S.lin('25.52s', 12);
  const right = S.lin('s1', 12);
  const embed = S.lin('31.48s', 12);
  const dimLeft = 1 - 0.55 * S.lin('s1', 12);
  const pt = (k: number, x: number, y: number, o = 1, r = 16) => XOR[k].y
    ? <circle key={'p' + k + x} cx={x} cy={y} r={r} fill={C.green} stroke={C.bg} strokeWidth={3} opacity={o} />
    : <circle key={'p' + k + x} cx={x} cy={y} r={r} fill={C.bg} stroke={C.green} strokeWidth={4} opacity={o} />;
  return (
    <>
      <H color={C.cyan} sub="every learner assumes: similar inputs, similar outputs">Making similar inputs similar</H>
      {sqO(LS, <>inputs <span style={{fontFamily: MONO, color: C.dim, fontSize: 26}}>(x<Sub>1</Sub>, x<Sub>2</Sub>)</span></>, C.blue, S.lin(0, 12))}
      {right > 0 ? sqO(RS, <span>{embed > 0.5 ? 'an embedding' : 'hidden space'} <span style={{fontFamily: MONO, color: C.dim, fontSize: 26}}>(z<Sub>1</Sub>, z<Sub>2</Sub>)</span></span>, C.cyan, right) : null}
      <Svg>
        {/* the wash: nearby means similar */}
        {S.on('33.36s') ? (
          <g opacity={S.lin('33.36s', 20)}>
            <defs>
              <radialGradient id="wg"><stop offset="0%" stopColor={C.green} stopOpacity={0.35} /><stop offset="100%" stopColor={C.green} stopOpacity={0} /></radialGradient>
              <radialGradient id="ws"><stop offset="0%" stopColor={C.slate} stopOpacity={0.35} /><stop offset="100%" stopColor={C.slate} stopOpacity={0} /></radialGradient>
            </defs>
            {[[1, 0], [0, 1]].map(([a, b], i) => { const [x, y] = sq(RS, a, b); return <circle key={i} cx={x} cy={y} r={95} fill="url(#wg)" />; })}
            {(() => { const [x, y] = sq(RS, 0, 0); return <circle cx={x} cy={y} r={95} fill="url(#ws)" />; })()}
          </g>
        ) : null}
        {/* the left square's arrows */}
        <g opacity={dimLeft}>
          {(() => { const [ax, ay] = sq(LS, 0, 0), [bx, by] = sq(LS, 1, 1); return <>
            <Arrow x1={ax + 22} y1={ay - 22} x2={bx - 22} y2={by + 22} at="11.12s" color={C.rose} w={4} />
            <Arrow x1={bx - 22} y1={by + 22} x2={ax + 22} y2={ay - 22} at="11.12s" color={C.rose} w={4} />
          </>; })()}
          {(() => { const [ax, ay] = sq(LS, 0, 0), [bx, by] = sq(LS, 0, 1); return <>
            <Arrow x1={ax - 34} y1={ay - 24} x2={bx - 34} y2={by + 24} at="17.52s" color={C.dim} w={4} />
            <Arrow x1={bx - 34} y1={by + 24} x2={ax - 34} y2={ay - 24} at="17.52s" color={C.dim} w={4} />
          </>; })()}
        </g>
        {/* the separating line in hidden space */}
        {S.on('27.28s') ? (() => { const [x1, y1] = sq(RS, -0.12, 0.62), [x2, y2] = sq(RS, 0.62, -0.12); const p = S.ease('27.28s', 16); return <line x1={x1} y1={y1} x2={lerp(x1, x2, p)} y2={lerp(y1, y2, p)} stroke={C.violet} strokeWidth={5} strokeLinecap="round" />; })() : null}
        {/* the points: in the inputs, then carried along arcs into hidden space */}
        {XOR.map((q, k) => {
          const [ax, ay] = sq(LS, q.p[0], q.p[1]);
          if (!S.on('20.64s')) return pt(k, ax, ay);
          const t = clamp01(move * 1.3 - k * 0.1);
          const e = smooth(t);
          const [bx, by] = sq(RS, q.z[0], q.z[1]);
          const cx = (ax + bx) / 2, cy = Math.min(ay, by) - 220 - k * 30;
          const x = (1 - e) * (1 - e) * ax + 2 * (1 - e) * e * cx + e * e * bx, y = (1 - e) * (1 - e) * ay + 2 * (1 - e) * e * cy + e * e * by;
          const r = k === 3 ? lerp(16, 26, merged) : 16;
          return <g key={k}>{pt(k, ax, ay, 0.25)}{pt(k, x, y, 1, r)}</g>;
        })}
      </Svg>
      {/* point labels */}
      {XOR.map((q, k) => { const [x, y] = sq(LS, q.p[0], q.p[1]); return <Lb key={k} x={x + (q.p[0] ? 26 : -26)} y={y + (q.p[1] ? -52 : 20)} s={26} w={600} c={C.dim} mono right={!q.p[0]} o={dimLeft}>{`(${q.p[0]},${q.p[1]})`}</Lb>; })}
      <Lb x={LS.x + SQ / 2} y={LS.y + SQ + 26} at="6.08s" s={28} w={700} c={C.rose} center>not here</Lb>
      <Lb x={LS.x + SQ / 2} y={LS.y + SQ + 74} at="11.12s" s={28} w={600} c={C.rose} center>farthest apart, same answer</Lb>
      <Lb x={LS.x + SQ / 2} y={LS.y + SQ + 118} at="17.52s" s={28} w={600} c={C.dim} center>neighbours, different answers</Lb>
      {/* hidden units, for example */}
      <div style={{position: 'absolute', left: RS.x, top: RS.y + SQ + 24, opacity: right}}>
        <div style={txt(28, 600, C.cyan, true)}>z<Sub>1</Sub> = s(x<Sub>1</Sub> − x<Sub>2</Sub> − 0.5)</div>
        <div style={{...txt(28, 600, C.cyan, true), marginTop: 8}}>z<Sub>2</Sub> = s(x<Sub>2</Sub> − x<Sub>1</Sub> − 0.5)</div>
      </div>
      {right > 0 ? <Illus x={RS.x} y={RS.y + SQ + 112} t="for example" /> : null}
      <Lb x={sq(RS, 0, 0)[0] + 30} y={sq(RS, 0, 0)[1] - 62} at="25.52s" s={24} w={600} c={C.dim} mono>(0,0) and (1,1)</Lb>
      <Lb x={sq(RS, 1, 0)[0] - 24} y={sq(RS, 1, 0)[1] - 50} at="22.0s" s={24} w={600} c={C.dim} mono right>(1,0)</Lb>
      <Lb x={sq(RS, 0, 1)[0] + 30} y={sq(RS, 0, 1)[1] - 14} at="22.0s" s={24} w={600} c={C.dim} mono>(0,1)</Lb>
      <Lb x={RS.x + SQ + 24} y={RS.y + 120} at="33.36s" s={28} w={700} c={C.green} width={240}>nearby means similar, for this task</Lb>
      <Lb x={sq(RS, 0.32, 0.32)[0] + 4} y={sq(RS, 0.32, 0.32)[1] - 14} at="36.80s" s={26} w={700} c={C.violet}>a simple output layer</Lb>
      <Lb x={LS.x + SQ + 60} y={LS.y + 190} s={24} w={600} c={C.dim} width={280}>
        <span style={{display: 'inline-block', width: 18, height: 18, borderRadius: 9, background: C.green, marginRight: 10}} />answer 1<br />
        <span style={{display: 'inline-block', width: 18, height: 18, borderRadius: 9, border: `3px solid ${C.green}`, boxSizing: 'border-box', marginRight: 10, marginTop: 10}} />answer 0
      </Lb>
    </>
  );
};

// ---------------------------------------------------------------- F10 Digits in two hidden units
const PTS: number[][] = D.digits.pts;
const DP = {x: 790, y: 290, s: 580};
const dx = (v: number) => DP.x + 24 + v * (DP.s - 48), dy = (v: number) => DP.y + DP.s - 24 - v * (DP.s - 48);
const NX = {g: 120, h: 420, o: 610};
const HUY = [440, 560];
const OUY = colY(10, 500, 52);
/** The 64–2–10 network, small: an 8 x 8 input grid, two hidden units, ten outputs. */
const DigitNet: React.FC<{gridO: number; hidO: number; outO: number; hidLit?: number}> = ({gridO, hidO, outO, hidLit = 0}) => {
  const img = D.aeimg.x;
  const gr = Array.from({length: 8}, (_, i) => [NX.g + 160, 420 + 20 * i + 10] as [number, number]);
  return (
    <Svg>
      {hidO > 0 ? <Wires a={gr} b={HUY.map(y => [NX.h, y] as [number, number])} c={C.violet} o={0.25 * hidO} /> : null}
      {outO > 0 ? <Wires a={HUY.map(y => [NX.h, y] as [number, number])} b={OUY.map(y => [NX.o, y] as [number, number])} c={C.violet} o={0.25 * outO} /> : null}
      <Cells x={NX.g} y={420} cell={20} v={img} o={gridO} gap={1.5} />
      {HUY.map((y, i) => <Unit key={i} x={NX.h} y={y} r={24} c={C.cyan} fill={0.25 + 0.55 * hidLit} sw={3 + 2 * hidLit} o={hidO} />)}
      {OUY.map((y, i) => <Unit key={i} x={NX.o} y={y} r={16} c={C.violet} o={outO} />)}
    </Svg>
  );
};
export const F10: React.FC = () => {
  const S = useS();
  const plot = S.lin('11.20s', 12);
  const outl = S.lin('17.28s', 20);
  const rs: number[] = D.digits.restarts;
  const ax = {x: 1440, y: 620, w: 360};
  const ax0 = (v: number) => ax.x + ((v - 0.5) / 0.3) * ax.w;
  let lastX = -99, stack = 0;
  const dots = [...rs].map((v, i) => ({v, i})).sort((a, b) => a.v - b.v).map(d => { const x = ax0(d.v); stack = x - lastX < 20 ? stack + 1 : 0; lastX = x; return {...d, x, lift: stack * 20}; });
  const t0 = S.at('11.20s'), t1 = S.at('14.80s') - 14;
  return (
    <>
      <H color={C.cyan}>Digits in two hidden units</H>
      <DigitNet gridO={S.lin('2.00s', 12)} hidO={S.lin('2.00s', 12)} outO={S.lin('8.08s', 12)} hidLit={S.on('6.56s') ? S.lin('6.56s', 10) : 0} />
      <CallNo x={460} y={800} s={28} />
      <Lb x={NX.g + 80} y={600} at="2.00s" s={26} w={700} c={C.blue} center>64 inputs</Lb>
      {plot > 0 ? (
        <div style={{position: 'absolute', left: DP.x, top: DP.y, width: DP.s, height: DP.s, opacity: plot, borderRadius: 16, background: rgba(C.panel, 0.7), border: `2px solid ${C.line}`}} />
      ) : null}
      <Svg>
        {plot > 0 ? (
          <g opacity={plot}>

          </g>
        ) : null}
        {outl > 0 ? Object.entries(D.outlines).map(([k, o]: [string, any]) => {
          const c = DIGC[+k];
          const pts = o.hull.map((q: number[]) => `${dx(q[0]).toFixed(1)},${dy(q[1]).toFixed(1)}`).join(' ');
          return <polygon key={k} points={pts} fill={rgba(c, 0.08 * outl)} stroke={c} strokeWidth={3} strokeLinejoin="round" strokeDasharray="8 6" opacity={outl} />;
        }) : null}
        {S.on('11.20s') ? PTS.map((q, i) => {
          const st = t0 + ((t1 - t0) * i) / PTS.length;
          if (S.f < st) return null;
          const e = smooth((S.f - st) / 14);
          const x = lerp(NX.h + 30, dx(q[0]), e), y = lerp(500, dy(q[1]), e);
          return <text key={i} x={x} y={y + 9} textAnchor="middle" fill={DIGC[q[2]]} fontFamily={MONO} fontWeight={700} fontSize={26} opacity={0.4 + 0.6 * e}>{q[2]}</text>;
        }) : null}
        {/* restarts */}
        {S.on('27.04s') ? (
          <g opacity={S.lin('27.04s', 12)}>
            <line x1={ax.x} y1={ax.y} x2={ax.x + ax.w} y2={ax.y} stroke={C.dim} strokeWidth={3} />
            {[0.5, 0.6, 0.7, 0.8].map(v => <g key={v}><line x1={ax0(v)} y1={ax.y - 8} x2={ax0(v)} y2={ax.y + 8} stroke={C.dim} strokeWidth={3} /><text x={ax0(v)} y={ax.y + 40} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{Math.round(v * 100)} %</text></g>)}
          </g>
        ) : null}
        {S.on('29.20s') ? dots.map((d, n) => {
          const s = S.sp('29.20s', n * 4, {damping: 12});
          return <circle key={d.i} cx={d.x} cy={ax.y - 14 - d.lift - (1 - s) * 90} r={10} fill={d.v === 0.744 ? C.green : C.cyan} stroke={C.bg} strokeWidth={2.5} opacity={Math.min(1, s * 2)} />;
        }) : null}
        {S.on('30.96s') ? (() => { const a = ax0(0.571), b = ax0(0.744), y = ax.y - 92, p = S.ease('30.96s', 14); return <path d={`M${a},${y + 16} V${y} H${lerp(a, b, p)} ${p > 0.98 ? `V${y + 16}` : ''}`} fill="none" stroke={C.gold} strokeWidth={3} />; })() : null}
      </Svg>
      {/* section signs at the edge of each region */}
      {outl > 0 ? Object.entries(D.outlines).map(([k, o]: [string, any]) => {
        // a shelf mark in the margin, on the edge nearest the class's median
        const [mx, my] = o.c;
        const e = [mx, 1 - mx, my, 1 - my];
        const k_ = e.indexOf(Math.min(...e));
        const x = k_ === 0 ? DP.x - 30 : k_ === 1 ? DP.x + DP.s + 30 : dx(mx);
        const y = k_ === 2 ? DP.y + DP.s + 28 : k_ === 3 ? DP.y - 26 : dy(my);
        return <div key={k} style={{position: 'absolute', left: x - 22, top: y - 20, width: 44, height: 40, borderRadius: 8, background: DIGC[+k], opacity: outl, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 800, C.bg, true)}}>§{k}</div>;
      }) : null}
      <Lb x={DP.x} y={DP.y + DP.s + 58} at="11.20s" s={26} w={700} c={C.cyan}>hidden unit 1, 0 to 1 →</Lb>
      <div style={{position: 'absolute', left: DP.x - 84, top: DP.y + DP.s / 2, opacity: plot, transform: 'translate(-50%, -50%) rotate(-90deg)', whiteSpace: 'nowrap', ...txt(26, 700, C.cyan)}}>hidden unit 2, 0 to 1 →</div>
      <Illus x={DP.x + 120} y={DP.y - 78} t="one simulation · 160 held-out images" at="11.20s" />
      <Lb x={1440} y={300} at="24.08s" s={34} w={800} c={C.green} width={380}><span style={{fontFamily: MONO}}>74 %</span> of held-out images right</Lb>
      <Lb x={1440} y={410} at="27.04s" s={26} w={600} c={C.dim}>eight random starts</Lb>
      <Lb x={(ax0(0.571) + ax0(0.744)) / 2} y={ax.y - 140} at="30.96s" s={28} w={700} c={C.gold} center>57 % to 74 %</Lb>
      <Lb x={1440} y={700} at="35.60s" s={28} w={600} c={C.text} width={380}>same data, same network, a different minimum each time</Lb>
    </>
  );
};

// ---------------------------------------------------------------- F11 A hidden unit is a template
const TP: number[][][] = D.digits.templ;
const INIT: number[][][] = D.templ.init;
const PROBE = D.templ.probe;
const IM1 = {x: 520, y: 330}, IM2 = {x: 1380, y: 330}, CELLT = 46;
const SmallNet: React.FC<{o: number; wireLit: number}> = ({o, wireLit}) => {
  const ins = colY(16, 560, 28).map(y => [140, y] as [number, number]);
  const hs = [[280, 520], [280, 620]] as [number, number][];
  const outs = colY(10, 570, 40).map(y => [390, y] as [number, number]);
  return (
    <g opacity={o}>
      <Wires a={ins} b={[hs[1]]} c={C.violet} o={0.18} w={1.2} />
      <Wires a={ins} b={[hs[0]]} c={wireLit > 0 ? C.gold : C.violet} o={0.18 + 0.5 * wireLit} w={1.2 + wireLit} />
      <Wires a={hs} b={outs} c={C.violet} o={0.18} w={1.2} />
      {ins.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={rgba(C.blue, 0.4)} stroke={C.blue} strokeWidth={1.5} />)}
      {hs.map(([x, y], i) => <Unit key={i} x={x} y={y} r={18} c={C.cyan} />)}
      {outs.map(([x, y], i) => <Unit key={i} x={x} y={y} r={11} c={C.violet} sw={2} />)}
    </g>
  );
};
/** A weight image: cells start grey grain (gr = 1) and develop into gold and blue. */
const WImg: React.FC<{x: number; y: number; w: number[][]; init: number[][]; pos: number; neg: number; gr: number; fly?: number; seed: string}> = ({x, y, w, init, pos, neg, gr, fly = 1, seed}) => (
  <g>
    <rect x={x - 4} y={y - 4} width={CELLT * 8 + 8} height={CELLT * 8 + 8} rx={8} fill={C.bg} stroke={C.line} strokeWidth={2} />
    {w.flatMap((row, i) => row.map((v, j) => {
      const k = i * 8 + j;
      const f = clamp01(fly * 1.4 - (k / 64) * 0.4);
      const sx = 140, sy = 350 + (k % 16) * 28;
      const cx = lerp(sx, x + j * CELLT, smooth(f)), cy = lerp(sy, y + i * CELLT, smooth(f));
      const col = v >= 0 ? rgba(C.gold, Math.min(1, v / 0.6) * pos) : rgba(C.blue, Math.min(1, -v / 0.6) * neg);
      const g = 0.25 + 0.5 * (0.5 + init[i][j] * 5);
      const grain = mix('#23272f', '#9aa3b5', g * (0.6 + 0.4 * rnd(seed + k)));
      return (
        <g key={k} opacity={f > 0 ? 1 : 0}>
          <rect x={cx + 2} y={cy + 2} width={(CELLT - 4) * lerp(0.3, 1, f)} height={(CELLT - 4) * lerp(0.3, 1, f)} rx={3} fill={rgba(C.slate, 0.2)} />
          <rect x={cx + 2} y={cy + 2} width={(CELLT - 4) * lerp(0.3, 1, f)} height={(CELLT - 4) * lerp(0.3, 1, f)} rx={3} fill={col} opacity={1 - gr} />
          {gr > 0 ? <rect x={cx + 2} y={cy + 2} width={CELLT - 4} height={CELLT - 4} rx={3} fill={grain} opacity={gr} /> : null}
          {gr > 0 ? Array.from({length: 4}, (_, n) => <rect key={n} x={cx + 6 + rnd(seed + k + 'x' + n) * (CELLT - 14)} y={cy + 6 + rnd(seed + k + 'y' + n) * (CELLT - 14)} width={3} height={3} fill={rnd(seed + k + 'c' + n) > 0.5 ? '#d8d4cc' : '#101216'} opacity={gr * 0.8} />) : null}
        </g>
      );
    }))}
  </g>
);
export const F11: React.FC = () => {
  const S = useS();
  const fly = S.ease('2.72s', 40);
  const pos = S.lin('6.88s', 12), neg = S.lin('8.16s', 12);
  const im2 = S.lin('8.16s', 14, 6);
  // grain on "Nobody", developing on "shaped"
  const gr = S.on('23.84s') ? S.lin('23.84s', 24) * (1 - smooth(S.lin('26.96s', 60))) : 0;
  // the transparency: first digit slides on, then off as the second slides on
  const in1 = S.ease('10.72s', 24), swap = S.ease('22.72s', 24), out2 = S.lin('23.84s', 10);
  const sheetX = (k: number) => k === 0 ? lerp(-420, IM1.x, in1) + swap * 1500 : lerp(-420, IM1.x, swap);
  const zv = S.on('22.72s') ? lerp(PROBE[0].z1, PROBE[1].z1, S.ease('22.72s', 24, 10)) : S.on('20.80s') ? PROBE[0].z1 * S.ease('20.80s', 20) : 0;
  const goldO = S.lin('15.04s', 10), blueO = S.lin('17.44s', 10);
  const sheet = (k: number) => {
    const pr = PROBE[k];
    const x = sheetX(k), y = IM1.y;
    const o = k === 0 ? (S.on('10.72s') ? 1 : 0) * (1 - swap) : (S.on('22.72s') ? 1 : 0) * (1 - out2);
    if (o <= 0) return null;
    return (
      <g key={k} opacity={o}>
        <rect x={x - 14} y={y - 14} width={CELLT * 8 + 28} height={CELLT * 8 + 28} rx={10} fill={rgba('#ffffff', 0.05)} stroke={rgba('#ffffff', 0.55)} strokeWidth={2.5} />
        {pr.img.flatMap((row: number[], i: number) => row.map((v: number, j: number) => {
          const w = TP[0][i][j];
          const bright = v > 0.5;
          const oc = bright ? (w > 0.05 ? C.gold : w < -0.05 ? C.blue : null) : null;
          const oo = oc === C.gold ? goldO : oc === C.blue ? blueO : 0;
          return (
            <g key={i * 8 + j}>
              <rect x={x + j * CELLT + 7} y={y + i * CELLT + 7} width={CELLT - 14} height={CELLT - 14} rx={4} fill={rgba('#ffffff', 0.85 * v)} />
              {oc && oo > 0 ? <rect x={x + j * CELLT + 3} y={y + i * CELLT + 3} width={CELLT - 6} height={CELLT - 6} rx={5} fill="none" stroke={oc} strokeWidth={4} opacity={oo} /> : null}
            </g>
          );
        }))}
      </g>
    );
  };
  return (
    <>
      <H color={C.cyan}>A hidden unit is a template</H>
      <Svg>
        <SmallNet o={S.lin(0, 12)} wireLit={S.on('2.72s') ? S.lin('2.72s', 8) * (1 - fly) : 0} />
        {S.on('2.72s') ? <WImg x={IM1.x} y={IM1.y} w={TP[0]} init={INIT[0]} pos={pos} neg={neg} gr={gr} fly={fly} seed="a" /> : null}
        {im2 > 0 ? <g opacity={im2}><WImg x={IM2.x} y={IM2.y} w={TP[1]} init={INIT[1]} pos={pos} neg={neg} gr={gr} seed="b" /></g> : null}
        {/* the unit's output */}
        {S.on('9.60s') ? (
          <g opacity={S.lin('9.60s', 12)}>
            <circle cx={1090} cy={515} r={64} fill={C.bg} stroke={C.cyan} strokeWidth={4} />
            <clipPath id="zc"><circle cx={1090} cy={515} r={60} /></clipPath>
            <rect x={1026} y={579 - 120 * zv} width={128} height={120 * zv} fill={rgba(C.cyan, 0.75)} clipPath="url(#zc)" />
          </g>
        ) : null}
        {sheet(0)}{sheet(1)}
      </Svg>
      <Lb x={IM1.x} y={IM1.y - 56} at="2.72s" d={20} s={30} w={800} c={C.cyan}>hidden unit 1: its 64 weights</Lb>
      <Lb x={IM2.x} y={IM2.y - 56} at="8.16s" d={6} s={30} w={800} c={C.cyan}>hidden unit 2</Lb>
      <Lb x={IM1.x} y={IM1.y + CELLT * 8 + 22} at="6.88s" s={28} w={700} c={C.gold}>gold: positive</Lb>
      <Lb x={IM1.x + 200} y={IM1.y + CELLT * 8 + 22} at="8.16s" s={28} w={700} c={C.blue}>blue: negative</Lb>
      <Lb x={1090} y={410} at="9.60s" s={28} w={700} c={C.cyan} center mono>z = sigmoid(w<span style={{fontSize: '0.7em', verticalAlign: '0.5em'}}>T</span>x + w<Sub>0</Sub>)</Lb>
      {S.on('20.80s') ? <Lb x={1090} y={600} s={30} w={700} c={C.cyan} center mono>{zv.toFixed(2)}</Lb> : null}
      <Lb x={1090} y={650} at="20.80s" s={24} w={600} c={C.dim} center>{S.on('22.72s') ? `a held-out ${PROBE[1].cls}` : `a held-out ${PROBE[0].cls}`}</Lb>
      <Lb x={1090} y={690} at="22.72s" s={26} w={700} c={C.text} center out="23.84s">matches less</Lb>
      <Lb x={IM1.x} y={IM1.y + CELLT * 8 + 22} at="15.04s" s={28} w={700} c={C.text} style={{marginTop: 44}} out="23.84s">bright pixels on gold raise it; on blue, lower it</Lb>
      <Lb x={960} y={930} at="29.12s" s={34} w={800} c={C.text} center>shaped by backpropagation to separate the classes</Lb>
      <CallNo x={130} y={830} s={24} />
      <Illus x={IM2.x + 40} y={IM2.y + CELLT * 8 + 26} t="illustration: transparency, grain" at="10.72s" />
    </>
  );
};

// ---------------------------------------------------------------- F12 Reusing the hidden layer
const BLK = {w: 120, h: 250};
const AX = {i: 230, b: 360, o: 600}, BX = {i: 1120, b: 1250, o: 1490};
const ROWY = 430;
const Block: React.FC<{x: number; y: number; o?: number; thick?: number; glow?: number}> = ({x, y, o = 1, thick = 3, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: BLK.w, height: BLK.h, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: mix('#1f3b42', '#2c6470', glow), border: `${thick}px solid ${C.cyan}`}}>
    {[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: BLK.w / 2 - 20, top: 26 + i * 52, width: 40, height: 40, borderRadius: 20, background: rgba(C.cyan, 0.35 + 0.4 * glow), border: `3px solid ${C.cyan}`, boxSizing: 'border-box'}} />)}
  </div>
);
const Stack: React.FC<{x: number; y: number; n: number; w: number; tags?: number; label?: string; o?: number; unl?: boolean}> = ({x, y, n, w, tags = 1, o = 1, unl}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    {Array.from({length: n}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: (i % 3) * 3 - 3, top: -i * 7, width: w, height: 38, borderRadius: 6, background: unl ? '#d9d4c8' : '#e9e3d6', border: '1.5px solid #a9a191', boxShadow: '0 2px 4px rgba(0,0,0,0.3)'}}>
        {!unl ? <div style={{position: 'absolute', right: 14, top: 8, width: 46, height: 22, borderRadius: 4, background: C.gold, opacity: tags, transform: `translateY(${-(1 - tags) * 40}px)`}} /> : null}
      </div>
    ))}
  </div>
);
export const F12: React.FC = () => {
  const S = useS();
  const hl = S.lin('1.76s', 12), thick = S.lin('3.52s', 10);
  // the block: lifted out of A on "keep", carried into B, set down
  const lift = S.ease('9.76s', 12);
  const carry = S.ease('9.76s', Math.round((12.16 - 9.76) * 30) + 4, 12);
  const down = S.ease('12.16s', 12, 4);
  const bx = lerp(AX.b, BX.b, carry);
  const by = ROWY - BLK.h / 2 - 70 * lift + 70 * down;
  const bevel = S.on('9.76s') ? S.lin('9.76s', 12) * (1 - S.lin('13.68s', 12)) : 0;
  const bOn = S.on('9.76s') && bevel > 0.005;
  const bSkel = S.lin('12.16s', 12, -24);
  const flick = S.on('14.80s') ? 0.35 + 0.45 * Math.abs(Math.sin((S.f - S.at('14.80s')) / 3)) * (1 - S.lin('14.80s', 60, 30)) : 0;
  const tagsOff = S.lin('28.76s', 20);
  const r2 = S.lin('s2', 12);
  const col = (x: number, n: number, cy: number, gap: number) => colY(n, cy, gap).map(y => [x, y] as [number, number]);
  const aIn = col(AX.i, 5, ROWY, 56), aOut = col(AX.o, 3, ROWY, 80);
  const bIn = col(BX.i, 5, ROWY, 56), bOut = col(BX.o, 3, ROWY, 80);
  const bL = (x: number) => col(x, 4, ROWY, 52);
  const inA = carry < 0.02;
  const cY = 830, cIn = col(560, 4, cY, 46), cOut = col(1000, 3, cY, 60);
  return (
    <>
      <H color={C.cyan}>Reusing the hidden layer</H>
      <Lb x={110} y={236} at="s1" s={28} w={800} c={C.slate}>transfer learning</Lb>
      <Lb x={110} y={696} at="s2" s={28} w={800} c={C.slate}>semisupervised learning</Lb>
      <Svg>
        {/* network A */}
        <Wires a={aIn} b={bL(AX.b + BLK.w / 2)} c={C.violet} o={0.28 * (inA ? 1 : 0.3)} />
        <Wires a={bL(AX.b + BLK.w / 2)} b={aOut} c={C.violet} o={0.28 * (inA ? 1 : 0.3)} />
        {aIn.map(([x, y], i) => <Unit key={i} x={x} y={y} r={14} c={C.blue} />)}
        {aOut.map(([x, y], i) => <Unit key={i} x={x} y={y} r={16} c={C.violet} />)}
        {/* network B: fresh gold outputs */}
        {bSkel > 0 ? (
          <g opacity={bSkel}>
            <Wires a={bIn} b={bL(BX.b + BLK.w / 2)} c={C.violet} o={0.28 * down} />
            <Wires a={bL(BX.b + BLK.w / 2)} b={bOut} c={C.gold} o={0.3 * down + flick} w={2} />
            <rect x={BX.b} y={ROWY - BLK.h / 2} width={BLK.w} height={BLK.h} rx={18} fill="none" stroke={rgba(C.cyan, 0.6)} strokeWidth={3} strokeDasharray="10 8" />
            {bIn.map(([x, y], i) => <Unit key={i} x={x} y={y} r={14} c={C.blue} />)}
            {bOut.map(([x, y], i) => <Unit key={i} x={x} y={y} r={16} c={C.gold} fill={0.4} />)}
          </g>
        ) : null}
        {/* row 2 */}
        {r2 > 0 ? (
          <g opacity={r2}>
            <Wires a={cIn} b={bL(820).map(([x, y]) => [x, y - ROWY + cY] as [number, number])} c={C.violet} o={0.28} />
            <Wires a={bL(820).map(([x, y]) => [x, y - ROWY + cY] as [number, number])} b={cOut} c={C.violet} o={0.28} />
            {cIn.map(([x, y], i) => <Unit key={i} x={x} y={y} r={13} c={C.blue} />)}
            {cOut.map(([x, y], i) => <Unit key={i} x={x} y={y} r={15} c={C.violet} />)}
          </g>
        ) : null}
        <Arrow x1={400} y1={830} x2={530} y2={830} at="20.08s" color={C.cyan} w={5} />
        <Arrow x1={1180} y1={860} x2={1036} y2={850} at="22.16s" color={C.gold} w={5} />
      </Svg>
      {/* the hidden layer: one block, bevelled while it is lifted out and lent */}
      <Fx x={0} y={0} w={1920} h={1080} effects={bOn ? [bevelAlpha({edgeThickness: Math.min(200, Math.max(0, 22 * bevel)), lightAngle: -60, lightIntensity: Math.min(1, Math.max(0, 0.85 * bevel))})] : []} style={{pointerEvents: 'none'}}>
        <Block x={bx} y={by} thick={3 + 4 * thick} glow={hl} />
      </Fx>
      {/* the stacks */}
      {S.on('s1') ? <Stack x={170} y={680 - 80} n={9} w={470} tags={1 - tagsOff} o={S.lin('s1', 12)} /> : null}
      <Lb x={180} y={648} at="s1" s={24} w={700} c={C.dim}>a big task, plenty of labels</Lb>
      {S.on('14.80s') ? <Stack x={1180} y={672} n={3} w={300} o={S.lin('14.80s', 12)} /> : null}
      <Lb x={1180} y={600} at="14.80s" s={24} w={700} c={C.dim}>a related task, few labels</Lb>
      {S.on('20.08s') ? <Stack x={110} y={900} n={10} w={280} unl o={S.lin('20.08s', 12)} /> : null}
      <Lb x={110} y={940} at="20.08s" s={24} w={700} c={C.dim}>lots of unlabelled data</Lb>
      {r2 > 0 ? <Block x={820 - BLK.w / 2} y={cY - BLK.h / 2} o={r2} /> : null}
      {S.on('22.16s') ? <Stack x={1200} y={880} n={3} w={260} o={S.lin('22.16s', 12)} /> : null}
      <Lb x={1200} y={920} at="22.16s" s={24} w={700} c={C.dim}>a few labels</Lb>
      <Lb x={1550} y={500} at="12.16s" s={26} w={700} c={C.gold} width={300}>new output layer</Lb>
      <Lb x={680} y={520} at="28.76s" s={84} w={800} c={C.rose}>?</Lb>
      <Lb x={740} y={548} at="28.76s" s={30} w={700} c={C.rose}>a hidden layer without labels?</Lb>
      <Illus x={1580} y={196} t="illustration" at="s1" />
    </>
  );
};
