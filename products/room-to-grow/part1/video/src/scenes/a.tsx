// Part 1: cold open, title, and Making a vector.
import React from 'react';
import {pattern} from '@remotion/effects/pattern';
import {dotGrid} from '@remotion/effects/dot-grid';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Fx, Lab, Illus} from '../motifs';
import {monoStack} from '../palette';
import {Tray, trayGeom, Seedling} from '../tray';
import {CODE, OUT} from '../values';

// ------------------------------------------------------------------ S0001 A list you can't count in advance
export const S0001: React.FC = () => {
  const S = useS();
  // the array: three cells, hard-edged at both ends
  const AX = 760, AY = 190, cw = 120;
  const arr = S.ease('fixed', 18);
  const pat = S.ease('one', 30) * (1 - 0.78 * S.ease('map', 30));
  const rows = [
    {k: 'one', name: 'vector', desc: 'values of one type, side by side', c: C.gold},
    {k: 'string', name: 'string', desc: 'a collection of characters', c: '#e8d48a'},
    {k: 'map', name: 'hash map', desc: 'pairs keys with values', c: C.teal},
  ];
  const RY = [420, 590, 760];
  return (<>
    {/* pattern (its only use): one type, repeated side by side */}
    {S.on('one') ? <Fx x={0} y={0} w={1920} h={1080} effects={[pattern({scale: 0.1, gapX: 22, gapY: 26, rowOffset: 100, rowOffsetEvery: 2, offsetU: S.f * 0.0006})]} style={{opacity: 0.42 * pat}}>
      <div style={{position: 'absolute', left: 260, top: 250, width: 1400, height: 580, borderRadius: 140, background: rgba(C.gold, 0.16), border: `28px solid ${rgba(C.gold, 0.75)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 380, color: C.gold}}>i32</div>
    </Fx> : null}
    {/* the array */}
    <div style={{position: 'absolute', left: AX, top: AY, opacity: arr, transform: `translateY(${(1 - arr) * 30}px)`}}>
      <div style={{position: 'absolute', left: -14, top: -12, width: 10, height: 124, background: C.slate, borderRadius: 2}} />
      <div style={{position: 'absolute', left: 3 * cw + 6, top: -12, width: 10, height: 124, background: C.slate, borderRadius: 2}} />
      {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: i * cw, top: 0, width: cw - 8, height: 100, background: rgba(C.slate, 0.12), border: `3px solid ${rgba(C.slate, 0.75)}`, boxSizing: 'border-box'}} />)}
      <div style={{position: 'absolute', left: 3 * cw + 50, top: 24, fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.slate, whiteSpace: 'nowrap'}}>array <span style={{color: C.dim, fontWeight: 500, fontSize: 32}}>· fixed size</span></div>
    </div>
    {rows.map((r, i) => {
      if (!S.on(r.k)) return null;
      const p = S.sp(r.k);
      return (
        <div key={r.k} style={{position: 'absolute', left: 300, top: RY[i], opacity: Math.min(1, p * 1.6), transform: `translateX(${(1 - p) * -40}px)`}}>
          <div style={{fontFamily: FONT, fontSize: 72, fontWeight: 800, color: C.text, lineHeight: 1}}>{r.name}</div>
          <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 500, color: C.dim, marginTop: 10, whiteSpace: 'nowrap'}}>{r.desc}</div>
        </div>
      );
    })}
    {/* string: a line of letter cells */}
    {S.on('string') ? <div style={{position: 'absolute', left: 1000, top: RY[1] + 4, display: 'flex', gap: 8, opacity: S.ease('string', 14)}}>
      {'hello'.split('').map((ch, k) => <div key={k} style={{width: 70, height: 84, borderRadius: 10, border: `2.5px solid ${rgba('#e8d48a', 0.7)}`, background: rgba('#e8d48a', 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: '#e8d48a', opacity: S.ease('string', 8, 4 + k * 3)}}>{ch}</div>)}
    </div> : null}
    {/* hash map: key → value */}
    {S.on('map') ? <div style={{position: 'absolute', left: 1000, top: RY[2] + 10, display: 'flex', alignItems: 'center', gap: 18, opacity: S.ease('map', 14), fontFamily: MONO, fontWeight: 700, fontSize: 40}}>
      <div style={{padding: '12px 26px', borderRadius: 999, border: `2.5px solid ${rgba(C.teal, 0.8)}`, background: rgba(C.teal, 0.12), color: C.teal}}>key</div>
      <svg width={110} height={30}><line x1={4} y1={15} x2={86} y2={15} stroke={C.dim} strokeWidth={5} strokeDasharray="120" strokeDashoffset={120 * (1 - S.ease('map', 14, 8))} /><polygon points="106,15 84,4 84,26" fill={C.dim} opacity={S.ease('map', 6, 18)} /></svg>
      <div style={{padding: '12px 26px', borderRadius: 999, border: `2.5px solid ${rgba(C.gold, 0.8)}`, background: rgba(C.gold, 0.12), color: C.gold, opacity: S.ease('map', 10, 16)}}>value</div>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const t = S.sp('title', 0, {damping: 14, stiffness: 90});
  const sub = S.ease('sub', 18);
  const tray = S.sp('title', 10, {damping: 16, stiffness: 80});
  const g = trayGeom(960 - (32 + 6 * 104 + 5 * 12) / 2, 720, 6, 104, 104);
  const grow = S.ease('grow', 34);
  return (<>
    <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, letterSpacing: -2, opacity: Math.min(1, t * 1.5), transform: `translateY(${(1 - t) * 40}px)`}}>Room to Grow</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 450, textAlign: 'center', fontFamily: FONT, fontSize: 50, fontWeight: 600, color: C.dim, opacity: sub}}>Vectors, and strings that grow</div>
    <div style={{opacity: Math.min(1, tray * 1.5), transform: `translateX(${(1 - tray) * -300}px)`}}>
      <Tray g={g} vals={[]} />
      <Seedling x={g.cellCx(0)} y={g.cellBot - 14} p={grow} size={84} sway={3 * Math.sin(S.f / 20) * grow} />
      <Illus x={g.x + g.W + 24} y={g.y + g.H - 34} />
    </div>
  </>);
};

// ------------------------------------------------------------------ S0101 An empty vector, and its type
export const S0101: React.FC = () => {
  const S = useS();
  const X = 110, Y = 270, s = 46;
  const cg = rustGeom(X, Y, s);
  const field = S.ease('heap', 30);
  const tray = S.sp('heap', 12);
  // the empty tray: zero cells, just its rim, on the dot field
  const TX = 880, TY = 780, TW = 150;
  const g = {...trayGeom(TX, TY, 0, 110, 110), W: TW};
  const lift = S.ease('type', 26);
  const landed = lift >= 1;
  // the <i32> in the code: columns 9..13 of "let v: Vec<i32> = Vec::new();"
  const fromX = cg.colX(10), fromY = cg.lineTop(0);
  const toX = TX + 4 + 3 * 0.6 * 32, toY = TY - 50;
  return (<>
    <H at="code" color={C.violet}>An empty vector, and its type</H>
    {/* dotGrid (its only use): the heap, memory where values can go */}
    {S.on('heap') ? <Fx x={0} y={600} w={1920} h={430} effects={[dotGrid({dotSize: 7, gridSize: 34})]} style={{opacity: field}}>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${rgba(C.blue, 0.0)}, ${rgba(C.blue, 0.55)} 30%, ${rgba(C.blue, 0.55)} 70%, ${rgba(C.blue, 0.0)})`}} />
    </Fx> : null}
    {S.on('heap') ? <Lab x={110} y={640} s={30} c={rgba(C.blue, 0.9)} o={field}>the heap</Lab> : null}
    <RustCard x={X} y={Y} s={s} at="code" code={CODE.v01} hl={[{line: 0, at: 'any', from: 10, to: 15, color: C.teal}]} />
    <TerminalCard x={X} y={Y + 150} at="code" d={20} lines={OUT.v01} />
    <Illus x={X + 290} y={Y + 236} t="for example" o={S.ease('code', 10, 30)} />
    {S.on('heap') ? <div style={{opacity: Math.min(1, tray * 1.5), transform: `translateY(${(1 - tray) * 30}px)`}}>
      <Tray g={g as any} label={landed ? 'Vec<i32>' : 'Vec<⋯>'} labelO={1} meta={null} />
      <Lab x={TX + TW + 30} y={TY + 46} s={30} c={C.dim} mono>len 0, cap 0</Lab>
    </div> : null}
    {S.on('type') && !landed ? <div style={{position: 'absolute', left: interpolate(lift, [0, 1], [fromX, toX]), top: interpolate(lift, [0, 1], [fromY, toY]) - Math.sin(lift * Math.PI) * 120, fontFamily: monoStack(MONO), fontSize: interpolate(lift, [0, 1], [s, 32]), fontWeight: 700, color: C.teal}}>{'<i32>'}</div> : null}
    {S.on('any') ? <Lab x={1020} y={Y + 22} s={32} c={C.teal} o={S.ease('any', 14)}>the element type: any one type</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 With values, and growing
export const S0102: React.FC = () => {
  const S = useS();
  const X = 110, s = 36;
  const ga = trayGeom(860, 320, 3, 110, 110);
  const gb = trayGeom(860, 650, 4, 110, 110);
  const drop = S.sp('macro', 6, {damping: 13, stiffness: 140});
  const pushes = ['p5', 'p6', 'p7', 'p8'];
  const vb = [5, 6, 7, 8];
  const pp = pushes.map(k => S.on(k) ? S.sp(k, 0, {damping: 13, stiffness: 150}) : 0);
  const len = pushes.reduce((a, k, i) => a + (S.on(k) ? S.ease(k, 10) : 0), 0);
  return (<>
    <H at="macro" color={C.violet}>With values, and growing</H>
    <RustCard x={X} y={300} s={s} at="macro" code={CODE.v02} />
    <RustCard x={X} y={560} s={s} at="mut" code={CODE.v03} hl={pushes.map((k, i) => ({line: i + 1, at: k, out: pushes[i + 1] ?? 'done', color: C.blue}))} />
    {/* tray A: three values drop in at once */}
    {S.on('macro') ? <Tray g={ga} vals={[1, 2, 3].map(String)} valO={[0, 1, 2].map(() => Math.min(1, drop * 1.6))} valDy={[0, 1, 2].map(() => (1 - drop) * -140)}
      label="Vec<i32>" labelO={S.ease('infer', 16)} /> : null}
    {S.on('infer') ? <Lab x={ga.x + 200} y={ga.y - 50} s={26} c={C.dim} o={S.ease('infer', 16, 8)}>inferred</Lab> : null}
    <TerminalCard x={1340} y={ga.y + 4} at="infer" d={6} lines={OUT.v02} />
    {/* tray B: one push, one value, the len tick stepping right */}
    {S.on('mut') ? <Tray g={gb} vals={vb.map((v, i) => S.on(pushes[i]) ? String(v) : null)} valO={pp.map(p => Math.min(1, p * 1.6))} valDy={pp.map(p => (1 - p) * -120)}
      label="Vec<i32>" lenTick={len} lenO={S.ease('mut', 12)} o={S.ease('mut', 12)} /> : null}
    <TerminalCard x={1480} y={gb.y + 4} at="done" lines={OUT.v03} />
  </>);
};
