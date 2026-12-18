// Placing letters, refreshing, sharing glyphs; then erasing, packing and weighing flash (S0304 to S0306, S0401 to S0404).
import React from 'react';
import {tear} from '@remotion/effects/tear';
import {C, FONT, H, MONO, Ring, Svg, rgba, rnd, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {M} from '../palette';
import {V, n0} from '../values';
import {glyph, stitches} from '../pixfont';
import {Bobbin, Head, Lab, Lines, MillPlan, P2, Plank, Slip, Spool, Tag, Term, Thread, Tx, Weave, clamp01, crv, ez, hang, io, lerp, lin, mix, pulse, rgbaM, shade, since, steps, win} from '../motifs';

/** one letter as a 5 × 7 patch of stitches, its top-left at (x, y) */
const Letter: React.FC<{ch: string; x: number; y: number; cell: number; c?: string; rot?: number; o?: number}> = ({ch, x, y, cell, c = M.gold, rot = 0, o = 1}) => { const g = glyph(ch); return <g transform={`translate(${x},${y}) rotate(${rot}, ${cell * 2.5}, ${cell * 3.5})`}><Weave x={0} y={0} rows={7} cols={5} cell={cell} back={null} o={o} color={(r, k) => g[r][k] === '#' ? c : null} /></g>; };

// ================================================================ S0304 Put the letter in its place
export const S0304: React.FC = () => {
  const S = useS();
  const P = V.place, cell = 22, FX = 130, FY = 304, cw = 6 * cell, rh = 9 * cell, ox = FX + 36, oy = FY + 30;
  const W = 6 * cw + 60, HH = 2 * rh + 36;
  const home = (r: number, c: number): P2 => [ox + c * cw, oy + r * rh];
  const t0 = S.at('co'), each = (S.at('se') - S.at('co') - 6) / 7;
  const drop = (i: number) => i === 0 ? io(S, 'co', 16) : clamp01((S.f - t0 - 10 - i * each) / 9);
  const spin = io(S, 'up', 34), ang = 180 * spin, lift = Math.sin(spin * Math.PI) * 20, sz = 1 - 0.42 * Math.sin(spin * Math.PI);
  const right = (i: number) => io(S, 'fn', 16, 14 + i * 5);
  const tray = (i: number): P2 => [1000 + (i % 4) * 130, 330];
  const cur = !S.on('co') ? 0 : Math.min(7, Math.max(0, Math.floor((S.f - t0 - 10) / each)));
  const [ch0, r0, c0] = P.cells[cur];
  const origin = S.on('or') && !S.on('up') ? (Math.floor(since(S, 'or') / 46) % 2) : 0;
  const cxF = FX + W / 2, cyF = FY + HH / 2;
  const steps_ = ['the text', 'the character', 'its glyph', 'where it goes', 'copy into the buffer', 'send the buffer'];
  const sc = ['t0', 'ch', 'gl', 'wh', 'co', 'se'];
  const sent = win(S, 'se', 'or', 12);
  return <>
    <H>Put the letter in its place</H>
    <Svg>
      <g transform={`translate(${cxF},${cyF + lift}) rotate(${ang}) scale(${sz}) translate(${-cxF},${-cyF})`}>
        {/* the tapestry frame */}
        <rect x={FX - 30} y={FY - 30} width={W + 60} height={HH + 60} rx={12} fill={M.wood} stroke={M.woodLo} strokeWidth={5} /><rect x={FX} y={FY} width={W} height={HH} fill={mix('#1c212d', '#3a4460', sent)} stroke={M.woodLo} strokeWidth={4} />
        {Array.from({length: 24}, (_, i) => <g key={i}><circle cx={FX + 14 + i * (W - 28) / 23} cy={FY - 14} r={5} fill={M.linenLo} />{i < 8 || i > 15 ? <circle cx={FX + 14 + i * (W - 28) / 23} cy={FY + HH + 14} r={5} fill={M.linenLo} /> : null}</g>)}
        {Array.from({length: 13}, (_, i) => <line key={'v' + i} x1={FX + i * W / 12} y1={FY} x2={FX + i * W / 12} y2={FY + HH} stroke="#2b3242" strokeWidth={3} />)}
        <path d={`M ${FX - 22} ${FY - 22} l 40 0 l -40 40 Z`} fill={M.red} /><rect x={FX + W / 2 - 130} y={FY + HH + 1} width={260} height={27} rx={4} fill={M.linen} /><Tx x={FX + W / 2} y={FY + HH + 22} s={22} c={M.ink}>bottom of the screen</Tx>
      </g>
      {/* letters: from the tray into the frame, turned with it, then righted one by one */}
      {P.cells.map(([ch, r, c], i) => {
        const d = drop(i), [tx, ty] = tray(i), [hx, hy] = home(r, c);
        const shown = i === 0 ? ez(S, 'ch', 12) : i === cur || d > 0 ? 1 : 0;
        if (shown <= 0) return null;
        const x = lerp(1110, hx, d), y = lerp(560, hy, d) - Math.sin(d * Math.PI) * 60; void tx; void ty;
        // the place this letter has once the frame hangs the other way up, before and after the position switch
        const gx = hx + 2.5 * cell, gy = hy + 3.5 * cell, a = ang * Math.PI / 180, rx = cxF + sz * ((gx - cxF) * Math.cos(a) - (gy - cyF) * Math.sin(a)), ry = cyF + lift + sz * ((gx - cxF) * Math.sin(a) + (gy - cyF) * Math.cos(a));
        const q = right(i), fx = spin > 0 ? lerp(rx, gx, q) : x + 2.5 * cell, fy = spin > 0 ? lerp(ry, gy, q) - Math.sin(q * Math.PI) * 30 : y + 3.5 * cell;
        return <Letter key={i} ch={ch} x={fx - 2.5 * cell * sz} y={fy - 3.5 * cell * sz} cell={cell * sz} c={mix(M.gold, M.tealHi, sent * 0.8)} rot={spin > 0 ? lerp(ang, 360, q) : 0} o={shown} />;
      })}
      {S.on('or') && !S.on('up') ? <g>{[[FX, FY, 'top left'], [FX, FY + HH, 'bottom left']].map(([x, y, t], i) => <g key={i} opacity={origin === i ? 1 : 0.25}><circle cx={+x} cy={+y} r={20} fill={C.teal} stroke={M.ink} strokeWidth={4} /><g transform={`translate(${+x + 30},${+y + (i ? 20 : -68)})`}><rect x={0} y={0} width={190} height={46} rx={10} fill={C.teal} /><Tx x={95} y={33} s={30} mono c={M.ink}>0, 0 is…?</Tx></g></g>)}</g> : null}
    </Svg>
    {/* the string of text, and the two numbers for the letter in hand */}
    <div style={{position: 'absolute', left: 130, top: 856, fontFamily: MONO, fontSize: 44, fontWeight: 800, background: C.panel, border: `3px solid ${C.line}`, borderRadius: 12, padding: '10px 26px', whiteSpace: 'pre'}}>{P.text.join(' ').split('').map((ch, i) => { const k = i < 4 ? i : i - 1; const on = ch !== ' ' && S.on('ch') && !S.on('se') && k === cur; return <span key={i} style={{color: on ? C.gold : C.text, textDecoration: on ? 'underline' : undefined}}>{ch}</span>; })}</div>
    {S.on('wh') && !S.on('se') ? <Lab x={510} y={866} s={38} mono wt={800} c={C.teal} o={ez(S, 'wh', 10)}>{`'${ch0}' → row ${r0}, column ${c0}`}</Lab> : null}
    <Lines x={1330} y={236} w={500} s={31} step={70} items={steps_.map((t, i) => ({at: sc[i], t: `${i + 1}  ${t}`, c: C.gold, dim: i === 1 || i === 2 || i === 3 || i === 4 ? (S.on('or') ? 0.4 : 0) : S.on('or') ? 0.4 : 0}))} />
    {S.on('gl') && !S.on('co') ? <Lab x={1046} y={740} s={26} c={C.dim} o={ez(S, 'gl', 10)}>its glyph: 5 × 7 dots</Lab> : null}
    {S.on('fn') ? <svg width={500} height={260} style={{position: 'absolute', left: 1330, top: 660, overflow: 'visible', opacity: ez(S, 'fn', 12)}}>
      <circle cx={90} cy={90} r={76} fill={M.ironLo} stroke={M.ironHi} strokeWidth={6} /><g transform={`rotate(${lerp(-60, 60, io(S, 'fn', 16, 8))}, 90, 90)`}><rect x={82} y={24} width={16} height={66} rx={7} fill={M.gold} /></g><circle cx={90} cy={90} r={14} fill={M.goldHi} /><Tx x={26} y={18} s={30} c={C.dim}>↑</Tx><Tx x={156} y={18} s={30} c={C.dim}>↓</Tx><Tx x={190} y={84} a="start" s={34} c={C.gold}>position</Tx><Tx x={190} y={122} a="start" s={26} c={C.text}>one function, one switch</Tx></svg> : null}
    <MillPlan lit="screen" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0305 Don't swap in the middle
export const S0305: React.FC = () => {
  const S = useS();
  const Q = V.horse, cell = 19, X = 110, Y = 290, W = Q.w * cell, HH = Q.h * cell;
  const mid = S.at('mid'), fix = S.at('fix'), walk = S.at('walk');
  // the reading bar: one slow sweep before `mid` (picture 1), one that is caught halfway, then whole ones
  const sweep = 66;
  let bar = 0, top = 1, bot = 1;
  if (S.f < mid) bar = (S.f % sweep) / sweep;
  else if (S.f < fix) { bar = clamp01((S.f - mid) / 56); bot = bar >= 0.5 ? 2 : 1; }
  else { const t = S.f - fix; bar = (t % sweep) / sweep; const n = Math.min(3, 1 + Math.floor(t / sweep)); top = bot = S.f >= walk ? Math.min(4, n) : n; }
  const torn = S.f >= mid && S.f < fix, ripped = torn ? io(S, 'tear', 20) : 0;
  const pic = (r: number) => Q.pics[r < Q.split ? top : bot];
  const ground = Array.from({length: Q.h}, (_, r) => Array.from({length: Q.w}, (_, c) => pic(r)[r][c] === '#' ? (c > 18 && r < 14 && pic(r)[r][c - 1] !== '#' && pic(r)[r].indexOf('#') === c ? '#5b3420' : r < 21 && c === pic(r)[r].indexOf('#') && r > 13 ? '#5b3420' : torn && r >= Q.split && bot === 2 ? '#e0a94f' : '#b4693f') : r > 26 ? '#50684f' : r === 26 ? '#5d7a5b' : '#33405c'));
  const fx = torn && ripped > 0.01 ? [tear({progress: 1.07 * ripped, angle: 90, rotation: 1.2, jaggedness: 12})] : [];
  const swap = !torn && S.f >= fix;
  return <>
    <H>Don't swap in the middle</H>
    <Svg><rect x={X - 22} y={Y - 22} width={W + 44} height={HH + 44} rx={16} fill={M.ironDk} stroke={M.iron} strokeWidth={5} /></Svg>
    <Fx x={X} y={Y} w={W} h={HH} effects={fx}><svg width={W} height={HH}><rect width={W} height={HH} fill="#141926" /><Weave x={0} y={0} rows={Q.h} cols={Q.w} cell={cell} back={null} shine={false} color={(r, c) => ground[r][c]} /></svg></Fx>
    <Svg>
      {!S.on('tear') || S.f >= fix ? <g><rect x={X - 34} y={Y + bar * HH - 5} width={W + 68} height={10} rx={5} fill={M.goldHi} /><rect x={X} y={Y + bar * HH - 46} width={W} height={42} fill={rgba(M.goldHi, 0.12)} /><Head x={X + W + 46} y={Y + bar * HH} a={180} s={18} c={M.goldHi} /></g> : null}
      {torn && S.on('tear') ? <g opacity={ripped}><Tx x={1400} y={Y + HH * 0.25} a="start" s={30} c="#e09a72">the old picture</Tx><Tx x={1400} y={Y + HH * 0.8} a="start" s={30} c={M.goldHi}>the new one</Tx></g> : null}
      {swap ? <g opacity={Math.max(0, 1 - ((S.f - fix) % sweep) / 22)}><rect x={X - 8} y={Y - 8} width={W + 16} height={HH + 16} rx={8} fill="none" stroke={C.teal} strokeWidth={9} /></g> : null}
    </Svg>
    <Lines x={1400} y={250} w={430} s={30} step={150} items={[{at: 't0', t: 'refresh: the screen reads the buffer, top to bottom', dim: torn ? 1 : 0}]} />
    {S.on('tear') && S.f < fix ? null : null}
    <Lab x={1400} y={560} w={440} s={32} wt={800} c={C.red} o={win(S, 'tear', 'fix', 10)}>change it halfway: tearing</Lab>
    <Lab x={1400} y={470} w={430} s={32} wt={800} c={C.teal} o={ez(S, 'fix', 14)}>change it just after a refresh: whole, every time</Lab>
    <MillPlan lit="screen" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0306 One copy of each letter
const CardPunch: React.FC<{ch: string; x: number; y: number; s?: number; hi?: number; o?: number}> = ({ch, x, y, s = 1, hi = 0, o = 1}) => { const g = glyph(ch); return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><rect x={-46} y={-62} width={92} height={124} rx={8} fill={mix('#d9c69c', M.goldHi, hi)} stroke={M.woodLo} strokeWidth={3} /><circle cx={0} cy={-50} r={6} fill={M.dusk} />{g.map((r, i) => [...r].map((v, j) => <circle key={`${i}${j}`} cx={-30 + j * 15} cy={-32 + i * 14} r={5} fill={v === '#' ? '#1d1712' : '#c4b084'} />))}</g>; };
export const S0306: React.FC = () => {
  const S = useS();
  const K = V.cards, rack = K.letters, cell = 8.4;
  const lines = ['meet every', 'thread between', 'these reeds'];
  if (lines.join(' ') !== K.text) throw new Error('S0306 text');
  const hook = (i: number): P2 => [165 + (i % 5) * 112, 350 + Math.floor(i / 5) * 170];
  const win_: P2 = [430, 900], clothX = 860, clothY = 500;
  const letters = lines.flatMap((l, r) => [...l].map((ch, c) => ({ch, r, c}))).filter(l => l.ch !== ' ');
  const at = (l: {r: number; c: number}): P2 => [clothX + 24 + l.c * 6 * cell * 1.22, clothY + 30 + l.r * 11.5 * cell];
  // four requests are served one by one; the rest of the cloth is already stamped, then filled in
  const t0 = S.at('one'), step = 42;
  const turn = Math.floor((S.f - t0) / step), ph = ((S.f - t0) % step) / step;
  const serving = S.f >= t0 && turn < 4 ? K.requests[turn] : null;
  const doneN = S.f < t0 ? 1 : Math.min(5, 1 + Math.max(0, turn) + (ph > 0.6 && turn < 4 ? 1 : 0));
  const rest = S.on('one', step * 4) ? Math.floor((S.f - t0 - step * 4) / 2.2) : 0;
  const n = Math.min(letters.length, doneN + rest);
  const eI = rack.indexOf('e'), [ex, ey] = hook(eI);
  const threads = ez(S, 'fly', 40, 0);
  const out = (ph < 0.3 ? ph / 0.3 : ph > 0.75 ? Math.max(0, 1 - (ph - 0.75) / 0.22) : 1);
  return <>
    <H>One copy of each letter</H>
    <Svg>
      <Plank x={96} y={246} w={590} h={540} c="#4d3826" rx={12} />
      {rack.map((ch, i) => { const [x, y] = hook(i); const away = serving === ch ? out : 0; return <g key={ch}><circle cx={x} cy={y - 52} r={9} fill={M.ironHi} /><CardPunch ch={ch} x={lerp(x, win_[0], away)} y={lerp(y, win_[1] - 6, away)} hi={ch === 'e' ? Math.max(away, S.on('pt') ? 1 : 0) : away} /></g>; })}
      {/* the window */}
      <path d={`M 290 820 h 280 v 160 h -280 Z`} fill="none" stroke={M.wood} strokeWidth={18} /><rect x={268} y={972} width={324} height={22} rx={6} fill={M.woodHi} stroke={M.woodLo} strokeWidth={4} />
      <rect x={clothX} y={clothY} width={14 * 6 * cell * 1.22 + 40} height={300} rx={6} fill="#262c3b" stroke={M.linenLo} strokeWidth={4} strokeDasharray="16 8" />
      {letters.slice(0, n).map((l, i) => { const [x, y] = at(l); return <Letter key={i} ch={l.ch} x={x} y={y} cell={cell} c={l.ch === 'e' ? M.gold : M.linenLo} />; })}
      {serving && ph > 0.45 && ph < 0.62 ? <rect x={at(letters[1 + turn])[0] - 8} y={at(letters[1 + turn])[1] - 8} width={6 * cell + 10} height={8 * cell + 6} rx={6} fill={rgba(M.goldHi, 0.5)} /> : null}
      {/* request slips dropping in */}
      {K.requests.map((ch, i) => { const s0 = t0 + i * step - 14, p = clamp01((S.f - s0) / 14), leave = clamp01((S.f - t0 - i * step) / 12); if (p <= 0 || leave >= 1) return null; return <g key={i} opacity={1 - leave} transform={`translate(${lerp(680, 620, p)},${lerp(760, 890, p)}) rotate(${lerp(30, -6, p)})`}><rect x={-36} y={-30} width={72} height={60} fill={M.linen} stroke={M.inkDim} strokeWidth={2} /><Tx x={0} y={14} s={42} c={M.ink}>{ch}</Tx></g>; })}
      {threads > 0 ? letters.slice(0, n).filter(l => l.ch === 'e').map((l, i) => { const [x, y] = at(l); return <path key={i} d={`M ${ex + 46} ${ey} C ${ex + 300} ${ey - 40 + i * 4}, ${x - 60 + i * 8} ${430 - (i % 4) * 12}, ${x + 2.5 * cell} ${y - 6}`} fill="none" stroke={M.goldHi} strokeWidth={3} pathLength={1} strokeDasharray={`${threads} 1`} opacity={0.75} />; }) : null}
    </Svg>
    <Lab x={860} y={830} s={34} wt={800} c={C.gold} o={ez(S, 'fly', 14, 24)}>{`${K.es} letter e's, one card`}</Lab>
    <Term x={860} y={252} at="fly" word="flyweight" def="many uses, one shared copy" s={32} />
    <Term x={860} y={332} at="fac" word="factory" def="ask for it, don't build it" s={32} />
    {S.on('ask') ? <svg width={300} height={90} style={{position: 'absolute', left: 600, top: 880, overflow: 'visible', opacity: ez(S, 'ask', 12)}}><g transform={`translate(${lerp(120, 70, ez(S, 'ask', 18))},40) rotate(-4)`}><rect x={-80} y={-34} width={190} height={68} fill={M.linen} stroke={M.inkDim} strokeWidth={2} /><Tx x={15} y={11} s={30} c={M.ink}>“e”, please</Tx></g></svg> : null}
    <MillPlan lit="screen" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0401 Erase the lot, then write
export const S0401: React.FC = () => {
  const S = useS();
  const side = V.sector.side, cell = 8.6, fw = side * cell, FX = 930, FY0 = 330;
  // the whole frame lifts, is bleached, and is dyed again
  const lift = io(S, 'er', 24) - io(S, 'er', 24, 96);
  const bleach = io(S, 'er', 34, 26), redye = io(S, 'er', 34, 72);
  const fy = FY0 - 0 + 60 * (1 - lift);
  const potDone = ez(S, 'ee', 20, 24);
  const hue = (i: number) => ['#8c4a3a', '#a5603f', '#7d3f4a'][Math.floor(rnd('sk' + i) * 3)];
  const tr = [38, 27];                                       // the one skein that needs a new colour
  const strip = Array.from({length: side}, (_, r) => r);
  return <>
    <H>Erase the lot, then write</H>
    <Svg>
      {/* the small pot: one skein at a time */}
      <g opacity={0.45 + 0.55 * ez(S, 'ee', 14)}>
        <path d="M 180 560 h 300 l -30 190 q -8 46 -56 46 h -128 q -48 0 -56 -46 Z" fill={M.iron} stroke={M.ironDk} strokeWidth={7} /><ellipse cx={330} cy={560} rx={150} ry={34} fill={M.teal} stroke={M.ironDk} strokeWidth={7} /><path d="M 168 590 q -44 44 4 92 M 492 590 q 44 44 -4 92" fill="none" stroke={M.ironDk} strokeWidth={13} />
        <path d="M 230 800 v 60 M 430 800 v 60" stroke={M.ironDk} strokeWidth={16} /><path d="M 250 866 q 20 -60 34 -20 q 16 -60 40 -8 q 20 -50 34 0 q 20 -40 36 28 Z" fill="#e0883a" />
        {(() => { const d = Math.sin(clamp01((since(S, 'ee') - 4) / 44) * Math.PI) * 130; return <g transform={`translate(0,${d})`}><path d={`M 330 ${240 - d * 0.2} V 330`} stroke={M.ironHi} strokeWidth={7} />{[0, 1, 2, 3, 4].map(i => <ellipse key={i} cx={330} cy={388} rx={56 - i * 9} ry={62 - i * 5} fill="none" stroke={shade(mix('#8c4a3a', M.teal, potDone), i % 2 ? 0.16 : -0.16)} strokeWidth={10} />)}<path d="M 330 326 q -22 6 -20 26 h 40 q 2 -20 -20 -26" fill={M.woodHi} /></g>; })()}
        <path d="M 182 562 a 150 34 0 0 0 296 0 l -4 24 a 146 34 0 0 1 -288 0 Z" fill={M.iron} /><path d="M 182 562 a 150 34 0 0 0 296 0" fill="none" stroke={M.ironHi} strokeWidth={5} />
      </g>
      {/* the vat */}
      <g opacity={0.3 + 0.7 * ez(S, 'fl', 14)} transform="translate(-34,0)">
        <path d={`M 840 ${640} H 1570 L 1540 960 H 870 Z`} fill={M.ironLo} stroke={M.ironDk} strokeWidth={8} />
        <path d={`M ${FX - 20} 230 V ${fy - 20} M ${FX + fw + 20} 230 V ${fy - 20}`} stroke={M.ironHi} strokeWidth={6} /><rect x={880} y={216} width={640} height={18} rx={6} fill={M.iron} />
        <rect x={FX - 30} y={fy - 30} width={fw + 60} height={fw * 0.93 + 50} rx={8} fill={M.woodLo} stroke={M.wood} strokeWidth={10} />
        <g>{strip.map(r => { const bl = clamp01(bleach * 1.6 - (r / side) * 0.6) , rd = clamp01(redye * 1.6 - ((side - r) / side) * 0.6); return <g key={r}>{Array.from({length: 8}, (_, b) => { const base = hue(r * 8 + b); const col = mix(mix(base, '#f3eee2', bl), base, rd); return <path key={b} d={`M ${FX + b * 8 * cell + 3} ${fy + r * cell * 0.93 + 4} h ${8 * cell - 3}`} stroke={col} strokeWidth={cell * 0.8} strokeDasharray={`${cell * 0.62} ${cell * 0.38}`} />; })}</g>; })}</g>
        {S.on('no') ? (() => { const x = FX + tr[1] * cell + 4, y = fy + tr[0] * cell * 0.93; const ok = redye > 0.6 ? 1 : 0; return <g><rect x={x - 4} y={y - 1} width={cell + 4} height={cell + 1} fill={ok ? M.tealHi : bleach > 0.6 ? '#f3eee2' : M.tealHi} opacity={ok || bleach < 0.3 ? 1 : 0.2} /><circle cx={x + 2} cy={y + 3} r={26 + 4 * pulse(S, 'no', 24)} fill="none" stroke={M.goldHi} strokeWidth={5} /></g>; })() : null}
        {/* the liquor hides the lower part of the frame while it is down */}
        <path d={`M 846 ${700} H 1564 L 1540 960 H 870 Z`} fill={mix('#5f3c3a', '#c9c9c2', bleach * (1 - redye))} opacity={0.93 * (1 - lift) } />
        <path d={`M 840 640 H 1570 L 1564 700 H 846 Z`} fill={M.ironLo} opacity={1 - lift} /><path d={`M 838 ${640} H 1572`} stroke={M.ironHi} strokeWidth={8} opacity={1 - lift} />
        <path d={`M 862 ${900} H 1548 L 1540 968 H 870 Z`} fill={M.ironLo} stroke={M.ironDk} strokeWidth={6} />
        <Tx x={1205} y={944} s={30} c={C.text}>{`one sector: ${n0(V.sector.skeins)} skeins`}</Tx>
      </g>
    </Svg>
    <Term x={110} y={890} at="ee" word="EEPROM" def="small, byte by byte" s={29} />
    <Lab x={1600} y={250} w={250} s={30} wt={700} o={ez(S, 'fl', 12)}><span style={{color: C.gold, fontWeight: 800}}>flash</span>: large, erased a sector at a time</Lab>
    <Lab x={1600} y={440} w={250} s={28} c={C.red} o={ez(S, 'no', 12)}>one skein needs a new colour</Lab>
    <Lab x={1600} y={550} w={250} s={28} o={ez(S, 'er', 12, 30)}>so all of them are bleached and dyed again</Lab>
    <Lab x={548} y={330} w={270} s={25} c={C.dim} o={ez(S, 'vol', 14)} style={{background: rgba(C.panel, 0.95), border: `2px solid ${C.line}`, borderRadius: 12, padding: '12px 16px', width: 238}}><span style={{fontFamily: MONO, color: C.text, fontWeight: 700}}>volatile</span> in C is another thing: a variable that can change behind your back</Lab>
    <MillPlan lit="flash" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0402 Pack the pictures
const SW = [M.linenLo, M.red, M.gold, M.teal, '#b5793f'];
const Swatch: React.FC<{i: number; w: number; h: number; x: number; y: number; rot?: number}> = ({i, w, h, x, y, rot = 0}) => <g transform={`translate(${x},${y}) rotate(${rot})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={SW[i]} stroke="rgba(0,0,0,0.5)" strokeWidth={3} /><path d={Array.from({length: Math.floor(h / 12)}, (_, k) => `M ${-w / 2 + 4} ${-h / 2 + 8 + k * 12} H ${w / 2 - 4}`).join('')} stroke={shade(SW[i], -0.22)} strokeWidth={5} strokeDasharray="11 7" /><rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={shade(SW[i], 0.3)} strokeWidth={2} strokeDasharray="5 5" /></g>;
export const S0402: React.FC = () => {
  const S = useS();
  const P = V.pack, X0 = 150, SWd = 1330, k = SWd / P.total, sy = 720;
  const loose: {x: number; y: number; w: number; h: number; r: number}[] = [{x: 210, y: 330, w: 150, h: 120, r: -9}, {x: 420, y: 400, w: 120, h: 160, r: 6}, {x: 250, y: 520, w: 110, h: 110, r: 12}, {x: 600, y: 330, w: 130, h: 130, r: -5}, {x: 580, y: 520, w: 200, h: 130, r: 4}];
  const go = (i: number) => io(S, 'pr', 30, 4 + i * 20);
  const press = P.items.reduce((m, _, i) => Math.max(m, pulse(S, 'pr', 16, 4 + i * 20 + 14)), 0);
  const joined = io(S, 'jo', 24);
  const find = ez(S, 'li', 18, 10), heart = P.items[1], hx = X0 + (heart.start + heart.bytes / 2) * k;
  return <>
    <H>Pack the pictures</H>
    <Term x={110} y={236} at="pr" word="asset" def="a picture or font the program uses" />
    <Svg>
      {/* the press */}
      <g><rect x={760} y={560} width={26} height={300} fill={M.ironLo} /><rect x={1000} y={560} width={26} height={300} fill={M.ironLo} /><rect x={740} y={540} width={306} height={34} rx={8} fill={M.iron} stroke={M.ironDk} strokeWidth={4} /><rect x={880} y={470 + press * 50} width={26} height={130} fill={M.ironHi} /><rect x={800} y={596 + press * 52} width={186} height={44} rx={6} fill={M.iron} stroke={M.ironDk} strokeWidth={4} /><circle cx={893} cy={470 + press * 50} r={34} fill="none" stroke={M.red} strokeWidth={12} /></g>
      <Plank x={120} y={842} w={1390} h={26} c={M.wood} />
      {/* each swatch is fed through and lands at its own offset, its length true to its bytes */}
      {P.items.map((it, i) => { const p = go(i), L = loose[i], w = it.bytes * k, tx = X0 + (it.start + it.bytes / 2) * k; if (p <= 0) return <Swatch key={i} i={i} {...L} rot={L.r} />;
        const a = clamp01(p * 2), b = clamp01(p * 2 - 1), x = b > 0 ? lerp(893, tx, b) : lerp(L.x, 893, a), y = b > 0 ? lerp(740, sy + 60, b) : lerp(L.y, 740, a);
        return <Swatch key={i} i={i} x={x} y={y} w={lerp(L.w, w - 3 * (1 - joined), b)} h={lerp(L.h, 116, b)} rot={L.r * (1 - a)} />; })}
      {P.items.map((it, i) => { const q = ez(S, 'st', 12, i * 4); return q <= 0 ? null : <g key={i} opacity={q}><line x1={X0 + it.start * k} y1={882} x2={X0 + it.start * k} y2={902} stroke={i === 1 ? M.goldHi : C.dim} strokeWidth={4} /><Tx x={X0 + it.start * k + (i === 0 ? 0 : 0)} y={930} s={24} mono c={i === 1 ? C.gold : C.dim} a={i === 0 ? 'start' : 'middle'}>{n0(it.start)}</Tx></g>; })}
      {find > 0 ? <g opacity={find}><rect x={hx - heart.bytes * k / 2 - 6} y={sy - 4} width={heart.bytes * k + 12} height={128} fill="none" stroke={M.goldHi} strokeWidth={8} rx={6} /><path d={`M 1120 ${434} C 1000 ${500}, ${hx + 120} ${560}, ${hx} ${sy - 18}`} fill="none" stroke={M.goldHi} strokeWidth={6} strokeDasharray="14 10" /><Head x={hx} y={sy - 12} a={102} s={18} c={M.goldHi} /></g> : null}
    </Svg>
    {/* the index card */}
    <div style={{position: 'absolute', left: 1130, top: 250, width: 700, background: M.linen, borderRadius: 10, padding: '14px 26px 18px', boxSizing: 'border-box', color: M.ink, boxShadow: '0 12px 28px rgba(0,0,0,0.45)', opacity: ez(S, 'id', 14), fontFamily: MONO, fontSize: 26, fontWeight: 700}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: M.inkDim, display: 'flex', whiteSpace: 'pre'}}><span style={{width: 260}}>identifier</span><span style={{width: 170}}>starts at</span><span>size</span></div>
      {P.items.map((it, i) => <div key={i} style={{display: 'flex', height: 44, lineHeight: '44px', opacity: ez(S, 'id', 10, 8 + i * 8), background: find > 0 && i === 1 ? rgba(M.gold, 0.5 * find) : undefined, marginLeft: -12, paddingLeft: 12, borderRadius: 6}}><span style={{width: 260}}>{it.id}</span><span style={{width: 170, opacity: ez(S, 'st', 10, i * 4)}}>{n0(it.start)}</span><span style={{opacity: ez(S, 'st', 10, i * 4 + 6)}}>{it.dim}</span></div>)}
    </div>
    <Lab x={1130} y={570} s={31} wt={700} o={ez(S, 'id', 12)}>name → identifier → place in flash</Lab>
    <Lab x={1130} y={622} s={31} wt={700} c={C.gold} o={ez(S, 'jo', 12)}>list + one packed file</Lab>
    {S.on('tmp') ? <svg width={420} height={120} style={{position: 'absolute', left: 1100, top: 910, overflow: 'visible', opacity: ez(S, 'tmp', 10)}}><Tag x={250} y={62} t="temporary" s={34} rot={-4} w={290} /><path d="M 136 70 L 378 50" stroke={M.red} strokeWidth={8} pathLength={1} strokeDasharray={`${ez(S, 'tmp', 14, 24)} 1`} /></svg> : null}
    <MillPlan lit="flash" />
    <Illus x={1640} y={170} /><Illus x={1660} y={540} t="for example" at="id" />
  </>;
};

// ================================================================ S0403 Pause: how big is a font?   S0404 Answer
const gBits: [number, number][] = (() => { // a 30 × 40 letter g, drawn with two rings and a tail
  const o: [number, number][] = [];
  for (let y = 0; y < 40; y++) for (let x = 0; x < 30; x++) { const a = Math.hypot((x + 0.5 - 13.5) / 1.02, y + 0.5 - 14.5), stem = x >= 20 && x < 25 && y >= 4 && y < 29, hook = y >= 24 && Math.abs(Math.hypot((x + 0.5 - 14) / 1.1, (y + 0.5 - 27.5)) - 8.2) < 2.5 && (y > 29 || x >= 19); if ((a > 6.2 && a < 10.45) || stem || hook) o.push([x, y]); }
  return o;
})();
const BigG: React.FC<{x: number; y: number; cell: number; grid?: boolean}> = ({x, y, cell}) => <g><rect x={x} y={y} width={30 * cell} height={40 * cell} fill="#20273a" stroke={M.linenLo} strokeWidth={4} />{cell > 6 ? <path d={Array.from({length: 29}, (_, i) => `M ${x + (i + 1) * cell} ${y} v ${40 * cell}`).join('') + Array.from({length: 39}, (_, i) => `M ${x} ${y + (i + 1) * cell} h ${30 * cell}`).join('')} stroke="#2d3650" strokeWidth={1.5} /> : null}{<path d={gBits.map(([a, b]) => `M ${x + a * cell + 1} ${y + b * cell + 1} h ${cell - 2} v ${cell - 2} h ${-(cell - 2)} Z`).join('')} fill={M.gold} />}</g>;
const Hook: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => <path d={`M ${x} ${y} v ${18 * s} a ${9 * s} ${9 * s} 0 1 0 ${-16 * s} ${4 * s}`} fill="none" stroke={M.ironHi} strokeWidth={5 * s} strokeLinecap="round" opacity={o} />;
export const S0403: React.FC = () => {
  const S = useS();
  const F = V.font, c = 12.4, gx = 200, gy = 340;
  // the other hooks go off into the dark, each a little smaller
  const hooks = Array.from({length: F.chars - 1}, (_, i) => { const row = i % 3, d = Math.floor(i / 3), q = 1 / (1 + d * 0.085); return {x: 720 + 440 * (1 - q) / 0.72, y: 290 + row * 190 * q + (1 - q) * 220, s: 1.35 * q, o: Math.pow(q, 2.1)}; });
  return <>
    <H>How big is a font?</H>
    <Svg>
      <path d={`M 130 286 H 620`} stroke={M.ironLo} strokeWidth={14} strokeLinecap="round" /><Hook x={392} y={286} s={1.4} />
      <BigG x={gx} y={gy} cell={c} />
      {S.on('n94') ? hooks.map((h, i) => <Hook key={i} x={h.x} y={h.y} s={h.s} o={h.o * ez(S, 'n94', 10, Math.floor(i / 3) * 1.2)} />) : null}
      {S.on('n94') ? [0, 1, 2].map(r => <path key={r} d={`M 690 ${286 + r * 190} L ${hooks[90 + r].x} ${hooks[90 + r].y}`} stroke={M.ironLo} strokeWidth={8} opacity={0.5 * ez(S, 'n94', 14)} />) : null}
      {S.on('dim') ? <g opacity={ez(S, 'dim', 12)}><path d={`M ${gx} ${gy + 40 * c + 26} H ${gx + 30 * c}`} stroke={C.teal} strokeWidth={5} /><Tx x={gx + 15 * c} y={gy + 40 * c + 64} s={30} c={C.teal}>{F.w} dots</Tx><path d={`M ${gx - 26} ${gy} V ${gy + 40 * c}`} stroke={C.teal} strokeWidth={5} /><g transform={`rotate(-90, ${gx - 48}, ${gy + 20 * c})`}><Tx x={gx - 48} y={gy + 20 * c} s={30} c={C.teal}>{F.h} dots</Tx></g></g> : null}
    </Svg>
    <Lines x={1240} y={330} w={640} s={42} step={86} items={[{at: 'n94', t: `${F.chars} characters`}, {at: 'dim', t: `${F.w} × ${F.h} dots`}, {at: 'bit', t: `${F.bits} bits a dot`}]} />
    <Lab x={1240} y={606} s={36} c={C.gold} o={ez(S, 'bit', 14, 30)}>Roughly how many kilobytes?</Lab>
    <Ring x={1330} y={790} r={84} />
    <MillPlan lit="flash" />
    <Illus x={1640} y={170} />
  </>;
};
export const S0404: React.FC = () => {
  const S = useS();
  const F = V.font;
  const fill = (i: number) => ez(S, 't0', 8, 4 + i * 0.42);
  const set = io(S, 'prog', 26, -2), tiny = io(S, 'tiny', 22, 8);
  const swing = S.on('prog', 22) ? Math.exp(-since(S, 'prog', 22) / 16) * Math.cos(since(S, 'prog', 22) * 0.34) : 1;
  // the beam's angle comes from the two weights (values.json)
  const a0 = -F.tiltEmpty, aW = -F.tilt, aT = -F.tiltTiny;
  const ang = set < 1 && !S.on('prog', 22) ? a0 : lerp(lerp(aW, a0, swing), aT, tiny);
  const px = 560, py = 520, arm = 330, rad = ang * Math.PI / 180;
  const Lp: P2 = [px - arm * Math.cos(rad), py - arm * Math.sin(rad)], Rp: P2 = [px + arm * Math.cos(rad), py + arm * Math.sin(rad)];
  const cell = 2.3, cols = 10;
  const rack = (ox: number, oy: number, s: number) => <g transform={`translate(${ox},${oy}) scale(${s})`}>
    <rect x={-300} y={-246} width={600} height={486} rx={8} fill="#39291d" stroke={M.woodHi} strokeWidth={9} />
    {Array.from({length: F.chars}, (_, i) => { const r = Math.floor(i / cols), c = i % cols, v = fill(i), x = -282 + c * 57, y = -228 + r * 47; return <g key={i}><path d={`M ${x + 22} ${y - 6} v 8`} stroke={M.ironHi} strokeWidth={3} /><g opacity={v}><rect x={x} y={y + 2} width={44} height={37} rx={3} fill={i === 0 ? M.gold : mix('#20273a', M.gold, 0.25 + 0.5 * rnd('f' + i))} /><path d={`M ${x + 7} ${y + 12} h ${16 + 14 * rnd('a' + i)} M ${x + 7} ${y + 20} h ${10 + 20 * rnd('b' + i)} M ${x + 7} ${y + 28} h ${14 + 16 * rnd('c' + i)}`} stroke={M.dusk} strokeWidth={4} /></g></g>; })}
  </g>;
  void cell;
  return <>
    <H>About 220 kilobytes</H>
    <Svg>
      {/* the weighing beam */}
      <g opacity={ez(S, 'prog', 14, -8)}>
        <path d={`M ${px - 22} ${py} L ${px - 60} 960 H ${px + 60} L ${px + 22} ${py} Z`} fill={M.ironLo} stroke={M.ironDk} strokeWidth={6} /><rect x={px - 170} y={950} width={340} height={26} rx={8} fill={M.iron} />
        <g transform={`rotate(${ang}, ${px}, ${py})`}><rect x={px - arm - 20} y={py - 15} width={arm * 2 + 40} height={30} rx={12} fill={M.iron} stroke={M.ironDk} strokeWidth={5} /><rect x={px - arm - 10} y={py - 12} width={arm * 2 + 20} height={7} rx={3} fill={M.ironHi} /></g><circle cx={px} cy={py} r={26} fill={M.gold} stroke={M.goldLo} strokeWidth={6} />
        {[Lp, Rp].map(([x, y], i) => <g key={i}><path d={`M ${x} ${y} L ${x - 130} ${y + 170 + 0} M ${x} ${y} L ${x + 130} ${y + 170}`} stroke={M.linenLo} strokeWidth={4} /><path d={`M ${x - 150} ${y + 170} H ${x + 150} Q ${x + 130} ${y + 212} ${x} ${y + 212} Q ${x - 130} ${y + 212} ${x - 150} ${y + 170} Z`} fill={M.iron} stroke={M.ironDk} strokeWidth={5} /></g>)}
        {/* the program, and the tiny font put down beside it */}
        <g transform={`translate(${Rp[0] - 20},${Rp[1] + 170})`}><rect x={-72} y={-100} width={144} height={100} rx={6} fill="#b9966a" stroke={M.woodLo} strokeWidth={4} /><path d="M -72 -56 H 72 M 0 -100 V 0" stroke={M.linen} strokeWidth={5} /><rect x={-64} y={-44} width={128} height={38} rx={4} fill={M.linen} /><Tx x={0} y={-17} s={22} c={M.ink}>the program</Tx></g>
        {S.on('tiny') ? <g transform={`translate(${Rp[0] + 98},${lerp(330, Rp[1] + 170, tiny)})`}><rect x={-15} y={-20} width={30} height={20} rx={3} fill={M.tealHi} stroke={M.tealLo} strokeWidth={3} /></g> : null}
      </g>
      {rack(lerp(560, Lp[0], set), lerp(560, Lp[1] + 170 - 112, set), lerp(1.2, 0.47, set))}
      {set > 0.9 ? <g><Tx x={Lp[0]} y={Lp[1] + 250} s={32} c={C.gold}>{`one font: ${F.kb} KB`}</Tx><Tx x={Rp[0] - 10} y={Rp[1] + 250} s={28} c={C.text}>{`${F.program} KB`}</Tx></g> : null}
      {S.on('tiny', 16) ? <g opacity={ez(S, 'tiny', 12, 18)}><Tx x={Rp[0] + 10} y={Rp[1] + 286} s={26} c={C.teal}>{`+ 8 × 6, grey: ${F.tinyKB} KB`}</Tx></g> : null}
    </Svg>
    <Slip x={1080} y={246} w={760} at="t0" s={26} lines={[{t: `${F.chars} × ${F.w} × ${F.h} × ${F.bits} bits ÷ 8 = ${n0(F.bytes)} B`, at: 't0', d: 8}, {t: <>≈ <b style={{color: '#9b2537'}}>{F.kb} KB</b></>, at: 't0', d: 30, big: true}, {t: `with 25% spare: ${F.spare} KB`, at: 'sp', big: true}]} />
    <Slip x={1080} y={440} w={760} at="send" s={26} title="to send a full screen" lines={[{t: 'dots × bits a dot ÷ bits a second', at: 'send', d: 6, big: true}, {t: `${n0(F.send.dots)} × ${F.send.bits} ÷ ${n0(F.send.rate)} = ${F.send.ms} ms`, at: 'send', d: 70}]} />
    <Illus x={1080} y={630} t="for example" at="send" d={70} /><Illus x={740} y={962} t="for example" at="prog" d={20} />
    <MillPlan lit="flash" />
    <Illus x={1640} y={170} />
  </>;
};
void Bobbin; void Spool; void Thread; void crv; void hang; void lin; void steps; void stitches; void rgbaM;
