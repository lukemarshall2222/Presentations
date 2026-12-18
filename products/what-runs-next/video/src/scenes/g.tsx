// Chapter 5, the first five loops: S0501 behind the stage set; S0502 the bench; S0503 the clockwork lamplighter;
// S0504 eyes closing; S0505 porch lights.
import React from 'react';
import {uvTranslate} from '@remotion/effects/translate';
import {vignette} from '@remotion/effects/vignette';
import {C, FONT, MONO, rgba, useS, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {D, IRQ, MAIN, AMBER, FAULT} from '../palette';
import {V, PSE, LST, lineOf} from '../values';
import {SvgL, Head, Panel, Arm, Code, Rails, RBar, RArrow, ez, lin, win, pulse, lerp, clamp01, steps, easeIO, KK, SS} from '../motifs';
import {House, HOUSES, StreetBack, StreetGround, Night, Lantern, Stars, Fade, TopFade, Glow, Dog, Bowl, Gate, Tree, StreetLamp, lampHead, RingTown, ringPt, Bench, Sign, VioletWindow, useUid, Light} from '../town';
import {Chip, B} from './a';
import {track} from './b';
import {GateArt, GATE, DOG, BOWL, PET} from './f';

/** A street lamp's head, lit, drawn over the night. */
export const LampOn: React.FC<{x: number; y: number; s?: number; a: number}> = ({x, y, s = 1, a}) => { const h = lampHead(x, y, s); return a <= 0 ? null : <g><Glow x={h.x} y={h.y} r={190 * s} a={a} /><path d={`M ${h.x - 17 * s} ${h.y + 32 * s} L ${h.x - 25 * s} ${h.y - 27 * s} H ${h.x + 25 * s} L ${h.x + 17 * s} ${h.y + 32 * s} Z`} fill="#ffe9b0" opacity={a} /></g>; };
/** Straight-line interpolation through [frame, value] points. */
export const lane = (f: number, pts: [number, number][], ease = false) => {
  if (f <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (f <= pts[i][0]) { const t = (f - pts[i - 1][0]) / Math.max(1, pts[i][0] - pts[i - 1][0]); return lerp(pts[i - 1][1], pts[i][1], ease ? easeIO(t) : t); }
  return pts[pts.length - 1][1];
};
export const Letter: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; c?: string}> = ({x, y, s = 1, rot = 0, o = 1, c = '#f6ecd2'}) => o <= 0 ? null : <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}><rect x={-38} y={-25} width={76} height={50} rx={5} fill={c} stroke="#6b5836" strokeWidth={4} /><path d="M -36 -22 L 0 6 L 36 -22 M -36 23 L -10 -1 M 36 23 L 10 -1" stroke="#a68a58" strokeWidth={4} fill="none" strokeLinejoin="round" /><circle cx={0} cy={8} r={8} fill={FAULT} /></g>;

// ================================================================ S0501 Behind the stage set
const FW = 1080, FH = 740;
/** The painted front: canvas stretched on battens, with a cut-out top, two doors and painted windows. */
const PaintedFront: React.FC<{s1: number; s2: number}> = ({s1, s2}) => <g>
  <path d={`M 0 ${FH} V 120 Q 0 96 24 96 H 250 Q 280 20 360 20 H 720 Q 800 20 830 96 H ${FW - 24} Q ${FW} 96 ${FW} 120 V ${FH} Z`} fill="#d9b98a" stroke="#5d3b24" strokeWidth={10} />
  {Array.from({length: 46}, (_, k) => <path key={k} d={`M ${30 + rnd('pf' + k) * 960} ${140 + rnd('pg' + k) * 560} q 30 ${k % 2 ? 8 : -8} 70 0`} stroke={k % 2 ? '#e9cfa4' : '#c5a473'} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />)}
  <path d="M 300 92 Q 320 58 370 58 H 710 Q 760 58 780 92 Z" fill="#b46a4d" /><path d="M 60 150 H 1020" stroke="#8a5a37" strokeWidth={12} />
  {[[90, 190], [780, 190]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={210} height={120} fill="#86a9ba" stroke="#f3e4c4" strokeWidth={12} /><path d={`M ${x + 105} ${y} V ${y + 120} M ${x} ${y + 56} H ${x + 210}`} stroke="#f3e4c4" strokeWidth={9} /><path d={`M ${x + 16} ${y + 100} L ${x + 84} ${y + 14}`} stroke="#c8dfe8" strokeWidth={14} strokeLinecap="round" opacity={0.7} /></g>)}
  {[0, 1].map(i => { const x = i ? 700 : 190, c = i ? '#3f6475' : '#7d4a3a'; return <g key={i} transform={`translate(${x},${FH - 22})`}>
    <path d="M -22 0 V -300 Q 95 -390 212 -300 V 0 Z" fill="#f3e4c4" stroke="#8a744e" strokeWidth={5} /><path d="M 0 0 V -286 Q 95 -356 190 -286 V 0 Z" fill={c} /><path d="M 95 -334 V 0" stroke="#00000040" strokeWidth={5} />
    <g fill="none" stroke="#ffffff40" strokeWidth={5}><rect x={18} y={-260} width={60} height={104} rx={4} /><rect x={112} y={-260} width={60} height={104} rx={4} /><rect x={18} y={-132} width={60} height={104} rx={4} /><rect x={112} y={-132} width={60} height={104} rx={4} /></g><circle cx={80} cy={-146} r={8} fill="#f1cf7a" />
    <Sign x={95} y={-388} t={i ? 'loop' : 'setup'} s={1.5} pop={i ? s2 : s1} /></g>; })}
  <rect x={0} y={FH - 26} width={FW} height={26} fill="#8a5a37" />
</g>;
export const S0501: React.FC = () => {
  const S = useS();
  const fx = 100, fy = 226;
  const code = PSE('S5.1');
  const sw = easeIO(lin(S, 'behind', 44, -6));
  const kx = Math.cos(sw * Math.PI * 0.475), sk = -10 * Math.sin(sw * Math.PI * 0.475);
  // in front of the set: a step at each word; then the one lantern is seen on the road behind
  const lx = steps(S, 180, [['t0', 180], ['setup', 385, -6], ['loop', 880, -4], ['tog', 640], ['wait', 880, 10]], 22);
  const T0 = 0.13, t = T0 + (S.on('behind', 10) ? (S.f - S.at('behind', 10)) / 640 : 0);
  const p = ringPt(t);
  const lamp = S.on('tog', 12) ? 1 : 0;
  const two = win(S, 'two', 'behind', 10);
  // the rails: one lap. init once, then toggle (short) and delay (long), to the same scale as the 1 ms and 500 ms of the next slide would allow no bar at all, so this one only says "by far the longest"
  const X = {main: 1370, led: 1550, delay: 1730}, y0 = 634, yT = y0 + 62, yD = yT + 34, yE = 968;
  const pt = lane(S.f, [[S.at('setup'), y0], [S.at('loop'), y0 + 34], [S.at('tog'), yT], [S.at('wait'), yD], [S.at('two'), yE]]);
  return <>
    <SvgL>
      <rect x={-80} y={-60} width={2080} height={1220} fill="#1a2136" />
      {/* the stage: boards, and a curtain of night behind everything */}
      <rect x={-80} y={fy + FH - 6} width={1340} height={200} fill="#4b3323" />{Array.from({length: 9}, (_, k) => <path key={k} d={`M ${-80 + k * 160} ${fy + FH - 6} L ${-180 + k * 186} 1100`} stroke="#33221a" strokeWidth={5} />)}
      <svg x={fx} y={fy} width={FW} height={FH} viewBox="180 84 1560 1069" preserveAspectRatio="none" style={{overflow: 'hidden'}}>
        {sw > 0 ? <g>
          <RingTown noSigns><Gate x={ringPt(0).x} y={ringPt(0).y + 46} s={0.86} lamp={1} /><Sign x={ringPt(0).x - 14} y={ringPt(0).y - 262} t="main" s={1.9} /></RingTown>
          <Night lights={[{x: p.x, y: p.y - 40, r: 430, ry: 300}, {x: ringPt(0).x, y: ringPt(0).y - 130, r: 300, a: 0.95}]} />
          <Stars h={360} />
          <path d={(() => { const o: string[] = []; for (let i = 0; i <= 90; i++) { const q = ringPt(T0 + (t - T0) * i / 90); o.push(`${q.x} ${q.y}`); } return `M ${o.join(' L ')}`; })()} stroke={MAIN} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />
          <Lantern x={p.x} y={p.y - 54} s={0.95} t={S.f} swing={5 * Math.sin(S.f * 0.16)} o={sw} />
        </g> : null}
      </svg>
      <rect x={fx} y={fy} width={FW} height={FH} fill="none" stroke="#5d3b24" strokeWidth={10} />
      {/* the front hangs on its left edge */}
      <g transform={`translate(${fx},${fy}) skewY(${sk}) scale(${kx},1)`}>
        <PaintedFront s1={ez(S, 'setup', 14)} s2={ez(S, 'loop', 14)} />
        <rect width={FW} height={FH} y={0} fill="#0e1524" opacity={0.28 + 0.4 * sw} />
        {two > 0 ? <g opacity={two} fill="none" stroke={AMBER} strokeWidth={10}><path d="M 160 724 V 418 H 410 V 724 Z" /><path d="M 670 724 V 418 H 920 V 724 Z" /></g> : null}
      </g>
      {sw < 0.4 ? <g opacity={1 - sw * 2.5}>
        <Glow x={lx} y={fy + FH - 90} r={330} a={0.55} c="#ffce7a" />
        <StreetLamp x={640} y={fy + FH + 22} s={1.2} on={lamp} /><LampOn x={640} y={fy + FH + 22} s={1.2} a={lamp} />
        <Lantern x={lx} y={fy + FH - 62} s={1.3} t={S.f} swing={4 * Math.sin(S.f * 0.16)} />
      </g> : null}
      <Fade from={985} to={1060} />
      {S.on('setup') ? <Rails lanes={[{name: 'main', c: MAIN, x: X.main}, {name: 'LED', c: AMBER, x: X.led}, {name: 'delay', c: C.blue, x: X.delay}]} y={y0} h={yE - y0 + 26} p={ez(S, 'setup', 20)} tx={1272} /> : null}
      {S.on('setup') ? <RBar x={X.main} y0={y0 + 4} y1={Math.max(y0 + 5, Math.min(pt, yT))} c={MAIN} w={44} /> : null}
      {S.on('tog') ? <g><RArrow x0={X.main + 26} x1={X.led - 26} y={yT + 4} c={AMBER} p={ez(S, 'tog', 8)} /><RBar x={X.led} y0={yT} y1={yT + 16} c={AMBER} w={44} p={ez(S, 'tog', 8, 5)} /></g> : null}
      {S.on('wait') ? <g><RArrow x0={X.main + 26} x1={X.delay - 26} y={yD + 4} c={C.blue} p={ez(S, 'wait', 8)} /><RBar x={X.delay} y0={yD} y1={Math.max(yD + 1, pt)} c={C.blue} w={44} /></g> : null}
      {S.on('two') ? <RArrow x0={X.delay - 26} x1={X.main + 6} y={yE} c={C.blue} p={ez(S, 'two', 12)} dash /> : null}
    </SvgL>
    <Head>The simplest loop</Head>
    <Code x={1240} y={226} w={580} rows={6} s={33} code={code} at={'t0'} hl={[{at: 'setup', a: 1}, {at: 'loop', a: 2}, {at: 'tog', a: 3}, {at: 'wait', a: 4}, {at: 'two', a: 1, b: 5}, {at: 'behind', a: 0}]} />
    <Illus x={100} y={984} at={0} />
  </>;
};

// ================================================================ S0502 The bench
export const SG = 744, SK = 1.12;
/** Three doors, inputs, outputs and the light, drawn so that its left and right edges meet: it can slide by for ever. */
const DX = [58, 700, 1322];
const DHOUSE = [0, 3, 5];
export const doorAt = (i: number) => (i === 2 ? 1208 : DX[i] + HOUSES[DHOUSE[i]].doorX * SK);
const LoopStreet: React.FC<{letter?: number; lampOn?: number}> = ({letter = 0, lampOn = 0}) => {
  const id = useUid();
  const wave = (a: number, y: number, ph: number) => { const o: string[] = []; for (let i = 0; i <= 64; i++) o.push(`${i * 30} ${(y + a * Math.sin(2 * Math.PI * i / 64 + ph) + a * 0.5 * Math.sin(4 * Math.PI * i / 64 + ph * 2)).toFixed(1)}`); return `M 0 1080 L ${o.join(' L ')} L 1920 1080 Z`; };
  return <g>
    <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={D.skyTop} /><stop offset="1" stopColor={D.skyLow} /></linearGradient></defs>
    <rect width={1920} height={700} fill={`url(#${id})`} /><path d={wave(44, 500, 1)} fill={D.hill2} /><path d={wave(30, 540, 3)} fill={D.hill} />
    {Array.from({length: 12}, (_, k) => { const x = 8 + k * 160, hh = 250 + 110 * rnd('lh' + k); return <path key={k} d={`M ${x} 760 V ${SG - hh} L ${x + 70} ${SG - hh - 70} L ${x + 140} ${SG - hh} V 760 Z`} fill={k % 2 ? D.back : D.back2} />; })}
    {/* garden walls and trees between the houses */}
    {[[410, 290], [1070, 260], [1680, 240], [0, 60]].map(([x, w], k) => <g key={k}><rect x={x} y={SG - 150} width={w} height={150} fill="#a0704f" />{Array.from({length: Math.floor(w / 40) * 4}, (_, j) => { const n = Math.floor(w / 40); return <rect key={j} x={x + (j % n) * 40 + 3} y={SG - 146 + Math.floor(j / n) * 37} width={34} height={31} rx={3} fill={(j + k) % 3 ? '#b27f5c' : '#96654a'} />; })}<rect x={x} y={SG - 164} width={w} height={18} fill={D.stone} /></g>)}
    <Tree x={550} y={SG} s={1.5} /><Tree x={1784} y={SG} s={1.5} />
    {DHOUSE.map((h, i) => <House key={i} i={h} x={DX[i]} y={SG} s={SK} noSign={i === 2} label={i ? 'outputs' : 'inputs'} />)}
    <GroundTile />
    <StreetLamp x={doorAt(2)} y={SG + 40} s={1.3} on={lampOn} />
    {letter > 0 ? <Letter x={doorAt(0) + 4} y={lerp(SG - 320, SG - 24, letter)} s={1.25} rot={lerp(-30, -6, letter)} o={Math.min(1, letter * 3)} /> : null}
  </g>;
};
/** One 1920 px tile of pavement and cobbles whose edges meet. */
export const GroundTile: React.FC<{x?: number; y?: number}> = ({x = 0, y = 0}) => <g transform={`translate(${x},${y})`}>
    <rect y={SG - 2} width={1920} height={70} fill={D.pave} />{Array.from({length: 20}, (_, k) => <path key={k} d={`M ${k * 96 + 20} ${SG} L ${k * 96 + 2} ${SG + 56}`} stroke={D.paveLine} strokeWidth={3} />)}<path d={`M 0 ${SG + 28} H 1920`} stroke={D.paveLine} strokeWidth={2.5} /><rect y={SG + 56} width={1920} height={16} fill={D.kerb} /><rect y={SG + 70} width={1920} height={8} fill="#00000040" />
    <rect y={SG + 76} width={1920} height={300} fill={D.road} />
    {[0, 1, 2, 3].map(r => { const n = 28 - r * 4, w = 1920 / n; return Array.from({length: n}, (_, k) => <rect key={r + '-' + k} x={k * w + 4} y={SG + 84 + [0, 32, 74, 126][r]} width={w - 8} height={28 + r * 10} rx={12} fill={rnd('lc' + r + k) > 0.5 ? D.cobble : D.cobbleHi} opacity={0.85} />); })}
</g>;
export const S0502: React.FC = () => {
  const S = useS();
  const b = V.blocking, total = b.lap;
  const j = S.at('just'), done = S.at('ms', 40);
  const A0 = S.at('wt', 18), A1 = S.at('just', -52), B0 = S.at('just', 74), B1 = S.at('ms', 18);
  const sl = (a: number, z: number, n: number) => n * easeIO(clamp01((S.f - a) / (z - a)));
  const slide = sl(A0, A1, 1) + sl(B0, B1, 2);
  const u = Math.round((slide - Math.floor(slide)) * 1920) / 1920; // whole pixels, so the two copies meet without a seam
  const sliding = (S.f > A0 && S.f < A1) || (S.f > B0 && S.f < B1);
  const benchX = 1600, I = doorAt(0) + 96, O = doorAt(1) + 84, L = doorAt(2) + 76;
  const lx = lane(S.f, [[0, 60], [S.at('r'), I], [S.at('w', -8), I], [S.at('w', 14), O], [S.at('tg', -12), O], [S.at('tg', 4), L], [S.at('wt', -2), L], [S.at('wt', 14), benchX], [A1 + 2, benchX], [j - 30, I], [j - 10, I], [j + 16, O], [j + 28, O], [j + 44, L], [j + 52, L], [j + 70, benchX], [B1 + 2, benchX], [done, I]], true);
  const sit = clamp01(1 - Math.abs(lx - benchX) / 60);
  const walk = !sliding && sit < 0.5;
  const ly = lerp(SG - 8, SG - 92, sit) - (walk ? Math.abs(Math.sin(S.f * 0.35)) * 5 : 0);
  const lampOn = S.f > j + 46 ? 0 : S.on('tg', 6) ? 1 : 0;
  // model time on the to-scale lap strip
  const ms = S.f < j - 34 ? lane(S.f, [[S.at('r'), 0], [S.at('w'), b.read], [S.at('tg'), b.read + b.write], [S.at('wt'), b.read + b.write + b.toggle], [A1, total]])
    : lane(S.f, [[j - 30, 0], [j, b.read], [j + 28, b.read + b.write], [j + 52, b.read + b.write + b.toggle], [done, total]]);
  const wait = Math.round(clamp01((ms - b.read) / b.wait) * b.wait), waiting = S.f >= j && S.f > j - 34;
  const letter = S.on('just') ? ez(S, 'just', 14) : 0;
  const x0 = 140, wpx = 1640, X = (v: number) => x0 + v / total * wpx, sy = 926;
  const parts: [string, number, number, string][] = [['read', 0, b.read, MAIN], ['write', b.read, b.write, AMBER], ['toggle', b.read + b.write, b.toggle, '#fff'], ['delay', b.read + b.write + b.toggle, b.delay, C.blue]];
  const art = <SvgL><LoopStreet letter={letter * (S.on('again', 8) ? 0 : 1)} lampOn={lampOn} /></SvgL>;
  return <>
    {sliding ? <><Fx w={1920} h={1080} effects={[uvTranslate({u: -u})]}>{art}</Fx><Fx w={1920} h={1080} effects={[uvTranslate({u: 1 - u})]}>{art}</Fx></> : <Fx w={1920} h={1080} effects={[]}>{art}</Fx>}
    <SvgL>
      <Bench x={benchX} y={SG + 30} s={1.35} />
      <Night lights={[{x: lx, y: ly - 20, r: 520, ry: 400}, {x: lampHead(doorAt(2), SG + 40, 1.3).x, y: lampHead(0, SG + 40, 1.3).y, r: 330, a: sliding ? 0 : lampOn}]} />
      <Stars h={300} />
      {sliding ? null : <LampOn x={doorAt(2)} y={SG + 40} s={1.3} a={lampOn} />}
      <Lantern x={lx} y={ly} s={1.2} t={S.f} swing={walk ? 5 * Math.sin(S.f * 0.2) : 0} />
      {S.on('again', 8) ? <Letter x={I + 66} y={SG - 60 - 40 * ez(S, 'again', 14, 8)} s={1.25} rot={4} /> : null}
      <Fade from={830} to={900} /><TopFade h={230} />
      {/* one lap, to scale */}
      <g opacity={ez(S, 'r', 14)}>
        {parts.map(([n, a, w, c], i) => { const p = clamp01((ms - a) / w); return <g key={n}>
          <rect x={X(a)} y={sy} width={Math.max(3, X(a + w) - X(a) - (i === 3 ? 0 : 1))} height={44} fill={rgba('#ffffff', 0.12)} /><rect x={X(a)} y={sy} width={Math.max(0, (X(a + w) - X(a) - (i === 3 ? 0 : 1)) * p)} height={44} fill={c} />
          {i === 3 ? <text x={860} y={sy + 78} fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.blue} opacity={ez(S, 'wt', 12)}>delay {w} ms</text> : null}
        </g>; })}
        <path d={`M ${X(5)} ${sy + 48} V ${sy + 68} H ${X(14)}`} stroke={C.dim} strokeWidth={3} fill="none" /><text x={X(16)} y={sy + 78} fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.text}>read {b.read}  ·  write {b.write}  ·  toggle {b.toggle}</text>
        <path d={`M ${X(ms)} ${sy - 12} V ${sy + 56}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
        {S.on('ms') ? <g opacity={ez(S, 'ms', 12)}><path d={`M ${X(b.read)} ${sy - 8} V ${sy - 22} H ${X(total)} V ${sy - 8}`} stroke={FAULT} strokeWidth={5} fill="none" /><rect x={880} y={sy - 46} width={150} height={46} rx={8} fill={C.bg} /><text x={955} y={sy - 12} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill={FAULT}>{b.wait} ms</text></g> : null}
      </g>
    </SvgL>
    <Head>One big wait</Head>
    <Chip x={100} y={196} c={FAULT} s={32} o={ez(S, 'block', 12)} t={<><B c={FAULT}>blocking:</B> nothing else happens while it waits</>} />
    {waiting ? <div style={{position: 'absolute', left: 100, top: 272, opacity: ez(S, 'just', 12), display: 'flex', alignItems: 'center', gap: 22, background: 'rgba(14,21,36,0.92)', border: `2px solid ${FAULT}`, borderRadius: 14, padding: '10px 24px', fontFamily: MONO, fontWeight: 700, fontSize: 46, color: C.text, whiteSpace: 'nowrap'}}><svg width={84} height={58} viewBox="-42 -29 84 58"><Letter x={0} y={0} /></svg><span style={{minWidth: 186, textAlign: 'right'}}>{wait} ms</span></div> : null}
    <Code x={1390} y={104} w={430} rows={8} s={27} code={PSE('S5.2')} hl={[{at: 'r', a: lineOf(PSE('S5.2'), 'read')}, {at: 'w', a: lineOf(PSE('S5.2'), 'write')}, {at: 'tg', a: lineOf(PSE('S5.2'), 'toggle')}, {at: 'wt', a: lineOf(PSE('S5.2'), 'delay')}, {at: 'just', d: -34, a: lineOf(PSE('S5.2'), 'read')}, {at: 'just', a: lineOf(PSE('S5.2'), 'write')}, {at: 'just', d: 44, a: lineOf(PSE('S5.2'), 'toggle')}, {at: 'just', d: 58, a: lineOf(PSE('S5.2'), 'delay')}, {at: 'again', a: lineOf(PSE('S5.2'), 'read')}]} />
    <Illus x={1390} y={984} at={0} /><Illus x={1625} y={984} t="for example" at="r" />
  </>;
};

// ================================================================ S0503 The clockwork lamplighter
export const S0503: React.FC = () => {
  const S = useS();
  const code = PSE('S5.3');
  const tick = S.on('timer') ? Math.floor((S.f - S.at('timer')) / 30) : -1;
  const on = S.f < S.at('timer') ? 1 : tick % 2 === 0 ? 0 : 1;
  const away = ez(S, 't0', 70, 6);
  const tight = ez(S, 'just', 40, -8);
  const cx = lerp(690, 540, tight), rx = lerp(600, 400, tight), cy = 900, ry = lerp(64, 56, tight);
  // laps: 78 frames each once the ring is tight, then stopped from "only proves" to "quick"
  const LAP = 78, st = S.at('only'), re = S.at('quick');
  const moving = S.f < st ? S.f : S.f < re ? st : S.f - (re - st);
  const ph = S.f < S.at('just') ? (moving / 190) : (S.at('just') / 190) + (moving - S.at('just')) / LAP;
  const a = (2 * Math.PI) * (ph + 0.55), lx = cx + rx * Math.cos(a), lyG = cy + ry * Math.sin(a);
  const stopped = S.f >= st && S.f < re;
  // the dog is petted each time the lantern comes to the right end of the ring
  const petPhase = (ph + 0.55) % 1, since = S.on('pets') ? petPhase * LAP + (stopped ? S.f - st : 0) : 0;
  const lev = clamp01(1 - since / 250), petting = !stopped && S.on('pets') && (petPhase < 0.1 || petPhase > 0.95) ? 1 : 0;
  const dogIn = ez(S, 'just', 40);
  const dx = lerp(1250, 1140, dogIn), lampX = 845, lampY = 800;
  const railY = 652, railH = 340, RX = {t: 1530, m: 1710};
  const yt = (f: number) => railY + 12 + (f - S.at('timer')) / (S.dur - S.at('timer')) * (railH - 24);
  const segs: [number, number][] = [[S.at('just'), st], [re, S.dur]];
  return <>
    <SvgL>
      <g>
        <StreetBack horizon={560} px={-60} />
        <rect x={-80} y={590} width={1600} height={160} fill="#a0704f" />{Array.from({length: 120}, (_, k) => <rect key={k} x={-76 + (k % 40) * 40} y={596 + Math.floor(k / 40) * 50} width={35} height={44} rx={3} fill={k % 3 ? '#b27f5c' : '#96654a'} />)}<rect x={-80} y={576} width={1600} height={18} fill={D.stone} />
        <Tree x={1010} y={748} s={1.7} /><House i={0} x={30} y={SG} s={SK} label="inputs" /><House i={3} x={414} y={SG} s={SK} label="outputs" />
        <StreetGround y={SG} />
        <StreetLamp x={lampX} y={lampY} s={1.3} on={on} />
      </g>
      <Bench x={lerp(1090, 1700, away)} y={lerp(812, 800, away) - 30 * Math.sin(Math.PI * away)} s={1.25} />
      <Night lights={[{x: lx, y: lyG - 90, r: 440, ry: 330}, {x: lampX, y: lampHead(0, lampY, 1.3).y + 30, r: 380, a: on}, {x: 1080, y: 860, r: 300, ry: 200, a: 0.7 * dogIn, cool: true}]} />
      <Stars h={280} />
      <ellipse cx={cx} cy={cy + 14} rx={rx} ry={ry} fill="none" stroke={stopped ? FAULT : MAIN} strokeWidth={9} opacity={0.85} strokeDasharray="30 16" strokeDashoffset={-ph * 460} />
      <LampOn x={lampX} y={lampY} s={1.3} a={on} />
      {/* the lamp's own clockwork */}
      {S.on('timer', -6) ? <g transform={`translate(${lampX},${lerp(400, 640, ez(S, 'timer', 18, -6))})`} opacity={ez(S, 'timer', 10, -6)}>
        {Array.from({length: 12}, (_, k) => <rect key={k} x={-8} y={-66} width={16} height={18} rx={3} fill="#6c54b8" transform={`rotate(${k * 30 + (tick + clamp01(((S.f - S.at('timer')) % 30) / 6)) * 30})`} />)}<circle r={54} fill="#7c5fd0" stroke="#3a2f66" strokeWidth={5} /><circle r={38} fill="#f3eeff" stroke="#3a2f66" strokeWidth={4} /><path d="M 0 6 V -28" stroke="#7c5fd0" strokeWidth={7} strokeLinecap="round" transform={`rotate(${((S.f - S.at('timer')) % 30) / 30 * 360})`} /><circle r={6} fill="#3a2f66" />
        <path d="M 0 -56 V -84 " stroke="#3a2f66" strokeWidth={12} /></g> : null}
      <g opacity={dogIn}><Bowl x={dx - 196} y={940} s={0.95} level={S.on('pets') ? lev : 0.9} />
      <Dog x={dx} y={938} s={1} pose={S.on('why') && !S.on('quick', 20) ? 'sit' : 'lie'} happy={petting > 0} wag={petting * 14 * Math.sin(S.f * 0.8)} /></g>
      <Lantern x={lx} y={lyG - 74} s={1.15 + 0.12 * Math.sin(a)} t={S.f} swing={stopped ? 0 : 6 * Math.sin(S.f * 0.2)} />
      <Fade from={980} /><TopFade h={230} />
      <rect x={1340} y={-60} width={700} height={1220} fill={C.bg} opacity={0.94} />
      <Rails lanes={[{name: 'timer', c: IRQ, x: RX.t}, {name: 'main', c: MAIN, x: RX.m}]} y={railY} h={railH} p={ez(S, 'timer', 18)} tx={1420} />
      {S.on('timer') ? Array.from({length: Math.floor((S.f - S.at('timer')) / 30) + 1}, (_, k) => <rect key={k} x={RX.t - 26} y={yt(S.at('timer') + k * 30) - 4} width={52} height={8} rx={4} fill={IRQ} />) : null}
      {segs.map(([f0, f1], i) => S.f > f0 ? <g key={i}>{Array.from({length: Math.ceil((Math.min(S.f, f1) - f0) / LAP)}, (_, k) => { const y0 = yt(f0 + k * LAP), y1 = Math.min(yt(f0 + (k + 1) * LAP) - 4, yt(Math.min(S.f, f1))); return <rect key={k} x={RX.m - 26} y={y0} width={52} height={Math.max(2, y1 - y0)} rx={6} fill={MAIN} />; })}</g> : null)}
      {S.on('only') ? <g><path d={`M ${RX.m} ${yt(st) + 4} V ${yt(Math.min(S.f, re)) - 4}`} stroke={FAULT} strokeWidth={6} strokeDasharray="4 12" strokeLinecap="round" /><text x={RX.m - 36} y={(yt(st) + yt(re)) / 2 + 9} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={26} fill={FAULT} opacity={ez(S, 'only', 14, 14)}>{''}</text></g> : null}
    </SvgL>
    <Head>Give the light to a timer</Head>
    {S.on('lost') ? <div style={{position: 'absolute', left: 100, top: 188, opacity: ez(S, 'lost', 12), fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, background: 'rgba(14,21,36,0.92)', border: `2px solid ${rgba(AMBER, 0.75)}`, borderRadius: 14, padding: '10px 22px', whiteSpace: 'nowrap'}}><B c={AMBER}>blinking proves:</B> <span style={{position: 'relative', color: S.on('only') ? C.dim : C.text}}>the whole loop runs{S.on('only') ? <i style={{position: 'absolute', left: -3, top: '52%', height: 5, width: `${102 * ez(S, 'only', 10)}%`, background: FAULT}} /> : null}</span><span style={{opacity: ez(S, 'only', 12, 8)}}>  <B c={IRQ}>only the timer</B></span></div> : null}
    <Code x={1370} y={190} w={450} rows={9} s={27} code={code} hl={[{at: 'timer', a: 0, b: 1, c: IRQ}, {at: 'just', a: 3, b: 7, c: MAIN}, {at: 'pets', a: lineOf(code, 'pet'), c: AMBER}, {at: 'only', a: 0, b: 1, c: IRQ}, {at: 'why', a: lineOf(code, 'pet'), c: AMBER}, {at: 'quick', a: lineOf(code, 'read'), b: lineOf(code, 'write'), c: MAIN}]} />
    <Illus x={100} y={984} at={0} />
  </>;
};

// ================================================================ S0504 Eyes closing
const JOBS: Record<string, string> = {timer: 'toggle LED', in: 'copy data in', out: 'copy data out'};
export const S0504: React.FC = () => {
  const S = useS();
  const now = track(S, [['all', 1.6], ['in', 5], ['out', 9], ['sleep', 10.8, -30], ['wake', 12], ['debug', 13.6], ['long', 15], ['long', 22, 130], ['long', 24.4, 172]]);
  const run = (i: number) => V.isr[i];
  const active = V.isr.findIndex(r => now >= r[2] && now < r[3] + 0.15);
  // the eyes: closed while main sleeps, open for a moment at each interrupt
  const woke = Math.max(win(S, 'wake', 'wake', 10, 0, 62), lin(S, 'long', 12));
  const shut = S.on('sleep') ? ez(S, 'sleep', 30) * (1 - woke) : 0;
  const strokeAt = Math.max(pulse(S, 'wake', 26, 24), pulse(S, 'long', 24, 60), S.on('out', 40) ? 0 : pulse(S, 'all', 26, 40), pulse(S, 'out', 26, 30));
  const lanes = [['timer', 230], ['in', 480], ['out', 730]] as const;
  const y0 = 486, u = 20.2, Y = (t: number) => y0 + (t - 1) * u;
  const code = PSE('S5.4');
  const lx = PET.x - 60, ly = 800;
  const art = <SvgL>
    <GateArt />
    <Night lights={[{x: lx, y: ly, r: 470, ry: 360, a: 1 - 0.25 * shut}, {x: GATE.x, y: 720, r: 300, a: 0.4, cool: true}]} />
    <Stars h={320} />
    <Bowl x={BOWL.x} y={BOWL.y} s={BOWL.s} level={0.78 + 0.2 * strokeAt} />
    <Dog x={DOG.x} y={DOG.y} s={DOG.s} pose="lie" happy={strokeAt > 0.2} wag={strokeAt * 14 * Math.sin(S.f * 0.8)} />
    <Lantern x={lx + strokeAt * 26 * Math.sin(S.f * 0.45)} y={ly} s={1.3} t={S.f} lit={1 - 0.45 * shut} halo={1 - 0.5 * shut} />
  </SvgL>;
  const fxOn = S.on('sleep') && shut > 0.001;
  return <>
    <Fx w={1920} h={1080} effects={fxOn ? [vignette({amount: 0.98 * Math.min(1, shut * 1.6), radius: lerp(1, 0.1, shut), feather: lerp(0.6, 0.3, shut), roundness: 1, color: '#05080f', center: [(lx + 90) / 1920, 0.78]})] : []}>{art}</Fx>
    <SvgL><Fade from={980} /><TopFade h={190} /></SvgL>
    <Panel x={84} y={184} w={800} h={790} o={ez(S, 'all', 14, -6)} c={rgba(IRQ, 0.6)} />
    <SvgL>
      {lanes.map(([k, x]) => { const i = active >= 0 ? V.isr[active] : null, on = i !== null && i[0] === k, waits = V.isr.some(r => r[0] === k && r[2] > r[1] && now >= r[1] && now < r[2]);
        return <g key={k} opacity={ez(S, 'all', 14, k === 'timer' ? 0 : k === 'in' ? 8 : 16)}>
          <VioletWindow x={x - 62} y={240} w={124} h={130} flash={on ? 1 : waits ? 0.5 * (0.5 + 0.5 * Math.sin(S.f * 0.5)) : 0} />
          <text x={x} y={440} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill="#cbb8ff">{JOBS[k]}</text>
          <path d={`M ${x} 462 V ${Y(25)}`} stroke={rgba(IRQ, 0.45)} strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" />
          {waits ? <g><rect x={x - 66} y={188} width={132} height={40} rx={8} fill={FAULT} /><text x={x} y={217} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#2a0d16">waiting</text></g> : null}
        </g>; })}
      {S.on('all') ? <g><path d={`M 124 466 V ${Y(25)}`} stroke={C.dim} strokeWidth={3} /><polygon points="0,10 -9,-8 9,-8" fill={C.dim} transform={`translate(124,${Y(25)})`} /><text x={138} y={Y(25) - 4} fontFamily={FONT} fontWeight={600} fontSize={22} fill={C.dim}>time</text></g> : null}
      {V.isr.map((r, i) => { void run; const x = lanes.find(l => l[0] === r[0])![1]; const [, arr, st, en] = r; if (now < arr) return null; const big = en - st > 3;
        return <g key={i}>{st > arr ? <path d={`M ${x} ${Y(arr)} V ${Y(Math.min(now, st))}`} stroke={FAULT} strokeWidth={16} strokeDasharray="7 8" opacity={0.85} /> : null}
          {now > st ? <rect x={x - 48} y={Y(st)} width={96} height={Math.max(3, (Math.min(now, en) - st) * u)} rx={7} fill={big ? '#c9b3ff' : IRQ} /> : null}
          {big && now > st + 3 ? <text x={x} y={Y((st + en) / 2) + (now < en ? -14 : 9)} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={25} fill="#231a45">a lot of</text> : null}{big && now > st + 5 ? <text x={x} y={Y((st + en) / 2) + (now < en ? 14 : 37)} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={25} fill="#231a45">data</text> : null}</g>; })}
      {S.on('all') ? <path d={`M 150 ${Y(now)} H 850`} stroke="#fff" strokeWidth={3} opacity={0.55} /> : null}
    </SvgL>
    <Head>Let interrupts do everything</Head>
    <Code x={1300} y={184} w={520} rows={5} s={33} code={code} at={'t0'} hl={[{at: 'sleep', a: lineOf(code, 'sleep'), c: AMBER}, {at: 'wake', a: lineOf(code, 'pet'), c: MAIN}, {at: 'wake', d: 62, a: lineOf(code, 'sleep'), c: AMBER}, {at: 'long', a: lineOf(code, 'pet'), c: MAIN}]} />
    <Chip right x={1820} y={470} c={FAULT} s={30} o={ez(S, 'debug', 12)} t="harder to follow, harder to debug" />
    <Illus x={960} y={984} at={0} />
  </>;
};

// ================================================================ S0505 Porch lights
const PG = 856, PS = 0.86;
const PH = [1, 3, 5], PX = [1010, 1304, 1616], PN = ['LED', 'data', 'output'];
const porch = (i: number) => ({x: PX[i] + HOUSES[PH[i]].doorX * PS + (i === 1 ? 62 : -62), y: PG - 118});
const doorX = (i: number) => PX[i] + HOUSES[PH[i]].doorX * PS;
export const S0505: React.FC = () => {
  const S = useS();
  const code = LST('S5.5');
  const home = 800;
  // each light: [on, off] frames
  const A = (k: KK, d = 0) => S.at(k, d);
  const lights: [number, number, number][] = [[1, A('flag', 16), A('work', 22)], [0, A('sleep', 46), A('sleep', 124)], [2, A('sleep', 66), A('sleep', 176)], [1, A('vol', 12), A('irq', 26)]];
  const lit = (i: number) => lights.some(([h, a, b]) => h === i && S.f >= a && S.f < b) ? 1 : 0;
  const reach = lights.map(([h, a]) => ({h, p: clamp01((S.f - (a - 14)) / 14) * (1 - clamp01((S.f - (a + 6)) / 14))})).find(r => r.p > 0);
  const D1 = doorX(1) - 70, D0 = doorX(0) - 20, D2 = doorX(2) - 70;
  const lx = lane(S.f, [[0, home], [A('look'), home], [A('work'), D1], [A('work', 24), D1], [A('pet'), 720], [A('sleep'), 720], [A('sleep', 14), home], [A('sleep', 88), home], [A('sleep', 106), D0], [A('sleep', 126), D0], [A('sleep', 152), D2], [A('sleep', 178), D2], [A('sleep', 210), 720], [A('sleep', 226), 720], [A('sleep', 240), home], [A('ghost', 8), home], [A('irq', 8), D1], [A('irq', 44), D1], [A('irq', 84), 720], [A('irq', 110), home]], true);
  const moving = Math.abs(lx - home) > 4;
  const asleep = !moving && (S.f < A('wake') || (S.f > A('sleep', 14) && S.f < A('sleep', 80)) || S.f > A('irq', 112)) ? 1 : 0;
  const petN = Math.max(pulse(S, 'pet', 24, 4), pulse(S, 'sleep', 22, 206), pulse(S, 'irq', 22, 86));
  const shut = win(S, 'irq', 'irq', 10, 2, 40);
  const gp = S.on('vol', 14) ? clamp01((S.f - A('vol', 14)) / (A('ghost', 4) - A('vol', 14))) : 0;
  const gx = lerp(880, 1620, gp), torn = S.on('ghost') ? S.ease('ghost', 34) : 0;
  const ghostO = win(S, 'vol', 'ghost', 12, 12, 14);
  const tx = 1468, wy = 300;
  const hl = [{at: 'flag', a: 0, b: 2, c: IRQ}, {at: 'wake', a: 3, c: MAIN}, {at: 'look', a: 4, b: 6, c: MAIN}, {at: 'work', a: lineOf(code, 'if data'), c: AMBER}, {at: 'pet', a: lineOf(code, 'pet'), c: AMBER}, {at: 'sleep', a: lineOf(code, '  sleep'), c: AMBER}, {at: 'sleep', d: 90, a: 4, b: 6, c: MAIN}, {at: 'vol', a: 4, b: 6, c: FAULT}, {at: 'irq', a: lineOf(code, 'if data'), sub: 'data_available = false', c: IRQ}, {at: 'sm', a: 4, b: 6, c: AMBER}];
  return <>
    <SvgL>
      <StreetBack horizon={690} px={-120} />
      <rect x={-80} y={700} width={1180} height={160} fill="#a0704f" />{Array.from({length: 87}, (_, k) => <rect key={k} x={-76 + (k % 29) * 40} y={706 + Math.floor(k / 29) * 50} width={35} height={44} rx={3} fill={k % 3 ? '#b27f5c' : '#96654a'} />)}<rect x={-80} y={686} width={1180} height={18} fill={D.stone} />
      {/* the hardware's tower, behind the middle house */}
      <g><rect x={tx - 104} y={216} width={208} height={650} fill="#a7a3b8" />{Array.from({length: 11}, (_, r) => <path key={r} d={`M ${tx - 104} ${240 + r * 46} H ${tx + 104} M ${tx - 50 + (r % 2) * 70} ${240 + r * 46} V ${286 + r * 46}`} stroke="#8a86a0" strokeWidth={4} />)}<path d={`M ${tx - 128} 222 L ${tx} 128 L ${tx + 128} 222 Z`} fill="#5c5480" /></g>
      {PH.map((h, i) => <House key={i} i={h} x={PX[i]} y={PG} s={PS} noSign lit={S.f > A('work') && S.f < A('work', 24) && i === 1 ? 1 : 0} />)}
      <StreetGround y={PG} /><Tree x={60} y={860} s={1.6} /><Tree x={930} y={860} s={1.35} />
      {PH.map((_, i) => { const p = porch(i); return <g key={i}><path d={`M ${p.x} ${p.y - 34} v -14 h ${i === 1 ? -22 : 22}`} stroke={D.iron} strokeWidth={7} fill="none" /><path d={`M ${p.x - 13} ${p.y - 32} h 26 l 5 46 h -36 Z`} fill="#8d9cb0" stroke={D.iron} strokeWidth={5} /></g>; })}
      <Night lights={[{x: lx, y: 830, r: lerp(440, 300, asleep), ry: lerp(330, 230, asleep), a: lerp(1, 0.8, asleep)}, {x: 560, y: 900, r: 330, ry: 180, a: 0.6, cool: true}, ...PH.map((_, i) => ({x: porch(i).x, y: porch(i).y, r: 250, a: lit(i)} as Light)), {x: tx, y: wy + 66, r: 240, a: 0.55 * (1 - shut), c: '#a98bf0'}]} />
      <Stars h={300} />
      <VioletWindow x={tx - 62} y={wy} w={124} h={136} shut={shut} flash={reach ? reach.p * 0.9 : 0} />
      {PH.map((_, i) => { const p = porch(i), l = lit(i); return <g key={i}>{l ? <g><Glow x={p.x} y={p.y - 8} r={120} a={1} /><path d={`M ${p.x - 13} ${p.y - 32} h 26 l 5 46 h -36 Z`} fill="#fff0c0" stroke={D.iron} strokeWidth={5} /></g> : null}
        <rect x={doorX(i) - 62} y={PG - 206} width={124} height={44} rx={9} fill="#4b2f1e" stroke="#c99a55" strokeWidth={3} /><text x={doorX(i)} y={PG - 175} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={29} fill="#f6ecd2">{PN[i]}</text></g>; })}
      {reach ? (() => { const p = porch(reach.h); return <Arm x0={tx} y0={wy + 70} x1={lerp(tx, p.x, reach.p)} y1={lerp(wy + 70, p.y - 44, reach.p)} bend={reach.h === 2 ? -70 : 70} w={30} />; })() : null}
      <Bowl x={474} y={972} s={0.9} level={lerp(0.72, 1, petN)} /><Dog x={672} y={970} s={0.98} pose="lie" happy={petN > 0.2} wag={petN * 14 * Math.sin(S.f * 0.8)} />
      <Lantern x={lx + petN * 22 * Math.sin(S.f * 0.45)} y={836 - (moving ? Math.abs(Math.sin(S.f * 0.35)) * 5 : 0)} s={1.1} t={S.f} lit={lerp(1, 0.55, asleep)} halo={lerp(1, 0.4, asleep)} swing={moving ? 5 * Math.sin(S.f * 0.2) : 0} />
      {/* the ghost: main as the compiler left it, reading its old note */}
      {ghostO > 0 ? <g opacity={ghostO * 0.8}><ellipse cx={gx} cy={840} rx={74} ry={96} fill="#b9c8ee" opacity={0.35} /><Lantern x={gx} y={846} s={1.1} lit={0} halo={0} /></g> : null}
      {S.on('vol', 12) && torn < 1 ? [-1, 1].map(d => <g key={d} transform={`translate(${gx + d * torn * 60},${700 + 180 * torn * torn}) rotate(${d * torn * 46})`} opacity={ez(S, 'vol', 12, 12) * (1 - Math.max(0, torn - 0.6) * 2.5)}>
        <path d={d < 0 ? 'M -170 -38 H 0 l -10 18 l 16 18 l -14 20 l 8 20 H -170 Z' : 'M 170 -38 H 0 l -10 18 l 16 18 l -14 20 l 8 20 H 170 Z'} fill="#f4ead4" stroke="#8a744e" strokeWidth={torn > 0 ? 4 : 0} />{torn <= 0 ? <rect x={-170} y={-38} width={340} height={76} fill="none" stroke="#8a744e" strokeWidth={4} /> : null}
        <svg x={d < 0 ? -170 : 0} y={-38} width={170} height={76} viewBox={`${d < 0 ? -170 : 0} -38 170 76`}><text x={0} y={12} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill="#2a2f3d">lights: all off</text></svg></g>) : null}
      <Fade from={1000} /><TopFade h={190} />
    </SvgL>
    <Head>Let interrupts leave a note</Head>
    <Code x={100} y={190} w={1000} rows={9} s={28} code={code} hl={hl} />
    <Chip x={100} y={590} c={FAULT} s={31} o={ez(S, 'vol', 12)} t={<><B c={FAULT} m>volatile</B>, or the checks may vanish</>} />
    <Chip x={720} y={590} c={IRQ} s={31} o={ez(S, 'irq', 12)} t="interrupts off" />
    <Chip right x={1820} y={104} c={AMBER} s={31} o={ez(S, 'sm', 12)} t={<>all those ifs: a <B c={AMBER}>state machine</B></>} />
    <Illus x={100} y={984} at={0} />
  </>;
};
