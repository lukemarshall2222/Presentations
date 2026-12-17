// Scenes for section 4: Soft trees
import React from 'react';
import {skew} from '@remotion/effects/skew';
import {shatter} from '@remotion/effects/shatter';
import {brightness} from '@remotion/effects/brightness';
import {C, FONT, MONO, In, H, Svg, Ring, rgba, useS, Chip} from '../kit';
import {Illus, Fx} from '../fx';
import {Lbl, sb, sp, D, mk, Axes, pathXY, pathF, GRID, U, WH, lerp, clamp01, DeskGlyph, Room, Glyph} from '../motifs';

const EQ = 36;
const vT = <>v<sup style={{fontSize: '0.64em'}}>T</sup>x</>;

// ---------------------------------------------------------------- S4-1 Gates on gates (nested departments unfold into a tree)
type Rc = [number, number, number, number];
const lerpR = (a: Rc, b: Rc, t: number): Rc => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), lerp(a[3], b[3], t)];
export const F15: React.FC = () => {
  const S = useS();
  const inA = !S.on('8.16s');
  // stage A: a small plan, camera push into the middle room
  const push = S.ease('5.44s', 50) * (1 - S.ease('s1', 16));
  const k = 1 + 1.7 * push;
  const MR = [1110, 600];
  // stage B -> C
  const nestO = S.lin('8.16s', 14);
  const t = S.ease('19.76s', 60);
  const desksB: [number, number][] = [[930, 290], [620, 410], [1240, 410]];
  const desksC: [number, number][] = [[960, 300], [600, 520], [1320, 520]];
  const leafB: Rc[] = [[390, 520, 240, 330], [670, 520, 240, 330], [1010, 520, 240, 330], [1290, 520, 240, 330]];
  const leafC: Rc[] = [[360, 720, 120, 120], [720, 720, 120, 120], [1080, 720, 120, 120], [1440, 720, 120, 120]];
  const lit = (i: number) => (i === 0 ? S.lin('12.64s', 10) : S.lin('16.64s', 10));
  const leafLit = S.lin('18.88s', 10);
  return (
    <>
      {inA ? (
        <div style={{position: 'absolute', left: 0, top: 220, width: 1920, height: 800, overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, top: -220, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: `${MR[0]}px ${MR[1]}px`}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={300} y={300} width={1320} height={600} rx={18} fill="none" stroke={C.slate} strokeWidth={3} opacity={0.6} />
            <DeskGlyph x={430} y={570} k={1.3} />
            {[0, 1, 2].map(i => <path key={i} d={`M540,600 C700,600 760,${400 + i * 200} 900,${400 + i * 200}`} fill="none" stroke={C.gold} strokeWidth={2.5} strokeDasharray="8 8" opacity={0.7} />)}
          </svg>
          {[0, 1, 2].map(i => (
            <Room key={i} x={910} y={330 + i * 200} w={400} h={150} c={U[i]} name={`expert ${i + 1}`}>
              {i === 1 && S.on('5.44s') ? (
                <svg width={380} height={110} style={{opacity: S.lin('5.44s', 16)}}>
                  <g transform="translate(14,34) scale(0.6)"><DeskGlyph x={0} y={0} /></g>
                  <line x1={70} y1={52} x2={150} y2={30} stroke={C.gold} strokeWidth={1.5} strokeDasharray="4 4" />
                  <line x1={70} y1={52} x2={150} y2={82} stroke={C.gold} strokeWidth={1.5} strokeDasharray="4 4" />
                  <rect x={154} y={10} width={150} height={40} rx={6} fill={C.panel2} stroke={U[1]} strokeWidth={2} />
                  <rect x={154} y={62} width={150} height={40} rx={6} fill={C.panel2} stroke={U[1]} strokeWidth={2} />
                  <line x1={170} y1={40} x2={290} y2={20} stroke={U[1]} strokeWidth={3} /><line x1={170} y1={90} x2={290} y2={74} stroke={U[1]} strokeWidth={3} />
                </svg>
              ) : <span style={{opacity: i === 1 ? 1 - 0.75 * S.lin('3.12s', 10) : 1}}><Glyph kind="line" c={U[i]} w={120} /></span>}
            </Room>
          ))}
        </div></div>
      ) : null}
      <H color={C.slate}>Gates on gates</H>
      {!inA ? (
        <Svg style={{opacity: nestO}}>
          <g opacity={1 - t}>
            <rect x={330} y={260} width={1260} height={630} rx={18} fill="none" stroke={C.slate} strokeWidth={3} />
            <rect x={370} y={380} width={560} height={490} rx={14} fill={rgba(C.slate, 0.04)} stroke={C.slate} strokeWidth={2.5} />
            <rect x={990} y={380} width={560} height={490} rx={14} fill={rgba(C.slate, 0.04)} stroke={C.slate} strokeWidth={2.5} />
          </g>
          {/* edges of the tree */}
          {t > 0 ? [[0, 1], [0, 2]].map(([a, b], i) => <line key={'e' + i} x1={desksC[a][0]} y1={desksC[a][1]} x2={desksC[b][0]} y2={desksC[b][1]} stroke={C.slate} strokeWidth={4} opacity={t} />) : null}
          {t > 0 ? leafC.map((r, i) => { const p = desksC[1 + Math.floor(i / 2)]; return <line key={'l' + i} x1={p[0]} y1={p[1]} x2={r[0] + r[2] / 2} y2={r[1]} stroke={C.slate} strokeWidth={4} opacity={t} />; }) : null}
          {leafB.map((rb, i) => {
            const r = lerpR(rb, leafC[i], t);
            return <g key={i}>
              <rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx={12} fill={C.panel2} stroke={rgba(C.text, 0.35 + 0.55 * leafLit)} strokeWidth={3} />
              <line x1={r[0] + r[2] * 0.2} y1={r[1] + r[3] * 0.68} x2={r[0] + r[2] * 0.8} y2={r[1] + r[3] * 0.32} stroke={C.text} strokeWidth={4} opacity={0.5 + 0.5 * leafLit} />
            </g>;
          })}
          {desksB.map((db, i) => {
            const x = lerp(db[0], desksC[i][0], t), y = lerp(db[1], desksC[i][1], t);
            return <g key={'d' + i}>
              <g opacity={1 - t}><DeskGlyph x={x - 36} y={y - 28} lit={lit(i)} o={0.45 + 0.55 * lit(i)} /></g>
              {t > 0 ? <circle cx={x} cy={y} r={40} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={5} opacity={t} /> : null}
            </g>;
          })}
        </Svg>
      ) : null}
      <Lbl at="21.36s" x={1020} y={276} c={C.gold} s={30} w={700}>decision node</Lbl>
      <Lbl at="23.12s" x={1580} y={760} c={C.text} s={30} w={700}>leaf</Lbl>
      <Lbl at="31.52s" x={960} y={900} c={C.text} s={36} w={700} center width={1200}>soft splits: every branch, partly</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S4-2 The soft tree (skew: a cut leans into a hyperplane)
export const F16: React.FC = () => {
  const S = useS();
  const p1o = 1 - S.lin('s1', 12);
  const SP = mk(400, 300, 400, 190, [-6, 6], [0, 1]);
  const sig = (z: number) => 1 / (1 + Math.exp(-z));
  const SQ = {x: 920, y: 280, s: 360};
  const sk0 = S.at('9.80s'), sk1 = sk0 + 45;
  const skA = 30 * clamp01((S.f - sk0) / (sk1 - sk0));
  const skT = Math.sin(skA * Math.PI / 180) / Math.cos(skA * Math.PI / 180);
  const inSk = S.f >= sk0 && S.f < sk1;
  const band = S.ease('12.56s', 20);
  const cx = SQ.s / 2;
  // tree for s1 (example gate values)
  const g = 0.7, gL = 0.6, gR = 0.2, Wd = 110;
  const N = [[960, 300], [620, 520], [1300, 520]];
  const LF = [[420, 780], [800, 780], [1120, 780], [1500, 780]];
  const w1 = [g, 1 - g], w2 = [g * gL, g * (1 - gL), (1 - g) * gR, (1 - g) * (1 - gR)];
  const rib = (a: number[], b: number[], w: number, p: number, dx = 0) => {
    const d = `M${a[0] + dx},${a[1]} C${a[0] + dx},${(a[1] + b[1]) / 2} ${b[0]},${(a[1] + b[1]) / 2} ${b[0]},${b[1]}`;
    return <path d={d} fill="none" stroke={rgba(WH, 0.32)} strokeWidth={Math.max(1, w * Wd)} strokeDasharray="1200" strokeDashoffset={1200 * (1 - p)} />;
  };
  const r1 = S.ease('23.52s', 20), r2 = S.ease('23.52s', 20, 20);
  const leafLbl = [['g·', sb('g', 'L')], ['g·(1 − ', sb('g', 'L'), ')'], ['(1 − g)·', sb('g', 'R')], ['(1 − g)(1 − ', sb('g', 'R'), ')']];
  return (
    <>
      <H color={C.slate}>The soft tree</H>
      {p1o > 0 ? <div style={{position: 'absolute', inset: 0, opacity: p1o}}>
        <Svg>
          {S.on('0.64s') ? <g opacity={S.lin('0.64s', 10)}>
            <circle cx={250} cy={395} r={52} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={5} />
            <text x={250} y={408} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={38}>g</text>
          </g> : null}
          {S.on('4.84s') ? <g opacity={S.lin('4.84s', 10)}>
            <line x1={SP.x} y1={SP.y + SP.h} x2={SP.x + SP.w} y2={SP.y + SP.h} stroke={C.slate} strokeWidth={3} />
            <line x1={SP.X(0)} y1={SP.y + SP.h} x2={SP.X(0)} y2={SP.y - 10} stroke={C.slate} strokeWidth={2} />
            <path d={pathF(SP, sig)} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="900" strokeDashoffset={900 * (1 - S.ease('4.84s', 20))} />
            <text x={SP.X(0) - 12} y={SP.Y(1) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={24}>1</text>
            <text x={SP.X(0) - 12} y={SP.Y(0) - 6} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={24}>0</text>
          </g> : null}
          {S.on('8.32s') ? <g opacity={S.lin('8.32s', 10)}>
            {band > 0 ? (() => {
              const nx = 1, ny = skT, L = Math.hypot(nx, ny), w = 70;
              const c0 = [SQ.x + cx, SQ.y + cx];
              return <>
                <defs><linearGradient id="gband" gradientUnits="userSpaceOnUse" x1={c0[0] - (nx / L) * w} y1={c0[1] - (ny / L) * w} x2={c0[0] + (nx / L) * w} y2={c0[1] + (ny / L) * w}>
                  <stop offset="0" stopColor={C.gold} stopOpacity={0.55 * band} /><stop offset="1" stopColor={C.gold} stopOpacity={0} />
                </linearGradient><clipPath id="sqc"><rect x={SQ.x} y={SQ.y} width={SQ.s} height={SQ.s} /></clipPath></defs>
                <rect x={SQ.x} y={SQ.y} width={SQ.s} height={SQ.s} fill="url(#gband)" clipPath="url(#sqc)" />
              </>;
            })() : null}
            <rect x={SQ.x} y={SQ.y} width={SQ.s} height={SQ.s} fill="none" stroke={C.slate} strokeWidth={3} />
            {!inSk ? <line x1={SQ.x + cx + skT * cx} y1={SQ.y} x2={SQ.x + cx - skT * cx} y2={SQ.y + SQ.s} stroke={C.gold} strokeWidth={6} opacity={1 - 0.5 * band} /> : null}
          </g> : null}
        </Svg>
        {inSk ? (
          <Fx x={SQ.x} y={SQ.y} w={SQ.s} h={SQ.s} effects={[skew({x: Math.max(0, Math.min(60, skA)), y: 0, origin: [0.5, 0.5]})]}>
            <svg width={SQ.s} height={SQ.s} style={{position: 'absolute', left: 0, top: 0}}><line x1={cx} y1={-40} x2={cx} y2={SQ.s + 40} stroke={C.gold} strokeWidth={6} /></svg>
          </Fx>
        ) : null}
        <Lbl at="4.84s" x={SP.x + SP.w - 80} y={SP.y + SP.h + 14} c={C.dim} s={26} w={600} mono>{sp('m', 'T')}x</Lbl>
        <Lbl at="4.84s" x={SP.x} y={SP.y + SP.h + 56} c={C.text} s={28} w={600} mono>g = sigmoid({sp('m', 'T')}x)</Lbl>
        <Lbl at="8.32s" x={SQ.x} y={SQ.y + SQ.s + 16} c={C.dim} s={28} w={700} out="9.80s">cut on one input</Lbl>
        <Lbl at="9.80s" d={20} x={SQ.x} y={SQ.y + SQ.s + 16} c={C.text} s={28} w={700}>a hyperplane over all the inputs</Lbl>
        <Lbl at="12.56s" d={10} x={SQ.x + 10} y={SQ.y + 12} c={C.gold} s={26} w={700}>g ≈ 1</Lbl>
        <Lbl at="12.56s" d={10} x={SQ.x + SQ.s - 90} y={SQ.y + SQ.s - 46} c={C.dim} s={26} w={700}>g ≈ 0</Lbl>
        <Illus x={SQ.x + SQ.s + 24} y={SQ.y} at="8.32s" />
        <Lbl at="12.56s" x={SQ.x + SQ.s + 24} y={SQ.y + 60} c={C.text} s={28} w={600} width={480}>not left or right: a soft band</Lbl>
        <Lbl at="16.80s" x={200} y={700} c={C.text} s={EQ + 6} mono>y = g {sb('y', 'L')}</Lbl>
        <Lbl at="20.40s" x={478} y={700} c={C.text} s={EQ + 6} mono>+ (1 − g) {sb('y', 'R')}</Lbl>
      </div> : null}
      {S.on('s1') ? <>
        <Svg style={{opacity: S.lin('s1', 12)}}>
          {S.on('23.52s') ? <g>
            {rib(N[0], N[1], w1[0], r1, -Wd * (1 - w1[0]) / 2)}{rib(N[0], N[2], w1[1], r1, Wd * (1 - w1[1]) / 2)}
            {LF.map((l, i) => rib(N[1 + Math.floor(i / 2)], l, w2[i], r2, (i % 2 ? 1 : -1) * Wd * (w1[Math.floor(i / 2)] - w2[i]) / 2))}
          </g> : null}
          {N.map((n, i) => <circle key={i} cx={n[0]} cy={n[1]} r={42} fill={C.panel2} stroke={C.gold} strokeWidth={5} />)}
          {LF.map((l, i) => <rect key={i} x={l[0] - 60} y={l[1]} width={120} height={90} rx={12} fill={C.panel2} stroke={C.slate} strokeWidth={3} />)}
        </Svg>
        {N.map((n, i) => <Lbl key={i} at="s1" x={n[0] + 54} y={n[1] - 18} c={C.gold} s={28} w={700} mono>{[<>g = 0.7</>, <>{sb('g', 'L')} = 0.6</>, <>{sb('g', 'R')} = 0.2</>][i]}</Lbl>)}
        {LF.map((l, i) => <Lbl key={i} at="28.56s" d={i * 3} x={l[0]} y={l[1] + 104} c={C.text} s={26} w={600} mono center width={340}>{leafLbl[i]}<br />= {w2[i].toFixed(2)}</Lbl>)}
        {LF.map((l, i) => <Lbl key={'v' + i} at="32.12s" x={l[0]} y={l[1] + 26} c={C.text} s={28} w={700} mono center width={120}>{vT}</Lbl>)}
        <Lbl at="34.40s" x={1380} y={300} c={C.green} s={34} w={700}>a smooth blend of lines</Lbl>
        <Illus x={100} y={300} at="23.52s" t="for example" />
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-3 Pause: one soft node (head-to-tail arrows)
export const F17: React.FC = () => {
  const S = useS();
  const ans = S.on('15.15s', 3);
  const card = ans ? C.green : C.gold;
  const X = (v: number) => 420 + 260 * v, LY = 800;
  const a1 = S.ease('17.07s', 20), a2 = S.ease('20.27s', 16);
  const node = [700, 330], kids = [[450, 540], [950, 540]];
  return (
    <>
      <H color={C.slate}>Pause: one soft node</H>
      <Ring x={1760} y={160} />
      <Svg>
        {S.on('5.92s') ? <line x1={node[0]} y1={node[1]} x2={kids[0][0]} y2={kids[0][1]} stroke={C.slate} strokeWidth={4} opacity={S.lin('5.92s', 8)} /> : null}
        {S.on('8.16s') ? <line x1={node[0]} y1={node[1]} x2={kids[1][0]} y2={kids[1][1]} stroke={C.slate} strokeWidth={4} opacity={S.lin('8.16s', 8)} /> : null}
        {S.on('1.60s') ? <circle cx={node[0]} cy={node[1]} r={80} fill={C.panel2} stroke={C.gold} strokeWidth={5} opacity={S.lin('1.60s', 8)} /> : null}
        {kids.map((k, i) => S.on(i ? '8.16s' : '5.92s') ? <rect key={i} x={k[0] - 70} y={k[1] - 46} width={140} height={92} rx={14} fill={C.panel2} stroke={C.slate} strokeWidth={3} opacity={S.lin(i ? '8.16s' : '5.92s', 8)} /> : null)}
        {S.on('s1', 3) ? <g opacity={S.lin('s1', 8, 3)}>
          <line x1={X(-1)} y1={LY} x2={X(2)} y2={LY} stroke={C.slate} strokeWidth={3} />
          {[-1, 0, 1, 2].map(v => <g key={v}><line x1={X(v)} y1={LY - 9} x2={X(v)} y2={LY + 9} stroke={C.slate} strokeWidth={3} /><text x={X(v)} y={LY + 44} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26}>{v < 0 ? '−1' : v}</text></g>)}
        </g> : null}
        {a1 > 0 ? <g>
          <line x1={X(0)} y1={LY - 40} x2={X(1.6 * a1) - 14} y2={LY - 40} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
          <polygon points="0,0 -20,-11 -20,11" transform={`translate(${X(1.6 * a1)},${LY - 40})`} fill={C.text} />
        </g> : null}
        {a2 > 0 ? <g>
          <line x1={X(1.6)} y1={LY - 90} x2={X(1.6 - 0.2 * a2) + 14} y2={LY - 90} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
          <polygon points="0,0 -20,-11 -20,11" transform={`translate(${X(1.6 - 0.2 * a2)},${LY - 90}) rotate(180)`} fill={C.text} />
          <line x1={X(1.6)} y1={LY - 40} x2={X(1.6)} y2={LY - 90} stroke={C.dim} strokeWidth={2} strokeDasharray="4 5" />
        </g> : null}
        {S.on('23.79s') ? <g opacity={S.lin('23.79s', 8)}>
          <line x1={X(1.4)} y1={LY - 90} x2={X(1.4)} y2={LY} stroke={C.green} strokeWidth={2} strokeDasharray="4 5" />
          <circle cx={X(1.4)} cy={LY} r={14} fill={C.green} />
        </g> : null}
      </Svg>
      <Lbl at="3.60s" x={node[0]} y={node[1] - 22} c={C.gold} s={34} w={700} mono center width={200}>g = 0.8</Lbl>
      <Lbl at="5.92s" x={kids[0][0]} y={kids[0][1] - 24} c={C.text} s={40} w={700} mono center width={140}>2</Lbl>
      <Lbl at="8.16s" x={kids[1][0]} y={kids[1][1] - 24} c={C.text} s={40} w={700} mono center width={140}>−1</Lbl>
      <Lbl at="5.92s" x={kids[0][0]} y={kids[0][1] + 56} c={C.dim} s={26} w={600} center width={240}>left subtree</Lbl>
      <Lbl at="8.16s" x={kids[1][0]} y={kids[1][1] + 56} c={C.dim} s={26} w={600} center width={240}>right subtree</Lbl>
      <Lbl at="17.07s" x={X(0.8)} y={LY - 84} c={C.text} s={28} w={700} mono center width={300}>0.8 × 2</Lbl>
      <Lbl at="20.27s" x={X(1.5)} y={LY - 140} c={C.text} s={28} w={700} mono center width={300}>0.2 × (−1)</Lbl>
      <In at="9.52s" x={1180} y={400} w={640}>
        <div style={{borderRadius: 18, border: `3px solid ${card}`, background: rgba(card, 0.08), padding: '22px 28px', fontFamily: FONT, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>y = ?</div>
          {ans ? <div style={{fontFamily: MONO, fontSize: 56, fontWeight: 700, color: C.green, marginTop: 10, opacity: S.lin('15.15s', 8, 3)}}>1.4</div> : null}
          {S.on('23.79s') ? <div style={{fontFamily: MONO, fontSize: 27, color: C.text, marginTop: 14, lineHeight: 1.5, opacity: S.lin('23.79s', 8)}}>0.8 × 2 + 0.2 × (−1)<br />= 1.6 − 0.2 = 1.4</div> : null}
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S4-4 Training the tree (shatter: the smooth fit breaks when gates go hard)
export const F18: React.FC = () => {
  const S = useS();
  const T = D.tree;
  const P = mk(840, 280, 960, 560, [-3.1, 3.1], [-1.5, 1.5]);
  const FXB = {x: 800, y: 240, w: 1040, h: 640};
  const sh0 = S.at('28.64s'), sh1 = sh0 + 54;
  const inSh = S.f >= sh0 && S.f < sh1;
  const softGone = S.f >= sh1;
  // tree, small, upper left
  const N = [[420, 300], [250, 440], [590, 440]];
  const LF = [[160, 590], [340, 590], [500, 590], [680, 590]];
  const v1 = [0.7, 0.3], v2 = [0.42, 0.28, 0.06, 0.24];
  const m1 = S.ease('7.44s', 26), m2 = S.ease('9.28s', 26, 6);
  const jumpI = T.hard.findIndex((v: number, i: number) => i > 0 && Math.abs(v - T.hard[i - 1]) > 0.5);
  const hardA = pathXY(P, GRID.slice(0, jumpI), T.hard.slice(0, jumpI)), hardB = pathXY(P, GRID.slice(jumpI), T.hard.slice(jumpI));
  const softPath = (
    <svg width={FXB.w} height={FXB.h} viewBox={`${FXB.x} ${FXB.y} ${FXB.w} ${FXB.h}`} style={{position: 'absolute', left: 0, top: 0}}>
      <path d={pathXY(P, GRID, T.soft)} fill="none" stroke={C.green} strokeWidth={7} strokeDasharray="3000" strokeDashoffset={3000 * (1 - S.ease('16.16s', 30))} />
    </svg>
  );
  const tok = (x: number, y: number, v: number, o: number) => <g opacity={o}><circle cx={x} cy={y} r={10 + 18 * Math.sqrt(v)} fill={rgba(C.rose, 0.3)} stroke={C.rose} strokeWidth={3} /></g>;
  return (
    <>
      <H color={C.slate}>Training the tree</H>
      <Svg>
        {[[0, 1], [0, 2]].map(([a, b], i) => <line key={i} x1={N[a][0]} y1={N[a][1]} x2={N[b][0]} y2={N[b][1]} stroke={C.slate} strokeWidth={3} />)}
        {LF.map((l, i) => { const p = N[1 + Math.floor(i / 2)]; return <line key={'l' + i} x1={p[0]} y1={p[1]} x2={l[0]} y2={l[1]} stroke={C.slate} strokeWidth={3} />; })}
        {N.map((n, i) => <circle key={i} cx={n[0]} cy={n[1]} r={24} fill={C.panel2} stroke={C.gold} strokeWidth={4} />)}
        {LF.map((l, i) => <rect key={i} x={l[0] - 30} y={l[1] - 22} width={60} height={44} rx={8} fill={C.panel2} stroke={C.slate} strokeWidth={2.5} />)}
        {S.on('6.88s') && !S.on('7.44s', 26) ? tok(N[0][0], N[0][1], 1, S.lin('6.88s', 8)) : null}
        {S.on('7.44s') ? [1, 2].map(j => !S.on('9.28s', 6 + 26) ? <g key={j}>{tok(lerp(N[0][0], N[j][0], m1), lerp(N[0][1], N[j][1], m1), S.on('9.28s') ? v1[j - 1] : 1, 1)}</g> : null) : null}
        {S.on('9.28s', 6) ? LF.map((l, i) => { const p = N[1 + Math.floor(i / 2)]; return <g key={'t' + i}>{tok(lerp(p[0], l[0], m2), lerp(p[1], l[1], m2), v2[i], 1)}</g>; }) : null}
        {/* plot */}
        {S.on('14.80s') ? <g opacity={S.lin('14.80s', 12)}>
          <Axes P={P} xt={[-3, -2, -1, 0, 1, 2, 3]} yAxis={false} at0={-1.5} />
          {T.x.map((x: number, i: number) => <circle key={i} cx={P.X(x)} cy={P.Y(T.y[i])} r={5.5} fill={C.slate} opacity={0.8} />)}
        </g> : null}
        {[['20.56s', T.splits.mL], ['21.68s', T.splits.m], ['22.48s', T.splits.mR]].map(([k, v]: any) => S.on(k) ? <line key={k} x1={P.X(v)} y1={P.y} x2={P.X(v)} y2={P.y + P.h} stroke={C.gold} strokeWidth={3} strokeDasharray="10 9" opacity={0.8 * S.lin(k, 8)} /> : null)}
        {S.on('28.64s') ? <g opacity={S.lin('28.64s', 6)}>
          <path d={hardA} fill="none" stroke={C.rose} strokeWidth={6} />
          <path d={hardB} fill="none" stroke={C.rose} strokeWidth={6} />
        </g> : null}
        {S.on('33.52s') ? <g opacity={S.lin('33.52s', 8)} stroke={C.text} strokeWidth={3}>
          <line x1={P.X(-0.02) - 40} y1={P.Y(-0.595)} x2={P.X(-0.02) - 40} y2={P.Y(0.587)} />
          <line x1={P.X(-0.02) - 50} y1={P.Y(-0.595)} x2={P.X(-0.02) - 30} y2={P.Y(-0.595)} />
          <line x1={P.X(-0.02) - 50} y1={P.Y(0.587)} x2={P.X(-0.02) - 30} y2={P.Y(0.587)} />
        </g> : null}
      </Svg>
      {S.on('16.16s') && !softGone ? (
        <Fx x={FXB.x} y={FXB.y} w={FXB.w} h={FXB.h} effects={inSh ? [shatter({time: Math.max(0, (S.f - sh0) / 30), pattern: 'glass', repetitions: 24, origin: [0.5, 0.5], center: [(P.X(0) - FXB.x) / FXB.w, (P.Y(0) - FXB.y) / FXB.h], radius: 0.6, strength: 3, gravity: 6, seed: 7})] : []}>{softPath}</Fx>
      ) : null}
      {[0, 1, 2].map(j => {
        const lab = ['e', '0.7e', '0.3e'][j];
        const show = j === 0 ? S.on('6.88s') && !S.on('7.44s') : S.on('9.28s') && !S.on('9.28s', 32);
        return show ? <Lbl key={j} at={j ? '9.28s' : '6.88s'} x={N[j][0] + (j === 2 ? 30 : j === 1 ? -110 : 30)} y={N[j][1] - 52} c={C.rose} s={26} w={700} mono>{lab}</Lbl> : null;
      })}
      {LF.map((l, i) => <Lbl key={'v' + i} at="9.28s" d={32} x={l[0]} y={l[1] + 32} c={C.rose} s={24} w={700} mono center width={150}>{v2[i].toFixed(2)}e</Lbl>)}
      <Lbl at="9.28s" d={32} x={120} y={680} c={C.dim} s={24} w={600}>example gate values from before</Lbl>
      <Lbl at="12.08s" x={120} y={730} c={C.text} s={32} w={700}>backpropagation again</Lbl>
      <Lbl at="16.16s" x={P.x} y={P.y - 34} c={C.green} s={28} w={700}>soft tree, depth 2</Lbl>
      <Lbl at="20.56s" x={P.X(T.splits.mL) - 50} y={P.y + P.h + 52} c={C.gold} s={24} w={700} mono center width={100}>−0.50</Lbl>
      <Lbl at="21.68s" x={P.X(T.splits.m) + 10} y={P.y + P.h + 52} c={C.gold} s={24} w={700} mono center width={100}>−0.02</Lbl>
      <Lbl at="22.48s" x={P.X(T.splits.mR) + 60} y={P.y + P.h + 52} c={C.gold} s={24} w={700} mono center width={100}>0.53</Lbl>
      <Lbl at="24.72s" x={870} y={P.y + 20} c={C.green} s={30} w={700} mono out="28.64s">RMSE 0.092</Lbl>
      <Lbl at="28.64s" d={20} x={870} y={P.y + 20} c={C.rose} s={28} w={700}>hard gates: 0 or 1</Lbl>
      <Lbl at="33.52s" x={P.X(-0.02) - 60} y={P.Y(0) - 18} c={C.text} s={26} w={700} right width={300}>jump</Lbl>
      <Lbl at="35.84s" x={870} y={P.y + 66} c={C.text} s={30} w={700} mono>0.092 ⇒ <span style={{color: C.rose}}>0.189</span></Lbl>
      <Lbl at="39.68s" x={120} y={820} c={C.text} s={32} w={700} width={640}>the softness is part of the fit</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S4-5 Where local stops paying (brightness: lights down on unvisited patches)
const BAND = Array.from({length: 46}, (_, i) => {
  const t = (i + 0.5) / 46;
  const n = Math.sin(i * 12.9898) * 43758.5453, r = n - Math.floor(n);
  return [0.04 + 0.92 * t, 0.18 + 0.42 * t + 0.07 * Math.sin(5 * t) + (r - 0.5) * 0.05];
});
const LIT = Array.from(new Set(BAND.map(p => Math.floor(p[0] * 10) + 10 * Math.floor(p[1] * 10))));
export const F19: React.FC = () => {
  const S = useS();
  const G = {x: 190, y: 300, c: 60};
  const stage = S.on('37.24s') ? 5 : S.on('17.60s') ? 4 : S.on('14.80s') ? 3 : S.on('12.60s') ? 2 : S.on('10.40s') ? 1 : 0;
  const rows = stage === 2 ? Math.min(10, 1 + Math.floor(9 * S.ease('12.60s', 30))) : 10;
  const room = (i: number, j: number, key: string, fill = rgba(C.slate, 0.22), st = 0.8) => <rect key={key} x={G.x + i * G.c + 3} y={G.y + (9 - j) * G.c + 3} width={G.c - 6} height={G.c - 6} rx={6} fill={fill} stroke={rgba(C.slate, st)} strokeWidth={2} />;
  const dim = S.ease('37.88s', 45);
  // isometric block of 10 storeys
  const iso = (i: number, j: number, k: number) => [560 + (i - j) * 26, 330 + (i + j) * 15 + (10 - k) * 36];
  const block = () => {
    const P = (a: number[]) => a.join(',');
    const els: React.ReactNode[] = [];
    for (let k = 0; k < 10; k++) {
      const a = iso(0, 10, k + 1), b = iso(10, 10, k + 1), c = iso(10, 10, k), d = iso(0, 10, k);
      const e = iso(10, 0, k + 1), f = iso(10, 0, k);
      els.push(<polygon key={'f' + k} points={[a, b, c, d].map(P).join(' ')} fill={rgba(C.slate, 0.18)} stroke={rgba(C.slate, 0.7)} strokeWidth={1.5} />);
      els.push(<polygon key={'s' + k} points={[b, e, f, c].map(P).join(' ')} fill={rgba(C.slate, 0.1)} stroke={rgba(C.slate, 0.7)} strokeWidth={1.5} />);
      for (let i = 1; i < 10; i++) {
        const p = iso(i, 10, k + 1), q = iso(i, 10, k), r = iso(10, i, k + 1), s = iso(10, i, k);
        els.push(<line key={`a${k}${i}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={rgba(C.slate, 0.5)} strokeWidth={1} />);
        els.push(<line key={`b${k}${i}`} x1={r[0]} y1={r[1]} x2={s[0]} y2={s[1]} stroke={rgba(C.slate, 0.5)} strokeWidth={1} />);
      }
    }
    const t = [iso(0, 0, 10), iso(10, 0, 10), iso(10, 10, 10), iso(0, 10, 10)];
    els.push(<polygon key="top" points={t.map(P).join(' ')} fill={rgba(C.slate, 0.26)} stroke={C.slate} strokeWidth={2} />);
    for (let i = 1; i < 10; i++) {
      const a = iso(i, 0, 10), b = iso(i, 10, 10), c = iso(0, i, 10), d = iso(10, i, 10);
      els.push(<line key={'ti' + i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={rgba(C.slate, 0.6)} strokeWidth={1} />);
      els.push(<line key={'tj' + i} x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} stroke={rgba(C.slate, 0.6)} strokeWidth={1} />);
    }
    return els;
  };
  const DU = mk(1000, 560, 800, 200, [0, 10], [0, 1]);
  const centers = [1.5, 3.5, 5.5, 7.5, 9];
  const act = (x: number, h: number) => Math.exp(-((x - centers[h]) ** 2) / (2 * 2.2 * 2.2));
  const UC = [C.blue, C.violet, C.cyan, C.slate, C.orange];
  const inputs = [2.5, 5, 8];
  const floor = (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: 100}, (_, n) => room(n % 10, Math.floor(n / 10), 'r' + n))}
    </svg>
  );
  return (
    <>
      <H color={C.slate}>Where local stops paying</H>
      <Svg>
        {stage === 0 && S.on('3.60s') ? <g opacity={S.lin('3.60s', 10)}>
          <line x1={G.x} y1={G.y + 10 * G.c + 10} x2={G.x + 10 * G.c} y2={G.y + 10 * G.c + 10} stroke={C.slate} strokeWidth={3} />
          {room(0, 0, 'one')}
        </g> : null}
        {stage >= 1 && stage <= 2 ? <g>
          <line x1={G.x} y1={G.y + 10 * G.c + 10} x2={G.x + 10 * G.c} y2={G.y + 10 * G.c + 10} stroke={C.slate} strokeWidth={3} />
          {Array.from({length: 10}, (_, i) => S.on('10.40s', i * 1.5) ? room(i, 0, 's' + i) : null)}
          {stage === 2 ? Array.from({length: 10 * (rows - 1)}, (_, n) => room(n % 10, 1 + Math.floor(n / 10), 'g' + n)) : null}
        </g> : null}
        {stage === 3 ? <g opacity={S.lin('14.80s', 10)}>{block()}</g> : null}
      </Svg>
      {stage === 5 ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('37.24s', 12)}}>
          <Fx x={0} y={0} w={1920} h={1080} effects={S.on('37.88s') && !S.on('37.88s', 45) ? [brightness({amount: Math.max(-1, Math.min(0, -0.35 * dim))})] : []}>
            {S.on('37.88s', 45) ? <div style={{position: 'absolute', inset: 0, filter: 'none'}}><svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              {Array.from({length: 100}, (_, n) => room(n % 10, Math.floor(n / 10), 'd' + n, rgba(C.slate, 0.07), 0.27))}</svg></div> : floor}
          </Fx>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {S.on('37.88s') ? LIT.map(n => room(n % 10, Math.floor(n / 10), 'L' + n, rgba(C.text, 0.2))) : null}
            {BAND.map((p, i) => <circle key={i} cx={G.x + p[0] * 10 * G.c} cy={G.y + (1 - p[1]) * 10 * G.c} r={5} fill={WH} opacity={0.85} />)}
            {S.on('42.40s') ? LIT.map((n, i) => <circle key={'u' + n} cx={G.x + (n % 10 + 0.5) * G.c} cy={G.y + (9 - Math.floor(n / 10) + 0.5) * G.c} r={12} fill={C.cyan} opacity={S.lin('42.40s', 6, Math.round(i * 0.6))} />) : null}
          </svg>
        </div>
      ) : null}
      {stage === 4 ? <Lbl at="17.60s" x={510} y={520} c={C.text} s={64} w={800} center width={800} out="37.24s">10,000,000,000 rooms</Lbl> : null}
      <Lbl at="3.60s" x={G.x} y={G.y - 52} c={C.dim} s={26} w={600} out="17.60s">one unit per patch, a tenth wide</Lbl>
      {S.on('17.60s') ? <div style={{position: 'absolute', left: 1000, top: 270, fontFamily: MONO, fontSize: 30, color: C.text, opacity: S.lin('17.60s', 10)}}>
        {[['1', '10'], ['2', '100'], ['3', '1,000'], ['10', <>10<sup style={{fontSize: '0.64em'}}>10</sup></>]].map(([d, n], i) => (
          <div key={i} style={{display: 'flex', gap: 20, padding: '3px 0', whiteSpace: 'nowrap'}}><span style={{width: 130, color: C.dim}}>d = {d}</span><span>⇒ {n}</span></div>
        ))}
      </div> : null}
      {S.on('s1') ? <>
        <Svg>
          <g opacity={S.lin('18.80s', 12)}>
            <line x1={DU.x} y1={DU.y + DU.h} x2={DU.x + DU.w} y2={DU.y + DU.h} stroke={C.slate} strokeWidth={3} />
            {centers.map((_, h) => <path key={h} d={pathF(DU, v => act(v, h))} fill={rgba(UC[h], 0.08)} stroke={UC[h]} strokeWidth={3.5} />)}
          </g>
          {S.on('22.00s') ? inputs.map((x, k) => {
            const a = centers.map((_, h) => act(x, h)), tot = a.reduce((s, v) => s + v, 0);
            let cx = DU.X(x) - 70;
            return <g key={k} opacity={S.lin('22.00s', 8, k * 6)}>
              <line x1={DU.X(x)} y1={DU.y} x2={DU.X(x)} y2={DU.y + DU.h + 20} stroke={WH} strokeWidth={3} />
              {a.map((v, h) => { const w = (v / tot) * 140, x0 = cx; cx += w; return <rect key={h} x={x0} y={DU.y + DU.h + 30} width={w} height={22} fill={UC[h]} opacity={0.85} />; })}
            </g>;
          }) : null}
        </Svg>
        <Lbl at="18.80s" x={1000} y={510} c={C.text} s={28} w={700}>distributed: broad units</Lbl>
        <Illus x={1460} y={510} at="18.80s" />
        <Lbl at="22.00s" d={10} x={1000} y={820} c={C.dim} s={26} w={600}>many units partly on, in different mixes</Lbl>
      </> : null}
      <div style={{position: 'absolute', left: 860, top: 920, display: 'flex', gap: 14}}>
        {[['29.36s', 'a line for the rule'], ['31.04s', 'a slope per expert'], ['34.12s', 'splits only where needed']].map(([k, t]) => S.on(k) ? <span key={k} style={{opacity: S.lin(k, 8)}}><Chip color={C.green} size={22}>{t}</Chip></span> : null)}
      </div>
      <Lbl at="28.12s" x={860} y={872} c={C.text} s={28} w={700}>hybrids:</Lbl>
      {stage === 5 ? <Illus x={G.x} y={G.y - 52} t="illustration" /> : null}
      <Lbl at="42.40s" x={G.x} y={G.y + 10 * G.c + 24} c={C.cyan} s={26} w={700}>units go where the data are</Lbl>
    </>
  );
};
