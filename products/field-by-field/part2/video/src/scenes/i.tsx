// "Crates of different editions".
import React, {useLayoutEffect, useMemo, useState} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {createPortal, useFrame, useThree} from '@react-three/fiber';
import {RoundedBox} from '@react-three/drei';
import {RenderTransitionPass} from 'three/examples/jsm/postprocessing/RenderTransitionPass.js';
import {C, FONT, H, Ring, Svg, useS, rgba} from '../kit';
import {CompilerMessage, TerminalCard, paintRustc} from '../rustkit';
import {R} from '../palette';
import {Illus, Lab, Question} from '../motifs';
import {Cam, project, useFontsReady, THREE, V3} from '../gallery';
import {ED, lerp, path, smooth, cl01, mono, mix, wrap, Code, codeX, codeY, Volume, Lamp, Plank, Bookmark, bookmarkTop, shelfGeom, shelfWidth, OpenBook, Entry, Greek, GILT} from '../world';
import {TRIED, TRY_LIB, RAW_TRY_APP, TRY_ERR, GEN_SRC, GEN_RAW_SRC, GEN_09_SRC, GEN_ERR, GEN_09_WARN, RAND_08, RAND_09, RAND_09_NEW} from '../code';

// ------------------------------------------------------------------ S0801 One compiler, every edition
const CW = 1920, CH = 800, CTOP = 200;
const SX = [-4.5, -1.5, 1.5, 4.5], SN = ['read', 'check', 'compile', 'link'];
const BACKZ = -4.6;
const camAt = (k: number): {p: V3; look: V3} => ({p: [lerp(0, 0.5, k), lerp(2.3, 8.4, k), lerp(8.8, 11.2, k)], look: [lerp(0, 0.6, k), lerp(0.75, -0.9, k), lerp(0, -2.5, k)]});
const FOV = 42;

/** The code-card face: bars of colour standing for lines of code (the same in every scene). */
const cardTexture = () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 360; const g = c.getContext('2d', {willReadFrequently: true})!;
  g.fillStyle = '#1b1e25'; g.fillRect(0, 0, 512, 360); g.fillStyle = '#b39dff'; g.fillRect(0, 0, 512, 16);
  const rows = [[0, 60, '#b39dff', 90, '#6aa9ff'], [1, 90, '#f3efe6', 160, '#ffbf5e'], [2, 90, '#6aa9ff', 200, '#e8d48a'], [3, 60, '#cfd3dc', 30, '#cfd3dc']] as const;
  rows.forEach(([i, x, c1, w2, c2]) => { g.fillStyle = c1; g.fillRect(x - 20, 60 + i * 72, 90, 26); g.fillStyle = c2; g.fillRect(x + 90, 60 + i * 72, w2, 26); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
/** The wipe's black-and-white picture: bright on the left, dark on the right, and the edition line in it, a little ahead. */
const wipeTexture = (font: string) => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d', {willReadFrequently: true})!;
  const img = g.createImageData(1024, 512);
  const off = document.createElement('canvas'); off.width = 1024; off.height = 512; const o = off.getContext('2d', {willReadFrequently: true})!;
  o.fillStyle = '#000'; o.fillRect(0, 0, 1024, 512); o.fillStyle = '#fff'; o.font = `700 118px ${font}`; o.textBaseline = 'middle'; o.fillText('edition = …', 70, 250);
  const txt = o.getImageData(0, 0, 1024, 512).data;
  for (let y = 0; y < 512; y++) for (let x = 0; x < 1024; x++) {
    const i = (y * 1024 + x) * 4; const v = Math.min(1, (1 - x / 1024) * 0.82 + (txt[i] / 255) * 0.2) * 255;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); return t;
};

/** One build line: a bench, four stations, a lens on the reading station, and a crate's card. */
const Line: React.FC<{lens: string; z?: number; dx?: number; cardX: number; card: THREE.Texture; join?: number; endBench?: boolean}> = ({lens, z = 0, dx = 0, cardX, card, join = 0, endBench = true}) => (
  <group position={[dx, 0, z]}>
    {/* the bench, in two parts so that its far end can widen into the joint one */}
    <mesh position={[-2.15, -0.28, 0]} receiveShadow><boxGeometry args={[10.7, 0.5, 2]} /><meshStandardMaterial color="#6b4a31" roughness={0.8} /></mesh>
    {[-7, 2.7].map(x => <mesh key={x} position={[x, -1.3, 0.6]}><boxGeometry args={[0.3, 1.6, 0.3]} /><meshStandardMaterial color="#3d2a1c" /></mesh>)}
    {endBench ? <mesh position={[5.35, -0.28, -2.3 * join]}><boxGeometry args={[4.3, 0.5, 2 + 4.6 * join]} /><meshStandardMaterial color="#6b4a31" roughness={0.8} /></mesh> : null}
    {SX.map((x, i) => (i === 3 && !endBench) ? null : (
      <group key={i} position={[x, 0, i === 3 ? -2.3 * join : 0]}>
        <RoundedBox args={[1.8, 1.6, i === 3 ? 1.5 + 4.6 * join : 1.5]} radius={0.12} position={[0, 0.8, 0]} castShadow><meshStandardMaterial color="#2c313c" roughness={0.55} metalness={0.25} /></RoundedBox>
        <mesh position={[0, 1.38, (i === 3 ? 0.76 + 2.3 * join : 0.76)]}><boxGeometry args={[1.3, 0.12, 0.02]} /><meshBasicMaterial color={['#6aa9ff', '#5fd99a', '#b39dff', '#5ec4b6'][i]} toneMapped={false} /></mesh>
        <mesh position={[0, 1.66, 0]}><cylinderGeometry args={[0.16, 0.2, 0.14, 24]} /><meshStandardMaterial color="#d4a64e" metalness={0.6} roughness={0.35} /></mesh>
      </group>))}
    {/* the lens on the reading station: the one thing that differs between editions */}
    <group position={[SX[0], 0.8, 0.86]}>
      <mesh><torusGeometry args={[0.56, 0.08, 16, 48]} /><meshStandardMaterial color="#d4a64e" metalness={0.7} roughness={0.3} /></mesh>
      <mesh position={[0, 0, -0.02]}><circleGeometry args={[0.52, 48]} /><meshBasicMaterial color={lens} transparent opacity={0.92} toneMapped={false} /></mesh>
      <mesh position={[-0.16, 0.18, 0.01]}><circleGeometry args={[0.12, 24]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.35} toneMapped={false} /></mesh>
    </group>
    {/* the light through the lens, a pool on the bench in front of it */}
    <mesh position={[SX[0], -0.02, 0.62]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.95, 48]} /><meshBasicMaterial color={lens} transparent opacity={0.4} toneMapped={false} /></mesh>
    {/* the crate's code card */}
    <group position={[cardX, 0.48, 0.2]}>
      <mesh><boxGeometry args={[1.25, 0.9, 0.06]} /><meshStandardMaterial color="#1b1e25" /></mesh>
      <mesh position={[0, 0, 0.035]}><planeGeometry args={[1.2, 0.85]} /><meshBasicMaterial map={card} toneMapped={false} /></mesh>
    </group>
  </group>
);
const Lights: React.FC = () => <><hemisphereLight args={['#dfe8ff', '#20242e', 1.1]} /><directionalLight position={[6, 12, 9]} intensity={2.4} /><directionalLight position={[-8, 5, 6]} intensity={0.6} color="#ffd9a0" /></>;

/** Renders scene A, scene B, or the transition between them through RenderTransitionPass; later, scene C on its own. */
const Wipe: React.FC<{v: number; useC: boolean; tex: THREE.Texture; a: React.ReactNode; b: React.ReactNode; c: React.ReactNode}> = ({v, useC, tex, a, b, c}) => {
  const {gl, camera, size} = useThree();
  const [sA] = useState(() => new THREE.Scene()), [sB] = useState(() => new THREE.Scene()), [sC] = useState(() => new THREE.Scene());
  const pass = useMemo(() => {
    const p = new RenderTransitionPass(sA, camera, sB, camera);
    // the pass leaves its output in linear light; convert it like every other draw (its own line, or the shader won't compile)
    p.material.fragmentShader = p.material.fragmentShader.replace(/\}\s*$/, '\n#include <colorspace_fragment>\n}');
    p.setTexture(tex); p.setTextureThreshold(0.06); p.renderToScreen = true;
    (p as any)._renderTargetA.samples = 4; (p as any)._renderTargetB.samples = 4;
    return p;
  }, [camera, tex]);
  useLayoutEffect(() => { const d = gl.getPixelRatio(); pass.setSize(size.width * d, size.height * d); }, [size, gl, pass]);
  useFrame(() => {
    gl.setRenderTarget(null);
    if (useC) gl.render(sC, camera);
    else if (v >= 1) gl.render(sA, camera);
    else if (v <= 0) gl.render(sB, camera);
    else { pass.setTransition(v); pass.render(gl, null as any); }
  }, 1);
  return <>{createPortal(a, sA)}{createPortal(b, sB)}{createPortal(c, sC)}</>;
};

export const S0801: React.FC = () => {
  const S = useS();
  const fonts = useFontsReady();
  const card = useMemo(() => cardTexture(), []);
  const tex = useMemo(() => fonts ? wipeTexture(mono) : null, [fonts]);
  // the wipe: mix 1 shows the 2015 crate's line, 0 the 2024 crate's
  const v = 1 - smooth(S.lin('only', 48, 6));
  const back = smooth(S.lin('link', 44));
  const useC = S.on('link');
  const cam = camAt(back);
  const cardX = path(S.f, [[0, -6.4], [S.at('after', 0), -6.4], [S.at('after', 70), 3.0]]);
  const join = smooth(S.lin('link', 30, 14));
  const slide = smooth(S.lin('link', 40, 18));
  const cardA2 = path(S.f, [[S.at('link', 20), -6.4], [S.at('link', 70), 3.0]]);
  const P = (pt: V3) => { const [x, y] = project(pt, cam.p, cam.look, FOV, CW, CH); return [x, y + CTOP]; };
  const lab = (i: number) => i === 3 ? P([SX[3], lerp(2.05, 2.05, back), -2.3 * join]) : P([SX[i], lerp(2.05, -0.95, back), lerp(0, 1.25, back)]);
  const frontEd = S.on('only', 6 + 24) ? 2024 : 2015;
  return (<>
    <H at="each">One compiler, every edition</H>
    <div style={{position: 'absolute', left: 0, top: CTOP, width: CW, height: CH}}>
      {tex ? <ThreeCanvas width={CW} height={CH} flat gl={{antialias: true}} camera={{fov: FOV, position: cam.p}}>
        <Cam p={cam.p} look={cam.look} fov={FOV} />
        <Wipe v={v} useC={useC} tex={tex}
          a={<><Lights /><Line lens={ED[2015]} cardX={cardX} card={card} /></>}
          b={<><Lights /><Line lens={ED[2024]} cardX={cardX} card={card} /></>}
          c={<><Lights /><Line lens={ED[2024]} cardX={cardX} card={card} join={join} /><Line lens={ED[2015]} z={BACKZ} dx={(1 - slide) * -20} cardX={cardA2} card={card} endBench={false} /></>} />
      </ThreeCanvas> : null}
    </div>
    {/* where the wipe has got to: a faint line that crosses the stations and changes nothing past the first */}
    {v < 1 && v > 0 ? (() => { const r = v * 1.12 - 0.06, wx = CW * (1 - r / 0.82); return wx > 0 && wx < CW ? <div style={{position: 'absolute', left: wx - 2, top: CTOP + 60, width: 4, height: CH - 200, background: `linear-gradient(180deg, transparent, ${ED[2024]}, transparent)`, opacity: 0.55}} /> : null; })() : null}
    {/* station names, projected from the 3D points and set above them */}
    {SN.map((n, i) => { const [x, y] = lab(i); const o = i === 3 ? 1 : back < 0.5 ? 1 - smooth(back * 4) : smooth((back - 0.75) * 4); return <Lab key={n} x={x - 100} y={y - 44} w={200} center s={28} c={C.text} o={o}>{n}</Lab>; })}
    {S.on('link', 30) ? SN.slice(0, 3).map((n, i) => { const [x, y] = P([SX[i], 2.05, BACKZ]); return <Lab key={n} x={x - 100} y={y - 40} w={200} center s={24} c={C.dim} o={S.lin('link', 12, 30)}>{n}</Lab>; }) : null}
    {(() => { const [x, y] = P([-6.4, 1.3, 0.2]); return S.on('link') ? null : <Lab x={x - 120} y={y - 50} w={240} center s={26} c={ED[frontEd]}>{frontEd} crate</Lab>; })()}
    {S.on('only') ? <Lab x={0} y={936} w={1920} center s={32} c={C.text} o={S.ease('only', 14, 10) * (1 - S.lin('link', 12))}>the edition changes how code is first read</Lab> : null}
    {S.on('a') ? (() => { const [x1, y1] = P([-7.4, 0.2, 0.9]), [x2, y2] = P([-7.4, 0.2, BACKZ + 0.9]); const sw = S.on('b'); return <>
      <Lab x={x1 - 320} y={y1 - 20} w={290} s={30} c={ED[2024]} style={{textAlign: 'right'}} o={S.ease('a', 12)}>{sw ? 'a 2024 library' : 'a 2024 program'}</Lab>
      <Lab x={x2 - 320} y={y2 - 20} w={290} s={30} c={ED[2015]} style={{textAlign: 'right'}} o={S.ease('a', 12)}>{sw ? 'a 2015 program' : 'a 2015 library'}</Lab></>; })() : null}
    <TerminalCard x={1250} y={800} at="b" d={6} s={26} cmd="cargo run -q" w={470} title="app 2015, oldlib 2024" lines={[TRIED]} />
    {S.on('b') ? <Illus x={1250} y={760} t="for example" o={S.ease('b', 10)} /> : null}
  </>);
};
// ------------------------------------------------------------------ S0802 Calling try
const LBX = 120, LBY = 400, APX = 1000, APY = 400, KS2 = 26;
const SLATE_L = '#c9d3e6', GOLD_L = '#ffe2a6';
export const S0802: React.FC = () => {
  const S = useS();
  const lib = S.sp('lib', 0, {damping: 18}), app = S.sp('app', 0, {damping: 18});
  const th = S.ease('call', 24);
  const appLamp = S.ease('read', 16);
  const kw = S.ease('read', 12, 14) * (1 - S.ease('write', 12, 20));
  const raw = smooth(S.lin('write', 14, 6));
  // the thread: from try in the call to try in the definition; slack at the app's end once the call can't be read
  const slack = S.ease('read', 24, 20) * (1 - smooth(S.lin('write', 20, 16)));
  const ax = codeX(APX, KS2, [{line: 1, col: 27, len: 2, p: raw}], 1, 27 + 2 * raw) + 1.5 * KS2 * 0.6, ay = codeY(APY, KS2, 1, 'x');
  const lx = codeX(LBX, KS2, [], 0, 7) + 1.5 * KS2 * 0.6, ly = codeY(LBY, KS2, 0, 'x');
  const L0 = LBX + 680, A0 = APX, ty0 = ly, ty1 = ay;
  const ex = lerp(A0, A0 - 30, slack), ey = lerp(ty1, ty1 + 70, slack);
  const thread = `M${L0},${ty0} C${L0 + 70},${ty0 + 30 + 90 * slack} ${lerp(A0 - 70, ex - 30, slack)},${lerp(ty1 + 30, ey + 20, slack)} ${ex},${ey}`;
  const under = (x: number, y: number, n: number, o: number) => <div style={{position: 'absolute', left: x - 1.5 * KS2 * 0.6, top: y + KS2 * 1.5 - 6, width: n * KS2 * 0.6, height: 3, background: GILT, opacity: o}} />;
  const err = S.on('no') ? S.ease('no', 14) * (1 - smooth(S.lin('write', 14, 10))) : 0;
  return (<>
    <H at="think">Calling try</H>
    <Illus x={APX + 660 - 190} y={366} t="for example" o={S.ease('app', 10)} />
    {/* two cards, each under its own volume and lamp */}
    <div style={{position: 'absolute', inset: 0, opacity: cl01(lib * 1.5), transform: `translateY(${(1 - lib) * 30}px)`}}>
      <Svg>
        <Volume x={LBX + 400} y={LBY} w={90} h={140} year={2015} title={false} glow={0.3} />
        <Lamp x={LBX + 445} y={216} on={0.55} cord={260} reach={360} spread={150} color={SLATE_L} />
      </Svg>
      <Code code={TRY_LIB} x={LBX} y={LBY} w={680} s={KS2} ed={2015} title="lib.rs" border={ED[2015]}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: `radial-gradient(ellipse at 65% 0%, ${rgba(SLATE_L, 0.12)}, transparent 60%)`}} />
      </Code>
      <Lab x={LBX + 70} y={300} w={270} s={26} c={ED[2015]} style={{textAlign: 'right'}}>oldlib, a 2015 library</Lab>
    </div>
    <div style={{position: 'absolute', inset: 0, opacity: cl01(app * 1.5), transform: `translateY(${(1 - app) * 30}px)`}}>
      <Svg>
        <Volume x={APX + 285} y={APY} w={90} h={140} year={2024} title={false} glow={0.3 + 0.6 * appLamp} />
        <Lamp x={APX + 330} y={216} on={appLamp} cord={260} reach={360} spread={150} color={GOLD_L} />
      </Svg>
      <Code code={RAW_TRY_APP} x={APX} y={APY} w={660} s={KS2} ed={2015} title="main.rs" border={ED[2024]}
        ins={[{line: 1, col: 27, len: 2, p: raw, show: raw, color: R.fn, glow: S.on('write', 6) ? 1 - S.lin('write', 40, 10) : 0}]}
        tok={(i, t) => i === 1 && t.t === 'try' ? {color: mix(t.c, R.kw, kw), fontWeight: kw > 0.5 ? 700 : undefined} : undefined}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: `radial-gradient(ellipse at 50% 0%, ${rgba(GOLD_L, 0.22 * appLamp)}, transparent 65%)`}} />
      </Code>
      <Lab x={APX + 430} y={300} s={26} c={ED[2024]}>app, on 2024</Lab>
    </div>
    {th > 0 ? <><Svg><path d={thread} stroke={GILT} strokeWidth={3.5} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - th} /><circle cx={L0} cy={ty0} r={6} fill={GILT} /><circle cx={ex} cy={ey} r={6} fill={GILT} opacity={th >= 1 ? 1 : 0} /></Svg>{under(lx, ly, 3, th)}{under(ax, ay, 3, th * (1 - 0.7 * slack))}</> : null}
    <Question at="ask" x={LBX} y={660} w={760}>Does it compile?</Question>
    <Ring x={1010} y={770} r={60} />
    {err > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: err, transformOrigin: '1303px 620px', transform: `scaleY(${S.on('write', 10) ? err : 1})`}}>
      <CompilerMessage text={TRY_ERR} x={752} y={620} s={22} at="no" stagger={2} />
      <Illus x={516} y={624} t="output trimmed" />
    </div> : null}
    <Lab x={LBX} y={630} s={28} c={C.green} o={S.ease('fine', 12)}>{'✓'} the library is fine</Lab>
    {S.on('write', 24) ? <TerminalCard x={LBX} y={800} w={680} s={26} at="write" d={24} cmd="cargo run -q" lines={[{t: TRIED, at: 'write', d: 50}]} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0803 It really happens
const P8 = {x: 120, y: 300, w: 400, h: 330}, P9 = {x: 1340, y: 300, w: 460, h: 420};
const GX = 580, GY = 300, GS = 24;
/** A brass name plate with an engraved column of method names. */
const NamePlate: React.FC<{p: {x: number; y: number; w: number; h: number}; title: string; o?: number; flip?: number; children?: React.ReactNode}> = ({p, title, o = 1, flip = 1, children}) => (
  <div style={{position: 'absolute', left: p.x, top: p.y, width: p.w, height: p.h, opacity: o, transform: `perspective(900px) rotateY(${(1 - flip) * 80}deg)`, transformOrigin: 'left center'}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: 'linear-gradient(135deg, #e7c374, #b98d3c 55%, #8a6424)', boxShadow: '0 18px 40px rgba(0,0,0,0.5), inset 0 0 0 3px rgba(94,66,22,0.6)'}} />
    {[[18, 18], [p.w - 18, 18], [18, p.h - 18], [p.w - 18, p.h - 18]].map(([cx, cy], i) => <div key={i} style={{position: 'absolute', left: cx - 7, top: cy - 7, width: 14, height: 14, borderRadius: 7, background: '#6b4c1b'}} />)}
    <div style={{position: 'absolute', left: 36, top: 24, fontFamily: mono, fontSize: 40, fontWeight: 800, color: '#3d2a0e', textShadow: '0 1px 0 rgba(255,240,200,0.5)'}}>{title}</div>
    <div style={{position: 'absolute', left: 36, right: 36, top: 84, height: 2, background: 'rgba(61,42,14,0.5)'}} />
    <div style={{position: 'absolute', left: 40, top: 100}}>{children}</div>
  </div>
);
const mRow = (t: string, o = 1, extra: React.CSSProperties = {}) => <div style={{fontFamily: mono, fontSize: 28, lineHeight: '44px', fontWeight: 700, color: '#3d2a0e', opacity: o, whiteSpace: 'pre', ...extra}}>{t}</div>;
export const S0803: React.FC = () => {
  const S = useS();
  const p8 = S.sp('rand', 0, {damping: 16});
  const sweep = S.on('res') ? path(S.f, [[S.at('res'), GX + 40], [S.at('res', 40), GX + 680], [S.at('res', 80), codeX(GX, GS, [], 3, 39)]]) : GX + 40;
  const lampOn = S.ease('res', 14);
  const raw = smooth(S.lin('raw', 14, 4));
  const v9 = S.on('v09');
  const flip = S.sp('v09', 0, {damping: 16});
  const err = S.on('fails') ? S.ease('fails', 10) * (1 - smooth(S.lin('raw', 12, 14))) : 0;
  const code = v9 ? GEN_09_SRC : raw > 0 ? GEN_RAW_SRC : GEN_SRC;
  const ins = !v9 && raw > 0 ? [{line: 3, col: 38, len: 2, p: raw, show: raw, color: R.fn, glow: 1 - S.lin('raw', 40, 10)}] : [];
  const swap = S.on('v09') ? Math.abs(1 - 2 * S.lin('v09', 14)) : 1;
  const dep = S.ease('dep', 14);
  const neu = (k: number) => cl01(S.lin('why', 20, 10 + k * 14));
  const warn = wrap(GEN_09_WARN, 66).split('\n');
  const wo = S.ease('why', 12, 6);
  return (<>
    <H at="real">It really happens</H>
    <NamePlate p={P8} title="rand 0.8" o={cl01(p8 * 1.5)} flip={p8}>
      {RAND_08.map((m, i) => mRow(m, S.ease('gen', 10, i * 6), i === 0 ? {background: rgba('#7a5a1c', 0.35 * S.ease('gen', 10)), borderRadius: 6, padding: '0 6px', margin: '0 -6px'} : {}))}
      <div style={{marginTop: 18, display: 'inline-block', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: '#e6f0ff', background: ED[2018], borderRadius: 8, padding: '4px 12px', opacity: S.ease('ed18', 12)}}>2018 edition</div>
    </NamePlate>
    <Illus x={P8.x} y={P8.y + P8.h + 14} t="illustration" o={S.ease('rand', 10, 10)} />
    {/* the app, on 2024, and the lamp that reads it */}
    <Code code={code} x={GX} y={GY} w={706} s={GS} ed={2024} title="src/main.rs, in a crate on 2024" border={ED[2024]} o={S.ease('gen', 14, 30)} lineO={i => i === 3 ? swap : 1} ins={ins}
      tok={(i, t) => i === 3 && t.t === 'gen' && !v9 && raw === 0 ? {color: mix(R.fn, R.kw, S.ease('res', 12, 50)), fontWeight: 700} : undefined}>
      {lampOn > 0 ? <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: `radial-gradient(ellipse 40% 90% at ${(sweep - GX) / 7.06}% 0%, ${rgba(GOLD_L, 0.25 * lampOn)}, transparent 80%)`}} /> : null}
    </Code>
    {lampOn > 0 ? <Svg><Lamp x={sweep} y={232} on={lampOn} cord={300} reach={330} spread={130} color={GOLD_L} swing={S.on('res', 80) ? 0 : Math.sin(S.lin('res', 80) * Math.PI * 2) * 8} /></Svg> : null}
    {err > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: err, transformOrigin: `${GX}px 640px`, transform: `scaleY(${S.on('raw') ? err : 1})`}}>
      <CompilerMessage text={GEN_ERR} x={GX} y={640} s={22} at="fails" stagger={3} />
      <Illus x={GX + 1250 - 224} y={612} t="output trimmed" />
    </div> : null}
    <Lab x={GX} y={640} s={28} c={C.green} o={S.ease('raw', 12, 20) * (1 - S.lin('v09', 10))}>{'✓'} compiles</Lab>
    {/* rand 0.9: r#gen kept, deprecated, renamed */}
    {v9 ? <NamePlate p={P9} title="rand 0.9" flip={flip}>
      {RAND_09.map((m, i) => (
        <React.Fragment key={m}>
          {mRow(m, 1 - 0.45 * dep, {textDecoration: dep > 0 ? 'line-through' : undefined, textDecorationThickness: 2, background: i === 0 ? rgba('#7a5a1c', 0.35 * S.ease('spelled', 10) * (1 - dep)) : undefined, borderRadius: 6})}
          <div style={{clipPath: `inset(0 ${100 - neu(i) * 100}% 0 0)`}}>{mRow('→ ' + RAND_09_NEW[i], 1, {color: '#1f3a2a', fontSize: 26, lineHeight: '36px', marginBottom: 6})}</div>
        </React.Fragment>
      ))}
    </NamePlate> : null}
    {v9 ? <Illus x={P9.x + P9.w - 190} y={P9.y + P9.h + 14} t="illustration" o={S.ease('v09', 10, 10)} /> : null}
    {S.on('why', 6) ? <div style={{position: 'absolute', left: 120, top: 800, padding: '16px 28px', borderRadius: 14, background: R.term, border: `2px solid ${rgba(C.gold, 0.5)}`, fontFamily: mono, fontSize: 24, lineHeight: '36px', whiteSpace: 'pre', opacity: wo, transform: `translateY(${(1 - wo) * 16}px)`}}>
      {warn.map((l, i) => <div key={i} style={{opacity: S.ease('why', 10, 12 + i * 8)}}>{paintRustc(l, 'warning')}</div>)}
    </div> : null}
    {S.on('why', 6) ? <Illus x={120 + 1006 - 224} y={772} t="output trimmed" o={S.ease('why', 10, 30)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0804 Moving when you choose
const ES = 1.3, EX = 800, EY = 800, EV = shelfGeom(EX, EY, ES);
const TOOLS = ['cargo fmt', 'cargo fix', 'cargo clippy', 'rust-analyzer'], TCUE = ['fmt', 'fix', 'clippy', 'ra'];
export const S0804: React.FC = () => {
  const S = useS();
  const sh = S.sp('most', 0, {damping: 18});
  // a release passes just above the volumes, from the first to the last: every edition gets it
  const rel = S.on('every') ? path(S.f, [[S.at('every', 6), EV[0].cx], [S.at('every', 66), EV[3].cx]]) : -999;
  const relO = S.on('every') ? S.ease('every', 8, 6) * (1 - S.lin('every', 10, 64)) : 0;
  const kw = S.ease('keywords', 26, 10);
  const B = 0.8;
  const bm = S.on('choose') ? (() => {
    const v = EV[2], v4 = EV[3];
    const cx = path(S.f, [[S.at('new'), v.cx], [S.at('new', 16), v4.cx]]);
    const depth = smooth(S.lin('new', 12, 16));
    return {cx, top: bookmarkTop({...v4, cx}, depth, B), o: S.ease('choose', 14)};
  })() : null;
  const take = S.on('old') ? path(S.f, [[S.at('old'), 0], [S.at('old', 12), 1], [S.at('old', 44), 1], [S.at('old', 56), 0]]) : 0;
  const open = S.on('old', 10) ? path(S.f, [[S.at('old', 10), 0], [S.at('old', 20), 1], [S.at('old', 40), 1], [S.at('old', 48), 0]]) : 0;
  const early = 1 - S.lin('fmt', 12);
  return (<>
    <H at="most">Moving when you choose</H>
    {/* evening light */}
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 60% 55% at 68% 62%, ${rgba('#ffb35c', 0.13 * cl01(sh * 1.5))}, transparent 70%)`}} />
    <div style={{position: 'absolute', inset: 0, opacity: cl01(sh * 1.5), transform: `translateY(${(1 - sh) * 30}px)`}}>
      <Svg>
        <Plank x={EX} y={EY} w={shelfWidth(ES)} s={ES} />
        {bm ? <g opacity={bm.o}><Bookmark cx={bm.cx} top={bm.top} s={B} color={C.gold} /></g> : null}
        {EV.map((v, i) => {
          const passing = Math.abs(rel - v.cx) < 90 ? 1 - Math.abs(rel - v.cx) / 90 : 0;
          const g = Math.max(passing * relO, i === 3 ? kw * (1 - 0.6 * S.lin('fmt', 20)) : 0);
          return <g key={v.year} transform={i === 0 ? `translate(0,${-170 * take})` : undefined} opacity={i === 0 ? 1 - cl01(open * 2) : 1}><Volume x={v.x} y={v.y} w={v.w} h={v.h} year={v.year} glow={g} /></g>;
        })}
      </Svg>
      {/* a release, passing every volume */}
      {relO > 0 ? <div style={{position: 'absolute', left: rel - 90, top: EV[0].top - 84, width: 180, height: 64, borderRadius: 12, background: '#222936', border: `2px solid ${C.blue}`, opacity: relO, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(0,0,0,0.5)'}}>a release</div> : null}
      {/* a new keyword: only the newest edition */}
      {kw > 0 ? <div style={{position: 'absolute', left: lerp(EX - 40, EV[3].cx - 50, kw), top: lerp(330, EV[3].top - 62, kw), fontFamily: mono, fontSize: 30, fontWeight: 800, color: R.kw, background: rgba(C.violet, 0.15), border: `2px solid ${rgba(C.violet, 0.7)}`, borderRadius: 10, padding: '2px 14px', opacity: cl01(kw * 2) * (1 - S.lin('choose', 12, 30))}}>gen</div> : null}
      {/* the tools, as brass labels along the front edge */}
      {TOOLS.map((t, k) => {
        const p = S.sp(TCUE[k], 0, {damping: 14});
        return S.on(TCUE[k]) ? <div key={t} style={{position: 'absolute', left: EX + 30 + k * 240, top: EY + 6, width: 220, height: 38, borderRadius: 6, background: 'linear-gradient(180deg, #e7c374, #a97c30)', boxShadow: 'inset 0 0 0 2px rgba(94,66,22,0.7), 0 3px 6px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 22, fontWeight: 800, color: '#3d2a0e', opacity: cl01(p * 1.5), transform: `scale(${0.8 + 0.2 * p})`}}>{t}</div> : null;
      })}
    </div>
    {/* the 2015 volume, opened at A: async still plain */}
    {open > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: open, transform: `scale(${0.85 + 0.15 * open})`, transformOrigin: `${EV[0].cx}px 400px`}}>
      <OpenBook x={EV[0].x - 50} y={196} w={540} h={200} year={2015}
        left={<><Entry hw="as" s={22}>casts a value.</Entry><Greek n={3} seed="e15" gap={10} /></>}
        right={<Entry s={22}>a function called <span style={{fontWeight: 600}}>async</span>, say: just a name.</Entry>} />
    </div> : null}
    {/* what the edition means, then the close */}
    <div style={{position: 'absolute', left: 100, top: 300, width: 660, opacity: early}}>
      <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, opacity: S.ease('every', 12)}}>new features: every edition, every release</div>
      <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.gold, marginTop: 24, opacity: S.ease('keywords', 12)}}>new keywords: a new edition</div>
      <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.teal, marginTop: 24, opacity: S.ease('choose', 12)}}>you switch when you choose</div>
    </div>
    <Lab x={100} y={420} s={48} c={C.text} o={S.ease('old', 14)}>Old code keeps building.</Lab>
    <Lab x={100} y={500} s={48} c={C.gold} o={S.ease('new', 14)}>New code gets the new words.</Lab>
    <Lab x={100} y={950} s={22} c={C.dim} mono wt={500} o={S.ease('old', 14, 20)}>https://doc.rust-lang.org/stable/edition-guide/</Lab>
  </>);
};
