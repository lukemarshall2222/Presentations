// A shared environment, part two, and the close: Reader's bind beside Id's; one lamp over the tree (three.js); an unknown name (pause);
// other languages; five plugs in one socket.
import React, {useMemo} from 'react';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {LeanCard, leanGeom, Info, paintLean} from '../lean';
import {Illus, Lab, Badge, Question, useGapDim, Tick} from '../motifs';
import {Stage, project, V3, canvasTex, rr, THREE} from '../gallery';
import {Chip, RouteMap, lerp, smooth, cl01, mix} from '../world';
import {PlugSocket} from '../socket';
import {R_BIND, ID_BIND, R_BODY, READER_LAW, R_INST, ENV, EXENV, APR, EVAL_MAX, EVAL_MOD, EVAL_MIN, OUT_R9, OUT_R2, OUT_R0, READER, EVAL_M, MAX_EXPR} from '../code';

// ------------------------------------------------------------------ S0405 Like Id, plus one argument
export const S0405: React.FC = () => {
  const S = useS();
  const RB = R_BIND.split('\n');
  const rw = Math.max(...RB.map(l => l.length)) * 26 * 0.6 + 56;
  const RX = 330, s = 34, cw = s * 0.6, IY = 560, RY = 660;
  const al = S.on('extra') ? smooth(S.lin('extra', 22)) : 0;
  // Id's line as tokens; on "extra" f and x slide over next and (result env)
  const colOf = (sub: string, from = 0) => R_BODY.indexOf(sub, from);
  const nextC = colOf('next'), resC = colOf('(result env)');
  const fTo = nextC + 1.5, xTo = resC + 5.5;
  const e1 = colOf('env)'), e2 = R_BODY.lastIndexOf('env');
  const rowO = S.ease('here', 14);
  const lit = S.on('extra') ? S.ease('extra', 12, 10) : 0;
  const L = READER_LAW.split('\n');
  const lw = Math.max(...L.map(l => l.length)) * 28 * 0.6 + 60;
  const tok = (t: string, col: number, c?: string) => (
    <div style={{position: 'absolute', left: RX + col * cw, top: IY, fontFamily: MONO, fontSize: s, lineHeight: `${s * 1.4}px`, whiteSpace: 'pre', color: c}}>{paintLean(t, t + col)}</div>
  );
  return (<>
    <H color={C.gold}>Like Id, plus one argument</H>
    <LeanCard x={90} y={236} s={26} w={rw} lines={RB} at="follow"
      marks={[{at: 'dont', line: 4, a: 2, b: RB[3].length, c: C.slate, wave: true, out: 'but'}, {at: 'but', line: 4, a: 2, b: RB[3].length, c: C.gold, out: 'here'}]} />
    <div style={{opacity: rowO}}>
      <Lab x={110} y={IY + 6} s={30} c={C.dim}>Id</Lab>
      <Lab x={110} y={RY + 6} s={30} c={C.dim}>Reader</Lab>
      {tok('bind x f :=', 0)}
      {tok('f', lerp(12, fTo, al))}
      {tok('x', lerp(14, xTo, al))}
      <div style={{position: 'absolute', left: RX, top: RY, fontFamily: MONO, fontSize: s, lineHeight: `${s * 1.4}px`, whiteSpace: 'pre'}}>{paintLean(R_BODY, 'rb')}</div>
      {lit > 0 ? [e1, e2].map((c, i) => <div key={i} style={{position: 'absolute', left: RX + c * cw - 4, top: RY + 2, width: 3 * cw + 8, height: s * 1.4 - 4, borderRadius: 6, background: rgba(C.teal, 0.25 * lit), border: `2.5px solid ${rgba(C.teal, lit)}`}} />) : null}
      {al > 0 ? <Svg style={{opacity: al}}>
        <line x1={RX + (fTo + 0.5) * cw} y1={IY + s * 1.3} x2={RX + (nextC + 2) * cw} y2={RY + 4} stroke={C.slate} strokeWidth={2.5} strokeDasharray="6 6" />
        <line x1={RX + (xTo + 0.5) * cw} y1={IY + s * 1.3} x2={RX + (resC + 6) * cw} y2={RY + 4} stroke={C.slate} strokeWidth={2.5} strokeDasharray="6 6" />
      </Svg> : null}
    </div>
    {S.on('extra', 10) ? <Lab x={RX + e1 * cw - 40} y={RY + 70} s={26} c={C.teal} o={lit}>one extra argument, to both sides</Lab> : null}
    <LeanCard x={RX} y={790} s={28} w={lw} plain at="keeps"
      lines={[{t: L[0]}, {t: L[1], at: 'same'}, {t: L[2], at: S.at('same', 10)}]}
      marks={[{at: S.at('same', 26), line: 3, a: 0, b: 3, c: C.green}]} />
    <Illus x={RX + lw + 24} y={800} t="by hand" o={S.ease('same', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0406 Maximum and remainder (one lamp over the tree)
type B3 = {id: string; p: V3; t: string; op: boolean};
const BLOCKS: B3[] = [
  {id: 'max', p: [0, 3.1, 0], t: 'max', op: true},
  {id: 'p', p: [-1.7, 1.7, 0], t: '+', op: true}, {id: 't', p: [1.7, 1.7, 0], t: '*', op: true},
  {id: '5', p: [-2.5, 0.35, 0], t: '5', op: false}, {id: '4', p: [-0.9, 0.35, 0], t: '4', op: false},
  {id: '3', p: [0.9, 0.35, 0], t: '3', op: false}, {id: '2', p: [2.5, 0.35, 0], t: '2', op: false},
];
const EDGES3 = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
const LAMP: V3 = [0, 6.0, 1.0];
const CV6 = {x: 1110, y: 236, w: 750, h: 764};
const CAM6: V3 = [0, 3.6, 10.6], LOOK6: V3 = [0, 3.0, 0], FOV6 = 47;
const Block3: React.FC<{b: B3}> = ({b}) => {
  const mats = useMemo(() => {
    const tex = canvasTex(256, 160, (g, w, h) => {
      g.fillStyle = b.op ? '#5b4f86' : '#6b5a2a'; g.fillRect(0, 0, w, h);
      g.fillStyle = b.op ? '#f2edff' : '#ffd27a'; g.font = `700 ${b.t.length > 2 ? 64 : 86}px JetBrains Mono, monospace`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(b.t, w / 2, h / 2 + 4);
    });
    const side = new THREE.MeshStandardMaterial({color: b.op ? '#5b4f86' : '#6b5a2a', roughness: 0.7});
    return [side, side, side, side, new THREE.MeshStandardMaterial({map: tex, roughness: 0.6}), side];
  }, [b]);
  const s: V3 = b.op ? [1.3, 0.8, 0.6] : [0.9, 0.62, 0.5];
  return <mesh position={b.p} material={mats} castShadow receiveShadow><boxGeometry args={s} /></mesh>;
};
const Rod: React.FC<{a: V3; b: V3}> = ({a, b}) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
  return <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -0.05]} rotation={[0, 0, Math.atan2(dy, dx) - Math.PI / 2]} castShadow>
    <cylinderGeometry args={[0.05, 0.05, len, 10]} /><meshStandardMaterial color="#8a93a6" roughness={0.6} />
  </mesh>;
};
export const S0406: React.FC = () => {
  const S = useS();
  const code = [...R_INST.split('\n'), '', ENV, '', EXENV, '', ...APR.split('\n')];
  const at = (i: number) => (i < 3 ? 'monad' : i < 5 ? 'envt' : i < 7 ? 'ex' : 'apr');
  const cw = Math.max(...code.map(l => l.length)) * 22 * 0.6 + 48;
  const EM = EVAL_MAX.split('\n');
  const ew = Math.max(...EM.map(l => l.length)) * 22 * 0.6 + 48;
  const on = S.on('hand') ? S.ease('hand', 10) : 0;
  const lab = (v: V3) => project(v, CAM6, LOOK6, FOV6, CV6.w, CV6.h);
  const val = (k: number, d: number) => (S.on('hand', d) ? S.sp('hand', d) : 0);
  const vals: [number, string, number][] = [[1, '9', 8], [2, '6', 14], [0, OUT_R9, 24]];
  const find = S.on('hand', 18) ? S.ease('hand', 10, 18) : 0;
  const [lx, ly] = lab([LAMP[0] + 1.1, LAMP[1] - 0.1, LAMP[2]]);
  const [mx, my] = lab([BLOCKS[0].p[0] + 0.7, BLOCKS[0].p[1] + 0.2, 0.3]);
  return (<>
    <H color={C.gold}>Maximum and remainder</H>
    <LeanCard x={70} y={236} s={22} w={cw} at="monad" lines={code.map((t, i) => ({t, at: at(i)}))}
      hl={[{at: 'monad', a: 2, b: 2}, {at: 'bindp', a: 3, b: 3}, {at: 'envt', a: 5, b: 5}, {at: 'ex', a: 7, b: 7}, {at: 'apr', a: 9, b: 13, until: 'eval'}]} />
    <LeanCard x={70} y={700} s={22} w={ew} at="eval" lines={EM} />
    <Lab x={70 + ew + 28} y={712} s={24} c={C.text} mono o={S.ease('eval', 12)}>{MAX_EXPR}</Lab>
    <Illus x={70 + ew + 28} y={758} t="for example" o={S.ease('eval', 12)} />
    <Info x={70 + ew + 28} y={840} w={150} lines={[OUT_R9]} at="hand" d={26} s={24} />
    <div style={{position: 'absolute', left: CV6.x, top: CV6.y, width: CV6.w, height: CV6.h, opacity: S.ease('monad', 16)}}>
      <Stage x={0} y={0} w={CV6.w} h={CV6.h} p={CAM6} look={LOOK6} fov={FOV6} shadows>
        <ambientLight intensity={0.1 + 0.08 * on} />
        <hemisphereLight args={['#8090b0', '#101218', 0.4]} />
        {/* the one lamp: the environment, over the whole tree */}
        <spotLight position={LAMP} angle={0.78} penumbra={0.5} intensity={on * 5.5} decay={0} distance={0} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0004} />
        <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[3.5, 64]} /><meshStandardMaterial color="#3a3f4b" roughness={0.95} emissive="#1c2028" /></mesh>
        {EDGES3.map(([i, j]) => <Rod key={i + '-' + j} a={BLOCKS[i].p} b={BLOCKS[j].p} />)}
        {BLOCKS.map(b => <Block3 key={b.id} b={b} />)}
        <group position={LAMP}>
          <mesh position={[0, 0.25, 0]}><coneGeometry args={[0.75, 0.6, 32, 1, true]} /><meshStandardMaterial color="#c9a64a" side={THREE.DoubleSide} roughness={0.5} emissive="#c9a64a" emissiveIntensity={0.05 + 0.35 * on} /></mesh>
          <mesh position={[0, 0.02, 0]}><sphereGeometry args={[0.2, 20, 16]} /><meshStandardMaterial color="#fff6d8" emissive="#ffe8a8" emissiveIntensity={0.1 + 2.5 * on} /></mesh>
          <mesh position={[0, 0.9, 0]}><cylinderGeometry args={[0.02, 0.02, 0.8, 8]} /><meshStandardMaterial color="#666" /></mesh>
        </group>
      </Stage>
      {/* the list printed on the lamp's shade */}
      <div style={{position: 'absolute', left: lx, top: ly - 34, opacity: 0.35 + 0.65 * on, padding: '4px 12px', borderRadius: 8, background: rgba('#c9a64a', 0.16), border: `2px solid ${rgba('#c9a64a', 0.7)}`,
        fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#f0d890', whiteSpace: 'pre'}}><span style={{background: find > 0 ? rgba(C.gold, 0.35 * find) : undefined, borderRadius: 4}}>max</span>, mod</div>
      {find > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: find}} width={1} height={1}>
        <line x1={mx} y1={my} x2={lx + 20} y2={ly} stroke={C.gold} strokeWidth={2.5} strokeDasharray="6 6" />
      </svg> : null}
      {vals.map(([k, t, d]) => { const p = val(k, d); if (p <= 0) return null; const [x, y] = lab([BLOCKS[k].p[0] + (k === 0 ? -1.05 : 0), BLOCKS[k].p[1] + 0.75, 0.3]);
        return <Chip key={k} x={x} y={y} t={t} s={30} sc={p} glow={0.4} />; })}
      <Illus x={CV6.w - 170} y={CV6.h - 40} t="illustration" />
    </div>
  </>);
};

// ------------------------------------------------------------------ S0407 An unknown name (pause)
export const S0407: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.16);
  const MIN = EVAL_MIN.split('\n'), MOD = EVAL_MOD.split('\n'), A = APR.split('\n');
  const mw = Math.max(...MIN.map(l => l.length)) * 24 * 0.6 + 50;
  const aw = Math.max(...A.map(l => l.length)) * 22 * 0.6 + 48;
  const LB = [{t: 'max', x: 150}, {t: 'mod', x: 340}];
  const RY = 690;
  const pMin = S.on('nomin') ? smooth(S.lin('nomin', 44)) : 0;
  const minX = lerp(110, 620, pMin);
  const pMod = S.on('mod', 8) ? smooth(S.lin('mod', 26, 8)) : 0;
  const modX = lerp(110, LB[1].x + 75, pMod);
  return (<>
    <H color={C.gold}>An unknown name</H>
    <LeanCard x={70} y={236} s={24} w={mw} lines={MIN} at="q" />
    <Illus x={70} y={440} t="for example" o={S.ease('q', 12)} />
    <div style={{opacity: dim}}>
      <Info x={70 + mw + 40} y={300} w={150} lines={[OUT_R0]} at="a" s={26} />
      <Lab x={110} y={520} s={24} c={C.dim} mono o={S.ease('q', 12)}>exampleEnv</Lab>
      {LB.map((L, i) => {
        const miss = S.on('nomin', 10 + i * 16) && !S.on('mod', 8);
        const hit = i === 1 && pMod >= 1;
        return <div key={i} style={{position: 'absolute', left: L.x, top: 560, width: 150, height: 64, opacity: S.ease('q', 12), borderRadius: 12, background: rgba(C.teal, 0.1),
          border: `2.5px solid ${hit ? C.green : rgba(C.teal, 0.7)}`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.teal, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          "{L.t}"{miss ? <span style={{position: 'absolute', right: -14, top: -18, color: C.red, fontFamily: FONT, fontSize: 34, fontWeight: 900}}>✗</span> : null}
          {hit ? <span style={{position: 'absolute', right: -14, top: -18, color: C.green, fontFamily: FONT, fontSize: 34, fontWeight: 900}}>✓</span> : null}
        </div>;
      })}
      {S.on('nomin') && !S.on('mod', 8) ? <Chip x={minX} y={RY} t={'"min"'} s={28} c={C.red} /> : null}
      {S.on('fallback') && !S.on('mod', 8) ? <Lab x={680} y={RY - 18} s={28} c={C.red} mono o={S.ease('fallback', 12)}>none ⇒ 0</Lab> : null}
      {pMod > 0 ? <Chip x={modX} y={RY} t={'"mod"'} s={28} c={C.green} /> : null}
    </div>
    <div style={{opacity: dim}}>
      <LeanCard x={840} y={560} s={22} w={aw} lines={A} at="q" hl={[{at: 'fallback', a: 4, b: 4, c: C.red, until: 'mod'}, {at: 'mod', a: 5, b: 5, c: C.green}]} />
    </div>
    <LeanCard x={70} y={790} s={22} w={mw} lines={MOD} at="mod" />
    <Info x={70 + mw + 40} y={850} w={150} lines={[OUT_R2]} at="mod" d={30} s={26} />
    <Question at="q" x={840} y={300} w={760}>What does min of 17 and 5 give?</Question>
    <Ring x={1730} y={236} r={58} />
  </>);
};

// ------------------------------------------------------------------ S0408 Elsewhere
const LANGS = [
  {langs: 'Common Lisp, Clojure, Emacs Lisp', tag: 'dynamic variables', at: 'lisp'},
  {langs: 'Scheme, Racket', tag: 'parameter objects', at: 'scheme'},
  {langs: 'Kotlin', tag: 'context objects', at: 'kotlin'},
];
const LangCard: React.FC<{x: number; y: number; langs: string; tag: string; o: number; border?: string}> = ({x, y, langs, tag, o, border = C.slate}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 640, opacity: o, boxSizing: 'border-box', borderRadius: 14, background: '#23262d', border: `2.5px solid ${border}`, padding: '14px 22px', boxShadow: '0 12px 28px rgba(0,0,0,0.45)'}}>
    <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: '#c3c8d2'}}>{langs}</div>
    <div style={{marginTop: 8, display: 'inline-block', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, border: `2px solid ${rgba(C.dim, 0.6)}`, borderRadius: 8, padding: '2px 12px'}}>{tag}</div>
  </div>
);
export const S0408: React.FC = () => {
  const S = useS();
  const rw = READER.length * 26 * 0.6 + 56;
  const A = APR.split('\n');
  const aw = Math.max(...A.map(l => l.length)) * 22 * 0.6 + 48;
  const ga = leanGeom(70, 720, 22), gr = leanGeom(90, 430, 26);
  const args0 = A[0].indexOf('(op'), args1 = A[0].indexOf(' : Reader');
  const pS = S.on('exactly') ? smooth(S.lin('exactly', 22)) : 0;
  const pK = S.on('closer') ? smooth(S.lin('closer', 22)) : 0;
  const home = [[1180, 240], [1180, 390], [1180, 540]];
  const kx = (ga.col(args0) + ga.col(args1)) / 2 - 320;
  const pos = (i: number): [number, number] => {
    if (i === 1) return [lerp(home[1][0], 970, pS), lerp(home[1][1], gr.mid(1) - 52, pS)];
    if (i === 2) return [lerp(home[2][0], kx, pK), lerp(home[2][1], 570, pK)];
    return home[0] as [number, number];
  };
  const join = S.on('exactly', 22) ? S.ease('exactly', 10, 22) : 0;
  const dash = S.on('closer', 22) ? S.ease('closer', 10, 22) : 0;
  return (<>
    <H color={C.gold}>Elsewhere</H>
    <LeanCard x={90} y={430} s={26} w={rw} lines={[READER]} at="like" border={join > 0 ? mix(C.line, C.green, join) : C.line} />
    <LeanCard x={70} y={720} s={22} w={aw} lines={A} at="like" marks={[{at: 'auto', line: 1, a: args0, b: args1, c: C.slate}]} />
    <Illus x={1180} y={196} t="other languages" o={S.ease('lisp', 12)} />
    {LANGS.map((L, i) => { if (!S.on(L.at)) return null; const [x, y] = pos(i); return <LangCard key={i} x={x} y={y} langs={L.langs} tag={L.tag} o={S.ease(L.at, 12)} border={i === 1 && join > 0 ? mix(C.slate, C.green, join) : C.slate} />; })}
    <Svg>
      {join > 0 ? <line x1={90 + rw} y1={gr.mid(1)} x2={lerp(90 + rw, 970, join)} y2={gr.mid(1)} stroke={C.green} strokeWidth={5} strokeLinecap="round" /> : null}
      {dash > 0 ? <line x1={kx + 320} y1={672} x2={kx + 320} y2={lerp(672, ga.line(1) - 2, dash)} stroke={C.slate} strokeWidth={3.5} strokeDasharray="8 8" /> : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0501 One evaluator, five monads
const FIVE = [
  {name: 'divOption', tag: 'Option', at: 'opt', m: 'Option'},
  {name: 'divExcept', tag: 'Except String', at: 'exc', m: 'Except String'},
  {name: 'applyEmpty', tag: 'Id', at: 'id', m: 'Id'},
  {name: 'applySearch', tag: 'Many', at: 'many', m: 'Many'},
  {name: 'applyPrimReader', tag: 'Reader Env', at: 'reader', m: 'Reader Env'},
];
export const S0501: React.FC = () => {
  const S = useS();
  const EM = {x: 90, y: 236, s: 24};
  const L = EVAL_M.split('\n');
  const w = Math.max(...L.map(l => l.length)) * EM.s * 0.6 + 52;
  const g = leanGeom(EM.x, EM.y, EM.s);
  const SX = EM.x + w + 130, SY = g.mid(2);
  let cur = -1;
  FIVE.forEach((P, i) => { if (S.on(P.at)) cur = i; });
  if (S.on('line')) cur = -1;
  const mCol = L[2].indexOf('m Int');
  const route = S.on('line') ? smooth(S.lin('line', 36)) : 0;
  const ends = ['exc', 'id', 'many', 'reader', 'line'];
  return (<>
    <H color={C.gold}>One evaluator, five monads</H>
    <LeanCard x={EM.x} y={EM.y} s={EM.s} w={w} lines={L} at="same" marks={cur >= 0 ? [{at: FIVE[cur].at, line: 3, a: mCol, b: mCol + 1, c: C.teal}] : []} />
    {cur >= 0 ? <div key={cur} style={{position: 'absolute', left: g.col(mCol + 7), top: g.line(3) - 2, opacity: S.ease(FIVE[cur].at, 8, 6)}}><Badge t={`m := ${FIVE[cur].m}`} s={22} /></div> : null}
    <PlugSocket x={SX} y={SY} side="right" at="same" name="applySpecial"
      plugs={FIVE.map((P, i) => ({name: P.name, tag: P.tag, park: [1490, 262 + i * 142] as [number, number], show: ['same', 8 + i * 4] as [string, number], in: (i === 0 ? P.at : [P.at, 18]) as any, out: ends[i], dur: 18}))} />
    {/* the route-choice chart, both routes traced */}
    <div style={{position: 'absolute', left: 90, top: 610, opacity: S.ease('same', 16, 20)}}>
      <svg width={760} height={337} viewBox="70 200 1780 790"><RouteMap ridge={route} valley={route} idp="s5" /></svg>
    </div>
    <Illus x={700} y={962} t="illustration" o={S.ease('same', 16, 20)} />
    {S.on('each') ? <Lab x={960} y={920} s={56} c={C.gold} o={S.ease('each', 16)} wt={800}>Bring your own effects.</Lab> : null}
  </>);
};
