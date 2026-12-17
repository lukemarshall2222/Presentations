// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {rings} from '@remotion/effects/rings';
import {C, M, FONT, MONO, rgba, useS, In, T} from '../kit';
import {CodeCard} from '../creusot';
import {Fx, Illus} from '../fx';
import {Rack, RACK_W, slotX, SLOT, camera, ContractLabel, Bench, txt, bell, clamp01, lerp, typed} from '../motifs';

const RY = 800;

// ---------------------------------------------------------------- S0-1 · A test checks the inputs you thought of (rings)
export const F01: React.FC = () => {
  const S = useS();
  const PB = 1800 / RACK_W; // the whole rack in frame
  const cam = camera(S, {tx: 0, s: 1.3}, [
    {at: '14.80s', dur: 16, tx: 1920 - RACK_W * 1.3 - 20, s: 1.3},
    {at: 's1', dur: 26, tx: (1920 - RACK_W * PB) / 2, s: PB},
    {at: '32.84s', dur: 26, tx: 1920 - 60 - RACK_W * 0.8, s: 0.8},
  ]);
  const mid = cam.tx + cam.s * (RACK_W / 2);
  const LW = 600;
  // the rings: from "every" for about a second, masked to a widening ellipse round the label
  const rp = S.ease('20.08s', 16);
  const rO = 1 - S.lin('20.70s', 10);
  const ringsOn = S.on('20.08s') && rO > 0;
  const FXY = 380, FXH = 480, LCY = 470;
  const maxX = cam.tx + cam.s * slotX(SLOT.max);
  const fenceDone = S.lin('35.52s', 12);
  return (
    <>
      <Bench y={880} />
      {/* the unit test */}
      <In at="0.72s" x={100} y={110} from="fade">
        <div style={{opacity: 1 - 0.6 * S.lin('7.52s', 12)}}>
          <div style={{padding: '18px 28px', borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 16px 40px rgba(0,0,0,0.5)', ...txt(36, 500, C.text, true)}}>
            <span style={{color: C.text, fontWeight: 800}}>{typed('assert_eq!', S.lin('0.72s', 30) * 2.7)}</span>
            <span style={{color: C.text}}>{typed('(add_one(2), 3);', clamp01(S.lin('0.72s', 30) * 2.7 - 1) * 1.6)}</span>
          </div>
        </div>
      </In>
      <Illus x={104} y={210} t="for example" at="0.72s" d={10} />
      {/* the rack */}
      <Rack y={RY} tx={cam.tx} s={cam.s} st={{
        tested: S.sp('3.36s'), tag3: S.lin('5.12s', 10), tagOk: S.lin('6.16s', 10),
        dimOthers: S.lin('7.52s', 12) * (1 - S.lin('s1', 20)),
        greys: [S.sp('10.56s'), S.sp('11.52s'), S.sp('12.64s')],
        maxRed: S.lin('14.80s', 10, 12) * (1 - 0.7 * fenceDone),
        lightAll: S.on('20.08s') ? bell(S.lin('20.40s', 26)) : 0,
        faint: S.on('29.36s') ? S.sp('29.36s') : 0, faintTicks: S.lin('29.36s', 12, 8), flash: S.on('31.04s') ? bell(S.lin('31.04s', 22)) : 0,
        fence: S.on('35.52s') ? S.sp('35.52s', 0, {damping: 12}) : 0,
      }} />
      {/* the maximum's tag */}
      {S.on('16.80s') ? (
        <div style={{position: 'absolute', left: maxX + 40 - 700, width: 700, top: RY - 150 * cam.s - 70, textAlign: 'right', opacity: S.lin('16.80s', 10) * (1 - S.lin('35.52s', 10))}}>
          <span style={{display: 'inline-block', padding: '4px 14px', borderRadius: 8, background: rgba(C.red, 0.12), border: `2.5px solid ${C.red}`, ...txt(lerp(30, 26, S.ease('s1', 20)), 700, C.red, true)}}>9,223,372,036,854,775,807</span>
        </div>
      ) : null}
      {/* the rings: one wave from the label along the rack */}
      {ringsOn ? (
        <Fx x={0} y={FXY} w={1920} h={FXH} effects={[rings({colors: ['#b39dff', '#16181d'], center: [clamp01(mid / 1920), (LCY - FXY) / FXH], thickness: 9, gap: 22, offset: (S.f - S.at('20.08s')) * 5})]}
          style={{opacity: rO * 0.9, mixBlendMode: 'screen', WebkitMaskImage: `radial-gradient(ellipse ${40 + 1060 * rp}px ${20 + 440 * rp}px at ${mid}px ${LCY - FXY}px, black 55%, transparent 100%)`, maskImage: `radial-gradient(ellipse ${40 + 1060 * rp}px ${20 + 440 * rp}px at ${mid}px ${LCY - FXY}px, black 55%, transparent 100%)`}}>
          <div style={{position: 'absolute', inset: 0}} />
        </Fx>
      ) : null}
      {/* the contract label above the rack's middle */}
      {S.on('18.16s') ? (
        <div style={{position: 'absolute', left: mid - LW / 2, top: 418 - (1 - S.sp('18.16s')) * 40, opacity: S.lin('18.16s', 10)}}>
          <ContractLabel x={0} y={0} s={30} dash={S.on('27.20s')}
            reqC={S.on('22.88s') ? C.gold : C.violet} reqGlow={S.on('22.88s') ? 1 - 0.6 * S.lin('22.88s', 30, 10) : 0}
            ensGlow={S.on('24.40s') ? 1 - 0.6 * S.lin('24.40s', 30, 10) : 0} />
          {S.on('27.20s') ? <div style={{position: 'absolute', left: 0, top: -48, opacity: S.lin('27.20s', 10), ...txt(28, 600, C.violet), fontStyle: 'italic'}}>if proved:</div> : null}
        </div>
      ) : null}
      {S.on('39.52s') ? (
        <div style={{position: 'absolute', left: 1000, top: 190 + (1 - S.sp('39.52s')) * 30, width: 820, textAlign: 'center', opacity: S.lin('39.52s', 8), ...txt(130, 800, C.text)}}>Creusot</div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0-2 · Title: Plus One, Proved
export const F02: React.FC = () => {
  const S = useS();
  const CX = 560, CY = 300, CW = 800, CH = 704;
  const steps: [string, string][] = [['5.20s', '1 · a new project'], ['6.84s', '2 · read the contract'], ['9.12s', '3 · one command'], ['10.88s', '4 · break it on purpose']];
  const SY0 = 620, SDY = 86;
  return (
    <>
      {S.on('3.96s') ? (
        <>
          <div style={{position: 'absolute', left: 0, top: 96 + (1 - S.sp('3.96s')) * 30, width: 1920, textAlign: 'center', opacity: S.lin('3.96s', 10), ...txt(100, 800, C.text)}}>Plus One, Proved</div>
          <div style={{position: 'absolute', left: 0, top: 222, width: 1920, textAlign: 'center', opacity: S.lin('3.96s', 12, 8), ...txt(38, 500, C.dim)}}>A first proof with Creusot</div>
        </>
      ) : null}
      {/* the clipboard */}
      <In at={0} x={CX} y={CY} w={CW} h={CH} from="up">
        <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: 'linear-gradient(180deg, #5b4a36, #4a3b2b)', boxShadow: '0 24px 60px rgba(0,0,0,0.55)'}} />
        <div style={{position: 'absolute', left: 26, top: 40, right: 26, bottom: 24, borderRadius: 8, background: '#ece6da'}} />
        <div style={{position: 'absolute', left: CW / 2 - 110, top: -18, width: 220, height: 60, borderRadius: 12, background: 'linear-gradient(180deg, #c9ced8, #8f96a3)', border: '2px solid #6c7380'}} />
      </In>
      <Illus x={CX + CW + 24} y={CY + 20} at={0} d={8} />
      {/* the add_one card clipped on */}
      <CodeCard x={CX + 60} y={CY + 56} w={CW - 120} s={24} at="1.84s" lines={[
        {t: '#[requires(a@ < i64::MAX@)]'}, {t: '#[ensures(result@ == a@ + 1)]'}, {t: 'pub fn add_one(a: i64) -> i64 {'}, {t: '    a + 1'}, {t: '}'},
      ]} from="down" />
      {/* the protocol */}
      {S.on('s1') ? <div style={{position: 'absolute', left: CX + 70, top: SY0 - 46, opacity: S.lin('s1', 10), ...txt(26, 800, '#7a6a52'), letterSpacing: 3, textTransform: 'uppercase'}}>protocol</div> : null}
      {steps.map(([k, t], i) => {
        if (!S.on(k)) return null;
        const p = S.lin(k, 18);
        const y = SY0 + i * SDY;
        const red = i === 3 ? S.lin('13.15s', 8) : 0;
        return (
          <div key={k} style={{position: 'absolute', left: CX + 70, top: y}}>
            <div style={{position: 'absolute', left: 0, top: 8, width: 34, height: 34, borderRadius: 6, border: `3px solid ${red > 0 ? C.red : '#6e6150'}`, boxShadow: red > 0 ? `0 0 ${14 * red}px ${rgba(C.red, 0.7)}` : undefined, opacity: Math.min(1, p * 3)}} />
            <div style={{position: 'absolute', left: 58, top: 0, ...txt(40, 500, '#2b2620'), clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`}}>{t}</div>
            {i === 1 && S.on('7.20s') ? <div style={{position: 'absolute', left: 58, top: 50, width: 390 * S.lin('7.20s', 20), height: 4, borderRadius: 2, background: C.violet}} /> : null}
          </div>
        );
      })}
      {S.on('14.88s') ? <div style={{position: 'absolute', left: CX + 128, top: SY0 + 3 * SDY + 52, ...txt(34, 500, '#7a3a3a'), fontStyle: 'italic', clipPath: `inset(0 ${(1 - S.lin('14.88s', 14)) * 100}% 0 0)`}}>and look inside</div> : null}
    </>
  );
};
