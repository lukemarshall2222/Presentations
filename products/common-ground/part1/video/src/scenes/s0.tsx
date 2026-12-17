// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, H, useS, rgba} from '../kit';
import {RustCard, TerminalCard} from '../rustkit';
import {Illus} from '../fx';
import {Msg, Timetable, Cap, Blackboard, ChalkWrite, ChalkPath, chalk, CHALK} from '../motifs';

export const E0384 = `error[E0384]: cannot assign twice to immutable variable \`x\`
 --> src/main.rs:4:5
2 |     let x = 5;
  |         - first assignment to \`x\`
4 |     x = 6;
  |     ^^^^^ cannot assign twice to immutable variable
help: consider making this binding mutable
2 |     let mut x = 5;
  |         +++`;
export const XPROG = `fn main() {
    let x = 5;
    println!("The value of x is: {x}");
    x = 6;
    println!("The value of x is: {x}");
}`;

// ---------------------------------------------------------------- S0-1 A mistake that never runs
export const F01: React.FC = () => {
  const S = useS();
  const imm = E0384.split('\n')[0].indexOf('immutable variable');
  return (
    <>
      <H at="0.48s" color={C.red}>A mistake that never runs</H>
      <RustCard x={100} y={260} s={28} at="0.48s" code={XPROG}
        hl={[{line: 1, at: '2.88s', color: C.gold}, {line: 3, at: '5.52s', color: C.gold}]} />
      {S.on('8.00s') ? <Timetable x={100} y={640} w={744} h={180} o={S.ease('8.00s', 14)} build={S.ease('11.12s', 14)} strike={S.ease('17.04s', 16)} runAlt={S.ease('18.56s', 14)} /> : null}
      <Illus x={100} y={832} at="8.00s" />
      <TerminalCard x={900} y={260} s={24} w={922} at="11.12s" cmd="cargo run" lines={[]} />
      <Msg text={E0384} x={900} y={420} s={24} at="11.12s"
        draw={[{line: 5, at: '13.76s', dur: 18}]}
        lit={[{line: 0, from: imm, to: imm + 18, at: '14.48s', c: C.red, under: true}]} />
      <Cap at="26.24s" x={100} y={900} s={38} c={C.green} wt={700}>stopped before the program exists</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0-2 Title and road map
const STOPS = [
  {cx: 420, t: 'names', at: '8.16s', w: [['let', '9.12s'], ['mut', '9.76s'], ['constants', '10.64s'], ['shadowing', '11.20s']]},
  {cx: 960, t: 'numbers', at: '12.80s', w: [['types', '13.84s'], ['overflow', '17.76s']]},
  {cx: 1500, t: 'groups', at: '19.52s', w: [['tuples', '20.92s'], ['arrays', '21.88s']]},
] as const;
export const F02: React.FC = () => {
  const S = useS();
  const t0 = S.at('0.00s'), t1 = S.at('1.76s');
  const tp = S.lin(t0, t1 - t0);
  const CY = 480, R0 = 50;
  return (
    <>
      <Blackboard x={120} y={70} w={1680} h={800} o={S.ease('0.00s', 10)} />
      <Illus x={1580} y={925} at="0.00s" />
      <ChalkWrite x={120} width={1680} y={150} s={120} wt={800} p={tp} center>Bound to a Name</ChalkWrite>
      <ChalkWrite x={120} width={1680} y={310} s={46} wt={500} p={S.lin('2.80s', 30)} center c={'#cfcabe'}>Variables, types and the values they hold, in Rust</ChalkWrite>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        {STOPS.map((st, i) => (
          <ChalkPath key={i} d={`M${st.cx - R0},${CY} a${R0},${R0} 0 1,0 ${2 * R0},0 a${R0},${R0} 0 1,0 ${-2 * R0},0`} p={S.ease('6.40s', 18, i * 6)} w={6} />
        ))}
        {[0, 1].map(i => {
          const a = STOPS[i].cx + R0 + 30, b = STOPS[i + 1].cx - R0 - 30;
          return <ChalkPath key={'a' + i} d={`M${a},${CY} L${b},${CY} M${b - 22},${CY - 16} L${b},${CY} L${b - 22},${CY + 16}`} p={S.ease('6.40s', 18, 8 + i * 6)} w={5} />;
        })}
      </svg>
      {STOPS.map((st, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: st.cx - 50, top: CY - 34, width: 100, textAlign: 'center', ...chalk(52, 800), opacity: S.ease('6.40s', 14, 6 + i * 6)}}>{i + 1}</div>
          <div style={{position: 'absolute', left: st.cx - 250, top: CY + 76, width: 500, textAlign: 'center', ...chalk(50, 800), opacity: S.ease(st.at, 12)}}>{st.t}</div>
          {st.w.map(([w, k], j) => (
            <div key={j} style={{position: 'absolute', left: st.cx - 250, top: CY + 150 + j * 52, width: 500, textAlign: 'center', ...chalk(40, 500), color: rgba(CHALK, 0.92), opacity: S.ease(k, 12)}}>{w}</div>
          ))}
        </React.Fragment>
      ))}
    </>
  );
};
