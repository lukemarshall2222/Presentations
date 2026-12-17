// Chapter 5, the bodies: 6-1 (one lap of the escapement), 6-2 (pause: the race), 7-1 (the other two bodies).
import React from 'react';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {vibrance} from '@remotion/effects/vibrance';
import {C, FONT, MONO, rgba, useS, Svg, Ring as Countdown} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, Title, ly} from '../pat';
import {Watch, CaseBack, Lbl, Pill, WHEEL, PIVOT, HOUSING, CLOCK, WIRE, TERM, P, pawlTip, TT_BODY, TIMER_SS, USER_BODY, DISPLAY_BODY, GATE, BTN_X,
  clamp01, bell, smooth, mix} from '../watch';

const STEP = (2 * Math.PI) / 15;

// ---------------------------------------------------------------- 6-1 · one lap of the escapement
const CX1 = 600, CY1 = 670, S1 = 0.92;
/** An enlarged clock dial, inset above the works. */
const DIAL = {x: 200, y: 290, r: 70};
export const S0501: React.FC = () => {
  const S = useS();
  const pt = (x: number, y: number) => P(CX1, CY1, S1, x, y);
  // the catch: up at the start of the lap, dropped as the wheel slips through, pushed back up by the re-arm spring
  const drop = smooth(S.lin('wait', 12, 34));
  const rearm = smooth(S.lin('rearm', 14, 8));
  const catchUp = 1 - drop + rearm;
  const slip = smooth(S.lin('wait', 12, 26)) * STEP * 0.5;
  const tick = smooth(S.lin('delay', 12, 26)) * STEP;
  const count = S.on('add', 8) ? 1 : S.on('zero', 6) ? 0 : '';
  // the dial: the hand reads the clock, a gold mark is set one second ahead, and the hand reaches it on "delay"
  const handA = -Math.PI / 2 + 0.5 + (S.on('clock') ? 0 : 0) + smooth(S.lin('delay', 26, 0)) * (2 * Math.PI / 12);
  const markA = -Math.PI / 2 + 0.5 + 2 * Math.PI / 12;
  const markO = S.lin('clock', 10, 18);
  const driftO = S.lin('drift', 14, 30);
  const [ckx, cky] = pt(CLOCK.x, CLOCK.y);
  return (
    <>
      <Title at="code">One lap of the escapement</Title>
      <Svg>
        <Watch cx={CX1} cy={CY1} s={S1} front={0} count={count} catchUp={clamp01(catchUp)} wheel={slip + tick} clockO={1} hand={handA} spring={S.lin('rearm', 10)} linkSS={1} linkR={1} />
        {/* the dial, enlarged, with a leader to the small clock in the works */}
        <line x1={ckx} y1={cky - 30} x2={DIAL.x} y2={DIAL.y + DIAL.r} stroke={rgba(C.slate, 0.6)} strokeWidth={2} strokeDasharray="5 6" opacity={S.lin('clock', 10)} />
        <g opacity={S.lin('clock', 10)}>
          <circle cx={DIAL.x} cy={DIAL.y} r={DIAL.r} fill="#1d2129" stroke={C.slate} strokeWidth={5} />
          {Array.from({length: 12}, (_, i) => { const a = (i / 12) * 2 * Math.PI; return <line key={i} x1={DIAL.x + 58 * Math.cos(a)} y1={DIAL.y + 58 * Math.sin(a)} x2={DIAL.x + 68 * Math.cos(a)} y2={DIAL.y + 68 * Math.sin(a)} stroke={C.slate} strokeWidth={3} />; })}
          {/* past laps: each mark a hair late */}
          {driftO > 0.01 ? [1, 2, 3].map(k => { const a = markA - k * (2 * Math.PI / 12) + k * 0.05; return <line key={k} x1={DIAL.x + 46 * Math.cos(a)} y1={DIAL.y + 46 * Math.sin(a)} x2={DIAL.x + 72 * Math.cos(a)} y2={DIAL.y + 72 * Math.sin(a)} stroke={rgba(C.gold, 0.7)} strokeWidth={5} opacity={driftO} />; }) : null}
          {markO > 0.01 ? <line x1={DIAL.x + 46 * Math.cos(markA)} y1={DIAL.y + 46 * Math.sin(markA)} x2={DIAL.x + 74 * Math.cos(markA)} y2={DIAL.y + 74 * Math.sin(markA)} stroke={C.gold} strokeWidth={7} opacity={markO} /> : null}
          <line x1={DIAL.x} y1={DIAL.y} x2={DIAL.x + 50 * Math.cos(handA)} y2={DIAL.y + 50 * Math.sin(handA)} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
          <circle cx={DIAL.x} cy={DIAL.y} r={7} fill={C.text} />
        </g>
      </Svg>
      <Lbl at="clock" d={18} x={DIAL.x + DIAL.r + 24} y={DIAL.y - 70} c={C.gold} s={22}>one second ahead</Lbl>
      <Lbl at="drift" d={30} x={DIAL.x + DIAL.r + 24} y={DIAL.y - 34} c={C.dim} s={20} w={520}>each second measured from the clock read: past laps land a little late</Lbl>
      <Src x={1040} y={130} w={780} s={15} title="Timer's body: the two procedures" lines={TIMER_SS} at="code" d={4}
        hl={[{at: 'code', a: 3, b: 3, c: C.teal, until: 'zero'}, {at: 'code', a: 8, b: 8, c: C.teal, until: 'zero'}]} />
      <Src x={1040} y={390} w={780} s={15} title="Timer's task body · comments wrapped" lines={TT_BODY} at="code" d={14}
        hl={[
          {at: 'zero', a: 6, b: 6, c: C.teal, until: 'wait'},
          {at: 'wait', a: 9, b: 9, c: C.teal, until: 'rearm'},
          {at: 'rearm', a: 15, b: 15, c: C.blue, until: 'clock'},
          {at: 'clock', a: 17, b: 18, c: C.slate, until: 'delay'},
          {at: 'delay', a: 19, b: 19, c: C.slate, until: 'add'},
          {at: 'add', a: 21, b: 21, c: C.teal, until: 'simple'},
          {at: 'simple', a: 17, b: 17, c: C.gold, until: 'drift'},
          {at: 'drift', a: 17, b: 18, c: C.slate},
        ]} />
      <Lbl at="simple" d={14} x={1040} y={960} c={C.gold} s={22} w={800} out="drift">a function that reads shared state: only directly in an assignment</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- 6-2 · two signals at once
const CX2 = 640, CY2 = 660, S2 = 1.2;
const SNIP = TT_BODY.slice(6, 15);   // loop … Set_True
const CARD = {x: 1060, y: 150, s: 16, w: 790};
const AB = {w: 300, h: 260};         // the chromatic-aberration box round the catch
export const S0502: React.FC = () => {
  const S = useS();
  const pt = (x: number, y: number) => P(CX2, CY2, S2, x, y);
  const [pvx, pvy] = pt(PIVOT.x, PIVOT.y);
  // the moment both arrive
  const hit = S.f - S.at('ans', 20);
  const split = hit < 0 ? 0 : hit < 30 ? bell(hit / 30) : 0;
  const stopPress = hit < 0 ? 0 : bell(clamp01(hit / 24));
  const springO = 1 - S.lin('fix', 14, 30);
  const gateO = S.lin('fix', 14, 30);
  // the display keeps ticking after the lost press
  const count = 7 + (S.on('ans', 20) ? Math.floor((S.f - S.at('ans', 20)) / 30) : 0);
  const abX = pvx - 200, abY = pvy - 130;
  const local = (x: number, y: number): [number, number] => { const [a, b] = pt(x, y); return [a - abX, b - abY]; };
  const [dx, dy] = local(...pawlTip(0));
  const [ux, uy] = local(...pawlTip(1));
  const [qx, qy] = local(PIVOT.x, PIVOT.y);
  const [stx, sty] = pt(BTN_X[1], -300);
  return (
    <>
      <Title at="here">The race</Title>
      <Svg>
        <Watch cx={CX2} cy={CY2} s={S2} front={0} count={count} catchUp={1} catchO={split > 0.01 ? 0 : 1 - gateO} press={[0, stopPress, 0]}
          spring={springO} linkSS={1} linkR={1} gate={gateO} />
      </Svg>
      {/* both arrive at once: the catch shows a split double image, then resolves to up */}
      {split > 0.01 ? (
        <Fx x={abX} y={abY} w={AB.w} h={AB.h} effects={[chromaticAberration({amount: 22 * split, angle: 90})]}>
          <svg width={AB.w} height={AB.h}>
            <line x1={qx} y1={qy} x2={dx} y2={dy} stroke={C.teal} strokeWidth={14} strokeLinecap="round" opacity={0.85} />
            <line x1={qx} y1={qy} x2={ux} y2={uy} stroke={C.teal} strokeWidth={14} strokeLinecap="round" opacity={0.85} />
            <circle cx={qx} cy={qy} r={13} fill="#0f1115" stroke={C.teal} strokeWidth={5} />
          </svg>
        </Fx>
      ) : null}
      <Lbl at="ans" d={8} x={pvx - 180} y={pvy - 110} c={C.orange} s={20} out="admit">Stop: down</Lbl>
      <Lbl at="ans" d={8} x={pvx - 20} y={pvy + 100} c={C.blue} s={20} out="admit">re-arm: up</Lbl>
      <Pill x={stx - 70} y={sty - 54} c={C.red} s={22} mono={false} o={S.lin('lost', 10)}>press lost</Pill>
      <Src x={CARD.x} y={CARD.y} w={CARD.w} s={CARD.s} title="Timer's task body · comments wrapped" lines={SNIP} at="here" d={4}
        hl={[{at: 'here', a: 3, b: 3, c: C.teal, until: 'ans'}, {at: 'ans', a: 9, b: 9, c: C.blue, until: 'admit'}, {at: 'admit', a: 4, b: 8, c: C.gold}]} />
      {/* "here": the gap between the wait and the re-arm */}
      {S.on('here', 20) ? (
        <div style={{position: 'absolute', left: CARD.x + CARD.w + 6, top: CARD.y + ly(CARD.s, 3) - 4, opacity: S.lin('here', 12, 20) * (1 - S.lin('blind', 10)), color: C.text}}>
          <div style={{width: 6, height: ly(CARD.s, 8) - ly(CARD.s, 3) + 8, background: C.red, borderRadius: 3}} />
          <div style={{position: 'absolute', left: -2, top: -34, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.red}}>here</div>
        </div>
      ) : null}
      <Lbl at="q" d={4} x={CARD.x} y={480} w={CARD.w} c={C.text} s={30} out="ans">What happens if Stop is pressed between those two lines?</Lbl>
      <Countdown x={1450} y={690} r={64} />
      <Lbl at="admit" d={20} x={CARD.x} y={480} w={CARD.w} c={C.gold} s={24} out="fix">Set_False: easy to race, best avoided without further analysis</Lbl>
      {/* the flow check can't see it */}
      {S.on('blind') ? (
        <>
          <Svg><CaseBack cx={200} cy={330} s={0.3} endsGreen={1} o={S.lin('blind', 12) * (1 - S.lin('fix', 10))} /></Svg>
          <Lbl at="blind" d={10} x={70} y={430} w={340} c={C.green} s={22} out="fix">flow is right; timing isn't checked</Lbl>
        </>
      ) : null}
      <Src x={CARD.x} y={480} w={CARD.w} s={17} title="for example, not from the source · annotations omitted" lines={GATE} at="fix" d={20} />
      <Lbl at="fix" d={40} x={300} y={1012} c={C.teal} s={24}>the catch replaced by a gate only the buttons move</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- 7-1 · the count reaches the glass
const CX3 = 560, CY3 = 650, S3 = 0.95;
export const S0503: React.FC = () => {
  const S = useS();
  const pt = (x: number, y: number) => P(CX3, CY3, S3, x, y);
  const inc = S.on('inc', 10), rst = S.on('reset', 10);
  const count = rst ? 0 : inc ? 8 : 7;
  // a pulse runs along the wire on each write
  const pulse = (k: string) => { const u = S.lin(k, 18, 10); return u > 0 && u < 1 ? u : -1; };
  const pu = pulse('inc') >= 0 ? pulse('inc') : pulse('reset');
  const [w0x, wy] = pt(WIRE.x0, WIRE.y);
  const [w1x] = pt(WIRE.x1, WIRE.y);
  const [tmx, tmy] = pt(TERM.x, TERM.y);
  const [hx, hy] = pt(HOUSING.x, HOUSING.y);
  const vib = Math.max(bell(S.lin('inc', 30, 26)), bell(S.lin('reset', 30, 26)));
  // the vibrance box: exactly the inside of the display housing
  const VB = {w: Math.round(HOUSING.w * S3 - 10), h: Math.round(HOUSING.h * S3 - 10)};
  const vbX = Math.round(hx + 5), vbY = Math.round(hy + 5);
  const refine = S.lin('refine', 14, 8) * (1 - S.lin('volatile', 10));
  const CARD3 = {x: 1060, y: 150, s: 15};
  const lineY = (i: number) => CARD3.y + ly(CARD3.s, i) + CARD3.s * 0.75;
  return (
    <>
      <Title at="handlers">The other two bodies</Title>
      {USER_BODY.map((b, i) => (
        <Src key={i} x={100 + i * 300} y={200} w={280} s={14} title={['User: StartClock', 'User: StopClock', 'User: ResetClock'][i]} lines={b} at="handlers" d={i * 8} />
      ))}
      <Svg>
        <Watch cx={CX3} cy={CY3} s={S3} front={0} count={count} digitsFill="#9fd3c8" linkSS={1} linkR={1} termGlow={S.lin('addr', 12)} sleeve={1}
          glow={{user: S.lin('handlers', 10) * (1 - S.lin('code', 10))}} />
        {pu >= 0 ? <circle cx={mix(w0x, w1x, pu)} cy={wy} r={11} fill={C.teal} stroke={C.text} strokeWidth={3} /> : null}
        {/* refined annotation lines mapped to the counter and the wire */}
        {refine > 0.01 ? (
          <g opacity={refine}>
            <line x1={CARD3.x} y1={lineY(8)} x2={hx + HOUSING.w * S3 - 40} y2={hy + 20} stroke={rgba(C.violet, 0.8)} strokeWidth={2.5} strokeDasharray="6 6" />
            <line x1={CARD3.x} y1={lineY(9)} x2={(w0x + w1x) / 2} y2={wy - 12} stroke={rgba(C.violet, 0.8)} strokeWidth={2.5} strokeDasharray="6 6" />
          </g>
        ) : null}
      </Svg>
      {/* the numerals, vivid as the new count arrives */}
      {vib > 0.01 ? (
        <Fx x={vbX} y={vbY} w={VB.w} h={VB.h} effects={[vibrance({amount: vib})]}>
          <svg width={VB.w} height={VB.h}>
            <rect x={0} y={0} width={VB.w} height={VB.h} rx={8} fill="#10221f" />
            <text x={VB.w + 5 - 24 * S3} y={70 * S3 - 5} textAnchor="end" fontFamily={MONO} fontSize={62 * S3} fontWeight={800} fill="#9fd3c8">{count}</text>
          </svg>
        </Fx>
      ) : null}
      <Lbl at="addr" d={8} x={tmx - 60} y={tmy + 30} c={C.slate} s={24}>Port</Lbl>
      <Lbl at="addr" d={16} x={tmx - 150} y={tmy + 64} c={C.dim} s={20} w={300} center>a fixed memory address</Lbl>
      <Src x={CARD3.x} y={CARD3.y} w={700} s={CARD3.s} title="Display's body" lines={DISPLAY_BODY} at="code" d={4}
        hl={[
          {at: 'addr', a: 4, b: 5, c: C.slate, until: 'inc'},
          {at: 'inc', a: 8, b: 15, c: C.teal, until: 'reset'},
          {at: 'reset', a: 17, b: 24, c: C.teal, until: 'refine'},
          {at: 'refine', a: 9, b: 10, c: C.violet, until: 'volatile'},
          {at: 'volatile', a: 4, b: 5, c: C.gold},
        ]} />
      <Lbl at="refine" d={30} x={100} y={970} c={C.violet} s={22} w={880} out="volatile">inside: the counter and the port · outside, the same operations just change State</Lbl>
      <Src x={CARD3.x} y={880} w={460} s={18} title="for example, not from the source" lines={[{t: 'pragma Volatile (Port);'}]} at="volatile" d={14} />
    </>
  );
};
