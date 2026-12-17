// Scenes for section 10: Outro
import React from 'react';
import {C, FONT, rgba, useS, In} from '../kit';
import {Lab, Rail, Ticket, Timeline, FWD, BACK, PAPER, INK, RAILC} from '../motifs';

/** A tiny garment bag (callback of S6-2), drawn small inside a ticket. */
const MiniBag: React.FC<{o?: number}> = ({o = 1}) => (
  <svg width={70} height={84} viewBox="0 0 70 84" style={{opacity: o, display: 'block'}}>
    <path d="M35,18 L35,8 Q35,2 30,3 Q26,4 27,9" fill="none" stroke="#7d86a3" strokeWidth={3} strokeLinecap="round" />
    <path d="M25,18 L45,18 L64,32 L64,74 Q64,80 58,80 L12,80 Q6,80 6,74 L6,32 Z" fill="#f7efdc" stroke="#b9ab8a" strokeWidth={2.5} strokeLinejoin="round" />
    <line x1={35} y1={24} x2={35} y2={76} stroke="#a89a78" strokeWidth={2} strokeDasharray="4 3" />
  </svg>
);

// ---------------------------------------------------------------- S10-1 · Forward when you borrow, back when you're done
export const F32: React.FC = () => {
  const S = useS();
  const RY = 300, TW = 400, TH = 270, GAP = 30, X0 = (1920 - 4 * TW - 3 * GAP) / 2, TY = RY + 36;
  const fill = (k: string) => (S.on(k) ? S.lin(k, 12) : 0);
  const line = (t: React.ReactNode, c: string, o: number) => o > 0 ? <div style={{opacity: o, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: c, lineHeight: 1.25, marginTop: 8}}>{t}</div> : null;
  const body: React.ReactNode[] = [
    line("references don't change what a program means", INK, fill('4.24s')),
    <>
      {line('values and loans, not addresses', INK, fill('9.04s'))}
      {S.on('9.04s') ? <div style={{marginTop: 14, opacity: S.lin('9.04s', 12, 6)}}><Ticket t="loan ℓ" stub s={24} c={C.teal} /></div> : null}
    </>,
    <div style={{display: 'flex', alignItems: 'flex-start', gap: 12}}>
      <div style={{flex: 1}}>{line('a call is a bag of borrows, one per region', INK, fill('13.92s'))}</div>
      {S.on('13.92s') ? <div style={{marginTop: 14}}><MiniBag o={S.lin('13.92s', 12, 6)} /></div> : null}
    </div>,
    <>
      {line(<span>the call: a <span style={{color: '#2f6fd6'}}>forward</span> function</span>, '#2a4f8f', fill('18.16s'))}
      {line(<span>opening the bag: a <span style={{color: '#b0279a'}}>backward</span> function</span>, '#8a2378', fill('22.08s'))}
    </>,
  ];
  const tl = S.on('29.44s') ? S.ease('29.44s', 22) : 0;
  return (
    <>
      <In at="29.44s" x={0} y={132} w={1920} from="fade">
        <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 76, fontWeight: 800, color: C.text, lineHeight: 1.1}}>
          <span style={{color: FWD}}>Forward</span> and <span style={{color: BACK}}>Back</span>
        </div>
      </In>
      <Rail x1={X0 - 40} x2={1920 - X0 + 40} y={RY} p={S.ease('1.68s', 18)} />
      {[0, 1, 2, 3].map(i => {
        const x = X0 + i * (TW + GAP);
        const o = S.on('1.68s') ? S.lin('1.68s', 10, 8 + i * 4) : 0;
        if (o <= 0) return null;
        return (
          <div key={i} style={{opacity: o}}>
            <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
              <path d={`M${x + TW / 2},${TY} L${x + TW / 2},${RY + 10} Q${x + TW / 2},${RY - 8} ${x + TW / 2 - 12},${RY - 6}`} fill="none" stroke={RAILC} strokeWidth={4} strokeLinecap="round" />
            </svg>
            <div style={{position: 'absolute', left: x, top: TY, width: TW, height: TH, boxSizing: 'border-box', borderRadius: 12, background: PAPER, border: `2px solid ${rgba('#b9ab8a', 0.9)}`, boxShadow: '0 12px 28px rgba(0,0,0,0.4)', padding: '18px 26px 18px 44px'}}>
              <div style={{position: 'absolute', left: 18, top: 12, bottom: 12, borderLeft: `2px dashed ${rgba(INK, 0.3)}`}} />
              <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: '#7a6b4e', letterSpacing: 2}}>{i + 1}</div>
              {body[i]}
            </div>
          </div>
        );
      })}
      {S.on('24.40s') ? <Lab x={0} w={1920} center y={TY + TH + 34} s={34} c={C.green} o={S.lin('24.40s', 12)}>a pure program you can run, and prove things about</Lab> : null}
      {tl > 0 ? <Timeline x1={460} x2={1460} y={860} xa={620} xb={1300} p={tl} fwd={S.on('29.44s', 10) ? S.ease('29.44s', 18, 10) : 0} back={S.on('30.96s') ? S.ease('30.96s', 16) : 0} fwdL="forward when you borrow" backL="back when you're done" s={0.9} /> : null}
    </>
  );
};
