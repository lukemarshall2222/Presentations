// Scenes for section 14: What no proof covers (S14-1, S14-2)
import React from 'react';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, G, Draw, Mark, Lock, LockI, Ladder, ladderGeo, lerp, clamp01, bump, mix, txt} from '../motifs';

// ------------------------------------------------------------ S14-1: each gap on the ladder lit in red outline
export const F61: React.FC = () => {
  const S = useS();
  const LX = 330, LY = 224, LW = 700;
  const L = ladderGeo({x: LX, y: LY, w: LW});
  const red = (k: string) => (S.on(k) ? S.lin(k, 10) : 0);
  const pulse2 = S.on('12.48s') ? bump((S.f - S.at('12.48s')) / 24) : 0;
  const reduce = S.on('9.52s') ? S.lin('9.52s', 10) : 0;
  // bracket boxes for the halo
  const brk: [number, number, number][] = [[3, 3, 0], [3, 3, 1], [2, 2, 0], [2, 2, 1], [1, 1, 0], [2, 1, 2], [0, 0, 0]];
  const CLOUD = {x: LX - 40, y: L.top(0) - 50, w: LW + 80, h: L.sh + 100};
  const fxOn = S.on('20.80s') && !S.on('23.80s');
  const ft = (S.f - S.at('20.80s')) / 30;
  const grow = S.on('20.80s') ? S.ease('20.80s', 40) : 0;
  return (
    <>
      <H color={C.red}>What no proof covers</H>
      {/* the cloud over the Chip shelf: drawn under the ladder */}
      {fxOn ? (
        <div style={{position: 'absolute', left: CLOUD.x, top: CLOUD.y, width: CLOUD.w, height: CLOUD.h, WebkitMaskImage: `radial-gradient(ellipse ${40 + 60 * grow}% ${40 + 60 * grow}% at 50% 55%, #000 30%, transparent 70%)`}}>
          <Fx w={CLOUD.w} h={CLOUD.h} effects={[fractalNoise({amount: 1, fractalType: 'turbulent-smooth', brightness: -0.05, contrast: 1.1, complexity: 5, scale: 160, evolution: ft * 40, offsetX: ft * 30, seed: 7})]}>
            <div style={{position: 'absolute', inset: 0, background: '#d9c9a0'}} />
          </Fx>
          <div style={{position: 'absolute', inset: 0, background: C.amber, mixBlendMode: 'multiply'}} />
        </div>
      ) : S.on('23.80s') ? (
        <div style={{position: 'absolute', left: CLOUD.x, top: CLOUD.y, width: CLOUD.w, height: CLOUD.h, borderRadius: 40, background: `radial-gradient(ellipse 60% 60% at 50% 55%, ${rgba(C.amber, 0.35)} 30%, ${rgba(C.amber, 0)} 75%)`}} />
      ) : null}
      <Svg>
        <G at="0.48s">
          <Ladder x={LX} y={LY} w={LW} crack={1} patch={1} gapTop={1}
            br={{verus: 1, creusot: 1, lean: 1, kani: 1, checkers: 1, stub: 1, rig: 1}}
            glow={{checkers: reduce, stub: reduce, verus: pulse2, lean: pulse2}} />
        </G>
        {/* compiler, assembler, linker: the crack */}
        {red('2.84s') > 0 ? <rect x={LX - 8} y={L.crackY - L.g / 2 - 4} width={LW + 16} height={L.g + 8} rx={6} fill="none" stroke={C.red} strokeWidth={4} opacity={red('2.84s')} /> : null}
        {/* the provers themselves: a halo round every bracket */}
        {red('5.48s') > 0 ? brk.map(([s0, s1, col], i) => {
          const x = L.colX(col) - 10, y1 = L.top(s0) - 6, y2 = L.top(s1) + L.sh + 6;
          return <rect key={i} x={x} y={y1} width={36} height={y2 - y1} rx={14} fill="none" stroke={rgba(C.red, 0.45)} strokeWidth={3} opacity={red('5.48s')} />;
        }) : null}
        {/* the translation into Lean */}
        {red('6.64s') > 0 ? <path d={`M${LX + LW - 40},${L.mid(2)} L${L.colX(0) - 26},${L.mid(2)}`} stroke={C.red} strokeWidth={4} strokeDasharray="8 6" opacity={red('6.64s')} /> : null}
        {/* Binary to Chip */}
        {red('15.36s') > 0 ? <rect x={LX - 8} y={L.top(0) - L.g - 2} width={LW + 16} height={L.g + 4} rx={6} fill="none" stroke={C.red} strokeWidth={4} opacity={red('15.36s')} /> : null}
        {/* specification and the gap under it */}
        {red('34.48s') > 0 ? <rect x={LX - 10} y={L.top(4) - 10} width={LW + 20} height={L.sh + L.gt + 14} rx={16} fill="none" stroke={C.red} strokeWidth={4} opacity={red('34.48s')} /> : null}
        {/* hypotheses of the theorem */}
        {S.on('26.60s') ? [0, 1, 2, 3].map(i => <Lock key={i} x={1520 + i * 44} y={880} s={1} o={S.lin('26.60s', 8, i * 3)} />) : null}
        {/* open page: read by people */}
        {S.on('39.00s') ? <g opacity={S.lin('39.00s', 8)} transform="translate(1520,236)">
          <path d="M0,6 Q22,0 44,6 L44,46 Q22,40 0,46 Z" fill="#e9e4da" stroke={C.dim} strokeWidth={2} />
          <path d="M44,6 Q66,0 88,6 L88,46 Q66,40 44,46 Z" fill="#e9e4da" stroke={C.dim} strokeWidth={2} />
        </g> : null}
      </Svg>
      <Lb at="39.00s" x={1620} y={244} s={24} c={C.text} wt={700}>read by people</Lb>
      <Lb at="5.48s" x={1520} y={320} s={24} c={C.red} wt={700} w={300} wrap>assumed: the provers themselves</Lb>
      <Lb at="12.48s" x={1520} y={404} s={24} c={C.lean} wt={700} w={300} wrap>reduced: two provers, one function</Lb>
      <Lb at="6.64s" x={1520} y={490} s={24} c={C.red} wt={700} w={300} wrap>assumed: the translation into Lean</Lb>
      <Lb at="2.84s" x={1520} y={576} s={24} c={C.red} wt={700} w={300} wrap>assumed: compiler, assembler, linker</Lb>
      <Lb at="9.52s" x={1520} y={662} s={24} c={C.checkers} wt={700} w={300} wrap>reduced: checkers read the binary</Lb>
      <Lb at="18.00s" x={1520} y={760} s={24} c={C.slate} wt={700} w={300} wrap>tested: one test per rule</Lb>
      <Lb at="26.60s" x={1520} y={906} s={24} c={C.trust} wt={700} w={300} wrap>hypotheses of the theorem</Lb>
      <Lb at="20.80s" x={LX} y={950} s={26} c={C.amber} wt={700}>every timing figure: measured</Lb>
      {/* tested tools off the left side */}
      <div style={{position: 'absolute', left: 90, top: 400, display: 'flex', flexDirection: 'column', gap: 10}}>
        {['parsers', 'reports', 'test tools'].map((t, i) => S.on('28.80s', i * 4) ? (
          <div key={t} style={{width: 200, opacity: S.lin('28.80s', 8, i * 4), borderRadius: 10, background: rgba(C.dim, 0.18), border: `2.5px solid ${S.on('31.36s') ? C.amber : C.dim}`, padding: '8px 14px', boxSizing: 'border-box', ...txt(24, 700, C.text)}}>{t}</div>
        ) : null)}
      </div>
      <Lb at="31.36s" x={90} y={590} s={24} c={C.amber} wt={700} w={220} wrap>tested, not proved</Lb>
    </>
  );
};

// ------------------------------------------------------------ S14-2: a high-water mark on a wall with no ceiling
export const F62: React.FC = () => {
  const S = useS();
  const WX = 1340, WW = 220, HW = 640;
  const up = S.on('13.92s') ? S.ease('13.92s', 20) : 0;
  const wallTop = S.on('13.60s') ? lerp(HW - 120, -20, up) : HW;
  const bound = S.on('18.52s') ? clamp01((S.f - S.at('18.52s')) / 50) : 0;
  return (
    <>
      <H color={C.slate}>What the rig does not show</H>
      <div style={{position: 'absolute', left: 100, top: 260, width: 1100, display: 'flex', flexDirection: 'column', gap: 18}}>
        {([['anything about the present binaries, until the runs are repeated', '3.84s'], ['cases no configuration produces', '8.76s'], ['cases the probe prevents', '10.32s']] as [string, string][]).map(([t, k], i) => S.on(k) ? (
          <div key={t} style={{display: 'flex', alignItems: 'flex-start', gap: 16, opacity: S.lin(k, 8)}}>
            <div style={{width: 28, height: 28, marginTop: 4, borderRadius: 6, border: `3px solid ${C.slate}`}} />
            <div style={{...txt(30, 700, C.text), whiteSpace: 'normal', width: 1000}}>{t}</div>
          </div>
        ) : null)}
        {S.on('10.32s') ? <div style={{marginLeft: 44, display: 'flex', flexDirection: 'column', gap: 4, opacity: S.lin('10.32s', 8, 8)}}>
          {['the chain case of a stack exhaustion (run on the host instead)', 'the lockup reset after a main-stack overflow', 'that an ENABLE write of 0 moves no byte', "the EasyDMA write service's new refusal", 'a late ventricular report in the pacemaker'].map(t => <div key={t} style={{...txt(24, 600, C.dim)}}>· {t}</div>)}
        </div> : null}
      </div>
      <Svg>
        {S.on('13.60s') ? <g opacity={S.lin('13.60s', 8)}>
          <rect x={WX} y={wallTop} width={WW} height={1000 - wallTop} fill={rgba(C.slate, 0.18)} stroke="none" />
          <line x1={WX} y1={wallTop} x2={WX} y2={1000} stroke={C.slate} strokeWidth={4} />
          <line x1={WX + WW} y1={wallTop} x2={WX + WW} y2={1000} stroke={C.slate} strokeWidth={4} />
          <rect x={WX} y={HW} width={WW} height={1000 - HW} fill={rgba(C.slate, 0.25)} />
          <line x1={WX - 20} y1={HW} x2={WX + WW + 20} y2={HW} stroke={C.amber} strokeWidth={5} />
        </g> : null}
        {S.on('21.48s') ? <Lock x={WX + WW + 40} y={HW - 30 * (1 - S.ease('21.48s', 10))} s={1.3} o={S.lin('21.48s', 8)} /> : null}
        {S.on('23.76s') ? <rect x={WX} y={HW - 60} width={WW} height={56} fill={rgba(C.green, 0.22 * S.lin('23.76s', 10))} /> : null}
        {S.on('18.52s') && bound < 1 ? <g transform={`translate(${WX + 30},${lerp(HW - 120, -60, bound)})`}>
          <rect x={0} y={0} width={WW - 60} height={44} rx={8} fill={C.bg} stroke={C.text} strokeWidth={2} strokeDasharray="6 5" />
          <text x={(WW - 60) / 2} y={30} textAnchor="middle" style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, fill: C.text}}>bound?</text>
        </g> : null}
      </Svg>
      <Lb at="13.60s" x={WX - 330} y={HW + 14} s={24} c={C.amber} wt={700} w={300} right>largest seen in a run</Lb>
      <Lb at="13.92s" x={WX - 330} y={HW - 260} s={24} c={C.dim} wt={700} w={300} right wrap>the worst case: not shown</Lb>
      <Lb at="21.48s" x={WX + WW + 70} y={HW - 20} s={24} c={C.trust} wt={700} w={240} wrap>a hypothesis of the theorem</Lb>
      <Lb at="23.76s" x={WX - 330} y={HW - 60} s={24} c={C.green} wt={700} w={300} right>margin</Lb>
    </>
  );
};
