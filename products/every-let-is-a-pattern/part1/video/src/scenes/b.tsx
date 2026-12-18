// "Where patterns go": match arms, let, counting places.
import React from 'react';
import {C, FONT, H, useS, rgba} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom, termGeom} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {Template, Tile, tplGeom, sockAt, seat, Part, PLATE_H} from '../template';
import {lerp, cl01, smooth, path, mono, CodeCard, L, CL, Ln, cw} from '../world';
import {MATCH_FORM, PLUS_ONE, PLUS_ONE_NO_NONE, PLUS_ONE_OUT, E0004_NONE, CATCH_ALL, LET_FORM, LET_X5, LET_TUPLE, LET_TUPLE_OUT, LET_TUPLE_WRONG, E0308_TUPLE} from '../code';

/** Characters of each line shown when typing a block in over dur frames from frame f0. */
export const typed = (lines: string[], f: number, f0: number, dur: number) => {
  const total = lines.reduce((a, l) => a + l.length, 0);
  let left = Math.floor(total * cl01((f - f0) / dur));
  return lines.map(l => { const n = Math.min(l.length, left); left -= n; return n; });
};
/** A rounded outline drawn round columns a..b of a line (frame coordinates from a Geom). */
const Outline: React.FC<{x: number; y: number; w: number; h: number; c?: string; o?: number; dash?: boolean}> = ({x, y, w, h, c = C.gold, o = 1, dash}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 8, border: `3px ${dash ? 'dashed' : 'solid'} ${c}`, opacity: o, boxShadow: `0 0 14px ${rgba(c, 0.35)}`}} />
);

// ------------------------------------------------------------------ S0201 Match arms
const SOME_I: Part[] = ['Some(', {name: 'i'}, ')'];
const NONE_P: Part[] = ['None'];
/** The value Some(5) drawn as a hollow gold case in the plate's own shape, with the tile 5 inside it. */
const SomeCase: React.FC<{x: number; y: number; s: number; o?: number; lift?: number; inner?: boolean; v?: string}> = ({x, y, s, o = 1, lift = 0, inner = true, v = '5'}) => {
  const g = tplGeom(SOME_I);
  const [tx, ty] = sockAt(g, x, y, s, 0);
  return (<>
    <div style={{position: 'absolute', left: x, top: y, width: g.w * s, height: PLATE_H * s, opacity: o, borderRadius: 26 * s, border: `${3 * s}px solid ${C.gold}`, background: rgba(C.gold, 0.16),
      boxShadow: `0 ${(6 + 16 * lift) * s}px ${(12 + 20 * lift) * s}px rgba(0,0,0,0.5)`}}>
      <div style={{position: 'absolute', left: 26 * s, top: 0, lineHeight: `${PLATE_H * s}px`, fontFamily: mono, fontSize: 44 * s, fontWeight: 700, color: '#ffd98a'}}>Some(</div>
      <div style={{position: 'absolute', left: (g.w - 26 - 26.4) * s, top: 0, lineHeight: `${PLATE_H * s}px`, fontFamily: mono, fontSize: 44 * s, fontWeight: 700, color: '#ffd98a'}}>)</div>
    </div>
    {inner ? <Tile x={tx} y={ty} v={v} s={s} o={o} lift={lift} /> : null}
  </>);
};
export const S0201: React.FC = () => {
  const S = useS();
  const s = 28;
  const gen = rustGeom(110, 200, s);
  const here = S.at('here');
  const cardY = path(S.f, [[here + 46, 480], [here + 72, 200]]);
  const g = rustGeom(110, cardY, s);
  const LN = L(PLUS_ONE);
  const n = typed(LN, S.f, here, 40);
  // the None arm lifted out of the card on "Leave out None"
  const lv = S.at('leave');
  const lift = smooth((S.f - lv) / 22), close = smooth((S.f - lv - 14) / 16);
  const lines: CL[] = LN.map((t, i) => ({t, n: S.f < here + 40 ? n[i] : undefined,
    ...(i === 2 ? {dy: -0.7 * lift, dx: 260 * lift, o: 1 - lift} : i > 2 ? {dy: -close} : {})}));
  // outlines: three on the general form, two of them carried to the real patterns
  const bx = (gg: typeof g, line: number, a: number, b: number) => ({x: gg.colX(a) - 6, y: gg.lineTop(line) + 3, w: (b - a) * gg.cw + 12, h: gg.lh - 6});
  const formB = [1, 2, 3].map(l => bx(gen, l, 4, 11));
  const realB = [bx(g, 2, 8, 12), bx(g, 3, 8, 15)];
  realB[1].y -= close * g.lh;
  const mv = smooth((S.f - here - 20) / 22);
  const genO = 1 - S.lin('here', 12, 36);
  // plates on the right: None, and Some(i)
  const PX = 1080, s2 = 0.8, NY = 250, SY = 430;
  const gs = tplGeom(SOME_I);
  const noneO = S.ease('none', 12) * (1 - lift);
  const [ix, iy] = sockAt(gs, PX, SY, s2, 0);
  // Some(5) comes down past None and settles on Some(i); its 5 drops into the socket i
  const b0 = S.at('binds');
  // it comes in beside None, is compared and turned away, then moves on down to Some(i)
  const cy = path(S.f, [[b0, NY - 40], [b0 + 14, NY], [b0 + 30, NY], [b0 + 46, SY - 6]]);
  const cx = path(S.f, [[b0, PX + 300], [b0 + 14, PX + 200], [b0 + 30, PX + 200], [b0 + 46, PX]]);
  const jig = S.f > b0 + 14 && S.f < b0 + 30 ? Math.sin((S.f - b0 - 14) / 2.2) * 6 * (1 - (S.f - b0 - 14) / 16) : 0;
  const caseO = S.on('binds') ? 1 - S.lin('binds', 10, 62) : 0;
  const t5 = seat(S.f, b0 + 54, [ix, iy - 6 * s2], [ix, iy], 10, s2);
  const lit = S.on('binds', 58) ? S.ease('binds', 10, 58) * (1 - S.lin('leave', 10)) : 0;
  // None comes down to Some(i), finds no socket, and falls to the message's caret
  const nt0 = lv + 22;
  const mg = msgGeom(110, 486, 24);
  const caret: [number, number] = [mg.colX(14) + mg.cw / 2, mg.lineY(4) + 6];
  const fallP = cl01((S.f - nt0 - 44) / 26);
  const nx = fallP > 0 ? lerp(ix, caret[0], smooth(fallP)) : ix;
  const ny = S.f < nt0 + 18 ? lerp(70, SY + 30, smooth((S.f - nt0) / 18)) : fallP > 0 ? lerp(SY + 30, caret[1] - 20, fallP * fallP) : SY + 30;
  const noneTileO = S.on('leave', 22) ? 1 - cl01((S.f - S.at('msg') - 14) / 10) : 0;
  return (<>
    <H at="first">Match arms</H>
    {genO > 0 ? <div style={{opacity: genO}}><RustCard code={MATCH_FORM} x={110} y={200} s={s} at="first" hl={[{line: 0, at: 'value', from: 6, to: 11, color: C.blue}, ...[1, 2, 3].map(l => ({line: l, at: 'value', d: 40 + (l - 1) * 5, color: C.violet}))]} /><Illus x={650} y={206} /></div> : null}
    {S.on('here') ? <CodeCard x={110} y={cardY} s={s} lines={lines} rows={6 - close} /> : null}
    {/* outlines: drawn on the form on "a pattern", carried to the real match on "Here the value" */}
    {S.on('form') ? formB.map((b, i) => {
      const t = i < 2 ? realB[i] : b;
      const p = i < 2 ? mv : 0;
      const o = (i < 2 ? 1 : genO) * S.ease('form', 10, i * 5) * (i === 0 ? 1 - lift : 1) * (S.on('exh') && i === 1 ? 1 : 1);
      return <Outline key={i} x={lerp(b.x, t.x, p)} y={lerp(b.y, t.y, p)} w={lerp(b.w, t.w, p)} h={lerp(b.h, t.h, p)} o={o * (i < 2 ? 1 : 1)} />;
    }) : null}
    {/* the two arms' plates, tied to their lines */}
    {S.on('none') && noneO > 0 ? <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={`M${g.colX(14)},${g.lineY(2)} C${PX - 80},${g.lineY(2)} ${PX - 80},${NY + 59} ${PX - 6},${NY + 59}`} stroke={rgba(C.gold, 0.5)} strokeWidth={3} fill="none" strokeDasharray="6 8" opacity={noneO} /></svg>
      <Template parts={NONE_P} x={PX} y={NY - 20 * lift} s={s2} o={noneO} />
    </> : null}
    {S.on('somei') ? <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={`M${g.colX(31)},${g.lineY(3 - close)} C${PX - 60},${g.lineY(3 - close)} ${PX - 80},${SY + 59} ${PX - 6},${SY + 59}`} stroke={rgba(C.gold, 0.5)} strokeWidth={3} fill="none" strokeDasharray="6 8" opacity={S.ease('somei', 12)} /></svg>
      <Template parts={SOME_I} x={PX} y={SY} s={s2} o={S.ease('somei', 12)} lit={{0: lit}} />
    </> : null}
    {S.on('binds') && caseO > 0 ? <div style={{position: 'absolute', inset: 0, transform: `translateX(${jig}px)`}}><SomeCase x={cx} y={cy} s={s2} o={caseO} lift={S.f < b0 + 48 ? 1 : 0.2} inner={S.f < b0 + 54} /></div> : null}
    {S.on('binds', 54) ? <Tile x={t5.x} y={t5.y} v="5" s={s2} lift={t5.lift} sx={t5.sx} sy={t5.sy} o={1 - S.lin('leave', 10)} /> : null}
    {S.on('binds', 66) ? <Lab x={PX + gs.w * s2 + 24} y={SY + 40} s={36} mono c={C.gold} o={S.lin('binds', 10, 66) * (1 - S.lin('leave', 10))}>i = 5</Lab> : null}
    <TerminalCard x={PX} y={640} s={28} at="six" lines={[{t: L(PLUS_ONE_OUT)[0], at: 'six', d: 16}, {t: L(PLUS_ONE_OUT)[1], at: 'six', d: 26}]} cmdAt="six" />
    {/* exhaustive: a brace over both arms */}
    {S.on('exh') ? <div style={{opacity: S.ease('exh', 12) * (1 - S.lin('leave', 10))}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={`M1520,${NY} q24,0 24,24 V${(NY + SY + 150) / 2 - 20} q0,20 20,20 q-20,0 -20,20 V${SY + 126} q0,24 -24,24`} fill="none" stroke={C.green} strokeWidth={4} /></svg>
      <Lab x={1584} y={(NY + SY + 150) / 2 - 36} s={30} c={C.green} w={260}>every possible value</Lab>
    </div> : null}
    {S.on('binds', 16) && !S.on('binds', 32) ? <Lab x={PX + 200 + 270} y={NY + 30} s={44} c={C.red} o={S.lin('binds', 4, 16)}>✗</Lab> : null}
    {/* the None tile with nothing to give the socket */}
    {noneTileO > 0 ? <Tile x={nx} y={ny} v="None" s={s2} lift={0.8} o={noneTileO} rot={fallP * 24} /> : null}
    <CompilerMessage text={E0004_NONE} x={110} y={486} s={24} at="msg" d={-6} />
    {S.on('msg') ? <Illus x={110} y={722} t="output trimmed" o={S.lin('msg', 10)} /> : null}
    {/* a catch-all arm */}
    {S.on('last') ? <div style={{position: 'absolute', left: 110, top: 790, display: 'flex', alignItems: 'center', gap: 22, opacity: S.ease('last', 12)}}>
      <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.dim}}>a catch-all arm:</span>
      <Ln x={0} y={0} t={CATCH_ALL[0]} s={32} bg style={{position: 'relative'}} />
      {S.on('under') ? <Ln x={0} y={0} t={CATCH_ALL[1]} s={32} bg style={{position: 'relative', opacity: S.ease('under', 12)}} /> : null}
    </div> : null}
    {S.on('last') ? <Illus x={110} y={862} t="for example" o={S.ease('last', 12)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 Every let has one
const ONE: Part[] = [{name: 'x'}];
const THREE: Part[] = ['(', {name: 'x'}, ', ', {name: 'y'}, ', ', {name: 'z'}, ')'];
export const S0202: React.FC = () => {
  const S = useS();
  const s = 56, CX = 110, CY = 300;
  const g = rustGeom(CX, CY, s);
  const cc = (c: number) => g.colX(c) + g.cw / 2;
  const l0 = L(LET_X5)[0], l1 = L(LET_TUPLE)[0];
  const big = S.on('bigger');
  const n0 = typed([l0], S.f, S.at('x5'), 16)[0], n1 = typed([l1], S.f, S.at('bigger', 4), 30)[0];
  const line = big ? {t: l1, n: n1 < l1.length ? Math.max(n1, 0) : undefined} : {t: l0, n: n0 < l0.length ? n0 : undefined};
  // the one-socket plate under x, then the three-socket plate under (x, y, z)
  const ps = 1.1, g1 = tplGeom(ONE), g3 = tplGeom(THREE), PY = 470;
  const p1x = cc(4) - g1.w * ps / 2, p3x = cc(8) - g3.w * ps / 2 + 8;
  const split = S.ease('bigger', 24, 8);
  const [sx1, sy1] = sockAt(g1, p1x, PY, ps, 0);
  // 5 lifted from the right-hand side into the socket, then -3, 42 and "hi" tried in turn
  const fb = S.at('bind'), fa = S.at('any');
  const t5 = seat(S.f, fb, [cc(8), g.lineY(0) - 8], [sx1, sy1], 18, ps);
  const t5x = S.f < fb ? cc(8) : t5.x, t5y = S.f < fb ? lerp(g.lineY(0), g.lineY(0) - 8, S.ease('bind', 8, -10)) : t5.y;
  const out5 = S.lin('any', 8);
  const tries = ['-3', '42', '"hi"'].map((v, i) => {
    const a = fa + 6 + i * 18;
    const t = seat(S.f, a, [sx1 + 380, sy1 - 40], [sx1, sy1], 10, ps);
    const leave = i < 2 ? cl01((S.f - a - 16) / 8) : S.lin('bigger', 8);
    return {v, t, o: S.f < a ? 0 : 1 - leave, dx: leave * 300, lit: S.f >= a + 10 ? 1 - leave : 0};
  });
  const lit1 = Math.max(S.f >= fb + 18 ? 1 - out5 : 0, ...tries.map(t => t.lit));
  // (1, 2, 3) lifted from the right-hand side, then dropped one by one into x, y, z
  const tiles = ['1', '2', '3'].map((v, i) => {
    const [tx, ty] = sockAt(g3, p3x, PY, ps, i);
    const from: [number, number] = [cc(17 + 3 * i), g.lineY(0) - 8];
    const a = S.at('binds', i * 10);
    const up = S.ease('rhs', 14, 8 + i * 3);
    const t = seat(S.f, a, from, [tx, ty], 16, ps);
    return {v, x: S.f < a ? from[0] : t.x, y: S.f < a ? lerp(g.lineY(0), from[1], up) : t.y, t, on: S.on('rhs', 8 + i * 3), lit: S.f >= a + 16 ? S.ease('binds', 8, i * 10 + 16) : 0};
  });
  const cmp = S.ease('cmp', 12), three = S.ease('three', 12);
  return (<>
    <H at="place">Every let has one</H>
    <RustCard code={LET_FORM} x={1110} y={300} s={34} at="place" />
    {S.on('form') ? <Outline x={rustGeom(1110, 300, 34).colX(4) - 6} y={rustGeom(1110, 300, 34).lineTop(0) + 3} w={7 * 20.4 + 12} h={51 - 6} o={S.ease('form', 10)} /> : null}
    {S.on('place') ? <Illus x={1110} y={412} o={S.lin('place', 10)} /> : null}
    {S.on('x5') ? <CodeCard x={CX} y={CY} s={s} w={945} lines={[line]} o={S.ease('x5', 10)}>
      {/* comparing: both sides outlined, each with its count */}
      {cmp > 0 ? <>
        <div style={{position: 'absolute', left: 32 + 4 * g.cw - 6, top: 25, width: 9 * g.cw + 12, height: g.lh - 6, borderRadius: 10, border: `3px solid ${rgba(C.gold, cmp)}`}} />
        <div style={{position: 'absolute', left: 32 + 16 * g.cw - 6, top: 25, width: 9 * g.cw + 12, height: g.lh - 6, borderRadius: 10, border: `3px solid ${rgba(C.gold, cmp)}`}} />
      </> : null}
    </CodeCard> : null}
    {three > 0 ? <>
      <Lab x={g.colX(4)} w={9 * g.cw} center y={CY - 52} s={30} c={C.gold} o={three}>3 places</Lab>
      <Lab x={g.colX(16)} w={9 * g.cw} center y={CY - 52} s={30} c={C.gold} o={three}>3 values</Lab>
    </> : null}
    {/* the plates */}
    {S.on('x5', 10) && split < 1 ? <div style={{opacity: S.ease('x5', 12, 10) * (1 - split)}}><Template parts={ONE} x={p1x} y={PY} s={ps} lit={{0: lit1}} /></div> : null}
    {split > 0 ? <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${(1 - split) * (1920 - cc(4) - 90)}px 0 ${(1 - split) * (p1x - p3x) + p3x - 2}px)`}}>
      <Template parts={THREE} x={p3x} y={PY} s={ps} o={split} lit={{0: tiles[0].lit, 1: tiles[1].lit, 2: tiles[2].lit}} />
    </div> : null}
    {/* tiles */}
    {S.on('bind', -10) && out5 < 1 ? <Tile x={t5x + out5 * 300} y={t5y} v="5" s={ps} lift={t5.lift} sx={t5.sx} sy={t5.sy} o={1 - out5} /> : null}
    {tries.map((t, i) => t.o > 0 ? <Tile key={i} x={t.t.x + t.dx} y={t.t.y} v={t.v} s={ps} lift={t.t.lift} sx={t.t.sx} sy={t.t.sy} o={t.o} /> : null)}
    {S.on('bind', 18) && !S.on('bigger', 8) ? <Lab x={sx1 - 200} w={400} center y={PY + 228} s={38} mono c={C.gold} o={S.lin('bind', 8, 18) * (1 - S.lin('bigger', 8))}>{S.on('any', 6) ? 'x = anything' : 'x = 5'}</Lab> : null}
    {tiles.map((t, i) => t.on ? <Tile key={i} x={t.x} y={t.y} v={t.v} s={ps} lift={t.t.lift} sx={t.t.sx} sy={t.t.sy} /> : null)}
    {/* the printed line */}
    <TerminalCard x={1110} y={700} s={30} at="vars" cmdAt="vars" lines={[{t: LET_TUPLE_OUT, at: 'vars', d: 18}]} />
    {S.on('vars') ? <Illus x={1110} y={872} t="for example: print line added" o={S.lin('vars', 10)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 Counting places
/** A silhouette: a bracket of n equal cells. */
const Sil: React.FC<{x: number; y: number; n: number; cell: number; h: number; c: string; o?: number; label?: string}> = ({x, y, n, cell, h, c, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: n * cell, height: h, opacity: o, borderRadius: h * 0.35, border: `4px solid ${c}`, background: rgba(c, 0.22), boxShadow: `0 8px 20px rgba(0,0,0,0.45)`}}>
    {Array.from({length: n - 1}, (_, i) => <div key={i} style={{position: 'absolute', left: (i + 1) * cell - 2, top: h * 0.18, width: 4, height: h * 0.64, background: c, borderRadius: 2}} />)}
  </div>
);
export const S0203: React.FC = () => {
  const S = useS();
  const s = 52, CX = 110, CY = 230;
  const g = rustGeom(CX, CY, s);
  const cell = 100, sh = 66, SY = CY + 150;
  const pat = {x: g.colX(4), w: 2 * cell}, val0 = {x: g.colX(13), w: 3 * cell};
  // the value's silhouette slides under the pattern's
  const under = S.ease('agree', 22, 6);
  const vx = lerp(val0.x, pat.x, under), vy = lerp(SY, SY + sh + 22, under);
  // both drop onto the message's underlines
  const MY = 540, ms = 26, mg = msgGeom(CX, MY, ms);
  const drop = S.ease('says', 24, 10);
  const uY = mg.lineTop(4) + 4, uH = mg.lh - 8;
  const pTo = {x: mg.colX(12) - 6, y: uY, w: 6 * mg.cw + 12}, vTo = {x: mg.colX(21) - 6, y: uY, w: 9 * mg.cw + 12};
  const over = under * (1 - drop);
  return (<>
    <H at="if">Counting places</H>
    <RustCard code={LET_TUPLE_WRONG} x={CX} y={CY} s={s} at="if" />
    {over > 0 ? <>
      <div style={{position: 'absolute', left: pat.x + 2 * cell + 6, top: SY - 10, width: 4, height: 2 * sh + 52, background: rgba(C.red, 0.8 * over), borderRadius: 2}} />
      <Lab x={pat.x + 3 * cell + 24} y={SY + sh + 22 + 12} s={30} c={C.blue} o={over * S.ease('try', 10, 20)}>3 elements</Lab>
      <Lab x={pat.x + 2 * cell + 24} y={SY + 12} s={30} c={C.red} o={over * S.ease('try', 10, 46)}>2 names</Lab>
    </> : null}
    <CompilerMessage text={E0308_TUPLE} x={CX} y={MY} s={ms} at="says" />
    {/* silhouettes: traced from the two sides of the let, then dropped onto the message (drawn over it, handing off to its underline boxes) */}
    {drop < 1 ? <>
      <Sil x={lerp(pat.x, pTo.x, drop)} y={lerp(SY, pTo.y, drop)} n={2} cell={lerp(cell, pTo.w / 2, drop)} h={lerp(sh, uH, drop)} c={C.red} o={S.ease('if', 12, 10) * (1 - cl01((drop - 0.75) / 0.25))} />
      <Sil x={lerp(vx, vTo.x, drop)} y={lerp(vy, vTo.y, drop)} n={3} cell={lerp(cell, vTo.w / 3, drop)} h={lerp(sh, uH, drop)} c={C.blue} o={S.ease('if', 12, 16) * (1 - cl01((drop - 0.75) / 0.25))} />
    </> : null}
    {drop > 0 ? <>
      <div style={{position: 'absolute', left: pTo.x, top: pTo.y, width: pTo.w, height: uH, borderRadius: 8, border: `3px solid ${C.red}`, background: rgba(C.red, 0.16), opacity: drop}} />
      <div style={{position: 'absolute', left: vTo.x, top: vTo.y, width: vTo.w, height: uH, borderRadius: 8, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.16), opacity: drop}} />
    </> : null}
    {S.on('expected') ? <div style={{position: 'absolute', left: mg.colX(12) - 6, top: mg.lineTop(6) + 2, width: 59 * mg.cw + 12, height: mg.lh - 4, borderRadius: 8, border: `3px solid ${C.red}`, opacity: S.ease('expected', 10)}} /> : null}
    {/* the fix */}
    {S.on('fix') ? <>
      <Ln x={1080} y={250} t={L(LET_TUPLE)[0]} s={40} bg o={S.ease('fix', 12)} />
      <Lab x={1080} y={330} s={30} c={C.green} o={S.ease('fix', 12, 6)}>one name for each element ✓</Lab>
    </> : null}
  </>);
};
