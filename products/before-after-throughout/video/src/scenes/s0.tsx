// Scenes for section 0: Cold open (S0-1 the vitrine, S0-2 the audio-guide keypad)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, Chip, Svg} from '../kit';
import {CodeCard} from '../creusot';
import {Illus} from '../fx';
import {ProverBox, Vitrine, Plaque, Keypad, STOPS, txt, lerp, ly, cx, bell, Lab} from '../motifs';

export const LOOP_ADD = [
  {t: '#[ensures(result == n)]', m: 'k' as const},
  {t: 'fn loop_add(n: u64) -> u64 {', m: 'c' as const},
  {t: '    let mut total = 0;', m: 'c' as const},
  {t: '    while total < n {', m: 'c' as const},
  {t: '        total += 1;', m: 'c' as const},
  {t: '    }', m: 'c' as const},
  {t: '    total', m: 'c' as const},
  {t: '}', m: 'c' as const},
];

export const F01: React.FC = () => {
  const S = useS();
  const X = 160, Y = 250, W = 760, s = 30;
  const t0 = S.at('4.16s');
  const ticks = [t0, t0 + 20, t0 + 40];
  const val = ticks.filter(t => S.f >= t).length;
  const frozen = S.on('11.04s');
  const shown = frozen ? 3 : val;
  const tallyO = 1 - S.lin('11.04s', 20);
  const ret = S.ease('6.80s', 24);
  const glass = S.ease('s1', 26);
  const printed = S.ease('14.92s', 24);
  const gap = S.ease('16.16s', 16);
  const pulse = bell(S.lin('17.92s', 18));
  // the while line: `total` cols 10..15, `n` col 18
  const lineW = ly(Y, s, 3);
  const xa = cx(X, s, 12.5), xb = cx(X, s, 18.5);
  const cards = [['before', '23.28s'], ['after', '25.04s'], ['throughout', '27.12s'], ['shrinks', '28.48s']];
  return (
    <>
      <CodeCard x={X} y={Y} w={W} s={s} gut lines={LOOP_ADD}
        hl={ticks.map(t => ({at: t, a: 4, b: 6, c: C.blue, until: t + 14}))}
        marks={[{at: '16.16s', line: 4, a: 10, b: 15, c: C.gold}, {at: '16.16s', line: 4, a: 18, b: 19, c: C.gold}]}
        style={{background: rgba('#111318', 1 - 0.9 * printed), border: `2px solid ${rgba(C.line, 1 - 0.7 * printed)}`, boxShadow: printed > 0.5 ? 'none' : undefined}} />
      {/* the tally and the example n */}
      <div style={{opacity: tallyO}}>
        <In at="2.32s" x={980} y={ly(Y, s, 2) - 4} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <span style={{...txt(30, 600, C.dim, true)}}>total</span>
            <span style={{...txt(44, 800, C.blue, true), minWidth: 40}}>{shown}</span>
            <span style={{display: 'flex', gap: 8}}>{[0, 1, 2].map(i => <span key={i} style={{width: 8, height: 34, borderRadius: 3, background: i < shown ? C.blue : rgba(C.text, 0.15)}} />)}</span>
          </div>
        </In>
        <In at="2.32s" d={6} x={980} y={ly(Y, s, 0)} from="left"><Chip mono color={C.gold} size={28}>n = 3</Chip></In>
        <Illus x={1150} y={ly(Y, s, 0) + 8} t="for example" at="2.32s" d={6} />
        {S.on('6.80s') ? (
          <div style={{position: 'absolute', left: lerp(1060, 980, ret), top: lerp(ly(Y, s, 2) - 4, ly(Y, s, 7) - 6, ret), ...txt(44, 800, C.blue, true)}}>
            3 <span style={{...txt(26, 600, C.dim), opacity: ret}}>returned</span>
          </div>
        ) : null}
      </div>
      <In at="7.92s" x={980} y={486} from="fade" out="s2">
        <div style={{fontFamily: FONT, fontStyle: 'italic', fontSize: 40, fontWeight: 500, color: C.dim, transform: 'rotate(-3deg)'}}>returns n? obviously.</div>
      </In>
      {/* the vitrine and the prover box facing it */}
      <Vitrine x={X - 30} y={Y - 30} w={W + 60} h={460} p={glass} />
      <ProverBox x={1480} y={300} at="s1" d={10} />
      {S.on('s1') ? <Lab x={1480} y={520} s={26} c={C.dim} o={S.lin('s1', 12, 16)}>reasons, never runs</Lab> : null}
      {/* the missing relation between total and n */}
      {gap > 0 ? (
        <Svg>
          <path d={`M${xa - 40},${lineW + 40} L${xb + 14},${lineW + 40}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="3 9" strokeLinecap="round" opacity={gap} />
          <path d={`M${xb + 14},${lineW + 40} Q${xb + 300},${lineW + 40} ${1060 - 34},${lineW + 22}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="3 9" strokeLinecap="round" opacity={gap} />
          <circle cx={1060} cy={lineW + 22} r={30 + 8 * pulse} fill={rgba(C.gold, 0.18 + 0.3 * pulse)} stroke={C.gold} strokeWidth={3} opacity={gap} />
          <text x={1060} y={lineW + 36} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={40 + 8 * pulse} opacity={gap}>?</text>
        </Svg>
      ) : null}
      {gap > 0 ? <Lab x={1110} y={lineW + 4} s={28} c={C.gold} o={gap}>how does total relate to n?</Lab> : null}
      {/* four blank wall cards on pins */}
      {cards.map(([w, k], i) => {
        const x = 160 + i * 400, y = 760;
        return (
          <In key={i} at="s2" d={i * 4} x={x} y={y} w={360} h={130} from="down">
            <div style={{position: 'absolute', left: 170, top: -12, width: 20, height: 20, borderRadius: 10, background: C.slate, border: `2px solid ${rgba('#000000', 0.4)}`}} />
            <div style={{position: 'absolute', inset: 0, borderRadius: 6, border: `2px solid ${rgba(C.text, 0.55)}`, background: rgba(C.text, 0.06), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {S.on(k) ? <span style={{...txt(46, 700, C.text), opacity: S.lin(k, 10), transform: `translateY(${(1 - S.ease(k, 12)) * 12}px)`}}>{w}</span> : null}
            </div>
          </In>
        );
      })}
    </>
  );
};

/** The row of audio-guide plaques, shared by S0-2 and (as a callback) S8-1. */
export const PlaqueRow: React.FC<{keys: string[]; zero?: string; pics?: React.ReactNode[]; y?: number; h?: number; at?: string}> = ({keys, zero, pics, y = 560, h = 250, at = 's1'}) => {
  const S = useS();
  const sh = zero ? S.ease(zero, 22) : 0;
  const PW = 232, G = 28;
  const xk = (k: number) => 290 + lerp(130 + (k - 1) * (PW + G), k * (PW + G), sh);
  let cur = -1;
  keys.forEach((k, i) => { if (S.on(k)) cur = i; });
  if (zero && S.on(zero)) cur = -2;
  const show = cur === -2 ? '0' : cur >= 0 ? String(cur + 1) : '–';
  return (
    <>
      <In at={at} x={0} y={0} w={1920} h={1080} from="up">
        <Keypad x={100} y={y + 20} show={show} lit={cur !== -1 ? 1 : 0} />
        {STOPS.map((st, i) => {
          const f = S.on(keys[i]) ? S.ease(keys[i], 14) : 0;
          return <Plaque key={i} x={xk(i + 1)} y={y} w={PW} h={h} n={st.n} name={st.code} desc={st.d} fill={f} lit={cur === i ? S.lin(keys[i], 10) : 0} c={i === 4 ? C.teal : C.violet} pic={pics ? <div style={{opacity: f}}>{pics[i]}</div> : undefined} />;
        })}
      </In>
      {zero && S.on(zero) ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin(zero, 12), transform: `translateX(${(1 - sh) * -60}px)`}}>
          <Plaque x={290} y={y} w={PW} h={h} n="0" name={<span style={{fontFamily: FONT, color: C.gold}}>ground rule</span>} desc="for all five" fill={1} lit={1} c={C.gold} />
        </div>
      ) : null}
    </>
  );
};

export const F02: React.FC = () => {
  const S = useS();
  const rise = S.ease('s1', 24);
  const words: [string, string][] = [['Before,', '0s'], ['After,', '0.96s'], ['Throughout', '1.84s']];
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: lerp(330, 170, rise), textAlign: 'center'}}>
        <div style={{display: 'flex', justifyContent: 'center', gap: 30}}>
          {words.map(([w, k], i) => S.on(k) ? (
            <span key={i} style={{...txt(lerp(120, 92, rise), 800, C.text), opacity: S.lin(k, 10), transform: `translateY(${(1 - S.ease(k, 14)) * 30}px)`, display: 'inline-block'}}>{w}</span>
          ) : null)}
        </div>
        <div style={{...txt(lerp(44, 38, rise), 500, C.dim), marginTop: 18, opacity: S.lin('1.84s', 16, 10)}}>Contracts, loop invariants and variants in Creusot</div>
      </div>
      <PlaqueRow keys={['5.20s', '7.92s', '11.20s', '14.48s', '16.96s']} zero="21.68s" />
    </>
  );
};
