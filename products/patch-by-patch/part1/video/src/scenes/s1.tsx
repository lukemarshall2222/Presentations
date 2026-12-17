// Scenes for section 1: Online k-means
import React from 'react';
import {colorCorrection} from '@remotion/effects/color-correction';
import {C, FONT, MONO, H, Svg, Arrow, Chip, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {
  X, M0, MB, MK, TRAJ, ITERS, DATA, Pl, V2, toS, Pitch, Ctr, XPt, Cap, Tx, Eq, Mx, Fr, RuleCard, lerp, clamp01, useFade, nearest, cells, polyD,
  lineD, partial, along, GROUP, SK_M, SK_X, SK_D, SK_NEW, B_MEAN, SMALL_SHARE, ROUNDS, TWO, HEBB, BRAKE, E_BATCH, E_ONLINE, MF, mix, Jersey,
} from '../motifs';
import {PL, BOX} from './s0';

const lerp2 = (a: V2, b: V2, t: number): V2 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

// ---------------------------------------------------------------- F03 What a center costs
const E_FORM = (hb: number) => ['E = Σ_t Σ_i ', {t: 'b_i^t', c: mix(C.text, C.gold, hb), w: hb > 0.5 ? 800 : 600}, ' ‖x^t − m_i‖²'];
const SAMPLE = 27;

export const F03: React.FC = () => {
  const S = useS();
  const fade = useFade();
  // centers: batch positions, back to the start at s1, then the batch iterations
  const back = S.ease('s1', 22), hop = S.ease('36.12s', 16);
  let ctr: V2[] = MB.map((m, i) => lerp2(m, M0[i], back));
  if (S.on('36.12s')) ctr = M0.map((m, i) => lerp2(m, ITERS[1][i], hop));
  const hop2 = S.on('37.6s') ? Math.sin(Math.PI * S.lin('37.6s', 10)) : 0;
  // territories: for Mb (compete .. s1), then M0 (assign), then iteration 1 (second assign)
  const terrC: V2[] | null = S.on('37.0s') ? ITERS[1] : S.on('32.0s') ? M0 : S.on('22.64s') ? MB : null;
  const terrO = S.on('32.0s') ? S.lin(S.on('37.0s') ? '37.0s' : '32.0s', 8) : S.on('22.64s') ? S.lin('22.64s', 14) * (1 - S.lin('s1', 10)) : 0;
  const colorO = S.on('32.0s') ? S.lin(S.on('37.0s') ? '37.0s' : '32.0s', 8) : S.on('25.2s') ? S.lin('25.2s', 12) * (1 - S.lin('s1', 10)) : 0;
  const box: [number, number, number, number] = [BOX[0], BOX[1], BOX[2], BOX[3]];
  const polys = terrC ? cells(terrC, box) : [];
  const own = X.map(x => nearest(MB, x));
  const ghost = S.ease('3.44s', 18), ghostO = S.on('3.44s') ? 1 - S.lin('3.44s', 12, 26) : 0;
  const seg = S.ease('6.8s', 18), drain = S.ease('9.76s', 26);
  const col = S.ease('9.76s', 30);
  const tagO = fade('11.28s', '22.64s');
  const sp = toS(PL, X[SAMPLE]), sOwn = own[SAMPLE];
  const rnd = S.on('37.0s') ? 2 : S.on('32.0s') ? 1 : 0;
  return (
    <>
      <H color={C.gold}>What a center costs</H>
      <Svg>
        <Pitch pl={PL} box={BOX} />
        {terrC ? polys.map((p, i) => <path key={i} d={polyD(PL, p)} fill={rgba(GROUP[i], 0.14)} stroke={rgba('#ffffff', 0.45)} strokeWidth={2.5} opacity={terrO} />) : null}
        {/* segments to each point's center */}
        {seg > 0 && drain < 1 ? X.map((x, i) => {
          const a = toS(PL, x), b = toS(PL, MB[own[i]]);
          const tip = lerp2(a, b, seg), tail = lerp2(a, b, drain);
          return <line key={'s' + i} x1={tail[0]} y1={tail[1]} x2={tip[0]} y2={tip[1]} stroke={C.gold} strokeWidth={1.6} opacity={0.45} />;
        }) : null}
        {X.map((x, i) => {
          const p = toS(PL, x);
          const ci = terrC ? nearest(terrC, x) : own[i];
          const c = mix(C.dim, GROUP[ci], colorO);
          return <circle key={i} cx={p[0]} cy={p[1]} r={6} fill={c} opacity={0.85} />;
        })}
        {ghostO > 0 ? X.map((x, i) => {
          const p = lerp2(toS(PL, x), toS(PL, MB[own[i]]), ghost);
          return <circle key={'g' + i} cx={p[0]} cy={p[1]} r={5} fill={C.text} opacity={0.5 * ghostO} />;
        }) : null}
        {ctr.map((m, i) => <Ctr key={i} p={toS(PL, m)} n={i + 1} r={24} s={1 + 0.15 * hop2} />)}
        {tagO > 0 ? <g opacity={tagO}>
          <circle cx={sp[0]} cy={sp[1]} r={13} fill="none" stroke={C.gold} strokeWidth={3} />
          <line x1={sp[0] + 13} y1={sp[1]} x2={862} y2={sp[1]} stroke={C.gold} strokeWidth={2} />
        </g> : null}
      </Svg>
      {/* the tag on one sample point */}
      {tagO > 0 ? (
        <div style={{position: 'absolute', left: 862, top: sp[1] - 66, width: 180, opacity: tagO, borderRadius: 12, background: C.panel2, border: `2px solid ${C.gold}`, padding: '6px 14px', boxSizing: 'border-box'}}>
          {[0, 1, 2].map(i => {
            const v = i === sOwn ? (S.on('13.2s') ? '1' : '') : (S.on('15.76s') ? '0' : '');
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', height: 40, gap: 12}}>
                <Jersey n={i + 1} size={30} />
                <Mx parts="b" s={30} c={C.dim} />
                <span style={{fontFamily: MF, fontSize: 32, fontWeight: 800, color: i === sOwn ? C.green : C.red, marginLeft: 'auto'}}>{v}</span>
              </div>
            );
          })}
        </div>
      ) : null}
      {/* the formula and the error column */}
      <Eq x={1130} y={260} at="9.76s" parts={E_FORM(S.lin('11.28s', 10))} s={44} o={S.on('s1') ? 1 - 0.55 * S.lin('s1', 10) : 1} />
      {S.on('9.76s') ? (
        <div style={{position: 'absolute', left: 1150, top: 380, width: 600, height: 560, opacity: 1 - S.lin('22.64s', 10)}}>
          <div style={{position: 'absolute', left: 0, bottom: 0, width: 90, height: 470 * col * (E_BATCH / 80), background: `linear-gradient(0deg, ${C.gold}, ${rgba(C.gold, 0.6)})`, borderRadius: '10px 10px 4px 4px'}} />
          <div style={{position: 'absolute', left: -10, bottom: -4, width: 110, height: 4, background: C.dim}} />
          <div style={{position: 'absolute', left: 120, bottom: 470 * col * (E_BATCH / 80) - 30, fontFamily: MF, fontSize: 48, fontWeight: 800, color: C.gold, opacity: col}}>E = {Math.round(E_BATCH * col)}</div>
          <div style={{position: 'absolute', left: 120, bottom: 0, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, width: 440}}>every squared distance, added up (computed)</div>
        </div>
      ) : null}
      <Cap x={1130} y={380} at="22.64s" out="s1" s={32} w={700} c={C.text}>each center's home territory</Cap>
      <Cap x={1130} y={430} at="25.2s" out="s1" s={30} w={500} c={C.dim} width={640}>every point belongs to the nearest</Cap>
      {/* batch k-means */}
      <Cap x={1130} y={380} at="s1" d={8} s={40} w={800} c={C.text}>batch k-means</Cap>
      <Cap x={1130} y={436} at="s1" d={14} s={28} w={500} c={C.dim}>all the data, from the shared start</Cap>
      {S.on('32.0s') ? (
        <div style={{position: 'absolute', left: 1130, top: 540, opacity: S.lin('32.0s', 10)}}>
          <Mx parts={[{t: 'assign', c: S.on('36.12s') && !S.on('37.0s') ? C.dim : C.text}, ' ⇄ ', {t: 'average', c: S.on('36.12s') && (!S.on('37.0s') || S.on('37.6s')) ? C.text : C.dim}]} s={44} />
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, marginTop: 14}}>round {rnd} (computed)</div>
        </div>
      ) : null}
      <Cap x={1130} y={700} at="38.56s" s={34} w={700} c={C.green}>nothing changes: done</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F04 Only the winner moves
const P4: Pl = {cx: 530, cy: 600, k: 150};
const B4: [number, number, number, number] = [-2.5, -2.3, 2.4, 2.3];

export const F04: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const glide = S.ease('23.12s', 70);
  const m3 = lerp2(SK_M[2], SK_NEW, glide);
  const xO = S.on('2.08s') ? S.lin('2.08s', 10) * (1 - S.lin('32.0s', 14)) : 0;
  const hb = S.lin('4.48s', 10);
  const segO = fade('19.2s');
  const rows = [0, 1, 2].map(i => ({d: SK_D[i].toFixed(2), b: i === 2 ? '1' : '0', win: i === 2}));
  const xs = toS(P4, SK_X);
  return (
    <>
      <H color={C.green}>Only the winner moves</H>
      <Svg>
        <Pitch pl={P4} box={B4} />
        {segO > 0 ? SK_M.map((m, i) => {
          const a = toS(P4, i === 2 ? SK_M[2] : m);
          return <line key={i} x1={a[0]} y1={a[1]} x2={xs[0]} y2={xs[1]} stroke={i === 2 ? C.green : C.dim} strokeWidth={i === 2 ? 3 : 2} strokeDasharray="8 8" opacity={segO * (i === 2 ? 0.9 : 0.6)} />;
        }) : null}
        {S.on('26.16s') ? (() => {
          const t = toS(P4, SK_NEW), a = toS(P4, SK_M[2]);
          const dx = xs[0] - a[0], dy = xs[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
          return <g opacity={S.lin('26.16s', 8)}>
            <line x1={t[0] - nx * 20} y1={t[1] - ny * 20} x2={t[0] + nx * 20} y2={t[1] + ny * 20} stroke={C.green} strokeWidth={5} />
            <text x={t[0] + 44} y={t[1] + 78} fill={C.green} fontFamily={MONO} fontWeight={700} fontSize={30}>η = 0.4 of the way</text>
          </g>;
        })() : null}
        <XPt p={xs} o={xO} label="x" ls={36} lx={20} ly={-18} />
        {SK_M.map((m, i) => <Ctr key={i} p={toS(P4, i === 2 ? m3 : m)} n={i + 1} r={26} ring={i === 2 && S.on('23.12s') ? C.green : undefined} />)}
      </Svg>
      <Illus x={130} y={905} />
      <Illus x={420} y={905} at="26.16s" t="for example" />
      <Eq x={1010} y={240} at="2.08s" parts={[{t: 'E^t = '}, <Fr key="f" n="1" d="2" c={mix(C.text, C.gold, hb)} />, ' Σ_i b_i ‖x − m_i‖²']} s={44} />
      <Cap x={1010} y={345} at="s1" s={28} w={600} c={C.dim}>one small step downhill gives</Cap>
      <RuleCard x={1010} y={390} at="11.28s" parts={['Δm_i = ', {t: 'η', c: S.on('28.32s') ? C.gold : C.text, w: S.on('28.32s') ? 800 : 600}, ' b_i (x − m_i)']} s={48} />
      <Cap x={1030} y={490} at="28.32s" s={28} w={700} c={C.gold}>η: the learning rate</Cap>
      {/* the heat's result sheet */}
      {S.on('19.2s') ? (
        <div style={{position: 'absolute', left: 1010 + (1 - S.sp('19.2s')) * 60, top: 560, width: 780, opacity: Math.min(1, S.sp('19.2s') * 1.5), borderRadius: 16, overflow: 'hidden', border: `2px solid ${rgba(C.slate, 0.6)}`, background: C.panel, fontFamily: FONT}}>
          <div style={{display: 'flex', height: 52, alignItems: 'center', padding: '0 22px', fontSize: 26, fontWeight: 700, color: C.dim, borderBottom: `2px solid ${C.line}`}}>
            <div style={{width: 130}}>center</div><div style={{width: 210}}>distance to x</div><div style={{width: 90}}><Mx parts="b" s={28} c={C.dim} /></div><div><Mx parts="Δm" s={28} c={C.dim} /></div>
          </div>
          {rows.map((r, i) => (
            <div key={i} style={{display: 'flex', height: 66, alignItems: 'center', padding: '0 22px', fontSize: 34, fontWeight: 700, color: C.text, borderTop: i ? `1px solid ${C.line}` : undefined, background: r.win && S.on('23.12s') ? rgba(C.green, 0.1) : undefined}}>
              <div style={{width: 130}}><Jersey n={i + 1} size={40} /></div>
              <div style={{width: 210, fontFamily: MF}}>{r.d}</div>
              <div style={{width: 90, fontFamily: MF, color: r.win ? C.green : C.dim, opacity: S.lin('19.2s', 8, 6 + i * 5)}}>{r.b}</div>
              <div style={{fontFamily: MF, color: r.win ? C.green : C.dim}}>
                {r.win ? (S.on('23.12s') ? <span style={{opacity: S.lin('23.12s', 10)}}><Mx parts="η (x − m_3)" s={34} c={C.green} /></span> : '') : (S.on('20.72s') ? <span style={{opacity: S.lin('20.72s', 10)}}>0</span> : '')}
              </div>
            </div>
          ))}
        </div>
      ) : null}
      <Cap x={1010} y={840} at="20.72s" s={28} w={600} c={C.dim} width={780}>b = 0: nothing happens to the losers</Cap>
      <Cap x={1010} y={890} at="32.0s" s={30} w={700} c={C.text} width={780}>x is forgotten; the winner stays where it stopped</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F05 Pause: one step
const P5: Pl = {cx: 380, cy: 840, k: 140};
export const F05: React.FC = () => {
  const S = useS();
  const m = toS(P5, [2, 2]), x = toS(P5, [4, 0]), n = toS(P5, [2.5, 1.5]);
  const slide = S.ease('24.43s', 20);
  const mp = lerp2(m, n, slide);
  const quart = S.on('21.39s');
  const cut = S.lin('21.39s', 12, 10);
  return (
    <>
      <H color={C.gold}>Pause: one step</H>
      <Svg>
        {[0, 1, 2, 3, 4].map(v => {
          const a = toS(P5, [v, 0]), b = toS(P5, [0, v]);
          return (
            <g key={v}>
              <line x1={a[0]} y1={P5.cy} x2={a[0]} y2={P5.cy - 4 * P5.k} stroke={rgba('#ffffff', v ? 0.08 : 0.3)} strokeWidth={2} />
              <line x1={P5.cx} y1={b[1]} x2={P5.cx + 4 * P5.k} y2={b[1]} stroke={rgba('#ffffff', v ? 0.08 : 0.3)} strokeWidth={2} />
              <text x={a[0]} y={P5.cy + 40} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26}>{v}</text>
              <text x={P5.cx - 22} y={b[1] + 9} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={26}>{v}</text>
            </g>
          );
        })}
        {S.on('17.11s') ? (
          <g opacity={1}>
            {/* the arrow m -> x, cut into quarters: the last three fade */}
            <line x1={m[0]} y1={m[1]} x2={lerp(m[0], x[0], 0.25)} y2={lerp(m[1], x[1], 0.25)} stroke={C.gold} strokeWidth={6} opacity={S.ease('17.11s', 16) > 0 ? 1 : 0} strokeDasharray={`${Math.hypot(x[0] - m[0], x[1] - m[1]) * 0.25 * clamp01(S.ease('17.11s', 16) * 4)} 2000`} />
            <line x1={lerp(m[0], x[0], 0.25)} y1={lerp(m[1], x[1], 0.25)} x2={x[0] - 18} y2={x[1] - 18} stroke={C.gold} strokeWidth={6} opacity={1 - 0.8 * cut} strokeDasharray={`${Math.hypot(x[0] - m[0], x[1] - m[1]) * clamp01(S.ease('17.11s', 16) * 4 / 3 - 1 / 3)} 2000`} />
            <polygon points={`${x[0] - 8},${x[1] - 8} ${x[0] - 30},${x[1] - 12} ${x[0] - 12},${x[1] - 30}`} fill={C.gold} opacity={S.lin('17.11s', 6, 12) * (1 - 0.8 * cut)} />
            {quart ? [0.25, 0.5, 0.75].map(q => {
              const p = lerp2(m, x, q);
              return <line key={q} x1={p[0] - 16} y1={p[1] + 16} x2={p[0] + 16} y2={p[1] - 16} stroke={C.text} strokeWidth={4} opacity={S.lin('21.39s', 8)} />;
            }) : null}
          </g>
        ) : null}
        {S.on('24.43s') ? <circle cx={m[0]} cy={m[1]} r={22} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" opacity={0.6} /> : null}
        <XPt p={x} o={S.lin('3.68s', 10)} r={16} />
        {S.on('1.28s') ? <Ctr p={mp} n="m" r={24} o={S.lin('1.28s', 10)} ring={slide > 0 ? C.green : undefined} /> : null}
        {S.on('24.43s') ? <circle cx={n[0]} cy={n[1]} r={6} fill={C.green} opacity={slide} /> : null}
      </Svg>
      <Cap x={m[0] - 40} y={m[1] - 78} at="1.28s" s={34} w={700} c={C.gold} mono right width={300}>m = (2, 2)</Cap>
      <Cap x={x[0] + 28} y={x[1] - 22} at="3.68s" s={34} w={700} c={C.text} mono>x = (4, 0)</Cap>
      {S.on('7.36s') ? <div style={{position: 'absolute', left: 1100, top: 300, opacity: S.lin('7.36s', 10)}}><Chip color={C.gold} size={40} mono>η = 0.25</Chip></div> : null}
      <Cap x={P5.cx + 2 * P5.k} y={936} at="8.4s" s={40} w={700} c={C.text} center width={900}>where does m go?</Cap>
      <Ring x={1760} y={160} />
      {/* the answer */}
      <Cap x={1100} y={420} at="14.27s" s={30} w={600} c={C.dim}>answer</Cap>
      <Cap x={1100} y={460} at="14.27s" s={64} w={800} c={C.green} mono>(2.5, 1.5)</Cap>
      <Cap x={1100} y={580} at="17.11s" s={38} w={600} c={C.gold} mono>x − m = (2, −2)</Cap>
      <Cap x={1100} y={650} at="21.39s" s={38} w={600} c={C.gold} mono>a quarter: (0.5, −0.5)</Cap>
      <Cap x={1100} y={720} at="24.43s" s={38} w={600} c={C.green} mono>m + (0.5, −0.5) = (2.5, 1.5)</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F06 Three passes
export const F06: React.FC = () => {
  const S = useS();
  const p = S.lin('7.28s', S.at('15.84s') - S.at('7.28s'));
  const pass = Math.min(3, 1 + Math.floor(p * 3 + 1e-9));
  const tr = TRAJ.map(ms => ms.map(m => toS(PL, m)));
  const paths = [0, 1, 2].map(i => tr.map(ms => ms[i]));
  // tremor: the last five computed positions, replayed
  const jit = S.on('28.64s') && !S.on('31.12s');
  const k = jit ? 71 + (Math.floor((S.f - S.at('28.64s')) / 5) % 5) : 75;
  const heads = [0, 1, 2].map(i => (jit || p >= 1) ? toS(PL, TRAJ[k][i]) : along(paths[i], p));
  return (
    <>
      <H color={C.gold}>Three passes</H>
      <Svg>
        <Pitch pl={PL} box={BOX} />
        {X.map((x, i) => { const q = toS(PL, x); return <circle key={i} cx={q[0]} cy={q[1]} r={5.5} fill={C.dim} opacity={0.4} />; })}
        {M0.map((m, i) => { const q = toS(PL, m); return <circle key={'o' + i} cx={q[0]} cy={q[1]} r={9} fill="none" stroke={C.gold} strokeWidth={2.5} opacity={0.6} />; })}
        {p > 0 ? paths.map((ps, i) => <path key={i} d={lineD(partial(ps, p))} fill="none" stroke={C.gold} strokeWidth={3} strokeLinejoin="round" opacity={0.75} />) : null}
        {S.on('16.88s') ? MB.map((m, i) => { const q = toS(PL, m); return <circle key={'b' + i} cx={q[0]} cy={q[1]} r={30 + 8 * (1 - S.ease('16.88s', 14))} fill="none" stroke={C.green} strokeWidth={4} opacity={S.lin('16.88s', 10)} />; }) : null}
        {heads.map((h, i) => <Ctr key={i} p={h} n={i + 1} r={22} />)}
      </Svg>
      {S.on('1.44s') ? (
        <div style={{position: 'absolute', left: 1130, top: 250, opacity: S.lin('1.44s', 10), fontFamily: FONT, color: C.text}}>
          <div style={{fontSize: 26, fontWeight: 700, color: C.dim, letterSpacing: 2}}>LAP COUNTER</div>
          <div style={{fontSize: 56, fontWeight: 800, marginTop: 4}}>pass <span style={{color: C.gold, fontFamily: MF}}>{pass}</span> of 3</div>
        </div>
      ) : null}
      {S.on('5.68s') ? <div style={{position: 'absolute', left: 1130, top: 360, opacity: S.lin('5.68s', 10), display: 'flex', gap: 18, alignItems: 'center'}}><Chip color={C.gold} size={34} mono>η = 0.1</Chip><span style={{fontFamily: FONT, fontSize: 28, color: C.dim, fontWeight: 600}}>one run, 450 updates</span></div> : null}
      <Cap x={1130} y={450} at="7.28s" s={30} w={600} c={C.gold}>gold trail: one center's path</Cap>
      {S.on('16.88s') ? (
        <div style={{position: 'absolute', left: 1130, top: 520, opacity: S.lin('16.88s', 10), display: 'flex', gap: 16, alignItems: 'center'}}>
          <svg width={50} height={50}><circle cx={25} cy={25} r={19} fill="none" stroke={C.green} strokeWidth={4} /></svg>
          <span style={{fontFamily: FONT, fontSize: 30, color: C.text, fontWeight: 600}}>batch k-means, same start</span>
        </div>
      ) : null}
      {S.on('24.32s') ? (
        <div style={{position: 'absolute', left: 1130, top: 620, opacity: S.lin('24.32s', 10)}}>
          <div style={{fontFamily: MF, fontSize: 48, fontWeight: 800, color: C.text}}>online <span style={{color: C.gold}}>{E_ONLINE}</span> · batch <span style={{color: C.green}}>{E_BATCH}</span></div>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, marginTop: 8}}>error: lower is better</div>
        </div>
      ) : null}
      <Cap x={1130} y={790} at="28.64s" s={30} w={600} c={C.text} width={640}>constant η: every new point still tugs</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F07 How big a step?
type HeatDef = {name: string; eta: string; path: V2[]; c: string; at: string; end: string};
const HEATS: HeatDef[] = [
  {name: 'heat 1', eta: 'η = 0.6', path: DATA.chaseBig, c: C.red, at: '9.84s', end: '14.6s'},
  {name: 'heat 2', eta: 'η = 0.005', path: DATA.chaseSmall, c: C.blue, at: '15.04s', end: '19.3s'},
  {name: 'heat 3', eta: 'η shrinking', path: DATA.chaseDecay, c: C.green, at: '24.24s', end: '26.8s'},
];
const HW = 540, HH = 520;
const HP: Pl = {cx: 30 + 3.0 * 100, cy: 80 + 2.45 * 100, k: 100};

const Heat: React.FC<{h: HeatDef; x: number; y: number; sc?: number; o?: number; drift?: number; gap?: number; etaChip?: React.ReactNode; idx: number}> = ({h, x, y, sc = 1, o = 1, drift = 0, gap = 0, etaChip, idx}) => {
  const S = useS();
  const prog = S.on(h.at) ? S.lin(h.at, S.at(h.end) - S.at(h.at)) : 0;
  const ps = h.path.map(p => toS(HP, p));
  const head = prog > 0 ? along(ps, prog) : ps[0];
  const dx = drift * HP.k;
  const mean = toS(HP, B_MEAN);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: HW, height: HH, opacity: o, transform: `scale(${sc})`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(h.c, 0.55)}`, borderTop: `6px solid ${h.c}`}} />
      <div style={{position: 'absolute', left: 24, top: 16, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>{h.name}</div>
      <div style={{position: 'absolute', right: 24, top: 14}}>{etaChip ?? <Chip color={h.c} size={28} mono>{h.eta}</Chip>}</div>
      <svg width={HW} height={HH} style={{position: 'absolute', left: 0, top: 0}}>
        {DATA.B.map((b: V2, i: number) => { const q = toS(HP, b); return <circle key={i} cx={q[0] + dx} cy={q[1]} r={4.5} fill={C.dim} opacity={0.7} />; })}
        {prog > 0 ? <path d={lineD(partial(ps, prog))} fill="none" stroke={h.c} strokeWidth={3} strokeLinejoin="round" opacity={0.85} /> : null}
        {idx === 1 && S.on('19.6s') ? (() => {
          const a = ps[0], e = ps[ps.length - 1];
          const ux = mean[0] - a[0], uy = mean[1] - a[1], L = Math.hypot(ux, uy), nx = uy / L * 26, ny = -ux / L * 26;
          const o2 = S.lin('19.6s', 10);
          const cut = lerp2(a, mean, SMALL_SHARE / 100);
          return <g opacity={o2}>
            <line x1={a[0] - nx} y1={a[1] - ny} x2={mean[0] - nx} y2={mean[1] - ny} stroke={C.dim} strokeWidth={3} strokeDasharray="6 6" />
            <line x1={a[0] - nx} y1={a[1] - ny} x2={cut[0] - nx} y2={cut[1] - ny} stroke={C.blue} strokeWidth={6} />
            <line x1={cut[0] - nx * 1.5} y1={cut[1] - ny * 1.5} x2={cut[0] - nx * 0.5} y2={cut[1] - ny * 0.5} stroke={C.blue} strokeWidth={4} />
            <text x={30} y={HH - 30} fill={C.blue} fontFamily={MONO} fontWeight={700} fontSize={28}>bracket: {SMALL_SHARE} % of the way</text>
            <circle cx={mean[0]} cy={mean[1]} r={6} fill={C.dim} />
            <text x={mean[0] + 12} y={mean[1] + 36} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={24}>group mean</text>
          </g>;
        })() : null}
        {gap > 0 ? <line x1={head[0]} y1={head[1]} x2={mean[0] + dx} y2={mean[1]} stroke={C.red} strokeWidth={4} strokeDasharray="10 8" opacity={gap} /> : null}
        <Ctr p={head} r={16} />
      </svg>
    </div>
  );
};

export const F07: React.FC = () => {
  const S = useS();
  const set = S.ease('3.76s', 18);
  const big = S.ease('s1', 26);
  const cool = S.lin('30.56s', 90);
  const fxOn = S.on('30.56s') && !S.on('39.6s', 14);
  const drift = 1.3 * S.ease('35.68s', 80);
  const gap = S.lin('36.72s', 10);
  const leave = S.lin('39.6s', 14);
  const pos3: [number, number] = [lerp(1260, 300, big), lerp(250, 240, big)];
  const sc3 = lerp(1, 1.3, big);
  const chip = S.on('30.56s') ? <Chip color={mix(C.green, C.blue, cool)} size={28} mono>η ≈ 0</Chip> : undefined;
  const heat3 = (x: number, y: number) => <Heat h={HEATS[2]} idx={2} x={x} y={y} sc={sc3} drift={drift} gap={gap} etaChip={chip} />;
  const W3 = Math.round(HW * 1.3), H3 = Math.round(HH * 1.3);
  return (
    <>
      <H color={C.gold}>How big a step?</H>
      {set > 0 ? [0, 1].map(i => <Heat key={i} h={HEATS[i]} idx={i} x={120 + 570 * i} y={250 + (1 - set) * 30} o={set * (1 - big)} />) : null}
      {set > 0 ? (fxOn ? (
        <Fx x={300} y={240} w={W3} h={H3} effects={[colorCorrection({temperature: -0.85 * cool, saturation: lerp(1, 0.25, cool), exposure: -0.25 * cool, contrast: lerp(1, 0.9, cool)})]}>
          {heat3(0, 0)}
        </Fx>
      ) : (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: set * (S.on('39.6s') ? lerp(1, 0.4, leave) : 1), filter: S.on('39.6s', 14) ? 'saturate(0.3) brightness(0.85)' : undefined}}>{heat3(pos3[0], pos3[1] + (1 - set) * 30)}</div>
      )) : null}
      <Cap x={960} y={800} at="3.76s" out="s1" s={30} w={600} c={C.dim} center width={1400}>one center, one group of 120 points, same start; computed</Cap>
      <Cap x={1080} y={300} at="30.56s" s={34} w={700} c={C.blue} width={680}>η has cooled to almost nothing</Cap>
      <Cap x={1080} y={400} at="35.68s" s={30} w={600} c={C.text} width={680}>the source drifts</Cap>
      <Cap x={1080} y={450} at="36.72s" s={30} w={700} c={C.red} width={680}>the center is stuck</Cap>
      {S.on('35.68s') ? <Illus x={320} y={860} t="illustration: the drift" /> : null}
      {/* the dilemma banner */}
      {S.on('39.6s') ? (
        <div style={{position: 'absolute', left: 1080, top: 560, width: 720, height: 150, opacity: S.lin('39.6s', 10), display: 'flex', alignItems: 'stretch', borderRadius: 20, overflow: 'hidden', border: `3px solid ${C.slate}`}}>
          {[['stable', '40.64s', C.blue, 'unable to adapt'], ['adaptable', '43.12s', C.gold, 'never quite settled']].map(([t, k, c, sub], i) => (
            <div key={i} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: S.on(k) ? rgba(c, 0.18 * S.lin(k, 8) + 0.02) : rgba('#ffffff', 0.02), borderLeft: i ? `3px solid ${C.slate}` : undefined}}>
              <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: S.on(k) ? c : C.dim}}>{t}</div>
              <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: S.on(k) ? C.text : 'transparent', marginTop: 6}}>{sub}</div>
            </div>
          ))}
          <div style={{position: 'absolute', left: 330, top: 44, width: 60, textAlign: 'center', fontFamily: MF, fontSize: 44, fontWeight: 800, color: C.text, background: C.bg, borderRadius: 30}}>⇄</div>
        </div>
      ) : null}
      <Cap x={1080} y={730} at="39.6s" s={30} w={600} c={C.dim} width={720}>the stability–plasticity dilemma</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F08 As a network
const UX = [270, 530, 790], UY = 520, UR = 46;
const IX = [170, 330, 490, 810], IY = 900;
const ILAB = ['x_1', 'x_2', 'x_3', 'x_d'];

export const F08: React.FC = () => {
  const S = useS();
  // after s1 the network stays, dimmed, while the voice says 'Two caveats', and leaves on 'The' (28.4 s)
  const netO = S.on('s1') ? lerp(1, 0.3, S.lin('s1', 12)) * (1 - S.lin('28.4s', 12)) : 1;
  const labO = 1 - S.lin('s1', 12);
  const wires = S.ease('1.68s', 18);
  const gold = S.lin('7.52s', 12);
  // the knockout rounds: three rounds, about half a second each
  const rk = ['18.72s', '19.32s', '19.92s'];
  const round = rk.filter(k => S.on(k)).length;
  const prevV = ROUNDS[Math.max(0, round - 1)], curV = ROUNDS[round];
  const tween = round > 0 ? S.ease(rk[round - 1], 10) : 1;
  const vals = curV.map((v, i) => lerp(prevV[i], v, tween));
  const barO = S.lin('10.64s', 10);
  const out = (i: number) => {
    // knocked out in round r
    const r = ROUNDS.findIndex(a => a[i] === 0);
    return r > 0 && round >= r;
  };
  // second part: the two centers
  const pl: Pl = {cx: 330, cy: 790, k: 270};
  const L = S.ease('32.88s', 20);
  const m1 = lerp2(TWO.m1, TWO.u1, L), m2 = lerp2(TWO.m2, TWO.u2, L);
  const planeO = S.on('s1') ? S.lin('28.6s', 12) * (1 - S.lin('34.16s', 12)) : 0;
  const cloudO = S.on('34.16s') ? S.lin('34.16s', 14, 6) : 0;
  const norm = S.ease('40.8s', 30);
  return (
    <>
      <H color={C.green}>As a network</H>
      {netO > 0 ? (
        <>
          <Svg style={{opacity: netO}}>
            {wires > 0 ? IX.map((ix, a) => UX.map((ux, b) => {
              const g = b === 0 ? gold : 0;
              return <line key={`${a}${b}`} x1={ix} y1={IY - 34} x2={lerp(ix, ux, wires)} y2={lerp(IY - 34, UY + UR, wires)} stroke={mix(C.slate, C.gold, g)} strokeWidth={2.5 + 2 * g} opacity={0.45 + 0.5 * g} />;
            })) : null}
            {/* self-excitation and inhibition */}
            {S.on('15.2s') ? UX.map((ux, i) => <path key={'e' + i} d={`M${ux - UR + 6},${UY - 18} C${ux - UR - 60},${UY - 70} ${ux - UR - 60},${UY + 40} ${ux - UR + 2},${UY + 16}`} fill="none" stroke={C.green} strokeWidth={4} opacity={S.lin('15.2s', 10) * (out(i) ? 0.3 : 1)} />) : null}
            {S.on('16.4s') ? (
              <g opacity={S.lin('16.4s', 10)}>
                {[[0, 1], [1, 2]].map(([a, b]) => <g key={`${a}${b}`}>
                  <line x1={UX[a] + UR + 8} y1={UY - 8} x2={UX[b] - UR - 8 - 40} y2={UY - 8} stroke={C.red} strokeWidth={4} />
                  <circle cx={UX[a] + UR + 8} cy={UY - 8} r={7} fill={C.red} /><circle cx={UX[b] - UR - 48} cy={UY - 8} r={7} fill={C.red} />
                </g>)}
                <path d={`M${UX[0] + 20},${UY + UR} Q${UX[1]},${UY + 150} ${UX[2] - 20},${UY + UR}`} fill="none" stroke={C.red} strokeWidth={4} />
                <circle cx={UX[0] + 20} cy={UY + UR} r={7} fill={C.red} /><circle cx={UX[2] - 20} cy={UY + UR} r={7} fill={C.red} />
              </g>
            ) : null}
            {S.on('1.68s') ? UX.map((ux, i) => <g key={'u' + i} opacity={S.lin('1.68s', 10) * (out(i) ? 0.35 : 1)}>
              <circle cx={ux} cy={UY} r={UR} fill={C.panel2} stroke={round >= 3 && i === 1 ? C.green : C.slate} strokeWidth={round >= 3 && i === 1 ? 6 : 3} />
              <text x={ux} y={UY + 12} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={32}>{i + 1}</text>
            </g>) : null}
            {barO > 0 ? UX.map((ux, i) => {
              const h = 200 * vals[i];
              return <g key={'b' + i} opacity={barO * (out(i) ? 0.4 : 1)}>
                <rect x={ux - 22} y={UY - UR - 14 - h} width={44} height={h} rx={6} fill={i === 1 && round >= 3 ? C.green : C.gold} />
                <text x={ux + 30} y={UY - UR - 18 - h + 8} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>{vals[i].toFixed(2)}</text>
              </g>;
            }) : null}
          </Svg>
          {S.on('1.68s') ? ILAB.map((l, a) => (
            <div key={l} style={{position: 'absolute', left: IX[a] - 36, top: IY - 34, width: 72, height: 68, borderRadius: 14, background: C.panel2, border: `2.5px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('1.68s', 10) * netO}}>
              <Mx parts={l} s={34} />
            </div>
          )) : null}
          {S.on('1.68s') ? <Tx x={650} y={IY - 26} s={40} c={C.dim} o={netO * S.lin('1.68s', 10)}>…</Tx> : null}
          {S.on('1.68s') ? <Tx x={IX[3] + 50} y={IY - 16} s={26} c={C.dim} w={600} o={netO * S.lin('1.68s', 10)}>inputs</Tx> : null}
          {S.on('7.52s') ? <div style={{position: 'absolute', left: 40, top: 660, opacity: gold * labO, padding: '2px 12px', borderRadius: 10, background: C.bg, border: `2px solid ${C.gold}`}}><Mx parts={[{t: 'm_1', c: C.gold, w: 800}]} s={36} c={C.gold} /></div> : null}
          <Cap x={40} y={960} at="7.52s" out="s1" s={26} w={600} c={C.gold}>the weights into a unit are its center</Cap>
          {S.on('10.64s') ? <div style={{position: 'absolute', left: 900, top: 260, opacity: barO * labO}}><Mx parts={['bars: ', {t: 'm_i^Tx', c: C.gold}]} s={30} c={C.dim} /></div> : null}
          {S.on('10.64s') ? <div style={{opacity: labO}}><Illus x={900} y={310} /></div> : null}
          {/* the knockout bracket */}
          {S.on('18.72s') ? (
            <div style={{position: 'absolute', left: 1060, top: 390, width: 760, opacity: labO * S.lin('18.72s', 8), fontFamily: FONT}}>
              <div style={{display: 'flex', fontSize: 26, fontWeight: 700, color: C.dim, marginBottom: 10}}>
                <div style={{width: 130}}>unit</div>{['start', 'round 1', 'round 2', 'round 3'].map(t => <div key={t} style={{width: 155}}>{t}</div>)}
              </div>
              {[0, 1, 2].map(i => (
                <div key={i} style={{display: 'flex', alignItems: 'center', height: 64, borderTop: `1px solid ${C.line}`, opacity: out(i) ? 0.45 : 1}}>
                  <div style={{width: 130}}><Jersey n={i + 1} size={40} c={i === 1 && round >= 3 ? C.green : C.slate} /></div>
                  {[0, 1, 2, 3].map(r => (
                    <div key={r} style={{width: 155, fontFamily: MF, fontSize: 32, fontWeight: 700, color: r <= round ? (ROUNDS[r][i] === 0 ? C.red : r === 3 ? C.green : C.text) : 'transparent', textDecoration: ROUNDS[r][i] === 0 && r <= round ? 'line-through' : undefined}}>{ROUNDS[r][i].toFixed(2)}</div>
                  ))}
                </div>
              ))}
              <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 18, width: 720, lineHeight: 1.3}}>illustration: each round, own activity × 1.2, minus 0.4 × each other's</div>
            </div>
          ) : null}
          <Cap x={1060} y={800} at="22.16s" out="s1" s={36} w={800} c={C.text}>lateral inhibition</Cap>
          <Cap x={1060} y={852} at="24.72s" out="s1" s={36} w={800} c={C.green}>⇒ winner take all</Cap>
        </>
      ) : null}
      {/* caveat 1: equal lengths */}
      <Cap x={1060} y={430} at="s1" d={6} out="28.6s" s={48} w={800} c={C.gold}>two caveats</Cap>
      <Cap x={120} y={250} at="28.6s" out="34.16s" s={34} w={700} c={C.gold}>caveat 1: centers of different length</Cap>
      {planeO > 0 ? (
        <>
          <Svg style={{opacity: planeO}}>
            <line x1={pl.cx - 60} y1={pl.cy} x2={pl.cx + 2.4 * pl.k} y2={pl.cy} stroke={C.line} strokeWidth={3} />
            <line x1={pl.cx} y1={pl.cy + 60} x2={pl.cx} y2={pl.cy - 1.3 * pl.k} stroke={C.line} strokeWidth={3} />
            {(() => {
              const o = toS(pl, [0, 0]), xs = toS(pl, TWO.x), a = toS(pl, m1), b = toS(pl, m2);
              const pick2 = L < 0.5;
              return <g>
                <Arrow x1={o[0]} y1={o[1]} x2={xs[0]} y2={xs[1]} color={C.text} w={4} at={0} />
                <Arrow x1={o[0]} y1={o[1]} x2={a[0]} y2={a[1]} color={!pick2 ? C.green : C.gold} w={4} at={0} />
                <Arrow x1={o[0]} y1={o[1]} x2={b[0]} y2={b[1]} color={pick2 ? C.red : C.gold} w={4} at={0} />
                <text x={xs[0] + 10} y={xs[1] + 44} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={30}>x</text>
                <text x={a[0] + 14} y={a[1] - 24} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30}>m₁</text>
                <text x={b[0] + 16} y={b[1] - 6} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30}>m₂</text>
              </g>;
            })()}
          </Svg>
          <div style={{position: 'absolute', left: 1000, top: 330, opacity: planeO, fontFamily: FONT}}>
            <Mx parts="‖m − x‖² = ‖m‖² − 2m^Tx + ‖x‖²" s={36} />
            <div style={{display: 'flex', marginTop: 30, fontSize: 28, fontWeight: 700, color: C.dim}}>
              <div style={{width: 120}} /><div style={{width: 220}}><Mx parts="m^Tx" s={30} c={C.dim} /></div><div style={{width: 220}}>distance</div>
            </div>
            {[0, 1].map(i => {
              const dv = i === 0 ? lerp(TWO.d1, TWO.n1, L) : lerp(TWO.d2, TWO.n2, L);
              const picked = (i === 1) === (L < 0.5);
              return (
                <div key={i} style={{display: 'flex', alignItems: 'center', height: 66, borderTop: `1px solid ${C.line}`, fontFamily: MF, fontSize: 36, fontWeight: 700, color: C.text}}>
                  <div style={{width: 120, color: C.gold}}><Mx parts={`m_${i + 1}`} s={36} c={C.gold} /></div>
                  <div style={{width: 220, color: picked ? (L < 0.5 ? C.red : C.green) : C.text}}>{dv.toFixed(L > 0.99 || L < 0.01 ? (L > 0.99 ? 2 : 1) : 2)}{picked ? ' ◀' : ''}</div>
                  <div style={{width: 220, color: C.dim}}>{i === 0 ? TWO.e1.toFixed(2) : TWO.e2.toFixed(2)}</div>
                </div>
              );
            })}
            <div style={{marginTop: 24, fontSize: 30, fontWeight: 600, color: L < 0.5 ? C.red : C.green, width: 760}}>{L < 0.5 ? 'the dot product picks m₂, the farther one' : 'same length: the pick flips to m₁, the nearest'}</div>
          </div>
          <Illus x={140} y={905} t="for example" />
        </>
      ) : null}
      {/* caveat 2: the stretched cloud */}
      {cloudO > 0 ? (() => {
        const cx = 620, cy = 620;
        const sx = lerp(3.2, 1, norm);
        return <>
          <Svg style={{opacity: cloudO}}>
            <line x1={cx - 470} y1={cy} x2={cx + 470} y2={cy} stroke={C.line} strokeWidth={3} />
            <line x1={cx} y1={cy + 300} x2={cx} y2={cy - 300} stroke={C.line} strokeWidth={3} />
            {Array.from({length: 120}, (_, i) => {
              const a = DATA.B[i] as V2;
              return <circle key={i} cx={cx + a[0] * 75 * sx} cy={cy - a[1] * 75} r={6} fill={C.blue} opacity={0.75} />;
            })}
            <text x={cx + 440} y={cy + 44} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={28}>{norm > 0.5 ? 'x₁ / s₁' : 'x₁'}</text>
            <text x={cx + 16} y={cy - 270} fill={C.dim} fontFamily={MONO} fontSize={28}>x₂</text>
          </Svg>
          <Illus x={160} y={905} />
          <Cap x={1160} y={300} at="34.16s" s={34} w={700} c={C.gold}>caveat 2: Euclidean distance</Cap>
          <Cap x={1160} y={360} at="37.44s" s={30} w={600} c={C.text} width={660}>assumes similar variances, not correlated</Cap>
          <Cap x={1160} y={470} at="40.8s" s={30} w={700} c={C.green} width={660}>otherwise: normalise first, or use a distance that accounts for it</Cap>
        </>;
      })() : null}
    </>
  );
};

// ---------------------------------------------------------------- F09 Fire together, wire together
export const F09: React.FC = () => {
  const S = useS();
  const flash = (k: string, d = 0) => S.on(k, d) ? Math.max(0, 1 - (S.f - S.at(k, d)) / 10) : 0;
  const pair = [0, 8, 16].map(d => flash('22.16s', d));
  const notches = [0, 8, 16].filter(d => S.on('22.16s', d)).length;
  const inF = Math.max(flash('12.88s'), ...pair), unF = Math.max(flash('15.28s'), ...pair);
  const box1 = S.on('s1'), box2 = S.on('30.48s');
  // the weight bar
  const brake = S.on('34.88s');
  const steps = brake ? Math.min(20, Math.floor((S.f - S.at('34.88s')) / 2.6) + 1) : S.on('28.24s') ? Math.min(9, Math.floor((S.f - S.at('28.24s')) / 8) + 1) : 0;
  const reset = S.on('30.48s') && !brake;
  const val = steps && !reset ? (brake ? BRAKE[steps - 1] : HEBB[steps - 1]) : 0;
  const BX = 1250, B0 = 900, BS = 480; // bar x, zero line, px per unit
  const shown = Math.min(val, 1.2);
  const wx0 = 330, wx1 = 790, wy = 690;
  return (
    <>
      <H color={C.green}>Fire together, wire together</H>
      <RuleCard x={230} y={250} at="3.04s" parts={[
        'Δm_{ij} = ', {t: 'η b_i x_j', box: box1 ? C.blue : undefined},
        {t: ' − ', o: S.lin('7.16s', 10)}, {t: 'η b_i m_{ij}', o: S.lin('7.16s', 10), box: box2 ? C.gold : undefined},
      ]} s={50} />
      <Cap x={300} y={390} at="16.72s" s={32} w={700} c={C.blue}>the first term: Hebbian learning</Cap>
      <Cap x={300} y={438} at="30.48s" s={32} w={700} c={C.gold}>the second term: the brake</Cap>
      {/* one input, one unit, one wire */}
      {S.on('s1') ? (
        <>
          <Svg style={{opacity: S.lin('s1', 12)}}>
            <line x1={wx0} y1={wy} x2={wx1} y2={wy} stroke={C.slate} strokeWidth={4 + 5 * notches} strokeLinecap="round" />
            {[0, 1].map(i => {
              const x = i ? wx1 : wx0, f = i ? unF : inF;
              return <g key={i}>
                {f > 0 ? <circle cx={x} cy={wy} r={58 + 30 * (1 - f)} fill={rgba(C.gold, 0.35 * f)} /> : null}
                <circle cx={x} cy={wy} r={54} fill={f > 0 ? mix(C.panel2, C.gold, f) : C.panel2} stroke={i ? C.green : C.blue} strokeWidth={4} />
              </g>;
            })}
          </Svg>
          <div style={{position: 'absolute', left: wx0 - 40, top: wy - 30, width: 80, textAlign: 'center', opacity: S.lin('s1', 12)}}><Mx parts="x_j" s={40} /></div>
          <div style={{position: 'absolute', left: wx1 - 40, top: wy - 30, width: 80, textAlign: 'center', opacity: S.lin('s1', 12)}}><Mx parts="b_i" s={40} /></div>
          <div style={{position: 'absolute', left: (wx0 + wx1) / 2 - 60, top: wy - 82 - 2.5 * notches, width: 120, textAlign: 'center', opacity: S.lin('s1', 12)}}><Mx parts="m_{ij}" s={38} c={C.slate} /></div>
          <Cap x={wx0} y={wy + 74} at="12.08s" s={28} w={600} c={C.blue} center width={300}>input activity</Cap>
          <Cap x={wx1} y={wy + 74} at="14.0s" s={28} w={600} c={C.green} center width={300}>unit activity</Cap>
          <Cap x={(wx0 + wx1) / 2} y={wy + 150} at="22.16s" s={30} w={700} c={C.gold} center width={600}>fire together, wire together</Cap>
        </>
      ) : null}
      {/* the weight bar */}
      {S.on('s2') ? (
        <>
          <Svg style={{opacity: S.lin('s2', 12)}}>
            <line x1={BX - 70} y1={B0} x2={BX + 70} y2={B0} stroke={C.dim} strokeWidth={4} />
            <line x1={BX - 50} y1={B0} x2={BX - 50} y2={B0 - BS} stroke={C.line} strokeWidth={3} />
            {[0, 0.4, 0.8].map(v => <g key={v}>
              <line x1={BX - 60} y1={B0 - v * BS} x2={BX - 50} y2={B0 - v * BS} stroke={C.dim} strokeWidth={3} />
              <text x={BX - 70} y={B0 - v * BS + 9} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={26}>{v.toFixed(1)}</text>
            </g>)}
            {val > 0 ? <rect x={BX - 30} y={B0 - Math.min(shown, 1.02) * BS} width={70} height={Math.min(shown, 1.02) * BS} rx={8} fill={brake ? C.green : C.blue} /> : null}
            {val > 1.0 && !brake && !reset ? <g>
              <polygon points={`${BX + 5},${B0 - 1.12 * BS} ${BX - 30},${B0 - 1.02 * BS} ${BX + 40},${B0 - 1.02 * BS}`} fill={C.red} />
              <text x={BX + 60} y={B0 - 1.05 * BS} fill={C.red} fontFamily={FONT} fontWeight={700} fontSize={28}>off the scale</text>
            </g> : null}
            {brake ? <g opacity={S.lin('34.88s', 10)}>
              <line x1={BX - 50} y1={B0 - 0.8 * BS} x2={BX + 90} y2={B0 - 0.8 * BS} stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" />
            </g> : null}
          </Svg>
          {brake ? <div style={{position: 'absolute', left: BX + 100, top: B0 - 0.8 * BS - 22, opacity: S.lin('34.88s', 10)}}><Mx parts={['settles at ', {t: 'x_j', c: C.gold}]} s={30} c={C.gold} /></div> : null}
          <div style={{position: 'absolute', left: BX + 110, top: 620, width: 470, opacity: S.lin('s2', 12)}}>
            <Mx parts={['x_j = 0.8, η = 0.2,']} s={32} c={C.text} />
            <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, marginTop: 6}}>the unit winning every time</div>
            <div style={{marginTop: 30, fontFamily: MF, fontSize: 32, fontWeight: 700, color: brake ? C.green : C.blue, opacity: steps && !reset ? 1 : 0}}>
              {(brake ? BRAKE : HEBB).slice(0, Math.min(steps, 3)).map(v => v.toFixed(2)).join(', ')}{steps > 3 ? ' …' : ''}
            </div>
            <div style={{marginTop: 8, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, opacity: steps && !reset ? 1 : 0}}>{brake ? 'with the brake' : 'without the brake'}</div>
          </div>
          <Illus x={BX + 110} y={575} t="for example" />
        </>
      ) : null}
    </>
  );
};
