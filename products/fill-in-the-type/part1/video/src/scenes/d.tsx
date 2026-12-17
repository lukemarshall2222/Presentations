// "Generic methods": S0501–S0503.
import React from 'react';
import {C, FONT, MONO, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, paintRust} from '../rustkit';
import {Lab, Illus, Badge, Fx, Question, Val, useGapDim, useAfterGap} from '../motifs';
import {R, monoStack} from '../palette';
import {V, Leaf, Draw, Bottle, Tx, mixHex} from '../world';
import {IMPL_X, PX_OUT, E0425, IMPL_F32, F32_LET, E0599, E0599_NOTE, MIXUP, P1P2, P3_OUT} from '../code';
import {linearGradient} from '@remotion/effects/linear-gradient';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mn = monoStack(MONO);

// ------------------------------------------------------------------ S0501 impl<T>: rootstock and two shoots
export const S0501: React.FC = () => {
  const S = useS();
  const s = 46, X = 90, Y = 552, g = rustGeom(X, Y, s);
  const t0 = g.colX(5.5), t1 = g.colX(14.5), t2 = g.colX(20.5), GR = Y - 8;
  const set = S.on('declares') ? S.ease('declares', 22) : 0;
  const grow = S.on('so') ? S.ease('so', 46) : 0;
  const out = (S.on('leave') ? S.ease('leave', 26) : 0) * (S.on('with') ? 1 - S.ease('with', 24) : 1);
  const wilt = out;
  const green = mixHex(V.leaf, C.red, wilt * 0.85), greenL = mixHex(V.leafL, C.red, wilt * 0.85), stem = mixHex(V.leafD, '#8d2f2f', wilt);
  const droop = wilt * 34;
  const top = GR - 128;
  const s1 = `M${t0 + 10},${top} C${t0 + 60},${top - 100 + droop * 2} ${t1 - 30},${top - 70 + droop * 2} ${t1 - 6},${GR - 90 + droop} S${t1 + 6},${g.lineTop(0) - 10} ${t1},${g.lineTop(0) + 6}`;
  const s2 = `M${t0 + 6},${top - 4} C${t0 + 90},${top - 210 + droop * 2.4} ${t2 + 40},${top - 170 + droop * 2.4} ${t2 + 26},${GR - 60 + droop} S${t2 + 8},${g.lineTop(1) - 60} ${t2 + 2},${g.lineTop(1) + 4}`;
  const lift = -150 * out;
  const lf = (x: number, y: number, rot: number, k: number, c: string, sc = 0.6) => <Leaf x={x} y={y + droop} s={sc * interpolate(grow, [k, k + 0.3], [0, 1], CL)} rot={rot + wilt * (rot > 0 ? 60 : -60)} c={c} />;
  const msgO = S.on('with') ? 1 - 0.75 * S.ease('with', 16) : 1;
  return (<>
    <H at="methods">Methods on a generic type</H>
    <RustCard x={X} y={Y} s={s} at="methods" d={4} w={g.cw * 23 + 72} code={IMPL_X} hl={[{line: 0, at: 'so', d: 30, from: 14, to: 15, out: 'leave', color: C.teal}, {line: 1, at: 'so', d: 40, from: 20, to: 21, out: 'leave', color: C.teal}, {line: 0, at: 'with', d: 16, from: 14, to: 15, color: C.teal}, {line: 1, at: 'with', d: 20, from: 20, to: 21, color: C.teal}, {line: 0, at: 'leave', d: 14, from: 14, to: 15, out: 'with', color: C.red}, {line: 1, at: 'leave', d: 18, from: 20, to: 21, out: 'with', color: C.red}]} />
    {out > 0 ? <div style={{position: 'absolute', left: g.colX(4) - 1, top: g.lineTop(0) + 5, width: g.cw * 3 + 2, height: g.lh - 10, background: '#241a1c', border: `3px dashed ${C.red}`, boxSizing: 'border-box', borderRadius: 8, opacity: Math.min(1, out * 2)}} /> : null}
    <Svg>
      {set > 0 ? <g opacity={Math.min(1, set * 2)}>
        <path d={`M${X + 20},${GR + 6} Q${X + 160},${GR - 34} ${t0 + 150},${GR + 6} Z`} fill={V.soil} stroke={V.soilL} strokeWidth={4} />
        <g opacity={Math.max(0.25, 1 - 0.1 * out)}>
          <Draw d={s1} p={grow} c={stem} w={11} /><Draw d={s2} p={grow} c={stem} w={11} /><Draw d={s1} p={grow} c={greenL} w={5} /><Draw d={s2} p={grow} c={greenL} w={5} />
          {lf(t0 + 70, top - 52, -18, 0.15, green)}{lf(t0 + 150, top - 50, 40, 0.35, greenL, 0.55)}{lf(t1 - 16, GR - 112, 100, 0.55, green, 0.56)}
          {lf(t0 + 130, top - 128, -30, 0.2, greenL)}{lf(t0 + 252, top - 138, 12, 0.4, green, 0.66)}{lf(t2 - 10, top - 88, 48, 0.55, greenL, 0.6)}{lf(t2 + 34, GR - 70, 105, 0.7, green, 0.5)}
        </g>
        {/* the rootstock: a gnarled stump, with the declared name on it */}
        <g transform={`translate(0,${lift + (1 - set) * -70}) rotate(${-7 * out} ${t0} ${GR})`}>
          {out > 0.05 ? [-40, -14, 12, 38].map((d, i) => <path key={i} d={`M${t0 + d * 0.5},${GR - 8} q${d * 0.5},26 ${d * 0.9},${46 + (i % 2) * 16}`} fill="none" stroke={V.trunk} strokeWidth={8 - (i % 2) * 2} strokeLinecap="round" />) : null}
          <path d={`M${t0 - 54},${GR + 2} C${t0 - 34},${GR - 30} ${t0 - 42},${GR - 70} ${t0 - 34},${top + 20} C${t0 - 40},${top - 8} ${t0 - 8},${top - 14} ${t0 + 4},${top - 4} C${t0 + 22},${top - 16} ${t0 + 44},${top} ${t0 + 36},${top + 26} C${t0 + 42},${GR - 64} ${t0 + 34},${GR - 28} ${t0 + 56},${GR + 2} Z`} fill={V.trunk} stroke={V.woodD} strokeWidth={5} />
          <path d={`M${t0 - 18},${top + 12} C${t0 - 26},${GR - 60} ${t0 - 8},${GR - 40} ${t0 - 26},${GR - 4} M${t0 + 14},${top + 10} C${t0 + 6},${GR - 70} ${t0 + 24},${GR - 34} ${t0 + 16},${GR - 4}`} stroke={V.woodD} strokeWidth={4} fill="none" opacity={0.8} />
          <rect x={t0 - 56} y={GR - 92} width={112} height={56} rx={9} fill={V.paper} stroke={V.woodD} strokeWidth={4} /><Tx x={t0} y={GR - 65} s={40} c="#1f5f55" mono>{'<T>'}</Tx>
        </g>
      </g> : null}
    </Svg>
    {S.on('look') && !S.on('declares') ? <div style={{position: 'absolute', left: g.colX(4) - 6, top: g.lineTop(0) - 2, width: g.cw * 3 + 12, height: g.lh + 4, boxSizing: 'border-box', border: `4px solid ${C.gold}`, borderRadius: 10, opacity: S.ease('look', 10)}} /> : null}
    <CompilerMessage x={1010} y={250} s={26} at="cannot" d={-8} text={E0425} style={{opacity: msgO}} />
    <TerminalCard x={1010} y={762} s={28} w={820} at="with" d={10} cmd="cargo run -q" lines={[PX_OUT]} />
    <Illus x={1010} y={948} t="warnings trimmed" o={S.on('with') ? S.ease('with', 12, 20) : 0} />
    <Lab x={1282} y={946} s={28} c={C.teal} o={S.on('every') ? S.ease('every', 14) : 0}>every Point has x(), whatever its type</Lab>
  </>);
};

// ------------------------------------------------------------------ S0502 Only for f32: an appellation on the map
export const S0502: React.FC = () => {
  const S = useS();
  const X = 70, Y = 232, s = 25;
  const MX = 930, MY = 196, MW = 930, MH = 606;
  const ink = S.on('one') ? S.ease('one', 50) : 0;
  const pt = S.on('point') ? S.ease('point', 18) : 0, five = S.on('five') ? S.ease('five', 22) : 0;
  const wo = S.on('without') ? S.ease('without', 34, 4) : 0, no = S.on('doesnt') ? S.ease('doesnt', 12) : 0;
  const ox = MX + 130, oy = MY + 474, u = 74; // the stake at 0,0 and one unit
  const px = ox + 3 * u, py = oy - 4 * u;
  const plot = (x: number, y: number, w: number, h: number, rot: number, c: string, k: string) => (
    <g key={k} transform={`translate(${x},${y}) rotate(${rot})`}><rect width={w} height={h} rx={10} fill={c} stroke="#4b5a2c" strokeWidth={4} />
      {Array.from({length: Math.floor(h / 26)}, (_, i) => <path key={i} d={`M10,${16 + i * 26} H${w - 10}`} stroke="#4f7a34" strokeWidth={9} strokeDasharray="15 8" strokeLinecap="round" opacity={0.75} />)}</g>);
  const border = `M${ox - 70},${oy + 62} C${ox - 104},${oy - 120} ${ox - 92},${py - 20} ${ox - 50},${py - 62} C${ox + 60},${py - 106} ${px + 20},${py - 100} ${px + 90},${py - 62} C${px + 146},${py + 60} ${px + 130},${oy - 80} ${px + 104},${oy + 48} C${px + 20},${oy + 90} ${ox + 60},${oy + 84} ${ox - 70},${oy + 62} Z`;
  return (<>
    <H at="also">Only for one type</H>
    <RustCard x={X} y={Y} s={s} at="also" d={4} code={IMPL_F32} w={48 * s * 0.6 + 84} hl={[{line: 0, at: 'one', from: 5, to: 15, out: 'measures', color: C.teal}, {line: 2, at: 'needs', from: 16, to: 20, color: C.gold}, {line: 2, at: 'needs', d: 5, from: 33, to: 37, color: C.gold}, {line: 2, at: 'needs', d: 12, from: 42, to: 46, color: C.gold}]} />
    <Lab x={X + 8} y={490} w={780} s={30} c={C.text} o={S.on('nothing') ? S.ease('nothing', 12) : 0}>nothing declared after <span style={{fontFamily: mn, color: C.violet}}>impl</span>: <span style={{fontFamily: mn, color: C.teal}}>f32</span> is a real type</Lab>
    <Lab x={X + 8} y={540} w={780} s={30} c={C.gold} o={S.on('needs') ? S.ease('needs', 12) : 0}><span style={{fontFamily: mn}}>powi</span> and <span style={{fontFamily: mn}}>sqrt</span>: floats have them, integers don't</Lab>
    <RustCard x={X} y={612} s={27} at="point" code={F32_LET} />
    <Illus x={X + 620} y={628} t="for example" o={pt} />
    <Svg>
      <g opacity={S.ease('also', 18, 6)}>
        <clipPath id="map"><rect x={MX} y={MY} width={MW} height={MH} rx={16} /></clipPath>
        <rect x={MX} y={MY} width={MW} height={MH} rx={16} fill="#d9cfa6" />
        <g clipPath="url(#map)">
          <path d={`M${MX},${MY + 420} C${MX + 260},${MY + 340} ${MX + 520},${MY + 480} ${MX + MW},${MY + 330} V${MY + MH} H${MX} Z`} fill="#c8c08c" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <path key={i} d={`M${MX - 20},${MY + 40 + i * 78} C${MX + 190},${MY - 30 + i * 86} ${MX + 420},${MY + 130 + i * 74} ${MX + 620},${MY + 30 + i * 84} S${MX + 860},${MY + 70 + i * 70} ${MX + MW + 20},${MY + 10 + i * 82}`} fill="none" stroke="#a8935c" strokeWidth={i % 3 === 0 ? 4 : 2.2} opacity={0.65} />)}
          <path d={`M${MX + 560},${MY - 10} C${MX + 600},${MY + 160} ${MX + 520},${MY + 330} ${MX + 590},${MY + MH + 10}`} fill="none" stroke="#7fa7bf" strokeWidth={17} /><path d={`M${MX + 560},${MY - 10} C${MX + 600},${MY + 160} ${MX + 520},${MY + 330} ${MX + 590},${MY + MH + 10}`} fill="none" stroke="#a9cbdc" strokeWidth={7} />
          <path d={border} fill={rgba('#1f8f7f', 0.2 * ink)} />
          <Draw d={border} p={ink} c="#0e6b5d" w={11} /><Draw d={border} p={ink} c="#5ec4b6" w={4} />
          {plot(MX + 660, MY + 96, 216, 128, 4, '#b9bb74', 'i')}{plot(MX + 668, MY + 352, 206, 122, -5, '#b9bb74', 'c')}
          {/* the f32 plot: a grid from the corner stake */}
          <rect x={ox - 24} y={oy - 4 * u - 26} width={3 * u + 70} height={4 * u + 50} rx={10} fill="#c3c67c" stroke="#4b5a2c" strokeWidth={4} />
          {[0, 1, 2, 3].map(i => <line key={'v' + i} x1={ox + i * u} y1={oy + 8} x2={ox + i * u} y2={oy - 4 * u - 8} stroke="#4f7a34" strokeWidth={i ? 3 : 5} opacity={0.65} />)}
          {[0, 1, 2, 3, 4].map(i => <line key={'h' + i} x1={ox - 8} y1={oy - i * u} x2={ox + 3 * u + 20} y2={oy - i * u} stroke="#4f7a34" strokeWidth={i ? 3 : 5} opacity={0.65} />)}
        </g>
        <rect x={MX} y={MY} width={MW} height={MH} rx={16} fill="none" stroke="#8a744a" strokeWidth={8} />
      </g>
      {S.on('measures') ? <g opacity={S.ease('measures', 12)}><rect x={ox - 7} y={oy - 30} width={14} height={40} rx={3} fill="#6b3d1e" /><circle cx={ox} cy={oy} r={9} fill={C.red} stroke="#5a1f1f" strokeWidth={3} /><rect x={ox + 18} y={oy - 38} width={82} height={34} rx={7} fill={V.paper} /><Tx x={ox + 59} y={oy - 21} s={25} c="#2b261d" mono>0, 0</Tx></g> : null}
      {pt > 0 ? <g opacity={pt}><circle cx={px} cy={py} r={13 * pt} fill="#d3372e" stroke="#5a1f1f" strokeWidth={4} /><rect x={px - 104} y={py - 16} width={82} height={34} rx={7} fill={V.paper} /><Tx x={px - 63} y={py + 1} s={25} c="#2b261d" mono>3, 4</Tx></g> : null}
      {five > 0 ? <g><line x1={ox} y1={oy} x2={lerp(ox, px, five)} y2={lerp(oy, py, five)} stroke="#d3372e" strokeWidth={8} strokeLinecap="round" /><g opacity={interpolate(five, [0.6, 1], [0, 1], CL)}><circle cx={(ox + px) / 2 - 4} cy={(oy + py) / 2} r={36} fill={V.paper} stroke="#d3372e" strokeWidth={5} /><Tx x={(ox + px) / 2 - 4} y={(oy + py) / 2} s={44} c="#8d1f18" mono>5</Tx></g></g> : null}
    </Svg>
    <div style={{position: 'absolute', left: ox - 60, top: py - 106 + 4, width: 330, textAlign: 'center', opacity: S.ease('also', 16, 12)}}><Badge t="Point<f32>" s={28} style={{background: '#123c36'}} /></div>
    {[['Point<{integer}>', MY + 56], ['Point<char>', MY + 306]].map(([t, y]: any) => <div key={t} style={{position: 'absolute', left: MX + 610, top: y, width: 310, textAlign: 'center', opacity: S.ease('also', 16, 16)}}><Badge t={t} s={26} color="#cfd6e2" style={{background: '#2b3140'}} /></div>)}
    {/* the method's label: on the f32 plot, then a copy held out to the integers */}
    {ink > 0 ? <div style={{position: 'absolute', left: ox - 78, top: oy + 78, opacity: interpolate(ink, [0.6, 1], [0, 1], CL), fontFamily: mn, fontSize: 23, fontWeight: 700, color: C.bg, background: '#8fe0d4', borderRadius: 8, padding: '3px 12px'}}>distance_from_origin</div> : null}
    {wo > 0 ? <div style={{position: 'absolute', left: lerp(ox - 78, MX + 624, wo), top: lerp(oy + 78, MY + 244, wo) - 130 * Math.sin(Math.PI * wo), transform: `rotate(${-3 * wo + 5 * no}deg) translateX(${no ? 10 * Math.sin((S.f - S.at('doesnt')) / 2) * Math.exp(-(S.f - S.at('doesnt')) / 8) : 0}px)`, fontFamily: mn, fontSize: 23, fontWeight: 700, color: no > 0.5 ? '#fff' : C.bg, background: no > 0.5 ? '#a23a3a' : '#8fe0d4', borderRadius: 8, padding: '3px 12px', boxShadow: '0 8px 18px rgba(0,0,0,0.45)', textDecoration: no > 0.5 ? 'line-through' : undefined}}>distance_from_origin</div> : null}
    <CompilerMessage x={70} y={852} s={24.5} at="doesnt" text={E0599 + '\n' + E0599_NOTE} stagger={14} w={1790} />
    <Illus x={1606} y={910} t="output trimmed" o={no} />
  </>);
};

// ------------------------------------------------------------------ S0503 Mix them up (pause): linearGradient
const CaseBox: React.FC<{x: number; y: number; w: number; h: number; c: string; name: string; type: React.ReactNode; bottles: [string, string, number][]; body?: boolean; o?: number}> = ({x, y, w, h, c, name, type, bottles, body = true, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {body ? <rect x={0} y={60} width={w} height={h - 60} rx={10} fill={mixHex(c, '#16181d', 0.35)} stroke={mixHex(c, '#000000', 0.45)} strokeWidth={5} /> : null}
      <rect x={18} y={78} width={w - 36} height={h - 150} rx={6} fill="#14110d" opacity={0.82} /><rect x={w / 2 - 6} y={78} width={12} height={h - 150} fill={mixHex(c, '#000000', 0.2)} />
      {bottles.map(([t, gl, on], i) => on > 0 ? <g key={i} opacity={Math.min(1, on * 3)}><Bottle x={w * (i ? 0.73 : 0.27)} y={h - 78 - (1 - on) * 80} w={94} h={206} glass={gl} label={t} labelS={t.length > 5 ? 20 : t.length > 3 ? 27 : 34} labelC="#7a5200" /></g> : null)}
      {['x', 'y'].map((n, i) => <Tx key={n} x={w * (i ? 0.73 : 0.27)} y={h - 50} s={26} c="#14161b" mono>{n}</Tx>)}
      {body ? <path d={`M${18},${h - 30} H${w - 18}`} stroke={mixHex(c, '#000000', 0.35)} strokeWidth={4} /> : null}
    </svg>
    <div style={{position: 'absolute', left: 0, top: h + 8, width: w, textAlign: 'center', fontFamily: mn, fontSize: 27, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}><span style={{color: c}}>{name}</span>{type}</div>
  </div>
);
export const S0503: React.FC = () => {
  const S = useS();
  const after = useAfterGap();
  void useGapDim;
  const X = 70, Y = 214, s = 24.5;
  const cy = 560, ch = 330, cw = 400;
  const A = 90, B = 1430, N = 760;
  const p1 = S.on('p1') ? S.ease('p1', 16) : 0, p2 = S.on('p2') ? S.ease('p2', 16) : 0;
  const base = S.ease('own', 16, 10);
  const m1 = S.on('from1') ? S.ease('from1', 32, 4) : 0, m2 = S.on('from2') ? S.ease('from2', 32, 4) : 0;
  const made = S.on('from1') ? S.ease('from1', 18) : 0;
  const GO = '#b98a35', TE = '#3f978b';
  const fly = (p: number, x0: number, x1: number) => ({x: lerp(x0, x1, p), y: cy + ch - 78 - 46 * Math.sin(Math.PI * p)});
  const f1 = fly(m1, A + cw * 0.27, N + cw * 0.27), f2 = fly(m2, B + cw * 0.73, N + cw * 0.73);
  return (<>
    <H at="own">Mix them up</H>
    <RustCard x={X} y={Y} s={s} at="own" d={4} code={MIXUP} hl={[{line: 0, at: 'x1', from: 4, to: 12, color: C.gold}, {line: 1, at: 'x2', from: 12, to: 20, color: C.teal}, {line: 3, at: 'from1', from: 12, to: 21, color: C.gold}, {line: 4, at: 'from2', from: 12, to: 22, color: C.teal}, {line: 1, at: 'both', from: 52, to: 65, color: C.green}]} />
    <RustCard x={1170} y={Y} s={22} at="p1" w={672} code={P1P2} lineAt={[undefined, 'p2']} />
    <Lab x={1170} y={356} s={28} c={C.gold} o={S.on('x1') ? S.ease('x1', 12) * (1 - (S.on('q') ? S.ease('q', 8) : 0)) : 0}><span style={{fontFamily: mn}}>X1, Y1</span>: the struct's</Lab>
    <Lab x={1170} y={400} s={28} c={C.teal} o={S.on('x2') ? S.ease('x2', 12) * (1 - (S.on('q') ? S.ease('q', 8) : 0)) : 0}><span style={{fontFamily: mn}}>X2, Y2</span>: this method's own</Lab>
    <CaseBox x={A} y={cy} w={cw} h={ch} c={GO} name="p1" type={p1 > 0 ? ': Point<i32, f64>' : ''} bottles={[['5', '#7d5a22', m1 > 0 ? 0 : p1], ['10.4', '#7d5a22', p1]]} o={base} />
    <CaseBox x={B} y={cy} w={cw} h={ch} c={TE} name="p2" type={p2 > 0 ? ': Point<&str, char>' : ''} bottles={[['"Hello"', '#2b6a60', p2], ["'c'", '#2b6a60', m2 > 0 ? 0 : p2]]} o={base} />
    {made > 0 ? <>
      <div style={{opacity: made}}>
        <Fx x={N} y={cy + 60} w={cw} h={ch - 60} effects={[linearGradient({start: [0.12, 0.5], end: [0.88, 0.5], startColor: GO, endColor: TE})]}><div style={{position: 'absolute', inset: 0, background: '#000'}} /></Fx>
        <div style={{position: 'absolute', left: N, top: cy + 60, width: cw, height: ch - 60, boxSizing: 'border-box', border: '5px solid #1d2c2c', borderRadius: 4}} />
      </div>
      <CaseBox x={N} y={cy} w={cw} h={ch} c="#8a9160" body={false} name="p3" type={S.on('both') ? ': Point<i32, char>' : ''} bottles={[['5', '#7d5a22', m1 >= 1 ? 1 : 0], ["'c'", '#2b6a60', m2 >= 1 ? 1 : 0]]} o={made} />
    </> : null}
    <Svg>
      {m1 > 0 && m1 < 1 ? <Bottle x={f1.x} y={f1.y} w={94} h={206} glass="#7d5a22" label="5" labelS={34} labelC="#7a5200" /> : null}
      {m2 > 0 && m2 < 1 ? <Bottle x={f2.x} y={f2.y} w={94} h={206} glass="#2b6a60" label="'c'" labelS={34} labelC="#7a5200" /> : null}
    </Svg>
    <Question at="q" x={520} y={640} w={880}>What is <span style={{fontFamily: mn, color: C.blue}}>p1.mixup(p2)</span>,<br />and what type does it have?</Question>
    <Ring x={1420} y={428} r={58} />
    <TerminalCard x={1170} y={344} s={24} w={672} at="prints" cmd="cargo run -q" lines={[P3_OUT]} />
    {after > 2 ? <Val t="" /> : null}
  </>);
};
void FONT; void R; void paintRust; void Illus;
