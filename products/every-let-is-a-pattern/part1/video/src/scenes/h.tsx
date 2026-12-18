// "Literals, names, or, and ranges": literals on a broken number line; which y (a focus pull, a pause); when the match ends.
import React, {useMemo} from 'react';
import {EffectComposer, DepthOfField} from '@react-three/postprocessing';
import {tint} from '@remotion/effects/tint';
import {C, FONT, H, useS, rgba} from '../kit';
import {TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {Template, Tile, tplGeom, sockAt, seat, Part} from '../template';
import {lerp, cl01, smooth, mono, CodeCard, L, CL, ARM} from '../world';
import {Stage3D, Settle, useFontsReady, cardTexture, V3, MONO_CSS} from '../gallery';
import {LITERAL, LITERAL_OUT, E0004_I32, SHADOW, SHADOW_ARM, SHADOW_OUT, SHADOW_NONE, SHADOW_NONE_OUT} from '../code';

// ------------------------------------------------------------------ S0401 literals
const LY = 652, TXN = (n: number) => 680 + n * 120, LX0 = 130, LX1 = 1790;
const LIT = (n: number): Part[] => [{lit: String(n)}];
export const S0401: React.FC = () => {
  const S = useS();
  const s = 30, X = 110, Y = 200, g = rustGeom(X, Y, s);
  const A = L(LITERAL);
  const lift = S.ease('without', 14);
  const lines: CL[] = A.map((t, i) => i === 4 ? {t, o: 1 - lift, dx: 50 * lift, dy: -0.4 * lift} : i === 5 ? {t, dy: -lift} : {t});
  const ts = 0.55, tg = tplGeom(LIT(1)), tw = tg.w * ts;
  const sock = (n: number) => ({x: TXN(n) - tw / 2, y: LY - 74 * ts});
  const [s1x, s1y] = sockAt(tg, sock(1).x, sock(1).y, ts, 0);
  const t1 = seat(S.f, S.at('xis', 4), [s1x, LY - 190], [s1x, s1y], 18, ts);
  const band = S.ease('matters', 16);
  const redP = S.ease('without', 16, 8);
  const bandC = redP > 0 ? `rgb(${Math.round(lerp(154, 255, redP))},${Math.round(lerp(163, 107, redP))},${Math.round(lerp(181, 107, redP))})` : C.slate;
  const typed = (t: string, k: string) => t.slice(0, Math.floor(t.length * S.lin(k, 22)));
  const minL = '`i32::MIN..=0_i32`'.slice(1, -1), maxL = '`4_i32..=i32::MAX`'.slice(1, -1);
  return (<>
    <H at="inside">Literals</H>
    <CodeCard x={X} y={Y} s={s} lines={lines} rows={6 - lift} o={S.ease('lit', 12)}>
      {[1, 2, 3].map((n, i) => S.on('ott', i * 6) ? <div key={n} style={{position: 'absolute', left: 32 + 4 * s * 0.6 - 6, top: 22 + n * s * 1.5 + 3, width: s * 0.6 + 12, height: s * 1.5 - 6, borderRadius: 6, border: `2.5px solid ${ARM[i]}`, background: rgba(ARM[i], 0.14), opacity: S.ease('ott', 10, i * 6)}} /> : null)}
      {S.on('matters') ? <div style={{position: 'absolute', left: 10, top: 22 + 4 * s * 1.5, width: 30 * s * 0.6 + 40, height: s * 1.5, borderRadius: 6, borderLeft: `5px solid ${C.slate}`, background: rgba(C.slate, 0.16), opacity: S.ease('matters', 10) * (1 - lift)}} /> : null}
    </CodeCard>
    <TerminalCard x={800} y={210} s={28} w={320} at="xis" d={-10} lines={[{t: LITERAL_OUT, at: 'xis', d: 26}]} />
    {/* the number line, broken at both ends */}
    {S.on('lit') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('lit', 14, 8)}}>
      {[[LX0, 400], [440, 1420], [1460, LX1]].map(([a, b], i) => <path key={i} d={`M${a},${LY} H${b}`} stroke={C.dim} strokeWidth={4} strokeLinecap="round" />)}
      {[[400, 440], [1420, 1460]].map(([a, b], i) => <path key={'z' + i} d={`M${a},${LY} l8,-14 l12,28 l12,-28 l8,14`} fill="none" stroke={C.dim} strokeWidth={3} strokeLinejoin="round" transform={`translate(${(b - a - 40) / 2},0)`} />)}
      {/* the _ arm's cover, then the values left out */}
      {band > 0 ? [[LX0, TXN(0) + 60], [TXN(4) - 60, LX1]].map(([a, b], i) => <rect key={'b' + i} x={a} y={LY - 9} width={(b - a) * band} height={18} rx={9} fill={bandC} opacity={0.75} />) : null}
      {[-1, 0, 1, 2, 3, 4, 5].map(n => <g key={n}><path d={`M${TXN(n)},${LY - 12} V${LY + 12}`} stroke={C.text} strokeWidth={3} /><text x={TXN(n)} y={LY + 52} textAnchor="middle" fontFamily={mono} fontSize={28} fill={C.text} opacity={n >= 1 && n <= 3 ? 1 - S.ease('ott', 10, (n - 1) * 6) : 1}>{n < 0 ? '−1' : n}</text></g>)}
      <text x={LX0 + 10} y={LY + 52} fontFamily={mono} fontSize={28} fill={C.dim}>i32::MIN</text>
      <text x={LX1 - 10} y={LY + 52} textAnchor="end" fontFamily={mono} fontSize={28} fill={C.dim}>i32::MAX</text>
    </svg> : null}
    {[1, 2, 3].map((n, i) => S.on('ott', i * 6) ? <Template key={n} parts={LIT(n)} x={sock(n).x} y={sock(n).y} s={ts} tint={ARM[i]} glow={{0: 0.7}} glowColor={ARM[i]} o={S.ease('ott', 12, i * 6)} /> : null)}
    {S.on('xis', 4) ? <Tile x={t1.x} y={t1.y} v="1" s={ts} lift={t1.lift} sx={t1.sx} sy={t1.sy} o={S.lin('xis', 6, 4)} /> : null}
    {S.on('four') ? <Lab x={LX0} w={LX1 - LX0} center y={LY + 82} s={28} c={C.text} o={S.ease('four', 12) * (1 - S.lin('without', 10))}>4,294,967,293 other values: the <span style={{fontFamily: mono}}>_</span> arm takes them all</Lab> : null}
    {/* the message's own words over the red stretches */}
    {S.on('min') ? <Lab x={LX0} w={TXN(0) + 60 - LX0} center y={LY - 108} s={30} mono c={C.red} o={S.lin('min', 6)}>{typed(minL, 'min')}</Lab> : null}
    {S.on('max') ? <Lab x={TXN(4) - 60} w={LX1 - TXN(4) + 60} center y={LY - 108} s={30} mono c={C.red} o={S.lin('max', 6)}>{typed(maxL, 'max')}</Lab> : null}
    <CompilerMessage text={E0004_I32} x={110} y={782} s={22} at="without" d={10} />
    {S.on('without', 10) ? <Illus x={110 + 94 * 13.2 + 72 + 18} y={792} t="output trimmed" o={S.lin('without', 10, 20)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 which y? (T07 focus pull, a pause)
const VX = 110, VY = 190, VW = 1700, VH = 800, CAM: V3 = [0, 0, 10], FOV = 40;
const T20 = Math.tan((FOV / 2) * Math.PI / 180);
const pxu = (z: number) => VH / (2 * (CAM[2] - z) * T20);
/** A card placed by its on-screen rectangle at depth z: its world centre and size. */
const place = (r: {x: number; y: number; w: number; h: number}, z: number) => {
  const k = pxu(z), cx = r.x - VX + r.w / 2 - VW / 2, cy = r.y - VY + r.h / 2 - VH / 2;
  return {pos: [cx / k, -cy / k, z] as V3, size: [r.w / k, r.h / k] as [number, number]};
};
const FR = {x: 150, y: 206, w: 860, h: 490}, NR = {x: 810, y: 752, w: 940, h: 128};
const FFS = 28, FPAD = 28, FTOP = 30, NFS = 36, NPAD = 30, NTOP = 37;
const ZF = -10, ZN = 5, FOCUS_RANGE = 12;
const far = place(FR, ZF), near = place(NR, ZN);
const fcol = (c: number) => FR.x + FPAD + c * FFS * 0.6, frow = (i: number) => FR.y + FTOP + (i + 0.5) * FFS * 1.5;
/** The middle of a card's distances from the camera (corners and centre). */
const midDist = (r: typeof FR, z: number) => { const p = place(r, z); const ds: number[] = []; for (const sx of [-1, 0, 1]) for (const sy of [-1, 0, 1]) ds.push(Math.hypot(p.pos[0] + sx * p.size[0] / 2, p.pos[1] + sy * p.size[1] / 2, p.pos[2] - CAM[2])); return (Math.min(...ds) + Math.max(...ds)) / 2; };
const DN = midDist(NR, ZN), DF = midDist(FR, ZF);
const ncol = (c: number) => NR.x + NPAD + c * NFS * 0.6, nrowY = NR.y + NTOP + NFS * 0.75;
export const S0402: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const ready = useFontsReady();
  const prog = L(SHADOW);
  const tex = useMemo(() => ready ? {
    far: cardTexture(prog, {w: FR.w * 2, h: FR.h * 2, size: FFS * 2, pad: FPAD * 2, padTop: FTOP * 2}),
    near: cardTexture([SHADOW_ARM], {w: NR.w * 2, h: NR.h * 2, size: NFS * 2, pad: NPAD * 2, padTop: NTOP * 2}),
    nearFilled: cardTexture([SHADOW_ARM.replace('{y}', '   ')], {w: NR.w * 2, h: NR.h * 2, size: NFS * 2, pad: NPAD * 2, padTop: NTOP * 2, draw: (g) => {
      const x = (NPAD + 34 * NFS * 0.6) * 2, y = (NTOP + NFS * 0.75) * 2, w = 3 * NFS * 0.6 * 2;
      g.fillStyle = 'rgba(255,191,94,0.22)'; g.strokeStyle = '#ffbf5e'; g.lineWidth = 5; g.beginPath(); g.roundRect(x - 6, y - NFS * 0.75 * 2 + 10, w + 12, NFS * 1.5 * 2 - 20, 12); g.fill(); g.stroke();
      g.fillStyle = '#ffbf5e'; g.font = `700 ${NFS * 2}px ${MONO_CSS}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('5', x + w / 2, y);
    }}),
  } : null, [ready]);
  // focus: both sharp until "Matched"; then the near card; then back to the far one
  const m0 = S.at('matched'), d0 = S.at('doesnt');
  const bokeh = 6 * S.ease('matched', 20);
  const toFar = S.ease('doesnt', 26);
  // the focus is a distance from the camera (DepthOfField measures straight-line distance): each card's middle distance
  const fd = lerp(DN, DF, S.f < d0 ? 0 : toFar);
  const tgt: V3 = [0, 0, CAM[2] - fd];
  const farO = S.ease('here', 16), nearO = S.ease('arms', 16, 30), filled = S.ease('matched', 12, 40);
  // the 5 from Some(5) goes to sit under the arm's y
  const five = seat(S.f, m0 + 14, [fcol(13.5), frow(0)], [ncol(5.5), NR.y + NR.h + 36], 26, 0.6);
  const preO = (k: string, d = 0) => S.ease(k, 10, d) * (1 - S.lin('q', 8, -10));
  const box = (i: number, c0: number, c1: number, c: string, o: number, key: string) => o <= 0 ? null : <div key={key} style={{position: 'absolute', left: fcol(c0) - 4, top: frow(i) - FFS * 0.75 + 2, width: (c1 - c0) * FFS * 0.6 + 8, height: FFS * 1.5 - 4, borderRadius: 6, border: `2px solid ${c}`, background: rgba(c, 0.12), opacity: o}} />;
  const stmt = [{k: 'name', t: 'A name in a pattern is a variable'}, {k: 'any', t: 'and it matches anything'}, {k: 'new', t: 'inside a match: a new variable, in a new scope'}, {k: 'shadow', t: 'it can shadow a variable of the same name outside'}];
  return (<>
    <H at="name">Which y?</H>
    {/* the viewfinder: two cards of one program at two depths (illustration) */}
    <div style={{position: 'absolute', left: VX, top: VY, width: VW, height: VH, borderRadius: 22, overflow: 'hidden', border: `2px solid ${C.line}`, opacity: S.ease('here', 14, -6)}}>
      {tex ? <Stage3D w={VW} h={VH} p={CAM} fov={FOV}>
        <color attach="background" args={['#121419']} />
        <mesh position={far.pos}><planeGeometry args={far.size} /><meshBasicMaterial map={tex.far} toneMapped={false} transparent opacity={farO} /></mesh>
        <mesh position={near.pos}><planeGeometry args={near.size} /><meshBasicMaterial map={tex.near} toneMapped={false} transparent opacity={nearO * (1 - filled)} /></mesh>
        <mesh position={[near.pos[0], near.pos[1], near.pos[2] + 0.001]}><planeGeometry args={near.size} /><meshBasicMaterial map={tex.nearFilled} toneMapped={false} transparent opacity={nearO * filled} /></mesh>
        <EffectComposer><DepthOfField target={tgt} focusRange={FOCUS_RANGE} bokehScale={bokeh} /></EffectComposer>
        <Settle f={S.f} />
      </Stage3D> : null}
    </div>
    {S.on('here', -6) ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('here', 14, -6) * 0.8}}>
      {[[VX + 18, VY + 18, 1, 1], [VX + VW - 18, VY + 18, -1, 1], [VX + 18, VY + VH - 18, 1, -1], [VX + VW - 18, VY + VH - 18, -1, -1]].map(([x, y, sx, sy], i) => <path key={i} d={`M${x},${y + 30 * sy} V${y} H${x + 30 * sx}`} fill="none" stroke={C.dim} strokeWidth={3} />)}
    </svg> : null}
    {S.on('here') ? <Illus x={VX + 60} y={VY + VH - 58} o={S.lin('here', 10) * dim} /> : null}
    {/* before the program: what a name in a pattern is */}
    {stmt.map((m, i) => S.on(m.k) && !S.on('here', 8) ? <Lab key={m.k} x={150} y={250 + i * 70} s={38} c={i === 0 ? C.text : C.dim} o={S.ease(m.k, 12) * (1 - S.lin('here', 8))}>{m.t}</Lab> : null)}
    {/* reading the program (gone before the question) */}
    {box(0, 0, 16, C.gold, preO('here', 6), 'x')}
    {box(1, 0, 11, C.gold, preO('here', 16), 'y')}
    {[4, 5, 6].map((i, k) => box(i, 4, i === 6 ? 5 : i === 4 ? 12 : 11, [C.gold, C.violet, C.teal][k], preO('arms', 8 + k * 10), 'a' + i))}
    {box(9, 0, 47, C.blue, preO('after'), 'p')}
    <Question at="q" x={1060} y={470} w={730}>What does it print?</Question>
    {/* the answer */}
    {S.on('matched', 14) ? <Tile x={five.x} y={five.y} v="5" s={0.6} lift={five.lift} sx={five.sx} sy={five.sy} /> : null}
    <TerminalCard x={1060} y={210} s={28} w={680} at="matched" d={-4} lines={[{t: L(SHADOW_OUT)[0], at: 'matched', d: 30}, {t: L(SHADOW_OUT)[1], at: 'end', d: 4}]} />
    {S.on('makes') ? <Lab x={ncol(5.5) + 50} y={NR.y + NR.h + 18} s={28} c={C.gold} o={S.ease('makes', 12)}>a new y, bound to 5</Lab> : null}
    {S.on('doesnt', 26) ? box(1, 4, 5, C.teal, S.ease('doesnt', 10, 26), 'oy') : null}
    {S.on('never') ? <>
      <div style={{position: 'absolute', left: fcol(8) - 6, top: frow(1) - 22, width: 2 * FFS * 0.6 + 12, height: 44, borderRadius: 10, border: `3px solid ${C.teal}`, boxShadow: `0 0 ${16 * Math.sin(Math.PI * cl01((S.f - S.at('never')) / 20))}px ${rgba(C.teal, 0.9)}`, opacity: S.ease('never', 8)}} />
      <Lab x={FR.x} y={FR.y + FR.h + 20} s={28} c={C.teal} o={S.ease('never', 12)}>the outer y: still 10, never touched</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 when the match ends
export const S0403: React.FC = () => {
  const S = useS();
  const X = 110, Y = 200, s = 32, g = rustGeom(X, Y, s), cwd = s * 0.6, lh = s * 1.5;
  const A = L(SHADOW), B = L(SHADOW_NONE);
  const sw = S.ease('had', 12, 8);
  const W = 47 * cwd + 72, Hc = 44 + 10 * lh;
  const lines: CL[] = A.map((t, i) => ({t: i === 0 ? (sw < 0.5 ? A[0] : B[0]) : t, o: i === 0 ? Math.abs(1 - 2 * sw) : 1}));
  // the violet scope over the match block (lines 3 to 7), draining top to bottom when the match ends
  const bx = X, by = Y + 22 + 3 * lh - 4, bw = W, bh = 5 * lh + 8;
  const drain = S.ease('ends', 40);
  const tintIn = S.ease('had', 16);
  // None passes Some(50) and Some(y), and seats in _
  const h0 = S.at('had', 24), u0 = S.at('under');
  const rowsAt = [0, 4, 5];
  const step = (S.f - h0) / 18;
  const tr = S.f < u0 ? lerp(rowsAt[Math.min(2, Math.floor(cl01(step / 3) * 3))], rowsAt[Math.min(2, Math.floor(cl01(step / 3) * 3) + 1)] ?? 5, smooth(step % 1)) : lerp(5, 6, smooth((S.f - u0) / 14));
  const tileX = X + W + 50, tileY = g.lineY(Math.min(6, Math.max(0, S.f < h0 ? 0 : step < 1 ? lerp(0, 4, smooth(step)) : step < 2.4 ? lerp(4, 5, smooth((step - 1.4) / 1)) : 5)));
  const tY = S.f >= u0 ? lerp(g.lineY(5), g.lineY(6), smooth((S.f - u0) / 14)) : tileY;
  void tr;
  const cross = (row: number, at: number) => S.f >= at ? <div key={row} style={{position: 'absolute', left: tileX + 54, top: g.lineY(row) - 20, fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.red, opacity: cl01((S.f - at) / 6) * (1 - S.lin('def', 10, 20))}}>✗</div> : null;
  const yFade = S.f >= S.at('ends') ? cl01((drain - 0.45) / 0.2) : 0;
  const reach = S.ease('outer', 18);
  const p0 = [g.colX(46), g.lineY(6)], p1 = [g.colX(26.5), g.lineY(0)];
  const arcLen = 900;
  return (<>
    <H at="had">When the match ends</H>
    <CodeCard x={X} y={Y} s={s} w={W} lines={lines}>
      {/* the arm's y goes with its scope */}
      {yFade > 0 ? [[5, 9], [5, 39]].map(([r, c], k) => <div key={k} style={{position: 'absolute', left: 32 + c * cwd - 1, top: 22 + r * lh + 4, width: cwd + 2, height: lh - 8, background: '#1b1e25', opacity: yFade * 0.8}} />) : null}
      {S.on('ends', 40) ? <div style={{position: 'absolute', left: 10, top: 22 + 9 * lh, width: W - 20, height: lh, borderRadius: 6, borderLeft: `5px solid ${C.blue}`, background: rgba(C.blue, 0.16), opacity: S.ease('ends', 10, 40)}} /> : null}
    </CodeCard>
    {/* the tinted copy of the block: only the match's lines */}
    {drain < 1 ? <Fx x={bx} y={by} w={bw} h={bh} style={{clipPath: `inset(${Math.round(bh * drain)}px 0 0 0)`}} effects={[tint({color: C.violet, amount: 0.55 * tintIn})]}>
      <div style={{position: 'absolute', left: 0, top: -(by - Y), width: W, height: Hc}}>
        <CodeCard x={0} y={0} s={s} w={W} lines={lines} />
      </div>
    </Fx> : null}
    {S.on('had', 8) ? <Illus x={X + W + 20} y={g.lineTop(0) + 6} t="for example" o={S.lin('had', 10, 14)} /> : null}
    {tintIn > 0 && drain < 1 ? <Lab x={X + W + 20} y={by + 6} s={26} c={C.violet} o={tintIn * (1 - drain)}>the match's scope</Lab> : null}
    {/* None, tried against each arm */}
    {S.on('had', 24) && !S.on('def', 30) ? <Tile x={tileX} y={tY} v="None" s={0.6} o={S.lin('had', 8, 24) * (1 - S.lin('def', 10, 20))} /> : null}
    {cross(4, h0 + 18)}{cross(5, h0 + 44)}
    {S.on('under', 14) ? <div style={{position: 'absolute', left: tileX + 54, top: g.lineY(6) - 20, fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.green, opacity: S.lin('under', 6, 14) * (1 - S.lin('def', 10, 20))}}>✓</div> : null}
    {/* the x it prints is the outer one */}
    {reach > 0 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - S.lin('ends', 10)}}>
      <path d={`M${p0[0]},${p0[1]} C${X + W + 20},${p0[1]} ${X + W + 20},${p1[1]} ${p1[0] + 8},${p1[1]}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray={`${arcLen} ${arcLen}`} strokeDashoffset={arcLen * (1 - reach)} />
      {reach >= 1 ? <rect x={g.colX(4) - 4} y={g.lineTop(0) + 3} width={cwd + 8} height={lh - 6} rx={6} fill="none" stroke={C.gold} strokeWidth={3} /> : null}
    </svg> : null}
    <TerminalCard x={1150} y={590} s={28} w={690} at="def" d={-14} lines={[{t: L(SHADOW_NONE_OUT)[0], at: 'def', d: 6}, {t: L(SHADOW_NONE_OUT)[1], at: 'ends', d: 44}]} />
    {/* a pattern can't compare with the outer y */}
    {S.on('cant') ? <>
      {[[5, 9], [1, 4]].map(([r, c], k) => <div key={k} style={{position: 'absolute', left: g.colX(c) - 5, top: g.lineTop(r) + 3, width: cwd + 10, height: lh - 6, borderRadius: 6, border: `2.5px dashed ${C.red}`, opacity: S.ease('cant', 10, k * 8)}} />)}
      <Lab x={g.colX(14)} y={g.lineTop(2) + 6} s={28} c={C.red} o={S.ease('cant', 10, 16)}>✗ not the same y</Lab>
    </> : null}
    {S.on('rule') ? <div style={{position: 'absolute', left: 110, top: 800, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text, opacity: S.ease('rule', 14), transform: `translateY(${(1 - S.ease('rule', 16)) * 20}px)`}}>
      A name in a pattern always makes a <span style={{color: C.gold}}>new</span> variable.
    </div> : null}
  </>);
};
