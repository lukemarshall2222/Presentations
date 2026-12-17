// "One function, any type": S0201–S0204.
import React from 'react';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom, paintRust} from '../rustkit';
import {Lab, Illus, Val, Badge, Fx} from '../motifs';
import {R, monoStack} from '../palette';
import {V, Plant, Trellis, RoseBush, Net, Barrel, Tx, Draw} from '../world';
import {FN_I32, FN_CHAR, BODY, SIG_T, SIG_BOUND, E0369, E0369_HELP, GEN_OUT, BARREL_CALL, E0277} from '../code';
import {outline} from '@remotion/effects/outline';
import {shatter} from '@remotion/effects/shatter';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Numbered steps, lit one after another. */
const Steps: React.FC<{x: number; y: number; items: [string, string][]; at: string; gap?: number; s?: number}> = ({x, y, items, at, gap = 84, s = 32}) => {
  const S = useS();
  return <>{items.map(([t, k], i) => {
    const a = S.on(at) ? S.ease(at, 14, i * 6) : 0, on = S.on(k) ? S.ease(k, 12) : 0;
    return <div key={k} style={{position: 'absolute', left: x, top: y + i * gap, display: 'flex', alignItems: 'center', gap: 18, opacity: a * (0.5 + 0.5 * on), transform: `translateX(${(1 - a) * -24}px)`}}>
      <div style={{width: 50, height: 50, borderRadius: 25, background: rgba(C.gold, 0.12 + 0.88 * on), border: `3px solid ${C.gold}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: on > 0.5 ? C.bg : C.gold}}>{i + 1}</div>
      <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{t}</div></div>;
  })}</>;
};

// ------------------------------------------------------------------ S0201 Only the types differ: outline
export const S0201: React.FC = () => {
  const S = useS();
  const s0 = 26, s = 34, lh = s * 1.5, cw = s * 0.6, K = s / s0;
  const MX = 560, MY = 246, MW = 41 * cw + 76, SIGH = 112, BY = MY + 22 + SIGH; // merged card
  const XA = 60, XB = 1148, YC = 250;
  const m = S.on('this') ? S.ease('this', 40) : 0;
  const done = S.on('types') ? S.ease('types', 12, -6) : 0;
  // a card sits so that its body lines land on the merged card's body lines
  const place = (x0: number) => ({left: lerp(x0, MX, m), top: lerp(YC, BY - lh - 22 * K, m), scale: lerp(1, K, m)});
  const A = place(XA), B = place(XB);
  const tk = S.on('types') ? S.ease('types', 12) : 0;
  const lift = S.on('param') ? S.ease('param', 30, 6) : 0;
  const cols = [11, 24, 35]; // where each pair starts in the merged signature
  const bits: [number, string][] = [[0, 'fn largest_'], [15, '(list: &['], [28, ']) -> &'], [39, ' {']];
  const FXX = MX, FXY = 130, FW = MW, FH = 250;
  const sigMid = MY + 22 + SIGH / 2;
  return (<>
    <H at="back">Only the types differ</H>
    {done < 1 ? <>
      {[[A, FN_I32, 'a', 0], [B, FN_CHAR, 'b', 4]].map(([P, code, k, d]: any, i) => (
        <div key={i} style={{position: 'absolute', left: P.left, top: P.top, transform: `scale(${P.scale})`, transformOrigin: '0 0', opacity: (1 - done) * (i ? 1 - 0.45 * m : 1)}}>
          <RustCard x={0} y={0} s={s0} w={i ? 712 : 668} at="back" d={d} code={code} hl={[{line: 0, at: k, from: i ? 16 : 15, to: i ? 29 : 27, color: i ? C.violet : C.gold}]} />
        </div>))}
    </> : null}
    <Lab x={XA} y={YC + 496} w={668} center s={30} c={V.pale} o={(S.on('a') ? S.ease('a', 12) : 0) * (1 - Math.min(1, m * 3))}>a slice of i32</Lab>
    <Lab x={XB} y={YC + 496} w={712} center s={30} c={V.darkL} o={(S.on('b') ? S.ease('b', 12) : 0) * (1 - Math.min(1, m * 3))}>a slice of char</Lab>
    {S.on('types', -6) ? <>
      <div style={{position: 'absolute', left: MX, top: MY, width: MW, height: 22 * 2 + SIGH + 10 * lh, boxSizing: 'border-box', borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: done}} />
      <div style={{opacity: done}}>
        {bits.map(([c, t]) => <div key={c} style={{position: 'absolute', left: MX + 32 + c * cw, top: sigMid - lh / 2, height: lh, lineHeight: `${lh}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: R.ident}}>{paintRust(t)}</div>)}
        {BODY.split('\n').map((l, i) => <div key={i} style={{position: 'absolute', left: MX + 32, top: BY + i * lh, height: lh, lineHeight: `${lh}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: R.ident, opacity: 1 - 0.45 * tk * (1 - (S.on('extract') ? S.ease('extract', 12) : 0))}}>{paintRust(l)}</div>)}
        {cols.map(c => <div key={c} style={{position: 'absolute', left: MX + 32 + c * cw + 2, top: sigMid - 46, width: 4 * cw - 4, height: 92, boxSizing: 'border-box', borderRadius: 10, border: `3px dashed ${rgba(C.gold, 0.9)}`, background: rgba(C.gold, 0.08), opacity: lift}} />)}
      </div>
      <Fx x={FXX} y={FXY} w={FW} h={FH} effects={tk > 0.02 ? [outline({width: Math.max(1, Math.round(5 * tk)), color: C.gold, opacity: 0.95})] : []}>
        {cols.map((c, i) => ['i32', 'char'].map((t, j) => (
          <div key={`${i}${j}`} style={{position: 'absolute', left: 32 + c * cw, width: 4 * cw, textAlign: 'center', top: sigMid - FXY - 46 + j * 49 - lift * 136, lineHeight: '46px', fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, color: j ? '#6a3fa8' : '#3d6b16', opacity: done}}>{t}</div>
        )))}
      </Fx>
    </> : null}
    <Steps x={80} y={420} at="steps" s={32} items={[['Find the duplicate', 'find'], ['Extract it', 'extract'], ['Make what varies', 'param']]} />
    <Lab x={148} y={636} s={32} c={C.text} o={S.on('param') ? S.ease('param', 12) : 0}>a parameter</Lab>
    <Lab x={148} y={690} w={360} s={26} c={C.gold} o={S.on('param') ? S.ease('param', 14, 20) : 0}>this time, a type</Lab>
  </>);
};

// ------------------------------------------------------------------ S0202 Name the type: the rosebush at the head of the row
const SX = 250, SY = 236, SS = 60;
export const S0202: React.FC = () => {
  const S = useS();
  const g = rustGeom(SX, SY, SS), GR = 838;
  const cx = (a: number, b: number) => g.colX((a + b) / 2);
  const X0 = cx(10, 13), X1 = cx(20, 24), X2 = cx(29, 31);
  const any = S.on('any') ? S.ease('any', 14) : 0, conv = S.on('conv') ? S.ease('conv', 14) : 0, pick = S.on('pick') ? S.ease('pick', 22, 6) : 0;
  const rose = S.on('declare') ? S.ease('declare', 40) : 0;
  const l1 = S.on('before') ? S.ease('before', 26) : 0, l2 = S.on('before') ? S.ease('before', 26, 18) : 0;
  const names: [string, number][] = [['Thing', 0], ['element', 0], ['T', 1]];
  const gap = 1 - pick;
  const row = S.ease('name', 26, 6);
  const say: [string, string, string, number, number][] = [['read', 'The function largest', C.blue, 3, 10], ['over', 'is generic over some type T.', C.teal, 10, 13], ['takes', 'It takes a slice of values of type T,', C.gold, 14, 24], ['ret', 'and returns a reference to a value of that same type.', C.green, 26, 31]];
  const type = (k: string, t: string) => S.on(k) ? t.slice(0, Math.floor(t.length * S.lin(k, t.length * 0.9))) : '';
  return (<>
    <H at="name">Name the type</H>
    <RustCard x={SX} y={SY} s={SS} at="name" code={SIG_T} hl={[...say.map(([k, , c, a, b]) => ({line: 0, at: k, from: a, to: b, color: c})), {line: 0, at: 'angle', from: 10, to: 13, out: 'read', color: C.teal}]} />
    {/* until a name is picked, the three places are empty */}
    {gap > 0 ? [[10, 13], [22, 23], [30, 31]].map(([a, b], i) => <div key={i} style={{position: 'absolute', left: g.colX(a) - 2, top: g.lineTop(0) + 6, width: (b - a) * g.cw + 4, height: g.lh - 12, background: '#2b2a24', border: `3px dashed ${C.gold}`, boxSizing: 'border-box', borderRadius: 8, opacity: gap * S.ease('name', 10)}} />) : null}
    <Svg>
      <g opacity={row}><Trellis x0={150} x1={1800} ground={GR} h={210} posts={[560, 930, 1240, 1520, 1770]} /></g>
      <Plant x={X1 - 5} ground={GR} h={210} span={290} p={row} leaf={l1} grape={0.9 * l1} raw={0.2} seed="a" s={0.62} />
      <Plant x={X2 + 12} ground={GR} h={210} span={290} p={row} leaf={l2} grape={0.9 * l2} raw={0.2} seed="b" s={0.62} />
      <Plant x={1648} ground={GR} h={210} span={240} p={row} leaf={l2 * 0.9} grape={0} seed="c" s={0.56} />
      <RoseBush x={X0} ground={GR + 4} p={rose} s={1.12} plate={S.on('declare') ? S.ease('declare', 14, 26) : 0} />
      {/* drop lines from each T to its plant */}
      <Arrow x1={X0} y1={g.lineTop(0) + g.lh + 26} x2={X0} y2={508} at="declare" d={22} color={C.teal} w={4} />
      <Arrow x1={X1} y1={g.lineTop(0) + g.lh + 26} x2={X1} y2={536} at="before" d={8} color={V.leafL} w={4} />
      <Arrow x1={X2} y1={g.lineTop(0) + g.lh + 26} x2={X2} y2={536} at="before" d={26} color={V.leafL} w={4} />
    </Svg>
    {[[X1, '&[T]', l1], [X2, '&T', l2]].map(([x, t, o]: any, i) => <div key={i} style={{position: 'absolute', left: x - 70, top: 742, width: 140, textAlign: 'center', opacity: o}}><Badge t={t} s={32} style={{background: '#14302c'}} /></div>)}
    {names.map(([n, keep], i) => {
      const o = (S.on('any') ? S.ease('any', 12, i * 8) : 0) * (keep ? 1 - pick * 0.999 : 1 - conv * (1 - 0) * (S.on('pick') ? S.ease('pick', 8) : 0)) ;
      const low = !keep ? 1 - 0.6 * conv : 1;
      const x = [1010, 1180, 1420][i];
      return <div key={n} style={{position: 'absolute', left: keep ? lerp(x, g.colX(10) + 14, pick) : x, top: keep ? lerp(420, SY + 40, pick) : 420, opacity: o * low, transform: keep ? `scale(${1 + 0.2 * conv})` : undefined}}><Val t={n} color={C.teal} s={40} /></div>;
    })}
    <Lab x={250} y={420} s={30} o={any * (1 - rose)}>any name will do…</Lab>
    <Lab x={250} y={464} s={30} c={C.text} o={conv * (1 - rose)}>by convention: short, with a capital first</Lab>
    <div style={{position: 'absolute', left: 250, top: 912, width: 1480, fontFamily: FONT, fontSize: 36, fontWeight: 700, lineHeight: 1.3}}>
      {say.slice(0, 2).map(([k, t, c]) => <span key={k} style={{color: c}}>{type(k, t)} </span>)}<br />
      {say.slice(2).map(([k, t, c]) => <span key={k} style={{color: c}}>{type(k, t)} </span>)}
    </div>
  </>);
};

// ------------------------------------------------------------------ S0203 You can't compare just anything: shatter
/** The > sign in clear glass. */
const GlassGt: React.FC<{w: number; h: number}> = ({w, h}) => {
  const x0 = w / 2 - 95, x1 = w / 2 + 105, y0 = h / 2 - 120, ym = h / 2, y1 = h / 2 + 120, t = 58;
  const d = `M${x0},${y0} L${x1},${ym - t * 0.42} L${x1},${ym + t * 0.42} L${x0},${y1} L${x0},${y1 - t} L${x1 - 92},${ym} L${x0},${y0 + t} Z`;
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9f6ff" stopOpacity={0.75} /><stop offset="0.45" stopColor="#8fc4e8" stopOpacity={0.42} /><stop offset="1" stopColor="#d8f0ff" stopOpacity={0.7} /></linearGradient></defs>
      <path d={d} transform="translate(9,10)" fill="#3d6f92" opacity={0.65} />
      <path d={d} fill="url(#gl)" stroke="#e8f5ff" strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${x0 + 12},${y0 + 22} L${x1 - 14},${ym - 14}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.85} /><path d={`M${x0 + 14},${y1 - 24} L${x0 + 92},${y1 - 66}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
    </svg>
  );
};
/** A wine crate: open face with a T on it, then its lid slides shut and the mark is gone. */
const Crate: React.FC<{x: number; y: number; shut: number}> = ({x, y, shut}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-120} y={-120} width={240} height={240} rx={10} fill={V.wood} stroke={V.woodD} strokeWidth={6} />
    <rect x={-98} y={-98} width={196} height={196} rx={6} fill="#1d1611" />
    <text y={44} textAnchor="middle" fontFamily={monoStack(MONO)} fontSize={130} fontWeight={700} fill={C.teal} opacity={1 - shut}>T</text>
    {shut > 0 ? <g>{[0, 1, 2, 3].map(i => { const q = interpolate(shut, [i * 0.18, i * 0.18 + 0.4], [0, 1], CL); return q <= 0 ? null : <g key={i} opacity={Math.min(1, q * 2)} transform={`translate(${(1 - q) * 60},0)`}><rect x={-112} y={-110 + i * 55} width={224} height={53} rx={4} fill={i % 2 ? '#5d4731' : '#6a5138'} stroke="#33261a" strokeWidth={3} /><path d={`M-96,${-92 + i * 55} q60,9 120,-2 t76,6`} stroke="#43321f" strokeWidth={3} fill="none" /><circle cx={-100} cy={-84 + i * 55} r={4} fill={V.ironL} /><circle cx={100} cy={-84 + i * 55} r={4} fill={V.ironL} /></g>; })}</g> : null}
  </g>
);
export const S0203: React.FC = () => {
  const S = useS();
  const ms = 30, MX = 330, MY = 572, mg = msgGeom(MX, MY, ms);
  const shut = S.on('any') ? S.ease('any', 34) : 0;
  const gl = S.ease('no', 22, 12);
  const t = S.on('order') ? Math.max(0, (S.f - S.at('order', 2)) / 30) : 0;
  const FXX = 560, FXW = 800, FXY = 196, FXH = 366;
  const CY = 378;
  const cap = S.on('once') ? S.ease('once', 14) : 0;
  const glow = S.on('sense') ? S.ease('sense', 14) : 0;
  return (<>
    <H at="no" color={C.red}>It doesn't compile</H>
    <CompilerMessage x={MX} y={MY} s={ms} at="no" d={4} text={E0369} stagger={4} />
    <div style={{position: 'absolute', left: mg.colX(20) - 4, top: mg.lineTop(4) - 2, width: mg.cw + 8, height: mg.lh + 2, borderRadius: 8, border: `4px solid ${C.red}`, background: rgba(C.red, 0.22), boxSizing: 'border-box', boxShadow: `0 0 ${10 + 22 * glow}px ${rgba(C.red, 0.5 + 0.45 * glow)}`, opacity: (S.on('body') ? 1 : 0.8) * S.ease('no', 12, 40)}} />
    {gl > 0 && t < 1.6 ? <Fx x={FXX} y={FXY} w={FXW} h={FXH} style={{transform: `translateY(${(1 - gl) * -30}px)`}} effects={t > 0 ? [shatter({time: t, pattern: 'glass', repetitions: 18, strength: 2.2, radius: 0.5, gravity: 6, randomness: 0.35, rotationSpeed: 0.35, seed: 11, extrusionDepth: 0.12})] : []}>
      <div style={{position: 'absolute', inset: 0, opacity: gl * (1 - interpolate(t, [0.9, 1.5], [0, 1], CL))}}><GlassGt w={FXW} h={FXH} /></div>
    </Fx> : null}
    <Svg>
      <g opacity={gl}><Crate x={700} y={CY} shut={shut} /><Crate x={1220} y={CY} shut={shut} /></g>
    </Svg>
    <Lab x={1380} y={330} w={460} s={32} c={C.text} o={cap}>Checked once, for every type <span style={{fontFamily: monoStack(MONO), color: C.teal}}>T</span> could ever be</Lab>
    <Lab x={1380} y={428} w={460} s={30} c={C.red} o={glow}>For some of them, this<br />line makes no sense</Lab>
    <Lab x={100} y={330} w={440} s={32} c={C.text} o={S.on('any') ? S.ease('any', 14, 10) : 0}><span style={{fontFamily: monoStack(MONO), color: C.teal}}>T</span> could be any type at all</Lab>
  </>);
};

// ------------------------------------------------------------------ S0204 Say what T must do: the net
export const S0204: React.FC = () => {
  const S = useS();
  const s = 38, X = 80, Y = 222, g = rustGeom(X, Y, s), GR = 920;
  const bnd = S.on('restrict') ? S.ease('restrict', 26) : 0;
  const net = S.on('restrict') ? S.ease('restrict', 44, 8) : 0;
  const NY = 560;
  const fall = (k: string) => S.on(k) ? interpolate(S.f, [S.at(k), S.at(k, 44)], [0, 1], CL) : 0;
  const a = fall('int'), b = fall('ch');
  const bp = S.on('barrel') ? interpolate(S.f, [S.at('barrel'), S.at('barrel', 15)], [0, 1], CL) : 0;
  const bounce = S.on('barrel') && S.f > S.at('barrel', 15) ? Math.exp(-(S.f - S.at('barrel', 15)) / 9) * Math.cos((S.f - S.at('barrel', 15)) / 3.2) : 0;
  const sag = bp >= 1 ? 44 + 22 * bounce : 0;
  const BX = 905, hold = S.on('pass') ? S.ease('pass', 18) : 0;
  const by = lerp(430, NY - 66 + 44, bp * bp) + (bp >= 1 ? 22 * bounce : 0);
  const sigShown = S.on('restrict');
  return (<>
    <H at="help">Say what <span style={{fontFamily: monoStack(MONO), color: C.teal}}>T</span> must do</H>
    {!sigShown || bnd < 1 ? <RustCard x={X} y={Y} s={s} at="help" w={55 * g.cw + 72} code={SIG_T} style={{opacity: 1 - bnd}} /> : null}
    {sigShown ? <RustCard x={X} y={Y} s={s} at="restrict" w={55 * g.cw + 72} code={SIG_BOUND} style={{opacity: bnd, transform: 'none'}} hl={[{line: 0, at: 'restrict', d: 4, from: 12, to: 34, color: C.green}, {line: 0, at: 'now', from: 11, to: 12, color: C.gold}]} /> : null}
    <CompilerMessage x={X} y={372} s={26} at="help" d={10} out="restrict" text={E0369_HELP} />
    <Svg>
      <Trellis x0={60} x1={1040} ground={GR} h={210} posts={[300, 560, 800, 1010]} />
      <Plant x={430} ground={GR} h={210} span={250} seed="a" s={0.58} grape={1} kind="pale" />
      <Plant x={680} ground={GR} h={210} span={250} seed="b" s={0.58} grape={1} kind="dark" />
      <Plant x={905} ground={GR} h={210} span={220} seed="c" s={0.54} grape={1} kind="pale" />
      <RoseBush x={172} ground={GR + 4} p={1} s={0.92} />
      <Net id="n204" x0={66} x1={1050} y={NY} y1={GR - 40} p={net} sag={{x: BX, d: sag}} />
      {hold > 0 ? <Barrel x={BX} y={by} s={0.98 * hold} rot={bp >= 1 ? 3 * bounce : -6 * (1 - bp)} label="Barrel" /> : null}
    </Svg>
    <div style={{position: 'absolute', left: 90, top: NY - 78, opacity: net > 0.9 ? S.ease('restrict', 12, 40) : 0, fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: C.teal, background: '#132422', border: `3px solid ${C.teal}`, borderRadius: 10, padding: '5px 16px'}}>PartialOrd</div>
    <Lab x={90} y={390} s={30} c={C.text} o={S.on('trait') ? S.ease('trait', 14) : 0}>a trait: something a type can do</Lab>
    <Lab x={90} y={432} s={30} c={C.teal} o={S.on('means') ? S.ease('means', 14) : 0}>this one: its values can be put in order</Lab>
    {/* i32 and char fall through the mesh to the vines */}
    {[[a, 'i32', 430], [b, 'char', 680]].map(([p, t, x]: any) => p > 0 ? <div key={t} style={{position: 'absolute', left: x - 70, width: 140, textAlign: 'center', top: lerp(420, 792, p * p * (3 - 2 * p)), opacity: Math.min(1, p * 5)}}><Badge t={t} s={32} color={C.teal} style={{background: '#14302c'}} /></div> : null)}
    <TerminalCard x={1096} y={372} s={26} w={700} at="run" cmd="cargo run -q" lines={GEN_OUT} />
    <RustCard x={1096} y={622} s={28} w={700} at="call" code={BARREL_CALL} border={C.red} hl={[{line: 0, at: 'call', d: 8, from: 0, to: 26, color: C.red}]} />
    <Lab x={1096} y={724} s={26} c={C.red} o={S.on('call') ? S.ease('call', 12, 10) : 0}>the error is here, at the call</Lab>
    <CompilerMessage x={1096} y={786} s={22.5} at="cant" text={E0277} w={748} />
    <Illus x={1096} y={880} t="for example · output trimmed" o={S.on('cant') ? S.ease('cant', 12) : 0} />
  </>);
};
void Draw; void Tx;
