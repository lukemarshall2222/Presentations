// "Where we start": S0101 (the pool over the shop) and S0102 (taking a job).
import React from 'react';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {C, H, MONO, Svg, useS} from '../kit';
import {RustCard, CompilerMessage, rustGeom} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {HTag, lerp, cl01, smooth, wob} from '../world';
import {LOOP_LET, UNLOCK_MSG} from '../code';

// ------------------------------------------------------------------ S0102 Taking a job
export const S0102: React.FC = () => {
  const S = useS();
  const s = 32, CX = 396, CY = 236, CW = 1128;
  const g = rustGeom(CX, CY, s);
  const FX = 340, FY = 200, FW = 1240, FH = 460; // the blur's canvas, round the card
  const lineX = g.colX(27.5), lineY = g.lineY(1);
  const blurIn = S.ease('line', 22, 6), blurOut = S.ease('before', 18, 2);
  const endBlur = 13 * blurIn * (1 - blurOut);
  // the guard's thread runs under the line from .lock() to the semicolon; the tag hangs from it under .lock()
  const tA = g.colX(22), tB = g.colX(55), ty = g.lineTop(2) + 1;
  const draw = S.ease('lock', 16, 2);
  const cut = S.on('semi', 4);
  const fallT = Math.max(0, S.f - S.at('semi', 4));
  const drop = cut ? 0.9 * fallT * fallT : 0;
  const snap = cut ? smooth(fallT / 6) : 0;      // the cut thread whips back to the tag
  const tagX = g.colX(25.5) + (cut ? fallT * 2.4 : 0), tagY = ty + drop;
  const sway = S.on('lock') ? 6 * wob(S.f - S.at('lock', 10), 50, 0.22) + (cut ? fallT * 2.2 : 0) : 0;
  const tagO = S.ease('lock', 10, 8) * (1 - S.lin('semi', 10, 8));
  const relFlash = S.on('rel') ? Math.max(0, Math.sin(cl01(S.lin('rel', 26)) * Math.PI)) : 0;
  const msgO = 1 - S.lin('temp', 10, -4);
  return (<>
    <H at="line" color={C.teal}>Taking a job</H>
    <Fx x={FX} y={FY} w={FW} h={FH} effects={[radialProgressiveBlur({center: [(lineX - FX) / FW, (lineY - FY) / FH], width: 1.5, height: 0.92, start: 0.12, startBlur: 0, endBlur})]}>
      <RustCard x={CX - FX} y={CY - FY} s={s} w={CW} code={LOOP_LET} at="line" border={C.teal}
        hl={[
          {line: 1, at: 'lock', out: 'recv', color: C.gold, from: 22, to: 29},
          {line: 1, at: 'recv', out: 'semi', color: C.teal, from: 38, to: 45},
          {line: 1, at: 'stmt', out: 'semi', color: C.violet, from: 4, to: 55},
          {line: 1, at: 'semi', color: C.gold, from: 54, to: 55},
          {line: 5, at: 'before', d: 10, color: C.green, from: 4, to: 10},
        ]} />
    </Fx>
    <Svg>
      {S.on('lock') && !S.on('semi', 30) ? <g opacity={cut ? 1 - S.lin('semi', 12, 6) : 1}>
        <path d={cut ? `M${tA},${ty + drop} L${lerp(tB, tagX, snap)},${ty + drop}` : `M${tA},${ty} L${lerp(tA, tB, draw)},${ty}`} fill="none" stroke={relFlash > 0 ? '#fff3cf' : '#d8cfb8'} strokeWidth={3 + 2 * relFlash} />
        <circle cx={tA} cy={ty + drop} r={6} fill="#d8cfb8" />
        {!cut ? <circle cx={tB} cy={ty} r={6} fill="#d8cfb8" opacity={draw} /> : null}
      </g> : null}
      {S.on('semi', 2) && !S.on('semi', 22) ? <g opacity={1 - S.lin('semi', 10, 10)} transform={`translate(${tB},${ty}) scale(${0.6 + 0.8 * S.ease('semi', 12, 2)})`}>{[0, 1, 2, 3, 4, 5].map(k => <path key={k} d="M0,-12 V-26" stroke={C.gold} strokeWidth={4} strokeLinecap="round" transform={`rotate(${k * 60 + 30})`} />)}</g> : null}
      {tagO > 0 ? <HTag ax={tagX} ay={tagY} tx={tagX} ty={tagY + 3} t="MutexGuard" c={C.teal} s={20} o={tagO} rot={sway} /> : null}
    </Svg>
    {S.on('temp') && !S.on('semi', 6) ? <Lab x={0} w={1920} center y={640} s={28} c={C.teal} o={S.ease('temp', 12) * (1 - S.lin('semi', 8))}>a temporary: it never gets a name</Lab> : null}
    {S.on('no') ? <div style={{opacity: msgO}}>
      <CompilerMessage text={UNLOCK_MSG} x={110} y={710} s={22} at="no" />
      <Illus x={110} y={934} t="for example · output trimmed" o={S.ease('no', 10, 10)} />
    </div> : null}
    {S.on('before') ? <Lab x={0} w={1920} center y={720} s={36} c={C.gold} o={S.ease('before', 14)} style={{transform: `translateY(${(1 - S.ease('before', 14)) * 16}px)`}}>the guard is dropped at the <span style={{fontFamily: MONO}}>;</span></Lab> : null}
    {S.on('before', 10) ? <Lab x={0} w={1920} center y={780} s={30} wt={600} c={C.dim} o={S.ease('before', 14, 10)}>so the lock is free before <span style={{fontFamily: MONO, color: C.green}}>job()</span> runs</Lab> : null}
  </>);
};
