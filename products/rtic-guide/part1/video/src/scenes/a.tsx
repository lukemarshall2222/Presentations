// Chapters 0 and 1: Cold open; Kernel or no kernel (S0001, S0002, S0101, S0102).
import React from 'react';
import {lightning} from '@remotion/effects/lightning';
import {C, FONT, MONO, H, rgba, useS, Svg, interpolate, CL} from '../kit';
import {Fx, Lab, Def, Pool, BenchTop, lerp, clamp01, SERIF} from '../bench';
import {LINEAGE} from '../values';

// ================================================================ the microcontroller (S0-1, S0-2, S8-3)
/** A clean package outline with an *event* pin on its left edge, a copper interrupt-controller block,
    a dashed *kernel?* box, and a task bar. Drawn in a 900 x 520 box at (x, y), scaled by s. */
export const MCU: React.FC<{x: number; y: number; s?: number; lit?: number; kernel?: number; kernelPulse?: number; bar?: number; barO?: number; o?: number}> = ({x, y, s = 1, lit = 0, kernel = 1, kernelPulse = 0, bar = 0, barO = 1, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 900, height: 520, transform: `scale(${s})`, transformOrigin: '0 0', opacity: o}}>
    <svg width={900} height={520} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {/* package and its pins */}
      {Array.from({length: 9}, (_, i) => <g key={i}>
        <rect x={190 + i * 62} y={18} width={22} height={34} fill="#3a3f47" />
        <rect x={190 + i * 62} y={468} width={22} height={34} fill="#3a3f47" />
      </g>)}
      <rect x={140} y={50} width={620} height={420} rx={16} fill="#161b22" stroke="#4a515b" strokeWidth={4} />
      <circle cx={176} cy={86} r={10} fill="#30363d" />
      {/* the event pin, left edge */}
      <rect x={60} y={250} width={82} height={22} fill={C.copper} stroke="#e0a06a" strokeWidth={2} />
      <text x={56} y={236} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.ink}>event</text>
      {/* interrupt controller */}
      <rect x={190} y={170} width={230} height={180} rx={12} fill={lerp(0, 1, lit) > 0.5 ? '#d58a48' : '#7a4a22'} stroke="#e7a467" strokeWidth={3} opacity={0.75 + 0.25 * lit} />
      {lit > 0 ? <rect x={176} y={156} width={258} height={208} rx={18} fill="none" stroke={rgba('#ffcf8a', 0.7 * lit)} strokeWidth={8} /> : null}
      <text x={305} y={252} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={lit > 0.5 ? '#1a1208' : C.ink}>interrupt</text>
      <text x={305} y={288} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={lit > 0.5 ? '#1a1208' : C.ink}>controller</text>
      {/* the kernel box that is never used */}
      <g opacity={kernel}>
        <rect x={480} y={170} width={230} height={180} rx={12} fill={rgba('#8b949e', 0.05 + 0.12 * kernelPulse)} stroke="#8b949e" strokeWidth={3} strokeDasharray="12 9" />
        <text x={595} y={270} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill="#8b949e" fontStyle="italic">kernel?</text>
      </g>
      {/* the task bar sliding out of the controller */}
      {bar > 0 ? <g opacity={barO}>
        <rect x={420} y={386} width={300} height={40} rx={8} fill={rgba(C.teal, 0.18)} stroke={C.teal} strokeWidth={2.5} />
        <rect x={420} y={386} width={300 * bar} height={40} rx={8} fill={C.teal} />
        <text x={432} y={415} fontFamily={FONT} fontWeight={800} fontSize={24} fill="#0d1117">task</text>
      </g> : null}
    </svg>
  </div>
);

// ================================================================ S0001 No kernel
const CHIP = {x: 510, y: 300};
export const S0001: React.FC = () => {
  const S = useS();
  const pulse = S.on('pulse') ? Math.sin(Math.PI * clamp01((S.f - S.at('pulse')) / 24)) : 0;
  const k = S.at('strike');
  const fs = S.f - k;                  // frames since the strike
  const striking = fs >= 0 && fs < 16;
  const env = striking ? interpolate(fs, [0, 2, 10, 16], [0, 1, 0.8, 0], CL) : 0;
  const lit = S.lin('strike', 6, 3);
  const bar = S.ease('strike', 70, 10);
  const kernel = 1 - S.lin('strike', 50, 18);
  const appear = S.ease('chip', 18);
  // the Fx box covers the whole package, pin included (REMOTION_GUIDE §8: lightning's box must contain it)
  const FX = {x: CHIP.x - 30, y: CHIP.y - 30, w: 960, h: 580};
  const pin: [number, number] = [(CHIP.x + 60 - FX.x) / FX.w, (CHIP.y + 261 - FX.y) / FX.h];
  const ctl: [number, number] = [(CHIP.x + 200 - FX.x) / FX.w, (CHIP.y + 261 - FX.y) / FX.h];
  return (
    <>
      <Pool x={960} y={560} />
      <H at={0}>No kernel</H>
      <div style={{opacity: appear}}>
        <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={striking ? [lightning({lightningType: 'strike', origin: pin, direction: ctl, conductivityState: 3 + Math.floor(fs / 3), coreRadius: 3.5, coreOpacity: env, glowRadius: 34, glowOpacity: 0.9 * env, glowColor: '#ffcf8a', coreColor: '#fffbe8', turbulence: 0.6, forking: 0.25, complexity: 7, seed: 7})] : []}>
          <MCU x={30} y={30} lit={lit} kernel={kernel} kernelPulse={pulse} bar={bar} />
        </Fx>
      </div>
      <Def at="hw" d={20} term="interrupt controller" y={880}>the chip's hardware that decides which interrupt runs next</Def>
    </>
  );
};

// ================================================================ S0002 Three things to join
const Post: React.FC<{x: number; y: number; label: string; lit: number}> = ({x, y, label, lit}) => (
  <g>
    <ellipse cx={x} cy={y + 150} rx={74} ry={18} fill="#2a1f14" />
    <rect x={x - 54} y={y + 70} width={108} height={80} rx={10} fill="#7d6228" stroke={C.brass} strokeWidth={3} />
    <rect x={x - 26} y={y - 20} width={52} height={96} fill="#a88a3c" stroke={C.brass} strokeWidth={3} />
    <ellipse cx={x} cy={y - 20} rx={44} ry={14} fill="#c8a24a" stroke="#e6c873" strokeWidth={2} />
    <text x={x} y={y + 124} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={30} fill={lit > 0.5 ? '#fff3cf' : '#2a1f0a'}>{label}</text>
    {lit > 0 ? <ellipse cx={x} cy={y + 110} rx={90} ry={70} fill={rgba(C.light, 0.12 * lit)} /> : null}
  </g>
);
export const S0002: React.FC = () => {
  const S = useS();
  const shrink = S.ease(0, 30);
  const posts = S.sp('posts');
  const wire = S.ease('wire', 30);
  const needle = S.sp('wire', 26, {damping: 8, stiffness: 120});
  const L = 560, R = 1360, PY = 470;
  const wireD = `M ${L + 30} ${PY - 4} C ${L + 200} ${PY + 140}, ${R - 200} ${PY + 140}, ${R - 30} ${PY - 4}`;
  return (
    <>
      <Pool x={960} y={560} />
      <BenchTop y={700} />
      <H at={0}>Three things to join</H>
      <MCU x={lerp(510, 1500, shrink)} y={lerp(300, 790, shrink)} s={lerp(1, 0.28, shrink)} lit={1} kernel={0} bar={1} barO={1 - shrink} />
      <Svg>
        <g opacity={Math.min(1, posts * 1.4)} transform={`translate(0, ${(1 - posts) * 40})`}>
          <Post x={L} y={PY} label="policy" lit={S.lin('policy', 10)} />
          <Post x={R} y={PY} label="hardware" lit={S.lin('hw', 10)} />
        </g>
        {wire > 0 ? <>
          <path d={wireD} fill="none" stroke={C.copper} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - wire} />
          {[L, R].map((x, i) => <g key={i} opacity={i === 0 ? clamp01(wire * 5) : clamp01((wire - 0.85) * 7)}>
            {[0, 1, 2].map(k => <ellipse key={k} cx={x} cy={PY + 6 + k * 12} rx={30} ry={7} fill="none" stroke={C.copper} strokeWidth={5} />)}
          </g>)}
          <text x={960} y={PY + 150} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.copper} opacity={clamp01(wire * 2 - 1)}>mapping</text>
        </> : null}
        {/* the galvanometer between the posts */}
        <g opacity={S.lin('wire', 12)} transform="translate(960, 360)">
          <path d="M -110 0 A 110 110 0 0 1 110 0 Z" fill="#efe6cf" stroke={C.brass} strokeWidth={4} />
          {[-60, -30, 0, 30, 60].map(a => <line key={a} x1={0} y1={0} x2={0} y2={-96} transform={`rotate(${a})`} stroke="#2a1f0a" strokeWidth={2} strokeDasharray="0 80 16 0" />)}
          <line x1={0} y1={0} x2={0} y2={-92} stroke={C.spirit} strokeWidth={4} transform={`rotate(${-55 + 105 * needle})`} strokeLinecap="round" />
          <circle r={9} fill="#2a1f0a" />
          <text y={-30} x={-60} fontFamily={SERIF} fontSize={20} fill="#6b5a3a" fontStyle="italic">off</text>
          <text y={-30} x={34} fontFamily={SERIF} fontSize={20} fill="#6b5a3a" fontStyle="italic">on</text>
        </g>
      </Svg>
      {[['async', 'async and await'], ['model', 'the model']].map(([k, t], i) => S.on(k) ? (
        <div key={k} style={{position: 'absolute', left: 960 - 330 + i * 360, top: 700 + (1 - S.sp(k)) * 30, opacity: S.lin(k, 10), width: 300, textAlign: 'center',
          fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 32, color: '#2a1f0a', background: '#d9c48a', border: `3px solid ${C.brass}`, borderRadius: 10, padding: '8px 0'}}>{t}</div>
      ) : null)}
    </>
  );
};

// ================================================================ S0101 RTOS or framework?
const INK = '#2b2416', INK2 = '#1d4f6e', CREAM = '#efe6cf';
const KNode: React.FC<{x: number; y: number; w: number; o: number; c?: string; leaf?: boolean; children: React.ReactNode}> = ({x, y, w, o, c = INK, leaf, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, opacity: o, textAlign: 'center', fontFamily: SERIF, fontSize: leaf ? 32 : 27, fontWeight: leaf ? 800 : 600, fontStyle: leaf ? 'normal' : 'italic', color: c,
    border: leaf ? `3px solid ${c}` : undefined, borderRadius: leaf ? 40 : 0, padding: leaf ? '8px 10px' : 0, background: leaf ? rgba(c, 0.08) : undefined, lineHeight: 1.25}}>{children}</div>
);
export const S0101: React.FC = () => {
  const S = useS();
  const q1 = S.ease('q1', 16), dev = S.ease('dev', 24), oth = S.ease('others', 24), same = S.ease('same', 30);
  const devLeaf = S.ease('dev', 16, 70), othLeaf = S.ease('others', 16, 70);
  const lx = lerp(620, 735, same), rx = lerp(1300, 1185, same);
  const draw = (p: number) => ({pathLength: 1, strokeDasharray: '1 1', strokeDashoffset: 1 - p});
  return (
    <>
      <H at={0}>RTOS or framework?</H>
      <div style={{position: 'absolute', left: 230, top: 228, width: 1460, height: 690, background: CREAM, borderRadius: 10, boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}} />
      <Svg>
        <line x1={960} y1={330} x2={960} y2={396} stroke={INK} strokeWidth={3} {...draw(q1)} />
        <text x={980} y={372} fontFamily={SERIF} fontStyle="italic" fontSize={24} fill={INK} opacity={q1}>yes</text>
        <path d={`M 960 470 L 960 500 L ${lx} 540 L ${lx} 560`} fill="none" stroke={INK} strokeWidth={3} {...draw(dev)} />
        <text x={(960 + lx) / 2 - 70} y={510} fontFamily={SERIF} fontStyle="italic" fontSize={24} fill={INK} opacity={dev}>no</text>
        <line x1={lx} y1={700} x2={lx} y2={730} stroke={INK} strokeWidth={3} {...draw(devLeaf)} />
        <path d={`M 960 470 L 960 500 L ${rx} 540 L ${rx} 560`} fill="none" stroke={INK2} strokeWidth={3} strokeDasharray="10 6" opacity={oth} />
        <line x1={rx} y1={610} x2={rx} y2={630} stroke={INK2} strokeWidth={3} opacity={oth} />
        <line x1={rx} y1={700} x2={rx} y2={730} stroke={INK2} strokeWidth={3} strokeDasharray="10 6" opacity={othLeaf} />
        {/* the shared stem, once both leaves have slid together */}
        <path d={`M ${lx} 826 L ${lx} 842 L ${rx} 842 L ${rx} 826 M 960 842 L 960 862`} fill="none" stroke={C.copper} strokeWidth={5} opacity={same} />
      </Svg>
      <KNode x={960} y={268} w={760} o={q1}>Does something schedule tasks by priority?</KNode>
      <KNode x={960} y={410} w={560} o={dev}>Is the scheduler software?</KNode>
      <KNode x={lx} y={566} w={460} o={dev}>no: the interrupt controller<br /><span style={{fontStyle: 'normal', fontFamily: MONO, fontSize: 23}}>NVIC</span> on Cortex-M, <span style={{fontStyle: 'normal', fontFamily: MONO, fontSize: 23}}>CLIC</span> on RISC-V</KNode>
      <KNode x={lx} y={736} w={400} o={devLeaf} leaf>hardware-accelerated RTOS</KNode>
      <KNode x={rx} y={566} w={440} o={oth} c={INK2}>Is there a kernel? no.</KNode>
      <KNode x={rx} y={636} w={460} o={oth} c={INK2}>Where do drivers come from?<br />separate HAL crates</KNode>
      <KNode x={rx} y={736} w={340} o={othLeaf} c={INK2} leaf>concurrency framework</KNode>
      <KNode x={960} y={866} w={760} o={same} c="#7a3f12">no software kernel; the hardware schedules</KNode>
      <Def at="q1" d={30} out="dev" term="RTOS" y={940}>real-time operating system</Def>
    </>
  );
};

// ================================================================ S0102 Where the ideas come from
const TUBE = {x: 820, y: 250, w: 240, h: 520};
const SLOTS = [340, 450, 560, 670];
export const S0102: React.FC = () => {
  const S = useS();
  const keys = ['l1', 'l2', 'l3', 'l4'];
  const beam = S.ease('heart', 30);
  const glow = S.lin('heart', 16, 20);
  const cx = TUBE.x + TUBE.w / 2;
  return (
    <>
      <Pool x={cx} y={560} r={600} />
      <BenchTop y={900} />
      <H at={0}>Where the ideas come from</H>
      <Svg>
        {/* the objective's barrel, in cut-away */}
        <g opacity={S.ease('tube', 18)}>
          <rect x={TUBE.x} y={TUBE.y} width={TUBE.w} height={TUBE.h} rx={14} fill={rgba(C.brass, 0.1)} stroke={C.brass} strokeWidth={5} />
          <rect x={TUBE.x + 18} y={TUBE.y} width={TUBE.w - 36} height={TUBE.h} fill={rgba('#000', 0.25)} />
          <path d={`M ${TUBE.x + 20} ${TUBE.y + TUBE.h} L ${cx - 40} ${TUBE.y + TUBE.h + 70} L ${cx + 40} ${TUBE.y + TUBE.h + 70} L ${TUBE.x + TUBE.w - 20} ${TUBE.y + TUBE.h} Z`} fill={rgba(C.brass, 0.18)} stroke={C.brass} strokeWidth={4} />
          {SLOTS.map((y, i) => <g key={i}><line x1={TUBE.x + 6} x2={TUBE.x + 18} y1={y} y2={y} stroke={C.brass} strokeWidth={4} /><line x1={TUBE.x + TUBE.w - 18} x2={TUBE.x + TUBE.w - 6} y1={y} y2={y} stroke={C.brass} strokeWidth={4} /></g>)}
        </g>
        {/* the beam, through all four lenses to the focus */}
        {beam > 0 ? <g>
          <path d={`M ${cx - 80} ${TUBE.y - 40} L ${cx + 80} ${TUBE.y - 40} L ${cx + 80} ${lerp(TUBE.y - 40, TUBE.y + TUBE.h, clamp01(beam * 1.4))} L ${cx - 80} ${lerp(TUBE.y - 40, TUBE.y + TUBE.h, clamp01(beam * 1.4))} Z`} fill={rgba(C.light, 0.22)} />
          {beam > 0.7 ? <path d={`M ${cx - 70} ${TUBE.y + TUBE.h} L ${cx} 880 L ${cx + 70} ${TUBE.y + TUBE.h} Z`} fill={rgba(C.light, 0.35 * clamp01((beam - 0.7) * 3.3))} /> : null}
        </g> : null}
        {keys.map((k, i) => {
          if (!S.on(k)) return null;
          const drop = S.sp(k, 0, {damping: 13, stiffness: 160});
          const y = lerp(TUBE.y - 160, SLOTS[i], drop);
          const isSrp = i === 1;
          const fill = isSrp && glow > 0 ? rgba(C.brass, 0.35 + 0.5 * glow) : rgba(C.glass, 0.35);
          return <g key={k}>
            <ellipse cx={cx} cy={y} rx={98} ry={22} fill={fill} stroke={isSrp && glow > 0 ? C.brass : rgba(C.glass, 0.85)} strokeWidth={3} />
            <ellipse cx={cx - 30} cy={y - 6} rx={30} ry={5} fill={rgba('#ffffff', 0.4)} />
          </g>;
        })}
        {beam > 0.9 ? <circle cx={cx} cy={880} r={10 + 4 * Math.sin(S.f / 5)} fill="#fff3cf" /> : null}
      </Svg>
      {keys.map((k, i) => S.on(k) ? <Lab key={k} x={TUBE.x + TUBE.w + 60} y={SLOTS[i] - 20} s={34} c={i === 1 && glow > 0 ? C.brass : C.ink} o={S.lin(k, 10, 8)}>{LINEAGE.lenses[i]}</Lab> : null)}
      <div style={{position: 'absolute', left: TUBE.x - 420, top: TUBE.y + 140, width: 360, textAlign: 'right', opacity: S.ease('tube', 18), fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 34, color: C.brass, lineHeight: 1.25}}>{LINEAGE.school}</div>
      <Lab x={cx + 30} y={858} s={40} c="#fff3cf" o={clamp01((beam - 0.9) * 10)}>RTIC</Lab>
    </>
  );
};
