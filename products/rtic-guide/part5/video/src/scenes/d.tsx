// Chapter 6: waiting with a limit (S0601–S0605).
import React from 'react';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {W, ez, lin, lerp, clamp01, Title, Lab, Illus, Cap, Code, Console, Svg, TimeRule, TR, trX} from '../motifs';
import {V, CODE} from '../values';

// ---------------------------------------------------------------- S0601 Race the reply against the clock
/** A glass water clock: level 0..1 of its full mark, a label and the mark's value. */
const WaterClock: React.FC<{x: number; y: number; level: number; label: string; mark: string; empty?: boolean}> = ({x, y, level, label, mark}) => {
  const H = 300, Wd = 150;
  return (
    <g>
      <rect x={x} y={y + H * (1 - level)} width={Wd} height={H * level} fill={rgba('#4a90c8', 0.75)} />
      <rect x={x} y={y} width={Wd} height={H} rx={10} fill="none" stroke={rgba(W.glass, 0.8)} strokeWidth={4} />
      <line x1={x - 14} y1={y} x2={x} y2={y} stroke={W.brass} strokeWidth={3} />
      <text x={x - 20} y={y + 8} textAnchor="end" fill={W.brassL} fontFamily={MONO} fontSize={22} fontWeight={700}>{mark}</text>
      <path d={`M ${x + Wd / 2 - 8} ${y + H} L ${x + Wd / 2 + 8} ${y + H} L ${x + Wd / 2 + 3} ${y + H + 26} L ${x + Wd / 2 - 3} ${y + H + 26} Z`} fill={rgba(W.glass, 0.8)} />
      {level > 0 && level < 1 ? <line x1={x + Wd / 2} y1={y + H + 26} x2={x + Wd / 2} y2={y + H + 66} stroke={rgba('#4a90c8', 0.8)} strokeWidth={3} /> : null}
      <ellipse cx={x + Wd / 2} cy={y + H + 76} rx={90} ry={14} fill={rgba('#4a90c8', 0.25)} stroke={rgba(W.glass, 0.5)} strokeWidth={2} />
      <text x={x + Wd / 2} y={y + H + 130} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>{label}</text>
    </g>
  );
};
export const S0601: React.FC = () => {
  const S = useS();
  const hal = V.select.long[1];          // hal_get(1): 450 ms
  const [lim1, lim2] = V.consts.select_limits;
  const RATE = 6;                         // ms of virtual time per frame
  const t1 = S.on('race') ? Math.min(lim1, (S.f - S.at('race')) * RATE) : 0;          // first race stops at the timeout
  const t2 = S.on('second') ? Math.min(hal, (S.f - S.at('second', 14)) * RATE) : 0;    // second race stops when hal finishes
  const second = S.on('second', 14);
  const refill = ez(S, 'second', 12);
  const halLevel = second ? 1 - Math.max(0, t2) / hal : S.on('second') ? lerp(1 - t1 / hal, 1, refill) : 1 - t1 / hal;
  const delayLevel = second ? 1 - Math.max(0, t2) / lim2 : S.on('second') ? refill : 1 - t1 / lim1;
  const gong1 = S.on('race') && t1 >= lim1;
  const won2 = second && t2 >= hal;
  const strike = gong1 && !S.on('second') ? 1 - clamp01((S.f - S.at('race') - lim1 / RATE) / 10) : 0;
  const lines = ['# model: what the listing prints'];
  const shown = (gong1 ? 1 : 0) + (won2 ? 1 : 0);
  const o = ez(S, 'clocks', 14);
  return (
    <>
      <Title>Race the reply against the clock</Title>
      <Code x={100} y={190} w={1720} s={18} code={CODE.s6_select} hl={[{at: 'race', a: 3, b: 4}]} />
      <Svg>
        <g opacity={o}>
          <WaterClock x={560} y={400} level={halLevel} label="hal_get(1)" mark={`${hal} ms`} />
          <WaterClock x={960} y={400} level={delayLevel} label="delay" mark={`${second || (S.on('second') && refill > 0.5) ? lim2 : lim1} ms`} />
          {/* the gong beside the delay clock */}
          <circle cx={1230} cy={480} r={34} fill={W.brass} stroke={W.brassD} strokeWidth={4} transform={`rotate(${strike * 12 * Math.sin(S.f)} 1230 480)`} />
          {strike > 0 ? [0, 1, 2].map(i => <path key={i} d={`M ${1280 + i * 14} 450 Q ${1294 + i * 14} 480 ${1280 + i * 14} 510`} fill="none" stroke={W.amber} strokeWidth={3} opacity={strike} />) : null}
          <rect x={500} y={880} width={820} height={14} rx={4} fill={W.woodD} />
        </g>
        {S.on('builtin') ? <g opacity={ez(S, 'builtin', 12)}>
          {['delay_until', 'timeout_at'].map((t, i) => <g key={t}><rect x={560 + i * 330} y={900} width={280} height={36} rx={4} fill={W.brass} /><text x={700 + i * 330} y={925} textAnchor="middle" fill="#2a2210" fontFamily={MONO} fontSize={22} fontWeight={800}>{t}</text></g>)}
        </g> : null}
      </Svg>
      {S.on('race') ? <Lab x={560} y={360} s={22} c={W.amber} mono>{`t = ${Math.round(second ? t2 : t1)} ms`}</Lab> : null}
      <Illus x={1400} y={400} o={o} />
      <Console x={1400} y={470} w={420} lines={[...lines, 'timeout', 'hal returned …']} n={shown} s={22} />
      <Cap x={1400} y={640} w={420} s={22} o={o}><span style={{fontFamily: MONO}}>hal_get(n)</span> takes {V.loop[0].hal_ms} ms + n × {V.loop[1].hal_ms - V.loop[0].hal_ms} ms: <span style={{fontFamily: MONO}}>hal_get(1)</span> takes {hal} ms</Cap>
      <Cap x={1400} y={760} w={420} s={22} o={gong1 ? 1 : 0}>{lim1} ms: timeout first</Cap>
      <Cap x={1400} y={830} w={420} s={22} o={won2 ? 1 : 0}>{lim2} ms: hal first</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0602 Measure from the plan, not from now
const R62: TR = {x: 160, y: 0, w: 1560, t0: 0, t1: 4500};
export const S0602: React.FC = () => {
  const S = useS();
  const {work_ms, relative, absolute} = V.drift;
  const up = (i: number) => ez(S, 'now', 14, i * 34);
  const lo = (i: number) => ez(S, 'plan', 14, i * 30);
  const late = ez(S, 'late', 16);
  const Track: React.FC<{y: number; marks: number[]; p: (i: number) => number; c: string; name: string; shade?: number}> = ({y, marks, p, c, name, shade = 0}) => {
    const r = {...R62, y};
    return (
      <g>
        <TimeRule r={r} minor={250} major={1000} />
        <text x={r.x} y={y - 80} fill={c} fontFamily={FONT} fontSize={26} fontWeight={800}>{name}</text>
        {V.drift.absolute.map(v => <line key={v} x1={trX(r, v)} y1={y - 70} x2={trX(r, v)} y2={y} stroke={rgba(W.ink, 0.25)} strokeWidth={1.5} strokeDasharray="4 5" />)}
        {marks.map((m, i) => p(i) > 0 ? (
          <g key={i} opacity={p(i)}>
            {shade > 0 && m % V.consts.period_ms !== 0 ? <g opacity={shade}>
              <rect x={trX(r, Math.floor(m / V.consts.period_ms) * V.consts.period_ms)} y={y - 56} width={trX(r, m) - trX(r, Math.floor(m / V.consts.period_ms) * V.consts.period_ms)} height={52} fill={rgba(W.red, 0.35)} />
              <text x={trX(r, m) + 4} y={y - 62} fill={W.red} fontFamily={MONO} fontSize={20} fontWeight={700}>+{m % V.consts.period_ms}</text>
            </g> : null}
            <line x1={trX(r, m)} y1={y - 60} x2={trX(r, m)} y2={y + 4} stroke={W.amber} strokeWidth={4} />
            <rect x={trX(r, m)} y={y - 30} width={trX(r, m + work_ms) - trX(r, m)} height={22} fill={W.mint} />
            <text x={trX(r, m)} y={y - 104 + 0} textAnchor="middle" fill={W.amber} fontFamily={MONO} fontSize={20} fontWeight={700} opacity={0}>{m}</text>
          </g>
        ) : null)}
      </g>
    );
  };
  return (
    <>
      <Title>Measure from the plan, not from now</Title>
      <Svg>
        <Track y={420} marks={relative} p={up} c={W.red} name={`from now: delay(${V.consts.period_ms}) after each pass`} shade={late} />
        <Track y={700} marks={absolute} p={lo} c={W.green} name={`from the plan: delay_until(previous + ${V.consts.period_ms})`} />
      </Svg>
      <Lab x={160} y={470} s={24} mono c={rgba(W.ink, 0.0)}>{''}</Lab>
      <Lab x={1000} y={496} s={24} mono c={W.red} o={ez(S, 'late', 12, 10)}>{relative.join(', ')} ms</Lab>
      <Lab x={1000} y={776} s={24} mono c={W.green} o={ez(S, 'whole', 12)}>{absolute.join(', ')} ms</Lab>
      <Illus x={1600} y={200} />
      <Cap x={100} y={820} w={560} s={23} o={ez(S, 'now', 12, 120)}><span style={{fontFamily: MONO}}>delay({V.consts.period_ms})</span> after each pass: {relative.join(', ')} ms</Cap>
      <Cap x={680} y={820} w={620} s={23} o={ez(S, 'plan', 12, 100)}><span style={{fontFamily: MONO}}>delay_until(previous + {V.consts.period_ms})</span>: {absolute.join(', ')} ms</Cap>
      <Cap x={1320} y={820} w={500} s={23} o={ez(S, 'now', 12, 20)}><span style={{color: C.dim, fontStyle: 'italic'}}>illustration:</span> {work_ms} ms of work per pass</Cap>
    </>
  );
};

// ---------------------------------------------------------------- the slots (S0603–S0605)
const R63: TR = {x: 160, y: 850, w: 1560, t0: 0, t1: 4500};
const SLOT_TOP = 730, SLOT_H = 90;
const Slots: React.FC<{p?: (i: number) => number; edge?: (i: number) => number}> = ({p = () => 1, edge = () => 1}) => (
  <g>
    {V.loop.map((r, i) => p(i) > 0 ? (
      <g key={i} opacity={p(i)}>
        <rect x={trX(R63, r.instant)} y={SLOT_TOP} width={trX(R63, r.timeout) - trX(R63, r.instant)} height={SLOT_H} fill={rgba(W.steel, 0.14)} stroke={rgba(W.steel, 0.5)} strokeWidth={1.5} />
        <line x1={trX(R63, r.instant)} y1={SLOT_TOP - 10} x2={trX(R63, r.instant)} y2={R63.y} stroke={W.amber} strokeWidth={4} />
        <text x={trX(R63, r.instant)} y={SLOT_TOP - 18} textAnchor="middle" fill={W.amber} fontFamily={MONO} fontSize={22} fontWeight={700}>{r.instant}</text>
        <g opacity={edge(i)}>
          <line x1={trX(R63, r.timeout)} y1={SLOT_TOP - 10} x2={trX(R63, r.timeout)} y2={SLOT_TOP + SLOT_H} stroke={W.red} strokeWidth={4} />
          <text x={trX(R63, r.timeout)} y={SLOT_TOP - 18} textAnchor="middle" fill={W.red} fontFamily={MONO} fontSize={22} fontWeight={700}>{r.timeout}</text>
        </g>
      </g>
    ) : null)}
  </g>
);

// ---------------------------------------------------------------- S0603 The loop
export const S0603: React.FC = () => {
  const S = useS();
  const jump = (i: number) => ez(S, 'fwd', 18, i * 26);
  const now = S.on('fwd') ? V.loop.reduce((v, r, i) => (S.on('fwd', i * 26) ? lerp(i === 0 ? 0 : V.loop[i - 1].instant, r.instant, jump(i)) : v), 0) : 0;
  const add = ez(S, 'add', 20);
  const r0 = V.loop[0];
  return (
    <>
      <Title>The loop</Title>
      <Code x={100} y={180} w={1180} s={18} code={CODE.s6_loop} hl={[{at: 'start', a: 2, b: 2}, {at: 'fwd', a: 4, b: 7}, {at: 'limit', a: 9, b: 9}, {at: 'limit', a: 11, b: 11, until: 'add'}, {at: 'add', a: 9, b: 9}]} />
      <Svg>
        <TimeRule r={R63} minor={250} major={1000} now={S.on('start') ? now : undefined} />
        <Slots p={i => jump(i)} edge={() => ez(S, 'limit', 14)} />
        {V.loop.map((r, i) => S.on('fwd', i * 26) && jump(i) < 1 ? (
          <path key={i} d={`M ${trX(R63, i ? V.loop[i - 1].instant : 0)} ${SLOT_TOP - 50} Q ${(trX(R63, i ? V.loop[i - 1].instant : 0) + trX(R63, r.instant)) / 2} ${SLOT_TOP - 130} ${lerp(trX(R63, i ? V.loop[i - 1].instant : 0), trX(R63, r.instant), jump(i))} ${SLOT_TOP - 50}`} fill="none" stroke={W.amber} strokeWidth={4} />
        ) : null)}
        {add > 0 ? <g>
          <circle cx={trX(R63, r0.instant)} cy={SLOT_TOP + SLOT_H / 2} r={11} fill={W.amber} />
          <rect x={trX(R63, r0.instant)} y={SLOT_TOP + SLOT_H / 2 - 7} width={(trX(R63, r0.timeout) - trX(R63, r0.instant)) * add} height={14} rx={7} fill={rgba(W.ink, 0.6)} />
          <text x={trX(R63, (r0.instant + r0.timeout) / 2)} y={SLOT_TOP - 44} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={20} opacity={add}>instant + {V.consts.window_ms}.millis()</text>
        </g> : null}
      </Svg>
      <Illus x={R63.x} y={R63.y + 62} t="model" />
      <Cap x={1320} y={200} w={500} s={24} o={ez(S, 'add', 12, 10)}>taking the start as 0 ms (<i>model</i>): instants {V.loop.map(r => r.instant).join(', ')} · limits {V.loop.map(r => r.timeout).join(', ')}</Cap>
      <Cap x={1320} y={380} w={500} s={24} o={ez(S, 'add', 12)}>instant: a point in time · duration: a span</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0604 Pause: which pass times out?
export const S0604: React.FC = () => {
  const S = useS();
  const o = ez(S, 'q', 12);
  return (
    <>
      <Title>Pause: which pass times out?</Title>
      <div style={{position: 'absolute', left: 100, top: 220, width: 1340, opacity: o, fontFamily: FONT, fontSize: 44, fontWeight: 700, color: C.text, lineHeight: 1.3}}>
        The device takes {V.loop.map(r => r.hal_ms).join(', ')} ms on passes n = 0, 1, 2. Each pass gets {V.consts.window_ms} ms. Which pass times out?
      </div>
      <Svg><g opacity={o}><TimeRule r={R63} minor={250} major={1000} /><Slots /></g></Svg>
      <Ring x={1640} y={360} r={90} />
    </>
  );
};

// ---------------------------------------------------------------- S0605 Answer: the third
export const S0605: React.FC = () => {
  const S = useS();
  const cues = ['p0', 'p1', 'p2'];
  const grow = (i: number) => ez(S, cues[i], 30);
  const ghost = ez(S, 'p2', 12, 34);
  const next = ez(S, 'next', 14);
  const NEXT = V.loop[V.loop.length - 1].instant + V.consts.period_ms;   // the fourth pass would start here
  return (
    <>
      <Title>Answer: the third</Title>
      <Svg>
        <TimeRule r={R63} minor={250} major={1000} />
        <Slots />
        {V.loop.map((r, i) => {
          const g = grow(i);
          if (g <= 0) return null;
          const end = r.instant + (r.at - r.instant) * g;
          const x0 = trX(R63, r.instant), x1 = trX(R63, end), cy = SLOT_TOP + 26;
          return (
            <g key={i}>
              <rect x={x0} y={cy} width={x1 - x0} height={38} fill={W.mint} />
              {r.result === 'timeout' ? <g opacity={ghost}>
                <rect x={trX(R63, r.timeout)} y={cy} width={trX(R63, r.instant + r.hal_ms) - trX(R63, r.timeout)} height={38} fill="none" stroke={rgba(W.mint, 0.6)} strokeWidth={2} strokeDasharray="5 4" />
                <line x1={trX(R63, r.timeout) + 10} y1={SLOT_TOP + SLOT_H} x2={trX(R63, r.timeout) + 10} y2={SLOT_TOP + SLOT_H + 30} stroke={W.red} strokeWidth={2} />
                <rect x={trX(R63, r.timeout) - 40} y={SLOT_TOP + SLOT_H + 30} width={120} height={34} rx={6} fill={W.red} />
                <text x={trX(R63, r.timeout) + 20} y={SLOT_TOP + SLOT_H + 54} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontSize={20} fontWeight={800}>timeout</text>
              </g> : g >= 1 ? <text x={x1 + 8} y={cy + 30} fill={W.green} fontFamily={FONT} fontSize={32} fontWeight={800}>✓</text> : null}
              {g >= 1 ? <text x={x1} y={SLOT_TOP - 48} textAnchor="middle" fill={r.result === 'ok' ? W.green : W.red} fontFamily={MONO} fontSize={22} fontWeight={700}>{r.at}</text> : null}
            </g>
          );
        })}
        {next > 0 ? <g opacity={next}>
          <line x1={trX(R63, NEXT)} y1={SLOT_TOP - 10} x2={trX(R63, NEXT)} y2={R63.y} stroke={W.amber} strokeWidth={4} />
          <text x={trX(R63, NEXT)} y={SLOT_TOP - 18} textAnchor="middle" fill={W.amber} fontFamily={MONO} fontSize={22} fontWeight={700}>{NEXT}</text>
        </g> : null}
      </Svg>
      <Illus x={R63.x} y={R63.y + 62} t="model" />
      {V.loop.map((r, i) => (
        <div key={i} style={{position: 'absolute', left: 100 + i * 580, top: 260, width: 540, opacity: ez(S, cues[i], 12, 24), fontFamily: MONO, fontSize: 30, fontWeight: 700, color: r.result === 'ok' ? W.green : W.red, padding: '16px 22px', borderRadius: 12, background: C.panel, border: `1.5px solid ${C.line}`}}>
          n = {r.n}: {r.result === 'ok' ? `done at ${r.at} ms` : `timeout at ${r.at} ms`}
        </div>
      ))}
      <Lab x={100} y={360} s={22} c={C.dim} o={ez(S, 'p0', 12, 24)} style={{fontStyle: 'italic'}}>model</Lab>
    </>
  );
};
