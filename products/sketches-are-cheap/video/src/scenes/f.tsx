// Chapters 10 and 11: a sandbox for the algorithm; back to the drawing board.
import React from 'react';
import {contourLines} from '@remotion/effects/contour-lines';
import {snowFall} from '@remotion/effects/snow-fall';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {skew} from '@remotion/effects/skew';
import {shatter} from '@remotion/effects/shatter';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {P, lerp, clamp01, Fx, Rough, Illus, Pad, Pencil, PriceTag, Pill, DBox, Lock} from '../motifs';
import {MiniDiagram} from './e';

const txt = (s: number, w = 700, c: string = C.text): React.CSSProperties => ({fontFamily: FONT, fontSize: s, fontWeight: w, color: c});
const mono = (s: number, c: string = C.text, w = 700): React.CSSProperties => ({fontFamily: MONO, fontSize: s, fontWeight: w, color: c});

// ---------------------------------------------------------------- the MVC triangle (Figure 2-9)
type TB = [number, number, number, number];
const TRI: Record<'m' | 'v' | 'c', TB> = {m: [760, 250, 400, 200], v: [260, 660, 400, 200], c: [1260, 660, 400, 200]};
const TNAME = {m: 'Model', v: 'View', c: 'Controller'};
const TCOL = {m: P.st, v: P.sw, c: C.teal};
const ctr = (b: TB) => [b[0] + b[2] / 2, b[1] + b[3] / 2];
/** One arrow from box a to box b, offset sideways by o so a pair runs side by side. */
const triArrow = (a: TB, b: TB, o: number) => {
  const [x1, y1] = ctr(a), [x2, y2] = ctr(b);
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  const sa = 0.36, sb = 0.64;
  return [x1 + dx * (1 - sb) + nx * o, y1 + dy * (1 - sb) + ny * o, x1 + dx * sb + nx * o, y1 + dy * sb + ny * o] as const;
};
const SIX: ['m' | 'v' | 'c', 'm' | 'v' | 'c', string][] = [
  ['v', 'c', 'user action'], ['c', 'v', 'change display'], ['c', 'm', 'change state'], ['m', 'c', 'notify errors'], ['m', 'v', 'notify data change'], ['v', 'm', 'request data'],
];
/** The triangle: three boxes and up to six arrows; inner content per box. */
const Triangle: React.FC<{arrows?: number; labels?: boolean; inner?: Partial<Record<'m' | 'v' | 'c', React.ReactNode>>; names?: Partial<Record<'m' | 'v' | 'c', React.ReactNode>>; arrowLabels?: boolean}> = ({arrows = 6, labels = true, inner = {}, names = {}, arrowLabels}) => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <defs><marker id="th" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5} markerHeight={5} orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill={P.paper} /></marker></defs>
      {SIX.slice(0, arrows).map(([a, b], i) => {
        const [x1, y1, x2, y2] = triArrow(TRI[a], TRI[b], 16);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={P.paper} strokeWidth={4} markerEnd="url(#th)" opacity={0.85} />;
      })}
    </svg>
    {arrowLabels ? SIX.slice(0, arrows).map(([a, b, t], i) => {
      const [x1, y1, x2, y2] = triArrow(TRI[a], TRI[b], 44);
      return <div key={t} style={{position: 'absolute', left: (x1 + x2) / 2 - 110, top: (y1 + y2) / 2 - 14, width: 220, textAlign: 'center', ...txt(19, 600, C.dim)}}>{t}</div>;
    }) : null}
    {(['m', 'v', 'c'] as const).map(k => {
      const [x, y, w, h] = TRI[k];
      return (
        <div key={k} style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 18, border: `3px solid ${TCOL[k]}`, background: '#141b33', overflow: 'hidden'}}>
          {inner[k]}
          {labels ? <div style={{position: 'absolute', left: 0, top: 8, width: w, textAlign: 'center'}}><span style={{...txt(32, 800, TCOL[k]), background: '#141b33', borderRadius: 10, padding: '0 14px'}}>{names[k] ?? TNAME[k]}</span></div> : null}
        </div>
      );
    })}
  </>
);
const Sun: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={140 * s} height={140 * s} viewBox="0 0 140 140">
    {Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2; return <line key={i} x1={70 + 42 * Math.cos(a)} y1={70 + 42 * Math.sin(a)} x2={70 + 62 * Math.cos(a)} y2={70 + 62 * Math.sin(a)} stroke={C.gold} strokeWidth={7} strokeLinecap="round" />; })}
    <circle cx={70} cy={70} r={32} fill={C.gold} />
  </svg>
);
/** A tiny MVC variant: which of the six arrows it keeps, and whether it has a controller. */
const Variant: React.FC<{x: number; y: number; t: string; keep: number[]; noC?: boolean; o?: number; a?: number}> = ({x, y, t, keep, noC, o = 1, a = 0}) => {
  const s = 0.2;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 360, height: 230, opacity: o, transform: `rotate(${a}deg)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: P.pad, border: `2px solid ${rgba(P.paper, 0.25)}`}} />
      <svg width={360} height={170} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${-250 * s + 40},${-250 * s + 30}) scale(${s})`}>
          <defs><marker id={`vh${t.length}`} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5} markerHeight={5} orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill={P.paper} /></marker></defs>
          {keep.map(i => { const [a2, b2] = SIX[i]; const [x1, y1, x2, y2] = triArrow(TRI[a2], TRI[b2], 30); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={P.paper} strokeWidth={16} markerEnd={`url(#vh${t.length})`} />; })}
          {(['m', 'v', 'c'] as const).filter(k => !(noC && k === 'c')).map(k => { const [bx, by, bw, bh] = TRI[k]; return <rect key={k} x={bx} y={by} width={bw} height={bh} rx={30} fill="#141b33" stroke={TCOL[k]} strokeWidth={14} />; })}
          {noC ? (() => { const [x1, y1] = ctr(TRI.m), [x2, y2] = ctr(TRI.v); return <><line x1={x1 - 40} y1={y1 + 100} x2={x2 + 40} y2={y2 - 100} stroke={P.paper} strokeWidth={16} /><line x1={x2 + 120} y1={y2 - 100} x2={x1 + 60} y2={y1 + 100} stroke={P.paper} strokeWidth={16} /></>; })() : null}
        </g>
      </svg>
      <div style={{position: 'absolute', left: 10, top: 176, width: 340, textAlign: 'center', ...txt(22, 700)}}>{t}</div>
    </div>
  );
};

// ---------------------------------------------------------------- S1001 Model, view, controller
/** Animation S10-1: the triangle with Figure 2-9's six arrows; contour-line isobars fill the model; the
    view flips from a sun to a table; a wavy press becomes a neat play event; four variants deal out;
    a dictionary card for "sanguine". */
export const S1001: React.FC = () => {
  const S = useS();
  const arrows = S.on('tri') ? Math.min(6, Math.floor((S.f - S.at('tri', 16)) / 9) + 1) : 0;
  const shrink = S.ease('variants', 26);
  const flip = S.ease('table', 16);
  const showTable = flip > 0.5;
  const press = S.on('ctrl') ? clamp01((S.f - S.at('ctrl', 10)) / 50) : 0;
  const mapIn = S.lin('model', 30);
  const inner = {
    m: S.on('model') ? (
      <>
        <Fx x={0} y={0} w={400} h={200} style={{opacity: mapIn}} effects={[contourLines({lineColor: rgba(P.st, 0.9), lineWidth: 2, spacing: 14, scale: 160, complexity: 0.6, seed: 4, offsetX: S.f * 0.6})]}>
          <div style={{position: 'absolute', inset: 0, background: '#141b33'}} />
        </Fx>
        <div style={{position: 'absolute', left: 0, bottom: 10, width: 400, textAlign: 'center', opacity: mapIn}}><span style={{...txt(22, 700, C.text), background: '#141b33', borderRadius: 8, padding: '2px 10px'}}>data, state, logic: forecasting</span></div>
      </>
    ) : null,
    v: S.on('view') ? (
      <div style={{position: 'absolute', left: 0, top: 50, width: 400, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scaleX(${Math.abs(1 - 2 * flip)})`, opacity: S.lin('view', 12)}}>
        {showTable ? (
          <div style={{...mono(20, C.text, 500), lineHeight: 1.45}}>
            {[['high', '24°'], ['low', '13°'], ['rain', '10%']].map(([a, b]) => <div key={a} style={{display: 'flex', gap: 40, borderBottom: `1px solid ${rgba(P.paper, 0.3)}`}}><span style={{width: 90}}>{a}</span><span>{b}</span></div>)}
          </div>
        ) : <Sun s={0.8} />}
      </div>
    ) : null,
  };
  return (
    <>
      <H color={P.st} sub="keep the algorithm separate">Model, view, controller</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${lerp(1, 0.62, shrink)})`, transformOrigin: '960px 240px'}}>
        <Triangle arrows={arrows} inner={inner} arrowLabels={!S.on('model')} />
        {S.on('ctrl') && press < 1 ? (
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {press < 0.5 ? <path d={Array.from({length: 30}, (_, i) => `${i ? 'L' : 'M'}${1700 + 200 - i * 10 * press * 2},${760 + 14 * Math.sin(i * 1.3)}`).join(' ')} stroke={C.amber} strokeWidth={5} fill="none" /> : null}
          </svg>
        ) : null}
        {S.on('ctrl') ? (() => {
          const t = clamp01((press - 0.5) * 2);
          const [x1, y1] = [1380, 640], [x2, y2] = [1120, 450];
          return t > 0 && press < 1 ? <div style={{position: 'absolute', left: lerp(x1, x2, t) - 50, top: lerp(y1, y2, t) - 20, ...mono(24, '#0b1020'), background: C.teal, borderRadius: 10, padding: '4px 14px'}}>play</div> : null;
        })() : null}
        {S.on('ctrl') ? <div style={{position: 'absolute', left: 1700, top: 820, ...txt(24, 700, C.amber), opacity: S.lin('ctrl', 10) * (1 - shrink), width: 200}}>button press</div> : null}
        {S.on('ctrl', 60) ? <div style={{position: 'absolute', opacity: 1 - shrink, left: 1230, top: 880, width: 460, textAlign: 'center', ...txt(24, 700, C.teal)}}>press → event, so each side can change alone</div> : null}
      </div>
      {S.on('variants') ? [
        ['shown here', [0, 1, 2, 3, 4, 5]], ['model gets data only from controller', [0, 1, 2, 3]], ['controller is translator', [0, 2, 4]], ['model-view pattern', []],
      ].map(([t, keep], i) => {
        const d = S.sp('variants', 14 + i * 8, {damping: 14});
        return <Variant key={t as string} x={lerp(960 - 180, 110 + i * 440, d)} y={lerp(1100, 740, d)} a={(1 - d) * 10} t={t as string} keep={keep as number[]} noC={i === 3} o={S.lin('variants', 8, 14 + i * 8)} />;
      }) : null}
      {S.on('variants') ? <In at="variants" d={40} x={1400} y={290} w={480}><T s={30} w={800} c={C.gold}>three parts: agreed</T><T s={26} w={600} c={C.dim}>the arrows: they vary</T></In> : null}
      {S.on('sanguine') ? (
        <div style={{position: 'absolute', left: 1430, top: 430, width: 460, padding: '22px 26px', borderRadius: 14, background: '#f3ead6', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', transform: `rotate(${lerp(-8, 2, S.ease('sanguine', 18))}deg)`, opacity: S.lin('sanguine', 10)}}>
          <div style={{fontFamily: 'Georgia, serif', fontSize: 36, fontWeight: 700, color: '#2b2418'}}>sanguine <span style={{fontStyle: 'italic', fontSize: 24, fontWeight: 400, color: '#2b2418'}}>adj.</span></div>
          <div style={{display: 'flex', gap: 24, marginTop: 14}}>
            {[['1. bloodthirsty', -1, '#a33'], ['2. cheerfully hopeful', 1, '#2a7a3a']].map(([t, m, c]) => (
              <div key={t as string} style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <svg width={46} height={46}><circle cx={23} cy={23} r={20} fill="none" stroke={c as string} strokeWidth={3} /><circle cx={16} cy={18} r={2.5} fill={c as string} /><circle cx={30} cy={18} r={2.5} fill={c as string} /><path d={(m as number) > 0 ? 'M13,28 Q23,37 33,28' : 'M13,33 Q23,25 33,33'} stroke={c as string} strokeWidth={3} fill="none" />{(m as number) < 0 ? <path d="M11,11 L19,15 M35,11 L27,15" stroke={c as string} strokeWidth={3} /> : null}</svg>
                <span style={{fontFamily: 'Georgia, serif', fontSize: 24, color: '#2b2418'}}>{t}</span>
              </div>
            ))}
          </div>
          <div style={{fontFamily: 'Georgia, serif', fontSize: 22, fontStyle: 'italic', color: '#5a4e3a', marginTop: 12}}>you need the context</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1002 The sandbox
const SCRIPT: [string, string, string][] = [
  ['00:00.00', 'PowerOnClean', '// do all of the initialization'],
  ['00:01.00', 'PlayPressed', '// no action, no song loaded'],
  ['00:02.00', 'Search, "Song Title"', '// expect list back'],
  ['00:02.50', 'PlayPressed', '// expect song to be played'],
];
const LOG: [string, string, string][] = [
  ['00:00.01', 'System', 'Initialization: sandbox version 1.3.45'],
  ['00:01.02', 'Controller', 'Minor error: no song loaded'],
  ['00:02.02', 'Controller', '4 songs found, selecting ID 0x1234'],
  ['00:02.51', 'Controller', 'Loading player class to play ID 0x1234'],
];
/** A sheet of paper with a folded corner: a file. */
const Sheet: React.FC<{x: number; y: number; t: React.ReactNode; c?: string; o?: number; w?: number}> = ({x, y, t, c = P.paper, o = 1, w = 200}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 120, opacity: o}}>
    <svg width={w} height={120} style={{position: 'absolute'}}><path d={`M2,2 H${w - 30} L${w - 2},30 V118 H2 Z M${w - 30},2 V30 H${w - 2}`} fill={rgba(c, 0.1)} stroke={c} strokeWidth={3} /></svg>
    {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 16, top: 26 + i * 14, width: w - 60 - i * 20, height: 4, borderRadius: 2, background: rgba(c, 0.4)}} />)}
    <div style={{position: 'absolute', left: 8, top: 70, width: w - 16, textAlign: 'center', ...txt(20, 700, c), lineHeight: 1.1}}>{t}</div>
  </div>
);
/** Figure 2-10, compact: files, views, controller and the model in its keep zone. */
const SB = {ui: [420, 360, 220, 90], ctrl: [800, 360, 260, 90], model: [800, 600, 260, 130], dac: [1230, 620, 220, 90]} as Record<string, TB>;
/** Animation S10-2: sand pours into a tray (snow-fall); Figure 2-10 is set down in it, keep and replace
    split by a dashed line; the script runs under a gold playhead while the log fills; an ID column. */
export const S1002: React.FC = () => {
  const S = useS();
  const pour = S.on('sand') ? (S.f - S.at('sand')) / 30 : 0;
  const snowO = S.on('sand') ? clamp01(1 - S.lin('files', 20)) : 0;
  const level = S.ease('sand', 60, 10);
  const figO = S.lin('files', 16) * (1 - S.ease('script', 18));
  const mp3 = S.on('mp3');
  const viewHi = S.on('view') ? S.lin('view', 12) : 0;
  const scriptO = S.lin('script', 16);
  const step = S.on('t3') ? 3 : S.on('t2') ? 2 : S.on('t1') ? 1 : S.on('t0') ? 0 : -1;
  const play = (k: string) => S.lin(k, 20);
  const head = step < 0 ? 0 : step + Math.min(1, play(['t0', 't1', 't2', 't3'][step]));
  const idW = S.ease('id', 20);
  const box = (k: string, t: React.ReactNode, c: string, sub?: React.ReactNode, glow = 0) => {
    const [x, y, w, h] = SB[k];
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 14, border: `3px solid ${c}`, background: '#141b33', boxShadow: glow ? `0 0 ${30 * glow}px ${rgba(c, 0.8)}` : undefined, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={txt(28, 800, c)}>{t}</div>{sub ? <div style={{...mono(18, C.dim, 500), marginTop: 4}}>{sub}</div> : null}
      </div>
    );
  };
  const ln = (a: TB, b: TB, ax = 0.5, bx = 0.5) => {
    const sameRow = Math.abs(a[1] - b[1]) < 60;
    return sameRow ? `M${a[0] + a[2]},${a[1] + a[3] / 2} H${b[0]}` : `M${a[0] + a[2] * ax},${a[1] + a[3]} V${b[1]}`;
  };
  return (
    <>
      <H color={C.amber} sub="check the algorithm off the device">The sandbox</H>
      {/* the tray and its sand */}
      <div style={{opacity: 1 - S.ease('script', 18)}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <path d="M120,300 L160,920 H1760 L1800,300" fill="none" stroke="#c9a46a" strokeWidth={8} strokeLinejoin="round" />
          <rect x={164} y={lerp(916, 850, level)} width={1592} height={lerp(0, 66, level)} fill="#d9b77e" opacity={0.85} />
        </svg>
        {snowO > 0 ? (
          <Fx x={160} y={260} w={1600} h={660} style={{opacity: snowO}} effects={[snowFall({time: pour, flakes: 12000, size: 7, speed: 220, wind: 0, windVariation: 0.1, color: '#e3c28a', opacity: 1, seed: 3, wiggleAmount: 0})]}>
            <div style={{position: 'absolute', inset: 0}} />
          </Fx>
        ) : null}
        <In at="sand" d={50} x={1520} y={940} w={300}><T s={30} w={800} c="#e3c28a">sandbox</T></In>
      </div>
      {/* Figure 2-10 */}
      {figO > 0 ? (
        <div style={{opacity: figO}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={760} y={560} width={340} height={212} rx={20} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="12 9" />
            {[ln(SB.ui, SB.ctrl), `M930,450 V600`, `M640,${405} H${700} V${640} H800`, `M1060,665 H${mp3 ? 1230 : 1520}`].map((d, i) => <path key={i} d={d} stroke={P.paper} strokeWidth={4} fill="none" opacity={0.8} />)}
            <path d="M350,410 H420" stroke={P.paper} strokeWidth={4} />
            <path d="M530,450 V560" stroke={P.paper} strokeWidth={4} />
            <path d="M1450,665 H1520" stroke={P.paper} strokeWidth={4} />
          </svg>
          <Sheet x={150} y={350} t={mp3 ? 'button presses' : 'input file'} c={viewHi ? C.gold : P.paper} />
          <Sheet x={430} y={560} t={mp3 ? 'virtual display' : 'output file'} c={viewHi ? C.gold : P.paper} />
          <Sheet x={1520} y={600} w={240} t={mp3 ? 'bitstream sent to DAC' : 'output file'} c={viewHi ? C.gold : P.paper} />
          {box('ui', mp3 ? 'UI view' : 'View', P.sw, undefined, viewHi)}
          {box('ctrl', 'Controller', C.teal, mp3 ? 'keeps virtual time' : undefined, viewHi)}
          {box('model', 'Model', P.st, mp3 ? 'SetAudioID · Play' : undefined)}
          {mp3 ? box('dac', 'DAC view', P.sw, undefined, viewHi) : null}
          <div style={{position: 'absolute', left: 770, top: 780, width: 320, textAlign: 'center', ...txt(22, 800, C.gold)}}>keep: unmodified</div>
          <div style={{position: 'absolute', left: 150, top: 300, ...txt(22, 800, C.dim)}}>replace: sandbox-only code</div>
          {viewHi ? (
            <>
              <div style={{position: 'absolute', left: 1080, top: 560, opacity: viewHi}}><Lock x={0} y={0} s={0.8} c={P.st} /></div>
              <div style={{position: 'absolute', left: 1080, top: 378, ...txt(36, 800, C.teal), opacity: viewHi}}>⇄ <span style={txt(22, 700, C.teal)}>swapped: computer / device</span></div>
              <div style={{position: 'absolute', left: 150, top: 690, ...txt(24, 800, C.gold), opacity: viewHi}}>the files are the view</div>
            </>
          ) : null}
          <Illus x={1460} y={300} t="Figure 2-10, redrawn" />
        </div>
      ) : null}
      {/* the script and the log */}
      {scriptO > 0 ? (
        <div style={{opacity: scriptO}}>
          <div style={{position: 'absolute', left: 100, top: 280, width: 900, borderRadius: 14, background: '#f3ead6', padding: '20px 26px', boxSizing: 'border-box', boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}}>
            <div style={{...txt(20, 800, '#7a6a4a'), letterSpacing: 2, marginBottom: 10}}>INPUT: A SCRIPT</div>
            <div style={{...mono(20, '#5a4e3a', 500)}}>Time, Action, Variable arguments</div>
            {SCRIPT.map(([t, a, c], i) => (
              <div key={t} style={{position: 'relative', marginTop: 8, padding: '4px 8px', borderRadius: 6, background: step === i ? rgba(C.gold, 0.4) : 'transparent', ...mono(21, '#2b2418', step >= i ? 700 : 500)}}>
                {t}, {a}<div style={{...mono(18, '#7a6a4a', 500)}}>{c}</div>
              </div>
            ))}
            <div style={{position: 'absolute', left: 6, top: 98 + head * 62, width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderLeft: `14px solid ${C.gold}`, opacity: step >= 0 ? 1 : 0}} />
          </div>
          <div style={{position: 'absolute', left: 1040, top: 280, width: 800, borderRadius: 14, background: '#070b16', border: `2px solid ${C.green}`, padding: '20px 24px', boxSizing: 'border-box'}}>
            <div style={{...txt(20, 800, C.green), letterSpacing: 2, marginBottom: 10}}>OUTPUT: A LOG</div>
            <div style={{...mono(19, C.dim, 500)}}>Time, Subsystem, {idW > 0.5 ? 'ID, ' : ''}Log message</div>
            {LOG.map(([t, s, m], i) => step >= i ? (
              <div key={t} style={{marginTop: 10, ...mono(19, '#cfe8d6', 500), opacity: S.lin(['t0', 't1', 't2', 't3'][i], 10, 8)}}>
                {t}, {s},{idW > 0 ? <span style={{display: 'inline-block', width: 120 * idW, overflow: 'hidden', verticalAlign: 'bottom', color: C.gold, whiteSpace: 'nowrap'}}>{i < 2 ? ' –,' : ' 0x1234,'}</span> : null}<div style={{paddingLeft: 30}}>{m}</div>
              </div>
            ) : null)}
          </div>
          {S.on('t1') && !S.on('t2') ? <Pill x={300} y={820} c={P.bad} s={26}>controller: no song loaded</Pill> : null}
          {S.on('t3') ? <div style={{position: 'absolute', left: 300, top: 800, display: 'flex', alignItems: 'center', gap: 14, ...txt(28, 800, P.ok)}}><svg width={60} height={50}><path d="M6,18 H18 L32,6 V44 L18,32 H6 Z" fill={P.ok} />{[0, 1, 2].map(k => <path key={k} d={`M${40 + k * 7},${14 - k * 4} Q${48 + k * 7},25 ${40 + k * 7},${36 + k * 4}`} stroke={P.ok} strokeWidth={3} fill="none" opacity={(Math.floor(S.f / 6) + k) % 3 === 0 ? 1 : 0.35} />)}</svg>plays</div> : null}
          <Illus x={100} y={930} t="song title: placeholder" />
          {S.on('id') ? <In at="id" d={20} x={1040} y={820} w={800}><T s={28} w={800} c={C.gold}>wrong song? put its ID on every line</T></In> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1003 Your turn: a smaller sandbox
/** The Droste construction: the nested triangle sits at scale K, centred at NC; Q is the fixed point. */
const K = 0.25, NC = [960, 548];
const QX = (NC[0] - K * 960) / (1 - K), QY = (NC[1] - K * 540) / (1 - K);
const Nest: React.FC<{depth: number}> = ({depth}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
    <Triangle arrows={6} />
    {depth > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${NC[0] - K * 960}px, ${NC[1] - K * 540}px) scale(${K})`, transformOrigin: '0 0'}}><Nest depth={depth - 1} /></div> : null}
  </div>
);
/** Animation S10-3: a Droste zoom into the triangle finds the same triangle inside; blank boxes and
    the countdown; the three answers fill in. */
export const S1003: React.FC = () => {
  const S = useS();
  const z = S.on('q') ? 1 : S.on('zoom') ? clamp01((S.f - S.at('zoom', 10)) / (S.at('q') - S.at('zoom', 10) - 6)) : 0;
  const ez = z < 0.5 ? 2 * z * z : 1 - Math.pow(-2 * z + 2, 2) / 2;
  const sc = Math.pow(1 / K, ez);
  const blank = S.on('q');
  const fillV = S.ease('view', 16), fillM = S.ease('model', 16), fillC = S.ease('ctrl', 16);
  const ans = (t: string, sub: string | null, p: number, c: string) => p > 0 ? (
    <div style={{position: 'absolute', left: 16, top: 60, width: 368, textAlign: 'center', opacity: p}}><div style={txt(24, 800, c)}>{t}</div>{sub ? <div style={{...txt(19, 600, C.dim), marginTop: 6}}>{sub}</div> : null}</div>
  ) : null;
  return (
    <>
      <H color={C.gold} sub="the split works at any size">Your turn: a smaller sandbox</H>
      {!blank ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${sc})`, transformOrigin: `${QX}px ${QY}px`}}><Nest depth={3} /></div>
        </div>
      ) : (
        <Triangle arrows={6} names={{m: fillM > 0.5 ? 'Model' : 'model?', v: fillV > 0.5 ? 'View' : 'view?', c: fillC > 0.5 ? 'Controller' : 'controller?'}}
          inner={{v: ans('file name in · bitstream to the DAC out', 'no person involved', fillV, P.sw), m: ans('the logic and data that convert the file', null, fillM, P.st), c: ans('the file handler', '⇄ changes between computer and device', fillC, C.teal)}} />
      )}
      {blank ? <In at="q" x={1380} y={320} w={480}><T s={28} w={700} c={C.dim}>test only: read a song file, send it to the DAC</T></In> : null}
      {blank ? <Ring x={180} y={330} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S1004 Worth planning, maybe not building yet
const STACK: [string, string][] = [['Algorithm', P.st], ['Objects', P.sw], ['Drivers', P.sw], ['Hardware', P.hw]];
/** Animation S10-4: the algorithm's input ports light; the tray's edge lowers to take in two more
    layers; two int rulers of different lengths; the plan as a blueprint (linear-gradient-tint) rolled
    up and shelved. */
export const S1004: React.FC = () => {
  const S = useS();
  const ports = S.on('ports') ? Math.min(3, Math.floor((S.f - S.at('ports', 10)) / 14) + 1) : 0;
  const lower = S.ease('lower', 30, 10);
  const planIn = S.ease('plan', 20);
  const roll = S.ease('plan', 30, 70);
  const restO = 1 - planIn;
  const trayB = lerp(390, 390 + 2 * 130, lower);
  return (
    <>
      <H color={C.amber}>Worth planning, maybe not building yet</H>
      <div style={{opacity: restO}}>
        {STACK.map(([t, c], i) => <DBox key={t} id={t} r={[260, 290 + i * 130, 560, 100]} st={{t, c, s: 30}} />)}
        {[0, 1, 2].map(i => (
          <div key={i} style={{position: 'absolute', left: 218, top: 300 + i * 28, width: 40, height: 18, borderRadius: 4, background: i < ports ? C.gold : rgba(C.gold, 0.15), boxShadow: i < ports ? `0 0 14px ${C.gold}` : undefined}} />
        ))}
        {ports >= 2 ? [0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 70, top: 280 + i * 40, opacity: S.lin('ports', 12, 30), ...mono(18, C.gold)}}>in{i + 1}.txt</div>) : null}
        {ports >= 2 ? <div style={{position: 'absolute', left: 60, top: 410, ...txt(20, 700, C.dim), opacity: S.lin('ports', 12, 30)}}>one file per input</div> : null}
        {S.on('lower') ? (
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M220,270 L240,${trayB + 20} H840 L860,270`} fill={rgba('#d9b77e', 0.08)} stroke="#d9b77e" strokeWidth={6} strokeDasharray="14 10" />
          </svg>
        ) : null}
        {S.on('lower') ? <div style={{position: 'absolute', left: 880, top: trayB - 90, width: 240, ...txt(28, 800, '#e3c28a'), opacity: S.lin('lower', 12, 20)}}>sandbox: a bigger model</div> : null}
        {S.on('sizes') ? (
          <div style={{position: 'absolute', left: 1160, top: 320, opacity: S.lin('sizes', 14)}}>
            {[['computer', 620], ['device', 330]].map(([t, w], i) => (
              <div key={t as string} style={{marginBottom: 50}}>
                <div style={{...txt(26, 700, C.dim), marginBottom: 8}}>{t}</div>
                <div style={{position: 'relative', width: (w as number) * S.ease('sizes', 20, 10 + i * 10), height: 60, borderRadius: 6, background: '#e8c977', overflow: 'hidden'}}>
                  {Array.from({length: 40}, (_, k) => <div key={k} style={{position: 'absolute', left: k * 16, top: 0, width: 2, height: k % 4 ? 16 : 28, background: '#5a4a20'}} />)}
                  <div style={{position: 'absolute', left: 16, top: 26, ...mono(26, '#3a2f10')}}>int</div>
                </div>
              </div>
            ))}
            <div style={txt(24, 700, C.amber)}>sizes and compilers differ</div>
            <Illus x={0} y={350} t="rulers: illustration, no sizes" />
          </div>
        ) : null}
      </div>
      {planIn > 0 ? (
        <>
          <div style={{position: 'absolute', left: lerp(460, 1500, roll), top: lerp(300, 820, roll), width: 1000, height: 560, transform: `scale(${lerp(1, 0.3, roll)}, ${lerp(1, 0.06, roll)})`, transformOrigin: '0 0', opacity: planIn}}>
            <Fx x={0} y={0} w={1000} h={560} effects={[linearGradientTint({start: [0, 0], end: [1, 1], startColor: '#0c2a6b', endColor: '#2f6fc9', amount: 0.55})]}>
              <div style={{position: 'absolute', inset: 0, background: '#1a3f8f'}} />
              <svg width={1000} height={560} style={{position: 'absolute'}}>
                {Array.from({length: 26}, (_, i) => <line key={'v' + i} x1={i * 40} y1={0} x2={i * 40} y2={560} stroke="#ffffff" strokeOpacity={0.12} />)}
                {Array.from({length: 15}, (_, i) => <line key={'h' + i} x1={0} y1={i * 40} x2={1000} y2={i * 40} stroke="#ffffff" strokeOpacity={0.12} />)}
                {[[80, 220, 200, 100, 'input files'], [400, 100, 220, 100, 'Controller'], [400, 330, 220, 120, 'Model'], [720, 220, 200, 100, 'output files']].map(([x, y, w, h, t]) => (
                  <g key={t as string}><rect x={x as number} y={y as number} width={w as number} height={h as number} rx={12} fill="none" stroke="#ffffff" strokeWidth={3} /><text x={(x as number) + (w as number) / 2} y={(y as number) + (h as number) / 2 + 9} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#ffffff">{t}</text></g>
                ))}
                <path d="M280,270 H400 M620,150 H720 V220 M510,200 V330 M620,390 H820 V320" stroke="#ffffff" strokeWidth={3} fill="none" />
                <text x={30} y={50} fontFamily={MONO} fontWeight={700} fontSize={24} fill="#ffffff">SANDBOX · PLAN</text>
              </svg>
            </Fx>
          </div>
          {roll > 0.8 ? (
            <>
              <div style={{position: 'absolute', left: 1380, top: 860, width: 480, height: 14, background: '#8a6a40', borderRadius: 4}} />
              <div style={{position: 'absolute', left: 1380, top: 884, width: 480, textAlign: 'center', ...txt(26, 800, C.text)}}>for when things go wrong</div>
            </>
          ) : null}
          {roll < 0.3 ? <div style={{position: 'absolute', left: 460, top: 880, width: 1000, textAlign: 'center', ...txt(28, 700, C.dim), opacity: planIn}}>know where it would go; keep the path open</div> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1101 Four sketches
const ROLES: [string, string, string][] = [['ctx', 'context', 'you are here'], ['blk', 'block', 'the pieces and what they are for'], ['org', 'organigram', 'who is bossing whom'], ['lay', 'layering', 'what to group, hide or split']];
/** Animation S11-1: a sketch's price tag beside a tower of source files; four diagrams in a skewed
    spread, each straightening as it's named; they settle onto the pad; a box opens its own page. */
export const S1101: React.FC = () => {
  const S = useS();
  const topO = 1 - S.ease('spread', 16);
  const settle = S.ease('still', 30);
  const page = S.ease('page', 30, 10);
  const named = ROLES.reduce((n, [k], i) => (S.on(k) ? i : n), -1);
  return (
    <>
      <H color={C.gold}>Four sketches</H>
      {topO > 0 ? (
        <div style={{opacity: topO}}>
          <Pad x={300} y={380} w={440} h={300}><MiniDiagram k={1} /></Pad>
          <PriceTag x={660} y={640} a={-10} t="a few cents" s={28} />
          {Array.from({length: 14}, (_, i) => <div key={i} style={{position: 'absolute', left: 1180 + (i % 2) * 8, top: 860 - i * 38 * S.ease('cheap', 30), width: 340, height: 34, borderRadius: 4, background: i % 3 ? '#cfd6e6' : '#e9edf7', border: '1px solid #8a93a8', ...mono(16, '#333', 500), padding: '6px 12px', boxSizing: 'border-box'}}>{['main.c', 'render.c', 'spi_drv.c', 'fonts.c', 'flash.c', 'log.c', 'lcd.c'][i % 7]}</div>)}
          <PriceTag x={1560} y={420} a={8} t="this many lines, reviewed, tested, merged, and the…" s={20} w={260} />
          <In at="cheap" d={20} x={0} y={940} w={1920}><T s={40} w={800} c={C.gold} center>sketches are cheap</T></In>
        </div>
      ) : null}
      {settle > 0 ? <Pad x={200} y={250} w={1520} h={690} o={settle} /> : null}
      {S.on('spread') ? ROLES.map(([k, t, role], i) => {
        const straight = named === i ? S.ease(k, 16) : named === i + 1 ? 1 - S.ease(ROLES[i + 1][0], 16) : 0;
        const sk = settle > 0 ? 0 : lerp(-16, 0, straight);
        const x = lerp(60 + i * 460, 300 + (i % 2) * 680, settle), y = lerp(340, 300 + Math.floor(i / 2) * 320, settle);
        const sc = lerp(1, 0.8, settle) * (1 + 0.08 * straight);
        const fly = S.sp('spread', i * 6, {damping: 15});
        const isBlockPage = i === 1 && page > 0;
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y + (1 - fly) * 500, width: 420, height: 380, transform: `scale(${sc})`, transformOrigin: '210px 140px', opacity: fly * (isBlockPage ? 1 : 1 - 0.7 * page)}}>
            <Fx x={-30} y={-30} w={480} h={340} effects={sk !== 0 ? [skew({x: sk, y: 0})] : settle > 0 ? [] : []}>
              <Rough x={0} y={0} w={480} h={340} amount={0.35 * settle} seed={i + 3}>
                <Pad x={40} y={40} w={400} h={260}><div style={{transform: 'scale(1.17)', transformOrigin: '0 0'}}><MiniDiagram k={i} /></div></Pad>
              </Rough>
            </Fx>
            <div style={{position: 'absolute', left: 0, top: 286, width: 420, textAlign: 'center', ...txt(30, 800)}}>{t}</div>
            {S.on(k) ? <div style={{position: 'absolute', left: -20, top: 326, width: 460, textAlign: 'center', ...txt(24, 700, C.gold), opacity: S.lin(k, 12)}}>{role}</div> : null}
          </div>
        );
      }) : null}
      {S.on('still') ? <In at="still" d={30} x={0} y={960} w={1920}><T s={30} w={700} c={C.dim} center>no design stays still; the drawings needn't follow every change</T></In> : null}
      {page > 0 ? (
        <div style={{position: 'absolute', left: lerp(1050, 520, page), top: lerp(380, 280, page), width: 880, height: 600, transform: `scale(${lerp(0.12, 1, page)})`, transformOrigin: '0 0', opacity: clamp01(page * 2)}}>
          <Pad x={0} y={0} w={880} h={600}>
            <div style={{position: 'absolute', left: 40, top: 36, ...txt(34, 800, P.sw)}}>Rendering: its own page</div>
            {[[60, 140, 'Text and fonts'], [330, 140, 'Images'], [600, 140, 'Generated graphics'], [200, 330, 'Screen buffer'], [480, 330, 'State machine']].map(([x, y, t]) => <DBox key={t as string} id={t as string} r={[x as number, y as number, 230, 110]} st={{t: t as string, s: 24}} />)}
            <Illus x={40} y={520} t="detail page: for example" />
          </Pad>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1102 Try it on what is in front of you
const Phone: React.FC = () => (
  <svg width={700} height={420} viewBox="0 0 700 420">
    <path d="M60,330 L170,90 H530 L640,330 Z" fill="#2a3150" stroke="#9aa3bd" strokeWidth={5} strokeLinejoin="round" />
    <rect x={270} y={120} width={160} height={60} rx={8} fill="#7fd1ff" opacity={0.85} />
    {Array.from({length: 5}, (_, r) => Array.from({length: 9}, (_, c) => <circle key={`${r}-${c}`} cx={250 + c * 25} cy={220 + r * 16} r={4} fill="#9aa3bd" />))}
    {[0, 1, 2].map(i => <rect key={i} x={240 + i * 80} y={300} width={60} height={20} rx={6} fill="#5ad19a" />)}
    <circle cx={150} cy={300} r={10} fill="#9aa3bd" /><circle cx={550} cy={300} r={10} fill="#9aa3bd" />
    <rect x={60} y={330} width={580} height={24} rx={6} fill="#1b2038" stroke="#9aa3bd" strokeWidth={3} />
  </svg>
);
const IO_BOXES: [string, number, string][] = [['Speaker', 160, 'out'], ['Display', 460, 'out'], ['Buttons', 760, 'in'], ['Microphone', 1060, 'in'], ['Connectors', 1460, 'back']];
/** Animation S11-2: a plain conference phone shatters (shatter) and drifts apart; the pieces land on
    the pad as input and output boxes; a dashed ADC box; driver and object tags; the end card. */
export const S1102: React.FC = () => {
  const S = useS();
  const shT = S.on('shatter') ? (S.f - S.at('shatter')) / 30 : 0;
  const phoneO = S.on('shatter') ? 1 - S.lin('shatter', 30, 50) : 1;
  const boxesP = (i: number) => S.sp('io', i * 10, {damping: 14});
  const endP = S.ease('end', 24);
  const letter = S.lin('end', 50, 30);
  return (
    <>
      <H color={P.sw}>Try it on what is in front of you</H>
      <div style={{opacity: 1 - endP}}>
        {phoneO > 0 ? (
          <>
            <Fx x={410} y={240} w={1100} h={640} style={{opacity: phoneO}} effects={S.on('shatter') ? [shatter({time: shT * 0.8, pattern: 'glass', repetitions: 12, strength: 2.2, gravity: 0, viscosity: 0.5, rotationSpeed: 0.12, radius: 0.5, seed: 9})] : []}>
              <div style={{position: 'absolute', left: 200, top: 140}}><Phone /></div>
            </Fx>
            {!S.on('shatter') ? <Illus x={810} y={820} t="a conference phone, for example" at="phone" /> : null}
          </>
        ) : null}
        {S.on('io') ? (
          <>
            <Pad x={100} y={250} w={1720} h={720} o={S.lin('io', 14)} />
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              {IO_BOXES.map(([t, x], i) => boxesP(i) > 0.5 ? <path key={t} d={`M${x + 120},780 V${S.on('drivers') ? 630 : 410}`} stroke={P.paper} strokeWidth={3} strokeDasharray="8 7" opacity={0.7} /> : null)}
            </svg>
            <DBox id="proc" r={[660, 300, 600, 110]} st={{t: 'Processor', o: S.lin('io', 14, 20), s: 30}} />
            {IO_BOXES.map(([t, x, k], i) => (
              <div key={t} style={{position: 'absolute', left: x, top: lerp(500, 780, boxesP(i)), opacity: clamp01(boxesP(i) * 2)}}>
                <DBox id={t} r={[0, 0, 240, 100]} st={{t, c: k === 'out' ? P.sw : k === 'in' ? C.teal : P.hw, sub: k === 'back' ? 'every one on the back' : k}} />
                {S.on('drivers') ? <div style={{position: 'absolute', left: 70, top: 108, ...mono(20, '#0b1020'), background: P.cu, borderRadius: 8, padding: '2px 12px', opacity: S.lin('drivers', 10, i * 5)}}>driver</div> : null}
              </div>
            ))}
            {S.on('mic') ? (
              <div style={{position: 'absolute', left: 1200, top: 650, width: 230, height: 100, borderRadius: 14, border: `3px dashed ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', transform: `scale(${S.sp('mic')})`, ...txt(22, 800, C.gold)}}>analog-to-digital converter?</div>
            ) : null}
            {S.on('mic') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d="M1300,800 C1330,800 1330,770 1340,750" stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" fill="none" /></svg> : null}
            {S.on('drivers') ? [['Audio', 300], ['User interface', 700], ['Network', 1100]].map(([t, x], i) => (
              <div key={t as string} style={{position: 'absolute', left: x as number, top: 540, opacity: S.lin('drivers', 12, 20 + i * 8)}}>
                <DBox id={t as string} r={[0, 0, 260, 90]} st={{t: t as string, s: 26}} />
                <div style={{position: 'absolute', left: 80, top: -30, ...mono(20, '#0b1020'), background: P.sw, borderRadius: 8, padding: '2px 12px'}}>object</div>
              </div>
            )) : null}
            {S.on('drivers') ? <Illus x={140} y={920} t="objects: for example" /> : null}
            {S.on('drivers', 60) ? <div style={{position: 'absolute', left: 1460, top: 440, width: 330, ...txt(26, 800, C.gold), opacity: S.lin('drivers', 12, 60)}}>not perfect detail: break it into pieces</div> : null}
          </>
        ) : null}
      </div>
      {endP > 0 ? (
        <div style={{opacity: endP}}>
          <Pad x={260} y={240} w={1400} h={640} />
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <text x={960} y={560} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={140} fill={rgba(C.text, clamp01(letter * 1.6 - 0.6))} stroke={P.paper} strokeWidth={2.5} strokeDasharray="700 700" strokeDashoffset={700 * (1 - letter)}>
              Sketches Are <tspan fill={rgba(C.gold, clamp01(letter * 1.6 - 0.6))}>Cheap</tspan>
            </text>
          </svg>
          <div style={{position: 'absolute', left: 260, top: 350, width: 1400, textAlign: 'center', ...txt(40, 600, C.dim), opacity: S.lin('end', 16, 6)}}>Built for one job, drawn from four sides.</div>
          <Pencil x={letter < 1 ? lerp(360, 1560, letter) : 1500} y={letter < 1 ? 500 + 20 * Math.sin(S.f / 1.6) : 720} a={letter < 1 ? -60 : -8} s={1.1} />
        </div>
      ) : null}
    </>
  );
};
