// Chapters 0 and 1: Cold open; Setting up (S0001, S0002, S0101, S0102, S0103).
import React from 'react';
import {getLength, getPointAtLength} from '@remotion/paths';
import {lightLeak} from '@remotion/effects/light-leak';
import {C, FONT, MONO, useS, Svg, rgba} from '../kit';
import {H, SERIF, HAND, Fx, Illus, Lab, Note, M, Sheet, HouseView, HG, room, wirePts, Console, clamp01, lerp} from '../motifs';
import {V} from '../values';
import {TITLE} from '../script.mjs';

// ================================================================ S0001 The whole house on one page
const H1 = {ox: 222, oy: 352, k: 0.95};
const JOBS = [
  {cue: 'serial', f: 0, slot: 0, label: 'serial port'},
  {cue: 'timer', f: 0, slot: 2, label: 'timer'},
  {cue: 'blink', f: 1, slot: 1, label: 'blink'},
  {cue: 'bg', f: 3, slot: 1, label: 'background'},
];
const ColdHouse: React.FC<{glow?: boolean}> = ({glow = true}) => {
  const S = useS();
  const draw = S.ease('house', 70);
  const rooms = JOBS.map((j, i) => ({f: j.f, slot: j.slot, label: j.label, draw: S.ease(j.cue, 16), labelO: S.lin(j.cue, 14, 6), s: 26,
    lit: glow ? S.ease('dawn', 14, 26 + i * 12) : 0, c: '#ffd98a'}));
  const wires = JOBS.slice(0, 3).map((j, i) => ({pts: wirePts(j.f, j.slot, i, i), p: S.ease('wires', 30, i * 6)}));
  return (
    <Svg>
      <HouseView ox={H1.ox} oy={H1.oy} k={H1.k} draw={draw} id="s01" rooms={rooms} wires={wires}
        board={{wins: [0, 1, 2].map(i => ({name: '', hideName: true, flag: 0})), o: S.lin('wires', 12)}} />
    </Svg>
  );
};
export const S0001: React.FC = () => {
  const S = useS();
  const leak = S.ease('dawn', 50);
  const plate = S.sp('dawn', 24);
  const title = S.sp('dawn', 46);
  return (
    <>
      <Sheet x={200} y={140} w={1040} h={800} o={S.lin('house', 10)} />
      <ColdHouse />
      {/* dawn: lightLeak on a copy layer at about 35% opacity, behind a soft elliptical mask from the upper left */}
      {S.on('dawn') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 0.35 * leak,
          WebkitMaskImage: 'radial-gradient(ellipse 900px 620px at 380px 260px, black 30%, transparent 75%)', maskImage: 'radial-gradient(ellipse 900px 620px at 380px 260px, black 30%, transparent 75%)'}}>
          <Fx x={200} y={140} w={1040} h={800} effects={[lightLeak({seed: 7, progress: 0.5 * leak, hueShift: 0})]}>
            <div style={{position: 'absolute', left: -200, top: -140, width: 1920, height: 1080}}>
              <Sheet x={200} y={140} w={1040} h={800} />
              <ColdHouse glow={false} />
            </div>
          </Fx>
        </div>
      ) : null}
      {S.on('dawn', 24) ? <div style={{position: 'absolute', left: 1080, top: 120 + (1 - plate) * 60, opacity: Math.min(1, plate * 1.5), transform: `rotate(${(1 - plate) * 8}deg)`,
        fontFamily: MONO, fontSize: 26, fontWeight: 700, color: H.enamelInk, background: `linear-gradient(180deg, ${H.brassL}, ${H.brass})`, borderRadius: 5, padding: '4px 16px', boxShadow: '0 6px 14px rgba(0,0,0,0.5)'}}>#[app]</div> : null}
      {S.on('dawn', 46) ? <div style={{position: 'absolute', left: 1310, top: 360, width: 580, opacity: Math.min(1, title * 1.4), transform: `translateY(${(1 - title) * 30}px)`}}>
        <div style={{fontFamily: SERIF, fontSize: 84, fontWeight: 700, color: H.enamel, lineHeight: 1.02}}>{TITLE.replace(', ', ',\n').split('\n').map((l, i) => <div key={i}>{l}</div>)}</div>
        <div style={{height: 4, width: 180, background: H.brass, margin: '26px 0 20px', borderRadius: 2}} />
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim}}>An RTIC application from the ground up</div>
      </div> : null}
      <Illus at="house" />
    </>
  );
};

// ================================================================ S0002 What we'll build: door plates down a corridor
const PLATES = ['set up', 'the app attribute', 'a first program', 'init', 'idle and hardware tasks', 'the smallest app'];
const DOOR = {w: 200, h: 400, gap: 70, y: 380};
const doorX = (i: number) => (1920 - (6 * DOOR.w + 5 * DOOR.gap)) / 2 + i * (DOOR.w + DOOR.gap);
export const S0002: React.FC = () => {
  const S = useS();
  const cam = S.ease('corridor', 40);
  const ajar = S.ease('p6', 24, 40);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - cam) * 260}px) scale(${lerp(1.35, 1, cam)})`, transformOrigin: '50% 55%', opacity: S.lin('corridor', 10)}}>
        <Sheet x={60} y={200} w={1800} h={700} r={4} />
        {/* wainscot and floor */}
        <div style={{position: 'absolute', left: 60, top: 640, width: 1800, height: 6, background: rgba(H.brass, 0.4)}} />
        <div style={{position: 'absolute', left: 60, top: DOOR.y + DOOR.h, width: 1800, height: 120, background: `repeating-linear-gradient(90deg, #2c2118 0 120px, #261c14 120px 240px)`, borderTop: `3px solid ${H.inkDim}`}} />
        {PLATES.map((t, i) => {
          const cue = `p${i + 1}`;
          const sweep = S.lin(cue, 16);
          const lit = S.on(cue);
          const leaf = i === 0 ? ajar : 0;
          return (
            <div key={i} style={{position: 'absolute', left: doorX(i), top: DOOR.y, width: DOOR.w, height: DOOR.h}}>
              <div style={{position: 'absolute', inset: -10, border: `8px solid #3a2a1c`, borderBottom: 'none', borderRadius: '6px 6px 0 0'}} />
              <div style={{position: 'absolute', inset: 0, background: '#0b0806'}} />
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #5a3a24, #4a2f1d)', border: '2px solid #2a1a10', transformOrigin: '0 50%', transform: `perspective(900px) rotateY(${-34 * leaf}deg)`, boxShadow: leaf ? '8px 0 18px rgba(0,0,0,0.6)' : undefined}}>
                <div style={{position: 'absolute', left: 22, top: 130, width: 156, height: 100, border: '2px solid #2f1e12', borderRadius: 4}} />
                <div style={{position: 'absolute', left: 22, top: 250, width: 156, height: 120, border: '2px solid #2f1e12', borderRadius: 4}} />
                <div style={{position: 'absolute', right: 20, top: 220, width: 14, height: 14, borderRadius: 7, background: H.brass}} />
                {/* the brass plate: dull until its part is named, then polished by one sweep of light */}
                <div style={{position: 'absolute', left: 10, top: 34, width: 180, height: 74, borderRadius: 6, overflow: 'hidden',
                  background: lit ? `linear-gradient(180deg, ${H.brassL}, ${H.brass})` : 'linear-gradient(180deg, #6e5c3a, #57482d)', border: '2px solid #3a2a12', boxShadow: '0 3px 8px rgba(0,0,0,0.5)'}}>
                  {lit && sweep < 1 ? <div style={{position: 'absolute', top: -20, bottom: -20, width: 60, left: lerp(-80, 220, sweep), transform: 'skewX(-20deg)', background: 'linear-gradient(90deg, transparent, rgba(255,255,240,0.95), transparent)'}} /> : null}
                  <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 8px', fontFamily: SERIF, fontWeight: 700, fontSize: t.length > 16 ? 22 : 26, lineHeight: 1.05, color: H.enamelInk, opacity: lit ? clamp01(sweep * 1.6 - 0.3) : 0}}>{t}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <Illus at="corridor" />
    </>
  );
};

// ================================================================ S0101 Start from a template: a pattern-book plate traced
const BOOK = {x: 300, y: 170, w: 1320, h: 720};
const PG = {x: BOOK.x + BOOK.w / 2 + 30, y: BOOK.y + 40, w: BOOK.w / 2 - 70, h: BOOK.h - 80};   // right page
// the plate: a small house with a cellar, in page coordinates (traced in one continuous pass)
const HX = PG.x + 60, HY = PG.y + 180, HW = 270;
const OUTLINE_D = `M${HX},${HY + 330} L${HX},${HY + 120} L${HX + HW / 2},${HY} L${HX + HW},${HY + 120} L${HX + HW},${HY + 330} Z M${HX},${HY + 250} L${HX + HW},${HY + 250}`;
const OUT_LEN = getLength(OUTLINE_D);
export const S0101: React.FC = () => {
  const S = useS();
  const tr = S.ease('book', 26, 10);
  const pen = S.lin('book', 90, 30);
  const pt = getPointAtLength(OUTLINE_D, Math.max(0.01, OUT_LEN * pen));
  const rtt = S.ease('rtt', 24);
  const flip = S.ease('flip', 18);
  const tab = S.sp('caution');
  const scroll = (S.f - S.at('rtt')) / 30;
  return (
    <>
      {/* the open pattern book */}
      <div style={{position: 'absolute', left: BOOK.x - 20, top: BOOK.y - 16, width: BOOK.w + 40, height: BOOK.h + 32, borderRadius: 14, background: '#3b2416', boxShadow: '0 30px 70px rgba(0,0,0,0.6)', opacity: S.lin('book', 10)}} />
      {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: BOOK.x + i * BOOK.w / 2, top: BOOK.y, width: BOOK.w / 2, height: BOOK.h, background: i ? 'linear-gradient(90deg, #d9ccae, #e8dec6 12%)' : 'linear-gradient(270deg, #d9ccae, #e8dec6 12%)', opacity: S.lin('book', 10)}} />)}
      <Lab x={BOOK.x + 60} y={BOOK.y + 100} s={40} c="#2a1f18" mono wt={700} o={S.lin('book', 10)}>defmt-app-template</Lab>
      {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <div key={i} style={{position: 'absolute', left: BOOK.x + 60, top: BOOK.y + 200 + i * 52, width: 460 - (i % 3) * 70, height: 3, background: rgba('#6b5a44', 0.35), opacity: S.lin('book', 10)}} />)}
      <Svg>
        {/* the printed plate underneath */}
        <path d={OUTLINE_D} fill="none" stroke="#5a4a36" strokeWidth={3} opacity={S.lin('book', 10)} />
        <rect x={PG.x + 10} y={PG.y + 10} width={PG.w - 20} height={PG.h - 20} fill="none" stroke="#7a6a52" strokeWidth={1.5} opacity={S.lin('book', 10)} />
      </Svg>
      {/* tracing paper slides over the plate */}
      <div style={{position: 'absolute', left: PG.x - 10 + (1 - tr) * 700, top: PG.y - 10, width: PG.w + 20, height: PG.h + 20, background: 'rgba(250,250,244,0.55)', border: '1px solid rgba(255,255,255,0.7)', boxShadow: '0 6px 18px rgba(0,0,0,0.25)', opacity: tr > 0 ? 1 : 0}} />
      <Svg>
        {pen > 0 ? <path d={OUTLINE_D} fill="none" stroke="#3a3a46" strokeWidth={3.5} strokeDasharray={`${OUT_LEN} ${OUT_LEN}`} strokeDashoffset={OUT_LEN * (1 - pen)} strokeLinecap="round" /> : null}
        {/* feature 1: a wire to a laptop, log lines scrolling up its screen */}
        {rtt > 0 ? <g opacity={rtt}>
          <path d={`M${HX + HW},${HY + 200} C${HX + 320},${HY + 200} ${HX + 320},${HY + 300} ${HX + 340},${HY + 300}`} fill="none" stroke="#3a3a46" strokeWidth={2.5} strokeDasharray="300 300" strokeDashoffset={300 * (1 - rtt)} />
          <rect x={HX + 340} y={HY + 230} width={130} height={86} rx={6} fill="none" stroke="#3a3a46" strokeWidth={3} />
          <path d={`M${HX + 325},${HY + 322} L${HX + 485},${HY + 322}`} stroke="#3a3a46" strokeWidth={4} />
          <clipPath id="lap"><rect x={HX + 348} y={HY + 238} width={114} height={70} /></clipPath>
          <g clipPath="url(#lap)">{[0, 1, 2, 3, 4, 5].map(i => { const y = HY + 300 - (((i * 0.33 + scroll) % 2) * 50); return <rect key={i} x={HX + 356} y={y} width={60 + (i % 3) * 18} height={6} rx={3} fill="#3a3a46" opacity={0.7} />; })}</g>
        </g> : null}
        {/* feature 2: the cellar wall drawn double-thick */}
        {flip > 0 ? <path d={`M${HX},${HY + 250} L${HX},${HY + 330} L${HX + HW},${HY + 330} L${HX + HW},${HY + 250}`} fill="none" stroke="#3a3a46" strokeWidth={4 + 10 * flip} strokeLinejoin="round" /> : null}
        {pen > 0 && pen < 1 ? <g transform={`translate(${pt.x},${pt.y}) rotate(-35)`}><rect x={-6} y={-110} width={12} height={100} fill="#d9a441" /><path d="M-6,-10 L6,-10 L0,6 Z" fill="#3a3a46" /></g> : null}
      </Svg>
      <Lab x={HX + 300} y={HY + 340} s={24} c="#2c3a5a" hand wt={700} o={rtt}>RTT logging with defmt</Lab>
      <Lab x={HX} y={HY + 400} s={28} c="#2c3a5a" hand wt={700} o={flip}>stack overflow protection: flip-link</Lab>
      {S.on('caution') ? <div style={{position: 'absolute', left: PG.x + PG.w - 250, top: PG.y + 30 - (1 - tab) * 40, width: 300, transform: `rotate(${4 - 4 * tab}deg)`, opacity: Math.min(1, tab * 1.5),
        background: H.flag, color: '#fff7ee', fontFamily: FONT, fontSize: 22, fontWeight: 700, padding: '10px 14px', borderRadius: 4, boxShadow: '0 6px 14px rgba(0,0,0,0.45)'}}>ARMv6-M, ARMv8-M-base: check hardware limits</div> : null}
      <Illus at="book" />
    </>
  );
};

// ================================================================ S0102 No board needed: a board built from light in the terminal
const PLAIN = V.commands.plain_locals, VERB = V.commands.locals;
const INS = ' --verbose';
const CUT = VERB.indexOf(INS);
const WG = '#7ee787';
export const S0102: React.FC = () => {
  const S = useS();
  const typed = S.lin('term', 40, 10);
  const ins = S.lin('verbose', 14, 8);
  const cmd = S.on('verbose') ? PLAIN.slice(0, CUT) + INS.slice(0, Math.round(INS.length * ins)) + PLAIN.slice(CUT) : PLAIN.slice(0, Math.round(PLAIN.length * typed));
  const b = (k: number, dur = 14) => S.ease('board', dur, k);
  const flash = S.on('pass') ? Math.max(0, 1 - Math.abs(S.f - S.at('pass') - 8) / 8) : 0;
  const caret = Math.floor(S.f / 15) % 2 === 0;
  return (
    <>
      <div style={{position: 'absolute', left: 120, top: 170, width: 1120, height: 700, opacity: S.lin('term', 10)}}>
        <Console x={0} y={0} w={1120} h={700} s={26} cmd={cmd + (caret && !S.on('pass') ? '▌' : '')} lines={[{t: V.allOk, at: 'pass'}]} />
      </div>
      <Svg>
        <g opacity={S.lin('board', 8)} style={{filter: flash ? `drop-shadow(0 0 ${16 * flash}px ${WG})` : undefined}}>
          <rect x={300} y={400} width={760} height={380} rx={14} fill="none" stroke={WG} strokeWidth={2 + flash * 3} strokeDasharray="2300 2300" strokeDashoffset={2300 * (1 - b(0, 26))} />
          <rect x={560} y={490} width={220} height={200} rx={6} fill="none" stroke={WG} strokeWidth={2 + flash * 3} strokeDasharray="900 900" strokeDashoffset={900 * (1 - b(20))} />
          {b(20) > 0.8 ? <text x={670} y={600} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={WG}>Cortex-M3</text> : null}
          {Array.from({length: 16}, (_, i) => <line key={i} x1={340 + i * 45} y1={760} x2={340 + i * 45} y2={730} stroke={WG} strokeWidth={4} opacity={b(34 + i * 1.5, 6)} />)}
          {Array.from({length: 7}, (_, i) => <line key={i} x1={560 + i * 32} y1={490} x2={560 + i * 32} y2={470} stroke={WG} strokeWidth={3} opacity={b(28, 8)} />)}
        </g>
        {/* a real board, not needed */}
        <g opacity={S.lin('board', 12, 30)}>
          <rect x={1340} y={420} width={420} height={240} rx={18} fill="#2b4a33" stroke="#1d3324" strokeWidth={4} />
          <rect x={1490} y={480} width={120} height={120} rx={8} fill="#161b22" />
          {Array.from({length: 10}, (_, i) => <rect key={i} x={1370 + i * 38} y={630} width={18} height={18} fill="#c9a24a" />)}
          <line x1={1320} y1={680} x2={1780} y2={400} stroke={C.red} strokeWidth={8} strokeLinecap="round" strokeDasharray="560 560" strokeDashoffset={560 * (1 - S.ease('board', 14, 44))} />
        </g>
      </Svg>
      <Lab x={680} y={800} s={26} c={WG} mono center w={0} o={S.lin('board', 10, 40)} style={{width: 760, left: 300, textAlign: 'center'}}>lm3s6965 (emulated)</Lab>
      <Lab x={1340} y={690} s={30} c={C.red} wt={700} o={S.lin('board', 10, 56)}>not needed</Lab>
      <Note x={1300} y={170} at="board" d={20} w={520}>Cortex-M3, lm3s6965 (emulated)</Note>
      <Note x={120} y={900} at="verbose" d={20} w={1400}>add <M>--verbose</M> to see the program's output</Note>
    </>
  );
};

// ================================================================ S0103 Finding what it printed: the log folds like an accordion
const LOG = V.log;
const KEEP = LOG.indexOf('Stdout:');
const LS = 14.5, LH = LS * 1.45;
export const S0103: React.FC = () => {
  const S = useS();
  const shown = S.lin('log', 70) * LOG.length;
  const slide = S.ease('lift', 26, 4);
  // each line's fold time: outer lines first, moving in toward the kept block
  const foldAt = (i: number) => {
    if (i >= KEEP && i <= KEEP + 3) return Infinity;
    const dist = i < KEEP ? i : LOG.length - 1 - i;
    return S.at('fold') + dist * 1.6;
  };
  return (
    <>
      <div style={{position: 'absolute', left: 140, top: 150, width: 1640, height: 790, transform: `translateX(${-slide * 1900}px)`, opacity: 1 - slide * 0.6}}>
        <div style={{position: 'absolute', inset: 0, background: C.console, border: `1px solid ${C.line}`, borderRadius: 8, padding: '12px 22px', display: 'flex', flexDirection: 'column', justifyContent: S.on('fold') ? 'center' : 'flex-start', overflow: 'hidden', boxSizing: 'border-box'}}>
          <div style={{fontFamily: MONO, fontSize: LS, lineHeight: 1.45, color: C.dim, whiteSpace: 'pre', flex: 'none', height: S.on('fold') ? LH * (1 - S.lin('fold', 8)) : LH, overflow: 'hidden'}}>{VERB}</div>
          {LOG.map((l, i) => {
            if (i >= shown) return null;
            const ft = foldAt(i);
            const fp = clamp01((S.f - ft) / 6);
            const keep = i >= KEEP && i <= KEEP + 3;
            const hgt = lerp(LH, 5, fp);
            return (
              <div key={i} style={{flex: 'none', height: hgt, overflow: 'hidden', position: 'relative',
                background: fp > 0 ? (i % 2 ? '#2a3038' : '#1d2229') : undefined, borderTop: fp > 0.5 ? '1px solid #3a424c' : undefined}}>
                <div style={{fontFamily: MONO, fontSize: LS, lineHeight: 1.45, whiteSpace: 'pre', color: keep ? (i === KEEP ? C.text : C.green) : C.dim, opacity: 1 - fp, transform: `scaleY(${1 - fp})`, transformOrigin: i < KEEP ? '50% 100%' : '50% 0'}}>{l}</div>
              </div>
            );
          })}
        </div>
      </div>
      {S.on('lift') ? <div style={{opacity: S.lin('lift', 14, 10), transform: `translateY(${(1 - S.ease('lift', 22, 10)) * 30}px)`}}>
        <Console x={340} y={390} w={1240} s={32} cmd={VERB} lines={V.outputs.locals.map(t => ({t}))} />
      </div> : null}
    </>
  );
};
