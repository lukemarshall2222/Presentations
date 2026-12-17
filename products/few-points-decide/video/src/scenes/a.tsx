// Chapters 0 and 1: Cold open; A line between two groups (S0001, S0002, S0101, S0102).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, rnd} from '../kit';
import {Lab, Illus, Grass, Pts, Fence, Shade, Strip, EarTags, FM, px, unitPx, dot, norm, mid, unit, lerp, clamp01, seg, SQ} from '../motifs';
import {G, MATH} from '../palette';
import {V, FIELD, FIELD_Y} from '../values';
import type {Pt} from '../values';

const W = V.field.w, B = V.field.b;
const HALF = 1 / norm(W);                  // half the gap, in data units (1.2256)

// ================================================================ S0001 Hype or hallelujah?
const TILE = {w: 400, h: 250, gap: 34, x0: 0, y0: 150};
TILE.x0 = (1920 - 3 * TILE.w - 2 * TILE.gap) / 2;
const APPS = ['particles', 'faces', 'text', 'engine knock', 'genes', 'marketing'];
// each tile's line enters at the height the previous tile's line left, so the six nearly join into one zigzag
const ENDS = [[0.62, 0.38], [0.38, 0.7], [0.7, 0.45], [0.45, 0.66], [0.66, 0.3], [0.3, 0.58]];
const tilePts = (i: number) => {
  const [a, b] = ENDS[i];
  const out: {x: number; y: number; c: number}[] = [];
  let n1 = 0, n2 = 0;
  for (let k = 0; k < 200 && (n1 < 7 || n2 < 7); k++) {
    const x = 24 + rnd(`t${i}x${k}`) * (TILE.w - 48), y = 22 + rnd(`t${i}y${k}`) * (TILE.h - 64);
    const ly = (a + (b - a) * x / TILE.w) * TILE.h;
    if (Math.abs(y - ly) < 26) continue;
    if (out.some(p => Math.hypot(p.x - x, p.y - y) < 30)) continue;
    const c = y < ly ? 1 : -1;
    if (c > 0 && n1 < 7) { out.push({x, y, c}); n1++; } else if (c < 0 && n2 < 7) { out.push({x, y, c}); n2++; }
  }
  return out;
};
const TILES = APPS.map((_, i) => tilePts(i));
const Tile: React.FC<{i: number}> = ({i}) => {
  const [a, b] = ENDS[i];
  return <svg width={TILE.w} height={TILE.h} style={{position: 'absolute', left: 0, top: 0}}>
    <rect width={TILE.w} height={TILE.h} fill={G.grass} />
    <line x1={0} y1={a * TILE.h} x2={TILE.w} y2={b * TILE.h} stroke={G.fence} strokeWidth={5} />
    {TILES[i].map((p, k) => p.c > 0
      ? <circle key={k} cx={p.x} cy={p.y} r={8} fill={G.circle} stroke={G.circleEdge} strokeWidth={2} />
      : <rect key={k} x={p.x - 8} y={p.y - 8} width={16} height={16} fill={G.square} stroke={G.squareEdge} strokeWidth={2} />)}
  </svg>;
};
export const S0001: React.FC = () => {
  const S = useS();
  const drops = ['t1', 't2', 't3', 't4', 't5', 't5'];
  const close = S.ease('all', 30);
  const sc = lerp(1, 0.86, close), gap = lerp(TILE.gap, 0, close);
  const gw = 3 * TILE.w + 2 * gap, gh = 2 * TILE.h + gap;
  const q = S.ease('q', 18);
  const pulse = S.on('q', 30) ? 1 + 0.25 * Math.sin(Math.PI * clamp01((S.f - S.at('q', 30)) / 14)) : 1;
  return (
    <>
      <div style={{position: 'absolute', left: 960 - gw * sc / 2, top: 120 + (1 - sc) * 60, width: gw, height: gh, transform: `scale(${sc})`, transformOrigin: '0 0'}}>
        {APPS.map((t, i) => {
          const d = i === 5 ? 46 : 0;
          if (!S.on(drops[i], d)) return null;
          const s = S.sp(drops[i], d);
          const r = Math.floor(i / 3), c = i % 3;
          return <div key={i} style={{position: 'absolute', left: c * (TILE.w + gap), top: r * (TILE.h + gap) - (1 - s) * 140, width: TILE.w, height: TILE.h, opacity: Math.min(1, s * 1.5), borderRadius: 14 * (1 - close), overflow: 'hidden', boxShadow: '0 16px 36px rgba(0,0,0,0.45)'}}>
            <Tile i={i} />
            <div style={{position: 'absolute', left: 12, bottom: 10, fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.text, background: rgba(C.bg, 0.72), padding: '3px 12px', borderRadius: 8}}>{t}</div>
          </div>;
        })}
      </div>
      <In at="name" x={0} y={712} w={1920} from="fade" out="q">
        <T s={52} w={800} center>the support vector machine</T>
      </In>
      {S.on('q') ? <div style={{position: 'absolute', left: 0, top: 690, width: 1920, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 120, opacity: q, transform: `translateY(${(1 - q) * 30}px)`}}>
        <span style={{color: '#8e948f'}}>hype</span>
        <span style={{color: C.dim, fontSize: 64, fontWeight: 600, margin: '0 34px'}}>or</span>
        <span style={{color: C.gold}}>hallelujah</span>
        <span style={{display: 'inline-block', color: C.gold, transform: `scale(${pulse})`}}>?</span>
      </div> : null}
    </>
  );
};

// ================================================================ S0002 Three ideas
export const S0002: React.FC = () => {
  const S = useS();
  const g = S.ease('field', 34);
  // the first tile's rectangle, as it sat in the closed-up mosaic, grows into the field
  const sc0 = 0.86, gw = 3 * TILE.w;
  const t0 = {x: 960 - gw * sc0 / 2, y: 120 + (1 - sc0) * 60, w: TILE.w * sc0, h: TILE.h * sc0};
  const x = lerp(t0.x, FM.x, g), y = lerp(t0.y, FM.y, g), w = lerp(t0.w, FM.s, g), h = lerp(t0.h, FM.s, g);
  return (
    <>
      {/* the rest of the mosaic slides away */}
      {g < 1 ? <div style={{position: 'absolute', left: 960 - gw * sc0 / 2 - g * 900, top: t0.y, width: gw, height: 2 * TILE.h, transform: `scale(${sc0})`, transformOrigin: '0 0', opacity: 1 - g}}>
        {[1, 2, 3, 4, 5].map(i => <div key={i} style={{position: 'absolute', left: (i % 3) * TILE.w, top: Math.floor(i / 3) * TILE.h, width: TILE.w, height: TILE.h, overflow: 'hidden'}}><Tile i={i} /></div>)}
      </div> : null}
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', borderRadius: 26 * g}}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - g}}><div style={{transform: `scale(${w / TILE.w}, ${h / TILE.h})`, transformOrigin: '0 0'}}><Tile i={0} /></div></div>
      </div>
      <Svg style={{opacity: g}}>
        <Grass />
        <Pts P={FIELD} Y={FIELD_Y} />
      </Svg>
      <Illus x={FM.x + 16} y={FM.y + 16} o={S.lin('field', 12, 30)} />
      <EarTags inP={[S.sp('m'), S.sp('d'), S.sp('k')]} />
      <In at="field" d={24} x={900} y={300} w={900}>
        <T s={40} w={700}>9 circles, 9 squares</T>
        <T s={32} w={500} c={C.dim} style={{marginTop: 12}}>two groups of points, and a straight line between them</T>
      </In>
      <In at="plan" x={900} y={500} w={900}>
        {['build the method', 'see how far it stretches', 'where it worked', 'then decide'].map((t, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: i ? 18 : 0, opacity: S.lin('plan', 10, i * 22)}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.bg, background: C.brass, borderRadius: 999, width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
            <T s={34} w={600}>{t}</T>
          </div>
        ))}
      </In>
    </>
  );
};

// ================================================================ S0101 A score and its sign
const M0 = mid(V.field.c, V.field.d);       // a point on the widest-gap line, the pivot for turning and sliding
const rot = (v: Pt, deg: number): Pt => { const a = deg * Math.PI / 180; return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)]; };
export const S0101: React.FC = () => {
  const S = useS();
  const turn = S.on('turn') ? Math.sin(Math.PI * S.lin('turn', 56, 6)) * 90 : 0;
  const slide = S.on('slide') ? Math.sin(2 * Math.PI * S.lin('slide', 64, 6)) * 1.3 : 0;
  const w = rot(W, turn);
  const L = norm(w), u: Pt = [w[0] / L, w[1] / L];
  const b = dot(w, M0) + slide * L;           // slide moves the line along w by `slide` data units
  const foot: Pt = [M0[0] + u[0] * slide, M0[1] + u[1] * slide];
  const [fx, fy] = px(FM, foot);
  const al = 1.5 * unitPx(FM);
  const ax = fx + u[0] * al, ay = fy - u[1] * al;
  const shade = S.ease('score', 26);
  const fenceO = S.lin('sign', 12);
  const arrowO = S.lin('turn', 10);
  return (
    <>
      <H at={0}>A score and its sign</H>
      <EarTags />
      <Svg>
        <Grass />
        <Shade w={w} b={b} o={shade} />
        <Fence n={w} c={b} o={fenceO} p0={S.ease('sign', 20)} />
        {arrowO > 0 ? <g opacity={arrowO}>
          <line x1={fx} y1={fy} x2={ax} y2={ay} stroke={G.fence} strokeWidth={6} strokeLinecap="round" />
          <polygon points="0,0 -24,-12 -24,12" fill={G.fence} transform={`translate(${ax + u[0] * 10},${ay - u[1] * 10}) rotate(${Math.atan2(-u[1], u[0]) * 180 / Math.PI})`} />
          <text x={ax + u[0] * 34} y={ay - u[1] * 34 + 12} fill={G.fence} fontFamily={MATH} fontStyle="italic" fontWeight={700} fontSize={40} textAnchor="middle">w</text>
        </g> : null}
        <Pts P={FIELD} Y={FIELD_Y} />
      </Svg>
      <In at="pts" x={900} y={250} w={900}>
        <div style={{display: 'flex', gap: 40, alignItems: 'center'}}>
          <svg width={40} height={40}><circle cx={20} cy={20} r={15} fill={G.circle} stroke={G.circleEdge} strokeWidth={3} /></svg><T s={34} w={700}>label +1</T>
          <svg width={40} height={40}><rect x={5} y={5} width={30} height={30} fill={G.square} stroke={G.squareEdge} strokeWidth={3} /></svg><T s={34} w={700}>label −1</T>
        </div>
      </In>
      <In at="score" x={900} y={360} w={920}>
        <div style={{fontFamily: MATH, fontSize: 62, color: C.text}}>f(<i>x</i>) = sign(<b style={{color: G.fence}}><i>w</i></b>·<i>x</i> − <b style={{color: C.gold}}><i>b</i></b>)</div>
        <div style={{fontFamily: MATH, fontSize: 40, color: C.text, marginTop: 18}}><i>w</i>·<i>x</i> = <i>w</i>₁<i>x</i>₁ + <i>w</i>₂<i>x</i>₂ <span style={{fontFamily: FONT, fontSize: 30, color: C.dim, marginLeft: 16}}>a weighted sum</span></div>
      </In>
      <In at="sign" x={900} y={560} w={920}>
        <T s={32} w={600}><span style={{color: G.warm}}>score &gt; 0</span>: circle &nbsp;·&nbsp; <span style={{color: G.cool}}>score &lt; 0</span>: square</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 10}}>the line: score exactly 0</T>
      </In>
      <In at="turn" x={900} y={700} w={920}><T s={34} w={700}><span style={{color: G.fence, fontFamily: MATH, fontStyle: 'italic'}}>w</span>: which way it faces</T></In>
      <In at="slide" x={900} y={770} w={920}><T s={34} w={700}><span style={{color: C.gold, fontFamily: MATH, fontStyle: 'italic'}}>b</span>: where it sits</T></In>
    </>
  );
};

// ================================================================ S0102 Infinitely many lines
// a second separating line, leaning towards the squares: normal at 130 degrees, placed 30% of the way from the squares
const DN: Pt = unit(130);
const projC = V.field.orange.map(p => dot(DN, p)), projS = V.field.black.map(p => dot(DN, p));
const DC = Math.max(...projS) + 0.3 * (Math.min(...projC) - Math.max(...projS));
const dDash = FIELD.map(p => Math.abs(dot(DN, p) - DC));
const sorted = [...dDash].sort((a, b) => a - b);
const R0 = Math.min((sorted[2] + sorted[3]) / 2, 0.7 * HALF);        // a nudge that lets the dashed line cut exactly three discs
export const S0102: React.FC = () => {
  const S = useS();
  const nd = S.ease('nudge', 22);
  const grow = S.ease('far', 60, 10);
  const fade = S.lin('far', 16, 80);
  const r = lerp(R0, HALF, grow);
  const U = unitPx(FM);
  return (
    <>
      <H at={0}>Infinitely many lines</H>
      <EarTags />
      <Svg>
        <Grass />
        <Strip w={W} b={B} sc={1} o={0.45 * fade} fence={false} />
        {nd > 0 ? FIELD.map((p, i) => {
          const [x, y] = px(FM, p);
          const cut = dDash[i] < r;
          return <circle key={i} cx={x} cy={y} r={r * U * nd} fill={rgba(cut ? C.red : '#ffffff', cut ? 0.3 : 0.14)} stroke={rgba(cut ? C.red : '#ffffff', 0.6)} strokeWidth={2} opacity={1 - fade} />;
        }) : null}
        <Fence n={DN} c={DC} color={S.lin("far", 20) > 0.5 ? "#8f9a92" : G.fence} dash="18 14" w={6} p0={S.ease('two', 20, 10)} o={lerp(1, 0.55, S.lin('far', 20))} />
        <Fence n={W} c={B} p0={S.ease('two', 20)} />
        <Pts P={FIELD} Y={FIELD_Y} />
      </Svg>
      <In at="two" d={10} x={900} y={270} w={900}>
        <T s={36} w={700}>both lines separate the groups</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 8}}>so do infinitely many others</T>
      </In>
      <In at="nudge" x={900} y={430} w={900}>
        <T s={34} w={700}>the same size of nudge for every point</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 8}}><span style={{color: C.red}}>dashed line: cuts 3 discs</span> · solid line: clear of all</T>
      </In>
      <In at="far" d={50} x={900} y={590} w={900}>
        <T s={34} w={700}>furthest from both groups</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 8}}>the discs touch the solid line at a nudge of {HALF.toFixed(2)}</T>
      </In>
    </>
  );
};
void seg; void SQ; void Lab;
