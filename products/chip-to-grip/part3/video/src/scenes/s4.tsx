// Scenes for section 4: Two bits drive a motor (S4-1)
import React from 'react';
import {C, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {Lamps, CCard, R, Tx, txt, lerp, clamp01, mix, Motor, Ground, Dots, Cap} from '../motifs';

const LX = 800, RX = 1340, TOP = 240, BOT = 700, MID = 470;
/** One switch of the H on a vertical leg: contacts at y0 and y1, blade closed by c (0 open … 1 closed). */
const Sw: React.FC<{x: number; y0: number; y1: number; c: number; lit: number; name: string; left?: boolean}> = ({x, y0, y1, c, lit, name, left}) => {
  const ang = (1 - c) * 32 * (left ? -1 : 1);
  const col = mix('#c9ced8', C.blue, lit);
  return (
    <g>
      <line x1={x} y1={y0 - 30} x2={x} y2={y0} stroke="#c9ced8" strokeWidth={5} />
      <line x1={x} y1={y1} x2={x} y2={y1 + 30} stroke="#c9ced8" strokeWidth={5} />
      <circle cx={x} cy={y0} r={8} fill={col} /><circle cx={x} cy={y1} r={8} fill={col} />
      <line x1={x} y1={y0} x2={x + Math.sin(ang * Math.PI / 180) * (y1 - y0) * -1} y2={y0 + Math.cos(ang * Math.PI / 180) * (y1 - y0)} stroke={col} strokeWidth={7} strokeLinecap="round" />
      <Tx x={left ? x - 44 : x + 44} y={(y0 + y1) / 2 + 10} s={30} c={lit > 0.5 ? '#9cc8ff' : C.dim} w={800}>{name}</Tx>
    </g>
  );
};

export const F14: React.FC = () => {
  const S = useS();
  const e = (k: string, dur = 14, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  // phases
  const weakO = e('2.60s', 10) * (1 - (S.on('6.64s') ? S.lin('6.64s', 10) : 0));
  const weakRed = e('5.68s', 6);
  const val = S.on('32.08s') ? 2 : S.on('28.48s') ? 0 : S.on('15.84s') ? 1 : -1;
  const rb0 = S.on('17.60s') && !S.on('29.84s') ? e('17.60s', 6) : 0;
  const rb1 = e('33.28s', 6);
  const s14 = S.on('19.96s') && !S.on('29.84s') ? e('19.96s', 8) : 0;
  const s32 = e('35.92s', 8);
  const fwd = S.on('22.80s') && !S.on('29.84s');
  const rev = S.on('37.12s');
  const dots = fwd ? ((S.f - S.at('22.80s')) / 50) % 1 : rev ? ((S.f - S.at('37.12s')) / 50) % 1 : 0;
  // rotor
  const cwF0 = S.at('26.00s'), cwF1 = S.at('30.72s'), acwF0 = S.at('39.16s');
  const twitch = S.on('4.12s') ? Math.sin(clamp01(S.lin('4.12s', 12)) * Math.PI) * 14 : 0;
  const cw = S.f < cwF0 ? 0 : (Math.min(S.f, cwF1) - cwF0) * 7 * (S.f < cwF1 ? 1 : 1);
  const acw = S.f < acwF0 ? 0 : (S.f - acwF0) * 7;
  const ang = twitch + cw - acw;
  const motorIn = e('13.84s', 22);
  const mx = lerp(1700, (LX + RX) / 2, motorIn), my = lerp(500, MID, motorIn);
  const box = e('10.28s', 14);
  const hb = e('11.32s', 16);
  const bar2 = S.on('27.04s') ? clamp01(S.lin('27.04s', 30)) : 0;
  const ringO = e('43.20s', 10);
  const bitsLit = (i: number) => (i === 7 ? (val === 1 ? 1 : 0) : i === 6 ? (val === 2 ? 1 : 0) : 0);
  const fwdPath: [number, number][] = [[LX, TOP], [LX, MID], [RX, MID], [RX, BOT]];
  const revPath: [number, number][] = [[RX, TOP], [RX, MID], [LX, MID], [LX, BOT]];
  const arrowDir = rev ? -1 : 1;
  const showArrow = (S.on('26.00s') && !S.on('30.72s')) || S.on('39.16s');
  return (
    <>
      <Svg>
        {/* the chip */}
        <g opacity={e('2.60s', 10)}>
          <rect x={90} y={420} width={350} height={190} rx={16} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={5} />
          <Tx x={265} y={590} s={34} c="#dbe9ff" w={800}>PIC</Tx>
        </g>
        {/* too weak */}
        {weakO > 0 ? (
          <g opacity={weakO}>
            <line x1={420} y1={500} x2={1630} y2={500} stroke={mix('#c9ced8', C.red, weakRed)} strokeWidth={3} />
            {S.on('4.12s') && !S.on('5.68s') ? <Dots pts={[[420, 500], [1630, 500]]} phase={(S.f - S.at('4.12s')) / 200} n={4} r={4} c={rgba(C.gold, 0.5)} /> : null}
          </g>
        ) : null}
        {/* the register strip and its two wires */}
        {S.on('6.64s') ? (
          <g opacity={S.lin('6.64s', 10)}>
            <Lamps x0={100} y={340} step={48} r={18} lit={bitsLit} labels={['', '', '', '', '', '', 'RB1', 'RB0']} ls={24} lc={i => (i === 7 ? mix(C.dim, '#9cc8ff', rb0) : mix(C.dim, '#9cc8ff', rb1))} ly={392} />
            {ringO > 0 ? <ellipse cx={412} cy={352} rx={62} ry={54} fill="none" stroke={C.green} strokeWidth={4} opacity={ringO} /> : null}
          </g>
        ) : null}
        {S.on('7.52s') ? <line x1={440} y1={550} x2={lerp(440, 640, S.ease('7.52s', 12))} y2={550} stroke={mix('#8a93a6', C.blue, rb0)} strokeWidth={6} /> : null}
        {S.on('8.64s') ? <line x1={440} y1={460} x2={lerp(440, 640, S.ease('8.64s', 12))} y2={460} stroke={mix('#8a93a6', C.blue, rb1)} strokeWidth={6} /> : null}
        {S.on('7.52s') ? <Tx x={530} y={590} s={24} c={mix(C.dim, '#9cc8ff', rb0)} mono>RB0</Tx> : null}
        {S.on('8.64s') ? <Tx x={530} y={446} s={24} c={mix(C.dim, '#9cc8ff', rb1)} mono>RB1</Tx> : null}
        {/* the driver chip and its H */}
        {box > 0 ? <rect x={640} y={170} width={880} height={600} rx={20} fill="none" stroke={rgba(C.slate, box)} strokeWidth={3} strokeDasharray="14 10" /> : null}
        {hb > 0 ? (
          <g opacity={hb}>
            <line x1={LX - 40} y1={TOP - 30} x2={RX + 40} y2={TOP - 30} stroke={C.gold} strokeWidth={6} />
            <line x1={LX} y1={TOP - 30} x2={LX} y2={TOP} stroke="#c9ced8" strokeWidth={5} /><line x1={RX} y1={TOP - 30} x2={RX} y2={TOP} stroke="#c9ced8" strokeWidth={5} />
            <Sw x={LX} y0={TOP + 40} y1={TOP + 130} c={s14} lit={s14} name="S1" left />
            <Sw x={LX} y0={MID + 90} y1={MID + 180} c={s32} lit={s32} name="S2" left />
            <Sw x={RX} y0={TOP + 40} y1={TOP + 130} c={s32} lit={s32} name="S3" />
            <Sw x={RX} y0={MID + 90} y1={MID + 180} c={s14} lit={s14} name="S4" />
            <line x1={LX} y1={TOP + 160} x2={LX} y2={MID + 60} stroke="#c9ced8" strokeWidth={5} />
            <line x1={RX} y1={TOP + 160} x2={RX} y2={MID + 60} stroke="#c9ced8" strokeWidth={5} />
            <line x1={LX} y1={MID} x2={(LX + RX) / 2 - 66} y2={MID} stroke="#c9ced8" strokeWidth={5} />
            <line x1={(LX + RX) / 2 + 66} y1={MID} x2={RX} y2={MID} stroke="#c9ced8" strokeWidth={5} />
            <line x1={LX} y1={MID + 210} x2={LX} y2={BOT + 10} stroke="#c9ced8" strokeWidth={5} /><line x1={RX} y1={MID + 210} x2={RX} y2={BOT + 10} stroke="#c9ced8" strokeWidth={5} />
            <line x1={LX} y1={BOT + 10} x2={RX} y2={BOT + 10} stroke="#c9ced8" strokeWidth={5} />
            <Ground x={(LX + RX) / 2} y={BOT + 10} />
          </g>
        ) : null}
        {(fwd || rev) ? <Dots pts={fwd ? fwdPath : revPath} phase={dots} n={18} c={C.gold} r={7} /> : null}
        {/* the motor */}
        {S.on('0.88s') ? <Motor x={mx} y={my} r={62} ang={ang} o={S.lin('0.88s', 10)} /> : null}
        {showArrow ? (
          <g transform={`translate(${(LX + RX) / 2},${MID}) scale(${arrowDir},1)`}>
            <path d="M-70,-90 A100,100 0 0 1 70,-90" fill="none" stroke={C.violet} strokeWidth={6} />
            <polygon points="82,-78 58,-110 92,-104" fill={C.violet} />
          </g>
        ) : null}
        {S.on('27.04s') && !S.on('30.72s') ? (
          <g>
            <rect x={(LX + RX) / 2 - 70} y={MID + 110} width={140} height={18} rx={5} fill="#1a1e26" stroke="#5a6274" strokeWidth={2} />
            <rect x={(LX + RX) / 2 - 70} y={MID + 110} width={140 * bar2} height={18} rx={5} fill={C.violet} />
            <Tx x={(LX + RX) / 2} y={MID + 160} s={26} c={C.violet} mono>2 s</Tx>
          </g>
        ) : null}
      </Svg>
      {hb > 0 ? <div style={{position: 'absolute', left: LX - 120, top: TOP - 52, opacity: hb, ...txt(28, 800, C.gold, true)}}>+V</div> : null}
      <In at="10.28s" x={1340} y={124} from="fade"><div style={{...txt(30, 700, C.slate)}}>driver chip</div></In>
      <In at="5.68s" x={900} y={420} from="fade" out="6.64s"><div style={{...txt(40, 800, C.red)}}>too weak</div></In>
      {S.on('6.64s') ? <div style={{position: 'absolute', left: 100, top: 240, opacity: S.lin('6.64s', 10), ...txt(28, 700, C.gold, true)}}>PORTB {val >= 0 ? <span style={{color: '#cfe3ff'}}>= {['00000000', '00000001', '00000010'][val]}</span> : null}</div> : null}
      <CCard x={80} y={790} w={790} s={24} at="13.84s" lines={['while (1) {', '  PORTB = 0x01; delay_ms(2000);  // clockwise', '  PORTB = 0x00; delay_ms(2000);  // stop', '  PORTB = 0x02; delay_ms(2000);  // anticlockwise', '}']}
        hl={[{at: '15.84s', a: 2, b: 2}, {at: '28.48s', a: 3, b: 3}, {at: '32.08s', a: 4, b: 4}]} />
      {S.on('13.84s') ? <Illus x={890} y={800} t="sketch" at="13.84s" /> : null}
      <Cap at="41.92s" x={900} y={880} w={920} c={C.green} it={false} s={38}>a robot's first motion{S.on('44.08s') ? <span style={{opacity: S.lin('44.08s', 8)}}>: two bits in a register</span> : null}</Cap>
    </>
  );
};
