// Scenes for section 4: What nobody can measure (S4-1 … S4-4)
import React from 'react';
import {blur} from '@remotion/effects/blur';
import {scanlines} from '@remotion/effects/scanlines';
import {C, FONT, MONO, rgba, useS, Svg, H, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {useP, txt, lerp, clamp01, mix, Lab, Cap, Tick, Cross, Q, Rover, Bot, Drone, Sub, Craft, VBack, Out, Panel} from '../motifs';

// ---------------------------------------------------------------- S4-1 · The bug that won't come back: two entries in the station logbook
const COLS = [200, 470, 730, 1080, 1360];
export const F12: React.FC = () => {
  const {S, e, l} = useP();
  const open = e('s1', 22);
  const R1 = 470, R2 = 565, R3 = 660;
  const cell = (x: number, y: number, k: string, t: React.ReactNode, c: string = C.text, d = 0) => <Lab x={x} y={y} at={k} d={d} s={32} c={c} w={700}>{t}</Lab>;
  const fill = e('21.71s', 14);
  const noteDim = S.on('26.19s') ? 1 - 0.65 * S.lin('26.19s', 14) : 1;
  return (
    <>
      <H color={C.red} at="0.96s">5 · reproducibility</H>
      <Ring x={1760} y={190} />
      {open > 0 ? (
        <div style={{position: 'absolute', left: 140, top: 350, width: 1640, height: 520, transformOrigin: 'top', transform: `scaleY(${open})`, borderRadius: 16, border: `3px solid ${C.slate}`, background: C.panel, opacity: Math.min(1, open * 2)}}>
          {Array.from({length: 14}, (_, k) => <div key={k} style={{position: 'absolute', left: 60 + k * 116, top: -16, width: 18, height: 30, borderRadius: 9, border: `3px solid ${C.slate}`, background: C.bg}} />)}
          <div style={{position: 'absolute', left: 0, right: 0, top: 76, height: 2, background: rgba(C.slate, 0.45)}} />
          {[0, 1, 2].map(k => <div key={k} style={{position: 'absolute', left: 30, right: 30, top: 172 + k * 95, height: 1.5, background: rgba(C.slate, 0.2)}} />)}
          {['test', 'robot', 'set-up', 'outcome', 'note'].map((h, i) => <div key={h} style={{position: 'absolute', left: COLS[i] - 140, top: 30, ...txt(24, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>{h}</div>)}
        </div>
      ) : null}
      {S.on('s1') ? <Illus x={140} y={885} at="s1" t="sketch" /> : null}
      {cell(COLS[0], R1, '3.44s', 'Test 1')}
      {cell(COLS[1], R1, '3.44s', 'robot', C.text, 6)}
      {cell(COLS[2], R1, '3.44s', 'yard set up', C.text, 12)}
      {S.on('4.96s') ? <div style={{position: 'absolute', left: COLS[3] - 14, top: R1 - 8, width: 220, height: 56, borderRadius: 10, background: rgba(C.red, 0.22 * l('4.96s', 10)), border: `2px solid ${rgba(C.red, 0.7 * l('4.96s', 10))}`}} /> : null}
      {cell(COLS[3], R1, '4.96s', 'bug', C.red)}
      <div style={{opacity: noteDim}}>{cell(COLS[4], R1, '6.00s', <span style={{fontStyle: 'italic', color: C.slate}}>code changed</span>, C.slate)}</div>
      {cell(COLS[0], R2, '7.92s', 'Test 2')}
      {cell(COLS[1], R2, '10.64s', 'robot')}
      {cell(COLS[2], R2, '9.96s', 'yard set up')}
      <Svg>
        {S.on('9.96s') ? <line x1={COLS[2] + 40} y1={R1 + 44} x2={COLS[2] + 40} y2={R1 + 44 + (R2 - R1 - 50) * e('9.96s', 10)} stroke={C.teal} strokeWidth={3} /> : null}
        {S.on('10.64s') ? <line x1={COLS[1] + 40} y1={R1 + 44} x2={COLS[1] + 40} y2={R1 + 44 + (R2 - R1 - 50) * e('10.64s', 10)} stroke={C.teal} strokeWidth={3} /> : null}
        {S.on('24.27s') ? <rect x={170} y={R3 - 6} width={1580} height={62} rx={10} fill="none" stroke={C.slate} strokeWidth={2.5} strokeDasharray="10 9" opacity={l('24.27s', 12)} /> : null}
      </Svg>
      {cell(COLS[3], R2, '14.56s', 'no bug', C.teal)}
      {S.on('15.76s') ? (
        <div style={{position: 'absolute', left: 200, top: 755, display: 'flex', alignItems: 'center', gap: 24, opacity: l('15.76s', 12)}}>
          <div style={{width: 640, height: 0, borderTop: `2.5px solid ${C.slate}`, position: 'absolute', left: -20, top: -18}} />
          <span style={{...txt(42, 800, C.text)}}>fixed?</span>
          <div style={{width: 58, height: 58, borderRadius: 10, border: `3.5px solid ${fill > 0 ? C.amber : C.text}`, background: rgba(C.amber, 0.85 * fill)}} />
          <span style={{...txt(40, 800, C.amber), opacity: fill}}>can't tell</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-2 · Why it hides: the same run, replayed and overlaid
const TopBot: React.FC<{x: number; y: number; rot?: number; o?: number; ghost?: boolean}> = ({x, y, rot = 0, o = 1, ghost}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o} strokeDasharray={ghost ? '8 7' : undefined}>
    {[-1, 1].map(k => <rect key={k} x={k * 50 - 10} y={-40} width={20} height={80} rx={6} fill={C.bg} stroke={ghost ? C.dim : C.blue} strokeWidth={3.5} />)}
    <rect x={-40} y={-50} width={80} height={100} rx={18} fill={ghost ? 'none' : rgba(C.blue, 0.16)} stroke={ghost ? C.dim : C.blue} strokeWidth={4} />
    <path d="M-16,-30 L0,-50 L16,-30" fill="none" stroke={ghost ? C.dim : C.blue} strokeWidth={4} />
  </g>
);
export const F13: React.FC = () => {
  const {S, e, l} = useP();
  const sh = e('0.80s', 24);
  const D = {x: 960, y: 470}, LS = {x: 600, y: 260}, RS = {x: 1320, y: 260};
  const t1 = S.on('s1') ? clamp01((S.f - S.at('s1')) / (S.at('6.56s') - S.at('s1'))) : 0;
  const tR = S.on('s1') ? clamp01((S.f - S.at('s1')) / (S.at('6.56s') + 10 - S.at('s1'))) : 0;
  const turn = e('6.56s', 18);
  const g0 = S.at('7.76s');
  const gL = S.on('7.76s') ? clamp01((S.f - g0) / 28) : 0, gR = S.on('7.76s') ? clamp01((S.f - g0) / 24) : 0;
  const gTurn = S.on('7.76s', 24) ? S.ease('7.76s', 18, 24) : 0;
  const tl = e('11.12s', 18);
  const part = e('13.52s', 40);
  const RB = {x: 960, y: 620};
  const lp = (a: {x: number; y: number}, t: number) => ({x: lerp(a.x, D.x, t), y: lerp(a.y, D.y, t)});
  const EV = [0.08, 0.21, 0.33, 0.47, 0.58, 0.71, 0.86];
  return (
    <>
      {/* the logbook, shrunk to the corner */}
      <div style={{position: 'absolute', left: lerp(140, 100, sh), top: lerp(350, 120, sh), width: lerp(1640, 400, sh), height: lerp(520, 128, sh), borderRadius: 14, border: `3px solid ${C.slate}`, background: C.panel, opacity: 1 - 0.15 * sh}}>
        <div style={{position: 'absolute', left: 20, top: 14, ...txt(28, 700, C.text), opacity: sh}}>Test 1 · <span style={{color: C.red}}>bug</span></div>
        <div style={{position: 'absolute', left: 20, top: 66, ...txt(28, 700, C.text), opacity: sh}}>Test 2 · <span style={{color: C.teal}}>no bug</span></div>
      </div>
      <Out k="s4">
        <Svg>
          {S.on('s1') ? (
            <g opacity={l('s1', 12)}>
              <line x1={LS.x} y1={LS.y} x2={D.x} y2={D.y} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
              <line x1={RS.x} y1={RS.y} x2={D.x} y2={D.y} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
              <circle cx={D.x} cy={D.y} r={16} fill="none" stroke={C.slate} strokeWidth={3} />
              {/* wheel tracks: run (solid) and replay (dashed) */}
              <path d={`M${RB.x - 50},800 L${RB.x - 50},${RB.y + 40}`} stroke={rgba(C.blue, 0.4)} strokeWidth={5} />
              <path d={`M${RB.x + 50},800 L${RB.x + 50},${RB.y + 40}`} stroke={rgba(C.blue, 0.4)} strokeWidth={5} />
              {part > 0 ? <path d={`M${RB.x - 50},800 Q${RB.x - 50 + 30 * part},${RB.y + 120} ${RB.x - 50 + 26 * part},${RB.y + 40}`} fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="8 8" opacity={part} /> : null}
              {part > 0 ? <path d={`M${RB.x + 50},800 Q${RB.x + 50 + 30 * part},${RB.y + 120} ${RB.x + 50 + 26 * part},${RB.y + 40}`} fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="8 8" opacity={part} /> : null}
              {/* run 1: the left message wins */}
              {t1 < 1 || turn < 1 ? null : null}
              <circle cx={lp(LS, t1).x} cy={lp(LS, t1).y} r={15} fill={C.text} opacity={t1 < 1 ? 1 : 1 - l('6.56s', 10)} />
              <circle cx={lp(RS, tR).x} cy={lp(RS, tR).y} r={15} fill={C.text} opacity={tR < 1 ? 1 : 1 - l('6.56s', 10, 10)} />
              <TopBot x={RB.x - 70 * turn} y={RB.y - 40 * turn} rot={-38 * turn} />
              {S.on('7.76s') ? (
                <g>
                  <circle cx={lp(LS, gL).x} cy={lp(LS, gL).y} r={13} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="5 4" opacity={gL < 1 ? 1 : 0} />
                  <circle cx={lp(RS, gR).x} cy={lp(RS, gR).y} r={13} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="5 4" opacity={gR < 1 ? 1 : 0} />
                  <TopBot x={RB.x + 70 * gTurn} y={RB.y - 40 * gTurn} rot={38 * gTurn} ghost o={l('7.76s', 10)} />
                </g>
              ) : null}
            </g>
          ) : null}
          {tl > 0 ? (
            <g opacity={tl}>
              {[0, 1].map(r => (
                <g key={r}>
                  <line x1={560} y1={870 + r * 60} x2={560 + 1000 * tl} y2={870 + r * 60} stroke={C.line} strokeWidth={3} />
                  {EV.map((v, k) => <line key={k} x1={560 + 1000 * v + (r ? (k % 3) * 5 + 3 : 0)} y1={870 + r * 60 - 16} x2={560 + 1000 * v + (r ? (k % 3) * 5 + 3 : 0)} y2={870 + r * 60 + 16} stroke={r ? C.dim : C.text} strokeWidth={4} opacity={clamp01(tl * 8 - k)} />)}
                </g>
              ))}
            </g>
          ) : null}
        </Svg>
        {S.on('s1') ? <Illus x={100} y={960} at="s1" /> : null}
        <Lab x={1270} y={330} at="7.76s" s={30} c={C.dim} italic>replay: the other message wins</Lab>
        <Lab x={530} y={848} a="r" at="11.12s" s={30} c={C.text} w={700}>run</Lab>
        <Lab x={530} y={908} a="r" at="11.12s" s={30} c={C.dim} w={700}>replay</Lab>
        <Lab x={1200} y={640} at="17.36s" s={34} c={C.text} w={700}>how the world responded</Lab>
      </Out>
      <VBack n={5} at="s4" groups={[['23.20s', ['tR0', 'tR1', 'tR2', 'tR3', 'tR4']]]} fillAt="28.56s" />
    </>
  );
};

// ---------------------------------------------------------------- S4-3 · Where was it, really? the true position out of focus
export const F14: React.FC = () => {
  const {S, e, l} = useP();
  const t = S.f / 30;
  const gps = e('10.08s', 18), loc = e('11.60s', 18), tape = e('14.56s', 24);
  const reach = e('20.88s', 30);
  const driftD = e('20.88s', 50);
  const pass = S.on('22.64s') ? Math.min(1.6, (S.f - S.at('22.64s')) / (S.at('26.72s') - S.at('22.64s'))) : 0;
  const cones = e('22.64s', 20);
  const drone = {x: lerp(lerp(980, 1060, driftD), 1060, pass) + (pass > 0 ? lerp(0, 0, pass) : 0), y: lerp(420, 380, driftD) - 10 * Math.sin(t * 2)};
  const dPath = pass > 0 ? {x: lerp(lerp(drone.x, 860, Math.min(1, pass * 4)), 1020, pass), y: 380 + 20 * Math.sin(pass * 3)} : drone;
  const sub = {x: 1470 + 8 * Math.sin(t * 1.3), y: 470 + 6 * Math.cos(t * 1.7)};
  const craft = {x: 1720 + 6 * Math.cos(t * 1.1), y: 420 + 8 * Math.sin(t * 1.4)};
  const rad = S.on('33.36s') ? Math.min(18, 18 * S.ease('33.36s', 24)) : 0;
  const fxOn = S.on('33.36s') && !S.on('s4');
  const car = {x: 380, y: 760};
  return (
    <>
      <H color={C.red} at="1.16s">6 · ground truth</H>
      <Out k="s4">
        <Svg>
          {S.on('4.08s') ? <circle cx={1330} cy={160} r={16} fill={C.blue} opacity={l('4.08s', 10)} /> : null}
          {S.on('6.40s') ? <circle cx={1330} cy={214} r={14} fill="none" stroke={C.blue} strokeWidth={4} opacity={l('6.40s', 10)} /> : null}
          {S.on('s1') ? (
            <g opacity={l('s1', 12)}>
              <rect x={110} y={600} width={560} height={200} rx={10} fill="#1d2440" stroke={C.slate} strokeWidth={3} />
              <Rover x={car.x} y={car.y} s={0.95} />
              {gps > 0 ? <circle cx={car.x} cy={car.y - 60} r={lerp(220, 150, gps)} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="10 8" opacity={gps * 0.8} /> : null}
              {loc > 0 ? <circle cx={car.x} cy={car.y - 60} r={lerp(150, 95, loc)} fill="none" stroke={C.teal} strokeWidth={4} opacity={loc} /> : null}
              {tape > 0 ? (
                <g>
                  <rect x={128} y={772} width={18} height={18} fill={C.slate} />
                  <line x1={146} y1={781} x2={146 + (car.x - 42 - 146) * tape} y2={781} stroke={C.gold} strokeWidth={6} />
                  {Array.from({length: 12}, (_, k) => <line key={k} x1={150 + k * 16} y1={775} x2={150 + k * 16} y2={787} stroke={C.bg} strokeWidth={2} opacity={k * 16 < (car.x - 46 - 146) * tape ? 1 : 0} />)}
                  {tape >= 1 ? <Tick x={car.x + 140} y={700} s={52} o={l('14.56s', 10, 24)} /> : null}
                </g>
              ) : null}
              {reach > 0 ? <path d={`M${car.x + 60},700 Q760,${640 - 200 * reach} ${lerp(car.x + 60, 900, reach)},${lerp(700, 470, reach)}`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" opacity={1 - cones} /> : null}
            </g>
          ) : null}
          {/* tracking cones */}
          {cones > 0 ? (
            <g opacity={cones}>
              <path d="M820,930 L700,250 L960,250 Z" fill={rgba(C.teal, 0.12)} stroke={rgba(C.teal, 0.5)} strokeWidth={2} />
              <path d="M1260,930 L1080,250 L1340,250 Z" fill={rgba(C.teal, 0.12)} stroke={rgba(C.teal, 0.5)} strokeWidth={2} />
              <rect x={800} y={920} width={40} height={26} rx={5} fill={C.panel2} stroke={C.teal} strokeWidth={3} />
              <rect x={1240} y={920} width={40} height={26} rx={5} fill={C.panel2} stroke={C.teal} strokeWidth={3} />
            </g>
          ) : null}
          {S.on('16.96s') ? <Drone x={dPath.x} y={dPath.y} s={1.1} o={l('16.96s', 10)} /> : null}
          {S.on('17.84s') ? <Sub x={sub.x} y={sub.y} s={0.95} o={l('17.84s', 10)} /> : null}
          {S.on('19.12s') ? <Craft x={craft.x} y={craft.y} s={1} o={l('19.12s', 10)} /> : null}
          {S.on('33.36s') ? <circle cx={1300} cy={680} r={16} fill="none" stroke={C.blue} strokeWidth={4} opacity={l('33.36s', 8)} /> : null}
        </Svg>
        <Lab x={1360} y={142} at="4.08s" s={30} w={700}>what happened</Lab>
        <Lab x={1360} y={196} at="6.40s" s={30} w={700} c={C.dim}>what it reports</Lab>
        {S.on('s1') ? <Illus x={110} y={815} at="s1" /> : null}
        <Lab x={560} y={545} at="10.08s" s={28} c={C.teal} w={700} out="20.88s">GPS</Lab>
        <Lab x={560} y={600} at="11.60s" s={28} c={C.teal} w={700} out="20.88s">localization</Lab>
        <Lab x={150} y={860} at="14.56s" s={28} c={C.gold} w={700}>tape measure</Lab>
        <Lab x={980} y={500} a="c" at="16.96s" s={28} c={C.dim} w={700} out="22.64s">drone</Lab>
        <Lab x={1470} y={530} a="c" at="17.84s" s={28} c={C.dim} w={700}>underwater vehicle</Lab>
        <Lab x={1720} y={500} a="c" at="19.12s" s={28} c={C.dim} w={700}>spacecraft</Lab>
        {S.on('16.96s') ? <Illus x={1580} y={560} at="16.96s" /> : null}
        <Lab x={1020} y={196} a="c" at="26.72s" s={30} c={C.amber} w={700} out="33.36s">blind spot</Lab>
        <Lab x={1300} y={720} a="c" at="33.36s" s={28} c={C.blue} w={700}>its own report</Lab>
        <Lab x={1560} y={720} a="c" at="33.36s" d={6} s={28} c={C.text} w={700}>where it really is</Lab>
        {S.on('33.36s') ? (
          <Fx x={1500} y={620} w={120} h={120} effects={fxOn && rad > 0.01 ? [blur({radius: rad})] : []}>
            <svg width={120} height={120}><circle cx={60} cy={60} r={16} fill={C.blue} /></svg>
          </Fx>
        ) : null}
      </Out>
      <VBack n={6} at="s4" groups={[['39.60s', ['kR0', 'kR1', 'kR2', 'kR3', 'kR4']], ['42.36s', ['aR0', 'aR1', 'aR2', 'aR3']]]} fillAt="44.32s" />
    </>
  );
};

// ---------------------------------------------------------------- S4-4 · Messages that arrive late: the dispatch console, sent against received
const LOG = [
  {s: '09:00:04', r: '09:00:51', k: '13.76s'},
  {s: '09:01:10', r: '', k: '14.96s'},
  {s: '09:02:03', r: '09:02:40', k: '16.92s', bad: true},
  {s: '09:02:04', r: '09:02:40', k: '16.92s', bad: true},
];
export const F15: React.FC = () => {
  const {S, e, l} = useP();
  const t = S.f / 30;
  const sound = S.on('9.92s') ? clamp01((S.f - S.at('9.92s')) / (S.at('13.76s') - S.at('9.92s'))) : 0;
  const scanOn = S.on('14.96s') && !S.on('16.90s');
  const scanOff = S.on('14.96s') ? (S.f - S.at('14.96s')) * 1.6 : 0;
  const s2 = l('s2', 14);
  const link = e('19.60s', 20), planet = e('20.56s', 40), proc = e('24.40s', 16);
  const jit = S.on('24.40s') && !S.on('s3') ? Math.sin(S.f * 1.7) * 8 + Math.sin(S.f * 0.9) * 6 : 0;
  const scale = e('s3', 24);
  const runOff = e('34.56s', 30);
  const SCR = {x: 1240, y: 290, w: 560, h: 340};
  const P0 = {x: 330, y: 700}, P1 = {x: 1230, y: 560};
  const sp = (u: number) => {
    const x = lerp(P0.x, P1.x, u), y = lerp(P0.y, P1.y, u) + Math.sin(u * Math.PI) * 230;
    return {x, y};
  };
  return (
    <>
      <H color={C.red} at="1.04s">7 · communication latency</H>
      <Out k="s4">
        <Svg>
          {S.on('3.36s') ? (
            <g opacity={l('3.36s', 12)}>
              <Bot x={230} y={420} s={0.65} />
              <Bot x={400} y={420} s={0.65} />
              <rect x={110} y={600} width={420} height={200} rx={14} fill={rgba(C.blue, 0.06)} stroke={rgba(C.blue, 0.3)} strokeWidth={2} />
              <Sub x={P0.x} y={P0.y} s={0.8} />
            </g>
          ) : null}
          {/* sound rings bending along the long path */}
          {sound > 0 && sound < 1 ? [0, 1, 2].map(k => {
            const u = clamp01(sound - k * 0.06);
            const q = sp(u);
            return <circle key={k} cx={q.x} cy={q.y} r={14 + k * 12} fill="none" stroke={C.slate} strokeWidth={3} opacity={(1 - k * 0.3) * (1 - s2)} />;
          }) : null}
          {sound > 0 ? <path d={Array.from({length: 41}, (_, k) => { const q = sp((k / 40) * sound); return `${k ? 'L' : 'M'}${q.x},${q.y}`; }).join(' ')} fill="none" stroke={C.slate} strokeWidth={2} strokeDasharray="4 8" opacity={0.6 * (1 - s2)} /> : null}
          {/* console desk */}
          {S.on('6.00s') ? (
            <g opacity={l('6.00s', 12)}>
              <rect x={SCR.x - 30} y={SCR.y - 30} width={SCR.w + 60} height={SCR.h + 60} rx={18} fill={C.panel2} stroke={C.slate} strokeWidth={4} />
              <path d={`M${SCR.x - 60},${SCR.y + SCR.h + 90} L${SCR.x + SCR.w + 60},${SCR.y + SCR.h + 90} L${SCR.x + SCR.w + 20},${SCR.y + SCR.h + 30} L${SCR.x - 20},${SCR.y + SCR.h + 30} Z`} fill={C.panel} stroke={C.slate} strokeWidth={4} />
            </g>
          ) : null}
          {/* space: spacecraft, dish, planet, ground processing */}
          {S.on('s2') ? (
            <g opacity={s2}>
              <Craft x={720} y={300} s={0.9} />
              <path d="M680,890 Q720,830 780,870" fill="none" stroke={C.slate} strokeWidth={4} />
              <line x1={730} y1={860} x2={730} y2={900} stroke={C.slate} strokeWidth={4} />
              <path d="M690,860 Q730,800 770,860" fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={4} />
              {link > 0 ? <line x1={722} y1={340} x2={722} y2={340 + (500 * link)} stroke={C.slate} strokeWidth={3} strokeDasharray="12 10" /> : null}
              {planet > 0 ? <circle cx={lerp(380, 722, planet)} cy={590} r={84} fill="#2a2140" stroke={C.violet} strokeWidth={3} /> : null}
              {proc > 0 ? (
                <g opacity={proc}>
                  <line x1={780} y1={860} x2={940 + jit} y2={860} stroke={C.slate} strokeWidth={3} strokeDasharray="8 8" />
                  <rect x={920 + jit} y={810} width={240} height={100} rx={12} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
                  <line x1={1160 + jit} y1={860} x2={1210} y2={700} stroke={C.slate} strokeWidth={3} strokeDasharray="8 8" />
                </g>
              ) : null}
            </g>
          ) : null}
          {/* delay scale */}
          {scale > 0 ? (
            <g opacity={scale}>
              <line x1={160} y1={985} x2={lerp(160, 1500, scale) + 600 * runOff} y2={985} stroke={C.amber} strokeWidth={6} strokeLinecap="round" />
              <line x1={160} y1={968} x2={160} y2={1002} stroke={C.amber} strokeWidth={5} />
            </g>
          ) : null}
        </Svg>
        {S.on('3.36s') ? <Illus x={110} y={250} at="3.36s" /> : null}
        <Lab x={330} y={760} a="c" at="9.92s" s={26} c={C.dim} out="s2" italic>underwater</Lab>
        {/* the console screen and its log, with scanlines while it waits */}
        {S.on('6.00s') ? (
          <Fx x={SCR.x} y={SCR.y} w={SCR.w} h={SCR.h} effects={scanOn ? [scanlines({amount: 0.35, spacing: 6, thickness: 2, offset: scanOff % 600})] : []} style={{opacity: 1}}>
            <div style={{position: 'absolute', inset: 0, background: '#0c1426', borderRadius: 10, border: `2px solid ${C.line}`, boxSizing: 'border-box'}}>
              <div style={{position: 'absolute', left: 30, top: 16, ...txt(24, 700, C.dim), letterSpacing: 2}}>SENT</div>
              <div style={{position: 'absolute', left: 300, top: 16, ...txt(24, 700, C.dim), letterSpacing: 2}}>RECEIVED</div>
              {LOG.map((r, i) => {
                const on = S.on(r.k);
                const sent = S.on('9.92s', i * 4);
                return (
                  <React.Fragment key={i}>
                    {sent ? <div style={{position: 'absolute', left: 30, top: 66 + i * 54, ...txt(28, 500, C.text, true)}}>{r.s}</div> : null}
                    {on && r.r ? <div style={{position: 'absolute', left: 300, top: 66 + i * 54 + (r.bad ? (i === 3 ? -22 : 0) : 0), ...txt(28, 500, r.bad ? C.red : C.text, true), opacity: S.lin(r.k, 8)}}>{r.bad ? '09:0#:4?' : r.r}</div> : null}
                    {r.r === '' && on ? <div style={{position: 'absolute', left: 300, top: 72 + i * 54, width: 170, height: 32, borderRadius: 6, border: `2px dashed ${C.dim}`}} /> : null}
                  </React.Fragment>
                );
              })}
              {S.on('20.56s', 30) ? <div style={{position: 'absolute', left: 30, top: 282, ...txt(26, 600, C.violet), opacity: S.lin('20.56s', 10, 30)}}>blackout 14:20–14:45 · predicted</div> : null}
            </div>
          </Fx>
        ) : null}
        {S.on('6.00s') ? <Illus x={SCR.x - 30} y={SCR.y + SCR.h + 104} at="6.00s" t="sketch" /> : null}
        <Lab x={SCR.x + SCR.w + 30} y={SCR.y - 82} a="r" at="6.00s" s={28} c={C.slate} w={700}>operator's console</Lab>
        <Lab x={SCR.x + 320} y={SCR.y + SCR.h + 104} at="13.76s" s={26} c={C.amber} w={700} out="s2">late</Lab>
        <Lab x={SCR.x + 420} y={SCR.y + SCR.h + 104} at="16.92s" s={26} c={C.red} w={700} out="s2">garbled</Lab>
        <Lab x={830} y={560} at="20.56s" d={20} s={28} c={C.violet} w={700}>predictable</Lab>
        <Lab x={1040} y={842} a="c" at="24.40s" s={24} c={C.text} w={700}>ground processing</Lab>
        <Lab x={1040} y={770} a="c" at="24.40s" d={10} s={28} c={C.amber} w={700}>unpredictable</Lab>
        <Lab x={160} y={928} at="31.76s" s={28} c={C.amber} w={700}>under a second</Lab>
        <Lab x={1560} y={928} at="34.56s" s={28} c={C.amber} w={700}>indefinitely long</Lab>
      </Out>
      <VBack n={7} at="s4" groups={[['41.84s', ['tR4', 'tR3', 'tR2', 'tR1']]]} fillAt="43.20s" />
    </>
  );
};
