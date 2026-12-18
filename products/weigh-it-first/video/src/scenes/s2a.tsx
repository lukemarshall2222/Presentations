// RAM, first half (S0201 to S0205): the lid pocket.
import React from 'react';
import {checkerboard} from '@remotion/effects/checkerboard';
import {C, FONT, H, HAND, MONO, Svg, rgba, useS, Ring, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {V, n} from '../values';
import {Bullets, ForEx, Lab, MapLines, Pane, clamp01, ez, lerp, li, since, smooth, span} from '../motifs';
import {Cutaway, Glove, KScale, List, LidPocket, PackSide, PineCone, Pouch, Stone, STROKE, TentPole} from '../world';

const RAM = V.ram;

// ================================================================ S0201 Picked up on the way
const FINDS = [{x: 600, k: 'stone'}, {x: 900, k: 'cone'}, {x: 1180, k: 'glove'}];
const Find: React.FC<{k: string; x: number; y: number; s?: number; o?: number}> = ({k, x, y, s = 1, o = 1}) =>
  k === 'stone' ? <Stone x={x} y={y} s={s * 0.8} o={o} seed={2} /> : k === 'cone' ? <PineCone x={x} y={y} s={s * 0.8} o={o} /> : <Glove x={x} y={y} s={s * 0.8} a={-20} o={o} />;
export const S0201: React.FC = () => {
  const S = useS();
  const TY = 450, WS = 0.4;
  const walk = span(S, 'linker', 'rule');
  const wx = lerp(200, 1500, walk);
  const moving = S.on('linker') && !S.on('rule') ? 1 : 0;
  const step = (wx - 200) / 120;
  const pick = FINDS.map(fd => clamp01((wx - (fd.x - 40)) / 70));
  const nPicked = pick.filter(p => p >= 1).length;
  const putBack = ez(S, 'rule', 30, 36);
  const lidPt = (x: number) => ({x: x - 90 * WS, y: TY - 580 * WS});
  // the close-up: the lid pocket on the kitchen scale
  const PX = 470, PY = 740, PS = 1.9;
  const inPocket = (i: number) => ({x: PX + (-46 + i * 46) * PS, y: PY - 58 * PS});
  const extra = nPicked > 0 && putBack < 1;
  return <>
    <H>A crash is worse than an error</H>
    <Svg>
      {/* a short stretch of trail */}
      <path d={`M 110 ${TY + 4} C 500 ${TY - 6}, 900 ${TY + 10}, 1820 ${TY}`} fill="none" stroke="#3a3328" strokeWidth={10} strokeLinecap="round" />
      {[160, 420, 760, 1040, 1330, 1640].map((g, i) => <path key={i} d={`M ${g} ${TY - 2} l 6 -16 m 4 16 l 4 -12 m 4 12 l 6 -14`} stroke="#4f5a22" strokeWidth={3} fill="none" />)}
      {FINDS.map((fd, i) => {
        const p = smooth(pick[i]);
        if (p >= 1) return null;
        const to = lidPt(wx);
        return <Find key={i} k={fd.k} x={lerp(fd.x, to.x, p)} y={lerp(TY - 18, to.y, p) - Math.sin(Math.PI * p) * 70} s={lerp(1, 0.5, p)} />;
      })}
      <PackSide x={wx} y={TY} s={WS} step={step} walking={moving}
        lidItems={<g opacity={1 - putBack}>{FINDS.map((fd, i) => pick[i] >= 1 ? <Find key={i} k={fd.k} x={-120 + i * 34} y={-600} s={0.9} /> : null)}</g>} />
      {/* close-up: the lid pocket weighed */}
      <KScale x={PX} y={PY + 70} s={1.15} value={extra ? `${n(RAM.size)}+?` : RAM.size} tone={extra ? 'bad' : 'ok'} unit={extra ? '' : 'B'} />
      <LidPocket x={PX} y={PY} s={PS} />
      {FINDS.map((fd, i) => {
        if (pick[i] < 1) return null;
        const p0 = inPocket(i);
        const dx = (100 + i * 75 - p0.x) * putBack, dy = (930 - p0.y) * putBack - Math.sin(Math.PI * putBack) * 120;
        return <Find key={i} k={fd.k} x={p0.x + dx} y={p0.y + dy} s={1.3} />;
      })}
      {/* the rule card pinned to the lid */}
      {S.on('rule') ? <g transform={`translate(${PX},${PY - 30}) rotate(-3)`} opacity={li(S, 'rule', 10)}>
        <rect x={-215} y={-20} width={430} height={64} rx={6} fill={C.paper} stroke={STROKE} strokeWidth={2.5} />
        <circle cx={0} cy={-12} r={8} fill={C.red} stroke={STROKE} strokeWidth={2} />
        <text x={0} y={22} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={26} fill={C.ink}>nothing picked up on the way</text>
      </g> : null}
    </Svg>
    <List x={860} y={560} w={330} lines={[{name: 'RAM', w: `${n(RAM.size)} B`}]} tick={putBack >= 1 ? [0] : []} />
    {extra ? <Lab x={1025} y={720} s={24} c={C.red} anchor="m" o={li(S, 'crash', 10)}>list and scale disagree</Lab> : null}
    {putBack >= 1 ? <Lab x={1025} y={720} s={24} c={C.mossL} anchor="m">they agree again</Lab> : null}
    <Bullets x={1260} y={560} w={600} s={28} gap={18} items={[
      {at: 'linker', t: 'out of code space: the linker tells you'},
      {at: 'crash', t: 'out of RAM: random crashes', c: C.red},
      {at: 'rule', t: <>no <span style={{fontFamily: MONO}}>malloc</span>: every byte shows in the map</>},
    ]} />
    <Illus x={1600} y={968} />
  </>;
};

// ================================================================ shared: thirty loops on the side of the pack
const HX0 = 210, LW = 50, HY = 600;
const hx = (loop: number) => HX0 + loop * LW; // left edge of loop `loop` (0-based)
const HeapStrap: React.FC = () => <g>
  <rect x={150} y={HY - 120} width={1620} height={250} rx={60} fill={C.moss} stroke={STROKE} strokeWidth={4} opacity={0.5} />
  <rect x={HX0 - 18} y={HY - 22} width={30 * LW + 36} height={44} rx={10} fill={C.webbing} stroke={STROKE} strokeWidth={3} />
  {Array.from({length: 30}, (_, i) => <g key={i}>
    <path d={`M ${hx(i) + 8} ${HY - 22} Q ${hx(i) + LW / 2} ${HY - 50} ${hx(i) + LW - 8} ${HY - 22}`} fill="none" stroke="#3a413c" strokeWidth={8} />
    <line x1={hx(i)} x2={hx(i)} y1={HY - 22} y2={HY + 22} stroke="#141a17" strokeWidth={2} />
    <text x={hx(i) + LW / 2} y={HY + 58} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={C.dim}>{i + 1}</text>
  </g>)}
</g>;
/** An item clipped over loops a .. a + len - 1. */
const Clip: React.FC<{a: number; len: number; c: string; label: string; dy?: number; o?: number}> = ({a, len, c, label, dy = 0, o = 1}) =>
  <Pouch x={hx(a) + len * LW / 2} y={HY - 64 + dy} w={len * LW - 8} h={84} c={c} label={label} ls={26} o={o} />;
const TEN = '#d9b779', FIVE = '#9cc9c0';

// ================================================================ S0202 Thirty loops (pause)
export const S0202: React.FC = () => {
  const S = useS();
  const tenIn = ez(S, 'ten', 16), fiveIn = ez(S, 'five', 16), tenOut = ez(S, 'free', 20), pole = ez(S, 'twenty', 24);
  const chips: {at: string; t: React.ReactNode}[] = [
    {at: 'heap', t: 'a heap of 30 bytes'},
    {at: 'ten', t: <span style={{fontFamily: MONO}}>ten = malloc(10)</span>},
    {at: 'five', t: <span style={{fontFamily: MONO}}>five = malloc(5)</span>},
    {at: 'free', t: <span style={{fontFamily: MONO}}>free(ten)</span>},
    {at: 'twenty', t: <span style={{fontFamily: MONO}}>malloc(20)?</span>},
  ];
  return <>
    <H>Pause: does it fit?</H>
    <div style={{position: 'absolute', left: 100, top: 200, display: 'flex', gap: 18, whiteSpace: 'nowrap'}}>
      {chips.map((c, i) => S.on(c.at) ? <div key={i} style={{opacity: li(S, c.at, 10), fontFamily: FONT, fontSize: 28, fontWeight: 700, color: i === 4 ? C.orange : C.text, background: 'rgba(12,17,15,0.85)', border: `1.5px solid ${rgba(i === 4 ? C.orange : C.dim, 0.4)}`, borderRadius: 10, padding: '8px 16px'}}>{c.t}</div> : null)}
    </div>
    <Svg>
      <g opacity={ez(S, 'heap', 16)}><HeapStrap /></g>
      {S.on('ten') && tenOut < 1 ? <Clip a={0} len={10} c={TEN} label="ten" dy={-(1 - tenIn) * 120 - tenOut * 160} o={Math.min(tenIn, 1 - tenOut)} /> : null}
      {S.on('five') ? <Clip a={10} len={5} c={FIVE} label="five" dy={-(1 - fiveIn) * 120} o={fiveIn} /> : null}
      {S.on('twenty') ? <g opacity={pole}>
        <TentPole x={960 - 10 * LW} y={HY - 240 - (1 - pole) * 40} len={20 * LW} />
        <text x={960} y={HY - 272 - (1 - pole) * 40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.text}>20 in a row</text>
      </g> : null}
    </Svg>
    <Ring x={1700} y={860} />
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0203 Broken into squares
export const S0203: React.FC = () => {
  const S = useS();
  const H_ = V.heap;
  // the pole tries the ten-loop gap, then the fifteen
  const tryAt = (k: string, d: number) => { const t = clamp01((S.f - S.at(k, d)) / 24); return Math.sin(Math.PI * t); };
  const t10 = tryAt('ten', 4), t15 = tryAt('fifteen', 30);
  const x1 = lerp(960 - 10 * LW, hx(0), ez(S, 'ten', 8));
  const x2 = lerp(x1, hx(15), ez(S, 'fifteen', 14, 14));
  const poleX = lerp(x2, 960 - 10 * LW, ez(S, 'null', 16));
  const poleDY = (S.on('fifteen', 30) ? t15 : t10) * 150;
  const failed = S.on('null');
  // checkerboard window: from {frag} to {costs}; cells shrink 4 → 2 → 1 → ½ loop as more items come and go
  const fragOn = S.on('frag') && !S.on('costs');
  const fk = Math.floor(since(S, 'frag') / 34);
  const cell = LW * [4, 2, 1, 0.5, 0.5][Math.max(0, Math.min(4, fk))];
  const fadeOut = clamp01((S.at('costs') - S.f) / 14) * clamp01(since(S, 'frag') / 10);
  const shuffle = Math.floor(since(S, 'frag') / 17);
  const offX = Math.floor(rnd('sh' + shuffle) * 4) * cell;
  const cleared = S.on('costs');
  const poolOn = S.on('pool');
  // the pool: six identical five-loop chunks that come and go in any order
  const CH = 5, NCH = 6;
  const chunkIn = (i: number) => {
    if (!S.on('instead')) return 0;
    const base = clamp01((S.f - S.at('instead', i * 6)) / 14);
    if (!poolOn) return base;
    const slot = Math.floor(since(S, 'pool') / 16);
    const out = slot > 0 && rnd(`p${slot}-${i}`) < 0.34 && slot < 13;
    return out ? 0.15 : 1;
  };
  return <>
    <H>Answer: no</H>
    <Svg>
      <HeapStrap />
      {/* the state left by the question: loops 11 to 15 used, ten free on the left, fifteen on the right */}
      {!cleared ? <Clip a={10} len={5} c={FIVE} label="five" /> : null}
      {S.on('ten') && !S.on('frag') ? <g opacity={li(S, 'ten', 8)}>
        <path d={`M ${hx(0) + 4} ${HY + 84} L ${hx(0) + 4} ${HY + 96} L ${hx(10) - 4} ${HY + 96} L ${hx(10) - 4} ${HY + 84}`} fill="none" stroke={C.paper} strokeWidth={3} />
        <text x={hx(5)} y={HY + 128} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.paper}>10 free</text>
      </g> : null}
      {S.on('fifteen') && !S.on('frag') ? <g opacity={li(S, 'fifteen', 8)}>
        <path d={`M ${hx(15) + 4} ${HY + 84} L ${hx(15) + 4} ${HY + 96} L ${hx(30) - 4} ${HY + 96} L ${hx(30) - 4} ${HY + 84}`} fill="none" stroke={C.paper} strokeWidth={3} />
        <text x={hx(22.5)} y={HY + 128} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.paper}>15 free</text>
      </g> : null}
      {!cleared ? <g>
        <TentPole x={poleX} y={HY - 240 + poleDY} len={20 * LW} red={(t10 > 0.6 || t15 > 0.6 || failed) ? 1 : 0} />
        {failed ? <g transform={`translate(${960},${HY - 160}) rotate(-6)`} opacity={li(S, 'null', 8)}>
          <rect x={-90} y={-34} width={180} height={60} rx={8} fill="none" stroke={C.red} strokeWidth={5} />
          <text x={0} y={12} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={38} fill={C.red}>NULL</text>
        </g> : null}
      </g> : null}
      {/* the pool */}
      {S.on('instead') ? Array.from({length: NCH}, (_, i) => { const p = chunkIn(i); return <Clip key={i} a={i * CH} len={CH} c={C.skyL} label="chunk" dy={-(1 - p) * 60} o={Math.max(0.12, p)} />; }) : null}
    </Svg>
    {/* the strap broken into squares of used and free, smaller and smaller */}
    {fragOn ? <Fx x={hx(0) - 18} y={HY - 112} w={30 * LW + 36} h={100} effects={[checkerboard({colors: [rgba(TEN, 0.92 * fadeOut), rgba('#0e1513', 0.9 * fadeOut)], cellSize: cell, offsetX: offX, maskToSourceAlpha: true})]}>
      <svg width={30 * LW + 36} height={100}><rect x={18} y={12} width={30 * LW} height={84} rx={14} fill="#0e1513" /></svg>
    </Fx> : null}
    {fragOn ? <Lab x={960} y={HY + 120} s={26} c={C.paper} anchor="m" o={li(S, 'frag', 10)} bg>used and free, in smaller and smaller pieces</Lab> : null}
    <Pane at="null" x={100} y={196} w={1000} s={28} nowrap>free {H_.pieces[0] + H_.pieces[1]} B, but in pieces of {H_.pieces[0]} and {H_.pieces[1]} → <span style={{fontFamily: MONO}}>malloc</span> returns <span style={{fontFamily: MONO, color: C.red}}>NULL</span></Pane>
    <div style={{position: 'absolute', left: 1180, top: 190, opacity: ez(S, 'null', 14, 20), fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.text, background: 'rgba(12,17,15,0.88)', border: `1.5px solid ${rgba(C.dim, 0.3)}`, borderRadius: 12, padding: '10px 18px', whiteSpace: 'nowrap'}}>
      {([['allocated', H_.table.allocated], ['free', H_.table.free], ['largest piece', H_.table.largest]] as [string, number[]][]).map(([k, vals]) =>
        <div key={k} style={{display: 'flex'}}><span style={{width: 180, color: C.dim}}>{k}</span>{vals.map((v, i) => <span key={i} style={{width: 72, textAlign: 'right', fontFamily: MONO, color: k === 'largest piece' && i === 3 ? C.red : C.text}}>{v}</span>)}</div>)}
    </div>
    <Pane at="costs" x={100} y={800} w={820} s={28}>also costs: housekeeping bytes, search time</Pane>
    <Pane at="instead" x={960} y={800} w={860} s={28}>instead: a pair of buffers that take turns, a ring buffer, a pool of same-sized chunks</Pane>
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0204 A pouch with a twin
export const S0204: React.FC = () => {
  const S = useS();
  const LX = 470, LB = 930, LH_ = 600, LW_ = 340; // the lid pocket, to scale: 8,192 B over 600 px
  const px = (b: number) => b * LH_ / RAM.size;
  const dataIn = ez(S, 'data', 18), bssIn = ez(S, 'bss', 24), twin = ez(S, 'twin', 30);
  const hData = px(RAM.data), hBss = px(RAM.bss), hStack = px(RAM.stack);
  const MX = 1520, MB = 950; // the main compartment, its bottom part
  return <>
    <H>RAM in the map</H>
    <Svg>
      <Cutaway x={LX} y={LB} w={LW_} h={LH_} label="lid pocket: RAM, 8 KB">
        {/* starts with a value */}
        <rect x={LX - LW_ / 2} y={LB - hData - (1 - dataIn) * 300} width={LW_} height={hData} fill={C.orange} opacity={dataIn} />
        {/* starts at zero */}
        <rect x={LX - LW_ / 2} y={LB - hData - hBss - (1 - bssIn) * 400} width={LW_} height={hBss} fill={C.skyD} opacity={bssIn} />
        {S.on('bss') ? Array.from({length: 9}, (_, i) => <text key={i} x={LX - 120 + (i % 3) * 120} y={LB - hData - 80 - Math.floor(i / 3) * 150} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={C.skyL} opacity={0.35 * bssIn}>0</text>) : null}
        {/* what's left: the stack */}
        {S.on('stack') ? <rect x={LX - LW_ / 2} y={LB - LH_} width={LW_} height={hStack} fill={rgba(C.paper, 0.18)} opacity={li(S, 'stack', 14)} /> : null}
        {S.on('stack') ? Array.from({length: 12}, (_, i) => <line key={i} x1={LX - LW_ / 2 + i * 30} y1={LB - LH_ + hStack} x2={LX - LW_ / 2 + i * 30 + 40} y2={LB - LH_} stroke={C.paper} strokeWidth={2} opacity={0.3 * li(S, 'stack', 14)} />) : null}
      </Cutaway>
      {/* the twin in the main compartment (flash), filled from at start-up */}
      <g opacity={ez(S, 'twin', 16)}>
        <Cutaway x={MX} y={MB} w={300} h={150} c={C.moss} cD={C.mossD} label="main compartment: flash">
          <rect x={MX - 150} y={MB - 60} width={300} height={60} fill={rgba(C.mossL, 0.35)} />
          <rect x={MX - 150} y={MB - 60 - hData} width={300} height={hData} fill={C.orange} />
        </Cutaway>
        <path d={`M ${LX + LW_ / 2 + 4} ${LB - hData / 2} C ${LX + LW_ / 2 + 120} ${LB - hData / 2 - 40}, ${MX - 300} ${MB - 10}, ${MX - 152} ${MB - 60 - hData / 2}`} fill="none" stroke={C.orange} strokeWidth={4} strokeDasharray="4 9" strokeLinecap="round" pathLength={1} strokeDashoffset={0} opacity={twin} />
        {/* a little start-up copy running up the dotted line */}
        {S.on('twin', 24) && !S.on('bss') ? (() => { const t = ((since(S, 'twin', 24)) % 40) / 40; const x0 = MX - 152, y0 = MB - 60 - hData / 2, x1 = LX + LW_ / 2 + 4, y1 = LB - hData / 2; return <circle cx={lerp(x0, x1, t)} cy={lerp(y0, y1, t) - Math.sin(Math.PI * t) * 90} r={7} fill={C.orange} />; })() : null}
      </g>
    </Svg>
    {/* labels beside the lid pocket, each against its own band */}
    {S.on('data') ? <Lab x={LX + LW_ / 2 + 36} y={LB - hData / 2 - 36} s={24} c={C.orange} o={dataIn}>starts with a value: {n(RAM.data)} B</Lab> : null}
    {S.on('bss') ? <Lab x={LX + LW_ / 2 + 36} y={LB - hData - hBss / 2} s={24} c={C.skyL} o={bssIn}>starts at zero: {n(RAM.bss)} B</Lab> : null}
    {S.on('stack') ? <Lab x={LX + LW_ / 2 + 36} y={LB - LH_ + hStack / 2} s={26} c={C.paper} o={li(S, 'stack', 14)} style={{fontWeight: 800}}>stack: {n(RAM.stack)} B</Lab> : null}
    <MapLines x={1180} y={196} w={660} at="data" lines={[`.data  0x10000000  ${RAM.hex_data}`, `.bss  ${RAM.hex_bss}`]} hl={[{at: 'data', a: 0}, {at: 'bss', a: 1}]} />
    <Pane at="data" d={20} x={1180} y={330} w={660} s={26}><b style={{color: C.orange}}>{n(RAM.data)} B</b>: variables with starting values (the values are kept in flash too)</Pane>
    <Pane at="bss" d={10} x={1180} y={460} w={660} s={26}><b style={{color: C.skyL}}>{n(RAM.bss)} B</b>: variables that start at zero</Pane>
    <Pane at="sum" x={1180} y={550} w={660} s={28} nowrap>{n(RAM.size)} − {n(RAM.used)} = <b style={{color: C.paper}}>{n(RAM.stack)} B</b> left for the stack</Pane>
    <Pane at="big" x={1180} y={650} w={660} s={26} c={C.dim}>biggest variables first</Pane>
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0205 Chalk dust
// the stack's deepest reach on each push during the fast-forward run, in bytes (for example); the last high is 520
const PUSHES = [140, 260, 180, 330, 220, 410, 300, 470, 250, RAM.example_used, 380, 200];
export const S0205: React.FC = () => {
  const S = useS();
  const CX = 560, CB = 930, CH = 640, CW = 360; // the stack part of the lid pocket: 832 B over 640 px
  const py = (b: number) => CB - b * CH / RAM.stack;
  const chalk = ez(S, 'fill', 30);
  // fast-forward: one push every 9 frames from {run} to {left}
  const runF = since(S, 'run'), per = 9;
  const k = Math.floor(runF / per);
  const running = S.on('run') && k < PUSHES.length;
  const cur = running ? PUSHES[k] * Math.sin(Math.PI * ((runF % per) / per)) : 0;
  const high = !S.on('run') ? 0 : Math.max(0, ...PUSHES.slice(0, Math.max(0, Math.min(PUSHES.length, k))), Math.min(cur, running ? PUSHES[k] : 0));
  const used = RAM.example_used, need = RAM.example_need;
  const rows = Math.ceil(CH / 46);
  return <>
    <H>Chalk the pocket</H>
    <Svg>
      <Cutaway x={CX} y={CB} w={CW} h={CH} label={`the stack: ${n(RAM.stack)} B`}>
        {/* chalk, stencilled over and over; rubbed away up to the highest reach */}
        <g opacity={chalk}>
          {Array.from({length: rows}, (_, r) => <text key={r} x={CX - CW / 2 + 10 - (r % 2) * 60} y={CB - 14 - r * 46} fontFamily={MONO} fontWeight={700} fontSize={30} fill="#e8e6de" opacity={0.42} style={{whiteSpace: 'pre'}}>{Array(3).fill(RAM.canary.slice(2)).join(' ')}</text>)}
        </g>
        <rect x={CX - CW / 2} y={py(high)} width={CW} height={CB - py(high)} fill="#0e1513" />
        {/* an item pushed in from the bottom and taken out again */}
        {running && cur > 0 ? <rect x={CX - CW / 2 + 30} y={py(cur)} width={CW - 60} height={CB - py(cur)} rx={10} fill={rgba(C.skyL, 0.55)} stroke={C.skyL} strokeWidth={3} /> : null}
        {S.on('left') ? <line x1={CX - CW / 2} x2={CX + CW / 2} y1={py(used)} y2={py(used)} stroke={C.orange} strokeWidth={4} strokeDasharray="10 6" opacity={li(S, 'left', 10)} /> : null}
      </Cutaway>
      {/* a quarter more */}
      {S.on('quarter') ? <g opacity={li(S, 'quarter', 12)}>
        <path d={`M ${CX + CW / 2 + 40} ${py(used)} L ${CX + CW / 2 + 56} ${py(used)} L ${CX + CW / 2 + 56} ${py(used) + (py(need) - py(used)) * ez(S, 'quarter', 20)} L ${CX + CW / 2 + 40} ${py(used) + (py(need) - py(used)) * ez(S, 'quarter', 20)}`} fill="none" stroke={C.paper} strokeWidth={4} />
        <line x1={CX - CW / 2} x2={CX + CW / 2} y1={py(need)} y2={py(need)} stroke={C.paper} strokeWidth={3} strokeDasharray="4 6" opacity={ez(S, 'quarter', 20)} />
      </g> : null}
      {/* the walk, fast-forward */}
      {S.on('run') ? <g opacity={running ? 1 : 0.5}>
        <PackSide x={1060 + (running ? (runF * 3) % 60 : 0)} y={420} s={0.3} step={running ? runF / 3 : 0} walking={running ? 1 : 0} />
        <path d="M 1140 300 l 26 18 l -26 18 Z M 1170 300 l 26 18 l -26 18 Z" fill={C.paper} opacity={running ? 0.9 : 0.3} />
      </g> : null}
    </Svg>
    {S.on('left') ? <Lab x={CX + CW / 2 + 30} y={py(used) + 26} s={26} c={C.orange} o={li(S, 'left', 10)} style={{fontWeight: 800}}>{n(used)} B used</Lab> : null}
    {S.on('quarter') ? <Lab x={CX + CW / 2 + 72} y={(py(used) + py(need)) / 2} s={24} c={C.paper} o={li(S, 'quarter', 12, 14)}>+ a quarter: {n(need)} B</Lab> : null}
    {S.on('left') ? <ForEx x={CX + CW / 2 + 30} y={py(used) + 64} at="left" /> : null}
    <Bullets x={1240} y={480} w={600} s={27} gap={16} items={[
      {at: 'fill', t: <>1 fill the stack with a pattern, <span style={{fontFamily: MONO}}>{RAM.canary}</span></>},
      {at: 'run', t: '2 run everything'},
      {at: 'left', t: '3 still there = never used'},
      {at: 'quarter', t: '4 add 25%'},
      {at: 'quarter', d: 24, t: <>for example: {n(used)} B used → {n(need)} B, of {n(RAM.stack)}</>, c: C.dim},
      {at: 'rec', t: 'avoid recursion', c: C.orange},
    ]} />
    <Illus x={100} y={968} />
  </>;
};
