// S5 a condition variable
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {C, FONT, MONO, HAND, rgba, useS, Sv, Tx, Lbl, Cd, Draw, Arena, Skater, SkaterDefs, Booth, Panel, Sleeper, Zz, Stopwatch, BenchSide,
  RK, O, TH, mix, cl01, seg, smooth, fmt, gen, RP, MEAS} from '../world';
import {Illus, Note} from '../series';
import {RustCard, TerminalCard} from '../rustkit';
import {Stage3D, useFontsReady, textTexture, drawTexture, project, THREE, V3} from '../lib3d';
import * as code from '../code';

const PEN = '#c9cfda';
const sk = (seed: number, o: Record<string, any> = {}) => ({seed, stroke: PEN, strokeWidth: 3, roughness: 1.5, bowing: 1.1, ...o});

// ------------------------------------------------------------------ S0501 sketch of a missed call (Rough.js)
export const S0501: React.FC = () => {
  const S = useS();
  const D = useMemo(() => ({
    ice: gen.rectangle(120, 520, 170, 360, sk(1, {fill: rgba(RK.ice, 0.4), fillStyle: 'hachure', hachureGap: 16, hachureAngle: -30, fillWeight: 1.5})),
    boardA: gen.line(300, 520, 300, 640, sk(2)), boardB: gen.line(300, 760, 300, 880, sk(3)),
    corrA: gen.line(300, 640, 1300, 640, sk(4)), corrB: gen.line(300, 760, 1300, 760, sk(5)),
    room: gen.linearPath([[1300, 640], [1300, 520], [1760, 520], [1760, 900], [1300, 900], [1300, 760]], sk(6)),
    bench: gen.rectangle(1400, 830, 300, 40, sk(7, {fill: rgba(RK.woodL, 0.55), fillStyle: 'hachure', hachureGap: 9})),
    sign: gen.rectangle(330, 545, 250, 70, sk(8)), signPost: gen.line(455, 615, 455, 640, sk(9)),
    booth: gen.rectangle(745, 530, 120, 70, sk(10)), mast: gen.line(805, 530, 805, 506, sk(11)),
    lamp: gen.circle(805, 492, 28, sk(12)),
    lampOn: gen.circle(805, 492, 30, sk(13, {stroke: RK.coral, fill: RK.coral, fillStyle: 'cross-hatch', hachureGap: 5})),
    rays: [0, 1, 2, 3, 4].map(k => { const a = -Math.PI * (0.15 + k * 0.175); return gen.line(805 + Math.cos(a) * 26, 492 + Math.sin(a) * 26, 805 + Math.cos(a) * 60, 492 + Math.sin(a) * 60, sk(30 + k, {stroke: RK.coral})); }),
    skater: gen.circle(0, 0, 62, sk(20, {stroke: '#f3c3a5', fill: TH.A, fillStyle: 'hachure', hachureGap: 7})),
    key: gen.linearPath([[-14, 0], [14, 0], [14, 8], [8, 8]], sk(21, {stroke: C.gold, strokeWidth: 3.5})),
    keyRing: gen.circle(-20, 0, 16, sk(22, {stroke: C.gold, strokeWidth: 3.5})),
    hook: gen.line(286, 600, 300, 600, sk(23)),
    lost: gen.line(1430, 742, 1570, 736, sk(24, {stroke: RK.coral})),
  }), []);
  const draw = (i: number) => S.lin(0, 22, 4 + i * 6);
  const M = S.at('missing');
  const K0 = M, W0 = M + 14, W1 = Math.min(S.dur - 70, M + 150);
  const keyP = S.ease(K0, 14);
  const wp = smooth(seg(S.f, W0, W1));
  const sx = wp < 0.78 ? mix(380, 1300, wp / 0.78) : mix(1300, 1550, (wp - 0.78) / 0.22);
  const sy = wp < 0.78 ? 700 : mix(700, 790, (wp - 0.78) / 0.22);
  const L0 = Math.round(W0 + 0.36 * (W1 - W0));
  const flash = S.f >= L0 && S.f < L0 + 34 ? 1 : 0;
  const ringP = seg(S.f, L0, L0 + 34);
  const asleep = S.f >= W1;
  const look = S.lin(0, 12, 70) * (1 - S.lin(M, 8));
  // key: in the skater's hand, then hung back on the hook by the gate
  const kx = mix(sx + 42, 300, keyP), ky = mix(sy - 34, 604, keyP);
  const hi = (cue: string) => S.on(cue) ? C.gold : C.text;
  return <>
    <Arena light={[45, 45]} />
    <Lbl x={120} y={130} w={1600} s={40} wt={800} c={C.text}>a condition variable: wait until the data is what you need</Lbl>
    <Lbl x={120} y={210} w={1600} s={30} wt={600} o={S.lin(0, 12, 20)}><Cd c={C.blue}>wait(guard)</Cd>: <span style={{color: hi('unlock')}}>unlock</span>, <span style={{color: hi('sleeps')}}>sleep until signalled</span>, <span style={{color: hi('relock')}}>lock again</span></Lbl>
    <Lbl x={120} y={266} w={1600} s={30} wt={600} o={S.lin('one', 12)}><Cd c={C.blue}>notify_one</Cd>: one waiting thread<span style={{opacity: S.lin('all', 12)}}>   ·   <Cd c={C.blue}>notify_all</Cd>: all of them</span></Lbl>
    <Lbl x={120} y={322} w={1600} s={28} wt={600} c={C.dim} o={S.lin('reason', 12)}>and it may wake for no reason: a spurious wake-up</Lbl>
    <Lbl x={120} y={378} w={1600} s={30} wt={700} c={RK.coral} o={S.lin('missing', 12)}>the hard part: a signal after the unlock, before the sleep, must not be lost</Lbl>
    <Sv>
      <RP d={D.ice} t={draw(0)} />
      <RP d={D.boardA} t={draw(1)} /><RP d={D.boardB} t={draw(1)} />
      <RP d={D.corrA} t={draw(2)} /><RP d={D.corrB} t={draw(2)} />
      <RP d={D.room} t={draw(3)} /><RP d={D.bench} t={draw(4)} />
      <RP d={D.sign} t={draw(4)} /><RP d={D.signPost} t={draw(4)} />
      <RP d={D.booth} t={draw(5)} /><RP d={D.mast} t={draw(5)} /><RP d={D.lamp} t={draw(5)} />
      <RP d={D.hook} t={draw(2)} />
      <Tx x={205} y={710} s={30} f={HAND} c={PEN} o={draw(0)}>ice</Tx>
      <Tx x={455} y={592} s={30} f={HAND} c={PEN} o={draw(4)}>ice: not ready</Tx>
      <Tx x={805} y={578} s={30} f={HAND} c={PEN} o={draw(5)}>PA</Tx>
      <Tx x={1530} y={570} s={28} f={HAND} c={PEN} o={draw(3)}>dressing room</Tx>
      {look > 0 ? <line x1={sx} y1={sy - 30} x2={440} y2={620} stroke={C.gold} strokeWidth={3} strokeDasharray="8 8" opacity={look} /> : null}
      {flash ? <g><RP d={D.lampOn} />{D.rays.map((r, i) => <RP key={i} d={r} />)}
        <Tx x={890} y={478} s={34} f={HAND} c={RK.coral} a="start">ice ready!</Tx></g> : null}
      {ringP > 0 && ringP < 1 ? <circle cx={805} cy={492} r={30 + 560 * ringP} fill="none" stroke={RK.coral} strokeWidth={3} strokeDasharray="10 12" opacity={0.8 * (1 - ringP)} /> : null}
      {S.f >= L0 + 10 && S.f < W1 ? <Tx x={sx} y={sy + 70} s={26} f={HAND} c={C.dim} o={seg(S.f, L0 + 10, L0 + 20)}>(not listening)</Tx> : null}
      <g transform={`translate(${sx},${sy})`} opacity={S.lin(0, 14, 30)}>
        <RP d={D.skater} />
        {asleep ? <g><path d="M-16,-4 q6,6 12,0 M6,-4 q6,6 12,0" fill="none" stroke="#1a1d24" strokeWidth={3} /></g>
          : <g><circle cx={-10} cy={-6} r={3.5} fill="#1a1d24" /><circle cx={12} cy={-6} r={3.5} fill="#1a1d24" /></g>}
      </g>
      <g transform={`translate(${kx},${ky})`} opacity={S.lin(0, 14, 30)}><RP d={D.key} /><RP d={D.keyRing} /></g>
      {asleep ? <Zz x={sx + 44} y={sy - 30} f={S.f} seed="s501" /> : null}
      {S.f >= W1 + 8 ? <g opacity={seg(S.f, W1 + 8, W1 + 20)}><Tx x={1500} y={728} s={44} f={HAND} c={RK.coral}>lost</Tx><RP d={D.lost} /></g> : null}
    </Sv>
    <Illus x={1560} y={462} t="illustration" at={0} d={30} />
  </>;
};

// ------------------------------------------------------------------ S0502 the call number (three.js)
const usePanelTex = (v: string, ready: boolean, c = '#eaf4ff') => useMemo(() => ready ? textTexture([v], {size: 150, w: 512, h: 256, x: 256, y0: 132, align: 'center', color: c, bg: '#060709', weight: 700}) : null, [v, ready, c]);
const useLabelTex = (v: string, ready: boolean, c = '#a3a9b6') => useMemo(() => ready ? textTexture([v], {size: 60, w: 512, h: 96, x: 256, y0: 50, align: 'center', color: c, bg: '#1a1d24', weight: 700}) : null, [v, ready, c]);
const CABLE = new THREE.CatmullRomCurve3([[0.9, 1.25, -0.14], [0.95, 0.4, -0.5], [1.9, -0.35, -1.4], [2.8, 0.05, -1.85]].map(p => new THREE.Vector3(...(p as V3))));
export const S0502: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const E = S.at('every', 14), W = S.at('wakes'), A = S.at('all');
  const flashes = [E, W, A];
  const n = flashes.filter(f => S.f >= f + 4).length;
  const lit = flashes.some(f => S.f >= f && S.f < f + 18);
  const on = S.on('counter');
  const cv = on ? String(41 + n) : '';
  const tState = usePanelTex('1', ready), tCount = usePanelTex(cv, ready), lState = useLabelTex('state', ready), lCount = useLabelTex('counter', ready, on ? '#eaf4ff' : '#4a505d');
  const tube = useMemo(() => new THREE.TubeGeometry(CABLE, 60, 0.035, 10, false), []);
  // the camera swings round behind the scoreboard, and back
  const o0 = S.at('counter', 24), o1 = W - 54;
  const az = 2.35 * (smooth(seg(S.f, o0, o0 + 40)) - smooth(seg(S.f, o1 - 40, o1)));
  const ctr: V3 = [0.6, 0.6, -0.7], R = 6.3;
  const P: V3 = [ctr[0] + Math.sin(az) * R, 1.9, ctr[2] + Math.cos(az) * R];
  const back = az > 1.2;
  const lift = (i: number) => i === 0 ? S.ease(W, 20, 6) : S.ease(A, 20, 6 + i * 4);
  const SX = [1090, 1360, 1630];
  return <>
    <Arena light={[70, 35]} />
    <RustCard code={code.CV_NOTIFY} x={100} y={130} s={26} at={0} d={4} hl={[{line: 1, at: 'counter', out: 'every'}, {line: 10, at: 'every', out: 'all'}, {line: 11, at: 'wakes', out: 'all'}, {line: 15, at: 'all', out: 'relaxed'}, {line: 16, at: 'all', out: 'relaxed'},
      {line: 10, at: 'relaxed', color: O.rlx, from: 34, to: 41}, {line: 15, at: 'relaxed', color: O.rlx, from: 34, to: 41}]} />
    <div style={{position: 'absolute', left: 900, top: 130, width: 920, height: 540, borderRadius: 18, overflow: 'hidden', background: '#0e1014'}}>
      {tState && tCount && lState && lCount ? <Stage3D p={P} look={ctr} fov={38} w={920} h={540}>
        <color attach="background" args={['#0e1014']} />
        <pointLight position={[0, 3, 4]} intensity={20} color="#fff1dc" />
        <pointLight position={[2, 3, -4]} intensity={14} color="#dfe8ff" />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 0]} receiveShadow><planeGeometry args={[30, 30]} /><meshStandardMaterial color="#1b1f26" roughness={0.9} /></mesh>
        <mesh position={[0, 1.15, 0]} castShadow><boxGeometry args={[3.7, 1.55, 0.25]} /><meshStandardMaterial color="#3a414e" roughness={0.6} /></mesh>
        {[-1.4, 1.4].map(x => <mesh key={x} position={[x, -0.05, -0.02]}><cylinderGeometry args={[0.06, 0.06, 1.1]} /><meshStandardMaterial color="#4b525e" /></mesh>)}
        <mesh position={[-0.9, 1.3, 0.13]}><planeGeometry args={[1.4, 0.7]} /><meshBasicMaterial map={tState} toneMapped={false} /></mesh>
        <mesh position={[-0.9, 0.72, 0.13]}><planeGeometry args={[1.4, 0.26]} /><meshBasicMaterial map={lState} toneMapped={false} /></mesh>
        <mesh position={[0.9, 1.3, 0.13]}><planeGeometry args={[1.4, 0.7]} /><meshBasicMaterial map={tCount} toneMapped={false} /></mesh>
        <mesh position={[0.9, 0.72, 0.13]}><planeGeometry args={[1.4, 0.26]} /><meshBasicMaterial map={lCount} toneMapped={false} /></mesh>
        {/* the back of the counter panel: a junction box and the cable to the booth */}
        <mesh position={[0.9, 1.25, -0.2]}><boxGeometry args={[0.5, 0.36, 0.14]} /><meshStandardMaterial color="#3a404c" /></mesh>
        {on ? <mesh geometry={tube}><meshStandardMaterial color={RK.coral} emissive={RK.coral} emissiveIntensity={lit ? 1.4 : 0.15} toneMapped={!lit} /></mesh> : null}
        <group position={[2.8, -0.2, -2.1]}>
          <mesh castShadow><boxGeometry args={[0.95, 0.8, 0.7]} /><meshStandardMaterial color="#3b404b" roughness={0.7} /></mesh>
          <mesh position={[0, 0.47, 0]}><boxGeometry args={[1.05, 0.14, 0.8]} /><meshStandardMaterial color="#4a505d" /></mesh>
          <mesh position={[0, 0.72, 0]}><cylinderGeometry args={[0.025, 0.025, 0.4]} /><meshStandardMaterial color="#596071" /></mesh>
          <mesh position={[0, 0.95, 0]}><sphereGeometry args={[0.13, 24, 16]} /><meshStandardMaterial color={lit ? RK.coral : '#4a3533'} emissive={RK.coral} emissiveIntensity={lit ? 2 : 0} toneMapped={!lit} /></mesh>
          {lit ? <pointLight position={[0, 1.1, 0]} intensity={6} color={RK.coral} distance={4} /> : null}
        </group>
      </Stage3D> : null}
      <Lbl x={24} y={18} w={600} s={26} wt={700} c={C.dim}>the scoreboard</Lbl>
      <Lbl x={24} y={470} w={880} s={28} wt={700} c={RK.coral} o={seg(az, 1.4, 2.2)}>its back: wired to the PA booth, not to the gate</Lbl>
    </div>
    <Sv>
      <SkaterDefs />
      <rect x={900} y={700} width={920} height={250} rx={14} fill="#1a1d23" stroke={RK.wall} strokeWidth={6} />
      <Tx x={924} y={738} s={24} c={C.dim} a="start" w={700} ls={2}>DRESSING ROOM</Tx>
      <BenchSide x={960} y={880} w={800} />
      {SX.map((x, i) => { const l = lift(i); return <g key={i}>
        <Sleeper x={x} y={848 - 80 * l} r={30} c={[TH.C, TH.D, TH.B][i]} asleep={l > 0.3 ? 0 : 1} />
        {l < 0.3 ? <Zz x={x + 22} y={812} f={S.f} seed={'s502' + i} /> : null}
      </g>; })}
    </Sv>
    <Lbl x={900} y={966} w={920} s={26} wt={700} c={C.dim} o={S.lin('wakes', 10) * (1 - S.lin('all', 8))} center>notify_one: +1, wake one</Lbl>
    <Lbl x={900} y={966} w={920} s={26} wt={700} c={C.dim} o={S.lin('all', 10) * (1 - S.lin('relaxed', 8))} center>notify_all: +1, wake them all</Lbl>
    <Lbl x={900} y={966} w={920} s={26} wt={700} c={O.rlx} o={S.lin('relaxed', 10)} center>Relaxed, for now</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0503 the number goes with you (SVG)
const CY = 905, GATE = 260, DOOR = 1400;
export const S0503: React.FC = () => {
  const S = useS();
  const Rd = S.at('read'), U = S.at('unlock'), Wt = S.at('wait'), Sn = S.at('since'), Lk = S.at('lock');
  const out = smooth(seg(S.f, U + 20, Wt - 6)), back = smooth(seg(S.f, Sn + 14, Lk - 4));
  const sx = mix(mix(320, DOOR - 50, out), 320, back);
  const FL = Math.round(mix(U + 20, Wt - 6, 0.5));
  const flash = S.f >= FL && S.f < FL + 22 ? 1 : 0;
  const v = S.f >= FL + 4 ? 43 : 42;
  const keyBack = S.ease(U, 14), keyTake = S.ease(Lk, 14);
  const kOn = keyTake > 0 ? keyTake : 1 - keyBack;
  const kx = mix(GATE - 18, sx + 30, kOn), ky = mix(CY - 70, CY - 30, kOn);
  const cardO = S.lin(Rd, 10, 12) * (1 - S.lin(Sn, 14, 14));
  const drop = S.ease(Sn, 20, 14);
  return <>
    <Arena light={[40, 40]} />
    <RustCard code={code.CV_WAIT} x={100} y={130} s={26} at={0} d={4} hl={[{line: 1, at: 'read', out: 'unlock'}, {line: 5, at: 'unlock', out: 'wait'}, {line: 6, at: 'unlock', out: 'wait'}, {line: 9, at: 'wait', out: 'lock'}, {line: 11, at: 'lock'}]} />
    <Lbl x={1380} y={140} w={440} s={28} wt={700} c={C.text} o={S.lin(0, 12, 20)}>takes a guard, as proof the mutex is locked, and gives one back</Lbl>
    <Note x={1380} y={290} w={440} at={0} d={60} s={24}><Cd c={C.dim}>guard.mutex</Cd> is a private field: define this in the same module, or make the field <Cd c={C.dim}>pub(crate)</Cd></Note>
    <Sv>
      <SkaterDefs />
      {/* the gate's end of the ice, the corridor, the door and the room */}
      <rect x={100} y={820} width={GATE - 100} height={170} rx={30} fill={rgba(RK.ice, 0.22)} stroke={RK.rail} strokeWidth={4} />
      <line x1={GATE} y1={820} x2={GATE} y2={850} stroke={RK.board} strokeWidth={14} /><line x1={GATE} y1={960} x2={GATE} y2={990} stroke={RK.board} strokeWidth={14} />
      <rect x={GATE - 26} y={CY - 84} width={16} height={10} rx={3} fill="#8d95a5" />
      <line x1={GATE} y1={850} x2={DOOR} y2={850} stroke={RK.wall} strokeWidth={10} /><line x1={GATE} y1={960} x2={DOOR} y2={960} stroke={RK.wall} strokeWidth={10} />
      <rect x={GATE} y={855} width={DOOR - GATE} height={100} fill="#1c1f25" />
      <rect x={DOOR} y={760} width={420} height={230} rx={10} fill="#1a1d23" stroke={RK.wall} strokeWidth={8} />
      <rect x={DOOR - 6} y={855} width={12} height={100} fill={RK.woodL} />
      <Tx x={DOOR + 210} y={964} s={24} c={C.dim} ls={2}>DRESSING ROOM</Tx>
      <Booth x={1110} y={790} s={0.5} lamp={flash} id="s503b" />
      {S.on(Rd) && S.f < U ? <line x1={sx} y1={CY - 30} x2={800} y2={822} stroke={C.gold} strokeWidth={3} strokeDasharray="8 8" opacity={S.lin(Rd, 8)} /> : null}
      {S.on(Wt, 4) && S.f < Sn + 14 ? <g opacity={S.lin(Wt, 8, 4)}>
        <line x1={sx + 6} y1={CY - 64} x2={800} y2={822} stroke={C.gold} strokeWidth={3} strokeDasharray="8 8" />
      </g> : null}
      <Skater x={sx} y={CY} c={TH.A} r={28} a={back > 0 && back < 1 ? 180 : out > 0 && out < 1 ? 0 : -90} />
      {cardO > 0 ? <g transform={`translate(${sx + (drop > 0 ? 40 * drop : 0)},${CY - 70 + 70 * drop})`} opacity={cardO}>
        <rect x={-34} y={-24} width={68} height={44} rx={6} fill="#f3efe6" stroke="#8d95a5" strokeWidth={2} />
        <text y={10} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} fill="#1a1d24">42</text>
      </g> : null}
      <g transform={`translate(${kx},${ky})`}><circle r={9} fill="none" stroke={C.gold} strokeWidth={4} /><line x1={9} y1={0} x2={30} y2={0} stroke={C.gold} strokeWidth={4} /><line x1={26} y1={0} x2={26} y2={8} stroke={C.gold} strokeWidth={4} /></g>
    </Sv>
    <Panel x={710} y={712} w={180} s={44} label="counter" v={v} glow={flash} />
    <Lbl x={DOOR + 24} y={780} w={380} s={28} wt={700} c={C.text} o={S.lin(Wt, 10, 6)}>card 42 · counter 43</Lbl>
    <Lbl x={DOOR + 24} y={822} w={380} s={28} wt={700} c={C.green} o={S.lin(Sn, 10)}>changed: don't sleep</Lbl>
    <Lbl x={300} y={760} w={400} s={26} wt={700} c={C.gold} o={S.lin(Rd, 10, 12) * (1 - S.lin(U, 8))}>reads 42, keeps it</Lbl>
    <Lbl x={300} y={760} w={420} s={26} wt={700} c={C.green} o={S.lin(Lk, 10, 10)}>locks again: a new guard</Lbl>
    <Lbl x={DOOR - 380} y={1000} w={360} s={24} c={C.dim} o={S.lin(FL, 8) * (1 - S.lin(Wt, 10))} right>a notification, mid-corridor</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0504 two endings (SVG)
const LB = 300, LA = 460, BH = 64;
type BoxT = {x0: number; x1: number; t: string; lane: number};
const ABOX: BoxT[] = [{x0: 200, x1: 300, t: 'lock', lane: LA}, {x0: 315, x1: 465, t: 'check data', lane: LA}, {x0: 480, x1: 730, t: 'load 0 from counter', lane: LA}, {x0: 745, x1: 855, t: 'unlock', lane: LA}];
const BBOX: BoxT[] = [{x0: 875, x1: 975, t: 'lock', lane: LB}, {x0: 990, x1: 1150, t: 'modify data', lane: LB}, {x0: 1165, x1: 1275, t: 'unlock', lane: LB}, {x0: 1290, x1: 1580, t: 'increment counter 0 → 1', lane: LB}, {x0: 1595, x1: 1790, t: 'wake_one()', lane: LB}];
const Bx: React.FC<{b: BoxT; o: number; c: string; tick?: number; mono?: boolean}> = ({b, o, c, tick = 0, mono}) => o <= 0 ? null : <g opacity={o}>
  <rect x={b.x0} y={b.lane - BH / 2} width={b.x1 - b.x0} height={BH} rx={10} fill={rgba(c, 0.16)} stroke={tick > 0 ? C.green : c} strokeWidth={tick > 0 ? 4 : 2.5} />
  <Tx x={(b.x0 + b.x1) / 2 - (tick > 0 ? 14 : 0)} y={b.lane + 9} s={24} w={700} c={C.text} f={mono ? MONO : FONT}>{b.t}</Tx>
  {tick > 0 ? <path d={`M${b.x1 - 36},${b.lane} l8,9 l16,-20`} fill="none" stroke={C.green} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={tick} /> : null}
</g>;
export const S0504: React.FC = () => {
  const S = useS();
  const Af = S.at('after'), Hp = S.at('happens'), Wt = S.at('wait'), Sl = S.at('sleeps'), Nw = S.at('new'), Ei = S.at('either');
  const aO = (i: number) => S.lin(8 + i * 16, 10);
  const bO = (i: number) => S.lin(Af, 10, i * 14);
  const glow = S.lin(Hp, 12);
  const fork = S.lin(Wt, 18, 8);
  const pan = S.lin(Wt, 12, 22);
  // left: wait sees 0, sleeps; a wake_one lifts it
  const lift = S.ease(Sl, 18, 34), lWake = S.lin(Sl, 16, 18);
  const lRow = (i: number) => S.lin(Sl, 10, 56 + i * 10);
  const rRun = S.lin(Nw, 20), rRow = (i: number) => S.lin(Nw, 10, 18 + i * 10);
  const tick = S.lin(Ei, 10, 4);
  const PY = 880;
  const lBoxes: BoxT[] = [{x0: 430, x1: 530, t: 'lock', lane: PY}, {x0: 545, x1: 735, t: 'check data', lane: PY}, {x0: 750, x1: 860, t: 'unlock', lane: PY}];
  const rBoxes: BoxT[] = lBoxes.map(b => ({...b, x0: b.x0 + 840, x1: b.x1 + 840}));
  return <>
    <Arena light={[50, 40]} />
    <Lbl x={100} y={130} w={1200} s={40} wt={800} c={C.text}>is Relaxed enough?</Lbl>
    <Lbl x={100} y={196} w={1720} s={28} wt={600} c={C.dim} o={S.lin(Hp, 12, 100)}>so A's load, before its unlock, can't see B's increment, after B's lock</Lbl>
    <Sv>
      <defs><linearGradient id="s504hb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={O.rel} /><stop offset="1" stopColor={O.acq} /></linearGradient></defs>
      {[[LA, TH.A, 'A', aO(0)], [LB, TH.B, 'B', bO(0)]].map(([y, c, t, o]) => <g key={t as string} opacity={o as number}>
        <line x1={200} y1={y as number} x2={1800} y2={y as number} stroke={rgba(c as string, 0.35)} strokeWidth={3} strokeDasharray="4 10" />
        <circle cx={140} cy={y as number} r={30} fill={c as string} /><Tx x={140} y={(y as number) + 10} s={28} w={800} c="#1a1d24">{t}</Tx>
      </g>)}
      {ABOX.map((b, i) => <Bx key={i} b={b} o={aO(i)} c={TH.A} />)}
      {BBOX.map((b, i) => <Bx key={i} b={b} o={bO(i)} c={TH.B} mono={i === 4} />)}
      {/* A's unlock happens before B's lock */}
      {S.on(Af, 8) ? <g opacity={S.lin(Af, 10, 8)}>
        {glow > 0 ? <line x1={845} y1={LA - BH / 2 - 2} x2={885} y2={LB + BH / 2 + 2} stroke="url(#s504hb)" strokeWidth={22} strokeLinecap="round" opacity={0.35 * glow} /> : null}
        <line x1={845} y1={LA - BH / 2 - 2} x2={883} y2={LB + BH / 2 + 8} stroke={glow > 0 ? O.acq : C.dim} strokeWidth={5} />
        <path d={`M${878},${LB + BH / 2 + 2} l16,4 l-10,12 z`} fill={glow > 0 ? O.acq : C.dim} />
      </g> : null}
      <Tx x={200} y={386} s={26} w={700} c={O.rel} a="start" o={glow}>A's unlock happens before B's lock</Tx>
      {/* A's wait(), and the fork into two endings */}
      <Bx b={{x0: 1330, x1: 1450, t: 'wait()', lane: LA}} o={S.lin(Wt, 10)} c={TH.A} mono />
      <Draw d={`M1390,${LA + BH / 2} C1390,560 580,520 580,604`} p={fork} c={TH.A} w={4} />
      <Draw d={`M1390,${LA + BH / 2} L1420,604`} p={fork} c={TH.A} w={4} />
      <g opacity={pan}>
        <rect x={200} y={604} width={760} height={380} rx={16} fill={rgba('#262b35', 0.6)} stroke={C.line} strokeWidth={2} />
        <rect x={1040} y={604} width={760} height={380} rx={16} fill={rgba('#262b35', 0.6)} stroke={C.line} strokeWidth={2} />
        <Tx x={230} y={650} s={28} w={800} c={C.text} a="start">wait sees 0</Tx>
        <Tx x={1070} y={650} s={28} w={800} c={C.text} a="start">wait sees 1</Tx>
      </g>
      {/* left ending */}
      {S.on(Sl) ? <g opacity={S.lin(Sl, 10)}>
        <SkaterDefs />
        <Sleeper x={300} y={PY - 70 * lift} r={30} c={TH.A} asleep={lift > 0.4 ? 0 : 1} />
        <Tx x={300} y={PY + 64} s={24} c={C.dim}>{lift > 0.4 ? 'woken' : 'asleep'}</Tx>
        <Tx x={930} y={700} s={24} w={700} c={TH.B} a="end" f={MONO}>B's wake_one()</Tx>
        <Draw d={`M900,712 C700,720 420,740 ${300 + 26},${PY - 92}`} p={lWake} c={TH.B} w={4} dash={lWake >= 1 ? '10 8' : undefined} />
        <line x1={330} y1={PY} x2={430} y2={PY} stroke={TH.A} strokeWidth={4} opacity={lRow(0)} />
      </g> : null}
      {lBoxes.map((b, i) => <Bx key={i} b={b} o={lRow(i)} c={TH.A} tick={i === 1 ? tick : 0} />)}
      {/* right ending */}
      {S.on(Nw) ? <g>
        <Draw d={`M1080,${PY} L${1270},${PY}`} p={rRun} c={TH.A} w={4} />
        <Tx x={1100} y={PY - 50} s={24} w={700} c={C.dim} a="start" o={S.lin(Nw, 10)}>returns at once</Tx>
      </g> : null}
      {rBoxes.map((b, i) => <Bx key={i} b={b} o={rRow(i)} c={TH.A} tick={i === 1 ? tick : 0} />)}
    </Sv>
    <Lbl x={200} y={1000 - 4} w={1600} s={26} wt={700} c={C.green} o={tick} center>either way, A checks the data again</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0505 once round the dial (three.js)
const N32 = 4294967296;
const dialTex = () => drawTexture(1024, 1024, g => {
  const c = 512;
  g.fillStyle = '#0c0e12'; g.beginPath(); g.arc(c, c, 508, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#3a404d'; g.lineWidth = 10; g.beginPath(); g.arc(c, c, 500, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 64; i++) {
    const a = i / 64 * Math.PI * 2 - Math.PI / 2, big = i % 16 === 0, mid = i % 4 === 0;
    const r0 = big ? 410 : mid ? 440 : 462;
    g.strokeStyle = big ? '#eaf4ff' : '#6b7383'; g.lineWidth = big ? 8 : 4;
    g.beginPath(); g.moveTo(c + Math.cos(a) * r0, c + Math.sin(a) * r0); g.lineTo(c + Math.cos(a) * 490, c + Math.sin(a) * 490); g.stroke();
  }
  g.fillStyle = '#eaf4ff'; g.font = `700 38px ${MONO}`; g.textBaseline = 'middle';
  const lab = (t: string, a: number, r: number, al: CanvasTextAlign) => { g.textAlign = al; g.fillText(t, c + Math.cos(a) * r, c + Math.sin(a) * r); };
  lab('0', -Math.PI / 2 + 0.08, 330, 'left');
  lab('4,294,967,295', -Math.PI / 2 - 0.08, 330, 'right');
  lab('1,073,741,824', 0, 395, 'right');
  lab('2,147,483,648', Math.PI / 2, 360, 'center');
  lab('3,221,225,472', -Math.PI, 395, 'left');
  g.fillStyle = '#2b313c'; g.beginPath(); g.arc(c, c, 60, 0, Math.PI * 2); g.fill();
});
export const S0505: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const tex = useMemo(() => ready ? dialTex() : null, [ready]);
  const Ov = S.at('overflows'), Bk = S.at('back'), Sl = S.at('sleep'), Tm = S.at('timeout');
  const appear = S.ease(Ov, 26);
  const SPIN = 80, raw = seg(S.f, Bk, Bk + SPIN), p = smooth(raw);
  const vel = 6 * raw * (1 - raw);
  const rot = -p * Math.PI * 2;
  const val = (42 + Math.round(p * N32)) % N32;
  const latch = S.ease(Sl, 12, 10);
  const watch = seg(S.f, Tm + 8, Tm + 80);
  const open = S.ease(Tm, 16, 84);
  const P: V3 = [-1.7, -0.9, 7.6], L: V3 = [0, 0, 0];
  return <>
    <Arena light={[35, 40]} />
    <div style={{position: 'absolute', left: 100, top: 130, width: 1000, height: 760}}>
      {tex ? <Stage3D p={P} look={L} fov={40} w={1000} h={760}>
        <pointLight position={[-2, 3, 6]} intensity={28} color="#fff1dc" />
        <group scale={mix(0.6, 1, appear)} visible={appear > 0}>
          <mesh position={[0, 0, -0.16]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[2.72, 2.72, 0.3, 96]} /><meshStandardMaterial color="#2a303b" metalness={0.5} roughness={0.4} /></mesh>
          <mesh rotation={[0, 0, rot]}><circleGeometry args={[2.66, 96]} /><meshBasicMaterial map={tex} toneMapped={false} transparent opacity={appear} /></mesh>
          {vel > 0.05 ? [1, 2, 3, 4].map(k => <mesh key={k} position={[0, 0, 0.002 * k]} rotation={[0, 0, rot + k * 0.09 * vel]}><circleGeometry args={[2.66, 96]} /><meshBasicMaterial map={tex} toneMapped={false} transparent opacity={0.22 * vel} depthWrite={false} /></mesh>) : null}
          <mesh position={[0, 2.86, 0.12]} rotation={[0, 0, Math.PI]}><coneGeometry args={[0.16, 0.36, 3]} /><meshStandardMaterial color={C.gold} emissive={C.gold} emissiveIntensity={0.6} /></mesh>
        </group>
      </Stage3D> : null}
    </div>
    <Panel x={1170} y={150} w={560} s={56} label="counter" v={fmt(val)} />
    <Lbl x={100} y={896} w={1100} s={30} wt={700} c={C.text} o={S.lin(Bk, 12, SPIN + 10)}>2³² = 4,294,967,296 notifications, exactly, between the load and the wait</Lbl>
    <Lbl x={100} y={950} w={1100} s={30} wt={700} c={C.green} o={S.lin(Tm, 12, 84)}>with a timeout of a few seconds: no risk at all</Lbl>
    <Sv>
      {/* the card the waiting thread holds, and the door it reaches */}
      <g opacity={S.lin(Ov, 12, 20)}>
        <rect x={1190} y={380} width={110} height={74} rx={8} fill="#f3efe6" stroke="#8d95a5" strokeWidth={2} />
        <text x={1245} y={430} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={800} fill="#1a1d24">42</text>
        <Tx x={1245} y={490} s={24} c={C.dim}>card</Tx>
      </g>
      <g opacity={S.lin(Ov, 12, 30)}>
        <rect x={1446} y={356} width={238} height={392} fill="none" stroke={RK.wall} strokeWidth={14} />
        <rect x={1460} y={370} width={210} height={378} fill="#0b0d11" />
        <rect x={1460} y={370} width={210 * (1 - 0.82 * open)} height={378} fill={RK.wood} stroke={RK.woodD} strokeWidth={3} />
        <circle cx={1460 + 210 * (1 - 0.82 * open) - 26} cy={566} r={9} fill="#c9d1dc" />
        {latch > 0 && open < 0.05 ? <rect x={1660} y={556} width={34 * latch} height={18} rx={4} fill={RK.coral} /> : null}
        <Tx x={1565} y={800} s={24} c={C.dim}>door</Tx>
      </g>
    </Sv>
    <Lbl x={1170} y={520} w={260} s={26} wt={700} c={RK.coral} o={latch}>card 42, counter 42: sleep</Lbl>
    <Lbl x={1170} y={630} w={260} s={24} wt={600} c={C.dim} o={S.lin('held', 12)}>held up that long: already badly stuck</Lbl>
    <Sv><Stopwatch x={1565 + 170} y={846} r={46} t={watch * 0.75} label="timeout" o={S.lin(Tm, 10)} c={C.green} /></Sv>
  </>;
};

// ------------------------------------------------------------------ S0506 one bump in a flat line (D3)
export const S0506: React.FC = () => {
  const S = useS();
  const Sp = S.at('sleeps'), Nv = S.at('never'), Ps = S.at('passed'), Cn = S.at('count');
  const x = d3.scaleLinear().domain([0, 1.2]).range([1010, 1780]);
  const DRAW = 100;
  const tNow = 1.2 * seg(S.f, Sp, Sp + DRAW);
  const BASE = 620, HI = 520;
  // the main thread: busy for a moment, asleep along zero, one return from wait at 1 s, then done
  const main: [number, number][] = [[0, 1], [0.012, 1], [0.02, 0], [0.995, 0], [1.0, 1], [1.02, 1], [1.025, 0], [1.2, 0]];
  const upto = (pts: [number, number][], t: number) => { const o: [number, number][] = []; for (let i = 0; i < pts.length; i++) { if (pts[i][0] <= t) o.push(pts[i]); else { const [a, b] = [pts[i - 1], pts[i]]; const u = (t - a[0]) / (b[0] - a[0]); o.push([t, mix(a[1], b[1], u)]); break; } } return o; };
  const line = (pts: [number, number][], base: number, hi: number) => pts.map(([t, v], i) => `${i ? 'L' : 'M'}${x(t).toFixed(1)},${mix(base, hi, v).toFixed(1)}`).join(' ');
  const wake = tNow >= 1.0 ? 1 : 0;
  // illustration: a condition variable that never sleeps, a comb of returns
  const GB = 930, GH = 830;
  const comb = useMemo(() => { const o: [number, number][] = [[0, 1]]; for (let t = 0.01; t < 1.0; t += 0.02) o.push([t, 1], [t + 0.003, 0], [t + 0.012, 0], [t + 0.015, 1]); o.push([1.0, 1], [1.02, 1], [1.025, 0], [1.2, 0]); return o; }, []);
  const gNow = 1.2 * seg(S.f, Nv, Nv + 80);
  const gCount = comb.filter(([t, v], i) => i > 0 && v === 1 && comb[i - 1][1] === 0 && t <= gNow).length;
  const mx = d3.scaleLinear().domain([0, 12]).range([1420, 1780]);
  const Meter: React.FC<{y: number; n: number; o: number}> = ({y, n, o}) => <g opacity={o}>
    <Tx x={1385} y={y + 19} s={24} w={700} c={C.dim} a="end">wake-ups: <tspan fill={n >= 10 ? RK.coral : C.green} fontFamily={MONO} fontWeight={800}>{n >= 10 ? `${n}+` : String(n)}</tspan></Tx>
    <rect x={mx(0)} y={y} width={mx(12) - mx(0)} height={24} rx={6} fill="#14171d" stroke={C.line} strokeWidth={2} />
    <rect x={mx(0)} y={y} width={Math.max(0, mx(Math.min(12, n)) - mx(0))} height={24} rx={6} fill={n >= 10 ? RK.coral : C.green} />
    <line x1={mx(10)} y1={y - 10} x2={mx(10)} y2={y + 34} stroke={RK.coral} strokeWidth={3} strokeDasharray="5 5" />
    <Tx x={mx(10)} y={y - 16} s={24} w={700} c={RK.coral}>10</Tx>
  </g>;
  return <>
    <Arena light={[60, 40]} />
    <RustCard code={code.CT_HEAD} x={100} y={130} s={26} at="test" out="count" />
    <RustCard code={code.CT_ASSERT} x={100} y={130} s={26} at="count" d={8} hl={[{line: 2, at: 'fewer'}]} />
    <RustCard code={code.CT_SCOPE} x={100} y={430} s={26} at="test" d={10} hl={[{line: 2, at: 'sleeps', out: 'count'}, {line: 3, at: 'sleeps', d: 40, out: 'count'}, {line: 4, at: 'sleeps', d: 70, out: 'count'}, {line: 9, at: 'count'}, {line: 10, at: 'count'}]} />
    <TerminalCard x={1300} y={130} s={26} at="passed" cmd="" title="ten runs, measured" lines={[code.T_TEST]} />
    <Lbl x={1300} y={290} w={520} s={26} wt={700} c={C.green} o={S.lin('once', 12)}>passed every time; wake-ups: 1 in every run</Lbl>
    <Sv>
      <g opacity={S.lin(Sp, 12)}>
        <Tx x={960} y={470} s={26} w={700} c={C.text} a="start">main thread</Tx>
        <line x1={x(0)} y1={BASE} x2={x(1.2)} y2={BASE} stroke={C.line} strokeWidth={3} />
        {[0, 0.5, 1].map(t => <g key={t}><line x1={x(t)} y1={BASE} x2={x(t)} y2={BASE + 10} stroke={C.dim} strokeWidth={2} /><Tx x={x(t)} y={BASE + 38} s={24} c={C.dim} f={MONO}>{t === 0 ? '0 s' : `${t} s`}</Tx></g>)}
        {tNow > 0 ? <path d={line(upto(main, tNow), BASE, HI)} fill="none" stroke={C.text} strokeWidth={4} strokeLinejoin="round" /> : null}
        {wake ? <Tx x={x(1.0)} y={HI - 14} s={24} w={700} c={C.gold}>one return from wait</Tx> : null}
        <Tx x={x(0.5)} y={BASE - 14} s={24} c={C.dim} o={seg(tNow, 0.3, 0.45)}>asleep</Tx>
        <Meter y={440} n={wake} o={1} />
      </g>
      {S.on(Nv) ? <g opacity={S.lin(Nv, 12)}>
        <line x1={x(0)} y1={GB} x2={x(1.2)} y2={GB} stroke={rgba(C.line, 0.7)} strokeWidth={3} />
        {gNow > 0 ? <path d={line(upto(comb, gNow), GB, GH)} fill="none" stroke={rgba(C.dim, 0.75)} strokeWidth={2.5} strokeLinejoin="round" /> : null}
        <Meter y={728} n={gCount} o={0.85} />
        <Tx x={960} y={804} s={24} w={600} c={C.dim} a="start" o={seg(gNow, 0.6, 0.8)}>right answer, by spinning</Tx>
      </g> : null}
    </Sv>
    <Illus x={960} y={680} t="illustration: never sleeps" at="never" />
    <Note x={1300} y={332} w={520} at="passed" d={10} s={24}>{MEAS}</Note>
  </>;
};
