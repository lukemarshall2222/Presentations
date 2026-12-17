// Chapters 7 and 8: Blinky, before and after; Close (S0701, S0702, S0703, S0704, S0801).
import React from 'react';
import {pageTurn} from '@remotion/effects/page-turn';
import {skew} from '@remotion/effects/skew';
import {C, FONT, MONO, In, H, rgba, useS, Ring, interpolate, CL} from '../kit';
import {P, Fx, Src, Type, CodePane, DiffBlock, CabinCase, lerp, clamp01} from '../terminal';
import type {Patch} from '../terminal';
import {V} from '../values';
import {CASE_CHIPS} from './a';

const L1 = V.listings.v1, L2 = V.listings.v2;
const ln = (L: string[], needle: string, from = 0) => L.findIndex((l, i) => i >= from && l.includes(needle)) + 1;
const B = V.blinky;

// ================================================================ S0701 Version one books the next one
/** An LED lamp: lit or dark. */
const Led: React.FC<{on: boolean; s?: number}> = ({on, s = 1}) => (
  <svg width={90 * s} height={130 * s} viewBox="0 0 90 130">
    {on ? <circle cx={45} cy={45} r={44} fill={rgba('#ff5b4a', 0.3)} /> : null}
    <path d="M20,70 L20,40 Q20,15 45,15 Q70,15 70,40 L70,70 Z" fill={on ? '#ff5b4a' : '#4a2420'} stroke={on ? '#ffc2b8' : '#6b3a33'} strokeWidth={3} />
    <rect x={14} y={70} width={62} height={12} rx={3} fill="#8a939c" />
    <line x1={32} y1={82} x2={32} y2={124} stroke="#b8c0c8" strokeWidth={5} /><line x1={58} y1={82} x2={58} y2={114} stroke="#b8c0c8" strokeWidth={5} />
  </svg>
);
const Ticket: React.FC<{punched?: boolean; label?: string}> = ({punched, label}) => (
  <div style={{position: 'relative', width: 84, height: 46, borderRadius: 6, background: '#f3e2b8', border: '2px solid #a68a4e', boxShadow: '0 6px 12px rgba(0,0,0,0.4)', fontFamily: FONT, fontSize: 14, fontWeight: 900, color: '#5a4216', display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: 1}}>
    RETURN
    {punched ? <div style={{position: 'absolute', right: 10, top: 14, width: 16, height: 16, borderRadius: 8, background: '#0d1117'}} /> : null}
    {label ? <div style={{position: 'absolute', left: -40, top: -36, width: 170, textAlign: 'center', fontFamily: MONO, fontSize: 18, color: C.gold, whiteSpace: 'nowrap'}}>{label}</div> : null}
  </div>
);
export const S0701: React.FC = () => {
  const S = useS();
  const AX = 1130, AW = 680, AY = 720;
  const tx = (t: number) => AX + (t / 4) * AW;
  const hl = [{at: 'mono', a: 2, b: 3}, {at: 'init', a: ln(L1, 'Systick::new'), b: ln(L1, 'Systick::new')}, {at: 'init', d: 50, a: ln(L1, 'set_high'), b: ln(L1, 'set_high')},
    {at: 'sched', a: ln(L1, 'spawn_after'), b: ln(L1, 'spawn_after')}, {at: 'last', a: ln(L1, 'spawn_after', 10), b: ln(L1, 'spawn_after', 10)}];
  const times = V.blinks.v1.map(b => b[0]);
  const STEP = 42;
  const k = S.on('last', 20) ? Math.min(3, Math.floor((S.f - S.at('last', 20)) / STEP) + 1) : 0; // blinks done
  const ledOn = !S.on('init', 50) ? false : k === 0 ? V.blinks.init_led === 'high' : V.blinks.v1[k - 1][1] === 'high';
  const fly = (start: number, to: number, fromX: number, fromY: number) => {
    const p = clamp01((S.f - start) / 26);
    return {x: lerp(fromX, tx(to) - 42, p), y: lerp(fromY, AY - 70, p) - Math.sin(p * Math.PI) * 80, p};
  };
  const t1 = fly(S.at('sched', 8), times[0], 980, 300 + ln(L1, 'spawn_after') * 27.5);
  return (
    <>
      <H at={0} color={P.v1}>Version one books the next one</H>
      <CodePane x={90} y={232} w={1010} s={18.5} lines={L1} title="blinky, version 1" tag="excerpt" edge={P.v1} hl={hl} />
      <In at="v1" d={10} x={AX - 40} y={230} w={760} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
          <Led on={ledOn} s={1.3} />
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>LED</div>
        </div>
      </In>
      <In at="v1" d={10} x={0} y={0} w={1920} h={1080} from="fade">
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <line x1={AX} y1={AY} x2={AX + AW} y2={AY} stroke={C.dim} strokeWidth={4} />
          {[0, 1, 2, 3, 4].map(t => <g key={t}><line x1={tx(t)} y1={AY - 10} x2={tx(t)} y2={AY + 10} stroke={C.dim} strokeWidth={3} /><text x={tx(t)} y={AY + 42} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{t} s</text></g>)}
        </svg>
      </In>
      {S.on('sched', 8) ? <div style={{position: 'absolute', left: t1.x, top: t1.y}}><Ticket punched={k >= 1} label={t1.p >= 1 && k === 0 ? `${B.ticks} ticks = ${B.ticks / B.hz} s` : undefined} /></div> : null}
      {[1, 2, 3].map(j => {
        if (k < j) return null;
        const start = S.at('last', 20) + (j - 1) * STEP;
        const f = fly(start, times[j], tx(times[j - 1]) - 42, AY - 70);
        return <div key={j} style={{position: 'absolute', left: f.x, top: f.y}}><Ticket punched={k > j} /></div>;
      })}
      <In at="mono" d={20} x={AX} y={800} w={700} from="fade">
        <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{B.ticks} ticks ÷ {B.hz} Hz = {B.ticks / B.hz} s</div>
      </In>
      {k >= 3 ? <div style={{position: 'absolute', left: AX, top: 860, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>blinks at <span style={{fontFamily: MONO, color: P.v1}}>{times.slice(0, 3).map(t => `${t} s`).join(', ')}</span></div> : null}
      <Src at="v1" d={20}>Migrating: a complete example, blinky v1</Src>
    </>
  );
};

// ================================================================ S0702 Version two waits instead
const PW = 880, PH = 720, PX = 960, PY = 220;
export const S0702: React.FC = () => {
  const S = useS();
  const q = S.on('turn') ? interpolate(S.f, [S.at('turn', 4), S.at('turn', 52)], [0, 1], {...CL, easing: (x: number) => x * x * (3 - 2 * x)}) : 0;
  const turning = q > 0 && q < 1;
  const turnFx = [pageTurn({foldPosition: [lerp(1.02, -0.2, q), 0.5], foldDirection: 270, foldRadius: 140, render: 'both', backPageOpacity: 0.1, paperColor: '#efe6d2'})];
  const hl = [
    {at: 'mac', a: 1, b: 2, c: P.v2}, {at: 'ret', a: ln(L2, 'fn init'), b: ln(L2, 'fn init'), c: P.v2}, {at: 'start', a: ln(L2, 'Mono::start'), b: ln(L2, 'Mono::start'), c: P.v2},
    {at: 'spawn', a: ln(L2, 'blink::spawn'), b: ln(L2, 'blink::spawn'), c: P.v2}, {at: 'async', a: ln(L2, 'async fn'), b: L2.length, c: P.v2},
    {at: 'delay', a: ln(L2, 'Mono::delay'), b: ln(L2, 'Mono::delay'), c: P.v2},
  ];
  const loopA = ln(L2, 'loop {'), loopB = L2.length - 1;
  const LH = 15 * 1.45;
  const bracket = S.ease('async', 20, 10);
  const page = (lines: string[], edge: string, title: string, h?: any[]) => (
    <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, background: 'linear-gradient(90deg, #e3d8c0, #efe6d2 6%)', borderRadius: '0 14px 14px 0'}}>
      <div style={{position: 'absolute', left: 40, top: 26, fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 28, color: '#6b5c44'}}>{title}</div>
      <CodePane x={20} y={80} w={PW - 40} s={15} lines={lines} edge={edge} hl={h} title={title === 'v1' ? 'blinky, version 1' : 'blinky, version 2'} tag="excerpt" />
    </div>
  );
  return (
    <>
      <H at={0} color={P.v2}>Version two waits instead</H>
      {/* the journal: left page, spine, right page */}
      <div style={{position: 'absolute', left: PX - PW, top: PY, width: PW, height: PH, background: 'linear-gradient(270deg, #e3d8c0, #efe6d2 6%)', borderRadius: '14px 0 0 14px', boxShadow: '0 30px 70px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', left: 60, top: 60, fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 44, color: '#5a4c36', lineHeight: 1.4}}>Blinky<br /><span style={{fontSize: 34}}>v1 → v2</span></div>
        <div style={{position: 'absolute', left: 60, top: 260, width: 700, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: '#5a4c36', lineHeight: 1.6}}>
          {S.on('ret') ? <div><span style={{fontFamily: MONO, fontWeight: 800}}>(Shared, Local)</span></div> : null}
          {S.on('spawn') ? <div>spawn once</div> : null}
          {S.on('delay') ? <div>delay at the end of the loop</div> : null}
        </div>
      </div>
      <div style={{position: 'absolute', left: PX - 8, top: PY, width: 16, height: PH, background: 'linear-gradient(90deg, #b8a988, #8f8064, #b8a988)'}} />
      <div style={{position: 'absolute', left: PX + PW - 120, top: PY - 10, width: 30, height: PH + 70, background: P.v1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 94%, 0 100%)'}} />
      <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, boxShadow: '0 30px 70px rgba(0,0,0,0.6)', borderRadius: '0 14px 14px 0'}}>
        {page(L2, P.v2, 'v2', hl)}
        {S.on('async', 10) ? <div style={{position: 'absolute', left: PW - 70, top: 80 + 15 * 0.36 * 2 + 15 * 0.74 * 1.3 + 15 * 0.5 + (loopA - 1) * LH + 2, width: 22, height: (loopB - loopA + 1) * LH * bracket, borderRight: `5px solid ${P.v2}`, borderTop: `5px solid ${P.v2}`, borderBottom: `5px solid ${P.v2}`, borderRadius: '0 10px 10px 0'}} /> : null}
      </div>
      {!S.on('turn', 4) || turning ? <Fx x={PX} y={PY} w={PW} h={PH} effects={turning ? turnFx : []}>{page(L1, P.v1, 'v1')}</Fx> : null}
      <Src at="turn" d={20}>Migrating: a complete example, blinky v2</Src>
    </>
  );
};

// ================================================================ S0703 When is the first blink? (pause)
export const S0703: React.FC = () => {
  const S = useS();
  const ans = S.on('ans');
  const flip = S.ease('ans', 12, 4);
  const axes = S.ease('axes', 20);
  const AX = 420, AW = 1000;
  const tx = (t: number) => AX + (t / 4) * AW;
  const play = S.on('axes') ? interpolate(S.f, [S.at('axes', 20), S.at('axes', 140)], [-0.2, 3.4], CL) : -1;
  const level = (bl: [number, string][]) => { const done = bl.filter(b => b[0] <= play); return done.length ? done[done.length - 1][1] === 'high' : V.blinks.init_led === 'high'; };
  const loopA = ln(L2, 'async fn');
  return (
    <>
      <H at={0} color={P.v2}>When is the first blink?</H>
      <In at="q" x={300} y={236} w={1100} from="up">
        <div style={{borderRadius: 14, background: '#0b0f14', border: '4px solid #2b3440', padding: '18px 30px', fontFamily: MONO, fontSize: 40, fontWeight: 800, color: '#f6d36b', lineHeight: 1.6, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
          <div style={{display: 'flex', justifyContent: 'space-between'}}><span><span style={{color: P.v1}}>v1</span> first blink</span><span>{V.blinks.v1[0][0]} s</span></div>
          <div style={{display: 'flex', justifyContent: 'space-between'}}><span><span style={{color: P.v2}}>v2</span> first blink</span>
            <span style={{display: 'inline-block', minWidth: 80, textAlign: 'right', transform: `scaleY(${flip < 0.5 ? 1 - flip * 2 : flip * 2 - 1})`}}>{flip < 0.5 ? '?' : `${V.blinks.v2[0][0]} s`}</span></div>
        </div>
      </In>
      <Ring x={1660} y={360} r={66} />
      {!S.on('axes') ? <CodePane x={300} y={500} w={1100} s={20} lines={L2.slice(loopA - 1)} title="version 2, the task" tag="excerpt" edge={P.v2} o={1 - S.lin('axes', 10)} /> : null}
      {S.on('axes') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: axes}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {([['v1', V.blinks.v1, 590, P.v1], ['v2', V.blinks.v2, 760, P.v2]] as const).map(([n, bl, y, c]) => <g key={n}>
            <line x1={AX} y1={y} x2={AX + AW} y2={y} stroke={C.dim} strokeWidth={4} />
            {[0, 1, 2, 3, 4].map(t => <g key={t}><line x1={tx(t)} y1={y - 8} x2={tx(t)} y2={y + 8} stroke={C.dim} strokeWidth={3} /><text x={tx(t)} y={y + 38} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{t} s</text></g>)}
            {bl.slice(0, 3).map(([t]) => <circle key={t} cx={tx(t)} cy={y - 26} r={13} fill={c} opacity={play >= t ? 1 : 0.35} />)}
            <text x={AX - 40} y={y + 8} textAnchor="end" fill={c} fontFamily={MONO} fontWeight={800} fontSize={30}>{n}</text>
          </g>)}
          {V.blinks.v1.slice(0, 3).map(([t], i) => <g key={i} opacity={S.lin('axes', 12, 30 + i * 8)}>
            <line x1={tx(t)} y1={616} x2={tx(V.blinks.v2[i][0]) + 12} y2={724} stroke={C.gold} strokeWidth={3} />
            <polygon points={`${tx(V.blinks.v2[i][0])},${730} ${tx(V.blinks.v2[i][0]) + 4},${714} ${tx(V.blinks.v2[i][0]) + 18},${722}`} fill={C.gold} />
          </g>)}
          {play >= 0 ? <line x1={tx(play)} y1={540} x2={tx(play)} y2={800} stroke={rgba('#ffffff', 0.35)} strokeWidth={2} strokeDasharray="6 6" /> : null}
        </svg>
        <div style={{position: 'absolute', left: AX + AW + 60, top: 540}}><Led on={level(V.blinks.v1)} s={0.8} /></div>
        <div style={{position: 'absolute', left: AX + AW + 60, top: 706}}><Led on={level(V.blinks.v2)} s={0.8} /></div>
      </div> : null}
      {ans ? <div style={{position: 'absolute', left: 300, top: 870, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.text}}>
        <Type at="ans" d={16} cps={40} text={`v1: ${V.blinks.v1.slice(0, 3).map(b => b[0]).join(', ')} s · v2: ${V.blinks.v2.slice(0, 3).map(b => b[0]).join(', ')} s`} />
      </div> : null}
    </>
  );
};

// ================================================================ S0704 Two diffs
const PUB = V.published_diff.lines, MK = V.published_diff.marks;
const HALF = Math.ceil(PUB.length / 2);
const DS = 13, DLH = 1.32, ROW = DS * DLH;
export const S0704: React.FC = () => {
  const S = useS();
  const ms = ['m1', 'm2', 'm3', 'm4'];
  const calc = S.ease('calc', 40, 4);
  const off = 1 + ms.reduce((a, m) => a + 0.1 * S.ease(m, 20), 0);
  const sx = lerp(7 * off, 0, calc), sy = lerp(-3 * off, 0, calc);
  const W = 1560, Hh = HALF * ROW + 70;
  const ring = (i: number, k: string, w = 640) => {
    const sh = i < HALF ? 0 : 1, row = i % HALF;
    return S.on(k) ? <div key={`${k}${i}`} style={{position: 'absolute', left: 14 + sh * (W / 2) - 6, top: 54 + row * ROW - 5, width: w, height: ROW + 10, borderRadius: 20, border: `3px solid ${C.red}`, opacity: S.lin(k, 8)}} /> : null;
  };
  const brace = MK.brace_after, bsh = brace < HALF ? 0 : 1;
  const delayRow = MK.delay % HALF, dsh = MK.delay < HALF ? 0 : 1;
  return (
    <>
      <H at={0} color={P.v2}>Two diffs</H>
      <div style={{position: 'absolute', left: 120, top: 220, opacity: 1 - 0.7 * calc, transform: `scale(${lerp(1, 0.62, calc)}) translateX(${-calc * 80}px)`, transformOrigin: '0 0'}}>
        <Fx x={-80} y={-110} w={W + 260} h={Hh + 240} effects={S.on('wall') && calc < 1 ? [skew({x: sx, y: sy, origin: [0, 0]})] : []}>
          <div style={{position: 'absolute', left: 80, top: 110, width: W, height: Hh, background: 'transparent'}}>
            {[0, 1].map(sh => <div key={sh} style={{position: 'absolute', left: sh * (W / 2), top: 0, width: W / 2 - 14, height: Hh, background: '#f7f3ea', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', borderRadius: 3, overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 40, background: '#ebe4d4', fontFamily: FONT, fontSize: 18, fontWeight: 700, fontStyle: 'italic', color: '#6b5c44', padding: '9px 14px', boxSizing: 'border-box'}}>{sh === 0 ? 'published, "may not be 100% accurate"' : 'published diff, continued'}</div>
              <div style={{position: 'absolute', left: 0, top: 50, width: '100%'}}><DiffBlock lines={PUB.slice(sh * HALF, (sh + 1) * HALF)} s={DS} lh={DLH} /></div>
              {[60, W / 2 - 110].map(x => <div key={x} style={{position: 'absolute', left: x, top: -6, width: 80, height: 26, background: 'rgba(230,220,170,0.75)', transform: 'rotate(-4deg)'}} />)}
            </div>)}
            {ring(MK.systick, 'm1', 380)}
            {ring(MK.token, 'm1', 620)}
            {ring(MK.monotonics, 'm2', 640)}
            {ring(MK.delay, 'm3', 470)}
            {S.on('m3') ? <div style={{position: 'absolute', left: dsh * (W / 2) + 520, top: 50 + delayRow * ROW - 34, fontFamily: MONO, fontSize: 18, fontWeight: 800, color: C.red, background: '#fff', border: `2px solid ${C.red}`, borderRadius: 6, padding: '2px 8px', opacity: S.lin('m3', 10, 8)}}>{V.blinks.published.slice(0, 3).map(b => b[0]).join(', ')} s</div> : null}
            {S.on('m4') ? <div style={{position: 'absolute', left: bsh * (W / 2) + 20, top: 50 + ((brace % HALF) + 1) * ROW - 12, fontFamily: FONT, fontSize: 28, fontWeight: 900, color: C.red, opacity: S.lin('m4', 8)}}>‸ <span style={{fontFamily: MONO, fontSize: 16, whiteSpace: 'pre'}}>{'-        }'}</span></div> : null}
          </div>
        </Fx>
      </div>
      {S.on('calc') ? <div style={{position: 'absolute', left: lerp(1940, 1000, calc), top: 214, width: 820, background: '#f7f3ea', borderRadius: 4, boxShadow: '0 16px 40px rgba(0,0,0,0.6)', paddingBottom: 10}}>
        <div style={{height: 40, background: '#e4eadf', fontFamily: FONT, fontSize: 19, fontWeight: 800, color: '#3d5a2f', padding: '8px 16px', boxSizing: 'border-box'}}>computed from the two listings</div>
        <div style={{padding: '8px 0'}}>
          <DiffBlock lines={V.diff.removed} kind="rem" s={13} lh={1.3} />
          <div style={{height: 8}} />
          <DiffBlock lines={V.diff.added} kind="add" s={13} lh={1.3} />
        </div>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 900, color: P.ink, padding: '4px 16px'}}>
          <span style={{color: '#b8424f'}}>{V.diff.n_removed} removed</span> · <span style={{color: '#4f8a2f'}}>{V.diff.n_added} added</span>
        </div>
      </div> : null}
      <Src at="wall" d={20}>Migrating: a diff between the two projects (as published), and the diff computed for this video</Src>
    </>
  );
};

// ================================================================ S0801 The same case
const PATCHES: {icon: Patch['icon']; label: string; cue: string; recap: string}[] = [
  {icon: 'lamp', label: 'masking', cue: 'p1', recap: 'no BASEPRI: switch sources off, same result'},
  {icon: 'head', label: 'RISC-V', cue: 'p2', recap: 'RISC-V: a backend picks the method'},
  {icon: 'card', label: 'generated code', cue: 'p3', recap: 'the generated code is there to read'},
  {icon: 'loop', label: 'v2: await', cue: 'p4', recap: 'v2: time is awaited, not scheduled'},
];
export const S0801: React.FC = () => {
  const S = useS();
  const patches = PATCHES.map(p => ({icon: p.icon, label: p.label, p: S.ease(p.cue, 16, 10)}));
  const lid = S.ease('p4', 26, 70);
  const up = S.ease('p4', 24, 100);
  const title = S.on('p4', 120) ? S.ease('p4', 24, 120) : 0;
  return (
    <>
      <div style={{position: 'absolute', left: 100, top: 250, width: 680}}>
        {PATCHES.map((p, i) => S.on(p.cue) ? <div key={i} style={{opacity: S.lin(p.cue, 12), fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, marginBottom: 34, borderLeft: `6px solid ${[P.rv, P.rv, C.blue, P.v2][i]}`, paddingLeft: 20, lineHeight: 1.3}}>{p.recap}</div> : null)}
      </div>
      <CabinCase x={1000} y={260 + 40 * up} s={0.95} lid={lid} upright={up} patches={patches} chips={CASE_CHIPS} ceil={V.figure.ceiling_R} />
      {title > 0 ? <div style={{position: 'absolute', left: 0, top: 80, width: 1920, textAlign: 'center', opacity: title, transform: `translateY(${(1 - title) * 20}px)`}}>
        <div style={{fontFamily: FONT, fontSize: 78, fontWeight: 900, color: C.text, letterSpacing: -0.5}}>Other Chips, Other Versions</div>
      </div> : null}
      <In at="case" x={100} y={130} w={900} from="left">
        <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text, opacity: 1 - title}}>The same case</div>
      </In>
    </>
  );
};
