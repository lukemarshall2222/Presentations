// Chapters 4 to 6: more than two classes; losses and risks; when to say "I don't know".
import React from 'react';
import {scanlines} from '@remotion/effects/scanlines';
import {pageTurn} from '@remotion/effects/page-turn';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Chip, Ring, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, Plot, sx_, sy_, Axes, pathOf, ck, DIG_PRIOR, DIG_LIK, DIG_POST, EX, EX_R1, EX_R2, R1, R2, RREJ, T_23, T_HI, T_LO, SIG, XB_HALF, XB_23, XB_HI, XB_LO} from './_shared';

// ---------------------------------------------------------------- shared pieces
/** The loss table (recurring element 2): rows are actions, columns the true class. */
export const LossTable: React.FC<{x: number; y: number; heads: string[]; rows: {a: string; cells: React.ReactNode[]; hl?: boolean}[]; c0?: number; cw?: number; rh?: number; s?: number; o?: number; cellO?: (r: number, c: number) => number}> =
  ({x, y, heads, rows, c0 = 300, cw = 220, rh = 100, s = 34, o = 1, cellO}) => (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, color: C.text}}>
      <div style={{display: 'flex', height: 60}}>
        <div style={{width: c0}} />
        {heads.map(h => <div key={h} style={{width: cw, textAlign: 'center', fontSize: s * 0.7, fontWeight: 700, color: C.dim, alignSelf: 'flex-end', paddingBottom: 8}}>{h}</div>)}
      </div>
      {rows.map((r, i) => (
        <div key={i} style={{display: 'flex', height: rh, borderTop: `2px solid ${C.line}`, background: r.hl ? rgba(C.teal, 0.12) : undefined}}>
          <div style={{width: c0, display: 'flex', alignItems: 'center', fontSize: s * 0.82, fontWeight: 700, color: C.text}}>{r.a}</div>
          {r.cells.map((v, j) => (
            <div key={j} style={{width: cw - 10, margin: '8px 5px', borderRadius: 12, background: rgba(P.loss, 0.12), border: `2px solid ${rgba(P.loss, 0.55)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: P.loss, opacity: cellO ? cellO(i, j) : 1}}>{v}</div>
          ))}
        </div>
      ))}
    </div>
  );
/** The decision strip (recurring element 4): a coloured band under an axis. */
export const DStrip: React.FC<{p: Plot; y: number; segs: {a: number; b: number; c: string; t: string; hatch?: boolean}[]; o?: number; lo?: number; hi?: number; h?: number}> = ({p, y, segs, o = 1, lo = 0, hi = 1, h = 40}) => (
  <g opacity={o}>
    <defs><pattern id="hatch" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={12} height={12} fill={rgba(P.doubt, 0.12)} /><line x1={0} y1={0} x2={0} y2={12} stroke={rgba(P.doubt, 0.7)} strokeWidth={4} /></pattern></defs>
    {segs.map((s, i) => {
      const a = sx_(p, s.a, lo, hi), b = sx_(p, s.b, lo, hi);
      return (
        <g key={i}>
          <rect x={a} y={y} width={b - a} height={h} fill={s.hatch ? 'url(#hatch)' : rgba(s.c, 0.55)} stroke={s.c} strokeWidth={2} />
          <text x={(a + b) / 2} y={y + h + 32} textAnchor="middle" fill={s.c} fontFamily={FONT} fontWeight={700} fontSize={24}>{s.t}</text>
        </g>
      );
    })}
  </g>
);
/** Posterior curves (recurring element 3) along an input in [-3, 3]: class 1 (amber) on the left. */
export const PostCurves: React.FC<{p: Plot; o?: number; boundary?: number; ghost?: number; band?: [number, number]; bandO?: number}> = ({p, o = 1, boundary, ghost, band, bandO = 1}) => {
  const X = (v: number) => sx_(p, v, -3, 3);
  return (
    <g opacity={o}>
      <Axes p={p} xl="input x" />
      {band ? <rect x={X(band[0])} y={p.y} width={X(band[1]) - X(band[0])} height={p.h} fill="url(#hatch2)" opacity={bandO} /> : null}
      <defs><pattern id="hatch2" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={14} height={14} fill={rgba(P.doubt, 0.1)} /><line x1={0} y1={0} x2={0} y2={14} stroke={rgba(P.doubt, 0.55)} strokeWidth={4} /></pattern></defs>
      <line x1={p.x} y1={sy_(p, 0.5)} x2={p.x + p.w} y2={sy_(p, 0.5)} stroke={C.line} strokeWidth={2} strokeDasharray="6 8" />
      <path d={pathOf(p, SIG, -3, 3, 0, 1, 160, -3, 3)} fill="none" stroke={P.c1} strokeWidth={5} />
      <path d={pathOf(p, v => 1 - SIG(v), -3, 3, 0, 1, 160, -3, 3)} fill="none" stroke={P.c2} strokeWidth={5} />
      {ghost !== undefined ? <line x1={X(ghost)} y1={p.y - 10} x2={X(ghost)} y2={p.y + p.h} stroke={rgba(C.text, 0.35)} strokeWidth={3} strokeDasharray="8 8" /> : null}
      {boundary !== undefined ? <line x1={X(boundary)} y1={p.y - 10} x2={X(boundary)} y2={p.y + p.h} stroke={C.text} strokeWidth={4} strokeDasharray="10 8" /> : null}
      <text x={X(-2.6)} y={sy_(p, 0.75)} fill={P.c1} fontFamily={FONT} fontWeight={700} fontSize={24}>P(class 1 | x)</text>
      <text x={X(1.1)} y={sy_(p, 0.75)} fill={P.c2} fontFamily={FONT} fontWeight={700} fontSize={24}>P(class 2 | x)</text>
    </g>
  );
};
/** Risk lines against p = P(class 1 | x), risk 0..10. */
const RiskLines: React.FC<{p: Plot; d1?: number; d2?: number; rej?: number}> = ({p, d1 = 1, d2 = 1, rej}) => {
  const L = (f: (v: number) => number, k: number) => pathOf(p, f, 0, Math.max(0.001, k), 0, 10, 100, 0, 1);
  return (
    <g>
      <Axes p={p} yl="risk" />
      <text x={p.x + p.w - 60} y={p.y + p.h + 34} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>p = P(class 1 | x)</text>
      <path d={L(R1, d1)} fill="none" stroke={P.c1} strokeWidth={5} />
      <path d={L(R2, d2)} fill="none" stroke={P.c2} strokeWidth={5} />
      {rej !== undefined ? <path d={L(() => RREJ, rej)} fill="none" stroke={P.doubt} strokeWidth={5} strokeDasharray="12 8" /> : null}
      {[0, 0.5, 1].map(v => <text key={v} x={sx_(p, v, 0, 1)} y={p.y + p.h + 34} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{v === 0.5 ? '1/2' : v}</text>)}
      {[0, 5, 10].map(v => <text key={v} x={p.x - 16} y={sy_(p, v, 0, 10) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>{v}</text>)}
    </g>
  );
};

// ---------------------------------------------------------------- S0401 K classes (the stretching bar)
const SEVEN = 'M20,30 L120,30 Q110,60 80,110 Q62,140 58,160';
export const S0401: React.FC = () => {
  const S = useS();
  const t1 = S.ease('seven', 32), t2 = S.on('renorm') ? S.sp('renorm', 0, {damping: 12, stiffness: 110}) : 0;
  const W = 1600, X = 160, Y = 640;
  const w = DIG_PRIOR.map((p, i) => W * lerp(lerp(p, p * DIG_LIK[i] * 9, t1), DIG_POST[i], t2));
  const xs: number[] = []; let acc = X; for (const v of w) { xs.push(acc); acc += v; }
  const lift = S.on('check') ? S.sp('check') : 0;
  const stage = S.on('renorm') ? 'posteriors' : S.on('seven') ? 'prior × likelihood' : 'priors';
  return (
    <>
      <H color={P.prob}>Many classes</H>
      <Svg>
        <defs><clipPath id="frame"><rect x={0} y={0} width={1920} height={1080} /></clipPath></defs>
        {S.on('chips') ? w.map((v, i) => (
          <g key={i} opacity={S.lin('chips', 10, i * 2)}>
            <rect x={xs[i]} y={Y} width={Math.max(0, v - 3)} height={90} rx={6} fill={rgba(i === 7 && S.on('check') ? C.gold : P.prob, i % 2 ? 0.55 : 0.8)} stroke={i === 7 && S.on('check') ? C.gold : P.prob} strokeWidth={2} />
            {v > 46 ? <text x={xs[i] + v / 2} y={Y + 58} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={30}>{i}</text> : null}
            <line x1={X + (i + 0.5) * 160} y1={Y - 82 - (i === 7 ? lift * 34 : 0)} x2={xs[i] + v / 2} y2={Y - 4} stroke={rgba(C.dim, 0.6)} strokeWidth={2} />
          </g>
        )) : null}
      </Svg>
      {DIG_PRIOR.map((_, i) => (
        <In key={i} at="chips" d={i * 2} x={X + (i + 0.5) * 160 - 34} y={Y - 160 - (i === 7 ? lift * 34 : 0)} w={68} from="pop">
          <div style={{width: 68, height: 68, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 38, color: i === 7 && S.on('check') ? C.bg : C.text, background: i === 7 && S.on('check') ? C.gold : C.panel2, border: `2px solid ${C.line}`}}>{i}</div>
        </In>
      ))}
      {S.on('check') ? <div style={{position: 'absolute', left: X + 7.5 * 160 + 40, top: Y - 210 - lift * 34}}>{ck(lift, C.gold, 52)}</div> : null}
      <Txt x={160} y={Y + 120} c={P.prob} s={34} w={800}>{stage}</Txt>
      <Lbl at="chips" d={20} x={160} y={Y + 170} c={C.dim} s={26}>each segment: one class's share</Lbl>
      <In at="seven" x={1560} y={250} w={200} from="pop">
        <div style={{width: 200, height: 170, borderRadius: 16, background: '#eef1f8', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width={150} height={180} viewBox="0 0 150 180"><path d={SEVEN} fill="none" stroke="#1a2140" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </In>
      <Illus x={1560} y={436} o={S.lin('seven', 10)} />
      <Lbl at="renorm" d={10} x={1060} y={Y + 120} c={C.dim} s={28}>÷ the same total for every class</Lbl>
      <Lbl at="check" d={8} x={160} y={950} c={C.gold} s={34}>Bayes' classifier: choose the highest posterior</Lbl>
      <Illus x={1300} y={Y + 176} o={S.lin('chips', 10)} t="for example" />
    </>
  );
};

// ---------------------------------------------------------------- S0501 Not all mistakes cost the same (price tags)
type TagDef = {x: number; cue: string; d: number; label: string[]; cost: string; big: number};
const TAGS: TagDef[] = [
  {x: 260, cue: 'tags', d: 0, label: ['accept an applicant', 'who defaults'], cost: '−$$$', big: 1},
  {x: 560, cue: 'tags', d: 14, label: ["turn away a customer", "who'd repay"], cost: '−$', big: 0.45},
  {x: 900, cue: 'more', d: 0, label: ['missed', 'disease'], cost: '−$$$$', big: 1.25},
  {x: 1160, cue: 'more', d: 10, label: ['needless', 'test'], cost: '−$', big: 0.4},
  {x: 1460, cue: 'more', d: 20, label: ['missed', 'earthquake'], cost: '−$$$$', big: 1.25},
  {x: 1720, cue: 'more', d: 30, label: ['needless', 'evacuation'], cost: '−$', big: 0.4},
];
export const S0501: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={P.loss}>Not all mistakes cost the same</H>
      <Svg>
        <line x1={150} y1={300} x2={1800} y2={300} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
        {TAGS.map((t, i) => {
          if (!S.on(t.cue, t.d)) return null;
          const k = S.f - S.at(t.cue, t.d);
          const ang = 15 * Math.exp(-k / 22) * Math.cos(k * 0.2);
          const w = 120 + 110 * t.big, h = 70 + 70 * t.big, L = 190;
          return (
            <g key={i} transform={`rotate(${ang} ${t.x} 300)`} opacity={clamp01(k / 6)}>
              <line x1={t.x} y1={300} x2={t.x} y2={300 + L} stroke={C.dim} strokeWidth={2.5} />
              <path d={`M${t.x - w / 2},${300 + L + 18} L${t.x - 14},${300 + L} L${t.x + 14},${300 + L} L${t.x + w / 2},${300 + L + 18} L${t.x + w / 2},${300 + L + h} L${t.x - w / 2},${300 + L + h} Z`} fill={rgba(P.loss, 0.2)} stroke={P.loss} strokeWidth={4} strokeLinejoin="round" />
              <circle cx={t.x} cy={300 + L + 14} r={5} fill={C.bg} stroke={P.loss} strokeWidth={2} />
              <text x={t.x} y={300 + L + h / 2 + 18 + 12 * t.big} textAnchor="middle" fill={P.loss} fontFamily={MONO} fontWeight={700} fontSize={30 + 26 * t.big}>{t.cost}</text>
              {t.label.map((l, j) => <text key={j} x={t.x} y={300 + L + h + 48 + j * 36} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={30}>{l}</text>)}
            </g>
          );
        })}
      </Svg>
      <Lbl at="tags" d={10} x={150} y={250} c={C.dim} s={26}>the bank</Lbl>
      <Lbl at="more" x={840} y={250} c={C.dim} s={26}>medicine · earthquakes</Lbl>
      <Illus x={1560} y={940} o={S.lin('more', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0502 Actions and losses (falling blocks)
export const S0502: React.FC = () => {
  const S = useS();
  const tx = 1080, tw = 220; // trays
  const rows = [{y: 440 + 60, r: EX_R1, from: [740, 500]}, {y: 440 + 160, r: EX_R2, from: [520, 600]}];
  const U = 42; // px per unit of risk
  const block = (i: number) => {
    const r = rows[i];
    const t = clamp01((S.f - S.at('drop') - i * 16) / 26);
    const h = r.r * U, w = 150;
    const x = lerp(r.from[0], tx + (tw - w) / 2 + w / 2, t) - w / 2;
    const yb = r.y + 46; // tray floor
    const y = lerp(r.from[1] - h / 2, yb - h, t) - 220 * 4 * t * (1 - t);
    return {x, y, w, h, t};
  };
  const winO = S.lin('win', 12);
  return (
    <>
      <H color={P.loss}>Actions and losses</H>
      <LossTable x={160} y={380} heads={['truth: class 1', 'truth: class 2']} c0={300} cw={230} rh={100}
        rows={[{a: 'α₁: choose class 1', cells: ['0', `λ₁₂ = ${EX.l12}`]}, {a: 'α₂: choose class 2', cells: [`λ₂₁ = ${EX.l21}`, '0'], hl: S.on('win')}]} />
      <Illus x={160} y={640} o={S.lin('table', 10)} t="losses for example" />
      {S.on('bar') ? <>
        <In at="bar" x={470} y={300} w={220}><Chip color={P.c1} size={24} mono>P(1|x) = {EX.p1}</Chip></In>
        <In at="bar" d={6} x={700} y={300} w={220}><Chip color={P.c2} size={24} mono>P(2|x) = {(1 - EX.p1).toFixed(1)}</Chip></In>
      </> : null}
      <Svg>
        {rows.map((r, i) => (
          <g key={i} opacity={S.lin('drop', 10)}>
            <path d={`M${tx},${r.y - 50} L${tx},${r.y + 46} L${tx + tw},${r.y + 46} L${tx + tw},${r.y - 50}`} fill="none" stroke={C.slate} strokeWidth={4} />
          </g>
        ))}
        {S.on('drop') ? [0, 1].map(i => { const b = block(i); return S.f >= S.at('drop') + i * 16 ? <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx={6} fill={rgba(P.loss, 0.7)} stroke={P.loss} strokeWidth={3} /> : null; }) : null}
        {S.on('win') ? <rect x={tx + 12} y={rows[1].y + 46 - EX_R2 * U - 14} width={tw - 24} height={EX_R2 * U + 22} rx={10} fill="none" stroke={C.teal} strokeWidth={5} opacity={winO} /> : null}
      </Svg>
      <Lbl at="drop" d={30} x={tx + tw + 30} y={rows[0].y - 10} c={P.loss} s={30} mono>R(α₁|x) = {EX.l12} × {(1 - EX.p1).toFixed(1)} = {EX_R1.toFixed(1)}</Lbl>
      <Lbl at="drop" d={46} x={tx + tw + 30} y={rows[1].y - 10} c={P.loss} s={30} mono>R(α₂|x) = {EX.l21} × {EX.p1} = {EX_R2.toFixed(1)}</Lbl>
      <Lbl at="drop" d={10} x={tx} y={rows[0].y - 110} c={C.dim} s={24}>each block: loss × posterior</Lbl>
      <Lbl at="win" d={8} x={tx} y={rows[1].y + 90} c={C.teal} s={32}>least risk: take this action</Lbl>
      <In at="drop" d={60} x={160} y={800} w={1500}><T s={34} w={700} mono c={C.text}>R(αᵢ|x) = Σₖ λᵢₖ P(Cₖ|x)</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0503 0/1 loss (the scissors)
const REAL = [['0', '2', '5'], ['10', '0', '1'], ['3', '8', '0']];
const POST3 = [0.5, 0.3, 0.2];
export const S0503: React.FC = () => {
  const S = useS();
  const cell = (r: number, c: number) => S.on('real') && r !== c ? REAL[r][c] : S.on('paint', r === c ? 0 : 20) ? (r === c ? '0' : '1') : 'λ';
  const cellO = (r: number, c: number) => S.on('real') && r !== c ? 0.4 + 0.6 * S.lin('real', 10, (r * 3 + c) * 3) : S.on('paint', r === c ? 0 : 20) ? 0.4 + 0.6 * S.lin('paint', 10, r === c ? 0 : 20) : 0.5;
  const bx = 1040, bw = 720, by = 460;
  const cut = S.on('cut') ? S.ease('cut', 20) : 0;
  const away = S.on('cut') ? S.ease('cut', 22, 22) : 0;
  const segX = [bx, bx + POST3[0] * bw, bx + (POST3[0] + POST3[1]) * bw];
  return (
    <>
      <H color={P.loss}>The special case: zero-one loss</H>
      <LossTable x={140} y={330} heads={['truth: 1', 'truth: 2', 'truth: 3']} c0={260} cw={170} rh={96} s={34}
        rows={[0, 1, 2].map(r => ({a: `choose ${r + 1}`, cells: [0, 1, 2].map(c => cell(r, c)), hl: r === 0 && S.on('cut')}))} cellO={cellO} />
      <Svg>
        {S.on('cut') ? <g>
          {POST3.map((p, i) => (
            <g key={i} transform={i === 0 ? `translate(${-160 * away} ${60 * away})` : undefined} opacity={i === 0 ? 1 - away : 1}>
              <rect x={segX[i]} y={by} width={p * bw - 3} height={90} rx={6} fill={rgba([P.c1, P.c2, P.c3][i], 0.7)} stroke={[P.c1, P.c2, P.c3][i]} strokeWidth={3} />
              <text x={segX[i] + (p * bw) / 2} y={by + 58} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={30}>{p}</text>
            </g>
          ))}
          {/* scissors moving down the boundary */}
          <g transform={`translate(${segX[1]} ${lerp(by - 80, by + 120, cut)})`} opacity={1 - away}>
            <circle cx={-14} cy={-34} r={12} fill="none" stroke={C.text} strokeWidth={4} />
            <circle cx={14} cy={-34} r={12} fill="none" stroke={C.text} strokeWidth={4} />
            <line x1={-8} y1={-24} x2={10} y2={22} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
            <line x1={8} y1={-24} x2={-10} y2={22} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
          </g>
          {cut > 0 ? <line x1={segX[1]} y1={by - 10} x2={segX[1]} y2={lerp(by - 10, by + 100, cut)} stroke={C.text} strokeWidth={3} strokeDasharray="6 6" /> : null}
        </g> : null}
      </Svg>
      <Lbl at="cut" x={bx} y={by - 70} c={C.dim} s={26}>posteriors of one input, for example</Lbl>
      <Lbl at="cut" d={40} x={bx} y={by + 120} c={P.loss} s={32} mono>R(α₁|x) = 1 − P(C₁|x) = 0.5</Lbl>
      <Lbl at="cut" d={46} x={bx} y={by + 170} c={C.dim} s={26}>everything except class 1's own share</Lbl>
      <In at="check" x={1040} y={780} w={760}><Chip color={C.gold} size={32}>✓ the Bayes' classifier again: the most probable class</Chip></In>
      <Lbl at="real" d={20} x={140} y={720} c={P.loss} s={30}>real losses: rarely symmetric</Lbl>
      <Illus x={140} y={770} o={S.lin('real', 10, 20)} t="values for example" />
    </>
  );
};

// ---------------------------------------------------------------- S0504 Pause: how sure is sure enough? (crossing lines)
export const S0504: React.FC = () => {
  const S = useS();
  const RP: Plot = {x: 1020, y: 300, w: 740, h: 400};
  const PC: Plot = {x: 160, y: 340, w: 700, h: 380};
  const d1 = S.ease('plot', 22), d2 = S.ease('plot', 22, 12);
  const knob = S.on('plot') ? clamp01((S.f - S.at('plot', 36)) / 70) : 0;
  const env = (v: number) => Math.min(R1(v), R2(v));
  const leftO = 1 - S.lin('curves', 14);
  const mv = S.ease('move', 30);
  const bnd = S.on('curves') ? lerp(XB_HALF, XB_23, mv) : undefined;
  return (
    <>
      <H color={P.loss}>How sure is sure enough?</H>
      <Ring x={1740} y={200} />
      <div style={{opacity: leftO}}>
        <LossTable x={140} y={320} heads={['truth: 1', 'truth: 2']} c0={300} cw={190} rh={92} s={36}
          rows={[{a: 'α₁: choose 1', cells: ['0', '10']}, {a: 'α₂: choose 2', cells: ['5', '0']}]} />
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={200} y1={720} x2={820} y2={720} stroke={C.line} strokeWidth={8} strokeLinecap="round" />
          <circle cx={S.on('plot') ? lerp(200, 820, knob * (2 / 3)) : 510} cy={720} r={30} fill={C.panel2} stroke={C.gold} strokeWidth={5} />
          <text x={S.on('plot') ? lerp(200, 820, knob * (2 / 3)) : 510} y={732} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30}>{S.on('cross') ? '' : '?'}</text>
        </svg>
        <Txt x={200} y={770} c={C.dim} s={26}>P(class 1 | x): from 0 to 1</Txt>
        <Lbl at="q" d={20} x={140} y={860} c={C.gold} s={38}>how probable must class 1 be?</Lbl>
      </div>
      <Svg>
        {S.on('plot') ? <g>
          <RiskLines p={RP} d1={d1} d2={d2} />
          {knob > 0 ? <path d={pathOf(RP, env, 0, Math.max(0.001, knob), 0, 10, 120, 0, 1)} fill="none" stroke={C.text} strokeWidth={10} opacity={0.55} /> : null}
          {knob > 0 && knob < 1 ? <line x1={sx_(RP, knob, 0, 1)} y1={RP.y} x2={sx_(RP, knob, 0, 1)} y2={RP.y + RP.h} stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" /> : null}
        </g> : null}
        {S.on('cross') ? <g opacity={S.lin('cross', 8)} transform={`translate(0 ${-30 * (1 - S.sp('cross'))})`}>
          <line x1={sx_(RP, T_23, 0, 1)} y1={sy_(RP, R1(T_23), 0, 10)} x2={sx_(RP, T_23, 0, 1)} y2={sy_(RP, R1(T_23), 0, 10) - 70} stroke={C.text} strokeWidth={4} />
          <circle cx={sx_(RP, T_23, 0, 1)} cy={sy_(RP, R1(T_23), 0, 10) - 78} r={14} fill={C.gold} />
          <circle cx={sx_(RP, T_23, 0, 1)} cy={sy_(RP, R1(T_23), 0, 10)} r={8} fill={C.text} />
        </g> : null}
        {S.on('strip') ? <DStrip p={RP} y={RP.y + RP.h + 70} o={S.lin('strip', 12)} segs={[{a: 0, b: T_23, c: P.c2, t: 'choose class 2'}, {a: T_23, b: 1, c: P.c1, t: 'choose class 1'}]} /> : null}
        {S.on('curves') ? <PostCurves p={PC} o={S.lin('curves', 14, 6)} boundary={bnd} ghost={S.on('move') ? XB_HALF : undefined} /> : null}
      </Svg>
      <Lbl at="plot" d={14} x={sx_(RP, 0.16, 0, 1)} y={RP.y - 44} c={P.c1} s={26} mono>α₁: 10 × (1 − p)</Lbl>
      <Lbl at="plot" d={26} x={sx_(RP, 0.66, 0, 1)} y={RP.y - 44} c={P.c2} s={26} mono>α₂: 5 × p</Lbl>
      <Lbl at="cross" d={6} x={sx_(RP, T_23, 0, 1) + 26} y={sy_(RP, R1(T_23), 0, 10) - 104} c={C.gold} s={34} mono>p = 2/3</Lbl>
      <Lbl at="move" d={12} x={sx_(PC, XB_HALF, -3, 3) + 14} y={PC.y + PC.h + 50} c={C.dim} s={24}>equal costs: 1/2</Lbl>
      <Lbl at="move" d={24} x={PC.x} y={PC.y + PC.h + 90} c={P.c1} s={26}>wrongly choosing class 1 costs double: 2/3</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0601 Reject (the reader's scanlines)
const Envelope: React.FC<{x: number; y: number; w?: number; code?: string; hl?: number; o?: number}> = ({x, y, w = 420, code = '97405', hl, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: w * 0.6, opacity: o, borderRadius: 12, background: '#eef1f8', boxShadow: '0 14px 30px rgba(0,0,0,0.4)', overflow: 'hidden'}}>
    <svg width={w} height={w * 0.6} style={{position: 'absolute', left: 0, top: 0}}><path d={`M0,0 L${w / 2},${w * 0.28} L${w},0`} fill="none" stroke="#c5cbe0" strokeWidth={3} /></svg>
    <div style={{position: 'absolute', left: w * 0.12, bottom: w * 0.08, display: 'flex', gap: w * 0.03}}>
      {code.split('').map((d, i) => <span key={i} style={{fontFamily: FONT, fontStyle: 'italic', fontWeight: 600, fontSize: w * 0.13, color: '#1a2140', padding: '0 4px', borderRadius: 6, background: hl === i ? rgba(C.gold, 0.6) : undefined}}>{d}</span>)}
    </div>
  </div>
);
export const S0601: React.FC = () => {
  const S = useS();
  const lam = S.on('l1', 70) ? lerp(1, 0.1, S.ease('l1', 24, 70)) : S.on('l1') ? lerp(0, 1, S.ease('l1', 24)) : S.on('l0') ? lerp(0.1, 0, S.ease('l0', 20)) : 0.1;
  const thr = 1 - lam;
  const mX = 1460, mY = 290, mH = 300;
  const chute = S.ease('chute', 30, 20), sorted = S.ease('chute', 30);
  return (
    <>
      <H color={P.doubt}>A third option: reject</H>
      <Envelope x={120} y={300} code="97405" hl={S.on('chute') ? 3 : S.on('env') ? 1 : undefined} />
      <Illus x={120} y={570} o={S.lin('env', 10)} />
      <Fx x={620} y={290} w={760} h={280} effects={[scanlines({amount: 0.45, spacing: 5, thickness: 2, offset: (S.f * 0.6) % 5})]}>
        <div style={{width: 760, height: 280, background: '#0b2a24', borderRadius: 18, border: '4px solid #1f6b58', boxSizing: 'border-box', padding: '26px 34px', fontFamily: MONO, fontSize: 52, fontWeight: 700, color: '#7dffd8', lineHeight: 1.6}}>
          {S.on('env', 20) ? <div>7: 0.97 → sort</div> : null}
          {S.on('chute') ? <div style={{color: '#ffe08a'}}>4: 0.52 → ?</div> : null}
        </div>
      </Fx>
      {/* the two envelopes leaving the reader */}
      {S.on('chute') ? <Envelope x={lerp(820, 1585, sorted)} y={lerp(560, 690, sorted)} w={170} code="7" o={1} /> : null}
      {S.on('chute') ? <Envelope x={lerp(820, 640, chute)} y={lerp(560, 830, chute)} w={170} code="4" o={1} /> : null}
      <Svg>
        {S.on('chute') ? <g opacity={S.lin('chute', 10)}>
          <path d="M600,820 L600,960 L920,960 L920,820" fill="none" stroke={P.hum} strokeWidth={5} />
          <path d="M1550,680 L1550,820 L1800,820 L1800,680" fill="none" stroke={C.green} strokeWidth={5} />
          <g transform="translate(950 880)"><path d="M0,0 Q10,-40 30,-44 L36,-10 L52,-50 Q60,-52 60,-40 L50,0 L70,-32 Q78,-30 74,-20 L60,20 Q40,50 10,40 Z" fill={rgba(P.hum, 0.5)} stroke={P.hum} strokeWidth={3} /></g>
        </g> : null}
        {S.on('meter') ? <g opacity={S.lin('meter', 10)}>
          <rect x={mX} y={mY} width={46} height={mH} rx={10} fill={C.panel} stroke={C.line} strokeWidth={3} />
          <rect x={mX + 4} y={mY + mH * (1 - 0.52)} width={38} height={mH * 0.52 - 4} rx={6} fill={rgba('#ffe08a', 0.6)} />
          <line x1={mX - 16} y1={mY + mH * (1 - thr)} x2={mX + 62} y2={mY + mH * (1 - thr)} stroke={P.doubt} strokeWidth={5} />
          <line x1={1580} y1={440} x2={1800} y2={440} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
          <circle cx={1580 + 220 * lam} cy={440} r={16} fill={C.gold} />
        </g> : null}
      </Svg>
      <Lbl at="chute" d={34} x={600} y={980} c={P.hum} s={24}>a person reads it</Lbl>
      <Lbl at="chute" d={20} x={1560} y={834} c={C.green} s={24}>sorted</Lbl>
      <Lbl at="meter" d={6} x={mX + 66} y={mY + mH * (1 - thr) - 18} c={P.doubt} s={26} mono>1 − λ</Lbl>
      <Lbl at="meter" d={6} x={1580} y={466} c={C.gold} s={26} mono>λ = {lam.toFixed(2)}</Lbl>
      <Lbl at="meter" d={10} x={mX - 20} y={mY - 44} c={C.dim} s={22}>top posterior</Lbl>
      <In at="chips" x={1080} y={620} w={420}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start'}}>
          <Chip color={C.green} size={26}>right: 0</Chip><Chip color={P.loss} size={26}>wrong: 1</Chip><Chip color={P.doubt} size={26}>reject: λ</Chip>
        </div>
      </In>
      <In at="meter" d={20} x={1080} y={790} w={440}><T s={28} w={700}>choose if the top posterior &gt; 1 − λ; otherwise reject</T></In>
      {S.on('l0') && !S.on('l1') ? <Txt x={1080} y={900} width={440} c={C.dim} s={24} o={S.lin('l0', 10, 10)}>λ = 0: every envelope goes to the person</Txt> : null}
      {S.on('l1') && !S.on('l1', 70) ? <Txt x={1080} y={900} width={440} c={C.dim} s={24} o={S.lin('l1', 10, 10)}>λ = 1 or more: none does</Txt> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0602 Three regions (page turn)
export const S0602: React.FC = () => {
  const S = useS();
  const t = S.lin('turn', 60, 8);
  const RP: Plot = {x: 1020, y: 300, w: 740, h: 340};
  const PC: Plot = {x: 160, y: 690, w: 640, h: 220};
  const env = (v: number) => Math.min(R1(v), R2(v), RREJ);
  const desk = S.on('desks') ? S.f - S.at('desks') : 0;
  const envX = desk ? (desk < 30 ? lerp(1080, 1300, desk / 30) : desk < 60 ? lerp(1300, 1560, (desk - 30) / 30) : 1560) : 1080;
  const table3 = <LossTable x={24} y={0} heads={['truth: 1', 'truth: 2']} c0={260} cw={170} rh={78} s={32} rows={[{a: 'α₁: choose 1', cells: ['0', '10']}, {a: 'α₂: choose 2', cells: ['5', '0']}, {a: 'αᵣ: reject', cells: ['1', '1']}]} />;
  const table2 = <div style={{width: 640, height: 340, background: C.panel, borderRadius: 18, border: `2px solid ${C.line}`, boxSizing: 'border-box', position: 'relative', paddingLeft: 14}}><LossTable x={24} y={0} heads={['truth: 1', 'truth: 2']} c0={260} cw={170} rh={78} s={32} rows={[{a: 'α₁: choose 1', cells: ['0', '10']}, {a: 'α₂: choose 2', cells: ['5', '0']}]} /></div>;
  return (
    <>
      <H color={P.doubt}>Three regions</H>
      <div style={{position: 'absolute', left: 140, top: 300, width: 640, height: 340, background: C.panel, borderRadius: 18, border: `2px solid ${C.line}`, boxSizing: 'border-box', paddingLeft: 14}}>{table3}</div>
      {t < 1 ? <Fx x={140} y={300} w={640} h={340} effects={t > 0 ? [pageTurn({foldPosition: [lerp(1.2, -0.5, t), lerp(1.2, -0.5, t)], foldDirection: 315, foldRadius: 70, paperColor: '#1b2444', backPageOpacity: 0.2})] : []}>{table2}</Fx> : null}
      <Svg>
        {S.on('flat') ? <g opacity={S.lin('flat', 12)}>
          <RiskLines p={RP} rej={S.ease('flat', 20)} />
        </g> : null}
        {S.on('band') ? <path d={pathOf(RP, env, 0, Math.max(0.001, S.ease('band', 30)), 0, 10, 200, 0, 1)} fill="none" stroke={C.teal} strokeWidth={9} /> : null}
        {S.on('band') ? <DStrip p={RP} y={RP.y + RP.h + 64} o={S.lin('band', 12, 26)} segs={[{a: 0, b: T_LO, c: P.c2, t: 'class 2'}, {a: T_LO, b: T_HI, c: P.doubt, t: 'reject', hatch: true}, {a: T_HI, b: 1, c: P.c1, t: 'class 1'}]} /> : null}
        {S.on('doubt') ? <PostCurves p={PC} o={S.lin('doubt', 12)} band={[XB_HI, XB_LO]} bandO={S.lin('doubt', 12, 14)} /> : null}
        {S.on('desks') ? <g opacity={S.lin('desks', 10)}>
          {[[1040, 160, 'reader 1'], [1270, 200, 'reader 2'], [1530, 240, 'person']].map(([x, w, t], i) => (
            <g key={i}>
              <rect x={x as number} y={930 - 40 - i * 10} width={w as number} height={50 + i * 10} rx={8} fill={rgba(i === 2 ? P.hum : C.slate, 0.22)} stroke={i === 2 ? P.hum : C.slate} strokeWidth={3} />
              <text x={(x as number) + (w as number) / 2} y={966} textAnchor="middle" fill={i === 2 ? P.hum : C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>{t}</text>
            </g>
          ))}
          <rect x={envX} y={828} width={60} height={38} rx={5} fill="#eef1f8" />
        </g> : null}
      </Svg>
      <Lbl at="flat" d={10} x={sx_(RP, 0.86, 0, 1)} y={sy_(RP, 1, 0, 10) - 70} c={P.doubt} s={24} mono>αᵣ: 1</Lbl>
      <Lbl at="band" d={36} x={RP.x + 300} y={RP.y - 60} c={C.teal} s={28}>the least risk at each p</Lbl>
      <Lbl at="doubt" d={20} x={sx_(PC, (XB_HI + XB_LO) / 2, -3, 3) - 40} y={PC.y + PC.h + 46} c={P.doubt} s={28}>doubt</Lbl>
      <Lbl at="desks" d={14} x={1040} y={790} c={C.dim} s={24}>a cascade: costlier, more accurate</Lbl>
    </>
  );
};
