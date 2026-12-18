// Cold open and "Two ways of being slow".
import React from 'react';
import {magnify} from '@remotion/effects/magnify';
import {pattern} from '@remotion/effects/pattern';
import {C, FONT, H, Svg, useS, rgba, rnd, Chip, T} from '../kit';
import {Lab, Illus, Fx} from '../motifs';
import {TimeChart, chartGeom} from '../timechart';
import {Floor, TableTop, PersonTop, HORSE, seat, stand, lapAt, OPPC, HAIRS, WallClock, Tx, PLAYER, PLHAIR, lerp, smooth, clamp01, useUid, IVORY, INK, lt, ChessClock, PressHand} from '../world';

// ------------------------------------------------------------------ S0001 One lap of twelve boards
export const S0001: React.FC = () => {
  const S = useS();
  // one at a time: twelve stops of forty minutes; the clock spins, the player shifts
  const slowDur = S.at('walk') - S.at('one') - 34, slow = S.lin('one', slowDur, 8) * 12;
  const rew = smooth(S.lin('walk', 20, -16));
  const lap0 = S.at('walk', 8), lapD = S.at('back', 34) - lap0, lap = clamp01((S.f - lap0) / lapD) * 12;
  const run = S.lin('forty', 46), lapping = S.f >= lap0;
  const k = Math.min(11, Math.floor(slow)), fr = slow - Math.floor(slow);
  const uSlow = slow >= 12 ? 11 : k + smooth((fr - 0.72) / 0.28) * (k < 11 ? 1 : 0);
  const u = lapping ? lap : lerp(uSlow, 0, rew);
  const p = lapAt(u);
  const moving = lapping ? lap > 0.05 && lap < 11.98 : (S.on('one') && !S.on('walk', -16) ? fr > 0.72 && slow < 12 : rew > 0 && rew < 1);
  // facing: towards the table near a stop, along the way in between
  const near = Math.abs(u - Math.round(u)), tw = lapping && lap < 12 ? (lap > 11 ? smooth(Math.sin((lap - 11) * Math.PI) * 2) : 0.75 * smooth((near - 0.1) / 0.25)) : moving ? 0.6 : 0;
  const ang = (a: number, b: number, t: number) => { const d = ((b - a) % 360 + 540) % 360 - 180; return a + d * t; };
  const face = ang(p.face, p.dir, tw);
  const keep = 1 - S.lin('one', 14, -6), five = S.ease('five', 14) * keep, alm = S.ease('almost', 30) * keep;
  const min = lapping ? lerp(lap / 12, 40, smooth(run)) : slow * 40 * (1 - rew);
  const bx = 1330, bw = 480, by = 640;
  const again = S.on('forty') ? smooth(S.lin('forty', 14)) : 0;
  const reachP = lapping ? (lap < 12 ? (lap > 11.4 ? 0 : clamp01(1 - near / 0.2)) : again) : S.on('one') ? (fr < 0.72 && slow < 12 && rew === 0 ? clamp01(Math.sin(slow * 22) * 1.4) : 0) : five;
  return (<>
    <Svg>
      <Floor x={70} y={140} w={1190} h={870} door={[500, 660]} />
      {HORSE.map(([x, y, r], i) => {
        const [sx, sy] = seat(i);
        const since = lap - i; // the opponent answers just after the player has left
        const ans = lapping ? (i === 0 ? clamp01((S.f - S.at('back', 2)) / 30) : clamp01((since - 0.5) / 1.6)) : 0;
        const oppThink = i === 0 ? Math.max(alm, S.on('one') ? 1 : 0.4) : 0.35 + 0.65 * rnd('t' + i);
        const reach = ans > 0 && ans < 1 ? Math.sin(ans * Math.PI) : 0;
        return <g key={i}>
          <PersonTop x={sx} y={sy} rot={r + 180} s={0.92} color={OPPC[i]} hair={HAIRS[i]} chair think={(1 - reach) * (ans >= 1 ? 0 : oppThink)} reach={Math.min(1, reach * 1.6)} up={lapping && ans >= 1 ? 1 : 0} />
          <TableTop x={x} y={y} rot={r} s={0.94} seed={'b' + i} mine={lapping ? clamp01((lap - i + 0.2) / 0.3) : i === 0 ? S.ease('five', 14, 14) * (1 - rew) : 0} theirs={smooth((ans - 0.3) / 0.45)} />
        </g>;
      })}
      <PersonTop x={p.x} y={p.y} rot={face} s={1.05} color={PLAYER} hair={PLHAIR} reach={reachP} walk={moving ? (lapping ? S.f * 0.42 : S.f * 0.8) : undefined} />
      {/* one round of one board, to scale */}
      {five > 0 ? <g opacity={five}>
        <rect x={410} y={560} width={40} height={40} rx={5} fill={PLAYER} /><Tx x={430} y={542} s={32} w={800}>5 s</Tx><Tx x={430} y={640} s={24} c="#d8cbb8">player</Tx>
        {alm > 0 ? <><rect x={454} y={560} width={440 * alm} height={40} rx={5} fill={lt(OPPC[0], 0.15)} /><g opacity={clamp01(alm * 2 - 1)}><Tx x={674} y={542} s={32} w={800}>55 s</Tx><Tx x={674} y={640} s={24} c="#d8cbb8">opponent</Tx></g></> : null}
      </g> : null}
      <WallClock x={1580} y={330} r={128} min={min} />
    </Svg>
    <Lab x={bx} y={500} w={bw} center s={28} c={C.text}>12 boards · 40 moves each</Lab>
    <Lab x={bx} y={540} w={bw} center s={24} wt={600}>5 s for the player, 55 s for the opponent</Lab>
    <Illus x={bx + 166} y={586} t="for example" />
    {S.on('one') ? <>
      <Lab x={bx} y={by + 52} s={26} o={S.ease('one', 12)}>one at a time</Lab>
      {S.on('eight') ? <div style={{position: 'absolute', left: bx, top: by + 34, width: bw, textAlign: 'right', fontFamily: FONT, fontSize: 50, fontWeight: 800, color: C.slate, lineHeight: 1, opacity: S.ease('eight', 12)}}>{Math.floor(slow * 40 / 60 + 0.01)} hours</div> : null}
      <Svg>
        <rect x={bx} y={by + 96} width={bw} height={26} rx={6} fill="#fff" opacity={0.06} />
        {Array.from({length: 12}, (_, i) => { const w = (bw - 11 * 4) / 12, q = clamp01(slow - i); return q > 0 ? <rect key={i} x={bx + i * (w + 4)} y={by + 96} width={w * q} height={26} rx={4} fill={C.slate} opacity={0.65} /> : null; })}
      </Svg>
    </> : null}
    {S.on('walk') ? <>
      <Lab x={bx} y={by + 190} s={26} o={S.ease('walk', 12, 10)}>walking on</Lab>
      <Svg><rect x={bx} y={by + 234} width={bw} height={26} rx={6} fill="#fff" opacity={0.06 * S.ease('walk', 12, 10)} /><rect x={bx} y={by + 234} width={(bw - 44) / 12 * (S.on('forty') ? 0.06 + 0.94 * run : 0.025 * lap / 12)} height={26} rx={4} fill={C.gold} /></Svg>
      {S.on('forty') ? <div style={{position: 'absolute', left: bx, top: by + 172, width: bw, textAlign: 'right', fontFamily: FONT, fontSize: 50, fontWeight: 800, color: C.gold, lineHeight: 1, opacity: S.ease('forty', 10)}}>{Math.round(lerp(1, 40, smooth(run)))} minutes</div> : null}
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title: letters hung on the wall board
const ROWS: [string, number, number, number][] = [['WHILE', 1, 0, 3], ['YOU WAIT', 0, 0, 4]]; // text, first file, delay, rank
export const S0002: React.FC = () => {
  const S = useS();
  const id = useUid();
  const c = 166, bx = 296, by = -126; // board cells
  const plate = (x: number, y: number, t: number, ch: React.ReactNode, dark = false) => {
    // swings on its hook and settles
    const q = clamp01(t / 9), fall = 1 - q, sw = t > 0 ? 15 * Math.exp(-t / 13) * Math.cos(t / 4.2) : 0;
    return <g transform={`translate(${x},${y - fall * fall * 190}) rotate(${sw})`} opacity={Math.min(1, q * 2)}>
      <path d="M0,0 L-30,20 M0,0 L30,20" stroke="#9aa3b5" strokeWidth={3} />
      <rect x={-57} y={25} width={124} height={118} rx={10} fill="#000" opacity={0.35} />
      <rect x={-62} y={18} width={124} height={118} rx={10} fill={dark ? '#2b211b' : IVORY} /><rect x={-62} y={18} width={124} height={118} rx={10} fill="none" stroke={dark ? '#6b513c' : '#b7a780'} strokeWidth={3} /><path d="M-56,26 H56" stroke="#fff" strokeOpacity={dark ? 0.12 : 0.6} strokeWidth={3} />
      {ch}
    </g>;
  };
  // hung pieces of the game that was showing: they're lifted off first
  const old: [number, number, string, boolean][] = [[2, 3, '♞', true], [4, 3, '♟', false], [5, 3, '♟', true], [1, 4, '♝', false], [3, 4, '♟', false], [6, 4, '♛', true], [0, 2, '♜', true], [5, 2, '♟', true], [7, 2, '♚', true], [2, 5, '♟', false], [6, 5, '♚', false], [4, 5, '♞', false]];
  return (<>
    <Svg>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.14} /><stop offset="0.5" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.35} /></linearGradient></defs>
      <rect x={bx - 58} y={by - 60} width={8 * c + 116} height={8 * c + 120} fill="#2d1f17" /><rect x={bx - 52} y={by - 60} width={8 * c + 104} height={8 * c + 120} fill="#4c3525" /><rect x={bx - 10} y={by - 10} width={8 * c + 20} height={8 * c + 20} fill="#22170f" />
      {Array.from({length: 64}, (_, i) => { const f = i % 8, r = Math.floor(i / 8); return <g key={i}>
        <rect x={bx + f * c} y={by + r * c} width={c} height={c} fill={(f + r) % 2 ? '#5d4330' : '#8d7352'} />
        <rect x={bx + f * c + c / 2 - 26} y={by + r * c + 12} width={52} height={7} rx={3.5} fill="#000" opacity={0.35} /><circle cx={bx + f * c + c / 2} cy={by + r * c + 13} r={5} fill="#c9a45c" />
      </g>; })}
      {Array.from({length: 8}, (_, r) => <Tx key={r} x={bx - 31} y={by + (r + 0.5) * c + 10} s={28} c="#c9a976">{8 - r}</Tx>)}
      <rect x={bx - 10} y={by - 10} width={8 * c + 20} height={8 * c + 20} fill={`url(#${id})`} />
      {old.map(([f, r, g, dark], i) => { const t = S.f - 2 - (r - 2) * 4 - i * 0.6, q = smooth(t / 13); return q >= 1 ? null : <g key={i} transform={`translate(0,${-q * 260}) `} opacity={1 - q * q}>{plate(bx + (f + 0.5) * c, by + r * c + 13, 99, <Tx x={0} y={118} s={116} c={dark ? '#1c1512' : '#8a6a42'} w={400}>{g}</Tx>)}</g>; })}
      {ROWS.map(([t, f0, , r], k) => t.split('').map((ch, i) => ch === ' ' ? null : <g key={k + '.' + i}>{plate(bx + (f0 + i + 0.5) * c, by + r * c + 13, S.f - 14 - k * 18 - i * 2.4, <Tx x={0} y={112} s={96} c={INK} w={800}>{ch}</Tx>)}</g>))}
      {S.on('sub') ? (() => { const t = S.f - S.at('sub', -4), q = clamp01(t / 9), sw = 4.5 * Math.exp(-t / 13) * Math.cos(t / 5); return (
        <g transform={`translate(${bx + 4 * c},${by + 5 * c + 13 - (1 - q) * (1 - q) * 160}) rotate(${sw})`} opacity={Math.min(1, q * 2)}>
          <path d={`M${-1.5 * c},0 L${-1.5 * c},30 M${1.5 * c},0 L${1.5 * c},30`} stroke="#9aa3b5" strokeWidth={4} />
          <rect x={-2 * c + 18} y={34} width={4 * c - 24} height={92} rx={10} fill="#000" opacity={0.35} /><rect x={-2 * c + 12} y={26} width={4 * c - 24} height={92} rx={10} fill="#16181d" stroke={C.blue} strokeWidth={4} />
          <Tx x={0} y={90} s={54} c={C.text} w={700}>asynchronous Rust</Tx>
        </g>); })() : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0101 Working, or waiting
const T1: {x: number; y: number; w: number; t1: number; rows: number; rowH: number; labelW: number} = {x: 100, y: 290, w: 1700, t1: 10, rows: 2, rowH: 200, labelW: 240};
const TICKS = [0.45, 1.5, 2.1, 3.35, 4.1, 5.5, 6.05, 7.9, 8.5, 9.6];
export const S0101: React.FC = () => {
  const S = useS();
  const g = chartGeom(T1);
  const fx = {x: 60, y: 240, w: 1800, h: 600};
  // the lens runs along the download's row while the voice describes it
  const on = S.ease('moment', 14, -4) * (1 - smooth(S.lin('io', 18, 34))), step = (c: string, d = 24) => smooth(S.lin(c, d, -8));
  const lx = lerp(lerp(lerp(g.tx(3), g.tx(4.1), step('moment')), g.tx(4.8), step('none')), g.tx(5.5), step('another')), ly = g.rowY(1), R = 118 * on;
  const fast = S.ease('faster', 24) * (1 - S.lin('download', 12));
  const a = g.tx(6.05) + 4, b = g.tx(7.9) - 4, bk = S.ease('long', 20, 6);
  const chart = (
    <TimeChart {...T1} ticks={1} dp={0} at="export" d={-20} blockH={56} labelS={34} scaleLabel="time"
      rowsInfo={[{name: 'export', color: C.blue, dy: 0}, {name: 'download', color: C.orange, o: S.ease('download', 14)}]}
      spans={[{row: 0, from: 0, to: 9.6, at: 'export', d: 14, dur: S.at('cpu') - S.at('export') - 20}, {row: 1, from: 0, to: 9.8, kind: 'wait', at: 'download', d: 10, dur: 70}]}
      dots={TICKS.map(t => ({row: 1, t, shape: 'tick' as const, at: 'download', d: 12 + Math.round(t * 7)}))} />);
  return (<>
    <H at={0}>Two ways of being slow</H>
    {chart}
    <Svg>
      {R > 1 ? <circle cx={lx} cy={ly} r={R} fill="#171a20" /> : null}
    </Svg>
    {/* under the lens: the same row with its ticks drawn at their real width, a few pixels */}
    {R > 1 ? <Fx {...fx} effects={[magnify({center: [(lx - fx.x) / fx.w, (ly - fx.y) / fx.h], magnification: 500, size: R, scaling: 'soft', blendingMode: 'none'})]}>
      <svg width={fx.w} height={fx.h} viewBox={`${fx.x} ${fx.y} ${fx.w} ${fx.h}`}><rect x={fx.x} y={fx.y} width={fx.w} height={fx.h} fill="#1d2129" /><rect x={g.left} y={ly - 0.5} width={g.len(9.8)} height={1} fill={C.orange} />{TICKS.map(t => <rect key={t} x={g.tx(t) - 2.5} y={ly - 10} width={5} height={20} fill={C.orange} />)}</svg>
    </Fx> : null}
    <Svg>
      {fast > 0 ? <g opacity={fast}><rect x={g.left} y={g.rowY(0) + 42} width={g.len(4.8) * S.ease('faster', 30)} height={26} rx={5} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray="9 7" /><Tx x={g.tx(4.8) + 18} y={g.rowY(0) + 63} s={25} c={C.blue} a="start">with a faster processor</Tx></g> : null}
      {R > 1 ? <g transform={`translate(${lx},${ly})`}>
        <g transform="rotate(38)"><rect x={R + 6} y={-13} width={150 * on} height={26} rx={12} fill="#3a271b" /><rect x={R + 6} y={-13} width={150 * on} height={9} rx={4} fill="#8a6444" /><rect x={R + 2} y={-16} width={22} height={32} rx={4} fill="#c9a45c" /></g>
        <circle r={R + 5} fill="none" stroke="#1d1410" strokeWidth={16} /><circle r={R + 5} fill="none" stroke="#c9a45c" strokeWidth={10} /><path d={`M${-R * 0.72},${-R * 0.72} A${R + 5},${R + 5} 0 0 1 ${R * 0.4},${-R * 0.95}`} fill="none" stroke="#fff2cf" strokeWidth={4} opacity={0.8} />
      </g> : null}
      {bk > 0 ? <g>
        <path d={`M${a},${ly + 34} v22 M${b},${ly + 34} v22`} stroke={C.gold} strokeWidth={4.5} opacity={bk} /><path d={`M${(a + b) / 2 - (b - a) / 2 * bk},${ly + 45} H${(a + b) / 2 + (b - a) / 2 * bk}`} stroke={C.gold} strokeWidth={4.5} />
      </g> : null}
    </Svg>
    <div style={{position: 'absolute', left: 130, top: g.rowY(0) + 34, width: 192, textAlign: 'right'}}>{S.on('cpu') ? <div style={{transform: `scale(${S.sp('cpu')})`, transformOrigin: '100% 50%'}}><Chip color={C.blue} size={24}>CPU-bound</Chip></div> : null}</div>
    <div style={{position: 'absolute', left: 130, top: g.rowY(1) + 34, width: 192, textAlign: 'right'}}>{S.on('io') ? <div style={{transform: `scale(${S.sp('io')})`, transformOrigin: '100% 50%'}}><Chip color={C.orange} size={24}>I/O-bound</Chip></div> : null}</div>
    {S.on('long') ? <Lab x={(a + b) / 2 - 260} y={ly + 62} w={520} center s={28} c={C.gold} o={S.ease('long', 12, 12)}>nothing to do here</Lab> : null}
    {S.on('long') ? <Lab x={g.left} y={850} w={g.right - g.left} center s={38} c={C.text} o={S.ease('long', 12)}>one second{S.on('billions') ? <span style={{color: C.gold, opacity: S.ease('billions', 10)}}> = billions of steps for a processor</span> : null}</Lab> : null}
    <Illus x={1660} y={196} t="for example" o={S.ease('export', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0102 A call that blocks
const HATCH = {x: 48, y: 48, w: 1232, h: 984};
export const S0102: React.FC = () => {
  const S = useS();
  const K = 0.87, TX = 8, TY = 108; // the hall, set below the headline
  const ME = 2;
  const sit = smooth(S.lin('blocking', 34, -30));
  const order = [1, 3, 0, 11, 10, 9, 8, 7, 6, 4, 5]; // who walks in, in order
  const thD = S.at('memory') - S.at('thread') - 40;
  const arrive = (i: number) => { const n = order.indexOf(i); return i === ME ? 1 : clamp01((S.f - S.at('thread', 4 + n * thD / 11)) / 42); };
  const up = (i: number) => i === ME ? 0 : smooth(S.lin('nothing', 14, -10 + ((i * 5) % 12) * 13));
  const door: [number, number] = [1300, 580];
  const hatch = S.on('memory');
  const sqs = HORSE.map(([, , r], i) => { const [x, y] = stand(i, i === 5 || i === 6 ? 128 : 138), n = i === ME ? 0 : order.indexOf(i) + 1, p = smooth(S.lin('memory', 16, n * 5)); return {x, y, r, p}; });
  const path = sqs.filter(q => q.p > 0).map(q => { const w = 78, h = 58, a = q.r * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return 'M' + [[-w, -h], [w, -h], [w, -h + 2 * h * q.p], [-w, -h + 2 * h * q.p]].map(([u, v]) => `${(q.x + u * c - v * s - HATCH.x).toFixed(1)},${(q.y + u * s + v * c - HATCH.y).toFixed(1)}`).join('L') + 'Z'; }).join('');
  const tag = (cue: string, x: number, y: number, tx: number, ty: number, t: string) => { if (!S.on(cue) || S.on('thread', 8)) return null; const p = S.sp(cue) , o = 1 - S.lin('thread', 8); return <g opacity={Math.min(1, p) * o}><path d={`M${x},${y} L${lerp(x, tx, S.ease(cue, 14))},${lerp(y, ty, S.ease(cue, 14))}`} stroke={C.gold} strokeWidth={4} /><circle cx={tx} cy={ty} r={7} fill={C.gold} opacity={S.lin(cue, 6, 10)} /><rect x={x - 165} y={y - 30} width={330} height={60} rx={12} fill="#1b1e25" stroke={C.gold} strokeWidth={3} /><Tx x={x} y={y + 10} s={29} c={C.text}>{t}</Tx></g>; };
  return (<>
    <H at={0}>A call that blocks</H>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${TX}px,${TY}px) scale(${K})`, transformOrigin: '0 0'}}>
      <Svg><Floor x={70} y={140} w={1190} h={870} door={[500, 660]} /></Svg>
      {hatch ? <div style={{position: 'absolute', left: HATCH.x, top: HATCH.y, width: HATCH.w, height: HATCH.h, clipPath: `path('${path || 'M0,0Z'}')`}}>
        <Fx x={0} y={0} w={HATCH.w} h={HATCH.h} effects={[pattern({scale: 0.0195, cropRight: 0, wrap: true})]}>
          <svg width={HATCH.w} height={HATCH.h}><rect width={HATCH.w} height={HATCH.h} fill="#3f3a52" /><path d={`M${-HATCH.w * 0.2},${HATCH.h * 0.2} L${HATCH.w * 0.2},${-HATCH.h * 0.2} M${-HATCH.w * 0.2},${HATCH.h * 1.2} L${HATCH.w * 1.2},${-HATCH.h * 0.2} M${HATCH.w * 0.8},${HATCH.h * 1.2} L${HATCH.w * 1.2},${HATCH.h * 0.8}`} stroke={C.violet} strokeWidth={210} /></svg>
        </Fx>
      </div> : null}
      <Svg>
        {sqs.map((q, i) => q.p > 0 ? <rect key={i} x={-78} y={-58} width={156} height={116 * q.p} fill="none" stroke={C.violet} strokeWidth={3} transform={`translate(${q.x},${q.y}) rotate(${q.r})`} /> : null)}
        {HORSE.map(([x, y, r], i) => { const [sx, sy] = seat(i); const u = up(i), mv = i === ME ? 0 : Math.sin(Math.PI * S.lin('nothing', 18, -22 + ((i * 5) % 12) * 13)); return <g key={i}>
          <PersonTop x={sx} y={sy} rot={r + 180} s={0.92} color={OPPC[i]} hair={HAIRS[i]} chair think={(1 - u) * (1 - mv) * (0.4 + 0.6 * rnd('t' + i))} reach={mv} up={u} /><TableTop x={x} y={y} rot={r} s={0.94} seed={'b' + i} mine={1} theirs={i === ME ? 0 : S.lin('nothing', 10, -14 + ((i * 5) % 12) * 13)} /></g>; })}
        {/* the player sits down; later one more per board */}
        {HORSE.map(([, , r], i) => { const q = i === ME ? sit : arrive(i); if (i !== ME && q <= 0) return null; const [ex, ey] = stand(i, i === 5 || i === 6 ? 116 : 124), from = i === ME ? [900, 560] : door; const e = i === ME ? smooth(q) : 1 - Math.pow(1 - q, 1.7), x = lerp(from[0], ex, e), y = lerp(from[1], ey, e) ; const dir = Math.atan2(ex - from[0], -(ey - from[1])) * 180 / Math.PI; let d = ((r - dir) % 360 + 540) % 360 - 180; d *= smooth((q - 0.72) / 0.28);
          return <PersonTop key={i} x={x} y={y} rot={dir + d} s={1} color={PLAYER} hair={i === ME ? PLHAIR : HAIRS[(i * 7 + 3) % 12]} chair={q >= 0.96} walk={q < 0.96 ? S.f * 0.5 + i : undefined} think={q >= 1 ? (i === ME ? S.ease('blocking', 20, 6) : 0.5 + 0.5 * rnd('q' + i)) : 0} />; })}
        {tag('own', 560, 530, 276, 492, 'a second download')}{tag('button', 700, 640, 808, 764, 'a button to redraw')}
      </Svg>
    </div>
    {S.on('blocking') ? <div style={{position: 'absolute', left: 1200, top: 330, width: 620, opacity: S.ease('blocking', 14)}}><T s={54} w={800} c={C.gold}>blocking</T><T s={34} w={600} style={{marginTop: 10}}>the call returns when<br />the data is there</T></div> : null}
    {S.on('thread') ? <div style={{position: 'absolute', left: 1200, top: 570, width: 620, opacity: S.ease('thread', 14)}}><T s={42} w={800}>one thread per download</T></div> : null}
    {S.on('memory') ? <div style={{position: 'absolute', left: 1200, top: 660, width: 620, display: 'flex', alignItems: 'center', gap: 22, opacity: S.ease('memory', 14)}}><svg width={74} height={54}><rect x={2} y={2} width={70} height={50} fill="#3f3a52" stroke={C.violet} strokeWidth={3} /><path d="M4,30 L30,4 M4,50 L50,4 M22,50 L68,6 M44,50 L70,26" stroke={C.violet} strokeWidth={6} /></svg><T s={32} w={600} c={C.violet}>memory set aside for each one</T></div> : null}
    {S.on('even') ? <div style={{position: 'absolute', left: 1200, top: 740, width: 620, opacity: S.ease('even', 12)}}><T s={32} w={600} c={C.dim}>even while it only waits</T></div> : null}
  </>);
};

// ------------------------------------------------------------------ S0103 Say where you might wait
export const S0103: React.FC = () => {
  const S = useS();
  const press = S.lin('mark', 5, 0), t = S.f / 30, tm = S.at('mark', 4) / 30;
  const A = Math.min(t, tm) * 0.55, B = Math.max(0, t - tm) * 0.55;
  const hy = S.on('mark', -26) ? lerp(-190, 0, smooth(S.lin('mark', 24, -24))) : -190, lift = -150 * smooth(S.lin('mark', 22, 26));
  const cx = 110, cy = 430, bx = cx + 160 * 1.05, btn = cy + (52 - 34 + 24 * press) * 1.05;
  const ho = S.lin('mark', 8, -26) * (1 - S.lin('mark', 14, 36));
  // the code: greeked lines, two of them with a button at the end
  const L: [number, number, string][] = [[0, 360, C.violet], [40, 420, C.text], [40, 520, C.blue], [40, 330, C.text], [40, 460, C.text], [40, 480, C.blue], [40, 300, C.text], [0, 60, C.violet]];
  const PA = [2, 5], open = [S.lin('gaps', 16, -6), S.lin('gaps', 16, 6)].map(smooth);
  const X = 960, Y = 320, dy = 50;
  const yOf = (i: number) => Y + i * dy + (i > 2 ? open[0] * 60 : 0) + (i > 5 ? open[1] * 60 : 0);
  const codeO = S.ease('order', 14), talk = 1 - S.lin('order', 10, -6);
  const cardH = 8 * dy + (open[0] + open[1]) * 60 + 56;
  return (<>
    <H at={0}>Say where you might wait</H>
    <Svg>
      <path d="M-60,812 H900 V1140 H-60 Z" fill="none" />
      <ChessClock x={cx} y={cy} s={1.05} tilt={1 - press} a={A + 8} b={B + 8} runA={1 - press} runB={press} />
      {ho > 0 ? <PressHand x={bx - (hy + lift) * -0.5} y={btn + (hy + lift) * 0.5} s={1.02} o={ho} flip rot={-44} /> : null}
      <Tx x={cx + 168} y={890} s={30} c={press ? C.dim : C.blue}>{press ? 'paused' : 'my time runs'}</Tx>
      <Tx x={cx + 483} y={890} s={30} c={press ? C.orange : C.dim}>{press ? 'their time runs' : 'paused'}</Tx>
      {/* the call that doesn't block */}
      {talk > 0 && S.on('doesnt') ? <g opacity={talk}>
        <g opacity={S.ease('doesnt', 10)}><rect x={980} y={360} width={360} height={70} rx={12} fill="#1b1e25" stroke={C.blue} strokeWidth={3} /><rect x={1004} y={388} width={110} height={14} rx={7} fill={C.violet} /><rect x={1126} y={388} width={170} height={14} rx={7} fill={C.blue} /></g>
        {(() => { const p = smooth(S.lin('doesnt', 18, 8)), q = smooth(S.lin('doesnt', 16, 30)); return <>
          <path d={`M1352,395 H${lerp(1352, 1560, p)}`} stroke={C.blue} strokeWidth={5} strokeDasharray="3 12" strokeLinecap="round" /><rect x={1580} y={330} width={180} height={130} rx={14} fill="#262b35" stroke={C.slate} strokeWidth={3} /><Tx x={1670} y={388} s={26} c={C.dim}>network</Tx><Tx x={1670} y={422} s={26} c={C.dim}>or file</Tx>
          {q > 0 ? <g transform={`translate(${lerp(1560, 1160, q)},${510})`} opacity={Math.min(1, q * 2)}><rect x={-150} y={-36} width={300} height={72} rx={36} fill={rgba(C.gold, 0.14)} stroke={C.gold} strokeWidth={3} /><Tx x={0} y={11} s={32} c={C.gold}>not ready yet</Tx></g> : null}</>; })()}
        {S.on('else') ? <g><rect x={980} y={610} width={700 * S.ease('else', 40)} height={56} rx={10} fill={C.orange} /><Tx x={1010} y={648} s={28} c={C.bg} a="start" o={S.lin('else', 8, 14)}>something else</Tx></g> : null}
      </g> : null}
      {codeO > 0 ? <g opacity={codeO}>
        <rect x={X - 40} y={Y - 34} width={880} height={cardH} rx={18} fill="#1b1e25" stroke={rgba(C.violet, 0.5)} strokeWidth={2.5} /><rect x={X - 40} y={Y - 34} width={880} height={6} rx={3} fill={C.violet} />
        {L.map(([ind, w, c], i) => { const q = S.ease('order', 12, i * 4); return <rect key={i} x={X + ind} y={yOf(i)} width={w * q} height={18} rx={9} fill={c} opacity={0.75} />; })}
        {PA.map((i, k) => { const p = S.on('mark', 6 + k * 10) ? S.sp('mark', 6 + k * 10) : 0; const x = X + L[i][0] + L[i][1] + 46, y = yOf(i) + 9; return p > 0 ? <g key={k} transform={`translate(${x},${y}) scale(${p})`}><rect x={-7} y={-6} width={14} height={18} fill="#8b92a3" /><rect x={-26} y={-16} width={52} height={17} rx={8} fill="#c9a45c" /><rect x={-22} y={-14} width={44} height={5} rx={2.5} fill="#f4dfa8" /><rect x={-32} y={8} width={64} height={12} rx={3} fill="#6b4630" /></g> : null; })}
        {PA.map((i, k) => { const q = S.lin('gaps', 18, 2 + k * 8); return open[k] > 0 ? <g key={k}><rect x={X - 32} y={yOf(i) + 38} width={864 * smooth(q)} height={36} rx={8} fill={C.orange} /></g> : null; })}
      </g> : null}
    </Svg>
    {codeO > 0 ? <Illus x={1650} y={236} o={codeO} /> : null}
    {S.on('mark') ? <Lab x={920} y={916} s={30} c={C.text} o={S.ease('mark', 12)}>you mark where the code may pause</Lab> : null}
    {S.on('runtime') ? <Lab x={920} y={958} s={30} c={C.orange} o={S.ease('runtime', 12)}>a runtime decides what runs meanwhile</Lab> : null}
  </>);
};
