// Scenes for section 3: Reading a report (S3-1, S3-2)
import React from 'react';
import {xyTranslate} from '@remotion/effects/translate';
import {C, MONO, rgba, useS, In, T, H, Svg, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {ROUND_UP, TEST, StripBody, Readout, Cap, Pill, StMark, lerp, bell, txt} from '../motifs';

// ---------------------------------------------------------------- F11 · S3-1 Anatomy of a check
const BLOCK = [
  'Check 2: round_up.assertion.1',
  '         - Status: FAILURE',
  '         - Description: "attempt to add with overflow"',
  '         - Location: round_up.rs:3:6 in function round_up',
];
const FILE = [...ROUND_UP, '', ...TEST];
export const F11: React.FC = () => {
  const S = useS();
  const lift = S.ease('9.28s', 26);
  const scroll = -150 * S.lin(0, S.at('9.28s'));
  const CX = 220, CY = 300, cs = 20, clh = 29, bh = 4 * clh + 26;
  const RI = 1;
  // the block's final place and size
  const FS = 28, FX = 100, FY = 300, PITCH = 132;
  const fs = lerp(cs, FS, lift), pitch = lerp(clh, PITCH, lift);
  const bx = lerp(CX, FX, lift), by = lerp(CY + scroll + RI * bh + 30, FY, lift);
  const cw = FS * 0.6;
  const lineY = (i: number) => FY + i * PITCH;
  const dimOthers = S.lin('35.92s', 12);
  const lineO = (i: number) => (i === 1 ? 1 : 1 - 0.65 * dimOthers);
  const failRed = S.on('22.64s');
  // the location window
  const W = {x: 1150, y: 300, w: 670, h: 420}, BAR = 44, VW = W.w, VH = W.h - BAR;
  const fs2 = 30, flh = 46, fcw = fs2 * 0.6, gutW = 64;
  const chx = VW / 2, chy = VH / 2;
  const X0 = chx - (gutW + 0.5 * fcw), Y0 = chy - flh / 2;
  const dy = 2 * flh, dx = 5 * fcw;
  const py = S.ease('32.8s', 14), px = S.ease('33.44s', 14);
  const fxOn = S.on('32.8s') && !S.on('33.44s', 16);
  const after = S.on('33.44s', 16);
  return (
    <>
      <H color={C.red}>Anatomy of a check</H>
      {/* the RESULTS column, scrolling past (other blocks greeked) */}
      <div style={{position: 'absolute', left: 100, top: 240, width: 1000, height: 760, overflow: 'hidden', opacity: 1 - lift}}>
        <div style={{position: 'absolute', left: CX - 100, top: CY - 240 + scroll, ...txt(cs, 700, C.text, true)}}>RESULTS:</div>
        {Array.from({length: 7}, (_, b) => b === RI ? null : (
          <div key={b} style={{position: 'absolute', left: CX - 100, top: CY - 240 + scroll + b * bh + 30}}>
            {[0, 1, 2, 3].map(l => <div key={l} style={{marginLeft: l ? 120 : 0, marginTop: 10, width: l ? 200 + rnd(`g${b}${l}`) * 380 : 220 + rnd(`h${b}`) * 120, height: 12, borderRadius: 6, background: rgba(l === 1 ? C.slate : C.dim, l ? 0.3 : 0.5)}} />)}
          </div>
        ))}
      </div>
      {!S.on('9.28s') ? <Illus x={1000} y={250} t="other checks greyed" at={0} /> : null}
      {/* the block */}
      {BLOCK.map((ln, i) => (
        <div key={i} style={{position: 'absolute', left: bx, top: by + i * pitch, whiteSpace: 'pre', ...txt(fs, 600, '#c9ced8', true), opacity: lineO(i)}}>
          {i === 1 ? <>{'         - Status: '}<span style={{color: failRed ? C.red : '#c9ced8', fontWeight: 800}}>FAILURE</span></> : ln}
        </div>
      ))}
      {failRed ? <div style={{position: 'absolute', left: FX + 27 * cw, top: lineY(1) - 4}}><StMark st="bad" s={30} word={false} p={S.sp('22.64s')} /></div> : null}
      {/* tags */}
      <In at="11.76s" x={FX} y={lineY(0) - 48} from="fade"><span style={{opacity: lineO(0)}}><Pill c={C.slate} s={24}>Check 2: its number in this run</Pill></span></In>
      {[['14.56s', 9, 17, 'function'], ['16.48s', 18, 27, 'kind'], ['17.92s', 27, 29, 'counter']].map(([k, a, b, t], i) => (
        <In key={i} at={k} x={FX + (a as number) * cw} y={lineY(0) + 40} w={((b as number) - (a as number)) * cw} from="fade">
          <div style={{opacity: lineO(0)}}>
            <div style={{height: 10, borderLeft: `3px solid ${C.blue}`, borderRight: `3px solid ${C.blue}`, borderBottom: `3px solid ${C.blue}`, margin: '0 3px'}} />
            <div style={{...txt(24, 700, C.blue), textAlign: 'center', marginTop: 4, whiteSpace: 'nowrap', marginLeft: i === 2 ? -20 : 0}}>{t}</div>
          </div>
        </In>
      ))}
      <In at="20.8s" x={FX + 30 * cw + 20} y={lineY(0) - 6} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 12, opacity: lineO(0)}}>
          <span style={{position: 'relative'}}><Pill c={C.slate} s={24} mono>check_round_up</Pill><div style={{position: 'absolute', left: -4, right: -4, top: '50%', height: 3, background: C.red, transform: `scaleX(${S.ease('20.8s', 10, 6)})`, transformOrigin: 'left'}} /></span>
          <span style={{...txt(24, 600, C.dim), fontStyle: 'italic'}}>not the harness</span>
        </div>
      </In>
      <In at="22.64s" d={6} x={FX + 30 * cw} y={lineY(1) - 2} from="left"><Pill c={C.red} s={26}>the answer</Pill></In>
      <In at="26.64s" x={FX + 11 * cw} y={lineY(2) + 44} from="fade"><span style={{opacity: lineO(2)}}><Pill c={C.slate} s={24}>what was checked</Pill></span></In>
      <In at="31.36s" x={FX + 11 * cw} y={lineY(3) + 44} from="fade"><span style={{opacity: lineO(3)}}><Pill c={C.gold} s={24}>file : line : column</Pill></span></In>
      {/* the location window, shifted under a fixed crosshair */}
      <In at="31.36s" x={W.x} y={W.y} w={W.w} h={W.h} from="pop">
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#0b0c10', border: `2px solid ${C.gold}`, overflow: 'hidden'}}>
          <div style={{height: BAR, background: C.panel, borderBottom: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', paddingLeft: 16, ...txt(22, 700, C.dim, true)}}>round_up.rs</div>
          <div style={{position: 'absolute', left: 0, top: BAR, width: VW, height: VH, overflow: 'hidden'}}>
            <Fx x={0} y={0} w={VW + 260} h={VH + 260} effects={fxOn ? [xyTranslate({x: -dx * px, y: -dy * py})] : []}>
              <div style={{position: 'absolute', left: X0 - (after ? dx : 0), top: Y0 - (after ? dy : 0)}}>
                {FILE.map((l, i) => (
                  <div key={i} style={{height: flh, display: 'flex', alignItems: 'center', whiteSpace: 'pre'}}>
                    <span style={{width: gutW, display: 'inline-block', ...txt(fs2 * 0.8, 500, rgba(C.dim, 0.7), true)}}>{i + 1}</span>
                    <span style={{...txt(fs2, 500, i === 2 ? C.text : C.dim, true)}}>{l || ' '}</span>
                  </div>
                ))}
              </div>
            </Fx>
            <svg width={VW} height={VH} style={{position: 'absolute', left: 0, top: 0}}>
              <line x1={chx} y1={0} x2={chx} y2={VH} stroke={rgba(C.gold, 0.7)} strokeWidth={2} />
              <line x1={0} y1={chy} x2={VW} y2={chy} stroke={rgba(C.gold, 0.7)} strokeWidth={2} />
              <rect x={chx - fcw * 0.7} y={chy - flh * 0.45} width={fcw * 1.4} height={flh * 0.9} fill="none" stroke={C.gold} strokeWidth={3} rx={4} />
            </svg>
          </div>
        </div>
      </In>
      <In at="32.8s" d={14} x={W.x} y={W.y + W.h + 14} from="fade"><T s={28} w={700} c={C.gold} mono>line {S.on('33.44s', 14) ? '3, column 6' : '3'}</T></In>
      <In at="33.44s" d={16} x={W.x + W.w - 120} y={W.y + W.h + 8} from="pop"><T s={44} w={800} c={C.gold} mono>3:6</T></In>
      <Illus x={W.x + W.w - 150} y={W.y - 40} t="illustration" at="31.36s" />
    </>
  );
};

// ---------------------------------------------------------------- F12 · S3-2 Three levels of verdict
const CHECKS = [
  ['round_up.assertion.1', 'attempt to add with overflow', 'bad'],
  ['round_up.assertion.2', 'attempt to subtract with overflow', 'bad'],
  ['round_up.assertion.3', 'attempt to divide by zero', 'bad'],
  ['round_up.arithmetic_overflow.1', 'attempt to divide by zero', 'ok'],
  ['round_up.division-by-zero.1', 'division by zero', 'ok'],
  ['round_up.assertion.4', 'attempt to multiply with overflow', 'ok'],
  ['check_round_up.assertion.1', 'assertion failed: r >= x', 'ok'],
] as const;
const FAILED = [
  'Failed Checks: attempt to add with overflow', ' File: "round_up.rs", line 3, in round_up',
  'Failed Checks: attempt to subtract with overflow', ' File: "round_up.rs", line 3, in round_up',
  'Failed Checks: attempt to divide by zero', ' File: "round_up.rs", line 3, in round_up',
];
export const F12: React.FC = () => {
  const S = useS();
  const TR = {x: 360, y: 250, w: 1200};
  const back = S.ease('s3', 20);
  const shrink = S.ease('s2', 22) * (1 - back);
  const comp = S.ease('28.44s', 18);
  const pitch = lerp(56, 40, comp), ss = lerp(22, 17, comp);
  const sy = (i: number) => TR.y + 56 + i * pitch;
  const listY = TR.y + 56 + 7 * 40 + 14;
  const sumY = lerp(TR.y + 56 + 7 * 56 + 12, listY + 6 * 32 + 16, comp);
  const roY = sumY + 44;
  const trH = roY + 84 - TR.y;
  const ink = S.lin('8.64s', 70);
  const n = Math.round(3 * S.ease('11.68s', 18));
  const nudge = S.ease('5.84s', 10);
  // rim path, starting at the left edge by the red strips and running up and round
  const r = 22, x0 = TR.x, y0 = TR.y, x1 = TR.x + TR.w, y1 = TR.y + trH, sy0 = TR.y + 140;
  const rim = `M${x0},${sy0} V${y0 + r} Q${x0},${y0} ${x0 + r},${y0} H${x1 - r} Q${x1},${y0} ${x1},${y0 + r} V${y1 - r} Q${x1},${y1} ${x1 - r},${y1} H${x0 + r} Q${x0},${y1} ${x0},${y1 - r} Z`;
  // run rack
  const RK = {x: 300, y: 280, w: 1320, h: 560};
  const slot = {x: RK.x + 40, y: RK.y + 70, s: 0.4};
  const sc = 1 - (1 - slot.s) * shrink;
  const ox = (slot.x - TR.x * slot.s) / (1 - slot.s), oy = (slot.y - TR.y * slot.s) / (1 - slot.s);
  const bright = (k: string) => (S.on(k) ? 1 : 0.55);
  return (
    <>
      <H color={C.red}>Three levels of verdict</H>
      {/* the run rack */}
      <In at="s2" out="s3" x={RK.x} y={RK.y} w={RK.w} h={RK.h} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 20, border: `2px solid ${rgba(C.slate, 0.5)}`, background: rgba('#0b0d12', 0.6)}} />
        <div style={{position: 'absolute', left: 24, top: 14, ...txt(22, 800, C.slate), letterSpacing: 2, textTransform: 'uppercase'}}>the run: every harness</div>
        <div style={{position: 'absolute', left: 30, top: 60, width: TR.w * slot.s + 20, height: 300, borderRadius: 14, border: `2px dashed ${rgba(C.slate, 0.4)}`}} />
        <div style={{position: 'absolute', left: 620, top: 120, ...txt(26, 600, C.dim, true), lineHeight: 1.6, whiteSpace: 'pre'}}>Manual Harness Summary:{'\n'}Verification failed for - check_round_up</div>
        <div style={{position: 'absolute', left: 30, top: 420, ...txt(28, 700, C.text, true), whiteSpace: 'pre'}}>
          {S.on('19.76s') ? (() => {
            const full = 'Complete - 0 successfully verified harnesses, 1 failures, 1 total.';
            const t = full.slice(0, Math.round(full.length * S.lin('19.76s', 30)));
            const parts = [[0, 11, ''], [11, 12, '21.2s'], [12, 46, ''], [46, 47, '22.56s'], [47, 58, ''], [58, 59, '23.92s'], [59, 66, '']] as [number, number, string][];
            return parts.map(([a, b, k], i) => <span key={i} style={{color: k ? (S.on(k) ? C.gold : C.text) : C.text, fontSize: k && S.on(k) ? 34 : undefined, textShadow: k && S.on(k) ? `0 0 14px ${C.gold}` : undefined}}>{t.slice(a, b)}</span>);
          })() : null}
        </div>
      </In>
      {/* the tray */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${sc})`, transformOrigin: `${ox}px ${oy}px`}}>
        <In at="s1" x={TR.x} y={TR.y} w={TR.w} h={trH} from="fade">
          <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: rgba('#0b0d12', 0.7)}} />
        </In>
        {S.on('s1') ? (
          <Svg>
            <path d={rim} fill="none" stroke={C.teal} strokeWidth={5} opacity={S.lin('s1', 12)} />
            {ink > 0 ? <path d={rim} fill="none" stroke={C.red} strokeWidth={6} pathLength={1} style={{strokeDasharray: `${ink} 1`}} /> : null}
            {ink > 0 ? [0, 1, 2].map(i => <line key={i} x1={TR.x + 20} y1={sy(i) + 20} x2={TR.x} y2={sy(i) + 20} stroke={C.red} strokeWidth={5} opacity={Math.min(1, ink * 8)} />) : null}
          </Svg>
        ) : null}
        <In at="s1" x={TR.x + 28} y={TR.y - 22} from="fade"><Pill c={C.teal} s={26} mono>check_round_up</Pill></In>
        {CHECKS.map(([name, desc, st], i) => (
          <In key={i} at="4.8s" d={i * 2} x={TR.x + 30 - (st === 'bad' ? 14 * nudge : 0)} y={sy(i)} from="right">
            <StripBody w={TR.w - 60} name={name} desc={desc} st={st as any} s={ss} one descC={st === 'bad' && S.on('28.44s') ? rgba(C.red, 0.35) : undefined} />
          </In>
        ))}
        {/* Failed Checks, slid out of the red strips */}
        {S.on('28.44s') ? FAILED.map((l, i) => {
          const k = Math.floor(i / 2);
          const p = S.ease('28.44s', 22, k * 6);
          const yy = lerp(sy(k), listY + i * 32, p);
          return <div key={i} style={{position: 'absolute', left: TR.x + 40, top: yy, whiteSpace: 'pre', ...txt(24, 600, i % 2 ? C.dim : C.red, true), opacity: p}}>{l}</div>;
        }) : null}
        {S.on('33.84s') ? <div style={{position: 'absolute', left: TR.x + 24, top: listY - 10, width: 760, height: 6 * 32 + 16, borderRadius: 10, border: `3px solid ${C.text}`, boxShadow: `0 0 20px ${rgba(C.text, 0.5)}`, opacity: S.lin('33.84s', 8)}} /> : null}
        <In at="11.68s" x={TR.x + 40} y={sumY} from="fade"><span style={{...txt(28, 700, C.red, true), whiteSpace: 'pre'}}>{` ** ${n} of 7 failed`}</span></In>
        <Readout x={TR.x + 40} y={roY} w={600} s={30} at="s1" d={6} state={S.on('15.4s') ? 'bad' : 'off'} />
      </div>
      <Cap at="8.64s" x={TR.x + TR.w - 420} y={TR.y + 6} w={400} c={C.red} s={26} out="s2">one failed check fails the harness</Cap>
      <Illus x={1600} y={232} t="illustration" at="s1" />
    </>
  );
};
