// Chapters 3 and 4: RISC-V; Reading the generated code (S0301, S0302, S0303, S0401, S0402).
import React from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL} from '../kit';
import {P, Fx, Lab, Src, Type, CodePane, Console, RC, rust, lerp, clamp01} from '../terminal';
import {V, fmtInt} from '../values';

// ================================================================ S0301 Four heads for one adapter
const HEAD_CUES = ['esp', 'esp6', 'mecall', 'clint'];
const SLOT_X = [160, 410, 660, 910], SLOT_Y = 690, ATT: [number, number] = [520, 300];
const HeadArt: React.FC<{i: number; on: number}> = ({i, on}) => {
  const S = useS();
  if (on < 0.9) return null;
  if (i < 2) return <svg width={70} height={50} style={{position: 'absolute', right: 10, top: 34}}>
    <rect x={4} y={4} width={62} height={42} rx={4} fill="none" stroke="#e8f5f0" strokeWidth={2.5} />
    {[12, 24, 36, 48, 58].map(x => <line key={x} x1={x} y1={0} x2={x} y2={4} stroke="#e8f5f0" strokeWidth={2} />)}
    <rect x={14} y={14} width={42} height={22} rx={2} fill={P.arm} /><text x={35} y={30} textAnchor="middle" fill="#2a1508" fontFamily={MONO} fontWeight={800} fontSize={11}>INTC</text>
  </svg>;
  if (i === 2) return <div style={{position: 'absolute', right: 10, top: 34, display: 'flex', alignItems: 'center', gap: 4}}>
    <svg width={26} height={40}><polygon points="16,0 2,22 12,22 8,40 24,14 14,14" fill={P.amber} /></svg>
    <span style={{fontFamily: MONO, fontSize: 18, fontWeight: 800, color: '#fff7e0'}}>ecall</span>
  </div>;
  const flip = S.ease('clint', 14, 26);
  return <div style={{position: 'absolute', right: 10, top: 32, textAlign: 'center'}}>
    <div style={{fontFamily: MONO, fontSize: 12, fontWeight: 800, color: '#e8f5f0'}}>MSIP</div>
    <div style={{width: 40, height: 32, borderRadius: 4, background: flip > 0.5 ? P.amber : '#0e2a24', border: '2px solid #e8f5f0', fontFamily: MONO, fontSize: 22, fontWeight: 800, color: flip > 0.5 ? '#2a1c04' : '#e8f5f0', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotateX(${(flip < 0.5 ? flip : 1 - flip) * 160}deg)`}}>{flip > 0.5 ? 1 : 0}</div>
  </div>;
};
export const S0301: React.FC = () => {
  const S = useS();
  const names = V.backends_p8;
  const info = [
    {cue: 'esp', t: 'ESP32-C3', d: 'like Cortex-M', c: P.arm},
    {cue: 'esp6', t: 'ESP32-C6', d: 'like Cortex-M', c: P.arm},
    {cue: 'mecall', t: 'mecall', d: 'any RISC-V · software exception', c: P.amber},
    {cue: 'clint', t: 'clint', d: 'CLINT · MSIP register', c: P.rv},
  ];
  return (
    <>
      <H at={0} color={P.rv}>Four heads for one adapter</H>
      <In at="pouch" x={110} y={230} w={1080} from="up">
        <div style={{position: 'relative', width: 1080, height: 650}}>
          {/* the open zip pouch */}
          <div style={{position: 'absolute', inset: 0, borderRadius: 40, background: 'linear-gradient(180deg, #263039, #1a2128)', border: '4px solid #3a4651', boxShadow: '0 26px 60px rgba(0,0,0,0.55)'}} />
          <div style={{position: 'absolute', left: 24, top: 16, right: 24, height: 14, borderRadius: 7, background: 'repeating-linear-gradient(90deg, #8a96a2 0 6px, #4a5561 6px 12px)'}} />
          <div style={{position: 'absolute', left: 24, top: 420, right: 24, height: 210, borderRadius: 24, background: '#151b21', boxShadow: 'inset 0 6px 16px rgba(0,0,0,0.6)'}} />
          {/* the adapter body */}
          <div style={{position: 'absolute', left: ATT[0] - 130, top: 170, width: 300, height: 180, borderRadius: 30, background: `linear-gradient(180deg, ${P.rv}, #2f7f6c)`, border: '4px solid #9fe0cd', boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 18, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 900, color: '#0d2a23', letterSpacing: 2}}>RISC-V</div>
          </div>
          {names.map((n, i) => {
            const on = S.sp(HEAD_CUES[i], 0, {damping: 18}) * (i < 3 ? 1 - S.sp(HEAD_CUES[i + 1], 0, {damping: 18}) : 1);
            const sx = SLOT_X[i] - 110, sy = SLOT_Y - 230;
            const x = lerp(sx, ATT[0] - 130 + 300 / 2 - 125, on), y = lerp(sy, 54, on);
            return <div key={n} style={{position: 'absolute', left: x, top: y, width: 250, height: 112, borderRadius: 16, background: on > 0.9 ? '#2f7f6c' : '#24423b', border: `3px solid ${on > 0.9 ? '#cbf2e6' : '#6aa797'}`, boxShadow: '0 10px 20px rgba(0,0,0,0.5)', zIndex: on > 0.05 ? 5 : 1}}>
              <div style={{position: 'absolute', left: 12, top: 10, fontFamily: MONO, fontSize: 15, fontWeight: 700, color: '#e8f5f0', whiteSpace: 'nowrap'}}>{n}</div>
              {[70, 170].map(px => <div key={px} style={{position: 'absolute', left: px, bottom: -22, width: 12, height: 22, background: '#c9d2d6', borderRadius: 2}} />)}
              <HeadArt i={i} on={on} />
            </div>;
          })}
        </div>
      </In>
      <In at="pouch" d={20} x={1240} y={240} w={600} from="left">
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>{names.length} backends named</div>
        <div style={{fontFamily: FONT, fontSize: 22, color: C.dim, marginTop: 4}}>on RISC-V, a backend picks the method</div>
      </In>
      {info.map((r, i) => <In key={i} at={r.cue} x={1240} y={360 + i * 120} w={600} from="left">
        <div style={{borderLeft: `6px solid ${r.c}`, paddingLeft: 18}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.text}}>{r.t}</div>
          <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 600, color: C.dim}}>{r.d}</div>
        </div>
      </In>)}
      <Src at="pouch" d={20}>RTIC on RISC-V devices</Src>
    </>
  );
};

// ================================================================ S0302 Software pretending to be hardware
const SP = 170, X0 = 200, HW_N = 5;
export const S0302: React.FC = () => {
  const S = useS();
  const doors = 1 - S.lin('soft', 20);
  const shown = S.on('unb') ? Math.floor(interpolate(S.f, [S.at('unb'), S.at('unb') + 60], [10, 13], CL)) : 10;
  const rushP = S.on('range') ? interpolate(S.f, [S.at('range', 10), S.at('range', 80)], [0, 1], {...CL, easing: (t: number) => t * t * (3 - 2 * t)}) : 0;
  const last = V.priority_levels.highest;
  const cam = rushP * (last * SP - 1300);
  const speed = S.on('range') ? Math.abs(interpolate(S.f, [S.at('range', 10), S.at('range', 45), S.at('range', 80)], [0, 1, 0], CL)) : 0;
  const over = S.ease('range', 26, 96);
  const i0 = Math.max(0, Math.floor((cam - X0) / SP) - 1), i1 = Math.min(last, Math.ceil((cam + 1920 - X0) / SP) + 1);
  const Y = 520;
  const plates: React.ReactNode[] = [];
  for (let i = i0; i <= i1; i++) {
    if (!S.on('range') && i >= shown) continue;
    const x = X0 + i * SP - cam;
    const hw = i < HW_N && i > 0;
    plates.push(<g key={i}>
      {hw && doors > 0 ? <g opacity={doors}><rect x={x - 44} y={Y - 190} width={88} height={120} fill="#2a3644" stroke={P.rv} strokeWidth={3} /><line x1={x} y1={Y - 186} x2={x} y2={Y - 74} stroke="#4a5868" strokeWidth={2} /></g> : null}
      {i > 0 ? <rect x={x - 44} y={Y - 190} width={88} height={120} fill="none" stroke={rgba('#e7e2d0', 0.55)} strokeWidth={3} strokeDasharray="10 8" /> : null}
      <rect x={x - 34} y={Y - 60} width={68} height={40} rx={6} fill={i === 0 ? P.idle : '#d9d3c2'} />
      <text x={x} y={Y - 31} textAnchor="middle" fill="#14181d" fontFamily={MONO} fontWeight={800} fontSize={i > 99 ? 22 : 26}>{i}</text>
    </g>);
  }
  return (
    <>
      <H at={0} color={P.rv}>Software pretending to be hardware</H>
      <In at="walk" x={0} y={0} w={1920} h={1080} from="fade" style={{opacity: 1 - over}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={0} y={Y} width={1920} height={150} fill="#2a3138" />
          {Array.from({length: 40}, (_, k) => { const x = ((k * 60 - cam * 1 - S.f * 2) % 2400 + 2400) % 2400 - 240; return <line key={k} x1={x} y1={Y + 8} x2={x} y2={Y + 142} stroke="#39424c" strokeWidth={6} />; })}
          <rect x={0} y={Y - 6} width={1920} height={10} rx={5} fill="#11161b" />
          <rect x={0} y={Y + 146} width={1920} height={10} rx={5} fill="#11161b" />
          {plates}
          {speed > 0.2 ? Array.from({length: 18}, (_, k) => <line key={k} x1={(k * 137) % 1920} y1={Y - 200 + (k * 53) % 380} x2={(k * 137) % 1920 + 300 * speed} y2={Y - 200 + (k * 53) % 380} stroke={rgba('#ffffff', 0.18 * speed)} strokeWidth={3} />) : null}
        </svg>
        {i0 === 0 ? <div style={{position: 'absolute', left: X0 - cam - 40, top: Y + 8, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: P.idle}}>idle</div> : null}
        {S.on('walk', 10) && doors > 0 ? <div style={{position: 'absolute', left: X0 + SP - 44 - cam, top: Y - 240, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: P.rv, opacity: doors}}>hardware interrupts</div> : null}
        {S.on('gen') ? <div style={{position: 'absolute', left: X0 - 90 - cam, top: Y + 70, transform: `rotate(-6deg) scale(${1.6 - 0.6 * S.sp('gen')})`, opacity: S.lin('gen', 6), fontFamily: MONO, fontSize: 26, fontWeight: 800, color: P.amber, border: `3px solid ${P.amber}`, borderRadius: 8, padding: '4px 12px', background: rgba('#1a1408', 0.85)}}>dispatchers: generated</div> : null}
      </In>
      {over > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: over}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <rect x={120} y={Y} width={1680} height={90} rx={10} fill="#2a3138" />
          {Array.from({length: V.priority_levels.count}, (_, i) => <line key={i} x1={160 + (i * 1600) / last} y1={Y + 20} x2={160 + (i * 1600) / last} y2={Y + 70} stroke={rgba('#d9d3c2', i % 32 === 0 ? 0.8 : 0.3)} strokeWidth={2} />)}
          {[[0, 160], [last, 1760]].map(([n, x]) => <g key={n}>
            <rect x={x - 60} y={Y - 120} width={120} height={80} rx={10} fill={n === 0 ? P.idle : '#d9d3c2'} stroke={C.gold} strokeWidth={4} />
            <text x={x} y={Y - 64} textAnchor="middle" fill="#14181d" fontFamily={MONO} fontWeight={800} fontSize={44}>{n}</text>
          </g>)}
        </svg>
        <div style={{position: 'absolute', left: 100, top: Y + 110, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: P.idle}}>idle</div>
        <div style={{position: 'absolute', left: 0, top: Y - 230, width: 1920, textAlign: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.gold}}>{V.priority_levels.count} levels</div>
      </div> : null}
      <div style={{position: 'absolute', left: 100, top: 790, display: 'flex', gap: 20, flexWrap: 'wrap', width: 1720}}>
        {[['soft', 'software tasks only'], ['unb', 'not bounded by interrupt sources'], ['gen', 'no dispatchers list'], ['range', `priorities ${V.priority_levels.lowest} … ${V.priority_levels.highest} (${V.priority_levels.count} levels)`]].map(([k, t]) => S.on(k) ? (
          <div key={k} style={{opacity: S.lin(k, 10), fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, background: rgba(C.panel, 0.95), border: `2px solid ${rgba(P.rv, 0.6)}`, borderRadius: 999, padding: '8px 22px'}}>{t}</div>
        ) : null)}
      </div>
      <Src at="walk" d={20}>RISC-V devices: emulated interrupt controllers (mecall, clint)</Src>
    </>
  );
};

// ================================================================ S0303 Which one fits
const T2COLS = [{k: 'config', t: 'config'}, {k: 'hardware_tasks', t: 'hardware tasks'}, {k: 'software_tasks', t: 'software tasks'}, {k: 'bounded', t: 'bounded by HW'}] as const;
export const S0303: React.FC = () => {
  const S = useS();
  const rowCue = ['panel', 'mec', 'cl'];
  const X = 100, Y = 240, W = 1720, CW = [400, 460, 215, 215, 215, 215];
  const cx = (c: number) => X + CW.slice(0, c).reduce((a, b) => a + b, 0);
  const slip = S.ease('cfg', 30, 14);
  const glow = S.on('cfg') ? 0.5 + 0.5 * Math.sin((S.f - S.at('cfg')) / 5) : 0;
  const h0 = S.on('h0', 40);
  return (
    <>
      <H at={0} color={P.rv}>Which one fits</H>
      <In at="panel" x={X} y={Y} w={W} from="up">
        <div style={{position: 'relative', width: W, height: 330, borderRadius: 16, background: C.panel, border: `2px solid ${C.line}`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 64, background: '#1f2833'}} />
          {['backend', 'targets', ...T2COLS.map(c => c.t)].map((t, c) => <div key={c} style={{position: 'absolute', left: cx(c) - X + 20, top: 18, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.dim, whiteSpace: 'nowrap'}}>{t}</div>)}
          {V.backends.map((b, r) => {
            const on = S.on(rowCue[r]);
            const yy = 64 + r * 88;
            const ticks = T2COLS.map(c => b[c.k]);
            return <div key={b.name} style={{position: 'absolute', left: 0, top: yy, width: W, height: 88, borderTop: `1px solid ${C.line}`, opacity: on ? 1 : 0.35}}>
              <div style={{position: 'absolute', left: 20, top: 26, fontFamily: MONO, fontSize: 23, fontWeight: 700, color: C.text}}>{b.name}</div>
              <div style={{position: 'absolute', left: CW[0] + 20, top: 28, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.text}}>{b.targets}</div>
              {ticks.map((t, c) => {
                if (!t) return null;
                const k = ticks.slice(0, c).filter(Boolean).length;
                const d = S.sp(rowCue[r], 6 + k * 7);
                const isCfg = r === 2 && c === 0;
                return on ? <div key={c} style={{position: 'absolute', left: cx(c + 2) - X + 80, top: 14 - (1 - d) * 40, opacity: Math.min(1, d * 2), fontSize: 46, fontWeight: 900, color: isCfg && glow ? P.amber : '#7ee787', textShadow: isCfg && glow ? `0 0 ${20 * glow}px ${P.amber}` : undefined}}>✓</div> : null;
              })}
            </div>;
          })}
        </div>
      </In>
      {S.on('cfg', 14) ? <div style={{position: 'absolute', left: lerp(cx(2) + 20, 1180, slip), top: lerp(Y + 64 + 2 * 88 + 20, 640, slip), transform: `rotate(${-3 * slip}deg)`, width: 420, height: 190, borderRadius: 8, background: P.paper, boxShadow: '0 16px 30px rgba(0,0,0,0.5)', fontFamily: FONT, color: P.ink, padding: '16px 24px', boxSizing: 'border-box', opacity: Math.min(1, slip * 3)}}>
        <div style={{fontSize: 18, fontWeight: 800, letterSpacing: 3, color: '#7a6f60'}}>SEAT RESERVATION</div>
        <div style={{height: 2, background: '#cbbfa8', margin: '8px 0 18px'}} />
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
          <span style={{fontSize: 34, fontWeight: 900}}>HART:</span>
          <span style={{minWidth: 140, borderBottom: '3px dotted #7a6f60', fontFamily: MONO, fontSize: 48, fontWeight: 800, color: '#a3361c'}}>{h0 ? <Type text="H0" at="h0" d={40} cps={8} /> : ' '}</span>
        </div>
        <div style={{fontSize: 18, color: '#7a6f60', marginTop: 10}}>which hardware thread runs the application</div>
      </div> : null}
      {S.on('cfg', 30) ? <CodePane x={100} y={640} w={960} s={30} lines={V.listings.clint} title="riscv-clint-backend · e310x" o={S.lin('cfg', 12, 30)}
        marks={h0 ? {1: <span style={{position: 'absolute', left: 24 + 30 * 0.6 * V.listings.clint[0].indexOf('H0') - 4, top: 2, width: 30 * 0.6 * 2 + 8, height: 40, borderRadius: 6, border: `3px solid ${C.gold}`, boxShadow: `0 0 16px ${rgba(C.gold, 0.6)}`}} />} : {}} /> : null}
      <Src at="panel" d={20}>RISC-V backends and the clint configuration</Src>
    </>
  );
};

// ================================================================ S0401 What the app becomes
const EXP = V.listings.expansion;
const WALL = EXP.map(l => l.trim()).join(' ');
export const S0401: React.FC = () => {
  const S = useS();
  const q = S.on('fmt') ? interpolate(S.f, [S.at('fmt', 14), S.at('fmt', 74)], [0, 1], CL) : 0;
  const sharp = q >= 1;
  const sx = lerp(0, 1.05, q);
  const fx = sharp ? [] : [linearProgressivePixelate({start: [sx, 0.5], end: [sx + lerp(1, 0.3, Math.min(1, q * 4)), 0.5], startBlockSize: lerp(12, 1, Math.min(1, q * 8)), endBlockSize: 40})];
  const open = S.ease('card', 26);
  const CX = 520, CY = 250, CW = 880, CH = 500;
  const cut = `${(1 - Math.min(1, sx)) * 100}%`;
  return (
    <>
      <H at={0} color={C.blue}>What the app becomes</H>
      {/* the rest of the program, greyed, behind the card */}
      {S.on('tab') ? <div style={{position: 'absolute', left: CX + 60, top: CY - 40, width: CW, height: CH + 30, borderRadius: 18, background: rgba('#8b949e', 0.12), border: `2px dashed ${rgba('#8b949e', 0.4)}`, opacity: S.lin('tab', 14)}}>
        <div style={{position: 'absolute', right: 20, top: 10, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>your whole program: not included</div>
      </div> : null}
      {S.on('tab') ? <div style={{position: 'absolute', left: CX + 60, top: CY - 50 + (1 - S.sp('tab', 8)) * 50, fontFamily: MONO, fontSize: 26, fontWeight: 800, color: '#0d1117', background: RC.ty, borderRadius: '10px 10px 0 0', padding: '6px 18px'}}>#[rtic::app]</div> : null}
      <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: CH, transform: `perspective(1600px) rotateY(${(1 - open) * -70}deg)`, transformOrigin: '0 50%', opacity: Math.min(1, open * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: P.paper, boxShadow: '0 24px 60px rgba(0,0,0,0.6)'}} />
        <div style={{position: 'absolute', left: CW / 2 - 1, top: 0, width: 2, height: CH, background: 'rgba(0,0,0,0.12)'}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: 56, borderRadius: '14px 14px 0 0', background: '#2b3440', display: 'flex', alignItems: 'center', padding: '0 22px', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#e6edf3'}}>{V.commands.file}</div>
        <Fx x={20} y={70} w={CW - 40} h={CH - 90} effects={fx}>
          <div style={{position: 'absolute', inset: 0, background: '#161b22', borderRadius: 8}} />
          <div style={{position: 'absolute', left: 16, top: 14, right: 16, fontFamily: MONO, fontSize: 16.5, lineHeight: 1.4, color: RC.text, wordBreak: 'break-all', clipPath: `inset(0 0 0 ${100 - parseFloat(cut)}%)`}}>{rust(WALL)}</div>
          <div style={{position: 'absolute', left: 16, top: 12, right: 16, clipPath: `inset(0 ${cut} 0 0)`}}>
            {EXP.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: 16.5, lineHeight: 1.4, whiteSpace: 'pre', color: RC.text}}>{rust(l, i)}</div>)}
          </div>
        </Fx>
        {S.on('last') ? <div style={{position: 'absolute', right: 22, bottom: -22, transform: `rotate(-8deg) scale(${1.5 - 0.5 * S.sp('last')})`, opacity: S.lin('last', 6), fontFamily: FONT, fontSize: 24, fontWeight: 900, letterSpacing: 2, color: '#a3361c', border: '3px solid #a3361c', borderRadius: 8, padding: '4px 14px', background: rgba(P.paper, 0.9)}}>LAST BUILD</div> : null}
      </div>
      <In at="tab" d={10} x={100} y={260} w={380} from="left">
        <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.text, lineHeight: 1.4}}>the <span style={{fontFamily: MONO, color: RC.ty}}>#[rtic::app]</span> item only</div>
      </In>
      <In at="last" d={10} x={100} y={370} w={380} from="left">
        <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.text}}>last build only</div>
      </In>
      {S.on('fmt') ? <Console x={CX} y={790} w={CW} s={26} lines={[
        {t: V.commands.rustfmt, at: 'fmt'},
        ...(S.on('expand') ? [{t: '$ ' + V.commands.expand, at: 'expand'}] : []),
      ]} /> : null}
      {S.on('expand', 30) ? <div style={{position: 'absolute', left: CX + CW + 30, top: 800, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.text, opacity: S.lin('expand', 10, 30), lineHeight: 1.3}}>
        <span style={{fontFamily: MONO, fontSize: 50, color: C.gold, marginRight: 12}}>=</span>same output
      </div> : null}
      <Src at="card" d={20}>Inspecting generated code</Src>
    </>
  );
};

// ================================================================ S0402 A main that sleeps
export const S0402: React.FC = () => {
  const S = useS();
  const hl = [{at: 'dis', a: 7, b: 7}, {at: 'core', a: 8, b: 8}, {at: 'scr', a: 9, b: 9}, {at: 'en', a: 10, b: 10}, {at: 'wfi', a: 11, b: 13}];
  const grey = S.on('dis') && !S.on('en');
  const strip = S.ease('scr', 18, 6);
  const shift = S.ease('scr', 22, 34);
  // the sleep loop: mask on; a chime rings, the traveller sits up (a handler runs), the mask goes back on; again, faster
  const w0 = S.on('wfi') ? S.f - S.at('wfi') : -1;
  const cycles = [{c: 36, up: [42, 66]}, {c: 92, up: [96, 110]}];
  const awake = w0 < 0 ? (S.on('list') ? 1 : 1) : cycles.some(k => w0 >= k.up[0] && w0 < k.up[1]) ? 1 : w0 < 10 ? 1 - w0 / 10 : 0;
  const maskOn = w0 >= 8 && awake < 0.5;
  const rings = cycles.map(k => (w0 >= k.c && w0 < k.c + 24 ? (w0 - k.c) / 24 : -1));
  const CELL = 26, SX = 100, SY = 830;
  return (
    <>
      <H at={0} color={C.blue}>A main that sleeps</H>
      <CodePane x={90} y={230} w={1000} s={19} lines={EXP} title="target/rtic-expansion.rs (end)" tag="excerpt, as printed" hl={hl} />
      {strip > 0 ? <div style={{position: 'absolute', left: SX, top: SY - (1 - strip) * 30, opacity: strip}}>
        <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.dim, marginBottom: 6}}>SCR</div>
        <div style={{display: 'flex'}}>
          {Array.from({length: 32}, (_, k) => {
            const bit = 31 - k;
            const lit = bit === V.scr.bit && shift >= 1;
            return <div key={k} style={{width: CELL, height: 34, boxSizing: 'border-box', border: `1px solid ${C.line}`, background: lit ? C.gold : '#0d1117', fontFamily: MONO, fontSize: 16, color: lit ? '#0d1117' : rgba(C.dim, 0.6), display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800}}>{lit ? 1 : 0}</div>;
          })}
        </div>
        {S.on('scr', 34) && shift < 1 ? <div style={{position: 'absolute', left: (31 - shift * V.scr.bit) * CELL, top: 0, width: CELL, textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.gold}}>1</div> : null}
        <div style={{position: 'absolute', left: (31 - V.scr.bit) * CELL - 120, top: 74, width: 260, textAlign: 'center', fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.gold, opacity: shift}}>↑ sleep after each handler</div>
        <div style={{position: 'absolute', left: 32 * CELL + 24, top: 30, fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.text, whiteSpace: 'nowrap', opacity: shift}}>{V.scr.expr} = {V.scr.value}</div>
      </div> : null}
      {/* the departure lounge: a seat side-on, the traveller, the eye mask, the public-address grille */}
      <In at="list" d={10} x={1120} y={250} w={700} h={640} from="fade">
        <svg width={700} height={640}>
          <circle cx={350} cy={70} r={52} fill="#1e252d" stroke={grey ? '#5a626b' : '#f2f4f6'} strokeWidth={5} />
          {[-24, 0, 24].map(dx => [-24, 0, 24].map(dy => <circle key={`${dx}${dy}`} cx={350 + dx} cy={70 + dy} r={6} fill={grey ? '#5a626b' : '#f2f4f6'} />))}
          {rings.map((r, i) => r >= 0 ? <circle key={i} cx={350} cy={70} r={60 + r * 120} fill="none" stroke={C.gold} strokeWidth={5} opacity={1 - r} /> : null)}
          {/* seat */}
          <rect x={180} y={420} width={300} height={40} rx={14} fill="#3a4654" />
          <rect x={440} y={250} width={40} height={210} rx={14} fill="#3a4654" />
          <rect x={160} y={460} width={20} height={130} fill="#2a333d" /><rect x={460} y={460} width={20} height={130} fill="#2a333d" />
          <rect x={150} y={380} width={110} height={18} rx={8} fill="#4a5868" />
          {/* traveller: leans back asleep, sits up when a handler runs */}
          <g transform={`rotate(${(1 - awake) * 22} 330 420)`}>
            <rect x={290} y={260} width={110} height={170} rx={44} fill="#8e9aa3" />
            <circle cx={345} cy={220} r={46} fill="#8e9aa3" />
            {maskOn ? <rect x={312} y={204} width={78} height={22} rx={10} fill="#1d2733" /> : null}
          </g>
          {!maskOn ? <rect x={170} y={362} width={74} height={20} rx={9} fill="#1d2733" /> : null}
          {awake > 0.5 && w0 > 30 ? <text x={350} y={150} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={28}>a handler runs</text> : null}
        </svg>
      </In>
      {S.on('sleep') ? <div style={{position: 'absolute', left: 1180, top: 870, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, opacity: S.lin('sleep', 12)}}>no scheduling loop: between interrupts, it sleeps</div> : null}
      <Src at="list" d={20}>Inspecting generated code: the smallest application</Src>
    </>
  );
};
