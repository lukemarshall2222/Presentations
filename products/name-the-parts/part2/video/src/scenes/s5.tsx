// Scenes for section 5: Outro (S5-1, S5-2)
import React from 'react';
import {C, FONT, rgba, Svg, In} from '../kit';
import {RustCard, TerminalCard, rustGeom, paintRust} from '../rustkit';
import {Illus} from '../fx';
import {useP, lerp, Lab, Cap, MS, U, Rect, geomIn, ADV, LH} from '../motifs';

// ---------------------------------------------------------------- S5-1 The finished program
const FINAL = `#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }

    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }

    fn square(size: u32) -> Self {
        Self { width: size, height: size }
    }
}

fn main() {
    let rect1 = Rectangle { width: 30, height: 50 };
    let sq = Rectangle::square(3);
    println!("{}", rect1.area());
    println!("{}", rect1.can_hold(&sq));
    println!("{sq:?}");
}`;
const LABELS: {t: string; c: string; at: string; line: number}[] = [
  {t: 'data, with names', c: C.teal, at: '2.08s', line: 2},
  {t: 'printable', c: C.green, at: '5.20s', line: 0},
  {t: 'what it can do', c: C.violet, at: '8.88s', line: 12},
  {t: 'using it', c: C.gold, at: '13.04s', line: 23},
];
export const F22: React.FC = () => {
  const {S, e} = useP();
  const s = 32;
  const gi = geomIn(s);
  const W = Math.round(62 * s * ADV + 2 * 32 + 8);
  // the camera: which line sits at screen y 540, and the zoom
  let focus = 4;
  focus = lerp(focus, 3, e('2.08s', 20));
  focus = lerp(focus, 1, e('5.20s', 20));
  focus = lerp(focus, 17, e('8.88s', Math.round((12.6 - 8.88) * 30)));
  focus = lerp(focus, 23, e('13.04s', 24));
  const push = e('1.08s', 30);
  const kIn = lerp(0.9, 1, push);
  // the close-up is a masked window below the chrome; at s1 it gives way to the whole card, fully in frame
  const WIN = {x: 60, y: 128, w: 1800, h: 880};
  const ty = WIN.h / 2 - kIn * gi.lineY(focus);
  const winO = 1 - e('15.04s', 14);
  const wholeO = e('15.04s', 14, 4);
  let cur = -1;
  LABELS.forEach((L, i) => { if (S.on(L.at)) cur = i; });
  return (
    <>
      {winO > 0 && S.on('1.08s') ? (
        <div style={{position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, overflow: 'hidden', borderRadius: 22, border: `2px solid ${rgba(C.slate, 0.45)}`, background: rgba('#0f1115', 0.35), boxSizing: 'border-box', opacity: winO * e('1.08s', 10)}}>
          <div style={{position: 'absolute', left: 40, top: ty, width: W + 600, height: 1400, transform: `scale(${kIn})`, transformOrigin: '0 0'}}>
            <RustCard x={0} y={0} s={s} at="1.08s" code={FINAL} />
            {LABELS.map((L, i) => {
              if (!S.on(L.at)) return null;
              const o = e(L.at, 14) * (i === cur ? 1 : 0.45);
              return (
                <div key={i} style={{position: 'absolute', left: W + 30, top: gi.lineTop(L.line) - 6, opacity: o, display: 'flex', alignItems: 'center', gap: 14}}>
                  <div style={{width: 40, height: 4, background: L.c}} />
                  <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: L.c, whiteSpace: 'nowrap'}}>{L.t}</div>
                </div>
              );
            })}
          </div>
          {/* the window's soft top and bottom edges */}
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 70, background: `linear-gradient(180deg, ${C.bg}, rgba(22,24,29,0))`}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, background: `linear-gradient(0deg, ${C.bg}, rgba(22,24,29,0))`}} />
        </div>
      ) : null}
      {wholeO > 0 ? (
        <div style={{position: 'absolute', left: 80, top: 140, width: W, height: 1400, transform: `scale(0.64)`, transformOrigin: '0 0', opacity: wholeO}}>
          <RustCard x={0} y={0} s={s} at={0} code={FINAL} />
        </div>
      ) : null}
      <TerminalCard x={1080} y={150} s={28} at="15.04s" lines={[{t: '1500', at: '15.60s'}, {t: 'true', at: '16.72s'}, {t: 'Rectangle { width: 3, height: 3 }', at: '21.76s'}]} />
      {S.on('18.48s') ? <Svg>
        <Rect x={1120} y={520} p={e('18.48s', 20)} title="rect1" />
        <rect x={1124} y={524} width={3 * U} height={3 * U} fill={rgba(C.gold, 0.5)} stroke={C.gold} strokeWidth={2} opacity={e('18.48s', 12, 16)} />
        <line x1={1146} y1={536} x2={1400} y2={600} stroke={rgba(C.gold, 0.6)} strokeWidth={2} opacity={e('18.48s', 12, 16)} />
      </Svg> : null}
      {S.on('18.48s') ? <Lab x={1410} y={584} s={28} c={C.gold} mono wt={700} o={e('18.48s', 12, 16)}>sq <span style={{color: C.dim}}>3 × 3, fits inside</span></Lab> : null}
      {S.on('18.48s') ? <Illus x={1420} y={760} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-2 Recap
const ENTRIES: {w: string; code: string; c: string; at: string}[] = [
  {w: 'struct', code: 'Rectangle { width, height }', c: C.teal, at: '1.36s'},
  {w: 'print', code: '#[derive(Debug)]  {:?}  {:#?}  dbg!', c: C.green, at: '6.08s'},
  {w: 'methods', code: 'impl  &self  &mut self  self', c: C.violet, at: '14.40s'},
  {w: 'associated', code: 'Rectangle::square(3)', c: C.blue, at: '25.32s'},
];
export const F23: React.FC = () => {
  const {S, e, pulse} = useP();
  const CX = 260, CW = 1400, CY = 110, CH = 720;
  const all = pulse('32.64s', 26);
  return (
    <>
      <In at="0.16s" x={CX} y={CY} w={CW} h={CH} from="up">
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 26, background: `linear-gradient(160deg, #2a303b, ${C.panel})`, border: `3px solid ${rgba(C.slate, 0.75)}`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 92, background: rgba(C.slate, 0.12), borderBottom: `2px solid ${rgba(C.slate, 0.5)}`}} />
          <div style={{position: 'absolute', left: 56, top: 24, fontFamily: FONT, fontSize: 38, fontWeight: 800, letterSpacing: 10, color: C.slate}}>LICENCE</div>
          <div style={{position: 'absolute', right: 56, top: 32, display: 'flex', gap: 10}}>{[0, 1, 2].map(i => <div key={i} style={{width: 90, height: 8, marginTop: 10, borderRadius: 4, background: rgba(C.slate, 0.3)}} />)}</div>
          {ENTRIES.map((en, i) => {
            const o = S.on(en.at) ? S.ease(en.at, 16) : 0;
            const top = 130 + i * 140;
            return (
              <div key={i} style={{position: 'absolute', left: 56, right: 56, top, height: 120, borderBottom: `2px solid ${rgba(C.slate, 0.3)}`, display: 'flex', alignItems: 'center', gap: 36,
                background: rgba(en.c, 0.1 * all), borderRadius: 10}}>
                <div style={{width: 36, fontFamily: MS, fontSize: 28, fontWeight: 700, color: rgba(C.slate, 0.8)}}>{i + 1}</div>
                <div style={{width: 250, fontFamily: FONT, fontSize: 44, fontWeight: 800, color: en.c, opacity: o}}>{en.w}</div>
                <div style={{fontFamily: MS, fontSize: 36, whiteSpace: 'pre', color: C.text, opacity: o, clipPath: `inset(0 ${(1 - o) * 100}% 0 0)`}}>{paintRust(en.code)}</div>
              </div>
            );
          })}
        </div>
      </In>
      <Illus x={CX + CW - 200} y={CY + CH + 14} at="0.16s" />
      <Cap at="29.12s" x={0} w={1920} center y={900} s={42} c={C.green} wt={700}>data with names, and the behaviour that goes with it</Cap>
    </>
  );
};
