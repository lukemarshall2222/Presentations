// Scenes for section 3: Backpropagation
import React from 'react';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {lightTrail} from '@remotion/effects/light-trail';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {Pipe, Water, Valve, Chamber, Tap, Konst, Lb, Tx, Badge, Panel, Pt, trim, along, cl01, lerp, sig, tex, UCard, px, py, Pl, fpath, Axes} from '../motifs';
import {QCard} from './s1';

const chip = (c: string, bg = C.bg): React.CSSProperties => ({background: bg, border: `2px solid ${rgba(c, 0.7)}`, borderRadius: 10, padding: '2px 12px'});

// ---------------------------------------------------------------- F09 · S3.1 Training the output layer
const IN9: Pt[] = [[180, 340], [180, 465], [180, 590]];
const HID9: {p: Pt; l: string}[] = [{p: [600, 410], l: 'z₁'}, {p: [600, 520], l: 'z_h'}, {p: [600, 630], l: 'z_H'}];
const K9: Pt = [600, 300];
const Y9: Pt = [1000, 465];
const BOX9 = {x: 100, y: 220, w: 1080, h: 500};
export const F09: React.FC = () => {
  const S = useS();
  const base = S.lin('2.72s', 12);
  const on = S.on('13.84s') && !S.on('27.84s');
  const ramp = S.ease('13.84s', 22) * (1 - S.lin('26.90s', 27));
  const blur = Math.max(0, 22 * ramp);
  const q = S.lin('30.24s', 10);
  const lbl = S.on('16.00s');
  const schematic = (
    <Svg style={{left: -BOX9.x, top: -BOX9.y}}>
      <g opacity={base}>
        {IN9.map((a, i) => HID9.map((h, j) => { const [p, q2] = trim(a, h.p, 26, 34); return <Pipe key={`${i}${j}`} a={p} b={q2} w={10} o={0.6} />; }))}
        {[...HID9.map(h => h.p), K9].map((h, j) => { const [p, q2] = trim(h, Y9, 34, 40); return <g key={'o' + j}><Pipe a={p} b={q2} w={14} /><Valve a={p} b={q2} t={0.5} open={0.8} r={12} /></g>; })}
        {IN9.map((a, i) => <Tap key={i} x={a[0]} y={a[1]} o={0.6} />)}
        <Konst x={K9[0]} y={K9[1]} />
        {HID9.map((h, i) => <Chamber key={i} x={h.p[0]} y={h.p[1]} r={34} />)}
        <Chamber x={Y9[0]} y={Y9[1]} r={40} fill={0.35} />
      </g>
    </Svg>
  );
  const labels9 = (
    <>
      {HID9.map((h, i) => <Tx key={i} x={h.p[0] - BOX9.x} y={h.p[1] - BOX9.y - 19} a="c" s={30} w={700} c={C.violet} mono o={base} t={h.l} />)}
      <Tx x={Y9[0] - BOX9.x} y={Y9[1] - BOX9.y - 22} a="c" s={36} w={800} c={C.text} mono o={base}>y</Tx>
      {['x₁', 'x_j', 'x_d'].map((l, i) => <Tx key={l} x={IN9[i][0] - BOX9.x - 46} y={IN9[i][1] - BOX9.y - 20} a="r" s={30} c={rgba(C.blue, 0.75)} mono o={base} t={l} />)}
    </>
  );
  return (
    <>
      <H color={C.green}>Training the output layer</H>
      <Fx x={BOX9.x} y={BOX9.y} w={BOX9.w} h={BOX9.h} effects={on ? [radialProgressiveBlur({center: [(Y9[0] - BOX9.x) / BOX9.w, (Y9[1] - BOX9.y) / BOX9.h], width: 1.7, height: 2, start: 0.3, startBlur: 0, endBlur: blur})] : []}>
        {schematic}
        {labels9}
      </Fx>
      {/* sharp overlays: labels the blur must not touch, z_H subscript fix */}
      <Tx x={600} y={236} a="c" s={28} c={lbl ? C.blue : C.dim} w={700} o={base}>{lbl ? 'inputs' : 'hidden units'}</Tx>
      <Tx x={1000} y={375} a="c" s={26} c={C.dim} o={base}>output</Tx>
      {HID9.map((h, i) => <Tx key={i} x={h.p[0] + 50} y={h.p[1] - 20} s={30} w={800} c={C.rose} o={q}>?</Tx>)}
      {S.on('17.60s') ? <div style={{position: 'absolute', left: 540, top: 262, width: 530, height: 420, border: `3px dashed ${rgba(C.green, 0.7)}`, borderRadius: 26, opacity: S.lin('17.60s', 10) * (1 - S.lin('27.68s', 12))}} /> : null}
      <Lb x={560} y={692} at="17.60s" out="27.68s" s={28} c={C.green} w={700}>a perceptron: inputs z<sub style={{fontSize: '0.7em'}}>h</sub>, valves v<sub style={{fontSize: '0.7em'}}>h</sub>, one output</Lb>
      <Lb x={790} y={350} a="c" at="4.84s" d={8} s={28} c={C.gold} mono t="v_h" />
      <Lb x={1230} y={300} at="4.84s" s={40} c={C.text} mono t="y = Σ_h ⟦g|v_h⟧ z_h + ⟦g|v₀⟧" />
      <Lb x={1230} y={400} at="8.72s" s={40} c={C.text} mono t="E = \frac{1}{2} Σ_t ⟦r|(rᵗ − yᵗ)⟧²" />
      <Lb x={1230} y={500} at="8.72s" d={10} s={26} c={C.dim} w={500} width={620}>regression: half the squared difference, summed over the examples</Lb>
      {S.on('21.20s') ? <UCard x={100} y={750} w={880} o={S.lin('21.20s', 10)} f="Δ⟦g|v_h⟧ = η Σ_t ⟦r|(rᵗ − yᵗ)⟧ z_hᵗ" slots={[<span style={{color: C.gold}}>η</span>, <span style={{color: C.rose}}>{tex('r − y')}</span>, <span>{tex('z_h')}</span>]} slotO={[S.lin('22.56s', 8), S.lin('23.52s', 8), S.lin('24.96s', 8)]} /> : null}
      <Lb x={1230} y={600} at="21.20s" d={10} s={28} c={C.green} w={600} width={620}>the perceptron's update: learning factor × error × input</Lb>
      {S.on('32.96s') ? <UCard x={1010} y={750} w={850} o={S.lin('32.96s', 10)} fs={30} f="Δ⟦g|w_hj⟧ = ?" emptyErr slots={[<span style={{color: C.gold}}>η</span>, <span style={{color: C.rose}}>?</span>, <span>{tex('x_j')}</span>]} ls={22} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F10 · S3.2 The chain rule
const CH: Pt[] = [[260, 400], [720, 400], [1180, 400], [1640, 400]];
export const F10: React.FC = () => {
  const S = useS();
  const leg = (k: string, i: number) => S.on(k) ? S.ease(k, 18) : -1;
  const legs = [leg('4.64s', 0), leg('7.44s', 1), leg('9.60s', 2)];
  const radii = [10, 15, 8, 18];
  let pulse: {p: Pt; r: number} | null = null;
  legs.forEach((t, i) => { if (t >= 0) pulse = {p: along([CH[i][0] + 44, CH[i][1]], [CH[i + 1][0] - 44, CH[i + 1][1]], t), r: lerp(radii[i], radii[i + 1], t)}; });
  const merge = S.ease('30.96s', 20);
  const sl = (k: string) => S.lin(k, 10) * (1 - merge);
  const valveLit = S.lin('19.96s', 8);
  const sumLit = S.on('42.20s');
  return (
    <>
      <H color={C.green}>The chain rule</H>
      <Svg>
        <g opacity={S.lin('0.40s', 12)}>
          <Pipe a={[120, 400]} b={[CH[1][0] - 40, 400]} w={18} />
          <Pipe a={[CH[1][0] + 40, 400]} b={[CH[2][0] - 40, 400]} w={18} />
          <Pipe a={[CH[2][0] + 40, 400]} b={[CH[3][0] - 44, 400]} w={18} />
          <Valve a={[120, 400]} b={[400, 400]} t={0.5} r={22} open={0.7} />
          <Valve a={[CH[1][0] + 40, 400]} b={[CH[2][0] - 40, 400]} t={0.5} r={14 + 6 * valveLit} open={0.7} c={valveLit > 0 ? C.gold : rgba(C.gold, 0.55)} />
          <Chamber x={CH[1][0]} y={400} r={40} />
          <Chamber x={CH[2][0]} y={400} r={40} />
          <rect x={CH[3][0] - 44} y={356} width={88} height={88} rx={14} fill={rgba(C.rose, 0.15)} stroke={C.rose} strokeWidth={5} />
        </g>
        {pulse && !S.on('11.12s') ? <circle cx={(pulse as any).p[0]} cy={(pulse as any).p[1]} r={(pulse as any).r} fill={C.cyan} /> : null}
        {S.on('24.88s') ? <g opacity={S.lin('24.88s', 10) * (1 - S.lin('s4', 10))}>
          <Axes p={{x: 120, y: 690, w: 300, h: 150, x0: -6, x1: 6, y0: 0, y1: 1}} left={0} />
          <path d={fpath({x: 120, y: 690, w: 300, h: 150, x0: -6, x1: 6, y0: 0, y1: 1}, sig, -6, 6)} fill="none" stroke={C.cyan} strokeWidth={4} />
          <line x1={px({x: 120, y: 690, w: 300, h: 150, x0: -6, x1: 6, y0: 0, y1: 1}, 1) - 60} y1={py({x: 120, y: 690, w: 300, h: 150, x0: -6, x1: 6, y0: 0, y1: 1}, sig(1)) + 60 * 0.197 * 6.25 * 0.5} x2={px({x: 120, y: 690, w: 300, h: 150, x0: -6, x1: 6, y0: 0, y1: 1}, 1) + 60} y2={py({x: 120, y: 690, w: 300, h: 150, x0: -6, x1: 6, y0: 0, y1: 1}, sig(1)) - 60 * 0.197 * 6.25 * 0.5} stroke={C.gold} strokeWidth={4} />
          <circle cx={px({x: 120, y: 690, w: 300, h: 150, x0: -6, x1: 6, y0: 0, y1: 1}, 1)} cy={py({x: 120, y: 690, w: 300, h: 150, x0: -6, x1: 6, y0: 0, y1: 1}, sig(1))} r={7} fill={C.gold} />
        </g> : null}
        {S.on('32.00s') ? <g opacity={S.lin('32.00s', 10)}>
          <path d="M1480,640 Q1580,640 1640,720" fill="none" stroke={C.green} strokeWidth={5} />
          <polygon points="1652,738 1626,722 1648,708" fill={C.green} />
        </g> : null}
      </Svg>
      {(['w_hj', 'z_h', 'y', 'E'] as string[]).map((l, i) => <Lb key={l} x={CH[i][0]} y={318} a="c" at="0.40s" s={38} w={700} c={[C.gold, C.violet, C.violet, C.rose][i]} mono t={l} />)}
      <Lb x={(CH[2][0] + CH[3][0]) / 2} y={480} a="c" at="s1" s={38} c={C.rose} mono o={1} style={{opacity: undefined}}><span style={{opacity: 1 - merge}}>{tex('\\frac{∂E}{∂y} = −(r − y)')}</span></Lb>
      <Lb x={(CH[1][0] + CH[2][0]) / 2} y={480} a="c" at="s2" s={38} c={C.violet} mono><span style={{opacity: 1 - merge}}>{tex('\\frac{∂y}{∂z_h} = v_h')}</span></Lb>
      <Lb x={(CH[0][0] + CH[1][0]) / 2} y={480} a="c" at="s3" s={38} c={C.cyan} mono><span style={{opacity: 1 - merge}}>{tex('\\frac{∂z_h}{∂w_hj} = z_h(1 − z_h) x_j')}</span></Lb>
      <Lb x={450} y={850} at="24.88s" out="s4" s={26} c={C.cyan} w={600}>the sigmoid's slope: z<sub style={{fontSize: '0.7em'}}>h</sub>(1 − z<sub style={{fontSize: '0.7em'}}>h</sub>)</Lb>
      {S.on('30.96s') ? <div style={{position: 'absolute', left: 140, top: lerp(500, 640, merge), opacity: merge, fontFamily: MONO, fontSize: 40, color: C.text, whiteSpace: 'nowrap'}}>
        {tex('\\frac{∂E}{∂w_hj} = ⟦r|−(r − y)⟧ · ⟦v|v_h⟧ · ⟦c|z_h(1 − z_h) x_j⟧')}
      </div> : null}
      <Lb x={1420} y={590} at="32.00s" s={28} c={C.green} w={700}>step against the slope</Lb>
      {S.on('33.68s') ? <UCard x={140} y={790} w={1640} o={S.lin('33.68s', 10)} fs={38} f={`Δ⟦g|w_hj⟧ = η ${sumLit ? '⟦g|Σ_t⟧' : 'Σ_t'} ⟦r|(rᵗ − yᵗ)⟧ ⟦v|v_h⟧ ⟦c|z_hᵗ(1 − z_hᵗ)⟧ ⟦c|x_jᵗ⟧`}
        slots={[<span style={{color: C.gold}}>η</span>, <span>{tex('⟦r|(r − y)⟧ ⟦v|v_h⟧ ⟦c|z_h(1 − z_h)⟧')}</span>, <span style={{color: C.cyan}}>{tex('x_j')}</span>]}
        slotO={[S.lin('34.88s', 8), S.lin('35.84s', 8), S.lin('41.12s', 8)]} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F11 · S3.3 The error, flowing backward
const IN11: Pt[] = [[220, 330], [220, 500], [220, 670]];
const HID11: Pt[] = [[760, 330], [760, 500], [760, 670]];
const Y11: Pt = [1300, 500];
const VOPEN = [1, 0.42, 0.04], VVAL = ['1.5', '0.6', '0.05'], WID = [16, 7, 1.6];
const outPipe = (i: number) => trim(HID11[i], Y11, 36, 42);
const TB = {x: 740, y: 280, w: 600, h: 440};
export const F11: React.FC = () => {
  const S = useS();
  const base = S.lin('1.52s', 12);
  const trailOn = S.on('6.00s') && !S.on('7.70s');
  const run = S.ease('6.00s', 30);
  const headO = 1 - S.lin('7.10s', 14);
  const share = S.on('10.00s') ? S.ease('10.00s', 18) : 0;
  const wrong = S.on('40.16s') && !S.on('43.04s');
  const wrongTurn = S.ease('40.16s', 14) * (1 - S.lin('43.04s', 10));
  const back = S.ease('28.64s', 18);
  const streams = (i: number) => {
    if (run <= 0 || headO <= 0) return null;
    const [a, b] = outPipe(i);
    const h = along(b, a, run);
    return <Svg style={{left: -TB.x, top: -TB.y}}><circle cx={h[0]} cy={h[1]} r={11} fill={C.rose} opacity={headO} /></Svg>;
  };
  const dirOf = (i: number) => { const [a, b] = outPipe(i); return Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI; };
  return (
    <>
      <H color={C.rose}>The error, flowing backward</H>
      <Svg>
        <g opacity={base}>
          {IN11.map((a, i) => HID11.map((h, j) => { const [p, q] = trim(a, h, 26, 36); return <Pipe key={`${i}${j}`} a={p} b={q} w={9} o={0.7} />; }))}
          {[0, 1, 2].map(i => { const [a, b] = outPipe(i); return <Pipe key={i} a={a} b={b} w={20} />; })}
          {/* the blame, divided by valve opening */}
          {share > 0 ? [0, 1, 2].map(i => {
            const [a, b] = outPipe(i);
            const big = i === 0 ? 1 + 0.4 * S.lin('18.40s', 8) * (1 - S.lin('21.00s', 10)) : 1;
            const thin = i === 2 ? S.lin('21.60s', 8) : 0;
            return <g key={'s' + i}><Water a={b} b={a} t0={0} t1={share} c={C.rose} w={Math.min(16, WID[i] * big)} o={i === 2 ? 0.5 + 0.5 * thin : 1} /></g>;
          }) : null}
          {back > 0 ? (() => { const [p, q] = trim(IN11[1], HID11[1], 26, 36); return <Water a={q} b={p} t0={0} t1={back} c={C.rose} w={7} />; })() : null}
          {[0, 1, 2].map(i => { const [a, b] = outPipe(i); return <Valve key={'v' + i} a={a} b={b} t={0.5} r={14} open={S.on('s1') ? lerp(VOPEN[i], cl01(VOPEN[i] + 0.35), wrongTurn) : 0.7} c={wrongTurn > 0.1 ? C.rose : C.gold} />; })}
          {IN11.map((a, i) => <Tap key={i} x={a[0]} y={a[1]} open={i === 1 && back > 0.9 ? 0.5 : 0} />)}
          {HID11.map((h, i) => <Chamber key={i} x={h[0]} y={h[1]} r={36} />)}
          <Chamber x={Y11[0]} y={Y11[1]} r={42} />
        </g>
      </Svg>
      {[0, 1, 2].map(i => (
        <Fx key={'lt' + i} x={TB.x} y={TB.y} w={TB.w} h={TB.h} effects={trailOn ? [lightTrail({direction: dirOf(i), distance: 170, intensity: 2.4, decay: 0.95, samples: 40, color: '#ff6b6b'})] : []}>
          {streams(i)}
        </Fx>
      ))}
      {['x₁', 'x_j', 'x_d'].map((l, i) => <Tx key={l} x={IN11[i][0] - 46} y={IN11[i][1] - 20} a="r" s={32} c={C.blue} mono o={base} t={l} />)}
      {['z₁', 'z_h', 'z_H'].map((l, i) => <Tx key={l} x={HID11[i][0]} y={HID11[i][1] - 19} a="c" s={30} w={700} c={C.violet} mono o={base} t={l} />)}
      <Tx x={Y11[0]} y={Y11[1] - 22} a="c" s={36} w={700} c={C.violet} mono o={base}>y</Tx>
      <Lb x={Y11[0]} y={Y11[1] + 56} a="c" at="3.52s" s={36} w={700} c={C.rose} mono>r − y</Lb>
      {[0, 1, 2].map(i => { const [a, b] = outPipe(i); const m = along(a, b, 0.5); return <Lb key={i} x={m[0] + 6} y={m[1] + (i === 0 ? -66 : i === 1 ? -62 : 24)} a="c" at="s1" s={26} c={C.gold} mono w={700}>{`v = ${VVAL[i]}`}</Lb>; })}
      <Badge x={1170} y={720} t="for example" o={S.lin('s1', 10)} />
      {[0, 1, 2].map(i => (
        <Lb key={i} x={HID11[i][0] - 60} y={HID11[i][1] - (i === 1 ? 86 : 86)} a="r" at="10.00s" d={i * 3} s={28} c={C.rose} mono style={chip(C.rose)}>
          {i === 2 && S.on('21.60s') ? <span style={{fontFamily: FONT, fontWeight: 700}}>almost none</span> : tex(i === 1 && wrong ? '(r − y) × new v_h' : `(r − y) v${['₁', '_h', '_H'][i]}`)}
        </Lb>
      ))}
      <Lb x={HID11[1][0] - 60} y={HID11[1][1] - 20} a="r" at="25.60s" s={28} c={C.cyan} mono style={chip(C.cyan)} t="× z_h(1 − z_h)" />
      <Lb x={IN11[1][0]} y={IN11[1][1] + 46} a="c" at="28.64s" d={10} s={28} c={C.blue} mono style={chip(C.blue)} t="× x_j" />
      <Lb x={1560} y={470} a="c" at="32.56s" s={48} w={800} c={C.green}>backpropagation</Lb>
      <Lb x={120} y={800} at="35.44s" s={32} w={600} c={C.text}><span style={{color: C.green, fontFamily: MONO, marginRight: 16}}>1</span>compute every change from the current weights</Lb>
      <Lb x={120} y={860} at="39.20s" s={32} w={600} c={C.text}><span style={{color: C.green, fontFamily: MONO, marginRight: 16}}>2</span>then update</Lb>
      {S.on('40.16s') ? <Panel x={1130} y={790} w={700} c={C.rose} at="40.16s" pad="14px 22px">
        <div style={{position: 'relative', fontSize: 30, fontWeight: 600, color: C.rose, fontFamily: FONT}}>
          wrong order: turn v first, then compute the hidden error from the new v
          {S.on('43.04s') ? <div style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 5, background: C.rose, transform: `scaleX(${S.ease('43.04s', 10)})`, transformOrigin: 'left'}} /> : null}
        </div>
      </Panel> : null}
    </>
  );
};

// ---------------------------------------------------------------- F12 · S3.4 One step, with numbers
const X12: Pt = [300, 430], Z12: Pt = [860, 430], Y12: Pt = [1420, 430];
export const F12: React.FC = () => {
  const S = useS();
  const [wa, wb] = trim(X12, Z12, 34, 44);
  const [va, vb] = trim(Z12, Y12, 44, 44);
  const apply = S.ease('58.32s', 14);
  const drop = S.ease('58.32s', 18);
  const tag1 = S.on('20.48s') ? S.ease('20.48s', 30) : -1;
  const tag2 = S.on('27.12s') ? S.ease('27.12s', 26) : -1;
  const g1 = S.on('39.92s'), g2 = S.on('53.44s');
  const line = (parts: [string, string][], y: number) => (
    <div style={{position: 'absolute', left: 160, top: y, fontFamily: MONO, fontSize: 40, color: C.text, whiteSpace: 'nowrap'}}>
      {parts.map(([k, t]) => S.on(k) ? <span key={k} style={{opacity: S.lin(k, 8)}}>{tex(t)}</span> : null)}
    </div>
  );
  return (
    <>
      <H color={C.green}>One step, with numbers</H>
      <Svg>
        {S.on('5.12s') ? <Pipe a={wa} b={wb} w={20} p={S.ease('5.12s', 14)} /> : null}
        {S.on('6.32s') ? <Pipe a={va} b={vb} w={20} p={S.ease('6.32s', 14)} /> : null}
        {S.on('8.88s') ? <Valve a={wa} b={wb} t={0.5} r={18} open={lerp(0.5, 0.58, apply)} o={S.lin('8.88s', 8)} /> : null}
        {S.on('11.20s') ? <Valve a={va} b={vb} t={0.5} r={18} open={lerp(0.8, 1.0, apply)} o={S.lin('11.20s', 8)} /> : null}
        <Tap x={X12[0]} y={X12[1]} open={S.on('s1') ? 1 : 0} s={1.3} o={S.lin('2.56s', 10)} />
        {S.on('5.12s') ? <Chamber x={Z12[0]} y={Z12[1]} r={44} fill={S.on('23.60s') ? 0.62 : 0} o={S.lin('5.12s', 10)} /> : null}
        {S.on('6.32s') ? <Chamber x={Y12[0]} y={Y12[1]} r={44} fill={S.on('30.00s') ? 0.6 : 0} o={S.lin('6.32s', 10)} /> : null}
      </Svg>
      <Lb x={X12[0]} y={X12[1] + 54} a="c" at="2.56s" s={36} c={C.blue} mono w={700}>x = 1</Lb>
      <Lb x={Z12[0]} y={Z12[1] - 22} a="c" at="5.12s" s={36} c={C.violet} mono w={800}>z</Lb>
      <Lb x={Y12[0]} y={Y12[1] - 22} a="c" at="6.32s" s={36} c={C.violet} mono w={800}>y</Lb>
      <Lb x={Y12[0]} y={250} a="c" at="6.32s" d={6} s={26} c={C.dim} w={500}>linear output</Lb>
      <Lb x={(wa[0] + wb[0]) / 2} y={318} a="c" at="8.88s" s={36} c={C.gold} mono w={700}>
        {apply > 0.5 ? tex('w₁ = 0.576') : tex('w₀ = 0, w₁ = 0.5')}
      </Lb>
      <Lb x={(va[0] + vb[0]) / 2} y={318} a="c" at="11.20s" s={36} c={C.gold} mono w={700}>
        {apply > 0.5 ? tex('v₁ = 1.050') : <>{tex('v₀ = 0.1, v₁ = ')}<span style={{borderBottom: S.on('55.92s') ? `4px solid ${C.gold}` : 'none'}}>0.8</span></>}
      </Lb>
      <Lb x={Y12[0] + 70} y={Y12[1] - 22} at="14.88s" s={36} c={C.green} mono w={700}>r = 1</Lb>
      <Lb x={1700} y={250} at="16.48s" s={36} c={C.gold} mono w={700}>η = 1</Lb>
      <Lb x={160} y={250} at="s1" s={30} c={C.cyan} w={800}>forward →</Lb>
      {tag1 >= 0 && tag1 < 1 ? <div style={{position: 'absolute', left: lerp(wa[0], wb[0], tag1), top: X12[1] - 26, transform: 'translateX(-50%)', fontFamily: MONO, fontSize: 30, color: C.bg, background: C.cyan, borderRadius: 10, padding: '2px 12px', fontWeight: 700}}>0.5</div> : null}
      {tag2 >= 0 && tag2 < 1 ? <div style={{position: 'absolute', left: lerp(va[0], vb[0], tag2), top: X12[1] - 26, transform: 'translateX(-50%)', fontFamily: MONO, fontSize: 30, color: C.bg, background: C.cyan, borderRadius: 10, padding: '2px 12px', fontWeight: 700, whiteSpace: 'nowrap'}}>0.1 + 0.8 · 0.622</div> : null}
      <Lb x={Z12[0]} y={Z12[1] + 60} a="c" at="23.60s" s={36} c={C.cyan} mono w={700}>z = 0.622</Lb>
      <Lb x={Y12[0]} y={Y12[1] + 60} a="c" at="30.00s" s={36} c={C.cyan} mono w={700}>y = 0.598</Lb>
      <Lb x={Y12[0]} y={Y12[1] + 112} a="c" at="31.68s" s={36} c={C.rose} mono w={700}>r − y = 0.402</Lb>
      <Lb x={160} y={600} at="s2" s={30} c={C.rose} w={800}>← backward</Lb>
      {line([['35.84s', 'Δv₁ = 0.402 · 0.622'], ['39.92s', ' = ⟦G|0.250⟧']], 660)}
      {line([['41.24s', 'Δw₁ = 0.402'], ['43.44s', ' · 0.8'], ['46.24s', ' · 0.622 · 0.378'], ['51.20s', ' · 1'], ['53.44s', ' ≈ ⟦G|0.076⟧']], 760)}
      <Lb x={160} y={850} at="54.76s" s={30} c={C.gold} w={600}>both changes used the old v₁ = 0.8; only now are they applied</Lb>
      {g1 ? <Tx x={(va[0] + vb[0]) / 2} y={X12[1] + 44 + 80 * drop} a="c" s={28} c={C.bg} mono w={700} o={S.lin('39.92s', 8) * (1 - drop)} style={{background: C.green, borderRadius: 10, padding: '2px 12px'}}>Δv₁ = 0.250</Tx> : null}
      {g1 ? <Tx x={(va[0] + vb[0]) / 2} y={X12[1] + 96 + 80 * drop} a="c" s={24} c={C.green} mono w={700} o={S.lin('39.92s', 8, 6) * (1 - drop)} style={chip(C.green)}>Δv₀ = 0.402</Tx> : null}
      {g2 ? <Tx x={(wa[0] + wb[0]) / 2} y={X12[1] + 44 + 80 * drop} a="c" s={28} c={C.bg} mono w={700} o={S.lin('53.44s', 8) * (1 - drop)} style={{background: C.green, borderRadius: 10, padding: '2px 12px'}}>Δw₁ = 0.076</Tx> : null}
    </>
  );
};

// ---------------------------------------------------------------- F13 · S3.5 Pause: a unit with no say
const SP13: Pl = {x: 330, y: 870, w: 520, h: 110, x0: -6, x1: 6, y0: 0, y1: 1};
export const F13: React.FC = () => {
  const S = useS();
  const X: Pt = [260, 620], Z: Pt = [700, 620], Yp: Pt = [1140, 620];
  const [wa, wb] = trim(X, Z, 34, 40), [va, vb] = trim(Z, Yp, 40, 40);
  const shut = S.ease('5.52s', 14);
  const crack = S.ease('24.23s', 12);
  const vOpen = lerp(0.7, 0, shut) + 0.18 * crack;
  const bf = S.on('s1') ? S.ease('s1', 16) : 0;
  const rod = S.on('31.31s') ? S.lin('31.31s', 10) : 0;
  const rodUp = S.ease('38.67s', 16);
  const gang = lerp(0.25, 0.5, S.ease('33.63s', 12)) + 0.25 * S.ease('35.39s', 12);
  const own = S.ease('38.67s', 14, 6);
  const gx = 1500, gy1 = 580, gy2 = 760;
  const gO = S.lin('31.31s', 12);
  return (
    <>
      <H color={C.gold}>Pause: a unit with no say</H>
      <Panel x={100} y={232} w={1400} c={C.gold} at={0} pad="18px 30px">
        <div style={{fontSize: 24, fontWeight: 700, color: C.gold, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6, fontFamily: FONT}}>your turn</div>
        <div style={{fontSize: 34, fontWeight: 600, color: C.text, lineHeight: 1.3, fontFamily: FONT}}>Suppose a hidden unit's outgoing weight {tex('v_h')} is exactly 0. What is the change to its incoming weights, {tex('Δw_hj')}?</div>
        <div style={{fontFamily: MONO, fontSize: 34, color: C.text, marginTop: 10, whiteSpace: 'nowrap'}}>
          {tex('Δw_hj = η Σ_t (rᵗ − yᵗ) ')}<span style={{border: `3px solid ${rgba(C.gold, S.lin('5.52s', 8))}`, borderRadius: 999, padding: '0 6px', color: C.gold}}>{tex('v_h')}</span>{tex(' z_hᵗ(1 − z_hᵗ) x_jᵗ')}
        </div>
      </Panel>
      <Ring x={1760} y={160} />
      <Svg>
        <g opacity={S.lin(0, 12)}>
          <Pipe a={wa} b={wb} w={18} tint={S.on('7.76s') ? rgba(C.cyan, 0.5 + 0.5 * S.lin('7.76s', 8)) : undefined} />
          <Pipe a={va} b={vb} w={18} />
          {bf > 0 ? <Water a={vb} b={va} t0={0} t1={0.5 * bf} c={C.rose} w={10} /> : null}
          {bf > 0.95 ? <line x1={(va[0] + vb[0]) / 2 + 22} y1={Z[1] - 26} x2={(va[0] + vb[0]) / 2 + 22} y2={Z[1] + 26} stroke={C.rose} strokeWidth={5} /> : null}
          <Valve a={wa} b={wb} t={0.5} r={16} open={0.6} />
          <Valve a={va} b={vb} t={0.5} r={18} open={vOpen} c={C.gold} />
          {S.on('2.68s') ? <circle cx={(va[0] + vb[0]) / 2} cy={Z[1]} r={40} fill="none" stroke={rgba(C.gold, 0.7)} strokeWidth={3} opacity={S.lin('2.68s', 8)} /> : null}
          <Tap x={X[0]} y={X[1]} s={1.2} />
          <Chamber x={Z[0]} y={Z[1]} r={40} />
          <Chamber x={Yp[0]} y={Yp[1]} r={40} />
        </g>
        {/* ganged valves */}
        {gO > 0 ? <g opacity={gO}>
          {[gy1, gy2].map((y, k) => <g key={k}><Chamber x={1330} y={y} r={34} /><Pipe a={[1366, y]} b={[1760, y]} w={16} /><Valve a={[1366, y]} b={[1760, y]} t={(gx - 1366) / 394} r={16} open={rodUp > 0.5 ? (k ? 0.62 : 0.4) : gang} /></g>)}
          {rod > 0 && rodUp < 1 ? <line x1={gx + 40} y1={gy1 - 30 - 80 * rodUp} x2={gx + 40} y2={gy2 + 30 - 80 * rodUp} stroke={C.gold} strokeWidth={8} strokeLinecap="round" opacity={rod * (1 - rodUp)} /> : null}
        </g> : null}
        {S.on('48.55s') ? <g opacity={S.lin('48.55s', 10)}>
          <Axes p={SP13} left={0} />
          <path d={fpath(SP13, sig, -6, -1.6)} fill="none" stroke={S.on('50.03s') ? rgba(C.slate, 0.6) : C.cyan} strokeWidth={4} />
          <path d={fpath(SP13, sig, 1.6, 6)} fill="none" stroke={S.on('50.03s') ? rgba(C.slate, 0.6) : C.cyan} strokeWidth={4} />
          <path d={fpath(SP13, sig, -1.6, 1.6)} fill="none" stroke={C.cyan} strokeWidth={9} />
        </g> : null}
      </Svg>
      <Tx x={X[0]} y={X[1] + 50} a="c" s={32} c={C.blue} mono t="x_j" o={S.lin(0, 12)} />
      <Tx x={Z[0]} y={Z[1] - 20} a="c" s={30} w={700} c={C.violet} mono t="z_h" o={S.lin(0, 12)} />
      <Tx x={Yp[0]} y={Yp[1] - 21} a="c" s={32} w={700} c={C.violet} mono o={S.lin(0, 12)}>y</Tx>
      <Lb x={(va[0] + vb[0]) / 2} y={Z[1] - 100} a="c" at="2.68s" s={30} c={C.gold} mono w={700}>{S.on('5.52s') ? tex('v_h = 0') : tex('v_h')}</Lb>
      <Lb x={(wa[0] + wb[0]) / 2} y={Z[1] - 100} a="c" at="7.76s" s={30} c={C.cyan} mono w={700}>{S.on('22.19s') ? tex('Δw_hj = 0') : tex('w_hj')}</Lb>
      <Lb x={260} y={720} at="s1" s={32} w={700} c={C.green}>zero: no say in the output, no share of the blame</Lb>
      <Lb x={260} y={772} at="24.23s" s={28} w={500} c={C.dim}>until v<sub style={{fontSize: '0.7em'}}>h</sub> itself moves (its own update, η (r − y) z<sub style={{fontSize: '0.7em'}}>h</sub>, is not zero)</Lb>
      <Lb x={1290} y={490} at="31.31s" s={28} w={600} c={C.gold}>identical units, ganged</Lb>
      <Lb x={1600} y={gy1 - 70} at="38.67s" d={8} s={26} c={C.gold} mono w={700}>−0.007</Lb>
      <Lb x={1600} y={gy2 - 70} at="38.67s" d={8} s={26} c={C.gold} mono w={700}>0.004</Lb>
      <Lb x={1290} y={840} at="39.67s" s={30} c={C.text} mono w={600}>random in (−0.01, 0.01)</Lb>
      <Badge x={1290} y={890} t="for example" o={S.lin('38.67s', 10)} />
      <Lb x={SP13.x + SP13.w + 30} y={SP13.y + 46} at="48.55s" d={6} s={26} c={C.cyan} w={600}>start in the steep middle</Lb>
      <Lb x={SP13.x - 20} y={SP13.y + SP13.h + 6} a="c" at="50.03s" s={24} c={C.slate} w={600}>saturated</Lb>
      <Lb x={SP13.x + SP13.w + 30} y={SP13.y - 10} at="50.03s" s={24} c={C.slate} w={600}>saturated</Lb>
    </>
  );
};

// ---------------------------------------------------------------- F14 · S3.6 Batch, online, minibatch
const RY = [340, 570, 800];
const SQX = (i: number) => 330 + i * 58;
export const F14: React.FC = () => {
  const S = useS();
  const n12 = Array.from({length: 12}, (_, i) => i);
  // batch: 12 drips into the cistern, then one flush
  const drip = (i: number) => S.ease('4.80s', 6, i * 7);
  const level = n12.reduce((a, i) => a + drip(i), 0) / 12 * (1 - S.ease('8.00s', 12));
  const flush = S.on('8.00s') ? S.ease('8.00s', 16) : 0;
  // online: 12 direct ticks
  const tick = (i: number) => S.ease('10.80s', 5, i * 6);
  const ticks = n12.reduce((a, i) => a + (tick(i) > 0.99 ? 1 : 0), 0);
  // minibatch: three bucket loads of four
  const load = (g: number) => S.ease('17.28s', 14, g * 24);
  const tip = (g: number) => S.ease('17.28s', 9, g * 24 + 14);
  const g = [0, 1, 2].findIndex(k => tip(k) < 1);
  const cur = g < 0 ? 2 : g;
  const tipA = g < 0 ? 0 : tip(cur) * (1 - S.ease('17.28s', 1, cur * 24 + 23));
  const fills = g < 0 ? 0 : load(cur) * (1 - tip(cur));
  const tipped = [0, 1, 2].filter(k => tip(k) >= 1).length;
  const VX = 1620;
  const valve = (y: number, open: number) => <Valve a={[1420, y]} b={[1820, y]} t={0.5} r={18} open={open} />;
  const sqFill = (row: number, i: number) => {
    if (row === 0) return drip(i) > 0 ? 0.25 : 1;
    if (row === 1) return tick(i) > 0 ? 0.25 : 1;
    const gi = Math.floor(i / 4);
    return load(gi) > 0 ? 0.25 : 1;
  };
  return (
    <>
      <H color={C.green}>Batch, online, minibatch</H>
      <Svg>
        {RY.map((y, r) => S.on('2.24s') ? <g key={r} opacity={S.lin('2.24s', 10, r * 4)}>
          {n12.map(i => <rect key={i} x={SQX(i) - 22} y={y - 22} width={44} height={44} rx={8} fill={rgba(C.blue, 0.85 * sqFill(r, i))} stroke={C.blue} strokeWidth={3} />)}
          <Pipe a={[1420, y]} b={[1820, y]} w={16} />
        </g> : null)}
        {/* batch: cistern */}
        {S.on('s1') ? <g opacity={S.lin('s1', 10)}>
          <rect x={1120} y={RY[0] - 80} width={160} height={120} rx={8} fill={C.bg} stroke={C.slate} strokeWidth={5} />
          <rect x={1125} y={RY[0] + 35 - 110 * level} width={150} height={110 * level} fill={rgba(C.green, 0.6)} />
          <Pipe a={[1280, RY[0]]} b={[1420, RY[0]]} w={16} />
          {n12.map(i => { const t = drip(i); if (t <= 0 || t >= 1) return null; const x = lerp(SQX(i), 1200, t), y = lerp(RY[0] - 24, RY[0] - 100, Math.sin(Math.PI * t)) + 60 * t; return <circle key={i} cx={x} cy={y} r={8} fill={C.green} />; })}
          {flush > 0 && flush < 1 ? <Water a={[1280, RY[0]]} b={[1820, RY[0]]} t0={0} t1={flush} c={C.green} w={10} /> : null}
          {valve(RY[0], flush > 0.6 ? 0.9 : 0.3)}
        </g> : null}
        {/* online: direct line */}
        {S.on('s2') ? <g opacity={S.lin('s2', 10)}>
          <Pipe a={[1040, RY[1]]} b={[1420, RY[1]]} w={16} />
          {n12.map(i => { const t = tick(i); if (t <= 0 || t >= 1) return null; return <circle key={i} cx={lerp(SQX(i), VX, t)} cy={RY[1] - 34 * Math.sin(Math.PI * t)} r={8} fill={C.green} />; })}
          {valve(RY[1], 0.3 + 0.05 * ticks)}
          {Array.from({length: ticks}, (_, k) => <line key={k} x1={1660 + (k % 12) * 12} y1={RY[1] + 34} x2={1660 + (k % 12) * 12} y2={RY[1] + 52} stroke={C.green} strokeWidth={4} />)}
        </g> : null}
        {/* minibatch: tipping bucket */}
        {S.on('s3') ? <g opacity={S.lin('s3', 10)}>
          <g transform={`rotate(${70 * tipA} 1280 ${RY[2] - 20})`}>
            <path d={`M1110,${RY[2] - 70} L1130,${RY[2] + 30} L1270,${RY[2] + 30} L1290,${RY[2] - 70}`} fill={C.bg} stroke={C.slate} strokeWidth={5} />
            {[0, 1, 2, 3].map(k => fills * 4 > k ? <rect key={k} x={1140 + k * 32} y={RY[2] - 6} width={28} height={28} rx={5} fill={C.blue} opacity={cl01(fills * 4 - k)} /> : null)}
          </g>
          <circle cx={1200} cy={RY[2] + 50} r={6} fill={C.slate} />
          <Pipe a={[1300, RY[2]]} b={[1420, RY[2]]} w={16} />
          {valve(RY[2], 0.3 + 0.18 * tipped)}
          {Array.from({length: tipped}, (_, k) => <line key={k} x1={1660 + k * 14} y1={RY[2] + 34} x2={1660 + k * 14} y2={RY[2] + 52} stroke={C.green} strokeWidth={4} />)}
        </g> : null}
        {S.on('24.40s') ? <rect x={SQX(8) - 32} y={RY[2] - 32} width={4 * 58 + 6} height={64} rx={12} fill="none" stroke={C.cyan} strokeWidth={3} opacity={S.lin('24.40s', 8)} /> : null}
        {S.on('30.88s') ? RY.map((y, r) => <path key={r} d={`M${SQX(0) - 22},${y + 40} L${SQX(0) - 22},${y + 52} L${SQX(11) + 22},${y + 52} L${SQX(11) + 22},${y + 40}`} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('30.88s', 8, r * 3)} />) : null}
      </Svg>
      {['batch', 'online', 'minibatch'].map((l, r) => <Lb key={l} x={100} y={RY[r] - 22} at="2.24s" d={r * 4} s={34} w={800} c={C.text}>{l}</Lb>)}
      <Badge x={330} y={240} t="for example: 12 examples" o={S.lin('2.24s', 10)} />
      <Lb x={1200} y={RY[0] - 128} a="c" at="s1" d={6} s={24} c={C.slate} w={600}>cistern</Lb>
      <Lb x={VX} y={RY[0] - 80} a="c" at="8.00s" d={10} s={30} c={C.green} w={700}>1 update</Lb>
      <Lb x={1230} y={RY[1] - 60} a="c" at="s2" d={6} s={24} c={C.slate} w={600}>direct line</Lb>
      <Lb x={VX} y={RY[1] - 80} a="c" at="13.20s" s={30} c={C.green} w={700}>12 updates</Lb>
      <Lb x={1200} y={RY[2] - 128} a="c" at="s3" d={6} s={24} c={C.slate} w={600}>tipping bucket: holds 4</Lb>
      <Lb x={VX} y={RY[2] - 80} a="c" at="19.40s" s={30} c={C.green} w={700}>3 updates</Lb>
      <Lb x={1060} y={RY[2] + 80} at="18.40s" s={28} c={C.text} w={600}>in practice, about 32 at a time</Lb>
      <Lb x={SQX(8) - 30} y={RY[2] - 80} at="24.40s" s={24} c={C.cyan} w={600}>handled side by side</Lb>
      <Lb x={SQX(0) - 22} y={RY[2] + 62} at="30.88s" d={6} s={28} c={C.gold} w={700}>one pass = one epoch</Lb>
    </>
  );
};
