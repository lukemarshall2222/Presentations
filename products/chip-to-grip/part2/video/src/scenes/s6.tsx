// Scenes for section 6: Outro (S6-1, S6-2)
import React from 'react';
import {outline} from '@remotion/effects/outline';
import {C, FONT, MONO, rgba, useS, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {AMB, BLU, LIL, RED, GRN, BODY, DIM, TXT, INK, OIL, SLATE, lerp, clamp01, mix, fin, fez, fout, Lbl, Loop, Icon, P, poly, Tx, HBridge, hbPts, Spring, Figure, arm, txt} from '../motifs';

const rad = (a: number) => (a * Math.PI) / 180;

// ---------------------------------------------------------------- S6-1
const COLX = [200, 770, 1340], COLW = 380, ROW0 = 360;
/** One callback row in a column: a small drawing at the left, a label at the right. */
const Row: React.FC<{col: number; row: number; at: string; t: string; c: string; children: (cx: number, cy: number) => React.ReactNode}> = ({col, row, at, t, c, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const x = COLX[col], y = ROW0 + 30 + row * 105;
  return (
    <g opacity={fin(S, at, 10)} transform={`translate(0,${(1 - S.ease(at, 12)) * 16})`}>
      {children(x + 80, y + 50)}
      <text x={x + 170} y={y + 62} fill={c} fontFamily={FONT} fontWeight={700} fontSize={30}>{t}</text>
    </g>
  );
};
export const F23: React.FC = () => {
  const S = useS();
  const show = [S.sp('0.92s'), S.sp('0.92s', 4), S.sp('0.92s', 8)].map(v => (S.on('0.92s') ? v : 0));
  const two = fez(S, '2.32s', 12);
  const cols = fez(S, '3.04s', 16);
  const once = (k: string, dur = 20) => (S.on(k) ? S.ease(k, dur, 4) : 0);
  const bannerA = fin(S, '30.08s', 12), bannerB = fin(S, '32.96s', 12);
  return (
    <>
      <Loop x={200} y={200} bw={COLW} bh={96} gap={190} show={show} noCaps glow={[0.7 * two, 0, 0.7 * two]} s={40} />
      <Svg>
        {cols > 0 ? COLX.map((x, i) => (
          <rect key={i} x={x} y={ROW0} width={COLW} height={(840 - ROW0) * cols} rx={18} fill={rgba([AMB, BLU, LIL][i], 0.05)} stroke={rgba([AMB, BLU, LIL][i], 0.4)} strokeWidth={2.5} />
        )) : null}
        {cols > 0 ? <Tx x={COLX[1] + COLW / 2} y={ROW0 - 14} s={24} w={600} c={DIM} a="middle" o={cols}>in between</Tx> : null}
        {/* sensors */}
        {S.on('5.84s') ? <path d={poly(Array.from({length: 40}, (_, k) => [COLX[0] + 30 + k * 6 * S.ease('5.84s', 20), ROW0 + 36 - 10 * Math.sin(k / 3)] as P))} fill="none" stroke={AMB} strokeWidth={3} /> : null}
        {S.on('5.84s') ? <Tx x={COLX[0] + 280} y={ROW0 + 46} s={24} w={600} c={AMB} o={fin(S, '5.84s')}>voltage</Tx> : null}
        <Row col={0} row={0.5} at="8.32s" t="resistance" c={AMB}>{(x, y) => <g><rect x={x - 54} y={y - 26} width={108} height={52} rx={26} fill="#2a2420" stroke={BODY} strokeWidth={2} /><path d={`M${x - 40},${y} l10,-14 l10,28 l10,-28 l10,28 l10,-28 l10,28 l10,-14`} fill="none" stroke={OIL} strokeWidth={3} />{[-30, 0, 30].map(d => <line key={d} x1={x + d} y1={y - 60} x2={x + d + 8} y2={y - 32} stroke={OIL} strokeWidth={3} />)}</g>}</Row>
        <Row col={0} row={1.5} at="9.28s" t="capacitance" c={AMB}>{(x, y) => <g><rect x={x - 40} y={y - 36} width={8} height={72} fill={BODY} /><rect x={x} y={y - 36} width={8} height={72} fill={BODY} /><Spring x1={x + 8} y1={y} x2={x + 60} y2={y} n={4} r={9} /></g>}</Row>
        <Row col={0} row={2.5} at="10.40s" t="inductance" c={AMB}>{(x, y) => <g>{Array.from({length: 5}, (_, k) => <ellipse key={k} cx={x - 40 + k * 14} cy={y} rx={7} ry={28} fill="none" stroke={OIL} strokeWidth={3} />)}<rect x={x + 34} y={y - 26} width={30} height={52} rx={4} fill="#6b7280" /></g>}</Row>
        {/* actuators */}
        <Row col={2} row={0.3} at="14.68s" t="motors spin" c={LIL}>{(x, y) => <g><rect x={x - 64} y={y - 30} width={20} height={60} fill="#3a2f33" stroke={BODY} strokeWidth={2} /><rect x={x + 44} y={y - 30} width={20} height={60} fill="#2d3340" stroke={BODY} strokeWidth={2} /><g transform={`translate(${x},${y}) rotate(${360 * once('14.68s', 24)})`}><rect x={-28} y={-10} width={56} height={20} fill="none" stroke={BLU} strokeWidth={4} /></g></g>}</Row>
        <Row col={2} row={1.3} at="15.68s" t="steppers click" c={LIL}>{(x, y) => <g>{[0, 90, 180, 270].map(a => <rect key={a} x={x + 34 * Math.cos(rad(a)) - 8} y={y + 34 * Math.sin(rad(a)) - 8} width={16} height={16} rx={3} fill={a === (S.on('15.68s', 10) ? 0 : 270) ? LIL : rgba(LIL, 0.25)} stroke={LIL} strokeWidth={2} />)}<g transform={`translate(${x},${y}) rotate(${S.on('15.68s', 10) ? 0 : -90})`}><line x1={-16} y1={0} x2={20} y2={0} stroke={RED} strokeWidth={5} strokeLinecap="round" /></g></g>}</Row>
        <Row col={2} row={2.3} at="16.76s" t="pistons push" c={LIL}>{(x, y) => <g><rect x={x - 66} y={y - 20} width={80} height={40} rx={4} fill="none" stroke={BODY} strokeWidth={2.5} /><rect x={x - 64} y={y - 18} width={40 + 30 * once('16.76s', 14)} height={36} fill={OIL} opacity={0.7} /><rect x={x - 24 + 30 * once('16.76s', 14)} y={y - 6} width={70} height={12} rx={3} fill="#4a5060" stroke={BODY} strokeWidth={2} /></g>}</Row>
        <Row col={2} row={3.3} at="18.08s" t="servos hold" c={LIL}>{(x, y) => { const k = S.on('18.08s') ? Math.sin(Math.PI * clamp01(S.lin('18.08s', 26, 4))) : 0; return <g><rect x={x - 50} y={y - 16} width={100} height={46} rx={8} fill={rgba(LIL, 0.2)} stroke={LIL} strokeWidth={2.5} /><g transform={`translate(${x + 26},${y - 16}) rotate(${22 * k})`}><rect x={-7} y={-46} width={14} height={50} rx={7} fill={rgba(LIL, 0.4)} stroke={LIL} strokeWidth={2} /></g>{k > 0.05 ? <circle cx={x + 64} cy={y - 50} r={8} fill={BODY} opacity={k} /> : null}</g>; }}</Row>
        {/* in between */}
        <Row col={1} row={0.3} at="20.80s" t="voltages" c={BLU}>{(x, y) => <g>{[{h: 60, c: GRN}, {h: 28, c: BLU}, {h: 20, c: AMB}].map((b, i) => <rect key={i} x={x - 50 + i * 36} y={y + 30 - b.h} width={24} height={b.h} rx={3} fill={rgba(b.c, 0.6)} />)}</g>}</Row>
        <Row col={1} row={1.3} at="22.88s" t="H-bridge: direction" c={BLU}>{(x, y) => <HBridge x={x - 50} y={y - 46} s={0.18} sw={[1, 0, 0, 1]} labels={false} dots={[{pts: hbPts.diagA, t: (S.f / 26) % 1, c: AMB, n: 6}]} />}</Row>
        <Row col={1} row={2.3} at="24.72s" t="PWM: speed" c={BLU}>{(x, y) => { const m = once('24.72s', 16); return <g>{[0, 1, 2, 3].map(k => <rect key={k} x={x - 64 + k * 32} y={y + 30 - lerp(56, 28, m)} width={lerp(16, 32, m)} height={lerp(56, 28, m)} fill={rgba(BLU, 0.35)} stroke={BLU} strokeWidth={1.5} />)}</g>; }}</Row>
        <Row col={1} row={3.3} at="26.96s" t="amplifiers" c={BLU}>{(x, y) => <g><path d={`M${x - 30},${y - 30} L${x + 20},${y} L${x - 30},${y + 30} Z`} fill={rgba(BLU, 0.2)} stroke={BLU} strokeWidth={3} /><path d={`M${x - 74},${y} q6,-4 12,0 t12,0`} fill="none" stroke={AMB} strokeWidth={2} /><path d={`M${x + 26},${y} q8,-26 16,0 t16,0`} fill="none" stroke={AMB} strokeWidth={3} /></g>}</Row>
      </Svg>
      {/* the takeaway */}
      {bannerA > 0 ? (
        <div style={{position: 'absolute', left: 200, top: 868, width: 1520, height: 110, borderRadius: 20, background: rgba(GRN, 0.14), border: `3px solid ${GRN}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, opacity: bannerA}}>
          <span style={{...txt(38, 800, GRN)}}>Sensors turn the world into voltages,</span>
          <span style={{...txt(38, 800, GRN), opacity: bannerB}}>and actuators turn them back into motion.</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-2 (outline)
export const F24: React.FC = () => {
  const S = useS();
  const SH: P = [1000, 300];
  const A = arm(SH, 120, 165, {k: 0, side: -1});
  const FX = {x: 260, y: 180, w: 900, h: 640};
  const inO = fin(S, 0, 10);
  const fxOn = S.on('0.72s');
  const ow = fxOn ? clamp01(S.lin('0.72s', 10)) : 0;
  const fillC = mix('#4a4f59', '#1b1e25', ow);
  const sens = fez(S, '2.08s', 12), mot = fez(S, '2.80s', 12), robot = fez(S, '2.80s', 20, 6);
  const loopShow = [S.sp('4.16s'), S.sp('4.16s', 3), S.sp('4.16s', 6)].map(v => (S.on('4.16s') ? v : 0));
  return (
    <>
      <div style={{opacity: inO}}>
        <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={fxOn ? [outline({width: 5, color: '#ebe7e0', opacity: Math.max(0, Math.min(1, ow)), edgeSimplification: 0, outlineOnly: false})] : []}>
          <svg width={FX.w} height={FX.h} style={{position: 'absolute', left: 0, top: 0}}>
            <g transform={`translate(${-FX.x},${-FX.y})`}>
              <Figure d={A.d} c={fillC} solid />
            </g>
          </svg>
        </Fx>
      </div>
      <Svg>
        <defs>
          <clipPath id="tipclip"><circle cx={A.tip[0]} cy={A.tip[1]} r={130} /></clipPath>
          <clipPath id="armclip"><path d={`M${A.sh[0] - 90},${A.sh[1] - 90} L${A.sh[0] + 90},${A.sh[1] - 40} L${A.el[0] + 70},${A.el[1] + 20} L${A.el[0] - 60},${A.el[1] - 20} Z`} /></clipPath>
        </defs>
        {sens > 0 ? <g clipPath="url(#tipclip)" opacity={sens}><Figure d={A.d} c={AMB} sw={4} fill="#181a20" /></g> : null}
        {mot > 0 ? <g clipPath="url(#armclip)" opacity={mot}><Figure d={A.d} c={LIL} sw={4} fill="#181a20" /></g> : null}
        {robot > 0 ? (
          <g opacity={robot}>
            <line x1={A.sh[0]} y1={A.sh[1]} x2={lerp(A.sh[0], A.el[0], robot)} y2={lerp(A.sh[1], A.el[1], robot)} stroke={BLU} strokeWidth={10} strokeLinecap="round" opacity={0.85} />
            <line x1={A.el[0]} y1={A.el[1]} x2={lerp(A.el[0], A.wr[0], robot)} y2={lerp(A.el[1], A.wr[1], robot)} stroke={BLU} strokeWidth={10} strokeLinecap="round" opacity={0.85} />
            {[A.sh, A.el, A.wr].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill={INK} stroke={BLU} strokeWidth={5} />)}
            <g transform={`translate(${A.wr[0]},${A.wr[1]}) rotate(165)`}><line x1={0} y1={0} x2={60} y2={0} stroke={BLU} strokeWidth={8} /><path d="M60,-26 V26 M60,-26 H120 M60,26 H120" fill="none" stroke={BLU} strokeWidth={7} strokeLinecap="round" /></g>
          </g>
        ) : null}
        {sens > 0 ? <Tx x={A.tip[0] - 20} y={A.tip[1] + 90} s={30} w={700} c={AMB} a="middle" o={sens}>sensor</Tx> : null}
        {mot > 0 ? <Tx x={A.sh[0] - 150} y={A.sh[1] + 60} s={30} w={700} c={LIL} a="end" o={mot}>motor</Tx> : null}
      </Svg>
      <Loop x={290} y={860} bw={220} bh={74} gap={90} show={loopShow} noCaps s={28} />
      {S.on('4.92s') ? (
        <div style={{position: 'absolute', left: 1180, top: 380, opacity: fin(S, '4.92s', 12), transform: `translateX(${(1 - S.sp('4.92s')) * 30}px)`}}>
          <div style={{...txt(112, 800, TXT), lineHeight: 1.02}}>Senses and<br />Muscles</div>
        </div>
      ) : null}
      <Illus x={100} y={970} at={0} />
    </>
  );
};
