// Scenes for section 3: Learning online
import React from 'react';
import {whiteBalance} from '@remotion/effects/white-balance';
import {C, FONT, MONO, H, Svg, Ring, Chip, rgba, useS, rnd} from '../kit';
import {Fx} from '../fx';
import {Lab, Tagl, Unit, UpdCard, Fr, Half, fm, cm, lerp, clamp01, DATA, ax, lineClip, Points, pth, sig} from '../motifs';

const pill = (t: string, c: string) => <Chip color={c} size={30}>{t}</Chip>;

// ---------------------------------------------------------------- F08 Learning one example at a time
const queueOrder = [2, 0, 3, 1];
export const F08: React.FC = () => {
  const S = useS();
  // white balance: cool, then warm, then back to neutral, over "drift … user."
  const wbP = S.lin('12.92s', Math.round((15.84 - 12.92) * 30));
  const wbOn = S.on('12.92s') && wbP < 1;
  const temp = Math.max(-1, Math.min(1, -0.95 * Math.sin(wbP * Math.PI * 2)));
  const top = 1 - S.lin('s3', 12);
  const fold = S.ease('10.80s', 20, 10);
  const wave = (S.on('12.92s') ? S.lin('12.92s', 88) : 0);
  const wpath = pth(Array.from({length: 121}, (_, i) => {
    const x = i / 120;
    const f = lerp(3, 7, wave), env = Math.sin(Math.PI * x) * lerp(1, 0.6 + 0.4 * Math.sin(6 * x), wave);
    return [800 + x * 320, 450 - 55 * env * Math.sin(2 * Math.PI * f * x + wave * 3)];
  }));
  const creep = S.ease('18.24s', 30) * 16;
  // phase s1: the token and the unit
  const u1 = S.on('s1');
  const drop = S.ease('20.12s', 16);
  const eject = S.ease('25.44s', 20);
  const tick = S.ease('23.20s', 14);
  const w0 = [0.42, -0.31, 0.15], w1 = [0.45, -0.27, 0.12];
  const wv = w0.map((v, i) => lerp(v, w1[i], tick));
  const fw = (v: number) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(2);
  // phase s2: the wagon on its gradient
  const gx = (w: number) => 1080 + (w + 2.4) * 140, gy = (w: number) => 960 - 0.55 * w * w * 80 - 20;
  const steps = [-2.2, -1.2, -0.6, -0.3, -0.12, -0.04, 0];
  const keys = ['28.48s', '35.88s', '35.88s', '35.88s', '35.88s', '37.60s'];
  const dl = [0, 0, 12, 22, 30, 0];
  let wpos = steps[0];
  for (let i = 0; i < 6; i++) wpos = lerp(wpos, steps[i + 1], S.ease(keys[i], i === 0 ? 20 : 10, dl[i]));
  // phase s3
  const shuf = S.ease('39.84s', 26);
  const resc = S.ease('44.24s', 22);
  const ang = Math.atan2(-(0.55 * 2 * wpos * 80), 140) * 180 / Math.PI;
  const content = (
    <div style={{position: 'absolute', inset: 0}}>
      <H color={C.gold}>Learning one example at a time</H>
      {top > 0 ? <div style={{position: 'absolute', inset: 0, opacity: top}}>
        <div style={{position: 'absolute', left: 360, top: 270, transform: 'translateX(-50%)'}}>{S.on('10.80s') ? pill('no stored data', C.slate) : null}</div>
        <div style={{position: 'absolute', left: 960, top: 270, transform: 'translateX(-50%)'}}>{S.on('12.92s') ? pill('the problem drifts', C.gold) : null}</div>
        <div style={{position: 'absolute', left: 1560, top: 270, transform: 'translateX(-50%)'}}>{S.on('18.24s') ? pill('sensors wear', C.cyan) : null}</div>
        <Svg>
          <g transform={`translate(0 ${350}) scale(1 ${1 - fold}) translate(0 ${-350})`} opacity={(1 - fold) * S.lin(0, 12, 6)}>
            {Array.from({length: 15}, (_, i) => <rect key={i} x={250 + (i % 3) * 76} y={350 + Math.floor(i / 3) * 38} width={70} height={32} rx={4} fill={rgba(C.slate, 0.12)} stroke={rgba(C.slate, 0.6)} strokeWidth={2} />)}
          </g>
          {S.on('12.92s') ? <path d={wpath} fill="none" stroke={C.cyan} strokeWidth={4} opacity={S.lin('12.92s', 10)} /> : null}
          {S.on('18.24s') ? <g opacity={S.lin('18.24s', 10)}>
            <path d="M1460,500 A100,100 0 0 1 1660,500" fill="none" stroke={C.slate} strokeWidth={4} />
            <line x1={1560} y1={385} x2={1560} y2={410} stroke={rgba(C.dim, 0.7)} strokeWidth={3} strokeDasharray="4 4" />
            <g transform={`rotate(${creep} 1560 500)`}><line x1={1560} y1={398} x2={1560} y2={428} stroke={C.cyan} strokeWidth={6} /></g>
            <line x1={1560} y1={500} x2={1560 + 80 * Math.sin(creep * Math.PI / 180)} y2={500 - 80 * Math.cos(creep * Math.PI / 180)} stroke={C.paper} strokeWidth={4} />
            <circle cx={1560} cy={500} r={8} fill={C.paper} />
          </g> : null}
        </Svg>
        <Lab x={364} y={560} a="c" s={26} c={C.dim} o={1 - fold}>data</Lab>
        <Lab x={960} y={540} a="c" s={26} c={C.dim} at="12.92s">a speech signal</Lab>
        <Lab x={1560} y={540} a="c" s={26} c={C.dim} at="18.24s">zero mark off true</Lab>
        <Tagl x={1700} y={545} at="12.92s" d={6} />
      </div> : null}
      {u1 ? <div style={{position: 'absolute', inset: 0, opacity: S.lin('s1', 12)}}>
        <Unit ix={300} cx={640} cy={800} ox={780} r={56} ir={34} ls={28} ws={28} at="s1"
          ins={[{y: 690, lab: fm('x_1'), w: fw(wv[0]), wt: 0.45}, {y: 810, lab: fm('x_2'), w: fw(wv[1]), wt: 0.45}, {y: 930, lab: '+1', c: C.slate, w: fw(wv[2]), wt: 0.45}]} />
        <Svg>
          <rect x={120} y={640} width={120} height={22} rx={6} fill="#0d0f13" stroke={C.slate} strokeWidth={3} />
        </Svg>
        {S.on('20.12s') ? <div style={{position: 'absolute', left: lerp(180, 40, eject), top: lerp(560, 624, drop) + 30 * eject, transform: 'translateX(-50%)', opacity: 1 - eject, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 12, padding: '4px 14px', whiteSpace: 'nowrap'}}>({fm('x^t')}, {fm('r^t')})</div> : null}
        <Lab x={270} y={600} s={26} c={C.dim} w={520} at="20.12s" d={6}>one at a time, like a single-line token</Lab>
        <Tagl x={790} y={585} at="20.12s" d={6} />
        <Lab x={440} y={990} s={28} c={C.gold} at="25.44s" bold={700}>the weights carry the memory</Lab>
      </div> : null}
      {S.on('s2') ? <div style={{position: 'absolute', inset: 0, opacity: S.lin('s2', 12)}}>
        <Svg>
          {S.on('28.48s') ? <g opacity={S.lin('28.48s', 10)}>
            <path d={pth(Array.from({length: 61}, (_, i) => { const w = -2.4 + i * 4.6 / 60; return [gx(w), gy(w)]; }))} fill="none" stroke={C.paper} strokeWidth={5} />
            <path d={pth(Array.from({length: 61}, (_, i) => { const w = -2.4 + i * 4.6 / 60; return [gx(w), gy(w) + 14]; }))} fill="none" stroke={rgba(C.slate, 0.4)} strokeWidth={10} strokeDasharray="4 14" />
            {steps.slice(0, 6).map((w, i) => S.on(keys[i], dl[i]) ? <line key={i} x1={gx(w)} y1={gy(w) - 8} x2={gx(w)} y2={gy(w) + 22} stroke={rgba(C.gold, 0.6)} strokeWidth={3} /> : null)}
            <g transform={`translate(${gx(wpos)} ${gy(wpos)}) rotate(${ang})`}>
              <rect x={-30} y={-44} width={60} height={30} rx={5} fill={C.gold} />
              <circle cx={-16} cy={-10} r={9} fill={C.bg} stroke={C.gold} strokeWidth={3} />
              <circle cx={16} cy={-10} r={9} fill={C.bg} stroke={C.gold} strokeWidth={3} />
            </g>
            {S.on('33.68s') ? <g opacity={S.lin('33.68s', 10)} stroke={C.gold} strokeWidth={3}>
              <line x1={gx(-2.2)} y1={gy(-2.2) - 70} x2={gx(-1.2)} y2={gy(-2.2) - 70} />
              <line x1={gx(-2.2)} y1={gy(-2.2) - 80} x2={gx(-2.2)} y2={gy(-2.2) - 60} />
              <line x1={gx(-1.2)} y1={gy(-2.2) - 80} x2={gx(-1.2)} y2={gy(-2.2) - 60} />
            </g> : null}
          </g> : null}
        </Svg>
        <Lab x={(gx(-2.2) + gx(-1.2)) / 2} y={gy(-2.2) - 102} a="c" s={34} mono c={C.gold} bold={700} at="33.68s">η</Lab>
        <Lab x={1760} y={620} a="r" s={26} c={C.dim} at="28.48s">error of this one example</Lab>
        <Lab x={1760} y={990} a="r" s={26} c={C.dim} at="28.48s">one weight</Lab>
        <Lab x={1300} y={680} s={30} c={C.gold} bold={700} at="31.28s">gradient descent</Lab>
        <Tagl x={1080} y={975} at="28.48s" />
      </div> : null}
      {S.on('s3') ? <div style={{position: 'absolute', inset: 0}}>
        {[0, 1, 2, 3].map(i => {
          const slot = lerp(i, queueOrder.indexOf(i), shuf);
          const arc = Math.sin(Math.PI * shuf) * (i % 2 ? -40 : 40);
          return <div key={i} style={{position: 'absolute', left: 150 + slot * 170, top: 300 + arc, opacity: S.lin('39.84s', 8, i * 2), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 12, padding: '4px 14px', whiteSpace: 'nowrap'}}>({fm(`x^${i + 1}`)}, {fm(`r^${i + 1}`)})</div>;
        })}
        <Lab x={150} y={420} s={32} c={C.gold} bold={700} at="39.84s" d={20}>stochastic gradient descent</Lab>
        <Svg>
          {S.on('44.24s') ? <g opacity={S.lin('44.24s', 10)}>
            <rect x={1000} y={290} width={640} height={30} rx={8} fill={rgba(C.blue, 0.7)} />
            <rect x={1000} y={390} width={lerp(0.64, 640, resc)} height={30} rx={8} fill={rgba(C.blue, 0.7)} />
          </g> : null}
          {S.on('46.72s') ? <path d="M1660,285 h14 v140 h-14" fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('46.72s', 10)} /> : null}
        </Svg>
        <Lab x={1000} y={262} s={26} c={C.dim} at="44.24s">{fm('x_1')}: 0 to 1,000</Lab>
        <Lab x={1000} y={362} s={26} c={C.dim} at="44.24s">{fm('x_2')}: 0 to 1</Lab>
        <Lab x={1000} y={460} s={26} c={C.blue} at="44.24s" d={22}>scaled to a similar range</Lab>
        <Lab x={1694} y={355} s={32} mono c={C.gold} bold={700} at="46.72s">one η</Lab>
        <Tagl x={1640} y={455} t="for example" at="44.24s" />
      </div> : null}
    </div>
  );
  return <Fx x={0} y={0} w={1920} h={1080} effects={wbOn ? [whiteBalance({temperature: temp})] : []}>{content}</Fx>;
};

// ---------------------------------------------------------------- F09 The update for regression
// The derivative's minus sign is carried into the arrow, turning it downhill.
const R9 = 1.5, Y9 = 0.3;
export const F09: React.FC = () => {
  const S = useS();
  const vx = (v: number) => 160 + (v + 0.2) * 300;
  const BASE = 820;
  const sc = lerp(1, 0.7, S.ease('12.80s', 20));
  const E = (v: number) => 0.5 * (R9 - v) * (R9 - v);
  // the curve is rescaled about the dot: horizontal position u maps to Y9 + (u - Y9) / sc in error terms
  const cx = (v: number) => vx(Y9) + (vx(v) - vx(Y9)) * sc;
  const ey = (e: number) => BASE - e * 300;
  const par = S.ease('9.80s', 24);
  const curve = pth(Array.from({length: 101}, (_, i) => { const v = -0.2 + (i / 100) * 2.6 * par; return [cx(v), ey(E(v))]; }).filter(p => p[0] < 960 && p[0] > 120 && p[1] > 330) as [number, number][]);
  const dot = [vx(Y9), ey(E(Y9))];
  const slope = -(R9 - Y9) / sc; // dE/du on screen units
  const tan = S.ease('10.96s', 12);
  const arrOn = S.on('14.00s');
  const fly = S.ease('17.60s', 18);
  const swing = S.ease('17.60s', 14, 18);
  const ARX = dot[0], ARY = 905;
  const MX0 = 1193, MY0 = 470, MX1 = ARX - 80, MY1 = ARY - 36;
  const upd = S.lin('20.16s', 30);
  return (
    <>
      <H color={C.cyan}>The update for regression</H>
      <Svg>
        <line x1={130} y1={BASE} x2={960} y2={BASE} stroke={C.dim} strokeWidth={3} />
        {S.on('3.28s') ? <g opacity={S.lin('3.28s', 10)}><line x1={cx(R9)} y1={BASE - 16} x2={cx(R9)} y2={BASE + 16} stroke={C.green} strokeWidth={5} /></g> : null}
        {S.on('5.20s') ? <circle cx={dot[0]} cy={par > 0 ? lerp(BASE, dot[1], par) : BASE} r={13} fill={C.cyan} opacity={S.lin('5.20s', 8)} /> : null}
        {par > 0 ? <path d={curve} fill="none" stroke={C.violet} strokeWidth={5} /> : null}
        {tan > 0 ? (() => { const L = 110 * tan, k = slope * 300 / 300; const dx = L / Math.hypot(1, k); return <line x1={dot[0] - dx} y1={dot[1] + k * dx * 1} x2={dot[0] + dx} y2={dot[1] - k * dx * 1} stroke={C.cyan} strokeWidth={4} />; })() : null}
        {arrOn ? <g opacity={S.lin('14.00s', 10)} transform={`rotate(${180 * swing} ${ARX} ${ARY})`}>
          <line x1={ARX} y1={ARY} x2={ARX - 150} y2={ARY} stroke={swing > 0.5 ? C.green : C.cyan} strokeWidth={6} />
          <polygon points={`${ARX - 170},${ARY} ${ARX - 146},${ARY - 13} ${ARX - 146},${ARY + 13}`} fill={swing > 0.5 ? C.green : C.cyan} />
        </g> : null}
      </Svg>
      <Lab x={cx(R9)} y={BASE + 40} a="c" s={30} mono c={C.green} bold={700} at="3.28s">r</Lab>
      <Lab x={dot[0]} y={BASE + 40} a="c" s={30} mono c={C.cyan} bold={700} at="5.20s">y</Lab>
      <Lab x={970} y={BASE} s={30} mono c={C.dim} at="9.80s" out="12.80s">y</Lab>
      <Lab x={970} y={BASE} s={30} mono c={C.blue} at="12.80s">{fm('w_j')}</Lab>
      <Lab x={140} y={380} s={28} c={C.violet} at="9.80s">E</Lab>
      <Lab x={140} y={992} s={26} c={C.dim} at="12.80s" w={820}>y moves by {fm('x_j')} for each unit of {fm('w_j')}</Lab>
      <Lab x={ARX + 170} y={ARY} s={26} c={swing > 0.5 ? C.green : C.cyan} at="14.00s">{swing > 0.5 ? 'downhill' : 'uphill'}</Lab>
      <Lab x={1000} y={300} s={44} mono c={C.text} bold={700} at="7.20s">E = <Half /> (r − y)²</Lab>
      {S.on('14.00s') ? <>
        <Lab x={1000} y={MY0} s={44} mono c={C.text} bold={700}><Fr n="∂E" d={fm('∂w_j')} /></Lab>
        <Lab x={1135} y={MY0} s={44} mono c={C.text} bold={700}>=</Lab>
        <Lab x={1210} y={MY0} s={44} mono c={C.text} bold={700}>{cm('(r − y)', C.cyan)} {cm('x_j', C.blue)}</Lab>
        <Lab x={lerp(MX0, MX1, fly)} y={lerp(MY0, MY1, fly) - Math.sin(Math.PI * fly) * 80} s={44} mono c={fly > 0 ? C.green : C.text} bold={800} o={1 - S.lin('17.60s', 6, 18)}>−</Lab>
      </> : null}
      {S.on('20.16s') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, clipPath: `inset(0 ${1920 - (1000 + 720 * upd)}px 0 0)`}}>
        <UpdCard x={1000} y={600} s={44} lab={[S.lin('25.92s', 10), S.lin('27.44s', 10), S.lin('28.40s', 10)]} />
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- F10 The same rule for classes
const TR10 = [330, 640, 860];
const JX = 1150, JY = 540;
const trackPath = (y: number) => `M100,${y} L860,${y} C1000,${y} 1020,${JY} ${JX},${JY}`;
export const F10: React.FC = () => {
  const S = useS();
  const glow = Math.max(S.ease('4.08s', 10) * (1 - 0.6 * S.lin('4.08s', 30, 10)), S.on('35.20s') ? S.ease('35.20s', 10) : 0);
  const thr = [1, S.ease('18.08s', 20), S.ease('26.68s', 20)];
  const tOn = [true, S.on('s1'), S.on('s2')];
  const tO = (i: number) => (tOn[i] ? S.lin(i === 0 ? 0 : i === 1 ? 's1' : 's2', 12) : 0);
  const light = S.lin('33.44s', 30);
  const dimT = S.on('35.20s') ? 1 - 0.6 * S.lin('35.20s', 12) : 1;
  const mv = S.ease('18.08s', 20, 8);
  return (
    <>
      <H color={C.violet}>The same rule for classes</H>
      <Svg>
        <line x1={JX} y1={JY} x2={1290} y2={JY} stroke={C.violet} strokeWidth={8} />
        {TR10.map((y, i) => tOn[i] ? (
          <g key={i} opacity={tO(i) * dimT}>
            <path d={`M100,${y} L860,${y}`} fill="none" stroke={C.paper} strokeWidth={5} opacity={0.75} />
            <path d={`M860,${y} C1000,${y} 1020,${JY} ${JX},${JY}`} fill="none" stroke={thr[i] > 0.99 ? C.paper : rgba(C.paper, 0.35)} strokeWidth={5} strokeDasharray={thr[i] > 0.99 ? undefined : '10 10'} />
            {thr[i] < 1 ? <line x1={860} y1={y} x2={lerp(900, 930, thr[i])} y2={lerp(y, y + (JY - y) * 0.12, thr[i])} stroke={C.slate} strokeWidth={6} /> : null}
            {light > 0 ? <path d={trackPath(y)} fill="none" stroke={C.green} strokeWidth={8} pathLength={1000} strokeDasharray={`${1000 * light} 1000`} opacity={0.8} /> : null}
          </g>
        ) : null)}
      </Svg>
      <UpdCard x={1300} y={455} s={40} glow={glow} idx={S.ease('27.28s', 12)} />
      <Lab x={120} y={TR10[0] - 46} s={30} mono c={C.text} bold={600}>{cm('regression:', C.dim)} y = {fm('w^T')}x, E = <Half /> (r − y)²</Lab>
      <Lab x={120} y={TR10[1] - 96} s={30} mono c={C.text} bold={600} at="7.12s">{cm('two classes:', C.dim)} y = sigmoid({fm('w^T')}x)</Lab>
      <Lab x={120} y={TR10[1] - 46} s={30} mono c={C.text} bold={600} at="8.88s">E = −r log y − (1 − r) log(1 − y)</Lab>
      <Lab x={120} y={TR10[2] - 106} s={30} mono c={C.text} bold={600} at="24.24s">{cm('K classes:', C.dim)} {fm('y_i')} = <Fr n={<>exp {fm('o_i')}</>} d={<>{fm('Σ_k')} exp {fm('o_k')}</>} /></Lab>
      <Lab x={120} y={TR10[2] - 40} s={30} mono c={C.text} bold={600} at="24.24s" d={10}>E = −{fm('Σ_i')} {fm('r_i')} log {fm('y_i')}</Lab>
      {S.on('16.00s') ? <Lab x={lerp(640, 1560, mv)} y={lerp(TR10[1] + 50, 520, mv)} a="c" s={30} mono c={C.text} bold={700} o={S.lin('16.00s', 10) * (1 - S.lin('18.08s', 8, 12))}>{fm('Δw_j')} = {cm('η', C.gold)} {cm('(r − y)', C.cyan)} {cm('x_j', C.blue)}</Lab> : null}
      <Lab x={1550} y={830} a="c" s={36} c={C.green} bold={700} at="35.20s">three models, one rule</Lab>
    </>
  );
};

// ---------------------------------------------------------------- F11 Reading the rule
const XS11 = ['+1', '−1', '+2', '0.1'], XV11 = [1, -1, 2, 0.1];
const LX11 = [300, 540, 780, 1020];
const TGT = Array.from({length: 41}, (_, t) => 0.6 + 0.28 * ((rnd('t' + t) + rnd('u' + t) - 1) * 1.7));
const trace = (rate: number) => { const o = [0.1]; for (let t = 0; t < 40; t++) o.push(o[t] + rate * (TGT[t] - o[t])); return o; };
const BIG = trace(0.9), SMALL = trace(0.015);
export const F11: React.FC = () => {
  const S = useS();
  const lev = 1 - S.lin('s4', 12);
  const errT = S.on('10.48s') ? '+' : S.on('5.04s') ? '0' : undefined;
  const mvUp = S.ease('13.68s', 18), mvDn = S.ease('16.24s', 18);
  const notch = (i: number) => (XV11[i] > 0 ? mvUp : mvDn) * XV11[i];
  const rev = S.lin('21.60s', 12);
  const hl = S.on('23.00s');
  const needle = S.on('8.48s') ? lerp(720, 610, S.ease('18.16s', 24)) : 560;
  const NOTCH = 34;
  const tx = (t: number) => 180 + t * 38, ty = (w: number) => 920 - w * 380;
  const bigP = S.lin('33.68s', 110), smP = S.lin('38.64s', Math.round((40.40 - 38.64) * 30));
  const tpath = (arr: number[], p: number) => pth(arr.slice(0, Math.max(1, Math.floor(p * 40) + 1)).map((w, t) => [tx(t), ty(w)]));
  return (
    <>
      <H color={C.violet}>Reading the rule</H>
      <UpdCard x={620} y={210} s={40} err={errT ? <span>({errT})</span> : undefined} />
      {lev > 0 ? <div style={{position: 'absolute', inset: 0, opacity: lev}}>
        <Svg>
          {LX11.map((x, i) => {
            const d = hl && (i === 0 || i === 1) ? 0.35 : 1;
            const yk = 640 - notch(i) * NOTCH;
            return <g key={i} opacity={S.lin(0, 10, 6 + i * 3) * d}>
              <rect x={x - 12} y={470} width={24} height={330} rx={10} fill="#0d0f13" stroke={C.slate} strokeWidth={3} />
              {Array.from({length: 9}, (_, k) => <line key={k} x1={x - 26} y1={500 + k * NOTCH} x2={x - 16} y2={500 + k * NOTCH} stroke={C.dim} strokeWidth={2} />)}
              {hl && (i === 2 || i === 3) ? <line x1={x + 36} y1={640} x2={x + 36} y2={yk} stroke={C.gold} strokeWidth={5} /> : null}
              <rect x={x - 40} y={yk - 14} width={80} height={28} rx={8} fill={C.gold} />
              {rev > 0 ? <g opacity={0.5 * rev}><polygon points={XV11[i] > 0 ? `${x + 58},${yk + 22} ${x + 48},${yk + 4} ${x + 68},${yk + 4}` : `${x + 58},${yk - 22} ${x + 48},${yk - 4} ${x + 68},${yk - 4}`} fill={C.red} /></g> : null}
            </g>;
          })}
          <g opacity={S.lin(0, 10, 18)}>
            <line x1={1400} y1={470} x2={1400} y2={800} stroke={C.slate} strokeWidth={5} />
            <line x1={1380} y1={560} x2={1430} y2={560} stroke={C.green} strokeWidth={5} />
            <polygon points={`${1396},${needle} ${1360},${needle - 14} ${1360},${needle + 14}`} fill={C.cyan} />
          </g>
        </Svg>
        {LX11.map((x, i) => {
          const d = hl && (i === 0 || i === 1) ? 0.35 : 1;
          const bright = i === 3 && S.on('27.60s');
          const dw = S.on('16.24s') && i === 1 ? 'Δw < 0' : S.on('13.68s') && i !== 1 ? 'Δw > 0' : S.on('5.92s') && !S.on('10.48s') ? 'Δw = 0' : '';
          return <React.Fragment key={i}>
            <div style={{position: 'absolute', left: x - 80, top: 820, width: 160, height: 100, boxSizing: 'border-box', borderRadius: 12, background: bright ? rgba(C.gold, 0.18) : rgba(C.panel2, 0.9), border: `2.5px solid ${bright ? C.gold : rgba(C.slate, 0.5)}`, opacity: S.lin(0, 10, 6 + i * 3) * d}} />
            <Lab x={x} y={848} a="c" s={28} mono c={C.blue} bold={700} o={d}>x = {XS11[i]}</Lab>
            <Lab x={x} y={892} a="c" s={24} mono c={C.gold} bold={700} o={d}>{dw}</Lab>
          </React.Fragment>;
        })}
        <Lab x={LX11[2] + 50} y={560} s={26} c={C.gold} bold={700} at="23.00s">2 notches</Lab>
        <Lab x={LX11[3] + 50} y={600} s={26} c={C.gold} bold={700} at="27.60s">barely moves</Lab>
        <Lab x={1440} y={560} s={30} mono c={C.green} bold={700}>r</Lab>
        <Lab x={1340} y={needle} a="r" s={28} mono c={C.cyan} bold={700}>y</Lab>
        <Lab x={1400} y={440} a="c" s={26} c={C.dim}>output</Lab>
        <Tagl x={1500} y={760} />
        <Lab x={1500} y={850} s={30} c={C.red} bold={700} at="21.60s" w={320}>too large: all reversed</Lab>
      </div> : null}
      {S.on('s4') ? <div style={{position: 'absolute', inset: 0, opacity: S.lin('s4', 12)}}>
        <Svg>
          <line x1={170} y1={ty(0)} x2={1720} y2={ty(0)} stroke={C.dim} strokeWidth={3} />
          <line x1={170} y1={ty(0.6)} x2={1720} y2={ty(0.6)} stroke={C.green} strokeWidth={3} strokeDasharray="10 10" />
          {S.on('33.68s') ? <path d={tpath(BIG, bigP)} fill="none" stroke={C.red} strokeWidth={4} /> : null}
          {S.on('38.64s') ? <path d={tpath(SMALL, smP)} fill="none" stroke={C.cyan} strokeWidth={5} /> : null}
        </Svg>
        <Lab x={1730} y={ty(0.6)} s={26} c={C.green}>target</Lab>
        <Lab x={1720} y={ty(0) + 36} a="r" s={26} c={C.dim}>updates →</Lab>
        <Lab x={170} y={460} s={26} c={C.dim}>one weight</Lab>
        <Lab x={420} y={460} s={30} c={C.red} bold={700} at="33.68s">large η: chases the latest example</Lab>
        <Lab x={1100} y={460} s={30} c={C.red} bold={700} at="37.52s">very short memory</Lab>
        <Lab x={420} y={970} s={30} c={C.cyan} bold={700} at="38.64s">tiny η: creeps</Lab>
        <Lab x={1000} y={970} s={30} c={C.cyan} bold={700} at="40.40s">still far from the target</Lab>
        <Tagl x={1500} y={440} t="for example" at="33.68s" />
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- F12 Pause: which way does w₂ move?
// Two number lines coupled the wrong way round.
export const F12: React.FC = () => {
  const S = useS();
  const val = (k: string, t: React.ReactNode, x: number, y: number) => <Lab x={x} y={y} s={48} mono c={C.text} bold={700} at={k}>{t}</Lab>;
  const slide = S.ease('32.66s', 26);
  const w2 = 0.5 - 0.2 * slide, prod = -1 + 0.4 * slide;
  const tX = (v: number) => 480 + v * 700, bX = (v: number) => 1260 + v * 700;
  const nl = S.on('26.74s');
  const gauge = S.ease('36.02s', 12);
  return (
    <>
      <H color={C.gold}>Pause: which way does {fm('w_2')} move?</H>
      <div style={{position: 'absolute', left: 120, top: 230, width: 900, height: 330, boxSizing: 'border-box', borderRadius: 24, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.gold, 0.5)}`, borderTop: `6px solid ${C.gold}`, opacity: S.lin(0, 12)}} />
      {val('2.80s', <>{cm('y', C.violet)} = 0.8</>, 170, 300)}
      {val('4.48s', <>{cm('r', C.green)} = 1</>, 600, 300)}
      {val('7.12s', <>{cm('η', C.gold)} = 0.5</>, 170, 390)}
      {val('9.60s', <>{cm('x_2', C.blue)} = −2</>, 600, 390)}
      <Lab x={170} y={490} s={36} c={C.text} bold={700} at="12.32s">Does {fm('w_2')} go up or down, and by how much?</Lab>
      <Ring x={1760} y={160} />
      {S.on('s1') ? <>
        <Svg>
          <g opacity={S.lin('s1', 10)}>
            <line x1={1130} y1={250} x2={1130} y2={400} stroke={C.red} strokeWidth={8} />
            <polygon points="1130,430 1108,392 1152,392" fill={C.red} />
          </g>
        </Svg>
        <Lab x={1190} y={320} s={52} mono c={C.red} bold={800} at="s1">{fm('Δw_2')} = −0.2</Lab>
        <Lab x={1100} y={500} s={40} mono c={C.gold} bold={700} at="21.86s">0.5</Lab>
        <Lab x={1196} y={500} s={40} mono c={C.cyan} bold={700} at="23.46s">× 0.2</Lab>
        <Lab x={1340} y={500} s={40} mono c={C.text} bold={700} at="24.62s">× {cm('(−2)', C.blue)} = {cm('−0.2', C.red)}</Lab>
      </> : null}
      {nl ? <>
        <Svg>
          <g opacity={S.lin('26.74s', 12)}>
            <line x1={tX(0) - 40} y1={700} x2={tX(1) + 40} y2={700} stroke={C.dim} strokeWidth={3} />
            {[0, 0.5, 1].map(v => <line key={v} x1={tX(v)} y1={690} x2={tX(v)} y2={710} stroke={C.dim} strokeWidth={3} />)}
            <line x1={bX(-1.4) - 20} y1={880} x2={bX(0) + 40} y2={880} stroke={C.dim} strokeWidth={3} />
            {[-1.4, -1, -0.6, 0].map(v => <line key={v} x1={bX(v)} y1={870} x2={bX(v)} y2={890} stroke={C.dim} strokeWidth={3} />)}
            <line x1={tX(w2)} y1={714} x2={bX(prod)} y2={866} stroke={rgba(C.paper, 0.4)} strokeWidth={2.5} strokeDasharray="6 7" />
            {slide > 0 ? <circle cx={tX(0.5)} cy={700} r={10} fill="none" stroke={rgba(C.gold, 0.5)} strokeWidth={3} /> : null}
            {slide > 0 ? <circle cx={bX(-1)} cy={880} r={10} fill="none" stroke={rgba(C.violet, 0.5)} strokeWidth={3} /> : null}
            <circle cx={tX(w2)} cy={700} r={14} fill={C.gold} />
            <circle cx={bX(prod)} cy={880} r={14} fill={C.violet} />
          </g>
          {S.on('36.02s') ? <g opacity={S.lin('36.02s', 8)}>
            <line x1={1680} y1={650} x2={1680} y2={950} stroke={C.slate} strokeWidth={5} />
            <line x1={1666} y1={830} x2={1694} y2={830} stroke={C.dim} strokeWidth={3} />
            <polygon points={`1670,${830 - 60 * gauge} 1640,${816 - 60 * gauge} 1640,${844 - 60 * gauge}`} fill={C.cyan} />
          </g> : null}
        </Svg>
        <Lab x={110} y={700} s={36} mono c={C.gold} bold={700} at="26.74s">{fm('w_2')}</Lab>
        <Lab x={110} y={880} s={36} mono c={C.violet} bold={700} at="26.74s">{fm('w_2x_2')}</Lab>
        {[0, 0.5, 1].map(v => <Lab key={v} x={tX(v)} y={740} a="c" s={24} mono c={C.dim} at="26.74s">{v.toFixed(1)}</Lab>)}
        {[-1.4, -1, -0.6, 0].map(v => <Lab key={v} x={bX(v)} y={920} a="c" s={24} mono c={C.dim} at="26.74s">{v === 0 ? '0' : '−' + Math.abs(v).toFixed(1)}</Lab>)}
        <Lab x={tX(w2)} y={660} a="c" s={28} mono c={C.gold} bold={700} at="26.74s">{w2.toFixed(1)}</Lab>
        <Lab x={bX(prod)} y={840} a="c" s={28} mono c={C.violet} bold={700} at="26.74s">{prod < 0 ? '−' : ''}{Math.abs(prod).toFixed(1)}</Lab>
        <Lab x={(tX(0.5) + tX(0.3)) / 2} y={620} a="c" s={26} c={C.gold} at="32.66s">smaller</Lab>
        <Lab x={(bX(-1) + bX(-0.6)) / 2} y={800} a="c" s={26} c={C.violet} at="32.66s">larger</Lab>
        <Tagl x={200} y={960} t="for example" at="26.74s" />
        <Lab x={1680} y={980} a="c" s={26} c={C.dim} at="36.02s">0.8</Lab>
        <Lab x={1590} y={620} a="c" s={26} c={C.cyan} at="36.02s">output up</Lab>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- F13 Watching it learn
const A13 = {x0: 220, x1: 1060, y0: 860, y1: 245, X0: -3, X1: 2.6, Y0: -2.3, Y1: 1.8};
const L1501 = Math.log10(1501);
const tkx = (n: number) => 220 + (Math.log10(1 + n) / L1501) * 1480;
const ALLP = [...DATA.C2.map(p => ({p, r: 0})), ...DATA.C1.map(p => ({p, r: 1}))];
export const F13: React.FC = () => {
  const S = useS();
  const {px, py} = ax(A13);
  const leg = (k: string, a: number, b: number, dur: number, cur: number) => {
    if (!S.on(k)) return cur;
    const e = S.ease(k, dur);
    return Math.pow(10, lerp(Math.log10(1 + a), Math.log10(1 + b), e)) - 1;
  };
  let n = 0;
  n = leg('6.28s', 0, 5, 20, n); n = leg('8.96s', 5, 20, 24, n); n = leg('11.84s', 20, 100, 26, n); n = leg('14.16s', 100, 1500, 40, n);
  const k = Math.min(1500, Math.round(n));
  const replay = S.on('23.84s') ? S.ease('23.84s', 30, 10) : -1;
  const w = replay >= 0 ? DATA.W[1499].map((v, i) => lerp(v, DATA.W[1500][i], replay)) : DATA.W[k];
  const lc = lineClip(w, A13.X0, A13.X1, A13.Y0, A13.Y1);
  const done = k >= 1500;
  const lineOn = S.on('4.56s');
  const wrong = (i: number) => { const {p, r} = ALLP[i]; return ((w[0] + w[1] * p[0] + w[2] * p[1]) > 0 ? 1 : 0) !== r; };
  const ringO = lineOn ? S.lin('4.56s', 10) : 0;
  const blinkI = DATA.pt[1499];
  const blink = replay >= 0 ? Math.abs(Math.sin(S.lin('23.84s', 30) * Math.PI * 3)) : 0;
  const lapP = S.lin('15.68s', 20);
  return (
    <>
      <H color={C.green}>Watching it learn</H>
      <Svg>
        <rect x={A13.x0} y={A13.y1} width={A13.x1 - A13.x0} height={A13.y0 - A13.y1} rx={10} fill={rgba(C.panel, 0.5)} stroke={C.line} strokeWidth={2} />
        <g opacity={S.lin('2.16s', 12)}>
          <Points px={px} py={py} r={10} ring={(c, i) => (wrong(c === 2 ? i : 25 + i) ? ringO : 0)} />
          {blink > 0 ? <circle cx={px(ALLP[blinkI].p[0])} cy={py(ALLP[blinkI].p[1])} r={22} fill="none" stroke={C.text} strokeWidth={4} opacity={blink} /> : null}
        </g>
        {lineOn && lc ? <line x1={px(lc[0][0])} y1={py(lc[0][1])} x2={px(lc[1][0])} y2={py(lc[1][1])} stroke={done ? C.green : k === 0 ? C.red : C.paper} strokeWidth={done ? 6 : 5} strokeDasharray={done ? undefined : '14 10'} opacity={S.lin('4.56s', 10)} /> : null}
        <g opacity={S.lin('5.84s', 12)}>
          <line x1={210} y1={960} x2={1720} y2={960} stroke={C.slate} strokeWidth={4} />
          {[0, 5, 20, 100, 1500].map(m => <g key={m}>
            <rect x={tkx(m) - 4} y={930} width={8} height={30} fill={m === 0 ? C.dim : C.paper} />
          </g>)}
          {lapP > 0 ? Array.from({length: 30}, (_, i) => i < Math.round(lapP * 30) ? <line key={i} x1={tkx(50 * (i + 1))} y1={966} x2={tkx(50 * (i + 1))} y2={984} stroke={C.green} strokeWidth={2.5} /> : null) : null}
          <polygon points={`${tkx(n)},${922} ${tkx(n) - 12},${900} ${tkx(n) + 12},${900}`} fill={C.gold} />
        </g>
      </Svg>
      {[0, 5, 20, 100, 1500].map(m => <Lab key={m} x={tkx(m)} y={1000} a="c" s={24} mono c={C.dim} at="5.84s">{m === 1500 ? '1,500' : m}</Lab>)}
      <Lab x={1080} y={914} s={24} c={C.dim} at="5.84s">updates (log scale)</Lab>
      <Lab x={1560} y={1000} a="r" s={24} c={C.green} at="15.68s">30 passes</Lab>
      <Tagl x={A13.x0} y={A13.y1 - 50} t="one simulation" at="2.16s" />
      <Lab x={1140} y={300} s={40} mono c={C.text} bold={700} at="4.56s">updates: {cm((replay >= 0 ? 1500 : k).toLocaleString('en-US'), C.gold)}</Lab>
      <Lab x={1140} y={370} s={34} mono c={C.red} bold={700} at="4.56s">wrong side: {DATA.wrong[replay >= 0 ? 1500 : k]}</Lab>
      <Lab x={1140} y={450} s={34} c={C.green} bold={700} w={640} at="17.76s">100 % of this sample on its own side</Lab>
      <Lab x={1140} y={530} s={26} c={C.dim} at="4.56s" out="5.84s">start: w = (0, 0.3, −0.6)</Lab>
      {S.on('20.56s') ? <div style={{position: 'absolute', left: 1140, top: 580, width: 440, height: 170, boxSizing: 'border-box', borderRadius: 18, border: `2.5px dashed ${rgba(C.slate, 0.5)}`, background: rgba(C.panel2, 0.4), opacity: S.lin('20.56s', 12)}}>
        <div style={{padding: '14px 22px', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.dim}}>solve for w</div>
      </div> : null}
      <Lab x={1140} y={800} s={30} c={C.text} at="23.84s" w={600}>each example just nudged the line</Lab>
    </>
  );
};
