// S0402 "A closure that remembers": the T12 toon device. On the shop's paper ground, two comic tags with ink outlines
// stand in a rack: add_one's plain tag, and the closure's tag with a cloth bundle tied on, marked step = 10. On "No" the
// closure tag is pushed into the counter's fn slot; the tag goes in, the bundle catches on the slot and it stops. On the
// generic version an open tray replaces the slot and both tags go in. Every frame value is computed here, outside the canvas.
import React, {useMemo} from 'react';
import {Outlines} from '@react-three/drei';
import {C, FONT, H, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage} from '../rustkit';
import {Illus, Lab, Badge, Question} from '../motifs';
import {Stage3D, project, useBaked, fontsReady, ctx2d, THREE, V3} from '../gallery';
import {PAPER, INK, BRASS, BRASS_D, WOOD, WOOD_L, KRAFT_L, CLOTH, mono, lerp, smooth} from '../world';
import {CAP_STEP, CAP_CALL, DO_TWICE_SIG, CAP_MSG_TRIM, GEN_TWICE_SIG, GEN_TWICE_OUT} from '../code';

const CV = {x: 940, y: 190, w: 920, h: 560};
const CAM = {p: [0.1, 3.26, 7.3] as V3, look: [0.1, 1.06, 0] as V3, fov: 35};
const TW = 1.5, TH = 1.9;                 // tag width and height (world units)
const SLOT_X = 1.9, LIFT = 0.36, REST_Y = 0.04, TRAY_Y = 0.06, LEAN = -0.2;
const P_REST = -2.75, C_REST = -1.1, P_TRAY = 1.05, C_TRAY = 2.75;
const STUCK_Y = 0.045 - TH - 0.125;      // the bundle's underside resting on the slot plate
const toPx = (pt: V3): [number, number] => { const [x, y] = project(pt, CAM.p, CAM.look, CAM.fov, CV.w, CV.h); return [CV.x + x, CV.y + y]; };

type Pose = {x: number; y: number; rx: number};
const tagShape = () => {
  const s = new THREE.Shape(), c = 0.34;
  s.moveTo(-TW / 2, 0); s.lineTo(TW / 2, 0); s.lineTo(TW / 2, TH - c); s.lineTo(TW / 2 - c, TH); s.lineTo(-TW / 2 + c, TH); s.lineTo(-TW / 2, TH - c); s.closePath();
  const h = new THREE.Path(); h.absarc(0, TH - 0.28, 0.09, 0, Math.PI * 2, true); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, {depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1, curveSegments: 24});
  g.translate(0, 0, -0.04); return g;
};
const textTex = (lines: string[], size: number) => {
  const c = document.createElement('canvas'); c.width = 520; c.height = 360; const g = ctx2d(c);
  g.font = `700 ${size}px ${mono}`; g.fillStyle = INK; g.textBaseline = 'middle'; g.textAlign = 'center';
  lines.forEach((l, i) => g.fillText(l, 260, 180 + (i - (lines.length - 1) / 2) * size * 1.25));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
type Kit = {grad: THREE.DataTexture; shape: THREE.ExtrudeGeometry; plain: THREE.CanvasTexture; clos: THREE.CanvasTexture};

const Toon: React.FC<{c: string; grad: THREE.Texture; o?: string; t?: number}> = ({c, grad, o = '#1b1b1b', t = 6}) => (<><meshToonMaterial color={c} gradientMap={grad} /><Outlines thickness={t} color={o} /></>);

const Tag: React.FC<{k: Kit; pose: Pose; tex: THREE.Texture; bundle?: boolean; caught?: number}> = ({k, pose, tex, bundle, caught = 0}) => (
  <group position={[pose.x, pose.y, 0]} rotation={[pose.rx, 0, 0]}>
    <mesh geometry={k.shape}><Toon c={KRAFT_L} grad={k.grad} /></mesh>
    <mesh position={[0, TH - 0.28, 0.065]}><torusGeometry args={[0.13, 0.035, 10, 28]} /><Toon c={BRASS} grad={k.grad} t={3} /></mesh>
    <mesh position={[0, 0.88, 0.066]}><planeGeometry args={[1.3, 0.9]} /><meshBasicMaterial map={tex} transparent toneMapped={false} /></mesh>
    {bundle ? <group position={[0, TH, 0]}>
      {/* the string, looped through the hole */}
      {[0.07, -0.07].map(z => <mesh key={z} position={[0, -0.09, z]}><cylinderGeometry args={[0.022, 0.022, 0.4, 8]} /><meshBasicMaterial color={INK} /></mesh>)}
      <mesh position={[0, 0.12, 0]}><sphereGeometry args={[0.07, 16, 12]} /><meshBasicMaterial color={INK} /></mesh>
      {/* the cloth bundle, tied at the top */}
      <mesh position={[0, 0.42, 0]} scale={[1.1, 0.82, 1]}><sphereGeometry args={[0.36, 40, 28]} /><Toon c={CLOTH[0]} grad={k.grad} o={caught > 0.5 ? C.red : '#1b1b1b'} t={caught > 0.5 ? 9 : 6} /></mesh>
      <mesh position={[0, 0.7, 0]}><cylinderGeometry args={[0.08, 0.11, 0.12, 16]} /><Toon c={CLOTH[0]} grad={k.grad} t={4} /></mesh>
      {[-1, 1].map(s => <mesh key={s} position={[s * 0.1, 0.82, 0]} rotation={[0, 0, -s * 0.45]}><coneGeometry args={[0.1, 0.24, 14]} /><Toon c={CLOTH[0]} grad={k.grad} t={4} /></mesh>)}
    </group> : null}
  </group>
);

const Shop: React.FC<{k: Kit; P: Pose; Q: Pose; showQ: boolean; caught: number; slot: number; tray: number; squash: number}> = ({k, P, Q, showQ, caught, slot, tray, squash}) => (
  <>
    <color attach="background" args={[PAPER]} />
    <directionalLight position={[4, 6, 5]} intensity={3.2} /><ambientLight intensity={0.6} />
    {/* the counter, its top board, the rack */}
    <mesh position={[0, -1.6, 0]}><boxGeometry args={[9.2, 3.0, 2.8]} /><Toon c={WOOD} grad={k.grad} /></mesh>
    <mesh position={[0, -0.05, 0.05]}><boxGeometry args={[9.5, 0.1, 3.0]} /><Toon c={WOOD_L} grad={k.grad} /></mesh>
    <mesh position={[(P_REST + C_REST) / 2, 0.11, 0]}><boxGeometry args={[3.5, 0.22, 0.5]} /><Toon c={WOOD} grad={k.grad} /></mesh>
    {/* the fn slot: a brass plate with a slit the plain tag's shape */}
    {slot > 0 ? <group position={[SLOT_X, 0, 0]}>
      <mesh position={[0, 0.02, 0]}><boxGeometry args={[2.1, 0.04, 0.75]} /><Toon c={BRASS} grad={k.grad} t={4} /></mesh>
      <mesh position={[0, 0.043, 0]}><boxGeometry args={[1.62, 0.01, 0.24]} /><meshBasicMaterial color="#141110" /></mesh>
    </group> : null}
    {/* the open tray */}
    {tray > 0 ? <group position={[SLOT_X, (1 - tray) * 1.6, 0]} scale={[1 + squash * 0.06, 1 - squash * 0.14, 1 + squash * 0.04]}>
      <mesh position={[0, 0.03, 0]}><boxGeometry args={[3.6, 0.06, 1.3]} /><Toon c={KRAFT_L} grad={k.grad} t={4} /></mesh>
      {[0.615, -0.615].map(z => <mesh key={z} position={[0, 0.18, z]}><boxGeometry args={[3.6, 0.36, 0.07]} /><Toon c="#a0703f" grad={k.grad} t={4} /></mesh>)}
      {[1.765, -1.765].map(x => <mesh key={x} position={[x, 0.18, 0]}><boxGeometry args={[0.07, 0.36, 1.3]} /><Toon c="#a0703f" grad={k.grad} t={4} /></mesh>)}
    </group> : null}
    <Tag k={k} pose={P} tex={k.plain} />
    {showQ ? <Tag k={k} pose={Q} tex={k.clos} bundle caught={caught} /> : null}
  </>
);

/** A tag's trip: up out of where it stands, across, and down. */
const trip = (k: number, x0: number, y0: number, x1: number, y1: number, rx1 = 0, down = 10): Pose => {
  if (k <= 0) return {x: x0, y: y0, rx: 0};
  const up = smooth(interpolate(k, [0, 8], [0, 1], CL)), ac = smooth(interpolate(k, [8, 26], [0, 1], CL));
  const dn = interpolate(k, [26, 26 + down], [0, 1], CL);
  const yTop = Math.max(y0, 0) + LIFT;
  return {x: lerp(x0, x1, ac), y: k < 26 ? lerp(y0, yTop, up) : lerp(yTop, y1, dn * dn), rx: lerp(0, rx1, smooth(dn))};
};

export const S0402: React.FC = () => {
  const S = useS();
  const k = useBaked<Kit>(async () => {
    await fontsReady();
    const grad = new THREE.DataTexture(new Uint8Array([90, 170, 255]), 3, 1, THREE.RedFormat); grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
    return {grad, shape: tagShape(), plain: textTex(['add_one'], 112), clos: textTex(['|x|', 'x + step'], 100)};
  }, 'S0402:kit');
  // the closure tag: drops into the rack on "cl"; in on "No" until it catches; out and back on "gen"; into the tray on "takes"
  const kc = S.f - S.at('cl'), kn = S.f - S.at('no', 8), kg = S.f - S.at('gen', 6), kt = S.f - S.at('takes'), kp = S.f - S.at('takes', 12);
  let Q: Pose = {x: C_REST, y: REST_Y + Math.max(0, 1 - kc / 12) ** 2 * 2.4, rx: 0};
  if (kn > 0) { Q = trip(kn, C_REST, REST_Y, SLOT_X, STUCK_Y); if (kn > 36) Q.y += Math.sin(Math.min(1, (kn - 36) / 12) * Math.PI) * 0.07; }
  if (kg > 0) {
    const yTop = REST_Y + LIFT, dn = interpolate(kg, [28, 36], [0, 1], CL);
    Q = {x: lerp(SLOT_X, C_REST, smooth(interpolate(kg, [10, 28], [0, 1], CL))), y: kg < 10 ? lerp(STUCK_Y, yTop, smooth(kg / 10)) : lerp(yTop, REST_Y, dn * dn), rx: 0};
  }
  if (kt > 0) Q = trip(kt, C_REST, REST_Y, C_TRAY, TRAY_Y, LEAN, 8);
  const P = trip(kp, P_REST, REST_Y, P_TRAY, TRAY_Y, LEAN, 8);
  const caught = kn >= 36 && kg <= 0 ? 1 : 0;
  // the tray drops onto the counter on "tr", squashing a little as it lands
  const kr = S.f - S.at('tr');
  const tray = kr > 0 ? (kr < 12 ? (kr / 12) ** 2 : 1) : 0;
  const squash = kr >= 12 && kr < 22 ? Math.sin((kr - 12) / 10 * Math.PI) : 0;
  const slot = kr > 12 ? 0 : 1;
  // HTML labels, placed through the camera
  const clos = S.on('cl') ? 1 : 0;
  // the label sits up and to the left of the bundle, where there is room in every pose (the right side runs out at the
  // slot and in the tray); near the canvas top it is held down, and moved further left by as much, to stay clear of the bundle
  const bundleAt: V3 = [Q.x - 0.7, Q.y + (TH + 0.45) * Math.cos(Q.rx) + 0.5, -Math.sin(-Q.rx) * (TH + 0.45)];
  const [bx0, by0] = toPx(bundleAt);
  const held = Math.max(0, CV.y + 34 - by0);                 // the label is about 190 by 44 px
  const bx = Math.max(bx0 - held, CV.x + 200), by = by0 + held;
  const [px, py] = toPx([SLOT_X, -0.36, 1.45]);
  const plateSwap = S.ease('tr', 12, 8);
  const appear = S.ease('now', 14);
  const stepRed = S.on('carry') && !S.on('gen') ? S.ease('carry', 8) : 0;
  return (<>
    <H at="now" color={C.teal}>A closure that remembers</H>
    {/* the toon shop */}
    <div style={{position: 'absolute', left: CV.x, top: CV.y, width: CV.w, height: CV.h, borderRadius: 18, overflow: 'hidden', opacity: appear, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
      {k ? <Stage3D w={CV.w} h={CV.h} p={CAM.p} look={CAM.look} fov={CAM.fov}>
        <Shop k={k} P={P} Q={Q} showQ={clos > 0} caught={caught} slot={slot} tray={tray} squash={squash} />
      </Stage3D> : null}
    </div>
    {/* the counter's plate: the slot's type, then the tray's */}
    <div style={{position: 'absolute', left: px, top: py, transform: 'translate(-50%, -50%)', opacity: appear * S.ease('still', 10), display: 'grid', justifyItems: 'center', padding: '6px 18px', borderRadius: 8, background: `linear-gradient(${BRASS}, ${BRASS_D})`, border: '2px solid #1b1b1b', fontFamily: mono, fontSize: 26, fontWeight: 700, color: INK, whiteSpace: 'pre'}}>
      <span style={{gridArea: '1 / 1', opacity: 1 - plateSwap}}>fn(i32) -&gt; i32</span>
      <span style={{gridArea: '1 / 1', opacity: plateSwap}}>F: Fn(i32) -&gt; i32</span>
    </div>
    {clos ? <div style={{position: 'absolute', left: bx, top: by, transform: 'translate(-100%, -50%)', opacity: S.ease('cl', 10, 16), fontFamily: mono, fontSize: 28, fontWeight: 700, color: stepRed > 0 ? C.red : INK, whiteSpace: 'pre', padding: '3px 12px', borderRadius: 8, background: PAPER, border: `2px solid ${stepRed > 0 ? C.red : INK}`}}>step = 10</div> : null}
    {/* the code */}
    {S.on('cl') ? <RustCard code={CAP_STEP} x={100} y={262} s={22} at="cl" d={14} /> : null}
    {S.on('cl') ? <RustCard code={CAP_CALL} x={100} y={352} s={22} at="cl" hl={[{line: 0, at: 'cl', d: 4, from: CAP_CALL.indexOf('|x|'), to: CAP_CALL.indexOf('|x|') + '|x| x + step'.length, color: C.gold}]} /> : null}
    {S.on('still') && !S.on('gen', 8) ? <RustCard code={DO_TWICE_SIG} x={100} y={452} s={22} at="still" hl={[{line: 0, at: 'still', d: 8, from: DO_TWICE_SIG.indexOf('fn(i32)'), to: DO_TWICE_SIG.indexOf('fn(i32)') + 'fn(i32) -> i32'.length, color: C.gold}]} out="gen" /> : null}
    {S.on('gen', 8) ? <RustCard code={GEN_TWICE_SIG} x={100} y={452} s={22} at="gen" d={8} hl={[{line: 0, at: 'tr', from: GEN_TWICE_SIG.indexOf('F: Fn'), to: GEN_TWICE_SIG.indexOf('F: Fn') + 'F: Fn(i32) -> i32'.length, color: C.teal}]} /> : null}
    <Question at="q" x={100} y={560} w={620}>Does it compile?</Question>
    <Ring x={800} y={608} />
    {/* the answer */}
    {S.on('no', 8) && !S.on('gen', 12) ? <CompilerMessage text={CAP_MSG_TRIM} x={100} y={770} s={22} at="no" d={8} out="gen" /> : null}
    <Illus x={1300} y={774} t="output trimmed" o={S.on('gen') ? 1 - S.ease('gen', 8) : S.ease('no', 10, 14)} />
    {S.on('all') ? <div style={{position: 'absolute', left: 100, top: 560, display: 'flex', alignItems: 'center', gap: 14, opacity: S.ease('all', 12)}}>
      <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>function pointers have all three:</span>
      {['Fn', 'FnMut', 'FnOnce'].map((t, i) => <div key={t} style={{opacity: S.ease('all', 10, 8 + i * 6)}}><Badge t={t} color={C.violet} s={26} /></div>)}
    </div> : null}
    <Illus x={100} y={632} t="for example" o={S.ease('out', 10)} />
    {S.on('out') ? <TerminalCard x={100} y={672} s={24} at="out" rows={3} lines={GEN_TWICE_OUT.split('\n').map((t, i) => ({t, at: 'out', d: 10 + i * 8}))} /> : null}
    <Lab x={100} y={900} s={28} c={C.text} o={S.ease('c', 12)}>a plain <span style={{fontFamily: mono, color: C.gold}}>fn</span> type: for code like C, which has no closures</Lab>
  </>);
};
