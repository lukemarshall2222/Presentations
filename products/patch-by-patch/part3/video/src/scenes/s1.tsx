// Scenes for section 1: Competition
import React from 'react';
import {C, FONT, MONO, In, H, Svg, Ring, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Lbl, sb, sp, Frac, gc, gh, fh, wh, mh, Sh, St, mk, Axes, pathF, bell, U, WH, lerp, clamp01, DeskGlyph, ShareBar, Room, FG, fmt} from '../motifs';

const EQ = 36;
const fht = sb('f', 'h', 't'), sh2 = sb('s', 'h', '2');

// ---------------------------------------------------------------- S1-1 Blend or pick (case conference / referral draw)
export const F03: React.FC = () => {
  const S = useS();
  const g = [0.5, 0.3, 0.2];
  const LX = [250, 500, 750], RX = [1130, 1380, 1630];
  const slotW = g.map(v => 64 + v * 220);
  const fuse = S.ease('8.08s', 30);
  const draw = S.on('23.04s') ? S.ease('23.04s', 14) : 0;
  const alone = S.lin('26.24s', 12);
  const drop = S.ease('26.24s', 22, 6);
  const markX = 1100 + 0.62 * 700;
  return (
    <>
      <H color={C.slate}>Blend or pick</H>
      <Lbl at="6.24s" x={140} y={232} c={C.text} s={34} w={800}>cooperative</Lbl>
      {[0, 1, 2].map(i => (
        <In key={i} at="6.24s" d={i * 3} x={LX[i] - 105} y={290} w={210} h={130}>
          <Room x={0} y={0} w={210} h={130} c={U[i]} name={`unit ${i + 1}`}><span style={{color: U[i]}}>{sb('w', i + 1)}</span></Room>
        </In>
      ))}
      <Svg>
        {/* gate slots */}
        {S.on('8.08s') ? <g opacity={S.lin('8.08s', 8)}>
          {[0, 1, 2].map(i => <g key={i}>
            <rect x={LX[i] - slotW[i] / 2 - 40} y={502} width={40} height={14} rx={5} fill={C.gold} />
            <rect x={LX[i] + slotW[i] / 2} y={502} width={40} height={14} rx={5} fill={C.gold} />
            <text x={LX[i]} y={556} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={26} fontWeight={700}>{g[i].toFixed(1)}</text>
          </g>)}
        </g> : null}
        {/* answers sliding down through the slots into one card */}
        {S.on('8.08s') ? [0, 1, 2].map(i => {
          const t = fuse;
          const y = lerp(440, 660, t), x = lerp(LX[i], 500 - 110 + (g.slice(0, i).reduce((s, v) => s + v, 0) + g[i] / 2) * 220, clamp01((t - 0.45) / 0.55));
          const w = lerp(90, g[i] * 220, clamp01((t - 0.3) / 0.3));
          return t < 1 ? <rect key={i} x={x - w / 2} y={y - 18} width={w} height={36} rx={8} fill={rgba(U[i], 0.85)} /> : null;
        }) : null}
        {/* noise spray */}
        {S.on('11.76s') && !S.on('11.76s', 40) ? Array.from({length: 18}, (_, k) => {
          const t = S.lin('11.76s', 28), a = (k / 18) * Math.PI * 2, r = 30 + 90 * t;
          return <line key={k} x1={500 + Math.cos(a) * r} y1={782 + Math.sin(a) * r * 0.45} x2={500 + Math.cos(a) * (r + 12)} y2={782 + Math.sin(a) * (r + 12) * 0.45} stroke={WH} strokeWidth={3} opacity={1 - t} />;
        }) : null}
        {/* competitive: the draw */}
        {S.on('s1') ? <g opacity={S.lin('s1', 12)}>
          <DeskGlyph x={1004} y={512} k={0.9} />
          <ShareBar x={1100} y={520} w={700} vals={g} nums={g.map(v => v.toFixed(1))} />
        </g> : null}
        {S.on('23.04s') ? <g opacity={draw}>
          <polygon points={`${markX - 16},${lerp(430, 496, draw)} ${markX + 16},${lerp(430, 496, draw)} ${markX},${lerp(454, 520, draw)}`} fill={WH} />
          <line x1={markX} y1={520} x2={markX} y2={576} stroke={WH} strokeWidth={4} opacity={draw} />
        </g> : null}
        {S.on('26.24s', 6) ? <rect x={RX[1] - 45} y={lerp(440, 660, drop) - 18} width={90} height={36} rx={8} fill={rgba(U[1], 0.9)} /> : null}
      </Svg>
      <In at="8.08s" d={22} x={380} y={640} w={240} h={84}>
        <div style={{width: 240, height: 84, borderRadius: 14, border: `2.5px solid ${C.slate}`, background: C.panel2, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text, fontFamily: MONO, fontSize: 34, fontWeight: 700}}><span>{Sh} {wh} {gc(gh)}</span></div>
      </In>
      <Lbl at="11.76s" d={20} x={500} y={758} c={WH} s={40} w={800} mono center width={200}>r</Lbl>
      <Lbl at="11.76s" d={20} x={560} y={766} c={C.dim} s={28} w={600}>+ noise</Lbl>
      <Lbl at="16.24s" x={140} y={860} c={C.text} s={EQ} mono>minimise (r − {Sh} {wh} {gc(gh)})²</Lbl>
      <Illus x={140} y={950} t="for example" at="8.08s" />

      <Lbl at="s1" x={1000} y={232} c={C.text} s={34} w={800}>competitive</Lbl>
      {[0, 1, 2].map(i => (
        <In key={i} at="s1" d={i * 3} x={RX[i] - 105} y={290} w={210} h={130}>
          <Room x={0} y={0} w={210} h={130} c={U[i]} name={`unit ${i + 1}`} lit={i === 1 ? 1 : 1 - alone}><span style={{color: U[i]}}>{sb('w', i + 1)}</span></Room>
        </In>
      ))}
      <Lbl at="23.04s" d={8} x={markX + 30} y={590} c={WH} s={26} w={700}>one draw</Lbl>
      <Lbl at="26.24s" d={26} x={RX[1] + 60} y={636} c={WH} s={40} w={800} mono>= r</Lbl>
      <Lbl at="29.84s" x={1000} y={760} c={C.text} s={EQ} mono>p(r | x) = {Sh}</Lbl>
      <Lbl at="31.92s" x={1312} y={760} c={C.gold} s={EQ} mono>{gh}</Lbl>
      <Lbl at="33.44s" x={1376} y={760} c={C.text} s={EQ} mono>p(r | h, x)</Lbl>
      <Lbl at="36.60s" x={1000} y={850} c={C.dim} s={32} w={700}>maximise the log likelihood</Lbl>
      <Illus x={1000} y={950} t="for example" at="s1" />
    </>
  );
};

// ---------------------------------------------------------------- the two-unit example, shared by S1-2 / S1-3
const BP = mk(140, 320, 860, 480, [-1.5, 3.5], [0, 1.12]);
const AS = mk(1130, 320, 0, 480, [0, 1], [0, 3.6]);
const Bells: React.FC<{o?: number; m?: number[]; s?: number[]; amp?: number; rise?: number}> = ({o = 1, m = FG.m, s = [1, 1], amp = 1, rise = 1}) => (
  <g opacity={o}>
    {[0, 1].map(i => <path key={i} d={pathF(BP, v => amp * rise * bell(v, m[i], s[i]))} fill={rgba(U[i], 0.12)} stroke={U[i]} strokeWidth={5} />)}
  </g>
);
const AnswerScale: React.FC<{o?: number; lv?: number[]}> = ({o = 1, lv = FG.w}) => (
  <g opacity={o}>
    <line x1={AS.x} y1={AS.Y(0)} x2={AS.x} y2={AS.Y(3.6)} stroke={C.slate} strokeWidth={3} />
    {[0, 1, 2, 3].map(t => <g key={t}><line x1={AS.x - 7} y1={AS.Y(t)} x2={AS.x + 7} y2={AS.Y(t)} stroke={C.slate} strokeWidth={2.5} />
      {t === 0 ? <text x={AS.x - 16} y={AS.Y(t) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>{t}</text> : null}</g>)}
    <text x={AS.x} y={AS.y - 22} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>answer</text>
    {[0, 1].map(i => <line key={i} x1={AS.x - 4} y1={AS.Y(lv[i])} x2={AS.x + 64} y2={AS.Y(lv[i])} stroke={U[i]} strokeWidth={7} strokeLinecap="round" />)}
  </g>
);

// ---------------------------------------------------------------- S1-2 Two responsibilities (a result slip moves the divider)
export const F04: React.FC = () => {
  const S = useS();
  const flip = S.ease('35.44s', 30);
  const v0 = lerp(FG.g[0], FG.f[0], flip);
  const slip = S.ease('29.36s', 20);
  return (
    <>
      <H color={C.slate}>Two responsibilities</H>
      <Svg>
        <Axes P={BP} xt={[-1, 0, 1, 2, 3]} yAxis={false} o={S.lin('10.24s', 10)} />
        {S.on('10.24s') ? <Bells rise={S.ease('10.24s', 22)} /> : null}
        {S.on('12.88s') ? <AnswerScale o={S.lin('12.88s', 12)} /> : null}
        {S.on('15.36s') ? <line x1={BP.X(FG.x)} y1={BP.y + BP.h} x2={BP.X(FG.x)} y2={lerp(BP.y + BP.h, BP.y - 10, S.ease('15.36s', 14))} stroke={WH} strokeWidth={3} strokeDasharray="10 8" /> : null}
        {S.on('20.24s') ? <ShareBar x={1300} y={470} w={480} h={64} vals={[v0, 1 - v0]} fill={S.ease('20.24s', 20)} dashed={S.on('35.44s', 15)} /> : null}
        {S.on('41.68s') ? <ShareBar x={1300} y={lerp(470, 330, S.ease('41.68s', 18))} w={480} h={64} vals={FG.g} o={0.4 * S.lin('41.68s', 10)} /> : null}
        {S.on('29.36s', 14) ? <circle cx={AS.x} cy={AS.Y(FG.r)} r={11} fill={WH} stroke={C.bg} strokeWidth={3} opacity={S.lin('29.36s', 6, 14)} /> : null}
        {S.on('31.04s') ? <g opacity={S.lin('31.04s', 10)}>
          <line x1={AS.x - 36} y1={AS.Y(FG.w[0])} x2={AS.x - 36} y2={AS.Y(FG.r)} stroke={U[0]} strokeWidth={3} />
          <line x1={AS.x - 44} y1={AS.Y(FG.w[0])} x2={AS.x - 28} y2={AS.Y(FG.w[0])} stroke={U[0]} strokeWidth={3} />
          <line x1={AS.x - 44} y1={AS.Y(FG.r)} x2={AS.x - 28} y2={AS.Y(FG.r)} stroke={U[0]} strokeWidth={3} />
          <text x={AS.x - 52} y={AS.Y((FG.w[0] + FG.r) / 2) + 9} textAnchor="end" fill={U[0]} fontFamily={MONO} fontWeight={700} fontSize={26}>1.9</text>
          <line x1={AS.x - 36} y1={AS.Y(FG.w[1])} x2={AS.x - 36} y2={AS.Y(FG.r)} stroke={U[1]} strokeWidth={5} />
          <text x={AS.x - 52} y={AS.Y(FG.w[1]) + 4} textAnchor="end" fill={U[1]} fontFamily={MONO} fontWeight={700} fontSize={26}>0.1</text>
        </g> : null}
      </Svg>
      <Lbl at="12.88s" x={AS.x + 80} y={AS.Y(1) - 18} c={U[0]} s={26} w={700} mono>{sb('w', 1)} = 1</Lbl>
      <Lbl at="12.88s" x={AS.x + 80} y={AS.Y(3) - 18} c={U[1]} s={26} w={700} mono>{sb('w', 2)} = 3</Lbl>
      <Lbl at="10.24s" x={BP.X(0) - 70} y={BP.Y(1) - 50} c={U[0]} s={26} w={700}>unit 1</Lbl>
      <Lbl at="10.24s" x={BP.X(2) - 70} y={BP.Y(1) - 50} c={U[1]} s={26} w={700}>unit 2</Lbl>
      <Lbl at="15.36s" x={BP.X(FG.x) + 12} y={BP.y + BP.h - 60} c={WH} s={28} w={700} mono>x = 0.6</Lbl>
      <Lbl at="20.24s" x={1300} y={422} c={C.gold} s={28} w={700} out="35.44s">g: input only</Lbl>
      <Lbl at="35.44s" d={10} x={1300} y={422} c={C.gold} s={28} w={700}>{S.on('41.68s') ? 'posterior · ' : ''}f: input and target</Lbl>
      <Lbl at="41.68s" d={8} x={1300} y={282} c={C.dim} s={28} w={700}>prior · g</Lbl>
      {S.on('29.36s') ? (
        <div style={{position: 'absolute', left: lerp(1960, 1300, slip), top: 640, width: 480, height: 96, borderRadius: 14, background: C.panel2, border: `3px solid ${WH}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 26px', boxSizing: 'border-box'}}>
          <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>test result</span>
          <span style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: WH}}>r = 2.9</span>
        </div>
      ) : null}
      <Lbl at="45.44s" x={1300} y={750} c={WH} s={30} w={800}>evidence</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S1-3 Updates from f and g (two-tick gauges)
const BP5 = mk(140, 430, 920, 320, [-1.5, 3.5], [0, 1.12]);
const AS5 = mk(1150, 430, 0, 320, [0, 1], [0, 3.6]);
export const F05: React.FC = () => {
  const S = useS();
  const step = S.ease('6.35s', 24);
  const lv = [lerp(FG.w[0], FG.w[0] + 0.5 * FG.f[0] * (FG.r - FG.w[0]), step), lerp(FG.w[1], FG.w[1] + 0.5 * FG.f[1] * (FG.r - FG.w[1]), step)];
  const fill = S.ease('14.64s', 20);
  const s2o = 1 - S.lin('30.56s', 12);
  // s2: sharpen, apart, flatten (illustration)
  const sh = S.ease('30.56s', 26), ap = S.ease('35.52s', 26), fl = S.ease('41.52s', 14);
  const sd = lerp(lerp(1, 0.55, sh), 1.5, fl);
  const ms = [lerp(lerp(0, -0.5, ap), 0.35, fl), lerp(lerp(2, 2.5, ap), 1.65, fl)];
  const amp = lerp(1, 0.75, fl);
  const P = BP5, ax = P.y + P.h;
  const gauge = (i: number) => {
    const gx = P.X(FG.m[i]) - 130, gy0 = 250, gh_ = 140, Y = (v: number) => gy0 + gh_ * (1 - v);
    const g = FG.g[i], f = FG.f[i];
    const tipping = i === 1 ? S.lin('22.80s', 12) : S.lin('28.56s', 12);
    return (
      <g key={i} opacity={S.lin('s1', 12) * s2o * (1 - 0.7 * tipping)}>
        <line x1={gx} y1={Y(0)} x2={gx} y2={Y(1)} stroke={C.slate} strokeWidth={3} />
        <text x={gx - 12} y={Y(1) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>1</text>
        <text x={gx - 12} y={Y(0) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>0</text>
        {fill > 0 ? <rect x={gx - 9} y={Math.min(Y(g), lerp(Y(g), Y(f), fill))} width={18} height={Math.abs(Y(f) - Y(g)) * fill} fill={rgba(U[i], 0.75)} /> : null}
        <line x1={gx - 18} y1={Y(g)} x2={gx + 18} y2={Y(g)} stroke={U[i]} strokeWidth={6} />
        <rect x={gx - 16} y={Y(f) - 5} width={32} height={10} fill={C.bg} stroke={U[i]} strokeWidth={3} />
        <text x={gx + 28} y={Y(g) + 9} fill={U[i]} fontFamily={MONO} fontWeight={700} fontSize={24}>g {g.toFixed(2)}</text>
        <text x={gx + 28} y={Y(f) + 9} fill={U[i]} fontFamily={MONO} fontWeight={500} fontSize={24}>f {f.toFixed(2)}</text>
      </g>
    );
  };
  const arrow = (i: number, k: string) => {
    if (!S.on(k)) return null;
    const p = S.ease(k, 18), x0 = P.X(FG.m[i]), x1 = P.X(FG.m[i] + FG.dm[i] * p), y = ax + 74;
    return <g key={'a' + i} opacity={s2o}>
      <line x1={x0} y1={y} x2={x1 + 10} y2={y} stroke={U[i]} strokeWidth={7} strokeLinecap="round" />
      <polygon points={`${x1 - 6},${y} ${x1 + 16},${y - 12} ${x1 + 16},${y + 12}`} fill={U[i]} opacity={p} />
    </g>;
  };
  return (
    <>
      <H color={C.slate}>Updates from f and g</H>
      <Svg>
        <Axes P={P} xt={[-1, 0, 1, 2, 3]} yAxis={false} o={s2o} />
        {!S.on('30.56s', 12) ? null : <line x1={P.x} y1={ax} x2={P.x + P.w} y2={ax} stroke={C.slate} strokeWidth={3} />}
        <g>{[0, 1].map(i => <path key={i} d={pathF(P, v => amp * bell(v, ms[i], sd))} fill={rgba(U[i], 0.12)} stroke={U[i]} strokeWidth={5} />)}</g>
        <line x1={P.X(FG.x)} y1={ax} x2={P.X(FG.x)} y2={P.y - 10} stroke={WH} strokeWidth={3} strokeDasharray="10 8" opacity={s2o} />
        <g opacity={s2o}>
          <line x1={AS5.x} y1={AS5.Y(0)} x2={AS5.x} y2={AS5.Y(3.6)} stroke={C.slate} strokeWidth={3} />
          {[0, 1, 2].map(t => <text key={t} x={AS5.x - 14} y={AS5.Y(t) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>{t}</text>)}
          {[0, 1].map(i => <line key={i} x1={AS5.x - 4} y1={AS5.Y(lv[i])} x2={AS5.x + 64} y2={AS5.Y(lv[i])} stroke={U[i]} strokeWidth={7} strokeLinecap="round" />)}
          <circle cx={AS5.x} cy={AS5.Y(FG.r)} r={10} fill={WH} stroke={C.bg} strokeWidth={3} />
          <text x={AS5.x - 20} y={AS5.Y(FG.r) + 8} textAnchor="end" fill={WH} fontFamily={MONO} fontWeight={700} fontSize={24}>r</text>
        </g>
        {gauge(0)}{gauge(1)}
        {arrow(1, '22.80s')}{arrow(0, '28.56s')}
      </Svg>
      <Lbl at="6.35s" d={10} x={AS5.x + 76} y={AS5.Y(lv[0]) - 16} c={U[0]} s={24} w={700} mono out="30.56s">+0.26</Lbl>
      <Lbl at="6.35s" d={10} x={AS5.x + 76} y={AS5.Y(lv[1]) - 2} c={U[1]} s={24} w={700} mono out="30.56s">−0.04</Lbl>
      <Lbl at="5.52s" x={1320} y={250} c={C.text} s={EQ} mono>Δ{wh} = η (r − {wh}) {fh}</Lbl>
      <Lbl at="6.35s" d={6} x={1320} y={306} c={C.dim} s={24} w={600}>η = 0.5 (for example)</Lbl>
      <Lbl at="s1" x={1320} y={370} c={C.text} s={EQ} mono>Δ{mh} = η <Frac n={<>({fh} − {gh})(x − {mh})</>} d={sh2} /></Lbl>
      <Lbl at="22.80s" d={6} x={P.X(FG.m[1] + FG.dm[1]) - 10} y={ax + 96} c={U[1]} s={26} w={700} out="30.56s">toward x · −0.59η</Lbl>
      <Lbl at="28.56s" d={6} x={P.X(FG.m[0] + FG.dm[0]) - 60} y={ax + 132} c={U[0]} s={26} w={700} out="30.56s">away from x · −0.25η</Lbl>
      <Lbl at="22.80s" x={1320} y={530} c={C.text} s={30} w={600} width={480}>f &gt; g: <span style={{color: C.green}}>toward</span> the input</Lbl>
      <Lbl at="28.56s" x={1320} y={580} c={C.text} s={30} w={600} width={480}>f &lt; g: <span style={{color: C.rose}}>away</span> from it</Lbl>
      <Lbl at="30.56s" x={140} y={ax + 70} c={C.text} s={32} w={700} out="41.52s">competition: sharper, spread apart</Lbl>
      <Lbl at="41.52s" x={140} y={ax + 70} c={C.text} s={32} w={700}>cooperative: overlap, flatter spreads</Lbl>
      <Illus x={140} y={ax + 130} at="30.56s" />
    </>
  );
};

// ---------------------------------------------------------------- footprints (S1-4)
const Print: React.FC<{x: number; y: number; c: string; left?: boolean; o?: number}> = ({x, y, c, left = true, o = 1}) => {
  const s = left ? -1 : 1;
  return <g opacity={o} transform={`translate(${x},${y}) scale(${1.35 * s},1.35)`}>
    <ellipse cx={0} cy={0} rx={15} ry={9} fill={c} />
    <ellipse cx={-17} cy={0} rx={6} ry={6} fill={c} />
    {[-7, 0, 7].map((dy, k) => <circle key={k} cx={23} cy={dy} r={3.4} fill={c} />)}
  </g>;
};

// ---------------------------------------------------------------- S1-4 Pause: which way?
export const F06: React.FC = () => {
  const S = useS();
  const P = mk(170, 420, 940, 200, [-1.2, 3.0], [0, 1]);
  const ax = P.y + P.h;
  const ans = S.on('22.76s');
  const bright = S.lin('41.24s', 10);
  const card = ans ? C.green : C.gold;
  return (
    <>
      <H color={C.slate}>Pause: which way?</H>
      <Ring x={1760} y={160} />
      <Svg>
        <Axes P={P} xt={[-1, 0, 1, 2, 3]} yAxis={false} />
        {[0, 1].map(i => <g key={i}>
          <circle cx={P.X(FG.m[i])} cy={ax} r={16} fill={U[i]} stroke={C.bg} strokeWidth={3} />
          <text x={P.X(FG.m[i])} y={ax - 120} textAnchor="middle" fill={U[i]} fontFamily={FONT} fontWeight={700} fontSize={28}>unit {i + 1}</text>
          <line x1={P.X(FG.m[i])} y1={ax - 108} x2={P.X(FG.m[i])} y2={ax - 22} stroke={U[i]} strokeWidth={2} strokeDasharray="4 6" />
        </g>)}
        {S.on('7.36s') ? <g opacity={S.lin('7.36s', 10)}>
          <polygon points={`${P.X(0.6) - 16},${ax + 64} ${P.X(0.6)},${ax + 30} ${P.X(0.6) + 16},${ax + 64} ${P.X(0.6)},${ax + 52}`} fill={WH} />
          <text x={P.X(0.6)} y={ax + 100} textAnchor="middle" fill={WH} fontFamily={MONO} fontWeight={700} fontSize={26}>x = 0.6</text>
        </g> : null}
        {S.on('8.88s') ? <ShareBar x={250} y={760} w={600} h={56} vals={FG.g} o={S.lin('8.88s', 10)} /> : null}
        {S.on('12.64s') ? <ShareBar x={250} y={850} w={600} h={56} vals={FG.f} dashed o={S.lin('12.64s', 10)} /> : null}
        {/* footprints */}
        {[0, 1, 2].map(k => S.on('26.96s', k * 9) ? <Print key={'v' + k} x={P.X(2 - 0.27 * (k + 1))} y={ax - 34 + (k % 2 ? -14 : 0)} c={U[1]} o={S.lin('26.96s', 6, k * 9) * (0.6 + 0.4 * bright)} /> : null)}
        {[0, 1, 2].map(k => S.on('35.00s', k * 9) ? <Print key={'b' + k} x={P.X(0 - 0.27 * (k + 1))} y={ax - 34 + (k % 2 ? -14 : 0)} c={U[0]} o={S.lin('35.00s', 6, k * 9) * (0.6 + 0.4 * bright)} /> : null)}
      </Svg>
      <Lbl at="8.88s" x={170} y={768} c={C.gold} s={32} w={700} mono>g</Lbl>
      <Lbl at="12.64s" x={170} y={858} c={C.gold} s={32} w={700} mono>f</Lbl>
      <Lbl at="41.24s" x={P.X(1.6) - 60} y={ax - 110} c={U[1]} s={28} w={800}>toward</Lbl>
      <Lbl at="41.24s" x={P.X(-0.55) - 50} y={ax - 110} c={U[0]} s={28} w={800}>away</Lbl>
      <In at="16.24s" x={1200} y={400} w={620}>
        <div style={{borderRadius: 18, border: `3px solid ${card}`, background: rgba(card, 0.08), padding: '22px 28px', fontFamily: FONT, color: C.text}}>
          <div style={{fontSize: 34, fontWeight: 700, color: C.text}}>Which center moves toward x?</div>
          {ans ? <div style={{fontSize: 44, fontWeight: 800, color: C.green, marginTop: 14, opacity: S.lin('22.76s', 8)}}>the second</div> : null}
          {S.on('42.76s') ? <div style={{fontFamily: MONO, fontSize: 25, color: C.text, marginTop: 16, lineHeight: 1.5, opacity: S.lin('42.76s', 8)}}>
            <div><span style={{color: U[1]}}>unit 2:</span> f − g = +0.42</div>
            <div style={{paddingLeft: 30}}>x − m = −1.4 ⇒ left, toward</div>
            <div><span style={{color: U[0]}}>unit 1:</span> f − g = −0.42</div>
            <div style={{paddingLeft: 30}}>x − m = +0.6 ⇒ left, away</div>
          </div> : null}
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S1-5 Expectation, maximisation (a ward round)
const EMX = [-0.9, -0.55, -0.2, 0.1, 0.4, 0.75, 1.05, 1.35, 1.65, 1.95, 2.35, 2.8];
const EMR = [1.1, 0.75, 1.3, 0.85, 1.45, 1.0, 2.25, 2.6, 3.2, 2.8, 3.15, 2.9];
const W0 = [1.6, 2.4];
const EMF = EMX.map((x, t) => {
  const p = [0, 1].map(h => bell(x, FG.m[h], 1)), g = p.map(v => v / (p[0] + p[1]));
  const l = g.map((v, h) => v * Math.exp(-((EMR[t] - W0[h]) ** 2) / 2));
  return l.map(v => v / (l[0] + l[1]));
});
const W1 = [0, 1].map(h => EMF.reduce((s, f, t) => s + f[h] * EMR[t], 0) / EMF.reduce((s, f) => s + f[h], 0));
export const F07: React.FC = () => {
  const S = useS();
  const P = mk(140, 280, 800, 420, [-1.2, 3.2], [0, 3.8]);
  const eX = lerp(-1.2, 3.2, S.lin('6.56s', Math.round((8.88 - 6.56) * 30)));
  const mBack = S.ease('11.92s', 24);
  const curX = S.on('11.92s') ? lerp(3.2, -1.2, mBack) : eX;
  const glide = S.ease('14.56s', 30);
  const lv = [0, 1].map(h => lerp(W0[h], W1[h], glide));
  const mGrey = S.lin('37.56s', 12);
  const fold = S.ease('31.12s', 22);
  const steps = S.on('41.60s');
  return (
    <>
      <H color={C.slate}>Expectation, maximisation</H>
      <Svg>
        <Axes P={P} xl="x" yl="r" />
        {[0, 1].map(h => <line key={h} x1={P.x} y1={P.Y(lv[h])} x2={P.x + P.w} y2={P.Y(lv[h])} stroke={U[h]} strokeWidth={5} strokeDasharray={glide > 0 && glide < 1 ? '14 8' : undefined} />)}
        {[0, 1].map(h => <text key={'t' + h} x={P.x + P.w + 14} y={P.Y(lv[h]) + 9} fill={U[h]} fontFamily={MONO} fontWeight={700} fontSize={28}>w<tspan dy={9} fontSize={19}>{h + 1}</tspan></text>)}
        {EMX.map((x, t) => {
          const split = S.on('6.56s') && (curX >= x || S.on('11.92s'));
          const sp_ = split ? clamp01((S.on('11.92s') ? 1 : (eX - x) / 0.25)) : 0;
          return <g key={t}>
            {sp_ < 1 ? <circle cx={P.X(x)} cy={P.Y(EMR[t])} r={9} fill={C.slate} opacity={0.8 * (1 - sp_)} /> : null}
            {sp_ > 0 ? [0, 1].map(h => <circle key={h} cx={P.X(x) + (h ? 9 : -9) * sp_} cy={P.Y(EMR[t])} r={9} fill={U[h]} opacity={sp_ * (0.12 + 0.88 * EMF[t][h])} />) : null}
          </g>;
        })}
        {S.on('6.56s') ? <g opacity={S.lin('6.56s', 6) * (1 - 0.6 * mGrey)}>
          <line x1={P.X(curX)} y1={P.y - 10} x2={P.X(curX)} y2={P.y + P.h} stroke={mGrey > 0.5 ? C.slate : C.gold} strokeWidth={4} />
          <rect x={P.X(curX) - 24} y={P.y - 52} width={48} height={42} rx={8} fill={mGrey > 0.5 ? C.slate : C.gold} />
          <text x={P.X(curX)} y={P.y - 21} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={28}>{S.on('11.92s') ? 'M' : 'E'}</text>
        </g> : null}
        {/* M-step: one jump, later gradient steps */}
        {S.on('14.56s') ? <g opacity={S.lin('14.56s', 10)}>
          <path d="M160,820 Q340,1040 520,820" fill="none" stroke={C.slate} strokeWidth={3} />
          {!steps ? <path d="M190,860 Q300,760 340,926" fill="none" stroke={mGrey > 0.5 ? C.slate : C.text} strokeWidth={4} strokeDasharray="10 7" /> : null}
          {!steps ? <circle cx={340} cy={930} r={9} fill={C.text} /> : null}
          {steps ? [[188, 858, 228, 894], [234, 899, 268, 916], [274, 919, 304, 927], [310, 929, 332, 931]].map((a, k) => (
            <line key={k} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} stroke={C.text} strokeWidth={4} strokeLinecap="round" opacity={S.lin('41.60s', 6, k * 4)} />
          )) : null}
          {steps ? [[228, 894], [268, 916], [304, 927], [332, 931]].map((a, k) => <circle key={'c' + k} cx={a[0]} cy={a[1]} r={6} fill={C.text} opacity={S.lin('41.60s', 6, k * 4)} />) : null}
          <circle cx={190} cy={860} r={8} fill={C.text} />
        </g> : null}
        {/* the 2x2 grid that folds into one cell */}
        {S.on('28.88s') ? <g opacity={S.lin('28.88s', 10)}>
          {[0, 1].flatMap(r => [0, 1].map(c => {
            const dg = r === c;
            const o = dg ? 1 : 1 - fold;
            const x = 1650 + c * 60 * (1 - fold * (c ? 1 : 0)), y = 470 + r * 60 * (1 - fold * (r ? 1 : 0));
            return <rect key={r + '' + c} x={x} y={y} width={56} height={56} rx={6} fill={rgba(C.slate, dg ? 0.25 : 0.12)} stroke={C.slate} strokeWidth={2.5} opacity={o} />;
          }))}
          {fold > 0 ? <rect x={1650} y={470} width={116} height={116} rx={8} fill="none" stroke={C.slate} strokeWidth={2} strokeDasharray="6 6" opacity={0.6 * fold} /> : null}
        </g> : null}
      </Svg>
      <Illus x={P.x + 20} y={P.y + P.h + 50} at="6.56s" t="illustration: twelve instances" />
      <Lbl at="14.56s" x={560} y={850} c={mGrey > 0.5 ? C.dim : C.text} s={28} w={700} out="41.60s">M-step: one jump</Lbl>
      <Lbl at="41.60s" x={560} y={850} c={C.text} s={28} w={700}>no closed form: gradient steps</Lbl>
      <Lbl at="16.12s" x={1010} y={280} c={C.text} s={EQ} mono>{wh} = <Frac n={<>{St} {fht} {sp('r', 't')}</>} d={<>{St} {fht}</>} /></Lbl>
      <Lbl at="s1" x={1010} y={390} c={C.text} s={EQ} mono>{mh} = <Frac n={<>{St} {fht} {sp('x', 't')}</>} d={<>{St} {fht}</>} /></Lbl>
      <Lbl at="s1" d={12} x={1010} y={500} c={C.text} s={EQ - 2} mono>{sh2} = <Frac n={<>{St} {fht} ‖{sp('x', 't')} − {mh}‖²</>} d={<>d {St} {fht}</>} /></Lbl>
      <Lbl at="31.12s" d={10} x={1010} y={650} c={C.text} s={28} w={600}>{sh2}: average squared distance per dimension</Lbl>
      <Lbl at="36.00s" x={1010} y={694} c={C.dim} s={28} w={600}>not a full covariance matrix</Lbl>
      <In at="22.12s" x={1010} y={770} w={800}>
        <div style={{borderRadius: 14, border: `2.5px solid ${C.rose}`, background: rgba(C.rose, 0.07), padding: '14px 22px', fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, lineHeight: 1.3}}>
          closed forms hold when the inputs are modelled as a mixture too
        </div>
      </In>
    </>
  );
};
