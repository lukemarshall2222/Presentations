// "Let the compiler drive", second half: S0404 (D12 city), S0405 (pause: why not Fn?).
import React, {useMemo} from 'react';
import {C, FONT, H, Svg, Arrow, Ring, useS, rgba} from '../kit';
import {R} from '../palette';
import {RustCard, TerminalCard, CompilerMessage, msgGeom} from '../rustkit';
import {Lab, Illus, Question, useGapDim, useAfterGap} from '../motifs';
import {Stage3D, project, V3} from '../gallery';
import {lerp, cl01, smooth, mono, Say, CREAM, SPAWNED} from '../world';
import {W_SIZE, W_F, FINISHED_CUT, CURL_ROOT, CURL_RESET, FN_BOUND, E0507_HEAD, E0507_TAIL, HC_CALL} from '../code';

// ------------------------------------------------------------------ S0404 It compiles. It does nothing. (D12 city)
// The crate as it stands (check/cases/p2_cc4): each plot's area is the item's non-blank lines, each building's
// height the non-blank lines of its body. ThreadPool, a unit struct, is given its one line.
type Lot = {name: string; area: number; body: number; bay: 0 | 1; col: string};
const LOTS: Lot[] = [
  {name: 'main', area: 10, body: 8, bay: 0, col: '#d8d0bf'},
  {name: 'handle_connection', area: 20, body: 18, bay: 0, col: '#9aa6bb'},
  {name: 'ThreadPool', area: 1, body: 1, bay: 1, col: '#4fb3a6'},
  {name: 'new', area: 3, body: 1, bay: 1, col: '#4fb3a6'},
  {name: 'execute', area: 5, body: 0, bay: 1, col: '#4fb3a6'},
];
const CTW = 13, CTD = 4.6, STOREY = 0.24, GAP = 0.45, PAD = 0.12;
const CX0 = 40, CY0 = 226, CCW = 1260, CCH = 524;
const CAMC: V3 = [6.5, 7.2, 11.4], LOOKC: V3 = [0.9, 1.0, 0.3], FOVC = 33;
/** The plots: two bays side by side (area by lines); main.rs's two in a row, lib.rs's three with execute in front. */
const useLots = () => useMemo(() => {
  const tot = LOTS.reduce((a, l) => a + l.area, 0), W = CTW - GAP;
  const wM = W * LOTS.filter(l => !l.bay).reduce((a, l) => a + l.area, 0) / tot, wL = W - wM;
  const x0 = -CTW / 2, z0 = -CTD / 2;
  const out: (Lot & {x: number; z: number; w: number; d: number})[] = [];
  const put = (l: Lot, ax: number, az: number, w: number, d: number) => out.push({...l, x: ax + w / 2, z: az + d / 2, w: w - 2 * PAD, d: d - 2 * PAD});
  const [m, h, tp, nw, ex] = LOTS;
  const wm = wM * m.area / (m.area + h.area);
  put(m, x0, z0, wm, CTD); put(h, x0 + wm, z0, wM - wm, CTD);
  const lx = x0 + wM + GAP, dEx = CTD * ex.area / (tp.area + nw.area + ex.area), dBack = CTD - dEx, wTp = wL * tp.area / (tp.area + nw.area);
  put(tp, lx, z0, wTp, dBack); put(nw, lx + wTp, z0, wL - wTp, dBack); put(ex, lx, z0 + dBack, wL, dEx);
  return out;
}, []);
const LABEL_OFF: Record<string, [number, number, boolean]> = {
  main: [0, -6, false], handle_connection: [0, -6, false], ThreadPool: [-40, -90, true], new: [70, -60, true], execute: [130, 70, true],
};
export const S0404: React.FC = () => {
  const S = useS();
  const lots = useLots();
  const ex = lots.find(l => l.name === 'execute')!, mn = lots.find(l => l.name === 'main')!;
  const comp = S.at('comp');
  // each storey stacks on in turn
  const storeys = (l: typeof lots[0]) => Array.from({length: l.body}, (_, k) => smooth(cl01((S.f - (comp + 4 + k * 2 + (l.bay ? 6 : 0))) / 8)));
  // the request: off main's roof, over to execute's plot, where it rests until execute drops it
  const r0 = S.at('req', 6), r1 = r0 + 46, dr = S.at('drops');
  const tA: V3 = [mn.x, mn.body * STOREY + 0.45, mn.z], tB: V3 = [ex.x, 0.42, ex.z];
  const u = smooth(cl01((S.f - r0) / (r1 - r0)));
  const fall = cl01((S.f - dr) / 18);
  const tok: V3 = S.f < r1 ? [lerp(tA[0], tB[0], u), lerp(tA[1], tB[1], u) + Math.sin(Math.PI * u) * 2.2, lerp(tA[2], tB[2], u)] : [tB[0], tB[1] - 0.6 * fall * fall, tB[2]];   // it sinks into the hole, shrinking out of sight (the plot is thin: a long drop would show under it)
  const tokOn = S.f >= r0 && fall < 1;
  const hole = smooth(cl01((S.f - (dr - 6)) / 10));
  const P = (p: V3) => { const q = project(p, CAMC, LOOKC, FOVC, CCW, CCH); return [q[0] + CX0, q[1] + CY0]; };
  const plotO = S.ease('check', 14);
  const lab = (l: typeof lots[0]) => {
    const top = l.body * STOREY * (storeys(l)[l.body - 1] ?? 0);
    return P([l.x, top + 0.25, l.z + (l.body ? l.d / 2 - 0.2 : 0)]);
  };
  const sayO = S.ease('saying', 14);
  const strike = S.ease('isnt', 16);
  return (<>
    <H at="check">It compiles. It does nothing.</H>
    <div style={{position: 'absolute', left: CX0, top: CY0, opacity: plotO}}>
      <Stage3D w={CCW} h={CCH} p={CAMC} look={LOOKC} fov={FOVC} sun={[-6, 14, 9]} sunI={2.3} skyI={1.0} shadowR={12}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow><planeGeometry args={[40, 30]} /><shadowMaterial opacity={0.35} /></mesh>
        {/* the two bays */}
        {[0, 1].map(b => { const ls = lots.filter(l => l.bay === b); const x0 = Math.min(...ls.map(l => l.x - l.w / 2)) - 0.14, x1 = Math.max(...ls.map(l => l.x + l.w / 2)) + 0.14, z0 = Math.min(...ls.map(l => l.z - l.d / 2)) - 0.14, z1 = Math.max(...ls.map(l => l.z + l.d / 2)) + 0.14;
          return <mesh key={b} position={[(x0 + x1) / 2, 0.02, (z0 + z1) / 2]} receiveShadow><boxGeometry args={[x1 - x0, 0.04, z1 - z0]} /><meshStandardMaterial color={b ? '#1f3a3a' : '#2b2f3a'} roughness={0.9} /></mesh>; })}
        {lots.map((l, i) => {
          const st = storeys(l);
          const isEx = l.name === 'execute';
          return <group key={i}>
            <mesh position={[l.x, 0.07, l.z]} receiveShadow><boxGeometry args={[l.w, 0.06, l.d]} /><meshStandardMaterial color={isEx ? '#2a4d4a' : '#3a4050'} roughness={0.85} /></mesh>
            {st.map((p, k) => p > 0 ? <mesh key={k} position={[l.x, 0.1 + STOREY * k + STOREY * 0.46 * p, l.z]} scale={[1, p, 1]} castShadow receiveShadow>
              <boxGeometry args={[Math.max(0.2, l.w - 0.36), STOREY * 0.92, Math.max(0.2, l.d - 0.36)]} /><meshStandardMaterial color={l.col} roughness={0.55} />
            </mesh> : null)}
            {isEx ? <mesh position={[l.x, 0.105, l.z]} rotation={[-Math.PI / 2, 0, 0]} scale={[Math.max(0.001, hole), Math.max(0.001, hole), 1]}><circleGeometry args={[0.55, 40]} /><meshBasicMaterial color="#050608" toneMapped={false} /></mesh> : null}
          </group>;
        })}
        {tokOn ? <mesh position={tok} scale={1 - 0.9 * fall * fall} castShadow><sphereGeometry args={[0.36, 32, 20]} /><meshStandardMaterial color={CREAM} roughness={0.35} /></mesh> : null}
      </Stage3D>
    </div>
    {/* names on the plots: on the roofs, or off to one side with a leader where the plots are small */}
    <Svg>{lots.map((l, i) => { const [x, y] = lab(l), o = LABEL_OFF[l.name]; return o[2] ? <line key={i} x1={x} y1={y + 6} x2={x + o[0]} y2={y + o[1] + (o[1] < 0 ? 4 : -30)} stroke={rgba(C.text, 0.6)} strokeWidth={2} opacity={plotO} /> : null; })}</Svg>
    {lots.map((l, i) => { const [x0, y0] = lab(l), o = LABEL_OFF[l.name]; const isEx = l.name === 'execute';
      return <div key={i} style={{position: 'absolute', left: x0 + o[0], top: y0 + o[1], transform: 'translate(-50%, -100%)', opacity: plotO, fontFamily: mono, fontSize: 24, color: isEx ? C.teal : C.text, background: rgba('#0f1117', 0.82), borderRadius: 8, padding: '2px 10px', whiteSpace: 'nowrap'}}>{l.name}{isEx ? <span style={{fontFamily: FONT, color: C.dim, fontSize: 22}}>  (empty body)</span> : null}</div>; })}
    {/* what the request carries, and what happens to it */}
    <div style={{opacity: 1 - S.lin('saying', 10, -12)}}>
      <Say x={1340} y={300} w={500} at="given" s={32} c={CREAM}>execute is given the closure, with <span style={{fontFamily: mono, color: C.teal}}>stream</span> inside it</Say>
      <Say x={1340} y={400} w={500} at="drops" s={32} c={C.red}>and drops it, stream and all</Say>
    </div>
    {/* the saying, and why it's wrong */}
    {sayO > 0 ? <div style={{position: 'absolute', left: 1340, top: 300, width: 500, opacity: sayO, fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text, lineHeight: 1.25}}>
      <span style={{position: 'relative'}}>“if it compiles, it works”
        <span style={{position: 'absolute', left: 0, right: 0, top: '52%', height: 5, background: C.red, transformOrigin: 'left', transform: `scaleX(${strike})`}} />
      </span>
    </div> : null}
    <Say x={1340} y={430} w={500} at="isnt" d={10} s={34} c={C.red}>this compiles, and does nothing</Say>
    <Say x={1340} y={540} w={500} at="tests" s={34} c={C.green}>time to start writing tests</Say>
    {/* the build, and the request */}
    <TerminalCard x={60} y={762} s={24} at="check" cmd="cargo check" title="Terminal" lines={[
      {t: W_SIZE, at: 'comp', c: R.warn}, {t: W_F, at: 'comp', d: 4, c: R.warn}, {t: FINISHED_CUT, at: 'comp', d: 10},
    ]} />
    <Illus x={60 + 940} y={772} t="output trimmed" o={S.ease('comp', 12, 12)} />
    <TerminalCard x={1030} y={836} w={830} s={24} at="req" cmd={CURL_ROOT} title="Terminal 2" lines={[{t: CURL_RESET, at: 'reset', c: C.red}]} />
  </>);
};

// ------------------------------------------------------------------ S0405 Why not Fn? (pause)
const CL0 = {x: 400, y: 356, w: 440, h: 170};
const HCB = {x: 1100, y: 386, w: 520, h: 110};
const SLOT = {x: HCB.x + 22 + 'handle_connection('.length * 28 * 0.6 + 4, y: HCB.y + 32};
export const S0405: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const gives = smooth(S.lin('gives', 30));
  const sx = lerp(CL0.x + CL0.w / 2 - 70, SLOT.x, gives), sy = lerp(CL0.y + 62, SLOT.y, gives) - Math.sin(Math.PI * gives) * 90;
  const once = S.ease('once', 18);
  const red = S.lin('once', 8, 16);
  const e507 = E0507_HEAD + '\n   ...\n' + E0507_TAIL;
  const intro = S.ease('test', 14, 10);
  return (<>
    <div style={{opacity: dim}}>
      <H at="test">Why not Fn?</H>
      <RustCard code={FN_BOUND} x={160} y={222} s={32} at="fn" border={C.gold} hl={[{line: 0, at: 'fn', d: 10, from: 3, to: 5, color: C.gold}]} />
      <Illus x={160 + Math.round(FN_BOUND.length * 32 * 0.6 + 72) + 20} y={240} t="for example" o={S.ease('fn', 12)} />
      {/* the closure from main, holding stream */}
      <div style={{position: 'absolute', left: CL0.x, top: CL0.y, width: CL0.w, height: CL0.h, borderRadius: 18, background: '#1b1712', border: `3px solid ${red > 0 ? C.red : SPAWNED}`, opacity: intro, boxShadow: red > 0 ? `0 0 ${26 * red}px ${rgba(C.red, 0.5)}` : '0 14px 36px rgba(0,0,0,0.4)'}}>
        <div style={{position: 'absolute', left: 24, top: 12, fontFamily: mono, fontSize: 30, color: '#f5e7d6'}}>{'|| {'}</div>
        <div style={{position: 'absolute', left: 24, bottom: 12, fontFamily: mono, fontSize: 30, color: '#f5e7d6'}}>{'}'}</div>
        <div style={{position: 'absolute', left: CL0.w / 2 - 74, top: 58, width: 148, height: 54, borderRadius: 10, border: `2px dashed ${rgba(C.slate, gives)}`}} />
      </div>
      <Lab x={CL0.x} y={CL0.y + CL0.h + 12} s={26} c={C.dim} o={intro}>the closure main gives to execute</Lab>
      {/* handle_connection, which takes the stream */}
      <div style={{position: 'absolute', left: HCB.x, top: HCB.y, width: HCB.w, height: HCB.h, borderRadius: 16, background: R.code, border: `2px solid ${rgba(C.violet, 0.6)}`, opacity: S.ease('test', 14, 16)}}>
        <div style={{position: 'absolute', left: 22, top: 34, fontFamily: mono, fontSize: 28, lineHeight: '42px', whiteSpace: 'pre', color: C.blue}}>{'handle_connection('}<span style={{color: C.text}}>{'        );'}</span></div>
      </div>
      <div style={{position: 'absolute', left: sx, top: sy, width: 140, height: 46, borderRadius: 10, background: rgba(C.teal, 0.16), border: `2px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 26, color: C.teal, opacity: S.ease('test', 14, 16)}}>stream</div>
      <Svg>
        <Arrow x1={CL0.x + CL0.w + 12} y1={CL0.y + 40} x2={HCB.x - 12} y2={HCB.y + 30} at="gives" d={2} color={C.teal} w={4} bend={-40} dur={20} />
        {/* the second call: it finds the card empty */}
        <Arrow x1={150} y1={CL0.y + 85} x2={CL0.x - 12} y2={CL0.y + 85} at="once" color={red > 0 ? C.red : CREAM} w={5} dur={16} />
      </Svg>
      <Lab x={CL0.x} y={CL0.y + CL0.h + 52} s={28} c={C.red} o={red}>called again: nothing left to give</Lab>
    </div>
    <Question at="ask" y={720} w={1000}>Would main still compile with <span style={{fontFamily: mono}}>F: Fn()</span>?</Question>
    <Ring x={1600} y={800} />
    {/* the answer */}
    <div style={{opacity: after * (1 - S.lin('fits', 10))}}>
      <Say x={1000} y={230} at="no" s={48} c={C.red}>No.</Say>
    </div>
    {S.on('err') ? <div style={{opacity: after}}>
      <CompilerMessage text={e507} x={160} y={672} s={22} at="err" stagger={4} faded={[3]} />
      <Illus x={160 + Math.round(81 * 22 * 0.6 + 72) + 20} y={684} t="output trimmed" o={S.ease('err', 12, 20)} />
    </div> : null}
    <Say x={1000} y={234} at="fits" d={8} s={40} c={C.green}><span style={{fontFamily: mono}}>FnOnce</span> fits ✓</Say>
  </>);
};
