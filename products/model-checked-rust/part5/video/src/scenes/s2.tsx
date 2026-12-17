// Section 2, three stand-ins: S2-1, the cast board (placards that turn on hinges to show their stand-ins).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In} from '../kit';
import {Contract, Padlock} from '../kani';
import {Illus} from '../fx';
import {Cap, Tick, Floor, mix} from '../motifs';
type K = string | number;

/** A placard on a stand that turns on a vertical hinge (CSS 3D) on a key, front to back. */
const Placard: React.FC<{x: number; y: number; w: number; h: number; at: K; turn?: K; front: React.ReactNode; back?: React.ReactNode; d?: number; stand?: number}> = ({x, y, w, h, at, turn, front, back, d = 0, stand = 150}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = turn === undefined ? 0 : S.ease(turn, 22);
  const ang = 180 * p;
  const showBack = ang > 90;
  const o = S.lin(at, 12, d);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h + stand, opacity: o}}>
      <div style={{position: 'absolute', left: w / 2 - 50, top: h - 10, width: 8, height: stand, background: '#5a4330', transform: 'rotate(8deg)'}} />
      <div style={{position: 'absolute', left: w / 2 + 42, top: h - 10, width: 8, height: stand, background: '#5a4330', transform: 'rotate(-8deg)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, perspective: 1600}}>
        <div style={{position: 'absolute', inset: 0, transform: `rotateY(${showBack ? ang - 180 : ang}deg)`, borderRadius: 16, background: showBack ? C.panel2 : '#efe7d4', border: `4px solid ${showBack ? C.line : '#b5a988'}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'visible'}}>
          {showBack ? back : front}
        </div>
      </div>
    </div>
  );
};
const nm = (t: string, c = '#2456a8', s = 40) => <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, textAlign: 'center', whiteSpace: 'nowrap'}}>{t}</div>;

export const F04: React.FC = () => {
  const S = useS();
  const X = [130, 720, 1310], PY = 330, PW = 480, PH = 250;
  const callP = S.ease('24.96s', 20);
  const turnP = S.ease('28.00s', 40, 18);
  return (
    <>
      <Cap at="3.68s" y={160} s={40} c={C.text}>put something smaller in its place</Cap>
      <Cap at="6.72s" y={214} s={40} c={C.teal}>and check it separately</Cap>
      <Illus x={1660} y={110} />
      <Floor y={720} h={60} />
      <Placard x={X[0]} y={PY} w={PW} h={PH} at={0} turn="10.32s" front={nm('rand::random')} back={
        <div style={{textAlign: 'center'}}>{nm('mock_random', C.orange, 44)}<div style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginTop: 8}}>one you wrote</div></div>
      } />
      <Placard x={X[1]} y={PY} w={PW} h={PH} at={0} d={4} turn="17.36s" front={nm('gcd', '#2456a8', 56)} back={
        <div style={{position: 'relative', width: PW - 40, height: PH - 30}}>
          <Contract x={0} y={0} w={PW - 40} s={22} req={[{t: 'requires(min != 0 && max != 0)'}]} ens={[{t: 'ensures(|result| …)'}]} topLabel="what it needs" botLabel="what it gives back" litTop="18.68s" litBot="19.76s" />
        </div>
      } />
      <Placard x={X[2]} y={PY} w={PW} h={PH} at={0} d={8} turn="28.00s" front={nm('while x > 1 { … }', '#2456a8', 36)} back={
        <svg width={PW - 40} height={PH - 30}>
          <ellipse cx={(PW - 40) / 2} cy={(PH - 30) / 2 + 10} rx={150} ry={70} fill="none" stroke={rgba(C.violet, 0.35)} strokeWidth={4} strokeDasharray="10 10" />
          {(() => {
            const a = -Math.PI / 2 + 2 * Math.PI * 0.92 * turnP, cx = (PW - 40) / 2, cy = (PH - 30) / 2 + 10;
            const pts = Array.from({length: 40}, (_, k) => { const t = -Math.PI / 2 + (a + Math.PI / 2) * k / 39; return `${cx + 150 * Math.cos(t)},${cy + 70 * Math.sin(t)}`; });
            return <><polyline points={pts.join(' ')} fill="none" stroke={C.violet} strokeWidth={7} strokeLinecap="round" />{turnP > 0.95 ? <polygon points={`${cx + 150 * Math.cos(a)},${cy + 70 * Math.sin(a)}`} /> : null}<circle cx={cx + 150 * Math.cos(a)} cy={cy + 70 * Math.sin(a)} r={12} fill={C.violet} /></>;
          })()}
          <text x={(PW - 40) / 2} y={(PH - 30) / 2 + 22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.text}>one turn</text>
        </svg>
      } />
      {/* stub: padlock, you vouch */}
      {S.on('13.36s') ? (
        <In at="13.36s" x={X[0] + 60} y={PY + PH + 30} from="down">
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{position: 'relative', width: 44, height: 52}}><Padlock x={0} y={0} s={44} /></div>
            <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.orange}}>you vouch for it</span>
          </div>
        </In>
      ) : null}
      <Tick x={X[1] + 80} y={PY + PH + 28} at="21.92s" c={C.teal} label="checked once" />
      {/* three faint copies of the card drop onto call sites below the stage */}
      {S.on('24.96s') ? [0, 1, 2].map(k => (
        <div key={k} style={{position: 'absolute', left: X[1] - 40 + k * 200, top: mix(PY + 60, 820, callP), opacity: 0.55 * callP}}>
          <div style={{width: 160, height: 92, borderRadius: 8, background: '#f3efe6', border: `3px solid ${C.violet}`, opacity: 0.7}}>
            <div style={{height: 44, borderBottom: '2px solid #c9c2b2', background: rgba(C.gold, 0.3)}} />
          </div>
        </div>
      )) : null}
      {S.on('24.96s') ? [0, 1, 2].map(k => (
        <div key={'c' + k} style={{position: 'absolute', left: X[1] - 40 + k * 200, top: 925, width: 160, textAlign: 'center', fontFamily: MONO, fontSize: 24, color: C.blue, opacity: S.lin('24.96s', 12, 10)}}>gcd(…)</div>
      )) : null}
      <Tick x={X[2] + 60} y={PY + PH + 28} at="31.84s" c={C.teal} label="checked by induction" />
      {S.on('33.20s') ? (
        <In at="33.20s" x={X[2] + 120} y={PY + PH + 90} from="fade">
          <div style={{position: 'relative', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold}}>
            unwind
            <div style={{position: 'absolute', left: -8, top: '50%', height: 4, width: `${(110 + 16) * S.ease('33.20s', 12, 6)}px`, background: C.red}} />
          </div>
        </In>
      ) : null}
      {/* the fourth, smaller placard: the words */}
      {S.on('34.64s') ? (
        <div style={{position: 'absolute', left: 1290, top: mix(1000, 800, S.ease('34.64s', 22)), width: 520, opacity: S.lin('34.64s', 12)}}>
          <div style={{borderRadius: 14, background: '#efe7d4', border: '4px solid #b5a988', padding: '14px 0', textAlign: 'center', boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
            <span style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: '#6a4bc4'}}>forall!</span>
            <span style={{fontFamily: FONT, fontSize: 36, color: '#5a4a2a'}}> · </span>
            <span style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: '#6a4bc4'}}>exists!</span>
          </div>
          <div style={{display: 'flex', gap: 8, justifyContent: 'center', marginTop: 18}}>
            {Array.from({length: 10}, (_, k) => <div key={k} style={{width: 38, height: 38, borderRadius: 6, border: `2px solid ${rgba(C.violet, 0.7)}`, background: rgba(C.violet, 0.1)}} />)}
          </div>
          {S.on('40.64s') ? <div style={{margin: '8px auto 0', height: 5, borderRadius: 3, background: C.violet, width: 452 * S.ease('40.64s', 20)}} /> : null}
        </div>
      ) : null}
    </>
  );
};
