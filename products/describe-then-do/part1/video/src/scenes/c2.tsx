// A pure language in a changing world, continued: inside and outside, the world as an argument, a token for the world.
import React from 'react';
import {C, FONT, H, useS, rgba} from '../kit';
import {Illus, Lab} from '../motifs';
import {paintLean} from '../lean';
import {lerp, smooth, cl01, mono, mix, Token2D, BRASS, BRASS3} from '../world';
import {useFontsReady, project, V3} from '../gallery';
import {Token3D, PX, SLOT} from '../token3d';
import {WORLD_PRINT} from '../code';

const VIEW = 'inset(176px 56px 70px 56px round 18px)';
const Cap: React.FC<{y: number; o: number; c?: string; children: React.ReactNode}> = ({y, o, c = C.text, children}) =>
  o > 0.01 ? <Lab x={80} y={y} w={490} s={30} c={c} o={o} style={{lineHeight: 1.25, background: rgba(C.bg, 0.86), padding: '6px 12px', borderRadius: 10}}>{children}</Lab> : null;

// ------------------------------------------------------------------ S0304 Inside and outside
const CX = 960, CY = 600;
const pol = (r: number, deg: number): [number, number] => [CX + r * Math.cos(deg * Math.PI / 180), CY + r * Math.sin(deg * Math.PI / 180)];
const Keyboard: React.FC<{x: number; y: number; o: number; busy: number}> = ({x, y, o, busy}) => (
  <g opacity={o}>
    <rect x={x - 66} y={y - 34} width={132} height={68} rx={10} fill="#1a1d24" stroke={C.slate} strokeWidth={3} />
    {Array.from({length: 3}, (_, r) => Array.from({length: 7}, (_, c) => {
      const lit = busy > 0 && Math.floor(busy * 9) % 21 === (r * 7 + c * 3) % 21;
      return <rect key={`${r}${c}`} x={x - 56 + c * 16} y={y - 24 + r * 16} width={12} height={11} rx={2} fill={lit ? C.blue : rgba(C.slate, 0.55)} />;
    }))}
  </g>
);
const Screen: React.FC<{x: number; y: number; o: number; fill: number}> = ({x, y, o, fill}) => (
  <g opacity={o}>
    <rect x={x - 66} y={y - 48} width={132} height={86} rx={8} fill="#0d0f13" stroke={C.slate} strokeWidth={3} />
    <path d={`M${x - 16},${y + 38} l-8,20 h48 l-8,-20`} fill="none" stroke={C.slate} strokeWidth={3} />
    <rect x={x - 52} y={y - 34} width={8} height={10} fill={C.green} />
    {fill > 0 ? <rect x={x - 40} y={y - 32} width={90 * fill} height={6} rx={3} fill={C.text} /> : null}
    {fill > 0.6 ? <rect x={x - 52} y={y - 16} width={70 * cl01(fill * 2.5 - 1.5)} height={6} rx={3} fill={C.text} /> : null}
  </g>
);
const FileGlyph: React.FC<{x: number; y: number; o: number; pages: number}> = ({x, y, o, pages}) => (
  <g opacity={o}>
    {pages > 0 ? <path d={`M${x - 26 + 14 * pages},${y - 46 - 10 * pages} h44 l18,18 v74 h-62 Z`} fill="#d9d1bd" stroke="#a59a80" strokeWidth={2.5} opacity={cl01(pages)} /> : null}
    <path d={`M${x - 32},${y - 44} h44 l18,18 v74 h-62 Z`} fill="#efe8d8" stroke="#a59a80" strokeWidth={2.5} />
    <path d={`M${x + 12},${y - 44} v18 h18`} fill="none" stroke="#a59a80" strokeWidth={2.5} />
    {[0, 1, 2, 3].map(i => <line key={i} x1={x - 22} y1={y - 14 + i * 14} x2={x + 18} y2={y - 14 + i * 14} stroke="#a59a80" strokeWidth={2} />)}
  </g>
);
const SvgChip: React.FC<{x: number; y: number; t: string; c?: string; s?: number; o?: number; m?: boolean}> = ({x, y, t, c = C.gold, s = 28, o = 1, m = true}) => {
  const w = t.length * s * (m ? 0.6 : 0.56) + s * 1.1, h = s * 1.6;
  return (
    <g opacity={o}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2.6} fill={rgba(c, 0.16)} stroke={c} strokeWidth={2.5} />
      <text x={x} y={y + s * 0.35} textAnchor="middle" fontFamily={m ? mono : FONT} fontWeight={700} fontSize={s} fill={c}>{t}</text>
    </g>
  );
};
export const S0304: React.FC = () => {
  const S = useS();
  const disc = S.ease('close', 26), ring = S.on('rts') ? S.ease('rts', 26) : 0;
  const ic = (d: number) => (S.on('prims', d) ? S.ease('prims', 16, d) : 0);
  // camera: into the disc on "inside", back out past the ring on "outside"
  const zin = S.on('inside') ? S.ease('inside', 40) : 0, zout = S.on('outside') ? S.ease('outside', 40) : 0;
  const z = lerp(lerp(1, 2.1, zin), 0.9, zout);
  const cam = `translate(${CX},${CY}) scale(${z}) translate(${-CX},${-CY})`;
  // main goes out to the ring
  const m = S.on('takes') ? S.ease('takes', 30) : 0;
  const [mx, my] = pol(lerp(0, 285, m), -45);
  // work handed back: a request in, a value out (twice)
  const trip = (d: number, th: number) => {
    const rq = S.on('back', d) ? S.ease('back', 16, d) : 0;
    const v = S.on('back', d + 22) ? S.ease('back', 28, d + 22) : 0;
    const [a1, b1] = pol(345, th - 8), [a2, b2] = pol(190, th - 8);
    const [vx, vy] = pol(lerp(140, 320, v), th + 8);
    const fade = 1 - (S.on('back', d + 70) ? S.ease('back', 14, d + 70) : 0);
    return (
      <g key={th} opacity={fade}>
        {rq > 0 ? <line x1={a1} y1={b1} x2={lerp(a1, a2, rq)} y2={lerp(b1, b2, rq)} stroke={C.blue} strokeWidth={4} strokeLinecap="round" markerEnd={rq > 0.9 ? 'url(#hd304)' : undefined} /> : null}
        {v > 0 ? <SvgChip x={vx} y={vy} t="value" s={22} m={false} /> : null}
      </g>
    );
  };
  // inside the disc: descriptions arriving and leaving (drawn at zoomed scale)
  const drift = (d: number, from: number, to: number, y: number, t: string, c: string) => {
    const p = S.on('inside', d) ? S.lin('inside', 70, d) : 0;
    if (p <= 0 || p >= 1) return null;
    return <SvgChip key={t + d} x={lerp(from, to, p)} y={y} t={t} s={14} c={c} o={Math.min(1, p * 5, (1 - p) * 5)} />;
  };
  const busy = S.on('outside', 20) ? S.lin('outside', 120, 20) : 0;
  const capA = (d: number, k: string) => (S.on(k, d) ? S.ease(k, 14, d) : 0) * (1 - zin);
  return (<>
    <H at="close">Inside and outside</H>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, clipPath: VIEW}}>
      <defs><marker id="hd304" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill={C.blue} /></marker></defs>
      <g transform={cam}>
        <path d={`M${CX - 370},${CY} a370,370 0 1 0 740,0 a370,370 0 1 0 -740,0 M${CX - 200},${CY} a200,200 0 1 0 400,0 a200,200 0 1 0 -400,0`} fillRule="evenodd"
          fill={rgba(C.slate, 0.13)} stroke={C.slate} strokeWidth={3} opacity={ring} />
        <text x={CX} y={CY - 272} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.text} opacity={ring}>RTS (in C): execution</text>
        <Keyboard x={pol(285, 180)[0]} y={CY} o={ic(0)} busy={busy} />
        <Screen x={pol(285, 0)[0]} y={CY} o={ic(30)} fill={busy > 0 ? cl01(busy * 1.6) : 0} />
        <FileGlyph x={CX} y={pol(285, 90)[1]} o={ic(60)} pages={busy > 0 ? cl01(busy * 2.2 - 0.9) : 0} />
        <circle cx={CX} cy={CY} r={170} fill={mix(C.bg, C.teal, 0.1)} stroke={C.teal} strokeWidth={3} opacity={disc} />
        <text x={CX} y={CY + 11} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill={C.teal} opacity={disc}>Lean: evaluation</text>
        {trip(0, 140)}
        {trip(56, 25)}
        {drift(46, CX - 150, CX - 40, CY - 50, 'IO Unit', C.teal)}
        {drift(80, CX + 30, CX + 150, CY + 46, 'value', C.gold)}
        {m > 0 ? <SvgChip x={mx} y={my} t="main" c={C.gold} s={28} /> : null}
      </g>
    </svg>
    <Cap y={260} o={capA(90, 'prims')}>primitives: the basic effects</Cap>
    <Cap y={340} o={capA(0, 'takes')} c={C.gold}>main goes out to be executed</Cap>
    <Cap y={420} o={capA(0, 'back')} c={C.blue}>work comes back to be computed</Cap>
    <Cap y={260} o={(S.on('inside', 24) ? S.ease('inside', 14, 24) : 0) * (1 - zout)} c={C.teal}>inside: no side effects, only descriptions</Cap>
    <Cap y={260} o={S.on('outside', 24) ? S.ease('outside', 14, 24) : 0}>outside: effects wrapped round a pure core</Cap>
  </>);
};

// ------------------------------------------------------------------ S0305 The world as an argument
const Y5 = 560;
const W5 = [180, 730, 1280, 1800], B5 = [[330, 580], [880, 1130], [1430, 1680]];
const World: React.FC<{x: number; y: number; n: number | string; o?: number; ghost?: boolean; glow?: number}> = ({x, y, n, o = 1, ghost, glow = 0}) => (
  <g opacity={o}>
    {glow > 0 ? <circle cx={x} cy={y} r={42 + 14 * glow} fill="none" stroke={C.green} strokeWidth={3} opacity={1 - glow * 0.7} /> : null}
    <circle cx={x} cy={y} r={42} fill={ghost ? 'none' : rgba('#8fb8e8', 0.14)} stroke="#8fb8e8" strokeWidth={3} strokeDasharray={ghost ? '7 6' : undefined} />
    <text x={x} y={y + 12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#cfe0f5">{n}</text>
  </g>
);
const FnBox: React.FC<{x0: number; x1: number; y: number; t: string; o?: number}> = ({x0, x1, y, t, o = 1}) => (
  <g opacity={o}>
    <rect x={x0} y={y - 55} width={x1 - x0} height={110} rx={14} fill="#151820" stroke={C.blue} strokeWidth={3} />
    <text x={(x0 + x1) / 2} y={y + 10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.text}>{t}</text>
  </g>
);
const Ln: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; c?: string; dash?: boolean; w?: number}> = ({x1, y1, x2, y2, p, c = C.slate, dash, w = 4}) => {
  if (p <= 0) return null;
  const ex = lerp(x1, x2, p), ey = lerp(y1, y2, p), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return (<g>
    <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? '10 9' : undefined} />
    {p > 0.85 ? <polygon points="0,0 -16,-8 -16,8" fill={c} transform={`translate(${ex},${ey}) rotate(${a})`} /> : null}
  </g>);
};
export const S0305: React.FC = () => {
  const S = useS();
  const e = (k: string, d = 0, dur = 18) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const struck = 1 - e('rule', 0, 20);
  // one call: world in, box, then a value below and the next world on the right
  const call = (i: number, k: string, val: string) => {
    const [x0, x1] = B5[i], mid = (x0 + x1) / 2;
    const inP = e(k, 0, 14), box = e(k, 10), out = e(k, 30, 16), v = e(k, 40, 16), wn = e(k, 44, 16);
    return (
      <g key={i}>
        {i === 0 ? <World x={W5[0]} y={Y5} n={1} o={e('fn', 0, 14)} /> : null}
        <Ln x1={W5[i] + 46} y1={Y5} x2={x0 - 6} y2={Y5} p={inP} />
        <FnBox x0={x0} x1={x1} y={Y5} t={i === 2 ? 'write a line' : 'read a line'} o={box} />
        <Ln x1={mid} y1={Y5 + 59} x2={mid} y2={Y5 + 128} p={out} c={C.gold} />
        <Ln x1={x1 + 6} y1={Y5} x2={W5[i + 1] - 48} y2={Y5} p={out} />
        <text x={mid} y={Y5 + 172} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill={C.gold} opacity={v}>{val}</text>
        <World x={W5[i + 1]} y={Y5} n={i + 2} o={wn} glow={S.on('rule') ? cl01((S.f - S.at('rule') - 50 * (i + 1)) / 20) * (S.f - S.at('rule') - 50 * (i + 1) < 20 ? 1 : 0) : 0} />
        {i === 2 ? <g opacity={e(k, 0)}><Ln x1={mid} y1={Y5 - 150} x2={mid} y2={Y5 - 60} p={e(k, 0, 14)} c={C.gold} /><text x={mid} y={Y5 - 162} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill={C.gold}>"Hi"</text></g> : null}
      </g>
    );
  };
  // the arc for "the same world twice": world 1 again, into the second box
  const q = (t: number): [number, number] => {
    const p0 = [W5[0], Y5 - 46], c = [600, 250], p1 = [(B5[1][0] + B5[1][1]) / 2, Y5 - 60];
    return [(1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1]];
  };
  const tw = e('twice', 0, 40), twX = e('twice', 44, 12);
  const arc = Array.from({length: 41}, (_, i) => q((i / 40) * tw)).map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const [gx, gy] = q(tw);
  const [px, py] = q(0.5);
  // the chain drawn through, world 1 to world 4
  const chain = S.on('rule') ? S.lin('rule', 200, 10) : 0;
  const fa = e('fail', 0, 16), fx = e('fail', 36, 12);
  const pureO = e('pure') * (1 - e('only'));
  return (<>
    <H at="second">The world as an argument</H>
    <div style={{position: 'absolute', left: 960, top: 214, transform: 'translateX(-50%)', opacity: e('fn', 0, 16), padding: '14px 30px', border: `2px dashed ${C.line}`, borderRadius: 14, background: '#111318', fontFamily: mono, fontSize: 34, whiteSpace: 'pre'}}>
      <span style={{color: C.blue}}>read a line</span><span style={{color: C.text}}> : world → (</span><span style={{color: C.teal}}>String</span><span style={{color: C.text}}>, world)</span>
    </div>
    <Illus x={1440} y={236} o={e('fn', 0, 16)} />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {chain > 0 ? <line x1={W5[0]} y1={Y5} x2={lerp(W5[0], W5[3], chain)} y2={Y5} stroke={C.green} strokeWidth={14} strokeLinecap="round" opacity={0.35} /> : null}
      {S.on('fn', 10) ? call(0, 'fn', '"David\\n"') : null}
      {S.on('diff') ? call(1, 'diff', '"Ada\\n"') : null}
      {S.on('write') ? call(2, 'write', '()') : null}
      {/* time travel */}
      {tw > 0 ? <g opacity={struck}>
        <path d={arc} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="12 10" />
        <World x={gx} y={gy} n={1} ghost o={tw < 1 ? 1 : 1 - 0.4 * twX} />
        {twX > 0 ? <g opacity={twX}><line x1={px - 30} y1={py - 30} x2={px + 30} y2={py + 30} stroke={C.red} strokeWidth={7} strokeLinecap="round" /><line x1={px + 30} y1={py - 30} x2={px - 30} y2={py + 30} stroke={C.red} strokeWidth={7} strokeLinecap="round" /></g> : null}
      </g> : null}
      {/* the end of the world */}
      {fa > 0 ? <g opacity={fa * struck}>
        <World x={560} y={880} n={3} ghost />
        <Ln x1={606} y1={880} x2={700} y2={880} p={1} />
        <FnBox x0={706} x1={956} y={880} t="write a line" />
        <Ln x1={962} y1={880} x2={1050} y2={880} p={1} c={C.gold} />
        <text x={1100} y={891} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill={C.gold}>()</text>
        {fx > 0 ? <line x1={500} y1={880} x2={lerp(500, 1160, fx)} y2={880} stroke={C.red} strokeWidth={7} strokeLinecap="round" /> : null}
      </g> : null}
    </svg>
    {pureO > 0 ? <Lab x={B5[0][0] - 20} y={Y5 - 130} w={290} center s={28} c={C.green} o={pureO}>a pure function</Lab> : null}
    {pureO > 0 && S.on('diff', 30) ? <Lab x={B5[1][0] - 70} y={Y5 - 130} w={390} center s={28} c={C.green} o={e('diff', 30) * pureO}>new world in, new line out</Lab> : null}
    <Lab x={110} y={760} s={28} c={C.dim} o={e('only') * struck}>must never happen:</Lab>
    {twX > 0 ? <Lab x={px - 150} y={py - 92} w={300} center s={30} c={C.red} o={twX * struck}>time travel</Lab> : null}
    {fx > 0 ? <Lab x={1190} y={860} s={30} c={C.red} o={fx * struck}>the end of the world</Lab> : null}
    {S.on('neither') ? <Lab x={460} y={860} w={1000} center s={32} c={C.green} o={e('neither', 0, 14)}>one world in, one world out ✓</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0306 A token for the world
const CV = {x: 60, y: 180, w: 1800, h: 820};
const PASS = [62, 52, 44, 38];
const E = (k: number) => PX[k] - 1.0;
export const S0306: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const e = (k: string, d = 0, dur = 18) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  // 2D: the world won't fit; a token will
  const two = 1 - e('given', 0, 20);
  const shrink = e('token', 0, 30);
  const gr = lerp(330, 44, shrink);
  // 3D: the token's path
  const t3 = e('given', 0, 20);
  let tx = lerp(-6.6, E(0), e('given', 6, 30)), ty = 0.065, n = 1, vis = S.on('given');
  const ghosts: {n: number; x: number; o: number}[] = [];
  let t = S.f - S.at('each');
  for (let k = 0; k < 4 && t >= 0; k++) {
    const p = cl01(t / PASS[k]);
    tx = lerp(E(k), PX[k] + 1.0, smooth(p));
    n = p < 0.5 ? k + 1 : k + 2;
    ghosts.push({n: k + 1, x: E(k), o: lerp(1, 0.3, cl01(p / 0.4))});
    t -= PASS[k];
  }
  if (S.on('os')) {
    tx = lerp(PX[3] + 1.0, SLOT, e('os', 0, 18));
    ty = lerp(0.065, -0.5, S.on('os', 18) ? S.lin('os', 12, 18) : 0);
    vis = !S.on('os', 30);
  }
  // the camera rises on "follow" and makes room for the definitions on the right
  const up = e('follow', 0, 50);
  const cam = {p: [0.55, lerp(5.0, 6.6, up), lerp(4.7, 4.0, up)] as V3, look: [0.35, 0, lerp(-0.35, -0.5, up)] as V3, fov: 40};
  // and the table moves left and shrinks, to make room for the definitions
  const ks = lerp(1, 0.7, up), kx = 0, ky = lerp(0, 120, up);
  const [osx, osy] = project([SLOT, 0, 0.85], cam.p, cam.look, cam.fov, CV.w, CV.h);
  const [g1x, g1y] = project([E(0), 0, 0.6], cam.p, cam.look, cam.fov, CV.w, CV.h);
  // the #print replies
  const L = WORLD_PRINT.split('\n');
  const lineO = (i: number) => e(i < 2 ? 'eio' : i < 4 ? 'est' : 'fn', 0, 14);
  const lit = e('fn', 30, 20);
  const P = {x: 1236, y: 250, w: 624, s: 24};
  const brass = mix(C.text, BRASS3, lit);
  return (<>
    <H at="cant">A token for the world</H>
    {/* the world, too big for memory, and the token that stands for it */}
    {two > 0.01 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: two, clipPath: VIEW}}>
      <g opacity={1 - shrink}>
        <circle cx={960} cy={590} r={gr} fill={rgba('#8fb8e8', 0.10)} stroke="#8fb8e8" strokeWidth={3} />
        <ellipse cx={960} cy={590} rx={gr * 0.42} ry={gr} fill="none" stroke="#8fb8e8" strokeWidth={2} opacity={0.6} />
        <line x1={960 - gr} y1={590} x2={960 + gr} y2={590} stroke="#8fb8e8" strokeWidth={2} opacity={0.6} />
        <ellipse cx={960} cy={590 - gr * 0.5} rx={gr * 0.87} ry={gr * 0.12} fill="none" stroke="#8fb8e8" strokeWidth={2} opacity={0.5} />
        <ellipse cx={960} cy={590 + gr * 0.5} rx={gr * 0.87} ry={gr * 0.12} fill="none" stroke="#8fb8e8" strokeWidth={2} opacity={0.5} />
      </g>
      <rect x={810} y={500} width={300} height={180} rx={12} fill={rgba(C.bg, 0.6)} stroke={S.on('cant', 40) && !S.on('token') ? C.red : C.slate} strokeWidth={4} opacity={e('cant', 10)} />
      {Array.from({length: 8}, (_, i) => <line key={i} x1={840 + i * 34} y1={680} x2={840 + i * 34} y2={700} stroke={C.slate} strokeWidth={4} opacity={e('cant', 10)} />)}
      <text x={960} y={732} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.dim} opacity={e('cant', 10)}>memory</text>
      {shrink > 0.6 ? <Token2D x={960} y={590} r={50} n={1} o={cl01(shrink * 2.5 - 1.5)} /> : null}
    </svg> : null}
    {two > 0.01 && S.on('cant', 40) ? <Lab x={1330} y={430} s={30} c={C.red} o={e('cant', 40) * (1 - shrink) * two}>the whole world won't fit</Lab> : null}
    {two > 0.01 && S.on('token', 20) ? <Lab x={1150} y={566} s={30} c={BRASS} o={e('token', 20) * two}>a token that stands for it will</Lab> : null}
    {/* the table */}
    {ready ? <div style={{position: 'absolute', left: CV.x, top: CV.y, width: CV.w, height: CV.h, opacity: t3, transformOrigin: '0 0', WebkitMaskImage: 'radial-gradient(ellipse 62% 62% at 50% 48%, #000 74%, transparent 100%)', maskImage: 'radial-gradient(ellipse 62% 62% at 50% 48%, #000 74%, transparent 100%)', transform: `translate(${kx}px,${ky}px) scale(${ks})`}}>
      <Token3D w={CV.w} h={CV.h} cam={cam} tok={{x: tx, y: ty, n, vis}} ghosts={ghosts} />
    </div> : null}
    {S.on('each', 40) ? <Lab x={CV.x + g1x * ks - 150} y={CV.y + ky + g1y * ks + 8} w={300} center s={24} c={C.dim} o={e('each', 40) * (1 - up)}>used: left behind</Lab> : null}
    {S.on('os') ? <Lab x={CV.x + osx * ks - 160} y={CV.y + ky + osy * ks + 6} w={320} center s={26} c={C.text} o={e('os', 0, 14)}>operating system</Lab> : null}
    {/* Lean's own definitions */}
    {S.on('eio') ? <div style={{position: 'absolute', left: P.x, top: P.y, width: P.w, boxSizing: 'border-box', borderRadius: 14, background: mix(C.bg, C.teal, 0.07), border: `2px solid ${rgba(C.teal, 0.8)}`, padding: '10px 16px 12px', opacity: e('eio', 0, 14)}}>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.teal, marginBottom: 6}}>Lean says (#print IO, EIO, EST)</div>
      {L.map((ln, i) => {
        const o = lineO(i);
        if (o <= 0) return null;
        const body = i === 5
          ? (() => {
            const a = ln.indexOf('Void σ'), b = a + 'Void σ'.length;
            const sig = ln.indexOf('σ');
            return <>{paintLean(ln.slice(0, sig), 'a')}<span style={{color: brass}}>σ</span>{paintLean(ln.slice(sig + 1, a), 'b')}<span style={{color: brass, background: rgba(BRASS, 0.22 * lit), borderRadius: 6, outline: lit > 0 ? `2px solid ${rgba(BRASS, lit)}` : undefined}}>Void σ</span>{paintLean(ln.slice(b), 'c')}</>;
          })()
          : paintLean(ln, i);
        return <div key={i} style={{fontFamily: mono, fontSize: P.s, lineHeight: 1.55, whiteSpace: 'pre', color: C.text, opacity: o, marginTop: i === 2 || i === 4 ? 8 : 0}}>{body}</div>;
      })}
    </div> : null}
    {S.on('eio') ? <Illus x={P.x + P.w - 200} y={P.y + 336} t="output trimmed" o={e('eio', 0, 14)} /> : null}
    {S.on('fn', 40) ? <Lab x={120} y={890} w={1000} s={30} c={BRASS} o={e('fn', 40)}>σ, Void σ: the token, in Lean's own words</Lab> : null}
    {S.on('behind') ? <Lab x={120} y={940} w={1000} s={30} c={C.text} o={e('behind')}>the real effects stay behind that boundary</Lab> : null}
  </>);
};
