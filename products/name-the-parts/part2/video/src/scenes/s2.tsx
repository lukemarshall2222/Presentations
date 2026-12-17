// Scenes for section 2: Printing it (S2-1 … S2-5)
import React from 'react';
import {pageTurn} from '@remotion/effects/page-turn';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {grayscale} from '@remotion/effects/grayscale';
import {C, FONT, H, rgba, Svg, Ring} from '../kit';
import {R} from '../palette';
import {RustCard, TerminalCard, rustGeom, termGeom, msgGeom, paintRust} from '../rustkit';
import {Fx, Illus} from '../fx';
import {useP, lerp, clamp01, Lab, Cap, Tick, Mark, MS, U, Rect, Row, Gap, Msg, msgSize, codeSize, CardTag, col, geomIn, ADV, LH, PAD_X, PAD_Y, TAB_H} from '../motifs';

const LET1 = 'let rect1 = Rectangle { width: 30, height: 50 };';
export const E_DISPLAY = `error[E0277]: \`Rectangle\` doesn't implement \`std::fmt::Display\`
  --> src/main.rs:12:24
   |
12 |     println!("rect1 is {rect1}");
   |                        ^^^^^^^ \`Rectangle\` cannot be formatted with the default formatter
   |
help: the trait \`std::fmt::Display\` is not implemented for \`Rectangle\`
  --> src/main.rs:1:1
   |
 1 | struct Rectangle {
   | ^^^^^^^^^^^^^^^^
   = note: in format strings you may be able to use \`{:?}\` (or {:#?} for pretty-print) instead`;
const E_DEBUG = `error[E0277]: \`Rectangle\` doesn't implement \`Debug\`
  --> src/main.rs:12:24
   |
12 |     println!("rect1 is {rect1:?}");
   |                        ^^^^^^^^^ \`Rectangle\` cannot be formatted using \`{:?}\` because
   |                                  it doesn't implement \`Debug\`
   |
   = help: the trait \`Debug\` is not implemented for \`Rectangle\`
help: consider annotating \`Rectangle\` with \`#[derive(Debug)]\`
   |
 1 + #[derive(Debug)]
 2 | struct Rectangle {`;
const NOTE_ROW = 11;
const NOTE_COL = col(E_DISPLAY.split('\n')[NOTE_ROW], '`{:?}`') + 1; // the { of {:?}

// ---------------------------------------------------------------- S2-1 Printing with {} fails
export const F06: React.FC = () => {
  const {S, e} = useP();
  const X = 100, Y = 240, s = 32;
  const g = rustGeom(X, Y, s);
  const MY = 440, ms = 24;
  const gm = msgGeom(X, MY, ms);
  const shrink = e('20.24s', 22);
  const k = lerp(1, 0.68, shrink);
  const left = (
    <>
      <RustCard x={X} y={Y} s={s} at="1.92s" code={`${LET1}\nprintln!("rect1 is {rect1}");`} />
      <Mark g={g} line={1} from={19} to={26} at="5.68s" c={C.gold} />
      <CardTag x={X} y={MY} at="8.36s">$ cargo build</CardTag>
      <Msg text={E_DISPLAY} x={X} y={MY} s={ms} at="8.36s" parts={[{from: 0, to: 6, at: '10.64s'}, {from: 6, to: 11, at: '14.92s'}, {from: 11, to: 12, at: '16.40s'}]} />
      <Mark g={gm} line={NOTE_ROW} from={NOTE_COL} to={NOTE_COL + 4} at="18.60s" c={C.gold} pad={4} />
    </>
  );
  // checklist rows
  const rows: [string, string][] = [['commas?', '25.20s'], ['curly brackets?', '26.56s'], ['all the fields?', '27.68s']];
  const blank = e('29.80s', 14);
  const CL0 = {x: 1180, y: 430, w: 640};
  return (
    <>
      <H at="1.92s" color={C.red}>Printing with {'{}'} fails</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: `${X}px ${Y}px`}}>{left}</div>
      {/* a number: nothing to decide */}
      {S.on('20.24s') ? <Lab x={1200} y={250 + (1 - e('20.24s', 14)) * 20} s={110} c={C.gold} mono wt={700} o={e('20.24s', 14)}>30</Lab> : null}
      {S.on('25.20s') ? (
        <div style={{position: 'absolute', left: CL0.x, top: CL0.y, width: CL0.w, height: 410, borderRadius: 18, border: `3px solid ${rgba(C.slate, 0.7)}`, background: rgba(C.panel, 0.85), opacity: e('25.20s', 12), boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 32, top: 20, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 5, color: C.slate}}>FORMAT CHECKLIST</div>
          <div style={{position: 'absolute', left: 32, right: 32, top: 64, height: 2, background: rgba(C.slate, 0.4)}} />
          {rows.map(([t, at], i) => {
            const o = e(at, 12);
            return (
              <div key={i} style={{position: 'absolute', left: 32, top: 96 + i * 100, display: 'flex', alignItems: 'center', gap: 28, opacity: o * (1 - 0.45 * blank)}}>
                <div style={{width: 52, height: 52, borderRadius: 8, border: `4px solid ${C.slate}`, boxSizing: 'border-box'}} />
                <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 600, color: C.text}}>{t}</div>
              </div>
            );
          })}
        </div>
      ) : null}
      {S.on('25.20s') ? <Illus x={CL0.x + CL0.w - 196} y={CL0.y + 424} /> : null}
      <Cap at="32.88s" x={100} y={900} s={38} c={C.green} wt={700}>Display is for people, and Rust won't guess what a rectangle should look like</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-2 Printing with {:?} fails too
export const F07: React.FC = () => {
  const {S, e, l} = useP();
  const X = 100, Y = 240, s = 32;
  const g = rustGeom(X, Y, s);
  const MY = 440, ms = 24;
  const gm = msgGeom(X, MY, ms);
  const old = msgSize(E_DISPLAY, ms);
  // the :? lifted out of the note and carried up into the format string
  const fl = e('2.00s', 26);
  const flying = S.on('2.00s') && fl < 1;
  const landed = fl >= 1;
  const gap = clamp01((fl - 0.6) / 0.4) * 2;
  const sx = gm.colX(NOTE_COL + 1), sy = gm.lineTop(NOTE_ROW);
  const tx = g.colX(25), ty = g.lineTop(1);
  // path: up out of the note row, then across to the slot (the rows it passes are dimmed while it flies)
  const cx = lerp(sx, tx, fl), cy = lerp(sy, ty, fl) - Math.sin(Math.PI * fl) * 60;
  const dimRows = flying ? 0.18 : 1;
  // page turn 11.04 → 12.10
  const tw = S.at('11.04s'), te = S.at('12.10s');
  const turning = S.f >= tw && S.f < te;
  const tp = clamp01((S.f - tw) / (te - tw));
  const turned = S.f >= te;
  const oldO = 0.5;
  const capDone = S.on('26.20s');
  return (
    <>
      <H at="0.96s" color={C.red}>Printing with {'{:?}'} fails too</H>
      <RustCard x={X} y={Y} s={s} at={0} code={`${LET1}\n `} w={codeSize(LET1, s).w}>
        <Row s={s} i={1}>{paintRust('println!("rect1 is {rect1')}<Gap n={landed ? 2 : gap} s={s}>{landed ? <span style={{position: 'absolute', left: 0}}>{paintRust(':?')}</span> : null}</Gap>{paintRust('}");')}</Row>
      </RustCard>
      <Mark g={g} line={1} from={25} to={27} at={S.at('2.00s', 27)} c={C.gold} />
      {/* the new page underneath, then the old page on top (turned away by pageTurn) */}
      <CardTag x={X} y={MY} at="0.96s">{turned ? '$ cargo build · long line wrapped' : '$ cargo build'}</CardTag>
      {S.on('11.04s') ? <Msg text={E_DEBUG} x={X} y={MY} s={ms} at="11.04s" style={{transform: 'none'}} parts={[{from: 0, to: 7, at: '13.44s'}, {from: 7, to: 10, at: '15.64s'}, {from: 10, to: 12, at: '21.52s'}]}
        row={(i, line) => i === 5 ? <><span style={{color: R.note, fontWeight: 700}}>{line.slice(0, 4)}</span><span style={{color: R.err, fontWeight: 700}}>{line.slice(4)}</span></>
          : i === 10 ? <><span style={{color: R.note, fontWeight: 700}}>{' 1 '}</span><span style={{color: C.green, fontWeight: 700}}>+</span><span style={{opacity: l('21.52s', 8, 8)}}>{' '}{paintRust('#[derive(Debug)]')}</span></>
          : undefined} /> : null}
      {S.on('0.96s') && !turned ? (
        <Fx x={X} y={MY} w={old.w + 4} h={old.h + 4} effects={turning ? [pageTurn({foldPosition: [lerp(1.15, -0.55, tp), lerp(1.15, -0.55, tp)], foldDirection: 315, foldRadius: 70, paperColor: '#2a2f3a', backPageOpacity: 0.2})] : []}>
          <div style={{position: 'absolute', inset: 0, background: R.term, borderRadius: 16}} />
          <Msg text={E_DISPLAY} x={0} y={0} s={ms} at="0.96s" o={turning ? 1 : oldO} rowO={i => (i === NOTE_ROW ? 1 / oldO : dimRows)} />
          <Mark g={msgGeom(0, 0, ms)} line={NOTE_ROW} from={NOTE_COL} to={NOTE_COL + 4} at="0.96s" c={C.gold} pad={4} o={flying || landed ? 0.5 : 1} />
        </Fx>
      ) : null}
      {flying ? <div style={{position: 'absolute', left: cx - 6, top: cy, height: lerp(ms, s, fl) * LH, padding: '0 6px', lineHeight: `${lerp(ms, s, fl) * LH}px`, fontFamily: MS, fontSize: lerp(ms, s, fl), fontWeight: 700, color: C.gold, background: rgba(C.gold, 0.16), border: `2px solid ${C.gold}`, borderRadius: 8}}>:?</div> : null}
      <Cap at="7.92s" x={1140} y={250} w={720} s={34} c={capDone ? C.text : C.dim}>{'Debug: a format for developers'}{capDone ? <span style={{color: C.green, opacity: e('26.20s', 12)}}>, and a struct opts in</span> : null}</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-3 #[derive(Debug)]
const DERIVED = [' ', 'struct Rectangle {', '    width: u32,', '    height: u32,', '}', '', 'fn main() {', '    let rect1 = Rectangle {', '        width: 30,', '        height: 50,', '    };', '', ' ', '}'].join('\n');
const ONE = 'rect1 is Rectangle { width: 30, height: 50 }';
export const F08: React.FC = () => {
  const {S, e, l} = useP();
  const X = 100, Y = 230, s = 30;
  const g = rustGeom(X, Y, s);
  const gi = geomIn(s);
  const drop = e('0.80s', 18);
  const settle = e('3.44s', 14);
  const hash = e('17.52s', 18);
  const hashIn = hash >= 1;
  // terminals
  const TX = 900, TY = 230, ts = 26;
  const t1 = termGeom(TX, TY, ts);
  const T2Y = 470;
  const t2 = termGeom(TX, T2Y, ts);
  const fold = e('21.20s', 22);
  const folding = S.on('21.20s') && fold < 1;
  const segs: {t: string; c0: number; row: number; c1: number}[] = [
    {t: 'rect1 is Rectangle {', c0: 0, row: 1, c1: 0},
    {t: 'width: 30,', c0: 21, row: 2, c1: 4},
    {t: 'height: 50', c0: 32, row: 3, c1: 4},
    {t: '}', c0: 43, row: 4, c1: 0},
  ];
  return (
    <>
      <H at="0.80s" color={C.green}>#[derive(Debug)]</H>
      <RustCard x={X} y={Y} s={s} at={0} code={DERIVED} w={740}>
        {/* the spot the help marked */}
        <Row s={s} i={0} dx={-24} c={C.green} o={1 - drop}><span style={{fontWeight: 700}}>+</span></Row>
        {S.on('0.80s') ? <Row s={s} i={0} dy={-40 * (1 - drop)} o={drop}>{paintRust('#[derive(Debug)]')}</Row> : null}
        <Row s={s} i={12}>{paintRust('    println!("rect1 is {rect1:')}<Gap n={hash} s={s}>{hashIn ? <span style={{position: 'absolute', left: 0}}>{paintRust('#')}</span> : null}</Gap>{paintRust('?}");')}</Row>
        {S.on('17.52s') && !hashIn ? <Row s={s} i={12} col={30} dy={-70 * (1 - hash)} o={hash * 2} c={C.gold}><span style={{fontWeight: 700}}>#</span></Row> : null}
      </RustCard>
      {S.on('0.80s') ? <div style={{position: 'absolute', left: X + gi.colX(0) - 8, top: Y + gi.lineTop(0) + 3 - 40 * (1 - drop), width: 16 * s * ADV + 16, height: s * LH - 6, borderRadius: 8, border: `3px solid ${rgba(C.green, 1 - 0.6 * settle)}`, background: rgba(C.green, 0.08 + 0.08 * settle), boxSizing: 'border-box', opacity: drop}} /> : null}
      <Mark g={g} line={12} from={30} to={31} at={S.at('17.52s', 19)} c={C.gold} />
      <Cap at="6.40s" x={X} y={g.lineTop(14) + 30} s={32} c={C.dim}>the compiler writes the Debug code for you</Cap>
      <TerminalCard x={TX} y={TY} s={ts} at="8.96s" title="with {rect1:?}" lines={[{t: ONE, at: '9.76s'}]} />
      <Mark g={t1} line={1} from={21} to={30} at="13.04s" c={C.gold} pad={3} />
      <Mark g={t1} line={1} from={32} to={42} at="13.04s" d-ignored={0} c={C.gold} pad={3} o={e('13.04s', 10, 18)} />
      <Mark g={t1} line={1} from={19} to={20} at="14.72s" c={C.violet} pad={3} />
      <Mark g={t1} line={1} from={43} to={44} at="14.72s" c={C.violet} pad={3} />
      <TerminalCard x={TX} y={T2Y} s={ts} at="21.20s" w={termWidth(ts)} title="with {rect1:#?}" lines={[
        {t: 'rect1 is Rectangle {', at: S.at('21.20s', 22)}, {t: '    width: 30,', at: S.at('21.20s', 22)}, {t: '    height: 50,', at: S.at('21.20s', 22)}, {t: '}', at: S.at('21.20s', 22)}]} />
      {folding ? segs.map((sg, i) => {
        const x = lerp(t1.colX(sg.c0), t2.colX(sg.c1), fold), y = lerp(t1.lineTop(1), t2.lineTop(sg.row), fold);
        return <div key={i} style={{position: 'absolute', left: x, top: y, height: ts * LH, lineHeight: `${ts * LH}px`, fontFamily: MS, fontSize: ts, whiteSpace: 'pre', color: C.gold,
          transform: `perspective(500px) rotateX(${Math.sin(Math.PI * fold) * 70}deg)`, transformOrigin: '50% 0'}}>{sg.t}</div>;
      }) : null}
      <Cap at="22.64s" x={TX} y={T2Y + 300} s={34} c={C.gold}><span style={{fontFamily: MS}}>:#?</span><span style={{color: C.text}}> : one field per line</span></Cap>
    </>
  );
};
const termWidth = (ts: number) => Math.round(ONE.length * ts * ADV + 2 * PAD_X + 8);

// ---------------------------------------------------------------- S2-4 The dbg! macro
const DBG = `#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let scale = 2;
    let rect1 = Rectangle {
        width: dbg!(30 * scale),
        height: 50,
    };

    dbg!(&rect1);
}`;
const G = 4; // gutter columns
export const F09: React.FC = () => {
  const {S, e, l, pulse} = useP();
  const X = 90, Y = 230, s = 28;
  const code = DBG.split('\n').map(x => '    ' + x).join('\n');
  const sz = codeSize(code, s);
  const g = rustGeom(X, Y, s);
  const gi = geomIn(s);
  // thermal look: 0.72 → 2.80
  const tw = S.at('0.72s'), te = S.at('2.80s');
  const hot = S.f >= tw && S.f < te;
  const amt = Math.min(clamp01((S.f - tw) / 8), clamp01((te - S.f) / 12));
  const wrap = e('3.92s', 14);
  // stderr card
  const TX = 940, TY0 = 230, ts = 26;
  const drop = e('33.44s', 24);
  const TY = lerp(TY0, 660, drop);
  const tg = geomIn(ts, TAB_H);
  const parts: [string, string][] = [['[src/main.rs', '8.00s'], [':10', '8.80s'], [':16]', '9.20s'], [' 30 * scale', '10.64s'], [' = 60', '11.68s']];
  const hand = e('15.92s', 30);
  const settled = S.on('18.64s');
  const sx = TX + PAD_X + 34 * ts * ADV, sy = TY0 + TAB_H + PAD_Y;
  const hx = lerp(sx, X + sz.w + 18, hand), hy = lerp(sy, g.lineTop(9) + 2, hand);
  const indent = e('29.08s', 14);
  const lanes = drop;
  return (
    <>
      <H at="0.72s" color={C.blue}>The dbg! macro</H>
      <Fx x={X - 10} y={Y - 10} w={sz.w + 20} h={sz.h + 20} effects={hot ? [thermalVision({amount: amt})] : []}>
        <RustCard x={10} y={10} s={s} at={0} code={code} hl={[{line: 13, at: '20.40s', color: C.blue}]}>
          {DBG.split('\n').map((_, i) => <Row key={i} s={s} i={i} c={rgba(C.dim, 0.6)}>{String(i + 1).padStart(2, ' ')}</Row>)}
          {hot ? <>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: gi.lineTop(9), background: rgba(R.code, 0.55 * amt)}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: gi.lineTop(10), bottom: 0, background: rgba(R.code, 0.55 * amt)}} />
            <Row s={s} i={9} col={G + 20} c="#ffffff" style={{fontWeight: 700, textShadow: `0 0 14px #ffffff, 0 0 26px #ffffff`}}>30 * scale</Row>
          </> : null}
        </RustCard>
      </Fx>
      <Mark g={g} line={9} from={G + 15} to={G + 19} at="2.80s" c={C.blue} />
      {S.on('3.92s') ? <div style={{position: 'absolute', left: g.colX(G + 15) - 8 - 50 * (1 - wrap), top: g.lineTop(9) - 2, width: g.colX(G + 31) - g.colX(G + 15) + 16 + 100 * (1 - wrap), height: g.lh + 4,
        borderLeft: `4px solid ${C.blue}`, borderRight: `4px solid ${C.blue}`, borderRadius: 10, opacity: wrap, boxSizing: 'border-box'}} /> : null}
      <Mark g={g} line={13} from={G + 9} to={G + 10} at="20.40s" c={C.gold} />
      {pulse('23.52s', 20) > 0 ? <div style={{position: 'absolute', left: g.colX(G + 9) - 14, top: g.lineTop(13) - 8, width: s * ADV + 28, height: g.lh + 16, borderRadius: 12, border: `3px solid ${C.gold}`, opacity: pulse('23.52s', 20), transform: `scale(${1 + 0.3 * pulse('23.52s', 20)})`, boxSizing: 'border-box'}} /> : null}
      {/* lanes */}
      {lanes > 0 ? <>
        <div style={{position: 'absolute', left: TX - 20, top: 600, width: 920, height: 400, borderRadius: 20, border: `2px dashed ${rgba(C.red, 0.5)}`, background: rgba(C.red, 0.04), opacity: lanes}} />
        <Lab x={TX - 6} y={612} s={26} c={rgba(C.red, 0.9)} o={lanes} wt={700}>standard error</Lab>
      </> : null}
      {S.on('36.00s') ? <>
        <div style={{position: 'absolute', left: TX - 20, top: 250, width: 920, height: 300, borderRadius: 20, border: `2px dashed ${rgba(C.green, 0.5 + 0.4 * pulse('39.16s', 30))}`, background: rgba(C.green, 0.04 + 0.05 * pulse('39.16s', 30)), opacity: e('36.00s', 14), transform: `translateY(${(1 - e('36.00s', 14)) * 30}px)`}} />
        <Lab x={TX - 6} y={262} s={26} c={C.green} o={e('36.00s', 14)} wt={700}>standard output</Lab>
        <Lab x={TX + 300} y={380} s={30} c={C.dim} o={e('39.16s', 14)}>clean: no dbg! lines here</Lab>
        <Illus x={TX + 700} y={1006 - 30} />
      </> : null}
      <TerminalCard x={TX} y={TY} s={ts} at="6.80s" cmd="" title="stderr" lines={[]} rows={5} w={termWidthD(ts)}>
        <Row s={ts} i={0} head={TAB_H} c={R.termText}>{parts.map(([t, at], k) => <span key={k} style={{opacity: l(at, 6)}}>{t}</span>)}</Row>
        {S.on('27.68s') ? <>
          <Row s={ts} i={1} head={TAB_H} c={R.termText} o={l('27.68s', 6)}>[src/main.rs:14:5] &amp;rect1 = Rectangle {'{'}</Row>
          <Row s={ts} i={2} head={TAB_H} c={R.termText} o={l('27.68s', 6, 3)} dx={-4 * ts * ADV * (1 - indent)}>{'    width: 60,'}</Row>
          <Row s={ts} i={3} head={TAB_H} c={R.termText} o={l('27.68s', 6, 6)} dx={-4 * ts * ADV * (1 - indent)}>{'    height: 50,'}</Row>
          <Row s={ts} i={4} head={TAB_H} c={R.termText} o={l('27.68s', 6, 9)}>{'}'}</Row>
        </> : null}
      </TerminalCard>
      {S.on('15.92s') ? <div style={{position: 'absolute', left: hx, top: hy, padding: '0 10px', height: s * LH - 4, lineHeight: `${s * LH - 4}px`, fontFamily: MS, fontSize: 30, fontWeight: 700, color: C.gold, background: rgba(C.gold, 0.14), border: `2px solid ${C.gold}`, borderRadius: 8,
        boxShadow: settled ? `0 0 ${16 * pulse('18.64s', 20)}px ${C.gold}` : undefined}}>60</div> : null}
      {settled ? <Svg><line x1={X + sz.w + 16} y1={g.lineY(9)} x2={g.colX(G + 32) + 6} y2={g.lineY(9)} stroke={rgba(C.gold, 0.7)} strokeWidth={3} opacity={e('18.64s', 10)} /></Svg> : null}
    </>
  );
};
const termWidthD = (ts: number) => Math.round(39 * ts * ADV + 2 * PAD_X + 8);

// ---------------------------------------------------------------- S2-5 Your turn: dbg! without the &
const Q1 = `${LET1}
dbg!(rect1);
println!("{}", rect1.width);`;
const E_MOVED = `error[E0382]: borrow of moved value: \`rect1\`
15 |     dbg!(rect1);
   |     ----------- value moved here
16 |     println!("{}", rect1.width);
   |                    ^^^^^^^^^^^ value borrowed here after move
help: consider borrowing instead of transferring ownership
15 |     dbg!(&rect1);
   |          +`;
export const F10: React.FC = () => {
  const {S, e, l} = useP();
  const X = 100, Y = 250, s = 34;
  const g = rustGeom(X, Y, s);
  const RX = 1290, RY = 430;
  const rIn = e('10.16s', 10);
  // the teal fill drawn into dbg!(rect1): up to the row, then along it
  const take = e('16.36s', 30);
  const p1 = clamp01(take / 0.35), p2 = clamp01((take - 0.35) / 0.65);
  const bx = lerp(RX, lerp(RX, g.colX(12) + 16, p2), 1), by = lerp(RY, g.lineTop(1) + 8, p1);
  const bw = lerp(30 * U, 46, take), bh = lerp(50 * U, g.lh - 16, take);
  const fill = 1 - take;
  // grayscale 18.96 → 19.96, then held grey
  const gw = S.at('18.96s'), ge = S.at('19.96s');
  const graying = S.f >= gw && S.f < ge;
  const grey = S.f >= ge;
  const ghost = S.on('1.60s') ? clamp01((S.f - S.at('1.60s')) / 24) : 0;
  return (
    <>
      <H at="0.32s" color={C.gold}>Your turn: dbg! without the &amp;</H>
      <RustCard x={X} y={Y} s={s} at="0.32s" code={Q1} border={C.gold} />
      {ghost > 0 && ghost < 1 ? <Lab x={g.colX(5)} y={g.lineTop(1) + 4 - 14 * ghost} s={s} c={C.gold} mono wt={700} o={Math.sin(Math.PI * ghost)}>&amp;</Lab> : null}
      <Mark g={g} line={2} from={15} to={26} at="8.72s" c={C.gold} />
      {S.on('10.16s') ? <Lab x={X} y={Y + 220 + (1 - rIn) * 10} s={46} c={C.gold} wt={800} o={rIn}>Does it compile?</Lab> : null}
      <Tick x={X + codeSize(LET1, s).w + 22} y={g.lineTop(0) + 4} at="14.68s" cross s={60} />
      {/* rect1 beside the card */}
      {S.on('10.16s') ? <>
        {graying ? (
          <Fx x={RX - 40} y={RY - 50} w={420} h={400} effects={[grayscale({amount: clamp01((S.f - gw) / (ge - gw - 4))})]}>
            <Svg style={{left: -(RX - 40), top: -(RY - 50)}}><Rect x={RX} y={RY} fill={0} /></Svg>
          </Fx>
        ) : (
          <Svg><Rect x={RX} y={RY} fill={0} o={rIn} c={grey ? '#acacac' : C.teal} /></Svg>
        )}
        {fill > 0 ? <div style={{position: 'absolute', left: take > 0 ? bx : RX, top: take > 0 ? by : RY, width: take > 0 ? bw : 30 * U, height: take > 0 ? bh : 50 * U, background: rgba(C.teal, 0.12 + 0.5 * Math.min(take * 4, 1) * fill), borderRadius: 4, opacity: rIn * (take > 0.92 ? (1 - take) / 0.08 : 1)}} /> : null}
        <Lab x={RX} y={RY + 50 * U + 14} s={30} c={C.text} mono wt={700} o={rIn}>rect1</Lab>
      </> : null}
      <Ring x={1760} y={190} />
      <CardTag x={X} y={590} at="21.83s">$ cargo build · trimmed</CardTag>
      <Msg text={E_MOVED} x={X} y={590} s={26} at="21.83s" parts={[{from: 0, to: 5, at: '21.83s'}, {from: 5, to: 7, at: '24.60s'}, {from: 7, to: 8, at: '27.77s'}]} />
    </>
  );
};
