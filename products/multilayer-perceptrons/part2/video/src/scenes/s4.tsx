// Scenes for section 4: A curve, learned
import React from 'react';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Lb, Tx, Badge, Panel, lerp, cl01, sig, tex, D, px, py, Pl, path, fpath, Axes, SinPanel, SinTicks, SIN} from '../motifs';
import {QCard} from './s1';

const G: number[] = SIN.grid;
const interp = (ys: number[], x: number) => {
  const t = (x + 0.5) / 0.0125, i = Math.max(0, Math.min(G.length - 2, Math.floor(t))), u = t - i;
  return lerp(ys[i], ys[i + 1], u);
};

// ---------------------------------------------------------------- F15 · S4.1 Learning a curve
const P15: Pl = {x: 150, y: 270, w: 1200, h: 660, x0: -0.5, x1: 0.5, y0: -1.3, y1: 1.3};
export const F15: React.FC = () => {
  const S = useS();
  const f1 = S.lin('9.68s', 12) * (1 - 0.75 * S.lin('15.52s', 14));
  const f2 = S.lin('15.52s', 14) * (1 - 0.75 * S.lin('19.28s', 14));
  const f3 = S.lin('19.28s', 14);
  const m12 = S.ease('15.52s', 60), m23 = S.ease('19.28s', 30);
  const fitAt = (x: number) => {
    const a = interp(SIN.fits['100'], x), b = interp(SIN.fits['200'], x), c = interp(SIN.fits['300'], x);
    return lerp(lerp(a, b, m12), c, m23);
  };
  const dr = S.lin('9.68s', 12);
  const sorted = S.on('12.80s');
  return (
    <>
      <H color={C.blue}>Learning a curve</H>
      <Svg>
        <SinPanel p={P15} o={S.lin('2.64s', 12)} ptsO={S.lin('5.28s', 12)} r={11} />
        {S.on('23.12s') ? <rect x={px(P15, -0.5)} y={P15.y} width={px(P15, -0.47) - px(P15, -0.5)} height={P15.h} fill={rgba(C.rose, 0.28 * S.lin('23.12s', 10))} /> : null}
        {dr > 0 ? SIN.xt.map((x: number, i: number) => {
          const r = SIN.rt[i], fv = fitAt(x), e = Math.abs(r - fv);
          const c = !sorted ? C.slate : e < 0.25 ? C.paper : C.rose;
          return <line key={i} x1={px(P15, x)} y1={py(P15, r)} x2={px(P15, x)} y2={py(P15, fv)} stroke={c} strokeWidth={sorted && e < 0.25 ? 4 : 3} opacity={dr * (sorted && e < 0.25 ? 1 : 0.85)} />;
        }) : null}
        {f1 > 0 ? <path d={path(P15, G, SIN.fits['100'], S.ease('9.68s', 20))} fill="none" stroke={C.slate} strokeWidth={5} opacity={f1} /> : null}
        {f2 > 0 ? <path d={path(P15, G, SIN.fits['200'])} fill="none" stroke={C.gold} strokeWidth={5} opacity={f2} /> : null}
        {f3 > 0 ? <path d={path(P15, G, SIN.fits['300'])} fill="none" stroke={C.green} strokeWidth={8} opacity={f3} /> : null}
        {SIN.xt.map((x: number, i: number) => <circle key={'p' + i} cx={px(P15, x)} cy={py(P15, SIN.rt[i])} r={11} fill={C.blue} stroke={C.bg} strokeWidth={2} opacity={S.lin('5.28s', 12)} />)}
      </Svg>
      <SinTicks p={P15} o={S.lin('2.64s', 12)} />
      <Badge x={P15.x + P15.w - 12} y={P15.y + 14} a="r" t="one simulation" o={S.lin('2.64s', 12)} />
      <Lb x={P15.x + 20} y={P15.y + 16} at="7.44s" s={28} c={C.text} w={600} style={{background: rgba(C.bg, 0.8), borderRadius: 8, padding: '2px 8px'}}>2 hidden units · online · η = 0.5</Lb>
      <Lb x={1420} y={300} at="2.64s" s={30} c={C.paper} w={600}><span style={{opacity: 0.6}}>- - -</span> sin 6x</Lb>
      <Lb x={1420} y={350} at="5.28s" s={30} c={C.blue} w={600}>● 20 noisy points</Lb>
      <Lb x={1420} y={440} at="9.68s" s={30} c={C.slate} w={700}>after 100 epochs</Lb>
      <Lb x={1420} y={490} at="15.52s" s={30} c={C.gold} w={700}>after 200 epochs</Lb>
      <Lb x={1420} y={540} at="19.28s" s={30} c={C.green} w={700}>after 300 epochs</Lb>
      <Lb x={1420} y={630} at="12.80s" s={26} c={C.dim} w={500} width={440}>each drip: a point's error</Lb>
      <Lb x={1420} y={680} at="17.84s" s={26} c={C.dim} w={500} width={440}>still wrong, just differently</Lb>
      <Lb x={px(P15, -0.47) + 12} y={P15.y + P15.h - 60} at="23.12s" s={28} c={C.rose} w={700}>no points here</Lb>
    </>
  );
};

// ---------------------------------------------------------------- F16 · S4.2 Error, pass by pass
const P16: Pl = {x: 200, y: 290, w: 1120, h: 600, x0: 0, x1: 300, y0: 0, y1: 1.2};
const EP = Array.from({length: 300}, (_, i) => i + 1);
export const F16: React.FC = () => {
  const S = useS();
  const tr = SIN.curve.map((c: number[]) => c[0]), va = SIN.curve.map((c: number[]) => c[1]);
  const pt = S.ease('2.00s', 75), pv = S.ease('10.24s', 60);
  const TH: Pl = {x: 1430, y: 300, w: 400, h: 230, x0: -0.5, x1: 0.5, y0: -1.3, y1: 1.3};
  const wash = S.lin('12.36s', 14);
  const washPath = () => {
    let d = `M${px(P16, 1)},${py(P16, va[0])}`;
    for (let i = 1; i < 300; i++) d += `L${px(P16, i + 1)},${py(P16, va[i])}`;
    for (let i = 299; i >= 0; i--) d += `L${px(P16, i + 1)},${py(P16, tr[i])}`;
    return d + 'Z';
  };
  const jag = S.lin('15.36s', 10);
  const trend = S.ease('21.08s', 34);
  return (
    <>
      <H color={C.blue}>Error, pass by pass</H>
      <Svg>
        <Axes p={P16} o={S.lin('0.48s', 10)} />
        {[0.4, 0.8, 1.2].map(v => <line key={v} x1={P16.x} y1={py(P16, v)} x2={P16.x + P16.w} y2={py(P16, v)} stroke={rgba(C.dim, 0.18)} strokeWidth={2} opacity={S.lin('0.48s', 10)} />)}
        {wash > 0 ? <path d={washPath()} fill={rgba(C.gold, 0.16 * wash)} /> : null}
        {trend > 0 ? <g>
          <path d={path(P16, EP, SIN.run20, trend)} fill="none" stroke={rgba(C.slate, 0.3)} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
          <path d={path(P16, EP, SIN.run20, trend)} fill="none" stroke={rgba(C.paper, 0.35)} strokeWidth={3} strokeDasharray="10 8" />
        </g> : null}
        {S.on('2.00s') ? <path d={path(P16, EP, tr, pt)} fill="none" stroke={C.blue} strokeWidth={3.5} /> : null}
        {S.on('10.24s') ? <path d={path(P16, EP, va, pv)} fill="none" stroke={C.gold} strokeWidth={3.5} /> : null}
        {jag > 0 ? <path d={path(P16, EP.slice(20, 70), tr.slice(20, 70))} fill="none" stroke={C.paper} strokeWidth={5} opacity={jag * (1 - 0.6 * S.lin('21.08s', 10))} /> : null}
        {S.on('7.52s') ? <g opacity={S.lin('7.52s', 10)}>
          <SinPanel p={TH} r={6} />
          {SIN.xv.map((x: number, i: number) => <circle key={i} cx={px(TH, x)} cy={py(TH, SIN.rv[i])} r={6} fill={C.gold} stroke={C.bg} strokeWidth={1.5} />)}
        </g> : null}
      </Svg>
      {[0, 100, 200, 300].map(v => <Tx key={v} x={px(P16, v)} y={P16.y + P16.h + 12} a="c" s={26} c={C.dim} mono o={S.lin('0.48s', 10)}>{String(v)}</Tx>)}
      {[0, 0.4, 0.8, 1.2].map(v => <Tx key={v} x={P16.x - 14} y={py(P16, v) - 16} a="r" s={26} c={C.dim} mono o={S.lin('0.48s', 10)}>{v.toFixed(1)}</Tx>)}
      <Tx x={P16.x + P16.w} y={P16.y + P16.h + 52} a="r" s={28} c={C.dim} o={S.lin('0.48s', 10)}>epochs</Tx>
      <Tx x={P16.x + 20} y={P16.y - 50} s={28} c={C.dim} o={S.lin('0.48s', 10)}>mean squared error</Tx>
      <Lb x={P16.x + 600} y={P16.y + 20} at="2.00s" d={10} s={30} c={C.blue} w={700}>training (20 points)</Lb>
      <Lb x={P16.x + 600} y={P16.y + 66} at="10.24s" s={30} c={C.gold} w={700}>validation (20 fresh points)</Lb>
      <Lb x={TH.x} y={TH.y + TH.h + 10} at="7.52s" s={24} c={C.dim} w={500}>gold: fresh points, never trained on</Lb>
      <Badge x={TH.x + TH.w} y={TH.y - 44} a="r" t="one simulation" o={S.lin('7.52s', 10)} />
      <Lb x={1430} y={620} at="17.60s" s={28} c={C.paper} w={600} t="one example per update, η = 0.5" />
      <Lb x={1430} y={720} at="21.08s" d={10} s={26} c={C.slate} w={600} width={420}>trend: 20-epoch running mean</Lb>
      <Lb x={P16.x + P16.w + 46} y={py(P16, 0.02) - 24} at="24.48s" s={30} c={C.blue} mono w={700}>0.020 training</Lb>
      <Lb x={P16.x + P16.w + 46} y={py(P16, 0.056) - 74} at="27.36s" s={30} c={C.gold} mono w={700}>0.056 validation</Lb>
    </>
  );
};

// ---------------------------------------------------------------- F17 · S4.3 How the fit is built
const PB = (y: number, h: number, y0: number, y1: number): Pl => ({x: 150, y, w: 1050, h, x0: -0.5, x1: 0.5, y0, y1});
export const F17: React.FC = () => {
  const S = useS();
  const apart = S.ease('3.36s', 22);
  const back = S.ease('s4', 20);
  const big: Pl = {x: 150, y: 260, w: 1050, h: 660, x0: -0.5, x1: 0.5, y0: -1.3, y1: 1.8};
  const P0: Pl = {x: 150, y: 260, w: 1050, h: 660, x0: -0.5, x1: 0.5, y0: -1.3, y1: 1.3};
  const off = (k: number) => (1 - apart) * (k - 1) * 200 + back * (1 - k) * 230;
  const P1 = PB(250 + off(0), 200, -7, 6), P2 = PB(500 + off(1), 190, -0.05, 1.05), P3 = PB(730 + off(2), 230, -3.7, 3.4);
  const ex = apart * (1 - back);
  const k1 = lerp(1, 3.1, S.ease('20.96s', 24)), k2 = lerp(1, -3.441, S.ease('23.16s', 70));
  const lin = SIN.lin, hid = SIN.hid;
  const sum = G.map((_, i) => SIN.contrib[0][i] + SIN.contrib[1][i]);
  const drop = S.ease('28.72s', 22);
  const sumP = S.ease('s4', 26, 10);
  const marker = S.on('31.00s') ? (S.on('32.24s') ? lerp(0.225, 0.5, S.ease('32.24s', 14)) : S.on('31.64s') ? lerp(-0.275, 0.225, S.ease('31.64s', 14)) : lerp(-0.5, -0.275, S.ease('31.00s', 14))) : null;
  const fitV = (x: number) => interp(SIN.out, x);
  const panelBox = (p: Pl, label: string, o: number) => o <= 0 ? null : (
    <g opacity={o}>
      <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={8} fill={rgba(C.panel, 0.6)} stroke={C.line} strokeWidth={2} />
      <line x1={p.x} y1={py(p, 0)} x2={p.x + p.w} y2={py(p, 0)} stroke={rgba(C.dim, 0.35)} strokeWidth={2} />
    </g>
  );
  return (
    <>
      <H color={C.blue}>How the fit is built</H>
      <Svg>
        {/* the fit on the sin 6x panel, then exploded */}
        {1 - apart > 0 ? <g opacity={(1 - apart) * S.lin('2.08s', 10)}>
          <SinPanel p={P0} />
          <path d={path(P0, G, SIN.out)} fill="none" stroke={C.green} strokeWidth={8} />
        </g> : null}
        {panelBox(P1, 'line', ex)}
        {panelBox(P2, 'soft step', ex)}
        {panelBox(P3, 'scaled', S.lin('3.36s', 14) * (1 - back))}
        {ex > 0 ? <g opacity={ex}>
          {[px(P1, SIN.step1), px(P1, SIN.step2)].map((x, k) => <line key={k} x1={x} y1={P1.y + P1.h} x2={x} y2={P3.y} stroke={rgba(C.dim, 0.5)} strokeWidth={2} strokeDasharray="6 8" />)}
          {S.on('6.32s') ? <>
            <path d={path(P1, G, lin[0], S.ease('6.32s', 16))} fill="none" stroke={C.cyan} strokeWidth={S.on('8.00s') ? 6 : 3} opacity={S.on('8.00s') ? 1 : 0.5} />
            <path d={path(P1, G, lin[1], S.ease('6.32s', 16))} fill="none" stroke={C.violet} strokeWidth={S.on('8.96s') ? 6 : 3} opacity={S.on('8.96s') ? 1 : 0.5} />
          </> : null}
          {S.on('12.16s') ? <>
            <path d={path(P2, G, hid[0], S.ease('12.16s', 20))} fill="none" stroke={C.cyan} strokeWidth={5} />
            <path d={path(P2, G, hid[1], S.ease('12.16s', 20, 6))} fill="none" stroke={C.violet} strokeWidth={5} />
          </> : null}
          {S.on('14.96s') ? <line x1={px(P2, SIN.step1)} y1={py(P2, 0.5) - 26} x2={px(P2, SIN.step1)} y2={py(P2, 0.5) + 26} stroke={C.cyan} strokeWidth={5} opacity={S.lin('14.96s', 8)} /> : null}
          {S.on('15.92s') ? <circle cx={px(P2, SIN.step2)} cy={py(P2, 0.5)} r={10} fill={C.violet} opacity={S.lin('15.92s', 8)} /> : null}
          {S.on('s3') ? <>
            <path d={path(P3, G, hid[0].map((v: number) => v * k1))} fill="none" stroke={C.cyan} strokeWidth={5} opacity={S.lin('s3', 10)} />
            <path d={path(P3, G, hid[1].map((v: number) => v * k2))} fill="none" stroke={C.violet} strokeWidth={5} opacity={S.lin('s3', 10)} />
          </> : null}
        </g> : null}
        {/* reassembled */}
        {S.on('s4') ? <g opacity={back}>
          <SinPanel p={big} pts={true} />
          <path d={path(big, G, sum.map((v, i) => v + SIN.V[0][0] * drop), sumP)} fill="none" stroke={drop > 0.98 ? C.green : C.paper} strokeWidth={7} />
          {marker !== null ? <circle cx={px(big, marker)} cy={py(big, fitV(marker))} r={14} fill={C.gold} stroke={C.bg} strokeWidth={3} /> : null}
          {S.on('35.28s') ? [SIN.step1, SIN.step2].map((x: number, k: number) => <circle key={k} cx={px(big, x)} cy={py(big, fitV(x))} r={26} fill="none" stroke={k ? C.violet : C.cyan} strokeWidth={5} opacity={S.lin('35.28s', 8, k * 4)} />) : null}
        </g> : null}
      </Svg>
      {ex > 0 ? <>
        {(['line', 'soft step', 'scaled'] as string[]).map((l, k) => <Tx key={l} x={P1.x + 14} y={[P1, P2, P3][k].y + 8} s={26} c={C.dim} w={700} o={ex}>{l}</Tx>)}
        <Tx x={1240} y={P1.y + 40} s={34} c={C.cyan} mono w={700} o={ex * S.lin('8.00s', 8)}>11.79x − 0.37</Tx>
        <Tx x={1240} y={P1.y + 100} s={34} c={C.violet} mono w={700} o={ex * S.lin('8.96s', 8)}>3.83x − 1.42</Tx>
        <Tx x={1240} y={P2.y + 30} s={28} c={C.cyan} w={600} o={ex * S.lin('14.96s', 8)}>sharp step up at x ≈ 0.03</Tx>
        <Tx x={1240} y={P2.y + 80} s={28} c={C.violet} w={600} o={ex * S.lin('15.92s', 8)}>slow rise, centred near x ≈ 0.37</Tx>
        <Tx x={1240} y={P3.y + 40} s={34} c={C.cyan} mono w={700} o={ex * S.lin('20.96s', 8)}>× 3.10</Tx>
        <Tx x={1240} y={P3.y + 100} s={34} c={C.violet} mono w={700} o={ex * S.lin('23.16s', 8)}>× −3.44</Tx>
        <Tx x={1240} y={P3.y + 156} s={28} c={C.violet} w={600} o={ex * S.lin('26.24s', 8)}>a step down</Tx>
      </> : null}
      {S.on('s4') ? <>
        <SinTicks p={big} o={back} />
        <Badge x={big.x + big.w - 12} y={big.y + 14} a="r" t="one simulation" o={back} />
        <Lb x={1250} y={330} at="s4" d={10} s={32} c={C.paper} w={700} mono t="3.10 z₁ − 3.44 z₂" />
        <Lb x={1250} y={390} at="28.72s" s={32} c={C.green} w={700} mono t="+ v₀ = −0.65" />
        <Lb x={1250} y={480} at="31.00s" s={30} c={C.gold} w={700}>down, up, and back down</Lb>
        <Lb x={1250} y={560} at="35.28s" s={30} c={C.text} w={600} width={560}>one bend per hidden unit</Lb>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- F18 · S4.4 Pause: two steps make…
const P18: Pl = {x: 150, y: 540, w: 760, h: 380, x0: 0, x1: 1, y0: -1.15, y1: 1.15};
const P18b: Pl = {x: 1040, y: 540, w: 800, h: 380, x0: -0.5, x1: 0.5, y0: -1.3, y1: 1.3};
export const F18: React.FC = () => {
  const S = useS();
  const s1 = (x: number) => sig(30 * (x - 0.3)), s2 = (x: number) => sig(30 * (x - 0.55));
  const flip = lerp(1, -1, S.ease('6.88s', 18));
  const bumpO = S.lin('14.31s', 16);
  const stepsO = 1 - 0.7 * bumpO;
  const B = D.bumps;
  const unit = (c: number) => (x: number) => sig(B.k * (x - c + 0.1)) - sig(B.k * (x - c - 0.1));
  const hgt = S.ease('20.27s', 24);
  return (
    <>
      <H color={C.gold}>Pause: two steps make…</H>
      <QCard>Take two soft steps up, one slightly after the other. Multiply the second by −1 and add. What shape?</QCard>
      <Ring x={1760} y={160} />
      <Svg>
        <Axes p={P18} base={0} o={S.lin(0, 10)} />
        {S.on('2.08s') ? <path d={fpath(P18, s1, 0, 1, 200, S.ease('2.08s', 18))} fill="none" stroke={C.cyan} strokeWidth={5} opacity={stepsO} /> : null}
        {S.on('4.48s') ? <path d={fpath(P18, x => flip * s2(x), 0, 1, 200, S.ease('4.48s', 18))} fill="none" stroke={flip < 0.2 ? C.rose : C.cyan} strokeWidth={5} opacity={stepsO} /> : null}
        {S.on('14.31s') ? <g>
          <defs><pattern id="hatch18" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="14" stroke={C.slate} strokeWidth="4" /></pattern></defs>
          <rect x={px(P18, 0.58)} y={py(P18, 1)} width={px(P18, 1) - px(P18, 0.58)} height={py(P18, -1) - py(P18, 1)} fill="url(#hatch18)" opacity={0.55 * (1 - S.lin('14.31s', 16, 18))} />
          <path d={fpath(P18, x => s1(x) - s2(x), 0, 1, 240, S.ease('14.31s', 20, 6))} fill="none" stroke={C.green} strokeWidth={8} />
        </g> : null}
        {S.on('15.75s') ? <g opacity={S.lin('15.75s', 8)}><line x1={px(P18, 0.3)} y1={py(P18, 0.1)} x2={px(P18, 0.3)} y2={py(P18, 0.85)} stroke={C.green} strokeWidth={4} /><polygon points={`${px(P18, 0.3)},${py(P18, 0.85) - 14} ${px(P18, 0.3) - 10},${py(P18, 0.85) + 4} ${px(P18, 0.3) + 10},${py(P18, 0.85) + 4}`} fill={C.green} /></g> : null}
        {S.on('17.63s') ? <g opacity={S.lin('17.63s', 8)}><line x1={px(P18, 0.55)} y1={py(P18, 0.85)} x2={px(P18, 0.55)} y2={py(P18, 0.1)} stroke={C.green} strokeWidth={4} /><polygon points={`${px(P18, 0.55)},${py(P18, 0.1) + 14} ${px(P18, 0.55) - 10},${py(P18, 0.1) - 4} ${px(P18, 0.55) + 10},${py(P18, 0.1) - 4}`} fill={C.green} /></g> : null}
        {S.on('19.19s') ? <g opacity={S.lin('19.19s', 12)}>
          <SinPanel p={P18b} pts={false} />
          {B.list.map((b: any, k: number) => <path key={k} d={fpath(P18b, x => lerp(1, b.h, hgt) * unit(b.c)(x), -0.5, 0.5, 200)} fill={rgba(C.cyan, 0.12)} stroke={C.cyan} strokeWidth={3} opacity={S.lin('19.19s', 8, k * 3) * (S.on('22.27s') ? 0.55 : 1)} />)}
          {S.on('22.27s') ? <path d={path(P18b, B.x, B.sum, S.ease('22.27s', 24))} fill="none" stroke={C.green} strokeWidth={7} /> : null}
        </g> : null}
      </Svg>
      <Tx x={px(P18, 0)} y={py(P18, 0) + 10} a="c" s={24} c={C.dim} mono o={S.lin(0, 10)}>0</Tx>
      <Tx x={px(P18, 1)} y={py(P18, 0) + 10} a="c" s={24} c={C.dim} mono o={S.lin(0, 10)}>1</Tx>
      <Lb x={P18.x} y={P18.y - 76} at="2.08s" s={28} c={C.cyan} mono t="sigmoid(30(x − 0.3))" />
      <Lb x={P18.x + 420} y={P18.y - 76} at="6.88s" s={28} c={C.rose} mono t="−sigmoid(30(x − 0.55))" />
      <Lb x={P18.x + 420} y={P18.y - 76} at="4.48s" out="6.88s" s={28} c={C.cyan} mono t="sigmoid(30(x − 0.55))" />
      <Lb x={px(P18, 0.425)} y={py(P18, 1) - 52} a="c" at="14.31s" d={10} s={34} c={C.green} w={800}>a bump</Lb>
      <Lb x={px(P18, 0.78)} y={py(P18, 0) - 64} a="c" at="14.31s" d={4} out="14.31s" od={30} s={24} c={C.slate} w={600}>cancels to zero</Lb>
      <Badge x={P18b.x + P18b.w} y={P18b.y - 74} a="r" t="illustration" o={S.lin('19.19s', 10)} />
      <Lb x={P18b.x} y={P18b.y - 76} at="19.19s" s={28} c={C.cyan} w={600}>five bumps, heights of sin 6x at their centres</Lb>
      <Lb x={P18b.x + P18b.w / 2} y={P18b.y + P18b.h + 20} a="c" at="25.95s" s={34} c={C.green} w={700}>one hidden layer, enough units</Lb>
    </>
  );
};
