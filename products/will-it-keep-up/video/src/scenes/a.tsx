// Cold open and buttons (S0001, S0101 to S0104).
import React from 'react';
import {burlap} from '@remotion/effects/burlap';
import {C, FONT, H, Ring, Svg, rgba, rnd, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {M} from '../palette';
import {V} from '../values';
import {Mill, view, CX} from '../mill';
import {ChipBox, Diode, Fray, Head, KK, Key, Lab, Lines, MillPlan, P2, Plank, SS, Slip, Term, Thread, Tick, Tx, clamp01, crv, ez, hang, io, lerp, lin, mix, pulse, shade, since, win} from '../motifs';

// ================================================================ S0001 It all worked yesterday
/** the snapped thread lying as a question mark: the hook, and a little coil for its dot (also in S0802) */
export const QM: P2[] = [[-46, -58], [-36, -92], [2, -110], [42, -94], [54, -56], [34, -22], [8, 2], [3, 38]];
export const QCoil: React.FC<{x: number; y: number; p?: number; w?: number; s?: number}> = ({x, y, p = 1, w = 11, s = 1}) => <Thread d={crv(Array.from({length: 15}, (_, i) => { const a = i * 0.9, r = (2 + i * 0.85) * s; return [x + Math.cos(a) * r, y + Math.sin(a) * r] as P2; }))} w={w} p={p} shadow={false} />;
export const S0001: React.FC = () => {
  const S = useS();
  const k = 0.463, up = io(S, 'snap', 34, 0);
  // the mill sits in the middle of the frame, then moves up to make room for the title
  const ty = lerp(230, 66, up) - 40 * k, fy = lerp(164, 0, up);
  const sc = (x: number, y: number): P2 => [960 + (x - 1900) * k, ty + y * k];
  const all = ez(S, 'all', 14), dead = ez(S, 'snap', 14, 6);
  const solo = (a: KK, b: KK) => win(S, a, b, 8, 4, -8);
  const each = [solo('t0', 'b2'), solo('b2', 'b3'), solo('b3', 'b4'), solo('b4', 'all')];
  const on = (i: number) => Math.max(each[i], all * (1 - dead));
  const mid = all * (1 - dead) * 0.8;
  const st = S.on('st') && !S.on('snap') ? Math.sin(since(S, 'st') * 0.55) : 0;
  const strung = ez(S, 'all', 24, 6);
  const broke = S.on('snap', 2);
  // the thread that links the four machines: slack here, tight there
  const A = sc(350, 760), B = sc(640, 760), D = sc(2370, 640), E0 = sc(2640, 470), F0 = sc(3600, 470), G0 = sc(3400, 660), B2 = sc(880, 760);
  const snapAt = (u: number): P2 => [lerp(B2[0], D[0], u), lerp(B2[1], D[1], u)];
  const p1 = snapAt(0.3), p2 = snapAt(0.86);
  const fall = io(S, 'snap', 34, 4), q: P2 = [1532, 862];
  const N = QM.length;
  const loose: P2[] = QM.map(([x, y], i) => {
    const u = i / (N - 1), from: P2 = [lerp(p1[0], p2[0], u), lerp(p1[1], p2[1], u)];
    const w = Math.sin(fall * Math.PI) * 60 * Math.sin(u * 7 + fall * 5);
    return [lerp(from[0], q[0] + x * 1.12, fall) + w, lerp(from[1], q[1] + y * 1.12, fall) - Math.sin(fall * Math.PI) * 30 + w * 0.3];
  });
  const droop = ez(S, 'snap', 18, 2);
  const marks: [string, number, number][] = [['buttons', CX.buttons, 0], ['screen', CX.screen, 1], ['storage', 2760, 2], ['sensor', CX.sensor, 3]];
  const cues = ['t0', 'b2', 'b3', 'b4'];
  return <>
    <Svg>
      <g transform={`translate(${960 - 1900 * k},${ty}) scale(${k})`}>
        <Mill t={S.f} lever={ez(S, 'all', 12)} on={{buttons: on(0), screen: on(1), store: on(2), sensor: on(3), comb: mid, spin: mid, gate: mid}} shelf={4 * ez(S, 'b3', 40, 4)} shown={S.on('b2') ? 1 : 0} press={S.on('t0', 8) && !S.on('b2') ? [5, 0, 10, 3][Math.floor(S.f / 8) % 4] : -1} dark={0.25} />
      </g>
      {strung > 0 && !broke ? <g>
        <Thread d={hang(...A, ...B, 26 + 22 * st)} p={strung} w={9} flow={S.f * 2} />
        <Thread d={hang(...B2, ...D, 6 - 6 * Math.abs(st))} p={strung} w={9 - 2 * Math.abs(st)} flow={S.f * (2 + 2 * st)} c={mix(M.gold, M.red, 0.45 * Math.max(0, st))} />
        <Thread d={hang(...D, ...E0, 34 - 26 * st)} p={strung} w={9} flow={S.f * 2} />
        <Thread d={hang(...F0, ...G0, 10 + 30 * st)} p={strung} w={9} flow={S.f * 2} />
      </g> : null}
      {broke ? <g>
        <Thread d={hang(...A, ...B, 40)} w={9} />
        <Thread d={crv([B2, [lerp(p1[0], B2[0] + 60, droop), lerp(p1[1], B2[1] + 40, droop)], [lerp(p1[0], B2[0] + 72, droop), lerp(p1[1], B2[1] + 170, droop)]])} w={9} />
        <Thread d={crv([D, [lerp(p2[0], D[0] - 34, droop), lerp(p2[1], D[1] + 50, droop)], [lerp(p2[0], D[0] - 40, droop), lerp(p2[1], D[1] + 190, droop)]])} w={9} />
        <Fray x={lerp(p1[0], B2[0] + 72, droop)} y={lerp(p1[1], B2[1] + 170, droop)} a={lerp(0, 85, droop)} /><Fray x={lerp(p2[0], D[0] - 40, droop)} y={lerp(p2[1], D[1] + 190, droop)} a={lerp(180, 95, droop)} />
        <Thread d={hang(...D, ...E0, 44)} w={9} /><Thread d={hang(...F0, ...G0, 46)} w={9} />
        {fall < 0.25 ? <g opacity={1 - fall * 4}>{Array.from({length: 9}, (_, i) => { const a = i * 0.7, r = 20 + 130 * fall * 4; return <line key={i} x1={p1[0] + Math.cos(a) * r * 0.5} y1={p1[1] + Math.sin(a) * r * 0.5} x2={p1[0] + Math.cos(a) * r} y2={p1[1] + Math.sin(a) * r} stroke={M.goldHi} strokeWidth={5} strokeLinecap="round" />; })}</g> : null}
        <Thread d={crv(loose)} w={lerp(9, 19, fall)} />
        <QCoil x={q[0] + 4} y={q[1] + 82} p={ez(S, 'snap', 16, 34)} w={11} />
      </g> : null}
      <path d={`M ${sc(2712, 0)[0]} ${642 + fy} V ${ty + 575 * k}`} stroke={C.dim} strokeWidth={3} strokeDasharray="3 9" strokeLinecap="round" opacity={0.8} />
      {marks.map(([t, x, i]) => { const p = sc(x, 0)[0]; return <g key={t}>
        <Tx x={p - 18} y={676 + fy} s={34} c={S.on(cues[i]) ? C.text : rgba(C.dim, 0.6)}>{t}</Tx>
        <Tick x={p + t.length * 9.4 + 22} y={666 + fy} s={32} p={ez(S, cues[i], 12, 14)} />
      </g>; })}
      {S.on('all') ? <Tx x={sc(1720, 0)[0]} y={676 + fy} s={34} c={mix(C.gold, C.red, dead)} o={ez(S, 'all', 12)}>together ?</Tx> : null}
    </Svg>
    <Illus x={1660} y={lerp(176, 18, up)} />
    {S.on('q') ? <div style={{position: 'absolute', right: 1920 - 1452, top: 772, fontFamily: FONT, fontWeight: 800, fontSize: 164, lineHeight: 1, letterSpacing: -3, whiteSpace: 'pre', color: C.text, opacity: ez(S, 'q', 16), transform: `translateY(${(1 - ez(S, 'q', 20)) * 30}px)`}}>Will It Keep Up</div> : null}
  </>;
};

// ================================================================ S0101 One wire each is too many
const GX = [430, 630, 830], GY = [330, 480, 630, 780];
export const S0101: React.FC = () => {
  const S = useS();
  const chip = {x: 1290, y: 470, w: 230, h: 300};
  const tug = io(S, 'pull', 18, 0), line = ez(S, 'pull', 26, 12);
  const keys = V.matrix.keys.flatMap((row, r) => [...row].map((k, c) => ({k, r, c, i: r * 3 + c})));
  const pos = (i: number, r: number, c: number): P2 => {
    const a: P2 = [240 + c * 270 + (rnd('bx' + i) - 0.5) * 150, 330 + r * 160 + (rnd('by' + i) - 0.5) * 90];
    return [lerp(a[0], GX[c], line), lerp(a[1], GY[r], line)];
  };
  const wire = (i: number, p: P2): P2[] => {
    const g = (s: string, a: number, b: number) => lerp(a, b, rnd(s + i));
    return [p, [g('a', 900, 1150), g('b', 260, 900)], [g('c', 1190, 1640), g('d', 380, 860)], [g('e', 1180, 1600), g('f', 430, 800)], [g('g', 1230, 1620), g('h', 460, 800)], [g('j', 1260, 1500), g('k', 500, 760)], [chip.x - 12, chip.y + (i + 0.5) * chip.h / 12]];
  };
  return <>
    <H>One wire each is too many</H>
    <Term x={1240} y={376} at="pull" d={30} word="key matrix" def="a grid, a button at each crossing" />
    <Svg>
      <ChipBox {...chip} pins={4} />
      {/* four rows across, three columns down */}
      {GY.map((y, r) => <Thread key={'r' + r} d={`M 320 ${y} L 1000 ${y} Q 1060 ${y} 1100 ${lerp(y, chip.y + (r + 0.5) * chip.h / 4, 0.5)} Q 1150 ${chip.y + (r + 0.5) * chip.h / 4} 1200 ${chip.y + (r + 0.5) * chip.h / 4} H ${chip.x - 14}`} w={12} p={ez(S, 'r4', 16, r * 4)} />)}
      {GX.map((x, c) => <Thread key={'c' + c} d={`M ${x} 250 V ${890 + (2 - c) * 30} Q ${x} ${910 + (2 - c) * 30} ${x + 24} ${910 + (2 - c) * 30} H ${1340 + c * 60} Q ${1360 + c * 60} ${910 + (2 - c) * 30} ${1360 + c * 60} ${890 + (2 - c) * 30} V ${chip.y + chip.h}`} w={12} c="#c9b58a" p={ez(S, 'c3', 22, c * 5)} />)}
      {tug < 1 && S.on('one') ? <g transform={`translate(${tug * 1100},${-tug * 60})`} opacity={1 - clamp01(tug * 1.6 - 0.6)}>
        {keys.map(({i, r, c}) => { const p0: P2 = [240 + c * 270 + (rnd('bx' + i) - 0.5) * 150, 330 + r * 160 + (rnd('by' + i) - 0.5) * 90]; const p = i === 0 ? ez(S, 'one', 20) : ez(S, 'tw', 26, i * 2); return <Thread key={i} d={crv(wire(i, p0))} w={10} p={p} c={i % 3 === 1 ? '#c99539' : i % 3 === 2 ? '#e0b45c' : M.gold} />; })}
      </g> : null}
      {keys.map(({k, r, c, i}) => { const [x, y] = pos(i, r, c); return <Key key={k} x={x} y={y} r={50} t={k} c={S.on('sev') ? M.linen : M.linen} />; })}
    </Svg>
    <Slip x={1240} y={236} w={580} at="tw" s={30} lines={[{t: `${V.matrix.n} keys: ${V.matrix.n} wires`, at: 'tw', d: 6, strike: 'sev'}, {t: `3 × 4 grid: 3 + 4 = ${V.matrix.wires} wires`, at: 'r4', d: 16, big: true}]} />
    <Illus x={1640} y={170} />
    <MillPlan lit="buttons" />
  </>;
};

// ================================================================ S0102 Scan the rows
const Shuttle: React.FC<{x: number; y: number; flip?: boolean; s?: number}> = ({x, y, flip, s = 1}) => <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}><path d="M -92 0 Q -50 -32 0 -32 Q 50 -32 92 0 Q 50 32 0 32 Q -50 32 -92 0 Z" fill={M.woodHi} stroke={M.woodLo} strokeWidth={5} /><rect x={-42} y={-15} width={84} height={30} rx={12} fill={M.woodLo} /><rect x={-34} y={-10} width={68} height={20} rx={8} fill={M.gold} /><path d="M -22 -10 v 20 M -8 -10 v 20 M 6 -10 v 20 M 20 -10 v 20" stroke={M.goldLo} strokeWidth={3} /></g>;
export {Shuttle};
export const S0102: React.FC = () => {
  const S = useS();
  const X = [330, 600, 870], Y = [340, 490, 640, 790], px = 130, py = 250, pw = 960, ph = 720;
  const [hr, hc] = V.matrix.hit;
  // which row is low: row 2 (the 6's row), then row 3, then round and round while polling
  const polling = S.on('poll');
  const pr = polling ? Math.floor(since(S, 'poll') / 7) % 4 : -1;
  const low = (r: number) => polling ? (pr === r ? 1 : 0) : r === hr ? ez(S, 'low', 26) * (1 - ez(S, 'go', 10)) : r === 2 ? ez(S, 'nx', 26) * (1 - ez(S, 'meet', 10)) : 0;
  const press = ez(S, 'press', 8);
  const colLow = (c: number) => polling ? (V.matrix.scan[pr].includes(c) ? 1 : 0) : c === hc ? press * low(hr) : 0;
  const reading = !polling && S.on('look');
  const dark = '#3a3f4c';
  const sh = S.on('nx') ? {y: Y[2], x: lerp(1000, 180, io(S, 'nx', 30)), flip: true} : {y: Y[hr], x: lerp(180, 1000, io(S, 'low', 30)), flip: false};
  const amt = 0.75 * (1 - lin(S, 'press', 20));
  const fx = amt > 0.01 ? [burlap({amount: amt, size: 9, roughness: 0.7, color: '#15110c'})] : [];
  const litStitch = Math.max(polling && pr === hr ? 1 : 0, ez(S, 'press', 10, 4) * (1 - ez(S, 'go', 10)), win(S, 'meet', 'poll', 10));
  return <>
    <H>Scan the rows</H>
    <Fx x={px} y={py} w={pw} h={ph} effects={fx}>
      <svg width={pw} height={ph} viewBox={`${px} ${py} ${pw} ${ph}`}>
        <rect x={px} y={py} width={pw} height={ph} fill="#3b3529" />
        {X.map((x, c) => <g key={c}><rect x={x - 34} y={py} width={68} height={ph} fill={mix('#c9b58a', dark, colLow(c))} /><path d={`M ${x - 20} ${py} V ${py + ph} M ${x + 4} ${py} V ${py + ph} M ${x + 24} ${py} V ${py + ph}`} stroke="rgba(0,0,0,0.18)" strokeWidth={3} /></g>)}
        {Y.map((y, r) => <g key={r}><rect x={px} y={y - 34} width={pw} height={68} fill={mix(M.gold, dark, low(r) > 0 && !polling ? 1 : low(r))} clipPath={undefined} opacity={1} />
          {!polling && low(r) < 1 && low(r) > 0 ? <rect x={r === 2 ? px : lerp(px, px + pw, low(r))} y={y - 34} width={r === 2 ? pw * (1 - low(r)) : pw * (1 - low(r))} height={68} fill={M.gold} /> : null}
          <path d={`M ${px} ${y - 18} H ${px + pw} M ${px} ${y + 4} H ${px + pw} M ${px} ${y + 22} H ${px + pw}`} stroke="rgba(0,0,0,0.18)" strokeWidth={3} />
          {/* over and under: columns pass over the rows at every other crossing */}
          {X.map((x, c) => (r + c) % 2 ? <rect key={c} x={x - 34} y={y - 40} width={68} height={80} fill={mix('#c9b58a', dark, colLow(c))} /> : null)}</g>)}
      </svg>
    </Fx>
    <Svg>
      <rect x={px} y={py} width={pw} height={ph} fill="none" stroke={M.woodLo} strokeWidth={14} rx={4} /><rect x={px} y={py} width={pw} height={ph} fill="none" stroke={M.wood} strokeWidth={7} rx={4} />
      {Y.map((y, r) => X.map((x, c) => { const hot = r === hr && c === hc; return <Key key={`${r}${c}`} x={x} y={y} r={44} t={V.matrix.keys[r][c]} down={hot ? press : 0} c={hot ? mix(M.linen, M.goldHi, litStitch) : M.linen} />; }))}
      {litStitch > 0 ? <rect x={X[hc] - 62} y={Y[hr] - 62} width={124} height={124} rx={16} fill="none" stroke={M.goldHi} strokeWidth={8} opacity={litStitch} /> : null}
      {S.on('low') && !polling && !(S.on('meet')) ? <Shuttle {...sh} /> : null}
      {polling ? <Shuttle x={px + pw - 60} y={Y[pr]} s={0.8} /> : null}
      {/* the column readouts */}
      {X.map((x, c) => { const on = reading || polling || S.on('hi'); if (!on) return null; const v = colLow(c) > 0.5; return <g key={c} opacity={S.on('look') ? 1 : ez(S, 'hi', 12, c * 4)}><rect x={x - 52} y={926} width={104} height={44} rx={10} fill={v ? M.ironDk : M.linen} stroke={v ? M.goldHi : M.woodLo} strokeWidth={4} /><Tx x={x} y={958} s={28} c={v ? M.goldHi : M.ink}>{v ? 'low' : 'high'}</Tx></g>; })}
    </Svg>
    <Lines x={1170} y={262} w={680} s={34} items={[{at: 'low', t: '1. pull one row low'}, {at: 'look', t: '2. read the columns'}, {at: 'go', t: '3. let it go'}, {at: 'nx', t: '4. next row'}]} />
    {S.on('meet') ? <Slip x={1170} y={620} w={600} at="meet" s={34} lines={[{t: `row ${hr + 1}, column ${hc + 1} → ${V.matrix.hitKey}`, at: 'meet', d: 4, big: true}]} /> : null}
    <Term x={1170} y={730} at="poll" word="polling" def="go round and look, again and again" w={560} />
    <MillPlan lit="buttons" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0103 Pause: how few wires?
export const Peg: React.FC<{x: number; y: number; n: number; lit?: number; r?: number}> = ({x, y, n, lit = 0, r = 44}) => <g><ellipse cx={x + 6} cy={y + 12} rx={r * 1.1} ry={r} fill="rgba(0,0,0,0.4)" /><circle cx={x} cy={y} r={r} fill={mix(M.wood, M.goldHi, lit * 0.8)} stroke={M.woodLo} strokeWidth={6} /><circle cx={x} cy={y} r={r * 0.68} fill="none" stroke={M.woodLo} strokeWidth={2.5} opacity={0.6} /><circle cx={x} cy={y} r={r * 0.4} fill="none" stroke={M.woodLo} strokeWidth={2} opacity={0.5} /><text x={x} y={y + 14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={lit > 0.5 ? M.ink : M.linen}>{n}</text></g>;
/** A thread tied from one peg to another, bowed to its own side, with a button and its diode on the way. */
export const Tie: React.FC<{a: P2; b: P2; p: number; bow?: number; c?: string; key_?: boolean; lamp?: number; r?: number; ds?: number; w?: number; at?: number}> = ({a, b, p, bow = 46, c = M.gold, key_ = true, lamp = 0, r = 22, ds = 13, w = 10, at = 0.36}) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, ux = dx / L, uy = dy / L;
  const s: P2 = [a[0] + ux * 46 + nx * bow * 0.3, a[1] + uy * 46 + ny * bow * 0.3], e: P2 = [b[0] - ux * 50 + nx * bow * 0.3, b[1] - uy * 50 + ny * bow * 0.3];
  const m: P2 = [(a[0] + b[0]) / 2 + nx * bow, (a[1] + b[1]) / 2 + ny * bow];
  const ctrl: P2 = [2 * m[0] - (s[0] + e[0]) / 2, 2 * m[1] - (s[1] + e[1]) / 2];
  const at2 = (t: number): P2 => [(1 - t) ** 2 * s[0] + 2 * t * (1 - t) * ctrl[0] + t * t * e[0], (1 - t) ** 2 * s[1] + 2 * t * (1 - t) * ctrl[1] + t * t * e[1]];
  const ang = (t: number) => Math.atan2(2 * (1 - t) * (ctrl[1] - s[1]) + 2 * t * (e[1] - ctrl[1]), 2 * (1 - t) * (ctrl[0] - s[0]) + 2 * t * (e[0] - ctrl[0])) * 180 / Math.PI;
  const K = at2(at), Dd = at2(at + 0.27);
  return <g><Thread d={`M ${s[0]} ${s[1]} Q ${ctrl[0]} ${ctrl[1]} ${e[0]} ${e[1]}`} w={w} c={c} p={p} />
    {key_ && p > at ? <g>{lamp > 0 ? <circle cx={K[0]} cy={K[1]} r={r * 2.2} fill={rgba(M.lamp, 0.35 * lamp)} /> : null}<Key x={K[0]} y={K[1]} r={r} c={lamp > 0 ? mix(M.linen, M.lamp, lamp) : M.linen} /></g> : null}
    {p > at + 0.27 ? <Diode x={Dd[0]} y={Dd[1]} a={ang(at + 0.27)} s={ds} /> : null}
    {p >= 0.98 ? <Head x={e[0]} y={e[1]} a={ang(0.98)} c={shade(c, 0.2)} s={15} /> : null}</g>;
};
export const PEGS: P2[] = [[290, 340], [810, 340], [810, 850], [290, 850]];
export const S0103: React.FC = () => {
  const S = useS();
  const turn = S.on('dr') && !S.on('p1') ? Math.floor(since(S, 'dr') / 22) % 4 : -1;
  const mini = (i: number, cue: KK, name: string, art: React.ReactNode) => { const p = ez(S, cue, 14); return p <= 0 ? null : <g key={i} opacity={p} transform={`translate(${1080 + i * 250},${250 + (1 - p) * 20})`}><rect x={0} y={0} width={226} height={176} rx={14} fill={C.panel} stroke={C.line} strokeWidth={3} />{art}<Tx x={113} y={156} s={30}>{name}</Tx></g>; };
  return <>
    <H>How few wires?</H>
    <Svg>
      <Plank x={190} y={240} w={720} h={720} c="#59402c" rx={12} />
      {mini(0, 'd1', 'drive', <g><circle cx={54} cy={66} r={24} fill={M.wood} stroke={M.woodLo} strokeWidth={4} /><Thread d="M 80 66 H 170" w={10} /><Head x={180} y={66} a={0} s={17} /></g>)}
      {mini(1, 'd2', 'listen', <g><circle cx={54} cy={66} r={24} fill={M.wood} stroke={M.woodLo} strokeWidth={4} /><Thread d="M 80 66 H 190" w={10} c="#c9b58a" /><path d="M 104 34 a 36 36 0 0 1 0 64 M 124 22 a 52 52 0 0 1 0 88" stroke={C.teal} strokeWidth={5} fill="none" /></g>)}
      {mini(2, 'd3', 'let go', <g><circle cx={54} cy={66} r={24} fill={M.wood} stroke={M.woodLo} strokeWidth={4} /><Thread d="M 116 50 C 130 80, 150 60, 160 84 S 186 106, 196 92" w={10} c={M.grey} /><Fray x={116} y={50} a={-120} c={M.grey} w={8} /></g>)}
      {!S.on('four') ? <g>
        <Peg x={330} y={600} n={1} r={84} lit={S.on('d1') && !S.on('d2') ? 1 : 0} />
        <Thread d={S.on('d3') ? `M ${lerp(430, 520, ez(S, 'd3', 16))} ${lerp(600, 560, ez(S, 'd3', 16))} C 560 ${600 + 110 * ez(S, 'd3', 16)}, 660 ${600 - 60 * ez(S, 'd3', 16)}, 820 ${600 + 130 * ez(S, 'd3', 20)}` : 'M 430 600 C 560 600, 660 600, 820 600'} w={22} c={S.on('d3') ? M.grey : S.on('d2') ? '#c9b58a' : M.gold} flow={S.on('d1') && !S.on('d2') ? since(S, 'd1') * 4 : 0} />
        {S.on('d1') && !S.on('d2') ? [0, 1, 2].map(i => <Head key={i} x={470 + ((since(S, 'd1') * 5 + i * 120) % 360)} y={600} a={0} s={30} c={M.goldHi} />) : null}
        {S.on('d2') && !S.on('d3') ? [0, 1, 2].map(i => <path key={i} d={`M ${470 + i * 46} ${500 - i * 16} a ${100 + i * 16} ${100 + i * 16} 0 0 1 0 ${200 + i * 32}`} fill="none" stroke={C.teal} strokeWidth={9} strokeLinecap="round" opacity={clamp01(since(S, 'd2') / 10 - (2 - i) * 0.6)} />) : null}
      </g> : null}
      {S.on('p1') ? <Tie a={PEGS[0]} b={PEGS[1]} p={ez(S, 'p1', 22)} /> : null}
      {S.on('p2') ? <Tie a={PEGS[1]} b={PEGS[0]} p={ez(S, 'p2', 22)} /> : null}
      {turn >= 0 ? PEGS.map((p, i) => i === turn ? null : <g key={i}><Thread d={`M ${lerp(PEGS[turn][0], p[0], 0.16)} ${lerp(PEGS[turn][1], p[1], 0.16)} L ${lerp(PEGS[turn][0], p[0], 0.4)} ${lerp(PEGS[turn][1], p[1], 0.4)}`} w={8} /><Head x={lerp(PEGS[turn][0], p[0], 0.43)} y={lerp(PEGS[turn][1], p[1], 0.43)} a={Math.atan2(p[1] - PEGS[turn][1], p[0] - PEGS[turn][0]) * 180 / Math.PI} s={16} /><circle cx={p[0]} cy={p[1]} r={62} fill="none" stroke={C.teal} strokeWidth={5} strokeDasharray="14 10" /></g>) : null}
      {PEGS.map(([x, y], i) => S.on('four') ? <g key={i} opacity={ez(S, 'four', 12, i * 4)}><Peg x={x} y={y} n={i + 1} lit={turn === i ? 1 : 0} r={50} /></g> : null)}
    </Svg>
    <Lab x={1080} y={470} s={38} wt={700} o={ez(S, 'four', 14)}>{'4 wires, each one able to\ndrive, read, or let go'}</Lab>
    <Lab x={1080} y={590} w={740} s={34} wt={600} c={C.gold} o={ez(S, 'p2', 14, 30)}>How many buttons can they tell apart?</Lab>
    <Ring x={1330} y={790} r={84} />
    <MillPlan lit="buttons" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0104 Twelve, and a catch
export const S0104: React.FC = () => {
  const S = useS();
  const pairs = V.charlie.pairs;
  const grow = ez(S, 't0', 20, 4);
  const thr = (i: number) => i < 2 ? 1 : ez(S, 'thr', 14, Math.floor(i / 3) * 14 + (i % 3) * 4);
  // each ordered pair bows to its own side, so the two directions never lie on each other
  const ps: P2[] = [[210, 370], [690, 370], [690, 820], [210, 820]];
  const gx = [1090, 1270, 1450], gy = [330, 480, 630, 780];
  const G = V.ghost;
  const showG = ez(S, 'cat', 18);
  const dn = (r: number, c: number) => { const i = G.pressed.findIndex(([a, b]) => a === r && b === c); if (i >= 0) return ez(S, 'k3', 8, i * 8); if (r === G.ghost[0] && c === G.ghost[1]) return ez(S, 'gh', 14) * (1 - ez(S, 'di', 10, 22)); return 0; };
  const P = (rc: readonly number[]): P2 => [gx[rc[1]], gy[rc[0]]];
  const [a, b, c] = G.path;                       // the 4, then the 1, then the 2
  const sneak = `M ${gx[2] + 90} ${gy[a[0]]} L ${P(a)[0]} ${P(a)[1]} L ${P(b)[0]} ${P(b)[1]} L ${P(c)[0]} ${P(c)[1]} L ${gx[c[1]]} 900`;
  const full = ez(S, 'sn', 60), cutBack = ez(S, 'di', 18, 10);
  const prog = full * (1 - cutBack * 0.62);
  const lit = (i: number) => S.on('li') ? Math.max(0, Math.sin(clamp01((since(S, 'li') - i * 3.2) / 14) * Math.PI)) : 0;
  const note = S.on('li') ? 1 : 0;
  return <>
    <H>Twelve, and a catch</H>
    <Svg>
      <Plank x={100} y={250} w={700} h={690} c="#59402c" rx={12} />
      {pairs.map(([p, q], i) => { const opp = Math.abs(p - q) === 2; return <Tie key={i} a={ps[p]} b={ps[q]} p={thr(i)} bow={opp ? 34 : 40} at={opp ? 0.18 : 0.34} r={17} ds={10} w={8} c={['#d9a441', '#c9b58a', '#c9785f', '#8fb3a8'][p]} lamp={Math.max(note && since(S, 'li') > 55 ? 0.9 : 0, lit(i))} />; })}
      {ps.map(([x, y], i) => <g key={i}><Peg x={x} y={y} n={i + 1} r={46} lit={S.on('thr') && !S.on('nn') && Math.floor(since(S, 'thr') / 14) === i ? 1 : 0} />
        {S.on('thr', i * 14 + 8) && !S.on('cat') ? <Tx x={x + (i === 0 || i === 3 ? -62 : 62)} y={y + (i < 2 ? -44 : 72)} s={34} c={C.gold}>+{V.charlie.perPeg}</Tx> : null}</g>)}
      {showG > 0 ? <g opacity={showG} transform={`translate(${(1 - showG) * 60},0)`}>
        {gy.map((y, r) => <Thread key={r} d={`M 990 ${y} H 1560`} w={12} />)}
        {gx.map((x, i) => <Thread key={i} d={`M ${x} 262 V 910`} w={12} c="#c9b58a" />)}
        {S.on('sn') ? <Thread d={sneak} w={15} c={M.red} p={prog} flow={S.on('di') ? 0 : S.f * 1.5} /> : null}
        {gy.map((y, r) => gx.map((x, i) => { const g = r === G.ghost[0] && i === G.ghost[1], gh = g ? dn(r, i) : 0; return <Key key={`${r}${i}`} x={x} y={y} r={48} t={V.matrix.keys[r][i]} down={dn(r, i)} c={g ? mix(M.linen, '#9fb4d0', gh) : dn(r, i) > 0 ? mix(M.linen, M.goldHi, dn(r, i)) : M.linen} o={g && gh > 0 ? 1 - 0.35 * gh : 1} />; }))}
        {S.on('gh') && !S.on('di', 22) ? <circle cx={P(G.ghost)[0]} cy={P(G.ghost)[1]} r={66} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="12 10" opacity={ez(S, 'gh', 12)} /> : null}
        {S.on('di') ? <g><circle cx={P(b)[0] + 72} cy={P(b)[1]} r={30} fill={C.panel} stroke={C.teal} strokeWidth={4} opacity={ez(S, 'di', 10)} /><Diode x={P(b)[0] + 72} y={P(b)[1] - 2} a={180} s={17} c={C.teal} o={ez(S, 'di', 10)} /></g> : null}
      </g> : null}
    </Svg>
    <Slip x={1000} y={300} w={720} at="nn" s={38} o={1 - ez(S, 'cat', 10)} lines={[{t: <>N² − N = {V.charlie.square} − {V.charlie.wires} = <b style={{color: '#9b2537'}}>{V.charlie.n}</b></>, at: 'nn', d: 4, big: true}]} />
    <Term x={1000} y={460} at="ch" word="Charlieplexing" def="a button for every ordered pair of wires" s={30} out="cat" />
    <Lab x={1600} y={300} w={250} s={30} o={ez(S, 'k3', 12)}>press several at once: <span style={{color: C.red, fontWeight: 800}}>ghosts</span></Lab>
    <Lab x={1600} y={470} w={250} s={28} c={C.red} o={ez(S, 'gh', 12)}>the {G.ghostKey} reads as pressed. It isn't.</Lab>
    <Lab x={1600} y={620} w={250} s={28} c={C.teal} o={ez(S, 'di', 12, 14)}>a diode: no way back</Lab>
    <Lab x={450} y={952} center s={28} o={ez(S, 'li', 12)} c={M.lamp}>lights instead of buttons</Lab>
    <MillPlan lit="buttons" o={1} />
    <Illus x={1640} y={170} />
  </>;
};
