// "Does it cost anything?" and "The whole idea".
import React from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {TerminalCard, paintRust} from '../rustkit';
import {Fx, Lab, Illus, Val, Badge} from '../motifs';
import {Code, Counter, ORG, Organ, Piece, Plate, Tx, seg, steps, lerp, mix, mono, smooth, cl, Street, INK, BRASS, BRASS2, WOOD, WOOD2, PAPER, PAPER2, GILT, OX, OX2} from '../world';
import {SUM_LOOP, SUM_ITER, ASM_LOOP, ASM_ITER, LINE, ASK, ASK_OUT} from '../code';

// ------------------------------------------------------------------ S0601 A race
const Roll: React.FC<{x: number; y: number; w: number; r: number; spin: number}> = ({x, y, w, r, spin}) => (
  <g>
    <rect x={x - w / 2 + 8} y={y - r + 10} width={w} height={2 * r} rx={r * 0.3} fill="#000" opacity={0.35} />
    <rect x={x - w / 2} y={y - r} width={w} height={2 * r} rx={r * 0.3} fill={PAPER2} /><rect x={x - w / 2} y={y - r} width={w} height={r * 0.7} rx={r * 0.3} fill={PAPER} /><rect x={x - w / 2} y={y + r * 0.45} width={w} height={r * 0.55} rx={r * 0.3} fill="#b9ad90" />
    {Array.from({length: 5}, (_, i) => { const yy = y + r * Math.sin(((i / 5) + spin) * Math.PI * 2); return Math.cos(((i / 5) + spin) * Math.PI * 2) < 0 ? <line key={i} x1={x - w / 2 + 6} x2={x + w / 2 - 6} y1={yy} y2={yy} stroke="#a89a78" strokeWidth={2} opacity={0.6} /> : null; })}
    {[-1, 1].map(k => <g key={k}><rect x={x + k * (w / 2 + 6) - 9} y={y - 12} width={18} height={24} rx={5} fill={BRASS2} /><circle cx={x + k * (w / 2 + 22)} cy={y} r={14} fill={BRASS} stroke={BRASS2} strokeWidth={3} /></g>)}
  </g>
);
export const S0601: React.FC = () => {
  const S = useS();
  const T0 = 330, FIN = 850, XS = [520, 960], W = 300, dur = [93, 96], start = S.at('loop') - 93;
  const p = dur.map(d => cl((S.f - start) / d)), el = Math.max(0, Math.min(3.2, (S.f - start) / 30));
  const yOf = (q: number) => lerp(T0, FIN, q), done = p.map(q => q >= 1);
  const lv = S.ease('level', 18), names = ['for loop', 'iterators'], times = ['3.1', '3.2'], cue = ['loop', 'iters'];
  return (<>
    <H at="all" color={C.gold}>A race</H>
    <Svg>
      {XS.map((x, k) => <g key={k}>
        <rect x={x - W / 2 - 40} y={T0 - 70} width={W + 80} height={36} rx={8} fill={WOOD} /><rect x={x - W / 2 - 40} y={T0 - 70} width={W + 80} height={10} rx={5} fill="#a77747" />
        <rect x={x - W / 2} y={T0 - 34} width={W} height={Math.max(0, yOf(p[k]) - T0 + 34)} fill={PAPER} /><rect x={x - W / 2} y={T0 - 34} width={10} height={Math.max(0, yOf(p[k]) - T0 + 34)} fill="#d9ceb1" />
        {Array.from({length: Math.floor((yOf(p[k]) - T0) / 60) + 1}, (_, i) => <line key={i} x1={x - W / 2 + 20} x2={x + W / 2 - 20} y1={T0 + i * 60} y2={T0 + i * 60} stroke="#d4c7a6" strokeWidth={2} />)}
        <Roll x={x} y={yOf(p[k]) + lerp(56, 30, p[k])} w={W + 20} r={lerp(56, 30, p[k])} spin={p[k] * 9} />
      </g>)}
      <line x1={300} x2={1180} y1={FIN + 34} y2={FIN + 34} stroke={C.green} strokeWidth={4} strokeDasharray="14 10" opacity={S.ease('timed', 14)} />
      {lv > 0 ? <g opacity={lv} transform={`translate(${(1 - lv) * -80},0)`}><rect x={320} y={FIN + 26} width={840} height={30} rx={3} fill="#c9ced8" /><rect x={320} y={FIN + 26} width={840} height={8} fill="#eef1f6" />{Array.from({length: 43}, (_, i) => <line key={i} x1={330 + i * 19.5} x2={330 + i * 19.5} y1={FIN + 56} y2={FIN + (i % 5 ? 46 : 38)} stroke="#565e6e" strokeWidth={2} />)}</g> : null}
    </Svg>
    {XS.map((x, k) => <Lab key={k} x={x - 200} y={T0 - 128} w={400} center s={34} mono c={k ? C.teal : C.violet} o={S.ease('timed', 14, k * 6)}>{names[k]}</Lab>)}
    {XS.map((x, k) => done[k] ? <Lab key={'t' + k} x={x - 200} y={FIN + 76} w={400} center s={48} mono c={C.gold} o={S.ease(cue[k], 10, -2)}>{times[k]} ms</Lab> : null)}
    {/* the clock over both */}
    <div style={{position: 'absolute', left: 1330, top: 300, width: 480, opacity: S.ease('timed', 14)}}>
      <svg width={480} height={300} style={{overflow: 'visible'}}><circle cx={240} cy={150} r={140} fill="#262b35" stroke={BRASS} strokeWidth={10} /><rect x={222} y={-12} width={36} height={22} rx={5} fill={BRASS} />{Array.from({length: 32}, (_, i) => <line key={i} x1={240 + 124 * Math.sin(i / 32 * 6.283)} y1={150 - 124 * Math.cos(i / 32 * 6.283)} x2={240 + (i % 4 ? 114 : 104) * Math.sin(i / 32 * 6.283)} y2={150 - (i % 4 ? 114 : 104) * Math.cos(i / 32 * 6.283)} stroke="#8891a3" strokeWidth={i % 4 ? 2 : 4} />)}
        <line x1={240} y1={150} x2={240 + 100 * Math.sin(el / 4 * 6.283)} y2={150 - 100 * Math.cos(el / 4 * 6.283)} stroke={C.red} strokeWidth={5} strokeLinecap="round" /><circle cx={240} cy={150} r={10} fill={C.red} /></svg>
      <div style={{marginTop: 20, textAlign: 'center', fontFamily: mono, fontSize: 60, fontWeight: 700, color: C.text}}>{el.toFixed(2)} ms</div>
      <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>slowed about a thousand times</div>
    </div>
    <Lab x={1330} y={760} s={26} c={C.dim} wt={600} o={S.ease('again', 14)} style={{lineHeight: 1.5}}>four sessions:<br /><span style={{fontFamily: mono, color: C.violet}}>3.09–3.11</span> and <span style={{fontFamily: mono, color: C.teal}}>3.15–3.17</span> ms</Lab>
    <Lab x={1330} y={874} w={520} s={22} c={C.dim} wt={600} o={S.ease('one', 14)} style={{whiteSpace: 'normal'}}>Our timing, not a benchmark: median of 201 runs over 100,000 lines, Apple M4 Pro, optimised build. Yours will differ.</Lab>
  </>);
};

// ------------------------------------------------------------------ S0602 The same machine code
const asm = (t: string) => t.split('\n').map(l => l.startsWith('\t') ? '  ' + l.slice(1).replace('\t', ' '.repeat(Math.max(1, 8 - l.slice(1).indexOf('\t')))) : l);
export const S0602: React.FC = () => {
  const S = useS();
  const pix = smooth(S.lin('down', 50)), s = 30;
  const A = asm(ASM_LOOP), B = asm(ASM_ITER), AX = 1080, BX = 1480, AY = 300, lh = 36, merge = smooth(S.lin('same', 30)), sev = S.ease('several', 16);
  const col = (L: string[], x: number, o: number, tag: string, c: string) => (
    <div style={{position: 'absolute', left: x, top: AY - 56, opacity: o}}>
      <div style={{fontFamily: mono, fontSize: 24, fontWeight: 700, color: c, marginBottom: 14}}>{tag}</div>
      {L.map((l, i) => { const m = /mla\.4s/.test(l); return <div key={i} style={{position: 'relative', height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: 23, whiteSpace: 'pre', color: i === 0 ? C.dim : m ? mix(C.text, C.gold, sev) : C.text}}>{m && sev > 0 ? <div style={{position: 'absolute', left: -8, top: 3, width: 330, height: lh - 6, borderRadius: 6, background: rgba(C.gold, 0.2 * sev)}} /> : null}<span style={{position: 'relative'}}>{l}</span></div>; })}
    </div>);
  return (<>
    <H at="why" color={C.blue}>The same machine code</H>
    <Fx x={60} y={236} w={940} h={700} effects={pix > 0 ? [linearProgressivePixelate({start: [0.5, 0.5], end: [1, 0.5], startBlockSize: 1, endBlockSize: lerp(1, 46, pix)})] : []}>
      <Code code={SUM_LOOP} x={20} y={20} s={s} w={900} o={S.ease('idx', 14)} />
      <Code code={SUM_ITER} x={20} y={430} s={s} w={900} o={S.ease('chain', 14)} />
      {pix > 0 ? <div style={{position: 'absolute', left: 520, top: 0, width: 420, height: 700, opacity: pix}}>
        {Array.from({length: 26}, (_, i) => <div key={i} style={{position: 'absolute', left: (i * 53) % 380, top: 20 + i * 26, fontFamily: mono, fontSize: 26, color: [C.violet, C.blue, C.gold, C.teal][i % 4], whiteSpace: 'pre'}}>{['v.iter()', '.map(|x|', 'x * x)', 'total +=', 'v[i]', '.sum()', '0..v.len()'][i % 7]}</div>)}
      </div> : null}
    </Fx>
    <Illus x={80} y={956} t="for example" o={S.ease('idx', 12, 10)} />
    <Lab x={660} y={190} s={26} c={C.dim} o={S.ease('down', 14)}>to the compiler ⇒</Lab>
    {S.on('same') ? <>
      {col(A, AX, S.ease('same', 14), 'sum_loop', C.violet)}
      {col(B, lerp(BX, AX, merge), S.ease('same', 14, 8) * (merge > 0.97 ? 0 : 1), 'sum_iter', C.teal)}
      {merge > 0.97 ? <div style={{position: 'absolute', left: AX + 200, top: AY - 56, fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.teal}}>= sum_iter</div> : null}
    </> : null}
    {S.on('sixty') ? <Lab x={AX} y={AY + 11 * lh + 26} s={40} c={C.text} o={S.ease('sixty', 14)}><span style={{fontFamily: mono, color: C.gold}}>60 = 60</span> instructions each</Lab> : null}
    {S.on('several') ? <Lab x={AX} y={AY + 11 * lh + 84} s={28} c={C.gold} o={sev}>mla.4s: four numbers at a time</Lab> : null}
    <Lab x={AX} y={930} w={780} s={22} c={C.dim} wt={600} o={S.ease('sixty', 14, 20)} style={{whiteSpace: 'normal'}}>main loop of each shown; rustc 1.98.1, -O, ARM64; only the labels differ</Lab>
  </>);
};

// ------------------------------------------------------------------ S0603 Zero cost
export const S0603: React.FC = () => {
  const S = useS();
  const names = ['closure', 'map', 'filter', 'next'], put = names.map((_, i) => smooth(S.lin('zero', 20, 16 + i * 14)));
  const off = smooth(S.lin('debug', 16)) * (1 - smooth(S.lin('measure', 16))), ang = lerp(0, 150, smooth(S.lin('debug', 30, 10)) * (1 - smooth(S.lin('measure', 30, 10))));
  const DX = 480, DY = 610, R = 140, six = S.ease('six', 20);
  const bars = [['for loop, debug', 18.9, C.violet, 1], ['iterators, debug', 20.3, C.teal, 1], ['for loop, release', 3.1, C.violet, 0], ['iterators, release', 3.2, C.teal, 0]] as const;
  return (<>
    <H at="zero" color={C.green}>Zero-cost abstraction</H>
    <Svg>
      {/* the postal scale */}
      <ellipse cx={DX} cy={972} rx={300} ry={18} fill="#000" opacity={0.4} />
      <path d={`M${DX - 270},960 L${DX - 230},780 H${DX + 230} L${DX + 270},960 Z`} fill={OX} /><path d={`M${DX - 270},960 H${DX + 270}`} stroke={GILT} strokeWidth={8} /><path d={`M${DX - 230},780 H${DX + 230}`} stroke={GILT} strokeWidth={6} />
      <circle cx={DX} cy={DY} r={R + 26} fill={OX2} /><circle cx={DX} cy={DY} r={R + 18} fill={BRASS} /><circle cx={DX} cy={DY} r={R} fill="#f1e9d6" />
      {Array.from({length: 7}, (_, i) => { const a = (i * 25) * Math.PI / 180; return <g key={i}><line x1={DX + (R - 12) * Math.sin(a)} y1={DY - (R - 12) * Math.cos(a)} x2={DX + (R - 34) * Math.sin(a)} y2={DY - (R - 34) * Math.cos(a)} stroke={INK} strokeWidth={5} /><Tx x={DX + (R - 62) * Math.sin(a)} y={DY - (R - 56) * Math.cos(a) + 9} s={24} c={i === 6 ? '#b2423c' : INK} m>{i === 0 ? '0' : `×${i}`}</Tx></g>; })}
      <g transform={`rotate(${ang},${DX},${DY})`}><path d={`M${DX - 6},${DY + 26} L${DX},${DY - R + 22} L${DX + 6},${DY + 26} Z`} fill="#b2423c" /></g><circle cx={DX} cy={DY} r={14} fill={BRASS2} />
      <rect x={DX - 30} y={DY - R - 60} width={60} height={40} fill={BRASS2} /><rect x={DX - 210} y={DY - R - 80} width={420} height={26} rx={6} fill={BRASS} /><rect x={DX - 210} y={DY - R - 80} width={420} height={7} rx={3} fill="#f5dc9a" />
    </Svg>
    {names.map((n, i) => put[i] > 0 ? <div key={n} style={{position: 'absolute', left: DX - 196 + (i % 2) * 200 + (i > 1 ? 14 : 0), top: lerp(DY - R - 216 - Math.floor(i / 2) * 54, DY - R - 136 - Math.floor(i / 2) * 54, put[i]), opacity: Math.min(1, put[i] * 2)}}><Val t={n} s={30} color={i ? C.blue : C.violet} style={{background: '#20242d', width: 150, textAlign: 'center'}} /></div> : null)}
    <Lab x={DX - 230} y={798} w={460} center s={25} c="#f6e6c4" wt={700} o={S.ease('dont', 12)}>what you don't use, you don't pay for</Lab>
    <Lab x={DX - 250} y={840} w={500} center s={25} c="#f6e6c4" wt={700} o={S.ease('do', 12)} style={{whiteSpace: 'normal', lineHeight: 1.3}}>what you do use, you couldn't write better by hand</Lab>
    {/* the times */}
    <div style={{position: 'absolute', left: 900, top: 250, fontFamily: mono, fontSize: 34, fontWeight: 700, opacity: S.ease('opt', 14), background: '#101216', borderRadius: 14, padding: '18px 28px', border: `2px solid ${rgba(C.slate, 0.35)}`}}>
      <span style={{color: C.green}}>$ </span><span style={{color: C.text}}>cargo run </span><span style={{position: 'relative', display: 'inline-block', color: C.gold, opacity: 1 - 0.75 * off, transform: `translateY(${off * 46}px) rotate(${off * 8}deg)`}}>--release</span>
    </div>
    <Illus x={1500} y={278} t="for example" o={S.ease('opt', 12)} />
    {bars.map(([n, v, c, dbg], i) => { const q = dbg ? six : S.ease('debug', 18, 20); const y = 420 + i * 120; return q > 0 ? <React.Fragment key={n}>
      <Lab x={900} y={y} s={26} c={C.dim} o={q}>{n}</Lab>
      <div style={{position: 'absolute', left: 900, top: y + 40, height: 44, width: v * 36 * q, borderRadius: 8, background: rgba(c, dbg ? 0.85 : 0.55)}} />
      <Lab x={900 + v * 36 * q + 16} y={y + 44} s={30} mono c={C.text} o={q}>{v} ms</Lab></React.Fragment> : null; })}
    <Lab x={900} y={900} s={30} c={C.green} o={S.ease('reads', 14)}>then write whichever reads better</Lab>
  </>);
};

// ------------------------------------------------------------------ S0701 Turn the handle
export const S0701: React.FC = () => {
  const S = useS();
  const turn = steps(seg(S, 'ask', 'ask', 0, 64), 3, 0.15) * (S.on('ask') ? 1 : 0), k = 0.86, ox = 50, oy = 300;
  const typed = S.lin('needed', 18), g = (n: string, d = 0) => S.ease(n, 14, d);
  const parts = [['the music book', 'where the items come from', 'knows', C.gold], ['the plate', 'adapters change them on the way', 'adapt', C.blue], ['the handle', 'whatever asks: for, sum, collect', 'nothing', C.violet]] as const;
  const LX = 1130;
  return (<>
    <Street y={oy + 716 * k - 14} lx={560} />
    <div style={{position: 'absolute', left: ox, top: oy, width: 1180, height: 760, transform: `scale(${k})`, transformOrigin: '0 0'}}>
      <svg width={1180} height={760} style={{position: 'absolute', overflow: 'visible'}}><Organ adv={0.12 + turn * 1.0} turn={turn} sound={turn > 0 && turn < 3 ? 1 : 0} /></svg>
      <Plate x={ORG.kx + 34} y={ORG.by - 30} w={170} h={ORG.bh + 52} s={22} o={g('adapt')} hot={turn > 0 && turn < 3 ? 0.7 : 0} />
      <Piece t={LINE} x={234} y={503} s={38} />
      <div style={{opacity: g('back')}}><Counter x={498} y={590} n={Math.min(3, turn)} s={1.15} hot={turn > 0 ? 1 : 0} /></div>
      {[0, 1, 2].map(i => turn > i + 0.5 ? <div key={i} style={{position: 'absolute', left: ORG.kx + 230 + i * 90, top: -80 - cl((turn - i - 0.5) / 0.4) * 40, opacity: cl((turn - i - 0.5) / 0.4)}}><Val t={String(i + 2)} s={44} /></div> : null)}
    </div>
    {parts.map(([t, d, c, col], i) => S.on(c) ? <div key={t} style={{position: 'absolute', left: LX, top: 250 + i * 116, opacity: g(c) * (S.on('back') ? 1 - 0.5 * S.lin('back', 10) : 1), transform: `translateX(${(1 - g(c)) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: col}}>{t}</div><div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}>{d}</div></div> : null)}
    {S.on('back') ? <div style={{position: 'absolute', left: LX, top: 640, opacity: g('back')}}>
      <div style={{background: R_CODE, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, borderRadius: 18, padding: '22px 30px', fontFamily: mono, fontSize: 28, whiteSpace: 'pre', width: 680, boxSizing: 'border-box'}}>{paintRust('v1.iter().map(|x| x + 1)')}<br />{'    '}{paintRust(ASK.slice(24, 24 + Math.floor((ASK.length - 24) * typed)))}</div>
      <div style={{marginTop: 22, opacity: S.ease('ask', 12, 50)}}><Val t={ASK_OUT} s={40} color={C.green} /></div>
    </div> : null}
  </>);
};
const R_CODE = '#1b1e25';
