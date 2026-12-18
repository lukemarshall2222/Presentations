// "A thread for every request".
import React, {useLayoutEffect, useRef} from 'react';
import {filmBurn} from '@remotion/effects/film-burn';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {Fx, Lab} from '../motifs';
import {Stage3D, project, THREE, V3} from '../gallery';
import {lerp, cl01, smooth, path, Say, Tx, SPAWNED, Hl} from '../world';
import {RustCard, rustGeom, ADV} from '../rustkit';
import {Token} from '../shop';
import {CurlChip} from './a';
import {LOOP_SPAWN, ANS_5, ANS_UNDER1, CURL_SLEEP, CURL_ROOT} from '../code';

// ------------------------------------------------------------------ S0201 One line (the S0101 bar, back on the new loop)
const LS = 32, LX = 90, LY = 300;
const LW = Math.round(Math.max(...LOOP_SPAWN.split('\n').map(l => l.length)) * LS * ADV + 32 + 22);
const LG = rustGeom(LX, LY, LS);
const SPAWN_ROW = 3;
const B0 = LX + LW + 14, BEND = 120, BX1 = 1760;     // branches leave the card's right edge and run to BX1
const LANE = [550, 730];                                // /sleep, then /
const SLEEP_X = 1130;                                   // where /sleep's branch stops to sleep
type BStop = {f: number; r: number};
const rowBar = (f: number, stops: BStop[], mv = 8) => {
  let y = LG.lineTop(stops[0].r);
  for (let i = 1; i < stops.length; i++) {
    if (f < stops[i].f) break;
    y = lerp(LG.lineTop(stops[i - 1].r), LG.lineTop(stops[i].r), smooth((f - stops[i].f) / mv));
  }
  return y;
};
/** One request's branch: leaves the spawn line at f0, its head at x; the token rides the head. */
const Branch: React.FC<{lane: number; x: number; o?: number; done?: boolean}> = ({lane, x, o = 1, done}) => {
  const y0 = LG.lineY(SPAWN_ROW);
  const d = `M${B0},${y0} C${B0 + 70},${y0} ${B0 + 40},${lane} ${B0 + BEND},${lane} L${Math.max(B0 + BEND, x)},${lane}`;
  const len = Math.hypot(BEND, lane - y0) * 1.15 + Math.max(0, x - B0 - BEND);
  const p = cl01((x - B0) / (BEND + 1));
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={SPAWNED} strokeWidth={7} strokeLinecap="round" strokeDasharray={`${p < 1 ? len * p : len} ${len + 40}`} />
      {done ? <rect x={x - 3} y={lane - 20} width={6} height={40} rx={3} fill={SPAWNED} /> : null}
    </g>
  );
};
export const S0201: React.FC = () => {
  const S = useS();
  const ss = S.at('ss'), own = S.at('own');
  // the bar runs the loop: once on "a thread of its own", then twice for the two requests
  const stops: BStop[] = [
    {f: S.at('wrap'), r: 0},
    {f: own, r: 1}, {f: own + 10, r: SPAWN_ROW}, {f: own + 30, r: 0},
    {f: ss, r: 1}, {f: ss + 8, r: SPAWN_ROW}, {f: ss + 18, r: 0},
    {f: ss + 26, r: 1}, {f: ss + 34, r: SPAWN_ROW}, {f: ss + 44, r: 0},
  ];
  const barY = rowBar(S.f, stops);
  const barO = S.ease('wrap', 10, 20);
  const spawnHit = (f0: number) => Math.exp(-Math.pow((S.f - f0) / 6, 2));
  const pulse = Math.max(spawnHit(own + 14), spawnHit(ss + 12), spawnHit(ss + 38));
  // the first pass: any connection gets a thread of its own (it finishes, then makes room)
  const g0 = own + 14, gx = path(S.f, [[g0, B0], [g0 + 40, BX1]]), gO = 1 - S.lin('ss', 12, -14);
  // /sleep: out at ss+12, stops on sleep, sleeps until after "still", then finishes
  const a0 = ss + 12, aStop = a0 + 22, aWake = Math.max(aStop + 60, S.at('still', 10)), aEnd = aWake + 12;
  const ax = path(S.f, [[a0, B0], [aStop, SLEEP_X], [aWake, SLEEP_X], [aEnd, BX1]]);
  const dial = 5 * cl01((S.f - aStop) / (aWake - aStop));
  // /: out at ss+38, runs straight past and ends first
  const b0 = ss + 38, bEnd = Math.max(b0 + 24, S.at('fast', -2));
  const bx = path(S.f, [[b0, B0], [bEnd, BX1]]);
  const T5 = ANS_5.replace('--- answered after ', ''), TU = ANS_UNDER1.replace('--- answered in ', '');
  return (<>
    <H at="one" sub="one line: each connection gets its own thread">A thread for every request</H>
    <RustCard code={LOOP_SPAWN} x={LX} y={LY} w={LW} s={LS} at="one" lineAt={[undefined, undefined, undefined, 'wrap', undefined, 'wrap', undefined]} />
    <Hl x={LX + 10} y={LG.lineTop(SPAWN_ROW)} w={LW - 20} h={LS * 1.5} at="wrap" d={6} out="own" color={SPAWNED} />
    {S.on('wrap', 20) ? <div style={{position: 'absolute', left: LX + 8, top: barY, width: LW - 16, height: LS * 1.5, opacity: barO, borderRadius: 7, background: rgba(C.gold, 0.16), borderLeft: `6px solid ${C.gold}`, boxShadow: `0 0 18px ${rgba(C.gold, 0.25)}`}} /> : null}
    {pulse > 0.02 ? <div style={{position: 'absolute', left: LX + 8, top: LG.lineTop(SPAWN_ROW), width: LW - 16, height: LS * 1.5, borderRadius: 7, background: rgba(SPAWNED, 0.3 * pulse), boxShadow: `0 0 ${30 * pulse}px ${rgba(SPAWNED, 0.6)}`}} /> : null}
    <Svg>
      {S.f >= g0 && gO > 0 ? <Branch lane={LANE[0]} x={gx} o={gO} done={S.f >= g0 + 40} /> : null}
      {S.f >= a0 ? <Branch lane={LANE[0]} x={ax} done={S.f >= aEnd} /> : null}
      {S.f >= b0 ? <Branch lane={LANE[1]} x={bx} done={S.f >= bEnd} /> : null}
      {S.f >= aStop - 6 ? <g opacity={S.lin(aStop - 6, 8)}>
        <line x1={SLEEP_X} y1={LANE[0] - 48} x2={SLEEP_X} y2={LANE[0] + 48} stroke={C.slate} strokeWidth={2} strokeDasharray="6 6" />
        <Tx x={SLEEP_X} y={LANE[0] + 78} s={26} m c={C.dim}>sleep</Tx>
      </g> : null}
      {S.f >= g0 && gO > 0 ? <g transform={`translate(${gx},${LANE[0] - 44})`} opacity={gO}><Token x={0} y={0} r={24} kind="other" /></g> : null}
      {S.f >= a0 ? <g transform={`translate(${ax},${LANE[0] - 44})`}><Token x={0} y={0} r={24} kind="sleep" dial={S.f >= aStop ? dial : undefined} /></g> : null}
      {S.f >= b0 ? <g transform={`translate(${bx},${LANE[1] - 44})`}><Token x={0} y={0} r={24} kind="root" /></g> : null}
    </Svg>
    <CurlChip x={LX} y={880} w={820} cmd={CURL_SLEEP} kind="sleep" at={S.at('ss', 2)} tAt={aEnd} t={S.f >= aEnd ? T5 : ''} />
    <CurlChip x={LX + 870} y={880} w={820} cmd={CURL_ROOT} kind="root" at={S.at('ss', 28)} tAt={bEnd} t={S.f >= bEnd ? TU : ''} lit={S.ease('fast', 10) * (1 - S.lin('still', 10))} />
  </>);
};

// ------------------------------------------------------------------ S0202 No limit (T02 instances, filmBurn)
const N = 100;                       // 100 x 100 = 10,000 threads that could be started
const CW = 1920, CH = 730, CY = 270; // the canvas: clear of the headline, the chapter pill and the progress bar
const FOV = 38;
// the first ten: one row near the front, the first of them in the middle
const TEN = [[50, 93], [49, 93], [51, 93], [48, 93], [52, 93], [47, 93], [53, 93], [46, 93], [54, 93], [45, 93]];
const cell = (c: number, r: number): V3 => [c - N / 2 + 0.5, 0, r - N / 2 + 0.5];
const RISE = 2.4;
const Field: React.FC<{lit: number[]; R: number; f: number}> = ({lit, R, f}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4(), col = new THREE.Color(), dark = new THREE.Color('#2b3242'), gold = new THREE.Color(C.gold), hot = new THREE.Color('#fff1c4');
    const [c0, r0] = [49.5, 93];
    for (let i = 0; i < N * N; i++) {
      const c = i % N, r = Math.floor(i / N), d = Math.hypot(c - c0, (r - r0) * 1.0);
      const k = TEN.findIndex(([a, b]) => a === c && b === r);
      const own = k >= 0 ? lit[k] : 0;
      const pass = smooth((R - d) / 4), crest = Math.exp(-Math.pow(((R - d) - 1.5) / 2.6, 2)) * (R > 0 ? 1 : 0);
      const up = Math.max(own, pass);
      const h = 0.35 + RISE * up + 1.6 * crest * (1 - own);
      const [x, , z] = cell(c, r);
      m.makeScale(0.82, h, 0.82).setPosition(x, h / 2, z);
      ref.current!.setMatrixAt(i, m);
      ref.current!.setColorAt(i, col.copy(dark).lerp(gold, Math.min(1, up + crest * 0.6)).lerp(hot, crest * 0.5));
    }
    ref.current!.instanceMatrix.needsUpdate = true; ref.current!.instanceColor!.needsUpdate = true;
  }, [lit.join(','), R, f]);
  return <instancedMesh ref={ref} args={[undefined, undefined, N * N]} frustumCulled={false}><boxGeometry /><meshStandardMaterial roughness={0.55} metalness={0.1} /></instancedMesh>;
};
export const S0202: React.FC = () => {
  const S = useS();
  // one block, then nine more beside it, then the wave out to the horizon
  const lit = TEN.map((_, k) => k === 0 ? S.ease('cost', 18, 6) : S.ease('ten', 14, 4 + k * 3));
  const R = S.on('mil') ? path(S.f, [[S.at('mil', 4), 0], [S.at('stops', -12), 150]]) : 0;
  const burn = S.on('stops') ? S.lin('stops', 46, 2) : 0;
  // the camera starts low by the first ten, and pulls back to the horizon as the wave goes out
  const pull = S.on('mil') ? smooth(S.lin('mil', Math.max(30, S.at('stops', -20) - S.at('mil')), 2)) : 0;
  const CAM: V3 = [lerp(0, 0, pull), lerp(8.5, 44, pull), lerp(63, 96, pull)], LOOK: V3 = [0, 0, lerp(40.5, 2, pull)];
  const [fx, fy] = project([cell(50, 93)[0], RISE + 0.4, cell(50, 93)[2]], CAM, LOOK, FOV, CW, CH);
  const tenP = project([cell(54, 93)[0] + 0.6, RISE + 0.4, cell(54, 93)[2]], CAM, LOOK, FOV, CW, CH);
  const tag = S.ease('cost', 14, 16) * (1 - S.lin('mil', 10));
  const tenTag = S.ease('ten', 14, 34) * (1 - S.lin('mil', 10));
  const count = S.on('mil') ? Math.round(lerp(10, 10000000, Math.pow(cl01((S.f - S.at('mil')) / Math.max(1, S.at('stops', -12) - S.at('mil'))), 3))) : 0;
  const plateO = S.ease('mil', 12) * (1 - S.lin('stops', 16, 10));
  return (<>
    <H at="but" sub="every connection makes a new thread: no limit">One connection ⇒ one thread</H>
    {burn < 1 ? (
      <Fx x={0} y={CY} w={CW} h={CH} effects={[filmBurn({progress: burn, center: [0.5, 0.62], seed: 11})]}>
        <Stage3D w={CW} h={CH} p={CAM} look={LOOK} fov={FOV} shadows={false} sun={[-20, 30, 30]} sunI={2.2} skyI={1.0}>
          <Field lit={lit} R={R} f={S.f} />
        </Stage3D>
      </Fx>
    ) : null}
    {tag > 0 ? <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={`M${fx},${CY + fy - 10} L${fx - 90},${CY + fy - 120}`} stroke={rgba(C.gold, 0.8)} strokeWidth={3} opacity={tag} /></svg>
      <Lab x={fx - 520} y={CY + fy - 190} w={440} s={30} c={C.gold} o={tag} style={{textAlign: 'right'}}>one thread: some memory, and work for the operating system</Lab>
    </> : null}
    {tenTag > 0 ? <Lab x={tenP[0] + 70} y={CY + tenP[1] - 96} s={34} c={C.gold} o={tenTag}>10 requests, 10 threads</Lab> : null}
    {plateO > 0 ? <div style={{position: 'absolute', left: 1330, top: 186, width: 470, padding: '14px 24px', boxSizing: 'border-box', borderRadius: 16, background: rgba('#101216', 0.82), border: `2px solid ${rgba(C.gold, 0.6)}`, opacity: plateO, fontFamily: FONT}}>
      <div style={{fontSize: 26, fontWeight: 700, color: C.dim}}>requests, and threads</div>
      <div style={{fontSize: 56, fontWeight: 800, color: C.gold, fontVariantNumeric: 'tabular-nums'}}>{count.toLocaleString('en-US')}</div>
    </div> : null}
    <Say x={0} w={1920} center y={560} at="dos" s={56} c={C.red}>a denial of service attack</Say>
    <Say x={0} w={1920} center y={680} at="fixed" s={44} c={C.text}>We want a fixed number of threads, chosen in advance.</Say>
  </>);
};
