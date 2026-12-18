// "Other languages" and "Globals".
import React from 'react';
import {invert} from '@remotion/effects/invert';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, paintRust, rustGeom, msgGeom} from '../rustkit';
import {Fx, Lab, Illus} from '../motifs';
import {R as PAL} from '../palette';
import {EXTERN_ABS, ABS_OUT, E_EXTERN, EXTERN_SAFE, CALL_FROM_C, C_MAIN, FROM_C_OUT, E_NO_MANGLE, NO_MANGLE_PLAIN, MANGLED, PLAIN_SYM,
  STATIC_HELLO, HELLO_OUT, STATIC_COUNTER, COUNTER_OUT, E0133_STATIC, PRINT_COUNTER, E_STATIC_REF, PRINT_RAW} from '../code';
import {Fence, Permit, Tx, OutLine, AMBER, AMBER_L, CREAM, STRIPE, INK, STEEL, STEEL_D, STEEL_L, BRASS, mix, lerp, cl01, smooth, mono, dk, lt} from '../world';
import {MsgLine} from './b';

// ------------------------------------------------------------------ S0501 Calling C
const IC = {g: 950, ox: 560, cx: 1560, top: 700};
/** A point on conductor k (0..2) of the interconnector, t from our tower (0) to C's (1). */
const wire = (k: number, t: number): [number, number] => {
  const x0 = IC.ox + k * 26, x1 = IC.cx + k * 26, y0 = IC.top + k * 22;
  return [lerp(x0, x1, t), y0 + Math.sin(t * Math.PI) * 70];
};
export const S0501: React.FC = () => {
  const S = useS();
  const draw = S.ease('ext', 30);
  const match = S.ease('how', 18);
  const out = S.on('three') ? cl01((S.f - S.at('three')) / 22) : -1, back = S.on('three', 22) ? cl01((S.f - S.at('three', 22)) / 22) : -1;
  const cols = [C.blue, C.teal, C.gold];
  return (<>
    <H at="other" color={C.teal}>Calling C</H>
    <RustCard code={EXTERN_ABS} x={100} y={210} s={22} at="other" d={4} border={C.violet} hl={[{line: 0, at: 'ext', color: C.teal, from: 7, to: 13, out: 'quoted'}, {line: 1, at: 'abs', color: C.blue, out: 'quoted'},
      {line: 0, at: 'quoted', color: C.gold, from: 14, to: 17, out: 'unsafe'}, {line: 0, at: 'unsafe', color: C.violet, from: 0, to: 6}, {line: 5, at: 'each', color: C.violet, from: 4, to: 12}, {line: 7, at: 'each', color: C.violet, from: 4, to: 5}, {line: 6, at: 'three', color: C.gold, from: 60, to: 67}]} />
    {S.on('ffi') ? <Lab x={1180} y={226} s={30} c={C.teal} o={S.ease('ffi', 14)}>foreign function interface (FFI)</Lab> : null}
    {S.on('quoted') ? <Lab x={1180} y={276} s={28} c={C.gold} o={S.ease('quoted', 14)}>"C": the application binary interface (ABI)</Lab> : null}
    <TerminalCard x={1180} y={360} w={620} s={22} at="each" d={10} cmdAt="each" lines={[{t: ABS_OUT, at: 'three', d: 50}]} />
    {S.on('err') ? <><MsgLine t={E_EXTERN} x={1180} y={536} at="err" s={22} /><Illus x={1180} y={598} t="for example: without unsafe" o={S.ease('err', 10)} /></> : null}
    <Svg>
      {/* our yard, fenced, and C's yard: no fence, no tags */}
      <rect x={60} y={IC.g - 4} width={1800} height={8} rx={4} fill="#2a2d34" />
      <g>{[IC.ox, IC.cx].map((x, i) => <g key={i}>
        <path d={`M${x - 50},${IC.g} L${x - 12},${IC.top - 30} H${x + 64} L${x + 100},${IC.g}`} fill="none" stroke={i ? '#8a8f98' : STEEL_L} strokeWidth={6} />
        <path d={`M${x - 36},${IC.g - 80} L${x + 86},${IC.g - 160} M${x + 86},${IC.g - 80} L${x - 36},${IC.g - 160}`} stroke={i ? '#6c717a' : STEEL} strokeWidth={3} />
        <rect x={x - 24} y={IC.top - 40} width={110} height={10} rx={4} fill={i ? '#8a8f98' : STEEL_L} />
        {[0, 1, 2].map(k => <g key={k}><line x1={x + k * 26} y1={IC.top - 30} x2={x + k * 26} y2={IC.top + k * 22 - 6} stroke="#c9b48a" strokeWidth={4} /></g>)}
      </g>)}</g>
      <Fence x0={80} x1={720} ground={IC.g} h={170} gate={{cx: 400, w: 120}} mesh={0.4} tint={STEEL} step={160} cell={16} />
      <Tx x={IC.cx + 26} y={IC.g + 40} s={30} c={C.dim}>C's side</Tx>
      <Tx x={IC.ox + 26} y={IC.g + 40} s={26} c={AMBER_L}>Rust's side</Tx>
      {/* three conductors, drawn across on {ext} */}
      {[0, 1, 2].map(k => { const pts = Array.from({length: 41}, (_, i) => wire(k, (i / 40) * draw)); return draw > 0 ? <path key={k} d={'M' + pts.map(p => p.join(',')).join(' L')} fill="none" stroke={mix('#c9b48a', cols[k], match)} strokeWidth={4} /> : null; })}
      {/* the breaker plate at the boundary */}
      {draw > 0.5 ? <g opacity={cl01((draw - 0.5) * 2)}><rect x={850} y={IC.top + 96} width={10} height={IC.g - IC.top - 96} fill={STEEL_D} /><rect x={760} y={IC.top + 60} width={190} height={56} rx={8} fill={AMBER_L} stroke={dk(AMBER, 0.3)} strokeWidth={3} /><text x={855} y={IC.top + 98} fontFamily={mono} fontSize={26} fontWeight={700} fill="#3a2a10" textAnchor="middle">extern "C"</text></g> : null}
      {/* the two ends match */}
      {match > 0 ? [0, 1].map(e => <g key={e} opacity={match}>{[0, 1, 2].map(k => { const [x, y] = wire(k, e ? 0.97 : 0.03); return <circle key={k} cx={x} cy={y} r={9} fill={cols[k]} />; })}</g>) : null}
      {out >= 0 && out < 1 ? (() => { const [x, y] = wire(0, smooth(out)); return <text x={x} y={y - 18} fontFamily={mono} fontSize={34} fontWeight={700} fill={C.gold} textAnchor="middle">-3</text>; })() : null}
      {back >= 0 && back < 1 ? (() => { const [x, y] = wire(1, 1 - smooth(back)); return <text x={x} y={y - 18} fontFamily={mono} fontSize={34} fontWeight={700} fill={C.green} textAnchor="middle">3</text>; })() : null}
    </Svg>
    {match > 0 ? <div style={{position: 'absolute', left: 890, top: 846, display: 'flex', gap: 14, opacity: match, alignItems: 'center'}}>
      {['arguments', 'return value', 'registers'].map((t, k) => <div key={t} style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: cols[k], border: `2px solid ${rgba(cols[k], 0.7)}`, borderRadius: 10, padding: '2px 12px'}}>{t}</div>)}
    </div> : null}
    {match > 0 ? <Illus x={890} y={896} t="illustration: both sides agree" o={match} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 Safe by your say-so (invert)
export const S0502: React.FC = () => {
  const S = useS();
  const s = 30, X = 100, Y = 240, g = rustGeom(X, Y, s);
  const L = EXTERN_SAFE.split('\n');
  const W = Math.round(Math.max(...L.map(l => l.length)) * s * 0.6 + 72), Hh = 44 + L.length * s * 1.5;
  const amber = S.ease('block', 16);
  const flip = S.on('mark') ? S.ease('mark', 14) : 0;
  const ground = (a: number) => `rgba(184,144,79,${a})`;
  const lineBox = (i: number) => ({left: X + 10, top: g.lineTop(i), width: W - 20, height: g.lh});
  const lb1 = lineBox(1);
  const callOk = S.ease('call', 14);
  const sig = S.lin('promise', 22);
  const pIn = S.sp('promise', 0, {damping: 15});
  return (<>
    <H at="some" color={C.blue}>Safe by your say-so</H>
    {/* the card, drawn here so the yard's amber can sit behind its lines */}
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: Hh, borderRadius: 18, background: PAL.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: S.ease('some', 10)}} />
    {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', ...lineBox(i), background: ground(0.42 * amber), borderRadius: 6}} />)}
    {L.map((l, i) => <div key={i} style={{position: 'absolute', left: g.colX(0), top: g.lineTop(i), height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: PAL.ident, opacity: S.ease('some', 10)}}>{paintRust(l)}</div>)}
    {/* one line flipped: invert turns its amber ground to safe code's blue */}
    {flip > 0 ? <Fx x={lb1.left} y={lb1.top} w={lb1.width} h={lb1.height} effects={[invert({amount: flip})]}>
      <div style={{position: 'absolute', inset: 0, background: '#b8904f', borderRadius: 6}} />
      <div style={{position: 'absolute', left: g.colX(0) - lb1.left, top: 0, height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: '#0c1019', fontWeight: 700}}>{L[1]}</div>
    </Fx> : null}
    {amber > 0 ? <Lab x={X + W + 30} y={g.lineTop(0) + 6} s={28} c={AMBER_L} o={amber}>unsafe by default</Lab> : null}
    {S.on('any') ? <Lab x={X} y={Y + Hh + 44} s={34} c={C.text} o={S.ease('any', 14)}>abs: any <span style={{fontFamily: mono, color: C.teal}}>i32</span> in, no memory touched</Lab> : null}
    {callOk > 0 ? <><div style={{position: 'absolute', left: g.colX(56) - 6, top: g.lineTop(5), width: 7 * s * 0.6 + 12, height: g.lh, background: rgba(C.blue, 0.22 * callOk), borderRadius: 6}} />
      <Lab x={X} y={Y + Hh + 106} s={34} c={C.green} o={callOk}>✓ the call needs no <span style={{fontFamily: mono, color: C.violet}}>unsafe</span> block</Lab></> : null}
    {S.on('doesnt') ? <Lab x={X} y={Y + Hh + 168} s={34} c={C.gold} o={S.ease('doesnt', 14)}>writing <span style={{fontFamily: mono}}>safe</span> doesn't make it safe</Lab> : null}
    {S.on('promise') ? <Svg>
      <Permit x={lerp(X + W + 140, X + W + 26, pIn)} y={g.lineTop(1) + 8} w={400} s={1} rot={lerp(6, -2, pIn)} o={Math.min(1, pIn * 1.5)} lines={['safe fn abs: no memory touched,', 'fine for any i32']} sig={sig} signer="yours" />
      {/* the clip that holds it to the flipped line */}
      <g opacity={cl01(pIn * 2)}><rect x={X + W - 16} y={g.lineY(1) - 13} width={58} height={26} rx={5} fill={STEEL_L} stroke={STEEL_D} strokeWidth={2} /><rect x={X + W - 6} y={g.lineY(1) - 4} width={38} height={8} rx={3} fill={STEEL_D} /></g>
    </Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 Calling Rust from C
const PR = {x: 1270, y: 236, w: 300, h: 260}, RAM = 100;
/** A paper name tag. extra: characters drawn in slate around the name. */
const NameTag: React.FC<{x: number; y: number; parts: [string, boolean][]; o?: number; s?: number; red?: number}> = ({x, y, parts, o = 1, s = 26, red = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, background: CREAM, border: `2px solid ${mix(dk(CREAM, 0.25), C.red, red)}`, boxShadow: red > 0 ? `0 0 0 ${3 * red}px ${rgba(C.red, 0.6)}` : '0 8px 18px rgba(0,0,0,0.4)', borderRadius: 8, padding: '6px 16px 6px 30px', fontFamily: mono, fontSize: s, fontWeight: 700, whiteSpace: 'pre', color: INK}}>
    <div style={{position: 'absolute', left: 9, top: '50%', width: 10, height: 10, marginTop: -5, borderRadius: 5, background: '#1b1d22'}} />
    {parts.map(([t, slate], i) => <span key={i} style={{color: slate ? '#7d8595' : INK}}>{t}</span>)}
  </div>
);
export const S0503: React.FC = () => {
  const S = useS();
  // tag 1 (mangled): slides in on {mangles}, stamped, comes out long on {long}
  const t1in = S.ease('mangles', 20), stamp1 = interpolate(S.f, [S.at('mangles', 22), S.at('mangles', 28), S.at('mangles', 40)], [0, 1, 0], CL);
  const t1out = S.ease('long', 22);
  const t2in = S.ease('off', 20, 16), stamp2 = interpolate(S.f, [S.at('off', 38), S.at('off', 44), S.at('off', 56)], [0, 1, 0], CL), t2out = S.ease('off', 20, 56);
  const dup = S.ease('two', 20);
  const ram = Math.max(stamp1, stamp2);
  const cIn = S.ease('prints', 14);
  return (<>
    <H at="other" color={C.teal}>Calling Rust from C</H>
    <RustCard code={CALL_FROM_C} x={100} y={210} s={26} at="other" d={4} border={C.violet} lineAt={['off', undefined, undefined, undefined]}
      hl={[{line: 1, at: 'ext', color: C.teal, from: 4, to: 14, out: 'mangles'}, {line: 0, at: 'off', color: C.gold, from: 9, to: 18, out: 'attr'}, {line: 0, at: 'attr', color: C.violet, from: 2, to: 8, out: 'prints'}, {line: 1, at: 'prints', color: C.green, from: 18, to: 29}]} />
    {S.on('lib') ? <Lab x={100} y={430} s={28} c={C.dim} o={S.ease('lib', 14)}>built as a library</Lab> : null}
    {/* the stamping press */}
    <Svg>
      <rect x={PR.x} y={PR.y} width={PR.w} height={24} rx={6} fill={STEEL_D} />
      <rect x={PR.x + 20} y={PR.y + 24} width={26} height={PR.h - 24} fill={STEEL} /><rect x={PR.x + PR.w - 46} y={PR.y + 24} width={26} height={PR.h - 24} fill={STEEL} />
      <rect x={PR.x - 30} y={PR.y + PR.h} width={PR.w + 60} height={28} rx={6} fill={STEEL_D} />
      <text x={PR.x + PR.w / 2} y={PR.y + PR.h + 66} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.dim} textAnchor="middle">the compiler</text>
    </Svg>
    {/* tag 1: in from the left, out long on the right */}
    {t1in > 0 && t1out < 0.05 ? <NameTag x={lerp(1000, PR.x + 40, t1in)} y={PR.y + 190} parts={[['call_from_c', false]]} o={1 - stamp1 * 0.3} /> : null}
    {t1out > 0 ? <NameTag x={lerp(PR.x + 40, 1000, t1out)} y={lerp(PR.y + 190, 600, t1out)} parts={[['__RNvCs…_9u_mangled11', true], ['call_from_c', false]]} /> : null}
    {t1out > 0.5 ? <Illus x={1000} y={560} t="output trimmed" o={cl01((t1out - 0.5) * 2)} /> : null}
    {/* the ram, drawn over the tag it stamps */}
    <Svg><rect x={PR.x + 90} y={PR.y + 24} width={PR.w - 180} height={RAM * ram + 2} fill="#59606c" /><rect x={PR.x + 70} y={PR.y + 24 + RAM * ram} width={PR.w - 140} height={80} rx={6} fill={STEEL_L} stroke={STEEL_D} strokeWidth={3} /></Svg>
    {/* tag 2, after no mangle: unchanged */}
    {t2in > 0 && t2out < 0.05 ? <NameTag x={lerp(1000, PR.x + 40, t2in)} y={PR.y + 190} parts={[['call_from_c', false]]} /> : null}
    {t2out > 0 ? <NameTag x={lerp(PR.x + 40, 1000, t2out)} y={lerp(PR.y + 190, 676, t2out)} parts={[['_', true], ['call_from_c', false]]} red={dup} /> : null}
    {dup > 0 ? <NameTag x={lerp(1700, 1000, dup)} y={740} parts={[['_', true], ['call_from_c', false]]} red={dup} o={cl01(dup * 2)} /> : null}
    {dup > 0 ? <Lab x={1262} y={716} s={26} c={C.red} o={cl01(dup * 2 - 1)}>another library: the same name</Lab> : null}
    {S.on('attr') ? <><Lab x={1184} y={806} s={24} mono c={C.text} o={S.ease('attr', 12)}>{NO_MANGLE_PLAIN}</Lab><MsgLine t={E_NO_MANGLE} x={1180} y={846} at="attr" s={21} /><Illus x={1180} y={906} t="for example: without unsafe" o={S.ease('attr', 10)} /></> : null}
    {/* the C side */}
    <RustCard code={C_MAIN} x={100} y={640} s={22} at="prints" border={C.slate} title="main.c" />
    {cIn > 0 ? (() => { const y0 = 640 + 46 + 22 + 3.5 * 33, L = 560, p = S.ease('prints', 24, 4); return <Svg><path d={`M${372},${y0} C${520},${y0} ${510},${600} ${510},${418}`} fill="none" stroke={C.green} strokeWidth={4} strokeDasharray={`${L * p} ${L}`} opacity={cIn} />
      {p > 0.95 ? <polygon points="510,412 500,432 520,432" fill={C.green} /> : null}</Svg>; })() : null}
    <TerminalCard x={560} y={820} s={22} at="prints" d={8} cmd="" lines={[{t: FROM_C_OUT, at: 'prints', d: 20, c: C.green}]} rows={1} />
  </>);
};

// ------------------------------------------------------------------ S0601 A global, at one address
const SOCK = (cx: number) => [cx - 140, cx, cx + 140];
const Socket: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g opacity={o}><rect x={x - 54} y={y} width={108} height={70} rx={10} fill="#1d2027" stroke="#4a4f5a" strokeWidth={3} /><rect x={x - 30} y={y + 18} width={60} height={34} rx={6} fill="#0f1114" /></g>
);
export const S0601: React.FC = () => {
  const S = useS();
  const sock = S.ease('how', 18);
  const wires = S.ease('fixed', 30);
  const cst = S.ease('const', 20);
  const SX = 1160, CXc = 1640, TOPY = 520, SY = 840;
  return (<>
    <H at="third" color={C.gold}>A global, at one address</H>
    <RustCard code={STATIC_HELLO} x={100} y={220} s={28} at="third" d={4} border={C.violet} hl={[{line: 0, at: 'static', color: C.violet, from: 0, to: 6, out: 'hello'}, {line: 0, at: 'hello', color: C.gold, from: 27, to: 42, out: 'live'}, {line: 0, at: 'live', color: C.orange, from: 20, to: 24, out: 'safe'}, {line: 3, at: 'safe', color: C.blue}]} />
    {S.on('live') ? <Lab x={100} y={500} s={28} c={C.orange} o={S.ease('live', 14)}>lives as long as the program: <span style={{fontFamily: mono}}>&amp;'static str</span>, worked out for you</Lab> : null}
    {S.on('safe') ? <><TerminalCard x={100} y={560} s={26} at="safe" cmdAt="safe" lines={[{t: HELLO_OUT, at: 'safe', d: 20}]} /><Lab x={100} y={760} s={28} c={C.green} o={S.ease('safe', 12, 20)}>✓ reading it is safe</Lab></> : null}
    <Svg>
      {/* static: one cell, one address, a wire to each use */}
      {sock > 0 ? <g opacity={sock}>
        <text x={SX} y={TOPY - 60} fontFamily={mono} fontSize={30} fontWeight={700} fill={C.violet} textAnchor="middle">static</text>
        {SOCK(SX).map((x, i) => <Socket key={i} x={x} y={SY} />)}
        <rect x={SX - 130} y={TOPY - 30} width={260} height={90} rx={14} fill="#20242c" stroke={rgba(C.gold, 0.6)} strokeWidth={4} />
        <text x={SX} y={TOPY + 26} fontFamily={mono} fontSize={26} fontWeight={700} fill={C.gold} textAnchor="middle">"Hello, world!"</text>
      </g> : null}
      {wires > 0 ? SOCK(SX).map((x, i) => { const L = 400; return <path key={i} d={`M${SX},${TOPY + 60} C${SX},${TOPY + 180} ${x},${SY - 120} ${x},${SY + 30}`} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - cl01(wires * 1.4 - i * 0.2))} />; }) : null}
      {wires > 0 ? SOCK(SX).map((x, i) => <circle key={i} cx={x} cy={SY + 35} r={10} fill={C.gold} opacity={cl01(wires * 1.4 - i * 0.2 - 0.6) * 2} />) : null}
      {/* const: copies printed into each socket, the cell above fades */}
      {cst > 0 ? <g opacity={cst}>
        <text x={CXc} y={TOPY - 60} fontFamily={mono} fontSize={30} fontWeight={700} fill={C.teal} textAnchor="middle">const</text>
        <g opacity={1 - 0.75 * S.ease('const', 20, 30)}><rect x={CXc - 130} y={TOPY - 30} width={260} height={90} rx={14} fill="#20242c" stroke={rgba(C.teal, 0.6)} strokeWidth={4} strokeDasharray="10 6" />
          <text x={CXc} y={TOPY + 26} fontFamily={mono} fontSize={26} fontWeight={700} fill={C.teal} textAnchor="middle">"Hello, world!"</text></g>
        {SOCK(CXc).map((x, i) => <g key={i}><Socket x={x} y={SY} /></g>)}
      </g> : null}
      {cst > 0 ? SOCK(CXc).map((x, i) => { const t = S.ease('const', 16, 10 + i * 6); return t > 0 ? <g key={i} transform={`translate(${lerp(CXc, x, t)},${lerp(TOPY + 30, SY - 6, t)})`} opacity={t}><rect x={-64} y={-34} width={128} height={46} rx={8} fill="#1f2a2a" stroke={C.teal} strokeWidth={3} /><text x={0} y={-3} fontFamily={mono} fontSize={20} fontWeight={700} fill={C.teal} textAnchor="middle">"Hello…"</text></g> : null; }) : null}
    </Svg>
    {sock > 0 ? <Lab x={SX - 230} w={460} center y={SY + 84} s={24} c={C.dim} o={sock}>three uses in the code</Lab> : null}
    {wires > 0 ? <Lab x={SX - 230} w={460} center y={TOPY - 130} s={26} c={C.gold} o={wires}>one fixed address</Lab> : null}
    {cst > 0 ? <Lab x={CXc - 230} w={460} center y={TOPY - 130} s={26} c={C.teal} o={cst}>may be copied into each use</Lab> : null}
    {cst > 0 ? <Lab x={CXc - 230} w={460} center y={SY + 84} s={24} c={C.dim} o={cst}>for example</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 A global you can change
const YD = {x0: 1300, x1: 1840, g: 560, h: 200, gate: 1450};
const Thread: React.FC<{x: number; y: number; c?: string; o?: number; step?: number}> = ({x, y, c = C.blue, o = 1, step = 0}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <circle cx={0} cy={-62} r={14} fill={c} /><path d={`M0,-48 V-12 M0,-36 L${-14 + 6 * Math.sin(step)},-18 M0,-36 L${14 - 6 * Math.sin(step)},-18 M0,-12 L${-10 * Math.sin(step)},14 M0,-12 L${10 * Math.sin(step)},14`} stroke={c} strokeWidth={7} strokeLinecap="round" fill="none" />
  </g>
);
const typeIn = (t: string, p: number) => t.slice(0, Math.ceil(t.length * cl01(p)));
export const S0602: React.FC = () => {
  const S = useS();
  const g = rustGeom(100, 196, 22);
  const yard = S.ease('counter', 18);
  const race = S.on('race') && !S.on('counter', 10) ? S.lin('race', 40) : -1;
  const raceO = race >= 0 ? cl01(race * 4) * (1 - S.lin('counter', 10)) : 0;
  const pass = S.on('three') ? cl01((S.f - S.at('three')) / 36) : -1;
  const roll = S.on('three', 18) ? cl01((S.f - S.at('three', 18)) / 18) : 0;
  const lift = S.sp('comment', 0, {damping: 16});
  const write = S.lin('rule', 36);
  const clipP = S.ease('custom', 20, -40);
  const px = lerp(g.colX(4), 1240, lift), py = lerp(g.lineTop(2), 700, lift), ps = lerp(0.8, 1, lift);
  const value = Math.round(lerp(0, 3, roll));
  const custom = S.sp('every', 14, {damping: 15});
  const gateOpen = pass >= 0 && pass < 1 ? Math.sin(pass * Math.PI) : 0;
  return (<>
    <H at="mut" color={C.gold}>A global you can change</H>
    <RustCard code={STATIC_COUNTER} x={100} y={196} s={22} at="mut" d={4} border={C.violet} dimLines={[{lines: [2, 3, 4], at: 'comment'}]}
      hl={[{line: 0, at: 'mut', color: C.violet, from: 0, to: 10, out: 'counter'}, {line: 0, at: 'counter', color: C.gold, from: 11, to: 27, out: 'add'}, {line: 5, at: 'add', color: C.violet, from: 0, to: 22, out: 'three'}, {line: 14, at: 'three', color: C.gold, out: 'comment'}, {line: 5, at: 'every', color: C.violet, from: 0, to: 6}, {line: 12, at: 'every', d: 14, color: C.violet, from: 4, to: 12}, {line: 13, at: 'every', d: 14, color: C.gold}]} />
    <Svg>
      <g opacity={yard}>
        <rect x={YD.x0} y={YD.g - YD.h - 8} width={YD.x1 - YD.x0} height={YD.h + 8} rx={8} fill={rgba(AMBER, 0.12)} />
        <Fence x0={YD.x0} x1={YD.x1} ground={YD.g} h={YD.h} gate={{cx: YD.gate, w: 120, open: gateOpen}} mesh={0.4} tint={STEEL} step={180} cell={16} />
        {/* the counter: an odometer on a board in the yard */}
        <text x={1700} y={YD.g - 170} fontFamily={mono} fontSize={24} fontWeight={700} fill={C.text} textAnchor="middle">COUNTER</text>
        <rect x={1610} y={YD.g - 156} width={180} height={100} rx={12} fill="#20242c" stroke={rgba(C.gold, 0.7)} strokeWidth={4} />
        <text x={1700} y={YD.g - 84} fontFamily={mono} fontSize={64} fontWeight={700} fill={C.gold} textAnchor="middle">{value}</text>
      </g>
      {race >= 0 ? <g>{[0, 1].map(k => <Thread key={k} x={k ? lerp(1840, YD.gate + 40, race) : lerp(1300, YD.gate - 40, race)} y={YD.g + 80} c={k ? C.red : C.blue} step={S.f / 2.5} o={raceO} />)}</g> : null}
      {pass >= 0 && pass < 1 ? <Thread x={pass < 0.5 ? lerp(1320, YD.gate, pass * 2) : YD.gate} y={pass < 0.5 ? YD.g + 80 : lerp(YD.g + 80, YD.g - 30, (pass - 0.5) * 2)} o={pass < 0.75 ? 1 : 1 - (pass - 0.75) * 4} step={S.f / 2.5} /> : null}
      {/* the SAFETY comment, lifted out as a permit, then hung on the gate */}
      {clipP > 0 ? <line x1={YD.gate} y1={YD.g} x2={YD.gate} y2={lerp(YD.g, 690, clipP)} stroke={STEEL_L} strokeWidth={3} strokeDasharray="6 4" /> : null}
      {S.on('comment') ? <Permit x={px} y={py} s={ps} w={420} title="SAFETY" lines={[typeIn('only from one thread', write * 2), typeIn('at a time', write * 2 - 1)]} sig={0} clip={clipP > 0.9} o={Math.min(1, lift * 1.4)} /> : null}
      {/* a small permit by the SAFETY comment in main */}
      {custom > 0.02 ? <g transform={`translate(${g.colX(71) + 4},${g.lineTop(13) + 3}) scale(${custom})`}><rect width={40} height={28} rx={4} fill={CREAM} /><rect width={40} height={8} rx={3} fill={STRIPE} /></g> : null}
    </Svg>
    {race >= 0 ? <Lab x={1330} y={YD.g + 110} s={26} c={C.red} o={raceO}>two threads at once: a data race</Lab> : null}
    {S.on('three', 36) ? <OutLine x={1610} y={YD.g + 30} t={COUNTER_OUT} s={30} o={S.ease('three', 10, 36)} /> : null}
    {S.on('mut', 40) ? <div style={{opacity: 1 - 0.45 * S.ease('counter', 12)}}><MsgLine t={E0133_STATIC} x={100} y={850} at="mut" d={40} s={20} /><Illus x={100} y={910} t="for example: without unsafe · output trimmed" o={S.ease('mut', 10, 40)} /></div> : null}
    {S.on('custom', 10) ? <Lab x={1240} y={936} s={24} c={C.text} o={S.ease('custom', 14, 10)}>a SAFETY comment on every unsafe fn and block</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0603 Not even a reference
export const S0603: React.FC = () => {
  const S = useS();
  const s = 36, cw = s * 0.6;
  const cut = PRINT_COUNTER.lastIndexOf('COUNTER'), head = PRINT_COUNTER.slice(0, cut), tail = PRINT_COUNTER.slice(cut);
  const gap = S.ease('quiet', 16) * (1 - S.ease('raw', 16));
  const redA = S.ease('denies', 12);
  const raw = S.ease('raw', 16, 6);
  const lineW = (head.length + tail.length) * cw;
  const X = 960 - lineW / 2, Y = 300;
  const dimErr = S.ease('raw', 14);
  return (<>
    <H at="print" color={C.red}>Not even a reference</H>
    {/* the println line, opened up to show the hidden & */}
    {raw < 1 ? <div style={{position: 'absolute', left: X, top: Y, fontFamily: mono, fontSize: s, whiteSpace: 'pre', opacity: 1 - raw}}>
      <span>{paintRust(head)}</span>
      <span style={{display: 'inline-block', width: gap * cw * 2.2, textAlign: 'center', color: mix('#8a93a6', C.red, redA), fontWeight: 700, overflow: 'hidden', verticalAlign: 'top'}}>{gap > 0.2 ? '&' : ''}</span>
      <span>{paintRust(tail)}</span>
    </div> : null}
    {raw > 0 ? <div style={{position: 'absolute', left: 960 - PRINT_RAW.length * cw / 2, top: Y, fontFamily: mono, fontSize: s, whiteSpace: 'pre', opacity: raw}}>{paintRust(PRINT_RAW)}</div> : null}
    {raw > 0 ? <div style={{position: 'absolute', left: 960 - PRINT_RAW.length * cw / 2 + 26 * cw - 4, top: Y + s * 1.25, width: 18 * cw + 8, height: 4, background: C.gold, opacity: raw, borderRadius: 2}} /> : null}
    {gap > 0.3 && raw < 0.5 ? <><Lab x={X + head.length * cw - 60} w={gap * cw * 2.2 + 120} center y={Y + 64} s={24} c={mix(C.dim, C.red, redA)} o={cl01((gap - 0.3) * 3)}>taken behind the scenes</Lab><Illus x={X + lineW + 50} y={Y + 10} t="illustration" o={cl01((gap - 0.3) * 3)} /></> : null}
    <div style={{opacity: 1 - 0.65 * dimErr}}>
      <CompilerMessage text={E_STATIC_REF} x={360} y={440} s={24} at="msg" />
      {S.on('msg') ? <Illus x={360} y={404} t="output trimmed" o={S.ease('msg', 10)} /> : null}
    </div>
    {S.on('raw', 20) ? <OutLine x={360} y={680} t={COUNTER_OUT} s={34} o={S.ease('raw', 10, 20)} /> : null}
    {S.on('raw', 20) ? <Lab x={634} y={692} s={28} c={C.green} o={S.ease('raw', 10, 20)}>✓ read through a raw pointer</Lab> : null}
    {/* better still: a mutex */}
    {S.on('better') ? <Svg>
      <g opacity={S.ease('better', 16)} transform={`translate(1300,${800 - 10 * S.sp('mutex')})`}>
        <rect x={-150} y={-60} width={300} height={130} rx={18} fill="#1f2a3a" stroke={C.blue} strokeWidth={4} />
        <path d="M-118,-12 v-22 a26,26 0 0 1 52,0 v22" fill="none" stroke={C.gold} strokeWidth={8} /><rect x={-130} y={-14} width={76} height={58} rx={10} fill={C.gold} /><circle cx={-92} cy={12} r={7} fill="#1f2a3a" />
        <text x={30} y={14} fontFamily={mono} fontSize={30} fontWeight={700} fill={C.teal} textAnchor="middle">Mutex</text>
      </g>
    </Svg> : null}
    {S.on('mutex') ? <Lab x={1100} y={900} w={400} center s={26} c={C.text} o={S.ease('mutex', 12)}>a thread-safe type</Lab> : null}
    {S.on('check') ? <Lab x={1100} y={944} w={400} center s={28} c={C.green} o={S.ease('check', 12)}>✓ the compiler checks it</Lab> : null}
  </>);
};
