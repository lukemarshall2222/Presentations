// Chapter 1, the parts: 2-1 (opening the case: four packages, TuningData's priorities and period).
import React from 'react';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {C, rgba, useS, Svg} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap} from '../pat';
import {Watch, WatchProps, Lbl, Pill, WHEEL, BTN_X, HOUSING, P, TUNING, clamp01, bell, smooth} from '../watch';

const CX = 720, CY = 610, SC = 0.95;
// the effect box around the watch and its lid
const BX = 60, BY = 270, BW = 1000, BH = 660;

export const S0101: React.FC = () => {
  const S = useS();
  const open = smooth(S.lin('open', 40, 4));
  const lid = smooth(S.lin('open', 40, 24));
  const blur = bell(S.lin('open', 56, 0)) * 22;
  const step = (2 * Math.PI) / 15;
  const wheel = S.on('sec') ? step * smooth(S.lin('sec', 14, 8)) : 0;
  const plateHL = [S.on('p31') && !S.on('p15') ? 1 : 0, S.on('p15') && !S.on('sec') ? 1 : 0, S.on('p31') && !S.on('p15') ? 1 : 0, S.on('sec') && !S.on('const') ? 1 : 0];
  const glow = {user: S.lin('user', 10) * (1 - S.lin('timer', 10)), timer: S.lin('timer', 10) * (1 - S.lin('display', 10)), display: S.lin('display', 10) * (1 - S.lin('plate', 10)), plate: S.lin('plate', 10) * (1 - S.lin('p31', 10))};
  const wp: WatchProps = {cx: CX, cy: CY, s: SC, front: 1 - open, count: 0, lid, wheel, plateHL, glow, linkSS: S.lin('open', 20, 30), linkR: S.lin('open', 20, 30), clockO: 0};
  const watchSvg = (box: boolean) => (
    <svg width={box ? BW : 1920} height={box ? BH : 1080} viewBox={box ? `${BX} ${BY} ${BW} ${BH}` : '0 0 1920 1080'} style={box ? undefined : {position: 'absolute', left: 0, top: 0}}>
      <Watch {...wp} />
    </svg>
  );
  // leader-line labels on the right
  const [ux, uy] = P(CX, CY, SC, BTN_X[2] + 50, -242);
  const [tx, ty] = P(CX, CY, SC, WHEEL.x + 40, WHEEL.y - 60);
  const [dx, dy] = P(CX, CY, SC, HOUSING.x + HOUSING.w, HOUSING.y + 20);
  const LX = 1130;
  const lead = (k: string, x: number, y: number, ly: number, c: string) => S.on(k) ? <line x1={LX - 12} y1={ly + 20} x2={x} y2={y} stroke={rgba(c, 0.7)} strokeWidth={2.5} strokeDasharray="6 6" opacity={S.lin(k, 10)} /> : null;
  const [b3x, b3y] = P(CX, CY, SC, BTN_X[2] + 60, -250);
  const [w0x, w0y] = P(CX, CY, SC, WHEEL.x - WHEEL.r - 90, WHEEL.y - 30);
  const [h0x, h0y] = P(CX, CY, SC, HOUSING.x + HOUSING.w - 140, HOUSING.y - 76);
  return (
    <>
      <Title at="open">Four packages</Title>
      {blur > 0.01 ? <Fx x={BX} y={BY} w={BW} h={BH} effects={[radialProgressiveBlur({center: [0.66, 0.52], width: 1.15, height: 1.25, start: 0.32, startBlur: 0, endBlur: blur})]}>{watchSvg(true)}</Fx> : watchSvg(false)}
      <Svg>
        {lead('user', ux, uy, 250, C.orange)}
        {lead('timer', tx, ty, 320, C.blue)}
        {lead('display', dx, dy, 390, C.teal)}
      </Svg>
      <Lbl at="user" x={LX} y={250} c={C.orange} s={30}>User <span style={{color: C.dim, fontWeight: 600}}>· the buttons</span></Lbl>
      <Lbl at="timer" x={LX} y={320} c={C.blue} s={30}>Timer <span style={{color: C.dim, fontWeight: 600}}>· the escapement</span></Lbl>
      <Lbl at="display" x={LX} y={390} c={C.teal} s={30}>Display <span style={{color: C.dim, fontWeight: 600}}>· the number</span></Lbl>
      <Lbl at="plate" x={LX} y={460} c={C.gold} s={30}>TuningData <span style={{color: C.dim, fontWeight: 600}}>· the plate in the lid</span></Lbl>
      <Src x={LX - 20} y={540} w={740} s={18} title="package TuningData" lines={TUNING} at="plate" d={6}
        hl={[{at: 'p31', a: 4, b: 6, c: C.gold, until: 'p15'}, {at: 'p15', a: 5, b: 5, c: C.gold, until: 'sec'}, {at: 'sec', a: 9, b: 10, c: C.slate, until: 'const'}]} />
      {/* priority tags on the parts */}
      <Pill x={b3x} y={b3y} c={C.gold} s={24} o={S.lin('p31', 10, 6)}>31</Pill>
      <Pill x={h0x} y={h0y} c={C.gold} s={24} o={S.lin('p31', 10, 14)}>31</Pill>
      <Pill x={w0x} y={w0y} c={C.gold} s={24} o={S.lin('p15', 10, 6)}>15</Pill>
      <Cap at="const" y={960} s={30}>Every priority a constant: every priority rule checkable before the program runs.</Cap>
    </>
  );
};
