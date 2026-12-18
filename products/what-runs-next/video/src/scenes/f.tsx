// Chapter 4, The dog at the gate: S0401 if nobody comes; S0402 the last gate on the round;
// S0403 the clockwork hand; S0404 a contented dog; S0405 the name on the collar.
import React from 'react';
import {lightLeak} from '@remotion/effects/light-leak';
import {C, FONT, MONO, rgba, useS, Ring, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {D, IRQ, MAIN, AMBER, FAULT} from '../palette';
import {V} from '../values';
import {SvgL, Lab, Head, Panel, Arm, Term, ez, lin, win, pulse, lerp, clamp01, steps, easeIO, KK, SS} from '../motifs';
import {House, StreetBack, StreetGround, Night, Lantern, Stars, Fade, TopFade, Glow, Dog, Bowl, Gate, gateLamp, Tree, StreetLamp, RingTown, ringPt, ringT, RING, Bench, useUid, Light} from '../town';
import {Chip, B} from './a';

// ================================================================ the gate end of the street
const GY = 806;
export const GATE = {x: 1640, y: 850, s: 1.28}, DOG = {x: 1330, y: 946, s: 1.2}, BOWL = {x: 1075, y: 950, s: 1.15};
/** where a stroking hand or the lantern meets the dog's head */
export const PET = {x: DOG.x - 100, y: DOG.y - 186};
export const YARD = {x: 636, y: 806};
/** The gate end of the street by day: two houses, a dead-end yard between them, then the gate. */
export const GateArt: React.FC<{open?: number; lamp?: number}> = ({open = 0, lamp = 0}) => <g>
  <StreetBack horizon={640} px={-160} />
  {/* the yard: a side street that goes nowhere */}
  <House i={4} x={470} y={700} s={0.62} noSign /><House i={5} x={640} y={704} s={0.62} noSign />
  <path d="M 490 700 H 790 L 830 812 H 450 Z" fill="#8e8882" />{[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(k => <ellipse key={r + '-' + k} cx={510 + k * 66 + r * 8} cy={720 + r * 32} rx={24} ry={9} fill={k % 2 ? D.cobbleHi : D.cobble} opacity={0.7} />))}
  <rect x={488} y={640} width={304} height={66} fill="#a0704f" />{Array.from({length: 24}, (_, k) => <rect key={k} x={490 + (k % 8) * 38} y={644 + Math.floor(k / 8) * 21} width={34} height={17} rx={2} fill={k % 3 ? '#b27f5c' : '#96654a'} />)}<rect x={480} y={630} width={320} height={14} rx={4} fill={D.stone} />
  <House i={0} x={-110} y={GY} s={0.98} noSign /><House i={1} x={184} y={GY} s={0.98} noSign />
  <House i={3} x={818} y={GY} s={0.98} noSign /><House i={2} x={1158} y={GY} s={0.96} noSign />
  <StreetGround y={GY} />
  <path d={`M 1480 ${GY + 60} H 1800 L 1860 1100 H 1440 Z`} fill={D.road} opacity={0.5} />
  <Tree x={1470} y={GY + 6} s={1.25} /><Tree x={1880} y={GY + 16} s={1.5} />
  <Gate x={GATE.x} y={GATE.y} s={GATE.s} open={open} lamp={lamp} />
</g>;
export const moon: Light[] = [{x: 1240, y: 860, r: 430, ry: 230, a: 0.72, cool: true}, {x: GATE.x, y: 720, r: 300, a: 0.4, cool: true}];

// ================================================================ S0401 If nobody comes
export const S0401: React.FC = () => {
  const S = useS();
  const near = PET.x - 95;
  const lx = S.on('reset', 24) ? steps(S, 60, [['reset', 250, 40], ['ord', near, 4]], 46)
    : steps(S, 330, [['t0', 700], ['wd', near, 8], ['pet', 840, 22], ['pet2', near, -8], ['dead', YARD.x + 10, -4]], 26);
  const inYard = S.on('dead', -4) && !S.on('reset', 24) ? S.ease('dead', 26, -4) : 0;
  const ly = lerp(778, 716, inYard), ls = lerp(1.35, 0.95, inYard);
  const strokes: [KK, number][] = [['pet', 0], ['pet2', 12]];
  // the bowl is a plain countdown: full at each stroke, empty when the dog stands
  const T = S.at('bark') - S.at('pet2', 12);
  const last = S.on('ord', 128) ? Math.min(S.f, S.at('ord', 140)) : S.on('ord', 52) ? Math.min(S.f, S.at('ord', 64)) : S.on('reset', 24) ? S.at('reset', 24) : S.on('pet2', 12) ? S.at('pet2', 12) : S.on('pet') ? S.at('pet') : S.at('pet') - T * 0.62;
  const lev = clamp01(1 - (S.f - last) / T);
  const barking = S.on('bark') && !S.on('reset', 24);
  const sweep = S.on('reset') ? S.lin('reset', 52) : 0, leak = Math.sin(Math.PI * clamp01(sweep));
  const petting = Math.max(pulse(S, 'pet', 24), pulse(S, 'pet2', 24, 12), pulse(S, 'ord', 24, 52), pulse(S, 'ord', 24, 128));
  const gut = inYard >= 1 ? 0.75 : 1, relit = S.on('reset', 24) ? lin(S, 'reset', 14, 34) : gut;
  const off = win(S, 'reset', 'reset', 10, 4, 30);
  void strokes;
  return <>
    <SvgL>
      <GateArt />
      <Night lights={[{x: lx, y: ly, r: 520 * ls / 1.35, ry: 380 * ls / 1.35, a: relit * (1 - off)}, ...moon.map(m => ({...m, a: (m.a || 1) * (1 - 0.6 * off)}))]} />
      <Stars h={320} />
      <Bowl x={BOWL.x} y={BOWL.y} s={BOWL.s} level={lev} />
      <Dog x={DOG.x} y={DOG.y} s={DOG.s} pose={barking ? (S.on('bark', 14) && !S.on('bark', 34) ? 'bark' : 'stand') : 'lie'} happy={petting > 0.2} wag={petting * 16 * Math.sin(S.f * 0.8)} />
      <Lantern x={lx + petting * 34 * Math.sin(S.f * 0.45)} y={ly} s={ls} lit={relit > 0.1 ? relit : 0} swing={petting ? 10 * Math.sin(S.f * 0.5) : 0} t={S.f} o={1} />
      <Fade /><TopFade h={240} />
    </SvgL>
    {/* sunrise: the light leak on a copy layer behind a soft mask that sweeps across the street */}
    {sweep > 0 && sweep < 1 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 0.82 * leak, WebkitMaskImage: `linear-gradient(100deg, transparent ${sweep * 190 - 90}%, black ${sweep * 190 - 45}%, black ${sweep * 190}%, transparent ${sweep * 190 + 30}%)`, maskImage: `linear-gradient(100deg, transparent ${sweep * 190 - 90}%, black ${sweep * 190 - 45}%, black ${sweep * 190}%, transparent ${sweep * 190 + 30}%)`}}>
      <Fx w={1920} h={1080} effects={[lightLeak({seed: 3, progress: lerp(0.3, 0.6, sweep), hueShift: 24})]}><div style={{width: 1920, height: 1080, background: '#3a2410'}} /></Fx>
    </div> : null}
    <Head>What a watchdog is for</Head>
    <Chip right x={1820} y={104} c={AMBER} o={ez(S, 'wd', 12)} t={<><B c={AMBER}>watchdog timer:</B> no signal in time → reset</>} />
    <Chip right x={1820} y={172} c={FAULT} o={ez(S, 'reset', 12, 20)} t={<B c={FAULT}>reset</B>} />
    <Chip right x={1700} y={172} c={MAIN} o={ez(S, 'ord', 12)} t={<><B c={MAIN}>fail-safe:</B> when nothing else can bring it back</>} />
    <Illus x={100} y={984} at={0} />
  </>;
};

// ================================================================ S0402 The last gate on the round
const DOORS = ['button', 'light', 'sensor', 'message', 'clock'];
export const Disc: React.FC<{x: number; y: number; r: number; n: number; pop?: number; flash?: number}> = ({x, y, r, n, flash = 0}) => <g transform={`translate(${x},${y})`}>
  {flash > 0 ? <circle r={r * 1.25} fill={AMBER} opacity={0.4 * flash} /> : null}
  <circle cx={r * 0.04} cy={r * 0.07} r={r} fill="#00000060" /><circle r={r} fill="#d8c79a" stroke="#8a744e" strokeWidth={r * 0.07} /><circle r={r * 0.2} fill="none" stroke="#8a744e" strokeWidth={r * 0.05} />
  {Array.from({length: V.stamps}, (_, k) => { const a = (-90 + k * 72) * Math.PI / 180, p = clamp01(n - k), cx = r * 0.62 * Math.cos(a), cy = r * 0.62 * Math.sin(a); return <g key={k}><circle cx={cx} cy={cy} r={r * 0.24} fill="none" stroke="#a8966c" strokeWidth={r * 0.035} strokeDasharray={`${r * 0.09} ${r * 0.07}`} />{p > 0 ? <g transform={`translate(${cx},${cy}) scale(${1.5 - 0.5 * p})`} opacity={p}><circle r={r * 0.24} fill={MAIN} /><path d={`M ${-r * 0.1} 0 L ${-r * 0.02} ${r * 0.09} L ${r * 0.12} ${-r * 0.09}`} fill="none" stroke="#0e2224" strokeWidth={r * 0.055} strokeLinecap="round" strokeLinejoin="round" /></g> : null}</g>; })}
</g>;
export const S0402: React.FC = () => {
  const S = useS();
  const g = ringPt(0);
  // one full round from the gate to the gate by "main loop", then another, slower
  const t = S.on('longer', -10) ? 0.05 + Math.min(0.95, (S.f - S.at('longer', -10)) / (S.dur - 30 - S.at('longer', -10)) * 0.95)
    : 0.05 + 0.93 * clamp01((S.f - 6) / (S.at('main', 8) - 6));
  const n1 = DOORS.filter((_, i) => t > ringT(i)).length;
  const lastT = n1 > 0 ? ringT(n1 - 1) : 0, n = n1 === 0 ? 0 : n1 - 1 + clamp01((t - lastT) / 0.018);
  const p = ringPt(t), open = n1 === 5 ? clamp01((t - ringT(4) - 0.02) / 0.06) : 0;
  const atGate = t > 0.955 ? clamp01((t - 0.955) / 0.02) : 0;
  const dogX = g.x + 158, dogY = g.y + 84;
  const bowl = S.on('longer', -10) ? t > 0.965 ? 1 : 1 - 0.8 * ((t - 0.05) / 0.95) : t > 0.955 ? 1 : 1 - 0.85 * t;
  const corner = win(S, 'corner', 'low', 12, -4, 0);
  const door1 = ringPt(ringT(1));
  const ca = S.f * 0.42;
  const bright = ez(S, 'low', 20);
  return <>
    <SvgL>
      <RingTown labels={[...DOORS, 'display']} signs={[1, 1, 1, 1, 1, 0]} square={<g />}>
        <Gate x={g.x} y={g.y + 46} s={0.86} open={open} lamp={atGate} />
      </RingTown>
      <Night lights={[{x: p.x, y: p.y - 40, r: 400, ry: 280, a: 1 - 0.4 * corner}, {x: g.x + 90, y: g.y - 20, r: 300, ry: 210, a: 0.75, cool: true}, {x: RING.cx, y: RING.cy, r: 420, ry: 170, a: 0.5, cool: true}]} />
      <Stars h={240} />
      {bright > 0 || corner > 0 ? <ellipse cx={RING.cx} cy={RING.cy} rx={RING.rx} ry={RING.ry} fill="none" stroke={MAIN} strokeWidth={8} strokeDasharray="26 18" strokeDashoffset={-S.f * 1.5} opacity={0.25 + 0.6 * bright} /> : null}
      {corner > 0 ? <g opacity={corner}><ellipse cx={door1.x + 6} cy={door1.y} rx={96} ry={46} fill="none" stroke={FAULT} strokeWidth={8} /><circle cx={door1.x + 6 + 96 * Math.cos(ca)} cy={door1.y + 46 * Math.sin(ca)} r={15} fill="#fff" stroke={FAULT} strokeWidth={6} /></g> : null}
      <Bowl x={dogX - 16} y={dogY + 96} s={0.76} level={bowl} />
      <Dog x={dogX + 8} y={dogY} s={0.6} pose="lie" happy={atGate > 0.4} wag={atGate * 14 * Math.sin(S.f * 0.8)} />
      <Lantern x={p.x} y={p.y - 46} s={0.74} swing={5 * Math.sin(S.f * 0.16)} t={S.f} />
      <Disc x={p.x + 52} y={p.y - 14} r={25} n={n} />
      {/* the same disc, enlarged in the middle of the square */}
      <Disc x={RING.cx} y={RING.cy - 4} r={126} n={n} flash={n >= 5 ? 0.8 : 0} />
      <Fade />
    </SvgL>
    <Head>Where it belongs</Head>
    <Chip right x={1820} y={104} c={MAIN} o={ez(S, 'one', 12)} t={<><B c={MAIN}>one place:</B> the main loop, where everything has to pass</>} />
    <Illus x={100} y={984} at={0} />
  </>;
};

// ================================================================ the clockwork hand
/** A violet clockwork on a wall bracket: a timer dial, a wound spring and a jointed arm with a glove. */
const ClockHand: React.FC<{x: number; y: number; tx: number; ty: number; tick?: number; s?: number; dial?: boolean}> = ({x, y, tx, ty, tick = 0, s = 1, dial = true}) => {
  const ex = (x + tx) / 2 + (ty - y) * 0.28, ey = (y + ty) / 2 - 30 * s;
  return <g>
    <path d={`M ${x} ${y} L ${ex} ${ey} L ${tx} ${ty - 34 * s}`} stroke="#3a2f66" strokeWidth={26 * s} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M ${x} ${y} L ${ex} ${ey} L ${tx} ${ty - 34 * s}`} stroke="#a98bf0" strokeWidth={16 * s} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={ex} cy={ey} r={15 * s} fill="#d9d0ee" stroke="#3a2f66" strokeWidth={5 * s} />
    <g transform={`translate(${tx},${ty}) scale(${s})`}><rect x={-20} y={-48} width={40} height={20} rx={6} fill="#efe6ff" stroke="#3a2f66" strokeWidth={4} /><path d="M -26 -30 C -44 -14 -46 4 -38 8 C -30 10 -26 2 -22 -2 C -22 14 -14 18 -9 8 C -6 20 6 20 8 8 C 14 18 24 12 24 0 C 30 -10 28 -26 20 -30 Z" fill="#f7f2ff" stroke="#3a2f66" strokeWidth={4} strokeLinejoin="round" /></g>
    {dial ? <g transform={`translate(${x},${y}) scale(${s})`}>
      {Array.from({length: 12}, (_, k) => <rect key={k} x={-9} y={-92} width={18} height={20} rx={3} fill="#6c54b8" transform={`rotate(${k * 30 + tick * 30})`} />)}<circle r={78} fill="#7c5fd0" stroke="#3a2f66" strokeWidth={6} /><circle r={58} fill="#f3eeff" stroke="#3a2f66" strokeWidth={4} />{Array.from({length: 12}, (_, k) => <line key={k} y1={-50} y2={k % 3 ? -43 : -38} stroke="#3a2f66" strokeWidth={4} transform={`rotate(${k * 30})`} />)}<path d="M 0 8 V -42" stroke="#7c5fd0" strokeWidth={8} strokeLinecap="round" transform={`rotate(${tick * 360})`} /><circle r={8} fill="#3a2f66" />
    </g> : null}
  </g>;
};
const Bracket: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><rect x={62} y={-100} width={22} height={200} rx={6} fill={D.iron} /><path d="M 70 -80 H -10 M 74 70 L 8 10" stroke={D.iron} strokeWidth={16} strokeLinecap="round" /></g>;

// ================================================================ S0403 Pause: what's wrong with this?
const K3 = 1.62;
export const S0403: React.FC = () => {
  const S = useS();
  // the same gate, closer: everything in street units under one camera
  const cam = `translate(${-726},${620 - 800 * K3}) scale(${K3})`;
  const set = ez(S, 'timer', 22), sig = ez(S, 'sig', 20);
  const gx = 1395, gy = 610;
  return <>
    <SvgL>
      <g transform={cam}><GateArt /></g>
      <g transform={cam}><Night lights={[{x: 1260, y: 840, r: 420, ry: 300, a: 0.95, cool: true}, {x: gx, y: gy, r: 220, a: 0.7 * set, c: '#a98bf0'}]} /></g>
      <g transform={cam}>
        <Bowl x={BOWL.x} y={BOWL.y - 16} s={BOWL.s * 0.9} level={0.8} />
        <Dog x={DOG.x} y={DOG.y - 16} s={DOG.s} pose="lie" />
        <g opacity={set} transform={`translate(0,${(1 - set) * -60})`}><Bracket x={gx} y={gy} /><ClockHand x={gx} y={gy} tx={lerp(1290, PET.x + 4, sig)} ty={lerp(690, PET.y + 6, sig)} tick={0.12} /></g>
      </g>
      <Fade from={980} to={1080} /><TopFade h={250} />
    </SvgL>
    <Head>A good idea?</Head>
    <Panel x={100} y={250} w={720} h={600} o={ez(S, 'timer', 14)} c={rgba(IRQ, 0.7)} />
    <div style={{position: 'absolute', left: 146, top: 292, opacity: ez(S, 'timer', 14), fontFamily: MONO, fontWeight: 700, fontSize: 44, lineHeight: 1.4, color: C.text, whiteSpace: 'pre'}}><span style={{color: '#c3b0f5'}}>timer interrupt:</span>{'\n'}<span style={{opacity: sig}}>  pet the watchdog</span></div>
    <Lab x={146} y={458} s={50} wt={800} o={ez(S, 'q', 14)}>What’s wrong with that?</Lab>
    <Ring x={460} y={654} r={80} />
    <Illus x={100} y={984} at={0} />
  </>;
};

// ================================================================ S0404 Answer: three ways to waste a watchdog
export const S0404: React.FC = () => {
  const S = useS();
  const st = S.f * 0.24;
  const dly = ez(S, 'delay', 24), spr = ez(S, 'sprinkle', 22);
  const a = S.on('stuck') ? S.ease('stuck', 24) : 0;
  const orb = S.f * 0.11;
  const lx = lerp(760, YARD.x + 64 * Math.cos(orb), a), ly = lerp(770, 728 + 18 * Math.sin(orb), a);
  const gx = 1395, gy = 596;
  const homeX = PET.x + 4 + 26 * Math.sin(st), homeY = PET.y - 4 + 5 * Math.cos(st * 2);
  const benchX = 986, benchY = 858;
  const hx = lerp(homeX, benchX + 10 + 18 * Math.sin(st), dly), hy = lerp(homeY, benchY - 130, dly);
  const spots = [120, 330, 560, 850, 1040, 1260];
  return <>
    <SvgL>
      <GateArt />
      <Night lights={[{x: lx, y: ly, r: lerp(440, 260, a), ry: lerp(330, 200, a)}, {x: 1260, y: 860, r: 400, ry: 230, a: 0.8, cool: true}, {x: gx, y: gy, r: 200, a: 0.5 * (1 - spr), c: '#a98bf0'}]} />
      <Stars h={320} />
      {S.on('delay') ? <g opacity={dly * (1 - 0.0)}><Bench x={benchX} y={benchY} s={1.0} /><rect x={benchX - 66} y={benchY - 52} width={132} height={44} rx={8} fill="#18213a" stroke={IRQ} strokeWidth={3} /><text x={benchX} y={benchY - 20} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.text}>delay</text></g> : null}
      <Dog x={DOG.x} y={DOG.y} s={DOG.s} pose="lie" happy={dly < 0.5} wag={dly < 0.5 ? 12 * Math.sin(st * 1.6) : 0} look={spr > 0.5 ? 4 : 0} />
      <Bowl x={BOWL.x - 6} y={BOWL.y + 8} s={BOWL.s * 0.95} level={lerp(0.96, 0.9, 0.5 + 0.5 * Math.sin(st))} />
      <g opacity={1 - spr}><Bracket x={gx} y={gy} /><ClockHand x={gx} y={gy} tx={hx} ty={hy} tick={S.f / 26} /></g>
      {spr > 0 ? spots.map((x, i) => { const px = lerp(gx, x, spr), w = S.f * 0.2 + i * 1.7; return <g key={i} opacity={spr}><ClockHand x={px} y={GY - 190} tx={px - 46 + 14 * Math.sin(w)} ty={GY - 66 + 8 * Math.cos(w)} s={0.6} tick={S.f / 26 + i * 0.17} /></g>; }) : null}
      <Lantern x={lx} y={ly} s={lerp(1.2, 0.8, a)} swing={8 * Math.sin(orb * 2)} t={S.f} />
      {a > 0.9 ? <g opacity={lin(S, 'stuck', 10, 26)}><ellipse cx={YARD.x} cy={786} rx={88} ry={22} fill="none" stroke={FAULT} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-S.f * 2} /></g> : null}
      {S.on('hang') ? spots.map((x, i) => <g key={i} opacity={lin(S, 'hang', 8, i * 4)} transform={`translate(${x},${GY - 300})`}><circle r={25} fill="#18213a" stroke={FAULT} strokeWidth={5} /><text y={13} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill={FAULT}>?</text></g>) : null}
      <Fade /><TopFade h={330} />
    </SvgL>
    <Head>Three ways to waste a watchdog</Head>
    {([['keeps', 'in a timer interrupt'], ['delay', 'inside the delay function'], ['sprinkle', 'sprinkled through the slow parts']] as const).map(([k, t], i) => <Chip key={k} x={[100, 560, 1090][i]} y={204} c={FAULT} s={33} o={ez(S, k, 12)} t={<><B c={FAULT}>✗</B>  {t}</>} />)}
    <Illus x={100} y={984} at={0} />
  </>;
};

// ================================================================ S0405 The name on the collar
export const S0405: React.FC = () => {
  const S = useS();
  // off the ground and onto the shelf while debugging; down again before it ships
  const up = ez(S, 'off', 24) * (1 - ez(S, 'ship', 24, -6));
  const shelf = {x: 1000, y: 560};
  const bx = lerp(BOWL.x, shelf.x, up), by = lerp(BOWL.y, shelf.y, up) - 60 * Math.sin(Math.PI * up);
  const pin = win(S, 'bp', 'ship', 8, 0, 0);
  const strokeAt = (k0: KK, d = 0) => pulse(S, k0, 20, d);
  const petN = Math.max(strokeAt('led'), strokeAt('led', 34), strokeAt('heart'), strokeAt('heart', 30));
  const near = PET.x - 95;
  const lx = S.on('led', -18) ? steps(S, 700, [['led', near, -18]], 18) : steps(S, 330, [['t0', 480], ['bp', 700, -24], ['boot', 700]], 30);
  const lamp = petN;
  const gl = gateLamp(GATE.x, GATE.y, GATE.s);
  const zoom = ez(S, 'kick', 22);
  const A = 'KickTheDog()', Bn = 'PetTheDog()';
  const k = S.on('pet') ? (S.f - S.at('pet')) / 4 : 0;
  const n = Math.max(A.length, Bn.length);
  const name = Array.from({length: n}, (_, i) => (i < Math.floor(k) ? Bn[i] ?? '' : A[i] ?? '')).join('');
  const flip = S.on('pet') ? 1 : 0;
  const wag = S.on('words') ? 26 * Math.sin(Math.PI * 2 * clamp01((S.f - S.at('words')) / 24)) : 0;
  const tagRot = 180 * (1 - ez(S, 'pet', 14, -16));
  void tagRot;
  return <>
    <SvgL>
      <GateArt lamp={lamp} />
      <Night lights={[{x: lx, y: 778, r: 500, ry: 370}, ...moon, {x: gl.x, y: gl.y, r: 420 * lamp, a: lamp}]} />
      <Stars h={320} />
      {S.on('off') ? <g opacity={ez(S, 'off', 12) * (1 - lin(S, 'led', 14))}><rect x={shelf.x - 130} y={shelf.y} width={260} height={18} rx={5} fill="#8a5a37" stroke="#4b2f1e" strokeWidth={4} /><path d={`M ${shelf.x - 100} ${shelf.y + 18} V ${shelf.y + 56} L ${shelf.x - 66} ${shelf.y + 18} M ${shelf.x + 100} ${shelf.y + 18} V ${shelf.y + 56} L ${shelf.x + 66} ${shelf.y + 18}`} stroke="#4b2f1e" strokeWidth={8} fill="none" /><rect x={shelf.x - 62} y={shelf.y + 24} width={124} height={42} rx={8} fill="#18213a" stroke={AMBER} strokeWidth={3} /><text x={shelf.x} y={shelf.y + 54} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.text}>debug</text></g> : null}
      <Bowl x={bx} y={by} s={BOWL.s} level={S.on('led') ? 1 - 0.25 * (1 - petN) : 0.85} />
      <Dog x={DOG.x} y={DOG.y} s={DOG.s} pose={zoom > 0 ? 'sit' : 'lie'} happy={petN > 0.2} wag={wag + petN * 10 * Math.sin(S.f * 0.8)} />
      <Lantern x={lx + petN * 30 * Math.sin(S.f * 0.45)} y={778} s={1.35} t={S.f} swing={win(S, 'bp', 'bp', 4, 0, 20) * 12 * Math.sin(S.f * 0.6)} />
      {pin > 0 ? <g opacity={pin} transform={`translate(${770},${lerp(560, 690, ez(S, 'bp', 8))})`}><path d="M 0 40 L -8 -10 H 8 Z" fill="#cdd6e8" /><circle cy={-30} r={30} fill={FAULT} stroke="#8c3047" strokeWidth={5} /><circle cx={-9} cy={-40} r={9} fill="#fff" opacity={0.7} /><rect x={42} y={-56} width={186} height={50} rx={10} fill="#18213a" stroke={FAULT} strokeWidth={3} /><text x={135} y={-21} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.text}>breakpoint</text></g> : null}
      {lamp > 0 ? <Glow x={gl.x} y={gl.y} r={170} a={lamp} /> : null}
      <Fade /><TopFade h={240} />
    </SvgL>
    <Head>Living with it</Head>
    <Chip right x={1820} y={104} c={AMBER} o={ez(S, 'off', 12)} t="off while debugging" />
    <Chip right x={1820} y={172} c={MAIN} o={ez(S, 'boot', 12)} t="say so at boot" />
    <Chip right x={1820} y={240} c={AMBER} o={ez(S, 'led', 12)} t={<>blink an LED: a <B c={AMBER}>heartbeat</B></>} />
    {S.on('boot') && zoom < 1 ? <div style={{position: 'absolute', left: 100, top: 250, width: 660, boxSizing: 'border-box', opacity: ez(S, 'boot', 12) * (1 - zoom), background: '#0a101d', border: `2px solid ${C.line}`, borderRadius: 14, padding: '18px 26px', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.dim, whiteSpace: 'pre', lineHeight: 1.45}}>{'> booting\n'}<span style={{color: S.on('ship', 14) ? MAIN : FAULT}}>{S.on('ship', 14) ? '> watchdog: on' : '> watchdog: OFF (debug)'}</span></div> : null}
    {/* the collar tag, close up */}
    {zoom > 0 ? <SvgL style={{opacity: zoom}}>
      <path d="M 1196 800 L 830 420 M 1200 826 L 820 830" stroke={C.dim} strokeWidth={3} strokeDasharray="8 8" opacity={0.7} />
      <g transform={`translate(520,600) scale(${0.8 + 0.2 * zoom})`}><circle r={344} fill="#0e1524" opacity={0.75} /><path d="M -60 -340 C -60 -410 60 -410 60 -340" stroke="#aab6d2" strokeWidth={20} fill="none" />
        <g transform={`scale(${Math.abs(Math.cos(Math.PI * ez(S, 'pet', 16, -16)))},1)`}>
          <circle r={318} fill="#d9a441" stroke="#7a5518" strokeWidth={12} /><circle r={284} fill="none" stroke="#f6d98a" strokeWidth={7} /><circle cy={-250} r={19} fill="#0e1524" stroke="#7a5518" strokeWidth={6} /><path d="M -190 -170 A 256 256 0 0 1 60 -248" stroke="#fbe9b4" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} />
          <text x={0} y={25} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={70} fill="#f8dd97" xmlSpace="preserve">{name}</text><text x={0} y={22} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={70} fill="#2c1a02" xmlSpace="preserve">{name}</text>
          <path d="M -220 60 H 220" stroke="#a8761f" strokeWidth={5} /><path d="M -30 120 c -18 -24 -48 0 -20 24 l 22 20 l 22 -20 c 28 -24 -2 -48 -24 -24 Z" fill="#a8761f" transform="translate(30,10)" opacity={flip ? 1 : 0} />
        </g></g>
    </SvgL> : null}
    <Illus x={100} y={984} at={0} />
  </>;
};
