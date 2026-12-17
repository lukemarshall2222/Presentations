// Scenes for section 6: Sections for software (S6-1 theory of operation, S6-2 timing diagram, S6-3 pause: charge mode,
// S6-4 the rest of the notation, S6-5 errata, S6-6 the tortoise wins)
import React from 'react';
import {lightLeak} from '@remotion/effects/light-leak';
import {colorCorrection} from '@remotion/effects/color-correction';
import {C, MONO, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Chip, Trike, FrontPage, FEATURES, Barred, Paper, Lines, Draw, Tick, Cross, Tx, ScopePanel, tracePath, squarePts, txt, lerp, clamp01, bump, mix, PAPER, INK, INK2} from '../motifs';

// ================================================================ S6-1 Theory of operation
const Dial: React.FC<{x: number; y: number; r: number; a0: number; a1: number; c: string; p: number}> = ({x, y, r, a0, a1, c, p}) => {
  const P = (a: number) => [x + r * Math.cos((a - 90) * Math.PI / 180), y + r * Math.sin((a - 90) * Math.PI / 180)];
  const e = lerp(a0, a1, p);
  const [x0, y0] = P(a0), [x1, y1] = P(e);
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={rgba(C.gold, 0.06)} stroke={C.line} strokeWidth={4} />
      {p > 0 ? <path d={`M${x},${y} L${x0},${y0} A${r},${r} 0 ${e - a0 > 180 ? 1 : 0} 1 ${x1},${y1} Z`} fill={rgba(c, 0.55)} stroke={c} strokeWidth={3} /> : null}
    </g>
  );
};
export const F21: React.FC = () => {
  const S = useS();
  const PX = 160, PY = 250, PW = 820, PHt = 640;
  // the scroll of pages, fast then slow
  const sc = S.on('0.72s') ? (S.on('3.52s') ? 1 : S.lin('0.72s', S.at('3.52s') - S.at('0.72s'))) : 0;
  const slow = S.ease('3.52s', 24);
  const scrollY = -2200 * sc - 300 * slow;
  const top = S.ease('s2', 16);
  const cards: [string, string][] = [['How does it talk?', '15.24s'], ['How is it initialised?', '16.40s'], ['What must my code do?', '18.44s'], ['How strict is the timing?', '20.40s']];
  const skim = S.on('9.84s') && !S.on('11.28s') ? (S.f - S.at('9.84s')) / (S.at('11.28s') - S.at('9.84s')) : -1;
  const readP = S.on('11.28s') ? clamp01((S.f - S.at('11.28s')) / (S.at('21.44s') - S.at('11.28s'))) : 0;
  // gaits
  const walkStart = S.at('26.80s');
  const together = S.at('40.56s');
  const fast1 = S.at('44.08s'), fast2 = S.at('44.80s');
  const end = S.at('47.40s');
  const phase = (() => {
    // integrate speed so the phase never jumps
    const f = Math.min(S.f, end);
    if (f < walkStart) return 0;
    const seg = (a: number, b: number, per: number) => Math.max(0, Math.min(f, b) - a) / per;
    return seg(walkStart, together, 40) + seg(together, fast1, 36) + seg(fast1, fast2, 24) + seg(fast2, 1e9, 16);
  })();
  const ph = phase % 1;
  const lift = (a: number) => Math.max(0, Math.sin((ph - a) * 2 * Math.PI)) * (S.f < end ? 1 : 0);
  const allT = S.f >= together;
  const legs = S.f < walkStart ? [0, 0, 0, 0] : allT ? [lift(0), lift(0), lift(0), lift(0)] : [lift(0), lift(0.5), lift(0.5), lift(0)];
  const lit = [S.ease('29.80s', 8), S.ease('31.64s', 8), S.ease('32.44s', 8), S.ease('30.56s', 8)];
  const litAll = allT ? [1, 1, 1, 1] : lit;
  const horn = S.ease('37.28s', 10);
  const dialA = S.ease('35.36s', 16), dialB = S.ease('42.72s', 16);
  const ringH = S.ease('46.48s', 14);
  const TX = 640, TY = 660;
  return (
    <>
      <H color={C.blue} at="0.30s">Theory of operation</H>
      {top < 1 ? (
        <div style={{opacity: 1 - top}}>
          <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PHt, overflow: 'hidden', borderRadius: 10, boxShadow: '0 16px 40px rgba(0,0,0,0.45)', background: PAPER, borderLeft: S.on('8.72s') ? `12px solid ${C.blue}` : undefined}}>
            <div style={{position: 'absolute', left: 0, top: scrollY + 2500, width: PW}}>
              {/* earlier pages: tables and graphs, above the prose page */}
              {Array.from({length: 6}, (_, i) => (
                <div key={i} style={{position: 'absolute', left: 40, top: -2500 + i * 420 - 2200 + 2200, width: PW - 80, height: 380}}>
                  {i % 2 ? (
                    <div style={{height: 340, border: `3px solid ${INK2}`, borderRadius: 6, background: `repeating-linear-gradient(0deg, transparent 0 40px, rgba(43,39,33,0.25) 40px 42px)`}} />
                  ) : (
                    <svg width={PW - 80} height={340}><path d={`M10,300 C200,${280 - i * 20} 400,120 ${PW - 100},${60 + i * 10}`} stroke={INK2} strokeWidth={4} fill="none" /><line x1={10} y1={10} x2={10} y2={320} stroke={INK} strokeWidth={3} /><line x1={10} y1={320} x2={PW - 90} y2={320} stroke={INK} strokeWidth={3} /></svg>
                  )}
                </div>
              ))}
            </div>
            {/* the prose page */}
            <div style={{position: 'absolute', left: 0, top: lerp(700, 0, slow) + (1 - sc) * 1400, width: PW, padding: '36px 44px', boxSizing: 'border-box'}}>
              <div style={{...txt(42, 900, INK), opacity: S.ease('4.80s', 10)}}>Theory of Operation</div>
              <div style={{...txt(28, 600, INK2), opacity: S.ease('6.64s', 10), marginTop: 4, marginBottom: 26}}>also: Application Information</div>
              <Lines n={13} w={PW - 88} gap={34} h={10} seed={4} c="rgba(43,39,33,0.45)" />
              {S.on('21.44s') ? [1, 5, 9].map(k => <div key={k} style={{position: 'absolute', left: 14, top: 154 + k * 34, width: 10, height: 26, borderRadius: 4, background: C.blue, opacity: S.ease('21.44s', 8, k)}} />) : null}
              {skim >= 0 ? <div style={{position: 'absolute', left: 44 + (skim * 7 % 1) * 600, top: 150 + skim * 400, width: 60, height: 20, borderRadius: 6, background: rgba(C.blue, 0.4)}} /> : null}
              {readP > 0 ? <div style={{position: 'absolute', left: 40, top: 146 + readP * 420, width: PW - 80, height: 26, borderRadius: 6, background: rgba(C.blue, 0.2)}} /> : null}
            </div>
          </div>
          <Lb at="8.72s" x={PX + PW + 30} y={PY + 10} s={30} c={C.blue}>your section</Lb>
          {cards.map(([t, k], i) => (
            <In key={k} at={k} x={1080} y={360 + i * 130} w={720} from="right">
              <div style={{padding: '18px 26px', borderRadius: 14, background: rgba(C.blue, 0.14), border: `2.5px solid ${C.blue}`, ...txt(36, 700, C.text)}}>{t}</div>
            </In>
          ))}
          <Lb at="21.44s" x={1080} y={890} s={30} c={C.blue}>mark whatever touches your code</Lb>
        </div>
      ) : null}
      {/* the two gaits */}
      {top > 0 ? (
        <>
          <Svg>
            <g opacity={top}>
              <line x1={200} y1={TY + 140} x2={1100} y2={TY + 140} stroke={C.line} strokeWidth={4} />
              <Trike x={TX} y={TY - 10 - 6 * Math.max(...legs) * 0} s={1.7} legs={legs} lit={litAll} horn={horn} />
              {ringH > 0 ? <circle cx={TX + 190 * 1.7} cy={TY - 64 * 1.7} r={70} fill="none" stroke={C.lilac} strokeWidth={6} strokeDasharray="440 440" strokeDashoffset={440 * (1 - ringH)} /> : null}
              {S.on('35.36s') ? <Dial x={1500} y={560} r={150} a0={dialB > 0 ? 270 : 0} a1={dialB > 0 ? 360 : 90} c={dialB > 0 ? C.lilac : C.gold} p={dialB > 0 ? dialB : dialA} /> : null}
            </g>
          </Svg>
          <Lb at="26.80s" x={200} y={260} s={36} c={C.gold} out="s4">normal mode</Lb>
          <Lb at="27.76s" x={200} y={314} s={30} c={C.text} wt={600} out="s4">opposite limbs synchronized</Lb>
          <Lb at="29.80s" x={200} y={370} s={30} c={C.gold} wt={700} out="s4">foot 1 + hand 2 · foot 2 + hand 1</Lb>
          <Lb at="35.36s" x={1300} y={760} w={400} s={30} c={C.gold} center wrap out="s4">each signal high about 1/4 of the cycle</Lb>
          <Lb at="37.28s" x={200} y={260} s={36} c={C.lilac}>charge mode: HORN low</Lb>
          <Lb at="40.56s" x={200} y={314} s={30} c={C.text} wt={600}>all four together</Lb>
          <Lb at="42.72s" x={1300} y={760} w={400} s={30} c={C.lilac} center wrap>low about 1/4</Lb>
          <Lb at="44.08s" x={200} y={370} s={30} c={C.lilac}>faster and faster</Lb>
          <Lb at="46.48s" x={TX + 260} y={TY - 260} s={30} c={C.lilac}>one pin picks the mode</Lb>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S6-2 Reading a timing diagram
const NAMES = ['HND1', 'FT2', 'HND2', 'FT1'];
export const F22: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 270, PW = 1720, PH = 640;
  const T0 = 400, TW = 1360, NC = 3;
  const rowY = (i: number) => PY + 90 + i * 120;
  const AMP = 60;
  const drawA = S.on('14.32s') ? clamp01((S.f - S.at('14.32s')) / (S.at('18.80s') - S.at('14.32s'))) : 0;
  const drawB = S.on('19.28s') ? clamp01((S.f - S.at('19.28s')) / (S.at('22.10s') - S.at('19.28s'))) : 0;
  const ptsA = squarePts(NC, 0, 0.25), ptsB = squarePts(NC, 0.5, 0.75);
  const bars = S.ease('8.88s', 10);
  const glow = S.on('8.88s') ? bump(S.lin('8.88s', 30)) : 0;
  const ring1 = S.ease('23.20s', 12), ring2 = S.ease('25.52s', 14);
  const ground = S.ease('27.12s', 14);
  const hoof = S.ease('28.32s', 16);
  const third = S.ease('30.72s', 14);
  const cyc = TW / NC;
  const X = (t: number) => T0 + t * TW;
  // low runs, as [t0, t1] per row
  const lows = (pairA: boolean) => {
    const r: [number, number][] = [];
    for (let k = 0; k < NC; k++) {
      const a = k / NC;
      if (pairA) r.push([a + 0.25 / NC, a + 1 / NC]); else { r.push([a, a + 0.5 / NC]); r.push([a + 0.75 / NC, a + 1 / NC]); }
    }
    return r;
  };
  const e1x = X(0.25 / NC), e2x = X(0.5 / NC);
  return (
    <>
      <H color={C.gold} at="0.30s">Reading a timing diagram</H>
      <Svg>
        <ScopePanel x={PX} y={PY} w={PW} h={PH} o={S.ease('3.36s', 14)}>
          {NAMES.map((n, i) => {
            const y = rowY(i);
            const pairA = i < 2;
            const p = pairA ? drawA : drawB;
            return (
              <g key={n}>
                {ground > 0 ? lows(pairA).map(([a, b], k) => <rect key={k} x={X(a)} y={y + AMP - 4} width={X(b) - X(a)} height={22} fill={rgba(C.slate, 0.22 * ground)} />) : null}
                {hoof > 0 ? lows(pairA).map(([a, b], k) => {
                  const cx = (X(a) + X(b)) / 2, cy = y + AMP + 10;
                  return <path key={'h' + k} d={`M${cx - 12},${cy - 6} C${cx - 12},${cy + 12} ${cx + 12},${cy + 12} ${cx + 12},${cy - 6} M${cx},${cy - 6} L${cx},${cy + 6}`} fill="none" stroke={C.slate} strokeWidth={3} opacity={clamp01(hoof * 3 - k * 0.3)} />;
                }) : null}
                {p > 0 ? <path d={tracePath(pairA ? ptsA : ptsB, T0, TW, y, y + AMP, p)} fill="none" stroke={C.gold} strokeWidth={4} /> : null}
              </g>
            );
          })}
        </ScopePanel>
        {/* names with bars */}
        {S.on('7.36s') ? NAMES.map((n, i) => <Barred key={n} x={PX + 40} y={rowY(i) + 42} t={n} a="start" s={34} bar={1} barC={mix(C.lilac, '#e8defe', glow)} o={S.ease('7.36s', 10, i * 3)} />) : null}
        {S.on('11.28s') ? <path d={`M${PX + 200},${rowY(0)} l14,0 l0,${rowY(3) + AMP - rowY(0)} l-14,0`} fill="none" stroke={C.lilac} strokeWidth={4} opacity={S.ease('11.28s', 10)} /> : null}
        {S.on('12.16s') ? <Arrow x1={T0} y1={PY + PH - 40} x2={T0 + TW} y2={PY + PH - 40} at="12.16s" color={C.gold} w={4} dur={20} /> : null}
        {/* one hand down, the other up */}
        {ring1 > 0 ? <ellipse cx={lerp(e1x, (e1x + e2x) / 2, ring2)} cy={lerp(rowY(0) + AMP / 2, (rowY(0) + rowY(2)) / 2 + AMP / 2, ring2)} rx={lerp(26, (e2x - e1x) / 2 + 30, ring2)} ry={lerp(46, (rowY(2) - rowY(0)) / 2 + 50, ring2)} fill="none" stroke={C.blue} strokeWidth={4} opacity={ring1} /> : null}
        {/* down 3/4 */}
        {third > 0 ? <path d={`M${X(0.25 / NC)},${rowY(3) + AMP + 50} l0,14 l${cyc * 0.75},0 l0,-14`} fill="none" stroke={C.slate} strokeWidth={4} opacity={third} /> : null}
      </Svg>
      <Lb at="4.80s" x={1560} y={PY + 16} s={30} c={C.gold}>normal mode</Lb>
      <Lb at="11.28s" x={PX + 230} y={PY + PH + 12} s={28} c={C.lilac}>active low</Lb>
      <Lb at="12.16s" d={10} x={T0 + TW - 130} y={PY + PH - 34} s={26} c={C.gold}>time →</Lb>
      <Lb at="25.52s" x={X(0.5 / NC) + 90} y={rowY(1) + 4} s={28} c={C.blue} out="s6">one hand down, then the other up</Lb>
      <Lb at="30.72s" x={X(0.25 / NC) + 20} y={PY + PH + 12} s={30} c={C.slate}>down 3/4 of the time</Lb>
      <Lb at="28.32s" x={1180} y={PY + PH + 12} s={28} c={C.slate}>low: a hoof planted</Lb>
    </>
  );
};

// ================================================================ S6-3 Pause: which is charge mode?
const DIPS = [0.36, 0.5, 0.61, 0.7, 0.77, 0.82, 0.86];
const dipW = (i: number) => (i < DIPS.length - 1 ? (DIPS[i + 1] - DIPS[i]) : 0.04) * 0.25;
const bPts = (crashAt = 1): [number, number][] => {
  const p: [number, number][] = [[0, 1]];
  DIPS.forEach((d, i) => { if (d < crashAt) p.push([d, 1], [d, 0], [d + dipW(i), 0], [d + dipW(i), 1]); });
  p.push([crashAt, 1]);
  return p;
};
const invert = (pts: [number, number][]) => pts.map(([t, l]) => [t, 1 - l] as [number, number]);
export const F23: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 330, PW = 1720, PH = 660;
  const T0 = 300, TW = 1480, DASH = 0.22;
  const X = (t: number) => T0 + t * TW;
  const horn = S.ease('0.32s', 18);
  const pulled = S.ease('2.72s', 10);
  const three = S.ease('5.24s', 16);
  const pickB = S.ease('13.48s', 12);
  const stepP = S.on('15.24s') ? bump(S.lin('15.24s', 20)) : 0;
  const cLit = S.ease('20.84s', 10);
  const flip = S.ease('24.60s', 20);
  const full = S.ease('25.68s', 22);
  const crashP = S.on('31.20s') ? clamp01((S.f - S.at('31.20s')) / (S.at('34.44s') - S.at('31.20s'))) : 0;
  const crash = S.ease('34.44s', 10);
  const band = S.ease('36.40s', 14);
  const ramp = S.ease('39.92s', 16);
  const hornPts: [number, number][] = [[0, 1], [DASH, 1], [DASH, 0], [1, 0]];
  const stripY = [470, 640, 810];
  const SH = 120; // strip height
  const AMP = 16;
  const lineYs = (y0: number, h: number) => [0, 1, 2, 3].map(k => y0 + 14 + k * (h - 28) / 4);
  const normalA = squarePts(4, 0, 0.25), normalB = squarePts(4, 0.5, 0.75);
  // the full diagram
  const FY0 = 470, FH = 460;
  const after = (S.on('25.68s') ? 1 : 0);
  const crashT = 0.89;
  const fullPts: [number, number][] = (() => {
    const p = bPts(crashT);
    if (!S.on('34.44s')) return p;
    return [...p, [0.92, 1], [0.92 + 0.04 * 1, lerp(1, 0, 1)], [1, 0]] as [number, number][];
  })();
  return (
    <>
      <H color={C.lilac} at="0.30s">Which is charge mode?</H>
      <In at="8.96s" x={100} y={228}>
        <div style={txt(40, 700, C.text)}>HORN is pulled low. <span style={{color: C.gold}}>Which panel is charge mode?</span></div>
      </In>
      <Svg>
        <ScopePanel x={PX} y={PY} w={PW} h={PH} o={horn}>
          {/* HORN */}
          {band > 0 ? <rect x={X(crashT)} y={PY + 40} width={X(1) - X(crashT)} height={60} fill={rgba(C.gold, 0.2 * band)} /> : null}
          <path d={tracePath(hornPts.map(([t, l]) => [t, S.on('2.72s') ? l : 1]) as any, T0, TW, PY + 40, PY + 100, horn)} fill="none" stroke={C.gold} strokeWidth={4} />
          {band > 0 ? <path d={`M${X(crashT)},${PY + 40} L${X(1)},${PY + 40}`} stroke={C.gold} strokeWidth={4} opacity={band} /> : null}
          {pulled > 0 ? <line x1={X(DASH)} y1={PY + 20} x2={X(DASH)} y2={PY + PH - 20} stroke={C.text} strokeWidth={3} strokeDasharray="10 8" opacity={pulled * 0.8} /> : null}
          {/* three candidates */}
          {three > 0 && full < 1 ? ['A', 'B', 'C'].map((L, k) => {
            const y0 = stripY[k];
            const dim = L === 'A' ? pickB : L === 'C' ? (S.on('24.60s', 20) ? 1 : 0) * 0.7 : 0;
            const o = three * (1 - 0.65 * dim) * (L === 'B' ? 1 : 1 - full);
            return (
              <g key={L} opacity={o}>
                <rect x={T0 - 30} y={y0} width={TW + 40} height={SH} rx={10} fill={L === 'C' && cLit > 0 && !S.on('24.60s', 20) ? rgba(C.lilac, 0.12 * cLit) : 'none'} stroke={C.line} strokeWidth={2} />
                {lineYs(y0, SH).map((ly, j) => {
                  let pts: [number, number][];
                  if (L === 'A') pts = j % 2 === 0 ? normalA : normalB;
                  else if (L === 'B') pts = bPts();
                  else pts = flip > 0 ? invert(bPts()) : invert(bPts());
                  const yy = L === 'C' ? lerp(ly, lineYs(stripY[1], SH)[j], flip) - (stripY[1] - y0) * 0 : ly;
                  const hi = L === 'C' ? lerp(yy, yy + AMP, flip) : yy;
                  const lo = L === 'C' ? lerp(yy + AMP, yy, flip) : yy + AMP;
                  return <path key={j} d={tracePath(pts, T0, TW, hi, lo)} fill="none" stroke={L === 'B' && stepP > 0 ? mix(C.gold, '#fff3d6', stepP) : C.gold} strokeWidth={L === 'B' ? 3 + 2 * stepP : 3} />;
                })}
              </g>
            );
          }) : null}
          {/* the full picture */}
          {full > 0 ? (
            <g opacity={full}>
              {[0, 1, 2, 3].map(j => {
                const y = FY0 + 30 + j * (FH / 4);
                const pts = fullPts.map(([t, l]) => [t, t >= 0.92 ? lerp(1, 0, clamp01((t - 0.92) / 0.04)) * (ramp > 0 ? 1 : 1) : l]) as [number, number][];
                const up = S.on('31.20s') ? lerp(DIPS[0] - 0.01, S.on('34.44s') ? (ramp > 0 ? lerp(0.92, 1, ramp) : 0.92) : crashT, S.on('34.44s') ? 1 : crashP) : DIPS[0] - 0.01;
                return <path key={j} d={tracePath(pts, T0, TW, y, y + 50, up)} fill="none" stroke={C.gold} strokeWidth={4} />;
              })}
              {['HND1', 'FT2', 'HND2', 'FT1'].map((n, j) => <Barred key={n} x={PX + 30} y={FY0 + 70 + j * (FH / 4)} t={n} a="start" s={28} bar={1} o={clamp01(2 * full - 1)} />)}
            </g>
          ) : null}
          {crash > 0 ? <path d={`M${X(crashT)},${PY + 120} l-16,60 l28,40 l-24,60 l30,50 l-22,70 l26,60 l-20,60`} fill="none" stroke={C.red} strokeWidth={5} opacity={crash} /> : null}
        </ScopePanel>
        <Barred x={PX + 30} y={PY + 82} t="HORN" a="start" s={28} bar={0} o={horn} />
        {/* bracket on one dip, spacing marks */}
        {S.on('17.32s') && full < 1 ? <path d={`M${X(DIPS[1])},${stripY[1] - 8} l0,-12 l${dipW(1) * TW},0 l0,12`} fill="none" stroke={C.lilac} strokeWidth={4} opacity={S.ease('17.32s', 10) * (1 - full)} /> : null}
        {S.on('19.64s') && full < 1 ? DIPS.slice(0, 5).map((d, i) => <line key={i} x1={X(d)} y1={stripY[1] + SH + 8} x2={X(DIPS[i + 1])} y2={stripY[1] + SH + 8} stroke={C.lilac} strokeWidth={4} opacity={S.ease('19.64s', 10, i * 2) * (1 - full)} />) : null}
        {/* Te and Tu */}
        {S.on('28.44s') ? <Arrow x1={X(DASH)} y1={FY0 - 6} x2={X(DIPS[0])} y2={FY0 - 6} at="28.44s" color={C.text} w={3} dur={12} /> : null}
        {S.on('38.44s') ? <Arrow x1={X(crashT)} y1={FY0 - 6} x2={X(0.92)} y2={FY0 - 6} at="38.44s" color={C.text} w={3} dur={10} /> : null}
      </Svg>
      {three > 0 && full < 1 ? ['A', 'B', 'C'].map((L, k) => (
        <div key={L} style={{position: 'absolute', left: PX + 40, top: stripY[k] + 30, opacity: three * clamp01(1 - 3 * full) * (L === 'A' ? 1 - 0.65 * pickB : 1), width: 64, height: 64, borderRadius: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: `4px solid ${L === 'B' && pickB > 0 ? C.green : C.line}`, ...txt(36, 800, L === 'B' && pickB > 0 ? C.green : C.text)}}>{L}</div>
      )) : null}
      <Lb at="13.48s" x={PX + 120} y={stripY[1] + 40} s={30} c={C.green} out="s3">✓</Lb>
      <Lb at="17.32s" x={X(DIPS[1]) - 20} y={stripY[1] - 60} s={26} c={C.lilac} out="s3">low 1/4</Lb>
      <Lb at="19.64s" x={X(DIPS[5]) + 30} y={stripY[1] + SH + 14} s={26} c={C.lilac} out="s3">closer and closer</Lb>
      <Lb at="24.60s" x={X(0.9) - 60} y={stripY[2] + 36} s={28} c={C.lilac} out="s3">C forgot the bars</Lb>
      <Lb at="29.16s" x={(X(DASH) + X(DIPS[0])) / 2 - 20} y={FY0 - 56} s={30} c={C.text} mono>Te</Lb>
      <Lb at="34.44s" x={X(crashT) - 150} y={PY + 130} s={30} c={C.red} wt={900}>CRASH</Lb>
      <Lb at="38.44s" x={X(crashT) + 6} y={FY0 - 56} s={30} c={C.text} mono>Tu</Lb>
      <Lb at="36.40s" x={X(0.6)} y={PY - 46} s={26} c={C.gold}>HORN drawn both high and low</Lb>
      <Lb at="41.04s" x={X(0.93) - 200} y={PY + PH - 60} w={260} s={28} c={C.gold} right>boot sequence</Lb>
      <Ring x={1760} y={190} />
      {void after}
    </>
  );
};

// ================================================================ S6-4 The rest of the notation
export const F24: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 250, PW = 1150, PH = 720;
  const T0 = 300, TW = 920;
  const X = (t: number) => T0 + t * TW;
  const rows = ['VIN', 'HORN', 'HND1', 'FT2', 'HND2', 'FT1'];
  const rowY = (i: number) => PY + 60 + i * 108;
  const AMP = 48;
  const WAKE0 = 0.08, WAKE1 = 0.42, WALK1 = 0.6;
  const vin = S.ease('3.12s', 10);
  const hornB = S.ease('13.52s', 16);
  const ramp = S.ease('18.08s', 18);
  const dashed = S.ease('22.08s', 12);
  const pulses = S.ease('26.80s', 24);
  const KX = 1290, KY = 250, KW = 530;
  const keyRows: [React.ReactNode, string, string][] = [
    [<span><b>arrow with a name:</b> look up its value in the table</span>, '9.88s', C.text],
    [<span><b>both levels:</b> unknown, or not watched</span>, '15.84s', C.text],
    [<span><b>ramp:</b> changing</span>, '20.80s', C.text],
    [<span><b>dashed line:</b> this before that</span>, '24.40s', C.text],
    [<span><b>read the footnotes</b></span>, '28.96s', C.gold],
  ];
  const req = S.ease('32.24s', 12);
  return (
    <>
      <H color={C.gold} at="0.30s">The rest of the notation</H>
      <Svg>
        <ScopePanel x={PX} y={PY} w={PW} h={PH} o={S.ease('0.28s', 12)}>
          {rows.map((n, i) => {
            const y = rowY(i);
            let el: React.ReactNode = null;
            if (i === 0) el = <path d={tracePath([[0, 0], [WAKE0, 0], [WAKE0, 1], [1, 1]], T0, TW, y, y + AMP, vin > 0 ? 1 : 0.0001)} fill="none" stroke={C.gold} strokeWidth={4} opacity={vin > 0 ? 1 : 0.35} />;
            if (i === 1 && hornB > 0) el = (
              <g opacity={hornB}>
                <rect x={X(0)} y={y} width={X(WAKE1) - X(0)} height={AMP} fill={rgba(C.gold, 0.18)} />
                <path d={`M${X(0)},${y} L${X(WAKE1)},${y} M${X(0)},${y + AMP} L${X(WAKE1)},${y + AMP} L${X(WAKE1)},${y} L${X(1)},${y}`} fill="none" stroke={C.gold} strokeWidth={4} />
              </g>
            );
            if (i >= 2 && ramp > 0) {
              const pairA = i === 2 || i === 3;
              const base: [number, number][] = [[0, 1], [0.3, 1], [0.38, 0], [WALK1, 0]];
              const pul: [number, number][] = pairA ? [[WALK1, 0], [WALK1 + 0.02, 0], [WALK1 + 0.02, 1], [WALK1 + 0.1, 1], [WALK1 + 0.1, 0], [1, 0]] : [[WALK1, 0], [WALK1 + 0.18, 0], [WALK1 + 0.18, 1], [WALK1 + 0.26, 1], [WALK1 + 0.26, 0], [1, 0]];
              el = (
                <g>
                  <path d={tracePath(base, T0, TW, y, y + AMP, lerp(0, WALK1, ramp))} fill="none" stroke={C.gold} strokeWidth={4} />
                  {pulses > 0 ? <path d={tracePath(pul, T0, TW, y, y + AMP, lerp(WALK1, 1, pulses))} fill="none" stroke={C.gold} strokeWidth={4} /> : null}
                </g>
              );
            }
            return <g key={n}>{el}</g>;
          })}
          {dashed > 0 ? <line x1={X(WAKE1)} y1={PY + 30} x2={X(WAKE1)} y2={PY + PH - 30} stroke={C.text} strokeWidth={3} strokeDasharray="10 8" opacity={dashed} /> : null}
          {S.on('28.96s') ? <Tx x={X(0.98)} y={PY + 50} s={40} c={C.gold} o={S.ease('28.96s', 10)}>*</Tx> : null}
        </ScopePanel>
        {rows.map((n, i) => <Barred key={n} x={PX + 30} y={rowY(i) + 36} t={n} a="start" s={28} bar={i >= 2 ? 1 : 0} o={S.ease('0.28s', 10)} />)}
        {S.on('5.04s') ? <Arrow x1={X(WAKE0)} y1={rowY(0) + AMP + 22} x2={X(WAKE1)} y2={rowY(0) + AMP + 22} at="5.04s" color={C.text} w={3} dur={14} /> : null}
        {S.on('25.92s') ? <Arrow x1={X(WAKE1)} y1={rowY(1) + AMP + 24} x2={X(WALK1)} y2={rowY(1) + AMP + 24} at="25.92s" color={C.text} w={3} dur={12} /> : null}
      </Svg>
      <Lb at="6.44s" x={(X(WAKE0) + X(WAKE1)) / 2 - 60} y={rowY(0) + AMP + 26} w={120} s={26} c={C.text} center mono>TWAKE</Lb>
      <Lb at="25.92s" x={(X(WAKE1) + X(WALK1)) / 2 - 60} y={rowY(1) + AMP + 28} w={120} s={26} c={C.text} center mono>TWALK</Lb>
      {/* the key card */}
      <In at="0.28s" x={KX} y={KY} w={KW} h={720}>
        <Paper w={KW} h={720} pad="22px 26px" style={{position: 'relative'}}>
          <div style={{display: 'flex', ...txt(30, 900, INK), borderBottom: `3px solid ${INK}`, paddingBottom: 8}}><span style={{width: 130}}>mark</span><span>means</span></div>
          {keyRows.map(([t, k, c], i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, height: 118, borderBottom: `1.5px solid ${rgba(INK, 0.18)}`, opacity: S.ease(k, 12)}}>
              <svg width={110} height={60} style={{flexShrink: 0}}>
                {i === 0 ? <g><line x1={8} y1={30} x2={92} y2={30} stroke={INK} strokeWidth={3} /><path d="M92,30 l-14,-8 l0,16 Z" fill={INK} /></g>
                  : i === 1 ? <g><rect x={6} y={12} width={96} height={36} fill={rgba(C.gold, 0.35)} /><line x1={6} y1={12} x2={102} y2={12} stroke={INK} strokeWidth={3} /><line x1={6} y1={48} x2={102} y2={48} stroke={INK} strokeWidth={3} /></g>
                  : i === 2 ? <path d="M6,12 L40,12 L70,48 L104,48" fill="none" stroke={INK} strokeWidth={3} />
                  : i === 3 ? <line x1={55} y1={4} x2={55} y2={56} stroke={INK} strokeWidth={3} strokeDasharray="7 6" />
                  : <text x={55} y={50} textAnchor="middle" fill="#b07a12" fontSize={52} fontWeight={900}>*</text>}
              </svg>
              <div style={{...txt(26, 600, i === 4 ? '#8a5a00' : INK), whiteSpace: 'normal', lineHeight: 1.2, flex: 1}}>{t}{i === 0 && S.on('10.64s') ? <div style={{marginTop: 6, display: 'inline-block', padding: '2px 10px', border: `2px dashed ${INK2}`, borderRadius: 6, ...txt(24, 700, INK, true)}}>TWAKE = ?</div> : null}</div>
              {req > 0 ? <div style={{width: 30, height: 30, flexShrink: 0, borderRadius: 6, background: rgba(C.blue, 0.85), opacity: clamp01(req * 3 - i * 0.4)}} /> : null}
            </div>
          ))}
        </Paper>
      </In>
      <Illus x={KX} y={KY + 732} t="illustration" at="0.28s" d={8} />
      {req > 0 ? <div style={{position: 'absolute', left: KX + KW - 330, top: KY - 46, opacity: req, display: 'flex', gap: 10, alignItems: 'center'}}><div style={{width: 24, height: 24, borderRadius: 5, background: C.blue}} /><span style={txt(26, 700, C.blue)}>my code must meet this</span></div> : null}
    </>
  );
};

// ================================================================ S6-5 Errata
export const F25: React.FC = () => {
  const S = useS();
  const FX0 = 100, FY0 = 250, FW = 600, FH = 520;
  const EX = 760, EY = 250, EW = 520, EH = 500;
  const TX = 1560, TY = 470, ts = 1.15;
  const ln1 = S.ease('4.88s', 14), ln2 = S.ease('6.24s', 14);
  const toro = S.ease('10.52s', 16);
  const light = S.ease('11.76s', 16);
  const holes = S.ease('13.52s', 14);
  const leak = S.on('11.76s') && !S.on('17.20s') ? clamp01((S.f - S.at('11.76s')) / (S.at('17.20s') - S.at('11.76s'))) : 0;
  const leakO = S.on('11.76s') ? clamp01(S.lin('11.76s', 20)) * (1 - S.ease('14.24s', S.at('17.20s') - S.at('14.24s'))) : 0;
  const frillDim = S.ease('18.88s', 14);
  const promise = S.ease('24.56s', 18);
  const strike = S.ease('27.68s', 12);
  const cover = S.ease('29.68s', 16);
  const tags = S.ease('38.08s', 20), tags2 = S.ease('39.44s', 14);
  const frillX = TX + 108 * ts, frillY = TY - 46 * ts;
  return (
    <>
      <H color={C.red} at="0.30s">Errata</H>
      <In at="0.20s" x={0} y={0} from="fade">
        <FrontPage x={FX0} y={FY0} w={FW} h={FH} featCustom={
          <div>{FEATURES.map((f, i) => <div key={i} style={{display: 'flex', gap: 8, marginBottom: 6, opacity: i === 2 ? 1 - promise * 0.8 : 1}}><span style={txt(23, 800, INK)}>•</span><span style={{...txt(23, 600, INK), whiteSpace: 'normal'}}>{f}</span></div>)}</div>
        } />
      </In>
      {/* the light leak: a copy layer at reduced opacity behind a soft mask, warm colours only */}
      {leakO > 0.01 && leak > 0 && leak < 1 ? (
        <div style={{position: 'absolute', left: 880, top: 200, width: 900, height: 600, opacity: 0.45 * leakO, WebkitMaskImage: `radial-gradient(ellipse 60% 55% at ${frillX - 880}px ${frillY - 200}px, black 0%, transparent 100%)`, maskImage: `radial-gradient(ellipse 60% 55% at ${frillX - 880}px ${frillY - 200}px, black 0%, transparent 100%)`}}>
          <Fx w={900} h={600} effects={[lightLeak({seed: 4, hueShift: 20, progress: clamp01(0.15 + 0.6 * leak)})]}>
            <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at ${frillX - 880}px ${frillY - 200}px, ${C.gold}, ${PAPER} 45%, ${C.gold} 100%)`}} />
          </Fx>
        </div>
      ) : null}
      {/* the errata sheet */}
      <In at="1.88s" x={EX} y={EY + 40 * cover} w={EW} h={EH} style={{zIndex: 3}}>
        <Paper w={EW} h={EH} pad="22px 26px" edge={C.red} style={{position: 'relative'}}>
          <div style={{...txt(30, 900, INK), whiteSpace: 'normal', lineHeight: 1.15}}>Analog Triceratops Datasheet Errata</div>
          <div style={{...txt(24, 600, INK2), marginTop: 6, marginBottom: 14}}>Clarifications/corrections to the datasheet</div>
          <div style={{...txt(26, 700, C.red), opacity: S.ease('16.68s', 10), whiteSpace: 'normal', marginBottom: 10}}>the frill is not recommended for use</div>
          {S.on('20.08s') ? (
            <div style={{borderTop: `2px solid ${rgba(INK, 0.3)}`, paddingTop: 10, opacity: S.ease('20.08s', 10)}}>
              <div style={txt(24, 600, INK)}><i>T. horridus, T. prorsus</i> → Analog Triceratops</div>
              <div style={{...txt(24, 600, INK), marginTop: 6, opacity: S.ease('20.08s', 10, 8)}}><i>T. latus, T. utahensis</i> → Analog Torosaurus</div>
            </div>
          ) : null}
        </Paper>
      </In>
      {S.on('16.68s') ? (
        <div style={{position: 'absolute', left: EX + 60, top: EY + EH - 20 + 40 * cover, padding: '10px 20px', borderRadius: 8, background: C.gold, border: `3px solid ${PAPER}`, transform: 'rotate(-3deg)', zIndex: 4, opacity: S.ease('16.68s', 10, 6), ...txt(28, 900, INK)}}>store away from light</div>
      ) : null}
      <Svg>
        {ln1 > 0 ? <line x1={EX} y1={EY + 60} x2={lerp(EX, FX0 + FW, ln1)} y2={EY + 60} stroke={C.red} strokeWidth={3} /> : null}
        {ln2 > 0 ? <line x1={EX + EW} y1={EY + 120} x2={lerp(EX + EW, TX - 200, ln2)} y2={lerp(EY + 120, TY, ln2)} stroke={C.red} strokeWidth={3} /> : null}
        {light > 0 ? <circle cx={frillX} cy={frillY} r={120} fill={rgba(C.gold, 0.18 * light * (1 - frillDim))} /> : null}
        {toro > 0 ? <g opacity={0.3 * toro}><Trike x={TX + 50} y={TY - 40} s={ts} big c={C.dim} /></g> : null}
        <Trike x={TX} y={TY} s={ts} o={S.ease('0.20s', 10)} holes={holes} frill={1 - frillDim} />
      </Svg>
      <Lb at="10.52s" x={TX - 40} y={TY + 140} w={300} s={26} c={C.dim} center>Torosaurus</Lb>
      {/* the front page's promise, pinned and struck */}
      {promise > 0 ? (
        <div style={{position: 'absolute', left: lerp(FX0 + 50, EX + 40, promise), top: lerp(FY0 + 290, EY + 300, promise), zIndex: 2, padding: '8px 18px', background: PAPER, borderRadius: 6, boxShadow: '0 8px 20px rgba(0,0,0,0.4)', ...txt(30, 700, INK)}}>
          No fenestrae frills
          {strike > 0 ? <div style={{position: 'absolute', left: 10, top: '50%', height: 5, width: `${strike * 92}%`, background: C.red}} /> : null}
        </div>
      ) : null}
      <Lb at="29.68s" x={EX + EW + 30} y={EY + 380} s={34} c={C.red}>errata win</Lb>
      {/* the search field */}
      {S.on('32.32s') ? (
        <div style={{position: 'absolute', left: 1320, top: 760, width: 500, padding: '12px 20px', borderRadius: 30, border: `3px solid ${C.dim}`, background: C.panel, opacity: S.ease('32.32s', 8), ...txt(28, 600, C.text)}}>
          ⌕ {'part number + errata'.slice(0, Math.floor(20 * S.lin('32.32s', 24)))}
        </div>
      ) : null}
      {/* revisions meeting */}
      {tags > 0 ? (
        <>
          <div style={{position: 'absolute', left: lerp(100, 520, tags), top: 900, opacity: tags}}><Pill c={C.teal} s={30}>datasheet rev. <span style={{fontFamily: MONO}}>B</span></Pill></div>
          <div style={{position: 'absolute', left: lerp(1500, 950, tags2), top: 900, opacity: tags2}}><Pill c={C.slate} s={30}>chip rev. <span style={{fontFamily: MONO}}>B</span></Pill></div>
        </>
      ) : null}
      <Illus x={1300} y={908} t="for example" at="39.44s" d={8} />
    </>
  );
};

// ================================================================ S6-6 The tortoise wins
const Tortoise: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-40,0 C-40,-34 40,-34 40,0 Z" fill={rgba(C.green, 0.3)} stroke={C.green} strokeWidth={4} />
    <circle cx={50} cy={-6} r={11} fill={rgba(C.green, 0.3)} stroke={C.green} strokeWidth={4} />
    {[-26, -8, 12, 28].map(lx => <line key={lx} x1={lx} y1={0} x2={lx} y2={12} stroke={C.green} strokeWidth={6} strokeLinecap="round" />)}
  </g>
);
const Hare: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={40} ry={20} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={4} />
    <circle cx={40} cy={-16} r={14} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={4} />
    <path d="M38,-28 L30,-62 L42,-30 M48,-28 L52,-62 L52,-28" fill="none" stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
    <line x1={-26} y1={16} x2={-46} y2={28} stroke={C.slate} strokeWidth={5} /><line x1={20} y1={16} x2={34} y2={28} stroke={C.slate} strokeWidth={5} />
  </g>
);
export const F26: React.FC = () => {
  const S = useS();
  const CX = 960, CY = 560, RX = 620, RY = 200;
  const lucky = S.ease('0.80s', 14) * (1 - S.ease('0.80s', 14, 40));
  const loop = S.ease('6.64s', 14);
  const open = S.ease('s1', 18);
  const st: [string, string][] = [['read', '8.32s'], ['write the interface', '9.36s'], ['reread', '10.32s'], ['get it talking', '11.64s'], ['reread', '12.56s'], ['use the chip', '14.24s']];
  const ang = (i: number) => Math.PI - (i / 5) * Math.PI; // stations along the top of the oval, left to right
  const SP = (i: number) => [CX + RX * Math.cos(ang(i)), CY - RY * Math.sin(ang(i))];
  const reached = st.filter(([, k]) => S.on(k)).length - 1;
  const tPos = (() => {
    if (reached < 0) return 0;
    const k = st[reached][1];
    const nk = st[reached + 1]?.[1];
    if (!nk) return reached;
    return reached + clamp01((S.f - S.at(k)) / (S.at(nk) - S.at(k))) * 0.8;
  })();
  const ta = Math.PI - (tPos / 5) * Math.PI;
  const green = S.ease('15.84s', 14);
  const hare = S.on('17.52s') ? clamp01((S.f - S.at('17.52s')) / 30) : 0;
  const days = S.on('21.20s') ? clamp01((S.f - S.at('21.20s')) / 24) : 0;
  const fade = S.ease('s3', 14);
  const feat = S.ease('24.72s', 18);
  const cc = S.on('24.72s') ? clamp01((S.f - S.at('24.72s')) / (S.at('26.64s') - S.at('24.72s'))) : 0;
  const ccOn = S.on('24.72s') && cc < 1;
  const FCX = 560, FCY = 300, FCW = 800, FCH = 440;
  const shelf: [string, string][] = [['user manual', '30.00s'], ['application notes + vendor example code', '31.04s'], ["other people’s code for this part", '33.84s']];
  const tickN = S.on('26.64s') ? Math.floor(clamp01(S.lin('26.64s', 20)) * 5.99) : 0;
  return (
    <>
      <H color={C.green} at="0.30s">The tortoise wins</H>
      <div style={{opacity: clamp01(1 - 0.8 * fade - 0.15 * feat)}}>
        <Svg>
          {/* datasheet and chip, the rare direct path */}
          <g opacity={1 - open}>
            <rect x={260} y={420} width={160} height={210} rx={8} fill={PAPER} />
            {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={280} y1={450 + i * 26} x2={400 - (i % 2) * 30} y2={450 + i * 26} stroke={rgba(INK, 0.35)} strokeWidth={6} />)}
            <Chip x={1600} y={525} w={150} h={150} pins={4} />
            {lucky > 0 ? <line x1={440} y1={525} x2={lerp(440, 1500, lucky)} y2={525} stroke={C.gold} strokeWidth={5} opacity={lucky} /> : null}
            {loop > 0 ? <ellipse cx={690} cy={525} rx={260} ry={150} fill="none" stroke={C.blue} strokeWidth={4} strokeDasharray="1700 1700" strokeDashoffset={1700 * (1 - loop)} /> : null}
          </g>
          {/* the track */}
          {open > 0 ? (
            <g opacity={open}>
              <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke={green > 0 ? mix(C.line, C.green, green) : C.line} strokeWidth={14} />
              {st.map(([t, k], i) => {
                const [x, y] = SP(i);
                const on = S.on(k);
                return <circle key={i} cx={x} cy={y} r={18} fill={on ? (i === 5 ? C.blue : C.green) : C.bg} stroke={on ? C.green : C.dim} strokeWidth={4} />;
              })}
              <Tortoise x={CX + RX * Math.cos(ta)} y={CY - RY * Math.sin(ta) - 24} s={1.2} />
            </g>
          ) : null}
          {/* the hare */}
          {hare > 0 ? (
            <g>
              <Hare x={lerp(300, 1500, hare)} y={CY + 60} s={1.2} />
              {S.on('19.28s') ? <rect x={1440} y={CY + 110} width={110} height={70} rx={8} fill="#0d1328" stroke={C.blue} strokeWidth={3} opacity={S.ease('19.28s', 8)} /> : null}
            </g>
          ) : null}
          {days > 0 ? Array.from({length: 5}, (_, i) => <rect key={i} x={1250 + i * 92} y={CY + 230} width={80} height={60} rx={8} fill={clamp01(days * 5 - i) > 0.5 ? rgba(C.red, 0.75) : 'none'} stroke={C.red} strokeWidth={3} />) : null}
        </Svg>
        {open < 1 ? <Lb at="0.80s" x={880} y={470} w={200} s={28} c={C.gold} center out="5.92s">rare</Lb> : null}
        {open < 1 ? <In at="5.92s" x={520} y={680} w={340} out="s1"><div style={{background: '#0d1328', border: `2px solid ${C.blue}`, borderTop: `6px solid ${C.blue}`, borderRadius: 12, padding: '14px 20px', ...txt(28, 700, C.blue)}}>driver</div></In> : null}
        {open > 0 ? st.map(([t, k], i) => {
          const [x, y] = SP(i);
          return <div key={i} style={{position: 'absolute', left: x - 140, top: y - (i === 0 || i === 5 ? -30 : 74), width: 280, textAlign: 'center', opacity: open * (S.on(k) ? 1 : 0.4), ...txt(28, 700, S.on(k) ? C.text : C.dim)}}>{t}</div>;
        }) : null}
        <Lb at="17.52s" x={520} y={CY + 110} s={28} c={C.slate}>hare: skims, writes it all at once</Lb>
        <Lb at="21.20s" x={1250} y={CY + 300} s={26} c={C.red}>debugging all week</Lb>
      </div>
      {/* the feature list, warmed back to colour */}
      {feat > 0 ? (
        <div style={{position: 'absolute', left: FCX, top: FCY + (1 - feat) * 50, width: FCW, height: FCH, opacity: Math.min(1, feat * 2)}}>
          <Fx w={FCW} h={FCH} effects={ccOn ? [colorCorrection({saturation: Math.max(0, cc), temperature: Math.max(-1, Math.min(1, -0.35 * (1 - cc))), exposure: -0.3 * (1 - cc)})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: PAPER, padding: '24px 32px', boxSizing: 'border-box'}}>
              <div style={{...txt(34, 900, INK), borderBottom: `3px solid ${C.gold}`, paddingBottom: 6, marginBottom: 14}}>Features</div>
              {FEATURES.map((f, i) => (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12}}>
                  <div style={{width: 18, height: 18, borderRadius: 9, background: [C.teal, C.blue, C.gold, C.lilac, C.copper][i]}} />
                  <span style={txt(32, 700, INK)}>{f}</span>
                  {i < tickN ? <span style={{...txt(32, 900, '#1d8a54'), marginLeft: 'auto'}}>✓</span> : null}
                </div>
              ))}
            </div>
          </Fx>
        </div>
      ) : null}
      <Lb at="26.64s" x={FCX + FCW + 30} y={FCY + 20} s={34} c={C.green}>now it makes sense</Lb>
      {/* the shelf of other sources */}
      {S.on('28.08s') ? <div style={{position: 'absolute', left: 100, top: 950, width: 1720, height: 10, borderRadius: 5, background: C.slate, opacity: S.ease('28.08s', 10)}} /> : null}
      {shelf.map(([t, k], i) => (
        <In key={k} at={k} x={[110, 470, 1180][i]} y={850} from="down">
          <div style={{padding: '14px 22px', borderRadius: 8, background: PAPER, ...txt(28, 700, INK), boxShadow: '0 8px 20px rgba(0,0,0,0.4)'}}>{t}</div>
        </In>
      ))}
    </>
  );
};
