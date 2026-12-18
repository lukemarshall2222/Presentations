// "Functions as values": passing a function, and a name instead of a closure. (S0402 is in e2.tsx.)
import React from 'react';
import {evolve} from '@remotion/effects/evolve';
import {C, FONT, Svg, H, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {R} from '../palette';
import {Fx, Illus, Lab, Badge, Val} from '../motifs';
import {PAPER, INK, BRASS, BRASS_D, mono, lerp, smooth, dk, wob, Tx, Pr} from '../world';
import {ADD_ONE, DO_TWICE, FN_MAIN, FN_OUT, MAP_CLOSURE, MAP_PATH, MAP_OUT, STATUS_ENUM, STATUS_MAP, STATUS_OUT} from '../code';

/** A torn paper slip carrying a type, the picture of a function pointer. */
const Slip: React.FC<{x: number; y: number; t: string; rot?: number; o?: number; s?: number; glow?: number}> = ({x, y, t, rot = 0, o = 1, s = 28, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)`, opacity: o, transformOrigin: '0 0'}}>
    <div style={{position: 'relative', padding: '10px 22px 12px 26px', background: PAPER, borderRadius: '4px 10px 10px 4px', boxShadow: `0 10px 22px rgba(0,0,0,0.45)${glow > 0 ? `, 0 0 0 ${4 * glow}px ${C.gold}` : ''}`, fontFamily: mono, fontSize: s, fontWeight: 700, color: INK, whiteSpace: 'pre',
      clipPath: 'polygon(0 6%, 6% 0, 100% 0, 100% 100%, 5% 100%, 0 92%, 3% 80%, 0 66%, 4% 52%, 0 38%, 3% 24%)'}}>{t}</div>
  </div>
);

// ------------------------------------------------------------------ S0401 Passing a function
export const S0401: React.FC = () => {
  const S = useS();
  const ga = rustGeom(100, 262, 28), gd = rustGeom(100, 470, 28), gm = rustGeom(100, 680, 28);
  const wide = (code: string) => Math.max(...code.split('\n').map(l => l.length));
  const addR = 100 + wide(ADD_ONE) * 28 * 0.6 + 72;
  const dtR = 100 + wide(DO_TWICE) * 28 * 0.6 + 72;
  // the slip: torn from add_one's corner, then set beside do_twice's f
  const tear = S.on('ptr') ? smooth(S.lin('ptr', 26)) : 0;
  const move = S.on('calls') ? smooth(S.lin('calls', 20)) : 0;
  const sx = lerp(lerp(addR - 60, 1010, tear), dtR + 50, move), sy = lerp(lerp(262 - 10, 262, tear), gd.lineTop(0) - 2, move);
  const srot = lerp(lerp(-14, -3, tear), 0, move) + wob(S.f, S.at('ptr', 26), 4, 0.6, 0.12);
  // following the slip back to the card, twice: 5 in, 6 out
  const trip = (k: number) => S.on('five', k * 30) ? smooth(S.lin('five', 26, k * 30)) : 0;
  const A = {x1: dtR + 120, y1: gd.lineTop(0) - 4, x2: addR + 16, y2: ga.lineY(1), bend: -90};
  const qpt = (t: number) => { const dx = A.x2 - A.x1, dy = A.y2 - A.y1, L = Math.hypot(dx, dy); const cx = (A.x1 + A.x2) / 2 - (dy / L) * A.bend, cy = (A.y1 + A.y2) / 2 + (dx / L) * A.bend; const u = 1 - t; return [u * u * A.x1 + 2 * u * t * cx + t * t * A.x2, u * u * A.y1 + 2 * u * t * cy + t * t * A.y2]; };
  return (<>
    <H at="pass" color={C.teal}>Passing a function</H>
    <RustCard code={ADD_ONE} x={100} y={262} s={28} at="pass" d={10} hl={[{line: 0, at: 'ptr', from: 3, to: 10, color: C.gold, out: 'lower'}, {line: 1, at: 'five', d: 6, color: C.gold, out: 'six'}]} />
    {S.on('ptr') ? <Slip x={sx} y={sy} t="fn(i32) -> i32" rot={srot} glow={S.on('lower') && !S.on('cap') ? S.ease('lower', 8) : 0} /> : null}
    <Lab x={1010} y={330} s={26} c={C.dim} o={S.ease('lower', 12) * (1 - move)}>a function pointer: <span style={{fontFamily: mono, color: C.gold}}>fn</span>, lower case</Lab>
    {S.on('cap') ? <div style={{position: 'absolute', left: 1010, top: 392, opacity: S.ease('cap', 12) * (1 - move), display: 'flex', alignItems: 'center', gap: 16}}><Badge t="Fn" color={C.violet} s={30} /><span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>a closure trait, capital F</span></div> : null}
    {S.on('dt') ? <RustCard code={DO_TWICE} x={100} y={470} s={28} at="dt" hl={[{line: 0, at: 'dt', from: 12, to: 29, color: C.gold, out: 'calls'}, {line: 1, at: 'calls', color: C.teal}]} /> : null}
    {S.on('dt', 30) ? <RustCard code={FN_MAIN} x={100} y={680} s={28} at="dt" d={30} hl={[{line: 1, at: 'five', color: C.teal}]} /> : null}
    {/* do_twice follows the slip back to the card, twice */}
    <Svg><Arrow {...A} at="calls" d={22} dur={18} color={C.gold} dash /></Svg>
    {[0, 1].map(k => { const p = trip(k); if (p <= 0 || p >= 1) return null; const [x, y] = qpt(p < 0.5 ? p * 2 : 1 - (p - 0.5) * 2); return <div key={k} style={{position: 'absolute', left: x - 24, top: y - 24}}><Val t={p < 0.5 ? '5' : '6'} s={28} /></div>; })}
    {[0, 1].map(k => S.on('five', k * 30 + 26) ? <div key={'r' + k} style={{position: 'absolute', left: 1140 + k * 120, top: 600, opacity: S.ease('five', 8, k * 30 + 26)}}><Val t="6" s={34} /></div> : null)}
    {S.on('five', 26) ? <Lab x={1210} y={612} s={34} c={C.text} o={S.ease('five', 8, 56)}>+</Lab> : null}
    {S.on('six') ? <Lab x={1340} y={606} s={40} c={C.green} o={S.ease('six', 10)}>= 12</Lab> : null}
    {S.on('six') ? <TerminalCard x={1060} y={760} s={28} at="six" d={6} lines={[{t: FN_OUT, at: 'six', d: 20}]} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 A name instead of a closure
export const S0403: React.FC = () => {
  const S = useS();
  const away = S.on('variant') ? smooth(S.lin('variant', 18)) : 0;
  const pass = (row: number, at: string) => {
    const t0 = S.at(at);
    return [1, 2, 3].map((n, i) => {
      const p = interpolate(S.f, [t0 + i * 8, t0 + i * 8 + 30], [0, 1], CL);
      if (p <= 0) return null;
      const x = lerp(1120, 1500 + i * 96, smooth(p));
      const done = p > 0.55;
      return <div key={i} style={{position: 'absolute', left: x, top: 262 + row * 120 + 14}}><Val t={done ? `"${n}"` : String(n)} color={done ? R.str : C.gold} s={26} /></div>;
    });
  };
  // the column: 0..19, swept by evolve into Value(0)..Value(19)
  const p = S.on('status', 8) ? S.lin('status', 70, 8) : 0;
  const colIn = S.ease('variant', 16, 30);
  const cell = (n: number, val: boolean) => (
    <div key={n} style={{position: 'absolute', left: (n >= 10 ? 270 : 0), top: 70 + (n % 10) * 50, width: 250, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 28, fontWeight: 700, color: val ? C.teal : C.gold, background: rgba(val ? C.teal : C.gold, 0.08), border: `2px solid ${rgba(val ? C.teal : C.gold, 0.45)}`, borderRadius: 10}}>{val ? `Value(${n})` : String(n)}</div>
  );
  const head = <div style={{position: 'absolute', left: 0, top: 0, width: 520, textAlign: 'center', fontFamily: mono, fontSize: 32, fontWeight: 700, color: C.teal}}>Status::Value</div>;
  const CX = 1290, CY = 300, CWW = 520, CHH = 580;
  return (<>
    <H at="name" color={C.teal}>A name instead of a closure</H>
    <div style={{position: 'absolute', inset: 0, opacity: 1 - away, transform: `translateY(${-away * 40}px)`}}>
      {S.on('map') ? <RustCard code={MAP_CLOSURE} x={100} y={262} s={26} at="map" hl={[{line: 0, at: 'calls', from: MAP_CLOSURE.indexOf('|i|'), to: MAP_CLOSURE.indexOf('|i|') + '|i| i.to_string()'.length, color: C.gold}]} /> : null}
      {S.on('or') ? <RustCard code={MAP_PATH} x={100} y={382} s={26} at="or" hl={[{line: 0, at: 'path', from: MAP_PATH.indexOf('ToString'), to: MAP_PATH.indexOf('ToString') + 'ToString::to_string'.length, color: C.teal}]} /> : null}
      <Lab x={110} y={490} s={26} c={C.dim} o={S.ease('many', 12)}>many types have a <span style={{fontFamily: mono, color: R.fn}}>to_string</span>: name it through its trait</Lab>
      {S.on('calls') ? <>{pass(0, 'calls')}</> : null}
      {S.on('path') ? <>{pass(1, 'path')}</> : null}
      {S.on('either') ? <TerminalCard x={100} y={560} s={26} at="either" lines={[{t: MAP_OUT, at: 'either', d: 14}, {t: MAP_OUT, at: 'either', d: 20}]} /> : null}
    </div>
    {/* enum variants are functions too */}
    {S.on('variant') ? <RustCard code={STATUS_ENUM} x={100} y={262} s={26} at="variant" d={10} hl={[{line: 2, at: 'variant', d: 20, color: C.teal}]} /> : null}
    {S.on('status') ? <RustCard code={STATUS_MAP} x={100} y={540} s={22} at="status" hl={[{line: 0, at: 'status', d: 6, from: STATUS_MAP.indexOf('(0u32'), to: STATUS_MAP.indexOf('.collect'), color: C.teal}]} /> : null}
    {colIn > 0 ? <div style={{position: 'absolute', left: CX, top: CY, opacity: colIn}}>{head}</div> : null}
    {colIn > 0 ? <>
      <Fx x={CX} y={CY} w={CWW} h={CHH} effects={[evolve({progress: Math.max(0.0001, 1 - p), direction: 'bottom', featherUnit: 'relative', feather: 0.08} as any)]} style={{opacity: colIn}}>
        {Array.from({length: 20}, (_, n) => cell(n, false))}
      </Fx>
      {p > 0 ? <Fx x={CX} y={CY} w={CWW} h={CHH} effects={[evolve({progress: Math.min(0.9999, p), direction: 'top', featherUnit: 'relative', feather: 0.08} as any)]}>
        {Array.from({length: 20}, (_, n) => cell(n, true))}
      </Fx> : null}
    </> : null}
    {S.on('twenty') ? <TerminalCard x={100} y={696} s={26} at="twenty" lines={[{t: STATUS_OUT, at: 'twenty', d: 14}]} /> : null}
    <Illus x={100} y={652} t="for example: printed with Debug" o={S.ease('twenty', 10)} />
    <Lab x={100} y={916} s={28} c={C.text} o={S.ease('style', 12)}>closure or name: whichever reads more clearly</Lab>
  </>);
};
