// Chapter 1, the map: 2-1 (a null body, and the partition annotation it carries), 2-2 (what the map must show).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Src, Title, Cap, ly, geo} from '../pat';
import {Basin, Channel, Field, Parch, Lbl, TagChip, MAIN_SHORT, INK, mix, clamp01, KIND} from '../valley';

/** The main program's own thread: a small slate figure. walk 0..1 moves the legs. */
export const Figure: React.FC<{x: number; y: number; s?: number; c?: string; walk?: number; o?: number}> = ({x, y, s = 1, c = C.slate, walk = 0, o = 1}) => {
  const sw = Math.sin(walk * Math.PI * 2) * 12 * s;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={-62} r={13} fill="none" stroke={c} strokeWidth={4} />
      <line x1={0} y1={-49} x2={0} y2={-16} stroke={c} strokeWidth={4} strokeLinecap="round" />
      <line x1={0} y1={-40} x2={-15} y2={-24} stroke={c} strokeWidth={4} strokeLinecap="round" />
      <line x1={0} y1={-40} x2={15} y2={-24} stroke={c} strokeWidth={4} strokeLinecap="round" />
      <line x1={0} y1={-16} x2={-10 + sw / s} y2={10} stroke={c} strokeWidth={4} strokeLinecap="round" />
      <line x1={0} y1={-16} x2={10 - sw / s} y2={10} stroke={c} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

// ---------------------------------------------------------------- 2-1 · a null body
const CX = 100, CY = 200, CW = 600, CS = 26;
const lineY = (i: number) => CY + ly(CS, i, true);
export const S0101: React.FC = () => {
  const S = useS();
  const g = geo(CS, true);
  const field = S.ease('names', 30, 14);
  const chan = S.ease('names', 24, 2);
  const lift = S.ease('job', 26, 4);
  const hl = [
    {at: 'null', a: 11, b: 11, c: C.slate, until: 'names'},
    {at: 'names', a: 1, b: 1, c: C.blue, until: 'job'},
    {at: 'job', a: 4, b: 5, c: C.violet, until: 'two'},
  ];
  // the two derives side by side
  const two = S.on('two');
  return (
    <>
      <Title at="code">The main program</Title>
      <Src x={CX} y={CY} w={CW} s={CS} title="the main program" lines={MAIN_SHORT} at="code" hl={hl}>
        {two ? <div style={{position: 'absolute', left: 0, top: g.th + g.pt + 4 * g.lh, width: '100%', height: g.lh, background: rgba(C.violet, 0.16 * S.lin('two', 8)), color: C.text}} /> : null}
        {two ? <div style={{position: 'absolute', left: 0, top: g.th + g.pt + 6 * g.lh, width: '100%', height: g.lh, background: rgba(C.slate, 0.2 * S.lin('two', 8, 6)), color: C.text}} /> : null}
      </Src>
      <Lbl at="two" d={4} x={CX + CW + 18} y={lineY(4) + 4} c={C.violet} s={23}>← whole program</Lbl>
      <Lbl at="two" d={14} x={CX + CW + 18} y={lineY(6) + 4} c={C.slate} s={23}>← main program alone</Lbl>
      <Svg>
        {/* the channel from `with P;` down into the valley */}
        <Channel pts={[[CX + CW - 10, lineY(0) + 20], [975, 300], [975, 600], [1130, 700]]} draw={chan} w={10} o={S.on('names') ? 1 : 0} />
        <Field x={1000} y={620} w={760} h={300} kind="task" label="P's task" draw={field} o={field} />
        <Basin x={1380} y={780} rx={90} ry={34} o={field} label="P.State" />
        <Figure x={1500} y={520} o={S.lin('null', 12)} />
      </Svg>
      <Lbl at="null" d={8} x={1340} y={400} c={C.slate} s={22}>the main program's own thread: idle</Lbl>
      {S.on('job') ? (
        <div style={{position: 'absolute', left: mix(CX + 40, 1000, lift), top: mix(lineY(3), 230, lift), opacity: clamp01(lift * 2), color: C.text}}>
          <Parch x={0} y={0} w={760} title="the whole program's map" s={24}
            lines={[{t: '--# global in out P.State;'}, {t: '--# derives P.State from P.State;'}]} />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- 2-2 · what the map must show
const Icon: React.FC<{kind: 'task' | 'handler' | 'main'; t: string; at: string}> = ({kind, t, at}) => {
  const S = useS();
  if (!S.on(at)) return <div style={{width: 470}} />;
  const o = S.lin(at, 10), c = KIND[kind];
  return (
    <div style={{width: 470, opacity: o, display: 'flex', alignItems: 'center', gap: 16, color: C.text}}>
      <svg width={84} height={70}>
        {kind === 'task' ? <><rect x={4} y={10} width={76} height={52} rx={10} fill={rgba(c, 0.15)} stroke={c} strokeWidth={3} />{[24, 36, 48].map(y => <line key={y} x1={14} y1={y} x2={70} y2={y} stroke={rgba(c, 0.5)} strokeWidth={2} />)}</> : null}
        {kind === 'handler' ? <><circle cx={42} cy={40} r={22} fill={rgba(c, 0.2)} stroke={c} strokeWidth={3} />{[0, 1, 2].map(i => <path key={i} d={`M${30 + i * 12},${28} q4,-10 0,-20`} fill="none" stroke={c} strokeWidth={3} />)}</> : null}
        {kind === 'main' ? <g transform="translate(42 60) scale(0.75)"><circle cx={0} cy={-62} r={13} fill="none" stroke={c} strokeWidth={5} /><line x1={0} y1={-49} x2={0} y2={-16} stroke={c} strokeWidth={5} /><line x1={0} y1={-16} x2={-10} y2={10} stroke={c} strokeWidth={5} /><line x1={0} y1={-16} x2={10} y2={10} stroke={c} strokeWidth={5} /></g> : null}
      </svg>
      <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 700, color: '#2b2416', lineHeight: 1.2}}>{t}</div>
    </div>
  );
};

export const S0102: React.FC = () => {
  const S = useS();
  const grow = S.ease('map', 24);
  const out = S.ease('loop', 30, 6);    // the fields fade to outlines
  const walking = S.on('loop') ? S.f - S.at('loop', 20) : -1;
  const LX = 1000, LY = 820, LR = 230;
  const t = walking > 0 ? walking / 70 : 0;
  const fx = LX + LR * Math.cos(t * Math.PI * 2 - Math.PI / 2), fy = LY + LR * 0.32 * Math.sin(t * Math.PI * 2 - Math.PI / 2);
  const streamO = S.lin('streams', 14);
  return (
    <>
      <Title at="map">What the map must show</Title>
      {/* the map, full width */}
      <div style={{position: 'absolute', left: mix(1000, 100, grow), top: 190, width: mix(760, 1720, grow), opacity: Math.min(1, 0.4 + grow), color: C.text}}>
        <Parch x={0} y={0} w={mix(760, 1720, grow)} title="the whole program's map: it must mention" lines={[]}>
          <div style={{display: 'flex', gap: 60, marginTop: 6, color: C.text}}>
            <Icon kind="task" t="every task's globals" at="tasks" />
            <Icon kind="handler" t="every interrupt handler's globals" at="handlers" />
            <Icon kind="main" t="the main program's own globals" at="env" />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 14, minHeight: 40, opacity: streamO, color: C.text}}>
            <span style={{fontFamily: FONT, fontSize: 23, fontWeight: 700, color: '#2b2416'}}>and each interrupt source, by its name:</span>
            <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 800, color: '#b35a26'}}>FirstFloorFire</span>
            <span style={{fontFamily: FONT, fontSize: 20, fontWeight: 600, color: '#7d6a45'}}>(or the object's own name)</span>
          </div>
        </Parch>
      </div>
      {/* the priority tag pinned to the map's corner */}
      <In at="prio" x={1420} y={112} from="pop"><div style={{transform: 'rotate(3deg)', color: C.text, background: C.bg, borderRadius: 8, display: 'inline-block', whiteSpace: 'nowrap'}}><TagChip c={C.gold} mono s={24}>pragma Priority (10);</TagChip></div></In>
      <Svg>
        {/* a small valley under the map: two task fields and a spring at the edge */}
        <g opacity={1 - out * 0.85}>
          <Field x={360} y={640} w={440} h={260} kind="task" o={S.lin('tasks', 12)} />
          <Field x={1200} y={640} w={440} h={260} kind="task" o={S.lin('tasks', 12, 6)} />
          <Basin x={580} y={770} rx={60} ry={24} o={S.lin('tasks', 12)} />
          <Basin x={1420} y={770} rx={60} ry={24} o={S.lin('tasks', 12, 6)} />
        </g>
        {out > 0.01 ? <g opacity={out}><Field x={360} y={640} w={440} h={260} outline /><Field x={1200} y={640} w={440} h={260} outline /></g> : null}
        {/* the spring: an interrupt source */}
        <g opacity={S.lin('handlers', 12) * (1 - out * 0.8)}>
          <circle cx={170} cy={760} r={34} fill={rgba(C.orange, 0.22)} stroke={C.orange} strokeWidth={4} />
          {[0, 1, 2].map(i => <path key={i} d={`M${156 + i * 14},${746} q6,-14 0,-28`} fill="none" stroke={C.orange} strokeWidth={3} />)}
          <Channel pts={[[204, 760], [280, 760], [360, 770]]} w={8} />
        </g>
        {streamO > 0.01 ? <path d="M170,720 C190,560 320,470 520,430" fill="none" stroke={C.orange} strokeWidth={3} strokeDasharray="6 8" opacity={streamO * (1 - out * 0.8)} /> : null}
        {/* the main program at the head: idle, then walking a closed loop when there are no tasks */}
        {out > 0.01 ? <ellipse cx={LX} cy={LY} rx={LR} ry={LR * 0.32} fill="none" stroke={rgba(C.slate, 0.8)} strokeWidth={4} strokeDasharray="10 10" opacity={out} /> : null}
        <Figure x={walking > 0 ? fx : 1000} y={walking > 0 ? fy : 600} walk={walking > 0 ? walking / 14 : 0} o={S.lin('env', 12)} />
      </Svg>
      <Lbl at="streams" d={6} x={110} y={830} c={C.orange} s={22} out="loop">an interrupt source</Lbl>
      <Cap at="loop" d={24} y={960} s={30} c={C.text}>No tasks at all? Then the main program itself must loop, forever.</Cap>
    </>
  );
};
