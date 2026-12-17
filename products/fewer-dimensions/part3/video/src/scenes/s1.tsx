// Scenes for section 1: Two classes
import React from 'react';
import {interpolateColors} from 'remotion';
import {cornerPin} from '@remotion/effects/corner-pin';
import {invert} from '@remotion/effects/invert';
import {C, FONT, MONO, H, Svg, In, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {CA, CB, MU, WP, WL, ANG_P, ANG_L, M1, M2v, DM, SB, S1, S2, SW, SWE, Cloud, Needle, Bearings, Lbl, Txt, Mx, Frac, Mat, Bracket, Draw, damp, toS, dot, dir, lerp, clamp01, proj, mat2, f2, ellipseD, DEG, rnd, mx, Pl, V2, M2, inv2} from '../motifs';

// ---------------------------------------------------------------- F03 Far means, tight classes
const W3 = -35;                    // "any w", plain ink
const WV: V2 = dir(W3);
const BX = {x: 160, y: 220, w: 1000, h: 780};
const K3 = 78, KR = 190, RX2 = 900;
const RY = BX.y + BX.h / 2, RCX = BX.x + BX.w / 2;
export const F03: React.FC = () => {
  const S = useS();
  const P = proj(WV);
  const mz = dot(MU, WV);
  const zoom = S.ease('6.56s', 18);
  const zx = (z: number) => lerp(RCX, RX2, zoom) + lerp(K3, KR, zoom) * (z - mz);
  // turn the plane so w lies level, then pin it flat onto w's line
  const turn = S.ease('2.64s', 26);
  const pin = S.ease('4.0s', 70);
  const swap = S.lin('6.56s', 10);
  const pinOn = S.on('2.64s') && swap < 1;
  const lo = lerp(0, 0.48, pin), hi = lerp(1, 0.52, pin);
  const rot = -W3 * turn; // degrees, counter-clockwise on screen
  const local = (p: V2): V2 => [BX.w / 2 + K3 * (p[0] - MU[0]), BX.h / 2 - K3 * (p[1] - MU[1])];
  // the ratio pieces
  const lift = S.ease('27.4s', 22), fall = S.ease('31.04s', 22);
  const zA = P.z1, zB = P.z2;
  const xm1 = zx(P.m1), xm2 = zx(P.m2);
  const xl = Math.min(xm1, xm2), xr = Math.max(xm1, xm2);
  const b1 = [zx(P.m1 - 2 * P.sd1), zx(P.m1 + 2 * P.sd1)], b2 = [zx(P.m2 - 2 * P.sd2), zx(P.m2 + 2 * P.sd2)];
  const FX = 1010, FY = 880; // fraction bar centre
  return (
    <>
      <H color={C.text}>Far means, tight classes</H>
      {swap < 1 ? (
        <div style={{opacity: 1 - swap}}>
          <Fx x={BX.x} y={BX.y} w={BX.w} h={BX.h} effects={pinOn && pin > 0 ? [cornerPin({topLeft: [0, lo], topRight: [1, lo], bottomRight: [1, hi], bottomLeft: [0, hi]})] : []}>
            <svg width={BX.w} height={BX.h} style={{position: 'absolute', left: 0, top: 0}}>
              <g transform={`rotate(${-rot} ${BX.w / 2} ${BX.h / 2})`}>
                {CA.map((p, i) => { const q = local(p); return <circle key={'a' + i} cx={q[0]} cy={q[1]} r={6.5} fill={C.blue} />; })}
                {CB.map((p, i) => { const q = local(p); return <circle key={'b' + i} cx={q[0]} cy={q[1]} r={6.5} fill={C.gold} />; })}
                {S.on('1.24s') ? <g opacity={S.lin('1.24s', 10)}>
                  <line x1={BX.w / 2 - WV[0] * 400} y1={BX.h / 2 + WV[1] * 400} x2={BX.w / 2 + WV[0] * 400} y2={BX.h / 2 - WV[1] * 400} stroke={rgba(C.text, 0.35)} strokeWidth={2} strokeDasharray="8 8" />
                  <Needle x={BX.w / 2} y={BX.h / 2} ang={W3} L={140} c={C.text} />
                </g> : null}
              </g>
            </svg>
          </Fx>
        </div>
      ) : null}
      <Illus x={120} y={248} t="one simulation" />
      <Lbl at="1.24s" out="2.64s" x={RCX + 130} y={RY + 84} s={36} w={700} mono c={C.text}>w</Lbl>
      <Lbl at="1.68s" out="2.64s" x={RCX + 170} y={RY + 84} s={36} w={800} c={C.gold}>?</Lbl>
      {/* the rail */}
      <Svg>
        {S.on('6.56s') ? <g opacity={swap}>
          <line x1={lerp(RCX, RX2, zoom) - 650 * lerp(0.4, 1, zoom)} y1={RY} x2={lerp(RCX, RX2, zoom) + 650 * lerp(0.4, 1, zoom)} y2={RY} stroke={C.slate} strokeWidth={3} strokeLinecap="round" />
          {zA.map((z, i) => <circle key={'a' + i} cx={zx(z)} cy={RY - 14} r={6} fill={C.blue} opacity={0.85} />)}
          {zB.map((z, i) => <circle key={'b' + i} cx={zx(z)} cy={RY + 14} r={6} fill={C.gold} opacity={0.85} />)}
        </g> : null}
        {/* projected means */}
        {S.on('12.8s') ? <g opacity={S.lin('12.8s', 10)}>
          <line x1={xm1} y1={RY - 150} x2={xm1} y2={RY + 50} stroke={C.blue} strokeWidth={5} />
          <line x1={xm2} y1={RY - 150} x2={xm2} y2={RY + 50} stroke={C.gold} strokeWidth={5} />
        </g> : null}
        {/* the green double arrow; it lifts into the numerator */}
        {S.on('15.08s') ? (() => {
          const p = S.ease('15.08s', 16);
          const c = (xl + xr) / 2, half = ((xr - xl) / 2 - 8) * p;
          return <g opacity={1 - 0.7 * lift}>
            <line x1={c - half} y1={RY - 80} x2={c + half} y2={RY - 80} stroke={C.green} strokeWidth={5} />
            <polygon points={`${c - half - 4},${RY - 80} ${c - half + 14},${RY - 90} ${c - half + 14},${RY - 70}`} fill={C.green} />
            <polygon points={`${c + half + 4},${RY - 80} ${c + half - 14},${RY - 90} ${c + half - 14},${RY - 70}`} fill={C.green} />
          </g>;
        })() : null}
        {/* scatter brackets, +-2 sd */}
        {S.on('18.84s') ? <g opacity={S.lin('18.84s', 10) * (1 - 0.7 * fall)}>
          <Bracket x0={b1[0]} x1={b1[1]} y={RY - 40} c={C.blue} up w={4} />
          <Bracket x0={b2[0]} x1={b2[1]} y={RY + 40} c={C.gold} w={4} />
        </g> : null}
        {S.on('30.0s') ? <line x1={FX - 170 * S.ease('30.0s', 14)} y1={FY} x2={FX + 170 * S.ease('30.0s', 14)} y2={FY} stroke={C.text} strokeWidth={4} strokeLinecap="round" /> : null}
        {S.on('36.68s') ? <line x1={FX - 150} y1={FY - 12} x2={FX - 150 + 300 * S.ease('36.68s', 14)} y2={FY - 12} stroke={C.green} strokeWidth={4} /> : null}
        {S.on('38.16s') ? <line x1={FX - 150} y1={FY + 88} x2={FX - 150 + 300 * S.ease('38.16s', 14)} y2={FY + 88} stroke={C.green} strokeWidth={4} /> : null}
      </Svg>
      <Lbl at="7.52s" x={220} y={330} s={48} w={500} mono c={C.text}>z = w^Tx</Lbl>
      <Lbl at="7.52s" d={6} x={520} y={342} s={32} w={500} c={C.dim}>one number per example</Lbl>
      <Lbl at="12.8s" x={xl - 70} y={RY - 160} s={34} w={700} mono c={xl === xm1 ? C.blue : C.gold}>{xl === xm1 ? 'm_1' : 'm_2'}</Lbl>
      <Lbl at="12.8s" x={xr + 14} y={RY - 160} s={34} w={700} mono c={xr === xm1 ? C.blue : C.gold}>{xr === xm1 ? 'm_1' : 'm_2'}</Lbl>
      <Lbl at="15.08s" d={8} x={(xl + xr) / 2} y={RY - 160} center width={400} s={32} w={700} mono c={C.green} o={1 - lift}>|m_1 − m_2|</Lbl>
      <Lbl at="20.64s" x={b1[0] - 80} y={RY - 66} s={32} w={700} mono c={C.blue} o={1 - fall}>s_1^2</Lbl>
      <Lbl at="20.64s" x={b2[0] - 80} y={RY + 32} s={32} w={700} mono c={C.gold} o={1 - fall}>s_2^2</Lbl>
      <Lbl at="24.32s" x={b1[1] + 14} y={RY - 64} s={28} w={600} c={C.blue}>small</Lbl>
      <Lbl at="24.32s" x={b2[1] + 14} y={RY + 34} s={28} w={600} c={C.gold}>small</Lbl>
      {/* the ratio: numerator from the arrow, denominator from the brackets */}
      {S.on('27.4s') ? <Txt x={lerp((xl + xr) / 2, FX, lift)} y={lerp(RY - 160, FY - 80, lift)} center width={400} s={lerp(32, 50, lift)} w={500} mono c={C.text}>(m_1 − m_2)^2</Txt> : null}
      {S.on('31.04s') ? <Txt x={lerp((b1[0] + b2[0]) / 2, FX, fall)} y={lerp(RY + 40, FY + 20, fall)} center width={400} s={lerp(32, 50, fall)} w={500} mono c={C.text}>s_1^2 + s_2^2</Txt> : null}
      <Lbl at="34.0s" x={FX - 190} y={FY - 36} right width={300} s={54} w={500} mono c={C.text}>J(w) =</Lbl>
      <Lbl at="36.68s" x={FX + 196} y={FY - 64} s={30} w={700} c={C.green}>far apart</Lbl>
      <Lbl at="38.16s" x={FX + 196} y={FY + 36} s={30} w={700} c={C.green}>over tight</Lbl>
      <Lbl at="32.56s" x={FX - 190} y={FY + 34} right width={400} s={30} w={700} c={C.dim}>Fisher's criterion</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F04 Scatter matrices
const Col: React.FC<{v: string[]; c: string; s?: number}> = ({v, c, s = 34}) => <Mat vals={v.map(a => [a])} cw={130} ch={54} s={s} col={() => c} />;
export const F04: React.FC = () => {
  const S = useS();
  const rw = S.ease('16.36s', 14);
  // weave: column, row, cells one by one
  const colIn = S.ease('18.56s', 10), rowIn = S.ease('18.88s', 12);
  const cellAt = (i: number, j: number) => S.lin('19.52s', 8, (i * 2 + j) * 8);
  const WX = 330, WY = 560, CW = 150, CH = 76;
  const dmS = [f2(DM[0]), f2(DM[1])];
  const sbV = mat2(SB);
  const sbCol = (i: number, j: number) => (SB[i][j] < 0 ? '#c46a6a' : C.lilac);
  // the pile of 60 offset tiles
  const pileN = Math.floor(clamp01((S.f - S.at('28.56s')) / (S.at('32.08s') - S.at('28.56s'))) * 60);
  const s1Done = S.on('32.08s');
  const merge = S.ease('39.84s', 22);
  const tint = S.lin('46.88s', 14);
  const wc = interpolateColors(tint, [0, 1], [C.text, C.green]);
  const PX0 = 880, PY0 = 600;
  return (
    <>
      <H color={C.lilac}>Scatter matrices</H>
      {/* means before projection */}
      <Lbl at="3.2s" x={110} y={262} s={34} w={500} mono c={C.blue}>*m*_1 =</Lbl>
      <In3 at="3.2s" x={230} y={236}><Col v={[f2(M1[0]), f2(M1[1])]} c={C.blue} /></In3>
      <Lbl at="3.2s" d={4} x={460} y={262} s={34} w={500} mono c={C.gold}>*m*_2 =</Lbl>
      <In3 at="3.2s" d={4} x={580} y={236}><Col v={[f2(M2v[0]), f2(M2v[1])]} c={C.gold} /></In3>
      <Lbl at="6.48s" x={880} y={240} s={38} w={500} mono c={C.text}>m_1 = w^T*m*_1</Lbl>
      <Lbl at="9.68s" x={1260} y={240} s={38} w={500} mono c={C.text}>m_2 = w^T*m*_2</Lbl>
      <Lbl at="10.8s" x={880} y={318} s={38} w={500} mono c={C.text}>(m_1 − m_2)^2 =</Lbl>
      <Lbl at="10.8s" x={1240} y={318} s={38} w={500} mono c={C.text} o={1 - rw}>(w^T*m*_1 − w^T*m*_2)^2</Lbl>
      <Lbl at="16.36s" x={1240} y={318} s={38} w={500} mono c={C.text}>w^TS_Bw</Lbl>
      {/* the weave */}
      <Svg>
        {S.on('18.56s') ? <rect x={WX} y={WY} width={CW * 2} height={CH * 2} rx={10} fill="none" stroke={C.line} strokeWidth={3} opacity={colIn} /> : null}
        {S.on('18.56s') ? <line x1={WX + CW} y1={WY} x2={WX + CW} y2={WY + CH * 2} stroke={C.line} strokeWidth={2} opacity={colIn} /> : null}
        {S.on('18.56s') ? <line x1={WX} y1={WY + CH} x2={WX + CW * 2} y2={WY + CH} stroke={C.line} strokeWidth={2} opacity={colIn} /> : null}
        {[0, 1].flatMap(i => [0, 1].map(j => {
          const p = cellAt(i, j);
          return p > 0 ? <rect key={i + '' + j} x={WX + j * CW + 4} y={WY + i * CH + 4} width={CW - 8} height={CH - 8} rx={8} fill={rgba(SB[i][j] < 0 ? C.red : C.lilac, 0.22 * p)} /> : null;
        }))}
      </Svg>
      {[0, 1].map(i => <Txt key={'c' + i} x={WX - 150} y={WY + i * CH + 16} s={34} w={500} mono c={C.text} o={colIn}>{dmS[i]}</Txt>)}
      {[0, 1].map(j => <Txt key={'r' + j} x={WX + j * CW + CW / 2} y={lerp(WY + j * CH + 16, WY - 58, rowIn)} center width={CW} s={34} w={500} mono c={C.text} o={rowIn}>{dmS[j]}</Txt>)}
      {[0, 1].flatMap(i => [0, 1].map(j => <Txt key={'v' + i + j} x={WX + j * CW + CW / 2} y={WY + i * CH + 16} center width={CW} s={34} w={600} mono c={sbCol(i, j)} o={cellAt(i, j)}>{sbV[i][j]}</Txt>))}
      <Lbl at="18.56s" x={WX - 170} y={WY + CH * 2 + 22} s={28} w={500} mono c={C.dim}>*m*_1 − *m*_2</Lbl>
      <Lbl at="20.76s" x={WX + CW * 2 + 30} y={WY + 40} s={44} w={700} mono c={C.lilac}>S_B</Lbl>
      <Lbl at="20.76s" d={4} x={WX} y={WY + CH * 2 + 70} s={30} w={600} c={C.lilac}>one vector times itself</Lbl>
      {/* s1: S1 as a pile of 60 offset tiles */}
      <Lbl at="26.16s" x={PX0} y={440} s={38} w={500} mono c={C.text}>s_1^2 = w^TS_1w</Lbl>
      <Svg>
        {S.on('28.56s') && !s1Done ? Array.from({length: pileN}, (_, i) => {
          const p = CA[i]; const u = p[0] - M1[0], v = p[1] - M1[1];
          const jx = (rnd('px' + i) - 0.5) * 14, jy = -i * 1.6;
          const t = clamp01((S.f - S.at('28.56s') - i * 1.75) / 6);
          const c = (a: number) => rgba(a < 0 ? C.red : C.blue, 0.75);
          const x = PX0 + 20 + jx, y = lerp(PY0 - 80, PY0 + 110, t) + jy;
          return <g key={i} opacity={t}>
            <rect x={x} y={y} width={30} height={30} fill={c(u * u)} /><rect x={x + 32} y={y} width={30} height={30} fill={c(u * v)} />
            <rect x={x} y={y + 32} width={30} height={30} fill={c(u * v)} /><rect x={x + 32} y={y + 32} width={30} height={30} fill={c(v * v)} />
          </g>;
        }) : null}
      </Svg>
      <Lbl at="28.56s" out="32.08s" x={PX0 + 110} y={PY0 + 100} s={28} w={600} c={C.dim}>{`${pileN} of 60 offsets`}</Lbl>
      {s1Done ? <div style={{position: 'absolute', left: lerp(PX0, 1060, merge), top: PY0 - 10, opacity: S.lin('32.08s', 10) * (1 - merge)}}>
        <Txt x={0} y={30} s={36} w={600} mono c={C.blue}>S_1 =</Txt>
        <div style={{position: 'absolute', left: 120, top: 0}}><Mat vals={mat2(S1, 1)} cw={110} ch={50} s={30} col={() => C.blue} /></div>
      </div> : null}
      {S.on('33.04s') ? <div style={{position: 'absolute', left: lerp(lerp(1700, 1360, S.ease('33.04s', 18)), 1060, merge), top: PY0 - 10, opacity: S.lin('33.04s', 10) * (1 - merge)}}>
        <Txt x={0} y={30} s={36} w={600} mono c={C.gold}>S_2 =</Txt>
        <div style={{position: 'absolute', left: 120, top: 0}}><Mat vals={mat2(S2, 1)} cw={110} ch={50} s={30} col={() => C.gold} /></div>
      </div> : null}
      {S.on('39.84s') ? <div style={{position: 'absolute', left: 1060, top: PY0 - 10, opacity: merge}}>
        <Txt x={0} y={30} s={40} w={700} mono c={C.lilac}>S_W =</Txt>
        <div style={{position: 'absolute', left: 150, top: 0}}><Mat vals={mat2(SW, 1)} cw={120} ch={54} s={32} col={() => C.lilac} bc={C.lilac} /></div>
      </div> : null}
      <Lbl at="33.04s" x={PX0} y={500} s={38} w={500} mono c={C.text}>s_1^2 + s_2^2 = w^TS_Ww</Lbl>
      <Lbl at="42.4s" x={1060} y={PY0 + 130} s={38} w={500} mono c={C.lilac}>S_W = S_1 + S_2</Lbl>
      {/* s2: the criterion as a ratio of quadratic forms */}
      {S.on('45.84s') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 832, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, opacity: S.lin('45.84s', 10), fontFamily: MONO, fontSize: 46, color: C.text}}>
        <Mx t="J(w) =" />
        <Frac n={<span><span style={{color: wc}}>{mx('w^T')}</span>{mx('S_B')}<span style={{color: wc}}>w</span></span>} d={<span><span style={{color: wc}}>{mx('w^T')}</span>{mx('S_W')}<span style={{color: wc}}>w</span></span>} />
      </div> : null}
      <Lbl at="46.88s" x={1210} y={880} s={30} w={600} c={C.green}>two quadratic forms in w</Lbl>
    </>
  );
};
const In3: React.FC<{at: string; d?: number; x: number; y: number; children: React.ReactNode}> = ({at, d = 0, x, y, children}) => <In at={at} d={d} x={x} y={y} from="fade">{children}</In>;

// ---------------------------------------------------------------- F05 The answer
const PL5: Pl = {cx: 640, cy: 560, k: 90};
const EP = {x: 1130, y: 250, w: 660, h: 520};
export const F05: React.FC = () => {
  const S = useS();
  const part1 = 1 - S.lin('s1', 12);
  const drop = S.ease('5.52s', 20);
  // the S_W ellipse panel and its negative
  const inv = clamp01(S.lin('9.76s', 9) - S.lin('10.96s', 9));
  const swapAx = S.ease('9.76s', 24, 3);
  const A0 = 230, B0 = A0 / Math.sqrt(SWE.l1 / SWE.l2);
  const ea = lerp(A0, B0, swapAx), eb = lerp(B0, A0, swapAx);
  const ecx = EP.w / 2, ecy = EP.h / 2 + 20;
  const angD = angOfD(DM), angS = angOfD(inv2v(DM));
  const arr = S.ease('10.96s', 19);
  const L = 200;
  const scaleT = S.f < S.at('13.04s') ? 1 : S.f < S.at('13.04s', 18) ? lerp(1, 2, S.ease('13.04s', 18)) : S.f < S.at('13.04s', 36) ? lerp(2, 0.5, S.ease('13.04s', 18, 18)) : lerp(0.5, 1, S.ease('13.04s', 14, 36));
  const toNeedle = S.ease('15.28s', 14);
  // part 2: the callback
  const mu = toS(PL5, MU);
  const ring = S.ease('s1', 30, 6);
  const sh = S.ease('31.64s', 20) - S.ease('32.56s', 20);
  const fadeE = 1 - S.lin('37.52s', 12);
  const cyanO = 1 - S.lin('37.52s', 12) * 0.6;
  const cov = (k: number): M2 => [[SW[0][0] / 118, SW[0][1] / 118], [SW[1][0] / 118, SW[1][1] / 118]];
  const pe = (() => { const e = {l1: SWE.l1 / 118, l2: SWE.l2 / 118}; return {a: 2 * Math.sqrt(e.l1) * PL5.k, b: 2 * Math.sqrt(e.l2) * PL5.k}; })();
  const m1s = toS(PL5, M1), m2s = toS(PL5, M2v);
  const RG = 960;
  const zl = (p: V2) => dot([p[0] - MU[0], p[1] - MU[1]], WL);
  const rail = S.ease('41.12s', 24);
  void cov;
  return (
    <>
      <H color={C.green}>The answer</H>
      {/* part 1: the derivation */}
      <div style={{opacity: part1}}>
        <Lbl at="0.4s" x={120} y={258} s={44} w={500} mono c={C.text}><span style={{display: 'inline-flex', alignItems: 'center', gap: 18}}><Frac n={<Mx t="dJ" />} d={<Mx t="dw" />} /><Mx t="= 0" /></span></Lbl>
        {S.on('4.72s') ? <div style={{position: 'absolute', left: 120, top: 430, display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 42, color: C.text, opacity: S.lin('4.72s', 10)}}>
          <span style={{display: 'inline-block', padding: '6px 14px', border: `3px solid ${C.gold}`, borderRadius: 12, transform: `translateY(${drop * 700}px) rotate(${drop * 14}deg)`, opacity: 1 - drop * 0.6}}>
            <Frac n={<Mx t="(*m*_1 − *m*_2)^Tw" />} d={<Mx t="w^TS_Ww" />} />
          </span>
          <Mx t={S.on('5.52s') ? 'S_Ww ∝ *m*_1 − *m*_2' : 'S_Ww = *m*_1 − *m*_2'} style={{transform: `translateX(${-S.ease('5.52s', 18, 8) * 350}px)`}} />
        </div> : null}
        <Lbl at="4.72s" out="5.52s" x={130} y={378} s={28} w={700} c={C.gold}>just a number</Lbl>
        <Lbl at="8.24s" x={120} y={640} s={56} w={700} mono c={C.green}>{'w ∝ S_W^{−1}(*m*_1 − *m*_2)'}</Lbl>
        <Lbl at="13.04s" x={120} y={740} s={32} w={600} c={C.dim}>only the direction matters</Lbl>
      </div>
      {part1 > 0 ? (
        <div style={{opacity: part1}}>
          <Fx x={EP.x} y={EP.y} w={EP.w} h={EP.h} effects={inv > 0 ? [invert({amount: inv})] : []}>
            <div style={{position: 'absolute', left: 0, top: 0, width: EP.w, height: EP.h, borderRadius: 24, background: C.panel, border: `2px solid ${C.line}`, boxSizing: 'border-box'}} />
            <svg width={EP.w} height={EP.h} style={{position: 'absolute', left: 0, top: 0}}>
              <path d={ellipseD(ecx, ecy, ea, eb, SWE.ang / DEG)} fill={rgba(C.lilac, 0.16)} stroke={C.lilac} strokeWidth={4} />
              <line x1={ecx - Math.cos(SWE.ang) * ea} y1={ecy + Math.sin(SWE.ang) * ea} x2={ecx + Math.cos(SWE.ang) * ea} y2={ecy - Math.sin(SWE.ang) * ea} stroke={rgba(C.lilac, 0.6)} strokeWidth={2} />
              <line x1={ecx + Math.sin(SWE.ang) * eb} y1={ecy + Math.cos(SWE.ang) * eb} x2={ecx - Math.sin(SWE.ang) * eb} y2={ecy - Math.cos(SWE.ang) * eb} stroke={rgba(C.lilac, 0.6)} strokeWidth={2} />
            </svg>
            <div style={{position: 'absolute', left: 28, top: 20, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.lilac}}>{mx(swapAx > 0.5 ? 'S_W^{−1}' : 'S_W')}</div>
          </Fx>
          <Svg>
            {arr > 0 ? (() => {
              const cx = EP.x + ecx, cy = EP.y + ecy;
              const din = [Math.cos(-angD * DEG), Math.sin(-angD * DEG)];
              const dout = [Math.cos(-angS * DEG), Math.sin(-angS * DEG)];
              const inP = clamp01(arr * 2), outP = clamp01(arr * 2 - 1);
              const sx = cx - din[0] * L, sy = cy - din[1] * L;
              const Lo = L * scaleT;
              const ox = cx + dout[0] * Lo * outP, oy = cy + dout[1] * Lo * outP;
              return <g>
                <line x1={sx} y1={sy} x2={lerp(sx, cx, inP)} y2={lerp(sy, cy, inP)} stroke={C.text} strokeWidth={4} strokeDasharray="10 8" opacity={0.8} />
                {S.on('13.04s') ? <line x1={cx - dout[0] * 300} y1={cy - dout[1] * 300} x2={cx + dout[0] * 300} y2={cy + dout[1] * 300} stroke={rgba(C.green, 0.35)} strokeWidth={2} strokeDasharray="4 8" /> : null}
                {outP > 0 && toNeedle < 1 ? <g opacity={1 - toNeedle}>
                  <line x1={cx} y1={cy} x2={ox} y2={oy} stroke={C.green} strokeWidth={6} strokeLinecap="round" />
                  <polygon points={`0,0 -22,-11 -22,11`} fill={C.green} transform={`translate(${ox} ${oy}) rotate(${-angS})`} />
                </g> : null}
                {toNeedle > 0 ? <Needle x={cx} y={cy} ang={angS - 180} L={150} c={C.green} o={toNeedle} /> : null}
              </g>;
            })() : null}
          </Svg>
          <Lbl at="10.96s" x={EP.x + 30} y={EP.y + EP.h - 60} s={28} w={600} mono c={C.text} o={0.85}>*m*_1 − *m*_2</Lbl>
          <Lbl at="11.6s" x={EP.x + EP.w - 30} y={EP.y + 20} right width={400} s={28} w={700} c={C.green}>the −59° direction</Lbl>
          <Lbl at="9.76s" x={EP.x} y={EP.y + EP.h + 16} s={26} w={500} c={C.dim}>same axes, lengths inverted</Lbl>
        </div>
      ) : null}
      {/* part 2: back to the two thin clouds */}
      {S.on('s1') ? <>
        <Lbl at="s1" x={1180} y={240} s={40} w={600} mono c={C.green}>{'w ∝ S_W^{−1}(*m*_1 − *m*_2)'}</Lbl>
        <Svg>
          <g opacity={S.lin('s1', 12)}>
            <Cloud pl={PL5} />
            <Bearings x={mu[0]} y={mu[1]} r={215} p={ring} c={C.dim} />
            {fadeE > 0 && S.on('30.8s') ? <g opacity={S.lin('30.8s', 12) * fadeE}>
              <path d={ellipseD(lerp(m1s[0], m2s[0], sh), lerp(m1s[1], m2s[1], sh), pe.a, pe.b, SWE.ang / DEG)} fill="none" stroke={C.blue} strokeWidth={4} />
              <path d={ellipseD(m2s[0], m2s[1], pe.a, pe.b, SWE.ang / DEG)} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray={sh > 0.95 ? '10 8' : undefined} />
            </g> : null}
            <Needle x={mu[0]} y={mu[1]} ang={ANG_P} L={170} c={C.cyan} o={cyanO} />
            <Needle x={mu[0]} y={mu[1]} ang={ANG_L} L={170} c={C.green} />
          </g>
          {rail > 0 ? <g opacity={rail}>
            <line x1={mu[0] - 330} y1={RG} x2={mu[0] + 330} y2={RG} stroke={C.green} strokeWidth={3} />
            {CA.map((p, i) => <circle key={'a' + i} cx={mu[0] + zl(p) * PL5.k * 1.6} cy={RG - 13} r={5.5} fill={C.blue} opacity={0.85} />)}
            {CB.map((p, i) => <circle key={'b' + i} cx={mu[0] + zl(p) * PL5.k * 1.6} cy={RG + 13} r={5.5} fill={C.gold} opacity={0.85} />)}
          </g> : null}
          {S.on('43.92s') ? (() => { const t = S.ease('43.92s', 14); const x = mu[0] + (proj(WL).m1 + proj(WL).m2 - 2 * dot(MU, WL)) / 2 * PL5.k * 1.6; return <line x1={x} y1={lerp(RG - 120, RG - 36, t)} x2={x} y2={lerp(RG - 50, RG + 36, t)} stroke={C.text} strokeWidth={5} opacity={t} />; })() : null}
        </Svg>
        <Lbl at="s1" d={20} x={mu[0] + 215 * Math.cos(ANG_P * DEG) + 14} y={mu[1] - 215 * Math.sin(ANG_P * DEG) - 44} s={30} w={700} mono c={C.cyan} o={cyanO}>29°</Lbl>
        <Lbl at="s1" d={20} x={mu[0] + 215 * Math.cos(ANG_L * DEG) + 16} y={mu[1] - 215 * Math.sin(ANG_L * DEG) - 6} s={30} w={700} mono c={C.green}>−59°</Lbl>
        <Illus x={120} y={248} t="one simulation" at="s1" />
        <Illus x={120} y={292} t="illustration: bearings, ellipses" at="s1" />
        {/* readings */}
        <Lbl at="20.8s" x={1180} y={360} s={36} w={600} mono c={C.cyan} o={cyanO}>J = {D5J0}</Lbl>
        <Lbl at="24.24s" x={1180} y={420} s={36} w={600} mono c={C.green}>J = 0.25</Lbl>
        <Lbl at="27.36s" x={1560} y={360} s={36} w={700} mono c={C.red} o={cyanO}>49 %</Lbl>
        <Lbl at="28.76s" x={1560} y={420} s={36} w={700} mono c={C.green}>100 %</Lbl>
        <Lbl at="31.64s" x={1180} y={520} s={30} w={600} c={C.text} out="37.52s">one shared covariance</Lbl>
        <Lbl at="35.28s" x={1180} y={600} s={38} w={500} mono c={C.text}>{'optimal: w = Σ^{−1}(μ_1 − μ_2)'}</Lbl>
        <Lbl at="37.52s" x={1180} y={680} s={30} w={600} c={C.dim}>not needed to use it</Lbl>
        <Lbl at="43.92s" x={mu[0] + 350} y={RG - 22} s={30} w={700} c={C.green}>any classifier</Lbl>
      </> : null}
    </>
  );
};
const D5J0 = '0.0001';
const angOfD = (v: V2) => Math.atan2(v[1], v[0]) / DEG;
const inv2v = (v: V2): V2 => { const I = inv2(SW); return [I[0][0] * v[0] + I[0][1] * v[1], I[1][0] * v[0] + I[1][1] * v[1]]; };
