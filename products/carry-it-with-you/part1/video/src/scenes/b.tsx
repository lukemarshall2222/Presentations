// "Writing one".
import React from 'react';
import {C, FONT, H, In, Svg, Arrow, useS, rgba, interpolate, CL, rnd} from '../kit';
import {RustCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {R} from '../palette';
import {Lab, Fx} from '../motifs';
import {W, Sea, Rock, Kelp, Tx, Ln, lerp, smooth, mono, mix, Tag, HL, dk, lt, useUid, clamp01} from '../world';
import {MoveCard, charColors} from '../props';
import {V1, V2, V3, V4, INFERRED, TWO, E0308, E0308_NOTE, NEVER, E0284, EMPTY_V} from '../code';
import {snowFall} from '@remotion/effects/snow-fall';

// ------------------------------------------------------------------ S0201 From function to closure
/** One row: a copy of `from` drops from y0 to y1 (drop), then changes into `to` character by character (by column, via ch). */
const Row: React.FC<{from: string; to: string; y0: number; y1: number; x: number; s: number; drop: number; ch: (col: number) => number}> = ({from, to, y0, y1, x, s, drop, ch}) => {
  const cw = s * 0.6, a = charColors(from), b = charColors(to), n = Math.max(from.length, to.length), y = lerp(y0, y1, drop);
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: mono, fontSize: s, fontWeight: 600, lineHeight: 1.4, opacity: Math.min(1, drop * 3)}}>
    {Array.from({length: n}, (_, i) => {
      const f = from[i] ?? ' ', t = to[i] ?? ' ', p = ch(i);
      if (f === t) return f === ' ' ? null : <span key={i} style={{position: 'absolute', left: i * cw, color: mix6(a[i], b[i], p)}}>{t}</span>;
      return <React.Fragment key={i}>
        {f !== ' ' && p < 1 ? <span style={{position: 'absolute', left: i * cw, top: -46 * p, color: a[i], opacity: 1 - p}}>{f}</span> : null}
        {t !== ' ' && p > 0 ? <span style={{position: 'absolute', left: i * cw, color: t === '|' ? '#fff' : b[i], opacity: p, transform: t === '|' ? `scaleX(${lerp(2.4, 1, p)})` : `translateY(${(1 - p) * 16}px)`}}>{t}</span> : null}
      </React.Fragment>;
    })}
  </div>;
};
const mix6 = (a: string, b: string, t: number) => /^#.{6}$/.test(a) && /^#.{6}$/.test(b) ? mix(a, b, t) : b;
export const S0201: React.FC = () => {
  const S = useS();
  const s = 47, cw = s * 0.6, x = 120, Y = [318, 468, 618, 768];
  const step = (k: string, d = 0) => S.ease(k, 16, d);
  const heads: [number, number, string][] = [[0, 16, 'name'], [17, 25, 'takes'], [26, 32, 'gives back'], [33, 42, 'body']];
  const res = (i: number) => S.sp('call', 4 + i * 9), on = (i: number) => S.on('call', 4 + i * 9);
  const tint = S.ease('all', 16);
  return (<>
    <H at="v1" color={C.violet}>From function to closure</H>
    {heads.map(([a, b, t], i) => <div key={t} style={{opacity: S.ease('v1', 14, 16 + i * 7)}}><Lab x={x + a * cw} y={244} w={(b - a) * cw} center s={26} c={C.dim}>{t}</Lab><div style={{position: 'absolute', left: x + a * cw + 4, top: 282, width: (b - a) * cw - 8, height: 3, background: rgba(C.dim, 0.5), borderRadius: 2}} /></div>)}
    {Y.map((y, i) => { const k = ['v1', 'v2', 'types', 'braces'][i]; return <div key={i} style={{position: 'absolute', left: 80, top: y - 22, width: 1760, height: 110, borderRadius: 18, background: mix(R.code, '#1d2a2b', tint), border: `2px solid ${rgba(i ? C.violet : C.blue, 0.32)}`, opacity: S.ease(k, 12), boxSizing: 'border-box'}} />; })}
    <Row from={V1} to={V1} y0={Y[0]} y1={Y[0]} x={x} s={s} drop={S.ease('v1', 14, 4)} ch={() => 0} />
    {S.on('v2') ? <Row from={V1} to={V2} y0={Y[0]} y1={Y[1]} x={x} s={s} drop={step('v2')} ch={i => i >= 16 && i < 26 ? step('pipes', 4) : step('var', 2)} /> : null}
    {S.on('types') ? <Row from={V2} to={V3} y0={Y[1]} y1={Y[2]} x={x} s={s} drop={S.ease('types', 12)} ch={i => S.ease('types', 16, 13 + (i > 25 ? 8 : 0))} /> : null}
    {S.on('braces') ? <Row from={V3} to={V4} y0={Y[2]} y1={Y[3]} x={x} s={s} drop={step('braces')} ch={i => S.ease('braces', 18, 20 + (i > 36 ? 5 : 0))} /> : null}
    {Y.map((y, i) => on(i) ? <React.Fragment key={i}>
      <div style={{position: 'absolute', left: 1444, top: y, fontFamily: mono, fontSize: s, fontWeight: 700, lineHeight: 1.4, opacity: Math.min(1, res(i) * 1.4), transform: `translateX(${(1 - res(i)) * 90}px)`, color: R.punct}}>(<span style={{color: C.gold}}>1</span>)</div>
      <div style={{position: 'absolute', left: 1562, top: y, fontFamily: mono, fontSize: s, fontWeight: 700, lineHeight: 1.4, color: C.dim, opacity: S.ease('call', 8, 12 + i * 9)}}>⇒</div>
      <div style={{position: 'absolute', left: 1650, top: y - 10, width: 92, height: 86, borderRadius: 14, background: C.gold, color: '#241a08', fontFamily: mono, fontSize: 54, fontWeight: 700, textAlign: 'center', lineHeight: '84px', transform: `scale(${S.on('call', 14 + i * 9) ? S.sp('call', 14 + i * 9) : 0})`}}>2</div>
    </React.Fragment> : null)}
  </>);
};

// ------------------------------------------------------------------ S0202 Why the types can go
const PanelDoor: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => {
  const id = useUid();
  return <g transform={`translate(${x},${y})`}>
    <defs><linearGradient id={id}><stop offset="0" stopColor="#2c5560" /><stop offset="0.5" stopColor="#37697a" /><stop offset="1" stopColor="#244750" /></linearGradient></defs>
    <rect x={-34} y={-30} width={w + 68} height={h + 30} fill="#7d6a4c" /><rect x={-34} y={-30} width={w + 68} height={9} fill="#a08a66" /><rect x={-14} y={-12} width={w + 28} height={h + 12} fill="#2a2219" />
    <rect width={w} height={h} fill={`url(#${id})`} />
    {[[28, h * 0.48, w / 2 - 42, h * 0.46], [w / 2 + 14, h * 0.48, w / 2 - 42, h * 0.46]].map(([a, b, c, d], i) => <g key={i}><rect x={a} y={b} width={c} height={d} rx={4} fill="#1f3d46" /><rect x={a + 12} y={b + 12} width={c - 24} height={d - 24} rx={3} fill="#33616f" /><path d={`M${a},${b} l${c},0 l-12,12 l${-(c - 24)},0 Z`} fill="#14292f" /></g>)}
    <rect x={w - 46} y={h * 0.52} width={20} height={70} rx={6} fill="#c89a45" /><circle cx={w - 36} cy={h * 0.52 + 22} r={15} fill="#ffdf9d" /><circle cx={w - 40} cy={h * 0.52 + 17} r={5} fill="#fff" opacity={0.7} />
    <rect x={-44} y={h - 8} width={w + 88} height={18} rx={4} fill="#5c4d38" />
  </g>;
};
export const S0202: React.FC = () => {
  const S = useS();
  const dx = 420, dy = 268, dw = 420, dh = 700, px = 350, py = 330, pw = 560, ph = 172;
  const pl = S.sp('plate', 0, {damping: 13}), ag = S.ease('agree', 14);
  const X = 1010, Y = 360, s = 28, g = rustGeom(X, Y, s), wr = S.ease('write', 18), pen = S.ease('works', 18), L = INFERRED.split('\n');
  const rule = S.ease('both', 30), cNum = L[0].indexOf('num'), c5 = L[6].indexOf('5u32'), yA = g.lineTop(0), yB = g.lineTop(6);
  const path: [number, number][] = [[g.colX(c5 + 2), g.lineTop(7) - 3], [g.colX(c5 + 2), g.lineTop(7) + 10], [1790, g.lineTop(7) + 10], [1790, yA - 90], [g.colX(cNum + 1.5), yA - 90], [g.colX(cNum + 1.5), yA - 2]];
  let len = 0; for (let i = 1; i < path.length; i++) len += Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]);
  const calls = ['add_one_v1(1)', 'add_one_v1(41)', 'add_one_v1(7)', 'add_one_v1(1998)'];
  return (<>
    <H at="why" color={C.teal}>Why the types can go</H>
    <Svg>
      <g opacity={S.ease('why', 16, 6)}><PanelDoor x={dx} y={dy} w={dw} h={dh} /></g>
      {calls.map((c, i) => { const y = 610 + i * 92, p = S.on('far') ? S.ease('far', 34, i * 9) : 0; return p > 0 ? <g key={c} opacity={Math.min(1, p * 2)}><path d={`M-40,${y + 16} L${lerp(-40, 366, p)},${y + 16}`} stroke={C.blue} strokeWidth={5} strokeLinecap="round" /><polygon points={`0,0 -22,-11 -22,11`} fill={C.blue} transform={`translate(${lerp(-30, 384, p)},${y + 16})`} /><g transform={`translate(${lerp(-300, 66, p)},${y})`}><Tx x={0} y={0} s={25} m a="start" c={C.text}>{c}</Tx></g></g> : null; })}
    </Svg>
    {S.on('plate') ? <div style={{position: 'absolute', left: px, top: py, width: pw, height: ph, transform: `scale(${0.8 + 0.2 * pl})`, opacity: Math.min(1, pl * 2), borderRadius: 14, background: 'linear-gradient(160deg,#f3cf86 0%,#d09f4c 40%,#a87426 72%,#e0b35f 100%)', boxShadow: '0 14px 30px rgba(0,0,0,.55), inset 0 0 0 4px rgba(90,56,12,.55), inset 0 3px 0 6px rgba(255,240,205,.35)', fontFamily: mono, fontWeight: 700, fontSize: 40, lineHeight: '58px', color: '#3b2407', textShadow: '0 2px 0 rgba(255,236,190,.65)', textAlign: 'center', paddingTop: 27, boxSizing: 'border-box', whiteSpace: 'pre'}}>
      fn add_one_v1{'\n'}(x: <b style={{background: rgba('#7a1f10', 0.2 * ag), borderRadius: 8, padding: '0 4px', margin: '0 -4px', boxShadow: `0 0 0 ${3 * ag}px ${rgba('#7a1f10', 0.75 * ag)}`}}>u32</b>) {'->'} <b style={{background: rgba('#7a1f10', 0.2 * ag), borderRadius: 8, padding: '0 4px', margin: '0 -4px', boxShadow: `0 0 0 ${3 * ag}px ${rgba('#7a1f10', 0.75 * ag)}`}}>u32</b>
      {[[16, 14], [pw - 30, 14], [16, ph - 30], [pw - 30, ph - 30]].map(([a, b], i) => <div key={i} style={{position: 'absolute', left: a, top: b, width: 15, height: 15, borderRadius: 8, background: 'radial-gradient(circle at 35% 30%,#fff1cc,#8a5a18)'}} />)}
    </div> : null}
    {ag > 0 ? <><Lab x={px + 60} y={py + ph + 14} w={220} center s={27} c={C.text} o={ag} style={{textShadow: '0 2px 8px #000'}}>what goes in</Lab><Lab x={px + 300} y={py + ph + 14} w={240} center s={27} c={C.text} o={ag} style={{textShadow: '0 2px 8px #000'}}>what comes out</Lab></> : null}
    {S.on('here') ? <div style={{opacity: S.ease('here', 12), transform: `translateY(${(1 - S.ease('here', 18)) * 40}px)`}}>
      <MoveCard x={X} y={Y} w={800} rows={7} s={s} border={C.teal} lines={L.map((t, i) => ({t, at: i, ins: i === 0 ? [{col: cNum + 3, t: ': u32', p: wr}, {col: cNum + 4, t: ' -> u32', p: wr}] : undefined}))} />
    </div> : null}
    {S.on('both') ? <Svg>
      <path d={'M' + path.map(q => q.join(',')).join(' L')} fill="none" stroke={C.teal} strokeWidth={4} strokeLinejoin="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - rule)} opacity={0.9} />
      {rule > 0.97 ? <polygon points="0,0 -11,-20 11,-20" fill={C.teal} transform={`translate(${path[5][0]},${yA + 4})`} /> : null}
      <rect x={g.colX(c5) - 6} y={yB + 2} width={4 * g.cw + 12} height={g.lh - 4} rx={7} fill="none" stroke={C.teal} strokeWidth={3.5} opacity={S.ease('both', 10)} />
    </Svg> : null}
    {pen > 0 ? <div style={{position: 'absolute', left: g.colX(cNum + 1.5) + 18, top: yA - 52, fontFamily: '"Bradley Hand","Segoe Print","Comic Sans MS",cursive', fontSize: 42, fontWeight: 700, color: mix('#aeb4c0', '#5ec4b6', wr), lineHeight: 1, opacity: pen, clipPath: `inset(-10px ${(1 - pen) * 100}% -10px 0)`}}>u32</div> : null}
    {S.on('here') ? <Lab x={X} y={730} w={800} center s={32} c={C.text} o={S.ease('here', 12, 14)}>the closure and its one call, side by side</Lab> : null}
    {pen > 0 ? <Lab x={X} y={780} w={800} center s={28} c={wr > 0.5 ? C.teal : C.dim} o={pen}>{wr > 0.5 ? 'written out, if you like' : 'worked out, not written'}</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 One type, for good
const MetalTag: React.FC<{x: number; y: number; word: string; n: number; sway?: number; hit?: number; cap: string}> = ({x, y, word, n, sway = 0, hit = 0, cap}) => {
  const id = useUid();
  return <g transform={`rotate(${sway} ${x} ${y - 150})`}>
    <defs><linearGradient id={id} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#e8edf3" /><stop offset="0.45" stopColor="#a7b1be" /><stop offset="1" stopColor="#6d7887" /></linearGradient></defs>
    <g transform={`translate(${x},${y + 5 * hit})`}>
      <path d="M-150,-60 L-92,-82 L92,-82 L150,-60 L150,82 L-150,82 Z" fill="#000" opacity={0.35} transform="translate(5,9)" />
      <path d="M-150,-60 L-92,-82 L92,-82 L150,-60 L150,82 L-150,82 Z" fill={`url(#${id})`} stroke="#4d5765" strokeWidth={3} strokeLinejoin="round" /><path d="M-138,-52 L-88,-71 L88,-71 L138,-52" fill="none" stroke="#fff" strokeWidth={3} opacity={0.6} />
      <circle cx={0} cy={-58} r={12} fill="#14181f" stroke="#5c6675" strokeWidth={4} />
      <text x={0} y={40} fontFamily={mono} fontWeight={800} fontSize={58} textAnchor="middle" style={{whiteSpace: 'pre'}} fill="#2a313c" letterSpacing={6}>{word.split('').map((ch, i) => <tspan key={i} opacity={i < n ? 1 : 0}>{ch}</tspan>)}</text>
      <text x={0} y={42.5} fontFamily={mono} fontWeight={800} fontSize={58} textAnchor="middle" fill="none" stroke="#f6f9fc" strokeWidth={1} opacity={0.45} letterSpacing={6}>{word.split('').map((ch, i) => <tspan key={i} opacity={i < n ? 1 : 0}>{ch}</tspan>)}</text>
    </g>
    <Tx x={x} y={y + 122} s={28} c={C.dim}>{cap}</Tx>
  </g>;
};
const Punch: React.FC<{x: number; y: number; rot?: number; t?: string}> = ({x, y, rot = 0, t}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}><path d="M-17,-10 L17,-10 L13,0 L-13,0 Z" fill="#3a424e" /><rect x={-19} y={-104} width={38} height={96} rx={5} fill="#5b6675" /><rect x={-19} y={-104} width={12} height={96} rx={5} fill="#aeb8c5" /><rect x={-25} y={-120} width={50} height={20} rx={6} fill="#8b97a6" />{t ? <Tx x={2} y={-44} s={30} m c="#f2f5f8">{t}</Tx> : null}</g>
);
export const S0203: React.FC = () => {
  const S = useS();
  const X = 60, Y = 222, s = 29, cx = 1500, cy = 252, big = 84, bw = big * 0.6, TX = [1328, 1690], TY = 560;
  const x0 = cx - 2.5 * bw, word = 'String';
  const f0 = S.at('call', 16), per = 7, k = (S.f - f0) / per, n = Math.max(0, Math.min(6, Math.floor(k + 0.4))), striking = k > -1 && k < 6.2;
  const ph = k - Math.floor(k), lift = striking ? Math.abs(Math.sin(Math.min(1, ph) * Math.PI)) * 60 : 0, ci = Math.max(0, Math.min(5, Math.floor(k + 0.4)));
  const hit = striking ? Math.max(0, 1 - Math.abs(ph > 0.5 ? ph - 1 : ph) * 4) : 0;
  const sway = (i: number) => (S.on('just') ? 5 * Math.exp(-(S.f - S.at('just')) / 30) * Math.sin((S.f - S.at('just')) / 7 + i) : 0);
  const five = S.ease('five', 24), fk = S.f - S.at('five', 34), skid = interpolate(fk, [0, 8, 13, 34], [0, 1, 1.15, 2], CL);
  const letterX = (i: number) => (i - 2.5) * (58 * 0.6 + 6);
  return (<>
    <H at="keep" color={C.teal}>One type, for good</H>
    <RustCard x={X} y={Y} s={s} at="keep" d={4} code={TWO} hl={[HL(TWO, 1, 'just', C.violet, 'call'), HL(TWO, 3, 'call', C.teal, 'five'), {line: 4, at: 'five', from: 8, to: 30, color: C.gold, out: 'err'}, {line: 4, at: 'err', from: 28, to: 29, color: C.red}, HL(TWO, 3, 'why', C.teal)]} />
    <div style={{position: 'absolute', left: x0, top: cy - 66, fontFamily: mono, fontSize: big, fontWeight: 600, lineHeight: 1.4, whiteSpace: 'pre', opacity: S.ease('just', 12), color: C.text}}><span style={{color: '#fff'}}>|</span>x<span style={{color: '#fff'}}>|</span> x</div>
    <Svg><g opacity={S.ease('just', 14, 8)}>
      {[x0 + 1.5 * bw, x0 + 4.5 * bw].map((a, i) => <path key={i} d={`M${a},${cy + 34} C${a},${cy + 110} ${TX[i] + sway(i) * 2},${TY - 190} ${TX[i]},${TY - 66}`} fill="none" stroke="#c9bb95" strokeWidth={5} strokeLinecap="round" />)}
      <MetalTag x={TX[0]} y={TY} word={word} n={n} sway={sway(0)} hit={hit} cap="what goes in" /><MetalTag x={TX[1]} y={TY} word={word} n={n} sway={sway(1)} hit={hit} cap="what comes out" /></g>
      {striking ? TX.map(x => <g key={x}><Punch x={x + letterX(ci)} y={TY + 2 - lift} t={word[ci]} />{hit > 0.6 ? [0, 1, 2, 3, 4].map(j => <circle key={j} cx={x + letterX(ci) + (j - 2) * 15} cy={TY - 6 - Math.abs(j - 2) * 5} r={3.5} fill="#ffe2a0" />) : null}</g>) : null}
      {five > 0 ? <g transform={`translate(${lerp(880, TX[0], five)},${lerp(760, TY + 196, five) - 60 * Math.sin(five * Math.PI)})`}><rect x={-36} y={-36} width={72} height={76} rx={12} fill={C.gold} stroke={S.on('err') ? C.red : 'none'} strokeWidth={6} /><Tx x={0} y={20} s={54} m c="#241a08">5</Tx></g> : null}
      {fk > 0 && fk < 34 ? <g opacity={1 - Math.max(0, skid - 1.2) * 1.25}><Punch x={TX[0] - 20 + (skid > 1 ? (skid - 1) * 120 : 0)} y={TY + 2 - (1 - Math.min(1, skid)) * 120 + (skid > 1 ? -20 * (skid - 1) : 0)} rot={skid > 1 ? (skid - 1) * 58 : 0} />
        {skid >= 1 && skid < 1.6 ? Array.from({length: 9}, (_, i) => <path key={i} d={`M${TX[0] - 10 + (skid - 1) * 40 * rnd('s' + i) + i * 6},${TY - 2 - 70 * (skid - 1) * rnd('q' + i)} l${10 + 12 * rnd('w' + i)},${-8 - 8 * rnd('e' + i)}`} stroke="#ffd98a" strokeWidth={4} strokeLinecap="round" />) : null}</g> : null}
    </Svg>
    {S.on('err') ? <><CompilerMessage text={E0308} x={60} y={520} s={22} w={1040} at="err" stagger={2} /><Tag x={60} y={978} t="output trimmed" o={S.ease('err', 12, 16)} /></> : null}
    {S.on('why') ? <CompilerMessage text={E0308_NOTE} x={60} y={852} s={20.5} w={1090} at="why" /> : null}
  </>);
};

// ------------------------------------------------------------------ S0204 Never called
const TALL = /[A-Z0-9lktdbhf|_!]/;
const SiltLine: React.FC<{x: number; y: number; s: number; t: string; ins: {col: number; t: string; a: number; b: number}; p: number; silt: number; o?: number}> = ({x, y, s, t, ins, p, silt, o = 1}) => {
  const cw = s * 0.6, cols = charColors(t), shift = ins.t.length * cw * p, base = (s * 1.4 - s) / 2 + 0.8 * s;
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: mono, fontSize: s, fontWeight: 700, lineHeight: 1.4, whiteSpace: 'pre', opacity: o}}>
    {[...t].map((c, i) => c === ' ' ? null : <span key={i} style={{position: 'absolute', left: i * cw + (i >= ins.col ? shift : 0), top: 0, color: c === '|' ? '#fff' : cols[i]}}>{c}</span>)}
    {silt > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={t.length * cw} height={s * 1.4}>{[...t].map((c, i) => {
      if (c === ' ' || c === '_' || c === '.' || c === ',') return null;
      const top = base - (TALL.test(c) ? 0.73 * s : c === '=' ? 0.42 * s : c === '+' ? 0.5 * s : c === ';' ? 0.52 * s : 0.55 * s), cx = i * cw + cw / 2 + (i >= ins.col ? shift : 0), h = (3 + 9 * rnd('h' + i)) * silt, w = cw * (0.42 + 0.28 * rnd('w' + i)) * Math.min(1, 0.4 + silt);
      return <g key={i}><path d={`M${cx - w},${top + 2} Q${cx - w * 0.5},${top - h} ${cx},${top - h * 1.1} Q${cx + w * 0.6},${top - h * 0.9} ${cx + w},${top + 2} Z`} fill="#c9bb98" />{[0, 1, 2].map(k => <circle key={k} cx={cx - w * 0.6 + w * 1.2 * rnd(i + 'g' + k)} cy={top - h * 0.4 * rnd(i + 'k' + k)} r={1.6} fill="#8e7f60" opacity={silt} />)}</g>;
    })}</svg> : null}
    {p > 0 ? <span style={{position: 'absolute', left: ins.col * cw, top: 0, width: shift, overflow: 'hidden', height: s * 1.4, opacity: p}}><span style={{color: C.text}}>{ins.t.slice(0, ins.a)}</span><span style={{color: C.red}}>{ins.t.slice(ins.a, ins.b)}</span><span style={{color: C.text}}>{ins.t.slice(ins.b)}</span>
      <span style={{position: 'absolute', left: ins.a * cw - 4, top: s * 0.12, width: (ins.b - ins.a) * cw + 8, height: s * 1.16, border: `3.5px dashed ${C.red}`, borderRadius: 10, boxSizing: 'border-box'}} /></span> : null}
  </div>;
};
export const S0204: React.FC = () => {
  const S = useS();
  const stop = S.at('err', 10), t = Math.min(S.f, stop), fade = 1 - S.ease('err', 60, 10), silt = interpolate(S.f, [S.at('never', 20), stop], [0, 1], CL) * (1 - 0.12 * S.ease('err', 14));
  const e = S.ease('err', 18, 8), y1 = lerp(430, 272, S.ease('err', 22)), q = S.ease('err', 16, 34);
  const mx = 130, my = 600;
  return (<>
    <Fx x={0} y={0} w={1920} h={1080} effects={[snowFall({flakes: 1300, size: 6, speed: 80, wind: 10, time: 4 + t / 30, opacity: 0.6 * fade * S.ease('never', 30), color: '#e6dcc0', seed: 7, wiggleAmount: 3})]}>
      <Svg><Sea y={-400} f={t * 0.35} bed={930} rays={0.35} dim={0.28} /><Rock x={1560} y={960} s={1.25} c="#3c4954" /><Rock x={1720} y={985} s={0.8} c="#35414b" /><Kelp x={230} y={1000} f={t * 0.4} h={170} c="#27584a" /></Svg>
    </Fx>
    <H at="never" color={C.gold}>Never called</H>
    <SiltLine x={130} y={y1} s={66} t={NEVER} ins={{col: NEVER.indexOf('x|') + 1, t: ': /* Type */', a: 2, b: 12}} p={q} silt={silt} o={S.ease('never', 16)} />
    {S.on('vec') ? <SiltLine x={130} y={430} s={66} t={EMPTY_V} ins={{col: 5, t: ': Vec<T>', a: 6, b: 7}} p={S.ease('new', 18)} silt={0} o={S.ease('vec', 14)} /> : null}
    {S.on('err') ? <><CompilerMessage text={E0284} x={mx} y={my} s={27} at="err" d={4} stagger={3} style={{transform: `scaleY(${0.7 + 0.3 * e})`, transformOrigin: '50% 100%'}} />
      <Tag x={mx} y={my + 258} t="output trimmed" o={S.ease('err', 12, 24)} /></> : null}
    {S.on('until') ? <Lab x={1262} y={450} w={600} s={40} c={C.text} o={S.ease('until', 14)}><span style={{color: C.red}}>T</span>: a vector of what?</Lab> : null}
  </>);
};
