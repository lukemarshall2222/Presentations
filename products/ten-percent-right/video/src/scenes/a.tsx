// Chapters 0 and 1: cold open; the problem.
import React from 'react';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {scale} from '@remotion/effects/scale';
import {random} from 'remotion';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL} from '../kit';
import {ArrayRow, ArrGeo, cellL, cellC, Fx, Illus, Lab, lerp, clamp01, SERIF, bsearch, PRIMES} from '../motifs';
import {wordF, ez, li} from './util';

// ================================================================ S0001 One hour, ninety percent
const HALL = {x: 170, y: 352, dx: 92, dy: 60, dw: 66, dh: 42};
// in each row one seat (seeded) is not among the 90: 10 rows x 9 = 90 red
const KEEP = Array.from({length: 10}, (_, r) => Math.floor(random('keep' + r) * 10));
export const S0001: React.FC = () => {
  const S = useS();
  const hall = S.ease('hall', 20);
  const chk = S.ease('done', 14);
  const redStart = S.at('red') + 4, perRow = 7;
  const qa = S.ease('doubt', 16);
  let red = 0;
  const seats: React.ReactNode[] = [];
  for (let r = 0; r < 10; r++) {
    // rows go red back to front: row 9 (back, bottom) first
    const rp = clamp01((S.f - (redStart + (9 - r) * perRow)) / 8);
    for (let c = 0; c < 10; c++) {
      const keep = KEEP[r] === c;
      const isRed = !keep && rp > 0;
      if (!keep && rp >= 1) red++;
      const x = HALL.x + c * HALL.dx, y = HALL.y + r * HALL.dy;
      const pr = random(`d${r}-${c}`);
      seats.push(
        <div key={`${r}-${c}`} style={{position: 'absolute', left: x, top: y, width: HALL.dw, height: HALL.dh, opacity: clamp01(hall * 3 - (r * 0.12 + c * 0.02))}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 7, background: isRed ? rgba(C.red, 0.2 + 0.45 * rp) : '#26304f', border: `2px solid ${isRed ? rgba(C.red, 0.5 + 0.5 * rp) : '#3a4672'}`}} />
          <div style={{position: 'absolute', left: 20 + pr * 6, top: 5, width: 22, height: 30, background: '#e9e6dc', borderRadius: 2, transform: `rotate(${(pr - 0.5) * 14}deg)`}} />
          {chk > 0 ? <svg width={30} height={26} style={{position: 'absolute', left: 18, top: 7, overflow: 'visible'}}><path d="M4,13 L11,20 L24,4" fill="none" stroke={C.green} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="40 40" strokeDashoffset={40 * (1 - chk)} /></svg> : null}
          {keep && qa > 0 ? <div style={{position: 'absolute', left: 36, top: -14, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.slate, opacity: 0.85 * qa}}>?</div> : null}
        </div>,
      );
    }
  }
  return (
    <>
      <H color={C.red}>One hour, ninety percent</H>
      {/* the lectern, with the task card pinned to it */}
      <div style={{position: 'absolute', left: HALL.x + 4.5 * HALL.dx - 230 + HALL.dw / 2, top: 262, width: 460, height: 64, opacity: hall, borderRadius: 10, background: '#3b2c1e', border: '2px solid #6e4824', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{background: '#f4efdc', color: '#1d2433', fontFamily: FONT, fontWeight: 700, fontSize: 22, padding: '4px 14px', borderRadius: 4, transform: 'rotate(-1deg)'}}>sorted array · find T · one hour</div>
      </div>
      {seats}
      <div style={{opacity: hall}}><Illus x={HALL.x} y={HALL.y + 10 * HALL.dy + 6} t="illustration" /></div>
      {/* the counter */}
      <In at="red" x={1230} y={400} from="right">
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 150, color: C.red, lineHeight: 1}}>{red}<span style={{color: C.dim, fontSize: 80}}> / 100</span></div>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 36, color: C.text, marginTop: 18}}>found a bug in their code</div>
      </In>
      <In at="doubt" x={1230} y={660} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.slate}}>?</div>
          <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 32, color: C.dim}}>the other 10: not always convincing</div>
        </div>
      </In>
      <In at="done" x={1230} y={290} from="fade">
        <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 30, color: C.green}}>✓ “finished”</div>
      </In>
    </>
  );
};

// ================================================================ S0002 Sixteen years
const yX = (y: number) => 160 + (y - 1940) * 32;
const AX = 640;
const Flag: React.FC<{year: number; p: number; c: string; label?: string}> = ({year, p, c, label}) => (
  <div style={{position: 'absolute', left: yX(year), top: AX - 150, opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
    <div style={{position: 'absolute', left: -2, top: 0, width: 4, height: 150, background: c}} />
    <div style={{position: 'absolute', left: 2, top: 0, padding: '4px 14px', background: c, color: C.bg, fontFamily: MONO, fontWeight: 800, fontSize: 34, borderRadius: '0 8px 8px 0', clipPath: 'polygon(0 0, 100% 0, 88% 50%, 100% 100%, 0 100%)', paddingRight: 30}}>{year}</div>
    {label ? <div style={{position: 'absolute', left: 10, top: 58, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, whiteSpace: 'nowrap'}}>{label}</div> : null}
  </div>
);
export const S0002: React.FC = () => {
  const S = useS();
  const ax = S.ease('y1946', 24);
  const f1 = S.sp('y1946', 6), f2 = S.sp('y1962');
  const span = S.ease('y1962', 40, 6);
  const clip = S.sp('clip');
  const diss = interpolate(S.f, [S.at('talk') + 6, S.at('talk') + 42], [0, 1], CL);
  const cap = S.ease('talk', 18, 34);
  const und = S.ease('talk', 18, 60);
  const strip = S.ease('strip', 20);
  const years = [1940, 1950, 1960, 1970, 1980, 1990];
  const segs = [{t: 'define the problem', w: 5}, {t: 'design the algorithm', w: 4.2}, {t: 'choose the data structures', w: 4.6}, {t: 'code', w: 1.2}];
  const tot = segs.reduce((a, b) => a + b.w, 0);
  let sx = 160;
  return (
    <>
      <H color={C.gold}>Sixteen years</H>
      {/* axis */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={yX(1940)} y1={AX} x2={yX(1940) + (yX(1990) - yX(1940)) * ax} y2={AX} stroke={C.slate} strokeWidth={5} strokeLinecap="round" />
        {years.map(y => <g key={y} opacity={ax}><line x1={yX(y)} y1={AX - 10} x2={yX(y)} y2={AX + 10} stroke={C.dim} strokeWidth={3} /><text x={yX(y)} y={AX + 46} fill={C.dim} fontFamily={MONO} fontSize={26} textAnchor="middle">{y}</text></g>)}
        {span > 0 ? <rect x={yX(1946)} y={AX - 18} width={(yX(1962) - yX(1946)) * span} height={36} rx={8} fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={2} /> : null}
      </svg>
      <Flag year={1946} p={Math.min(1, f1 * 1.4)} c={C.blue} label="first published" />
      <Flag year={1962} p={Math.min(1, f2 * 1.4)} c={C.green} label="first without bugs" />
      {span > 0 ? <div style={{position: 'absolute', left: yX(1946), width: yX(1962) - yX(1946), top: AX + 66, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 46, color: C.gold, opacity: span}}>{Math.round(16 * span)} years</div> : null}
      {/* the clipping, which dissolves */}
      {S.on('clip') && diss < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - clip) * -40}px)`, opacity: Math.min(1, clip * 1.5)}}>
          <Fx x={yX(1966) - 40} y={232} w={560} h={250} effects={[pixelDissolve({progress: diss, columns: 40, rows: 18, seed: 7, feather: 0.15})]}>
            <div style={{position: 'absolute', left: 6, top: 6, width: 540, height: 232, background: '#ece5cf', transform: 'rotate(-1.2deg)', boxShadow: '0 10px 26px rgba(0,0,0,0.5)', padding: '16px 22px', boxSizing: 'border-box'}}>
              <div style={{fontFamily: SERIF, fontSize: 15, color: '#5a5240', letterSpacing: 3, borderBottom: '1px solid #8a8068', paddingBottom: 4}}>THE DAILY COMPUTER · 1968</div>
              <div style={{fontFamily: SERIF, fontWeight: 800, fontSize: 38, color: '#1c1a14', lineHeight: 1.08, marginTop: 10}}>PROGRAMS THAT CHECK PROGRAMS?</div>
              {[0, 1, 2, 3].map(k => <div key={k} style={{height: 8, marginTop: 10, background: '#b9b09a', width: `${[96, 88, 93, 60][k]}%`}} />)}
            </div>
          </Fx>
          <Illus x={yX(1966) + 360} y={490} t="illustration" />
        </div>
      ) : null}
      {/* what was left */}
      <div style={{position: 'absolute', left: yX(1982) - 2, top: AX - 110, width: 4, height: 110, background: C.violet, opacity: cap}} />
      <Lab x={yX(1982) - 260} y={AX - 160} s={30} c={C.violet} o={cap}>1980s: still mostly talk</Lab>
      <Lab x={yX(1960)} y={300} s={36} c={C.text} o={und} weight={800}>What stayed: a fundamental understanding of programming</Lab>
      {/* the job in proportion */}
      {segs.map((sg, i) => {
        const w = (sg.w / tot) * 1600 - 10, x = sx; sx += w + 10;
        const last = i === segs.length - 1;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: 800, width: w, height: 110, opacity: clamp01(strip * 2.5 - i * 0.4), borderRadius: 14, background: rgba(last ? C.gold : C.blue, 0.16), border: `2.5px solid ${rgba(last ? C.gold : C.blue, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', padding: '0 10px'}}>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: last ? 30 : 30, color: last ? C.gold : C.text, textAlign: 'center', lineHeight: 1.15}}>{sg.t}</div>
          </div>
        );
      })}
    </>
  );
};

// ================================================================ S0101 Say exactly what is wanted
const G1: ArrGeo = {x: 280, y: 600, cw: 100, ch: 84, gap: 40};
const VALS = PRIMES.slice(1);
export const S0101: React.FC = () => {
  const S = useS();
  const sky = S.ease('sky', 26);
  const sink = S.ease('empty', 22);
  const cellsO = 1 - S.ease('empty', 14, 14);
  const cards = S.sp('cards');
  const le = (i: number) => clamp01((S.f - S.at('le') - i * 4) / 8);
  const brk = S.ease('empty', 16, 22);
  return (
    <>
      <H color={C.blue}>Say exactly what is wanted</H>
      <Lab x={96} y={G1.y + 20} s={36} c={C.text} mono o={cellsO}>X[1..N]</Lab>
      <Illus x={G1.x} y={250} o={sky * cellsO} />
      {/* the skyline */}
      {VALS.map((v, k) => {
        const i = k + 1, hgt = v * 12 * sky * (1 - sink);
        return <div key={i} style={{position: 'absolute', left: cellL(G1, i) + 14, top: G1.y - 10 - hgt, width: G1.cw - 28, height: hgt, borderRadius: '8px 8px 0 0', background: `linear-gradient(180deg, ${rgba(C.violet, 0.75)}, ${rgba(C.blue, 0.35)})`, opacity: cellsO}} />;
      })}
      <div style={{opacity: cellsO}}>
        <ArrayRow g={G1} n={10} vals={VALS} cellO={() => sky} />
      </div>
      {Array.from({length: 9}, (_, k) => (
        <div key={k} style={{position: 'absolute', left: cellL(G1, k + 1) + G1.cw, width: G1.gap, top: G1.y + 18, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.gold, opacity: le(k) * cellsO}}>≤</div>
      ))}
      {/* the empty array */}
      <Lab x={850} y={G1.y + 4} s={64} c={C.text} mono o={brk}>X[1..0]</Lab>
      <Lab x={850} y={G1.y + 90} s={30} c={C.dim} o={brk}>the empty array is allowed</Lab>
      {/* outcomes */}
      {S.on('cards') ? [0, 1].map(k => (
        <div key={k} style={{position: 'absolute', left: k === 0 ? 420 : 1000, top: 790 + (1 - cards) * -40, width: k === 0 ? 500 : 560, opacity: Math.min(1, cards * 1.5)}}>
          <div style={{boxSizing: 'border-box', padding: '16px 24px', borderRadius: 16, background: rgba(k ? C.green : C.amber, 0.12), border: `2.5px solid ${rgba(k ? C.green : C.amber, 0.7)}`}}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 38, color: k ? C.green : C.amber}}>{k ? '1 ≤ P ≤ N, X[P] = T' : 'P = 0'}</div>
            <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 26, color: C.dim, marginTop: 4}}>{k ? 'T is at position P' : 'T is not in X[1..N]'}</div>
          </div>
        </div>
      )) : null}
    </>
  );
};

// ================================================================ S0102 The idea
// a 1000-cell strip, X[I] = I; the target is the first value that takes all ten probes
const X1000 = Array.from({length: 1001}, (_, i) => i);
const TGT = (() => { let best = 1, bd = 1e9; for (let t = 1; t <= 1000; t++) { const r = bsearch(X1000, 1000, t); if (r.rows.length === 10 && Math.abs(t - 618) < bd) { best = t; bd = Math.abs(t - 618); } } return best; })();
const RUN = bsearch(X1000, 1000, TGT).rows; // 10 probes, the last finds T
// ranges before each probe k (k = 0..9) and after the last
const RANGES = RUN.map(r => [r.L, r.U]).concat([[RUN[9].M as number, RUN[9].M as number]]);
const SX = 160, SW = 1600, SY = 470, SH = 120;
export const S0102: React.FC = () => {
  const S = useS();
  const f0 = S.at('probe'), fz = S.at('halve'), fs = S.at('seq');
  const step = Math.max(14, Math.floor((fs - 10 - fz) / 9.4));
  // step k (1..10): probe k lands at tk, then the zoom k runs for the rest of the step
  const tProbe = (k: number) => k === 1 ? f0 : fz + (k - 1) * step;
  const tZoom = (k: number) => k === 1 ? fz : tProbe(k) + Math.round(step * 0.35);
  const zl = Math.round(step * 0.6);
  // how far the camera has got: kz zooms complete, plus a fraction
  let kz = 0, frac = 0;
  for (let k = 1; k <= 9; k++) { const t = tZoom(k); if (S.f >= t + zl) kz = k; else if (S.f >= t) { kz = k - 1; frac = (S.f - t) / zl; break; } else break; }
  const ease = (t: number) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const fr = ease(clamp01(frac));
  const probesDone = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(k => S.f >= tProbe(k)).length;
  // live range: before probe 1 it is 1..1000; after probe k it is RANGES[k]
  const live = RANGES[Math.min(probesDone, 10)];
  const center = (k: number) => (RANGES[k][0] + RANGES[k][1] + 1) / 2 - 0.5; // in cell units, 0-based centre
  const cA = center(kz), cB = center(Math.min(kz + 1, 10));
  const cam = lerp(cA, cB, fr);
  const Z = Math.pow(2, kz);
  const effScale = 1 + fr; // the shader doubles the magnification during each zoom
  const unit = SW / 1000 * Z;
  const sxOf = (cellPos: number) => 860 + (cellPos - cam) * unit; // canvas-local: canvas is 1720 wide, centre 860
  const show = S.ease('strip', 16);
  // draw cells or bands
  const els: React.ReactNode[] = [];
  const lo = Math.max(1, Math.floor(cam - 900 / unit) - 1), hi = Math.min(1000, Math.ceil(cam + 900 / unit) + 2);
  const [L, U] = live;
  if (unit < 5) {
    const seg = (a: number, b: number, col: string, key: string) => { const x1 = sxOf(a - 1), x2 = sxOf(b); els.push(<div key={key} style={{position: 'absolute', left: x1, top: 30, width: Math.max(0, x2 - x1), height: SH, background: col}} />); };
    if (L > 1) seg(1, Math.min(L - 1, 1000), '#3a3f52', 'g1');
    if (L <= U) seg(L, U, rgba(C.blue, 0.55), 'live');
    if (U < 1000) seg(Math.max(U + 1, 1), 1000, '#3a3f52', 'g2');
  } else {
    for (let i = lo; i <= hi; i++) {
      const x1 = sxOf(i - 1), inR = i >= L && i <= U;
      els.push(<div key={i} style={{position: 'absolute', left: x1 + Math.min(2, unit * 0.06), top: 30, width: unit - Math.min(4, unit * 0.12), height: SH, borderRadius: Math.min(10, unit * 0.1), background: inR ? rgba(C.blue, 0.55) : '#3a3f52', border: unit > 30 ? `2px solid ${inR ? C.blue : '#4a5068'}` : undefined, boxSizing: 'border-box'}}>
        {unit > 90 ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: Math.min(44, unit * 0.3), color: inR ? C.text : C.dim}}>{i}</div> : null}
      </div>);
    }
  }
  // probe ticks
  for (let k = 1; k <= probesDone; k++) {
    const M = RUN[k - 1].M as number;
    const x = sxOf(M - 0.5);
    if (x < -50 || x > 1770) continue;
    const p = clamp01((S.f - tProbe(k)) / 6);
    els.push(<div key={'t' + k} style={{position: 'absolute', left: x - 3, top: 30 - 26 * p, width: 6, height: SH + 26 * p, background: k === probesDone ? C.gold : rgba(C.gold, 0.45), borderRadius: 3}} />);
  }
  // bracket over the live range
  const bx1 = sxOf(L - 1), bx2 = sxOf(U);
  els.push(<svg key="br" width={1720} height={200} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <path d={`M${Math.max(-20, bx1)},24 L${Math.max(-20, bx1)},6 L${Math.min(1740, bx2)},6 L${Math.min(1740, bx2)},24`} fill="none" stroke={C.teal} strokeWidth={4} />
  </svg>);
  return (
    <>
      <H color={C.blue}>The idea</H>
      <div style={{opacity: show}}>
        <Fx x={100} y={SY - 30} w={1720} h={SH + 60} effects={[scale({scale: effScale})]}>
          <div style={{position: 'absolute', inset: 0}}>{els}</div>
        </Fx>
      </div>
      <Lab x={160} y={SY + SH + 50} s={28} o={show}>{`1000 sorted items, X[I] = I · searching for T = ${TGT}`}</Lab>
      <Lab x={160} y={SY - 110} s={30} c={C.teal} o={show}>{`T, if anywhere, is in ${L}..${U}`}</Lab>
      <In at="probe" x={1290} y={700} from="fade">
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 64, color: C.gold}}>probes: {probesDone}</div>
      </In>
      <In at="seq" x={1290} y={800} from="fade">
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.dim}}>sequential: ~500</div>
      </In>
      <In at="halve" x={160} y={720} from="fade">
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 36, color: C.text}}>each probe halves the range: about log₂ N probes</div>
      </In>
    </>
  );
};
void cellC; void li; void wordF; void ez;
