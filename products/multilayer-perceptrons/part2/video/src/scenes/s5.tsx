// Scenes for section 5: Classes and labels
import React from 'react';
import {interpolateColors} from 'remotion';
import {tint} from '@remotion/effects/tint';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {Pipe, Water, Valve, Chamber, Tap, Lb, Tx, Badge, Pt, trim, along, cl01, lerp, tex, UCard} from '../motifs';

// ---------------------------------------------------------------- F19 · S5.1 Several outputs
const XJ: Pt = [250, 520], ZH: Pt = [720, 520];
const OUTS: Pt[] = [[1300, 300], [1300, 520], [1300, 740]];
const J: Pt = [900, 520];
const BW = [10, 6, 3];
export const F19: React.FC = () => {
  const S = useS();
  const base = S.lin('1.20s', 12);
  const lit = S.lin('3.76s', 10);
  const fwd = S.on('16.24s') ? S.ease('16.24s', 22) : -1;
  const back = S.ease('18.00s', 26);
  const swap = S.on('26.08s');
  const rest = S.on('29.60s');
  return (
    <>
      <H color={C.violet}>Several outputs</H>
      <Svg>
        <g opacity={base}>
          {(() => { const [a, b] = trim(XJ, ZH, 34, 40); return <Pipe a={a} b={b} w={16} />; })()}
          {OUTS.map((o, i) => { const [a, b] = trim(ZH, o, 40, 40); return <g key={i}><Pipe a={a} b={b} w={18} tint={lit > 0 ? rgba(C.violet, 0.4 + 0.4 * lit) : undefined} /><Valve a={a} b={b} t={0.62} r={14} open={0.75} o={S.lin('6.32s', 8)} /></g>; })}
          {fwd >= 0 ? OUTS.map((o, i) => { const [a, b] = trim(ZH, o, 40, 40); return <Water key={'f' + i} a={a} b={b} t0={fwd - 0.4} t1={fwd} c={C.cyan} w={9} o={1 - S.lin('18.00s', 10)} />; }) : null}
          {back > 0 ? <g>
            {OUTS.map((o, i) => { const s: Pt = [o[0] - 44, o[1]]; const e = along(s, J, back); return <line key={'b' + i} x1={s[0]} y1={s[1] + (i - 1) * 6} x2={e[0]} y2={e[1] + (i - 1) * 6} stroke={C.rose} strokeWidth={BW[i]} strokeLinecap="round" opacity={0.85} />; })}
            {back > 0.98 ? <line x1={J[0]} y1={J[1]} x2={ZH[0] + 42} y2={ZH[1]} stroke={C.rose} strokeWidth={BW[0] + BW[1] + BW[2]} strokeLinecap="round" opacity={S.lin('18.00s', 8, 26)} /> : null}
          </g> : null}
          <Tap x={XJ[0]} y={XJ[1]} s={1.2} />
          <Chamber x={ZH[0]} y={ZH[1]} r={40} />
          {OUTS.map((o, i) => <Chamber key={'c' + i} x={o[0]} y={o[1]} r={40} />)}
        </g>
      </Svg>
      <Tx x={XJ[0]} y={XJ[1] + 50} a="c" s={32} c={C.blue} mono t="x_j" o={base} />
      <Tx x={ZH[0]} y={ZH[1] - 20} a="c" s={30} w={700} c={C.violet} mono t="z_h" o={base} />
      {['y₁', 'y_i', 'y_K'].map((l, i) => <Tx key={l} x={OUTS[i][0]} y={OUTS[i][1] - 20} a="c" s={30} w={700} c={C.violet} mono t={l} o={base} />)}
      {['v_{1h}', 'v_ih', 'v_{Kh}'].map((l, i) => { const [a, b] = trim(ZH, OUTS[i], 40, 40); const m = along(a, b, 0.62); return <Lb key={l} x={m[0]} y={m[1] - (i === 2 ? -24 : 64)} a="c" at="6.32s" s={28} c={C.gold} mono w={700} t={l} />; })}
      {['r₁ − y₁', 'r_i − y_i', 'r_K − y_K'].map((l, i) => <Lb key={l} x={OUTS[i][0] + 60} y={OUTS[i][1] - 20} at="12.08s" d={i * 3} s={30} c={C.rose} mono w={700} t={l} />)}
      <Lb x={1000} y={160} at="9.44s" s={36} c={C.text} mono t="Δv_ih = η Σ_t ⟦r|(r_iᵗ − y_iᵗ)⟧ z_hᵗ" />
      <Lb x={J[0] - 40} y={J[1] - 70} a="c" at="20.40s" s={36} c={C.rose} mono w={700} t="Σ_i" style={{background: C.bg, borderRadius: 8, padding: '0 8px'}} />
      <Badge x={330} y={380} t="for example: stream widths" o={S.lin('18.00s', 10)} />
      {S.on('24.64s') ? <UCard x={160} y={820} w={1600} o={S.lin('24.64s', 10)} fs={36}
        f={swap ? `Δw_hj = η Σ_t ⟦r|[Σ_i (r_iᵗ − y_iᵗ) v_ih]⟧ ${rest ? '⟦G|z_hᵗ(1 − z_hᵗ) x_jᵗ⟧' : 'z_hᵗ(1 − z_hᵗ) x_jᵗ'}` : 'Δw_hj = η Σ_t ⟦r|(rᵗ − yᵗ) v_h⟧ z_hᵗ(1 − z_hᵗ) x_jᵗ'}
        slots={[<span style={{color: C.gold}}>η</span>, <span style={{color: C.rose}}>{tex(swap ? 'Σ_i (r_i − y_i) v_ih' : '(r − y) v_h')}</span>, <span style={{color: rest ? C.green : C.text}}>{tex('z_h(1 − z_h) x_j')}</span>]} hl={swap && !rest ? 1 : -1} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F20 · S5.2 Classes
const RT = [250, 470, 690];
const STACK = {x: 1240, y: 440};
export const F20: React.FC = () => {
  const S = useS();
  const slide = S.ease('18.72s', 22);
  const same = S.on('21.76s');
  const fxOn = S.on('23.60s') && !S.on('28.32s');
  const tcol = S.on('26.56s') ? interpolateColors(S.f, [S.at('26.56s'), S.at('26.56s', 6)], [C.cyan, C.violet]) : S.on('25.68s') ? interpolateColors(S.f, [S.at('25.68s'), S.at('25.68s', 6)], [C.blue, C.cyan]) : C.blue;
  const tamt = 0.5 * S.lin('23.60s', 8) * (1 - S.lin('27.92s', 10));
  const rowCard = (i: number, k: string, f: string) => {
    if (!S.on(k)) return null;
    const x = lerp(1240, STACK.x, slide), y = lerp(RT[i] + (i === 2 ? 20 : 10), STACK.y + i * 6, slide);
    return <UCard key={i} x={x} y={y} w={600} o={S.lin(k, 10) * (same ? 1 - S.lin('21.76s', 10) : 1)} fs={30} f={f} labels={[] as any} />;
  };
  const bars = [0.7, 0.2, 0.1];
  return (
    <>
      <H color={C.violet}>Classes</H>
      {(['regression', 'two classes', 'K classes'] as string[]).map((l, i) => <Lb key={l} x={100} y={RT[i]} at={['2.40s', '5.92s', '15.36s'][i]} s={34} w={800} c={[C.blue, C.cyan, C.violet][i]}>{l}</Lb>)}
      <Lb x={360} y={RT[0]} at="2.40s" s={32} c={C.text} mono t="y = Σ_h v_h z_h + v₀" />
      <Lb x={360} y={RT[0] + 62} at="2.40s" d={6} s={32} c={C.text} mono t="E = \frac{1}{2} Σ_t (rᵗ − yᵗ)²" />
      <Lb x={360} y={RT[1]} at="5.92s" s={32} c={C.text} mono t="y = ⟦c|sigmoid⟧(Σ_h v_h z_h + v₀)" />
      <Lb x={360} y={RT[1] + 52} at="8.32s" s={28} c={C.cyan} w={600} t="y estimates P(class 1 | x)" />
      <Lb x={360} y={RT[1] + 100} at="10.64s" s={30} c={C.text} mono t="E = −Σ_t [rᵗ log yᵗ + (1 − rᵗ) log(1 − yᵗ)]" />
      <Lb x={360} y={RT[2] - 18} at="15.36s" s={32} c={C.text} mono t="y_i = \frac{exp(o_i)}{Σ_k exp(o_k)}" />
      <Lb x={760} y={RT[2]} at="15.36s" d={6} s={28} c={C.dim} mono t="o_i = Σ_h v_ih z_h + v_i0" />
      <Lb x={360} y={RT[2] + 104} at="16.40s" s={32} c={C.text} mono t="E = −Σ_t Σ_i r_iᵗ log y_iᵗ" />
      {rowCard(0, '2.40s', 'Δv_h = η Σ_t (rᵗ − yᵗ) z_hᵗ')}
      {rowCard(1, '10.64s', 'Δv_h = η Σ_t (rᵗ − yᵗ) z_hᵗ')}
      {rowCard(2, '16.40s', 'Δv_ih = η Σ_t (r_iᵗ − y_iᵗ) z_hᵗ')}
      {same ? <Fx x={STACK.x - 10} y={STACK.y - 10} w={640} h={230} effects={fxOn ? [tint({color: tcol, amount: cl01(tamt)})] : []}>
        <UCard x={10} y={10} w={600} o={S.lin('21.76s', 10)} fs={30} f="Δv_h = η Σ_t (rᵗ − yᵗ) z_hᵗ" slots={[<span style={{color: C.gold}}>η</span>, <span style={{color: C.rose}}>{tex('r − y')}</span>, <span>{tex('z_h')}</span>]} ls={22} />
      </Fx> : null}
      <Lb x={STACK.x} y={STACK.y + 236} at="21.76s" d={6} s={26} c={C.dim} w={500} >the same update in all three</Lb>
      <Lb x={STACK.x} y={STACK.y - 56} at="23.60s" out="28.32s" s={28} c={tcol} w={700}>{S.on('26.56s') ? 'y: a softmax' : S.on('25.68s') ? 'y: a sigmoid' : 'y: linear'}</Lb>
      {S.on('31.52s') ? <Svg>
        {bars.map((v, i) => <rect key={i} x={1300 + i * 190} y={960 - 180 * v * S.ease('31.52s', 14, i * 3)} width={110} height={180 * v * S.ease('31.52s', 14, i * 3)} rx={8} fill={rgba(C.violet, 0.7)} stroke={C.violet} strokeWidth={3} />)}
        <line x1={1280} y1={960} x2={1810} y2={960} stroke={C.dim} strokeWidth={3} />
      </Svg> : null}
      {bars.map((v, i) => <Lb key={i} x={1355 + i * 190} y={960 - 180 * v - 42} a="c" at="31.52s" d={10} s={26} c={C.text} mono>{v.toFixed(2)}</Lb>)}
      {bars.map((v, i) => <Lb key={'l' + i} x={1355 + i * 190} y={968} a="c" at="31.52s" d={4} s={24} c={C.violet} mono t={`P(C${['₁', '₂', '₃'][i]} | x)`} />)}
      <Lb x={1640} y={740} at="31.52s" d={14} s={26} c={C.dim} w={600}>sum = 1</Lb>
      <Badge x={1640} y={790} t="for example" o={S.lin('31.52s', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- F21 · S5.3 Several labels at once
const HDR = 420, HX0 = 720, HX1 = 1480, MX = 1480;
const TAPS = [300, 430, 560];
const CHX = [840, 1020, 1200];
export const F21: React.FC = () => {
  const S = useS();
  const photo = S.lin('3.92s', 12);
  const taps = S.lin('9.04s', 12);
  const hdr = S.lin('11.20s', 12);
  const turn = S.ease('24.40s', 14);
  const pulse = S.on('26.00s') ? S.ease('26.00s', 22) : -1;
  const OPEN = [1, 1, 0];
  return (
    <>
      <H color={C.violet}>Several labels at once</H>
      <Svg>
        {photo > 0 ? <g opacity={photo}>
          <defs><linearGradient id="sky21" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b4a6e" /><stop offset="1" stopColor="#6aa9ff" /></linearGradient></defs>
          <rect x={120} y={270} width={480} height={320} rx={14} fill="url(#sky21)" stroke={C.paper} strokeWidth={6} />
          <circle cx={500} cy={340} r={34} fill={C.gold} />
          <rect x={123} y={430} width={474} height={70} fill="#2f6f9a" />
          <rect x={123} y={500} width={474} height={87} fill="#c9a86a" />
          {[[250, 500], [310, 505]].map(([x, y], k) => <g key={k} stroke={C.bg} strokeWidth={5} strokeLinecap="round" fill="none">
            <circle cx={x} cy={y - 58} r={11} fill={C.bg} /><line x1={x} y1={y - 46} x2={x} y2={y - 14} /><line x1={x} y1={y - 14} x2={x - 12} y2={y + 12} /><line x1={x} y1={y - 14} x2={x + 12} y2={y + 12} /><line x1={x - 16} y1={y - 36} x2={x + 16} y2={y - 36} />
          </g>)}
        </g> : null}
        {hdr > 0 ? <g opacity={hdr}>
          <Pipe a={[HX0, HDR]} b={[HX1, HDR]} w={22} />
          <Pipe a={[MX, TAPS[0] - 11]} b={[MX, TAPS[2] + 11]} w={22} />
          {CHX.map((x, k) => <g key={k}><Chamber x={x} y={HDR} r={36} /><Valve a={[x + 36, HDR]} b={[x + 144, HDR]} t={0.5} r={12} open={k === 0 ? lerp(0.5, 1, turn) : 0.5} /></g>)}
          {pulse >= 0 ? <>
            <Water a={[CHX[0] + 36, HDR]} b={[MX, HDR]} t0={Math.min(1, pulse * 1.6) - 0.25} t1={Math.min(1, pulse * 1.6)} c={C.cyan} w={10} />
            {TAPS.map((y, k) => { const t = cl01((pulse - 0.6) / 0.4); return <Water key={k} a={[MX, HDR]} b={[MX, y]} t0={0} t1={t} c={C.cyan} w={10} o={1 - cl01((pulse - 0.95) * 20) * 0} />; })}
          </> : null}
        </g> : null}
        {taps > 0 ? <g opacity={taps}>
          {TAPS.map((y, k) => <g key={k}><Pipe a={[MX + 11, y]} b={[1610, y]} w={18} /><Tap x={1640} y={y} c={C.cyan} open={OPEN[k]} s={1.1} /></g>)}
        </g> : null}
      </Svg>
      <Badge x={600} y={606} a="r" t="illustration" o={photo} />
      <Lb x={120} y={660} at="4.84s" s={30} c={C.green} w={700} style={{border: `2px solid ${C.green}`, borderRadius: 10, padding: '2px 12px'}}>beach ✓</Lb>
      <Lb x={290} y={660} at="5.68s" s={30} c={C.green} w={700} style={{border: `2px solid ${C.green}`, borderRadius: 10, padding: '2px 12px'}}>people ✓</Lb>
      <Lb x={470} y={660} at="7.52s" s={30} c={C.rose} w={700} style={{border: `2px solid ${C.rose}`, borderRadius: 10, padding: '2px 12px'}}>night ✗</Lb>
      {['beach', 'people', 'night'].map((l, k) => <Lb key={l} x={1690} y={TAPS[k] - 20} at="9.04s" s={30} c={C.cyan} w={700}>{l}</Lb>)}
      <Lb x={1690} y={TAPS[2] + 22} at="9.04s" d={8} s={24} c={C.dim} w={500}>a sigmoid each</Lb>
      <Lb x={HX0} y={HDR - 110} at="11.20s" s={28} c={C.violet} w={700}>one shared hidden layer</Lb>
      <Lb x={700} y={640} at="12.88s" s={32} c={C.text} mono t="E = −Σ_t Σ_i [r_iᵗ log y_iᵗ + (1 − r_iᵗ) log(1 − y_iᵗ)]" />
      <Lb x={700} y={722} at="16.28s" s={32} c={C.text} w={700}>K two-class problems, trained together</Lb>
      {S.on('21.20s') ? <UCard x={700} y={780} w={900} o={S.lin('21.20s', 10)} fs={30} f="Δv_ih = η Σ_t (r_iᵗ − y_iᵗ) z_hᵗ" title="the same update" slots={[<span style={{color: C.gold}}>η</span>, <span style={{color: C.rose}}>{tex('r_i − y_i')}</span>, <span>{tex('z_h')}</span>]} ls={22} /> : null}
      <Lb x={CHX[0]} y={HDR + 60} a="c" at="24.40s" s={24} c={C.cyan} w={700}>a feature for beach</Lb>
      <Badge x={CHX[0] - 80} y={HDR + 100} t="for example" o={S.lin('24.40s', 10)} />
    </>
  );
};
