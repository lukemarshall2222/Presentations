// Scenes for section 15: The guarantees (S15-1, S15-2, S15-3)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Lb, Pill, Tx, G, Ladder, ladderGeo, Badge, lerp, clamp01, bump, mix, txt} from '../motifs';

type G13 = {h: string; sum: string; b: string[]};
export const GUAR: G13[] = [
  {h: 'The Kernel cannot crash', sum: 'Verus on the source · Lean on the compiled code · Kani', b: ['verus', 'lean', 'kani']},
  {h: 'The right Job runs', sum: 'Verus · Lean · hardware model', b: ['verus', 'lean', 'model']},
  {h: 'Locks are safe, and never deadlock', sum: 'Verus · Lean over every run', b: ['verus', 'lean']},
  {h: 'Time is kept, across every wrap', sum: 'Verus · Lean', b: ['verus', 'lean']},
  {h: 'Sporadic work cannot flood', sum: 'Verus · Lean', b: ['verus', 'lean']},
  {h: 'Budgets are enforced', sum: 'Verus · Lean', b: ['verus', 'lean']},
  {h: 'Faults stay where they start', sum: 'Verus · Lean · Kani · mutants', b: ['verus', 'lean', 'kani', 'bugs']},
  {h: 'Memory is walled', sum: 'Verus · Kani, bit for bit · Config_Checker per binary · Lean', b: ['verus', 'kani', 'checker', 'lean']},
  {h: 'Context switches are exact', sum: 'Lean machine semantics · Verus stub model · Link_Checker', b: ['lean', 'verus', 'checker']},
  {h: 'Messages and protocols behave', sum: 'Verus · Lean · Protocol_Checker · compile-time rules', b: ['verus', 'lean', 'checker', 'rule']},
  {h: 'The binary is the declaration', sum: 'verified checkers on every build · Verus · Lean', b: ['checker', 'verus', 'lean']},
  {h: 'Deadlines are met', sum: 'Lean · Verus for the Analyzer', b: ['lean', 'verus']},
  {h: 'Applications meet their contracts', sum: 'Creusot, two solver pairs', b: ['creusot']},
];
const Dots: React.FC<{b: string[]}> = ({b}) => (
  <div style={{display: 'flex', gap: 6}}>{b.map(k => <Badge key={k} k={k} s={20} />)}</div>
);
// the tray of filed cards at the left edge: stacks fold away as lines form
const TrayStacks: React.FC<{n: number; gone: (i: number) => number; o?: number}> = ({n, gone, o = 1}) => (
  <div style={{position: 'absolute', left: 60, top: 250, display: 'flex', flexDirection: 'column', gap: 10, opacity: o}}>
    {Array.from({length: n}, (_, i) => {
      const g = gone(i);
      return (
        <div key={i} style={{position: 'relative', width: 130, height: 46, opacity: 1 - g, transform: `translateX(${g * 120}px) scaleY(${1 - 0.7 * g})`}}>
          {[0, 1, 2].map(k => <div key={k} style={{position: 'absolute', left: k * 5, top: k * 5, width: 110, height: 32, borderRadius: 5, background: C.panel2, border: `2px solid ${rgba(C.text, 0.4)}`, borderTop: `4px solid ${C.text}`}} />)}
        </div>
      );
    })}
  </div>
);

// ------------------------------------------------------------ S15-1: card stacks folding into list lines, one per sentence
const K1 = ['3.44s', '4.48s', '6.32s', '9.04s', '12.72s', '15.44s', '17.36s'];
export const F63: React.FC = () => {
  const S = useS();
  const trayIn = S.on('1.20s') ? S.ease('1.20s', 14) : 0;
  return (
    <>
      <Lb at="1.20s" x={260} y={150} s={56} c={C.text} wt={800}>Proved</Lb>
      <div style={{transform: `translateX(${lerp(-200, 0, trayIn)}px)`}}>
        <TrayStacks n={13} gone={i => (i < 7 && S.on(K1[i]) ? S.ease(K1[i], 12) : 0)} o={trayIn} />
      </div>
      <div style={{position: 'absolute', left: 260, top: 250, width: 1560, display: 'flex', flexDirection: 'column', gap: 12}}>
        {GUAR.slice(0, 7).map((g, i) => S.on(K1[i]) ? (
          <div key={g.h} style={{opacity: S.lin(K1[i], 10), transform: `scaleY(${lerp(0.3, 1, S.ease(K1[i], 12))})`, transformOrigin: 'left top', borderBottom: `1.5px solid ${rgba(C.line, 0.9)}`, paddingBottom: 8}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <div style={{...txt(38, 800, C.text)}}><span style={{color: C.dim, ...txt(30, 700, C.dim, true)}}>{i + 1}  </span>{g.h}</div>
              <Dots b={g.b} />
            </div>
            {S.on('19.52s') ? <div style={{opacity: S.lin('19.52s', 8), ...txt(24, 600, C.dim)}}>{g.sum}</div> : null}
          </div>
        ) : null)}
      </div>
    </>
  );
};

// ------------------------------------------------------------ S15-2: the guarantees list, continued
const K2 = ['0.96s', '2.08s', '6.00s', '8.72s', '11.04s', '17.28s'];
export const F64: React.FC = () => {
  const S = useS();
  return (
    <>
      <Lb x={100} y={150} s={56} c={C.text} wt={800}>Proved</Lb>
      <TrayStacks n={13} gone={i => (i < 7 ? 1 : S.on(K2[i - 7]) ? S.ease(K2[i - 7], 12) : 0)} />
      {/* lines 1–7, narrowed */}
      <div style={{position: 'absolute', left: 230, top: 260, display: 'flex', flexDirection: 'column', gap: 14}}>
        {GUAR.slice(0, 7).map((g, i) => <div key={g.h} style={{...txt(26, 700, C.text)}}><span style={{...txt(24, 700, C.dim, true)}}>{i + 1}  </span>{g.h}</div>)}
      </div>
      <div style={{position: 'absolute', left: 800, top: 250, width: 1020, display: 'flex', flexDirection: 'column', gap: 12}}>
        {GUAR.slice(7).map((g, i) => {
          const k = K2[i];
          if (!S.on(k)) return null;
          let sum = g.sum;
          if (i === 1 && S.on('4.80s')) sum += ' · down to the machine code';
          if (i === 5 && S.on('21.32s')) sum += ' · never too fast, never too slow';
          return (
            <div key={g.h} style={{opacity: S.lin(k, 10), transform: `scaleY(${lerp(0.3, 1, S.ease(k, 12))})`, transformOrigin: 'left top', borderBottom: `1.5px solid ${rgba(C.line, 0.9)}`, paddingBottom: 8}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div style={{...txt(34, 800, C.text)}}><span style={{...txt(28, 700, C.dim, true)}}>{i + 8}  </span>{g.h}</div>
                <Dots b={g.b} />
              </div>
              <div style={{...txt(22, 600, C.dim), whiteSpace: 'normal'}}>{sum}{i === 4 && S.on('15.76s') ? <span style={{marginLeft: 12, borderRadius: 8, border: `2px solid ${C.amber}`, padding: '0 10px', color: C.amber}}>given the measured times</span> : null}</div>
            </div>
          );
        })}
      </div>
    </>
  );
};

// ------------------------------------------------------------ S15-3: four sentences pinned to four shelves
const SENT: [string, string, number, string][] = [
  ['Verus checked the code as written', '7.20s', 3, C.verus],
  ['Lean checked it as compiled', '9.28s', 2, C.lean],
  ['the checkers re-read the binary', '11.36s', 1, C.checkers],
  ['real boards measured the rest', '13.92s', 0, C.slate],
];
export const F65: React.FC = () => {
  const S = useS();
  const LX = 1500, LY = 640, LW = 300;
  const L = ladderGeo({x: LX, y: LY, w: LW, small: true});
  const title = S.on('14.64s') ? S.ease('14.64s', 16) : 0;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.94 * title}}>
        <Lb x={100} y={150} s={56} c={C.text} wt={800}>Proved</Lb>
        <div style={{position: 'absolute', left: 100, top: 250, display: 'grid', gridTemplateColumns: '800px 800px', gridAutoFlow: 'column', gridTemplateRows: 'repeat(7, 50px)', columnGap: 40}}>
          {GUAR.map((g, i) => <div key={g.h} style={{...txt(28, 700, C.text)}}><span style={{...txt(24, 700, C.dim, true)}}>{i + 1}  </span>{g.h}</div>)}
        </div>
        <Lb at="4.08s" x={100} y={610} s={26} c={C.dim} wt={600} it>of the source and the compiled code; under the assumptions shown; with times measured on the rig</Lb>
        <Svg>
          <G at="0.40s"><Ladder x={LX} y={LY} w={LW} small names fs={24} /></G>
          {SENT.map(([t, k, sh, c], i) => S.on(k) ? <Arrow key={t} x1={1180} y1={L.mid(sh)} x2={LX - 10} y2={L.mid(sh)} at={k} color={c} w={4} /> : null)}
        </Svg>
        {SENT.map(([t, k, sh, c]) => <Lb key={t} at={k} x={160} y={L.mid(sh) - 18} w={1000} s={28} c={c} wt={700} right>{t}</Lb>)}
      </div>
      {title > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 380, width: 1920, textAlign: 'center', opacity: title}}>
          <div style={{...txt(110, 800, C.text), textAlign: 'center'}}>Checked Twice</div>
          {S.on('15.04s') ? <div style={{marginTop: 18, ...txt(36, 600, C.dim), textAlign: 'center', opacity: S.lin('15.04s', 10)}}>What IronOxide proves, what it tests on real boards, and how</div> : null}
        </div>
      ) : null}
    </>
  );
};
