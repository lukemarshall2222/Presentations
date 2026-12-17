// Chapter 1, waiting: 2-1 (delay until, and ticks that land nowhere), 2-2 (pause: which one drifts?),
// 3-1 (declare delay, and the admission that climbs the call tree).
import React from 'react';
import {rainFall} from '@remotion/effects/rain-fall';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {duotone} from '@remotion/effects/duotone';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring as Countdown} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, Title, Cap} from '../pat';
import {Defs, Ring, Planet, notchAngle, orb, Tick, Cross, Lbl, DELAY_GRAMMAR, TIMER_DELAY, WAIT_UNTIL, WAIT_UNTIL_BODY, BRASS, clamp01, mix, bell} from '../orrery';

// ---------------------------------------------------------------- 2-1 · ticks that land nowhere
const Tile: React.FC<{at: string; x: number; y: number; ok: boolean; t: string; why?: string}> = ({at, x, y, ok, t, why}) => (
  <In at={at} x={x} y={y} w={400} from="pop">
    <div style={{boxSizing: 'border-box', width: 400, height: 132, borderRadius: 18, padding: '18px 22px', background: rgba(ok ? C.green : C.red, 0.1), border: `2.5px solid ${rgba(ok ? C.green : C.red, 0.75)}`, color: C.text, display: 'flex', alignItems: 'center', gap: 18}}>
      {ok ? <Tick size={54} /> : <Cross size={54} />}
      <div>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>{t}</div>
        {why ? <div style={{fontFamily: FONT, fontSize: 21, fontWeight: 600, color: C.red, marginTop: 4}}>{why}</div> : null}
      </div>
    </div>
  </In>
);

export const S0101: React.FC = () => {
  const S = useS();
  const RX = 1330, RY = 200, RW = 460, RH = 660;
  const col = S.ease('rain', 18);
  const rainO = S.on('rain') ? S.lin('rain', 14, 6) * (1 - S.lin('rain', 60, 150)) : 0;
  const rainT = (S.f - S.at('rain')) / 30;
  const colBody = (
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(180deg,#151a24,#10131a)', border: `2px solid ${C.line}`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.slate}}>clock ticks</div>
      <svg width={RW} height={RH} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={RW / 2} cy={92} r={30} fill="none" stroke={C.slate} strokeWidth={4} />
        <line x1={RW / 2} y1={92} x2={RW / 2} y2={72} stroke={C.slate} strokeWidth={4} strokeLinecap="round" />
        <line x1={RW / 2} y1={92} x2={RW / 2 + 14} y2={100} stroke={C.slate} strokeWidth={4} strokeLinecap="round" />
        <rect x={30} y={RH - 70} width={RW - 60} height={44} rx={10} fill="none" stroke={rgba(C.slate, 0.5)} strokeWidth={2} strokeDasharray="8 8" />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: RH - 62, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>nothing collects them</div>
    </div>
  );
  return (
    <>
      <Title at="code">Waiting for a time</Title>
      <Src x={100} y={200} w={860} s={28} title="the delay statement" lines={DELAY_GRAMMAR} at="code" />
      <Src x={100} y={330} w={860} s={28} title="in task body Timer" lines={TIMER_DELAY} at="code" d={14} />
      <Lbl at="code" d={30} x={100} y={460} c={C.slate} s={24}>an absolute <span style={{fontFamily: MONO}}>Ada.Real_Time.Time</span>, never "wait this long"</Lbl>
      <Tile at="ok" x={100} y={530} ok t="task body" />
      <Tile at="ok" x={540} y={530} ok t="procedure" />
      <Tile at="func" x={100} y={690} ok={false} t="function" why="evaluation order" />
      <Tile at="prot" x={540} y={690} ok={false} t="protected operation" why="blocking while locked" />
      {/* the column at the right, where ticks fall past derives null */}
      {S.on('rain') ? (
        <div style={{position: 'absolute', left: RX, top: RY, width: RW, height: RH, opacity: col, transform: `scaleY(${mix(0.4, 1, col)})`, transformOrigin: '50% 0'}}>
          {rainO > 0.01 ? <Fx w={RW} h={RH} effects={[rainFall({drops: 900, time: Math.max(0.01, rainT), size: 1.4, speed: 1700, opacity: 0.8 * rainO, color: '#c9d3e6', wind: 0} as any)]}>{colBody}</Fx> : colBody}
          <div style={{position: 'absolute', left: 30, right: 30, top: 300, padding: '14px 16px', borderRadius: 12, background: rgba(C.violet, 0.14), border: `2px solid ${rgba(C.violet, 0.7)}`, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet, textAlign: 'center', opacity: S.lin('rain', 14, 30)}}>derives null from NextPeriod</div>
        </div>
      ) : null}
      <Lbl at="rain" d={60} x={RX} y={RY + RH + 16} w={RW} c={C.text} s={26} center>changes <i>when</i>, never <i>what</i></Lbl>
    </>
  );
};

// ---------------------------------------------------------------- 2-2 · pause: which one drifts?
const LX = 520, RXc = 1400, CYr = 470, R = 250, N = 12;
export const S0102: React.FC = () => {
  const S = useS();
  const STEP = 13, LAP = STEP * N;
  const t = S.on('ans') ? S.f - S.at('ans') : 0;
  const right = notchAngle(t, STEP, N, 0.4);
  // the relative one rests a little further behind its notch every step: the lateness adds up
  const lagAng = (tt: number) => (tt / LAP) * 0.42;
  const left = notchAngle(t, STEP, N, 0.4) - lagAng(t);
  const laps = Math.floor(t / LAP);
  const bulgeAmt = S.on('drift') ? clamp01(S.lin('drift', 24)) * (1 - S.lin('settle', 36)) : 0;
  // where the left planet came to rest at its last few notches (behind each notch mark)
  const marks: [number, number][] = [];
  for (let k = 1; k * STEP <= t; k++) marks.push(orb(LX, CYr, R, -Math.PI / 2 + (k * 2 * Math.PI) / N - lagAng(k * STEP)));
  const ringL = (
    <Svg>
      <Defs />
      <Ring cx={LX} cy={CYr} r={R} n={N} />
      {marks.slice(-8).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill={rgba(C.red, 0.75)} />)}
      {/* solid fills: SVG gradients don't survive inside the barrel-distortion canvas */}
      <circle cx={LX} cy={CYr} r={18} fill="#e8b84a" />
      <Planet cx={LX} cy={CYr} r={R} a={left} size={22} solid={S.on('drift') ? '#ff6b6b' : '#6aa9ff'} />
    </Svg>
  );
  const FX = {x: LX - R - 60, y: CYr - 190, w: 2 * R + 120, h: 380};
  return (
    <>
      <Title at="two">Which one drifts?</Title>
      {bulgeAmt > 0.01 ? (
        <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={[barrelDistortion({amount: 0.55 * bulgeAmt})]}>
          <div style={{position: 'absolute', left: -FX.x, top: -FX.y, width: 1920, height: 1080}}>{ringL}</div>
        </Fx>
      ) : ringL}
      <Svg>
        <Defs />
        <Ring cx={RXc} cy={CYr} r={R} n={N} color={S.on('settle') ? C.green : BRASS} />
        <circle cx={RXc} cy={CYr} r={18} fill="url(#sunG)" />
        <Planet cx={RXc} cy={CYr} r={R} a={right} size={22} fill={S.on('settle') ? 'planetG' : 'planetB'} />
      </Svg>
      <In at="two" d={10} x={LX - 260} y={CYr + 130} w={520} from="up">
        <div style={{textAlign: 'center', color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>delay Period;</div>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.red, marginTop: 6}}>relative · not allowed in Ravenscar</div>
        </div>
      </In>
      <In at="two" d={20} x={RXc - 260} y={CYr + 130} w={520} from="up">
        <div style={{textAlign: 'center', color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>delay until Release_Time;</div>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.slate, marginTop: 6}}>absolute</div>
        </div>
      </In>
      <Lbl at="two" d={30} x={760} y={CYr - 220} w={400} c={C.dim} s={22} center>notches 50 ms apart</Lbl>
      <Illus x={100} y={920} at="two" d={30} t="for example" />
      <Countdown x={960} y={CYr + 10} r={64} />
      <Cap at="q" y={790} out="ans">After an hour, which one is still on time?</Cap>
      {S.on('ans') ? (
        <Lbl at="drift" x={LX - 150} y={CYr + 220} w={300} c={C.red} s={30} mono center>+{3 * Math.max(1, laps + 1)} ms</Lbl>
      ) : null}
      <Lbl at="ans" d={10} x={RXc - 200} y={CYr + 220} w={400} c={C.green} s={26} center>on its mark, every lap</Lbl>
      <Cap at="settle" y={860} c={C.text}>Each lap waits from whenever the last one finished, so the lateness adds up.</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 3-1 · the stain that climbs
type NodeDef = {id: string; x: number; y: number; t: string; ex?: boolean; at?: string; d?: number};
const NW = 260, NH = 84;
const NodeBox: React.FC<{n: NodeDef; two: number; lock?: boolean; tag?: boolean}> = ({n, two, lock, tag}) => {
  const body = (
    <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: 'linear-gradient(180deg,#2a3242,#1d2330)', border: `2.5px solid ${rgba(C.blue, 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#e8f0ff'}}>
      {lock ? <svg width={28} height={32} viewBox="0 0 28 32"><rect x={3} y={13} width={22} height={17} rx={3} fill="none" stroke="#e8f0ff" strokeWidth={3} /><path d="M8 13 V9 a6 6 0 0 1 12 0 V13" fill="none" stroke="#e8f0ff" strokeWidth={3} /></svg> : null}
      {n.t}
    </div>
  );
  return (
    <div style={{position: 'absolute', left: n.x, top: n.y, width: NW, height: NH, color: C.text}}>
      {two > 0.01 ? <Fx w={NW} h={NH} effects={[duotone({darkColor: '#262a33', lightColor: '#ffbf5e', threshold: mix(1.0, 0.42, two)})]}>{body}</Fx> : body}
      {tag ? <div style={{position: 'absolute', left: NW + 16, top: 22, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.violet, whiteSpace: 'nowrap', opacity: clamp01(two * 1.5)}}>declare delay</div> : null}
    </div>
  );
};

export const S0103: React.FC = () => {
  const S = useS();
  const nodes: NodeDef[] = [
    {id: 'w', x: 1060, y: 820, t: 'Wait_Until'},
    {id: 'p', x: 1060, y: 630, t: 'Pace', ex: true},
    {id: 's', x: 1060, y: 440, t: 'Step', ex: true},
  ];
  const two = nodes.map((_, i) => (S.on('climb') ? S.ease('climb', 18, i * 22) : 0));
  const PO = {x: 1010, y: 250, w: 360, h: 84};
  const reject = S.lin('prot', 12);
  const hid = {id: 'h', x: 1560, y: 560, t: 'Read_Port'};
  const twoH = S.on('hidden') ? S.ease('hidden', 20, 20) : 0;
  return (
    <>
      <Title at="spec">Saying that you block</Title>
      <Src x={100} y={200} w={860} s={28} title="specification" lines={WAIT_UNTIL} at="spec" hl={[{at: 'spec', a: 3, b: 3, c: C.violet}]} />
      <Src x={100} y={420} w={860} s={24} title="its body" lines={WAIT_UNTIL_BODY} at="spec" d={40} />
      <In at="spec" d={70} x={100} y={700} from="up">
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>or, for a procedure that suspends:</div>
        <div style={{marginTop: 8, display: 'inline-block', padding: '8px 16px', borderRadius: 10, background: '#111318', border: `2px solid ${C.line}`, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet}}>--# declare suspends =&gt; SO;</div>
      </In>
      {/* the call tree */}
      <Svg>
        {S.on('tree') ? (
          <g opacity={S.lin('tree', 12)}>
            <line x1={1190} y1={440 + NH} x2={1190} y2={630} stroke={C.slate} strokeWidth={4} />
            <line x1={1190} y1={630 + NH} x2={1190} y2={820} stroke={C.slate} strokeWidth={4} />
            <text x={1205} y={590} fontFamily={FONT} fontSize={20} fill={C.dim}>calls</text>
            <text x={1205} y={780} fontFamily={FONT} fontSize={20} fill={C.dim}>calls</text>
            <path d={`M${PO.x + PO.w / 2},${PO.y + PO.h} C ${PO.x + PO.w / 2},${380} ${1180},${380} ${1180},${440}`} fill="none" stroke={S.on('prot') ? C.red : C.slate} strokeWidth={4} strokeDasharray="10 9" opacity={0.6 + 0.4 * reject} />
          </g>
        ) : null}
        {S.on('hidden') ? <line x1={1560} y1={560 + NH / 2} x2={1320} y2={440 + NH / 2} stroke={C.slate} strokeWidth={4} opacity={S.lin('hidden', 12)} /> : null}
      </Svg>
      {S.on('tree') ? (
        <div style={{opacity: S.lin('tree', 12)}}>
          {nodes.map((n, i) => <NodeBox key={n.id} n={n} two={i === 0 ? Math.max(two[0], 0) : two[i]} tag={S.on('climb', i * 22)} />)}
          <div style={{position: 'absolute', left: PO.x, top: PO.y, width: PO.w, height: PO.h, borderRadius: 16, background: rgba(C.teal, 0.16), border: `2.5px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.teal}}>protected operation</div>
          <Illus x={1580} y={462} t="for example" />
        </div>
      ) : null}
      <Lbl at="prot" d={8} x={1400} y={272} c={C.red} s={26}>blocking call: rejected</Lbl>
      {S.on('hidden') ? (
        <div style={{opacity: S.lin('hidden', 12)}}>
          <NodeBox n={hid} two={twoH} lock />
          <Lbl at="hidden" x={1560} y={656} c={C.violet} s={22} mono>declare delay (written)</Lbl>
          <Lbl at="hidden" d={24} x={1560} y={692} w={300} c={C.dim} s={22}>body hidden: the annotation is a promise</Lbl>
        </div>
      ) : null}
      <Cap at="climb" d={30} y={960} out="prot" s={28}>Call one that delays, and you delay too: say so, all the way up.</Cap>
    </>
  );
};
void BRASS; void orb;
