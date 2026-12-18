// Code space, first half (S0101 to S0105).
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {skew} from '@remotion/effects/skew';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {C, FONT, H, HAND, MONO, Svg, rgba, useS, In, T} from '../kit';
import {Fx, Illus} from '../fx';
import {V, n} from '../values';
import {Stage3D, THREE, project, useFontsReady, V3} from '../lib3d';
import {RoundedBox} from '@react-three/drei';
import {Bullets, Lab, MapLines, Pane, clamp01, ez, lerp, li, since, smooth, span, win} from '../motifs';
import {DryBag, KScale, List, Line, Pouch, STROKE, listHeight} from '../world';

const F = V.flash, FN = V.functions;
/** The packing list (the map file) as it recurs: one line per thing in the image, with its weight. */
export const MAP_LIST: Line[] = [
  {name: '.text', w: `${n(F.text)} B`}, {name: 'Initialize', w: `${n(FN.Initialize)} B`}, {name: 'main', w: `${n(FN.main)} B`},
  {name: '__bhs_ldivmod', w: `${n(FN.signed_division)} B`}, {name: 'memcpy.o ← aes256.o'}, {name: '.rodata.str1.1', w: `${n(V.rodata.main_str)} B`},
  {name: '.data', w: `${n(V.ram.data)} B`}, {name: '.bss', w: `${n(V.ram.bss)} B`},
];
export const LIST_X = 1470, LIST_W = 410;
export const listY = (k = MAP_LIST.length) => 1012 - listHeight(k);

// ================================================================ S0101 Through the cloth
const VS = `varying vec3 vp; varying vec3 vn;
void main(){ vp=(modelMatrix*vec4(position,1.)).xyz; vn=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const FS = `varying vec3 vp; varying vec3 vn; uniform float t; uniform vec3 c; uniform vec3 e;
float h(vec3 q){ return fract(sin(dot(q,vec3(12.98,78.23,37.71)))*43758.54); }
float no(vec3 q){ vec3 i=floor(q),f=fract(q); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
void main(){
  float v = no(vp*2.2)*.5 + no(vp*6.)*.2 + (1. - vp.y/4.4)*.3;
  if(v<t) discard;
  float d = smoothstep(.0,.045,v-t);
  float l = .45+.65*max(0.,dot(normalize(vn),normalize(vec3(.4,.8,.6))));
  float weave = .9 + .1*step(.5,fract(vp.x*9.+vp.z*9.))*step(.5,fract(vp.y*9.));
  vec3 col = c*l*weave;
  if(!gl_FrontFacing) col *= .5;
  gl_FragColor = vec4(mix(e*1.7, col, d), 1.);
  #include <colorspace_fragment>
}`;
const DissolveMat: React.FC<{t: number; color: string}> = ({t, color}) => {
  const u = useMemo(() => ({t: {value: 0}, c: {value: new THREE.Color(color)}, e: {value: new THREE.Color('#f0b44c')}}), [color]);
  return <shaderMaterial uniforms={u} uniforms-t-value={t} vertexShader={VS} fragmentShader={FS} side={THREE.DoubleSide} />;
};
const Shell: React.FC<{t: number; color: string; children: React.ReactNode; position?: V3; scale?: V3; rotation?: V3}> = ({t, color, children, position, scale, rotation}) => {
  const u = useMemo(() => ({t: {value: 0}, c: {value: new THREE.Color(color)}, e: {value: new THREE.Color('#f0b44c')}}), [color]);
  return <mesh position={position} scale={scale} rotation={rotation}>
    {children}
    <shaderMaterial uniforms={u} uniforms-t-value={t} vertexShader={VS} fragmentShader={FS} side={THREE.DoubleSide} />
  </mesh>;
};
// the packed gear, layer by layer from the bottom; each carries the tag of one packing-list line
const GEAR3: {p: V3; c: string; kind: 'cyl' | 'box' | 'ball' | 'vcyl'; size: number[]; tag: V3}[] = [
  {p: [0, 0.75, 0], c: '#6f5a9c', kind: 'cyl', size: [0.55, 1.9], tag: [0.3, 0.75, 0.66]},
  {p: [-0.52, 1.65, 0.05], c: '#a7b0b4', kind: 'vcyl', size: [0.42, 0.62], tag: [-0.52, 1.65, 0.5]},
  {p: [0.52, 1.66, 0], c: '#c9a46a', kind: 'box', size: [0.85, 0.7, 0.8], tag: [0.55, 1.66, 0.44]},
  {p: [0, 2.32, 0], c: '#56676b', kind: 'box', size: [1.95, 0.5, 1.1], tag: [0.1, 2.32, 0.6]},
  {p: [-0.62, 3.0, 0.15], c: '#3f8fb0', kind: 'vcyl', size: [0.2, 0.85], tag: [-0.62, 2.85, 0.38]},
  {p: [0.35, 3.0, 0], c: '#cf8b5a', kind: 'ball', size: [0.55, 0.45, 0.45], tag: [0.4, 3.0, 0.5]},
  {p: [-0.35, 3.9, 0.05], c: '#3d4a55', kind: 'box', size: [0.9, 0.25, 0.3], tag: [-0.35, 3.9, 0.22]},
  {p: [0.45, 3.9, 0], c: '#d7cfb6', kind: 'box', size: [0.7, 0.08, 0.55], tag: [0.45, 3.95, 0.3]},
];
// which side of its item each tag hangs (so tags at the same height never overlap)
const TAG_SIDE: ('l' | 'm' | 'r')[] = ['m', 'r', 'l', 'm', 'r', 'l', 'r', 'l'];
export const S0101: React.FC = () => {
  const S = useS();
  const fonts = useFontsReady();
  const orbit = clamp01(S.f / Math.max(1, S.dur - 10));
  const a = lerp(-1.25, 1.25, smooth(orbit));
  const look: V3 = [0, 2.05, 0];
  const R = 8.2, cam: V3 = [Math.sin(a) * R, 3.4, Math.cos(a) * R];
  const burn = lerp(-0.05, 1.08, ez(S, 'linker', 110));
  const LW = 1150, LH = 860, LX = 80, LY = 190; // the 3D stage
  const lift = (i: number) => S.at('every') + i * 9;
  const listY0 = listY();
  const landed = MAP_LIST.filter((_, i) => S.f >= lift(i) + 18).length;
  return <>
    <H>The packing list you already have</H>
    {fonts ? <Stage3D p={cam} look={look} fov={34} w={LW} h={LH} style={{left: LX, top: LY}} shadows={false}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}><circleGeometry args={[3.4, 48]} /><meshStandardMaterial color="#222b28" roughness={1} /></mesh>
      {GEAR3.map((g, i) => <mesh key={i} position={g.p} rotation={g.kind === 'cyl' ? [0, 0, Math.PI / 2] : [0, 0, 0]}>
        {g.kind === 'box' ? <boxGeometry args={g.size as V3} /> : g.kind === 'ball' ? <sphereGeometry args={[g.size[0], 18, 12]} /> : <cylinderGeometry args={[g.size[0], g.size[0], g.size[1], 18]} />}
        <meshStandardMaterial color={g.c} roughness={0.8} flatShading />
      </mesh>)}
      {/* the canvas shell: main compartment, lid, hip belt; it burns away along noise with a gold edge */}
      <RoundedBox args={[2.55, 3.55, 1.55]} radius={0.42} smoothness={3} position={[0, 1.92, 0]}><DissolveMat t={burn} color={C.moss} /></RoundedBox>
      <Shell t={burn} color={C.sky} position={[0, 3.82, 0]} scale={[1.18, 0.42, 0.86]}><sphereGeometry args={[1, 10, 6]} /></Shell>
      <Shell t={burn} color="#2a2f2b" position={[0, 0.42, 0]} scale={[1.55, 0.26, 1.02]}><cylinderGeometry args={[1, 1, 1, 12, 1, true]} /></Shell>
      <Shell t={burn} color="#4f5a22" position={[0, 2.3, 0.8]} scale={[1, 1, 1]}><boxGeometry args={[1.5, 1.3, 0.12]} /></Shell>
    </Stage3D> : null}
    {/* the tags lift out and settle in a column: the packing list */}
    {S.on('every') ? <List x={LIST_X} y={listY0} w={LIST_W} lines={MAP_LIST} show={landed} o={ez(S, 'every', 10)} /> : null}
    {MAP_LIST.map((l, i) => {
      if (S.f >= lift(i) + 18) return null;
      // each item's paper tag: seen once the cloth in front of it has burned, then lifted out to the list
      const seen = clamp01((burn - 0.45 - i * 0.04) / 0.25);
      if (seen <= 0) return null;
      const p = project(GEAR3[i].tag, cam, look, 34, LW, LH);
      const t = smooth(clamp01((S.f - lift(i)) / 18));
      const side = TAG_SIDE[i];
      const ax = side === 'r' ? -100 : side === 'l' ? 0 : -50;
      const x = lerp(LX + p[0], LIST_X + 40, t), y = lerp(LY + p[1] - 17, listY0 + 54 + i * 34 + 2, t) - Math.sin(Math.PI * t) * 80;
      return <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translateX(${ax * (1 - t)}%) rotate(${(1 - t) * (side === 'r' ? 5 : -5)}deg)`, opacity: seen, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: '#2a241c', background: C.paper, borderRadius: 4, padding: '2px 8px 2px 18px', whiteSpace: 'nowrap', boxShadow: '0 6px 14px rgba(0,0,0,0.5)'}}>
        <span style={{position: 'absolute', left: 6, top: '50%', width: 6, height: 6, marginTop: -3, borderRadius: 3, background: '#7d6a4a'}} />{l.name}</div>;
    })}
    <In at="linker" x={1240} y={250} from="left"><div style={{display: 'flex', gap: 14, alignItems: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, whiteSpace: 'nowrap'}}>
      <span style={{color: C.dim}}>build</span><span style={{color: C.tan}}>→</span><span>linker</span>{S.on('map') ? <><span style={{color: C.tan}}>→</span><span style={{fontFamily: MONO, color: C.paper, background: rgba(C.paper, 0.12), borderRadius: 8, padding: '2px 10px'}}>.map</span><span>file</span></> : null}
    </div></In>
    <Pane at="every" x={1240} y={330} w={620} s={28}>everything in the image: where it is, how big</Pane>
    <Pane at="compare" x={1240} y={440} w={620} s={28} c={C.dim}>not sure? change one thing, rebuild, compare</Pane>
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0102 The dry bag
export const S0102: React.FC = () => {
  const S = useS();
  const bx = 1150, by = 330, bw = 230, bh = 600;
  const code = F.text * ez(S, 'text', 40), data = F.data * ez(S, 'data', 16);
  const flip = S.on('flip') ? clamp01(since(S, 'flip') / 16) : 0;
  const tagX = bx + bw + 10, tagY = by + 96;
  const sx = Math.abs(Math.cos(flip * Math.PI));
  const sliverY = by + bh - (F.text + F.data) / F.size * bh;
  const ann = (k: string, t: string, y: number) => S.on(k) ? <Lab x={680} y={y} s={24} c={C.tan} o={li(S, k, 12)}>{t}</Lab> : null;
  const LINES = ['Memory Configuration', 'Name   Origin      Length      Attr', 'Flash  0x00000000  0x00008000  xr', 'RAM    0x10000000  0x00002000  xrw', '', '.text  0x00000000  0x7ccd'];
  return <>
    <H>How full is it?</H>
    <MapLines x={100} y={250} w={880} s={26} lines={LINES} at="t0" hl={[{at: 'layout', a: 0, b: 3}, {at: 'flash', a: 2}, {at: 'ram', a: 3}, {at: 'text', a: 5}, {at: 'nothing', a: 5, c: C.red}]} />
    {ann('flash', `= ${n(F.size)} B (32 KB)`, 250 + 12 + 2.5 * 39)}
    {ann('ram', `= ${n(F.ram)} B (8 KB)`, 250 + 12 + 3.5 * 39)}
    {ann('text', `= ${n(F.text)} B`, 250 + 12 + 5.5 * 39)}
    <Svg>
      <g opacity={ez(S, 't0', 16)}>
        <DryBag x={bx} y={by} w={bw} h={bh} cap={F.size} marks={[0, 1, 2, 3, 4].map(i => i * F.size / 4)} markLabel={v => v ? `${v / 1024} KB` : '0'}
          bands={[{v: code, c: C.moss}, {v: data, c: '#e6dcbf'}]} />
      </g>
      {/* the sliver at the top, bracketed */}
      {S.on('left') ? <g opacity={li(S, 'left', 12)}>
        <path d={`M ${bx - 10} ${by} L ${bx - 26} ${by} L ${bx - 26} ${sliverY} L ${bx - 10} ${sliverY}`} fill="none" stroke={C.orange} strokeWidth={4} />
        <rect x={bx} y={by - 2} width={bw} height={sliverY - by + 2} fill="none" stroke={C.orange} strokeWidth={3} strokeDasharray="6 4" />
      </g> : null}
      {/* the tag clipped to the code's level turns over: 0x7ccd, then 31,949 */}
      {S.on('text', 24) ? <g transform={`translate(${tagX},${tagY + 26}) scale(${sx},1) translate(${-tagX},${-tagY - 26})`} opacity={li(S, 'text', 10, 24)}>
        <path d={`M ${bx + bw - 4} ${by + bh - F.text / F.size * bh + 3} C ${tagX + 30} ${by + 30}, ${tagX - 20} ${tagY + 10}, ${tagX + 40} ${tagY + 2}`} fill="none" stroke="#d8c690" strokeWidth={3} />
        <rect x={tagX + 6} y={tagY} width={170} height={52} rx={8} fill={C.paper} stroke={STROKE} strokeWidth={2.5} />
        <text x={tagX + 91} y={tagY + 36} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.ink}>{flip < 0.5 ? '0x7ccd' : n(F.text)}</text>
      </g> : null}
    </Svg>
    {S.on('data') ? <Lab x={tagX + 200} y={by + 44} s={24} c="#e6dcbf" o={li(S, 'data', 12)}>+ starting values: {n(F.data)} B</Lab> : null}
    {S.on('left') ? <Lab x={tagX + 10} y={by - 14} s={28} c={C.orange} o={li(S, 'left', 12)} style={{fontWeight: 800}}>{n(F.left)} B left</Lab> : null}
    <Pane at="left" d={10} x={100} y={560} w={880} s={28}>
      <div style={{whiteSpace: 'nowrap'}}>flash <b>{n(F.size)} B</b> · code <b style={{color: C.mossL}}>{n(F.text)} B</b></div>
      <div style={{whiteSpace: 'nowrap'}}>starting values <b>{n(F.data)} B</b></div>
      <div style={{whiteSpace: 'nowrap'}}>left: <b style={{color: C.orange}}>{n(F.left)} B</b> ({F.pct}% full)</div>
    </Pane>
    <Pane at="nothing" x={100} y={790} w={880} s={28} c={C.dim}>nothing marks <span style={{fontFamily: MONO, color: C.text}}>.text</span> as the line that matters</Pane>
    <List x={LIST_X} y={listY()} w={LIST_W} lines={MAP_LIST} tick={S.on('text') ? [0] : []} hl={S.on('text') ? 0 : -1} />
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0103 The tower to scale
const FUNCS = [
  {k: 'Initialize', name: 'Initialize', line: '.text.Initialize     0x0000037c  0x7c   main.o', li: 1},
  {k: 'main', name: 'main', line: '.text.main           0x000003f8  0xb4   main.o', li: 2},
  {k: 'signed_division', name: '__bhs_ldivmod', line: '.text.__bhs_ldivmod  0x00006ec0  0x20c  rtlib.o', li: 3},
];
export const S0103: React.FC = () => {
  const S = useS();
  const sizes = Object.fromEntries(FUNCS.map(f => [f.k, FN[f.k]]));
  const st = useMemo(() => d3.stack<any>().keys(FUNCS.map(f => f.k))([sizes]), []);
  const TOWER_X = 1150, TOWER_W = 190, BASE = 960;
  const y = d3.scaleLinear([0, 900], [0, 660]);
  // weigh each in turn: on the scale, then to the tower
  const when = [S.at('every', 6), S.at('every', 60), S.at('div')];
  const SC = {x: 700, y: 800};
  const phase = (i: number) => clamp01((S.f - when[i]) / 70);
  const onScale = FUNCS.findIndex((_, i) => S.f >= when[i] && S.f < when[i] + 50);
  const reading = onScale >= 0 ? Math.round(sizes[FUNCS[onScale].k] * clamp01((S.f - when[onScale] - 10) / 16)) : null;
  const pal = ['#a3b05a', C.mossL, C.moss];
  const memO = ez(S, 'aes', 16);
  const listY0 = listY();
  const memLine = {x: LIST_X + 30, y: listY0 + 54 + 4 * 34 + 17};
  return <>
    <H>Weigh every item</H>
    <MapLines x={100} y={240} w={980} s={26} at="t0" lines={FUNCS.map(f => f.line)} hl={[{at: 'every', a: 0}, {at: 'every', d: 60, a: 1}, {at: 'div', a: 2}]} />
    {FUNCS.map((f, i) => S.f >= when[i] + 40 ? <Lab key={f.k} x={1000} y={240 + 12 + (i + 0.5) * 39} s={26} c={C.mossL} o={clamp01((S.f - when[i] - 40) / 10)}>{n(sizes[f.k])} B</Lab> : null)}
    <Svg>
      <KScale x={SC.x} y={SC.y} s={1.05} value={reading} />
      <line x1={TOWER_X - 40} x2={TOWER_X + TOWER_W + 40} y1={BASE} y2={BASE} stroke={C.line} strokeWidth={4} />
      {FUNCS.map((f, i) => {
        if (S.f < when[i]) return null;
        const [y0, y1] = st[i][0];
        const h = y(y1) - y(y0);
        const p = phase(i);
        // first onto the scale, then a hop across to the tower
        const t = smooth(clamp01((p - 0.62) / 0.38));
        const sx = SC.x - TOWER_W / 2, sy = SC.y - h;
        const tx = TOWER_X, ty = BASE - y(y1);
        const x = lerp(sx, tx, t), yy = lerp(sy, ty, t) - Math.sin(Math.PI * t) * 140;
        const drop = clamp01(p / 0.12);
        return <g key={f.k} transform={`translate(0,${(1 - drop) * -120})`} opacity={drop}>
          <rect x={x} y={yy} width={TOWER_W} height={h} rx={6} fill={pal[i]} stroke={STROKE} strokeWidth={3} />
          <text x={x + TOWER_W / 2} y={yy + Math.min(h / 2 + 9, h - 8)} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={Math.min(24, h * 0.5)} fill="#1b2112">{f.name === '__bhs_ldivmod' ? 'ldivmod' : f.name}</text>
        </g>;
      })}
      {/* three main-heights beside the division routine */}
      {S.on('three') ? (() => {
        const mh = y(FN.main), top = BASE - y(st[2][0][1]), bot = BASE - y(st[2][0][0]);
        const o = li(S, 'three', 14);
        return <g opacity={o}>
          {[0, 1, 2].map(k => <rect key={k} x={TOWER_X + TOWER_W + 30} y={bot - mh * (k + 1)} width={60} height={mh} fill="none" stroke={C.tan} strokeWidth={3} strokeDasharray="7 5" opacity={k === 2 ? 0.5 : 1} />)}
          <path d={`M ${TOWER_X + TOWER_W + 104} ${top} L ${TOWER_X + TOWER_W + 116} ${top} L ${TOWER_X + TOWER_W + 116} ${bot} L ${TOWER_X + TOWER_W + 104} ${bot}`} fill="none" stroke={C.tan} strokeWidth={3} />
        </g>;
      })() : null}
      {/* memcpy, pulled in by aes256: a tag on the tower's foot with a thread back to the list */}
      {memO > 0 ? <g opacity={memO}>
        <path d={`M ${TOWER_X + TOWER_W + 10} ${BASE + 30} C ${TOWER_X + 330} ${BASE + 40}, ${memLine.x - 120} ${memLine.y + 60}, ${memLine.x - 8} ${memLine.y}`} fill="none" stroke="#d8c690" strokeWidth={3} strokeDasharray="1 0" />
      </g> : null}
    </Svg>
    {S.on('three') ? <Lab x={TOWER_X + TOWER_W + 126} y={BASE - y(st[2][0][1]) + 30} s={26} c={C.tan} o={li(S, 'three', 14)}>{FN.ratio} × main</Lab> : null}
    {memO > 0 ? <Lab x={TOWER_X + TOWER_W / 2} y={BASE + 30} s={22} c={C.paper} anchor="m" o={memO} mono bg>memcpy.o</Lab> : null}
    <Pane at="lib" x={100} y={420} w={760} s={28} c={C.dim}>often library code: even an operator can call a function</Pane>
    <Pane at="why" x={100} y={520} w={760} s={28}><span style={{fontFamily: MONO}}>memcpy.o</span> included because of <span style={{fontFamily: MONO}}>aes256.o</span></Pane>
    <List x={LIST_X} y={listY0} w={LIST_W} lines={MAP_LIST} tick={FUNCS.map((f, i) => S.f >= when[i] + 40 ? f.li : -1).concat(S.on('aes') ? [4] : [])} hl={S.on('aes') ? 4 : onScale >= 0 ? FUNCS[onScale].li : -1} />
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0104 Off the line
export const S0104: React.FC = () => {
  const S = useS();
  const ST = V.strap, BW = 36, X0 = 250, Y = 600, WD = ST.word * BW;
  const A = ST.a as number[], Bs = ST.b as number[];
  const aStart = [0, A[0], A[0] + A[1]];
  const aCue = ['str', 'const', 'five'];
  const fillW = ST.fill * BW;
  const endA = A.reduce((s: number, v: number) => s + v, 0);
  // file B: first right after the five-byte constant (out of line), then pushed to the next word by the fill
  const push = ez(S, 'gap', 22, 10);
  const bStart = endA + ST.fill * push;
  const shear = S.on('next') ? ez(S, 'next', 18) * (1 - ez(S, 'gap', 16, 26)) : 0;
  const bIn = ez(S, 'next', 14);
  const fxOn = S.on('next') && !S.on('gap', 60);
  const loops = ST.loops + 1;
  const strap = <>
    <rect x={X0 - 20} y={Y - 20} width={loops * WD + 40} height={40} rx={8} fill={C.webbing} stroke={STROKE} strokeWidth={3} />
    {Array.from({length: loops}, (_, i) => <path key={i} d={`M ${X0 + i * WD + 14} ${Y - 20} Q ${X0 + i * WD + WD / 2} ${Y - 46} ${X0 + i * WD + WD - 14} ${Y - 20}`} fill="none" stroke="#3a413c" strokeWidth={8} />)}
  </>;
  const block = (start: number, len: number, c: string, label: string, key: string, dy = 0, o = 1) => <g key={key} opacity={o}>
    <rect x={X0 + start * BW + 2} y={Y - 44 + dy} width={len * BW - 4} height={88} rx={8} fill={c} stroke={STROKE} strokeWidth={3} />
    {Array.from({length: len - 1}, (_, k) => <line key={k} x1={X0 + (start + k + 1) * BW} x2={X0 + (start + k + 1) * BW} y1={Y - 36 + dy} y2={Y + 36 + dy} stroke="#000" strokeWidth={1.5} opacity={0.25} />)}
    <text x={X0 + (start + len / 2) * BW} y={Y + 9 + dy} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill="#1d1a14">{label}</text>
  </g>;
  const fileB = <svg width={1920} height={260} viewBox={`0 ${Y - 130} 1920 260`} style={{position: 'absolute', left: 0, top: 0}}>
    {Bs.map((len, i) => block(bStart + Bs.slice(0, i).reduce((s, v) => s + v, 0), len, i ? '#9fc6b2' : '#b7d3a0', `${len} B`, 'b' + i, 0, bIn))}
  </svg>;
  return <>
    <H>Not only code</H>
    <Svg>
      {strap}
      {/* the word grid: a fine line at every loop */}
      {Array.from({length: loops + 1}, (_, i) => <line key={i} x1={X0 + i * WD} x2={X0 + i * WD} y1={Y - 110} y2={Y + 110} stroke={C.paper} strokeWidth={2} opacity={0.35} />)}
      {Array.from({length: loops}, (_, i) => <text key={'w' + i} x={X0 + i * WD + WD / 2} y={Y + 140} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={C.dim} opacity={0.7}>word {i}</text>)}
      {A.map((len, i) => S.on(aCue[i]) ? <g key={i} transform={`translate(0,${(1 - S.sp(aCue[i])) * -90})`}>{block(aStart[i], len, ['#e3c58a', '#d7b06a', '#e8a35f'][i], `${len} B`, 'a' + i)}</g> : null)}
      {/* the straddle */}
      {S.on('five') ? <circle cx={X0 + 4 * WD} cy={Y} r={46} fill="none" stroke={C.red} strokeWidth={4} opacity={li(S, 'five', 10, 14) * (1 - li(S, 'gap', 10, 30))} /> : null}
      {/* three filler bytes slide into the gap, and stay, dimmed */}
      {S.on('gap') ? Array.from({length: ST.fill}, (_, k) => {
        const t = ez(S, 'gap', 18, k * 3);
        return <rect key={k} x={X0 + (endA + k) * BW + 3} y={Y - 40 + (1 - t) * 140} width={BW - 6} height={80} rx={5} fill={C.stone} opacity={lerp(1, 0.5, li(S, 'gap', 20, 40))} stroke={STROKE} strokeWidth={2} />;
      }) : null}
    </Svg>
    {/* everything after it, sheared out of line with the grid (skew), until the fill squares it */}
    {fxOn ? <Fx x={0} y={Y - 130} w={1920} h={260} effects={[skew({x: 16 * shear, y: 0, origin: [(X0 + endA * BW) / 1920, 0.5]})]}>{fileB}</Fx>
      : S.on('next') ? <div style={{position: 'absolute', left: 0, top: Y - 130}}>{fileB}</div> : null}
    {S.on('gap', 6) ? <Lab x={X0 + (endA + ST.fill / 2) * BW} y={Y + 92} s={22} c={C.stone} anchor="m" o={li(S, 'gap', 12, 20)}>fill: {ST.fill} B</Lab> : null}
    <Lab x={X0} y={Y - 150} s={24} c={C.dim} o={ez(S, 't0', 12)}>one file's constants, four bytes to a loop</Lab>
    {S.on('next') ? <Lab x={X0 + (endA + 3) * BW} y={Y - 150} s={24} c={C.dim} o={li(S, 'next', 12)}>the next file's</Lab> : null}
    <Pane at="str" x={100} y={250} w={900} s={28} nowrap><span style={{fontFamily: MONO, whiteSpace: 'pre'}}>.rodata.str1.1  0x36  main.o</span> → <b>{n(V.rodata.main_str)} B</b> of fixed strings</Pane>
    <Pane at="const" x={100} y={800} w={760} s={28}><span style={{fontFamily: MONO}}>#define</span> or <span style={{fontFamily: MONO}}>const</span>: both take room</Pane>
    <Pane at="fill" x={900} y={800} w={760} s={28}>fill: bytes lost between files</Pane>
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0105 Vacuum-packed
const SC5 = V.scorecard, STREAM = V.stream as {step: string; code: number; data: number; free: number; freed: number}[];
const STEP_CUES = ['score', 'test', 'back', 'abs', 'table'];
export const S0105: React.FC = () => {
  const S = useS();
  const wrapP = S.on('size') ? ez(S, 'size', 50) : 0;
  const fxOn = S.on('size') && !S.on('size', 150);
  const shrink = lerp(1, 0.8, wrapP);
  const keys = ['free', 'data', 'code'];
  const stack = useMemo(() => d3.stack<any>().keys(keys).offset(d3.stackOffsetSilhouette)(STREAM as any), []);
  const X0 = 820, X1 = 1800, YM = 430, HH = 300;
  const x = d3.scaleLinear([0, STREAM.length - 1], [X0, X1]);
  const yS = d3.scaleLinear([-V.flash.size / 2, V.flash.size / 2], [YM + HH / 2, YM - HH / 2]);
  const area = d3.area<any>().x((_, i) => x(i)).y0(d => yS(d[0])).y1(d => yS(d[1])).curve(d3.curveMonotoneX);
  // the stream flows on, one change at a time
  let reach = 0;
  STEP_CUES.forEach((k, i) => { if (S.on(k)) reach = i === 0 ? ez(S, k, 20) * 0.02 : (i - 1) + ez(S, k, 28); });
  const cut = x(Math.max(0.02, reach)) + 4;
  const col: Record<string, string> = {code: C.moss, data: '#e6dcbf', free: '#b9c2c4'};
  const bag = (
    <svg width={520} height={520} viewBox="0 0 520 520" style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(260,270) scale(${shrink})`}>
        {/* the sleeping bag's stuff sack, inside a clear bag */}
        <rect x={-190} y={-205} width={380} height={410} rx={60} fill="rgba(210,228,232,0.16)" stroke="rgba(220,236,240,0.85)" strokeWidth={4} />
        <path d="M -150 -150 Q 0 -178 150 -150 Q 170 0 150 150 Q 0 178 -150 150 Q -170 0 -150 -150 Z" fill="#6f5a9c" stroke={STROKE} strokeWidth={4} />
        {[-90, -30, 30, 90].map(t => <path key={t} d={`M -150 ${t} Q 0 ${t + 16} 150 ${t}`} fill="none" stroke="#584781" strokeWidth={5} />)}
        <rect x={-110} y={-30} width={220} height={60} rx={10} fill={C.paper} stroke={STROKE} strokeWidth={3} />
        <text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.ink}>the same code</text>
      </g>
    </svg>
  );
  return <>
    <H>Squeeze, then keep score</H>
    {fxOn ? <Fx x={150} y={240} w={520} h={520} effects={[shrinkwrap({amount: wrapP, displacement: 6, highlightIntensity: 0.8, wrinkleDensity: 0.5, edgeTension: 0.5, seed: 3})]}>{bag}</Fx> : null}
    {fxOn && since(S, 'size') > 130 ? <div style={{position: 'absolute', left: 150, top: 240, width: 520, height: 520, opacity: smooth(clamp01((since(S, 'size') - 130) / 20))}}>{bag}</div> : null}
    {fxOn ? null
      : <div style={{position: 'absolute', left: 150, top: 240, width: 520, height: 520}}>{bag}
        {S.on('size', 150) ? <svg width={520} height={520} style={{position: 'absolute', inset: 0}}><rect x={260 - 190 * shrink} y={270 - 205 * shrink} width={380 * shrink} height={410 * shrink} rx={60 * shrink} fill="none" stroke="rgba(240,248,250,0.9)" strokeWidth={5} /><path d={`M ${260 - 150 * shrink} ${270 - 180 * shrink} q 40 -12 90 -4`} stroke="#fff" strokeWidth={6} opacity={0.5} fill="none" /></svg> : null}
      </div>}
    <Pane at="size" x={110} y={790} w={640} s={27}>the compiler's size option<br />(for example <span style={{fontFamily: MONO}}>-Os</span>)</Pane>
    <Svg>
      <defs><clipPath id="streamcut"><rect x={0} y={0} width={cut} height={1080} /></clipPath></defs>
      {S.on('score') ? <g clipPath="url(#streamcut)">
        {stack.map((s, i) => <path key={keys[i]} d={area(s as any)!} fill={col[keys[i]]} fillOpacity={keys[i] === 'free' ? 0.95 : 0.92} stroke={STROKE} strokeWidth={1.5} />)}
      </g> : null}
      {S.on('score') ? <line x1={cut} x2={cut} y1={YM - HH / 2 - 30} y2={YM + HH / 2 + 30} stroke={C.paper} strokeWidth={3} opacity={0.8} /> : null}
      {STREAM.map((st, i) => S.on('score') && x(i) <= cut + 1 ? <line key={i} x1={x(i)} x2={x(i)} y1={YM + HH / 2 + 8} y2={YM + HH / 2 + 22} stroke={C.dim} strokeWidth={3} /> : null)}
    </Svg>
    {S.on('score') ? <Lab x={X0 + 10} y={YM - HH / 2 - 40} s={22} c={C.dim} o={li(S, 'score', 12)}>flash, 32 KB, to scale: code · starting values · free</Lab> : null}
    {STREAM.map((st, i) => S.on('score') && x(i) <= cut + 1 ? <Lab key={i} x={x(i)} y={YM + HH / 2 + 44} s={20} c={C.dim} anchor={i === 0 ? 'l' : i === STREAM.length - 1 ? 'r' : 'm'}>{st.step}</Lab> : null)}
    {S.on('test', 20) ? <Lab x={x(1)} y={yS(stack[0][1][1]) - 34} s={22} c={C.paper} anchor="m" bg o={li(S, 'test', 12, 20)}>free {n(STREAM[1].free)} B</Lab> : null}
    {S.on('table', 20) ? <Lab x={X1 - 8} y={yS(stack[0][4][1]) - 34} s={22} c={C.paper} anchor="r" bg o={li(S, 'table', 12, 20)}>free {n(STREAM[4].free)} B: {n(STREAM[4].freed)} B freed</Lab> : null}
    {/* the scorecard */}
    <div style={{position: 'absolute', left: 820, top: 660, width: 980, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.text, background: 'rgba(12,17,15,0.85)', borderRadius: 12, border: `1.5px solid ${rgba(C.dim, 0.3)}`, padding: '10px 20px', opacity: ez(S, 'score', 12), visibility: S.on('score') ? 'visible' : 'hidden'}}>
      {[
        {k: 'score', a: 'Baseline', b: <>{n(SC5[0].text)} + {n(SC5[0].data)} = {n(SC5[0].total)} (<span style={{fontFamily: MONO}}>{SC5[0].hex}</span>)</>},
        {k: 'test', a: 'Test code taken out', b: <>{n(STREAM[1].freed)} freed <span style={{color: C.dim}}>(put back)</span></>},
        {k: 'abs', a: <>Own <span style={{fontFamily: MONO}}>abs()</span></>, b: <>{n(STREAM[3].freed)} freed</>},
        {k: 'table', a: 'Table built at start-up', b: <>{n(STREAM[4].freed - STREAM[3].freed)} more, <b style={{color: C.orange}}>{n(STREAM[4].freed)}</b> in all</>},
      ].map((r, i) => <div key={i} style={{display: 'flex', justifyContent: 'space-between', gap: 20, padding: '6px 0', borderTop: i ? `1px solid ${rgba(C.dim, 0.2)}` : undefined, opacity: S.on(r.k) ? (r.k === 'test' && S.on('back') ? 0.62 : 1) : 0, whiteSpace: 'nowrap'}}>
        <span>{r.a}</span><span>{r.b}</span></div>)}
    </div>
    <Illus x={100} y={968} />
  </>;
};
