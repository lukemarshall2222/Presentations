// S4 spin a little first
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, Arena, Skater, SkaterDefs, Guards, Panel, DressRoom,
  RK, O, TH, MEAS, mix, cl01, seg, smooth, monoStack} from '../world';
import {Illus, Note} from '../series';
import {RustCard, rustGeom} from '../rustkit';
import {rnd} from '../kit';
import {Stage3D, project, V3} from '../lib3d';
import * as code from '../code';

// ------------------------------------------------------------------ S0401 loops at the gate (three.js)
const LOOPC: V3 = [1.25, 0.01, -1.05], LR = 0.42;
export const S0401: React.FC = () => {
  const S = useS();
  const s1 = S.at('spin'), s2 = S.at('short');
  const run2 = S.f >= s2;
  let n: number, pos: V3, gate = 0, phase: 'wait' | 'loop' | 'gate' | 'door' = 'wait';
  if (!run2) {
    const k = S.f - s1;
    n = k < 0 ? 0 : Math.min(23, (k / 70) * 23);
    if (k < 0) { const a = seg(S.f, 0, s1); pos = [mix(5.5, LOOPC[0] + LR, smooth(a)), 0, mix(0.8, LOOPC[2], smooth(a))]; }
    else if (n < 23) { const th = 2 * Math.PI * n; pos = [LOOPC[0] + Math.cos(th) * LR, 0, LOOPC[2] + Math.sin(th) * LR]; phase = 'loop'; }
    else { const q = smooth(seg(k, 70, 100)); pos = [mix(LOOPC[0] + LR, 0, q), 0, mix(LOOPC[2], -2.7, q)]; phase = 'gate'; }
    gate = n >= 23 ? seg(k, 66, 76) : 0;
  } else {
    const k = S.f - s2;
    n = Math.min(100, (k / 110) * 100);
    if (n < 100) { const th = 2 * Math.PI * n; pos = [LOOPC[0] + Math.cos(th) * LR, 0, LOOPC[2] + Math.sin(th) * LR]; phase = 'loop'; }
    else { const q = smooth(seg(k, 112, 150)); pos = [mix(LOOPC[0] + LR, 4.2, q), 0, mix(LOOPC[2], -2.3, q)]; phase = 'door'; }
  }
  const grooves = Math.floor(n);
  const P: V3 = [0.9, 1.7, 3.3], L: V3 = [1.2, 0.15, -1.4];
  const rings = useMemo(() => Array.from({length: 100}, (_, i) => ({dx: (rnd('gx' + i) - 0.5) * 0.06, dz: (rnd('gz' + i) - 0.5) * 0.06, r: LR + (rnd('gr' + i) - 0.5) * 0.04})), []);
  const [cx, cy] = project([LOOPC[0], 0.9, LOOPC[2]], P, L, 40, 1720, 500);
  const [dx, dy] = project([4.2, 1.25, -2.05], P, L, 40, 1720, 500);
  const ang = Math.atan2(pos[2] - LOOPC[2], pos[0] - LOOPC[0]);
  return <>
    <Arena light={[50, 30]} />
    <div style={{position: 'absolute', left: 100, top: 130, width: 1720, height: 500, borderRadius: 18, overflow: 'hidden'}}>
      <Stage3D p={P} look={L} fov={40} w={1720} h={500}>
        <color attach="background" args={['#12151b']} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 12]} /><meshStandardMaterial color="#cfe4f4" roughness={0.18} metalness={0.05} /></mesh>
        {/* the boards, with a gate at x = 0 and the dressing-room doorway at x = 4.2 */}
        {[[-4.1, 7.6], [2.35, 3.1], [6.4, 3.8]].map(([x, w], i) => <group key={i}>
          <mesh position={[x, 0.45, -2.1]} castShadow receiveShadow><boxGeometry args={[w, 0.9, 0.14]} /><meshStandardMaterial color="#4a5366" roughness={0.6} /></mesh>
          <mesh position={[x, 0.93, -2.1]}><boxGeometry args={[w, 0.08, 0.2]} /><meshStandardMaterial color={RK.rail} /></mesh>
        </group>)}
        <group position={[-0.4, 0, -2.1]} rotation={[0, -gate * 1.5, 0]}><mesh position={[0.4, 0.45, 0]}><boxGeometry args={[0.8, 0.86, 0.1]} /><meshStandardMaterial color="#5d6880" /></mesh></group>
        <mesh position={[4.2, 0.6, -2.2]}><boxGeometry args={[1.1, 1.2, 0.05]} /><meshStandardMaterial color="#0a0b0e" /></mesh>
        {rings.slice(0, grooves).map((g, i) => <mesh key={i} position={[LOOPC[0] + g.dx, 0.006, LOOPC[2] + g.dz]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[g.r - 0.006, g.r + 0.006, 64]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.4} toneMapped={false} /></mesh>)}
        <group position={pos} rotation={[0, phase === 'loop' ? -ang - Math.PI / 2 : phase === 'gate' ? Math.PI / 2 : phase === 'door' ? 0.4 : Math.PI, 0]}>
          <mesh position={[0, 0.16, 0]} castShadow><cylinderGeometry args={[0.2, 0.22, 0.3, 32]} /><meshStandardMaterial color={TH.B} roughness={0.45} /></mesh>
          <mesh position={[0, 0.36, 0]} castShadow><sphereGeometry args={[0.12, 24, 16]} /><meshStandardMaterial color={TH.B} roughness={0.4} /></mesh>
          {[-0.09, 0.09].map(z => <mesh key={z} position={[0, 0.01, z]}><boxGeometry args={[0.5, 0.02, 0.02]} /><meshStandardMaterial color="#d8dee6" metalness={0.8} roughness={0.2} /></mesh>)}
        </group>
      </Stage3D>
      <Lbl x={dx - 120} y={dy - 46} w={240} s={24} wt={700} c={C.dim} center>dressing room</Lbl>
    </div>
    <Lbl x={140} y={210} w={300} s={64} wt={800} c={C.gold} mono o={S.lin('spin', 10)}>{Math.max(0, Math.floor(n))}</Lbl>
    <Lbl x={140} y={290} w={320} s={26} wt={700} c={C.dim} o={S.lin('spin', 10)}>spins</Lbl>
    <Lbl x={140} y={150} w={900} s={30} wt={700} c={C.green} o={!run2 && n >= 23 ? 1 : 0}>spin 23: the gate opens, straight through</Lbl>
    <Lbl x={140} y={150} w={900} s={30} wt={700} c={RK.coral} o={run2 && n >= 100 ? 1 : 0}>spin 100: give up, go and sleep</Lbl>
    <Lbl x={140} y={150} w={900} s={30} wt={700} c={C.dim} o={run2 && n < 100 ? 1 : 0}>second try: the gate stays shut</Lbl>
    <Illus x={1600} y={150} t="illustration" />
    <RustCard code={code.MS_LOCK} x={100} y={650} s={26} at="lock" hl={[{line: 1, at: 'lock', color: O.acq}, {line: 3, at: 'lock', d: 30}]} />
    <Lbl x={1360} y={680} w={460} s={30} wt={700} c={C.text} o={S.lin('short', 12, 20)}>spin a little, then sleep</Lbl>
    <Lbl x={1360} y={730} w={460} s={26} wt={600} c={C.dim} o={S.lin('lock', 12, 20)}>the fast path: one compare-and-exchange, as before</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0402 look, don't rattle (SVG)
export const S0402: React.FC = () => {
  const S = useS();
  const P0: [number, number] = [1510, 230];
  const W3: [number, number][] = [[1290, 640], [1510, 700], [1730, 640]];
  const pl = S.at('plain'), tw = S.at('two');
  const twoPhase = S.f >= tw && S.f < pl;
  // the rattle: each rattle snatches the panel towards skater 0 and back; three rattles
  const rk = S.f - pl;
  const rp = rk >= 0 && rk < 120 ? Math.max(0, Math.sin(Math.PI * ((rk % 40) / 40))) : 0;
  const px = mix(P0[0], W3[0][0] + 40, rp * 0.65), py = mix(P0[1], 420, rp * 0.65);
  const newcomer = smooth(seg(S.f, tw + 6, tw + 70));
  const nx = mix(1900, 1600, seg(newcomer, 0, 0.4)), ny = mix(780, 980, seg(newcomer, 0.4, 1));
  return <>
    <Arena light={[75, 35]} />
    <RustCard code={code.MS_CONTENDED} x={100} y={130} s={26} at={0} hl={[{line: 3, at: 'one', out: 'plain'}, {line: 5, at: 'one', out: 'plain', color: C.blue}, {line: 3, at: 'plain', color: C.green, out: 'hundred'},
      {line: 8, at: 'plain', d: 130}, {line: 12, at: 'plain', d: 170, color: RK.rose}, {line: 3, at: 'hundred', color: C.gold, from: 43, to: 46}]} />
    <Sv>
      <SkaterDefs />
      <rect x={1180} y={760} width={680} height={20} rx={4} fill={RK.board} />
      <rect x={1180} y={754} width={680} height={8} fill={RK.rail} />
      <rect x={1470} y={754} width={80} height={26} fill={RK.rubber} />
      <rect x={1570} y={744} width={110} height={14} rx={3} fill="#5b6474" />
      <Guards x={1625} y={738} s={0.9} o={twoPhase ? S.lin('two', 8) : 0} />
      {W3.map((w, i) => {
        const broke = i > 0 && rp > 0.15;
        return <g key={i}>
          <line x1={w[0]} y1={w[1] - 30} x2={broke ? mix(w[0], px, 0.45) : px} y2={broke ? mix(w[1] - 30, py + 60, 0.45) : py + 70} stroke={i === 0 && rp > 0 ? RK.coral : C.blue} strokeWidth={3} strokeDasharray="8 8" opacity={S.lin('one', 10) * (broke ? 0.35 : 0.9)} />
          {broke ? <Tx x={w[0]} y={w[1] - 44} s={24} w={700} c={RK.coral}>lost sight</Tx> : null}
          <Skater x={w[0] + (i === 0 ? Math.sin(rk * 0.9) * 6 * rp : 0)} y={w[1]} c={[TH.B, TH.C, TH.D][i]} a={-90} r={26} />
        </g>;
      })}
      {twoPhase ? <Skater x={nx} y={ny} c={TH.A} a={newcomer < 0.4 ? 180 : 90} r={26} /> : null}
      {twoPhase ? <Tx x={1640} y={850} s={26} w={700} c={RK.rose} o={seg(newcomer, 0.35, 0.5)} a="start">skips the spinning</Tx> : null}
      <rect x={1450} y={990} width={140} height={14} fill={RK.wall} opacity={twoPhase ? 1 : 0.6} />
      <Tx x={1520} y={980} s={24} w={700} c={C.dim}>dressing room ↓</Tx>
    </Sv>
    <Panel x={px - 100} y={py} w={200} label="state" v={twoPhase ? 2 : 1} c={twoPhase ? RK.rose : RK.led} />
    <Lbl x={1190} y={890} w={640} s={26} wt={700} c={RK.coral} center o={rk >= 0 && rk < 130 ? S.lin('plain', 10, 10) : 0}>compare-and-exchange: grabs the cache line</Lbl>
    <Lbl x={1190} y={890} w={640} s={26} wt={700} c={C.blue} center o={S.lin('one', 10) * (rk >= 0 && rk < 130 ? 0 : 1) * (twoPhase ? 0 : 1)}>a plain load: everyone can look</Lbl>
    <Lbl x={100} y={826} w={1060} s={26} wt={600} c={C.dim} o={S.lin('hundred', 12)}><span style={{fontFamily: monoStack(MONO), color: C.orange}}>#[cold]</span> on lock_contended tells the compiler it's the rare path; <span style={{fontFamily: monoStack(MONO), color: C.orange}}>#[inline]</span> may help small methods (not used here)</Lbl>
    <Lbl x={100} y={920} w={1060} s={26} wt={600} c={C.dim} o={S.lin('hundred', 12, 30)}>the standard library's Linux mutex, rustc 1.98.1: 100 spins (checked in its machine code)</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0403 twelve pairs (D3 dot plot)
const THREE3 = [131, 147, 140, 143, 142, 139, 130, 135, 122, 150, 146, 138];
const SPIN = [160, 166, 168, 151, 165, 160, 155, 164, 160, 154, 156, 161];
export const S0403: React.FC = () => {
  const S = useS();
  const x = d3.scaleLinear().domain([100, 180]).range([920, 1700]);
  const y = d3.scaleBand<number>().domain(d3.range(12)).range([170, 870]).padding(0.2);
  const t0 = S.at('three'), t1 = S.at('pairs');
  const lost = S.lin('lost', 12);
  return <>
    <Arena light={[60, 40]} />
    <RustCard code={code.BENCH4_SCOPE} x={100} y={140} s={28} at={0} hl={[{line: 1, at: 'four'}]} />
    <Lbl x={100} y={600} w={760} s={30} wt={700} c={RK.coral} o={S.lin('two', 12)}>two states, ten runs: 4.23–5.10 s</Lbl>
    <Lbl x={100} y={650} w={760} s={30} wt={700} c={C.text} o={S.lin('three', 12)}>twelve interleaved pairs:</Lbl>
    <Lbl x={100} y={694} w={760} s={30} wt={700} c={C.text} o={S.lin('three', 12)}>three states 122–150 ms</Lbl>
    <Lbl x={100} y={738} w={760} s={30} wt={700} c={C.orange} o={S.lin('sixty', 12)}>spinning 150–168 ms</Lbl>
    <Lbl x={100} y={800} w={760} s={32} wt={800} c={C.orange} o={lost}>spinning slower in 12 of 12</Lbl>
    <Note x={100} y={870} w={760} at="four" d={20}>{MEAS}; every run counted all 20,000,000</Note>
    <Sv>
      <line x1={x(100)} y1={890} x2={x(180)} y2={890} stroke={C.dim} strokeWidth={3} />
      {[100, 120, 140, 160, 180].map(t => <g key={t}><line x1={x(t)} y1={170} x2={x(t)} y2={890} stroke={C.line} strokeWidth={1.5} opacity={0.6} /><Tx x={x(t)} y={928} s={26} f={MONO} c={C.dim}>{t}</Tx></g>)}
      <Tx x={x(180) + 44} y={928} s={26} c={C.dim} a="start">ms</Tx>
      {THREE3.map((a, i) => {
        const f0 = mix(t0, t1, i / 12), pa = S.ease(f0, 10), pb = S.ease(f0, 10, 8);
        const yy = y(i)! + y.bandwidth() / 2;
        return <g key={i} opacity={pa > 0 ? 1 : 0}>
          <Tx x={895} y={yy + 9} s={24} c={C.dim} a="end">pair {i + 1}</Tx>
          {pb > 0 ? <line x1={x(a)} y1={yy} x2={mix(x(a), x(SPIN[i]), pb)} y2={yy} stroke={lost > 0 ? C.orange : C.dim} strokeWidth={lost > 0 ? 5 : 3} opacity={0.5 + 0.5 * lost} /> : null}
          <circle cx={x(a)} cy={yy - (1 - pa) * 30} r={13} fill={C.text} />
          {pb > 0 ? <circle cx={x(SPIN[i])} cy={yy - (1 - pb) * 30} r={13} fill={C.orange} /> : null}
          {lost > 0 && pb > 0 ? <polygon points={`${x(SPIN[i]) - 26},${yy - 8} ${x(SPIN[i]) - 14},${yy} ${x(SPIN[i]) - 26},${yy + 8}`} fill={C.orange} opacity={lost} /> : null}
        </g>;
      })}
      {S.on('two') ? <g opacity={S.lin('two', 12)}>
        <line x1={x(180) - 10} y1={140} x2={x(180) + 90} y2={140} stroke={RK.coral} strokeWidth={6} />
        <polygon points={`${x(180) + 104},140 ${x(180) + 84},128 ${x(180) + 84},152`} fill={RK.coral} />
        <Tx x={x(180) - 20} y={148} s={28} w={700} c={RK.coral} a="end">two states: 4.2–5.1 s, off the axis</Tx>
      </g> : null}
      <circle cx={940} cy={980} r={11} fill={C.text} /><Tx x={960} y={988} s={26} c={C.text} a="start">three states</Tx>
      <circle cx={1180} cy={980} r={11} fill={C.orange} /><Tx x={1200} y={988} s={26} c={C.orange} a="start">spinning</Tx>
    </Sv>
  </>;
};

// ------------------------------------------------------------------ S0404 the order keeps changing (D06 Race, D3)
const LIMITS = ['no spinning', '10', '100', '1,000', '10,000'];
const RUNS = [[124.7, 138.6, 148.3, 142.5, 192.4], [125.8, 130.3, 125.1, 155.5, 164.4], [111.8, 151.5, 153.4, 156.7, 140.7], [105.4, 137.9, 159.7, 137.6, 160.2], [134.8, 138.4, 153.2, 176.0, 167.3]];
const CPU = [275, 299, 342, 353, 404];
const BCOL = [C.text, C.teal, C.blue, C.violet, C.orange];
export const S0404: React.FC = () => {
  const S = useS();
  const r0 = S.at('run'), r1 = S.at('cpu') - 10, T = (r1 - r0) / 5;
  const val = (i: number, fr: number) => {
    const k = Math.floor((fr - r0) / T);
    if (fr < r0) return 0;
    const kk = Math.min(4, k), u = Math.min(1, ((fr - r0) - kk * T) / (T * 0.45));
    const prev = kk === 0 ? 0 : RUNS[kk - 1][i];
    return mix(prev, RUNS[kk][i], smooth(u));
  };
  const rankAt = (i: number, fr: number) => LIMITS.filter((_, j) => { const a = val(j, fr), b = val(i, fr); return a < b || (a === b && j < i); }).length;
  const x = d3.scaleLinear().domain([0, 200]).range([0, 800]);
  const band = 104, top = 170;
  const stage = Math.max(0, Math.min(4, Math.floor((S.f - r0) / T)));
  const cpuP = S.ease('cpu', 30);
  return <>
    <Arena light={[50, 40]} />
    <Lbl x={100} y={130} w={1000} s={32} wt={700} o={S.lin('limits', 12)}>spin limit, four threads, wall time</Lbl>
    <Lbl x={1460} y={130} w={360} s={40} wt={800} c={C.gold} right o={S.lin('run', 10)}>{S.f >= r0 ? `run ${stage + 1} of 5` : ''}</Lbl>
    <Sv>
      {LIMITS.map((n, i) => {
        const r = d3.mean(d3.range(-6, 7), o => rankAt(i, S.f + o))!;
        const yy = top + 20 + r * band, v = val(i, S.f);
        return <g key={n} opacity={S.lin('limits', 10, i * 4)}>
          <Tx x={330} y={yy + 44} s={30} w={700} c={BCOL[i]} a="end">{n}</Tx>
          <rect x={360} y={yy + 6} width={Math.max(4, x(v))} height={56} rx={10} fill={rgba(BCOL[i], 0.85)} />
          {v > 0 ? <Tx x={380 + x(v)} y={yy + 46} s={28} f={MONO} w={700} c={C.dim} a="start">{v.toFixed(1)} ms</Tx> : null}
          {cpuP > 0 ? <g><rect x={360} y={yy + 68} width={x(CPU[i] / 2.2) * cpuP} height={12} rx={6} fill={RK.coral} opacity={0.85} />
            <Tx x={370 + x(CPU[i] / 2.2) * cpuP} y={yy + 88} s={24} w={700} c={RK.coral} a="start" o={cpuP}>CPU {CPU[i]} ms</Tx></g> : null}
        </g>;
      })}
    </Sv>
    <div style={{position: 'absolute', left: 1300, top: 230, width: 520}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 8}}>wall time, ms, by spin limit</div>
      <div style={{fontFamily: monoStack(MONO), fontSize: 24, lineHeight: 1.5, color: C.text, marginBottom: 6, whiteSpace: 'pre'}}>{['0', '10', '100', '1,000', '10,000'].map(v => v.padStart(7, ' ')).join('')}</div>
      {RUNS.map((row, k) => <div key={k} style={{fontFamily: monoStack(MONO), fontSize: 24, lineHeight: 1.5, whiteSpace: 'pre', color: k === stage && S.f >= r0 ? C.gold : C.dim, opacity: S.f >= r0 + k * T ? 1 : 0.15}}>
        {row.map(v => v.toFixed(1).padStart(7, ' ')).join('')}</div>)}
    </div>
    <Lbl x={360} y={730} w={900} s={26} wt={600} c={RK.coral} o={cpuP}>coral strips: processor time, averaged over the five runs</Lbl>
    <Lbl x={100} y={810} w={1700} s={34} wt={800} c={C.gold} o={S.lin('depends', 12)}>whether spinning helps depends on the hardware, the operating system and the workload</Lbl>
    <Lbl x={100} y={870} w={1700} s={34} wt={800} c={C.text} o={S.lin('measure', 12)}>no single right number: measure it, where it runs</Lbl>
    <Note x={100} y={940} w={1700} at="run">{MEAS}; five runs, each running all five limits in turn</Note>
  </>;
};
