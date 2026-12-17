// Chapters 3 and 4: missing values; the multivariate normal.
import React from 'react';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {gridlines} from '@remotion/effects/gridlines';
import {longShadows} from '@remotion/effects/long-shadows';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Chip, Ring, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, V2, M2, Pl, toS, ellipsePath, CLOUD, SIG, A_PT, B_PT, DA, DB, PlaneAxes, Dots, TABLE, HOLES, HOLE_ROWS, MEAN_AGE, MEAN_INC, MODE_MS, fmtK, JANE, npdf, eig2} from './_shared';
import {ColdPlane, PL0} from './a';

// ---------------------------------------------------------------- the customer table with holes (S0301, S0302)
const TX = 120, TY = 300, RH = 62, CW = [150, 220, 220];
const colX = (k: number) => TX + CW.slice(0, k).reduce((a, b) => a + b, 0);
const isHole = (i: number, k: number) => HOLES.some(h => h[0] === i && h[1] === k);
const FILL = [String(Math.round(MEAN_AGE)), MODE_MS, fmtK(MEAN_INC)];

// ---------------------------------------------------------------- S0301 Filling the gaps
export const S0301: React.FC = () => {
  const S = useS();
  const W = CW.reduce((a, b) => a + b, 0);
  // concertina: rows with holes fold shut, then open again
  const shut = S.ease('drop', 20, 10) * (1 - S.ease('drop', 20, 80));
  const rowH = (i: number) => (HOLE_ROWS.includes(i) ? RH * (1 - shut) : RH);
  const rowY = (i: number) => TY + 56 + Array.from({length: i}, (_, k) => rowH(k)).reduce((a, b) => a + b, 0);
  const patch = (k: number) => S.on('patch') ? S.sp('patch', k * 6) : 0;
  const REG: [number, number] = [1, 2];       // the hole filled by regression: row 1's income
  const guesses = ['60,000', '71,000', '74,000', '74,000'];
  const loopN = S.on('loop') ? Math.min(3, Math.floor((S.f - S.at('loop')) / 26)) : 0;
  return (
    <>
      <H color={C.red}>Filling the gaps</H>
      {['age', 'marital status', 'yearly income'].map((h, k) => <Txt key={h} x={colX(k) + 16} y={TY + 10} c={C.dim} s={24}>{h}</Txt>)}
      {TABLE.map((r, i) => {
        const h = rowH(i), y = rowY(i);
        if (h < 6) return <div key={i} style={{position: 'absolute', left: TX, top: y - 2, width: W, height: 4, background: rgba(C.red, 0.6), borderRadius: 2}} />;
        return (
          <div key={i} style={{position: 'absolute', left: TX, top: y, width: W, height: h - 6, borderRadius: 8, overflow: 'hidden', background: rgba('#eef1f8', 0.07), border: `1.5px solid ${rgba('#b9c2dc', 0.4)}`, color: C.text}}>
            {r.map((v, k) => {
              const hole = isHole(i, k);
              const regHole = i === REG[0] && k === REG[1];
              const text = hole ? (regHole && S.on('reg') ? guesses[loopN] : patch(k) > 0.5 ? FILL[k] : '') : v;
              return <div key={k} style={{position: 'absolute', left: colX(k) - TX + 16, top: (h - 6) / 2 - 16, fontFamily: k === 1 ? FONT : MONO, fontSize: 26, fontWeight: 600, color: hole ? (regHole && S.on('reg') ? C.violet : C.gold) : C.text}}>{text}</div>;
            })}
          </div>
        );
      })}
      {/* the torn holes */}
      {!S.on('patch') ? <Fx x={0} y={0} w={1000} h={900} effects={[roughenEdges({amount: 1, border: 14, scale: 0.12, seed: 3})]}>
        {HOLES.map(([i, k]) => <div key={`${i}${k}`} style={{position: 'absolute', left: colX(k) + 4, top: rowY(i) + 4, width: CW[k] - 14, height: rowH(i) - 14, background: '#4a1d2a', border: `3px solid ${C.red}`, opacity: rowH(i) > 10 ? 1 : 0}} />)}
      </Fx> : null}
      {/* stitched patches */}
      {HOLES.map(([i, k]) => S.on('patch') ? <div key={`p${i}${k}`} style={{position: 'absolute', left: colX(k) + 4, top: rowY(i) + 4, width: CW[k] - 14, height: RH - 14, borderRadius: 6, border: `3px dashed ${i === REG[0] && k === REG[1] && S.on('reg') ? C.violet : C.gold}`, opacity: patch(k), transform: `scale(${0.8 + 0.2 * patch(k)})`}} /> : null)}
      <Lbl at="drop" d={14} x={TX + W + 30} y={TY + 300} c={C.red} s={26}>3 of 8 rows lost</Lbl>
      <Lbl at="patch" d={10} x={TX} y={TY + 56 + 8 * RH + 20} c={C.gold} s={26}>average, or most common value</Lbl>
      {/* regression arrows and the loop */}
      <Svg>
        <Arrow at="reg" d={6} x1={colX(0) + 50} y1={rowY(1) + 6} x2={colX(2) + 30} y2={rowY(1) + 6} bend={-34} color={C.violet} w={4} />
        {S.on('loop') ? <g opacity={S.lin('loop', 8) * (loopN < 3 ? 1 : 1 - S.lin('loop', 10, 80))}>
          <path d={`M${TX + W + 50},${TY + 120} a60,60 0 1 1 0.1,0`} fill="none" stroke={C.violet} strokeWidth={5} strokeDasharray="300 400" strokeDashoffset={-((S.f - S.at('loop')) * 14) % 700} />
        </g> : null}
      </Svg>
      <Lbl at="reg" d={10} x={TX + W + 30} y={TY + 220} c={C.violet} s={24}>predicted from the row</Lbl>
      <Lbl at="loop" d={6} x={TX + W + 130} y={TY + 100} c={C.violet} s={24} mono>repeat until stable</Lbl>
      {/* Jane */}
      {S.on('jane') ? <div style={{opacity: S.lin('jane', 12)}}>
        <Txt x={1230} y={300} c={C.dim} s={24}>gender</Txt><Txt x={1440} y={300} c={C.dim} s={24}>name</Txt>
        {JANE.map((r, i) => {
          const last = i === JANE.length - 1, fill = last && S.on('jane', 50);
          return (
            <div key={i} style={{position: 'absolute', left: 1210, top: 350 + i * 56, width: 420, height: 48, borderRadius: 8, background: rgba('#eef1f8', 0.07), border: `1.5px solid ${rgba('#b9c2dc', 0.4)}`, color: C.text}}>
              {r.map((v, k) => <div key={k} style={{position: 'absolute', left: 20 + k * 210, top: 8, width: 180, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: last ? C.gold : C.text, borderRadius: 6, border: fill ? `3px dashed ${C.gold}` : undefined, paddingLeft: fill ? 8 : 0}}>{last ? (fill ? (k === 0 ? 'male' : 'Jane') : '') : v}</div>)}
            </div>
          );
        })}
      </div> : null}
      <Lbl at="jane" d={56} x={1650} y={350 + 6 * 56 + 2} c={C.red} s={40}>?</Lbl>
      <Lbl at="jane" d={64} x={1210} y={350 + 7 * 56 + 14} c={C.red} s={26}>a man called Jane</Lbl>
      <Illus x={1660} y={300} o={S.lin('jane', 10)} />
      <Illus x={TX + W - 170} y={TY - 40} t="for example" o={S.lin('holes', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0302 When missing is the message
export const S0302: React.FC = () => {
  const S = useS();
  const p = S.ease('lift', 34, 6);
  const fx = 200, fy = 360;
  const from: V2 = [fx + 230, fy + 3 * 92 + 54], to: V2 = [1420, 560];
  const x = lerp(from[0], to[0], p), y = lerp(from[1], to[1], p) - 140 * Math.sin(Math.PI * p);
  return (
    <>
      <H color={C.red}>When missing is the message</H>
      <In at="form" x={fx} y={fy} w={620}>
        <div style={{background: '#eef1f8', borderRadius: 18, padding: '26px 30px', color: '#1b2444', fontFamily: FONT}}>
          <div style={{fontSize: 30, fontWeight: 800, marginBottom: 14, color: '#1b2444'}}>Credit card application</div>
          {['name', 'address', 'yearly income', 'telephone'].map((f, i) => (
            <div key={f} style={{display: 'flex', alignItems: 'center', height: 76, borderTop: '1.5px solid #c9d0e4'}}>
              <div style={{width: 190, fontSize: 24, fontWeight: 600, color: '#5d6684'}}>{f}</div>
              <div style={{flex: 1, height: 44, borderRadius: 8, background: i === 3 ? '#ffffff' : '#dde3f2', border: i === 3 ? '2px dashed #9aa5c6' : undefined}} />
            </div>
          ))}
        </div>
      </In>
      <Illus x={fx} y={fy + 440} o={S.lin('form', 10)} />
      {S.on('lift') ? <div style={{position: 'absolute', left: x - 170, top: y - 22, width: 340, height: 44, borderRadius: 8, background: '#ffffff', border: `2px dashed #9aa5c6`, boxShadow: p < 1 ? '0 18px 40px rgba(0,0,0,0.5)' : undefined, opacity: p >= 1 ? 0 : 1}} /> : null}
      {/* the table with a new column */}
      <In at="form" d={8} x={1060} y={380} w={720}>
        <div style={{display: 'flex', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 10}}>
          <div style={{width: 160}}>age</div><div style={{width: 220}}>income</div>
          <div style={{width: 260, color: S.on('lift', 20) ? C.violet : rgba(C.dim, 0.2)}}>phone given?</div>
        </div>
        {[['34', '52,000', 'yes'], ['51', '78,000', 'yes'], ['27', '31,000', 'no'], ['45', '66,000', 'yes']].map((r, i) => (
          <div key={i} style={{display: 'flex', height: 58, alignItems: 'center', borderTop: `1.5px solid ${C.line}`, fontFamily: MONO, fontSize: 26, fontWeight: 600, color: C.text}}>
            <div style={{width: 160}}>{r[0]}</div><div style={{width: 220}}>{r[1]}</div>
            <div style={{width: 260, fontFamily: FONT, color: i === 2 ? C.violet : C.text, opacity: i === 2 ? (p >= 1 ? 1 : 0) : S.lin('lift', 10, 24)}}>
              {i === 2 ? <span style={{padding: '4px 16px', borderRadius: 999, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.15)}}>{r[2]}</span> : r[2]}
            </div>
          </div>
        ))}
      </In>
      <Lbl at="lift" d={40} x={1060} y={720} c={C.violet} s={28}>"missing" becomes a value of its own</Lbl>
      <Illus x={1660} y={330} t="for example" o={S.lin('form', 10, 8)} />
    </>
  );
};

// ---------------------------------------------------------------- S0401 The bell in several dimensions (the warped grid)
const PL1: Pl = {cx: 1300, cy: 600, k: 100};
export const S0401: React.FC = () => {
  const S = useS();
  const m = toS(PL1);
  const bp = {x: 150, y: 330, w: 620, h: 220};
  const e = eig2(SIG);
  // the whitening warp: rotate the long axis to horizontal, then rescale each axis to unit spread
  const rot = S.ease('warp', 30), scl = S.ease('warp', 30, 34), back = S.ease('warp', 26, 130);
  const angDeg = (e.ang * 180) / Math.PI * rot * (1 - back);
  const sx = lerp(1, 1 / Math.sqrt(e.l1), scl * (1 - back)), sy = lerp(1, 1 / Math.sqrt(e.l2), scl * (1 - back));
  const ca = Math.cos(angDeg * Math.PI / 180), sa = Math.sin(angDeg * Math.PI / 180);
  const warpQ = (q: V2): V2 => { const u = q[0] - PL1.cx, v = q[1] - PL1.cy; return [PL1.cx + sx * (ca * u - sa * v), PL1.cy + sy * (sa * u + ca * v)]; };
  const mt = (p: V2) => warpQ(m(p));
  const css = `translate(${PL1.cx - 1300}px, 0) scale(${sx}, ${sy}) rotate(${angDeg}deg)`;
  return (
    <>
      <H color={C.violet}>The bell in several dimensions</H>
      <Svg>
        <line x1={bp.x} y1={bp.y + bp.h} x2={bp.x + bp.w} y2={bp.y + bp.h} stroke={C.dim} strokeWidth={3.5} />
        <path d={Array.from({length: 121}, (_, i) => { const v = -3 + i / 20; return `${i ? 'L' : 'M'}${bp.x + bp.w / 2 + v * 95},${bp.y + bp.h - npdf(v, 0, 1) * 480}`; }).join('')} fill={rgba(C.violet, 0.15)} stroke={C.violet} strokeWidth={4} />
        {[-2, -1, 0, 1, 2].map(v => <g key={v}><line x1={bp.x + bp.w / 2 + v * 95} y1={bp.y + bp.h} x2={bp.x + bp.w / 2 + v * 95} y2={bp.y + bp.h + 14} stroke={C.gold} strokeWidth={3} /><text x={bp.x + bp.w / 2 + v * 95} y={bp.y + bp.h + 42} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={22}>{v}</text></g>)}
      </Svg>
      <Lbl at="bell" d={10} x={bp.x} y={bp.y + bp.h + 70} c={C.gold} s={22}>standard deviations from the mean</Lbl>
      <In at="bell" d={16} x={bp.x} y={bp.y + bp.h + 120} w={700}><T s={34} w={700} mono c={C.text}>(x − μ)² / σ²</T></In>
      <In at="cloud" d={30} x={bp.x} y={bp.y + bp.h + 200} w={760}>
        <T s={30} w={700} mono c={C.violet}>(x − μ)ᵀ Σ⁻¹ (x − μ)</T>
        <T s={24} w={600} c={C.dim} style={{marginTop: 8}}>the Mahalanobis distance</T>
      </In>
      {/* grid under the cloud */}
      {S.on('grid') ? <div style={{position: 'absolute', left: PL1.cx - 400, top: PL1.cy - 340, width: 800, height: 680, overflow: 'hidden', borderRadius: 20, opacity: S.lin('grid', 14)}}>
        <div style={{position: 'absolute', left: -300, top: -300, width: 1400, height: 1280, transformOrigin: '700px 640px', transform: css}}>
          <Fx w={1400} h={1280} effects={[gridlines({gridSize: 80, lineWidth: 2, lineColor: rgba(C.slate, 0.4), backgroundColor: 'transparent'})]}>
            <div style={{position: 'absolute', inset: 0, background: 'transparent'}} />
          </Fx>
        </div>
      </div> : null}
      <Svg>
        <defs><clipPath id="c401"><rect x={PL1.cx - 400} y={PL1.cy - 340} width={800} height={680} rx={20} /></clipPath></defs>
        {S.on('cloud') ? <g clipPath="url(#c401)" opacity={S.lin('cloud', 12)}>
          <g>
            {CLOUD.map((p, i) => { const q = mt(p); return <circle key={i} cx={q[0]} cy={q[1]} r={4.5} fill={P.raw} opacity={0.85} />; })}
            {[1, 2].map(c => <path key={c} d={ellipsePath([0, 0], SIG, c, mt)} fill="none" stroke={C.violet} strokeWidth={3.5} opacity={0.9} />)}
          </g>
        </g> : null}
      </Svg>
      <Lbl at="grid" d={10} x={PL1.cx - 390} y={PL1.cy + 350} c={C.dim} s={22}>large variance: less weight · strong correlation: counted once</Lbl>
      <Lbl at="warp" d={64} x={PL1.cx - 390} y={PL1.cy - 390} c={C.violet} s={26}>standardised, decorrelated: now distance is ordinary</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0402 Four shapes (faders and snapshots)
const STATES = [{s1: 1, s2: 1, r: 0}, {s1: 1.5, s2: 0.75, r: 0}, {s1: 1, s2: 1, r: 0.72}, {s1: 1, s2: 1, r: -0.72}];
const covOfS = (s1: number, s2: number, r: number): M2 => [[s1 * s1, r * s1 * s2], [r * s1 * s2, s2 * s2]];
const Fader: React.FC<{x: number; y: number; h: number; v: number; lo: number; hi: number; label: string; dim?: boolean}> = ({x, y, h, v, lo, hi, label, dim}) => {
  const ky = y + h - ((v - lo) / (hi - lo)) * h;
  return (
    <g opacity={dim ? 0.4 : 1}>
      <line x1={x} y1={y} x2={x} y2={y + h} stroke={C.line} strokeWidth={10} strokeLinecap="round" />
      <rect x={x - 30} y={ky - 14} width={60} height={28} rx={6} fill={C.panel2} stroke={C.gold} strokeWidth={4} />
      <text x={x} y={y + h + 46} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>{label}</text>
      <text x={x} y={y - 20} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={22}>{v.toFixed(2)}</text>
    </g>
  );
};
export const S0402: React.FC = () => {
  const S = useS();
  const keys = ['c1', 'c2', 'c3', 'c4'];
  // current parameters: step between states on each cue, then std (s -> 1), line (r -> 0.98), zero (r -> 0)
  let st = {...STATES[0]};
  keys.forEach((k, i) => { if (S.on(k) && i > 0) { const t = S.ease(k, 20); const a = STATES[i - 1], b = STATES[i]; st = {s1: lerp(a.s1, b.s1, t), s2: lerp(a.s2, b.s2, t), r: lerp(a.r, b.r, t)}; } });
  if (S.on('std')) { const t = S.ease('std', 16); st = {s1: lerp(st.s1, 1, t), s2: lerp(st.s2, 1, t), r: st.r}; }
  if (S.on('line')) st = {...st, r: lerp(-0.72, 0.985, S.ease('line', 24))};
  if (S.on('zero')) st = {...st, r: lerp(0.985, 0, S.ease('zero', 24))};
  const pl: Pl = {cx: 560, cy: 610, k: 120}, m = toS(pl);
  const snap = (i: number) => S.on(keys[i], 24);
  const blink = keys.reduce((b, k) => { const t = S.f - S.at(k, 21); return t >= 0 && t < 6 ? Math.sin((t / 6) * Math.PI) : b; }, 0);
  return (
    <>
      <H color={C.violet}>Four shapes</H>
      <Svg>
        <PlaneAxes box={[pl.cx - 3 * pl.k, pl.cy - 2.7 * pl.k, pl.cx + 3 * pl.k, pl.cy + 2.7 * pl.k]} xl="x₁" yl="x₂" />
        {[1, 2].map(c => <path key={c} d={ellipsePath([0, 0], covOfS(st.s1, st.s2, Math.min(0.995, st.r)), c, m)} fill={c === 1 ? rgba(C.violet, 0.12) : 'none'} stroke={C.violet} strokeWidth={4} />)}
        {S.on('zero') ? <g opacity={S.lin('zero', 12, 20)}>
          <path d={Array.from({length: 81}, (_, i) => { const v = -2.6 + i * 0.065; return `${i ? 'L' : 'M'}${m([v, 0])[0]},${pl.cy + 2.7 * pl.k - npdf(v, 0, 1) * 220}`; }).join('')} fill="none" stroke={C.gold} strokeWidth={3.5} />
          <path d={Array.from({length: 81}, (_, i) => { const v = -2.4 + i * 0.06; return `${i ? 'L' : 'M'}${pl.cx - 3 * pl.k + npdf(v, 0, 1) * 220},${m([0, v])[1]}`; }).join('')} fill="none" stroke={C.gold} strokeWidth={3.5} />
        </g> : null}
        <Fader x={1080} y={330} h={420} v={st.s1} lo={0.4} hi={1.8} label="σ₁" dim={S.on('std')} />
        <Fader x={1200} y={330} h={420} v={st.s2} lo={0.4} hi={1.8} label="σ₂" dim={S.on('std')} />
        <Fader x={1320} y={330} h={420} v={st.r} lo={-1} hi={1} label="ρ" />
      </Svg>
      {/* snapshots */}
      {STATES.map((s, i) => snap(i) ? (
        <div key={i} style={{position: 'absolute', left: 1440 + (i % 2) * 210, top: 300 + Math.floor(i / 2) * 210, width: 190, height: 190, borderRadius: 12, background: C.panel, border: `2px solid ${C.line}`, opacity: S.lin(keys[i], 8, 24)}}>
          <svg width={190} height={190}><path d={ellipsePath([0, 0], covOfS(s.s1, s.s2, s.r), 1.6, p => [95 + 34 * p[0], 95 - 34 * p[1]])} fill={rgba(C.violet, 0.15)} stroke={C.violet} strokeWidth={3} /></svg>
        </div>
      ) : null)}
      {blink > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: rgba('#ffffff', 0.12 * blink)}} /> : null}
      <In at="std" d={14} x={1080} y={860} w={800}><T s={34} w={700} mono c={C.text}>z₁² <span style={{color: C.violet}}>−</span> 2ρ z₁z₂ + z₂² = constant</T></In>
      <Lbl at="line" d={16} x={pl.cx + 40} y={300} c={C.red} s={26}>ρ = ±1: one input is redundant</Lbl>
      <Lbl at="zero" d={24} x={pl.cx - 3 * pl.k + 240} y={pl.cy + 2.7 * pl.k + 50} c={C.gold} s={26}>ρ = 0: two bells, multiplied</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0403 Pause: which is farther? (numbered rings)
export const S0403: React.FC = () => {
  const S = useS();
  const m = toS(PL0);
  const a = m(A_PT), b = m(B_PT);
  const e = eig2(SIG);
  const lab = (c: number): V2 => { const t = e.ang + Math.PI / 2, r = Math.sqrt(e.l2) * c; return m([-r * Math.cos(t) * -1, r * Math.sin(t) * 1]); };
  return (
    <>
      <H color={C.violet}>Which is farther?</H>
      <Svg>
        <defs><clipPath id="c403"><rect x={PL0.cx - 3.3 * PL0.k} y={PL0.cy - 3.3 * PL0.k} width={6.7 * PL0.k} height={6.5 * PL0.k} /></clipPath></defs>
        <ColdPlane />
        <g clipPath="url(#c403)">
          {[1, 2, 3, 4, 5].map(c => S.on('rings', (c - 1) * 9) ? <path key={c} d={ellipsePath([0, 0], SIG, c, m)} fill="none" stroke={C.violet} strokeWidth={3.5} opacity={S.lin('rings', 8, (c - 1) * 9)} /> : null)}
        </g>
        {[1, 2, 3, 4, 5].map(c => { const q = lab(c); return S.on('rings', (c - 1) * 9) ? <text key={c} x={q[0] - 12} y={q[1] - 6} fill={C.violet} fontFamily={MONO} fontWeight={800} fontSize={26} opacity={S.lin('rings', 8, (c - 1) * 9)}>{c}</text> : null; })}
        {S.on('x3') ? <path d={`M${a[0] + 150},${a[1]} Q${a[0] + 260},${(a[1] + b[1]) / 2} ${b[0] + 150},${b[1]}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray={`${500 * S.ease('x3', 18)} 600`} /> : null}
      </Svg>
      <In at="q" d={10} x={1340} y={300} w={520}><T s={34} w={700}>Correlation 0.8. Both are 2 from the centre by ruler.</T><T s={36} w={800} c={C.gold} style={{marginTop: 14}}>Which is more unusual?</T></In>
      <In at="a" x={a[0] + 62} y={a[1] - 44}><Chip color={C.gold} mono size={32}>{DA.toFixed(1)}</Chip></In>
      <In at="b" x={b[0] + 62} y={b[1] - 10}><Chip color={C.gold} mono size={32}>{DB.toFixed(1)}</Chip></In>
      <Lbl at="x3" d={14} x={a[0] + 250} y={(a[1] + b[1]) / 2 - 24} c={C.gold} s={44} mono>× 3</Lbl>
      <Lbl at="rings" d={10} x={1340} y={720} c={C.violet} s={26}>rings: the cloud's own standard deviations</Lbl>
      <Ring x={1740} y={210} />
    </>
  );
};

// ---------------------------------------------------------------- S0404 Size, collapse and shadows (longShadows)
const PL5: Pl = {cx: 760, cy: 560, k: 92};
export const S0404: React.FC = () => {
  const S = useS();
  const m = toS(PL5);
  const r = S.on('flat') ? lerp(0.97, 0.9995, S.ease('flat', 16)) * (1 - S.ease('lamp', 14)) + 0.8 * S.ease('lamp', 14)
    : S.on('thin') ? lerp(0.8, 0.97, S.ease('thin', 20)) : 0.8;
  const Sg: M2 = [[1, r], [r, 1]];
  const lampOn = S.on('lamp');
  // lamp direction in data coordinates (dx, dy), dy < 0; shadow coordinate s = z1 - z2 * dx / dy
  const t = S.ease('turn', 34);
  const dir: V2 = [lerp(0.55, -0.65, t), -1];
  const w: V2 = [1, -dir[0] / dir[1]];
  const varS = w[0] * w[0] + 2 * w[0] * w[1] * 0.8 + w[1] * w[1];
  const baseY = PL5.cy + 3.3 * PL5.k;
  const zb = -(3.3 + 70 / PL5.k);                   // the baseline, in data units
  const s0 = zb * dir[0] / dir[1];                   // the shadow of the centre on it
  const angle = (Math.atan2(-dir[1], dir[0]) * 180) / Math.PI; // light's travel direction on screen (y down)
  const lamp = m([-dir[0] * 3.0, -dir[1] * 3.0]);
  const bell = Array.from({length: 121}, (_, i) => { const v = -4 + i / 15; return `${i ? 'L' : 'M'}${m([s0 + v, 0])[0]},${baseY + 70 - npdf(v, 0, Math.sqrt(varS)) * 300}`; }).join('');
  return (
    <>
      <H color={C.violet}>Size, collapse and shadows</H>
      {lampOn ? <Fx x={0} y={0} w={1920} h={1080} effects={[longShadows({length: 150, angle, color: rgba(C.slate, 0.55), opacity: 0.6})]}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {CLOUD.map((p, i) => { const q = m(p); return <circle key={i} cx={q[0]} cy={q[1]} r={4.5} fill={P.raw} opacity={0.9} />; })}
        </svg>
      </Fx> : null}
      <Svg>
        {!lampOn ? <Dots pts={CLOUD} pl={PL5} r={4.5} o={0.85} /> : null}
        {!lampOn || S.lin('lamp', 10) < 1 ? <path d={ellipsePath([0, 0], Sg, 2, m)} fill={rgba(C.violet, 0.22)} stroke={r > 0.999 ? C.red : C.violet} strokeWidth={4} opacity={lampOn ? 1 - S.lin('lamp', 10) : 1} /> : null}
        {lampOn ? <g opacity={S.lin('lamp', 12)}>
          <line x1={PL5.cx - 4 * PL5.k} y1={baseY + 70} x2={PL5.cx + 4 * PL5.k} y2={baseY + 70} stroke={C.dim} strokeWidth={4} />
          {/* the lamp */}
          <g transform={`translate(${lamp[0]} ${lamp[1]})`}>
            <circle r={26} fill={C.gold} opacity={0.9} /><circle r={44} fill={rgba(C.gold, 0.18)} />
          </g>
          <path d={bell} fill={rgba(C.gold, 0.15)} stroke={C.gold} strokeWidth={4} opacity={S.lin('lamp', 12, 14)} />
          {/* each axis's own shadow */}
          {S.on('turn', 40) ? <path d={Array.from({length: 81}, (_, i) => { const v = -3 + i * 0.075; return `${i ? 'L' : 'M'}${PL5.cx + 4.4 * PL5.k + npdf(v, 0, 1) * 170},${m([0, v])[1]}`; }).join('')} fill="none" stroke={C.teal} strokeWidth={3.5} opacity={S.lin('turn', 12, 40)} /> : null}
        </g> : null}
      </Svg>
      <Lbl at="area" d={12} x={1260} y={330} c={C.violet} s={30}>area of the spread: the determinant |Σ|</Lbl>
      <Lbl at="thin" d={10} x={1260} y={390} c={C.dim} s={26}>strong correlation: smaller area</Lbl>
      <Lbl at="flat" d={16} x={1260} y={450} c={C.red} s={30} mono>|Σ| = 0: no inverse</Lbl>
      <In at="lamp" d={24} x={1260} y={560} w={600}><T s={32} w={700} mono c={C.gold}>wᵀx ~ N(wᵀμ, wᵀΣw)</T><T s={24} w={600} c={C.dim} style={{marginTop: 8}}>every shadow is a one-dimensional normal</T></In>
      <Lbl at="turn" d={20} x={1260} y={700} c={C.gold} s={26}>turn the light: a {varS < 1 ? 'narrower' : 'wider'} bell</Lbl>
      <Lbl at="turn" d={46} x={1260} y={760} c={C.teal} s={26}>every input is normal too</Lbl>
    </>
  );
};
