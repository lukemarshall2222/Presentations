// Chapters 4 and 5: adversarial networks; close.
import React from 'react';
import {noise} from '@remotion/effects/noise';
import {mirror} from '@remotion/effects/mirror';
import {speckle} from '@remotion/effects/speckle';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {Fx, Illus, Lbl, Txt, lerp, clamp01, FACES, GAN_Z, WASS_REAL, WASS_FAKE, Face} from './_shared';
import {Net, Eight} from './a';

// ---------------------------------------------------------------- a face from simple shapes (illustration); sharp 0 = a blob
const lerpFace = (a: Face, b: Face, t: number): Face => ({w: lerp(a.w, b.w, t), eye: lerp(a.eye, b.eye, t), mouth: lerp(a.mouth, b.mouth, t), brow: lerp(a.brow, b.brow, t), hue: lerp(a.hue, b.hue, t)});
const FaceG: React.FC<{x: number; y: number; s: number; f: Face; sharp?: number}> = ({x, y, s, f, sharp = 1}) => {
  const cx = x + s / 2, cy = y + s / 2, rx = (s / 2) * 0.72 * f.w, ry = (s / 2) * 0.86;
  const skin = `hsl(${25 + 15 * f.hue}, ${35 + 20 * f.hue}%, ${55 + 12 * f.hue}%)`;
  const ex = rx * f.eye * 1.6, ey = cy - ry * 0.15, mw = rx * 0.5, my = cy + ry * 0.42;
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} rx={s * 0.08} fill="#141a2c" />
      {[1.25, 1.12, 1].map((k, i) => <ellipse key={i} cx={cx} cy={cy} rx={rx * lerp(k, 1, sharp)} ry={ry * lerp(k, 1, sharp)} fill={skin} opacity={lerp(0.3, i === 2 ? 1 : 0, sharp)} />)}
      <g opacity={sharp}>
        <circle cx={cx - ex} cy={ey} r={s * 0.045} fill="#1b1b24" />
        <circle cx={cx + ex} cy={ey} r={s * 0.045} fill="#1b1b24" />
        <path d={`M${cx - ex - s * 0.06},${ey - s * (0.09 + 0.04 * f.brow)} l${s * 0.12},${s * 0.02 * (f.brow - 0.5)} M${cx + ex - s * 0.06},${ey - s * (0.09 + 0.04 * f.brow)} l${s * 0.12},${-s * 0.02 * (f.brow - 0.5)}`} stroke="#3a2a20" strokeWidth={s * 0.025} strokeLinecap="round" />
        <path d={`M${cx - mw},${my} Q${cx},${my + s * 0.12 * f.mouth} ${cx + mw},${my}`} fill="none" stroke="#5a2a2a" strokeWidth={s * 0.03} strokeLinecap="round" />
      </g>
    </g>
  );
};
const Trap: React.FC<{x: number; y: number; w: number; h: number; widen: boolean; c: string; fill: string}> = ({x, y, w, h, widen, c, fill}) => (
  <path d={widen ? `M${x},${y + h * 0.35} L${x + w},${y} L${x + w},${y + h} L${x},${y + h * 0.65} Z` : `M${x},${y} L${x + w},${y + h * 0.35} L${x + w},${y + h * 0.65} L${x},${y + h} Z`} fill={fill} stroke={c} strokeWidth={3} />
);

// ---------------------------------------------------------------- S0401 A forger and a critic (noise)
export const S0401: React.FC = () => {
  const S = useS();
  const turn = S.on('alt') ? Math.floor((S.f - S.at('alt')) / 60) : -1;
  const critic = turn >= 0 && turn % 2 === 0, forger = turn >= 0 && turn % 2 === 1;
  const forgerDone = turn >= 0 ? Math.floor((turn + 1) / 2) : 0;
  const sharp = clamp01(0.15 + 0.3 * forgerDone + (forger ? 0.3 * S.lin('alt', 50, turn * 60) : 0));
  const dFake = lerp(0.12, 0.42, sharp);
  return (
    <>
      <H color={C.amber}>A forger and a critic</H>
      {S.on('gen') ? <>
        <Fx x={150} y={330} w={60} h={400} effects={[noise({amount: 0.55, seed: S.f % 60})]}>
          <svg width={60} height={400} style={{position: 'absolute', left: 0, top: 0}}>{GAN_Z.map((z, i) => <rect key={i} x={4} y={4 + i * 49} width={52} height={44} rx={6} fill={`rgba(124,198,255,${0.25 + 0.6 * clamp01((z + 2) / 4)})`} />)}</svg>
        </Fx>
        <Svg><Trap x={250} y={380} w={260} h={300} widen c={forger ? C.gold : C.slate} fill={forger ? rgba(C.gold, 0.2) : rgba(C.slate, 0.15)} /><line x1={510} y1={530} x2={580} y2={680} stroke={C.slate} strokeWidth={3} /></Svg>
        <Lbl at="gen" d={6} x={250} y={700} c={C.text} s={24}>generator</Lbl>
        <Lbl at="gen" d={6} x={110} y={290} c={C.dim} s={20}>random vector</Lbl>
      </> : null}
      <Svg>
        {S.on('gen', 20) ? <FaceG x={580} y={600} s={200} f={FACES[3]} sharp={sharp} /> : null}
        {S.on('disc') ? <g>
          {[0, 1, 2].map(k => <rect key={k} x={590 + k * 10} y={280 - k * 10} width={200} height={200} rx={16} fill="#141a2c" stroke={C.line} strokeWidth={1.5} />)}
          <FaceG x={580} y={290} s={200} f={FACES[0]} />
          <line x1={790} y1={390} x2={900} y2={480} stroke={C.slate} strokeWidth={3} />
          <line x1={790} y1={700} x2={900} y2={580} stroke={C.slate} strokeWidth={3} />
          <Trap x={900} y={380} w={260} h={300} widen={false} c={critic ? C.gold : C.slate} fill={critic ? rgba(C.gold, 0.2) : rgba(C.slate, 0.15)} />
          {[['real', 0.9, 420, C.green], ['fake', dFake, 600, C.amber]].map(([t, v, y, c]) => <g key={t as string}>
            <rect x={1260} y={y as number} width={460} height={40} rx={8} fill={C.panel2} />
            <rect x={1260} y={y as number} width={460 * (v as number)} height={40} rx={8} fill={c as string} />
          </g>)}
        </g> : null}
      </Svg>
      <Lbl at="gen" d={20} x={580} y={810} c={C.dim} s={20}>a fake (illustration)</Lbl>
      <Lbl at="disc" d={4} x={580} y={500} c={C.dim} s={20}>real training faces</Lbl>
      <Lbl at="disc" d={6} x={900} y={700} c={C.text} s={24}>discriminator</Lbl>
      <Lbl at="disc" d={10} x={1260} y={380} c={C.green} s={22} mono>P(real) = 0.90</Lbl>
      <Lbl at="disc" d={10} x={1260} y={560} c={C.amber} s={22} mono>{`P(real) = ${dFake.toFixed(2)}`}</Lbl>
      <Lbl at="train" d={6} x={1260} y={700} c={C.text} s={22}>critic: real → 1, fake → 0</Lbl>
      <Lbl at="train" d={60} x={1260} y={740} c={C.text} s={22}>forger: make the critic say 1</Lbl>
      {turn >= 0 ? <div style={{position: 'absolute', left: 1260, top: 820, padding: '8px 18px', borderRadius: 12, border: `2px solid ${C.gold}`, background: rgba(C.gold, 0.15), color: C.gold, fontFamily: FONT, fontWeight: 800, fontSize: 28}}>{critic ? "critic's turn" : "forger's turn"}</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0402 Pause: push and pull
export const S0402: React.FC = () => {
  const S = useS();
  const ph = S.on('g') ? Math.floor((S.f - S.at('g')) / 30) % 2 : 0;
  const showD = S.on('d') && (!S.on('g') || ph === 0), showG = S.on('g') && ph === 1;
  const v = 0.2 + (showD ? -0.12 * S.lin('d', 20) : 0) + (showG ? 0.12 : 0);
  const by = (p: number) => 900 - p * 520;
  return (
    <>
      <H color={C.amber}>Pause: push and pull</H>
      <Lbl at="q" x={140} y={250} c={C.text} s={30}>The critic says 0.9 for a real face, 0.2 for a fake.</Lbl>
      <Lbl at="q" d={6} x={140} y={296} c={C.gold} s={30}>Which way does each network want the 0.2?</Lbl>
      <Svg>
        <line x1={460} y1={by(0)} x2={1200} y2={by(0)} stroke={C.dim} strokeWidth={2} />
        <line x1={460} y1={by(1)} x2={1200} y2={by(1)} stroke={C.dim} strokeWidth={1.5} strokeDasharray="6 6" />
        <rect x={560} y={by(0.9)} width={160} height={0.9 * 520} rx={8} fill={C.green} />
        <rect x={900} y={by(v)} width={160} height={v * 520} rx={8} fill={C.amber} />
        {showD ? <path d={`M1120,${by(0.45)} L1120,${by(0.05)} M1100,${by(0.09)} L1120,${by(0.05)} L1140,${by(0.09)}`} stroke={C.red} strokeWidth={6} fill="none" /> : null}
        {showG ? <path d={`M1120,${by(0.35)} L1120,${by(0.95)} M1100,${by(0.91)} L1120,${by(0.95)} L1140,${by(0.91)}`} stroke={C.teal} strokeWidth={6} fill="none" /> : null}
      </Svg>
      <Txt x={560} y={by(0) + 14} c={C.green} s={24}>real face</Txt>
      <Txt x={900} y={by(0) + 14} c={C.amber} s={24}>fake face</Txt>
      <Txt x={600} y={by(0.9) - 40} c={C.text} s={26} mono>0.9</Txt>
      <Txt x={940} y={by(v) - 40} c={C.text} s={26} mono>{v.toFixed(2)}</Txt>
      <Txt x={400} y={by(1) - 14} c={C.dim} s={20} mono>1</Txt>
      <Txt x={400} y={by(0) - 14} c={C.dim} s={20} mono>0</Txt>
      {S.on('d') ? <Txt x={1170} y={by(0.3)} c={C.red} s={26} o={showD ? 1 : 0.35}>critic: down, to catch the fake</Txt> : null}
      {S.on('g') ? <Txt x={1170} y={by(0.75)} c={C.teal} s={26} o={showG ? 1 : 0.35}>forger: up, to pass as real</Txt> : null}
      <Ring x={1740} y={300} />
    </>
  );
};

// ---------------------------------------------------------------- S0403 Hard to train, hard to judge (mirror)
const WX = (v: number) => 960 + v * 220;
export const S0403: React.FC = () => {
  const S = useS();
  const widen = S.ease('wass', 60, 60), close = S.ease('wass', 80, 230);
  const shift = -0.8 * widen + 2.4 * close;
  const mR = WASS_REAL.reduce((a, b) => a + b, 0) / WASS_REAL.length, mF = WASS_FAKE.reduce((a, b) => a + b, 0) / WASS_FAKE.length + shift;
  const col = S.ease('collapse', 50, 30), mir = S.on('collapse', 30) && !S.on('judge');
  const big = S.ease('judge', 30);
  return (
    <>
      <H color={C.amber}>Hard to train, hard to judge</H>
      <Svg>
        <line x1={WX(-3.4)} y1={360} x2={WX(3.4)} y2={360} stroke={C.dim} strokeWidth={2} opacity={S.lin('wass', 12)} />
        {S.on('wass') ? <g>
          {WASS_REAL.map((v, i) => <circle key={'r' + i} cx={WX(v)} cy={360 - 14 - (i % 2) * 16} r={9} fill={C.green} />)}
          {WASS_FAKE.map((v, i) => <circle key={'f' + i} cx={WX(v + shift)} cy={360 - 14 - (i % 2) * 16} r={9} fill={C.amber} />)}
          <path d={`M${WX(mF)},392 L${WX(mF)},410 L${WX(mR)},410 L${WX(mR)},392`} fill="none" stroke={C.text} strokeWidth={3} />
        </g> : null}
      </Svg>
      <Lbl at="wass" d={10} x={WX(-3.4)} y={250} c={C.text} s={22}>Wasserstein: a realness score, not a probability</Lbl>
      <Lbl at="wass" d={10} x={(WX(mF) + WX(mR)) / 2 - 60} y={420} c={C.text} s={20} mono>{`gap ${(mR - mF).toFixed(2)}`}</Lbl>
      <Lbl at="wass" d={60} x={WX(1.2)} y={250} c={close > 0.1 ? C.amber : C.red} s={22}>{close > 0.1 ? 'the forger closes it' : 'the critic widens it'}</Lbl>
      {['two deep networks', 'twice the hyperparameters', 'the forger learns only through the critic'].map((t, i) => <In key={i} at="hard" d={i * 40} x={140 + [0, 330, 730][i]} y={480}><Chip color={C.red} size={24}>{t}</Chip></In>)}
      {S.on('collapse') && !S.on('judge', 30) ? <div style={{opacity: S.lin('collapse', 12) * (1 - big)}}>
        <Fx x={140} y={560} w={430} h={430} effects={[mirror({direction: 'horizontal', position: 0.5, disabled: !mir})]}>
          <svg width={430} height={430} style={{position: 'absolute', left: 0, top: 0}}>{FACES.map((f, i) => <FaceG key={i} x={(i % 3) * 145} y={Math.floor(i / 3) * 145} s={135} f={lerpFace(f, FACES[i % 2], col)} />)}</svg>
        </Fx>
      </div> : null}
      <Lbl at="collapse" d={40} x={620} y={700} c={C.red} s={26} o={1 - big}>mode collapse:</Lbl>
      <Lbl at="collapse" d={50} x={620} y={740} c={C.text} s={24} o={1 - big}>only a few ways of being real</Lbl>
      {S.on('judge') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: big}}>
        {Array.from({length: 33}, (_, i) => { const f = lerpFace(FACES[i % 9], FACES[(i * 4 + 1) % 9], ((i * 37) % 10) / 10); return <FaceG key={i} x={140 + (i % 11) * 112} y={560 + Math.floor(i / 11) * 140} s={102} f={f} />; })}
        <g transform="translate(1530 640)"><path d="M0,40 Q80,-20 160,40 Q80,100 0,40 Z" fill="none" stroke={C.text} strokeWidth={5} /><circle cx={80} cy={40} r={24} fill={C.teal} /></g>
      </svg> : null}
      <Lbl at="judge" d={20} x={1500} y={760} c={C.text} s={26}>judged by looking</Lbl>
      <Illus x={1500} y={810} o={S.on('judge') ? 1 : S.on('collapse') ? 1 : 0} />
    </>
  );
};

// ---------------------------------------------------------------- S0501 Powerful, and not yet understood (speckle)
export const S0501: React.FC = () => {
  const S = useS();
  const dust = S.ease('adv', 40, 90);
  const flipped = S.on('adv', 140);
  return (
    <>
      <H color={C.blue}>Powerful, and not yet understood</H>
      <Svg>
        {[0, 1, 2].map(i => <g key={i} opacity={S.lin('wins', 12, i * 40)}>
          <rect x={150 + i * 230} y={270} width={190} height={150} rx={16} fill={C.panel} stroke={C.teal} strokeWidth={2.5} />
          {i === 0 ? <g><rect x={190} y={300} width={110} height={90} fill="none" stroke={C.text} strokeWidth={3} /><path d="M195,385 L235,340 L260,365 L280,345 L298,385 Z" fill={C.teal} /></g> : null}
          {i === 1 ? <path d={Array.from({length: 60}, (_, k) => `${k ? 'L' : 'M'}${400 + k * 2.6},${345 + Math.sin(k * 0.8) * 35 * Math.sin(k * 0.06)}`).join('')} fill="none" stroke={C.teal} strokeWidth={3} /> : null}
          {i === 2 ? <g><rect x={630} y={295} width={90} height={55} rx={12} fill="none" stroke={C.text} strokeWidth={3} /><rect x={680} y={340} width={90} height={55} rx={12} fill={rgba(C.teal, 0.3)} stroke={C.teal} strokeWidth={3} /><text x={655} y={331} fill={C.text} fontFamily={FONT} fontSize={22}>en</text><text x={705} y={376} fill={C.text} fontFamily={FONT} fontSize={22}>fr</text></g> : null}
        </g>)}
        {S.on('hidden') ? <g opacity={S.lin('hidden', 14)}>
          <Net x={1060} y={260} w={600} h={260} sizes={[4, 6, 6, 6, 3]} r={12} />
          <circle cx={1360} cy={390} r={60} fill={C.panel2} stroke={C.violet} strokeWidth={4} />
          <text x={1360} y={412} textAnchor="middle" fill={C.violet} fontFamily={FONT} fontWeight={800} fontSize={64}>?</text>
        </g> : null}
      </Svg>
      <Lbl at="wins" d={10} x={150} y={436} c={C.text} s={22}>images, speech, translation</Lbl>
      <Lbl at="hidden" d={10} x={1060} y={550} c={C.violet} s={22}>hidden units stay hidden</Lbl>
      {S.on('adv') ? <>
        <div style={{position: 'absolute', left: 150, top: 560, width: 320, height: 320, background: '#000', opacity: S.lin('adv', 12)}} />
        <Fx x={150} y={560} w={320} h={320} effects={[speckle({density: 0.05 * dust, size: 3, randomness: 1, disabled: dust < 0.01})]}>
          <Eight s={320} />
        </Fx>
        <div style={{position: 'absolute', left: 520, top: 640, padding: '10px 22px', borderRadius: 14, background: flipped ? rgba(C.red, 0.2) : rgba(C.green, 0.2), border: `3px solid ${flipped ? C.red : C.green}`, color: C.text, fontFamily: MONO, fontSize: 40, fontWeight: 700}}>{flipped ? '3: 97 %' : '8: 99 %'}</div>
      </> : null}
      <Lbl at="adv" d={100} x={520} y={740} c={C.text} s={24}>a faint dusting: the same 8 to the eye</Lbl>
      <Lbl at="adv" d={160} x={520} y={780} c={C.red} s={24}>adversarial example: be careful in critical uses</Lbl>
      {S.on('adv') ? <Illus x={520} y={830} t="illustration: numbers illustrative" /> : null}
      <In at="last" x={0} y={930} w={1920}><T s={36} w={700} center c={C.text}>Shape the network like the data: patches for images, memory for sequences, a critic for generators.</T></In>
    </>
  );
};
