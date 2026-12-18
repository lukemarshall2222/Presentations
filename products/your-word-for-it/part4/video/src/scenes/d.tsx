// "Macros by program": tokens ride a curved track into the function and out (three.js Flow along a curve).
import React, {useMemo} from 'react';
// @ts-ignore: three's addons ship without types here
import {Flow} from 'three/examples/jsm/modifiers/CurveModifier.js';
import {C, FONT, MONO, H, Svg, useS, rgba} from '../kit';
import {RustCard, rustGeom} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {Stage, project, useFontsReady, canvasTex, rr, THREE, V3} from '../gallery';
import {PROC_SIG} from '../code';
import {mono, smooth, cl01, lerp, IN_C, OUT_C, BRASS, BRASS_D, WOOD_D} from '../world';


const CW = 1800, CH = 820, CX = 60, CY = 180;      // the canvas
const CAM: V3 = [0, 1.2, 15], LOOK: V3 = [0, 0.4, 0], FOV = 34;
// a flat-topped arch standing up in front of the camera; its feet swing toward the viewer
const PTS: V3[] = [[-11.5, -4.2, 2.6], [-9.4, -2.6, 1.8], [-7.6, -0.4, 0.9], [-6.0, 1.3, 0.3], [-4.2, 2.0, 0], [0, 2.1, 0], [4.2, 2.0, 0], [6.0, 1.3, 0.3], [7.6, -0.4, 0.9], [9.4, -2.6, 1.8], [11.5, -4.2, 2.6]];
// listed back to front: a line riding right reads left to right only if its last token leads
const IN_T = ['struct', 'Pancakes', ';'].reverse();
// the derive's real output for Pancakes, token by token (quote's stream: println and stringify are still macro calls here)
const OUT_LINE = ['impl', 'HelloMacro', 'for', 'Pancakes', '{', 'fn', 'hello_macro', '(', ')', '{', 'println', '!', '(', '"Hello, Macro! My name is {}!"', ',', 'stringify', '!', '(', 'Pancakes', ')', ')', ';', '}', '}'];
const OUT_T = [...OUT_LINE].reverse();
const UP = 1;                   // sign of the curve's binormal on screen: + is up (Flow maps mesh y to depth here, mesh z across the track)
const TS = 0.62;               // tile height in world units
const CHW = 0.27;              // world width of one character on a tile
const RAIL = TS / 2 + 0.12;    // the rail runs this far below a tile's centre
const tileW = (t: string) => Math.max(0.56, t.length * CHW + 0.36);

/** One token tile, drawn once into a texture. */
const tileTex = (t: string, fill: string, ink: string) => {
  const w = Math.round(tileW(t) * 200), h = Math.round(TS * 200);
  return canvasTex(w, h, (g, W, Hh) => {
    rr(g, 3, 3, W - 6, Hh - 6, 18); g.fillStyle = fill; g.fill();
    g.lineWidth = 5; g.strokeStyle = 'rgba(0,0,0,0.35)'; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.22)'; rr(g, 8, Hh * 0.64, W - 16, Hh * 0.28, 12); g.fill();
    g.font = `700 ${Math.round(Hh * 0.56)}px "${MONO}", Menlo, monospace`;
    g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, W / 2, Hh / 2 + 3);
  });
};
/** The rail: a brass bar with dark sleepers hanging under it, as long as the curve. */
const trackTex = (len: number) => canvasTex(4096, 64, (g, W, Hh) => {
  const n = Math.round(len * 3.2);
  for (let i = 0; i < n; i++) { const x = (i + 0.5) * W / n; g.fillStyle = '#4a3322'; g.fillRect(x - 5, 20, 10, Hh - 22); g.fillStyle = '#6b4b33'; g.fillRect(x - 5, 20, 3, Hh - 22); }
  g.fillStyle = BRASS_D; g.fillRect(0, 4, W, 20); g.fillStyle = BRASS; g.fillRect(0, 6, W, 9); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(0, 7, W, 2);
});

type Tok = {flow: any; w: number};
const useFlows = (curve: THREE.CatmullRomCurve3, ready: boolean) => useMemo(() => {
  if (!ready) return null;
  const L = curve.getLength();
  const make = (t: string, fill: string, ink: string): Tok => {
    const w = tileW(t);
    const geo = new THREE.PlaneGeometry(w, TS, 24, 1); geo.rotateX(UP * Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({map: tileTex(t, fill, ink), transparent: true, side: THREE.DoubleSide, toneMapped: false});
    const mesh = new THREE.Mesh(geo, mat);
    const flow = new Flow(mesh); flow.updateCurve(0, curve); flow.uniforms.spineOffset.value = 0;
    return {flow, w};
  };
  const tg = new THREE.PlaneGeometry(L, 0.26, 600, 1); tg.rotateX(UP * Math.PI / 2); tg.translate(0, 0, -UP * RAIL);
  const tm = new THREE.MeshBasicMaterial({map: trackTex(L), side: THREE.DoubleSide, toneMapped: false});
  const track = new Flow(new THREE.Mesh(tg, tm)); track.updateCurve(0, curve); track.uniforms.spineOffset.value = 0; track.uniforms.pathOffset.value = 0.5;
  return {L, track, ins: IN_T.map(t => make(t, '#aab3c4', '#16181d')), outs: OUT_T.map(t => make(t, OUT_C, '#0f2a1c'))};
}, [ready]);

/** Lifts a tile off the rail (Flow maps the mesh's z across this track; any object transform would be applied twice). */
const lift = (t: Tok, dz: number) => {
  const g = t.flow.object3D.geometry as THREE.BufferGeometry, p = g.attributes.position, u = g.userData as {z0?: number[]; dz?: number};
  if (!u.z0) u.z0 = Array.from({length: p.count}, (_, i) => p.getZ(i));
  if (u.dz === dz) return; u.dz = dz;
  for (let i = 0; i < p.count; i++) p.setZ(i, u.z0[i] + dz); p.needsUpdate = true;
};
/** Places a row of tiles along the curve: head = arc length (world units) of the first tile's front edge. Hides tiles in [hideA, hideB]. */
const place = (toks: Tok[], head: number, L: number, hideA: number, hideB: number, out: boolean, vA: number, vB: number, gap = 0.16) => {
  let s = head;
  for (const t of toks) {
    const c = s - t.w / 2;
    const vis = c - t.w / 2 > 0.02 && c + t.w / 2 < L - 0.02 && (out ? c + t.w / 2 > hideB : c - t.w / 2 < hideA);
    // fade out before the track leaves the frame, so no tile is ever cut by the frame's edge
    const fade = cl01((vB - 0.35 - (c + t.w / 2)) / 0.6) * cl01(((c - t.w / 2) - (vA + 0.35)) / 0.6);
    t.flow.object3D.visible = vis && fade > 0; t.flow.object3D.material.opacity = fade;
    t.flow.uniforms.pathOffset.value = cl01(c / L);
    s -= t.w + gap;
  }
};

export const S0301: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const curve = useMemo(() => new THREE.CatmullRomCurve3(PTS.map(p => new THREE.Vector3(...p)), false, 'centripetal'), []);
  const F = useFlows(curve, ready);
  // where the card's mouths are, along the curve
  const L = curve.getLength();
  // the card, centred over the top of the arch; the stretch of track behind it is where tokens are hidden
  const s = 24, cardW = Math.round(53 * s * 0.6 + 72), cardH = 5 * s * 1.5 + 44, cardX = 960 - cardW / 2;
  const [, apexY] = project([0, 2.1, 0], CAM, LOOK, FOV, CW, CH), cardY = Math.round(CY + apexY - cardH * 0.5);
  const {sIn, sOut} = useMemo(() => {
    let a = L, b = 0;
    for (let i = 0; i <= 400; i++) { const t = i / 400, q = curve.getPointAt(t), [px, py] = project([q.x, q.y, q.z], CAM, LOOK, FOV, CW, CH);
      if (CX + px > cardX + 6 && CX + px < cardX + cardW - 6 && CY + py > cardY && CY + py < cardY + cardH) { a = Math.min(a, t * L); b = Math.max(b, t * L); } }
    return {sIn: a, sOut: b};
  }, []);
  // the stretch of track inside the frame's content area
  const {vA, vB} = useMemo(() => {
    let a = L, b = 0;
    for (let i = 0; i <= 800; i++) { const t = i / 800, q = curve.getPointAt(t), [px, py] = project([q.x, q.y, q.z], CAM, LOOK, FOV, CW, CH);
      if (CX + px > 80 && CX + px < 1840 && CY + py > 190 && CY + py < 985) { a = Math.min(a, t * L); b = Math.max(b, t * L); } }
    return {vA: a, vB: b};
  }, []);
  // input: the three tokens ride from the far left into the card
  // (a second, identical set arrives on "definition", so the end shows tokens in and tokens out)
  const inHead = S.on('def') ? lerp(-0.4, 9.3, smooth(S.lin('def', 40))) : lerp(-0.4, 6.4, smooth(S.lin('proc', 34))) + (sIn + 5.8 - 6.4) * smooth(S.lin('takes', 66, -6));
  // output: a longer line leaves on the right, from "returns"
  const outLen = OUT_T.reduce((a, t) => a + tileW(t) + 0.16, 0);
  const outHead = lerp(sOut, sOut + 0.3 + outLen, smooth(S.lin('returns', 110, -4)));
  if (F) {
    place(F.ins, inHead, F.L, sIn, sOut, false, vA, vB); place(F.outs, S.on('returns', -4) ? outHead : -100, F.L, sIn, sOut, true, vA, vB);
    // "a sequence of tokens": a hop runs along the line that came out
    F.outs.forEach((t, i) => { const k = S.f - S.at('seq') - (OUT_T.length - 1 - i) * 6, hop = S.on('seq') ? Math.max(0, Math.sin(Math.PI * cl01(k / 14))) : 0; lift(t, UP * 0.34 * hop); t.flow.object3D.material.color.setScalar(1 + 0.35 * hop); });
    
  }
  const g = rustGeom(cardX, cardY, s);
  // labels at the two ends of the visible track
  const crate = S.ease('crate', 18);
  // "works on it in ordinary Rust": a gear under the card turns while the tokens are inside
  const turn = 300 * smooth(S.lin('works', 80, -4));
  const legend = [{t: 'Pancakes', k: 'a name'}, {t: '{', k: 'a symbol'}, {t: '"Hello, Macro! …"', k: 'a literal'}];
  return (<>
    <H at="proc" color={C.blue}>Tokens in, tokens out</H>
    {ready && F ? <Stage x={CX} y={CY} w={CW} h={CH} p={CAM} look={LOOK} fov={FOV} shadows={false}>
      <primitive object={F.track.object3D} />
      {F.ins.map((t, i) => <primitive key={'i' + i} object={t.flow.object3D} />)}
      {F.outs.map((t, i) => <primitive key={'o' + i} object={t.flow.object3D} />)}
    </Stage> : null}
    {/* the crate the function lives in */}
    {crate > 0 ? <div style={{position: 'absolute', left: cardX - 34, top: cardY - 66, width: cardW + 68, height: cardH + 100, border: `3px dashed ${rgba(C.orange, 0.85 * crate)}`, borderRadius: 26}} /> : null}
    {crate > 0 ? <Lab x={cardX - 20} y={cardY - 56} s={26} c={C.orange} o={crate}>a crate of its own, of type proc-macro</Lab> : null}
    <RustCard x={cardX} y={cardY} w={cardW} s={s} code={PROC_SIG} border={C.blue}
      hl={[{line: 3, at: 'def', out: 'attr', color: C.blue, from: 17, to: 52}, {line: 2, at: 'attr', out: 'seq', color: C.orange, from: 0, to: 17}, {line: 0, at: 'crate', color: C.teal, from: 4, to: 27}]} />
    <Illus x={cardX + cardW - 170} y={cardY - 50} />
    {/* ordinary Rust, run while compiling */}
    <div style={{position: 'absolute', left: 960 - 330, top: cardY + cardH + 34, width: 660, display: 'flex', alignItems: 'center', gap: 22, opacity: S.ease('works', 14), justifyContent: 'center'}}>
      <svg width={58} height={58} viewBox="0 0 58 58" style={{flex: 'none', overflow: 'visible'}}><g transform={`translate(29 29) rotate(${turn})`}>
        {Array.from({length: 10}, (_, i) => <rect key={i} x={-5} y={-28} width={10} height={12} rx={2} fill={BRASS_D} transform={`rotate(${i * 36})`} />)}
        <circle r={19} fill={BRASS} stroke={BRASS_D} strokeWidth={3} /><circle r={7} fill="#2a1d14" /><path d="M -12 -10 A 16 16 0 0 1 10 -13" stroke="rgba(255,255,255,0.45)" strokeWidth={3} fill="none" />
      </g></svg>
      <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>ordinary Rust, run while compiling</span>
    </div>
    {/* a token stream: names, symbols, literals */}
    <div style={{position: 'absolute', left: 460, top: 716, width: 1000, display: 'flex', justifyContent: 'center', gap: 64}}>
      {legend.map((l, i) => { const o = S.ease('seq', 12, 12 + i * 12);
        return <div key={i} style={{position: 'relative', top: 16 * (1 - o), opacity: o, textAlign: 'center'}}>
          <div style={{fontFamily: mono, fontSize: 30, fontWeight: 700, color: '#0f2a1c', background: OUT_C, borderRadius: 12, padding: '6px 16px', boxShadow: 'inset 0 -6px 0 rgba(0,0,0,0.18), 0 6px 14px rgba(0,0,0,0.35)', whiteSpace: 'pre'}}>{l.t}</div>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 10}}>{l.k}</div>
        </div>; })}
    </div>
    <Lab x={100} y={500} s={34} c={IN_C} o={S.ease('takes', 14)}>tokens in</Lab>
    <Lab x={1520} y={500} w={300} s={34} c={OUT_C} o={S.ease('returns', 14, 30)} style={{textAlign: 'right'}}>tokens out</Lab>
  </>);
};
