// Cold open, title, and what Lean does with an expression.
import React from 'react';
import {rainFall} from '@remotion/effects/rain-fall';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, paintLean, fixW, leanGeom} from '../lean';
import {Term, termG} from '../term';
import {Fx, Illus, Lab} from '../motifs';
import {LaunchSite, Clipboard, lerp, smooth, cl01, mono, mix} from '../world';
import {EVAL_12, EVAL_12_OUT, SESSION_CMD, QUESTION, TYPED_DAVID, GREET_DAVID, TYPED_ADA, GREET_ADA, CHECK_SUCC, EVAL_SUCC4, SUCC_TYPE, EVAL_SUCC4_OUT} from '../code';

// ------------------------------------------------------------------ S0001 Same program, different answers
const EC = {x: 110, y: 520, w: 640, s: 36};
const TM = {x: 1000, y: 478, s: 28};
const WIN = {x: 640, y: 196, w: 640, h: 236};
export const S0001: React.FC = () => {
  const S = useS();
  const lines = [
    {t: SESSION_CMD, k: 'cmd' as const, at: 'name'}, QUESTION, {t: TYPED_DAVID, k: 'in' as const}, GREET_DAVID,
    {t: SESSION_CMD, k: 'cmd' as const, at: 'twice'}, QUESTION, {t: TYPED_ADA, k: 'in' as const}, GREET_ADA,
  ];
  const tg = termG({...TM, lines, exit: 0});
  // the day label turns over on "again"
  const flip = S.on('again') ? S.lin('again', 14) : 0;
  const day = flip < 0.5 ? 'Mon' : 'Tue';
  const sq = Math.abs(Math.cos(flip * Math.PI));
  // the 3 is set again on the same spot
  const stamp = S.on('again', 16) ? S.ease('again', 12, 16) : 0;
  const ring = S.on('again', 26) ? interpolate(S.f, [S.at('again', 26), S.at('again', 48)], [0, 1], CL) : 0;
  // rain window
  const open = S.on('rain') ? S.ease('rain', 22) : 0;
  const rainT = Math.max(0, (S.f - S.at('rain', 8)) / 30);
  const grey = S.on('rain') ? S.ease('rain', 40, 4) : 0;
  const how = S.on('how') ? S.ease('how', 14) : 0;
  const hiTyped = S.on('world') ? S.ease('world', 10) * (1 - how) : 0;
  const replyY = EC.y + 104;
  return (<>
    {/* the day, above the card */}
    {S.on('ask') ? <div style={{position: 'absolute', left: EC.x, top: EC.y - 78, display: 'flex', alignItems: 'center', gap: 14, opacity: S.ease('ask', 12)}}>
      <div style={{width: 92, height: 52, borderRadius: 10, background: C.panel2, border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scaleY(${sq})`}}>
        <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.dim, letterSpacing: 1}}>{day}</span>
      </div>
      <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>{flip >= 0.5 ? 'the next day' : 'today'}</span>
    </div> : null}
    <LeanCard x={EC.x} y={EC.y} w={EC.w} s={EC.s} at="ask" lines={[EVAL_12]} hl={[{at: 'again', a: 1, b: 1, until: 'same'}]} />
    <Info x={EC.x} y={replyY} w={EC.w} s={EC.s} at="three" lines={[EVAL_12_OUT]} />
    {/* the second stamp lands exactly on the first */}
    {stamp > 0 && stamp < 1 ? <div style={{position: 'absolute', left: EC.x + EC.s * 0.7 + 2, top: replyY + EC.s * 0.4 + Math.max(22, EC.s * 0.72) * 1.2 + EC.s * 0.2 - (1 - stamp) * 40, fontFamily: mono, fontSize: EC.s, lineHeight: 1.45, color: C.gold, opacity: (1 - stamp) * 0.9, transform: `scale(${1 + 0.4 * (1 - stamp)})`, transformOrigin: '0 60%'}}>{EVAL_12_OUT}</div> : null}
    {ring > 0 && ring < 1 ? <Svg><circle cx={EC.x + EC.s * 0.7 + 2 + EC.s * 0.3} cy={replyY + 92} r={22 + 40 * ring} fill="none" stroke={C.gold} strokeWidth={3} opacity={1 - ring} /></Svg> : null}
    {S.on('same') ? <Lab x={EC.x} y={replyY + 150} s={30} c={C.dim} wt={600} o={S.ease('same', 14)}>same expression, same result</Lab> : null}
    {S.on('easy') ? <Lab x={EC.x} y={replyY + 196} s={26} c={rgba(C.dim, 0.85)} wt={500} o={S.ease('easy', 14)}>easy to reason about</Lab> : null}
    {/* the terminal: two runs */}
    <Term x={TM.x} y={TM.y} s={TM.s} at="name" lines={lines} exit={0} />
    {S.on('name') ? <Illus x={TM.x} y={TM.y + tg.h + 14} t="illustration of an interactive run" o={S.ease('name', 12)} /> : null}
    {S.on('twice', 40) ? <Illus x={tg.colX(TYPED_ADA.length) + 24 + 200} y={tg.lineTop(6) + 9} t="for example" o={S.ease('twice', 12, 40)} /> : null}
    {hiTyped > 0 ? <Svg>{[2, 6].map(i => <rect key={i} x={tg.colX(0) - 8} y={tg.lineTop(i) + 4} width={(i === 2 ? TYPED_DAVID : TYPED_ADA).length * tg.cw + 16} height={tg.lh - 8} rx={8} fill="none" stroke={C.gold} strokeWidth={2.5} opacity={hiTyped} />)}</Svg> : null}
    {how > 0 ? <Svg>
      <rect x={EC.x - 6} y={replyY - 6} width={EC.w + 12} height={120} rx={18} fill="none" stroke={C.gold} strokeWidth={3} opacity={how} />
      {[3, 7].map(i => <line key={i} x1={tg.colX(0)} y1={tg.lineTop(i) + tg.lh - 4} x2={tg.colX(0) + (i === 3 ? GREET_DAVID : GREET_ADA).length * tg.cw * how} y2={tg.lineTop(i) + tg.lh - 4} stroke={C.gold} strokeWidth={3} />)}
    </Svg> : null}
    {/* a window onto the launch site; rain falls in it only */}
    {S.on('rain') ? <>
      <div style={{position: 'absolute', left: WIN.x - 10, top: WIN.y - 10, width: WIN.w + 20, height: WIN.h + 20, borderRadius: 18, background: '#0d0f13', border: `3px solid ${C.line}`, boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}} />
      <Fx x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} effects={rainT > 0 ? [rainFall({time: Math.min(10, rainT), drops: 2600, size: 1.6, speed: 2600, wind: 110, opacity: 0.9 * cl01(rainT * 2), color: '#b7cbe6', appearance: 'soft-solid', seed: 7})] : []}>
        <svg width={WIN.w} height={WIN.h} viewBox="330 190 1300 478" preserveAspectRatio="xMidYMid slice"><LaunchSite clear={1 - 0.85 * grey} fence={false} /></svg>
      </Fx>
      {/* the shutters slide apart as the window opens */}
      {open < 1 ? <>
        <div style={{position: 'absolute', left: WIN.x, top: WIN.y, width: (WIN.w / 2) * (1 - open), height: WIN.h, background: '#2a2f38', borderRight: `2px solid ${C.line}`}} />
        <div style={{position: 'absolute', left: WIN.x + WIN.w / 2 + (WIN.w / 2) * open, top: WIN.y, width: (WIN.w / 2) * (1 - open), height: WIN.h, background: '#2a2f38', borderLeft: `2px solid ${C.line}`}} />
      </> : null}
      <Illus x={WIN.x + 4} y={WIN.y + WIN.h + 18} t="illustration" o={open} />
      <Lab x={WIN.x + WIN.w - 190} y={WIN.y + WIN.h + 18} s={22} c={C.dim} o={open}>the launch pad</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const TITLE = 'Describe, Then Do';
export const SUB = ['how a language that never changes', 'talks to a world that does'];
export const S0002: React.FC = () => {
  const S = useS();
  const enter = S.sp('plan', 0, {damping: 18});
  // the clipboard swings on its hook and settles
  const t = (S.f - S.at('plan')) / 30;
  const swing = 5 * Math.exp(-t * 1.6) * Math.cos(t * 5.2) * cl01(t * 3);
  const nT = S.on('title') ? Math.min(TITLE.length, Math.floor((S.f - S.at('title')) / 2.2)) : 0;
  const subN = S.on('sub') ? Math.floor((S.f - S.at('sub')) / 0.6) : 0;
  const sub = SUB.join('\n');
  const n1 = Math.min(SUB[0].length, subN), n2 = Math.max(0, Math.min(SUB[1].length, subN - SUB[0].length));
  const CX = 1330, CY = 300, W = 1040, Hh = 680;
  return (<>
    <Svg style={{opacity: Math.min(1, enter * 1.5)}}>
      <g transform="translate(-420,40) scale(1.0)"><LaunchSite clear={1} clip={false} /></g>
      {/* the clipboard hangs from a hook on the post */}
      <g transform={`translate(${CX},${CY - 40}) rotate(${swing}) translate(${-W / 2},${(1 - enter) * 60 + 40})`}>
        <line x1={W / 2} y1={-40} x2={W / 2} y2={10} stroke="#9aa1ab" strokeWidth={6} />
        <Clipboard W={W} H={Hh} title={TITLE} nT={nT} caret={false} />
        <SubLines W={W} l1={SUB[0].slice(0, n1)} l2={SUB[1].slice(0, n2)} />
      </g>
      <circle cx={CX} cy={CY - 46} r={10} fill="#c4cad2" stroke="#555b64" strokeWidth={3} />
    </Svg>
    {void sub}
  </>);
};
export const SubLines: React.FC<{W: number; l1: string; l2: string}> = ({W, l1, l2}) => (
  <g fontFamily={FONT} fontWeight={600} fontSize={36} fill="#4f4a3e" textAnchor="middle">
    <text x={W / 2} y={92 + 262}>{l1}</text>
    <text x={W / 2} y={92 + 308}>{l2}</text>
  </g>
);

// ------------------------------------------------------------------ S0101 Expressions, values, arrows
const CC = {x: 980, y: 340, w: 830, s: 34};
const RB = {x: 980, y: 520, w: 830, h: 400};
export const S0101: React.FC = () => {
  const S = useS();
  const caps: [string, string, React.ReactNode][] = [
    ['expr', 'evaluate an expression:', null],
    ['replace', 'replace each part by its value, until one value is left', null],
    ['name', 'a name always stands for the same value', null],
    ['type', 'every expression has a type, checked before anything runs', null],
  ];
  // the reply: the type, which parts at its arrow
  const part = S.on('arrow') ? S.ease('arrow', 22) : 0;
  const fs = 56, cw = fs * 0.6;
  const ty = RB.y + 120;
  const tx = RB.x + 40;
  const typeIn = S.on('type') ? S.ease('type', 12) : 0;
  // pieces: "Nat.succ : " then "Nat" then " → " then "Nat"
  const p0 = 'Nat.succ : ', p1 = 'Nat', p2 = ' → ', p3 = 'Nat';
  const xA = tx + p0.length * cw, xArr = xA + p1.length * cw, xB = xArr + p2.length * cw;
  const gap = part * 60; // the parts move apart
  const four = S.on('four') ? S.ease('four', 18) : 0;
  const fiveAt = S.at('four', 50);
  const five = S.f >= fiveAt ? S.ease(fiveAt, 18) : 0;
  const leftX = xA, rightX = xB + gap;
  return (<>
    <H at="first">What Lean does with an expression</H>
    {caps.map(([k, t], i) => S.on(k) ? (
      <Lab key={k} x={110} y={370 + [0, 50, 170, 290][i]} w={780} s={i === 1 ? 32 : 34} c={i === 0 ? C.text : i === 1 ? C.dim : C.text} wt={i === 1 ? 500 : 700} o={S.ease(k, 14)} style={{transform: `translateY(${(1 - S.ease(k, 14)) * 14}px)`}}>{t}</Lab>
    ) : null)}
    <LeanCard x={CC.x} y={CC.y} w={CC.w} s={CC.s} at="first" lines={[CHECK_SUCC, {t: EVAL_SUCC4, at: 'four'}]} />
    {/* the reply area */}
    {S.on('type') ? <div style={{position: 'absolute', left: RB.x, top: RB.y, width: RB.w, height: RB.h, boxSizing: 'border-box', borderRadius: 14, background: rgba(C.teal, 0.07), border: `2px solid ${rgba(C.teal, 0.8)}`, opacity: typeIn}}>
      <div style={{position: 'absolute', left: 24, top: 14, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.teal}}>Lean says</div>
    </div> : null}
    {typeIn > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: typeIn}}>
      <span style={{position: 'absolute', left: tx, top: ty - fs * 0.75, fontFamily: mono, fontSize: fs, whiteSpace: 'pre', color: C.text}}>{paintLean(p0, 'a')}</span>
      <span style={{position: 'absolute', left: leftX - xA + xA, top: ty - fs * 0.75 + part * 26, fontFamily: mono, fontSize: fs, whiteSpace: 'pre', color: C.teal, transform: `translateX(${-gap * 0.5 * 0}px)`}}>{p1}</span>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <line x1={xArr + cw * 0.5} y1={ty - fs * 0.32} x2={xArr + cw * 2.2 + gap * 0.6} y2={ty - fs * 0.32} stroke={mix(C.text, C.blue, part)} strokeWidth={4 + 2 * part} strokeLinecap="round" style={{filter: part > 0 ? `drop-shadow(0 0 ${10 * part}px ${rgba(C.blue, 0.9)})` : undefined}} />
        <path d={`M${xArr + cw * 2.5 + gap * 0.6},${ty - fs * 0.32} l-16,-11 l0,22 Z`} fill={mix(C.text, C.blue, part)} />
      </svg>
      <span style={{position: 'absolute', left: rightX, top: ty - fs * 0.75 + part * 26, fontFamily: mono, fontSize: fs, whiteSpace: 'pre', color: C.teal}}>{p3}</span>
    </div> : null}
    {part > 0 ? <>
      <Lab x={leftX + p1.length * cw / 2 - 60} w={120} center y={ty + 46} s={26} c={C.slate} o={part}>takes</Lab>
      <Lab x={rightX + p3.length * cw / 2 - 60} w={120} center y={ty + 46} s={26} c={C.slate} o={part}>gives</Lab>
    </> : null}
    {four > 0 ? <div style={{position: 'absolute', left: lerp(CC.x + leanGeom(CC.x, CC.y, CC.s).col(15) - CC.x, leftX + p1.length * cw / 2 - 26, four), top: lerp(leanGeom(CC.x, CC.y, CC.s).line(2), ty + 92, four), fontFamily: mono, fontSize: 44, fontWeight: 700, color: C.gold}}>4</div> : null}
    {five > 0 ? <div style={{position: 'absolute', left: rightX + p3.length * cw / 2 - 26 + (1 - five) * -60, top: ty + 92, fontFamily: mono, fontSize: 44, fontWeight: 700, color: C.gold, opacity: five}}>5</div> : null}
    {five > 0 ? <div style={{position: 'absolute', left: tx, top: RB.y + RB.h - 74, fontFamily: mono, fontSize: 36, color: C.gold, opacity: five, whiteSpace: 'pre'}}>
      <span style={{color: C.dim, fontFamily: FONT, fontSize: 24, fontWeight: 600}}>{'#eval  '}</span>{paintLean(EVAL_SUCC4_OUT, 'r')}
    </div> : null}
    {void SUCC_TYPE}
  </>);
};
