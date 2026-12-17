// Part 1: Walking a vector, and Many kinds in one vector.
import React from 'react';
import {cylinder} from '@remotion/effects/cylinder';
import {scale} from '@remotion/effects/scale';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {Fx, Lab, Illus} from '../motifs';
import {monoStack} from '../palette';
import {Tray, trayGeom, TRAY} from '../tray';
import {CODE, OUT, ERR, SIZES} from '../values';

// ------------------------------------------------------------------ S0301 For each, and for each to change
export const S0301: React.FC = () => {
  const S = useS();
  const X = 100, s = 32;
  const start = [100, 32, 57], end = [150, 82, 107];
  // the cylinder (its only use): the three-cell tray wrapped round it; each value turns to the front in turn.
  // The texture is exactly one circumference wide, so the three cells go once round. Cell i is at the front at
  // rotation (i - 1) * 120 (the texture's centre faces front at 0). Turn 1 reads 100, 32, 57 on their words;
  // turn 2 (from {deref}) carries on round, and * steps into each value as it passes, counting it up by 50.
  const R = 210, TW = Math.round(2 * Math.PI * R), TH = 300;
  const T2 = S.at('deref');
  const per = 30;
  // each value holds at the front while it is read out (hold shrinks if the words come quickly)
  const rc = [S.at('r0'), S.at('r1'), S.at('r2')];
  const hold = Math.max(2, Math.min(14, Math.floor((Math.min(rc[1] - rc[0], rc[2] - rc[1]) - 8) / 2)));
  const rot = interpolate(S.f, [S.at('turn'), rc[0] - 6, rc[0] + hold, rc[1] - 6, rc[1] + hold, rc[2] - 6, rc[2] + hold + 10, T2, T2 + per, T2 + 2 * per, T2 + 3 * per - 4],
    [-200, -120, -120, 0, 0, 120, 150, 240, 360, 480, 520], CL);
  const val = (i: number) => {
    if (!S.on('deref')) return start[i];
    const f0 = T2 + i * per - 4;
    return Math.round(start[i] + 50 * interpolate(S.f, [f0, f0 + 14], [0, 1], CL));
  };
  const unroll = S.ease('done', 22);
  const CXc = 1260, CYc = 590;           // cylinder centre on screen
  const FW = TW, FH = 520;
  const tex = (
    <div style={{position: 'absolute', left: 0, top: (FH - TH) / 2, width: TW, height: TH, background: TRAY.body, display: 'flex', alignItems: 'center', justifyContent: 'space-around', boxSizing: 'border-box', borderTop: `8px solid ${TRAY.rim}`, borderBottom: `8px solid ${TRAY.rim}`}}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{width: 300, height: 230, borderRadius: 26, background: `linear-gradient(180deg, ${TRAY.cup}, ${TRAY.cupHi})`, boxShadow: 'inset 0 10px 20px rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 92, color: C.gold}}>{val(i)}</div>
      ))}
    </div>
  );
  const stepping = S.on('deref') && S.f < T2 + 3 * per;
  const gEnd = trayGeom(CXc - (32 + 3 * 130 + 24) / 2, CYc - 81, 3, 130, 130);
  return (<>
    <H at="loop" color={C.violet}>For each, and for each to change</H>
    <RustCard x={X} y={260} s={s} at="loop" code={CODE.v07} hl={[{line: 1, at: 'loop', d: 10, from: 9, to: 11, color: C.teal}]} />
    <RustCard x={X} y={560} s={s} at="mut" code={CODE.v08} hl={[{line: 1, at: 'mut', d: 6, from: 9, to: 15, color: C.teal}, {line: 2, at: 'deref', from: 4, to: 6, color: C.gold}]} />
    {S.on('turn') && unroll < 1 ? <Fx x={CXc - FW / 2} y={CYc - FH / 2} w={FW} h={FH} effects={[cylinder({radius: R, rotation: rot, rotationX: -14, shading: 0.5})]} style={{opacity: 1 - unroll}}>
      {tex}
    </Fx> : null}
    {S.on('turn') ? <Lab x={CXc + 26} y={CYc - FH / 2 + 2} s={24} c={C.dim} o={1 - unroll}>front</Lab> : null}
    {S.on('turn') ? <Svg><polygon points={`${CXc},${CYc - FH / 2 + 30} ${CXc - 14},${CYc - FH / 2 + 8} ${CXc + 14},${CYc - FH / 2 + 8}`} fill={C.dim} opacity={1 - unroll} /></Svg> : null}
    {stepping ? <div style={{position: 'absolute', left: CXc - R - 90, top: CYc - 50, fontFamily: MONO, fontWeight: 700, fontSize: 80, color: C.gold, opacity: 0.5 + 0.5 * Math.abs(Math.sin((S.f - T2) / per * Math.PI))}}>*</div> : null}
    {S.on('done') ? <Tray g={gEnd} vals={end.map(String)} o={unroll} s={46} /> : null}
    <TerminalCard x={1580} y={260} at="turn" w={260} lines={[0, 1, 2].map(i => ({t: OUT.v07[i], at: 'r' + i, d: 4}))} />
    <TerminalCard x={1080} y={820} at="done" d={8} lines={OUT.v08} cmd="cargo run" />
    <Illus x={1420} y={890} t="for example" o={S.ease('done', 10, 14)} />
  </>);
};

// ------------------------------------------------------------------ S0302 No pushing while you walk
export const S0302: React.FC = () => {
  const S = useS();
  const X = 110, Y = 250, s = 30;
  const g = trayGeom(1150, 320, 3, 120, 120);
  const band = S.ease('band', 22);
  // the pushed value: drops towards a new cell, meets the band, bounces off
  const t = S.f - S.at('push');
  const fall = interpolate(t, [0, 14], [-220, -40], CL);
  const bounce = t > 14 ? -40 - 90 * Math.abs(Math.sin((t - 14) / 10)) * Math.exp(-(t - 14) / 18) : fall;
  const ghost = trayGeom(g.x + g.W - 16, g.y, 1, 120, 120);
  const mg = msgGeom(X, 620, 24);
  return (<>
    <H at="band" color={C.violet}>No pushing while you walk</H>
    <RustCard x={X} y={Y} s={s} at="band" code={CODE.v08b} hl={[{line: 2, at: 'band', d: 8, from: 13, to: 15, color: C.teal}, {line: 3, at: 'push', from: 8, to: 18, color: C.red}]} />
    <Tray g={g} vals={['100', '32', '57']} />
    {/* the loop's borrow: a band along the top of the whole tray */}
    <div style={{position: 'absolute', left: g.x - 10, top: g.y - 22, width: (g.W + 20) * band, height: 14, borderRadius: 7, background: C.teal, boxShadow: `0 0 18px ${rgba(C.teal, 0.6)}`}} />
    {S.on('band') ? <Lab x={g.x + 60} y={g.y - 70} s={26} c={C.teal} o={S.ease('band', 12, 16)}>the loop's borrow of {'v'}, for as long as the loop runs</Lab> : null}
    {S.on('push') ? <>
      <div style={{position: 'absolute', left: ghost.x + 16, top: ghost.y + 16, width: 120, height: 120, borderRadius: 12, border: `3px dashed ${rgba(C.dim, 0.6)}`, opacity: S.ease('push', 8)}} />
      <div style={{position: 'absolute', left: ghost.x + 16, top: ghost.y + 30 + bounce, width: 120, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 44, fontWeight: 700, color: t > 14 ? C.red : C.gold}}>100</div>
      {/* the band stretches over the new cell too */}
      <div style={{position: 'absolute', left: g.x + g.W + 10, top: g.y - 22, width: 140 * S.ease('push', 8, 6), height: 14, borderRadius: 7, background: C.teal}} />
    </> : null}
    <CompilerMessage x={X} y={620} s={24} at="err" text={ERR.v08b}>
      {S.on('err') ? <div style={{position: 'absolute', left: mg.colX(17) - X - 8, top: mg.lineTop(6) - 620, width: 33 * 24 * 0.6, height: 2 * mg.lh, borderRadius: 8, background: rgba(C.teal, 0.16 * S.ease('err', 10, 30)), border: `2px solid ${rgba(C.teal, 0.9 * S.ease('err', 10, 30))}`}} /> : null}
    </CompilerMessage>
    {S.on('err') ? <Lab x={1260} y={mg.lineTop(6) + 8} s={28} c={C.teal} o={S.ease('err', 10, 36)}>both labels: the {mono2('&v')} in the header</Lab> : null}
  </>);
};
const mono2 = (t: string) => <span style={{fontFamily: monoStack(MONO), color: C.teal}}>{t}</span>;

// ------------------------------------------------------------------ S0401 An enum makes one type
export const S0401: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 26;
  const U = 11;                                   // px per byte
  const full = SIZES.SpreadsheetCell * U;         // 24 bytes
  const kinds = [
    {t: 'i32', b: SIZES.i32, v: 'Int(3)', c: C.gold},
    {t: 'f64', b: SIZES.f64, v: 'Float(10.12)', c: C.orange},
    {t: 'String', b: SIZES.String, v: 'Text("blue")', c: '#e8d48a'},
  ];
  const BX = 1000, BY = [470, 560, 650];
  const st = S.ease('same', 26);
  const slot = S.ease('same', 24, 34);
  // the tray the three equal cells slot into, in the row's order: Int(3), Text("blue"), Float(10.12)
  const g = trayGeom(BX - 16, 770, 3, full, 100, 12);
  const order = [0, 2, 1];
  return (<>
    <H at="one" color={C.violet}>An enum makes one type</H>
    <RustCard x={X} y={Y} s={s} at="enum" code={CODE.v09} lineAt={['enum', 'enum', 'enum', 'enum', 'enum', 'row', 'row', 'row', 'row', 'row', 'row']} />
    <TerminalCard x={X} y={760} s={24} at="row" d={20} lines={[OUT.v09[0]]} />
    <TerminalCard x={BX} y={250} s={24} at="sizes" lines={OUT.sizes} />
    {S.on('same') ? <div style={{opacity: slot}}><Tray g={g} vals={[]} /></div> : null}
    {S.on('sizes') ? kinds.map((k, i) => {
      const w0 = k.b * U;
      const kk = full / w0;
      const p = S.ease('sizes', 14, 8 + i * 8);
      const toX = g.cellX(order.indexOf(i));
      const x = interpolate(slot, [0, 1], [BX, toX]);
      const y = interpolate(slot, [0, 1], [BY[i], g.cellTop + 20]);
      return (
        <React.Fragment key={k.t}>
          {/* scale (its only use): each value stretched to the room every SpreadsheetCell takes */}
          <Fx x={x} y={y} w={full} h={60} effects={st > 0 ? [scale({scale: 1 + (kk - 1) * st, vertical: false})] : []} style={{opacity: p}}>
            <div style={{position: 'absolute', left: (full - w0) / 2, top: 0, width: w0, height: 60, borderRadius: 8, background: rgba(k.c, 0.35), border: `3px solid ${k.c}`, boxSizing: 'border-box'}} />
          </Fx>
          {/* labels drawn after the effect, so they don't stretch */}
          <Lab x={x + (full - w0) / 2 + w0 + 18} y={y + 12} s={28} c={k.c} mono o={p * (1 - interpolate(st, [0, 0.4], [0, 1], CL))}>{k.t} · {k.b}</Lab>
          <Lab x={x} y={y + 12} w={full} center s={26} c={C.text} mono o={interpolate(st, [0.7, 1], [0, 1], CL)}>{k.v}</Lab>
          <Lab x={x} y={y + 70} w={full} center s={20} c={C.dim} mono o={slot}>SpreadsheetCell · {SIZES.SpreadsheetCell}</Lab>
        </React.Fragment>
      );
    }) : null}
    {S.on('same') ? <Lab x={BX + 290} y={BY[0] - 50} s={28} c={C.teal} o={st * (1 - slot)}>the same room</Lab> : null}
    {S.on('match') ? <Lab x={BX - 16} y={930} s={28} c={C.dim} o={S.ease('match', 14)}>a <span style={{color: C.violet, fontFamily: monoStack(MONO)}}>match</span> must handle <span style={{color: C.teal, fontFamily: monoStack(MONO)}}>Int</span>, <span style={{color: C.teal, fontFamily: monoStack(MONO)}}>Float</span> and <span style={{color: C.teal, fontFamily: monoStack(MONO)}}>Text</span></Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 pop, and the end of the scope
export const S0402: React.FC = () => {
  const S = useS();
  const X = 110;
  const ga = trayGeom(1150, 290, 3, 110, 110);
  const lift = S.ease('pop', 22, 6);
  const gb = trayGeom(1150, 640, 4, 110, 110);
  // the closing brace slides down its card; the tray clears top to bottom as it passes
  const CY = 560, s = 30;
  const cg = rustGeom(X, CY, s);
  const by = interpolate(S.ease('freed', 34), [0, 1], [cg.lineTop(0), cg.lineTop(4)]);
  const clear = interpolate(S.ease('freed', 34), [0.2, 0.97], [0, 100], CL);
  return (<>
    <H at="pop" color={C.violet}>pop, and the end of the scope</H>
    <RustCard x={X} y={270} s={34} at="pop" code={CODE.v11} />
    <TerminalCard x={X + 650} y={270} at="pop" d={30} lines={OUT.v11} />
    <Illus x={X + 650} y={232} t="for example" o={S.ease('pop', 10, 34)} />
    <Tray g={ga} vals={['1', '2', lift < 0.05 ? '3' : null]} lenTick={3 - lift} />
    {S.on('pop') && lift > 0.05 ? <div style={{position: 'absolute', left: interpolate(lift, [0, 1], [ga.cellX(2) - 10, ga.x + ga.W + 60]), top: interpolate(lift, [0, 1], [ga.cellTop + 22, ga.y - 60]), fontFamily: monoStack(MONO), fontSize: 44, fontWeight: 700, whiteSpace: 'nowrap',
      padding: '8px 18px', borderRadius: 14, border: `3px solid ${rgba(C.teal, 0.8 * lift)}`, background: rgba(C.teal, 0.12 * lift)}}>
      <span style={{color: C.teal, opacity: lift}}>Some(</span><span style={{color: C.gold}}>3</span><span style={{color: C.teal, opacity: lift}}>)</span>
    </div> : null}
    <RustCard x={X} y={CY} s={s} at="scope" code={CODE.v10} hl={[{line: 4, at: 'freed', d: 30, from: 2, to: 45, color: C.green}]} />
    {S.on('scope') ? <div style={{position: 'absolute', inset: 0, clipPath: `inset(${(gb.y + clear / 100 * gb.H) / 10.8}% 0 0 0)`}}><Tray g={gb} vals={['1', '2', '3', '4']} label="v" o={S.ease('scope', 12)} /></div> : null}
    {S.on('freed') && S.ease('freed', 34) < 1 ? <>
      <div style={{position: 'absolute', left: X + 32, top: by - 6, fontFamily: monoStack(MONO), fontSize: 56, fontWeight: 700, color: C.violet, textShadow: `0 0 20px ${rgba(C.violet, 0.8)}`}}>{'}'}</div>
      <div style={{position: 'absolute', left: X + 90, top: by + 22, width: gb.x + gb.W - X - 90, height: 2, background: rgba(C.violet, 0.5)}} />
    </> : null}
  </>);
};
