// "Ignoring what you don't need", second half: .. for the rest of a struct, .. in a tuple, .. only once.
import React from 'react';
import {fisheye} from '@remotion/effects/fisheye';
import {scale as scaleFx} from '@remotion/effects/scale';
import {zigzag} from '@remotion/effects/zigzag';
import {C, H, Svg, useS, rgba} from '../kit';
import {TerminalCard, CompilerMessage, paintRust, ADV} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {Template, tplGeom, sockAt, Tile, seat, PLATE_H, TAG_H, type Part} from '../template';
import {CodeLines, cl01, lerp, smooth, mono} from '../world';
import {REST_STRUCT, REST_OUT, E0027, REST_TUPLE, REST_TUPLE_OUT, NUMBERS5, NUMBERS12, REST_LONG_OUT, REST_AMB, E_AMB} from '../code';

// ------------------------------------------------------------------ S0306 Dot dot for the rest of a struct
const RS = REST_STRUCT.split('\n');
const FX = 900, FY = 214, FW = 940, FH = 300;
const FIELD = (i: number) => ({x: 60 + i * 290, y: 90, w: 240, h: 120});
const PS = 44, PCW = PS * ADV, PCX = 1370, PYC = 600;
export const S0306: React.FC = () => {
  const S = useS();
  const lens = smooth(S.lin('binds', 24)) * (1 - smooth(S.lin('without', 20)));
  const rowO = S.ease('many', 14);
  const nowP = S.on('now') ? Math.max(0, Math.sin(cl01((S.f - S.at('now', 6)) / 26) * Math.PI)) : 0;
  // the pattern: Point { x, y: _, z: _ } (for example) squeezes to Point { x, .. }; without the dots, Point { x }
  const ghost = S.ease('tedious', 12), squeeze = smooth(S.lin('dots', 18));
  const lift = smooth(S.lin('without', 16));
  const midA = 'y: _, z: _', midB = '..';
  const midW = lerp(midA.length, midB.length, squeeze) * PCW * (1 - lift) + (lift > 0 ? 0 : 0);
  const head = 'Point { x', sep = ', ', tail = ' }';
  const sepW = sep.length * PCW * (1 - lift);
  const totW = (head.length + tail.length) * PCW + sepW + midW;
  const x0 = PCX - totW / 2;
  const patO = Math.max(ghost, S.ease('dots', 10));
  const hlX = S.ease('pat', 10) * (1 - S.lin('without', 10)), hlDots = S.ease('pat', 10, 8) * (1 - S.lin('without', 6));
  const box = (x: number, w: number, o: number, col: string) => o > 0 ? <div style={{position: 'absolute', left: x - 6, top: PYC - PS * 0.75 + 2, width: w + 12, height: PS * 1.5 - 4, borderRadius: 10, border: `2.5px solid ${rgba(col, 0.9 * o)}`, background: rgba(col, 0.14 * o)}} /> : null;
  const txt = (x: number, t: string, o = 1, sx = 1, dy = 0) => <div style={{position: 'absolute', left: x, top: PYC - PS * 0.75 + dy, height: PS * 1.5, lineHeight: `${PS * 1.5}px`, fontFamily: mono, fontSize: PS, fontWeight: 600, whiteSpace: 'pre', opacity: o, transform: `scaleX(${sx})`, transformOrigin: '0 50%'}}>{paintRust(t)}</div>;
  const midX = x0 + head.length * PCW + sepW;
  return (<>
    <H at="many">Dot dot for the rest of a struct</H>
    <CodeLines x={80} y={200} s={22} lines={RS} o={S.ease('now', 12)}
      boxes={[0, 1, 2, 3].map(l => ({line: l, from: l ? 4 : 7, to: l ? 5 : 12, o: S.ease('now', 10, 6 + l * 4) * (1 - S.lin('pat', 10)), color: C.teal})).concat([{line: 10, from: 8, to: 23, o: S.ease('pat', 10) * (1 - S.lin('without', 10)), color: C.gold}])} />
    {/* the value, field by field, under a lens */}
    <Fx x={FX} y={FY} w={FW} h={FH} effects={[fisheye({fieldOfView: 2.0 * lens, center: [(FIELD(0).x + FIELD(0).w / 2) / FW, 0.5], radius: 2.0, zoom: 1})]}>
      {[['x', '0'], ['y', '0'], ['z', '0']].map(([n, v], i) => { const b = FIELD(i), bright = i === 0 ? 1 : 1 - 0.45 * lens;
        return <div key={n} style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: 16, background: '#232936', border: `3px solid ${i === 0 && lens > 0 ? C.gold : C.teal}`, opacity: rowO * S.ease('many', 10, i * 5) * bright,
          boxShadow: nowP > 0 ? `0 0 ${18 * nowP}px ${rgba(C.teal, 0.7)}` : undefined, textAlign: 'center', lineHeight: `${b.h}px`, fontFamily: mono, fontSize: 52, fontWeight: 700, whiteSpace: 'pre'}}>
          <span style={{color: '#d7dbe4'}}>{n}: </span><span style={{color: C.gold}}>{v}</span></div>; })}
    </Fx>
    <Lab x={FX + 60} y={FY + 18} s={24} c={C.dim} o={rowO}>origin</Lab>
    {/* the pattern */}
    {patO > 0 ? <>
      {box(x0 + 8 * PCW, PCW, hlX, C.gold)}
      {box(midX, 2 * PCW, hlDots * squeeze, C.teal)}
      {txt(x0, head, patO)}
      {txt(x0 + head.length * PCW, sep, patO * (1 - lift))}
      {squeeze < 0.6 ? txt(midX, midA, patO * cl01(1 - squeeze * 1.8), lerp(1, midB.length / midA.length, squeeze)) : null}
      {squeeze > 0.45 ? txt(midX, midB, cl01((squeeze - 0.45) * 2) * (1 - lift), 1, -70 * lift) : null}
      {txt(midX + midW, tail, patO)}
      <Illus x={PCX + 260} y={PYC - 90} t="for example" o={ghost * (1 - squeeze)} />
      <Illus x={PCX + 180} y={PYC - 90} t="for example" o={lift} />
    </> : null}
    <TerminalCard x={80} y={700} s={26} at="prints" cmdAt={S.at('prints', -30)} lines={[{t: REST_OUT[0], at: 'prints', d: 4}]} />
    <CompilerMessage text={E0027} x={FX} y={690} s={22} at="without" d={22} />
    <Illus x={FX} y={690 + 44 + 5 * 22 * 1.5 + 12} t="output trimmed" o={S.ease('without', 10, 26)} />
    {S.on('msg') ? <div style={{position: 'absolute', left: FX + 32 + 25 * 22 * ADV - 6, top: 690 + 22 + 4 * 33 + 2, width: 23 * 22 * ADV + 12, height: 29, borderRadius: 7, border: `2.5px solid ${rgba(C.red, 0.9)}`, opacity: S.ease('msg', 10)}} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0307 Dot dot in a tuple
const N5 = ['2', '4', '8', '16', '32'], N12 = ['2', '4', '8', '16', '32', '64', '128', '256', '512', '1024', '2048', '4096'];
const TS = 0.8, PITCH = 112, WB5 = (3 * PITCH) / TS, K12 = 10 / 3;
const RT: Part[] = ['(', {name: 'first'}, ', ', {rest: true, w: WB5}, ', ', {name: 'last'}, ')'];
const RTL = REST_TUPLE.split('\n');
export const S0307: React.FC = () => {
  const S = useS();
  const g = tplGeom(RT);
  const X5 = Math.round(960 - (g.w * TS) / 2), Y = 700, Hh = (PLATE_H + TAG_H + 16) * TS + 4;
  const xa = g.socks[1].x - 6, xb = xa + WB5;
  const k = lerp(1, K12, smooth(S.lin('twelve', 26, 12)));
  const sh = ((k - 1) * WB5 * TS) / 2;
  const sock = (i: 0 | 2) => { const [x, y] = sockAt(g, X5, Y, TS, i); return [x + (i === 0 ? -sh : sh), y] as [number, number]; };
  const bandL = X5 + xa * TS - sh, bandY = Y + 74 * TS;
  const long = S.on('twelve');
  // five tiles, then twelve
  const row = (n: string[], kk: number) => n.map((v, i) => {
    const s0 = (K12 - 1) * WB5 * TS / 2 * (kk > 1 ? 1 : 0);
    const first: [number, number] = [sockAt(g, X5, Y, TS, 0)[0] - s0, sockAt(g, X5, Y, TS, 0)[1]], last: [number, number] = [sockAt(g, X5, Y, TS, 2)[0] + s0, sockAt(g, X5, Y, TS, 2)[1]];
    const x = i === 0 ? first[0] : i === n.length - 1 ? last[0] : X5 + xa * TS - s0 + (i - 0.5) * PITCH;
    return {v, i, x, end: i === 0 || i === n.length - 1};
  });
  const R5 = row(N5, 1), R12 = row(N12, K12);
  const fives = R5.map(t => ({...t, st: seat(S.f, t.end ? S.at('takes', 8 + t.i * 2) : S.at('skips', 10 + t.i * 5), [t.x, Y - 70], [t.x, bandY], 16, TS)}));
  const twelves = R12.map(t => ({...t, st: seat(S.f, t.end ? S.at('prints', -10 + (t.i ? 6 : 0)) : S.at('prints', 2 + t.i * 3), [t.x, Y - 70], [t.x, bandY], 16, TS)}));
  const fiveO = 1 - S.lin('twelve', 10);
  const lit = {0: long ? twelves[0].st.done : fives[0].st.done, 2: long ? twelves[11].st.done : fives[4].st.done};
  const same = S.on('same') ? Math.max(0, Math.sin(cl01((S.f - S.at('same')) / 16) * Math.PI)) : 0;
  const tpl = (x: number) => <Template parts={RT} x={x} y={0} s={TS} lit={lit} glow={{0: same, 2: same}} />;
  return (<>
    <H at="tuple">Dot dot in a tuple</H>
    <CodeLines x={80} y={200} s={22} w={1022} lines={[long ? NUMBERS12 : NUMBERS5, '', ...RTL]} o={S.ease('tuple', 12)}
      boxes={[{line: 3, from: 4, to: 21, o: S.ease('pat', 10) * (1 - S.lin('five', 10)) + same, color: C.teal}]} />
    <Illus x={80 + 1022 - 150} y={158} t="for example" o={S.ease('twelve', 10)} />
    {/* the plate in three pieces: the ends move apart, the band between them is stretched by the scale effect */}
    <div style={{opacity: S.ease('pat', 14)}}>
      <div style={{position: 'absolute', left: X5 - sh, top: Y, width: xa * TS, height: Hh, overflow: 'hidden'}}>{tpl(0)}</div>
      <Fx x={X5 + (xa + WB5 / 2) * TS - (WB5 * TS * K12) / 2 - 4} y={Y} w={WB5 * TS * K12 + 8} h={Hh} effects={[scaleFx({scale: k, horizontal: true, vertical: false})]}>
        <div style={{position: 'absolute', left: (WB5 * TS * K12) / 2 + 4 - (WB5 * TS) / 2, top: 0, width: WB5 * TS, height: Hh, overflow: 'hidden'}}>{tpl(-xa * TS)}</div>
      </Fx>
      <div style={{position: 'absolute', left: X5 + xb * TS + sh, top: Y, width: (g.w - xb) * TS, height: Hh, overflow: 'hidden'}}>{tpl(-xb * TS)}</div>
    </div>
    {fiveO > 0 ? fives.map(t => <Tile key={'a' + t.v} x={t.st.x} y={t.st.y - 30 * (1 - fiveO)} v={t.v} s={TS} lift={t.st.lift} sx={t.st.sx} sy={t.st.sy} o={S.ease('tuple', 10, t.i * 4) * fiveO} />) : null}
    {long ? twelves.map(t => <Tile key={'b' + t.v} x={t.st.x} y={t.st.y} v={t.v} s={TS} lift={t.st.lift} sx={t.st.sx} sy={t.st.sy} o={S.ease('twelve', 8, 8 + t.i * 2)} />) : null}
    <TerminalCard x={1180} y={200} s={28} at="five" cmdAt={S.at('five', -30)} lines={[{t: REST_TUPLE_OUT[0], at: 'five', d: 4}, {t: REST_LONG_OUT[0], at: 'prints', d: 8}]} />
    <Illus x={1180 + 445} y={330} t="for example" o={S.ease('prints', 10, 8)} />
  </>);
};

// ------------------------------------------------------------------ S0308 Only once
const AMB = REST_AMB.split('\n');
const ZS = 0.9, ZX0 = 660, ZP = 150, ZTY = 590, ZY = 650;
const AMIN = 40, ASUM = AMIN * 2 + (4 * ZP) / ZS;
const ZPRE = 26 + 26.4 + 52.8 + 98;            // plate units from the plate's left edge to the socket's centre, less the first band
const ZPX = ZX0 - (ZPRE + AMIN) * ZS;          // the plate's left edge
const ZP_ = (a: number): Part[] => ['(', {rest: true, w: a}, ', ', {name: 'second'}, ', ', {rest: true, w: ASUM - a}, ')'];
export const S0308: React.FC = () => {
  const S = useS();
  // where the socket sits, as a tile index (fractions between tiles), over time
  const hops: [number, number][] = [[S.at('pat'), 2], [S.at('could'), 1], [S.at('third'), 2], [S.at('any'), 3], [S.at('any', 30), 0], [S.at('any', 60), 4], [S.at('any', 90), 1], [S.at('any', 118), 3], [S.at('cant'), 2.5]];
  let pos = hops[0][1], lo = pos, hi = pos;
  for (let i = 1; i < hops.length; i++) {
    const [f0, v] = hops[i];
    if (S.f < f0) break;
    const u = smooth(cl01((S.f - f0) / 12));
    const prev = hops[i - 1][1];
    pos = lerp(prev, v, u);
  }
  // the range visited so far (for the zigzag trail)
  const steps = 40;
  for (let j = 0; j <= steps; j++) {
    const ff = S.at('could') + ((Math.min(S.f, S.at('cant')) - S.at('could')) * j) / steps;
    if (ff < S.at('could')) continue;
    let p = hops[1][1];
    for (let i = 1; i < hops.length; i++) { const [f0, v] = hops[i]; if (ff < f0) break; p = lerp(hops[i - 1][1], v, smooth(cl01((ff - f0) / 12))); }
    lo = Math.min(lo, p); hi = Math.max(hi, p);
  }
  const a = AMIN + (pos * ZP) / ZS;
  const parts = ZP_(a);
  const g = tplGeom(parts);
  const sx = ZX0 + pos * ZP;
  const trail = S.on('could') ? S.ease('could', 10) * (1 - S.lin('cant', 16)) : 0;
  const q = S.ease('which', 10) * (1 - S.lin('cant', 10));
  const stopped = S.ease('cant', 12);
  const TRY = ZY + (PLATE_H + TAG_H + 16) * ZS + 14, TRH = 44, TRX = ZX0 - 160, TRW = 4 * ZP + 320;
  return (<>
    <H at="amb">Only once</H>
    <CodeLines x={80} y={200} s={26} lines={AMB} o={S.ease('amb', 12)}
      boxes={[{line: 1, from: 4, to: 20, o: S.ease('pat', 10) * (1 - S.lin('says', 10)), color: C.teal}, {line: 1, from: 5, to: 7, o: S.ease('says', 10, 14), color: C.violet}, {line: 1, from: 17, to: 19, o: S.ease('says', 10, 18), color: C.red}]} />
    <CompilerMessage text={E_AMB} x={860} y={200} s={22} at="says" d={6} />
    {N5.map((v, i) => <Tile key={v} x={ZX0 + i * ZP} y={ZTY} v={v} o={S.ease('amb', 10, 8 + i * 4)} dim={stopped * 0.4} />)}
    <Template parts={parts} x={ZPX} y={ZY} s={ZS} o={S.ease('pat', 14)} glow={{1: stopped}} glowColor={C.red} hideTags={false} />
    {/* the question on the socket's tag */}
    {q > 0 ? <div style={{position: 'absolute', left: sx + 84, top: ZY + (PLATE_H + 4) * ZS, fontFamily: mono, fontSize: 40, fontWeight: 800, color: C.gold, opacity: q}}>?</div> : null}
    {/* the zigzag trail along the path the socket has taken, back and forth */}
    {trail > 0 ? <Fx x={TRX} y={TRY} w={TRW} h={TRH} effects={[zigzag({colors: [C.violet, C.gold], direction: 'horizontal', thickness: 5, gap: 9, amplitude: 7, wavelength: 44, maskToSourceAlpha: true})]}>
      <div style={{position: 'absolute', left: ZX0 + lo * ZP - 70 - TRX, top: 6, width: (hi - lo) * ZP + 140, height: TRH - 12, borderRadius: 10, background: '#fff', opacity: trail}} />
    </Fx> : null}
    {stopped > 0 ? <Lab x={sx - 150} y={TRY + 2} w={300} center s={26} c={C.red} o={stopped}>under no tile</Lab> : null}
  </>);
};
