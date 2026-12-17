// Part 1, the rule: slides 7-3-1, 7-4-1, 7-5-1, 7-5-2 and 7-6-1.
import React from 'react';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {C, FONT, MONO, rgba, useS, In, T, Svg, rnd} from '../kit';
import {Mark, Stamp, Padlock} from '../kani';
import {Fx} from '../fx';
import {AsmPanel, ASM_UNREACH, Legend, LOCK, LockKind, Cap, geo, ly, mix, bell, clamp01, interpolate, CL} from '../motifs';

// ---------------------------------------------------------------- 7-3-1 · Kani's own workbench
const Icon: React.FC<{k: number; c: string}> = ({k, c}) => (
  <svg width={96} height={96} viewBox="0 0 96 96">
    {k === 0 ? <><path d="M8,48 Q48,8 88,48 Q48,88 8,48 Z" fill="none" stroke={c} strokeWidth={6} /><circle cx={48} cy={48} r={14} fill={c} /></> : null}
    {k === 1 ? <><path d="M36,10 H60 M40,10 V40 L18,82 Q16,88 24,88 H72 Q80,88 78,82 L56,40 V10" fill="none" stroke={c} strokeWidth={6} strokeLinejoin="round" /><path d="M28,66 H68 L76,82 Q76,86 70,86 H26 Q20,86 22,82 Z" fill={rgba(c, 0.5)} /></> : null}
    {k === 2 ? <><circle cx={48} cy={54} r={32} fill="none" stroke={c} strokeWidth={6} /><path d="M40,12 H56 M48,12 V22 M48,54 L62,40" stroke={c} strokeWidth={6} strokeLinecap="round" /></> : null}
    {k === 3 ? <><circle cx={48} cy={48} r={16} fill="none" stroke={c} strokeWidth={6} />{Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4; return <line key={i} x1={48 + Math.cos(a) * 24} y1={48 + Math.sin(a) * 24} x2={48 + Math.cos(a) * 38} y2={48 + Math.sin(a) * 38} stroke={c} strokeWidth={10} strokeLinecap="round" />; })}</> : null}
  </svg>
);
export const S0101: React.FC = () => {
  const S = useS();
  const items = [['i1', 'see what Kani sees', C.blue], ['i2', 'tests', C.green], ['i3', 'speed', C.gold], ['i4', 'built on rustc', C.slate]];
  const bub = S.on('bubble') ? S.lin('bubble', 10) * (1 - S.lin('keys', 10, -8)) : 0;
  const keyK = ['keys', 'k2', 'k3'];
  const kinds: LockKind[] = ['g', 'o', 's'];
  const dock = S.ease('dock', 24);
  const RX = 960, RY = 236;
  const PX = [600, 960, 1320];
  return (
    <>
      <In at="bench" x={100} y={150} from="left"><T s={50} w={800}>Kani's own workbench</T></In>
      {/* the bench */}
      {S.on('bench') ? <div style={{position: 'absolute', left: 160, top: 780, width: 1600 * S.ease('bench', 22), height: 10, borderRadius: 5, background: C.line}} /> : null}
      {items.map(([k, t, c], i) => (
        <In key={k} at={k} x={260 + i * 400} y={650} w={300} from="up">
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <Icon k={i} c={c} />
            <T s={30} w={700} c={c} center style={{marginTop: 40}}>{t}</T>
          </div>
        </In>
      ))}
      {bub > 0 ? (
        <div style={{position: 'absolute', left: 560, top: 380, width: 800, opacity: bub, transform: `scale(${0.9 + 0.1 * bub})`}}>
          <div style={{background: C.panel2, border: `3px solid ${C.teal}`, borderRadius: 26, padding: '22px 30px', fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, textAlign: 'center'}}>report a problem: the cheapest help there is</div>
          <div style={{marginLeft: 380, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: `26px solid ${C.teal}`}} />
        </div>
      ) : null}
      {/* the key ring and its three padlocks; on dock it shrinks into the legend */}
      {S.on('keys') && dock < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - dock, transform: `translate(${dock * 660}px, ${-dock * 180}px) scale(${1 - 0.7 * dock})`, transformOrigin: `${RX}px ${RY}px`}}>
          <Svg>
            <circle cx={RX} cy={RY} r={34} fill="none" stroke={C.dim} strokeWidth={7} opacity={S.lin('keys', 10)} />
            {kinds.map((k, i) => {
              if (!S.on(keyK[i])) return null;
              const p = S.ease(keyK[i], 16);
              const tx = PX[i] + (i === 1 ? 0 : i === 0 ? 70 : -70), ty = 380;
              return <g key={k} opacity={p}>
                <line x1={RX + (i - 1) * 20} y1={RY + 30} x2={mix(RX, tx, p)} y2={mix(RY + 40, ty, p)} stroke={LOCK[k].c} strokeWidth={6} strokeLinecap="round" />
                <circle cx={mix(RX, tx, p)} cy={mix(RY + 40, ty, p)} r={9} fill={LOCK[k].c} />
              </g>;
            })}
          </Svg>
          {kinds.map((k, i) => {
            if (!S.on(keyK[i])) return null;
            const p = S.sp(keyK[i]);
            const open = k === 'g' ? S.ease(keyK[i], 14, 10) : 0;
            return (
              <div key={k} style={{position: 'absolute', left: PX[i] - 45, top: 330, opacity: Math.min(1, p * 1.5), transform: `scale(${0.8 + 0.2 * p})`}}>
                <Padlock x={0} y={0} s={90} open={open} c={LOCK[k].c} />
                <div style={{position: 'absolute', left: -150, top: 124, width: 390, textAlign: 'center', fontFamily: k === 'o' ? MONO : FONT, fontSize: 28, fontWeight: 700, color: LOCK[k].c}}>{['works on an installed Kani', 'needs -Z unstable-options', "needs Kani's source"][i]}</div>
              </div>
            );
          })}
        </div>
      ) : null}
      <Legend at="dock" />
      <Cap at="dock" d={10} y={900} c={C.dim} s={34}>all of it is for people working on Kani, and it can change without notice</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 7-4-1 · No false negatives
export const S0102: React.FC = () => {
  const S = useS();
  const X0 = 600, Y0 = 290, CW = 560, RH = 250;
  const dimO = 1 - 0.7 * S.lin('line', 12);
  const look = S.ease('look', 18);
  const cell = (r: number, c: number, at: string, d: number, col: string, children: React.ReactNode, keep = false) => (
    <In at={at} d={d} x={X0 + c * CW + 8} y={Y0 + r * RH + 8} w={CW - 16} h={RH - 16} from="fade">
      <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, background: rgba(col, 0.1), border: `3px solid ${rgba(col, 0.7)}`, opacity: keep ? 1 : dimO, position: 'relative', color: C.text}}>{children}</div>
    </In>
  );
  return (
    <>
      <In at="grid" x={100} y={150} from="left"><T s={50} w={800}>One rule above the rest</T></In>
      {[['the code has a bug', 0], ['the code is fine', 1]].map(([t, c]) => (
        <In key={c as number} at="grid" d={6} x={X0 + (c as number) * CW} y={Y0 - 54} w={CW} from="fade"><T s={30} w={700} c={C.dim} center>{t}</T></In>
      ))}
      {[['Kani says FAILED', C.red], ['Kani says SUCCESSFUL', C.green]].map(([t, c], r) => (
        <In key={r} at="grid" d={10} x={140} y={Y0 + r * RH + RH / 2 - 26} w={440} from="fade"><T s={32} w={800} c={c}>{t}</T></In>
      ))}
      {cell(0, 0, 'grid', 14, C.green, <div style={{padding: 26}}><Mark x={26} y={26} kind="ok" s={54} at="grid" d={18} /><T s={30} w={700} style={{marginLeft: 76, marginTop: 8}}>a real bug, found</T></div>)}
      {cell(1, 1, 'grid', 18, C.green, <div style={{padding: 26}}><Mark x={26} y={26} kind="ok" s={54} at="grid" d={22} /><T s={30} w={700} style={{marginLeft: 76, marginTop: 8}}>correct</T></div>)}
      {cell(0, 1, 'fp', 0, C.amber, <div style={{padding: 26}}>
        <T s={36} w={800} c={C.amber}>false positive</T>
        <T s={28} w={600} c={C.dim} style={{marginTop: 8}}>a problem that isn't there</T>
        <div style={{position: 'absolute', left: 26, bottom: 24, display: 'flex', alignItems: 'center', gap: 14}}>
          <svg width={64} height={40}><path d="M4,20 Q32,-6 60,20 Q32,46 4,20 Z" fill="none" stroke={C.amber} strokeWidth={4} /><circle cx={32} cy={20} r={8} fill={C.amber} /></svg>
          <T s={28} w={700} c={C.amber}>you go and look</T>
        </div>
      </div>)}
      {cell(1, 0, 'fn', 0, C.red, <div style={{padding: 26}}>
        <T s={36} w={800} c={C.red}>false negative</T>
        <div style={{position: 'absolute', left: 26, top: 84, width: 300, height: 120, borderRadius: 10, background: '#111318', border: `2px solid ${C.line}`, fontFamily: MONO, fontSize: 19, color: C.dim, padding: '10px 14px', boxSizing: 'border-box'}}>
          <div>fn handle(buf: &[u8]) {'{'}</div>
          <div style={{color: C.red, fontWeight: 700, opacity: look}}>{'    buf[len] // ✗ bug'}</div>
          <div>{'}'}</div>
        </div>
        <div style={{position: 'absolute', left: 120, top: 110, opacity: 1 - 0.78 * look}}>
          <div style={{border: `4px solid ${C.green}`, borderRadius: 10, padding: '6px 14px', background: rgba(C.green, 0.85 - 0.6 * look), fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.bg, transform: 'rotate(-6deg)', whiteSpace: 'nowrap'}}>SUCCESSFUL</div>
        </div>
        <In at="look" d={6} x={350} y={96} w={180} from="fade"><T s={26} w={700} c={C.red} lh={1.2}>nobody goes and looks</T></In>
      </div>, true)}
      <Cap at="line" y={860} s={40}>for what Kani checks, SUCCESSFUL is never a lie</Cap>
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-5-1 · Refuse, or stop
const Door: React.FC<{x: number; n: number; t: string; lit: number; dim?: boolean}> = ({x, n, t, lit, dim}) => (
  <div style={{position: 'absolute', left: x - 80, top: 220, width: 160, opacity: dim ? 0.35 : 1}}>
    <svg width={160} height={150}><path d="M14,148 V50 Q80,-10 146,50 V148" fill={rgba(C.teal, 0.08 + 0.25 * lit)} stroke={lit > 0.5 ? C.teal : C.slate} strokeWidth={6} /><text x={80} y={110} textAnchor="middle" fill={lit > 0.5 ? C.text : C.dim} fontFamily={MONO} fontWeight={700} fontSize={48}>{n}</text></svg>
    <div style={{position: 'absolute', left: -120, width: 400, top: 160, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: lit > 0.5 ? C.text : C.dim}}>{t}</div>
  </div>
);
export const S0103: React.FC = () => {
  const S = useS();
  const DX = [400, 960, 1520];
  // the fuse: dots run along the wire until it blows
  const FX = 880, FY = 470, FW = 840, WY = FY + 150;
  const tb = S.at('blow');
  const blown = S.f >= tb + 8;
  const flick = interpolate(S.f, [tb + 4, tb + 8, tb + 18], [0, 1, 0], CL);
  return (
    <>
      <In at="path" x={100} y={130} from="left"><T s={44} w={800}>Three ways to fail safely</T></In>
      {S.on('path') ? <div style={{position: 'absolute', left: 160, top: 368, width: 1600 * S.ease('path', 26), height: 6, borderRadius: 3, background: C.line}} /> : null}
      <In at="path" d={8} x={110} y={384} from="fade"><T s={24} w={700} c={C.dim}>compile</T></In>
      <In at="path" d={8} x={1730} y={384} from="fade"><T s={24} w={700} c={C.dim}>verify</T></In>
      {S.on('path', 10) ? <>
        <Door x={DX[0]} n={1} t="refuse to compile" lit={S.lin('d1', 10)} />
        <Door x={DX[1]} n={2} t="stop with an internal error" lit={S.lin('d2', 10)} />
        <Door x={DX[2]} n={3} t="fail the check" lit={0} dim />
      </> : null}
      {/* door 1: two refusal slips push out of a slot */}
      {[['s1', 'Kani requires overflow checks in order to provide a sound analysis.'], ['s2', 'Kani can only handle abort panic strategy (-C panic=abort).']].map(([k, t], i) => {
        if (!S.on(k)) return null;
        const p = S.ease(k, 20);
        return (
          <div key={k} style={{position: 'absolute', left: 100, top: 470 + i * 150, width: 700, height: 128, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, top: (p - 1) * 128, width: 700, height: 120, boxSizing: 'border-box', background: '#f3efe6', borderRadius: 8, padding: '14px 20px', boxShadow: '0 8px 22px rgba(0,0,0,0.5)'}}>
              <div style={{fontFamily: MONO, fontSize: 20, fontWeight: 700, color: '#b23b3b'}}>error</div>
              <div style={{fontFamily: MONO, fontSize: 21, color: '#2a2d35', lineHeight: 1.35}}>{t}</div>
            </div>
          </div>
        );
      })}
      {S.on('s1') ? <div style={{position: 'absolute', left: 90, top: 462, width: 720, height: 8, borderRadius: 4, background: '#0b0c10'}} /> : null}
      {/* door 2: the fuse box */}
      <In at="d2" d={6} x={FX} y={FY} w={FW} h={300} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, background: C.panel, border: `3px solid ${C.slate}`, position: 'relative', color: C.text}}>
          <div style={{position: 'absolute', left: 280, top: 22, width: 280, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.gold}}>an assumption</div>
          <div style={{position: 'absolute', left: 230, top: 216, width: 380, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: C.text}}>assert!(…) / unreachable!(…)</div>
        </div>
      </In>
      {S.on('d2', 6) ? (() => {
        const o = S.lin('d2', 10, 6);
        const L0 = FX + 60, L1 = FX + 300, R0 = FX + 540, R1 = FX + FW - 60;
        const dots = blown ? [] : Array.from({length: 9}, (_, i) => (((S.f - S.at('d2')) * 4 + i * 80) % (R1 - L0)) + L0);
        const sq = S.on('blow', -20) && !blown ? mix(L0, L1 + 100, clamp01((S.f - (tb - 20)) / 24)) : -1;
        const gap = blown ? 26 : 0;
        return (
          <Svg>
            <g opacity={o}>
              <circle cx={L0 - 20} cy={WY} r={16} fill={C.slate} /><circle cx={R1 + 20} cy={WY} r={16} fill={C.slate} />
              <line x1={L0} y1={WY} x2={L1} y2={WY} stroke={C.dim} strokeWidth={6} /><line x1={R0} y1={WY} x2={R1} y2={WY} stroke={C.dim} strokeWidth={6} />
              <rect x={L1} y={WY - 34} width={R0 - L1} height={68} rx={34} fill={rgba('#ffffff', 0.05 + 0.6 * flick)} stroke={C.gold} strokeWidth={4} />
              <line x1={L1} y1={WY} x2={(L1 + R0) / 2 - gap} y2={WY + (blown ? 12 : 0)} stroke={C.gold} strokeWidth={4} />
              <line x1={(L1 + R0) / 2 + gap} y1={WY - (blown ? 12 : 0)} x2={R0} y2={WY} stroke={C.gold} strokeWidth={4} />
              {dots.map((x, i) => <circle key={i} cx={x} cy={WY} r={7} fill={C.teal} />)}
              {sq > 0 ? <rect x={sq - 10} y={WY - 10} width={20} height={20} fill={C.red} /> : null}
            </g>
          </Svg>
        );
      })() : null}
      {S.on('blow', 10) ? (
        <div style={{position: 'absolute', left: FX + 160, top: FY + 300 + 40 * S.ease('blow', 16, 10) - 40, opacity: S.lin('blow', 10, 10), width: 520, transform: 'rotate(-2deg)'}}>
          <div style={{background: rgba(C.red, 0.16), border: `3px solid ${C.red}`, borderRadius: 12, padding: '10px 18px', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, textAlign: 'center'}}>a crash with a message, not a wrong model</div>
        </div>
      ) : null}
      <Cap at="count" x={FX} w={FW} y={900} c={C.dim} s={28}>hundreds of these in Kani's compiler</Cap>
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-5-2 · Fail, only where it matters
export const S0104: React.FC = () => {
  const S = useS();
  const s = 21;
  const g = geo(s, true);
  const LX = 100, RX = 1000, Y = 230;
  const nv = S.ease('never', 20);
  const ifY = Y + ly(s, 10), callY = Y + ly(s, 11);
  const blkY = Y + ly(s, 2) + g.lh / 2;
  const wp = S.ease('warn', 26);
  const warnCard = (x: number, y: number, o: number, key: string) => (
    <div key={key} style={{position: 'absolute', left: x, top: y, width: 800, opacity: o, boxSizing: 'border-box', borderRadius: 10, background: '#0b0c10', border: `2px solid ${rgba(C.amber, 0.7)}`, padding: '8px 14px', fontFamily: MONO, fontSize: 19, color: C.amber, whiteSpace: 'nowrap'}}>warning: Found the following unsupported constructs:<br /><span style={{color: C.text}}>{'         - TerminatorKind::InlineAsm (1)'}</span></div>
  );
  return (
    <>
      <In at="d3" x={100} y={130} from="left"><T s={44} w={800}><span style={{fontFamily: MONO, color: C.teal}}>3</span> · Fail the check, only where it matters</T></In>
      <AsmPanel x={LX} y={Y} w={820} s={s} amt={1} at="twin" title="…/unsupported/reachable/test.rs" />
      <AsmPanel x={RX} y={Y} w={820} s={s} amt={1} lines={ASM_UNREACH} at="twin" d={8} title="…/unsupported/unreachable/test.rs" />
      {/* the branch that can't run */}
      {S.on('never') ? <>
        <div style={{position: 'absolute', left: RX + g.padL + 20 * g.cw, top: ifY + 2, opacity: nv, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.gold, background: rgba(C.gold, 0.14), border: `2px solid ${C.gold}`, borderRadius: 8, padding: '0 10px', whiteSpace: 'nowrap'}}>0 + 5 == 6 ⇒ false</div>
        <div style={{position: 'absolute', left: RX + 4, top: callY, width: 812 * nv, height: g.lh, background: `repeating-linear-gradient(135deg, ${rgba(C.gold, 0.32)} 0 8px, transparent 8px 16px)`}} />
        <Svg>
          <path d={`M${RX + 812},${callY + g.lh / 2} C ${RX + 900},${callY - 60} ${RX + 900},${blkY + 40} ${RX + 812},${blkY}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 10" opacity={nv} />
        </Svg>
        <div style={{position: 'absolute', left: RX + 840, top: (callY + blkY) / 2 - 20, opacity: nv, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.gold, whiteSpace: 'nowrap', transform: 'rotate(90deg)', transformOrigin: '0 0'}}>never runs</div>
      </> : null}
      {/* one warning card drops, then splits into two */}
      {S.on('warn') ? <>
        {warnCard(mix(560, LX, clamp01(wp * 1.6 - 0.6)), mix(140, 690, Math.min(1, wp * 1.6)), 1, 'l')}
        {wp > 0.4 ? warnCard(mix(560, RX, clamp01(wp * 1.6 - 0.6)), mix(140, 690, Math.min(1, wp * 1.6)) + (785 - 690) * clamp01(wp * 1.6 - 0.6), 1, 'r') : null}
      </> : null}
      <Stamp x={LX + 60} y={800} ok={false} at="stamps" s={30} sum=" ** 1 of 2 failed (1 undetermined)" />
      <Stamp x={RX + 60} y={890} ok at="stamps" d={10} s={30} />
      <Cap at="line" y={986} s={30} c={C.text}>if Kani can't be right, it says so</Cap>
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-6-1 · House rules
const RAGGED = ['fn first(o: Option<bool>) -> bool {', 'match o {', 'Some(b) => b,', 'None => false,', '}', '}'];
const INDENT = [0, 4, 8, 8, 4, 0];
export const S0105: React.FC = () => {
  const S = useS();
  const CX = (k: number) => 100 + k * 440, CY = 210, CWd = 410, CH = 620;
  const card = (k: number, at: string, title: string, c: string, body: React.ReactNode) => (
    <In key={k} at={at} x={CX(k)} y={CY} w={CWd} h={CH} from="up">
      <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(c, 0.5)}`, borderTop: `6px solid ${c}`, padding: '22px 22px', position: 'relative', color: C.text}}>
        <T s={30} w={800} c={c} lh={1.15}>{title}</T>
        {body}
      </div>
    </In>
  );
  const fmt = S.ease('r1', 14, 18);
  const st = S.sp('r2', 12);
  const th = S.ease('r4', 22, 10);
  return (
    <>
      <In at={0} x={100} y={130} from="left"><T s={44} w={800}>House rules</T></In>
      {card(0, 'r1', "Formatting is a machine's job", C.blue, <>
        <div style={{marginTop: 22, background: '#111318', borderRadius: 10, padding: '12px 10px', height: 220, boxSizing: 'border-box'}}>
          {RAGGED.map((t, i) => <div key={i} style={{fontFamily: MONO, fontSize: 16, lineHeight: '30px', whiteSpace: 'pre', color: C.text, transform: `translateX(${(1 - fmt) * (rnd('rg' + i) * 70 - 10)}px)`}}>{' '.repeat(Math.round(INDENT[i] * fmt + (1 - fmt) * Math.round(rnd('ri' + i) * 6)))}{t}</div>)}
        </div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22}}>
          {['rustfmt', 'clippy', 'clang-format', 'autopep8'].map(t => <span key={t} style={{fontFamily: MONO, fontSize: 20, color: C.blue, border: `2px solid ${rgba(C.blue, 0.6)}`, borderRadius: 999, padding: '3px 12px'}}>{t}</span>)}
        </div>
        <T s={22} w={600} c={C.dim} style={{marginTop: 16}}>checked on every pull request</T>
      </>)}
      {card(1, 'r2', 'Exceptions stay local', C.teal, <>
        <div style={{marginTop: 30, background: '#111318', borderRadius: 10, padding: '14px 14px', position: 'relative', height: 150, boxSizing: 'border-box'}}>
          <div style={{fontFamily: MONO, fontSize: 18, color: C.text, marginTop: 52}}>fn handler(…) {'{ … }'}</div>
          {S.on('r2', 12) ? <div style={{position: 'absolute', left: 10, top: 12, transform: `scale(${1.35 - 0.35 * st}) rotate(-2deg)`, transformOrigin: 'left center', opacity: Math.min(1, st * 1.5), background: C.teal, color: C.bg, fontFamily: MONO, fontSize: 17, fontWeight: 700, borderRadius: 8, padding: '4px 10px', whiteSpace: 'nowrap'}}>#[allow(clippy::or_fun_call)]</div> : null}
        </div>
        <div style={{marginTop: 34, display: 'flex', alignItems: 'center', gap: 16, opacity: 0.5}}>
          <div style={{width: 74, height: 38, borderRadius: 999, background: C.line, position: 'relative'}}><div style={{position: 'absolute', left: 4, top: 4, width: 30, height: 30, borderRadius: 99, background: C.dim}} /></div>
          <T s={24} w={600} c={C.dim}>switch for the whole crate</T>
        </div>
        <Mark x={28} y={252} kind="bad" s={56} at="r2" d={20} />
      </>)}
      {card(2, 'r3', 'Every file says whose it is', C.gold, <>
        {/* three file tabs; the notice is pressed into each as a bevelled plate */}
        {[0, 1, 2].map(i => (
          <div key={i} style={{position: 'absolute', left: 22 + i * 10, top: 110 + i * 130, width: 356 - i * 10, height: 120, borderRadius: 10, background: '#111318', border: `2px solid ${C.line}`}}>
            <div style={{fontFamily: MONO, fontSize: 15, color: C.dim, padding: '6px 10px'}}>{['kani-driver/src/session.rs', 'kani-compiler/src/main.rs', 'scripts/kani-regression.sh'][i]}</div>
          </div>
        ))}
      </>)}
      {S.on('r3', 10) ? (
        <Fx x={CX(2) + 28} y={CY + 140} w={370} h={400} effects={[bevelAlpha({edgeThickness: 5, lightAngle: -50, lightIntensity: 0.8})]}>
          {[0, 1, 2].map(i => {
            const p = S.ease('r3', 14, 10 + i * 8);
            return (
              <div key={i} style={{position: 'absolute', left: i * 10, top: 6 + i * 130 + (1 - p) * -16, width: 350 - i * 10, opacity: p, borderRadius: 8, background: '#c9a24a', padding: '6px 8px', boxSizing: 'border-box'}}>
                <div style={{fontFamily: MONO, fontSize: 11.5, color: '#2a2210', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden'}}>{'// Copyright Kani Contributors'}</div>
                <div style={{fontFamily: MONO, fontSize: 11.5, color: '#2a2210', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden'}}>{i === 2 ? '# SPDX-License-Identifier: Apache-2.0 OR MIT' : '// SPDX-License-Identifier: Apache-2.0 OR MIT'}</div>
              </div>
            );
          })}
        </Fx>
      ) : null}
      {card(3, 'r4', 'A TODO points at an issue', C.violet, <>
        <div style={{marginTop: 22, background: '#111318', borderRadius: 10, padding: '12px 14px', fontFamily: MONO, fontSize: 17, lineHeight: 1.45, color: rgba(C.dim, 0.95), fontStyle: 'italic'}}>
          <div>{'// TODO: Argument validation'}</div><div>{'// should be done as part of'}</div><div>{'// the `kani_macros` crate'}</div><div>{'// <…/issues/…>'}</div>
        </div>
        <T s={18} w={600} c={C.dim} style={{marginTop: 8}}>kani-compiler/src/kani_middle/attributes.rs</T>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={410} height={620}>
          {S.on('r4', 10) ? <path d={`M200,276 C ${200 + 60 * Math.sin(S.f / 9)},${340} ${150},${390} ${205},${450}`} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray="420" strokeDashoffset={420 * (1 - th)} /> : null}
        </svg>
        {S.on('r4', 24) ? <div style={{position: 'absolute', left: 90, top: 450, opacity: S.lin('r4', 10, 24), background: rgba(C.violet, 0.18), border: `3px solid ${C.violet}`, borderRadius: 12, padding: '10px 18px', fontFamily: MONO, fontSize: 22, color: C.text}}>…/issues/…</div> : null}
      </>)}
      <Cap at="style" y={880} s={36}>fast, but not at the price of reading it</Cap>
      <Legend at={0} />
    </>
  );
};
