// Scenes for section 2: Three distributions
import React from 'react';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS, rnd} from '../kit';
import {Illus} from '../fx';
import {Mx, sb, sp, Fr, Sq, xt, St, ph, sig2, s2, Lbl, Txt, X, Y, path, area, Axes, Pl, D, lerp, clamp01, npdf, TOSS, Coin, Felt, OddsBoard, B_P, B_P2, B_PI, B_MS, Tick, Wipe, DieFace, pipsOf, Badge, mixHex} from '../motifs';

const flash = (S: ReturnType<typeof useS>, k: string) => (S.on(k) ? Math.max(0, 1 - (S.f - S.at(k)) / 24) : 0);

// ---------------------------------------------------------------- F06 Bernoulli: one yes or no
const PB6: Pl = {x: 160, y: 440, w: 560, h: 420, xr: [-0.5, 1.5], yr: [0, 1]};
const Sock: React.FC<{v: React.ReactNode; c: string; drop: number}> = ({v, c, drop}) => (
  <span style={{display: 'inline-block', minWidth: '0.62em', padding: '0 0.08em', textAlign: 'center', border: `2px dashed ${rgba(C.slate, 0.8)}`, borderRadius: 6, lineHeight: 1.05, color: c, verticalAlign: 'baseline'}}>
    <span style={{display: 'inline-block', transform: `translateY(${(1 - drop) * -40}px)`, opacity: Math.min(1, drop * 2)}}>{v}</span>
  </span>
);
export const F06: React.FC = () => {
  const S = useS();
  const phase = S.on('23.84s') ? 0 : S.on('21.20s') ? 2 : S.on('17.68s') ? 1 : 0;
  const sockV = phase === 1 ? '1' : phase === 2 ? '0' : 'x';
  const sockC = phase ? C.gold : C.dim;
  const drop = phase === 1 ? S.sp('17.68s') : phase === 2 ? S.sp('21.20s') : 1;
  const dimB = phase === 1 ? S.lin('19.76s', 12) : 0; // (1 - p)^0 collapses
  const dimA = phase === 2 ? S.lin('21.20s', 12, 10) : 0; // p^0 collapses
  const f1 = flash(S, '5.96s') + flash(S, '19.76s'), f0 = flash(S, '7.92s') + flash(S, '22.64s');
  const lab = S.on('30.08s');
  const bar = (u: number, v: number, col: string, fl: number, k: number) => {
    const g = S.ease('4.40s', 18, k * 4);
    const y0 = Y(PB6, v * g);
    return <g>
      <rect x={X(PB6, u) - 50} y={y0} width={100} height={PB6.y + PB6.h - y0} rx={6} fill={rgba(col, 0.3 + 0.4 * Math.min(1, fl))} stroke={col} strokeWidth={3 + 3 * Math.min(1, fl)} />
      {g > 0.9 ? <text x={X(PB6, u)} y={y0 - 16} textAnchor="middle" fill={col} fontFamily={MONO} fontWeight={700} fontSize={30}>{v.toFixed(1)}</text> : null}
    </g>;
  };
  return (
    <>
      <H color={C.gold}>Bernoulli: one yes or no</H>
      <Svg>
        {S.on('4.40s') ? <g>
          <Axes p={PB6} />
          {bar(0, 0.3, '#b3b8c2', f0, 0)}
          {bar(1, 0.7, C.gold, f1, 1)}
        </g> : null}
        {S.on('24.24s') ? <g opacity={S.lin('24.24s', 10, 20)}>
          <line x1={X(PB6, 0.7)} y1={PB6.y + PB6.h - 16} x2={X(PB6, 0.7)} y2={PB6.y + PB6.h + 16} stroke={C.blue} strokeWidth={5} />
          <text x={X(PB6, 0.7)} y={PB6.y + PB6.h + 84} textAnchor="middle" fill={C.blue} fontFamily={MONO} fontWeight={700} fontSize={26}>0.7</text>
        </g> : null}
      </Svg>
      {S.on('4.40s') ? [0, 1].map(u => (
        <Txt key={u} x={X(PB6, u)} y={PB6.y + PB6.h + 12} center c={u ? C.gold : C.dim} s={32} w={700}>
          <span style={{opacity: 1 - S.lin('30.08s', 8)}}>{!lab ? (u ? '1' : '0') : ''}</span>
          {lab ? <span style={{opacity: S.lin('30.08s', 8)}}>{u ? 'positive' : 'negative'}</span> : null}
        </Txt>
      )) : null}
      <Illus x={170} y={966} t="here p = 0.7, for example" at="4.40s" />
      {/* the formula with its two sockets */}
      {S.on('11.12s') ? (
        <div style={{position: 'absolute', left: 860, top: 370}}>
          <Wipe at="11.12s" dur={18}>
            <Mx s={72} c={C.text}>P(x) = <span style={{opacity: 1 - 0.75 * dimA, color: phase === 2 && dimA > 0.5 ? C.dim : C.text}}>p{sp(<Sock v={sockV} c={sockC} drop={drop} />)}</span>
              <span style={{marginLeft: 16, opacity: 1 - 0.75 * dimB, color: dimB > 0.5 ? C.dim : C.text}}>(1 − p){sp(<>1 − <Sock v={sockV} c={sockC} drop={drop} /></>)}</span>
            </Mx>
          </Wipe>
        </div>
      ) : null}
      {phase === 1 && S.on('19.76s') ? <>
        <Lbl at="19.76s" d={6} x={1200} y={490} c={C.dim} s={40} w={700}>= 1</Lbl>
        <Lbl at="19.76s" d={12} x={860} y={580} c={C.gold} s={56} w={700}>x = 1 gives p</Lbl>
      </> : null}
      {phase === 2 ? <>
        <Lbl at="21.20s" d={16} x={1010} y={490} c={C.dim} s={40} w={700}>= 1</Lbl>
        <Lbl at="22.64s" x={860} y={580} c={C.text} s={56} w={700}>x = 0 gives 1 − p</Lbl>
      </> : null}
      <Lbl at="24.24s" x={860} y={620} c={C.text} s={48} w={600}>E[X] = 1·p + 0·(1 − p) = <span style={{color: C.blue}}>p</span></Lbl>
      <Lbl at="26.56s" x={860} y={740} c={C.text} s={48} w={600}>Var(X) = p(1 − p) = <span style={{color: C.blue}}>0.21</span></Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F07 The fraction of heads
const P07: Pl = {x: 960, y: 450, w: 800, h: 330, xr: [0, 1], yr: [-18, -5]};
const L07 = (p: number) => 7 * Math.log(p) + 3 * Math.log(1 - p);
const HEADS = TOSS.map((h, i) => (h ? i : -1)).filter(i => i >= 0);
const TAILS = TOSS.map((h, i) => (h ? -1 : i)).filter(i => i >= 0);
const cx7 = (i: number) => 644 + i * 118;
export const F07: React.FC = () => {
  const S = useS();
  const upH = S.ease('14.56s', 22), upT = S.ease('17.20s', 22);
  const frac = S.ease('29.52s', 26);
  const tp = S.on('21.60s') ? lerp(0.2, 0.7, S.ease('21.60s', S.at('24.00s') - S.at('21.60s'))) : 0.2;
  const slope = 7 / tp - 3 / (1 - tp);
  const pxSlope = -slope * (P07.h / 13) / P07.w; // dy/dx in px
  const tx = X(P07, tp), ty = Y(P07, L07(tp));
  const half = 130 / Math.sqrt(1 + pxSlope * pxSlope);
  const feltO = 1 - S.lin('17.20s', 20, 10);
  return (
    <>
      <H color={C.gold}>The fraction of heads</H>
      {S.on('4.44s') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 236, textAlign: 'center'}}><Wipe at="4.44s" dur={24}><Mx s={46}>L(p | X) = {St} {xt} log p + (N − {St} {xt}) log(1 − p)</Mx></Wipe></div> : null}
      {S.on('14.56s') ? <div style={{position: 'absolute', left: 140, top: 340}}>
        <Mx s={48} c={C.text}>L = <span style={{opacity: S.lin('14.56s', 10, 10), color: C.gold}}>7</span> <span style={{opacity: S.lin('14.56s', 10, 10)}}>log p</span>
          <span style={{opacity: S.lin('17.20s', 10, 10)}}> + <span style={{color: C.dim}}>3</span> log(1 − p)</span></Mx>
      </div> : null}
      <Felt o={feltO} />
      <Svg>
        {TOSS.map((h, i) => {
          const k = h ? HEADS.indexOf(i) : TAILS.indexOf(i);
          const up = h ? upH : upT;
          let x = lerp(cx7(i), h ? 170 + k * 52 : 600 + k * 52, up), y = lerp(946, 480, up), r = lerp(34, 22, up);
          if (frac > 0) {
            x = lerp(x, h ? 245 + k * 50 : 170 + (7 + k) * 50, frac);
            y = lerp(y, h ? 610 : 740, frac);
          }
          return <Coin key={i} x={x} y={y} r={r} head={!!h} />;
        })}
        {frac > 0 ? HEADS.map((_, k) => <Coin key={'g' + k} x={170 + k * 50} y={740} r={22} head o={frac} />) : null}
        {frac > 0 ? <line x1={150} y1={676} x2={lerp(150, 670, frac)} y2={676} stroke={C.text} strokeWidth={4} /> : null}
        {/* the log likelihood and its tangent */}
        {S.on('20.16s') ? <g opacity={S.lin('20.16s', 10)}>
          <Axes p={P07} xt={[0, 0.5, 1]} fmt={v => String(v)} xl="p" />
          <path d={path(P07, L07, 0.08, 0.975, 200)} fill="none" stroke={C.blue} strokeWidth={5} style={{strokeDasharray: 1500, strokeDashoffset: 1500 * (1 - S.ease('20.16s', 20))}} />
        </g> : null}
        {S.on('21.60s') ? <g opacity={S.lin('21.60s', 8)}>
          <line x1={tx - half} y1={ty - half * pxSlope} x2={tx + half} y2={ty + half * pxSlope} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
          <circle cx={tx} cy={ty} r={9} fill={C.gold} />
        </g> : null}
        {S.on('24.96s') ? <line x1={X(P07, 0.7)} y1={Y(P07, L07(0.7)) + 12} x2={X(P07, 0.7)} y2={P07.y + P07.h} stroke={C.green} strokeWidth={3} strokeDasharray="8 8" opacity={S.lin('24.96s', 10)} /> : null}
      </Svg>
      {S.on('5.76s') && feltO > 0 ? TOSS.map((h, i) => (
        <div key={i} style={{position: 'absolute', left: cx7(i) - 40, width: 80, textAlign: 'center', top: 850, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: h ? C.gold : C.dim, opacity: S.lin('5.76s', 8, i * 2) * (1 - S.lin('14.56s', 10))}}>{h}</div>
      )) : null}
      {S.on('5.76s') && feltO > 0 ? <Illus x={1660} y={812} t="for example" at="5.76s" /> : null}
      <Lbl at="20.16s" x={P07.x + 10} y={P07.y - 54} c={C.blue} s={32} w={700}>L(p)</Lbl>
      {S.on('21.60s') ? <div style={{position: 'absolute', left: 1180, top: P07.y - 60, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.gold, opacity: S.lin('21.60s', 8)}}>dL/dp = {Math.abs(slope) < 0.05 ? '0' : slope.toFixed(1)}</div> : null}
      {S.on('24.96s') ? (
        <div style={{position: 'absolute', left: X(P07, 0.7) - 150, top: 846, width: 300, display: 'flex', justifyContent: 'center', opacity: S.lin('24.96s', 10), transform: `scale(${0.8 + 0.2 * S.sp('24.96s')})`}}>
          <div style={{border: `3px solid ${C.green}`, borderRadius: 14, background: rgba(C.green, 0.1), padding: '2px 20px'}}><Mx s={44} c={C.green} w={700}>{ph} = <Fr n={<>{St} {xt}</>} d="N" /></Mx></div>
        </div>
      ) : null}
      <Lbl at="32.00s" x={700} y={640} c={C.green} s={56} w={700}>= 7/10 = 0.7</Lbl>
      <OddsBoard at="36.48s" entries={[{node: <>{B_P} <Wipe at="36.48s" d={10}><Tick /> = 7/10</Wipe></>}]} />
    </>
  );
};

// ---------------------------------------------------------------- F08 The estimate is random too
const PH1: Pl = {x: 140, y: 330, w: 720, h: 360, xr: [-0.05, 1.05], yr: [0, 0.3]};
const PH2: Pl = {x: 1060, y: 330, w: 720, h: 360, xr: [-0.05, 1.05], yr: [0, 0.095]};
const SA = [1, 0, 1, 0, 0, 1, 1, 0, 1, 0], SB = [1, 1, 1, 0, 1, 1, 1, 1, 1, 1];
const S100 = Array.from({length: 100}, (_, i) => i).sort((a, b) => rnd('h' + a) - rnd('h' + b)).map((v, i) => i); // order
const HEAD100 = new Set(Array.from({length: 100}, (_, i) => i).sort((a, b) => rnd('c' + a) - rnd('c' + b)).slice(0, 70));
const Cup: React.FC<{tilt: number; big?: boolean}> = ({tilt, big}) => {
  const k = big ? 1.25 : 1;
  return (
    <g transform={`translate(440,872) rotate(${-tilt * 100}) scale(${k})`}>
      <path d="M -118,0 L -100,-118 L 0,-118 L 18,0 Z" transform="translate(0,0)" fill="#6f6a5e" stroke={C.brass} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -112,-40 L 12,-40" stroke={rgba(C.brass, 0.6)} strokeWidth={3} />
      <path d="M -106,-80 L 6,-80" stroke={rgba(C.brass, 0.6)} strokeWidth={3} />
    </g>
  );
};
export const F08: React.FC = () => {
  const S = useS();
  const pour = (k: string, d = 0) => S.on(k, d) ? Math.min(S.lin(k, 8, d), 1 - S.lin(k, 10, d + 26)) : 0;
  const tilt = Math.max(pour('5.12s'), pour('8.48s', 6), pour('19.24s'));
  const sweepA = S.lin('8.48s', 8), sweepB = S.lin('19.24s', 8);
  const coinsOf = (sm: number[], k: string, d: number, sweep: number) => sm.map((h, i) => {
    const t = S.at(k, d) + 6 + i * 2;
    if (S.f < t || sweep >= 1) return null;
    const q = S.ease(t, 10);
    const x = lerp(420, 640 + i * 100, q), y = lerp(780, 946, q) - Math.sin(Math.PI * q) * 60;
    return <Coin key={i} x={lerp(x, 470, sweep)} y={y} r={30} head={!!h} o={1 - sweep} />;
  });
  const histBar = (p: Pl, k: number, N: number, v: number, w: number, at: string, d: number, hi: (q: number) => boolean, hiOn: boolean) => {
    const g = S.ease(at, 10, d);
    if (g <= 0) return null;
    const q = k / N, y0 = Y(p, v * g);
    const lit = hiOn && hi(q);
    return <rect key={k} x={X(p, q) - w / 2} y={y0} width={w} height={p.y + p.h - y0} fill={lit ? C.blue : rgba(C.blue, 0.45)} />;
  };
  return (
    <>
      <H color={C.blue}>The estimate is random too</H>
      <Felt />
      <Svg>
        {coinsOf(SA, '5.12s', 0, sweepA)}
        {coinsOf(SB, '8.48s', 6, sweepB)}
        {S.on('19.24s') ? Array.from({length: 100}, (_, i) => {
          const t = S.at('19.24s', 6) + Math.floor(i / 6);
          if (S.f < t) return null;
          const q = S.ease(t, 10);
          const x = lerp(420, 600 + (i % 50) * 24.5, q), y = lerp(780, i < 50 ? 924 : 966, q) - Math.sin(Math.PI * q) * 40;
          return <Coin key={i} x={x} y={y} r={10} head={HEAD100.has(i)} />;
        }) : null}
        <Cup tilt={tilt} big={S.on('19.24s')} />
        {/* N = 10 */}
        {S.on('10.80s') ? <g>
          <Axes p={PH1} xt={[0, 0.5, 1]} fmt={v => String(v)} xl={<tspan>p̂</tspan>} />
          {D.binom.b10.map((v: number, k: number) => histBar(PH1, k, 10, v, 50, '10.80s', k * 3, q => q >= 0.5 && q <= 0.9, S.on('15.12s')))}
        </g> : null}
        {S.on('14.32s') ? <line x1={X(PH1, 0.7)} y1={PH1.y - 20} x2={X(PH1, 0.7)} y2={PH1.y + PH1.h} stroke={C.gold} strokeWidth={3} strokeDasharray="9 8" opacity={S.lin('14.32s', 10)} /> : null}
        {S.on('15.12s') ? <path d={`M${X(PH1, 0.47)},${PH1.y + 30} L${X(PH1, 0.47)},${PH1.y + 12} L${X(PH1, 0.93)},${PH1.y + 12} L${X(PH1, 0.93)},${PH1.y + 30}`} fill="none" stroke={C.blue} strokeWidth={3} opacity={S.lin('15.12s', 10)} /> : null}
        {/* N = 100 */}
        {S.on('21.24s') ? <g>
          <Axes p={PH2} xt={[0, 0.5, 1]} fmt={v => String(v)} xl={<tspan>p̂</tspan>} />
          {D.binom.b100.map((v: number, k: number) => histBar(PH2, k, 100, v, 5, '21.24s', Math.floor(k / 6), q => q >= 0.645 && q <= 0.755, S.on('21.24s', 22)))}
          <line x1={X(PH2, 0.7)} y1={PH2.y - 20} x2={X(PH2, 0.7)} y2={PH2.y + PH2.h} stroke={C.gold} strokeWidth={3} strokeDasharray="9 8" />
        </g> : null}
        {S.on('21.24s', 22) ? <path d={`M${X(PH2, 0.645)},${PH2.y + 30} L${X(PH2, 0.645)},${PH2.y + 12} L${X(PH2, 0.755)},${PH2.y + 12} L${X(PH2, 0.755)},${PH2.y + 30}`} fill="none" stroke={C.blue} strokeWidth={3} opacity={S.lin('21.24s', 10, 22)} /> : null}
        {/* ± spreads */}
        {[{p: PH1, sd: D.binom.sd10, at: '28.72s'}, {p: PH2, sd: D.binom.sd100, at: '30.88s'}].map((b, i) => S.on(b.at) ? (
          <g key={i} opacity={S.lin(b.at, 10)}>
            <path d={`M${X(b.p, 0.7 - b.sd)},${b.p.y + b.p.h + 62} L${X(b.p, 0.7 - b.sd)},${b.p.y + b.p.h + 76} L${X(b.p, 0.7 + b.sd)},${b.p.y + b.p.h + 76} L${X(b.p, 0.7 + b.sd)},${b.p.y + b.p.h + 62}`} fill="none" stroke={C.teal} strokeWidth={4} />
          </g>
        ) : null)}
      </Svg>
      <Lbl at="5.12s" d={20} out="8.48s" x={1660} y={920} c={C.blue} s={36} w={700}>{ph} = 0.5</Lbl>
      <Lbl at="8.48s" d={30} out="19.24s" x={1660} y={920} c={C.blue} s={36} w={700}>{ph} = 0.9</Lbl>
      <Lbl at="5.12s" d={10} out="19.24s" x={640} y={830} c={C.dim} s={26} w={500}>another ten tosses · for example</Lbl>
      <Lbl at="19.24s" d={10} x={600} y={850} c={C.dim} s={26} w={500}>one pour of a hundred · for example</Lbl>
      <Lbl at="10.80s" x={PH1.x + 20} y={PH1.y + 40} c={C.text} s={30} w={700}>N = 10</Lbl>
      <Lbl at="21.24s" x={PH2.x + 20} y={PH2.y + 40} c={C.text} s={30} w={700}>N = 100</Lbl>
      <Lbl at="15.12s" x={X(PH1, 0.7)} y={PH1.y - 42} center c={C.blue} s={28} w={700}>92% of samples</Lbl>
      <Lbl at="21.24s" d={22} x={X(PH2, 0.7)} y={PH2.y - 42} center c={C.blue} s={28} w={700}>77%</Lbl>
      <Lbl at="26.08s" x={960} y={226} center c={C.teal} s={40} w={600}>spread = <Sq tall><Fr n="p(1 − p)" d="N" /></Sq></Lbl>
      <Lbl at="28.72s" x={X(PH1, 0.7)} y={PH1.y + PH1.h + 82} center c={C.teal} s={30} w={700}>± ≈ 0.145</Lbl>
      <Lbl at="30.88s" x={X(PH2, 0.7)} y={PH2.y + PH2.h + 82} center c={C.teal} s={30} w={700}>± ≈ 0.046</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F09 Multinomial: one of K
const DS = 120;
const FaceD: React.FC<{n: number; lit?: number; dark?: number; style?: React.CSSProperties}> = ({n, lit = 0, dark = 0, style}) => (
  <div style={{position: 'absolute', width: DS, height: DS, backfaceVisibility: 'visible', ...style}}>
    <DieFace n={n} size={DS} bg={lit ? mixHex('#ece6da', C.gold, lit) : dark ? mixHex('#ece6da', '#3a3f48', dark) : '#ece6da'} c={dark ? mixHex(C.bg, '#6b707a', dark) : C.bg} />
  </div>
);
const BAR9 = {x: 1110, dx: 122, w: 80, base: 780, k: 25};
export const F09: React.FC = () => {
  const S = useS();
  const tum = S.on('4.64s') ? S.sp('4.64s', 0, {damping: 13, stiffness: 60, mass: 1}) : 0;
  const a0 = -22, b0 = -28;
  const face = S.ease('14.32s', 12);      // turn face-on and rise
  const open = S.ease('14.32s', 22, 12);  // unfold the net
  const row = S.ease('14.32s', 20, 36);   // slide faces into a row
  const ax = lerp(a0 - 400 * (1 - tum), 0, face), by = lerp(b0 + 300 * (1 - tum), 0, face);
  const cx = lerp(360, 360, face), cy = lerp(lerp(640, 790, tum), 470, face);
  const u = open, fold = 90 * (1 - u);
  const netPos: Record<number, [number, number]> = {3: [0, 0], 1: [0, -DS], 6: [0, DS], 4: [0, 2 * DS], 5: [-DS, 0], 2: [DS, 0]};
  const rowPos = (n: number): [number, number] => [140 + (n - 1) * 132, 310];
  const lit3 = S.lin('15.60s', 10), dk = S.lin('17.44s', 10);
  const tip = S.ease('36.80s', 18);
  const counts: number[] = D.die.counts;
  const cum = counts.map((_, i) => counts.slice(0, i).reduce((a, b) => a + b, 0));
  const fill = (i: number) => S.ease('23.12s', 16, i * 3);
  const bern = S.on('31.16s');
  return (
    <>
      <H color={C.gold}>Multinomial: one of K</H>
      <Felt x={120} w={780} o={1 - S.lin('14.32s', 12)} />
      {S.on('4.64s') && row <= 0 ? (
        <div style={{position: 'absolute', left: cx - DS / 2, top: cy - DS / 2, width: DS, height: DS, perspective: 1100, perspectiveOrigin: '50% 50%'}}>
          <div style={{position: 'absolute', width: DS, height: DS, transformStyle: 'preserve-3d', transform: `rotateX(${ax}deg) rotateY(${by}deg)`}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: DS, height: DS, transformStyle: 'preserve-3d', transform: `translateZ(${DS / 2 * (1 - u)}px)`}}>
              <FaceD n={3} style={{left: 0, top: 0}} />
              <FaceD n={1} style={{left: 0, top: -DS, transformOrigin: '50% 100%', transform: `rotateX(${fold}deg)`}} />
              <div style={{position: 'absolute', left: 0, top: DS, width: DS, height: DS, transformStyle: 'preserve-3d', transformOrigin: '50% 0%', transform: `rotateX(${-fold}deg)`}}>
                <FaceD n={6} style={{left: 0, top: 0}} />
                <FaceD n={4} style={{left: 0, top: DS, transformOrigin: '50% 0%', transform: `rotateX(${-fold}deg)`}} />
              </div>
              <FaceD n={5} style={{left: -DS, top: 0, transformOrigin: '100% 50%', transform: `rotateY(${-fold}deg)`}} />
              <FaceD n={2} style={{left: DS, top: 0, transformOrigin: '0% 50%', transform: `rotateY(${fold}deg)`}} />
            </div>
          </div>
        </div>
      ) : null}
      {row > 0 ? [1, 2, 3, 4, 5, 6].map(n => {
        const [nx, ny] = netPos[n], [rx, ry] = rowPos(n);
        const x = lerp(cx - DS / 2 + nx, rx, row), y = lerp(cy - DS / 2 + ny, ry, row);
        return <FaceD key={n} n={n} lit={n === 3 ? lit3 : 0} dark={n !== 3 ? dk : 0} style={{left: x, top: y}} />;
      }) : null}
      {[1, 2, 3, 4, 5, 6].map(n => {
        const at = n === 3 ? '15.60s' : '17.44s';
        return <Lbl key={n} at={at} x={rowPos(n)[0] + DS / 2} y={445} center c={n === 3 ? C.gold : C.dim} s={40} mono w={700}>{n === 3 ? 1 : 0}</Lbl>;
      })}
      <Lbl at="17.44s" d={10} x={140} y={520} c={C.text} s={46} w={600}>{xt} = (0, 0, <span style={{color: C.gold}}>1</span>, 0, 0, 0)</Lbl>
      <Illus x={140} y={600} t="illustration" at="14.32s" d={56} />
      {/* the six bars */}
      <Svg>
        {S.on('6.88s') ? counts.map((c, i) => {
          const bx = BAR9.x + i * BAR9.dx;
          const hgt = c * BAR9.k * fill(i);
          const o = S.lin('6.88s', 8, i * 2) * (bern && i !== 3 ? 0.35 : 1);
          const sx = lerp(bx, 1060 + cum[i] * 12, tip), sy = lerp(BAR9.base - hgt, 940, tip), sw = lerp(BAR9.w, c * 12, tip), sh = lerp(hgt, 34, tip);
          return <g key={i} opacity={o}>
            {tip <= 0 ? <rect x={bx} y={BAR9.base - 12 * BAR9.k} width={BAR9.w} height={12 * BAR9.k} rx={6} fill="none" stroke={rgba(C.slate, 0.35)} strokeWidth={2} strokeDasharray="7 7" /> : null}
            {hgt > 0 ? <rect x={sx} y={sy} width={sw} height={sh} rx={5} fill={rgba(C.gold, 0.5)} stroke={bern && i === 3 && tip <= 0 ? C.gold : rgba(C.gold, 0.9)} strokeWidth={bern && i === 3 ? 6 : 2.5} /> : null}
            {tip <= 0 ? <text x={bx + BAR9.w / 2} y={BAR9.base + 40} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={28} fontWeight={700}>{i + 1}</text> : null}
          </g>;
        }) : null}
        {S.on('6.88s') ? <line x1={BAR9.x - 20} y1={BAR9.base} x2={BAR9.x + 5 * BAR9.dx + BAR9.w + 20} y2={BAR9.base} stroke={C.slate} strokeWidth={3} opacity={1 - tip} /> : null}
        {S.on('11.44s') ? <path d={`M${BAR9.x},${BAR9.base - 12 * BAR9.k - 104} L${BAR9.x},${BAR9.base - 12 * BAR9.k - 120} L${BAR9.x + 5 * BAR9.dx + BAR9.w},${BAR9.base - 12 * BAR9.k - 120} L${BAR9.x + 5 * BAR9.dx + BAR9.w},${BAR9.base - 12 * BAR9.k - 104}`} fill="none" stroke={C.slate} strokeWidth={3} opacity={S.lin('11.44s', 10) * (1 - tip)} /> : null}
      </Svg>
      <Lbl at="11.44s" out="36.80s" x={BAR9.x + (5 * BAR9.dx + BAR9.w) / 2} y={BAR9.base - 12 * BAR9.k - 176} center c={C.text} s={36} w={600}>p{sb('1')} + … + p{sb('6')} = 1</Lbl>
      {counts.map((c, i) => (
        <React.Fragment key={i}>
          <Lbl at="23.12s" d={i * 3 + 10} out="24.72s" x={BAR9.x + i * BAR9.dx + BAR9.w / 2} y={BAR9.base - c * BAR9.k - 42} center c={C.gold} s={28} mono w={700}>{c}</Lbl>
          <Lbl at="24.72s" out="36.80s" x={BAR9.x + i * BAR9.dx + BAR9.w / 2} y={BAR9.base - c * BAR9.k - 42} center c={i === 3 ? C.gold : C.text} s={26} mono w={700} o={bern && i !== 3 ? 0.35 : 1}>{c}/60</Lbl>
        </React.Fragment>
      ))}
      <Lbl at="24.72s" d={8} out="36.80s" x={BAR9.x + 3 * BAR9.dx + BAR9.w / 2} y={BAR9.base - 12 * BAR9.k - 86} center c={C.gold} s={30} mono w={700}>= 0.2</Lbl>
      <Illus x={BAR9.x} y={BAR9.base + 66} t="60 rolls · for example" at="23.12s" />
      <Lbl at="31.16s" out="36.80s" x={1420} y={BAR9.base + 66} c={C.gold} s={28} w={600}>face 4, or not</Lbl>
      <Lbl at="36.80s" d={14} x={1060} y={884} c={C.gold} s={30} mono w={700}>60/60 = 1</Lbl>
      <OddsBoard at="27.12s" entries={[{node: B_P2}, {node: B_PI, at: '27.12s', d: 8}]} />
    </>
  );
};

// ---------------------------------------------------------------- F10 Gaussian: a bell
const PG: Pl = {x: 360, y: 660, w: 1200, h: 270, xr: [-4, 4], yr: [0, 0.42]};
export const F10: React.FC = () => {
  const S = useS();
  const g = (u: number) => npdf(u, 0, 1);
  const cen = S.on('11.48s') && !S.on('14.56s'), wid = S.on('12.72s') && !S.on('14.56s');
  const fan = S.ease('15.44s', 18);
  const drop = S.ease('18.00s', S.at('18.96s') - S.at('18.00s'));
  const merge = S.ease('18.96s', 16);
  const deck = S.on('15.44s');
  const N = 5;
  const term = (dropP: number, ghost: boolean) => (
    <Mx s={56} c={C.text}>
      {dropP > 0 ? <span style={{color: C.blue, opacity: dropP}}>log </span> : null}
      <Fr n="1" d={<><Sq>2π</Sq> σ</>} />
      <span style={{opacity: 1 - dropP, display: 'inline-block', maxWidth: `${(1 - dropP) * 1.2}em`, overflow: 'hidden', whiteSpace: 'pre', verticalAlign: 'baseline'}}> e</span>
      <span style={{display: 'inline-block', fontSize: `${lerp(0.6, 1, dropP)}em`, transform: `translateY(${lerp(-0.62, 0, dropP)}em)`, marginLeft: lerp(0, 0.2, dropP) + 'em', opacity: ghost ? 0.9 : 1}}>
        −<Fr n={<>({deck ? xt : 'x'} − <span style={{color: cen ? C.blue : undefined}}>μ</span>){sp('2')}</>} d={<>2<span style={{color: wid ? C.teal : undefined}}>σ</span>{sp('2')}</>} />
      </span>
    </Mx>
  );
  return (
    <>
      <H color={C.teal}>Gaussian: a bell</H>
      {/* the density formula, then a deck of N copies */}
      {S.on('9.12s') && !deck ? (
        <div style={{position: 'absolute', left: 330, top: 250}}>
          <Wipe at="9.12s" dur={20}>
            <Mx s={56} c={C.text}>p(x) = <Fr n="1" d={<><Sq>2π</Sq> <span style={{color: wid ? C.teal : undefined}}>σ</span></>} /> e<span style={{display: 'inline-block', fontSize: '0.6em', transform: 'translateY(-0.62em)'}}>−<Fr n={<><span style={{color: cen ? C.blue : undefined}}>(x − μ)</span>{sp('2')}</>} d={<>2<span style={{color: wid ? C.teal : undefined}}>σ</span>{sp('2')}</>} /></span></Mx>
          </Wipe>
        </div>
      ) : null}
      {deck ? (
        <>
          {merge > 0.5 ? null : <div style={{position: 'absolute', left: 330, top: 262, opacity: S.lin('15.44s', 8)}}><Mx s={56} c={C.text}>∏{sb('t')}</Mx></div>}
          {Array.from({length: N}, (_, k) => {
            const j = N - 1 - k; // back to front
            if (j === 0 && merge > 0.5) return null;
            const off = j * fan * (1 - merge);
            return <div key={k} style={{position: 'absolute', left: 420 + off * 44, top: 240 + off * 30, opacity: j === 0 ? 1 : (1 - merge) * Math.min(1, fan * 2), background: C.panel, border: `2px solid ${rgba(C.slate, j === 0 ? 0.6 * (1 - merge) : 0.5)}`, borderRadius: 14, padding: '6px 18px'}}>{term(drop, j > 0)}</div>;
          })}
          {merge > 0.5 ? (
            /* merged line: one row, the box wraps both terms exactly, ']' follows a space after */
            <div style={{position: 'absolute', left: 330, top: 240, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap'}}>
              <Mx s={56} c={C.text}>{St} [</Mx>
              <div style={{marginLeft: 14, background: C.panel, border: `2px solid ${rgba(C.slate, 0.6 * (1 - merge))}`, borderRadius: 14, padding: '6px 18px'}}>{term(drop, false)}</div>
              <div style={{marginLeft: 14, opacity: S.lin('18.96s', 8, 8)}}><Mx s={56} c={C.text}>]</Mx></div>
            </div>
          ) : null}
          <Lbl at="15.44s" d={10} out="18.96s" x={1240} y={420} c={C.dim} s={30} w={600}>N points</Lbl>
        </>
      ) : null}
      {/* L, term by term */}
      <Lbl at="22.56s" x={330} y={470} c={C.text} s={52} w={600}>L(μ, σ | X) =</Lbl>
      <Lbl at="22.56s" d={4} x={690} y={456} c={C.text} s={52} w={600}>−<Fr n="N" d="2" /> log 2π</Lbl>
      <Lbl at="25.12s" x={990} y={470} c={C.text} s={52} w={600}>− N log σ</Lbl>
      <Lbl at="26.48s" x={1250} y={456} c={C.text} s={52} w={600}>− {St} <Fr n={<>({xt} − μ){sp('2')}</>} d={<>2σ{sp('2')}</>} /></Lbl>
      <Svg>
        {S.on('4.80s') ? <g opacity={1 - 0.5 * S.lin('14.56s', 12)}>
          <Axes p={PG} xl="x" />
          <path d={area(PG, g, -4, 4)} fill={rgba(C.blue, 0.1)} opacity={S.lin('4.80s', 16)} />
          <path d={path(PG, g, -4, 4)} fill="none" stroke={C.blue} strokeWidth={5} style={{strokeDasharray: 1800, strokeDashoffset: 1800 * (1 - S.ease('4.80s', 22))}} />
          {S.on('5.68s') ? <line x1={X(PG, 0)} y1={Y(PG, g(0)) - 10} x2={X(PG, 0)} y2={PG.y + PG.h} stroke={C.blue} strokeWidth={cen ? 6 : 3} strokeDasharray="10 8" opacity={S.lin('5.68s', 8)} /> : null}
          {S.on('6.64s') ? <g opacity={S.lin('6.64s', 8)}>
            <line x1={X(PG, 0)} y1={Y(PG, g(1))} x2={lerp(X(PG, 0), X(PG, 1) - 14, S.ease('6.64s', 12))} y2={Y(PG, g(1))} stroke={C.teal} strokeWidth={wid ? 7 : 5} />
            <polygon points={`${X(PG, 1)},${Y(PG, g(1))} ${X(PG, 1) - 22},${Y(PG, g(1)) - 11} ${X(PG, 1) - 22},${Y(PG, g(1)) + 11}`} fill={C.teal} opacity={S.lin('6.64s', 6, 8)} />
          </g> : null}
        </g> : null}
      </Svg>
      <Lbl at="5.68s" x={X(PG, 0) - 40} y={PG.y + PG.h + 14} c={C.blue} s={36} w={700}>μ</Lbl>
      <Lbl at="6.64s" x={(X(PG, 0) + X(PG, 1)) / 2 - 12} y={Y(PG, npdf(1, 0, 1)) - 52} c={C.teal} s={36} w={700}>σ</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F11 Sample mean and sample spread
const EIGHT: number[] = D.eight.pts;
const LL = (mu: number, sg: number) => -8 * Math.log(sg) - EIGHT.reduce((s, x) => s + (x - mu) ** 2, 0) / (2 * sg * sg);
const MU_R: [number, number] = [1.5, 5], SG_R: [number, number] = [0.7, 2.6];
const LMAX = LL(D.eight.m, D.eight.s), LFLOOR = -16;
const hgt = (mu: number, sg: number) => clamp01((LL(mu, sg) - LFLOOR) / (LMAX - LFLOOR));
const PSI = -0.5, TILT = 0.42, HW = 720, HH = 300, HCX = 560, HCY = 640;
const proj = (a: number, b: number, h: number): [number, number] => {
  const Xw = (a - 0.5) * HW, Zw = (b - 0.5) * HW;
  const sx = HCX + Xw * Math.cos(PSI) - Zw * Math.sin(PSI);
  const dz = Xw * Math.sin(PSI) + Zw * Math.cos(PSI);
  return [sx, HCY - h * HH - dz * TILT];
};
const ab = (mu: number, sg: number): [number, number] => [(mu - MU_R[0]) / (MU_R[1] - MU_R[0]), (sg - SG_R[0]) / (SG_R[1] - SG_R[0])];
const ptAt = (mu: number, sg: number) => { const [a, b] = ab(mu, sg); return proj(a, b, hgt(mu, sg)); };
const poly = (pts: [number, number][]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
const PN: Pl = {x: 160, y: 480, w: 900, h: 140, xr: [0.5, 6], yr: [0, 1]};
export const F11: React.FC = () => {
  const S = useS();
  const hillO = S.lin('0.40s', 14) * (1 - S.lin('13.52s', 14));
  const m = D.eight.m, s = D.eight.s;
  const n = 18;
  const meshA = Array.from({length: n + 1}, (_, i) => poly(Array.from({length: 41}, (_, j) => { const mu = lerp(MU_R[0], MU_R[1], j / 40), sg = lerp(SG_R[0], SG_R[1], i / n); return ptAt(mu, sg); })));
  const meshB = Array.from({length: n + 1}, (_, i) => poly(Array.from({length: 41}, (_, j) => { const sg = lerp(SG_R[0], SG_R[1], j / 40), mu = lerp(MU_R[0], MU_R[1], i / n); return ptAt(mu, sg); })));
  const cutMu = poly(Array.from({length: 61}, (_, j) => ptAt(lerp(MU_R[0], MU_R[1], j / 60), s)));
  const cutSg = poly(Array.from({length: 61}, (_, j) => ptAt(m, lerp(SG_R[0], SG_R[1], j / 60))));
  const [b1a] = [ab(m, s)];
  const planeMu = poly([proj(0, b1a[1], 0), proj(1, b1a[1], 0), proj(1, b1a[1], 1.05), proj(0, b1a[1], 1.05)]) + 'Z';
  const planeSg = poly([proj(b1a[0], 0, 0), proj(b1a[0], 1, 0), proj(b1a[0], 1, 1.05), proj(b1a[0], 0, 1.05)]) + 'Z';
  const top = ptAt(m, s);
  const dirA = [proj(b1a[0] + 0.08, b1a[1], 1), proj(b1a[0] - 0.08, b1a[1], 1)], dirB = [proj(b1a[0], b1a[1] + 0.1, 1), proj(b1a[0], b1a[1] - 0.1, 1)];
  const fly1 = S.ease('8.64s', 16), fly2 = S.ease('11.84s', 16);
  return (
    <>
      <H color={C.blue}>Sample mean and sample spread</H>
      {hillO > 0 ? <Svg>
        <g opacity={hillO}>
          {meshA.map((d, i) => <path key={'a' + i} d={d} fill="none" stroke={rgba(C.slate, 0.45)} strokeWidth={1.6} />)}
          {meshB.map((d, i) => <path key={'b' + i} d={d} fill="none" stroke={rgba(C.slate, 0.45)} strokeWidth={1.6} />)}
          {S.on('2.24s') ? <g opacity={S.lin('2.24s', 10)}><path d={planeMu} fill={rgba(C.blue, 0.12)} stroke={rgba(C.blue, 0.5)} strokeWidth={2} /><path d={cutMu} fill="none" stroke={C.blue} strokeWidth={5} /></g> : null}
          {S.on('2.80s') ? <g opacity={S.lin('2.80s', 10)}><path d={planeSg} fill={rgba(C.teal, 0.12)} stroke={rgba(C.teal, 0.5)} strokeWidth={2} /><path d={cutSg} fill="none" stroke={C.teal} strokeWidth={5} /></g> : null}
          {S.on('3.52s') ? <g opacity={S.lin('3.52s', 8)}>
            <path d={poly(dirA as any)} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
            <path d={poly(dirB as any)} stroke={C.teal} strokeWidth={6} strokeLinecap="round" />
            <circle cx={top[0]} cy={top[1]} r={9} fill={C.green} />
          </g> : null}
          <text x={proj(0.5, 0, 0)[0]} y={proj(0.5, 0, 0)[1] + 48} fill={C.blue} fontFamily={FONT} fontWeight={800} fontSize={34} textAnchor="middle">μ</text>
          <text x={proj(1, 0.5, 0)[0] + 30} y={proj(1, 0.5, 0)[1] + 30} fill={C.teal} fontFamily={FONT} fontWeight={800} fontSize={34}>σ</text>
        </g>
      </Svg> : null}
      {hillO > 0 ? <div style={{opacity: hillO}}><Illus x={130} y={900} t="illustration: log likelihood of eight points" /></div> : null}
      {/* readings flying into the boxes */}
      {S.on('8.64s') && fly1 < 1 ? <div style={{position: 'absolute', left: lerp(top[0], 1240, fly1), top: lerp(top[1] - 40, 400, fly1), fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue}}>μ</div> : null}
      {S.on('11.84s') && fly2 < 1 ? <div style={{position: 'absolute', left: lerp(top[0], 1240, fly2), top: lerp(top[1] - 40, 540, fly2), fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.teal}}>σ</div> : null}
      {[{at: '8.64s', y: 360, node: <>m = <Fr n={<>{St} {xt}</>} d="N" /></>}, {at: '11.84s', y: 520, node: <>{s2} = <Fr n={<>{St} ({xt} − m){sp('2')}</>} d="N" /></>}].map((b, i) => S.on(b.at, 14) ? (
        <div key={i} style={{position: 'absolute', left: 1220, top: b.y, opacity: S.lin(b.at, 10, 14), border: `3px solid ${C.green}`, borderRadius: 16, background: rgba(C.green, 0.08), padding: '4px 26px'}}><Mx s={46} c={C.green} w={700}>{b.node}</Mx></div>
      ) : null)}
      {/* the eight points */}
      <Svg>
        {S.on('13.52s') ? <g opacity={S.lin('13.52s', 12)}>
          <Axes p={PN} xt={[1, 2, 3, 4, 5, 6]} />
          {EIGHT.map((x, i) => <circle key={i} cx={X(PN, x)} cy={PN.y + PN.h} r={12} fill={C.gold} stroke={C.bg} strokeWidth={2} />)}
        </g> : null}
        {S.on('15.48s') ? <line x1={X(PN, m)} y1={PN.y + PN.h} x2={X(PN, m)} y2={lerp(PN.y + PN.h, PN.y - 10, S.ease('15.48s', 12))} stroke={C.blue} strokeWidth={5} /> : null}
        {S.on('18.80s') ? [-1, 1].map(sgn => {
          const e = X(PN, m + sgn * s * S.ease('18.80s', 14));
          return <g key={sgn}><line x1={X(PN, m)} y1={PN.y + 40} x2={e} y2={PN.y + 40} stroke={C.teal} strokeWidth={5} /><polygon points={`${e + sgn * 4},${PN.y + 40} ${e - sgn * 18},${PN.y + 30} ${e - sgn * 18},${PN.y + 50}`} fill={C.teal} /></g>;
        }) : null}
      </Svg>
      <Lbl at="15.48s" x={X(PN, m)} y={PN.y - 60} center c={C.blue} s={32} w={700}>m = 3.25</Lbl>
      <Lbl at="18.80s" x={X(PN, m + s) + 20} y={PN.y + 20} c={C.teal} s={30} w={700}>s = 1.31</Lbl>
      <Lbl at="18.80s" d={6} x={X(PN, m - s) - 20} y={PN.y + 20} right c={C.teal} s={28} w={600}>{s2} = 1.73</Lbl>
      <Illus x={PN.x} y={PN.y + PN.h + 60} t="eight points · for example" at="13.52s" />
      {/* Greek and Roman */}
      {S.on('22.00s') ? <div style={{position: 'absolute', left: 1220, top: 700, width: 540, opacity: S.lin('22.00s', 10), borderRadius: 14, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.1), padding: '10px 22px', display: 'flex', alignItems: 'center', gap: 24}}>
        <Mx s={48} c={C.text} w={700}>μ, σ</Mx><span style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.slate}}>the population</span>
      </div> : null}
      {S.on('26.56s') ? <div style={{position: 'absolute', left: 1220, top: lerp(700, 812, S.ease('26.56s', 16)), width: 540, opacity: S.lin('26.56s', 8), borderRadius: 14, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.08), padding: '10px 22px', display: 'flex', alignItems: 'center', gap: 24}}>
        <Mx s={48} c={C.text} w={700}>m, s</Mx><span style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.gold}}>the sample</span>
      </div> : null}
      <OddsBoard at="29.30s" entries={[{node: B_P2}, {node: B_PI}, {node: B_MS, at: '29.80s'}]} />
    </>
  );
};

// ---------------------------------------------------------------- F12 Pause: a mean and a spread
const VALS = [2, 4, 4, 4, 6];
const DIE_T = ['2.08s', '2.64s', '3.28s', '3.547s', '4.04s'];
const dX = (i: number) => 560 + i * 200, DY = 770, DSZ = 96;
const NL: Pl = {x: 460, y: 900, w: 1000, h: 40, xr: [1, 7], yr: [0, 1]};
const HEAP = (k: number): [number, number] => { // 20 dots in a pyramid of rows 6,5,4,3,2
  const rows = [6, 5, 4, 3, 2]; let r = 0, acc = 0;
  while (k >= acc + rows[r]) { acc += rows[r]; r++; }
  const j = k - acc; return [960 + (j - (rows[r] - 1) / 2) * 30, 560 - r * 28];
};
export const F12: React.FC = () => {
  const S = useS();
  const pour = S.ease('11.96s', 22), level = S.ease('13.96s', 22);
  const allPips: {die: number; u: number; v: number; idx: number}[] = [];
  VALS.forEach((n, i) => pipsOf(n).forEach(([u, v]) => allPips.push({die: i, u, v, idx: allPips.length})));
  const sq = [4, 0, 0, 0, 4], sqT = ['17.24s', '17.88s', '18.60s', '19.58s', '20.12s'];
  return (
    <>
      <H color={C.gold}>Pause: a mean and a spread</H>
      <Felt x={440} y={700} w={1040} h={140} />
      {VALS.map((n, i) => {
        const t = S.at(DIE_T[i]) - 6;
        if (S.f < t) return null;
        const q = S.ease(t, 10);
        const spin = (1 - q) * 300;
        const face = q < 1 ? 1 + Math.floor(rnd('r' + i + Math.floor(S.f / 2)) * 6) : n;
        return <div key={i} style={{position: 'absolute', left: lerp(dX(i) - 260, dX(i), q) - DSZ / 2, top: DY - DSZ / 2, transform: `rotate(${spin}deg)`}}>
          <DieFace n={face} size={DSZ} pipO={S.on('11.96s') ? 0 : 1} />
        </div>;
      })}
      <Svg>
        <Axes p={NL} xt={[1, 2, 3, 4, 5, 6, 7]} o={S.lin('1.12s', 10)} />
        {VALS.map((v, i) => {
          if (!S.on(DIE_T[i], 4)) return null;
          const stack = VALS.slice(0, i).filter(w => w === v).length;
          return <circle key={i} cx={X(NL, v)} cy={NL.y + NL.h - 12 - stack * 22} r={10} fill={C.gold} opacity={S.lin(DIE_T[i], 6, 4)} />;
        })}
        {S.on('13.96s') ? <line x1={X(NL, 4)} y1={NL.y + NL.h + 8} x2={X(NL, 4)} y2={lerp(NL.y + NL.h, NL.y - 6, S.ease('13.96s', 12, 8))} stroke={C.blue} strokeWidth={5} /> : null}
        {/* pips poured into one heap, then levelled into five columns of four */}
        {S.on('11.96s') ? allPips.map(p => {
          const sx = dX(p.die) - DSZ / 2 + p.u * DSZ, sy = DY - DSZ / 2 + p.v * DSZ;
          const [hx, hy] = HEAP(p.idx);
          const col = Math.floor(p.idx / 4), row = p.idx % 4;
          const lx = dX(col), ly = 650 - row * 30;
          const d = Math.min(1, pour * 1.2 - (p.idx / 20) * 0.2);
          const e = clamp01(d);
          const x = lerp(lerp(sx, hx, e), lx, level), y = lerp(lerp(sy, hy, e) - Math.sin(Math.PI * e) * 80, ly, level);
          return <circle key={p.idx} cx={x} cy={y} r={11} fill={C.gold} />;
        }) : null}
      </Svg>
      {S.on('6.32s') ? <div style={{position: 'absolute', left: 410, top: 236, width: 1100, opacity: S.lin('6.32s', 10), borderRadius: 18, border: `2.5px solid ${rgba(C.gold, 0.7)}`, background: C.panel, padding: '18px 30px', boxSizing: 'border-box', textAlign: 'center'}}>
        <Mx s={44} c={C.text} w={600}>Sample 2, 4, 4, 4, 6. What are m and {s2}?</Mx>
      </div> : null}
      <Ring x={1760} y={160} />
      <Lbl at="11.96s" d={10} out="13.96s" x={1080} y={500} c={C.gold} s={48} mono w={700}>20</Lbl>
      <Lbl at="13.96s" d={12} x={1520} y={430} c={C.blue} s={46} w={700}>m = 20/5 = 4</Lbl>
      {sq.map((v, i) => <Lbl key={i} at={sqT[i]} x={dX(i)} y={842} center c={C.red} s={30} mono w={700}>{v}</Lbl>)}
      <Lbl at="17.24s" x={1520} y={842} c={C.dim} s={28} w={600}>squared distances</Lbl>
      <Lbl at="21.56s" x={1520} y={520} c={C.red} s={40} w={700}>sum = 8</Lbl>
      <Lbl at="23.96s" x={1520} y={600} c={C.green} s={50} w={700}>{s2} = 8/5 = 1.6</Lbl>
    </>
  );
};
