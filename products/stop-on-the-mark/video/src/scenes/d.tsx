// How hard to push (S0301 to S0307): the dashed rail, the crossing gate, the H-bridge, the station lights that dip,
// the blank rating plate, the current with nowhere to go, and the two hundred windows.
import React from 'react';
import {evolve} from '@remotion/effects/evolve';
import {hue} from '@remotion/effects/hue';
import {C, FONT, MONO, HAND, H, Svg, rgba, useS, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {V} from '../values';
import {Loco, Track, Transformer, CrossingGate, StationLamp, SignalBox, Town, TOWN_WINDOWS, clamp01, lerp, smooth, mix} from '../rail';
import {Controller, Dial, Chip as IC, Coil, Switch} from '../parts';
import {Pane, ez, li, since, SLabel, lagRun, warp} from '../motifs';

type S_ = ReturnType<typeof useS>;
const FPS = 30;

/** The baize and the table's wooden edge behind a side-on track. */
const Baize: React.FC<{y: number; top?: number; depth?: number}> = ({y, top = 110, depth = 150}) => (
  <g>
    <rect x={0} y={y - top} width={1920} height={top + depth} fill={C.baize} />
    <rect x={0} y={y - top} width={1920} height={top + depth} fill="url(#baizeshade)" />
    <defs><linearGradient id="baizeshade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.25} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient></defs>
    <rect x={0} y={y + depth} width={1920} height={46} fill={C.wood} /><rect x={0} y={y + depth} width={1920} height={6} fill={C.woodHi} />
  </g>
);

/** Little chevrons travelling along a polyline: a current. phase in px; spacing in px; dir 1 forwards, -1 backwards. */
export const Flow: React.FC<{pts: [number, number][]; phase: number; o?: number; c?: string; gap?: number; size?: number; squeeze?: (s: number, L: number) => number}> = ({pts, phase, o = 1, c = C.lamp, gap = 46, size = 9, squeeze}) => {
  const segs = pts.slice(1).map((p, i) => ({a: pts[i], b: p, L: Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])}));
  const L = segs.reduce((s, g) => s + g.L, 0);
  const at = (s: number): [number, number, number] => {
    let u = Math.max(0, Math.min(L, s));
    for (const g of segs) { if (u <= g.L) { const k = u / g.L; return [g.a[0] + (g.b[0] - g.a[0]) * k, g.a[1] + (g.b[1] - g.a[1]) * k, Math.atan2(g.b[1] - g.a[1], g.b[0] - g.a[0]) * 180 / Math.PI]; } u -= g.L; }
    const g = segs[segs.length - 1]; return [g.b[0], g.b[1], 0];
  };
  const n = Math.ceil(L / gap) + 1, off = ((phase % gap) + gap) % gap;
  if (o <= 0) return null;
  return <g opacity={o}>{Array.from({length: n}, (_, i) => {
    let s = off + i * gap - gap;
    if (s < 0 || s > L) return null;
    if (squeeze) s = squeeze(s, L);
    const [x, y, a] = at(s);
    return <path key={i} d={`M ${-size} ${-size * 0.8} L ${size} 0 L ${-size} ${size * 0.8} Z`} transform={`translate(${x},${y}) rotate(${a})`} fill={c} />;
  })}</g>;
};

// ================================================================ S0301 The dashed rail
// The near rail carries the P W M: bright dashes for on, dark for off, sliding from the feed towards R1. Each dash keeps
// the duty it was sent with, so a turn of the knob travels down the rail. The voltmeter sits on the average.
const PX_MM = 0.42;          // screen px per model mm in this scene
const DUTY = V.pwm.duties as number[], AVG = V.pwm.avg_v as number[], SPD = V.pwm.speeds_mm_s as number[];
export const S0301: React.FC = () => {
  const S = useS();
  const RAIL = 640, FEED = 1730, X0 = 560, LS = 1.3;
  const cueK = (k: string) => S.at(k);
  // the duty the software is sending, frame by frame (the knob turns over 10 frames)
  const dutyAt = (k: number) => k < cueK('pwm') ? 0 : k < cueK('h') ? DUTY[0] * Math.min(1, (k - cueK('pwm')) / 10) + 0
    : k < cueK('tq') ? lerp(DUTY[0], DUTY[1], Math.min(1, (k - cueK('h')) / 10)) : lerp(DUTY[1], DUTY[2], Math.min(1, (k - cueK('tq')) / 10));
  const idx = S.on('tq') ? 2 : S.on('h') ? 1 : 0;
  // speed follows the average with the plant's lag; 50, 100, 150 mm a second at 25, 50, 75 %
  const run = lagRun(S.f, k => (dutyAt(k) / DUTY[0]) * SPD[0] * PX_MM / FPS);
  const front = X0 + run.x;
  const mmps = run.v * FPS / PX_MM;
  const duty = dutyAt(S.f);
  // the dashes: one every P px, sent from the feed at vd px a frame
  const P = 130, vd = 7;
  const dashes: React.ReactNode[] = [];
  if (S.on('pwm')) {
    const f0 = S.at('pwm');
    const nMax = Math.floor((S.f - f0) * vd / P), nMin = Math.max(0, Math.floor(((S.f - f0) * vd - (FEED + 40)) / P) - 1);
    for (let n = nMin; n <= nMax; n++) {
      const fn = f0 + n * P / vd, x = FEED - (S.f - fn) * vd, on = dutyAt(fn) / 100 * P;
      if (x < -P) continue;
      dashes.push(<rect key={n} x={x} y={RAIL - 6 * LS} width={Math.max(0, Math.min(on, FEED - x))} height={6 * LS} fill="#ffd27a" />);
    }
  }
  const vm = S.on('avg') ? ez(S, 'avg', 14) : 0;
  const volts = (duty / 100) * V.pwm.supply_v;
  return <>
    <H>The dashed rail</H>
    <Svg>
      <Baize y={RAIL} top={120} depth={170} />
      <Track x1={-20} x2={1940} y={RAIL} s={LS} />
      {/* the live rail: dark between the dashes once P W M starts */}
      {S.on('pwm') ? <rect x={-20} y={RAIL - 6 * LS} width={FEED + 20} height={6 * LS} fill="#3a3f45" opacity={ez(S, 'pwm', 8)} /> : null}
      {dashes}
      {/* the feed from the controller */}
      <path d={`M ${FEED} ${RAIL + 4} V ${RAIL + 120} H 1712 V 836`} fill="none" stroke="#c4462f" strokeWidth={6} />
      <rect x={FEED - 12} y={RAIL - 4} width={24} height={16} rx={3} fill="#2b2e31" stroke={C.steel} strokeWidth={2} />
      <Loco x={front} y={RAIL} s={LS} dist={run.x / LS} />
      {S.on('pwm') ? <SLabel x={front - 150 * LS} y={RAIL + 78} t={`${Math.round(mmps)} mm/s`} s={30} mono c={C.mark} o={ez(S, 'pwm', 12)} /> : null}
      {/* the voltmeter on the controller sits on the average */}
      {vm > 0 ? <g opacity={vm}>
        <path d="M 1446 930 H 1560" stroke="#c4462f" strokeWidth={4} fill="none" />
        <Dial x={1370} y={918} r={74} v={volts} lo={0} hi={12} ticks={[0, 3, 6, 9, 12]} unit="V" />
        <SLabel x={1230} y={930} t={`${Math.round(volts)} V`} s={30} mono c={C.mark} />
      </g> : null}
    </Svg>
    <Pane at="duty" x={100} y={236}>
      <span style={{display: 'inline-flex', alignItems: 'center', gap: 18, whiteSpace: 'nowrap'}}>
        <svg width={190} height={44}><rect x={0} y={14} width={180} height={16} fill="#3a3f45" /><rect x={0} y={14} width={180 * duty / 100} height={16} fill="#ffd27a" />
          <line x1={0} y1={6} x2={0} y2={38} stroke={C.dim} strokeWidth={2} /><line x1={180} y1={6} x2={180} y2={38} stroke={C.dim} strokeWidth={2} /></svg>
        <span><b style={{color: C.brass}}>duty cycle</b> = time on ÷ period</span>
      </span>
    </Pane>
    <Pane at="q" x={100} y={316} s={30}>
      <span style={{fontFamily: MONO, whiteSpace: 'nowrap'}}>
        <span style={{color: idx === 0 ? C.mark : C.dim}}>{V.pwm.supply_v} V × {DUTY[0]}% = {AVG[0]} V</span>
        {S.on('h') ? <span style={{color: idx === 1 ? C.mark : C.dim}}> · {DUTY[1]}% → {AVG[1]} V</span> : null}
        {S.on('tq') ? <span style={{color: idx === 2 ? C.mark : C.dim}}> · {DUTY[2]}% → {AVG[2]} V</span> : null}
      </span>
    </Pane>
    <Pane at="knob" x={100} y={900} s={28}><i style={{color: C.brass}}>for example</i>: {SPD[0]}, {SPD[1]}, {SPD[2]} mm a second</Pane>
    <Controller duty={duty} />
    <Illus x={100} y={972} />
  </>;
};

// ================================================================ S0302 Never straight from the pin
// A thin wire from a processor pin ends at a level-crossing gate. The heavy cable from the big transformer passes the
// gate; evolve brings its colour through once the gate is open, and R1 moves off. The inset shows the pin wired straight.
const CABLE: [number, number][] = [[214, 330], [214, 290], [900, 290], [900, 830], [1100, 830], [1100, 884]];
export const S0302: React.FC = () => {
  const S = useS();
  const lit = S.on('press') ? ez(S, 'press', 10) : 0;
  const open = S.on('press') ? smooth(clamp01(since(S, 'press', 8) / 22)) : 0;
  const reveal = S.on('path') ? clamp01(since(S, 'path') / 66) : 0;
  const go = S.on('path', 66) ? since(S, 'path', 66) : 0;
  const run = lagRun(Math.max(0, go), () => 1.6);
  const front = 1500 + run.x;
  const puff = S.on('smoke', 14) ? clamp01(since(S, 'smoke', 14) / 50) : 0;
  const cablePath = 'M ' + CABLE.map(p => p.join(' ')).join(' L ');
  const FX = {x: 150, y: 240, w: 1350, h: 690};
  return <>
    <H>Never straight from the pin</H>
    <Svg>
      <Baize y={900} top={70} depth={80} />
      <Track x1={1000} x2={1940} y={900} s={1.1} />
      {/* the big supply and its heavy cable, grey while nothing flows */}
      <Transformer x={120} y={560} s={1.4} />
      <SLabel x={246} y={620} t="big supply" s={26} />
      <path d={cablePath} fill="none" stroke="#2a2d31" strokeWidth={26} strokeLinejoin="round" />
      <path d={cablePath} fill="none" stroke="#5b6168" strokeWidth={18} strokeLinejoin="round" />
      <rect x={1086} y={878} width={28} height={16} rx={3} fill="#2b2e31" stroke={C.steel} strokeWidth={2} />
      {/* the processor and its pin's thin wire to the gate's button */}
      <IC x={120} y={760} w={260} h={140} label="processor" pins={6} />
      <rect x={380} y={842} width={24} height={14} fill="#b9c0c6" />
      <path d="M 404 849 H 736 V 744" fill="none" stroke={mix('#6b7178', '#ffe08a', lit)} strokeWidth={4} />
      {lit > 0 ? <path d="M 404 849 H 736 V 744" fill="none" stroke="#ffe08a" strokeWidth={12} opacity={0.25 * lit} /> : null}
      <rect x={714} y={704} width={44} height={40} rx={6} fill="#1d2023" stroke={C.steel} strokeWidth={2} />
      <circle cx={736} cy={724} r={10} fill={mix('#5a1d1a', '#ff6b5a', lit)} />
    </Svg>
    {/* evolve: the cable's colour, from the transformer, through the open gate, to the rail under R1; once it is
        all through, the same cable is drawn plainly, so the effect runs only while it moves */}
    <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={reveal > 0 && reveal < 1 ? [evolve({progress: reveal, direction: 'angle', angle: 135, featherUnit: 'pixels', featherPixels: 90})] : []}>
      {reveal > 0 ? <svg width={FX.w} height={FX.h} viewBox={`${FX.x} ${FX.y} ${FX.w} ${FX.h}`} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={cablePath} fill="none" stroke="#e8833a" strokeWidth={18} strokeLinejoin="round" />
        <path d={cablePath} fill="none" stroke="#ffc48a" strokeWidth={5} strokeLinejoin="round" opacity={0.8} />
        <rect x={1100} y={884} width={360} height={7} fill="#e8833a" />
      </svg> : null}
    </Fx>
    <Svg>
      {/* the gate stands across the cable's way down */}
      <CrossingGate x={780} y={755} open={open} s={1.2} />
      <Loco x={front} y={900} s={1.1} dist={run.x / 1.1} />
      {S.on('ma') ? <SLabel x={560} y={815} t="a few mA" s={26} mono c="#ffe08a" o={ez(S, 'ma', 12)} /> : null}
      {S.on('amps') ? <SLabel x={560} y={252} t="amps" s={28} mono c="#ffb070" o={ez(S, 'amps', 12)} /> : null}
      {S.on('fet') ? <g opacity={ez(S, 'fet', 12)}><SLabel x={620} y={560} t="FET" s={30} c={C.brass} /><SLabel x={620} y={604} t="an automatic door" s={24} c={C.dim} /></g> : null}
    </Svg>
    <Pane at="ma" x={1060} y={236} s={28}>
      <span style={{whiteSpace: 'nowrap'}}><b style={{color: '#ffe08a'}}>pin</b>: milliamps{S.on('amps') ? <> · <b style={{color: '#ffb070'}}>motor</b>: amps</> : null}</span>
    </Pane>
    <Pane at="path" x={1060} y={306} s={28}><span style={{whiteSpace: 'nowrap'}}>pin → FET → motor, powered from its own supply</span></Pane>
    {/* the inset: the same thin wire straight to the motor, and a single grey puff from the pin */}
    {S.on('smoke') ? <div style={{position: 'absolute', left: 1400, top: 400, width: 440, height: 250, opacity: ez(S, 'smoke', 12), background: 'rgba(12,14,17,0.9)', border: `2px solid ${rgba(C.red, 0.6)}`, borderRadius: 14}}>
      <svg width={440} height={250} style={{position: 'absolute', inset: 0}}>
        <text x={20} y={36} fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.red}>pin straight to the motor</text>
        <rect x={30} y={120} width={130} height={80} rx={8} fill="#2b2e31" stroke="#4a5056" strokeWidth={2} />
        <text x={95} y={168} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.text}>processor</text>
        <rect x={160} y={150} width={14} height={10} fill="#b9c0c6" />
        <path d="M 174 155 H 330" stroke="#6b7178" strokeWidth={4} />
        <circle cx={370} cy={155} r={40} fill="#3a3f45" stroke={C.steel} strokeWidth={3} />
        <text x={370} y={165} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.text}>M</text>
        {puff > 0 ? [0, 1, 2].map(k => <circle key={k} cx={168 + k * 8 - 8} cy={145 - 70 * puff - k * 14} r={10 + 26 * puff + k * 4} fill="#8a8f95" opacity={0.75 * (1 - puff) * (1 - k * 0.2)} />) : null}
      </svg>
    </div> : null}
    <Illus x={100} y={972} />
  </>;
};

/** A colour after @remotion/effects' hue({degrees: 180}): the same matrix, applied to the sRGB values. */
const hue180 = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const m = [[-0.574, 1.43, 0.144], [0.426, 0.43, 0.144], [0.426, 1.43, -0.856]];
  const ch = (k: number) => Math.round(Math.max(0, Math.min(255, m[k][0] * r + m[k][1] * g + m[k][2] * b)));
  return `rgb(${ch(0)},${ch(1)},${ch(2)})`;
};

// ================================================================ S0303 Changing ends
// The H-bridge on the left; the rails on the right (near rail orange, far rail blue). Reversing is a half turn of hue
// on the rail layer only.
export const HB = {l: 260, r: 660, top: 290, bot: 830, mid: 560, m: 460};
/** The H-bridge (S3-3, replayed in S6-3): supply rails, four switches, the motor on the crossbar. sw: how closed each
    switch is (tl, tr, bl, br). Children draw on top (flows, the short-circuit path). */
export const HBridge: React.FC<{o?: number; sw: {tl: number; tr: number; bl: number; br: number}; children?: React.ReactNode}> = ({o = 1, sw, children}) => {
  const col = (c: number) => c > 0.5 ? C.mark : C.steel;
  return (
    <g opacity={o}>
      {/* supply rails */}
      <line x1={HB.l} y1={HB.top} x2={HB.r} y2={HB.top} stroke="#c4462f" strokeWidth={6} />
      <line x1={HB.l} y1={HB.bot} x2={HB.r} y2={HB.bot} stroke="#4a5056" strokeWidth={6} />
      <line x1={HB.m} y1={HB.top - 46} x2={HB.m} y2={HB.top} stroke="#c4462f" strokeWidth={6} />
      <line x1={HB.m} y1={HB.bot} x2={HB.m} y2={HB.bot + 40} stroke="#4a5056" strokeWidth={6} />
      <text x={HB.m} y={HB.top - 56} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.text}>+{V.pwm.supply_v} V</text>
      <text x={HB.m} y={HB.bot + 74} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.text}>0 V</text>
      {/* uprights with their switches, and the crossbar with the motor */}
      {[HB.l, HB.r].map(x => <g key={x}>
        <line x1={x} y1={HB.top} x2={x} y2={HB.top + 60} stroke={C.steel} strokeWidth={5} />
        <line x1={x} y1={HB.mid - 60} x2={x} y2={HB.mid + 60} stroke={C.steel} strokeWidth={5} />
        <line x1={x} y1={HB.bot - 60} x2={x} y2={HB.bot} stroke={C.steel} strokeWidth={5} />
      </g>)}
      <Switch a={[HB.l, HB.top + 60]} b={[HB.l, HB.mid - 60]} closed={sw.tl} color={col(sw.tl)} />
      <Switch a={[HB.r, HB.mid + 60]} b={[HB.r, HB.bot - 60]} closed={sw.br} color={col(sw.br)} />
      <Switch a={[HB.r, HB.top + 60]} b={[HB.r, HB.mid - 60]} closed={sw.tr} color={col(sw.tr)} />
      <Switch a={[HB.l, HB.mid + 60]} b={[HB.l, HB.bot - 60]} closed={sw.bl} color={col(sw.bl)} />
      <line x1={HB.l} y1={HB.mid} x2={HB.m - 60} y2={HB.mid} stroke={C.steel} strokeWidth={5} />
      <line x1={HB.m + 60} y1={HB.mid} x2={HB.r} y2={HB.mid} stroke={C.steel} strokeWidth={5} />
      <circle cx={HB.m} cy={HB.mid} r={60} fill="#262b31" stroke={C.steel} strokeWidth={5} />
      <text x={HB.m} y={HB.mid + 12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.text}>M</text>
      {children}
    </g>
  );
};
export const S0303: React.FC = () => {
  const S = useS();
  const drawn = S.on('h') ? ez(S, 'h', 26) : 0;
  const fA = S.at('fwd'), fO = S.at('other');
  const p1 = S.on('fwd') ? clamp01((S.f - fA) / 10) : 0;                         // first pair closes
  const stop = S.on('other') ? clamp01((S.f - fO) / 10) : 0;                      // R2 to 0
  const p1open = S.on('other', 14) ? clamp01((S.f - fO - 14) / 8) : 0;
  const p2 = S.on('other', 24) ? clamp01((S.f - fO - 24) / 8) : 0;
  const hueP = S.on('other', 30) ? smooth(clamp01((S.f - fO - 30) / 24)) : 0;
  const dutyAt = (k: number) => k < fA ? 0 : k < fO ? 45 * Math.min(1, (k - fA) / 10) : k < fO + 56 ? 45 * (1 - Math.min(1, (k - fO) / 10)) : -45 * Math.min(1, (k - fO - 56) / 10);
  const duty = dutyAt(S.f);
  const run = lagRun(S.f, k => dutyAt(k) / 45 * 1.5);
  const front = 1450 + run.x;
  const closedA = p1 * (1 - p1open), closedB = p2;
  const fwdFlow = closedA > 0.95, backFlow = closedB > 0.95;
  const phase = S.f * 4;
  const ring = S.on('dir') ? ez(S, 'dir', 14) : 0;
  // rails seen a little from above: far rail at 700, near rail at 800
  const RAILS = {x1: 920, x2: 1920, far: 712, near: 800};
  return <>
    <H>Changing ends</H>
    <Svg>
      <HBridge o={drawn} sw={{tl: closedA, br: closedA, tr: closedB, bl: closedB}}>
        {fwdFlow || backFlow ? <path d={fwdFlow ? `M ${HB.m - 30} ${HB.mid + 34} h 60 l -12 -9 m 12 9 l -12 9` : `M ${HB.m + 30} ${HB.mid + 34} h -60 l 12 -9 m -12 9 l 12 9`} stroke={C.lamp} strokeWidth={4} fill="none" /> : null}
        <Flow pts={[[HB.m, HB.top], [HB.l, HB.top], [HB.l, HB.mid], [HB.m - 60, HB.mid]]} phase={phase} o={fwdFlow ? 1 : 0} />
        <Flow pts={[[HB.m + 60, HB.mid], [HB.r, HB.mid], [HB.r, HB.bot], [HB.m, HB.bot]]} phase={phase} o={fwdFlow ? 1 : 0} />
        <Flow pts={[[HB.m, HB.top], [HB.r, HB.top], [HB.r, HB.mid], [HB.m + 60, HB.mid]]} phase={phase} o={backFlow ? 1 : 0} />
        <Flow pts={[[HB.m - 60, HB.mid], [HB.l, HB.mid], [HB.l, HB.bot], [HB.m, HB.bot]]} phase={phase} o={backFlow ? 1 : 0} />
      </HBridge>
    </Svg>
    <Svg>
      <rect x={RAILS.x1 - 40} y={640} width={RAILS.x2 - RAILS.x1 + 40} height={220} fill={C.baize} />
      {Array.from({length: 46}, (_, i) => { const x = RAILS.x1 + 10 + i * 22; return <path key={i} d={`M ${x + 12} ${RAILS.far - 4} h 10 l -14 ${RAILS.near - RAILS.far + 14} h -10 z`} fill={C.sleeper} />; })}
    </Svg>
    {/* the rail layer: hue turns it half way round, and only it; once round, the turned colours are drawn plainly
        (hue180 is the effect's own matrix), so the effect runs only while it turns */}
    <Fx x={RAILS.x1} y={640} w={RAILS.x2 - RAILS.x1} h={220} effects={hueP > 0 && hueP < 1 ? [hue({degrees: 180 * hueP})] : []}>
      <svg width={RAILS.x2 - RAILS.x1} height={220} viewBox={`${RAILS.x1} 640 ${RAILS.x2 - RAILS.x1} 220`} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={RAILS.x1} y={RAILS.far - 6} width={RAILS.x2 - RAILS.x1} height={8} fill={hueP >= 1 ? hue180(C.neg) : C.neg} />
        <rect x={RAILS.x1} y={RAILS.near - 8} width={RAILS.x2 - RAILS.x1} height={10} fill={hueP >= 1 ? hue180(C.pos) : C.pos} />
      </svg>
    </Fx>
    <Svg>
      <Loco x={front} y={RAILS.near} s={1} dist={run.x} />
      {/* a legend outside the hue layer: the colours keep their meaning */}
      <g transform="translate(940,896)">
        <circle cx={10} cy={-8} r={10} fill={C.pos} /><text x={28} y={0} fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.text}>+</text>
        <circle cx={78} cy={-8} r={10} fill={C.neg} /><text x={96} y={0} fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.text}>−</text>
      </g>
      {ring > 0 ? <g opacity={ring}>
        <ellipse cx={1770} cy={987} rx={104} ry={30} fill="none" stroke={C.brass} strokeWidth={4} />
        <SLabel x={1548} y={994} t="direction switch" s={26} c={C.brass} anchor="end" />
      </g> : null}
    </Svg>
    <Pane at="h" x={900} y={236} s={28}><span style={{whiteSpace: 'nowrap'}}><b style={{color: C.brass}}>H-bridge</b>: four switches around the motor</span></Pane>
    <Pane at="fwd" x={900} y={306} s={28}><span style={{whiteSpace: 'nowrap'}}>one diagonal → forwards{S.on('other') ? ' · the other → backwards' : ''}</span></Pane>
    <Controller duty={duty} rev />
    <Illus x={100} y={972} />
  </>;
};

// ================================================================ S0304 Couch potatoes
// Lamps, the signal-box clock and R1 all hang off one transformer. R1's feed wire swells with the inrush (3 A, from the
// supply-over-resistance model in values.json) and slims to the running current; the start is shown slowed down, and the lamps and clock dip.
// Then a second transformer takes the lamps and clock, with capacitors between, and the same start leaves them steady.
const INR = V.inrush.curve as {t: number; speed: number; amps: number}[];
const inrAt = (t: number) => {
  if (t < 0) return {speed: 0, amps: 0};
  const dt = INR[1].t - INR[0].t, u = Math.min(INR.length - 1.0001, t / dt), i = Math.floor(u), k = u - i;
  return {speed: lerp(INR[i].speed, INR[i + 1].speed, k), amps: lerp(INR[i].amps, INR[i + 1].amps, k)};
};
export const S0304: React.FC = () => {
  const S = useS();
  const RAIL = 820;
  // model time of each start: held near the first instant (slowed down) until {half}, then on to full speed
  const t1 = S.on('rush') ? warp(S.f, [[S.at('rush'), 0], [S.at('three', 20), 0], [S.at('half'), 0.06], [S.at('half', 45), 1.5], [S.at('own'), 3]]) : 0;
  const on1 = S.on('rush') && !S.on('own');
  const t2 = S.on('again') ? warp(S.f, [[S.at('again'), 0], [S.at('again', 40), 0.06], [S.at('again', 85), 1.5], [S.at('again', 140), 3]]) : 0;
  const second = S.on('own');
  const i1 = on1 ? inrAt(t1) : {speed: 0, amps: 0};
  const i2 = S.on('again') ? inrAt(t2) : {speed: 0, amps: 0};
  const amps = S.on('again') ? i2.amps : i1.amps;
  // R1's position: integrate model speed frame by frame (px per frame at full speed)
  const VMAX = 1.6;
  let x = 0;
  for (let k = S.at('rush'); k < S.f; k++) {
    if (k < S.at('own')) { const tt = warp(k, [[S.at('rush'), 0], [S.at('three', 20), 0], [S.at('half'), 0.06], [S.at('half', 45), 1.5], [S.at('own'), 3]]); x += inrAt(tt).speed * VMAX; }
    else if (k < S.at('again')) x += VMAX * Math.exp(-(k - S.at('own')) / 15);
    else { const tt = warp(k, [[S.at('again'), 0], [S.at('again', 40), 0.06], [S.at('again', 85), 1.5], [S.at('again', 140), 3]]); x += inrAt(tt).speed * VMAX; }
  }
  const front = 1000 + x;
  // the dip: lamps dim and the clock blanks while the first inrush is big; never in the second start
  const dip = !second && on1 ? clamp01((i1.amps - 0.6) / 1.2) : 0;
  const clockBlank = S.on('rush') && !S.on('reset');
  const clock = S.on('reset') ? '00:00' : '08:14';
  const clockOn = clockBlank ? 0 : 1;
  const flash = S.on('reset') && !S.on('reset', 12) ? 1 - li(S, 'reset', 12) : 0;
  const t2in = second ? smooth(clamp01(since(S, 'own') / 24)) : 0;
  const caps = S.on('caps') ? ez(S, 'caps', 18) : 0;
  const T1 = 140, T2 = 400, TS = 0.8, TB = 950;                     // transformers on the front strip of baize
  const term = (tx: number): [number, number] => [tx + 65 * TS, TB - 170 * TS];
  const busX = lerp(term(T1)[0], term(T2)[0], smooth(clamp01(since(S, 'own', 20) / 26)) * (second ? 1 : 0));
  const wireW = 4 + 7 * amps;
  const duty = S.on('again') ? 100 : on1 ? 100 : 0;
  const BUS = RAIL - 28;
  return <>
    <H>Couch potatoes</H>
    <Svg>
      <g transform="translate(0,1000) scale(1.15) translate(0,-1000)">
      <Baize y={RAIL} top={240} depth={140} />
      {/* station lamps and the signal box with its clock, on a thin bus */}
      <SignalBox x={460} y={RAIL - 40} s={1} clock={clock} clockOn={clockOn} />
      {flash > 0 ? <rect x={504} y={RAIL - 122} width={112} height={50} rx={8} fill="#ff9d5c" opacity={0.35 * flash} /> : null}
      {[1120, 1340, 1560].map(lx => <StationLamp key={lx} x={lx} y={RAIL - 40} b={1 - 0.8 * dip} s={1} />)}
      <path d={`M ${busX} ${term(T1)[1]} V ${BUS} H 1560`} fill="none" stroke="#c4462f" strokeWidth={3} />
      {[560, 1120, 1340, 1560].map(bx => <g key={bx}><circle cx={bx} cy={BUS} r={5} fill="#c4462f" /><line x1={bx} y1={BUS} x2={bx} y2={RAIL - 40} stroke="#c4462f" strokeWidth={3} /></g>)}
      <Track x1={720} x2={1940} y={RAIL} s={1} />
      {/* R1's feed wire: its thickness is the current */}
      <path d={`M ${term(T1)[0]} ${term(T1)[1]} V ${RAIL + 40} H 760 V ${RAIL + 2}`} fill="none" stroke="#e8833a" strokeWidth={wireW} strokeLinejoin="round" />
      <rect x={748} y={RAIL - 2} width={24} height={14} rx={3} fill="#2b2e31" stroke={C.steel} strokeWidth={2} />
      {S.on('three') ? <SLabel x={640} y={RAIL + 100} t={`${amps.toFixed(1)} A`} s={30} mono c="#ffb070" o={ez(S, 'three', 10)} /> : null}
      {/* the transformers: the first feeds everything; the second, at {own}, takes the lamps and clock */}
      <Transformer x={T1} y={TB} s={TS} />
      {second ? <g opacity={t2in} transform={`translate(0,${-40 * (1 - t2in)})`}><Transformer x={T2} y={TB} s={TS} /></g> : null}
      {caps > 0 ? <g opacity={caps}>
        <line x1={T1 + 150} y1={TB - 60} x2={T2 - 6} y2={TB - 60} stroke="#b9c0c6" strokeWidth={2} />
        {[0, 1, 2].map(k => <g key={k} transform={`translate(${T1 + 180 + k * 34},${TB - 60})`}>
          <rect x={-11} y={-24} width={22} height={48} rx={5} fill="#2f5a8a" stroke="#1d3a5a" strokeWidth={2} /><rect x={-11} y={-24} width={6} height={48} rx={3} fill="#cfd6dc" opacity={0.7} />
        </g>)}
        <SLabel x={T1 + 214} y={TB + 6} t="capacitors" s={22} c={C.dim} />
      </g> : null}
      <Loco x={front} y={RAIL} s={1} dist={x} />
      {(S.on('rush') && !S.on('half', 45)) || (S.on('again') && !S.on('again', 85)) ? <SLabel x={1180} y={RAIL + 70} t="slowed down" s={24} c={C.dim} /> : null}
      </g>
    </Svg>
    <Pane at="speed" x={1000} y={236} s={28}><span style={{whiteSpace: 'nowrap'}}>voltage → speed{S.on('torque') ? ' · current → torque' : ''}</span></Pane>
    <Pane at="three" x={1000} y={306} s={26}><span style={{whiteSpace: 'nowrap'}}><i style={{color: C.brass}}>for example</i>: {V.inrush.v} V, {V.inrush.ohms} Ω: {V.inrush.start_a} A to start{S.on('half') ? `, ${V.inrush.run_a} A running` : ''}</span></Pane>
    <Pane at="reset" x={1000} y={372} s={26}><span style={{whiteSpace: 'nowrap'}}>inrush → supply dips → processor resets</span></Pane>
    <Pane at="own" x={1000} y={438} s={26}><span style={{whiteSpace: 'nowrap'}}>separate supplies{S.on('again') ? ' + decoupling' : ''}</span></Pane>
    <Controller duty={duty} x={1560} y={836} s={0.8} />
    <Illus x={100} y={236} />
  </>;
};

// ================================================================ S0305 Pause: how big a supply?
// A new transformer with its brass rating plate blank, and an empty line under it. Then it's still.
export const S0305: React.FC = () => {
  const S = useS();
  return <>
    <H>How big a supply?</H>
    <Svg>
      <Baize y={860} top={200} depth={70} />
      <Transformer x={230} y={900} s={2.4} plate={<g>
        <line x1={44} y1={-50} x2={136} y2={-50} stroke="#8d6f2c" strokeWidth={1.2} strokeDasharray="4 3" />
        <line x1={44} y1={-32} x2={136} y2={-32} stroke="#8d6f2c" strokeWidth={1.2} strokeDasharray="4 3" />
      </g>} />
      <text x={720} y={880} fontFamily={HAND} fontSize={36} fill={C.text}>also must…</text>
      <line x1={960} y1={884} x2={1250} y2={884} stroke={C.dim} strokeWidth={2.5} />
    </Svg>
    <Pane at="cpu" x={900} y={300} s={34}>
      <span style={{fontFamily: MONO, whiteSpace: 'nowrap'}}>processor {V.supply.cpu_a * 1000} mA{S.on('motor') ? <> + motor {V.supply.motor_a} A</> : null}{S.on('sum') ? <> = <b style={{color: C.mark}}>{V.supply.total_a} A</b></> : null}</span>
    </Pane>
    <Pane at="three" x={900} y={390} s={32}><span style={{whiteSpace: 'nowrap'}}>rule of thumb: <b style={{color: C.brass}}>{V.supply.factor} ×</b> the normal full load</span></Pane>
    <Pane at="size" x={900} y={480} s={34} c={C.amber}><span style={{whiteSpace: 'nowrap'}}>size?{S.on('what') ? ' and what else?' : ''}</span></Pane>
    <Ring x={1540} y={850} r={64} />
    <Illus x={100} y={236} />
  </>;
};

// ================================================================ S0306 Answer: about six amps, in both directions
// The plate is engraved. R1 is switched off mid-run: the current in its coils runs back up the feed and piles up against
// the regulator, which only pushes out; a spark. A diode clipped across the motor gives it a loop to fade in.
const RG = {x: 600, y: 540, w: 240, h: 130};
const COIL = {x: 1180, y: 560, w: 300, h: 62};
export const S0306: React.FC = () => {
  const S = useS();
  const RAIL = 900;
  const fS = S.at('stops'), fD = S.at('diode'), fF = S.at('safe');
  const dutyAt = (k: number) => k < fS ? 50 : k < fD + 10 ? 0 : k < fF ? 50 : 0;
  const run = lagRun(S.f, k => dutyAt(k) / 50 * 1.6);
  const front = 860 + run.x;
  const duty = dutyAt(S.f);
  const plate2 = S.on('sink') ? ez(S, 'sink', 14) : 0;
  const diodeIn = S.on('diode') ? smooth(clamp01(since(S, 'diode') / 20)) : 0;
  // flows: normal (regulator → coil → back); after {stops}: back up the feed, bunching at the regulator
  const normal = S.f < fS || (S.on('diode', 10) && S.f < fF);
  const phase = S.f * 4;
  const back = S.on('stops', 10) && !S.on('spike', 20) ? clamp01(since(S, 'stops', 10) / 40) * (S.on('spike', 8) ? 1 - li(S, 'spike', 12, 8) : 1) : 0;
  const pile = S.on('stops', 10) ? clamp01(since(S, 'stops', 10) / (S.at('spike') - S.at('stops', 10))) : 0;
  const spark = S.on('spike') && !S.on('spike', 26) && Math.floor(since(S, 'spike') / 4) % 4 !== 3 ? 1 : 0;
  const loopO = S.on('safe') ? 1 - clamp01(since(S, 'safe', 20) / 50) : 0;
  const feed: [number, number][] = [[RG.x + RG.w, RG.y + 40], [COIL.x, RG.y + 40], [COIL.x, COIL.y + COIL.h / 2]];
  const ret: [number, number][] = [[COIL.x + COIL.w, COIL.y + COIL.h / 2], [COIL.x + COIL.w + 40, COIL.y + COIL.h / 2], [COIL.x + COIL.w + 40, 690], [RG.x + RG.w / 2, 690], [RG.x + RG.w / 2, RG.y + RG.h]];
  const backPath: [number, number][] = [[COIL.x + COIL.w / 2, COIL.y + COIL.h / 2], [COIL.x, COIL.y + COIL.h / 2], [COIL.x, RG.y + 40], [RG.x + RG.w + 6, RG.y + 40]];
  const motorPt: [number, number] = [front - 130, RAIL - 40];
  return <>
    <H>Nowhere to go</H>
    <Svg>
      <Baize y={RAIL} top={80} depth={70} />
      <Track x1={560} x2={1940} y={RAIL} s={1} />
      {/* the supply with its engraved plate */}
      <Transformer x={100} y={1000} s={2.0} plate={<g>
        <text x={90} y={-46} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={15} fill="#3b2a0c">{Math.round(V.supply.need_a)} A</text>
        <text x={90} y={-24} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={13} fill="#3b2a0c" opacity={plate2}>source and sink</text>
      </g>} />
      <path d={`M 230 660 V ${RG.y + 40} H ${RG.x}`} fill="none" stroke="#c4462f" strokeWidth={5} />
      {/* the regulator: it only pushes current out */}
      <rect x={RG.x} y={RG.y} width={RG.w} height={RG.h} rx={12} fill="#262b31" stroke={C.steel} strokeWidth={3} />
      <text x={RG.x + RG.w / 2} y={RG.y + 44} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>regulator</text>
      <path d={`M ${RG.x + 70} ${RG.y + 88} h 90 l -16 -12 m 16 12 l -16 12`} stroke={C.lamp} strokeWidth={5} fill="none" />
      <text x={RG.x + RG.w / 2} y={RG.y + 124} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={20} fill={C.dim}>out only</text>
      <path d={'M ' + feed.map(p => p.join(' ')).join(' L ')} fill="none" stroke="#c4462f" strokeWidth={5} />
      <path d={'M ' + ret.map(p => p.join(' ')).join(' L ')} fill="none" stroke="#4a5056" strokeWidth={5} />
      <Coil x={COIL.x} y={COIL.y} w={COIL.w} h={COIL.h} on={normal ? 0.5 : back > 0 ? 0.3 : 0} turns={11} />
      <SLabel x={COIL.x + COIL.w / 2} y={COIL.y + COIL.h + 44} t="motor coils" s={24} />
      {/* the callout from R1's motor to its coils */}
      <path d={`M ${motorPt[0]} ${motorPt[1]} L ${COIL.x + COIL.w / 2} ${COIL.y + COIL.h + 64}`} stroke={C.dim} strokeWidth={2} strokeDasharray="8 7" fill="none" />
      {/* the diode, clipped across the coil */}
      {diodeIn > 0 ? <g opacity={diodeIn} transform={`translate(0,${-30 * (1 - diodeIn)})`}>
        <path d={`M ${COIL.x + 10} ${COIL.y} V 480 H ${COIL.x + COIL.w - 10} V ${COIL.y}`} fill="none" stroke={C.steel} strokeWidth={4} />
        <path d={`M ${COIL.x + COIL.w / 2 - 20} 464 L ${COIL.x + COIL.w / 2 + 14} 480 L ${COIL.x + COIL.w / 2 - 20} 496 Z`} fill={C.mark} />
        <line x1={COIL.x + COIL.w / 2 + 16} y1={462} x2={COIL.x + COIL.w / 2 + 16} y2={498} stroke={C.mark} strokeWidth={5} />
        <SLabel x={COIL.x + COIL.w / 2} y={444} t="snubber diode" s={24} c={C.mark} />
      </g> : null}
      {/* current, normally: out of the regulator, through the coils, back */}
      <Flow pts={feed} phase={phase} o={normal ? 1 : 0} />
      <Flow pts={ret} phase={phase} o={normal ? 1 : 0} />
      {/* after the switch-off: the coils' current keeps going, back up the feed, and piles up at the regulator */}
      {back > 0 && !S.on('diode') ? <Flow pts={backPath} phase={since(S, 'stops', 10) * 4} o={back} c="#ffb070"
        squeeze={(s, L) => L - (L - s) * (1 - 0.85 * pile)} /> : null}
      {spark ? <path d={`M ${RG.x + RG.w + 8} ${RG.y + 10} l 22 18 l -16 6 l 24 22 l -18 4 l 20 24`} stroke="#fff4c0" strokeWidth={5} fill="none" /> : null}
      {S.on('spike') && !S.on('diode') ? <SLabel x={RG.x + RG.w / 2} y={RG.y - 22} t="the voltage spikes" s={24} c={C.red} o={ez(S, 'spike', 8)} /> : null}
      {/* with the diode: round the little loop, fading */}
      {loopO > 0 ? <Flow pts={[[COIL.x + 10, COIL.y + 30], [COIL.x + 10, 480], [COIL.x + COIL.w - 10, 480], [COIL.x + COIL.w - 10, COIL.y + 30], [COIL.x + 10, COIL.y + 30]]} phase={since(S, 'safe') * 4} o={loopO} c="#ffb070" /> : null}
      <Loco x={front} y={RAIL} s={1} dist={run.x} />
    </Svg>
    <Pane x={100} y={236} s={30}><span style={{fontFamily: MONO, whiteSpace: 'nowrap'}}>{V.supply.factor} × {V.supply.total_a} A = {V.supply.need_a} A ≈ <b style={{color: C.mark}}>{Math.round(V.supply.need_a)} A</b></span></Pane>
    <Pane at="sink" x={100} y={316} s={30}><span style={{whiteSpace: 'nowrap'}}><b style={{color: C.brass}}>source</b> and <b style={{color: C.brass}}>sink</b></span></Pane>
    <Pane at="diode" x={100} y={396} s={30}><span style={{whiteSpace: 'nowrap'}}>snubber (flyback) diode</span></Pane>
    <Controller duty={duty} />
    <Illus x={1640} y={236} />
  </>;
};

// ================================================================ S0307 Two hundred windows
// The town's windows light one by one while an ammeter counts up to 1.00 A. Then they go dark, R1 alone sets off and
// the needle goes to the same place; its driver chip under the table warms.
const NW = TOWN_WINDOWS.W.length;
export const S0307: React.FC = () => {
  const S = useS();
  const RAIL = 760;
  const lit = S.on('lamps') ? NW * clamp01(since(S, 'lamps') / (S.at('one') - S.at('lamps'))) : 0;
  const dark = S.on('motor') ? 1 - ez(S, 'motor', 12) : 1;
  const winLit = lit * dark;
  const dutyAt = (k: number) => k < S.at('motor', 14) ? 0 : 60;
  const run = lagRun(S.f, k => dutyAt(k) / 60 * 1.2);
  const front = 760 + run.x;
  const motorA = S.on('motor', 14) ? clamp01(since(S, 'motor', 14) / 18) * V.budget.total_a : 0;
  const lampA = (Math.floor(winLit) * V.budget.ma_each) / 1000;
  const amps = S.on('motor') ? motorA + lampA : lampA;
  const count = Math.min(NW, Math.floor(lit / 50) * 50);
  const heat = S.on('heat') ? clamp01(since(S, 'heat') / 90) * 0.85 : 0;
  return <>
    <H>Two hundred windows</H>
    <Svg>
      <Baize y={RAIL} top={150} depth={80} />
      <Town x={600} y={RAIL - 110} s={0.86} lit={winLit} />
      <Track x1={-20} x2={1940} y={RAIL} s={1} />
      <Loco x={front} y={RAIL} s={1} dist={run.x} />
      {/* under the table: the driver chip on its wire */}
      <rect x={0} y={RAIL + 126} width={1920} height={150} fill="#0d0f12" opacity={0.85} />
      <path d={`M 1080 ${RAIL + 6} V ${RAIL + 150}`} stroke="#c4462f" strokeWidth={4} />
      <IC x={980} y={RAIL + 150} w={200} h={90} label="driver chip" size={24} pins={6} heat={heat} />
      {/* the ammeter */}
      <Dial x={300} y={420} r={100} v={amps} lo={0} hi={1.2} ticks={[0, 0.5, 1]} unit="A" read={`${amps.toFixed(2)} A`} title="ammeter" />
      {S.on('lamps') && !S.on('motor') ? <SLabel x={300} y={720} t={`${count} windows`} s={28} mono c="#ffd27a" /> : null}
    </Svg>
    <Pane at="one" x={1060} y={110} s={28}><span style={{whiteSpace: 'nowrap'}}>{V.budget.lamps} × {V.budget.ma_each} mA = <b style={{color: C.mark}}>{V.budget.total_a} A</b>{S.on('motor') ? ' ≈ one small motor' : ''}</span></Pane>
    <Pane at="heat" x={1060} y={180} s={28}><span style={{whiteSpace: 'nowrap'}}>lost power → heat (motor and driver)</span></Pane>
    <Pane at="ds" x={1060} y={250} s={28}><span style={{whiteSpace: 'nowrap'}}>measure: datasheet{S.on('bench') ? ' · bench supply' : ''}{S.on('stall') ? ' · stall, briefly' : ''}</span></Pane>
    <Controller duty={dutyAt(S.f)} />
    <Illus x={100} y={972} />
  </>;
};
