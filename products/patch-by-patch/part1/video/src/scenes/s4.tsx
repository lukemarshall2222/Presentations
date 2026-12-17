// Scenes for section 4: Maps
import React from 'react';
import {checkerboard} from '@remotion/effects/checkerboard';
import {C, FONT, MONO, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {RING, SOM1, NONB, SQ, SOM2, PAIR, Pl, V2, toS, Ctr, XPt, Cap, Tx, Mx, Fr, RuleCard, lerp, clamp01, useFade, MF, mix, lineD, partial, along} from '../motifs';

const lerp2 = (a: V2, b: V2, t: number): V2 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const bell = (k: number, s: number) => Math.exp(-(k * k) / (2 * s * s));

// ---------------------------------------------------------------- F14 Bring the neighbours
const BX = [200, 350, 500, 650, 800, 950, 1100], BY = 560, WIN = 3;
const XP: V2 = [650, 300];
const IDX = ['i − 3', 'i − 2', 'i − 1', 'i', 'i + 1', 'i + 2', 'i + 3'];
const FLOOR = 960, PH = 260;

export const F14: React.FC = () => {
  const S = useS();
  const fade = useFade();
  // beads move toward x by 0.5 e(l, i), the winner first, then outward
  const beads: V2[] = BX.map((bx, j) => {
    const k = Math.abs(j - WIN);
    const m = S.ease('11.08s', 26, k * 12);
    const e = bell(k, 1);
    return [lerp(bx, bx + 0.5 * e * (XP[0] - bx), m), lerp(BY, BY + 0.5 * e * (XP[1] - BY), m)];
  });
  const beadIn = (j: number) => S.on('7.84s') ? S.sp('7.84s', j * 3) : 0;
  // podium heights
  const rise = [0, 1, 2, 3].map(k => S.ease(['26.0s', '29.6s', '33.28s', '35.6s'][k], 18));
  const sinkT = S.ease('42.56s', 18) * (1 - S.ease('45.6s', 20, 30));
  const sigma = lerp(1, 0.3, S.ease('48.72s', 70));
  const height = (k: number) => {
    const base = S.on('s2') ? bell(k, sigma) : bell(k, 1);
    return base * rise[Math.min(3, k)] * lerp(1, 0.399, sinkT);
  };
  const cst = S.ease('38.72s', 16) * (1 - S.ease('45.6s', 16, 30));
  const xo = S.on('10.24s') ? S.lin('10.24s', 10) : 0;
  return (
    <>
      <H color={C.green}>Bring the neighbours</H>
      <Svg>
        {/* podium */}
        {S.on('26.0s') ? BX.map((bx, j) => {
          const k = Math.abs(j - WIN), h = height(k) * PH;
          const v = h / PH;
          return <g key={'p' + j}>
            <rect x={bx - 58} y={FLOOR - h} width={116} height={Math.max(h, 2)} rx={8} fill={k === 0 ? rgba(C.green, 0.5) : rgba(C.gold, 0.35)} stroke={k === 0 ? C.green : C.gold} strokeWidth={2.5} />
            {rise[Math.min(3, k)] > 0.05 ? <text x={bx} y={FLOOR - h - 12} textAnchor="middle" fill={sinkT > 0.5 ? C.red : C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>{v.toFixed(2)}</text> : null}
          </g>;
        }) : null}
        <line x1={120} y1={FLOOR} x2={1180} y2={FLOOR} stroke={C.dim} strokeWidth={3} opacity={S.lin('26.0s', 10)} />
        {/* the string */}
        {S.on('7.84s') ? <path d={lineD(beads)} fill="none" stroke={C.slate} strokeWidth={3} opacity={S.lin('7.84s', 14)} /> : null}
        {S.on('11.08s') ? beads.map((b, j) => <line key={'t' + j} x1={BX[j]} y1={BY} x2={b[0]} y2={b[1]} stroke={C.dim} strokeWidth={2} strokeDasharray="4 6" opacity={0.6} />) : null}
        {xo > 0 ? <XPt p={XP} o={xo} label="x" /> : null}
        {beads.map((b, j) => beadIn(j) > 0 ? <Ctr key={j} p={b} r={22} s={beadIn(j)} ring={j === WIN && S.on('10.24s') ? C.green : undefined} /> : null)}
        {S.on('7.84s') ? IDX.map((t, j) => <text key={'i' + j} x={BX[j]} y={BY + 64} textAnchor="middle" fill={j === WIN ? C.green : C.dim} fontFamily={MONO} fontWeight={700} fontSize={26} opacity={S.lin('7.84s', 10, j * 3)}>{t}</text>) : null}
      </Svg>
      <Cap x={1200} y={250} at="4.4s" s={36} w={800} c={C.text}>self-organizing map (SOM)</Cap>
      <Cap x={1200} y={300} at="7.84s" s={28} w={600} c={C.dim}>units in order, like beads on a string</Cap>
      <RuleCard x={1200} y={370} at="17.76s" parts={['Δm_l = η ', {t: 'e(l, i)', c: C.gold}, ' (x − m_l)']} s={42} />
      {S.on('26.0s') ? (
        <div style={{position: 'absolute', left: 1200, top: 510, opacity: S.lin('26.0s', 12), display: 'flex', alignItems: 'center', whiteSpace: 'nowrap'}}>
          <Mx parts="e(l, i) =" s={36} style={{marginRight: 12}} />
          <span style={{display: 'inline-block', overflow: 'hidden', maxWidth: 190 * cst, opacity: cst, verticalAlign: 'middle'}}>
            <Mx parts={[<Fr key="c" n="1" d="√(2π) σ" c={C.red} s={0.85} />]} s={36} />
          </span>
          <Mx parts={['exp(−', <Fr key="e" n="(l − i)²" d="2σ²" s={0.85} />, ')']} s={36} />
        </div>
      ) : null}
      <Cap x={1200} y={600} at="26.0s" s={28} w={600} c={C.dim}>a bell over the index, σ = 1</Cap>
      <Cap x={1200} y={660} at="45.6s" out="s2" s={30} w={700} c={C.red} width={580}>with the constant: the winner would take only 40 % of its step</Cap>
      {/* sigma slider */}
      {S.on('s2') ? (() => {
        const x0 = 1220, x1 = 1720, xs = lerp(x1, x0, (1 - sigma) / 0.7 * 0.7 / 0.7);
        const kx = lerp(x1, x0, (1 - sigma) / 0.7);
        void xs;
        return <>
          <Svg style={{opacity: S.lin('s2', 10)}}>
            <line x1={x0} y1={720} x2={x1} y2={720} stroke={C.line} strokeWidth={8} strokeLinecap="round" />
            <circle cx={kx} cy={720} r={16} fill={C.gold} />
          </Svg>
          <Tx x={1200} y={750} s={34} w={700} c={C.text} mono o={S.lin('s2', 10)}>σ = {sigma.toFixed(2)}</Tx>
          <Tx x={1460} y={758} s={26} w={600} c={C.dim} o={S.lin('s2', 10)}>shrinks over time</Tx>
        </>;
      })() : null}
      <Cap x={1200} y={840} at="52.64s" s={36} w={800} c={C.green}>only the winner: just like k-means</Cap>
      {fade(0) < 0 ? null : null}
    </>
  );
};

// ---------------------------------------------------------------- F15 Pause: how far does the neighbour go?
export const F15: React.FC = () => {
  const S = useS();
  const W: V2 = [380, 820], N: V2 = [620, 820], XQ: V2 = [760, 360];
  const track = (a: V2, f: number, c: string, o: number) => {
    const p = lerp2(a, XQ, f);
    return <g opacity={o}>
      <line x1={a[0]} y1={a[1]} x2={XQ[0]} y2={XQ[1]} stroke={C.line} strokeWidth={18} strokeLinecap="round" />
      {f > 0 ? <line x1={a[0]} y1={a[1]} x2={p[0]} y2={p[1]} stroke={c} strokeWidth={18} strokeLinecap="round" /> : null}
    </g>;
  };
  const wf = 0.5 * S.ease('4.4s', 18);
  const nf = 0.3033 * S.ease('26.74s', 18);
  const sqX = 1080, sqY = 400, sqS = 400;
  const hM = S.ease('22.58s', 14), wM = S.ease('23.78s', 14);
  return (
    <>
      <H color={C.green}>Pause: how far does the neighbour go?</H>
      {S.on(0) ? <div style={{position: 'absolute', left: 1080, top: 250, opacity: S.lin(0, 10)}}><Chip color={C.violet} size={36} mono>σ = 1</Chip></div> : null}
      {S.on('1.68s') ? <div style={{position: 'absolute', left: 1270, top: 250, opacity: S.lin('1.68s', 10)}}><Chip color={C.green} size={36} mono>η = 0.5</Chip></div> : null}
      <Svg>
        {S.on('3.8s') ? <g opacity={S.lin('3.8s', 12)}>
          <line x1={240} y1={W[1]} x2={780} y2={W[1]} stroke={C.dim} strokeWidth={3} />
          {track(W, wf, C.green, 1)}
          {track(N, nf, C.gold, 1)}
          <XPt p={XQ} r={16} label="x" lx={24} ly={-10} />
          <Ctr p={W} r={26} ring={C.green} />
          <Ctr p={N} r={26} ring={S.on('7.28s') ? C.gold : undefined} />
          <text x={W[0]} y={W[1] + 74} textAnchor="middle" fill={C.green} fontFamily={MONO} fontWeight={700} fontSize={28}>i</text>
          <text x={N[0]} y={N[1] + 74} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontWeight={700} fontSize={28}>i + 1</text>
        </g> : null}
        {/* the unit square: area = e x eta */}
        {S.on('19.38s') ? <g opacity={S.lin('19.38s', 12)}>
          <rect x={sqX} y={sqY} width={sqS} height={sqS} fill="none" stroke={C.dim} strokeWidth={3} />
          {hM > 0 ? <line x1={sqX - 20} y1={sqY + sqS * (1 - 0.6065)} x2={sqX + sqS * hM} y2={sqY + sqS * (1 - 0.6065)} stroke={C.violet} strokeWidth={4} strokeDasharray="10 6" /> : null}
          {wM > 0 ? <line x1={sqX + sqS * 0.5} y1={sqY + sqS + 20} x2={sqX + sqS * 0.5} y2={sqY + sqS - sqS * wM} stroke={C.green} strokeWidth={4} strokeDasharray="10 6" /> : null}
          {wM > 0 ? <rect x={sqX} y={sqY + sqS * (1 - 0.6065)} width={sqS * 0.5} height={sqS * 0.6065} fill={rgba(C.gold, 0.45 * S.lin('23.78s', 12, 8))} stroke={C.gold} strokeWidth={3} opacity={S.lin('23.78s', 12, 8)} /> : null}
        </g> : null}
      </Svg>
      <Cap x={W[0] + 90} y={(W[1] + XQ[1]) / 2 + 20} at="4.4s" s={32} w={700} c={C.green} mono right width={300}>0.5</Cap>
      <Cap x={N[0] + 70} y={(N[1] + XQ[1]) / 2 + 30} at="26.74s" s={32} w={700} c={C.gold} mono>0.30</Cap>
      <Cap x={510} y={920} at="9.36s" s={40} w={700} c={C.text} center width={900}>how far along its own track?</Cap>
      <Ring x={1760} y={160} />
      <Cap x={1080} y={330} at="16.02s" s={56} w={800} c={C.green} mono>≈ 0.30</Cap>
      <Cap x={sqX - 180} y={sqY + sqS * (1 - 0.6065) - 22} at="22.58s" s={30} w={700} c={C.violet} mono>e = 0.61</Cap>
      <Cap x={sqX + sqS * 0.5 - 80} y={sqY + sqS + 30} at="23.78s" s={30} w={700} c={C.green} mono>η = 0.5</Cap>
      <Cap x={sqX + 30} y={sqY + sqS - 120} at="23.78s" d={10} s={34} w={800} c={C.text} mono>0.30</Cap>
      <Cap x={sqX + sqS + 30} y={sqY + sqS - 40} at="19.38s" s={26} w={600} c={C.dim}>1 × 1</Cap>
      <Cap x={sqX + sqS + 30} y={sqY + sqS * 0.3} at="23.78s" d={10} s={28} w={600} c={C.dim} width={300}>area = e × η</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F16 A chain on a ring
const RingPanel: React.FC<{x: number; y: number; k: number; units: V2[]; joined: number; baton: number; zig?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, k, units, joined, baton, o = 1, children}) => {
  const pl: Pl = {cx: x + 3.0 * k, cy: y + 3.0 * k, k};
  const pts = units.map(u => toS(pl, u));
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={6 * k} height={6 * k} rx={22} fill={C.panel} stroke={C.line} strokeWidth={2.5} />
      {RING.map((p, i) => { const q = toS(pl, p); return <circle key={i} cx={q[0]} cy={q[1]} r={3.5} fill={C.dim} opacity={0.55} />; })}
      {joined > 0 ? <path d={lineD(partial(pts, joined))} fill="none" stroke={C.gold} strokeWidth={3.5} opacity={0.85} /> : null}
      {pts.map((p, i) => <circle key={'u' + i} cx={p[0]} cy={p[1]} r={9} fill={C.gold} stroke={C.bg} strokeWidth={2} />)}
      {baton > 0 && baton < 1.001 ? (() => { const b = along(pts, baton); return <g><circle cx={b[0]} cy={b[1]} r={17} fill={C.green} opacity={0.35} /><circle cx={b[0]} cy={b[1]} r={10} fill={C.green} /></g>; })() : null}
      {children}
    </g>
  );
};

export const F16: React.FC = () => {
  const S = useS();
  const state = S.on('20.48s') ? '6000' : S.on('17.28s') ? '1000' : S.on('9.16s') ? '150' : '0';
  const two = S.ease('s1', 24);
  const kA = lerp(125, 115, two);
  const xA = lerp(960 - 3 * 125, 150, two), yA = lerp(240, 245, two);
  const batonA = S.on('24.48s') && !S.on('27.36s', 12) ? clamp01((S.f - S.at('24.48s')) / (S.at('27.36s') - S.at('24.48s'))) : 0;
  const joinB = S.on('34.24s') ? S.ease('34.24s', 30) : 0;
  const batonB = S.on('36.24s') && !S.on('38.6s', 10) ? clamp01((S.f - S.at('36.24s')) / (S.at('38.6s') - S.at('36.24s'))) : 0;
  const clock = {'0': '0', '150': '150', '1000': '1,000', '6000': '6,000'}[state];
  return (
    <>
      <H color={C.violet}>A chain on a ring</H>
      <Svg>
        {S.on('4.88s') ? <RingPanel x={xA} y={yA} k={kA} units={S.on('7.12s') ? SOM1[state] : []} joined={S.on('7.12s') ? 1 : 0} baton={batonA} o={S.lin('4.88s', 12)} /> : null}
        {S.on('s1') ? <RingPanel x={1020} y={245} k={115} units={NONB} joined={joinB} baton={batonB} o={S.lin('s1', 12, 10)} /> : null}
      </Svg>
      {S.on('7.12s') ? (
        <div style={{position: 'absolute', left: xA + 22, top: yA + 6 * kA - 104, opacity: S.lin('7.12s', 10), fontFamily: FONT}}>
          <div style={{fontFamily: MF, fontSize: 32, fontWeight: 800, color: C.text}}>updates: <span style={{color: C.gold}}>{clock}</span></div>
          <div style={{fontFamily: MF, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 4}}>σ: 4 → 0.3, one run</div>
        </div>
      ) : null}
      <Cap x={xA + 22} y={yA + 18} at="4.88s" s={26} w={600} c={C.dim}>300 of 600 points shown, computed</Cap>
      <Cap x={1042} y={263} at="s1" d={10} s={26} w={600} c={C.dim}>same 16 units, winner only (computed)</Cap>
      <Cap x={150 + 345} y={950} at="39.0s" s={30} w={700} c={C.green} center width={700}>neighbours share the update: in order</Cap>
      <Cap x={1020 + 345} y={950} at="39.0s" s={30} w={700} c={C.red} center width={700}>winner only: out of order</Cap>
      <Cap x={1340} y={900} at="24.48s" out="s1" s={30} w={600} c={C.green}>the relay runs once around</Cap>
      {S.on('24.48s') ? <Illus x={1730} y={900} at="24.48s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F17 A map of the square
const GX = 150, GY = 420, GS = 48; // the units' own grid at the left
const FX = 700, FY = 270, FS = 640; // the square frame
const gridPos = (n: number): V2 => [GX + Math.floor(n / 8) * GS, GY + (7 - (n % 8)) * GS];
const sqPos = (p: V2): V2 => [FX + p[0] * FS, FY + (1 - p[1]) * FS];

export const F17: React.FC = () => {
  const S = useS();
  const st = S.on('19.28s') ? '8000' : S.on('17.12s') ? '2000' : S.on('16.32s') ? '300' : '0';
  const fly = S.ease('13.28s', 24);
  const lay = S.ease('31.92s', 30);
  const inFrame = S.on('13.28s');
  const node = (n: number): V2 => {
    const g = gridPos(n);
    if (!inFrame) return g;
    const f = sqPos(SOM2[st][n]);
    if (S.on('31.92s')) return lerp2(f, g, lay);
    return lerp2(g, f, fly);
  };
  const N = Array.from({length: 64}, (_, n) => node(n));
  const lit = S.on('24.0s') ? [PAIR.ia, PAIR.ib] : [];
  const chk0 = S.at('19.52s'), chk1 = chk0 + 90;
  const chkOn = S.f >= chk0 && S.f < chk1;
  const chkO = chkOn ? Math.min(clamp01((S.f - chk0) / 10), clamp01((chk1 - S.f) / 15)) : 0;
  const gridO = S.on('3.04s') ? S.lin('3.04s', 12) : 0;
  const clock = {'0': '0', '300': '300', '2000': '2,000', '8000': '8,000'}[st];
  const ringK = 40, ringPl: Pl = {cx: 1640, cy: 790, k: ringK};
  return (
    <>
      <H color={C.violet}>A map of the square</H>
      {/* the goal frame and its points */}
      {S.on('11.84s') ? (
        <Svg style={{opacity: S.lin('11.84s', 12)}}>
          <rect x={FX} y={FY} width={FS} height={FS} fill={rgba('#ffffff', 0.02)} stroke={C.slate} strokeWidth={6} />
          {SQ.map((p, i) => { const q = sqPos(p); return <circle key={i} cx={q[0]} cy={q[1]} r={4} fill={C.dim} opacity={0.6} />; })}
        </Svg>
      ) : null}
      {/* checkerboard: 64 equal squares, one per unit */}
      {chkOn ? (
        <Fx x={FX} y={FY} w={FS} h={FS} style={{opacity: 0.2 * chkO}} effects={[checkerboard({colors: ['#b39dff', '#16181d'], cellSize: FS / 8, offsetX: 0, offsetY: 0})]}>
          <div style={{width: FS, height: FS, background: '#16181d'}} />
        </Fx>
      ) : null}
      <Svg style={{opacity: gridO}}>
        {N.map((p, n) => {
          const a = Math.floor(n / 8), b = n % 8;
          return <g key={'l' + n}>
            {a < 7 ? <line x1={p[0]} y1={p[1]} x2={N[n + 8][0]} y2={N[n + 8][1]} stroke={C.violet} strokeWidth={2.5} opacity={0.8} /> : null}
            {b < 7 ? <line x1={p[0]} y1={p[1]} x2={N[n + 1][0]} y2={N[n + 1][1]} stroke={C.violet} strokeWidth={2.5} opacity={0.8} /> : null}
          </g>;
        })}
        {N.map((p, n) => <circle key={n} cx={p[0]} cy={p[1]} r={lit.includes(n) ? 11 : 7} fill={lit.includes(n) ? C.green : C.violet} stroke={lit.includes(n) ? C.text : 'none'} strokeWidth={2} />)}
        {S.on('22.0s') && !S.on('31.92s') ? [PAIR.a, PAIR.b].map((p, i) => {
          const q = sqPos(p);
          const w = N[i ? PAIR.ib : PAIR.ia];
          return <g key={i} opacity={S.lin('22.0s', 10)}>
            {S.on('24.0s') ? <line x1={q[0]} y1={q[1]} x2={lerp(q[0], w[0], S.ease('24.0s', 12))} y2={lerp(q[1], w[1], S.ease('24.0s', 12))} stroke={C.green} strokeWidth={3} /> : null}
            <circle cx={q[0]} cy={q[1]} r={9} fill={C.text} stroke={C.green} strokeWidth={3} />
          </g>;
        }) : null}
      </Svg>
      <Cap x={GX - 20} y={GY - 70} at="3.04s" s={28} w={700} c={C.violet}>the units' own grid</Cap>
      <Cap x={GX - 20} y={GY + 8 * GS + 10} at="3.04s" s={26} w={600} c={C.dim}>8 × 8 = 64 units</Cap>
      {S.on('13.28s') ? (
        <div style={{position: 'absolute', left: 1400, top: 280, opacity: S.lin('13.28s', 10)}}>
          <div style={{fontFamily: MF, fontSize: 34, fontWeight: 800, color: C.text}}>updates: <span style={{color: C.violet}}>{clock}</span></div>
          <div style={{fontFamily: MF, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 6}}>0 · 300 · 2,000 · 8,000</div>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 2}}>one run, computed</div>
        </div>
      ) : null}
      <Cap x={1400} y={440} at="11.84s" s={26} w={600} c={C.dim} width={420}>400 uniform points shown</Cap>
      <Cap x={1400} y={500} at="19.52s" out="22.0s" s={28} w={700} c={C.violet} width={420}>64 equal squares: an even share each</Cap>
      <Cap x={1400} y={500} at="22.0s" s={30} w={700} c={C.green} width={420}>nearby inputs land on nearby units</Cap>
      <Cap x={1400} y={580} at="31.92s" s={28} w={600} c={C.text} width={420}>laid flat: the two winners sit side by side</Cap>
      {S.on('19.52s') ? <Illus x={FX} y={FY + FS + 14} at="19.52s" /> : null}
      {/* callback: the ring chain, small */}
      {S.on('39.36s') ? (
        <>
          <Svg style={{opacity: S.lin('39.36s', 12)}}>
            <rect x={ringPl.cx - 3 * ringK} y={ringPl.cy - 3 * ringK} width={6 * ringK} height={6 * ringK} rx={14} fill={C.panel} stroke={C.line} strokeWidth={2} />
            {RING.map((p, i) => i % 2 ? null : (() => { const q = toS(ringPl, p); return <circle key={i} cx={q[0]} cy={q[1]} r={2.5} fill={C.dim} opacity={0.6} />; })())}
            <path d={lineD(SOM1['6000'].map(u => toS(ringPl, u)))} fill="none" stroke={C.gold} strokeWidth={2.5} />
            {SOM1['6000'].map((u, i) => { const q = toS(ringPl, u); return <circle key={'u' + i} cx={q[0]} cy={q[1]} r={5} fill={C.gold} />; })}
          </Svg>
          <Cap x={1400} y={ringPl.cy + 3 * ringK + 12} at="39.36s" s={26} w={600} c={C.text} width={420}>a one-dimensional map settles along the densest curve</Cap>
        </>
      ) : null}
    </>
  );
};
