// "Testing and sharing the pieces".
import React from 'react';
import {C, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, termGeom} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {Bag, Cam, Dome, Loaf, Rack, Recipe, Ripple, lerp, smooth, clamp01, mono, CRUMB, WOOD, WOOD2, SKIN} from '../world';
import {WsRoom, ADD} from './b';
import {Sack, Shelf} from '../world';
import {TEST_FN, T_RUN1, T_RUN0, T_DOC, T_HEAD_LIB, T_HEAD_MAIN, T_OK1, T_OK0} from '../code';

/** A loaf turned over by `turn` (0..1): past halfway its base shows, with an optional mark. */
const Turned: React.FC<{x: number; y: number; s?: number; turn: number; mark?: string; name: string}> = ({x, y, s = 1, turn, mark, name}) => {
  const k = Math.cos(turn * Math.PI);
  const lift = Math.sin(turn * Math.PI) * 50;
  return (
    <g transform={`translate(${x},${y - lift})`}>
      <g transform={`scale(1,${Math.max(0.04, Math.abs(k))})`}>
        {k > 0 ? <Loaf x={0} y={0} s={s} burnt={name} ps={30} /> : <g transform={`scale(${s})`}>
          <ellipse cx={0} cy={4} rx={118} ry={12} fill="#000" opacity={0.3} />
          <path d="M-120,0 C-118,-40 -80,-60 0,-60 C80,-60 118,-40 120,0 C80,10 -80,10 -120,0 Z" fill="#b97a3c" />
          <path d="M-100,-8 C-96,-34 -64,-48 0,-48 C64,-48 96,-34 100,-8 Z" fill="#d9a465" />
          {Array.from({length: 10}, (_, i) => <circle key={i} cx={-80 + 160 * ((i * 7) % 10) / 10} cy={-14 - ((i * 3) % 4) * 8} r={2} fill={CRUMB} opacity={0.6} />)}
          {mark ? <text x={0} y={-20} fontFamily={mono} fontSize={26} fontWeight={700} fill="#4a2410" textAnchor="middle">{mark}</text> : null}
        </g>}
      </g>
    </g>
  );
};
/** A knocking fist; k is 0..1 through two knocks. */
const Fist: React.FC<{x: number; y: number; k: number; o?: number}> = ({x, y, k, o = 1}) => {
  const d = Math.abs(Math.sin(k * Math.PI * 2)) * 34;
  return (
    <g transform={`translate(${x + d},${y - d * 0.4})`} opacity={o}>
      <rect x={20} y={-20} width={140} height={44} rx={18} fill="#4a5a6e" />
      <rect x={-6} y={-26} width={52} height={54} rx={20} fill={SKIN} />
      {[0, 1, 2].map(i => <line key={i} x1={-4} x2={10} y1={-12 + i * 14} y2={-12 + i * 14} stroke="#a8876a" strokeWidth={3} />)}
    </g>
  );
};

// ------------------------------------------------------------------ S0501 Test everything
export const S0501: React.FC = () => {
  const S = useS();
  const s = 24, TX = 90, TY = 200;
  const g = termGeom(TX, TY, s);
  const RX = 1320, RW = 480, FL = 860;
  const items = [
    {y: FL - 480, cue: 'r1', name: 'add_one', mark: '#[test]', res: '1 passed', c: C.green},
    {y: FL - 270, cue: 'r2', name: 'adder', mark: undefined, res: '0', c: C.dim},
  ];
  const card = S.lin('r3', 20, 4);
  const lines = [
    {t: T_HEAD_LIB, at: 'r1', d: -8}, {t: T_RUN1[0], at: 'r1'}, {t: T_RUN1[1], at: 'r1', d: 4}, {t: T_OK1, at: 'r1', d: 8, c: C.green},
    {t: T_HEAD_MAIN, at: 'r2', d: -8}, {t: T_RUN0, at: 'r2'}, {t: T_OK0, at: 'r2', d: 6},
    {t: T_DOC, at: 'r3', d: -8}, {t: T_RUN0, at: 'r3'}, {t: T_OK0, at: 'r3', d: 6},
  ];
  const box = (r0: number, n: number, cue: string, col: string) => S.on(cue) ? <div style={{position: 'absolute', left: TX + 10, top: g.lineTop(r0), width: 63 * s * 0.6 + 40, height: n * g.lh, borderLeft: `5px solid ${col}`, background: rgba(col, 0.07 * S.ease(cue, 10)), borderRadius: 4}} /> : null;
  return (<>
    <TerminalCard x={TX} y={TY} s={s} at="put" d={10} cmd="cargo test" cmdAt="every" title="/projects  (the top folder)" lines={lines} rows={11} />
    {box(1, 4, 'r1', C.green)}{box(5, 3, 'r2', C.slate)}{box(8, 3, 'r3', C.slate)}
    <RustCard x={TX} y={720} s={24} at="put" title="add_one/src/lib.rs" code={TEST_FN} />
    {S.on('every') ? <Illus x={TX + 560} y={724} t="output trimmed" o={S.ease('every', 12)} /> : null}
    <Svg>
      <Rack x={RX} y={FL} w={RW} shelves={[270, 480]} />
      {items.map(it => {
        const turn = smooth(S.lin(it.cue, 18));
        const knock = S.lin(it.cue, 30, 18);
        return <g key={it.name}>
          <Turned x={RX + RW / 2} y={it.y} s={0.8} turn={turn} mark={it.mark} name={it.name} />
          {S.on(it.cue, 18) && knock < 1 ? <Fist x={RX + RW / 2 + 110} y={it.y - 40} k={knock} /> : null}
          {it.mark ? <Ripple x={RX + RW / 2} y={it.y - 30} p={S.lin(it.cue, 40, 26)} /> : null}
        </g>;
      })}
      {/* the recipe card: the documentation's examples */}
      <g transform={`translate(${RX + RW / 2},${FL - 20})`}>
        <g transform={`scale(${Math.max(0.04, Math.abs(Math.cos(card * Math.PI)))},1)`}>
          <Recipe x={0} y={0} s={0.9} lines={['add_one(x)', 'adds one']} blank={card > 0.5} />
        </g>
      </g>
    </Svg>
    {items.map(it => S.on(it.cue, 30) ? <Lab key={it.name} x={RX - 200} y={it.y - 70} w={180} s={30} c={it.c} o={S.ease(it.cue, 12, 30)} style={{textAlign: 'right'}}>{it.res}</Lab> : null)}
    {S.on('none') ? <Lab x={RX - 200} y={FL - 110} w={180} s={30} c={C.dim} o={S.ease('none', 12)} style={{textAlign: 'right'}}>0</Lab> : null}
    {S.on('r3') ? <Lab x={RX + RW / 2 - 200} y={FL + 30} w={400} center s={24} c={C.dim} o={S.ease('r3', 12, 10)}>examples in the documentation</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 Test one
export const S0502: React.FC = () => {
  const S = useS();
  const s = 24, TX = 90, TY = 200;
  const g = termGeom(TX, TY, s);
  const FL = 960, L = [{x: 1180, n: 'adder'}, {x: 1600, n: 'add_one'}];
  const dome = S.ease('one', 22) * (1 - smooth(S.lin('pub', 20)));
  const knock = S.lin('untouched', 30);
  const bag = [S.lin('sep', 24), S.lin('sep', 24, 24)];
  return (<>
    <TerminalCard x={TX} y={TY} s={s} at="one" cmd="cargo test -p add_one" cmdAt="cmd" title="/projects  (the top folder)"
      lines={[{t: T_HEAD_LIB, at: 'cmd', d: 30}, {t: T_RUN1[0], at: 'cmd', d: 34}, {t: T_RUN1[1], at: 'cmd', d: 38}, {t: T_OK1, at: 'cmd', d: 42, c: C.green}, {t: T_DOC, at: 'cmd', d: 50}, {t: T_RUN0, at: 'cmd', d: 54}, {t: T_OK0, at: 'cmd', d: 58}]} />
    {S.on('cmd', 30) ? <Illus x={TX} y={TY + 400} t="output trimmed" o={S.ease('cmd', 12, 30)} /> : null}
    {S.on('untouched') ? <Lab x={TX} y={TY + 450} s={28} c={C.dim} o={S.ease('untouched', 12)}>no report for adder: it isn't touched</Lab> : null}
    <Svg>
      {/* the counter */}
      <rect x={960} y={FL - 200} width={900} height={22} rx={4} fill={WOOD} />
      <rect x={980} y={FL - 178} width={860} height={178} fill={WOOD2} />
      <ellipse cx={1410} cy={FL + 4} rx={460} ry={12} fill="#000" opacity={0.3} />
      {/* the open light over add_one */}
      <path d={`M${1600 - 60},${180} L${1600 + 60},${180} L${1600 + 200},${FL - 200} L${1600 - 200},${FL - 200} Z`} fill="#ffd58a" opacity={0.12 * S.ease('one', 20) * (1 - S.lin('pub', 20))} />
      {L.map((l, i) => {
        const b = bag[i];
        return <g key={l.n}>
          {b < 1 ? <Loaf x={l.x} y={FL - 200 + 120 * smooth(b)} s={0.85} burnt={l.n} ps={30} o={1 - smooth((b - 0.7) / 0.3)} /> : null}
          {b > 0 ? <Bag x={l.x} y={FL - 200 + 4} s={0.9} name={l.n} ver="v0.1.0" o={Math.min(1, b * 3)} /> : null}
        </g>;
      })}
      {dome > 0 ? <g transform={`translate(0,${(1 - dome) * -260})`} opacity={Math.min(1, dome * 2)}><Dome x={1180} y={FL - 200} w={300} h={210} /></g> : null}
      {S.on('untouched') && knock < 1 ? <Fist x={1600 + 110} y={FL - 250} k={knock} /> : null}
      <Ripple x={1600} y={FL - 240} p={S.lin('untouched', 40, 8)} />
    </Svg>
    {S.on('sep') ? <Lab x={960} y={FL + 14} w={900} center s={28} c={C.gold} o={S.ease('sep', 12, 14)}>published one at a time, each by name</Lab> : null}
    {S.on('one') ? <Lab x={1450} y={210} w={300} center s={24} c="#ffd58a" o={S.ease('one', 12, 10) * (1 - S.lin('pub', 12))}>-p add_one</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 When it's worth it
export const S0503: React.FC = () => {
  const S = useS();
  // the camera walks: a slow start, then a steady pace, then it stops at the oven
  const K: [number, number][] = [[0, 380], [S.at('small'), 900], [S.at('small', 60), 1560], [S.at('drift'), 2200], [S.at('drift', 50), 2560], [S.dur - 60, 2700]];
  let i = 0; while (i < K.length - 2 && S.f >= K[i + 1][0]) i++;
  const [f0, x0] = K[i], [f1, x1] = K[i + 1];
  const q = clamp01((S.f - f0) / Math.max(1, f1 - f0));
  const cx = lerp(x0, x1, i === 0 ? smooth(q) * 0.5 + q * 0.5 : i === K.length - 2 ? 1 - (1 - q) * (1 - q) : q);
  const stopped = S.f >= S.dur - 60;
  const bob = stopped ? 0 : Math.sin(S.f / 5) * 4;
  const s = 1.0;
  const labs = [{t: 'small pieces', a: 'small'}, {t: 'one set of versions', a: 'drift'}, {t: 'nothing compiled twice', a: S.dur - 70}];
  return (<>
    <Svg>
      <defs><clipPath id="r0503"><rect x={0} y={0} width={1920} height={1010} /></clipPath></defs>
      <g clipPath="url(#r0503)">
        <WsRoom cx={cx} cy={640 + bob} s={s} fx={960} fy={600} f={S.f} fire={1} labels={1} ls={40}
          benches={[{x: ADD.adder, name: 'adder', lamp: 1, lit: 1}, {x: ADD.addOne, name: 'add_one', lamp: 1, lit: 1}]}>
          <Shelf x={1900} y={560} w={360} />
          <Sack x={2080} y={560} s={0.75} label="rand" ls={44} />
        </WsRoom>
      </g>
    </Svg>
    {labs.map((l, k) => S.on(l.a) ? <Lab key={k} x={100} y={200 + k * 56} s={36} c={C.text} o={S.ease(l.a, 14)} style={{background: 'rgba(16,18,22,.85)', padding: '4px 16px', borderRadius: 10}}>{l.t}</Lab> : null)}
  </>);
};
