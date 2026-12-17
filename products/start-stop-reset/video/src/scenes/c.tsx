// Chapter 2, buttons and catch: 3-1 (three named wires), 3-2 (the catch and the wheel).
import React from 'react';
import {C, FONT, MONO, rgba, useS, Svg, Arrow} from '../kit';
import {Src, Title, ly, panelH} from '../pat';
import {Watch, Lbl, Pill, BTN_X, WHEEL, PIVOT, HOUSING, CLOCK, P, pawlAt, USER_SPEC, TIMER_SPEC, clamp01, bell, smooth} from '../watch';

// ---------------------------------------------------------------- 3-1 · three named wires
const CX1 = 560, CY1 = 650, S1 = 0.92;
const CARD1 = {x: 1040, y: 130, w: 800, s: 15};
export const S0201: React.FC = () => {
  const S = useS();
  const a = S.at('attach');
  const wires = S.lin('names', 24, 4);
  const names = ['StartButton', 'StopButton', 'ResetButton'];
  const privY0 = CARD1.y + ly(CARD1.s, 9), privY1 = CARD1.y + ly(CARD1.s, 31);
  const priv = S.lin('priv', 14);
  return (
    <>
      <Title at="code">Three buttons, three handlers</Title>
      <Svg>
        <Watch cx={CX1} cy={CY1} s={S1} front={0} count={0} glow={{user: S.lin('code', 12) * (1 - S.lin('flag', 10))}}
          wires={wires} numbers={S.lin('attach', 42)} linkSS={S.lin('flag', 30, 4)} linkR={S.lin('reset', 26, 4)} />
      </Svg>
      {names.map((t, i) => {
        const [x, y] = P(CX1, CY1, S1, BTN_X[i] + (i - 1) * 40, -370);
        return <Pill key={t} x={x - 74} y={y - 46} c={C.orange} s={19} o={clamp01(wires * 1.4 - i * 0.15)}>{t}</Pill>;
      })}
      <Src x={CARD1.x} y={CARD1.y} w={CARD1.w} s={CARD1.s} title="package User · long comments wrapped" lines={USER_SPEC} at="code" d={4}
        hl={[
          {at: a, a: 20, b: 20, c: C.gold, until: a + 14},
          {at: a + 14, a: 25, b: 25, c: C.gold, until: a + 28},
          {at: a + 28, a: 30, b: 30, c: C.gold, until: a + 70},
          {at: a + 70, a: 13, b: 13, c: C.gold, until: 'names'},
          {at: 'names', a: 2, b: 8, c: C.orange, until: 'flag'},
          {at: 'flag', a: 17, b: 25, c: C.teal, until: 'reset'},
          {at: 'reset', a: 27, b: 30, c: C.teal, until: 'priv'},
        ]} />
      {/* the private part: a translucent panel over the protected type, which the checker still reads */}
      {priv > 0.01 ? (
        <div style={{position: 'absolute', left: CARD1.x + 6, top: privY0 - 2, width: (CARD1.w - 12) * smooth(priv), height: privY1 - privY0, borderRadius: 8, background: rgba('#30364a', 0.55), border: `2px dashed ${rgba(C.slate, 0.8)}`, color: C.text, overflow: 'hidden'}}>
          <div style={{position: 'absolute', right: 18, top: 26, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.text, whiteSpace: 'nowrap', opacity: clamp01(priv * 2 - 1)}}>private, but read by the checker</div>
        </div>
      ) : null}
      <Lbl at="flag" d={20} x={170} y={1000} c={C.teal} s={24} out="reset">Start and Stop: set the timer's flag, from nothing</Lbl>
      <Lbl at="reset" d={16} x={170} y={1000} c={C.teal} s={24}>Reset: changes the display's state</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- 3-2 · the catch and the wheel
const CX2 = 560, CY2 = 620, S2 = 1.08;
export const S0202: React.FC = () => {
  const S = useS();
  // the catch lifts, holds, and drops once on "up or down"
  const ud = S.f - S.at('updown', 6);
  const catchUp = ud < 0 ? 0 : ud < 12 ? smooth(ud / 12) : ud < 40 ? 1 : ud < 52 ? 1 - smooth((ud - 40) / 12) : 0;
  const pt = (x: number, y: number) => P(CX2, CY2, S2, x, y);
  const [pvx, pvy] = pt(PIVOT.x, PIVOT.y);
  const [wrx, wry] = pt(WHEEL.x + 70, WHEEL.y - 50);
  const [cmx, cmy] = pt(...pawlAt(0, 0.55));
  const [wbx, wby] = pt(WHEEL.x + 40, WHEEL.y + 76);
  const [htx, hty] = pt(HOUSING.x + 260, HOUSING.y);
  const [ckx, cky] = pt(CLOCK.x + 26, CLOCK.y + 18);
  const [wtx, wty] = pt(WHEEL.x - 40, WHEEL.y - 74);
  const hook = S.lin('suspends', 20, 8);
  const [h0x, h0y] = pt(WHEEL.x + 10, WHEEL.y - WHEEL.r);
  const [h1x, h1y] = pt(...pawlAt(0, 0.95));
  return (
    <>
      <Title at="catch">The catch and the wheel</Title>
      <Svg>
        <Watch cx={CX2} cy={CY2} s={S2} front={0} count={0} catchUp={catchUp} clockO={S.lin('lap3', 12)}
          glow={{timer: S.lin('task', 10) * (1 - S.lin('lap', 10))}} />
        {/* the catch's glow */}
        {S.on('catch') ? <circle cx={pvx - 30} cy={pvy + 14} r={70} fill="none" stroke={rgba(C.teal, 0.55 * (1 - S.lin('updown', 10)))} strokeWidth={6} /> : null}
        {/* one lap's annotation, drawn on the mechanism */}
        <Arrow x1={wrx} y1={wry} x2={cmx} y2={cmy} at="lap" d={6} color={C.violet} w={5} bend={-40} />
        <Arrow x1={wbx} y1={wby} x2={htx} y2={hty} at="lap2" d={6} color={C.violet} w={5} bend={-30} />
        {S.on('lap3', 8) ? (
          <g opacity={S.lin('lap3', 12, 8)}>
            <line x1={ckx} y1={cky} x2={wtx} y2={wty} stroke={C.slate} strokeWidth={5} strokeDasharray="12 9" />
            <line x1={wtx - 14} y1={wty - 14} x2={wtx + 14} y2={wty + 14} stroke={C.slate} strokeWidth={7} strokeLinecap="round" />
          </g>
        ) : null}
        {/* one waiter: a hook from the wheel to the catch */}
        {hook > 0.01 ? <path d={`M ${h0x} ${h0y} C ${h0x} ${h0y - 80 * hook}, ${h1x} ${h1y - 90 * hook}, ${h1x} ${h1y}`} fill="none" stroke={C.teal} strokeWidth={6} strokeDasharray={`${420 * hook} 600`} strokeLinecap="round" /> : null}
      </Svg>
      <Pill x={pvx + 30} y={pvy - 60} c={C.teal} s={24} o={S.lin('catch', 12, 6)}>Operate</Pill>
      <Pill x={pvx + 30} y={pvy - 16} c={C.teal} s={20} mono o={S.lin('catch', 12, 30)}>suspendable</Pill>
      <Lbl at="updown" d={6} x={pvx + 30} y={pvy + 40} c={C.dim} s={22} out="task">up: may run · down: waits</Lbl>
      <Pill x={60} y={wby - 120} c={C.blue} s={22} o={S.lin('task', 12, 6)}>TimingLoop</Pill>
      <Lbl at="lap" d={14} x={pvx + 30} y={pvy + 40} c={C.violet} s={22}>Operate: from nothing</Lbl>
      <Lbl at="lap2" d={14} x={htx + 20} y={hty - 56} c={C.violet} s={22}>the display: from itself</Lbl>
      <Lbl at="lap3" d={20} x={240} y={958} c={C.slate} s={24}>null: the clock sets when, not what</Lbl>
      <Lbl at="suspends" d={18} x={h1x + 40} y={h1y - 150} c={C.teal} s={24}>one waiter</Lbl>
      <Src x={1060} y={150} w={780} s={16} title="package Timer" lines={TIMER_SPEC} at="catch" d={4}
        hl={[
          {at: 'catch', a: 2, b: 2, c: C.teal, until: 'updown'},
          {at: 'updown', a: 5, b: 11, c: C.teal, until: 'task'},
          {at: 'task', a: 3, b: 3, c: C.blue, until: 'lap'},
          {at: 'lap', a: 18, b: 18, c: C.violet, until: 'lap2'},
          {at: 'lap2', a: 19, b: 19, c: C.violet, until: 'lap3'},
          {at: 'lap3', a: 20, b: 20, c: C.violet, until: 'suspends'},
          {at: 'suspends', a: 21, b: 21, c: C.teal},
        ]} />
    </>
  );
};
