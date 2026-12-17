// Scenes for section 4: A semantics with no memory
import React from 'react';
import {cylinder} from '@remotion/effects/cylinder';
import {C, FONT, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lab, Cap, txt, clamp01, lerp, mix, bump, MONOF, paintRs, paintLlbc, PathDraw, Strike, Rail, Hanger, Garment, Ticket, FWD, BACK, LLBC, PAPER, INK, RAILC} from '../motifs';

/** A Rust line, painted, absolutely placed. */
const RL: React.FC<{x: number; y: number; t: string; s?: number; lit?: number; o?: number}> = ({x, y, t, s = 32, lit = 0, o = 1}) => (
  <div style={{position: 'absolute', left: x - 14, top: y - 4, padding: '4px 14px', borderRadius: 10, background: rgba(C.gold, 0.14 * lit), borderLeft: `5px solid ${rgba(C.gold, lit)}`, fontFamily: MONOF, fontSize: s, whiteSpace: 'pre', opacity: o, lineHeight: 1.3}}>{paintRs(t)}</div>
);
/** The environment in the paper's notation, one line, for the hangers on screen. */
const Env: React.FC<{x: number; y: number; t: React.ReactNode; o?: number}> = ({x, y, t, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, ...txt(30, 700, C.text), fontFamily: FONT}}>{t}</div>
);

// ---------------------------------------------------------------- S4-1 · LLBC: a small language close to MIR
const PAIRS: [string, string, string, string][] = [
  ['let y = x.0;', 'y := copy x.0', 'copy', '17.76s'],
  ['let px = &mut x;', 'px := &mut x', '&mut', '18.64s'],
  ['let w = v;', 'w := move v', 'move', '16.96s'],
];
export const F14: React.FC = () => {
  const S = useS();
  const PX = 700, PY = 530, ps = 80, pcw = ps * 0.6; // (*px).f
  const brk = (a: number, b: number, k: string, dy = 0) => S.on(k) ? (
    <svg style={{position: 'absolute', left: PX + a * pcw, top: dy < 0 ? PY - 4 : PY + ps * 1.22 + dy, overflow: 'visible', opacity: S.lin(k, 10)}} width={(b - a) * pcw} height={20}>
      <path d={dy < 0 ? `M4,14 L4,2 L${(b - a) * pcw - 4},2 L${(b - a) * pcw - 4},14` : `M4,0 L4,12 L${(b - a) * pcw - 4},12 L${(b - a) * pcw - 4},0`} fill="none" stroke={k === '22.68s' ? C.amber : LLBC} strokeWidth={4} />
    </svg>
  ) : null;
  const addrStrike = S.on('38.48s') ? S.lin('38.48s', 12, 12) : 0;
  return (
    <>
      <H at="2.96s" color={LLBC}>LLBC: the Low-Level Borrow Calculus</H>
      <In at="8.96s" x={136} y={212} from="fade"><span style={{...txt(26, 700, C.dim), border: `2px solid ${rgba(C.dim, 0.5)}`, borderRadius: 999, padding: '3px 16px'}}>MIR: the compiler's form after desugaring</span></In>
      {/* each use made explicit, with a care label */}
      {S.on('15.76s') ? PAIRS.map(([r, l, lab, k], i) => {
        const y = 290 + i * 70;
        return (
          <div key={i} style={{opacity: S.lin('15.76s', 10, i * 3)}}>
            <RL x={170} y={y} t={r} s={30} />
            <div style={{position: 'absolute', left: 560, top: y, ...txt(30, 700, C.dim)}}>⇒</div>
            <div style={{position: 'absolute', left: 640, top: y, fontFamily: MONOF, fontSize: 30, whiteSpace: 'pre'}}>{paintLlbc(l)}</div>
            {S.on(k) ? <div style={{position: 'absolute', left: 940, top: y - 2, opacity: S.lin(k, 8), transform: `rotate(${-3 + i * 2}deg) translateY(${(1 - S.ease(k, 10)) * -16}px)`}}>
              <svg width={40} height={20} style={{position: 'absolute', left: -38, top: 18}}><line x1={0} y1={6} x2={38} y2={6} stroke={PAPER} strokeWidth={2} /></svg>
              <span style={{...txt(26, 800, '#1d6f8f', true), background: PAPER, borderRadius: 6, padding: '3px 14px', border: `2px solid ${rgba(LLBC, 0.8)}`}}>{lab}</span>
            </div> : null}
          </div>
        );
      }) : null}
      <Lab x={1110} y={296} s={24} c={C.dim} o={S.on('18.64s') ? S.lin('18.64s', 10, 6) : 0}>every use says what it does</Lab>
      {/* s1: a place */}
      <In at="21.60s" x={PX} y={PY} from="pop">
        <div style={{fontFamily: MONOF, fontSize: ps, fontWeight: 700, whiteSpace: 'pre', color: C.text, lineHeight: 1.2}}>(<span style={{color: LLBC}}>*</span><span style={{color: C.amber}}>px</span>)<span style={{color: LLBC}}>.f</span></div>
      </In>
      {brk(2, 4, '22.68s')}
      {S.on('22.68s') ? <Lab x={PX + 3 * pcw - 100} w={200} center y={PY + ps * 1.22 + 22} s={26} c={C.amber} o={S.lin('22.68s', 10)}>base variable</Lab> : null}
      {brk(1, 2, '24.16s', -1)}{brk(5, 7, '24.16s', -1)}
      {S.on('24.16s') ? <Lab x={PX + 7 * pcw + 24} y={PY - 30} s={26} c={LLBC} o={S.lin('24.16s', 10)}>path: deref, then field</Lab> : null}
      {/* s2: structured control flow */}
      {S.on('28.80s') ? (
        <div style={{position: 'absolute', left: 1440, top: PY + 10, opacity: S.lin('28.80s', 10), display: 'flex', gap: 18, alignItems: 'center'}}>
          <span style={{...txt(34, 800, C.violet, true), padding: '6px 20px', borderRadius: 12, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.14)}}>if</span>
          <span style={{...txt(34, 800, C.violet, true), padding: '6px 20px', borderRadius: 12, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.14)}}>match</span>
        </div>
      ) : null}
      <Lab x={1440} y={PY - 40} s={26} c={C.dim} o={S.on('28.80s') ? S.lin('28.80s', 10, 6) : 0}>structured, like Rust</Lab>
      {S.on('33.20s') ? <svg style={{position: 'absolute', left: 1440, top: PY + 76, opacity: S.lin('33.20s', 10)}} width={240} height={24}><path d="M4,0 L4,14 L236,14 L236,0" fill="none" stroke={C.violet} strokeWidth={3} /></svg> : null}
      {S.on('33.20s') ? <Lab x={1440} y={PY + 100} s={28} c={C.violet} o={S.lin('33.20s', 10)}>follows the source</Lab> : null}
      {/* s3: no addresses; an environment */}
      {S.on('38.48s') ? (
        <div style={{position: 'absolute', left: 120, top: 500, opacity: S.lin('38.48s', 10) * (1 - 0.5 * addrStrike)}}>
          {['0x7ffd…a0', '…a8', '…b0'].map((a, i) => <div key={i} style={{...txt(30, 600, C.slate, true), height: 50, textAlign: 'right', width: 220}}>{a}</div>)}
          <div style={{position: 'absolute', left: -10, top: 130, width: 270 * addrStrike, height: 5, background: C.red, transform: 'rotate(-26deg)', transformOrigin: '0 50%'}} />
          <div style={{position: 'relative', marginTop: 10}}><Illus x={20} y={0} /></div>
        </div>
      ) : null}
      {S.on('40.40s') ? <>
        <Rail x1={500} x2={1500} y={790} p={S.ease('40.40s', 18)} />
        <Hanger x={760} y={790} name="x" o={S.lin('40.40s', 10, 6)}><Garment v="0" /></Hanger>
        <Env x={960} y={860} t={<span><span style={{fontFamily: MONOF}}>x</span> ↦ <span style={{color: C.amber, fontFamily: MONOF}}>0</span></span>} o={S.lin('40.40s', 10, 10)} />
        <Lab x={960} y={910} s={26} c={C.dim} o={S.lin('40.40s', 10, 14)}>the environment: each variable mapped to a value</Lab>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-2 · A mutable borrow takes the value with it
/** The ticket roll: a strip of cream tickets printed ℓ. As a flat texture for the cylinder, or drawn as a roll. */
const RW = 300, RH = 260, RR = 78;
const RollTexture: React.FC<{off?: number}> = ({off = 0}) => (
  <div style={{position: 'absolute', left: 0, top: 30, width: RW, height: RH - 60, background: PAPER, overflow: 'hidden'}}>
    {Array.from({length: 8}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: i * 50 - 25 + off, top: 0, width: 50, height: RH - 60, borderLeft: `2px dashed ${rgba(INK, 0.45)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 800, '#2d5fb3')}}>ℓ</div>
    ))}
  </div>
);
export const F15: React.FC = () => {
  const S = useS();
  const RY = 470, XS = [400, 760, 1120];
  const lit = (k: string, until?: string) => S.on(k) && !(until && S.on(until)) ? S.lin(k, 8) : 0;
  const v1 = S.on('10.16s') ? S.ease('10.16s', 18) : 0;
  const v2 = S.on('22.08s') ? S.ease('22.08s', 18) : 0;
  const zeroX = lerp(lerp(XS[0], XS[1], v1), XS[2], v2);
  const c0 = S.at('12.96s'), c1 = S.at('14.40s');
  const cOn = S.f >= c0 && S.f < c1;
  const cp = clamp01((S.f - c0) / (c1 - c0));
  const ROLLX = 1500, ROLLY = 380;
  // ticket ℓ: off the roll (12.96 s), torn (13.84 s), borrow half to the 0, stub to x (16.88 s)
  const tOff = S.ease('13.30s', 14);
  const tear = S.ease('13.84s', 12);
  const toPx = S.ease('14.60s', 22);
  const stubHome = S.ease('16.88s', 18);
  const t2 = S.ease('22.60s', 18);
  const stub2 = S.ease('28.24s', 16);
  const bright = S.on('30.24s') ? bump(S.lin('30.24s', 24)) : 0;
  const gy = RY + 92;
  return (
    <>
      <H at="0.2s" color={FWD}>A mutable borrow takes the value with it</H>
      <In at="2.80s" x={0} y={0} from="fade">
        <RL x={120} y={240} t="let mut x = 0;" lit={lit('2.80s', '7.60s')} />
        <RL x={620} y={240} t="let mut px = &mut x;" lit={lit('7.60s', '19.76s')} o={S.on('7.60s') ? 1 : 0.4} />
        <RL x={1200} y={240} t="let ppx = &mut px;" lit={lit('19.76s', '29.12s')} o={S.on('19.76s') ? 1 : 0.4} />
      </In>
      {S.on('5.04s') ? <Rail x1={180} x2={1360} y={RY} p={S.ease('5.04s', 18)} /> : null}
      {S.on('5.04s') ? <Hanger x={XS[0]} y={RY} name="x" o={S.lin('5.04s', 10)} /> : null}
      {S.on('7.60s') ? <Hanger x={XS[1]} y={RY} name="px" o={S.lin('7.60s', 10)} /> : null}
      {S.on('19.76s') ? <Hanger x={XS[2]} y={RY} name="ppx" o={S.lin('19.76s', 10)} /> : null}
      {/* the value */}
      {S.on('5.04s') ? <div style={{position: 'absolute', left: zeroX - 75, top: gy, opacity: S.lin('5.04s', 10)}}><Garment v="0" glow={bright} /></div> : null}
      {/* the ticket roll at the end of the rail; it turns on "fresh" (cylinder 12.96–14.40 s) */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: ROLLX, top: ROLLY, opacity: S.lin('s1', 12)}}>
          <Fx w={RW} h={RH} effects={cOn ? [cylinder({radius: RR, rotation: cp * 150, render: 'front', shading: 0.45})] : []}>
            {cOn ? <RollTexture off={0} /> : (
              <div style={{position: 'absolute', left: RW / 2 - RR, top: 30, width: 2 * RR, height: RH - 60, borderRadius: 10, background: `linear-gradient(90deg, #8f8676, ${PAPER} 35%, ${PAPER} 60%, #8f8676)`, overflow: 'hidden'}}>
                {[-1, 0, 1].map(i => <div key={i} style={{position: 'absolute', left: RR + i * 52 - 1, top: 0, height: '100%', borderLeft: `2px dashed ${rgba(INK, 0.45)}`}} />)}
                <div style={{position: 'absolute', left: RR - 26 + 26, top: (RH - 60) / 2 - 22, transform: 'translateX(-50%)', ...txt(34, 800, '#2d5fb3')}}>ℓ</div>
              </div>
            )}
          </Fx>
          <div style={{position: 'absolute', left: RW / 2 - RR - 10, top: 14, width: 2 * RR + 20, height: 18, borderRadius: 9, background: '#59617d'}} />
          <div style={{position: 'absolute', left: RW / 2 - RR - 10, top: RH - 32, width: 2 * RR + 20, height: 18, borderRadius: 9, background: '#59617d'}} />
          <Lab x={0} y={RH + 4} w={RW} center s={24} c={C.dim}>fresh names</Lab>
        </div>
      ) : null}
      {/* ticket ℓ, torn into borrow and loan */}
      {S.on('13.30s') ? (() => {
        const bx = lerp(lerp(ROLLX + 60, ROLLX - 140, tOff), XS[1] - 70, toPx), by = lerp(lerp(ROLLY + 120, ROLLY + 300, tOff), gy + 128, toPx);
        const bx2 = lerp(bx, XS[2] - 70, t2);
        const sx = lerp(bx - 10 - tear * 120, XS[0] - 64, stubHome), sy = lerp(by + tear * 20, gy + 10, stubHome);
        return <>
          <div style={{position: 'absolute', left: bx2, top: by + (v2 > 0 ? 0 : 0), opacity: S.lin('13.30s', 8)}}><Ticket t={tear > 0.5 ? 'borrow ℓ' : 'ℓ'} c={FWD} s={28} /></div>
          {tear > 0 ? <div style={{position: 'absolute', left: sx, top: sy, opacity: Math.min(1, tear * 2)}}><Ticket t="loan ℓ" c={BACK} s={28} stub /></div> : null}
        </>;
      })() : null}
      {/* s2: a second ticket ℓ′, torn plainly; px keeps the stub */}
      {S.on('22.60s') ? <div style={{position: 'absolute', left: lerp(ROLLX - 60, XS[2] - 70, t2), top: lerp(ROLLY + 280, gy + 184, t2), opacity: S.lin('22.60s', 8)}}><Ticket t="borrow ℓ′" c={FWD} s={28} /></div> : null}
      {S.on('28.24s') ? <div style={{position: 'absolute', left: lerp(XS[2] - 120, XS[1] - 64, stub2), top: lerp(gy + 240, gy + 10, stub2), opacity: S.lin('28.24s', 8)}}><Ticket t="loan ℓ′" c={BACK} s={28} stub /></div> : null}
      {/* the environment, in the paper's notation */}
      <div style={{position: 'absolute', left: 180, top: 880, display: 'flex', gap: 60, ...txt(30, 700, C.text)}}>
        {S.on('5.04s') ? <span style={{opacity: S.lin('5.04s', 10)}}><span style={{fontFamily: MONOF}}>x</span> ↦ {S.on('16.88s') ? <span style={{color: BACK}}>loan ℓ</span> : <span style={{color: C.amber, fontFamily: MONOF}}>0</span>}</span> : null}
        {S.on('16.88s') ? <span style={{opacity: S.lin('16.88s', 10)}}><span style={{fontFamily: MONOF}}>px</span> ↦ {S.on('28.24s') ? <span style={{color: BACK}}>loan ℓ′</span> : <span><span style={{color: FWD}}>borrow ℓ</span> <span style={{color: C.amber, fontFamily: MONOF}}>0</span></span>}</span> : null}
        {S.on('28.24s') ? <span style={{opacity: S.lin('28.24s', 10)}}><span style={{fontFamily: MONOF}}>ppx</span> ↦ <span style={{color: FWD}}>borrow ℓ′ (borrow ℓ</span> <span style={{color: C.amber, fontFamily: MONOF}}>0</span><span style={{color: FWD}}>)</span></span> : null}
      </div>
      {/* s3: no pointers to chase */}
      {S.on('34.24s') ? <Svg><PathDraw d={`M${XS[0]},${RY + 40} C${XS[0] + 200},${RY - 120} ${XS[2] - 200},${RY - 120} ${XS[2] - 10},${RY + 30}`} p={S.ease('34.24s', 16)} c={C.slate} w={4} dash="12 10" /></Svg> : null}
      {S.on('34.24s') ? <div style={{position: 'absolute', left: (XS[0] + XS[2]) / 2 - 60, top: RY - 96, width: 120 * S.lin('34.24s', 10, 14), height: 5, background: C.red, transform: 'rotate(-14deg)'}} /> : null}
      {S.on('34.24s') ? <Lab x={(XS[0] + XS[2]) / 2 + 80} y={RY - 128} s={24} c={C.dim} o={S.lin('34.24s', 10, 14)}>no pointer to chase</Lab> : null}
      <Cap at="37.04s" x={180} y={940} c={C.dim} s={26}>(Stacked Borrows keeps the value in x; here it moves)</Cap>
      {S.on('5.04s') ? <Illus x={1580} y={940} at="5.04s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-3 · Shared borrows leave the value in place
export const F16: React.FC = () => {
  const S = useS();
  const RY = 450, XS = [360, 720, 1060];
  const gy = RY + 92;
  const two = S.on('17.52s');
  const bright = S.on('23.92s') ? bump(S.lin('23.92s', 24)) : 0;
  const tree = S.on('29.04s') ? S.ease('29.04s', 20) : 0;
  const TX = 1560, TY = 560;
  const leafs = [[TX - 150, TY + 200], [TX + 150, TY + 200]];
  const cyc = S.on('35.20s') ? S.ease('35.20s', 18) : 0;
  const snap = S.on('37.88s') ? S.lin('37.88s', 14) : 0;
  return (
    <>
      <H at="0.2s" color={FWD}>Shared borrows leave the value in place</H>
      <In at="5.60s" x={0} y={0} from="fade">
        <RL x={120} y={240} t="let x = (0, 1);" />
        <RL x={560} y={240} t="let px1 = &x;" o={S.on('9.60s') ? 1 : 0.4} />
        <RL x={960} y={240} t="let px2 = &x;" o={S.on('17.52s') ? 1 : 0.4} />
      </In>
      {S.on('7.92s') ? <>
        <Rail x1={160} x2={1240} y={RY} p={S.ease('7.92s', 16)} />
        <Hanger x={XS[0]} y={RY} name="x" o={S.lin('7.92s', 10)}>
          <Garment v="(0, 1)" w={190} vs={32} glow={bright} />
        </Hanger>
      </> : null}
      {S.on('9.60s') ? <Hanger x={XS[1]} y={RY} name="px1" o={S.lin('9.60s', 10)}><div style={{border: `3px solid ${FWD}`, borderRadius: 10, padding: 4}}><Ticket t="shared ℓ" c={FWD} s={28} /></div></Hanger> : null}
      {two ? <Hanger x={XS[2]} y={RY} name="px2" o={S.lin('17.52s', 10)}><div style={{border: `3px solid ${FWD}`, borderRadius: 10, padding: 4}}><Ticket t="shared ℓ′" c={FWD} s={28} /></div></Hanger> : null}
      {S.on('13.36s') ? (
        <div style={{position: 'absolute', left: XS[0] - 90, top: gy + 136, opacity: S.lin('13.36s', 10), transform: `rotate(-4deg) translateY(${(1 - S.ease('13.36s', 12)) * -20}px)`}}>
          <span style={{...txt(30, 800, BACK), background: PAPER, borderRadius: 8, padding: '4px 16px', border: `2px solid ${rgba(BACK, 0.6)}`}}>loans {two ? '{ℓ, ℓ′}' : '{ℓ}'}</span>
        </div>
      ) : null}
      {S.on('21.44s') ? <Svg><PathDraw d={`M${XS[2] - 80},${gy + 30} C${XS[2] - 300},${gy + 260} ${XS[0] + 300},${gy + 240} ${XS[0] + 110},${gy + 160}`} p={S.ease('21.44s', 18)} c={FWD} w={4} dash="12 10" /></Svg> : null}
      {S.on('21.44s') ? <Lab x={(XS[0] + XS[2]) / 2 - 120} y={gy + 250} s={26} c={C.dim} o={S.lin('21.44s', 10, 10)}>who holds ℓ′? read it there</Lab> : null}
      {/* the environment */}
      <div style={{position: 'absolute', left: 160, top: 880, display: 'flex', gap: 56, ...txt(30, 700, C.text)}}>
        {S.on('7.92s') ? <span style={{opacity: S.lin('7.92s', 10)}}><span style={{fontFamily: MONOF}}>x</span> ↦ {S.on('13.36s') ? <span style={{color: BACK}}>loan<sub>s</sub> {two ? '{ℓ, ℓ′}' : '{ℓ}'} </span> : null}<span style={{color: C.amber, fontFamily: MONOF}}>(0, 1)</span></span> : null}
        {S.on('9.60s') ? <span style={{opacity: S.lin('9.60s', 10)}}><span style={{fontFamily: MONOF}}>px1</span> ↦ <span style={{color: FWD}}>borrow<sub>s</sub> ℓ</span></span> : null}
        {two ? <span style={{opacity: S.lin('17.52s', 10)}}><span style={{fontFamily: MONOF}}>px2</span> ↦ <span style={{color: FWD}}>borrow<sub>s</sub> ℓ′</span></span> : null}
      </div>
      {/* s3: a tree; a cycle can't be expressed */}
      {tree > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: tree}}>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
            {leafs.map(([x, y], i) => <line key={i} x1={TX} y1={TY + 30} x2={x} y2={y - 30} stroke={RAILC} strokeWidth={4} />)}
            {cyc > 0 && snap < 1 ? <path d={`M${leafs[1][0] + 30},${leafs[1][1]} C${TX + 300},${TY + 160} ${TX + 220},${TY - 40} ${TX + 40},${TY}`} fill="none" stroke={mix(C.slate, C.red, cyc)} strokeWidth={4} strokeDasharray="12 9" pathLength={1} opacity={1 - snap} transform={snap > 0 ? `translate(${snap * 30},${snap * 40})` : undefined} /> : null}
          </svg>
          {[[TX, TY, 'x'], [leafs[0][0], leafs[0][1], 'px1'], [leafs[1][0], leafs[1][1], 'px2']].map(([x, y, n], i) => (
            <div key={i} style={{position: 'absolute', left: (x as number) - 60, top: (y as number) - 30, width: 120, height: 60, borderRadius: 14, background: '#20294a', border: `2px solid ${RAILC}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, C.text, true)}}>{n}</div>
          ))}
          <Lab x={TX - 200} y={TY - 90} w={400} center s={28} c={C.text}>always a tree</Lab>
        </div>
      ) : null}
      <Cap at="37.88s" x={TX - 150} y={TY + 270} c={C.red} s={28}>unsafe: out of scope</Cap>
      <In at="40.48s" x={TX - 230} y={TY + 330} from="fade"><span style={{...txt(26, 700, C.dim), border: `2px solid ${rgba(C.dim, 0.5)}`, borderRadius: 999, padding: '4px 16px'}}>unsafe code: RustBelt, the complement</span></In>
      {S.on('7.92s') ? <Illus x={1640} y={250} at="7.92s" /> : null}
    </>
  );
};
