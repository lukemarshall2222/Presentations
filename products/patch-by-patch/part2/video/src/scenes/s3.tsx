// Scenes for section 3: Train everything
import React from 'react';
import {filmBurn} from '@remotion/effects/film-burn';
import {C, FONT, MONO, H, Svg, In, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Ax, X, Y, fpath, arrPath, Shore, Lamp, Pool, Probe, Read, Lbl, mx, Fr, lerp, clamp01, bell, sig, kc, SUP, M6, S6, P04} from '../motifs';

// ---------------------------------------------------------------- F11 Train everything
const NET = {y: {x: 400, y: 300}, lamps: [190, 330, 470, 610].map(x => ({x, y: 450})), ins: [250, 400, 550].map(x => ({x, y: 590}))};
const MiniNet: React.FC<{o: number}> = ({o}) => {
  const S = useS();
  const pulse = S.lin('4.32s', S.at('7.44s') - S.at('4.32s'));
  const posts = S.lin('7.44s', 10), brk = S.lin('8.40s', 10);
  const back = S.on('s1') ? 1 - S.lin('s1', 14) : 1;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      {NET.lamps.map((l, i) => NET.ins.map((n, j) => <line key={i + '_' + j} x1={n.x} y1={n.y - 26} x2={l.x} y2={l.y + 30} stroke={rgba(C.slate, 0.35)} strokeWidth={2} />))}
      {NET.lamps.map((l, i) => <line key={'w' + i} x1={l.x} y1={l.y - 30} x2={NET.y.x} y2={NET.y.y + 30} stroke={C.blue} strokeWidth={4} />)}
      {pulse > 0 && pulse < 1 ? NET.lamps.map((l, i) => <circle key={'p' + i} cx={lerp(NET.y.x, l.x, pulse)} cy={lerp(NET.y.y + 30, l.y - 30, pulse)} r={9} fill={C.rose} />) : null}
      <circle cx={NET.y.x} cy={NET.y.y} r={30} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={3} />
      <text x={NET.y.x} y={NET.y.y + 10} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700}>y</text>
      {NET.lamps.map((l, i) => {
        let d = '';
        for (let k = 0; k <= 24; k++) { const u = -1 + (2 * k) / 24; d += `${k ? 'L' : 'M'}${(l.x + u * 22).toFixed(1)},${(l.y + 12 - Math.exp(-(u * u) / 0.24) * 24).toFixed(1)}`; }
        return (
          <g key={'l' + i}>
            <circle cx={l.x} cy={l.y} r={30} fill={C.panel2} stroke={posts > 0 ? rgba(C.rose, posts * back) : kc(i)} strokeWidth={posts > 0 ? 5 : 3} />
            {posts > 0 ? <circle cx={l.x} cy={l.y} r={30} fill="none" stroke={kc(i)} strokeWidth={3} opacity={1 - posts * back} /> : null}
            <path d={d} fill="none" stroke={brk > 0 ? (back > 0.5 ? C.rose : kc(i)) : kc(i)} strokeWidth={3} />
            {brk > 0 ? <line x1={l.x - 14} y1={l.y + 18} x2={l.x + 14} y2={l.y + 18} stroke={C.rose} strokeWidth={3} opacity={brk * back} /> : null}
          </g>
        );
      })}
      {NET.ins.map((n, j) => <circle key={'i' + j} cx={n.x} cy={n.y} r={24} fill={C.panel2} stroke={C.slate} strokeWidth={3} />)}
    </svg>
  );
};
const RULES = [
  {k: '9.84s', a: 'Δw_h = η Σ_t (r^t − y^t) p_h^t', n: null as string | null, d: ''},
  {k: '12.96s', a: 'Δm_h = η Σ_t (r^t − y^t) w_h p_h^t ', n: '(x^t − m_h)', d: 's_h^2'},
  {k: '20.96s', a: 'Δs_h = η Σ_t (r^t − y^t) w_h p_h^t ', n: '‖x^t − m_h‖^2', d: 's_h^3'},
];
const A11: Ax = {x0: 120, x1: 1200, lo: -3.2, hi: 3.2, base: 640, k: 250};
const F11Body: React.FC = () => {
  const S = useS();
  const shrink = S.ease('s2', 24);
  const plot = S.lin('27.56s', 14);
  const walk = S.ease('39.44s', S.at('43.52s') - S.at('39.44s'));
  const widen = S.ease('45.28s', 30);
  const ms = SUP.m0.map((m: number, h: number) => lerp(m, SUP.m1[h], walk));
  const ss = SUP.s1.map((s: number) => lerp(0.5, s, widen));
  const lampsO = S.ease('32.44s', 14);
  const roseP = S.lin('36.80s', 40);
  // the lone lamp (illustration): needle, blow-up, wander
  const pa: Ax = {x0: 1330, x1: 1790, lo: -2, hi: 2, base: 840, k: 180};
  const loneS = S.on('56.08s') ? lerp(0.06, 1.6, S.ease('56.08s', 18)) : S.on('55.44s') ? lerp(0.5, 0.06, S.ease('55.44s', 12)) : 0.5;
  const loneM = lerp(0, 2.6, S.ease('58.00s', 18));
  const loneO = S.lin('52.00s', 12);
  return (
    <>
      <H color={C.rose}>Train everything</H>
      <MiniNet o={1 - S.lin('s2', 14)} />
      {/* the three rules: set as said, then shrink to the side */}
      {RULES.map((r, i) => S.on(r.k) ? (
        <div key={i} style={{position: 'absolute', left: lerp(760, 1270, shrink), top: lerp(250 + i * 120, 236 + i * 76, shrink), transformOrigin: '0 0', transform: `scale(${lerp(1, 0.72, shrink)})`, opacity: S.lin(r.k, 10), fontFamily: MONO, fontSize: 34, color: C.text, whiteSpace: 'pre', display: 'flex', alignItems: 'center'}}>
          <span>{mx(r.a, 'r' + i)}</span>
          {r.n ? <Fr n={mx(r.n, 'n' + i)} d={mx(r.d, 'd' + i)} /> : null}
        </div>
      ) : null)}
      <Lbl at="9.84s" d={10} out="s2" x={760} y={620} c={C.dim} s={28} w={600}>η: the learning rate</Lbl>
      {/* the jump */}
      {plot > 0 ? (
        <Svg>
          <g opacity={plot}>
            <Shore a={A11} water={260} ticks={[-3, -2, -1, 0, 1, 2, 3]} tickY={A11.base + 290} />
            <path d={arrPath(A11, SUP.grid, SUP.yt)} fill="none" stroke={rgba('#c9ccd4', 0.75)} strokeWidth={4} />
          </g>
          {lampsO > 0 ? ms.map((m: number, h: number) => <Pool key={h} a={A11} m={m} s={ss[h]} c={kc(h)} fill={0.12} stroke={2.5} o={lampsO} />) : null}
          {lampsO > 0 ? ms.map((m: number, h: number) => <Lamp key={'L' + h} a={A11} m={m} h={40} o={lampsO} />) : null}
          {roseP > 0 ? <path d={arrPath(A11, SUP.grid, SUP.y0, roseP)} fill="none" stroke={C.rose} strokeWidth={5} opacity={1 - widen} /> : null}
          {widen > 0 ? <path d={arrPath(A11, SUP.grid, SUP.y1)} fill="none" stroke={C.green} strokeWidth={5} opacity={widen} /> : null}
          {S.on('38.16s') ? <path d={`M${X(A11, -0.8)},${Y(A11, 1.25) + 14} v-14 H${X(A11, 0.8)} v14`} fill="none" stroke={C.rose} strokeWidth={3} opacity={S.lin('38.16s', 10) * (1 - widen)} /> : null}
        </Svg>
      ) : null}
      <Lbl at="27.56s" x={X(A11, -3)} y={Y(A11, 1) - 70} c={C.dim} s={26} w={600}>target: tanh(6x)</Lbl>
      <Lbl at="38.16s" out="45.28s" x={X(A11, 0.8) + 12} y={Y(A11, 1.25) - 22} c={C.rose} s={28} w={700} mono>RMSE 0.134</Lbl>
      <Lbl at="32.44s" x={1290} y={480} c={C.text} s={26} w={600} out="39.44s">6 centers evenly spaced, spread 0.5</Lbl>
      <Lbl at="47.92s" x={1290} y={480} c={C.green} s={32} w={800} mono>RMSE 0.134 ⇒ 0.017</Lbl>
      {S.on('39.44s') ? <Illus x={120} y={968} t="one run; end points computed, path between interpolated" at="39.44s" /> : null}
      {/* the lone lamp */}
      {loneO > 0 ? (
        <>
          <div style={{position: 'absolute', left: 1290, top: 560, width: 540, height: 360, borderRadius: 18, border: `2px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel, 0.5), opacity: loneO}} />
          <Svg>
            <g opacity={loneO * (1 - 0.9 * S.lin('58.00s', 18))}>
              <Shore a={pa} water={30} />
              <Pool a={pa} m={loneM} s={loneS} c={C.rose} fill={0.16} lo={lerp(-2, -8, S.ease('56.08s', 18))} hi={lerp(2, 8, S.ease('56.08s', 18))} />
              <Lamp a={pa} m={loneM} h={40} />
            </g>
          </Svg>
          <Illus x={1310} y={578} at="52.00s" />
          <Lbl at="55.44s" x={1310} y={930} c={C.text} s={26} w={600}>keep spreads in range;</Lbl>
          <Lbl at="58.00s" x={1310} y={966} c={C.text} s={26} w={600}>keep centers in the input range</Lbl>
        </>
      ) : null}
    </>
  );
};
export const F11: React.FC = () => {
  const S = useS();
  const b0 = S.at('56.08s'), b1 = b0 + 45;
  const on = S.f >= b0 && S.f < b1;
  const p = on ? Math.min(0.34 * S.lin('56.08s', 24), 0.34 * (1 - S.lin(b0 + 30, 15))) : 0;
  return (
    <Fx x={0} y={0} w={1920} h={1080} effects={on && p > 0.005 ? [filmBurn({progress: Math.min(1, Math.max(0, p)), center: [0.81, 0.68], seed: 7})] : []}>
      <F11Body />
    </Fx>
  );
};

// ---------------------------------------------------------------- F12 Why bells learn fast
const A12: Ax = {x0: 150, x1: 1250, lo: -3.2, hi: 3.2, base: 560, k: 200};
const B12: Ax = {x0: 150, x1: 1250, lo: -3.2, hi: 3.2, base: 948, k: 180};
const SV = [0.35, -0.3, 0.4, -0.35, 0.3, -0.4, 0.35, -0.3];
const SK = 1.6;
export const F12: React.FC = () => {
  const S = useS();
  const near = [4, 5];
  const bright = S.lin('4.96s', 12), dimO = S.lin('8.08s', 12);
  const arr = S.ease('13.84s', 20);
  const lower = S.ease('17.04s', 22);
  const cross = S.ease('19.12s', 14);
  const arr2 = S.ease('22.96s', 20);
  const dist = S.ease('26.24s', 24);
  const s04 = M6.map(m => sig(0.4, m, SK));
  const fitL = (x: number) => 0.3 + M6.reduce((s, m, h) => s + (SV[h] + 0.12 * dist * s04[h]) * sig(x, m, SK), 0);
  const fitL0 = (x: number) => 0.3 + M6.reduce((s, m, h) => s + SV[h] * sig(x, m, SK), 0);
  const ly = (1 - lower) * 160;
  return (
    <>
      <H color={C.green}>Why bells learn fast</H>
      <Svg>
        <Shore a={A12} water={64} ticks={[]} />
        {M6.map((m, h) => {
          const isNear = near.includes(h);
          return <Pool key={h} a={A12} m={m} s={S6[h]} c={kc(h)} fill={isNear ? 0.14 + 0.18 * bright : 0.14 * (1 - 0.6 * dimO)} stroke={3} o={isNear ? 1 : 1 - 0.55 * dimO} />;
        })}
        {M6.map((m, h) => <Lamp key={'L' + h} a={A12} m={m} h={40} />)}
        {S.on('2.88s') ? <Probe a={A12} x={0.4} top={Y(A12, 1.12)} drop={S.ease('2.88s', 14)} /> : null}
        {bright > 0 ? near.map(h => <circle key={h} cx={X(A12, 0.4)} cy={Y(A12, P04[h])} r={7} fill={kc(h)} stroke={C.bg} strokeWidth={2} />) : null}
        {/* update arrows sized by the bell's output */}
        {arr > 0 ? M6.map((m, h) => {
          const L = 200 * P04[h] * arr, x = X(A12, m), y0 = Y(A12, 1) - 14;
          return L > 14 ? <g key={'a' + h}><line x1={x} y1={y0} x2={x} y2={y0 - L + 12} stroke={kc(h)} strokeWidth={6} /><polygon points={`${x - 11},${y0 - L + 14} ${x + 11},${y0 - L + 14} ${x},${y0 - L - 6}`} fill={kc(h)} /></g>
            : <circle key={'a' + h} cx={x} cy={y0} r={5} fill={kc(h)} opacity={arr} />;
        }) : null}
        {/* the sigmoid shore (illustration) */}
        {lower > 0 ? (
          <g transform={`translate(0,${ly})`} opacity={lower}>
            <Shore a={B12} water={40} />
            {M6.map((m, h) => <path key={'s' + h} d={fpath(B12, x => sig(x, m, SK), -3.2, 3.2, 160)} fill="none" stroke={kc(h)} strokeWidth={2.5} opacity={0.6} />)}
            {dist > 0 ? <path d={fpath(B12, fitL0, -3.2, 3.2, 200)} fill="none" stroke={rgba(C.text, 0.5)} strokeWidth={3} strokeDasharray="8 8" /> : null}
            <path d={fpath(B12, fitL, -3.2, 3.2, 200)} fill="none" stroke={C.text} strokeWidth={4.5} />
            {cross > 0 ? <>
              <line x1={X(B12, 0.4)} y1={Y(B12, 1.08)} x2={X(B12, 0.4)} y2={B12.base} stroke={rgba(C.text, 0.75)} strokeWidth={2.5} strokeDasharray="8 7" opacity={cross} />
              <circle cx={X(B12, 0.4)} cy={B12.base} r={12} fill={C.bg} stroke={C.text} strokeWidth={4} opacity={cross} />
              {M6.map((m, h) => <circle key={'d' + h} cx={X(B12, 0.4)} cy={Y(B12, s04[h])} r={6} fill={kc(h)} opacity={cross} />)}
            </> : null}
            {arr2 > 0 ? M6.map((m, h) => {
              const L = (16 + 60 * s04[h]) * arr2, x = X(B12, m), y0 = Y(B12, 1) - 12;
              return <g key={'b' + h}><line x1={x} y1={y0} x2={x} y2={y0 - L} stroke={kc(h)} strokeWidth={5} /><polygon points={`${x - 9},${y0 - L + 2} ${x + 9},${y0 - L + 2} ${x},${y0 - L - 14}`} fill={kc(h)} /></g>;
            }) : null}
            {dist > 0 ? <path d={`M${X(B12, 1.9)},${Y(B12, 1.18)} v-12 H${X(B12, 3.2)} v12`} fill="none" stroke={C.text} strokeWidth={3} opacity={dist} /> : null}
          </g>
        ) : null}
      </Svg>
      {/* readings under each lamp */}
      {M6.map((m, h) => {
        const isNear = near.includes(h);
        const v = P04[h] < 0.005 ? '0.00' : P04[h].toFixed(2);
        return <Lbl key={h} at={isNear ? '4.96s' : '8.08s'} x={X(A12, m)} y={A12.base + 14} center width={120} c={isNear ? kc(h) : C.dim} s={isNear ? 30 : 26} w={700} mono>{v}</Lbl>;
      })}
      <Lbl at="10.24s" x={1330} y={300} c={C.text} s={38} mono>{mx('Δw_h ∝ p_h')}</Lbl>
      <Lbl at="13.84s" x={1330} y={370} c={C.green} s={28} w={700}>only the near units change</Lbl>
      <Lbl at="15.88s" x={1330} y={408} c={C.dim} s={28} w={600}>the others are left alone</Lbl>
      <Lbl at="17.04s" x={1330} y={720} c={C.text} s={28} w={700}>a sigmoid layer:</Lbl>
      <Lbl at="19.12s" x={1330} y={758} c={C.text} s={28} w={500}>every unit partly on</Lbl>
      <Lbl at="26.24s" x={1330} y={830} c={C.rose} s={28} w={700}>learning here moves</Lbl>
      <Lbl at="26.24s" x={1330} y={866} c={C.rose} s={28} w={700}>the fit over there</Lbl>
      {S.on('17.04s') ? <Illus x={1330} y={668} at="17.04s" /> : null}
    </>
  );
};
