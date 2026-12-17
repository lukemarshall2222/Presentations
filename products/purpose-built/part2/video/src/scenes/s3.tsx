// Scenes for section 3: The context diagram (S3-1, S3-2)
import React from 'react';
import {C, rgba, useS, Svg, In, H} from '../kit';
import {Lb, Draw, Figure, txt, clamp01, lerp} from '../motifs';

/** The toy: a flat icon (ears, body, four paws), no face. Centre x, y. */
const TOY_PATH = (x: number, y: number, s = 1) => {
  const p = (dx: number, dy: number) => `${x + dx * s},${y + dy * s}`;
  return `M${p(-150, -40)} C${p(-150, -170)} ${p(150, -170)} ${p(150, -40)} L${p(150, 120)} C${p(150, 190)} ${p(-150, 190)} ${p(-150, 120)} Z`;
};
const Toy: React.FC<{x: number; y: number; s?: number; o?: number; flat?: number; dash?: number; paws?: number}> = ({x, y, s = 1, o = 1, flat = 0, dash = 0, paws = 0}) => (
  <g opacity={o}>
    <circle cx={x - 110 * s} cy={y - 150 * s} r={46 * s} fill={rgba(C.blue, 0.2 + 0.2 * flat)} stroke={C.blue} strokeWidth={5} />
    <circle cx={x + 110 * s} cy={y - 150 * s} r={46 * s} fill={rgba(C.blue, 0.2 + 0.2 * flat)} stroke={C.blue} strokeWidth={5} />
    <path d={TOY_PATH(x, y, s)} fill={rgba(C.blue, 0.2 + 0.2 * flat)} stroke={C.blue} strokeWidth={5} />
    {flat < 1 ? <ellipse cx={x} cy={y + 50 * s} rx={80 * s} ry={70 * s} fill="none" stroke={rgba(C.blue, 0.5)} strokeWidth={3} opacity={1 - flat} /> : null}
    {[[-170, 20], [170, 20], [-90, 185], [90, 185]].map(([dx, dy], i) => (
      <g key={i}>
        <ellipse cx={x + dx * s} cy={y + dy * s} rx={38 * s} ry={30 * s} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={5} />
        {paws > 0 ? <circle cx={x + dx * s} cy={y + dy * s} r={13 * s} fill={C.rose} opacity={paws} /> : null}
      </g>
    ))}
    {dash > 0 ? <path d={TOY_PATH(x, y, s * 1.14)} fill="none" stroke={C.text} strokeWidth={4} strokeDasharray="14 12" opacity={dash} transform={`translate(0,${-12 * s})`} /> : null}
  </g>
);

// S3-1: only what crosses the toy's outline: sound out, presses in
export const F06: React.FC = () => {
  const S = useS();
  const TX = 1180, TY = 600;
  const toy = S.ease('4.56s', 16);
  const paws = S.ease('14.08s', 12);
  const dash = S.ease('16.92s', 30);
  const flat = S.ease('21.36s', 16);
  const outA = S.ease('25.68s', 14), inA = S.ease('25.12s', 14);
  // sound arcs travel out (11.52 s ..), a press travels in on "paws." (15.44 s)
  const so = S.on('11.52s') ? ((S.f - S.at('11.52s')) / 40) : -1;
  const pr = S.on('15.44s') ? clamp01((S.f - S.at('15.44s')) / 24) : -1;
  return (
    <>
      <H color={C.blue} at="1.36s">context diagram</H>
      <Svg>
        {toy > 0 ? <Toy x={TX} y={TY} o={toy} flat={flat} dash={dash} paws={paws} /> : null}
        {S.on('8.56s') ? <Figure x={430} y={880} s={0.85} o={S.ease('8.56s', 12)} /> : null}
        {S.on('9.52s') ? <Figure x={600} y={880} s={1.25} o={S.ease('9.52s', 12)} /> : null}
        {/* out: gold sound arcs */}
        {so >= 0 && so < 3 ? [0, 0.33, 0.66].map((o, i) => {
          const t = (so + o) % 1;
          const x = lerp(TX - 200, 720, t);
          return <path key={i} d={`M${x},${500} q-30,50 0,100`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" opacity={(1 - t) * 0.9 + 0.1} />;
        }) : null}
        {/* in: a rose press */}
        {pr >= 0 && pr < 1 ? <circle cx={lerp(720, TX - 170, pr)} cy={lerp(720, TY + 20, pr)} r={16} fill={C.rose} /> : null}
        {/* the crossings */}
        {so >= 0 ? <g opacity={0.35 + 0.65 * outA}>
          <line x1={TX - 200} y1={470} x2={740} y2={470} stroke={C.gold} strokeWidth={5 + 3 * outA} />
          <path d="M760,452 L728,470 L760,488" fill="none" stroke={C.gold} strokeWidth={5 + 3 * outA} strokeLinejoin="round" />
        </g> : null}
        {pr >= 0 ? <g opacity={0.35 + 0.65 * inA}>
          <line x1={740} y1={760} x2={TX - 216} y2={760} stroke={C.rose} strokeWidth={5 + 3 * inA} />
          <path d={`M${TX - 236},742 L${TX - 204},760 L${TX - 236},778`} fill="none" stroke={C.rose} strokeWidth={5 + 3 * inA} strokeLinejoin="round" />
        </g> : null}
      </Svg>
      <Lb at="4.56s" x={TX - 160} y={TY + 250} w={320} s={34} c={C.blue} center>toy</Lb>
      <Lb at="8.56s" x={330} y={900} w={200} s={30} c={C.slate} center>child</Lb>
      <Lb at="9.52s" x={510} y={900} w={200} s={30} c={C.slate} center>adult</Lb>
      <In at="11.52s" x={740} y={250} w={560} from="pop">
        <div style={{position: 'relative', background: rgba(C.text, 0.08), border: `3px solid ${C.text}`, borderRadius: 26, padding: '16px 26px', ...txt(32, 600, C.text), whiteSpace: 'normal', textAlign: 'center'}}>
          Hello, my name is Toy. I mean you no harm!
          <div style={{position: 'absolute', right: 70, bottom: -26, width: 0, height: 0, borderLeft: '18px solid transparent', borderRight: '18px solid transparent', borderTop: `26px solid ${C.text}`}} />
        </div>
      </In>
      <Lb at="11.52s" x={790} y={410} s={32} c={C.gold}>out</Lb>
      <Lb at="15.44s" x={790} y={776} s={32} c={C.rose}>in</Lb>
      <Lb at="14.08s" x={TX + 230} y={TY + 0} s={30} c={C.rose} wrap w={300}>activity buttons</Lb>
      <Lb at="21.36s" x={TX + 230} y={TY + 140} w={320} s={28} c={C.dim} wt={600} wrap>inside: don't worry about it</Lb>
    </>
  );
};

// S3-2: packets that obey each arrow; the one-way warning that can't come back; a dog-ear
const MD = {x: 470, y: 400, w: 280, h: 110};
const SV = {x: 1000, y: 400, w: 260, h: 110};
const OD = {x: 1470, y: 392, w: 270, h: 110};
const SCI = [610, 860], EMG = [1130, 860];
const Two: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; c?: string; w?: number; heads?: 'both' | 'end'; blunt?: boolean}> = ({x1, y1, x2, y2, p, c = C.dim, w = 5, heads = 'both', blunt}) => {
  if (p <= 0) return null;
  const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  const ex = lerp(x1, x2, p), ey = lerp(y1, y2, p);
  return (
    <g>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={c} strokeWidth={w} strokeLinecap="round" />
      {p > 0.9 ? <polygon points="0,0 -24,-12 -24,12" fill={c} transform={`translate(${x2},${y2}) rotate(${a})`} /> : null}
      {p > 0.9 && heads === 'both' ? <polygon points="0,0 -24,-12 -24,12" fill={c} transform={`translate(${x1},${y1}) rotate(${a + 180})`} /> : null}
      {blunt ? <line x1={x1 - 16} y1={y1} x2={x1 + 16} y2={y1} stroke={c} strokeWidth={8} strokeLinecap="round" /> : null}
    </g>
  );
};
const pk = (S: any, k: string, dur = 26, d = 0) => S.on(k, d) ? clamp01((S.f - S.at(k, d)) / dur) : -1;
export const F07: React.FC = () => {
  const S = useS();
  const thumb = S.ease('0.32s', 20);
  const flatten = S.ease('27.56s', 14);
  const pulse = S.on('29.56s') ? Math.sin(clamp01((S.f - S.at('29.56s')) / 18) * Math.PI) : 0;
  const q = 1 - S.ease('25.20s', 14);
  const dog = S.ease('36.48s', 16);
  const aw = 5 + 4 * pulse;
  const ac = pulse > 0.05 ? C.text : C.dim;
  const p1 = pk(S, '9.96s', 22, 8), p1b = pk(S, '9.96s', 22, 22);
  const p2 = pk(S, '12.56s', 22, 8), p2b = pk(S, '12.56s', 22, 22);
  const p3 = pk(S, '16.16s', 22), p3b = pk(S, '19.04s', 20);
  const p4 = pk(S, '22.56s', 30), p4b = pk(S, '23.92s', 14);
  const box = (b: {x: number; y: number; w: number; h: number}, c: string) => ({position: 'absolute' as const, left: b.x, top: b.y, width: b.w, height: b.h, boxSizing: 'border-box' as const, borderRadius: 16, border: `4px solid ${c}`, background: rgba(c, lerp(0.22, 0.08, flatten)), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, C.text), boxShadow: flatten < 1 ? `0 10px 26px rgba(0,0,0,${0.35 * (1 - flatten)})` : undefined});
  return (
    <>
      {/* the toy's diagram, shrunk to a thumbnail */}
      <div style={{position: 'absolute', left: lerp(560, 100, thumb), top: lerp(300, 130, thumb), width: 1200, height: 900, transformOrigin: '0 0', transform: `scale(${lerp(0.6, 0.2, thumb)})`, opacity: lerp(0.9, 0.55, thumb)}}>
        <svg width={1200} height={900} style={{position: 'absolute', overflow: 'visible'}}>
          <Toy x={820} y={420} flat={1} />
          <Figure x={170} y={700} s={0.85} />
          <Figure x={340} y={700} s={1.25} />
          <line x1={620} y1={300} x2={430} y2={300} stroke={C.gold} strokeWidth={8} />
          <line x1={430} y1={560} x2={600} y2={560} stroke={C.rose} strokeWidth={8} />
        </svg>
      </div>
      <Lb at="6.16s" x={0} y={170} w={1920} s={40} c={C.text} center>a seismic sensor network</Lb>
      <Svg>
        <rect x={70} y={120} width={1780} height={890} rx={22} fill="none" stroke={rgba(C.dim, 0.18 * thumb)} strokeWidth={3} />
        <Two x1={MD.x + MD.w + 8} y1={455} x2={SV.x - 8} y2={455} p={S.ease('9.96s', 14)} c={ac} w={aw} />
        <Two x1={SV.x + SV.w + 8} y1={455} x2={OD.x - 8} y2={455} p={S.ease('12.56s', 14)} c={ac} w={aw} />
        <Two x1={SCI[0]} y1={MD.y + MD.h + 8} x2={SCI[0]} y2={SCI[1] - 160} p={S.ease('14.32s', 14)} c={ac} w={aw} />
        <Two x1={EMG[0]} y1={SV.y + SV.h + 8} x2={EMG[0]} y2={EMG[1] - 160} p={S.ease('20.24s', 14)} c={ac} w={aw} heads={S.on('21.04s') ? 'end' : 'both'} blunt={S.on('21.04s')} />
        {p1 >= 0 && p1 < 1 ? <rect x={lerp(MD.x + MD.w + 10, SV.x - 30, p1)} y={443} width={22} height={22} rx={4} fill={C.blue} /> : null}
        {p1b >= 0 && p1b < 1 ? <rect x={lerp(SV.x - 30, MD.x + MD.w + 10, p1b)} y={443} width={22} height={22} rx={4} fill={C.slate} /> : null}
        {p2 >= 0 && p2 < 1 ? <rect x={lerp(SV.x + SV.w + 10, OD.x - 30, p2)} y={443} width={22} height={22} rx={4} fill={C.slate} /> : null}
        {p2b >= 0 && p2b < 1 ? <rect x={lerp(OD.x - 30, SV.x + SV.w + 10, p2b)} y={443} width={22} height={22} rx={4} fill={C.slate} /> : null}
        {p3 >= 0 && p3 < 1 ? <rect x={SCI[0] - 11} y={lerp(MD.y + MD.h + 10, SCI[1] - 190, p3)} width={22} height={22} rx={4} fill={C.blue} /> : null}
        {p3b >= 0 && p3b < 1 ? <rect x={SCI[0] - 11} y={lerp(SCI[1] - 190, MD.y + MD.h + 10, p3b)} width={22} height={22} rx={4} fill={C.slate} /> : null}
        {p4 >= 0 && p4 < 1 ? <rect x={EMG[0] - 13} y={lerp(SV.y + SV.h + 10, EMG[1] - 194, p4)} width={26} height={26} rx={4} fill={C.gold} /> : null}
        {p4b >= 0 ? <rect x={EMG[0] - 11} y={lerp(EMG[1] - 190, SV.y + SV.h + 30, Math.min(p4b, 0.92))} width={22} height={22} rx={4} fill={p4b >= 0.92 ? C.red : C.gold} opacity={p4b >= 0.92 ? 1 - S.lin('23.92s', 12, 16) : 1} /> : null}
        {S.on('14.32s') ? <Figure x={SCI[0]} y={SCI[1]} s={0.95} o={S.ease('14.32s', 12)} /> : null}
        {S.on('20.24s') ? <Figure x={EMG[0]} y={EMG[1]} s={0.95} o={S.ease('20.24s', 12)} /> : null}
        {dog > 0 ? <g>
          <path d={`M${1850 - 150 * dog},120 L1850,120 L1850,${120 + 150 * dog} Z`} fill={C.bg} />
          <path d={`M${1850 - 150 * dog},120 L${1850 - 150 * dog},${120 + 150 * dog} L1850,${120 + 150 * dog} Z`} fill={rgba(C.dim, 0.25)} stroke={C.dim} strokeWidth={3} strokeLinejoin="round" />
        </g> : null}
      </Svg>
      {S.on('8.24s') ? <div style={{...box(MD, C.blue), opacity: S.ease('8.24s', 12)}}><span>My device</span><span style={{position: 'absolute', right: 16, top: 6, ...txt(34, 800, rgba(C.text, 0.35)), opacity: q}}>?</span></div> : null}
      {S.on('9.96s') ? <div style={{...box(SV, C.slate), opacity: S.ease('9.96s', 12)}}>Server</div> : null}
      {S.on('12.56s') ? <>
        {[2, 1].map(k => <div key={k} style={{...box({x: OD.x + k * 14, y: OD.y - k * 14, w: OD.w, h: OD.h}, C.slate), opacity: S.ease('12.56s', 12) * 0.6}} />)}
        <div style={{...box(OD, C.slate), background: '#262b35', opacity: S.ease('12.56s', 12), ...txt(30, 700, C.text), whiteSpace: 'normal', textAlign: 'center'}}>Someone else's devices</div>
      </> : null}
      <Lb at="14.32s" x={SCI[0] - 160} y={SCI[1] + 14} w={320} s={30} c={C.slate} center>Local scientist</Lb>
      <Lb at="20.24s" x={EMG[0] - 170} y={EMG[1] + 14} w={340} s={30} c={C.slate} center>Emergency service</Lb>
      <Lb at="22.56s" x={EMG[0] + 30} y={660} s={30} c={C.gold}>Early warning</Lb>
      <Lb at="21.04s" x={EMG[0] + 30} y={706} s={26} c={C.dim} wt={600}>one way only</Lb>
      <Lb at="31.20s" x={1440} y={640} w={400} s={32} c={C.text} wrap>What problem does it solve?</Lb>
      <Lb at="32.96s" x={1440} y={760} w={400} s={32} c={C.text} wrap>What goes in, and what comes out?</Lb>
      <Lb at="36.48s" x={1440} y={880} w={400} s={28} c={C.dim} wt={600}>come back to this one</Lb>
    </>
  );
};
