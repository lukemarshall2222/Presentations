// "Operators and defaults": teaching plus, inside Add, mm + m (vibrance), the other way round (pause), what a default is for.
import React from 'react';
import {vibrance} from '@remotion/effects/vibrance';
import {C, FONT, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, termGeom, paintRust} from '../rustkit';
import {Fx, Illus, Lab, Question, useAfterGap} from '../motifs';
import {Tx, mix, lerp, smooth, cl01, path, mono, dk, lt, BRASS, STEEL, MM, MET, PAPER} from '../world';
import {POINT_EXPR, ADD_POINT, POINT_OUT, E0369_POINT_HEAD, ADD_DEF, IMPL_ADD_POINT, MM_STRUCTS, MM_IMPL, MM_EXPR, MM_OUT, M_PLUS_MM, E0369_MM, MM_IMPL_LINE, STACK, GROW_OLD, GROW_NEW, GROW_IMPLS} from '../code';

const CODE_BG = '#1b1e25';

// ------------------------------------------------------------------ S0201 Teaching plus
const ES = 40, EW = ES * 0.6, EX = 960 - (POINT_EXPR.length * EW) / 2, EY = 300, PLUS = 21;
const ecx = (i: number) => EX + (i + 0.5) * EW;
/** The + as a coin: a plus on the front and Add::add on the back. flip 0 front .. 1 back; disc 0 = just the glyph. */
const Coin: React.FC<{x: number; y: number; r: number; flip: number; disc: number}> = ({x, y, r, flip, disc}) => {
  const sx = Math.cos(Math.PI * flip), back = sx < 0;
  return (
    <g transform={`translate(${x},${y}) scale(${Math.max(0.04, Math.abs(sx))},1)`}>
      <g opacity={disc}>
        <circle r={r + 2} fill="#000" opacity={0.35} transform="translate(4,6)" />
        <circle r={r} fill={back ? '#e9b44c' : BRASS} stroke="#8a6420" strokeWidth={r * 0.08} />
        <circle r={r * 0.82} fill="none" stroke="#fff3c8" strokeOpacity={0.45} strokeWidth={r * 0.04} />
      </g>
      {back ? <text x={0} y={r * 0.13} fontFamily={mono} fontWeight={700} fontSize={r * 0.36} fill="#1f3c75" textAnchor="middle">Add::add</text>
        : <path d={`M${-r * 0.42},0 H${r * 0.42} M0,${-r * 0.42} V${r * 0.42}`} stroke={mix(C.text, '#3a2a10', disc)} strokeWidth={Math.max(4, r * 0.16)} strokeLinecap="round" />}
    </g>
  );
};
export const S0201: React.FC = () => {
  const S = useS();
  const lift = path(S.f, [[S.at('each', -2), 0], [S.at('each', 14), 1], [S.at('impl', 10), 1], [S.at('impl', 26), 0]]);
  const flip = path(S.f, [[S.at('each', 4), 0], [S.at('each', 20), 1], [S.at('impl', 4), 1], [S.at('impl', 18), 0]]);
  const disc = cl01(lift * 2.5);
  const cardIn = S.on('impl') ? S.sp('impl', 0, {damping: 16}) : 0;
  const ks = 24, KX = 960 - Math.round((42 * ks * 0.6 + 64) / 2), KY = 420;
  const hx = S.on('x') && !S.on('y'), hy = S.on('y') && !S.on('three');
  // the digits slide from the two points into the printed sum
  const OX = 1360, OY = 500, os = 28, tg = termGeom(OX, OY, os);
  const go = smooth(S.lin('three', 24)), done = S.on('three', 24);
  const fly = (from: number, to: number, dgt: string) => {
    if (go <= 0 || done) return null;
    const x = lerp(ecx(from), tg.colX(to + 0.5), go), y = lerp(EY + 30, tg.lineY(1), go) - Math.sin(go * Math.PI) * 110;
    return <Tx key={from} x={x} y={y + lerp(14, 10, go)} s={lerp(40, 28, go)} m c={C.gold}>{dgt}</Tx>;
  };
  const exprChars = POINT_EXPR.split('').map((ch, i) => (i === PLUS ? ' ' : ch)).join('');
  const lit = (i: number) => (hx && (i === 11 || i === 34)) || (hy && (i === 17 || i === 40));
  const plusY = EY + 30 - lift * 90;
  return (<>
    <div style={{position: 'absolute', left: EX, top: EY, fontFamily: mono, fontSize: ES, fontWeight: 700, whiteSpace: 'pre', lineHeight: `${ES * 1.5}px`, opacity: S.ease('no', 12)}}>{paintRust(exprChars)}</div>
    {[11, 17, 34, 40].map(i => lit(i) ? <div key={i} style={{position: 'absolute', left: EX + i * EW - 5, top: EY + 6, width: EW + 10, height: ES * 1.3, borderRadius: 8, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.15)}} /> : null)}
    <Illus x={EX + POINT_EXPR.length * EW + 24} y={EY + 16} t="for example" o={S.ease('no', 12, 10)} />
    {cardIn > 0 ? <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - cardIn) * 110}px)`, opacity: cl01(cardIn * 1.5)}}>
      <Svg><path d={`M960,${EY + 62} V${KY - 4}`} stroke={BRASS} strokeWidth={4} strokeDasharray="6 7" /></Svg>
      <RustCard x={KX} y={KY} s={ks} code={ADD_POINT} at="impl" hl={[{line: 0, at: 'ov', out: 'here', color: C.teal, from: 0, to: 18}, {line: 5, at: 'x', out: 'y', color: C.gold, from: 12, to: 32}, {line: 6, at: 'y', out: 'three', color: C.gold, from: 12, to: 32}]} />
    </div> : null}
    <Svg>
      <Coin x={960} y={plusY} r={lerp(22, 60, lift)} flip={flip} disc={disc} />
      {fly(11, 11, '1')}{fly(34, 11, '2')}{fly(17, 17, '0')}{fly(40, 17, '3')}
    </Svg>
    <Lab x={460} w={1000} center y={EY + 156} s={30} c={C.blue} o={S.ease('each', 12, 16) * (1 - S.lin('impl', 8))}>every operator has a trait in std::ops</Lab>
    <Lab x={KX} y={KY + 418} s={28} c={C.teal} o={S.ease('ov', 12)}>operator overloading: + on your own type</Lab>
    <TerminalCard x={OX} y={OY} w={460} s={os} at="three" d={-40} cmd="cargo run" lines={[{t: POINT_OUT, at: 'three', d: 24}]} />
    {S.on('three', 24) ? <div style={{position: 'absolute', left: tg.colX(11) - 6, top: tg.lineTop(1) + 2, width: tg.colX(18) - tg.colX(11) + 12, height: tg.lh - 4, borderRadius: 8, border: `3px solid ${C.gold}`, opacity: S.ease('three', 10, 24) * (1 - S.lin('without', 10))}} /> : null}
    <CompilerMessage x={KX + 20} y={900} s={22} at="without" text={E0369_POINT_HEAD} />
    <Lab x={KX + 680} y={918} s={24} c={C.dim} o={S.ease('without', 10, 8)}>without the impl</Lab>
  </>);
};

// ------------------------------------------------------------------ S0202 Inside Add
export const S0202: React.FC = () => {
  const S = useS();
  const X = 200, Y = 330, s = 40, g = rustGeom(X, Y, s);
  const out = S.ease('out', 10) * (1 - S.lin('out', 14, 40));
  const tag = S.on('dflt') ? S.sp('dflt', 0, {damping: 9, stiffness: 110}) : 0;
  const thr = S.ease('dflt', 30, 16);
  const TGX = g.colX(19), TGY = 232;
  const glow = S.on('nosay') ? (0.5 + 0.5 * Math.sin((S.f - S.at('nosay')) / 5)) * (1 - S.lin('why', 8)) : 0;
  // the impl line below: its missing brackets opened as an empty pair, a copy of the tag flying in
  const LY = 760, ls = 40;
  const imp = S.on('why') ? S.sp('why', 0, {damping: 16}) : 0;
  const open = S.ease('why', 14, 10);
  const BW = open * 7.6 * ls * 0.6; // room for <Point>
  const AX = 160 + 8 * ls * 0.6; // after "impl Add"
  const fl = smooth(S.lin('why', 22, 26)), landed = S.on('why', 48);
  const word = S.on('why', 56) ? 'Point' : 'Self';
  const flip = S.on('why', 48) ? Math.abs(Math.cos(Math.PI * cl01((S.f - S.at('why', 48)) / 16))) : 1;
  // the thread from the tag round the card's right side to Rhs in the method
  const rx = g.colX(23.5), ry = g.lineTop(3) + g.lh;
  const thread = `M${TGX + 150},${TGY} H${X + 1150} V${ry + 30} H${rx} V${ry - 2}`;
  return (<>
    <RustCard x={X} y={Y} s={s} code={ADD_DEF} at="def" type="def" typeDur={36} hl={[{line: 0, at: 'rhs', color: C.gold, from: 10, to: 13}, {line: 0, at: 'dflt', color: C.gold, from: 13, to: 18}, {line: 3, at: 'dflt', d: 40, color: C.gold, from: 22, to: 25}]} />
    {out > 0 ? <div style={{position: 'absolute', left: g.colX(9) - 5, top: g.lineTop(1) + 4, width: 6 * s * 0.6 + 10, height: g.lh - 8, borderRadius: 7, border: `3px dashed ${C.teal}`, opacity: out}} /> : null}
    <Lab x={X + 1110} y={g.lineTop(1) + 14} s={30} c={C.teal} o={out}>associated type</Lab>
    <Svg>
      {tag > 0 ? <g opacity={cl01(tag * 2)}>
        <path d={`M${g.colX(11.5)},${g.lineTop(0) + 6} Q${g.colX(13)},${TGY + 50} ${TGX - 8},${TGY}`} fill="none" stroke="#b9a47a" strokeWidth={3} />
        <g transform={`translate(${TGX},${TGY}) rotate(${(1 - tag) * -30})`}>
          <path d="M-10,0 L14,-30 H150 V30 H14 Z" fill={PAPER} stroke={dk(PAPER, 0.3)} strokeWidth={2} />
          <circle cx={6} cy={0} r={6} fill="#3a3024" />
          <text x={84} y={11} fontFamily={mono} fontSize={32} fontWeight={700} fill={dk(C.teal, 0.3)} textAnchor="middle">=Self</text>
          {glow > 0 ? <path d="M-10,0 L14,-30 H150 V30 H14 Z" fill="none" stroke={C.gold} strokeWidth={4} opacity={glow} /> : null}
        </g>
      </g> : null}
      {thr > 0 ? <path d={thread} fill="none" stroke={C.gold} strokeWidth={3} pathLength={1} strokeDasharray={`${thr} 1`} opacity={0.9} /> : null}
    </Svg>
    <Lab x={200} y={TGY - 20} s={30} c={C.gold} o={S.ease('rhs', 12) * (1 - S.lin('dtp', 10))}>Rhs: the right-hand side</Lab>
    <Lab x={200} y={TGY - 20} s={30} c={C.gold} o={S.ease('dtp', 12)}>a default type parameter</Lab>
    {imp > 0 ? <div style={{position: 'absolute', left: 160, top: LY, opacity: cl01(imp * 1.5), transform: `translateY(${(1 - imp) * 50}px)`, fontFamily: mono, fontSize: ls, fontWeight: 700, whiteSpace: 'pre', display: 'flex', alignItems: 'center', height: ls * 1.5}}>
      <span>{paintRust('impl Add')}</span>
      <span style={{display: 'inline-block', width: BW, height: ls * 1.3, position: 'relative'}}>
        {open > 0 ? <span style={{position: 'absolute', inset: 0, border: `3px dashed ${rgba(C.gold, 0.8 * (1 - S.lin('why', 10, 56)))}`, borderRadius: 8}}>
          <span style={{position: 'absolute', left: 2, top: 0, lineHeight: `${ls * 1.25}px`, color: C.text}}>&lt;</span><span style={{position: 'absolute', right: 2, top: 0, lineHeight: `${ls * 1.25}px`, color: C.text}}>&gt;</span>
          {landed ? <span style={{position: 'absolute', left: 0, right: 0, top: 0, textAlign: 'center', lineHeight: `${ls * 1.25}px`, color: C.teal, transform: `scaleY(${Math.max(0.05, flip)})`}}>{word}</span> : null}
        </span> : null}
      </span>
      <span>{paintRust(IMPL_ADD_POINT.slice(8))}</span>
    </div> : null}
    {/* the copy of the tag, on its way down */}
    {fl > 0 && !landed ? <div style={{position: 'absolute', left: lerp(TGX + 84, AX + BW / 2, fl) - 60, top: lerp(TGY - 22, LY + 4, fl) - Math.sin(fl * Math.PI) * 60, width: 120, textAlign: 'center', fontFamily: mono, fontSize: 32, fontWeight: 700, color: C.teal, background: rgba(PAPER, 0.92), borderRadius: 8, padding: '4px 0'}}>Self</div> : null}
    <Lab x={160} y={LY + 80} s={28} c={C.dim} o={S.ease('why', 12, 60)}>our impl, with the default filled in</Lab>
  </>);
};

// ------------------------------------------------------------------ S0203 Millimetres plus metres (vibrance)
const RX0 = 150, RX1 = 1770, RY = 830, MMPX = (RX1 - RX0) / 3000;
const SteelRule: React.FC = () => (
  <g>
    <rect x={RX0 - 30} y={RY + 8} width={RX1 - RX0 + 60} height={96} rx={4} fill="#000" opacity={0.35} />
    <rect x={RX0 - 30} y={RY} width={RX1 - RX0 + 60} height={96} rx={4} fill={STEEL} />
    <rect x={RX0 - 30} y={RY} width={RX1 - RX0 + 60} height={10} fill="#fff" opacity={0.45} />
    <rect x={RX0 - 30} y={RY + 86} width={RX1 - RX0 + 60} height={10} fill="#000" opacity={0.15} />
    {Array.from({length: 301}, (_, i) => { const x = RX0 + i * 10 * MMPX, big = i % 10 === 0, mid = i % 5 === 0; return <line key={i} x1={x} x2={x} y1={RY} y2={RY + (big ? 28 : mid ? 20 : 12)} stroke="#2a2f3a" strokeWidth={big ? 2.4 : 1.4} />; })}
    {Array.from({length: 7}, (_, i) => <text key={i} x={RX0 + i * 500 * MMPX + (i === 0 ? 4 : 0)} y={RY + 50} fontFamily={FONT} fontSize={20} fontWeight={700} fill="#2a2f3a" textAnchor={i === 0 ? 'start' : 'middle'}>{i === 0 ? '0 mm' : i * 500}</text>)}
    {Array.from({length: 4}, (_, i) => <g key={i}><line x1={RX0 + i * 1000 * MMPX} x2={RX0 + i * 1000 * MMPX} y1={RY + 62} y2={RY + 96} stroke="#2a2f3a" strokeWidth={3} /><text x={RX0 + i * 1000 * MMPX + (i === 3 ? -8 : 10)} y={RY + 88} fontFamily={FONT} fontSize={20} fontWeight={800} fill="#2a2f3a" textAnchor={i === 3 ? 'end' : 'start'}>{i} m</text></g>)}
  </g>
);
export const S0203: React.FC = () => {
  const S = useS();
  const vib = smooth(S.lin('addm', 26));
  const IX = 100, IY = 400, is = 24, ig = rustGeom(IX, IY, is);
  const b1 = S.on('five') ? S.sp('five', 0, {damping: 15}) : 0, b2 = S.on('five', 24) ? S.sp('five', 24, {damping: 15}) : 0;
  const tot = S.ease('total', 16);
  const MX0 = RX0, MX1 = RX0 + 500 * MMPX, MX2 = RX0 + 2500 * MMPX;
  const fxIn = S.on('addm', -12) ? S.ease('addm', 8, -12) : 0;
  return (<>
    {/* everything at its default, drained */}
    <div style={{position: 'absolute', inset: 0, filter: 'saturate(0.25) brightness(0.92)'}}>
      <RustCard x={IX} y={200} s={28} code={MM_STRUCTS} at="some" hl={[{line: 0, at: 'mm', color: MM, from: 0, to: 24}, {line: 1, at: 'm', color: MET, from: 0, to: 19}]} />
      <RustCard x={IX} y={IY} s={is} code={MM_IMPL} at="addm" d={-30} hl={[{line: 4, at: 'conv', color: C.gold, from: 29, to: 45}]} />
    </div>
    {/* the one type parameter that differs from its default: vibrance, its only use */}
    {fxIn > 0 ? <Fx x={ig.colX(9) - 6} y={ig.lineTop(0) + 2} w={6 * is * 0.6 + 12} h={ig.lh - 4} style={{opacity: fxIn}} effects={[vibrance({amount: 0.6 * vib})]}>
      <div style={{position: 'absolute', inset: 0, background: CODE_BG, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: is, fontWeight: 700, color: mix(MET, '#9a8f86', 0.6 * (1 - vib)), boxShadow: vib > 0 ? `inset 0 0 0 ${2 * vib}px ${rgba(MET, 0.9)}` : undefined}}>Meters</div>
    </Fx> : null}
    <Lab x={600} y={246} s={28} c={C.dim} o={S.ease('nt', 12)}>the newtype pattern: a struct of one field</Lab>
    <Lab x={ig.colX(9) - 6} y={346} s={26} c={MET} o={vib}>not the default</Lab>
    <RustCard x={1000} y={380} s={26} code={MM_EXPR} at="five" d={-20} />
    <TerminalCard x={1000} y={490} w={460} s={28} at="five" d={-14} cmd="cargo run" lines={[{t: MM_OUT, at: 'total', d: 6}]} />
    <Illus x={1484} y={500} t="for example" o={S.ease('five', 10, -10)} />
    <Svg>
      <SteelRule />
      {b1 > 0 ? <g transform={`translate(0,${(1 - b1) * -80})`} opacity={cl01(b1 * 2)}><rect x={MX0} y={RY - 64} width={MX1 - MX0} height={56} rx={6} fill={rgba(MM, 0.35)} stroke={MM} strokeWidth={3} /><Tx x={(MX0 + MX1) / 2} y={RY - 26} s={26} m c={C.text}>500 mm</Tx></g> : null}
      {b2 > 0 ? <g transform={`translate(0,${(1 - b2) * -80})`} opacity={cl01(b2 * 2)}><rect x={MX1 + 4} y={RY - 64} width={MX2 - MX1 - 4} height={56} rx={6} fill={rgba(MET, 0.35)} stroke={MET} strokeWidth={3} /><Tx x={(MX1 + MX2) / 2} y={RY - 26} s={26} m c={C.text}>2 m</Tx></g> : null}
      {tot > 0 ? <g opacity={tot}><path d={`M${MX0},${RY - 74} v-16 H${MX0 + (MX2 - MX0) * tot} v16`} fill="none" stroke={C.gold} strokeWidth={4} /><Tx x={MX2} y={RY - 104} a="end" s={32} m c={C.gold}>{MM_OUT}</Tx></g> : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0204 The other way round (pause)
const BY = 312, BH = 80;
const BL = {x: 560, w: 300}, BP = {x: 868, w: 104}, BR = {x: 980, w: 380};
const Block: React.FC<{x: number; w: number; c: string; t: string}> = ({x, w, c, t}) => (
  <div style={{position: 'absolute', left: x, top: BY, width: w, height: BH, borderRadius: 14, background: `linear-gradient(180deg, ${lt(c, 0.12)}, ${dk(c, 0.15)})`, boxShadow: '0 12px 26px rgba(0,0,0,.45), inset 0 3px 0 rgba(255,255,255,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontWeight: 700, fontSize: 32, color: '#14161b'}}>{t}</div>
);
const Slot: React.FC<{x: number; w: number; c?: string; t?: string; lit?: number; bad?: number; shake?: number}> = ({x, w, c, t, lit = 0, bad = 0, shake = 0}) => (
  <div style={{position: 'absolute', left: x + shake, top: 52, width: w, height: 76, borderRadius: 12, border: c ? `4px solid ${c}` : `3px dashed ${rgba(C.dim, 0.6)}`, background: c ? rgba(c, 0.2 + 0.3 * lit) : 'transparent', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 26, fontWeight: 700, color: c ? lt(c, 0.2) : C.dim}}>
    {t}
    {bad > 0 ? <div style={{position: 'absolute', right: -14, top: -14, width: 32, height: 32, borderRadius: 16, background: C.red, color: '#fff', fontFamily: FONT, fontSize: 22, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${bad})`}}>✕</div> : null}
  </div>
);
export const S0204: React.FC = () => {
  const S = useS();
  const after = useAfterGap();
  const W = 820, HC = 140;
  // the card: held up beside the message, offered under the blocks, turned over, back to rest
  const REST = {x: 1096, y: 600, s: 0.86}, OFF = {x: BL.x - 20, y: 404, s: 1};
  const k = path(S.f, [[S.at('left', -6), 0], [S.at('left', 14), 1], [S.at('note', -2), 1], [S.at('note', 20), 0]]);
  const cx = lerp(REST.x, OFF.x, k), cy = lerp(REST.y, OFF.y, k), sc = lerp(REST.s, OFF.s, k);
  const turn = path(S.f, [[S.at('diff', 4), 0], [S.at('diff', 24), 1], [S.at('note', 0), 1], [S.at('note', 18), 2]]);
  const sx = Math.cos(Math.PI * turn), back = sx < 0;
  const cardIn = S.on('one') ? S.sp('one', 0, {damping: 15}) : 0;
  const offered = k > 0.95;
  const lb = offered && S.on('left', 10) ? S.sp('left', 10, {damping: 12}) : 0, rb = offered && S.on('right') ? S.sp('right', 0, {damping: 12}) : 0;
  const shk = (key: string, d = 0) => S.on(key, d) && !S.on(key, d + 12) ? Math.sin((S.f - S.at(key, d)) * 1.6) * 5 : 0;
  const codeW = M_PLUS_MM.length * 40 * 0.6 + 64;
  return (<>
    <RustCard x={960 - codeW / 2} y={190} s={40} code={M_PLUS_MM} at="so" />
    <div style={{opacity: S.ease('what', 14)}}>
      <Block x={BL.x} w={BL.w} c={MET} t="Meters(2)" />
      <div style={{position: 'absolute', left: BP.x, top: BY, width: BP.w, height: BH, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 56, fontWeight: 700, color: C.text}}>+</div>
      <Block x={BR.x} w={BR.w} c={MM} t="Millimeters(500)" />
    </div>
    {S.on('no') ? <div style={{position: 'absolute', inset: 0, opacity: after}}>
      <CompilerMessage x={80} y={560} s={20} at="no" text={E0369_MM} />
      <Illus x={1096} y={960} t="output trimmed" o={S.ease('no', 10, 30)} />
    </div> : null}
    {cardIn > 0 ? <div style={{position: 'absolute', left: cx, top: cy, width: W, height: HC, opacity: cl01(cardIn * 1.5), transform: `translateY(${(1 - cardIn) * 60}px) scale(${sc})`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scaleX(${Math.max(0.02, Math.abs(sx))})`, transformOrigin: '50% 50%'}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: back ? '#24211f' : CODE_BG, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${back ? C.slate : C.violet}`, boxShadow: '0 18px 40px rgba(0,0,0,.5)'}} />
        {!back ? <>
          <div style={{position: 'absolute', left: 24, top: 10, fontFamily: mono, fontSize: 26, fontWeight: 700, whiteSpace: 'pre'}}>{paintRust(MM_IMPL_LINE.replace(' {', ''))}</div>
          <Slot x={BL.x - OFF.x} w={BL.w} c={MM} t="Millimeters" lit={S.ease('left', 10) * (1 - S.lin('right', 8))} bad={lb} shake={shk('left', 12)} />
          <div style={{position: 'absolute', left: BP.x - OFF.x, top: 52, width: BP.w, height: 76, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 44, color: C.text}}>+</div>
          <Slot x={BR.x - OFF.x} w={BR.w} c={MET} t="Meters" lit={S.ease('right', 10) * (1 - S.lin('diff', 8))} bad={rb} shake={shk('right', 2)} />
        </> : <div style={{position: 'absolute', inset: 0}}>
          <div style={{position: 'absolute', left: 24, top: 10, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.red}}>the other order: nobody wrote it</div>
          <Slot x={BL.x - OFF.x} w={BL.w} />
          <Slot x={BR.x - OFF.x} w={BR.w} />
        </div>}
      </div>
    </div> : null}
    <Lab x={REST.x} y={REST.y + HC * REST.s + 14} s={26} c={C.dim} o={S.ease('one', 12) * (1 - S.lin('left', 6, -6)) + S.ease('note', 12, 22)}>the one impl we wrote</Lab>
    <Question at="q" x={360} y={600} w={1200}>Does <span style={{fontFamily: mono, color: C.blue}}>Meters(2) + Millimeters(500)</span> compile?</Question>
    <Ring x={960} y={830} />
  </>);
};

// ------------------------------------------------------------------ S0205 What a default is for
const MiniCard: React.FC<{x: number; y: number; t: string; w?: number; s?: number; o?: number; c?: string; rot?: number; tick?: React.ReactNode; glow?: number}> = ({x, y, t, w = 580, s = 28, o = 1, c = C.violet, rot = 0, tick, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: s * 2.3, opacity: o, transform: `rotate(${rot}deg)`, borderRadius: 12, background: CODE_BG, border: `2px solid ${rgba(c, 0.5)}`, borderTop: `4px solid ${c}`, boxShadow: `0 12px 28px rgba(0,0,0,.45)${glow > 0 ? `, 0 0 ${28 * glow}px ${rgba(C.gold, 0.5 * glow)}` : ''}`, display: 'flex', alignItems: 'center', paddingLeft: 22, boxSizing: 'border-box', fontFamily: mono, fontSize: s, fontWeight: 700, whiteSpace: 'pre'}}><span>{paintRust(t)}</span>{tick}</div>
);
export const S0205: React.FC = () => {
  const S = useS();
  const pane = S.ease('two', 14);
  const deal = (i: number) => S.on('one', i * 5) ? S.sp('one', i * 5, {damping: 16}) : 0;
  const out = S.on('rare') ? S.sp('rare', 0, {damping: 12}) : 0;
  // the trait gains its parameter: "<T" on "add", "=Nail>" on "give"
  const n0 = GROW_OLD.length, nT = n0 + 2;
  const typed = Math.round(lerp(n0, nT, S.lin('add', 8, 6)) + (GROW_NEW.length - nT) * S.lin('give', 14, 4));
  const grow = S.ease('add', 16) * (1 - S.lin('every', 20, 20));
  return (<>
    {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: i ? 1000 : 100, top: 200, width: 820, height: 640, borderRadius: 24, border: `2px solid ${C.line}`, background: rgba('#ffffff', 0.02), opacity: pane}} />)}
    <Illus x={680} y={222} o={pane} />
    <Illus x={1580} y={222} o={pane} />
    {/* left: the usual case stays short */}
    {STACK.map((t, i) => {
      const d = deal(i), rare = i === 3;
      return d > 0 ? <MiniCard key={t} x={160 + i * 14 + (rare ? out * 90 : 0)} y={292 + i * 88 + (1 - d) * 60} t={t} o={cl01(d * 1.5)} c={rare ? MET : C.violet} rot={rare ? -1.5 * out : 0} /> : null;
    })}
    {S.on('same') ? <Svg>{[0, 1, 2].map(i => <path key={i} d={`M136,${300 + i * 88} v48`} stroke={C.green} strokeWidth={6} strokeLinecap="round" opacity={S.ease('same', 10, i * 4)} />)}</Svg> : null}
    <Lab x={160} y={740} s={26} c={C.green} o={S.ease('same', 12)}>no angle brackets: Rhs = Self</Lab>
    <Lab x={560} w={330} y={292 + 3 * 88 + 72} s={24} c={MET} o={out} style={{textAlign: 'right'}}>the rare case</Lab>
    <Lab x={130} y={866} s={34} c={C.text} o={S.ease('one', 12)}>1: the usual case stays short</Lab>
    {/* right: add a parameter without breaking anyone */}
    {S.on('other') ? <MiniCard x={1080} y={292} t={GROW_NEW.slice(0, typed)} w={660} s={36} o={S.ease('other', 12)} glow={grow} /> : null}
    {GROW_IMPLS.map((t, i) => S.on('other') ? <MiniCard key={t} x={1120} y={452 + i * 92} t={t} w={560} o={S.ease('other', 12, 6 + i * 4)} c={C.slate} tick={S.on('every', i * 12) ? <span style={{marginLeft: 'auto', marginRight: 22, fontFamily: FONT, fontSize: 40, color: C.green, display: 'inline-block', transform: `scale(${S.sp('every', i * 12)})`}}>✓</span> : null} /> : null)}
    <Lab x={1120} y={748} s={26} c={C.dim} o={S.ease('every', 12, 30)}>written before the change, not one altered</Lab>
    <Lab x={1030} y={866} s={34} c={C.text} o={S.ease('other', 12)}>2: add a parameter without breaking anyone</Lab>
  </>);
};
