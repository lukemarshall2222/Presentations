// Scenes for section 6: Every domain fails differently (S6-1 … S6-5)
import React from 'react';
import {lightTrail} from '@remotion/effects/light-trail';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {C, MONO, rgba, useS, In, H, Svg, Ring, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Sub, Car, Drone, Sat, Bot, Vacuum, Walker, Fig, Console, Jet, Sprayer, lerp, clamp01, mix, txt, Draw} from '../motifs';

// S6-1: four switches flipped at once, four fates (pause ring)
const DOM = ['ground robot', 'drone', 'underwater vehicle', 'satellite'];
export const F16: React.FC = () => {
  const S = useS();
  const PX = (i: number) => 100 + i * 436, PW = 410, PT = 340, PB = 960;
  const cut = S.at('4.56s');
  const tf = Math.min(S.f, cut) / 30; // machines run until the power is cut, then freeze
  const off = S.on('4.56s');
  const fall = S.ease('17.96s', 26);
  const surf = S.ease('21.28s', 40);
  const drift = S.lin('26.52s', 90);
  const fork = S.ease('29.24s', 20);
  return (
    <>
      <H color={C.blue} at="0.30s">The off switch</H>
      <Lb at="7.36s" x={100} y={232} s={42} wt={800} c={C.text}>Which ones end up safe?</Lb>
      <Svg>
        {DOM.map((t, i) => {
          const x = PX(i), cx = x + PW / 2, o = S.ease('0.32s', 14, i * 3);
          return (
            <g key={t} opacity={o}>
              <clipPath id={`pan${i}`}><rect x={x} y={PT} width={PW} height={PB - PT} rx={16} /></clipPath>
              <rect x={x} y={PT} width={PW} height={PB - PT} rx={16} fill={rgba(C.panel, 0.7)} stroke={C.line} strokeWidth={3} />
              <g clipPath={`url(#pan${i})`}>
                {i === 0 ? <g><line x1={x + 20} y1={640} x2={x + PW - 20} y2={640} stroke={C.line} strokeWidth={4} /><Bot x={cx + 30 * Math.sin(tf * 2)} y={590} s={1.8} /></g> : null}
                {i === 1 ? <Drone x={cx + 20 * Math.sin(tf * 1.5)} y={480 + 10 * Math.sin(tf * 3) + fall * 600} s={2} spin={off ? 0.6 : tf * 9} /> : null}
                {i === 2 ? (
                  <g>
                    <rect x={x} y={480} width={PW} height={PB - 480} fill={rgba(C.blue, 0.07)} />
                    <line x1={x} y1={480} x2={x + PW} y2={480} stroke={rgba(C.blue, 0.6)} strokeWidth={3} />
                    <Sub x={cx + 24 * Math.sin(tf * 1.4)} y={lerp(640, 512, surf)} s={1.5} />
                    {S.on('21.28s') ? <rect x={cx - 12} y={lerp(650, 900, S.ease('21.28s', 24))} width={24} height={18} rx={4} fill={C.slate} opacity={1 - S.ease('21.28s', 30, 10)} /> : null}
                  </g>
                ) : null}
                {i === 3 ? (
                  <g>
                    <path d={`M${x + 20},560 Q${cx},440 ${x + PW - 20},520`} fill="none" stroke={rgba(C.dim, 0.3)} strokeWidth={2} strokeDasharray="6 8" opacity={1 - fork} />
                    {fork > 0 ? [-60, -10, 40, 90].map((dy, j) => <path key={j} d={`M${cx + 40},${480} Q${cx + 110},${480 + dy * 0.3} ${x + PW + 10},${480 + dy}`} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="8 8" opacity={fork} />) : null}
                    <Sat x={cx - 60 + 40 * tf / 4.7 + 40 * drift} y={lerp(500, 480, drift)} s={1.5} />
                  </g>
                ) : null}
              </g>
              {/* the switch */}
              <g opacity={S.ease('3.20s', 12)}>
                <rect x={cx - 50} y={720} width={100} height={46} rx={23} fill={off ? rgba(C.slate, 0.15) : rgba(C.blue, 0.4)} stroke={off ? C.slate : C.blue} strokeWidth={3} />
                <circle cx={off ? cx - 27 : cx + 27} cy={743} r={17} fill={off ? C.slate : C.blue} />
                <text x={cx} y={806} textAnchor="middle" fill={C.dim} fontFamily="Figtree, sans-serif" fontWeight={700} fontSize={28}>{off ? 'off' : 'on'}</text>
              </g>
            </g>
          );
        })}
      </Svg>
      {DOM.map((t, i) => <Lb key={t} at="0.32s" d={i * 3} x={PX(i)} y={PT + 14} w={PW} s={28} c={C.text} center wt={600}>{t}</Lb>)}
      <Lb at="14.28s" x={PX(0)} y={842} w={PW} s={32} center c={C.green}>✓ stops</Lb>
      <Lb at="17.96s" x={PX(1)} y={842} w={PW} s={32} center c={C.red}>✗ falls</Lb>
      <Lb at="21.28s" x={PX(2)} y={842} w={PW} s={32} center c={C.green}>✓ surfaces</Lb>
      <Lb at="25.00s" x={PX(2)} y={890} w={PW} s={26} center c={C.amber} wt={600}>help may be weeks away</Lb>
      <Lb at="29.24s" x={PX(3)} y={842} w={PW} s={32} center c={C.red}>✗ path unpredictable</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};

// S6-2: one stop pin dropped into five places, green or red
const PinG: React.FC<{x: number; y: number; c?: string; s?: number}> = ({x, y, c = C.blue, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={30} fill={rgba(c, 0.2)} stroke={c} strokeWidth={4} />
    <path d="M-11,-9 A15,15 0 1 0 11,-9" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" />
    <line x1={0} y1={-18} x2={0} y2={-2} stroke={c} strokeWidth={4} strokeLinecap="round" />
  </g>
);
const CARDS: {k: string; t: string; ok: boolean}[] = [
  {k: '6.88s', t: 'roadside', ok: true}, {k: '9.52s', t: 'mid-floor', ok: true}, {k: '15.92s', t: 'fountain', ok: true},
  {k: '20.96s', t: 'fast lane', ok: false}, {k: '24.96s', t: 'mid-stride', ok: false},
];
export const F17: React.FC = () => {
  const S = useS();
  const strip = S.ease('s3', 24);
  const CW = 320, CH = 280, CY = 380;
  const cx = (i: number) => 100 + i * 350;
  const traffic = S.ease('20.96s', 40);
  const tip = S.ease('24.96s', 30);
  const less = S.ease('34.80s', 24), hurt = S.ease('37.12s', S.at('38.80s') - S.at('37.12s') + 6);
  const ROB: [string, string][] = [['nursing', '29.12s'], ['delivery', '30.36s'], ['surgical', '31.44s'], ['vacuums', '32.72s']];
  return (
    <>
      <H color={C.blue} at="0.30s">Ground</H>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '960px 230px', transform: `scale(${lerp(1, 0.7, strip)}) translateY(${-90 * strip}px)`}}>
        <Svg>
          <g opacity={S.ease('1.20s', 12) * (1 - strip)}>
            <line x1={960} y1={200} x2={960} y2={236} stroke={C.slate} strokeWidth={3} />
            <PinG x={960} y={268} />
          </g>
          {CARDS.map((c, i) => {
            const x = cx(i), o = S.ease(c.k, 14, -6);
            if (o <= 0) return null;
            const lit = S.ease(c.k, 12, 8);
            const col = c.ok ? C.green : C.red;
            const pinY = lerp(268, CY + 40, S.ease(c.k, 14));
            const pinX = lerp(960, x + CW - 46, S.ease(c.k, 14));
            return (
              <g key={i} opacity={o}>
                <rect x={x} y={CY} width={CW} height={CH} rx={16} fill={rgba(C.panel, 0.8)} stroke={mix(C.line, col, lit)} strokeWidth={4} />
                <clipPath id={`cd${i}`}><rect x={x} y={CY} width={CW} height={CH} rx={16} /></clipPath>
                <g clipPath={`url(#cd${i})`}>
                  {i === 0 ? <g><line x1={x} y1={CY + 200} x2={x + CW} y2={CY + 200} stroke={C.line} strokeWidth={4} /><line x1={x} y1={CY + 230} x2={x + CW} y2={CY + 230} stroke={C.slate} strokeWidth={3} /><Car x={x + 140} y={CY + 186} s={1.1} /></g> : null}
                  {i === 1 ? <g><rect x={x + 20} y={CY + 140} width={CW - 40} height={110} fill={rgba(C.slate, 0.05)} stroke={C.line} strokeWidth={2} /><Vacuum x={x + 130} y={CY + 200} s={1.1} />{S.on('12.80s') ? <rect x={x + 236} y={CY + 206} width={16} height={10} rx={2} fill={C.amber} opacity={S.ease('12.80s', 10)} /> : null}</g> : null}
                  {i === 2 ? <g><path d={`M${x + 40},${CY + 170} L${x + CW - 40},${CY + 170} L${x + CW - 60},${CY + 250} L${x + 60},${CY + 250} Z`} fill={rgba(C.blue, 0.15)} stroke={C.slate} strokeWidth={3} /><Bot x={x + 160} y={CY + 186} s={0.9} r={160} /></g> : null}
                  {i === 3 ? <g>
                    <line x1={x} y1={CY + 160} x2={x + CW} y2={CY + 160} stroke={C.slate} strokeWidth={3} strokeDasharray="16 12" />
                    <line x1={x} y1={CY + 240} x2={x + CW} y2={CY + 240} stroke={C.slate} strokeWidth={3} />
                    <Car x={x + 230} y={CY + 206} s={0.9} />
                    <Car x={x + lerp(-60, 90, traffic)} y={CY + 206} s={0.9} c={C.slate} />
                  </g> : null}
                  {i === 4 ? <g><line x1={x} y1={CY + 250} x2={x + CW} y2={CY + 250} stroke={C.line} strokeWidth={4} /><Walker x={x + 160} y={CY + 206} s={1.3} lean={18 * tip} /></g> : null}
                </g>
                <PinG x={pinX} y={pinY} c={lit > 0.5 ? col : C.blue} s={0.8} />
              </g>
            );
          })}
        </Svg>
        <Lb at="1.20s" x={1010} y={244} s={30} c={C.blue} out="s3">stop here</Lb>
        <Lb at="3.80s" x={1010} y={290} s={28} c={C.dim} wt={600} out="s3">usually safe</Lb>
        {CARDS.map((c, i) => <Lb key={i} at={c.k} x={cx(i)} y={CY + CH + 14} w={CW} s={lerp(30, 36, strip)} c={c.ok ? C.green : C.red} center>{c.ok ? '✓' : '✗'} {c.t}</Lb>)}
        <Lb at="12.80s" x={cx(1) + 16} y={CY + 16} s={lerp(26, 34, strip)} c={C.amber} wt={600}>toy brick</Lb>
        <Lb at="17.24s" x={cx(2) - 40} y={CY + CH + 64} w={CW + 80} s={26} c={C.slate} wt={600} center out="s2">more tourist attraction than danger</Lb>
        <Lb at="20.96s" x={cx(3) + 16} y={CY + 16} s={lerp(26, 34, strip)} c={C.red} wt={600}>traffic closing</Lb>
      </div>
      {/* sharing our space */}
      <Svg>
        {S.on('s3') ? <g opacity={S.ease('s3', 12)}><Fig x={960} y={620} s={1.5} /></g> : null}
        {ROB.map(([t, k], i) => {
          const a = (-150 + i * 100) * Math.PI / 180;
          const x = 960 + 250 * Math.cos(a), y = 640 + 140 * Math.sin(a) + 40;
          return S.on(k) ? <g key={t} opacity={S.ease(k, 12)}>{i === 3 ? <Vacuum x={x} y={y} s={1.2} /> : <Bot x={x} y={y} s={1} box={i === 1} />}</g> : null;
        })}
      </Svg>
      {ROB.map(([t, k], i) => {
        const a = (-150 + i * 100) * Math.PI / 180;
        const x = 960 + 250 * Math.cos(a) + (Math.cos(a) > 0 ? 70 : -270), y = 640 + 140 * Math.sin(a) + 20;
        return <Lb key={t} at={k} x={x} y={y} w={200} s={30} c={C.text} wt={600} right={Math.cos(a) < 0}>{t}</Lb>;
      })}
      {S.on('s4') ? (
        <div style={{position: 'absolute', left: 300, top: 850, opacity: S.ease('s4', 12)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{width: 520, ...txt(30, 600, C.text), textAlign: 'right'}}>stopping is the wrong answer</div>
            <div style={{width: lerp(600, 160, less), height: 34, borderRadius: 8, background: rgba(C.slate, 0.5)}} />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 20}}>
            <div style={{width: 520, ...txt(30, 700, C.red), textAlign: 'right'}}>hurting a person</div>
            <div style={{width: lerp(160, 760, hurt), height: 34, borderRadius: 8, background: rgba(C.red, 0.7)}} />
          </div>
        </div>
      ) : null}
    </>
  );
};

// S6-3: lines to everyone cut; debris streaking down (lightTrail); contact windows
export const F18: React.FC = () => {
  const S = useS();
  const EY = 2200, ER = 1340; // earth centre and radius: the horizon tops out at y 860
  const earthY = (x: number) => EY - Math.sqrt(ER * ER - (x - 960) ** 2);
  const SX = 1120, SY0 = 330;
  const s1o = 1 - S.ease('s2', 16);
  const lines = S.ease('11.16s', 16);
  const navCut = S.ease('13.28s', 10), phCut = S.ease('14.24s', 10);
  // the orbit for s2: the satellite moves along it from "contact" on
  const orb = S.lin('20.48s', S.at('25.16s') - S.at('20.48s') + 10);
  const orbX = (u: number) => lerp(300, 1620, u), orbY = (x: number) => 330 + ((x - 960) / 660) ** 2 * 120;
  const sx = S.on('20.48s') ? orbX(orb) : SX, sy = S.on('20.48s') ? orbY(sx) : SY0;
  const WIN = [[480, 640], [880, 1040], [1300, 1460]];
  const inWin = WIN.findIndex(([a, b]) => sx >= a && sx <= b);
  const GS = {x: 960, y: earthY(960)};
  // debris (lightTrail window 16.00 s .. 17.6 s)
  const d0 = S.at('16.00s'), d1 = S.at('17.60s'), dEnd = S.at('17.60s') + 24;
  const dp = clamp01((S.f - d0) / (dEnd - d0));
  const trailOn = S.f >= d0 && S.f <= d1;
  const DEB = [[0, 0], [40, 30], [-30, 50], [70, -10], [10, 80]];
  const debPos = (j: number, p: number) => ({x: SX + 20 + DEB[j][0] - 380 * p - j * 20 * p, y: SY0 + 30 + DEB[j][1] + 430 * p * (0.8 + 0.08 * j)});
  const pDeb = clamp01((S.f - d0) / (d1 - d0 + 6));
  const tl = S.on('17.60s') ? 1 - S.ease('17.60s', 22) : 0;
  return (
    <>
      <H color={C.blue} at="0.30s">Space</H>
      <Svg>
        {/* the Earth */}
        <circle cx={960} cy={EY} r={ER} fill={rgba(C.panel2, 0.9)} stroke={C.line} strokeWidth={5} />
        <circle cx={960} cy={EY} r={ER + 40} fill="none" stroke={rgba(C.blue, 0.12)} strokeWidth={40} />
        <g opacity={s1o}>
          {/* lines down to everyone */}
          {lines > 0 ? [260, 420, 600, 780, 1140, 1320, 1500, 1680].map((x, j) => {
            const cutp = j === 2 ? navCut : j === 6 ? phCut : 0;
            const ex = x, ey = earthY(x) + 4;
            const mx = lerp(SX, ex, 0.55), my = lerp(SY0, ey, 0.55);
            return (
              <g key={j} opacity={lines}>
                {cutp > 0 ? (
                  <g>
                    <line x1={SX} y1={SY0} x2={lerp(SX, mx, 1 - 0.1 * cutp)} y2={lerp(SY0, my, 1 - 0.1 * cutp)} stroke={C.red} strokeWidth={2.5} />
                    <line x1={lerp(mx, ex, 0.12 * cutp)} y1={lerp(my, ey, 0.12 * cutp)} x2={ex} y2={ey} stroke={C.red} strokeWidth={2.5} />
                  </g>
                ) : <line x1={SX} y1={SY0} x2={ex} y2={ey} stroke={rgba(C.teal, 0.45)} strokeWidth={2} />}
                <circle cx={ex} cy={ey} r={6} fill={cutp > 0.5 ? C.red : C.teal} />
              </g>
            );
          }) : null}
          {/* the dead satellite drifting */}
          {S.on('8.76s') ? <g opacity={S.ease('8.76s', 12) * 0.8}><Sat x={lerp(300, 560, S.lin('8.76s', 300))} y={540} s={0.9} c={C.slate} r={30} /></g> : null}
        </g>
        {/* the plain streak lines that the trails thin to */}
        {tl > 0 ? DEB.map((_, j) => { const a = debPos(j, 0.15), b = debPos(j, 1); return <line key={j} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={rgba(C.amber, 0.7)} strokeWidth={2} opacity={tl} />; }) : null}
        {/* s2: ground station, windows, predicted track */}
        {S.on('18.00s') ? (
          <g opacity={S.ease('18.00s', 14)}>
            <path d={`M300,${orbY(300)} ${Array.from({length: 23}, (_, k) => { const x = 300 + k * 60; return `L${x},${orbY(x)}`; }).join(' ')}`} fill="none" stroke={rgba(C.dim, 0.6)} strokeWidth={3} strokeDasharray="10 10" />
            {WIN.map(([a, b], k) => (
              <path key={k} d={`M${a},${orbY(a)} L${(a + b) / 2},${orbY((a + b) / 2)} L${b},${orbY(b)}`} fill="none" stroke={C.teal} strokeWidth={10} strokeLinecap="round" opacity={0.75} />
            ))}
            <path d={`M${GS.x - 30},${GS.y} L${GS.x},${GS.y - 50} L${GS.x + 30},${GS.y} Z`} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />
            {inWin >= 0 && S.on('20.48s') ? <line x1={GS.x} y1={GS.y - 50} x2={sx} y2={sy} stroke={C.teal} strokeWidth={4} /> : null}
          </g>
        ) : null}
        {/* small satellites, the telescope, debris */}
        {S.on('26.56s') ? (
          <g opacity={S.ease('26.56s', 12)}>
            {[[200, 280], [250, 320], [300, 290], [230, 360], [320, 350], [280, 400]].map(([x, y], k) => <rect key={k} x={x} y={y} width={18} height={12} rx={2} fill={rgba(C.blue, 0.4)} stroke={C.blue} strokeWidth={2} />)}
          </g>
        ) : null}
        {S.on('30.48s') ? (
          <g opacity={S.ease('30.48s', 12)}>
            <circle cx={700} cy={650} r={110} fill={C.bg} stroke={C.slate} strokeWidth={4} />
            {[0, 1, 2, 3, 4, 5].map(k => <circle key={k} cx={610 + k * 36 + 40 * S.lin('30.48s', 60)} cy={610 + k * 14} r={5} fill={C.text} />)}
          </g>
        ) : null}
        {S.on('32.72s') ? <g><Sat x={sx} y={sy} s={1.4} /><circle cx={lerp(sx + 130, sx + 50, S.ease('32.72s', 20))} cy={lerp(sy + 150, sy + 50, S.ease('32.72s', 20))} r={7} fill={C.red} /></g> : <Sat x={sx} y={sy} s={1.4} />}
      </Svg>
      {/* the falling debris, its own layer, streaking */}
      {S.f >= d0 && S.f <= dEnd ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={trailOn ? [lightTrail({direction: 315, distance: 120, intensity: 2.2, decay: 0.95, threshold: 0.2, samples: 48, color: '#ffd08a'})] : []}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {DEB.map((_, j) => { const p = debPos(j, pDeb); return <rect key={j} x={p.x - 6} y={p.y - 6} width={12 + (j % 2) * 4} height={10} rx={2} fill="#fff4dc" opacity={1 - clamp01((S.f - d1) / 20)} transform={`rotate(${30 * j + S.f * 4} ${p.x} ${p.y})`} />; })}
          </svg>
        </Fx>
      ) : null}
      <div style={{position: 'absolute', inset: 0, opacity: s1o}}>
        <In at="4.56s" x={640} y={SY0 - 30} from="fade"><Pill c={C.slate} s={28}><span style={{textDecoration: S.on('4.56s', 8) ? 'line-through' : 'none', textDecorationThickness: 3}}>retrieved</span></Pill></In>
        <In at="5.36s" x={830} y={SY0 - 30} from="fade"><Pill c={C.slate} s={28}><span style={{textDecoration: S.on('5.36s', 8) ? 'line-through' : 'none', textDecorationThickness: 3}}>repaired</span></Pill></In>
        <Lb at="8.76s" x={260} y={590} s={28} c={C.slate} wt={600}>dead, drifting: still dangerous</Lb>
        <Lb at="13.28s" x={430} y={800} s={28} c={C.red}>✗ navigation</Lb>
        <Lb at="14.24s" x={1420} y={800} s={28} c={C.red}>✗ phone service</Lb>
        <Lb at="16.00s" x={560} y={420} s={30} c={C.amber}>crashing back to Earth</Lb>
      </div>
      <Lb at="18.00s" x={GS.x - 200} y={GS.y + 20} w={400} s={28} c={C.slate} center wt={600}>ground station</Lb>
      <Lb at="20.48s" x={340} y={480} s={30} c={C.teal}>contact windows</Lb>
      <Lb at="23.72s" x={1000} y={590} s={30} c={C.text}>out of contact: predictable</Lb>
      <Lb at="26.56s" x={140} y={240} s={30} c={C.blue} out="30.48s">small satellites: cheaper · riskier</Lb>
      <Lb at="30.48s" x={580} y={780} w={240} s={28} c={C.slate} center wt={600}>astronomers</Lb>
      <Lb at="32.72s" x={sx + 60} y={sy + 170} s={28} c={C.red}>debris</Lb>
      <Illus x={1660} y={960} at="0.30s" />
    </>
  );
};

// S6-4: a sonar display where the contact can't be told from the noise (thermalVision)
export const F19: React.FC = () => {
  const S = useS();
  const settle = S.ease('s3', 30);
  const VX = lerp(lerp(960, 480, S.ease('s2', 20)), 900, settle), VY = lerp(580, 780, settle);
  const ice = S.ease('6.00s', 20);
  const ping = S.lin('7.36s', 40);
  const fault = S.ease('9.84s', 8), own = S.ease('11.52s', 10);
  const disp = S.ease('s2', 16) * (1 - S.ease('s3', 16));
  const t0 = S.at('14.32s'), t1 = S.at('15.80s'), t2 = S.at('17.40s'), t3 = S.at('20.40s');
  const amt = S.f < t0 || S.f >= t3 ? 0 : S.f < t1 ? (S.f - t0) / (t1 - t0) : S.f < t2 ? 1 : 1 - (S.f - t2) / (t3 - t2);
  const bloom = clamp01(amt); // the noise brightens with the false colour
  const crust = S.ease('27.52s', 20), shove = S.ease('29.28s', 14), gone = S.ease('30.00s', 16);
  const slot = S.on('s3') ? 2 : S.on('s2') ? 1 : S.on('s1') ? 0 : -1;
  const DW = 860, DH = 420, DX = 860, DY = 410;
  return (
    <>
      <H color={C.blue} at="0.30s">Sea</H>
      <Svg>
        {/* ice */}
        {ice > 0 ? <g opacity={1 - settle}><rect x={lerp(-1800, 0, ice)} y={300} width={1920} height={60} fill={rgba('#dfe8ff', 0.18)} stroke={rgba('#dfe8ff', 0.6)} strokeWidth={3} />
          <Console x={lerp(-1300, 400, ice)} y={270} s={0.7} mode={1} />
        </g> : null}
        {ping > 0 && ping < 1 ? [0, 1].map(k => { const p = clamp01(ping * 1.4 - k * 0.3); return p > 0 ? <circle key={k} cx={400} cy={360} r={40 + 300 * p} fill="none" stroke={C.teal} strokeWidth={3} opacity={(1 - p) * 0.9} /> : null; }) : null}
        {/* seabed, rocks */}
        {S.on('s3') ? <g opacity={S.ease('s3', 16)}>
          <line x1={120} y1={850} x2={1800} y2={850} stroke={C.line} strokeWidth={5} />
          <path d="M620,850 L650,800 L700,790 L730,850 Z M1160,850 L1180,810 L1230,800 L1260,850 Z" fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} opacity={1 - gone} />
        </g> : null}
        <g transform={`translate(${shove * 130},0)`}>
          <Sub x={VX} y={VY} s={1.6} />
          {crust > 0 ? Array.from({length: 14}, (_, k) => { const a = (k / 14) * Math.PI * 2; return <circle key={k} cx={VX + 92 * Math.cos(a) * 1.0} cy={VY + 46 * Math.sin(a)} r={6 + 5 * rnd(`c${k}`)} fill={rgba(C.amber, 0.35)} stroke={C.amber} strokeWidth={1.5} opacity={crust} />; }) : null}
          {fault > 0 && !S.on('s2') ? <circle cx={VX - 30} cy={VY - 6} r={11} fill={C.red} opacity={fault} /> : null}
          {own > 0 && !S.on('s2') ? <circle cx={VX + 4} cy={VY - 6} r={11} fill={C.teal} opacity={own} /> : null}
        </g>
      </Svg>
      {/* the sonar display */}
      {disp > 0 ? (
        <div style={{position: 'absolute', left: DX - 20, top: DY - 20, width: DW + 40, height: DH + 40, borderRadius: 18, background: C.panel, border: `3px solid ${C.line}`, opacity: disp}}>
          <Fx x={20} y={20} w={DW} h={DH} effects={amt > 0.001 ? [thermalVision({amount: clamp01(amt), palette: ['#0a0f1f', '#1b2a6b', '#5b9dff', '#3fd6c6', '#ffcf5c', '#ff9d4d', '#fff4e6']})] : []}>
            <svg width={DW} height={DH} style={{position: 'absolute', left: 0, top: 0}}>
              <rect x={0} y={0} width={DW} height={DH} fill="#0b0e14" />
              {Array.from({length: 520}, (_, k) => {
                const x = rnd(`x${k}`) * DW, y = rnd(`y${k}`) * DH, b = rnd(`b${k}`);
                const v = Math.round(lerp(40 + 90 * b, 120 + 135 * b, bloom));
                return <rect key={k} x={x} y={y} width={10 + 8 * rnd(`w${k}`)} height={6 + 6 * rnd(`h${k}`)} rx={3} fill={`rgb(${v},${v},${v})`} opacity={0.55 + 0.4 * b} />;
              })}
              <ellipse cx={DW * 0.62} cy={DH * 0.45} rx={26} ry={14} fill={`rgb(${Math.round(lerp(170, 235, bloom))},${Math.round(lerp(170, 235, bloom))},${Math.round(lerp(170, 235, bloom))})`} />
            </svg>
          </Fx>
        </div>
      ) : null}
      {disp > 0 ? <div style={{position: 'absolute', left: DX + DW - 170, top: DY + DH + 34, opacity: disp}}><Illus x={0} y={0} /></div> : null}
      <Lb at="14.32s" x={DX} y={DY + DH + 26} s={30} c={C.text} out="s3">signal-to-noise ratio: poor</Lb>
      <Lb at="19.52s" x={DX + DW * 0.62 - 70} y={DY + DH * 0.45 - 80} s={34} c={C.amber} out="s3">friendly?</Lb>
      <Lb at="9.84s" x={1060} y={430} s={30} c={C.red} out="s2">something goes wrong</Lb>
      <Lb at="11.52s" x={1060} y={480} s={30} c={C.teal} out="s2">it decides for itself</Lb>
      <Lb at="6.00s" x={760} y={312} s={28} c={C.dim} wt={600} out="s3">under ice: no tether</Lb>
      {/* months / years */}
      {S.on('25.36s') ? <div style={{position: 'absolute', left: 1300, top: 560, ...txt(44, 800, C.amber), opacity: S.ease('25.36s', 10)}}>{S.on('26.16s') ? 'years' : 'months'}</div> : null}
      <Lb at="27.52s" x={1300} y={620} s={28} c={C.dim} wt={600}>crusted with growth</Lb>
      <Lb at="29.28s" x={1300} y={660} s={28} c={C.dim} wt={600}>shoved by storms</Lb>
      <Lb at="30.00s" x={1300} y={700} s={28} c={C.dim} wt={600}>landmarks gone</Lb>
      {/* the three slots */}
      {['communication', 'sensing', 'persistence'].map((t, i) => (
        <In key={t} at="3.20s" d={i * 3} x={240 + i * 520} y={S.on('s4') ? 1200 : 930} w={400} from="fade" out="s4">
          <div style={{textAlign: 'center', ...txt(34, 800, slot === i ? C.text : C.dim), borderBottom: `4px solid ${slot === i ? C.blue : C.line}`, paddingBottom: 6}}>{t}</div>
        </In>
      ))}
      <In at="33.20s" x={400} y={930} from="pop"><Pill c={C.teal} s={34}>verified: day one</Pill></In>
      <In at="35.92s" x={1000} y={930} from="pop"><Pill c={C.amber} s={34}>has to work: after the storm</Pill></In>
    </>
  );
};

// S6-5: the long tail of rare emergencies, a pilot's tag replaced by a machine
export const F20: React.FC = () => {
  const S = useS();
  const s1out = S.ease('s2', 18);
  const glide = S.ease('3.36s', S.at('s2') - S.at('3.36s'));
  const dx = lerp(380, 1460, glide), dy = lerp(330, 820, glide * glide);
  const split = S.ease('s2', 18, 4);
  const curve = S.ease('s3', 26);
  const tail = S.ease('20.00s', 14);
  const machine = S.ease('24.64s', 18);
  const cx0 = 200, cx1 = 1720, cyB = 980, cyT = 640;
  const fy = (x: number) => cyB - (cyB - cyT) * Math.exp(-((x - cx0) / 330));
  const pts = Array.from({length: 41}, (_, k) => { const x = cx0 + (cx1 - cx0) * k / 40; return `${x},${fy(x)}`; });
  const TX = 1450;
  return (
    <>
      <H color={C.blue} at="0.30s">Air</H>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - s1out}}>
        <div style={{position: 'absolute', left: 100, top: 240, display: 'flex', gap: 18, alignItems: 'baseline', ...txt(44, 800, C.text)}}>
          {S.on('1.12s') ? <span style={{opacity: S.ease('1.12s', 10)}}>safe state:</span> : null}
          {S.on('2.16s') ? <span style={{opacity: S.ease('2.16s', 10), color: C.dim, textDecoration: S.on('2.16s', 10) ? 'line-through' : 'none', textDecorationColor: C.red, textDecorationThickness: 5}}>off</span> : null}
          {S.on('3.36s') ? <span style={{opacity: S.ease('3.36s', 10), color: C.green}}>down</span> : null}
        </div>
        <Svg>
          <g opacity={S.ease('3.36s', 10)}>
            <path d={`M380,330 Q1100,340 1460,820`} fill="none" stroke={rgba(C.dim, 0.4)} strokeWidth={3} strokeDasharray="8 10" />
            <rect x={1380} y={850} width={160} height={14} rx={7} fill={C.slate} />
            <Drone x={dx} y={dy} s={1.3} spin={S.f / 4} />
          </g>
        </Svg>
        <Lb at="6.32s" x={720} y={300} s={36} c={C.text}>when?</Lb>
        <Lb at="7.12s" x={1000} y={390} s={36} c={C.text}>where?</Lb>
        <Lb at="7.68s" x={1200} y={520} s={36} c={C.text}>how?</Lb>
        <In at="9.36s" x={260} y={620} from="left"><Pill c={C.slate} s={30}>no air traffic control</Pill></In>
        <In at="11.28s" x={260} y={700} from="left"><Pill c={C.red} s={30}>major failure on board</Pill></In>
      </div>
      {/* two kinds of flying */}
      {split > 0 ? (
        <>
          <Svg>
            <g opacity={S.ease('13.04s', 12)}>
              <rect x={140} y={460} width={680} height={60} fill={rgba(C.amber, 0.12)} stroke={rgba(C.amber, 0.5)} strokeWidth={2} />
              {[0, 1, 2, 3, 4, 5].map(k => <line key={k} x1={160 + k * 110} y1={470} x2={220 + k * 110} y2={510} stroke={rgba(C.amber, 0.35)} strokeWidth={3} />)}
              <Sprayer x={480} y={380} s={1.6} />
            </g>
            <g opacity={S.ease('16.80s', 12)}><Jet x={1400} y={380} s={2.2} /></g>
          </Svg>
          <Lb at="13.04s" x={140} y={250} s={30} c={C.text} wt={600}>crop sprayer, empty fields</Lb>
          <Lb at="16.80s" x={1100} y={250} s={30} c={C.text} wt={600}>jet full of passengers</Lb>
          {S.on('17.36s') ? (
            <>
              <div style={{position: 'absolute', left: 140, top: 548, width: 680 * S.ease('17.36s', 16), height: 10, borderRadius: 5, background: C.violet}} />
              <div style={{position: 'absolute', left: 1060, top: 534, width: 680 * S.ease('17.36s', 16), height: 38, borderRadius: 10, background: C.violet}} />
              <div style={{position: 'absolute', left: 830, top: 534, ...txt(30, 800, C.violet), opacity: S.ease('17.36s', 12)}}>rules</div>
            </>
          ) : null}
        </>
      ) : null}
      {/* the long tail */}
      {curve > 0 ? (
        <>
          <Svg>
            <clipPath id="crv"><rect x={0} y={0} width={cx0 + (cx1 - cx0) * curve} height={1080} /></clipPath>
            <g clipPath="url(#crv)">
              <path d={`M${pts.join(' L')} L${cx1},${cyB} L${cx0},${cyB} Z`} fill={rgba(C.slate, 0.1)} />
              <path d={`M${pts.join(' L')}`} fill="none" stroke={C.slate} strokeWidth={4} />
              {tail > 0 ? <path d={`M${pts.slice(22).join(' L')} L${cx1},${cyB} L${pts[22].split(',')[0]},${cyB} Z`} fill={rgba(C.amber, 0.35 * tail)} stroke={C.amber} strokeWidth={3} opacity={tail} /> : null}
            </g>
            <line x1={cx0} y1={cyB} x2={cx1} y2={cyB} stroke={C.line} strokeWidth={4} />
            {machine > 0 ? <Drone x={TX + 60} y={lerp(870, 920, 0) } s={1.1} o={machine} /> : null}
          </Svg>
          <Lb at="s3" x={cx0} y={cyB - 380} s={26} c={C.dim} wt={600}>common emergencies</Lb>
          <Lb at="20.00s" x={cx1 - 300} y={cyB - 130} w={300} s={30} c={C.amber} right>rare</Lb>
          <div style={{position: 'absolute', left: 1420, top: 660}}><Illus x={0} y={0} t="sketch · no data" at="s3" /></div>
          <In at="22.28s" x={TX - 140} y={820} out="24.64s"><Pill c={C.slate} s={28}>left to a pilot's judgment</Pill></In>
          <Lb at="27.12s" x={TX + 44} y={770} s={56} wt={800} c={C.amber} from="pop">?</Lb>
        </>
      ) : null}
    </>
  );
};
