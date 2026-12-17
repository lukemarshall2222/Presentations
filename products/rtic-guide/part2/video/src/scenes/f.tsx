// Chapters 7 and 8: The smallest application; Close (S0701, S0801).
import React from 'react';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {C, FONT, MONO, useS, Svg, rgba} from '../kit';
import {H, SERIF, Fx, Illus, Lab, Note, M, Sheet, CodePanel, Console, BellBoard, boardW, boardH, room, clamp01, lerp} from '../motifs';
import {FurnishedHouse, H2} from './b';
import {V, L} from '../values';
import {TITLE} from '../script.mjs';

// ================================================================ S0701 Six hundred and four bytes: the board shrink-wrapped
const SZ = L.size.split('\n');
const BK = 1.4, BWd = boardW(1) * BK, BHt = boardH * BK;
const PK = {x: 1300, counter: 770};
const RULER = BWd * V.size.flashLimit / (V.size.text + V.size.data);   // the package is text + data bytes long on a 1 kB ruler
export const S0701: React.FC = () => {
  const S = useS();
  const lay = S.ease('lift', 36, 24);
  const wrap = S.ease('wrap', 30);
  const top = lerp(150, PK.counter - BHt, lay);
  const label = S.on('total') ? `${V.size.dec} (0x${V.size.hex})` : S.on('bss') ? `bss ${V.size.bss}` : S.on('data') ? `data ${V.size.data}` : S.on('text') ? `text ${V.size.text}` : '';
  const lab = S.sp('text');
  const rul = S.ease('kb', 20);
  return (
    <>
      <CodePanel x={80} y={140} w={880} s={21} code={L.smallest} o={S.lin('lift', 10)} />
      <Console x={80} y={650} w={880} s={21} cmd={SZ[0]} lines={SZ.slice(1).map(t => ({t}))} o={S.lin('text', 10)} />
      <Note x={80} y={810} at="wrap" w={880} s={30}>no dynamic allocation</Note>
      <Note x={80} y={870} at="kb" w={880} s={30}>under 1 kB of flash, vector table included</Note>
      {/* the shop counter */}
      <div style={{position: 'absolute', left: 1040, top: PK.counter, width: 840, height: 30, background: 'linear-gradient(180deg, #7d5835, #5d4128)', borderRadius: 4, opacity: S.lin('lift', 10)}} />
      <div style={{position: 'absolute', left: 1060, top: PK.counter + 30, width: 800, height: 140, background: 'linear-gradient(180deg, #4a321e, #3a2616)', opacity: S.lin('lift', 10)}} />
      <div style={{position: 'absolute', left: PK.x, top, width: BWd, height: BHt, transformOrigin: '50% 100%', transform: `perspective(1400px) rotateX(${58 * lay}deg)`, opacity: S.lin('lift', 10)}}>
        <Fx w={BWd} h={BHt} effects={wrap > 0 ? [shrinkwrap({amount: wrap, wrinkleDensity: 0.35, edgeTension: 0.6, seed: 4})] : []}>
          <svg width={BWd} height={BHt} style={{position: 'absolute', left: 0, top: 0}}>
            <BellBoard x={0} y={0} k={BK} id="s71" nameS={26} wins={[{name: 'init', tint: H.brass, tintP: 1, glow: 1}]} />
          </svg>
        </Fx>
      </div>
      {S.on('text') ? <div style={{position: 'absolute', left: PK.x + BWd - 60, top: PK.counter - 120 - (1 - lab) * 40, opacity: Math.min(1, lab * 1.5), transform: 'rotate(-8deg)',
        background: '#f4efe2', border: '2px solid #b0503c', borderRadius: 6, padding: '6px 16px', fontFamily: MONO, fontWeight: 800, fontSize: 28, color: '#7a1f18', boxShadow: '0 6px 14px rgba(0,0,0,0.5)', whiteSpace: 'nowrap'}}>{label}</div> : null}
      {rul > 0 ? <Svg>
        <g opacity={rul}>
          <rect x={PK.x} y={PK.counter + 60} width={RULER * rul} height={36} fill="#e8d9a8" stroke="#8a6a12" strokeWidth={2} />
          {Array.from({length: 11}, (_, i) => i / 10 <= rul ? <line key={i} x1={PK.x + RULER * i / 10} y1={PK.counter + 60} x2={PK.x + RULER * i / 10} y2={PK.counter + (i % 5 ? 74 : 82)} stroke="#5a4a20" strokeWidth={2} /> : null)}
          <line x1={PK.x} y1={PK.counter + 46} x2={PK.x + BWd} y2={PK.counter + 46} stroke={H.brassL} strokeWidth={3} />
        </g>
      </Svg> : null}
      <Lab x={PK.x + RULER - 40} y={PK.counter + 104} s={26} c="#e8d9a8" mono wt={800} o={S.lin('kb', 10, 16)}>1 kB</Lab>
      <Illus at="lift" />
    </>
  );
};

// ================================================================ S0801 The whole system, declared: the sheet closes into its book
const SH = {x: 90, y: 140, w: 1220, h: 800};
const g = (r: {x: number; y: number; w: number; h: number}) => ({x: H2.ox + r.x * H2.k, y: H2.oy + r.y * H2.k, w: r.w * H2.k, h: r.h * H2.k});
const UL: Record<string, {x: number; y: number; w: number}[]> = {
  one: [{x: SH.x + 20, y: SH.y + SH.h - 24, w: SH.w - 40}],
  init: [(() => { const r = g(room(2, 0)); return {x: r.x, y: r.y + r.h + 4, w: r.w}; })()],
  hw: [g(room(0, 0)), g(room(1, 0))].map(r => ({x: r.x, y: r.y + r.h + 4, w: r.w})),
  idle: [(() => { const r = g(room(3, 0, 3)); return {x: r.x + r.w / 2 - 60, y: r.y + r.h + 4, w: 120}; })()],
};
const RECAP = [
  {cue: 'one', t: <>one module</>},
  {cue: 'init', t: <><M>init</M>: interrupts off</>},
  {cue: 'hw', t: <>hardware tasks: by priority</>},
  {cue: 'idle', t: <><M>idle</M>: what's left, or sleep</>},
  {cue: 'mist', t: <>mistakes caught at build time</>},
];
const Drawing: React.FC = () => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
      <Sheet x={SH.x} y={SH.y} w={SH.w} h={SH.h} />
      <Svg>
        <FurnishedHouse id="s81" lit={{init: 1, hw: 1, sw: 1, idle: 1}} porter />
        {Object.entries(UL).map(([cue, ls]) => ls.map((l, i) => {
          const p = S.ease(cue, 16, i * 6);
          return p > 0 ? <line key={cue + i} x1={l.x} y1={l.y} x2={l.x + l.w * p} y2={l.y} stroke={H.brassL} strokeWidth={5} strokeLinecap="round" /> : null;
        }))}
        {/* the crumbled UART9 flake, a small greyed mark in the margin */}
        {S.on('mist') ? <g opacity={0.75 * S.lin('mist', 12)} transform={`translate(${SH.x + 40},${SH.y + 40}) rotate(-12)`}>
          <path d="M0,8 L18,0 L40,6 L62,2 L86,10 L92,30 L80,46 L52,42 L30,48 L8,40 L2,24 Z" fill="#8b8680" />
          <text x={46} y={30} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={16} fill="#3a3632">UART9</text>
        </g> : null}
      </Svg>
    </div>
  );
};
export const S0801: React.FC = () => {
  const S = useS();
  const F = S.at('fold');
  const fold = clamp01((S.f - F) / 24);
  const toBook = clamp01((S.f - F - 22) / 18);
  const settle = S.ease('fold', 30, 30);
  const listO = 1 - S.lin('fold', 10);
  const shift = 960 - (SH.x + SH.w / 2);
  const ang = -180 * fold;
  return (
    <>
      {toBook < 1 ? <div style={{position: 'absolute', inset: 0, opacity: (1 - toBook) * S.lin('house', 12), transform: `translateX(${shift * S.ease('fold', 16)}px)`}}>
        <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${1920 - (SH.x + SH.w / 2)}px 0 0)`}}><Drawing /></div>
        <div style={{position: 'absolute', inset: 0, transformOrigin: `${SH.x + SH.w / 2}px 50%`, transform: `perspective(2400px) rotateY(${ang}deg)`, clipPath: `inset(0 0 0 ${SH.x + SH.w / 2}px)`}}>
          {ang > -90 ? <Drawing /> : <div style={{position: 'absolute', left: SH.x + SH.w / 2, top: SH.y, width: SH.w / 2, height: SH.h, background: 'linear-gradient(135deg, #5a2e1c, #3a1c10)', borderRadius: 8}} />}
        </div>
      </div> : null}
      {toBook > 0 ? <div style={{position: 'absolute', left: 960 - SH.w / 4, top: SH.y, width: SH.w / 2, height: SH.h, opacity: toBook, transform: `scale(${lerp(1, 0.88, settle)})`, borderRadius: 10,
        background: 'radial-gradient(ellipse at 30% 20%, #6a3622, #3a1c10 70%)', border: '3px solid #2a140a', boxShadow: '0 30px 70px rgba(0,0,0,0.7)'}}>
        <div style={{position: 'absolute', inset: 22, border: `2px solid ${rgba(H.brass, 0.8)}`, borderRadius: 6}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 64, lineHeight: 1.05, color: H.brassL}}>{TITLE.replace(', ', ',\n').split('\n').map((l, i) => <div key={i}>{l}</div>)}</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 26, color: rgba(H.enamel, 0.75)}}>An RTIC application from the ground up</div>
        <div style={{position: 'absolute', left: SH.w / 4 - 90, top: 470, width: 180, height: 90, borderRadius: 8, background: `linear-gradient(180deg, ${H.brassL}, ${H.brass})`, border: '3px solid #7a5c22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 38, color: H.enamelInk}}>#[app]</div>
      </div> : null}
      {RECAP.map((r, i) => <div key={i} style={{opacity: listO}}><Note x={1350} y={220 + i * 120} at={r.cue} w={520} s={32}>{r.t}</Note></div>)}
      {!S.on('fold', 22) ? <Illus at="house" /> : null}
    </>
  );
};
void C; void Lab;
