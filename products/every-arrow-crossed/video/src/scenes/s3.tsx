// Scenes for section 3: What nobody can predict (S3-1 … S3-3)
import React from 'react';
import {gridlines} from '@remotion/effects/gridlines';
import {C, FONT, MONO, rgba, useS, Svg, H} from '../kit';
import {Fx, Illus} from '../fx';
import {useP, txt, lerp, clamp01, mix, Lab, Cap, Tick, Cross, Rover, Flame, Yard, Gravel, VBack, Out, VG} from '../motifs';

// ---------------------------------------------------------------- S3-1 · Emergent behavior: a fire triangle for behavior
export const F09: React.FC = () => {
  const {S, e, l} = useP();
  const A = {x: 960, y: 290}, B = {x: 560, y: 860}, Cc = {x: 1360, y: 860};
  const side = (p: {x: number; y: number}, q: {x: number; y: number}, k: string, c: string) => {
    const t = e(k, 16);
    if (t <= 0) return null;
    return <line x1={p.x} y1={p.y} x2={lerp(p.x, q.x, t)} y2={lerp(p.y, q.y, t)} stroke={c} strokeWidth={12} strokeLinecap="round" />;
  };
  const f1 = S.on('8.40s') ? S.sp('8.40s') : 0;
  const out1 = l('14.04s', 8);
  const f2 = S.on('14.04s', 14) ? S.sp('14.04s', 14) : 0;
  const leap = e('16.32s', 40);
  const FP1 = {x: 960, y: 690}, FP2 = {x: 1080, y: 760};
  return (
    <>
      <H color={C.red} at="0.96s">3 · emergent behavior</H>
      <Out k="s3">
        <Svg>
          {side(A, B, '5.04s', C.blue)}
          {side(B, Cc, '5.92s', C.amber)}
          {side(Cc, A, '7.16s', C.violet)}
          {f1 > 0 && out1 < 1 ? <Flame x={FP1.x} y={FP1.y} s={1.4 * f1 * (1 - out1)} o={1 - out1} /> : null}
          {f2 > 0 ? <Flame x={FP2.x} y={FP2.y} s={1.4 * f2} /> : null}
          {S.on('11.92s') ? <line x1={FP1.x + 40} y1={FP1.y - 40} x2={1300} y2={430} stroke={C.red} strokeWidth={2.5} opacity={l('11.92s', 10) * (1 - out1)} /> : null}
          {S.on('14.04s', 18) ? <line x1={FP2.x + 40} y1={FP2.y - 40} x2={1300} y2={560} stroke={C.amber} strokeWidth={2.5} opacity={l('14.04s', 10, 18)} /> : null}
        </Svg>
        <Lab x={720} y={520} a="r" at="5.04s" s={36} c={C.blue} w={700}>platform</Lab>
        <Lab x={960} y={890} a="c" at="5.92s" s={36} c={C.amber} w={700}>environment</Lab>
        <Lab x={1200} y={520} at="7.16s" s={36} c={C.violet} w={700}>designed behavior</Lab>
        <Lab x={1310} y={400} at="11.92s" out="14.04s" s={34} c={C.red} w={700}>a change nobody planned</Lab>
        <Lab x={1310} y={540} at="14.04s" d={18} s={34} c={C.amber} w={700}>when? no one can say</Lab>
        <Illus x={110} y={960} at="s1" />
      </Out>
      <VBack n={3} at="s3" groups={[['23.48s', ['c0', 'c1', 'c2', 'c3', 'c4', 'tR2', 'tR3']]]} fillAt={'23.48s'} st={2} cross={[1, 1, S.on('23.48s') ? 1 : leap * 0.62, 1, 1]} />
    </>
  );
};

// ---------------------------------------------------------------- S3-2 · Concrete and gravel: the drill yard and the real call
export const F10: React.FC = () => {
  const {S, e, l} = useP();
  const LY = {x: 110, y: 300, w: 790, h: 380}, RY = {x: 1020, y: 300, w: 790, h: 380};
  const split = e('6.16s', 18);
  const run = e('8.72s', 54);
  const slip = S.on('11.92s') ? clamp01((S.f - S.at('11.92s')) / 54) : 0;
  const x2 = 1090 + 420 * Math.min(1, slip * 1.3);
  const wob = slip > 0 ? Math.sin(slip * 14) * 14 * slip : 0;
  const m = e('s4', 30); // the yard becomes a model frame
  const fr = {x: lerp(LY.x, 560, m), y: lerp(LY.y, 330, m), w: lerp(LY.w, 800, m), h: lerp(LY.h, 420, m)};
  const shapes = e('29.00s', 26);
  const close = e('30.80s', 14);
  const labs = ['32.32s', '32.88s', '33.52s', '34.76s'];
  let li = -1; labs.forEach((k, i) => { if (S.on(k)) li = i; });
  const SH = [[400, 380, 'c'], [430, 640, 't'], [1500, 400, 's'], [1520, 660, 'c'], [760, 860, 's'], [1160, 860, 't']] as const;
  return (
    <>
      <H color={C.red} at="1.20s">4 · unknown unknowns</H>
      {split > 0 && m < 1 ? <div style={{position: 'absolute', left: 959, top: 290, width: 3, height: 600 * split, background: C.line, opacity: 1 - m}} /> : null}
      <Svg>
        {S.on('s1') ? (
          <g opacity={l('s1', 12)}>
            {m <= 0 ? <Yard {...LY} /> : (
              <g>
                <rect x={fr.x} y={fr.y} width={fr.w} height={fr.h} rx={10} fill={mix('#1d2440', C.panel, m)} stroke={mix(C.slate, C.violet, m)} strokeWidth={lerp(3, 4, m) + 5 * close} />
              </g>
            )}
            {m < 1 ? (
              <g opacity={1 - m}>
                <line x1={LY.x + 70} y1={560} x2={LY.x + 70 + 600 * run} y2={560} stroke={C.teal} strokeWidth={4} strokeDasharray="10 10" opacity={0.7} />
                <Rover x={LY.x + 70 + 600 * run} y={600} s={0.7} />
                {S.on('8.72s', 54) ? <Tick x={LY.x + 740} y={470} s={60} o={l('8.72s', 10, 54)} /> : null}
              </g>
            ) : null}
          </g>
        ) : null}
        {S.on('s2') ? (
          <g opacity={l('s2', 12) * (1 - m)}>
            <Gravel {...RY} seed="call" />
            <text x={RY.x + 18} y={RY.y + 36} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.amber}>the call</text>
            <line x1={1090} y1={560} x2={1690} y2={560} stroke={C.teal} strokeWidth={4} strokeDasharray="10 10" opacity={0.35} />
            <path d={`M1090,560 Q${(1090 + x2) / 2},${560 + wob * 2} ${x2},${560 + wob}`} fill="none" stroke={C.red} strokeWidth={4} opacity={slip > 0 ? 0.8 : 0} />
            <Rover x={x2} y={600 + wob} s={0.7} rot={wob * 1.4} />
            {slip >= 1 ? <Cross x={x2 + 110} y={470} s={50} o={l('11.92s', 10, 54)} /> : null}
            {S.on('18.24s') ? <circle cx={x2} cy={560} r={lerp(240, 120, e('18.24s', 20))} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="12 10" opacity={l('18.24s', 12)} /> : null}
          </g>
        ) : null}
        {/* the factors left outside the model */}
        {shapes > 0 ? SH.map(([x, y, k], i) => {
          const p = clamp01(shapes * 3 - i * 0.35);
          const dx = (x < 960 ? -1 : 1) * (1 - p) * 140;
          const fill = rgba(C.amber, 0.25), st = C.amber;
          return (
            <g key={i} opacity={p} transform={`translate(${dx} 0)`}>
              {k === 'c' ? <circle cx={x} cy={y} r={36} fill={fill} stroke={st} strokeWidth={3} /> : k === 's' ? <rect x={x - 34} y={y - 34} width={68} height={68} rx={8} fill={fill} stroke={st} strokeWidth={3} /> : <path d={`M${x},${y - 40} L${x + 40},${y + 30} L${x - 40},${y + 30} Z`} fill={fill} stroke={st} strokeWidth={3} />}
            </g>
          );
        }) : null}
      </Svg>
      <Out k="s4">
        {S.on('s1') ? <Illus x={LY.x} y={LY.y + LY.h + 14} at="s1" /> : null}
        {S.on('s2') ? <Illus x={RY.x} y={RY.y + RY.h + 14} at="s2" /> : null}
        <Lab x={960} y={740} a="c" at="14.04s" s={36} w={700}>same system, same line, different ground</Lab>
        <Lab x={1415} y={810} a="c" at="18.24s" s={32} c={C.amber} w={700}>which factors drive it?</Lab>
        {(['21.40s', '22.08s', '23.76s'] as const).map((k, i) => (
          <div key={k} style={{position: 'absolute', left: 1060 + i * 260, top: 870, width: 230, height: 62, borderRadius: 10, border: `2.5px dashed ${C.line}`, opacity: S.on('18.24s') ? l('18.24s', 12) : 0, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <span style={{...txt(28, 600, C.dim)}}>{['tools', 'methods', 'rules of thumb'][i]}</span>
            {S.on(k) ? <div style={{position: 'absolute', left: 10, right: 10, top: 29, height: 4, background: C.red, transformOrigin: 'left', transform: `scaleX(${e(k, 10)})`}} /> : null}
          </div>
        ))}
      </Out>
      {m > 0.6 && li >= 0 ? (
        <div style={{position: 'absolute', left: 590, top: 350, ...txt(40, 800, C.violet)}}>
          {['models', 'designs', 'simulations', 'tests'].map((t, i) => (
            <span key={t} style={{position: 'absolute', whiteSpace: 'nowrap', opacity: i === li ? S.lin(labs[i], 8) : 0, color: C.violet}}>{t}</span>
          ))}
        </div>
      ) : null}
      {m > 0.6 ? <Lab x={960} y={560} a="c" at="s4" d={20} s={34} c={C.dim} italic>what was included</Lab> : null}
      {shapes > 0 ? <Lab x={960} y={940} a="c" at="29.00s" d={20} s={32} c={C.amber} italic>left out</Lab> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-3 · Too many cases: the grid of situations collapses into haze
const iso = (x: number, y: number, z: number, c: number, ox: number, oy: number) => ({X: ox + (x - z) * c * 0.866, Y: oy + (x + z) * c * 0.5 - y * c});
export const F11: React.FC = () => {
  const {S, e, l} = useP();
  const dials = S.on('3.92s') ? S.sp('3.92s') : 0;
  const mult = S.on('5.68s') ? clamp01((S.f - S.at('5.68s')) / 50) : 0;
  const flat = e('s2', 14);
  // the grid: size 120 → 2 and tilt from 13.12 s to 15.28 s
  const z = S.on('13.12s') ? clamp01((S.f - S.at('13.12s')) / (S.at('15.28s') - S.at('13.12s'))) : 0;
  const gs = Math.max(2, Math.round(120 * Math.pow(2 / 120, z)));
  const lw = Math.max(0.4, Math.min(2.5, gs * 0.1));
  const rot = 62 * Math.min(1, z * 1.4);
  const haze = S.on('15.28s') ? S.ease('15.28s', 18) : 0;
  const fxOn = S.on('s2') && haze < 1;
  const GX = 110, GY = 470, GW = 900, GH = 470;
  const reveal = e('s2', 16);
  const cells: React.ReactNode[] = [];
  if (mult > 0 && flat < 1) {
    const c = 46, ox = 560, oy = 650;
    const face = (pts: {X: number; Y: number}[], k: string, fill: string, idx: number) => {
      const p = clamp01(mult * 64 / 3 - idx / 3);
      if (p <= 0) return;
      cells.push(<polygon key={k} points={pts.map(q => `${q.X},${q.Y}`).join(' ')} fill={fill} stroke={C.slate} strokeWidth={2} opacity={p} />);
    };
    let idx = 0;
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) {
      face([iso(a, 4, b, c, ox, oy), iso(a + 1, 4, b, c, ox, oy), iso(a + 1, 4, b + 1, c, ox, oy), iso(a, 4, b + 1, c, ox, oy)], `t${a}${b}`, rgba(C.slate, 0.22), idx++);
      face([iso(4, a, b, c, ox, oy), iso(4, a + 1, b, c, ox, oy), iso(4, a + 1, b + 1, c, ox, oy), iso(4, a, b + 1, c, ox, oy)], `r${a}${b}`, rgba(C.slate, 0.12), idx++);
      face([iso(a, b, 4, c, ox, oy), iso(a + 1, b, 4, c, ox, oy), iso(a + 1, b + 1, 4, c, ox, oy), iso(a, b + 1, 4, c, ox, oy)], `l${a}${b}`, rgba(C.slate, 0.06), idx++);
    }
  }
  const dial = (cx: number, i: number) => {
    const sel = Math.floor(S.f / 9 + i * 2) % 4;
    return (
      <g key={i} opacity={dials} transform={`translate(${cx} 330)`}>
        <circle r={58} fill={C.panel2} stroke={C.slate} strokeWidth={4} />
        {[0, 1, 2, 3].map(k => {
          const a = (-150 + k * 40) * Math.PI / 180;
          return <circle key={k} cx={Math.cos(a) * 44} cy={Math.sin(a) * 44} r={6} fill={k === sel && mult > 0 && mult < 1 ? C.amber : C.slate} />;
        })}
        <line x1={0} y1={0} x2={Math.cos((-150 + sel * 40) * Math.PI / 180) * 30} y2={Math.sin((-150 + sel * 40) * Math.PI / 180) * 30} stroke={C.amber} strokeWidth={5} strokeLinecap="round" />
        <text y={96} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.slate}>factor {i + 1}</text>
      </g>
    );
  };
  const dimL = (k: string) => (S.on(k) ? 1 - 0.5 * S.lin(k, 10) : 1);
  return (
    <>
      <Out k="s4">
        <Svg>
          {[360, 560, 760].map((x, i) => dial(x, i))}
          <g transform={`translate(0 700) scale(1 ${Math.max(0.001, 1 - flat)}) translate(0 -700)`}>{cells}</g>
        </Svg>
        {S.on('3.92s') ? <Illus x={110} y={250} at="3.92s" t="for example" /> : null}
        {S.on('s2') ? (
          <div style={{position: 'absolute', left: GX, top: GY, width: GW, height: GH, clipPath: `inset(${(1 - reveal) * 50}% 0 ${(1 - reveal) * 50}% 0)`}}>
            <Fx w={GW} h={GH} effects={fxOn ? [gridlines({gridSize: gs, lineWidth: lw, lineColor: '#9eabd0', rotationX: rot, perspective: 900, offsetY: 0, maskToSourceAlpha: true})] : []}>
              <div style={{position: 'absolute', inset: 0, background: '#0d1328', borderRadius: 4}} />
            </Fx>
            {haze > 0 ? <div style={{position: 'absolute', inset: 0, opacity: haze, background: 'linear-gradient(180deg, #0a0f1f 0%, #0a0f1f 22%, #59627f 30%, #3a4260 55%, #1b2240 100%)'}} /> : null}
          </div>
        ) : null}
        <Lab x={1080} y={300} at="9.52s" s={34} w={700} dim="13.12s"><span style={{fontFamily: MONO}}>3</span> factors × <span style={{fontFamily: MONO}}>4</span> settings = <span style={{fontFamily: MONO, color: C.amber}}>64</span> situations</Lab>
        <Lab x={1080} y={350} at="9.52s" d={14} s={30} c={C.teal} w={600} dim="13.12s">one test: <span style={{fontFamily: MONO}}>1 in 64</span></Lab>
        <Lab x={1080} y={430} at="13.12s" s={34} w={700} dim="15.28s"><span style={{fontFamily: MONO}}>10</span> factors: <span style={{fontFamily: MONO, color: C.amber}}>1,048,576</span></Lab>
        <Lab x={1080} y={480} at="13.12s" d={14} s={30} c={C.teal} w={600} dim="15.28s">one test: <span style={{fontFamily: MONO}}>1 in 1,048,576</span></Lab>
        <Lab x={1080} y={560} at="15.28s" s={34} w={700}><span style={{fontFamily: MONO}}>20</span> factors: about <span style={{fontFamily: MONO, color: C.amber}}>1.1 trillion</span></Lab>
        {S.on('9.52s') ? <Illus x={1080} y={250} at="9.52s" t="for example" /> : null}
        <Lab x={1080} y={690} at="17.68s" s={48} w={800}>state space explosion</Lab>
        <Lab x={1080} y={760} at="20.08s" s={34} c={C.dim} w={600} maxW={740}>not tractable to test an adequate fraction</Lab>
      </Out>
      <VBack n={4} at="s4" groups={[['23.20s', ['c0', 'c1', 'c2', 'c3', 'c4']], ['27.28s', ['kR0', 'kR1', 'kR2', 'kR3', 'kR4']]]} fillAt="30.96s" />
    </>
  );
};
