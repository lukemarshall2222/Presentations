// Chapters 0 and 1: cold open; mixtures.
import React from 'react';
import {paper} from '@remotion/effects/paper';
import {starburst} from '@remotion/effects/starburst';
import {wave} from '@remotion/effects/wave';
import {saturation} from '@remotion/effects/saturation';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Chip, rgba, useS} from '../kit';
import {P, CLS, Fx, Illus, Lbl, Txt, lerp, clamp01, rnd, V2, Pl, toS, ellipsePath, PlaneAxes, npdf, SEV_A, SEV_B, SEVENS, SEV_M, SEV_S, MIX, mixAt, sampleN, meanOf, covOf} from './_shared';

// ---------------------------------------------------------------- shared: the sevens plane (recurring element 1)
export const PLS: Pl = {cx: 760, cy: 600, k: 140};
export const BOXS: [number, number, number, number] = [PLS.cx - 2.6 * PLS.k, PLS.cy - 2.6 * PLS.k, PLS.cx + 2.6 * PLS.k, PLS.cy + 2.5 * PLS.k];
/** A handwritten seven as a path in a 100 x 140 box; barred adds the European cross-stroke. p draws it on (0..1). */
export const Seven: React.FC<{x: number; y: number; s?: number; barred?: boolean; p?: number; c?: string; w?: number; tilt?: number}> = ({x, y, s = 1, barred, p = 1, c = '#1b2444', w = 7, tilt = 0}) => {
  const L1 = 70, L2 = 150, L3 = 50, tot = L1 + L2 + (barred ? L3 : 0), q = p * tot;
  const seg = (len: number, before: number) => clamp01((q - before) / len);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt} 50 70)`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M18,14 Q52,8 86,12" strokeDasharray={`${L1} ${L1}`} strokeDashoffset={L1 * (1 - seg(L1, 0))} />
      <path d="M86,12 Q64,64 42,134" strokeDasharray={`${L2} ${L2}`} strokeDashoffset={L2 * (1 - seg(L2, L1))} />
      {barred ? <path d="M42,74 L92,70" strokeDasharray={`${L3} ${L3}`} strokeDashoffset={L3 * (1 - seg(L3, L1 + L2))} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------- S0001 Two ways to write a seven (paper)
const SHEET = {x: 120, y: 250, w: 820, h: 560};
export const S0001: React.FC = () => {
  const S = useS();
  const n = 10;
  const toPlane = S.ease('plane', 40);
  const m = toS(PLS);
  return (
    <>
      {/* the sheet with sevens written on it */}
      {toPlane < 1 ? <div style={{opacity: 1 - toPlane}}>
        <Fx x={SHEET.x} y={SHEET.y} w={SHEET.w} h={SHEET.h} effects={[paper({amount: 0.8, colorFront: '#e9e4d6', colorBack: '#f7f4ec', roughness: 0.4, fiber: 0.5, crumples: 0.15, contrast: 0.2})]}>
          <div style={{position: 'absolute', inset: 0, background: '#f4f1e8', borderRadius: 6}} />
          <svg width={SHEET.w} height={SHEET.h} style={{position: 'absolute', left: 0, top: 0}}>
            {Array.from({length: n}, (_, i) => {
              const barred = i % 3 !== 1 ? i % 2 === 0 : false;
              const p = clamp01((S.f - S.at('pen') - i * 12) / 18);
              return <Seven key={i} x={40 + (i % 5) * 155} y={40 + Math.floor(i / 5) * 250} s={1.2} barred={barred} p={p} tilt={(rnd('tilt' + i) - 0.5) * 16} />;
            })}
          </svg>
        </Fx>
      </div> : null}
      <Illus x={SHEET.x + SHEET.w - 150} y={SHEET.y - 40} o={S.lin('pen', 10) * (1 - toPlane)} />
      <Svg>
        {S.on('plane') ? <g opacity={toPlane}>
          <PlaneAxes box={BOXS} xl="slant" yl="length of the bar" />
          {SEVENS.map((p, i) => { const q = m(p), fromX = SHEET.x + 40 + ((i % 10) % 5) * 155 + 60, fromY = SHEET.y + 40 + (Math.floor((i % 10) / 5)) * 250 + 84; return <circle key={i} cx={lerp(fromX, q[0], toPlane)} cy={lerp(fromY, q[1], toPlane)} r={7} fill={P.raw} opacity={0.9} />; })}
        </g> : null}
        {S.on('bell') ? <g opacity={S.lin('bell', 14)}>
          <path d={ellipsePath(SEV_M, SEV_S, 1.6, m)} fill={rgba(C.gold, 0.08)} stroke={C.gold} strokeWidth={4} />
          <circle cx={m(SEV_M)[0]} cy={m(SEV_M)[1]} r={8} fill={C.gold} />
        </g> : null}
        {S.on('ghost') ? <g opacity={S.lin('ghost', 16)}>
          <Seven x={m(SEV_M)[0] - 42} y={m(SEV_M)[1] - 60} s={0.85} c={rgba('#eef1f8', 0.5)} w={8} />
          <Seven x={m(SEV_M)[0] - 42} y={m(SEV_M)[1] - 60} s={0.85} barred c={rgba('#eef1f8', 0.5)} w={8} />
        </g> : null}
      </Svg>
      <Lbl at="plane" d={30} x={m([-0.3, -1.1])[0] + 150} y={m([-0.3, -1.1])[1] + 40} c={C.dim} s={24}>plain</Lbl>
      <Lbl at="plane" d={36} x={m([0.35, 1.15])[0] + 150} y={m([0.35, 1.15])[1] - 70} c={C.dim} s={24}>with a bar</Lbl>
      <Lbl at="bell" d={20} x={1300} y={520} c={C.gold} s={30}>one bell: its centre is in the gap</Lbl>
      <In at="ghost" d={20} x={1300} y={590} w={560}><T s={30} w={700}>the average seven, which nobody writes</T></In>
      <Illus x={BOXS[2] - 150} y={BOXS[1] - 50} o={toPlane} />
    </>
  );
};

// ---------------------------------------------------------------- S0002 Finding the groups (constellations, starburst)
const CONST: {pts: V2[]; name: string; cue: string}[] = [
  {pts: [[260, 330], [340, 290], [420, 350], [380, 430]], name: 'mixtures', cue: 't1'},
  {pts: [[620, 250], [700, 300], [690, 390], [780, 360]], name: 'k-means and E-M', cue: 't2'},
  {pts: [[1060, 300], [1140, 260], [1220, 320], [1180, 400]], name: 'using clusters', cue: 't3'},
  {pts: [[1480, 330], [1560, 280], [1650, 330], [1600, 420], [1520, 420]], name: "shapes that aren't blobs", cue: 't4'},
  {pts: [[480, 620], [560, 660], [640, 610], [720, 670]], name: 'how many groups', cue: 't5'},
];
const SKY: V2[] = Array.from({length: 120}, (_, i) => [80 + rnd('skx' + i) * 1760, 150 + rnd('sky' + i) * 600]);
export const S0002: React.FC = () => {
  const S = useS();
  return (
    <>
      <Svg>
        {SKY.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={1.5 + rnd('skr' + i) * 2} fill={P.raw} opacity={S.lin('sky', 10, (i % 20) * 1.5) * 0.55} />)}
        {CONST.map((c, k) => S.on(c.cue) ? (
          <g key={k} opacity={S.lin(c.cue, 12)}>
            {c.pts.slice(1).map((p, i) => <line key={i} x1={c.pts[i][0]} y1={c.pts[i][1]} x2={p[0]} y2={p[1]} stroke={rgba(C.gold, 0.6)} strokeWidth={2.5} strokeDasharray={`${200 * S.ease(c.cue, 18, 4 + i * 4)} 400`} />)}
          </g>
        ) : null)}
      </Svg>
      {CONST.map((c, k) => S.on(c.cue) ? c.pts.map((p, i) => (
        <div key={`${k}_${i}`} style={{position: 'absolute', left: p[0] - 36, top: p[1] - 36, width: 72, height: 72, opacity: S.lin(c.cue, 8, i * 3), WebkitMaskImage: 'radial-gradient(circle, black 8%, transparent 62%)', maskImage: 'radial-gradient(circle, black 8%, transparent 62%)'}}>
          <Fx w={72} h={72} effects={[starburst({rays: 16, colors: [C.gold, C.bg], rotation: (S.f * 0.6 + i * 37) % 360, smoothness: 0.8})]}>
            <div style={{position: 'absolute', left: 28, top: 28, width: 16, height: 16, borderRadius: 8, background: C.gold}} />
          </Fx>
        </div>
      )) : null)}
      {CONST.map((c, k) => <Lbl key={c.name} at={c.cue} d={10} x={c.pts[0][0] - 20} y={Math.max(...c.pts.map(p => p[1])) + 24} c={C.gold} s={28}>{c.name}</Lbl>)}
      <In at="t5" d={40} x={0} y={790} w={1920}><T s={92} w={800} center>Two Ways to Write a Seven</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0101 More than one group (wave)
const WAVE = Array.from({length: 240}, (_, i) => { const t = i / 240; return Math.sin(t * 60) * Math.exp(-((t - 0.35) ** 2) / 0.02) * 0.9 + Math.sin(t * 95 + 1) * Math.exp(-((t - 0.7) ** 2) / 0.01) * 0.6; });
const Waveform: React.FC<{w: number; h: number; c: string}> = ({w, h, c}) => (
  <svg width={w} height={h}><path d={WAVE.map((v, i) => `${i ? 'L' : 'M'}${(i / 239) * w},${h / 2 - v * h * 0.42}`).join('')} fill="none" stroke={c} strokeWidth={3} /></svg>
);
export const S0101: React.FC = () => {
  const S = useS();
  const m = toS({cx: 500, cy: 600, k: 105});
  const split = S.ease('split', 36);
  const bell = (mu: number, sd: number, sc: number) => Array.from({length: 121}, (_, i) => { const v = -3 + i * 0.05; return `${i ? 'L' : 'M'}${m([v, 0])[0]},${m([0, 0])[1] + 150 - npdf(v, mu, sd) * sc}`; }).join('');
  const one = (mu: number) => bell(mu, 1.1, 340);
  return (
    <>
      <H color={C.violet}>More than one group</H>
      <Svg>
        <line x1={m([-3, 0])[0]} y1={m([0, 0])[1] + 150} x2={m([3, 0])[0]} y2={m([0, 0])[1] + 150} stroke={C.dim} strokeWidth={3} />
        {[-1.4, 1.4].map(mu => Array.from({length: 14}, (_, i) => <circle key={`${mu}_${i}`} cx={m([mu + (rnd(`w${mu}${i}`) - 0.5) * 1.1, 0])[0]} cy={m([0, 0])[1] + 166} r={6} fill={P.raw} />))}
        {split < 1 ? <path d={one(0)} fill="none" stroke={C.gold} strokeWidth={4} opacity={1 - split} /> : null}
        {S.on('split') ? <>
          <path d={bell(lerp(0, -1.4, split), lerp(1.1, 0.45, split), lerp(340, 170, split))} fill="none" stroke={C.amber} strokeWidth={4} />
          <path d={bell(lerp(0, 1.4, split), lerp(1.1, 0.45, split), lerp(340, 170, split))} fill="none" stroke={C.teal} strokeWidth={4} />
        </> : null}
      </Svg>
      <Lbl at="one" d={10} x={m([-2.8, 0])[0]} y={m([0, 0])[1] + 200} c={C.gold} s={26}>{S.on('split') ? 'semiparametric: a simple model per group' : 'one group, one prototype'}</Lbl>
      {/* one word, three ways */}
      {['accent', 'age', 'voice'].map((t, i) => S.on('speech', i * 10) ? (
        <div key={t} style={{position: 'absolute', left: 1120, top: 290 + i * 190, opacity: S.lin('speech', 10, i * 10)}}>
          <Fx w={600} h={130} effects={[wave({amplitude: 6 + i * 9, wavelength: 140 + i * 90, phase: S.f * 0.04 + i})]}>
            <div style={{position: 'absolute', inset: 0}}><Waveform w={600} h={130} c={[C.violet, C.teal, C.amber][i]} /></div>
          </Fx>
          <Txt x={0} y={132} c={C.dim} s={22}>{`the same word · ${t}`}</Txt>
        </div>
      ) : null)}
      <Illus x={1550} y={240} o={S.lin('speech', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0102 A mixture density (stems)
const PM = {x: 220, y: 330, w: 980, h: 520};
export const S0102: React.FC = () => {
  const S = useS();
  const X = (v: number) => PM.x + ((v + 4) / 8) * PM.w, Y = (v: number) => PM.y + PM.h - v * 1500;
  const comp = (c: typeof MIX[0]) => Array.from({length: 161}, (_, i) => { const v = -4 + i * 0.05; return `${i ? 'L' : 'M'}${X(v)},${Y(c.pi * npdf(v, c.m, c.s))}`; }).join('');
  const stems = Array.from({length: 41}, (_, i) => -4 + i * 0.2);
  const shown = Math.round(stems.length * S.lin('stems', 50));
  return (
    <>
      <H color={C.violet}>A mixture density</H>
      <Svg>
        <line x1={PM.x} y1={PM.y + PM.h} x2={PM.x + PM.w} y2={PM.y + PM.h} stroke={C.dim} strokeWidth={3} />
        {MIX.map((c, i) => <path key={i} d={comp(c)} fill="none" stroke={CLS[i]} strokeWidth={4} opacity={S.lin('curves', 14, i * 8)} />)}
        {stems.slice(0, shown).map((v, i) => <line key={i} x1={X(v)} y1={PM.y + PM.h} x2={X(v)} y2={Y(mixAt(v))} stroke={rgba(C.text, 0.5)} strokeWidth={2.5} />)}
        {S.on('stems', 50) ? <path d={Array.from({length: 161}, (_, i) => { const v = -4 + i * 0.05; return `${i ? 'L' : 'M'}${X(v)},${Y(mixAt(v))}`; }).join('')} fill="none" stroke={C.text} strokeWidth={5} opacity={S.lin('stems', 12, 50)} /> : null}
      </Svg>
      {MIX.map((c, i) => <Lbl key={i} at="curves" d={10 + i * 8} x={X(c.m) - 40} y={Y(c.pi * npdf(c.m, c.m, c.s)) - 46} c={CLS[i]} s={26} mono>{`π${'₁₂'[i]} = ${c.pi}`}</Lbl>)}
      <In at="stems" d={30} x={1260} y={330} w={620}>
        <T s={34} w={700} mono c={C.text}>p(x) = Σᵢ p(x | Gᵢ) P(Gᵢ)</T>
        <T s={24} w={600} c={C.dim} style={{marginTop: 10}}>components, weighted by their proportions</T>
      </In>
      {['πᵢ', 'mᵢ', 'Sᵢ'].map((t, k) => <In key={t} at="tags" d={k * 8} x={1260 + k * 130} y={500}><Chip color={C.gold} mono size={28}>{t}</Chip></In>)}
      <Lbl at="tags" d={30} x={1260} y={570} c={C.dim} s={24}>for each Gaussian component</Lbl>
      <Lbl at="tags" d={40} x={1260} y={614} c={C.dim} s={24}>the number of components: chosen beforehand</Lbl>
      <Illus x={PM.x + PM.w - 160} y={PM.y - 40} t="for example" o={S.lin('curves', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0103 Labels make it easy (saturation)
const LAB2 = [sampleN(40, [-1.2, -0.4], [[0.35, 0.12], [0.12, 0.25]], 'lb0'), sampleN(40, [1.2, 0.6], [[0.25, -0.08], [-0.08, 0.3]], 'lb1')];
export const S0103: React.FC = () => {
  const S = useS();
  const pl: Pl = {cx: 600, cy: 600, k: 150}, m = toS(pl);
  const sat = 1 - S.ease('drain', 40);
  return (
    <>
      <H color={C.violet}>Labels make it easy</H>
      <Fx x={180} y={260} w={860} h={700} effects={[saturation({amount: sat})]}>
        <svg width={860} height={700} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform="translate(-180 -260)">
            {LAB2.map((ps, c) => ps.map((p, i) => { const q = m(p); return <circle key={`${c}_${i}`} cx={q[0]} cy={q[1]} r={8} fill={CLS[c]} />; }))}
            {LAB2.map((ps, c) => <g key={c} opacity={S.lin('lab', 14, 20) * sat}><path d={ellipsePath(meanOf(ps), covOf(ps), 1.8, m)} fill="none" stroke={CLS[c]} strokeWidth={4} />
              <circle cx={m(meanOf(ps))[0]} cy={m(meanOf(ps))[1]} r={10} fill={C.text} stroke={CLS[c]} strokeWidth={4} /></g>)}
          </g>
        </svg>
      </Fx>
      <Lbl at="lab" d={20} x={1180} y={330} c={C.text} s={30}>labels given: one pass, done</Lbl>
      <Lbl at="lab" d={30} x={1180} y={380} c={C.dim} s={24}>each class's share, mean and covariance from its own examples</Lbl>
      <Lbl at="drain" d={20} x={1180} y={470} c={C.dim} s={30}>labels taken away</Lbl>
      {S.on('q') ? <div style={{opacity: S.lin('q', 12)}}>
        <Svg>
          <path d="M1290,690 A120,70 0 0 1 1700,690" fill="none" stroke={C.gold} strokeWidth={4} />
          <polygon points="1700,690 1684,668 1714,670" fill={C.gold} />
          <path d="M1700,780 A120,70 0 0 1 1290,780" fill="none" stroke={C.gold} strokeWidth={4} />
          <polygon points="1290,780 1306,802 1276,800" fill={C.gold} />
        </Svg>
        <Txt x={1180} y={712} c={C.gold} s={32}>which group?</Txt>
        <Txt x={1560} y={712} c={C.gold} s={32}>what shape?</Txt>
        <Txt x={1340} y={830} c={C.dim} s={24}>each needs the other</Txt>
      </div> : null}
    </>
  );
};
