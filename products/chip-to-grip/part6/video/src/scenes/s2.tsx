// Scenes for section 2: Reading a muscle (S2-1 … S2-6)
import React from 'react';
import {vibrance} from '@remotion/effects/vibrance';
import {blur} from '@remotion/effects/blur';
import {lut} from '@remotion/effects/lut';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {PAPER, LIL, lerp, clamp01, mix, txt, Lbl, Tg, StopTags, ChainStrip, Scoreboard, UpperArm, ProHand, emgN, polyD, DrawLine, along, chain, ChainDraw} from '../motifs';

type P = [number, number];
type SS = ReturnType<typeof useS>;
const tOf = (S: SS) => (S.f + 2) / 30 - 0.2; // the recording time of the current frame (inverse of secF)
const sm = (a: number, b: number, t: number) => { const u = clamp01((t - a) / (b - a)); return u * u * (3 - 2 * u); };

// ---------------------------------------------------------------- S2-1 A whisper from the muscle
export const F08: React.FC = () => {
  const S = useS();
  const t = tOf(S);
  const AX = 140, AY = 500, AL = 760, AT = 170;
  const E: P[] = [[470, 374], [560, 372]], REF: P = [850, 414];
  // the sweep trace: recording time 16.80 → 23.00 across x 160 … 1800
  const TX0 = 160, TX1 = 1800, TY = 800, T0 = 16.8, T1 = 23.0;
  const env = (tt: number) => (tt > 18.64 && tt < 20.3 ? Math.sin(Math.PI * (tt - 18.64) / 1.66) ** 0.6 : 0);
  const N = 420;
  const tr = S.on('s2') ? clamp01((t - T0) / (T1 - T0)) : 0;
  const m = Math.max(2, Math.round(N * tr));
  let d = '';
  for (let i = 0; i < m; i++) { const u = i / (N - 1); const tt = T0 + u * (T1 - T0); const v = emgN('f08', i) * (0.05 + env(tt)); d += `${i ? 'L' : 'M'}${(TX0 + u * (TX1 - TX0)).toFixed(1)},${(TY - v * 120).toFixed(1)}`; }
  const tense = env(t);
  // vibrance: muted from s2, full colour through the burst, muted again, then plain (window s2 … 21.52 s + 12 f)
  const vOn = S.on('s2') && !S.on('21.52s', 12);
  let vib = -0.85 * S.lin('s2', 10);
  if (S.on('18.64s')) vib = lerp(vib, 1, S.ease('18.64s', 8));
  if (S.on('20.16s')) vib = lerp(1, -0.85, S.ease('20.16s', 20));
  if (S.on('21.52s')) vib = lerp(-0.85, 0, S.lin('21.52s', 10));
  vib = Math.max(-1, Math.min(1, vib));
  // the whisper under the hum: push-in, then the red wave
  const push = S.on('28.56s') ? S.ease('28.56s', 30) : 0;
  const zs = 1 + 2.2 * push;
  const OX = 1700, OY = TY;
  const hum = S.on('31.04s') ? S.ease('31.04s', 40) : 0;
  const plug = S.on('33.04s') ? S.lin('33.04s', 10) : 0;
  const sparks = S.on('4.32s') ? clamp01((t - 4.32) / (7.2 - 4.32)) : 0;
  const sparkOut = S.on('7.20s') ? S.lin('7.20s', 20) : 0;
  const cable: P[] = [[515, 372], [515, 342], [110, 342], [110, TY], [TX0, TY]];
  const scene = (
    <Svg>
      <g opacity={S.on('2.24s') ? S.lin('2.24s', 14) : 0}>
        <UpperArm x={AX} y={AY} l={AL} t={AT} c="#c8c8c8" mc={C.amber} muscle={tense} />
        <text x={AX} y={AY + AT / 2 + 44} fill="#a6a6a6" fontFamily={FONT} fontWeight={600} fontSize={26}>upper arm</text>
      </g>
      {/* sparks along the fibres */}
      {sparks > 0 && sparkOut < 1 ? [0, 18, 36].map((o, j) => [0, 1, 2].map(k => {
        const u = (sparks * 1.6 + k * 0.33 + j * 0.11) % 1;
        const x = lerp(300, 730, u), y = 445 + o - 50 * Math.sin(Math.PI * u) - sparkOut * (60 + o);
        return <ellipse key={`${j}${k}`} cx={x} cy={y} rx={12} ry={4} fill={C.amber} opacity={0.75 * (1 - sparkOut)} />;
      })) : null}
      {S.on('9.60s') ? E.map((e, i) => <circle key={i} cx={e[0]} cy={e[1]} r={17} fill={C.amber} stroke={C.bg} strokeWidth={3} opacity={S.lin('9.60s', 8, i * 3)} />) : null}
      {S.on('14.72s') ? <circle cx={REF[0]} cy={REF[1]} r={17} fill={mix(C.amber, '#c8c8c8', 0.4)} stroke={C.bg} strokeWidth={3} opacity={S.lin('14.72s', 8)} /> : null}
      {S.on('s2') ? <DrawLine pts={cable} p={S.ease('s2', 12)} c={rgba(C.amber, 0.6)} w={3} /> : null}
      {S.on('s2') ? <line x1={TX0} y1={TY} x2={TX1} y2={TY} stroke="#444444" strokeWidth={2} /> : null}
      {S.on('s2') ? <path d={d} fill="none" stroke={C.amber} strokeWidth={3} /> : null}
    </Svg>
  );
  return (
    <>
      <StopTags cur={1} at="0.56s" />
      <H color={C.amber} at="0.20s">A whisper from the muscle</H>
      <ChainStrip lit={[0]} at="0.56s" draw="0.56s" />
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${OX}px ${OY}px`, transform: `scale(${zs})`, opacity: 1}}>
        <Fx w={1920} h={1080} effects={vOn ? [vibrance({amount: vib})] : []}>{scene}</Fx>
      </div>
      <div style={{opacity: 1 - push}}>
        <Lbl at="11.20s" x={600} y={290} s={30} w={700} c={C.amber}>biceps brachii</Lbl>
        <Lbl at="14.72s" x={880} y={340} s={28} w={600} c={C.text}>reference</Lbl>
        <Lbl at="9.60s" x={140} y={292} s={26} w={600} c={C.dim}>electrodes on the skin</Lbl>
        <Lbl at="24.00s" x={TX0} y={TY + 110} s={32} w={700} c={C.amber}>electromyogram (EMG)</Lbl>
        {S.on('s2') ? <Lbl at="18.64s" x={760} y={TY - 200} s={28} w={600} c={C.text} out="20.16s">tense</Lbl> : null}
        {S.on('20.16s') ? <Lbl at="20.16s" x={1360} y={TY - 120} s={28} w={600} c={C.dim}>relaxed: quiet</Lbl> : null}
      </div>
      {push > 0 ? (
        <>
          <Svg>
            <g opacity={push}>
              <path d={`M${1000},${TY - 26} l-14,0 L${986},${TY + 26} l14,0`} fill="none" stroke={C.text} strokeWidth={3} />
            </g>
            {hum > 0 ? <path d={Array.from({length: 241}, (_, i) => { const x = 100 + i * 7; return `${i ? 'L' : 'M'}${x},${(TY + Math.sin(i * 0.42) * 110 * hum).toFixed(1)}`; }).join(' ')} fill="none" stroke={C.red} strokeWidth={14} strokeOpacity={0.85} strokeLinejoin="round" /> : null}
            {plug > 0 ? <g opacity={plug} transform={`translate(1790,${TY})`}><rect x={0} y={-30} width={60} height={60} rx={10} fill={rgba(C.red, 0.25)} stroke={C.red} strokeWidth={4} /><line x1={60} y1={-14} x2={86} y2={-14} stroke={C.red} strokeWidth={6} /><line x1={60} y1={14} x2={86} y2={14} stroke={C.red} strokeWidth={6} /></g> : null}
          </Svg>
          <Lbl at="28.56s" d={10} x={900} y={TY - 210} s={32} w={700} c={C.amber}>about 1 mV</Lbl>
          <Lbl at="31.04s" d={10} x={100} y={TY + 160} s={32} w={700} c={C.red}>hum from the mains</Lbl>
          <Illus at="31.04s" x={460} y={TY + 166} />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-2 Amplify, then filter
export const F09: React.FC = () => {
  const S = useS();
  const X0 = 220, X1 = 1300, NP = 360;
  const humF = (u: number) => Math.sin(u * Math.PI * 2 * 9);
  const bEnv = (u: number) => (u > 0.4 && u < 0.72 ? Math.sin(Math.PI * (u - 0.4) / 0.32) ** 0.7 : 0);
  const bur = (i: number) => emgN('f09', i) * bEnv(i / (NP - 1));
  const tr1 = S.on('s1') ? S.lin('s1', 12) * (S.on('s3') ? 1 - S.lin('s3', 10) : 1) : 0;
  const humIn = S.on('6.24s') ? S.ease('6.24s', 14) : 0;
  const burIn = S.on('10.16s') ? S.ease('10.16s', 14) : 0;
  const flip = S.on('16.32s') ? S.ease('16.32s', 18) : 0;
  const slide = S.on('16.32s') ? S.ease('16.32s', 24, 16) : 0;
  const tall = S.on('18.64s') ? S.ease('18.64s', 20) : 0;
  const cancel = S.on('22.28s') ? S.ease('22.28s', 22) : 0;
  const ratio = S.on('25.60s') ? S.lin('25.60s', 12) * (S.on('s3') ? 1 - S.lin('s3', 10) : 1) : 0;
  const UY = 560, LY = 770;
  const amp = 46 * (1 + 1.6 * tall), hAmp = 46;
  const path = (f: (u: number, i: number) => number, y: number) => Array.from({length: NP}, (_, i) => { const u = i / (NP - 1); return `${i ? 'L' : 'M'}${(X0 + u * (X1 - X0)).toFixed(1)},${(y - f(u, i)).toFixed(1)}`; }).join(' ');
  const upY = lerp(UY, UY, 0);
  const lowY = lerp(LY, UY, slide);
  // the combined trace after cancelling: amber = (1 − cancel)·hum + burst
  const upper = path((u, i) => (1 - cancel * slide) * humIn * hAmp * humF(u) * (1 + 1.6 * tall) + burIn * amp * bur(i) * 0.9, upY);
  const lower = path(u => humIn * hAmp * humF(u) * (1 - 2 * flip) * (1 + 1.6 * tall * slide), lowY);
  // s3: the clean trace, with a slow wander and a fine fuzz (illustration)
  const s3 = S.on('s3') ? S.lin('s3', 14) : 0;
  const flatK = S.on('34.48s') ? S.ease('34.48s', 26) : 0;
  const blurK = S.on('37.84s') ? clamp01((S.f - S.at('37.84s')) / (S.at('38.88s') - S.at('37.84s'))) : 0;
  const fuzzGone = S.on('38.88s') ? S.lin('38.88s', 12) : 0;
  const blurOn = S.on('37.84s') && fuzzGone < 1;
  const SY = 450, SX0 = 220, SX1 = 1700;
  const wander = (u: number) => (1 - flatK) * 70 * Math.sin(u * Math.PI * 2 * 0.8 + 0.6);
  const sPath = (f: (u: number, i: number) => number) => Array.from({length: 500}, (_, i) => { const u = i / 499; return `${i ? 'L' : 'M'}${(SX0 + u * (SX1 - SX0)).toFixed(1)},${(SY - f(u, i)).toFixed(1)}`; }).join(' ');
  const burstP = sPath((u, i) => wander(u) + 110 * emgN('f09s', i) * (u > 0.38 && u < 0.68 ? Math.sin(Math.PI * (u - 0.38) / 0.3) ** 0.7 : 0));
  const fuzzP = sPath((u, i) => wander(u) + 9 * emgN('fz', i));
  // the frequency strip: 1 Hz … 10 kHz, log
  const FX0 = 220, FX1 = 1700, FY = 760;
  const fx = (hz: number) => FX0 + (Math.log10(hz) / 4) * (FX1 - FX0);
  const e10 = S.on('30.80s') ? S.ease('30.80s', 12) : 0, e500 = S.on('31.56s') ? S.ease('31.56s', 12) : 0;
  const fill = S.on('31.56s') ? S.ease('31.56s', 16, 8) : 0;
  const lowZ = S.on('34.48s') ? S.lin('34.48s', 10) : 0, hiZ = S.on('37.84s') ? S.lin('37.84s', 10) : 0;
  return (
    <>
      <StopTags cur={1} at={-100} />
      <H color={C.amber} at="0.20s">Amplify, then filter</H>
      <ChainStrip lit={[1, 2]} at="0.00s" />
      <In at="2.64s" x={1420} y={330} from="pop"><Tg c={C.amber} s={32}>bigger</Tg></In>
      <In at="3.92s" x={1600} y={330} from="pop"><Tg c={C.green} s={32}>cleaner</Tg></In>
      {tr1 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: tr1}}>
          <Svg>
            <line x1={X0} y1={UY} x2={X1} y2={UY} stroke={C.line} strokeWidth={2} />
            <line x1={X0} y1={LY} x2={X1} y2={LY} stroke={C.line} strokeWidth={2} opacity={1 - slide} />
            <path d={lower} fill="none" stroke={C.red} strokeWidth={4} opacity={1 - cancel} />
            <path d={upper} fill="none" stroke={mix(C.red, C.amber, Math.max(burIn * 0.0, cancel))} strokeWidth={4} />
            {burIn > 0 ? <path d={path((u, i) => (1 - cancel * slide) * humIn * hAmp * humF(u) * (1 + 1.6 * tall) + burIn * amp * bur(i) * 0.9, upY)} fill="none" stroke={C.amber} strokeWidth={4} opacity={burIn} strokeDasharray="0" clipPath="url(#burstclip)" /> : null}
            <defs><clipPath id="burstclip"><rect x={X0 + 0.4 * (X1 - X0)} y={0} width={0.32 * (X1 - X0)} height={1080} /></clipPath></defs>
            {ratio > 0 ? (
              <g opacity={ratio}>
                <line x1={1400} y1={UY - 170} x2={1400} y2={UY + 170} stroke={C.amber} strokeWidth={14} strokeLinecap="round" />
                <line x1={1450} y1={UY - 1} x2={1450} y2={UY + 1} stroke={C.red} strokeWidth={14} strokeLinecap="round" />
              </g>
            ) : null}
          </Svg>
          <Lbl at="6.24s" x={X1 + 30} y={UY - 20} s={26} w={600} c={C.red} out="16.32s">hum</Lbl>
          <Lbl at="6.24s" x={X1 + 30} y={LY - 20} s={26} w={600} c={C.red} out="16.32s">hum</Lbl>
          <Lbl at="10.16s" x={X0 + 0.45 * (X1 - X0)} y={UY - 130} s={28} w={700} c={C.amber} out="16.32s">over the muscle</Lbl>
          <Lbl at="16.32s" x={X0} y={LY + 70} s={30} w={700} c={C.red} out="22.28s">minus</Lbl>
          <Lbl at="18.64s" x={X1 + 30} y={UY - 160} s={40} w={800} c={C.amber}>× 100</Lbl>
          <Illus at="4.96s" x={X0} y={960} />
          {ratio > 0 ? <div style={{position: 'absolute', left: 1500, top: UY - 60, width: 340, opacity: ratio, ...txt(28, 600, C.text), whiteSpace: 'normal'}}>common hum rejected about <span style={{color: C.red, fontWeight: 800}}>300,000</span> times over</div> : null}
        </div>
      ) : null}
      {s3 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: s3}}>
          <Fx w={1920} h={1080} effects={blurOn ? [blur({radius: Math.max(0, Math.min(100, Math.round(12 * blurK)))})] : []}>
            <Svg><path d={fuzzP} fill="none" stroke={C.amber} strokeWidth={2} opacity={0.9 * (1 - fuzzGone)} /></Svg>
          </Fx>
          <Svg>
            <path d={burstP} fill="none" stroke={C.amber} strokeWidth={4} />
            <line x1={FX0} y1={FY} x2={FX1} y2={FY} stroke={C.slate} strokeWidth={3} />
            {[1, 10, 100, 1000, 10000].map(h => <g key={h}><line x1={fx(h)} y1={FY - 10} x2={fx(h)} y2={FY + 10} stroke={C.dim} strokeWidth={3} /><text x={fx(h)} y={FY + 44} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26}>{h >= 1000 ? `${h / 1000} kHz` : `${h} Hz`}</text></g>)}
            {fill > 0 ? <rect x={fx(10)} y={FY - 60} width={(fx(500) - fx(10)) * fill} height={50} rx={6} fill={rgba(C.green, 0.4)} /> : null}
            {e10 > 0 ? <line x1={fx(10)} y1={FY - 70 - (1 - e10) * 60} x2={fx(10)} y2={FY} stroke={C.green} strokeWidth={6} opacity={e10} /> : null}
            {e500 > 0 ? <line x1={fx(500)} y1={FY - 70 - (1 - e500) * 60} x2={fx(500)} y2={FY} stroke={C.green} strokeWidth={6} opacity={e500} /> : null}
            {lowZ > 0 ? <rect x={FX0} y={FY - 60} width={fx(10) - FX0 - 6} height={50} rx={6} fill={rgba(C.red, 0.3 * lowZ)} /> : null}
            {hiZ > 0 ? <rect x={fx(500) + 6} y={FY - 60} width={FX1 - fx(500) - 6} height={50} rx={6} fill={rgba(C.red, 0.3 * hiZ)} /> : null}
          </Svg>
          <Lbl at="31.56s" d={8} x={(fx(10) + fx(500)) / 2} width={500} center y={FY - 108} s={30} w={800} c={C.green}>10–500 Hz kept</Lbl>
          <Lbl at="34.48s" x={(FX0 + fx(10)) / 2} width={300} center y={FY + 70} s={30} w={700} c={C.red}>slow drift</Lbl>
          <Lbl at="37.84s" x={(fx(500) + FX1) / 2} width={300} center y={FY + 70} s={30} w={700} c={C.red}>hiss</Lbl>
          <Illus at="s3" x={SX0} y={310} />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-3 Into numbers
const LUT_N = 65, BANDS = 16;
const bandCol = (k: number): [number, number, number] => {
  const a = [0.1, 0.07, 0.03], b = [1, 0.749, 0.369];
  const t = (k + 0.5) / BANDS, d = k % 2 ? 0.78 : 1; // alternate bands a little darker so each band reads flat and separate
  return [lerp(a[0], b[0], t) * d, lerp(a[1], b[1], t) * d, lerp(a[2], b[2], t) * d];
};
/** A 3D cube that reads only red: the bar's height (0 … 1 in red) mapped to one of 16 flat amber bands. */
const BAND_CUBE = (() => {
  const rows: string[] = ['TITLE "16 bands"', `LUT_3D_SIZE ${LUT_N}`];
  const line: string[] = [];
  for (let i = 0; i < LUT_N; i++) { const k = Math.min(BANDS - 1, Math.floor((i / (LUT_N - 1)) * BANDS + 1e-6)); line.push(bandCol(k).map(v => v.toFixed(3)).join(' ')); }
  for (let b = 0; b < LUT_N; b++) for (let g = 0; g < LUT_N; g++) rows.push(...line);
  return rows.join('\n');
})();
export const F10: React.FC = () => {
  const S = useS();
  const X0 = 160, X1 = 1000, YB = 820, YT = 360; // the curve's box: value 0 at YB, 1 at YT
  const v = (u: number) => 0.5 + 0.34 * Math.sin(Math.PI * 2 * 1.15 * u + 0.5) + 0.07 * Math.sin(Math.PI * 2 * 3.3 * u);
  const yv = (val: number) => lerp(YB, YT, val);
  const curve = Array.from({length: 200}, (_, i) => { const u = i / 199; return `${i ? 'L' : 'M'}${(X0 + u * (X1 - X0)).toFixed(1)},${yv(v(u)).toFixed(1)}`; }).join(' ');
  const cIn = S.on('2.16s') ? S.ease('2.16s', 20) : 0;
  const ND = 21;
  const dots = Array.from({length: ND}, (_, k) => (k + 0.5) / ND);
  const strobe0 = S.at('7.36s'), per = 5;
  const nDots = S.on('7.36s') ? Math.min(ND, Math.floor((S.f - strobe0) / per) + 1) : 0;
  const since = S.on('7.36s') && nDots < ND ? (S.f - strobe0) % per : 99;
  const flashO = since < 3 ? 0.18 * (1 - since / 3) : 0;
  const dimmed = S.on('7.36s') && !S.on('s2', 20) ? 0.55 : 0;
  const curveO = !S.on('7.36s') ? 1 : S.on('10.72s') ? 1 - S.lin('10.72s', 12) : nDots < ND ? 0.25 + 0.75 * Math.max(0, 1 - since / 4) : 0.3;
  // the picked dot: the one nearest 620/1023
  let pick = 0; dots.forEach((u, k) => { if (Math.abs(v(u) - 0.606) < Math.abs(v(dots[pick]) - 0.606)) pick = k; });
  const pu = dots[pick], pv = v(pu), px = X0 + pu * (X1 - X0);
  const s2 = S.on('s2') ? 1 : 0;
  const s3o = S.on('s3') ? S.lin('s3', 12) : 0;
  const oldO = 1 - s3o;
  const lamps = S.on('13.00s') ? S.ease('13.00s', 14) : 0;
  const bits = '1001101100';
  const bitOn = S.on('14.64s') ? S.lin('14.64s', 14) : 0;
  // the voltage bar and its lookup (lut window 16.16 … 20.40 s)
  const BX = 1100, BW = 90;
  const bar = S.on('16.16s') ? S.lin('16.16s', 10) : 0;
  const grade = S.on('16.16s') ? S.ease('16.16s', 14) * (S.on('20.00s') ? 1 - S.lin('20.00s', 12) : 1) : 0;
  const lutOn = S.on('16.16s') && !S.on('20.40s');
  const snap = S.on('18.08s') ? S.ease('18.08s', 10) * (S.on('20.00s') ? 1 - S.lin('20.00s', 12) : 1) : 0;
  const band = Math.floor(pv * BANDS);
  const snapV = lerp(pv, (band + 0.5) / BANDS, snap);
  const slotVals = dots.slice(0, 8).map(u => Math.round(v(u) * 1023));
  const drop = S.on('10.72s') ? S.ease('10.72s', 20) : 0;
  // s3: dots per wiggle at 500 Hz
  const WX0 = 220, WX1 = 1500, WY = 600, WA = 170, CYC = 3;
  const wav = (u: number) => WY - WA * Math.sin(Math.PI * 2 * CYC * u);
  const wave = S.on('21.28s') ? S.ease('21.28s', 40) : 0;
  const two = S.on('25.20s') ? S.lin('25.20s', 10) : 0;
  const fillK = S.on('33.60s') ? S.ease('33.60s', 30) : 0;
  const perCyc = 8200 / 500;
  const many = Array.from({length: Math.floor(CYC * perCyc) + 1}, (_, k) => k / (CYC * perCyc));
  const barGrad = <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: 'linear-gradient(0deg, rgb(0,0,0), rgb(255,191,94))'}} />;
  return (
    <>
      <StopTags cur={1} at={-100} />
      <H color={C.blue} at="0.20s">Into numbers</H>
      <ChainStrip lit={[3]} at="0.24s" />
      {oldO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: oldO}}>
          {dimmed > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: rgba('#000000', dimmed * 0.5)}} /> : null}
          {flashO > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: rgba('#ffffff', flashO)}} /> : null}
          <Svg>
            <line x1={X0} y1={YB} x2={X1} y2={YB} stroke={C.line} strokeWidth={2} opacity={cIn} />
            {cIn > 0 ? <path d={curve} fill="none" stroke={C.amber} strokeWidth={5} opacity={cIn * curveO} strokeDasharray="2400" strokeDashoffset={2400 * (1 - cIn)} /> : null}
            {dots.slice(0, nDots).map((u, k) => {
              const yy = k === pick ? yv(s2 ? snapV : v(u)) : yv(v(u));
              const dimK = s2 && k !== pick ? 0.35 : 1;
              return <circle key={k} cx={X0 + u * (X1 - X0)} cy={yy} r={k === pick && s2 ? 13 : 10} fill={C.blue} opacity={dimK} />;
            })}
            {S.on('11.92s') ? <circle cx={px} cy={yv(snapV)} r={26} fill="none" stroke={C.text} strokeWidth={4} opacity={S.lin('11.92s', 8)} /> : null}
            {lamps > 0 ? <line x1={px} y1={yv(snapV) + 28} x2={px} y2={880} stroke={C.text} strokeWidth={2} strokeDasharray="5 6" opacity={lamps} /> : null}
            {snap > 0 ? <line x1={px + 28} y1={yv(snapV)} x2={BX} y2={yv(snapV)} stroke={C.text} strokeWidth={2} strokeDasharray="6 6" opacity={snap} /> : null}
          </Svg>
          {lamps > 0 ? (
            <div style={{position: 'absolute', left: Math.min(px - 260, 560), top: 890, display: 'flex', alignItems: 'center', gap: 10, opacity: lamps}}>
              {bits.split('').map((b, i) => { const on = b === '1' ? clamp01(bitOn * 12 - i) : 0; return <div key={i} style={{width: 40, height: 40, borderRadius: 20, background: mix('#262b35', C.amber, on), border: `3px solid ${rgba(C.amber, 0.7)}`, boxShadow: on > 0.5 ? `0 0 14px ${rgba(C.amber, 0.7)}` : undefined}} />; })}
              <div style={{...txt(34, 700, C.text, true), marginLeft: 10, opacity: bitOn}}>{bits} = 620</div>
            </div>
          ) : null}
          {lamps > 0 ? <Illus at="14.64s" x={Math.min(px - 260, 560)} y={950} t="for example" /> : null}
          {bar > 0 ? (
            <div style={{position: 'absolute', left: BX, top: YT, width: BW, height: YB - YT, opacity: bar}}>
              {barGrad}
              {lutOn ? (
                <div style={{position: 'absolute', inset: 0, opacity: grade}}>
                  <Fx w={BW} h={YB - YT} effects={[lut({content: BAND_CUBE})]}>{barGrad}</Fx>
                </div>
              ) : null}
            </div>
          ) : null}
          {bar > 0 ? <div style={{position: 'absolute', left: BX + BW + 20, top: YT - 6, opacity: bar, ...txt(24, 600, C.dim)}}>highest voltage</div> : null}
          {bar > 0 ? <div style={{position: 'absolute', left: BX + BW + 20, top: YB - 26, opacity: bar, ...txt(24, 600, C.dim)}}>lowest voltage</div> : null}
          {grade > 0 ? <div style={{position: 'absolute', left: BX + BW + 20, top: (YT + YB) / 2 + 60, opacity: grade, ...txt(24, 600, C.amber), fontStyle: 'italic'}}>16 bands shown;<br />the converter has 1,024</div> : null}
          {snap > 0 ? <div style={{position: 'absolute', left: BX + BW + 20, top: yv(snapV) - 20, opacity: snap, ...txt(28, 800, C.text)}}>level 620 of 0 … 1023</div> : null}
          {/* the chip and its number slots */}
          <In at="3.84s" x={1520} y={330} w={300} from="left">
            <div style={{boxSizing: 'border-box', width: 300, padding: 16, borderRadius: 18, background: rgba(C.blue, 0.12), border: `3px solid ${C.blue}`}}>
              <div style={{...txt(26, 700, C.blue), marginBottom: 10}}>microcontroller</div>
              {slotVals.map((n, i) => (
                <div key={i} style={{height: 50, marginBottom: 8, borderRadius: 8, background: '#14171c', border: `2px solid ${rgba(C.blue, 0.4)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text, true), opacity: 1}}>
                  <span style={{opacity: clamp01(drop * 8 - i), transform: `translateY(${(1 - clamp01(drop * 8 - i)) * -20}px)`}}>{n}</span>
                </div>
              ))}
            </div>
          </In>
          <Lbl at="8.40s" x={X0} y={300} s={32} w={800} c={C.blue}>8,200 samples a second</Lbl>
          <Illus at="7.36s" x={X1 - 230} y={300} t="slowed: illustration" />
        </div>
      ) : null}
      {s3o > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: s3o}}>
          <Svg>
            <line x1={WX0} y1={WY} x2={WX1} y2={WY} stroke={C.line} strokeWidth={2} />
            {wave > 0 ? <path d={Array.from({length: 300}, (_, i) => { const u = i / 299; return `${i ? 'L' : 'M'}${(WX0 + u * (WX1 - WX0)).toFixed(1)},${wav(u).toFixed(1)}`; }).join(' ')} fill="none" stroke={C.amber} strokeWidth={5} opacity={wave * (1 - 0.6 * two * (1 - fillK))} strokeDasharray="3000" strokeDashoffset={3000 * (1 - wave)} /> : null}
            {two > 0 ? Array.from({length: 2 * CYC}, (_, k) => { const u = (k + 0.5) / (2 * CYC); return <circle key={k} cx={WX0 + u * (WX1 - WX0)} cy={wav(u)} r={12} fill={C.blue} opacity={two} />; }) : null}
            {fillK > 0 ? many.map((u, k) => <circle key={'m' + k} cx={WX0 + u * (WX1 - WX0)} cy={wav(u)} r={7} fill={C.blue} opacity={clamp01(fillK * many.length / 6 - k / 6)} />) : null}
            {fillK > 0 ? <path d={polyD(many.map(u => [WX0 + u * (WX1 - WX0), wav(u)] as P))} fill="none" stroke={C.blue} strokeWidth={3} opacity={clamp01(fillK * 2 - 1)} /> : null}
          </Svg>
          <Lbl at="22.80s" x={WX0} y={340} s={32} w={700} c={C.amber}>500 Hz: the fastest wiggle the filter keeps</Lbl>
          <Lbl at="25.20s" x={WX0} y={WY + WA + 40} s={30} w={700} c={C.blue}>2 per wiggle: more than this</Lbl>
          <Lbl at="31.36s" x={WX0 + 560} y={WY + WA + 40} s={30} w={700} c={C.text}>2 × 500 = 1,000: more than 1,000 a second</Lbl>
          <Lbl at="33.60s" x={WX0} y={WY + WA + 100} s={30} w={700} c={C.blue} mono>8,200 ÷ 500 ≈ 16 per wiggle</Lbl>
          {S.on('35.28s') ? <div style={{position: 'absolute', left: WX1 + 60, top: WY - 70, opacity: S.lin('35.28s', 8), transform: `scale(${0.7 + 0.3 * S.sp('35.28s')})`, ...txt(120, 800, C.green)}}>✓</div> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-4 Squeeze a window to one number
export const F11: React.FC = () => {
  const S = useS();
  const t = tOf(S);
  const X0 = 160, X1 = 1760, TY = 500, NS = 640;
  // the signal in the trace: relaxed, then tense, then relaxed (sample index → amplitude)
  const envU = (u: number) => 0.08 + 0.92 * (u > 0.36 && u < 0.78 ? Math.sin(Math.PI * (u - 0.36) / 0.42) ** 0.5 : 0);
  const scroll = S.on('0.24s') ? (S.on('s1') ? 0 : (1 - clamp01((t - 0.24) / (9.36 - 0.24))) * 900) : 900;
  const trO = S.on('0.24s') ? S.lin('0.24s', 10) : 0;
  const samp = (i: number) => emgN('f11', i) * envU(i / (NS - 1));
  const traceD = Array.from({length: NS}, (_, i) => { const u = i / (NS - 1); return `${i ? 'L' : 'M'}${(X0 + u * (X1 - X0) + scroll).toFixed(1)},${(TY - samp(i) * 90).toFixed(1)}`; }).join(' ');
  // the bracket on one window
  const WA = 0.5, WB = 0.54; // window as fraction of the trace (tense part)
  const wx0 = X0 + WA * (X1 - X0), wx1 = X0 + WB * (X1 - X0);
  const brk = S.on('10.88s') ? S.ease('10.88s', 12) : 0;
  // zoom panel: 410 bars
  const ZX0 = 260, ZX1 = 1660, ZY = 880, ZH = 140;
  const zo = S.on('17.20s') ? S.ease('17.20s', 18) * (S.on('s3') ? 1 - S.lin('s3', 12) : 1) : 0;
  const vals = Array.from({length: 410}, (_, i) => emgN('f11z', i) * (0.75 + 0.25 * Math.sin(i / 40)));
  const fold = S.on('19.40s') ? S.ease('19.40s', 22) : 0;
  const flashK = S.on('20.88s') ? Math.sin(Math.PI * S.lin('20.88s', 12)) : 0;
  const pour = S.on('22.88s') ? S.ease('22.88s', 30) : 0;
  const root = S.on('24.32s') ? S.ease('24.32s', 22) : 0;
  const stand = S.on('29.52s') ? S.ease('29.52s', 22) : 0;
  const mean = vals.reduce((a, b) => a + b * b, 0) / vals.length;
  const rms = Math.sqrt(mean);
  const bw = (ZX1 - ZX0) / 410;
  // s3: one bar per window along the trace
  const NW = 32;
  const step = S.on('30.80s') ? clamp01((S.f - S.at('30.80s')) / 80) : 0;
  const nB = Math.floor(step * NW + (step > 0 ? 1 : 0));
  const winRms = (w: number) => { let s = 0, n = 0; for (let i = Math.floor(w / NW * NS); i < Math.floor((w + 1) / NW * NS); i++) { s += samp(i) ** 2; n++; } return Math.sqrt(s / Math.max(1, n)); };
  const BY = 930, BH = 260;
  const env = S.on('33.68s') ? S.ease('33.68s', 24) : 0;
  return (
    <>
      <StopTags cur={1} at={-100} />
      <H color={C.blue} at="0.20s">Squeeze a window to one number</H>
      <ChainStrip lit={[4]} at="0.00s" />
      <Svg>
        <defs><clipPath id="trclip"><rect x={X0 - 10} y={300} width={X1 - X0 + 20} height={400} /></clipPath></defs>
        <line x1={X0} y1={TY} x2={X1} y2={TY} stroke={C.line} strokeWidth={2} opacity={trO} />
        <path d={traceD} fill="none" stroke={C.amber} strokeWidth={2.5} opacity={trO * (zo > 0 ? 1 - 0.5 * zo : 1)} clipPath="url(#trclip)" />
        {brk > 0 && step === 0 ? <g opacity={brk}><path d={`M${wx0},${TY - 150} l0,-14 L${wx1},${TY - 164} l0,14 M${wx0},${TY + 150} l0,14 L${wx1},${TY + 164} l0,-14`} fill="none" stroke={C.blue} strokeWidth={5} /><rect x={wx0} y={TY - 150} width={wx1 - wx0} height={300} fill={rgba(C.blue, 0.1)} /></g> : null}
        {zo > 0 ? <g opacity={zo}>
          <path d={`M${wx0},${TY + 166} L${ZX0},${ZY - ZH - 20} M${wx1},${TY + 166} L${ZX1},${ZY - ZH - 20}`} stroke={rgba(C.blue, 0.4)} strokeWidth={2} />
          <line x1={ZX0} y1={ZY} x2={ZX1} y2={ZY} stroke={C.line} strokeWidth={2} />
          {(() => {
            // bars: fold (|x|), square, pour to the mean, root to one bar
            const lvl = mean * ZH * 1.0;
            if (root > 0) {
              const w = lerp(ZX1 - ZX0, 70, root), hgt = lerp(lvl, rms * ZH, root);
              const cx = lerp((ZX0 + ZX1) / 2, wx0 + (wx1 - wx0) / 2, stand), by = lerp(ZY, TY + 150, stand);
              return <rect x={cx - w / 2} y={by - hgt * (1 - 0 * stand)} width={w} height={hgt} rx={4} fill={C.blue} />;
            }
            return vals.map((x, i) => {
              const a = x * ZH * 0.95;
              const sq = Math.abs(x) * lerp(1, Math.abs(x), fold) * ZH * 0.95;
              const sgn = x < 0 ? lerp(-1, 1, fold) : 1;
              const h0 = x < 0 ? Math.abs(a) * Math.abs(sgn) : sq;
              let h = fold > 0 ? sq * Math.abs(sgn) : Math.abs(a);
              void h0;
              const up = fold > 0 ? sgn >= 0 : x >= 0;
              h = lerp(h, lvl, pour);
              const flashC = x < 0 && flashK > 0 ? mix(C.amber, '#ffffff', flashK) : C.amber;
              return <rect key={i} x={ZX0 + i * bw} y={up || pour > 0 ? ZY - h : ZY} width={Math.max(1, bw - 0.6)} height={Math.max(0.5, h)} fill={pour > 0.6 ? mix(C.amber, C.blue, (pour - 0.6) / 0.4) : flashC} />;
            });
          })()}
        </g> : null}
        {nB > 0 ? (
          <g>
            <line x1={X0} y1={BY} x2={X1} y2={BY} stroke={C.line} strokeWidth={2} />
            {Array.from({length: nB}, (_, w) => { const x = X0 + (w + 0.5) / NW * (X1 - X0); const h = winRms(w) * BH * 1.6; return <rect key={w} x={x - 18} y={BY - h} width={36} height={h} rx={4} fill={C.blue} opacity={0.9} />; })}
            {step < 1 ? (() => { const w = Math.min(NW - 1, nB - 1); const a = X0 + w / NW * (X1 - X0), b = X0 + (w + 1) / NW * (X1 - X0); return <path d={`M${a},${TY - 150} l0,-14 L${b},${TY - 164} l0,14 M${a},${TY + 150} l0,14 L${b},${TY + 164} l0,-14`} fill="none" stroke={C.blue} strokeWidth={5} />; })() : null}
            {env > 0 ? <DrawLine pts={Array.from({length: NW}, (_, w) => [X0 + (w + 0.5) / NW * (X1 - X0), BY - winRms(w) * BH * 1.6 - 6] as P)} p={env} c={C.text} w={5} /> : null}
          </g>
        ) : null}
      </Svg>
      <Lbl at="6.16s" x={1180} y={300} s={30} w={700} c={C.text} out="s1">how hard is the muscle working?</Lbl>
      {step === 0 ? <Lbl at="10.88s" x={wx0 - 20} y={TY - 214} s={30} w={800} c={C.blue}>50 ms</Lbl> : null}
      {S.on('13.52s') && !S.on('s3') ? (
        <div style={{position: 'absolute', left: 1080, top: 300, display: 'flex', gap: 12, ...txt(34, 700, C.text, true), opacity: 1 - (S.on('s3') ? 1 : 0)}}>
          {['0.05 s', '×', '8,200', '=', '410 samples'].map((p, i) => <span key={i} style={{opacity: S.lin('13.52s', 8, i * 7), color: i === 4 ? C.blue : C.text}}>{p}</span>)}
        </div>
      ) : null}
      {zo > 0 && root === 0 ? <Lbl at="17.20s" x={ZX0} y={ZY + 14} s={26} w={600} c={C.dim}>410 samples, one bar each</Lbl> : null}
      {fold > 0 && pour < 1 ? <Lbl at="19.40s" x={ZX1 - 380} y={ZY + 14} s={26} w={700} c={C.amber}>square each one</Lbl> : null}
      {fold > 0 ? <Illus at="19.40s" x={ZX1 - 140} y={ZY - ZH - 60} t="sketch" /> : null}
      {pour > 0 && root === 0 ? <Lbl at="22.88s" x={ZX0} y={ZY + 14} s={28} w={700} c={C.text}>average</Lbl> : null}
      {root > 0 && zo > 0 ? <Lbl at="24.32s" x={ZX0} y={ZY + 14} s={28} w={700} c={C.blue}>square root: one number</Lbl> : null}
      {zo > 0 ? <Lbl at="27.20s" x={ZX1 - 420} y={ZY + 14} s={32} w={700} c={C.blue} mono>RMS = √(mean of x²)</Lbl> : null}
      <Lbl at="33.68s" x={X1 - 180} y={636} s={28} w={700} c={C.text}>envelope</Lbl>
      <Lbl at="34.72s" x={X0 + 40} y={BY - 90} s={30} w={700} c={C.dim}>relaxed</Lbl>
      <Lbl at="36.20s" x={X0 + 0.27 * (X1 - X0)} y={636} s={30} w={700} c={C.blue}>tense →</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S2-5 Deciding: a state machine
export const F12: React.FC = () => {
  const S = useS();
  const t = tOf(S);
  const RC: P = [600, 610], RR = 210;
  const ST = [{n: 'open', k: '4.80s', p: [RC[0], RC[1] - RR] as P}, {n: 'intent\ndetected', k: '5.76s', p: [RC[0] + RR, RC[1]] as P}, {n: 'closing', k: '7.04s', p: [RC[0], RC[1] + RR] as P}, {n: 'holding', k: '8.08s', p: [RC[0] - RR, RC[1]] as P}];
  const SR = 92;
  // token state over time
  let st = 0, hop = 1;
  const hops: [string, number][] = [['12.40s', 1], ['19.52s', 2], ['21.92s', 3], ['25.52s', 0]];
  let from = 0;
  hops.forEach(([k, n]) => { if (S.on(k)) { from = st; st = n; hop = S.ease(k, 14); } });
  const tp = (a: number, b: number, u: number): P => { const A = ST[a].p, B = ST[b].p; const ang0 = Math.atan2(A[1] - RC[1], A[0] - RC[0]); let ang1 = Math.atan2(B[1] - RC[1], B[0] - RC[0]); if (ang1 < ang0) ang1 += 2 * Math.PI; const an = lerp(ang0, ang1, u); return [RC[0] + RR * Math.cos(an), RC[1] + RR * Math.sin(an)]; };
  const tok = hop < 1 ? tp(from, st, hop) : ST[st].p;
  const arrowsIn = S.on('9.60s') ? 1 : 0;
  const ALab = [{k: '12.40s', t: 'RMS above threshold', x: 760, y: 360}, {k: '19.52s', t: 'stays above', x: 800, y: 810}, {k: '21.92s', t: 'fingers touch', x: 150, y: 810}, {k: '25.52s', t: 'muscle relaxes', x: 130, y: 360}];
  // the envelope panel (right)
  const EX0 = 1050, EX1 = 1800, EY = 640, EH = 260, TH = 0.42;
  const tA = 9.2, tB = 26.9;
  const envT = (tt: number) => 0.12 + 0.03 * Math.sin(tt * 5) + 0.58 * clamp01((tt - 12.15) / 0.4) * (1 - clamp01((tt - 24.3) / 0.35)) + (tt > 12.5 && tt < 24.3 ? 0.04 * Math.sin(tt * 3) : 0);
  const ex = (tt: number) => lerp(EX0, EX1, (tt - tA) / (tB - tA));
  const envD = Array.from({length: 200}, (_, i) => { const tt = lerp(tA, tB, i / 199); return `${i ? 'L' : 'M'}${ex(tt).toFixed(1)},${(EY - envT(tt) * EH).toFixed(1)}`; }).join(' ');
  const panel = S.on('s2') ? S.lin('s2', 12) * (S.on('s3') ? 1 - S.lin('s3', 12) : 1) : 0;
  const ph = Math.max(tA, Math.min(tB, t));
  const timer = S.on('16.16s') ? clamp01((t - 16.16) / (19.52 - 16.16)) : 0;
  const curl = S.on('19.52s') ? S.ease('19.52s', 40) * (S.on('25.52s') ? 1 - S.ease('25.52s', 20) : 1) : 0;
  // s3: the model card and the chip
  const s3 = S.on('s3') ? 1 : 0;
  const CHX = 1500, CHY = 600, CHW = 300, CHH = 220;
  const card = S.on('27.44s') ? S.ease('27.44s', 30) : 0;
  const cardBack = S.on('29.40s') ? S.ease('29.40s', 20) : 0;
  const shrink = S.on('30.96s') ? S.ease('30.96s', 26) : 0;
  const ringT = `translate(${lerp(0, CHX - RC[0], shrink)}px, ${lerp(0, CHY - RC[1], shrink)}px) scale(${lerp(1, 0.32, shrink)})`;
  return (
    <>
      <StopTags cur={1} at={-100} />
      <H color={C.blue} at="0.20s">Deciding: a state machine</H>
      <ChainStrip lit={[5]} at="0.64s" />
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${RC[0]}px ${RC[1]}px`, transform: ringT}}>
        <Svg>
          {arrowsIn ? [0, 1, 2, 3].map(i => {
            const a0 = -Math.PI / 2 + i * Math.PI / 2 + 0.5, a1 = a0 + Math.PI / 2 - 1.0;
            const p = S.ease('9.60s', 14, i * 4);
            const am = lerp(a0, a1, p);
            const lit = S.on(ALab[i].k) ? 1 - 0.6 * S.lin(ALab[i].k, 40, 20) : 0;
            const R2 = RR + 0;
            return <g key={i}><path d={`M${RC[0] + R2 * Math.cos(a0)},${RC[1] + R2 * Math.sin(a0)} A${R2},${R2} 0 0 1 ${RC[0] + R2 * Math.cos(am)},${RC[1] + R2 * Math.sin(am)}`} fill="none" stroke={mix(C.slate, C.blue, lit)} strokeWidth={5} />{p > 0.9 ? <polygon points="0,0 -22,-11 -22,11" fill={mix(C.slate, C.blue, lit)} transform={`translate(${RC[0] + R2 * Math.cos(a1)},${RC[1] + R2 * Math.sin(a1)}) rotate(${(a1 * 180 / Math.PI) + 90})`} /> : null}</g>;
          }) : null}
          {ST.map((s, i) => S.on(s.k) ? (
            <g key={i} opacity={S.lin(s.k, 8)}>
              <circle cx={s.p[0]} cy={s.p[1]} r={SR} fill={st === i && S.on('4.80s') ? rgba(C.blue, 0.25) : '#1f232b'} stroke={st === i ? C.blue : C.slate} strokeWidth={4} />
              {s.n.split('\n').map((l, j, arr) => <text key={j} x={s.p[0]} y={s.p[1] + 10 + (j - (arr.length - 1) / 2) * 34} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={30}>{l}</text>)}
            </g>
          ) : null)}
          {S.on('4.80s') ? <circle cx={tok[0] + 64} cy={tok[1] - 64} r={20} fill={C.blue} stroke={C.text} strokeWidth={3} /> : null}
          {timer > 0 && timer < 1 && st === 1 ? <path d={`M${ST[1].p[0]},${ST[1].p[1] - SR - 18} A${SR + 18},${SR + 18} 0 ${timer > 0.5 ? 1 : 0} 1 ${ST[1].p[0] + (SR + 18) * Math.sin(timer * 2 * Math.PI * 0.999)},${ST[1].p[1] - (SR + 18) * Math.cos(timer * 2 * Math.PI * 0.999)}`} fill="none" stroke={C.amber} strokeWidth={7} strokeLinecap="round" /> : null}
        </Svg>
        {ALab.map((a, i) => S.on(a.k) && shrink === 0 ? <div key={i} style={{position: 'absolute', left: a.x, top: a.y, opacity: S.lin(a.k, 8), ...txt(28, 700, C.blue)}}>{a.t}</div> : null)}
      </div>
      {panel > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: panel}}>
          <Svg>
            <line x1={EX0} y1={EY} x2={EX1} y2={EY} stroke={C.line} strokeWidth={2} />
            <line x1={EX0} y1={EY - TH * EH} x2={EX1} y2={EY - TH * EH} stroke={C.red} strokeWidth={3} strokeDasharray="12 10" />
            <path d={envD} fill="none" stroke={C.blue} strokeWidth={5} />
            <line x1={ex(ph)} y1={EY - EH - 30} x2={ex(ph)} y2={EY + 10} stroke={C.text} strokeWidth={3} />
            <circle cx={ex(ph)} cy={EY - envT(ph) * EH} r={10} fill={C.text} />
            <ProHand x={1260} y={850} close={curl * 0.75} s={0.6} />
            {S.on('21.92s') && curl > 0.3 ? <path d="M1385,860 l10,12 l22,-26" fill="none" stroke={C.green} strokeWidth={6} strokeLinecap="round" opacity={S.lin('21.92s', 8)} /> : null}
          </Svg>
          <div style={{position: 'absolute', left: EX0, top: EY - EH - 76, ...txt(28, 700, C.blue)}}>RMS envelope</div>
          <div style={{position: 'absolute', left: EX1 - 160, top: EY - TH * EH - 44, ...txt(24, 600, C.red)}}>threshold</div>
        </div>
      ) : null}
      {s3 ? (
        <>
          <Svg>
            <rect x={CHX - CHW / 2} y={CHY - CHH / 2} width={CHW} height={CHH} rx={16} fill="none" stroke={C.blue} strokeWidth={4} strokeDasharray="12 8" opacity={S.lin('s3', 12)} />
            {Array.from({length: 6}, (_, k) => <g key={k} opacity={S.lin('s3', 12)}><line x1={CHX - CHW / 2 + 30 + k * 48} y1={CHY - CHH / 2} x2={CHX - CHW / 2 + 30 + k * 48} y2={CHY - CHH / 2 - 16} stroke={C.blue} strokeWidth={4} /><line x1={CHX - CHW / 2 + 30 + k * 48} y1={CHY + CHH / 2} x2={CHX - CHW / 2 + 30 + k * 48} y2={CHY + CHH / 2 + 16} stroke={C.blue} strokeWidth={4} /></g>)}
            {card > 0 && cardBack < 1 ? (
              <g transform={`translate(${lerp(1300, 1380, card) - cardBack * 400},${lerp(300, 380, card)})`} opacity={card * (1 - cardBack)}>
                <rect x={0} y={0} width={560} height={480} rx={18} fill="#262b35" stroke={card > 0.9 ? C.red : PAPER} strokeWidth={4} />
                {Array.from({length: 9}, (_, k) => <rect key={k} x={30} y={60 + k * 44} width={500} height={28} rx={6} fill={rgba(PAPER, 0.15 + 0.05 * (k % 3))} />)}
                <text x={30} y={42} fill={PAPER} fontFamily={FONT} fontWeight={700} fontSize={28}>machine-learning model</text>
              </g>
            ) : null}
          </Svg>
          <Lbl at="s3" x={CHX - CHW / 2} y={CHY + CHH / 2 + 30} s={26} w={600} c={C.blue}>a small chip</Lbl>
          {card > 0 && cardBack < 1 ? <Illus at="27.44s" x={1380} y={890} /> : null}
          {card > 0.9 && cardBack < 1 ? <Lbl at="28.40s" x={1100} y={300} s={30} w={700} c={C.red}>doesn't fit</Lbl> : null}
          <In at="31.72s" x={1360} y={850} from="pop"><Tg c={C.green} s={30}>predictable</Tg></In>
          <In at="33.76s" x={1580} y={850} from="pop"><Tg c={C.green} s={30}>real time</Tg></In>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-6 Faster than a hand
export const F13: React.FC = () => {
  const S = useS();
  const t = tOf(S);
  const LX0 = 360, LX1 = 1720, L1 = 420, L2 = 520; // lanes
  const sx = (s: number) => lerp(LX0, LX1, s / 0.4);
  const lanes = S.on('s1') ? S.lin('s1', 12) : 0;
  const go = S.on('2.80s');
  const proT = go ? Math.min(0.25, 0.25 * clamp01((t - 2.80) / (5.28 - 2.80))) : 0;
  const humT = go ? Math.min(0.3, 0.3 * clamp01((t - 2.80) / (8.40 - 2.80))) : 0;
  const gap = S.on('11.52s') ? S.lin('11.52s', 10) : 0;
  const glove = S.on('16.88s') ? S.lin('16.88s', 12) : 0;
  const rise = S.on('20.64s') ? S.ease('20.64s', 24) : 0;
  const fin = S.on('21.92s') ? Math.sin(Math.PI * S.lin('21.92s', 14)) : 0;
  const GX = 300, GY = 690;
  const dots: P[] = [[GX + 40, GY + 50], [GX + 100, GY + 10], [GX + 160, GY + 4], [GX + 220, GY + 30], [GX + 300, GY + 150], [GX + 140, GY + 220]];
  const forces = [1.2, 3.8, 3.5, 1.6, 0.9, 2.0];
  const CX0 = 760, CB = 960, CHt = 260, N3 = 3, FMAX = 5;
  const fy = (f: number) => CB - (f / FMAX) * CHt;
  return (
    <>
      <StopTags cur={1} at={-100} />
      <H color={C.violet} at="0.20s">Faster than a hand</H>
      <ChainStrip sweep="0.80s" />
      {S.on('0.80s') ? <div style={{position: 'absolute', left: 100, top: 290, width: 1720, opacity: S.lin('0.80s', 12, 30)}}><svg width={1720} height={30}><line x1={10} y1={15} x2={1690} y2={15} stroke={C.text} strokeWidth={3} /><polygon points="1710,15 1690,5 1690,25" fill={C.text} /></svg><div style={{position: 'absolute', left: 760, top: -4, padding: '0 14px', background: C.bg, ...txt(28, 700, C.text)}}>muscle → grip</div></div> : null}
      {lanes > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: lanes}}>
          <Svg>
            {[L1, L2].map((y, i) => <rect key={i} x={LX0} y={y - 36} width={LX1 - LX0} height={72} rx={10} fill={rgba(C.slate, 0.08)} stroke={rgba(C.slate, 0.4)} strokeWidth={2} />)}
            {[0, 0.1, 0.2, 0.3, 0.4].map(s => <g key={s}><line x1={sx(s)} y1={L2 + 40} x2={sx(s)} y2={L2 + 54} stroke={C.dim} strokeWidth={3} /><text x={sx(s)} y={L2 + 86} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26}>{s.toFixed(1)} s</text></g>)}
            {/* start lights */}
            {[0, 1, 2].map(k => <circle key={k} cx={LX0 - 50} cy={L1 - 30 + k * 40} r={15} fill={go ? C.green : '#3a1f22'} stroke={C.slate} strokeWidth={3} />)}
            {/* finish line on the lilac lane */}
            {proT >= 0.25 ? <line x1={sx(0.25)} y1={L1 - 40} x2={sx(0.25)} y2={L1 + 40} stroke={mix(LIL, '#ffffff', fin)} strokeWidth={4 + 6 * fin} /> : null}
            {go ? <g><rect x={sx(0)} y={L1 - 22} width={sx(proT) - sx(0)} height={44} rx={8} fill={rgba(LIL, 0.35)} /><circle cx={sx(proT)} cy={L1} r={22} fill={LIL} /></g> : null}
            {go ? <g><rect x={sx(0)} y={L2 - 22} width={sx(humT) - sx(0)} height={44} rx={8} fill={rgba(PAPER, 0.25)} /><circle cx={sx(humT)} cy={L2} r={22} fill={PAPER} /></g> : null}
            {gap > 0 ? <g opacity={gap}><path d={`M${sx(0.25)},${L1 + 44} l0,10 L${sx(0.3)},${L1 + 54} l0,-10`} fill="none" stroke={C.text} strokeWidth={3} /></g> : null}
          </Svg>
          <div style={{position: 'absolute', left: 100, top: L1 - 20, ...txt(28, 700, LIL)}}>prosthetic</div>
          <div style={{position: 'absolute', left: 100, top: L2 - 20, ...txt(28, 700, PAPER)}}>human hand</div>
          {S.on('5.28s') ? <div style={{position: 'absolute', left: sx(0.25) - 150, top: L1 - 80, opacity: S.lin('5.28s', 8), ...txt(32, 800, LIL, true)}}>0.25 s</div> : null}
          {S.on('8.40s') ? <div style={{position: 'absolute', left: sx(0.3) + 34, top: L2 - 22, opacity: S.lin('8.40s', 8), ...txt(32, 800, PAPER, true)}}>0.3 s</div> : null}
          {gap > 0 ? <div style={{position: 'absolute', left: sx(0.3) + 30, top: L1 + 20, opacity: gap, ...txt(28, 700, C.text)}}>about 0.05 s quicker</div> : null}
          <Illus at="s1" x={LX1 - 160} y={L1 - 96} />
        </div>
      ) : null}
      {glove > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: glove}}>
          <Svg>
            {/* glove: palm and five fingers, front on */}
            <g fill="none" stroke={PAPER} strokeWidth={4} strokeLinejoin="round">
              <rect x={GX} y={GY + 60} width={250} height={220} rx={50} />
              {[[GX + 40, GY + 50, 110], [GX + 100, GY + 10, 150], [GX + 160, GY + 4, 156], [GX + 220, GY + 30, 130]].map(([x, y, h], i) => <rect key={i} x={x - 24} y={y - 20} width={48} height={h} rx={24} />)}
              <rect x={GX + 230} y={GY + 130} width={130} height={48} rx={24} transform={`rotate(-35 ${GX + 250} ${GY + 154})`} />
            </g>
            {dots.map((d, i) => {
              const big = forces[i] >= N3 ? rise : 0;
              return <circle key={i} cx={d[0]} cy={d[1]} r={14} fill={mix('#3a3020', C.amber, 0.3 + 0.7 * big)} stroke={C.amber} strokeWidth={3} />;
            })}
            {/* six sensor bars */}
            <line x1={CX0} y1={CB} x2={CX0 + 6 * 70} y2={CB} stroke={C.line} strokeWidth={2} />
            {forces.map((f, i) => { const h = (CB - fy(f)) * (f >= N3 ? rise : rise * 0.5 + 0.0); return <rect key={i} x={CX0 + 14 + i * 70} y={CB - h} width={44} height={h} rx={5} fill={f >= N3 ? C.amber : rgba(C.amber, 0.4)} />; })}
            <line x1={CX0 - 10} y1={fy(N3)} x2={CX0 + 6 * 70 + 10} y2={fy(N3)} stroke={C.green} strokeWidth={3} strokeDasharray="10 8" />
            <text x={CX0 + 6 * 70 + 20} y={fy(N3) + 9} fill={C.green} fontFamily={MONO} fontWeight={700} fontSize={28}>3 N</text>
          </Svg>
          <div style={{position: 'absolute', left: GX - 20, top: GY - 60, ...txt(26, 600, PAPER)}}>glove: six force sensors</div>
          <Lbl at="21.92s" x={CX0 - 10} y={CB + 16} s={28} w={700} c={C.text}>stable: 3 N or more on at least two sensors</Lbl>
        </div>
      ) : null}
      <Scoreboard at="23.52s" fig="about 96 %" figAt="29.44s" sub="grasps succeeded" w={460} x={1360} figS={62}
        line2={<>5 people · 4 sessions × 20 grasps · sitting and standing{S.on('32.80s') ? <span style={{opacity: S.lin('32.80s', 8)}}> · reported</span> : null}</>} />
    </>
  );
};
