// Scenes for section 7: Normal forms and confluence
import React from 'react';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {C, MONO, rgba, useS} from '../kit';
import {Illus, Fx, Layer, Term, BetaGear, Twin, Ledger, Cap, Tx, Tick, lerp, cl, gx, txt, tw} from '../motifs';

// ---------------------------------------------------------------- F29: what counts as an answer
export const F29: React.FC = () => {
  const S = useS();
  const red = S.ease('2.0s', 14);
  const steps = ['ΔΔ', ' →β ΔΔΔ', ' →β ΔΔΔΔ'];
  const k1 = S.on('14.88s'), k2 = S.on('15.28s');
  const grow = (k1 ? 1 : 0) + (k2 ? 1 : 0);
  const press = S.on('14.48s') ? Math.min(1, S.lin('14.48s', 10) * 0.35 + S.lin('14.88s', 10) * 0.3 + S.lin('15.28s', 14) * 0.35) : 0;
  const ease = S.on('16.4s') ? 1 - S.lin('16.4s', 14) : 1;
  const bulge = press * ease;
  const line = steps.slice(0, 1 + grow).join('');
  const needle = -120 + 200 * press;
  return (
    <>
      <Layer>
        {/* a term whose redex goes out: a normal form */}
        <Term x={130} y={300} src={red > 0.5 ? 'zv' : '(λy. yv)z'} s={64} wires={1} stubs={1} o={red > 0.5 ? (red - 0.5) * 2 : 1 - red * 2}
          hl={!S.on('2.0s') && S.on('1.04s') ? [[0, 9, C.amber, 0.22]] : undefined} col={S.on('5.36s') ? {0: C.green, 1: C.green} : undefined} />
        {/* Ω */}
        {S.on('9.28s') ? <g opacity={S.lin('9.28s', 10)}>
          <Twin x={290} y={560} r={60} rot={(S.f - S.at('9.28s')) * 1.4 * (1 - S.lin('12.32s', 10))} />
          <Term x={520} y={580} src="Ω →β Ω →β …" s={56} col={{0: C.red, 5: C.red}} />
        </g> : null}
        {/* the pressure gauge */}
        {S.on('12.56s') ? <g transform="translate(1660 850)" opacity={S.lin('12.56s', 10)}>
          <circle r={96} fill="#232833" stroke={C.paper} strokeWidth={5} />
          <path d={`M${-80 * Math.cos(0.5)} ${-80 * Math.sin(0.5) * -1} A80 80 0 1 1 ${80 * Math.cos(0.5)} ${80 * Math.sin(0.5)}`} fill="none" stroke={C.line} strokeWidth={10} />
          <path d="M40 -69 A80 80 0 0 1 70 40" fill="none" stroke={C.red} strokeWidth={10} />
          <line x1={0} y1={0} x2={70 * Math.sin(needle * Math.PI / 180)} y2={-70 * Math.cos(needle * Math.PI / 180)} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
          <circle r={10} fill={C.text} />
        </g> : null}
      </Layer>
      <Cap x={130} y={330} at="2.56s" s={34} w={700} c={C.text}>β-normal form</Cap>
      <Cap x={130} y={380} at="5.36s" s={30} c={C.green}>no redex left: an answer</Cap>
      <Cap x={520} y={612} at="11.28s" s={32} c={C.red}>no normal form</Cap>
      {S.on('12.56s') ? <Fx x={140} y={700} w={1340} h={260} style={{opacity: S.lin('12.56s', 10)}} effects={bulge > 0.01 ? [barrelDistortion({amount: 0.6 * bulge})] : []}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 24, background: rgba(C.red, 0.06 + 0.1 * bulge), border: `3px solid ${rgba(C.red, 0.5)}`}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', whiteSpace: 'pre', ...txt(84, 600, C.text, true)}}>{line}</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...txt(36, 500, C.dim, true)}}>Δ := λx. xxx</div>
      </Fx> : null}
      <Illus x={1580} y={980 - 30} at="12.56s" />
      <BetaGear ticks={['2.0s']} />
    </>
  );
};

// ---------------------------------------------------------------- F30: choice matters
const Watch: React.FC<{x: number; y: number; a: number; blur?: number; c?: string; o?: number}> = ({x, y, a, blur = 0, c = C.paper, o = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={-12} y={-92} width={24} height={20} rx={4} fill={c} />
    <circle r={72} fill="#232833" stroke={c} strokeWidth={6} />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-60} x2={0} y2={-52} stroke={C.dim} strokeWidth={3} transform={`rotate(${i * 30})`} />)}
    {blur > 0 ? <circle r={50} fill={rgba(c, 0.22 * blur)} /> : null}
    <line x1={0} y1={0} x2={56 * Math.sin(a)} y2={-56 * Math.cos(a)} stroke={c} strokeWidth={5} strokeLinecap="round" opacity={1 - 0.6 * blur} />
    <circle r={7} fill={c} />
  </g>
);
export const F30: React.FC = () => {
  const S = useS();
  const both = S.on('4.48s') ? S.lin('4.48s', 10) : 0;
  const t0 = S.at('5.68s');
  const runA = S.on('5.68s') ? Math.min(S.f, S.at('10.08s')) - t0 : 0;
  const runB = S.on('5.68s') ? S.f - t0 : 0;
  const thrown = S.ease('8.56s', 16);
  const vA = S.on('10.08s');
  const dimA = S.lin('17.92s', 12);
  const bTicks = ['12.4s', '12.9s', '13.4s', '13.9s', '14.4s', '14.9s'];
  const nB = bTicks.filter(k => S.on(k)).length;
  const blurB = S.on('14.0s') ? S.lin('14.0s', 10) : 0;
  const tbl = S.on('19.36s');
  const rows: [string, boolean, boolean][] = [['(λx. (λy. yx)z)v', true, true], ['(λu. v)Ω', true, false], ['Ω', false, false], ['ΔΔ', false, false]];
  const colW = S.on('20.8s'), colS = S.on('24.32s');
  const emblem = (x: number, y: number, r: number, rot: number, o = 1) => <Twin x={x} y={y} r={r} rot={rot} o={o} label={false} />;
  return (
    <>
      <Layer>
        {/* the term, with Ω drawn as its twin-gear emblem */}
        <g opacity={S.lin('2.72s', 10)}>
          {both ? <rect x={700} y={170} width={480} height={100} rx={16} fill={rgba(C.amber, 0.08 * both)} stroke={C.amber} strokeWidth={3} opacity={both} /> : null}
          {both ? <rect x={1000} y={182} width={166} height={76} rx={14} fill={rgba(C.amber, 0.12 * both)} stroke={C.amber} strokeWidth={3} opacity={both} /> : null}
          <Term x={720} y={242} src="(λu. v)" s={64} />
          {emblem(1083, 220, 34, 0)}
          <Tx x={1083} y={290} s={26} c={C.red} a="middle" mono>Ω</Tx>
        </g>
        {/* path A */}
        {S.on('5.68s') ? <g opacity={S.lin('5.68s', 10) * (1 - 0.6 * dimA)}>
          <Tx x={200} y={380} s={28} c={C.dim} w={700}>A: outside first</Tx>
          <Watch x={300} y={510} a={runA / 30 * 2.2} c={vA ? C.green : C.paper} />
          {!vA ? <Term x={440} y={530} src="v" s={64} o={S.lin('6.16s', 10)} /> : <Term x={440} y={530} src="v" s={64} col={{0: C.green}} />}
          {emblem(lerp(560, 960, thrown), 510, 30, 0, S.on('6.16s') ? 1 - thrown : 0)}
          {vA ? <Tx x={300} y={630} s={30} c={C.green} a="middle" w={700}>1 step</Tx> : null}
        </g> : null}
        {/* path B */}
        {S.on('5.68s') ? <g opacity={S.lin('5.68s', 10)}>
          <Tx x={1080} y={380} s={28} c={C.dim} w={700}>B: keep reducing Ω</Tx>
          <Watch x={1180} y={510} a={runB / 30 * 2.2} blur={blurB} />
          <Term x={1300} y={530} src="(λu. v)" s={56} />
          {emblem(1610, 512, 30, nB * 30)}
          <Tx x={1500} y={630} s={28} c={C.red} a="middle" w={700} o={S.lin('14.0s', 10)}>never finishes</Tx>
        </g> : null}
        {/* the table */}
        {tbl ? <g opacity={S.lin('19.36s', 12)}>
          <Tx x={980} y={720} s={28} c={C.dim} w={700} a="middle">weakly normalising</Tx>
          <Tx x={1420} y={720} s={28} c={C.dim} w={700} a="middle">strongly normalising</Tx>
          <line x1={300} y1={740} x2={1640} y2={740} stroke={C.line} strokeWidth={3} />
          {rows.map(([t, w, st], i) => <g key={i}>
            <Term x={340} y={790 + i * 58} src={t} s={36} />
            {colW ? <Tx x={980} y={790 + i * 58} s={32} c={w ? C.green : C.red} a="middle" w={700} o={S.lin('20.8s', 8, i * 3)}>{w ? 'yes' : 'no'}</Tx> : null}
            {colS ? <Tx x={1420} y={790 + i * 58} s={32} c={st ? C.green : C.red} a="middle" w={700} o={S.lin('24.32s', 8, i * 3)}>{st ? 'yes' : 'no'}</Tx> : null}
          </g>)}
        </g> : null}
      </Layer>
      <Cap x={960} y={665} at="17.92s" out="19.36s" center width={1200} s={32} c={C.text}>a term can have an answer, and still let you miss it</Cap>
      <Illus x={100} y={300} at="5.68s" />
      <BetaGear ticks={['6.16s', ...bTicks]} />
    </>
  );
};

// ---------------------------------------------------------------- F31: Church–Rosser
const Lbl: React.FC<{x: number; y: number; t: string; o?: number; c?: string; s?: number}> = ({x, y, t, o = 1, c = C.text, s = 44}) => {
  const w = tw(t, s) + 40;
  return <g opacity={o}>
    <rect x={x - w / 2} y={y - s * 0.95} width={w} height={s * 1.4} rx={14} fill="#1b1f27" stroke={c === C.text ? C.line : c} strokeWidth={3} />
    <Term x={x} y={y} src={t} s={s} a="middle" plain ink={c} />
  </g>;
};
export const F31: React.FC = () => {
  const S = useS();
  const M = [960, 300], N1 = [600, 560], N2 = [1320, 560], N3 = [960, 820];
  const up = S.ease('3.36s', 16);
  const low = S.ease('6.0s', 20);
  const ar = S.on('12.96s') ? S.lin('12.96s', 10) * (1 - S.lin('19.28s', 12)) : 0;
  const work = S.on('14.24s') ? S.lin('14.24s', 12) : 0;
  const clock = 0.18;
  const pt = (a: number[], b: number[], t: number) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  const arm = (a: number[], b: number[], p: number, c: string, lbl?: boolean) => {
    if (p <= 0) return null;
    const e = pt(a, b, p);
    return <g>
      <line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={c} strokeWidth={14} strokeLinecap="round" opacity={0.85} />
      {lbl && p > 0.6 ? <Tx x={(a[0] + b[0]) / 2 + (b[0] > a[0] ? 40 : -40)} y={(a[1] + b[1]) / 2 - 10} s={34} c={c} mono a="middle">↠β</Tx> : null}
    </g>;
  };
  const lab = (t: string, a: string) => ar > 0 ? a : t;
  const lo = (base: number) => 1;
  return (
    <>
      <Layer>
        <circle cx={960} cy={560} r={300} fill="none" stroke={C.line} strokeWidth={5} opacity={clock} />
        {arm(M, N1, up, ar ? C.paper : C.amber, true)}
        {arm(M, N2, up, ar ? C.paper : C.amber, true)}
        {arm(N1, N3, low, C.green, true)}
        {arm(N2, N3, low, C.green, true)}
        {/* the jack's screw */}
        {low > 0 ? <g opacity={low}><line x1={N1[0] + 90} y1={560} x2={N2[0] - 90} y2={560} stroke={C.dim} strokeWidth={8} strokeDasharray="4 8" />
          <circle cx={960} cy={560} r={18} fill="#2c323e" stroke={C.paper} strokeWidth={3} /></g> : null}
        {S.on('2.16s') ? <g>
          <Lbl x={M[0]} y={M[1] + 15} t="M" o={S.lin('2.16s', 10) * (1 - ar)} />
          {ar > 0 ? <Lbl x={M[0]} y={M[1] + 15} t="(3 + 5)·(7 − 3)" o={ar} c={C.paper} s={40} /> : null}
        </g> : null}
        {up > 0.6 ? <g>
          <Lbl x={N1[0]} y={N1[1] + 15} t="N₁" o={1 - ar} />
          <Lbl x={N2[0]} y={N2[1] + 15} t="N₂" o={1 - ar} />
          {ar > 0 ? <><Lbl x={N1[0]} y={N1[1] + 15} t="8·(7 − 3)" o={ar} c={work ? C.paper : C.paper} s={40} /><Lbl x={N2[0]} y={N2[1] + 15} t="(3 + 5)·4" o={ar} c={C.paper} s={40} /></> : null}
        </g> : null}
        {low > 0.8 ? <g>
          <Lbl x={N3[0]} y={N3[1] + 15} t="N₃" o={1 - ar} c={C.green} />
          {ar > 0 ? <Lbl x={N3[0]} y={N3[1] + 15} t="8·4" o={ar} c={C.green} s={40} /> : null}
        </g> : null}
        {S.on('16.32s') ? <Term x={960} y={960} src="32" s={56} a="middle" o={S.lin('16.32s', 10) * (1 - S.lin('19.28s', 12))} col={{0: C.green, 1: C.green}} /> : null}
      </Layer>
      <Cap x={1400} y={760} at="8.8s" s={36} w={700} c={C.text}>the Church–Rosser theorem</Cap>
      <Cap x={1400} y={810} at="10.64s" s={32} c={C.dim}>(confluence)</Cap>
      <Cap x={100} y={760} at="12.96s" out="19.28s" width={500} s={30} c={C.paper}>the order you work in doesn't change the answer</Cap>
      <Cap x={100} y={880} at="21.72s" width={600} s={32} c={C.amber}>the proof is much harder than it looks</Cap>
      <Illus x={100} y={170} at="5.12s" />
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F32: why the outcome is unique
export const F32: React.FC = () => {
  const S = useS();
  const X = (i: number) => 360 + i * 200;
  const P = [[X(0), 300], [X(1), 430], [X(2), 300], [X(3), 430], [X(4), 300], [X(5), 430], [X(6), 300]];
  const D1 = [X(2), 560], D2 = [X(4), 560], L = [X(3), 690];
  const zig = S.on('3.68s') ? S.ease('3.68s', 20) : 0;
  const d1 = S.ease('7.2s', 14), d2 = S.ease('7.92s', 14), d3 = S.ease('9.04s', 16);
  const pull = S.on('6.4s') ? lerp(X(1), X(5), S.ease('6.4s', S.at('9.04s') - S.at('6.4s') + 10)) : X(1);
  const fade = S.lin('21.76s', 16);
  const seg = (a: number[], b: number[], p: number, c: string, k: string | number) => p > 0 ? <g key={k}>
    <line x1={a[0]} y1={a[1]} x2={lerp(a[0], b[0], p)} y2={lerp(a[1], b[1], p)} stroke={c} strokeWidth={5} strokeLinecap="round" />
    {p > 0.95 ? (() => { const ang = Math.atan2(b[1] - a[1], b[0] - a[0]); const tx = b[0] - Math.cos(ang) * 26, ty = b[1] - Math.sin(ang) * 26;
      return <polygon points={`${tx},${ty} ${tx - Math.cos(ang - 0.4) * 20},${ty - Math.sin(ang - 0.4) * 20} ${tx - Math.cos(ang + 0.4) * 20},${ty - Math.sin(ang + 0.4) * 20}`} fill={c} />; })() : null}
  </g> : null;
  const peaks = [0, 2, 4, 6];
  const card = (x: number, y: number, k: string, children: React.ReactNode, w = 820) => S.on(k) ? <div style={{position: 'absolute', left: x, top: y, width: w, opacity: S.lin(k, 10) * (1 - fade), transform: `translateY(${(1 - S.ease(k, 14)) * 20}px)`,
    padding: '16px 22px', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.green}`, background: rgba(C.green, 0.1), ...txt(32, 600, C.text)}}>{children}</div> : null;
  const ifGlow = S.on('24.32s') ? S.lin('24.32s', 10) : 0;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.85 * fade}}>
        <Layer>
          {/* the zigzag: β steps run downhill from each peak */}
          {[[0, 1], [2, 1], [2, 3], [4, 3], [4, 5], [6, 5]].map(([a, b], i) => seg(P[a], P[b], cl(zig * 6 - i), C.amber, 'z' + i))}
          {seg(P[1], D1, d1, C.green, 'a1')}{seg(P[3], D1, d1, C.green, 'a2')}
          {seg(P[3], D2, d2, C.green, 'b1')}{seg(P[5], D2, d2, C.green, 'b2')}
          {seg(D1, L, d3, C.green, 'c1')}{seg(D2, L, d3, C.green, 'c2')}
          {P.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={peaks.includes(i) ? 14 : 11} fill={peaks.includes(i) ? C.paper : C.dim} opacity={zig} />)}
          {d1 > 0.9 ? <circle cx={D1[0]} cy={D1[1]} r={11} fill={C.green} /> : null}
          {d2 > 0.9 ? <circle cx={D2[0]} cy={D2[1]} r={11} fill={C.green} /> : null}
          {d3 > 0.9 ? <circle cx={L[0]} cy={L[1]} r={16} fill={C.green} /> : null}
          <Tx x={P[0][0]} y={P[0][1] - 30} s={44} mono a="middle" o={zig}>M</Tx>
          <Tx x={P[6][0]} y={P[6][1] - 30} s={44} mono a="middle" o={zig}>N</Tx>
          {d3 > 0.9 ? <Tx x={L[0]} y={L[1] + 60} s={44} mono a="middle" c={C.green}>L</Tx> : null}
          {/* zipper pull */}
          {S.on('6.4s') && !S.on('10.16s') ? <g transform={`translate(${pull} ${S.on('9.04s') ? 640 : 520})`} opacity={1 - S.lin('9.6s', 10)}>
            <rect x={-22} y={-16} width={44} height={32} rx={8} fill={C.paper} />
            <rect x={-12} y={16} width={24} height={44} rx={10} fill="none" stroke={C.paper} strokeWidth={6} />
          </g> : null}
        </Layer>
        <Cap x={1500} y={600} at="9.04s" width={400} s={34} mono c={C.green}>M ↠β L<br />N ↠β L</Cap>
        <Illus x={100} y={170} at="6.4s" />
      </div>
      {card(100, 800, '15.12s', <>if a term has a normal form, computing forwards reaches it</>, 860)}
      {card(1000, 800, '17.56s', <>at most one normal form</>, 560)}
      {fade > 0 ? <div style={{opacity: fade}}>
        <Ledger x={460} y={300} w={1000} h={400} s={32} gained={[
          {t: <><span style={{color: mixIf(ifGlow), textShadow: ifGlow ? `0 0 ${14 * ifGlow}px ${C.amber}` : undefined, fontWeight: 800}}>if</span> a term has a normal form, computing forwards reaches it</>},
          {t: 'at most one normal form'},
        ]} />
      </div> : null}
      <BetaGear />
    </>
  );
};
const mixIf = (t: number) => t > 0.5 ? C.amber : C.text;
