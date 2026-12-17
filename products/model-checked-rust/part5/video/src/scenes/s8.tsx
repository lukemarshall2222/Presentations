// Section 8, outro: S8-1, a curtain call of the four stand-ins (callbacks: the lift, the curtain, the cue
// lamps, the fader desk), then the closing line and the title.
import React from 'react';
import {C, FONT, MONO, rgba, useS, T} from '../kit';
import {Padlock, Contract} from '../kani';
import {Illus} from '../fx';
import {Revolve, TicketStub, Lbl, mix, bell} from '../motifs';
import {FaderDesk} from './s6';

export const F30: React.FC = () => {
  const S = useS();
  const X = [130, 560, 1010, 1440], W = 380, OY = 300, LY = 700;
  const dimAll = 1 - 0.82 * S.ease('50.32s', 20);
  const curt = S.on('31.04s') ? bell(S.lin('31.04s', 40)) : 0;
  const lamps = S.on('34.08s') ? Math.min(7, Math.floor((S.f - S.at('34.08s')) / 3)) : 0;
  const lift = S.ease('1.76s', 26);
  const label = (at: string, x: number, t: React.ReactNode, c = C.text) => (
    <Lbl x={x} y={LY} at={at} s={28} c={c} w={W} center wt={700}>{t}</Lbl>
  );
  const scan = S.on('35.68s') ? Math.min(5, (S.f - S.at('35.68s')) / 5) : -1;
  const lock = S.ease('38.84s', 14);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: dimAll}}>
        <div style={{position: 'absolute', left: 100, top: 640, width: 1720, height: 40, background: 'linear-gradient(180deg, #23262e, #1a1c22)', borderTop: `3px solid ${C.slate}`}} />
        <Illus x={100} y={960} />
        {/* 1. the stub, rising on its lift */}
        {S.on('1.76s') ? (
          <div style={{position: 'absolute', left: X[0] + 40, top: mix(660, 420, lift), width: 300, height: 170, clipPath: `inset(0 0 ${Math.max(0, (mix(660, 420, lift) + 170) - 640)}px 0)`, borderRadius: 16, border: `3px solid ${C.orange}`, background: rgba(C.orange, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>
            <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.orange}}>stub</span>
            <Padlock x={250} y={10} s={34} />
          </div>
        ) : null}
        {label('8.32s', X[0], 'must allow everything the real function could do', C.orange)}
        {/* 2. the contract card with its ticket stub */}
        {S.on('11.36s') ? (
          <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('11.36s', 12), transform: `translateY(${(1 - S.ease('11.36s', 18)) * 50}px)`}}>
            <Contract x={X[1] + 10} y={OY + 40} w={360} s={24} sig="contract" req={[{t: 'requires(…)'}]} ens={[{t: 'ensures(…)'}]} topLabel={S.on('22.52s') ? 'at a call: must show' : ' '} botLabel=" " litTop={S.on('22.52s') ? '22.52s' : undefined} />
          </div>
        ) : null}
        <TicketStub x={X[1] - 20} y={OY + 212} at="11.36s" d={6} s={24} rot={-2} />
        {S.on('14.64s') ? <div style={{position: 'absolute', left: X[1] + 10, top: OY + 2, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.teal, opacity: S.lin('14.64s', 10)}}>✓ checked once</div> : null}
        {S.on('17.76s') ? [0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: X[1] + 20 + i * 120, top: 600, width: 100, height: 30, borderRadius: 6, background: '#f3efe6', border: `2px solid ${C.violet}`, opacity: 0.4 * S.lin('17.76s', 10, i * 4)}} />) : null}
        {label('22.52s', X[1], 'checked once, used at every call; the requires is shown at the call', C.violet)}
        {/* 3. the invariant: pennant on tape, the revolve turns once */}
        {S.on('23.92s') ? <div style={{opacity: S.lin('23.92s', 12)}}><Revolve x={X[2] + 150} y={OY + 210} r={150} rot={360 * S.ease('27.84s', 40)} mark={1} pen={1} label="inv" /></div> : null}
        {curt > 0 ? <div style={{position: 'absolute', left: X[2] + W - 160 * curt, top: OY - 20, width: 160 * curt, height: 360, background: 'repeating-linear-gradient(90deg, #6a1520, #8a1d2a 20px, #6a1520 40px)', borderRadius: '0 0 0 60px', opacity: curt}} /> : null}
        {curt > 0.2 ? <div style={{position: 'absolute', left: X[2] + W - 150, top: OY + 150, fontFamily: FONT, fontSize: 26, fontWeight: 700, fontStyle: 'italic', color: '#f6e7d0', opacity: curt}}>if it ends</div> : null}
        {S.on('34.08s') ? (
          <div style={{position: 'absolute', left: X[2] + 20, top: 600, display: 'flex', gap: 8, opacity: S.lin('34.08s', 8)}}>
            {Array.from({length: 7}, (_, i) => <div key={i} style={{width: 34, height: 34, borderRadius: 17, border: `2px solid ${i === 6 ? C.red : C.slate}`, background: i < Math.min(6, lamps) ? '#fff3c4' : i === 6 && lamps >= 7 ? C.red : '#262a33'}} />)}
          </div>
        ) : null}
        {label('31.04s', X[2], 'proves the result if the loop ends; check that it ends separately', C.violet)}
        {/* 4. the fader desk, its range locked */}
        {S.on('35.68s') ? <div style={{opacity: S.lin('35.68s', 12)}}><FaderDesk x={X[3] + 10} y={OY + 70} n={5} s={0.6} levels={[10, 10, 10, 10, 10]} labels={false} scan={scan} ok={[0, 1, 2, 3, 4].map(i => scan > i + 0.5)} /></div> : null}
        {S.on('38.84s') ? (
          <svg style={{position: 'absolute', left: X[3] + 10, top: OY + 300}} width={400} height={60}>
            <path d={`M 22 6 v 20 H ${22 + 300 * lock + 60 * (1 - lock)}`} stroke={C.violet} strokeWidth={5} fill="none" />
            <path d={`M ${22 + 300 * lock + 60 * (1 - lock)} 26 v -20`} stroke={C.violet} strokeWidth={5} opacity={lock} />
          </svg>
        ) : null}
        {label('38.84s', X[3], 'forall! and exists!, over a fixed range', C.violet)}
        {['Stubs', 'Function contracts', 'Loop invariants', 'Quantifiers'].map((t, i) => S.on(['1.76s', '11.36s', '23.92s', '35.68s'][i]) ? (
          <div key={t} style={{position: 'absolute', left: X[i], top: 226, width: W, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.text, opacity: S.lin(['1.76s', '11.36s', '23.92s', '35.68s'][i], 12)}}>{t}</div>
        ) : null)}
        <div style={{position: 'absolute', left: 100, top: 112, width: 1720, textAlign: 'center', opacity: S.lin('48.08s', 14), fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, lineHeight: 1.3}}>
          {S.on('48.08s') ? 'Write a harness, let every input be possible; when the code is too big to unroll, put something smaller in its place, and make Kani check that too.' : null}
        </div>
      </div>
      {S.on('50.32s') ? (
        <div style={{position: 'absolute', left: 360, top: 380, width: 1200, textAlign: 'center', opacity: S.lin('50.32s', 16), transform: `scale(${0.9 + 0.1 * S.ease('50.32s', 20)})`}}>
          <T s={150} w={800} center lh={1}>Stand-Ins</T>
        </div>
      ) : null}
    </>
  );
};
