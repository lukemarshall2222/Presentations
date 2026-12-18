// Chapter 0 and the race: S0001, S0002, S0101 to S0104.
import React from 'react';
import {lut} from '@remotion/effects/lut';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {C, FONT, MONO, rgba, useS, Ring, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {D, NIGHT, IRQ, MAIN, FAULT, AMBER} from '../palette';
import {V, PSE} from '../values';
import {SvgL, Lab, Lines, Head, Term, Panel, Arm, ez, lin, win, pulse, lerp, clamp01, easeIO, KK, SS, RArrow, steps, paintC} from '../motifs';
import {House, HOUSES, Street, StreetBack, StreetGround, Night, Lantern, Stars, Fade, Glow, RingTown, ringPt, GROUND, TopFade, Footprint, HwTower, VioletWindow, Tree, Sign, StreetLamp, useUid} from '../town';

/** A statement chip on the night sky. */
export const Chip: React.FC<{x: number; y: number; t: React.ReactNode; c?: string; o?: number; s?: number; right?: boolean; w?: number}> = ({x, y, t, c = AMBER, o = 1, s = 30, right, w}) => o <= 0 ? null :
  <div style={{position: 'absolute', left: right ? undefined : x, right: right ? 1920 - x : undefined, top: y, width: w, opacity: o, transform: `translateY(${(1 - o) * 14}px)`, fontFamily: FONT, fontSize: s, fontWeight: 600, color: C.text, background: 'rgba(14,21,36,0.88)', border: `2px solid ${rgba(c, 0.75)}`, borderRadius: 14, padding: '8px 20px', whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.3, boxSizing: 'border-box'}}>{t}</div>;
export const B: React.FC<{c: string; children: React.ReactNode; m?: boolean}> = ({c, children, m}) => <span style={{color: c, fontWeight: 800, fontFamily: m ? MONO : undefined}}>{children}</span>;

// ================================================================ S0001 Dusk
// a size-2 cube is eight corners; scaling them scales every colour by (r, g, b), which is exactly Night's multiply
const duskLut = (p: number) => {
  const m = [NIGHT.r, NIGHT.g, NIGHT.b].map(v => 1 - p * (1 - v));
  const rows: string[] = [];
  for (const b of [0, 1]) for (const g of [0, 1]) for (const r of [0, 1]) rows.push(`${(r * m[0]).toFixed(5)} ${(g * m[1]).toFixed(5)} ${(b * m[2]).toFixed(5)}`);
  return `TITLE "Dusk"\nLUT_3D_SIZE 2\n\n${rows.join('\n')}`;
};
// three houses, a blank wall, three houses
const GAP = 620;
const S1X: number[] = []; { let x = 0; HOUSES.forEach((h, i) => { if (i === 3) x += GAP; S1X.push(x); x += h.w + 8; }); }
const S1W = S1X[5] + HOUSES[5].w, WALL = {x: S1X[2] + HOUSES[2].w - 4, w: GAP + 16, h: 330};
const S1C = WALL.x + WALL.w / 2;
const BlankWall: React.FC<{title: number}> = ({title}) => {
  const id = useUid();
  return <g transform={`translate(${WALL.x},${GROUND})`}>
    <rect x={0} y={-WALL.h} width={WALL.w} height={WALL.h} fill="#e2d2ae" />
    {Array.from({length: 34}, (_, k) => <rect key={k} x={rnd('wx' + k) * (WALL.w - 60)} y={-WALL.h + 20 + rnd('wy' + k) * (WALL.h - 70)} width={26 + rnd('ww' + k) * 40} height={10} rx={5} fill={k % 2 ? '#d3c19a' : '#eddfbf'} />)}
    <rect x={-10} y={-WALL.h - 20} width={WALL.w + 20} height={24} rx={4} fill={D.stone} />{Array.from({length: 11}, (_, k) => <rect key={k} x={k * (WALL.w / 11) - 4} y={-WALL.h - 34} width={WALL.w / 11 - 6} height={18} rx={5} fill="#cfc8ba" />)}
    <rect x={0} y={-30} width={WALL.w} height={30} fill={D.stone} />
    <defs><clipPath id={id}><rect x={0} y={-WALL.h} width={WALL.w * title} height={WALL.h} /></clipPath></defs>
    <g clipPath={`url(#${id})`}><text x={WALL.w / 2} y={-196} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={78} fill="#3a2a1c" letterSpacing={-1}>What Runs Next</text>
      <path d={`M 92 -164 Q ${WALL.w / 2} -146 ${WALL.w - 92} -166`} stroke="#9a5b2c" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
  </g>;
};
export const S0001: React.FC = () => {
  const S = useS();
  const dusk = ez(S, 'one', 34);
  const lit = lin(S, 'single', 12);
  const pops = [ez(S, 'd1', 12), ez(S, 'd2', 12), ez(S, 'd3', 12), ez(S, 'd4', 12), ez(S, 'd4', 12, 14), ez(S, 'd4', 12, 24)];
  const push = ez(S, 'next', 70, 56);
  const k = lerp(1860 / S1W, 1.5, push);
  const X = (wx: number) => 960 + (wx - S1C) * k, Y = (wy: number) => GROUND + (wy - GROUND) * k;
  // towards one door, then another, then between them
  const lx = steps(S, S1C, [['next', S1X[2] + HOUSES[2].doorX + 70], ['next', S1X[3] + HOUSES[3].doorX - 60, 26], ['next', S1C, 54]], 24);
  const sw = 16 * (pulse(S, 'next', 24) * 1 - pulse(S, 'next', 28, 26) + 0.5 * pulse(S, 'next', 24, 54));
  const ly = GROUND - 88;
  const title = S.on('next', 66) ? S.lin('next', 34, 66) : 0;
  const art = <SvgL>
    <StreetBack horizon={640} />
    <g transform={`translate(${960 - S1C * k},${GROUND * (1 - k)}) scale(${k})`}>
      <House i={3} x={S1X[0] - 338} y={GROUND} noSign /><House i={1} x={S1W + 10} y={GROUND} noSign />
      <BlankWall title={title} />
      {HOUSES.map((h, i) => <House key={i} i={i} x={S1X[i]} y={GROUND} sign={pops[i]} />)}
    </g>
    <g transform={`translate(${960 * (1 - k / (1860 / S1W))},0) scale(${k / (1860 / S1W)},1)`}><StreetGround /></g>
  </SvgL>;
  const fxOn = S.on('one') && !S.on('single');
  return <>
    <Fx w={1920} h={1080} effects={fxOn ? [lut({content: duskLut(dusk)})] : []}>{art}</Fx>
    <SvgL>
      {S.on('single') ? <Night lights={[{x: X(lx), y: Y(ly) - 40, r: 620 * (0.7 + 0.3 * k) * lit, ry: 430 * lit}]} /> : null}
      <Stars o={dusk * (S.on('single') ? 1 : 0.8)} h={330} />
      <Lantern x={X(lx)} y={Y(ly)} s={1.25 * (0.6 + 0.4 * k)} swing={sw} lit={lit} o={lin(S, 'one', 14, 20)} t={S.f} />
      <Fade />
    </SvgL>
    <Illus x={100} y={968} at="lot" />
  </>;
};

// ================================================================ S0002 The round and the knock
export const S0002: React.FC = () => {
  const S = useS();
  const close = S.on('loop') ? easeIO(S.lin('loop', 46)) : 0;
  const v = 1 / 290, tStop = 0.262;
  const t0 = tStop - v * (S.at('stop') - S.at('round'));
  const back = S.at('back', 16);
  const t = S.f < S.at('round') ? t0 : S.f < S.at('stop') ? t0 + v * (S.f - S.at('round')) : S.f < back ? tStop : tStop + v * (S.f - back);
  const p = ringPt(t), foot = ringPt(tStop), win0 = {x: 960, y: 690};
  const go = ez(S, 'run', 14) * (1 - ez(S, 'back', 16));
  const street = {x: 700, y: GROUND + 90};
  const bx = lerp(street.x, lerp(p.x, win0.x + 118, go), close), by = lerp(street.y, lerp(p.y, win0.y + 60, go), close);
  const walking = S.on('round') && (S.f < S.at('stop') || S.f > back);
  const bob = walking ? Math.abs(Math.sin(S.f * 0.28)) * 7 : 0;
  const flash = S.on('tap') ? Math.max(pulse(S, 'tap', 14), pulse(S, 'tap', 14, 16), S.on('tap', 30) ? 0.6 * (1 - ez(S, 'back', 16)) : 0) : 0;
  const ls = lerp(1.2, 0.72, close);
  return <>
    <SvgL>
      <RingTown close={close} signs={1 - close * 0} square={<g><Tree x={716} y={690} s={0.64} /><Tree x={1210} y={694} s={0.62} /><Tree x={676} y={776} s={0.76} /><Tree x={1244} y={780} s={0.76} /><HwTower x={960} y={752} s={0.86} /></g>} />
      <Night lights={[{x: bx, y: by - 40, r: lerp(560, 430, close), ry: lerp(420, 300, close)}, {x: 960, y: 650, r: 260, ry: 200, a: 0.9 * flash, c: '#a98bf0'}]} />
      <Stars h={lerp(330, 250, close)} />
      {close > 0.5 ? <VioletWindow x={960 - 46} y={566} w={92} h={104} flash={flash} o={(close - 0.5) * 2 * (0.5 + 0.5 * Math.min(1, flash * 2))} /> : null}
      {S.on('stop') ? <Footprint x={foot.x} y={foot.y + 8} s={1.25} o={ez(S, 'stop', 8) * (1 - lin(S, 'back', 12, 14))} /> : null}
      <Lantern x={bx} y={by - 56 * ls - bob} s={ls} swing={walking ? 5 * Math.sin(S.f * 0.14) : 14 * pulse(S, 'stop', 16)} t={S.f} />
      <Fade />
    </SvgL>
    <Head>Two ideas to start</Head>
    <Chip right x={1820} y={96} c={MAIN} o={ez(S, 'round', 12)} t={<><B c={MAIN}>main loop:</B> go round forever</>} />
    <Chip right x={1820} y={160} c={IRQ} o={ez(S, 'stop', 12)} t={<><B c={IRQ}>interrupt:</B> stop, handle this, carry on</>} />
    <Illus x={100} y={968} at={0} />
  </>;
};

// ================================================================ S0101 Three sizes of luggage
export const Slip: React.FC<{x: number; y: number; t: string; s?: number; rot?: number; o?: number; c?: string}> = ({x, y, t, s = 1, rot = 0, o = 1, c = D.paper}) => o <= 0 ? null : <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
  <rect x={-120} y={-74} width={240} height={150} rx={6} fill="#00000040" transform="translate(5,9)" /><rect x={-120} y={-75} width={240} height={150} rx={6} fill={c} /><rect x={-120} y={-75} width={240} height={30} rx={6} fill={MAIN} /><rect x={-120} y={-56} width={240} height={12} fill={MAIN} />
  <circle cx={0} cy={-60} r={7} fill="#0e1524" />
  <text x={0} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={D.ink}>{t}</text><path d="M -84 42 H 84" stroke="#b8ac90" strokeWidth={4} strokeDasharray="12 8" />
</g>;
const Table: React.FC<{y: number}> = ({y}) => <g><rect x={-80} y={y} width={2080} height={400} fill="#6a4730" /><rect x={-80} y={y} width={2080} height={14} fill="#94663f" />{[60, 120, 190].map((d, i) => <path key={i} d={`M -80 ${y + d} Q 500 ${y + d + (i % 2 ? -10 : 12)} 1000 ${y + d} T 2000 ${y + d}`} stroke="#573924" strokeWidth={4} fill="none" />)}</g>;
const Satchel: React.FC<{x: number; y: number; s: number; o?: number; inside?: React.ReactNode; notes: number}> = ({x, y, s, o = 1, inside, notes}) => o <= 0 ? null : <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
  <ellipse cx={0} cy={4} rx={250} ry={18} fill="#00000040" />
  <path d="M -170 -250 C -190 -440 190 -440 170 -250" fill="none" stroke="#7a4b2a" strokeWidth={26} /><path d="M -170 -250 C -190 -440 190 -440 170 -250" fill="none" stroke="#a56c3f" strokeWidth={12} />
  <path d="M -222 -266 H 222 L 210 -300 H -210 Z" fill="#5f3920" />
  {inside}
  {[0, 1, 2].map(i => { const p = clamp01(notes * 3 - i); return p <= 0 ? null : <g key={i} transform={`translate(${62 + i * 46},${-252 - 70 * p + i * 12}) rotate(${6 + i * 7})`} opacity={p}><rect x={-42} y={-44} width={84} height={110} rx={5} fill={['#f3ead0', '#e6dcc0', '#f8f1dc'][i]} stroke="#b5a581" strokeWidth={3} /><path d="M -28 -22 H 28 M -28 -4 H 28 M -28 14 H 12" stroke="#a39674" strokeWidth={4} /></g>; })}
  <path d="M -232 -262 H 232 L 250 -22 Q 250 0 226 0 H -226 Q -250 0 -250 -22 Z" fill="#96602f" stroke="#5f3920" strokeWidth={6} strokeLinejoin="round" />
  <path d="M -232 -262 H 232 L 238 -170 Q 0 -96 -238 -170 Z" fill="#ad7440" stroke="#5f3920" strokeWidth={5} strokeLinejoin="round" />
  {[-118, 118].map(k => <g key={k}><rect x={k - 17} y={-210} width={34} height={150} rx={6} fill="#6e431f" /><rect x={k - 22} y={-118} width={44} height={38} rx={6} fill="none" stroke="#e2b457" strokeWidth={8} /></g>)}
  <path d="M -222 -18 H 222" stroke="#7b4c24" strokeWidth={4} strokeDasharray="14 9" />
</g>;
const Van: React.FC<{x: number; y: number; s?: number; lock: number; children?: React.ReactNode}> = ({x, y, s = 1, lock, children}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={8} rx={560} ry={20} fill="#00000040" />
  {/* cab on the left, box with a cut-away side on the right */}
  <path d="M -520 -60 V -190 Q -516 -214 -496 -220 L -440 -330 Q -428 -350 -404 -350 H -300 V -60 Z" fill="#5f84a8" stroke="#2f4560" strokeWidth={7} strokeLinejoin="round" /><path d="M -478 -222 L -426 -318 H -340 V -222 Z" fill="#cfe3ec" stroke="#2f4560" strokeWidth={6} /><rect x={-360} y={-196} width={34} height={9} rx={4} fill="#2f4560" /><circle cx={-506} cy={-140} r={17} fill="#f7e3a8" stroke="#2f4560" strokeWidth={5} />
  <rect x={-296} y={-470} width={800} height={410} rx={12} fill="#dfe5ee" stroke="#2f4560" strokeWidth={8} />
  <rect x={-262} y={-436} width={732} height={342} rx={6} fill="#27324b" />{[0, 1, 2, 3].map(i => <path key={i} d={`M ${-262 + 183 * i} -436 V -94`} stroke="#33415f" strokeWidth={5} />)}<rect x={-262} y={-108} width={732} height={14} fill="#8a5a37" />
  {children}
  <rect x={-530} y={-66} width={1042} height={22} rx={8} fill="#2b3650" />
  {[-402, 300].map(k => <g key={k}><circle cx={k} cy={-38} r={56} fill="#1c2335" /><circle cx={k} cy={-38} r={27} fill="#aab6d2" /><circle cx={k} cy={-38} r={9} fill="#1c2335" /></g>)}
  {lock > 0 ? <g transform={`translate(506,-260) scale(${lerp(1.7, 1.15, lock)})`} opacity={Math.min(1, lock * 2)}><path d="M -20 -12 V -34 A 20 22 0 0 1 20 -34 V -12" fill="none" stroke="#d9dfea" strokeWidth={10} /><rect x={-34} y={-14} width={68} height={56} rx={10} fill="#f2b950" stroke="#7a5518" strokeWidth={5} /><circle cx={0} cy={8} r={7} fill="#4a3410" /><path d="M 0 10 V 26" stroke="#4a3410" strokeWidth={6} /></g> : null}
</g>;
const RACK = ['button', 'blink', 'sensor', 'message'];
export const S0101: React.FC = () => {
  const S = useS();
  const ty = 900;
  const th = ez(S, 'thread', 22), pr = ez(S, 'proc', 30), sc = ez(S, 'sched', 22), one = ez(S, 'one', 20);
  const land = S.on('task') ? S.sp('task', 0, {damping: 11, stiffness: 150}) : 0;
  // the slip: on the table, then into the satchel
  const slipY = lerp(ty - 120, ty - 330, Math.sin(Math.PI * clamp01(th)) * 0.9) ;
  const dropIn = ez(S, 'thread', 20, 12);
  const satX = lerp(1300, 1365, pr), satY = lerp(ty + 20, ty - 78, pr), satS = lerp(1, 0.78, pr);
  const nest = 1 - sc;
  const fwd = S.on('sched', 16) ? ez(S, 'sched', 14, 16) * (1 - one) : 0;
  const seq: [KK, string][] = [['on', 'on'], ['on', 'wait'], ['off', 'off'], ['off', 'wait']];
  const phase = !S.on('on') ? -1 : !S.on('on', 14) ? 0 : !S.on('off') ? 1 : !S.on('off', 14) ? 2 : 3;
  const slide = S.on('on') ? clamp01(ez(S, 'on', 10) - ez(S, 'on', 12, 14) + ez(S, 'off', 10) - ez(S, 'off', 12, 14)) : 0;
  return <>
    <SvgL>
      <Glow x={1300} y={560} r={760} a={0.2} />
      <Table y={ty - 14} />
      {!S.on('task', 8) ? ['task', 'thread', 'process'].map((t, i) => { const q = S.f / 15 + i * 2.1; return <text key={t} x={1300 + 330 * Math.sin(q * 0.8)} y={ty - 190 - i * 130 + 46 * Math.cos(q)} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={96} fill={[MAIN, AMBER, '#8fb0de'][i]} opacity={S.lin(0, 8) * (1 - lin(S, 'task', 8))}>{t}</text>; }) : null}
      {nest > 0.01 ? <g opacity={nest} transform={`translate(0,${sc * 40})`}>
        {pr > 0 ? <g transform={`translate(${(1 - pr) * 900},0)`}><Van x={1270} y={ty + 34} s={0.98} lock={ez(S, 'own', 14)} /></g> : null}
        <Satchel x={satX} y={satY} s={satS} o={Math.min(1, th * 2)} notes={S.on('mem') ? S.lin('mem', 26) : 0}
          inside={dropIn > 0 ? <Slip x={-92} y={lerp(-520, -268, dropIn)} t="blink" s={0.92} rot={-5} /> : null} />
        {S.on('task') && dropIn <= 0 ? <Slip x={1300} y={lerp(120, lerp(ty - 150, 440, th), Math.min(1, land * 1.0))} t="blink" s={lerp(2.1, 1.0, th)} rot={lerp(-16, -5, land)} /> : null}
      </g> : null}
      {sc > 0 ? <g opacity={sc}>
        {/* the scheduler's rack */}
        <g opacity={1 - one} transform={`translate(${1320 * (1 - 1.26)},${(ty - 12) * (1 - 1.26)}) scale(1.26)`}>
          <rect x={960} y={ty - 380} width={720} height={54} rx={10} fill="#5d3b24" />
          {RACK.map((t, i) => { const on = i === 1; return <g key={t} transform={`translate(0,${on ? fwd * 92 : 0})`}><Slip x={1052 + i * 178} y={ty - 250} t={t} s={on ? lerp(0.68, 0.84, fwd) : 0.68} o={1} /></g>; })}
          <path d={`M 944 ${ty - 176} H 1696 L 1710 ${ty - 12} H 930 Z`} fill="#8a5a37" stroke="#5d3b24" strokeWidth={6} opacity={0.96} transform="translate(0,0)" /><rect x={930} y={ty - 60} width={780} height={46} rx={6} fill="#6d4529" />
          {fwd > 0 ? <Slip x={1052 + 178} y={lerp(ty - 250, ty - 120, fwd)} t="blink" s={lerp(0.68, 1.02, fwd)} /> : null}
        </g>
        {one > 0 ? <g opacity={one} transform={`translate(${1310 * (1 - 1.5)},${(ty - 12) * (1 - 1.5)}) scale(1.5)`}><path d={`M 1120 ${ty - 250} H 1500 L 1512 ${ty - 12} H 1108 Z`} fill="#8a5a37" stroke="#5d3b24" strokeWidth={6} /><rect x={1140} y={ty - 232} width={340} height={30} rx={8} fill="#3f2716" />
          <Slip x={1310} y={lerp(ty - 250, ty - 108, slide)} t="blink" s={lerp(0.95, 1.25, slide)} />
        </g> : null}
      </g> : null}
    </SvgL>
    <Head>Tasks, threads, processes</Head>
    <Lines x={100} y={270} w={640} s={34} gap={26} items={[
      {at: 'task', t: '`task`: something the processor does', c: MAIN},
      {at: 'thread', t: '`thread`: a task plus some memory', c: AMBER},
      {at: 'proc', t: '`process`: a whole program, its own memory space', c: '#8fb0de'},
      {at: 'sched', t: '`scheduler`: picks the one to do right now', c: C.text},
    ]} />
    {S.on('on') ? <div style={{position: 'absolute', left: 1010, top: 290, width: 600, display: 'flex', justifyContent: 'center', gap: 18}}>{seq.map(([, t], i) => <span key={i} style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, color: phase === i ? '#0e1524' : C.dim, background: phase === i ? (t === 'on' ? AMBER : t === 'off' ? '#8793ad' : MAIN) : 'transparent', border: `2px solid ${C.line}`, borderRadius: 10, padding: '6px 18px'}}>{t}</span>)}</div> : null}
    <Illus x={100} y={968} at="task" />
  </>;
};

// ================================================================ the corner where the slate hangs (S0102, S0106)
/** One big house at the left with the interrupt's violet window, the street running away to the right. */
export const WINBOX = {x: 268, y: 474, w: 176, h: 214};
export const CornerArt: React.FC = () => <g>
  <StreetBack horizon={600} />
  <g transform="translate(0,10)">{[[1180, 3, .5], [1352, 0, .5], [1508, 4, .52], [1672, 1, .54], [1846, 2, .58]].map(([x, i, s], k) => <House key={k} i={i} x={x} y={780} s={s} noSign />)}{[[560, 5, .46], [716, 2, .46], [856, 0, .46], [1000, 1, .48]].map(([x, i, s], k) => <House key={'b' + k} i={i} x={x} y={772} s={s} noSign />)}</g>
  <StreetLamp x={1748} y={872} s={0.92} />
  <StreetGround y={780} />
  <House i={0} x={-172} y={872} s={2.36} noSign />
</g>;
// chalk marks in slate units (0..460 x 0..320)
const TICK = 'M 128 168 L 200 236 L 340 84';
export const Slate: React.FC<{x: number; y: number; s?: number; tick?: number; glow?: number; wipe?: number; smear?: number; post?: boolean; frame?: string; o?: number; noMark?: boolean}> = ({x, y, s = 1, tick = 0, glow = 0, wipe = 0, smear = 0, post, frame = '#8a5a37', o = 1}) => {
  const id = useUid();
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {post ? <g><rect x={214} y={-70} width={32} height={560} fill="#5d3b24" /><rect x={214} y={-70} width={10} height={560} fill="#7b5233" /><path d="M 206 -70 H 254 L 230 -104 Z" fill="#5d3b24" /></g> : null}
    <rect x={-22} y={-22} width={504} height={364} rx={10} fill={frame} stroke="#4b2f1e" strokeWidth={6} /><rect x={0} y={0} width={460} height={320} fill="#2b3338" /><path d="M 0 0 H 460 V 14 H 14 V 320 H 0 Z" fill="#00000035" />
    <path d="M 40 280 Q 180 262 400 286 M 60 40 Q 240 56 420 30" stroke="#ffffff" strokeWidth={14} opacity={0.035} fill="none" strokeLinecap="round" />
    <defs><clipPath id={id}><rect x={460 * wipe} y={0} width={460 * (1 - wipe)} height={320} /></clipPath></defs>
    {tick > 0 ? <g clipPath={`url(#${id})`}>{glow > 0 ? <path d={TICK} fill="none" stroke={MAIN} strokeWidth={60} strokeLinecap="round" strokeLinejoin="round" opacity={0.4 * glow} /> : null}<path d={TICK} fill="none" stroke="#f4f1e6" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="330 330" strokeDashoffset={330 * (1 - tick)} /></g> : null}
    {smear > 0 || (wipe > 0 && wipe < 1) ? <g opacity={Math.max(smear, wipe * (1 - wipe) * 2)}><path d="M 96 190 Q 220 120 372 150 M 120 222 Q 250 160 384 190 M 130 128 Q 250 90 350 104" stroke="#f4f1e6" strokeWidth={24} opacity={0.2} fill="none" strokeLinecap="round" /></g> : null}
  </g>;
};
export const Cloth: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => o <= 0 ? null : <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><path d="M -52 -90 C -20 -110 30 -104 56 -84 C 66 -30 54 30 64 88 C 30 104 -10 84 -58 96 C -46 40 -64 -30 -52 -90 Z" fill="#4fb3b7" stroke="#2b6f73" strokeWidth={5} /><path d="M -30 -86 C -22 -30 -36 30 -26 84 M 4 -96 C 14 -30 0 30 10 86 M 34 -90 C 40 -30 28 30 38 84" stroke="#2b6f73" strokeWidth={4} fill="none" opacity={0.7} /></g>;

// ================================================================ S0102 One variable, two writers
export const S0102: React.FC = () => {
  const S = useS();
  const SX = 860, SY = 330, K = 0.98;
  // three writes: set0, press, press2; two clears: clr0, clr
  const ph = S.on('press2') ? 2 : S.on('press') ? 1 : 0;
  const setC = (['set0', 'press', 'press2'] as const)[ph];
  const clrC = (['clr0', 'clr', null] as const)[ph], readC = (['read0', 'read', null] as const)[ph];
  const tick = S.on(setC, 8) ? S.lin(setC, 12, 8) : 0;
  const wipe = clrC ? (S.on(clrC, 4) ? S.lin(clrC, 14, 4) : 0) : 0;
  const reach = clamp01(ez(S, setC, 9) - ez(S, setC, 12, 24));
  const glow = readC ? ez(S, readC, 8) * (1 - (clrC ? lin(S, clrC, 8) : 0)) : 0;
  // the lantern: comes by on main, passes to the far side, comes round again on "Loop"
  const lx = S.on('press2') ? steps(S, 1400, [['press2', 1760]], 30) : S.on('loop') ? steps(S, 1760, [['loop', 1380]], 16) : S.on('clr0', 26) ? steps(S, 1400, [['clr0', 1760, 26]], 26) : steps(S, 1830, [['main', 1400]], 34);
  const ly = 690;
  const cloth = clrC ? win(S, clrC, clrC, 4, 0, 22) : 0;
  const tipX = lerp(WINBOX.x + 120, SX + 330 * K, reach), tipY = lerp(WINBOX.y + 120, SY + 120 * K, reach);
  const mv = S.f * 0.16;
  return <>
    <SvgL>
      <CornerArt />
      <Night lights={[{x: lx, y: ly - 30, r: 560, ry: 420}, {x: WINBOX.x + 88, y: WINBOX.y + 110, r: 330, a: 0.75, c: '#a98bf0'}, {x: SX + 220, y: SY + 160, r: 380, ry: 300, a: 0.5, cool: true}]} />
      <Stars h={300} />
      <Slate x={SX} y={SY} s={K} tick={S.on('set0') ? tick : 0} wipe={wipe} glow={glow} post />
      <VioletWindow x={WINBOX.x} y={WINBOX.y} w={WINBOX.w} h={WINBOX.h} flash={0.7 * pulse(S, setC, 26)} label="" />
      {cloth > 0 && clrC ? <Cloth x={lerp(SX + 60, SX + 420, wipe)} y={SY + 160} s={1.35} o={cloth} /> : null}
      <Arm x0={WINBOX.x + 110} y0={WINBOX.y + 120} x1={tipX} y1={tipY} bend={-70 * reach - 10} w={40} o={reach > 0.03 ? 1 : 0} grip={<rect x={44} y={-16} width={34} height={14} rx={4} fill="#fff" transform="rotate(20 44 -10)" />} />
      <Lantern x={lx} y={ly + 4 * Math.sin(mv)} s={1.45} swing={5 * Math.sin(mv)} t={S.f} />
      {/* the two labelled arrows stay */}
      {S.on('set0') ? <path d={`M ${WINBOX.x + 210} 440 C 560 330 680 320 ${SX - 46} 400`} fill="none" stroke={IRQ} strokeWidth={7} strokeDasharray="460 460" strokeDashoffset={460 * (1 - ez(S, 'set0', 20))} strokeLinecap="round" /> : null}
      {S.on('set0', 14) ? <polygon points="8,0 -20,-14 -20,14" fill={IRQ} transform={`translate(${SX - 40},403) rotate(30)`} /> : null}
      {S.on('read0') ? <path d={`M 1480 490 C 1440 400 1400 380 ${SX + 506} 420`} fill="none" stroke={MAIN} strokeWidth={7} strokeDasharray="300 300" strokeDashoffset={300 * (1 - ez(S, 'read0', 18))} strokeLinecap="round" /> : null}
      {S.on('read0', 12) ? <polygon points="8,0 -20,-14 -20,14" fill={MAIN} transform={`translate(${SX + 502},423) rotate(158)`} /> : null}
      <Fade /><TopFade h={250} />
    </SvgL>
    <Head>One variable, two writers</Head>
    <Chip x={520} y={236} c={IRQ} o={ez(S, 'set0', 12)} t={<><B c={IRQ}>interrupt:</B> write true</>} />
    <Chip x={1400} y={236} c={MAIN} o={ez(S, 'read0', 12)} t={<><B c={MAIN}>main:</B> read, then write false</>} />
    <Chip x={SX + 10} y={790} c={AMBER} o={ez(S, 'one', 14)} t="one shared piece of memory" />
    <Illus x={100} y={968} at={0} />
  </>;
};

// ================================================================ S0103 Pause: set or cleared?
export const S0103: React.FC = () => {
  const S = useS();
  const [l1, l2] = PSE('S1.3').split('\n');
  const w = ez(S, 'press', 34);
  const row = (y: number, t: string, o: number, c: string) => <div style={{position: 'absolute', left: 620, top: y, width: 800, height: 128, boxSizing: 'border-box', borderRadius: 18, background: '#131b30', border: `3px solid ${o > 0 ? rgba(c, 0.4 + 0.6 * o) : C.line}`, display: 'flex', alignItems: 'center', paddingLeft: 46, fontFamily: MONO, fontSize: 58, fontWeight: 700, whiteSpace: 'pre'}}>{paintC(t)}</div>;
  const wy = 466;
  return <>
    <Head>Set, or cleared?</Head>
    {row(250, l1, ez(S, 'read', 12), MAIN)}
    {row(554, l2, ez(S, 'not', 12), C.dim)}
    <Lab x={1450} y={290} s={32} c={MAIN} o={ez(S, 'read', 12)}>main: done</Lab>
    <Lab x={1450} y={594} s={32} c={C.dim} o={ez(S, 'not', 12)}>main: not yet</Lab>
    <SvgL>
      <line x1={620} x2={1420} y1={wy} y2={wy} stroke={C.line} strokeWidth={4} strokeDasharray="4 14" strokeLinecap="round" />
      {w > 0 ? <g transform={`translate(${lerp(-420, 0, w)},0)`}><path d={`M 150 ${wy - 62} H 520 L 700 ${wy} L 520 ${wy + 62} H 150 Q 130 ${wy + 62} 130 ${wy + 42} V ${wy - 42} Q 130 ${wy - 62} 150 ${wy - 62} Z`} fill={IRQ} stroke="#d6c8ff" strokeWidth={5} strokeLinejoin="round" /><text x={340} y={wy + 20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={58} fill="#17102e">press</text></g> : null}
    </SvgL>
    <Lab x={130} y={764} s={46} wt={700} o={ez(S, 'q', 14)}>{'Is the variable set, or cleared?'}</Lab>
    <Lab x={130} y={842} s={46} wt={700} o={ez(S, 'q2', 14)}>{'What happens to the second press?'}</Lab>
    <Ring x={1560} y={830} r={84} />
  </>;
};

// ================================================================ S0104 Answer: it depends
const Timing: React.FC<{x: number; y: number; w: number; slot: string; o: number}> = ({x, y, w, slot, o}) => {
  // read and clear as two ticks on main's line; the press lands before, between or after them
  const r = x + w * 0.36, c = x + w * 0.68, p = slot === 'before' ? x + w * 0.16 : slot === 'between' ? x + w * 0.52 : x + w * 0.86;
  return <g opacity={o}><line x1={x} x2={x + w} y1={y} y2={y} stroke={MAIN} strokeWidth={6} strokeLinecap="round" />
    {[[r, 'read'], [c, 'clear']].map(([q, t]) => <g key={t as string}><rect x={(q as number) - 6} y={y - 20} width={12} height={40} rx={4} fill={MAIN} /><text x={q as number} y={y + 52} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={27} fill={MAIN}>{t}</text></g>)}
    <polygon points={`${p},${y - 8} ${p - 17},${y - 46} ${p + 17},${y - 46}`} fill={IRQ} /><text x={p} y={y - 58} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={27} fill="#cbb8ff">press</text></g>;
};
export const S0104: React.FC = () => {
  const S = useS();
  const out = ez(S, 'after', 24, -6);
  const settle = S.on('after', -6), clean = 1 - lin(S, 'after', 9, -15);
  const evo = S.f * 9;
  const all = ez(S, 'two', 26);
  const A = V.array;
  const word: Record<string, string> = {before: 'press before the read', between: 'between read and clear', after: 'press after the clear'};
  const cues: Record<string, [KK, number]> = {after: ['after', 10], between: ['lost', 0], before: ['race', 0]};
  const verdictC: Record<string, string> = {kept: MAIN, lost: FAULT, merged: MAIN};
  // big slate -> three small ones
  return <>
    <SvgL>
      {!settle ? <Slate x={960 - 345} y={250} s={1.5} /> : null}
    </SvgL>
    {!settle ? <Fx x={615} y={250} w={690} h={480} effects={[turbulentDisplace({amount: 46, size: 70, complexity: 3, evolution: evo, pinning: 'none', seed: 7})]}>
      <svg width={690} height={480} viewBox="0 0 460 320"><defs><linearGradient id="half" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#f4f1e6" stopOpacity={0.12} /><stop offset="0.42" stopColor="#f4f1e6" stopOpacity={0.35} /><stop offset="0.6" stopColor="#f4f1e6" stopOpacity={1} /></linearGradient></defs>
        <g opacity={clean}><path d="M 60 190 Q 180 120 300 160 M 70 232 Q 190 170 300 214 M 80 140 Q 190 90 290 110" stroke="#f4f1e6" strokeWidth={26} opacity={0.22} fill="none" strokeLinecap="round" /><path d={TICK} fill="none" stroke="url(#half)" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" /></g></svg>
    </Fx> : null}
    {!settle ? <SvgL><g opacity={clean}><Cloth x={640} y={500} s={1.7} /></g></SvgL> : null}
    <SvgL>
      {settle ? V.race.map((r, i) => {
        const x1 = 170 + i * 545, sc = lerp(1.0, 1.06, 0);
        const x = lerp(lerp(615, x1, out), 110, all), y = lerp(lerp(250, 300, out), 246 + i * 250, all), s = lerp(lerp(1.5, sc, out), 0.5, all);
        const [ck, dd] = cues[r.slot];
        const shown = S.on(ck, dd);
        const vp = ez(S, ck, 12, dd);
        const lost = r.verdict === 'lost';
        return <g key={r.slot}>
          <Slate x={x} y={y} s={s} tick={r.flag_after && shown ? vp : 0} smear={!r.flag_after && shown ? 0.55 * (lost ? 1 : 0.5) * vp : shown || r.flag_after ? 0 : 0.5} frame={shown && lost ? '#a3475c' : '#8a5a37'} />
          <g opacity={(1 - all) * out}><Timing x={x1 - 10} y={760} w={480} slot={r.slot} o={1} /></g>
          <text x={lerp(x1 + 230, 400, all)} y={lerp(900, y + 70, all)} textAnchor={all > 0.5 ? 'start' : 'middle'} fontFamily={FONT} fontWeight={700} fontSize={lerp(34, 28, all)} fill={C.text} opacity={vp * Math.abs(1 - 2 * all)}>{word[r.slot]}</text>
          <text x={lerp(x1 + 230, 400, all)} y={lerp(960, y + 126, all)} textAnchor={all > 0.5 ? 'start' : 'middle'} fontFamily={FONT} fontWeight={800} fontSize={48} fill={verdictC[r.verdict]} opacity={vp * Math.abs(1 - 2 * all)}>{r.verdict}</text>
        </g>;
      }) : null}
      {all > 0 ? (() => {
        // two slates first, then the whole wall
        const n = A.rows * A.cols, arr = S.on('arr') ? S.lin('arr', 30) : 0;
        const cw = 176, ch = 176, x0 = 800, y0 = 262;
        return Array.from({length: n}, (_, k) => {
          const r = Math.floor(k / A.cols), c = k % A.cols;
          const p = k === 8 || k === 9 ? all : clamp01(arr * 30 / 8 - (Math.abs(r - 1) + Math.abs(c - 2.5)) * 0.4);
          if (p <= 0) return null;
          const bad = A.smears.includes(k);
          return <g key={k} transform={`translate(${x0 + c * cw + 75},${y0 + r * ch + 62}) scale(${0.6 + 0.4 * p})`} opacity={p}><Slate x={-75} y={-52} s={0.326} tick={bad ? 0 : rnd('a' + k) > 0.35 ? 1 : 0} smear={bad && arr > 0 ? 1 : 0} frame={bad && arr >= 1 ? '#a3475c' : '#8a5a37'} />{bad && arr >= 1 ? <path d="M -44 22 Q 0 -34 46 -4 M -34 34 Q 6 -8 50 16" stroke="#f4f1e6" strokeWidth={11} opacity={0.5} fill="none" strokeLinecap="round" /> : null}</g>;
        });
      })() : null}
    </SvgL>
    <Head>It depends</Head>
    <div style={{opacity: 1}}><Term x={1180} y={110} at="race" word="race condition" def="the result depends on timing" c={FAULT} /></div>
    <Illus x={100} y={968} at={0} />
  </>;
};
