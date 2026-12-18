// rust-analyzer: a protocol for editors (3D, flattened into a Rough.js blueprint); what you get (an editor mock-up).
import React, {useMemo} from 'react';
import rough from 'roughjs';
import {ThreeCanvas} from '@remotion/three';
import {RoundedBox} from '@react-three/drei';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {C, FONT, H, useS, rgba} from '../kit';
import {R} from '../palette';
import {Fx, Illus, Lab} from '../motifs';
import {Cam, project, THREE, V3} from '../gallery';
import {tokens, lerp, cl01, smooth, mono} from '../world';
import {EDITOR, EDITOR_WARN} from '../code';

// ------------------------------------------------------------------ S0401 A protocol for editors
const CW = 1920, CH = 760, CTOP = 200;
const EX = -4.2, BX = 4.2, EW = 3.4, EH = 2.2, BS = 2.6;
const PE = EX + EW / 2, PB = BX - BS / 2; // the two ports
/** The camera: a three-quarter view that flattens into a near-orthographic front view (1 unit = 100 px at the end). */
const camAt = (k: number): {p: V3; look: V3; fov: number} => {
  const d = 11.8 * Math.pow(60 / 11.8, k);
  const dir = new THREE.Vector3(lerp(-0.13, 0, k), lerp(0.2, 0, k), 1).normalize();
  const hv = lerp(6.6, 7.6, k);
  return {p: [dir.x * d, dir.y * d, dir.z * d], look: [0, lerp(-0.15, 0, k), 0], fov: 2 * Math.atan(hv / 2 / d) * 180 / Math.PI};
};
const lane = (dy: number) => new THREE.CatmullRomCurve3([new THREE.Vector3(PE, dy, 0), new THREE.Vector3((PE + PB) / 2, dy - 0.32, 0), new THREE.Vector3(PB, dy, 0)]);
const LANES = [lane(0.14), lane(-0.14)];

/** The editor face: a title bar and lines of code as coloured bars. */
const editorTexture = () => {
  const c = document.createElement('canvas'); c.width = 680; c.height = 440; const g = c.getContext('2d', {willReadFrequently: true})!;
  g.fillStyle = '#1e1f24'; g.fillRect(0, 0, 680, 440); g.fillStyle = '#2b2e36'; g.fillRect(0, 0, 680, 46);
  [C.red, C.gold, C.green].forEach((k, i) => { g.fillStyle = k; g.beginPath(); g.arc(26 + i * 26, 23, 8, 0, 7); g.fill(); });
  g.fillStyle = '#2a2d35'; g.fillRect(0, 46, 54, 394);
  const rows: [number, string, number][][] = [[[0, R.kw, 40], [50, R.fn, 120], [180, '#cfd3dc', 260]], [[40, R.fn, 150], [200, '#cfd3dc', 140]], [[0, '#cfd3dc', 16]], [], [[0, R.kw, 40], [50, R.fn, 80]], [[40, R.kw, 50], [100, '#cfd3dc', 100], [210, R.str, 160]], [[40, R.kw, 50], [100, '#cfd3dc', 140]], [[80, R.fn, 130], [220, R.str, 60], [290, R.fn, 150]], [[40, '#cfd3dc', 16]]];
  rows.forEach((r, i) => r.forEach(([x, col, w]) => { g.fillStyle = col; g.fillRect(74 + x, 70 + i * 40, w, 18); }));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};

const Tube: React.FC<{curve: THREE.CatmullRomCurve3; g: number; color: string; o: number}> = ({curve, g, color, o}) => {
  const geo = useMemo(() => {
    const n = Math.max(2, Math.round(40 * g));
    const pts = Array.from({length: n + 1}, (_, i) => curve.getPointAt((i / n) * Math.max(0.001, g)));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.05, 10, false);
  }, [curve, g]);
  return <mesh geometry={geo}><meshStandardMaterial color={color} roughness={0.5} metalness={0.3} transparent opacity={o} /></mesh>;
};

const World: React.FC<{k: number; grow: number; f: number; tiles: number; tex: THREE.Texture; fade: number}> = ({k, grow, f, tiles, tex, fade}) => {
  const zs = lerp(1, 0.03, k);
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[-4, 6, 8]} intensity={1.6} />
      <directionalLight position={[6, 2, 4]} intensity={0.5} color="#ffd7b0" />
      <group scale={[1, 1, zs]}>
        {/* the editor: a thin slab with a window on its face */}
        <group position={[EX, 0, 0]} rotation={[0, 0.38 * (1 - k), 0]}>
          <mesh><boxGeometry args={[EW, EH, 0.14]} /><meshStandardMaterial color="#3a3f4b" roughness={0.45} metalness={0.3} transparent opacity={fade} /></mesh>
          <mesh position={[0, 0, 0.072]}><planeGeometry args={[EW - 0.1, EH - 0.1]} /><meshBasicMaterial map={tex} toneMapped={false} transparent opacity={fade} /></mesh>
          <mesh position={[EW / 2 + 0.06, 0, 0]}><boxGeometry args={[0.14, 0.62, 0.3]} /><meshStandardMaterial color="#20242c" transparent opacity={fade} /></mesh>
        </group>
        {/* rust-analyzer: a block, with its port */}
        <RoundedBox args={[BS, BS, BS]} radius={0.14} position={[BX, 0, 0]}><meshStandardMaterial color="#a4532c" roughness={0.5} metalness={0.25} transparent opacity={fade} /></RoundedBox>
        <mesh position={[PB - 0.05, 0, 0]}><boxGeometry args={[0.14, 0.62, 0.3]} /><meshStandardMaterial color="#20242c" transparent opacity={fade} /></mesh>
        {/* the cable: two lanes; requests go right, responses come back */}
        {grow > 0 ? <><Tube curve={LANES[0]} g={grow} color="#8d97ab" o={fade} /><Tube curve={LANES[1]} g={grow} color="#8d97ab" o={fade} /></> : null}
        {tiles > 0 ? [0, 1].flatMap(l => [0, 1, 2].map(i => {
          const t = ((f / 54) + i / 3 + l * 0.17) % 1, u = l === 0 ? t : 1 - t;
          const p = LANES[l].getPointAt(u);
          return <mesh key={l * 3 + i} position={[p.x, p.y + (l === 0 ? 0.13 : -0.13), 0.02]}><boxGeometry args={[0.36, 0.2, 0.07]} /><meshBasicMaterial color={l === 0 ? C.blue : C.gold} toneMapped={false} transparent opacity={tiles * fade * cl01(Math.min(u, 1 - u) * 12)} /></mesh>;
        })) : null}
      </group>
    </>
  );
};

const gen = rough.generator();
const INK = '#eaf3ff';
type D = ReturnType<typeof gen.rectangle>;
/** A rough drawing that draws itself on (t from 0 to 1). */
const Rp: React.FC<{d: D; t: number; o?: number}> = ({d, t, o = 1}) => t <= 0 ? null : (
  <>{gen.toPaths(d).map((p, i) => <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cl01(t)} strokeLinecap="round" opacity={o} />)}</>
);
const ro = (seed: number, extra: Record<string, unknown> = {}) => ({seed, roughness: 1.3, bowing: 1.2, stroke: INK, strokeWidth: 3, ...extra});
const P = (x: number, y: number): [number, number] => [960 + x * 100, CTOP + CH / 2 - y * 100];

/** The blueprint's drawings, made once. */
const useBlue = () => useMemo(() => {
  const [ax0, ay0] = P(EX - EW / 2, EH / 2), [ax1, ay1] = P(EX + EW / 2, -EH / 2);
  const [bx0, by0] = P(BX - BS / 2, BS / 2), [bx1, by1] = P(BX + BS / 2, -BS / 2);
  const [, cy] = P(0, 0);
  const ed = (x0: number, y0: number, w: number, h: number, s: number) => ({
    box: gen.rectangle(x0, y0, w, h, ro(s)),
    bar: gen.line(x0, y0 + h * 0.18, x0 + w, y0 + h * 0.18, ro(s + 1, {strokeWidth: 2})),
    code: [0.34, 0.5, 0.66, 0.82].map((q, i) => gen.line(x0 + w * (0.12 + (i % 2) * 0.08), y0 + h * q, x0 + w * [0.7, 0.55, 0.78, 0.4][i], y0 + h * q, ro(s + 2 + i, {strokeWidth: 2.5, roughness: 0.9}))),
  });
  const A = ed(ax0, ay0, ax1 - ax0, ay1 - ay0, 10);
  const B = ed(150, 250, 280, 170, 30), Cc = ed(150, 740, 280, 170, 40);
  const pe = ax1, pb = bx0, up = cy - 20, dn = cy + 20, VX = 1170;
  const arrow = (x: number, y: number, dir: number, s: number) => gen.linearPath([[x - dir * 18, y - 11], [x, y], [x - dir * 18, y + 11]], ro(s, {strokeWidth: 3}));
  return {
    ax0, ay0, ax1, ay1, bx0, by0, bx1, by1, cy, up, dn, VX,
    A, B, C: Cc,
    block: gen.rectangle(bx0, by0, bx1 - bx0, by1 - by0, ro(20)),
    portA: gen.rectangle(pe, cy - 31, 14, 62, ro(21, {fill: INK, fillStyle: 'hachure', hachureGap: 5})),
    portB: gen.rectangle(pb - 14, cy - 31, 14, 62, ro(22, {fill: INK, fillStyle: 'hachure', hachureGap: 5})),
    req: gen.line(pe + 16, up, pb - 18, up, ro(23)), res: gen.line(pe + 16, dn, pb - 18, dn, ro(24)),
    reqA: arrow(pb - 18, up, 1, 25), resA: arrow(pe + 16, dn, -1, 26),
    // dimension lines: the editor's width under it, the block's above it
    dimA: [gen.line(ax0, ay1 + 10, ax0, ay1 + 50, ro(27, {strokeWidth: 2})), gen.line(ax1, ay1 + 10, ax1, ay1 + 50, ro(28, {strokeWidth: 2})), gen.line(ax0, ay1 + 36, ax1, ay1 + 36, ro(29, {strokeWidth: 2})), arrow(ax1, ay1 + 36, 1, 31), arrow(ax0, ay1 + 36, -1, 32)],
    dimB: [gen.line(bx0, by0 - 10, bx0, by0 - 50, ro(33, {strokeWidth: 2})), gen.line(bx1, by0 - 10, bx1, by0 - 50, ro(34, {strokeWidth: 2})), gen.line(bx0, by0 - 36, bx1, by0 - 36, ro(35, {strokeWidth: 2})), arrow(bx1, by0 - 36, 1, 36), arrow(bx0, by0 - 36, -1, 37)],
    ring: gen.ellipse(pb - 8, cy, 64, 120, ro(38, {stroke: C.gold, strokeWidth: 4})),
    // the two new editors' cables, run square to the same port
    cabB: gen.linearPath([[430, 335], [VX, 335], [VX, up]], ro(41)), cabC: gen.linearPath([[430, 825], [VX, 825], [VX, dn]], ro(42)),
    plug: gen.rectangle(430, 320, 26, 30, ro(43, {fill: INK, fillStyle: 'solid'})),
    url: gen.line(1352, 912, 1800, 912, ro(44, {strokeWidth: 2})),
  };
}, []);

export const S0401: React.FC = () => {
  const S = useS();
  const tex = useMemo(() => editorTexture(), []);
  const k = smooth(S.lin('spec', 28));
  const cam = camAt(k);
  const grow = smooth(S.lin('shared', 26));
  const tiles = S.ease('shared', 14, 22);
  const paper = smooth(S.lin('spec', 18, 16));
  const fade = 1 - smooth(S.lin('spec', 22, 30));
  const b = useBlue();
  const dr = (cue: string, d: number, dur = 20) => S.lin(cue, dur, d);
  const pj = (pt: V3) => { const [x, y] = project(pt, cam.p, cam.look, cam.fov, CW, CH); return [x, y + CTOP]; };
  const [ex, ey] = pj([EX, -EH / 2 - 0.15, 0]), [rx, ry] = pj([BX, BS / 2 + 0.1, 0]);
  const pre = 1 - S.lin('spec', 12);
  const Ed = (e: typeof b.A, t: number) => <><Rp d={e.box} t={t * 1.6} /><Rp d={e.bar} t={t * 1.6 - 0.6} />{e.code.map((c, i) => <Rp key={i} d={c} t={t * 1.6 - 0.6 - i * 0.1} />)}</>;
  return (<>
    <H at="last">A protocol for editors</H>
    {/* the blueprint paper, behind the 3D scene */}
    {paper > 0 ? <div style={{position: 'absolute', left: 100, top: 215, width: 1720, height: 730, borderRadius: 10, opacity: paper,
      background: `linear-gradient(${rgba('#ffffff', 0.07)} 1.5px, transparent 1.5px) 0 0 / 40px 40px, linear-gradient(90deg, ${rgba('#ffffff', 0.07)} 1.5px, transparent 1.5px) 0 0 / 40px 40px, radial-gradient(ellipse at 50% 40%, #215a92, #17426e)`,
      boxShadow: `inset 0 0 0 3px ${rgba(INK, 0.5)}, inset 0 0 0 12px #1a4a7a, inset 0 0 0 14px ${rgba(INK, 0.3)}, 0 20px 50px rgba(0,0,0,0.5)`}} /> : null}
    {fade > 0 ? <div style={{position: 'absolute', left: 0, top: CTOP, width: CW, height: CH}}>
      <ThreeCanvas width={CW} height={CH} flat gl={{antialias: true, alpha: true}} camera={{fov: cam.fov, position: cam.p}}>
        <Cam p={cam.p} look={cam.look} fov={cam.fov} />
        <World k={k} grow={grow} f={S.f} tiles={tiles} tex={tex} fade={fade} />
      </ThreeCanvas>
    </div> : null}
    {/* names over the 3D scene, projected */}
    <Lab x={ex - 120} y={ey + 6} w={240} center s={30} c={C.text} o={S.ease('last', 14, 30) * pre}>editor</Lab>
    <Lab x={rx - 160} y={ry - 50} w={320} center s={30} c={C.orange} o={S.ease('last', 14, 50) * pre}>rust-analyzer</Lab>
    {/* the blueprint */}
    <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
      {Ed(b.A, dr('spec', 18, 26))}
      <Rp d={b.block} t={dr('spec', 20, 24)} />
      <Rp d={b.portA} t={dr('spec', 34, 10)} /><Rp d={b.portB} t={dr('spec', 34, 10)} />
      <Rp d={b.req} t={dr('spec', 38, 18)} /><Rp d={b.reqA} t={dr('spec', 54, 6)} />
      <Rp d={b.res} t={dr('spec', 44, 18)} /><Rp d={b.resA} t={dr('spec', 60, 6)} />
      {b.dimA.map((d, i) => <Rp key={i} d={d} t={dr('spec', 56 + i * 3, 10)} o={0.8} />)}
      {b.dimB.map((d, i) => <Rp key={i} d={d} t={dr('spec', 62 + i * 3, 10)} o={0.8} />)}
      <Rp d={b.ring} t={dr('ra', 50, 22)} />
      {Ed(b.B, dr('any', 0, 26))}
      <Rp d={b.cabB} t={dr('any', 18, 24)} />
      {Ed(b.C, dr('any', 14, 26))}
      <Rp d={b.cabC} t={dr('any', 32, 24)} />
      <Rp d={b.plug} t={dr('vscode', 20, 10)} />
      <Rp d={b.url} t={dr('install', 14, 16)} o={0.7} />
    </svg>
    {/* blueprint lettering */}
    <Lab x={760} y={b.cy - 112} w={360} center s={30} c={C.text} o={S.ease('shared', 14, 30) * pre}>Language Server Protocol</Lab>
    <Lab x={760} y={b.cy - 112} w={360} center s={30} c={INK} o={S.ease('spec', 12, 44)}>Language Server Protocol</Lab>
    <Lab x={b.ax1 + 40} y={b.up - 40} s={24} c={INK} wt={600} o={S.ease('spec', 10, 50)}>requests {'→'}</Lab>
    <Lab x={b.ax1 + 40} y={b.dn + 8} s={24} c={INK} wt={600} o={S.ease('spec', 10, 58)}>{'←'} responses</Lab>
    <Lab x={b.ax0} y={b.ay1 + 56} w={b.ax1 - b.ax0} center s={28} c={INK} o={S.ease('spec', 10, 64)}>editor</Lab>
    <Lab x={b.bx0 - 40} y={b.by0 - 92} w={b.bx1 - b.bx0 + 80} center s={28} c={INK} o={S.ease('spec', 10, 70)}>rust-analyzer</Lab>
    <Lab x={b.bx0 + 30} y={b.cy - 30} w={b.bx1 - b.bx0 - 40} center s={24} c={INK} wt={600} o={S.ease('ra', 14, 10)}>compiler-centric tools</Lab>
    <Lab x={150} y={428} w={280} center s={24} c={INK} o={S.ease('vscode', 12, 4)}>Visual Studio Code</Lab>
    <Lab x={440} y={284} s={20} c={INK} wt={600} o={S.ease('vscode', 10, 28)}>rust-analyzer plug-in</Lab>
    <Lab x={1352} y={876} s={24} c={INK} mono wt={500} o={S.ease('install', 12)}>https://rust-analyzer.github.io</Lab>
    <Illus x={1630} y={236} t="illustration" o={S.ease('spec', 10, 70)} />
  </>);
};

// ------------------------------------------------------------------ S0402 What you get
const EL = EDITOR.split('\n');
const WX = 160, WY = 210, WW = 1600, WH = 720, TB = 50, SB = 40, ES = 42, ELH = ES * 1.5, GUT = 100;
const BODY_Y = WY + TB, BODY_H = WH - TB - SB, ROWS = Math.floor((BODY_H - 16) / ELH);
const ADVX = ES * 0.6;
const colX = (c: number) => WX + GUT + 24 + c * ADVX;
export const S0402: React.FC = () => {
  const S = useS();
  // where the view is scrolled to (first line shown): main, then the definition, then back
  const scroll = 3 - 3 * smooth(S.lin('straight', 16, 2)) + 3 * smooth(S.lin('inline', 18));
  const rowY = (i: number) => BODY_Y + 8 + (i - scroll) * ELH;
  // the completion
  const typed = S.on('offers') ? 'words' : 'wor'.slice(0, Math.floor(3 * S.lin('auto', 14, 6)));
  const list = S.on('auto', 22) && !S.on('offers') ? S.sp('auto', 22, {damping: 18}) : 0;
  const lines = EL.map((l, i) => i === 6 ? `    for w in ${typed} {` : l);
  // the click, then the rush
  const pt = Math.min(1, smooth(S.lin('jump', 22, 4)));
  const callX = colX(23), callY = rowY(7);
  const px = lerp(1500, callX + 60, pt), py = lerp(860, callY + ELH * 0.7, pt);
  const click = S.on('jump', 30) ? S.lin('jump', 16, 30) : 0;
  const rush = S.lin('straight', 18, 2);
  const blur = Math.sin(Math.PI * rush) * 70;
  const def = S.ease('straight', 10, 20);
  const wav = S.lin('inline', 16, 22);
  const tip = S.sp('under', 0, {damping: 18});
  const cursorLine = S.on('straight', 20) ? 0 : 6;
  const cursorCol = S.on('straight', 20) ? 3 : 13 + typed.length;
  const showPtr = S.on('jump') && !S.on('straight', 30);
  const wave = (x0: number, x1: number, y: number) => { let d = `M${x0},${y}`; for (let x = x0; x < x1; x += 8) d += ` q4,${(x - x0) % 16 === 0 ? -6 : 6} 8,0`; return d; };
  return (<>
    <H at="get">What you get</H>
    <div style={{position: 'absolute', left: WX, top: WY, width: WW, height: WH, borderRadius: 14, background: '#1e1f24', border: `2px solid ${rgba(C.slate, 0.4)}`, boxShadow: '0 24px 60px rgba(0,0,0,0.55)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: TB, background: '#2b2e36', display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 20}}>
        {[C.red, C.gold, C.green].map((c, k) => <div key={k} style={{width: 14, height: 14, borderRadius: 7, background: rgba(c, 0.75)}} />)}
        <div style={{marginLeft: 18, fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim}}>main.rs</div>
      </div>
      <div style={{position: 'absolute', left: 0, bottom: 0, right: 0, height: SB, background: '#262932', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 24, gap: 10, fontFamily: FONT, fontSize: 20, color: C.dim}}>
        <div style={{width: 10, height: 10, borderRadius: 5, background: C.green}} />rust-analyzer
      </div>
    </div>
    <Fx x={WX + 2} y={BODY_Y} w={WW - 4} h={BODY_H} effects={blur > 0.5 ? [zoomBlur({amount: blur, center: [(callX - WX) / WW, 0.25], samples: 32})] : []}>
      <div style={{position: 'absolute', inset: 0, background: '#1e1f24'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: GUT, height: BODY_H, background: '#23252c'}} />
      {lines.map((l, i) => {
        const y = rowY(i) - BODY_Y;
        if (y < -ELH || y > BODY_H) return null;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 0, width: GUT - 20, top: y, height: ELH, lineHeight: `${ELH}px`, textAlign: 'right', fontFamily: mono, fontSize: ES * 0.7, color: i === cursorLine ? C.text : rgba(C.dim, 0.6)}}>{i + 1}</div>
            {i === cursorLine ? <div style={{position: 'absolute', left: GUT, right: 0, top: y, height: ELH, background: rgba('#ffffff', 0.04)}} /> : null}
            {i === 0 && def > 0 ? <div style={{position: 'absolute', left: colX(3) - WX - 2 - 4, top: y + 6, width: 7 * ADVX + 8, height: ELH - 12, borderRadius: 6, background: rgba(C.blue, 0.3 * def), border: `2px solid ${rgba(C.blue, def)}`}} /> : null}
            <div style={{position: 'absolute', left: GUT + 24, top: y, height: ELH, lineHeight: `${ELH}px`, fontFamily: mono, fontSize: ES, whiteSpace: 'pre'}}>
              {tokens(l, 2024).map((t, k) => <span key={k} style={{color: t.c, textDecoration: i === 7 && t.col >= 23 && t.col < 30 && S.on('jump', 24) && !S.on('straight', 20) ? `underline ${C.blue} 3px` : undefined}}>{t.t}</span>)}
            </div>
            {i === cursorLine && Math.floor(S.f / 16) % 2 === 0 ? <div style={{position: 'absolute', left: colX(cursorCol) - WX - 2, top: y + 8, width: 3, height: ELH - 16, background: C.text}} /> : null}
          </React.Fragment>
        );
      })}
    </Fx>
    {/* the completion list, under "wor" */}
    {list > 0 ? <div style={{position: 'absolute', left: colX(13) - 10, top: rowY(6) + ELH + 4, width: 520, borderRadius: 10, background: '#2a2d35', border: `2px solid ${rgba(C.slate, 0.5)}`, boxShadow: '0 12px 30px rgba(0,0,0,0.5)', opacity: cl01(list * 1.6), transform: `translateY(${(1 - list) * -16}px)`, transformOrigin: 'top', overflow: 'hidden'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '8px 16px', background: rgba(C.blue, 0.35), fontFamily: mono, fontSize: 32}}>
        <span style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.teal, border: `2px solid ${C.teal}`, borderRadius: 6, padding: '0 6px'}}>let</span>
        <span style={{color: C.text}}><b>wor</b>ds</span><span style={{marginLeft: 'auto', color: C.dim, fontSize: 24}}>[&amp;str; 2]</span>
      </div>
    </div> : null}
    {/* the pointer and its click */}
    {showPtr ? <svg style={{position: 'absolute', left: px, top: py}} width={40} height={52} viewBox="0 0 20 26"><path d="M1,1 L1,20 L6,15 L9.5,23 L13,21.5 L9.5,14 L16,14 Z" fill="#ffffff" stroke="#111" strokeWidth={1.3} strokeLinejoin="round" /></svg> : null}
    {click > 0 && click < 1 ? <div style={{position: 'absolute', left: callX + 60 - 40 * click, top: callY + ELH * 0.7 - 40 * click, width: 80 * click, height: 80 * click, borderRadius: '50%', border: `3px solid ${rgba(C.blue, 1 - click)}`}} /> : null}
    {/* inline: the wavy line under mut, then the message at the end of its line */}
    {wav > 0 ? <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
      <path d={wave(colX(8), colX(8) + 3 * ADVX * wav, rowY(9) + ELH - 8)} stroke={C.orange} strokeWidth={3} fill="none" />
    </svg> : null}
    {tip > 0 ? <div style={{position: 'absolute', left: colX(21), top: rowY(9) + ELH / 2 - 29, padding: '10px 18px', borderRadius: 10, background: '#2a2d35', border: `2px solid ${rgba(C.orange, 0.7)}`, boxShadow: '0 12px 30px rgba(0,0,0,0.5)', fontFamily: mono, fontSize: 26, color: C.text, whiteSpace: 'pre', opacity: cl01(tip * 1.6), transform: `translateX(${(1 - tip) * -24}px)`}}>
      <span style={{color: C.orange, fontWeight: 700}}>{EDITOR_WARN.split(':')[0]}</span>:{EDITOR_WARN.slice(EDITOR_WARN.indexOf(':') + 1)}
    </div> : null}
    <Lab x={WX + 20} y={WY + WH + 14} s={26} c={C.dim} o={S.ease('auto', 12)}>autocompletion</Lab>
    <Lab x={WX + 300} y={WY + WH + 14} s={26} c={C.dim} o={S.ease('jump', 12)}>jump to definition</Lab>
    <Lab x={WX + 620} y={WY + WH + 14} s={26} c={C.dim} o={S.ease('inline', 12)}>inline errors</Lab>
    <Illus x={WX + WW - 190} y={WY + WH + 18} t="illustration" o={S.ease('get', 10, 10)} />
    {[0, 1, 2].map(i => { const cue = ['offers', 'straight', 'under'][i]; return <div key={i} style={{position: 'absolute', left: WX + 20 + [0, 280, 600][i] - 0, top: WY + WH + 50, width: [210, 260, 160][i], height: 4, borderRadius: 2, background: C.green, opacity: S.ease(cue, 10, 24)}} />; })}
  </>);
};
