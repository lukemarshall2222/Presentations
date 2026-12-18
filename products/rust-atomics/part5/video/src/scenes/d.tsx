// S3: panics instead of undefined behaviour
import React, {useMemo, useLayoutEffect, useEffect} from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {filmBurn} from '@remotion/effects/film-burn';
import {Flow} from 'three/examples/jsm/modifiers/CurveModifier.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {C, FONT, MONO, HAND, rgba, useS, P, Park, Sv, Tx, mix, seg, ease, cl01, Vignette, Hand, Parcel, DropSite, dropG, LampPost, PinAt, Enamel, Gate, TH, BW, BH, Wall, wallG} from '../world';
import {Illus, Note, Fx} from '../series';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Ring} from '../kit';
import {Stage3D, THREE, Matter, bakeMatter, snapAt, useFontsReady, V3} from '../lib3d';
import {Head} from './c';
import * as code from '../code';

type K = string | number;

// ------------------------------------------------------------------ S0301 · look before you reach
export const S0301: React.FC = () => {
  const S = useS();
  const VX = 1000, VY = 140, VW = 820, VH = 640, X = 90, Y = 520 - 7 * BH, D = dropG(X, Y, 5, 7, 2, 3, 110);
  // the hand goes to the lamp post first; no pin, so the sign flips down and the hand withdraws
  const go = S.ease('receive', 20), back = S.ease('panics', 20, 26);
  const hx = mix(D.lx + 420, D.lx + 120, go) + back * 300;
  const flip = S.ease('panics', 14);
  const glanceDim = S.lin('relaxed', 20);
  const gc = `rgb(${Math.round(mix(95, 154, glanceDim))},${Math.round(mix(217, 163, glanceDim))},${Math.round(mix(154, 181, glanceDim))})`;
  return <>
    <RustCard code={code.STEP1_RECV} x={90} y={140} s={28} at={0} d={4}
      hl={[{line: 2, at: 'receive', color: C.green}, {line: 3, at: 'panics', color: C.red}, {line: 0, at: 'receive', d: 40, color: C.slate}]} />
    <RustCard code={code.IS_READY_RLX} x={90} y={520} s={28} at="relaxed" d={-6} hl={[{line: 1, at: 'relaxed', from: 20, to: 27, color: C.slate}]} />
    <Vignette x={VX} y={VY} w={VW} h={VH} id="v31" ground={0.81} dusk={0.7}>
      <DropSite x={X} y={Y} cols={5} rows={7} lc={2} lr={3} lampDx={110} lampH={470} id="d31" pin={0} />
      {/* the separate glance from across the path: is_ready, a hint */}
      <path d={`M${VW - 20},${50} Q${D.lx + 160},${10} ${D.lx + 30},${D.pinY - 10}`} stroke={gc} strokeWidth={5} strokeDasharray="12 9" fill="none" opacity={S.lin(0, 14, 10)} />
      <text x={VW - 30} y={40} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={26} fill={gc} opacity={S.lin(0, 14, 10)}>is_ready()</text>
      {go > 0 && back < 1 ? <Hand x={hx} y={D.pinY} ang={180} kind="bare" s={0.45} /> : null}
      <Enamel x={D.cx} y={D.hy - 26} w={380} h={70} s={26} flip={flip}>no message available!</Enamel>
    </Vignette>
    <Head x={90} y={740} at="relaxed" d={20} s={34} c={C.slate}>is_ready(): only a hint</Head>
    {S.on('order') ? <Sv>
      <g opacity={S.lin('order', 12)}>
        <text x={90} y={860} fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.text}>ready, in its one order of changes:</text>
        <rect x={90} y={890} width={180} height={64} rx={12} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />
        <text x={180} y={933} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.text}>false</text>
        <text x={300} y={933} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.text}>⇒</text>
        <rect x={330} y={890} width={180} height={64} rx={12} fill={rgba(C.green, 0.2)} stroke={C.green} strokeWidth={3} />
        <text x={420} y={933} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.text}>true</text>
        <text x={540} y={933} fontFamily={FONT} fontWeight={600} fontSize={28} fill={C.dim}>once a thread has seen true, it can't read false again</text>
      </g>
    </Sv> : null}
  </>;
};

// ------------------------------------------------------------------ S0302 · the copy that never forms (linearProgressivePixelate)
export const S0302: React.FC = () => {
  const S = useS();
  const VX = 90, VY = 130, VW = 1730, VH = 470, X = 520, Y = 380 - 6 * BH, D = dropG(X, Y, 6, 6, 2, 2, 140);
  const first = S.ease('first', 20), firstBack = S.ease('first', 22, 26);
  const took = S.on('first', 20);
  const second = S.ease('later', 18), secondBack = S.ease('later', 20, 46);
  const ghostP = seg(S.f, S.at('later', 18), S.at('later', 48));
  const flip = S.ease('later', 14, 22);
  const hx1 = mix(D.cx + 640, D.cx + 30, first - firstBack);
  const hx2 = mix(D.cx + 640, D.cx + 30, second - secondBack * 0.6);
  // the ghost parcel forming in the second palm, in screen coordinates, for the effect
  const gx = VX + hx2 + 30, gy = VY + D.cy;
  const lift = S.ease('unsafe', 18), drop = S.ease('moves', 30);
  const G = rustGeom(90, 640, 28);
  return <>
    <Vignette x={VX} y={VY} w={VW} h={VH} id="v32" ground={0.81} dusk={0.6}>
      <DropSite x={X} y={Y} cols={6} rows={6} lc={2} lr={2} lampDx={140} lampH={380} id="d32" pin={took ? 0 : 1}
        inside={!took ? <Parcel x={D.cx} y={D.cy} w={D.hw - 10} h={D.hh - 10} /> : null} />
      {first - firstBack > 0 || (S.on('first') && !S.on('first', 48)) ? <Hand x={hx1} y={D.cy} ang={180} kind="bare" s={0.45} holding={took ? <Parcel x={-30} y={0} w={D.hw - 10} h={D.hh - 10} /> : null} /> : null}
      {/* the pin comes out with the parcel: one motion */}
      {took && !S.on('first', 48) ? <g transform={`translate(${(hx1 - D.cx - 30)},0)`}><PinAt x={D.lx + 11} y={D.pinY} p={1} /></g> : null}
      {S.on('first', 48) ? <g opacity={S.lin('first', 10, 48)}><Parcel x={200} y={D.ground + 26} w={110} h={46} /><PinAt x={280} y={D.ground + 26} p={1} />
        <text x={360} y={D.ground + 36} textAnchor="start" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>first receive</text></g> : null}
      {second - secondBack > 0 ? <Hand x={hx2} y={D.cy} ang={180} kind="bare" s={0.45} /> : null}
      <Enamel x={D.cx} y={D.hy - 26} w={380} h={70} s={26} flip={flip}>no message available!</Enamel>
    </Vignette>
    {ghostP > 0 && ghostP < 1 ? <Fx x={gx - 70} y={gy - 40} w={140} h={80} style={{opacity: 1 - seg(ghostP, 0.75, 1)}}
      effects={[linearProgressivePixelate({start: [1, 0.5], end: [0, 0.5], startBlockSize: 1 + 6 * ghostP, endBlockSize: 2 + 40 * ghostP})]}>
      <svg width={140} height={80}><g transform="translate(70,40)"><Parcel x={0} y={0} w={D.hw - 10} h={D.hh - 10} o={0.55 + 0.3 * Math.min(1, ghostP * 4)} c="#d9b27f" /></g></svg>
    </Fx> : null}
    <RustCard code={code.CHECKED_RECV} x={90} y={640} s={28} at="swap" d={-10}
      hl={[{line: 1, at: 'swap', from: 22, to: 44, color: C.gold}, {line: 4, at: 'moves', d: 26, color: C.violet}, {line: 5, at: 'moves', d: 26, from: 4, to: 10, color: C.violet}]} />
    {/* the word unsafe lifts off the signature and settles on the block inside */}
    {S.on('unsafe') && drop < 1 ? <div style={{position: 'absolute', left: mix(G.colX(4), G.colX(4), drop), top: mix(G.lineTop(0) - 50 - lift * 10, G.lineTop(5), drop), opacity: S.lin('unsafe', 8) * (1 - seg(drop, 0.85, 1)),
      fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.violet, background: rgba(C.violet, 0.15), border: `2px solid ${C.violet}`, borderRadius: 8, padding: '0 8px'}}>unsafe</div> : null}
    <Head x={1300} y={700} at="unsafe" s={32} c={C.green}>receive() is no longer unsafe</Head>
  </>;
};

// ------------------------------------------------------------------ S0303 · one ribbon (Matter.js)
const RB = {Lx: -60, Rx: 800, Sy: 330, L: 400, ribX: 360, tray: {x: 460, y: 610, w: 230}};
const {Bodies, Body, Composite, Constraint} = Matter;
/** Two arms swing up from shoulders off either side; the scripted part is who stops where. Tuned so orange's hand
    reaches the ribbon first and is held there, and slate's passes it a frame later and lets its parcel fly into the tray. */
const bakeArms = () => bakeMatter(150, (e) => {
  e.gravity.y = 1.0;
  const mk = (sx: number) => {
    const arm = Bodies.rectangle(sx, RB.Sy + RB.L / 2, RB.L, 40, {angle: Math.PI / 2, frictionAir: 0.02, collisionFilter: {group: -1, mask: 0}});
    const pin = Constraint.create({pointA: {x: sx, y: RB.Sy}, bodyB: arm, pointB: {x: 0, y: -RB.L / 2}, stiffness: 1, length: 0});
    return {arm, pin};
  };
  const Lf = mk(RB.Lx), Rt = mk(RB.Rx);
  const parcel = Bodies.rectangle(RB.Rx, RB.Sy + RB.L, 80, 34, {friction: 0.6, restitution: 0.1});
  const T = RB.tray;
  const tray = [Bodies.rectangle(T.x, T.y + 20, T.w, 14, {isStatic: true}), Bodies.rectangle(T.x - T.w / 2, T.y, 12, 54, {isStatic: true}), Bodies.rectangle(T.x + T.w / 2, T.y, 12, 54, {isStatic: true})];
  Composite.add(e.world, [Lf.arm, Lf.pin, Rt.arm, Rt.pin, parcel, ...tray]);
  parcel.collisionFilter.mask = 0;
  const hand = (b: Matter.Body) => ({x: b.position.x + Math.cos(b.angle) * RB.L / 2, y: b.position.y + Math.sin(b.angle) * RB.L / 2});
  let prev = hand(Rt.arm);
  return {track: [Lf.arm, Rt.arm, parcel], each: (k) => {
    if (k === 0) { Body.setAngularVelocity(Lf.arm, -0.115); Body.setAngularVelocity(Rt.arm, 0.13); }
    if (k === 17) Body.setStatic(Lf.arm, true);
    const h = hand(Rt.arm);
    if (k < 18) { Body.setPosition(parcel, h); Body.setVelocity(parcel, {x: 0, y: 0}); }
    if (k === 18) { Body.setVelocity(parcel, {x: (h.x - prev.x) / 2, y: (h.y - prev.y) / 2}); parcel.collisionFilter.mask = 0xffffffff; }
    prev = h;
  }};
}, 6);
export const S0303: React.FC = () => {
  const S = useS();
  const VX = 1080, VY = 140, VW = 740, VH = 820;
  const B = useMemo(bakeArms, []);
  const k0 = S.at('swaps'), k = S.f - k0;
  const sn = snapAt(B, Math.max(0, k));
  const tied = S.on('swaps', 22);
  const handAt = (b: {x: number; y: number; a: number}, dir: number) => ({x: b.x + dir * Math.cos(b.a) * RB.L / 2, y: b.y + Math.sin(b.a) * RB.L / 2 * dir});
  const arm = (b: {x: number; y: number; a: number}, kind: 'glove' | 'slate', dir: number) => {
    const hx = b.x + Math.cos(b.a) * RB.L / 2, hy = b.y + Math.sin(b.a) * RB.L / 2;
    const ang = (b.a * 180) / Math.PI; void dir;
    return <Hand x={hx} y={hy} ang={ang} kind={kind} s={0.5} grip={kind === 'glove' && tied ? 1 : kind === 'slate' && k > 17 ? 1 : 0} />;
  };
  void handAt;
  return <>
    <RustCard code={code.CHECKED_STRUCT} x={90} y={140} s={28} at={0} d={4} hl={[{line: 2, at: 'inuse', color: C.gold}]} />
    <RustCard code={code.CHECKED_SEND} x={90} y={420} s={28} at="inuse" d={10} hl={[{line: 1, at: 'swaps', from: 4, to: 37, color: C.gold}, {line: 1, at: 'relaxed', from: 30, to: 37, color: C.slate}]} />
    <Vignette x={VX} y={VY} w={VW} h={VH} id="v33" ground={0.9} dusk={0.6}>
      {/* the railing and the ribbon */}
      <rect x={0} y={RB.Sy - 70} width={VW} height={12} rx={5} fill={P.ironHi} />
      {[60, 220, 520, 680].map(x => <rect key={x} x={x} y={RB.Sy - 70} width={10} height={VH * 0.9 - RB.Sy + 70} fill={P.iron} />)}
      {tied ? <g>
        <ellipse cx={RB.ribX} cy={RB.Sy - 64} rx={22} ry={14} fill="none" stroke="#f6f3ea" strokeWidth={8} />
        <path d={`M${RB.ribX - 4},${RB.Sy - 52} Q${RB.ribX - 30},${RB.Sy} 345,${RB.Sy + 40} M${RB.ribX + 4},${RB.Sy - 52} l18,40`} stroke="#f6f3ea" strokeWidth={10} strokeLinecap="round" fill="none" />
      </g> : <path d={`M${RB.ribX},${RB.Sy - 60} q${Math.sin(S.f / 9) * 6},60 ${Math.sin(S.f / 7) * 4},120`} stroke="#f6f3ea" strokeWidth={14} fill="none" strokeLinecap="round" />}
      {/* the red tray */}
      <rect x={RB.tray.x - RB.tray.w / 2} y={RB.tray.y - 26} width={RB.tray.w} height={52} rx={6} fill={rgba(C.red, 0.25)} stroke={C.red} strokeWidth={4} />
      <text x={RB.tray.x} y={RB.tray.y + 66} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={C.red} opacity={S.lin('swaps', 10, 40)}>can't send more than one message!</text>
      {S.on('swaps', -30) ? <g opacity={S.lin('swaps', 10, -30)}>
        {arm(sn[0], 'glove', 1)}
        {arm(sn[1], 'slate', -1)}
        <g transform={`translate(${sn[2].x},${sn[2].y}) rotate(${(sn[2].a * 180) / Math.PI})`}><Parcel x={0} y={0} w={80} h={34} /></g>
      </g> : null}
      <text x={40} y={70} fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.text} opacity={S.lin('inuse', 12)}>ribbon: in_use</text>
    </Vignette>
    {S.on('order') ? <div style={{position: 'absolute', left: 90, top: 800, opacity: S.lin('order', 12), color: C.text, fontFamily: FONT, fontSize: 30, fontWeight: 700}}>
      the ribbon's whole history: <span style={{fontFamily: MONO, padding: '4px 14px', borderRadius: 10, background: rgba(C.slate, 0.2), border: `2px solid ${C.slate}`}}>untied</span> ⇒ <span style={{fontFamily: MONO, padding: '4px 14px', borderRadius: 10, background: rgba(C.gold, 0.2), border: `2px solid ${C.gold}`}}>tied</span>
      <div style={{fontSize: 28, fontWeight: 500, color: C.dim, marginTop: 14}}>one change: only one hand can ever have seen it untied</div>
    </div> : null}
  </>;
};

// ------------------------------------------------------------------ S0304 · closing time (filmBurn)
export const S0304: React.FC = () => {
  const S = useS();
  const VX = 90, VY = 130, VW = 1730, VH = 480;
  const sites = [{x: 170, id: 'd34a', t: 'first channel (unsafe)'}, {x: 1010, id: 'd34b', t: 'checked channel'}];
  const Y = 400 - 5 * BH;
  const burn = seg(S.f, S.at('safe', -4), S.at('safe', 40));
  const pinFall = S.ease('safe', 16, 20);
  const shutL = S.ease('safe', 34, 30), shutR = S.ease('safe', 34, 48);
  const Dr = dropG(sites[1].x, Y, 4, 5, 1, 2, 120);
  return <>
    <Vignette x={VX} y={VY} w={VW} h={VH} id="v34" ground={0.83} dusk={1.6}>
      {sites.map((s, i) => { const D = dropG(s.x, Y, 4, 5, 1, 2, 120); return <g key={i}>
        <DropSite x={s.x} y={Y} cols={4} rows={5} lc={1} lr={2} lampDx={120} lampH={330} id={s.id} pin={i === 1 ? 0 : 1}
          inside={i === 0 ? <Parcel x={D.cx} y={D.cy} w={D.hw - 10} h={D.hh - 10} /> : null} />
        {i === 1 ? <g transform={`translate(0,${pinFall * (D.ground - D.pinY - 10)}) rotate(${pinFall * 80} ${D.lx + 40} ${D.pinY})`} opacity={1 - seg(pinFall, 0.9, 1)}><PinAt x={D.lx + 11} y={D.pinY} p={1} /></g> : null}
        <text x={s.x + 224} y={Y - 50} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.text}>{s.t}</text>
      </g>; })}
      {/* the park gate: two leaves swing shut across both sites */}
      <Gate hx={20} y={VH * 0.83} w={845} h={300} swing={shutL} />
      <g transform={`translate(${VW},0) scale(-1,1)`}><Gate hx={20} y={VH * 0.83} w={845} h={300} swing={shutR} /></g>
    </Vignette>
    {/* the checked channel's unread parcel burns away before the gate shuts */}
    {burn < 1 ? <Fx x={VX + Dr.hx} y={VY + Dr.hy} w={Dr.hw} h={Dr.hh} effects={burn > 0 ? [filmBurn({progress: burn, center: [0.5, 0.5], seed: 7})] : []}>
      <svg width={Dr.hw} height={Dr.hh}><rect width={Dr.hw} height={Dr.hh} fill="#120d0a" /><g transform={`translate(${Dr.hw / 2},${Dr.hh / 2})`}><Parcel x={0} y={0} w={Dr.hw - 10} h={Dr.hh - 10} /></g></svg>
    </Fx> : null}
    <RustCard code={code.DROP} x={90} y={640} s={26} at="drop" d={-6} hl={[{line: 2, at: 'mutable', from: 12, to: 27, color: C.teal}, {line: 3, at: 'mutable', d: 30, from: 30, to: 51, color: C.teal}]} />
    <TerminalCard x={1200} y={660} s={26} at="safe" d={20} cmd="" title="output" lines={[
      {t: code.DROP_OUT.split('\n')[0], at: 'safe', d: 34},
      {t: code.DROP_OUT.split('\n')[1], at: 'safe', d: 42, c: C.gold},
      {t: code.DROP_OUT.split('\n')[2], at: 'safe', d: 54},
    ]} />
  </>;
};

// ------------------------------------------------------------------ S0305 · hello along the curve (three.js Flow)
const textGeometry = () => {
  const cv = document.createElement('canvas'); cv.width = 760; cv.height = 70;
  const g = cv.getContext('2d')!; g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height);
  g.font = `700 56px ${MONO}`; g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText('hello world!', 6, 36);
  const d = g.getImageData(0, 0, cv.width, cv.height).data, step = 4, cell = 0.055, parts: THREE.BufferGeometry[] = [];
  let maxX = 0;
  for (let y = 0; y < cv.height; y += step) for (let x = 0; x < cv.width; x += step) {
    if (d[(y * cv.width + x) * 4] < 128) continue;
    // Flow maps local y onto the curve's normal (into the screen here) and local z onto its binormal (up the screen)
    const b = new THREE.BoxGeometry(cell * 0.92, cell * 3, cell * 0.92); b.translate((x / step) * cell, 0, ((cv.height - y) / step) * cell + 0.02); parts.push(b); maxX = Math.max(maxX, (x / step) * cell);
  }
  const m = mergeGeometries(parts)!; parts.forEach(p => p.dispose());
  // lie the letters on the curve: x along it, y up off the rail
  return {geo: m, len: maxX + cell};
};
const FlowText: React.FC<{curve: THREE.CatmullRomCurve3; offset: number; squash?: number; color: string; geo: THREE.BufferGeometry}> = ({curve, offset, squash = 1, color, geo}) => {
  const flow = useMemo(() => { const mesh = new THREE.Mesh(geo.clone(), new THREE.MeshStandardMaterial({color, roughness: 0.4})); const f = new Flow(mesh); f.updateCurve(0, curve); return f; }, [geo, curve]);
  useLayoutEffect(() => { flow.uniforms.spineOffset.value = 0; flow.uniforms.pathOffset.value = offset; flow.object3D.scale.set(squash, 1, 1); ((flow.object3D as THREE.Mesh).material as THREE.MeshStandardMaterial).color.set(color); });
  useEffect(() => () => { ((flow.object3D as THREE.Mesh).material as THREE.Material).dispose(); }, [flow]);
  return <primitive object={flow.object3D} />;
};
export const S0305: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const T = useMemo(() => (ready ? textGeometry() : null), [ready]);
  const curve = useMemo(() => new THREE.CatmullRomCurve3([[-8.5, -2.2, 0], [-5, -2.2, 0], [-2.2, -2.0, 0], [0, 0, 0], [2.2, 2.0, 0], [5, 2.2, 0], [8.2, 2.2, 0]].map(q => new THREE.Vector3(...(q as V3)))), []);
  const L = useMemo(() => curve.getLength(), [curve]);
  const cam: V3 = [0.5, -3.2, 15], look: V3 = [0.4, 0, 0];
  const t = T ? T.len / L : 0.2;
  // first copy: sent on "sends", arrives on "receives"
  const a = S.ease('sends', Math.max(20, S.at('receives') - S.at('sends')), 4);
  const off1 = mix(0.0, 1 - t - 0.012, a);
  // second run: a second copy starts up the curve, jams at the first bend and piles up red
  const j = S.ease('panics', 26, -14), jam = seg(S.f, S.at('panics', 4), S.at('panics', 30));
  const off2 = mix(0.0, 0.34 - t * 0.6, j);
  const red = seg(S.f, S.at('panics', 6), S.at('panics', 24));
  return <>
    <RustCard code={code.TEST} x={70} y={130} s={26} at={0} d={4} out="dup"
      hl={[{line: 4, at: 'sends', color: TH.A}, {line: 5, at: 'sends', d: 30, color: TH.A}, {line: 7, at: 'parks', color: C.blue}, {line: 8, at: 'parks', color: C.blue}, {line: 10, at: 'receives', color: C.green}]} />
    <RustCard code={code.DUP} x={70} y={130} s={26} at="dup" d={6} border={C.red} hl={[{line: 1, at: 'dup', d: 14, color: C.red}]} />
    <Note x={70} y={270} w={820} at="dup" d={20} s={28}>the test, with its send line written twice</Note>
    <div style={{position: 'absolute', left: 960, top: 130, width: 920, height: 620, borderRadius: 22, overflow: 'hidden', background: '#141821', border: `2px solid ${C.line}`}}>
      {T ? <Stage3D p={cam} look={look} fov={42} shadows={false} lights={false} w={920} h={620}>
        <color attach="background" args={['#141821']} />
        <ambientLight intensity={1.0} /><directionalLight position={[3, 5, 10]} intensity={2.4} />
        <mesh position={[-3.25, -2.3, -0.4]}><boxGeometry args={[10.5, 0.16, 0.5]} /><meshStandardMaterial color={TH.A} toneMapped={false} /></mesh>
        <mesh position={[3.75, 2.1, -0.4]}><boxGeometry args={[9.5, 0.16, 0.5]} /><meshStandardMaterial color={TH.main} toneMapped={false} /></mesh>
        <mesh><tubeGeometry args={[curve, 200, 0.03, 6]} /><meshStandardMaterial color="#59606e" toneMapped={false} /></mesh>
        {S.on('sends', 4) ? <FlowText curve={curve} offset={off1} color={C.gold} geo={T.geo} /> : null}
        {S.on('panics', -14) ? <FlowText curve={curve} offset={off2} squash={1 - 0.55 * jam} color={red > 0 ? `rgb(${Math.round(mix(255, 255, red))},${Math.round(mix(191, 107, red))},${Math.round(mix(94, 107, red))})` : C.gold} geo={T.geo} /> : null}
      </Stage3D> : null}
      <div style={{position: 'absolute', left: 24, bottom: 18, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: TH.A}}>scoped thread</div>
      <div style={{position: 'absolute', right: 24, top: 18, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: TH.main}}>main</div>
      <div style={{position: 'absolute', right: 14, bottom: 12, fontFamily: FONT, fontSize: 24, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: rgba(C.text, 0.7)}}>illustration</div>
    </div>
    {S.on('clean') && !S.on('dup') ? <TerminalCard x={70} y={790} w={700} s={26} at="clean" d={-4} cmd="cargo run" title="Terminal" lines={[]} /> : null}
    <Head x={800} y={826} at="clean" d={8} out="dup" s={32} c={C.green}>runs cleanly, prints nothing</Head>
    <TerminalCard x={70} y={770} s={26} at="panics" d={-6} cmd="" title="output" lines={code.PANIC_RUN.split('\n').map((l, i) => ({t: l, at: i < 2 ? 'panics' : 'main', d: (i % 2) * 6, c: i % 2 ? C.red : undefined}))} />
    <Illus x={1400} y={972} t="output trimmed" at="panics" d={10} />
  </>;
};

// ------------------------------------------------------------------ S0306 · a brick dial, and byte strips
const STATES = ['empty', 'writing', 'ready', 'reading'];
const MiniState: React.FC<{i: number; x: number; y: number; lit: number}> = ({i, x, y, lit}) => {
  const out = i === 1 || i === 3 ? 0.5 : 0;
  return (
    <g transform={`translate(${x - 90},${y - 60})`} opacity={0.45 + 0.55 * lit}>
      <rect x={0} y={0} width={180} height={120} rx={12} fill={C.panel} stroke={lit > 0.5 ? C.gold : C.line} strokeWidth={3} />
      <g transform="translate(14,22) scale(0.55)">
        <Wall x={0} y={0} cols={2} rows={3} lc={0} lr={1} out={out} id={'ms' + i} />
        {i === 2 ? <PinAt x={250} y={68} p={1} /> : null}
        {i === 1 ? <Hand x={190} y={70} ang={180} kind="glove" s={0.4} /> : null}
        {i === 3 ? <Hand x={190} y={70} ang={180} kind="bare" s={0.4} /> : null}
      </g>
    </g>
  );
};
export const S0306: React.FC = () => {
  const S = useS();
  const steps = ['empty', 'writing', 'ready', 'reading'];
  const cur = steps.reduce((a, k, i) => (S.on(k) ? i : a), -1);
  const ang = cur < 0 ? -90 : -90 + 90 * cur + 0 * S.lin(0);
  const CX = 1540, CY = 360, R = 170;
  const pos = (i: number) => ({x: CX + Math.cos(((-90 + 90 * i) * Math.PI) / 180) * R, y: CY + Math.sin(((-90 + 90 * i) * Math.PI) / 180) * R});
  const stepP = cur >= 0 ? S.ease(steps[cur], 10) : 0;
  const prevAng = cur <= 0 ? -90 : -90 + 90 * (cur - 1);
  const a = mix(prevAng, ang, stepP);
  // byte strips
  const cellW = 52, SX = 420, rows = [{t: 'two flags', y: 700, flags: 2}, {t: 'one state byte', y: 820, flags: 1}];
  const fill = (k: number) => seg(S.f, S.at('answer', k * 2), S.at('answer', k * 2 + 6));
  const greySaved = S.ease('align', 14, 10);
  const small = S.ease('small', 22);
  return <>
    <RustCard code={code.STATES} x={90} y={130} s={28} at={0} d={4} lineAt={['empty', 'writing', 'ready', 'reading']} />
    <RustCard code={code.CAS_SEND} x={560} y={130} s={26} at="byte" d={6} border={TH.A} />
    <RustCard code={code.CAS_RECV} x={560} y={310} s={26} at="byte" d={30} border={TH.main} />
    {S.on('four', -4) ? <Sv>
      <g opacity={S.lin('four', 12, -4)}>
        <circle cx={CX} cy={CY} r={R + 40} fill="none" stroke={C.line} strokeWidth={4} strokeDasharray="6 10" />
        {STATES.map((s, i) => { const p = pos(i); return <g key={i}><MiniState i={i} x={p.x} y={p.y} lit={cur === i ? 1 : 0} />
          <text x={p.x} y={p.y + (i === 2 ? 100 : -76)} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={cur === i ? C.gold : C.dim}>{s.toUpperCase()}</text></g>; })}
        <line x1={CX} y1={CY} x2={CX + Math.cos((a * Math.PI) / 180) * (R - 80)} y2={CY + Math.sin((a * Math.PI) / 180) * (R - 80)} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
        <circle cx={CX} cy={CY} r={14} fill={C.gold} />
      </g>
    </Sv> : null}
    {/* the question: two empty strips, one per version */}
    {S.on('each', -8) ? <Sv>
      <g opacity={S.lin('each', 10, -8)}>
        <text x={90} y={640} fontFamily={FONT} fontWeight={800} fontSize={36} fill={C.text}>Carrying a <tspan fontFamily={MONO} fill={C.teal}>u64</tspan>: how many bytes does each take?</text>
        {rows.map((r, ri) => {
          const n = Math.round(mix(16, ri === 0 ? 3 : 2, small));
          return <g key={ri}>
            <text x={90} y={r.y + 36} fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.text}>{r.t}</text>
            {Array.from({length: 16}, (_, c) => {
              const msgN = small > 0.5 ? 1 : 8;
              const kind = c < msgN ? 'msg' : c < msgN + r.flags ? 'flag' : 'pad';
              const show = c < n;
              const f = fill(c);
              const col = kind === 'msg' ? C.gold : kind === 'flag' ? (ri === 0 && c === msgN + 1 && false ? '#666' : C.slate) : '#555b66';
              return show ? <rect key={c} x={SX + c * cellW} y={r.y} width={cellW - 6} height={52} rx={6} fill={rgba(col, 0.85 * f)} stroke={C.line} strokeWidth={2} /> : null;
            })}
            {/* the byte the second version saved: grey padding too */}
            {ri === 1 && greySaved > 0 && small < 0.5 ? <rect x={SX + 9 * cellW} y={r.y} width={cellW - 6} height={52} rx={6} fill="none" stroke={C.gold} strokeWidth={4} opacity={greySaved * (1 - S.lin('small', 8))} /> : null}
            {S.on('answer', 34) ? <text x={SX + n * cellW + 30} y={r.y + 40} fontFamily={MONO} fontWeight={700} fontSize={44} fill={C.gold} opacity={S.lin('answer', 10, 34)}>{small > 0.5 ? (ri === 0 ? 3 : 2) : 16}</text> : null}
          </g>;
        })}
        <g opacity={S.lin('answer', 10, 20)}>
          {[['message', C.gold], ['flag', C.slate], ['padding', '#555b66']].map(([t, c], i) => <g key={i}><rect x={SX + i * 220} y={900} width={30} height={30} rx={5} fill={c as string} /><text x={SX + i * 220 + 42} y={925} fontFamily={FONT} fontWeight={600} fontSize={26} fill={C.dim}>{t}</text></g>)}
        </g>
      </g>
    </Sv> : null}
    <Note x={90} y={960} w={1300} at="small" d={10} s={26}>with a one-byte message (<span style={{fontFamily: MONO, fontStyle: 'normal'}}>u8</span>): 3 bytes and 2</Note>
    <Ring x={1690} y={800} />
  </>;
};
