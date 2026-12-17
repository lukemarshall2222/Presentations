// Scenes for section 0: Cold open
import React from 'react';
import {longShadows} from '@remotion/effects/long-shadows';
import {C, FONT, MONO, T, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Ax, X, Y, fpath, Shore, Lamp, Pool, Probe, Read, Lbl, Harbour, lerp, sig, bell, C3, SIG04, BELL04} from '../motifs';

// ---------------------------------------------------------------- F01 Two ways to switch on
const SCOL = [C.blue, C.gold, C.violet];
const BCOL = [C.blue, C.violet, C.cyan];
const PanelBox: React.FC<{x: number; w: number; title: string; c: string; o?: number}> = ({x, w, title, c, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: 236, width: w, height: 704, borderRadius: 22, border: `2px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel, 0.35), opacity: o, boxSizing: 'border-box'}}>
    <div style={{position: 'absolute', left: 28, top: 22, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: c}}>{title}</div>
  </div>
);

export const F01: React.FC = () => {
  const S = useS();
  const aL: Ax = {x0: 140, x1: 880, lo: -3, hi: 3, base: 740, k: 300};
  const grow = S.ease('47.12s', 36);
  const aR: Ax = {x0: 1040, x1: lerp(1780, 1880, grow), lo: -3, hi: lerp(3, 10.5, grow), base: 740, k: 300};
  // sea walls and their shadows (long-shadows, 7.28 s → gone by 11.2 s)
  const wallUp = S.ease('7.28s', 24);
  const shOn = S.on('7.28s') && S.f < S.at('11.2s');
  const sh = Math.min(S.ease('7.28s', 24), 1 - S.lin('10.6s', S.at('11.2s') - S.at('10.6s')));
  const px = 0.4;
  const extra = [3, 4.5, 6, 7.5, 9];
  const fadeR = 1 - S.lin('47.12s', 12);   // right readings and bracket give way as the shore compresses
  return (
    <>
      <H color={C.gold}>Two ways to switch on</H>
      <PanelBox x={90} w={840} title="three sigmoid units" c={C.text} />
      <div style={{position: 'absolute', left: 990, top: 236, width: lerp(840, 960, grow), height: 704, borderRadius: 22, border: `2px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel, 0.35), boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', left: 28, top: 22, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, opacity: 1 - S.lin('47.12s', 12)}}>three bell units</div>
        <div style={{position: 'absolute', left: 28, top: 22, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, opacity: S.lin('47.12s', 12)}}>bell units, one per patch</div>
      </div>
      <Svg>
        <Shore a={aL} water={60} />
        <Shore a={aR} water={60} />
      </Svg>
      {/* the walls' layer: only it carries the long shadows */}
      <Fx x={92} y={238} w={836} h={700} effects={shOn && sh > 0.01 ? [longShadows({length: Math.max(1, 260 * sh), angle: 180, color: '#05070b', opacity: 0.85 * sh})] : []}>
        <svg width={836} height={700} viewBox="92 238 836 700" style={{position: 'absolute', left: 0, top: 0}}>
          {C3.map((c, i) => {
            const p = S.ease('4.96s', 30, i * 8);
            if (p <= 0) return null;
            const lo = -3, hi = lerp(-3, 3, p);
            return (
              <g key={i}>
                <path d={fpath(aL, x => sig(x, c), lo, hi, 160)} fill="none" stroke={SCOL[i]} strokeWidth={lerp(5, 14, wallUp)} strokeLinecap="round" />
              </g>
            );
          })}
        </svg>
      </Fx>
      <Lbl at="8.52s" x={X(aL, -2.75)} y={Y(aL, 0.2) - 40} c={C.dim} s={30} w={700}>off</Lbl>
      <Lbl at="10.40s" x={X(aL, 2.3)} y={Y(aL, 1) - 58} c={C.text} s={30} w={700}>on</Lbl>
      <Lbl at="11.2s" x={130} y={822} c={C.dim} s={28} w={600}>each sigmoid splits the whole input in two</Lbl>
      <Svg>
        {/* lamps and their pools */}
        {C3.map((c, i) => {
          const on = S.ease('12.64s', 16, i * 9);
          if (on <= 0) return null;
          const deep = S.ease('14.64s', 20);
          const near = S.on('19.76s') && i === 1 ? 1 : 0;
          return (
            <g key={i}>
              <Pool a={aR} m={c} s={0.55} c={BCOL[i]} h={on} fill={lerp(0.1, 0.28, deep) + 0.08 * near} stroke={3.5} />
              <Lamp a={aR} m={c} lit={on} />
            </g>
          );
        })}
        {extra.map((c, i) => {
          const on = S.ease('47.12s', 14, 14 + i * 4);
          if (on <= 0) return null;
          return (
            <g key={'e' + i}>
              <Pool a={aR} m={c} s={0.55} c={[C.green, C.blue, C.violet, C.cyan, C.green][i]} h={on} fill={0.12} stroke={3} />
              <Lamp a={aR} m={c} lit={on} />
            </g>
          );
        })}
        {/* the probe on both shores */}
        {S.on('19.76s') ? <>
          <Probe a={aL} x={px} top={Y(aL, 1.12)} drop={S.ease('19.76s', 16)} />
          <Probe a={aR} x={px} top={Y(aR, 1.12)} drop={S.ease('19.76s', 16)} />
        </> : null}
        {S.on('21.44s') ? <Read x={X(aL, px)} y={Y(aL, SIG04[0])} v="0.99" c={SCOL[0]} o={S.lin('21.44s', 8)} dy={-4} />: null}
        {S.on('21.44s') ? <Read x={X(aL, px)} y={Y(aL, SIG04[1])} v="0.73" c={SCOL[1]} o={S.lin('21.44s', 8, 6)} /> : null}
        {S.on('23.76s') ? <Read x={X(aL, px)} y={Y(aL, SIG04[2])} v="0.06" c={SCOL[2]} o={S.lin('23.76s', 8)} dy={-8} /> : null}
        {S.on('32.88s') ? <Read x={X(aR, px)} y={Y(aR, BELL04[1])} v="0.77" c={BCOL[1]} o={S.lin('32.88s', 8) * fadeR} /> : null}
        {S.on('34.16s') ? <Read x={X(aR, px)} y={Y(aR, BELL04[2])} v="0.14" c={BCOL[2]} o={S.lin('34.16s', 8) * fadeR} dy={-12} /> : null}
        {S.on('36.24s') ? <Read x={X(aR, px)} y={Y(aR, BELL04[0])} v="0.00" c={BCOL[0]} o={S.lin('36.24s', 8) * fadeR} dy={40} /> : null}
        {/* brackets gathering the readings */}
        {S.on('29.44s') ? <path d={`M${X(aL, px) + 104},${Y(aL, 1.0) - 6} h14 V${Y(aL, 0.02) + 6} h-14`} fill="none" stroke={C.text} strokeWidth={3} opacity={S.lin('29.44s', 10)} /> : null}
        {S.on('s2') ? <path d={`M${X(aR, px) + 104},${Y(aR, 0.79) - 6} h14 V${Y(aR, 0.12) + 4} h-14`} fill="none" stroke={C.text} strokeWidth={3} opacity={S.lin('s2', 10) * fadeR} /> : null}
        {/* the receptive field: within three spreads of the lit lamp */}
        {S.on('43.28s') ? <line x1={X(aR, -1.65)} y1={aR.base + 14} x2={lerp(X(aR, -1.65), X(aR, 1.65), S.ease('43.28s', 18))} y2={aR.base + 14} stroke={C.violet} strokeWidth={7} strokeLinecap="round" /> : null}
      </Svg>
      <Lbl at="29.44s" x={130} y={872} c={C.text} s={30} w={700}>distributed: <span style={{fontWeight: 500}}>many units on</span></Lbl>
      <Lbl at="s2" x={1030} y={872} c={C.text} s={30} w={700}>local: <span style={{fontWeight: 500}}>one or two units on</span></Lbl>
      <Lbl at="16.56s" out="s1" x={1030} y={822} c={C.dim} s={28}>off everywhere else: the shore stays dark</Lbl>
      <Lbl at="43.28s" x={X(aR, 0) - 120} y={822} c={C.violet} s={28} w={700}>its receptive field</Lbl>
      {S.on('47.12s') ? <Illus x={1660} y={258} at="47.12s" d={20} /> : null}
      <Illus x={100} y={962} t="illustration: each bell unit drawn as a lamp, its bell as the pool of light" at="12.64s" />
    </>
  );
};

// ---------------------------------------------------------------- F02 Title
const STOPS = [
  {x: 360, k: '3.20s', t: 'the bell'},
  {x: 760, k: '6.72s', t: 'a network of bells'},
  {x: 1160, k: '15.92s', t: 'rules'},
  {x: 1560, k: '21.20s', t: 'normalised units'},
];
export const F02: React.FC = () => {
  const S = useS();
  const rise = S.ease('s1', 26);
  const shoreY = 800;
  return (
    <>
      <div style={{position: 'absolute', left: 0, width: 1920, top: lerp(330, 196, rise), textAlign: 'center', opacity: S.lin('0.24s', 14)}}>
        <T s={lerp(108, 92, rise)} w={800} center c={C.text}>A Bell for Every Patch</T>
        <T s={44} w={500} center c={C.dim} style={{marginTop: 16}}>Radial basis function networks</T>
      </div>
      <Svg>
        <rect x={0} y={shoreY} width={1920} height={100} fill={rgba('#0c2a45', 0.55)} opacity={S.lin('0.24s', 14)} />
        <line x1={0} y1={shoreY} x2={1920} y2={shoreY} stroke="#d9cfb8" strokeWidth={4} opacity={S.lin('0.24s', 14)} />
        {STOPS.slice(0, 3).map((s, i) => {
          const p = S.ease(STOPS[i + 1].k, 30, -6);
          if (p <= 0) return null;
          const xa = s.x + 40, xb = lerp(xa, STOPS[i + 1].x - 40, p);
          return <line key={i} x1={xa} y1={shoreY - 14} x2={xb} y2={shoreY - 14} stroke={C.gold} strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round" />;
        })}
        {STOPS.map((s, i) => <Harbour key={i} x={s.x} y={shoreY} lit={S.ease(s.k, 14)} o={S.lin('0.24s', 14)} />)}
      </Svg>
      {STOPS.map((s, i) => <Lbl key={i} at={s.k} x={s.x} y={shoreY + 18} center width={400} c={C.gold} s={32} w={700}>{s.t}</Lbl>)}
      <Lbl at="10.48s" x={760} y={shoreY + 62} center width={400} c={C.text} s={28} w={500}>two stages</Lbl>
      <Lbl at="12.40s" x={760} y={shoreY + 100} center width={400} c={C.text} s={28} w={500}>train everything</Lbl>
    </>
  );
};
