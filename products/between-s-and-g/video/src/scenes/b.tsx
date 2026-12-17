// Chapters 3 and 4: VC dimension; PAC learning.
import React from 'react';
import {interpolate} from 'remotion';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS, CL} from '../kit';
import {P, Illus, Lbl, lerp, rnd, ck, xx, Axes, Mark, RectU, Plot, Rect, px, py, bbox, rectSeparates, labellings, TRI, DIAMOND, ROW, FIVE, Pt, PAC_BARS, PAC_C, PAC_SAMPLES} from './_shared';

const Mini: React.FC<{x: number; y: number; s: number; pts: Pt[]; lab: boolean[]; o?: number; ok?: boolean; showRect?: number; frame?: string}> = ({x, y, s, pts, lab, o = 1, ok = true, showRect = 1, frame}) => {
  const p: Plot = {x, y, w: s, h: s};
  const pos = pts.filter((_, i) => lab[i]);
  return (
    <g opacity={o}>
      <rect x={x - 8} y={y - 8} width={s + 16} height={s + 16} rx={12} fill={rgba(C.panel2, 0.9)} stroke={frame || (ok ? C.line : P.neg)} strokeWidth={2.5} />
      {pos.length && showRect > 0 ? <RectU p={p} r={(() => { const b = bbox(pos); return [b[0] - 6, b[1] + 6, b[2] - 6, b[3] + 6] as Rect; })()} w={3} fill={0.12} o={showRect} c={ok ? P.hyp : P.neg} /> : null}
      {pts.map((q, i) => <Mark key={i} x={px(p, q[0])} y={py(p, q[1])} pos={lab[i]} s={s / 260} />)}
    </g>
  );
};

// ---------------------------------------------------------------- S0301 When the shape is wrong
const LPTS: {x: number; y: number; pos: boolean}[] = [];
for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
  const x = 15 + i * 14, y = 15 + j * 14;
  const inL = x < 38 || y < 36;
  LPTS.push({x: x + (rnd('lx' + i + j) - 0.5) * 6, y: y + (rnd('ly' + i + j) - 0.5) * 6, pos: inL});
}
const TRIES: Rect[] = [[8, 40, 8, 92], [8, 92, 8, 38], [8, 92, 8, 92]];
export const S0301: React.FC = () => {
  const S = useS();
  const p: Plot = {x: 250, y: 260, w: 620, h: 620};
  const per = Math.max(20, (S.at('cap') - S.at('try')) / 3);
  const k = S.on('try') ? Math.min(2, Math.floor((S.f - S.at('try')) / per)) : -1;
  const sp = k >= 0 ? S.sp('try', k * per) : 0;
  const prev = k > 0 ? TRIES[k - 1] : TRIES[0];
  const r = k >= 0 ? (prev.map((v, i) => lerp(v, TRIES[k][i], sp)) as Rect) : null;
  const wrong = (c: {x: number; y: number; pos: boolean}) => r && sp > 0.9 && ((c.x >= r[0] && c.x <= r[1] && c.y >= r[2] && c.y <= r[3]) !== c.pos);
  return (
    <>
      <H color={P.neg}>When the shape is wrong</H>
      <Svg>
        <Axes p={p} />
        {r ? <RectU p={p} r={r} w={5} fill={0.08} /> : null}
        {LPTS.map((c, i) => <g key={i}><Mark x={px(p, c.x)} y={py(p, c.y)} pos={c.pos} o={S.lin('l', 8, i * 0.4)} />{wrong(c) ? <circle cx={px(p, c.x)} cy={py(p, c.y)} r={22} fill="none" stroke={P.neg} strokeWidth={4} opacity={0.5 + 0.5 * Math.sin(S.f / 3)} /> : null}</g>)}
      </Svg>
      <Illus x={550} y={210} o={S.lin('l', 10)} />
      <Lbl at="l" d={10} x={1000} y={320} c={P.pos} s={30}>the true class: an L shape</Lbl>
      <Lbl at="try" d={10} x={1000} y={380} c={P.neg} s={28}>every rectangle gets some points wrong</Lbl>
      <Lbl at="cap" x={1000} y={460} c={C.text} s={32}>the class needs more capacity</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0302 Shattering (a ring of eight, like a clock)
export const S0302: React.FC = () => {
  const S = useS();
  const L8 = labellings(3);
  const shown = S.on('ring') ? Math.min(8, Math.floor((S.f - S.at('ring')) / 9) + 1) : 0;
  const cx = 960, cy = 590, R = 330, ms = 140;
  const cp: Plot = {x: cx - 120, y: cy - 120, w: 240, h: 240};
  return (
    <>
      <H color={P.hyp}>Shattering</H>
      <Svg>
        {TRI.map((q, i) => <Mark key={i} x={px(cp, q[0])} y={py(cp, q[1])} pos={true} c={P.raw} s={1.2} o={S.lin('three', 10, i * 4)} />)}
        {L8.slice(0, shown).map((lab, k) => {
          const a = -Math.PI / 2 + (k / 8) * 2 * Math.PI, x = cx + R * Math.cos(a) * 1.35 - ms / 2, y = cy + R * Math.sin(a) - ms / 2;
          return <g key={k}><Mini x={x} y={y} s={ms} pts={TRI} lab={lab} showRect={S.lin('ring', 6, k * 9 + 4)} />{S.on('ring', k * 9 + 8) ? <text x={x + ms + 8} y={y + ms} fill={P.pos} fontFamily={FONT} fontWeight={800} fontSize={30}>✓</text> : null}</g>;
        })}
      </Svg>
      <Lbl at="three" x={cx} y={cy - 22} center c={C.dim} s={24}>{S.on('ring') ? `${shown} of 8` : '2³ = 8 labellings'}</Lbl>
      <In at="def" x={260} y={950} w={1400}><T s={30} w={700} center>shatter: every labelling can be separated · <span style={{color: P.hyp}}>VC dimension</span>: the most points a class can shatter</T></In>
      <Lbl at="def" d={14} x={1660} y={210} c={C.dim} s={22}>Vapnik & Chervonenkis</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0303 Rectangles: four
export const S0303: React.FC = () => {
  const S = useS();
  const L16 = labellings(4);
  const shown = S.on('diamond') ? Math.min(16, Math.floor((S.f - S.at('diamond')) / 5) + 1) : 0;
  const ms = 112;
  return (
    <>
      <H color={P.hyp}>Rectangles: four</H>
      <Svg>
        {L16.slice(0, shown).map((lab, k) => {
          const x = 130 + (k % 4) * (ms + 34), y = 260 + Math.floor(k / 4) * (ms + 34);
          return <g key={k}><Mini x={x} y={y} s={ms} pts={DIAMOND} lab={lab} />{S.on('diamond', k * 5 + 4) ? <text x={x + ms - 4} y={y + ms + 4} fill={P.pos} fontFamily={FONT} fontWeight={800} fontSize={22}>✓</text> : null}</g>;
        })}
        {S.on('line') ? <Mini x={900} y={300} s={240} pts={ROW} lab={[true, false, false, true]} ok={false} o={S.lin('line', 10)} /> : null}
        {S.on('five') ? <Mini x={1300} y={300} s={240} pts={FIVE} lab={[true, true, true, true, false]} ok={false} o={S.lin('five', 10)} /> : null}
      </Svg>
      <Lbl at="diamond" d={80} x={130} y={880} c={P.hyp} s={32}>{S.on('vc') ? 'VC = 4' : 'VC ≥ 4: all 16'}</Lbl>
      <Lbl at="line" d={10} x={900} y={580} c={P.neg} s={24}>in a row: can't skip the middle</Lbl>
      <Lbl at="line" d={24} x={900} y={616} c={C.dim} s={22}>that's allowed: one set of four is enough</Lbl>
      <Lbl at="five" d={10} x={1300} y={580} c={P.neg} s={24}>five: the fifth is always swallowed</Lbl>
      <Lbl at="vc" x={1120} y={720} center c={P.hyp} s={44}>VC dimension of rectangles = 4</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0304 Can a line do it? (pause beat 2, the video's only turntable sweep)
const XOR: Pt[] = [[30, 30], [70, 70], [70, 30], [30, 70]];
const XLAB = [true, true, false, false];
/** a separating line for a labelling of three points, found by search (illustration of the check in Appendix A.9) */
const lineFor = (pts: Pt[], lab: boolean[]) => {
  for (let k = 0; k < 360; k++) {
    const a = (k * Math.PI) / 180, w = [Math.cos(a), Math.sin(a)], s = pts.map(q => w[0] * q[0] + w[1] * q[1]);
    const pos = s.filter((_, i) => lab[i]), neg = s.filter((_, i) => !lab[i]);
    if (!pos.length || !neg.length) return {a, c: pos.length ? Math.min(...pos) - 12 : Math.max(...neg) + 12};
    if (Math.min(...pos) > Math.max(...neg)) return {a, c: (Math.min(...pos) + Math.max(...neg)) / 2};
  }
  return null;
};
export const S0304: React.FC = () => {
  const S = useS();
  const p: Plot = {x: 300, y: 300, w: 480, h: 480};
  const ang = S.on('ans') ? 360 * S.ease('ans', 40) : (S.f * 1.2) % 360;
  const a = (ang * Math.PI) / 180, L = 300, cx = px(p, 50), cy = py(p, 50);
  const shown = S.on('three') ? Math.min(8, Math.floor((S.f - S.at('three')) / 7) + 1) : 0;
  return (
    <>
      <H color={C.amber}>Your turn</H>
      <Ring x={1740} y={190} />
      <Svg>
        <Axes p={p} xl="" yl="" o={0.5} />
        <line x1={cx - L * Math.cos(a)} y1={cy - L * Math.sin(a)} x2={cx + L * Math.cos(a)} y2={cy + L * Math.sin(a)} stroke={P.hyp} strokeWidth={5} />
        {XOR.map((q, i) => <Mark key={i} x={px(p, q[0])} y={py(p, q[1])} pos={XLAB[i]} s={1.6} />)}
        {S.on('ans') ? <path d={`M${cx + 330},${cy} A330,330 0 ${ang > 180 ? 1 : 0} 1 ${cx + 330 * Math.cos(a)},${cy + 330 * Math.sin(a)}`} fill="none" stroke={P.neg} strokeWidth={6} opacity={0.7} /> : null}
        {labellings(3).slice(0, shown).map((lab, k) => {
          const x = 1050 + (k % 4) * 180, y = 600 + Math.floor(k / 4) * 180, mp: Plot = {x, y, w: 140, h: 140};
          const l = lineFor(TRI, lab);
          const w = l ? [Math.cos(l.a), Math.sin(l.a)] : [1, 0];
          const along = [-w[1], w[0]], c0 = l ? [w[0] * l.c, w[1] * l.c] : [50, 50];
          return (
            <g key={k}>
              <rect x={x - 6} y={y - 6} width={152} height={152} rx={10} fill={rgba(C.panel2, 0.9)} stroke={C.line} strokeWidth={2} />
              <line x1={px(mp, c0[0] - along[0] * 90)} y1={py(mp, c0[1] - along[1] * 90)} x2={px(mp, c0[0] + along[0] * 90)} y2={py(mp, c0[1] + along[1] * 90)} stroke={P.hyp} strokeWidth={3} />
              {TRI.map((q, i) => <Mark key={i} x={px(mp, q[0])} y={py(mp, q[1])} pos={lab[i]} s={0.55} />)}
            </g>
          );
        })}
      </Svg>
      <In at="q" x={980} y={290} w={820}><T s={32} w={700}>+ on one diagonal, − on the other. Can any straight line separate them?</T></In>
      <Lbl at="ans" d={10} x={980} y={420} c={P.neg} s={36}>No: no angle works</Lbl>
      <Lbl at="three" x={1050} y={556} c={C.dim} s={24}>three points: every labelling splits</Lbl>
      <Lbl at="vc" x={1400} y={960} center c={P.hyp} s={40}>a line: VC = 3</Lbl>
      <div style={{position: 'absolute', left: 540, top: 460 + 0, opacity: 0}}>{ck(0)}{xx(0)}</div>
    </>
  );
};

// ---------------------------------------------------------------- S0305 Why four is enough
const CLUSTER = Array.from({length: 120}, (_, k) => {
  const x = 8 + rnd('cx' + k) * 84, y = 8 + rnd('cy' + k) * 84;
  return {x, y, pos: x > 30 && x < 70 && y > 34 && y < 72};
});
export const S0305: React.FC = () => {
  const S = useS();
  const p: Plot = {x: 160, y: 300, w: 560, h: 560};
  const filled = S.on('table') ? Math.min(120, Math.floor((S.f - S.at('table')) * 2)) : 0;
  return (
    <>
      <H color={P.hyp}>Why four is enough</H>
      <Svg>
        <Axes p={p} xl="" yl="" />
        {CLUSTER.map((c, i) => <Mark key={i} x={px(p, c.x)} y={py(p, c.y)} pos={c.pos} s={0.6} o={S.lin('smooth', 8, i * 0.15)} />)}
        {S.on('smooth') ? <RectU p={p} r={[29, 71, 33, 73]} w={4} fill={0.08} o={S.lin('smooth', 12, 24)} /> : null}
      </Svg>
      <Lbl at="smooth" d={30} x={160} y={890} c={P.hyp} s={28}>many points, learnable by one rectangle</Lbl>
      <Illus x={160} y={250} o={S.lin('smooth', 10)} />
      {S.on('table') ? (
        <div style={{position: 'absolute', left: 960, top: 300, width: 760, opacity: S.lin('table', 10)}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 3}}>
            {Array.from({length: 120}, (_, k) => <div key={k} style={{height: 30, borderRadius: 3, background: k < filled ? rgba(CLUSTER[k].pos ? P.pos : P.neg, 0.55) : rgba(C.slate, 0.12), fontFamily: MONO, fontSize: 14, color: C.bg, textAlign: 'center', lineHeight: '30px', fontWeight: 700}}>{k < filled ? (CLUSTER[k].pos ? '+' : '−') : ''}</div>)}
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 16}}><Chip color={P.prob} size={28}>VC = ∞</Chip><T s={26} w={600} c={C.dim}>a lookup table memorizes every point</T></div>
        </div>
      ) : null}
      {S.on('query') ? (
        <div style={{position: 'absolute', left: 960, top: 780, display: 'flex', alignItems: 'center', gap: 20, opacity: S.lin('query', 10)}}>
          <Chip color={C.slate} size={28} mono>new car (47, 51)</Chip><T s={30} w={700} c={C.dim}>→ no entry → ?</T><T s={26} w={600} c={C.dim}>memorized, not learned</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0401 Probably, approximately (the video's only dartboard)
const DARTS = Array.from({length: 20}, (_, k) => { const r = k === 13 ? 1.45 : Math.sqrt(rnd('dr' + k)) * 0.92, a = rnd('da' + k) * Math.PI * 2; return {x: r * Math.cos(a), y: r * Math.sin(a), in: r <= 1}; });
export const S0401: React.FC = () => {
  const S = useS();
  const cx = 600, cy = 590, R = 150;
  const nd = S.on('darts') ? Math.min(20, Math.floor((S.f - S.at('darts')) / 5) + 1) : 0;
  const inside = DARTS.slice(0, nd).filter(d => d.in).length;
  return (
    <>
      <H color={P.prob}>Probably, approximately</H>
      <In at="card" x={1060} y={290} w={700}>
        <div style={{padding: '22px 28px', borderRadius: 22, border: `3px solid ${P.prob}`, background: rgba(P.prob, 0.1)}}>
          <T s={22} w={800} c={P.prob} style={{letterSpacing: 2, textTransform: 'uppercase'}}>the contract</T>
          <T s={34} w={700} style={{marginTop: 8}}>error at most <span style={{color: P.prob}}>ε</span></T>
          <T s={34} w={700}>with probability at least <span style={{color: P.prob}}>1 − δ</span></T>
        </div>
      </In>
      <Svg>
        {S.on('card') ? [5, 4, 3, 2].map(k => <circle key={k} cx={cx} cy={cy} r={k * 70} fill={k % 2 ? rgba(C.slate, 0.12) : rgba(C.slate, 0.05)} stroke={C.line} strokeWidth={2} opacity={S.lin('card', 10)} />) : null}
        {S.on('ring') ? <circle cx={cx} cy={cy} r={R * S.ease('ring', 16)} fill={rgba(P.prob, 0.18)} stroke={P.prob} strokeWidth={5} /> : null}
        {S.on('ring') ? <text x={cx + R + 14} y={cy - 10} fill={P.prob} fontFamily={MONO} fontWeight={700} fontSize={34} opacity={S.lin('ring', 10, 10)}>ε</text> : null}
        <circle cx={cx} cy={cy} r={10} fill={C.gold} opacity={S.lin('card', 10)} />
        {DARTS.slice(0, nd).map((d, k) => <g key={k} transform={`translate(${cx + d.x * R} ${cy + d.y * R})`}><line x1={-8} y1={-8} x2={8} y2={8} stroke={d.in ? C.text : P.neg} strokeWidth={4} /><line x1={-8} y1={8} x2={8} y2={-8} stroke={d.in ? C.text : P.neg} strokeWidth={4} /></g>)}
      </Svg>
      <Illus x={420} y={250} o={S.lin('card', 10)} />
      <Lbl at="ring" d={10} x={cx} y={cy + 380} center c={P.prob} s={30}>approximately: inside the ring</Lbl>
      {nd ? <div style={{position: 'absolute', left: 1060, top: 560, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>{inside} / {nd} inside <span style={{fontFamily: FONT, fontSize: 30, color: P.prob}}>{nd >= 20 ? '→ probably' : ''}</span></div> : null}
      {S.on('pac') ? (
        <div style={{position: 'absolute', left: 1060, top: 660, display: 'flex', gap: 20, alignItems: 'baseline'}}>
          {[['P', 'probably'], ['A', 'approximately'], ['C', 'correct']].map(([l, w], i) => (
            <div key={l} style={{opacity: S.lin('pac', 8, i * 10), textAlign: 'center'}}><T s={84} w={800} c={P.prob} mono>{l}</T><T s={22} w={600} c={C.dim}>{w}</T></div>
          ))}
        </div>
      ) : null}
      <Lbl at="pac" d={30} x={1060} y={860} c={C.dim} s={22}>Valiant, 1984</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0402 Four strips (the video's only camera push-in)
const SW = 7; // strip width, in plot units (illustrative ε/4)
const strips: Rect[] = [[PAC_C[0], PAC_C[0] + SW, PAC_C[2], PAC_C[3]], [PAC_C[1] - SW, PAC_C[1], PAC_C[2], PAC_C[3]], [PAC_C[0], PAC_C[1], PAC_C[2], PAC_C[2] + SW], [PAC_C[0], PAC_C[1], PAC_C[3] - SW, PAC_C[3]]];
const inR = (q: Pt, r: Rect) => q[0] >= r[0] && q[0] <= r[1] && q[1] >= r[2] && q[1] <= r[3];
const firstHit = strips.map(st => PAC_SAMPLES.findIndex(q => inR(q, st)));
export const S0402: React.FC = () => {
  const S = useS();
  const p: Plot = {x: 260, y: 270, w: 620, h: 620};
  const n = S.on('rain') ? Math.min(PAC_SAMPLES.length, Math.floor((S.f - S.at('rain')) / 2) + 1) : 0;
  const allHit = firstHit.every(i => i >= 0 && i < n);
  const posSeen = PAC_SAMPLES.slice(0, n).filter(q => inR(q, PAC_C));
  const zoomIn = S.on('zoom') ? S.ease('zoom', 26) : 0, zoomOut = S.on('union') ? S.ease('union', 22) : 0;
  const z = 1 + 1.5 * interpolate(zoomIn - zoomOut, [0, 1], [0, 1], CL);
  const fx = px(p, PAC_C[0] + SW / 2), fy = py(p, 50);
  const N = S.on('stack') ? Math.min(40, Math.floor((S.f - S.at('stack')) / 2)) : 0;
  return (
    <>
      <H color={P.prob}>Four strips</H>
      <div style={{position: 'absolute', left: 0, top: 200, width: 960, height: 760, overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, top: -200, width: 1920, height: 1080, transformOrigin: `${fx}px ${fy}px`, transform: `scale(${z})`}}>
        <Svg>
          <Axes p={p} xl="" yl="" />
          <RectU p={p} r={PAC_C} c={P.truth} dash w={3} />
          {strips.map((st, i) => <RectU key={i} p={p} r={st} c={P.prob} fill={0.22 * S.lin('strips', 10, i * 6)} w={0} />)}
          {PAC_SAMPLES.slice(0, n).map((q, i) => <Mark key={i} x={px(p, q[0])} y={py(p, q[1])} pos={inR(q, PAC_C)} s={0.7} />)}
          {allHit && posSeen.length ? <RectU p={p} r={bbox(posSeen)} w={4} fill={0.06} /> : null}
          {strips.map((st, i) => firstHit[i] >= 0 && firstHit[i] < n ? <text key={'t' + i} x={(px(p, st[0]) + px(p, st[1])) / 2} y={(py(p, st[2]) + py(p, st[3])) / 2 + 8} textAnchor="middle" fill={P.pos} fontFamily={FONT} fontWeight={800} fontSize={28}>✓</text> : null)}
          {S.on('zoom') && !S.on('union') ? <g opacity={S.lin('zoom', 8, 20)}><circle cx={fx + 60} cy={py(p, 20)} r={8} fill={C.text} /><text x={fx + 76} y={py(p, 20) + 6} fill={C.text} fontFamily={MONO} fontSize={16}>missed</text></g> : null}
        </Svg>
      </div></div>
      <Lbl at="strips" d={10} x={1000} y={300} c={P.prob} s={28}>four strips, each with probability ε/4</Lbl>
      <Lbl at="rain" d={20} x={1000} y={350} c={C.text} s={26}>an example in every strip → S reaches into each</Lbl>
      <Lbl at="zoom" d={20} x={1000} y={430} c={C.text} s={34} mono>miss one strip: 1 − ε/4</Lbl>
      {S.on('stack') ? <div style={{position: 'absolute', left: 1000, top: 490, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>all {N} miss: (1 − ε/4)<sup>{N}</sup> = {Math.pow(1 - 0.1 / 4, N).toFixed(3)}</div> : null}
      <Lbl at="union" d={10} x={1000} y={580} c={P.prob} s={38} mono>4(1 − ε/4)ᴺ ≤ δ</Lbl>
      <Illus x={1000} y={650} t="ε = 0.1 for the numbers · illustration" o={S.lin('stack', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0403 The answer (the video's only self-rearranging equation)
export const S0403: React.FC = () => {
  const S = useS();
  const st = Math.min(3, S.on('morph') ? Math.floor((S.f - S.at('morph')) / 40) + 1 : 0);
  const lines = ['4(1 − ε/4)ᴺ ≤ δ', '4·e^(−εN/4) ≤ δ', 'N ≥ (4/ε) · ln(4/δ)'];
  const bars = ['b1', 'b2', 'b3'];
  const maxN = 400;
  return (
    <>
      <H color={P.prob}>The answer</H>
      <div style={{position: 'absolute', left: 160, top: 300, width: 900}}>
        {lines.slice(0, st).map((l, i) => {
          const last = i === st - 1;
          return <div key={i} style={{fontFamily: MONO, fontSize: last ? 52 : 34, fontWeight: 700, color: last ? (i === 2 ? P.prob : C.text) : C.dim, marginTop: 14, transform: `translateX(${last ? (1 - S.ease('morph', 16, i * 40)) * 60 : 0}px)`, opacity: last ? S.lin('morph', 10, i * 40) : 0.6}}>{l}</div>;
        })}
        {st >= 2 ? <div style={{marginTop: 18, fontFamily: FONT, fontSize: 22, color: C.dim}}>using 1 − x ≤ e^(−x)</div> : null}
      </div>
      {PAC_BARS.map((b, i) => {
        if (!S.on(bars[i])) return null;
        const g = S.ease(bars[i], 30), x = 1120 + i * 230, h = (b.n / maxN) * 520 * g;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: 880 - h, width: 150}}>
            <div style={{textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.text, marginBottom: 8}}>{Math.round(b.n * g)}</div>
            <div style={{height: h, borderRadius: '12px 12px 0 0', background: rgba(i === 0 ? P.prob : i === 1 ? C.gold : P.hyp, 0.8)}} />
          </div>
        );
      })}
      {PAC_BARS.map((b, i) => <Lbl key={i} at={bars[i]} x={1195 + i * 230} y={900} center c={C.dim} s={22}>{b.t}</Lbl>)}
      <Lbl at="b3" d={30} x={160} y={700} c={C.text} s={32}>error: linear · confidence: logarithmic</Lbl>
    </>
  );
};
