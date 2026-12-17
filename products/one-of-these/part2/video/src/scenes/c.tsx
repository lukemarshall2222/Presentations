// Chapter 5: catch-alls and _.
import React from 'react';
import {speckle} from '@remotion/effects/speckle';
import {outline} from '@remotion/effects/outline';
import {C, FONT, MONO, H, In, Ring, rgba, useS, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, paintRust} from '../rustkit';
import {R} from '../palette';
import {Track, trackGeom, Rolling, Coin, Fx, Illus, Lab, lerp, rollPos} from '../track';
import {DICE, DICE_FIRST, UNREACHABLE} from '../code';
import {DICE_LINE} from '../values';

/** A six-sided die showing n pips. */
const Die: React.FC<{x: number; y: number; n: number; rot?: number; size?: number; o?: number}> = ({x, y, n, rot = 0, size = 110, o = 1}) => {
  const P: Record<number, [number, number][]> = {
    1: [[.5, .5]], 2: [[.25, .25], [.75, .75]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.25, .25], [.75, .25], [.25, .75], [.75, .75]],
    5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.25, .22], [.75, .22], [.25, .5], [.75, .5], [.25, .78], [.75, .78]],
  };
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: 20, background: '#f3efe6', boxShadow: '0 10px 24px rgba(0,0,0,0.5)', transform: `rotate(${rot}deg)`, opacity: o}}>
      {P[n].map(([px, py], k) => <div key={k} style={{position: 'absolute', left: px * size - size * 0.09, top: py * size - size * 0.09, width: size * 0.18, height: size * 0.18, borderRadius: '50%', background: '#1b1e25'}} />)}
    </div>
  );
};

// ---------------------------------------------------------------- S0501 everything else, by name
export const S0501: React.FC = () => {
  const S = useS();
  const g = trackGeom(110, 760, 1700, [{w: 100}, {w: 100}, {w: 420}], 50, 200);
  // two dice roll in from the right and land showing 4 and 5: a roll of 9 (for example)
  const land = S.ease('game', 30, 4);
  const settle = S.lin('game', 22, 34);
  const dust = interpolate(S.f, [S.at('game', 30), S.at('game', 62)], [0, 1], CL);
  const geo = rustGeom(90, 250, 28);
  return (
    <>
      <H at="game">Everything else, by name</H>
      <RustCard x={90} y={250} s={28} at="game" d={4} code={DICE} hl={[{line: 2, at: 'roll', color: C.dim}, {line: 3, at: 'roll', d: 6, color: C.dim}, {line: 4, at: 'other', color: C.gold}]} />
      {S.on('game', 30) && dust < 1 ? (
        <Fx x={1180} y={300} w={560} h={300} effects={[speckle({density: lerp(0.25, 0.97, dust), size: 14, randomness: 1})]}>
          <div style={{position: 'absolute', left: 40, top: 90, width: 480, height: 170, borderRadius: '50%', background: `radial-gradient(ellipse, ${rgba(C.slate, 0.55 * (1 - dust))}, transparent 70%)`}} />
        </Fx>
      ) : null}
      {S.on('game', 4) ? <>
        <Die x={lerp(1900, 1360, land)} y={lerp(260, 430, land)} n={4} rot={lerp(220, 8, land) + settle * 0} />
        <Die x={lerp(2000, 1540, land)} y={lerp(300, 440, land)} n={5} rot={lerp(-260, -6, land)} />
      </> : null}
      <In at="game" d={40} x={1300} y={530}><Lab x={0} y={0} s={32} mono c={C.text}><span style={{color: R.ident}}>dice_roll</span> = <span style={{color: R.val}}>9</span></Lab></In>
      <In at="game" d={44} x={1650} y={540}><Illus t="for example" /></In>
      <Track g={g} at="roll" s={28} holes={[{label: '3', val: 'add_fancy_hat()'}, {label: '7', val: 'remove_fancy_hat()'}, {label: 'other', val: 'move_player(other)', grow: 'other', wFrom: 0.26}]} />
      <Rolling g={g} at="nine" dur={52} hole={2} face="9" s={30} r={42} />
      <In at="nine" d={64} x={geo.colX(34)} y={geo.lineTop(4) + 4} from="pop"><Lab x={0} y={0} s={26} mono c={C.text}><span style={{color: R.ident}}>other</span> = <span style={{color: R.val}}>9</span></Lab></In>
      <TerminalCard x={1050} y={250} w={560} at="nine" d={70} cmd="" title="Output" lines={[{t: DICE_LINE, at: 'nine', d: 76}]} />
    </>
  );
};

// ---------------------------------------------------------------- S0502 pause: catch-all first
export const S0502: React.FC = () => {
  const S = useS();
  const g = trackGeom(1000, 560, 820, [{w: 200}, {w: 80}, {w: 80}], 30, 150);
  const lineH = 28 * 1.5;
  const geo = rustGeom(90, 250, 28);
  return (
    <>
      <H at="order">Catch-all first</H>
      {/* the original order, then the catch-all moved to the top */}
      <RustCard x={90} y={250} s={28} at="order" out="ask" code={DICE} hl={[{line: 4, at: 'order', d: 10, color: C.gold}]} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        {S.on('order', 20) && !S.on('ask') ? <path d={`M${geo.colX(32)},${geo.lineY(4)} C${geo.colX(40)},${geo.lineY(4)} ${geo.colX(40)},${geo.lineY(2)} ${geo.colX(32)},${geo.lineY(2) - lineH * 0.2}`} stroke={C.gold} strokeWidth={5} fill="none" strokeDasharray="600" strokeDashoffset={600 * (1 - S.ease('order', 20, 20))} /> : null}
      </svg>
      <RustCard x={90} y={250} s={28} at="ask" code={DICE_FIRST} hl={[{line: 1, at: 'ask', color: C.gold}]} />
      <In at="ask" x={1000} y={260} w={820}>
        <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text}}>The catch-all moved to the top. What happens?</div>
      </In>
      <Ring x={1400} y={520} />
      <CompilerMessage text={UNREACHABLE.join('\n')} x={90} y={620} s={21} at="answer" />
      <Track g={g} at="answer" s={26} holes={[{label: 'other', val: 'move_player(other)'}, {label: '3', close: 'reach', grey: 'reach'}, {label: '7', close: 'reach', grey: 'reach'}]} />
    </>
  );
};

// ---------------------------------------------------------------- S0503 _ and ()
const BASE = `match dice_roll {
    3 => add_fancy_hat(),
    7 => remove_fancy_hat(),
    PLACE
}`;
export const S0503: React.FC = () => {
  const S = useS();
  const g = trackGeom(110, 700, 1700, [{w: 100}, {w: 100}, {w: 420}], 50, 200);
  const cx = 90, cy = 250, s = 30;
  const geo = rustGeom(cx, cy, s);
  // the last arm: `other => …` from before, then `_ => …` (body still to come), then reroll, then ()
  const variants: [string | number, string][] = [[0, '    other => move_player(other),'], ['under', '    _ => …'], ['reroll', '    _ => reroll(),'], ['unit', '    _ => (),']];
  const cur = variants.reduce((a, v, i) => (S.on(v[0]) ? i : a), 0);
  const swap = cur === 0 ? 1 : S.ease(variants[cur][0], 12);
  const label = S.on('under') ? '_' : 'other';
  const val = S.on('unit') ? '' : S.on('reroll') ? 'reroll()' : S.on('under') ? '…' : 'move_player(other)';
  // the 9 that drops through _ is reduced to its outline: matched, but not kept
  const p = rollPos(g, S, 'matches', 40, 2, 0, 12, 42);
  const thin = S.ease('matches', 14, 40);
  return (
    <>
      <H at="under"><span style={{fontFamily: MONO}}>_</span> and <span style={{fontFamily: MONO}}>()</span></H>
      <RustCard x={cx} y={cy} s={s} at="under" code={BASE.replace('PLACE', '')} />
      <div style={{position: 'absolute', left: geo.colX(0), top: geo.lineTop(3), height: s * 1.5, lineHeight: `${s * 1.5}px`, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', opacity: swap}}>
        {paintRust(variants[cur][1])}
      </div>
      <Track g={g} at="under" s={28} holes={[{label: '3', val: 'add_fancy_hat()'}, {label: '7', val: 'remove_fancy_hat()'}, {label, val}]} />
      {p.shown ? (
        <Fx x={p.x - 60} y={p.y - 60} w={120} h={120} effects={[outline({width: 4, color: C.gold, opacity: thin})]}>
          <Coin x={60} y={60} r={42} face={thin > 0.5 ? '' : '9'} s={30} c={thin > 0 ? '#16181d' : undefined} />
        </Fx>
      ) : null}
      <In at="matches" d={56} x={g.holes[2].cx - 230} y={g.yAt(g.holes[2].cx) + 168}><Lab x={0} y={0} s={24} c={C.dim}>matched, nothing bound: no unused-variable warning</Lab></In>
      <In at="unit" d={10} x={1100} y={280}><Lab x={0} y={0} s={30} c={C.text}><span style={{fontFamily: MONO, color: R.val}}>()</span> the unit value: run no code</Lab></In>
    </>
  );
};
