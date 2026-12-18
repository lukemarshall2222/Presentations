// S1 asking the kernel: fourteen desks (three.js + contrast), the gatehouse door (T15 portal),
// three roads up the hill (Rapier vehicle on a height field), slips answered at the window (SVG).
import React, {useMemo} from 'react';
import {MeshPortalMaterial} from '@react-three/drei';
import {contrast} from '@remotion/effects/contrast';
import {C, FONT, MONO, HAND, rgba, useS, Sv, Tx, Lbl, Night, StoneWall, Gatehouse, Slip, Roll, Desk, CCard, SysTab, Laptop, Prov, M, TH, SYS, mix, cl01, seg, sm, useUid} from '../world';
import {Candle3D, stoneTex, haloTex, THREE} from '../world3d';
import {Stage3D, Cam, Settle, useBaked, once, useFontsReady, textTexture, drawTexture, project, V3} from '../lib3d';
import {Fx, Illus, Note} from '../series';
import {HILL, hillGrid, bakeHill, CartRun} from '../bakes';

// ------------------------------------------------------------------ S0101 fourteen desks (three.js, contrast)
const T = 36, IN = 8;                                      // one turn at a desk: 36 frames; 8 frames to walk there
const DESKS: V3[] = Array.from({length: 14}, (_, i) => [-4.5 + (i % 7) * 1.5, 0.52, i < 7 ? -0.95 : 0.95]);
const HOMES: V3[] = [
  ...Array.from({length: 14}, (_, i) => [-7.15 + i * 1.1, 0.02, -4.25] as V3),
  ...Array.from({length: 14}, (_, i) => [-7.15 + i * 1.1, 0.02, 4.25] as V3),
  ...Array.from({length: 6}, (_, i) => [-7.95, 0.02, -2.75 + i * 1.1] as V3),
  ...Array.from({length: 6}, (_, i) => [7.95, 0.02, -2.75 + i * 1.1] as V3),
];
/** Round-robin turns: desk d in slot k takes runnable candle number (14k + d) mod |runnable|. Sleepers leave the
    runnable list from slot kStop + 1; they are chosen among candles with no turn in slots kStop - 1 and kStop. */
const schedule = (stopF: number, slots: number) => {
  const all = HOMES.map((_, i) => i), kStop = Math.floor(stopF / T);
  const asg: number[][] = [];
  let R = all, ptr = 0, sleepers: number[] = [];
  for (let k = 0; k < slots; k++) {
    if (k === kStop + 1) {
      const busy = new Set([...(asg[kStop - 1] ?? []), ...asg[kStop]]);
      sleepers = [3, 9, 17, 22, 30, 37].map(s => { let c = s; while (busy.has(c)) c = (c + 1) % 40; busy.add(c); return c; });
      R = all.filter(c => !sleepers.includes(c)); ptr = ptr % R.length;
    }
    asg.push(Array.from({length: 14}, (_, d) => R[(ptr + d) % R.length])); ptr += 14;
  }
  return {asg, sleepers, kStop};
};
const where = (c: number, f: number, asg: number[][]): {p: V3; atDesk: boolean} => {
  const k = Math.floor(f / T);
  for (const j of [k - 1, k, k + 1]) {
    const d = asg[j]?.indexOf(c) ?? -1; if (d < 0) continue;
    const s = j * T, e = (j + 1) * T, home = HOMES[c], desk = DESKS[d];
    const lerp = (u: number): V3 => { const q = sm(u); return [mix(home[0], desk[0], q), mix(home[1], desk[1], q) + Math.sin(Math.PI * q) * 0.25, mix(home[2], desk[2], q)]; };
    if (f >= s - IN && f < s) return {p: lerp((f - (s - IN)) / IN), atDesk: false};
    if (f >= s && f < e) return {p: desk, atDesk: true};
    if (f >= e && f < e + IN) return {p: lerp(1 - (f - e) / IN), atDesk: false};
  }
  return {p: HOMES[c], atDesk: false};
};
const Scriptorium: React.FC<{tex: THREE.Texture}> = ({tex}) => <>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}><planeGeometry args={[18, 11]} /><meshStandardMaterial map={tex} color="#8a8f9c" roughness={0.95} /></mesh>
  {/* the outer wall and the cell partitions */}
  {[[0, -4.95, 18, 0.5], [0, 4.95, 18, 0.5]].map(([x, z, w, d], i) => <mesh key={i} position={[x, 0.55, z]}><boxGeometry args={[w, 1.1, d]} /><meshStandardMaterial color={M.stoneL} roughness={0.9} /></mesh>)}
  {[[-8.7, 0], [8.7, 0]].map(([x, z], i) => <mesh key={'s' + i} position={[x, 0.55, z]}><boxGeometry args={[0.5, 1.1, 10.4]} /><meshStandardMaterial color={M.stoneL} roughness={0.9} /></mesh>)}
  {Array.from({length: 15}, (_, i) => [-7.7 + i * 1.1, -4.25]).concat(Array.from({length: 15}, (_, i) => [-7.7 + i * 1.1, 4.25])).map(([x, z], i) => <mesh key={'p' + i} position={[x, 0.4, z]}><boxGeometry args={[0.08, 0.8, 0.9]} /><meshStandardMaterial color={M.mortar} /></mesh>)}
  {Array.from({length: 7}, (_, i) => -3.3 + i * 1.1).flatMap(z => [-7.95, 7.95].map(x => [x, z])).map(([x, z], i) => <mesh key={'q' + i} position={[x, 0.4, z]}><boxGeometry args={[0.9, 0.8, 0.08]} /><meshStandardMaterial color={M.mortar} /></mesh>)}
  {HOMES.map((h, i) => <mesh key={'f' + i} position={[h[0], 0.01, h[2]]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.95, 0.8]} /><meshStandardMaterial color="#1a1b20" /></mesh>)}
  {DESKS.map((d, i) => <group key={'d' + i} position={[d[0], 0, d[2]]}>
    <mesh position={[0, 0.26, 0]}><boxGeometry args={[1.15, 0.52, 0.72]} /><meshStandardMaterial color={M.oak} roughness={0.7} /></mesh>
    <mesh position={[0.3, 0.535, 0.05]} rotation={[-Math.PI / 2, 0, 0.2]}><planeGeometry args={[0.4, 0.3]} /><meshStandardMaterial color={M.vellum} /></mesh>
  </group>)}
</>;
export const S0101: React.FC = () => {
  const S = useS();
  const tex = useMemo(() => { const t = stoneTex('scr', 1024, 640, 40); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 1.4); return t; }, []);
  const {asg, sleepers, kStop} = useMemo(() => schedule(S.at('stop'), 40), [S.at('stop')]);
  const k = S.ease('stop', 24, 8);
  const P: V3 = [0, 23, 4.2], L: V3 = [0, 0, -0.1];
  const lab = (i: number) => project([HOMES[i][0], 0.4, HOMES[i][2]], P, L, 36);
  return <>
    <Night />
    <Fx w={1920} h={1080} effects={k > 0 ? [contrast({amount: 1 + 0.6 * k})] : []}>
      <Stage3D p={P} look={L} fov={36} shadows={false} lights={false}>
        <ambientLight intensity={0.22} color="#aab4d6" />
        <directionalLight position={[3, 10, 4]} intensity={0.35} color="#b8c4ff" />
        <Scriptorium tex={tex} />
        {HOMES.map((_, c) => {
          const w = where(c, S.f, asg), sl = sleepers.indexOf(c);
          const lit = sl >= 0 ? 1 - S.lin('stop', 10, sl * 3) : 1;
          return <Candle3D key={c} pos={w.p} h={0.34} r={0.075} wax={c % 5 === 0 ? TH.A : TH.main} lit={lit} f={S.f} seed={c} light={w.atDesk ? 0.9 : 0} halo={w.atDesk ? 1.3 : 0.8} />;
        })}
        {DESKS.map((d, i) => <pointLight key={i} position={[d[0], 1.0, d[2]]} intensity={0.0} />)}
      </Stage3D>
    </Fx>
    <div style={{position: 'absolute', left: 100, top: 110, display: 'flex', gap: 18, alignItems: 'baseline'}}>
      <span style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.text, opacity: S.lin('kernel', 12)}}>the kernel</span>
      <span style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.gold, opacity: S.lin('scheduler', 12)}}>→ its scheduler:</span>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, opacity: S.lin('scheduler', 12, 10)}}>which thread, which core, how long</span>
    </div>
    {S.on('fourteen') ? <div style={{position: 'absolute', left: 100, top: 952, display: 'flex', gap: 16, alignItems: 'center', opacity: S.lin('fourteen', 12)}}>
      <Laptop /><span style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>14 cores: the 14 desks</span>
      <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, opacity: 1 - S.lin('stop', 10)}}>· a candle on a desk is a thread getting processor time</span>
    </div> : null}
    {S.on('stop') ? <Sv>{sleepers.map((c, i) => { const [x, y] = lab(c); const up = HOMES[c][2] < 0; return <g key={i} opacity={S.lin('stop', 12, 14 + i * 3)}>
      <circle cx={x} cy={y} r={30} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="6 6" />
    </g>; })}</Sv> : null}
    <Lbl x={1220} y={952} w={600} s={30} wt={700} c={C.slate} right o={S.lin('stop', 12, 20) * (1 - S.lin('tell', 10))}>waiting: no turns at all</Lbl>
    <Lbl x={1000} y={952} w={820} s={30} wt={700} c={C.gold} right o={S.lin('tell', 12)}>first, it must tell the kernel it's waiting</Lbl>
    <Illus x={1640} y={116} />
  </>;
};

// ------------------------------------------------------------------ S0102 through the gatehouse door (T15 portal)
const DOOR = {x: 1.3, w: 2.2, h: 3.4};
const archShape = (x0: number, w: number, h: number) => { const s = new THREE.Shape(); s.moveTo(x0, 0); s.lineTo(x0 + w, 0); s.lineTo(x0 + w, h - w / 2); s.absarc(x0 + w / 2, h - w / 2, w / 2, 0, Math.PI, false); s.lineTo(x0, 0); return s; };
const OX = DOOR.x + DOOR.w / 2;
const Office: React.FC<{roll: THREE.Texture; f: number; slip?: React.ReactNode}> = ({roll, f, slip}) => <group position={[OX, 0, 0]}>
  <ambientLight intensity={0.5} color="#ffd9a8" />
  <pointLight position={[0.8, 2.4, -0.4]} intensity={14} color="#ffbb70" distance={12} decay={1.4} />
  <mesh position={[0, 2, -4]}><planeGeometry args={[12, 6]} /><meshStandardMaterial color="#5a4230" roughness={1} /></mesh>
  <mesh position={[0, -0.02, -1]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[12, 10]} /><meshStandardMaterial color="#3a2a1e" /></mesh>
  <group position={[0, 0, -1.6]}>
    <mesh position={[0, 0.85, 0]}><boxGeometry args={[2.6, 0.1, 1.3]} /><meshStandardMaterial color={M.oakL} roughness={0.6} /></mesh>
    {[[-1.15, -0.5], [1.15, -0.5], [-1.15, 0.5], [1.15, 0.5]].map(([x, z], i) => <mesh key={i} position={[x, 0.4, z]}><boxGeometry args={[0.1, 0.8, 0.1]} /><meshStandardMaterial color={M.oakD} /></mesh>)}
    <mesh position={[-0.15, 0.91, 0.05]} rotation={[-Math.PI / 2 + 0.05, 0, 0]}><planeGeometry args={[1.5, 1.05]} /><meshStandardMaterial map={roll} roughness={0.9} /></mesh>
    <mesh position={[-0.15, 0.95, -0.5]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.05, 0.05, 1.7, 16]} /><meshStandardMaterial color={M.oak} /></mesh>
    <mesh position={[-0.15, 0.95, 0.6]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.05, 0.05, 1.7, 16]} /><meshStandardMaterial color={M.oak} /></mesh>
    <Candle3D pos={[0.95, 0.9, -0.2]} h={0.32} r={0.06} lit={1} f={f} seed={4} light={0} halo={1.4} />
  </group>
</group>;
const slipPath = (u: number): V3 => {
  // outside: from the left, to the window, then to the door, then through it
  const A: V3 = [-7.5, 2.4, 2.2], B: V3 = [-2.6, 1.75, 0.55], Cc: V3 = [DOOR.x + DOOR.w / 2, 1.6, 0.6], D: V3 = [DOOR.x + DOOR.w / 2, 1.5, -1.5];
  const L = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
  if (u < 1) return L(A, B, sm(u));
  if (u < 2) return L(B, Cc, sm(u - 1));
  return L(Cc, D, sm(u - 2));
};
export const S0102: React.FC = () => {
  const S = useS();
  const fonts = useFontsReady();
  const tex = useMemo(() => fonts ? {
    a: textTexture(['File::open(…)'], {size: 64, w: 640, h: 160, x: 320, y0: 82, align: 'center', color: M.ink, bg: '#efe6cf'}),
    b: textTexture(['open(…)'], {size: 64, w: 640, h: 160, x: 320, y0: 82, align: 'center', color: M.ink, bg: '#efe6cf'}),
    stone: (() => { const t = stoneTex('gate', 1024, 512, 44); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.16, 0.24); return t; })(),
    roll: drawTexture(512, 360, g => { g.fillStyle = M.vellum; g.fillRect(0, 0, 512, 360); g.fillStyle = M.ink; g.font = `700 34px ${HAND}`; g.fillText('the waking roll', 140, 46);
      [7, 8, 9, 10, 11].forEach((n, i) => { g.globalAlpha = 0.4; g.fillRect(24, 96 + i * 52, 464, 2); g.globalAlpha = 1; g.fillText(`cell ${n}`, 30, 86 + i * 52); }); }),
  } : null, [fonts]);
  const geo = useMemo(() => {
    const wall = new THREE.Shape(); wall.moveTo(-9, 0); wall.lineTo(9, 0); wall.lineTo(9, 6); wall.lineTo(-9, 6); wall.lineTo(-9, 0);
    wall.holes.push(archShape(DOOR.x, DOOR.w, DOOR.h) as any);
    const win = new THREE.Path(); win.moveTo(-3.2, 1.25); win.lineTo(-2.0, 1.25); win.lineTo(-2.0, 2.25); win.lineTo(-3.2, 2.25); win.lineTo(-3.2, 1.25); wall.holes.push(win);
    return {wall: new THREE.ExtrudeGeometry(wall, {depth: 0.5, bevelEnabled: false}), door: new THREE.ShapeGeometry(archShape(DOOR.x, DOOR.w, DOOR.h))};
  }, []);
  // the slip: in on "file", rewritten at the window on "open", through the door on "syscall"
  const u = S.f < S.at('open') ? S.lin('file', S.at('open') - S.at('file') - 4) : S.f < S.at('syscall') ? 1 + S.lin('open', Math.max(10, S.at('syscall') - S.at('open') - 6), 14) : 2 + S.lin('syscall', 26);
  const rewritten = S.on('open', 8);
  const flash = S.on('open') ? Math.max(0, 1 - Math.abs(S.f - S.at('open', 8)) / 8) : 0;
  const dolly = S.ease('syscall', 34, 4);
  const cut = S.on('syscall', 34);
  const sp = slipPath(u);
  const camOut: V3 = [mix(-1.2, OX, dolly), mix(2.3, 1.75, dolly), mix(9.5, 1.15, dolly)];
  const lookOut: V3 = [mix(-0.6, OX, dolly), mix(1.8, 1.5, dolly), mix(0, -3, dolly)];
  const inside = S.ease('syscall', 60, 34);
  const camIn: V3 = [mix(OX, OX + 0.1, inside), mix(1.75, 2.3, inside), mix(1.15, 1.6, inside)], lookIn: V3 = [OX, mix(1.5, 0.8, inside), mix(-3, -1.6, inside)];
  const slipMesh = (p: V3, rot: number) => tex ? <mesh position={p} rotation={[0, rot, 0]}><planeGeometry args={[1.5, 0.375]} /><meshBasicMaterial map={rewritten ? tex.b : tex.a} color={flash > 0 ? '#ffffff' : '#e8dcc0'} toneMapped={false} side={THREE.DoubleSide} /></mesh> : null;
  const landed = S.lin('syscall', 24, 44);
  return <>
    <Night />
    {tex ? <Stage3D p={cut ? camIn : camOut} look={cut ? lookIn : lookOut} fov={40} shadows={false} lights={false} h={1080}>
      <Settle />
      {cut ? <><color attach="background" args={['#24170f']} /><Office roll={tex.roll} f={S.f} />{slipMesh([OX + mix(0, 0.55, landed), mix(1.5, 0.98, landed), mix(-1.5, -1.35, landed)], -0.3 * landed)}</> : <>
        <color attach="background" args={[M.night]} />
        <ambientLight intensity={0.6} color="#aab4d6" />
        <directionalLight position={[-4, 6, 8]} intensity={2.2} color="#c8d2ff" />
        <mesh geometry={geo.wall}><meshStandardMaterial map={tex.stone} color="#9aa0ae" roughness={0.95} /></mesh>
        <mesh geometry={geo.door} position={[0, 0, 0.25]}>
          <MeshPortalMaterial resolution={1024} blur={0}><color attach="background" args={['#24170f']} /><Office roll={tex.roll} f={S.f} />{u > 2 ? slipMesh(sp, 0) : null}</MeshPortalMaterial>
        </mesh>
        <mesh position={[-2.6, 1.75, 0.1]}><planeGeometry args={[1.2, 1.0]} /><meshBasicMaterial color={M.halo} toneMapped={false} transparent opacity={0.55} /></mesh>
        {[-2.9, -2.6, -2.3].map(x => <mesh key={x} position={[x, 1.75, 0.45]}><cylinderGeometry args={[0.03, 0.03, 1.0, 8]} /><meshStandardMaterial color={M.iron} /></mesh>)}
        <mesh position={[-2.6, 1.22, 0.65]}><boxGeometry args={[1.5, 0.08, 0.4]} /><meshStandardMaterial color={M.oakL} /></mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 4]}><planeGeometry args={[30, 10]} /><meshStandardMaterial color="#1c1d22" /></mesh>
        {S.on('file') ? slipMesh(sp, 0) : null}
      </>}
    </Stage3D> : null}
    <Lbl x={100} y={124} s={34} wt={700} c={C.dim} o={(1 - S.lin('syscall', 10)) * S.lin(0, 12)}>the gatehouse: the system's libraries</Lbl>
    <Lbl x={100} y={124} s={34} wt={700} c={C.gold} o={S.lin('syscall', 12, 40)}>the inner office: the kernel's own room</Lbl>
    {/* the chain of four cards */}
    <div style={{position: 'absolute', left: 100, top: 846, width: 1720, height: 150, background: 'rgba(10,11,16,0.72)', borderRadius: 18, opacity: S.lin('file', 12)}} />
    {([['Rust', 'File::open(…)', 'file', C.violet], ['the C library', 'open(…)', 'open', C.teal], ['one instruction', 'syscall', 'literal', C.gold], ['', 'the kernel', 'syscall', C.text]] as const).map(([t, n, cue, col], i) => {
      const x = 130 + i * 430;
      return <div key={i} style={{position: 'absolute', left: x, top: 864, width: 360, opacity: S.lin(cue, 12, i === 3 ? 30 : 0)}}>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, height: 34}}>{t}</div>
        <div style={{display: 'inline-block', marginTop: 6, padding: '10px 18px', borderRadius: 10, background: '#101318', border: `2px solid ${rgba(col, 0.6)}`, borderLeft: `6px solid ${col}`,
          fontFamily: i === 3 ? FONT : MONO, fontSize: 32, fontWeight: i === 3 ? 800 : 600, color: C.text}}>{n}</div>
        {i < 3 ? <div style={{position: 'absolute', left: 372, top: 50, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.dim}}>→</div> : null}
      </div>;
    })}
    <Illus x={1640} y={128} />
  </>;
};

// ------------------------------------------------------------------ S0103 three roads up the hill (Rapier vehicle on a height field)
const hillGeo = (h: Float32Array) => {
  const n = HILL.n, g = new THREE.BufferGeometry(), pos: number[] = [], col: number[] = [], idx: number[] = [];
  for (let c = 0; c <= n; c++) for (let r = 0; r <= n; r++) {
    const x = -HILL.Wd / 2 + (c / n) * HILL.Wd, z = -HILL.L / 2 + (r / n) * HILL.L, y = h[r + c * (n + 1)];
    pos.push(x, y, z);
    const onRoad = Math.abs(x - HILL.road) < HILL.half, onTrack = Math.abs(x - HILL.track) < HILL.half;
    const k = 0.85 + 0.15 * Math.sin(x * 3.1 + z * 2.3);
    const base = onRoad ? [0.47, 0.45, 0.42] : onTrack ? [0.42, 0.34, 0.24] : [0.2, 0.26, 0.2];
    col.push(base[0] * k, base[1] * k, base[2] * k);
  }
  for (let c = 0; c < n; c++) for (let r = 0; r < n; r++) { const a = r + c * (n + 1), b = r + (c + 1) * (n + 1); idx.push(a, a + 1, b, b, a + 1, b + 1); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};
const Cart: React.FC<{pose: {p: V3; q: [number, number, number, number]}; c?: string}> = ({pose, c = M.oakL}) => (
  <group position={pose.p} quaternion={new THREE.Quaternion(...pose.q)}>
    <mesh position={[0, 0.05, 0]}><boxGeometry args={[0.84, 0.36, 1.4]} /><meshStandardMaterial color={c} roughness={0.7} /></mesh>
    <mesh position={[0, 0.3, 0.1]}><boxGeometry args={[0.7, 0.2, 0.9]} /><meshStandardMaterial color={M.vellum} roughness={0.9} /></mesh>
    {[[-0.48, 0.5], [0.48, 0.5], [-0.48, -0.5], [0.48, -0.5]].map(([x, z], i) => <mesh key={i} position={[x, -0.32, z]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.2, 0.2, 0.1, 18]} /><meshStandardMaterial color={M.oakD} /></mesh>)}
  </group>
);
const GateTop: React.FC<{h: (x: number) => number}> = ({h}) => <group position={[0, h(0), HILL.gateZ + 1.4]}>
  <mesh position={[0, 1.5, 0.6]}><boxGeometry args={[11, 3, 0.8]} /><meshStandardMaterial color={M.stoneL} roughness={0.9} /></mesh>
  <mesh position={[0, 3.3, 0.6]}><boxGeometry args={[3.2, 1.2, 0.9]} /><meshStandardMaterial color={M.stoneL} /></mesh>
  <mesh position={[HILL.road, 0.9, 0.15]}><boxGeometry args={[1.5, 1.9, 0.1]} /><meshBasicMaterial color={M.halo} toneMapped={false} /></mesh>
  <mesh position={[HILL.track, 0.7, 0.15]}><boxGeometry args={[1.1, 1.4, 0.1]} /><meshBasicMaterial color={M.halo} toneMapped={false} /></mesh>
</group>;
type HillBakes = {lin: CartRun; mac: CartRun[]};
const bakeHills = async (): Promise<HillBakes> => ({lin: await bakeHill(0, [HILL.track], 150), mac: [await bakeHill(1, [HILL.track, HILL.road], 150), await bakeHill(2, [HILL.track, HILL.road], 150), await bakeHill(3, [HILL.track, HILL.road], 150)]});
const SPEED = 1.45;
export const S0103: React.FC = () => {
  const S = useS();
  const baked = useBaked(() => once('hills-s0103', bakeHills));
  const grids = useMemo(() => [0, 1, 2, 3].map(hillGrid), []);
  const tLin = S.at('linux'), tMac = S.at('mac'), per = Math.floor((S.at('mac') - S.at('linux')) / 3), perM = Math.floor((S.at('windows') - S.at('mac')) / 3);
  const phase = S.f < tMac ? 'lin' : 'mac';
  const ver = phase === 'lin' ? Math.max(0, Math.min(2, Math.floor((S.f - tLin) / per))) : Math.min(2, Math.floor((S.f - tMac) / perM));
  const local = phase === 'lin' ? S.f - tLin - ver * per : S.f - tMac - ver * perM;
  // the hillside: the Linux hill, or a macOS hill regenerated (morphed over 12 frames) for each version
  const geo = useMemo(() => {
    const target = phase === 'lin' ? grids[0] : grids[1 + ver];
    const prev = phase === 'lin' ? grids[0] : ver === 0 ? grids[0] : grids[ver];
    const t = phase === 'lin' ? 1 : sm(local / 12);
    const h = new Float32Array(target.length); for (let i = 0; i < h.length; i++) h[i] = mix(prev[i], target[i], t);
    return hillGeo(h);
  }, [phase, ver, Math.min(12, Math.max(0, Math.round(local)))]);
  const run = baked ? (phase === 'lin' ? baked.lin : baked.mac[ver]) : null;
  const k = Math.max(0, Math.min(149, Math.floor((S.f < tLin ? 0 : local - 6) * SPEED)));
  const poses = run ? run.frames[k] : null;
  const P: V3 = [0.6, 9.5, -19.5], L: V3 = [0.2, 2.8, 1.5];
  const vtag = ['v1', 'v2', 'v3'][ver];
  const outcome = (i: number) => { if (!run) return null; const e = run.first[i]; return e.kind !== 'none' && k >= e.at ? e.kind : null; };
  const label = (kind: string | null) => kind === 'arrived' ? ['arrived', C.green] : kind === 'slewed' ? ['slewed off the line', C.red] : kind === 'tipped' ? ['tipped over', C.red] : null;
  const cartXY = (i: number) => poses ? project([poses[i].p[0], poses[i].p[1] + 0.9, poses[i].p[2]], P, L, 40) : [0, 0];
  const winOn = S.on('windows');
  return <>
    <Night moon={[30, 6]} />
    <Stage3D p={P} look={L} fov={40} shadows lights={false}>
      <ambientLight intensity={0.5} color="#9fb0d8" />
      <directionalLight position={[-6, 14, -10]} intensity={1.8} color="#cdd8ff" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={14} shadow-camera-bottom={-14} />
      <mesh geometry={geo} receiveShadow><meshStandardMaterial vertexColors roughness={0.95} flatShading /></mesh>
      <GateTop h={() => HILL.slope * (HILL.gateZ + 1.4 + HILL.L / 2)} />
      {poses ? poses.map((p, i) => <Cart key={i} pose={p} c={i === 0 ? M.oakL : '#8b7350'} />) : null}
    </Stage3D>
    {/* the text tabs */}
    <div style={{position: 'absolute', left: 100, top: 124, width: 760}}>
      <div style={{opacity: S.lin('linux', 12), display: 'flex', gap: 14, alignItems: 'center'}}><SysTab sys="linux" s={28} /><span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>system calls: stable; direct calls allowed</span></div>
      <div style={{opacity: S.lin('mac', 12), display: 'flex', gap: 14, alignItems: 'center', marginTop: 14}}><SysTab sys="mac" s={28} /><span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>only the system's libraries are stable</span></div>
      <div style={{opacity: S.lin('windows', 12), display: 'flex', gap: 14, alignItems: 'center', marginTop: 14}}><SysTab sys="win" s={28} /><span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>only the system's libraries are stable</span></div>
    </div>
    {S.on('linux') ? <div style={{position: 'absolute', left: 1580, top: 124, textAlign: 'right', width: 240}}>
      <div style={{fontFamily: MONO, fontSize: 56, fontWeight: 700, color: phase === 'lin' ? SYS.linux.c : winOn ? SYS.win.c : SYS.mac.c}}>{vtag}</div>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>{phase === 'lin' ? 'Linux version' : winOn ? 'macOS or Windows' : 'macOS version'}</div>
    </div> : null}
    {phase === 'lin' && S.on('linux') ? <Lbl x={1300} y={600} w={520} s={30} wt={800} c={SYS.linux.c} right o={S.lin('linux', 12, 10)}>the track: won't change</Lbl> : null}
    {phase === 'mac' ? <><Lbl x={100} y={600} w={420} s={30} wt={800} c={C.dim}>the paved road</Lbl><Lbl x={1400} y={600} w={420} s={30} wt={800} c={C.dim} right>the direct line</Lbl></> : null}
    {poses ? poses.map((_, i) => { const l = label(outcome(i)); if (!l) return null; const [x, y] = cartXY(i);
      return <Lbl key={i} x={x - 200} y={Math.max(290, y - 70)} w={400} s={30} wt={800} c={l[1]} center style={{textShadow: '0 2px 8px #000'}}>{l[0]}</Lbl>; }) : null}
    <Illus x={100} y={960} />
  </>;
};

// ------------------------------------------------------------------ S0104 answered at the window (SVG)
type Req = {t: string; wait: boolean};
const REQS: Req[] = ['lock', 'unlock', 'lock', 'unlock', 'lock', 'unlock', 'lock', 'unlock', 'lock', 'unlock', 'lock', 'unlock', 'lock', 'unlock'].map((t, i) => ({t: 'pthread_mutex_' + t, wait: i === 4 || i === 10}));
export const S0104: React.FC = () => {
  const S = useS();
  const W = {x: 49, y: 526};                                // a slip on the window's sill (the gatehouse window is at x 165–333)
  const per = 9;
  const slipAt = (phaseCue: string, endCue: string | null, everyToKernel: boolean) => {
    if (!S.on(phaseCue)) return [] as React.ReactNode[];
    const f = S.f - S.at(phaseCue, 6), until = endCue ? S.at(endCue) - S.at(phaseCue, 6) : 1e9;
    const out: React.ReactNode[] = [];
    REQS.forEach((r, i) => {
      const t0 = i * per, g = f - t0; if (g < 0 || t0 > until) return;
      const toK = everyToKernel || r.wait;
      const arrive = sm(cl01(g / 8));
      let x = mix(-440, W.x, arrive), y = W.y, o = 1;
      if (toK) {
        const a1 = sm(cl01((g - 10) / 10)), a2 = sm(cl01((g - 20) / 16));
        x = mix(mix(x, 720, a1), 1430, a2); y = mix(W.y, 690, a1); o = 1 - cl01((g - 36) / 8);
      } else o = 1 - cl01((g - 18) / 8);
      if (o <= 0) return;
      out.push(<Slip key={i} x={x} y={y} w={400} s={26} lines={[r.t + '()']} rot={-2 + (i % 3)} o={o} tick={!toK ? cl01((g - 8) / 6) : 0} />);
    });
    return out;
  };
  const sentEvery = Math.min(14, Math.max(0, Math.floor((S.f - S.at('every', 6) - 10) / per) + 1));
  const lib = S.on('library'); const fl = S.f - S.at('library', 6);
  const sentLib = REQS.filter((r, i) => r.wait && fl - i * per >= 10).length, seenLib = Math.min(14, Math.max(0, Math.floor(fl / per) + 1));
  return <>
    <Night />
    <Sv>
      <StoneWall x={0} y={330} w={1920} h={700} seed="gw" />
      <Gatehouse x={120} y={340} w={560} h={640} seed="gh" lightWin={0.8} />
      {/* the corridor to the inner office */}
      <rect x={700} y={700} width={720} height={70} fill="#15161c" stroke={M.mortar} strokeWidth={3} />
      <rect x={1420} y={420} width={420} height={500} rx={10} fill="#2a1d14" stroke={M.oakD} strokeWidth={4} />
      <Desk x={1460} y={700} w={340} />
      <rect x={1500} y={640} width={260} height={60} fill={M.vellum} />
      <Tx x={1630} y={680} s={26} w={700} f={HAND} c={M.ink}>the waking roll</Tx>
      <Tx x={1630} y={470} s={30} w={800} c={C.gold}>the kernel</Tx>
      {slipAt('every', 'library', true)}
      {slipAt('library', null, false)}
    </Sv>
    <Lbl x={100} y={124} s={34} wt={800} c={C.text} o={S.lin('posix', 12)}>the C library <span style={{color: C.dim, fontWeight: 600}}>+ POSIX:</span> <span style={{color: C.gold}}>pthreads</span></Lbl>
    <div style={{position: 'absolute', left: 100, top: 190, display: 'flex', flexWrap: 'wrap', gap: 14, width: 1700}}>
      {['pthread_create', 'pthread_join', 'pthread_mutex_t', 'pthread_rwlock_t', 'pthread_cond_t'].map((n, i) => <div key={n} style={{opacity: S.lin('pthreads', 12, i * 4)}}><CCard name={n} s={28} /></div>)}
    </div>
    <Lbl x={100} y={262} s={26} wt={600} c={C.dim} i o={S.lin('pthreads', 12, 24)}>also barriers, spin locks and one-time initialization (not shown here)</Lbl>
    {S.on('every') ? <div style={{position: 'absolute', left: 760, top: 380, width: 620, opacity: S.lin('every', 10) * (lib ? 0.45 : 1)}}>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>a system call for every lock and unlock</div>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.red}}>to the kernel: {sentEvery} of {Math.max(sentEvery, Math.min(14, Math.floor((S.f - S.at('every', 6)) / per) + 1))}</div>
    </div> : null}
    {lib ? <div style={{position: 'absolute', left: 760, top: 488, width: 620, opacity: S.lin('library', 10)}}>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>most of the work in the library</div>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.green}}>to the kernel: {sentLib} of {seenLib}</div>
    </div> : null}
    {S.on('faster') ? <Lbl x={760} y={596} w={620} s={34} wt={800} c={C.gold} o={S.lin('faster', 12)}>usually faster</Lbl> : null}
    <Illus x={1640} y={128} />
  </>;
};
void Roll; void Prov; void Note; void Tx; void haloTex; void Cam; void useUid; void seg; void TH;
