// Scenes for section 3: The math: 20 Hz (S3-1, S3-2, S3-3, S3-4)
import React from 'react';
import {starburst} from '@remotion/effects/starburst';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Reg, Lb, Tx, Draw, Pill, Header, Footnote, Gear, Wheel, Flowchart, lerp, clamp01, mix, txt, usePulse, TIMBER} from '../motifs';

/** The two-stage gear train driven by a mill wheel (illustration). Positions in frame coordinates. */
export const GT = {W: {x: 300, y: 540, r: 140}, P0: {x: 500, y: 540, r: 36}, G1: {x: 646, y: 540, r: 110}, G2: {x: 832, y: 540, r: 150}};
export const GearTrain: React.FC<{t: number; show?: {w: number; g1: number; g2: number}; g1r?: number; g2r?: number; glow?: {w?: number; g1?: number; g2?: number}; peg?: number; lever?: number; dx?: number; dy?: number; k?: number}> =
  ({t, show = {w: 1, g1: 1, g2: 1}, g1r = 110, g2r = 150, glow = {}, peg = 0, lever = 0, dx = 0, dy = 0, k = 1}) => {
    const g1x = GT.P0.x + GT.P0.r + g1r, g2x = g1x + 36 + g2r;
    const a0 = t * 12, a1 = -t * 4, a2 = t * 1.6;
    return (
      <g transform={`translate(${dx} ${dy}) scale(${k})`}>
        {show.w > 0 ? <g opacity={show.w}>
          <Wheel x={GT.W.x} y={GT.W.y} r={GT.W.r} ang={a0} />
          {glow.w ? <circle cx={GT.W.x} cy={GT.W.y} r={GT.W.r + 26} fill="none" stroke={C.gold} strokeWidth={6} opacity={glow.w} /> : null}
          <line x1={GT.W.x} y1={GT.W.y} x2={GT.P0.x} y2={GT.P0.y} stroke={TIMBER} strokeWidth={10} />
          <Gear x={GT.P0.x} y={GT.P0.y} r={GT.P0.r} teeth={9} ang={a0} />
        </g> : null}
        {show.g2 > 0 ? <g opacity={show.g2}>
          <Gear x={g2x} y={GT.P0.y} r={g2r} teeth={Math.round(g2r / 4)} ang={a2} glow={glow.g2} c={mix(TIMBER, '#7a5a3c', 0.5)} />
          <line x1={g2x} y1={GT.P0.y} x2={g2x + g2r + 120} y2={GT.P0.y} stroke={TIMBER} strokeWidth={10} />
          {peg > 0 ? <circle cx={g2x + Math.cos((a2 - 90 + 0) * Math.PI / 180 + 0) * (g2r - 18)} cy={GT.P0.y + Math.sin((a2 - 90) * Math.PI / 180) * (g2r - 18)} r={11} fill={C.gold} stroke="#000" strokeWidth={2} opacity={peg} /> : null}
          {peg > 0 ? <g opacity={peg} transform={`rotate(${-lever * 18} ${g2x + 70} ${GT.P0.y - g2r - 40})`}>
            <line x1={g2x + 70} y1={GT.P0.y - g2r - 40} x2={g2x - 6} y2={GT.P0.y - g2r + 22} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
            <circle cx={g2x + 70} cy={GT.P0.y - g2r - 40} r={9} fill="#3a3f4a" stroke={C.slate} strokeWidth={3} />
          </g> : null}
        </g> : null}
        {show.g1 > 0 ? <g opacity={show.g1}>
          <Gear x={g1x} y={GT.P0.y} r={g1r} teeth={Math.max(8, Math.round(g1r / 3.7))} ang={a1} glow={glow.g1} />
          <Gear x={g1x} y={GT.P0.y} r={36} teeth={9} ang={a1} c={mix(TIMBER, '#d0a070', 0.3)} />
        </g> : null}
      </g>
    );
  };
const gx = (g1r = 110, g2r = 150) => {const g1x = GT.P0.x + GT.P0.r + g1r; return {g1x, g2x: g1x + 36 + g2r};};

// S3-1: a two-stage reduction gear train from a mill wheel; a rim peg tripping a lever
export const F09: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const turnFrom = S.at('5.52s');
  const t = Math.max(0, S.f - turnFrom);
  const {g1x, g2x} = gx();
  // the peg reaches the lever on "matches," and again every 225 frames
  const trip0 = S.at('14.64s');
  const a2 = t * 1.6;
  const pegOff = -((trip0 - turnFrom) * 1.6) ; // peg angle relative so it is at the top at trip0
  const trips = [0, 1, 2, 3].map(i => trip0 + i * 225).filter(f => f < S.dur);
  const lever = trips.reduce((m, f) => Math.max(m, S.f >= f && S.f < f + 14 ? Math.sin(((S.f - f) / 14) * Math.PI) : 0), 0);
  const pulses = [S.at('18.00s'), ...trips.filter(f => f > S.at('18.00s'))];
  const LX0 = g2x + 150 + 130, LX1 = 1800, LY = 540;
  const f1 = S.ease('20.16s', 16);
  const tm = (k: string) => S.on(k) ? C.gold : C.text;
  return (
    <>
      <H color={C.gold} at="0.30s">Two dividers in a row</H>
      <Header bright={pulse('0.48s', 30)} />
      <Illus x={110} y={250} at="3.52s" />
      <Svg>
        {/* the trains: the peg drawn by its own rotation */}
        <g>
          <GearTrain t={t} show={{w: S.ease('3.52s', 16), g1: S.ease('8.40s', 14), g2: S.ease('11.20s', 14)}} glow={{w: pulse('22.80s', 30), g1: pulse('24.40s', 30) + 0.8 * pulse('37.44s', 20) + 0.8 * pulse('37.44s', 20, 20), g2: pulse('25.60s', 30) + 0.8 * pulse('37.44s', 20) + 0.8 * pulse('37.44s', 20, 20)}} peg={0} />
          {S.on('14.04s') ? (() => { const ang = (a2 + pegOff - 90) * Math.PI / 180; return <circle cx={g2x + Math.cos(ang) * 132} cy={LY + Math.sin(ang) * 132} r={12} fill={C.gold} stroke="#000" strokeWidth={2} opacity={S.ease('14.04s', 8)} />; })() : null}
          {S.on('14.04s') ? <g opacity={S.ease('14.04s', 8)} transform={`rotate(${-lever * 20} ${g2x + 80} ${LY - 210})`}>
            <line x1={g2x + 80} y1={LY - 210} x2={g2x - 4} y2={LY - 140} stroke={C.slate} strokeWidth={9} strokeLinecap="round" />
            <circle cx={g2x + 80} cy={LY - 210} r={10} fill="#3a3f4a" stroke={C.slate} strokeWidth={3} />
          </g> : null}
        </g>
        {/* the interrupt line from the output shaft */}
        {S.on('18.00s') ? <g>
          <line x1={LX0} y1={LY} x2={LX0 + (LX1 - LX0) * S.ease('18.00s', 14)} y2={LY} stroke={rgba(C.rose, 0.5)} strokeWidth={4} />
          {pulses.map((f, i) => { const p = (S.f - f) / 40; return p > 0 && p < 1 ? <circle key={i} cx={lerp(LX0, LX1, p)} cy={LY} r={13} fill={C.rose} /> : null; })}
        </g> : null}
        {/* the period: a bracket between two rose pulses */}
        {S.on('31.12s') ? <g opacity={S.ease('31.12s', 12)}>
          <line x1={1320} y1={LY - 26} x2={1320} y2={LY + 26} stroke={C.rose} strokeWidth={6} />
          <line x1={1640} y1={LY - 26} x2={1640} y2={LY + 26} stroke={C.rose} strokeWidth={6} />
          <path d={`M1320,${LY - 56} L1320,${LY - 70} L1640,${LY - 70} L1640,${LY - 56}`} stroke={C.gold} strokeWidth={4} fill="none" />
        </g> : null}
      </Svg>
      <Lb at="5.52s" x={GT.W.x} y={GT.W.y + GT.W.r + 50} s={32} c={C.gold} mono align="center" w={300}>4 MHz</Lb>
      <In at="8.40s" x={g1x - 110} y={GT.P0.y - 210} w={220}><div style={{textAlign: 'center'}}><Pill c={C.lilac} s={28} mono>{S.on('37.44s') ? '÷ ?' : '÷ prescaler'}</Pill></div></In>
      <In at="11.20s" x={g2x - 110} y={GT.P0.y + 170} w={220}><div style={{textAlign: 'center'}}><Pill c={C.lilac} s={28} mono>{S.on('37.44s') ? '÷ ?' : '÷ compare'}</Pill></div></In>
      <Lb at="18.00s" x={(LX0 + LX1) / 2} y={LY + 30} s={28} c={C.rose} align="center" w={600}>interrupt frequency</Lb>
      <Lb at="34.32s" x={1480} y={LY - 120} s={30} c={C.gold} mono align="center" w={500}>1 / 20 Hz = 50 ms</Lb>
      {/* the formula */}
      {f1 > 0 ? <div style={{position: 'absolute', left: 0, width: 1920, top: 790, textAlign: 'center', opacity: f1, ...txt(40, 600, C.text, true)}}>
        <span style={{color: tm('22.80s')}}>interruptFrequency</span> = <span style={{color: tm('22.80s')}}>clockIn</span> / (<span style={{color: tm('24.40s')}}>prescaler</span> × <span style={{color: tm('25.60s')}}>compare</span>)
      </div> : null}
      <Lb at="27.36s" x={560} y={870} s={34} c={C.gold} mono align="center" w={600}>clockIn = 4 MHz</Lb>
      <Lb at="28.48s" x={1300} y={870} s={34} c={C.gold} mono align="center" w={800}>interruptFrequency = 20 Hz</Lb>
      <Lb at="37.44s" x={1480} y={640} s={30} c={C.lilac} it align="center" w={800}>pick prescaler and compare</Lb>
      <Footnote />
    </>
  );
};

// S3-2: a ladder of bit rows whose reach bars step out by one doubling per bit
export const F10: React.FC = () => {
  const S = useS();
  const K = 20, X = 300;
  const dimL = S.ease('36.96s', 14);
  const rows = [
    {n: 8, y: 300, at: '7.44s', v: '255', cw: 30},
    {n: 10, y: 390, at: '10.48s', v: '1,023', cw: 30},
    {n: 16, y: 480, at: '14.72s', v: '65,535', cw: 30},
    {n: 24, y: 570, at: '18.96s', v: '16,777,215', cw: 26},
    {n: 64, y: 680, at: '31.44s', v: '≈ 1.8 × 10^19', cw: 19},
  ];
  const deck = S.ease('34.16s', 40);
  return (
    <>
      <H color={C.lilac} at="0.30s">Every register has a size</H>
      <Header />
      <Lb at="3.68s" x={1820} y={140} s={34} c={C.text} mono align="right" w={1000}>n bits ⇒ 2^n values · largest 2^n − 1</Lb>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.75 * dimL}}>
        <Svg>
          {rows.map((r, i) => {
            const a = S.ease(r.at, 16);
            if (a <= 0) return null;
            const ch = r.n === 64 ? 34 : 40;
            const bar = S.ease(r.at, 22, 6);
            return (
              <g key={i} opacity={a}>
                <Reg x={X} y={r.y} n={r.n} cw={r.cw} ch={ch} bits={0} idx={false} digits={false} cellC={j => i === 0 && j === 7 && S.on('24.00s') ? C.rose : undefined} />
                <rect x={X} y={r.y + ch + 8} width={r.n * K * bar} height={12} rx={6} fill={C.gold} />
                {r.n > 8 ? <line x1={X + (r.n - 1) * K} y1={r.y + ch + 4} x2={X + (r.n - 1) * K} y2={r.y + ch + 24} stroke={rgba(C.gold, 0.4)} strokeWidth={2} /> : null}
              </g>
            );
          })}
          {deck > 0 ? <g>
            <rect x={X} y={800} width={(1800 - X) * deck} height={12} rx={6} fill={C.gold} />
            {deck > 0.95 ? <polygon points="1800,794 1830,806 1800,818" fill={C.gold} /> : null}
            {[0, 1, 2].map(k => <rect key={k} x={110 + k * 12} y={760 + k * 6} width={70} height={96} rx={8} fill={k === 2 ? '#e8e4da' : '#bdb8ad'} stroke="#555" strokeWidth={2} />)}
            <text x={169} y={830} fill="#c0392b" fontSize={34} fontFamily="Figtree" fontWeight={800} textAnchor="middle">♥</text>
          </g> : null}
        </Svg>
        {rows.map((r, i) => <Lb key={i} at={r.at} x={100} y={r.y + (r.n === 64 ? 2 : 4)} s={28} c={C.text}>{`${r.n} bits`}</Lb>)}
        {rows.map((r, i) => <Lb key={'v' + i} at={r.at} d={8} x={X + r.n * r.cw + 20} y={r.y + (r.n === 64 ? 0 : 2)} s={30} c={C.lilac} mono>{r.v}</Lb>)}
        <Lb at="13.68s" x={X + 10 * 30 + 140} y={392} s={28} c={C.gold}>our prescaler</Lb>
        <Lb at="21.68s" x={X + 24 * 26 + 230} y={572} s={30} c={C.gold}>≈ 16.8 million</Lb>
        <Lb at="24.00s" x={X + 8 * 30 + 100} y={260} s={26} c={C.rose}>top bit: sign</Lb>
        <Lb at="27.60s" x={X + 8 * 30 + 110} y={302} s={30} c={C.rose} mono>{S.on('29.40s') ? 'signed: −128 … 127' : 'signed: −128 …'}</Lb>
        <Lb at="34.16s" x={1800} y={750} s={30} c={C.gold} mono align="right" w={900}>52! ≈ 8 × 10^67 orders</Lb>
      </div>
      {/* the three rules, over the ladder */}
      {[['whole numbers', '38.16s'], ['compare ≤ 255', '39.52s'], ['prescaler ≤ 1,023', '42.40s']].map(([t, k], i) => (
        <In key={i} at={k} x={170 + i * 540} y={440} w={500} from="pop">
          <div style={{boxSizing: 'border-box', padding: '28px 24px', borderRadius: 20, border: `3px solid ${C.lilac}`, background: '#2a2540', textAlign: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', ...txt(40, 700, C.text, i > 0)}}>{t}</div>
        </In>
      ))}
      <Footnote />
    </>
  );
};

// S3-3: a number line between 784 and 785; 200,000 parting along a seam into two fitting pieces (starburst)
export const F11: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const nl = S.ease('14.04s', 16) * (1 - S.ease('35.12s', 14));
  const NX0 = 460, NX1 = 1460, NY = 640;
  const mx = lerp(NX0, NX1, 0.31);
  const s3 = S.ease('35.12s', 14);
  const blockIn = S.ease('40.96s', 14);
  const seam = S.ease('42.24s', 20);
  const part = S.ease('43.00s', 18);
  const drop1 = S.ease('46.20s', 20), drop2 = S.ease('48.08s', 20);
  const nudge = pulse('32.96s', 12);
  const burstOn = S.on('48.80s') && !S.on('51.84s');
  const burstO = S.ease('48.80s', 10) * (1 - S.ease('50.80s', 30));
  const res = S.ease('48.80s', 12);
  // pieces
  const p1x = lerp(lerp(860, 700, part), 560, drop1), p1y = lerp(450, 690, drop1);
  const p2x = lerp(lerp(1060, 1220, part), 1360, drop2), p2y = lerp(450, 690, drop2);
  return (
    <>
      <H color={C.gold} at="0.30s">Round it, or factor it</H>
      <Header />
      {/* the two slots */}
      <In at="1.36s" x={100} y={250} w={800}>
        <div style={{display: 'flex', gap: 30, alignItems: 'center'}}>
          <span style={txt(28, 600, C.lilac)}>prescaler</span>
          <span style={{...txt(32, 700, C.text, true), border: `3px solid ${C.lilac}`, borderRadius: 10, padding: '2px 16px', minWidth: 90, display: 'inline-block', textAlign: 'center', background: rgba(C.lilac, 0.1)}}>{S.on('35.12s') ? ' ' : (S.on('10.84s') ? '?' : ' ')}</span>
          <span style={txt(28, 600, C.lilac)}>compare</span>
          <span style={{...txt(32, 700, C.text, true), border: `3px solid ${C.lilac}`, borderRadius: 10, padding: '2px 16px', minWidth: 90, display: 'inline-block', textAlign: 'center', background: rgba(C.lilac, S.on('3.84s') && !S.on('35.12s') ? 0.4 : 0.1), transform: `translateX(${nudge * 14}px)`}}>{S.on('3.84s') && !S.on('35.12s') ? '255' : ' '}</span>
          {S.on('32.96s') && !S.on('35.12s') ? <span style={{display: 'inline-block', width: 8, height: 50, background: C.red, borderRadius: 4, marginLeft: -22}} /> : null}
        </div>
      </In>
      <Lb at="6.40s" out="35.12s" x={960} y={360} s={46} c={C.text} mono align="center" w={1400}>
        4,000,000 / (255 × 20){S.on('10.84s') ? <span style={{color: C.gold}}> = 784.31</span> : null}
      </Lb>
      {/* the number line */}
      <Svg>
        {nl > 0 ? <g opacity={nl}>
          <line x1={NX0} y1={NY} x2={NX1} y2={NY} stroke={C.gold} strokeWidth={5} />
          {[NX0, NX1].map(x => <line key={x} x1={x} y1={NY - 22} x2={x} y2={NY + 22} stroke={C.gold} strokeWidth={5} />)}
          <circle cx={mx} cy={NY} r={13} fill={C.gold} />
        </g> : null}
        {nl > 0 && S.on('15.04s') ? <g opacity={nl}><Draw d={`M${mx},${NY - 40} Q${(mx + NX1) / 2},${NY - 120} ${NX1},${NY - 40}`} p={S.ease('15.04s', 18)} c={C.gold} w={4} /></g> : null}
        {nl > 0 && S.on('22.56s') ? <g opacity={nl}><Draw d={`M${mx},${NY + 40} Q${(mx + NX0) / 2},${NY + 120} ${NX0},${NY + 40}`} p={S.ease('22.56s', 18)} c={C.gold} w={4} /></g> : null}
      </Svg>
      {nl > 0 ? <div style={{position: 'absolute', inset: 0, opacity: nl}}>
        <Lb at="14.04s" x={NX0} y={NY + 34} s={34} c={C.text} mono align="center" w={200}>784</Lb>
        <Lb at="14.04s" x={NX1} y={NY + 34} s={34} c={C.text} mono align="center" w={200}>785</Lb>
        <Lb at="14.04s" x={mx} y={NY - 70} s={28} c={C.gold} mono align="center" w={200}>.31</Lb>
        <Lb at="17.28s" x={NX1 + 30} y={NY - 190} s={34} c={C.text} mono align="right" w={900}>785 × 255 ⇒ 19.983 Hz</Lb>
        <Lb at="21.20s" x={NX1 + 30} y={NY - 140} s={34} c={C.red} mono align="right" w={400}>−0.087%</Lb>
        <Lb at="24.96s" x={NX0 - 60} y={NY + 130} s={34} c={C.text} mono>784 × 255 ⇒ 20.008 Hz</Lb>
        <Lb at="29.04s" x={NX0 - 60} y={NY + 180} s={34} c={C.red} mono>+0.040%</Lb>
      </div> : null}
      {/* factoring */}
      <Lb at="37.92s" x={960} y={330} s={44} c={C.text} mono align="center" w={1500}>prescaler × compare = 4,000,000 / 20</Lb>
      {blockIn > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: blockIn}}>
        {part <= 0 ? (
          <div style={{position: 'absolute', left: 760, top: 420, width: 400, height: 100, borderRadius: 16, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(54, 700, C.bg, true)}}>200,000
            {seam > 0 ? <div style={{position: 'absolute', left: 230, top: 0, width: 5, height: 100 * seam, background: C.bg}} /> : null}
          </div>
        ) : null}
        {part > 0 ? <>
          <div style={{position: 'absolute', left: p1x - 120, top: p1y - 30, width: 240, height: 90, borderRadius: 14, background: drop1 > 0.95 ? 'transparent' : C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(50, 700, drop1 > 0.95 ? C.text : C.bg, true), opacity: S.on('43.00s') ? 1 : 0}}>1,000</div>
          <div style={{position: 'absolute', left: p2x - 100, top: p2y - 30, width: 200, height: 90, borderRadius: 14, background: drop2 > 0.95 ? 'transparent' : C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(50, 700, drop2 > 0.95 ? C.text : C.bg, true), opacity: S.on('44.08s') ? 1 : 0.35}}>200</div>
        </> : null}
      </div> : null}
      <Svg>
        {S.on('46.20s') ? <g opacity={S.ease('46.20s', 12)}>
          <Reg x={560 - 5 * 46} y={760} n={10} cw={46} ch={46} bits={1000} />
        </g> : null}
        {S.on('48.08s') ? <g opacity={S.ease('48.08s', 12)}>
          <Reg x={1360 - 4 * 46} y={760} n={8} cw={46} ch={46} bits={200} />
        </g> : null}
      </Svg>
      <Lb at="46.20s" x={560} y={608} s={26} c={C.lilac} align="center" w={500}>prescaler · 10 bits · ≤ 1,023</Lb>
      <Lb at="48.08s" x={1360} y={608} s={26} c={C.lilac} align="center" w={500}>compare · 8 bits · ≤ 255</Lb>
      {/* the exact answer, with rays behind it */}
      {burstOn ? (
        <Fx x={560} y={300} w={800} h={420} style={{opacity: 0.28 * burstO, WebkitMaskImage: 'radial-gradient(ellipse at center, black 15%, transparent 70%)', maskImage: 'radial-gradient(ellipse at center, black 15%, transparent 70%)'}}
          effects={[starburst({rays: 16, colors: ['#ffbf5e', '#16181d'], rotation: clamp01((S.f - S.at('48.80s')) / 90) * 40, smoothness: 0.3, origin: [0.5, 0.5]})]}>
          <div style={{position: 'absolute', inset: 0, background: '#16181d'}} />
        </Fx>
      ) : null}
      {res > 0 ? <div style={{position: 'absolute', left: 0, width: 1920, top: 470, textAlign: 'center', opacity: res, ...txt(64, 700, C.gold, true)}}>20.000 Hz</div> : null}
      <Lb at="50.64s" x={960} y={560} s={38} c={C.green} align="center" w={600} from="pop">✓ 0% error</Lb>
      <Lb at="54.00s" x={960} y={880} s={32} c={C.text} it align="center" w={1400}>when it splits into pieces that fit, you're done</Lb>
      <Footnote />
    </>
  );
};

// S3-4: the flowchart as a millrace whose water takes the 20 Hz path
export const F12: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const e = (k: string, d = 16) => S.ease(k, d);
  const vis: Record<string, number> = {
    e0: e('1.84s'), g1: e('1.84s'), e1y: e('7.76s'), d1: e('8.56s'), e1n: e('9.44s'), b1: e('10.56s'), eb1: e('13.36s'), g2: e('13.36s'),
    e2n: e('16.40s'), x: e('16.40s'), e2y: e('18.80s'), b2: e('18.80s'), eb2: e('21.52s'), g3: e('21.52s'), e3y: e('23.80s'), d2: e('23.80s'),
    e3n: e('25.36s'), g4: e('25.36s'), e4y: e('28.08s'), e4n: e('30.08s'), bf: e('30.08s'),
  };
  const water = {e0: S.ease('32.80s', 18), e1y: S.ease('35.04s', 30)};
  const lit = {g1: S.ease('33.76s', 10), d1: S.ease('36.80s', 10)};
  const drop = S.ease('32.80s', 18);
  return (
    <>
      <H color={C.teal} at="0.30s">The flowchart</H>
      <Header />
      <Illus x={1560} y={160} at="1.84s" />
      <Svg>
        <Flowchart x={60} y={0} k={0.94} build vis={vis} water={water} lit={lit} t={S.f} />
        {drop > 0 ? <g opacity={drop}><circle cx={60 + 720 * 0.94} cy={lerp(150, 180, drop)} r={16} fill={C.gold} /></g> : null}
      </Svg>
      <Lb at="32.80s" x={60 + 720 * 0.94 + 30} y={152} s={30} c={C.gold} mono>20 Hz</Lb>
      <Footnote />
    </>
  );
};
