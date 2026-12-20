// Three kinds of main (S0305); Meow, the three.js TubeGeometry streams (S0306); the missing file, the tubes called back (S0307).
import React, {useMemo} from 'react';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Nope} from '../lean';
import {Term, termG} from '../term';
import {Illus, Lab, useGapDim, Question} from '../motifs';
import {Ring} from '../kit';
import {ExitChip, NameCard, lerp, smooth} from '../world';
import {Stage, project, THREE, V3} from '../gallery';
import {EXIT3, EXIT3_OUT, ARGS_OUT, WRONG, WRONG_MSG, FELINE_MAIN, WORKS_OUT, TWO_OUT, PURR_OUT, NOPE_ERR, C_MAIN1, C_MAIN2, CAT_NOPE_ERR} from '../code';

// ------------------------------------------------------------------ S0305 Three kinds of main
// The three types are drawn as a table: column A the optional `List String →`, B `IO`, C the result.
const TS = 34, TCW = TS * 0.6;
const COLA = 80, COLB = COLA + 13 * TCW + 40, COLC = COLB + 2 * TCW + 22;
const ROWT = [262, 452, 642], ROWH = 182;
export const S0305: React.FC = () => {
  const S = useS();
  const rowOn = ['unit', 'u32', 'args'];
  const slots = S.on('three') ? S.ease('three', 16) : 0;
  const lay = S.on('lists') ? S.ease('lists', 26) : 0;
  const glow = S.on('lists') ? interpolate(S.f, [S.at('lists', 12), S.at('lists', 22), S.at('lists', 34), S.at('lists', 44)], [0, 1, 1, 0.45], CL) : 0;
  // row 3: the two words leave the command line and become a list
  const g3 = termG({x: 1080, y: ROWT[2] + 10, s: 22, lines: [{t: 'lean --run Args.lean one two', k: 'cmd'}, {t: ARGS_OUT[0]}]});
  const walk = S.on('gets') ? S.ease('gets', 26, 34) : 0;
  const merge = S.on('gets') ? S.ease('gets', 14, 60) : 0;
  const fourth = S.on('other') ? S.ease('other', 18) : 0;
  const stopJolt = S.on('other') ? Math.sin(Math.min(1, Math.max(0, (S.f - S.at('other', 18)) / 10)) * Math.PI) * 10 : 0;
  const type = (a: string | null, c: string, k: number) => (
    <div style={{position: 'absolute', left: 0, top: ROWT[k] + 24, fontFamily: MONO, fontSize: TS, fontWeight: 700, whiteSpace: 'pre'}}>
      {a ? <span style={{position: 'absolute', left: COLA, color: C.violet, textShadow: glow ? `0 0 ${14 * glow}px ${rgba(C.gold, glow)}` : undefined}}>{a}</span> : null}
      <span style={{position: 'absolute', left: COLB, color: C.blue, textShadow: glow ? `0 0 ${14 * glow}px ${rgba(C.gold, glow)}` : undefined}}>IO</span>
      <span style={{position: 'absolute', left: COLC, color: C.teal, textShadow: glow ? `0 0 ${14 * glow}px ${rgba(C.gold, glow)}` : undefined}}>{c}</span>
    </div>
  );
  // the pattern from the message, laid over the columns
  const pieces = [{t: '(List String →)?', x: COLA, c: C.violet}, {t: 'IO', x: COLB, c: C.blue}, {t: '(UInt32 | Unit | PUnit)', x: COLC, c: C.teal}];
  return (<>
    <H color={C.blue}>Three kinds of main</H>
    {/* three row slots */}
    {slots > 0 ? ROWT.map((t, k) => (
      <div key={k} style={{position: 'absolute', left: 60, top: t, width: 1800, height: ROWH - 10, borderRadius: 16, opacity: slots,
        background: S.on(rowOn[k]) ? rgba(C.panel, 0.55 * S.ease(rowOn[k], 12)) : 'transparent',
        border: `2px ${S.on(rowOn[k]) ? 'solid' : 'dashed'} ${rgba(C.slate, 0.45)}`}}>
        {!S.on(rowOn[k]) ? <div style={{position: 'absolute', left: 24, top: 52, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: rgba(C.slate, 0.7)}}>{k + 1}</div> : null}
      </div>)) : null}
    {/* row 1: IO Unit */}
    {S.on('unit') ? <div style={{opacity: S.ease('unit', 12)}}>{type(null, 'Unit', 0)}
      <Lab x={COLA} y={ROWT[0] + 100} s={24} c={C.dim} wt={600}>can't read its arguments</Lab></div> : null}
    {S.on('zero') ? <>
      <Lab x={1080} y={ROWT[0] + 58} s={28} c={C.dim} wt={600} o={S.ease('zero', 12)}>every run ends with</Lab>
      <ExitChip x={1390} y={ROWT[0] + 50} v={0} s={30} o={S.ease('zero', 10, 6)} style={{transform: `scale(${lerp(1.3, 1, S.ease('zero', 14, 6))})`}} />
    </> : null}
    {/* row 2: IO UInt32 */}
    {S.on('u32') ? <div style={{opacity: S.ease('u32', 12)}}>{type(null, 'UInt32', 1)}</div> : null}
    {S.on('c1') ? <div style={{opacity: S.ease('c1', 12)}}>
      <div style={{position: 'absolute', left: COLA, top: ROWT[1] + 100, fontFamily: MONO, fontSize: 24, fontWeight: 600, color: C.slate, whiteSpace: 'pre'}}>{C_MAIN1[0]}</div>
      <Illus x={COLA + C_MAIN1[0].length * 14.4 + 18} y={ROWT[1] + 100} t="sketch: C" />
    </div> : null}
    <LeanCard x={620} y={ROWT[1] + 6} w={430} s={22} title="Exit3.lean" lines={EXIT3} at="report" from="left" />
    <Term x={1080} y={ROWT[1] + 10} s={22} w={520} at="report" d={8} lines={[{t: 'lean --run Exit3.lean', k: 'cmd', type: 18}, {t: EXIT3_OUT[0], at: 'report', d: 34}]} />
    {S.on('report', 44) ? <ExitChip x={1640} y={ROWT[1] + 58} v={3} s={30} o={S.ease('report', 10, 44)} style={{transform: `scale(${lerp(1.3, 1, S.ease('report', 14, 44))})`}} /> : null}
    {/* row 3: List String → IO UInt32 */}
    {S.on('args') ? <div style={{opacity: S.ease('args', 12)}}>{type('List String →', 'UInt32', 2)}</div> : null}
    {S.on('c2') ? <div style={{opacity: S.ease('c2', 12)}}>
      <div style={{position: 'absolute', left: COLA, top: ROWT[2] + 100, fontFamily: MONO, fontSize: 24, fontWeight: 600, color: C.slate, whiteSpace: 'pre'}}>{C_MAIN2[0]}</div>
      <Illus x={COLA + C_MAIN2[0].length * 14.4 + 18} y={ROWT[2] + 100} t="sketch: C" />
    </div> : null}
    <Term x={1080} y={ROWT[2] + 10} s={22} w={520} at="gets" lines={[{t: 'lean --run Args.lean one two', k: 'cmd', type: 26}, {t: ARGS_OUT[0], at: 'gets', d: 76}]} />
    {S.on('gets', 76) ? <ExitChip x={1640} y={ROWT[2] + 58} v={0} s={30} o={S.ease('gets', 10, 80)} /> : null}
    {S.on('gets', 30) ? (() => {
      // "one" and "two" lift off the command line and walk left into `args`
      const y0 = g3.lineTop(0) - 4, tx = 640, ty = ROWT[2] + 30;
      const words = [{t: 'one', c: 23}, {t: 'two', c: 27}];
      return <>
        {merge < 1 ? words.map((w, i) => {
          const x0 = g3.colX(w.c) - 10, x1 = tx + 150 + i * 96;
          const x = lerp(x0, x1, walk), y = lerp(y0, ty, walk) - Math.sin(walk * Math.PI) * 60;
          return <NameCard key={i} x={x} y={y} t={w.t} s={24} o={1 - merge} />;
        }) : null}
        {merge > 0 ? <div style={{position: 'absolute', left: tx, top: ty - 2, opacity: merge, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
          <span style={{color: C.gold}}>args</span> = <span style={{color: C.gold, background: '#1d1a14', border: `2px solid ${rgba(C.gold, 0.7)}`, borderRadius: 10, padding: '2px 10px'}}>[one, two]</span>
        </div> : null}
      </>;
    })() : null}
    {/* the fourth row and the message */}
    {fourth > 0 ? <div style={{position: 'absolute', left: lerp(1900, 80, fourth) + stopJolt, top: 858, fontFamily: MONO, fontSize: 28, fontWeight: 700, whiteSpace: 'pre', color: C.text,
      background: '#111318', border: `2px solid ${rgba(C.red, 0.7)}`, borderRadius: 12, padding: '8px 18px'}}>
      <span style={{color: C.violet}}>def</span> main : <span style={{color: C.blue}}>IO</span> <span style={{color: C.red}}>Nat</span> := pure 3</div> : null}
    <Nope x={600} y={848} w={1260} s={22} msg={WRONG_MSG} at="other" d={22} from="left" />
    {lay > 0 ? pieces.map((p, i) => (
      <div key={i} style={{position: 'absolute', left: lerp(700 + i * 300, p.x, lay), top: lerp(890, 212, lay), opacity: Math.min(1, lay * 2), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: p.c, whiteSpace: 'pre',
        background: rgba(C.gold, 0.1 * lay), border: `2px solid ${rgba(C.gold, 0.6 * lay)}`, borderRadius: 8, padding: '0 8px', marginLeft: -10}}>{p.t}</div>)) : null}
  </>);
};

// ------------------------------------------------------------------ tubes, shared by S0306 and S0307
// Each input is a translucent tube along one wave of length L; inputs sit in slots end to end, then one output tube.
const RAD = 0.32;
const v3 = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);
type Seg = THREE.Vector3[];
const makeKit = (L: number, x0: number, gap: number, Y: number, AMP = 0.22) => {
  const WAVE: Seg = Array.from({length: 49}, (_, i) => { const u = i / 48; return v3(u * L, AMP * Math.sin(2 * Math.PI * u)); });
  const TAN0 = v3(1, AMP * 2 * Math.PI / L).normalize();
  const SLOTX = [0, 1, 2].map(k => x0 + k * (L + gap));
  const seg = (x: number, y = Y): Seg => WAVE.map(p => v3(p.x + x, p.y + y));
  const park = (x: number, y = Y) => ({p: WAVE[9].clone().add(v3(x, y)), t: WAVE[10].clone().sub(WAVE[8]).normalize()});
  return {L, WAVE, TAN0, SLOTX, seg, park, Y, end: SLOTX[2] + L};
};
/** A polyline through several segments, walked by distance. */
const chain = (segs: Seg[]) => {
  const pts: THREE.Vector3[] = []; const starts: number[] = [];
  segs.forEach(sg => { starts.push(Math.max(0, pts.length - 1)); sg.forEach((p, j) => { if (pts.length && j === 0 && pts[pts.length - 1].distanceTo(p) < 0.2) return; pts.push(p.clone()); }); });
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const at = (d: number) => {
    const dd = Math.max(0, Math.min(cum[cum.length - 1], d));
    let i = 1; while (i < cum.length - 1 && cum[i] < dd) i++;
    const u = (dd - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
    return {p: pts[i - 1].clone().lerp(pts[i], u), t: pts[i].clone().sub(pts[i - 1]).normalize()};
  };
  return {at, total: cum[cum.length - 1], startOf: (k: number) => cum[starts[k]]};
};
type Chain = ReturnType<typeof chain>;
/** A capsule leaving its tube (segment k of the chain) and riding to the end of the chain, p from 0 to 1. */
const ride = (ch: Chain, k: number, L: number, p: number) => ch.at(lerp(ch.startOf(k) + 0.18 * L, ch.total - 0.1, p));

const TubeMesh: React.FC<{pts: Seg; r?: number; color: string; o?: number; grow?: number; pos?: V3; core?: boolean; segs?: number}> = ({pts, r = RAD, color, o = 1, grow = 1, pos = [0, 0, 0], core = true, segs = 96}) => {
  const key = pts.map(p => `${p.x.toFixed(3)},${p.y.toFixed(3)}`).join(';') + r + segs;
  const geo = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), segs, r, 20, false), [key]);
  const geoC = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), segs, r * 0.16, 8, false), [key]);
  const n = Math.max(0, Math.floor(grow * segs));
  geo.setDrawRange(0, n * 20 * 6); geoC.setDrawRange(0, n * 8 * 6);
  if (o <= 0.001 || n === 0) return null;
  return (<group position={pos}>
    <mesh geometry={geo} renderOrder={2}>
      <meshPhysicalMaterial color={color} transparent opacity={0.32 * o} roughness={0.18} metalness={0} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
    {core ? <mesh geometry={geoC} renderOrder={1}><meshBasicMaterial color={color} transparent opacity={0.35 * o} toneMapped={false} /></mesh> : null}
  </group>);
};
const Collar: React.FC<{p: THREE.Vector3; t: THREE.Vector3; o?: number}> = ({p, t, o = 1}) => {
  const q = new THREE.Quaternion().setFromUnitVectors(v3(0, 0, 1), t);
  if (o <= 0.001) return null;
  return <mesh position={[p.x, p.y, p.z]} quaternion={q}><torusGeometry args={[RAD + 0.05, 0.06, 10, 36]} /><meshStandardMaterial color="#9aa3b5" metalness={0.5} roughness={0.35} transparent opacity={o} /></mesh>;
};
const Capsule: React.FC<{p: THREE.Vector3; t: THREE.Vector3; color: string; o?: number}> = ({p, t, color, o = 1}) => {
  const q = new THREE.Quaternion().setFromUnitVectors(v3(1, 0, 0), t).multiply(new THREE.Quaternion().setFromUnitVectors(v3(0, 1, 0), v3(1, 0, 0)));
  if (o <= 0.001) return null;
  return <mesh position={[p.x, p.y, p.z]} quaternion={q} renderOrder={3}><capsuleGeometry args={[0.16, 0.4, 6, 14]} /><meshBasicMaterial color={color} toneMapped={false} transparent opacity={o} /></mesh>;
};
const Lights: React.FC = () => (<><ambientLight intensity={0.7} /><directionalLight position={[3, 6, 8]} intensity={1.4} /><directionalLight position={[-6, -2, 5]} intensity={0.4} /></>);
const TUBEC = {stdin: '#e9c46a', t1: '#5fd3c2', t2: '#7aa2ff', out: '#c9d1e0', err: '#ff6f86'};
type Cap = {p: THREE.Vector3; t: THREE.Vector3; c: string; o: number};

// ------------------------------------------------------------------ S0306 Meow
const M6 = {CX: 60, CY: 470, CW: 1800, CH: 530, CAM: [0, 0.9, 12] as V3, LOOK: [0, 0, 0] as V3, FOV: 35};
const K6 = makeKit(3.4, -12.2, 0.12, -1.5);
const OUT6: Seg = new THREE.CatmullRomCurve3([v3(K6.end, K6.Y), v3(2.5, K6.Y), v3(5.0, K6.Y + 0.35), v3(6.6, K6.Y + 2.0), v3(7.2, K6.Y + 3.8)]).getSpacedPoints(80);
export const S0306: React.FC = () => {
  const S = useS();
  const {SLOTX, L, WAVE, TAN0, Y} = K6;
  const sc = (pt: V3) => { const [x, y] = project(pt, M6.CAM, M6.LOOK, M6.FOV, M6.CW, M6.CH); return [x + M6.CX, y + M6.CY]; };
  const outGrow = S.on('build') ? S.ease('build', 24, 6) : 0;
  const e = (k: string, d: number, dur: number) => (S.on(k, d) ? smooth(Math.min(1, (S.f - S.at(k, d)) / dur)) : 0);
  const stdinIn1 = e('pipe', 0, 14), stdinOut = e('two', 0, 12), stdinIn2 = e('dash', 10, 18);
  const filesIn = e('two', 4, 16), t1Slide = e('dash', 0, 16);
  const phase = S.on('dash') ? 3 : S.on('two') ? 2 : S.on('pipe') ? 1 : 0;
  // where each tube sits: x, y (lifted while it arrives or leaves), opacity
  const stdin = phase === 1 ? {x: SLOTX[2], y: Y + (1 - stdinIn1) * 2.2, o: stdinIn1}
    : phase === 2 ? {x: SLOTX[2], y: Y + stdinOut * 2.2, o: 1 - stdinOut}
    : phase === 3 ? {x: SLOTX[1], y: Y + (1 - stdinIn2) * 2.4, o: stdinIn2} : {x: 0, y: Y, o: 0};
  const t1 = {x: lerp(SLOTX[1], SLOTX[0], t1Slide), y: Y + (1 - filesIn) * 2.2, o: filesIn};
  const t2 = {x: SLOTX[2], y: Y + (1 - filesIn) * 2.2, o: filesIn};
  const trip = (k: string, d: number, dur: number) => (S.on(k, d) ? Math.min(1, (S.f - S.at(k, d)) / dur) : 0);
  const ch1 = useMemo(() => chain([K6.seg(SLOTX[2]), OUT6]), []);
  const ch2 = useMemo(() => chain([K6.seg(SLOTX[1]), K6.seg(SLOTX[2]), OUT6]), []);
  const ch3 = useMemo(() => chain([K6.seg(SLOTX[0]), K6.seg(SLOTX[1]), K6.seg(SLOTX[2]), OUT6]), []);
  const caps: Cap[] = [];
  const go = (p: number, ch: Chain, k: number, x: number, y: number, c: string, o: number) => {
    if (p === 0) caps.push({...K6.park(x, y), c, o}); else if (p < 1) { const r = ride(ch, k, L, smooth(p)); caps.push({p: r.p, t: r.t, c, o: 1}); }
  };
  if (phase === 1) go(trip('pipe', 24, 30), ch1, 0, stdin.x, stdin.y, TUBEC.stdin, stdin.o);
  if (phase === 2) { go(trip('two', 24, 28), ch2, 0, t1.x, t1.y, TUBEC.t1, t1.o); go(trip('two', 56, 24), ch2, 1, t2.x, t2.y, TUBEC.t2, t2.o); }
  if (phase === 3) {
    const refill = e('dash', 16, 12);
    go(trip('dash', 32, 28), ch3, 0, t1.x, t1.y, TUBEC.t1, refill);
    go(trip('dash', 64, 24), ch3, 1, stdin.x, stdin.y, TUBEC.stdin, stdin.o);
    go(trip('dash', 92, 24), ch3, 2, t2.x, t2.y, TUBEC.t2, refill);
  }
  const tubes = [
    {k: 'stdin', name: 'standard input', ...stdin, c: TUBEC.stdin},
    {k: 't1', name: 'test1.txt', ...t1, c: TUBEC.t1},
    {k: 't2', name: 'test2.txt', ...t2, c: TUBEC.t2},
  ].filter(t => t.o > 0.001);
  const tEnd = WAVE[48].clone().sub(WAVE[47]).normalize();
  const [ox, oy] = sc([1.6, Y - 0.62, 0]);
  return (<>
    <H color={C.green}>Meow</H>
    {S.on('build') ? <Stage x={M6.CX} y={M6.CY} w={M6.CW} h={M6.CH} p={M6.CAM} look={M6.LOOK} fov={M6.FOV} shadows={false}>
      <Lights />
      <TubeMesh pts={OUT6} color={TUBEC.out} grow={outGrow} r={0.36} />
      {tubes.map(t => <React.Fragment key={t.k}>
        <TubeMesh pts={WAVE} pos={[t.x, t.y, 0]} color={t.c} o={t.o} />
        <Collar p={v3(t.x, t.y)} t={TAN0} o={t.o} /><Collar p={v3(t.x + L, t.y)} t={tEnd} o={t.o} />
      </React.Fragment>)}
      {caps.map((c, i) => <Capsule key={i} p={c.p} t={c.t} color={c.c} o={c.o} />)}
    </Stage> : null}
    {tubes.map(t => { const [x, y] = sc([t.x + L / 2, t.y - 0.62, 0]); return <div key={t.k} style={{position: 'absolute', left: x - 130, top: y, width: 260, textAlign: 'center', fontFamily: t.k === 'stdin' ? FONT : MONO, fontSize: 26, fontWeight: 700, color: t.c, opacity: t.o}}>{t.name}</div>; })}
    {outGrow > 0.5 ? <div style={{position: 'absolute', left: ox, top: oy, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, opacity: (outGrow - 0.5) * 2, whiteSpace: 'nowrap'}}>standard output →</div> : null}
    <LeanCard x={80} y={230} w={780} s={26} title="Main.lean" lines={FELINE_MAIN} at="main"
      hl={[{at: 'main', a: 1, b: 1}, {at: 'none', a: 3, b: 3}, {at: 'rest', a: 4, b: 4}, {at: 'build', a: 1, b: 4, c: C.line}]} />
    {S.on('none') ? <div style={{position: 'absolute', left: 90, top: 474, opacity: S.ease('none', 12) * (1 - (S.on('rest') ? S.ease('rest', 10) : 0)), fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
      <span style={{color: C.dim}}>[]</span>  →  <span style={{color: C.gold}}>["-"]</span><span style={{fontFamily: FONT, fontSize: 26, color: C.dim, fontWeight: 600}}>    no arguments: act as if given a dash</span></div> : null}
    {S.on('rest') ? <div style={{position: 'absolute', left: 90, top: 474, opacity: S.ease('rest', 12, 6) * (1 - (S.on('build') ? S.ease('build', 10) : 0)), display: 'flex', gap: 18, alignItems: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>
      otherwise: each argument in order, starting from <ExitChip x={0} y={0} v={0} s={24} style={{position: 'relative'}} /></div> : null}
    <Term x={1040} y={230} s={22} at="build" title="feline/"
      lines={[
        {t: 'lake build', k: 'cmd', type: 12},
        {t: 'Build completed successfully (5 jobs).', at: 'build', d: 22, c: C.green},
        {t: 'echo "It works!" | lake exe feline', k: 'cmd', at: 'pipe', type: 20},
        {t: WORKS_OUT[0], at: 'pipe', d: 54},
        {t: 'lake exe feline test1.txt test2.txt', k: 'cmd', at: 'two', type: 20},
        {t: TWO_OUT[0], at: 'two', d: 52}, {t: TWO_OUT[1], at: 'two', d: 80},
        {t: 'echo "and purr" | lake exe feline test1.txt - test2.txt', k: 'cmd', at: 'dash', type: 24},
        {t: PURR_OUT[0], at: 'dash', d: 60}, {t: PURR_OUT[1], at: 'dash', d: 88, c: C.gold}, {t: PURR_OUT[2], at: 'dash', d: 116},
      ]} />
    {S.on('build', 22) ? <Illus x={1600} y={190} t="output trimmed" o={S.ease('build', 10, 22)} /> : null}
    {S.on('dash', 30) ? <Lab x={90} y={474} s={26} c={C.dim} wt={600} o={S.ease('dash', 12, 30)}>three streams joined in series, emptied one after another</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0307 The missing file (pause)
const M7 = {CX: 60, CY: 300, CW: 1000, CH: 500, CAM: [0, 0.9, 12] as V3, LOOK: [0, 0, 0] as V3, FOV: 35};
const K7 = makeKit(2.5, -7.0, 0.1, -0.7);
const OUT7: Seg = new THREE.CatmullRomCurve3([v3(K7.end, K7.Y), v3(2.5, K7.Y), v3(4.4, K7.Y + 0.5), v3(6.2, K7.Y + 2.5), v3(7.6, K7.Y + 3.25)]).getSpacedPoints(60);
const BR7: Seg = new THREE.CatmullRomCurve3([v3(K7.SLOTX[1] + 1.25, K7.Y - 0.2), v3(K7.SLOTX[1] + 1.4, K7.Y - 1.3), v3(1.0, K7.Y - 1.8), v3(5.0, K7.Y - 1.0), v3(7.6, K7.Y + 1.17)]).getSpacedPoints(60);
export const S0307: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const {SLOTX, L, WAVE, TAN0, Y} = K7;
  const sc = (pt: V3) => { const [x, y] = project(pt, M7.CAM, M7.LOOK, M7.FOV, M7.CW, M7.CH); return [x + M7.CX, y + M7.CY]; };
  const inT = S.on('one') ? S.ease('one', 18) : 0;
  const ch = useMemo(() => chain([K7.seg(SLOTX[0]), K7.seg(SLOTX[1]), K7.seg(SLOTX[2]), OUT7]), []);
  const br = useMemo(() => chain([BR7]), []);
  const trip = (k: string, d: number, dur: number) => (S.on(k, d) ? Math.min(1, (S.f - S.at(k, d)) / dur) : 0);
  const a = trip('both', 0, 28), b = trip('both', 32, 26);
  const brGrow = S.on('err') ? S.ease('err', 14) : 0;
  const m = trip('err', 10, 24);
  const caps: Cap[] = [];
  if (a === 0) caps.push({...K7.park(SLOTX[0]), c: TUBEC.t1, o: inT}); else if (a < 1) { const r = ride(ch, 0, L, smooth(a)); caps.push({p: r.p, t: r.t, c: TUBEC.t1, o: 1}); }
  if (b === 0) caps.push({...K7.park(SLOTX[2]), c: TUBEC.t2, o: inT}); else if (b < 1) { const r = ride(ch, 2, L, smooth(b)); caps.push({p: r.p, t: r.t, c: TUBEC.t2, o: 1}); }
  if (m > 0 && m < 1) { const r = br.at(lerp(0.1, br.total - 0.1, smooth(m))); caps.push({p: r.p, t: r.t, c: TUBEC.err, o: 1}); }
  // the dashed outline where nope.txt would be: the wave's two edges, projected
  const edge = (sgn: number) => WAVE.map(p => sc([p.x + SLOTX[1], p.y + Y + sgn * RAD, 0])).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const labs = [{t: 'test1.txt', c: TUBEC.t1}, {t: 'nope.txt?', c: C.slate}, {t: 'test2.txt', c: TUBEC.t2}].map((l, k) => ({...l, at: sc([SLOTX[k] + L / 2, k === 1 ? Y + 0.95 : Y - 0.62, 0])}));
  const tEnd = WAVE[48].clone().sub(WAVE[47]).normalize();
  const BX = 1100, BW = 760;
  const band = (y: number, label: string, c: string, o: number, children: React.ReactNode, h: number) => (
    <div style={{position: 'absolute', left: BX, top: y, width: BW, opacity: o}}>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: c, marginBottom: 6}}>{label}</div>
      <div style={{boxSizing: 'border-box', height: h, borderRadius: 12, background: rgba(c, 0.08), border: `2px solid ${rgba(c, 0.55)}`, padding: '10px 18px', fontFamily: MONO, fontSize: 24, lineHeight: 1.45, color: C.text}}>{children}</div>
    </div>
  );
  const line = (k: string, d: number, t: string, c = C.text) => (S.on(k, d) ? <div style={{opacity: S.ease(k, 8, d), color: c, whiteSpace: 'pre'}}>{t}</div> : null);
  const catIn = S.on('cat') ? S.ease('cat', 16) : 0;
  return (<>
    <H color={C.red}>The missing file</H>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      {inT > 0 ? <Stage x={M7.CX} y={M7.CY} w={M7.CW} h={M7.CH} p={M7.CAM} look={M7.LOOK} fov={M7.FOV} shadows={false}>
        <Lights />
        <TubeMesh pts={OUT7} color={TUBEC.out} o={inT} r={0.36} />
        <TubeMesh pts={WAVE} pos={[SLOTX[0], Y, 0]} color={TUBEC.t1} o={inT} />
        <TubeMesh pts={WAVE} pos={[SLOTX[2], Y, 0]} color={TUBEC.t2} o={inT} />
        {[SLOTX[0], SLOTX[2]].map((x, i) => <React.Fragment key={i}><Collar p={v3(x, Y)} t={TAN0} o={inT} /><Collar p={v3(x + L, Y)} t={tEnd} o={inT} /></React.Fragment>)}
        {brGrow > 0 ? <TubeMesh pts={BR7} r={0.12} color={TUBEC.err} grow={brGrow} core={false} /> : null}
        {caps.map((c, i) => <Capsule key={i} p={c.p} t={c.t} color={c.c} o={c.o} />)}
      </Stage> : null}
      {inT > 0 ? <Svg style={{opacity: inT}}>
        <path d={edge(1)} fill="none" stroke={rgba(C.slate, 0.9)} strokeWidth={3} strokeDasharray="10 8" />
        <path d={edge(-1)} fill="none" stroke={rgba(C.slate, 0.9)} strokeWidth={3} strokeDasharray="10 8" />
      </Svg> : null}
      {inT > 0 ? labs.map((l, k) => <div key={k} style={{position: 'absolute', left: l.at[0] - 110, top: l.at[1], width: 220, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: l.c, opacity: inT}}>{l.t}</div>) : null}
      <Term x={80} y={214} s={24} at="cmd" lines={[{t: 'lake exe feline test1.txt nope.txt test2.txt', k: 'cmd', type: 30}]} />
      {band(300, 'standard output', C.text, S.on('one') ? S.ease('one', 14, 6) : 0, <>{line('both', 28, TWO_OUT[0])}{line('both', 58, TWO_OUT[1])}</>, 100)}
      {band(462, 'standard error', C.red, S.on('one') ? S.ease('one', 14, 10) : 0, line('err', 34, NOPE_ERR[0]), 58)}
      {catIn > 0 ? <div style={{position: 'absolute', left: BX + (1 - catIn) * 80, top: 570, width: BW, opacity: catIn, display: 'flex', gap: 14, alignItems: 'baseline'}}>
        <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.slate}}>the real cat:</span>
        <span style={{fontFamily: MONO, fontSize: 22, fontWeight: 600, color: C.slate}}>{CAT_NOPE_ERR[0]}</span>
      </div> : null}
      {S.on('one') ? <div style={{position: 'absolute', left: BX, top: 632, opacity: S.ease('one', 14, 14), display: 'flex', gap: 22, alignItems: 'center'}}>
        <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>exit code</span>
        {S.on('code') ? <ExitChip x={0} y={0} v={1} s={30} o={S.ease('code', 8)} style={{position: 'relative', transform: `scale(${lerp(1.45, 1, S.ease('code', 16))})`}} />
          : <div style={{width: 110, height: 48, borderRadius: 999, border: `2px dashed ${rgba(C.slate, 0.6)}`}} />}
      </div> : null}
    </div>
    <Question at="q" x={160} y={840} w={1160}>What appears, and what's the exit code?</Question>
    <Ring x={1620} y={880} r={66} />
  </>);
};
