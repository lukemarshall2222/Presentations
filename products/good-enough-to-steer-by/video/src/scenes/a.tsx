// S0 Cold open and S1 What things cost.
import React from 'react';
import {C, FONT, HAND, MONO, SERIF, H, In, T, rgba, useS, interpolate, CL} from '../kit';
import {Illus} from '../fx';
import {V} from '../values';
import {Room, Lamp, Sheet, SandGlass, Slate, Chalk, BulkLamp, BellClock, ShipBell, Panel, BrassTag, Ink, Print, Shadow, Parch} from '../world';
import {Reckoning, Code, Fm, Lbl, Note, R, gen, ez, li, since, span, lerp, clamp01, smooth} from '../motifs';

// ================================================================ S0001 Lamplight on the chart table
// The room in the dark; the lamp's light finds each instrument as it is named; the log book falls open and the title is inked.
export const S0001: React.FC = () => {
  const S = useS();
  const swing = 5 * Math.sin((S.f / 30) * 1.7) * (1 - 0.6 * ez(S, 'open', 40));
  // where the light falls: the room, the almanac, the dividers, the slide rule, the log book
  const spots: [string, number, number, number][] = [['room', 960, 520, 1400], ['tables', 375, 700, 420], ['dividers', 1570, 880, 360], ['rule', 880, 990, 420], ['log', 1030, 790, 480]];
  let sp: [number, number, number] = [960, 520, 1400];
  for (let i = 1; i < spots.length; i++) {
    const p = ez(S, spots[i][0], 22);
    const a = sp, b = spots[i];
    sp = [lerp(a[0], b[1], p), lerp(a[1], b[2], p), lerp(a[2], b[3], p)];
  }
  const open = ez(S, 'open', 22);
  // camera: push in to the log book once it is open
  const zoom = ez(S, 'open', 40, 18);
  const z = lerp(1, 2.55, zoom), cx = lerp(960, 1030, zoom), cy = lerp(540, 790, zoom);
  const tx = 960 - cx * z, ty = 560 - cy * z;
  // the title, inked letter by letter after the push-in
  const title = 'Good Enough to Steer By';
  const ink = clamp01(since(S, 'open', 44) / 50);
  const items: [string, string][] = [['+', 'fast'], ['×', 'fairly fast'], ['÷', 'slow'], ['floating point, without an FPU', 'very slow']];
  return <>
    <div style={{position: 'absolute', inset: 0, transform: `translate(${tx}px,${ty}px) scale(${z})`, transformOrigin: '0 0'}}>
      <Room swing={swing} spot={[sp[0], sp[1]]} spotR={sp[2]} logOpen={open} dim={0.72 - 0.35 * zoom} />
    </div>
    {/* the title, inked across both pages */}
    {ink > 0 ? <div style={{position: 'absolute', left: 230, top: 330, width: 1460, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 132, color: C.ink, whiteSpace: 'nowrap',
      clipPath: `inset(0 ${100 - ink * 100}% 0 0)`}}>{title}</div> : null}
    {items.map(([op, w], i) => S.on('adds', i * 14) ? (
      <div key={i} style={{position: 'absolute', left: [290, 640, 1000, 290][i], top: i < 3 ? 560 : 650, opacity: li(S, 'adds', 10, i * 14), fontFamily: HAND, fontSize: 46, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap'}}>
        <span style={{fontFamily: i < 3 ? SERIF : HAND, fontWeight: 700, fontSize: i < 3 ? 54 : 46, color: i < 3 ? C.ink : '#7a1f18'}}>{op}{i < 3 ? '' : ':'}</span>&nbsp;{i === 3 ? '\u00a0\u00a0' : ''} {w}{i < 2 ? <span style={{color: rgba(C.ink, 0.4)}}>&nbsp;&nbsp;·</span> : null}
      </div>) : null)}
    <Illus x={100} y={960} t="illustration" at="room" />
  </>;
};

// ================================================================ S0002 Pencilled fixes (Rough.js)
// A strip of chart paper with a log scale in kilograms and a brass star at the true mass. Each answer gets its own lane and is
// pencilled on as a fix: a dot inside a circle the size of the precision it claims.
const D0 = -34.2, D1 = -26.2, SX0 = 700, SX1 = 1660;
const sx = (d: number) => SX0 + ((d - D0) / (D1 - D0)) * (SX1 - SX0);
export const S0002: React.FC = () => {
  const S = useS();
  const L = V.electronLog as number[], tr = V.electronTrue as number;
  const Y0 = 400, RH = 122;                      // lanes start under the scale; one lane per answer
  const ly = (i: number) => Y0 + 60 + i * RH;
  const star = sx(tr);
  const pen = {roughness: 1.3, stroke: C.ink, strokeWidth: 3.4, bowing: 1.2};
  const dec = sx(1) - sx(0);
  const fixes: [number, number][] = [[1745, 7], [sx(L[1]), 0.5 * dec], [sx(L[2]), 14], [sx(L[3]), 14], [sx(L[4]), 14]];
  const fade = li(S, 'buy', 18);
  const rows: [string, string][] = [
    [V.electron[0].replace(' kg', ''), 'accurate: no · precise: absurdly'],
    ['10⁻³⁰', 'accurate: roughly · precise: no'],
    ['9.109 × 10⁻³¹', 'accurate: yes · precise: yes'],
    ['9.1090000001 × 10⁻³¹', 'accurate: same · precise: uselessly'],
    ['(9.1092 ± 0.0002) × 10⁻³¹', 'best: it knows its limits'],
  ];
  const order = ['f1', 'f2', 'f3', 'f4', 'f5'];
  const strip = ez(S, 'mass', 16);
  return <>
    <H>A good answer knows its limits</H>
    <Lbl at="acc" x={1080} y={140} s={32}><b style={{color: C.brassL}}>accuracy</b>: how right you are</Lbl>
    <Lbl at="prec" x={1080} y={200} s={32}><b style={{color: C.brassL}}>precision</b>: how many digits you write</Lbl>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <g opacity={strip}>
        <Shadow x={SX0 - 40} y={Y0 - 110} w={SX1 - SX0 + 80} h={RH * 5 + 190} r={3} />
        <rect x={SX0 - 40} y={Y0 - 110} width={SX1 - SX0 + 80} height={RH * 5 + 190} fill="url(#w-paper)" />
        {/* the strip runs on past its torn right edge */}
        <path d={`M ${SX1 + 40} ${Y0 - 110} ${Array.from({length: 16}, (_, k) => `l ${k % 2 ? -12 : 12} ${(RH * 5 + 190) / 16}`).join(' ')} L ${SX1 + 60} ${Y0 + RH * 5 + 80} L ${SX1 + 60} ${Y0 - 110} Z`} fill="#1b120e" />
        <text x={SX0 - 20} y={Y0 - 76} fontFamily={FONT} fontWeight={800} fontSize={22} fill={rgba(C.ink, 0.6)} letterSpacing={2}>KILOGRAMS · LOG SCALE</text>
        <line x1={SX0} x2={SX1} y1={Y0} y2={Y0} stroke={C.ink} strokeWidth={3} />
        {Array.from({length: 8}, (_, i) => { const d = -34 + i, px = sx(d); return <g key={i}>
          <line x1={px} x2={px} y1={Y0 - 14} y2={Y0 + 14} stroke={C.ink} strokeWidth={3} />
          {Array.from({length: 8}, (_, j) => { const q = sx(d + Math.log10(j + 2)); return q < SX1 ? <line key={j} x1={q} x2={q} y1={Y0 - 7} y2={Y0 + 7} stroke={C.ink} strokeWidth={1.5} /> : null; })}
          <text x={px} y={Y0 - 26} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={30} fill={C.ink}>10<tspan dy={-12} fontSize={21}>{d}</tspan></text>
        </g>; })}
        {/* lanes, and the true value carried down through them */}
        {[0, 1, 2, 3, 4].map(i => <line key={i} x1={SX0 - 20} x2={SX1 + 20} y1={ly(i)} y2={ly(i)} stroke={rgba(C.blue, 0.28)} strokeWidth={1.5} />)}
        <line x1={star} x2={star} y1={Y0 + 24} y2={ly(4) + 50} stroke={rgba(C.brassD, 0.55)} strokeWidth={2} strokeDasharray="8 8" />
        <g transform={`translate(${star},${Y0})`}>
          <path d={Array.from({length: 10}, (_, i) => { const r = i % 2 ? 10 : 24, a = -Math.PI / 2 + i * Math.PI / 5; return `${i ? 'L' : 'M'} ${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join(' ') + ' Z'} fill="url(#w-brassR)" stroke="#6e5018" strokeWidth={2} />
        </g>
      </g>
      {fixes.map(([fx, r], i) => {
        if (!S.on(order[i])) return null;
        const t = ez(S, order[i], 22), o = i === 4 ? 1 : 1 - 0.8 * fade, fy = ly(i), col = i === 4 ? C.blue : C.ink;
        return <g key={i} opacity={o}>
          <circle cx={fx} cy={fy} r={i === 0 ? 5 : 5} fill={i === 0 ? C.text : col} opacity={t} />
          <R d={gen.circle(fx, fy, 2 * r, {...pen, seed: 7 + i, stroke: i === 0 ? C.text : col})} t={t} />
          {i === 4 ? <>
            <R d={gen.linearPath([[fx - 52, fy], [fx - 16, fy]], {...pen, seed: 31, stroke: col})} t={ez(S, order[i], 12, 12)} />
            <R d={gen.linearPath([[fx + 16, fy], [fx + 52, fy]], {...pen, seed: 34, stroke: col})} t={ez(S, order[i], 12, 12)} />
            <R d={gen.linearPath([[fx - 52, fy - 14], [fx - 52, fy + 14]], {...pen, seed: 32, stroke: col})} t={ez(S, order[i], 10, 20)} />
            <R d={gen.linearPath([[fx + 52, fy - 14], [fx + 52, fy + 14]], {...pen, seed: 33, stroke: col})} t={ez(S, order[i], 10, 20)} />
          </> : null}
        </g>;
      })}
      {S.on('f1') ? <g opacity={ez(S, 'f1', 16) * (1 - 0.8 * fade)}>
        <R d={gen.linearPath([[SX1 - 120, ly(0)], [SX1 + 10, ly(0)]], {...pen, seed: 41})} t={ez(S, 'f1', 14, 6)} />
        <R d={gen.linearPath([[SX1 - 10, ly(0) - 12], [SX1 + 10, ly(0)], [SX1 - 10, ly(0) + 12]], {...pen, seed: 42})} t={ez(S, 'f1', 8, 16)} />
        <text x={SX1 - 130} y={ly(0) + 9} textAnchor="end" fontFamily={HAND} fontWeight={700} fontSize={28} fill={C.ink}>31 decades on, off the strip</text>
      </g> : null}
    </svg>
    {/* the answers, one per lane */}
    {rows.map(([v, verdict], i) => S.on(order[i]) ? (
      <div key={i} style={{position: 'absolute', left: 100, top: ly(i) - 50, width: 560, height: 100, opacity: li(S, order[i], 12) * (i === 4 ? 1 : 1 - 0.55 * fade), fontFamily: FONT, color: C.text}}>
        <div style={{fontFamily: SERIF, fontSize: 44, fontWeight: 600, whiteSpace: 'nowrap', color: i === 4 ? '#a9cbe0' : C.text}}>{v} <span style={{fontSize: 32, color: C.dim}}>kg</span></div>
        <div style={{fontSize: 27, whiteSpace: 'nowrap', color: i === 4 ? C.brassL : C.dim, fontStyle: 'italic', fontWeight: i === 4 ? 700 : 500}}>{verdict}</div>
      </div>) : null)}
  </>;
};

// ================================================================ S0101 Four sand glasses
// A shelf of sand glasses, one per kind of operation; each is turned as it is named and its sand runs for as long as it costs.
type Glass = {k: string; tag: string; H: number; x: number; cue: string; run: number; cap: string; cap2?: string};
export const S0101: React.FC = () => {
  const S = useS();
  const G0: Glass[] = [
    {k: 'add', tag: '+ ≫', H: 230, x: 250, cue: 'add', run: 26, cap: '+ − and shifts:', cap2: 'fast'},
    {k: 'mul', tag: '×', H: 300, x: 560, cue: 'mul', run: 48, cap: '×: between,', cap2: 'nearer +'},
    {k: 'div', tag: '÷', H: 420, x: 940, cue: 'div', run: 170, cap: '÷: slow, often', cap2: 'a library call'},
    {k: 'flt', tag: 'float', H: 590, x: 1420, cue: 'float', run: 2000, cap: 'no FPU: slowest,', cap2: 'a large library'},
  ];
  const base = 800;
  // the signal processor: the × glass slides over to the + glass and the two become one
  const fuse = ez(S, 'dsp', 26);
  return <>
    <H>The price list</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <rect x={110} y={base} width={1560} height={26} fill="url(#w-mah)" stroke="#1d0d08" strokeWidth={2} />
      <rect x={110} y={base + 26} width={1560} height={14} fill="#000" opacity={0.35} />
      {G0.map((g, i) => {
        const turn = ez(S, g.cue, 14);
        const run = clamp01((since(S, g.cue, 14)) / g.run);
        const rot = S.on(g.cue) && turn < 1 ? 180 * turn : 0;
        const top = !S.on(g.cue) ? 0 : turn < 1 ? 0 : 1 - run;
        let x = g.x;
        if (g.k === 'mul') x = lerp(g.x, 405, fuse);
        if (g.k === 'add') x = lerp(g.x, 405, fuse);
        const o = g.k === 'add' ? 1 - fuse : 1;
        const tag = g.k === 'mul' && fuse > 0.6 ? '× +' : g.tag;
        return <g key={g.k} opacity={o}>
          <SandGlass x={x} y={base - g.H - 6} H={g.H} top={top} flowing={S.on(g.cue) && turn >= 1 && run < 1} rot={rot} tag={undefined} />
          <BrassTag x={x} y={base + 62} t={tag} s={30} />
        </g>;
      })}
    </svg>
    {G0.map((g, i) => {
      const x = g.k === 'add' ? lerp(g.x, 405, fuse) : g.k === 'mul' ? lerp(g.x, 405, fuse) : g.x;
      const hide = g.k === 'add' ? fuse : g.k === 'mul' ? fuse : 0;
      return <React.Fragment key={g.k}>
        {hide < 1 ? <Lbl at={g.cue} d={14} x={x} y={base + 96} s={30} center back={false} style={{opacity: 1 - hide, textAlign: 'center', color: C.text}}>{g.cap}<br />{g.cap2}</Lbl> : null}
      </React.Fragment>;
    })}
    <Lbl at="dsp" d={20} x={405} y={base + 96} s={30} center back={false} style={{textAlign: 'center', color: C.brassL}}>on a signal processor,<br />× and + are one instruction</Lbl>
    <Lbl at="lib" x={940} y={base - 520} s={30} center c={C.text}><span style={{fontFamily: MONO}}>a / b</span> → a library call</Lbl>
    {S.on('hide') ? <Reckoning t={{}} o={ez(S, 'hide', 16)} /> : null}
    <Illus x={100} y={250} t="glass sizes: illustration" at="add" />
  </>;
};

// ================================================================ S0102 Eight bells
// The percent sign lifts like a hatch over a long division; then three bulkhead lamps show the counter's low bits and the clock strikes eight bells.
export const S0102: React.FC = () => {
  const S = useS();
  const hatch = ez(S, 'div', 14) * (1 - ez(S, 'eight', 12));
  const swapped = S.on('eight', 10);
  // the counter runs 0..99 from {bits}, reaching 99 just after {thirteen}
  const f0 = S.at('bits'), f1 = S.at('thirteen', 50);
  const i = S.on('bits') ? Math.min(99, Math.floor((100 * (S.f - f0)) / (f1 - f0))) : 0;
  const strikes = S.on('bits') ? (V.bells.and7 as number[]).filter(v => v <= i).length : 0;
  const lastStrike = (V.bells.and7 as number[]).filter(v => v <= i).pop() ?? -1;
  const fStrike = f0 + (lastStrike * (f1 - f0)) / 100;
  const ring = S.on('bits') && lastStrike >= 0 ? Math.exp(-(S.f - fStrike) / 6) * Math.sin((S.f - fStrike) * 1.3) * 18 : 0;
  // the long division on the slate, worked slowly: 47 ÷ 10
  const steps = ['10 ) 47', '    40', '    ‾‾', '     7', '= 4 r 7'];
  const sd = since(S, 'div', 16);
  return <>
    <H>A division in a percent sign</H>
    {/* the code line, with its percent sign as a hatch */}
    <div style={{position: 'absolute', left: 110, top: 300, width: 860}}>
      <div style={{background: `linear-gradient(180deg, #f4ead0, ${C.paper2})`, borderRadius: 6, padding: '18px 28px', boxShadow: '0 14px 34px rgba(0,0,0,0.55)', borderLeft: `6px solid ${C.brass}`, fontFamily: MONO, fontSize: 52, whiteSpace: 'pre', color: C.ink, position: 'relative'}}>
        {!swapped ? <span><span style={{color: '#8c3a22', fontWeight: 700}}>if</span> ((i <span style={{display: 'inline-block', transformOrigin: '0% 100%', transform: `perspective(400px) rotateX(${-75 * hatch}deg)`, color: C.red, fontWeight: 700}}>%</span> <span style={{color: C.blue}}>10</span>) == <span style={{color: C.blue}}>0</span>)</span>
          : <span style={{opacity: li(S, 'eight', 10, 10)}}><span style={{color: '#8c3a22', fontWeight: 700}}>if</span> (!(i <span style={{color: '#2f5a2c', fontWeight: 700}}>&amp;</span> <span style={{color: C.blue}}>0x07</span>))</span>}
      </div>
    </div>
    {/* under the hatch: a slate with the long division, worked a figure at a time */}
    {hatch > 0.02 ? <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: Math.min(1, hatch * 1.4)}}>
      <Slate x={200} y={470} w={520} h={330}>
        {steps.map((t, k) => sd > 4 + k * 18 ? <Chalk key={k} x={60} y={70 + k * 58} s={50}>{t}</Chalk> : null)}
        <Chalk x={40} y={316} s={26} o={0.7}>i = 47: a division, every time round</Chalk>
      </Slate>
    </svg> : null}
    {S.on('eight', 10) ? <Lbl at="eight" d={10} x={130} y={460} s={30} back={false} c={C.dim}>every <b style={{color: C.text}}>8th</b> instead of every 10th: <b style={{color: C.text}}>8</b> is a power of two</Lbl> : null}
    {/* the bulkhead: three lamps for the lowest three bits, the clock and its bell */}
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Panel x={1000} y={250} w={720} h={560} />
      <BellClock x={1160} y={400} r={92} h={8} m={0} />
      <ShipBell x={1540} y={300} s={1.05} swing={ring} />
      {[2, 1, 0].map((b, k) => <BulkLamp key={b} x={1150 + k * 210} y={650} r={48} on={S.on('bits') ? ((i >> b) & 1) : 0} label={`bit ${b}`} />)}
    </svg>
    <Lbl at="bits" x={1360} y={850} s={34} center><span style={{fontFamily: MONO}}>i = {String(i).padStart(2, ' ')}</span> <span style={{color: C.dim}}>·</span> <span style={{fontFamily: MONO}}>{i.toString(2).padStart(7, '0')}</span></Lbl>
    {/* the tally of strikes, and the two print lists */}
    {S.on('bits') ? <div style={{position: 'absolute', left: 110, top: 600, width: 860, fontFamily: FONT, color: C.text}}>
      <div style={{fontSize: 30, fontWeight: 700, color: C.dim, marginBottom: 6}}>eight bells, tallied</div>
      <div style={{fontFamily: SERIF, fontSize: 58, fontWeight: 700, letterSpacing: 4, color: C.brassL, height: 74}}>{'|'.repeat(strikes)}</div>
    </div> : null}
    <Note at="thirteen" x={110} y={790} s={30}>
      <div><b>every 10th:</b> 0, 10 … 90 → <b>10</b> prints</div>
      <div><b>every 8th:</b> 0, 8 … 96 → <b style={{color: '#2f5a2c'}}>{(V.bells.and7 as number[]).length}</b> prints</div>
    </Note>
    {S.on('div') ? <Reckoning t={{div: swapped ? 0 : 1, add: swapped ? 1 : 0}} o={ez(S, 'div', 12)} /> : null}
  </>;
};

// ================================================================ S0103 Sliding columns
// A ruled ledger with columns 32 to 1. 5 slides three columns left and reads 40; 45 slides three right and its last three digits fall into the gutter.
export const S0103: React.FC = () => {
  const S = useS();
  const cols = V.shift.cols as number[];
  const SX = 100, X0 = 330, CW = 112, Y1 = 520, Y2 = 760, gutter = X0 + 6 * CW;
  const colX = (k: number) => X0 + k * CW + CW / 2;
  const left = ez(S, 'shl', 26, 6), right = ez(S, 'shr', 26, 6), fall = ez(S, 'five', 30);
  const aBits = (V.shift.aBits as string).split(''), bBits = (V.shift.bBits as string).split('');
  const r1 = aBits.map((b, j) => ({b, x: colX(3 + j) - 3 * CW * left}));
  const zeros = [0, 1, 2].map(j => ({x: colX(3 + j), y: Y1 - 80 * (1 - ez(S, 'shl', 14, 26 + j * 4)), o: li(S, 'shl', 8, 26 + j * 4)}));
  const r2 = bBits.map((b, j) => ({b, x: colX(j) + 3 * CW * right, gone: j >= 3}));
  const val1 = left >= 1 ? V.shift.aOut : V.shift.a, val2 = right >= 1 ? V.shift.bOut : V.shift.b;
  return <>
    <H>Shift instead of multiply</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Sheet x={SX} y={300} w={gutter - SX + 14} h={600} seed="ledger" border={false}>
        <line x1={14} x2={gutter - SX} y1={110} y2={110} stroke={rgba(C.ink, 0.6)} strokeWidth={2.5} />
        <text x={(X0 - SX) / 2} y={80} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={500} fontSize={34} fill={rgba(C.ink, 0.7)}>value</text>
        {cols.map((c, k) => <g key={c}>
          <text x={colX(k) - SX} y={80} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={42} fill={S.on('choose') ? '#8a6a24' : C.ink}>{c}</text>
          <line x1={X0 + k * CW - SX} x2={X0 + k * CW - SX} y1={24} y2={580} stroke={rgba(C.ink, k ? 0.22 : 0.5)} strokeWidth={k ? 1.5 : 2.5} />
        </g>)}
        {[Y1 + 40, Y2 + 40].map(yy => <line key={yy} x1={20} x2={gutter - SX} y1={yy - 300} y2={yy - 300} stroke={rgba(C.blue, 0.35)} strokeWidth={1.5} />)}
      </Sheet>
      {/* the gutter: past the page's edge, the binding */}
      <rect x={gutter + 14} y={290} width={150} height={620} fill="#000" opacity={0.4} />
      <line x1={gutter + 14} x2={gutter + 14} y1={300} y2={900} stroke="#6d5a3a" strokeWidth={4} />
      <text x={gutter + 90} y={940} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.dim}>the gutter</text>
      {/* the decimal reading of each row */}
      <text x={(X0 + SX) / 2} y={Y1} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={70} fill={left >= 1 ? C.blue : C.ink}>{val1}</text>
      {S.on('shr') ? <text x={(X0 + SX) / 2} y={Y2} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={70} fill={right >= 1 ? C.blue : C.ink} opacity={li(S, 'shr', 10)}>{val2}</text> : null}
      {r1.map((d, j) => <text key={'a' + j} x={d.x} y={Y1} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={84} fill={C.ink}>{d.b}</text>)}
      {S.on('shl', 26) ? zeros.map((z, j) => <text key={'z' + j} x={z.x} y={z.y} opacity={z.o} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={84} fill={C.blue}>0</text>) : null}
      {S.on('shr') ? r2.map((d, j) => {
        const off = d.gone && right > 0.5;
        const dy = off ? 120 * fall * fall : 0, rot = off ? 40 * fall * (j - 3.5) : 0, o = off ? 1 - 0.6 * fall : 1;
        return <text key={'b' + j} transform={`translate(${d.x},${Y2 + dy}) rotate(${rot})`} opacity={o * li(S, 'shr', 10)} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={84} fill={off ? C.red : C.ink}>{d.b}</text>;
      }) : null}
    </svg>
    <Code at="shl" d={30} x={1230} y={330} s={40} text={`${V.shift.a} << 3 = ${V.shift.aOut}`} tag="× 8" />
    <Code at="five" d={6} x={1230} y={560} s={40} text={`${V.shift.b} >> 3 = ${V.shift.bOut}`} tag="÷ 8" />
    <Lbl at="five" d={16} x={1230} y={660} s={28} c={C.dim} back={false}>rounded down; {V.shift.b} ÷ 8 = {V.shift.exact}</Lbl>
    <Code at="define" x={1230} y={790} s={40} text={'#define STEP 8'} />
    <Lbl at="define" d={8} x={1230} y={890} s={28} c={C.dim} back={false}>the compiler can see the number</Lbl>
    {S.on('shl') ? <Reckoning t={{add: 1 + (S.on('shr') ? 1 : 0)}} o={1} /> : null}
  </>;
};
