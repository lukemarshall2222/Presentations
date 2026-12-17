// Cold open, what tests are for, the first test (S0001-S0204).
import React from 'react';
import {gridlines} from '@remotion/effects/gridlines';
import {C, FONT, MONO, H, In, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom, paintRust} from '../rustkit';
import {Lab, Illus, Tick, Fx} from '../motifs';
import {monoStack, R} from '../palette';
import {Hall, Car, carBody, CAR_W, CAR_H, WIN_R, WIN_F, DOOR, Barrier, Rail, Target, TargetG, Word, Out, W, mix} from '../world';
import {Verdict} from '../verdict';
import * as X from '../code';

// ------------------------------------------------------------------ S0001 It compiles. It's wrong.
const Post: React.FC<{x: number; top: number; base: number; w: number; c: string; on: number}> = ({x, top, base, w, c, on}) => (
  <g>
    <ellipse cx={x} cy={base} rx={w * 1.5} ry={w * 0.36} fill="#000" opacity={0.4} />
    <path d={`M${x - w * 1.2},${base} L${x - w * 0.8},${base - 14} L${x + w * 0.8},${base - 14} L${x + w * 1.2},${base} Z`} fill={W.steelDD} />
    <rect x={x - w / 2} y={top} width={w} height={base - top - 12} rx={5} fill={W.steelD} /><rect x={x - w / 2} y={top} width={w * 0.34} height={base - top - 12} rx={4} fill={W.steel} />
    <rect x={x - w * 0.3} y={top + 14} width={w * 0.6} height={base - top - 60} rx={4} fill="#14171d" />
    {Array.from({length: 6}, (_, i) => <circle key={i} cx={x} cy={top + 40 + i * (base - top - 110) / 5} r={w * 0.14} fill={c} opacity={0.35 + 0.65 * on} />)}
  </g>
);
export const S0001: React.FC = () => {
  const S = useS();
  const FY = 905, GX = 560, s = 0.6;
  const stops = [1666, 1272, 878];
  const go = [S.ease('fn', 62, 14), S.ease('ten', 62), S.ease('fifty', 62)];
  const str = S.ease('str', 34), back = S.ease('ten', 22);
  const bx = mix(-160, GX - 138, str) - 26 * Math.sin(Math.PI * S.lin('str', 16, 32)) - back * 640;
  const red = S.on('str', 26) ? S.lin('str', 5, 26) * (1 - S.lin('ten', 10)) : 0;
  const gc = red > 0.5 ? C.red : C.green;
  const code = S.on('fifty') ? X.ADD_TWO_M50 : S.on('ten') ? X.ADD_TWO_TEN : X.ADD_TWO;
  const bodies = [X.BODIES.two, X.BODIES.ten, X.BODIES.m50], doors = ['5', '13', '3 - 50'];
  const beamY = 690;
  return (<>
    <Hall y={850} lamps={[560, 1300]} />
    <RustCard x={100} y={110} s={30} code={code} title="src/lib.rs" hl={[{line: 1, at: 'fn', d: 8, from: 4, to: S.on('ten') ? 10 : 9, color: C.gold}]} />
    {/* far post, then the beam, then the traffic, then the near post */}
    <Svg>
      <Post x={GX + 36} top={500} base={862} w={30} c={gc} on={1} />
      {[0, 1, 2].map(i => <line key={i} x1={GX + 36} y1={beamY - 60 + i * 70} x2={GX - 26} y2={beamY + i * 78} stroke={gc} strokeWidth={4} opacity={0.75} />)}
    </Svg>
    {bx > -190 ? <div style={{position: 'absolute', left: bx - 105, top: FY - 190, width: 210, height: 190}}>
      <svg width={210} height={190} style={{overflow: 'visible'}}>
        <ellipse cx={105} cy={186} rx={108} ry={9} fill="#000" opacity={0.4} />
        {[30, 180].map(cx => <g key={cx} transform={`translate(${cx},172) rotate(${bx * 3})`}><circle r={16} fill={W.tyre} /><circle r={6} fill="#8b93a1" /><path d="M-12,0 L12,0" stroke="#5c6474" strokeWidth={3} /></g>)}
        <rect x={4} y={16} width={202} height={142} rx={8} fill="#2f6f68" /><rect x={4} y={16} width={202} height={26} rx={8} fill="#5ec4b6" opacity={0.6} />
        <path d="M18,50 L192,50 M18,144 L192,144 M18,50 L18,144 M192,50 L192,144" stroke="#1d4a45" strokeWidth={4} fill="none" />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 72, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 38, fontWeight: 700, color: '#eafffb'}}>String</div>
    </div> : null}
    {go.map((p, i) => p <= 0 ? null : <Car key={i} x={mix(-220, stops[i], p)} y={FY} s={s} roll={mix(-220, stops[i], p)} roof={bodies[i]} roofW={250} roofS={50} doorS={46}
      door={S.on('wrong', i * 6) ? <span style={{opacity: S.lin('wrong', 8, i * 6)}}>{doors[i]}</span> : null} doorC={i === 0 ? '#137a45' : '#c22f2f'} />)}
    <Svg><Post x={GX - 26} top={560} base={958} w={38} c={gc} on={1} /></Svg>
    {/* the gate's head: a sign and a signal lamp */}
    <div style={{position: 'absolute', left: GX - 116, top: 424, width: 244, height: 84, background: 'linear-gradient(180deg,#3d4553,#2a303b)', border: `3px solid ${W.steel}`, borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 22, paddingLeft: 22}}>
      <div style={{width: 44, height: 44, borderRadius: 22, background: gc, boxShadow: `0 0 26px ${rgba(gc, 0.75)}, inset 0 5px 8px rgba(255,255,255,0.45)`}} />
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text}}>types</div>
    </div>
    <Svg style={{}}><path d={`M${GX - 26},560 L${GX - 26},508 M${GX + 36},508 L${GX + 36},502`} stroke={W.steel} strokeWidth={14} /></Svg>
    {S.on('str', 26) && back < 1 ? <Lab x={720} y={440} s={38} mono c={C.red} o={S.lin('str', 8, 28) * (1 - back)}>{X.e0308()}</Lab> : null}
    {S.on('quiet') ? <Lab x={720} y={440} s={38} c={C.green} o={S.ease('quiet', 14)}>compiles, without a word</Lab> : null}
    {S.on('wrong') ? <Lab x={700} y={630} w={1144} center s={32} o={S.ease('wrong', 12)}>what each one gives for 3</Lab> : null}
    {S.on('know') ? <div style={{position: 'absolute', left: 900, top: 120, width: 940, opacity: S.ease('know', 16), transform: `translateX(${(1 - S.ease('know', 18)) * 40}px)`, fontFamily: FONT, fontSize: 42, fontWeight: 700, lineHeight: 1.35, color: C.text}}>
      The types fit, and that's all it checks.<br /><span style={{color: C.dim}}>It can't know what you meant.</span></div> : null}
    {S.on('test') ? <div style={{position: 'absolute', left: 900, top: 278, height: 96, opacity: S.lin('test', 8), transform: `translateY(${(1 - S.sp('test')) * 36}px)`, display: 'flex', alignItems: 'center', gap: 24, background: rgba(C.gold, 0.1), border: `2.5px solid ${rgba(C.gold, 0.75)}`, borderRadius: 16, padding: '0 30px 0 112px', fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text}}>
      <Target x={58} y={46} r={32} /><span><span style={{color: C.gold}}>a test:</span> <span style={{fontFamily: monoStack(MONO)}}>{paintRust('add_two(3)')}</span> should be <span style={{fontFamily: monoStack(MONO), color: C.gold}}>5</span></span></div> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const p = S.ease('slide', 26), hit = S.f - S.at('slide', 22);
  const sh = hit > 0 ? Math.sin(hit * 1.7) * 16 * Math.exp(-hit / 6) : 0;
  const x = mix(2000, 170, p) + sh, w = 1580, y = 250, h = 530;
  const sp = S.ease('sub', 30);
  const face = 'linear-gradient(180deg,#b9bcc2 0%,#9fa2a9 30%,#85888f 78%,#6c7078 100%)';
  return (<>
    <Hall y={770} lamps={[500, 960, 1420]} line={false} />
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
      <div style={{position: 'absolute', left: -30, right: -30, bottom: -26, height: 44, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,0,0,0.65), transparent 70%)'}} />
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={w} height={h}>
        <defs>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c3c6cc" /><stop offset="0.3" stopColor="#a6a9b0" /><stop offset="1" stopColor="#6d7179" /></linearGradient>
          <pattern id="tbs" width={72} height={72} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={72} height={72} fill={W.hazard} /><rect width={36} height={72} fill={W.ink} /></pattern>
        </defs>
        <path d={`M44,0 L${w - 44},0 L${w - 22},${h - 130} L${w},${h - 96} L${w},${h} L0,${h} L0,${h - 96} L22,${h - 130} Z`} fill="url(#tb)" stroke="#4c5059" strokeWidth={4} />
        <path d={`M44,0 L${w - 44},0 L${w - 42},20 L42,20 Z`} fill="#fff" opacity={0.35} />
        <path d={`M0,${h - 96} L22,${h - 130} L${w - 22},${h - 130} L${w},${h - 96} Z`} fill="#fff" opacity={0.16} />
        <rect x={0} y={h - 62} width={w} height={62} fill="url(#tbs)" />
        {[0.17, 0.5, 0.83].map(t => <g key={t}><circle cx={w * t} cy={56} r={13} fill="#4c5059" /><circle cx={w * t} cy={59} r={13} fill="#2a2d34" /></g>)}
        {Array.from({length: 70}, (_, i) => <circle key={i} cx={60 + ((i * 397) % (w - 120))} cy={30 + ((i * 173) % (h - 190))} r={1.5 + (i % 4)} fill="#5f636b" opacity={0.35} />)}
      </svg>
      {/* the title, cut through the face: dark inside, a lit lower lip, stencil bridges */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: FONT, fontSize: 146, fontWeight: 800, letterSpacing: 1, lineHeight: 1.1, whiteSpace: 'nowrap', color: 'rgba(255,255,255,0.5)', transform: 'translate(2px,4px)'}}>Say What You Expect</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: FONT, fontSize: 146, fontWeight: 800, letterSpacing: 1, lineHeight: 1.1, whiteSpace: 'nowrap', backgroundImage: 'linear-gradient(180deg,#0e1014 0,#1c2027 57%,#a3a6ad 57%,#a3a6ad 61%,#1c2027 61%,#2b3039 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'}}>Say What You Expect</div>
    </div>
    {/* the subtitle, painted on the floor line */}
    <div style={{position: 'absolute', left: 0, width: 1920, top: 838, height: 130, perspective: 900, perspectiveOrigin: '50% -120%'}}>
      <div style={{position: 'absolute', left: 260, right: 260, top: 0, height: 120, transform: 'rotateX(48deg)', transformOrigin: '50% 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 34, clipPath: `inset(0 ${(1 - sp) * 100}% 0 0)`}}>
        <div style={{flex: 1, height: 16, background: W.hazard, opacity: 0.8}} />
        <div style={{fontFamily: FONT, fontSize: 84, fontWeight: 800, color: W.hazard, whiteSpace: 'nowrap'}}>writing tests in Rust</div>
        <div style={{flex: 1, height: 16, background: W.hazard, opacity: 0.8}} />
      </div>
    </div>
  </>);
};

// ------------------------------------------------------------------ S0101 Where you look
export const S0101: React.FC = () => {
  const S = useS();
  const s = 1.9, FY = 884, CX = 960, L = CX - CAR_W * s / 2, T = FY - 212 * s;
  const px = (x: number) => L + x * s, py = (y: number) => T + y * s;
  const roll = S.ease('body', 34);
  const dx = (1 - roll) * -1500;
  const tg = [{k: 'show', x: 366, y: 132, call: 'add_two(3)', v: '5', lx: 1180, ly: 960}, {k: 'one', x: 226, y: 168, call: 'add_two(0)', v: '2', lx: 560, ly: 960}, {k: 'two', x: 236, y: 31, call: 'add_two(40)', v: '42', lx: 560, ly: 400}];
  const shade = S.ease('none', 24);
  const out = S.ease('swap', 22), inn = S.ease('swap', 24, 20);
  const sweep = S.lin('read', 64), sx = mix(-30, 670, sweep);
  const hole = (t: typeof tg[0]) => 36 * S.sp(t.k);
  const dP = S.on('swap') ? (inn > 0 ? {x: 0, y: (1 - inn) * 150, o: inn, c: '#9fd9d0'} : {x: 40 * out, y: -120 * out, o: 1 - out, c: '#e4e7ec'}) : {x: 0, y: 0, o: 1, c: '#e4e7ec'};
  return (<>
    <Hall y={830} />
    <H>What a test can show</H>
    <svg style={{position: 'absolute', left: L + dx, top: T, overflow: 'visible'}} width={CAR_W * s} height={CAR_H * s} viewBox={`0 0 ${CAR_W} ${CAR_H}`}>
      <defs>
        <linearGradient id="c101" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.45" stopColor={W.car} /><stop offset="0.55" stopColor={W.carM} /><stop offset="1" stopColor={W.carD} /></linearGradient>
        <linearGradient id="g101" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#53657f" /><stop offset="1" stopColor={W.glass} /></linearGradient>
        <pattern id="h101" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={12} height={12} fill="#465064" /><rect width={3} height={12} fill="#5b677e" /></pattern>
        <mask id="m101"><rect x={-40} y={-40} width={740} height={300} fill="#fff" />{tg.map(t => S.on(t.k) ? <circle key={t.k} cx={t.x} cy={t.y} r={hole(t)} fill="#000" /> : null)}</mask>
        <clipPath id="b101"><path d={carBody(0)} /></clipPath>
      </defs>
      <ellipse cx={320} cy={212} rx={318} ry={10} fill="#000" opacity={0.45} />
      <path d={carBody(0)} fill="url(#c101)" stroke="#5c6474" strokeWidth={2} />
      <path d={WIN_R} fill="url(#g101)" /><path d={WIN_F} fill="url(#g101)" />
      <path d="M118,96 L222,96 L222,172 L188,172" fill="none" stroke="#7a8293" strokeWidth={2} /><rect x={196} y={106} width={20} height={6} rx={3} fill="#7a8293" />
      <path d="M26,168 L616,168 L615,176 C612,182 606,182 600,182 L40,182 C30,182 26,176 26,168 Z" fill="#4a5160" />
      <path d="M588,118 C604,120 612,130 613,140 L584,138 Z" fill="#fff3c9" stroke="#8d94a3" strokeWidth={1.6} /><path d="M24,118 C28,112 32,108 38,104 L46,130 L23,134 Z" fill="#d24c4c" />
      <path d="M470,100 L560,110" stroke="#aab1be" strokeWidth={2} />
      {/* the door panel, which comes off; behind it the bare frame */}
      <path d={DOOR} fill="#1a1e26" stroke="#5c6474" strokeWidth={2} /><path d="M232,160 L408,112 M232,112 L408,160" stroke="#343b48" strokeWidth={8} />
      {shade > 0 ? <g mask="url(#m101)"><path d={carBody(0)} fill="url(#h101)" opacity={0.86 * shade} /></g> : null}
      <g transform={`translate(${dP.x},${dP.y})`} opacity={dP.o}>
        <path d={DOOR} fill={dP.c} stroke="#6b7384" strokeWidth={2} /><rect x={232} y={106} width={30} height={7} rx={3.5} fill="#7a8293" />
        {shade > 0 ? <g mask="url(#m101)"><path d={DOOR} fill="url(#h101)" opacity={0.86 * shade * (S.on('swap') ? (inn > 0 ? 0.55 : 1) : 1)} /></g> : null}
        {S.on('show') ? <TargetG x={tg[0].x} y={tg[0].y} r={23} p={S.sp('show', 4)} ring={sx > tg[0].x && S.on('read') ? C.red : undefined} /> : null}
      </g>
      {[140, 500].map(cx => <g key={cx}><path d={`M${cx - 54},182 A54,54 0 0 1 ${cx + 54},182 Z`} fill="#20242c" /><g transform={`translate(${cx},172) rotate(${roll * 700})`}><circle r={40} fill={W.tyre} /><circle r={26} fill="#aab1be" /><circle r={26} fill="none" stroke="#5c6474" strokeWidth={3} />{[0, 72, 144, 216, 288].map(t => <rect key={t} x={-4} y={-24} width={8} height={20} rx={3} fill="#5c6474" transform={`rotate(${t})`} />)}</g></g>)}
      {tg.slice(1).map(t => S.on(t.k) ? <TargetG key={t.k} x={t.x} y={t.y} r={23} p={S.sp(t.k)} ring={sx > t.x && S.on('read') ? C.green : undefined} /> : null)}
      {S.on('read') && sweep < 1 ? <><rect x={sx - 46} y={-14} width={46} height={226} fill="url(#sw101)" /><line x1={sx} y1={-16} x2={sx} y2={212} stroke="#bfe0ff" strokeWidth={3} /></> : null}
      <defs><linearGradient id="sw101" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8ec5ff" stopOpacity={0} /><stop offset="1" stopColor="#8ec5ff" stopOpacity={0.4} /></linearGradient></defs>
    </svg>
    {/* a case for each target, with a leader */}
    <Svg>
      {S.on('show') ? <path d={`M${px(366)},${py(160)} L${px(366)},${950}`} stroke={C.gold} strokeWidth={3} opacity={S.ease('show', 12, 6)} /> : null}
      {S.on('one') ? <path d={`M${px(226)},${py(196)} L${px(226)},${950}`} stroke={C.gold} strokeWidth={3} opacity={S.ease('one', 12, 4)} /> : null}
      {S.on('two') ? <path d={`M${px(236)},${py(2)} L${px(236)},${452}`} stroke={C.gold} strokeWidth={3} opacity={S.ease('two', 12, 4)} /> : null}
      {shade > 0 ? <path d={`M${px(520)},${py(112)} L${px(548)},${py(34)}`} stroke={C.slate} strokeWidth={3} opacity={shade} /> : null}
    </Svg>
    {tg.map((t, i) => S.on(t.k) ? <div key={t.k} style={{position: 'absolute', left: px(t.x) - [34, 306, 170][i], top: i === 2 ? 394 : 950, width: 340, textAlign: (['left', 'right', 'center'] as const)[i], fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, opacity: S.ease(t.k, 12, 6), color: C.text}}>
      {paintRust(t.call)} <span style={{color: C.dim}}>⇒</span> <span style={{color: C.gold}}>{t.v}</span></div> : null)}
    {S.on('read') && sx > 366 ? <Tick x={px(366) + 262} y={948} at="read" d={Math.round(64 * 396 / 700)} s={40} cross /> : null}
    {S.on('read') && sx > 226 ? <Tick x={px(226) - 290} y={948} at="read" d={Math.round(64 * 256 / 700)} s={40} /> : null}
    {S.on('read') && sx > 236 ? <Tick x={px(236) + 178} y={392} at="read" d={Math.round(64 * 266 / 700)} s={40} /> : null}
    {S.on('show') ? <Illus x={1690} y={966} t="for example" o={S.ease('show', 12)} /> : null}
    {shade > 0 ? <Lab x={px(520)} y={py(34) - 44} s={32} c="#b9c3d6" o={shade}>not measured</Lab> : null}
    {S.on('one') ? <Lab x={1010} y={136} s={34} c={C.text} o={S.ease('one', 14)} wt={600}><span style={{color: C.gold, fontWeight: 800}}>a test:</span> one case, one expected answer</Lab> : null}
    {S.on('swap') ? <Lab x={1010} y={190} s={34} c={C.text} o={S.ease('swap', 14)} wt={600}><span style={{color: C.gold, fontWeight: 800}}>run again</span> after every change</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0201 Three steps
export const S0201: React.FC = () => {
  const S = useS();
  const RY = 836, M = [400, 900, 1370], s = 36, cs = 0.8;
  const AX = 490, BX = 1120, CY = 290;
  const a = rustGeom(AX, CY, s, 't');
  const r1 = S.ease('run', 34), r2 = S.ease('assert', 34);
  const cx = M[0] + (M[1] - M[0]) * r1 + (M[2] - M[1]) * r2;
  const enter = S.ease('rail', 40, 16), x = mix(-260, cx, enter);
  const chip = S.ease('setup', 26, 4);
  const [L1, L2] = X.IT_WORKS.split('\n').slice(2, 4).map(l => l.trim());
  const rule = (k: string, d: string) => { const p = S.ease(k, 20, 10); return <path d={d} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="900 900" strokeDashoffset={900 * (1 - p)} opacity={p > 0 ? 0.9 : 0} />; };
  const cardB = CY + 46 + 44 + s * 1.5;
  return (<>
    <Hall y={810} line={false} />
    <H>Three steps</H>
    <Rail x0={150} x1={1700} y={RY} p={S.ease('rail', 34)} marks={[{x: M[0], t: 'set up', on: S.ease('setup', 10)}, {x: M[1], t: 'run', on: S.ease('run', 10, 20)}, {x: M[2], t: 'assert', on: S.ease('assert', 10, 20)}]} s={1} ls={38} />
    <Barrier x={1650} y={RY + 4} h={330} w={160} />
    <RustCard x={AX} y={CY} s={s} at="rail" d={8} code={L1} title="it_works" hl={[{line: 0, at: 'setup', out: 'run', from: 17, to: 21}, {line: 0, at: 'run', from: 13, to: 22, color: C.blue}]} />
    <RustCard x={BX} y={CY} s={s} at="rail" d={14} code={L2} title="it_works" hl={[{line: 0, at: 'assert', from: 0, to: 22, color: C.green}]} />
    <Svg>
      {rule('setup', `M${AX},${a.lineY(0)} L${M[0]},${a.lineY(0)} L${M[0]},${RY - 218}`)}
      {rule('run', `M${a.colX(17.5)},${cardB} L${a.colX(17.5)},${cardB + 40} L${M[1]},${cardB + 40} L${M[1]},${RY - 218}`)}
      {rule('assert', `M${M[2]},${cardB} L${M[2]},${RY - 218}`)}
    </Svg>
    <Car x={x} y={RY} s={cs} roll={x} roof={chip >= 1 ? <span style={{color: '#7a4a00'}}>2, 2</span> : S.on('assert', 24) ? null : ' '} roofW={170} roofS={44} />
    {S.on('setup') && chip < 1 ? <div style={{position: 'absolute', left: mix(a.colX(17), M[0] - 88 * cs - 42, chip), top: mix(a.lineY(0) - 27, RY - 222 * cs - 27, chip) - 90 * Math.sin(chip * Math.PI), fontFamily: monoStack(MONO), fontSize: 35, fontWeight: 700, color: chip > 0.86 ? '#7a4a00' : C.gold}}>2, 2</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 #[test]
const Clip: React.FC<{x: number; y: number; c: string; open?: number; r?: number}> = ({x, y, c, open = 0, r = 0}) => ( // an alligator clip biting leftwards at (x, y)
  <g transform={`translate(${x},${y}) rotate(${r}) scale(1.35)`}>
    <g transform={`rotate(${9 + 12 * open})`}><path d="M0,-2 L10,-9 L48,-13 L66,-8 L66,-1 L12,0 Z" fill={c} stroke="#20242c" strokeWidth={2} /></g>
    <g transform={`rotate(${-9 - 12 * open})`}><path d="M0,2 L10,9 L48,13 L66,8 L66,1 L12,0 Z" fill={c} stroke="#20242c" strokeWidth={2} /></g>
    <circle cx={44} cy={0} r={5} fill="#dfe5ee" />
  </g>
);
export const S0202: React.FC = () => {
  const S = useS();
  const L = X.NEW_LIB.split('\n');                       // 14 lines; the last one is the module's closing brace
  const code = [...L.slice(0, 13), '', X.HELPER, '}'].join('\n');
  const x = 100, y = 214, s = 27, g = rustGeom(x, y, s, 't');
  const hp = S.on('helper') ? S.ease('helper', 18) : 0;
  const WX = 846;                                         // the card's right edge
  const c1 = S.ease('line', 30), c2 = S.ease('helper', 30, 14), c2b = S.ease('plain', 26);
  const row = 8, tx = g.colX(11) + 8, ty = g.lineY(row);
  const BXX = 1260, BY = 206;                             // the junction box under the ceiling
  // lead 1 hangs from the box, then swings to the attribute; lead 2 tries the helper and gives up
  const p1 = {x: mix(BXX + 90, tx, c1), y: mix(BY + 290, ty, c1), r: -90 * (1 - c1)};
  const reach = c2 * (1 - c2b);
  const p2 = {x: mix(BXX + 330, g.colX(22) + 8, reach), y: mix(BY + 330, g.lineY(14), reach), r: -90 * (1 - reach)};
  const cable = (x0: number, p: {x: number; y: number; r: number}, c: string, sag: number) => {
    const cs = Math.cos(p.r * Math.PI / 180), sn = Math.sin(p.r * Math.PI / 180), k = mix(330, 40, -p.r / 90), tX = p.x + 86 * cs, tY = p.y + 86 * sn;
    return <path d={`M${x0},${BY + 108} C${x0},${BY + 108 + sag * (1 + p.r / 90) + 20} ${tX + k * cs},${tY + k * sn} ${tX},${tY}`} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" />;
  };
  const done = S.on('line', 26);
  return (<>
    <Hall y={960} lamps={[1480]} stripe={false} line={false} />
    <H>What makes it a test</H>
    <RustCard x={x} y={y} s={s} w={WX - x} code={code} title="adder/src/lib.rs" at="new" type="new" typeDur={205} lineAt={[...Array(13).fill(undefined), undefined, 99999, 99999]}
      hl={[{line: row, at: 'line', d: 22, from: 4, to: 11, color: C.orange}]}>
      {done ? <div style={{position: 'absolute', left: 14, top: g.lineTop(row) - y, width: 7, height: 5 * s * 1.5 * S.ease('line', 18, 26), borderRadius: 4, background: C.orange, boxShadow: `0 0 18px ${rgba(C.orange, 0.8)}`}} /> : null}
      {hp > 0 ? <div style={{position: 'absolute', left: g.colX(0) - x, top: g.lineTop(14) - y, fontFamily: monoStack(MONO), fontSize: s, lineHeight: `${s * 1.5}px`, whiteSpace: 'pre', opacity: hp}}>{paintRust(X.HELPER)}</div> : null}
      {S.on('new', 198) ? <div style={{position: 'absolute', left: g.colX(0) - x, top: mix(g.lineTop(13), g.lineTop(15), hp) - y, fontFamily: monoStack(MONO), fontSize: s, lineHeight: `${s * 1.5}px`, color: R.punct}}>{'}'}</div> : null}
    </RustCard>
    <Svg>
      <path d={`M${BXX + 60},-60 L${BXX + 60},${BY} M${BXX + 360},-60 L${BXX + 360},${BY}`} stroke={W.steelD} strokeWidth={10} />
      <rect x={BXX} y={BY} width={420} height={108} rx={10} fill="#39414f" stroke={W.steel} strokeWidth={3} /><rect x={BXX} y={BY} width={420} height={16} rx={8} fill="#596273" />
      {[[90, done ? C.orange : '#1a1e26', done ? 1 : 0], [330, '#1a1e26', 0]].map(([dx, c, on], i) => <g key={i}><circle cx={BXX + +dx} cy={BY + 58} r={17} fill={c as string} stroke="#12151a" strokeWidth={4} />{on ? <circle cx={BXX + +dx} cy={BY + 58} r={26} fill={rgba(C.orange, 0.25)} /> : null}<rect x={BXX + +dx - 12} y={BY + 92} width={24} height={20} fill="#12151a" /></g>)}
      {cable(BXX + 90, p1, '#d9774a', 190)}<Clip x={p1.x} y={p1.y} r={p1.r} c="#d9774a" open={1 - S.ease('line', 8, 22)} />
      {cable(BXX + 330, p2, '#7f8aa0', 260)}<Clip x={p2.x} y={p2.y} r={p2.r} c="#7f8aa0" open={0.8} />
    </Svg>
    {S.on('note') ? <div style={{position: 'absolute', left: 890, top: 214, width: 350, opacity: S.ease('note', 14), transform: `translateX(${(1 - S.ease('note', 18)) * 40}px)`}}>
      <div style={{fontFamily: monoStack(MONO), fontSize: 52, fontWeight: 700, color: C.orange}}>#[test]</div>
      <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text, marginTop: 8, lineHeight: 1.3}}>an attribute: a note<br />attached to a piece<br />of code</div></div> : null}
    {S.on('plain') ? <Lab x={1130} y={g.lineTop(14) - 6} s={36} c={C.dim} o={S.ease('plain', 14, 22)} wt={600}>no <span style={{fontFamily: monoStack(MONO), color: C.orange}}>#[test]</span>: an ordinary helper</Lab> : null}
    {hp > 0 ? <Illus x={g.colX(28)} y={g.lineTop(15) + 6} o={hp} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 cargo test
export const S0203: React.FC = () => {
  const S = useS();
  const x = 100, y = 226, s = 26, g = termGeom(x, y, s), w = Math.round(98 * s * 0.6 + 72);
  const sum = X.RUN_1[3];
  const F = ['1 passed', '0 failed', '0 ignored', '0 measured', '0 filtered out'];
  const GX = 210, GY = 600, Q = 300, MOD = X.NEW_LIB.split('\n').slice(5).join('\n');
  const rule = S.ease('sum', 26);
  const cueOf = ['pass', 'fail', 'sum', 'sum', 'sum'], dl = [0, 0, 56, 64, 72];
  return (<>
    <H>Running it: <span style={{fontFamily: monoStack(MONO), color: C.blue}}>cargo test</span></H>
    <TerminalCard x={x} y={y} s={s} w={w} cmd="cargo test" cmdAt="cmd" lines={[{t: X.RUN_1[0], at: 'run', d: 40}, {t: X.RUN_1[1], at: 'name'}, {t: '', at: 'name'}, {t: sum, at: 'sum'}]} />
    <Word x={g.colX(X.RUN_1[1].lastIndexOf('ok'))} y={g.lineTop(2)} s={s} t="ok" c={C.green} at="ok" />
    <Word x={g.colX(13)} y={g.lineTop(4)} s={s} t="ok" c={C.green} at="sum" d={6} />
    {!S.on('sum', 10) ? <>
      <RustCard x={x} y={572} s={28} at="cmd" d={10} out="sum" code={MOD} title="src/lib.rs"
        hl={[{line: 3, at: 'cmd', d: 60, from: 4, to: 11, color: C.orange}, {line: 0, at: 'parts', from: 4, to: 9, color: C.violet}, {line: 4, at: 'parts', d: 22, from: 7, to: 15, color: C.blue}]} />
      <Lab x={880} y={640} s={36} c={C.text} w={860} wt={600} o={S.ease('cmd', 14, 60) * (1 - S.lin('sum', 8))}>builds a small program that runs every<br /><span style={{fontFamily: monoStack(MONO), color: C.orange}}>#[test]</span> function and reports on each</Lab>
    </> : null}
    {S.on('parts') ? <Svg>
      {[[5, 10, 'module', C.violet, 0], [12, 20, 'function', C.blue, 22]].map(([a, b, t, c, d]) => {
        const p = S.ease('parts', 12, d as number) * (1 - S.lin('sum', 10)), yy = g.lineTop(3) + 2, m = (g.colX(a as number) + g.colX(b as number)) / 2;
        return <g key={t as string} opacity={p}><path d={`M${g.colX(a as number)},${yy} L${g.colX(a as number)},${yy + 7} L${g.colX(b as number)},${yy + 7} L${g.colX(b as number)},${yy}`} fill="none" stroke={c as string} strokeWidth={3} /><text x={m} y={yy + 34} textAnchor="middle" fill={c as string} fontFamily={FONT} fontSize={26} fontWeight={700}>{t}</text></g>;
      })}</Svg> : null}
    <Verdict x={x + w} y={g.lineY(2)} v="ok" at="ok" />
    {/* the summary line, read as a measurement: the lab's grid, ruled by the gridlines effect */}
    {S.on('sum') ? <Fx x={GX - 10} y={GY - 10} w={5 * Q + 20} h={Q + 20} effects={[gridlines({gridSize: Q, lineWidth: 1 + 4 * rule, lineColor: `rgba(142,197,255,${(0.75 * rule).toFixed(3)})`, offsetX: Q / 2, offsetY: Q / 2})]}>
      <div style={{position: 'absolute', left: 10, top: 10, width: 5 * Q * rule, height: Q, background: `repeating-linear-gradient(90deg, ${rgba('#8ec5ff', 0.07)} 0 2px, transparent 2px 30px), repeating-linear-gradient(180deg, ${rgba('#8ec5ff', 0.07)} 0 2px, transparent 2px 30px), #141a24`}} />
    </Fx> : null}
    {F.map((t, i) => {
      if (!S.on(cueOf[i], dl[i] ?? 0)) return null;
      const p = S.ease(cueOf[i], 24, dl[i]), col = sum.indexOf(t, 16), [n, ...rest] = t.split(' ');
      const hot = i < 2, cx = mix(g.colX(col + t.length / 2), GX + (i + 0.5) * Q, p), cy = mix(g.lineY(4), GY + Q / 2, p);
      const c = i === 0 ? C.green : i === 1 ? C.text : C.slate;
      return <div key={t} style={{position: 'absolute', left: cx - 150, top: cy - 100, width: 300, height: 200, textAlign: 'center', transform: `scale(${mix(0.28, 1, p)})`, opacity: Math.min(1, p * 3) * (hot ? 1 : 0.6)}}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 116, fontWeight: 700, color: c, lineHeight: 1.15}}>{n}</div>
        <div style={{fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 500, color: c}}>{rest.join(' ')}</div></div>;
    })}
    {S.on('sum') ? <Lab x={GX} y={GY + Q + 24} s={24} o={S.ease('sum', 14, 30)} wt={600}>the time at the end of the line: yours will differ</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0204 The zeros
const Counter: React.FC<{x: number; y: number; t: string; drop: number}> = ({x, y, t, drop}) => ( // a parked counter on two wheels; (x, y) = floor under its middle
  <div style={{position: 'absolute', left: x - 190, top: y - 240 - (1 - drop) * 190, width: 380, height: 250, opacity: Math.min(1, drop * 2)}}>
    <svg width={380} height={250} style={{overflow: 'visible'}}>
      <defs><linearGradient id={'ct' + t[0]} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#596273" /><stop offset="1" stopColor="#333a47" /></linearGradient></defs>
      <ellipse cx={190} cy={240} rx={190} ry={10} fill="#000" opacity={0.45} />
      <rect x={10} y={0} width={360} height={196} rx={16} fill={`url(#ct${t[0]})`} stroke="#79839a" strokeWidth={3} />
      <rect x={132} y={20} width={116} height={112} rx={10} fill="#0e1116" stroke="#1b1f27" strokeWidth={6} /><rect x={136} y={72} width={108} height={4} fill="#000" />
      {[78, 302].map(cx => <g key={cx}><circle cx={cx} cy={206} r={34} fill={W.tyre} /><circle cx={cx} cy={206} r={19} fill="#8b93a1" /><circle cx={cx} cy={206} r={6} fill="#353b46" /></g>)}
    </svg>
    <div style={{position: 'absolute', left: 130, width: 120, top: 22, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 88, fontWeight: 700, color: C.text, lineHeight: '110px'}}>0</div>
    <div style={{position: 'absolute', left: 0, width: 380, top: 140, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: '#dfe5ee'}}>{t}</div>
  </div>
);
export const S0204: React.FC = () => {
  const S = useS();
  const U = [{t: 'ignored', k: 'ign', m: 'marked to skip'}, {t: 'filtered out', k: 'filt', m: 'not asked for'}, {t: 'measured', k: 'meas', m: 'speed tests, nightly'}];
  const XS = [370, 960, 1550], FY = 760;
  const up = S.ease('doc', 30), sc = mix(1.12, 1, up);
  const ts = 22, tx = 80, ty = 626, g = termGeom(tx, ty, ts), tw = Math.round(98 * ts * 0.6 + 72);
  const rise = S.ease('doc', 30, 6);
  const PX = 1520, PY = 600;
  return (<>
    <Hall y={mix(730, 450, up)} line={false} stripe={false} />
    <H>The zeros</H>
    {up < 1 ? <Out x={218} y={252} s={25} c={C.green} o={S.ease('zeros', 12) * (1 - up)} lines={[X.RUN_1[3]]} hot={(_, l) => <>{l.slice(0, 37)}<span style={{color: C.gold}}>{l.slice(37, 74)}</span>{l.slice(74)}</>} /> : null}
    <div style={{position: 'absolute', inset: 0, transform: `translate(0px, ${mix(0, -272, up)}px) scale(${sc})`, transformOrigin: `960px ${FY}px`}}>
      {U.map((u, i) => {
        const p = S.on(u.k) ? S.ease(u.k, 20) : 0;
        return <React.Fragment key={u.t}>
          <Counter x={XS[i]} y={FY} t={u.t} drop={S.ease('zeros', 28, i * 7)} />
          {p > 0 ? <div style={{position: 'absolute', left: mix(XS[i] + 520, XS[i] - 205, p), top: FY - 34, width: 410, height: 92, opacity: Math.min(1, p * 2)}}>
            <svg width={410} height={92} style={{overflow: 'visible'}}><ellipse cx={205} cy={90} rx={205} ry={7} fill="#000" opacity={0.4} /><path d="M0,90 L34,16 C40,6 46,2 58,2 L352,2 C364,2 370,6 376,16 L410,90 Z" fill="#e2b23c" stroke="#7a5d17" strokeWidth={3} /><path d="M38,12 L372,12" stroke="#fff" strokeOpacity={0.5} strokeWidth={5} /></svg>
            <div style={{position: 'absolute', left: 0, right: 0, top: 24, textAlign: 'center', fontFamily: FONT, fontSize: 33, fontWeight: 800, color: W.ink}}>{u.m}</div></div> : null}
        </React.Fragment>;
      })}
    </div>
    {S.on('doc') ? <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - rise) * 460}px)`}}>
      <TerminalCard x={tx} y={ty} s={ts} w={tw} at="doc" cmd="" title="Terminal · the same run, further down" lines={[{t: X.RUN_1[3], at: 'doc', c: C.dim}, {t: '', at: 'doc'}, {t: X.DOC_HEAD, at: 'doc'}, {t: '', at: 'doc'}, {t: X.DOC_0[0], at: 'doc'}, {t: '', at: 'doc'}, {t: X.DOC_0[2], at: 'doc'}]} />
      <Word x={g.colX(3)} y={g.lineTop(2)} s={ts} t="Doc-tests" c={C.green} at="doc" d={4} />
      {S.on('none') ? <div style={{position: 'absolute', left: g.colX(0) - 8, top: g.lineTop(4), width: 15 * g.cw + 16, height: g.lh, border: `3px solid ${C.gold}`, borderRadius: 8, boxSizing: 'border-box', opacity: S.ease('none', 10)}} /> : null}
    </div> : null}
    {S.on('page') ? <>
      <Svg><path d={`M${PX},${g.lineY(2)} L${mix(PX, g.colX(19), S.ease('page', 22, 22))},${g.lineY(2)}`} stroke={C.green} strokeWidth={3} opacity={S.lin('page', 6, 22)} /></Svg>
      <div style={{position: 'absolute', left: PX, top: PY + (1 - S.sp('page')) * 60, width: 310, height: 362, opacity: S.lin('page', 8), background: 'linear-gradient(180deg,#f3efe4,#dcd6c6)', borderRadius: 8, boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 26, top: 22, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: '#2b261d'}}>add</div>
        {[70, 92].map((yy, i) => <div key={yy} style={{position: 'absolute', left: 26, top: yy, width: 250 - i * 70, height: 9, borderRadius: 4, background: '#a9a08c'}} />)}
        <div style={{position: 'absolute', left: 22, top: 122, width: 266, height: 128, borderRadius: 8, background: '#23272f', border: `4px solid ${C.green}`, boxSizing: 'border-box', boxShadow: `0 0 0 ${6 * S.ease('page', 16, 10)}px ${rgba(C.green, 0.25)}`}}>
          <div style={{position: 'absolute', left: 16, top: 16, fontFamily: monoStack(MONO), fontSize: 22, lineHeight: 1.5, whiteSpace: 'pre'}}>{paintRust('let sum =')}{'\n  '}{paintRust('add(2, 2);')}</div></div>
        {[276, 298, 320].map((yy, i) => <div key={yy} style={{position: 'absolute', left: 26, top: yy, width: 256 - i * 62, height: 9, borderRadius: 4, background: '#a9a08c'}} />)}
      </div>
      <Illus x={PX + 70} y={PY - 42} o={S.lin('page', 8, 6)} />
    </> : null}
  </>);
};
