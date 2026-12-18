// Finding the structure (S0401 to S0406).
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import * as d3 from 'd3';
import rough from 'roughjs';
import {Edges} from '@react-three/drei';
import {C, FONT, H, HAND, MONO, Svg, rgba, rnd, useS, In, T, Ring, Chip} from '../kit';
import {Illus} from '../fx';
import {V, n, OP} from '../values';
import {Stage3D, THREE, drawTexture, project, useFontsReady, V3} from '../lib3d';
import {Card, Code, Pane, Planned, PlannedSvg, clamp01, ez, js, lerp, li, orderRows, since, smooth} from '../motifs';

// ================================================================ S0401 Every value gets a row
const COLS: {p: string; k: number}[] = [
  {p: '$.id', k: 300}, {p: '$.placed', k: 300}, {p: '$.status', k: 300}, {p: '$.email', k: 300},
  {p: '$.items[*].sku', k: 900}, {p: '$.items[*].quantity', k: 900}, {p: '$.coupon', k: 74}, {p: '$.discount', k: 74},
];
const NPT = COLS.reduce((a, c) => a + c.k, 0);
const colX = (c: number) => (c - (COLS.length - 1) / 2) * 1.45;
const PTS = (() => {
  const out: {a: V3; b: V3; c: V3; d: number}[] = [];
  COLS.forEach((col, ci) => { for (let j = 0; j < col.k; j++) {
    const i = out.length, layer = Math.floor(j / 25), cell = j % 25;
    out.push({
      a: [(rnd('a' + i) - 0.5) * 7, 0.05 + rnd('ay' + i) * 0.5, (rnd('az' + i) - 0.5) * 2.4],
      b: [(rnd('b' + i) - 0.5) * 9, 1.2 + rnd('by' + i) * 3.4, (rnd('bz' + i) - 0.5) * 4],
      c: [colX(ci) + ((cell % 5) - 2) * 0.1, 0.06 + layer * 0.085, (Math.floor(cell / 5) - 2) * 0.1],
      d: rnd('d' + i) * 14,
    });
  } });
  return out;
})();
const Cloud: React.FC<{f: number; t1: number; t2: number}> = ({f, t1, t2}) => {
  const ref = useRef<THREE.BufferGeometry>(null);
  const pos = useMemo(() => new Float32Array(NPT * 3), []);
  const col = useMemo(() => { const a = new Float32Array(NPT * 3), c = new THREE.Color(); for (let i = 0; i < NPT; i++) { c.set(rnd('c' + i) < 0.7 ? C.blueInk : C.paper); a.set([c.r, c.g, c.b], i * 3); } return a; }, []);
  useLayoutEffect(() => {
    PTS.forEach((s, i) => {
      const u = smooth(clamp01((f - t1 - s.d) / 30)), v = smooth(clamp01((f - t2 - s.d) / 34));
      for (let k = 0; k < 3; k++) pos[i * 3 + k] = lerp(lerp(s.a[k], s.b[k], u), s.c[k], v);
    });
    ref.current!.attributes.position.needsUpdate = true;
  }, [f]);
  return <points frustumCulled={false}><bufferGeometry ref={ref}><bufferAttribute attach="attributes-position" args={[pos, 3]} /><bufferAttribute attach="attributes-color" args={[col, 3]} /></bufferGeometry><pointsMaterial size={0.07} vertexColors /></points>;
};
const PATHS = ['$', '$.id', '$.placed', '$.status', '$.email', '$.items', '$.items[*]', '$.items[*].sku', '$.items[*].quantity', '$.coupon', '$.discount'];
export const S0401: React.FC = () => {
  const S = useS();
  const P: V3 = [0, 3.8, 9.6], L: V3 = [0, 1.4, 0], WW = 1220, HH = 720;
  const glass = ez(S, 'row', 20);
  const walk = S.on('walk') ? Math.min(PATHS.length - 1, Math.floor(since(S, 'walk') / 6)) : -1;
  const hi = S.on('walk') ? walk : S.on('path') ? 7 : -1;
  return <>
    <H>Every value gets a row</H>
    <Stage3D p={P} look={L} w={WW} h={HH} style={{left: 40, top: 250}} shadows={false}>
      <Cloud f={S.f} t1={S.at('apart')} t2={S.at('row')} />
      {COLS.map((c, i) => <mesh key={i} position={[colX(i), 1.6, 0]}>
        <boxGeometry args={[0.66, 3.2, 0.66]} />
        <meshStandardMaterial color={C.film} transparent opacity={0.1 * glass} />
        <Edges color={i === 4 && S.on('path') ? C.gold : C.film} transparent opacity={glass} />
      </mesh>)}
    </Stage3D>
    {COLS.map((c, i) => { const [x, y] = project([colX(i), -0.15, 0.4], P, L, 40, WW, HH); return <div key={i} style={{position: 'absolute', left: 40 + x, top: 250 + y, transform: 'rotate(-38deg)', transformOrigin: '100% 0', translate: '-100% 0', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: i === 4 && S.on('path') ? C.gold : C.film, opacity: glass, whiteSpace: 'nowrap'}}>{c.p}</div>; })}
    <Pane at="row" x={1320} y={260} w={520} s={28}>one table per place · one row per value</Pane>
    <In at="path" x={1320} y={350} from="fade"><div style={{background: 'rgba(16,12,10,0.78)', borderRadius: 12, padding: '12px 20px', width: 520, boxSizing: 'border-box'}}>
      {PATHS.map((p, i) => <div key={p} style={{fontFamily: MONO, fontSize: 26, lineHeight: 1.4, color: i === hi ? C.gold : i <= walk ? C.text : C.dim, paddingLeft: 30 + (p.split(/\.|\[/).length - 1) * 10, position: 'relative'}}>
        {i === hi ? <span style={{position: 'absolute', left: 0}}>▶</span> : null}{p}</div>)}
    </div></In>
    <Pane at="many" x={1320} y={930} w={520} s={28}>100,000 different keys → <b style={{color: C.film}}>one</b> table</Pane>
    <Illus x={60} y={960} t="column heights: illustration" />
  </>;
};

// ================================================================ S0402 Pause: record or map?
const SL = V.scores_lines as {day: number; scores: Record<string, number>}[];
const HANDS = [{c: C.blueInk, r: -2}, {c: '#3d2b6b', r: 1.5}, {c: '#174d3a', r: -1}];
const KeyTable: React.FC<{x: number; y: number; d: {day: number; scores: Record<string, number>}; i: number; p: number}> = ({x, y, d, i, p}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 470, opacity: p, transform: `translateY(${(1 - p) * 30}px) rotate(${HANDS[i].r}deg)`, background: C.paper, color: C.ink, borderRadius: 10, padding: '16px 24px', boxSizing: 'border-box', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', fontFamily: FONT}}>
    <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, color: rgba(C.ink, 0.7), borderBottom: `2px solid ${rgba(C.ink, 0.3)}`, paddingBottom: 6}}>DAY {d.day} · SCORES</div>
    {Object.entries(d.scores).map(([k, v]) => <div key={k} style={{display: 'flex', borderBottom: `1.5px solid ${rgba(C.ink, 0.15)}`, padding: '2px 0'}}>
      <div style={{width: 220, fontFamily: HAND, fontSize: 32, color: HANDS[i].c}}>{k}</div>
      <div style={{fontFamily: HAND, fontSize: 32, color: C.blueInk}}>{v}</div>
    </div>)}
  </div>
);
export const S0402: React.FC = () => {
  const S = useS();
  return <>
    <H>Your turn: record or map?</H>
    <Code at="t0" d={6} x={100} y={250} w={1300} s={26} text={js(SL[0])} />
    <Chip color={C.gold} size={28} style={{position: 'absolute', left: 1440, top: 262, opacity: li(S, 'days', 10)}}>200 documents like this</Chip>
    {SL.map((d, i) => <KeyTable key={i} x={100 + i * 520} y={i === 1 ? 340 : 360} d={d} i={i} p={ez(S, 'days', 18, 6 + i * 8)} />)}
    <Pane at="rec" x={100} y={830} w={820} s={30}><b style={{color: C.film}}>record</b>: the keys are field names, fixed in advance</Pane>
    <Pane at="map" x={100} y={910} w={820} s={30}><b style={{color: C.gold}}>map</b>: the keys are data</Pane>
    <Pane at="q" x={1000} y={910} w={620} s={30}>is <span style={{fontFamily: MONO, color: C.film}}>scores</span> a record or a map?</Pane>
    <Ring x={1720} y={720} />
  </>;
};

// ================================================================ S0403 Answer: a map
const KEYS = SL.flatMap(d => Object.keys(d.scores));
const SC = V.scores_schema.properties.scores;
const recordTex = () => drawTexture(1024, 900, (g) => {
  g.fillStyle = '#efe8d8'; g.fillRect(0, 0, 1024, 900);
  g.fillStyle = '#1f2a44'; g.font = `800 44px ${FONT}`; g.fillText('AS A RECORD', 50, 80);
  g.font = `700 34px ${MONO}`;
  for (let r = 0; r < 9; r++) for (let c = 0; c < 3; c++) {
    const i = r * 3 + c, x = 50 + c * 320, y = 130 + r * 78;
    g.strokeStyle = '#1f2a44'; g.lineWidth = 3; g.strokeRect(x, y, 290, 60);
    g.fillStyle = '#1f2a44'; if (i < KEYS.length) g.fillText(KEYS[i], x + 16, y + 42);
  }
  g.font = `800 40px ${FONT}`; g.fillText(`… ${V.scores_keys} field names`, 50, 870);
});
const mapTex = () => drawTexture(1024, 900, (g) => {
  g.fillStyle = '#efe8d8'; g.fillRect(0, 0, 1024, 900);
  g.fillStyle = '#1f2a44'; g.font = `800 44px ${FONT}`; g.fillText('AS A MAP', 50, 80);
  g.strokeStyle = '#1f2a44'; g.lineWidth = 5; g.strokeRect(50, 300, 924, 240);
  g.font = `800 56px ${FONT}`; g.fillText('any key  →', 90, 400);
  // a ruler from 0 to 50
  g.fillStyle = '#e0a33a'; g.fillRect(420, 360, 520, 60); g.fillStyle = '#1f2a44';
  for (let k = 0; k <= 50; k += 5) { const x = 430 + k * 10; g.fillRect(x, 360, 3, k % 10 ? 22 : 36); }
  g.font = `700 36px ${MONO}`; g.fillText('0', 422, 470); g.fillText('50', 905, 470);
});
export const S0403: React.FC = () => {
  const S = useS();
  const fonts = useFontsReady();
  const texR = useMemo(recordTex, [fonts]), texM = useMemo(mapTex, [fonts]); // ThreeCanvas redraws only on a new frame: mount it once the fonts are in
  const a = lerp(0.15, 0.72, ez(S, 'asmap', 50)), cam: V3 = [Math.sin(a) * 15, 5, Math.cos(a) * 15];
  const dimA = 1 - 0.75 * ez(S, 'asmap', 30, 10), spin = S.f * 0.01;
  return <>
    <H>Answer: a map</H>
    {fonts ? <Stage3D p={cam} look={[-0.8, 0.2, -0.8]} lights={false} w={1200} h={800} style={{left: 20, top: 230}}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[0, 0, 12]} intensity={2.4 * dimA} color="#a9ccff" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} />
      <directionalLight position={[12, 0, 0]} intensity={S.on('asmap') ? 2.6 : 1.2} color="#ffd9a0" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} />
      <mesh position={[0, 0, -4]} receiveShadow><planeGeometry args={[8, 7]} /><meshStandardMaterial map={texR} roughness={1} /></mesh>
      <mesh position={[-4, 0, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow><planeGeometry args={[8, 7]} /><meshStandardMaterial map={texM} roughness={1} /></mesh>
      <mesh rotation={[spin, spin * 1.3, 0]} castShadow><icosahedronGeometry args={[1.2, 0]} /><meshStandardMaterial color={C.film} flatShading /></mesh>
    </Stage3D> : null}
    <Pane at="ids" x={1240} y={250} w={600} s={28}>the keys are user ids; almost every day brings new ones</Pane>
    <Pane at="asrec" x={1240} y={350} w={600} s={28}>as a record: <b style={{color: C.red}}>nearly {Math.round(V.scores_keys / 100) * 100 >= 1000 ? 'a thousand' : n(V.scores_keys)}</b> field names</Pane>
    <Code at="asmap" x={1240} y={450} w={600} s={26} hl={S.on('count') ? [5, 6] : [2, 3, 4]} text={`"scores": {
  "type": "${SC.type}",
  "additionalProperties":
    {"type": "${SC.additionalProperties.type}",
     "minimum": ${SC.additionalProperties.minimum}, "maximum": ${SC.additionalProperties.maximum}},
  "minProperties": ${SC.minProperties},
  "maxProperties": ${SC.maxProperties}}`} />
    <Planned at="pat" x={1240} y={860} w={600} h={110} label={<span>key pattern: <span style={{fontFamily: MONO}}>u</span> + 5 digits</span>} />
  </>;
};

// ================================================================ S0404 Clicks and purchases
const EV = V.events, NCLICK = EV.clicks, NEV = EV.n;
const ANY = V.events_schema.anyOf as any[];
const GX = [430, 990], GY = 600;
export const S0404: React.FC = () => {
  const S = useS();
  const tg = S.at('group') - S.at('ev'), end = Math.max(60, S.at('planned') - S.at('ev') + 40);
  const B = useMemo(() => {
    const N = d3.range(NEV).map((i) => ({g: i < NCLICK ? 0 : 1, x: 710 + (rnd('ex' + i) - 0.5) * 700, y: GY + (rnd('ey' + i) - 0.5) * 420})) as any[];
    const fx = d3.forceX<any>(710).strength(0.03), fy = d3.forceY<any>(GY).strength(0.05);
    const sim = d3.forceSimulation(N).force('x', fx).force('y', fy).force('c', d3.forceCollide<any>(13)).alphaDecay(0).velocityDecay(0.4).stop();
    const out: [number, number][][] = [];
    for (let k = 0; k < end; k++) {
      if (k === tg) fx.x((d: any) => GX[d.g]).strength(0.08);
      // mill about before grouping
      if (k < tg) N.forEach((d: any, i: number) => { d.vx += Math.sin(k * 0.07 + i) * 0.25; d.vy += Math.cos(k * 0.05 + i * 1.7) * 0.25; });
      sim.tick(); out.push(N.map((d: any) => [d.x, d.y]));
    }
    return {N, out};
  }, [tg, end]);
  const k = S.f - S.at('ev'), fr = k < 0 ? null : B.out[Math.min(B.out.length - 1, k)];
  const tint = ez(S, 'group', 30);
  const two = ez(S, 'two', 20);
  const hull = (g: number) => { if (!fr) return null; const pts = fr.filter((_, i) => B.N[i].g === g); const h = d3.polygonHull(pts as [number, number][]); return h ? 'M' + h.map(p => p.join(',')).join('L') + 'Z' : null; };
  return <>
    <H>Clicks and purchases</H>
    <Svg>
      {fr ? fr.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill={d3.interpolateRgb(C.dim, B.N[i].g ? C.gold : C.film)(tint)} opacity={0.95} />) : null}
      {S.on('two') ? [0, 1].map(g => { const d = hull(g); return d ? <path key={g} d={d} fill={rgba(C.film, 0.12 * two)} stroke={C.film} strokeWidth={5} strokeLinejoin="round" opacity={two} transform={`translate(${GX[g]},${GY}) scale(1.12) translate(${-GX[g]},${-GY})`} /> : null; }) : null}
      {S.on('any') ? <text x={(GX[0] + GX[1]) / 2} y={GY + 12} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={40} fill={C.text} opacity={li(S, 'any', 10)}>anyOf</text> : null}
      {S.on('one') ? <PlannedSvg x={(GX[0] + GX[1]) / 2 - 90} y={GY + 180} w={180} h={64} o={li(S, 'one', 10)} label={S.on('planned') ? 'planned' : ''} /> : null}
      {S.on('one') ? <text x={(GX[0] + GX[1]) / 2} y={GY + 222} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} fill={C.pencil} opacity={li(S, 'one', 10)}>oneOf</text> : null}
    </Svg>
    <In at="two" d={10} x={GX[0] - 160} y={GY + 250} from="up"><T s={26} w={700} c={C.film} mono>{js(ANY[1].required)}</T></In>
    <In at="two" d={10} x={GX[1] - 230} y={GY - 300} from="up"><T s={26} w={700} c={C.gold} mono>{js(ANY[0].required)}</T></In>
    <Pane at="ev" x={1320} y={260} w={520} s={28}>{NEV} events</Pane>
    <In at="clicks" x={1320} y={340} from="left"><div style={{display: 'flex', alignItems: 'center', gap: 14}}><svg width={30} height={30}><circle cx={15} cy={15} r={13} fill={C.film} /></svg><T s={28} w={600}>{NCLICK} clicks: <span style={{fontFamily: MONO}}>kind x y</span></T></div></In>
    <In at="buys" x={1320} y={396} from="left"><div style={{display: 'flex', alignItems: 'center', gap: 14}}><svg width={30} height={30}><circle cx={15} cy={15} r={13} fill={C.gold} /></svg><T s={28} w={600}>{NEV - NCLICK} purchases: <span style={{fontFamily: MONO}}>kind amount currency</span></T></div></In>
    <Code at="merge" x={1320} y={480} w={520} s={26} out="group" title="merged" text={`{"amount"?, "currency"?,
 "kind", "x"?, "y"?}`} />
    <Pane at="merge" d={14} out="group" x={1320} y={650} w={520} s={28}>every field optional: the point is lost</Pane>
    <Pane at="apart" x={1320} y={480} w={520} s={28}>keep the groups apart? decided on <b style={{color: C.film}}>bits</b></Pane>
    <Pane at="one" x={1320} y={580} w={520} s={28}><span style={{fontFamily: MONO, color: C.pencil}}>oneOf</span> would say no event fits both: that needs a proof the core can't make yet</Pane>
  </>;
};

// ================================================================ S0405 List or tuple?
const PL = V.places_line, AT = V.places_schema.properties.at;
const ELS = [{t: String(PL.at[0]), c: C.paper}, {t: String(PL.at[1]), c: C.paper}, {t: `"${PL.at[2]}"`, c: C.manila}];
const SEATS = ['latitude', 'longitude', 'system'];
const SEAT_X = [300, 640, 980], SEAT_Y = 720;
const Seat: React.FC<{x: number; y: number; name?: string; o?: number; dash?: boolean}> = ({x, y, name, o = 1, dash}) => (
  <g opacity={o}>
    <rect x={x - 120} y={y} width={240} height={26} rx={6} fill={dash ? 'none' : '#8a6a45'} stroke={dash ? C.pencil : '#5b4630'} strokeWidth={3} strokeDasharray={dash ? '12 8' : undefined} />
    <rect x={x - 110} y={y + 26} width={16} height={90} fill={dash ? 'none' : '#5b4630'} stroke={dash ? C.pencil : 'none'} strokeDasharray={dash ? '8 6' : undefined} />
    <rect x={x + 94} y={y + 26} width={16} height={90} fill={dash ? 'none' : '#5b4630'} stroke={dash ? C.pencil : 'none'} strokeDasharray={dash ? '8 6' : undefined} />
    {name ? <g><rect x={x - 100} y={y + 46} width={200} height={44} rx={5} fill={C.brass} /><text x={x} y={y + 78} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#2a2015">{name}</text></g> : null}
  </g>
);
export const S0405: React.FC = () => {
  const S = useS();
  const away = ez(S, 'tuple', 30);
  const benchX = -1400 * away;
  // on the bench the three sit in no order; on the seats each walks to its own
  const benchPos = [[640, 0], [300, 0], [980, 0]];
  const cue = ['lat', 'lon', 'sys'];
  return <>
    <H>List or tuple?</H>
    <Code at="t0" d={6} x={100} y={250} w={900} s={30} text={`"at": ${js(PL.at)}`} />
    <Svg>
      {/* the bench */}
      <g transform={`translate(${benchX},0)`} opacity={S.on('list') ? li(S, 'list', 10) : 0}>
        <rect x={160} y={SEAT_Y} width={960} height={28} rx={8} fill="#8a6a45" /><rect x={180} y={SEAT_Y + 28} width={18} height={90} fill="#5b4630" /><rect x={1082} y={SEAT_Y + 28} width={18} height={90} fill="#5b4630" />
        <text x={640} y={SEAT_Y + 170} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill={C.text}>list: every element alike, any seat</text>
      </g>
      {SEATS.map((nm, i) => <Seat key={nm} x={SEAT_X[i]} y={SEAT_Y} name={S.on(cue[i]) ? nm : undefined} o={ez(S, 'tuple', 16, 16 + i * 6)} />)}
      {S.on('nothing') ? <g><Seat x={1320} y={SEAT_Y} dash o={li(S, 'nothing', 10)} />
        <line x1={1190} x2={1450} y1={SEAT_Y - 20} y2={SEAT_Y + 130} stroke={C.red} strokeWidth={6} opacity={li(S, 'nothing', 10, 10)} />
        <text x={1320} y={SEAT_Y + 180} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.red} opacity={li(S, 'nothing', 10, 10)}>"items": false</text></g> : null}
      {/* the three elements */}
      {ELS.map((e, i) => {
        const onBench = [benchPos[i][0] + benchX, SEAT_Y - 52];
        const go = S.on(cue[i]) ? ez(S, cue[i], 24) : 0;
        const x = lerp(onBench[0], SEAT_X[i], go), y = lerp(onBench[1], SEAT_Y - 52, go) - Math.sin(go * Math.PI) * 60;
        if (!S.on('list')) return null;
        return <g key={i} transform={`translate(${x},${y})`} opacity={li(S, 'list', 10, 6 + i * 4)}>
          <rect x={-90} y={0} width={180} height={52} rx={10} fill={e.c} stroke="#b9ae97" strokeWidth={2} />
          <text x={0} y={36} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.ink}>{e.t}</text>
        </g>;
      })}
    </Svg>
    <Code at="wr" x={100} y={340} w={1720} s={26} text={`"at": {"prefixItems": [${js(AT.prefixItems[0])},
                       ${js(AT.prefixItems[1])},
                       ${js(AT.prefixItems[2])}],
       "items": ${AT.items}, "minItems": ${AT.minItems}, "maxItems": ${AT.maxItems}}`} />
  </>;
};

// ================================================================ S0406 Rules between fields
const gen = rough.generator();
type D = ReturnType<typeof gen.ellipse>;
/** A rough drawing that sketches itself on: t 0..1. */
const Rough: React.FC<{d: D; t?: number}> = ({d, t = 1}) => <>{gen.toPaths(d).map((p, i) =>
  <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} strokeLinecap="round" opacity={t > 0 ? 1 : 0} />)}</>;
export const S0406: React.FC = () => {
  const S = useS();
  const rows = orderRows(V.order_line), RH = 34 * 1.15 + 7.5, CX = 120, CY = 300;
  const rowY = (i: number) => CY + 18 + (i + 0.5) * RH;
  const ring = useMemo(() => gen.ellipse(CX + 330, (rowY(5) + rowY(6)) / 2, 700, 130, {stroke: C.red, strokeWidth: 5, roughness: 2.2, seed: 7}), []);
  const arrow = useMemo(() => gen.curve([[CX + 620, rowY(5)], [CX + 700, (rowY(5) + rowY(6)) / 2], [CX + 620, rowY(6)]], {stroke: C.red, strokeWidth: 5, roughness: 1.6, seed: 3}), []);
  const dial = useMemo(() => gen.arc(1330, 640, 340, 340, Math.PI, Math.PI * 2, false, {stroke: C.pencil, strokeWidth: 4, roughness: 1.4, seed: 11}), []);
  const RQ = V.orders_schema.required as string[];
  return <>
    <H>Rules between fields</H>
    <Card x={CX} y={CY} w={680} rows={rows} hand={34} />
    <Svg>
      {rows.map(([l], i) => RQ.includes(l) ? <text key={l} x={CX + 700} y={rowY(i) + 14} fontFamily={FONT} fontWeight={800} fontSize={40} fill={C.film} opacity={li(S, 'req', 8, i * 3)}>*</text> : null)}
      <Rough d={ring} t={ez(S, 'together', 30)} />
      <Rough d={arrow} t={ez(S, 'together', 20, 24)} />
      {/* the gauge with an empty dial */}
      <Rough d={dial} t={ez(S, 'enough', 30)} />
      {S.on('enough') ? <g opacity={li(S, 'enough', 12, 10)}>
        {[0, 1, 2, 3, 4, 5, 6].map(k => { const a = Math.PI + (k / 6) * Math.PI; return <line key={k} x1={1330 + Math.cos(a) * 150} y1={640 + Math.sin(a) * 150} x2={1330 + Math.cos(a) * 170} y2={640 + Math.sin(a) * 170} stroke={C.pencil} strokeWidth={4} />; })}
        <circle cx={1330} cy={640} r={12} fill={C.pencil} />
        <line x1={1330} y1={640} x2={1330 + Math.cos(-0.9) * 120} y2={640 + Math.sin(-0.9) * 120 - 60} stroke={C.pencil} strokeWidth={4} strokeDasharray="10 8" opacity={S.on('learned') ? li(S, 'learned', 10) : 0} />
        <text x={1330} y={700} textAnchor="middle" fontFamily={HAND} fontSize={40} fill={C.pencil}>how much is enough?</text>
      </g> : null}
    </Svg>
    <Pane at="req" x={120} y={680} w={680} s={28}><span style={{fontFamily: MONO, color: C.film}}>required</span>: fields every document has · built</Pane>
    <Code at="together" d={20} x={120} y={770} w={1130} s={26} text={`"dependentRequired": {"coupon": ["discount"], "discount": ["coupon"]}`} />
    <Pane at="chance" x={1140} y={280} w={680} s={28}>with little data, such a rule can hold <b style={{color: C.gold}}>by chance</b></Pane>
    <Pane at="learned" x={1290} y={760} w={540} s={28}>the limit is learned from real schemas</Pane>
    <Pane at="norule" x={120} y={880} w={1100} s={30}>no trained limit → <b style={{color: C.film}}>no rule written</b>: the careful answer</Pane>
  </>;
};
