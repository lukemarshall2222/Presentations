// Chapter 8: The whole model (S0801-S0803).
import React from 'react';
import {C, FONT, MONO, H, rgba, useS, Svg, interpolate, CL} from '../kit';
import {Lab, Def, Pool, BenchTop, Illus, Thermometer, R1, lerp, clamp01, yOf, SERIF} from '../bench';
import type {Scale} from '../bench';
import {PRIO} from '../palette';
import {V} from '../values';
import {TITLE} from '../script.mjs';
import {MCU} from './a';
import {WEIGHTS, WeightCase, Weight, BrassDefs, CASE, slotX, rowX} from './b';

// ================================================================ S0801 Resources and four kinds of task: a diorama
const BX = {x: 230, y: 250, w: 1060, h: 600};
const DS: Scale = {x: BX.x + 60, y0: 790, step: 150};
const Figure: React.FC<{x: number; p: number; name: string; col: string; lit?: number; rod?: boolean; o?: number; y?: number}> = ({x, p, name, col, lit = 0, rod = true, o = 1, y}) => {
  const fy = y ?? yOf(DS, p);
  return <g opacity={o}>
    {rod ? <line x1={x} x2={x} y1={fy + 40} y2={DS.y0 + 30} stroke={C.brass} strokeWidth={4} /> : null}
    {lit > 0 ? <circle cx={x} cy={fy} r={60} fill={rgba(C.light, 0.3 * lit)} /> : null}
    <path d={`M ${x - 26} ${fy + 40} L ${x - 18} ${fy} Q ${x} ${fy - 8} ${x + 18} ${fy} L ${x + 26} ${fy + 40} Z`} fill={col} stroke="#e6c873" strokeWidth={2} />
    <circle cx={x} cy={fy - 22} r={17} fill={col} stroke="#e6c873" strokeWidth={2} />
    <text x={x + 36} y={fy + 20} fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.ink}>{name}</text>
  </g>;
};
const TOKENS = [{t: 'H1', c: C.copper}, {t: 'S1', c: C.copper}, {t: 'H2 S2', c: C.slate}, {t: 'H1 S1', c: C.slate}];
export const S0801: React.FC = () => {
  const S = useS();
  const D = V.diorama;
  const initIn = S.ease('init', 16), initOut = S.ease('init', 24, 70);
  const hwP = S.lin('hw', 14), swP = S.lin('sw', 14);
  const pulse = S.on('hw', 16) ? clamp01((S.f - S.at('hw', 16)) / 24) : 0;
  const hwX = [1080, 1200], swX = [680, 860];
  return (
    <>
      <Pool x={BX.x + BX.w / 2} y={560} />
      <BenchTop y={870} />
      <H at={0}>Resources and four kinds of task</H>
      <Svg>
        {/* the box, its back wall engraved with a priority scale */}
        <g opacity={S.ease('box', 16)}>
          <rect x={BX.x} y={BX.y} width={BX.w} height={BX.h} rx={12} fill="#2a1d12" stroke="#8a5a34" strokeWidth={6} />
          <rect x={BX.x + 24} y={BX.y + 24} width={BX.w - 48} height={BX.h - 48} fill="#3a2a1a" />
          <rect x={BX.x} y={DS.y0 + 30} width={BX.w} height={BX.h - (DS.y0 + 30 - BX.y)} fill="#5a3a22" />
          {[0, 1, 2, 3].map(p => <g key={p}>
            <line x1={DS.x - 8} x2={DS.x + 20} y1={yOf(DS, p)} y2={yOf(DS, p)} stroke={C.brass} strokeWidth={3} />
            <line x1={DS.x + 24} x2={BX.x + BX.w - 40} y1={yOf(DS, p)} y2={yOf(DS, p)} stroke={rgba(C.brass, 0.15)} strokeWidth={2} strokeDasharray="6 10" />
            <text x={DS.x - 16} y={yOf(DS, p) + 9} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={26} fill={PRIO[p]}>{p}</text>
          </g>)}
        </g>
        {/* init hands out the resources, then steps out */}
        {S.on('init') ? <g opacity={initIn * (1 - initOut)} transform={`translate(${-initOut * 160}, 0)`}>
          <Figure x={BX.x - 70} p={0} y={DS.y0 - 10} name="" col="#8b949e" rod={false} />
          <text x={BX.x - 70} y={DS.y0 + 64} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.ink}>init</text>
        </g> : null}
        {TOKENS.map((tk, i) => {
          if (!S.on('init', 14 + i * 9)) return null;
          const p = S.ease('init', 18, 14 + i * 9);
          const x = lerp(BX.x - 40, BX.x + 160 + i * 140, p), y = lerp(DS.y0 - 10, DS.y0 + 60, p) - Math.sin(Math.PI * p) * 70;
          return <g key={i} transform={`translate(${x}, ${y})`}>
            <rect x={-56} y={-18} width={112} height={36} rx={18} fill={tk.c} stroke="#e6dfcf" strokeWidth={2} />
            <text x={0} y={8} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={20} fill="#0d1117">{tk.t}</text>
          </g>;
        })}
        {/* idle, at the bottom, asleep */}
        {S.on('idle') ? <g opacity={S.lin('idle', 12)}>
          <Figure x={480} p={D.idle} name="idle" col="#6e7681" rod={false} y={yOf(DS, D.idle) - 30} />
          <path d={`M 460 ${yOf(DS, 0) - 120} a 18 18 0 1 0 22 -24 a 14 14 0 1 1 -22 24 Z`} fill="#f3e3b3" />
        </g> : null}
        {/* hardware tasks, wired to their own event pins on the box's outer edge (as on the chip at the start) */}
        {D.hw.map((p, i) => {
          if (!S.on('hw')) return null;
          const y = yOf(DS, p);
          const wx = BX.x + BX.w;
          const lit = i === 1 ? interpolate(pulse, [0.8, 1], [0, 1], CL) : 0;
          return <g key={i} opacity={hwP}>
            <rect x={wx} y={y - 11} width={82} height={22} fill={C.copper} stroke="#e0a06a" strokeWidth={2} />
            <text x={wx + 92} y={y + 9} fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.ink}>event</text>
            <path d={`M ${hwX[i] + 30} ${y} L ${wx} ${y}`} stroke={C.copper} strokeWidth={3} />
            {i === 1 && pulse > 0 && pulse < 1 ? <circle cx={lerp(wx, hwX[i] + 30, pulse)} cy={y} r={9} fill="#ffcf8a" /> : null}
            <Figure x={hwX[i]} p={p} name={`H${i + 1}`} col={C.copper} lit={lit} />
          </g>;
        })}
        {/* software tasks, and one executor per priority level on the back wall */}
        {D.sw.map((p, i) => S.on('sw') ? <g key={i} opacity={swP}><Figure x={swX[i]} p={p} name={`S${i + 1}`} col={C.slate} /></g> : null)}
        {D.executors.map((p, i) => {
          if (!S.on('sw', 14)) return null;
          const y = yOf(DS, p) - 30, x = DS.x + 120;
          const rot = (S.f - S.at('sw', 14)) * 3;
          return <g key={'x' + i} opacity={S.lin('sw', 12, 14)}>
            <circle cx={x} cy={y} r={24} fill="#7d6228" stroke={C.brass} strokeWidth={3} />
            {[0, 60, 120].map(a => <line key={a} x1={x} y1={y - 22} x2={x} y2={y + 22} stroke={C.brass} strokeWidth={3} transform={`rotate(${a + rot} ${x} ${y})`} />)}
            <circle cx={x + 34} cy={y + 12} r={13} fill="#7d6228" stroke={C.brass} strokeWidth={2} />
            <text x={x - 32} y={y + 50} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={20} fill={C.brass}>executor</text>
          </g>;
        })}
      </Svg>
      <div style={{position: 'absolute', left: 1480, top: 270, width: 420, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.ink, lineHeight: 1.45}}>
        <div style={{opacity: S.lin('box', 12, 20)}}>resources: <span style={{color: C.copper}}>local</span>, <span style={{color: C.slate}}>shared</span></div>
        <div style={{opacity: S.lin('box', 12, 40)}}>tasks: init, idle, hardware, software</div>
        <div style={{opacity: S.lin('init', 12, 20), color: C.muted, marginTop: 10}}>init first, returns the resources</div>
        <div style={{opacity: S.lin('idle', 12, 10), color: C.muted}}>idle lowest</div>
      </div>
      <div style={{position: 'absolute', left: 1480, top: 700, width: 420, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.muted, lineHeight: 1.45}}>
        <div style={{opacity: hwP}}>hardware tasks ↔ interrupts</div>
        <div style={{opacity: swP}}>software tasks ↔ an executor per priority</div>
      </div>
      <Illus x={BX.x} y={BX.y - 46} at="box" />
      <Def at="sw" d={20} term="executor" y={900} x={BX.x}>code that runs async tasks, section by section</Def>
    </>
  );
};

// ================================================================ S0802 What the compiler guarantees: the case of weights returns
const SECOND = ['checked at compile time', 'the hardware schedules', 'nested priorities', 'awaits split tasks', 'ceilings declared', 'the model seen whole'];
const WHEN: [string, number][] = [['g1', 0], ['g3', 0], ['g2', 0], ['g3', 40], ['clasp', 0], ['clasp', 30]];
export const S0802: React.FC = () => {
  const S = useS();
  const lid = S.ease('clasp', 26, 70);
  const plate = S.sp('plate', 6);
  return (
    <>
      <Pool x={960} y={640} />
      <BenchTop y={860} />
      <H at={0}>What the compiler guarantees</H>
      <Svg>
        <BrassDefs />
        <WeightCase filled={WHEN.map(([k, d]) => S.on(k, d + 24))} />
        {WEIGHTS.map((_, i) => {
          const [k, d] = WHEN[i];
          const p = S.ease(k, 24, d);
          if (p >= 1) return null;
          const x = lerp(rowX(i) + 60, slotX(i), p);
          const y = lerp(560, CASE.y + CASE.h / 2, p) - Math.sin(Math.PI * p) * 120;
          return <Weight key={i} x={x} yBase={y} i={i} o={S.ease('case', 14)} />;
        })}
      </Svg>
      {WEIGHTS.map((w, i) => {
        const [k, d] = WHEN[i];
        const wr = S.lin(k, 30, d + 16);
        return <div key={i} style={{position: 'absolute', left: rowX(i) - 70, top: 576, width: 260, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 24, color: C.brass, lineHeight: 1.2, opacity: S.ease('case', 14)}}>
          {w.t.map((l, j) => <div key={j}>{l}</div>)}
          <div style={{color: '#f3e3b3', marginTop: 6, clipPath: `inset(0 ${(1 - wr) * 100}% 0 0)`}}>{SECOND[i]}</div>
        </div>;
      })}
      <div style={{position: 'absolute', left: 100, top: 240, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.ink, lineHeight: 1.5}}>
        <div style={{opacity: S.lin('g1', 12)}}>race-free, deadlock-free<span style={{opacity: S.lin('g2', 12)}}>, one stack</span></div>
        <div style={{opacity: S.lin('g3', 12), color: C.muted}}>hardware tasks: by the hardware · software tasks: generated executors</div>
        <div style={{opacity: S.lin('clasp', 12, 40), color: C.brass}}>correct by construction</div>
      </div>
      {/* the lid closes with a brass clasp; a plate on it */}
      {lid > 0 ? <div style={{position: 'absolute', left: CASE.x, top: CASE.y, width: CASE.w, height: CASE.h, transform: `perspective(1200px) rotateX(${(1 - lid) * -88}deg)`, transformOrigin: '50% 0%',
        background: 'linear-gradient(180deg, #6a4428, #4a2e18)', border: '4px solid #8a5a34', borderRadius: 14, boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', left: CASE.w / 2 - 110, top: CASE.h - 50, width: 220, height: 44, background: 'linear-gradient(180deg, #e0c070, #a88a3c)', borderRadius: 8, border: '2px solid #f0d488', textAlign: 'center', fontFamily: SERIF, fontWeight: 800, fontSize: 24, lineHeight: '44px', color: '#2a1f0a', opacity: clamp01(lid * 3 - 2)}}>SRP + Rust</div>
        {S.on('plate') ? <div style={{position: 'absolute', left: CASE.w / 2 - 120, top: 26, width: 240, height: 56, background: 'linear-gradient(180deg, #e8cf80, #b0904a)', borderRadius: 6, border: '2px solid #f0d488', textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 800, fontSize: 30, lineHeight: '56px', color: '#2a1f0a',
          transform: `scale(${0.6 + 0.4 * plate})`, opacity: Math.min(1, plate * 2)}}>zero-cost</div> : null}
      </div> : null}
    </>
  );
};

// ================================================================ S0803 Close: the bench lamp clicks off
export const S0803: React.FC = () => {
  const S = useS();
  const narrow = S.ease('close', 40);
  const title = S.sp('title', 0, {damping: 18, stiffness: 90});
  const off = S.f >= S.dur - 52 ? 1 : 0;
  const glint = off ? interpolate(S.f, [S.dur - 52, S.dur - 30, S.dur - 10], [0.2, 1, 0.3], CL) : 0.15;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: rgba('#000', 0.35 * narrow)}} />
      <Pool x={R1.x} y={560} r={lerp(520, 260, narrow)} o={(1 - off) * 1.6} />
      <Pool x={360} y={720} r={lerp(520, 240, narrow)} o={(1 - off) * 1.4} />
      <MCU x={120} y={600} s={0.5} lit={0.35} kernel={0} bar={0} />
      <Svg><Thermometer sc={R1} level={0} glint={glint} /></Svg>
      {off ? <div style={{position: 'absolute', inset: 0, background: rgba('#000', 0.45)}} /> : null}
      <div style={{position: 'absolute', left: 120, top: 300, opacity: Math.min(1, title * 1.5), transform: `translateY(${(1 - title) * 30}px)`}}>
        <div style={{fontFamily: FONT, fontSize: 80, fontWeight: 900, color: C.brass, letterSpacing: -1}}>{TITLE}</div>
      </div>
      {off ? <Svg><rect x={R1.x - 12} y={yOf(R1, 5.4)} width={6} height={yOf(R1, 0) - yOf(R1, 5.4)} rx={3} fill={rgba('#ffffff', 0.7 * glint)} /></Svg> : null}
    </>
  );
};
void BenchTop; void Lab;
