// Integration tests (2, 3); Sharing a helper.
import React from 'react';
import {C, FONT, H, Svg, Ring, useS} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Lab, Illus, Question, useGapDim} from '../motifs';
import {Defs, StageFront, Person, Guitar, MicStand, Beam, Riser, Kit, Truss, Lamp, Cable, Pedal, Tree, Tx, MONOF, mix} from '../world';
import {Verdict} from '../verdict';
import {RUN_UNIT, RUN_INT, RUN_COMMON, RUN_DOC, UNIT_FAILED, INT_FAILED, TO_RERUN, RUNNING_0, RUNNING_1, INT_OK, INT_SUM, COMMON_RS, COMMON_TEST, TREE_COMMON, TREE_MOD} from '../code';
import {Cmd} from './a';
import {PauseHead} from './b';

// ------------------------------------------------------------------ S0602 Three sections (pause)
export const S0602: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.5);
  const PY = 250, xs = [130, 790, 1450], cy = PY + 96;
  const offQ = 1 - S.lin('q', 10);
  const lit = [S.ease('unit', 10, 6), S.ease('integ', 10, 14), S.ease('doc', 10, 14)].map(v => v * offQ);
  const red0 = S.ease('ans', 10, 4), by = S.ease('nff', 30, 4), red1 = S.ease('nff', 8, 34), gr2 = S.ease('nff', 8, 44);
  const lamp = (i: number) => S.on('ans', 4) ? (i === 0 ? {lamp: C.red, on: red0} : i === 1 ? (red1 > 0 ? {lamp: C.red, on: red1} : {}) : gr2 > 0 ? {lamp: C.green, on: gr2} : {}) : lit[i] > 0.02 ? {lamp: C.green, on: lit[i]} : {};
  const seg = (a: number, b: number) => `M${a},${cy} C${a + 60},${cy + 40} ${b - 60},${cy + 40} ${b},${cy}`;
  const sg = (k: string, d = 0) => S.on(k, d) && S.f < S.at('q') ? S.lin(k, 14, d) : undefined;
  const bypass = `M62,${cy} C70,${PY + 350} 220,${PY + 372} 480,${PY + 372} S700,${PY + 340} 766,${cy + 6}`;
  const term = (x: number, w: number) => ({x, y: 660, w, s: 23});
  return (<>
    <PauseHead>Three sections</PauseHead>
    <div style={{opacity: dim}}>
      <Svg>
        <Defs />
        {/* a strip of stage floor */}
        <g opacity={S.ease('three', 14)}>
          <rect x={60} y={222} width={1800} height={412} rx={18} fill="#42332a" />{[0, 1, 2, 3].map(i => <rect key={i} x={60} y={222 + i * 103} width={1800} height={4} fill="#211813" />)}<rect x={60} y={222} width={1800} height={412} rx={18} fill="url(#w-shadeD)" opacity={0.8} />
          {/* the cable that joins them in a row */}
          <Cable d={`M60,${cy} L112,${cy}`} len={54} sig={sg('unit', -4)} /><Cable d={seg(488, 772)} len={320} sig={sg('integ')} /><Cable d={seg(1148, 1432)} len={320} sig={sg('doc')} /><Cable d={`M1808,${cy} L1860,${cy}`} len={54} />
        </g>
        {['unittests src/lib.rs', 'tests/integration_test.rs', 'Doc-tests adder'].map((n, i) => {
          const p = S.sp('three', 2 + i * 6);
          return S.on('three', 2 + i * 6) ? <g key={n} transform={`translate(0,${(1 - p) * -70})`} opacity={Math.min(1, p * 1.5)}><Pedal x={xs[i]} y={PY} c={['#3f6f8f', '#8a5a9c', '#4f7d5a'][i]} label={n} {...lamp(i)} /></g> : null;
        })}
        {/* the bypass: round the failed pedal and on */}
        {by > 0 ? <Cable d={bypass} len={1100} p={by} c="#c98f35" lit={0} w={14} /> : null}
        {by > 0.95 ? <g><path d={seg(1148, 1432)} fill="none" stroke={C.gold} strokeWidth={5} opacity={gr2} strokeLinecap="round" /></g> : null}
      </Svg>
    </div>
    <Question at="q" x={100} y={102} w={1480}>A unit test fails. Does the integration test run?</Question>
    <Ring x={960} y={800} />
    {/* the whole report, one header per section */}
    <TerminalCard x={480} y={690} w={960} s={28} at="three" d={10} out="q" cmd="cargo test" lines={[{t: RUN_UNIT, at: 'unit', d: 4}, {t: RUN_INT, at: 'integ', d: 12}, {t: RUN_DOC, at: 'doc', d: 12}]}>
      <Illus x={734} y={8} t="output trimmed" />
    </TerminalCard>
    {/* the cut-off report */}
    <TerminalCard {...term(60, 860)} at="ans" cmd="cargo test" lines={[{t: RUN_UNIT, at: 'ans', d: 22}, {t: UNIT_FAILED, at: 'ans', d: 28, c: C.red}, {t: TO_RERUN, at: 'ans', d: 34, c: C.red}]} />
    {S.on('miss') ? <div style={{position: 'absolute', left: 92, top: 908, opacity: S.ease('miss', 14, 40), fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>no line for the integration tests, none for the docs</div> : null}
    <Illus x={694} y={668} t="output trimmed" o={S.ease('ans', 10, 30)} />
    <TerminalCard {...term(1000, 860)} at="flag" cmd="cargo test --no-fail-fast" cmdAt="nff" lines={[RUN_UNIT, UNIT_FAILED, RUN_INT, INT_FAILED, RUN_DOC, RUNNING_0].map((t, i) => ({t, at: 'nff', d: 46 + i * 4, c: /FAILED/.test(t) ? C.red : undefined}))} />
    <Illus x={1634} y={668} t="output trimmed" o={S.ease('nff', 10, 50)} />
    <Lab x={1436} y={868} s={22} c={C.dim} wt={600} o={S.ease('nff', 10, 66)}>(it runs the same buggy code)</Lab>
  </>);
};

// ------------------------------------------------------------------ S0603 One file at a time
export const S0603: React.FC = () => {
  const S = useS();
  const lx = [560, 1330, 1640], names = ['api_test.rs', 'integration_test.rs', 'cli_test.rs'];
  const TX = 880, TY = 560, w = 940, s = 25, lh = 37.5;
  const swing = S.on('name') ? S.sp('name', 0, {damping: 9, stiffness: 60}) : 0;
  const on = S.ease('name', 12, 14);
  const nar = S.ease('line', 22, 6);
  const second = S.on('fn', 10);
  const y0 = mix(TY + 4, TY + 68 + lh * 5 - 2, nar), y1 = mix(TY + 90 + 6 * lh, TY + 68 + lh * 6 + 2, nar);
  const ly = 222 + 56 + 74 + 66; // the lens
  const left = mix(TX - 10, TX + 18, nar), right = mix(TX + w + 10, TX + 32 + 24 * 15 + 14, nar);
  const cmd = (y: number, k: string, t: React.ReactNode, wide: boolean, o: number) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: 60, top: y, width: 760, height: 160, opacity: o, transform: `translateX(${(1 - o) * -40}px)`}}>
      <Cmd x={0} y={0} w={760} s={30} t={t} hot={(k === 'test') === !second ? 1 : 0} />
      <svg width={760} height={90} style={{position: 'absolute', left: 0, top: 72}}><Defs /><polygon points={wide ? '50,10 74,10 112,74 12,74' : '58,10 66,10 72,74 52,74'} fill={C.gold} opacity={0.75} /><rect x={40} y={2} width={44} height={10} rx={4} fill="#767e8e" /><Tx x={136} y={54} s={30} a="start" c={C.dim}>{wide ? 'one file' : 'one function, wherever it is'}</Tx></svg>
    </div>);
  return (<>
    <H at="every">One file at a time</H>
    <Svg>
      <Defs />
      <g opacity={S.ease('every', 12)}><Truss x={60} y={222} w={1800} /></g>
      {lx.map((x, i) => { const p = S.sp('every', 4 + i * 6); return S.on('every', 4 + i * 6) ? <g key={x} transform={`translate(0,${(1 - p) * -60})`} opacity={Math.min(1, p * 1.4)}><Lamp x={x} y={278} a={i === 1 ? mix(-52, 0, swing) : [40, 0, 46][i]} on={i === 1 ? on : 0} /></g> : null; })}
      {lx.map((x, i) => <g key={x} opacity={S.ease('every', 10, 16 + i * 6)}><rect x={x - names[i].length * 7.2 - 16} y={i === 1 ? 232 : 232} width={names[i].length * 14.4 + 32} height={38} rx={7} fill="#101216" stroke={i === 1 && on > 0 ? C.gold : '#4c5361'} strokeWidth={2} /><Tx x={x} y={259} s={24} mono c={i === 1 && on > 0 ? C.gold : C.dim}>{names[i]}</Tx></g>)}
    </Svg>
    <Illus x={1690} y={150} t="for example" o={S.ease('every', 10)} />
    {cmd(560, 'test', <>cargo test <b style={{color: C.gold}}>--test integration_test</b></>, true, S.ease('test', 14))}
    {cmd(770, 'fn', <>cargo test <b style={{color: C.gold}}>it_adds_two</b></>, false, S.ease('fn', 14))}
    {S.on('every') ? <TerminalCard x={TX} y={TY} w={w} s={s} at="test" cmd={second ? 'cargo test it_adds_two' : 'cargo test --test integration_test'} cmdAt={second ? 'fn' : 'test'} rows={6}
      lines={second ? [{t: RUN_UNIT, at: 'fn', d: 44}, {t: RUNNING_0, at: 'fn', d: 46}, {t: RUN_INT, at: 'fn', d: 48}, {t: RUNNING_1, at: 'fn', d: 50}, {t: INT_OK, at: 'fn', d: 52, c: C.green}]
        : [{t: RUN_INT, at: 'name', d: 16}, {t: RUNNING_1, at: 'name', d: 20}, {t: INT_OK, at: 'name', d: 24, c: C.green}, {t: INT_SUM, at: 'name', d: 30}]}>
      <div style={{position: 'absolute', left: left - TX, width: right - left, top: y0 - TY, height: y1 - y0, background: 'rgba(255,233,180,0.13)', borderRadius: 10, opacity: on, boxShadow: '0 0 34px rgba(255,225,160,0.14)'}} />
    </TerminalCard> : null}
    <Svg style={{mixBlendMode: 'screen'}}>
      {/* the light on the report */}
      {on > 0 ? <g opacity={on}>
        <polygon points={`${lx[1] - 44},${ly} ${lx[1] + 44},${ly} ${right},${y0} ${left},${y0}`} fill="url(#w-beam)" opacity={0.9} />
      </g> : null}
    </Svg>
    {S.on('name') ? <Illus x={TX + w - 226} y={TY + 8} t="output trimmed" o={S.ease('name', 10, 20)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0701 A section with nothing in it
export const S0701: React.FC = () => {
  const S = useS();
  const SY = 222, SH = 452, top = 560;
  const roll = S.on('new') ? S.sp('new', 2, {damping: 18, stiffness: 46}) : 0;
  const spread = S.on('new') ? S.ease('new', 24) : 0;
  const xL = mix(560, 360, spread), xR = mix(1360, 1560, spread), sway = Math.sin(S.f / 7);
  const zero = S.ease('zero', 12);
  return (<>
    <H at="need">A section with nothing in it</H>
    <Svg>
      <Defs />
      <StageFront x={60} y={SY} w={1800} h={SH} fl={120} dark={0.25}>
        <Beam x1={xL} y1={SY} x2={xL} y2={top - 6} w1={44} w2={420} o={0.5} /><Beam x1={xR} y1={SY} x2={xR} y2={top - 6} w1={44} w2={420} o={0.5} />
        {roll > 0.5 ? <Beam x1={960} y1={SY} x2={960} y2={top - 6} w1={50} w2={430} o={(roll - 0.5) * 2 * (0.75 + 0.25 * zero)} /> : null}
        <Riser x={xL} y={top} w={500} h={70} name="unittests src/lib.rs" nameS={26} lit={0.6} />
        <Person x={xL} y={top - 8} s={0.66} c={C.teal} hat="#33506b" lh={[-64, -232 - 14 * sway]} rh={[64, -232 + 14 * sway]} /><Kit x={xL} y={top - 8} s={0.86} />
        <Riser x={xR} y={top} w={500} h={70} name="tests/integration_test.rs" nameS={26} lit={0.6} />
        <MicStand x={xR + 92} y={top - 8} h={316} s={0.72} tilt={0} /><Person x={xR - 16} y={top - 8} s={0.74} c={C.violet} skin="#dcb08c" hair="#6b4426" lh={[-96, -236]} rh={[44 + 5 * sway, -206 + 6 * sway]} lb={-1} front={<Guitar />} />
        {roll > 0 ? <g transform={`translate(0,${(1 - roll) * 560})`}>
          <Riser x={960} y={top} w={500} h={70} name="tests/common.rs" nameS={26} lit={1} roll={(1 - roll) * -500} c={C.gold} />
          <MicStand x={820} y={top - 12} h={300} s={0.72} /><MicStand x={1100} y={top - 12} h={300} s={0.72} />
          {/* a stool with nobody on it */}
          <path d="M926,540 L938,470 M994,540 L982,470 M932,510 L988,510" stroke="#8b93a3" strokeWidth={7} strokeLinecap="round" /><ellipse cx={960} cy={466} rx={46} ry={12} fill="#7c2f33" /><ellipse cx={960} cy={462} rx={46} ry={12} fill="#9c4247" />
        </g> : null}
      </StageFront>
    </Svg>
    <RustCard x={60} y={706} s={24} at="put" title="tests/common.rs" code={COMMON_RS} />
    <TerminalCard x={1070} y={706} w={790} s={25} at="new" d={8} cmd="" lines={[RUN_UNIT, {t: RUN_COMMON, at: 'run', c: C.gold}, {t: RUNNING_0, at: 'zero', c: C.gold}, {t: RUN_INT, at: 'zero', d: 22}]} />
    <Illus x={1634} y={714} t="output trimmed" o={S.ease('new', 10, 12)} />
    {S.on('why') ? <div style={{position: 'absolute', left: 64, top: 934, opacity: S.ease('why', 12), fontFamily: FONT, fontSize: 30, fontWeight: 700}}>every file in <span style={{fontFamily: MONOF, color: C.gold}}>tests/</span> counts as a test file</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0702 tests/common/mod.rs
export const S0702: React.FC = () => {
  const S = useS();
  const TX = 80, TY = 226, ts = 33, r = (i: number) => TY + i * ts * 1.5;
  const mv = S.ease('move', 26, 8), away = S.ease('gone', 40);
  const SX = 800, SW = 1060, SY = 222, SH = 640, top = 690;
  const ready = S.ease('call', 20, 4);
  const CX = 60, CY = 470, cs = 23, g = rustGeom(CX, CY, cs, 'tests/integration_test.rs');
  const after = TREE_MOD.split('\n');
  const line = (t: string, x: number, y: number, c: string, o = 1) => <div style={{position: 'absolute', left: x, top: y, height: ts * 1.5, lineHeight: `${ts * 1.5}px`, fontFamily: MONOF, fontSize: ts, fontWeight: 700, whiteSpace: 'pre', color: c, opacity: o}}>{t}</div>;
  const cw = ts * 0.6, sway = Math.sin(S.f / 7);
  const bx = 1330, by = mix(top, 500, away), bs = mix(0.86, 0.6, away);
  return (<>
    <H at="move">Into a folder</H>
    {/* the tree: the file drops a level into common/ and is renamed */}
    {mv <= 0 ? <Tree t={TREE_COMMON} x={TX} y={TY} s={ts} p={() => 1} color={l => l === 'tests' ? C.gold : l === 'common.rs' ? C.gold : undefined} /> : <>
      {after.map((l, i) => { const m = /^([│├└─ ]*)(.*)$/.exec(l)!; return <React.Fragment key={i}>{line(m[1], TX, r(i), '#767e8e', i < 1 ? 1 : mv)}{i !== 2 ? line(m[2], TX + m[1].length * cw, r(i === 3 ? mix(2, 3, mv) : i), i === 0 || i === 1 ? C.gold : C.text, i === 1 ? mv : 1) : null}</React.Fragment>; })}
      {line(mv > 0.5 ? 'mod.rs' : 'common.rs', TX + mix(8, 12, mv) * cw, mix(r(1), r(2), mv), C.gold)}
    </>}
    <div style={{opacity: S.ease('move', 12)}}>
      <Svg>
        <Defs />
        <StageFront x={SX} y={SY} w={SW} h={SH} fl={240} dark={0.2}>
          <Beam x1={1060} y1={SY} x2={1060} y2={top - 6} w1={40} w2={340} o={0.5} /><Beam x1={1610} y1={SY} x2={1610} y2={top - 6} w1={40} w2={340} o={0.5} />
          {/* the backline: amps and cases at the rear */}
          {[[1150, 116, 120], [1276, 96, 96], [1486, 120, 130], [1400, 74, 84]].map(([x, w, h], i) => <g key={i} transform={`translate(${x},${600 - h})`}><rect width={w} height={h} rx={6} fill="#23201f" stroke="#4c4440" strokeWidth={3} /><rect x={8} y={26} width={w - 16} height={h - 34} fill="url(#w-cloth)" opacity={0.55} />{[0, 1, 2].map(k => <circle key={k} cx={18 + k * 16} cy={14} r={5} fill="#8b93a3" />)}</g>)}
          {/* the empty riser goes to the back */}
          <g transform={`translate(${bx},${by}) scale(${bs})`} style={{filter: `brightness(${1 - 0.5 * away})`}}>
            <Riser x={0} y={0} w={360} h={64} name={mv > 0.5 ? 'common/mod.rs' : 'tests/common.rs'} nameS={26} lit={1 - away} roll={away * 420} c={C.gold} />
            <path d="M-34,-20 L-22,-90 M34,-20 L22,-90 M-28,-50 L28,-50" stroke="#8b93a3" strokeWidth={7} strokeLinecap="round" /><ellipse cx={0} cy={-96} rx={46} ry={12} fill="#9c4247" />
          </g>
          <Riser x={1060} y={top} w={400} h={64} name="unittests src/lib.rs" nameS={23} lit={0.6} />
          <Person x={1060} y={top - 8} s={0.74} c={C.teal} hat="#33506b" lh={[-64, -232 - 14 * sway]} rh={[64, -232 + 14 * sway]} /><Kit x={1060} y={top - 8} s={0.96} />
          <Riser x={1620} y={top} w={420} h={64} name="tests/integration_test.rs" nameS={23} lit={0.6} />
          {/* the line from the backline to the test that needs it */}
          <Cable d="M1330,540 C1330,640 1430,662 1540,656 S1640,630 1640,556" len={470} p={ready} c="#c98f35" w={12} />
          <Person x={1610} y={top - 8} s={0.84} c={C.violet} skin="#dcb08c" hair="#6b4426" lh={[-96, -236]} rh={[44 + 5 * sway, -206 + 6 * sway]} lb={-1} front={<Guitar />} />
        </StageFront>
      </Svg>
    </div>
    <RustCard x={CX} y={CY} w={680} s={cs} at="mod" title="tests/integration_test.rs" code={COMMON_TEST} hl={[{line: 2, at: 'mod', d: 6, from: 0, to: 11, color: C.gold}, {line: 6, at: 'call', from: 4, to: 20, color: C.gold}]} />
    <Verdict x={CX + 680} y={g.lineY(5)} v="ok" at="call" d={26} s={0.62} />
    {S.on('old') ? <div style={{position: 'absolute', left: 800, top: 888, width: 1060, opacity: S.ease('old', 14), fontFamily: FONT, fontSize: 32, fontWeight: 700, lineHeight: 1.35}}><span style={{fontFamily: MONOF, color: C.gold}}>common/mod.rs</span> is the older way to name a module's file. <span style={{opacity: S.ease('old', 14, 90)}}>Here it's what you want.</span></div> : null}
  </>);
};
