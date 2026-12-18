// Code space, second half (S0106 to S0109).
import React from 'react';
import * as d3 from 'd3';
import {C, FONT, H, HAND, MONO, Svg, rgba, useS, In, T, Ring} from '../kit';
import {Illus} from '../fx';
import {V, n} from '../values';
import {Bullets, Code, Lab, Pane, clamp01, ez, lerp, li, since, smooth, win} from '../motifs';
import {KScale, LidPocket, Pouch, Sachet, Shaker, Spoon, Tin, STROKE} from '../world';

// ================================================================ S0106 The tin and the pouch
export const S0106: React.FC = () => {
  const S = useS();
  const SX = 740, SY = 790, ZOOM = 1.4;
  const zx = (x: number) => SX + (x - SX) * ZOOM, zy = (y: number) => 905 + (y - 905) * ZOOM;
  const lid = ez(S, 'printf', 18);
  const cook = ez(S, 'printf', 26, 10);
  // the spoon: out of the tin, into the pouch; then the tin off the scale and the pouch on
  const spoonT = smooth(clamp01(since(S, 'log') / 30));
  const swap = smooth(clamp01((since(S, 'log') - 34) / 30));
  const tinX = lerp(SX, SX - 300, swap), tinY = lerp(SY - 30, 875, swap) - Math.sin(Math.PI * swap) * 60;
  const pouchX = lerp(SX + 460, SX, swap), pouchY = lerp(840, SY - 48, swap) - Math.sin(Math.PI * swap) * 80;
  const spoonX = lerp(SX + 40, pouchX, spoonT), spoonY = lerp(SY - 250, pouchY - 30, spoonT) - Math.sin(Math.PI * spoonT) * 90;
  const bar = lerp(0.95, 0.12, swap);
  const dust = (x: number, y: number, w: number, k: string) => Array.from({length: 14}, (_, i) => <circle key={k + i} cx={x + ((i * 37) % w) - w / 2} cy={y + ((i * 13) % 18) - 9} r={2.2} fill="#cfc7b2" opacity={0.55} />);
  return <>
    <H>Swap the heavy tin</H>
    <Svg><g transform={`translate(${SX},905) scale(${ZOOM}) translate(${-SX},-905)`}>
      <line x1={200} x2={1100} y1={905} y2={905} stroke="#2e3a35" strokeWidth={4} />
      <KScale x={SX} y={SY} s={1.15} value={null} bar={bar} />
      {/* the nested cook set inside the tin: everything dusty but one small spoon */}
      {cook > 0 && swap < 1 ? <g opacity={cook * (1 - swap)} transform={`translate(${tinX - SX},${tinY - SY + 30})`}>
        {[0, 1, 2].map(i => { const w = 190 - i * 44, y = SY - 150 - i * 46 * cook; return <g key={i}>
          <path d={`M ${SX - w / 2} ${y} L ${SX - w / 2 + 8} ${y + 70} L ${SX + w / 2 - 8} ${y + 70} L ${SX + w / 2} ${y} Z`} fill="#8f8a7c" stroke={STROKE} strokeWidth={3} />
          <ellipse cx={SX} cy={y} rx={w / 2} ry={12} fill="#a39d8d" stroke={STROKE} strokeWidth={3} />
          {dust(SX, y + 30, w - 30, 'd' + i)}
        </g>; })}
        <rect x={SX + 70} y={SY - 270} width={14} height={70} rx={6} fill="#8f8a7c" stroke={STROKE} strokeWidth={2} transform={`rotate(20 ${SX + 77} ${SY - 235})`} />
      </g> : null}
      <Tin x={tinX} y={tinY} s={1} lid={lid} label="printf" />
      <Pouch x={pouchX} y={pouchY} w={210} h={110} c="#d9cfa8" label="Log(str, num)" ls={24} o={ez(S, 'log', 14)} />
      {cook > 0 ? <Spoon x={spoonX} y={spoonY} s={1.2} a={lerp(-20, 30, spoonT)} o={spoonT >= 1 ? 0 : 1} /> : null}
    </g></Svg>
    {cook > 0.6 && spoonT <= 0 ? <Lab x={zx(SX + 80)} y={zy(SY - 290)} s={26} c={C.paper} o={clamp01((cook - 0.6) * 3)} hand>the only thing ever used</Lab> : null}
    <Bullets x={1200} y={300} w={640} s={27} gap={22} items={[
      {at: 'log', t: <><span style={{fontFamily: MONO}}>printf</span> → <span style={{fontFamily: MONO}}>Log(str)</span>, <span style={{fontFamily: MONO}}>LogWithNum(str, num)</span></>},
      {at: 'fixed', t: 'floating point → fixed point'},
      {at: 'own', t: 'a library function → your own few lines'},
      {at: 'std', t: 'but well-tested libraries usually beat home-made ones', c: C.orange},
    ]} />
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ shared: the meal bags and the salt
const BX = [560, 800, 1040];
const MealBag: React.FC<{x: number; y: number; s?: number; i: number; o?: number}> = ({x, y, s = 1, i, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-80} y={-60} width={160} height={120} rx={12} fill={rgba('#e8e0c8', 0.9)} stroke={STROKE} strokeWidth={3} />
    <rect x={-80} y={-60} width={160} height={18} rx={6} fill="#c0b89e" stroke={STROKE} strokeWidth={2} />
    <text x={0} y={12} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={28} fill="#5a4a32">meal {i + 1}</text>
  </g>
);
const MAC = '#e6b980', FUN = '#9cc9c0';

// ================================================================ S0107 Salt for every meal (pause)
const MIN3 = '#define min3(x, y, z) (((x)<(y))?(((x)<(z))?(x):(z)):(((y)<(z))?(y):(z)))';
export const S0107: React.FC = () => {
  const S = useS();
  const MY = 480, FY = 720;
  return <>
    <H>Pause: function or macro?</H>
    <Code x={100} y={230} w={1720} s={26} code={MIN3} at="t0" hl={[{at: 'macro', a: 0}]} />
    <Svg>
      {/* top row: a space for its own sachet in every bag (the macro) */}
      <g opacity={ez(S, 'macro', 16)}>
        {BX.map((x, i) => <g key={i}><MealBag x={x} y={MY} s={1.2} i={i} /><Sachet x={x + 55} y={MY + 36} s={1.4} ghost /></g>)}
      </g>
      {/* bottom row: one shaker in the lid pocket, a cord ready for each bag (the function) */}
      <g opacity={ez(S, 'func', 16)}>
        <LidPocket x={300} y={FY} s={1.2}><Shaker x={0} y={-6} s={1.1} /></LidPocket>
        {BX.map((x, i) => <g key={i}><MealBag x={x} y={FY} s={1.2} i={i} /><path d={`M 330 ${FY - 36} Q ${(330 + x) / 2} ${FY - 130 - i * 14} ${x - 70} ${FY - 64}`} fill="none" stroke="#d8c690" strokeWidth={2.5} strokeDasharray="4 8" opacity={0.45} /></g>)}
      </g>
      {S.on('q') ? <text x={1215} y={FY - 70} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={150} fill={C.orange} opacity={li(S, 'q', 12)}>?</text> : null}
    </Svg>
    <Lab x={110} y={MY} s={30} c={MAC} o={ez(S, 'macro', 16)} style={{fontWeight: 800}}>macro</Lab>
    <Lab x={110} y={FY - 110} s={30} c={FUN} o={ez(S, 'func', 16)} style={{fontWeight: 800}}>function</Lab>
    <Pane at="m76" x={1330} y={400} w={500} s={27}><b style={{color: MAC}}>macro</b>: about 76 B for each use</Pane>
    <Pane at="f20" x={1330} y={540} w={500} s={27}><b style={{color: FUN}}>function</b>: 20 B for one call, then about 40 B for each call after</Pane>
    <Pane at="q" x={100} y={870} w={1100} s={32} c={C.orange}>From how many calls is the function smaller?</Pane>
    <Ring x={1600} y={830} />
    <Illus x={1330} y={968} />
  </>;
};

// ================================================================ S0108 Three meals in
export const S0108: React.FC = () => {
  const S = useS();
  const M = V.macros;
  const MY = 290, FY = 455, bs = 0.78;
  const calls = ['one', 'two', 'grow'];
  const k = calls.filter(c => S.on(c)).length; // calls made so far
  const at = (i: number) => S.at(calls[i]);
  // the chart: lines drawn call by call
  const cx = d3.scaleLinear([1, 3], [220, 840]), cy = d3.scaleLinear([-50, 160], [905, 640]);
  const pathTo = (vals: number[], p: number) => {
    const pts = vals.map((v, i) => [cx(i + 1), cy(v)]);
    const segs = Math.max(0, p * (vals.length - 1));
    const out = [pts[0]];
    for (let i = 1; i < vals.length; i++) { const t = clamp01(segs - (i - 1)); if (t <= 0) break; out.push([lerp(pts[i - 1][0], pts[i][0], t), lerp(pts[i - 1][1], pts[i][1], t)]); }
    return 'M' + out.map(q => q.join(',')).join('L');
  };
  const lineP = S.on('grow') ? 0.5 + 0.5 * ez(S, 'grow', 24) : S.on('two') ? 0.5 * ez(S, 'two', 24) : 0;
  const osP = ez(S, 'os', 50);
  const reading = (vals: number[]) => k ? vals[k - 1] : null;
  const row = (label: string, vals: number[], c: string, on: number, dashed?: boolean) => <div style={{display: 'flex', gap: 0, opacity: on, whiteSpace: 'nowrap'}}>
    <span style={{width: 190, color: c, fontWeight: 800}}>{label}</span>
    {vals.map((v, i) => <span key={i} style={{width: 110, textAlign: 'right', fontFamily: MONO, color: (dashed ? osP > 0.3 + i * 0.2 : k > i) ? C.text : 'transparent'}}>{v.toLocaleString('en-US').replace('-', '−')}</span>)}
  </div>;
  return <>
    <H>Answer: two</H>
    <Svg>
      {BX.map((x, i) => <g key={i}><MealBag x={x} y={MY} s={bs} i={i} />
        {S.on(calls[i]) ? <Sachet x={x + 36} y={MY + 22 - (1 - ez(S, calls[i], 14)) * 80} s={1.1} /> : <Sachet x={x + 36} y={MY + 22} s={1.1} ghost />}</g>)}
      <LidPocket x={300} y={FY} s={0.8}><Shaker x={0} y={-6} s={1.1} /></LidPocket>
      {BX.map((x, i) => <g key={i}><MealBag x={x} y={FY} s={bs} i={i} />
        {S.on(calls[i]) ? <path d={`M 316 ${FY - 30} Q ${(316 + x) / 2} ${FY - 110 - i * 14} ${x - 50} ${FY - 40}`} fill="none" stroke="#e9d9a2" strokeWidth={3.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ez(S, calls[i], 16)} /> : null}</g>)}
      <KScale x={1290} y={MY - 40} s={0.62} value={reading(M.macro)} />
      <KScale x={1290} y={FY - 40} s={0.62} value={reading(M.function)} />
      {/* the chart */}
      <g opacity={ez(S, 'one', 14)}>
        <line x1={cx(1) - 40} x2={cx(3) + 30} y1={cy(0)} y2={cy(0)} stroke={C.line} strokeWidth={3} />
        <line x1={cx(1) - 40} x2={cx(1) - 40} y1={cy(160)} y2={cy(-50)} stroke={C.line} strokeWidth={3} />
        {[1, 2, 3].map(c => <text key={c} x={cx(c)} y={cy(-50) + 30} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={C.dim}>{c}</text>)}
        <text x={cx(2)} y={cy(-50) + 62} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>calls</text>
        {[0, 100].map(v => <text key={v} x={cx(1) - 52} y={cy(v) + 8} textAnchor="end" fontFamily={MONO} fontSize={20} fill={C.dim}>{v}</text>)}
        <path d={pathTo(M.macro, lineP)} fill="none" stroke={MAC} strokeWidth={6} strokeLinecap="round" />
        <path d={pathTo(M.function, lineP)} fill="none" stroke={FUN} strokeWidth={6} strokeLinecap="round" />
        {M.macro.map((v: number, i: number) => k > i ? <circle key={'m' + i} cx={cx(i + 1)} cy={cy(v)} r={8} fill={MAC} /> : null)}
        {M.function.map((v: number, i: number) => k > i ? <circle key={'f' + i} cx={cx(i + 1)} cy={cy(v)} r={8} fill={FUN} /> : null)}
        {osP > 0 ? <g opacity={clamp01(osP * 2)}>
          <path d={pathTo(M['macro -Os'], osP)} fill="none" stroke={MAC} strokeWidth={5} strokeDasharray="12 10" />
          <path d={pathTo(M['function -Os'], osP)} fill="none" stroke={FUN} strokeWidth={5} strokeDasharray="12 10" />
        </g> : null}
      </g>
    </Svg>
    <Lab x={110} y={MY} s={28} c={MAC} style={{fontWeight: 800}}>macro</Lab>
    <Lab x={110} y={FY - 90} s={28} c={FUN} style={{fontWeight: 800}}>function</Lab>
    {S.on('two', 20) ? <Lab x={cx(2) + 24} y={cy(68) + 2} s={22} c={C.paper} o={li(S, 'two', 12, 20)} bg>76 against 60</Lab> : null}
    {osP > 0.5 ? <Lab x={cx(1) + 10} y={cy(150)} s={20} c={C.dim} o={clamp01((osP - 0.5) * 3)}>dashed: size-optimised</Lab> : null}
    <In at="one" x={990} y={600} w={850}>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.text, background: 'rgba(12,17,15,0.85)', border: `1.5px solid ${rgba(C.dim, 0.3)}`, borderRadius: 12, padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: 6}}>
        <div style={{color: C.dim, fontSize: 22, whiteSpace: 'nowrap'}}>bytes added compared with writing it out by hand</div>
        <div style={{display: 'flex', whiteSpace: 'nowrap', color: C.dim, fontSize: 22}}><span style={{width: 190}}>calls</span>{[1, 2, 3].map(c => <span key={c} style={{width: 110, textAlign: 'right', fontFamily: MONO}}>{c}</span>)}</div>
        {row('macro', M.macro, MAC, 1)}
        {row('function', M.function, FUN, 1)}
        <div style={{color: C.dim, fontSize: 22, marginTop: 4, opacity: osP > 0 ? 1 : 0, whiteSpace: 'nowrap'}}>with size optimisation</div>
        {row('macro', M['macro -Os'], MAC, osP > 0 ? 1 : 0, true)}
        {row('function', M['function -Os'], FUN, osP > 0 ? 1 : 0, true)}
      </div>
    </In>
    <Pane at="typed" x={990} y={930} w={850} s={24} style={{padding: '6px 16px'}}>equal at one call, function smaller from two</Pane>
    <Illus x={1700} y={180} />
  </>;
};

// ================================================================ S0109 The switch in the gutter
const LOGCODE = `#define MOTOR_LOG 1  // 0 compiles this file's logging out
#if MOTOR_LOG
#define Log(level, str)             Log(eMotorLog, (level), (str))
#define LogWithNum(level, str, num) LogWithNum(eMotorLog, (level), (str), (num))
#else
#define Log(level, str)
#define LogWithNum(level, str, num)
#endif`;
// a long file of motor code, as a miniature: which lines are Log calls (with their strings), and how long each is
const MOTOR = Array.from({length: 26}, (_, i) => ({log: [2, 6, 9, 14, 18, 23].includes(i), w: 120 + ((i * 53) % 170), ind: (i % 5 === 0 ? 0 : i % 3 === 0 ? 2 : 1)}));
const NOTES = [{n: '#17', t: 'motor started'}, {n: '#42', t: 'speed too high'}, {n: '#43', t: 'stalled: stopping'}];
export const S0109: React.FC = () => {
  const S = useS();
  const flip = ez(S, 'switch', 12, 14);
  const gone = ez(S, 'zero', 30);
  const swapP = ez(S, 'num', 26);
  const lines = ez(S, 'script', 30);
  const FX = 1500, FY0 = 236, FL = 14;
  return <>
    <H>Leave the notes at home</H>
    <Code x={100} y={236} w={1330} s={26} code={LOGCODE} at="t0" hl={[{at: 'switch', a: 0}, {at: 'zero', a: 4, b: 6}]} />
    {/* the toggle in the gutter */}
    <svg width={80} height={60} style={{position: 'absolute', left: 14, top: 236 + 12 + 2}}>
      <rect x={6} y={8} width={60} height={32} rx={16} fill={flip > 0.5 ? '#3a413c' : rgba(C.orange, 0.85)} stroke={STROKE} strokeWidth={2.5} opacity={ez(S, 'switch', 10)} />
      <circle cx={lerp(50, 22, flip)} cy={24} r={12} fill={C.paper} stroke={STROKE} strokeWidth={2} opacity={ez(S, 'switch', 10)} />
    </svg>
    {S.on('switch') ? <Lab x={46} y={236 + 76} s={24} c={C.orange} anchor="m" mono o={ez(S, 'switch', 10)}>{flip > 0.5 ? '0' : '1'}</Lab> : null}
    {/* a long file of motor code: the Log lines grey to nothing; the lines around them stay */}
    <div style={{position: 'absolute', left: FX - 20, top: FY0 - 16, width: 380, height: MOTOR.length * FL + 32, background: 'rgba(13,18,16,0.94)', border: '2px solid #3c4843', borderRadius: 12, opacity: ez(S, 'compile', 14)}} />
    <Svg>
      <g opacity={ez(S, 'compile', 14)}>
        {MOTOR.map((m, i) => {
          const y = FY0 + i * FL;
          if (m.log) return <g key={i} opacity={1 - gone}>
            <rect x={FX + m.ind * 18} y={y} width={40} height={7} rx={3} fill="#f3d9a4" />
            <rect x={FX + m.ind * 18 + 46} y={y} width={m.w * 0.9} height={7} rx={3} fill="#d9c87e" />
          </g>;
          return <rect key={i} x={FX + m.ind * 18} y={y} width={m.w} height={7} rx={3} fill={i % 4 === 1 ? '#e6b980' : '#9cc9c0'} opacity={0.75} />;
        })}
      </g>
      <KScale x={1670} y={680} s={0.72} value={null} bar={lerp(0.95, 0.55, gone)} o={ez(S, 'compile', 14)} />
      {/* the trail notes: a thick wad, swapped for a slim card of numbers; the full notes stay pinned at home */}
      {swapP < 1 ? <g opacity={(1 - swapP) * ez(S, 't0', 12)} transform={`translate(${-swapP * 60},${swapP * 40})`}>
        {Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${150 + i * 2},${660 + i * 9}) rotate(${(i % 3 - 1) * 2})`}>
          <rect width={300} height={200} rx={6} fill={i % 2 ? '#e9e0c9' : C.paper} stroke="#b6a986" strokeWidth={1.5} />
          {i === 8 ? [0, 1, 2, 3, 4].map(k => <path key={k} d={`M 20 ${36 + k * 32} q 30 -10 60 0 t 60 0 t 60 0 t 60 0`} fill="none" stroke="#3a4a7a" strokeWidth={3} />) : null}
        </g>)}
      </g> : null}
      {swapP > 0 ? <g opacity={swapP}>
        <rect x={170} y={700} width={230} height={150} rx={8} fill={C.paper} stroke={STROKE} strokeWidth={2.5} transform="rotate(-2 285 775)" />
        {NOTES.map((no, i) => <text key={i} x={200} y={748 + i * 40} fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.ink}>{no.n}</text>)}
        {/* the board at home */}
        <rect x={620} y={640} width={680} height={290} rx={10} fill="#5b4632" stroke={STROKE} strokeWidth={4} />
        <rect x={634} y={654} width={652} height={262} rx={6} fill="#7a6045" />
        {NOTES.map((no, i) => <g key={i} transform={`translate(${660 + i * 212},${690 + (i % 2) * 40}) rotate(${(i - 1) * 3})`}>
          <rect width={190} height={120} rx={4} fill={C.paper} />
          <circle cx={95} cy={10} r={8} fill={C.red} stroke={STROKE} strokeWidth={2} />
          <text x={14} y={52} fontFamily={MONO} fontWeight={700} fontSize={22} fill={C.ink}>{no.n}</text>
          <text x={14} y={90} fontFamily={HAND} fontWeight={700} fontSize={22} fill="#3a4a7a">{no.t}</text>
        </g>)}
        {NOTES.map((_, i) => lines > i / 3 ? <path key={i} d={`M 290 ${738 + i * 40} C 480 ${730 + i * 40}, 520 ${720 + i * 30}, ${672 + i * 212} ${730 + (i % 2) * 40}`} fill="none" stroke={C.paper} strokeWidth={3} strokeDasharray="3 8" strokeLinecap="round" opacity={clamp01((lines - i / 3) * 3)} /> : null)}
      </g> : null}
    </Svg>
    {swapP > 0 ? <Lab x={960} y={958} s={24} c={C.dim} anchor="m" o={swapP} hand>at home</Lab> : null}
    <Bullets x={1340} y={800} w={500} s={24} gap={12} items={[
      {at: 'script', t: 'or: a number for each message, turned back into words by a script'},
      {at: 'ask', t: 'other constants: compute them? compress them? store them elsewhere?'},
    ]} />
    <Illus x={100} y={968} />
  </>;
};
