// Scenes for section 3: Growing units
import React from 'react';
import {C, FONT, MONO, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {X, ART1, ART2, Pl, V2, toS, Pitch, Ctr, XPt, Cap, Tx, Mx, Fr, League, lerp, clamp01, useFade, MF, mix} from '../motifs';

const lerp2 = (a: V2, b: V2, t: number): V2 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

// ---------------------------------------------------------------- one ART pass in a panel
type Run = typeof ART2;
const ArtPanel: React.FC<{x: number; run: Run; rho: number; times: number[]; o: number; label: string; numbered?: boolean}> = ({x, run, rho, times, o, label, numbered}) => {
  const S = useS();
  // zoomed out so every ring (radius 2 or 1, true to the data) stays inside the plot at every moment of the run:
  // ring extents over both runs are x -4.39..4.11, y -4.16..3.89
  const k = 63;
  const pl: Pl = {cx: x + 340 + 0.15 * k, cy: 574 - 0.125 * k, k};
  const box: [number, number, number, number] = [-4.7, -4.45, 4.4, 4.2];
  // how many points have arrived
  let n = 0;
  for (let t = 0; t < X.length; t++) if (S.f >= times[t]) n = t + 1;
  const U = n ? run.hist[n - 1] : [];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <Svg>
        <defs><clipPath id={`clip${x}`}><rect x={x} y={284} width={680} height={580} rx={22} /></clipPath></defs>
        <rect x={x} y={284} width={680} height={580} rx={22} fill={C.panel} stroke={C.line} strokeWidth={2.5} />
        <g clipPath={`url(#clip${x})`}>
          <Pitch pl={pl} box={box} o={0.8} />
          {X.slice(0, n).map((p, i) => { const q = toS(pl, p); return <circle key={i} cx={q[0]} cy={q[1]} r={4.5} fill={C.dim} opacity={0.7} />; })}
          {U.map((u, j) => {
            const t0 = times[run.born[j]];
            const grow = clamp01((S.f - t0) / 12);
            // a ring flashes once when a point lands inside it
            let flash = 0;
            for (let t = Math.max(0, n - 3); t < n; t++) if (run.win[t] === -1 - j) flash = Math.max(flash, 1 - (S.f - times[t]) / 6);
            const q = toS(pl, u);
            return <g key={j}>
              <circle cx={q[0]} cy={q[1]} r={rho * pl.k * grow} fill={rgba(C.gold, 0.05 + 0.12 * flash)} stroke={C.gold} strokeWidth={2.5 + 2 * flash} opacity={0.75} />
            </g>;
          })}
          {U.map((u, j) => <Ctr key={'c' + j} p={toS(pl, u)} n={numbered ? j + 1 : undefined} r={numbered ? 17 : 14} />)}
        </g>
      </Svg>
      <Tx x={x + 8} y={238} s={30} w={800} c={C.text}>{label}</Tx>
    </div>
  );
};

// ---------------------------------------------------------------- F11 Grow when nothing is close
export const F11: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const concept = 1 - S.lin('s1', 12);
  const c: V2 = [380, 660], R = 220;
  const arm = S.ease('6.6s', 22);
  const ang = lerp(Math.PI * 0.95, Math.PI * 0.25, arm);
  const tip: V2 = [c[0] + R * Math.cos(ang), c[1] - R * Math.sin(ang)];
  const xp: V2 = [800, 470];
  const ring = S.ease('19.28s', 18);
  // turnstile
  const hub: V2 = [1200, 640];
  const up = S.on('12.56s'), lo = S.on('16.24s');
  const rot = (up ? 40 * S.ease('12.56s', 14) : 0) - (lo ? 80 * S.ease('16.24s', 14) : 0);
  // the two passes: arrival frames for each point
  const a2 = S.at('26.36s'), b2 = S.at('28.4s'), e2 = S.at('30.1s');
  const t2 = X.map((_, t) => t === 0 ? a2 : t <= 5 ? b2 + (t - 1) * 3 : Math.round(lerp(b2 + 15, e2, (t - 6) / 143)));
  const a1 = S.at('34.8s'), e1 = S.at('38.0s');
  const t1 = X.map((_, t) => Math.round(lerp(a1, e1, t / 149)));
  return (
    <>
      <H color={C.gold}>Grow when nothing is close</H>
      {concept > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: concept}}>
          <Svg>
            {S.on('6.6s') ? <path d={(() => { let d = ''; for (let i = 0; i <= 40; i++) { const a = lerp(Math.PI * 0.95, ang, i / 40); d += `${i ? 'L' : 'M'}${c[0] + R * Math.cos(a)},${c[1] - R * Math.sin(a)}`; } return d; })()} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" opacity={0.7} /> : null}
            {S.on('6.6s') ? <line x1={c[0]} y1={c[1]} x2={tip[0]} y2={tip[1]} stroke={C.gold} strokeWidth={6} strokeLinecap="round" /> : null}
            <Ctr p={c} r={26} o={S.lin('6.6s', 10, -20)} />
            {S.on('16.24s') ? <XPt p={xp} o={S.lin('16.24s', 10)} label="x" /> : null}
            {S.on('19.28s') ? <circle cx={xp[0]} cy={xp[1]} r={R * ring} fill={rgba(C.gold, 0.06)} stroke={C.gold} strokeWidth={4} opacity={0.9} /> : null}
            {S.on('19.28s') ? <Ctr p={xp} r={26} s={S.sp('19.28s', 8)} /> : null}
            {/* the turnstile */}
            {S.on('9.6s') ? <g opacity={S.lin('9.6s', 12)}>
              <line x1={1050} y1={hub[1]} x2={hub[0] - 50} y2={hub[1]} stroke={C.slate} strokeWidth={5} />
              <path d={`M${hub[0] + 50},${hub[1] - 10} Q${hub[0] + 110},${hub[1] - 120} ${1310},${hub[1] - 150}`} fill="none" stroke={up ? C.green : C.line} strokeWidth={6} />
              <path d={`M${hub[0] + 50},${hub[1] + 10} Q${hub[0] + 110},${hub[1] + 120} ${1310},${hub[1] + 150}`} fill="none" stroke={lo ? C.gold : C.line} strokeWidth={6} />
              <g transform={`translate(${hub[0]},${hub[1]}) rotate(${rot})`}>
                {[0, 120, 240].map(a => <line key={a} x1={0} y1={0} x2={46 * Math.cos(a * Math.PI / 180)} y2={46 * Math.sin(a * Math.PI / 180)} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />)}
                <circle r={14} fill={C.slate} />
              </g>
            </g> : null}
          </Svg>
          {S.on('6.6s') ? <Tx x={(c[0] + tip[0]) / 2 + 14} y={(c[1] + tip[1]) / 2 - 6} s={34} w={700} c={C.gold} mono>ρ</Tx> : null}
          <Cap x={c[0] - 160} y={c[1] + 250} at="8.24s" s={32} w={700} c={C.gold}>ρ: the vigilance</Cap>
          <Cap x={960} y={250} at="4.64s" s={36} w={800} c={C.text}>adaptive resonance theory (ART)</Cap>
          <Cap x={1050} y={hub[1] - 80} at="9.6s" s={26} w={600} c={C.dim}>x arrives</Cap>
          <Cap x={1050} y={hub[1] + 40} at="10.68s" s={26} w={600} c={C.dim}>find the nearest</Cap>
          {S.on('12.56s') ? <div style={{position: 'absolute', left: 1330, top: hub[1] - 186, opacity: S.lin('12.56s', 10), padding: '10px 18px', borderRadius: 14, border: `3px solid ${C.green}`, background: rgba(C.green, 0.1)}}><Mx parts={['within ρ ⇒ update as before']} s={32} c={C.text} /></div> : null}
          {S.on('16.24s') ? <div style={{position: 'absolute', left: 1330, top: hub[1] + 116, opacity: S.lin('16.24s', 10), padding: '10px 18px', borderRadius: 14, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.1)}}><Mx parts={['farther ⇒ a new unit at x']} s={32} c={C.text} /></div> : null}
          <Cap x={xp[0] - 100} y={xp[1] + R + 16} at="19.28s" d={10} s={28} w={700} c={C.gold}>a club founded</Cap>
          <Illus x={120} y={970} at="9.6s" />
        </div>
      ) : null}
      {S.on('s1') ? <ArtPanel x={120} run={ART2} rho={2} times={t2} o={S.lin('s1', 12)} label="ρ = 2, one pass (computed)" /> : null}
      {S.on('s2') ? <ArtPanel x={1120} run={ART1} rho={1} times={t1} o={S.lin('s2', 12)} label="ρ = 1, one pass (computed)" numbered /> : null}
      {/* the league table: units count */}
      {S.on('s1') ? (
        <League x={810} y={284} w={290} o={S.lin('s1', 12)} head={['vigilance', 'units']} rh={56} rows={[
          {n: <Mx parts="ρ = 2" s={30} />, v: S.on('30.2s') ? <span style={{color: C.gold}}>3</span> : '–'},
          {n: <Mx parts="ρ = 1" s={30} c={S.on('s2') ? C.text : C.dim} />, v: S.on('38.2s') ? <span style={{color: C.gold}}>13</span> : '–', o: S.on('s2') ? 1 : 0.4},
        ]} />
      ) : null}
      <Cap x={960} y={880} at="40.32s" s={40} w={800} c={C.green} center width={1200}>ρ, not k, sets how fine</Cap>
      {fade(0) < 0 ? null : null}
    </>
  );
};

// ---------------------------------------------------------------- F12 Pause: update or grow?
export const F12: React.FC = () => {
  const S = useS();
  const x: V2 = [900, 560], R = 200;
  const a1 = Math.PI * (200 / 180), a2 = Math.PI * (20 / 180);
  const m1: V2 = [x[0] + 1.5 * R * Math.cos(a1), x[1] - 1.5 * R * Math.sin(a1)];
  const m2: V2 = [x[0] + 2.3 * R * Math.cos(a2), x[1] - 2.3 * R * Math.sin(a2)];
  const arm = S.ease('15.89s', 18);
  const tip: V2 = [x[0] + R * arm * Math.cos(a1), x[1] - R * arm * Math.sin(a1)];
  const ring = S.ease('17.41s', 18);
  const dimm = S.lin('20.33s', 10);
  const pulse = S.on('22.61s') ? Math.sin(Math.PI * S.lin('22.61s', 14)) : 0;
  const q = S.on('11.2s') ? S.ease('11.2s', 12) : 0;
  return (
    <>
      <H color={C.gold}>Pause: update or grow?</H>
      {S.on(0) ? <div style={{position: 'absolute', left: 120, top: 250, opacity: S.lin(0, 10)}}><Chip color={C.gold} size={40} mono>ρ = 1</Chip></div> : null}
      <Svg>
        {S.on('2.32s') ? <circle cx={x[0]} cy={x[1]} r={R} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" opacity={S.lin('2.32s', 10)} /> : null}
        {S.on('4.96s') ? <line x1={x[0]} y1={x[1]} x2={m1[0]} y2={m1[1]} stroke={C.dim} strokeWidth={2} strokeDasharray="4 8" opacity={S.lin('4.96s', 10)} /> : null}
        {S.on('7.44s') ? <line x1={x[0]} y1={x[1]} x2={m2[0]} y2={m2[1]} stroke={C.dim} strokeWidth={2} strokeDasharray="4 8" opacity={S.lin('7.44s', 10) * (1 - 0.6 * dimm)} /> : null}
        {S.on('15.89s') ? <line x1={x[0]} y1={x[1]} x2={tip[0]} y2={tip[1]} stroke={C.gold} strokeWidth={7} strokeLinecap="round" /> : null}
        {S.on('15.89s') && arm > 0.95 ? <line x1={tip[0]} y1={tip[1]} x2={m1[0] + 30 * Math.cos(a1 + Math.PI)} y2={m1[1] - 30 * Math.sin(a1 + Math.PI)} stroke={C.red} strokeWidth={5} opacity={S.lin('15.89s', 8, 16)} /> : null}
        {S.on('17.41s') ? <circle cx={x[0]} cy={x[1]} r={R * ring} fill={rgba(C.gold, 0.07)} stroke={C.gold} strokeWidth={4} /> : null}
        {S.on('4.96s') ? <Ctr p={m1} r={26} o={S.lin('4.96s', 10)} /> : null}
        {S.on('7.44s') ? <Ctr p={m2} r={26} o={S.lin('7.44s', 10) * (1 - 0.65 * dimm)} /> : null}
        {S.on('2.32s') ? (S.on('17.41s') ? <Ctr p={x} r={26} s={S.sp('17.41s', 6)} ring={C.green} /> : <XPt p={x} r={14} o={S.lin('2.32s', 8)} />) : null}
      </Svg>
      <Cap x={x[0] + 22} y={x[1] - 64} at="2.32s" s={36} w={700} c={C.text} mono>x</Cap>
      <Cap x={(x[0] + m1[0]) / 2 - 40} y={(x[1] + m1[1]) / 2 - 64} at="4.96s" s={34} w={700} c={C.text} mono>1.5</Cap>
      <Cap x={(x[0] + m2[0]) / 2 - 10} y={(x[1] + m2[1]) / 2 - 64} at="7.44s" s={34} w={700} c={C.text} mono o={1 - 0.6 * dimm}>2.3</Cap>
      {S.on('11.2s') ? <Tx x={960} y={900} s={40} w={700} c={C.text} center width={1200} o={q}>update, or a new unit?</Tx> : null}
      <Ring x={1760} y={160} />
      {S.on('15.89s') ? <div style={{position: 'absolute', left: m1[0] - 70, top: m1[1] + 44, opacity: S.lin('15.89s', 10, 16), transform: `scale(${1 + 0.25 * pulse})`, transformOrigin: 'left center'}}><Mx parts={[{t: '1.5 > 1', c: C.red}]} s={40} w={800} /></div> : null}
      <Cap x={1200} y={660} at="15.89s" s={30} w={600} c={C.dim}>answer</Cap>
      <Cap x={1200} y={700} at="15.89s" s={48} w={800} c={C.green}>a new unit</Cap>
      <Cap x={1200} y={765} at="17.41s" s={30} w={600} c={C.text}>at the point itself</Cap>
      <Cap x={1200} y={826} at="20.33s" s={30} w={600} c={C.dim} width={560}>only the nearest center matters</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F13 What the radius caps
const PTS: [number, number][] = [[0.3, 40], [0.55, 150], [0.7, 260], [0.85, 320], [0.95, 205]]; // distance, angle (deg)
export const F13: React.FC = () => {
  const S = useS();
  // rho rides up and down on 'choosing', back to 1 by 'represented'
  const ride = S.on('25.76s') ? clamp01((S.f - S.at('25.76s')) / (S.at('30.32s') - S.at('25.76s'))) : 0;
  const rho = ride > 0 && ride < 1 ? 1 + 0.25 * Math.sin(2 * Math.PI * ride) : 1;
  const c: V2 = [430, 640], K = 260;
  // chart
  const ox = 1000, oy = 900, kx = 460, ky = 480;
  const cx = (d: number) => ox + d * kx, cy = (e: number) => oy - e * ky;
  let curve = '';
  for (let i = 0; i <= 60; i++) { const d = 1.5 * i / 60; curve += `${i ? 'L' : 'M'}${cx(d)},${cy(d * d / 2)}`; }
  const most = S.ease('10.24s', 20);
  const cap = rho * rho / 2;
  const hb = S.lin('16.16s', 10);
  return (
    <>
      <H color={C.gold}>What the radius caps</H>
      <Svg>
        <circle cx={c[0]} cy={c[1]} r={rho * K} fill={rgba(C.gold, 0.05)} stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" />
        <line x1={c[0]} y1={c[1]} x2={c[0] + rho * K} y2={c[1]} stroke={C.gold} strokeWidth={3} opacity={0.6} />
        {PTS.map(([d, a], i) => {
          if (!S.on('5.36s', i * 5)) return null;
          const o = S.lin('5.36s', 8, i * 5);
          const p: V2 = [c[0] + d * K * Math.cos(a * Math.PI / 180), c[1] - d * K * Math.sin(a * Math.PI / 180)];
          return <g key={i} opacity={o}>
            <line x1={c[0]} y1={c[1]} x2={p[0]} y2={p[1]} stroke={C.dim} strokeWidth={1.5} opacity={0.5} />
            <circle cx={p[0]} cy={p[1]} r={8} fill={C.text} />
          </g>;
        })}
        <Ctr p={c} r={26} />
        {/* the chart */}
        <line x1={ox} y1={oy} x2={ox + 1.55 * kx} y2={oy} stroke={C.dim} strokeWidth={3} />
        <line x1={ox} y1={oy} x2={ox} y2={cy(1.25)} stroke={C.dim} strokeWidth={3} />
        {[0, 0.5, 1, 1.5].map(d => <text key={d} x={cx(d)} y={oy + 38} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26}>{d}</text>)}
        <text x={ox + 1.55 * kx} y={oy - 14} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={28}>distance d</text>
        <path d={curve} fill="none" stroke={C.text} strokeWidth={4} />
        {PTS.map(([d], i) => S.on('5.36s', i * 5) ? <rect key={i} x={cx(d) - 6} y={cy(d * d / 2 * S.ease('5.36s', 14, i * 5))} width={12} height={(d * d / 2) * ky * S.ease('5.36s', 14, i * 5)} rx={3} fill={C.text} opacity={0.75} /> : null)}
        {S.on('10.24s') ? <g>
          <path d={`M${cx(rho)},${oy} V${lerp(oy, cy(cap), clamp01(most * 2))} H${lerp(cx(rho), ox, clamp01(most * 2 - 1))}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" />
          <line x1={ox - 10} y1={cy(cap)} x2={ox + 1.55 * kx} y2={cy(cap)} stroke={C.gold} strokeWidth={8} strokeLinecap="round" opacity={clamp01(most * 2 - 1)} />
          <text x={cx(rho)} y={oy + 74} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={28}>ρ</text>
        </g> : null}
        {S.on('18.64s') ? <line x1={ox - 10} y1={cy(1)} x2={ox + 1.55 * kx} y2={cy(1)} stroke={C.red} strokeWidth={5} strokeDasharray="14 10" opacity={S.lin('18.64s', 10) * (ride > 0 && ride < 1 ? 0.35 : 1)} /> : null}
      </Svg>
      <div style={{position: 'absolute', left: 1030, top: 250}}><Mx parts={[{t: 'E^t = '}, <Fr key="h" n="1" d="2" c={mix(C.text, C.gold, hb)} />, ' d²']} s={44} /></div>
      <Tx x={310} y={246} s={30} w={600} c={C.dim}>one unit, ρ = {rho.toFixed(2)}</Tx>
      <Illus x={120} y={250} t="for example" />
      {S.on('10.24s') ? <div style={{position: 'absolute', left: ox + 20, top: cy(cap) - 58, opacity: clamp01(most * 2 - 1)}}><Mx parts={['ρ²/2 = ', {t: cap.toFixed(2), c: C.gold}]} s={34} c={C.gold} /></div> : null}
      <Cap x={1030} y={330} at="10.24s" out="s1" s={28} w={600} c={C.dim}>every covered point stays under the bar</Cap>
      <Cap x={1030} y={330} at="18.64s" out="25.76s" s={28} w={600} c={C.red} width={560}>dashed: a cap on squared distance, not on <Mx parts="E^t" s={28} c={C.red} /></Cap>
      {S.on('18.64s') ? <div style={{position: 'absolute', left: ox + 20, top: cy(1) + 12, opacity: S.lin('18.64s', 10) * (ride > 0 && ride < 1 ? 0.35 : 1)}}><Mx parts={[{t: 'ρ² = 1', c: C.red}]} s={34} /></div> : null}
      {S.on('25.76s') ? <Illus x={120} y={975} t="illustration" /> : null}
      <Cap x={1030} y={330} at="25.76s" s={28} w={700} c={C.text} width={560}>choosing ρ = how badly one point may be represented</Cap>
    </>
  );
};
