// Scenes for section 8: Outro
import React from 'react';
import {C, M, FONT, MONO, Svg, rgba, useS} from '../kit';
import {Z3} from '../verus';
import {Hd, Ill, Lbl} from '../motifs';

const CW = 370, CH = 210;
const ContractMini = () => (
  <div style={{padding: 16, fontFamily: MONO, fontSize: 22, color: C.text, lineHeight: 1.5}}>
    <div style={{color: C.text}}>fn f(x: u8) -&gt; (r: u8)</div>
    <div style={{color: C.amber}}>  requires x &lt; 0xff,</div>
    <div style={{color: M.ok}}>  ensures r == x + 1,</div>
    <div style={{color: C.dim, fontFamily: FONT, fontSize: 22, marginTop: 6}}>callers see only this</div>
  </div>
);
const Z3Mini = () => (
  <>
    <Z3 x={30} y={40} s={0.6} />
    <div style={{position: 'absolute', left: 220, top: 30, width: 120, height: 150, borderRadius: 6, background: '#e9dcc0', boxSizing: 'border-box', padding: 8, textAlign: 'center'}}>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 900, color: '#3a2a12'}}>WANTED</div>
      <div style={{fontFamily: MONO, fontSize: 24, color: '#3a2a12', marginTop: 14}}>x = ?</div>
      <div style={{fontFamily: FONT, fontSize: 22, color: '#3a2a12', marginTop: 8}}>any input</div>
    </div>
  </>
);
const VesselMini = () => (
  <svg width={CW} height={CH} style={{position: 'absolute', left: 0, top: 0}}>
    <path d="M60,60 L60,170 Q60,186 76,186 L164,186 Q180,186 180,170 L180,60" fill="none" stroke={C.text} strokeWidth={4} />
    <rect x={64} y={64} width={112} height={118} fill={rgba(M.ex, 0.5)} />
    <path d="M180,62 Q196,70 198,96" fill="none" stroke={M.bad} strokeWidth={5} />
    <circle cx={200} cy={116} r={6} fill={M.bad} /><circle cx={204} cy={140} r={5} fill={M.bad} />
    <text x={120} y={44} fill={M.ex} fontFamily="JetBrains Mono, monospace" fontSize={24} textAnchor="middle">u8</text>
    <rect x={270} y={30} width={50} height={156} fill={rgba(M.sp, 0.5)} />
    <line x1={270} y1={30} x2={270} y2={186} stroke={M.sp} strokeWidth={4} /><line x1={320} y1={30} x2={320} y2={186} stroke={M.sp} strokeWidth={4} />
    <path d="M295,22 L295,6 M285,14 L295,4 L305,14" stroke={M.sp} strokeWidth={4} fill="none" />
    <text x={295} y={206} fill={M.sp} fontFamily="JetBrains Mono, monospace" fontSize={22} textAnchor="middle">int</text>
  </svg>
);
const MosaicMini: React.FC<{hollow: number}> = ({hollow}) => {
  const cols = [M.sp, M.pf, M.ex, M.ex, M.sp, M.pf, M.ex, M.pf, M.ex, M.sp, M.ex, M.ex, M.pf, M.sp, M.ex, M.pf, M.ex, M.sp];
  return (
    <div style={{position: 'absolute', left: 22, top: 22, display: 'grid', gridTemplateColumns: 'repeat(6, 46px)', gap: 8}}>
      {cols.map((c, i) => <div key={i} style={{width: 46, height: 46, borderRadius: 8, boxSizing: 'border-box', border: `3px solid ${c}`, background: c === M.ex ? c : rgba(c, 1 - hollow)}} />)}
    </div>
  );
};
const CopiesMini = () => (
  <>
    {[[20, 40, 130, 120, 'j'], [170, 55, 100, 90, 'j−1'], [290, 70, 60, 60, '0']].map(([x, y, w, h, t], i) => (
      <div key={i} style={{position: 'absolute', left: x as number, top: y as number, width: w as number, height: h as number, boxSizing: 'border-box', borderRadius: 8, border: `2px solid ${M.pf}`, padding: 6, fontFamily: MONO, fontSize: 22, color: M.pf}}>{t}</div>
    ))}
    <svg width={CW} height={CH} style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M150,100 L166,100 M160,94 L168,100 L160,106" stroke={M.pf} strokeWidth={3} fill="none" />
      <path d="M270,100 L286,100 M280,94 L288,100 L280,106" stroke={M.pf} strokeWidth={3} fill="none" />
    </svg>
  </>
);

export const F33: React.FC = () => {
  const S = useS();
  const fade = 1 - S.lin('s6', 12);
  const cards: {x: number; y: number; at: string; node: React.ReactNode}[] = [
    {x: 1050, y: 240, at: 's1', node: <ContractMini />},
    {x: 1450, y: 240, at: '12.1s', node: <Z3Mini />},
    {x: 1050, y: 480, at: '20.3s', node: <VesselMini />},
    {x: 1450, y: 480, at: '26.2s', node: <MosaicMini hollow={S.lin('33.0s', 14)} />},
    {x: 1250, y: 720, at: '37.6s', node: <CopiesMini />},
  ];
  const lines: [string, string, string][] = [
    ['s1', 'Contracts', 'requires is what callers promise, ensures is what the function promises; callers see only the contract.'],
    ['s2', 'The solver checks every input', 'verified means no input breaks it.'],
    ['s3', 'Spec arithmetic is mathematics', 'int and nat never overflow.'],
    ['s4', 'Three modes', 'spec says what’s true, proof shows why, exec does the work; ghost code is checked, then erased.'],
    ['s5', 'Induction', 'a recursive proof function that calls itself on a smaller input.'],
  ];
  const ys = [240, 400, 510, 620, 790];
  return (
    <>
      <Hd c={C.blue} out="s6">Three kinds of code</Hd>
      {fade > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: fade}}>
          {lines.map(([k, h, t], i) => (
            <Lbl key={i} x={100} y={ys[i]} s={28} c={C.text} w={500} at={k} width={880}>
              <span style={{color: [C.amber, C.teal, M.sp, C.blue, M.pf][i], fontWeight: 800}}>{h}: </span>{t}
            </Lbl>
          ))}
          {S.on('0.9s') ? cards.map((cd, i) => {
            const lay = S.ease('0.9s', 12, i * 3);
            const flip = S.ease(cd.at, 14);
            const sx = Math.abs(Math.cos(flip * Math.PI));
            const up = flip > 0.5;
            return (
              <div key={i} style={{position: 'absolute', left: cd.x, top: cd.y + (1 - lay) * 30, width: CW, height: CH, opacity: lay, transform: `scaleX(${Math.max(0.02, sx)})`, borderRadius: 14, overflow: 'hidden', boxSizing: 'border-box',
                border: `2px solid ${up ? C.line : rgba(C.text, 0.15)}`, background: up ? '#111318' : `repeating-linear-gradient(45deg, #1a1d24 0 12px, #20242d 12px 24px)`, boxShadow: '0 14px 30px rgba(0,0,0,0.45)'}}>
                {up ? cd.node : null}
              </div>
            );
          }) : null}
          <Ill x={1660} y={206} at="0.9s" />
        </div>
      ) : null}
      {S.on('s6') ? (
        <div style={{position: 'absolute', left: 260, top: 430, width: 1400, textAlign: 'center', opacity: S.ease('s6', 16, 8), transform: `translateY(${(1 - S.ease('s6', 16, 8)) * 16}px)`, fontFamily: FONT, fontSize: 52, fontWeight: 800, lineHeight: 1.3, color: C.text}}>
          Say what the code must do, show why it does it, and let the solver check it for every input.
        </div>
      ) : null}
    </>
  );
};
