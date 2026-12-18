// Crashing on purpose, part 1 (S0401 to S0405).
import React from 'react';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {C, FONT, MONO, H, rgba, useS, Ring, rnd} from '../kit';
import {Illus, Fx} from '../fx';
import {V, CODE} from '../values';
import {mkProj, camMix, Floor, BackWall, Layer, Cam, Proj, V3, Box, Racks, sqXZ, square} from '../world';
import {Drone, TagAt, TentTag, Label, Rig, Bench, Crate, Cone, PtrString} from '../props';
import {Code, Pane, clamp01, ez, li, since, smooth, along, lerp, pop} from '../motifs';

// ================================================================ S0401 The row of pull handles
const HANDLES = ['hard fault', 'timer', 'serial port', 'button', 'radio', 'sensor'];
export const S0401: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 10, ty: 5, tz: -21, dist: 17, pitch: 9, fov: 44, cx: 960, cy: 520});
  const PX = 330, PY = 300, PW = 520, RH = 64; // the panel on the wall
  const hfGlow = S.on('hf') ? li(S, 'hf', 12) : 0;
  const loopOn = S.on('def', 20) && !S.on('purpose', 30);
  const loopA = S.on('def', 20) ? since(S, 'def', 20) * 0.11 : 0;
  // the loop of cable behind the wall: a cutaway at bottom left
  const LX = 190, LY = 860, LR = 72;
  const wireIn = ez(S, 'def', 24);
  // the rig is wheeled in from the right on {purpose}
  const roll = ez(S, 'purpose', 50);
  const rigX = lerp(2100, 640, roll), rigS = 84;
  const wheelA = (1 - roll) * 900;
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={30} plates={false} stencils={false} />
    {/* the vector table: a steel panel of pull handles */}
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <rect x={PX - 18} y={PY - 64} width={PW + 36} height={HANDLES.length * RH + 84} rx={10} fill="#2b3138" stroke="#4b5560" strokeWidth={3} />
      <text x={PX + PW / 2} y={PY - 24} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} letterSpacing={3} fill={C.chalk} opacity={S.on('vt') ? 1 : 0.35}>VECTOR TABLE</text>
      {HANDLES.map((h, i) => {
        const y = PY + i * RH, red = i === 0;
        // ordinary handles' covers swing shut one after another on {outranks}
        const shut = red ? 0 : ez(S, 'outranks', 14, 8 + (i - 1) * 7);
        return <g key={h}>
          <rect x={PX} y={y} width={PW} height={RH - 10} rx={6} fill={red ? rgba(C.red, 0.12 + 0.18 * hfGlow) : '#353c44'} stroke={red ? C.red : '#56616c'} strokeWidth={red ? 3 : 2} />
          <text x={PX + 22} y={y + 37} fontFamily={FONT} fontWeight={700} fontSize={28} fill={red ? '#ffd0cc' : C.text}>{h}</text>
          {/* the handle */}
          <rect x={PX + PW - 150} y={y + 11} width={84} height={32} rx={6} fill={red ? C.red : '#c9a640'} stroke="#1b1f24" strokeWidth={2} />
          <rect x={PX + PW - 120} y={y + 22} width={24} height={10} rx={3} fill="#1b1f24" opacity={0.5} />
          {/* the wire out of the back */}
          <line x1={PX + PW} y1={y + 27} x2={PX + PW + 30} y2={y + 27} stroke={red ? C.red : '#7d8995'} strokeWidth={4} />
          {/* the hinged cover: open (folded up, thin) or shut over the handle */}
          {!red ? <g transform={`translate(${PX + PW - 160},${y + 6}) scale(1,${lerp(-0.18, 1, shut)})`}>
            <rect x={0} y={0} width={104} height={44} rx={6} fill={rgba('#9fb8cc', 0.5)} stroke="#c9d2da" strokeWidth={2} />
          </g> : null}
          {!red ? <rect x={PX + PW - 164} y={y + 2} width={112} height={6} rx={3} fill="#8a96a2" /> : null}
          {red && hfGlow > 0 ? <rect x={PX - 6} y={y - 6} width={PW + 12} height={RH + 2} rx={9} fill="none" stroke={C.red} strokeWidth={3} opacity={0.5 * hfGlow} /> : null}
        </g>;
      })}
      {/* the hard fault's wire runs down behind the wall into a loop that goes round and round */}
      {wireIn > 0 ? <g opacity={wireIn}>
        <path d={`M ${PX + PW + 30} ${PY + 31} L ${PX + PW + 60} ${PY + 31} L ${PX + PW + 60} ${PY + HANDLES.length * RH + 40} L ${LX + LR + 40} ${PY + HANDLES.length * RH + 40} L ${LX + LR + 40} ${LY - LR - 10}`}
          fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="12 8" pathLength={1} />
        <rect x={LX - LR - 30} y={LY - LR - 30} width={2 * LR + 100} height={2 * LR + 60} rx={12} fill="#14181c" stroke="#56616c" strokeWidth={2} strokeDasharray="10 7" />
        <circle cx={LX} cy={LY} r={LR} fill="none" stroke={C.red} strokeWidth={6} />
        <path d={`M ${LX + LR + 40} ${LY - LR - 10} Q ${LX + LR + 40} ${LY} ${LX + LR} ${LY}`} fill="none" stroke={C.red} strokeWidth={4} />
        {loopOn || S.on('purpose', 30) ? <circle cx={LX + LR * Math.cos(loopA)} cy={LY + LR * Math.sin(loopA)} r={11} fill="#ffe1dd" opacity={loopOn ? 1 : 0.6} /> : null}
      </g> : null}
      {/* the rig, wheeled in, with its sign */}
      {roll > 0 ? <g>
        <Rig x={rigX} y={1000} s={rigS} />
        {[-1.25, 1.25].map(cx => <g key={cx} transform={`translate(${rigX + cx * rigS},${1000 - 0.08 * rigS}) rotate(${wheelA})`}><line x1={-0.07 * rigS} x2={0.07 * rigS} y1={0} y2={0} stroke="#9aa6b2" strokeWidth={2} /></g>)}
        <g transform={`translate(${rigX - 1.2 * rigS},${1000 - 2.3 * rigS}) rotate(${-6 * (1 - roll) + 2})`} opacity={roll}>
          <line x1={0} y1={0} x2={-40} y2={48} stroke="#9aa6b2" strokeWidth={2} /><line x1={0} y1={0} x2={70} y2={48} stroke="#9aa6b2" strokeWidth={2} />
          <rect x={-120} y={48} width={260} height={58} rx={8} fill="#eef0ea" stroke="#9aa3ab" strokeWidth={2} />
          <text x={10} y={88} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill="#20262c">on purpose</text>
        </g>
      </g> : null}
    </svg>
    {S.on('def', 24) ? <Label x={LX} y={LY + LR + 46} anchor="middle" c={C.dim} s={22} o={li(S, 'def', 12, 24)}>default handler</Label> : null}
    <Pane at="hf" x={1150} y={215} w={680} s={30}><b style={{color: '#ff8a80'}}>hard fault</b>: the processor has found something catastrophic</Pane>
    <Pane at="vt" x={1150} y={355} w={680} s={30}>an exception, with its handler in the vector table</Pane>
    <Pane at="outranks" x={1150} y={455} w={680} s={30}>outranks ordinary interrupts</Pane>
    <Pane at="def" x={1150} y={555} w={680} s={30}>default handler: loop forever, or reset</Pane>
    <Illus x={1640} y={975} t="illustration" />
    <H>Love letters from the processor</H>
  </>;
};

// ================================================================ S0402 The monitor on the rig
/** The readings the rig prints: line i, for one run. Illustrative numbers. */
const reading = (run: number, i: number) => `reading ${String(i + 1).padStart(2, ' ')}: ${(20 + rnd(`r${run}-${i}`) * 3).toFixed(1)}`;
export const S0402: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 6, tz: 4.2, dist: 10, pitch: 14, fov: 44, cx: 960, cy: 640});
  const rigX = 1180, rigY = 960, rs = 140;
  // run 1 (trap off) starts at t0; run 2 (trap on) at {on}. A line every 16 frames.
  const run2 = S.on('on');
  const r0 = run2 ? S.at('on', 6) : S.at('t0', 6);
  const divAt = run2 ? S.at('on', 40) : S.at('off', 20);
  const n = Math.max(0, Math.floor((S.f - r0) / 16) + 1);
  const nDiv = Math.max(0, Math.floor((divAt - r0) / 16) + 1); // the division happens as line nDiv is printed
  type L = {t: string; c?: string; wrong?: boolean};
  const lines: L[] = [];
  for (let i = 0; i < n; i++) {
    if (i === nDiv && S.f >= divAt) lines.push({t: 'b = a/c  →  b = 0', c: C.yellow});
    else if (i === nDiv + 1 && !run2 && S.f >= divAt) lines.push({t: 'ratio:      0.0', wrong: true});
    else lines.push({t: reading(run2 ? 2 : 1, i)});
    if (run2 && i === nDiv) break; // the processor stops here
  }
  const vis = lines.slice(-7);
  // the collapse: the picture breaks up, squeezes to a bright line, then a dot, then black
  const cF = run2 ? since(S, divAt + 4) : -1;
  const amt = cF < 0 ? 0 : clamp01(cF / 10) * 0.75;
  const sy = cF < 0 ? 1 : lerp(1, 0.012, smooth(clamp01((cF - 6) / 10)));
  const sx = cF < 0 ? 1 : lerp(1, 0.03, smooth(clamp01((cF - 16) / 8)));
  const dotO = cF < 0 ? 1 : 1 - clamp01((cF - 26) / 8);
  const glow = cF < 6 ? 0 : clamp01((cF - 6) / 6);
  const fxOn = cF >= 0 && cF < 40;
  const lamp = S.on('hard') ? li(S, 'hard', 6) : 0;
  const trap = S.on('on') ? ez(S, 'on', 10) : 0;
  const MX = 1430, MY = 330, MW = 420, MH = 300;
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={40} plates={false} stencils={false} />
    <Layer>
      <Rig x={rigX} y={rigY} s={rs} lamp={lamp} />
      {/* the monitor's arm */}
      <path d={`M ${rigX + 1.2 * rs} ${rigY - 2.2 * rs} L ${MX + 40} ${MY + MH - 10}`} stroke="#56616c" strokeWidth={10} strokeLinecap="round" />
      {/* the trap switch on the base */}
      <g transform={`translate(${rigX - 0.95 * rs},${rigY - 0.62 * rs})`}>
        <rect x={-34} y={-22} width={68} height={44} rx={8} fill="#1b1f24" stroke="#56616c" strokeWidth={2} />
        <rect x={-26 + trap * 26} y={-14} width={26} height={28} rx={5} fill={trap > 0.5 ? C.yellow : '#7d8995'} />
      </g>
    </Layer>
    {S.on('cm') ? <Label x={rigX - 0.95 * rs} y={rigY - 0.62 * rs + 34} anchor="middle" s={22} c={C.dim} o={li(S, 'cm', 12)}>trap bit: {trap > 0.5 ? 'on' : 'off'}</Label> : null}
    {/* the monitor: its bezel stays put; only the picture inside collapses */}
    <div style={{position: 'absolute', left: MX - 14, top: MY - 14, width: MW + 28, height: MH + 28, background: '#2a3037', borderRadius: 14, border: '2px solid #4b5560'}} />
    <Fx x={MX} y={MY} w={MW} h={MH} effects={fxOn && amt > 0 ? [tvSignalOff({amount: amt})] : []}>
      <div style={{position: 'absolute', inset: 0, background: '#050607'}} />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${sx},${sy})`, opacity: dotO, background: glow > 0 ? `rgba(233,250,255,${0.25 + 0.75 * glow})` : '#0c1a17'}}>
        {glow < 1 ? <div style={{position: 'absolute', left: 18, right: 18, bottom: 14, opacity: 1 - glow}}>
          {vis.map((l, i) => <div key={lines.length - vis.length + i} style={{fontFamily: MONO, fontSize: 26, lineHeight: '38px', whiteSpace: 'nowrap', color: l.c ?? '#8ff0c8', position: 'relative'}}>{l.t}
            {l.wrong && S.on('off', 70) ? <div style={{position: 'absolute', left: 0, width: 250, bottom: 2, height: 3, background: C.red, opacity: li(S, 'off', 12, 70)}} /> : null}</div>)}
        </div> : null}
      </div>
    </Fx>
    <Label x={MX + MW / 2} y={MY + MH + 30} anchor="middle" s={20} c={C.dim}>readings: for example</Label>
    <Code x={90} y={215} text={CODE.div0} s={30} hl={S.on('off', 20) && S.f < S.at('on') ? [3] : S.on('on', 40) ? [3] : []} />
    <Pane at="desk" x={90} y={545} w={720} s={28}>desktop: the program is killed by a signal</Pane>
    <Pane at="off" x={90} y={640} w={720} s={28}>Cortex-M, trap off: <span style={{fontFamily: MONO}}>b</span> = {V.div0.off}, and it carries on</Pane>
    <Pane at="on" x={90} y={735} w={720} s={28}>trap on: {V.div0.on} → hard fault</Pane>
    <Illus x={1640} y={975} t="illustration" />
    <H>Divide by zero</H>
  </>;
};

// ================================================================ S0403 Hang it where?
const WIDE: Cam = {tx: 16, tz: -7, dist: 44, pitch: 50, fov: 40, cx: 1265, cy: 590};
const Z0 = sqXZ(...(square(0) as [number, number])) as [number, number];
const BARE = sqXZ(...(V.map.wander[0].square as [number, number])) as [number, number];
const RAMW = sqXZ(...(V.map.wander[1].square as [number, number])) as [number, number];
/** A tag hanging under the drone on a short cord. */
const Carried: React.FC<{pr: Proj; x: number; y: number; z: number; t: string; h?: number; o?: number}> = ({pr, x, y, z, t, h = 40, o = 1}) => {
  const d = pr.p(x, y, z), b = pr.p(x, y - 0.9, z);
  return <g opacity={o}><line x1={d[0]} y1={d[1]} x2={b[0]} y2={b[1] - h} stroke="#e8dcc0" strokeWidth={2} /><TentTag x={b[0]} y={b[1]} h={h} t={t} /></g>;
};
export const S0403: React.FC = () => {
  const S = useS();
  const pr = mkProj(WIDE);
  const home: V3 = [26.5, 3.4, 3.4], overZero: V3 = [Z0[0] + 0.2, 2.2, Z0[1] + 0.6], overBare: V3 = [BARE[0], 2.2, BARE[1] + 0.6];
  const go1 = ez(S, 'zero', 70), go2 = ez(S, 'none', 60);
  let dp: number[] = home;
  if (S.on('none')) dp = along([overZero, [14, 3.4, -8], overBare], go2);
  else if (S.on('zero')) dp = along([home, [8, 3.4, -6], overZero], go1);
  // at square zero the tag is lowered onto a rack bolted shut, and bounces back up
  const t1 = S.on('flash') ? since(S, 'flash') : -1;
  const dip = t1 < 0 ? 0 : t1 < 10 ? t1 / 10 : Math.max(0, 1 - (t1 - 10) / 14) * Math.abs(Math.cos((t1 - 10) / 3));
  const shut = S.on('flash', 8) ? Math.max(0, 1 - since(S, 'flash', 8) / 50) : 0;
  const coneK = S.on('none', 70) ? S.sp('none', 70, {damping: 9, stiffness: 160}) : 0;
  const pulse = S.on('fault') ? 0.5 + 0.5 * Math.cos(since(S, 'fault') / 6) : 0;
  const hl = (k: string) => S.on(k) && !S.on('fault');
  const hlLines = hl('l2') ? [5, 9] : hl('l1') ? [4, 8] : hl('g2') ? [1, 7] : hl('g1') ? [0, 6] : S.on('four') && !S.on('fault') ? [6, 7, 8, 9] : [];
  const zp = pr.p(Z0[0], 0.56, Z0[1]);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={34} />
    <Racks pr={pr} hl={S.on('flash') ? [[0, 0]] : []} />
    <Layer>
      {/* square zero: the rack's bolted lid, flashing when the tag can't go on */}
      {shut > 0 || S.on('fault') ? <g>
        <polygon points={[[-0.42, -0.42], [0.42, -0.42], [0.42, 0.42], [-0.42, 0.42]].map(([a, b]) => pr.p(Z0[0] + a, 0.56, Z0[1] + b).slice(0, 2).join(',')).join(' ')} fill="none" stroke={C.red} strokeWidth={4} opacity={Math.max(shut, pulse * 0.9)} />
      </g> : null}
      <Cone pr={pr} x={BARE[0]} z={BARE[1]} k={coneK} size={1.6} />
      {S.on('fault') ? (() => { const p = pr.p(BARE[0], 0, BARE[1]); return <circle cx={p[0]} cy={p[1] - 20} r={44} fill="none" stroke={C.red} strokeWidth={4} opacity={pulse * 0.8} />; })() : null}
      <Drone pr={pr} x={dp[0]} y={dp[1]} z={dp[2]} k={2.4} spot={[dp[0], dp[2] - 0.4]} />
      <Carried pr={pr} x={dp[0]} y={dp[1] - dip * 0.9} z={dp[2]} t="10" o={1} />
    </Layer>
    {S.on('zero') ? <Label x={zp[0] + 26} y={zp[1] - 150} mono c={C.addr} o={li(S, 'zero', 12, 30)}>address 0</Label> : null}
    {S.on('flash', 8) ? <Label x={zp[0] + 26} y={zp[1] - 98} c={C.text} s={22} o={li(S, 'flash', 10, 8)}>flash: bolted shut</Label> : null}
    {S.on('none', 80) ? (() => { const p = pr.p(BARE[0], 0, BARE[1]); return <Label x={p[0] - 64} y={p[1] - 14} anchor="end" c={C.text} s={22} o={li(S, 'none', 10, 80)}>nothing to hang it on</Label>; })() : null}
    <Code x={60} y={215} text={CODE.null} s={28} hl={hlLines} />
    <Pane at="zero" x={60} y={720} w={560} s={28}><span style={{fontFamily: MONO}}>NULL</span> is address 0: maybe flash, maybe nothing</Pane>
    <Illus x={1640} y={975} t="illustration" />
    <H>Talking to things that aren't there</H>
  </>;
};

// ================================================================ the four tags on the bench, and their strings (S0404, S0405)
const BENCH = {x: 12, z: 7.2};
const tagPos = (i: number): V3 => [BENCH.x - 1.5 + i, 1.5, BENCH.z];

// ================================================================ S0404 Pause: which one is worst?
export const S0404: React.FC = () => {
  const S = useS();
  const BX = 1180, BY = 900, bs = 150;
  const WL = CODE.writes.split('\n');
  return <>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <defs><radialGradient id="lamp4" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stopColor="#f4f7fa" stopOpacity={0.12} /><stop offset="1" stopColor="#f4f7fa" stopOpacity={0} /></radialGradient></defs>
      <ellipse cx={BX} cy={BY - 200} rx={700} ry={420} fill="url(#lamp4)" />
      <Bench x={BX} y={BY} s={bs} w={5.6}>
        {[0, 1, 2, 3].map(i => { const k = clamp01(S.sp('t0', 8 + i * 7) * 1.4); const x = -2.1 + i * 1.4;
          return <g key={i} opacity={k}>
            {/* the string: from the tag, over the bench's front edge and off the bottom of the frame */}
            <path d={`M ${x + 0.3} 0 C ${x + 0.5} 0.05, ${x + 0.45} 0.2, ${x + 0.42 + i * 0.05} 3.4`} fill="none" stroke="#e8dcc0" strokeWidth={0.035} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ez(S, 'zero', 30, i * 5)} />
          </g>; })}
      </Bench>
      {[0, 1, 2, 3].map(i => { const k = clamp01(S.sp('t0', 8 + i * 7) * 1.4); const x = BX + (-2.1 + i * 1.4) * bs;
        return <TentTag key={i} x={x} y={BY - 1.5 * bs} h={70} t={String(i + 1)} o={k} />; })}
    </svg>
    <Code x={100} y={215} text={CODE.writes} s={30} extra={Object.fromEntries(WL.map((_, i) => [i, <span key={i} style={{position: 'absolute', left: -52, top: 2, fontFamily: MONO, fontWeight: 800, fontSize: 26, color: '#1b1d20', background: C.yellow, borderRadius: 8, padding: '0 8px'}}>{i + 1}</span>]))}
      style={{paddingLeft: 70}} />
    <Pane at="zero" x={100} y={470} w={960} s={32}>Three of these write to address zero. Which one doesn't? Why is it the worst?</Pane>
    <Ring x={1700} y={330} r={90} />
    <Illus x={1640} y={975} t="illustration" />
    <H>Pause: which one is worst?</H>
  </>;
};

// ================================================================ S0405 The string that won't lie still
export const S0405: React.FC = () => {
  const S = useS();
  const near: Cam = {tx: 12, tz: 5.5, dist: 9, pitch: 24, fov: 44, cx: 1150, cy: 640};
  const far: Cam = {tx: 13.5, tz: -6, dist: 40, pitch: 46, fov: 40, cx: 1200, cy: 560};
  const camT = ez(S, 'glob', 70, -10);
  const pr = mkProj(camMix(near, far, camT));
  // three strings run to square zero; the fourth's far end wanders, settling once on bare concrete, once in the RAM bay
  const draw = ez(S, 't0', 60, 6);
  const start: [number, number] = [9.5, -3.5]; // where the fourth first lies (whatever was on the stack)
  const w1 = S.at('stack', 20), s1 = S.at('nothing', 10), w2 = S.at('nothing', 60), s2 = S.at('real', 10);
  let end: [number, number] = start, moving = 0;
  if (S.f >= w2) { const t = clamp01((S.f - w2) / (s2 - w2)); end = along([BARE, [21, -12], [17, -3], RAMW], t) as [number, number]; moving = Math.sin(Math.PI * t); }
  else if (S.f >= w1) { const t = clamp01((S.f - w1) / (s1 - w1)); end = along([start, [14, -12], [28, -13], [30, -3], BARE], t) as [number, number]; moving = Math.sin(Math.PI * t); }
  const coneK = S.f >= s1 ? S.sp(s1, 0, {damping: 9, stiffness: 160}) : 0;
  const changed = S.f >= s2 + 8;
  const ep = pr.p(end[0], 0, end[1]);
  // the noise only works where the far end is: a fixed window over the bays, used once the camera has settled
  const FX = 0, FY = 0, FW = 1920, FH = 1080; // the whole frame, so the string is never cut and its end never leaves the window
  const fxOn = moving > 0.02 && S.on('glob', 70);
  const strength = 30 * moving;
  const fourth = <PtrString pr={pr} a={tagPos(3)} b={[end[0], 0, end[1]]} p={draw} c="#f3e2b8" w={0.06} />;
  const rp = pr.p(RAMW[0], 0, RAMW[1]);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={camT < 0.5 ? 60 : 34} />
    <Racks pr={pr} />
    <Layer>
      {[0, 1, 2].map(i => <PtrString key={i} pr={pr} a={tagPos(i)} b={[Z0[0] + (i - 1) * 0.15, 0, Z0[1] + 0.2]} p={draw} w={0.06} />)}
      {!fxOn ? fourth : null}
      <Crate pr={pr} x={RAMW[0]} z={RAMW[1]} w={0.7} h={0.5} d={0.7} />
      <Cone pr={pr} x={BARE[0]} z={BARE[1]} k={coneK} size={1.4} />
    </Layer>
    {fxOn ? <Fx x={FX} y={FY} w={FW} h={FH} effects={[noiseDisplacement({center: [clamp01((ep[0] - FX) / FW), clamp01((ep[1] - FY) / FH)], radius: 0.13, strength, seed: 7, grainSize: 10})]}>
      <svg width={FW} height={FH} style={{position: 'absolute', inset: 0, overflow: 'visible'}}><g transform={`translate(${-FX},${-FY})`}>{fourth}</g></svg>
    </Fx> : null}
    <Layer>
      {/* the bench and the tags, in front of everything */}
      {(() => { const b = pr.p(BENCH.x, 0, BENCH.z); return <Bench x={b[0]} y={b[1]} s={b[2]} w={5} />; })()}
      {[0, 1, 2, 3].map(i => { const t = tagPos(i); const p = pr.p(t[0], t[1], t[2]); return <TentTag key={i} x={p[0]} y={p[1]} h={Math.max(30, 0.5 * p[2])} t={String(i + 1)} />; })}
      {(() => { const h = Math.max(30, 0.5 * rp[2]); return <TentTag x={rp[0]} y={rp[1] - 0.5 * rp[2]} h={h} t={changed ? '10' : String(V.map.live)} />; })()}
    </Layer>
    {S.on('real') ? <Label x={rp[0] + 40} y={rp[1] - 20} s={20} c={C.dim} o={li(S, 'real', 12)}>for example</Label> : null}
    <Pane at="glob" x={60} y={215} w={640} s={28}><span style={{fontFamily: MONO, color: C.yellow}}>global_ptr_uninitialized</span>: a global, so it starts at 0</Pane>
    <Pane at="stack" x={60} y={325} w={640} s={28}><span style={{fontFamily: MONO, color: C.yellow}}>ptr_uninitialized</span>: whatever was left on the stack</Pane>
    <Pane at="worse" x={60} y={435} w={640} s={32}><b>It may work. Sometimes.</b></Pane>
    <Illus x={1640} y={975} t="illustration" />
    <H>Answer: the one that might work</H>
  </>;
};
