// Scenes for section 3: ② When the world changes (S3-1 … S3-3)
import React from 'react';
import {whiteBalance} from '@remotion/effects/white-balance';
import {levels} from '@remotion/effects/levels';
import {emboss} from '@remotion/effects/emboss';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {txt, lerp, clamp01, mix, useP, useClock, Tx, TickG, Tunnel, Smoke, Sting, PlaneS, MiniCard, Lbl, Probe, ChalHead} from '../motifs';

// ---------------------------------------------------------------- S3-1 The world won't sit still
// the open-air panel's light before and after the white-balance swing, held as plain colour outside the window
const AIR = '#c9ced8', AIR_COOL = '#bccce4', AIR_WARM = '#d8c8c0';
export const F14: React.FC = () => {
  const S = useS();
  const P = useP();
  const t = useClock();
  const TX = 160, TY = 320, TW = 1600, TH = 440;
  const tun = P.e('s1', 22);
  const out = P.e('15.92s', 24); // walls slide away, open air opens
  const wbP = S.on('17.92s') ? S.lin('17.92s', Math.round((20.64 - 17.92) * 30)) : 0;
  const wbOn = S.on('17.92s') && !S.on('20.64s');
  const gust = P.e('17.92s', 40);
  const flap = P.e('22.40s', 14);
  const L = lerp(360, 620, out);
  const AX = lerp(960, 900, out), AY = 540;
  const tgt = [{x: 1560, y: 470}, {x: 1600, y: 640}, {x: 1520, y: 400}];
  const m1 = P.e('29.44s', 22), m2 = P.e('34.08s', 16);
  const tx = m2 > 0 ? lerp(tgt[1].x, tgt[2].x, m2) : lerp(tgt[0].x, tgt[1].x, m1);
  const ty = m2 > 0 ? lerp(tgt[1].y, tgt[2].y, m2) : lerp(tgt[0].y, tgt[1].y, m1);
  const tgtIn = P.e('28.00s', 14);
  const head = Math.atan2(ty - AY, tx - (AX + L / 2)) * 180 / Math.PI;
  const headP = tgtIn > 0 ? P.e('28.00s', 16, 6) : 0;
  const panelBg = !S.on('17.92s') ? AIR_COOL : S.on('20.64s') ? AIR_WARM : AIR;
  const smokeBody = {x: AX, y: AY, w: L * 0.55, h: 34};
  return (
    <>
      <ChalHead n={2} cap="change" capAt="1.52s" />
      {/* the open-air panel: light grey, the white balance swings its light */}
      {out > 0 ? (
        <div style={{position: 'absolute', left: TX, top: TY - 40 * out, width: TW, height: TH + 80 * out, opacity: out}}>
          <Fx w={TW} h={Math.round(TH + 80 * out)} effects={wbOn ? [whiteBalance({temperature: Math.max(-1, Math.min(1, lerp(-0.6, 1, wbP))), tint: 0})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 28, background: wbOn ? AIR : panelBg}}>
              {[[300, 90, 160], [900, 60, 220], [1350, 120, 140]].map(([x, y, w], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: w * 0.32, borderRadius: 999, background: 'rgba(255,255,255,0.55)'}} />)}
            </div>
          </Fx>
        </div>
      ) : null}
      <Svg>
        {/* the tunnel: walls slide away above and below */}
        {tun > 0 && out < 1 ? <g opacity={1 - out}>
          <g transform={`translate(0,${-200 * out})`}><path d={`M${TX + 30},${TY} H${TX + TW - 30}`} stroke={C.slate} strokeWidth={5} /></g>
          <g transform={`translate(0,${200 * out})`}><path d={`M${TX + 30},${TY + TH} H${TX + TW - 30}`} stroke={C.slate} strokeWidth={5} /></g>
          <Tunnel x={TX} y={TY} w={TW} h={TH} p={tun} o={1 - out} label />
        </g> : null}
        {tun > 0.8 ? <g>
          {out > 0 ? <Smoke x0={TX + 20} x1={TX + TW - 20} ys={[380, 430, 480, 600, 650, 700]} body={smokeBody} t={t} gust={gust} c={C.bg} w={8} o={out * 0.5} /> : null}
          <Smoke x0={TX + 20} x1={TX + TW - 20} ys={[380, 430, 480, 600, 650, 700]} body={smokeBody} t={S.on('6.88s') && !S.on('15.92s') ? t : t} gust={gust} c={out > 0.5 ? '#16897f' : C.teal} w={3.5} />
          {out < 1 ? <Sting x={AX - 20} y1={TY + TH} y2={AY + 22} o={1 - out} /> : null}
          <g transform={`rotate(${headP * head * 0.5} ${AX} ${AY})`}>
            <PlaneS x={AX} y={AY} L={L} c={out > 0.5 ? '#2f6fd6' : C.blue} fill={out > 0.5 ? 0.35 : 0.14} flap={flap * 0.5 * Math.sin(t * 2)} />
          </g>
        </g> : null}
        {/* the target ring */}
        {tgtIn > 0 ? <g opacity={tgtIn}>
          <line x1={AX + L / 2} y1={AY} x2={AX + L / 2 + (tx - AX - L / 2) * headP} y2={AY + (ty - AY) * headP} stroke={'#2f6fd6'} strokeWidth={4} strokeDasharray="10 8" />
          <circle cx={tx} cy={ty} r={44} fill="none" stroke={'#7c4fe0'} strokeWidth={7} />
          <circle cx={tx} cy={ty} r={20} fill="none" stroke={'#7c4fe0'} strokeWidth={6} />
          <circle cx={tx} cy={ty} r={6} fill={'#7c4fe0'} />
        </g> : null}
      </Svg>
      <Illus x={TX + TW - 190} y={TY - 96} at="s1" />
      <In at="5.52s" out="15.92s" x={TX + 40} y={TY + 18} from="fade"><span style={{...txt(30, 700, C.teal), padding: '4px 14px', borderRadius: 8, background: rgba(C.teal, 0.12), border: `2px solid ${rgba(C.teal, 0.6)}`}}>flow: set in advance</span></In>
      <In at="8.48s" out="15.92s" x={TX + 60} y={TY + TH - 60} w={430} from="up">
        <MiniCard c={C.slate} pad="14px 22px">
          <div style={txt(30, 800, C.slate)}>test plan</div>
          <div style={{...txt(28, 600, C.text), marginTop: 6, display: 'inline-block', borderBottom: `4px solid ${rgba(C.amber, P.e('11.60s', 10))}`}}>assumes: steady flow</div>
        </MiniCard>
      </In>
      <Lbl at="15.92s" x={TX} y={TY + TH + 60} w={TW} a="center" s={34} c={C.amber} wt={700} it>after deployment, the environment changes</Lbl>
      <Lbl at="22.40s" out="25.52s" x={TX} y={TY + TH + 108} w={TW} a="center" s={30} c={C.text} it>its required behavior has to change with it</Lbl>
      <Lbl at="28.00s" x={tx - 180} y={ty + 54} w={360} a="center" s={30} c={'#4b2aa8'} wt={800}>required behavior</Lbl>
      <Lbl at="34.08s" x={TX} y={TY + TH + 108} w={TW} a="center" s={32} c={C.violet} wt={700} it>the requirements themselves change</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S3-2 Testing, proof, and a monitor
const NB = 132;
const BARS = Array.from({length: NB}, (_, i) => {
  const r = rnd('bar' + i);
  const common = r > 0.86 ? 0.75 + 0.25 * rnd('c' + i) : 0.12 + 0.22 * rnd('f' + i);
  return common;
});
export const F15: React.FC = () => {
  const S = useS();
  const P = useP();
  const FX0 = 140, FY0 = 400, FW = 1640, FH = 330;
  const field = P.e('2.44s', 20);
  const sweep = P.l('3.76s', 40);
  const bpUp = P.l('6.84s', Math.round((7.6 - 6.84) * 30));
  const bpDown = P.l('12.00s', 15);
  const bp = 0.45 * bpUp * (1 - bpDown);
  const lvOn = S.on('6.84s') && !S.on('12.00s', 15);
  const sunk = S.on('7.60s') && !S.on('12.00s');
  const red = P.e('9.56s', 10) * (1 - P.l('12.00s', 8));
  const frame = P.e('12.00s', 14);
  const fdim = 1 - 0.6 * P.e('14.00s', 12);
  const effort = P.e('18.20s', 26);
  const fold = P.e('21.20s', 20);
  // the live trace
  const tt = S.f / 30 - 0.2;
  const headX = clamp01((tt - 21.2) / (38.4 - 21.2)) * 1240 + 300;
  const baseY = 630, envY = 790;
  const bend = (x: number) => {
    const a = 804, b = 983;
    if (x < a) return 0;
    if (x < b) return (x - a) / (b - a);
    return Math.max(0, 1 - (x - b) / 120);
  };
  const ty = (x: number) => baseY + 10 * Math.sin(x / 45) - 120 * bend(x);
  const tr = (x1: number, f: (x: number) => number) => Array.from({length: 120}, (_, k) => { const x = 160 + (x1 - 160) * (k / 119); return `${k ? 'L' : 'M'}${x.toFixed(1)},${f(x).toFixed(1)}`; }).join(' ');
  const probeIn = P.e('23.48s', 12);
  const sight = P.e('25.60s', 12);
  const flash = P.l('29.68s', 14);
  const press = P.e('30.96s', 10) * (1 - P.e('30.96s', 10, 24));
  const haz = P.e('36.56s', 30);
  const PX = lerp(1000, 1640, haz), PY = 470;
  return (
    <>
      <H color={C.teal}>Testing, proof, and a monitor</H>
      {/* the field of behaviours (levels applies here only) */}
      {field > 0 && fold < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: field * (1 - fold)}}>
          <Fx x={FX0} y={FY0} w={FW} h={FH} effects={lvOn ? [levels({blackPoint: clamp01(bp), whitePoint: 1, gamma: 1, outputBlack: 0, outputWhite: 1} as any)] : []}>
            <div style={{position: 'absolute', inset: 0, background: '#000000', borderRadius: 18}}>
              <svg width={FW} height={FH}>
                {BARS.map((c, i) => {
                  const g = Math.round(255 * c);
                  return <rect key={i} x={10 + i * ((FW - 20) / NB)} y={20 + (1 - c) * 60} width={7} height={FH - 40 - (1 - c) * 60} rx={3} fill={`rgb(${Math.round(g * 0.55)},${Math.round(g * 0.75)},${g})`} />;
                })}
              </svg>
            </div>
          </Fx>
        </div>
      ) : null}
      <Svg>
        {sweep > 0 && sweep < 1 ? <g><rect x={FX0 + FW * sweep - 6} y={FY0 - 10} width={12} height={FH + 20} rx={6} fill={C.teal} /><rect x={FX0} y={FY0 - 10} width={FW * sweep} height={FH + 20} fill={rgba(C.teal, 0.08)} /></g> : null}
        {red > 0 ? BARS.map((c, i) => c < 0.45 ? <rect key={i} x={FX0 + 10 + i * ((FW - 20) / NB) - 1} y={FY0 + 20 + (1 - c) * 60} width={9} height={FH - 40 - (1 - c) * 60} rx={3} fill="none" stroke={C.red} strokeWidth={1.3} strokeDasharray="5 6" opacity={0.75 * red} /> : null) : null}
        {frame > 0 && fold < 1 ? <rect x={FX0 - 16} y={FY0 - 16} width={FW + 32} height={FH + 32} rx={24} fill="none" stroke={C.violet} strokeWidth={6} opacity={frame * fdim * (1 - fold)} strokeDasharray={`${3600 * frame} 3600`} /> : null}
        {effort > 0 ? <g opacity={1 - fold}>
          <rect x={FX0} y={FY0 + FH + 60} width={FW * 0.9 * effort} height={40} rx={20} fill={rgba(C.slate, 0.45)} stroke={C.slate} strokeWidth={3} />
        </g> : null}
        {/* the live trace and the environment */}
        {fold > 0 ? <g opacity={fold}>
          <rect x={FX0} y={FY0 - 30} width={FW} height={500} rx={22} fill={rgba(C.panel, 0.6)} stroke={C.line} strokeWidth={2.5} />
          <path d={tr(headX, ty)} fill="none" stroke={C.blue} strokeWidth={5} />
          <circle cx={headX} cy={ty(headX)} r={9} fill={C.blue} />
          {sight > 0 ? <path d={tr(headX, x => envY + 14 * Math.sin(x / 70 + 1))} fill="none" stroke={C.amber} strokeWidth={4} opacity={sight} /> : null}
        </g> : null}
        {S.on('28.40s') ? <g opacity={P.l('28.40s', 10)}><circle cx={1060} cy={470} r={20} fill={rgba(C.red, 0.25)} stroke={C.red} strokeWidth={4} /><Tx x={1060} y={480} s={26} c={C.red} w={800} a="middle">!</Tx></g> : null}
        {probeIn > 0 ? <g>
          {sight > 0 ? <g opacity={sight * 0.8}>
            <line x1={700} y1={PY + 24} x2={headX} y2={ty(headX)} stroke={C.green} strokeWidth={2.5} strokeDasharray="6 6" />
            <line x1={700} y1={PY + 24} x2={headX} y2={envY + 14 * Math.sin(headX / 70 + 1)} stroke={C.green} strokeWidth={2.5} strokeDasharray="6 6" />
          </g> : null}
          <Probe x={700} y={PY - 30} s={1.3} o={probeIn} pulse={flash} glow={flash > 0 && flash < 1 ? 1 : 0} />
          {press > 0 ? <path d={`M${930},${540} l0,${50 * press}`} stroke={C.green} strokeWidth={8} strokeLinecap="round" /> : null}
          {press > 0 ? <polygon points={`920,${540 + 50 * press} 940,${540 + 50 * press} 930,${560 + 50 * press}`} fill={C.green} /> : null}
        </g> : null}
        {haz > 0 ? <g>
          <path d={`M${lerp(1960, 1740, haz)},${PY + 40} l60,-50 l40,40 l-20,60 l-70,10 z`} fill={rgba(C.red, 0.25)} stroke={C.red} strokeWidth={4} />
          <g opacity={haz}><Probe x={PX} y={PY + 40} s={1.1} stem={0} /><line x1={PX + 40} y1={PY - 20} x2={PX + 40} y2={PY + 100} stroke={C.green} strokeWidth={8} strokeLinecap="round" opacity={clamp01(haz * 2 - 1)} /></g>
        </g> : null}
      </Svg>
      <Illus x={FX0} y={FY0 - 52} at="2.44s" />
      <Lbl at="2.44s" out="21.20s" x={FX0 + 220} y={FY0 - 56} s={30} c={C.text} wt={700}>the system's behaviours: brighter = more common</Lbl>
      <Lbl at="3.76s" out="21.20s" x={FX0} y={FY0 + FH + 14} s={30} c={C.teal} wt={700}>testing: scales to huge systems, but ad hoc</Lbl>
      <Lbl at="9.56s" out="12.00s" x={FX0 + 900} y={FY0 + FH + 14} w={740} a="right" s={32} c={C.red} wt={800}>untested</Lbl>
      <Lbl at="12.00s" out="21.20s" x={FX0 + 900} y={FY0 + FH + 14} w={740} a="right" s={32} c={C.violet} wt={800}>formal verification</Lbl>
      <Lbl at="14.00s" out="21.20s" x={FX0 + 1100} y={FY0 + FH + 54} w={540} a="right" s={28} c={C.dim} it>rarely used</Lbl>
      <Lbl at="18.20s" d={8} out="21.20s" x={FX0} y={FY0 + FH + 116} s={30} c={C.slate} wt={700}>building the model: manual effort</Lbl>
      <Lbl at="21.20s" x={FX0 + 200} y={FY0 - 84} s={34} c={C.green} wt={800}>runtime verification</Lbl>
      <Lbl at="21.20s" d={6} x={FX0 + 20} y={baseY - 80} s={28} c={C.blue} wt={700}>the running system</Lbl>
      <Lbl at="23.48s" x={760} y={PY - 70} s={30} c={C.green} wt={800}>monitor</Lbl>
      <Lbl at="25.60s" x={FX0 + 20} y={envY + 30} s={28} c={C.amber} wt={700}>its environment</Lbl>
      <Lbl at="29.68s" x={1100} y={400} s={28} c={C.green} wt={700} it>reports the hazard</Lbl>
      <Lbl at="30.96s" x={1100} y={440} s={28} c={C.green} wt={700} it>or acts to remove it</Lbl>
      <Lbl at="36.56s" x={1000} y={FY0 + 490} w={780} a="right" s={32} c={C.red} wt={800}>a hazard nobody predicted</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S3-3 Building a monitor
const STX = [330, 960, 1590];
export const F16: React.FC = () => {
  const S = useS();
  const P = useP();
  const t = useClock();
  const SY = 420; // centre of the station cards
  const flipP = P.e('9.84s', 30);           // move from station 1 and turn face down
  const pressP = P.e('9.84s', 8, 30);       // press
  const liftP = P.e('11.36s', 10);
  // emboss window 11.36–13.40 s, ramped up and down over 8 frames each end
  const f0 = S.at('11.36s'), f1 = S.at('13.40s');
  const ramp = S.f < f0 || S.f > f1 ? 0 : Math.min(clamp01((S.f - f0) / 8), clamp01((f1 - S.f) / 8));
  const emOn = ramp > 0.001;
  const slide = P.e('14.88s', 26);
  const fold = P.e('16.72s', 14);
  const dimOld = 1 - 0.6 * P.e('s4', 16);
  const sel = P.e('28.08s', 10);
  const nudge = P.e('28.08s', 24, 6);
  const swell = P.e('31.76s', 18);
  const bright = P.e('34.96s', 12);
  const plateX = lerp(STX[1], STX[2], slide);
  const cardX = lerp(STX[0], STX[1], flipP);
  const cardScaleX = Math.cos(Math.PI * flipP);
  const PATHY = 880;
  const sysX = 260 + (S.f / 30 - 0.2 > 18 ? Math.min(1, (S.f / 30 - 18.2) / 18) * 1200 : 0);
  const path = `M200,${PATHY} L${1000},${PATHY} Q1100,${PATHY - 90 * nudge} 1200,${PATHY} L1760,${PATHY}`;
  const code = (
    <svg width={300} height={200}>
      {[[0, 3], [1, 2], [2, 4], [3, 3]].map(([g, n], gi) => (
        <g key={gi}>
          {Array.from({length: n}, (_, k) => <rect key={k} x={20 + (k ? 26 : 0) + (gi % 2) * 140} y={14 + Math.floor(gi / 2) * 96 + k * 20} width={(k ? 80 : 104) - (k % 2) * 18} height={12} rx={6} fill="#cfe1ff" />)}
          <rect x={10 + (gi % 2) * 140} y={6 + Math.floor(gi / 2) * 96} width={130} height={86} rx={14} fill="none" stroke="#cfe1ff" strokeWidth={6} />
        </g>
      ))}
    </svg>
  );
  return (
    <>
      <Svg>
        {STX.map((x, i) => S.on('1.92s', i * 4) ? (
          <g key={i} opacity={P.l('1.92s', 10, i * 4) * (i < 2 ? dimOld : 1)}>
            <circle cx={x} cy={180} r={30} fill={C.panel2} stroke={C.dim} strokeWidth={3} />
            <Tx x={x} y={192} s={32} c={C.text} w={800} a="middle">{i + 1}</Tx>
          </g>
        ) : null)}
        <Arrow x1={STX[0] + 50} y1={180} x2={STX[1] - 50} y2={180} at="1.92s" d={10} color={C.line} w={4} />
        <Arrow x1={STX[1] + 50} y1={180} x2={STX[2] - 50} y2={180} at="1.92s" d={14} color={C.line} w={4} />
      </Svg>
      {/* station 3: the system */}
      {S.on('14.88s') ? (
        <div style={{position: 'absolute', left: STX[2] - 170, top: SY - 130, width: 340, height: 260, opacity: P.l('14.88s', 10), transform: `scale(${1 + 0.12 * swell})`, transformOrigin: '50% 50%'}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 22, border: `4px solid ${C.blue}`, background: rgba(C.blue, 0.08)}} />
          <div style={{position: 'absolute', left: 20, top: 14, ...txt(28, 800, C.blue)}}>system</div>
        </div>
      ) : null}
      {/* the blank plate at station 2, and its code */}
      {S.on('9.84s') && fold < 1 ? (
        <div style={{position: 'absolute', left: plateX - 160, top: SY - 110, width: 320, height: 220, opacity: P.l('9.84s', 8) * (1 - fold), transform: `scale(${1 - 0.5 * slide - 0.4 * fold})`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: `linear-gradient(180deg, #2a4d8f, #1d3768)`, border: `3px solid ${C.blue}`}} />
          {liftP > 0 ? (
            <Fx x={10} y={10} w={300} h={200} effects={emOn ? [emboss({amount: clamp01(0.95 * ramp), size: 10, lineWidth: 3, depth: clamp01(0.9 * ramp), angle: 0, lightAngle: 135})] : []}>
              <div style={{opacity: liftP}}>{code}</div>
            </Fx>
          ) : null}
        </div>
      ) : null}
      {/* the model card, moving to station 2 and turning face down */}
      {S.on('4.40s') && !S.on('11.36s', 12) ? (
        <div style={{position: 'absolute', left: cardX - 170, top: SY - 130 - 40 * pressP * (1 - liftP) - 120 * liftP, width: 340, height: 260, opacity: P.l('4.40s', 10) * (1 - P.l('11.36s', 12)), transform: `scaleX(${Math.abs(cardScaleX) < 0.02 ? 0.02 : cardScaleX})`}}>
          <MiniCard c={C.violet} h="100%" pad="14px 18px">
            {cardScaleX > 0 ? <>
              <div style={{...txt(26, 800, C.violet), whiteSpace: 'normal'}}>the monitor: a formal model</div>
              <svg width={300} height={160} style={{position: 'absolute', left: 20, top: 80}}>
                {[[60, 50], [210, 50], [60, 130], [210, 130]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={52} ry={26} fill={rgba(C.violet, 0.16)} stroke={C.violet} strokeWidth={3} />)}
                <line x1={112} y1={50} x2={158} y2={50} stroke={C.violet} strokeWidth={3} /><line x1={60} y1={76} x2={60} y2={104} stroke={C.violet} strokeWidth={3} /><line x1={210} y1={76} x2={210} y2={104} stroke={C.violet} strokeWidth={3} />
              </svg>
            </> : <div style={{width: '100%', height: '100%', borderRadius: 10, background: rgba(C.violet, 0.2)}} />}
          </MiniCard>
        </div>
      ) : null}
      <Svg>
        <TickG x={STX[0] + 205} y={SY} p={flipP > 0 ? 0 : P.e('7.04s', 10)} c={C.violet} s={0.8} />
        <TickG x={STX[0] + 205} y={SY + 50} p={flipP > 0 ? 0 : P.e('7.84s', 10)} c={C.violet} s={0.8} />
        {/* the probe on the system */}
        {fold > 0 ? <Probe x={STX[2]} y={SY - 20} s={1.4 - 0.25 * swell} o={fold} glow={bright} /> : null}
        {/* s4: the path, the mark, the selector */}
        {S.on('s4') ? <g opacity={P.l('s4', 12)}>
          <path d={path} fill="none" stroke={C.blue} strokeWidth={5} strokeDasharray="14 10" />
          <circle cx={Math.min(sysX, 1700)} cy={PATHY - (sysX > 1000 && sysX < 1200 ? 90 * nudge * Math.sin(Math.PI * (sysX - 1000) / 200) : 0)} r={14} fill={C.blue} />
        </g> : null}
        {S.on('20.40s') ? <g opacity={P.l('20.40s', 10)}><line x1={1080} y1={PATHY - 22} x2={1120} y2={PATHY + 22} stroke={C.red} strokeWidth={6} /><line x1={1120} y1={PATHY - 22} x2={1080} y2={PATHY + 22} stroke={C.red} strokeWidth={6} /></g> : null}
        {S.on('21.80s') ? <g opacity={P.l('21.80s', 10)}>
          <circle cx={STX[2]} cy={680} r={14} fill={C.green} />
          <line x1={STX[2]} y1={680} x2={STX[2] - 60} y2={lerp(650, 720, sel)} stroke={C.green} strokeWidth={6} strokeLinecap="round" />
          <circle cx={STX[2] - 74} cy={650} r={9} fill={sel < 0.5 ? C.green : C.line} />
          <circle cx={STX[2] - 74} cy={720} r={9} fill={sel >= 0.5 ? C.green : C.line} />
        </g> : null}
        {S.on('21.80s') && !S.on('28.08s') ? <Arrow x1={STX[2] - 90} y1={650} x2={1160} y2={PATHY - 40} at="21.80s" d={8} color={C.green} w={4} bend={-40} /> : null}
        {nudge > 0 ? <Arrow x1={STX[2] - 90} y1={752} x2={1110} y2={PATHY - 100} at="28.08s" color={C.green} w={5} bend={30} /> : null}
      </Svg>
      <Lbl at="9.84s" out="14.88s" x={STX[1] - 200} y={SY + 140} w={400} a="center" s={28} c={C.blue} wt={700} it>synthesized code</Lbl>
      <Lbl at="16.72s" x={STX[2] - 220} y={SY + 150} w={440} a="center" s={28} c={C.green} wt={700}>the monitor, built in</Lbl>
      <Lbl at="21.80s" x={STX[2] - 560} y={630} w={470} a="right" s={28} c={sel > 0.5 ? C.dim : C.green} wt={700}>monitoring: report it</Lbl>
      <Lbl at="28.08s" x={STX[2] - 560} y={700} w={470} a="right" s={28} c={C.green} wt={700}>enforcement: fix it</Lbl>
      <Lbl at="21.80s" d={10} out="28.08s" x={640} y={PATHY - 120} w={400} s={28} c={C.text} it>the system: work out a fix</Lbl>
      <Lbl at="31.76s" x={STX[2] - 680} y={SY - 130} w={470} a="right" s={28} c={C.blue} wt={700} it>the everyday job</Lbl>
      <Lbl at="34.96s" x={STX[2] - 680} y={SY - 70} w={470} a="right" s={30} c={C.green} wt={800}>guarantees safety</Lbl>
      <In at="37.44s" x={STX[2] - 440} y={SY - 6} from="pop"><span style={{...txt(28, 700, C.teal), padding: '4px 14px', borderRadius: 999, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.12)}}>in testing, too</span></In>
      <Lbl at="1.92s" x={STX[0] - 160} y={228} w={320} a="center" s={26} c={C.dim} dim="s4">write, validate, verify</Lbl>
      <Lbl at="1.92s" d={4} x={STX[1] - 160} y={228} w={320} a="center" s={26} c={C.dim} dim="s4">synthesize</Lbl>
      <Lbl at="1.92s" d={8} x={STX[2] - 160} y={228} w={320} a="center" s={26} c={C.dim}>build in</Lbl>
    </>
  );
};
