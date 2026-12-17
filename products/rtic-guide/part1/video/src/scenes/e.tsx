// Chapter 4, second half: The mapping (S0405-S0407).
import React from 'react';
import {scanlines} from '@remotion/effects/scanlines';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {C, FONT, MONO, H, rgba, useS, Svg, interpolate, CL} from '../kit';
import {Fx, Lab, Def, Pool, BenchTop, Illus, Thermometer, lerp, clamp01, yOf, MATH, SERIF} from '../bench';
import type {Scale} from '../bench';
import {PRIO} from '../palette';
import {V, LOCK_CODE, LOCK_COST, MASK} from '../values';

const Pi = () => <i style={{fontFamily: MATH}}>Π</i>;

// ================================================================ S0405 A snapshot of the controller: a register monitor
const MON = {x: 470, y: 250, w: 980, h: 560};
const SCR = {x: MON.x + 50, y: MON.y + 46, w: MON.w - 100, h: MON.h - 150};
const PH = '#7dff9a';
const pad = (s: string, n: number) => s + ' '.repeat(Math.max(1, n - s.length));
export const S0405: React.FC = () => {
  const S = useS();
  const swing = S.ease('mon', 26);
  const tilt = S.ease(0, 22);
  const cols = [7, 4, 10, 9, 7];
  const head = ['index', 'fn', 'priority', 'enabled', 'pending'].map((h, i) => pad(h, cols[i])).join('');
  const rows = V.snapshot.map(r => [String(r.index), r.fn, String(r.priority), String(r.enabled), String(r.pending)].map((c, i) => pad(c, cols[i])).join(''));
  const typed = (s: string, k: string, d = 0) => s.slice(0, Math.max(0, Math.floor((S.f - S.at(k, d)) * 1.6)));
  const inv = S.on('run', 8);
  const cur = inv || (Math.floor(S.f / 15) % 2 === 0);
  const last = `BASEPRI = ${0} → ${V.snapshot.find(r => r.pending && r.enabled)!.fn}`;
  return (
    <>
      <Pool x={960} y={540} />
      <BenchTop y={866} />
      <H at={0}>A snapshot of the controller</H>
      {/* the chassis from the last scene, tilting away */}
      <div style={{position: 'absolute', left: 260, top: 650, width: 1120, height: 170, background: '#7a4a22', border: `4px solid ${C.copper}`, borderRadius: 12, transform: `perspective(900px) rotateX(${tilt * 70}deg)`, transformOrigin: '50% 100%', opacity: 1 - tilt}} />
      <div style={{position: 'absolute', left: MON.x, top: MON.y, width: MON.w, height: MON.h, transform: `perspective(1400px) rotateY(${(1 - swing) * -70}deg)`, transformOrigin: '0% 50%', opacity: Math.min(1, swing * 2)}}>
        <div style={{position: 'absolute', left: MON.w / 2 - 20, top: MON.h - 10, width: 40, height: 80, background: '#3a3f47'}} />
        <div style={{position: 'absolute', inset: 0, background: '#2a2f36', border: '4px solid #4a515b', borderRadius: 26}} />
      </div>
      {/* the screen: scanlines on it for its whole time on screen */}
      {swing > 0.98 ? <Fx x={SCR.x} y={SCR.y} w={SCR.w} h={SCR.h} effects={[scanlines({amount: 0.3, spacing: 3, thickness: 1, offset: S.f * 0.4})]}>
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, #0c2a14, #04120a)', borderRadius: 14}} />
        <div style={{position: 'absolute', left: 30, top: 26, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: PH, whiteSpace: 'pre', lineHeight: 1.6, textShadow: `0 0 8px ${rgba(PH, 0.6)}`}}>
          <div style={{opacity: 0.75}}>NVIC</div>
          <div>{typed(head, 'mon', 20)}</div>
          {rows.map((r, i) => {
            const k = i === 0 ? 'r0' : 'r1';
            const isRun = i === 0 && inv;
            return <div key={i} style={{background: isRun ? PH : undefined, color: isRun ? '#04120a' : PH, textShadow: isRun ? 'none' : undefined}}>{S.on(k) ? typed(r, k) : ''}{!isRun && cur && i === 0 && S.on('r0') && !S.on('r1') ? '█' : ''}</div>;
          })}
          <div style={{marginTop: 16}}>{S.on('run', 10) ? typed(last, 'run', 10) : ''}{S.on('run', 10) && cur ? '█' : ''}</div>
        </div>
      </Fx> : null}
    </>
  );
};

// ================================================================ S0406 A lock is one register write: the steel index
const BIG: Scale = {x: 1300, y0: 790, step: 96};
export const S0406: React.FC = () => {
  const S = useS();
  const piR = V.example.piR;
  const rise = S.ease('set', 26), fall = S.ease('back', 26);
  const level = piR * rise * (1 - fall);
  const magnet = S.lin('save', 12) * (1 - S.lin('back', 10, 26));
  const run = S.ease('run', 40);
  const code = [['save', LOCK_CODE[0]], ['set', LOCK_CODE[1]], ['run', LOCK_CODE[2]], ['back', LOCK_CODE[3]]];
  const ticks = S.lin('cost', 12);
  return (
    <>
      <Pool x={BIG.x} y={560} />
      <BenchTop y={866} />
      <H at={0}>A lock is one register write</H>
      <Svg>
        <Thermometer sc={BIG} level={level} index={0} magnet={magnet} />
        {/* the critical section, beside the tube */}
        {S.on('run') ? <g>
          <rect x={BIG.x + 90} y={yOf(BIG, piR) - 16} width={260} height={32} rx={8} fill={rgba(C.teal, 0.18)} stroke={C.teal} strokeWidth={2} />
          <rect x={BIG.x + 90} y={yOf(BIG, piR) - 16} width={260 * run} height={32} rx={8} fill={C.teal} />
        </g> : null}
        {/* the tally: two ticks at the foot of the rise, one at the foot of the fall */}
        <g opacity={ticks}>
          {Array.from({length: LOCK_COST.enter}, (_, i) => <line key={'i' + i} x1={BIG.x + 90 + i * 16} x2={BIG.x + 90 + i * 16} y1={BIG.y0 + 30} y2={BIG.y0 + 60} stroke={C.brass} strokeWidth={4} />)}
          {Array.from({length: LOCK_COST.exit}, (_, i) => <line key={'o' + i} x1={BIG.x + 250 + i * 16} x2={BIG.x + 250 + i * 16} y1={BIG.y0 + 30} y2={BIG.y0 + 60} stroke={C.brass} strokeWidth={4} />)}
        </g>
      </Svg>
      <Lab x={BIG.x + 88} y={yOf(BIG, 0) - 36} s={24} c="#c0c8d2" o={magnet} mono>old = 0</Lab>
      <Lab x={BIG.x + 84} y={BIG.y0 + 66} s={26} c={C.brass} o={ticks} serif>in: {LOCK_COST.enter}</Lab>
      <Lab x={BIG.x + 238} y={BIG.y0 + 66} s={26} c={C.brass} o={ticks} serif>out: {LOCK_COST.exit}</Lab>
      <div style={{position: 'absolute', left: 140, top: 300, width: 860, boxSizing: 'border-box', padding: '22px 30px', background: C.panel, border: `2px solid ${C.line}`, borderRadius: 14, opacity: S.lin('idx', 12)}}>
        <div style={{fontFamily: FONT, fontSize: 21, fontWeight: 800, letterSpacing: 2, color: C.brass, marginBottom: 10}}>LOCK R: A NAMED CRITICAL SECTION</div>
        {code.map(([k, l], i) => <div key={i} style={{fontFamily: i === 2 ? FONT : MONO, fontStyle: i === 2 ? 'italic' : 'normal', fontSize: 36, fontWeight: 600, color: C.ink, lineHeight: 1.6, paddingLeft: i === 2 ? 30 : 0, opacity: 0.15 + 0.85 * S.lin(k, 10)}}>
          {l.split(/(Π|π)/).map((t, j) => t === 'Π' || t === 'π' ? <i key={j} style={{fontFamily: MATH, color: C.brass}}>{t}</i> : t)}
        </div>)}
      </div>
      <Lab x={140} y={700} s={30} c={C.ink} o={ticks} wt={600}>with BASEPRI: enter <span style={{color: C.brass}}>{LOCK_COST.enter} instructions</span>, exit <span style={{color: C.brass}}>{LOCK_COST.exit}</span></Lab>
    </>
  );
};

// ================================================================ S0407 No register, same ceiling; and no cost: blinds over the pilot lamps
const PN = {x: 160, y: 360, w: 1000, h: 470};
const lampXY = (i: number): [number, number] => [PN.x + 90 + (i % 8) * 117, PN.y + 80 + Math.floor(i / 8) * 104];
export const S0407: React.FC = () => {
  const S = useS();
  const L = V.lamps;
  const close = S.ease('blinds', 24), reopen = S.ease('comp', 24, 30);
  const blinds = close * (1 - reopen);
  const flashF = S.f - S.at('one');
  const flash = flashF >= 0 && flashF < 24 ? interpolate(flashF, [0, 6, 24], [0, 1, 0], CL) : 0;
  const bits = S.lin('comp', 14);
  return (
    <>
      <Pool x={PN.x + PN.w / 2} y={560} r={600} />
      <H at={0}>No register, same ceiling; and no cost</H>
      {/* the engraved bar */}
      <div style={{position: 'absolute', left: PN.x, top: PN.y - 112, width: PN.w, height: 84, boxSizing: 'border-box', background: `linear-gradient(180deg, #8a6c2c, #5c481c)`, border: `3px solid ${C.brass}`, borderRadius: 10, opacity: S.ease('panel', 14),
        boxShadow: flash > 0 ? `0 0 ${40 * flash}px ${rgba(C.light, 0.9 * flash)}` : undefined, textAlign: 'center', fontFamily: SERIF, color: '#f3e3b3'}}>
        <div style={{fontSize: 26, fontStyle: 'italic', fontWeight: 700, marginTop: bits > 0 ? 4 : 22}}>one 32-bit mask</div>
        {bits > 0 ? <div style={{fontFamily: MONO, fontSize: 25, letterSpacing: 2.5, opacity: bits}}>{L.bits}</div> : null}
      </div>
      <Svg>
        <g opacity={S.ease('panel', 14)}>
          <rect x={PN.x} y={PN.y} width={PN.w} height={PN.h} rx={14} fill="#7a4a22" stroke={C.copper} strokeWidth={4} />
          {L.prio.map((p, i) => {
            const [x, y] = lampXY(i);
            return <g key={i}>
              <circle cx={x} cy={y} r={38} fill={rgba(PRIO[p], 0.25)} />
              <circle cx={x} cy={y} r={26} fill={PRIO[p]} stroke="#f3d2a8" strokeWidth={3} />
              <circle cx={x - 8} cy={y - 8} r={7} fill={rgba('#ffffff', 0.55)} />
              <text x={x} y={y + 58} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill="#f3d2a8">{i}</text>
            </g>;
          })}
          {flash > 0 ? <rect x={PN.x} y={PN.y} width={PN.w} height={PN.h} rx={14} fill={rgba(C.light, 0.35 * flash)} /> : null}
        </g>
      </Svg>
      {/* the blinds: dark slats over exactly the held-back lamps (priority at or below the ceiling), revealed by venetianBlinds */}
      {blinds > 0.001 ? <Fx x={PN.x} y={PN.y} w={PN.w} h={PN.h} effects={[venetianBlinds({progress: blinds, direction: 'horizontal', slats: 16})]}>
        {L.prio.map((p, i) => {
          if (p > L.ceiling) return null;
          const [x, y] = lampXY(i);
          return <div key={i} style={{position: 'absolute', left: x - PN.x - 48, top: y - PN.y - 46, width: 96, height: 92, borderRadius: 8,
            background: 'repeating-linear-gradient(180deg, #1c1f24 0 7px, #2e333b 7px 9px)', border: '2px solid #4a515b'}} />;
        })}
      </Fx> : null}
      <div style={{position: 'absolute', left: 1240, top: 300, width: 600, fontFamily: FONT, fontSize: 31, fontWeight: 600, color: C.ink, lineHeight: 1.35}}>
        <div style={{opacity: S.lin('panel', 12, 10)}}>no BASEPRI: <span style={{color: C.copper}}>clear the enable bits instead</span></div>
        <div style={{opacity: S.lin('blinds', 12, 20), marginTop: 22, fontSize: 26, color: C.muted}}>lamp colour = priority; ceiling {L.ceiling}: {L.held_back} of 32 held back</div>
        <div style={{opacity: S.lin('one', 12), marginTop: 22}}>one instruction: up to {MASK.perInstruction} interrupts</div>
        <div style={{opacity: S.lin('one', 12, 40), marginTop: 12}}>{MASK.cores}: one</div>
        <div style={{opacity: bits, marginTop: 22, color: C.brass}}>ceilings and masks: computed at compile time</div>
        <div style={{opacity: bits, marginTop: 8, fontFamily: MONO, fontSize: 26, color: C.muted}}>mask {L.mask}</div>
      </div>
      <Illus x={PN.x + PN.w - 180} y={PN.y + PN.h + 18} at="panel" />
      <Def at="blinds" d={20} out="comp" term="enabled" y={890}>an interrupt's own on/off bit</Def>
    </>
  );
};
void lerp; void clamp01; void Pi;
