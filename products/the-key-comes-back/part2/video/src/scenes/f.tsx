// Close.
import React from 'react';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {Lab} from '../motifs';
import {V, Tx, mono, lerp, smooth, seg, cl01, mix, dk, lt, Jar, Keeper, Room, roomPts, KeyShape, Cord, Tag, PLATE, Pt, useUid} from '../world';

// ------------------------------------------------------------------ S0601 What you're promised, and what you're not
const Padlock: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-14,-6 L-14,-22 A14,14 0 0 1 14,-22 L14,-6" stroke={V.steelD} strokeWidth={7} fill="none" />
    <rect x={-22} y={-8} width={44} height={36} rx={6} fill={V.brass} stroke={V.brassD} strokeWidth={3} />
    <circle cx={0} cy={6} r={5} fill="#2a2010" /><rect x={-2} y={8} width={4} height={10} fill="#2a2010" />
  </g>
);
/** A glass display case seen from above, with a picture inside. */
const Case: React.FC<{x: number; y: number; w: number; h: number; o: number; children: React.ReactNode}> = ({x, y, w, h, o, children}) => (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <rect x={8} y={10} width={w} height={h} rx={10} fill="#000" opacity={0.35} />
    <rect x={0} y={0} width={w} height={h} rx={10} fill="#1d2430" stroke={V.steel} strokeWidth={6} />
    {children}
    <rect x={0} y={0} width={w} height={h} rx={10} fill="#cfe4ec" opacity={0.1} />
    <path d={`M${w * 0.1},${h * 0.85} L${w * 0.45},${h * 0.12}`} stroke="#fff" strokeOpacity={0.28} strokeWidth={8} strokeLinecap="round" />
    <path d={`M${w * 0.24},${h * 0.9} L${w * 0.52},${h * 0.32}`} stroke="#fff" strokeOpacity={0.16} strokeWidth={4} strokeLinecap="round" />
    <Padlock x={w - 34} y={h - 34} s={0.9} />
  </g>
);
const Spot: React.FC<{x: number; y: number; w: number; h: number; o: number; children: React.ReactNode}> = ({x, y, w, h, o, children}) => (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <rect x={0} y={0} width={w} height={h} rx={10} fill="#283140" stroke={C.slate} strokeWidth={4} strokeDasharray="14 10" />
    {children}
  </g>
);
export const S0601: React.FC = () => {
  const S = useS();
  const f = S.f;
  const uid = useUid();
  const X0 = 100, X1 = 1820, Y0 = 250, Y1 = 880, MX = 960;
  const lamp = (i: number) => S.on('get', 8 + i * 10) ? S.ease('get', 16, 8 + i * 10) : 0;
  const lamps: Pt[] = [[760, 300], [915, 560], [700, 845], [300, 560]];
  const warm = lamp(1);
  const p = (k: string, d = 0) => S.on(k, d) ? S.ease(k, 16, d) : 0;
  const right = p('dont');
  // the two cases (left) and the three open spots (right)
  const CW = 330, CH = 250, CY = 410;
  const SW = 236, SH = 250;
  const sx = (i: number) => 1010 + i * 272;
  return (<>
    <Svg>
      <defs>
        <radialGradient id={uid + 'g'}><stop offset="0" stopColor={V.warm} stopOpacity={0.5} /><stop offset="1" stopColor={V.warm} stopOpacity={0} /></radialGradient>
        <pattern id={uid + 'p'} width={40} height={40} patternUnits="userSpaceOnUse"><path d="M40,0 L0,0 0,40" fill="none" stroke="#fff" strokeOpacity={0.05} strokeWidth={2} /></pattern>
      </defs>
      {/* the plan: floor, grid, walls */}
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill="#161b23" />
      <rect x={X0} y={Y0} width={MX - X0} height={Y1 - Y0} fill={mix('#161b23', '#3a2e1e', warm)} />
      <rect x={MX} y={Y0} width={X1 - MX} height={Y1 - Y0} fill={mix('#161b23', '#252c36', right)} />
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill={`url(#${uid}p)`} />
      <clipPath id={uid + 'k'}><rect x={X0} y={Y0} width={MX - X0} height={Y1 - Y0} /></clipPath>
      <g clipPath={`url(#${uid}k)`}>{lamps.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={300} fill={`url(#${uid}g)`} opacity={lamp(i)} />)}</g>
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill="none" stroke="#8792a2" strokeWidth={16} />
      <line x1={MX} y1={Y0} x2={MX} y2={Y0 + 250} stroke="#8792a2" strokeWidth={14} /><line x1={MX} y1={Y0 + 400} x2={MX} y2={Y1} stroke="#8792a2" strokeWidth={14} />
      {/* a door in the middle wall, drawn the way plans draw doors */}
      <path d={`M${MX},${Y0 + 250} L${MX + 140},${Y0 + 250} A140,140 0 0 1 ${MX},${Y0 + 390}`} stroke="#8792a2" strokeWidth={3} fill="none" strokeDasharray="6 5" />
      {lamps.slice(0, 3).map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={14} fill={mix('#3a414c', V.warm, lamp(i))} /><circle cx={x} cy={y} r={6} fill={mix('#222', '#fff', lamp(i))} /></g>)}
      {/* checked when you compile: two cases behind locked glass */}
      <Case x={150} y={CY} w={CW} h={CH} o={p('races')}>
        <circle cx={CW / 2} cy={CH / 2} r={46} fill={V.seed} stroke={V.seedD} strokeWidth={5} />
        <circle cx={CW / 2} cy={CH / 2} r={30} fill="none" stroke={V.brass} strokeWidth={5} />
        <path d={`M30,${CH / 2} L${CW / 2 - 56},${CH / 2}`} stroke={C.orange} strokeWidth={10} strokeLinecap="round" />
        <path d={`M${CW / 2 - 72},${CH / 2 - 16} L${CW / 2 - 52},${CH / 2} L${CW / 2 - 72},${CH / 2 + 16}`} stroke={C.orange} strokeWidth={8} fill="none" />
        <path d={`M${CW - 30},${CH / 2} L${CW / 2 + 56},${CH / 2}`} stroke={C.blue} strokeWidth={10} strokeLinecap="round" />
        <path d={`M${CW / 2 + 72},${CH / 2 - 16} L${CW / 2 + 52},${CH / 2} L${CW / 2 + 72},${CH / 2 + 16}`} stroke={C.blue} strokeWidth={8} fill="none" />
      </Case>
      <Case x={540} y={CY} w={CW} h={CH} o={p('dangle')}>
        <circle cx={CW * 0.7} cy={CH / 2} r={46} fill="none" stroke={V.steelD} strokeWidth={5} strokeDasharray="10 8" />
        <path d={`M40,${CH / 2} L${CW * 0.7 - 62},${CH / 2}`} stroke={C.text} strokeWidth={10} strokeLinecap="round" />
        <path d={`M${CW * 0.7 - 80},${CH / 2 - 18} L${CW * 0.7 - 56},${CH / 2} L${CW * 0.7 - 80},${CH / 2 + 18}`} stroke={C.text} strokeWidth={8} fill="none" />
        <circle cx={40} cy={CH / 2} r={10} fill={C.text} />
      </Case>
      {/* still yours: three open spots */}
      <Spot x={sx(0)} y={CY} w={SW} h={SH} o={p('order')}>
        {[2, 1, 3].map((n, i) => <g key={i} transform={`translate(${42 + i * 72},${SH / 2}) rotate(${(i - 1) * 9})`}><rect x={-28} y={-34} width={56} height={68} rx={4} fill={V.paper} stroke={V.paperD} strokeWidth={2} /><Tx x={0} y={14} s={40} m c={V.ink}>{n}</Tx></g>)}
      </Spot>
      <Spot x={sx(1)} y={CY} w={SW} h={SH} o={p('gap')}>
        <Cord pts={[[SW / 2, 40], [SW / 2, 104]]} rest={50} s={1.1} coils={7} />
        <Cord pts={[[SW / 2, 146], [SW / 2, 210]]} rest={50} s={1.1} coils={7} />
        <line x1={SW / 2 - 36} y1={125} x2={SW / 2 + 36} y2={125} stroke={C.red} strokeWidth={4} strokeDasharray="8 6" />
      </Spot>
      <Spot x={sx(2)} y={CY} w={SW} h={SH} o={p('two')}>
        <path d={`M36,${SH - 40} C90,${SH - 110} 150,90 ${SW - 36},40`} stroke={V.cord} strokeWidth={8} fill="none" />
        <path d={`M36,40 C90,90 150,${SH - 110} ${SW - 36},${SH - 40}`} stroke={V.cord} strokeWidth={8} fill="none" />
        {[[36, 40], [SW - 36, 40], [36, SH - 40], [SW - 36, SH - 40]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={11} fill={V.steelD} />)}
      </Spot>
    </Svg>
    <H at="get" color={C.green}>What you're promised, and what you're not</H>
    {S.on('get', 20) ? <Lab x={150} y={290} s={32} c={C.gold} o={S.ease('get', 14, 20)}>checked when you compile</Lab> : null}
    {S.on('races', 10) ? <Lab x={150} y={CY + CH + 24} s={28} c={C.text} o={p('races', 10)}>data races</Lab> : null}
    {S.on('dangle', 10) ? <Lab x={540} y={CY + CH + 24} s={28} c={C.text} o={p('dangle', 10)}>dangling references</Lab> : null}
    {S.on('races', 30) ? <Lab x={150} y={CY + CH + 66} s={22} w={330} o={p('races', 30)}>two threads in the same data, one of them writing</Lab> : null}
    {S.on('dangle', 30) ? <Lab x={540} y={CY + CH + 66} s={22} w={330} o={p('dangle', 30)}>a reference to something that's gone</Lab> : null}
    {S.on('safe') ? <Lab x={150} y={800} s={28} c={C.green} o={p('safe')}>can't be in safe Rust code</Lab> : null}
    {S.on('dont') ? <Lab x={1010} y={290} s={32} c={C.text} o={right}>still yours</Lab> : null}
    {S.on('dont', 20) ? <Lab x={1010} y={336} s={24} o={p('dont', 20)}>no promise that the program is right</Lab> : null}
    {[['order', 'order'], ['gap', 'gaps'], ['two', 'deadlocks']].map(([k, t], i) => S.on(k, 8) ? <Lab key={k} x={sx(i)} y={CY + SH + 24} s={28} c={C.text} o={p(k, 8)}>{t}</Lab> : null)}
  </>);
};

// ------------------------------------------------------------------ S0602 The key comes back
export const S0602: React.FC = () => {
  const S = useS();
  const f = S.f, a = (k: string, d = 0) => S.at(k, d);
  const uid = useUid();
  const FL = 900, RX = 820, RS = 1.1, PX = -100;
  const R = roomPts(RX, FL, RS, PX);
  const reel: Pt = [R.hook[0] + PLATE.reelDx * RS, R.hook[1] + PLATE.reelDy * RS];
  const jarAt: Pt = [RX + 110 * RS, FL - 150 * RS];
  const reveal = seg(f, a('without'), a('without', 34));
  // the last keeper: holds the key out, lets it go on "goes", walks off left
  const kx0 = R.hook[0] - 430;
  const kw = f < a('goes', 8) ? kx0 : lerp(kx0, -120, smooth((f - a('goes', 8)) / 64));
  const walking = f > a('goes', 8) && f < a('goes', 72);
  const kOn = S.on('without', 24) && f < a('goes', 72);
  const kO = Math.min(S.on('without', 24) ? S.ease('without', 14, 24) : 0, 1 - seg(f, a('goes', 50), a('goes', 72)));
  const hand: Pt = [kx0 - 84 * 0.9, FL - 246 * 0.9];
  const tH = (f - a('goes')) / 14;
  const e = tH <= 0 ? 0 : tH >= 1.6 ? 1 : 1 - Math.exp(-4.2 * tH) * Math.cos(4.6 * tH);
  const held = S.on('without', 30) ? seg(f, a('without', 30), a('without', 44)) : 0;
  const keyP: Pt = S.on('goes') ? [lerp(hand[0], R.hook[0], e), lerp(hand[1], R.hook[1], e)] : [lerp(R.hook[0], hand[0], held), lerp(R.hook[1], hand[1], held)];
  const swing = S.on('goes') ? 24 * Math.exp(-1.6 * tH) * Math.sin(tH * 7) : 0;
  // ten keepers with a hand on the door frame
  const K = Array.from({length: 10}, (_, i) => ({row: i % 2, n: Math.floor(i / 2)}));
  const kp = (i: number) => S.on('arc', i * 4) ? S.ease('arc', 16, i * 4) : 0;
  // lights out, one by one; the one over the key stays on
  const lampsX = [1700, 1420, 1140, 480, 200, 780];
  const outAt = [a('std'), a('std', 40), a('big'), a('big', 40), a('libs')];
  const lit = (i: number) => i === 5 ? 1 : 1 - seg(f, outAt[i], outAt[i] + 10);
  const dark = 0.82 * (5 - lampsX.slice(0, 5).reduce((s, _, i) => s + lit(i), 0)) / 5;
  const part = (k: string) => S.on(k) ? S.ease(k, 14) : 0;
  const tag = <Tag w={330} h={96}><Tx x={-180} y={59} s={30} c={V.ink} w={800}>The Key Comes Back</Tx></Tag>;
  const TX = 1060 - 6.5 * 38.4;
  const cx = (c: number) => TX + (c + 0.5) * 38.4;
  return (<>
    <Svg>
      <defs>
        <clipPath id={uid + 'c'}><circle cx={jarAt[0]} cy={jarAt[1] - 80} r={reveal * 1150} /></clipPath>
        <radialGradient id={uid + 'l'}><stop offset="0" stopColor={V.warm} stopOpacity={0.45} /><stop offset="1" stopColor={V.warm} stopOpacity={0} /></radialGradient>
        <radialGradient id={uid + 'h'}><stop offset="0.45" stopColor="#000" stopOpacity={1} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>
        <mask id={uid + 'm'}><rect x={0} y={0} width={1920} height={1080} fill="#fff" /><circle cx={R.hook[0]} cy={R.hook[1] + 60} r={240} fill={`url(#${uid}h)`} /></mask>
      </defs>
      <g clipPath={`url(#${uid}c)`} opacity={reveal > 0 ? 1 : 0}>
        <rect x={60} y={360} width={1800} height={FL - 360} fill={V.wall} />
        {Array.from({length: 12}, (_, i) => <rect key={i} x={60 + i * 160} y={360} width={3} height={FL - 360} fill={V.wallD} opacity={0.7} />)}
        <rect x={60} y={FL} width={1800} height={90} fill={V.floor} /><rect x={60} y={FL} width={1800} height={5} fill={V.floorL} />
        {lampsX.map((x, i) => <g key={i}><path d={`M${x - 16},372 L${x - 150},${FL} L${x + 150},${FL} L${x + 16},372 Z`} fill={V.warm} opacity={0.06 * lit(i)} />
          <circle cx={x} cy={420} r={200} fill={`url(#${uid}l)`} opacity={lit(i)} />
          <line x1={x} y1={360} x2={x} y2={384} stroke="#4b5462" strokeWidth={4} />
          <path d={`M${x - 26},404 L${x - 14},384 L${x + 14},384 L${x + 26},404 Z`} fill="#4b5462" />
          <circle cx={x} cy={408} r={10} fill={mix('#3a414c', '#fff6d8', lit(i))} /></g>)}
        <Room x={RX} y={FL} s={RS} open={0} lit={0.85} jar={<Jar x={0} y={0} label="T" />} plateX={PX} />
      </g>
      {reveal < 0.3 ? <g opacity={1 - reveal / 0.3}><Jar x={jarAt[0]} y={jarAt[1]} s={RS} label="T" o={S.ease('keeps', 16)} /></g> : null}
      {/* the keepers who own it */}
      {K.map((k, i) => { const o = kp(i); if (o <= 0) return null; const s = k.row ? 0.72 : 0.86; const x = 1180 + k.n * 140 + (k.row ? 70 : 0); const y = FL - (k.row ? 34 : 0);
        return <g key={i} opacity={o}><Keeper x={x + (1 - o) * 60} y={y} s={s} flip color={[C.orange, C.blue, C.teal, C.violet, C.text][i % 5]} hand={[110, -262]} dim={k.row ? 0.25 : 0} /></g>; }).reverse()}
      {/* the key, its cord, and the keeper who leaves */}
      {kOn ? <g opacity={kO}><Keeper x={kw} y={FL} s={0.9} flip color={C.orange} walk={walking ? (kx0 - kw) / 34 : undefined} hand={held > 0 && !S.on('goes') ? [84, -246] : undefined} /></g> : null}
      {reveal >= 1 ? <g>
        <Cord pts={[reel, keyP]} rest={150 * RS} s={RS} />
        <g transform={`translate(${keyP[0]},${keyP[1]}) rotate(${swing}) scale(${RS})`}><KeyShape tag={S.on('goes') ? tag : undefined} tagTurn={S.on('goes') ? smooth((f - a('goes')) / 14) : 1} /></g>
      </g> : null}
      {/* the dark, with a hole of light round the key */}
      {dark > 0 ? <rect x={60} y={360} width={1800} height={630} fill="#05070a" opacity={dark} mask={`url(#${uid}m)`} /> : null}
    </Svg>
    <H at="keeps" color={C.gold}>The key comes back</H>
    <div style={{position: 'absolute', left: TX, top: 196, fontFamily: mono, fontSize: 64, fontWeight: 800, whiteSpace: 'pre', opacity: S.ease('keeps', 14)}}>
      <span style={{color: C.blue, opacity: 0.3 + 0.7 * part('arc')}}>Arc</span><span style={{color: C.dim}}>&lt;</span>
      <span style={{color: C.gold, opacity: 0.3 + 0.7 * part('without')}}>Mutex</span><span style={{color: C.dim}}>&lt;</span>
      <span style={{color: C.text}}>T</span><span style={{color: C.dim}}>&gt;&gt;</span>
    </div>
    <Lab x={cx(10) - 70} y={284} s={24} w={140} center c={C.text} o={part('keeps')}>your data</Lab>
    <Lab x={cx(6.5) - 90} y={314} s={24} w={180} center c={C.gold} o={part('without')}>one at a time</Lab>
    <Lab x={cx(1) - 150} y={284} s={24} w={240} center c={C.blue} o={part('arc')}>every thread owns it</Lab>
    {S.on('say') ? <div style={{position: 'absolute', left: 1340, top: 206, opacity: part('say')}}>
      <div style={{display: 'flex', gap: 12}}>{['Send', 'Sync'].map(t => <div key={t} style={{fontFamily: mono, fontSize: 28, fontWeight: 800, color: '#3a2a0c', background: V.brass, border: `3px solid ${V.brassD}`, borderRadius: 8, padding: '2px 12px'}}>{t}</div>)}</div>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginTop: 8}}>let the compiler say no</div>
    </div> : null}
    {S.on('std') ? <Lab x={100} y={908} s={28} c={C.text} o={part('std')}>That's what the standard library has.</Lab> : null}
    {S.on('big') ? <Lab x={100} y={948} s={28} c={C.dim} o={part('big')}>For bigger jobs, look at what others have built{S.on('libs') ? ': libraries move faster than the language.' : '.'}</Lab> : null}
  </>);
};
