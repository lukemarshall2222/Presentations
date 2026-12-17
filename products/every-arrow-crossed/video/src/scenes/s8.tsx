// Scenes for section 8: Models (S8-1, S8-2)
import React from 'react';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {C, FONT, MONO, rgba, useS, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {useP, txt, lerp, clamp01, mix, Lab, Cap, Tick, Q, Flame, Dock, Out, Ch} from '../motifs';

// ---------------------------------------------------------------- S8-1 · What makes a model adequate? the drill tower beside the building
const Tower: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g opacity={o} stroke={C.slate} strokeWidth={4} fill="none" strokeLinejoin="round">
    <rect x={x} y={y} width={200} height={460} fill={rgba(C.slate, 0.06)} />
    {[1, 2, 3, 4].map(k => <line key={k} x1={x} y1={y + k * 92} x2={x + 200} y2={y + k * 92} strokeWidth={2.5} opacity={0.6} />)}
    {[0, 1, 2, 3, 4].map(k => <rect key={'w' + k} x={x + 30} y={y + 24 + k * 92} width={44} height={40} strokeWidth={3} />)}
    <path d={`M${x + 200},${y + 460} L${x + 260},${y + 460} L${x + 260},${y + 120} L${x + 200},${y + 120}`} strokeWidth={3} />
    {Array.from({length: 9}, (_, k) => <line key={'s' + k} x1={x + 200} y1={y + 150 + k * 34} x2={x + 260} y2={y + 134 + k * 34} strokeWidth={2} opacity={0.7} />)}
  </g>
);
const Building: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g opacity={o} stroke={C.blue} strokeWidth={4} fill="none" strokeLinejoin="round">
    <rect x={x} y={y} width={380} height={380} fill={rgba(C.blue, 0.06)} />
    {[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => <rect key={`${r}${c}`} x={x + 26 + c * 90} y={y + 24 + r * 86} width={54} height={46} strokeWidth={2.5} />))}
    <rect x={x + 160} y={y + 320} width={60} height={60} strokeWidth={3} />
  </g>
);
const Thread: React.FC<{x: number; y: number; kind: number; o?: number}> = ({x, y, kind, o = 1}) => {
  const pitch = [14, 24, 9][kind], amp = [10, 14, 6][kind];
  const pts = Array.from({length: Math.floor(70 / pitch) * 2 + 1}, (_, k) => `${x + 60 + (k * pitch) / 2},${y + (k % 2 ? amp : -amp)}`).join(' ');
  return (
    <g opacity={o} fill="none" stroke={C.slate} strokeWidth={4}>
      <path d={`M${x - 120},${y - 30} L${x + 60},${y - 30} L${x + 60},${y + 30} L${x - 120},${y + 30}`} fill={rgba(C.slate, 0.08)} />
      {kind === 2 ? <rect x={x + 60} y={y - 22} width={70} height={44} rx={4} /> : <polyline points={pts} strokeWidth={3} />}
      {kind === 2 ? [0, 1, 2, 3, 4].map(k => <line key={k} x1={x + 70 + k * 13} y1={y - 22} x2={x + 70 + k * 13} y2={y + 22} strokeWidth={2} />) : null}
    </g>
  );
};
export const F20: React.FC = () => {
  const {S, e, l} = useP();
  const chs: Ch[] = [{n: 1, at: 's1', q: 'What makes a model adequate?'}, {n: 2, at: 's3', q: 'Common models and frameworks'}];
  const TX = 360, TY = 300, BX = 960, BY = 380;
  const join = e('6.96s', 18);
  const fl = S.on('13.52s') ? S.sp('13.52s') : 0;
  const haze = e('21.04s', 30);
  const screw = (i: number) => (S.on('33.12s', i * 18) ? S.ease('33.12s', 16, i * 18) : 0);
  const line = e('33.12s', 20, 54);
  const HX = [520, 960, 1400];
  return (
    <>
      <Dock area={0} at="0.56s" chs={chs} />
      <Out k="s3">
        <Svg>
          {S.on('4.08s') ? <Tower x={TX} y={TY} o={l('4.08s', 12)} /> : null}
          {S.on('4.08s') ? <Building x={BX} y={BY} o={l('4.08s', 12, 6)} /> : null}
          {join > 0 ? <line x1={TX + 266} y1={480} x2={lerp(TX + 266, BX - 6, join)} y2={480} stroke={C.teal} strokeWidth={5} /> : null}
          {fl > 0 ? <Flame x={TX + 100} y={TY + 250} s={fl} /> : null}
          {fl > 0 ? <Flame x={BX + 190} y={BY + 210} s={fl} /> : null}
          {haze > 0 ? (
            <g>
              <rect x={800} y={900} width={110} height={70} rx={10} fill={rgba(C.dim, 0.35 * (1 - haze))} />
              {[0, 1, 2, 3].map(k => <line key={'v' + k} x1={lerp(800, 822, haze) + k * lerp(37, 22, haze)} y1={lerp(900, 910, haze)} x2={lerp(800, 822, haze) + k * lerp(37, 22, haze)} y2={lerp(970, 960, haze)} stroke={C.dim} strokeWidth={2} opacity={haze} />)}
              {[0, 1, 2, 3].map(k => <line key={'h' + k} x1={lerp(800, 822, haze)} y1={lerp(900, 910, haze) + k * lerp(23, 16, haze)} x2={lerp(910, 888, haze)} y2={lerp(900, 910, haze) + k * lerp(23, 16, haze)} stroke={C.dim} strokeWidth={2} opacity={haze} />)}
            </g>
          ) : null}
          {S.on('25.88s') ? <Q x={TX + 450} y={620} s={70} o={l('25.88s', 10)} /> : null}
        </Svg>
        {S.on('4.08s') ? <Illus x={TX} y={TY + 474} at="4.08s" /> : null}
        <Lab x={TX + 130} y={258} a="c" at="4.08s" s={28} c={C.slate} w={700}>drill tower</Lab>
        <Lab x={BX + 190} y={BY - 44} a="c" at="4.08s" d={6} s={28} c={C.blue} w={700}>the building</Lab>
        <Lab x={TX + 445} y={360} a="c" at="6.96s" s={28} c={C.teal} w={700} maxW={330}>adequate for what the verifiers need</Lab>
        {(['10.88s', '13.52s', '21.04s'] as const).map((k, i) => (
          <Lab key={k} x={TX - 20} y={810 + i * 50} at={k} s={32} w={700}>
            <svg width={34} height={30} style={{verticalAlign: -4, marginRight: 10}}><Tick x={16} y={15} s={28} /></svg>
            {['an analysis tool', 'the same emergent behavior', 'shrinks the state space'][i]}
          </Lab>
        ))}
        <Lab x={1400} y={560} at="25.88s" s={32} c={C.amber} w={700} maxW={420}>when is it adequate? still open</Lab>
      </Out>
      {/* challenge 2: standard couplings */}
      <Svg>
        {S.on('30.16s') ? HX.map((x, i) => (
          <g key={i} opacity={l('30.16s', 12, i * 4)}>
            <Thread x={x - 60} y={600} kind={i} />
            {screw(i) > 0 ? (
              <g transform={`translate(${lerp(140, 0, screw(i))} 0)`} opacity={screw(i)}>
                <rect x={x + 10} y={562} width={96} height={76} rx={10} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={4} />
                {[0, 1, 2].map(k => <line key={k} x1={x + 30 + k * 24} y1={562} x2={x + 30 + k * 24} y2={638} stroke={C.slate} strokeWidth={2.5} transform={`rotate(${(1 - screw(i)) * 40} ${x + 58} 600)`} />)}
                <line x1={x + 58} y1={638} x2={x + 58} y2={780} stroke={C.slate} strokeWidth={6} />
              </g>
            ) : null}
          </g>
        )) : null}
        {line > 0 ? <line x1={HX[0] + 58} y1={780} x2={lerp(HX[0] + 58, HX[2] + 58, line)} y2={780} stroke={C.teal} strokeWidth={8} strokeLinecap="round" /> : null}
      </Svg>
      {S.on('30.16s') ? <Illus x={360} y={470} at="30.16s" /> : null}
      <Cap x={960} y={470} a="c" at="30.16s" d={10} s={30}>three systems, three different threads</Cap>
      <Lab x={1010} y={820} a="c" at="33.12s" d={54} s={36} c={C.teal} w={700}>one way to evaluate</Lab>
      <Lab x={1010} y={880} a="c" at="36.72s" s={36} c={C.teal} w={700}>one way to interface</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S8-2 · Black boxes and missing pieces: a box known only by its shadow
const BOX_D = 'M30,90 L190,90 L190,250 L150,250 L150,290 L70,290 L70,250 L30,250 Z M60,90 L60,50 L68,50 L68,90 Z M190,140 L230,140 L230,200 L190,200 Z';
export const F21: React.FC = () => {
  const {S, e, l} = useP();
  const chs: Ch[] = [{n: 3, at: '0.88s', q: 'A model from observations alone?'}, {n: 4, at: '0.88s', show: 's2', q: 'Find what hasn\'t been captured', ring: '41.44s', ringT: 'no existing solution'}];
  const FX = {x: 420, y: 300, w: 1100, h: 380};
  const SH = 720; // shadow offset
  const cover = e('8.00s', 16);
  const throwP = e('11.76s', 18);
  const fxOn = S.on('11.76s') && !S.on('13.80s');
  const traced = e('14.64s', 30);
  const smallV = e('16.52s', 18), apart = e('20.88s', 16);
  const out1 = 's2';
  const sky = S.on('32.32s') ? clamp01((S.f - S.at('32.32s')) / (S.at('34.96s') - S.at('32.32s'))) : 0;
  const season = S.on('34.96s') ? clamp01((S.f - S.at('34.96s')) / 40) : 0;
  const swap = e('38.56s', 18);
  const hue = (t: number) => mix(mix('#ffcf9a', '#fff6dc', clamp01(t * 2)), '#ff8a5c', clamp01(t * 2 - 1));
  return (
    <>
      <Dock area={0} at={-30} chs={chs} />
      <Out k={out1}>
        {/* wall panel and the light */}
        {S.on('11.76s') ? (
          <Svg>
            <g opacity={l('11.76s', 10)}>
              <rect x={FX.x + SH - 30} y={FX.y + 30} width={360} height={FX.h - 20} rx={12} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
              <circle cx={330} cy={FX.y + 170} r={26} fill={rgba(C.gold, 0.6)} stroke={C.slate} strokeWidth={3} />
              <path d={`M356,${FX.y + 150} L${FX.x + SH - 30},${FX.y + 40} M356,${FX.y + 190} L${FX.x + SH - 30},${FX.y + FX.h - 10}`} stroke={rgba(C.gold, 0.25)} strokeWidth={2} />
            </g>
          </Svg>
        ) : null}
        {S.on('6.08s') ? (
          <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={fxOn ? [dropShadow({radius: lerp(24, 6, throwP), offsetX: Math.round(SH * throwP), offsetY: 0, opacity: 1, color: '#3fd6c6'})] : []}>
            <svg width={FX.w} height={FX.h} style={{position: 'absolute', left: 0, top: 0, opacity: l('6.08s', 14)}}>
              <path d={BOX_D} fill="#06080f" stroke={rgba(C.line, 0.7)} strokeWidth={1.5} />
            </svg>
          </Fx>
        ) : null}
        <Svg>
          {S.on('13.80s') ? <path d={BOX_D} transform={`translate(${FX.x + SH} ${FX.y})`} fill={C.teal} opacity={0.95} /> : null}
          {traced > 0 ? <path d={BOX_D} transform={`translate(${FX.x + SH} ${FX.y})`} fill="none" stroke={C.violet} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - traced} /> : null}
          {cover > 0 ? <rect x={FX.x + 10} y={lerp(FX.y - 300, FX.y + 30, cover)} width={260} height={290} rx={10} fill="#10162c" stroke={C.slate} strokeWidth={3} opacity={Math.min(1, cover * 2)} /> : null}
          {smallV > 0 ? (
            <g opacity={smallV} fill="none" strokeWidth={8} strokeLinecap="round">
              <path d={`M420,800 L${520 - 40 * apart},960`} stroke={C.violet} />
              <path d={`M${520 + 40 * apart},960 L620,800`} stroke={C.blue} />
            </g>
          ) : null}
        </Svg>
        {S.on('6.08s') ? <Illus x={FX.x} y={FX.y - 50} at="6.08s" /> : null}
        <Lab x={FX.x + 140} y={FX.y + 330} a="c" at="8.00s" s={28} c={C.dim} w={700}>design hidden</Lab>
        <Lab x={FX.x + SH + 150} y={FX.y + FX.h + 10} a="c" at="11.76s" s={28} c={C.teal} w={700} out="14.64s">observations only</Lab>
        <Lab x={FX.x + SH + 150} y={FX.y + FX.h + 10} a="c" at="14.64s" s={32} c={C.violet} w={700}>precise enough for formal analysis?</Lab>
        <Lab x={660} y={840} at="20.88s" s={32} w={700} maxW={560}>design here, testing there</Lab>
        <Lab x={420} y={970} a="c" at="16.52s" s={26} c={C.violet} w={700}>design</Lab>
        <Lab x={620} y={970} a="c" at="16.52s" s={26} c={C.blue} w={700}>testing</Lab>
      </Out>
      {/* challenge 4: what the model left out */}
      <Svg>
        {S.on('26.04s') ? (
          <g opacity={l('26.04s', 12)}>
            <rect x={330} y={300} width={560} height={420} rx={14} fill={C.panel} stroke={C.violet} strokeWidth={4} />
            <circle cx={460} cy={440} r={40} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={3} />
            <rect x={580} y={400} width={110} height={80} rx={8} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={3} />
            <path d="M440,640 L520,560 L600,640 Z" fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={3} />
            <rect x={700} y={560} width={120} height={60} rx={8} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={3} />
          </g>
        ) : null}
        {S.on('32.32s') ? (
          <g opacity={l('32.32s', 10)}>
            <defs>
              <linearGradient id="day" x1="0" x2="1"><stop offset="0" stopColor={hue(sky * 0.5)} /><stop offset="1" stopColor={hue(0.5 + sky * 0.5)} /></linearGradient>
              <linearGradient id="yr" x1="0" x2="1"><stop offset="0" stopColor={mix('#ffe7b8', '#cfe0ff', season)} /><stop offset="1" stopColor={mix('#fff6dc', '#ffb36b', season)} /></linearGradient>
            </defs>
            <rect x={1000} y={330} width={800} height={80} rx={12} fill="url(#day)" stroke={C.amber} strokeWidth={3} />
            {S.on('34.96s') ? <rect x={1000} y={470} width={800} height={80} rx={12} fill="url(#yr)" stroke={C.amber} strokeWidth={3} opacity={l('34.96s', 10)} /> : null}
          </g>
        ) : null}
        {S.on('36.56s') ? (
          <g opacity={l('36.56s', 12)}>
            <rect x={1000} y={680} width={360} height={150} rx={10} fill={C.panel2} stroke={C.blue} strokeWidth={3} />
            <rect x={1440} y={680} width={360} height={150} rx={10} fill={C.panel2} stroke={C.blue} strokeWidth={3} transform={`translate(${-80 * e('36.56s', 16)} 0)`} />
            <defs>
              <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse"><line x1="0" y1="14" x2="14" y2="0" stroke={C.slate} strokeWidth="2.5" /></pattern>
              <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="3" fill={C.slate} /></pattern>
            </defs>
            <rect x={lerp(1040, 1520, swap)} y={720} width={90} height={70} rx={6} fill="url(#hatch)" stroke={C.slate} strokeWidth={2} />
            <rect x={lerp(1520, 1040, swap)} y={720} width={90} height={70} rx={6} fill="url(#dots)" stroke={C.slate} strokeWidth={2} />
            <ellipse cx={1380} cy={755} rx={lerp(16, 10, swap)} ry={lerp(30, 64, swap)} fill={rgba(C.amber, 0.5)} stroke={C.amber} strokeWidth={3} opacity={e('36.56s', 16)} />
          </g>
        ) : null}
      </Svg>
      <Lab x={610} y={735} a="c" at="26.04s" s={28} c={C.violet} w={700}>the model</Lab>
      {S.on('26.04s') ? <Illus x={330} y={250} at="26.04s" /> : null}
      <Lab x={1000} y={282} at="32.32s" s={28} c={C.amber} w={700}>daylight · time of day</Lab>
      <Lab x={1000} y={556} at="34.96s" s={28} c={C.amber} w={700}>daylight · time of year</Lab>
      <Lab x={1000} y={845} at="36.56s" s={28} c={C.blue} w={700}>spacecraft contact · depends on the materials</Lab>
    </>
  );
};
