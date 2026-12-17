// Scenes for section 5: The rules are a borrow checker
import React from 'react';
import {C, FONT, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lab, Cap, txt, clamp01, lerp, mix, bump, MONOF, paintRs, PathDraw, Strike, Rail, Counter, Hanger, Garment, Ticket, Cross, FWD, BACK, PAPER, INK, RAILC} from '../motifs';

// ---------------------------------------------------------------- S5-1 · What the rules forbid
const TRIES: {k: string; t: string; why: string; ex?: boolean}[] = [
  {k: '10.32s', t: '&mut x', why: 'already loaned'},
  {k: '14.16s', t: 'move x', why: "can't move a loaned value"},
  {k: '17.68s', t: 'x = 5', why: "can't overwrite a loaned value", ex: true},
];
export const F17: React.FC = () => {
  const S = useS();
  const RY = 380, XX = 1150, PXX = 1500, CY = 760;
  const stubLit = S.on('8.72s') ? S.lin('8.72s', 10) : 0;
  return (
    <>
      <H at="0.2s" color={C.red}>What the rules forbid</H>
      {S.on('5.84s') ? <>
        <Rail x1={940} x2={1760} y={RY} p={S.ease('5.84s', 16)} />
        <Hanger x={XX} y={RY} name="x" o={S.lin('5.84s', 10)}>
          <div style={{boxShadow: stubLit ? `0 0 ${24 * stubLit}px ${rgba(BACK, 0.8)}` : undefined, borderRadius: 10}}><Ticket t="loan ℓ" c={BACK} s={30} stub /></div>
        </Hanger>
        <Hanger x={PXX} y={RY} name="px" o={S.lin('5.84s', 10)}>
          <Garment v="0" />
          <Ticket t="borrow ℓ" c={FWD} s={26} />
        </Hanger>
        <Counter x={100} y={CY} w={1720} h={44} o={S.lin('5.84s', 10)} />
        <Illus x={1650} y={CY + 70} />
      </> : null}
      {TRIES.map((tr, i) => {
        if (!S.on(tr.k)) return null;
        const go = S.ease(tr.k, 14), back = S.ease(tr.k, 14, 14), up = S.ease(tr.k, 16, 30);
        const colY = 260 + i * 130;
        const x = lerp(lerp(120, XX - 280, go), 140, back);
        const y = lerp(CY - 84, colY, up);
        const refused = S.on(tr.k, 13);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: x, top: y, width: 210, height: 72, borderRadius: 12, background: '#1b2444', border: `3px solid ${refused ? C.red : C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONOF, fontSize: 34, whiteSpace: 'pre', boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}}>
              {paintRs(tr.t)}
              {refused ? <div style={{position: 'absolute', right: -18, top: -18, width: 36, height: 36}}><Cross x={0} y={0} s={36} p={S.lin(tr.k, 8, 13)} /></div> : null}
            </div>
            {up > 0.6 ? <div style={{position: 'absolute', left: 380, top: colY + 18, opacity: clamp01((up - 0.6) * 3), ...txt(30, 700, C.red)}}>{tr.why}</div> : null}
            {tr.ex && up > 0.6 ? <div style={{position: 'absolute', left: 140, top: colY + 80, opacity: clamp01((up - 0.6) * 3)}}><Illus x={0} y={0} t="for example" /></div> : null}
          </React.Fragment>
        );
      })}
      {/* s4: each refusal reads only the stub */}
      {S.on('23.52s') ? <Svg>{TRIES.map((tr, i) => {
        const colY = 260 + i * 130 + 36;
        const x1 = [640, 760, 830][i];
        return <PathDraw key={i} d={`M${x1},${colY} C${x1 + 150},${colY} ${XX - 200},${RY + 140} ${XX - 70},${RY + 120}`} p={S.ease('23.52s', 18, i * 4)} c={BACK} w={2.5} />;
      })}</Svg> : null}
      {S.on('23.52s') ? <Lab x={XX - 90} y={RY + 190} s={26} c={C.dim} o={S.lin('23.52s', 10, 16)}>each rule reads only the values</Lab> : null}
      <In at="25.76s" x={140} y={650} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <span style={{position: 'relative', ...txt(32, 700, C.slate, true), border: `2px solid ${rgba(C.slate, 0.6)}`, borderRadius: 999, padding: '2px 18px'}}>'a<Strike p={S.lin('25.76s', 12, 8)} /></span>
          <span style={{...txt(30, 700, C.dim)}}>no lifetimes</span>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S5-2 · Ending a borrow, lazily
const LZ = ['let mut x = 0;', 'let px = &mut x;', '*px = *px + 0;', 'assert!(x == 0);'];
export const F18: React.FC = () => {
  const S = useS();
  const RY = 380, XX = 920, PXX = 1180, GX = 1440, RX = 1700, CY = 780;
  const ring = S.on('10.80s') ? S.lin('10.80s', 16) : 0;
  const stubGlow = S.on('13.60s') && !S.on('15.92s', 20) ? S.lin('13.60s', 8) : 0;
  const home = S.on('15.92s') ? S.ease('15.92s', 22) : 0;
  const fold = S.on('15.92s') ? S.ease('15.92s', 14, 22) : 0;
  const bot = S.on('22.24s') ? S.lin('22.24s', 10) : 0;
  const ghost = S.on('30.08s') ? S.ease('30.08s', 18) : 0;
  const res = S.on('41.00s') ? S.ease('41.00s', 10) : 0;
  const gy = RY + 92;
  return (
    <>
      <H at="0.2s" color={BACK}>Ending a borrow, lazily</H>
      <In at="1.20s" x={110} y={260} from="fade">
        {LZ.map((t, i) => (
          <div key={i} style={{fontFamily: MONOF, fontSize: 32, whiteSpace: 'pre', lineHeight: 1.45, padding: '0 14px', borderRadius: 8, background: i === 3 && S.on('10.80s') ? rgba(C.gold, 0.16 * S.lin('10.80s', 8)) : undefined, borderLeft: `5px solid ${i === 3 && S.on('10.80s') ? C.gold : 'transparent'}`}}>{paintRs(t)}</div>
        ))}
        <div style={{position: 'relative', marginTop: 14, height: 34}}><Illus x={14} y={0} t="for example" /></div>
      </In>
      <Cap at="6.40s" x={120} y={560} c={C.text} s={32}>only when someone needs the value back</Cap>
      {S.on('1.20s') ? <>
        <Rail x1={760} x2={1820} y={RY} p={S.ease('1.20s', 16)} />
        <Hanger x={XX} y={RY} name="x" o={S.lin('1.20s', 10)} />
        <Hanger x={PXX} y={RY} name={bot > 0 ? <span style={{color: '#8a93b0'}}>⊥</span> : 'px'} o={S.lin('1.20s', 10)} empty={bot > 0} />
        <Counter x={720} y={CY} w={1120} h={40} o={S.lin('1.20s', 10)} />
      </> : null}
      {/* the value, travelling home */}
      {S.on('1.20s') ? <div style={{position: 'absolute', left: lerp(PXX, XX, home) - 75, top: gy + (home > 0 && home < 1 ? -bump(home) * 30 : 0), opacity: S.lin('1.20s', 10)}}><Garment v="0" /></div> : null}
      {/* stub on x and ticket on px; they meet over x and fold away */}
      {S.on('1.20s') && fold < 1 ? <>
        <div style={{position: 'absolute', left: XX - 64, top: gy + 130, opacity: (1 - fold) * S.lin('1.20s', 10), transform: `scaleY(${1 - fold})`, boxShadow: stubGlow ? `0 0 ${26 * stubGlow}px ${rgba(BACK, 0.9)}` : undefined, borderRadius: 10}}><Ticket t="loan ℓ" c={BACK} s={28} stub /></div>
        <div style={{position: 'absolute', left: lerp(PXX - 70, XX - 70, home), top: gy + 130 - home * 54, opacity: (1 - fold) * S.lin('1.20s', 10), transform: `scaleY(${1 - fold})`}}><Ticket t="borrow ℓ" c={FWD} s={28} /></div>
      </> : null}
      {bot > 0 ? <Lab x={PXX - 100} w={200} center y={gy + 20} s={28} c={C.dim} o={bot}>unusable</Lab> : null}
      {/* the counter bell, in front of x */}
      {S.on('10.80s') ? (
        <svg style={{position: 'absolute', left: XX - 60, top: CY - 80, overflow: 'visible', opacity: S.lin('10.80s', 6)}} width={120} height={80}>
          <rect x={20} y={72} width={80} height={8} rx={3} fill="#8a93b0" />
          <path d="M28,72 Q28,30 60,28 Q92,30 92,72 Z" fill="#c9b36a" stroke="#8c7a3c" strokeWidth={2} />
          <rect x={56} y={14 + bump(ring) * 8} width={8} height={14} rx={3} fill="#8c7a3c" />
          {[0, 1].map(k => <path key={k} d={`M${100 + k * 16},${20 - k * 6} Q${112 + k * 18},${40} ${100 + k * 16},${60 + k * 6}`} fill="none" stroke={C.gold} strokeWidth={3} opacity={bump(clamp01(ring * 1.4 - k * 0.2))} />)}
          {[0, 1].map(k => <path key={'l' + k} d={`M${20 - k * 16},${20 - k * 6} Q${8 - k * 18},${40} ${20 - k * 16},${60 + k * 6}`} fill="none" stroke={C.gold} strokeWidth={3} opacity={bump(clamp01(ring * 1.4 - k * 0.2))} />)}
        </svg>
      ) : null}
      {S.on('10.80s') ? <Lab x={XX - 200} w={400} center y={CY + 54} s={24} c={C.dim} o={S.lin('10.80s', 10)}>the assert asks for x</Lab> : null}
      {/* s3: ghost values and reserved borrows */}
      {ghost > 0 ? <>
        <Hanger x={GX} y={RY} name=" " o={ghost}><Ticket t="borrow ℓ" c={FWD} s={26} ghost /></Hanger>
        <Lab x={GX - 120} w={230} center y={gy + 70} s={24} c={C.dim} o={ghost}>ghost value: kept, not used</Lab>
      </> : null}
      {S.on('36.08s') ? <>
        <Hanger x={RX} y={RY} name=" " o={S.lin('36.08s', 10)}>
          <div style={{position: 'relative', height: 44, width: 160, display: 'flex', justifyContent: 'center'}}>
            {res < 1 ? <span style={{position: 'absolute', opacity: 1 - res, ...txt(26, 800, INK), background: PAPER, borderRadius: 8, padding: '3px 14px'}}>reserved</span> : null}
            {res > 0 ? <div style={{position: 'absolute', opacity: res}}><Ticket t="borrow" c={FWD} s={26} /></div> : null}
          </div>
        </Hanger>
        <Lab x={RX - 115} w={230} center y={gy + 70} s={24} c={C.dim} o={S.lin('36.08s', 10, 6)}>two-phase: reserved first</Lab>
      </> : null}
      {S.on('1.20s') ? <Illus x={1650} y={CY + 64} at="1.20s" /> : null}
    </>
  );
};
