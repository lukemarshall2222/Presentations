// Chapter 3: Problem 2, a kernel takes a vote (P2-Q … P2-W4).
import React from 'react';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {C, FONT, MONO, rgba, useS, Ring, interpolate, CL} from '../kit';
import {Fx, Illus} from '../fx';
import {QCard, QStrip, Answer, Banner, Work, Lab, Ballot, BCard, XOR, Sq, Tri, ez, lin, win, clamp01, lerp} from '../motifs';

const CARD = {x: 100, y: 130, w: 1500, h: 860};
const STRIP2 = 'XOR with the kernel K(u, v) = (u·v)²: what is the classifier’s value at (0, 2)?';
const txt = (x: number, y: number, t: string, c: string, s = 28, o = 1, anchor: 'start' | 'middle' | 'end' = 'start', w = 700) =>
  o <= 0 ? null : <text x={x} y={y} fill={c} fontFamily={MONO} fontSize={s} fontWeight={w} textAnchor={anchor} opacity={o}>{t}</text>;
const Svg: React.FC<{w?: number; h?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({w = 1920, h = 1080, children, style}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);

// ================================================================ S0301 P2-Q: XOR and a new point
export const S0301: React.FC = () => {
  const S = useS();
  // the XOR square, in card coordinates
  const u = 170, ox = 1010, oy = 720;
  const gx = (v: number) => ox + v * u, gy = (v: number) => oy - v * u;
  const red = S.on('p00') ? S.sp('p00', 0, {damping: 11, stiffness: 170}) : 0;
  const blue = S.on('p10') ? S.sp('p10', 0, {damping: 11, stiffness: 170}) : 0;
  // a gold line pivots once across the square; at every angle some mark is on the wrong side
  const piv = S.on('noline') ? S.lin('noline', 70, 6) : 0;
  const lineO = S.on('noline') ? Math.min(S.lin('noline', 8), 1 - S.lin('noline', 12, 80)) : 0;
  const th = (15 + 150 * piv) * Math.PI / 180;
  const n = [-Math.sin(th), Math.cos(th)];
  const pts = XOR.map(b => ({x: b.xy[0], y: b.xy[1], r: b.r}));
  const side = (q: {x: number; y: number}) => Math.sign(n[0] * (q.x - 0.5) + n[1] * (q.y - 0.5));
  const err = (o: number) => pts.filter(q => side(q) !== o * q.r);
  const e1 = err(1), e2 = err(-1);
  const wrong = new Set((e1.length <= e2.length ? e1 : e2).map(q => q.x + ',' + q.y));
  const flash = 0.5 + 0.5 * Math.sin(S.f * 0.9);
  const nw = S.on('new') ? S.sp('new') : 0;
  const L = 1.25;
  return (
    <>
      <QCard k={2} {...CARD} tx={50} tw={800} ty={430} s={30} paras={[
        {at: 'kernel', runs: ['A support vector machine is fitted to XOR with the kernel ', {t: 'K(x₁, x₂) = (x₁ᵀx₂)²', mono: true, c: C.teal}, '.']},
        {at: 'alphas', runs: ["It must fit the training data in the table, and its solution is the α's and b given. At the support vectors its value is −1 or +1."]},
        {at: 'what', runs: ['What is its value at ', {t: 'x = (0, 2)', mono: true, b: true}, '?']},
        {at: 'hint', c: C.dim, runs: ['Hint: compute the kernel of x with each training point.']},
      ]}>
        <div style={{position: 'absolute', left: 50, top: 100, width: 760}}>
          <div style={{display: 'flex', fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, padding: '0 18px 6px'}}>
            <span style={{width: 240}}>point</span><span style={{width: 200}}>class</span><span>α</span>
          </div>
          {XOR.map((b, k) => {
            const on = b.r < 0 ? red > 0.3 : blue > 0.3;
            const c = b.r > 0 ? C.blue : C.red;
            return (
              <div key={k} style={{display: 'flex', alignItems: 'center', height: 50, marginBottom: 4, padding: '0 18px', borderRadius: 10, fontFamily: MONO, fontSize: 32, fontWeight: 600, color: C.text,
                background: on ? rgba(c, 0.14) : rgba(C.panel, 0.6), border: `2px solid ${on ? rgba(c, 0.7) : rgba(C.line, 0.8)}`}}>
                <span style={{width: 240}}>{b.pt}</span><span style={{width: 200, color: c}}>{b.r > 0 ? '+1' : '−1'}</span><span style={{color: C.violet}}>{b.a}</span>
              </div>
            );
          })}
          <div style={{marginTop: 8, padding: '0 18px', fontFamily: MONO, fontSize: 32, fontWeight: 600, color: C.text}}>b = −1</div>
        </div>
        <Svg w={CARD.w} h={CARD.h}>
          {/* axes and the unit square */}
          <line x1={gx(-0.35)} y1={gy(0)} x2={gx(1.6)} y2={gy(0)} stroke={C.dim} strokeWidth={2.5} />
          <line x1={gx(0)} y1={gy(-0.35)} x2={gx(0)} y2={gy(2.45)} stroke={C.dim} strokeWidth={2.5} />
          <rect x={gx(0)} y={gy(1)} width={u} height={u} fill="none" stroke={rgba(C.slate, 0.4)} strokeWidth={2} strokeDasharray="6 7" />
          {[0, 1].map(v => <g key={v}>{txt(gx(v) + 26, gy(0) + 44, String(v), C.dim, 24, 1, 'middle', 500)}</g>)}
          {[1, 2].map(v => <g key={v}>{txt(gx(0) - 40, gy(v) + 8, String(v), C.dim, 24, 1, 'end', 500)}</g>)}
          {txt(gx(1.6) + 14, gy(0) + 8, 'x₁', C.dim, 26)}
          {txt(gx(0), gy(2.45) - 14, 'x₂', C.dim, 26, 1, 'middle')}
          {lineO > 0 ? <line x1={gx(0.5 - L * Math.cos(th))} y1={gy(0.5 - L * Math.sin(th))} x2={gx(0.5 + L * Math.cos(th))} y2={gy(0.5 + L * Math.sin(th))} stroke={C.gold} strokeWidth={5} strokeLinecap="round" opacity={lineO} /> : null}
          {pts.map((q, i) => {
            const isRed = q.r < 0;
            const sc = isRed ? red : blue;
            const bad = lineO > 0.3 && wrong.has(q.x + ',' + q.y);
            return (
              <g key={i}>
                {bad ? <circle cx={gx(q.x)} cy={gy(q.y)} r={34} fill={rgba(C.gold, 0.2 * flash)} stroke={rgba(C.gold, 0.9 * flash)} strokeWidth={4} /> : null}
                {isRed ? <Tri x={gx(q.x)} y={gy(q.y)} r={24} sc={sc} /> : <Sq x={gx(q.x)} y={gy(q.y)} r={20} sc={sc} />}
              </g>
            );
          })}
          {nw > 0 ? <g opacity={clamp01(nw * 1.5)}>
            <circle cx={gx(0)} cy={gy(2)} r={20 * nw} fill="none" stroke={C.slate} strokeWidth={4} />
            {txt(gx(0) + 34, gy(2) + 11, '?', C.slate, 36)}
            {txt(gx(0) + 34, gy(2) + 54, '(0, 2)', C.dim, 26, 1, 'start', 600)}
          </g> : null}
        </Svg>
      </QCard>
      <Ring x={1760} y={190} />
    </>
  );
};

// ---------------------------------------------------------------- the row of ballot cards
const BW = 250, BG = 34;
const bx = (i: number, x0 = 330) => x0 + i * (BW + BG);
// S0302 shows the cards at full size: wider cards on their own spacing
const BW2 = 290, bx2 = (i: number) => 257 + i * (BW2 + 24);
// S0303–S0305 show them at 0.72: wider cards (and larger labels) so the labels stay ≥ 24 px on screen
const SW = 340, SLS = 34, SC = 0.72;

// ================================================================ S0302 P2-W1: four voters
export const S0302: React.FC = () => {
  const S = useS();
  const step = [0, 1, 2, 3].map(i => (S.on('vote', i * 5) ? S.sp('vote', i * 5, {damping: 13, stiffness: 140}) : 0));
  const showA = [0, 1, 2, 3].map(i => ez(S, 'alpha', 12, i * 4));
  const showR = [0, 1, 2, 3].map(i => ez(S, 'cls', 12, i * 4));
  const bc = S.on('addb') ? S.sp('addb') : 0;
  const pulse = S.on('four') ? 0.5 + 0.5 * Math.sin(S.lin('four', 40) * Math.PI * 4) * (1 - S.lin('four', 40, 20)) : 0;
  return (
    <>
      <QStrip k={2} text={STRIP2} shrink from={CARD} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.text, opacity: lin(S, 0, 14, 16)}}>
        g(x) = Σ <span style={{color: C.violet}}>αₖ</span> · <span style={{color: C.blue}}>r</span><span style={{color: C.red}}>ₖ</span> · <span style={{color: C.teal}}>K(xₖ, x)</span> + b
      </div>
      {[0, 1, 2, 3].map(i => (
        <div key={i} style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - step[i]) * 80}px) scale(${0.85 + 0.15 * step[i]})`, transformOrigin: `${bx2(i) + BW2 / 2}px 500px`, opacity: clamp01(step[i] * 1.6)}}>
          <Ballot x={bx2(i)} y={340} w={BW2} i={i} showA={showA[i]} showR={showR[i]} pulseK={pulse} />
        </div>
      ))}
      {bc > 0 ? <BCard x={bx2(4)} y={340} p={bc} o={clamp01(bc * 1.6)} /> : null}
      <Illus x={bx2(0)} y={290} at="vote" t="ballot cards: illustration" />
      <Work x={330} y={720} dy={66} s={30} w={1400} lines={[
        {at: 'vote', d: 10, t: 'each training point votes', c: C.text},
        {at: 'alpha', t: 'αₖ: its weight', c: C.violet, r: 'how much its vote counts'},
        {at: 'cls', t: 'rₖ: its side, +1 or −1', c: C.blue, r: 'which way it votes'},
        {at: 'addb', t: 'add b; the sign of the total is the answer'},
        {at: 'four', t: 'K(xₖ, x): how similar it is to x', c: C.teal},
      ]} />
    </>
  );
};

// ================================================================ S0303 P2-W2: square the similarities
const TB = {x: 150, y: 520, cw: [250, 600, 250], rh: 88};
export const S0303: React.FC = () => {
  const S = useS();
  const rows = ['r1', 'r2', 'r3', 'r4'];
  const rowP = rows.map(k => ez(S, k, 14));
  const fillK = [0, 1, 2, 3].map(i => ez(S, 'fill', 14, i * 4));
  // the lens: barrelDistortion over the dot-product column, from "and squared" to just after row 4
  const l0 = S.at('sq'), l1 = S.at('r4', 50);
  const inLens = S.f >= l0 && S.f < l1;
  const amt = inLens ? Math.round(1000 * 0.55 * Math.min(clamp01((S.f - l0) / 14), clamp01((l1 - S.f) / 16))) / 1000 : 0;
  // K values: 0s at "squared", row 3's 2 swells into 4 there, row 4's at its own row
  const kShow = [ez(S, 'sq', 12, 6), ez(S, 'sq', 12, 6), ez(S, 'sq', 22, 4), ez(S, 'r4', 22, 30)];
  const swell = (i: number) => (i < 2 ? 1 : 1 + 0.7 * Math.sin(kShow[i] * Math.PI));
  const colX = [TB.x, TB.x + TB.cw[0], TB.x + TB.cw[0] + TB.cw[1]];
  const ry = (i: number) => TB.y + 64 + i * TB.rh;
  const dotT = ['0·0 + 0·2 = 0', '1·0 + 0·2 = 0', '0·0 + 1·2 = 2', '1·0 + 1·2 = 2'];
  // the zipper (Toolkit A callback) for the current row
  const cur = rows.reduce((a, k, i) => (S.on(k) ? i : a), -1);
  const zp = cur >= 0 ? ez(S, rows[cur], 26) : 0;
  const zm = cur >= 0 ? ez(S, rows[cur], 14, 28) : 0;
  const zx = 1430, zy = 560;
  const tp = cur >= 0 ? XOR[cur].xy : [0, 0];
  const zcell = (x: number, y: number, v: string | number, c: string, o = 1) => (
    <div style={{position: 'absolute', left: x, top: y, width: 70, height: 58, borderRadius: 10, border: `2.5px solid ${c}`, background: rgba(c, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, opacity: o}}>{v}</div>
  );
  return (
    <>
      <QStrip k={2} text={STRIP2} />
      {[0, 1, 2, 3].map(i => (
        <div key={i} style={{position: 'absolute', left: 0, top: 0, transform: `scale(${SC})`, transformOrigin: `${bx(i)}px 196px`}}>
          <Ballot x={bx(i)} y={200} w={SW} ls={SLS} i={i} showA={1} showR={1} showK={fillK[i]} />
        </div>
      ))}
      <div style={{position: 'absolute', left: 0, top: 0, transform: `scale(${SC})`, transformOrigin: `${bx(4)}px 196px`}}><BCard x={bx(4)} y={200} w={190} fs={40} /></div>
      {/* the table */}
      <div style={{position: 'absolute', left: TB.x, top: TB.y, display: 'flex', fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim}}>
        <span style={{width: TB.cw[0]}}>point</span><span style={{width: TB.cw[1]}}>dot product with (0, 2)</span><span style={{width: TB.cw[2], color: C.teal}}>squared = K</span>
      </div>
      {[0, 1, 2, 3].map(i => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: TB.x - 16, top: ry(i) - 8, width: TB.cw[0] + TB.cw[1] + TB.cw[2], height: TB.rh - 12, borderRadius: 12, background: rgba(C.panel2, 0.7), border: `2px solid ${rgba(C.line, 0.7)}`}} />
          <div style={{position: 'absolute', left: colX[0], top: ry(i) + 8, fontFamily: MONO, fontSize: 36, fontWeight: 600, color: XOR[i].r > 0 ? C.blue : C.red, opacity: 0.4 + 0.6 * rowP[i]}}>{XOR[i].pt}</div>
        </React.Fragment>
      ))}
      <Fx x={colX[1] - 10} y={TB.y + 50} w={TB.cw[1]} h={4 * TB.rh} effects={inLens ? [barrelDistortion({amount: amt})] : []}>
        {[0, 1, 2, 3].map(i => (
          <div key={i} style={{position: 'absolute', left: 10, top: ry(i) - TB.y - 50 + 8, fontFamily: MONO, fontSize: 36, fontWeight: 600, color: C.text, opacity: rowP[i], whiteSpace: 'nowrap'}}>
            {dotT[i].slice(0, -1)}<span style={{color: i >= 2 ? C.gold : C.text, fontWeight: 800}}>{dotT[i].slice(-1)}</span>
          </div>
        ))}
      </Fx>
      {[0, 1, 2, 3].map(i => (
        kShow[i] > 0 ? <div key={i} style={{position: 'absolute', left: colX[2] + 30, top: ry(i) + 4, width: 80, textAlign: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: i >= 2 ? C.teal : C.dim,
          opacity: clamp01(kShow[i] * 2), transform: `scale(${swell(i)}) translateX(${(1 - kShow[i]) * -120}px)`}}>{XOR[i].k}</div> : null
      ))}
      <Lab x={colX[2] + 130} y={ry(2) + 14} s={26} c={C.dim} o={kShow[2] * (1 - 0.0)}>2² = 4</Lab>
      {/* zipper callback */}
      {cur >= 0 ? <>
        <Lab x={zx - 10} y={zy - 56} s={24} c={C.dim} o={lin(S, 'r1', 10)}>multiply and add</Lab>
        {zcell(zx, zy + 10 * (1 - zp), tp[0], XOR[cur].r > 0 ? C.blue : C.red, 1 - zm)}
        {zcell(zx, zy + 80 + 10 * (1 - zp), tp[1], XOR[cur].r > 0 ? C.blue : C.red, 1 - zm)}
        {zcell(lerp(zx + 200, zx + 90, zp), zy, 0, C.slate, 1 - zm)}
        {zcell(lerp(zx + 200, zx + 90, zp), zy + 80, 2, C.slate, 1 - zm)}
        {zcell(zx + 45, zy, tp[0] * 0, C.teal, zm)}
        {zcell(zx + 45, zy + 80, tp[1] * 2, C.teal, zm)}
        {zcell(zx + 220, zy + 40, tp[1] * 2, C.gold, ez(S, rows[cur], 12, 40))}
        <Lab x={zx + 135} y={zy + 50} s={32} c={C.dim} mono o={ez(S, rows[cur], 12, 40)}>→</Lab>
      </> : null}
      {inLens ? <Illus x={colX[1]} y={TB.y + 4 * TB.rh + 70} t="lens: illustration" /> : null}
    </>
  );
};

// ================================================================ S0304 P2-W3: the running total
const NL = {x: 200, w: 1520, y: 760, lo: -10, hi: 20};
const nx = (v: number) => NL.x + ((v - NL.lo) / (NL.hi - NL.lo)) * NL.w;
export const S0304: React.FC = () => {
  const S = useS();
  const flip = [ez(S, 'zero', 18), ez(S, 'zero', 18, 6), 0, 0];
  const v3 = ez(S, 'p16', 12), v4 = ez(S, 'm8', 12);
  const m1 = ez(S, 'p16', 30, 8), m2 = ez(S, 'm8', 26, 8), m3 = ez(S, 'addb', 16, 6);
  const pos = m3 > 0 ? lerp(8, 7, m3) : m2 > 0 ? lerp(16, 8, m2) : lerp(0, 16, m1);
  const wash = ez(S, 'cls', 24);
  const bNudge = S.on('addb') ? Math.sin(clamp01(S.lin('addb', 16)) * Math.PI) * 18 : 0;
  return (
    <>
      <QStrip k={2} text={STRIP2} />
      {[0, 1, 2, 3].map(i => (
        <div key={i} style={{position: 'absolute', left: 0, top: 0, transform: `scale(${SC})`, transformOrigin: `${bx(i)}px 196px`}}>
          <Ballot x={bx(i)} y={200} w={SW} ls={SLS} i={i} showA={1} showR={1} showK={1} flip={flip[i]} vote={['0', '0', '+16', '−8'][i]} voteO={[0, 0, v3, v4][i]} />
        </div>
      ))}
      <div style={{position: 'absolute', left: 0, top: 0, transform: `scale(${SC}) translateX(${-bNudge}px)`, transformOrigin: `${bx(4)}px 196px`}}><BCard x={bx(4)} y={200} w={190} fs={40} /></div>
      <Svg>
        {wash > 0 ? <rect x={nx(1)} y={NL.y - 70} width={(nx(20) - nx(1)) * wash} height={70} rx={8} fill={rgba(C.blue, 0.2)} /> : null}
        <line x1={nx(-10)} y1={NL.y} x2={nx(20)} y2={NL.y} stroke={C.dim} strokeWidth={4} strokeLinecap="round" />
        {[-10, -5, 0, 5, 10, 15, 20].map(v => <g key={v}>
          <line x1={nx(v)} y1={NL.y - 10} x2={nx(v)} y2={NL.y + 10} stroke={v === 0 ? C.gold : C.dim} strokeWidth={v === 0 ? 5 : 3} />
          {txt(nx(v), NL.y + 46, String(v).replace('-', '−'), v === 0 ? C.gold : C.dim, 28, 1, 'middle', v === 0 ? 800 : 500)}
        </g>)}
        {[-1, 1].map(v => <line key={v} x1={nx(v)} y1={NL.y - 14} x2={nx(v)} y2={NL.y + 14} stroke={C.slate} strokeWidth={3} />)}
        {txt(nx(1) + 6, NL.y + 80, '+1', C.slate, 24, 1, 'middle', 600)}
        {txt(nx(-1) - 6, NL.y + 80, '−1', C.slate, 24, 1, 'middle', 600)}
        {/* trails */}
        {m1 > 0 ? <rect x={nx(0)} y={NL.y - 34} width={nx(16 * m1) - nx(0)} height={12} rx={6} fill={rgba(C.blue, 0.75)} /> : null}
        {m2 > 0 ? <rect x={nx(lerp(16, 8, m2))} y={NL.y - 52} width={nx(16) - nx(lerp(16, 8, m2))} height={12} rx={6} fill={rgba(C.red, 0.75)} /> : null}
        {m3 > 0 ? <rect x={nx(lerp(8, 7, m3))} y={NL.y - 70} width={nx(8) - nx(lerp(8, 7, m3))} height={12} rx={6} fill={rgba(C.slate, 0.8)} /> : null}
        {/* marker */}
        <g transform={`translate(${nx(pos)},${NL.y})`}>
          <polygon points="0,-6 -16,-32 16,-32" fill={C.text} transform="translate(0,-60)" />
          <circle r={12} fill={C.text} stroke={C.bg} strokeWidth={3} />
        </g>
        {/* the total shows only when the marker is at rest on a value from the working (0, 16, 8, 7) */}
        {![m1, m2, m3].some(m => m > 0.001 && m < 0.999) ? txt(nx(pos), NL.y - 104, String(Math.round(pos)), C.text, 36, 1, 'middle', 800) : null}
      </Svg>
      <Work x={200} y={880} dy={60} s={32} w={900} lines={[
        {at: 'eight', t: <>0 + 0 + 16 − 8 = 8{S.on('addb') ? <span>;  8 + (−1) = <span style={{color: C.green}}>7</span></span> : null}</>},
      ]} />
      <Answer x={1150} y={862} at="cls" s={34}>g(0, 2) = 7  ⇒  class +1</Answer>
    </>
  );
};

// ================================================================ S0305 P2-W4: the landscape of the vote
const PL = {ox: 1270, oy: 700, u: 170};      // plane −1..3 on each axis: x 1100..1780, y 190..870
const lx = (v: number) => PL.ox + v * PL.u, ly = (v: number) => PL.oy - v * PL.u;
/** Polygon of the strip lo ≤ x₁ − x₂ ≤ hi inside the plane's square [−1, 3]². */
const strip = (lo: number, hi: number) => {
  const pts: number[][] = [];
  const A = -1, B = 3;
  // walk the square's boundary and clip (Sutherland–Hodgman against two half-planes)
  let poly = [[A, A], [B, A], [B, B], [A, B]];
  const clip = (P: number[][], f: (q: number[]) => number) => {
    const out: number[][] = [];
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); }
    }
    return out;
  };
  poly = clip(poly, q => q[0] - q[1] - lo);
  poly = clip(poly, q => hi - (q[0] - q[1]));
  void pts;
  return poly.map(q => `${lx(q[0])},${ly(q[1])}`).join(' ');
};
const level = (d: number) => {
  // the line x₁ − x₂ = d inside [−1, 3]²
  const a = Math.max(-1, -1 + d), b = Math.min(3, 3 + d);
  return [lx(a), ly(a - d), lx(b), ly(b - d)];
};
export const S0305: React.FC = () => {
  const S = useS();
  const fold = ez(S, 'mult', 30);
  const formula = ez(S, 'mult', 16, 22);
  const plane = ez(S, 'diff', 18);
  // liquidContours window: from "the difference" for about 5 s; the liquid settles (its phase slows to rest)
  const w0 = S.at('diff', 8), w1 = S.at('diff', 8 + 150);
  const inLiq = S.f >= w0 && S.f < w1;
  const lq = inLiq ? Math.min(clamp01((S.f - w0) / 18), clamp01((w1 - S.f) / 24)) : 0;
  const settle = clamp01((S.f - w0) / 150);
  const phase = 3.23 + 1.6 * (1 - (1 - settle) * (1 - settle));
  const lines = ez(S, 'diff', 30, 20);
  const red = S.on('eq') ? S.sp('eq', 0, {damping: 10, stiffness: 150}) : 0;
  const blue = S.on('one') ? S.sp('one', 0, {damping: 10, stiffness: 150}) : 0;
  const gp = ez(S, 'two', 26);
  const gBlue = ez(S, 'two', 14, 26);
  const W = 680;
  return (
    <>
      <QStrip k={2} text={STRIP2} />
      {/* ballot cards fold into one line */}
      {fold < 1 ? [0, 1, 2, 3, 4].map(i => {
        const x0 = i < 4 ? bx(i) : bx(4);
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - fold, transform: `translateX(${(560 - x0) * fold * 0.6}px) scale(${SC * (1 - 0.5 * fold)}, ${SC * (1 - 0.8 * fold)})`, transformOrigin: `${x0}px 196px`}}>
            {i < 4 ? <Ballot x={bx(i)} y={200} w={SW} ls={SLS} i={i} showA={1} showR={1} showK={1} /> : <BCard x={bx(4)} y={200} w={190} fs={40} />}
          </div>
        );
      }) : null}
      {formula > 0 ? <div style={{position: 'absolute', left: 100, top: 240, width: 920, opacity: formula, transform: `scale(${0.9 + 0.1 * formula})`, transformOrigin: '0 50%', boxSizing: 'border-box', padding: '18px 28px', borderRadius: 18, background: rgba(C.panel2, 0.9), border: `2.5px solid ${rgba(C.teal, 0.7)}`}}>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: C.teal, marginBottom: 6}}>the vote, multiplied out</div>
        <div style={{fontFamily: MONO, fontSize: 46, fontWeight: 700, color: C.text}}>g(x) = 2·(x₁ − x₂)² − 1</div>
      </div> : null}
      <Work x={100} y={450} dy={76} s={32} w={920} lines={[
        {at: 'eq', t: 'x₁ = x₂:  g = −1', r: 'like (0, 0), (1, 1)', c: C.red},
        {at: 'one', t: 'one apart:  g = +1', r: 'like (1, 0), (0, 1)', c: C.blue},
        {at: 'xor', t: 'exactly XOR', c: C.text},
        {at: 'two', t: '(0, 2):  2·4 − 1 = 7', r: 'two apart', c: C.green},
      ]} />
      {/* the plane: plain bands (true levels) */}
      {plane > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: plane}}>
        <Svg>
          <rect x={lx(-1)} y={ly(3)} width={W} height={W} fill={rgba(C.panel, 0.9)} stroke={rgba(C.slate, 0.4)} strokeWidth={2} />
          <polygon points={strip(-0.5, 0.5)} fill={rgba(C.teal, 0.05)} />
          {[[-1.5, -0.5], [0.5, 1.5]].map(([a, b], i) => <polygon key={'p' + i} points={strip(a, b)} fill={rgba(C.teal, 0.12)} />)}
          {[[-2.5, -1.5], [1.5, 2.5]].map(([a, b], i) => <polygon key={'q' + i} points={strip(a, b)} fill={rgba(C.teal, 0.22)} />)}
          {[[-4, -2.5], [2.5, 4]].map(([a, b], i) => <polygon key={'r' + i} points={strip(a, b)} fill={rgba(C.teal, 0.32)} />)}
        </Svg>
      </div> : null}
      {inLiq ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: lq, clipPath: `polygon(${strip(-2.6, 2.6).split(' ').map(q => q.split(',').map(v => v + 'px').join(' ')).join(', ')})`}}>
        <Fx x={lx(-1)} y={ly(3)} w={W} h={W} effects={[liquidContours({firstColor: rgba(C.teal, 0.2), secondColor: rgba(C.bg, 0), spacing: 70, scale: 520, complexity: 0.15, smoothness: 1, seed: 7, offsetX: 13.4 + 40 * settle, offsetY: 0, phase})]}>
          <div style={{position: 'absolute', inset: 0}} />
        </Fx>
      </div> : null}
      {plane > 0 ? <Svg style={{opacity: plane}}>
        {/* true level lines, parallel to the diagonal */}
        {lines > 0 ? <g opacity={lines}>
          {(() => { const [a, b, c, d] = level(0); return <line x1={a} y1={b} x2={c} y2={d} stroke={C.red} strokeWidth={4} strokeDasharray="12 8" />; })()}
          {[-1, 1].map(dd => { const [a, b, c, d] = level(dd); return <line key={dd} x1={a} y1={b} x2={c} y2={d} stroke={C.blue} strokeWidth={4} />; })}
          {[-2, 2].map(dd => { const [a, b, c, d] = level(dd); return <line key={dd} x1={a} y1={b} x2={c} y2={d} stroke={C.green} strokeWidth={4} />; })}
          {[-3, 3].map(dd => { const [a, b, c, d] = level(dd); return <line key={dd} x1={a} y1={b} x2={c} y2={d} stroke={rgba(C.teal, 0.7)} strokeWidth={3} />; })}
          {/* level labels, on chips at the plane's top edge */}
          {([[2.62, 2.62, '−1', C.red], [1.8, 2.8, '+1', C.blue], [0.8, 2.8, '7', C.green], [2.8, 1.8, '+1', C.blue], [2.8, 0.8, '7', C.green]] as [number, number, string, string][]).map(([x, y, t, c], i) => (
            <g key={i}>
              <rect x={lx(x) - 32} y={ly(y) - 22} width={64} height={42} rx={10} fill={C.bg} stroke={c} strokeWidth={2.5} />
              {txt(lx(x), ly(y) + 9, t, c, 28, 1, 'middle', 800)}
            </g>
          ))}
        </g> : null}
        {/* axes */}
        <line x1={lx(-1)} y1={ly(0)} x2={lx(3)} y2={ly(0)} stroke={rgba(C.dim, 0.7)} strokeWidth={2} />
        <line x1={lx(0)} y1={ly(-1)} x2={lx(0)} y2={ly(3)} stroke={rgba(C.dim, 0.7)} strokeWidth={2} />
        {[-1, 1, 2, 3].map(v => <g key={v}>{txt(lx(v), ly(-1) + 32, String(v).replace('-', '−'), C.dim, 22, 1, 'middle', 500)}{txt(lx(-1) - 12, ly(v) + 8, String(v).replace('-', '−'), C.dim, 22, 1, 'end', 500)}</g>)}
        {txt(lx(3) + 14, ly(-1) + 32, 'x₁', C.dim, 24)}
        {txt(lx(-1) - 12, ly(2.5) + 8, 'x₂', C.dim, 24, 1, 'end')}
        <Tri x={lx(0)} y={ly(0) - (1 - red) * 120} r={22} sc={red} />
        <Tri x={lx(1)} y={ly(1) - (1 - red) * 120} r={22} sc={red} />
        <Sq x={lx(1)} y={ly(0) - (1 - blue) * 120} r={18} sc={blue} />
        <Sq x={lx(0)} y={ly(1) - (1 - blue) * 120} r={18} sc={blue} />
        {gp > 0 ? <g>
          <circle cx={lx(0)} cy={lerp(ly(2) - 140, ly(2), gp)} r={20} fill={rgba(C.blue, gBlue)} stroke={gBlue > 0.5 ? C.blue : C.slate} strokeWidth={4} />
          {txt(lx(0.32), ly(2.18), 'g = 7', C.green, 28, gBlue)}
        </g> : null}
      </Svg> : null}
      {plane > 0 ? <Lab x={100} y={790} s={24} c={C.dim} w={900} o={plane} wt={500}>Right: the level lines of g, exact. The liquid filling between them is an illustration.</Lab> : null}
      <Banner at="r5" s={25}>A kernel classifier is a weighted vote of similarities; here the vote boils down to "how different are the two coordinates?"</Banner>
    </>
  );
};
