// Scenes for section 6: Your own toolbox (S6-1)
import React from 'react';
import {C, rgba, useS, Svg, H} from '../kit';
import {Illus} from '../fx';
import {Board, BD, bp, ToolIcon, Tx, Mark, FindTag, SOIL, STRING, lerp, clamp01, mix, Lb} from '../motifs';

// S6-1: a tool roll unrolled four pockets at a time
const TOOLS: [string, string, string][] = [
  ['pliers', 'needle-nose pliers', '6.00s'], ['tweezers', 'two tweezers', '8.00s'], ['cutter', 'box cutter', '9.20s'], ['meter', 'digital multimeter', '10.80s'],
  ['tape', 'electrical tape', '12.08s'], ['stripper', 'wire stripper', '13.60s'], ['marker', 'permanent markers', '15.04s'], ['screwdriver', 'screwdrivers', '15.44s'],
  ['flashlight', 'flashlight', '17.12s'], ['magnifier', 'magnifying glass', '17.88s'], ['glasses', 'safety glasses', '19.28s'], ['ties', 'cable ties', '20.52s'],
];
export const F20: React.FC = () => {
  const S = useS();
  const RX = 140, RW = 1380, R0 = 250, ROWH = 210;
  const rows = [S.ease('s1', 18), S.ease('s2', 18), S.ease('s3', 18)];
  const open = rows.reduce((a, b) => a + b, 0);
  const untie = S.ease('2.48s', 14);
  const lift = S.ease('4.72s', 12) * (1 - rows[0]);
  const rollY = R0 + 20 + open * ROWH - lift * 16;
  const roll = S.ease('0.32s', 16);
  const boardIn = S.ease('s5', 18);
  const BX = lerp(1940, 1580, boardIn), BY = 250, BS = 0.42;
  const hdr = (i: number) => bp(BX, BY, BS, BD.hdr(i));
  const pl = S.ease('27.52s', 10), grip = S.ease('27.76s', 8), mv = S.ease('28.16s', 14);
  const jx = lerp(hdr(7).x, hdr(8).x, mv) + 20 * 0, jy = hdr(7).y;
  const plPos = {x: lerp(RX + 185, jx, pl), y: lerp(R0 + 98, jy - 70, pl)};
  return (
    <>
      <H color={C.slate} at="0.32s">Your own toolbox</H>
      <Svg>
        <g opacity={roll}>
          {/* the unrolled canvas */}
          {open > 0 ? <rect x={RX} y={R0} width={RW} height={open * ROWH + 20} rx={10} fill="#3b3226" stroke={SOIL} strokeWidth={4} /> : null}
          {TOOLS.map(([k, n, t], i) => {
            const r = Math.floor(i / 4), c = i % 4;
            if (rows[r] < 0.6) return null;
            const px = RX + 30 + c * 336, py = R0 + 20 + r * ROWH;
            const inn = S.ease(t, 12);
            const lifted = k === 'pliers' && pl > 0;
            return <g key={k}>
              <rect x={px} y={py} width={310} height={ROWH - 24} rx={10} fill="#4a3f30" stroke={rgba(STRING, 0.4)} strokeWidth={2} strokeDasharray="7 6" />
              {!lifted ? <ToolIcon k={k} x={px + 155} y={py + 78 - (1 - inn) * 30} s={1.0} o={inn} c={k === 'meter' ? mix(C.slate, C.gold, S.ease('10.80s', 14, 6) * 0.7) : C.slate} /> : null}
              {k === 'meter' && inn > 0 ? <circle cx={px + 155} cy={py + 78} r={66} fill={rgba(C.gold, 0.12 * inn)} /> : null}
              <Tx x={px + 155} y={py + 168} s={26} c={C.text} o={inn} a="middle">{n}</Tx>
            </g>;
          })}
          {/* the roll itself */}
          <rect x={RX - 10} y={rollY - 40} width={RW + 20} height={80} rx={40} fill="#4a3f30" stroke={SOIL} strokeWidth={5} />
          {[0.25, 0.5, 0.75].map(f => <line key={f} x1={RX} y1={rollY - 40 + 80 * f} x2={RX + RW} y2={rollY - 40 + 80 * f} stroke={rgba(SOIL, 0.6)} strokeWidth={2} />)}
          {untie < 1 ? <g opacity={1 - untie}>
            <line x1={RX + RW / 2} y1={rollY - 44} x2={RX + RW / 2} y2={rollY + 44} stroke={STRING} strokeWidth={6} />
            <path d={`M${RX + RW / 2},${rollY + 44} q-30,${30 + 40 * untie} -60,${10 + 60 * untie} M${RX + RW / 2},${rollY + 44} q30,${30 + 40 * untie} 60,${10 + 60 * untie}`} fill="none" stroke={STRING} strokeWidth={5} />
          </g> : null}
          {untie >= 1 && open < 0.05 ? <path d={`M${RX + RW / 2},${rollY + 40} q-20,60 -80,90`} fill="none" stroke={STRING} strokeWidth={5} /> : null}
        </g>
        <FindTag x={RX + 336 + 60} y={R0 + ROWH + 60} tx={RX + 336 + 185} ty={R0 + ROWH - 10} p={S.ease('8.00s', 12, 10) * (1 - S.ease('s2', 8))} s={26}>one as pliers, one as tweezers</FindTag>
        {/* the heap at the bottom */}
        {[['jumper', '22.44s', 1700, 790], ['adapter', '23.36s', 1800, 870], ['battery', '24.32s', 1680, 920]].map(([k, t, x, y]) => {
          const p = S.ease(t as string, 16);
          return p > 0 ? <ToolIcon key={k as string} k={k as string} x={lerp(RX + RW, x as number, p)} y={lerp(rollY, y as number, p)} s={1.1} c={C.dim} o={p} /> : null;
        })}
        {S.on('24.80s') ? <g opacity={S.ease('24.80s', 10)}><rect x={1650} y={912} width={14} height={16} fill={C.red} /><Tx x={1600} y={974} s={24} c={C.dim} w={600}>half-dead</Tx></g> : null}
        {/* the board and the jumper */}
        {boardIn > 0 ? <g>
          <Board x={BX} y={BY} s={BS} />
          <rect x={jx - 34} y={jy - 14} width={44} height={28} rx={4} fill={C.blue} stroke={C.text} strokeWidth={2} />
        </g> : null}
        {pl > 0 ? <ToolIcon k="pliers" x={plPos.x - 12 + mv * 0} y={plPos.y} s={1.0} r={0} c={mix(C.slate, C.text, grip)} /> : null}
        {S.on('29.84s') ? <Mark x={hdr(9).x + 40} y={jy - 60} ok s={44} o={S.ease('29.84s', 10)} /> : null}
      </Svg>
      <Lb at="22.44s" x={1580} y={660} s={26} c={C.dim} wt={600}>collects at the bottom</Lb>
      <Lb at="29.84s" x={1580} y={BY + BD.h * BS + 20} s={26} c={C.text} wt={600} wrap w={320}>kinder than fingers</Lb>
      {S.on('0.32s') ? <Illus x={RX + RW - 170} y={200} at="0.32s" /> : null}
    </>
  );
};
