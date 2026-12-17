// Scenes for section 2: Structures (S2-1 … S2-12)
import React from 'react';
import {levels} from '@remotion/effects/levels';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {C, MONO, rgba, useS, H, Svg, In, Arrow, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {LeanCard, Nope, paintLean} from '../lean';
import {Frame, Form, Tile, Stencil, Says, sg, cg, CHi, Cap, Mark, HangTag, slotBox, frameSize, lerp, clamp01, mix, txt, WOOD, hatch, At} from '../motifs';

type K = string | number;
/** 0..1 while a key is on and the next isn't (with a short fade in). */
const win = (S: ReturnType<typeof useS>, a: K, b?: K, dur = 8) => (S.on(a) && (b === undefined || !S.on(b)) ? S.lin(a, dur) : 0);

// ---------------------------------------------------------------- S2-1
export const F04: React.FC = () => {
  const S = useS();
  const O = {x: 210, y: 800}, U = 80;
  const P = {x: O.x + 3 * U, y: O.y - 4 * U};
  const ax = S.ease('9.84s', 16);
  const lx = S.ease('11.52s', 12), ly = S.ease('12.24s', 12);
  const rad = S.ease('17.12s', 16), arc = S.ease('18.00s', 16);
  // the two frames, inside the levels layer
  const FXo = {x: 780, y: 220}; // layer origin
  const cart = S.on('12.96s') ? S.sp('12.96s') : 0, pol = S.on('19.04s') ? S.sp('19.04s') : 0;
  const crush = S.lin('22.24s', 24) * (1 - S.lin('23.52s', 30));
  const fxOn = S.on('22.24s') && !S.on('24.60s');
  const slideBug = S.ease('26.16s', 14) * (1 - S.ease('29.04s', 16)) * 0.5;
  const named = S.on('29.04s') ? S.ease('29.04s', 14) : 0;
  const bug = S.on('26.16s') ? S.lin('26.16s', 10) * (1 - S.lin('33.36s', 12)) : 0;
  const wall = S.ease('32.08s', 16);
  const CY = 290, PY = 660, FXX = 860;
  const tabC = (t: number) => mix(C.slate, C.violet, t);
  return (
    <>
      <H color={C.violet} at="0.20s">Concepts that come in parts</H>
      <Cap at="8.16s" x={110} w={700} y={226} left c={C.dim} s={30}>made of smaller parts</Cap>
      <Svg>
        {ax > 0 ? (
          <g opacity={ax}>
            <line x1={O.x - 30} y1={O.y} x2={O.x + 6 * U * ax} y2={O.y} stroke={C.dim} strokeWidth={3} />
            <line x1={O.x} y1={O.y + 30} x2={O.x} y2={O.y - 5.6 * U * ax} stroke={C.dim} strokeWidth={3} />
            <text x={O.x + 6 * U + 12} y={O.y + 8} fill={C.dim} fontFamily={MONO} fontSize={26}>x</text>
            <text x={O.x - 8} y={O.y - 5.6 * U - 14} fill={C.dim} fontFamily={MONO} fontSize={26}>y</text>
            {[1, 2, 3, 4, 5].map(i => <line key={i} x1={O.x + i * U} y1={O.y - 6} x2={O.x + i * U} y2={O.y + 6} stroke={C.dim} strokeWidth={2} />)}
            {[1, 2, 3, 4, 5].map(i => <line key={'v' + i} x1={O.x - 6} y1={O.y - i * U} x2={O.x + 6} y2={O.y - i * U} stroke={C.dim} strokeWidth={2} />)}
          </g>
        ) : null}
        {lx > 0 ? <line x1={O.x} y1={O.y} x2={O.x + 3 * U * lx} y2={O.y} stroke={C.gold} strokeWidth={5} strokeDasharray="10 8" /> : null}
        {lx > 0 ? <text x={O.x + 1.5 * U} y={O.y + 44} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={28} fontWeight={700} opacity={lx}>x = 3</text> : null}
        {ly > 0 ? <line x1={P.x} y1={O.y} x2={P.x} y2={O.y - 4 * U * ly} stroke={C.gold} strokeWidth={5} strokeDasharray="10 8" /> : null}
        {ly > 0 ? <text x={P.x + 16} y={O.y - 2 * U + 10} fill={C.gold} fontFamily={MONO} fontSize={28} fontWeight={700} opacity={ly}>y = 4</text> : null}
        {ly >= 1 ? <circle cx={P.x} cy={P.y} r={10} fill={C.text} /> : null}
        {ly >= 1 ? <text x={P.x + 18} y={P.y - 14} fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700}>(3, 4)</text> : null}
        {rad > 0 ? <line x1={O.x} y1={O.y} x2={lerp(O.x, P.x, rad)} y2={lerp(O.y, P.y, rad)} stroke={C.text} strokeWidth={5} /> : null}
        {rad > 0 ? <text x={(O.x + P.x) / 2 - 92} y={(O.y + P.y) / 2 - 6} fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700} opacity={rad}>r = 5</text> : null}
        {arc > 0 ? (() => {
          const R = 90, a1 = Math.atan2(4, 3) * arc;
          return (
            <g>
              <path d={`M${O.x + R},${O.y} A${R},${R} 0 0 0 ${O.x + R * Math.cos(a1)},${O.y - R * Math.sin(a1)}`} fill="none" stroke={C.text} strokeWidth={4} />
              <text x={O.x + R + 16} y={O.y - 22} fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700} opacity={arc}>θ</text>
            </g>
          );
        })() : null}
      </Svg>
      {S.on('11.52s') ? <Illus x={150} y={880} t="for example" at="11.52s" /> : null}
      {/* the two frames, under the levels crush */}
      <Fx x={FXo.x} y={FXo.y} w={1100} h={760} effects={fxOn ? [levels({outputBlack: 0.42 * crush, outputWhite: 1 - 0.5 * crush, gamma: 1})] : []}>
        <Frame x={FXX - FXo.x} y={CY - FXo.y} tab="Cartesian" tabC={tabC(named)} c={C.violet} o={Math.min(1, cart * 1.4)} sw={190} vs={40} slots={[{n: 'x', v: '3.0'}, {n: 'y', v: '4.0'}]} />
        <Frame x={FXX - FXo.x + slideBug * 160} y={PY - FXo.y} tab="Polar" tabC={tabC(named)} c={C.violet} o={Math.min(1, pol * 1.4)} sw={190} vs={40} slots={[{n: 'r', v: '5.0'}, {n: 'θ', v: '0.93'}]} />
      </Fx>
      {/* the bug: a slot that expects a Cartesian point */}
      {bug > 0 ? (
        <At x={1460} y={PY} o={bug}>
          <div style={{position: 'absolute', left: 0, top: -46, ...txt(26, 600, C.dim)}}>expects a Cartesian point</div>
          <div style={{width: 360, height: frameSize(2, 190).h, boxSizing: 'border-box', borderRadius: 14, border: `3px dashed ${C.dim}`}} />
        </At>
      ) : null}
      <Mark x={1398} y={PY + 60} ok={false} o={bug} />
      <HangTag x={FXX + 80} y={CY + 166} t="Cartesian" o={named} len={40} />
      <HangTag x={FXX + 80} y={PY + 166} t="Polar" o={named} len={40} />
      {S.on('29.04s') ? <Illus x={FXX + 300} y={CY + 224} t="for example" at="29.04s" /> : null}
      {wall > 0 ? <div style={{position: 'absolute', left: FXX - 40, top: 590, width: 560 * wall, height: 6, borderRadius: 3, background: C.slate}} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-2
export const F05: React.FC = () => {
  const S = useS();
  const X = 420, Y = 250, s = 44, cw = s * 0.6, TX = X + 40, RS = 140;
  const rowT = (i: number) => Y + 30 + i * RS;
  const rows: {t: string; at: K; dot?: number}[] = [
    {t: '#check 1.2', at: '9.36s', dot: 8}, {t: '#check -454.2123215', at: '9.36s', dot: 11}, {t: '#check 0.0', at: '9.36s', dot: 8},
    {t: '#check 0', at: '16.64s'}, {t: '#check (0 : Float)', at: '23.68s'},
  ];
  const dotGlow = S.on('9.36s') ? S.lin('9.36s', 10, 6) : 0;
  const tags: {i: number; col: number; t: string; at: K}[] = [
    {i: 0, col: 8.5, t: '1.2 : Float', at: '11.36s'}, {i: 1, col: 11.5, t: '-454.2123215 : Float', at: '12.84s'}, {i: 2, col: 8.5, t: '0.0 : Float', at: '14.24s'},
    {i: 3, col: 8, t: '0 : Nat', at: '19.04s'}, {i: 4, col: 13.5, t: '0 : Float', at: '26.28s'},
  ];
  const annot = S.on('25.64s') ? S.lin('25.64s', 8) : 0;
  return (
    <>
      {S.on('7.28s') ? <H color={C.teal} at="7.28s"><span style={{color: C.teal}}>Float</span></H> : null}
      <In at="9.36s" x={X} y={Y} w={1080} h={RS * 5 + 30}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
      </In>
      {rows.map((r, i) => {
        if (!S.on(r.at)) return null;
        const p = S.ease(r.at, 12, i < 3 ? i * 4 : 0);
        return (
          <div key={i} style={{position: 'absolute', left: TX, top: rowT(i) + (1 - p) * 12, opacity: p, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', lineHeight: 1.3, color: C.text}}>
            {r.dot !== undefined ? <span style={{position: 'absolute', left: r.dot * cw - 4, top: 4, width: cw + 8, height: s * 1.15, borderRadius: 8, background: rgba(C.gold, 0.3 * dotGlow), boxShadow: `0 0 16px ${rgba(C.gold, 0.6 * dotGlow)}`}} /> : null}
            {i === 4 ? <span style={{position: 'absolute', left: 10 * cw - 4, top: 4, width: 7 * cw + 8, height: s * 1.15, borderRadius: 8, background: rgba(C.teal, 0.25 * annot), border: `2px solid ${rgba(C.teal, annot)}`}} /> : null}
            <span style={{position: 'relative'}}>{paintLean(r.t, i)}</span>
          </div>
        );
      })}
      {tags.map((t, k) => S.on(t.at) ? (
        <HangTag key={k} x={TX + t.col * cw} y={rowT(t.i) + s * 1.08} t={t.t} len={22} s={30} o={S.lin(t.at, 8)} swing={Math.sin(clamp01(S.lin(t.at, 24)) * Math.PI * 2) * 6 * (1 - S.lin(t.at, 24))} />
      ) : null)}
      <Cap at="19.04s" d={6} x={TX + 500} w={520} y={rowT(3) + 8} left c={C.dim} s={32}>no decimal point: a Nat</Cap>
      <Cap at="26.28s" d={4} x={TX + 620} w={380} y={rowT(4) + 8} left c={C.green} s={32} w8={700}>annotate it</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-3
export const F06: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 28;
  const g = cg(X, Y, s);
  const FX0 = 1160, FY0 = 360, sw = 190;
  const fs = frameSize(2, sw);
  // the declaration's outline lifting off as a form
  const lift = S.ease('10.00s', 18);
  const formO = S.on('10.00s') ? S.lin('10.00s', 8, 14) : 0;
  const drop = (k: K) => (S.on(k) ? S.ease(k, 10) : 0);
  const dx = drop('16.80s'), dy = drop('17.68s');
  const toFrame = S.on('17.68s') ? S.lin('17.68s', 14, 10) : 0;
  const tabP = S.lin('17.68s', 16, 16);
  const xLift = S.on('28.96s') ? S.ease('28.96s', 10) : 0;
  const sx0 = slotBox(0, sw), sx1 = slotBox(1, sw);
  return (
    <>
      <H color={C.violet} at="0.20s">Declaring a structure</H>
      <LeanCard x={X} y={Y} w={880} s={s} at="2.72s" lines={[
        'structure Point where', {t: '  x : Float', at: '6.56s'}, {t: '  y : Float', at: '8.08s'}, {t: '', at: '14.68s'},
        {t: 'def origin : Point := { x := 0.0, y := 0.0 }', at: '14.68s'}, {t: '', at: 's2'}, {t: '#eval origin', at: 's2'}, {t: '#eval origin.x', at: '25.44s'},
      ]} />
      <CHi g={g} l={1} a={10} b={15} c={C.teal} kind="ring" o={win(S, '4.08s', '6.56s')} />
      <CHi g={g} l={8} a={12} b={13} c={C.gold} o={S.on('25.44s') ? S.lin('25.44s', 8, 6) : 0} />
      {/* the outline in flight */}
      {lift > 0 && lift < 1 ? (
        <div style={{position: 'absolute', left: lerp(X, FX0, lift), top: lerp(Y, FY0, lift), width: lerp(420, fs.w, lift), height: lerp(140, fs.h, lift), borderRadius: 12, border: `3px dashed ${rgba(WOOD, 0.8)}`}} />
      ) : null}
      <Form x={FX0} y={FY0} fields={['x', 'y']} sw={sw} stamp="Point" o={formO * (1 - toFrame)} />
      {S.on('10.00s') ? <Illus x={FX0} y={FY0 + fs.h + 30} at="10.00s" /> : null}
      <Tile x={FX0 + sx0.x + 30} y={FY0 + sx0.y + 8 - (1 - dx) * 120} w={130} v="0.0" o={dx * (1 - toFrame)} />
      <Tile x={FX0 + sx1.x + 30} y={FY0 + sx1.y + 8 - (1 - dy) * 120} w={130} v="0.0" o={dy * (1 - toFrame)} />
      <Frame x={FX0} y={FY0} sw={sw} vs={40} tabP={tabP} o={toFrame} slots={[{n: 'x', v: '0.0', vdy: -10 * xLift, lit: xLift}, {n: 'y', v: '0.0'}]} />
      <Says x={g.col(22) - (s * 0.7 + 2)} y={g.line(8) + g.lh + 34} w={640} s={s} at="22.56s" rows={[{t: '{ x := 0.000000, y := 0.000000 }'}, {t: '0.000000', at: '30.56s'}]} minRows={2} />
    </>
  );
};

// ---------------------------------------------------------------- S2-4
export const F07: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 28;
  const g = cg(X, Y, s);
  const FXp = 300, Y1 = 590, Y2 = 800, sw = 160;
  const glue = S.on('20.32s') ? S.ease('20.32s', 7) : 0;
  const sqx = S.on('20.56s') ? S.lin('20.56s', 8) : 0, sqy = S.on('21.12s') ? S.lin('21.12s', 8) : 0;
  const f1 = S.on('15.84s') ? S.sp('15.84s') : 0, f2 = S.on('18.08s') ? S.sp('18.08s') : 0;
  const v = (a: string, b: string, t: number) => (t < 0.5 ? a : b);
  return (
    <>
      <H color={C.blue} at="0.20s">Functions on points</H>
      <LeanCard x={X} y={Y} w={1100} s={s} at="1.04s" lines={[
        'def addPoints (p1 : Point) (p2 : Point) : Point :=', '  { x := p1.x + p2.x, y := p1.y + p2.y }', {t: '', at: 's2'},
        {t: '#eval addPoints { x := 1.5, y := 32 } { x := -8, y := 0.2 }', at: 's2'},
      ]} />
      <CHi g={g} l={1} a={4} b={13} c={C.blue} kind="under" o={S.on('1.04s') ? S.lin('1.04s', 10, 8) : 0} />
      <CHi g={g} l={2} a={9} b={20} o={win(S, '6.64s', '10.80s')} />
      <CHi g={g} l={2} a={27} b={38} o={win(S, '10.80s', '13.28s')} />
      <CHi g={g} l={2} a={2} b={3} kind="ring" o={win(S, '13.28s', 's1')} />
      <CHi g={g} l={2} a={39} b={40} kind="ring" o={win(S, '13.28s', 's1')} />
      {/* the glue-up */}
      <div style={{position: 'absolute', left: FXp - 110, top: Y1 + 70, opacity: f1 * (1 - glue), ...txt(36, 700, C.blue, true)}}>p1</div>
      <div style={{position: 'absolute', left: FXp - 110, top: lerp(Y2, Y1, glue) + 70, opacity: f2 * (1 - glue), ...txt(36, 700, C.blue, true)}}>p2</div>
      <Frame x={FXp} y={Y1} sw={sw} o={f1} slots={[{n: 'x', v: v('1.5', '-6.5', sqx), lit: sqx * (1 - sqx)}, {n: 'y', v: v('32', '32.2', sqy)}]} />
      <Frame x={FXp} y={lerp(Y2, Y1, glue)} sw={sw} o={f2 * (1 - glue * 0.999)} slots={[{n: 'x', v: '-8'}, {n: 'y', v: '0.2'}]} />
      {glue > 0 ? <div style={{position: 'absolute', left: FXp - 14, top: Y1 - 50, width: frameSize(2, sw).w + 28, height: frameSize(2, sw).h + 64, borderRadius: 18, border: `2px solid ${rgba(WOOD, 0.5 * glue)}`, background: hatch(0.05 * glue)}} /> : null}
      {S.on('20.32s') ? <Illus x={FXp} y={Y1 + 200} at="20.32s" /> : null}
      <Mark x={FXp + frameSize(2, sw).w + 30} y={Y1 + 80} o={S.on('26.40s') ? S.lin('26.40s', 8) : 0} />
      <Says x={900} y={620} w={720} s={s} at="24.00s" rows={[{t: '{ x := -6.500000, y := 32.200000 }'}]} />
    </>
  );
};

// ---------------------------------------------------------------- S2-5
export const F08: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 26;
  const g = cg(X, Y, s);
  const U = 95, GX = (u: number) => 170 + u * U, GY = (v: number) => 500 + (3 - v) * U;
  const A = {x: GX(1), y: GY(2)}, B = {x: GX(5), y: GY(-1)}, Cn = {x: GX(5), y: GY(2)};
  const grid = S.on('10.80s') ? S.lin('10.80s', 12) : 0;
  const pB = S.on('12.00s') ? S.sp('12.00s') : 0;
  const t4 = S.ease('14.72s', 18), t3 = S.ease('16.56s', 14), t5 = S.ease('18.48s', 18);
  const sqr = S.on('19.44s') ? S.sp('19.44s', 0, {damping: 12}) : 0;
  const tape = (x1: number, y1: number, x2: number, y2: number, p: number, units: number, read: string, lx: number, ly: number, c: string = C.slate) => {
    if (p <= 0) return null;
    const ex = lerp(x1, x2, p), ey = lerp(y1, y2, p), L = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1);
    return (
      <g>
        <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={rgba(c, 0.85)} strokeWidth={14} strokeLinecap="butt" />
        {Array.from({length: units * 4 + 1}, (_, k) => {
          const d = (k / (units * 4)) * L;
          if (d > L * p) return null;
          const px = x1 + Math.cos(ang) * d, py = y1 + Math.sin(ang) * d, big = k % 4 === 0;
          return <line key={k} x1={px - Math.sin(ang) * 7} y1={py + Math.cos(ang) * 7} x2={px + Math.sin(ang) * (big ? -7 : 0)} y2={py - Math.cos(ang) * (big ? 7 : 0)} stroke={C.bg} strokeWidth={2} />;
        })}
        <rect x={x1 - 18} y={y1 - 18} width={36} height={36} rx={8} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
        {p >= 1 ? <text x={lx} y={ly} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={44} fontWeight={700}>{read}</text> : null}
      </g>
    );
  };
  return (
    <>
      <H color={C.blue} at="0.20s">The distance between two points</H>
      <LeanCard x={X} y={Y} w={1060} s={s} at="2.00s" lines={[
        'def distance (p1 : Point) (p2 : Point) : Float :=', '  Float.sqrt (((p2.x - p1.x) ^ 2.0) + ((p2.y - p1.y) ^ 2.0))', {t: '', at: '22.68s'},
        {t: '#eval distance { x := 1.0, y := 2.0 } { x := 5.0, y := -1.0 }', at: '22.68s'},
      ]} />
      <CHi g={g} l={2} a={16} b={27} o={win(S, '4.64s', '7.12s')} />
      <CHi g={g} l={2} a={40} b={51} o={win(S, '4.64s', '7.12s')} />
      <CHi g={g} l={2} a={29} b={34} o={win(S, '7.12s', '8.12s')} />
      <CHi g={g} l={2} a={53} b={58} o={win(S, '7.12s', '8.12s')} />
      <CHi g={g} l={2} a={36} b={37} o={win(S, '8.12s', '9.60s')} />
      <CHi g={g} l={2} a={2} b={12} o={win(S, '9.60s', 's1')} />
      <Svg>
        {grid > 0 ? (
          <g opacity={grid}>
            {Array.from({length: 7}, (_, u) => <line key={'x' + u} x1={GX(u)} y1={GY(3)} x2={GX(u)} y2={GY(-2)} stroke={C.line} strokeWidth={u === 0 ? 3 : 1.5} />)}
            {Array.from({length: 6}, (_, k) => <line key={'y' + k} x1={GX(0)} y1={GY(3 - k)} x2={GX(6)} y2={GY(3 - k)} stroke={C.line} strokeWidth={3 - k === 0 ? 3 : 1.5} />)}
            <circle cx={A.x} cy={A.y} r={11} fill={C.text} />
            <text x={A.x - 16} y={A.y - 22} textAnchor="end" fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700}>(1, 2)</text>
          </g>
        ) : null}
        {pB > 0 ? <g opacity={pB}><circle cx={B.x} cy={B.y} r={11} fill={C.text} /><text x={B.x + 18} y={B.y + 44} fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700}>(5, −1)</text></g> : null}
        {tape(A.x, A.y, Cn.x, Cn.y, t4, 4, '4', (A.x + Cn.x) / 2, A.y - 26)}
        {tape(Cn.x, Cn.y, B.x, B.y, t3, 3, '3', Cn.x + 66, (Cn.y + B.y) / 2 + 14)}
        {t3 >= 1 ? <path d={`M${Cn.x - 30},${Cn.y} L${Cn.x - 30},${Cn.y + 30} L${Cn.x},${Cn.y + 30}`} fill="none" stroke={C.text} strokeWidth={3} /> : null}
        {tape(A.x, A.y, B.x, B.y, t5, 5, '5', (A.x + B.x) / 2 - 40, (A.y + B.y) / 2 + 40, C.gold)}
        {/* the try square dropped into the corner */}
        {sqr > 0 ? (
          <g opacity={Math.min(1, sqr * 1.5)} transform={`translate(0,${(1 - sqr) * -60})`}>
            <rect x={Cn.x + 8} y={Cn.y - 8} width={26} height={170} rx={4} fill={rgba(WOOD, 0.35)} stroke={WOOD} strokeWidth={2.5} />
            <rect x={Cn.x - 150} y={Cn.y - 26} width={184} height={18} rx={2} fill={rgba(C.slate, 0.5)} stroke={C.slate} strokeWidth={2} />
          </g>
        ) : null}
      </Svg>
      {S.on('14.72s') ? <Illus x={GX(0)} y={GY(-2) + 22} at="14.72s" /> : null}
      <Cap at="19.44s" x={880} w={900} y={520} left it={false} w8={700} s={40} c={C.text}>3, 4, 5: the corner is square</Cap>
      <Cap at="19.44s" d={8} x={880} w={900} y={576} left c={C.dim} s={30}>the check a carpenter uses to set a corner</Cap>
      <Says x={880} y={680} w={460} s={30} at="22.68s" rows={[{t: '5.000000'}]} />
    </>
  );
};

// ---------------------------------------------------------------- S2-6
export const F09: React.FC = () => {
  const S = useS();
  const s = 26;
  const PF = {x: 620, y: 260}, QF = {x: 620, y: 450}, sw = 120;
  const pw = frameSize(2, sw);
  const CK = {x: 100, y: 660};
  const gk = cg(CK.x, CK.y, s);
  // the loose part: lifts off the #check braces, hovers between the forms, then seats in Point's
  const lift = S.ease('11.20s', 24);
  const bob = S.on('15.40s') ? Math.sin((S.f - S.at('15.40s')) / 14) : 0;
  const hover = {x: 1130, y: (PF.y + QF.y) / 2 + 20 + bob * 70 * (1 - S.ease('25.40s', 8))};
  const seat = S.ease('25.40s', 22);
  const px = lerp(lerp(gk.col(7), hover.x, lift), PF.x, seat), py = lerp(lerp(gk.line(1) - 40, hover.y, lift), PF.y, seat);
  const mark = S.on('24.80s') ? S.lin('24.80s', 14) : 0;
  const inside = S.ease('29.28s', 16);
  const settle = S.on('30.96s') ? S.lin('30.96s', 10) : 0;
  const partW = pw.w + 150 * inside;
  return (
    <>
      <H color={C.violet} at="0.20s">Same field names, which structure?</H>
      <LeanCard x={100} y={250} w={460} s={s} lines={['structure Point where', '  x : Float', '  y : Float']} at="0.30s" />
      <Form x={PF.x} y={PF.y} fields={['x', 'y']} sw={sw} stamp="Point" o={S.lin('0.30s', 10)} />
      <LeanCard x={100} y={430} w={460} s={s} at="3.20s" lines={['structure Point3D where', '  x : Float', '  y : Float', '  z : Float']} hl={[{at: '6.80s', a: 4, b: 4, c: C.gold, until: 's1'}]} />
      <Form x={QF.x} y={QF.y} fields={['x', 'y', 'z']} sw={sw} stamp="Point3D" o={S.on('3.20s') ? S.lin('3.20s', 10) : 0} lit={[0, 0, win(S, '6.80s', 's1')]} />
      <LeanCard x={CK.x} y={CK.y} w={720} s={s} at="11.20s" lines={[
        '#check { x := 0.0, y := 0.0 }', {t: '#check ({ x := 0.0, y := 0.0 } : Point)', at: '24.80s'}, {t: '#check { x := 0.0, y := 0.0 : Point}', at: '29.28s'},
      ]} />
      {/* the loose two-slot part, unmarked */}
      {S.on('11.20s') ? (
        <div style={{position: 'absolute', left: px, top: py, width: partW, height: pw.h, opacity: S.lin('11.20s', 8)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, border: `3px solid ${rgba(WOOD, 0.9)}`, background: `${hatch(0.14)}, ${rgba('#121419', 0.92)}`}} />
          {[0, 1].map(i => {
            const b = slotBox(i, sw);
            return (
              <React.Fragment key={i}>
                <div style={{position: 'absolute', left: b.x, top: b.y - 32, width: b.w, textAlign: 'center', ...txt(24, 700, C.text, true)}}>{i ? 'y' : 'x'}</div>
                <div style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, background: rgba(C.gold, 0.12), border: `2px solid ${rgba(C.gold, 0.7)}`, boxSizing: 'border-box', ...txt(32, 700, C.gold, true)}}>0.0</div>
              </React.Fragment>
            );
          })}
          {mark > 0 ? (
            <div style={{position: 'absolute', left: lerp(pw.w + 14, pw.w - 6, inside), top: lerp(-48, 84, inside), clipPath: `inset(-10px ${100 - mark * 100}% -10px -10px)`, ...txt(32, 500, C.text, true), fontStyle: 'italic'}}>: Point</div>
          ) : null}
        </div>
      ) : null}
      {/* Point's stamp stays readable over the seated part */}
      {seat > 0 ? (
        <div style={{position: 'absolute', left: PF.x, top: PF.y, width: pw.w, height: pw.h, opacity: seat}}>
          <div style={{position: 'absolute', right: -14, bottom: -18, padding: '2px 12px', borderRadius: 6, background: C.bg, border: `2px solid ${C.teal}`, ...txt(24, 700, C.teal, true)}}>Point</div>
        </div>
      ) : null}
      {S.on('24.80s') ? <Illus x={1110} y={420} t="illustration" at="24.80s" /> : null}
      <Nope x={860} y={CK.y} w={660} at="15.40s" out="s2" msg={['invalid {...} notation,', 'expected type is not known']} plain={<span><b style={{color: C.teal}}>Point</b>, or <b style={{color: C.teal}}>Point3D</b>? Lean can't tell.</span>} plainAt="20.08s" />
      <At x={850} y={gk.line(2) + 2} o={S.on('25.80s') ? S.lin('25.80s', 10) : 0}><span style={{...txt(24, 700, C.teal, true), padding: '1px 10px', borderRadius: 8, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.12)}}>{paintLean(': Point', 'a')}</span></At>
      <At x={850} y={gk.line(3) + 2} o={settle}><span style={{...txt(24, 700, C.teal, true), padding: '1px 10px', borderRadius: 8, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.12)}}>{paintLean(': Point', 'b')}</span></At>
    </>
  );
};

// ---------------------------------------------------------------- S2-7
export const F10: React.FC = () => {
  const S = useS();
  const OX = 900, NX = 1300, FY = 300, sw = 130;
  const old = S.on('2.48s') ? S.sp('2.48s') : 0, neu = S.on('8.64s') ? S.sp('8.64s') : 0;
  const strike = S.on('5.12s') ? S.ease('5.12s', 14, 16) : 0;
  const copyY = S.ease('11.52s', 16);
  const newX = S.on('15.36s') ? S.lin('15.36s', 8) : 0;
  const fxOn = S.on('19.04s') && !S.on('21.60s');
  const rough = Math.sin(Math.PI * clamp01(S.lin('19.04s', 77)));
  const third = S.on('20.40s') ? S.ease('20.40s', 14) : 0;
  const brk = S.on('23.04s') ? S.lin('23.04s', 8) : 0;
  const wrong = S.on('27.60s') ? S.ease('27.60s', 14) * (1 - S.lin('s2', 12)) : 0;
  const longw = S.on('29.36s') ? S.ease('29.36s', 16) : 0;
  const dimTop = S.on('36.96s') ? S.lin('36.96s', 12) : 0;
  const g1 = cg(100, 250, 30), g2 = cg(100, 640, 30);
  const sc = (X: number, i: number) => X + slotBox(i, sw).x + sw / 2;
  const top = FY + slotBox(0, sw).y - 4, bot = FY + slotBox(0, sw).y + FR_SH + 4;
  return (
    <>
      <H color={C.violet} at="0.20s">Updating means copying</H>
      {/* the old point, and the caption for other languages */}
      <Frame x={OX} y={FY} sw={sw} o={old} slots={[{n: 'x', v: '4.3'}, {n: 'y', v: '3.4'}]} />
      <div style={{position: 'absolute', left: OX - 80, top: FY + 60, opacity: old, ...txt(40, 700, C.blue, true)}}>p</div>
      {S.on('2.48s') ? <Illus x={OX} y={FY + 190} t="for example" at="2.48s" /> : null}
      {S.on('5.12s') ? (
        <div style={{position: 'absolute', left: 100, top: 470, opacity: S.lin('5.12s', 10) * (1 - 0.4 * strike), ...txt(32, 600, C.dim)}}>
          elsewhere: overwrite x in place
          <div style={{position: 'absolute', left: -6, top: '52%', height: 4, width: `calc(${strike * 100}% + 12px)`, background: C.dim, borderRadius: 2}} />
        </div>
      ) : null}
      <Svg>
        <Arrow x1={sc(OX, 1)} y1={top} x2={sc(NX, 1)} y2={top} at="11.52s" color={mix(C.gold, C.red, wrong)} w={4} bend={-70} out="27.60s" />
        {wrong > 0 ? <g opacity={wrong}>
          <Arrow x1={sc(OX, 0)} y1={top} x2={sc(NX, 1)} y2={top} at="27.60s" color={C.red} w={4} bend={-150} />
          <Arrow x1={sc(OX, 1)} y1={bot} x2={sc(NX, 0)} y2={bot} at="27.60s" color={C.red} w={4} bend={70} />
        </g> : null}
      </Svg>
      {/* the written-out update and the copy it builds, roughened while it reads as fragile */}
      <Fx x={0} y={220} w={1920} h={360} effects={fxOn ? [roughenEdges({amount: clamp01(rough), border: 22, scale: 0.08, seed: 231})] : []}>
        <div style={{position: 'absolute', left: 0, top: -220, width: 1920, height: 1080, opacity: 1 - 0.6 * dimTop}}>
          <LeanCard x={100} y={250} w={680} s={30} at="14.40s" lines={['def zeroX (p : Point) : Point :=', '  { x := 0, y := p.y }']} />
          <CHi g={g1} l={2} a={4} b={10} o={win(S, '15.36s', '16.64s')} />
          <CHi g={g1} l={2} a={12} b={21} o={win(S, '16.64s', 's1')} />
          <Frame x={NX} y={FY} sw={sw} o={neu} slots={[
            {n: 'x', v: wrong > 0.5 ? '3.4' : '0', vo: wrong > 0.5 ? 1 : newX, vc: wrong > 0.5 ? C.red : C.gold},
            {n: 'y', v: wrong > 0.5 ? '4.3' : '3.4', vo: wrong > 0.5 ? 1 : copyY, vc: wrong > 0.5 ? C.red : C.gold}]} />
        </div>
      </Fx>
      {/* Point's form grows a field; the two-slot copy no longer fits it */}
      <Form x={NX} y={560} fields={['x', 'y', 'new field']} sw={sw} stamp="Point" o={third} bad={[0, 0, brk]} />
      {S.on('20.40s') ? <Illus x={NX} y={760} at="20.40s" /> : null}
      <Cap at="23.04s" x={NX + 2 * (sw + 18) + 10} w={170} y={762} c={C.red} s={28} it={false} w8={700}>nothing fits</Cap>
      {longw > 0 ? (
        <div style={{position: 'absolute', left: g1.col(22) + 10, top: g1.line(2) + 6, width: (780 - 24 - g1.col(22)) * longw, height: 30, opacity: Math.min(1, longw * 2)}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 13, height: 3, background: C.dim}} />
          <div style={{position: 'absolute', right: -2, top: 5, width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderLeft: `14px solid ${C.dim}`}} />
        </div>
      ) : null}
      <Cap at="29.36s" d={6} x={460} w={320} y={g1.line(2) + 50} left c={C.dim} s={28}>long-winded</Cap>
      {/* the shorthand, on a clean jig */}
      {S.on('31.52s') ? <div style={{position: 'absolute', left: 80, top: 630 + 140, width: 800, height: 22, borderRadius: 4, opacity: S.lin('31.52s', 10), border: `2px solid ${rgba(WOOD, 0.7)}`, background: hatch(0.16)}} /> : null}
      {S.on('31.52s') ? <div style={{position: 'absolute', left: 80, top: 630, width: 22, height: 160, borderRadius: 4, opacity: S.lin('31.52s', 10), border: `2px solid ${rgba(WOOD, 0.7)}`, background: hatch(0.16)}} /> : null}
      {S.on('31.52s') ? <Illus x={680} y={810} at="31.52s" /> : null}
      <LeanCard x={110} y={640} w={760} s={30} at="31.52s" from="right" border={rgba(C.green, 0.8)} lines={['def zeroX (p : Point) : Point :=', '  { p with x := 0 }']} hl={[{at: '31.52s', a: 1, b: 2, c: C.green}]} />
      <CHi g={cg(110, 640, 30)} l={2} a={4} b={5} c={C.blue} kind="ring" o={win(S, '32.96s', '34.88s')} />
      <CHi g={cg(110, 640, 30)} l={2} a={6} b={10} c={C.violet} kind="ring" o={win(S, '34.88s', '36.96s')} />
      <CHi g={cg(110, 640, 30)} l={2} a={11} b={17} o={S.on('36.96s') ? S.lin('36.96s', 8) : 0} />
    </>
  );
};
const FR_SH = 92;

// ---------------------------------------------------------------- S2-8
export const F11: React.FC = () => {
  const S = useS();
  const OX = 840, NX = 1380, FY = 300, sw = 150;
  const fw = frameSize(2, sw);
  const fo = S.on('4.88s') ? S.sp('4.88s') : 0;
  const v1 = S.on('4.88s') ? S.lin('4.88s', 8, 4) : 0, v2 = S.on('6.56s') ? S.lin('6.56s', 8) : 0;
  const hold = S.on('9.88s') ? S.lin('9.88s', 10) : 0;
  const nf = S.on('11.36s') ? S.sp('11.36s') : 0;
  const zero = S.on('12.56s') ? S.lin('12.56s', 8) : 0;
  const share = S.ease('15.40s', 18);
  const bright = S.on('30.00s') ? Math.sin(Math.PI * clamp01(S.lin('30.00s', 30))) : 0;
  const yNew = {x: NX + slotBox(1, sw).x + sw / 2, y: FY + slotBox(1, sw).y + FR_SH}, yOld = {x: OX + slotBox(1, sw).x + sw / 2, y: FY + slotBox(1, sw).y + FR_SH};
  const CX = 100, CY = 690, s = 26;
  const gc = cg(CX, CY, s);
  const SY = gc.line(1) - 44, SX = 690;
  const gs = sg(SX, SY, s);
  const lay = S.on('25.52s') ? S.ease('25.52s', 20) : 0;
  return (
    <>
      <H color={C.green} at="0.20s">The original stays put</H>
      <LeanCard x={100} y={260} w={560} s={28} at="3.12s" lines={['def fourAndThree : Point :=', '  { x := 4.3, y := 3.4 }']} />
      {hold > 0 ? <div style={{position: 'absolute', left: OX - 14, top: FY - 56, width: fw.w + 28, height: fw.h + 70, borderRadius: 18, border: `3px solid ${rgba(C.green, 0.55 * hold)}`}} /> : null}
      <Frame x={OX} y={FY} sw={sw} o={fo} slots={[{n: 'x', v: '4.3', vo: v1}, {n: 'y', v: '3.4', vo: v2, lit: bright}]} />
      <Svg>
        <Arrow x1={OX + fw.w + 26} y1={FY + 90} x2={NX - 30} y2={FY + 90} at="8.56s" color={C.blue} w={5} />
        {share > 0 ? (
          <path d={`M${yNew.x},${yNew.y + 4} C${yNew.x},${yNew.y + 120} ${yOld.x},${yOld.y + 120} ${yOld.x},${yOld.y + 4}`} fill="none" stroke={C.green} strokeWidth={4 + 3 * bright} strokeDasharray="900" strokeDashoffset={900 * (1 - share)} opacity={0.85 + 0.15 * bright} />
        ) : null}
      </Svg>
      {S.on('8.56s') ? <div style={{position: 'absolute', left: OX + fw.w + 26, width: NX - 30 - OX - fw.w - 26, top: FY + 36, textAlign: 'center', opacity: S.lin('8.56s', 10), ...txt(30, 700, C.blue, true)}}>zeroX</div> : null}
      <Frame x={NX} y={FY} sw={sw} o={nf} slots={[{n: 'x', v: '0.0', vo: zero}, {n: 'y'}]} />
      {share > 0 ? <div style={{position: 'absolute', left: (yNew.x + yOld.x) / 2 - 250, width: 500, top: yNew.y + 90, textAlign: 'center', ...txt(30, 700, C.green), fontStyle: 'italic', opacity: share * (1 - S.lin('30.00s', 10))}}>shared, not copied</div> : null}
      {S.on('30.00s') ? <div style={{position: 'absolute', left: (yNew.x + yOld.x) / 2 - 300, width: 600, top: yNew.y + 90, textAlign: 'center', ...txt(30, 700, C.green), fontStyle: 'italic', opacity: S.lin('30.00s', 10, 6)}}>the new, in terms of the old</div> : null}
      <Cap at="19.00s" x={OX} w={NX + fw.w - OX} y={FY + 296} s={30} c={C.dim}>nothing is overwritten</Cap>
      <LeanCard x={CX} y={CY} w={560} s={s} at="20.80s" lines={['#eval fourAndThree', {t: '#eval zeroX fourAndThree', at: '22.00s'}, {t: '#eval fourAndThree', at: '23.84s'}]} />
      <Says x={SX} y={SY} w={620} s={s} at="20.80s" minRows={3} rows={[{t: '{ x := 4.300000, y := 3.400000 }'}, {t: '{ x := 0.000000, y := 3.400000 }', at: '22.00s'}, {t: '{ x := 4.300000, y := 3.400000 }', at: '23.84s'}]} />
      {lay > 0 ? <div style={{position: 'absolute', left: gs.col(0), top: lerp(gs.line(3), gs.line(1), lay) - (Math.sin(Math.PI * lay) * 26), fontFamily: MONO, fontSize: s, lineHeight: `${gs.lh}px`, whiteSpace: 'pre', color: C.text, opacity: 0.85, textShadow: `0 0 10px ${rgba(C.green, 0.6)}`}}>{paintLean('{ x := 4.300000, y := 3.400000 }', 'lay')}</div> : null}
      <Mark x={SX + 640} y={gs.line(1) - 2} o={lay >= 1 ? 1 : 0} s={40} />
      {lay >= 1 ? <div style={{position: 'absolute', left: SX + 692, top: gs.line(1) + 2, ...txt(28, 700, C.green)}}>unchanged</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-9
export const F12: React.FC = () => {
  const S = useS();
  const sk = ['Point(double x, double y) {', '  validate(x, y);', '  this.x = x; this.y = y;', '}'];
  const stepI = S.on('8.56s') ? Math.min(3, Math.floor((S.f - S.at('8.56s')) / 11)) : -1;
  const rej = S.on('12.36s') ? S.lin('12.36s', 6) : 0;
  const skDim = S.on('s2') ? S.lin('s2', 12) : 0;
  const FX0 = 1150, FY0 = 300, sw = 170;
  const fr = S.on('15.68s') ? S.sp('15.68s') : 0;
  const dv = S.on('17.52s') ? S.ease('17.52s', 12) : 0;
  const tabP = S.lin('22.80s', 18);
  const renamed = S.on('37.76s') ? S.lin('37.76s', 10) : 0;
  const CY = 530, s = 26;
  const gS = sg(100, 650, s);
  return (
    <>
      <H color={C.violet} at="0.20s">Constructors just hold data</H>
      {S.on('5.28s') ? (
        <div style={{position: 'absolute', left: 100, top: 250 + (1 - S.ease('5.28s', 14)) * 20, width: 760, opacity: S.lin('5.28s', 10) * (1 - 0.6 * skDim), boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${rgba(C.slate, 0.6)}`, background: rgba(C.slate, 0.06), padding: '14px 0 16px'}}>
          <div style={{...txt(24, 700, C.slate), padding: '0 22px 8px', letterSpacing: 1.5}}>C# / Java</div>
          {sk.map((l, i) => {
            const on = stepI === i && !S.on('12.36s');
            const bad = i === 1 ? rej * (1 - S.lin('13.40s', 12)) : 0;
            return <div key={i} style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: 1.5, whiteSpace: 'pre', color: C.slate, padding: '0 22px', background: bad ? rgba(C.red, 0.3 * bad) : on ? rgba(C.slate, 0.22) : undefined, borderLeft: `5px solid ${bad ? C.red : on ? C.slate : 'transparent'}`}}>{l}</div>;
          })}
        </div>
      ) : null}
      {S.on('5.28s') ? <Illus x={740} y={210} t="sketch" at="5.28s" /> : null}
      {/* the dry fit */}
      <Frame x={FX0} y={FY0} sw={sw} vs={40} o={fr} tab={renamed > 0.5 ? 'Point.point' : 'Point.mk'} tabP={renamed > 0 ? 1 : tabP} glow={renamed * (1 - renamed) * 4}
        slots={[{n: 'x', v: '1.5', vo: dv, vdy: (1 - dv) * -110}, {n: 'y', v: '2.8', vo: dv, vdy: (1 - dv) * -110}]} />
      <Cap at="17.52s" d={10} x={FX0 - 40} w={frameSize(2, sw).w + 80} y={FY0 + 200} c={C.text} s={32}>just holds the parts</Cap>
      {S.on('17.52s') ? <Illus x={FX0} y={FY0 + 256} at="17.52s" /> : null}
      <LeanCard x={100} y={CY} w={760} s={s} at="25.56s" lines={['#check Point.mk 1.5 2.8', {t: '#check (Point.mk)', at: '29.92s'}]} />
      <Says x={100} y={650} w={760} s={s} at="25.56s" minRows={2} rows={[{t: '{ x := 1.5, y := 2.8 } : Point'}, {t: 'Point.mk : Float → Float → Point', at: '29.92s'}]} />
      <CHi g={gS} l={1} a={0} b={1} kind="ring" o={win(S, '27.00s', 's3')} />
      <CHi g={gS} l={1} a={21} b={22} kind="ring" o={win(S, '27.00s', 's3')} />
      <CHi g={gS} l={2} a={11} b={16} c={C.teal} o={win(S, '30.88s', '32.40s')} />
      <CHi g={gS} l={2} a={19} b={24} c={C.teal} o={win(S, '30.88s', '32.40s')} />
      <CHi g={gS} l={2} a={27} b={32} c={C.teal} o={win(S, '32.40s', 's4')} />
      <LeanCard x={1000} y={650} w={560} s={s} at="34.32s" lines={['structure Point where', '  point ::', '  x : Float', '  y : Float']} hl={[{at: '34.32s', a: 2, b: 2, c: C.violet}]} />
      <CHi g={cg(1000, 650, s)} l={2} a={8} b={10} c={C.violet} kind="ring" o={S.on('36.40s') ? S.lin('36.40s', 8) : 0} />
      <Cap at="37.76s" d={6} x={1000} w={820} y={850} left c={C.dim} s={28}>now Point.point instead of Point.mk</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-10
export const F13: React.FC = () => {
  const S = useS();
  const s = 28;
  const gc = cg(100, 260, s);
  const FX0 = 1300, FY0 = 330, sw = 160;
  const fo = S.on('s1') ? S.sp('s1') : 0;
  const jaw = S.ease('10.88s', 22, 6);
  const sx = FX0 + slotBox(0, sw).x, sy = FY0 + slotBox(0, sw).y;
  const jL = sx - 8, jR = lerp(sx + sw + 220, sx + sw + 8, jaw);
  const beamY = FY0 + 236;
  const read = S.on('13.76s') ? S.lin('13.76s', 8) : 0;
  const gA = cg(100, 720, s), gB = cg(800, 720, s);
  const arc = S.ease('22.40s', 16);
  return (
    <>
      <H color={C.blue} at="0.20s">Accessors</H>
      <LeanCard x={100} y={260} w={520} s={s} at="3.00s" lines={['#check (Point.x)', {t: '#check (Point.y)', at: '9.36s'}]} />
      <Says x={650} y={gc.line(1) - 44} w={480} s={s} at="5.44s" minRows={2} rows={[{t: 'Point.x : Point → Float'}, {t: 'Point.y : Point → Float', at: '9.36s'}]} />
      <Frame x={FX0} y={FY0} sw={sw} o={fo} slots={[{n: 'x', v: '0.0', lit: read}, {n: 'y', v: '0.0'}]} />
      <div style={{position: 'absolute', left: FX0 - 150, top: FY0 + 76, opacity: fo, ...txt(34, 700, C.dim, true)}}>origin</div>
      {/* the calipers: a beam, a fixed jaw at the slot's left edge and a sliding jaw that closes on its right */}
      {fo > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, fo * 1.4)}}>
          <Svg>
            <rect x={jL - 120} y={beamY} width={560} height={34} rx={5} fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={3} />
            {Array.from({length: 26}, (_, k) => <line key={k} x1={jL - 100 + k * 20} y1={beamY} x2={jL - 100 + k * 20} y2={beamY + (k % 5 ? 10 : 18)} stroke={C.blue} strokeWidth={2} />)}
            <path d={`M${jL - 12},${beamY} L${jL},${beamY} L${jL},${sy + 30} L${jL - 12},${sy + 46} Z`} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3} />
            <path d={`M${jR},${beamY + 40} L${jR + 46},${beamY + 40} L${jR + 46},${beamY} L${jR + 12},${beamY} L${jR + 12},${sy + 46} L${jR},${sy + 30} Z`} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3} />
            <text x={jL - 116} y={beamY + 80} fill={C.blue} fontFamily={MONO} fontSize={32} fontWeight={700}>Point.x</text>
          </Svg>
          <div style={{position: 'absolute', left: jR + 60, top: beamY - 12, width: 110, height: 58, borderRadius: 8, background: '#0e1014', border: `2px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, C.gold, true)}}>{read > 0 ? <span style={{opacity: read}}>0.0</span> : null}</div>
        </div>
      ) : null}
      {S.on('s1') ? <Illus x={FX0 + 330} y={beamY + 76} at="s1" /> : null}
      <LeanCard x={100} y={720} w={480} s={s} at="15.44s" lines={['#eval origin.x']} />
      <CHi g={gA} l={1} a={12} b={13} c={C.green} o={S.on('22.40s') ? S.lin('22.40s', 8) : 0} />
      <LeanCard x={800} y={720} w={520} s={s} at="20.56s" lines={['#eval Point.x origin']} />
      <CHi g={gB} l={1} a={6} b={13} c={C.green} o={S.on('22.40s') ? S.lin('22.40s', 8, 8) : 0} />
      <Svg>
        {arc > 0 ? <path d={`M${gA.col(12.5)},${gA.line(1) - 4} Q${(gA.col(12.5) + gB.col(9.5)) / 2},${gA.line(1) - 150} ${gB.col(9.5)},${gB.line(1) - 4}`} fill="none" stroke={C.green} strokeWidth={4} strokeDasharray="1000" strokeDashoffset={1000 * (1 - arc)} /> : null}
      </Svg>
      <Cap at="22.40s" d={8} x={gA.col(12) - 100} w={gB.col(10) - gA.col(12) + 200} y={gA.line(1) - 130} c={C.green} s={30} w8={700}>the same call</Cap>
      <Says x={100} y={810} w={300} s={s} at="24.16s" rows={[{t: '0.000000'}]} />
      <Says x={800} y={810} w={300} s={s} at="24.16s" rows={[{t: '0.000000'}]} />
    </>
  );
};

// ---------------------------------------------------------------- S2-11
export const F14: React.FC = () => {
  const S = useS();
  const s = 28;
  // phase A: the rule, and a string calling append with a dot
  const outA = 's2';
  const pT = S.on('4.96s') ? S.lin('4.96s', 8) : 0, pF = S.on('6.64s') ? S.lin('6.64s', 8) : 0, pA = S.on('7.92s') ? S.lin('7.92s', 8) : 0;
  const gE = cg(100, 600, s);
  const strP = S.on('17.92s') ? S.ease('17.92s', 12) * (1 - S.lin('17.92s', 14, 26)) : 0;
  // phase B: modifyBoth and the target walking the parameter list
  const gM = cg(100, 250, s), gV = cg(100, 440, s);
  const walk1 = S.ease('36.64s', 18), walk2 = S.ease('37.60s', 18);
  const tok = {
    x: lerp(lerp(gV.col(6), gM.col(23), walk1), gM.col(42), walk2),
    y: lerp(lerp(gV.line(1), gM.line(1) - 50, walk1), gM.line(1) - 50 + 50 * S.ease('37.60s', 10, 14), walk2),
  };
  const miss = S.on('36.64s') ? S.lin('36.64s', 8, 14) * (1 - S.lin('37.60s', 8)) : 0;
  // phase C: the hand plane
  const FX0 = 1260, FY0 = 600, sw = 150;
  const fo = S.on('42.52s') ? S.sp('42.52s') : 0;
  const pass = S.on('42.60s') ? S.lin('42.60s', 32) : 0; // the plane crosses both slots
  const sx = (i: number) => FX0 + slotBox(i, sw).x;
  const planeX = lerp(sx(0) - 120, sx(1) + sw + 20, pass);
  const cut0 = planeX > sx(0) + sw * 0.6, cut1 = planeX > sx(1) + sw * 0.6;
  const shave = (i: number, cut: boolean, t: string) => {
    if (!cut) return null;
    const k0 = (sx(i) + sw * 0.6 - (sx(0) - 120)) / (sx(1) + sw + 20 - (sx(0) - 120));
    const q = clamp01((pass - k0) / 0.22);
    return <div style={{position: 'absolute', left: sx(i) + sw * 0.55 + q * 60, top: FY0 + 54 + 26 - q * 90, opacity: 1 - q, transform: `rotate(${q * 140}deg)`, ...txt(36, 700, WOOD, true)}}>{t}</div>;
  };
  return (
    <>
      <H color={C.blue} at="0.20s">Dot notation, in general</H>
      {/* phase A */}
      <In at="3.68s" x={100} y={250} w={1100} out={outA}>
        <div style={{boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${C.line}`, background: rgba(C.panel2, 0.9), padding: '26px 34px 30px'}}>
          <div style={{fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
            <span style={{color: mix(C.text, C.violet, pT)}}>TARGET</span>.<span style={{color: mix(C.text, C.blue, pF)}}>f</span> <span style={{color: mix(C.text, C.gold, pA)}}>ARG1 ARG2 …</span>
          </div>
          <div style={{height: 110, position: 'relative'}}>
            {S.on('10.56s') ? <div style={{position: 'absolute', top: 18, opacity: S.lin('10.56s', 10), ...txt(32, 600, C.text)}}>calls <span style={{fontFamily: MONO, color: C.blue}}>T.f</span>, where <span style={{fontFamily: MONO, color: C.teal}}>T</span> is <span style={{fontFamily: MONO, color: C.violet}}>TARGET</span>'s type</div> : null}
            {S.on('14.24s') ? <div style={{position: 'absolute', top: 64, opacity: S.lin('14.24s', 10), ...txt(32, 600, C.text)}}><span style={{fontFamily: MONO, color: C.violet}}>TARGET</span> goes in as the first argument of type <span style={{fontFamily: MONO, color: C.teal}}>T</span></div> : null}
          </div>
        </div>
      </In>
      <LeanCard x={100} y={600} w={900} s={s} at="16.88s" out={outA} lines={['#eval "one string".append " and another"']} />
      {strP > 0 && !S.on(outA) ? <div style={{position: 'absolute', left: gE.col(19) - 7 * gE.cw, top: gE.line(1) - 46 + 18 * strP, opacity: strP, ...txt(s, 700, C.teal, true)}}>String.</div> : null}
      <Says x={100} y={700} w={560} s={s} at="21.64s" out={outA} rows={[{t: '"one string and another"'}]} />
      {/* phase B */}
      <LeanCard x={100} y={250} w={1140} s={s} at="22.60s" lines={['def Point.modifyBoth (f : Float → Float) (p : Point) : Point :=', '  { x := f p.x, y := f p.y }']} />
      <CHi g={gM} l={1} a={21} b={40} c={C.teal} kind="ring" o={win(S, '28.24s', '29.68s')} />
      <CHi g={gM} l={1} a={41} b={52} c={C.teal} kind="ring" o={win(S, '29.68s', '31.60s')} />
      <CHi g={gM} l={1} a={21} b={40} c={C.red} kind="ring" o={miss} />
      <CHi g={gM} l={1} a={41} b={52} c={C.violet} o={S.on('37.60s') ? S.lin('37.60s', 8, 16) : 0} />
      <LeanCard x={100} y={440} w={820} s={s} at="31.60s" lines={['#eval fourAndThree.modifyBoth Float.floor']} />
      {S.on('36.64s') ? <div style={{position: 'absolute', left: tok.x - 6, top: tok.y + 2, padding: '0 6px', borderRadius: 8, background: rgba(C.violet, 0.22), border: `2px solid ${C.violet}`, fontFamily: MONO, fontSize: s, lineHeight: `${gV.lh - 6}px`, color: C.violet, fontWeight: 700, opacity: S.lin('36.64s', 6) * (1 - S.lin('37.60s', 10, 22))}}>fourAndThree</div> : null}
      <Cap at="40.40s" x={100} w={820} y={540} left c={C.violet} s={32} w8={700}>first argument of type Point</Cap>
      {/* phase C */}
      <Frame x={FX0} y={FY0} sw={sw} o={fo} slots={[{n: 'x', v: cut0 ? '4.0' : '4.3'}, {n: 'y', v: cut1 ? '3.0' : '3.4'}]} />
      {shave(0, cut0, '.3')}
      {shave(1, cut1, '.4')}
      {pass > 0 && pass < 1 ? (
        <svg width={170} height={110} style={{position: 'absolute', left: planeX - 85, top: FY0 + 2, overflow: 'visible'}}>
          <path d="M10,70 L160,70 L150,40 L120,30 L40,30 L20,45 Z" fill={rgba(WOOD, 0.3)} stroke={WOOD} strokeWidth={3} />
          <path d="M60,30 C60,0 100,0 104,30" fill="none" stroke={WOOD} strokeWidth={5} />
          <rect x={10} y={70} width={150} height={10} rx={2} fill={C.slate} />
        </svg>
      ) : null}
      {S.on('42.52s') ? <Illus x={FX0} y={FY0 + 200} at="42.52s" /> : null}
      <Says x={100} y={620} w={640} s={s} at="43.80s" rows={[{t: '{ x := 4.000000, y := 3.000000 }'}]} />
    </>
  );
};

// ---------------------------------------------------------------- S2-12 (pause beat)
export const F15: React.FC = () => {
  const S = useS();
  const s = 30, CX = 100, CY = 250;
  const g = cg(CX, CY, s);
  const AX = 960, AY = (i: number) => 420 + i * 108;
  const rule = S.on('14.72s') ? S.ease('14.72s', 14) : 0;
  const num = S.on('s2') ? S.lin('s2', 10) : 0;
  const ans: {t: string; from: number; at: K}[] = [
    {t: 'Book : Type', from: 1, at: '20.82s'}, {t: 'Book.makeBook : String → String → Float → Book', from: 2, at: '23.30s'},
    {t: 'Book.title : Book → String', from: 3, at: '31.38s'}, {t: 'Book.author : Book → String', from: 4, at: '32.02s'}, {t: 'Book.price : Book → Float', from: 5, at: '35.14s'},
  ];
  return (
    <>
      <H color={C.amber} at="0.20s">Your turn: which names?</H>
      <LeanCard x={CX} y={CY} w={620} s={s} at="2.96s" lines={['structure Book where', '  makeBook ::', '  title : String', '  author : String', '  price : Float']}
        hl={[{at: '5.84s', a: 2, b: 2, c: C.violet}, {at: '8.64s', a: 3, b: 3}, {at: '9.52s', a: 4, b: 4}, {at: '10.40s', a: 5, b: 5, until: 's1'},
          {at: '20.82s', a: 1, b: 1, c: C.blue, until: '22.60s'}, {at: '23.30s', a: 2, b: 2, c: C.blue, until: '25.00s'}, {at: '30.26s', a: 3, b: 5, c: C.blue}]} />
      <Cap at="11.76s" x={CX} w={640} y={600} left it={false} w8={700} s={40} c={C.text}>Which names does this create, with what types?</Cap>
      {/* the answer column: five ruled lines, numbered once the pause ends */}
      {rule > 0 ? [0, 1, 2, 3, 4].map(i => (
        <div key={i} style={{position: 'absolute', left: AX, top: AY(i) + 50, width: 800 * rule, height: 2, background: rgba(C.dim, 0.5)}} />
      )) : null}
      {num > 0 ? [0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: AX - 50, top: AY(i) + 6, opacity: num, ...txt(32, 700, C.dim, true)}}>{i + 1}</div>) : null}
      <Svg>
        {ans.map((a, i) => {
          if (!S.on(a.at)) return null;
          const p = S.ease(a.at, 10), taut = S.lin(a.at, 8, 8);
          const x1 = CX + 620 + 6, y1 = g.line(a.from) + g.lh / 2, x2 = AX - 60, y2 = AY(i) + 26;
          const mx = lerp(x1, x2, p), my = lerp(y1, y2, p);
          const sag = 60 * (1 - taut);
          return <path key={i} d={`M${x1},${y1} Q${(x1 + mx) / 2},${(y1 + my) / 2 + sag} ${mx},${my}`} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray="2 5" strokeLinecap="round" opacity={0.9 - 0.5 * S.lin(a.at, 20, 30)} />;
        })}
      </Svg>
      {S.on('20.82s') ? <Illus x={CX} y={CY + 270} t="illustration" at="20.82s" /> : null}
      {ans.map((a, i) => S.on(a.at) ? (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: AX, top: AY(i) + (1 - S.ease(a.at, 12, 8)) * 10, opacity: S.lin(a.at, 10, 8), fontFamily: MONO, fontSize: 26, lineHeight: 1.7, whiteSpace: 'pre', color: C.text}}>{paintLean(a.t, i)}</div>
          <Mark x={AX + 816} y={AY(i) + 2} s={38} o={S.on(a.at, 14) ? S.lin(a.at, 8, 14) : 0} />
        </React.Fragment>
      ) : null)}
      <Ring x={1760} y={190} />
    </>
  );
};
