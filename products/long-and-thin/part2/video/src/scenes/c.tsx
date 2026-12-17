// Chapters 2 and 3 (first half): structure; skip connections and gates; sequences; recurrent networks.
import React from 'react';
import {lightTrail} from '@remotion/effects/light-trail';
import {rings} from '@remotion/effects/rings';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS} from '../kit';
import {Fx, Illus, Lbl, Txt, lerp, clamp01, rnd, TEMPS, STREAM, RNN_SHRINK, RNN_GROW, RNN_STEPS} from './_shared';

// ---------------------------------------------------------------- S0201 Searching for structure
const DNC_ERR = [0.82, 0.61, 0.43, 0.28];
const SCORES = [0.71, 0.84, 0.62, 0.9, 0.58, 0.77];
const TOKENS = ['conv 3×3', '→ pool', '→ conv 5×5', '→ fc 128', '→ softmax'];
export const S0201: React.FC = () => {
  const S = useS();
  const nh = S.on('dnc') ? Math.max(0, Math.min(3, Math.floor((S.f - S.at('dnc', 10)) / 40))) : 0;
  const nc = S.on('cascade', 20) ? Math.min(3, 1 + Math.floor((S.f - S.at('cascade', 20)) / 60)) : 0;
  const best = SCORES.indexOf(Math.max(...SCORES));
  const weak = [...SCORES].map((s, i) => [s, i]).sort((a, b) => a[0] - b[0]).slice(0, 2).map(p => p[1]);
  const pbt = S.on('pbt', 40);
  const ntok = S.on('search', 20) ? Math.min(TOKENS.length, 1 + Math.floor((S.f - S.at('search', 20)) / 18)) : 0;
  const hy = (n: number, i: number) => 420 + (i - (n - 1) / 2) * 60;
  const cin = (i: number) => 330 + i * 90, cx = (k: number) => 1170 + k * 150;
  return (
    <>
      <H color={C.teal}>Searching for structure</H>
      {/* dynamic node creation */}
      <Svg>
        <g opacity={S.lin('dnc', 12)}>
          {[0, 1, 2].map(i => Array.from({length: nh + 2}, (_, j) => <line key={`${i}_${j}`} x1={200} y1={hy(3, i)} x2={400} y2={hy(nh + 2, j)} stroke={j === nh + 1 && nh > 0 ? C.teal : rgba(C.slate, 0.4)} strokeWidth={1.5} />))}
          {Array.from({length: nh + 2}, (_, j) => <line key={'o' + j} x1={400} y1={hy(nh + 2, j)} x2={600} y2={420} stroke={rgba(C.slate, 0.4)} strokeWidth={1.5} />)}
          {[0, 1, 2].map(i => <circle key={i} cx={200} cy={hy(3, i)} r={16} fill={C.panel2} stroke={C.slate} strokeWidth={2.5} />)}
          {Array.from({length: nh + 2}, (_, j) => <circle key={j} cx={400} cy={hy(nh + 2, j)} r={16} fill={j === nh + 1 && nh > 0 ? rgba(C.teal, 0.6) : C.panel2} stroke={j === nh + 1 && nh > 0 ? C.teal : C.slate} strokeWidth={2.5} />)}
          <circle cx={600} cy={420} r={16} fill={C.panel2} stroke={C.slate} strokeWidth={2.5} />
          <rect x={690} y={560 - 240 * DNC_ERR[nh]} width={40} height={240 * DNC_ERR[nh]} fill={DNC_ERR[nh] > 0.3 ? C.red : C.green} />
          <line x1={680} y1={560 - 240 * 0.3} x2={740} y2={560 - 240 * 0.3} stroke={C.dim} strokeWidth={2} strokeDasharray="5 4" />
          <line x1={680} y1={560} x2={740} y2={560} stroke={C.dim} strokeWidth={2} />
        </g>
      </Svg>
      <Lbl at="dnc" d={4} x={180} y={600} c={C.teal} s={22}>dynamic node creation</Lbl>
      <Lbl at="dnc" d={4} x={670} y={580} c={C.dim} s={20}>error</Lbl>
      {/* cascade correlation */}
      {S.on('cascade') ? <Svg>
        {[0, 1, 2].map(i => <circle key={i} cx={1000} cy={cin(i)} r={16} fill={C.panel2} stroke={C.slate} strokeWidth={2.5} />)}
        {Array.from({length: nc}, (_, k) => { const frozen = k < nc - 1; const c = frozen ? rgba(C.blue, 0.35) : C.teal; return <g key={k}>
          {[0, 1, 2].map(i => <line key={i} x1={1000} y1={cin(i)} x2={cx(k)} y2={420 + k * 30} stroke={c} strokeWidth={2} strokeDasharray={frozen ? '6 5' : undefined} />)}
          {Array.from({length: k}, (_, j) => <line key={'p' + j} x1={cx(j)} y1={420 + j * 30} x2={cx(k)} y2={420 + k * 30} stroke={c} strokeWidth={2} strokeDasharray={frozen ? '6 5' : undefined} />)}
          <line x1={cx(k)} y1={420 + k * 30} x2={1700} y2={420} stroke={rgba(C.slate, 0.5)} strokeWidth={1.5} />
          <circle cx={cx(k)} cy={420 + k * 30} r={18} fill={frozen ? rgba(C.blue, 0.25) : rgba(C.teal, 0.55)} stroke={frozen ? C.blue : C.teal} strokeWidth={2.5} />
        </g>; })}
        <circle cx={1700} cy={420} r={16} fill={C.panel2} stroke={C.slate} strokeWidth={2.5} />
      </Svg> : null}
      <Lbl at="cascade" d={4} x={980} y={600} c={C.teal} s={22}>cascade correlation: each unit a new layer</Lbl>
      <Lbl at="cascade" d={80} x={1170} y={260} c={C.blue} s={20}>old weights frozen (dashed)</Lbl>
      {/* AutoML */}
      {SCORES.map((sc, i) => { const copied = pbt && weak.includes(i); const v = copied ? SCORES[best] - 0.02 : sc; return (
        <In key={i} at="automl" d={i * 8} x={140 + i * 190} y={690}>
          <div style={{width: 170, height: 200, borderRadius: 14, background: C.panel, border: `2px solid ${copied ? C.gold : i === best && pbt ? C.green : C.line}`, position: 'relative', color: C.text}}>
            <svg width={170} height={120} style={{position: 'absolute', left: 0, top: 10}}>{[0, 1, 2].map(l => Array.from({length: 3 + ((i + l + (copied ? best : 0)) % 3)}, (_, u) => <circle key={`${l}_${u}`} cx={40 + l * 45} cy={20 + u * 22} r={7} fill={C.panel2} stroke={C.slate} strokeWidth={2} />))}</svg>
            <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: MONO, fontSize: 28, color: copied ? C.gold : C.text}}>{v.toFixed(2)}</div>
          </div>
        </In>
      ); })}
      <Lbl at="automl" d={4} x={140} y={650} c={C.text} s={22}>AutoML: six models training at once (scores illustrative)</Lbl>
      <Lbl at="pbt" d={40} x={140} y={900} c={C.gold} s={22}>population-based training: the weakest copy the best</Lbl>
      {S.on('search') ? <div style={{position: 'absolute', left: 1330, top: 690, width: 450, height: 200, borderRadius: 14, background: C.panel, border: `2px solid ${C.violet}`, color: C.text, padding: 18, boxSizing: 'border-box', opacity: S.lin('search', 12)}}>
        <div style={{fontFamily: MONO, fontSize: 24, color: C.text, lineHeight: 1.4}}>{TOKENS.slice(0, ntok).join(' ')}</div>
      </div> : null}
      <Lbl at="search" d={10} x={1330} y={900} c={C.violet} s={22}>architecture search writes the network</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Skip connections and gates (lightTrail)
const BX = (i: number) => 300 + i * 170, BY = 600;
const arc = (t: number): [number, number] => { const x0 = BX(0) + 20, x1 = BX(7) + 20, y0 = BY - 70, yc = 200; const u = 1 - t; return [u * u * x0 + 2 * u * t * ((x0 + x1) / 2) + t * t * x1, u * u * y0 + 2 * u * t * yc + t * t * y0]; };
export const S0202: React.FC = () => {
  const S = useS();
  const back = S.on('back');
  const cyc = back ? (S.f - S.at('back')) % 120 : (S.f - S.at('skip', 20)) % 120;
  const live = S.on('skip', 20) && (back ? S.f < S.at('gate') : true);
  const t = clamp01(cyc / 60);
  const tt = back ? 1 - t : t;
  const [dx, dy] = arc(tt);
  const step = Math.min(7, Math.floor((cyc / 110) * 8));
  const longI = back ? 7 - step : step;
  const longR = back ? 16 * 0.62 ** step : 14;
  const FX = {x: 260, y: 170, w: 1400, h: 420};
  const g = S.ease('gate', 30, 20);
  return (
    <>
      <H color={C.teal}>Skip connections and gates</H>
      <Svg>
        {Array.from({length: 8}, (_, i) => <rect key={i} x={BX(i)} y={BY - 70} width={40} height={140} rx={8} fill={C.panel2} stroke={C.slate} strokeWidth={2} />)}
        {Array.from({length: 7}, (_, i) => <line key={i} x1={BX(i) + 40} y1={BY} x2={BX(i + 1)} y2={BY} stroke={C.slate} strokeWidth={3} />)}
        <path d={Array.from({length: 41}, (_, i) => { const [x, y] = arc(i / 40); return `${i ? 'L' : 'M'}${x},${y}`; }).join('')} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('skip', 14)} />
        {live ? <circle cx={BX(longI) + 20} cy={BY} r={longR} fill={back ? C.red : C.teal} /> : null}
        {S.on('gate') ? <g opacity={g}><circle cx={arc(0.5)[0]} cy={arc(0.5)[1]} r={30} fill={C.violet} /><text x={arc(0.5)[0]} y={arc(0.5)[1] + 10} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={28}>σ</text></g> : null}
      </Svg>
      {live ? <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={[lightTrail({direction: back ? 0 : 180, distance: 140, intensity: 1.4, decay: 0.92, samples: 32, color: back ? C.red : C.gold})]}>
        <svg width={FX.w} height={FX.h} style={{position: 'absolute', left: 0, top: 0}}><circle cx={dx - FX.x} cy={dy - FX.y} r={16} fill={back ? C.red : '#fff3c4'} /></svg>
      </Fx> : null}
      <Lbl at="skip" d={10} x={BX(0)} y={BY + 90} c={C.slate} s={22}>the long path: every layer</Lbl>
      <Lbl at="skip" d={20} x={arc(0.5)[0] - 330} y={318} c={C.gold} s={22}>the shortcut</Lbl>
      <Lbl at="resid" d={10} x={arc(0.5)[0] + 160} y={318} c={C.gold} s={22}>main prediction</Lbl>
      <Lbl at="resid" d={30} x={BX(3)} y={BY + 90} c={C.text} s={22}>+ the residual</Lbl>
      <Lbl at="back" d={30} x={BX(0)} y={BY + 140} c={C.red} s={22}>the error returns along the shortcut at full strength; the long path's fades</Lbl>
      <In at="back" d={200} x={BX(0)} y={BY + 200}><Chip color={C.red} size={26}>residual networks: 152 layers trained</Chip></In>
      <Lbl at="gate" d={40} x={arc(0.5)[0] - 220} y={250} c={C.violet} s={22}>gate: a learned sigmoid weighs the paths</Lbl>
      <In at="gate" d={80} x={1100} y={BY + 200}><Chip color={C.violet} size={26}>highway network</Chip></In>
    </>
  );
};

// ---------------------------------------------------------------- S0301 Sequences and windows
const Card: React.FC<{x: number; at: string; title: string; children?: React.ReactNode}> = ({x, at, title, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return <div style={{position: 'absolute', left: x, top: 250, width: 540, height: 300, borderRadius: 18, background: C.panel, border: `2px solid ${C.line}`, opacity: S.lin(at, 12), color: C.text}}>
    <div style={{position: 'absolute', left: 22, top: 14, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.text}}>{title}</div>{children}
  </div>;
};
export const S0301: React.FC = () => {
  const S = useS();
  const sh = S.on('tdn', 20) ? (S.f - S.at('tdn', 20)) / 18 : 0;
  const off = Math.floor(sh);
  return (
    <>
      <H color={C.violet}>Sequences and windows</H>
      <Card x={140} at="rec" title="Recognition">
        <svg width={540} height={300} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={Array.from({length: 120}, (_, i) => `${i ? 'L' : 'M'}${40 + i * 3},${170 + Math.sin(i * 0.7) * 40 * Math.sin(i * 0.05) ** 2}`).join('')} fill="none" stroke={C.teal} strokeWidth={2.5} />
          <path d="M420,170 L450,170" stroke={C.dim} strokeWidth={3} /><text x={460} y={180} fill={C.text} fontFamily={FONT} fontSize={30} fontWeight={700}>"yes"</text>
        </svg>
      </Card>
      <Card x={740} at="repro" title="Reproduction">
        <svg width={540} height={300} style={{position: 'absolute', left: 0, top: 0}}>
          {TEMPS.map((t, i) => <rect key={i} x={50 + i * 55} y={260 - (t - 10) * 14} width={40} height={(t - 10) * 14} fill={C.amber} />)}
          <rect x={50 + 7 * 55} y={260 - 11 * 14} width={40} height={11 * 14} fill="none" stroke={C.amber} strokeWidth={2.5} strokeDasharray="6 5" />
          <text x={50 + 7 * 55 + 20} y={260 - 11 * 14 - 10} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontSize={26}>?</text>
          <text x={50} y={290} fill={C.dim} fontFamily={FONT} fontSize={18}>seven days, then tomorrow (illustration)</text>
        </svg>
      </Card>
      <Card x={1340} at="assoc" title="Association">
        <div style={{position: 'absolute', left: 30, top: 100, fontFamily: FONT, fontSize: 30, color: C.text}}>The cat sleeps.</div>
        <div style={{position: 'absolute', left: 30, top: 150, fontFamily: FONT, fontSize: 30, color: C.dim}}>↓</div>
        <div style={{position: 'absolute', left: 30, top: 200, fontFamily: FONT, fontSize: 30, color: C.teal}}>Le chat dort.</div>
      </Card>
      {S.on('tdn') ? <Svg>
        {Array.from({length: 12}, (_, i) => { const v = STREAM[(i + off) % STREAM.length]; const inWin = i >= 7; return <g key={i} opacity={S.lin('tdn', 12)}>
          <rect x={180 + i * 90} y={640} width={80} height={120} rx={8} fill={C.panel2} stroke={inWin ? C.gold : C.line} strokeWidth={inWin ? 3 : 2} />
          <line x1={190 + i * 90} y1={700} x2={250 + i * 90} y2={700} stroke={C.dim} strokeWidth={1} />
          <circle cx={220 + i * 90} cy={700 - v * 50} r={9} fill={C.teal} />
          {inWin ? <line x1={220 + i * 90} y1={760} x2={1500} y2={880} stroke={rgba(C.gold, 0.7)} strokeWidth={2} /> : null}
        </g>; })}
        <circle cx={1500} cy={880} r={26} fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={3} opacity={S.lin('tdn', 12)} />
      </Svg> : null}
      <Lbl at="tdn" d={10} x={180} y={600} c={C.text} s={22}>time-delay network: the stream shifts along a delay line ←</Lbl>
      <Lbl at="tdn" d={30} x={810} y={790} c={C.gold} s={22}>a window of five, all at once</Lbl>
      <In at="fixed" x={180} y={880}><Chip color={C.red} size={26}>fixed window length</Chip></In>
    </>
  );
};

// ---------------------------------------------------------------- S0302 Recurrent networks (rings)
const UX = (k: number) => 180 + k * 76, UY = 560;
const LOGH = (v: number) => 30 * (Math.log10(v) + 6);
export const S0302: React.FC = () => {
  const S = useS();
  const unf = S.ease('unfold', 40);
  const tF = S.on('fade', 20) ? clamp01((S.f - S.at('fade', 20)) / 200) : 0;
  const jF = Math.min(RNN_STEPS, Math.floor(tF * RNN_STEPS));
  const tG = S.on('grow', 10) ? clamp01((S.f - S.at('grow', 10)) / 120) : 0;
  const jG = Math.min(RNN_STEPS, Math.floor(tG * RNN_STEPS));
  const base = 960;
  const pulseV = RNN_SHRINK[jF];
  const rr = 18 + 70 * clamp01(LOGH(pulseV) / 180);
  const px = UX(RNN_STEPS - jF);
  return (
    <>
      <H color={C.violet}>Recurrent networks</H>
      <Svg>
        <g opacity={1 - unf}>
          <circle cx={300} cy={380} r={40} fill={rgba(C.teal, 0.3)} stroke={C.teal} strokeWidth={3} />
          <path d="M325,350 C 380,260 220,260 275,350" fill="none" stroke={C.gold} strokeWidth={4} />
          <line x1={300} y1={500} x2={300} y2={425} stroke={C.slate} strokeWidth={3} />
        </g>
        {S.on('unfold') ? Array.from({length: RNN_STEPS + 1}, (_, k) => <g key={k} opacity={S.lin('unfold', 10, k * 2)}>
          <circle cx={UX(k)} cy={UY} r={18} fill={rgba(C.teal, 0.3)} stroke={C.teal} strokeWidth={2.5} />
          {k < RNN_STEPS ? <><line x1={UX(k) + 18} y1={UY} x2={UX(k + 1) - 18} y2={UY} stroke={C.gold} strokeWidth={3} /><text x={UX(k) + 38} y={UY - 12} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={16}>r</text></> : null}
          <line x1={UX(k)} y1={UY + 50} x2={UX(k)} y2={UY + 18} stroke={C.slate} strokeWidth={2} />
        </g>) : null}
        {S.on('fade') ? <g>
          {[1e-6, 1e-3, 1, 1e3].map(v => <g key={v}><line x1={150} y1={base - LOGH(v)} x2={1740} y2={base - LOGH(v)} stroke={rgba(C.dim, 0.3)} strokeWidth={1} strokeDasharray="4 6" /><text x={140} y={base - LOGH(v) + 6} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={16}>{v >= 1 ? v.toLocaleString('en-US') : v === 1e-3 ? '0.001' : '1e-6'}</text></g>)}
          {Array.from({length: jF + 1}, (_, j) => <rect key={j} x={UX(RNN_STEPS - j) - 14} y={base - LOGH(RNN_SHRINK[j])} width={12} height={Math.max(1, LOGH(RNN_SHRINK[j]))} fill={C.red} />)}
          {S.on('grow', 10) ? Array.from({length: jG + 1}, (_, j) => <rect key={'g' + j} x={UX(RNN_STEPS - j) + 2} y={base - LOGH(RNN_GROW[j])} width={12} height={LOGH(RNN_GROW[j])} fill={C.amber} />) : null}
        </g> : null}
      </Svg>
      {S.on('fade', 20) && tF < 1 ? <Fx x={px - 100} y={UY - 100} w={200} h={200} effects={[rings({colors: [C.red, '#40121c'], center: [0.5, 0.5], thickness: 8, gap: 6, offset: -(S.f % 30) * 0.6, maskToSourceAlpha: true})]}>
        <svg width={200} height={200} style={{position: 'absolute', left: 0, top: 0}}><circle cx={100} cy={100} r={rr} fill="#ffffff" /></svg>
      </Fx> : null}
      <Lbl at="loop" d={10} x={360} y={330} c={C.gold} s={22} o={1 - unf}>memory of everything before</Lbl>
      <Lbl at="unfold" d={30} x={180} y={470} c={C.text} s={22}>unfolded: one copy per step, all sharing the weight r</Lbl>
      <Lbl at="unfold" d={60} x={180} y={UY + 60} c={C.dim} s={18}>step 1</Lbl>
      <Lbl at="unfold" d={60} x={UX(RNN_STEPS) - 40} y={UY + 60} c={C.dim} s={18}>step 20</Lbl>
      <Lbl at="fade" d={20} x={1000} y={330} c={C.red} s={26} mono>{`r = 0.5: 0.5^${jF} = ${RNN_SHRINK[jF] < 1e-4 ? RNN_SHRINK[jF].toExponential(1) : RNN_SHRINK[jF].toFixed(4)}`}</Lbl>
      <Lbl at="fade" d={220} x={1000} y={372} c={C.red} s={22}>about one millionth</Lbl>
      <Lbl at="grow" d={10} x={1000} y={410} c={C.amber} s={26} mono>{`r = 1.5: 1.5^${jG} = ${Math.round(RNN_GROW[jG]).toLocaleString('en-US')}`}</Lbl>
      <Lbl at="fade" d={30} x={1500} y={base + 8} c={C.dim} s={18}>error size, log scale</Lbl>
    </>
  );
};
