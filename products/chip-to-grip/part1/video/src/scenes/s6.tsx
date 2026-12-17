// Scenes for section 6: Outro (S6-1, S6-2)
import React from 'react';
import {C, FONT, rgba, useS, H, Svg} from '../kit';
import {R, lerp, clamp01, Notes, ChipG, Loop, loopGeo, Arm, armPts, Dial} from '../motifs';

// a paper gift tag on a string, hung from (ax, ay) with its card centred on (x, y)
const Tag: React.FC<{ax: number; ay: number; x: number; y: number; p: number; children: React.ReactNode; w?: number}> = ({ax, ay, x, y, p, children, w = 150}) => {
  if (p <= 0) return null;
  const cx = lerp(ax, x, p), cy = lerp(ay, y, p);
  const sway = (1 - p) * 8;
  return (
    <g opacity={clamp01(p * 2)}>
      <path d={`M${ax},${ay} Q${(ax + cx) / 2 + sway},${Math.max(ay, cy) + 20} ${cx},${cy}`} fill="none" stroke={R.paper} strokeWidth={2.5} />
      <circle cx={ax} cy={ay} r={5} fill={R.paper} />
      <g transform={`translate(${cx},${cy})`}>
        <path d={`M${-w / 2 + 18},-24 L${w / 2},-24 L${w / 2},24 L${-w / 2 + 18},24 L${-w / 2},0 Z`} fill="#e9e2d0" stroke="#b9ad90" strokeWidth={2} />
        <circle cx={-w / 2 + 16} cy={0} r={5} fill="#16181d" />
        <text x={10} y={9} textAnchor="middle" fill="#16181d" fontFamily={FONT} fontWeight={700} fontSize={26}>{children}</text>
      </g>
    </g>
  );
};

export const F23: React.FC = () => {
  const S = useS();
  const DX = 290, DY = 600;
  const stop = S.on('19.56s') ? 1 + S.ease('19.56s', 10) : S.on('11.92s') ? S.ease('11.92s', 10) : 0;
  const dialIn = S.lin('0.80s', 14);
  // stage 1: chip, gold band, Loop
  const st1 = S.on('1.48s') ? S.lin('1.48s', 12) * (1 - (S.on('11.92s') ? S.lin('11.92s', 7) : 0)) : 0;
  const band = S.on('4.36s') ? S.ease('4.36s', 18) : 0;
  const lit1 = (k: string) => (S.on(k) ? S.lin(k, 8) : 0);
  const tick = S.on('8.72s') ? Math.floor((S.f - S.at('8.72s')) / 8) : 0;
  const tok1 = S.on('10.72s') ? (S.f - S.at('10.72s')) / 75 : null;
  // stage 2: Loop with a body
  const st2 = S.on('11.92s') ? S.lin('11.92s', 12, 6) * (1 - (S.on('19.56s') ? S.lin('19.56s', 14) : 0)) : 0;
  const slide = S.on('11.92s', 7) ? S.ease('11.92s', 20, 7) : 0;
  const armIn = S.on('13.68s') ? S.ease('13.68s', 16) : 0;
  const LCX = lerp(1250, 1020, slide), LCY = 520, LK = 0.9;
  const g = loopGeo(LCX, LCY, LK);
  const named = (k: string, a: string, b: string) => (S.on(k) ? b : a);
  const mv = S.on('17.12s') ? Math.sin((S.f - S.at('17.12s')) / 30 * 2.2) : 0;
  // stage 3: the bare arm with tags
  const st3 = S.on('19.56s') ? S.lin('19.56s', 14, 6) : 0;
  const BX = 1120, BY = 860, L1 = 250, L2 = 200, T1 = 68, T2 = -78;
  const p3 = armPts(BX, BY, L1, L2, T1, T2);
  const tg = (k: string) => (S.on(k) ? S.ease(k, 14) : 0);
  const ws = S.on('25.12s') ? S.lin('25.12s', 16) : 0;
  const mid = (a: any, b: any) => ({x: (a.x + b.x) / 2, y: (a.y + b.y) / 2});
  const m1 = mid(p3.b, p3.j), m2 = mid(p3.j, p3.t);
  const RO = L1 + L2, RI = Math.abs(L1 - L2);
  const ann = `M${BX - RO},${BY} A${RO},${RO} 0 0 1 ${BX + RO},${BY} L${BX + RI},${BY} A${RI},${RI} 0 0 0 ${BX - RI},${BY} Z`;
  const wsPt = {x: BX + RO * Math.cos(Math.PI * 0.82), y: BY - RO * Math.sin(Math.PI * 0.82)};

  return (
    <>
      <H color={C.green} at="0.10s">In short</H>
      <Notes items={[{t: 'illustration', at: '0.80s'}]} />
      <Svg>
        <g opacity={dialIn}>
          <Dial x={DX} y={DY} r={110} stop={stop} lit={0.4} />
          <text x={DX} y={DY + 190} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={28}>{['embedded system', 'robot', "robot's body"][Math.round(Math.min(2, stop))]}</text>
        </g>
        {st1 > 0 ? (
          <g opacity={st1}>
            <ChipG x={660} y={520} w={130} h={96} pins={4} lit={0.5 + 0.3 * band} />
            {band > 0 ? <rect x={560} y={430} width={200} height={180} rx={28} fill="none" stroke={R.gold} strokeWidth={8} strokeDasharray={`${760 * band} 760`} /> : null}
            {band > 0.6 ? <text x={660} y={668} textAnchor="middle" fill={R.gold} fontFamily={FONT} fontWeight={700} fontSize={30} opacity={(band - 0.6) * 2.5}>one job</text> : null}
            <Loop cx={LCX} cy={LCY} k={LK} lit={[lit1('6.08s'), lit1('6.88s'), lit1('7.88s')]} show={[lit1('1.48s'), lit1('1.48s'), lit1('1.48s')]} clockTick={tick} tok={tok1} ls={38} />
          </g>
        ) : null}
        {st2 > 0 ? (
          <g opacity={st2}>
            <Loop cx={LCX} cy={LCY} k={LK} ls={36}
              lit={[lit1('14.40s'), lit1('15.52s'), lit1('17.12s')]}
              labels={[named('14.40s', 'read', 'sensors'), named('15.52s', 'decide', 'controller'), named('17.12s', 'act', 'actuators')]}
              tok={(S.f - S.at('11.92s')) / 75 + 0.0} clock />
            {armIn > 0 ? (
              <g opacity={armIn}>
                <path d={`M${g.a.x + g.bw / 2 + 6},${g.a.y} H1590 V860 H1600`} fill="none" stroke={R.act} strokeWidth={5} strokeDasharray={`${700 * armIn} 2000`} />
                <Arm bx={1640} by={lerp(900, 860, armIn)} L1={190} L2={150} t1={70 + 14 * mv} t2={-80 - 18 * mv} k={0.8} />
              </g>
            ) : null}
            {armIn > 0 ? <text x={1640} y={940} textAnchor="middle" fill={R.act} fontFamily={FONT} fontWeight={700} fontSize={30} opacity={armIn}>body</text> : null}
          </g>
        ) : null}
        {st3 > 0 ? (
          <g opacity={st3}>
            {ws > 0 ? <path d={ann} fill={rgba(R.geo, 0.08 * ws)} stroke={rgba(R.geo, 0.5 * ws)} strokeWidth={3} strokeDasharray="10 10" /> : null}
            <line x1={BX - RO - 40} y1={BY + 34} x2={BX + RO + 40} y2={BY + 34} stroke={rgba(R.paper, 0.4)} strokeWidth={3} />
            <Arm bx={BX} by={BY} L1={L1} L2={L2} t1={T1} t2={T2} />
            <Tag ax={m1.x - 14} ay={m1.y} x={m1.x - 230} y={m1.y - 50} p={tg('22.48s')} w={110}>link</Tag>
            <Tag ax={m2.x} ay={m2.y - 12} x={m2.x + 10} y={m2.y - 150} p={tg('22.48s')} w={110}>link</Tag>
            <Tag ax={p3.j.x - 16} ay={p3.j.y - 10} x={p3.j.x - 190} y={p3.j.y - 120} p={tg('23.12s')} w={120}>joint</Tag>
            <Tag ax={BX - 20} ay={BY - 8} x={BX - 210} y={BY - 60} p={tg('23.12s')} w={120}>joint</Tag>
            <Tag ax={p3.t.x + 8} ay={p3.t.y} x={p3.t.x + 160} y={p3.t.y - 110} p={tg('24.08s')} w={190}>end-effector</Tag>
            <Tag ax={wsPt.x} ay={wsPt.y} x={wsPt.x - 30} y={wsPt.y - 110} p={tg('25.12s')} w={170}>workspace</Tag>
            <Tag ax={p3.t.x} ay={p3.t.y + 8} x={p3.t.x + 150} y={p3.t.y + 110} p={tg('26.40s')} w={110}>pose</Tag>
            <Tag ax={BX + 40} ay={BY + 20} x={BX + 200} y={BY + 70} p={tg('27.68s')} w={80}>2</Tag>
            {tg('27.68s') > 0.6 ? <text x={BX + 260} y={BY + 79} fill={C.text} fontFamily={FONT} fontWeight={600} fontSize={28} opacity={(tg('27.68s') - 0.6) * 2.5}>degrees of freedom</text> : null}
          </g>
        ) : null}
      </Svg>
    </>
  );
};

export const F24: React.FC = () => {
  const S = useS();
  const lit = (k: string) => (S.on(k) ? S.lin(k, 8) : 0);
  const show = (k: string) => (S.on(k) ? S.lin(k, 10) : 0);
  const tok = S.on('4.20s') ? 2 / 3 + (5 / 6) * S.ease('4.20s', 80) : null;
  return (
    <Svg>
      <Loop cx={960} cy={500} k={1.3} ls={64}
        show={[show('0.00s'), show('1.04s'), show('2.08s')]}
        lit={[lit('0.00s'), lit('1.04s'), lit('2.08s')]}
        labels={['Sense', 'Decide', 'Act']}
        fwd={[show('1.04s'), show('2.08s')]} ret={S.on('2.96s') ? S.lin('2.96s', 16) : 0}
        tok={tok} clockTick={S.on('2.96s') ? Math.floor((S.f - S.at('2.96s')) / 8) : 0} />
    </Svg>
  );
};
