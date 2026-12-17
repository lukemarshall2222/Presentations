// Scenes for section 5: Governments as users (S5-1, S5-2, S5-3)
import React from 'react';
import {C, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Sub, Console, Bot, Car, Truck, Arm, Fig, lerp, clamp01, mix, txt, Draw} from '../motifs';

const arcD = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${x0},${y0} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1},${y1}`;
};

// S5-1: two OODA wheels racing; violet rule sheets laid over the loop
const ARCS: [string, string, number][] = [['observe', '5.20s', -90], ['orient', '6.32s', 0], ['decide', '6.88s', 90], ['act', '7.96s', 180]];
const SHEETS: [string, string][] = [['rules of engagement: vary by nation', '21.20s'], ['doctrine: varies by alliance', '24.24s'], ['regulations: the COLREGs, collision rules at sea', '27.68s']];
export const F13: React.FC = () => {
  const S = useS();
  const BX = 560, BY = 620, R = 190;
  const RX = lerp(1340, 2300, S.ease('s1', 24));
  const tr = S.lin('8.80s', S.at('11.88s') - S.at('8.80s'));
  const thR = 2 * 360 * tr - 90, thB = 2 * 360 * tr + 360 * S.ease('9.52s', S.at('11.88s') - S.at('9.52s')) - 90;
  const helps = S.ease('14.60s', 16), some = S.ease('17.76s', 16);
  const dimW = S.ease('34.96s', 16);
  const steps = [S.on('31.68s'), S.on('31.68s', 8), S.on('31.68s', 16)].filter(Boolean).length;
  const mk = (cx: number, th: number, c: string) => <circle cx={cx + R * Math.cos(th * Math.PI / 180)} cy={BY + R * Math.sin(th * Math.PI / 180)} r={18} fill={c} stroke={C.bg} strokeWidth={4} />;
  return (
    <>
      <H color={C.violet} at="0.30s">The OODA loop</H>
      <Svg>
        <g opacity={1 - 0.6 * dimW}>
          {ARCS.map(([t, k, a], i) => {
            const fill = i < 2 ? helps : i === 2 ? some : 0;
            return (
              <g key={t} opacity={S.ease(k, 12)}>
                <path d={arcD(BX, BY, R, a + 3, a + 87)} fill="none" stroke={mix(C.line, C.blue, fill)} strokeWidth={44} strokeDasharray={i === 2 && some > 0 ? '20 12' : undefined} />
              </g>
            );
          })}
          {S.on('8.80s') && !S.on('s2') ? mk(BX, thB, C.blue) : null}
        </g>
        {S.on('8.80s') ? (
          <g opacity={S.ease('8.80s', 12)}>
            <circle cx={RX} cy={BY} r={R} fill="none" stroke={rgba(C.red, 0.6)} strokeWidth={40} />
            {mk(RX, thR, C.red)}
          </g>
        ) : null}
        {/* the rule sheets */}
        {SHEETS.map(([t, k], i) => {
          const p = S.ease(k, 16);
          if (p <= 0) return null;
          const o = 22 * i;
          return <rect key={i} x={BX - 260 + o} y={BY - 260 + o - 30 * (1 - p)} width={520} height={520} rx={18} fill={rgba(C.violet, 0.1)} stroke={C.violet} strokeWidth={3} opacity={p} />;
        })}
        {SHEETS.map(([t, k], i) => S.on(k) ? <line key={i} x1={BX + 262 + 22 * i} y1={BY - 200 + 22 * i} x2={900} y2={360 + i * 110} stroke={rgba(C.violet, 0.6)} strokeWidth={2.5} opacity={S.ease(k, 16)} /> : null)}
      </Svg>
      {ARCS.map(([t, k, a]) => {
        const m = (a + 45) * Math.PI / 180;
        const x = BX + (R + 70) * Math.cos(m), y = BY + (R + 70) * Math.sin(m);
        return <Lb key={t} at={k} x={x - 100} y={y - 22} w={200} s={34} center c={C.text} out="s2">{t}</Lb>;
      })}
      <div style={{position: 'absolute', left: RX - 100, top: BY - 22, width: 200, textAlign: 'center', opacity: S.on('8.80s') ? S.ease('8.80s', 12) : 0, ...txt(34, 700, C.red)}}>adversary</div>
      {S.on('11.88s') ? (
        <>
          <div style={{position: 'absolute', left: BX - 100, top: BY + R + 50, width: 200, textAlign: 'center', ...txt(40, 800, C.blue, true), opacity: S.ease('11.88s', 10) * (1 - S.ease('s1', 10))}}>3</div>
          <div style={{position: 'absolute', left: RX - 100, top: BY + R + 50, width: 200, textAlign: 'center', ...txt(40, 800, C.red, true), opacity: S.ease('11.88s', 10)}}>2</div>
          <div style={{position: 'absolute', left: 1020, top: BY + R + 64, opacity: S.ease('11.88s', 10) * (1 - S.ease('s1', 10))}}><Illus x={0} y={0} t="laps · illustration" /></div>
        </>
      ) : null}
      <Lb at="14.60s" x={900} y={440} s={36} c={C.blue} out="s2">autonomy helps most</Lb>
      <Lb at="17.76s" x={900} y={500} s={32} c={C.blue} wt={600} out="s2">decide: sometimes</Lb>
      {SHEETS.map(([t, k], i) => <Lb key={i} at={k} x={910} y={336 + i * 110} w={880} s={34} c={C.violet}>{t}</Lb>)}
      {S.on('31.68s') ? (
        <div style={{position: 'absolute', left: 910, top: 720, opacity: S.ease('31.68s', 10), display: 'flex', alignItems: 'center', gap: 20}}>
          <Pill c={C.gold} s={36}>requirements</Pill>
          <span style={{...txt(44, 800, C.gold, true)}}>+{steps}</span>
          <span style={{...txt(32, 600, C.gold)}}>layers</span>
        </div>
      ) : null}
      <Lb at="34.96s" x={910} y={820} s={36} c={C.text}>harder to verify</Lb>
    </>
  );
};

// S5-2: an uncertainty gauge passing its threshold; the decision token travelling up the tether
const Dam: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-90,60 L-60,-60 L60,-60 L90,60 Z" fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-150,-40 L-74,-40" stroke={rgba(C.blue, 0.5)} strokeWidth={4} /><path d="M-150,-20 L-70,-20" stroke={rgba(C.blue, 0.35)} strokeWidth={4} />
  </g>
);
const Plant: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-90} y={-20} width={130} height={80} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
    <rect x={50} y={-90} width={34} height={150} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
    <path d="M-90,-20 L-60,-50 L-30,-20 L0,-50 L30,-20" fill="none" stroke={C.slate} strokeWidth={4} />
  </g>
);
const Reactor: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-100,60 L-100,0 A50,50 0 0 1 0,0 L0,60 Z" fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
    <path d="M20,60 C40,10 30,-40 26,-80 L96,-80 C92,-40 82,10 102,60 Z" fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
  </g>
);
export const F14: React.FC = () => {
  const S = useS();
  const CX = 600, CY = 300, VX = 600, VY = 760;
  const off = S.ease('s3', 24);
  const lvl = lerp(0.2, 0.85, S.ease('6.08s', S.at('6.96s') - S.at('6.08s') + 10));
  const tok = S.ease('9.36s', S.at('12.88s') - S.at('9.36s'));
  const hull = S.ease('15.12s', 24);
  const GX = 860, GT = 600, GB = 900, TH = 0.65;
  const hullTop = lerp(VY - 90, CY - 80, hull);
  return (
    <>
      <H color={C.red} at="0.30s">A thinking adversary</H>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${-1900 * off}px)`, opacity: 1 - off}}>
        <Svg>
          <line x1={CX} y1={CY + 64} x2={VX} y2={VY - 70} stroke={C.slate} strokeWidth={4} />
          <Console x={CX} y={CY} s={1.6} mode={1} />
          <Sub x={VX} y={VY} s={1.6} />
          {/* the vehicle's decision light */}
          <circle cx={VX - 10} cy={VY - 6} r={10} fill={mix(C.teal, C.line, S.ease('9.36s', 10))} />
          {/* the gauge */}
          {S.on('s1') ? (
            <g opacity={S.ease('s1', 12)}>
              <rect x={GX - 24} y={GT} width={48} height={GB - GT} rx={10} fill={rgba(C.amber, 0.06)} stroke={C.amber} strokeWidth={3} />
              <rect x={GX - 18} y={GB - (GB - GT) * lvl} width={36} height={(GB - GT) * lvl - 6} rx={6} fill={rgba(C.amber, 0.6)} />
              <line x1={GX - 44} y1={GB - (GB - GT) * TH} x2={GX + 44} y2={GB - (GB - GT) * TH} stroke={C.text} strokeWidth={4} strokeDasharray="8 6" />
            </g>
          ) : null}
          {/* the decision token */}
          {S.on('9.36s') ? <rect x={VX - 34} y={lerp(VY - 90, CY + 50, tok) - 20} width={68} height={40} rx={10} fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={3} /> : null}
          {/* the hull line stretching up the tether (callback) */}
          <path d={`M${VX - 170},${hullTop + 40} Q${VX - 170},${hullTop} ${VX - 130},${hullTop} L${VX + 130},${hullTop} Q${VX + 170},${hullTop} ${VX + 170},${hullTop + 40} L${VX + 170},${VY + 60} Q${VX + 170},${VY + 90} ${VX + 130},${VY + 90} L${VX - 130},${VY + 90} Q${VX - 170},${VY + 90} ${VX - 170},${VY + 60} Z`} fill="none" stroke={C.blue} strokeWidth={4} strokeDasharray="18 12" opacity={S.ease('0.30s', 12)} />
          {/* the adversary */}
          <g opacity={S.ease('1.92s', 14)}>
            <path d="M1620,640 C1560,640 1540,700 1550,760 L1560,840 L1680,840 L1690,760 C1700,700 1680,640 1620,640 Z" fill={rgba(C.red, 0.15)} stroke={C.red} strokeWidth={4} />
          </g>
        </Svg>
        <Lb at="3.20s" x={1600} y={540} s={72} wt={800} c={C.red} from="pop">?</Lb>
        <Lb at="3.20s" x={1520} y={860} w={200} s={30} c={C.red} center>intent: guessed</Lb>
        <Lb at="6.96s" x={GX + 56} y={GB - (GB - GT) * TH - 22} s={28} c={C.text} wt={600}>threshold</Lb>
        <Lb at="5.20s" x={GX - 60} y={GB + 14} s={28} c={C.amber}>uncertainty</Lb>
        <Lb at="9.36s" x={VX + 20} y={CY + 140} s={30} c={C.gold}>decision</Lb>
        <Lb at="9.36s" x={CX + 196} y={CY - 24} s={30} c={C.slate}>operator</Lb>
        <Lb at="19.04s" x={GX + 260} y={440} s={36} c={C.blue}>what to verify: robot + human</Lb>
        <In at="22.72s" x={GX + 260} y={510} from="pop"><Pill c={C.red} s={32}>costly mistakes</Pill></In>
      </div>
      {/* other agencies: hostile but not adversarial */}
      {S.on('s3') ? (
        <>
          <Svg>
            {[[Dam, 420, '26.40s'], [Plant, 960, '27.24s'], [Reactor, 1500, '28.08s']].map(([Comp, x, k], i) => {
              const Cm = Comp as React.FC<{x: number; y: number}>;
              const o = S.ease(k as string, 14);
              const hz = S.ease('30.88s', 14, i * 3);
              return (
                <g key={i} opacity={o}>
                  <Cm x={x as number} y={640} />
                  <Bot x={(x as number) + 130} y={676} s={1.0} />
                  {[[-130, -60], [130, -100], [-150, 50]].map(([dx, dy], j) => (
                    <g key={j} opacity={hz} transform={`translate(${(x as number) + dx},${640 + dy})`}>
                      <path d="M0,-18 L18,14 L-18,14 Z" fill={rgba(C.amber, 0.2)} stroke={C.amber} strokeWidth={3} strokeLinejoin="round" />
                      <text x={0} y={10} textAnchor="middle" fill={C.amber} fontSize={18} fontWeight={800} fontFamily="sans-serif">!</text>
                    </g>
                  ))}
                </g>
              );
            })}
          </Svg>
          <Lb at="24.48s" x={0} y={230} w={1920} s={36} c={C.text} wt={700} center>other agencies: robots sent in to inspect</Lb>
          <Lb at="26.40s" x={270} y={760} w={300} s={32} center>dams</Lb>
          <Lb at="27.24s" x={810} y={760} w={300} s={32} center>power plants</Lb>
          <Lb at="28.08s" x={1350} y={760} w={300} s={32} center>nuclear reactors</Lb>
          <Lb at="30.88s" x={0} y={840} w={1920} s={32} c={C.amber} center>hostile, hard to work around</Lb>
          {S.on('33.60s') ? (
            <div style={{position: 'absolute', left: 860, top: 300, width: 200, textAlign: 'center', opacity: S.ease('33.60s', 10)}}>
              <span style={{position: 'relative', ...txt(64, 800, C.red)}}>?<span style={{position: 'absolute', left: -14, right: -14, top: '50%', height: 6, background: C.red, transform: `rotate(-20deg) scaleX(${S.ease('33.60s', 10, 6)})`}} /></span>
            </div>
          ) : null}
          <Lb at="33.60s" x={0} y={400} w={1920} s={32} c={C.text} center>no adversary</Lb>
        </>
      ) : null}
    </>
  );
};

// S5-3: individually polite robots that together wall off a corridor
const Bus: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-60} y={-34} width={120} height={56} rx={10} fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={4} />
    {[-44, -16, 12].map(xx => <rect key={xx} x={xx} y={-24} width={22} height={18} rx={3} fill={rgba(C.blue, 0.4)} />)}
    <circle cx={-34} cy={24} r={9} fill={C.bg} stroke={C.blue} strokeWidth={4} /><circle cx={34} cy={24} r={9} fill={C.bg} stroke={C.blue} strokeWidth={4} />
  </g>
);
const Ship: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-70,0 L70,0 L52,30 L-60,30 Z" fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={4} strokeLinejoin="round" />
    {[-50, -24, 2].map(xx => <rect key={xx} x={xx} y={-22} width={24} height={22} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={2.5} />)}
    <rect x={36} y={-40} width={20} height={40} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={3} />
  </g>
);
const REG: [string, string][] = [['self-driving cars', '4.64s'], ['transit', '5.28s'], ['cargo ships', '6.24s'], ['truck convoys', '7.20s'], ['robot arms', '8.96s']];
export const F15: React.FC = () => {
  const S = useS();
  const topOut = S.ease('25.44s', 22);
  const CT = 560, CB = 820, WX = 1180;
  const walk = S.lin('25.44s', S.at('30.32s') - S.at('25.44s') + 20);
  const figX = lerp(200, WX - 130, walk);
  // seven robots: each arrives in the corridor, then steps aside to its place in the wall
  const slots = Array.from({length: 7}, (_, i) => CT + 20 + i * ((CB - CT - 40) / 6));
  const arrive = (i: number) => i === 0 ? S.ease('27.44s', 14) : S.ease('29.28s', 12, (i - 1) * 3);
  const aside = (i: number) => i === 0 ? S.ease('27.44s', 16, 10) : S.ease('29.28s', 14, (i - 1) * 3 + 6);
  const wall = S.ease('30.32s', 14);
  const drain = S.ease('32.08s', 18);
  const dom = [0, 1, 2, 3, 4, 5].map(i => S.ease('35.84s', 10, i * 5));
  return (
    <>
      <H color={C.violet} at="0.30s">Consumers, the public good, standards</H>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-700 * topOut}px)`, opacity: 1 - topOut}}>
        <In at="1.04s" x={100} y={250} w={1720} h={70} from="fade">
          <div style={{width: '100%', height: '100%', borderRadius: 14, background: rgba(C.violet, 0.14), border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', paddingLeft: 26, ...txt(34, 800, C.violet)}}>{S.on('18.40s') ? 'public good' : 'regulated'}</div>
        </In>
        <Svg>
          {REG.map(([t, k], i) => {
            const x = 280 + i * 340, y = 430, o = S.ease(k, 14);
            return <g key={t} opacity={o} transform={`translate(${(1 - o) * -40},0)`}>{[<Car key="c" x={x} y={y} s={1.2} />, <Bus key="b" x={x} y={y} />, <Ship key="s" x={x} y={y} />, <g key="t"><Truck x={x - 50} y={y} s={0.8} /><Truck x={x + 50} y={y} s={0.8} /></g>, <Arm key="a" x={x} y={y + 20} s={1.1} />][i]}</g>;
          })}
          {S.on('15.04s') ? <Draw d="M700,690 L960,690" p={S.ease('15.04s', 12)} c={C.violet} w={3} len={300} /> : null}
        </Svg>
        {REG.map(([t, k], i) => <Lb key={t} at={k} x={280 + i * 340 - 150} y={490} w={300} s={28} c={C.text} wt={600} center>{t}</Lb>)}
        <In at="11.20s" x={100} y={660} from="left"><Pill c={C.violet} s={32}>standards bodies: NIST (US)</Pill></In>
        <In at="15.04s" x={970} y={640} w={560} from="right">
          <div style={{borderRadius: 16, border: `3px solid ${C.violet}`, background: rgba(C.panel2, 0.9), padding: '16px 24px'}}>
            <div style={{...txt(34, 700, C.text)}}>how to verify autonomy?</div>
            <div style={{display: 'flex', gap: 14, marginTop: 12}}>
              {S.on('19.76s') ? <span style={{opacity: S.ease('19.76s', 12)}}><Pill c={C.violet} s={30}>ethical</Pill></span> : null}
              {S.on('19.76s') ? <span style={{opacity: S.ease('19.76s', 12, 8)}}><Pill c={C.violet} s={30}>moral</Pill></span> : null}
            </div>
          </div>
        </In>
      </div>
      {/* the corridor */}
      {S.on('25.44s') ? (
        <>
          <Svg>
            <g opacity={S.ease('25.44s', 14)}>
              <line x1={120} y1={CT - 30} x2={1800} y2={CT - 30} stroke={C.line} strokeWidth={5} />
              <line x1={120} y1={CB + 30} x2={1800} y2={CB + 30} stroke={C.line} strokeWidth={5} />
              <Fig x={figX} y={(CT + CB) / 2 + 20} s={1.4} />
            </g>
            {Array.from({length: 7}, (_, i) => {
              const a = arrive(i), sd = aside(i);
              if (a <= 0) return null;
              const x = lerp(1820, WX, a), y = lerp((CT + CB) / 2, slots[i], sd);
              const low = i === 3 ? drain : 0;
              return (
                <g key={i} opacity={a * (1 - 0.5 * low)}>
                  <Bot x={x} y={y + 10} s={0.62} />
                  {i === 3 && S.on('32.08s') ? <g><rect x={x + 30} y={y - 20} width={14} height={34} rx={3} fill="none" stroke={C.text} strokeWidth={2.5} /><rect x={x + 33} y={y - 17 + 28 * low} width={8} height={Math.max(2, 28 * (1 - low))} fill={C.amber} /></g> : null}
                </g>
              );
            })}
            {wall > 0 ? <rect x={WX - 40} y={CT - 20} width={80} height={CB - CT + 40} rx={14} fill="none" stroke={C.amber} strokeWidth={4} opacity={wall} /> : null}
            {/* the cascade */}
            {dom.map((p, i) => {
              const h = 30 + i * 12, x = 260 + i * 110, y = 1000;
              const last = i === 5 && S.on('38.08s');
              return p > 0 || i === 0 ? (
                <rect key={i} x={x} y={y - h} width={20} height={h} rx={4} fill={rgba(last ? C.red : C.amber, 0.3)} stroke={last ? C.red : C.amber} strokeWidth={3} opacity={S.ease('35.84s', 8)} transform={`rotate(${60 * p} ${x + 20} ${y})`} />
              ) : null;
            })}
          </Svg>
          <Lb at="27.44s" x={WX + 70} y={CT - 90} s={30} c={C.text} wt={600}>each one steps aside</Lb>
          <Lb at="30.32s" x={WX + 70} y={CB + 40} s={32} c={C.amber}>a crowd of them: still safe?</Lb>
          <Lb at="32.08s" x={1340} y={(CT + CB) / 2 - 20} s={30} c={C.text} wt={600}>safe in low-power mode?</Lb>
          <Lb at="35.84s" x={1000} y={950} s={30} c={C.amber}>a cascade of events</Lb>
          <Lb at="38.08s" x={1340} y={950} s={30} c={C.red}>unsafe?</Lb>
        </>
      ) : null}
    </>
  );
};
