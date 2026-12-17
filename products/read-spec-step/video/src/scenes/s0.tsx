// Scenes for section 0: Cold open (S0-1 static over the page, S0-2 the strip and its tokens, S0-3 the route card)
import React from 'react';
import {whiteNoise} from '@remotion/effects/white-noise';
import {C, FONT, rgba, useS, In, H, Svg, Arrow, Node} from '../kit';
import {Fx, Illus} from '../fx';
import {paintLean} from '../lean';
import {P} from '../palette';
import {grid, KCard, cg, cardH, Lbl, QTag, VChip, txt, lerp, clamp01, mix, useF, MONOF, LLBC, MAG, TAN, RouteProfile, routePts} from '../motifs';

// ---------------------------------------------------------------- the opening page (also S9-2)
export const PAGE = `def choose {T : Type _} (b : Bool) (x : T) (y : T) :
  Result (T × (T → (T × T))) := do
  if b then let back := fun x1 => (x1, y)
            ok (x, back)
  …
    let (_, index_mut_back) ← alloc.vec.Vec.index_mut … v i
    let i2 ← i + 1#usize
    let v1 := index_mut_back 0#u32
    ok (cont (v1, i2))
  else ok (done v)
partial_fixpoint`;
export const PAGE_LINES = PAGE.split('\n');
/** The strange pieces: line, text, and which tag group they belong to (0 function type, 1 back, 2 cont, 3 done, 4 partial_fixpoint). */
export const PIECES: {l: number; t: string; grp: number; tag?: boolean}[] = [
  {l: 1, t: '(T → (T × T))', grp: 0, tag: true},
  {l: 2, t: 'back', grp: 1, tag: true}, {l: 3, t: 'back', grp: 1},
  {l: 5, t: 'index_mut_back', grp: 1}, {l: 7, t: 'index_mut_back', grp: 1, tag: true},
  {l: 8, t: 'cont', grp: 2, tag: true}, {l: 9, t: 'done', grp: 3, tag: true},
  {l: 10, t: 'partial_fixpoint', grp: 4, tag: true},
];
export const pieceCol = (p: {l: number; t: string}) => PAGE_LINES[p.l].indexOf(p.t, p.l === 3 ? 0 : 0);
export const PX = 300, PY = 70, PS = 30, PW = 1320;
export const PH = cardH(PS, PAGE_LINES.length);

/** A piece of the page drawn above the page (it punches through the static). */
export const Piece: React.FC<{l: number; t: string; o: number; c?: string; ring?: number}> = ({l, t, o, c = C.amber, ring = 1}) => {
  const g = cg(PX, PY, PS);
  const a = pieceCol({l, t});
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: g.col(a) - 5, top: g.line(l) + 1, height: g.lh - 2, padding: '0 3px', borderRadius: 8, background: P.panel, border: `2px solid ${rgba(c, 0.85 * ring)}`, boxShadow: `0 0 18px ${rgba(c, 0.35 * o)}`, opacity: o, fontFamily: MONOF, fontSize: PS, lineHeight: `${g.lh - 6}px`, whiteSpace: 'pre', color: P.code}}>
      {grid(paintLean(t))}
    </div>
  );
};

// ================================================================ S0-1 Code you didn't write
export const F01: React.FC = () => {
  const {S, fi} = useF();
  const g = cg(PX, PY, PS);
  const keyOf = ['9.52s', '11.84s', '12.72s', '13.60s', '16.00s'];
  // static: up over "strange", a step down per piece named, drained from "prove" to "it."
  const fxOn = S.on('6.88s') && !S.on('19.44s');
  const rise = fi('6.88s', 12);
  const steps = keyOf.filter(k => S.on(k)).length;
  const drain = fi('18.56s', 26);
  const amt = clamp01(rise * (0.97 - 0.05 * steps) * (1 - drain));
  const pageO = 1 - 0.6 * fi('18.56s', 26);
  const pieceO = (grp: number) => fi(keyOf[grp], 8);
  return (
    <>
      <In at="0.00s" x={0} y={0} from="fade">
        <Fx x={PX} y={PY} w={PW} h={PH} effects={fxOn && amt > 0.001 ? [whiteNoise({amount: amt, seed: Math.floor(S.f / 2)})] : []} style={{opacity: pageO}}>
          <KCard x={0} y={0} w={PW} s={PS} title="Lean · excerpts of generated code" code={PAGE} />
        </Fx>
      </In>
      {PIECES.map((p, i) => <Piece key={i} l={p.l} t={p.t} o={pieceO(p.grp)} />)}
      {PIECES.filter(p => p.tag).map((p, i) => {
        const b = PAGE_LINES[p.l].length;
        return <QTag key={i} x={g.col(b) + 30} y={g.mid(p.l)} s={32} o={pieceO(p.grp)} />;
      })}
      <Lbl x={PX} y={PY + PH + 22} s={30} c={C.dim} italic o={fi('3.28s', 10)}>
        written by a tool<span style={{opacity: fi('4.88s', 10)}}>, from a Rust program</span>
      </Lbl>
      {/* two questions */}
      {[{x: PX, w: 520, k: '21.84s', t: 'What does it mean?'}, {x: PX + 560, w: 760, k: '23.92s', t: 'How do you prove anything about it?'}].map((q, i) => (
        <In key={i} at="20.56s" d={i * 4} x={q.x} y={770} w={q.w} h={104} from="up">
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `2.5px solid ${rgba(C.gold, 0.8)}`, background: rgba(C.gold, 0.08), display: 'flex', alignItems: 'center', padding: '0 26px', gap: 18}}>
            <span style={{...txt(30, 800, C.bg), background: C.gold, borderRadius: 99, width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>{i + 1}</span>
            <span style={{...txt(36, 700, C.text), opacity: fi(q.k, 10)}}>{q.t}</span>
          </div>
        </In>
      ))}
    </>
  );
};

// ================================================================ S0-2 Rust in, Lean out
const STRIP_Y = 480, LANE_Y = 690;
const RUST_SRC = `pub fn incr(x: &mut u32) {
    *x += 1;
}`;
const LEAN_SRC = `def incr (x : U32) :
    Result U32 := do
  x + 1#u32`;
/** S0-2's strip, drawn at full size; sc / ox / oy place a scaled copy (S9-2 calls it back small). */
export const Strip: React.FC<{p?: {rust: number; charon: number; llbc: number; aeneas: number; lean: number}; main?: number; side?: number}> = ({p = {rust: 1, charon: 1, llbc: 1, aeneas: 1, lean: 1}, main = 0, side = 0}) => {
  const st = (x: number, w: number, o: number, node: React.ReactNode) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: STRIP_Y - 55, width: w, height: 110, opacity: clamp01(o * 1.5), transform: `translateY(${(1 - clamp01(o)) * 20}px)`}}>{node}</div>
  );
  return (
    <>
      <Svg>
        {p.charon > 0 ? <line x1={500} y1={STRIP_Y} x2={lerp(500, 1340, clamp01(p.lean > 0 ? 1 : p.aeneas > 0 ? 0.78 : p.llbc > 0 ? 0.6 : 0.25))} y2={STRIP_Y} stroke={rgba(C.slate, 0.55)} strokeWidth={4} /> : null}
        {main > 0 ? <line x1={1270} y1={STRIP_Y} x2={1340} y2={STRIP_Y} stroke={C.violet} strokeWidth={4 + 6 * main} /> : null}
        {side > 0 ? [1430, 1590, 1750].map((x, i) => (
          <path key={i} d={`M1240,${STRIP_Y - 56} C1280,${STRIP_Y - 120} ${x - 60},${STRIP_Y - 150} ${x},${STRIP_Y - 160}`} fill="none" stroke={rgba(C.dim, 0.5 * side)} strokeWidth={3} strokeDasharray="8 8" />
        )) : null}
      </Svg>
      {p.rust > 0 ? <div style={{opacity: clamp01(p.rust * 1.5)}}><KCard x={100} y={STRIP_Y - 75} w={400} s={22} title="Rust" lang="rust" code={RUST_SRC} /></div> : null}
      {st(560, 200, p.charon, <Node color={C.slate} s={30} sub="compiler plugin" subS={22}>Charon</Node>)}
      {st(810, 200, p.llbc, <Node color={LLBC} s={32} sub="intermediate form" subS={22}><span style={{fontFamily: MONOF, color: LLBC}}>LLBC</span></Node>)}
      {st(1060, 210, p.aeneas, <Node color={C.violet} s={32}>Aeneas</Node>)}
      {p.lean > 0 ? <div style={{opacity: clamp01(p.lean * 1.5)}}><KCard x={1340} y={STRIP_Y - 75} w={470} s={22} title="Lean" code={LEAN_SRC} /></div> : null}
    </>
  );
};

export const F02: React.FC = () => {
  const {S, fi, fo} = useF();
  const ride = (k: string, dur: number, d = 0) => S.on(k, d) ? S.ease(k, Math.round(dur * 30), d) : 0;
  const X0 = 300, X1 = 1575, XA = 1165;
  // token 1: &mut arrow → value
  const t1 = ride('17.76s', 3.4);
  const t1x = lerp(X0, X1, t1);
  const t1o = fi('17.76s', 8) * fo('24.16s', 10);
  const headOff = clamp01((t1x - XA) / 120);
  // the heap cloud
  const cloudO = fi('17.76s', 12) * (1 - fi('22.80s', 30));
  const cloudGrey = fi('22.80s', 12);
  // token 2: a file splitting into three tiles
  const fileO = fi('24.16s', 8) * fo('24.16s', 8, 12);
  const tiles = [0, 1, 2].map(k => {
    const st = 24.16 + 0.45 + k * 0.62;
    const pr = ride(`${st.toFixed(2)}s`, 1.15);
    return {x: lerp(X0, X1, pr), o: S.on(`${st.toFixed(2)}s`) ? fi(`${st.toFixed(2)}s`, 6) * (pr >= 1 ? 1 - S.lin(`${(st + 1.15).toFixed(2)}s`, 14, 4) : 1) : 0, pr};
  });
  // token 3: panic! → fail
  const t3 = ride('29.12s', 1.25);
  const t3x = lerp(X0, X1, t3);
  const isFail = t3x > XA;
  const settle = S.on('30.56s') ? S.ease('30.56s', 16) : 0;
  const t3o = fi('29.12s', 6) * fo('s2', 12);
  return (
    <>
      <H color={C.violet} at="0.00s">Rust in, Lean out</H>
      <Strip p={{rust: fi('2.96s', 12), charon: fi('3.84s', 12), llbc: fi('6.96s', 12), aeneas: fi('10.48s', 12), lean: fi('14.16s', 12)}} main={fi('37.04s', 12)} side={fi('34.08s', 12) * (1 - 0.5 * fi('40.00s', 10))} />
      {/* the token lane */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', inset: 0, opacity: fi('s1', 12)}}>
          <Svg>
            <line x1={X0 - 40} y1={LANE_Y} x2={X1 + 40} y2={LANE_Y} stroke={rgba(C.line, 1)} strokeWidth={6} strokeLinecap="round" />
            {[660, 910, XA].map((x, i) => <line key={i} x1={x} y1={STRIP_Y + 58} x2={x} y2={LANE_Y - 6} stroke={rgba(C.line, 0.9)} strokeWidth={2} strokeDasharray="6 8" />)}
          </Svg>
        </div>
      ) : null}
      {/* token 1 */}
      {t1o > 0 ? (
        <div style={{position: 'absolute', left: t1x, top: LANE_Y, transform: 'translate(-50%,-50%)', opacity: t1o, display: 'flex', alignItems: 'center'}}>
          <div style={{padding: '10px 20px', borderRadius: 14, border: `3px solid ${mix(P.rust, C.slate, headOff)}`, background: rgba(mix(P.rust, C.slate, headOff), 0.15), ...txt(30, 700, mix(P.rust, C.slate, headOff), true)}}>{headOff < 0.5 ? '&mut x' : 'x'}</div>
          <svg width={60} height={40} style={{opacity: 1 - headOff, transform: `translate(${headOff * 10}px, ${headOff * 50}px) rotate(${headOff * 40}deg)`}}><line x1={4} y1={20} x2={40} y2={20} stroke={P.rust} strokeWidth={5} /><polygon points="56,20 36,8 36,32" fill={P.rust} /></svg>
        </div>
      ) : null}
      {cloudO > 0 ? (
        <div style={{position: 'absolute', left: 120, top: 760, width: 360, height: 90, opacity: cloudO}}>
          <svg width={360} height={90}>
            {[[20, 20, 90, 60], [110, 70, 170, 25], [190, 20, 250, 64], [270, 60, 330, 22], [60, 75, 130, 40]].map(([a, b, c, d], i) => (
              <g key={i} stroke={mix(P.rust, C.dim, cloudGrey)} strokeWidth={3} fill={mix(P.rust, C.dim, cloudGrey)}>
                <line x1={a} y1={b} x2={c} y2={d} /><circle cx={c} cy={d} r={5} />
              </g>
            ))}
          </svg>
        </div>
      ) : null}
      <Lbl x={140} y={790} s={28} c={C.dim} italic o={fi('22.80s', 12) * fo('s2', 12)}>no heap model</Lbl>
      {/* token 2 */}
      {fileO > 0 ? <VChip x={X0} y={LANE_Y} c={P.rust} s={28} o={fileO}>lib.rs</VChip> : null}
      {tiles.map((t, k) => t.o > 0 ? <VChip key={k} x={t.x} y={LANE_Y} c={P.rust} s={28} o={t.o}>{['fn f', 'fn g', 'fn h'][k]}</VChip> : null)}
      {/* token 3 */}
      {t3o > 0 ? <VChip x={lerp(t3x, 1575, settle)} y={lerp(LANE_Y, 600, settle)} c={isFail ? C.red : P.rust} s={30} o={t3o} solid={isFail}>{isFail ? 'fail' : 'panic!'}</VChip> : null}
      <Lbl x={1575} y={LANE_Y - 50} center width={420} s={28} c={C.red} italic o={fi('30.56s', 12) * fo('s2', 12)}>modelled, not ignored</Lbl>
      {/* the three properties */}
      {[{k: '17.76s', t: 'ownership-driven', g: 'references become plain values'}, {k: '24.16s', t: 'modular', g: 'each function on its own'}, {k: '29.12s', t: 'sound', g: 'panics and overflow modelled'}].map((q, i) => (
        <In key={i} at={q.k} x={100 + i * 580} y={850} w={540}>
          <div style={{...txt(36, 800, C.gold)}}>{q.t}</div>
          <div style={{...txt(28, 500, C.dim), marginTop: 6}}>{q.g}</div>
        </In>
      ))}
      {/* other backends */}
      {[{k: '34.08s', t: 'F*', x: 1430}, {k: '34.80s', t: 'Coq', x: 1590}, {k: '35.44s', t: 'HOL4', x: 1750}].map((b, i) => (
        <Lbl key={i} x={b.x} y={STRIP_Y - 205} center width={160} s={30} c={C.dim} w={700} o={fi(b.k, 10) * (1 - 0.5 * fi('40.00s', 10))}>{b.t}</Lbl>
      ))}
      <Lbl x={1575} y={STRIP_Y + 95} center width={460} s={28} c={C.violet} w={700} o={fi('37.04s', 12)}>the most mature backend</Lbl>
    </>
  );
};

// ================================================================ S0-3 Title: Read, Spec, Step
export const RX = 260, RY = 130, RW = 1400, RH = 800;
export const PROF = {x: 380, y: 580, w: 1160, h: 290};
export const F03: React.FC = () => {
  const {S, fi} = useF();
  const pts = routePts(PROF.x, PROF.y, PROF.w, PROF.h);
  const legs = [S.on('3.36s') ? S.ease('3.36s', 30) : 0, S.on('11.04s') ? S.ease('11.04s', 30) : 0, S.on('17.28s') ? S.ease('17.28s', 30) : 0];
  return (
    <>
      <In at="0.64s" x={RX} y={RY} w={RW} h={RH} from="pop">
        <div style={{width: '100%', height: '100%', borderRadius: 26, background: `repeating-linear-gradient(180deg, transparent 0 63px, ${rgba(TAN, 0.09)} 63px 65px), linear-gradient(180deg, #1a2140, #141a33)`, border: `3px solid ${rgba(TAN, 0.7)}`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}} />
      </In>
      <In at="0.64s" d={4} x={RX} y={RY + 50} w={RW}>
        <div style={{...txt(120, 800, C.text), textAlign: 'center', lineHeight: 1}}>Read, <span style={{color: C.gold}}>Spec</span>, <span style={{color: C.teal}}>Step</span></div>
      </In>
      <In at="1.60s" x={RX} y={RY + 200} w={RW}>
        <div style={{...txt(40, 500, C.dim), textAlign: 'center'}}>Reading Aeneas's Lean, and proving things about it</div>
      </In>
      {S.on('0.64s') ? <Illus x={RX + RW - 200} y={RY + RH - 50} t="illustration" at="0.64s" /> : null}
      <Svg>
        <RouteProfile x={PROF.x} y={PROF.y} w={PROF.w} h={PROF.h} legs={legs} />
        {/* four ticks on the first leg */}
        {[0.2, 0.4, 0.6, 0.8].map((t, i) => {
          const o = fi('5.60s', 8, i * 4);
          const x = lerp(pts[0][0], pts[1][0], t), y = lerp(pts[0][1], pts[1][1], t) + 18 * 4 * t * (1 - t) * 0.5;
          return <line key={i} x1={x} y1={y - 16} x2={x} y2={y + 16} stroke={C.text} strokeWidth={4} opacity={o} strokeLinecap="round" />;
        })}
        {/* the loop sign on the summit */}
        {S.on('21.68s') ? (
          <g transform={`translate(${pts[3][0] + 2},${pts[3][1] - 70}) scale(${0.6 + 0.4 * S.sp('21.68s')})`} opacity={fi('21.68s', 8)}>
            <line x1={0} y1={70} x2={0} y2={30} stroke={TAN} strokeWidth={4} />
            <circle cx={0} cy={0} r={26} fill={rgba(C.teal, 0.15)} stroke={C.teal} strokeWidth={4} strokeDasharray="120 50" />
            <polygon points="22,-16 36,6 12,4" fill={C.teal} />
          </g>
        ) : null}
      </Svg>
      <Lbl x={pts[1][0] - 330} y={pts[1][1] - 110} width={320} s={48} w={800} c={C.text} o={fi('3.36s', 10, 20)} style={{textAlign: 'right'}}>read</Lbl>
      <Lbl x={pts[1][0] - 330} y={pts[1][1] - 50} width={320} s={28} w={600} c={C.dim} o={fi('5.60s', 10)} style={{textAlign: 'right'}}>four rules</Lbl>
      <Lbl x={pts[2][0] - 430} y={pts[2][1] - 110} width={420} s={48} w={800} c={C.gold} o={fi('11.04s', 10, 20)} style={{textAlign: 'right'}}>spec</Lbl>
      <Lbl x={pts[2][0] - 430} y={pts[2][1] - 50} width={420} s={28} w={600} c={C.dim} o={fi('11.04s', 10, 26)} style={{textAlign: 'right'}}>state what a function does</Lbl>
      <Lbl x={pts[3][0] - 430} y={pts[3][1] - 80} width={360} s={48} w={800} c={C.teal} o={fi('17.28s', 10, 20)} style={{textAlign: 'right'}}>step</Lbl>
      <Lbl x={pts[3][0] - 430} y={pts[3][1] - 20} width={360} s={28} w={600} c={C.dim} o={fi('17.28s', 10, 26)} style={{textAlign: 'right'}}>the proof pattern</Lbl>
      <Lbl x={pts[3][0]} y={pts[3][1] - 150} center width={200} s={26} w={700} c={C.teal} o={fi('21.68s', 10, 6)}>loops too</Lbl>
    </>
  );
};
