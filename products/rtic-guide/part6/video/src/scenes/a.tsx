// Chapters 0 and 1: Cold open; A lock on Arm (S0001, S0002, S0101, S0102, S0103).
import React from 'react';
import {whiteBalance} from '@remotion/effects/white-balance';
import {C, FONT, MONO, In, T, H, rgba, useS, interpolate, CL} from '../kit';
import {P, PRIO, Fx, Illus, Lab, Src, Type, TaskChip, Badge, CabinCase, lerp, clamp01} from '../terminal';
import {V} from '../values';

const PR = V.figure.priorities;
export const CASE_CHIPS = [{t: 'A', p: PR.A}, {t: 'B', p: PR.B}, {t: 'C', p: V.pause1.C}, {t: 'D', p: V.same_level_nonsharer.D}];

// ================================================================ S0001 Same case, different ground
type Hall = {name: string; wall: string; win: string; cols: number; light: 'round' | 'strip' | 'panel' | 'cone'; pillars: number; floor: string};
const HALLS: Hall[] = [
  {name: '', wall: '#1d2733', win: '#26405a', cols: 8, light: 'round', pillars: 4, floor: '#2a313a'},
  {name: 'Cortex-M4', wall: '#2a2a2e', win: '#243a52', cols: 6, light: 'cone', pillars: 3, floor: '#34302c'},
  {name: 'Cortex-M0', wall: '#22303a', win: '#2b4a62', cols: 10, light: 'strip', pillars: 5, floor: '#2c3538'},
  {name: 'RISC-V', wall: '#1f2b2a', win: '#22404a', cols: 7, light: 'panel', pillars: 2, floor: '#28322f'},
  {name: 'v1 → v2', wall: '#262b33', win: '#2a4258', cols: 9, light: 'round', pillars: 4, floor: '#30353c'},
];
// temperature, tint per hall (outline S0-1): warm sodium, cool fluorescent, green-tinged LED, neutral
const WB: [number, number][] = [[0, 0], [0.6, 0], [-0.5, 0.2], [0, -0.4], [0, 0]];
const HallPic: React.FC<{h: Hall; k: number}> = ({h, k}) => {
  const VPX = 960, VPY = 430;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <filter id={`soft${k}`} x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={7} /></filter>
        <linearGradient id={`fl${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={h.floor} /><stop offset="1" stopColor="#0d1014" /></linearGradient>
        <linearGradient id={`sk${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1624" /><stop offset="1" stopColor={h.win} /></linearGradient>
      </defs>
      <g filter={`url(#soft${k})`}>
        <rect x={0} y={0} width={1920} height={1080} fill={h.wall} />
        {/* ceiling */}
        <polygon points={`0,0 1920,0 ${VPX + 520},${VPY - 230} ${VPX - 520},${VPY - 230}`} fill="#171c22" />
        {/* the window wall at the back, with the apron beyond */}
        <rect x={VPX - 520} y={VPY - 230} width={1040} height={420} fill={`url(#sk${k})`} />
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={VPX - 480 + i * 75} cy={VPY + 150 + (i % 3) * 8} r={4 + (i % 2) * 2} fill={i % 4 === 0 ? '#ffd28a' : '#cfe6ff'} opacity={0.8} />)}
        <path d={`M${VPX - 300},${VPY + 120} l120,-30 l160,0 l40,20 l-160,20 z`} fill="#3a4654" opacity={0.7} />
        {Array.from({length: h.cols + 1}, (_, i) => <rect key={i} x={VPX - 520 + (i * 1040) / h.cols - 4} y={VPY - 230} width={8} height={420} fill="#0e1318" />)}
        <rect x={VPX - 520} y={VPY - 30} width={1040} height={8} fill="#0e1318" />
        {/* floor */}
        <polygon points={`0,1080 1920,1080 ${VPX + 520},${VPY + 190} ${VPX - 520},${VPY + 190}`} fill={`url(#fl${k})`} />
        {Array.from({length: 9}, (_, i) => { const f = i / 8; return <line key={i} x1={lerp(-300, 2220, f)} y1={1080} x2={lerp(VPX - 520, VPX + 520, f)} y2={VPY + 190} stroke="rgba(255,255,255,0.05)" strokeWidth={3} />; })}
        {/* side walls */}
        <polygon points={`0,0 ${VPX - 520},${VPY - 230} ${VPX - 520},${VPY + 190} 0,1080`} fill="rgba(0,0,0,0.25)" />
        <polygon points={`1920,0 ${VPX + 520},${VPY - 230} ${VPX + 520},${VPY + 190} 1920,1080`} fill="rgba(0,0,0,0.3)" />
        {/* pillars */}
        {Array.from({length: h.pillars}, (_, i) => { const f = (i + 0.5) / h.pillars; const x = lerp(160, 1760, f); const w = 60; return <rect key={i} x={x - w / 2} y={0} width={w} height={1080} fill="#10151b" opacity={0.75} />; })}
        {/* ceiling lights */}
        {Array.from({length: 6}, (_, i) => {
          const f = (i + 0.5) / 6, x = lerp(240, 1680, f), y = 70 + Math.abs(f - 0.5) * 60;
          if (h.light === 'strip') return <rect key={i} x={x - 120} y={y} width={240} height={14} rx={7} fill="#e8f4ff" opacity={0.9} />;
          if (h.light === 'panel') return <rect key={i} x={x - 60} y={y - 16} width={120} height={46} rx={4} fill="#e9ffe9" opacity={0.85} />;
          if (h.light === 'cone') return <g key={i}><polygon points={`${x - 16},${y} ${x + 16},${y} ${x + 140},${y + 420} ${x - 140},${y + 420}`} fill="rgba(255,214,150,0.07)" /><circle cx={x} cy={y} r={18} fill="#ffe2b0" /></g>;
          return <circle key={i} cx={x} cy={y} r={26} fill="#f4f4f4" opacity={0.85} />;
        })}
      </g>
    </svg>
  );
};
const HALL_CUES = ['h1', 'h2', 'h3', 'h4'];
export const S0001: React.FC = () => {
  const S = useS();
  let k = 0;
  HALL_CUES.forEach((c, i) => { if (S.on(c)) k = i + 1; });
  const f0 = k > 0 ? S.at(HALL_CUES[k - 1]) : 0;
  const q = k > 0 ? clamp01((S.f - f0) / 8) : 1;
  const [tp0, tn0] = WB[Math.max(0, k - 1)], [tp1, tn1] = WB[k];
  const temperature = lerp(tp0, tp1, q), tint = lerp(tn0, tn1, q);
  const glow = S.ease('little', 24);
  const title = S.ease(0, 24);
  const sign = k > 0 ? S.sp(HALL_CUES[k - 1]) : 0;
  return (
    <>
      <Fx w={1920} h={1080} effects={[whiteBalance({temperature, tint})]}>
        <HallPic h={HALLS[k]} k={k} />
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 60%, transparent 40%, rgba(5,8,12,0.55) 100%)'}} />
        {k > 0 ? (
          <div style={{position: 'absolute', left: 1240, top: 250, transform: `rotate(${(1 - sign) * -6}deg)`, transformOrigin: '50% 0', opacity: Math.min(1, sign * 1.5)}}>
            <div style={{position: 'absolute', left: 60, top: -60, width: 3, height: 60, background: '#55606b'}} />
            <div style={{position: 'absolute', left: 220, top: -60, width: 3, height: 60, background: '#55606b'}} />
            <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: '#f6f2e6', background: '#1a222b', border: '3px solid #4a5560', borderRadius: 10, padding: '10px 26px', whiteSpace: 'nowrap'}}>
              <span style={{color: P.amber, marginRight: 14, fontSize: 30}}>HALL</span>{HALLS[k].name}
            </div>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 0, top: 960, width: 1920, height: 120, background: 'linear-gradient(180deg, transparent, rgba(0,0,0,0.5))'}} />
        <CabinCase x={960 - 320 * 0.92} y={340} s={0.92} glow={glow} chips={CASE_CHIPS} ceil={V.figure.ceiling_R} />
      </Fx>
      <div style={{position: 'absolute', left: 0, top: 70, width: 1920, textAlign: 'center', opacity: title, transform: `translateY(${(1 - title) * 20}px)`}}>
        <div style={{display: 'inline-block', fontFamily: FONT, fontSize: 78, fontWeight: 900, color: C.text, letterSpacing: -0.5, textShadow: '0 4px 24px rgba(0,0,0,0.7)'}}>Other Chips, Other Versions</div>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, marginTop: 6, textShadow: '0 2px 12px rgba(0,0,0,0.8)'}}>one RTIC application, on new ground</div>
      </div>
      <Illus x={960 - 72} y={928} />
      <div style={{position: 'absolute', left: 1630, top: 470}}>
        {HALLS.slice(1).map((h, i) => S.on(HALL_CUES[i]) ? (
          <div key={i} style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: i + 1 === k && !S.on('little') ? P.amber : C.dim, marginBottom: 10, opacity: S.lin(HALL_CUES[i], 10), whiteSpace: 'nowrap'}}>{h.name}</div>
        ) : null)}
      </div>
    </>
  );
};

// ================================================================ S0002 The few words we need
const ZONES = [
  {cue: 'task', term: 'task', c: '#58a6ff', def: 'a function the interrupt hardware starts, at a fixed priority'},
  {cue: 'ceil', term: 'priority ceiling', c: P.badge, def: 'the highest priority of any task that uses the resource'},
  {cue: 'lock', term: 'lock', c: P.amber, def: 'holds off every task at or below the ceiling until released'},
  {cue: 'soft', term: 'software task', c: '#c38bd6', def: 'no interrupt of its own: the framework borrows a spare one'},
  {cue: 'mono', term: 'monotonic', c: P.rv, def: 'a timer whose count only goes up; wait until a given time'},
];
const ROUTE = ['locks on Arm', 'masking', 'RISC-V', 'generated code', 'RTIC and the rest', 'version 1 → 2'];
const ZoneArt: React.FC<{i: number}> = ({i}) => {
  const S = useS();
  const cue = ZONES[i].cue;
  if (i === 0) return null;
  if (i === 1) {
    const th = S.ease(cue, 20, 24);
    return <div style={{position: 'absolute', left: 0, top: 0, width: 360, height: 120}}>
      <svg width={360} height={120} style={{position: 'absolute'}}>
        <line x1={70} y1={30} x2={70 + 150 * th} y2={30 + 22 * th} stroke={P.A} strokeWidth={3} />
        <line x1={70} y1={92} x2={70 + 150 * th} y2={92 - 30 * th} stroke={P.B} strokeWidth={3} />
      </svg>
      <div style={{position: 'absolute', left: 0, top: 8}}><TaskChip t="A" p={PR.A} s={0.8} /></div>
      <div style={{position: 'absolute', left: 0, top: 70}}><TaskChip t="B" p={PR.B} s={0.8} /></div>
      <div style={{position: 'absolute', left: 222, top: 22, opacity: th}}><Badge s={0.85} /></div>
      {S.on(cue, 44) ? <div style={{position: 'absolute', left: 205, top: 92, whiteSpace: 'nowrap', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text, opacity: S.lin(cue, 14, 44)}}>π(R) = {V.figure.ceiling_R}</div> : null}
    </div>;
  }
  if (i === 2) {
    const ln = S.ease(cue, 22, 10);
    return <svg width={360} height={120} style={{position: 'absolute', left: 0, top: 0}}>
      {[1, 2, 3].map(p => <g key={p}>
        <text x={8} y={112 - p * 30 + 8} fill={PRIO[p]} fontFamily={MONO} fontWeight={700} fontSize={20}>{p}</text>
        <rect x={34} y={112 - p * 30 - 8} width={60 + p * 30} height={16} rx={8} fill={rgba(PRIO[p], p <= 2 ? 1 - 0.6 * ln : 1)} />
      </g>)}
      <line x1={26} y1={112 - 2 * 30 - 15} x2={26 + 320 * ln} y2={112 - 2 * 30 - 15} stroke={P.amber} strokeWidth={5} strokeLinecap="round" />
      {ln > 0.9 ? <text x={150} y={112 - 2 * 30 + 14} fill={P.amber} fontFamily={FONT} fontWeight={700} fontSize={20}>held off: 2 and below</text> : null}
    </svg>;
  }
  if (i === 3) {
    const w = S.ease(cue, 26, 16);
    return <svg width={360} height={120} style={{position: 'absolute', left: 0, top: 0}}>
      <circle cx={290} cy={60} r={36} fill="#2a2f37" stroke="#7a828c" strokeWidth={4} />
      {[28, 22, 16].map(r => <circle key={r} cx={290} cy={60} r={r} fill="none" stroke="#c38bd6" strokeWidth={3} opacity={0.7} />)}
      <path d={`M${290 - 28},${60} C ${230 - 60 * w},${60} ${200 - 40 * w},${60} ${lerp(262, 120, w)},${60}`} fill="none" stroke="#c38bd6" strokeWidth={4} />
      <rect x={20} y={36} width={84} height={46} rx={23} fill="#c38bd6" stroke="rgba(255,255,255,0.35)" strokeWidth={2} /><text x={62} y={68} textAnchor="middle" fill="#0d1117" fontFamily={FONT} fontWeight={900} fontSize={24}>task</text>
      <text x={160} y={108} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={18} opacity={w}>spare interrupt</text>
    </svg>;
  }
  const n = Math.floor(Math.max(0, S.f - S.at(cue, 8)) / 5);
  return <div style={{position: 'absolute', left: 30, top: 18, display: 'flex', gap: 6}}>
    {String(1000 + n).slice(-4).split('').map((d, j) => <div key={j} style={{width: 46, height: 70, borderRadius: 8, background: '#0a0f14', border: `2px solid ${rgba(P.rv, 0.6)}`, fontFamily: MONO, fontSize: 46, fontWeight: 700, color: P.rv, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{d}</div>)}
    <div style={{fontFamily: FONT, fontSize: 30, color: P.rv, marginLeft: 8, alignSelf: 'center'}}>↑</div>
  </div>;
};
export const S0002: React.FC = () => {
  const S = useS();
  const rise = S.ease('dir', 26);
  const PX = 220, PY = 150, PW = 1480, ZH = 140;
  const route = S.ease('route', 40);
  return (
    <>
      <div style={{position: 'absolute', left: PX, top: PY + (1 - rise) * 900, width: PW, height: 790, borderRadius: 26, background: 'linear-gradient(180deg, #1c2633, #141b24)', border: '3px solid #3a4756', boxShadow: '0 30px 80px rgba(0,0,0,0.6), inset 0 0 40px rgba(159,195,214,0.06)'}}>
        <div style={{position: 'absolute', left: 30, top: 18, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 4, color: P.glass}}>DIRECTORY</div>
        {ZONES.map((z, i) => {
          const lit = S.on(z.cue);
          const p = S.lin(z.cue, 10);
          return (
            <div key={i} style={{position: 'absolute', left: 24, top: 64 + i * ZH, width: 1060, height: ZH - 12, borderRadius: 14, background: lit ? `linear-gradient(90deg, ${rgba(z.c, 0.22 * p)}, ${rgba(z.c, 0.06)})` : rgba('#ffffff', 0.025), border: `2px solid ${rgba(z.c, lit ? 0.7 : 0.18)}`}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: 10, height: '100%', borderRadius: '14px 0 0 14px', background: rgba(z.c, lit ? 1 : 0.3)}} />
              <div style={{position: 'absolute', left: 30, top: 14, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: lit ? C.text : rgba(C.dim, 0.5)}}>{z.term}</div>
              <div style={{position: 'absolute', left: 30, top: 62, width: 640, fontFamily: FONT, fontSize: 25, fontWeight: 500, color: C.text, lineHeight: 1.25}}>
                <Type text={z.def} at={z.cue} d={6} cps={60} />
                {i === 1 && S.on(z.cue, 50) ? <span style={{fontFamily: MONO, fontSize: 22, color: P.glass, marginLeft: 10}}>π(R) = max priority of R's users</span> : null}
              </div>
              {lit ? <div style={{position: 'absolute', left: 690, top: 4, width: 370, height: 120}}><ZoneArt i={i} /></div> : null}
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 1110, top: 64, width: 346, height: 5 * ZH - 12, borderRadius: 14, background: rgba('#ffffff', 0.03), border: `2px solid ${rgba(P.glass, 0.2)}`}}>
          <div style={{position: 'absolute', left: 20, top: 14, fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 3, color: P.glass}}>ROUTE</div>
          <svg width={346} height={5 * ZH} style={{position: 'absolute', left: 0, top: 0}}>
            {S.on('route') ? <>
              <circle cx={44} cy={72} r={14} fill={P.amber} opacity={S.lin('route', 6)} />
              <circle cx={44} cy={72} r={22} fill="none" stroke={P.amber} strokeWidth={3} opacity={0.5 * S.lin('route', 6)} />
              <line x1={44} y1={86} x2={44} y2={86 + (5 * ZH - 150) * route} stroke={P.amber} strokeWidth={6} strokeLinecap="round" />
            </> : null}
          </svg>
          {ROUTE.map((r, j) => {
            const yy = 140 + j * 90;
            const on = route >= (j + 0.5) / ROUTE.length;
            return <div key={j} style={{position: 'absolute', left: 30, top: yy, display: 'flex', alignItems: 'center', gap: 16, opacity: on ? 1 : S.on('route') ? 0.25 : 0}}>
              <div style={{width: 28, height: 28, borderRadius: 14, background: on ? '#1c2633' : 'transparent', border: `5px solid ${P.amber}`}} />
              <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{r}</span>
            </div>;
          })}
        </div>
      </div>
    </>
  );
};

// ================================================================ the concourse (S0101, S0103)
// A walkway receding to the left, glass on the far side, five gates numbered 1-5 down the right-hand side,
// each drawn face-on and scaled by its distance.
const VP: [number, number] = [640, 470];
const NEAR: [number, number] = [1560, 950];
const GS = [1, 0.74, 0.55, 0.41, 0.31];
const gpos = (i: number, sc = GS[i]): [number, number] => [VP[0] + (NEAR[0] - VP[0]) * sc, VP[1] + (NEAR[1] - VP[1]) * sc];
const DW = 200, DH = 300;
export type GateLook = {dimmed?: number; lamp?: string | null};
export const Concourse: React.FC<{tint: string; gates: GateLook[]; extra?: number; switches?: number; label?: string}> = ({tint, gates, extra = 0, switches = 0, label}) => {
  const fl = (sc: number) => gpos(0, sc);
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="cfloor" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#1d2733" /><stop offset="1" stopColor={P.floor} /></linearGradient>
          <linearGradient id="cglass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={rgba(P.glass, 0.26)} /><stop offset="1" stopColor={rgba(P.glass, 0.1)} /></linearGradient>
        </defs>
        {/* floor */}
        <polygon points={`0,1080 1920,1080 1920,960 ${VP[0] + 420},${VP[1] + 10} ${VP[0] - 120},${VP[1] + 10} 0,820`} fill="url(#cfloor)" />
        {/* glass on the far (left) side, with mullions */}
        <polygon points={`0,230 ${VP[0] - 120},${VP[1] - 150} ${VP[0] - 120},${VP[1] + 10} 0,820`} fill="url(#cglass)" />
        {[0, 0.18, 0.36, 0.52, 0.66, 0.78, 0.88].map(f => { const x = f * (VP[0] - 120); return <line key={f} x1={x} y1={230 + f * (VP[1] - 150 - 230) / 1} x2={x} y2={820 + f * (VP[1] + 10 - 820)} stroke={rgba(P.glass, 0.4)} strokeWidth={4 - 2.5 * f} />; })}
        {/* the right-hand wall the gates sit in */}
        <polygon points={`1920,200 ${VP[0] + 420},${VP[1] - 150} ${VP[0] + 420},${VP[1] + 10} 1920,960`} fill={rgba(tint, 0.1)} />
        {/* walkway stripe */}
        <line x1={VP[0] + 150} y1={VP[1] + 12} x2={700} y2={1080} stroke={rgba(P.glass, 0.12)} strokeWidth={10} strokeDasharray="40 36" />
        {[4, 3, 2, 1, 0].map(i => {
          const g = gates[i] || {};
          const dm = g.dimmed || 0, sc = GS[i];
          const [cx, by] = gpos(i);
          const w = DW * sc, h = DH * sc;
          return <g key={i}>
            <rect x={cx - w / 2 - 10 * sc} y={by - h - 10 * sc} width={w + 20 * sc} height={h + 10 * sc} rx={6 * sc} fill="#26313d" stroke={rgba(tint, 0.9 - 0.5 * dm)} strokeWidth={5 * sc} />
            <rect x={cx - w / 2} y={by - h} width={w} height={h} fill={dm > 0.02 ? `rgb(${lerp(36, 10, dm)},${lerp(52, 14, dm)},${lerp(66, 20, dm)})` : '#24344a'} />
            <rect x={cx - w / 2} y={by - h} width={w} height={h} fill={rgba(P.glass, 0.16 * (1 - dm))} />
            <rect x={cx - 48 * sc} y={by - h - 96 * sc} width={96 * sc} height={70 * sc} rx={8 * sc} fill={dm > 0.5 ? '#3b3f44' : PRIO[i + 1]} />
            <text x={cx} y={by - h - 42 * sc} textAnchor="middle" fill="#0d1117" fontFamily={MONO} fontWeight={800} fontSize={54 * sc}>{i + 1}</text>
            {switches > 0 ? <g opacity={switches}>
              <rect x={cx + w / 2 + 16 * sc} y={by - h * 0.62} width={30 * sc} height={48 * sc} rx={5 * sc} fill="#d6d9dd" />
              <circle cx={cx + w / 2 + 31 * sc} cy={by - h * 0.62 + 16 * sc} r={10 * sc} fill={g.lamp || '#3d4a43'} />
              {g.lamp ? <circle cx={cx + w / 2 + 31 * sc} cy={by - h * 0.62 + 16 * sc} r={24 * sc} fill={rgba(g.lamp, 0.35)} /> : null}
            </g> : null}
          </g>;
        })}
        {extra > 0 ? (() => {
          const sc = 0.23; const [cx, by] = gpos(0, sc); const w = DW * sc, h = DH * sc;
          return <g opacity={extra}>
            <rect x={cx - w / 2} y={by - h} width={w} height={h} fill="none" stroke={P.amber} strokeWidth={3} strokeDasharray="7 6" />
            <text x={cx} y={by - h / 2 + 16} textAnchor="middle" fill={P.amber} fontFamily={FONT} fontWeight={900} fontSize={46}>?</text>
          </g>;
        })() : null}
      </svg>
      {label ? <div style={{position: 'absolute', left: 1640, top: 150, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: tint, border: `2.5px solid ${tint}`, borderRadius: 10, padding: '4px 16px', background: rgba(C.bg, 0.7)}}>{label}</div> : null}
    </>
  );
};
/** A waiting chip in front of gate i; sit lowers and greys it, walk carries it into the door. */
const GateChip: React.FC<{i: number; t: string; c: string; sit?: number; walk?: number}> = ({i, t, c, sit = 0, walk = 0}) => {
  const sc = GS[i];
  const [cx, by] = gpos(i);
  const s = sc * 1.45;
  const x = cx - 170 * sc + walk * 170 * sc, y = by + 40 * sc - walk * 50 * sc;
  return <div style={{position: 'absolute', left: x - 34 * s, top: y - 62 * s + sit * 16 * s, opacity: 1 - clamp01((walk - 0.75) / 0.25), transform: `scale(${s * (1 - 0.25 * walk)})`, transformOrigin: '50% 100%'}}>
    <div style={{width: 68, height: 62, borderRadius: 16, background: c, border: '3px solid rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 32, color: '#0d1117', filter: sit ? `saturate(${1 - 0.8 * sit}) brightness(${1 - 0.45 * sit})` : undefined, transform: `scaleY(${1 - 0.3 * sit})`, transformOrigin: '50% 100%', boxShadow: '0 8px 16px rgba(0,0,0,0.5)'}}>{t}</div>
  </div>;
};

// ================================================================ S0101 One number over the gates
export const S0101: React.FC = () => {
  const S = useS();
  const up = S.ease('write', 18, 10), down = S.ease('back', 18, 6);
  const v = up - down;                        // 0 -> 1 -> 0
  const digit = Math.round(v * 2);            // the ceiling, 2
  const roll = (S.on('write', 10) && !S.on('write', 28)) || (S.on('back', 6) && !S.on('back', 24));
  const walk = S.ease('write', 40, 34) * (1 - 0);
  const gates = [0, 1, 2, 3, 4].map(i => ({dimmed: i < 2 ? v : 0}));
  return (
    <>
      <Concourse tint={P.arm} gates={gates} label="Cortex-M4" />
      {[0, 1, 2, 3, 4].map(i => <GateChip key={i} i={i} t={String(i + 1)} c={PRIO[i + 1]} sit={i < 2 ? v : 0} walk={i === 3 ? walk : 0} />)}
      <H at={0} color={P.arm}>One number over the gates</H>
      <In at="sign" x={640} y={250} w={800} from="down">
        <div style={{position: 'relative', borderRadius: 12, background: '#1a1408', border: `4px solid ${P.amber}`, boxShadow: `0 0 40px ${rgba(P.amber, 0.25)}`, padding: '14px 26px', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 800, fontSize: 34, color: P.amber, letterSpacing: 1}}>
          NOW BOARDING: GROUPS ABOVE <span style={{display: 'inline-block', width: 34, textAlign: 'center', transform: roll ? 'translateY(-3px)' : undefined, filter: roll ? 'blur(1px)' : undefined}}>{digit}</span>
        </div>
        <div style={{textAlign: 'center', marginTop: 8, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>base-priority register</div>
      </In>
      <In at="write" d={12} x={1480} y={258} from="left" out="back">
        <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.text, background: rgba(C.panel, 0.92), border: `2px solid ${P.amber}`, borderRadius: 10, padding: '8px 18px'}}>BASEPRI = {V.figure.ceiling_R}</div>
      </In>
      <In at="write" d={26} x={1410} y={380} w={420} from="fade" out="back">
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, lineHeight: 1.5, background: rgba(C.bg, 0.8), borderRadius: 10, padding: '8px 16px'}}>
          <div style={{color: C.dim}}>at or below {V.figure.ceiling_R}: <span style={{color: P.amber}}>held</span></div>
          <div style={{color: C.dim}}>above {V.figure.ceiling_R}: <span style={{color: '#7ee787'}}>run</span></div>
        </div>
      </In>
      <In at="count" x={1410} y={380} w={420} from="left">
        <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
          {[`lock: 1 write`, `unlock: 1 write`].map((t, i) => <div key={i} style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, background: rgba(C.panel, 0.95), border: `2px solid ${rgba(P.amber, 0.6)}`, borderRadius: 10, padding: '8px 18px'}}>{t}</div>)}
        </div>
      </In>
    </>
  );
};

// ================================================================ S0102 Which cores have it
const PlugRound: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={60 * s} height={60 * s} viewBox="0 0 60 60"><circle cx={30} cy={30} r={26} fill={P.arm} stroke="#e0a77a" strokeWidth={3} /><circle cx={21} cy={30} r={5} fill="#3a2414" /><circle cx={39} cy={30} r={5} fill="#3a2414" /></svg>
);
const PlugFlat: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={60 * s} height={60 * s} viewBox="0 0 60 60"><rect x={6} y={12} width={48} height={36} rx={8} fill={P.rv} stroke="#9fe0cd" strokeWidth={3} /><rect x={18} y={20} width={6} height={20} rx={2} fill="#123a30" /><rect x={36} y={20} width={6} height={20} rx={2} fill="#123a30" /></svg>
);
const ROW_CUE: Record<string, [string, number]> = {
  'Cortex-M3': ['m3', 0], 'Cortex-M4': ['m3', 12], 'Cortex-M7': ['m3', 24], 'Cortex-M33': ['m33', 0],
  'Cortex-M0': ['m0', 0], 'Cortex-M0+': ['m0', 12], 'Cortex-M23': ['m23', 0],
};
export const S0102: React.FC = () => {
  const S = useS();
  const X = 190, Y = 232, W = 1540, RH = 74;
  const cols = [70, 560, 1010, 1290];
  const lift = S.ease('mask', 18);
  return (
    <>
      <H at={0} color={P.arm}>Which cores have it</H>
      <In at="card" x={X} y={Y} w={W} from="up">
        <div style={{position: 'relative', width: W, height: 120 + 7 * RH + 76, borderRadius: 22, background: 'linear-gradient(160deg, #f3efe4, #e2dccd)', boxShadow: '0 24px 60px rgba(0,0,0,0.55), inset 0 0 0 6px rgba(255,255,255,0.5)', color: P.ink, fontFamily: FONT}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 104, borderRadius: '22px 22px 0 0', background: '#2b3440'}} />
          <div style={{position: 'absolute', left: cols[0], top: 18, fontSize: 22, fontWeight: 800, letterSpacing: 2, color: '#c9d2dc'}}>DESTINATION<div style={{fontSize: 30, letterSpacing: 0, color: '#fff'}}>core</div></div>
          <div style={{position: 'absolute', left: cols[1], top: 18, fontSize: 22, fontWeight: 800, letterSpacing: 2, color: '#c9d2dc'}}>LOCAL STANDARD<div style={{fontSize: 30, letterSpacing: 0, color: '#fff'}}>architecture</div></div>
          <div style={{position: 'absolute', left: cols[2] - 20, top: 14, display: 'flex', alignItems: 'center', gap: 12}}><PlugRound s={0.95} /><div style={{fontSize: 28, fontWeight: 800, color: '#f0c49e', lineHeight: 1.05}}>priority<br />ceiling</div></div>
          <div style={{position: 'absolute', left: cols[3] - 20, top: 14, display: 'flex', alignItems: 'center', gap: 12}}><PlugFlat s={0.95} /><div style={{fontSize: 28, fontWeight: 800, color: '#9fe0cd', lineHeight: 1.05}}>source<br />masking</div></div>
          {V.table1.map((r, i) => {
            const [cue, d] = ROW_CUE[r.processor];
            const on = S.on(cue, d);
            const p = S.lin(cue, 10, d);
            const mask = r.method === 'source masking';
            const lf = mask ? lift : 0;
            const drop = S.sp(cue, d + 6);
            const yy = 116 + i * RH;
            return <div key={r.processor} style={{position: 'absolute', left: 16, top: yy - 6 * lf, width: W - 32, height: RH - 8, borderRadius: 12, background: on ? (mask ? rgba(P.rv, 0.18 * p) : rgba(P.arm, 0.16 * p)) : 'transparent', boxShadow: lf ? `0 ${10 * lf}px ${20 * lf}px rgba(0,0,0,0.25)` : undefined}}>
              <div style={{position: 'absolute', left: cols[0] - 16, top: 12, fontSize: 34, fontWeight: 800, color: on ? P.ink : rgba(P.ink, 0.45)}}>{r.processor}</div>
              <div style={{position: 'absolute', left: cols[1] - 16, top: 14, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: on ? P.ink : rgba(P.ink, 0.45), textDecoration: mask && lf > 0.3 ? `underline 4px ${P.rv}` : undefined, textUnderlineOffset: 8}}>{r.architecture}</div>
              {on ? <div style={{position: 'absolute', left: (mask ? cols[3] : cols[2]) + 40 - 16, top: 6 - (1 - drop) * 70, opacity: Math.min(1, drop * 2)}}>{mask ? <PlugFlat /> : <PlugRound />}</div> : null}
            </div>;
          })}
          <div style={{position: 'absolute', left: 16, top: 116 + 7 * RH + 6, width: W - 32, height: 2, background: rgba(P.ink, 0.25)}} />
          {S.on('m33', 20) ? <div style={{position: 'absolute', left: cols[2] + 36, top: 116 + 7 * RH + 12, fontFamily: MONO, fontSize: 44, fontWeight: 800, color: P.arm, opacity: S.lin('m33', 10, 20)}}>{V.table1_counts.ceiling}</div> : null}
          {S.on('m23', 20) ? <div style={{position: 'absolute', left: cols[3] + 36, top: 116 + 7 * RH + 12, fontFamily: MONO, fontSize: 44, fontWeight: 800, color: '#2f8a73', opacity: S.lin('m23', 10, 20)}}>{V.table1_counts.masking}</div> : null}
        </div>
      </In>
      <Src at="card" d={20}>Critical section implementation by processor architecture</Src>
    </>
  );
};

// ================================================================ S0103 No sign to hang
export const S0103: React.FC = () => {
  const S = useS();
  const sw = S.lin('switch', 10);
  const l1 = S.on('switch', 26), l2 = S.on('switch', 44);
  const gates = [0, 1, 2, 3, 4].map(i => ({lamp: (i === 0 && l1) || (i === 1 && l2) ? P.amber : null}));
  const ex = S.lin('exc', 14);
  return (
    <>
      <Concourse tint={P.rv} gates={gates} switches={sw} extra={ex} label="Cortex-M0" />
      <H at={0} color={P.rv}>No sign to hang</H>
      {/* the bare bracket where the boarding sign hung */}
      <In at="bracket" x={850} y={236} w={520} from="down">
        <svg width={520} height={150}>
          <rect x={20} y={8} width={480} height={14} rx={4} fill="#59636d" />
          <rect x={60} y={22} width={10} height={40} fill="#59636d" /><rect x={450} y={22} width={10} height={40} fill="#59636d" />
          {[[150, 0], [370, 1]].map(([x, k]) => {
            const sway = Math.sin(S.f / 22 + k * 2) * 6;
            return <g key={x}>
              <path d={`M${x},22 Q${x + sway},70 ${x + sway * 1.6},104`} stroke="#22272d" strokeWidth={7} fill="none" />
              <rect x={x + sway * 1.6 - 9} y={100} width={18} height={20} rx={3} fill={P.amber} />
              <line x1={x + sway * 1.6 - 9} y1={106} x2={x + sway * 1.6 + 9} y2={112} stroke="#6b4c12" strokeWidth={2} />
            </g>;
          })}
        </svg>
      </In>
      <In at="bracket" d={18} x={1390} y={250} w={440} from="left">
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, background: rgba(C.panel, 0.92), border: `2px solid ${rgba(P.rv, 0.6)}`, borderRadius: 12, padding: '12px 18px', lineHeight: 1.35}}>
          no BASEPRI <span style={{color: P.rv}}>→</span> switch interrupt sources off
        </div>
      </In>
      <In at="same" x={1390} y={390} w={440} from="left">
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, background: rgba(C.panel, 0.92), border: `2px solid ${rgba(P.rv, 0.6)}`, borderRadius: 12, padding: '12px 18px', lineHeight: 1.35}}>
          same functionality, <span style={{color: P.amber}}>{S.on('exc') ? 'one exception' : '…'}</span>
        </div>
      </In>
    </>
  );
};
