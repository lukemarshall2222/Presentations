// Scenes for section 7: Prototype vs product (S7-1, S7-2, S7-3)
import React from 'react';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {fisheye} from '@remotion/effects/fisheye';
import {C, rgba, useS, In, H, Svg, Arrow, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, Hex, HEXW, Battery, Thermo, Drop, Rocket, Unit, Mark, MiniRows, Draw, lerp, clamp01, mix, bump, txt, WAX} from '../motifs';

/** A generic maker board (no logo): slate board, a header row of copper pins, a chip, a USB nub. Local coords. */
const MakerBoard: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; c?: string}> = ({x, y, w = 360, h = 220, o = 1, c = C.slate}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={14} fill={c} fillOpacity={0.2} stroke={c} strokeWidth={4} />
    {Array.from({length: 14}, (_, i) => <rect key={i} x={x + 24 + i * ((w - 48) / 14)} y={y + 10} width={12} height={12} rx={2} fill={C.copper} />)}
    {Array.from({length: 14}, (_, i) => <rect key={'b' + i} x={x + 24 + i * ((w - 48) / 14)} y={y + h - 22} width={12} height={12} rx={2} fill={C.copper} />)}
    <rect x={x + w / 2 - 40} y={y + h / 2 - 34} width={80} height={68} rx={6} fill={c} fillOpacity={0.5} stroke={c} strokeWidth={3} />
    <rect x={x - 16} y={y + h / 2 - 22} width={26} height={44} rx={4} fill={c} fillOpacity={0.4} stroke={c} strokeWidth={3} />
  </g>
);

// S7-1: the working prototype shrink-wrapped as it is; the empty checklist
const QS: [string, string][] = [['firmware updates?', '12.16s'], ['sleep to save power?', '14.60s'], ['a watchdog?', '16.56s'], ['room for future fixes?', '21.36s'], ['build a thousand, not one?', '23.44s'], ['safety, odd commands, corner cases, broken hardware?', '26.88s']];
export const F22: React.FC = () => {
  const S = useS();
  const DX = 100, DY = 300, DW = 820, DH = 540;
  const press = bump(S.lin('5.92s', 12));
  const led = S.ease('7.12s', 6);
  const w0 = S.at('8.88s'), w1 = S.at('9.48s'), w2 = S.at('10.40s'), w3 = S.at('10.72s');
  const amt = S.f < w0 ? 0 : S.f < w1 ? (S.f - w0) / (w1 - w0) : S.f < w2 ? 1 : S.f < w3 ? 1 - (S.f - w2) / Math.max(1, w3 - w2) : 0;
  const wrapOn = S.f >= w0 && S.f <= w3 && amt > 0.001;
  const seam = S.ease('10.40s', 10) * (1 - S.ease('11.2s', 12));
  const tagIn = S.on('9.48s') && !S.on('10.72s');
  const swing = Math.sin((S.f - S.at('9.48s')) / 5) * 14 * Math.exp(-(S.f - S.at('9.48s')) / 20);
  const roll = S.ease('10.40s', 20);
  return (
    <>
      <H color={C.blue} at="0.30s">It already works</H>
      {S.on('2.08s') ? (
        <div style={{opacity: S.lin('2.08s', 12)}}>
          <Fx x={DX} y={DY} w={DW} h={DH} effects={wrapOn ? [shrinkwrap({amount: clamp01(amt), displacement: 6, highlightIntensity: 0.85, wrinkleDensity: 0.5, edgeTension: 0.55, seed: 7})] : []}>
            <svg width={DW} height={DH} style={{position: 'absolute', left: 0, top: 0}}>
              <rect x={0} y={0} width={DW} height={DH} rx={24} fill="#1a1e26" />
              <line x1={30} y1={DH - 60} x2={DW - 30} y2={DH - 60} stroke={C.dim} strokeWidth={5} strokeLinecap="round" />
              <MakerBoard x={60} y={DH - 300} w={360} h={220} />
              {/* jumper wires to an LED and a button */}
              <path d={`M110,${DH - 290} C110,120 420,60 600,140`} fill="none" stroke={C.copper} strokeWidth={6} />
              <path d={`M170,${DH - 290} C190,150 470,110 610,180`} fill="none" stroke={C.red} strokeWidth={6} />
              <path d={`M300,${DH - 290} C330,200 520,330 620,${DH - 170}`} fill="none" stroke={C.copper} strokeWidth={6} />
              <path d={`M360,${DH - 290} C400,250 560,360 680,${DH - 170}`} fill="none" stroke={C.blue} strokeWidth={6} />
              <circle cx={640} cy={120} r={26 + 30 * led} fill={rgba(C.gold, 0.25 * led)} />
              <path d="M616,150 L616,110 A24,24 0 0,1 664,110 L664,150 Z" fill={mix('#3a404d', C.gold, led)} stroke={C.slate} strokeWidth={3} />
              <rect x={600} y={DH - 170 + 6 * press} width={110} height={70} rx={10} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} />
              <circle cx={655} cy={DH - 140 + 8 * press} r={20} fill={C.slate} />
            </svg>
          </Fx>
        </div>
      ) : null}
      <Svg>
        {seam > 0 ? <line x1={DX + DW / 2} y1={DY + 10} x2={DX + DW / 2} y2={DY + 10 + (DH - 20) * seam} stroke={C.text} strokeWidth={4} strokeDasharray="10 6" opacity={seam} /> : null}
        {S.on('7.12s') ? <Mark x={DX + 760} y={DY + 120} ok s={1.2} o={S.lin('7.12s', 8)} /> : null}
        {tagIn ? (
          <g transform={`rotate(${swing} ${DX + DW - 40} ${DY + 20})`}>
            <line x1={DX + DW - 40} y1={DY + 20} x2={DX + DW - 40} y2={DY + 80} stroke={C.text} strokeWidth={3} />
            <path d={`M${DX + DW - 110},${DY + 96} L${DX + DW - 56},${DY + 80} L${DX + DW - 24},${DY + 80} L${DX + DW - 24},${DY + 170} L${DX + DW - 110},${DY + 170} Z`} fill={rgba(C.gold, 0.9)} />
            <Tx x={DX + DW - 66} y={DY + 136} s={24} c={C.bg} w={800}>ship</Tx>
          </g>
        ) : null}
      </Svg>
      <Lb at="2.08s" x={DX + 60} y={DY + DH + 10} s={28} c={C.dim} wt={600}>it already works</Lb>
      {/* the checklist unrolls */}
      {roll > 0 ? (
        <div style={{position: 'absolute', left: 1000, top: 280, width: 820, height: 640 * roll, overflow: 'hidden', borderRadius: 18, border: `3px solid ${rgba(C.text, 0.6)}`, background: rgba(C.panel2, 0.7)}}>
          {QS.map(([t, k], i) => S.on(k) ? (
            <div key={t} style={{position: 'absolute', left: 30, top: 26 + i * 96, display: 'flex', gap: 18, alignItems: 'flex-start', width: 760, opacity: S.lin(k, 8), transform: `translateX(${(1 - S.ease(k, 10)) * 30}px)`}}>
              <div style={{width: 34, height: 34, borderRadius: 6, border: `3px solid ${C.text}`, flexShrink: 0, marginTop: 4}} />
              <div style={{...txt(34, 600, C.text), whiteSpace: 'normal', lineHeight: 1.15}}>{t}</div>
            </div>
          ) : null)}
        </div>
      ) : null}
      <Lb at="32.80s" x={0} y={950} w={1920} center s={40} c={C.text} wt={800}>the prototype is not the product</Lb>
      <Illus x={DX} y={252} t="illustration" at="2.08s" />
    </>
  );
};

// ---------------------------------------------------------------- S7-2: a board grown to fit its cavity, like comb in a hollow
const CAV = 'M760,400 C840,350 980,372 1060,360 C1160,346 1250,400 1240,500 C1232,580 1270,640 1240,720 C1210,800 1100,812 1000,800 C900,790 820,826 740,780 C660,736 700,640 680,580 C660,500 690,440 760,400 Z';
export const cavity = (s = 1, dx = 0, dy = 0) => <path d={CAV} transform={`translate(${dx},${dy}) scale(${s})`} />;
const ISSUES: [string, string][] = [['too delicate', '7.20s'], ['too expensive', '9.68s'], ['too power-hungry', '11.04s'], ['wrong size or shape', '12.56s'], ['not tough enough', '14.56s']];
export const F23: React.FC = () => {
  const S = useS();
  const MB = {x: 620, y: 450, w: 680, h: 300};
  const away = S.ease('21.36s', 18);
  const flash = bump(S.lin('12.56s', 14));
  const over = S.ease('13.20s', 12);
  const snag = S.ease('8.64s', 10);
  const drain = S.ease('11.04s', 30);
  const grow = clamp01((S.f - S.at('21.36s', 8)) / 48);
  const traces = S.ease('23.0s', 14);
  // hex cells of the custom board, by distance from the cavity's lower-left corner
  const cells: {x: number; y: number; d: number}[] = [];
  const r = 22;
  for (let rr = 0; rr < 24; rr++) for (let cc = 0; cc < 30; cc++) {
    const x = 640 + cc * HEXW(r) + (rr % 2) * HEXW(r) / 2, y = 330 + rr * 1.5 * r;
    if (x > 1300 || y > 850) continue;
    cells.push({x, y, d: Math.hypot(x - 680, y - 800)});
  }
  const maxD = 820;
  const hz = (k: string) => S.ease(k, 12);
  return (
    <>
      <H color={C.slate} at="0.30s">Why a custom board</H>
      <Svg>
        <defs>
          <clipPath id="cav">{cavity()}</clipPath>
          <mask id="outside"><rect x={0} y={0} width={1920} height={1080} fill="white" /><path d={CAV} fill="black" /></mask>
        </defs>
        {S.on('1.48s') ? <g opacity={S.lin('1.48s', 12)}><path d={CAV} fill={rgba(C.gold, 0.05)} stroke={C.gold} strokeWidth={4} /></g> : null}
        {/* the custom board, grown into the hollow */}
        {grow > 0 ? (
          <g clipPath="url(#cav)">
            {cells.map((c, i) => c.d < grow * maxD ? <Hex key={i} x={c.x} y={c.y} r={r} fill={C.slate} fo={0.35} stroke={rgba(C.slate, 0.9)} sw={2} o={clamp01((grow * maxD - c.d) / 60)} /> : null)}
            {traces > 0 ? ['M760,700 L860,700 L900,600 L1060,600', 'M820,460 L960,460 L1000,520 L1160,520', 'M900,760 L1120,760 L1180,680'].map((d, i) => <Draw key={i} d={d} p={traces} c={C.copper} w={5} />) : null}
          </g>
        ) : null}
        {/* the maker board held against it */}
        {S.on('1.48s') ? (
          <g opacity={S.lin('1.48s', 12) * (1 - away)} transform={`translate(0,${-320 * away})`}>
            <MakerBoard x={MB.x} y={MB.y} w={MB.w} h={MB.h} c={mix(C.slate, C.text, flash)} />
            {over > 0 ? <rect x={MB.x} y={MB.y} width={MB.w} height={MB.h} rx={14} fill={C.red} fillOpacity={0.4 * over} mask="url(#outside)" /> : null}
            {S.on('5.44s') ? [[MB.x, MB.y], [MB.x + MB.w, MB.y], [MB.x, MB.y + MB.h], [MB.x + MB.w, MB.y + MB.h]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={30} fill="none" stroke={C.red} strokeWidth={4} opacity={S.lin('5.44s', 8)} />) : null}
            {/* a jumper wire that snags and pops loose */}
            {S.on('7.20s') ? <path d={snag < 1 ? `M${MB.x + 520},${MB.y + 12} C${MB.x + 540},${MB.y - 80} ${MB.x + 640},${MB.y - 110} ${MB.x + 700 + 40 * snag},${MB.y - 60 - 80 * snag}` : `M${MB.x + 520},${MB.y + 12} C${MB.x + 560},${MB.y - 40} ${MB.x + 700},${MB.y - 200} ${MB.x + 760},${MB.y - 160}`} fill="none" stroke={C.copper} strokeWidth={6} opacity={S.lin('7.20s', 8)} /> : null}
            {/* a large price tag */}
            {S.on('9.68s') ? <g opacity={S.lin('9.68s', 8)}><line x1={MB.x + 30} y1={MB.y + 30} x2={MB.x - 40} y2={MB.y + 100} stroke={C.text} strokeWidth={3} /><path d={`M${MB.x - 40},${MB.y + 100} L${MB.x - 10},${MB.y + 130} L${MB.x - 60},${MB.y + 180} L${MB.x - 120},${MB.y + 120} L${MB.x - 70},${MB.y + 70} Z`} fill={C.gold} /><Tx x={MB.x - 64} y={MB.y + 136} s={30} c={C.bg} w={800}>$</Tx></g> : null}
          </g>
        ) : null}
        {S.on('11.04s') ? <g opacity={S.lin('11.04s', 8)}><Battery x={1530} y={330} s={1.2} level={lerp(1, 0.1, drain)} /></g> : null}
        {/* hazards */}
        {S.on('16.52s') ? <g opacity={hz('16.52s')}><Thermo x={1500} y={520} s={1.1} level={0.5 + 0.4 * Math.sin((S.f - S.at('16.52s')) / 6)} tc={mix(C.blue, C.red, 0.5 + 0.5 * Math.sin((S.f - S.at('16.52s')) / 6))} /></g> : null}
        {S.on('18.32s') ? <g opacity={hz('18.32s')}><Drop x={1500} y={680} s={1} /></g> : null}
        {S.on('19.28s') ? <g opacity={hz('19.28s')}><Rocket x={1500} y={850} s={1} /></g> : null}
      </Svg>
      {ISSUES.map(([t, k], i) => <Lb key={t} at={k} x={100} y={300 + i * 86} s={34} c={C.text}>{t}</Lb>)}
      <Lb at="14.56s" x={100} y={300 + 5 * 86 - 30} s={26} c={C.dim} wt={600} wrap w={420}>for where it's going</Lb>
      <Lb at="16.52s" x={1570} y={500} s={28} c={C.text} wt={600}>temperature swings</Lb>
      <Lb at="18.32s" x={1570} y={660} s={28} c={C.text} wt={600}>getting wet</Lb>
      <Lb at="19.28s" x={1570} y={830} s={28} c={C.text} wt={600}>going to space</Lb>
      <Lb at="11.04s" x={1600} y={312} s={28} c={C.text} wt={600}>drains fast</Lb>
      <Lb at="1.48s" x={760} y={860} s={26} c={C.gold} wt={600} out="21.36s">the product's housing</Lb>
      <Lb at="23.60s" x={700} y={860} s={34} c={C.text}>only what the job needs</Lb>
      <Lb at="21.36s" x={100} y={800} s={30} c={C.slate} wt={700}>custom board</Lb>
      <Illus x={100} y={960} t="illustration" at="1.48s" />
    </>
  );
};

// ---------------------------------------------------------------- S7-3: lost and gained; the chasm through a fisheye that relaxes
const FL = {x: 60, y: 220, w: 1800, h: 780};
const DOTS = Array.from({length: 1800}, (_, i) => {
  const v = Math.pow(rnd(`fy${i}`), 1.6);
  return {x: 30 + rnd(`fx${i}`) * (FL.w - 60), y: 20 + v * 380, r: 1.6 + 1.6 * v};
});
export const F24: React.FC = () => {
  const S = useS();
  const phaseA = 1 - S.ease('32.08s', 14);
  const lost = S.ease('5.96s', 14);
  const lost2 = S.ease('6.88s', 14);
  const close = S.ease('18.88s', 20);
  const shrink = S.ease('16.40s', 18);
  const fishIn = S.ease('32.56s', 12);
  const f0 = S.at('35.28s'), f1 = S.at('37.30s');
  const fov = S.f < f0 ? 2.3 : S.f > f1 ? 0 : 2.3 * (1 - clamp01((S.f - f0) / (f1 - f0)));
  const fishOn = S.on('32.56s') && fov > 0.01;
  const walls = S.ease('43.12s', 14);
  const UX = 900, UY = 670;
  return (
    <>
      <H color={C.blue} at="0.30s">Lost, gained, and the chasm</H>
      {phaseA > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: phaseA}}>
          <Svg>
            {/* the custom board */}
            <g opacity={S.lin('0.56s', 12)}>
              <g transform="translate(-420,0) scale(0.75)"><path d={CAV} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={5} /></g>
              {['M150,530 L220,530 L250,460 L370,460', 'M190,380 L290,380 L320,420 L440,420', 'M240,580 L400,580 L450,520'].map((d, i) => <path key={i} d={d} fill="none" stroke={C.copper} strokeWidth={4} />)}
            </g>
            {/* lost */}
            {S.on('3.60s') ? <g opacity={S.lin('3.60s', 10) * (1 - 0.7 * lost)}><rect x={80} y={700} width={420} height={90} rx={12} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="10 8" /></g> : null}
            {lost > 0 ? <Mark x={530} y={745} o={lost} /> : null}
            {S.on('6.88s') ? <g opacity={S.lin('6.88s', 10) * (1 - 0.7 * lost2)}><rect x={80} y={820} width={420} height={90} rx={12} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="10 8" /></g> : null}
            {lost2 > 0 ? <Mark x={530} y={865} o={lost2} /> : null}
            {/* gained: a stack under the code */}
            {S.on('9.52s') ? <g opacity={S.lin('9.52s', 10)}>
              <rect x={640} y={300} width={480} height={74} rx={12} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4} />
              <rect x={640} y={lerp(620, 470, close)} width={480} height={74} rx={12} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={4} />
            </g> : null}
            {S.on('13.36s') ? <g opacity={S.lin('13.36s', 10)} transform={`translate(0,${(1 - S.ease('13.36s', 12)) * -30})`}><rect x={640} y={386} width={480} height={74} rx={12} fill={rgba(C.teal, 0.22)} stroke={C.teal} strokeWidth={4} /></g> : null}
            {/* code size */}
            {S.on('15.56s') ? <g opacity={S.lin('15.56s', 10)}><rect x={1220} y={370} width={lerp(420, 240, shrink)} height={30} rx={8} fill={C.blue} fillOpacity={0.7} /></g> : null}
            {/* the external probe and its view */}
            <Arrow x1={1260} y1={770} x2={1390} y2={770} at="29.12s" color={C.teal} w={7} />
            {S.on('29.12s') ? <g opacity={S.lin('29.12s', 10)}><rect x={1190} y={740} width={70} height={60} rx={10} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} /></g> : null}
          </Svg>
          <Lb at="0.56s" x={110} y={636} s={28} c={C.slate}>custom board</Lb>
          <Lb at="3.60s" x={100} y={712} s={24} c={C.text} wt={600} wrap w={390}>programming and debugging hardware</Lb>
          <Lb at="6.88s" x={100} y={832} s={24} c={C.text} wt={600} wrap w={390}>simplified environments and frameworks</Lb>
          <Lb at="5.96s" x={570} y={726} s={28} c={C.red}>lost</Lb>
          <Lb at="9.52s" x={670} y={318} s={30} c={C.text}>your code</Lb>
          <Lb at="13.36s" x={670} y={404} s={30} c={C.text}>HAL <span style={{color: C.dim, fontWeight: 500}}>· hardware abstraction layer</span></Lb>
          <div style={{position: 'absolute', left: 670, top: lerp(620, 470, close) + 18, ...txt(30, 700, C.text), opacity: S.on('9.52s') ? S.lin('9.52s', 10) : 0}}>processor</div>
          <Lb at="21.60s" x={640} y={580} s={30} c={C.gold}>deterministic, real-time</Lb>
          <Lb at="18.88s" x={640} y={640} s={26} c={C.dim} wt={600}>nothing in between</Lb>
          <Lb at="15.56s" x={1220} y={310} s={30} c={C.text}>traditional compiler</Lb>
          <Lb at="16.40s" x={1220} y={410} s={26} c={C.blue} wt={600}>smaller, often faster code</Lb>
          <In at="24.56s" x={1220} y={480} from="pop"><Pill c={C.teal} s={30}>RTOS <span style={{color: C.dim, fontWeight: 500}}>optional</span></Pill></In>
          <In at="25.44s" x={1220} y={560} w={460}>
            <div style={{padding: '10px 18px', borderRadius: 12, border: `2.5px solid ${rgba(C.text, 0.6)}`, background: rgba(C.panel2, 0.8)}}>
              <div style={txt(26, 700, C.text)}>licence: easier to understand</div>
              {[0, 1].map(i => <div key={i} style={{height: 8, borderRadius: 4, background: rgba(C.text, 0.25), marginTop: 10, width: `${80 - i * 25}%`}} />)}
            </div>
          </In>
          <Lb at="29.12s" x={1150} y={820} s={26} c={C.dim} wt={600}>external probe</Lb>
          <In at="30.40s" x={1400} y={690} w={420}>
            <div style={{padding: '12px 18px', borderRadius: 12, border: `2.5px solid ${C.teal}`, background: '#0d1016'}}>
              <div style={{...txt(24, 500, C.dim, true), textDecoration: 'line-through'}}>printf(…);</div>
              <div style={{...txt(24, 600, C.teal, true), marginTop: 8}}>every variable</div>
              <div style={{...txt(24, 600, C.teal, true)}}>memory, step by step</div>
            </div>
          </In>
          <Illus x={1600} y={950} t="illustration" at="25.44s" />
        </div>
      ) : null}
      {/* the chasm, seen from the desk */}
      {fishIn > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: 1}}>
          <Fx x={FL.x} y={FL.y} w={FL.w} h={FL.h} effects={fishOn ? [fisheye({fieldOfView: Math.min(Math.PI - 0.01, Math.max(0, fov)), center: [UX / FL.w, UY / FL.h], radius: 1.3, zoom: 1})] : []}>
            <svg width={FL.w} height={FL.h} style={{position: 'absolute', left: 0, top: 0}}>
              <rect width={FL.w} height={FL.h} fill="#12151b" />
              {DOTS.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={C.slate} opacity={0.75} />)}
              <line x1={UX - 220} y1={UY + 36} x2={UX + 220} y2={UY + 36} stroke={C.dim} strokeWidth={5} strokeLinecap="round" />
              <Unit x={UX} y={UY} s={1.1} bug={0} />
            </svg>
          </Fx>
          <div style={{position: 'absolute', left: FL.x, top: FL.y, width: FL.w, height: FL.h, background: C.bg, opacity: 1 - fishIn, pointerEvents: 'none'}} />
        </div>
      ) : null}
      <Lb at="35.28s" d={40} x={1300} y={FL.y + 420} s={30} c={C.slate}>a million in the field</Lb>
      <Lb at="35.28s" d={50} x={UX + FL.x - 300} y={FL.y + UY - 210} w={600} center s={40} c={C.gold}>the chasm</Lb>
      <Lb at="35.28s" d={40} x={UX + FL.x + 60} y={FL.y + UY + 52} s={26} c={C.dim} wt={600}>one unit on your desk</Lb>
      <In at="37.76s" x={UX + FL.x - 520} y={FL.y + UY - 30} from="pop"><Pill c={C.green} s={26}>worked once, in perfect conditions</Pill></In>
      {S.on('43.12s') ? <Svg><g opacity={S.lin('43.12s', 8)}><MiniRows x={1300} y={FL.y + 80} s={1} wall={lerp(6.5, 4.6, walls)} /></g></Svg> : null}
      <Illus x={FL.x + 20} y={FL.y + FL.h - 50} t="illustration" at="32.56s" />
    </>
  );
};
