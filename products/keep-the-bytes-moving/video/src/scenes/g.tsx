// Round and round, and the close (S0701–S0802).
import React from 'react';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx} from '../fx';
import {P} from '../palette';
import {V, LST, Snap} from '../values';
import {TITLE} from '../script.mjs';
import {BigHill, GroomedTitle} from '../hill';
import {Head, Tag, SvgL, Dot, Skier, Say, Pill, Tx, Lab, ChairRing, Code, chairAng, chairXY, ez, go, lin, pulse, lerp, clamp01, easeIO, SS, Pt} from '../motifs';

// ================================================================ helpers: stepping through the model
/** Plays model snapshots: snaps[i] becomes true at frame fs[i]. An item sits down before the write hand moves. */
const play = (S: SS, snaps: Snap[], fs: number[], dur = 14) => {
  let i = 0;
  while (i + 1 < snaps.length && S.f >= fs[i + 1]) i++;
  const cur = snaps[i], prev = snaps[Math.max(0, i - 1)], u = i ? clamp01((S.f - fs[i]) / dur) : 1;
  const has = (s: Snap, k: number) => (s.full.includes(k) ? 1 : 0);
  return {i, cur, u, pos: (n: string) => lerp(prev.pos[n], cur.pos[n], easeIO(clamp01((u - 0.3) / 0.7))), o: (k: number) => lerp(has(prev, k), has(cur, k), clamp01(u * 2.2))};
};
const chairShape = <><rect x={-50} y={-34} width={100} height={70} rx={16} fill="#20364c" stroke={P.ropeHi} strokeWidth={4} /><rect x={-50} y={-40} width={100} height={17} rx={8} fill={P.ropeHi} /><line x1={-34} x2={34} y1={24} y2={24} stroke={rgba(P.snow, 0.25)} strokeWidth={4} strokeLinecap="round" /></>;
/** Eight cells between a straight row (q = 0) and a closed ring (q = 1, turn = 1 puts cell 0 at the top). */
const bent = (i: number, q: number, turn: number, row: {x: number; y: number; w: number}, ring: {x: number; y: number; r: number}) => {
  const L = lerp(row.w, 2 * Math.PI * ring.r, q), cx = lerp(row.x, ring.x, q), top = lerp(row.y, ring.y - ring.r, q);
  const s = (i + 0.5) / 8 - 0.5, a = 2 * Math.PI * q * s;
  let x = cx + s * L, y = top;
  if (q > 0.001) { const k = (2 * Math.PI * q) / L; x = cx + Math.sin(a) / k; y = top + (1 - Math.cos(a)) / k; }
  const t = (turn * 157.5 * Math.PI) / 180, dx = x - ring.x, dy = y - ring.y;
  if (turn > 0) { x = ring.x + dx * Math.cos(t) - dy * Math.sin(t); y = ring.y + dx * Math.sin(t) + dy * Math.cos(t); }
  return {x, y, a: (a * 180) / Math.PI + turn * 157.5};
};

// ================================================================ S0701 The chairlift
export const S0701: React.FC = () => {
  const S = useS();
  const ring = {x: 560, y: 600, r: 285}, row = {x: 960, y: 620, w: 1360}, k = ring.r / 310;
  const own = S.on('own') ? S.sp('own') : 0, q = go(S, 'bend', 30), turn = go(S, 'bend', 24, 22), done = S.on('bend', 46);
  const a = S.at('wr'), b = S.at('rd'), z = S.at('wrap');
  const fs = [0, a + 8, a + 28, a + 48, a + 68, b + 16, b + 70, b + 108, b + 146, b + 196, z, z + 26];
  const m = play(S, V.ring_run, fs);
  const pw = pulse(S, 'w', 26), pr = pulse(S, 'r', 26);
  const small = 1 - lin(S, 'own', 14), kn = S.f < 70 ? clamp01((S.f - 22) / 26) : 1;
  return <>
    <SvgL>
      {small > 0 ? <g opacity={small}>
        <rect x={700} y={540} width={520} height={120} rx={20} fill={P.deep} stroke={P.ropeHi} strokeWidth={6} />
        {V.bytes.H.bits.map((v, i) => <Dot key={i} x={750 + i * 60} y={600} r={22} c={P.coral} bit={v} />)}
        <Dot x={lerp(960, 1270, kn * kn)} y={kn < 0.5 ? lerp(330, 510, kn * 2) : lerp(510, 700, Math.pow((kn - 0.5) * 2, 2)) - Math.sin((kn - 0.5) * 2 * Math.PI) * 60} r={22} c={P.coral} o={1 - clamp01((kn - 0.85) * 6)} />
        <Tx x={960} y={730} s={34} c={C.dim}>the hardware's queue: full</Tx>
      </g> : null}
      {own > 0 && !done ? <g opacity={Math.min(1, own * 1.5)}>
        {Array.from({length: 8}, (_, i) => { const c = bent(i, q, turn, row, ring); return <g key={i}><g transform={`translate(${c.x},${c.y}) rotate(${c.a}) scale(${lerp(1.15, k, q)})`}>{chairShape}</g>{q < 0.05 ? <Tx x={c.x} y={c.y - 66} s={34} mono c={C.dim} o={1 - q * 20}>{i}</Tx> : null}</g>; })}
        {q < 0.05 ? <Tx x={960} y={750} s={34} c={P.ropeHi} o={1 - q * 20}>eight places in memory</Tx> : null}
      </g> : null}
      {done ? <ChairRing cx={ring.x} cy={ring.y} r={ring.r} itemO={m.o} glow={i => (pw && i === m.cur.at.write ? pw : pr && i === m.cur.at.read ? pr : 0)} glowC={pr ? P.blue : P.coral} hands={[
        {name: 'read', pos: m.pos('read'), c: P.blue, len: 0.66 + 0.1 * pr, lr: 0.34, off: m.cur.pos.read === m.cur.pos.write ? 20 : 0, o: lin(S, 'rd', 10)},
        {name: 'write', pos: m.pos('write'), c: P.coral, len: 0.8 + 0.06 * pw, lr: 0.56, o: lin(S, 'wr', 10)},
      ]} /> : null}
    </SvgL>
    <Say x={1060} y={300} at="wr" s={40} c={P.coral}><span><b>producer</b> writes, steadily</span></Say>
    <Say x={1060} y={382} at="rd" s={40} c={P.blue}><span><b>consumer</b> reads, in chunks</span></Say>
    <Say x={1060} y={520} at="w" s={36} c={P.coral}>{'`write`: where to write next'}</Say>
    <Say x={1060} y={594} at="r" s={36} c={P.blue}>{'`read`: where to read next'}</Say>
    {S.on('wrap') ? <Say x={1060} y={732} at="wrap" s={36} c={P.gold}><span>after 7 comes 0 again<br /><b>nothing moves but the positions</b></span></Say> : null}
    <Head>A queue in a circle</Head>
    <Tag />
  </>;
};

// ================================================================ S0702 Full looks like empty (pause, radialWipe)
export const S0702: React.FC = () => {
  const S = useS();
  const r = 225, cy = 575, xl = 450, xr = 1470, f0 = S.at('fill', 8), per = Math.max(12, Math.floor((S.at('w') - f0 - 6) / 8));
  const m = play(S, V.ring_fill, V.ring_fill.map((_, i) => (i ? f0 + (i - 1) * per : 0)), 12);
  const start = m.cur.pos.read, n = V.ring_fill.length - 1, w = m.pos('write'), prog = (w - start) / n;
  const eq = lin(S, 'eq', 12), band = 2 * (r + 64);
  const empty = V.ring_fill[0], shown = Math.round(w - start), now = V.ring_fill[shown];   // the label changes as the hand gets there
  const hands = (wr: number, rd: number) => [{name: 'read', pos: rd, c: P.blue, len: 0.62, lr: 0.36, off: Math.abs(wr - rd) % 8 < 0.3 || Math.abs(wr - rd) % 8 > 7.7 ? 24 : 0}, {name: 'write', pos: wr, c: P.coral, len: 0.8, lr: 0.62}];
  const num = (x: number, rd: number, wr: number, o: number) => <g opacity={o}><Tx x={x} y={948} s={44} mono><tspan fill={P.blue}>read = {rd}</tspan><tspan fill={P.coral} dx={40}>write = {wr}</tspan></Tx></g>;
  return <>
    {S.on('fill') ? <Fx x={xr - band / 2} y={cy - band / 2} w={band} h={band} effects={prog > 0 && prog < 1 ? [radialWipe({progress: 1 - prog, startAngle: chairAng(start) + 90, direction: 'counterclockwise'})] : []}>
      {prog > 0 ? <svg width={band} height={band} style={{position: 'absolute', left: 0, top: 0}}><circle cx={band / 2} cy={band / 2} r={r} fill="none" stroke={P.coral} strokeOpacity={0.42} strokeWidth={96} /></svg> : null}</Fx> : null}
    <SvgL>
      <ChairRing cx={xl} cy={cy} r={r} itemO={() => 0} hands={hands(empty.pos.write, empty.pos.read)} />
      <Tx x={xl} y={250} s={38} c={P.ropeHi}>nothing in it</Tx>{num(xl, empty.at.read, empty.at.write, eq)}
      {S.on('fill') ? <g opacity={S.lin('fill', 10)}><ChairRing cx={xr} cy={cy} r={r} itemO={m.o} hands={hands(w, start)} /><Tx x={xr} y={250} s={38} c={P.ropeHi}>{shown === 8 ? 'eight in it' : `${shown} in it`}</Tx>{num(xr, now.at.read, now.at.write, 1)}</g> : null}
    </SvgL>
    {S.on('q') ? <Lab x={960} y={318} center s={44} wt={800} o={S.lin('q', 10)}>{'How will you\ntell them apart?'}</Lab> : null}
    <Ring x={960} y={585} r={92} />
    <Head>Full, or empty?</Head>
    <Tag />
  </>;
};

// ================================================================ S0703 The reserved seat
export const S0703: React.FC = () => {
  const S = useS();
  const cx = 530, cy = 565, r = 265, k = r / 310;
  const g0 = S.at('gap', 12), per = 38;
  const snaps: Snap[] = [V.ring_fill[8], ...V.ring_gap], fs = [0, S.at('rope', 4), ...Array.from({length: 6}, (_, i) => g0 + i * per)];
  const m = play(S, snaps, fs, 16);
  const roped = S.on('rope', 10) ? S.sp('rope', 10) : 0;
  const ea = chairAng(m.pos('read') - 1), eaR = ea * Math.PI / 180, at = (d: number): Pt => [cx + d * Math.cos(eaR), cy + d * Math.sin(eaR)];
  const sign = at(r + 148), cIn = S.on('cnt') ? S.sp('cnt') : 0, cOut = lin(S, 'gap', 12), cO = Math.min(1, cIn) * (1 - cOut);
  const jam = S.on('jam') ? S.f - S.at('jam') : -1, shake = jam >= 0 ? Math.sin(jam * 1.9) * 7 * Math.exp(-jam / 38) : 0;
  const pull = S.on('cnt', 18) ? Math.min(1, (S.f - S.at('cnt', 18)) / 20) : 0;
  const full8 = !S.on('rope', 4);
  return <>
    <SvgL>
      <ChairRing cx={cx} cy={cy} r={r} itemO={m.o} glow={i => (full8 && S.on('eq') && i === m.cur.at.read ? 0.5 + 0.5 * pulse(S, 'eq', 30) : 0)} hands={[
        {name: 'read', pos: m.pos('read'), c: P.blue, len: 0.64, lr: 0.36, off: full8 ? 22 : 0, o: 1 - 0.85 * cO},
        {name: 'write', pos: m.pos('write'), c: P.coral, len: 0.8, lr: 0.6, o: 1 - 0.85 * cO},
      ]} />
      {/* the reserved seat: a rope across it and a small sign */}
      {roped > 0 ? <g opacity={Math.min(1, roped * 1.4)}>
        <line x1={at(r + 30)[0]} y1={at(r + 30)[1]} x2={sign[0]} y2={sign[1]} stroke={P.woodHi} strokeWidth={6} />
        <g transform={`translate(${at(r)[0]},${at(r)[1]}) rotate(${ea + 90}) scale(${k})`}><path d={`M-58,-20 Q0,${lerp(-20, 26, roped)} 58,-20`} fill="none" stroke={P.gold} strokeWidth={10} strokeLinecap="round" /><circle cx={-58} cy={-20} r={10} fill={P.gold} /><circle cx={58} cy={-20} r={10} fill={P.gold} /></g>
        <g transform={`translate(${sign[0]},${sign[1]}) scale(${0.7 + 0.3 * roped})`}><rect x={-88} y={-24} width={176} height={48} rx={8} fill={P.woodLo} stroke={P.gold} strokeWidth={4} /><Tx x={0} y={9} s={26} c={P.snow}>always empty</Tx></g>
      </g> : null}
      {/* a separate count, with both hands on its dial */}
      {cO > 0 ? <g opacity={cO} transform={`translate(${cx},${cy + (1 - cIn) * -30}) rotate(${shake})`}>
        <circle r={112} fill={P.paper} stroke={jam >= 0 ? P.err : P.gold} strokeWidth={11} />
        {Array.from({length: 24}, (_, i) => <line key={i} x1={0} y1={-98} x2={0} y2={-86} stroke={P.ink} strokeWidth={4} transform={`rotate(${i * 15})`} />)}
        {jam < 0 ? <Tx x={0} y={-36} s={26} c={P.ink}>count</Tx> : null}<Tx x={0} y={44} s={78} mono c={jam >= 0 ? '#b3261e' : P.ink}>{jam >= 0 ? '?' : '7'}</Tx>
        {[[-1, P.coral, '+1'], [1, P.blue, '−1']].map(([d, c, t]) => <g key={t as string}><path d={`M${(d as number) * 112},0 H${(d as number) * (112 + 42 * pull)}`} stroke={c as string} strokeWidth={16} strokeLinecap="round" /><circle cx={(d as number) * 112} cy={0} r={17} fill={c as string} /><Pill x={(d as number) * 150} y={-62} c={c as string} solid mono s={30}>{t as string}</Pill></g>)}
        {jam >= 0 ? <path d="M-20,-120 L12,-76 L-12,-62 L18,-24" fill="none" stroke={P.err} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /> : null}
      </g> : null}
    </SvgL>
    {S.on('eq') ? <Say x={1080} y={240} at="eq" s={36} c={P.err} o={S.on('rope') ? 0.6 : 1}>{'`write` = `read`: full, or empty?'}</Say> : null}
    {S.on('one') ? <Say x={1080} y={326} at="one" s={38} c={P.gold}><span>full when <span style={{fontFamily: MONO, color: P.coral}}>write</span> is one behind <span style={{fontFamily: MONO, color: P.blue}}>read</span>:<br /><b>7 of 8</b></span></Say> : null}
    {S.on('cnt') ? <Say x={1080} y={470} at="cnt" s={36} c={P.ropeHi} o={S.on('gap') ? 0.5 : 1}><span style={{textDecoration: S.on('jam', 30) ? 'line-through' : undefined, textDecorationColor: P.err}}>or keep a count: both sides change it</span></Say> : null}
    <Say x={1080} y={590} at="gap" s={36} c={P.coral}>{'the writer only changes `write`'}</Say>
    <Say x={1080} y={664} at="rd" s={36} c={P.blue}>{'the reader only changes `read`'}</Say>
    {S.on('atom') ? <Say x={1080} y={780} at="atom" s={36} c={P.gold}><span>each position updated in a <b>single step</b><br />(atomic)</span></Say> : null}
    <Head>Leave one empty</Head>
    <Tag />
  </>;
};

// ================================================================ S0704 The stencil
export const S0704: React.FC = () => {
  const S = useS();
  const st = V.stencil, rw = V.ring_wrapped, cx = 400, cy = 600, r = 230;
  const cw = 98, x0 = 900, cyC = 622, ch = 92;                       // the eight cells
  const X = (i: number) => x0 + i * cw + (i > 3 ? 22 : 0);
  const slide = go(S, 'mask', 30), neg = rw.at.write - rw.at.read;
  const cnt = S.on('right') ? Math.min(st.len, Math.floor((S.f - S.at('right', 14)) / 7) + 1) : 0;
  const fl = go(S, 'right', 18), upN = S.on('seven') ? S.sp('seven') : 0;
  const order = (i: number) => (i - rw.at.read + 8) % 8;
  const cardX = lerp(1980, x0 - 24, slide), cW = X(7) + cw - x0 + 48;
  const hole = (i: number) => { const x = X(i) - x0 + 24 + 5; return `M${x},22 h${cw - 10} v${ch} h${-(cw - 10)} Z`; };
  return <>
    <SvgL>
      <ChairRing cx={cx} cy={cy} r={r} full={rw.full} glow={i => (cnt > 0 && rw.full.includes(i) && order(i) < cnt ? 1 : 0)} hands={[{name: 'read', pos: rw.pos.read, c: P.blue, len: 0.66, lr: 0.4}, {name: 'write', pos: rw.pos.write, c: P.coral, len: 0.8, lr: 0.5}]} />
      {cnt > 0 ? <g><circle cx={cx} cy={cy} r={52} fill={P.deep} stroke={P.gold} strokeWidth={6} /><Tx x={cx} y={cy + 22} s={62} mono c={P.gold}>{cnt}</Tx></g> : null}
      <Tx x={cx} y={968} s={36} mono><tspan fill={P.blue}>read = {rw.at.read}</tspan><tspan fill={P.coral} dx={30}>write = {rw.at.write}</tspan></Tx>
      {S.on('sub') && !S.on('five') ? <Tx x={x0} y={500} s={62} mono a="start" o={S.lin('sub', 10)}><tspan fill={P.coral}>write</tspan><tspan fill={C.text}> − </tspan><tspan fill={P.blue}>read</tspan></Tx> : null}
      {S.on('five') ? <Tx x={x0} y={500} s={84} mono a="start" wt={800} o={S.lin('five', 10)}><tspan fill={P.coral}>{rw.at.write}</tspan><tspan fill={C.text}> − </tspan><tspan fill={P.blue}>{rw.at.read}</tspan><tspan fill={C.text}> = </tspan><tspan fill={P.err}>−{Math.abs(neg)}</tspan></Tx> : null}
      {S.on('ones') ? st.ones.map((b, i) => { const p = clamp01((S.f - S.at('ones') - i * 3) / 10); return <g key={i} opacity={p}><rect x={X(i) + 3} y={cyC - ch / 2} width={cw - 6} height={ch} rx={12} fill={rgba(P.gold, 0.28)} stroke={P.gold} strokeWidth={4} /><Tx x={X(i) + cw / 2} y={cyC + 23} s={62} mono wt={800}>{b}</Tx></g>; }) : null}
      {/* the card with three holes: 7 in binary */}
      {slide > 0 ? <g transform={`translate(${cardX},${cyC - ch / 2 - 22})`}>
        <path d={`M14,0 H${cW - 14} Q${cW},0 ${cW},14 V196 Q${cW},210 ${cW - 14},210 H14 Q0,210 0,196 V14 Q0,0 14,0 Z ${st.mask.map((b, i) => (b ? hole(i) : '')).join(' ')}`} fill={P.paper} fillRule="evenodd" stroke={P.ink} strokeWidth={3} />
        {st.mask.map((b, i) => <Tx key={i} x={X(i) - x0 + 24 + cw / 2} y={172} s={42} mono c={b ? '#8a5a00' : '#6b7a88'}>{b}</Tx>)}
      </g> : null}
      {slide > 0.5 ? <Tx x={X(7) + cw / 2 + 4} y={500} s={62} mono a="end" c={P.ropeHi} o={(slide - 0.5) * 2}>& 7</Tx> : null}
      {upN > 0 ? <Tx x={x0} y={868} s={76} mono a="start" wt={800} o={Math.min(1, upN)}><tspan fill={C.text}>111 = </tspan><tspan fill={P.gold}>{st.len}</tspan></Tx> : null}
      {/* the three ones float over to the ring */}
      {S.on('right') && fl < 1 ? [5, 6, 7].map((c, j) => { const u = clamp01(fl * 1.15 - j * 0.07); return <Tx key={c} x={lerp(X(c) + cw / 2, cx - 34 + j * 34, u)} y={lerp(cyC + 23, cy + 22, u) - Math.sin(Math.PI * u) * 130} s={lerp(62, 48, u)} mono wt={800} c={P.gold} halo={P.deep}>1</Tx>; }) : null}
    </SvgL>
    <Code x={820} y={190} w={1000} s={30} code={LST('S7.4')} hl={[{at: 'sub', a: 1, c: P.coral}, {at: 'pow', a: 1}]} />
    {S.on('pow') && !S.on('five') ? <Say x={900} y={590} at="pow" s={38} c={P.gold}>a size of 8 is a power of two</Say> : null}
    {S.on('and') ? <Say x={1290} y={818} at="and" s={38} c={P.gold}><span>no ifs, no division: <b>one AND</b></span></Say> : null}
    <Head>How much is in there?</Head>
    <Tag />
  </>;
};

// ================================================================ S0705 Sit down, then raise the bar
export const S0705: React.FC = () => {
  const S = useS();
  const cx = 640, cy = 1364, r = 760, W = V.ring_write;
  const fl2 = S.at('l2', 8), mv = S.at('l3', 10), gh = S.at('ghost', 6);
  const land = clamp01((S.f - fl2) / 22), gT = S.on('ghost', 6) ? S.f - gh : -1, ghost = gT >= 0 && gT < 120;
  const gO = ghost ? Math.min(1, gT / 10, (120 - gT) / 10) : 0;
  const wPos = S.f >= mv ? lerp(W[1].pos.write, W[2].pos.write, easeIO(clamp01((S.f - mv) / 22))) : W[0].pos.write;
  const s = chairXY(cx, cy, r, 0);
  const cl = 1 - lin(S, 'dec', 14), sp = lin(S, 'dec', 14, 8);
  const base = W[0].full;
  // the wrong order, as a ghost: write moves first, the reader takes the two items and then reaches for an empty chair
  const gw = lerp(W[0].pos.write, W[2].pos.write, easeIO(clamp01((gT - 4) / 16))), gr = lerp(W[0].pos.read, W[0].pos.write, easeIO(clamp01((gT - 24) / 34)));
  // the decision
  const sy = 662, sr = 200, G = V.ring_gap, f1 = S.at('old', 6), m = play(S, G.slice(0, 3), [0, f1, f1 + 26], 16);
  const door = (x: number): Pt => { const c = chairXY(x, sy, sr, G[0].at.write); return [c[0] + 190, c[1]]; };
  const L = 440, Rr = 1340, come = (k: number) => 260 * (1 - easeIO(clamp01((S.f - S.at('dec', 12)) / 26))) * k;
  const ref = S.on('ref', 4) ? (S.f - S.at('ref', 4)) / 34 : 0, oldT = S.on('old', 6) ? (S.f - f1) / 26 : 0, sit = easeIO(clamp01((S.f - f1 - 22) / 16));
  const seat = chairXY(Rr, sy, sr, G[0].at.write), oldC = chairXY(Rr, sy, sr, G[0].at.read);
  return <>
    {cl > 0 ? <SvgL style={{opacity: cl}}>
      <ChairRing cx={cx} cy={cy} r={r} o={1 - 0.55 * gO} itemO={k => (base.includes(k) ? (ghost && gr >= W[0].pos.read + (k - 6) + 0.6 ? 1 - gO : 1) : k === 0 && land >= 1 ? 1 - gO : 0)} hands={ghost ? [] : [{name: 'write', pos: wPos, c: P.coral, len: 0.8, lr: 0.66 + 0.05 * (wPos - W[0].pos.write)}]} glow={k => (k === 0 && S.on('l2') && !S.on('l3') ? 0.6 : 0)} />
      {S.on('l2', 8) && land < 1 ? <Dot x={lerp(980, s[0], easeIO(land))} y={lerp(440, s[1], land * land)} r={54} c={P.coral} /> : null}
      {ghost ? <g opacity={gO * 0.85}>
        {[[gw, P.coral, 'write', 0.8], [gr, P.blue, 'read', 0.72]].map(([p, c, n, l]) => { const a = chairAng(p as number) * Math.PI / 180, q = (d: number): Pt => [cx + d * r * Math.cos(a), cy + d * r * Math.sin(a)]; const e = q(l as number), h = q(n === 'write' ? 0.71 : 0.6); return <g key={n as string}><line x1={cx} y1={cy} x2={e[0]} y2={e[1]} stroke={c as string} strokeWidth={26} strokeLinecap="round" strokeDasharray="44 34" /><Pill x={h[0]} y={h[1]} c={c as string} s={50} mono solid>{n as string}</Pill></g>; })}
        {gT > 58 ? <g><circle cx={s[0]} cy={s[1]} r={62} fill="none" stroke={P.err} strokeWidth={8} strokeDasharray="18 14" /><Tx x={s[0]} y={s[1] + 26} s={76} c={P.err} wt={800}>?</Tx></g> : null}
      </g> : null}
    </SvgL> : null}
    {sp > 0 ? <SvgL style={{opacity: sp}}>
      <line x1={890} y1={400} x2={890} y2={1000} stroke={P.rope} strokeWidth={4} strokeDasharray="14 14" />
      <ChairRing cx={L} cy={sy} r={sr} full={G[0].full} hands={[{name: 'read', pos: G[0].pos.read, c: P.blue, len: 0.64, lr: 0.36}, {name: 'write', pos: G[0].pos.write, c: P.coral, len: 0.8, lr: 0.62}]} />
      <ChairRing cx={Rr} cy={sy} r={sr} itemO={k => (k === G[0].at.write ? (sit >= 1 ? 1 : 0) : k === G[0].at.read && oldT > 0 ? 0 : m.o(k))} hands={[{name: 'read', pos: m.pos('read'), c: P.blue, len: 0.64, lr: 0.36}, {name: 'write', pos: m.pos('write'), c: P.coral, len: 0.8, lr: 0.62}]} />
      <Dot x={door(L)[0] + come(1) + (ref > 0 ? (ref < 0.25 ? -40 * Math.sin(ref * 4 * Math.PI / 2) : -40 + 300 * (ref - 0.25)) : 0)} y={door(L)[1] + (ref > 0.25 ? 150 * Math.pow(ref - 0.25, 2) : 0)} r={18} c={P.coral} o={1 - clamp01((ref - 0.7) * 3)} />
      {ref > 0.2 ? <path d={`M${door(L)[0] - 62},${sy - 42} V${sy + 42}`} stroke={P.err} strokeWidth={12} strokeLinecap="round" /> : null}
      <Dot x={lerp(door(Rr)[0] + come(1), seat[0], sit)} y={lerp(door(Rr)[1], seat[1], sit) - Math.sin(Math.PI * sit) * 30} r={lerp(18, 14.2, sit)} c={P.coral} o={sit >= 1 ? 0 : 1} />
      {oldT > 0 && oldT < 2 ? <Dot x={oldC[0] + 70 * oldT} y={oldC[1] + 40 * oldT + 130 * oldT * oldT} r={14.2} c={P.rope} o={1 - clamp01((oldT - 1.2) * 1.6)} /> : null}
    </SvgL> : null}
    {S.on('ref') ? <Lab x={L} y={948} center s={36} wt={700} c={P.coral} o={S.lin('ref', 10)}>refuse the new</Lab> : null}
    {S.on('old') ? <Lab x={Rr} y={948} center s={36} wt={700} c={P.ropeHi} o={S.lin('old', 10)}>throw away the old</Lab> : null}
    <Code x={100} y={186} w={1330} s={31} code={LST('S7.5')} hl={[{at: 'l1', a: 0, until: 'dec'}, {at: 'l2', a: 1, until: 'dec'}, {at: 'l3', a: 2, until: 'dec'}, {at: 'order', a: 1, b: 2, until: 'dec'}, {at: 'dec', a: 0, c: P.err}]} />
    {cl > 0 ? <div style={{opacity: cl}}>
      {S.on('l1') && !S.on('order') ? <Say x={1170} y={430} at="l1" s={36} c={P.gold}>full? refuse</Say> : null}
      {S.on('l2') && !S.on('order') ? <Say x={1170} y={506} at="l2" s={36} c={P.coral}>the item sits down</Say> : null}
      {S.on('l3') && !S.on('order') ? <Say x={1170} y={582} at="l3" s={36} c={P.coral}>then the position moves on</Say> : null}
      {S.on('order') ? <Say x={1170} y={430} at="order" s={36} c={P.gold}><span><b>store first, move second</b></span></Say> : null}
      {S.on('ghost', 6) ? <Say x={1170} y={506} at="ghost" d={6} s={36} c={P.err}><span>the other way round, the<br />reader finds an empty chair</span></Say> : null}
    </div> : null}
    <Head>Writing and reading</Head>
    <Tag />
  </>;
};

// ================================================================ S0706 Two ropes
export const S0706: React.FC = () => {
  const S = useS();
  const T = V.three, ring = {x: 560, y: 575, r: 275}, row = {x: 960, y: 560, w: 1480}, k = ring.r / 310;
  const F = lin(S, 'use', 44, -40) * (1 - lin(S, 'draw', 48)), isRing = F < 0.001;
  const turn = 1 - easeIO(clamp01(F / 0.45)), q = 1 - easeIO(clamp01((F - 0.35) / 0.65)), flat = 1 - q;
  const rd = lerp(1, T.read, go(S, 'rd', 24)), fr = lerp(0, T.free, go(S, 'fr', 20));
  const nud = S.on('stop', 8) ? Math.sin(Math.PI * clamp01((S.f - S.at('stop', 8)) / 34)) * 0.42 : 0, wr = T.write + nud;
  const oIn = (i: number) => (i >= Math.round(fr) && i < T.write ? 1 : 0);
  const items = (i: number) => (i === 0 ? 1 - lin(S, 'fr', 14) : oIn(i));
  const use = lin(S, 'use', 14, 4), wait = lin(S, 'wait', 14, 4), hot = S.on('rd');
  const col = (i: number) => (S.on('free') && i < Math.floor(rd + 0.01) && i >= 0 && i < T.write ? P.blue : P.coral);
  const cell = (i: number) => bent(i, q, turn, row, ring);
  // carrying a copy out, before the cue to stop
  const copy = !S.on('leave') ? clamp01((S.f - 20) / 50) : 1, cO = 1 - lin(S, 'leave', 14);
  const src = chairXY(ring.x, ring.y, ring.r, 0);
  const sitK = S.on('rd') ? Math.max(0, Math.min(T.read - 1, rd - 1)) : 0, seat = chairXY(ring.x, ring.y, ring.r - 64, sitK), sitO = S.on('leave') ? S.sp('leave', 8) : 0;
  const rope = (a: number, b: number, c: string, t: string, p: number) => { if (p <= 0 || flat < 0.98) return null; const xa = cell(a).x - 70, xb = lerp(xa, cell(b).x + 70, p); return <g><path d={`M${xa},${row.y + 62} Q${(xa + xb) / 2},${row.y + 62 + 74 * p} ${xb},${row.y + 62}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" /><circle cx={xa} cy={row.y + 62} r={11} fill={c} /><circle cx={xb} cy={row.y + 62} r={11} fill={c} />{p > 0.8 ? <Pill x={(xa + xb) / 2} y={row.y + 148} c={c} s={36}>{t}</Pill> : null}</g>; };
  const arc = (a: number, b: number, c: string) => { const p0 = chairXY(ring.x, ring.y, ring.r - 62, a - 0.36), p1 = chairXY(ring.x, ring.y, ring.r - 62, b + 0.36); return <path d={`M${p0[0]},${p0[1]} A${ring.r - 62},${ring.r - 62} 0 0 1 ${p1[0]},${p1[1]}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" opacity={lin(S, 'draw', 14, 48)} />; };
  const arrows: [string, number, string][] = [['free', T.free, P.pineHi], ['read', T.read, P.blue], ['write', T.write, P.coral]];
  return <>
    <SvgL>
      {isRing ? <ChairRing cx={ring.x} cy={ring.y} r={ring.r} itemO={items} itemC={col} glow={i => (S.on('stop') && !S.on('use', -40) && i === 0 ? 0.9 : 0)} glowC={P.err} hands={[
        {name: 'free', pos: fr, c: P.pineHi, len: 0.56, lr: 0.36, o: lin(S, 'free', 12)},
        {name: 'read', pos: rd, c: P.blue, len: 0.68, lr: 0.46},
        {name: 'write', pos: wr, c: P.coral, len: 0.78, lr: 0.56},
      ]} /> : <g>
        {Array.from({length: 8}, (_, i) => { const c = cell(i), s = lerp(1.35, k, q), o = items(i); return <g key={i}><g transform={`translate(${c.x},${c.y}) rotate(${c.a}) scale(${s})`}>{chairShape}</g>{o > 0 ? <Dot x={c.x} y={c.y} r={22 * s} c={col(i)} /> : null}{flat > 0.97 ? <Tx x={c.x} y={row.y - 68} s={34} mono c={C.dim} o={(flat - 0.97) * 33}>{i}</Tx> : null}</g>; })}
        {flat > 0.97 ? arrows.map(([n, i, c]) => <g key={n} opacity={(flat - 0.97) * 33}><path d={`M${cell(i).x},${row.y - 190} V${row.y - 118}`} stroke={c} strokeWidth={10} /><polygon points={`${cell(i).x - 18},${row.y - 124} ${cell(i).x + 18},${row.y - 124} ${cell(i).x},${row.y - 100}`} fill={c} /><Pill x={cell(i).x} y={row.y - 216} c={c} s={36} mono solid>{n}</Pill></g>) : null}
      </g>}
      {isRing && S.on('draw', 48) ? <g>{arc(T.in_use[0], T.in_use[2], P.blue)}{arc(T.waiting[0], T.waiting[2], P.coral)}</g> : null}
      {rope(T.in_use[0], T.in_use[2], P.blue, 'in use', use)}{rope(T.waiting[0], T.waiting[2], P.coral, 'waiting', wait)}
      {/* carrying a copy to the table */}
      {cO > 0 ? <g opacity={cO}><path d="M1080,640 H1420 M1120,640 V780 M1380,640 V780" stroke={P.woodHi} strokeWidth={14} strokeLinecap="round" fill="none" />
        <Dot x={lerp(src[0], 1250, easeIO(copy))} y={lerp(src[1], 606, easeIO(copy)) - Math.sin(Math.PI * copy) * 40} r={24} c={P.coral} /><Skier x={lerp(src[0] + 70, 1330, easeIO(copy))} y={lerp(src[1] + 10, 600, easeIO(copy)) - Math.sin(Math.PI * copy) * 40} r={26} c={P.blue} /><Tx x={1250} y={708} s={34} c={C.dim}>a copy</Tx></g> : null}
      {isRing && sitO > 0 && !S.on('draw') ? <Skier x={seat[0]} y={seat[1]} r={19} c={P.blue} o={Math.min(1, sitO)} /> : null}
    </SvgL>
    {!S.on('leave', 12) ? <Say x={1080} y={300} at={0} d={20} s={36} c={P.err} o={cO}>every copy costs time and memory</Say> : null}
    {isRing && S.on('leave') ? <div>
      <Say x={1060} y={270} at="leave" s={38} c={P.gold}>leave the data where it is</Say>
      <Say x={1060} y={392} at="rd" s={36} c={P.blue}>{'`read`: you start using it'}</Say>
      <Say x={1060} y={466} at="fr" s={36} c={P.pineHi}>{"`free`: you've finished with it"}</Say>
      <Say x={1060} y={540} at="stop" s={36} c={P.coral}>{'`write` stops at `free`, not at `read`'}</Say>
      {S.on('free') ? <Say x={1060} y={680} at="free" s={36} c={P.ropeHi}>{'round the ring: `free` ≤ `read` ≤ `write`'}</Say> : null}
      {S.on('draw', 48) ? <Say x={1060} y={800} at="draw" d={48} s={36} c={P.gold}><span style={{fontFamily: MONO, fontSize: 33}}><span style={{color: P.pineHi}}>free = {T.free}</span>, <span style={{color: P.blue}}>read = {T.read}</span>, <span style={{color: P.coral}}>write = {T.write}</span><br />{T.in_use.length} in use, {T.waiting.length} waiting</span></Say> : null}
    </div> : null}
    {S.on('wait', 10) && !S.on('draw', 12) ? <Lab x={960} y={920} center s={38} wt={700} mono o={S.lin('wait', 12, 10) * (1 - lin(S, 'draw', 10))}><span style={{color: P.pineHi}}>free = {T.free}</span>, <span style={{color: P.blue}}>read = {T.read}</span>, <span style={{color: P.coral}}>write = {T.write}</span>: {T.in_use.length} in use, {T.waiting.length} waiting</Lab> : null}
    <Head>Don't carry it, look at it</Head>
    <Tag />
  </>;
};

// ================================================================ S0707 Four on one lift
export const S0707: React.FC = () => {
  const S = useS();
  const cx = 960, cy = 560, r = 262, Z = V.pipe, G = V.gain, A = 30;
  const f0 = S.at('in'), end = S.dur - 6, T = (end - f0) / (Z.length - 1), tt = Math.max(0, (S.f - f0) / T), i = Math.min(Z.length - 1, Math.floor(tt)), u = i ? easeIO(clamp01(((tt - i) * T) / Math.min(12, T))) : 1;
  const pv = Z[Math.max(0, i - 1)].pos, cu = Z[i].pos, pos = (n: keyof typeof cu) => lerp(pv[n], cu[n], u);
  const val = (j: number) => V.samples[j % V.samples.length];
  // how loud sample j is now: it grows as the chunk is processed
  const loud = (j: number) => lerp(j < pv.processed ? G : 1, j < cu.processed ? G : 1, u);
  const stick = (x: number, y: number, v: number, c: string, o = 1, key?: string | number) => <g key={key} opacity={o}><line x1={x} y1={y} x2={x} y2={y - v * A} stroke={c} strokeWidth={7} strokeLinecap="round" /><circle cx={x} cy={y - v * A} r={10} fill={c} /></g>;
  const inO = lin(S, 'in', 12), outO = lin(S, 'out', 12), sxi = 60, gap = 52, wi = pos('write'), wo = pos('free');
  const incoming = Array.from({length: 11}, (_, q) => { const j = Math.ceil(wi) + q, x = 590 - (j - wi) * gap; return x < sxi ? null : stick(x, cy, val(j) * 1.4, P.coral, clamp01((x - sxi) / 60), j); });
  const outgoing = Array.from({length: 11}, (_, q) => { const j = Math.floor(wo) - 1 - q; if (j < 0) return null; const x = 1335 + (wo - 1 - j) * gap; return x > 1860 ? null : stick(x, cy, val(j) * 1.4 * G, P.gold, clamp01((1860 - x) / 60), j); });
  // the one just arriving, and the one just leaving
  const fly = (j: number, a: Pt, b: Pt, p: number, v: number, c: string) => stick(lerp(a[0], b[0], p), lerp(a[1], b[1], p), v, c);
  const arr = cu.write > pv.write && u < 1 ? fly(pv.write, [590, cy], chairXY(cx, cy, r, pv.write % 8), u, val(pv.write) * 1.4, P.coral) : null;
  const dep = cu.free > pv.free && u < 1 ? fly(pv.free, chairXY(cx, cy, r, pv.free % 8), [1335, cy], u, val(pv.free) * 1.4 * G, P.gold) : null;
  const seats: React.ReactNode[] = [];
  for (let j = cu.free; j < (u < 1 ? pv.write : cu.write); j++) { const [x, y] = chairXY(cx, cy, r, j % 8); seats.push(stick(x, y, val(j) * 1.4 * loud(j), j < cu.processed ? P.gold : P.coral, 1, j)); }
  const wave = (x0: number, x1: number, g: number, ph: number, c: string) => { let d = ''; for (let x = x0; x <= x1; x += 6) d += `${d ? 'L' : 'M'}${x},${(cy - Math.sin(2 * Math.PI * ((ph - (x - x0) / gap) / 12)) * 1.4 * g * A).toFixed(1)} `; return <path d={d} fill="none" stroke={c} strokeWidth={4} opacity={0.35} />; };
  const H: [string, string, number, string, string][] = [['write', P.coral, 0.84, 'in', 'sound comes in'], ['read', P.blue, 0.7, 'proc', 'taken to work on'], ['processed', P.gold, 0.56, 'proc', 'louder, same place'], ['free', P.pineHi, 0.44, 'out', 'sound has gone out']];
  return <>
    <SvgL>
      <ChairRing cx={cx} cy={cy} r={r} itemO={() => 0} hands={H.map(([n, c, len, k]) => ({name: n, pos: pos(n as keyof typeof cu), c, len, lab: false, o: lin(S, k, 12), off: n === 'processed' && Math.abs(pos('read') - pos('processed')) < 0.2 ? 16 : 0}))} />
      {seats}{arr}{dep}
      {inO > 0 ? <g opacity={inO}>{wave(sxi, 590, 1, wi + (590 - sxi) / gap, P.coral)}{incoming}<Tx x={330} y={cy - 150} s={34} c={P.coral}>sound in</Tx><Tx x={330} y={cy + 130} s={28} c={C.dim}>a converter makes numbers</Tx></g> : null}
      {outO > 0 ? <g opacity={outO}>{wave(1335, 1860, G, wo - 1, P.gold)}{outgoing}<Tx x={1590} y={cy - 150} s={34} c={P.gold}>sound out, louder</Tx><Tx x={1590} y={cy + 130} s={28} c={C.dim}>a converter makes sound</Tx></g> : null}
      {H.map(([n, c, , k, t], q) => S.on(k) ? <g key={n} opacity={S.lin(k, 12)}><Pill x={300 + q * 440} y={938} c={c} s={34} mono solid>{n}</Pill><Tx x={300 + q * 440} y={1000} s={28} c={C.text}>{t}</Tx></g> : null)}
    </SvgL>
    {S.on('four') ? <Say x={100} y={196} at="four" s={36} c={P.gold}><span>four positions, one ring, <b>nothing copied</b></span></Say> : null}
    {S.on('run') ? <Say x={1240} y={196} at="run" s={36} c={P.ropeHi}>nobody overtakes the one in front</Say> : null}
    <Head>In one end, out the other</Head>
    <Tag />
  </>;
};

// ================================================================ S0801 A family portrait
const Chip: React.FC<{x: number; base: number; w: number; c?: string; body?: string; o?: number; pins?: number; children?: React.ReactNode}> = ({x, base, w, c = P.ropeHi, body = '#2b4762', o = 1, pins = 6, children}) => {
  const h = w * 0.86, y = base - h;
  return o <= 0 ? null : <g opacity={o}>
    {Array.from({length: pins}, (_, i) => { const yy = y + (h * (i + 0.7)) / (pins + 0.4); return <React.Fragment key={i}><rect x={x - w / 2 - 14} y={yy - 4} width={16} height={8} rx={3} fill={c} /><rect x={x + w / 2 - 2} y={yy - 4} width={16} height={8} rx={3} fill={c} /></React.Fragment>; })}
    <rect x={x - w / 2} y={y} width={w} height={h} rx={12} fill={body} stroke={c} strokeWidth={5} /><circle cx={x - w / 2 + 20} cy={y + 20} r={6} fill={c} />{children}
  </g>;
};
export const S0801: React.FC = () => {
  const S = useS();
  const base = 900, ws = [96, 140, 200, 270, 350], xs: number[] = []; let x = 190; for (const w of ws) { xs.push(x + w / 2); x += w + 78; }
  const oldX = 1740, hw = lin(S, 'hw', 12), pop = go(S, 'pop', 26), gone = lin(S, 'eol', 60), fam = lin(S, 'fam', 14);
  const mid = xs[2], mw = ws[2], mh = mw * 0.86, my = base - mh / 2, t = S.on('hw') ? (S.f - S.at('hw')) / 90 : 0;
  const qs: [string, string][] = [["What's the bottleneck today?", 'q1'], ['How much data, how fast?', 'q2'], ['What will change?', 'q3'], ['How many, at what cost?', 'pop'], ['How long will the part be sold?', 'eol']];
  return <>
    <SvgL>
      <path d={`M-20,${base + 18} Q960,${base - 4} 1940,${base + 18} V1090 H-20 Z`} fill={P.slope} /><path d={`M60,${base + 8} H1860`} stroke={P.woodHi} strokeWidth={18} strokeLinecap="round" />
      {ws.map((w, i) => <Chip key={i} x={xs[i]} base={base - 2} w={w} pins={4 + i} c={i === 2 && hw > 0 ? P.gold : P.ropeHi} o={i === 2 ? 1 : lerp(0.6, 1, fam)} />)}
      <Chip x={oldX} base={base - 2} w={150} pins={8} c="#8b8f94" body="#4a4d51" o={1 - 0.88 * gone}><Tx x={oldX} y={base - 58} s={28} c="#c9ccd0">old</Tx></Chip>
      {/* the chosen one's own hardware carries the dots round a small ring */}
      {hw > 0 ? <g opacity={hw}><circle cx={mid} cy={my} r={54} fill="none" stroke={P.rope} strokeWidth={5} />{V.bytes.H.bits.map((b, i) => { const a = (i / 8 + t) * 2 * Math.PI; return <Dot key={i} x={mid + 54 * Math.cos(a)} y={my + 54 * Math.sin(a)} r={11} c={P.coral} bit={b} />; })}</g> : null}
      {pop > 0 ? <ellipse cx={mid} cy={my} rx={mw / 2 + 42} ry={mh / 2 + 40} fill="none" stroke={P.gold} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${pop} 1`} transform={`rotate(-80 ${mid} ${my})`} style={{transformBox: 'view-box' as any}} /> : null}
      {fam > 0 ? <g opacity={fam} stroke={P.gold} strokeWidth={6} fill={P.gold}><path d={`M${mid - 148},${base + 80} H${xs[0]}`} /><polygon points={`${xs[0] - 20},${base + 80} ${xs[0] + 8},${base + 66} ${xs[0] + 8},${base + 94}`} stroke="none" /><path d={`M${mid + 148},${base + 80} H${xs[4]}`} /><polygon points={`${xs[4] + 20},${base + 80} ${xs[4] - 8},${base + 66} ${xs[4] - 8},${base + 94}`} stroke="none" /></g> : null}
      {fam > 0 ? <Tx x={mid} y={base + 91} s={30} c={P.gold} o={fam}>the same family</Tx> : null}
    </SvgL>
    {qs.map(([q, k], i) => <Say key={k} x={100} y={206 + i * 70} at={k} s={36} c={P.gold}>{q}</Say>)}
    <Say x={1060} y={206} at="hw" s={36} c={P.coral}>hardware that does the carrying</Say>
    <Say x={1060} y={276} at="pop" s={36} c={P.ropeHi}>used by plenty of people</Say>
    <Say x={1060} y={346} at="eol" s={36} c={P.ropeHi}>not about to be discontinued</Say>
    <Say x={1060} y={416} at="fam" s={36} c={P.ropeHi}>with bigger and smaller relatives</Say>
    <Head>Choosing the processor</Head>
    <Tag />
  </>;
};

// ================================================================ S0802 Last run
export const S0802: React.FC = () => {
  const S = useS();
  const step = 13, off = (k: number) => lin(S, 'off', 12, 10 + k * step);
  const order = ['computer', 'screen', 'sensor', 'memory', 'radio'];
  const huts = Object.fromEntries(order.map((h, i) => [h, 1 - off(i)]));
  const w = (i: number) => 1 - lin(S, 'b1', 24, i * 20);
  return <>
    <SvgL>
      <BigHill ways={{track: w(0), lanes: w(1), rope: w(2), rails: w(3), lift: 1}} t={S.f + 40} huts={huts} top={1 - 0.9 * lin(S, 'b3', 24)} hutO={1 - 0.35 * lin(S, 'b3', 24)} topO={1 - 0.4 * lin(S, 'b3', 24)} showLift liftA={S.f / 46} names={!S.on('title')} />
      <GroomedTitle p={go(S, 'title', 44)} text={TITLE} y={982} id="gt2" />
    </SvgL>
    <Say x={100} y={170} at="a1" s={38} c={P.gold}>Who keeps time?</Say>
    <Say x={100} y={238} at="a2" s={38} c={P.gold}>Whose turn?</Say>
    <Say x={100} y={306} at="a3" s={36} c={P.gold}>How many wires and devices?</Say>
    <Say x={100} y={374} at="a4" s={36} c={P.gold}>How fast, how far?</Say>
    <Say x={1380} y={170} at="b1" s={40} c={P.coral}>collect</Say>
    <Say x={1380} y={242} at="b2" s={40} c={P.coral}>interrupt rarely</Say>
    <Say x={1380} y={314} at="b3" s={40} c={P.coral}>don't copy</Say>
    <Tag y={60} />
  </>;
};
