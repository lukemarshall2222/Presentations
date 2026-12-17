// Scenes for section 9: Setting up a scope (S9-1 … S9-5)
import React from 'react';
import {C, rgba, useS, Svg, H, rnd, MONO, FONT, Ring} from '../kit';
import {Illus} from '../fx';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {Scope, tracePath, sq, Tx, Mark, Pill, Lb, Board, BD, bp, Probe, Sym, IconMenu, STRING, lerp, clamp01, mix, interpolate, CL} from '../motifs';

const PROBE_C = '#a7b0bf', GND_C = '#4a4f58';
type Pt = {x: number; y: number};
const lp = (a: Pt, b: Pt, t: number): Pt => ({x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t)});
/** An alligator clip, jaws pointing down at (x, y). */
const Clip: React.FC<{x: number; y: number; c: string; o?: number; open?: number}> = ({x, y, c, o = 1, open = 0}) => (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <path d={`M-10,-64 L10,-64 L10,-18 L${4 + open * 8},0 L-${4 + open * 8},0 L-10,-18 Z`} fill={c} stroke="#000" strokeWidth={1.5} strokeLinejoin="round" />
    <line x1={-6} y1={-12} x2={6} y2={-12} stroke="#cfd3da" strokeWidth={3} />
  </g>
);
/** A probe tip with a hook at (x, y). */
const Hook: React.FC<{x: number; y: number; o?: number; closed?: number; s?: number}> = ({x, y, o = 1, closed = 0, s = 1}) => (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-11} y={-110} width={22} height={70} rx={9} fill={PROBE_C} stroke="#000" strokeWidth={1.5} />
    <rect x={-6} y={-40} width={12} height={22} fill="#cfd3da" />
    <path d={`M0,-18 L0,${-4 + 4 * closed} Q0,10 ${10 - 4 * closed},10 Q${18 - 6 * closed},10 ${18 - 6 * closed},0`} fill="none" stroke="#cfd3da" strokeWidth={4} strokeLinecap="round" />
  </g>
);

// S9-1: the hook too big for the pin, and the loop made for it
export const F26: React.FC = () => {
  const S = useS();
  const BX = 60, BY = 400, BS = 0.9;
  const SX = 1150, SY = 330, SW = 620, SH = 400;
  const b = (p: Pt) => bp(BX, BY, BS, p);
  const gnd = b(BD.gnd);
  const steps = ['signals', 'ground', 'probes'];
  const stepOn = [S.on('3.88s'), S.on('6.56s'), S.on('18.32s')];
  const leadA = {x: SX + 60, y: SY + 568}, leadB = {x: SX + 130, y: SY + 568}, leadC = {x: SX + 200, y: SY + 568};
  // ground clip
  const gc = lp({x: SX + 40, y: SY + 640}, {x: gnd.x, y: gnd.y + 4}, S.ease('6.56s', 30));
  // ground symbols along the board's bottom edge
  const GS = [{x: 200, l: 'AC', k: '10.64s'}, {x: 400, l: 'DC', k: '11.60s'}, {x: 600, l: 'analog', k: '12.32s'}];
  const gsO = S.ease('9.44s', 10) * (1 - S.ease('17.92s', 12));
  const ghost = S.ease('15.68s', 8) * (1 - S.ease('17.20s', 14));
  const flash = interpolate(S.f, [S.at('15.68s'), S.at('16.40s')], [0, 1], CL);
  // hook probe
  const pin = b({x: 208, y: 250});
  const tpP = b({x: BD.tp.x, y: BD.tp.y - 30});
  let hk = lp({x: SX + 120, y: SY + 650}, {x: pin.x + 4, y: pin.y}, S.ease('18.32s', 20));
  hk = lp(hk, {x: pin.x + 4, y: pin.y + 50}, S.ease('21.60s', 10));
  hk = lp(hk, {x: tpP.x - 10, y: tpP.y + 4}, S.ease('24.24s', 14));
  const caught = S.on('24.24s', 14);
  // soldered wire, second probe
  const wA = b({x: 294, y: 334}), wB = b({x: 294, y: 520});
  const wire = S.ease('27.48s', 12);
  const c2 = lp({x: SX + 200, y: SY + 650}, {x: wB.x, y: wB.y + 4}, S.ease('28.48s', 16));
  // callout
  const CO = {x: 930, y: 560, r: 150};
  const callout = S.ease('18.32s', 14, 6) * (1 - S.ease('22.80s', 12));
  const tiny = S.ease('20.96s', 10);
  const slip = S.ease('21.60s', 12);
  return (
    <>
      <H color={C.gold} at="0.30s">Ground first, then the probes</H>
      <Svg>
        <Board x={BX} y={BY} s={BS} o={S.ease('0.64s', 12)} hl={S.on('4.56s') ? ['led'] : []} dimTraces={S.ease('4.56s', 10)} tp={S.ease('22.80s', 10)} />
        {/* steps */}
        {steps.map((st, i) => {
          const o = S.ease('1.52s', 10, i * 3);
          const l = stepOn[i] ? 1 : 0;
          return o > 0 ? <g key={st} opacity={o * (l ? 1 : 0.4)}>
            <circle cx={140 + i * 300} cy={226} r={22} fill={l ? rgba(C.gold, 0.25) : 'none'} stroke={l ? C.gold : C.dim} strokeWidth={3} />
            <Tx x={140 + i * 300} y={236} s={26} c={l ? C.gold : C.dim} a="middle">{String(i + 1)}</Tx>
            <Tx x={176 + i * 300} y={236} s={30} c={l ? C.text : C.dim}>{st}</Tx>
          </g> : null;
        })}
        {/* ground symbols */}
        {gsO > 0 ? GS.map(g => {
          const p = b({x: g.x, y: BD.h});
          const o = S.ease(g.k, 10);
          return o > 0 ? <g key={g.l} opacity={gsO * o}>
            <line x1={p.x} y1={p.y - 30} x2={p.x} y2={p.y + 26} stroke={C.copper} strokeWidth={3} />
            <Sym k="gnd" x={p.x} y={p.y + 40} c={C.text} />
            <Tx x={p.x} y={p.y + 100} s={28} c={C.text} a="middle" mono>{g.l}</Tx>
            {S.on('14.56s') ? <Tx x={p.x + 46} y={p.y + 58} s={34} c={C.dim} a="middle" o={S.ease('14.56s', 8)}>?</Tx> : null}
          </g> : null;
        }) : null}
        {/* ghost clip on the wrong ground */}
        {ghost > 0 ? (() => { const p = b({x: 200, y: BD.h}); return <g opacity={ghost * 0.7}>
          <path d={`M${leadA.x},${leadA.y} C${leadA.x},${leadA.y + 160} ${p.x},${p.y + 240} ${p.x},${p.y + 66}`} fill="none" stroke={rgba(C.red, 0.4 + 0.6 * (1 - flash))} strokeWidth={5} strokeDasharray={`${flash * 900} 2000`} />
          <Clip x={p.x} y={p.y + 30} c={GND_C} />
        </g>; })() : null}
        {/* ground lead */}
        <path d={`M${leadA.x},${leadA.y} C${leadA.x},${leadA.y + 120} ${gc.x},${gc.y - 260} ${gc.x},${gc.y - 64}`} fill="none" stroke={GND_C} strokeWidth={6} opacity={S.ease('0.64s', 12)} />
        <Clip x={gc.x} y={gc.y} c={GND_C} o={S.ease('0.64s', 12)} open={S.on('7.68s') ? 0 : S.ease('6.56s', 8)} />
        {/* coiled leads, before use */}
        {!S.on('18.32s') ? [leadB, leadC].map((l, i) => <g key={i} opacity={S.ease('0.64s', 12)}>{[0, 1, 2].map(k => <ellipse key={k} cx={l.x} cy={l.y + 40 + k * 8} rx={28} ry={14} fill="none" stroke={PROBE_C} strokeWidth={3} />)}</g>) : null}
        {/* hook probe lead */}
        {S.on('18.32s') ? <>
          <path d={`M${leadB.x},${leadB.y} C${leadB.x},${leadB.y + 180} ${hk.x},${hk.y + 200} ${hk.x},${hk.y - 110}`} fill="none" stroke={PROBE_C} strokeWidth={5} />
          <Hook x={hk.x} y={hk.y} closed={caught ? 0.5 : 0} />
        </> : null}
        {/* the soldered wire and second probe */}
        {wire > 0 ? <g>
          <path d={`M${wA.x},${wA.y} L${wA.x},${lerp(wA.y, wB.y, wire)}`} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
          <circle cx={wA.x} cy={wA.y} r={7} fill="#c8ccd2" />
        </g> : null}
        {S.on('28.48s') ? <>
          <path d={`M${leadC.x},${leadC.y} C${leadC.x},${leadC.y + 150} ${c2.x + 80},${c2.y + 160} ${c2.x},${c2.y - 64}`} fill="none" stroke={PROBE_C} strokeWidth={5} />
          <Clip x={c2.x} y={c2.y} c={PROBE_C} />
        </> : null}
        {/* the callout: pins far finer than the hook */}
        {callout > 0 ? <g opacity={callout}>
          <line x1={pin.x + 10} y1={pin.y} x2={CO.x - CO.r} y2={CO.y} stroke={C.dim} strokeWidth={2} />
          <circle cx={CO.x} cy={CO.y} r={CO.r} fill="#14181f" stroke={C.dim} strokeWidth={3} />
          <clipPath id="co26"><circle cx={CO.x} cy={CO.y} r={CO.r - 3} /></clipPath>
          <g clipPath="url(#co26)">
            <rect x={CO.x - CO.r} y={CO.y - 120} width={60} height={240} fill="#2b3039" />
            {Array.from({length: 9}, (_, i) => <rect key={i} x={CO.x - CO.r + 60} y={CO.y - 110 + i * 26} width={lerp(60, 90, tiny)} height={lerp(10, 3, tiny)} fill={C.copper} />)}
            <Hook x={CO.x + 20} y={CO.y + 20 + 70 * slip} s={2.2} closed={S.ease('21.60s', 6)} o={1 - 0.5 * slip} />
          </g>
        </g> : null}
      </Svg>
      <Scope x={SX} y={SY} W={SW} H={SH} o={S.ease('0.64s', 12)} grid={0.6}>
        {S.on('16.40s') && !S.on('18.32s') ? <g opacity={S.ease('16.40s', 6) * (1 - S.ease('17.60s', 12))}>
          <path d={`M${SW / 2 - 60},${SH / 2 - 60} L${SW / 2 + 60},${SH / 2 + 60} M${SW / 2 + 60},${SH / 2 - 60} L${SW / 2 - 60},${SH / 2 + 60}`} stroke={C.red} strokeWidth={14} strokeLinecap="round" />
        </g> : null}
      </Scope>
      <Lb at="5.28s" x={730} y={640} s={28} c={C.gold} out="6.56s">the one that matters</Lb>
      <Lb at="25.20s" x={730} y={590} w={400} s={28} c={C.copper} wrap>test point: added for the software team</Lb>
      <Lb at="20.96s" x={CO.x - 130} y={CO.y + CO.r + 14} w={260} s={26} c={C.dim} center out="22.80s">hair-thin pins</Lb>
    </>
  );
};

// S9-2: the grid read like a dig grid, square by square
export const F27: React.FC = () => {
  const S = useS();
  const W = 1200, Hh = 620, X = 120, Y = 200, pad = 28;
  const cw = W / 10, ch = Hh / 8;
  const ch1Z = 3 * ch;
  const ch2Z = lerp(4.2 * ch, 6.4 * ch, S.ease('25.12s', 26));
  const ch1 = (u: number) => ch1Z - ch * sq(u, 8, 0.45, 0.2);
  const ch2 = (u: number) => ch2Z - ch * 0.9 * Math.sin(u * Math.PI * 2.2 + 0.4);
  const p1 = S.ease('16.00s', 26), p2 = interpolate(S.f, [S.at('20.40s'), S.at('21.36s')], [0, 1], CL);
  const sqO = S.ease('31.68s', 10);
  const SQ = {c: 3, r: 2}; // the square that brightens (holds one high pulse top)
  return (
    <>
      <H color={C.gold} at="0.20s">Reading the screen</H>
      <Scope x={X} y={Y} W={W} H={Hh} o={S.ease('0.40s', 12)} knobs={{p: 60 * S.ease('22.40s', 14)}} ring={S.on('22.40s') && !S.on('25.12s') ? 'p' : undefined}
        over={<>
          {S.on('13.92s') ? <g opacity={S.ease('13.92s', 10)}>
            {['1 · 2.00 V', '2 · 2.00 V', '100 ms'].map((t, i) => <text key={t} x={500 + i * 230} y={Hh + 72} fill={i < 2 ? C.gold : C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>{t}</text>)}
          </g> : null}
        </>}>
        {/* axes */}
        <g opacity={S.ease('1.52s', 10)}>
          <line x1={cw * 7.4} y1={Hh - 22} x2={lerp(cw * 7.4, W - 20, S.ease('2.16s', 10))} y2={Hh - 22} stroke={rgba(C.text, 0.6)} strokeWidth={3} />
          {S.on('2.16s') ? <path d={`M${W - 34},${Hh - 30} L${W - 18},${Hh - 22} L${W - 34},${Hh - 14} Z`} fill={rgba(C.text, 0.6)} /> : null}
          <text x={cw * 7.4} y={Hh - 34} fill={rgba(C.text, 0.8)} fontFamily={FONT} fontWeight={700} fontSize={26}>time</text>
        </g>
        {S.on('2.80s') ? <g opacity={S.ease('2.80s', 10) * (1 - 0.8 * S.ease('16.00s', 10))}>
          <text x={40} y={Hh / 2 + 9} fill={rgba(C.text, 0.8)} fontFamily={FONT} fontWeight={700} fontSize={26} transform={`rotate(-90 40 ${Hh / 2})`} textAnchor="middle">voltage</text>
          {S.on('3.76s') ? <g opacity={S.ease('3.76s', 8)} stroke={rgba(C.text, 0.6)} strokeWidth={3}>
            <line x1={30} y1={Hh / 2 - 80} x2={30} y2={Hh / 2 - 150} /><path d={`M22,${Hh / 2 - 136} L30,${Hh / 2 - 152} L38,${Hh / 2 - 136}`} fill="none" />
            <line x1={30} y1={Hh / 2 + 80} x2={30} y2={Hh / 2 + 150} /><path d={`M22,${Hh / 2 + 136} L30,${Hh / 2 + 152} L38,${Hh / 2 + 136}`} fill="none" />
          </g> : null}
        </g> : null}
        {/* column numbers, string-coloured */}
        {Array.from({length: 10}, (_, i) => S.on('4.88s', i * 2) ? <text key={i} x={(i + 0.5) * cw} y={30} fill={STRING} fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="middle" opacity={S.ease('4.88s', 6, i * 2)}>{i + 1}</text> : null)}
        {S.on('6.48s') ? <g opacity={S.ease('6.48s', 10) * (1 - S.ease('11.92s', 10))}>
          <rect x={2 * cw + 2} y={40} width={cw - 4} height={Hh - 80} fill={rgba(STRING, 0.07)} stroke={rgba(STRING, 0.6)} strokeWidth={2} />
          <text x={2.5 * cw} y={72} fill={STRING} fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="middle">100 ms</text>
        </g> : null}
        {/* one square's height */}
        {S.on('11.92s') ? <g opacity={S.ease('11.92s', 10) * (1 - S.ease('16.00s', 10))}>
          <rect x={8 * cw} y={ch} width={cw} height={ch} fill={rgba(C.gold, 0.1)} stroke={C.gold} strokeWidth={2} />
          <line x1={9 * cw + 12} y1={ch} x2={9 * cw + 12} y2={2 * ch} stroke={C.gold} strokeWidth={3} />
          <text x={9 * cw + 22} y={1.5 * ch + 9} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={26}>2 V</text>
        </g> : null}
        {/* faint third trace, switched off */}
        {S.on('14.96s') ? <path d={tracePath(W, u => ch * 2.4 + ch * 3 * u, 50)} stroke={rgba(C.slate, 0.7)} strokeWidth={3} fill="none" opacity={(1 - S.ease('27.60s', 10)) * S.ease('14.96s', 10)} /> : null}
        {/* the square that brightens */}
        {sqO > 0 ? <rect x={SQ.c * cw} y={SQ.r * ch} width={cw} height={ch} fill={rgba(C.gold, 0.14 * sqO)} stroke={C.gold} strokeWidth={3} opacity={sqO} /> : null}
        {p1 > 0 ? <path d={tracePath(W, ch1, 800, 0, p1)} fill="none" stroke={C.gold} strokeWidth={4} /> : null}
        {S.on('32.32s') ? <g clipPath="url(#sq27)"><clipPath id="sq27"><rect x={SQ.c * cw} y={SQ.r * ch - 4} width={cw} height={ch + 8} /></clipPath><path d={tracePath(W, ch1, 800)} fill="none" stroke="#fff3c4" strokeWidth={8} opacity={S.ease('32.32s', 8)} /></g> : null}
        {p2 > 0 ? <path d={tracePath(W, ch2, 400, 0, p2)} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="0" opacity={0.8} /> : null}
        {/* tall bracket */}
        {S.on('18.40s') ? <g opacity={S.ease('18.40s', 10) * (1 - S.ease('22.24s', 10))}>
          <path d={`M${0.2 * W + 30},${ch1Z - ch} L${0.2 * W + 44},${ch1Z - ch} L${0.2 * W + 44},${ch1Z} L${0.2 * W + 30},${ch1Z}`} fill="none" stroke={C.text} strokeWidth={3} transform={`translate(${-0.2 * W + 1.5 * cw - 30},0)`} />
        </g> : null}
        {/* zero markers */}
        {[ch1Z, ch2Z].map((z, i) => S.on(i ? '20.40s' : '16.00s') ? <g key={i}>
          <path d={`M0,${z - 14} L22,${z} L0,${z + 14} Z`} fill={S.on('24.24s') ? C.gold : rgba(C.gold, 0.4)} />
          <text x={28} y={z + 9} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={24}>{i + 1}</text>
        </g> : null)}
      </Scope>
      {/* right column */}
      <Lb at="9.76s" x={1400} y={430} s={34} c={C.text} mono>10 × 100 ms = 1 s</Lb>
      <Lb at="16.00s" x={1400} y={250} w={480} s={28} c={C.gold} wrap>1: a digital line</Lb>
      <Lb at="18.40s" x={1400} y={290} w={480} s={26} c={C.dim} wrap>pulses about a division tall</Lb>
      <Lb at="20.40s" x={1400} y={540} w={480} s={28} c={C.gold} wrap>2: a slow analog curve</Lb>
      <Lb at="27.60s" x={1400} y={620} s={26} c={C.dim}>off: the ones you don't need</Lb>
      {sqO > 0 ? <>
        <Lb at="31.68s" x={X + pad + SQ.c * 120} y={Y + pad + SQ.r * 77.5 - 44} w={120} s={24} c={C.gold} center mono>100 ms</Lb>
        <Lb at="31.68s" x={X + pad + (SQ.c + 1) * 120 + 8} y={Y + pad + SQ.r * 77.5 + 22} s={24} c={C.gold} mono>2 V</Lb>
      </> : null}
    </>
  );
};

// S9-3: the plunge into one edge
export const F28: React.FC = () => {
  const S = useS();
  const W = 1100, Hh = 560, X = 140, Y = 190, pad = 28;
  const ch = Hh / 8;
  const z0 = 5.5 * ch;
  const setting = S.on('18.92s') ? '100 ms' : S.on('8.64s') ? '1 µs' : S.on('7.44s') ? '1 ms' : S.on('6.16s') ? '50 ms' : '100 ms';
  const per = S.on('18.92s') ? 220 : S.on('8.64s') ? 1e5 : S.on('7.44s') ? 2600 : S.on('6.16s') ? 440 : S.on('5.28s') ? 300 : 220;
  const knobT = S.on('18.92s') ? 0 : S.on('8.64s') ? 120 : S.on('7.44s') ? 80 : S.on('6.16s') ? 40 : S.on('3.52s') ? 30 : 0;
  const tall = S.on('24.60s') && !S.on('25.90s') ? 2 : 1;
  const hi = 2 * ch * tall;
  // the pulse train; at 1 µs only one rising edge at mid-screen is left
  const train = (u: number) => {
    const x = u * W;
    if (per > 1e4) return x < W / 2 ? z0 : z0 - hi;
    const ph = (x - 40) / per;
    return ((ph % 1) + 1) % 1 < 0.5 ? z0 - hi : z0;
  };
  const zIn = S.ease('10.32s', 43);
  const zoomed = S.on('11.76s') && !S.on('18.92s');
  // the real edge, morphing from a step
  const slope = S.ease('15.04s', 12), curve = S.ease('15.52s', 12), ring = S.ease('17.04s', 14);
  const edge = (u: number) => {
    const t = (u - 0.35) * 10;
    const step = t > 0 ? 1 : 0;
    const ramp = clamp01(t / 2);
    const rc = t > 0 ? 1 - Math.exp(-t / 0.6) : 0;
    const rng = t > 0 ? 0.18 * Math.exp(-t / 1.2) * Math.sin(t * 6) : 0;
    const v = lerp(lerp(step, ramp, slope), rc, curve) + ring * rng;
    return Hh * 0.82 - v * Hh * 0.62;
  };
  // zoomBlur, gated to 10.32–11.76 s
  const a0 = S.at('10.32s'), a1 = S.at('11.76s');
  const inWin = S.f >= a0 && S.f <= a1;
  const amt = inWin ? Math.max(0, Math.min(120, interpolate(S.f, [a0, (a0 + a1) / 2, a1], [0, 120, 0], CL))) : 0;
  const fx = inWin ? [zoomBlur({amount: amt, center: [0.5, 0.45], samples: 32})] : [];
  const scale = zoomed || S.on('18.92s') ? 1 : 1 + 5 * zIn;
  return (
    <>
      <H color={C.gold} at="0.20s">Start wide, then zoom</H>
      <Scope x={X} y={Y} W={W} H={Hh} o={S.ease('0.28s', 10)} fx={fx} grid={zoomed ? 0.4 : 1}
        knobs={{t: knobT, v: S.on('24.60s') && !S.on('25.90s') ? 30 : 0}}
        ring={S.on('23.52s') ? 'v' : S.on('0.80s') ? 't' : undefined}
        over={<>
          {S.on('0.80s') ? <text x={500} y={Hh + 72} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30} opacity={S.ease('0.80s', 8)}>{setting + '/div'}</text> : null}
          {S.on('23.52s') ? <text x={780} y={Hh + 72} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30} opacity={S.ease('23.52s', 8)}>{tall > 1 ? '1 V/div' : '2 V/div'}</text> : null}
        </>}>
        {!zoomed ? <g transform={`translate(${W / 2},${Hh * 0.45}) scale(${scale}) translate(${-W / 2},${-Hh * 0.45})`}>
          <path d={tracePath(W, train, 1400)} fill="none" stroke={C.gold} strokeWidth={4 / Math.sqrt(scale)} />
        </g> : <path d={tracePath(W, edge, 600)} fill="none" stroke={C.gold} strokeWidth={5} />}
        {/* one column bracketed */}
        {S.on('2.36s') && !S.on('3.52s') ? <rect x={W * 0.4} y={4} width={W / 10} height={Hh - 8} fill={rgba(C.gold, 0.08)} stroke={C.gold} strokeWidth={2} opacity={S.ease('2.36s', 8)} /> : null}
        {/* where to zoom next */}
        {S.on('22.32s') ? (() => { const pulse = 1 + 0.06 * Math.sin((S.f - S.at('22.56s')) * 0.5) * (S.on('22.56s') ? 1 : 0); const bx = 40 + 2 * 220 - 30, bw = 170; return <rect x={bx} y={z0 - hi - 40} width={bw} height={hi + 80} fill="none" stroke={C.text} strokeWidth={3} strokeDasharray="10 8" transform={`translate(${bx + bw / 2},${z0 - hi / 2}) scale(${pulse}) translate(${-(bx + bw / 2)},${-(z0 - hi / 2)})`} opacity={S.ease('22.32s', 8)} />; })() : null}
      </Scope>
      {S.on('13.44s') && !S.on('18.92s') ? <Illus x={X + pad + 20} y={Y + pad + 20} t="sketch" at="13.44s" /> : null}
      <Lb at="15.04s" x={1330} y={330} s={30} c={C.text} out="18.92s">slow</Lb>
      <Lb at="15.52s" x={1330} y={380} s={30} c={C.text} out="18.92s">curved</Lb>
      <Lb at="17.04s" x={1330} y={430} s={30} c={C.text} out="18.92s">ringing</Lb>
      <Lb at="17.04s" x={1330} y={500} w={560} s={30} c={C.gold} wrap out="18.92s">zoom in far enough and digital turns analog</Lb>
      <Lb at="18.92s" x={1330} y={330} w={560} s={30} c={C.text} wrap>largest time base that still shows it, then zoom</Lb>
      {S.on('27.20s') ? <div style={{position: 'absolute', left: 1330, top: 600, width: 420, opacity: S.ease('27.20s', 10), background: rgba(C.gold, 0.08), border: `3px solid ${C.gold}`, borderRadius: 16, padding: '18px 24px', fontFamily: FONT, color: C.text}}>
        <div style={{fontSize: 26, fontWeight: 700, color: C.dim, marginBottom: 10}}>not sure? start at</div>
        <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.gold, opacity: S.ease('27.44s', 8)}}>100 ms/div</div>
        <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.gold, opacity: S.ease('28.96s', 8)}}>2 V/div</div>
      </div> : null}
    </>
  );
};

// S9-4: a drifting screen that Stop freezes and the trigger locks
export const F29: React.FC = () => {
  const S = useS();
  const W = 1100, Hh = 500, X = 140, Y = 210, pad = 28;
  const ch = Hh / 8;
  const z = 4.6 * ch, hi = 2 * ch;
  // a burst of pulses starting at u = 0 of burst coordinates
  const burst = (x: number, ev: number) => { const d = x - ev; if (d < 0 || d > 330) return z; return ((d / 55) % 1) < 0.5 ? z - hi : z; };
  // time-zero line position
  let zx = 0.5;
  zx = lerp(zx, 0.15, S.ease('4.80s', 16));
  zx = lerp(zx, 0.85, S.ease('7.84s', 20));
  zx = lerp(zx, 0.5, S.ease('9.70s', 14));
  // drifting
  const drifting = (S.on('10.72s') && !S.on('12.88s')) || (S.on('30.08s') && !S.on('38.32s'));
  const k = Math.floor(S.f / 3);
  const frozenK = S.on('30.08s') ? Math.floor(S.at('38.32s') / 3) : Math.floor(S.at('12.88s') / 3);
  let ev = zx * W;
  if (S.on('10.72s')) ev = drifting ? 60 + rnd('d' + k) * (W - 420) : 60 + rnd('d' + frozenK) * (W - 420);
  if (S.on('38.32s')) ev = W / 2; // locked on the first edge
  const single = S.on('15.04s') && !S.on('27.04s');
  const singleP = interpolate(S.f, [S.at('16.32s', 10), S.at('17.20s')], [0, 1], CL);
  if (single) ev = W / 2;
  const showTrace = !(single && singleP <= 0);
  // noiseDisplacement, gated 22.56–25.76 s
  const n0 = S.at('22.56s'), n1 = S.at('25.76s');
  const inWin = S.f >= n0 && S.f < n1;
  const str = inWin ? Math.max(0, Math.min(200, interpolate(S.f, [n0, n0 + 20, n1 - 12, n1 - 1], [0, 90, 60, 0], CL))) : 0;
  const fx = inWin ? [noiseDisplacement({center: [0.5, 0.5], radius: 0.9, strength: str, grainSize: 18, passes: 2, blur: 2, feather: 0.6, seed: 7})] : [];
  const useless = S.on('24.96s') && !S.on('25.76s');
  const lit = {Run: S.on('10.24s') && !S.on('12.24s') ? 1 : 0, Stop: S.on('12.24s') && !S.on('15.04s') ? 1 : 0, Single: S.on('15.04s') && !S.on('18.88s') ? 1 : 0, Auto: 0};
  const btnO = S.ease('0.56s', 10);
  const trig = S.ease('27.28s', 10);
  const trigY = z - hi / 2;
  const sx = ev; // first edge of the burst
  return (
    <>
      <H color={C.gold} at="0.20s">Where, when, freeze, trigger</H>
      <Scope x={X} y={Y} W={W} H={Hh} o={S.ease('0.30s', 10)} fx={fx} buttons={btnO > 0 ? ['Run', 'Stop', 'Single', 'Auto'] : []} lit={lit} red={{Auto: S.on('18.88s') && !S.on('27.04s') ? 1 : 0}}>
        <g>
          <text x={16} y={34} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={24}>{useless ? '5 s/div · 50 V/div' : '100 ms/div · 2 V/div'}</text>
          {useless ? <path d={tracePath(W, u => Hh * 0.5 - 3 * Math.sin(u * 140), 500)} fill="none" stroke={C.gold} strokeWidth={3} />
            : showTrace ? <path d={tracePath(W, u => burst(u * W, ev), 900, 0, single ? Math.max(0.001, singleP) : 1)} fill="none" stroke={C.gold} strokeWidth={4} /> : null}
          {/* time zero */}
          {S.on('2.24s') && !S.on('10.24s') ? <g opacity={S.ease('2.24s', 10)}>
            <line x1={zx * W} y1={40} x2={zx * W} y2={Hh} stroke={C.gold} strokeWidth={3} strokeDasharray="12 8" />
            {S.on('3.44s') ? <path d={`M${zx * W - 12},${Hh - 4} L${zx * W},${Hh - 26} L${zx * W + 12},${Hh - 4} Z`} fill={C.red} opacity={S.ease('3.44s', 8)} /> : null}
          </g> : null}
          {/* trigger level */}
          {trig > 0 ? <line x1={0} y1={trigY} x2={W * trig} y2={trigY} stroke={C.red} strokeWidth={3} strokeDasharray="14 10" /> : null}
          {S.on('33.36s') ? <circle cx={sx} cy={trigY} r={16} fill="none" stroke={C.green} strokeWidth={4} opacity={S.ease('33.36s', 8) * (1 - S.ease('36.60s', 8))} /> : null}
          {S.on('36.60s') && !S.on('38.32s') ? <circle cx={sx + 302} cy={trigY} r={16} fill="none" stroke={C.violet} strokeWidth={4} opacity={S.ease('36.60s', 8)} /> : null}
        </g>
      </Scope>
      <Lb at="6.56s" x={X + pad + 0.15 * W - 20} y={Y + 690} s={28} c={C.gold} out="7.84s">after ⇒</Lb>
      <Lb at="9.12s" x={X + pad + 0.85 * W - 110} y={Y + 690} s={28} c={C.gold} out="10.24s">⇐ before</Lb>
      <Lb at="14.08s" x={1320} y={300} s={32} c={C.text} out="15.04s">now think</Lb>
      <Lb at="19.76s" x={1320} y={300} w={560} s={30} c={C.green} wrap out="27.04s">auto-trigger: useful</Lb>
      <Lb at="25.76s" x={1320} y={380} w={560} s={30} c={C.red} wrap out="27.04s">auto-set: it rewrites your settings</Lb>
      {/* edge chips */}
      {S.on('31.12s') ? <div style={{position: 'absolute', left: 1320, top: 290, display: 'flex', gap: 16, opacity: S.ease('31.12s', 8)}}>
        <Pill c={C.red} s={28} solid>rising ⟋</Pill>
        <div style={{opacity: S.on('31.92s') ? 0.35 : 1}}><Pill c={C.slate} s={28}>falling ⟍</Pill></div>
      </div> : null}
      <Lb at="31.92s" x={1320} y={360} s={26} c={C.dim}>choose one</Lb>
      {S.on('33.36s') ? <div style={{position: 'absolute', left: 1320, top: 470, opacity: S.ease('33.36s', 8)}}><Pill c={C.green} s={28}>long wait: first change</Pill></div> : null}
      {S.on('36.60s') ? <div style={{position: 'absolute', left: 1320, top: 550, opacity: S.ease('36.60s', 8)}}><Pill c={C.violet} s={28}>short wait: last change</Pill></div> : null}
      <Lb at="39.20s" x={1320} y={640} s={28} c={C.text}>the picture holds still</Lb>
    </>
  );
};

// S9-5 (pause): the trace stretched exactly tenfold when the 10x switch flips
export const F30: React.FC = () => {
  const S = useS();
  const W = 860, Hh = 400, X = 500, Y = 330, pad = 28;
  const ch = Hh / 8;
  const z = 6 * ch;
  const flip = S.ease('27.47s', 16);
  const lvl = lerp(0.165, 1.65, flip) * ch;
  const wig = (u: number) => 3 * Math.sin(u * 47) + 2 * Math.sin(u * 113 + 1);
  const draw = S.ease('9.36s', 16);
  const ghostUp = S.ease('20.99s', 10) * (1 - S.ease('21.71s', 10));
  const ac = S.on('36.67s') ? S.ease('36.67s', 16) : 0;
  const acO = S.on('36.67s') ? 1 - S.ease('38.15s', 8) : 0;
  const netY = 420;
  return (
    <>
      <H color={C.gold} at="0.20s">Pause: why is it 0.33 V?</H>
      <Svg>
        {/* schematic fragment */}
        <g opacity={S.ease('0.72s', 12)}>
          <rect x={60} y={340} width={150} height={170} rx={8} fill="none" stroke={C.slate} strokeWidth={4} />
          <Tx x={135} y={432} s={24} c={C.dim} a="middle" mono>U1</Tx>
          <line x1={210} y1={netY} x2={440} y2={netY} stroke={C.gold} strokeWidth={5} />
          <line x1={210} y1={470} x2={300} y2={470} stroke={C.copper} strokeWidth={3} />
          <circle cx={440} cy={netY} r={7} fill={C.gold} />
        </g>
        {S.on('6.00s') ? <path d={`M440,${netY} C480,${netY} 470,${Y + 200} ${X},${Y + 220}`} fill="none" stroke={PROBE_C} strokeWidth={4} opacity={S.ease('6.00s', 12)} /> : null}
        {/* probe and switch */}
        {S.on('18.83s') ? <g opacity={S.ease('18.83s', 10)}>
          <rect x={X + 40} y={Y + 590} width={180} height={34} rx={14} fill={PROBE_C} />
          <rect x={X + 220} y={Y + 600} width={50} height={14} fill="#cfd3da" />
          <line x1={X + 40} y1={Y + 607} x2={X - 30} y2={Y + 607} stroke={PROBE_C} strokeWidth={5} />
          <rect x={X + 360} y={Y + 584} width={150} height={46} rx={23} fill="#2a2f39" stroke={C.slate} strokeWidth={3} />
          <circle cx={lerp(X + 385, X + 485, S.ease('26.47s', 8))} cy={Y + 607} r={17} fill={C.text} />
          <Tx x={X + 346} y={Y + 616} s={26} c={C.dim} a="end" mono>1x</Tx>
          <Tx x={X + 524} y={Y + 616} s={26} c={C.dim} mono>10x</Tx>
          {S.on('23.35s') ? <rect x={X + 350} y={Y + 574} width={170} height={66} rx={33} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.ease('23.35s', 8)} /> : null}
        </g> : null}
        {S.on('24.83s') ? <g opacity={S.ease('24.83s', 10)}><IconMenu x={X + 640} y={Y + 607} s={0.9} /></g> : null}
        {S.on('28.23s') ? <Mark x={X + pad + W + 80} y={Y + 60} ok s={44} o={S.ease('28.23s', 8)} /> : null}
      </Svg>
      <Scope x={X} y={Y} W={W} H={Hh} o={S.ease('6.00s', 12)}
        over={<>
          {S.on('7.68s') ? <text x={500} y={Hh + 72} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30} opacity={S.ease('7.68s', 8)}>2 V/div</text> : null}
          {ghostUp > 0 ? <g opacity={ghostUp * 0.6}><path d={`M0,${z} L0,${-260} L${W},${-260}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="8 8" /><text x={W / 2} y={-276} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={28} textAnchor="middle">33 V, off the top</text></g> : null}
          {S.on('30.43s') ? <g opacity={S.ease('30.43s', 10)}>
            <path d={`M${W + 14},${z} L${W + 30},${z} L${W + 30},${z - 1.65 * ch} L${W + 14},${z - 1.65 * ch}`} fill="none" stroke={C.text} strokeWidth={3} />
          </g> : null}
        </>}>
        <path d={`M0,${z - 14} L22,${z} L0,${z + 14} Z`} fill={rgba(C.gold, 0.7)} />
        {draw > 0 ? <path d={tracePath(W, u => z - lvl - wig(u), 400, 0, draw)} fill="none" stroke={C.gold} strokeWidth={4} /> : null}
        {acO > 0 ? <path d={tracePath(W, u => lerp(z - lvl, Hh / 2, ac) - wig(u), 400)} fill="none" stroke={rgba(C.gold, 0.5)} strokeWidth={3} strokeDasharray="6 6" opacity={acO} /> : null}
        {S.on('9.36s') ? <text x={W - 20} y={40} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={34} textAnchor="end">{S.on('28.23s') ? '3.3 V' : '0.33 V'}</text> : null}
      </Scope>
      <Lb at="3.84s" x={250} y={360} s={30} c={C.gold} mono>3.3 V</Lb>
      <Lb at="12.04s" x={X} y={Y + 590} w={W + 56} s={30} c={C.text} center out="18.83s">The line is 3.3 V. The scope shows 0.33 V. What's wrong?</Lb>
      {S.on('17.19s') ? <div style={{position: 'absolute', left: 60, top: 600, opacity: S.ease('17.19s', 10), fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>
        3.3 ÷ <span style={{color: S.on('17.71s') ? C.gold : C.text, textShadow: S.on('17.71s') ? `0 0 ${14 * S.ease('17.71s', 8)}px ${C.gold}` : 'none'}}>10</span> = 0.33
      </div> : null}
      <Lb at="24.83s" x={X + 690} y={Y + 590} s={26} c={C.dim}>or in the menu</Lb>
      <Lb at="30.43s" x={X + pad + W + 50} y={Y + pad + 6 * 50 - 120} w={420} s={28} c={C.text} wrap mono>3.3 ÷ 2 = 1.65 divisions</Lb>
      {S.on('32.83s') ? <div style={{position: 'absolute', left: 1460, top: 600, opacity: S.ease('32.83s', 8) * (S.on('38.15s') ? 0.5 : 1)}}><Pill c={C.slate} s={30} mono>AC</Pill></div> : null}
      <Lb at="38.15s" x={1460} y={668} w={420} s={26} c={C.dim} wrap>AC mode: only the changes · leave it off unless you know why</Lb>
      {S.on('40.35s') ? <div style={{position: 'absolute', left: 1460, top: 790, width: 420, opacity: S.ease('40.35s', 10), background: rgba(C.teal, 0.08), border: `3px solid ${C.teal}`, borderRadius: 16, padding: '16px 22px', fontFamily: FONT}}>
        <div style={{fontSize: 28, fontWeight: 700, color: C.text}}>ask someone who uses a scope every day</div>
        {S.on('44.19s') ? <div style={{fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 8, opacity: S.ease('44.19s', 8)}}>everyone finds it fiddly at first</div> : null}
      </div> : null}
      <Ring x={1760} y={190} />
    </>
  );
};
