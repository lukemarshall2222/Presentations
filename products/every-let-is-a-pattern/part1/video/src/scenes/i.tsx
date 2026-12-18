// "Literals, names, or, and ranges", continued: one or the other; ranges (waves, its only use); only numbers and characters.
import React from 'react';
import {waves} from '@remotion/effects/waves';
import {C, H, useS, rgba} from '../kit';
import {TerminalCard, CompilerMessage, paintRust} from '../rustkit';
import {Fx, Illus, Lab, Val} from '../motifs';
import {Template, Tile, tplGeom, sockAt, seat, Part} from '../template';
import {lerp, cl01, smooth, mono, CodeCard, L} from '../world';
import {R} from '../palette';
import {OR, OR_OUT, RANGE_ARM, RANGE_OUT, RANGE_CHAR, RANGE_CHAR_OUT, E0030, E0029, RANGE_EXCL_ARM, RANGE_EXCL_OUT, RANGE_ALT, RANGE_BACK} from '../code';

/** A highlight box over columns c0..c1 of a line, inside a CodeCard (card coordinates). */
const CBox: React.FC<{s: number; line: number; c0: number; c1: number; c: string; o: number; glow?: number}> = ({s, line, c0, c1, c, o, glow = 0}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: 32 + c0 * s * 0.6 - 6, top: 22 + line * s * 1.5 + 3, width: (c1 - c0) * s * 0.6 + 12, height: s * 1.5 - 6, borderRadius: 6,
    border: `2.5px solid ${c}`, background: rgba(c, 0.14 + 0.2 * glow), boxShadow: glow > 0 ? `0 0 ${18 * glow}px ${rgba(c, 0.8)}` : undefined, opacity: o}} />
);

// ------------------------------------------------------------------ S0404 one or the other
// The number line from "Literals" (same geometry), with the sockets at 1 and 2 joined under one rim.
const LY4 = 700, TX4 = (n: number) => 600 + n * 180, LX0 = 130, LX1 = 1790, TS = 0.825, SW = 139;
const ONE = (n: number): Part[] => [{lit: String(n), w: SW}];
const P12: Part[] = [{lit: '1', w: SW}, ' | ', {lit: '2', w: SW}];   // socket centres 180 px apart at TS, like the ticks
const plX = (n: number) => TX4(n) - (26 + SW / 2) * TS, plY = LY4 - 74 * TS;
export const S0404: React.FC = () => {
  const S = useS();
  const X = 110, Y = 200, s = 34;
  const A = L(OR);
  const show = S.ease('bar', 14);
  const bar = S.lin('vb', 10, 4);
  const join = S.ease('vb', 14, 18);
  const rim = S.ease('vb', 12, 30);
  const g12 = tplGeom(P12);
  const [s1x, s1y] = sockAt(g12, plX(1), plY, TS, 0);
  const t1 = seat(S.f, S.at('xis', 4), [s1x, LY4 - 190], [s1x, s1y], 18, TS);
  const lights = S.ease('xis', 12, 22);
  const band = S.ease('code', 16, 52);
  const mW = g12.w * TS, mH = 148 * TS;
  const midX = (TX4(1) + TX4(2)) / 2;
  return (<>
    <H at="bar">One or the other</H>
    <CodeCard x={X} y={Y} s={s} lines={A.map(t => ({t}))} o={show}>
      <CBox s={s} line={1} c0={6} c1={7} c={C.gold} o={S.ease('vb', 10) * (1 - S.lin('code', 8))} />
      <CBox s={s} line={1} c0={4} c1={9} c={C.gold} o={S.ease('code', 10)} glow={lights} />
      <CBox s={s} line={2} c0={4} c1={5} c={C.teal} o={S.ease('code', 10, 26)} />
      <CBox s={s} line={3} c0={4} c1={5} c={C.slate} o={S.ease('code', 10, 52)} />
    </CodeCard>
    <TerminalCard x={980} y={210} s={30} w={380} at="xis" d={-6} lines={[{t: OR_OUT, at: 'out', d: 6}]} />
    {/* the number line, as before */}
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: show}}>
      {[[LX0, 330], [370, 1580], [1620, LX1]].map(([a, b], i) => <path key={i} d={`M${a},${LY4} H${b}`} stroke={C.dim} strokeWidth={4} strokeLinecap="round" />)}
      {[[330, 370], [1580, 1620]].map(([a, b], i) => <path key={'z' + i} d={`M${a},${LY4} l8,-14 l12,28 l12,-28 l8,14`} fill="none" stroke={C.dim} strokeWidth={3} strokeLinejoin="round" transform={`translate(${(b - a - 40) / 2},0)`} />)}
      {band > 0 ? [[LX0, TX4(0) + 60], [TX4(4) - 60, LX1]].map(([a, b], i) => <rect key={'b' + i} x={a} y={LY4 - 9} width={(b - a) * band} height={18} rx={9} fill={C.slate} opacity={0.75} />) : null}
      {[-1, 0, 1, 2, 3, 4, 5].map(n => <g key={n}><path d={`M${TX4(n)},${LY4 - 12} V${LY4 + 12}`} stroke={C.text} strokeWidth={3} />{n < 1 || n > 3 ? <text x={TX4(n)} y={LY4 + 60} textAnchor="middle" fontFamily={mono} fontSize={30} fill={C.text}>{n < 0 ? '−1' : n}</text> : null}</g>)}
      <text x={LX0 + 10} y={LY4 + 60} fontFamily={mono} fontSize={28} fill={C.dim}>i32::MIN</text>
      <text x={LX1 - 10} y={LY4 + 60} textAnchor="end" fontFamily={mono} fontSize={28} fill={C.dim}>i32::MAX</text>
    </svg>
    {/* two sockets, then one plate with two openings */}
    {join < 1 ? [1, 2].map(n => <Template key={n} parts={ONE(n)} x={plX(n)} y={plY} s={TS} glow={{0: 0.7}} o={show * (1 - join)} />) : null}
    {join > 0 ? <Template parts={P12} x={plX(1)} y={plY} s={TS} glow={{0: 0.7 + 0.3 * lights, 1: 0.7 + 0.3 * lights}} o={join} /> : null}
    <Template parts={ONE(3)} x={plX(3)} y={plY} s={TS} tint={C.teal} glow={{0: 0.7}} glowColor={C.teal} o={show} />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {bar > 0 && join < 1 ? <path d={`M${midX},${LY4 - 40} V${LY4 - 40 + 80 * bar}`} stroke={C.gold} strokeWidth={6} strokeLinecap="round" opacity={1 - join} style={{filter: `drop-shadow(0 0 6px ${C.gold})`}} /> : null}
      {rim > 0 ? <rect x={plX(1) - 8} y={plY - 8} width={mW + 16} height={mH + 16} rx={22} fill="none" stroke={C.gold} strokeWidth={4 + 2 * lights} opacity={rim}
        style={{filter: `drop-shadow(0 0 ${6 + 14 * lights}px ${C.gold})`}} /> : null}
    </svg>
    {S.on('vb', 30) ? <Lab x={midX - 250} w={500} center y={LY4 + 104} s={30} c={C.gold} o={S.ease('vb', 12, 30)}>one arm, two openings</Lab> : null}
    {S.on('xis', 4) ? <Tile x={t1.x} y={t1.y} v="1" s={TS} lift={t1.lift} sx={t1.sx} sy={t1.sy} o={S.lin('xis', 6, 4)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0405 ranges (waves)
const LY5 = 700, AX0 = 260, XA = (i: number) => 260 + i * 56, LETTERS = 'abcdefghijklmnopqrstuvwxyz';
export const S0405: React.FC = () => {
  const S = useS();
  const s = 30;
  // "from one to a thousand": the scale shrinks and the right marker runs out to 1000 together
  const u = S.ease('thou', 36);
  const k = 200 * Math.pow(1.44 / 200, u), vr = 5 * Math.pow(200, u);
  const X = (v: number) => AX0 + v * k;
  const ch = S.ease('chars', 20);            // numbers give way to letters
  const top = 1 - S.lin('chars', 10);        // the number cards leave
  const fill = S.ease('every', 30);
  const mv = S.ease('chars', 24, 10);
  const b0 = lerp(X(1) - 16, XA(0) - 16, mv), b1f = lerp(X(vr) + 16, XA(9) + 16, mv);
  const b1 = b0 + (b1f - b0) * fill;
  // the written-out alternative: typed, then (after "a thousand") it keeps adding bars until it runs off
  const head = '1 | 2 | 3 | 4 | 5', tail = RANGE_ALT.slice(head.length);
  let altText = RANGE_ALT.slice(0, Math.floor(S.lin('alt', 40) * RANGE_ALT.length));
  const extra = S.on('thou') ? Math.floor((S.f - S.at('thou')) * 1.6) : 0;
  if (extra > 0) { let more = ''; for (let i = 0; more.length < extra; i++) more += ` | ${6 + i}`; altText = head + more.slice(0, extra) + tail; }
  const natW = altText.length * s * 0.6 + 72, altW = Math.min(1750, natW), capped = natW > 1750;
  const ulAlt = (extra > 0 ? head.length + extra : Math.min(head.length, altText.length)) * s * 0.6;
  const tc = seat(S.f, S.at('c', 4), [XA(2), LY5 - 150], [XA(2), LY5], 20, 0.8);
  const ints = cl01((k - 40) / 40) * (1 - ch);
  return (<>
    <H at="run">Ranges</H>
    {/* the range, and the same values written out */}
    {top > 0 ? <CodeCard x={110} y={196} s={s} lines={[{t: RANGE_ARM}]} o={S.ease('run', 12) * top}>
      {S.on('short') ? <div style={{position: 'absolute', left: 32, top: 22 + s * 1.5 - 4, width: 5 * s * 0.6, height: 5, borderRadius: 3, background: C.gold, opacity: S.ease('short', 10)}} /> : null}
    </CodeCard> : null}
    <TerminalCard x={920} y={196} s={28} w={400} at="every" d={20} out="chars" lines={[{t: RANGE_OUT, at: 'every', d: 50}]} />
    {S.on('alt') && top > 0 ? <>
      <div style={{position: 'absolute', left: 110, top: 392, width: altW, height: 44 + s * 1.5, opacity: S.ease('alt', 10) * top, borderRadius: 18, overflow: 'hidden', background: R.code,
        border: `2px solid ${rgba(C.slate, 0.45)}`, borderTop: `5px solid ${C.slate}`, maskImage: capped ? 'linear-gradient(90deg, #000 80%, transparent 99%)' : undefined, WebkitMaskImage: capped ? 'linear-gradient(90deg, #000 80%, transparent 99%)' : undefined}}>
        <div style={{position: 'absolute', left: 32, top: 20, height: s * 1.5, lineHeight: `${s * 1.5}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: R.ident}}>{paintRust(altText)}</div>
        {S.on('short') ? <div style={{position: 'absolute', left: 32, top: 20 + s * 1.5 - 4, width: ulAlt, height: 5, borderRadius: 3, background: C.slate, opacity: S.ease('short', 10)}} /> : null}
      </div>
      <Illus x={110} y={492} t="for example" o={S.ease('alt', 10) * top} />
    </> : null}
    {/* the characters */}
    {S.on('chars', 10) ? <CodeCard x={110} y={196} s={s} lines={L(RANGE_CHAR).map(t => ({t}))} o={S.ease('chars', 14, 10)}>
      <CBox s={s} line={1} c0={4} c1={13} c={C.gold} o={S.ease('chars', 10, 40)} glow={S.ease('c', 10, 20)} />
      <CBox s={s} line={2} c0={4} c1={13} c={C.violet} o={S.ease('kz', 10)} />
    </CodeCard> : null}
    <TerminalCard x={1110} y={196} s={28} w={440} at="chars" d={16} lines={[{t: RANGE_CHAR_OUT, at: 'c', d: 44}]} />
    {/* the line */}
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('run', 14)}}>
      <defs>
        <pattern id="s0405v" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(55)"><rect width={16} height={16} fill="#3b3260" /><rect width={8} height={16} fill={C.violet} /></pattern>
      </defs>
      <path d={`M200,${LY5} H1780`} stroke={C.dim} strokeWidth={4} strokeLinecap="round" />
      <path d={`M1766,${LY5 - 10} L1782,${LY5} L1766,${LY5 + 10}`} stroke={C.dim} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {ints > 0 ? [0, 1, 2, 3, 4, 5, 6].map(n => X(n) < 1760 ? <g key={n} opacity={ints}><path d={`M${X(n)},${LY5 - 12} V${LY5 + 12}`} stroke={C.text} strokeWidth={3} /><text x={X(n)} y={LY5 + 52} textAnchor="middle" fontFamily={mono} fontSize={28} fill={C.text}>{n}</text></g> : null) : null}
      {[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000].map(n => { const o = cl01((100 * k - 70) / 40) * (1 - ch); return o > 0 && X(n) < 1760 ? <g key={n} opacity={o}><path d={`M${X(n)},${LY5 - 12} V${LY5 + 12}`} stroke={C.text} strokeWidth={3} /><text x={X(n)} y={LY5 + 52} textAnchor="middle" fontFamily={mono} fontSize={24} fill={C.dim}>{n}</text></g> : null; })}
      {ch > 0 ? LETTERS.split('').map((l, i) => { const o = S.ease('chars', 10, 10 + i * 0.8); return <g key={l} opacity={o}><path d={`M${XA(i)},${LY5 - 12} V${LY5 + 12}`} stroke={C.text} strokeWidth={3} /><text x={XA(i)} y={LY5 + 52} textAnchor="middle" fontFamily={mono} fontSize={28} fill={i <= 9 ? C.gold : C.violet}>{l}</text></g>; }) : null}
      {S.on('kz') ? <rect x={XA(10) - 16} y={LY5 - 18} width={(XA(25) - XA(10) + 32) * S.ease('kz', 24)} height={36} rx={18} fill="url(#s0405v)" /> : null}
      {/* the two end markers */}
      {ch < 1 ? [1, vr].map((v, i) => <g key={i} opacity={1 - ch}>
        <path d={`M${X(v)},${LY5 - 72} V${LY5 - 20}`} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
        <path d={`M${X(v)},${LY5 - 72} l${i === 0 ? 22 : -22},10 l${i === 0 ? -22 : 22},10`} fill={C.gold} />
        <text x={X(v)} y={LY5 - 88} textAnchor="middle" fontFamily={mono} fontSize={32} fontWeight={700} fill={C.gold}>{i === 0 ? '1' : Math.round(v)}</text>
      </g>) : null}
    </svg>
    {/* one continuous run of stripes (waves, its only use) */}
    {S.on('every', 1) ? <Fx x={200} y={LY5 - 30} w={1580} h={60} effects={[waves({colors: [C.gold, '#f6d48e'], thickness: 9, gap: 9, angle: 55, amplitude: 3, wavelength: 70, maskToSourceAlpha: true})]}>
      <div style={{position: 'absolute', left: b0 - 200, top: 12, width: Math.max(0, b1 - b0), height: 36, borderRadius: 18, background: '#6b4a12'}} />
    </Fx> : null}
    {S.on('c', 4) ? <Tile x={tc.x} y={tc.y} v="'c'" s={0.8} lift={tc.lift} sx={tc.sx} sy={tc.sy} o={S.lin('c', 6, 4)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0406 only numbers and characters
const LY6 = 370, TX6 = (n: number) => 300 + n * 140;
export const S0406: React.FC = () => {
  const S = useS();
  const gone = 1 - S.ease('today', 12);
  const lineO = S.ease('why', 16, 6);
  // the compiler's check sweeps along the line
  const sweep = S.on('checks') && !S.on('checks', 44) ? smooth(S.lin('checks', 40)) : -1;
  // backwards: the band leaves the 5 the wrong way, folds over itself and shrinks to nothing
  const fu = (S.f - S.at('lower')) / 54;
  const hinge = TX6(5);
  let bx0 = hinge, bx1 = hinge, under = false;
  if (fu > 0 && fu < 1) {
    if (fu < 0.4) { bx0 = hinge - 280 * smooth(fu / 0.4); }
    else if (fu < 0.7) { const c = Math.cos(Math.PI * (fu - 0.4) / 0.3); bx0 = hinge - 280 * Math.max(0, c); bx1 = hinge + 280 * Math.max(0, -c); under = c < 0; }
    else { bx1 = hinge + 280 * (1 - smooth((fu - 0.7) / 0.3)); under = true; }
  }
  const backO = S.ease('back', 12) * (1 - S.lin('str', 10));
  const empty = S.on('lower', 54) ? S.ease('lower', 10, 54) * (1 - S.lin('str', 10)) : 0;
  const chev = S.ease('empty', 10) * gone;
  // the strings, hovering: there is nowhere on the line for them
  const strs = [{v: '"a"', x: TX6(2), d: 0}, {v: '"m"', x: TX6(4), d: 8}];
  const lv = S.ease('leaves', 24);
  const outs = [1, 4, 5];
  return (<>
    <H at="why">Only numbers and characters</H>
    {/* what ranges work with */}
    {[{t: 'numbers', ex: '1 < 2 < 3', y: 206, d: 0}, {t: 'characters', ex: "'a' < 'b' < 'c'", y: 280, d: 10}].map(c => S.on('why', c.d) ? <React.Fragment key={c.t}>
      <div style={{position: 'absolute', left: 1300, top: c.y, opacity: S.ease('why', 10, c.d) * gone}}><Val t={c.t} color={C.teal} s={26} /></div>
      {S.on('knows', c.d) ? <Lab x={1520} y={c.y + 10} s={26} mono c={C.text} o={S.ease('knows', 10, c.d) * gone}>{c.ex}  <span style={{color: C.green}}>✓</span></Lab> : null}
    </React.Fragment> : null)}
    {S.on('only') ? <div style={{position: 'absolute', left: 1300, top: 354, opacity: S.ease('only', 10, 30) * gone}}><Val t='strings  ✗' color={C.red} s={26} /></div> : null}
    {/* the line */}
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: lineO}}>
      <defs>
        <pattern id="s0406g" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(55)"><rect width={16} height={16} fill="#6b4a12" /><rect width={8} height={16} fill={C.gold} /></pattern>
        <pattern id="s0406u" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(-55)"><rect width={16} height={16} fill="#3a2a0c" /><rect width={8} height={16} fill="#a8782a" /></pattern>
      </defs>
      <path d={`M230,${LY6} H1230`} stroke={C.dim} strokeWidth={4} strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5, 6].map(n => <g key={n}><path d={`M${TX6(n)},${LY6 - 12} V${LY6 + 12}`} stroke={C.text} strokeWidth={3} /><text x={TX6(n)} y={LY6 + 52} textAnchor="middle" fontFamily={mono} fontSize={28} fill={C.text}>{n}</text></g>)}
      {chev > 0 ? [0, 1, 2, 3, 4, 5].map(n => <text key={n} x={TX6(n) + 70} y={LY6 + 50} textAnchor="middle" fontFamily={mono} fontSize={26} fontWeight={700} fill={C.teal} opacity={S.ease('empty', 8, n * 4) * gone}>{'<'}</text>) : null}
      {sweep >= 0 ? <rect x={lerp(230, 1230, sweep) - 3} y={LY6 - 34} width={6} height={68} rx={3} fill={C.gold} opacity={Math.sin(Math.PI * sweep)} style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} /> : null}
      {/* 5..=1: the lower bound's bracket stands at 5, the upper bound's at 1 */}
      {backO > 0 ? <g opacity={backO}>
        <path d={`M${TX6(5) + 16},${LY6 - 34} H${TX6(5)} V${LY6 + 20} H${TX6(5) + 16}`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M${TX6(1) - 16},${LY6 - 34} H${TX6(1)} V${LY6 + 20} H${TX6(1) - 16}`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinejoin="round" />
        {bx1 - bx0 > 1 ? <rect x={bx0} y={LY6 - 12} width={bx1 - bx0} height={24} rx={6} fill={under ? 'url(#s0406u)' : 'url(#s0406g)'} opacity={0.95} /> : null}
        {fu > 0 && fu < 0.4 ? <path d={`M${bx0 + 18},${LY6 - 22} l-18,22 l18,22`} fill="none" stroke={C.red} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /> : null}
      </g> : null}
      {empty > 0 ? <text x={TX6(5) + 8} y={LY6 - 56} textAnchor="middle" fontFamily={mono} fontSize={40} fontWeight={700} fill={C.red} opacity={empty}>∅</text> : null}
      {/* 1..5: the upper end left out */}
      {lv > 0 ? <g>
        <rect x={TX6(1)} y={LY6 - 12} width={(TX6(5) - 28 - TX6(1)) * lv} height={24} rx={4} fill="url(#s0406g)" />
        <path d={`M${TX6(1) + 16},${LY6 - 34} H${TX6(1)} V${LY6 + 20} H${TX6(1) + 16}`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinejoin="round" />
        {lv > 0.95 ? <path d={`M${TX6(5) - 40},${LY6 - 34} Q${TX6(5) - 16},${LY6 - 7} ${TX6(5) - 40},${LY6 + 20}`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" opacity={cl01((lv - 0.95) / 0.05)} /> : null}
      </g> : null}
    </svg>
    {backO > 0 ? <>
      <Lab x={TX6(3) - 90} w={180} center y={196} s={44} mono c={C.gold} o={backO}>{RANGE_BACK}</Lab>
      <Illus x={TX6(3) + 110} y={210} o={backO} />
    </> : null}
    {S.on('str') ? strs.map(t => {
      const a = S.ease('str', 18, t.d);
      const y = lerp(190, LY6 - 104, a) + 6 * Math.sin((S.f - S.at('str')) / 9 + t.d);
      return <Tile key={t.v} x={t.x} y={y} v={t.v} s={0.7} o={a * gone} rot={2 * Math.sin((S.f - S.at('str')) / 13 + t.d)} />;
    }) : null}
    {/* the messages */}
    <CompilerMessage text={E0030} x={110} y={462} s={22} at="lower" d={10} />
    {S.on('lower', 20) ? <Illus x={1324} y={612} t="output trimmed" o={S.lin('lower', 10, 20)} /> : null}
    <CompilerMessage text={E0029} x={110} y={688} s={22} at="only" d={4} />
    {S.on('only', 14) ? <Illus x={1298} y={942} t="output trimmed" o={S.lin('only', 10, 14)} /> : null}
    {/* the range that leaves out its upper end */}
    {S.on('today', 6) ? <CodeCard x={110} y={196} s={24} lines={[{t: RANGE_EXCL_ARM}]} o={S.ease('today', 12, 6)} /> : null}
    <TerminalCard x={1300} y={196} s={24} w={500} at="excl" d={-4} lines={L(RANGE_EXCL_OUT).map((t, i) => ({t, at: 'excl', d: 8 + i * 18}))} />
    {S.on('excl', 8) ? <Illus x={1330} y={440} t="for example" o={S.lin('excl', 10, 8)} /> : null}
    {outs.map((n, i) => S.on('excl', 8 + i * 18) ? <Tile key={n} x={TX6(n)} y={LY6 - 64} v={String(n)} s={0.5} color={n === 5 ? C.slate : C.gold} o={S.ease('excl', 8, 8 + i * 18)} /> : null)}
  </>);
};
