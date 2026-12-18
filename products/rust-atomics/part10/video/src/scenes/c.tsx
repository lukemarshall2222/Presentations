// S2 read, copy, update: one hook, numbered boards, the last one out.
import React, {useMemo} from 'react';
import {random} from 'remotion';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, L, CAP, MEAS, Cap, Ex, Sky, Facts, Cd, Mark, mix, cl01, sm, keys, monoStack} from '../world';
import {Note, Illus} from '../series';
import {RustCard, TerminalCard} from '../rustkit';
import {Stage3D, project, drawTexture, useFontsReady, THREE, V3} from '../lib3d';
import * as code from '../code';

// ------------------------------------------------------------------ the lane-plan board's face (canvas texture)
type Plan = {slow: number; med: number; fast: number; n?: number; temp?: number};
const drawPlan = (g: CanvasRenderingContext2D, p: Plan, W = 1024, H = 704) => {
  g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#3f5a63'; g.lineWidth = 22; g.strokeRect(11, 11, W - 22, H - 22);
  g.fillStyle = '#22262d'; g.font = `800 64px ${FONT}`; g.textBaseline = 'middle'; g.fillText('LANE PLAN', 60, 90);
  if (p.n !== undefined) { g.fillStyle = '#ffbf5e'; g.beginPath(); g.arc(W - 110, 92, 62, 0, 2 * Math.PI); g.fill(); g.fillStyle = '#22262d'; g.font = `800 64px ${MONO}`; g.textAlign = 'center'; g.fillText(String(p.n), W - 110, 96); g.textAlign = 'left'; }
  const rows: [string, number, string][] = [['slow', p.slow, '#5ec4b6'], ['medium', p.med, '#6aa9ff'], ['fast', p.fast, '#ff8a7a']];
  rows.forEach(([t, v, c], i) => {
    const y = 210 + i * 120;
    g.fillStyle = c; g.fillRect(60, y - 40, 24, 80);
    g.fillStyle = '#22262d'; g.font = `700 66px ${FONT}`; g.fillText(t, 110, y);
    g.font = `800 76px ${MONO}`; g.fillText(String(v), 470, y);
    for (let k = 0; k < v; k++) { g.fillStyle = c; g.beginPath(); g.arc(600 + k * 70, y, 24, 0, 2 * Math.PI); g.fill(); }
  });
  g.fillStyle = '#5b564c'; g.font = `600 44px ${FONT}`; g.fillText(`sessions 7:00 · 12:00 · 18:00     water ${p.temp ?? 24}°`, 60, 610);
};
const planTex = (p: Plan) => drawTexture(1024, 704, g => drawPlan(g, p));

// ------------------------------------------------------------------ S0201 one hook (three.js)
const HOOK: V3 = [0, 3.36, 0.42];
const BoardMesh: React.FC<{tex: THREE.Texture; pos: V3; rot?: number}> = ({tex, pos, rot = 0}) => <group position={pos} rotation={[0, 0, rot]}>
  <mesh castShadow><boxGeometry args={[2.6, 1.79, 0.07]} /><meshStandardMaterial color="#3f5a63" roughness={0.6} /></mesh>
  <mesh position={[0, 0, 0.04]}><planeGeometry args={[2.52, 1.73]} /><meshStandardMaterial map={tex} roughness={0.7} /></mesh>
  <mesh position={[0, 0.98, 0]}><torusGeometry args={[0.1, 0.025, 10, 24]} /><meshStandardMaterial color="#9aa7ad" metalness={0.8} roughness={0.3} /></mesh>
</group>;
const Stand: React.FC = () => <group>
  <mesh position={[0, 1.75, -0.05]} castShadow><cylinderGeometry args={[0.07, 0.09, 3.5, 16]} /><meshStandardMaterial color="#3f5a63" metalness={0.5} roughness={0.45} /></mesh>
  <mesh position={[0, 0.06, -0.05]} receiveShadow castShadow><cylinderGeometry args={[0.5, 0.56, 0.12, 24]} /><meshStandardMaterial color="#3a3f45" roughness={0.6} /></mesh>
  <mesh position={[0, 3.46, 0.19]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.045, 0.045, 0.52, 12]} /><meshStandardMaterial color="#2c3e45" metalness={0.6} roughness={0.35} /></mesh>
  <mesh position={[HOOK[0], HOOK[1] + 0.02, HOOK[2]]} rotation={[0, Math.PI / 2, 0]} castShadow><torusGeometry args={[0.09, 0.028, 10, 24, Math.PI * 1.3]} /><meshStandardMaterial color="#2c3e45" metalness={0.6} roughness={0.35} /></mesh>
</group>;
const FlipSign: React.FC<{tex: THREE.Texture; flip: number}> = ({tex, flip}) => <group position={[-3.4, 0, 0.6]}>
  <mesh position={[0, 0.8, 0]} castShadow><cylinderGeometry args={[0.05, 0.05, 1.6, 12]} /><meshStandardMaterial color="#3f5a63" /></mesh>
  <mesh position={[0, 1.85, 0]} castShadow><boxGeometry args={[1.25, 0.8, 0.12]} /><meshStandardMaterial color="#22262d" roughness={0.5} /></mesh>
  <mesh position={[0, 1.85, 0.07]} scale={[1, Math.max(0.02, Math.abs(Math.cos(Math.PI * flip))), 1]}><planeGeometry args={[1.1, 0.66]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
</group>;
const P_FRONT: V3 = [-0.9, 2.5, 8.4], L_FRONT: V3 = [-0.9, 2.0, 0];
const P_SIDE: V3 = [4.6, 3.9, 4.4], L_SIDE: V3 = [-0.2, 2.6, 0.3];
export const S0201: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const flipP = S.ease('integer', 14, 6);
  const torn = S.on('struct', 24) && !S.on('indirection');
  const t24 = useMemo(() => ready ? drawTexture(512, 300, g => { g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, 512, 300); g.fillStyle = '#22262d'; g.font = `800 190px ${MONO}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('24°', 256, 160); }) : null, [ready]);
  const t25 = useMemo(() => ready ? drawTexture(512, 300, g => { g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, 512, 300); g.fillStyle = '#22262d'; g.font = `800 190px ${MONO}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('25°', 256, 160); }) : null, [ready]);
  const tOld = useMemo(() => ready ? planTex({slow: 4, med: 4, fast: 4, temp: 25}) : null, [ready]);
  const tTorn = useMemo(() => ready ? planTex({slow: 3, med: 4, fast: 4, temp: 25}) : null, [ready]);
  const tNew = useMemo(() => ready ? planTex({slow: 3, med: 4, fast: 5, temp: 25}) : null, [ready]);
  const cam = S.ease('indirection', 50);
  const P: V3 = P_FRONT.map((v, i) => mix(v, P_SIDE[i], cam)) as V3, LK: V3 = L_FRONT.map((v, i) => mix(v, L_SIDE[i], cam)) as V3;
  const r = S.at('replace');
  const lift = sm((S.f - r) / 18), away = sm((S.f - r - 14) / 22), down = sm((S.f - r - 22) / 24);
  const b1: V3 = [HOOK[0] - away * 3.6, HOOK[1] - 0.98 + lift * 1.2 - away * 0.6, HOOK[2] + away * 0.4];
  const b2: V3 = [HOOK[0] + (1 - down) * 2.4, HOOK[1] - 0.98 + (1 - down) * 2.6, HOOK[2]];
  // the painter's brush along the first row while the board is torn
  const brushP = S.lin('struct', 24);
  const brushOn = S.on('struct') && !S.on('indirection');
  const brush: V3 = [mix(-0.55, 0.2, brushP) + (torn ? 0.15 * Math.sin(S.f * 0.5) : 0), torn ? HOOK[1] - 0.98 - 0.55 : HOOK[1] - 0.98 + 0.29, HOOK[2] + 0.12];
  const reader: V3 = [1.9, 1.15, 1.5];
  const hookS = project(HOOK, P, LK), readerS = project(reader, P, LK), boardS = project([HOOK[0] + 0.7, HOOK[1] - 1.4, HOOK[2]], P, LK);
  const signS = project([-3.4, 2.4, 0.6], P_FRONT, L_FRONT);
  if (!ready || !t24 || !t25 || !tOld || !tTorn || !tNew) return null;
  return <>
    <Sky glow={[40, 40]} />
    <Stage3D p={P} look={LK} fov={36}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[60, 60]} /><meshStandardMaterial color="#3a3833" roughness={0.95} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 6.5]} receiveShadow><planeGeometry args={[30, 4]} /><meshStandardMaterial color={L.deep} roughness={0.2} metalness={0.1} /></mesh>
      <Stand />
      <FlipSign tex={flipP < 0.5 ? t24 : t25} flip={flipP} />
      {S.f < r + 40 ? <BoardMesh tex={torn ? tTorn : tOld} pos={S.on('replace') ? b1 : [HOOK[0], HOOK[1] - 0.98, HOOK[2]]} rot={S.on('replace') ? away * 0.15 : 0} /> : null}
      {S.on('replace', 22) ? <BoardMesh tex={tNew} pos={b2} /> : null}
      {brushOn ? <group position={brush} rotation={[0, 0, -0.6]}>
        <mesh castShadow><cylinderGeometry args={[0.035, 0.035, 0.6, 10]} /><meshStandardMaterial color="#b9845e" /></mesh>
        <mesh position={[0, -0.36, 0]}><boxGeometry args={[0.16, 0.14, 0.05]} /><meshStandardMaterial color={L.coral} /></mesh>
      </group> : null}
      {S.on('struct', 30) && !S.on('indirection') ? <group position={reader}>
        <mesh castShadow><sphereGeometry args={[0.24, 24, 18]} /><meshStandardMaterial color={CAP.B} roughness={0.35} /></mesh>
        <mesh position={[0, -0.75, 0]} castShadow><capsuleGeometry args={[0.16, 0.9, 6, 12]} /><meshStandardMaterial color="#3d5a7a" roughness={0.6} /></mesh>
      </group> : null}
    </Stage3D>
    <Lbl x={signS[0] - 140} y={signS[1] - 80} w={280} center s={26} c={C.dim} o={S.lin('integer', 10) * (1 - cam)}>one integer: one atomic store</Lbl>
    {S.on('struct', 30) && !S.on('indirection') ? <Sv>
      <line x1={readerS[0]} y1={readerS[1]} x2={boardS[0]} y2={boardS[1]} stroke={C.blue} strokeWidth={4} strokeDasharray="10 10" opacity={S.lin('struct', 10, 30)} />
    </Sv> : null}
    <Lbl x={Math.min(readerS[0] - 40, 1400)} y={readerS[1] + 30} w={420} s={30} wt={800} c={L.coral} o={torn ? S.lin('struct', 10, 34) : 0}>reads 3 + 4 + 4 = 11</Lbl>
    <Lbl x={Math.min(readerS[0] - 40, 1400)} y={readerS[1] + 72} w={420} s={26} c={C.dim} o={torn ? S.lin('struct', 10, 40) : 0}>the lanes always add up to 12: half old, half new</Lbl>
    {/* pinned in screen space below-left of the board, clear of it (and of the sign) through the whole swing; the leader runs up and along to the hook */}
    <Lbl x={120} y={762} w={310} right s={32} wt={800} mono c={C.teal} o={S.lin('indirection', 12, 30)}>AtomicPtr&lt;Plan&gt;</Lbl>
    <Sv>{S.on('indirection', 30) ? <g opacity={S.lin('indirection', 12, 34)}>
      <path d={`M438,782 L716,782 L716,${hookS[1] - 44} L${hookS[0] - 16},${hookS[1] - 44} L${hookS[0] - 4},${hookS[1] - 10}`} stroke={C.teal} strokeWidth={4} fill="none" strokeLinejoin="round" />
      <circle cx={hookS[0] - 4} cy={hookS[1] - 10} r={6} fill={C.teal} />
    </g> : null}</Sv>
    <div style={{position: 'absolute', left: 80, top: 916, width: 1760, height: 92, borderRadius: 18, background: 'rgba(16,20,26,0.82)', border: `2px solid ${C.line}`, opacity: S.lin('integer', 12)}} />
    {[[<>one integer: <span style={{color: C.green}}>an atomic</span></>, 'integer', 110], [<>a struct with many fields: <span style={{color: L.coral}}>no atomic type</span></>, 'struct', 560], [<>an <Cd>AtomicPtr</Cd> to it: <span style={{color: C.teal}}>replace it whole</span></>, 'indirection', 1240]].map(([t, k, x], i) =>
      <Lbl key={i} x={x as number} y={942} s={30} wt={700} o={S.lin(k as string, 12)}>{t as React.ReactNode}</Lbl>)}
    <Illus x={1630} y={130} t="illustration" at="read" />
  </>;
};

// ------------------------------------------------------------------ S0202 numbered boards (SVG)
const BoardSm: React.FC<{x: number; y: number; n: number; fast?: number; o?: number; rot?: number; s?: number}> = ({x, y, n, fast = 4, o = 1, rot = 0, s = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-96} y={-62} width={200} height={140} rx={8} fill="rgba(0,0,0,0.35)" />
    <rect x={-100} y={-70} width={200} height={140} rx={8} fill={L.card} stroke={L.iron} strokeWidth={6} />
    {[['slow', 4, '#5ec4b6'], ['med', 4, '#6aa9ff'], ['fast', fast, L.coral]].map(([t, v, c], i) => <g key={i}>
      <rect x={-84} y={-16 + i * 28} width={(v as number) * 34} height={16} rx={4} fill={c as string} />
    </g>)}
    <rect x={-88} y={-62} width={50} height={36} rx={8} fill={C.gold} />
    <text x={-63} y={-34} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={28} fill={L.ink}>{n}</text>
  </g>
);
const Bubble: React.FC<{x: number; y: number; t: string; c?: string; o: number}> = ({x, y, t, c = C.text, o}) => o <= 0 ? null : <g opacity={o}>
  <rect x={x - 54} y={y - 34} width={108} height={52} rx={16} fill={C.panel2} stroke={c} strokeWidth={3} />
  <polygon points={`${x - 10},${y + 18} ${x + 10},${y + 18} ${x},${y + 32}`} fill={c} />
  <text x={x} y={y + 2} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill={c}>{t}</text>
</g>;
export const S0202: React.FC = () => {
  const S = useS();
  const Y = 440 - 190, HX = 330, HY = 176;
  const rd = S.at('read'), cp = S.at('copy'), ch = S.at('change'), up = S.at('update'), bt = S.at('beat'), ag = S.at('again');
  type Pt = [number, number];
  const walk = (k: [number, Pt][]): Pt => [keys(S.f, k.map(([t, p]) => [t, p[0]])), keys(S.f, k.map(([t, p]) => [t, p[1]]))];
  const A = walk([[0, [600, Y]], [rd, [600, Y]], [rd + 22, [450, Y]], [cp, [450, Y]], [cp + 24, [760, Y]], [ch, [760, Y]], [ch + 24, [470, Y]], [ag + 30, [470, Y]]]);
  const inHut = S.f > cp + 24 && S.f < ch;
  const B = walk([[cp + 30, [1260, Y]], [ch - 4, [500, Y]], [ch + 22, [500, Y]], [up, [1300, Y]]]);
  const hung = S.f < ch + 10 ? 41 : S.f < ag + 30 ? 43 : 44;
  const swap43 = sm((S.f - ch + 4) / 14);
  // board 42 in A's hands, then into the skip
  const carry42 = S.f >= ch && S.f < bt;
  const toSkip = sm((S.f - bt) / 30);
  const skipX = 1600, skipY = 880;
  const p42: Pt = S.f < bt ? [A[0] + 70, A[1] + 70] : [mix(A[0] + 70, skipX, toSkip), mix(A[1] + 70, skipY - 30, toSkip) - Math.sin(Math.PI * toSkip) * 220];
  const check = S.on('update', 10);
  const failed = S.on('update', 34);
  const hl = (line: number, k: string, d = 0, c = C.gold, out?: string) => ({line, at: k, d, color: c, out});
  return <>
    <Sky glow={[30, 20]} />
    <Sv>
      <rect x={0} y={440} width={1920} height={14} fill="#4a463f" />
      {/* the stand and its hook */}
      <rect x={HX - 106} y={150} width={14} height={290} fill={L.iron} />
      <rect x={HX - 106} y={150} width={110} height={12} rx={4} fill={L.iron} />
      <path d={`M${HX},${HY - 20} v14 a10,10 0 1 1 -12,8`} stroke="#9aa7ad" strokeWidth={6} fill="none" />
      {S.f < ch + 10 ? <BoardSm x={HX} y={HY + 76} n={41} /> : null}
      {S.f >= ch + 10 && S.f < ag + 30 ? <BoardSm x={HX} y={HY + 76} n={43} /> : null}
      {S.f >= ag + 30 ? <BoardSm x={HX} y={HY + 76 - (1 - sm((S.f - ag - 30) / 10)) * 40} n={44} fast={5} /> : null}
      {S.f >= ch + 10 ? <BoardSm x={115} y={388} n={41} rot={-10} s={0.75} o={0.85} /> : null}
      {S.f >= ag + 30 ? <BoardSm x={160} y={398} n={43} rot={6} s={0.72} o={0.85} /> : null}
      {/* the office */}
      <g>
        <rect x={660} y={250} width={250} height={190} fill="#5b4a3a" />
        <polygon points="640,256 785,176 930,256" fill="#7a3b2e" />
        <rect x={740} y={330} width={70} height={110} fill={inHut ? '#ffd99a' : '#2a2119'} />
        <rect x={680} y={290} width={50} height={40} fill={inHut ? '#ffd99a' : '#3a4a52'} />
        <text x={785} y={232} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#f4e2c6">office</text>
      </g>
      {/* the skip */}
      <g>
        <polygon points={`${skipX - 170},${skipY - 60} ${skipX + 170},${skipY - 60} ${skipX + 140},${skipY + 110} ${skipX - 140},${skipY + 110}`} fill="#2f6b4f" stroke="#1f4a36" strokeWidth={6} />
        <rect x={skipX - 180} y={skipY - 74} width={360} height={18} rx={6} fill="#245a42" />
        <text x={skipX} y={skipY + 40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#cfe9dc">skip</text>
      </g>
      {/* caps */}
      {!inHut ? <Cap x={A[0]} y={A[1]} c={CAP.A} arm={carry42 ? 0.5 : undefined} flip={S.f > ch && S.f < ag} /> : null}
      {S.f > cp + 30 && S.f < up ? <Cap x={B[0]} y={B[1]} c={CAP.B} arm={S.f < ch + 10 ? 0.5 : undefined} flip={S.f < ch + 22} /> : null}
      {S.f > cp + 30 && S.f < ch + 10 ? <BoardSm x={mix(B[0] - 70, HX, swap43 * 0) } y={B[1] + 70} n={43} s={0.8} /> : null}
      {(carry42 && !inHut) || (S.f >= bt && toSkip < 1) ? <BoardSm x={p42[0]} y={p42[1]} n={42} fast={5} s={0.8} rot={toSkip * 200} /> : null}
      {toSkip >= 1 ? <BoardSm x={skipX - 30} y={skipY - 70} n={42} fast={5} s={0.7} rot={-18} /> : null}
      {S.f >= ag && S.f < ag + 30 ? <BoardSm x={A[0] + 70} y={A[1] + 70} n={44} fast={5} s={0.8} /> : null}
      <Bubble x={A[0] + 95} y={A[1] - 20} t="41" o={S.lin('read', 8, 20) * (1 - S.lin('copy', 8))} />
      <Bubble x={A[0] + 95} y={A[1] - 20} t="41?" c={C.gold} o={check ? S.lin('update', 8, 10) * (1 - S.lin('beat', 8)) : 0} />
      <Bubble x={A[0] + 95} y={A[1] - 20} t="43" o={S.lin('again', 8) * (1 - S.lin('again', 8, 30))} />
      <Mark x={HX + 70} y={HY - 30} ok={false} p={failed && !S.on('again') ? S.ease('update', 10, 34) : 0} />
      <Mark x={HX + 70} y={HY - 30} ok p={S.ease('again', 10, 36)} />
    </Sv>
    <Lbl x={110} y={118} s={26} c={C.dim} o={S.lin('rcu', 12)}>the hook →</Lbl>
    <RustCard code={code.RCU_UPDATE} x={90} y={462} s={26} at={0} d={4} border={C.violet}
      hl={[hl(0, 'read', 0, C.gold, 'copy'), hl(2, 'copy', 0, C.gold, 'update'), hl(3, 'change', 0, C.gold, 'update'), hl(5, 'update', 0, C.gold, 'beat'), hl(7, 'beat', 0, L.coral, 'again'), hl(8, 'beat', 0, L.coral, 'again'), hl(9, 'beat', 0, L.coral, 'again'), hl(6, 'again', 30, C.green)]} />
    <Ex x={90 + 1226 - 170} y={472} at={0} d={10} />
    <Note x={1360} y={500} w={480} at="beat" d={20}>copies thrown away and redone: about 19,000 to 49,000 per run, {MEAS}</Note>
    <TerminalCard x={940} y={146} s={26} at="forty" lines={[code.RCU_CHANGES, code.RCU_TORN]} />
  </>;
};

// ------------------------------------------------------------------ S0203 the last one out (T09 Dissolve, three.js)
const DVS = `varying vec3 p; varying vec2 vUv; void main(){ p=position; vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const DFS = `varying vec3 p; varying vec2 vUv; uniform float t; uniform sampler2D map; uniform vec3 e;
  float h(vec3 q){ return fract(sin(dot(q,vec3(12.98,78.23,37.71)))*43758.54); }
  float no(vec3 q){ vec3 i=floor(q),f=fract(q); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
  void main(){ float v=no(p*2.4)*.62+no(p*7.)*.24+(p.y+0.9)/1.8*.14; if(v<t) discard; float d=smoothstep(.0,.07,v-t); vec4 base=texture2D(map,vUv); gl_FragColor=vec4(mix(e*1.7,base.rgb,d),1.);
    #include <colorspace_fragment>
  }`;
const BurnBoard: React.FC<{tex: THREE.Texture; t: number}> = ({tex, t}) => {
  const u = useMemo(() => ({t: {value: 0}, map: {value: tex}, e: {value: new THREE.Color(C.gold)}}), [tex]);
  return <group position={[-0.6, 1.25, -3.95]} rotation={[-0.22, 0.05, 0.04]} scale={[1.4, 1.4, 1.4]}>
    <mesh><planeGeometry args={[2.6, 1.79]} /><shaderMaterial uniforms={u} uniforms-t-value={t} uniforms-map-value={tex} vertexShader={DVS} fragmentShader={DFS} side={THREE.DoubleSide} /></mesh>
  </group>;
};
const SWIM: V3[] = [[-1.6, 0.12, -0.6], [0.4, 0.12, 0.7], [1.9, 0.12, -1.1], [-0.4, 0.12, 1.6]];
const LADDER: V3 = [-4.4, 0.12, -1.4];
const P3: V3 = [1.6, 6.4, 9.4], L3: V3 = [1.9, 0.5, -0.8];
export const S0203: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const tex = useMemo(() => ready ? planTex({slow: 4, med: 4, fast: 4, n: 41}) : null, [ready]);
  const outs = [S.at('done'), S.at('never'), S.at('announce'), S.at('passed', 6)];
  const burn0 = outs[3] + 44;
  const bt = mix(-0.05, 1.05, sm((S.f - burn0) / 60));
  const state = (i: number) => {
    const o = outs[i], f = S.f;
    const swim = sm((f - o) / 22), climb = sm((f - o - 22) / 12), go = sm((f - o - 34) / 14);
    const s0 = SWIM[i];
    let p: V3 = [mix(s0[0], LADDER[0], swim), mix(s0[1], 0.95, climb), mix(s0[2], LADDER[2], swim) + climb * 0.5];
    p = [p[0] - go * 1.4, p[1], p[2] + go * 0.6];
    const bob = (1 - swim) * Math.sin(f * 0.1 + i * 2) * 0.03;
    return {p: [p[0], p[1] + bob, p[2]] as V3, inWater: f < o + 22, gone: go >= 1, fade: 1 - go, threadO: 1 - sm((f - o - 14) / 10)};
  };
  if (!ready || !tex) return null;
  const boardS = project([-0.6, 1.25, -3.9], P3, L3);
  const sparks = Array.from({length: 26}, (_, i) => {
    const t0 = burn0 + 6 + random('sp' + i) * 50, dt = S.f - t0;
    if (dt < 0 || dt > 30) return null;
    const bx = -0.6 + (random('sx' + i) - 0.5) * 3.4, by = 1.25 + (random('sy' + i) - 0.5) * 2.2;
    const [x, y] = project([bx, by + dt * 0.03, -3.9], P3, L3);
    return <circle key={i} cx={x + (random('dx' + i) - 0.5) * dt * 3} cy={y - dt * 2} r={5 - dt * 0.12} fill={C.gold} opacity={1 - dt / 30} />;
  });
  const capCols = [CAP.A, CAP.B, CAP.other, CAP.other2];
  return <>
    <Sky glow={[60, 30]} />
    <Stage3D p={P3} look={L3} fov={38}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow><planeGeometry args={[40, 40]} /><meshStandardMaterial color="#3a3833" roughness={0.95} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0.3]}><planeGeometry args={[10, 5.6]} /><meshStandardMaterial color={L.deep} roughness={0.15} metalness={0.15} toneMapped={false} /></mesh>
      {[[0, -2.55, 10.6, 0.5], [0, 3.15, 10.6, 0.5]].map(([x, z, w, d], i) => <mesh key={i} position={[x, 0.06, z]} receiveShadow castShadow><boxGeometry args={[w, 0.12, d]} /><meshStandardMaterial color="#e6e0d2" roughness={0.7} /></mesh>)}
      {[[-5.25, 0.3], [5.25, 0.3]].map(([x, z], i) => <mesh key={'e' + i} position={[x, 0.06, z]} receiveShadow castShadow><boxGeometry args={[0.5, 0.12, 6.1]} /><meshStandardMaterial color="#e6e0d2" roughness={0.7} /></mesh>)}
      {/* ladder */}
      {[-0.3, 0.3].map(dz => <mesh key={dz} position={[LADDER[0] - 0.55, 0.5, LADDER[2] + dz]} rotation={[0, 0, 0.25]} castShadow><cylinderGeometry args={[0.05, 0.05, 1.3, 10]} /><meshStandardMaterial color="#cfd6da" metalness={0.8} roughness={0.25} /></mesh>)}
      {/* the fence */}
      {Array.from({length: 13}, (_, i) => <mesh key={i} position={[-6 + i, 0.9, -4.3]} castShadow><boxGeometry args={[0.08, 1.8, 0.08]} /><meshStandardMaterial color="#3f5a63" /></mesh>)}
      {[0.4, 1.6].map(y => <mesh key={y} position={[0, y, -4.3]}><boxGeometry args={[12.2, 0.07, 0.07]} /><meshStandardMaterial color="#3f5a63" /></mesh>)}
      {bt < 1.04 ? <BurnBoard tex={tex} t={bt} /> : null}
      {SWIM.map((_, i) => { const s = state(i); return s.gone ? null : <group key={i} position={s.p}>
        <mesh castShadow><sphereGeometry args={[0.2, 24, 18]} /><meshStandardMaterial color={capCols[i]} roughness={0.35} transparent opacity={s.fade} /></mesh>
        {s.inWater ? <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}><ringGeometry args={[0.26, 0.32, 32]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.4} /></mesh> : null}
      </group>; })}
    </Stage3D>
    <Sv>
      {SWIM.map((_, i) => { const s = state(i); if (s.threadO <= 0) return null; const [x, y] = project(s.p, P3, L3); return <path key={i} d={`M${x},${y - 10} Q${(x + boardS[0]) / 2},${Math.min(y, boardS[1]) - 60} ${boardS[0] - 40 + i * 25},${boardS[1] + 30}`} stroke={C.orange} strokeWidth={3.5} fill="none" opacity={s.threadO * S.lin('freeing', 14)} />; })}
      {sparks}
    </Sv>
    <Lbl x={boardS[0] - 80} y={boardS[1] - 190} s={28} wt={700} c={C.gold} o={S.lin('freeing', 12) * (1 - sm((S.f - burn0) / 30))}>the old copy</Lbl>
    <div style={{position: 'absolute', left: 1220, top: 130, width: 650, height: 640, borderRadius: 20, background: 'rgba(16,20,26,0.86)', border: `2px solid ${C.line}`, opacity: S.lin('freeing', 12)}} />
    <Lbl x={1250} y={150} w={600} s={34} wt={800} o={S.lin('freeing', 12)}>the old copy: who's still reading it?</Lbl>
    <Facts x={1250} y={260} w={600} s={30} gap={14} rows={[
      {t: <>count references (<Cd>Arc</Cd>)</>, at: 'count'},
      {t: <>leak it</>, at: 'never'},
      {t: <>garbage collection</>, at: 'garbage'},
      {t: <>each thread announces its pointers <span style={{color: C.dim}}>(hazard pointers)</span></>, at: 'announce'},
      {t: <>wait until every thread has passed a safe point <span style={{color: C.dim}}>(quiescent states)</span></>, at: 'passed', c: C.green},
    ]} />
    <TerminalCard x={1250} y={790} s={26} at="cheap" cmd="" lines={[code.RCU_FREED]} title="Terminal: this example keeps them all" w={600} />
    <Illus x={110} y={130} t="illustration" at="freeing" />
  </>;
};
