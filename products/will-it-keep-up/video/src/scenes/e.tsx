// What a sensor really says (S0501 to S0504), and the first half of following the data (S0601 to S0603).
import React from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {whiteBalance} from '@remotion/effects/white-balance';
import {C, FONT, H, MONO, Svg, rgba, rnd, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {M} from '../palette';
import {V, n0} from '../values';
import {Wheel} from '../mill';
import {Bobbin, Head, Lab, Lines, MillPlan, P2, Plank, Slip, Spool, Tag, Term, Thread, Tx, Weave, clamp01, crv, ez, io, lerp, lin, mix, pulse, shade, since, win} from '../motifs';

// ================================================================ S0501 Smooth, then stepped, then smooth
export const S0501: React.FC = () => {
  const S = useS();
  // the effect's blocks are powers of two on a grid from the corner, so a column and a level are both 128 px: a block is filled
  // exactly when the curve at its middle is past the half, which is what rounding means
  const A = V.adc, W = 640, HH = 512, U = HH / A.max, bw = W / 5;
  const AX = 110, BX = 890, Y = 250;
  const curve: P2[] = A.curve.map((v, i) => [i / (A.curve.length - 1) * W, HH - v * U]);
  const enter = ez(S, 't0', 50, 4), px1 = io(S, 'adc', 46), px2 = io(S, 'adc', 46, 22);
  const pix = S.on('adc') && !S.on('rnd', 6), blocks = S.on('rnd', 6) ? 1 : 0;
  const press = io(S, 'half', 26, 4), fall = io(S, 'res', 22), out = ez(S, 'diff', 30);
  const smooth = (v: number[]): P2[] => [[0, HH - v[0] * U], ...v.map((h, k) => [(k + 0.5) * bw, HH - h * U] as P2), [W, HH - v[4] * U]];
  const axis = (x: number, o: number) => <g opacity={o}><rect x={x - 8} y={Y - 8} width={W + 16} height={HH + 16} rx={10} fill="#171b26" stroke={C.line} strokeWidth={4} />{[1, 2, 3].map(k => <line key={k} x1={x} y1={Y + HH - k * U} x2={x + W} y2={Y + HH - k * U} stroke="#2c3344" strokeWidth={3} />)}</g>;
  const nums = (v: number[], x: number, cue: string, d: number, c: string) => v.map((n, k) => <Tx key={k} x={x + (k + 0.5) * bw} y={Y + HH + 70} s={58} mono c={c} o={ez(S, cue, 10, d + k * 4)}>{n}</Tx>);
  return <>
    <H>Smooth, then stepped, then smooth</H>
    <Svg>{axis(AX, 1)}{axis(BX, ez(S, 'half', 14))}</Svg>
    {/* the smooth sound; the converter blurs it into five blocks from left to right */}
    {!blocks ? <Fx x={AX} y={Y} w={W} h={HH} effects={pix ? [linearProgressivePixelate({start: [0, 0.5], end: [1, 0.5], startBlockSize: lerp(1, bw, px1), endBlockSize: lerp(1, bw, px2)})] : []}>
      <svg width={W} height={HH}><defs><clipPath id="c501"><rect width={W * enter} height={HH} /></clipPath></defs><g clipPath="url(#c501)"><path d={`${crv(curve)} L ${W} ${HH} L 0 ${HH} Z`} fill={mix('#80673a', M.gold, px1)} />{pix ? null : <path d={crv(curve)} fill="none" stroke={M.goldHi} strokeWidth={14} />}</g></svg>
    </Fx> : null}
    <Svg>
      {!S.on('adc') ? <Thread d={crv(curve.map(([x, y]) => [x + AX, y + Y]))} w={16} p={enter} flow={S.f} /> : null}
      {blocks ? A.samples.map((v, k) => { const pop = S.on('five') ? pulse(S, 'five', 16, k * 4) : 0; return <g key={k}><rect x={AX + k * bw + 3} y={Y + HH - v * U - pop * 14} width={bw - 6} height={v * U} rx={5} fill={M.gold} /><path d={Array.from({length: v * 5}, (_, j) => `M ${AX + k * bw + 14} ${Y + HH - 11 - j * 22 - pop * 14} h ${bw - 28}`).join('')} stroke={M.goldLo} strokeWidth={5} strokeDasharray="16 9" opacity={0.7} /></g>; }) : null}
      {S.on('adc') ? A.samples.map((v, k) => <circle key={k} cx={AX + (k + 0.5) * bw} cy={Y + HH - V.adc.curve[6 + k * 12] * U} r={11} fill={M.linen} stroke={M.ink} strokeWidth={4} opacity={ez(S, 'adc', 8, 10 + k * 8) * (1 - ez(S, 'half', 10))} />) : null}
      {S.on('rnd') ? nums(A.samples, AX, 'rnd', 4, C.gold) : null}
      {S.on('dac') ? <Thread d={crv(smooth(A.samples).map(([x, y]) => [x + AX, y + Y]))} w={13} c={M.teal} p={ez(S, 'dac', 40)} /> : null}
      {/* the same five, pressed to half their height, then rounded down */}
      {S.on('half') ? A.samples.map((v, k) => { const h = lerp(lerp(v, v / 2, press), A.halved[k], fall); return <g key={k} opacity={ez(S, 'half', 10)}>{h > 0.01 ? <rect x={BX + k * bw + 3} y={Y + HH - h * U} width={bw - 6} height={h * U} rx={5} fill={M.gold} /> : null}{fall < 1 && v / 2 !== A.halved[k] ? <rect x={BX + k * bw + 3} y={Y + HH - v / 2 * U} width={bw - 6} height={U / 2} fill={M.red} opacity={press * (1 - fall) * 0.8} /> : null}{v === 1 ? <rect x={BX + k * bw + 6} y={Y + HH - U} width={bw - 12} height={U - 4} rx={5} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="12 9" opacity={fall} /> : null}</g>; }) : null}
      {S.on('half') && press < 1 ? <g><rect x={BX - 12} y={Y + HH - lerp(4.1, 1.62, press) * U - 34} width={W + 24} height={30} rx={8} fill={M.iron} stroke={M.ironDk} strokeWidth={4} /><rect x={BX + W / 2 - 16} y={Y - 8} width={32} height={Math.max(0, HH - lerp(4.1, 1.62, press) * U - 24)} fill={M.ironHi} /></g> : null}
      {S.on('res') ? nums(A.halved, BX, 'res', 0, C.teal) : null}
      {out > 0 ? <Thread d={crv(smooth(A.halved).map(([x, y]) => [x + BX, y + Y]))} w={13} c={M.teal} p={out} /> : null}
      <Head x={818} y={Y + HH / 2} a={0} s={30} o={ez(S, 'half', 12)} c={M.goldHi} />
    </Svg>
    <Lab x={AX} y={866} s={34} mono wt={800}><span style={{opacity: ez(S, 'rnd', 12)}}>{`ADC: ${A.samples.join(' ')}`}</span><span style={{opacity: ez(S, 'half', 12)}}>{'  →  ÷ 2'}</span><span style={{opacity: ez(S, 'res', 12)}}>{'  →  '}<span style={{color: C.teal}}>{A.halved.join(' ')}</span></span><span style={{opacity: ez(S, 'diff', 12)}}>{'  →  DAC'}</span></Lab>
    <Term x={AX} y={930} at="adc" word="ADC" def="analog to digital converter" />
    <Term x={AX + 480} y={930} at="dac" word="DAC" def="the same, the other way round" c={C.teal} />
    <Lab x={1115} y={940} s={28} c={C.red} wt={700} o={ez(S, 'diff', 12, 20)}>quieter, and a different sound</Lab>
    <MillPlan lit="sensor" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0502 More levels, more signal
export const S0502: React.FC = () => {
  const S = useS();
  const X = 120, W = 960, mid = 660, L = 5;
  const stop = (i: number) => ez(S, 'off', 14, i * 13);
  const melody = (x: number) => mid - 46 * Math.sin(x / 62) - 22 * Math.sin(x / 27 + 1) - 14 * Math.sin(x / 120);
  const mel: P2[] = Array.from({length: 97}, (_, i) => [X + i * 10, melody(i * 10)]);
  const noise = (i: number) => { const a = 200 * (1 - stop(i)); const n = 120; return Array.from({length: n}, (_, k) => { const q = Math.floor(S.f / 2); return `${k ? 'L' : 'M'} ${(X + k * W / (n - 1)).toFixed(1)} ${(mid + (rnd(`n${i}-${k}-${stop(i) > 0 ? 0 : q % 40}`) - 0.5) * a * 1.5).toFixed(1)}`; }).join(' '); };
  const SX = 1230, SY = 250, SW = 590, SH = 330;
  const bits = S.on('b16') ? 16 : S.on('b8') ? 8 : 3, lv = Math.min(128, 2 ** (S.on('b16') ? 7 : S.on('b8') ? Math.round(lerp(3, 6, ez(S, 'b8', 30))) : 3));
  const stair = `M ${SX} ${SY + SH} ` + Array.from({length: lv}, (_, i) => `V ${(SY + SH - (i + 1) * SH / lv).toFixed(1)} H ${(SX + (i + 1) * SW / lv).toFixed(1)}`).join(' ') + ` V ${SY + SH} Z`;
  void bits;
  return <>
    <H>More levels, more signal</H>
    <Svg>
      <rect x={X - 10} y={430} width={W + 20} height={460} rx={12} fill="#161a25" stroke={C.line} strokeWidth={4} />
      {/* five looms on the shelf; each has its own clatter */}
      <Plank x={X - 10} y={388} w={W + 20} h={22} />
      {Array.from({length: L}, (_, i) => { const x = X + 96 + i * 192, r = 1 - stop(i), j = r * 5 * Math.sin(S.f * 1.9 + i * 2); return <g key={i} transform={`translate(${x},${388 + j})`}><rect x={-66} y={-116} width={132} height={116} rx={8} fill={M.ironLo} stroke={M.ironDk} strokeWidth={5} /><rect x={-50} y={-100} width={100} height={46} fill="#171c27" /><path d={Array.from({length: 9}, (_, k) => `M ${-42 + k * 10.5} -98 v 42`).join('')} stroke={mix(M.iron, M.gold, r)} strokeWidth={4} /><rect x={-54} y={-78 + r * 10 * Math.sin(S.f * 0.9 + i)} width={108} height={9} fill={M.woodHi} /><circle cx={-34} cy={-26} r={13} fill="none" stroke={M.ironHi} strokeWidth={6} /><circle cx={40} cy={-26} r={9} fill={mix('#3a3f4b', M.lamp, r)} /></g>; })}
      <path d={crv(mel)} fill="none" stroke={M.teal} strokeWidth={lerp(5, 5, 1)} />
      {Array.from({length: L}, (_, i) => stop(i) < 1 ? <path key={i} d={noise(i)} fill="none" stroke={i % 2 ? M.gold : '#b98634'} strokeWidth={4.5} opacity={0.9 * (1 - stop(i) * 0.6)} strokeLinejoin="round" /> : null)}
      {stop(L - 1) > 0.5 ? <Thread d={crv(mel)} w={9} c={M.teal} p={1} o={clamp01(stop(L - 1) * 2 - 1)} shadow={false} /> : null}
      {/* the staircase, cut finer and finer */}
      <path d={stair} fill={rgba(M.gold, 0.3)} stroke={M.gold} strokeWidth={lv > 40 ? 3 : 6} strokeLinejoin="round" />
      {S.on('hz') && !S.on('bi') ? Array.from({length: 12}, (_, i) => <g key={i} opacity={ez(S, 'hz', 8, i * 2)}><line x1={SX + (i + 0.5) * SW / 12} y1={SY + SH + 14} x2={SX + (i + 0.5) * SW / 12} y2={SY + SH + 46} stroke={C.teal} strokeWidth={6} strokeLinecap="round" /></g>) : null}
      {S.on('bi') && !S.on('b16') ? <path d={`M ${SX - 24} ${SY} V ${SY + SH}`} stroke={C.teal} strokeWidth={6} opacity={ez(S, 'bi', 10)} /> : null}
    </Svg>
    <Lab x={SX} y={SY + SH + 56} s={29} c={C.teal} o={win(S, 'hz', 'bi', 10)}>how often it samples</Lab>
    <Lab x={SX} y={SY + SH + 24} s={29} c={C.teal} o={win(S, 'bi', 'b8', 10)}>how many bits it gives</Lab>
    <Lab x={SX} y={SY + SH + 22} s={34} wt={800} o={ez(S, 'b8', 12) * (S.on('b16') ? 0.45 : 1)}>{`${V.levels.a[0]} bits: ${n0(V.levels.a[1])} levels`}</Lab>
    <Lab x={SX} y={SY + SH + 72} s={34} wt={800} c={C.gold} o={ez(S, 'b16', 12)}>{`${V.levels.b[0]} bits: ${n0(V.levels.b[1])} levels`}</Lab>
    <Lab x={SX} y={SY + SH + 124} s={25} c={C.dim} o={ez(S, 'b16', 12, 14)}>steps too fine to draw</Lab>
    <Lab x={X} y={908} s={32} wt={800} o={ez(S, 'sig', 12)}><span style={{color: C.teal}}>signal</span>{': what you want     '}<span style={{color: C.gold}}>noise</span>: everything else</Lab>
    <Term x={X} y={956} at="snr" word="signal-to-noise ratio" def="how big one is next to the other" s={27} />
    <MillPlan lit="sensor" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0503 Every sensor is a thermometer
export const S0503: React.FC = () => {
  const S = useS();
  const X = 110, Y = 236, W = 1330, HH = 740;
  const day = io(S, 'warm', 80), temp = lerp(-0.55, 0.75, day);
  const creep = io(S, 'warm', 90, 8), fix = io(S, 'cal', 34, 26);
  const zero = -20, drift = 34, ang = zero + drift * creep * (1 - fix);
  const therm = ez(S, 'cal', 16), sx = lerp(80, 560, day);
  const fx = [whiteBalance({temperature: temp, tint: 0})];
  const dial = (cx: number, cy: number, r: number, a: number, mark?: number) => <g transform={`translate(${cx},${cy})`}><circle r={r} fill={M.linen} stroke={M.iron} strokeWidth={12} />{Array.from({length: 11}, (_, i) => <rect key={i} x={-3} y={-r + 14} width={6} height={i % 5 ? 14 : 26} fill={M.ink} transform={`rotate(${-70 + i * 14})`} />)}{mark !== undefined ? <path d="M 0 0 l -11 -22 h 22 Z" fill={M.teal} transform={`rotate(${mark}) translate(0,${-r - 12}) rotate(0)`} /> : null}<rect x={-5} y={-r + 30} width={10} height={r - 20} rx={4} fill={M.red} transform={`rotate(${a})`} /><circle r={13} fill={M.ink} /></g>;
  return <>
    <H>Every sensor is a thermometer</H>
    <Fx x={X} y={Y} w={W} h={HH} effects={fx}>
      <svg width={W} height={HH}>
        <defs><linearGradient id="sun503" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9b8" stopOpacity={0.6 * day + 0.1} /><stop offset="1" stopColor="#ffe9b8" stopOpacity={0} /></linearGradient></defs>
        <rect width={W} height={HH} fill="#5b5f68" />
        {Array.from({length: 120}, (_, i) => { const r = Math.floor(i / 12), c = i % 12; return <rect key={i} x={c * 118 - (r % 2) * 59} y={r * 56 + 4} width={112} height={50} fill={rnd('k' + i) > 0.5 ? '#6a6e77' : '#63676f'} />; })}
        <rect y={570} width={W} height={170} fill="#75695e" /><path d={Array.from({length: 12}, (_, i) => `M ${i * 130 - 60} 740 L ${i * 112 + 60} 570`).join('')} stroke="#5b5148" strokeWidth={5} /><path d={`M 0 570 H ${W}`} stroke="#8d8175" strokeWidth={6} />
        {/* the window and the patch of sun that crosses the floor */}
        <rect x={90} y={60} width={210} height={290} rx={10} fill={mix('#8aa2c8', '#ffdf9a', day)} stroke="#3d3630" strokeWidth={16} /><path d="M 195 60 V 350 M 90 205 H 300" stroke="#3d3630" strokeWidth={10} />
        <path d={`M 98 68 L 292 68 L ${sx + 330} 700 L ${sx} 700 Z`} fill="url(#sun503)" /><path d={`M ${sx + 30} 610 H ${sx + 270} L ${sx + 330} 716 H ${sx} Z`} fill="#ffe2a0" opacity={0.18 + 0.42 * day} />
        {/* the scale, with a stone on it that nobody touches */}
        <path d="M 560 660 H 980 L 940 610 H 600 Z" fill={M.ironLo} stroke={M.ironDk} strokeWidth={6} /><rect x={742} y={250} width={56} height={370} fill={M.iron} /><path d="M 600 250 H 940 L 900 284 H 640 Z" fill={M.ironHi} stroke={M.ironLo} strokeWidth={5} />
        <path d="M 676 248 Q 660 160 722 132 Q 790 104 846 144 Q 892 184 868 248 Z" fill="#8c8a86" stroke="#5e5c58" strokeWidth={6} /><path d="M 712 180 q 30 -30 66 -26 M 800 212 q 30 0 44 -20" stroke="#b0aea8" strokeWidth={7} fill="none" strokeLinecap="round" />
        {dial(770, 452, 138, ang, zero)}
        {/* the little thermometer hung beside it */}
        {therm > 0 ? <g opacity={therm} transform={`translate(0,${(1 - therm) * -40})`}><path d="M 1090 60 V 190" stroke="#3d3630" strokeWidth={5} /><rect x={1040} y={186} width={100} height={380} rx={18} fill={M.linen} stroke={M.wood} strokeWidth={8} /><rect x={1080} y={216} width={20} height={270} rx={10} fill="#d8ccb6" /><rect x={1080} y={486 - 190 * creep} width={20} height={190 * creep + 20} rx={10} fill={M.red} /><circle cx={1090} cy={510} r={30} fill={M.red} />{[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={1108} y={240 + i * 44} width={18} height={4} fill={M.ink} />)}</g> : null}
      </svg>
    </Fx>
    <Svg>
      <rect x={X} y={Y} width={W} height={HH} fill="none" stroke={M.ironLo} strokeWidth={8} rx={4} />
      {S.on('p') && !S.on('cal') ? <g opacity={ez(S, 'p', 12, 20)}><path d={`M ${X + 770 + 178 * Math.sin(zero * Math.PI / 180)} ${Y + 452 - 178 * Math.cos(zero * Math.PI / 180)} A 178 178 0 0 1 ${X + 770 + 178 * Math.sin((zero + drift * creep) * Math.PI / 180)} ${Y + 452 - 178 * Math.cos((zero + drift * creep) * Math.PI / 180)}`} fill="none" stroke={C.red} strokeWidth={9} /></g> : null}
      {S.on('cal', 26) ? <path d={`M ${X + 1034} ${Y + 420} C ${X + 1000} ${Y + 470}, ${X + 960} ${Y + 470}, ${X + 926} ${Y + 462}`} fill="none" stroke={M.tealHi} strokeWidth={8} strokeDasharray="14 9" opacity={ez(S, 'cal', 12, 26)} /> : null}
    </Svg>
    <Lab x={1490} y={262} w={350} s={36} wt={800} o={ez(S, 'p', 14)}>the reading moved;<br />the thing didn't</Lab>
    <Lab x={1490} y={400} w={350} s={30} o={ez(S, 'p', 14, 24)}>pressure sensor, scale, microphone: they all drift</Lab>
    <Lab x={1490} y={560} w={350} s={32} c={C.teal} wt={700} o={ez(S, 'cal', 14, 20)}>measure the warmth too, and take its effect away</Lab>
    <MillPlan lit="sensor" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0504 Let the sensor do it
export const S0504: React.FC = () => {
  const S = useS();
  const X = 110, Y = 240, W = 970, HH = 730;
  const wedge = (a: string, n: number, x0: number, y0: number, dx: number, dy: number, nx: number, ny: number) => Array.from({length: n}, (_, i) => { const x = x0 + i * dx, y = y0 + i * dy; return <g key={a + i}><polygon points={`${x},${y} ${x + dx},${y + dy} ${x + dx / 2 + nx},${y + dy / 2 + ny}`} fill="#333c50" stroke="#222836" strokeWidth={3} /><polygon points={`${x},${y} ${x + dx / 2},${y + dy / 2} ${x + dx / 2 + nx},${y + dy / 2 + ny}`} fill="#445069" /></g>; });
  const busy = ez(S, 'busy', 14), cap = io(S, 'fw', 20), tilt = lerp(0, 22, io(S, 'test', 26));
  const on = Math.max(busy, win(S, 'tx', 'test', 12) * 0.6);
  const bx = X + 360, by = Y + 480;
  const CX_ = 1150, CY = 250, CW = 690, CH = 340, base = CY + CH - 26, limit = CY + 130;
  const peak = lerp(250, 120, cap);
  const spec = Array.from({length: 90}, (_, i) => { const u = i / 89, n = 12 + 22 * rnd('sp' + i) + 34 * Math.exp(-(((u - 0.3) / 0.05) ** 2)) + (peak) * Math.exp(-(((u - 0.62) / 0.014) ** 2)) + 60 * Math.exp(-(((u - 0.84) / 0.02) ** 2)); return `${i ? 'L' : 'M'} ${(CX_ + 20 + u * (CW - 40)).toFixed(1)} ${(base - n * Math.max(0.06, busy)).toFixed(1)}`; }).join(' ');
  const first = S.on('test') ? 0 : 1;
  const hitz = Math.sin(S.f * 0.16) > -0.2 ? 1 : 0.35;
  return <>
    <H>Let the sensor do it</H>
    <Svg>
      <defs><clipPath id="room504"><rect x={X + 4} y={Y + 4} width={W - 8} height={HH - 8} /></clipPath></defs>{/* the padded room */}
      <rect x={X} y={Y} width={W} height={HH} rx={8} fill="#1a1f2c" stroke={M.iron} strokeWidth={7} />
      {wedge('t', 10, X, Y, W / 10, 0, 0, 62)}{wedge('l', 7, X, Y, 0, HH / 7, 62, 0)}{wedge('r', 7, X + W, Y, 0, HH / 7, -62, 0)}{wedge('b', 10, X, Y + HH, W / 10, 0, 0, -50)}
      <path d={`M ${bx - 130} ${by + 60} H ${bx + 260} V ${by + 84} H ${bx - 130} Z`} fill={M.wood} stroke={M.woodLo} strokeWidth={4} /><path d={`M ${bx - 100} ${by + 84} L ${bx - 112} ${Y + HH - 46} M ${bx + 230} ${by + 84} L ${bx + 242} ${Y + HH - 46}`} stroke={M.wood} strokeWidth={14} />
      {/* faint rings leave the box */}
      {on > 0 ? [0, 1, 2, 3].map(i => { const u = ((S.f / 50) + i / 4) % 1; return <circle key={i} clipPath="url(#room504)" cx={bx + 65} cy={by - 10} r={60 + u * 290} fill="none" stroke={mix(M.goldHi, M.red, 1 - cap)} strokeWidth={4} opacity={(1 - u) * 0.6 * on * (1 - cap * 0.65)} />; }) : null}
      <rect x={bx - 70} y={by - 80} width={270} height={140} rx={12} fill={M.ironLo} stroke={M.ironDk} strokeWidth={6} />
      <rect x={bx - 52} y={by - 64} width={234} height={104} rx={6} fill="#1c3a2f" />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M ${bx - 44} ${by - 52 + i * 13} h ${60 + (i % 3) * 22} l 14 ${i % 2 ? 10 : -8} h ${70 + (i % 2) * 24}`} stroke={mix('#4d7a5e', M.goldHi, on)} strokeWidth={5} fill="none" />)}
      <rect x={bx + 36} y={by - 40} width={58} height={50} rx={5} fill="#11151e" />
      {cap > 0 ? <g transform={`translate(0,${lerp(-150, 0, cap)})`} opacity={cap}><path d={`M ${bx - 84} ${by - 62} V ${by - 98} H ${bx + 214} V ${by - 62} Z`} fill={M.ironHi} stroke={M.iron} strokeWidth={5} /><path d={`M ${bx + 65} ${by - 112} v 14`} stroke={M.ironHi} strokeWidth={12} /></g> : null}
      {cap > 0 ? <g opacity={cap}><path d={`M ${bx + 214} ${by - 72} h 44 v 120 M ${bx + 230} ${by + 48} h 56 M ${bx + 240} ${by + 58} h 36`} fill="none" stroke={C.teal} strokeWidth={5} /></g> : null}
      {/* the aerial: it tilts down to listen */}
      <path d={`M ${X + 790} ${Y + HH - 46} V ${Y + 250}`} stroke={M.woodHi} strokeWidth={14} /><g transform={`translate(${X + 790},${Y + 250}) rotate(${-tilt})`}><path d="M 30 0 H -190" stroke={M.linenLo} strokeWidth={9} strokeLinecap="round" />{[-176, -130, -82, -34, 14].map((x, i) => <path key={i} d={`M ${x} ${-34 - i * 12} V ${34 + i * 12}`} stroke={M.linen} strokeWidth={7} strokeLinecap="round" />)}</g>
      {/* first: the two ways of sending a reading past a source of noise */}
      {first ? <g opacity={ez(S, 'do', 12)}>
        <rect x={CX_} y={CY} width={CW} height={CH + 170} rx={14} fill={C.panel} stroke={C.line} strokeWidth={3} />
        <Tx x={CX_ + 28} y={CY + 46} a="start" s={28} c={C.dim}>a delicate voltage</Tx>
        <path d={Array.from({length: 120}, (_, i) => { const u = i / 119, z = u > 0.4 && u < 0.72 ? (rnd('z' + i + Math.floor(S.f / 3)) - 0.5) * 90 * hitz : 0; return `${i ? 'L' : 'M'} ${(CX_ + 30 + u * (CW - 60)).toFixed(1)} ${(CY + 130 - 24 * Math.sin(u * 9) + z).toFixed(1)}`; }).join(' ')} fill="none" stroke={M.gold} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M ${CX_ + CW * 0.55} ${CY + 196} l -20 34 h 22 l -14 34 l 40 -46 h -22 l 14 -22 Z`} fill={M.red} opacity={0.5 + 0.5 * hitz} />
        <Tx x={CX_ + 28} y={CY + 310} a="start" s={28} c={C.dim}>numbers on a wire</Tx>
        {V.adc.samples.concat(V.adc.samples).slice(0, 8).map((v, i) => <g key={i}><rect x={CX_ + 30 + i * 80} y={CY + 334} width={70} height={64} rx={9} fill={M.teal} /><Tx x={CX_ + 65 + i * 80} y={CY + 379} s={38} mono c={M.ink}>{v}</Tx></g>)}
        <Tx x={CX_ + 28} y={CY + 462} a="start" s={28} c={C.teal}>still the same numbers</Tx>
      </g> : <g opacity={ez(S, 'test', 12)}>
        <rect x={CX_} y={CY} width={CW} height={CH} rx={14} fill={C.panel} stroke={C.line} strokeWidth={3} />
        <path d={`M ${CX_ + 20} ${limit} H ${CX_ + CW - 20}`} stroke={C.red} strokeWidth={5} strokeDasharray="18 12" /><Tx x={CX_ + 30} y={limit - 16} a="start" s={28} c={C.red}>the limit</Tx>
        <path d={spec} fill="none" stroke={M.linen} strokeWidth={5} strokeLinejoin="round" />
        <Tx x={CX_ + 30} y={CY + CH + 42} a="start" s={28} c={C.dim}>what the aerial hears</Tx>
        {busy > 0.5 && cap < 0.5 ? <circle cx={CX_ + 20 + 0.62 * (CW - 40)} cy={base - 262 + 6} r={30} fill="none" stroke={C.red} strokeWidth={6} /> : null}
      </g>}
    </Svg>
    <Lab x={CX_} y={first ? 776 : 664} w={720} s={first ? 27 : 30} wt={700} o={ez(S, first ? 'do' : 'test', 12)}>{first ? 'digital sensors: converted, filtered, harder to disturb' : 'noise goes out as well as in'}</Lab>
    {S.on('both') && first ? <Lab x={CX_} y={882} w={380} s={30} wt={700} c={C.gold} o={ez(S, 'both', 12)}>noise goes out as well as in</Lab> : null}
    <Lab x={CX_} y={724} w={690} s={30} c={C.teal} o={ez(S, 'fw', 12, 16)}>a grounded lid, and the spike sinks</Lab>
    <MillPlan lit="sensor" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0601 Waiting for something, or drowning in it
export const S0601: React.FC = () => {
  const S = useS();
  const ring1 = 'bell', end = S.at('fast', 78);
  const rp = Math.max(0, 1 - since(S, ring1) / 46) * (S.on(ring1) ? 1 : 0) + (S.f >= end ? Math.max(0, 1 - (S.f - end) / 46) : 0);
  const since2 = S.f >= end ? S.f - end : since(S, ring1), swing = rp * 9 * Math.sin(since2 * 1.1);
  // the race: the water climbs a little with every turn until the wheel runs slightly faster than the stream
  const f0 = S.at('dd', 10), f1 = S.at('fast');
  const level = S.f < f1 ? clamp01((S.f - f0) / (f1 - f0)) : Math.max(0.1, 1 - (S.f - f1) / 130);
  const turn = S.f * 1.5 + (S.f > f1 ? (S.f - f1) * 0.9 : 0);
  const wy = 830 - 150 * level, wx = 1130, RX = 830, RW = 1000;
  const wave = (y: number, ph: number, a = 7) => `M ${RX} ${y} ` + Array.from({length: 25}, (_, i) => `L ${RX + (i + 1) * RW / 25} ${(y + a * Math.sin(i * 0.9 - S.f * 0.22 + ph)).toFixed(1)}`).join(' ');
  return <>
    <H>Waiting for something, or drowning in it</H>
    <Svg>
      <defs><clipPath id="race601"><rect x={RX} y={250} width={RW} height={580} rx={12} /></clipPath></defs>
      {/* the counter and its bell */}
      <rect x={100} y={250} width={650} height={580} rx={12} fill="#2b2527" stroke={C.line} strokeWidth={4} />
      {Array.from({length: 26}, (_, i) => <rect key={i} x={110 + rnd('q6' + i) * 560} y={262 + Math.floor(rnd('w6' + i) * 9) * 40} width={74} height={30} rx={3} fill="#352d31" />)}
      <circle cx={590} cy={350} r={58} fill={M.linen} stroke={M.wood} strokeWidth={9} /><rect x={586} y={310} width={8} height={44} rx={3} fill={M.ink} transform={`rotate(${S.f * 0.12}, 590, 350)`} /><rect x={587} y={302} width={6} height={50} rx={3} fill={M.brick} transform={`rotate(${S.f * 1.4}, 590, 350)`} />
      <Plank x={110} y={660} w={630} h={40} c={M.woodHi} /><rect x={130} y={700} width={590} height={126} fill={M.woodLo} /><path d="M 270 706 V 820 M 425 706 V 820 M 580 706 V 820" stroke="#2d1f16" strokeWidth={7} />
      <g transform={`rotate(${swing}, 400, 655)`}><path d="M 306 640 Q 306 530 400 530 Q 494 530 494 640 Z" fill={M.gold} stroke={M.goldLo} strokeWidth={6} /><path d="M 334 620 Q 340 560 380 548" stroke={M.goldHi} strokeWidth={9} fill="none" strokeLinecap="round" /><rect x={290} y={638} width={220} height={20} rx={8} fill={M.goldLo} /><circle cx={400} cy={524 + pulse(S, ring1, 10, -5) * 8} r={14} fill={M.ironHi} /></g>
      {rp > 0 ? [0, 1, 2].map(i => <g key={i} opacity={rp * (1 - i * 0.25)}><path d={`M ${270 - i * 40 - (1 - rp) * 30} ${520 + i * 4} q -26 50 0 100`} fill="none" stroke={M.goldHi} strokeWidth={7} strokeLinecap="round" /><path d={`M ${530 + i * 40 + (1 - rp) * 30} ${520 + i * 4} q 26 50 0 100`} fill="none" stroke={M.goldHi} strokeWidth={7} strokeLinecap="round" /></g>) : null}
      {/* the mill race */}
      <rect x={RX} y={250} width={RW} height={580} rx={12} fill="#1a2333" stroke={C.line} strokeWidth={4} />
      <g clipPath="url(#race601)">
        <path d={`M ${RX} 250 H ${RX + 180} V 830 H ${RX} Z`} fill="#3a302e" /><path d={`M ${RX} 420 H ${RX + 220} V 452 H ${RX} Z`} fill={M.wood} />
        <path d={`M ${RX} 384 H ${RX + 208} Q ${RX + 250} 390 ${RX + 256} 470 V ${wy + 10} H ${RX + 214} V 470 Q ${RX + 212} 420 ${RX + 190} 420 H ${RX} Z`} fill="#4f86a8" opacity={0.95} />{[0, 1, 2, 3].map(i => <path key={i} d={`M ${RX + 220 + i * 9} ${430 + ((S.f * 9 + i * 60) % 260)} v 46`} stroke="#a9cfe0" strokeWidth={4} strokeLinecap="round" />)}
        <g><Wheel x={wx + 250} y={600} r={196} a={-turn} spokes={8} c={M.woodHi} rim={18} /><g transform={`rotate(${-turn}, ${wx + 250}, 600)`}>{Array.from({length: 12}, (_, i) => <rect key={i} x={wx + 250 - 13} y={600 - 236} width={26} height={54} rx={4} fill={M.wood} stroke={M.woodLo} strokeWidth={4} transform={`rotate(${i * 30}, ${wx + 250}, 600)`} />)}</g></g>
        <path d={`${wave(wy, 0)} V 830 H ${RX} Z`} fill="#3f7696" opacity={0.86} /><path d={wave(wy, 0)} fill="none" stroke="#a9cfe0" strokeWidth={6} /><path d={wave(wy + 40, 2, 5)} fill="none" stroke="#6ea4c0" strokeWidth={4} opacity={0.7} />
        <path d={`M ${RX + RW - 70} 520 V 830`} stroke={M.linen} strokeWidth={6} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M ${RX + RW - 70} ${820 - i * 46} h ${i % 2 ? 18 : 32}`} stroke={M.linen} strokeWidth={5} />)}<Head x={RX + RW - 88} y={wy} a={0} s={18} c={level > 0.8 ? M.red : M.goldHi} />
      </g>
    </Svg>
    <Lab x={110} y={852} w={640} s={32} wt={700} o={0.4 + 0.6 * ez(S, 'ev', 14)}><span style={{color: C.gold, fontWeight: 800}}>event-driven</span>: something happened</Lab>
    <Lab x={840} y={852} w={700} s={32} wt={700} o={0.4 + 0.6 * ez(S, 'dd', 14)}><span style={{color: C.teal, fontWeight: 800}}>data-driven</span>: there's always more</Lab>
    <Lab x={840} y={906} w={700} s={28} c={C.dim} o={win(S, 'get', 'fast', 12)}>get some, process it, store it, repeat</Lab>
    <Lab x={840} y={906} w={700} s={28} c={C.teal} o={ez(S, 'fast', 14)}>slightly faster than it arrives, and the level falls</Lab>
    <MillPlan lit="processor" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0602 What if you fall behind?
export const S0602: React.FC = () => {
  const S = useS();
  const cell = 22, rows = 17, X0 = 470, Y0 = 350, cols = 62, rate = 0.23;
  // how many columns of cloth have come off the loom; it stands still while the jam lasts
  const b = S.at('beh'), k1 = S.at('skip'), k2 = S.at('less'), k3 = S.at('stop');
  const made = (f: number) => rate * (Math.min(f, b) + Math.max(0, f - k1));
  const A = 46 + made(S.f), g0 = 46 + made(k1) + 2, c0 = 46 + made(k2) + 1, s0 = 46 + made(k3) + 1;
  const kind = (i: number) => i >= g0 && i < g0 + 6 ? 'gap' : i >= c0 && i < c0 + 12 ? 'coarse' : i >= s0 && i < s0 + 7 ? 'flag' : 'cloth';
  const head = Math.floor(A), frac = A - head;
  const jam = S.f < b ? 0 : S.f < k1 ? clamp01((S.f - b) / (k1 - b)) : Math.max(0.25, 1 - (S.f - k1) / 90);
  const xOf = (i: number) => X0 + (head - 1 - i + frac) * cell;
  const groups: Record<string, number[]> = {cloth: [], coarse: [], flag: []};
  for (let j = 0; j < cols; j++) { const i = head - 1 - j, k = kind(i); if (k !== 'gap' && i >= 0) groups[k].push(i); }
  const st = (i: number, r: number, horiz: boolean) => horiz ? `M${(xOf(i) + cell * 0.2).toFixed(1)} ${Y0 + (r + 0.5) * cell}h${cell * 0.6}` : `M${(xOf(i) + cell / 2).toFixed(1)} ${Y0 + (r + 0.2) * cell}v${cell * 0.6}`;
  const paths = (ids: number[], c: string) => { const h: string[] = [], v: string[] = []; ids.forEach(i => { for (let r = 0; r < rows; r++) ((i + r) % 2 ? v : h).push(st(i, r, (i + r) % 2 === 0)); }); return <g fill="none" strokeLinecap="round"><path d={v.join('')} stroke={shade(c, -0.18)} strokeWidth={cell * 0.78} /><path d={h.join('')} stroke={c} strokeWidth={cell * 0.78} /><path d={h.join('')} stroke={shade(c, 0.3)} strokeWidth={4} transform="translate(0,-4)" /></g>; };
  const coarse = groups.coarse.filter(i => (i - Math.ceil(c0)) % 3 === 0);
  const lab = (i0: number, n: number, t: string, c: string, cue: string) => { const x = xOf(i0 + n / 2) + cell / 2, tx = Math.max(x, X0 + 130); return S.on(cue) ? <g opacity={ez(S, cue, 12, 14)}><path d={`M ${Math.max(x, X0 + 20)} ${Y0 + rows * cell + 20} L ${tx} ${Y0 + rows * cell + 54}`} stroke={c} strokeWidth={5} /><Tx x={tx} y={Y0 + rows * cell + 92} s={34} c={c}>{t}</Tx></g> : null; };
  const run = S.f < b || S.f > k1;
  return <>
    <H>What if you fall behind?</H>
    <Svg>
      {/* the pile at the back of the loom */}
      <Thread d="M 60 520 C 110 520, 130 510, 190 520" w={14} flow={run ? S.f * 3 : 0} fuzz={0.6} />
      {jam > 0 ? Array.from({length: Math.round(16 * jam)}, (_, i) => { const a = rnd('ja' + i) * 6.28, r = 22 + 44 * rnd('jb' + i); const cx = 150 + (rnd('jc' + i) - 0.5) * 90, cy = 790 - (i / 16) * 330 * Math.max(0.5, jam) + rnd('jd' + i) * 20; return <Thread key={i} d={crv(Array.from({length: 9}, (_, k) => [cx + Math.cos(a + k * 0.9) * r * (1 + 0.2 * Math.sin(k * 2)), cy + Math.sin(a + k * 0.9) * r * 0.55] as P2))} w={11} c={i % 3 ? M.gold : '#b98634'} shadow={false} />; }) : null}
      {/* the cloth, newest next to the loom */}
      <defs><clipPath id="c602"><rect x={X0 - 10} y={Y0 - 10} width={1380} height={rows * cell + 20} /></clipPath></defs>
      <g clipPath="url(#c602)"><rect x={X0 - 10} y={Y0 - 10} width={1380} height={rows * cell + 20} fill="#131823" />
        <path d={Array.from({length: rows}, (_, r) => `M ${X0} ${Y0 + (r + 0.5) * cell} H ${X0 + 1370}`).join('')} stroke="#4c4330" strokeWidth={2.5} />
        {paths(groups.cloth, M.teal)}{paths(groups.flag, M.red)}
        <g fill="none" strokeLinecap="round">{coarse.map(i => Array.from({length: 6}, (_, r) => ((i - Math.ceil(c0)) / 3 + r) % 2 ? <path key={`${i}-${r}`} d={`M ${xOf(i) - cell * 0.5} ${Y0 + r * 62 + 16} v 34`} stroke={shade(M.teal, -0.22)} strokeWidth={46} /> : <path key={`${i}-${r}`} d={`M ${xOf(i) - cell * 1.1} ${Y0 + r * 62 + 33} h 28`} stroke={M.tealHi} strokeWidth={46} />))}</g>
      </g>
      {S.on('stop') ? <g opacity={ez(S, 'stop', 14, 18)}><Tx x={xOf(s0 + 3.5) + cell / 2} y={Y0 + rows * cell / 2 + 16} s={44} c={M.linen}>stop</Tx></g> : null}
      {/* the loom */}
      <rect x={200} y={300} width={270} height={520} rx={12} fill={M.ironLo} stroke={M.ironDk} strokeWidth={7} /><rect x={228} y={Y0 - 6} width={216} height={rows * cell + 12} fill="#171c27" /><path d={Array.from({length: 11}, (_, i) => `M ${240 + i * 19} ${Y0} v ${rows * cell}`).join('')} stroke={M.gold} strokeWidth={6} /><rect x={218} y={480 + (run ? 70 * Math.sin(S.f * 0.5) : 40)} width={236} height={26} rx={6} fill={M.woodHi} stroke={M.woodLo} strokeWidth={4} /><rect x={446} y={Y0 - 20} width={38} height={rows * cell + 40} rx={14} fill={M.iron} stroke={M.ironDk} strokeWidth={5} />
      <circle cx={335} cy={776} r={15} fill={run ? M.lamp : M.red} />
      <Plank x={60} y={820} w={420} h={24} />
      {lab(g0, 6, 'skip some', C.gold, 'skip')}{lab(c0, 12, 'do less', C.teal, 'less')}{lab(s0, 7, 'stop and say so', C.red, 'stop')}
    </Svg>
    <Lab x={200} y={252} s={30} c={C.red} wt={700} o={win(S, 'beh', 'skip', 10, 10)}>jammed: the pile grows</Lab>
    <Lab x={110} y={890} s={34} wt={700} o={ez(S, 'dec', 14)}>Decide now what happens then.</Lab>
    <MillPlan lit="processor" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0603 Swap a step, or swap the recipe
const Drum: React.FC<{x: number; y: number; loud?: boolean; a: number; t: string; o?: number}> = ({x, y, loud, a, t, o = 1}) => <g transform={`translate(${x},${y})`} opacity={o}><rect x={-104} y={-62} width={208} height={124} rx={18} fill={loud ? M.brickHi : M.wood} stroke={M.woodLo} strokeWidth={6} />{Array.from({length: 18}, (_, i) => { const r = Math.floor(i / 6), y0 = (((i % 6) * 22 + a * 0.6 + r * 9) % 124) - 62; return <circle key={i} cx={-66 + r * 66} cy={y0} r={loud ? 11 : 5} fill={loud ? M.goldHi : M.linenLo} opacity={Math.abs(y0) < 52 ? 1 : 0} />; })}<rect x={-128} y={-12} width={24} height={24} rx={5} fill={M.ironHi} /><rect x={104} y={-12} width={24} height={24} rx={5} fill={M.ironHi} /><rect x={-70} y={-24} width={140} height={46} rx={8} fill={M.linen} /><Tx x={0} y={9} s={28} c={M.ink}>{t}</Tx></g>;
export const S0603: React.FC = () => {
  const S = useS();
  const t = S.f * 2.4, swap = io(S, 'loud', 40, 2), amp = lerp(0.28, 1, ez(S, 'loud', 12, 34));
  const apart = io(S, 'tmpl', 26) * (1 - 0) , off = io(S, 'file', 30), reel = io(S, 'file', 30, 18);
  const sx = [110, 560 + 26 * apart, 1010 + 52 * apart], W = 420, Y = 440, HH = 300;
  const names = ['sample', 'process', 'output'];
  // the cloth keeps the old pattern where it was woven before the swap
  const edge = S.on('loud', 34) ? Math.min(760, (S.f - S.at('loud', 34)) * 2.4) : 0;
  const CX0 = 1010, cy = 900;
  const pattern = (x: number) => { const a = x < edge ? 1 : 0.28; return cy - 40 * a * Math.sin((x - t) / 24); };
  const strip = Array.from({length: 88}, (_, i) => `${i ? 'L' : 'M'} ${CX0 - i * 10} ${pattern(i * 10).toFixed(1)}`).join(' ');
  const dr: P2 = [560 + 26 * apart + W / 2, 420];
  return <>
    <H>Swap a step, or swap the recipe</H>
    <Svg>
      {/* three bolted sections */}
      {names.map((n, i) => { const x = sx[i], gone = i === 0 ? off : 0; return <g key={n} transform={`translate(${-gone * 0},${gone * 330}) rotate(${-gone * 8}, ${x + W / 2}, ${Y + HH / 2})`} opacity={1 - gone}>
        <rect x={x} y={Y} width={W} height={HH} rx={12} fill={M.ironLo} stroke={M.ironDk} strokeWidth={7} /><rect x={x + 22} y={Y + 190} width={W - 44} height={84} rx={8} fill="#171c27" />
        <Tx x={x + W / 2} y={Y + 246} s={40} c={C.text}>{n}</Tx>
        {i === 0 ? <g><Wheel x={x + 110} y={Y + 104} r={54} a={t * 1.4} spokes={5} /><Spool x={x + 290} y={Y + 152} s={1.3} c={M.gold} /></g> : null}
        {i === 2 ? <g><Wheel x={x + 110} y={Y + 104} r={54} a={t * 1.4} spokes={5} /><path d={`M ${x + 200} ${Y + 60} h 180 M ${x + 200} ${Y + 104} h 180 M ${x + 200} ${Y + 148} h 180`} stroke={M.woodHi} strokeWidth={14} /><rect x={x + 200 + 60 + 60 * Math.sin(t / 14)} y={Y + 46} width={26} height={118} rx={8} fill={M.ironHi} /></g> : null}
        {i === 1 ? <path d={`M ${x + W / 2 - 138} ${Y} v 70 q 0 24 24 24 h 228 q 24 0 24 -24 v -70`} fill="#11151e" stroke={M.ironHi} strokeWidth={5} /> : null}
      </g>; })}
      {/* bolts between the sections */}
      {[0, 1].map(j => [0, 1].map(k => { const x = (sx[j] + W + sx[j + 1]) / 2, loose = j === 0 ? off * (1 - reel) : 0; return <g key={`${j}${k}`} opacity={1 - loose * 0.7} transform={`translate(${x},${Y + 70 + k * 170 - loose * 30}) rotate(${loose * 200})`}><rect x={-24} y={-7} width={48} height={14} rx={4} fill={M.ironHi} /><rect x={-30} y={-15} width={14} height={30} rx={4} fill={M.gold} /><rect x={16} y={-15} width={14} height={30} rx={4} fill={M.gold} /></g>; }))}
      {/* the test reel takes the first section's place */}
      {reel > 0 ? <g transform={`translate(${lerp(-460, 0, reel)},0)`}><rect x={sx[0]} y={Y} width={W} height={HH} rx={12} fill="#2c2433" stroke={C.violet} strokeWidth={6} /><Wheel x={sx[0] + 130} y={Y + 108} r={78} a={t * 1.4} spokes={6} c={C.violet} rim={16} /><Wheel x={sx[0] + 300} y={Y + 108} r={58} a={t * 1.9} spokes={6} c={C.violet} rim={14} /><path d={`M ${sx[0] + 130} ${Y + 186} Q ${sx[0] + 210} ${Y + 214} ${sx[0] + 300} ${Y + 166}`} fill="none" stroke={C.dim} strokeWidth={6} /><rect x={sx[0] + 60} y={Y + 214} width={300} height={60} rx={8} fill={M.linen} /><Tx x={sx[0] + 210} y={Y + 256} s={34} c={M.ink}>test data</Tx></g> : null}
      {/* the drums */}
      <g opacity={ez(S, 'q', 12)}><Drum x={lerp(dr[0], 1010, swap)} y={lerp(dr[1] + 26, 300, clamp01(swap * 1.6))} a={swap > 0 ? 0 : t} t="quieter" o={swap >= 1 ? 0.6 : 1} /></g>
      {S.on('loud') ? <Drum x={lerp(1140, dr[0], clamp01(swap * 1.8 - 0.8) > 0 ? Math.min(1, swap * 1.8 - 0.8) : 0) + (swap < 0.45 ? 0 : 0)} y={lerp(300, dr[1] + 26, clamp01(swap * 2.4 - 1.4))} loud a={swap < 1 ? 0 : t} t="louder" /> : null}
      {S.on('ptr') && !S.on('tmpl') ? <g opacity={ez(S, 'ptr', 12)}><rect x={1230} y={280} width={310} height={76} rx={12} fill={C.panel} stroke={M.goldHi} strokeWidth={4} /><Tx x={1385} y={329} s={30} c={C.gold}>the loop's pointer</Tx><path d={`M 1230 334 C 1130 380, 1060 420, ${dr[0] + 150} ${dr[1] + 20}`} fill="none" stroke={M.goldHi} strokeWidth={7} strokeDasharray="16 10" /><Head x={dr[0] + 142} y={dr[1] + 22} a={170} s={20} c={M.goldHi} /></g> : null}
      {/* the cloth that comes off, with the pattern it was woven to */}
      <rect x={130} y={850} width={880} height={100} rx={6} fill="#20273a" stroke={C.line} strokeWidth={3} /><path d={Array.from({length: 44}, (_, i) => `M ${140 + i * 20 + 0} 852 v 96`).join('')} stroke="#2a3348" strokeWidth={8} /><path d={strip} fill="none" stroke={M.teal} strokeWidth={14} strokeLinejoin="round" /><path d={strip} fill="none" stroke={M.tealHi} strokeWidth={5} strokeDasharray="12 9" />
      <path d={`M ${sx[2] + W / 2} ${Y + HH} V 880 Q ${sx[2] + W / 2} 900 ${sx[2] + W / 2 - 30} 900 H 1010`} fill="none" stroke={M.teal} strokeWidth={12} />
    </Svg>
    {S.on('strat') ? <Term x={110} y={246} at="strat" word="strategy" def="has a step you can change" s={27} /> : null}
    <Term x={110} y={326} at="tmpl" word="template" def="is a list of steps, some replaced" s={27} />
    <Lab x={1560} y={500} w={280} s={30} c={C.teal} o={ez(S, 'rest', 12)}>the rest never knows</Lab>
    <Lab x={130} y={964} s={26} c={C.dim} o={1}>{void amp}the cloth as it comes off</Lab>
    <MillPlan lit="processor" />
    <Illus x={1640} y={170} />
  </>;
};
void Bobbin; void Slip; void Tag; void lin; void Lines; void FONT; void MONO; void Weave;
