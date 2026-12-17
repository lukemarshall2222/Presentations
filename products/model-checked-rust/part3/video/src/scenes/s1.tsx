// Scenes for section 1: What to carry in (S1-1).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, H, Chip} from '../kit';
import {CodeCard, Mark} from '../kani';
import {Illus} from '../fx';
import {Tx, Strike, lerp} from '../motifs';

// ---------------------------------------------------------------- S1-1 · What to carry in
const RX = 100, RY = 540, RW = 1720, RH = 450;
const POCK = [{x: 130, w: 500}, {x: 650, w: 500}, {x: 1170, w: 620}];
const Pocket: React.FC<{i: number; fill: number; label: string; c: string; children?: React.ReactNode}> = ({i, fill, label, c, children}) => {
  const p = POCK[i];
  return (
    <div style={{position: 'absolute', left: p.x, top: RY + 30, width: p.w, height: RH - 60}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, border: `3px dashed ${rgba(C.slate, 0.55)}`, background: rgba(c, 0.07 * fill)}} />
      <div style={{position: 'absolute', left: 16, top: 12, fontFamily: FONT, fontSize: 26, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: fill > 0 ? c : C.dim}}>{label}</div>
      {fill > 0 ? <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, fill * 1.5)}}>{children}</div> : null}
    </div>
  );
};

export const F03: React.FC = () => {
  const S = useS();
  const unroll = S.ease('0.8s', 30);
  const f1 = S.ease('s1', 14), f2 = S.ease('s2', 14), f3 = S.ease('s3', 14);
  const OX = 12, OY = 70; // output lines inside pocket 3
  const cw = 22 * 0.6;
  const gx = 186, gy = 100, cs = 16, cg = 2; // the 256-byte grid inside pocket 2
  const lift = S.ease('37.0s', 18);
  const grid = S.ease('21.6s', 10);
  return (
    <>
      <H color={C.blue} at={0}>What to carry in</H>
      <CodeCard x={100} y={240} w={610} s={26} gut at="3.6s" lines={[
        {t: 'fn halve_then_double(x: u8) -> u8 {', m: 'c'}, {t: '    (x / 2) * 2', m: 'c'}, {t: '}', m: 'c'},
      ]} />
      <CodeCard x={760} y={240} w={650} s={26} gut at="7.1s" hl={[{at: '13.2s', a: 1, b: 1, c: C.teal, until: 's2'}]} lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn check_round_trip() {', m: 'h'}, {t: '    let x: u8 = kani::any();', m: 'k'},
        {t: '    assert!(halve_then_double(x) == x);', m: 'h'}, {t: '}', m: 'h'},
      ]} />
      {/* the tool roll, unrolling from the left */}
      {unroll > 0 ? (
        <div style={{position: 'absolute', left: RX, top: RY, width: RW * unroll, height: RH, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: RW, height: RH, borderRadius: 18, background: '#27241f', border: `3px solid ${C.slate}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: 10, right: 10, top: 10, bottom: 10, borderRadius: 12, border: `2px dashed ${rgba(C.slate, 0.35)}`}} />
          </div>
        </div>
      ) : null}
      {unroll > 0 && unroll < 1 ? <div style={{position: 'absolute', left: RX + RW * unroll - 24, top: RY - 10, width: 48, height: RH + 20, borderRadius: 24, background: 'linear-gradient(90deg, #3b362e, #5a5246, #3b362e)', border: `3px solid ${C.slate}`}} /> : null}
      {unroll >= 1 ? (
        <>
          <Illus x={RX + 6} y={RY - 40} />
          <Pocket i={0} fill={f1} label="1 · a harness" c={C.teal}>
            <div style={{position: 'absolute', left: 16, top: 70}}><Chip color={C.teal} mono size={34}>#[kani::proof]</Chip></div>
            <div style={{position: 'absolute', left: 16, top: 170, fontFamily: MONO, fontSize: 22, color: C.dim, whiteSpace: 'pre'}}>assert_eq!(halve_then_double(6), 6)</div>
            <Strike at="10.2s" x={16 + 29 * 13.2 - 3} y={186} w={20} />
            <Strike at="10.2s" x={16 + 33 * 13.2 - 3} y={186} w={20} />
            <Illus x={16} y={215} t="for example" />
            <div style={{position: 'absolute', left: 16, top: 280, width: 460, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, lineHeight: 1.25, opacity: S.lin('10.2s', 12)}}>like a test, with no chosen input</div>
          </Pocket>
          <Pocket i={1} fill={f2} label="2 · every input" c={C.violet}>
            <div style={{position: 'absolute', left: 16, top: 56, fontFamily: MONO, fontSize: 25, color: C.violet, fontWeight: 700, whiteSpace: 'pre'}}>let x: u8 = kani::any();</div>
            {S.on('19.4s') ? <div style={{position: 'absolute', left: 30, top: 130, width: 100, height: 56, borderRadius: 10, border: `2px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.dim, opacity: S.lin('19.4s', 8)}}>173</div> : null}
            <Strike at="19.4s" x={22} y={158} w={116} c={C.red} />
            {S.on('19.4s') ? <div style={{position: 'absolute', left: 30, top: 196, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>not random</div> : null}
            {grid > 0 ? Array.from({length: 256}, (_, i) => (
              <div key={i} style={{position: 'absolute', left: gx + (i % 16) * (cs + cg), top: gy + Math.floor(i / 16) * (cs + cg), width: cs, height: cs, borderRadius: 3,
                background: i === 1 && lift > 0 ? 'transparent' : rgba(C.violet, 0.75 * grid), border: i === 1 && lift > 0 ? `1.5px dashed ${C.red}` : undefined}} />
            )) : null}
            {grid > 0 ? <div style={{position: 'absolute', left: 30, top: 270, opacity: grid}}><Chip color={C.violet} size={30}>256</Chip></div> : null}
          </Pocket>
          <Pocket i={2} fill={f3} label="3 · a list of checks" c={C.red}>
            <div style={{position: 'absolute', left: OX, top: OY, fontFamily: MONO, fontSize: 22, color: '#c9ced8', whiteSpace: 'pre'}}>Check 4: check_round_trip.assertion.1</div>
            {[['27.8s', 'function', 9, 25, C.blue], ['28.6s', 'class', 26, 35, C.gold], ['29.4s', 'number', 36, 37, C.teal]].map(([k, t, a, b, c]) => {
              const mid = OX + ((a as number) + (b as number)) / 2 * cw;
              const o = S.lin(k as string, 10);
              return (
                <React.Fragment key={t as string}>
                  <div style={{position: 'absolute', left: OX + (a as number) * cw, top: OY + 32, width: ((b as number) - (a as number)) * cw - 4, height: 3, background: c as string, opacity: o}} />
                  <div style={{position: 'absolute', left: t === 'number' ? mid - 18 : mid - 60, width: t === 'number' ? 100 : 120, top: OY + 38, textAlign: t === 'number' ? 'left' : 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: c as string, opacity: o}}>{t}</div>
                </React.Fragment>
              );
            })}
            <div style={{position: 'absolute', left: OX, top: OY + 86, fontFamily: MONO, fontSize: 22, color: '#c9ced8', whiteSpace: 'pre', opacity: S.lin('30.6s', 8)}}>{'   - Status: '}<span style={{color: C.red}}>FAILURE</span></div>
            <Mark x={OX + 22 * cw + 8} y={OY + 78} s={44} kind="bad" at="30.6s" />
            <div style={{position: 'absolute', left: OX, top: OY + 130, fontFamily: MONO, fontSize: 22, color: C.dim, opacity: S.lin('30.6s', 8)}}>…</div>
            <div style={{position: 'absolute', left: OX, top: OY + 170, fontFamily: MONO, fontSize: 24, color: C.red, fontWeight: 700, whiteSpace: 'pre', opacity: S.lin('30.6s', 8)}}> ** 1 of 4 failed</div>
            {S.on('33.2s') ? <div style={{position: 'absolute', left: OX, top: OY + 230, opacity: S.lin('33.2s', 8), transform: `scale(${1.2 - 0.2 * S.ease('33.2s', 10)})`, transformOrigin: 'left center'}}>
              <div style={{display: 'inline-block', border: `4px solid ${C.red}`, borderRadius: 12, padding: '6px 16px', background: rgba(C.red, 0.1), fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.red}}>VERIFICATION:- FAILED</div>
            </div> : null}
          </Pocket>
        </>
      ) : null}
      {/* one odd number: 1 halves to 0 and doubles back to 0 */}
      {S.on('37.0s') ? (() => {
        const sx = POCK[1].x + gx + 1 * (cs + cg), sy = RY + 30 + gy;
        const tx = 1450, ty = 470;
        return (
          <>
            <div style={{position: 'absolute', left: lerp(sx, tx, lift), top: lerp(sy, ty, lift), width: lerp(cs, 56, lift), height: lerp(cs, 52, lift), borderRadius: 10, background: rgba(C.red, 0.2), border: `3px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32 * lift, fontWeight: 800, color: C.red}}>1</div>
            <Tx at="39.0s" x={tx + 74} y={ty + 6} s={30} wt={700} c={C.text}>halve ⇒ <span style={{fontFamily: MONO, color: C.red}}>0</span></Tx>
            <Tx at="40.2s" x={tx + 250} y={ty + 6} s={30} wt={700} c={C.text}>double ⇒ <span style={{fontFamily: MONO, color: C.red}}>0</span></Tx>
            <Strike at="40.2s" x={tx + 6} y={ty + 26} w={44} c={C.red} />
          </>
        );
      })() : null}
      <Tx at="37.0s" x={1450} y={420} s={24} c={C.dim}>any odd number:</Tx>
    </>
  );
};
void In; void T;
