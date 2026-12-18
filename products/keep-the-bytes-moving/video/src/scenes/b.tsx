// Two wires to a computer (S0201–S0206).
import React from 'react';
import {brightness} from '@remotion/effects/brightness';
import {wave} from '@remotion/effects/wave';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx} from '../fx';
import {P} from '../palette';
import {V, fmt} from '../values';
import {Head, Tag, SvgL, Dot, Hut, Pine, Piste, Slope, Say, Pill, Tx, Lab, WireCount, ScopeBox, Trace, tracePts, along, bez, pd, ez, lin, go, pulse, lerp, clamp01, steps, easeIO, Pt} from '../motifs';

// ================================================================ S0201 Mouth to ear
/** a speaking horn: solid, its mouth towards dir */
const Horn: React.FC<{x: number; y: number; dir: 1 | -1; c: string}> = ({x, y, dir, c}) => (
  <g transform={`translate(${x},${y}) scale(${dir},1)`}>
    <rect x={-14} y={-9} width={34} height={18} fill={P.woodHi} />
    <path d="M14,-13 C50,-14 78,-30 104,-56 L104,56 C78,30 50,14 14,13 Z" fill={c} stroke={P.deep} strokeWidth={4} />
    <ellipse cx={104} cy={0} rx={13} ry={56} fill={P.deep} stroke={c} strokeWidth={6} />
  </g>
);
/** an ear trumpet: an open funnel on a bent tube */
const Ear: React.FC<{x: number; y: number; dir: 1 | -1; c: string}> = ({x, y, dir, c}) => (
  <g transform={`translate(${x},${y}) scale(${dir},1)`}>
    <path d="M-16,34 C10,34 14,4 44,2" fill="none" stroke={c} strokeWidth={17} strokeLinecap="round" /><path d="M-16,34 C10,34 14,4 44,2" fill="none" stroke={P.deep} strokeWidth={6} strokeLinecap="round" />
    <path d="M40,-8 C62,-10 82,-24 104,-44 L104,46 C82,26 62,14 40,12 Z" fill={P.deep} stroke={c} strokeWidth={7} strokeLinejoin="round" />
    <path d="M74,-12 q14,12 0,26 M90,-22 q20,22 0,46" fill="none" stroke={rgba(P.snow, 0.5)} strokeWidth={4} strokeLinecap="round" />
  </g>
);
export const S0201: React.FC = () => {
  const S = useS();
  const yT = 560, yR = 800, xl = 632, xr = 1288;
  const p = go(S, 'cross', 34), lift = Math.sin(Math.PI * p) * 120;
  const wireA = bez([xl, yT], [xl + 260, yT - lift], [xr - 260, lerp(yT, yR, p) - lift], [xr, lerp(yT, yR, p)]);   // from the left horn
  const wireB = bez([xl, yR], [xl + 260, yR - lift], [xr - 260, lerp(yR, yT, p) - lift], [xr, lerp(yR, yT, p)]);   // into the left ear
  const bits = V.bytes.H.bits;
  const bad = S.on('bad', 14) && !S.on('cross') ? S.f - S.at('bad', 14) : -1;
  const per = 66, tri = bad >= 0 ? (bad % per) / per : 0;
  const u = tri < 0.45 ? easeLin(tri / 0.45) * 0.478 : lerp(0.478, 0, easeOut((tri - 0.45) / 0.55));
  const hitG = bad >= 0 && tri > 0.43 && tri < 0.62 ? 1 - (tri - 0.43) / 0.19 : 0;
  const flow = S.on('cross', 36) ? S.f - S.at('cross', 36) : -1;
  const run = (pts: Pt[], back: boolean, c: string, o0: number) => flow < 0 ? null : Array.from({length: 9}, (_, i) => {
    const t = flow - o0 - i * 17; if (t < 0) return null;
    const uu = (t % 153) / 84; if (uu > 1) return null;
    const q = along(pts, back ? 1 - uu : uu);
    return <Dot key={c + i} x={q.x} y={q.y} r={18} c={c} bit={bits[i % 8]} o={Math.min(1, uu * 10, (1 - uu) * 10)} />;
  });
  const v = S.on('volt') ? S.sp('volt') : 0;
  // the 5 V plug comes up to the right-hand socket and is turned away
  const a0 = go(S, 'volt', 26, 22), a1 = go(S, 'away', 24);
  const px = lerp(lerp(860, 1200, a0), 800, a1), py = lerp(952, 1000, a1);
  const nope = S.on('volt', 46) ? S.lin('volt', 6, 46) : 0;
  return <>
    <SvgL>
      <Slope id="s201" d="M-20,900 Q960,850 1940,900 L1940,1090 L-20,1090Z" edge="M-20,900 Q960,850 1940,900" y0={870} y1={1080} />
      {S.on('two') ? <g opacity={S.lin('two', 10)}>
        <path d={pd(wireB)} fill="none" stroke={P.ropeHi} strokeWidth={9} strokeLinecap="round" />
        <path d={pd(wireA)} fill="none" stroke={P.deep} strokeWidth={19} /><path d={pd(wireA)} fill="none" stroke={P.ropeHi} strokeWidth={9} strokeLinecap="round" />
      </g> : null}
      <Hut x={285} y={905} s={3.1} c={P.blue} /><Hut x={1635} y={905} s={3.1} c={P.coral} />
      <path d={`M482,900 V${yT - 20}`} stroke={P.woodHi} strokeWidth={16} strokeLinecap="round" /><path d={`M1438,900 V${yT - 20}`} stroke={P.woodHi} strokeWidth={16} strokeLinecap="round" />
      <Horn x={496} y={yT} dir={1} c={P.blue} /><Ear x={496} y={yR} dir={1} c={P.blue} />
      <Horn x={1424} y={yT} dir={-1} c={P.coral} /><Ear x={1424} y={yR} dir={-1} c={P.coral} />
      <Pill x={556} y={yT - 92} c={P.blue} s={32} mono>TX</Pill><Pill x={566} y={yR + 82} c={P.blue} s={32} mono>RX</Pill>
      <Pill x={1364} y={yT - 92} c={P.coral} s={32} mono>TX</Pill><Pill x={1354} y={yR + 82} c={P.coral} s={32} mono>RX</Pill>
      {bad >= 0 ? <g>
        <Dot x={lerp(xl, xr, u)} y={yT} r={21} c={P.blue} /><Dot x={lerp(xr, xl, u)} y={yT} r={21} c={P.coral} />
        {hitG > 0 ? <g opacity={hitG} stroke={P.err} strokeWidth={7} strokeLinecap="round">{[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4 + 0.39; return <line key={i} x1={960 + 46 * Math.cos(a)} y1={yT + 46 * Math.sin(a)} x2={960 + 78 * Math.cos(a)} y2={yT + 78 * Math.sin(a)} />; })}</g> : null}
      </g> : null}
      {S.on('bad') ? <g opacity={S.lin('bad', 10) * (1 - lin(S, 'cross', 10))}><Pill x={960} y={430} c={P.err} s={34}>horn to horn: nobody hears</Pill><Tx x={960} y={yR + 60} s={30} c={C.dim}>ear to ear: nothing to hear</Tx></g> : null}
      {run(wireA, false, P.blue, 0)}{run(wireB, true, P.coral, 6)}
      {S.on('cross', 30) ? <Pill x={960} y={430} c={P.pineHi} s={34} o={S.lin('cross', 10, 30)}>horn to ear, both ways</Pill> : null}
      {v > 0 ? <g opacity={Math.min(1, v * 1.5)}><Pill x={285} y={640} c={P.gold} s={36} mono solid>3 V</Pill><Pill x={1635} y={640} c={P.gold} s={36} mono solid>3 V</Pill></g> : null}
      {S.on('volt', 18) ? <g transform={`translate(${px + (nope > 0 && nope < 1 ? Math.sin(S.f * 2.2) * 8 : 0)},${py}) rotate(${a1 * -14})`} opacity={S.lin('volt', 8, 18) * (1 - 0.35 * a1)}>
        <path d="M-70,0 H-190" stroke={P.err} strokeWidth={10} strokeLinecap="round" />
        <rect x={-74} y={-34} width={112} height={68} rx={12} fill={P.deep} stroke={P.err} strokeWidth={6} /><path d="M38,-15 H66 M38,15 H66" stroke={P.ropeHi} strokeWidth={9} strokeLinecap="round" />
        <Tx x={-18} y={12} s={34} mono c={P.err}>5 V</Tx>
      </g> : null}
      {nope > 0 ? <Pill x={1090} y={952 - 78} c={P.err} s={28} o={nope}>wrong level</Pill> : null}
    </SvgL>
    <Head>Cross the wires</Head>
    <WireCount n={2} at="two" />
    <Tag />
  </>;
};
const easeLin = (t: number) => t, easeOut = (t: number) => 1 - (1 - t) * (1 - t);

// ================================================================ S0202 Bookends (pause)
export const S0202: React.FC = () => {
  const S = useS();
  const cell = 142, x0 = 250, y = 452, amp = 84, data = V.frameH.slice(1, 9);
  const st = go(S, 'start', 20), sp = go(S, 'stop', 20), d = S.on('data') ? S.lin('data', 34) * 8 : 0;
  const chip = (k: string, t: string, x: number, c: string) => S.on(k) ? <Pill x={x} y={742} c={c} s={34} a="start" o={S.lin(k, 8)}>{t}</Pill> : null;
  const bookend = (side: 1 | -1, p: number) => p <= 0 ? null : <g opacity={Math.min(1, p * 2)} transform={`translate(${(side < 0 ? x0 : x0 + 10 * cell) + side * (1 - p) * 130},0)`}>
    <path d={side < 0 ? `M-16,${y - 138} H6 V${y + 118} H${cell - 10} V${y + 138} H-16 Z` : `M16,${y - 138} H-6 V${y + 118} H${-(cell - 10)} V${y + 138} H16 Z`} fill={P.gold} stroke={P.deep} strokeWidth={3} strokeLinejoin="round" />
  </g>;
  return <>
    <SvgL>
      <ScopeBox x={100} y={250} w={1720} h={410} grid={82} />
      {V.frameH.map((b, i) => {
        const edge = i === 0 ? st : i === 9 ? sp : d >= i - 0.5 ? 1 : 0;
        return <g key={i} opacity={edge}>
          <rect x={x0 + i * cell + 5} y={y - 112} width={cell - 10} height={224} rx={8} fill={rgba(i % 9 ? P.blue : P.gold, 0.1)} />
          <Tx x={x0 + (i + 0.5) * cell} y={y + 188} s={40} mono c={i % 9 ? P.blue : P.gold}>{b}</Tx>
        </g>;
      })}
      <Trace bits={data} x={x0 + cell} y={y} cell={cell} amp={amp} upto={d} c={P.blue} sw={8} o={d > 0 ? 1 : 0} />
      {st > 0 ? <path d={`M112,${y - amp} H${x0} V${y + amp} H${x0 + cell}`} fill="none" stroke={P.gold} strokeWidth={8} strokeLinejoin="round" strokeDasharray="760" strokeDashoffset={760 * (1 - st)} /> : null}
      {sp > 0 ? <path d={`M${x0 + 9 * cell},${y + (data[7] ? -amp : amp)} V${y - amp} H1808`} fill="none" stroke={P.gold} strokeWidth={8} strokeLinejoin="round" strokeDasharray="760" strokeDashoffset={760 * (1 - sp)} /> : null}
      {bookend(-1, st)}{bookend(1, sp)}
      {st > 0 ? <Tx x={x0 + cell / 2} y={y - 122} s={30} c={P.gold} o={st}>start</Tx> : null}
      {sp > 0 ? <Tx x={x0 + 9.5 * cell} y={y - 122} s={30} c={P.gold} o={sp}>stop</Tx> : null}
      {d > 0 ? <Tx x={960} y={y - 130} s={28} c={C.dim} o={S.lin('data', 12)}>the letter H, in the order a UART sends it: last bit first</Tx> : null}
      {chip('start', '1 start bit', 100, P.gold)}{chip('data', '8 data bits', 355, P.blue)}{chip('par', 'no parity', 610, P.ropeHi)}{chip('stop', '1 stop bit', 828, P.gold)}
    </SvgL>
    {S.on('stop', 24) ? <Lab x={1078} y={716} s={42} mono wt={800} c={P.snow} o={S.lin('stop', 10, 24)}>= 8N1</Lab> : null}
    {S.on('baud') ? <Say x={100} y={822} at="baud" s={50} c={P.gold}><span style={{fontFamily: MONO, fontWeight: 800}}>{fmt(V.baud)} <span style={{fontFamily: FONT, fontWeight: 600, fontSize: 40}}>baud: bits a second</span></span></Say> : null}
    <Say x={100} y={916} at="q" s={50} c={C.text}><b>How many bytes a second?</b></Say>
    <Head>A byte on the wire</Head>
    <Tag />
    <Ring x={1560} y={826} r={84} />
  </>;
};

// ================================================================ S0203 The toll, then true scale
export const S0203: React.FC = () => {
  const S = useS();
  // ---- the counter
  const cs = 50, pitch = 10 * cs + 50, v = pitch / 62, by = 470, gx = 960;
  const t = S.f, off = t * v - 80;
  const tollOut = 1 - lin(S, 'eth', 14);
  const frames = Array.from({length: 26}, (_, j) => j - 2);
  const dropped: {x: number; y: number; k: number}[] = [];
  let count = 0;
  const cells: React.ReactNode[] = [];
  if (tollOut > 0) frames.forEach(j => {
    const bits = V.frames_hi[((j % 3) + 3) % 3];
    for (let i = 0; i < 10; i++) {
      const x = off - j * pitch - i * cs + 480, fr = i % 9 === 0;
      if (x < -60) continue;
      if (fr && x > gx) {
        const ft = (x - gx) / v, k = Math.round(j * 2 + (i ? 1 : 0));
        const n = k + 4, col = ((n % 9) + 9) % 9, row = Math.floor(n / 9);
        const tx = gx - 4 * 46 + col * 46, ty = 842 - Math.max(0, row) * 46;
        const u = clamp01(ft / 16);
        dropped.push({x: lerp(gx, tx, u), y: lerp(by, ty, u * u), k: n}); count++;
        continue;
      }
      if (x > 1980) continue;
      cells.push(<g key={j + '-' + i}><rect x={x - cs / 2 + 2} y={by - 34} width={cs - 4} height={68} rx={8} fill={fr ? P.gold : rgba(P.blue, 0.25)} stroke={fr ? P.gold : P.blue} strokeWidth={3} />
        {fr ? <Tx x={x} y={by + 10} s={27} mono c={P.ink}>{i ? 1 : 0}</Tx> : <Dot x={x} y={by} r={14} c={P.blue} bit={bits[i]} />}</g>);
    }
  });
  // ---- true scale: px per (byte a second)
  const H0 = 170, H1 = 6, sl = 56;
  const zo = go(S, 'eth', 46, 10) * (1 - go(S, 'slow', 34, sl + 62));
  const mh = H0 * Math.pow(H1 / H0, zo), sc = mh / V.bytes_s, eh = V.eth_bytes_s * sc;
  const ground = 890, top = 330;
  const climb = go(S, 'up', 84, 4) * (1 - go(S, 'slow', 60, sl));
  const cam = climb * (V.eth_bytes_s * (H1 / V.bytes_s) - (ground - top));       // px the camera has climbed
  const alt = Math.min(V.eth_bytes_s, (cam + (ground - top) * climb) / sc);
  const barTop = ground + cam - eh, gY = ground + cam;
  const bars = S.on('eth') ? S.lin('eth', 14, 6) : 0;
  const marks: React.ReactNode[] = [];
  if (bars > 0) for (let m = 1; m <= 110; m++) { const y = gY - m * 1e5 * sc; if (y < -60 || y > 1100) continue; const big = m % 10 === 0; marks.push(<g key={m}><line x1={1010} x2={big ? 1240 : 1050} y1={y} y2={y} stroke={P.ink} strokeWidth={big ? 6 : 3} opacity={0.6} />{big ? <Tx x={1266} y={y + 10} s={30} a="start" mono c={P.snow}>{`${m / 10} million`}</Tx> : null}</g>); }
  const lit = S.on('slow', sl + 92) ? S.lin('slow', 14, sl + 92) : 0;
  return <>
    {tollOut > 0 ? <SvgL style={{opacity: tollOut}}>
      <rect x={-20} y={by + 40} width={1960} height={16} fill={P.rope} /><rect x={-20} y={by + 56} width={1960} height={8} fill={P.deep} />
      {cells}
      {/* the toll booth */}
      <rect x={gx - 96} y={by - 190} width={192} height={120} rx={14} fill={P.blueLo} stroke={P.snow} strokeWidth={5} /><path d={`M${gx - 120},${by - 182} L${gx},${by - 244} L${gx + 120},${by - 182}`} fill="none" stroke={P.snow} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
      <Tx x={gx} y={by - 116} s={42} c={P.snow} wt={800}>toll</Tx>
      <rect x={gx - 72} y={by - 72} width={12} height={112} fill={P.snow} /><rect x={gx + 60} y={by - 72} width={12} height={112} fill={P.snow} />
      <path d={`M${gx - 58},${by + 64} V700 M${gx + 58},${by + 64} V700`} stroke={rgba(P.rope, 0.5)} strokeWidth={4} strokeDasharray="10 12" />
      {dropped.map((q, i) => <rect key={i} x={q.x - 19} y={q.y - 19} width={38} height={38} rx={6} fill={P.gold} stroke={P.deep} strokeWidth={3} />)}
      <path d={`M${gx - 226},700 V874 H${gx + 226} V700`} fill="none" stroke={P.snow} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
      <Tx x={1300} y={by - 70} s={30} c={P.blue} a="start">8 bits of data go on</Tx><Tx x={620} y={by - 70} s={30} c={P.gold} a="end">10 bits arrive</Tx>
    </SvgL> : null}
    {tollOut > 0 ? <div style={{opacity: tollOut}}>
      <div style={{position: 'absolute', left: 100, top: 640, fontFamily: FONT, color: C.text}}>
        <div style={{fontSize: 108, fontWeight: 800, color: C.gold, lineHeight: 1}}>{fmt(V.bytes_s)}</div>
        <div style={{fontSize: 38, fontWeight: 600, marginTop: 6}}>bytes a second</div>
      </div>
      {S.on('ten') ? <Lab x={100} y={830} s={38} mono wt={700} o={S.lin('ten', 10)}>{fmt(V.baud)} ÷ 10 = {fmt(V.bytes_s)}</Lab> : null}
      {S.on('toll') ? <div style={{position: 'absolute', left: 1260, top: 680, opacity: S.lin('toll', 10), fontFamily: FONT}}><div style={{fontSize: 84, fontWeight: 800, color: C.gold, lineHeight: 1}}>{V.overhead}%</div><div style={{fontSize: 34, fontWeight: 600, marginTop: 8, width: 480}}>overhead: 2 bits of every 10 are start and stop</div></div> : null}
    </div> : null}
    {bars > 0 ? <SvgL style={{opacity: bars}}>
      <path d={`M-20,${gY} H1940 V${gY + 400} H-20 Z`} fill={P.slope} /><path d={`M-20,${gY} H1940`} stroke={P.snow} strokeWidth={5} />
      <rect x={1010} y={Math.max(-80, barTop)} width={230} height={Math.max(0, Math.min(gY, 1180) - Math.max(-80, barTop))} fill={P.coral} />
      {marks}
      {barTop > -80 ? <g><rect x={996} y={barTop - 6} width={258} height={14} rx={6} fill={P.snow} /><Pill x={1126} y={barTop - 46} c={P.coral} s={34}>the end of the bar</Pill></g> : null}
      {/* the match */}
      {gY < 1200 ? <g>
        <rect x={760 - Math.max(2.5, mh * 0.045)} y={gY - mh} width={Math.max(5, mh * 0.09)} height={mh} fill={P.woodHi} rx={2} />
        {mh > 20 ? <ellipse cx={760} cy={gY - mh} rx={mh * 0.075} ry={mh * 0.115} fill={lit > 0 ? P.gold : P.err} /> : null}
        {lit > 0 ? <path d={`M760,${gY - mh - 96 * lit} q44,56 26,90 q-26,30 -52,0 q-18,-34 26,-90`} fill={P.gold} opacity={lit} /> : null}
        <path d={`M640,${gY - mh / 2 - 60} Q690,${gY - mh / 2 - 46} ${736 - mh * 0.04},${gY - mh / 2 - 8}`} fill="none" stroke={P.gold} strokeWidth={6} strokeLinecap="round" /><polygon points={`${746 - mh * 0.04},${gY - mh / 2 - 2} ${718 - mh * 0.04},${gY - mh / 2 - 8} ${732 - mh * 0.04},${gY - mh / 2 - 28}`} fill={P.gold} />
        <Tx x={624} y={gY - mh / 2 - 84} s={46} a="end" c={P.gold} wt={800}>{fmt(V.bytes_s)}</Tx><Tx x={624} y={gY - mh / 2 - 46} s={30} a="end">serial, bytes a second</Tx>
        <Tx x={1126} y={gY + 54} s={34} c={P.coral}>100 Mb Ethernet</Tx><Tx x={760} y={gY + 54} s={34} c={P.gold}>serial</Tx>
      </g> : null}
      {/* how far up we are: the whole bar in miniature */}
      <g><rect x={1696} y={330} width={30} height={560} rx={8} fill={rgba(P.coral, 0.35)} stroke={P.coral} strokeWidth={3} />
        <rect x={1684} y={lerp(880, 330, alt / V.eth_bytes_s)} width={54} height={10} rx={4} fill={P.snow} />
        <Tx x={1711} y={300} s={26} c={C.dim}>the whole bar</Tx></g>
    </SvgL> : null}
    {bars > 0 ? <div style={{opacity: bars}}>
      <div style={{position: 'absolute', left: 100, top: 210, fontFamily: FONT}}>
        <div style={{fontSize: 34, fontWeight: 600}}>100 Mb Ethernet ≈ <b style={{color: P.coral}}>11 MB a second</b></div>
        <div style={{fontSize: 28, fontWeight: 500, color: C.dim, marginTop: 8}}>drawn to scale: over 5,700 to 1</div>
        <div style={{fontSize: 28, fontWeight: 600, color: P.gold, marginTop: 10}}>small b: bits · capital B: bytes</div>
        {climb > 0.001 ? <div style={{marginTop: 22, fontFamily: MONO, fontWeight: 800, fontSize: 64, color: P.snow}}>{fmt(Math.round(alt / 1000) * 1000)}</div> : null}
      </div>
    </div> : null}
    <Head>1,920, and the toll</Head>
    <Tag t="illustration, to scale" />
  </>;
};

// ================================================================ S0204 Down the mountain (wave)
export const S0204: React.FC = () => {
  const S = useS();
  const cb = V.cable, X0 = 330, X1 = 1620, W = X1 - X0, pxV = 13.5;
  const yH = 428, yL = 826;                                                // 0 V of each lane
  const stream = [...V.frames_hi[0], ...V.frames_hi[1], ...V.frames_hi[2]];
  const cell = 34;
  const front = S.on('dist', -20) ? go(S, 'dist', 92, -20) * W * 1.02 : 46;
  const roll = S.on('dist', -20) ? (Math.min(S.f, S.at('old')) - S.at('dist', -20)) * 5.4 : 0;
  const bitAt = (u: number) => stream[((Math.floor(u / cell) % stream.length) + stream.length) % stream.length];
  // the level at x: the bits of 'hi!' moving right, worn down and rounded off with distance
  const level = (x: number, kind: 'lo' | 'hi') => {
    const m = x / W * cb.end_m, k = Math.exp(-m / cb.loss_m), w = 3 + (x / W) * cell * 1.15; let s = 0; const N = 41;
    for (let i = 0; i < N; i++) { const b = bitAt(roll - x + 4000 * cell * 30 + (i / (N - 1) - 0.5) * w); s += kind === 'lo' ? b * cb.low_v : (b ? -cb.high_v : cb.high_v); }
    return s / N * k;
  };
  const path = (kind: 'lo' | 'hi', y0: number) => { const pts: Pt[] = []; for (let x = 0; x <= Math.min(front, W); x += 3) pts.push([x, y0 - level(x, kind) * pxV]); return pts.length > 1 ? pd(pts) : ''; };
  const bx = X0, byy = 250, bw = W + 40, bh = 640;
  const w0 = S.at('dist', -20), w1 = S.at('m15', 70);
  const on = S.f >= w0 && S.f < w1;
  const amp = on ? Math.min(1, (S.f - w0) / 30, (w1 - S.f) / 30) * 9 : 0;
  const lost = cb.low_lost_m / cb.end_m * W;
  const show = lin(S, 'rs', 12);
  const traces = <svg width={bw} height={bh} style={{position: 'absolute', left: 0, top: 0}}>
    <path d={path('hi', yH - byy)} fill="none" stroke={P.gold} strokeWidth={6} strokeLinejoin="round" opacity={show} />
    <path d={path('lo', yL - byy)} fill="none" stroke={P.blue} strokeWidth={6} strokeLinejoin="round" />
  </svg>;
  const band = cb.readable_v * pxV;
  return <>
    <SvgL>
      <Slope id="s204" d="M-20,930 C500,925 900,950 1940,1010 L1940,1090 L-20,1090Z" edge="M-20,930 C500,925 900,950 1940,1010" y0={930} y1={1080} />
      {/* the two lanes of cable */}
      <rect x={X0 - 34} y={yH - 186} width={W + 64} height={372} rx={26} fill={rgba(P.deep, 0.75)} stroke={C.line} strokeWidth={3} opacity={0.35 + 0.65 * show} />
      <rect x={X0 - 34} y={yL - 86} width={W + 64} height={130} rx={26} fill={rgba(P.deep, 0.75)} stroke={C.line} strokeWidth={3} />
      <line x1={X0 - 20} x2={X1} y1={yH} y2={yH} stroke={rgba(P.rope, 0.5)} strokeWidth={2} /><line x1={X0 - 20} x2={X1} y1={yL} y2={yL} stroke={rgba(P.rope, 0.5)} strokeWidth={2} />
      {S.on('dist', -20) ? <g opacity={S.lin('dist', 12, -20)}>
        {[yH - band, yH + band, yL - band].map(y => <line key={y} x1={X0} x2={X1} y1={y} y2={y} stroke={P.err} strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round" />)}
        <Tx x={X1 + 44} y={yL - 20} s={27} a="start" c={P.err}>still</Tx><Tx x={X1 + 44} y={yL + 12} s={27} a="start" c={P.err}>readable?</Tx>
      </g> : null}
      {show > 0 ? <g opacity={lin(S, 'v12', 10)}><Tx x={X0 - 48} y={yH - 152} s={32} mono a="end" c={P.gold}>+12 V</Tx><Tx x={X0 - 48} y={yH + 174} s={32} mono a="end" c={P.gold}>−12 V</Tx><Tx x={X0 - 48} y={yH + 10} s={28} mono a="end" c={C.dim}>0</Tx></g> : null}
      <Tx x={X0 - 48} y={yH + 70} s={27} a="end" c={P.gold} o={show}>RS-232</Tx>
      <Tx x={X0 - 48} y={yL - 32} s={32} mono a="end" c={P.blue}>3 V</Tx><Tx x={X0 - 48} y={yL + 12} s={28} mono a="end" c={C.dim}>0</Tx>
    </SvgL>
    <Fx x={bx} y={byy} w={bw} h={bh} effects={on && amp > 0.05 ? [wave({direction: 'horizontal', amplitude: amp, wavelength: 210, phase: -(S.f - w0) * 0.16})] : []}>{traces}</Fx>
    <SvgL>
      {front > lost + 30 ? <g opacity={clamp01((front - lost - 30) / 80)}><path d={`M${X0 + lost},${yL - 96} V${yL - 24}`} stroke={P.err} strokeWidth={5} /><polygon points={`${X0 + lost - 12},${yL - 32} ${X0 + lost + 12},${yL - 32} ${X0 + lost},${yL - 12}`} fill={P.err} /><Pill x={X0 + lost} y={yL - 122} c={P.err} s={28}>3 V is lost here</Pill></g> : null}
      {S.on('m15') ? <g opacity={S.lin('m15', 10)}><rect x={X1 - 8} y={yH + 170} width={16} height={400} rx={5} fill={P.woodHi} /><rect x={X1 - 8} y={yH + 170} width={16} height={400} rx={5} fill="none" stroke={P.woodLo} strokeWidth={3} /><Pill x={X1} y={950} c={P.snow} s={38} solid>15 m</Pill></g> : null}
    </SvgL>
    <Say x={100} y={178} at="v12" s={30} c={P.gold}><span><b>RS-232:</b> ±12 V, and a 1 is the low level</span></Say>
    {S.on('m15', 24) ? <Say x={860} y={178} at="m15" d={24} s={30} c={P.snow}>about 15 m; on special cable, about 20 × further</Say> : null}
    <Head>The long-distance version</Head>
    <Tag t="illustration, for example" />
  </>;
};

// ================================================================ S0205 Getting dressed for the cold
export const Dressed: React.FC<{x: number; y: number; s: number; on: number[]; rot?: number; c?: string}> = ({x, y, s, on, rot = 0, c = P.blue}) => {
  // on[k] (1..7) is how far layer k's garment is on; 7 is worn closest to the message, 1 is the boots
  const g = (k: number, dy: number, el: React.ReactNode) => on[k] > 0 ? <g opacity={Math.min(1, on[k] * 1.6)} transform={`translate(0,${(1 - on[k]) * dy})`}>{el}</g> : null;
  const body = (r: number, y0: number, fill: string, extra?: React.ReactNode) => <g><path d={`M${-Math.sqrt(r * r - y0 * y0)},${y0} A${r},${r} 0 0 0 ${Math.sqrt(r * r - y0 * y0)},${y0} Q0,${y0 + 34} ${-Math.sqrt(r * r - y0 * y0)},${y0} Z`} fill={fill} stroke={P.deep} strokeWidth={4} strokeLinejoin="round" />{extra}</g>;
  return <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
    {g(1, 60, <g>{[-1, 1].map(k => <path key={k} d={k < 0 ? 'M-62,92 V140 H-92 Q-104,140 -100,160 H-20 V92 Z' : 'M62,92 V140 H92 Q104,140 100,160 H20 V92 Z'} fill={P.woodHi} stroke={P.deep} strokeWidth={4} strokeLinejoin="round" />)}<path d="M-64,102 H-18 M18,102 H64" stroke={P.snow} strokeWidth={12} strokeLinecap="round" /></g>)}
    <circle r={90} fill={c} stroke={P.deep} strokeWidth={4} />
    {g(7, -60, body(93, 12, '#e8eef3'))}
    {g(6, -60, body(98, 6, '#8fb9d8', <path d="M-30,26 L0,40 L30,26 M0,44 V92" fill="none" stroke={P.deep} strokeWidth={4} />))}
    {g(5, -60, body(105, 10, P.pineHi, <path d="M-78,54 Q0,104 78,54 M-60,76 Q0,120 60,76" fill="none" stroke={P.pineLo} strokeWidth={7} strokeDasharray="10 8" />))}
    {g(3, -70, <g>{body(120, 4, '#7d4a63')}<path d="M0,30 V118" stroke={P.deep} strokeWidth={5} />{[52, 76, 100].map(yy => <circle key={yy} cx={14} cy={yy} r={5.5} fill={P.gold} />)}<rect x={-84} y={58} width={44} height={10} rx={5} fill={P.deep} opacity={0.5} /><rect x={40} y={58} width={44} height={10} rx={5} fill={P.deep} opacity={0.5} /></g>)}
    {g(4, -60, <g><path d="M-100,0 Q0,52 100,0 L102,24 Q0,78 -102,24 Z" fill={P.gold} stroke={P.deep} strokeWidth={4} strokeLinejoin="round" /><path d="M44,36 L70,30 L84,104 L52,108 Z" fill={P.gold} stroke={P.deep} strokeWidth={4} strokeLinejoin="round" /><path d="M57,108 v12 M68,106 v12 M79,104 v12" stroke={P.gold} strokeWidth={5} /></g>)}
    {g(2, -70, <g><path d="M-74,-52 Q-66,-132 0,-134 Q66,-132 74,-52 Z" fill={P.coral} stroke={P.deep} strokeWidth={4} /><rect x={-84} y={-66} width={168} height={28} rx={14} fill={P.snow} stroke={P.deep} strokeWidth={4} /><circle cy={-142} r={19} fill={P.snow} stroke={P.deep} strokeWidth={4} /></g>)}
    <text y={2} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} fill={P.deep}>hi</text>
  </g>;
};
export const S0205: React.FC = () => {
  const S = useS();
  const L = [
    {n: 1, t: 'physical', w: 'the wire: how many, what voltage, what speed', e: 'a cable', at: 'l1', g: 'boots'},
    {n: 2, t: 'data link', w: 'how bytes flow', e: 'Ethernet', at: 'l2', g: 'hat'},
    {n: 3, t: 'network', w: 'how a message finds its address', e: 'IP', at: 'l3', g: 'coat'},
    {n: 4, t: 'transport', w: 'how it survives a glitch', e: 'TCP', at: 'l4', g: 'scarf'},
    {n: 5, t: 'session', w: 'keeping a connection open', e: 'sockets', at: 'l5', g: 'jumper'},
    {n: 6, t: 'presentation', w: 'how the data is written', e: 'encryption', at: 'l5', g: 'shirt'},
    {n: 7, t: 'application', w: 'what to say, when a button\'s pressed', e: 'a web request', at: 'l5', g: 'vest'},
  ];
  const on = [0, ...L.map(l => S.on('d' + l.n) ? S.sp('d' + l.n, 0, {damping: 17}) : 0)];
  const two = go(S, 'two', 26);
  const down = S.on('more', -18) ? S.f - S.at('more', -18) : 0;
  const uA = clamp01(down / 150) * 0.62, uB = clamp01(down / 40);
  const rowH = 104, yB = 872;
  const cur = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'].findIndex(k => S.on(k)) + 1;   // the latest garment put on
  return <>
    <SvgL>
      <Slope id="s205" d="M-20,560 C400,480 1000,300 1940,350 L1940,1090 L-20,1090 Z" edge="M-20,560 C400,480 1000,300 1940,350" y0={300} y1={1080} />
      {two > 0 ? <g opacity={two}><Piste x0={1250} w0={190} y0={430} x1={1230} w1={300} y1={1000} /><Piste x0={1650} w0={190} y0={400} x1={1680} w1={300} y1={1000} /></g> : null}
      {S.on('d7', -16) ? <Dressed x={lerp(1420, lerp(1250, 1232, uA), two)} y={lerp(640, lerp(430, 880, uA), two)} s={lerp(1.75, lerp(0.85, 1.0, uA), two)} on={on} rot={down > 0 ? Math.sin(down * 0.42) * 9 : 0} /> : null}
      {two > 0 ? <g opacity={two}><Dressed x={lerp(1650, 1678, uB)} y={lerp(400, 850, uB * uB)} s={lerp(0.85, 1.05, uB)} on={[0, 1, 1, 0, 0, 0, 0, 0]} c={P.gold} /><Pill x={1250} y={226} c={P.blue} s={30}>seven layers</Pill><Pill x={1650} y={226} c={P.gold} s={30}>serial: two</Pill></g> : null}
      {L.map(l => on[l.n] > 0 && two < 0.3 ? <g key={l.n} opacity={Math.min(1, on[l.n]) * (1 - two * 3)}><Pill x={1806 - (l.n % 2) * 18} y={1000 - l.n * 72} c={P.snow} s={27} a="end">{l.g}</Pill></g> : null)}
    </SvgL>
    {L.map((l, i) => {
      if (!S.on(l.at, l.n > 5 ? (l.n - 5) * 8 : 0) && !S.on(0)) return null;
      const sayD = l.n > 5 ? (l.n - 5) * 8 : 0, told = lin(S, l.at, 10, sayD), dr = Math.min(1, on[l.n]);
      const lowTwo = S.on('two') ? (l.n <= 2 ? 1 : 0.4) : 1;
      const c = S.on('two') && l.n <= 2 ? P.gold : P.blue;
      return <React.Fragment key={i}><div style={{position: 'absolute', left: 100, top: yB - i * rowH + 18, width: 880, height: rowH - 12, borderRadius: 14, background: '#142334'}} /><div style={{position: 'absolute', left: 100, top: yB - i * rowH + 18, width: 880, height: rowH - 12, boxSizing: 'border-box', borderRadius: 14, background: rgba(P.deep, 0.6 + 0.2 * told), border: `3px solid ${rgba(c, 0.25 + 0.6 * Math.max(told * (cur === 0 ? 1 : 0.4), dr))}`, opacity: (0.45 + 0.55 * told) * lowTwo, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 20, fontFamily: FONT}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 36, color: c, width: 28}}>{l.n}</div>
        <div style={{flex: 1}}><div style={{fontSize: 33, fontWeight: 800, lineHeight: 1.1}}>{l.t}</div><div style={{fontSize: 26, fontWeight: 500, color: C.dim, opacity: told, lineHeight: 1.2}}>{l.w}</div></div>
        <div style={{fontSize: 30, fontWeight: 700, color: P.snow, opacity: dr}}>{l.e}</div>
      </div></React.Fragment>;
    })}
    <Head>Layers</Head>
    <Tag />
  </>;
};

// ================================================================ S0206 Phosphor (brightness)
const PH = '#58b99c';
const Phosphor: React.FC<{bits: number[]; x: number; y: number; cell: number; amp: number; p: number}> = ({bits, x, y, cell, amp, p}) => {
  // p: cells traced. The whole trace glows faintly; the last few cells flare, through brightness(), and fade behind the dot
  const n = bits.length, live = p > 0 && p < n + 7;
  const W = n * cell + 80, H = amp * 2 + 80;
  const dot = tracePts(bits, x, y, cell, amp, Math.min(p, n)).slice(-1)[0];
  const seg = (a: number, b: number, o: number) => { const lo = Math.max(0, p - a), hi = Math.min(n, p - b); if (hi <= lo) return null; return <Trace key={a} bits={bits} x={40} y={H / 2} cell={cell} amp={amp} from={lo} upto={hi} c={PH} sw={9} o={o} />; };
  return <>
    <SvgL><Trace bits={bits} x={x} y={y} cell={cell} amp={amp} upto={Math.min(p, n)} c={PH} sw={7} o={p > 0 ? 0.8 : 0} /></SvgL>
    {live ? <Fx x={x - 40} y={y - H / 2} w={W} h={H} effects={[brightness({amount: 0.42})]}>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>{seg(7, 5, 0.25)}{seg(5, 3, 0.5)}{seg(3, 1.2, 0.8)}{seg(1.2, 0, 1)}</svg>
    </Fx> : null}
    {p > 0 && p < n ? <SvgL><circle cx={dot[0]} cy={dot[1]} r={26} fill={rgba('#c9ffec', 0.28)} /><circle cx={dot[0]} cy={dot[1]} r={12} fill="#effff9" /></SvgL> : null}
  </>;
};
export const S0206: React.FC = () => {
  const S = useS();
  const cell = 58, x = 236, y1 = 392, y2 = 704, amp = 56;
  const p1 = S.on('hel') ? (S.f - S.at('hel')) / 4.2 : 0, p2 = S.on('uu') ? (S.f - S.at('uu')) / 4.6 : 0;
  const grp = (s: string, y: number, p: number, hot: (i: number) => number) => s.split('').map((ch, i) => {
    const o = clamp01((p - i * 8) / 3), b = V.bytes[ch];
    return <g key={i} opacity={o}>
      <Tx x={x + (i * 8 + 4) * cell} y={y - amp - 34} s={36} c={hot(i) ? P.gold : P.snow} mono>{`${ch} = ${b.hex}`}</Tx>
      {b.bits.map((v, k) => <Tx key={k} x={x + (i * 8 + k + 0.5) * cell} y={y + amp + 46} s={30} mono c={hot(i) ? P.gold : C.dim}>{v}</Tx>)}
      {i ? <line x1={x + i * 8 * cell} x2={x + i * 8 * cell} y1={y - amp - 24} y2={y + amp + 54} stroke={rgba(P.rope, 0.5)} strokeWidth={3} strokeDasharray="6 8" /> : null}
    </g>;
  });
  const z = lin(S, 'zero', 12) * (1 - lin(S, 'uu', 12)), clk = lin(S, 'clk', 30), c3 = lin(S, 'three', 24);
  const code = (k: string, a: string, i: number) => S.on(k) ? <div style={{position: 'absolute', left: 236 + i * 350, top: 886, opacity: S.lin(k, 8), fontFamily: MONO, fontWeight: 700, fontSize: 42, color: P.snow}}>&#39;{a}&#39; = <span style={{color: P.gold}}>{V.bytes[a].hex}</span></div> : null;
  return <>
    <SvgL>
      <ScopeBox x={100} y={190} w={1720} h={816} grid={62} />
      {z > 0 ? [0, 8, 16].map(i => <rect key={i} x={x + i * cell + 3} y={y1 - amp - 20} width={cell - 6} height={amp * 2 + 80} rx={10} fill={rgba(P.gold, 0.24 * z)} stroke={rgba(P.gold, z)} strokeWidth={4} />) : null}
      {grp('Hel', y1, p1, i => i === 0 && S.on('h') && !S.on('zero') ? 1 : 0)}{grp('UU3', y2, p2, i => i === 2 && S.on('three') && !S.on('c0') ? 1 : 0)}
    </SvgL>
    <Phosphor bits={V.trace_hel} x={x} y={y1} cell={cell} amp={amp} p={p1} />
    <Phosphor bits={V.trace_uu3} x={x} y={y2} cell={cell} amp={amp} p={p2} />
    <SvgL>
      {clk > 0 ? <Trace bits={V.clock} x={x} y={y2} cell={cell} amp={amp} upto={16 * clk} c={P.gold} sw={5} dash="13 12" /> : null}
      {clk > 0 ? <Pill x={x + 24 * cell + 76} y={y2 - 30} c={P.gold} s={27} o={clk}>clock</Pill> : null}
      {c3 > 0 ? <Trace bits={V.clock.slice(0, 4)} x={x + 16 * cell} y={y2} cell={cell * 2} amp={amp} upto={4 * c3} c={P.coral} sw={5} dash="13 12" /> : null}
      {c3 > 0 ? <Pill x={x + 24 * cell + 76} y={y2 + 30} c={P.coral} s={22} o={c3}>half speed</Pill> : null}
      {p1 > 0 ? <Tx x={1790} y={976} s={25} a="end" c={C.dim} wt={600} o={lin(S, 'hel', 12)}>drawn first bit first; a UART sends the last bit first</Tx> : null}
      {S.on('h') ? <Tx x={168} y={y1 + 10} s={30} c={C.dim}>Hel</Tx> : null}{S.on('uu', 10) ? <Tx x={168} y={y2 + 10} s={30} c={C.dim}>UU3</Tx> : null}
    </SvgL>
    {code('c0', '0', 0)}{code('cA', 'A', 1)}{code('ca', 'a', 2)}
    <Head>Make it easy to see</Head>
    <Tag />
  </>;
};
