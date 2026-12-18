// S2 one atomic boolean
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {Outlines} from '@react-three/drei';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {C, FONT, MONO, HAND, rgba, useS, TH, ST, mix, seg, cl01, Sv, Tx, Studio, OnAir, Door, Figure, tabs} from '../world';
import {Note, Illus, Fx} from '../series';
import {RustCard, TerminalCard} from '../rustkit';
import {Ring} from '../kit';
import {Stage3D, project, useFontsReady, textTexture, THREE, type V3} from '../lib3d';
import {bakeSeesaw, SEE} from '../bakes';
import * as code from '../code';

const toonGrad = () => { const t = new THREE.DataTexture(new Uint8Array([90, 170, 255]), 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; };
const INK3 = '#141210';

// ------------------------------------------------------------------ S0201 one bulb (T12 Toon)
const Hand3: React.FC<{tip: V3; dir: V3; c: string; grad: THREE.Texture}> = ({tip, dir, c, grad}) => {
  const d = new THREE.Vector3(...dir).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
  const at = (k: number): V3 => [tip[0] + d.x * k, tip[1] + d.y * k, tip[2] + d.z * k];
  return <group>
    <mesh position={at(1.55)} quaternion={q}><cylinderGeometry args={[0.1, 0.1, 2.5, 20]} /><meshToonMaterial color={c} gradientMap={grad} /><Outlines thickness={5} color={INK3} /></mesh>
    <mesh position={at(0.26)}><sphereGeometry args={[0.2, 24, 16]} /><meshToonMaterial color={ST.skin} gradientMap={grad} /><Outlines thickness={5} color={INK3} /></mesh>
    <mesh position={at(0.02)} quaternion={q}><capsuleGeometry args={[0.055, 0.2, 6, 12]} /><meshToonMaterial color={ST.skin} gradientMap={grad} /><Outlines thickness={4} color={INK3} /></mesh>
  </group>;
};
export const S0201: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const grad = useMemo(toonGrad, []);
  const face = useMemo(() => ready ? textTexture(['ON AIR'], {font: 'sans', size: 150, w: 1024, h: 400, x: 512, y0: 200, align: 'center', color: rgba('#000000', 0.55), bg: ST.lampOff, weight: 900}) : null, [ready]);
  const turn = S.ease('one', 40), open = S.ease('one', 30, 34);
  const W = 2.6, Hh = 1.0, D = 1.1, t = 0.09;
  const cam: V3 = [0, 1.3, 7.6], look: V3 = [0, -0.05, 0], HX = 1.75;
  const bulb: V3 = [0, -0.08, 0], bulbW: V3 = [HX, -0.08, 0];
  const hands = [{c: TH.main, dir: [-0.25, 0.8, 0.55] as V3}, {c: TH.A, dir: [0.75, 0.2, 0.6] as V3}, {c: TH.B, dir: [0.1, -0.6, 0.8] as V3}];
  const reach = (i: number) => S.ease('atomic', 26, i * 8);
  const lab = S.lin('one', 12, 60);
  return <>
    <Studio lx={70} ly={30} />
    <RustCard code={code.MIN_STRUCT} x={90} y={200} s={30} at="minimal" />
    <Stage3D p={cam} look={look} fov={34}>
      <group position={[HX, 0, 0]} rotation={[0.16 * turn, Math.PI * 0.8 * turn, 0]}>
        {[[0, Hh / 2, 0, W, t, D], [0, -Hh / 2, 0, W, t, D], [-W / 2, 0, 0, t, Hh, D], [W / 2, 0, 0, t, Hh, D]].map(([x, y, z, a, b, c], i) =>
          <mesh key={i} position={[x, y, z]}><boxGeometry args={[a, b, c]} /><meshToonMaterial color="#3a3f48" gradientMap={grad} /><Outlines thickness={6} color={INK3} /></mesh>)}
        <mesh position={[0, 0, D / 2]}><boxGeometry args={[W, Hh, t]} /><meshToonMaterial color={ST.lampOff} map={face ?? undefined} gradientMap={grad} /><Outlines thickness={6} color={INK3} /></mesh>
        <group position={[0, -Hh / 2, -D / 2]} rotation={[-1.4 * open, 0, 0]}>
          <mesh position={[0, Hh / 2, 0]}><boxGeometry args={[W, Hh, t]} /><meshToonMaterial color="#4b505a" gradientMap={grad} /><Outlines thickness={6} color={INK3} /></mesh>
          {[-1, 1].map(k => <mesh key={k} position={[k * W * 0.4, Hh * 0.8, -0.06]}><cylinderGeometry args={[0.06, 0.06, 0.04, 12]} /><meshToonMaterial color="#9aa0aa" gradientMap={grad} /></mesh>)}
        </group>
        <mesh position={[0, -Hh / 2 + 0.16, 0]}><cylinderGeometry args={[0.14, 0.17, 0.24, 20]} /><meshToonMaterial color="#9aa0aa" gradientMap={grad} /><Outlines thickness={5} color={INK3} /></mesh>
        <mesh position={bulb}><sphereGeometry args={[0.3, 32, 24]} /><meshToonMaterial color="#6b4a44" gradientMap={grad} /><Outlines thickness={6} color={INK3} /></mesh>
      </group>
      {hands.map((h, i) => { const r = reach(i); if (r <= 0) return null;
        const d = new THREE.Vector3(...h.dir).normalize(), k = mix(4.6, 0.62, r);
        return <Hand3 key={i} tip={[bulbW[0] + d.x * k, bulbW[1] + d.y * k, bulbW[2] + d.z * k]} dir={h.dir} c={h.c} grad={grad} />; })}
    </Stage3D>
    {lab > 0 ? <div style={{position: 'absolute', left: 90, top: 860, opacity: lab, fontFamily: MONO, fontSize: 30, color: C.text, background: rgba(C.panel, 0.92), border: `2px solid ${C.line}`, borderRadius: 10, padding: '8px 16px', whiteSpace: 'nowrap'}}>
      <span style={{color: C.teal}}>locked</span>: AtomicBool{S.on('false') ? <span style={{color: C.gold, opacity: S.lin('false', 10)}}> = false</span> : null}
      <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, fontStyle: 'italic'}}>one bulb, unlit</div></div> : null}
    {S.on('atomic') ? <div style={{position: 'absolute', left: 90, top: 720, width: 760, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, opacity: S.lin('atomic', 12, 20)}}>
      several threads use it at once, so it has to be atomic</div> : null}
    <Illus x={1640} y={930} at="one" />
  </>;
};

// ------------------------------------------------------------------ S0202 rolled back (Matter.js seesaw retry)
export const S0202: React.FC = () => {
  const S = useS();
  const base = S.at('lock');
  const pushes = [S.at('old') + 20 - base, S.at('true') + 6 - base, S.at('unlock') - base];
  const B = useMemo(() => bakeSeesaw(pushes, 640), [pushes.join(',')]);
  const k = Math.max(0, Math.min(B.ball.length - 1, S.f - base));
  const ball = B.ball[k], ang = B.plank[k];
  const lit = k < B.tip || (B.through >= 0 && k >= B.through + 4) ? 1 : 0;
  const inside = ball.x > 1640;
  const lastBack = B.backs.filter(b => b <= k).pop();
  const backTag = lastBack !== undefined && k < B.tip ? cl01((k - lastBack) / 8) : 0;
  const ours = B.through >= 0 && k >= B.through + 4 ? cl01((k - B.through - 4) / 10) : 0;
  const {pivot: P, half} = SEE;
  const pe = (s: number) => [P.x + Math.cos(ang) * half * s, P.y + Math.sin(ang) * half * s];
  const [lx, ly] = pe(-1), [rx, ry] = pe(1);
  return <>
    <Studio floor={720} lx={80} ly={30} />
    <RustCard code={code.MIN_LOCK} x={90} y={150} s={28} at={0}
      hl={[{line: 1, at: 'lock', color: ST.acq}, {line: 7, at: 'unlock', color: ST.rel}]} />
    <Sv>
      <Door x={1580} y={430} w={230} h={330} open={lit ? 0 : 0.7} />
      <OnAir x={1695} y={350} w={250} lit={lit} glow={0.3} />
      {/* the track, the fulcrum and the plank */}
      <rect x={90} y={760} width={760} height={14} rx={4} fill={ST.woodD} />
      <rect x={1380} y={760} width={540} height={14} rx={4} fill={ST.woodD} />
      <polygon points={`${P.x},${P.y + 10} ${P.x - 62},${780} ${P.x + 62},${780}`} fill={ST.metalD} stroke={rgba('#000', 0.5)} strokeWidth={3} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={ST.wood} strokeWidth={20} strokeLinecap="round" />
      <line x1={lx} y1={ly - 6} x2={rx} y2={ry - 6} stroke={ST.woodL} strokeWidth={4} strokeLinecap="round" />
      <circle cx={P.x} cy={P.y} r={11} fill={ST.metal} />
      <line x1={SEE.x0} y1={790} x2={SEE.x0} y2={812} stroke={C.dim} strokeWidth={4} />
      <Tx x={SEE.x0} y={846} s={24} c={C.dim} w={600}>start</Tx>
      {!inside ? <g transform={`translate(${ball.x},${ball.y}) rotate(${ball.a * 180 / Math.PI})`}>
        <circle r={SEE.r} fill={TH.A} stroke={rgba('#000', 0.45)} strokeWidth={3} />
        <path d={`M${-SEE.r},0 A${SEE.r},${SEE.r} 0 0 0 ${SEE.r},0`} fill={rgba('#000', 0.16)} />
        <Tx x={0} y={11} s={30} c={C.bg} w={900}>A</Tx>
      </g> : null}
    </Sv>
    {/* tags beside the swap line */}
    {backTag > 0 ? <div style={{position: 'absolute', left: 940, top: 196, opacity: backTag, transform: `translateX(${(1 - backTag) * 20}px)`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.bg, background: TH.A, borderRadius: 10, padding: '4px 14px'}}>
      true: try again{B.backs.indexOf(lastBack!) > 0 ? ' (again)' : ''}</div> : null}
    {ours > 0 ? <div style={{position: 'absolute', left: 940, top: 196, opacity: ours, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.bg, background: ST.acq, borderRadius: 10, padding: '4px 14px'}}>false: ours</div> : null}
    {S.on('old') ? <div style={{position: 'absolute', left: 90, top: 880, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.dim, opacity: S.lin('old', 12)}}>
      swap hands back the old value: <span style={{color: C.text}}>false</span> means free, now ours; <span style={{color: C.text}}>true</span> means try again</div> : null}
    <Illus x={1640} y={930} at={0} />
  </>;
};

// ------------------------------------------------------------------ S0203 two on air (chromaticAberration)
const MonitorPic: React.FC<{n: number; split: number}> = ({n, split}) => (
  <div style={{position: 'absolute', inset: 0, background: '#0c0d10', fontFamily: FONT, color: C.text}}>
    <svg width={560} height={330} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={560} height={330} fill="#141619" />
      <rect x={0} y={250} width={560} height={80} fill="#1d1a18" />
      <line x1={280} y1={300} x2={280} y2={150} stroke={ST.metal} strokeWidth={8} />
      <rect x={262} y={110} width={36} height={60} rx={18} fill="#2b2e35" stroke={ST.metal} strokeWidth={4} />
      {n > 0 ? <Figure x={n > 1 ? 200 : 210} y={320} s={0.62} c={TH.A} arm={[258, 160]} headset /> : null}
      {n > 1 ? <Figure x={360} y={320} s={0.62} c={TH.B} arm={[300, 160]} headset /> : null}
    </svg>
    <div style={{position: 'absolute', left: 14, top: 10, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: split > 0.5 ? '#ffffff' : C.dim}}>STUDIO MONITOR</div>
  </div>
);
export const S0203: React.FC = () => {
  const S = useS();
  const SW: [number, number] = [1655, 430];
  // phases: glance (after 'looks'), both reach ('both'), both inside ('in'), rewind and swap ('swap')
  const both = S.ease('both', 28), inn = S.ease('in', 24);
  const rew = S.ease('swap', 18), redo = S.ease('swap', 22, 26), inA = S.ease('swap', 20, 52);
  const rewound = S.on('swap');
  let oX = mix(1180, 1555, both), bX = mix(1820, 1760, both);
  let oArm: [number, number] | undefined = both > 0.6 ? [mix(1200, SW[0] - 6, seg(both, 0.6, 1)), mix(470, SW[1], seg(both, 0.6, 1))] : undefined;
  let bArm: [number, number] | undefined = both > 0.6 ? [mix(1780, SW[0] + 8, seg(both, 0.6, 1)), mix(470, SW[1] + 6, seg(both, 0.6, 1))] : undefined;
  let oO = 1 - 0.75 * inn, bO = 1 - 0.75 * inn;
  if (inn > 0) { oX = mix(oX, 1460, inn); bX = mix(bX, 1530, inn); oArm = undefined; bArm = undefined; }
  let lit = S.on('in') ? 1 : 0;
  if (rewound) {
    // run backwards to the glance, then replay with swap: one hand on the switch, the other finds it lit
    oX = mix(mix(1460, 1180, rew), 1555, redo); bX = mix(1530, 1820, rew); oO = mix(0.25, 1, rew) * (1 - 0.75 * inA); bO = mix(0.25, 1, rew);
    oArm = redo > 0.6 && inA < 0.3 ? [mix(1200, SW[0] - 6, seg(redo, 0.6, 1)), mix(470, SW[1], seg(redo, 0.6, 1))] : undefined;
    bArm = undefined;
    if (inA > 0) oX = mix(1555, 1460, inA);
    lit = rew < 1 ? (rew > 0.3 ? 0 : 1) : redo >= 1 ? 1 : 0;
  }
  const split = S.on('in') && !rewound ? S.ease('in', 30, 10) : 0;
  const count = Math.round(547994 * S.ease('in', 50, 12));
  const scan = rewound && rew < 1 ? 1 : 0;
  return <>
    <Studio lx={75} ly={25} />
    <RustCard code={code.LTS_LOCK} x={90} y={150} s={30} at="looks" hl={[{line: 1, at: 'looks', color: ST.acq, from: 4, to: 35}, {line: 4, at: 'looks', d: 40, color: ST.rel, from: 4, to: 34}]} />
    {S.on('what') ? <div style={{position: 'absolute', left: 100, top: 520, fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.text, opacity: S.lin('what', 12) * (1 - 0.6 * S.lin('runs', 10))}}>What goes wrong?</div> : null}
    <Ring x={760} y={600} />
    <TerminalCard x={90} y={640} s={28} at="runs" cmd="" title="one of three runs" lines={[{t: code.LTS_OUT, at: 'runs', d: 4}]} />
    <Note x={96} y={800} w={820} at="runs" d={14} s={28}>three runs: 547,994; 621,373; 628,609</Note>
    <Note x={96} y={846} w={820} at="runs" d={24}>a data race: undefined behaviour; measured on one ARM64 laptop</Note>
    <Sv>
      <line x1={1000} y1={600} x2={1900} y2={600} stroke={rgba('#ffffff', 0.18)} strokeWidth={4} />
      <Door x={1380} y={260} w={220} h={340} open={lit ? 0.6 : 0} />
      <OnAir x={1490} y={190} w={240} lit={lit} glow={0.25} />
      <rect x={SW[0] - 22} y={SW[1] - 38} width={44} height={76} rx={8} fill={ST.metalK} stroke={ST.metal} strokeWidth={3} />
      <rect x={SW[0] - 8} y={SW[1] + (lit ? -26 : 2)} width={16} height={24} rx={4} fill={ST.metal} />
      <Figure x={oX} y={600} s={0.85} c={TH.A} arm={oArm} look={1} o={oO} />
      <Figure x={bX} y={600} s={0.85} c={TH.B} arm={bArm} look={-1} o={bO} />
      {S.on('both') && !rewound ? <Tx x={1200} y={250} s={30} f={HAND} c={C.dim} w={700} o={S.lin('both', 12)}>both saw false</Tx> : null}
      {redo >= 1 ? <Tx x={1780} y={300} s={28} f={HAND} c={TH.B} w={700} o={S.lin('swap', 12, 60)}>already lit</Tx> : null}
      {scan ? <Tx x={1160} y={360} s={40} c={C.dim} w={900}>◀◀</Tx> : null}
    </Sv>
    <Fx x={1040} y={650} w={560} h={330} effects={split > 0.02 ? [chromaticAberration({amount: 16 * split, angle: 20})] : []}>
      <MonitorPic n={rewound ? (inA > 0.5 ? 1 : rew < 0.5 ? 2 : 0) : S.on('in', 10) ? 2 : 0} split={split} />
    </Fx>
    {S.on('in') && !rewound ? <div style={{position: 'absolute', left: 1630, top: 690, width: 270, fontFamily: FONT, color: C.text, opacity: S.lin('in', 12)}}>
      <div style={{fontSize: 24, color: C.dim, fontWeight: 600}}>counter</div>
      <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.gold}}>{count.toLocaleString('en-US')}</div>
      <div style={{fontSize: 26, color: C.dim}}>of 1,000,000</div>
      <div style={{marginTop: 10, width: 240, height: 16, borderRadius: 8, background: C.line}}><div style={{width: 240 * count / 1e6, height: 16, borderRadius: 8, background: C.gold}} /></div>
    </div> : null}
    {S.on('swap') ? <div style={{position: 'absolute', left: 1630, top: 720, width: 270, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, opacity: S.lin('swap', 12, 50)}}>
      swap: look and set in one step</div> : null}
    <Illus x={1700} y={940} at="looks" />
  </>;
};

// ------------------------------------------------------------------ S0204 push in, or check first
const Cell: React.FC<{x: number; y: number; v: string}> = ({x, y, v}) => <g>
  <rect x={x - 60} y={y - 60} width={120} height={120} rx={14} fill={C.panel} stroke={C.teal} strokeWidth={4} />
  <Tx x={x} y={y + 22} s={64} f={MONO} c={C.gold} w={700}>{v}</Tx>
</g>;
const Bit: React.FC<{x: number; y: number; v: string; o?: number; c?: string}> = ({x, y, v, o = 1, c = C.gold}) => <g opacity={o}>
  <rect x={x - 42} y={y - 42} width={84} height={84} rx={12} fill={rgba(c, 0.16)} stroke={c} strokeWidth={3} />
  <Tx x={x} y={y + 18} s={52} f={MONO} c={c} w={700}>{v}</Tx>
</g>;
const Stamp: React.FC<{x: number; y: number; head: string; t: string; at: string; d?: number}> = ({x, y, head, t, at, d = 0}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d, {damping: 9, stiffness: 180});
  return <div style={{position: 'absolute', left: x, top: y, transform: `rotate(-3deg) scale(${mix(1.6, 1, p)})`, transformOrigin: 'left center', opacity: Math.min(1, p * 2),
    border: `3px solid ${C.violet}`, borderRadius: 10, padding: '6px 14px', background: rgba(C.bg, 0.85), whiteSpace: 'nowrap'}}>
    <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, fontWeight: 600}}>{head}</div>
    <div style={{fontFamily: MONO, fontSize: 28, color: C.violet, fontWeight: 700, whiteSpace: 'pre'}}>{t}</div></div>;
};
export const S0204: React.FC = () => {
  const S = useS();
  const X = 560, Y1 = 380, Y2 = 700;
  // swap: twice (it was 0, then it was 1)
  const sw = (d: number) => S.ease(0, 26, d);
  const s1 = sw(12), s2 = sw(S.at('cas') + 30);
  const swapOld = s2 > 0 ? '1' : '0';
  const swIn = s2 > 0 ? s2 : s1;
  // compare_exchange_weak: shown a 0, the gate opens; shown a 1, it stays shut
  const g1 = S.ease('cas', 24, 40), g2 = S.ease('attempt', 24, 10);
  const gateOpen = g2 > 0 ? 0 : seg(g1, 0.1, 0.4) * (1 - seg(g1, 0.85, 1));
  const bounce = g2 > 0 ? Math.sin(Math.PI * g2) : 0;
  const casCell = g2 > 0 ? '1' : g1 > 0.6 ? '1' : '0';
  return <>
    <Studio lx={50} ly={20} dim={0.1} />
    <RustCard code={code.CAS_LINES} x={90} y={130} s={28} at="cas" hl={[{line: 0, at: 'attempt', color: C.gold, from: 18, to: 39}]} />
    <Sv>
      <Tx x={X - 160} y={Y1 + 14} s={34} f={MONO} c={C.blue} w={700} a="end">swap</Tx>
      <Cell x={X} y={Y1} v={swIn < 0.5 ? swapOld : '1'} />
      <Bit x={mix(X + 330, X, swIn)} y={Y1} v="1" o={swIn < 1 ? 1 : 0} />
      {swIn > 0.45 ? <g opacity={cl01((swIn - 0.45) * 4)}>
        <Bit x={X} y={mix(Y1, Y1 + 150, seg(swIn, 0.45, 1))} v={swapOld} c={swapOld === '0' ? ST.acq : TH.A} />
        <Tx x={X + 70} y={Y1 + 165} s={30} a="start" c={swapOld === '0' ? ST.acq : TH.A} w={700}>{swapOld === '0' ? '0: got it' : '1: try again'}</Tx>
      </g> : null}
      {S.on('cas', 20) ? <g opacity={S.lin('cas', 12, 20)}>
        <Tx x={X - 160} y={Y2 + 14} s={34} f={MONO} c={C.blue} w={700} a="end">compare_</Tx>
        <Tx x={X - 160} y={Y2 + 54} s={34} f={MONO} c={C.blue} w={700} a="end">exchange_weak</Tx>
        <Cell x={X} y={Y2} v={casCell} />
        {/* the gate in front of the cell: it looks for a 0 */}
        <g transform={`translate(${X + 78},${Y2}) rotate(${-80 * gateOpen} 0 -64)`}>
          <rect x={-8} y={-64} width={16} height={128} rx={6} fill={C.gold} />
        </g>
        {g1 > 0 && g2 <= 0 ? <Bit x={mix(X + 330, X, seg(g1, 0.25, 0.7))} y={Y2} v="1" o={g1 < 0.7 ? 1 : 0} /> : null}
        {g2 > 0 ? <Bit x={X + 330 - 160 * bounce} y={Y2} v="1" /> : null}
        {g1 > 0.7 && g2 <= 0 ? <Tx x={X + 140} y={Y2 + 165} s={30} c={ST.acq} w={700} o={cl01((g1 - 0.7) * 4)}>saw 0: Ok</Tx> : null}
        {g2 > 0.5 ? <Tx x={X + 140} y={Y2 + 165} s={30} c={TH.A} w={700} o={cl01((g2 - 0.5) * 3)}>saw 1: Err</Tx> : null}
      </g> : null}
    </Sv>
    <Stamp x={1120} y={Y1 - 110} head="this laptop (ARM64)" t={tabs(code.ASM_ARM_SWAP)} at="laptop" />
    <Stamp x={1120} y={Y2 - 110} head="this laptop (ARM64)" t={tabs(code.ASM_ARM_CAS)} at="laptop" d={10} />
    <Stamp x={1150} y={Y1 + 10} head="x86-64" t={tabs(code.ASM_X86_SWAP)} at="x86" />
    <Stamp x={1150} y={Y2 + 10} head="x86-64" t={tabs(code.ASM_X86_CAS)} at="x86" d={10} />
    <Note x={1120} y={950} w={760} at="laptop">each one instruction, but a different one</Note>
  </>;
};

// ------------------------------------------------------------------ S0205 ease off (T16 SvgSolid)
const GEAR = (() => { let d = ''; const n = 10; for (let i = 0; i < n * 4; i++) { const a = (i / (n * 4)) * Math.PI * 2, r = i % 4 < 2 ? 100 : 76; d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`; } return d + 'Z M32 0 A32 32 0 1 0 -32 0 A32 32 0 1 0 32 0 Z'; })();
export const S0205: React.FC = () => {
  const S = useS();
  const solid = S.ease('special', 40);
  const depth = mix(0.5, 34, solid);
  const shapes = useMemo(() => new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${GEAR}" fill-rule="evenodd"/></svg>`).paths.flatMap((p) => SVGLoader.createShapes(p)), []);
  const geo = useMemo(() => new THREE.ExtrudeGeometry(shapes, {depth, bevelEnabled: true, bevelSize: 2, bevelThickness: 2, bevelSegments: 3}), [depth]);
  // angles are the sum of each frame's speed: the core runs fast until the hint, then eases; the other picks up
  const shift = (k: number) => cl01((k - S.at('slow')) / 45);
  let a1 = 0, a2 = 0;
  for (let k = 0; k < S.f; k++) { const u = shift(k) * shift(k) * (3 - 2 * shift(k)); a1 += mix(0.2, 0.07, u); a2 += S.f > S.at('special') ? mix(0.012, 0.11, u) : 0; }
  const other = S.ease('special', 24, 16);
  const cw = 920, ch = 820, cam: V3 = [0, 0, 11];
  const g1: V3 = [-1.9, 0.3, 0], g2: V3 = [2.1, 0.3, 0];
  const [l1x, l1y] = project([g1[0], g1[1] - 2, 0], cam, [0, 0, 0], 40, cw, ch), [l2x, l2y] = project([g2[0], g2[1] - 2, 0], cam, [0, 0, 0], 40, cw, ch);
  return <>
    <Studio lx={70} ly={30} dim={0.1} />
    <RustCard code={code.MIN_LOCK.split('\n').slice(0, 5).join('\n')} x={90} y={150} s={30} at={0} hl={[{line: 2, at: 'spinloop', color: C.blue}]} />
    <RustCard code={tabs(code.ASM_ARM_LOOP)} x={90} y={470} s={26} at="isb" title="this laptop (ARM64)" hl={[{line: 1, at: 'isb', color: C.gold}]} />
    <RustCard code={tabs(code.ASM_X86_LOOP)} x={520} y={470} s={26} at="pause" title="x86-64" hl={[{line: 1, at: 'pause', color: C.gold}]} />
    <Stage3D p={cam} fov={40} w={cw} h={ch} style={{left: 960, top: 130}}>
      <group rotation={[-0.35 * solid, 0.45 * solid, 0]}>
        <mesh geometry={geo} scale={0.017} position={g1} rotation={[0, 0, -a1]} castShadow><meshStandardMaterial color={C.gold} metalness={0.3} roughness={0.4} /></mesh>
        {other > 0 ? <mesh geometry={geo} scale={0.017 * other} position={g2} rotation={[0, 0, a2 + Math.PI / 20]} castShadow><meshStandardMaterial color={C.teal} metalness={0.3} roughness={0.4} /></mesh> : null}
      </group>
    </Stage3D>
    <div style={{position: 'absolute', left: 960 + l1x - 150, top: 130 + l1y + 10, width: 300, textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.gold}}>this core</div>
    {other > 0 ? <div style={{position: 'absolute', left: 960 + l2x - 150, top: 130 + l2y + 10, width: 300, textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.teal, opacity: other}}>other work</div> : null}
    {S.on('waiting') ? <div style={{position: 'absolute', left: 1000, top: 150, fontFamily: HAND, fontSize: 34, fontWeight: 700, color: C.dim, opacity: S.lin('waiting', 12)}}>“I'm only waiting for something to change”</div> : null}
    {S.on('keeps') ? <div style={{position: 'absolute', left: 90, top: 860, width: 900, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, opacity: S.lin('keeps', 12)}}>
      no call to the operating system: the thread keeps running</div> : null}
    <Illus x={1700} y={940} at="special" />
  </>;
};

// ------------------------------------------------------------------ S0206 two meters
const LO = Math.log10(0.5), HI = Math.log10(1000);
const ang = (v: number) => (215 + 110 * (Math.log10(Math.max(0.5, v)) - LO) / (HI - LO)) * Math.PI / 180;
const Meter: React.FC<{cx: number; cy: number; v: number; name: string; c: string; read: string; ro: number}> = ({cx, cy, v, name, c, read, ro}) => {
  const R = 250, px = cx, py = cy + 120;
  const arc = (a: number, b: number, r: number) => `M${px + Math.cos(ang(a)) * r},${py + Math.sin(ang(a)) * r} A${r},${r} 0 0 1 ${px + Math.cos(ang(b)) * r},${py + Math.sin(ang(b)) * r}`;
  const n = ang(v);
  return <g>
    <rect x={cx - 300} y={cy - 210} width={600} height={400} rx={22} fill="#ece4cf" stroke={ST.metalD} strokeWidth={8} />
    <path d={arc(0.5, 200, R)} stroke="#2a2420" strokeWidth={4} fill="none" />
    <path d={arc(200, 1000, R)} stroke={ST.lamp} strokeWidth={16} fill="none" />
    {[1, 3, 10, 30, 100, 300, 1000].map(t => <g key={t}>
      <line x1={px + Math.cos(ang(t)) * (R - 18)} y1={py + Math.sin(ang(t)) * (R - 18)} x2={px + Math.cos(ang(t)) * (R + 6)} y2={py + Math.sin(ang(t)) * (R + 6)} stroke="#2a2420" strokeWidth={4} />
      <text x={px + Math.cos(ang(t)) * (R - 48)} y={py + Math.sin(ang(t)) * (R - 48) + 9} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#2a2420">{t}</text>
    </g>)}
    <text x={cx} y={cy + 20} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={24} fill="#5a5048">milliseconds</text>
    <line x1={px} y1={py} x2={px + Math.cos(n) * (R + 4)} y2={py + Math.sin(n) * (R + 4)} stroke="#1b1714" strokeWidth={6} strokeLinecap="round" />
    <circle cx={px} cy={py} r={16} fill="#1b1714" />
    <text x={cx} y={cy - 160} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={c === TH.A ? '#a4542c' : '#3a3530'}>{name}</text>
    <text x={cx} y={cy + 260} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={38} fill={c} opacity={ro}>{read}</text>
  </g>;
};
export const S0206: React.FC = () => {
  const S = useS();
  const lg = (a: number, b: number, p: number) => Math.pow(10, mix(Math.log10(a), Math.log10(b), p));
  const sp = (k: string, d = 0) => S.sp(k, d, {damping: 7, stiffness: 120});
  // spin needle: rest, then ~1.25 on 'ms', then hard into the red on 'fourt' and twitching between the run extremes on 'third'
  let vs = lg(0.5, 1.25, sp('ms'));
  if (S.on('fourt')) vs = lg(1.25, 586, sp('fourt'));
  const tw = S.f - S.at('third');
  if (tw >= 0 && tw < 66) vs = lg(321, 586, 0.5 + 0.5 * Math.cos(tw / 11 * Math.PI));
  else if (tw >= 66) vs = lg(321, 586, 0.5);
  let vm = lg(0.5, 4.8, sp('four'));
  if (S.on('fourt')) vm = 4.8;
  if (S.on('under')) vm = lg(4.8, 45, sp('under'));
  const four = S.on('fourt');
  const band = S.ease('third', 14, 66);
  const L = 520, R2 = 1400, CY = 400;
  const bandArc = (a: number, b: number, r: number) => { const px = L, py = CY + 120; return `M${px + Math.cos(ang(a)) * r},${py + Math.sin(ang(a)) * r} A${r},${r} 0 0 1 ${px + Math.cos(ang(b)) * r},${py + Math.sin(ang(b)) * r}`; };
  const cell = (t: string, c: string = C.text, o = 1) => <td style={{padding: '8px 24px', fontFamily: MONO, fontSize: 30, color: c, opacity: o, whiteSpace: 'nowrap'}}>{t}</td>;
  return <>
    <Studio lx={50} ly={10} />
    {S.on('one') ? <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text}}>
      {four ? <span style={{opacity: S.lin('fourt', 10)}}>4 threads, all fighting over it</span> : <span style={{opacity: S.lin('one', 10)}}>1 thread</span>}</div> : null}
    <Sv>
      <Meter cx={L} cy={CY} v={vs} name="spin lock" c={TH.A} read={four ? (band > 0 ? '321–586 ms' : '') : S.on('ms') ? '1.2–1.3 ms' : ''} ro={four ? band : S.lin('ms', 10)} />
      {band > 0 ? <path d={bandArc(321, 586, 225)} stroke={TH.A} strokeWidth={22} fill="none" opacity={0.75 * band} /> : null}
      <Meter cx={R2} cy={CY} v={vm} name="std Mutex" c={C.text} read={S.on('under') ? '42–47 ms' : S.on('four') && !four ? '4.3–5.3 ms' : ''} ro={S.on('under') ? S.lin('under', 10, 10) : S.lin('four', 10, 10)} />
    </Sv>
    {S.on('four') ? <div style={{position: 'absolute', left: 430, top: 760, color: C.text, fontFamily: FONT, opacity: S.lin('four', 12, 10)}}>
      <div style={{fontSize: 26, color: C.dim, marginBottom: 6}}>1,000,000 × lock, add one, unlock, per thread</div>
      <table style={{borderCollapse: 'collapse'}}><tbody>
        <tr><td />{cell('spin lock', TH.A)}{cell('std::sync::Mutex', C.teal)}</tr>
        <tr style={{borderTop: `2px solid ${C.line}`}}>{cell('1 thread', C.dim)}{cell('1.2–1.3 ms', C.gold)}{cell('4.3–5.3 ms')}</tr>
        <tr style={{borderTop: `2px solid ${C.line}`, opacity: S.lin('under', 12, 10)}}>{cell('4 threads', C.dim)}{cell('321–586 ms')}{cell('42–47 ms', C.gold)}</tr>
      </tbody></table></div> : null}
    <Note x={1330} y={900} w={560} at="four" d={20}>five runs, measured on one ARM64 laptop</Note>
    {S.on('other') ? <div style={{position: 'absolute', left: 1330, top: 950, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, opacity: S.lin('other', 12)}}>other hardware: measure again</div> : null}
  </>;
};

// ------------------------------------------------------------------ S0207 two columns, one queue (D01 LayoutMorph)
type BoxD = {id: string; t: string; th: 'A' | 'B'; k: 'acq' | 'rel' | 'use'; fail?: boolean};
const BOXES: BoxD[] = [
  {id: 'a1', t: 'swap locked from false to true', th: 'A', k: 'acq'}, {id: 'a2', t: 'access protected data', th: 'A', k: 'use'}, {id: 'a3', t: 'store false in locked', th: 'A', k: 'rel'},
  {id: 'b1', t: 'swap true to true', th: 'B', k: 'acq', fail: true}, {id: 'b2', t: 'swap true to true', th: 'B', k: 'acq', fail: true},
  {id: 'b3', t: 'swap false to true', th: 'B', k: 'acq'}, {id: 'b4', t: 'access protected data', th: 'B', k: 'use'}, {id: 'b5', t: 'store false in locked', th: 'B', k: 'rel'},
];
type XY = {x: number; y: number};
const layouts = () => {
  // two columns: one tree with a hidden root and one branch per thread
  const chain = (ids: string[]): any => ids.length ? {id: ids[0], c: [chain(ids.slice(1))].filter(Boolean)} : null;
  const two = d3.tree<any>().nodeSize([880, 100]).separation(() => 1)(d3.hierarchy({id: 'root', c: [chain(['a1', 'a2', 'a3']), chain(['b1', 'b2', 'b3', 'b4', 'b5'])]}, (d: any) => d.c));
  const L1: Record<string, XY> = {};
  two.descendants().forEach(n => { if (n.data.id !== 'root') L1[n.data.id] = {x: 960 + n.x, y: 130 + n.y * (n.data.id[0] === 'b' && +n.data.id[1] >= 3 ? 1.36 : 1.08)}; });
  // one queue, in the order the lock imposes
  const one = d3.tree<any>().nodeSize([200, 112])(d3.hierarchy(chain(['a1', 'a2', 'a3', 'b3', 'b4', 'b5']), (d: any) => d.c));
  const L2: Record<string, XY> = {};
  one.descendants().forEach(n => { L2[n.data.id] = {x: 960 + n.x, y: 200 + n.y}; });
  L2.b1 = {x: 1640, y: 420}; L2.b2 = {x: 1640, y: 530};
  return {L1, L2};
};
export const S0207: React.FC = () => {
  const S = useS();
  const {L1, L2} = useMemo(layouts, []);
  const m = S.ease('see', 40);
  const pos = (id: string) => ({x: mix(L1[id].x, L2[id].x, m), y: mix(L1[id].y, L2[id].y, m)});
  const BW = 560, BH = 76;
  const hb = S.ease('hb', 22);
  const a3 = pos('a3'), b3 = pos('b3');
  // the arrow: A's release, right side, to B's successful acquire, left side; in the queue, a straight drop between them
  const x1 = mix(a3.x + BW / 2, a3.x, m), y1 = mix(a3.y, a3.y + BH / 2, m), x2 = mix(b3.x - BW / 2, b3.x, m), y2 = mix(b3.y, b3.y - BH / 2, m);
  const show = (i: number) => S.lin('orderings', 10, i * 5);
  return <>
    <Studio lx={50} ly={10} dim={0.15} />
    <Sv>
      <defs><marker id="hb0207" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5} markerHeight={5} orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill={C.text} /></marker></defs>
      {m < 0.5 ? [['A', TH.A, L1.a1.x], ['B', TH.B, L1.b1.x]].map(([t, c, x]) => <Tx key={t as string} x={x as number} y={170} s={34} c={c as string} w={800} o={(1 - 2 * m) * S.lin('orderings', 10)}>thread {t}</Tx>) : null}
      {m > 0 ? <Tx x={960} y={122} s={30} c={C.dim} w={700} o={m}>one queue, in the order the lock imposes</Tx> : null}
      {hb > 0 ? <g opacity={hb}>
        <path d={`M${x1},${y1} L${mix(x1, x2, hb)},${mix(y1, y2, hb)}`} stroke={C.text} strokeWidth={5} fill="none" markerEnd="url(#hb0207)" />
        <Tx x={mix((x1 + x2) / 2, x1 + 30, m)} y={mix((y1 + y2) / 2 - 26, (y1 + y2) / 2 + 10, m)} s={28} c={C.text} w={800} a={m > 0.5 ? 'start' : 'middle'} i>happens before</Tx>
      </g> : null}
      {BOXES.map((b, i) => {
        const p = pos(b.id), o = show(i) * (b.fail ? 0.42 * (1 - S.lin('see', 30, 30)) : 1);
        if (o <= 0) return null;
        const edge = b.k === 'acq' ? ST.acq : b.k === 'rel' ? ST.rel : C.line;
        const tag = b.k === 'acq' ? 'acquire' : b.k === 'rel' ? 'release' : '';
        return <g key={b.id} opacity={o}>
          <rect x={p.x - BW / 2} y={p.y - BH / 2} width={BW} height={BH} rx={12} fill={C.panel} stroke={edge} strokeWidth={b.k === 'use' ? 3 : 5} strokeDasharray={b.fail ? '10 8' : undefined} />
          <rect x={p.x - BW / 2} y={p.y - BH / 2} width={12} height={BH} rx={5} fill={b.th === 'A' ? TH.A : TH.B} />
          <Tx x={p.x - BW / 2 + 32} y={p.y + 10} s={28} a="start" c={C.text} w={600}>{b.t}</Tx>
          {tag ? <Tx x={p.x + BW / 2 - 18} y={p.y + 10} s={24} a="end" c={edge} w={800}>{tag}</Tx> : null}
        </g>;
      })}
      {m > 0.6 ? <Tx x={1640} y={620} s={26} c={C.dim} w={600} o={cl01((m - 0.6) * 2.5) * (1 - S.lin('see', 30, 30))}>failed swaps: never held it</Tx> : null}
    </Sv>
    {S.on('classic') ? <div style={{position: 'absolute', left: 100, top: 920, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, opacity: S.lin('classic', 12)}}>
      you <span style={{color: ST.acq}}>acquire</span> a lock, and later you <span style={{color: ST.rel}}>release</span> it</div> : null}
  </>;
};
