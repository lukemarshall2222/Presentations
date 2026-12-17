// Chapter 4 (first half): the strategy buttons, the language, the default levels, the pause.
import React from 'react';
import {C, FONT, MONO, In, H, Svg, Arrow, Ring, rgba, useS, interpolate, CL, rnd} from '../kit';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {Fx, Illus, GoalChip, W, Lb, lerp, clamp01, mix, MiniRings, RingIntro, Card2, lineMid} from './_shared';
import {L2} from '../model';

/** The source's long parallel lines, wrapped after a bar as the source itself wraps them. */
export const wrap = (src: string) => src.split('\n').map(l => l.length > 50 ? l.replace(/ \| (?=[^|]*$)/, ' |\n  ') : l).join('\n');

// ---------------------------------------------------------------- S0401 The buttons
const BTN: [string, string, string, number][] = [
  ['Split VC', 'bar', 'one split, then stop', 70], ['Auto level 0', 'l0', 'few provers · short', 0], ['Auto level 1', 'l1', 'same · longer', 0],
  ['Auto level 2', 'l2', 'provers, split, retry', 0], ['Auto level 3', 'l3', '+ transformations · more provers · longer', 0],
];
export const S0401: React.FC = () => {
  const S = useS();
  const tilt = S.ease('prog', 24);
  return (
    <>
      <RingIntro />
      <H color={W.proved} at="bar">The buttons</H>
      <In at="bar" x={80} y={320} from="fade"><div style={{width: 1760, height: 170, background: '#172040', border: `2px solid ${C.line}`, borderRadius: 18, boxSizing: 'border-box'}} /></In>
      <Illus x={100} y={250} at="bar" d={10} t="schematic" />
      {BTN.map(([t, k, cap, d], i) => {
        const p = S.ease(k, 20, d);
        const x = 98 + i * 348, t2 = i === 3 ? tilt : 0;
        return (
          <React.Fragment key={t}>
            {S.on('bar', 8) ? (
              <div style={{position: 'absolute', left: x, top: 330 - 8 * p, width: 332, height: 150, transformOrigin: '50% 0%', transform: t2 ? `perspective(700px) rotateX(${38 * t2}deg)` : undefined, opacity: S.lin('bar', 10, 8), color: C.text}}>
                <Fx x={0} y={0} w={332} h={150} effects={p > 0 ? [bevelAlpha({edgeThickness: 1 + 17 * p, lightAngle: -45, lightIntensity: 0.75 * p})] : []}>
                  <div style={{position: 'absolute', left: 12, top: 22, width: 308, height: 106, borderRadius: 20, background: mix('#1d284c', '#3a5bb0', p), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 38, color: mix(C.dim, C.text, p)}}>{t}</div>
                </Fx>
              </div>
            ) : null}
            <Lb at={k} d={d + 6} x={x + 12} y={505} w={308} center s={29} c={C.slate} wt={600}>{cap}</Lb>
          </React.Fragment>
        );
      })}
      {/* the slip of code on the underside of Auto level 2 */}
      {tilt > 0 ? (
        <>
          <Svg><path d={`M1172,480 L${lerp(1172, 730, tilt)},${lerp(480, 640, tilt)} L${lerp(1440, 1790, tilt)},${lerp(480, 640, tilt)} L1440,480 Z`} fill={rgba(C.gold, 0.1 * tilt)} /></Svg>
          <div style={{position: 'absolute', left: 730, top: 640, width: 1060, height: 345 * tilt, overflow: 'hidden', color: C.text}}><Card2 code={wrap(L2)} kind="strat" size={27} w={1060} title="Auto_level_2" tag="example output" style={{padding: '10px 26px'}} /></div>
          <Lb at="prog" d={14} x={100} y={740} s={36} c={C.gold} wt={700}>a small program</Lb>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0402 A language for strategies
const PROG = `start:
c Z3,4.8.4, 1 1000
c Alt-Ergo,2.3.0, 5 1000 | CVC4,1.7, 5 1000
t split_vc start
g exit`;
const PS = 34, PCX = 370, PCY = 250;
const ly = (i: number) => PCY + lineMid(i, PS, true);
const FORMS: [string, string, string][] = [['c', 'c p t m', 'call prover p: t seconds, m megabytes'], ['par', 'c … | …', 'in parallel: first success stops the rest'], ['t', 't n lab', 'transform; each subgoal goes on at lab'], ['g', 'g lab', 'jump to lab'], ['lab', 'lab:', 'declare a label'], ['exit', 'exit', 'the label that ends the strategy']];
export const S0402: React.FC = () => {
  const S = useS();
  const stops: [string, number][] = [['c', 2], ['fail', 3], ['par', 3], ['t', 4], ['g', 5], ['lab', 1], ['exit', 5], ['name', 2]];
  let hy = ly(2), prev = ly(2), cur = 2;
  for (const [k, l] of stops) if (S.on(k)) { hy = lerp(prev, ly(l), S.ease(k, 16)); prev = ly(l); cur = l; }
  const race = S.lin('par', 60, 14);
  const nm = S.ease('name', 22);
  const TS = 92, tw = TS * 0.6, TX = 560;
  return (
    <>
      <H color={W.proved}>A language for strategies</H>
      <MiniRings />
      <In at="card" d={6} x={PCX} y={PCY}><Card2 code={PROG} kind="strat" size={PS} w={980} title="a strategy" tag="illustration" hl={S.on('c') ? [cur] : []} hlColor={C.gold} /></In>
      {/* the pointing hand */}
      {S.on('c') ? (
        <div style={{position: 'absolute', left: 288, top: hy - 26, opacity: S.lin('c', 8), color: C.text}}>
          <svg width={76} height={56}><path d="M4,12 L34,12 Q38,6 46,10 L66,14 Q74,16 74,21 Q74,27 66,27 L46,27 Q50,30 47,34 Q49,39 44,41 Q45,46 39,47 L20,48 Q12,48 8,44 L4,44 Z" fill="#f2d3ac" stroke="#6b4a2a" strokeWidth={3} strokeLinejoin="round" /><rect x={0} y={8} width={10} height={42} rx={3} fill={C.blue} /></svg>
        </div>
      ) : null}
      <Svg>
        {S.on('succ') ? <Arrow x1={1200} y1={ly(2)} x2={1500} y2={ly(2)} at="succ" color={W.proved} w={5} /> : null}
        {S.on('label') ? <>
          <Arrow x1={290} y1={ly(4) + 6} x2={290} y2={ly(1)} at="label" d={4} bend={-150} dash color={W.proved} w={5} />
          <Arrow x1={290} y1={ly(4) + 12} x2={290} y2={ly(1) - 6} at="label" d={24} bend={-330} dash color={C.teal} w={5} />
        </> : null}
      </Svg>
      <Lb at="label" d={10} out="name" x={100} y={ly(4) + 34} s={26} c={W.proved} wt={700}>subgoal 1</Lb>
      <Lb at="label" d={30} out="name" x={100} y={ly(4) + 68} s={26} c={C.teal} wt={700}>subgoal 2</Lb>
      <In at="succ" x={830} y={ly(2) - 24} from="pop"><GoalChip name="proved" status="proved" size={26} /></In>
      <Lb at="succ" d={10} x={1516} y={ly(2) - 24} s={34} c={W.proved} wt={700}>end</Lb>
      <In at="fail" out="t" x={1050} y={ly(2) - 24} from="pop"><GoalChip name="" status="unknown" size={26} /></In>
      {/* two provers race */}
      {S.on('par') ? (
        <div style={{position: 'absolute', left: 1390, top: ly(3) - 6, opacity: S.lin('par', 8, 8) * (1 - S.lin('g', 8)), color: C.text}}>
          {[['Alt-Ergo', 1], ['CVC4', 0.7]].map(([n, v], i) => {
            const done = race >= 0.75;
            const w = Math.min(race / 0.75, 1) * (v as number) * 200;
            return <div key={n as string} style={{display: 'flex', alignItems: 'center', gap: 14, height: 48, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: done && i ? C.dim : C.text}}>
              <span style={{width: 130}}>{n}</span><span style={{width: w, height: 18, borderRadius: 9, background: done ? (i ? C.dim : W.proved) : C.blue}} />
              {done ? <span style={{fontFamily: FONT, fontSize: 24, color: i ? C.dim : W.proved}}>{i ? 'stopped' : '✓'}</span> : null}</div>;
          })}
        </div>
      ) : null}
      {/* the five forms, then the prover's name in three parts */}
      <div style={{opacity: 1 - nm}}>
        {FORMS.map(([k, f, t], i) => (
          <In key={k} at={k} d={4} x={[370, 1090][Math.floor(i / 3)]} y={610 + (i % 3) * 78} from="left">
            <div style={{display: 'flex', alignItems: 'center', gap: 20, color: C.text}}><span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.gold, width: 150}}>{f}</span><span style={{fontFamily: FONT, fontSize: 27, color: C.slate, whiteSpace: 'nowrap'}}>{t}</span></div></In>
        ))}
      </div>
      <Lb at="exit" d={34} x={370} y={930} s={30} c={C.slate} wt={600}>programs like this live in Why3's configuration file</Lb>
      {nm > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: nm, color: C.text}}>
          <div style={{position: 'absolute', left: TX, top: 600, fontFamily: MONO, fontSize: TS, fontWeight: 700, color: C.text, whiteSpace: 'pre', transform: `scale(${0.5 + 0.5 * nm})`, transformOrigin: '0 50%'}}>Z3,4.8.4,</div>
          <Svg>{([[0, 2, C.gold], [3, 8, C.teal], [9, 11, C.dim]] as [number, number, string][]).map(([a, b, c]) => <path key={a} d={`M${TX + a * tw + 6},728 L${TX + a * tw + 6},748 L${TX + b * tw - 6},748 L${TX + b * tw - 6},728`} fill="none" stroke={c} strokeWidth={5} />)}</Svg>
          <div style={{position: 'absolute', left: TX - 30, width: 2 * tw + 60, textAlign: 'center', top: 764, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.gold}}>name</div>
          <div style={{position: 'absolute', left: TX + 3 * tw, width: 5 * tw, textAlign: 'center', top: 764, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.teal}}>version</div>
          <div style={{position: 'absolute', left: TX + 9 * tw - 10, top: 764, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.slate, whiteSpace: 'nowrap'}}>alternative (empty)</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0403 Levels zero to two
const L0T = `c Z3,4.8.4, 1 1000
c Alt-Ergo,2.3.0, 1 1000
c CVC4,1.7, 1 1000`;
const L1T = `c Z3,4.8.4, 5 1000 | Alt-Ergo,2.3.0, 5 1000 | CVC4,1.7, 5 1000`;
const CX = 1390, TOP = 300, PY = [400, 500, 600], SPY = 710, BOT = 860;
type PS_ = 'idle' | 'miss' | 'hit' | 'off';
const Pin: React.FC<{x: number; y: number; t: string; s: PS_; below?: boolean}> = ({x, y, t, s, below}) => {
  const c = s === 'hit' ? W.proved : s === 'miss' ? W.unknown : s === 'off' ? C.dim : '#c9d0e2';
  return (
    <g>
      {s === 'hit' ? <path d={`M${x - 34},${y - 14} L${x - 30},${y + 26} Q${x},${y + 42} ${x + 30},${y + 26} L${x + 34},${y - 14}`} fill={rgba(W.proved, 0.35)} stroke={W.proved} strokeWidth={5} /> : <circle cx={x} cy={y + 8} r={13} fill={c} stroke="#59627e" strokeWidth={3} />}
      <text x={below ? x : x + 62} y={below ? y + 72 : y + 18} textAnchor={below ? 'middle' : 'start'} fontFamily={MONO} fontWeight={700} fontSize={27} fill={s === 'idle' ? C.slate : c}>{t}</text>
    </g>
  );
};
const Ball: React.FC<{x: number; y: number; t?: string; r?: number; o?: number}> = ({x, y, t = '', r = 26, o = 1}) => (
  <g opacity={o}><circle cx={x} cy={y} r={r} fill="#dfe6f7" stroke="#8b97b8" strokeWidth={3} /><circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.24} fill="#ffffff" /><text x={x} y={y + 8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.bg}>{t}</text></g>
);
/** Point at fraction p along a polyline. */
const along = (pts: [number, number][], p: number): [number, number] => {
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  let d = clamp01(p) * seg.reduce((a, b) => a + b, 0);
  for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const t = seg[i] ? d / seg[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)]; } d -= seg[i]; }
  return pts[pts.length - 1];
};
const SIDE = 345;
const rail = (s: number): [number, number][] => [[CX + s * 44, SPY + 30], [CX + s * SIDE, SPY + 30], [CX + s * SIDE, TOP], [CX + s * 40, TOP]];
const NAMES = ['Z3', 'Alt-Ergo', 'CVC4'];
export const S0403: React.FC = () => {
  const S = useS();
  const m = S.on('svc') ? 's' : S.on('l2') ? '2' : S.on('l1') ? '1' : S.on('l0') ? '0' : '-';
  const hi = {s: 0, '0': 1, '1': 2, '2': 3, '-': -1}[m];
  // the ball drops past the three pins, bouncing to one side at each; returns position and how many pins are passed
  const drop = (t: number, every: number): {x: number; y: number; n: number} => {
    const y = interpolate(t, [0, every, every + 8, 2 * every, 2 * every + 8, 3 * every], [TOP, PY[0] - 28, PY[0] - 28, PY[1] - 28, PY[1] - 28, PY[2] - 28], CL);
    const b = (a: number) => Math.sin(Math.PI * clamp01((t - a) / every)) * 40;
    return {x: CX - (t > every + 8 && t < 2 * every ? b(every + 8) : 0) - (t > 2 * every + 8 && t < 3 * every ? b(2 * every + 8) : 0), y, n: t < every ? 0 : t < 2 * every ? 1 : t < 3 * every ? 2 : 3};
  };
  const cards: [string, string, string | undefined][] = [['Split_VC', 't split_vc exit', 'example output'], ['Auto_level_0', L0T, undefined], ['Auto_level_1', wrap(L1T), undefined], ['Auto_level_2', wrap(L2), undefined]];
  let board: React.ReactNode = null;
  const two = m === '2';
  if (m === '0' || m === '-') {
    const d = drop(m === '-' ? 0 : S.f - S.at('l0', 8), 34);
    board = <>{NAMES.map((n, i) => <Pin key={n} x={CX} y={PY[i]} t={`${n} 1 s`} s={d.n > i + 1 || (d.n === i + 1 && i < 2) ? 'miss' : d.n === 3 && i === 2 ? 'hit' : 'idle'} />)}<Ball x={d.x} y={d.y} t="" />
      {d.n === 3 ? <text x={CX - 62} y={PY[2] + 18} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={30} fill={W.proved}>proved</text> : null}</>;
  } else if (m === '1') {
    const p = S.ease('l1', 34, 8), done = S.on('l1', 62);
    board = <>{NAMES.map((n, i) => <Pin key={n} x={CX + (i - 1) * 250} y={PY[1]} t={`${n} 5 s`} below s={done ? (i === 1 ? 'hit' : 'off') : 'idle'} />)}
      {[-1, 0, 1].map(i => <Ball key={i} x={CX + i * 250 * clamp01(p * 1.4 - 0.4)} y={lerp(TOP, PY[1] - 28, p)} o={i === 0 ? 1 : 0.55 * p * (done ? 0.2 : 1)} />)}
      <text x={CX} y={PY[1] + 130} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.slate} opacity={p}>all at once, 1000 MB each</text></>;
  } else if (two) {
    const st = S.on('nosplit') ? 'n' : S.on('split') ? 's' : 'd';
    const d = drop(S.f - S.at('l2', 8), 28);
    const fallS = S.lin('l2', 14, 8 + 92);
    const crack = S.lin('split', 12), ride = S.lin('split', 84, 16);
    const dn = drop(S.f - S.at('nosplit', 4), 16), past = S.ease('nosplit', 26, 56), bot = S.on('nosplit', 96);
    board = <>
      {NAMES.map((n, i) => <Pin key={n} x={CX} y={PY[i]} t={`${n} 1 s`} s={(st === 'd' ? d.n : st === 's' ? (ride >= 1 ? 0 : 3) : dn.n) > i ? 'miss' : 'idle'} />)}
      {/* splitter and side rails */}
      {[-1, 1].map(s => <path key={s} d={'M' + rail(s).map(q => q.join(',')).join(' L')} fill="none" stroke={C.line} strokeWidth={10} strokeLinejoin="round" opacity={st === 'd' ? 0.45 : 1} />)}
      <polygon points={`${CX - 40},${SPY + 44} ${CX},${SPY} ${CX + 40},${SPY + 44}`} fill={C.gold} stroke="#7a5f1c" strokeWidth={4} />
      <text x={CX + 84} y={SPY + 4} fontFamily={MONO} fontWeight={700} fontSize={27} fill={C.gold}>split_vc</text>
      <text x={CX - SIDE + 22} y={TOP + 46} fontFamily={MONO} fontWeight={700} fontSize={27} fill={W.proved}>start:</text>
      {NAMES.map((n, i) => <Pin key={'b' + n} x={CX + (i - 1) * 250} y={BOT} t={n} below s={bot ? (i === 0 ? 'hit' : 'off') : 'idle'} />)}
      <text x={CX} y={BOT + 112} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={27} fill={C.slate}>10 s · 4000 MB · parallel</text>
      {st === 'd' ? <Ball x={d.x} y={fallS > 0 ? lerp(PY[2] - 28, SPY - 30, fallS) : d.y} /> : null}
      {st === 's' ? [-1, 1].map(s => { const [x, y] = ride > 0 ? along(rail(s), ride) : [CX + s * lerp(8, 44, crack), lerp(SPY - 30, SPY + 10, crack)]; return <Ball key={s} x={x} y={y} r={20} t={s < 0 ? 'A' : 'B'} />; }) : null}
      {st === 'n' ? [-1, 0, 1].map(i => past > 0.75 || i === 0 ? <Ball key={i} x={past > 0 ? CX + (past > 0.5 ? i * 250 * clamp01(past * 2 - 1) : 0) + Math.sin(Math.PI * Math.min(1, past * 1.6)) * 66 * (past < 0.63 ? 1 : 0) : dn.x} y={past > 0 ? lerp(PY[2] - 28, BOT - 30, past) : dn.y} r={20} t="B" o={i === -1 || !bot ? 1 : 0.2} /> : null) : null}
    </>;
  } else {
    const p = S.ease('svc', 24, 8), q = S.ease('svc', 26, 34);
    board = <>
      <polygon points={`${CX - 40},${PY[1] + 44} ${CX},${PY[1]} ${CX + 40},${PY[1] + 44}`} fill={C.gold} stroke="#7a5f1c" strokeWidth={4} />
      <text x={CX + 62} y={PY[1] + 24} fontFamily={MONO} fontWeight={700} fontSize={27} fill={C.gold}>split_vc</text>
      {q <= 0 ? <Ball x={CX} y={lerp(TOP, PY[1] - 30, p)} /> : [-1, 1].map(s => <Ball key={s} x={CX + s * lerp(14, 130, Math.min(1, q * 1.5))} y={lerp(PY[1] - 10, 786, q)} r={20} t={s < 0 ? 'A' : 'B'} />)}
      <line x1={CX - 220} y1={810} x2={CX + 220} y2={810} stroke={C.slate} strokeWidth={8} strokeLinecap="round" /><text x={CX} y={858} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill={W.proved}>exit</text></>;
  }
  return (
    <>
      <H color={W.proved}>Levels zero to two</H>
      <MiniRings />
      <div style={{position: 'absolute', left: 80, top: 214, width: 800, display: 'flex', flexDirection: 'column', gap: 10, color: C.text}}>
        {cards.map(([t, code, tag], i) => <div key={t} style={{opacity: S.lin('cards', 10, i * 8) * (hi < 0 || hi === i ? 1 : 0.5)}}><Card2 code={code} kind="strat" size={25} w={800} title={t} tag={tag} style={{padding: '8px 24px', borderColor: hi === i ? C.gold : W.codeEdge}} /></div>)}
      </div>
      <Illus x={950} y={214} at="cards" d={10} />
      <Svg>
        <g opacity={S.lin('cards', 12, 14)}>
          <rect x={950} y={262} width={870} height={738} rx={34} fill="#131b38" stroke="#54628f" strokeWidth={7} />
          {Array.from({length: 78}, (_, i) => { const c = i % 13, r = Math.floor(i / 13); const x = 985 + c * 66 + (r % 2 ? 33 : 0), y = 310 + r * 124; return x < 1800 && Math.abs(x - CX) > 52 ? <circle key={i} cx={x} cy={y + rnd('p' + i) * 6} r={4} fill="#54628f" opacity={0.55} /> : null; })}
          {board}
        </g>
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- S0404 Pause: count the prover runs
export const S0404: React.FC = () => {
  const S = useS();
  const rows: [string, string, string, string][] = [['G', 'g', 'no prover at 1 s', 'splits into A and B'], ['A', 'a', 'Alt-Ergo proves it at 1 s', ''], ['B', 'b', 'no prover at 1 s · no split', 'Z3 needs 8 s']];
  return (
    <>
      <H color={C.amber}>How many prover starts?</H>
      <MiniRings />
      <In at="card" d={4} x={100} y={270}><Card2 code={wrap(L2)} kind="strat" size={28} w={880} title="Auto_level_2" tag="example output" /></In>
      <In at="card" d={10} x={1040} y={270} from="right"><div style={{width: 780, height: 480, boxSizing: 'border-box', background: '#151c36', border: `2px solid ${C.line}`, borderRadius: 22}} /></In>
      <Illus x={1040} y={216} at="card" d={12} />
      {rows.map(([n, k, a, b], i) => (
        <In key={n} at={k} x={1080} y={300 + i * 146} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 28, height: 128, color: C.text}}>
            <div style={{width: 92, height: 92, borderRadius: 46, background: 'radial-gradient(circle at 35% 30%, #ffffff, #cfd8ee 60%, #95a1c2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 46, fontWeight: 800, color: C.bg}}>{n}</div>
            <div style={{fontFamily: FONT, fontSize: 35, fontWeight: 600, lineHeight: 1.3}}>{a}{b ? <><br /><span style={{color: C.slate}}>{b}</span></> : null}</div></div></In>
      ))}
      <In at="q" x={100} y={800} from="fade"><div style={{fontFamily: FONT, fontSize: 46, fontWeight: 700, color: C.text}}>prover starts: <span style={{display: 'inline-block', width: 150, borderBottom: `5px solid ${C.gold}`}}>&nbsp;</span></div></In>
      <Ring x={1430} y={860} r={72} />
    </>
  );
};
