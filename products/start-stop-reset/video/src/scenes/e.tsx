// Chapter 4, the wiring: 5-1 (the case back: the main program's annotation as wiring), 5-2 (pause: does Reset stop the clock?).
import React from 'react';
import {pattern} from '@remotion/effects/pattern';
import {C, FONT, MONO, rgba, useS, Svg, Ring as Countdown} from '../kit';
import {Fx} from '../fx';
import {Src, Title} from '../pat';
import {Watch, CaseBack, CB, WIRE_PATHS, Lbl, Pill, P, along, MAIN, clamp01, smooth, mix} from '../watch';

const CX = 560, CY = 600, SC = 1.1;
const pt = (x: number, y: number) => P(CX, CY, SC, x, y);
const TERM_LABELS: [keyof typeof CB, string, string, number, number][] = [
  ['start', 'StartButton', C.orange, 24, -50], ['stop', 'StopButton', C.orange, 24, -50], ['reset', 'ResetButton', C.orange, 24, -50],
  ['clock', 'ClockTime', C.slate, 24, -50], ['operate', 'Timer.Operate', C.teal, -70, 26], ['display', 'Display.State', C.teal, -130, 26],
];
const chip = (c: string): React.CSSProperties => ({padding: '2px 8px', borderRadius: 6, background: 'rgba(22,24,29,0.88)', border: `1.5px solid ${c}`});
const TermLabels: React.FC<{o: number}> = ({o}) => (
  <>
    {TERM_LABELS.map(([k, t, c, dx, dy]) => {
      const [x, y] = pt(CB[k][0], CB[k][1]);
      return <div key={k} style={{position: 'absolute', left: x + dx, top: y + dy, opacity: o, fontFamily: MONO, fontSize: 19, fontWeight: 800, color: c, whiteSpace: 'nowrap', ...chip(c)}}>{t}</div>;
    })}
    {(() => { const [x, y] = pt(CB.wheel[0], CB.wheel[1]); return <div style={{position: 'absolute', left: x + 48, top: y - 20, opacity: o, fontFamily: MONO, fontSize: 19, fontWeight: 800, color: C.blue, whiteSpace: 'nowrap', ...chip(C.blue)}}>TimingLoop</div>; })()}
    {(() => { const [x, y] = pt(CB.nullStop[0], CB.nullStop[1]); return <div style={{position: 'absolute', left: x + 22, top: y - 18, opacity: o, fontFamily: MONO, fontSize: 19, fontWeight: 800, color: C.slate, whiteSpace: 'nowrap', ...chip(C.slate)}}>null</div>; })()}
  </>
);

/** Truncate a polyline to fraction u of its length. */
const cut = (pts: [number, number][], u: number): [number, number][] => {
  if (u >= 1) return pts;
  const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  let left = segs.reduce((a, b) => a + b, 0) * clamp01(u);
  const out: [number, number][] = [pts[0]];
  for (let i = 0; i < segs.length && left > 0; i++) {
    const t = Math.min(1, left / segs[i]);
    out.push([mix(pts[i][0], pts[i + 1][0], t), mix(pts[i][1], pts[i + 1][1], t)]);
    left -= segs[i];
  }
  return out;
};

// ---------------------------------------------------------------- 5-1 · the case back
/** The plate area the pattern flows over. */
const PB = {x: 250, y: 400, w: 620, h: 490};
export const S0401: React.FC = () => {
  const S = useS();
  // turn the watch over: the front narrows to nothing, then the back widens
  const t = S.lin('turn', 24, 6);
  const sx = t < 0.5 ? 1 - smooth(t * 2) : smooth((t - 0.5) * 2);
  const back = t >= 0.5;
  const join = S.lin('join', 70, 10);
  const leave = S.on('leave', 6) ? Math.min(S.lin('leave', 12, 6), 1 - S.lin('leave', 14, 80)) : 0;
  const draw = Object.fromEntries(Object.keys(WIRE_PATHS).map((k, i) => [k, k === 'clock' ? clamp01(join * 1.3) : clamp01(join * 1.6 - (k === 'opWheel' ? 0.35 : k === 'wheelDisp' ? 0.6 : 0))]));
  const flowO = S.on('join', 10) ? clamp01(S.lin('join', 16, 10)) * (1 - S.lin('nobody', 16)) * (1 - leave) : 0;
  // the mask: the wires, in the pattern box's own coordinates
  const maskSvg = () => {
    const polys = Object.entries(WIRE_PATHS).filter(([k]) => k !== 'clock').map(([k, pts]) => cut(pts, draw[k]).map(([x, y]) => { const [sx2, sy2] = pt(x, y); return `${(sx2 - PB.x).toFixed(1)},${(sy2 - PB.y).toFixed(1)}`; }).join(' '));
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${PB.w}' height='${PB.h}'>${polys.map(p => `<polyline points='${p}' fill='none' stroke='white' stroke-width='24' stroke-linecap='round' stroke-linejoin='round'/>`).join('')}</svg>`;
    return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
  };
  const shift = (S.f % 40) / 40;
  return (
    <>
      <Title at="turn">The wiring on the back</Title>
      <Svg>
        <g transform={`translate(${CX} ${CY}) scale(${Math.max(0.001, sx)} 1) translate(${-CX} ${-CY})`}>
          {back ? <CaseBack cx={CX} cy={CY} s={SC} draw={draw} endsGreen={S.on('compare', 10) ? 1 : 0} timerO={1 - 0.85 * leave} broken={leave} />
            : <Watch cx={CX} cy={CY} s={SC} front={1} count={0} />}
        </g>
      </Svg>
      {/* each source's influence flowing along its wire */}
      {back && flowO > 0.01 ? (
        <div style={{position: 'absolute', left: PB.x, top: PB.y, width: PB.w, height: PB.h, opacity: 0.75 * flowO, WebkitMaskImage: maskSvg(), maskImage: maskSvg(), WebkitMaskSize: '100% 100%', color: C.text}}>
          <Fx x={0} y={0} w={PB.w} h={PB.h} effects={[pattern({scale: 0.05, offsetU: -shift, gapX: 0, gapY: 0})]}>
            <svg width={PB.w} height={PB.h}><path d={`M ${PB.w * 0.3} ${PB.h * 0.2} L ${PB.w * 0.62} ${PB.h * 0.5} L ${PB.w * 0.3} ${PB.h * 0.8}`} fill="none" stroke="#ffffff" strokeWidth={PB.w * 0.12} strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Fx>
        </div>
      ) : null}
      {back ? <TermLabels o={S.lin('turn', 12, 18)} /> : null}
      <Lbl at="ins" d={10} x={140} y={300} c={C.orange} s={24} out="join">in: the three buttons and the clock</Lbl>
      <Lbl at="ins" d={40} x={140} y={334} c={C.teal} s={24} out="join">in out: the catch and the display</Lbl>
      <Lbl at="compare" d={14} x={140} y={320} c={C.green} s={26} out="leave">every wire matches what was written</Lbl>
      <Lbl at="leave" d={16} x={140} y={320} c={C.red} s={26} out="nobody">no Timer: the picture won't match</Lbl>
      {/* no bodies yet */}
      {['User body', 'Timer body', 'Display body'].map((b, i) => (
        <div key={b} style={{position: 'absolute', left: 210 + i * 220, top: 940, width: 190, height: 64, opacity: S.lin('nobody', 12, 8 + i * 6), borderRadius: 12, border: `3px dashed ${rgba(C.slate, 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.dim}}>{b}</div>
      ))}
      <Lbl at="nobody" d={30} x={880} y={958} c={C.dim} s={24}>not written yet</Lbl>
      <Src x={1040} y={150} w={800} s={17} title="the main program · end-of-line comments omitted" lines={MAIN} at="turn" d={20}
        hl={[
          {at: 'null', a: 24, b: 24, c: C.text, until: 'ins'},
          {at: 'ins', a: 4, b: 9, c: C.orange, until: 'join'},
          {at: 'compare', a: 10, b: 18, c: C.green, until: 'leave'},
          {at: 'leave', a: 14, b: 14, c: C.red, until: 'nobody'},
          {at: 'loop', a: 19, b: 25, c: C.blue},
        ]} />
      <Lbl at="loop" d={10} x={1040} y={850} c={C.blue} s={24} w={800}>no loop here: the program has a task, and the task never ends</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- 5-2 · following a wire
export const S0402: React.FC = () => {
  const S = useS();
  const bead1 = S.on('ans', 10) ? smooth(S.lin('ans', 50, 10)) : -1;
  const chainPath: [number, number][] = [...WIRE_PATHS.start, ...WIRE_PATHS.opWheel.slice(1), CB.wheel, ...WIRE_PATHS.wheelDisp];
  const bead2 = S.on('chain', 30) ? smooth(S.lin('chain', 110, 30)) : -1;
  const [b1x, b1y] = bead1 >= 0 ? pt(...along(WIRE_PATHS.reset, bead1)) : [0, 0];
  const [b2x, b2y] = bead2 >= 0 ? pt(...along(chainPath, bead2)) : [0, 0];
  const lit = {
    display: (bead1 >= 0.98 && !S.on('self')) || bead2 > 0.97 ? 1 : 0,
    operate: bead2 > 0.3 && bead2 < 0.6 ? 1 : 0,
    wheel: bead2 > 0.55 && bead2 < 0.8 ? 1 : 0,
  };
  const [opx, opy] = pt(CB.operate[0], CB.operate[1]);
  return (
    <>
      <Title at="frame">Read the wiring</Title>
      <Svg>
        <CaseBack cx={CX} cy={CY} s={SC} selfLoop={S.lin('self', 20, 10)} litTerm={lit} />
        {bead1 >= 0 && bead1 < 1 ? <circle cx={b1x} cy={b1y} r={13} fill={C.text} stroke={C.orange} strokeWidth={4} /> : null}
        {bead2 >= 0 && bead2 < 1 ? <circle cx={b2x} cy={b2y} r={13} fill={C.text} stroke={C.orange} strokeWidth={4} /> : null}
      </Svg>
      <TermLabels o={1} />
      <Lbl at="q" d={4} x={100} y={200} w={880} c={C.text} s={32}>Does pressing Reset affect whether the clock is running?</Lbl>
      <Countdown x={960} y={880} r={60} />
      <Pill x={opx + 40} y={opy - 120} c={C.green} s={22} mono={false} o={S.lin('ans', 12, 64) * (1 - S.lin('self', 10))}>Reset never touches Operate</Pill>
      <Lbl at="self" d={24} x={opx + 60} y={opy - 132} c={C.teal} s={24} out="chain">the task waits on it</Lbl>
      <Lbl at="chain" d={20} x={100} y={980} c={C.text} s={26}>button → catch → task → display</Lbl>
      <Src x={1040} y={150} w={800} s={17} title="the main program · end-of-line comments omitted" lines={MAIN} at="frame" d={0} static_
        hl={[
          {at: 'frame', a: 10, b: 12, c: C.teal, until: 'ans'},
          {at: 'ans', a: 10, b: 12, c: C.green, until: 'self'},
          {at: 'self', a: 10, b: 10, c: C.teal, until: 'chain'},
          {at: 'chain', a: 13, b: 16, c: C.teal},
        ]} />
    </>
  );
};
