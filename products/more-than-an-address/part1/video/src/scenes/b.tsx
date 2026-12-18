// "A type that contains itself".
import React from 'react';
import {scale} from '@remotion/effects/scale';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom, paintRust, ADV, LH} from '../rustkit';
import {Lab, Illus, Fx, Question} from '../motifs';
import {Slot, Block, Line, slotDot, blockDot, port, OWN} from '../memory';
import {Room, Duck, DUCK, TailPiece, duckFront, duckBack, Hand, WRing, Cord, WoodBlock, Tray, Plaque, TickG, Tx, ded, lerp, smooth, cl, wob, mono, dk, lt, OAK, OAK_D, OAK_L, CREAM, INK, PAPER, BRASS, BENCH, SHELF, useUid} from '../world';
import {LIST_DIRECT, LIST_LET, MESSAGE, OUT_MESSAGE, E0072, LIST_PROG, LIST_SHORT, LIST_LONG, OUT_SIZE} from '../code';

const NEVER = 1e6;
const PAIR = '(1, (2, (3, Nil)))';

// ------------------------------------------------------------------ S0301 The cons list
export const S0301: React.FC = () => {
  const S = useS();
  const s = 138, cw = s * 0.6, x0 = 960 - (PAIR.length * cw) / 2, base = 500, rail = 700;
  const gold: Record<number, number> = {1: S.ease('num', 10), 5: S.ease('pair', 10, 8), 9: S.ease('nil', 10, 6)}, nil = S.ease('nil', 12, 18);
  const mix3 = (a: number, b: number, c: number) => lerp(lerp(a, b, smooth(S.lin('pair', 18))), c, smooth(S.lin('nil', 20)));
  const tapT = S.f - S.at('nomore', 4), tap = tapT < 0 ? 0 : tapT < 6 ? smooth(tapT / 6) : 1 - 0.35 * Math.abs(wob(tapT - 6, 16, 8));
  const push = S.on('nomore') ? tap * 54 : 0;
  const l = x0 + cw * mix3(4, 8, 12) + 8 + push, r = x0 + cw * mix3(17, 16, 15) - 8 + push, up = S.ease('rest', 16), stop = S.sp('ord', 0, {damping: 11}), stopX = x0 + cw * 15 + 62;
  return (<>
    <Room bench={rail} lx={960} ly={240} drawers={false} />
    <H>The cons list</H>
    {S.on('lisp') ? <Lab x={960} y={150} s={34} c={C.dim} o={S.ease('lisp', 12)}>from the language <span style={{color: C.text}}>Lisp</span></Lab> : null}
    {S.on('construct') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 252, textAlign: 'center', fontFamily: FONT, fontSize: 60, fontWeight: 800, color: rgba(C.dim, 0.75), opacity: S.ease('construct', 10), letterSpacing: 2}}><span style={{color: C.teal}}>cons</span>truct</div> : null}
    <div style={{position: 'absolute', left: x0, top: base - s * 0.98, whiteSpace: 'pre', fontFamily: mono, fontSize: s, lineHeight: `${s * 1.3}px`, fontWeight: 700, opacity: S.ease('back', 16, 8)}}>
      {PAIR.split('').map((ch, i) => { const g = gold[i] ?? 0; return <span key={i} style={{display: 'inline-block', width: cw, color: g > 0.5 ? C.gold : i >= 12 && i <= 14 && nil > 0.5 ? C.teal : C.slate, transform: `translateY(${-Math.sin(g * Math.PI) * 22}px)`}}>{ch}</span>; })}
    </div>
    <Svg>
      {/* the bracket: a wooden cradle that runs along the bench */}
      {up > 0 ? <g transform={`translate(0,${(1 - up) * 60})`} opacity={up}>
        <rect x={l} y={rail - 46} width={r - l} height={26} rx={6} fill={OAK} /><rect x={l} y={rail - 46} width={r - l} height={7} rx={3} fill={OAK_L} />
        {[l, r - 24].map((q, i) => <g key={i}><rect x={q} y={rail - 138} width={24} height={118} rx={7} fill={OAK} /><rect x={q} y={rail - 138} width={8} height={118} rx={4} fill={OAK_L} /></g>)}
        {[l + 34, r - 34].map((q, i) => <g key={i}><circle cx={q} cy={rail - 14} r={16} fill="#8a3c34" /><circle cx={q} cy={rail - 14} r={5} fill={CREAM} /></g>)}
      </g> : null}
      {/* the end-stop */}
      {S.on('ord') ? <g transform={`translate(${stopX},${rail + (1 - stop) * -260}) rotate(${tapT > 4 ? 3 * wob(tapT - 5, 12, 8) : 0})`}>
        <path d="M0,0 L70,0 L70,-18 L34,-96 L0,-96 Z" fill={OAK_D} /><rect x={0} y={-118} width={26} height={118} rx={4} fill="#a63f38" />{[-100, -62, -24].map(y => <rect key={y} x={0} y={y} width={26} height={18} fill={CREAM} />)}<rect x={-12} y={-84} width={14} height={34} rx={5} fill="#3a3f49" /></g> : null}
    </Svg>
    {(() => { const a = S.at('rest'), b = S.at('pair'), c = S.at('nil'); const t = S.f < a ? '' : S.f < b ? 'the rest of the list' : S.f < c ? 'a pair too' : 'the list ends here'; return t ? <Lab x={Math.max(220, (l + r) / 2 - 300 - push)} y={rail + 112} w={600} center s={36} c={C.text}>{t}</Lab> : null; })()}
    {S.on('isnt') ? <div style={{position: 'absolute', left: 240, top: rail + 112, opacity: S.ease('isnt', 10), fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.dim}}><span style={{textDecoration: 'line-through', textDecorationColor: C.red, textDecorationThickness: 4}}>missing</span>&nbsp;&nbsp;&nbsp;<span style={{textDecoration: 'line-through', textDecorationColor: C.red, textDecorationThickness: 4}}>null</span>&nbsp;&nbsp;&nbsp;{S.on('nomore', -6) ? <span style={{color: C.teal}}>no more</span> : null}</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 In Rust
export const S0302: React.FC = () => {
  const S = useS();
  const full = ded(LIST_LET), s = 58, cw = s * ADV, X = 960 - (full.length * cw + 64) / 2, Y = 720, g = rustGeom(X, Y, s);
  const cut = [full.indexOf('Cons(2'), full.indexOf('Cons(3'), full.indexOf('Nil'), full.length];
  const seg = (at: string, a: number, b: number) => (b - a) * S.lin(at, 18, -3);
  const n = Math.round(seg('first', 0, cut[0]) + seg('second', cut[0], cut[1]) + seg('third', cut[1], cut[2]) + seg('bottom', cut[2], cut[3]));
  // every character of the pair notation goes to the column of its partner in the Rust line
  const p1 = full.indexOf('(1'), p2 = full.indexOf('(2'), p3 = full.indexOf('(3'), pn = full.indexOf('Nil');
  const dest = [p1, p1 + 1, p1 + 2, p1 + 3, p2, p2 + 1, p2 + 2, p2 + 3, p3, p3 + 1, p3 + 2, p3 + 3, pn, pn + 1, pn + 2, pn + 3, pn + 4, pn + 5];
  const sp = smooth(S.lin('nil', 40, 20)), ps = 92, pw = ps * 0.6, px0 = 960 - PAIR.length * pw / 2, PY = 470;
  const px = (i: number) => lerp(px0 + i * pw, g.colX(dest[i]) + cw / 2 - 66 * 0.3, sp), psz = lerp(ps, 66, sp);
  const rules: [string, number, number][] = [['first', 0, p1], ['second', 4, p2], ['third', 8, p3], ['bottom', 12, pn]];
  const cy = g.lineTop(0) - 16;
  return (<>
    <H>In Rust: an enum with two variants</H>
    <RustCard x={1290} y={120} s={30} at="rust" code={LIST_DIRECT} hl={[{line: 1, at: 'cons', from: 4, to: 19, out: 'nil'}, {line: 2, at: 'nil', from: 4, to: 7, out: 'first'}]} />
    <In at="cons" x={100} y={270} w={1000}><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text}}><span style={{fontFamily: mono, color: C.teal, fontWeight: 700}}>Cons</span> holds a number and a list</div></In>
    <In at="nil" x={100} y={322} w={1000}><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text}}><span style={{fontFamily: mono, color: C.teal, fontWeight: 700}}>Nil</span> holds nothing</div></In>
    {PAIR.split('').map((ch, i) => <div key={i} style={{position: 'absolute', left: px(i), top: PY, width: 80, fontFamily: mono, fontSize: psz, lineHeight: '120px', fontWeight: 700, opacity: S.ease(0, 14), color: /\d/.test(ch) ? C.gold : i >= 12 && i <= 14 ? C.teal : C.slate}}>{ch}</div>)}
    <RustCard x={X} y={Y} s={s} w={full.length * cw + 64} at="first" d={-12} code={full.slice(0, n) || ' '} />
    <Svg>
      {rules.map(([at, i, col], k) => {
        const p = S.ease(at, 16, 2), a = px(i) + psz * 0.3, b = g.colX(col) + cw / 2, c = i === 12 ? C.teal : C.slate;
        const an = px(i + 1) + psz * 0.3, bn = g.colX(col + 1) + cw / 2, q = S.ease(at, 18, 10), ty = cy + 10;
        return p > 0 ? <g key={k}>
          <line x1={a} y1={PY + 108} x2={lerp(a, b, p)} y2={lerp(PY + 108, ty, p)} stroke={c} strokeWidth={4} /><circle cx={lerp(a, b, p)} cy={lerp(PY + 108, ty, p)} r={7} fill={c} />
          {k < 3 && q > 0 ? <><line x1={an} y1={PY + 108} x2={lerp(an, bn, q)} y2={lerp(PY + 108, ty, q)} stroke={C.gold} strokeWidth={4} /><circle cx={lerp(an, bn, q)} cy={lerp(PY + 108, ty, q)} r={7} fill={C.gold} /></> : null}
        </g> : null;
      })}
    </Svg>
    <In at="bottom" d={22} x={460} y={890} w={1000} style={{textAlign: 'center'}}><span style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text}}>the same sentence, with the same nesting</span></In>
  </>);
};

// ------------------------------------------------------------------ S0303 How big is an enum?
export const S0303: React.FC = () => {
  const S = useS();
  const U = 19, BX = 846, GAP = 168, W = 124, floor = BENCH + 6;
  const V: [string, number, string, string][] = [['Quit', 0, 'quit', C.slate], ['Move', 8, 'mov', '#4f8f7f'], ['ChangeColor', 12, 'color', '#4a76b8'], ['Write', 24, 'write', '#b5503f']];
  const tallest = floor - 24 * U, CX = 1580, CW = 170;
  const down = S.on('largest', -20) ? smooth(S.lin('largest', 20, -20)) : 0, fold = smooth(S.lin('largest', 22, 4)), lift = smooth(S.lin('one', 14, -6));
  const boardY = lerp(lerp(180, tallest - 26, down), -60, lift) ;
  const mIn = smooth(S.lin('one', 26, 4)), mOut = smooth(S.lin('enough', 14, -24)), wIn = smooth(S.lin('enough', 20, -6));
  const Bar: React.FC<{x: number; y: number; h: number; c: string; w?: number; n?: string}> = ({x, y, h, c, w = W, n}) => <g><WoodBlock x={x} y={y - h} w={w} h={Math.max(1, h)} d={h > 1 ? 20 : 8} c={c} grain={h > 40} />{n ? <Tx x={x + w / 2} y={y - h / 2 + 12} s={28} c={CREAM} m>{n}</Tx> : null}</g>;
  return (<>
    <Room lx={1100} ly={60} />
    <H>How big is an enum?</H>
    <RustCard x={90} y={232} s={26} at={0} d={6} code={MESSAGE} hl={[...([['quit', 1], ['mov', 2], ['color', 4], ['write', 3]] as [string, number][]).map(([at, l], i, A) => ({line: l, at, out: A[i + 1]?.[0] ?? 'largest', from: 4, to: [8, 27, 17, 30][l - 1]}))]} />
    <Svg>
      {/* the rule, in bytes */}
      <defs><clipPath id="s0303rule"><rect x={0} y={0} width={1920} height={floor + 2} /></clipPath></defs>
      <g clipPath="url(#s0303rule)"><g transform={`translate(0,${(1 - S.ease('every', 22)) * 700})`}>
        <rect x={760} y={tallest - 30} width={52} height={24 * U + 30} rx={4} fill="#e3b552" /><rect x={760} y={tallest - 30} width={8} height={24 * U + 30} fill="#f6dc9a" />
        {Array.from({length: 25}, (_, i) => <path key={i} d={`M812,${floor - i * U} h${i % 4 ? -12 : -22}`} stroke="#5f4414" strokeWidth={i % 4 ? 2 : 3.5} />)}
        {[0, 8, 16, 24].map(n => <Tx key={n} x={777} y={floor - n * U + (n ? 8 : -6)} s={20} c="#5f4414" w={800}>{n}</Tx>)}
      </g></g>
      <Tx x={786} y={tallest - 46} s={24} c={C.dim} o={S.ease('every', 14, 16)}>bytes</Tx>
      {V.map(([n, b, at, c], i) => {
        const x = BX + i * GAP, p = S.ease(at, 24, n === 'Write' || n === 'Move' ? 12 : 4), h = b * U * p;
        return <g key={n}>
          <g opacity={S.ease('each', 12, i * 6)}><rect x={x - 6} y={floor - 3} width={W + 12} height={9} rx={3} fill={OAK_D} /><Tx x={x + W / 2} y={BENCH + 72} s={25} c={CREAM} m>{n}</Tx></g>
          {p > 0 ? <><Bar x={x} y={floor} h={h} c={c} /><Tx x={x + W / 2 + 8} y={floor - h - 30} s={40} c={C.gold} m o={cl(p * 2) * (1 - (n === 'Write' ? down * (1 - lift) : 0))}>{Math.round(b * p)}</Tx></> : null}
        </g>;
      })}
      {/* the carton, its front cut away */}
      {fold > 0 ? <g>
        <path d={`M${CX - 14},${floor} V${floor - 24 * U * fold} M${CX + CW + 14},${floor} V${floor - 24 * U * fold}`} stroke="#c79f62" strokeWidth={14} /><rect x={CX - 21} y={floor - 8} width={CW + 42} height={14} fill="#a8834d" /><rect x={CX - 8} y={floor - 24 * U * fold} width={CW + 16} height={24 * U * fold - 8} fill="#6d5230" opacity={0.75} />
        {S.on('one', 2) && mOut < 1 ? <g transform={`translate(0,${(1 - mIn) * -560 - mOut * 760})`}><Bar x={CX + 4} y={floor - 8} h={8 * U} w={CW - 30} c={V[1][3]} n="Move" /></g> : null}
        {S.on('enough', -8) ? <g transform={`translate(0,${(1 - wIn) * -640})`}><Bar x={CX + 4} y={floor - 8} h={24 * U - 8} w={CW - 30} c={V[3][3]} n="Write" /></g> : null}
        {fold >= 1 ? <><path d={`M${CX - 14},${floor - 24 * U} l-46,34 M${CX + CW + 14},${floor - 24 * U} l46,34`} stroke="#b88f54" strokeWidth={12} strokeLinecap="round" /></> : null}
        <Plaque x={CX + CW / 2} y={BENCH + 62} t="24" w={120} m />
      </g> : null}
      {S.on('largest', -20) && lift < 1 ? <g transform={`translate(0,${boardY})`}><rect x={BX - 30} y={0} width={CX + CW - BX + 70} height={26} rx={4} fill={OAK_L} /><rect x={BX - 30} y={18} width={CX + CW - BX + 70} height={8} rx={3} fill={OAK_D} /></g> : null}
    </Svg>
    {S.on('enough', -10) ? <><TerminalCard x={90} y={548} s={26} at="enough" d={-10} cmd="" lines={[{t: OUT_MESSAGE, at: 'enough', d: 4, c: C.text}]} /><Illus x={90} y={700} t="for example" o={S.ease('enough', 10)} /></> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 A size that never ends
export const S0304: React.FC = () => {
  const S = useS();
  const R = 0.55, BW = 160, BH = 130, L0 = 110, FY = 470, FH = 540, mid = FH / 2, at = S.at;
  const pulls: [number, number][] = [[at('p2', -4), 24], [at('p3', -3), 15], [at('never', 2), 11]];
  pulls.forEach((p, i) => { if (i) p[0] = Math.max(p[0], pulls[i - 1][0] + pulls[i - 1][1] + 1); });
  const steps = (xs: number[], ys: number[]) => { const X = xs.slice(); X.forEach((x, i) => { if (i && x <= X[i - 1]) X[i] = X[i - 1] + 0.5; }); return interpolate(S.f, X, ys, CL); };
  let v = 1, e = 1, k = 0;
  pulls.forEach(([f0, d], i) => { const t = interpolate(S.f, [f0, f0 + d], [0, 1], CL); if (t >= 1) { v = Math.pow(R, i + 1); e = 1; k = i + 1; } else if (t > 0) { v = Math.pow(R, i + 1); e = lerp(1 / R, 1, smooth(t)); } });
  void k;
  const tot = v * e;
  const n = steps([at('four'), at('four', 12), at('again'), at('again', 12), at('p1'), at('p1', 10), pulls[0][0], pulls[0][0] + 24, pulls[1][0], pulls[1][0] + 15, pulls[2][0], pulls[2][0] + 11, at('never', 50), at('nosize', 40)], [0, 1, 1, 2, 2, 3, 10.4, 12, 19.2, 24, 35, 40, 66, 92]);
  const full = Math.floor(n), part = n - full, inL = (x: number) => 960 + (L0 - 960) / e + x * v; // x in row units, inside the layer
  const brk = S.on('list') || S.on('again'), sums = Math.min(9, Math.max(1, full));
  const c = ['#c98f55', '#b77d45'];
  return (<>
    <Room bench={1300} lx={960} ly={380} />
    <H>And how big is our list?</H>
    <div style={{position: 'absolute', left: 100, top: 250, fontFamily: mono, fontSize: 46, fontWeight: 700, whiteSpace: 'pre', color: C.slate, opacity: S.ease('ask', 14, 20)}}>size of <span style={{color: C.teal}}>List</span> = <span style={{opacity: S.ease('four', 12), color: C.gold}}>4</span><span style={{opacity: S.ease('list', 12)}}> + size of <span style={{color: C.teal}}>List</span></span></div>
    {S.on('again') ? <div style={{position: 'absolute', left: 100, top: 330, fontFamily: mono, fontSize: 46, fontWeight: 700, whiteSpace: 'pre', color: C.slate}}>{Array.from({length: sums}, (_, i) => <React.Fragment key={i}>{i ? ' + ' : ''}<span style={{color: C.gold}}>4</span></React.Fragment>)}{full > 2 ? ' + …' : ''}</div> : null}
    <Fx x={0} y={FY} w={1920} h={FH} effects={e !== 1 ? [scale({scale: e})] : []}>
      <svg width={1920} height={FH} style={{position: 'absolute', left: 0, top: 0}}>
        {/* the bench goes with it */}
        <g transform={`translate(${inL(0)},${mid}) scale(${v})`}>
          <rect x={-40} y={0} width={1800} height={40} fill="#b98250" /><rect x={-40} y={0} width={1800} height={6} fill="#dba873" /><rect x={-40} y={40} width={1800} height={44} fill="#7c5230" />
          {[20, 1620].map(x => <rect key={x} x={x} y={84} width={76} height={440} fill="#4b3322" />)}
        </g>
        {Array.from({length: full + 1}, (_, i) => {
          const p = i < full ? 1 : part; if (p <= 0.02) return null;
          const x = inL(i * BW); if (x > 1960) return null;
          const h = BH * v, w = BW * v;
          return <g key={i} transform={`translate(${x},${mid - h - (1 - p) * 70 * v})`} opacity={cl(p * 2)}><rect x={0} y={0} width={w - 5 * v} height={h} rx={6 * v} fill={c[i % 2]} /><rect x={0} y={0} width={w - 5 * v} height={14 * v} rx={6 * v} fill="#e3b380" /><rect x={0} y={h - 12 * v} width={w - 5 * v} height={12 * v} fill="#8d5f36" />{v > 0.2 ? <text x={w / 2 - 2} y={h / 2 + 30 * v} textAnchor="middle" fontFamily={mono} fontSize={78 * v} fontWeight={700} fill="#2b190c">4</text> : null}</g>;
        })}
        {brk && inL(Math.ceil(n) * BW) < 1700 ? <g transform={`translate(${inL(Math.ceil(n) * BW + 12)},${mid}) scale(${v})`} opacity={S.ease('list', 12)}><rect x={0} y={-BH} width={210} height={BH - 4} rx={14} fill={rgba(C.teal, 0.1)} stroke={C.teal} strokeWidth={5} strokeDasharray="16 12" /><text x={105} y={-BH / 2 + 18} textAnchor="middle" fontFamily={mono} fontSize={54} fontWeight={700} fill={C.teal}>List</text></g> : null}
      </svg>
    </Fx>
    {tot > 0 && S.on('nosize') ? <div style={{position: 'absolute', left: 1330, top: 300, width: 460, height: 120, opacity: S.ease('nosize', 12), transform: `scale(${0.9 + 0.1 * S.sp('nosize')})`}}>
      <div style={{position: 'absolute', left: 0, top: 30, fontFamily: mono, fontSize: 42, fontWeight: 700, color: C.teal}}>List</div>
      <div style={{position: 'absolute', left: 130, top: 10, width: 170, height: 92, border: `5px solid ${BRASS}`, borderRadius: 14, background: '#14120f'}} />
      <div style={{position: 'absolute', left: 326, top: 34, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.dim}}>bytes</div></div> : null}
    <Lab x={1330} y={430} w={460} center s={36} c={C.red} o={S.ease('inf', 12)}>infinite size</Lab>
  </>);
};

// ------------------------------------------------------------------ S0305 Indirection
export const S0305: React.FC = () => {
  const S = useS();
  const MX = 100, MY = 208, ms = 27, m = msgGeom(MX, MY, ms), X = 100, Y = 768, s = 32, g = rustGeom(X, Y, s);
  const all = Array.from({length: 12}, (_, i) => i), fall = smooth(S.lin('pointer', 34, 6)), gap = smooth(S.lin('pointer', 18, 12));
  const fly = (c0: number, c1: number) => ({x: lerp(m.colX(c0), g.colX(c1), fall), y: lerp(m.lineY(10), g.lineY(1), fall), fs: lerp(ms, s, fall)});
  const B = fly(18, 14), E = fly(26, 22), glow = S.ease('pointer', 8);
  const txt = (o: {x: number; y: number; fs: number}, t: string) => <div style={{position: 'absolute', left: o.x, top: o.y - o.fs * LH / 2, fontFamily: mono, fontSize: o.fs, lineHeight: `${o.fs * LH}px`, whiteSpace: 'pre', fontWeight: fall < 1 ? 700 : 400, textShadow: fall < 1 ? '0 6px 14px #000' : undefined}}>{paintRust(t)}</div>;
  const grow = S.on('big') ? Math.abs(Math.sin(cl(S.lin('big', 58)) * Math.PI * 2)) : 0, bw = 190 + 290 * grow, bh = 96 + 84 * grow;
  const b = {x: 980, y: 842, w: 210, h: 96}, part = (c: number, t: string) => <div style={{position: 'absolute', left: g.colX(c), top: g.lineTop(1), fontFamily: mono, fontSize: s, lineHeight: `${g.lh}px`, whiteSpace: 'pre'}}>{paintRust(t)}</div>;
  const L = E0072.split('\n');
  return (<>
    <H>Don't put it inside. Point to it.</H>
    <CompilerMessage x={MX} y={MY} s={ms} at="only" d={4} text={E0072} faded={S.on('insert', 4) ? all.filter(i => i !== 8 && i < 8 || i === 7) : []} />
    {S.on('insert') ? <div style={{position: 'absolute', left: MX + 14, top: m.lineTop(8) - 2, width: 1325 * S.ease('insert', 14), height: m.lh * 1 + 4, borderRadius: 8, background: rgba(C.green, 0.13)}} /> : null}
    {glow > 0 ? [[18, 4], [26, 1]].map(([c, w]) => <div key={c} style={{position: 'absolute', left: m.colX(c), top: m.lineTop(11) + 4, width: w * ms * ADV, height: m.lh - 8, borderRadius: 5, background: C.green, opacity: glow}} />) : null}
    <RustCard x={X} y={Y} s={s} w={620} at="insert" d={30} code={LIST_DIRECT} lineAt={[undefined, NEVER, undefined, undefined]} hl={[{line: 1, at: 'change', from: 4, to: 24, color: C.green}]} />
    {S.on('insert', 34) ? <div style={{opacity: S.ease('insert', 12, 34)}}>{part(4, 'Cons(i32, ')}{part(14 + 4 * gap, 'List')}{part(18 + 5 * gap, '),')}</div> : null}
    {S.on('pointer', 6) ? <>{txt(B, 'Box<')}{txt(E, '>')}</> : null}
    {void L}
    <Svg>
      {S.on('same') ? <g opacity={S.ease('same', 10)}>
        <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={12} fill={rgba(C.teal, 0.14)} stroke={C.teal} strokeWidth={5} /><Tx x={b.x + b.w / 2 - 30} y={b.y + 62} s={42} c={C.teal} m>Box</Tx>
        <path d={`M${b.x},${b.y + b.h + 22} h${b.w} M${b.x},${b.y + b.h + 12} v20 M${b.x + b.w},${b.y + b.h + 12} v20`} stroke={C.gold} strokeWidth={4} /><Tx x={b.x + b.w / 2} y={b.y - 18} s={32} c={C.gold}>8 bytes</Tx>
        <Line from={[b.x + b.w - 38, b.y + b.h / 2]} to={[1370, b.y + b.h / 2]} b={S.ease('same', 18, 6)} />
        <rect x={1374} y={b.y + b.h / 2 - bh / 2} width={bw} height={bh} rx={14} fill="#2b3240" stroke="#7b88a3" strokeWidth={3.5} opacity={S.ease('same', 12, 12)} /><Tx x={1374 + bw / 2} y={b.y + b.h / 2 + 12 + 6 * grow} s={38 + 20 * grow} c={C.teal} m o={S.ease('same', 12, 12)}>List</Tx>
      </g> : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0306 Side by side
export const S0306: React.FC = () => {
  const S = useS();
  const K = 0.8, P = [660, 985, 1310, 1570], N = S.at('next');
  const X = 90, Y = 222, s = 22, g = rustGeom(X, Y, s);
  const pullT = cl((S.f - N - 14) / 46), go = smooth(interpolate(S.f, [N + 70, N + 104], [0, 1], CL)), ln = smooth(interpolate(S.f, [N + 104, N + 124], [0, 1], CL));
  const close = 1 - smooth(S.lin('now', 20, 6));
  const come = [1, smooth(S.lin('points', 24)), smooth(S.lin('points', 24, 30)), smooth(S.lin('points', 24, 60))];
  const tight = (i: number) => cl((S.f - N - 14 - i * 9) / 12);
  const dx = (i: number) => -smooth((S.f - N - 14 - (i + 1) * 9 - 2) / 34) * 70;
  const B1 = {x: 640, y: 694, w: 210, h: 92, cells: [{t: '1'}, {ptr: true}]}, B2 = {x: 1060, y: 548, w: 190, h: 90, cells: [{t: '2'}, {ptr: true}]}, B3 = {x: 1336, y: 548, w: 190, h: 90, cells: [{t: '3'}, {ptr: true}]}, BN = {x: 1640, y: 548, w: 130, h: 90, cells: [{t: 'Nil', c: C.teal}]};
  const D = [[745, 806], [1155, 646], [1431, 646], [1705, 646]], K2 = [0.8, 0.66, 0.66, 0.8];
  const pos = (i: number) => { const x = lerp(P[i] + dx(i) + (1 - come[i]) * 900, D[i][0], go), y = lerp(806, D[i][1], go) - Math.sin(go * Math.PI) * (i ? 40 : 0); return {x, y, s: lerp(K, K2[i], go)}; };
  const q = P.map((_, i) => pos(i)), faint = 1 - 0.72 * ln, rg = [q[0].x - 190, q[0].y - 40] as [number, number];
  const hand = S.ease('next', 12, 0) * (1 - S.ease('next', 12, 62));
  const str = (i: number) => { const a = duckBack(q[i].x, q[i].y, q[i].s), b: [number, number] = i === 2 ? [q[3].x - 66 * q[3].s, q[3].y - 60 * q[3].s] : duckFront(q[i + 1].x, q[i + 1].y, q[i + 1].s); return come[i + 1] > 0.95 ? <Cord key={i} a={a} b={b} sag={lerp(15, 0, Math.max(tight(i + 1), go))} o={1 - ln} w={6} /> : null; };
  return (<>
    <Room store={smooth(interpolate(S.f, [N + 40, N + 74], [0, 1], CL))} labels={interpolate(S.f, [N + 76, N + 90], [0, 1], CL)} lx={900} />
    <H>Next to one another</H>
    <RustCard x={X} y={Y} s={s} at="now" code={ded(LIST_PROG)} hl={[{line: 1, at: 'num', out: 'points', from: 4, to: 6}, {line: 2, at: 'box', out: 'points', from: 4, to: 12, color: C.teal}]} />
    <Svg>
      {[0, 1, 2].map(i => come[i] > 0 ? <Duck key={i} {...q[i]} n={i + 1} color={DUCK[i]} hatch={i === 0} open={i === 0 ? close : 0} hook={i === 0 ? (S.on('box') ? S.sp('box') : 0) : 1} roll={q[i].x - P[i]} o={faint * (i ? 1 : 1 - 0.75 * S.ease('sum', 10))} /> : null)}
      {come[3] > 0 ? <TailPiece x={q[3].x} y={q[3].y} s={q[3].s} roll={q[3].x} o={faint} /> : null}
      {[0, 1, 2].map(str)}
      {S.on('next') && go < 0.6 ? <g opacity={1 - go / 0.6}><Cord a={[rg[0] + 22, rg[1]]} b={duckFront(q[0].x, q[0].y, q[0].s)} sag={lerp(10, 0, tight(0))} /><WRing x={rg[0]} y={rg[1]} r={24} w={11} /></g> : null}
      {hand > 0 ? <Hand x={rg[0] - 20 - (1 - hand) * 300} y={rg[1] - (1 - hand) * 60} flip rot={-14} s={0.75} /> : null}
      {ln > 0 ? <g opacity={ln}><Block {...B1} /><Block {...B2} /><Block {...B3} /><Block {...BN} /><Tx x={B1.x - 22} y={B1.y + 58} s={34} m a="end">list</Tx>
        <Line from={blockDot(B1, 1)} to={port(B2, 'l')} /><Line from={blockDot(B2, 1)} to={port(B3, 'l')} /><Line from={blockDot(B3, 1)} to={port(BN, 'l')} /></g> : null}
      {S.on('sum') ? <g opacity={S.ease('sum', 12)}><path d={`M${B1.x},${B1.y - 22} v-14 h${B1.w} v14`} stroke={C.gold} strokeWidth={4} fill="none" /></g> : null}
    </Svg>
    <Lab x={545} y={598} w={400} center s={32} c={C.text} o={S.ease('sum', 12)}><span style={{color: C.gold}}>a number</span> + <span style={{color: C.teal}}>a pointer</span></Lab>
  </>);
};

// ------------------------------------------------------------------ S0307 One or three (pause)
export const S0307: React.FC = () => {
  const S = useS(), id = useUid();
  const TX = 100, SQ = 54, H0 = 82, rows = [{y: 222, t: 330}, {y: 478, t: 586}], tw = SQ * 16;
  const fill = (k: string, i: number) => S.ease(k, 8, i * 2), tray = S.sp('same', 0);
  const b2 = {x: 1180, y: 586, w: 180, h: 82, cells: [{t: '2'}, {ptr: true}]}, b3 = {x: 1450, y: 586, w: 180, h: 82, cells: [{t: '3'}, {ptr: true}]}, bn = {x: 1720, y: 586, w: 110, h: 82, cells: [{t: 'Nil', c: C.teal}]}, n1 = {x: 1180, y: 330, w: 110, h: 82, cells: [{t: 'Nil', c: C.teal}]};
  const rest = S.ease('rest', 20), O = OUT_SIZE.split('\n');
  return (<>
    <H color={C.gold}>One or three?</H>
    <RustCard x={TX} y={rows[0].y} s={26} at="one" code={ded(LIST_SHORT)} w={1250} /><RustCard x={TX} y={rows[1].y} s={26} at="three" code={ded(LIST_LONG)} w={1250} />
    {S.on('same') ? <Svg>
      <defs><pattern id={id} width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={14} height={14} fill="#262b35" /><rect width={5} height={14} fill="#69738a" /></pattern></defs>
      {rows.map((r, j) => <g key={j} transform={`translate(0,${(1 - tray) * 40})`} opacity={cl(tray * 2)}>
        <rect x={TX - 10} y={r.t - 10} width={tw + 20} height={H0 + 26} rx={8} fill={OAK_D} /><rect x={TX - 10} y={r.t - 10} width={tw + 20} height={7} rx={3} fill={OAK_L} /><rect x={TX} y={r.t} width={tw} height={H0} fill="#1a1512" />
        {Array.from({length: 16}, (_, i) => { const kind = i < 4 ? 'num' : i < 8 ? 'pad' : 'ptr', k = fill(kind, i % 8 > 3 && kind === 'pad' ? i - 4 : i % 8); return <g key={i}><rect x={TX + i * SQ + 3} y={r.t + 4} width={SQ - 6} height={H0 - 8} rx={5} fill="none" stroke="#4b3b2e" strokeWidth={2} />{k > 0 ? <rect x={TX + i * SQ + 3} y={r.t + 4 + (1 - k) * (H0 - 8)} width={SQ - 6} height={(H0 - 8) * k} rx={5} fill={kind === 'num' ? C.gold : kind === 'ptr' ? C.teal : `url(#${id})`} /> : null}</g>; })}
        <Tx x={TX + SQ * 2} y={r.t + 56} s={44} c="#3a2708" m o={S.ease('num', 10, 10)}>1</Tx>
        <Tx x={TX + tw + 34} y={r.t + 56} s={40} c={C.gold} m a="start" o={S.ease('same', 10, 6) * (j && S.on('rest') ? 1 - S.lin('rest', 8) : 1 - (j ? 0 : S.lin('rest', 8)))}>16</Tx>
      </g>)}
      {S.on('rest') ? <><Line from={[TX + SQ * 12, rows[1].t + 41]} to={port(b2, 'l')} b={S.ease('rest', 20)} color="#e9fffb" /><Line from={blockDot(b2, 1)} to={port(b3, 'l')} b={S.ease('rest', 12, 18)} /><Line from={blockDot(b3, 1)} to={port(bn, 'l')} b={S.ease('rest', 12, 26)} /><Line from={[TX + SQ * 12, rows[0].t + 41]} to={port(n1, 'l')} b={S.ease('rest', 20)} color="#e9fffb" /></> : null}
      {rest > 0 ? <><Block {...b2} p={S.sp('rest', 10)} /><Block {...b3} p={S.sp('rest', 18)} /><Block {...bn} p={S.sp('rest', 26)} /><Block {...n1} p={S.sp('rest', 10)} /><Line from={blockDot(b2, 1)} to={port(b3, 'l')} b={S.ease('rest', 12, 20)} /><Line from={blockDot(b3, 1)} to={port(bn, 'l')} b={S.ease('rest', 12, 28)} /></> : null}
    </Svg> : null}
    {[['num', 0, 4, 'number: 4', C.gold], ['ptr', 8, 8, 'pointer: 8', C.teal], ['pad', 4, 4, 'padding: 4', C.slate]].map(([k, a, n, t, c]: any) => S.on(k) ? <Lab key={k} x={TX + a * SQ - 20} y={424} w={n * SQ + 40} center s={28} c={c} o={S.ease(k, 10)}>{t}</Lab> : null)}
    {S.on('num') ? <Illus x={TX + tw + 130} y={428} t="one possible layout" o={S.ease('num', 12)} /> : null}
    <Question at="q" y={770} w={1080} x={100}>You ask for the size of each <span style={{fontFamily: mono, color: C.teal}}>List</span> value. What do you get?</Question>
    <Ring x={1520} y={800} r={66} />
    {S.on('same') ? <><TerminalCard x={100} y={736} s={23} at="same" d={4} cmd="" w={420} lines={[{t: O[0], at: 'num', c: C.gold}, {t: O[1], at: 'ptr', c: C.teal}, {t: O[2], at: 'pad', c: C.text}, {t: O[3], at: 'same', d: 12}, {t: O[4], at: 'same', d: 18}]} /><Illus x={540} y={954} t="for example" o={S.ease('same', 10, 6)} /></> : null}
    {S.on('rest') ? <Lab x={1180} y={700} w={650} center s={30} c={C.text} o={S.ease('rest', 12, 30)}>pointed at, not part of the value</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0308 That's all a box does
export const S0308: React.FC = () => {
  const S = useS();
  const K = 0.62, dx = [190, 420, 650], sit = [0, 1, 2].map(i => smooth(S.lin('vec', 26, 4 + i * 9))), T0 = {x: 190, y: 470, w: 150, h: 130}, park = smooth(S.lin('vec', 30, 44));
  const read = S.ease('vec', 34, 66), sc = 1;
  // the tree: one ring, one block, two strings from every block
  type N = {x: number; y: number; w: number; d: number; k: number; pa: number};
  const nodes: N[] = [{x: 1370, y: 360, w: 116, d: 0, k: 0, pa: -1}, {x: 1180, y: 540, w: 104, d: 1, k: 1, pa: 0}, {x: 1560, y: 540, w: 104, d: 1, k: 2, pa: 0}, {x: 1082, y: 712, w: 92, d: 2, k: 3, pa: 1}, {x: 1278, y: 712, w: 92, d: 2, k: 4, pa: 1}, {x: 1462, y: 712, w: 92, d: 2, k: 5, pa: 2}, {x: 1658, y: 712, w: 92, d: 2, k: 6, pa: 2}];
  const cols = ['#b5503f', '#4f8f7f', '#4a76b8'];
  const one = S.ease('gives', 14);
  return (<>
    <Room lx={700} ly={300} bench={852} drawers={false} />
    <H>That's all a box does</H>
    <Svg>
      {dx.map((x, i) => { const px = lerp(x + 40, [140, 330, 520][i] + 60, park); return <g key={i} opacity={1 - 0.25 * park}><Duck x={px} y={858} s={lerp(K * 1.1, K * 0.8, park)} n={i + 1} noNum={sit[i] > 0 ? 1 : 0} color={DUCK[i]} hook={1} roll={(px - x) * 0.9} /></g>; })}
      {/* the Vec: one tray, three places */}
      {S.on('vec', -8) ? <g opacity={S.ease('vec', 12, -8)}><rect x={T0.x - 16} y={T0.y - 14} width={T0.w * 3 + 32} height={T0.h + 34} rx={8} fill={OAK_D} /><rect x={T0.x - 16} y={T0.y - 14} width={T0.w * 3 + 32} height={8} rx={4} fill={OAK_L} />
        {[0, 1, 2].map(i => <rect key={i} x={T0.x + i * T0.w + 4} y={T0.y} width={T0.w - 8} height={T0.h} rx={6} fill="#1a1512" />)}
        {read > 0 && read < 1 ? <rect x={T0.x + read * T0.w * 2 + 2} y={T0.y - 4} width={T0.w - 4} height={T0.h + 8} rx={8} fill="none" stroke={C.gold} strokeWidth={6} /> : null}</g> : null}
      {dx.map((x, i) => { const s0 = K * 1.1, a = [x + 40 - 50 * s0, 858 - 104 * s0], b = [T0.x + (i + 0.5) * T0.w, T0.y + T0.h / 2], t = sit[i]; return t > 0 ? <g key={i} transform={`translate(${lerp(a[0], b[0], t)},${lerp(a[1], b[1], t) - Math.sin(t * Math.PI) * 60})`}><circle r={lerp(26, 50, t)} fill={CREAM} stroke={dk(DUCK[i], 0.2)} strokeWidth={5} /><Tx x={0} y={lerp(13, 24, t)} s={lerp(36, 68, t)} c={INK} m>{i + 1}</Tx></g> : null; })}
      {/* the tree */}
      {S.on('tree', -6) ? <g>
        <Cord a={[1370, 236]} b={[1370, 304]} w={6} o={S.ease('tree', 10, -6)} /><WRing x={1370} y={222} r={22} w={10} />
        {nodes.map((n, i) => { const p = S.ease('tree', 18, n.d * 16 + (n.k % 2) * 5); if (p <= 0) return null; const P = n.pa >= 0 ? nodes[n.pa] : null, y = n.y - (1 - p) * 60; const hi = i === 1 ? one : 0;
          return <g key={i} opacity={cl(p * 2)}>{P ? <Cord a={[P.x + (n.x < P.x ? -P.w * 0.3 : P.w * 0.3), P.y + 52]} b={[n.x, y - 46]} w={lerp(6, 10, hi)} c={hi > 0.5 ? C.teal : undefined} /> : null}<WoodBlock x={n.x - n.w / 2} y={y - 46} w={n.w} h={92 - n.d * 8} d={16} c={cols[n.d]} /></g>; })}
      </g> : null}
    </Svg>
    <Lab x={150} y={640} w={530} center s={34} c={C.text} o={S.ease('vec', 12, 40)}><span style={{fontFamily: mono, color: C.teal}}>Vec&lt;i32&gt;</span> for a list</Lab>
    <Lab x={1010} y={790} w={720} center s={34} c={C.text} o={S.ease('tree', 12, 40)}><span style={{fontFamily: mono, color: C.teal}}>Box&lt;…&gt;</span> for a type that contains itself</Lab>
    {S.on('shows') ? <Lab x={150} y={262} s={34} w={530} center c={C.dim} o={S.ease('shows', 12) * sc}>simpler, and faster</Lab> : null}
    {S.on('gives') ? <Lab x={720} y={452} s={30} w={380} center c={C.teal} o={one}>one step, to somewhere on the heap</Lab> : null}
    <In at="else" x={560} y={956} w={800} style={{textAlign: 'center'}}><span style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text}}>nothing else{S.on('costs') ? <span style={{color: C.green}}>, and no other cost</span> : null}</span></In>
  </>);
};
