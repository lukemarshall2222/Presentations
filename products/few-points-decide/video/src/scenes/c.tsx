// Chapters 4 and 5: Why a wide gap does well; When the groups overlap (S0401, S0501, S0502, S0503).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Ring} from '../kit';
import {Lab, Illus, Grass, Pts, SvRing, Fence, Band, Strip, Pen, EarTags, FM, px, unitPx, dot, norm, mid, unit, lerp, clamp01, path, morph, intersect, seg} from '../motifs';
import {G, MATH} from '../palette';
import {V, FIELD, FIELD_Y, FIELD2, FIELD2_Y} from '../values';
import type {Pt} from '../values';

const W = V.field.w;
const M0 = mid(V.field.c, V.field.d);

// ================================================================ S0401 Fewer ways to fit
const range = (k: string) => V.swing.normals[k] as [number, number];
/** the middle line at normal angle phi: halfway between the circles' lowest and the squares' highest projection */
const midline = (phi: number) => {
  const n = unit(phi);
  const lo = Math.min(...V.field.orange.map(p => dot(n, p))), hi = Math.max(...V.field.black.map(p => dot(n, p)));
  return {n, c: (lo + hi) / 2};
};
/** best -> top of range -> bottom of range -> best, as t runs 0..1 */
const swingAt = (r: [number, number], t: number) => {
  const best = V.swing.best;
  if (t < 1 / 3) return lerp(best, r[1], Math.sin((t * 3) * Math.PI / 2));
  if (t < 2 / 3) return lerp(r[1], r[0], (1 - Math.cos((t * 3 - 1) * Math.PI)) / 2);
  return lerp(r[0], best, 1 - Math.cos((t * 3 - 2) * Math.PI / 2));
};
const reached = (r: [number, number], t: number): [number, number] => {
  let lo = V.swing.best, hi = V.swing.best;
  for (let k = 0; k <= 48; k++) { const a = swingAt(r, (k / 48) * t); lo = Math.min(lo, a); hi = Math.max(hi, a); }
  return [lo, hi];
};
const PIVOT = px(FM, M0);
/** a double wedge (bow tie) of line directions from normal angle a to b, painted round the post */
const wedge = (a: number, b: number, R: number) => {
  const pt = (deg: number, s: number) => { const d = (deg + 90) * Math.PI / 180; return [PIVOT[0] + s * R * Math.cos(d), PIVOT[1] - s * R * Math.sin(d)]; };
  const arc = (s: number) => { const p1 = pt(a, s), p2 = pt(b, s); const large = Math.abs(b - a) > 180 ? 1 : 0; return `M${PIVOT[0]},${PIVOT[1]} L${p1[0]},${p1[1]} A${R},${R} 0 ${large} 0 ${p2[0]},${p2[1]} Z`; };
  return arc(1) + ' ' + arc(-1);
};
const PHASES = [
  {k: 'thin', key: '0', half: 0, tint: '#e8efe0', label: V.swing.spans['0']},
  {k: 'two', key: '2.0', half: 1.0, tint: C.gold, label: V.swing.spans['2.0']},
  {k: 'wide', key: '2.4', half: 1.2, tint: C.amber, label: V.swing.spans['2.4']},
];
export const S0401: React.FC = () => {
  const S = useS();
  const live = [...PHASES].reverse().find(p => S.on(p.k));
  const R = [340, 255, 170];
  return (
    <>
      <H at={0}>Fewer ways to fit</H>
      <EarTags lit={[1, 1, 0]} />
      <Svg>
        <Grass />
        <g clipPath="url(#fieldclip)">
          {PHASES.map((p, i) => {
            if (!S.on(p.k)) return null;
            const t = S.lin(p.k, 84, 4);
            const [lo, hi] = reached(range(p.key), t);
            return <path key={i} d={wedge(lo, hi, R[i])} fill={rgba(p.tint, 0.26)} stroke={rgba(p.tint, 0.7)} strokeWidth={2} />;
          })}
        </g>
        {live ? (() => {
          const t = S.lin(live.k, 84, 4);
          const phi = swingAt(range(live.key), t);
          const {n, c} = midline(phi);
          return <>
            {live.half > 0 ? <Band n={n} lo={c - live.half} hi={c + live.half} mown id="sw" /> : null}
            {live.half > 0 ? <><Fence n={n} c={c - live.half} color={G.ringHalo} w={4} dash="1 12" /><Fence n={n} c={c + live.half} color={G.ringHalo} w={4} dash="1 12" /></> : null}
            <Fence n={n} c={c} />
          </>;
        })() : null}
        <Pts P={FIELD} Y={FIELD_Y} />
        <rect x={PIVOT[0] - 9} y={PIVOT[1] - 9} width={18} height={18} rx={3} fill={G.woodDark} stroke={G.wood} strokeWidth={3} opacity={S.lin('thin', 8)} />
        {PHASES.map((p, i) => {
          if (!S.on(p.k, 84)) return null;
          const r = range(p.key);
          const d = (((r[0] + r[1]) / 2 + 90) * Math.PI) / 180;
          const lx = PIVOT[0] + (R[i] - 26) * Math.cos(d), ly = PIVOT[1] - (R[i] - 26) * Math.sin(d) + 10;
          return <g key={i} opacity={S.lin(p.k, 10, 84)}>
            <rect x={lx - 62} y={ly - 30} width={124} height={42} rx={8} fill={rgba(C.bg, 0.85)} />
            <text x={lx} y={ly + 2} textAnchor="middle" fill={p.tint} fontFamily={MONO} fontWeight={700} fontSize={30}>{p.label.toFixed(1)}°</text>
          </g>;
        })}
      </Svg>
      <In at="why" x={880} y={250} w={940}>
        <T s={34} w={700}>future error ≤ training error + a flexibility term</T>
        <T s={28} w={500} c={C.dim} style={{marginTop: 8}}>statistical learning theory, in words</T>
      </In>
      <div style={{position: 'absolute', left: 880, top: 420, width: 900}}>
        {PHASES.map((p, i) => (
          <In key={i} at={p.k} d={84} x={0} y={i * 78} w={900}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
              <div style={{width: 26, height: 26, borderRadius: 6, background: rgba(p.tint, 0.6), border: `2px solid ${p.tint}`}} />
              <T s={34} w={600} style={{width: 420}}>{['a bare line', 'a strip 2.0 wide', 'a strip 2.4 wide'][i]}</T>
              <T s={34} w={700} mono c={p.tint}>{p.label.toFixed(1)}°</T>
            </div>
          </In>
        ))}
      </div>
      <In at="fewer" x={880} y={700} w={940}>
        <T s={34} w={700}>fewer ways to fit: less room to fit noise</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 8}}>and the limit doesn't depend on how many measurements a point has</T>
      </In>
    </>
  );
};

// ================================================================ S0501 One stray
const ST = V.stray;
const OO: Pt = [2.2, 6.8], OB: Pt = [7.4, 3.2];            // points inside every version of each pen
const HO = V.field.hullO, HB = V.field.hullB;
const PenLine: React.FC<{P: Pt[]; color: string; posts?: Pt[]}> = ({P, color, posts}) => (
  <g>
    <path d={path(FM, P)} fill="none" stroke={G.woodDark} strokeWidth={13} strokeLinejoin="round" />
    <path d={path(FM, P)} fill="none" stroke={color} strokeWidth={9} strokeDasharray="22 6" strokeLinejoin="round" />
    {(posts || []).map((q, i) => { const [x, y] = px(FM, q); return <rect key={i} x={x - 6} y={y - 6} width={12} height={12} rx={2} fill={G.woodDark} stroke={color} strokeWidth={2} />; })}
  </g>
);
export const S0501: React.FC = () => {
  const S = useS();
  const trot = S.ease('stray', 50);
  const t1 = S.ease('overlap', 30);
  const t2 = S.ease('cap', 80, 30);
  const found = S.ease('found', 20);
  const pO = t2 > 0 ? morph(ST.hullO, ST.redO, t2, OO, 120) : t1 > 0 ? morph(HO, ST.hullO, t1, OO, 120) : HO;
  const pB = t2 > 0 ? morph(HB, ST.redB, t2, OB, 120) : HB;
  const red = t1 > 0 ? intersect(pO, pB) : [];
  const [sx] = px(FM, ST.p);
  const off = (i: number): [number, number] => i === 9 ? [(1 - trot) * (FM.x + FM.s + 160 - sx), -Math.abs(Math.sin(trot * Math.PI * 5)) * 18 * (1 - trot)] : [0, 0];
  const n: Pt = [ST.c[0] - ST.d[0], ST.c[1] - ST.d[1]];
  const mm = mid(ST.c, ST.d);
  const [cx, cy] = px(FM, ST.c), [dx, dy] = px(FM, ST.d);
  return (
    <>
      <H at={0}>One stray</H>
      <EarTags lit={[1, 1, 0]} />
      <Svg>
        <Grass />
        {red.length > 2 ? <path d={path(FM, red)} fill={rgba(C.red, 0.55)} stroke={C.red} strokeWidth={3} /> : null}
        {t1 > 0 || t2 > 0 ? <PenLine P={pO} color={G.wood} posts={t2 >= 1 ? ST.redO : t2 === 0 && t1 >= 1 ? ST.hullO : undefined} /> : <Pen P={HO} />}
        {t2 > 0 ? <PenLine P={pB} color={'#7c6a58'} posts={t2 >= 1 ? ST.redB : undefined} /> : <Pen P={HB} color={'#7c6a58'} />}
        <g clipPath="url(#fieldclip)"><Pts P={FIELD2} Y={FIELD2_Y} off={off} /></g>
        {found > 0 ? <g opacity={found}>
          <Fence n={n} c={dot(n, mm)} p0={found} />
          <line x1={cx} y1={cy} x2={dx} y2={dy} stroke={C.gold} strokeWidth={4} strokeDasharray="2 9" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={8} fill={C.gold} /><circle cx={dx} cy={dy} r={8} fill={C.gold} />
          <line x1={(cx + dx) / 2} y1={(cy + dy) / 2} x2={(cx + dx) / 2 - 90} y2={(cy + dy) / 2 + 70} stroke={C.gold} strokeWidth={2} />
          <rect x={(cx + dx) / 2 - 150} y={(cy + dy) / 2 + 66} width={100} height={42} rx={8} fill={rgba(C.bg, 0.9)} />
          <text x={(cx + dx) / 2 - 100} y={(cy + dy) / 2 + 98} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30}>{ST.gap.toFixed(2)}</text>
        </g> : null}
      </Svg>
      <Illus x={FM.x + FM.s - 190} y={FM.y + 16} o={S.lin('stray', 10, 30)} t="illustration" />
      <In at="stray" d={20} x={880} y={250} w={940}><T s={34} w={700}>one circle among the squares, at (7.0, 3.4)</T></In>
      <In at="overlap" x={880} y={340} w={940}>
        <T s={38} w={800} c={C.red}>overlap</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 6}}>no line separates the groups; both methods fail</T>
      </In>
      <In at="cap" x={880} y={500} w={940}>
        <T s={34} w={700}>cap each corner's weight at a half</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 6}}>the corners now sit between points, not on them</T>
      </In>
      <In at="found" x={880} y={660} w={940}>
        <T s={34} w={700}>the shrunken pens: <span style={{color: C.gold, fontFamily: MONO}}>{ST.gap.toFixed(2)}</span> apart</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 6}}>the line, halfway between them, as before</T>
      </In>
    </>
  );
};

// ================================================================ S0502 Pay for mistakes
const SOFT = (c: number) => ST.soft.find(s => s.C === c)!;
const S1 = SOFT(1);
const slackOf = (i: number, s = S1) => Math.max(0, 1 - FIELD2_Y[i] * (dot(s.w, FIELD2[i]) - s.b));
const VIOL = [14, 9];
const Hoof: React.FC<{x: number; y: number; ang: number; c: string}> = ({x, y, ang, c}) => (
  <g transform={`translate(${x},${y}) rotate(${ang})`}>
    <path d="M-7,-2 a6,7 0 1 1 6,8 z" fill={c} /><path d="M7,-2 a6,7 0 1 0 -6,8 z" fill={c} />
  </g>
);
export const S0502: React.FC = () => {
  const S = useS();
  const w = S1.w, b = S1.b, L = norm(w), u: Pt = [w[0] / L, w[1] / L];
  const alphas = S1.alpha as Record<string, number>;
  const trailP = S.ease('slack', 40);
  const cap = S.ease('cap', 20);
  return (
    <>
      <H at={0}>Pay for mistakes</H>
      <EarTags lit={[1, 1, 0]} />
      <Svg>
        <Grass />
        <Strip w={w} b={b} o={S.lin('soft', 14)} id="mow52" />
        {VIOL.map((i, k) => {
          const p = FIELD2[i], y = FIELD2_Y[i];
          const s = dot(w, p) - b;
          const len = (y - s) / L;                     // signed distance from the point back to its own edge, along u
          const foot: Pt = [p[0] + u[0] * len, p[1] + u[1] * len];
          const n = Math.max(2, Math.round(Math.abs(len) / 0.28));
          const ang = Math.atan2(-(p[1] - foot[1]), p[0] - foot[0]) * 180 / Math.PI + 90;
          return <g key={i}>
            {Array.from({length: n}, (_, j) => {
              const f = (j + 0.5) / n;
              if (f > trailP) return null;
              const q: Pt = [lerp(foot[0], p[0], f), lerp(foot[1], p[1], f)];
              const [x, yy] = px(FM, q);
              const side = (j % 2 ? 1 : -1) * 7;
              const counted = S.on('pay', 4 + j * 4 + k * 10);
              return <Hoof key={j} x={x + u[1] * side} y={yy + u[0] * side} ang={ang} c={counted ? C.amber : rgba('#efe6cf', 0.8)} />;
            })}
            {trailP >= 1 ? (() => {
              const [x, yy] = px(FM, p);
              const lx = x + (k ? 26 : -104), ly = yy + (k ? -18 : -66);
              return <g>
                <rect x={lx} y={ly} width={86} height={40} rx={8} fill={rgba(C.bg, 0.88)} />
                <text x={lx + 43} y={ly + 30} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontWeight={700} fontSize={28}>{slackOf(i).toFixed(2)}</text>
              </g>;
            })() : null}
          </g>;
        })}
        <Pts P={FIELD2} Y={FIELD2_Y} />
        {cap > 0 ? S1.sv.map(i => {
          const a = alphas[String(i)];
          const [x, y] = px(FM, FIELD2[i]);
          const H0 = 50, bx = x - 10, by = y - 22;
          return <g key={i} opacity={cap}>
            <rect x={bx} y={by - H0} width={20} height={H0} rx={4} fill={rgba(C.bg, 0.75)} stroke={rgba(C.dim, 0.6)} strokeWidth={1.5} />
            <rect x={bx} y={by - H0 * a * cap} width={20} height={H0 * a * cap} rx={4} fill={C.gold} />
            <line x1={bx - 8} y1={by - H0} x2={bx + 34} y2={by - H0} stroke={C.red} strokeWidth={3} />
            <text x={bx + 38} y={by - H0 + 8} fill={C.red} fontFamily={MATH} fontStyle="italic" fontWeight={700} fontSize={24}>C</text>
          </g>;
        }) : null}
      </Svg>
      <In at="soft" x={880} y={250} w={940}><T s={32} w={600}>the stray again; a strip <span style={{fontFamily: MONO, color: C.gold}}>{S1.width.toFixed(2)}</span> wide at C = 1</T></In>
      <In at="slack" x={880} y={330} w={940}>
        <T s={36} w={800} c={C.amber}>slack</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 4}}>how far a point breaks the rule: 0.46 inside the strip, 2.49 across the line</T>
      </In>
      <In at="pay" x={880} y={500} w={940}>
        <div style={{fontFamily: MATH, fontSize: 40, color: C.text}}>minimize (length of <i style={{color: G.fence}}>w</i>)² ÷ 2 + <i>C</i> × total slack</div>
        <T s={30} w={500} c={C.dim} style={{marginTop: 8}}>a wide gap, against few and small violations</T>
      </In>
      <In at="cap" x={880} y={660} w={940}>
        <T s={34} w={700}>every weight ≤ <i style={{fontFamily: MATH}}>C</i></T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 6}}>the soft margin: what most people mean by a support vector machine</T>
      </In>
    </>
  );
};

// ================================================================ S0503 Small C or large C? (pause)
const along = (w: Pt, b: number, t: number): Pt => {
  const L = norm(w), u: Pt = [w[0] / L, w[1] / L], d: Pt = [-u[1], u[0]];
  const p0: Pt = [u[0] * b / L, u[1] * b / L];               // the foot of the line w.x = b from the origin
  const s = seg(w, b)!;
  const t0 = dot(d, [s[0][0] - p0[0], s[0][1] - p0[1]]), t1 = dot(d, [s[1][0] - p0[0], s[1][1] - p0[1]]);
  const tt = lerp(t0, t1, t);
  return [p0[0] + d[0] * tt, p0[1] + d[1] * tt];
};
export const S0503: React.FC = () => {
  const S = useS();
  const k = S.on('big') ? 2 : S.on('mid') ? 1 : S.on('small') ? 0 : -1;
  const fits = [SOFT(0.1), SOFT(1), SOFT(100)];
  const cur = k >= 0 ? fits[k] : null;
  const mow = k >= 0 ? S.ease(['small', 'mid', 'big'][k], 26) : 0;
  const flash = S.on('stray') ? Math.sin(Math.PI * S.lin('stray', 18)) : 0;
  const [sx, sy] = px(FM, ST.p);
  return (
    <>
      <H at={0}>Small C or large C?</H>
      <EarTags lit={[1, 1, 0]} />
      <Svg>
        <Grass />
        {cur ? <>
          <Strip w={cur.w} b={cur.b} sc={mow} id={'mow53' + k} />
          {(() => {
            const L = norm(cur.w);
            const q = along(cur.w, cur.b, 0.62);
            const [x, y] = px(FM, q);
            const ang = Math.atan2(cur.w[0], cur.w[1]) * 180 / Math.PI;
            return <g transform={`translate(${x},${y}) rotate(${ang})`} opacity={0.55 * mow}><text x={0} y={22} textAnchor="middle" fill="#ffffff" fontFamily={FONT} fontWeight={900} fontSize={66} letterSpacing={6}>{cur.width.toFixed(2)}</text>{void L}</g>;
          })()}
        </> : null}
        <Pts P={FIELD2} Y={FIELD2_Y} />
        {cur ? cur.sv.map((i, j) => <SvRing key={k + '-' + i} p={FIELD2[i]} p0={S.ease(['small', 'mid', 'big'][k], 14, 14 + j * 4)} />) : null}
        {flash > 0 ? <circle cx={sx} cy={sy} r={22 + 10 * flash} fill="none" stroke={C.red} strokeWidth={5} opacity={flash} /> : null}
      </Svg>
      <In at="q" x={880} y={240} w={940}>
        <T s={38} w={700}>With the stray in the data,</T>
        <T s={42} w={800} c={C.gold} style={{marginTop: 8}}>does a small C or a large C give the wider gap?</T>
      </In>
      <Ring x={1340} y={640} />
      <div style={{position: 'absolute', left: 880, top: 470, width: 900}}>
        <In at="small" x={0} y={0} w={900}>
          <div style={{display: 'flex', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, borderBottom: `2px solid ${C.line}`, paddingBottom: 8}}>
            <div style={{width: 160}}>C</div><div style={{width: 220}}>gap width</div><div style={{width: 260}}>support vectors</div><div>errors</div>
          </div>
        </In>
        {fits.map((f, i) => (
          <In key={i} at={['small', 'mid', 'big'][i]} x={0} y={56 + i * 60} w={900}>
            <div style={{display: 'flex', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: i === k ? C.gold : C.text}}>
              <div style={{width: 160}}>{f.C}</div><div style={{width: 220}}>{f.width.toFixed(2)}</div><div style={{width: 260}}>{f.sv.length}</div><div>{f.errors}</div>
            </div>
          </In>
        ))}
      </div>
      <In at="small" d={10} x={880} y={720} w={940}><T s={32} w={600}>cheap violations buy width</T></In>
      <In at="stray" x={880} y={790} w={940}><T s={32} w={600}>either way, the stray stays on the wrong side</T></In>
    </>
  );
};
void Lab; void unitPx; void clamp01;
