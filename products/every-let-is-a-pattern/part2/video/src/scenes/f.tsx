// "Ignoring what you don't need": _s or _ (pause beat), with Rapier soft blocks: one dented, one intact.
import React from 'react';
import R from '@dimforge/rapier3d-compat';
import {C, H, Svg, useS, rgba, Ring} from '../kit';
import {TerminalCard, CompilerMessage, ADV, LH} from '../rustkit';
import {Illus, Lab, Question, useGapDim} from '../motifs';
import {CodeLines, cl01, lerp, smooth, mono, colX, rowY} from '../world';
import {useBaked} from '../gallery';
import {UMOVE, E0382, UNOMOVE_LINE, UNOMOVE_OUT} from '../code';

// ------------------------------------------------------------------ S0305 An underscore, or a name
// The physics: a soft block (9 x 7 x 3 particles) under a kinematic press that comes down, holds and rises.
// Left: edges flow plastically, so the block keeps a dent. Right: elastic, it springs back. Baked once per tab;
// a frame looks up (frame - cue) in the bake. What each block shows is what the compiler says; the physics is for looks.
const N = 100, SUB = 4, PRE = 45;
const pressY = (k: number) => k < 4 ? 3 : k < 22 ? 3 - ((k - 4) / 18) * 2 : k < 36 ? 1 : k < 60 ? 1 + ((k - 36) / 24) * 2 : 3;
type Bake = {grid: number[][]; frames: Float32Array[]};
const bakeBlock = async (plastic: boolean): Promise<Bake> => {
  await R.init();
  const w = new R.World({x: 0, y: -9.81, z: 0});
  w.timestep = 1 / 30 / SUB;
  w.createCollider(R.ColliderDesc.cuboid(20, 0.5, 20).setTranslation(0, -0.5, 0).setFriction(1));
  const m = R.SoftBodyMaterial.uniform(20, 0.6);
  if (plastic) { m.edgePlasticYield = 0.05; m.edgePlasticCreep = 40; m.edgePlasticMax = 0.9; m.edgePlasticFlow = R.SoftEdgePlasticFlow.Both; }
  const sb = w.createSoftBody(R.SoftBodyDesc.cuboid({x: 0, y: 0.8, z: 0}, {x: 1.1, y: 0.8, z: 0.5}, 9, 7, 3).setMaterial(m));
  const press = w.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(0, 3, 0));
  w.createCollider(R.ColliderDesc.cuboid(0.6, 0.4, 0.9), press);
  // the front face's particles, as a grid [iy][ix]
  const P0 = sb.particlePositions(), n = P0.length / 3;
  const xs = [...new Set(Array.from({length: n}, (_, i) => +P0[i * 3].toFixed(3)))].sort((a, b) => a - b);
  const ys = [...new Set(Array.from({length: n}, (_, i) => +P0[i * 3 + 1].toFixed(3)))].sort((a, b) => a - b);
  const zmax = Math.max(...Array.from({length: n}, (_, i) => P0[i * 3 + 2]));
  const grid = ys.map(() => xs.map(() => -1));
  for (let i = 0; i < n; i++) if (P0[i * 3 + 2] > zmax - 1e-3) grid[ys.indexOf(+P0[i * 3 + 1].toFixed(3))][xs.indexOf(+P0[i * 3].toFixed(3))] = i;
  for (let k = 0; k < PRE; k++) { press.setNextKinematicTranslation({x: 0, y: 3, z: 0}); for (let i = 0; i < SUB; i++) w.step(); }
  const frames: Float32Array[] = [];
  for (let k = 0; k < N; k++) {
    const P = sb.particlePositions(), f = new Float32Array(grid.length * grid[0].length * 2);
    grid.forEach((row, iy) => row.forEach((p, ix) => { const j = (iy * row.length + ix) * 2; f[j] = P[p * 3]; f[j + 1] = P[p * 3 + 1]; }));
    frames.push(f);
    press.setNextKinematicTranslation({x: 0, y: pressY(k + 1), z: 0});
    for (let i = 0; i < SUB; i++) w.step();
  }
  w.free();
  return {grid, frames};
};
const SC = 140, GY = 790, BX = [1200, 1650];
const CORE = {ix: [2, 6], iy: [4, 5]};
const Block: React.FC<{b: Bake; k: number; cx: number; core: 'in' | 'carried'; coreO: number; label: string; stamp: string; stampLit: number; o: number}> = ({b, k, cx, core, coreO, label, stamp, stampLit, o}) => {
  const f = b.frames[Math.max(0, Math.min(N - 1, k))];
  const nx = b.grid[0].length, ny = b.grid.length;
  const pt = (ix: number, iy: number): [number, number] => { const j = (iy * nx + ix) * 2; return [cx + f[j] * SC, GY - f[j + 1] * SC]; };
  const quads: string[] = [];
  for (let iy = 0; iy < ny - 1; iy++) for (let ix = 0; ix < nx - 1; ix++) quads.push([pt(ix, iy), pt(ix + 1, iy), pt(ix + 1, iy + 1), pt(ix, iy + 1)].map(p => p.join(',')).join(' '));
  const outline = [...Array.from({length: nx}, (_, i) => pt(i, 0)), ...Array.from({length: ny}, (_, i) => pt(nx - 1, i)), ...Array.from({length: nx}, (_, i) => pt(nx - 1 - i, ny - 1)), ...Array.from({length: ny}, (_, i) => pt(0, ny - 1 - i))].map(p => p.join(',')).join(' ');
  // the core: inside, it follows the lattice; carried, it rides under the press
  const kk = Math.max(0, Math.min(N - 1, k));
  const py = pressY(kk), pBot = GY - (py - 0.4) * SC;
  const cIn = [pt(CORE.ix[0], CORE.iy[0]), pt(CORE.ix[1], CORE.iy[0]), pt(CORE.ix[1], CORE.iy[1]), pt(CORE.ix[0], CORE.iy[1])];
  const att = core === 'carried' ? smooth(cl01((kk - 36) / 6)) : 0;
  const cw = 0.55 * 2 * SC, ch = 0.267 * SC;
  const carried = [[cx - cw / 2, pBot + 2 + ch], [cx + cw / 2, pBot + 2 + ch], [cx + cw / 2, pBot + 2], [cx - cw / 2, pBot + 2]];
  const cPts = cIn.map((p, i) => [lerp(p[0], carried[i][0], att), lerp(p[1], carried[i][1], att)]);
  const ccx = cPts.reduce((a, p) => a + p[0], 0) / 4, ccy = cPts.reduce((a, p) => a + p[1], 0) / 4;
  const pTop = GY - (py + 0.4) * SC;
  return (
    <g opacity={o}>
      {quads.map((q, i) => <polygon key={i} points={q} fill="#2b3242" stroke="#3a4356" strokeWidth={1.2} />)}
      <polygon points={outline} fill="none" stroke="#8c97ad" strokeWidth={3} strokeLinejoin="round" />
      {coreO > 0 ? <g opacity={coreO}>
        <polygon points={cPts.map(p => p.join(',')).join(' ')} fill={C.gold} stroke="#8a5a12" strokeWidth={2.5} strokeLinejoin="round" />
        <text x={ccx} y={ccy + 8} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={22} fill="#2e1d04">"Hello!"</text>
      </g> : null}
      {/* the press, its stamp on its face */}
      <path d={`M${cx},${pTop} V230`} stroke="#6b7488" strokeWidth={14} />
      <rect x={cx - 0.6 * SC} y={pTop} width={1.2 * SC} height={0.8 * SC} rx={8} fill="#454e60" stroke={stampLit > 0 ? C.gold : '#8c97ad'} strokeWidth={3} />
      <text x={cx} y={pTop + 0.4 * SC + 10} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={28} fill={stampLit > 0 ? C.gold : C.text}>{stamp}</text>
      <text x={cx} y={GY + 46} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={34} fill={C.text}>{label}</text>
    </g>
  );
};
const UL = UMOVE.split('\n');
export const S0305: React.FC = () => {
  const S = useS();
  const L = useBaked('s0305-plastic', () => bakeBlock(true));
  const Rb = useBaked('s0305-elastic', () => bakeBlock(false));
  const gd = useGapDim(0.5);
  if (!L || !Rb) return null;
  const kL = S.f - S.at('moved', -6), kR = S.f - S.at('nothing', -6);
  const swapped = S.on('instead');
  const reach = smooth(S.lin('again', 16));
  const dentPt = (() => { const f = L.frames[Math.max(0, Math.min(N - 1, kL))], nx = L.grid[0].length, j = ((L.grid.length - 1) * nx + 4) * 2; return [BX[0] + f[j] * SC, GY - f[j + 1] * SC]; })();
  const ax0 = colX(80, 24, 18) + 10, ay0 = rowY(200, 24, 6);
  const ax1 = lerp(ax0, dentPt[0] - 16, reach), ay1 = lerp(ay0, dentPt[1] - 10, reach);
  const bindLine = S.ease('binds', 12) * (1 - S.lin('bare', 10));
  return (<>
    <H at="diff">An underscore, or a name</H>
    <CodeLines x={80} y={200} s={24} lines={[...UL.slice(0, 2), swapped ? UNOMOVE_LINE : UL[2], ...UL.slice(3)]} o={S.ease('diff', 12)}
      boxes={[{line: 0, from: 4, to: 5, o: S.ease('s', 10) * (1 - S.lin('iflet', 10)), color: C.gold}, {line: 2, from: 7, to: swapped ? 14 : 15, o: S.ease('iflet', 10) * (1 - S.lin('then', 10)) + S.ease('instead', 10) * (1 - S.lin('prints', 10)), color: C.teal},
        {line: 6, from: 0, to: 18, o: S.ease('then', 10) * (1 - S.lin('instead', 10)), color: reach > 0 ? C.red : C.gold}]} />
    <Illus x={1700} y={200} o={S.ease('diff', 12)} />
    <Svg style={{opacity: gd}}>
      <path d={`M970,${GY} H1860`} stroke="#5b6372" strokeWidth={3} />
      <Block b={L} k={kL} cx={BX[0]} core={'carried'} coreO={1} label="s" stamp="Some(_s)" stampLit={S.ease('name', 10) * (1 - S.lin('bare', 10)) + S.ease('moved', 10) * (1 - S.lin('instead', 10))} o={S.ease('diff', 14)} />
      <Block b={Rb} k={kR} cx={BX[1]} core={'in'} coreO={1} label="s" stamp="Some(_)" stampLit={S.ease('bare', 10) * (1 - S.lin('s', 10)) + S.ease('nothing', 10)} o={S.ease('diff', 14, 6)} />
      {/* _s binds the value: a line from the stamp to the core */}
      {bindLine > 0 ? <path d={`M${BX[0]},${GY - 3.4 * SC + 70} V${GY - 1.2 * SC}`} stroke={C.gold} strokeWidth={3} strokeDasharray="4 8" opacity={bindLine} /> : null}
      {/* println! reaches for s, and finds the dent */}
      {reach > 0 ? <g opacity={1 - S.lin('instead', 10)}>
        <path d={`M${ax0},${ay0} Q${(ax0 + ax1) / 2},${Math.min(ay0, ay1) - 120} ${ax1},${ay1}`} fill="none" stroke={C.red} strokeWidth={3.5} strokeDasharray="10 8" />
        {reach >= 1 ? <g transform={`translate(${dentPt[0]},${dentPt[1] - 40})`} stroke={C.red} strokeWidth={6} strokeLinecap="round"><path d="M-14,-14 L14,14 M14,-14 L-14,14" /></g> : null}
      </g> : null}
    </Svg>
    {S.on('binds') ? <Lab x={BX[0] + 100} y={GY - 1.95 * SC} s={26} c={C.gold} o={bindLine}>binds</Lab> : null}
    <Question at="ask" x={80} y={560} w={800}>
      <div style={{fontSize: 38}}>Does it compile?</div>
    </Question>
    <Ring x={480} y={860} />
    <div style={{opacity: 1 - S.lin('instead', 12, 10)}}><CompilerMessage text={E0382} x={80} y={560} s={22} at="no" d={4} />{S.on('no', 4) ? <Illus x={80} y={560 + 44 + 8 * 22 * 1.5 + 12} t="output trimmed" o={S.ease('no', 10, 8)} /> : null}</div>
    <TerminalCard x={80} y={620} s={26} at="prints" cmdAt={S.at('prints', -30)} lines={UNOMOVE_OUT.map((t, i) => ({t, at: 'prints', d: 4 + i * 10}))} />
  </>);
};
