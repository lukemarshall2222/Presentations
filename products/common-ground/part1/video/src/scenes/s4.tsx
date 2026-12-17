// Scenes for section 4: Outro (S4-1)
import React from 'react';
import {C, H, useS, rgba, MONO} from '../kit';
import {Illus} from '../fx';
import {Cap, Timetable, ChalkWrite, txt, BOARD, WOOD} from '../motifs';
import {monoStack} from '../palette';

const k = (t: string, c: string = '#5b3fb8') => <span style={{fontFamily: monoStack(MONO), color: c}}>{t}</span>;
const COLS: {h: string; items: [React.ReactNode, string][]}[] = [
  {h: 'names', items: [[<>{k('let')}: bound once</>, '3.12s'], [<>{k('mut')}: may change</>, '5.60s'], [<>{k('const')}: never</>, '6.80s'], [<>shadowing: a new {k('x', '#1f232b')}</>, '8.56s']]},
  {h: 'numbers', items: [['one type each', '12.48s'], ['overflow: panic,', '16.12s'], ['wrap, or your choice', '16.72s']]},
  {h: 'groups', items: [['tuples: mixed types', '19.36s'], ['arrays: one type', '20.16s'], ['both fixed length', '21.68s']]},
];

// ---------------------------------------------------------------- S4-1 What the compiler knows
export const F21: React.FC = () => {
  const S = useS();
  const RX = 100, RY = 230, RW = 1720, RH = 440, TOP = 86, CW = RW / 3;
  const reg = S.ease('0.96s', 14);
  const t0 = S.at('32.00s'), t1 = S.at('32.80s');
  return (
    <>
      <H at={0} color={C.green}>What the compiler knows</H>
      {reg > 0 ? (
        <div style={{position: 'absolute', left: RX, top: RY, width: RW, height: RH, opacity: reg, transform: `translateY(${(1 - reg) * 30}px)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#ece6d6', border: `6px solid ${WOOD}`, boxShadow: '0 20px 50px rgba(0,0,0,0.45)'}} />
          <div style={{position: 'absolute', left: 6, right: 6, top: 6, height: TOP, borderRadius: '10px 10px 0 0', background: BOARD}} />
          {[1, 2].map(i => <div key={i} style={{position: 'absolute', left: i * CW, top: TOP + 6, width: 2, height: RH - TOP - 12, background: 'rgba(255,107,107,0.45)'}} />)}
          {[0, 1, 2, 3, 4].map(r => <div key={r} style={{position: 'absolute', left: 16, right: 16, top: TOP + 70 + r * 66, height: 2, background: 'rgba(106,169,255,0.3)'}} />)}
          {COLS.map((c, i) => (
            <React.Fragment key={c.h}>
              <div style={{position: 'absolute', left: i * CW + 30, top: TOP + 18, ...txt(28, 800, '#6b5a3c'), letterSpacing: 3, textTransform: 'uppercase'}}>{c.h}</div>
              {c.items.map(([t, at], j) => (
                <div key={j} style={{position: 'absolute', left: i * CW + 30, top: TOP + 80 + j * 66, ...txt(34, 600, '#1f232b'), opacity: S.ease(at, 10), transform: `translateX(${(1 - S.ease(at, 10)) * -16}px)`}}>{t}</div>
              ))}
            </React.Fragment>
          ))}
        </div>
      ) : null}
      <ChalkWrite x={RX} width={RW} y={RY + 14} s={58} wt={800} p={S.lin(t0, t1 - t0)} center>Bound to a Name</ChalkWrite>
      <Illus x={RX + RW - 170} y={RY + RH + 10} at="0.96s" />
      {/* the timetable again: most stop at build, the rest at run */}
      {S.on('23.44s') ? <Timetable x={100} y={710} w={1000} h={160} o={S.ease('23.44s', 14)} buildTick={S.ease('26.32s', 14)} runTick={S.ease('28.60s', 14)} /> : null}
      <Cap at="26.32s" x={1160} y={740} s={34} c={C.green} wt={700}>build: most mistakes stop here</Cap>
      <Cap at="28.60s" x={1160} y={800} s={34} c={C.gold} wt={700}>run: the rest stop the program</Cap>
      {S.on('30.48s') ? (
        <div style={{position: 'absolute', left: 100, top: 900, width: 1720 * S.ease('30.48s', 18), height: 80, overflow: 'hidden', borderRadius: 14, background: rgba(C.green, 0.16), border: `2.5px solid ${C.green}`, boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 0, width: 1716, top: 0, height: 76, textAlign: 'center', ...txt(34, 700, C.text), lineHeight: '76px'}}>most mistakes stop at the compiler; the rest stop the program</div>
        </div>
      ) : null}
    </>
  );
};
