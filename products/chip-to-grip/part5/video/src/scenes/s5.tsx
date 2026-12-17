// Scenes for section 5: How to organise a robot's mind (S5-1 sense-plan-act, S5-2 subsumption, S5-3 three layers)
import React from 'react';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {C, FONT, MONO, rgba, useS, In, H, Svg, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {BotTop, LoopRing, Wheel, Arr, Sans, Mono, GREY, txt, lerp, clamp01, mix, bell, useFade, useEase} from '../motifs';

const DEG = Math.PI / 180;

// ---------------------------------------------------------------- S5-1 Sense, plan, act
const FL = {x: 100, y: 380, w: 1720, h: 500};
const ROB = {x: 300, y: 790}, BOX = {x: 840, y: 560, s: 140}, FLAG = {x: 1480, y: 600};
const PATH: [number, number][] = [[340, 790], [640, 790], [900, 760], [1150, 730], [1340, 680], [1480, 625]];
const pathD = (pts: [number, number][], dx = 0, dy = 0) => 'M' + pts.map(([x, y]) => `${x + dx},${y + dy}`).join(' L');

const Tracing: React.FC<{dx: number; dy: number; o: number; pathP: number; red: number}> = ({dx, dy, o, pathP, red}) => (
  <g opacity={o} transform={`translate(${dx},${dy})`}>
    <rect x={ROB.x - 34} y={ROB.y - 34} width={68} height={68} rx={12} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="8 6" />
    <rect x={BOX.x} y={BOX.y} width={BOX.s} height={BOX.s} rx={8} fill={rgba(C.teal, 0.08)} stroke={C.teal} strokeWidth={3} strokeDasharray="8 6" />
    <path d={`M${FLAG.x},${FLAG.y + 30} L${FLAG.x},${FLAG.y - 50} L${FLAG.x + 44},${FLAG.y - 36} L${FLAG.x},${FLAG.y - 22}`} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="8 6" />
    {pathP > 0 ? <path d={pathD(PATH)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pathP} fill="none" stroke={mix(C.blue, C.red, red)} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" /> : null}
  </g>
);

export const F17: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const floor = fd('5.52s', 14);
  const lift = ez('21.12s', 18) * (1 - ez('33.28s', 20));
  const moved = ez('30.00s', 24);
  const fill = S.on('26.00s') ? Math.min(0.22, (S.f - S.at('26.00s')) / 30 * 0.12) + (S.on('s3') ? 0 : 0) : 0;
  const red = ez('33.28s', 14);
  const cone = S.on('19.52s') ? S.ease('19.52s', 30) : 0;
  const coneO = fd('19.52s', 8) * (1 - fd('21.12s', 14));
  const chain = [['15.76s', 'sense', C.amber], ['16.48s', 'plan', C.blue], ['17.28s', 'act', C.violet]] as const;
  const SL = {x: 100, y: 920, u: 70};
  const blocks = [['36.32s', 0, 1, C.amber], ['36.96s', 1, 7, C.blue], ['39.12s', 8, 0.8, C.violet], ['39.12s', 9, 0.8, C.violet], ['39.12s', 10, 0.8, C.violet], ['40.56s', 11, 1, C.amber]] as const;
  // the box drawn on the floor (the real one)
  const bxY = BOX.y + 170 * moved;
  return (
    <>
      <H color={C.blue} at="0.20s">Sense, plan, act</H>
      {/* the chain */}
      {chain.map(([k, l, c], i) => S.on(k) ? (
        <div key={l} style={{position: 'absolute', left: 1000 + i * 290, top: 130, width: 240, height: 96, opacity: fd(k), boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${c}`, background: rgba(c, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
          {l === 'plan' && fill > 0 ? <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: `${fill * 100}%`, background: rgba(C.blue, 0.55)}} /> : null}
          <div style={{position: 'relative', ...txt(36, 800, c)}}>{l}</div>
        </div>
      ) : null)}
      <Svg>
        {chain.slice(1).map(([k], i) => S.on(k) ? <Arr key={k} x1={1000 + i * 290 + 244} y1={178} x2={1000 + (i + 1) * 290 - 6} y2={178} c={C.slate} w={4} o={fd(k)} /> : null)}
        <g opacity={floor}>
          <rect x={FL.x} y={FL.y} width={FL.w} height={FL.h} rx={20} fill={C.panel} stroke={C.line} strokeWidth={2} />
          {coneO > 0 ? <path d={`M${ROB.x},${ROB.y} L${ROB.x + 900 * Math.cos((-40 + 20 * cone) * DEG)},${ROB.y + 900 * Math.sin((-40 + 20 * cone) * DEG)} L${ROB.x + 900 * Math.cos((-5 + 20 * cone) * DEG)},${ROB.y + 900 * Math.sin((-5 + 20 * cone) * DEG)} Z`} fill={rgba(C.amber, 0.16)} stroke={rgba(C.amber, 0.5)} strokeWidth={2} opacity={coneO} style={{clipPath: 'none'}} /> : null}
          <rect x={BOX.x} y={bxY} width={BOX.s} height={BOX.s} rx={8} fill={rgba(GREY, 0.3)} stroke={GREY} strokeWidth={4} />
          <line x1={FLAG.x} y1={FLAG.y + 30} x2={FLAG.x} y2={FLAG.y - 50} stroke={C.text} strokeWidth={4} />
          <path d={`M${FLAG.x},${FLAG.y - 50} L${FLAG.x + 44},${FLAG.y - 36} L${FLAG.x},${FLAG.y - 22} Z`} fill={C.green} />
          <BotTop x={ROB.x} y={ROB.y} s={1} />
        </g>
        {S.on('21.12s') ? <Tracing dx={-26 * lift} dy={-26 * lift + (S.on('33.28s') ? 0 : 0)} o={fd('21.12s', 12)} pathP={S.on('22.64s') ? S.ease('22.64s', 24) : 0} red={red} /> : null}
        {/* the look-think-step strip */}
        {S.on('35.20s') ? (
          <g opacity={fd('35.20s')}>
            <line x1={SL.x} y1={SL.y + 56} x2={SL.x + 12 * SL.u + 40} y2={SL.y + 56} stroke={C.dim} strokeWidth={2} />
            {blocks.map(([k, at, w, c], i) => S.on(k) ? <rect key={i} x={SL.x + at * SL.u + 4} y={SL.y} width={(w * SL.u - 8) * S.ease(k, 10)} height={48} rx={8} fill={rgba(c, 0.6)} stroke={c} strokeWidth={2} /> : null)}
          </g>
        ) : null}
      </Svg>
      {S.on('36.32s') ? <div style={{position: 'absolute', left: SL.x + 12 * SL.u + 70, top: SL.y + 4, ...txt(30, 600, C.dim), opacity: fd('36.32s')}}>look · <span style={{color: C.blue}}>think</span> · <span style={{color: C.violet}}>step</span> · look</div> : null}
      <In at="10.24s" x={FL.x + FL.w - 470} y={FL.y + 20} w={450}><div style={{...txt(30, 700, C.text), textAlign: 'right'}}>Shakey · SRI · late 1960s</div></In>
      {S.on('21.12s') ? <div style={{position: 'absolute', left: FL.x + 24, top: FL.y + 20, ...txt(28, 700, C.teal), opacity: fd('21.12s')}}>the world model</div> : null}
      {S.on('27.12s') && !S.on('s2') ? <div style={{position: 'absolute', left: 1290, top: 236, ...txt(26, 600, C.blue), opacity: fd('27.12s')}}>still planning…</div> : null}
      {S.on('33.28s') ? <div style={{position: 'absolute', left: BOX.x + BOX.s + 30, top: BOX.y + 230, ...txt(28, 700, C.red), opacity: fd('33.28s', 12, 10)}}>the plan runs into the box</div> : null}
      <Illus x={FL.x + 24} y={FL.y + FL.h - 44} at="5.52s" />
    </>
  );
};

// ---------------------------------------------------------------- S5-2 Stacked reflexes
const WX0 = 330, WX1 = 1030;
const WY = {avoid: 820, wander: 680, explore: 540};
const NODE = 720; // where explore cuts into wander

export const F18: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const tr = S.on('5.76s') ? S.ease('5.76s', 20) : 0;
  const sides = fd('9.04s', 12);
  const bare = S.on('10.32s') ? S.ease('10.32s', 16) : 0;
  const over = S.on('22.72s') && !S.on('26.88s');
  const drop = ez('22.72s', 12) * (1 - ez('26.88s', 12));
  const pulses = (k: string, y: number, c: string, per = 40, from = WX0, to = WX1, stopAt?: number) => {
    if (!S.on(k)) return null;
    const t = S.f - S.at(k);
    const out: React.ReactNode[] = [];
    for (let j = 0; j < 3; j++) {
      const ph = ((t + j * (per / 3)) % per) / per;
      let x = lerp(from, to, ph);
      if (stopAt !== undefined && x > stopAt) continue;
      out.push(<circle key={j} cx={x} cy={y} r={11} fill={c} />);
    }
    return out;
  };
  const wire = (y: number, label: string, k: string, c: string) => S.on(k) ? (
    <g opacity={fd(k)}>
      <line x1={WX0} y1={y} x2={WX1} y2={y} stroke={rgba(c, 0.8)} strokeWidth={5} />
      <Sans x={WX0 + 20} y={y - 18} s={28} c={c} w={700}>{label}</Sans>
    </g>
  ) : null;
  // the bug robot
  const bugT = S.on('34.72s') ? (S.f - S.at('34.72s')) / 30 : -1;
  const FLr = {x: 1240, y: 420, w: 580, h: 500};
  // a wandering path that skirts the three obstacles and stays inside the panel
  const BUGP: [number, number][] = [[80, 400], [130, 330], [140, 220], [260, 200], [300, 250], [350, 260], [420, 280], [500, 230], [540, 160]].map(([x, y]): [number, number] => [FLr.x + x, FLr.y + y]);
  const bug = (() => {
    if (bugT < 0) return {x: FLr.x + 80, y: FLr.y + 400, a: -40};
    const u = bugT;
    const pts = BUGP;
    const seg = Math.min(pts.length - 2, Math.floor(u * 2.6));
    const f = clamp01(u * 2.6 - seg);
    const [x0, y0] = pts[seg], [x1, y1] = pts[seg + 1];
    const jit = (rnd(`b${S.f}`) - 0.5) * 8;
    return {x: lerp(x0, x1, f) + jit, y: lerp(y0, y1, f) - jit, a: Math.atan2(y1 - y0, x1 - x0) / DEG};
  })();
  const trail = bugT > 0 ? Array.from({length: Math.floor(Math.min(bugT, 3.1) * 30)}, (_, i) => {
    const u = i / 30;
    const pts = BUGP;
    const seg = Math.min(pts.length - 2, Math.floor(u * 2.6)), f = clamp01(u * 2.6 - seg);
    return `${lerp(pts[seg][0], pts[seg + 1][0], f) + (rnd(`t${i}`) - 0.5) * 10},${lerp(pts[seg][1], pts[seg + 1][1], f) + (rnd(`u${i}`) - 0.5) * 10}`;
  }).join(' ') : '';
  return (
    <>
      <H color={C.violet} at="0.20s">Stacked reflexes</H>
      <In at="0.24s" x={100} y={240} from="left"><div style={{...txt(80, 800, C.text, true)}}>1986</div></In>
      {/* a small copy of S5-1's tracing, struck through, dropping away */}
      <Svg>
        <g opacity={fd('0.24s') * (1 - tr)} transform={`translate(420, ${250 + 220 * tr}) scale(0.32)`}>
          <rect x={0} y={0} width={700} height={300} rx={18} fill="none" stroke={C.teal} strokeWidth={6} strokeDasharray="14 10" />
          <rect x={300} y={90} width={110} height={110} fill="none" stroke={C.teal} strokeWidth={6} strokeDasharray="14 10" />
          <path d="M60,240 L280,240 L330,230 L460,210 L640,60" fill="none" stroke={C.blue} strokeWidth={8} />
          {S.on('5.76s') ? <line x1={-20} y1={320} x2={720} y2={-20} stroke={C.red} strokeWidth={14} /> : null}
        </g>
        <Sans x={680} y={300} s={30} c={C.dim} w={600} o={fd('4.56s') * (1 - tr)}>no world model</Sans>
        {/* sensors, motors and the wires */}
        <g opacity={sides}>
          <rect x={100} y={480} width={210} height={400} rx={18} fill={rgba(C.amber, 0.14)} stroke={C.amber} strokeWidth={4} />
          <Sans x={205} y={690} s={34} c={C.amber} w={800} a="middle">sensors</Sans>
          <rect x={1050} y={480} width={170} height={400} rx={18} fill={rgba(C.violet, 0.14)} stroke={C.violet} strokeWidth={4} />
          <Sans x={1135} y={690} s={34} c={C.violet} w={800} a="middle">motors</Sans>
        </g>
        {bare > 0 && !S.on('s1') ? <line x1={WX0} y1={WY.avoid} x2={lerp(WX0, WX1, bare)} y2={WY.avoid} stroke={C.slate} strokeWidth={5} /> : null}
        {wire(WY.avoid, 'avoid obstacles', 's1', C.teal)}
        {wire(WY.wander, 'wander', 's2', C.blue)}
        {S.on('s3') ? (
          <g opacity={fd('s3')}>
            <line x1={WX0} y1={WY.explore} x2={NODE - 60 * drop} y2={WY.explore} stroke={rgba(C.green, 0.8)} strokeWidth={5} />
            {drop < 1 ? <line x1={NODE - 60 * drop} y1={WY.explore} x2={WX1} y2={WY.explore} stroke={rgba(C.green, 0.8 * (1 - drop))} strokeWidth={5} /> : null}
            {drop > 0 ? <line x1={NODE - 60 * drop} y1={WY.explore} x2={NODE} y2={lerp(WY.explore, WY.wander, drop)} stroke={C.green} strokeWidth={5} /> : null}
            <Sans x={WX0 + 20} y={WY.explore - 18} s={28} c={C.green} w={700}>explore</Sans>
          </g>
        ) : null}
        {S.on('22.72s') ? (
          <g opacity={fd('22.72s')}>
            <circle cx={NODE} cy={WY.wander} r={24} fill={C.panel2} stroke={C.text} strokeWidth={4} />
            <Sans x={NODE} y={WY.wander + 10} s={28} c={C.text} w={800} a="middle">S</Sans>
          </g>
        ) : null}
        {/* pulses */}
        {pulses('14.24s', WY.avoid, C.teal, 36)}
        {S.on('16.52s') ? (over ? pulses('16.52s', WY.wander, C.blue, 40, WX0, WX1, NODE - 30) : pulses('16.52s', WY.wander, C.blue, 40)) : null}
        {over ? pulses('22.72s', WY.wander, C.green, 30, NODE, WX1) : null}
        {S.on('18.72s') && !S.on('26.88s') ? (over ? pulses('18.72s', WY.explore, C.green, 30, WX0, NODE - 60) : pulses('18.72s', WY.explore, C.green, 30)) : null}
        {/* the floor with no map */}
        {S.on('30.72s') ? (
          <g opacity={fd('30.72s')}>
            <rect x={FLr.x} y={FLr.y} width={FLr.w} height={FLr.h} rx={18} fill={C.panel} stroke={C.line} strokeWidth={2} />
            {[[FLr.x + 160, FLr.y + 260, 70], [FLr.x + 380, FLr.y + 330, 90], [FLr.x + 330, FLr.y + 110, 60]].map(([x, y, s], i) => <rect key={i} x={x} y={y} width={s} height={s} rx={8} fill={rgba(GREY, 0.3)} stroke={GREY} strokeWidth={3} />)}
            {trail ? <polyline points={trail} fill="none" stroke={rgba(C.violet, 0.8)} strokeWidth={3} /> : null}
          </g>
        ) : null}
        {S.on('30.72s') ? <BotTop x={bug.x} y={bug.y} s={0.45} a={bug.a} o={fd('30.72s')} /> : null}
      </Svg>
      <In at="28.48s" x={330} y={920}><div style={{...txt(40, 800, C.text)}}>subsumption <span style={{fontWeight: 600, color: C.dim, fontSize: 32}}>a higher layer overrides, or leaves alone</span></div></In>
      {S.on('30.72s') ? <div style={{position: 'absolute', left: FLr.x, top: FLr.y - 50, ...txt(28, 700, C.dim), opacity: fd('30.72s')}}>no map, no long thinking</div> : null}
      {S.on('34.72s') ? <Illus x={FLr.x + FLr.w - 180} y={FLr.y + FLr.h + 16} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-3 Three layers
const ST = {x: 100, y: 260, w: 1720, h: 660};
const BH = 200, BG = 30; // band height, gap (local)
const bandY = (i: number) => i * (BH + BG); // 0 top (planner) … 2 bottom (controller)

const Telegraph: React.FC<{x: number; y: number; c?: string; a?: number}> = ({x, y, c = C.slate, a = -30}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-40,10 A40,40 0 0 1 40,10 Z" fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} />
    <line x1={0} y1={10} x2={44 * Math.sin(a * DEG)} y2={10 - 44 * Math.cos(a * DEG)} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
    <rect x={-8} y={10} width={16} height={36} fill={c} />
  </g>
);
const ChartGlyph: React.FC<{x: number; y: number; c?: string}> = ({x, y, c = C.teal}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-40} y={-30} width={80} height={60} rx={6} fill={rgba(c, 0.15)} stroke={c} strokeWidth={3} />
    <path d="M-25,20 Q0,-10 25,-15" fill="none" stroke={c} strokeWidth={2} strokeDasharray="4 4" />
    <path d="M-6,-46 L-22,24 M-6,-46 L12,24" stroke={C.text} strokeWidth={4} />
  </g>
);

export const F19: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const bandsIn = (i: number) => (S.on('3.12s') ? S.ease('3.12s', 14, (2 - i) * 6) : 0);
  const fillB = (k: string) => fd(k, 12);
  const tint = S.on('s4') ? S.ease('s4', 14) * (1 - ez('35.12s', 14)) : 0;
  const bright = ez('32.68s', 16);
  const fxOn = S.on('s4') && !S.on('35.12s', 14);
  const t = S.f / 30;
  const W = ST.w;
  const band = (i: number, k: string, name: string, c: string, glyph: React.ReactNode, sub: string, pulseX: number | null) => {
    const y = bandY(i), f = fillB(k);
    return (
      <g key={i} opacity={bandsIn(i)} transform={`translate(0, ${(1 - bandsIn(i)) * 30})`}>
        <rect x={0} y={y} width={W} height={BH} rx={20} fill={rgba(c, 0.04 + 0.12 * f)} stroke={f > 0 ? c : C.line} strokeWidth={3} />
        {f > 0 ? (
          <g opacity={f}>
            <g transform={`translate(80, ${y + BH / 2 - 14})`}>{glyph}</g>
            <Sans x={24} y={y + BH - 22} s={24} c={C.dim} w={600} it>{sub}</Sans>
            <Sans x={170} y={y + 70} s={44} c={c} w={800}>{name}</Sans>
            {pulseX !== null ? <circle cx={170 + pulseX * (W - 220)} cy={y + BH - 14} r={9} fill={c} /> : null}
            {pulseX !== null ? <line x1={170} y1={y + BH - 14} x2={W - 50} y2={y + BH - 14} stroke={rgba(c, 0.3)} strokeWidth={2} /> : null}
          </g>
        ) : null}
      </g>
    );
  };
  const hum = S.on('10.80s') ? ((S.f * 0.37) % 1) : null;
  const tick = S.on('19.56s') ? Math.floor((S.f - S.at('19.56s')) / 30) % 8 / 8 + 0.01 : null;
  const creep = S.on('26.40s') ? clamp01((S.f - S.at('26.40s')) / 30 * 0.01) : null;
  const stack = (
    <svg width={ST.w} height={ST.h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {band(0, '24.84s', 'planner', C.teal, <ChartGlyph x={0} y={0} />, 'the chart', creep)}
      {band(1, '17.96s', 'sequencer', C.blue, <Telegraph x={0} y={0} />, "the watch's orders", tick)}
      {band(2, '6.64s', 'controller', C.amber, <Wheel x={0} y={0} r={30} c={C.blue} />, 'the hand on the wheel', hum)}
      {/* controller: loop rings, the bump */}
      {S.on('12.16s') ? [0, 1, 2, 3].map(j => <LoopRing key={j} cx={560 + j * 110} cy={bandY(2) + 80} R={30} boxes={false} show={{r: 0, sum: 0, e: 0, u: 0, x: 0, y: 0}} o={fd('12.16s', 10, j * 3)} token={((S.f * 0.08 + j * 0.25) % 1)} />) : null}
      {S.on('16.12s') ? (
        <g opacity={fd('16.12s', 6)}>
          <polyline points={`1100,${bandY(2) + 120} 1130,${bandY(2) + 120} 1145,${bandY(2) + 40} 1160,${bandY(2) + 120} 1190,${bandY(2) + 120}`} fill="none" stroke={C.red} strokeWidth={5} />
          <rect x={1220} y={bandY(2) + 56} width={60} height={60} rx={8} fill={C.red} />
          <Sans x={1300} y={bandY(2) + 98} s={28} c={C.red} w={700}>hit: stop now</Sans>
        </g>
      ) : null}
      {/* sequencer: step chips */}
      {[['20.32s', 'pick up the cup'], ['21.36s', 'move to the table'], ['22.56s', 'put it down']].map(([k, l], j) => S.on(k) ? (
        <g key={l} opacity={fd(k, 10)}>
          <rect x={560 + j * 330} y={bandY(1) + 40} width={300} height={64} rx={32} fill={rgba(C.blue, 0.18)} stroke={C.blue} strokeWidth={3} />
          <Sans x={710 + j * 330} y={bandY(1) + 82} s={28} c={C.text} w={700} a="middle">{l}</Sans>
        </g>
      ) : null)}
      {/* planner: house plan with a route, and jobs */}
      {S.on('27.32s') ? (
        <g opacity={fd('27.32s')}>
          <rect x={560} y={bandY(0) + 24} width={300} height={140} rx={6} fill="none" stroke={GREY} strokeWidth={3} />
          <line x1={710} y1={bandY(0) + 24} x2={710} y2={bandY(0) + 110} stroke={GREY} strokeWidth={3} />
          <line x1={560} y1={bandY(0) + 100} x2={650} y2={bandY(0) + 100} stroke={GREY} strokeWidth={3} />
          <path d={`M590,${bandY(0) + 140} L680,${bandY(0) + 140} L680,${bandY(0) + 60} L830,${bandY(0) + 60}`} fill="none" stroke={C.teal} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('27.32s', 20)} />
        </g>
      ) : null}
      {S.on('29.20s') ? ['1. kitchen', '2. laundry', '3. charge'].map((j, n) => <Sans key={j} x={960} y={bandY(0) + 60 + n * 42} s={30} c={C.text} w={600} o={fd('29.20s', 10, n * 4)}>{j}</Sans>) : null}
      {/* arrows both ways between the bands */}
      {S.on('29.20s') ? [0, 1].map(i => (
        <g key={i} opacity={fd('29.20s', 10, 8)}>
          <Arr x1={1560} y1={bandY(i) + BH - 30} x2={1560} y2={bandY(i + 1) + 34} c={C.slate} w={4} />
          <Arr x1={1620} y1={bandY(i + 1) + 34} x2={1620} y2={bandY(i) + BH - 30} c={C.slate} w={4} />
        </g>
      )) : null}
    </svg>
  );
  return (
    <>
      <H color={C.teal} at="0.20s">Three layers</H>
      <Fx x={ST.x} y={ST.y} w={ST.w} h={ST.h} effects={fxOn && tint > 0.005 ? [linearGradientTint({start: [0.5, 0], end: [0.5, lerp(1, 0.75, bright)], startColor: '#6aa9ff', endColor: '#ffbf5e', amount: clamp01(0.68 * tint)})] : []}>
        {stack}
      </Fx>
      {S.on('s4') ? (
        <>
          <div style={{position: 'absolute', left: ST.x + ST.w - 360, top: ST.y + 14, ...txt(30, 700, '#9cc4ff'), opacity: tint}}>slow: think</div>
          <div style={{position: 'absolute', left: ST.x + ST.w - 360, top: ST.y + ST.h - 54, ...txt(30, 700, C.amber), opacity: tint}}>fast: react</div>
        </>
      ) : null}
      <In at="35.12s" x={0} y={ST.y + ST.h + 16} w={1920}><div style={{...txt(40, 800, C.text), textAlign: 'center'}}>hybrid architecture</div></In>
      <Illus x={1660} y={210} at="6.64s" />
    </>
  );
};
