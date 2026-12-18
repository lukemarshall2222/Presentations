// Cold open and the questions (S0001–S0104).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {P} from '../palette';
import {V} from '../values';
import {TITLE} from '../script.mjs';
import {BigHill, GroomedTitle, TrailMap, MapItem, WAY} from '../hill';
import {Head, Tag, SvgL, Skier, Dot, Hut, Pine, Piste, Slope, Say, Pill, Tx, Lab, Bell, along, ez, lin, go, pulse, lerp, clamp01, steps, Pt, SS} from '../motifs';

// ================================================================ S0001 The hill at opening time
export const S0001: React.FC = () => {
  const S = useS();
  const huts = {computer: 0.25 + 0.5 * lin(S, 'per', 14), radio: 0.25 + 0.5 * lin(S, 'per', 14, 6), sensor: 0.25 + 0.75 * lin(S, 'sensor', 10), memory: 0.25 + 0.75 * lin(S, 'memory', 10), screen: 0.25 + 0.75 * lin(S, 'screen', 10)};
  const W = ['w1', 'w2', 'w3', 'w4'] as const;
  const lit = (i: number) => { const k = W[i]; if (!S.on(k)) return 0; const nx = W[i + 1]; const dimTo = 0.32; return lerp(0, 1, S.lin(k, 8)) * (nx ? lerp(1, dimTo, lin(S, nx, 14)) : lerp(1, dimTo, lin(S, 'title', 20, -20))); };
  const ways = {track: lit(0), rails: lit(1), rope: lit(2), lanes: lit(3)};
  const q = (k: (typeof W)[number], t: string, x: number, y: number, c: string, i: number) => S.on(k) ? <g opacity={S.lin(k, 8) * lerp(0.55, 1, lit(i))}><Pill x={x} y={y} c={c} s={40}>{t}</Pill></g> : null;
  return <>
    <SvgL>
      <BigHill ways={ways} t={S.on('w1') ? S.f - S.at('w1') : undefined} huts={huts}>
        {q('w1', 'UART?', 330, 440, P.snow, 0)}
        {q('w2', 'SPI?', 1335, 600, P.ropeHi, 1)}
        {q('w3', 'I²C?', 690, 560, P.gold, 2)}
      </BigHill>
      <GroomedTitle p={go(S, 'title', 44)} text={TITLE} y={982} />
    </SvgL>
    <Tag y={60} />
  </>;
};

// ================================================================ S0101 One track, or eight
export const S0101: React.FC = () => {
  const S = useS();
  const bits = V.bytes.H.bits, bits2 = V.bytes.i.bits;
  const gap = 104, yT = 268, y0 = 312, y1 = 860, yB = 918;
  const X = (i: number) => 960 + (i - 3.5) * gap;
  const widen = go(S, 'par', 26);
  const wide = lerp(96, gap * 8, widen);
  const away = go(S, 'par', 20);
  const one = (i: number) => {
    const t = S.on('ser') ? clamp01((S.f - S.at('ser') - i * 14) / 60) : 0;
    const pts: Pt[] = [[X(i), yT], [960, y0 + 4], [960, y1 - 20], [X(i), yB]];
    const q = along(pts, easeRun(t));
    return <Skier key={i} x={q.x} y={q.y + away * 72} r={17} bit={bits[i]} c={P.blue} o={lerp(1, 0.45, away)} />;
  };
  const t2 = go(S, 'par', 56, 44);
  const tag = S.on('cost') ? (() => { const t = (S.f - S.at('cost')) / 30; return Math.exp(-t * 1.5) * Math.cos(t * 6.2) * 34; })() : null;
  const ridge = 'M-20,520 C260,480 360,300 520,300 L1400,300 C1560,300 1660,480 1940,520';
  return <>
    <SvgL>
      <Slope id="s101" d={`${ridge} L1940,1090 L-20,1090Z`} edge={ridge} y0={300} y1={1080} />
      <Pine x={150} y={530} s={1.1} /><Pine x={1800} y={545} s={1.3} /><Pine x={1712} y={510} s={0.9} /><Pine x={62} y={560} s={1.4} />
      <Piste x0={960} w0={wide} y0={y0} x1={960} w1={wide} y1={y1} lanes={widen > 0.98 ? 8 : 1} />
      {bits.map((_, i) => one(i))}
      {S.on('par') ? bits2.map((b, i) => <Skier key={'p' + i} x={X(i)} y={lerp(yT, yB, t2)} r={17} bit={b} c={P.coral} o={S.lin('par', 10, 12)} />) : null}
      {tag !== null ? <g opacity={S.lin('cost', 6)} transform={`translate(1410,312) rotate(${tag})`}>
        <path d="M0,0 Q10,50 0,92" fill="none" stroke={P.ropeHi} strokeWidth={5} />
        <circle cx={0} cy={0} r={9} fill={P.ropeHi} />
        <path d="M-40,92 H40 L112,150 V392 Q112,404 100,404 H-100 Q-112,404 -112,392 V150 Z" fill={P.gold} />
        <circle cx={0} cy={122} r={12} fill={P.slope} />
        {['wires', 'pins', 'space'].map((t, i) => <Tx key={t} x={0} y={212 + i * 66} s={48} c={P.ink} wt={800}>{t}</Tx>)}
      </g> : null}
    </SvgL>
    <Head>One at a time</Head>
    <Say x={110} y={600} at="ser" c={P.blue} s={36}><span><b>serial</b><br />one bit<br />after another</span></Say>
    <Say x={110} y={800} at="par" c={P.coral} s={36}><span><b>parallel</b><br />several bits<br />at once</span></Say>
    <Tag />
  </>;
};
const easeRun = (t: number) => t < 0.15 ? t * t / 0.3 : t - 0.075 > 1 ? 1 : (t - 0.075) / 0.925;

// ================================================================ S0102 The start beeps
const Gate: React.FC<{x: number; y: number; w: number; beep: number; o?: number}> = ({x, y, w, beep, o = 1}) => (
  <g opacity={o}>
    <rect x={x - w / 2 - 14} y={y - 52} width={14} height={74} rx={4} fill={P.gold} /><rect x={x + w / 2} y={y - 52} width={14} height={74} rx={4} fill={P.gold} />
    <rect x={x - w / 2 - 22} y={y - 66} width={w + 44} height={22} rx={8} fill={P.gold} />
    <circle cx={x} cy={y - 55} r={17} fill={beep < 0.5 ? '#fff3cf' : P.deep} stroke={P.gold} strokeWidth={6} />
    {beep < 1 ? [0, 1].map(i => <path key={i} d={`M${x + w / 2 + 40 + i * 20 + beep * 18},${y - 82} q22,28 0,56`} fill="none" stroke={P.gold} strokeWidth={6} strokeLinecap="round" opacity={1 - beep} />) : null}
  </g>
);
const Watch: React.FC<{x: number; y: number; ang: number; flash?: number; c?: string}> = ({x, y, ang, flash = 0, c = P.ropeHi}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-30,-118 H30 L38,-60 H-38 Z M-30,118 H30 L38,60 H-38 Z" fill={P.woodHi} stroke={P.woodLo} strokeWidth={4} />
    {flash > 0 ? <circle r={86} fill={rgba(P.gold, 0.4 * flash)} /> : null}
    <circle r={68} fill={P.paper} stroke={c} strokeWidth={10} />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-56} x2={0} y2={i % 3 ? -49 : -43} stroke={P.ink} strokeWidth={4} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={8} x2={0} y2={-46} stroke={P.err} strokeWidth={6} strokeLinecap="round" transform={`rotate(${ang})`} /><circle r={7} fill={P.ink} />
  </g>
);
export const S0102: React.FC = () => {
  const S = useS();
  const T = 30, xL = 470, y0 = 420, y1 = 900;
  // left: the clock has a wire; the clock's own time stops while the other track is being explained
  const tl = S.on('sync') ? Math.min(S.f, S.at('async')) - S.at('sync') + (S.on('fast') ? (S.f - S.at('fast')) * 3 : 0) : -1;
  const beepNo = Math.floor(tl / T), beep = tl < 0 ? 1 : (tl % T) / (T * 0.6);
  const leftO = steps(S, 1, [['async', 0.3], ['fast', 1]], 12);
  const bits = V.bytes.H.bits;
  // right: no clock wire. Cells pass the catching line once every T; the lower watch runs fast by `fast`
  const fast = 0.085, cell = 92, xR = 1330, yc = 690;
  const rightO = S.on('async') ? S.lin('async', 10) * steps(S, 1, [['fast', 0.3]], 12) : 0;
  const tr = S.on('async') ? Math.min(S.f, S.at('fast')) - S.at('async') - 8 : 0;
  const k0 = Math.max(1, Math.ceil((S.at('start') - S.at('async') - 8) / T));
  const startCell = (k: number) => k >= k0 && (k - k0) % 8 === 0;
  const last = (k: number) => k < k0 ? 0 : k0 + Math.floor((k - k0) / 8) * 8;     // where the watches last agreed
  const driftOf = (k: number) => (k - last(k)) * (k < k0 ? fast : 0.03);
  const kNow = tr / T;
  const snapF = S.at('async') + 8 + k0 * T;
  const flash = S.f >= snapF ? Math.max(0, 1 - (S.f - snapF) / 24) : 0;
  const cells = Array.from({length: 40}, (_, k) => k - 2);
  return <>
    <SvgL>
      <Slope id="s102" d="M-20,320 Q460,270 960,282 T1940,276 L1940,1090 L-20,1090Z" edge="M-20,320 Q460,270 960,282 T1940,276" y0={320} y1={1080} />
      <Pine x={70} y={520} s={1.2} /><Pine x={180} y={960} s={1.5} /><Pine x={760} y={470} s={1.1} /><Pine x={830} y={900} s={1.6} /><Pine x={700} y={950} s={1.2} /><Pine x={990} y={420} s={1.1} /><Pine x={1020} y={930} s={1.5} /><Pine x={1850} y={960} s={1.4} />
      <g opacity={leftO}>
        <Piste x0={xL} w0={130} y0={y0} x1={xL} w1={130} y1={y1} />
        <path d={`M${xL - 110},${y0 - 55} H${xL - 190} V${y1 - 55} H${xL - 110}`} fill="none" stroke={P.gold} strokeWidth={beep < 0.5 ? 12 : 7} strokeLinejoin="round" opacity={beep < 0.5 ? 1 : 0.6} />
        {tl >= 0 ? Array.from({length: beepNo + 1}, (_, k) => k).filter(k => beepNo - k < 3).map(k => { const u = (tl - k * T) / (T * 2); return <Skier key={k} x={xL} y={lerp(y0, y1, clamp01(u))} r={21} c={P.blue} bit={bits[k % 8]} o={u > 1 ? 1 - clamp01((u - 1) * 6) : 1} glow={u > 0.97 && u < 1.1 ? 1 : 0} />; }) : <Skier x={xL} y={y0 - 4} r={21} c={P.blue} bit={bits[0]} />}
        <Gate x={xL} y={y0} w={150} beep={beep} /><Gate x={xL} y={y1} w={150} beep={beep} />
        {S.on('tick') ? <Pill x={xL + 205} y={y0 - 56} c={P.gold} s={30} o={S.lin('tick', 8)}>now</Pill> : null}
        <Tx x={xL - 208} y={660} s={27} c={P.gold} a="end">clock</Tx><Tx x={xL - 208} y={692} s={27} c={P.gold} a="end">wire</Tx>
      </g>
      
      {rightO > 0 ? <g opacity={rightO}>
        <clipPath id="film"><rect x={xR - 90} y={290} width={180} height={690} /></clipPath>
        <rect x={xR - 74} y={290} width={148} height={690} fill={rgba(P.snow, 0.14)} stroke={rgba(P.snow, 0.5)} strokeWidth={4} rx={8} />
        <g clipPath="url(#film)">{cells.map(k => {
          const y = yc + (kNow - k) * cell;
          if (y < 230 || y > 1040) return null;
          const st = startCell(k), dr = driftOf(k), hit = k >= 0 && kNow >= k - dr;
          return <g key={k}>
            <rect x={xR - 64} y={y - cell / 2 + 4} width={128} height={cell - 8} rx={10} fill={st ? rgba(P.gold, 0.9) : rgba(P.deep, 0.8)} stroke={st ? P.gold : P.rope} strokeWidth={3} />
            {st ? <Tx x={xR} y={y + 11} s={32} c={P.ink} wt={800}>start</Tx> : <Dot x={xR - 24} y={y} r={19} c={P.coral} bit={bits[((k % 8) + 8) % 8]} />}
            {hit ? <g><line x1={xR - 64} x2={xR + 64} y1={y + dr * cell} y2={y + dr * cell} stroke={dr > 0.3 ? P.err : P.gold} strokeWidth={6} /><polygon points={`${xR + 62},${y + dr * cell} ${xR + 84},${y + dr * cell - 12} ${xR + 84},${y + dr * cell + 12}`} fill={dr > 0.3 ? P.err : P.gold} /></g> : null}
          </g>;
        })}</g>
        <line x1={xR - 130} x2={xR + 190} y1={yc} y2={yc} stroke={P.snow} strokeWidth={4} strokeDasharray="10 10" />
        <Tx x={xR - 142} y={yc - 8} s={27} c={C.text} a="end">catch it</Tx><Tx x={xR - 142} y={yc + 26} s={27} c={C.text} a="end">here</Tx>
        <Watch x={xR + 270} y={370} ang={kNow * 90} flash={flash} />
        <Watch x={xR + 270} y={yc} ang={(kNow + (kNow < k0 ? kNow * fast : 0.03 * ((kNow - k0) % 8))) * 90} flash={flash} />
        <Tx x={xR + 368} y={360} s={27} a="start" c={C.dim}>sender</Tx><Tx x={xR + 368} y={394} s={27} a="start" c={C.dim}>on time</Tx>
        <Tx x={xR + 368} y={yc - 10} s={27} a="start" c={C.dim}>receiver</Tx><Tx x={xR + 368} y={yc + 24} s={27} a="start" c={C.dim}>a bit fast</Tx>
        {S.on('slow') ? <Pill x={xR + 300} y={880} c={P.gold} s={28} o={S.lin('slow', 10)}>slower, and extra bits</Pill> : null}
      </g> : null}
    </SvgL>
    <Head>Who keeps time?</Head>
    <Say x={110} y={196} at="sync" c={P.gold} s={34}><span><b>synchronous:</b> the clock has a wire</span></Say>
    <Say x={930} y={196} at="async" c={P.coral} s={34}><span><b>asynchronous:</b> agree on a speed first</span></Say>
    <Tag />
  </>;
};

// ================================================================ S0103 The swing sign
export const S0103: React.FC = () => {
  const S = useS();
  const m = go(S, 'half', 26);
  const yA = lerp(540, 600, m), yB = lerp(660, 600, m), xl = 396, xr = 1524;
  const grey = lin(S, 'tell', 16);
  const col = (c: string) => grey > 0.5 ? P.rope : c;
  const stream = (k: string, until: string | null, dir: 1 | -1, y: number, c: string, n: number, gapF: number, d = 0, dur = 52) => {
    if (!S.on(k, d)) return null;
    return Array.from({length: n}, (_, i) => {
      const f0 = S.at(k, d) + i * gapF;
      if (S.f < f0 || (until && f0 > S.at(until) - 20)) return null;
      const u = (S.f - f0) / dur;
      if (u > 1 || (until && S.on(until, 8))) return null;
      return <Dot key={k + c + i + d} x={dir > 0 ? lerp(xl, xr, u) : lerp(xr, xl, u)} y={y} r={18} c={c} bit={V.bytes.H.bits[i % 8]} o={Math.min(1, u * 12, (1 - u) * 12)} />;
    });
  };
  // the swing sign: which way is open, and how far it has turned
  const per = 46, st = S.on('swing') ? Math.min(S.f, S.at('tell')) - S.at('swing') : -1;
  const phase = st < 0 ? 0 : Math.floor(st / per), into = st < 0 ? 1 : (st % per) / 10;
  const dirNow = phase % 2 ? -1 : 1, turn = st < 0 ? 1 : lerp(-dirNow, dirNow, clamp01(into));
  const sign = ez(S, 'half', 20, 14) * (1 - lin(S, 'tell', 12));
  const canStart = (x: number, on: number, t: string, c: string) => <g opacity={on}><Pill x={x} y={420} c={c} s={34} solid={t === 'may start'}>{t}</Pill></g>;
  return <>
    <SvgL>
      <Slope id="s103" d="M-20,735 Q960,810 1940,735 L1940,1090 L-20,1090Z" edge="M-20,735 Q960,810 1940,735" y0={735} y1={1080} />
      {[yA, yB].map((y, i) => <path key={i} d={`M${xl - 50},${y} H${xr + 50}`} stroke={P.ropeHi} strokeWidth={i && m > 0.98 ? 0 : 7} strokeLinecap="round" />)}
      <Hut x={270} y={752} s={2.3} c={P.blue} /><Hut x={1650} y={752} s={2.3} c={P.coral} />
      {S.on('sym') ? <>
        {canStart(270, S.lin('sym', 8), 'may start', P.blue)}
        {S.on('asym') ? canStart(1650, S.lin('asym', 8) * (1 - lin(S, 'full', 10)), 'only answers', P.coral) : canStart(1650, S.lin('sym', 8), 'may start', P.coral)}
      </> : null}
      {stream('sym', 'asym', 1, yA, P.blue, 3, 9)}{stream('sym', 'asym', -1, yB, P.coral, 3, 9, 38)}
      {stream('asym', 'full', 1, yA, P.blue, 3, 9, 6)}{stream('asym', 'full', -1, yB, P.coral, 3, 9, 66)}{stream('asym', 'full', 1, yA, P.blue, 3, 9, 130)}
      {stream('full', 'half', 1, yA, P.blue, 40, 10)}{stream('full', 'half', -1, yB, P.coral, 40, 10, 4)}
      {st >= 0 ? Array.from({length: 3}, (_, i) => { const u = (st % per - 8 - i * 5) / 24; if (u < 0 || u > 1) return null; return <Dot key={i} x={dirNow > 0 ? lerp(xl, xr, u) : lerp(xr, xl, u)} y={600} r={18} c={col(dirNow > 0 ? P.blue : P.coral)} bit={i % 2 ? 0 : 1} />; }) : null}
      {grey > 0 ? [0, 1, 2, 3, 4, 5].map(i => <Dot key={'g' + i} x={585 + i * 150} y={600} r={18} c={P.rope} bit={i % 3 ? 1 : 0} o={grey} />) : null}
      {sign > 0 ? <g opacity={sign}>
        <rect x={952} y={370} width={16} height={420} rx={6} fill={P.woodHi} />
        <g transform={`translate(960,440) scale(${Math.abs(turn) < 0.05 ? 0.05 : Math.abs(turn)},1)`}>
          <path d={turn > 0 ? 'M-190,-58 H120 L200,0 L120,58 H-190 Z' : 'M190,-58 H-120 L-200,0 L-120,58 H190 Z'} fill={turn > 0 ? P.blue : P.coral} stroke={P.snow} strokeWidth={6} strokeLinejoin="round" />
          <Tx x={turn > 0 ? -14 : 14} y={16} s={46} c={P.deep} wt={800}>{turn > 0 ? 'this way' : 'that way'}</Tx>
        </g>
      </g> : null}
      {grey > 0 ? <g opacity={grey}><circle cx={960} cy={440} r={92} fill={P.deep} stroke={P.ropeHi} strokeWidth={7} /><Tx x={960} y={488} s={136} c={P.ropeHi} wt={800}>?</Tx></g> : null}
    </SvgL>
    <Head>Whose turn is it?</Head>
    <Say x={130} y={862} at="sym" c={P.blue} s={32} o={S.on('asym') ? 0.55 : 1}><span><b>symmetric:</b> either side may start</span></Say>
    <Say x={130} y={930} at="asym" c={P.blue} s={32} o={S.on('full') ? 0.55 : 1}><span><b>asymmetric:</b> only the controller may</span></Say>
    <Say x={1080} y={862} at="full" c={P.gold} s={32} o={S.on('half') ? 0.55 : 1}><span><b>full duplex:</b> both at the same time</span></Say>
    <Say x={1080} y={930} at="half" c={P.gold} s={32}><span><b>half duplex:</b> one wire, taking turns</span></Say>
    <Tag />
  </>;
};

// ================================================================ S0104 The trail map
export const S0104: React.FC = () => {
  const S = useS();
  const p = (k: string | number, d = 0) => S.on(k, d) ? S.sp(k, d) : 0;
  const gl = S.on('seven') ? pulse(S, 'seven', 40) : 0;
  const items: MapItem[] = [
    {ic: 'clock', t: 'who keeps time?', p: p(0, 24), glow: gl}, {ic: 'starter', t: 'who may start?', p: p(0, 32), glow: gl}, {ic: 'arrows', t: 'both at once?', p: p(0, 40), glow: gl},
    {ic: 'lines', t: 'how many wires?', p: p('wires'), glow: gl}, {ic: 'fork', t: 'how many devices?', p: p('many'), glow: gl},
    {ic: 'dial', t: 'how fast? overhead?', p: p('fast'), glow: gl}, {ic: 'ruler', t: 'how far?', p: p('far'), glow: gl},
  ];
  const ex = S.on('ex') ? S.sp('ex') : 0;
  return <>
    <SvgL>
      <TrailMap open={go(S, 0, 34)} items={items} flap={go(S, 'diff', 22)} rowH={72}>
        {ex > 0 ? <g opacity={Math.min(1, ex * 1.4)} transform={`translate(${lerp(-60, 0, ex)},0) rotate(-3,560,880)`}>
          <rect x={330} y={800} width={560} height={150} rx={8} fill="#fff7df" stroke={P.ink} strokeWidth={3} />
          <path d="M380,824 v-38 q0,-16 14,-16 q14,0 14,16 v50" fill="none" stroke={P.steel} strokeWidth={7} strokeLinecap="round" />
          <Tx x={610} y={862} s={36} c={P.ink} wt={800}>example code</Tx><Tx x={610} y={912} s={32} c="#a3332f" wt={800}>a head start: review it first</Tx>
        </g> : null}
      </TrailMap>
    </SvgL>
    <Head>The rest of the list</Head>
    <Tag />
  </>;
};
