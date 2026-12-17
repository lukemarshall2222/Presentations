// Chapter 6: if let.
import React from 'react';
import {C, FONT, MONO, H, In, rgba, useS, interpolate, CL} from '../kit';
import {RustCard, TerminalCard} from '../rustkit';
import {R} from '../palette';
import {Coin, Illus, Lab, lerp, clamp01} from '../track';
import {CONFIG_MATCH, CONFIG_IF_LET, COUNT_IF_LET} from '../code';
import {CONFIG_LINE, COUNT_LINES, FIVE_COINS} from '../values';

// ---------------------------------------------------------------- S0601 one pattern, less noise
export const S0601: React.FC = () => {
  const S = useS();
  const fold = S.ease('iflet', 26);
  return (
    <>
      <H at="some">One pattern, less noise</H>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.55 * fold}}>
        <RustCard x={90} y={260} s={28} at="some" code={CONFIG_MATCH} dimLines={[{lines: [3], at: 'boiler'}]} hl={[{line: 3, at: 'boiler', color: C.dim}]} />
        <In at="some" d={14} x={1360} y={290}><Lab x={0} y={0} s={28} c={C.dim}><span style={{fontFamily: MONO, color: R.kw}}>match</span>: 4 lines</Lab></In>
        <In at="boiler" d={6} x={1360} y={340}><Lab x={0} y={0} s={28} c={C.dim}><span style={{fontFamily: MONO}}>_ =&gt; ()</span> is boilerplate</Lab></In>
      </div>
      <RustCard x={90} y={580} s={28} at="iflet" type="iflet" typeDur={40} code={CONFIG_IF_LET} border={C.green} />
      <In at="iflet" d={30} x={1100} y={650}><Lab x={0} y={0} s={28} c={C.text}><span style={{fontFamily: MONO, color: R.kw}}>if let</span>: 3 lines</Lab></In>
      <TerminalCard x={1100} y={760} w={700} at="print" cmd="" title="Output" lines={[{t: CONFIG_LINE, at: 'print', d: 6, c: C.green}]} />
      <In at="print" d={14} x={1100} y={900}><Lab x={0} y={0} s={24} c={C.dim}>both versions print the same line</Lab></In>
    </>
  );
};

// ---------------------------------------------------------------- S0602 what you give up
export const S0602: React.FC = () => {
  const S = useS();
  const shrink = S.ease('choose', 24);
  const col = (x: number, kw: string, rows: [string, React.ReactNode][], h: number, at: string, c: string) => (
    <In at={at} x={x} y={300} from="up">
      <div style={{width: 640, height: h, borderRadius: 22, background: C.panel, border: `2px solid ${rgba(c, 0.5)}`, borderTop: `6px solid ${c}`, padding: '22px 30px', boxSizing: 'border-box'}}>
        <div style={{fontFamily: MONO, fontSize: 44, color: R.kw, marginBottom: 20}}>{kw}</div>
        {rows.map(([k, v], i) => (
          <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: FONT, fontSize: 30, color: C.text, padding: '14px 0', borderTop: `1px solid ${rgba(C.slate, 0.25)}`}}>
            <span>{k}</span><span>{v}</span>
          </div>
        ))}
      </div>
    </In>
  );
  const tick = <span style={{color: C.green, fontWeight: 800, fontSize: 36}}>✓</span>;
  const empty = <span style={{display: 'inline-block', width: 120, height: 34, borderRadius: 8, border: `2px dashed ${rgba(C.red, S.on('lose') ? 0.8 : 0.35)}`}} />;
  return (
    <>
      <H at="cols">What you give up</H>
      {col(260, 'match', [['every case checked', tick], ['lines here', '4'], ['indentation', 'one level more']], 470, 'cols', C.violet)}
      {col(1020, 'if let', [['every case checked', empty], ['lines here', '3'], ['indentation', 'less']], lerp(470, 390, shrink), 'cols', C.green)}
      <In at="choose" d={14} x={0} y={860} w={1920}>
        <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 36, color: C.text}}>choose case by case: <b style={{color: C.green}}>conciseness</b>, or the <b style={{color: C.violet}}>exhaustiveness check</b></div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0603 if let with else
const RAIL: [number, number][] = [[1000, 330], [1290, 420]];
const LEFT: [number, number][] = [[1290, 420], [1130, 690]];
const RIGHT: [number, number][] = [[1290, 420], [1650, 690]];
const along = (pts: [number, number][], t: number): [number, number] => [lerp(pts[0][0], pts[1][0], t), lerp(pts[0][1], pts[1][1], t)];
export const S0603: React.FC = () => {
  const S = useS();
  const RIDE = 34;
  const STEP = Math.max(10, Math.floor((S.at('three') - S.at('run') - RIDE - 6) / 4));
  const arrive = (i: number) => S.at('run') + i * STEP + RIDE;
  const counted = FIVE_COINS.filter((c, i) => !c.startsWith('Ala') && S.f >= arrive(i)).length;
  const quarterLines = FIVE_COINS.map((c, i) => ({c, i})).filter(o => o.c.startsWith('Ala'));
  return (
    <>
      <H at="else"><span style={{fontFamily: MONO}}>if let</span> with <span style={{fontFamily: MONO}}>else</span></H>
      <RustCard x={90} y={250} s={26} at="else" code={COUNT_IF_LET} hl={[{line: 3, at: 'else', d: 10, color: C.violet}, {line: 4, at: 'else', d: 10, color: C.violet}]} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {S.on('count') ? [RAIL, LEFT, RIGHT].map((p, k) => <line key={k} x1={p[0][0]} y1={p[0][1]} x2={p[1][0]} y2={p[1][1]} stroke={C.slate} strokeWidth={14} strokeLinecap="round" opacity={S.ease('count', 14, k * 6)} />) : null}
      </svg>
      <In at="count" d={12} x={950} y={700}><Lab x={0} y={0} s={24} mono c={R.kw}>if let Coin::Quarter(state)</Lab></In>
      <In at="count" d={12} x={1600} y={700}><Lab x={0} y={0} s={24} mono c={R.kw}>else</Lab></In>
      <In at="count" d={14} x={1740} y={300}><Illus t="for example" /></In>
      {FIVE_COINS.map((c, i) => {
        const f0 = S.at('run') + i * STEP;
        if (S.f < f0) return null;
        const t = clamp01((S.f - f0) / RIDE);
        const q = c.startsWith('Ala');
        const [x, y] = t < 0.5 ? along(RAIL, t * 2) : along(q ? LEFT : RIGHT, (t - 0.5) * 2);
        const gone = clamp01((S.f - f0 - RIDE) / 10);
        return <Coin key={i} x={x} y={y - 34} r={34} face={q ? c : c[0]} s={q ? 13 : 22} o={1 - gone} />;
      })}
      {S.on('count') ? (
        <div style={{position: 'absolute', left: 1580, top: 760, fontFamily: MONO, fontSize: 40, color: C.text}}>count = <span style={{color: R.val}}>{counted}</span></div>
      ) : null}
      <TerminalCard x={90} y={620} w={760} at="run" cmd="" title="Output" rows={3}
        lines={[...quarterLines.map(o => ({t: `State quarter from ${o.c}!`, at: 'run' as const, d: o.i * STEP + RIDE})), {t: COUNT_LINES[2], at: 'three', d: 8}]} />
    </>
  );
};
