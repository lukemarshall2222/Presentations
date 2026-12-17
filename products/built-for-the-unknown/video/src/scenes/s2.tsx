// Scenes for section 2: What counts as autonomous (S2-1, S2-2, S2-3)
import React from 'react';
import {C, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Sub, Car, Drone, Cell, Calc, Thermo, Fig, Arm, Console, Blob, armWrist, lerp, clamp01, mix, txt, Draw} from '../motifs';

// S2-1: a two-clause sieve that lets through only the hard systems
export const F05: React.FC = () => {
  const S = useS();
  const Y1 = 500, Y2 = 710, YD = 880;
  const xs = [330, 590, 850, 1110, 1370, 1630];
  const thr1 = S.ease('5.52s', 26);
  const thr2 = S.ease('18.24s', 24);
  const team = S.ease('s5', 26);
  const fadeRest = 1 - team;
  const robotsGo = S.ease('21.52s', 30);
  const parts = S.ease('24.32s', 30);
  const hubOn = S.ease('33.12s', 14) * (1 - S.ease('34.24s', 14));
  const mesh = S.ease('34.24s', 18);
  const humans = S.ease('30.84s', 16);
  // team positions (4 machines + a figure) round a hub
  const HX = 960, HY = 640, R = 300;
  const tp = (i: number) => ({x: HX + R * Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / 5), y: HY + R * 0.82 * Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / 5)});
  const icon = (i: number, x: number, y: number, c: string) => {
    const P = {x, y, s: team > 0 ? lerp(1.25, 1.45, team) : 1.25, c};
    return [<Calc key="0" {...P} />, <Thermo key="1" {...P} />, <Car key="2" {...P} />, <Drone key="3" {...P} />, <Cell key="4" {...P} parts={parts} />, <Sub key="5" {...P} s={P.s * 0.9} />][i];
  };
  return (
    <>
      <H color={C.blue} at="0.30s">What counts as autonomous?</H>
      <Svg>
        <g opacity={fadeRest}>
          {[[Y1, '2.64s', 0], [Y2, '2.64s', 1]].map(([y, k, j]) => {
            const lit = j === 1 ? S.ease('13.04s', 12) : 0;
            return (
              <g key={j as number} opacity={S.ease(k as string, 14, (j as number) * 4)}>
                {Array.from({length: 13}, (_, i) => <rect key={i} x={170 + i * 124} y={(y as number) - 6} width={96} height={12} rx={6} fill={mix(C.line, C.gold, lit)} />)}
              </g>
            );
          })}
        </g>
        {/* the six machines */}
        {xs.map((x0, i) => {
          const inn = S.ease('1.08s', 18, i * 4);
          if (inn <= 0) return null;
          let x = lerp(x0 - 120, x0, inn), y = 300;
          if (i === 0) y = lerp(300, Y1 - 64, thr1);
          else y = lerp(300, Y2 - 64, thr1);
          const through = i >= 2;
          if (through) y = lerp(y, YD, thr2);
          let c = through ? mix(C.dim, C.blue, thr2) : C.dim;
          // robots glide (car, drone, underwater vehicle)
          if (i === 2 || i === 3 || i === 5) x += 70 * Math.sin(robotsGo * Math.PI) * (i === 3 ? -1 : 1) * (1 - team) + 0;
          if (i === 3) y -= 40 * Math.sin(robotsGo * Math.PI) * (1 - team);
          // teams
          if (through && team > 0) {
            const slot = [0, 0, 0, 1, 2, 3][i];
            const p = tp(slot);
            x = lerp(x, p.x, team); y = lerp(y, p.y, team);
          }
          const o = through ? 1 : fadeRest;
          return <g key={i} opacity={inn * o}>{icon(i, x, y, c)}</g>;
        })}
        {/* hub, then links between every pair */}
        {team > 0 ? (
          <g>
            {[0, 1, 2, 3, 4].map(i => {
              const p = tp(i);
              return <line key={i} x1={HX} y1={HY} x2={p.x} y2={p.y} stroke={C.blue} strokeWidth={3} opacity={hubOn * 0.8} />;
            })}
            {hubOn > 0 ? <circle cx={HX} cy={HY} r={26} fill={rgba(C.blue, 0.4)} stroke={C.blue} strokeWidth={4} opacity={hubOn} /> : null}
            {[0, 1, 2, 3, 4].flatMap(i => [0, 1, 2, 3, 4].filter(j => j > i).map(j => {
              const a = tp(i), b = tp(j);
              return <line key={`${i}${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={C.blue} strokeWidth={3} strokeDasharray="8 8" opacity={mesh * 0.7} />;
            }))}
            <g opacity={humans}><Fig x={tp(4).x} y={tp(4).y + 10} s={1.6} /></g>
          </g>
        ) : null}
      </Svg>
      <div style={{position: 'absolute', inset: 0, opacity: fadeRest}}>
        <Illus x={1630} y={200} t="for example" at="1.08s" />
        <Lb at="5.52s" x={170} y={Y1 + 14} s={30} c={C.text} wt={600}>1 · decides from local information about its environment</Lb>
        <Lb at="10.76s" x={170} y={Y2 + 14} s={30} c={S.on('13.04s') ? C.gold : C.text} wt={600}>2 · interaction with it: intractably complex</Lb>
        <Lb at="18.24s" x={1300} y={Y2 + 70} s={30} c={C.blue}>where verification gets hard</Lb>
        <Lb at="21.52s" x={170} y={Y2 + 250} s={30} c={C.text}><span style={{color: C.blue}}>robots:</span> they move</Lb>
        <Lb at="27.52s" x={700} y={Y2 + 250} s={30} c={C.text}><span style={{color: C.blue}}>immobots:</span> stay put, change their surroundings</Lb>
      </div>
      <Lb at="29.52s" x={100} y={300} s={36} c={C.text}>teams</Lb>
      <Lb at="30.84s" x={100} y={350} s={30} c={C.slate} wt={600}>sometimes with humans</Lb>
      <Lb at="33.12s" x={1360} y={620} s={32} c={C.blue} out="34.24s">decided in one place</Lb>
      <Lb at="34.24s" x={1360} y={620} s={32} c={C.blue}>or spread across them all</Lb>
    </>
  );
};

// S2-2: the hull line reaching out to a detached gripper and drawing back from the cup (pause ring)
const PARTS: [string, string][] = [['hardware', '3.00s'], ['software', '3.72s'], ['perception', '4.28s'], ['actuation', '5.16s'], ['communications', '6.44s'], ['decision-making', '7.28s']];
export const F06: React.FC = () => {
  const S = useS();
  const AX = 760, AY = 860, AS = 2.3;
  const lift = S.ease('12.64s', 22);
  const a1 = lerp(-25, -58, lift), a2 = lerp(40, 80, lift);
  const w = armWrist(AX, AY, AS, a1, a2);
  const cupX = w.x + 10, cupY = w.y - 64;
  const hull = S.ease('9.12s', 24);
  const back = S.ease('25.88s', 22);
  const lobe = S.ease('27.32s', 30);
  const cupAmber = S.ease('25.88s', 14);
  const HR = 1150, nx = cupX - 64, ny = 300 + (cupY + 50 - 300) * back;
  const hp = `M150,300 L${nx},300 L${nx},${ny} L${HR},${ny} L${HR},860 Q${HR},900 ${HR - 40},900 L190,900 Q150,900 150,860 Z`;
  const lp = `M${HR},700 L1380,700 L1380,560 Q1380,530 1410,530 L1730,530 Q1760,530 1760,560 L1760,840 Q1760,870 1730,870 L1410,870 Q1380,870 1380,840 L1380,780 L${HR},780`;
  return (
    <>
      <H color={C.blue} at="0.30s">Where does the system end?</H>
      {PARTS.map(([t, k], i) => (
        <In key={t} at={k} x={200 + (i % 2) * 300} y={340 + Math.floor(i / 2) * 90} from="pop"><Pill c={C.blue} s={30}>{t}</Pill></In>
      ))}
      <Svg>
        <g opacity={S.ease('3.00s', 12)}><Arm x={AX} y={AY} s={AS} a1={a1} a2={a2} grip={1} /></g>
        {/* the cup */}
        <g opacity={S.ease('3.00s', 12)}>
          <path d={`M${cupX - 30},${cupY - 40} L${cupX + 30},${cupY - 40} L${cupX + 24},${cupY + 34} L${cupX - 24},${cupY + 34} Z`} fill={rgba(mix(C.slate, C.amber, cupAmber), 0.2)} stroke={mix(C.slate, C.amber, cupAmber)} strokeWidth={4} strokeLinejoin="round" />
        </g>
        {/* the rack and its spare gripper */}
        <g opacity={S.ease('18.00s', 14)}>
          <line x1={1440} y1={640} x2={1700} y2={640} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
          <line x1={1460} y1={640} x2={1460} y2={820} stroke={C.slate} strokeWidth={6} />
          <line x1={1680} y1={640} x2={1680} y2={820} stroke={C.slate} strokeWidth={6} />
          <g transform="translate(1570,690)">
            <line x1={-24} y1={0} x2={24} y2={0} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
            <line x1={-18} y1={0} x2={-18} y2={44} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
            <line x1={18} y1={0} x2={18} y2={44} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
            <line x1={0} y1={-50} x2={0} y2={0} stroke={C.slate} strokeWidth={4} />
          </g>
        </g>
        {/* the hull line */}
        {hull > 0 ? <path d={hp} fill={rgba(C.blue, 0.04)} stroke={C.blue} strokeWidth={4} strokeDasharray="18 12" opacity={hull} /> : null}
        {lobe > 0 ? (
          <g>
            <clipPath id="lobeclip"><rect x={HR - 4} y={500} width={(1780 - HR) * lobe + 4} height={400} /></clipPath>
            <path d={lp} fill={rgba(C.blue, 0.04)} stroke={C.blue} strokeWidth={4} strokeDasharray="18 12" clipPath="url(#lobeclip)" />
            {/* open the hull wall where the lobe joins */}
            <line x1={HR} y1={706} x2={HR} y2={774} stroke={C.bg} strokeWidth={8} opacity={clamp01(lobe * 4)} />
          </g>
        ) : null}
      </Svg>
      <Lb at="9.12s" x={180} y={920} s={34} c={C.blue}>the system</Lb>
      <Lb at="14.48s" x={cupX - 20} y={cupY - 110} s={60} wt={800} c={C.amber} from="pop">?</Lb>
      <Lb at="19.04s" x={1550} y={540} s={60} wt={800} c={C.amber} from="pop">?</Lb>
      <Lb at="18.00s" x={1440} y={830} s={26} c={C.slate} wt={600}>tool rack</Lb>
      <Lb at="25.88s" x={cupX + 64} y={cupY - 70} s={32} c={C.amber}>environment</Lb>
      <Lb at="27.32s" x={1420} y={880} s={32} c={C.blue}>system</Lb>
      <In at="30.63s" x={1540} y={884} from="pop"><Pill c={C.blue} s={26}>attached or not</Pill></In>
      <Ring x={1760} y={190} />
    </>
  );
};

// S2-3: a console badge flipping user ⇒ operator with a new task; the track linked to a rule card
export const F07: React.FC = () => {
  const S = useS();
  const CX = 620, CY = 340, VX = 620, VY = 760;
  const up = S.ease('s3', 22);
  const tether = S.ease('0.56s', 20);
  const mode = S.ease('7.12s', 14) * (1 - S.ease('s2', 14));
  const open = S.ease('8.88s', 18) * (1 - S.ease('s2', 14));
  const flip = S.ease('15.84s', 18);
  // after s3 the vehicle travels along a wandering track at mid-height
  const trk = S.ease('19.52s', 70);
  const TR: [number, number][] = [[200, 640], [380, 560], [560, 700], [740, 590], [920, 690]];
  const along = (p: number) => {
    const t = p * (TR.length - 1), i = Math.min(TR.length - 2, Math.floor(t)), f = t - i;
    return {x: lerp(TR[i][0], TR[i + 1][0], f), y: lerp(TR[i][1], TR[i + 1][1], f)};
  };
  const vpos = S.on('s3') ? along(trk) : {x: VX, y: VY};
  const vx = lerp(VX, TR[0][0], S.on('s3') ? up : 0);
  const vehX = S.on('19.52s') ? vpos.x : lerp(VX, TR[0][0], up), vehY = S.on('19.52s') ? vpos.y : lerp(VY, TR[0][1], up);
  const pts = TR.map(([x, y]) => `${x},${y}`).join(' L');
  const links = S.ease('27.60s', 18);
  const unk = S.ease('31.20s', 20);
  const opts = S.ease('34.24s', 16);
  void vx;
  const badgeTxt = flip < 0.5 ? 'user' : 'operator';
  return (
    <>
      <H color={C.slate} at="0.30s">Users, operators, behavior</H>
      {/* the console and tether, which slide up and away at s3 */}
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-700 * up}px)`, opacity: 1 - up}}>
        <Svg>
          <Draw d={`M${CX},${CY + 64} L${VX},${VY - 70}`} p={tether} c={C.slate} w={4} len={400} />
          <g opacity={S.ease('0.56s', 12)}><Console x={CX} y={CY} s={1.6} mode={mode} /></g>
        </Svg>
        {S.on('2.24s') ? (
          <div style={{position: 'absolute', left: CX + 170, top: CY - 34, transform: `perspective(600px) rotateX(${Math.sin(Math.PI * flip) * 80}deg)`, opacity: S.ease('2.24s', 10)}}>
            <Pill c={C.slate} s={36}>{S.on('7.12s') && !S.on('s2') ? 'operator' : badgeTxt}{S.on('16.96s') ? <span style={{color: C.text, fontWeight: 600}}> · for that task</span> : null}</Pill>
          </div>
        ) : null}
        <In at="12.88s" x={CX + 170} y={CY + 50} w={640} from="right">
          <div style={{borderRadius: 14, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.1), padding: '12px 20px'}}>
            <div style={{...txt(32, 700, C.gold)}}>a task nobody designed for</div>
            <div style={{...txt(26, 600, C.dim), marginTop: 4, fontStyle: 'italic'}}>for example: survey a wreck</div>
          </div>
        </In>
      </div>
      <Svg>
        {/* the track behind the vehicle */}
        {S.on('19.52s') ? (
          <clipPath id="trkclip"><rect x={0} y={0} width={vehX} height={1080} /></clipPath>
        ) : null}
        {S.on('19.52s') ? <path d={`M${pts}`} fill="none" stroke={C.teal} strokeWidth={5} clipPath="url(#trkclip)" strokeLinejoin="round" /> : null}
        {/* links from each turn to a row of the card */}
        {links > 0 ? TR.slice(1, 4).map(([x, y], i) => (
          <g key={i} opacity={links}>
            <circle cx={x} cy={y} r={8} fill={C.gold} />
            <path d={`M${x},${y} C${x + 200},${y - 120} ${1100},${330 + i * 66} ${1190},${330 + i * 66}`} fill="none" stroke={rgba(C.gold, 0.7)} strokeWidth={2.5} />
          </g>
        )) : null}
        {/* the unstructured water ahead */}
        {unk > 0 ? [[1150, 820, 50, 1], [1330, 740, 40, 2], [1500, 860, 56, 3], [1690, 760, 44, 4], [1290, 940, 36, 5], [1640, 950, 40, 6]].map(([x, y, r, s]) => (
          <Blob key={s} x={x} y={y} r={r * unk} seed={s} />
        )) : null}
        {opts > 0 ? [-70, 10, 90].map((dy, i) => (
          <path key={i} d={`M${vehX + 70},${vehY} Q${vehX + 160},${vehY + dy * 0.3} ${vehX + 240},${vehY + dy}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="10 10" opacity={0.6 * opts} />
        )) : null}
        <g opacity={S.ease('0.56s', 12)}><Sub x={vehX} y={vehY} s={1.4} /></g>
        {/* the closed box over the vehicle's inside, opening on "complexity" */}
        {!S.on('s3') && S.on('2.24s') ? (
          <g opacity={S.ease('2.24s', 10) * (1 - open)}>
            <rect x={VX - 70} y={VY - 34} width={140} height={64} rx={10} fill={C.bg} stroke={C.line} strokeWidth={3} />
          </g>
        ) : null}
      </Svg>
      {open > 0 && !S.on('s3') ? ['sensors', 'planner', 'thrusters'].map((t, i) => (
        <div key={t} style={{position: 'absolute', left: VX + 130, top: VY - 80 + i * 56, opacity: open, ...txt(28, 600, C.blue)}}>{t}</div>
      )) : null}
      <Lb at="19.52s" x={160} y={820} s={32} c={C.teal}>the behavior it exhibits: the actions it chooses</Lb>
      <In at="24.80s" x={1190} y={250} w={560} from="right">
        <div style={{borderRadius: 16, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.08), padding: '14px 22px'}}>
          <div style={{...txt(28, 800, C.gold)}}>designed behavior</div>
          {[1, 2, 3].map(i => <div key={i} style={{...txt(30, 600, C.text), marginTop: 12}}>situation {i} → action {i}</div>)}
        </div>
      </In>
      <Illus x={1190} y={530} t="sketch" at="24.80s" />
      <Lb at="31.20s" x={1320} y={640} s={30} c={C.amber}>unstructured: matches no row</Lb>
      <Lb at="34.24s" x={160} y={880} s={30} c={C.teal} wt={600} it>the right action: genuinely uncertain</Lb>
    </>
  );
};
