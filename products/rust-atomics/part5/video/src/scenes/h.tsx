// S7: every version traded something
import React, {useMemo} from 'react';
import {C, FONT, MONO, rgba, useS, P, Park, Sv, mix, seg, ease, cl01, Wall, wallG, BW, BH, LampPost, PaperNote, TH, rnd} from '../world';
import {Illus} from '../series';
import {Stage3D, THREE, project, useFontsReady, drawTexture, V3} from '../lib3d';
import {Head} from './c';

// ------------------------------------------------------------------ S0701 · the covered walk (T03 flythrough, three.js)
const ARCH = [
  {code: 'Mutex<VecDeque<T>>', gain: 'flexible, simple', cost: 'a lock on every operation; grows forever'},
  {code: 'unsafe fn send', gain: 'fast', cost: 'easy to misuse'},
  {code: 'in_use.swap', gain: 'misuse ⇒ a panic', cost: 'checks at run time'},
  {code: 'send(self, …)', gain: 'misuse ⇒ a compile error', cost: 'an allocation'},
  {code: 'split(&mut self)', gain: 'no allocation', cost: 'lifetimes to deal with'},
  {code: 'PhantomData<*const ()>', gain: 'blocking: convenient', cost: "the receiver can't move"},
];
const GAP = 7;                       // arches every 7 units down the walk (-z)
const AZ = (i: number) => -GAP * i;
const STATION = (i: number): V3 => [i % 2 ? 0.25 : -0.25, 1.75, AZ(i) + 5.0];
const LOOK = (i: number): V3 => [0, 2.35, AZ(i)];
const Arch: React.FC<{i: number; tex: THREE.Texture | null}> = ({i, tex}) => {
  const z = AZ(i);
  const roses = useMemo(() => Array.from({length: 70}, (_, k) => {
    const side = rnd(`r${i}s${k}`) < 0.5 ? -1 : 1, u = rnd(`r${i}u${k}`);
    // along a post (u < 0.55) or round the arc
    if (u < 0.55) return {p: [side * (1.9 + (rnd(`r${i}x${k}`) - 0.5) * 0.3), u / 0.55 * 3.1, z + (rnd(`r${i}z${k}`) - 0.5) * 0.5] as V3, k};
    const a = ((u - 0.55) / 0.45) * Math.PI;
    return {p: [Math.cos(a) * 1.9, 3.1 + Math.sin(a) * 1.9, z + (rnd(`r${i}z${k}`) - 0.5) * 0.5] as V3, k};
  }), [i]);
  return <group>
    {[-1, 1].map(s => <mesh key={s} position={[s * 1.9, 1.55, z]}><boxGeometry args={[0.2, 3.1, 0.2]} /><meshStandardMaterial color="#5a4330" roughness={0.9} /></mesh>)}
    <mesh position={[0, 3.1, z]}><torusGeometry args={[1.9, 0.1, 8, 40, Math.PI]} /><meshStandardMaterial color="#5a4330" roughness={0.9} /></mesh>
    <mesh position={[0, 3.1, z]}><boxGeometry args={[3.9, 0.14, 0.16]} /><meshStandardMaterial color="#4a3726" roughness={0.9} /></mesh>
    {/* the plaque, hanging under the crossbar */}
    <mesh position={[0, 2.55, z + 0.06]}><boxGeometry args={[3.0, 0.82, 0.06]} /><meshStandardMaterial color="#3a2c1f" /></mesh>
    {tex ? <mesh position={[0, 2.55, z + 0.1]}><planeGeometry args={[2.9, 0.72]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh> : null}
    {roses.map(({p, k}) => <mesh key={k} position={p}><sphereGeometry args={[k % 3 ? 0.13 : 0.09, 8, 6]} /><meshStandardMaterial color={k % 3 === 0 ? '#c8455a' : k % 3 === 1 ? '#2f4a2a' : '#3c5c33'} roughness={0.7} /></mesh>)}
  </group>;
};
export const S0701: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const texs = useMemo(() => (ready ? ARCH.map(a => drawTexture(1024, 256, (g) => {
    g.fillStyle = '#efe4cc'; g.fillRect(0, 0, 1024, 256);
    g.strokeStyle = '#8f6a24'; g.lineWidth = 10; g.strokeRect(10, 10, 1004, 236);
    g.fillStyle = '#2a2016'; g.textAlign = 'center'; g.textBaseline = 'middle';
    let size = 92; g.font = `700 ${size}px ${MONO}`;
    while (g.measureText(a.code).width > 940) { size -= 4; g.font = `700 ${size}px ${MONO}`; }
    g.fillText(a.code, 512, 132);
  })) : null), [ready]);
  const cues = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6'].map(k => S.at(k));
  const curve = useMemo(() => new THREE.CatmullRomCurve3([[0, 2.2, 13] as V3, ...ARCH.map((_, i) => STATION(i))].map(q => new THREE.Vector3(...q))), []);
  const lookC = useMemo(() => new THREE.CatmullRomCurve3([[0, 2.2, 6] as V3, ...ARCH.map((_, i) => LOOK(i))].map(q => new THREE.Vector3(...q))), []);
  // u counts stations: 0 = the entrance, i + 1 = in front of arch i; the camera flies in the last 40 frames before each cue
  let u = 0;
  cues.forEach((c, i) => { u += ease(seg(S.f, c - 40, c + 4)); void i; });
  const t = u / ARCH.length;
  const pos = curve.getPoint(t), lk = lookC.getPoint(t);
  // on "paid", rise above the walk and look back down all six arches
  const up = ease(seg(S.f, S.at('paid', -6), S.at('paid', 50)));
  const cam: V3 = [mix(pos.x, 0, up), mix(pos.y, 9, up), mix(pos.z, 8, up)];
  const look: V3 = [mix(lk.x, 0, up), mix(lk.y, 0, up), mix(lk.z, -15, up)];
  const fov = 50;
  const fogFar = mix(17, 70, up);
  // which station the camera is resting at, and how fully
  const at = Math.round(u) - 1, rest = at >= 0 ? 1 - Math.min(1, Math.abs(u - (at + 1)) * 4) : 0;
  const tag = at >= 0 ? project([0, 1.75, AZ(at)], cam, look, fov) : [0, 0];
  return <>
    <div style={{position: 'absolute', inset: 0, background: '#141821'}} />
    {texs ? <Stage3D p={cam} look={look} fov={fov} shadows={false} lights={false}>
      <color attach="background" args={['#1b2030']} />
      <fog attach="fog" args={['#1b2030', 4, fogFar]} />
      <hemisphereLight args={['#c9d4ff', '#2a2a20', 0.8]} />
      <directionalLight position={[4, 10, 6]} intensity={1.6} color="#ffd9a8" />
      <pointLight position={[0, 4.4, 4]} intensity={30} distance={14} color="#ffd98a" />
      {/* the gravel path and the lawn beside it */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -16]}><planeGeometry args={[60, 80]} /><meshStandardMaterial color="#26341f" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -16]}><planeGeometry args={[3.2, 80]} /><meshStandardMaterial color="#8a7d68" roughness={1} /></mesh>
      {/* side rails joining the arches, overgrown */}
      {[-1, 1].map(s => <mesh key={s} position={[s * 1.9, 3.15, -GAP * 2.5]}><boxGeometry args={[0.1, 0.1, GAP * 5 + 0.4]} /><meshStandardMaterial color="#4a3726" /></mesh>)}
      {ARCH.map((_, i) => <Arch key={i} i={i} tex={texs[i]} />)}
    </Stage3D> : null}
    {/* the trade, beneath the plaque the camera is resting at */}
    {at >= 0 && rest > 0 && up < 0.3 ? <div style={{position: 'absolute', left: tag[0] - 470, top: tag[1] - 20, width: 940, textAlign: 'center', opacity: rest * (1 - up / 0.3), color: C.text}}>
      <div style={{display: 'inline-block', background: 'rgba(14,16,22,0.78)', borderRadius: 14, padding: '14px 26px'}}>
        <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.gold}}>+ {ARCH[at].gain}</div>
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.slate, marginTop: 6}}>− {ARCH[at].cost}</div>
      </div>
    </div> : null}
    {/* from above: every arch with its trade */}
    {up > 0 ? <div style={{position: 'absolute', left: 90, top: 640, width: 1740, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, opacity: seg(S.f, S.at('paid', 30), S.at('paid', 50)), color: C.text}}>
      {ARCH.map((a, i) => <div key={i} style={{background: 'rgba(14,16,22,0.82)', borderRadius: 14, padding: '10px 18px'}}>
        <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>{a.code}</div>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.gold}}>+ {a.gain}</div>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.slate}}>− {a.cost}</div>
      </div>)}
    </div> : null}
    <Head x={90} y={140} at="paid" d={20} s={40}>each step paid for what it gained</Head>
    <Illus x={1660} y={972} t="illustration" />
  </>;
};

// ------------------------------------------------------------------ S0702 · four drops along the wall (callback to S0-2)
const WX = 40, WROWS = 5, GROUND = 930, WTOP = GROUND - WROWS * BH;
const LESSON = [
  {t: ['panic, not', 'undefined behaviour'], c: 4, cue: 'l1'},
  {t: ['take by value:', 'only once'], c: 7, cue: 'l2'},
  {t: ['split an', 'exclusive borrow'], c: 10, cue: 'l3'},
  {t: ['not Send:', 'stays on its thread'], c: 13, cue: 'l4', mono: true},
];
const LR = 1;                                   // the lessons' bricks are all in row 1 (offset half a brick)
const brickX = (c: number) => WX + BW / 2 + c * BW;
const BY = WTOP + LR * BH;
export const S0702: React.FC = () => {
  const S = useS();
  const g = wallG(WX, WTOP, 16, WROWS, 1, 2);
  // the first drop: pin pulled, then the brick slides flush
  const pull = S.ease(0, 20, 14);
  const flush = S.ease(0, 22, 40);
  // the view pulls back from the first drop to the whole wall
  const back = ease(seg(S.f, S.at('point', -30), S.at('point', 36)));
  const sc = mix(1.6, 1, back);
  const fx = g.hx + g.hw / 2, fy = g.hy + g.hh / 2;
  const tx = mix(900 - (fx + 100) * sc, 0, back), ty = mix(560 - 600 * sc, 0, back);
  const loose = (k: number) => ease(seg(S.f, S.at('travel', 4 + k * 5), S.at('travel', 16 + k * 5)));
  return <>
    <Park ground={GROUND} dusk={1.45} />
    <Sv>
      <g transform={`translate(${tx},${ty}) scale(${sc})`}>
        {/* the first drop's lamp, and one lamp behind each lesson's brick */}
        <LampPost x={WX + 3 * BW + 40} y={GROUND} h={GROUND - 420} lit={mix(1, 0.3, pull)} pin={1 - pull} pinHover={1 - pull} pinY={GROUND - 520} id="h2lp0" />
        {LESSON.map((l, k) => { const p = S.ease(l.cue, 14, 16); return <LampPost key={k} x={brickX(l.c) + 150} y={GROUND} h={GROUND - 380} lit={mix(0.25, 1, p)} pin={p} pinHover={S.lin(l.cue, 8, 6)} pinY={GROUND - 470} id={`h2lp${k + 1}`} />; })}
        <Wall x={WX} y={WTOP} cols={16} rows={WROWS} lc={1} lr={2} out={1 - flush} id="h2w" inside={<PaperNote x={fx} y={fy} w={g.hw * 0.9} h={g.hh * 0.62} />} />
        {/* the lessons' loose bricks: each juts out on "travel"; its note slides in, the brick goes back */}
        {LESSON.map((l, k) => {
          const lo = loose(k), n = S.ease(l.cue, 22), home = S.ease(l.cue, 12, 20);
          const jut = lo * (1 - home);
          const x = brickX(l.c), nY = mix(BY - 440, BY - 96, n);
          return <g key={k}>
            {lo > 0 ? <rect x={x + 3} y={BY + 3} width={BW - 6} height={BH - 6} rx={3} fill="#1a1210" /> : null}
            {n > 0 ? <g>
              <rect x={x + BW / 2 - 155} y={nY} width={310} height={120} rx={6} fill={P.paper} stroke={P.paperLo} strokeWidth={2} />
              <path d={`M${x + BW / 2 - 155},${nY + 12} H${x + BW / 2 + 155}`} stroke={P.paperLo} strokeWidth={2} strokeDasharray="6 5" />
              <text x={x + BW / 2} y={nY + 50} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={27} fill="#2a2016">{l.mono ? <>not <tspan fontFamily={MONO}>Send</tspan>:</> : l.t[0]}</text>
              <text x={x + BW / 2} y={nY + 84} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={27} fill="#2a2016">{l.t[1]}</text>
            </g> : null}
            {lo > 0 ? <rect x={x + 3 + jut * 10} y={BY + 3 + jut * 8} width={BW - 6} height={BH - 6} rx={3} fill={P.brickHi} stroke={rgba('#000000', 0.3)} strokeWidth={2} /> : null}
          </g>;
        })}
      </g>
    </Sv>
    <Head x={90} y={140} at="point" d={-10} s={40}>no best channel: only the best one for a use</Head>
    <Head x={90} y={210} at="travel" s={34} c={C.gold}>the tools travel well</Head>
    <Illus x={1660} y={972} t="illustration" />
  </>;
};
