// Scenes for section 0: Cold open
import React from 'react';
import {cylinder} from '@remotion/effects/cylinder';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {DATA, SPX, ARC, N, toS, hue, lerp, clamp01, smooth, Lbl, RankTag, SpDots, SpEdges, SpPath, STRIPS, stripXY, StripPaper, range, atArc, dist, QuarterFace, PaperBack, paperFill, V2, Pl} from '../motifs';

// ---------------------------------------------------------------- F01 A rolled-up curve
const PL1: Pl = {cx: 740, cy: 556, k: 52};
const MU: V2 = DATA.pcaMu, DIR: V2 = DATA.pcaDir;
const PC: number[] = DATA.spPCA;
const projD = (i: number): V2 => [MU[0] + DIR[0] * PC[i], MU[1] + DIR[1] * PC[i]];
const ST1 = {x: 340, y: 880, w: 1240};
const PAIR_A = 2, PAIR_B = 107; // a blue and a magenta dot whose projections coincide (|Δ| = 0.018)
const TW = 1600, TH = 120; // the paper strip before it rolls

const RollStrip: React.FC = () => (
  <div style={{position: 'absolute', left: (1920 - TW) / 2, top: (1080 - TH) / 2, width: TW, height: TH, borderRadius: 6,
    background: `linear-gradient(90deg, ${hue(0)}, ${hue(0.25)}, ${hue(0.5)}, ${hue(0.75)}, ${hue(1)})`, opacity: 0.9, boxShadow: '0 10px 30px rgba(0,0,0,0.4)'}}>
    <div style={{position: 'absolute', inset: 6, border: `2px dashed ${rgba('#000000', 0.35)}`, borderRadius: 4}} />
    {range(0, 159).map(i => <div key={i} style={{position: 'absolute', left: 10 + (i / 159) * (TW - 20) - 5, top: TH / 2 - 5, width: 10, height: 10, borderRadius: 5, background: '#16181d', opacity: 0.55}} />)}
  </div>
);

export const F01: React.FC = () => {
  const S = useS();
  const m = toS(PL1);
  // the roll: flat strip, then the cylinder winds tighter and tips to look down its axis
  const t0 = S.at('1.04s'), t1 = S.at('1.92s');
  const effOn = S.f >= t0 && S.f < S.at('4.0s');
  const wind = smooth((S.f - t0) / 40);
  const tip = smooth((S.f - t1) / 36);
  const rollFade = 1 - clamp01((S.f - S.at('3.1s')) / 22);
  const radius = Math.max(60, lerp(760, 255, wind) * lerp(1, 0.75, tip));
  const flatO = S.f < t0 ? 1 : 1 - clamp01((S.f - t0) / 10);
  const spiralIn = clamp01((S.f - S.at('2.7s')) / 24);
  // labels and the bead
  const bead = S.ease('12.24s', S.at('15.20s') - S.at('12.24s'));
  // the pair
  const pA = m(SPX[DATA.spPair[0]]), pB = m(SPX[DATA.spPair[1]]);
  const chord = S.ease('19.44s', 16);
  // PCA
  const axisIn = S.ease('25.92s', 18);
  const drop = (i: number) => S.ease('28.96s', 20, (i % 20) * 0.6);
  const lift = S.ease('32.00s', 30);
  const L1 = m([MU[0] - DIR[0] * 5.4, MU[1] - DIR[1] * 5.4]), L2 = m([MU[0] + DIR[0] * 5.4, MU[1] + DIR[1] * 5.4]);
  const stripL: V2 = [ST1.x, ST1.y], stripR: V2 = [ST1.x + ST1.w, ST1.y];
  const lineA: V2 = [lerp(L1[0], stripL[0], lift), lerp(L1[1], stripL[1], lift)], lineB: V2 = [lerp(L2[0], stripR[0], lift), lerp(L2[1], stripR[1], lift)];
  const pos = (i: number): V2 => {
    const a = m(SPX[i]);
    if (!S.on('28.96s')) return a;
    const pr = m(projD(i));
    const b: V2 = [lerp(a[0], pr[0], drop(i)), lerp(a[1], pr[1], drop(i))];
    if (!S.on('32.00s')) return b;
    const st = stripXY(STRIPS.pca, ST1.x, ST1.y, ST1.w, i);
    return [lerp(b[0], st[0], lift), lerp(b[1], st[1], lift)];
  };
  const ghost = S.on('28.96s') ? 0.28 : 1;
  const inner = m(SPX[0]), outer = m(SPX[N - 1]);
  const dimEnds = S.on('6.32s') && !S.on('s1');
  return (
    <>
      <H color={C.blue}>A rolled-up curve</H>
      {effOn || S.f < t0 ? (
        <Fx x={0} y={0} w={1920} h={1080} style={{opacity: S.f < t0 ? 1 : rollFade}}
          effects={effOn ? [cylinder({radius, rotation: lerp(0, -200, wind) - 60 * tip, rotationX: lerp(0, 82, tip), rotationZ: 0, position: [lerp(0.5, PL1.cx / 1920, wind), lerp(0.5, PL1.cy / 1080, wind)], shading: 0.45, render: 'both'})] : []}>
          <RollStrip />
        </Fx>
      ) : null}
      {effOn && flatO > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: flatO}}><RollStrip /></div> : null}
      {S.f < t0 + 30 ? <Illus x={160} y={410} t="paper strip · illustration" /> : null}
      <Svg>
        <g opacity={spiralIn}>
          <SpDots pl={PL1} r={7} o={i => (dimEnds ? (i < 8 || i > N - 9 ? 1 : 0.55) : 1) * ghost} />
        </g>
        {/* ends */}
        {S.on('6.32s') && !S.on('s1') ? <circle cx={inner[0]} cy={inner[1]} r={16} fill="none" stroke={hue(0)} strokeWidth={4} opacity={S.lin('6.32s', 10)} /> : null}
        {S.on('7.96s') && !S.on('s1') ? <circle cx={outer[0]} cy={outer[1]} r={16} fill="none" stroke={hue(1)} strokeWidth={4} opacity={S.lin('7.96s', 10)} /> : null}
        {/* the bead: one number */}
        {S.on('12.24s') && !S.on('s1') ? (() => { const b = m(atArc(bead)); return <circle cx={b[0]} cy={b[1]} r={15} fill={C.text} stroke={C.bg} strokeWidth={4} />; })() : null}
        {/* the marked pair */}
        {S.on('16.80s') && !S.on('25.92s') ? <g opacity={S.lin('16.80s', 10)}>
          <circle cx={pA[0]} cy={pA[1]} r={17} fill="none" stroke={C.text} strokeWidth={4} />
          <circle cx={pB[0]} cy={pB[1]} r={17} fill="none" stroke={C.text} strokeWidth={4} />
        </g> : null}
        {S.on('22.40s') && !S.on('25.92s') ? <SpPath pl={PL1} ids={range(0, 60)} p={S.ease('22.40s', S.at('24.24s') - S.at('22.40s'))} c={C.green} w={7} o={0.9} /> : null}
        {S.on('19.44s') && !S.on('25.92s') ? <line x1={pA[0]} y1={pA[1]} x2={lerp(pA[0], pB[0], chord)} y2={lerp(pA[1], pB[1], chord)} stroke={C.red} strokeWidth={6} strokeLinecap="round" /> : null}
        {/* the principal axis, then the strip */}
        {S.on('25.92s') ? <line x1={lineA[0]} y1={lineA[1]} x2={lerp(lineA[0], lineB[0], axisIn)} y2={lerp(lineA[1], lineB[1], axisIn)} stroke={C.slate} strokeWidth={4} opacity={1 - lift} /> : null}
        {S.on('28.96s') && !S.on('32.00s') ? range(0, N - 1).filter(i => i % 4 === 0).map(i => { const a = m(SPX[i]), b = m(projD(i)); return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={rgba(C.slate, 0.5)} strokeWidth={1.5} opacity={drop(i)} />; }) : null}
        {S.on('32.00s') ? <StripPaper x={ST1.x} y={ST1.y} w={ST1.w} o={lift} /> : null}
        {S.on('28.96s') ? range(0, N - 1).map(i => { const q = pos(i); return <circle key={i} cx={q[0]} cy={q[1]} r={7} fill={hue(ARC[i])} />; }) : null}
        {S.on('34.80s') ? [PAIR_A, PAIR_B].map(i => { const q = pos(i); return <circle key={i} cx={q[0]} cy={q[1]} r={18} fill="none" stroke={C.text} strokeWidth={3.5} opacity={S.lin('34.80s', 10)} />; }) : null}
      </Svg>
      {/* right-hand notes */}
      <Lbl x={inner[0] + 14} y={inner[1] - 70} at="6.32s" out="s1" s={26} c={hue(0)}>inner end</Lbl>
      <Lbl x={outer[0] - 60} y={outer[1] - 58} at="7.96s" out="s1" s={26} c={hue(1)}>outer end</Lbl>
      <Lbl x={1120} y={330} at="12.24s" out="s1" s={34} c={C.text}>one number:</Lbl>
      <Lbl x={1120} y={378} at="12.24s" d={6} out="s1" s={30} w={500} c={C.dim}>the position along the curve</Lbl>
      {S.on('12.24s') && !S.on('s1') ? <svg style={{position: 'absolute', left: 1120, top: 440, overflow: 'visible'}} width={520} height={80}>
        <line x1={20} y1={30} x2={500} y2={30} stroke={C.line} strokeWidth={4} />
        <rect x={20} y={22} width={480 * bead} height={16} rx={8} fill={`url(#g01)`} />
        <defs><linearGradient id="g01"><stop offset="0" stopColor={hue(0)} /><stop offset="0.5" stopColor={hue(0.5)} /><stop offset="1" stopColor={hue(1)} /></linearGradient></defs>
        <circle cx={20 + 480 * bead} cy={30} r={13} fill={C.text} />
        <text x={20} y={76} fill={C.dim} fontFamily={MONO} fontSize={26} textAnchor="middle">0</text>
        <text x={500} y={76} fill={C.dim} fontFamily={MONO} fontSize={26} textAnchor="middle">1</text>
      </svg> : null}
      <Lbl x={1120} y={360} at="19.44s" out="25.92s" s={32} c={C.red}>straight line</Lbl>
      <Lbl x={1120} y={404} at="19.44s" d={8} out="25.92s" s={44} mono c={C.red}>2.85</Lbl>
      <Lbl x={1120} y={500} at="22.40s" out="25.92s" s={32} c={C.green}>along the curve</Lbl>
      <Lbl x={1120} y={544} at="24.24s" out="25.92s" s={44} mono c={C.green}>14.2</Lbl>
      <Lbl x={1120} y={360} at="25.92s" d={10} s={32} c={C.slate}>principal components:</Lbl>
      <Lbl x={1120} y={404} at="25.92s" d={16} s={30} w={500} c={C.dim}>the best single number</Lbl>
      <Lbl x={1120} y={480} at="32.00s" s={30} w={600} c={C.text}>colours scrambled</Lbl>
      <Lbl x={1120} y={524} at="34.80s" s={28} w={500} c={C.dim}>different turns land on the same spot</Lbl>
      <Lbl x={ST1.x} y={ST1.y + 44} at="32.00s" d={14} s={26} w={600} c={C.dim}>principal components, one number per point</Lbl>
      <RankTag x={ST1.x + ST1.w - 300} y={ST1.y + 40} v={DATA.spRank.pca} at="37.84s" />
      {S.on('2.7s') ? <Illus x={1600} y={960} t="one simulation" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F02 Title: Follow the Fold
const PL2: Pl = {cx: 400, cy: 600, k: 34};
const SUB = range(0, 159).filter(i => i % 3 === 0);
const CHORDS: number[][] = (() => { const o: number[][] = []; for (let a = 0; a < SUB.length; a++) for (let b = a + 1; b < SUB.length; b++) o.push([SUB[a], SUB[b]]); return o; })();
const QW = 440, QH = 270, SX = 860, SY = 300;

export const F02: React.FC = () => {
  const S = useS();
  const longOut = 1 - S.lin('3.84s', 24);
  const shortIn = S.lin('7.04s', 14);
  const move = S.ease('9.84s', 26);
  const folded = {x: 1500, y: 118, s: 0.42};
  const fx = lerp(folded.x, SX, move), fy = lerp(folded.y, SY, move), fs = lerp(folded.s, 1, move);
  const ink0 = S.lin('12.64s', 14);
  const open = (k: string) => S.ease(k, 24);
  const o1 = open('16.64s'), o2 = open('20.96s'), o3 = open('24.48s');
  const title = S.sp(0, 0);
  return (
    <>
      <div style={{position: 'absolute', left: 100, top: 96, opacity: Math.min(1, title * 1.5), transform: `translateY(${(1 - title) * 30}px)`, fontFamily: FONT, fontSize: 96, fontWeight: 800, color: C.text, letterSpacing: -1}}>Follow the Fold</div>
      {S.on('s1') ? (
        <Svg>
          <g opacity={S.lin('s1', 14)}>
            {longOut > 0 ? <g opacity={0.18 * (1 - shortIn)}>{CHORDS.map((e, k) => {
              const a = toS(PL2)(SPX[e[0]]), b = toS(PL2)(SPX[e[1]]);
              const L = dist(SPX[e[0]], SPX[e[1]]);
              const o = L > 1.1 ? longOut : 1;
              return o > 0 ? <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.slate} strokeWidth={1} opacity={o} /> : null;
            })}</g> : null}
            {S.on('7.04s') ? <SpEdges pl={PL2} edges={DATA.spEdges} c={C.green} w={3.5} o={shortIn} /> : null}
            <SpDots pl={PL2} r={5.5} />
          </g>
        </Svg>
      ) : null}
      <Lbl x={400} y={820} center width={600} at="3.84s" out="7.04s" s={28} w={600} c={C.dim}>long straight lines: not trusted</Lbl>
      <Lbl x={400} y={820} center width={600} at="8.64s" s={34} c={C.green}>trust only these</Lbl>
      <Lbl x={400} y={866} center width={600} at="8.64s" d={6} s={26} w={500} c={C.dim}>short edges, between near neighbours</Lbl>
      {/* the four-panel sheet, folded in quarters, then opening one quarter at a time */}
      <div style={{position: 'absolute', left: fx, top: fy, width: 2 * QW, height: 2 * QH, transform: `scale(${fs})`, transformOrigin: '0 0', perspective: 2400}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: QW, height: QH, boxShadow: '0 16px 40px rgba(0,0,0,0.4)'}}>
          <QuarterFace q={0} w={QW} h={QH} ink={ink0} />
          {!S.on('16.64s') ? <svg style={{position: 'absolute', left: 0, top: 0}} width={QW} height={QH}><line x1={QW - 3} y1={0} x2={QW - 3} y2={QH} stroke={rgba(C.paper, 0.6)} strokeWidth={3} strokeDasharray="10 8" /><line x1={0} y1={QH - 3} x2={QW} y2={QH - 3} stroke={rgba(C.paper, 0.6)} strokeWidth={3} strokeDasharray="10 8" /></svg> : null}
        </div>
        {S.on('16.64s') ? <div style={{position: 'absolute', left: QW, top: 0, width: QW, height: QH, transformOrigin: '0 50%', transform: `rotateY(${-180 * (1 - o1)}deg)`, transformStyle: 'preserve-3d'}}>
          <QuarterFace q={1} w={QW} h={QH} ink={S.lin('16.64s', 12, 14)} /><PaperBack w={QW} h={QH} />
        </div> : null}
        {S.on('20.96s') ? <div style={{position: 'absolute', left: 0, top: QH, width: QW, height: QH, transformOrigin: '50% 0', transform: `rotateX(${180 * (1 - o2)}deg)`, transformStyle: 'preserve-3d'}}>
          <QuarterFace q={2} w={QW} h={QH} ink={S.lin('20.96s', 12, 14)} /><div style={{position: 'absolute', inset: 0, background: rgba(C.paper, 0.22), border: `2px solid ${rgba(C.paper, 0.5)}`, transform: 'rotateX(180deg)', backfaceVisibility: 'hidden'}} />
        </div> : null}
        {S.on('24.48s') ? <div style={{position: 'absolute', left: QW, top: QH, width: QW, height: QH, transformOrigin: '0 50%', transform: `rotateY(${-180 * (1 - o3)}deg)`, transformStyle: 'preserve-3d'}}>
          <QuarterFace q={3} w={QW} h={QH} ink={S.lin('24.48s', 12, 14)} /><PaperBack w={QW} h={QH} />
        </div> : null}
      </div>
      {S.on('9.84s') ? <Illus x={SX} y={SY + 2 * QH + 20} t="illustration" at="9.84s" d={20} /> : null}
      {S.on('s1') ? <Illus x={160} y={930} t="one simulation" at="s1" /> : null}
    </>
  );
};
