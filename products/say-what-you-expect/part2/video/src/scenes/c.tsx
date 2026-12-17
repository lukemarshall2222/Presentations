// Picking tests.
import React from 'react';
import {C, FONT, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, termGeom} from '../rustkit';
import {Lab, Illus, Fx, Question, useGapDim} from '../motifs';
import {Defs, StageFront, StageFloor, Sheet, Under, Person, Guitar, Mic, Beam, Riser, Knob, Tx, MONOF, HAND, MARK, INK, dedent, mix} from '../world';
import {Verdict} from '../verdict';
import {NAMES, RUN_100, TWO_NAMES_ERR, TWO_NAMES_OK, TWO_NAMES_SUM, FILTER_ADD_SUM, FILTER_TESTS_SUM, IGNORED_SRC, IGNORED_RUN, IGNORED_SUM, ONLY_IGNORED, ONLY_IGNORED_SUM, INCLUDE_IGNORED, INCLUDE_IGNORED_SUM} from '../code';
import {Cmd, Write} from './a';
import {PauseHead} from './b';
import {glow} from '@remotion/effects/glow';

/** The three tests as performers, always in the same clothes. */
const LOOK = [{c: C.teal, hat: '#33506b', skin: '#c99a76'}, {c: C.orange, hair: '#14100e', skin: '#8a5a3c', front: <Guitar bass c="#3f6f8f" />, lh: [-96, -236] as [number, number], rh: [44, -206] as [number, number], lb: -1}, {c: C.violet, hair: '#6b4426', skin: '#dcb08c', front: <Guitar />, lh: [-96, -236] as [number, number], rh: [44, -206] as [number, number], lb: -1}];
/** A name on a black plate, centred on x. */
const Plate: React.FC<{x: number; y: number; t: string; s?: number; c?: string; o?: number}> = ({x, y, t, s = 24, c = C.text, o = 1}) => {
  const w = t.length * s * 0.6 + 28;
  return <g opacity={o}><rect x={x - w / 2} y={y - s * 0.95} width={w} height={s * 1.9} rx={7} fill="#101216" stroke={rgba(C.slate, 0.5)} strokeWidth={2} /><Tx x={x} y={y + s * 0.34} s={s} mono c={c}>{t}</Tx></g>;
};

// ------------------------------------------------------------------ S0401 By name
export const S0401: React.FC = () => {
  const S = useS();
  const X = [430, 850, 1270], TY = 722, g = termGeom(100, TY, 22);
  const step = S.on('name', 50) ? S.sp('name', 50, {damping: 17, stiffness: 80}) : 0;
  const key = S.on('name') ? interpolate(S.f, [S.at('name'), S.at('name', 5), S.at('name', 50), S.at('name', 56)], [0, 1, 1, 0], CL) : 0;
  const say = S.lin('name', 26, 24);
  const sum = RUN_100[3], a = sum.indexOf('2 filtered'), x0 = g.colX(a), x1 = g.colX(a + '2 filtered out'.length), xm = (x0 + x1) / 2;
  const rule = S.ease('filtered', 20, 2);
  return (<>
    <H at="full">By name</H>
    <Svg>
      <Defs />
      <StageFront x={60} y={226} w={1800} h={476} fl={160} dark={0.45}>
        <Beam x1={1270} y1={226} x2={1270} y2={664} w1={50} w2={360} o={step} />
        {[0, 1, 2].map(i => {
          const f = i === 2 ? step : 0, p = S.sp('full', 4 + i * 5);
          return <g key={i} style={{filter: `brightness(${0.42 + 0.58 * f})`}} opacity={Math.min(1, p * 1.4)}><Person x={X[i]} y={mix(594, 668, f)} s={mix(0.7, 0.86, f)} {...LOOK[i]} walk={f > 0 && f < 0.96 ? f * 9 : 0} /></g>;
        })}
      </StageFront>
      {NAMES.map((n, i) => <Plate key={n} x={X[i]} y={266} t={n} s={26} c={i === 2 && step > 0.3 ? C.text : C.dim} o={S.ease('full', 10, 8 + i * 5)} />)}
      {/* the sound desk and its talkback mic */}
      <g opacity={S.ease('full', 12)}>
        <path d="M1450,796 L1830,796 L1860,976 L1430,976 Z" fill="url(#w-plate)" stroke="#4c5361" strokeWidth={3} /><path d="M1450,796 L1830,796 L1833,808 L1447,808 Z" fill="#fff" opacity={0.15} />
        {[0, 1, 2, 3, 4, 5].map(i => <g key={i}><Knob x={1500 + i * 44} y={838} r={12} a={-60 + i * 23} /><rect x={1496 + i * 45} y={866} width={7} height={84} rx={3} fill="#0d0f13" /><rect x={1486 + i * 45} y={884 + (i * 37) % 44} width={27} height={18} rx={3} fill="#c9ced8" /></g>)}
        <rect x={1764} y={872} width={72} height={60} rx={9} fill={key > 0 ? C.gold : '#3a404c'} stroke="#0d0f13" strokeWidth={4} /><Tx x={1800} y={908} s={20} c={key > 0 ? INK : C.dim} w={800}>TALK</Tx>
        {key > 0 ? <rect x={1752} y={860} width={96} height={84} rx={18} fill={C.gold} opacity={0.22 * key} /> : null}
        <path d="M1790,800 C1800,740 1740,748 1722,762" fill="none" stroke="#767e8e" strokeWidth={9} strokeLinecap="round" /><Mic x={1672} y={786} r={-112} s={0.55} />
      </g>
    </Svg>
    {say > 0 && say < 1 ? <div style={{position: 'absolute', left: mix(1560, 1170, say) , top: 700 - 330 * say - 60 * Math.sin(say * Math.PI), width: 200, textAlign: 'center', fontFamily: MONOF, fontSize: 28, fontWeight: 700, color: C.gold, background: '#2c2518', border: `2px solid ${rgba(C.gold, 0.7)}`, borderRadius: 24, padding: '6px 0', opacity: interpolate(say, [0, 0.1, 0.9, 1], [0, 1, 1, 0])}}>one_hundred</div> : null}
    <TerminalCard x={100} y={TY} s={22} at="full" d={6} cmd="cargo test one_hundred" cmdAt="name" lines={[{t: RUN_100[0], at: 'name', d: 60}, {t: RUN_100[1], at: 'name', d: 72, c: C.green}, {t: '', at: 'passed'}, {t: RUN_100[3], at: 'passed'}]} />
    <Svg>
      {/* 2 filtered out: the two still at the back */}
      {rule > 0 ? <g fill="none" stroke={C.gold} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
        <path d={`M${x0},${g.lineTop(4) - 3} L${x1},${g.lineTop(4) - 3}`} opacity={rule} />
        <path d={`M${xm},${g.lineTop(4) - 6} L${xm},712 L${X[0]},712 L${X[0]},612`} strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - rule)} />
        <path d={`M${X[1]},712 L${X[1]},612`} strokeDasharray="110 110" strokeDashoffset={110 * (1 - S.ease('filtered', 12, 10))} opacity={S.on('filtered', 10) ? 1 : 0} />
      </g> : null}
    </Svg>
    <Illus x={1156} y={TY + 8} t="output trimmed" o={S.ease('passed', 10)} />
    <Verdict x={1270 + (11 * 26 * 0.6 + 28) / 2} y={266} v="ok" at="name" d={74} s={0.85} />
  </>);
};

// ------------------------------------------------------------------ S0402 More than one name
export const S0402: React.FC = () => {
  const S = useS();
  const s = 0.62;
  const one = S.on('one') ? S.sp('one', 0, {damping: 17, stiffness: 90}) : 0;
  // the second name steps up, finds no room, steps back down
  const t = S.on('err') ? interpolate(S.f, [S.at('err'), S.at('err', 14), S.at('err', 20), S.at('err', 36)], [0, 1, 1, 0], {...CL, easing: (x: number) => x * x * (3 - 2 * x)}) : 0;
  const right = S.ease('many', 16), roll = S.on('put', 10) ? S.sp('put', 10, {damping: 18, stiffness: 60}) : 0;
  const up = (d: number) => S.on('both', d) ? S.sp('both', d, {damping: 15, stiffness: 90}) : 0;
  const u1 = up(-4), u2 = up(6);
  const fl = 640, cmd1 = 'cargo test one_hundred add_two_and_two';
  return (<>
    <H at="what">More than one name</H>
    <Svg>
      <Defs />
      <StageFront x={60} y={226} w={870} h={450} fl={120} dark={0.15}>
        <Beam x1={380} y1={226} x2={380} y2={590} w1={40} w2={320} o={0.45 * one} />
        {/* a step with room for one */}
        <g opacity={S.ease('what', 12)}>
          <ellipse cx={380} cy={642} rx={170} ry={12} fill="#000" opacity={0.4} />
          <path d="M262,556 L498,556 L520,580 L240,580 Z" fill="#8a6b4c" /><rect x={240} y={580} width={280} height={60} fill="url(#w-wood)" /><rect x={240} y={580} width={280} height={6} fill="#b08a64" />
          <Tx x={380} y={620} s={26} mono c={C.gold}>[TESTNAME]</Tx>
        </g>
        <Person x={mix(150, 380, one)} y={mix(fl, 572, one)} s={s} {...LOOK[2]} walk={one > 0 && one < 0.95 ? one * 8 : 0} />
        <Person x={mix(mix(820, 730, one), 548, t)} y={mix(fl, 592, t)} s={s} {...LOOK[0]} lean={-7 * t} walk={t > 0.05 && t < 0.95 ? t * 5 : 0} flip />
      </StageFront>
      <g opacity={right}>
        <StageFront x={990} y={226} w={870} h={450} fl={120} dark={0.15}>
          <Beam x1={1500} y1={226} x2={1500} y2={590} w1={60} w2={620} o={0.45 * Math.min(u1, u2)} />
          <g transform={`translate(${(1 - roll) * 900},0)`}>{roll > 0 ? <Riser x={1500} y={560} w={600} h={62} name="[ARGS]..." nameS={26} roll={(1 - roll) * -900} c={C.gold} lit={u1} /> : null}</g>
          <Person x={mix(1150, 1390, u1)} y={mix(fl, 552, u1) - 30 * Math.sin(Math.min(1, u1) * Math.PI)} s={s} {...LOOK[2]} walk={u1 > 0 && u1 < 0.95 ? u1 * 7 : 0} />
          <Person x={mix(1064, 1620, u2)} y={mix(fl, 552, u2) - 30 * Math.sin(Math.min(1, u2) * Math.PI)} s={s} {...LOOK[0]} walk={u2 > 0 && u2 < 0.95 ? u2 * 9 : 0} />
        </StageFront>
      </g>
      <Plate x={mix(170, 380, one)} y={252} t={NAMES[2]} o={S.ease('what', 12)} /><Plate x={mix(mix(800, 740, one), 660, t)} y={252} t={NAMES[0]} o={S.ease('what', 12)} />
      {right > 0 ? <><Plate x={1390} y={252} t={NAMES[2]} o={S.ease('both', 10)} /><Plate x={1640} y={252} t={NAMES[0]} o={S.ease('both', 10, 8)} /></> : null}
    </Svg>
    <TerminalCard x={60} y={700} w={870} s={22} at="what" cmd={cmd1} cmdAt="one" lines={TWO_NAMES_ERR.map((l, i) => ({t: l, at: 'err', d: 16 + i * 4, c: i === 0 ? C.red : undefined}))} />
    {S.on('many') ? <TerminalCard x={990} y={700} w={870} s={22} at="many" d={4} cmd="cargo test -- one_hundred add_two_and_two" cmdAt="put" lines={[...TWO_NAMES_OK.map((l, i) => ({t: l, at: 'both', d: 8 + i * 4, c: i ? C.green : undefined})), {t: TWO_NAMES_SUM, at: 'both', d: 24}]}>
      <div style={{position: 'absolute', left: 32 + 13 * 13.2 - 5, top: 68, width: 2 * 13.2 + 10, height: 33, borderRadius: 6, background: rgba(C.gold, 0.25), opacity: S.ease('put', 12, 34)}} />
    </TerminalCard> : null}
    <Illus x={704} y={708} t="output trimmed" o={S.ease('err', 10, 16)} />
    <Illus x={1634} y={708} t="output trimmed" o={S.ease('both', 10, 10)} />
  </>);
};

// ------------------------------------------------------------------ S0403 Part of a name (pause)
export const S0403: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.0), hush = useGapDim(0.55);
  const X = 70, W = 1010, RH = 132, fs = 54, cw = fs * 0.6, tx = X + 60;
  const ys = [236, 388, 540];
  const litAdd = S.ease('add', 12, 20) * (1 - S.ease('mod', 10));
  const g = S.ease('ans', 22) * 1;
  const mod = S.ease('mod', 16);
  return (<>
    <PauseHead>Part of a name</PauseHead>
    <div style={{opacity: hush}}>
      {NAMES.map((n, i) => {
        const p = S.sp('part', 2 + i * 5), off = i === 2 ? litAdd : 0;
        return <div key={n} style={{position: 'absolute', left: X, top: ys[i], width: W, height: RH, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * -60}px)`}}>
          {/* a dark sign box in a steel frame */}
          <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: 'linear-gradient(180deg,#0d0f14,#171a21)', border: '6px solid #5c6372', boxShadow: 'inset 0 8px 20px rgba(0,0,0,0.7), 0 14px 30px rgba(0,0,0,0.45)'}} />
          {[16, W - 28].map(l => [16, RH - 28].map(t => <div key={`${l}${t}`} style={{position: 'absolute', left: l, top: t, width: 12, height: 12, borderRadius: 6, background: '#767e8e'}} />))}
          <div style={{position: 'absolute', left: tx - X, top: 0, height: RH, lineHeight: `${RH}px`, fontFamily: MONOF, fontSize: fs, fontWeight: 700, whiteSpace: 'pre'}}>
            {`tests::${n}`.split('').map((ch, k) => {
              const pre = k < 7, add = i < 2 && k >= 7 && k < 10;
              const base = pre ? mix(0.36, 0.95, S.ease('full', 12)) : 0.95 - 0.62 * off;
              return <span key={k} style={{color: add && litAdd > 0 ? C.gold : pre && S.on('full') ? C.dim : C.text, opacity: add && litAdd > 0 ? 1 : base, textShadow: add && litAdd > 0 ? `0 0 ${18 * litAdd}px ${rgba(C.gold, 0.8)}` : undefined}}>{ch}</span>;
            })}
          </div>
        </div>;
      })}
      {/* the same five letters in every name */}
      {g > 0 ? <Fx x={X + 14} y={ys[0] + 10} w={250} h={ys[2] + RH - ys[0] - 20} effects={[glow({radius: 26, intensity: 1.5 * g * (1 - 0.35 * S.ease('full', 20)), threshold: 0, color: C.gold})]}>
        {ys.map((y, i) => <div key={y} style={{position: 'absolute', left: tx - X - 14, top: y - ys[0] - 10, height: RH, lineHeight: `${RH}px`, fontFamily: MONOF, fontSize: fs, fontWeight: 700, color: C.gold, opacity: S.ease('ans', 12, i * 4)}}>tests</div>)}
      </Fx> : null}
    </div>
    {/* what the prefix is */}
    {S.on('mod') ? <Svg style={{opacity: mod * hush}}>
      <path d={`M${tx - 4},694 L${tx - 4},712 L${tx + 5 * cw + 2},712 L${tx + 5 * cw + 2},694`} fill="none" stroke={C.gold} strokeWidth={4} strokeLinejoin="round" />
      <Tx x={tx} y={752} s={30} a="start" c={C.gold}>the module</Tx>
      {S.on('full') ? <g opacity={S.ease('full', 12, 20)}><path d={`M${tx + 7 * cw},694 L${tx + 7 * cw},712 L${tx + 18 * cw},712 L${tx + 18 * cw},694`} fill="none" stroke={C.text} strokeWidth={4} strokeLinejoin="round" /><Tx x={tx + 7 * cw} y={752} s={30} a="start">the function</Tx></g> : null}
    </Svg> : null}
    <div style={{opacity: Math.max(dim, 0)}}>
      {S.on('add') ? <TerminalCard x={1120} y={236} w={740} s={24} at="add" cmd="cargo test add" lines={[{t: FILTER_ADD_SUM, at: 'two'}]} /> : null}
      <Illus x={1634} y={244} t="output trimmed" o={S.ease('two', 10)} />
    </div>
    {S.on('ans') ? <><TerminalCard x={1120} y={460} w={740} s={24} at="ans" cmd="cargo test tests" lines={[{t: FILTER_TESTS_SUM, at: 'ans', d: 42}]} /><Illus x={1634} y={468} t="output trimmed" o={S.ease('ans', 10, 42)} /></> : null}
    {S.on('so') ? <div style={{position: 'absolute', left: 70, top: 836, width: 1500, opacity: S.ease('so', 14), transform: `translateY(${(1 - S.sp('so')) * 30}px)`, display: 'flex', alignItems: 'center', gap: 30}}>
      <div style={{position: 'relative', width: 640, height: 88}}><Cmd x={0} y={0} w={640} s={42} t={<>cargo test <b style={{color: C.gold}}>tests</b></>} hot={1} /></div>
      <span style={{fontFamily: FONT, fontSize: 40, fontWeight: 700}}>runs everything in one module</span>
    </div> : null}
    <Question at="q" x={100} y={102} w={1480}>What does <span style={{fontFamily: MONOF, color: C.gold}}>cargo test tests</span> run?</Question>
    <Ring x={1490} y={440} />
  </>);
};

// ------------------------------------------------------------------ S0404 Set one aside
const SH = {x: 80, y: 268, w: 600, h: 680};
export const S0404: React.FC = () => {
  const S = useS();
  const down = S.on('put', 34) ? S.sp('put', 34, {damping: 17, stiffness: 70}) : 0;
  const ruleP = S.lin('put', 18, 14);
  const yE = mix(310, 540, down);
  return (<>
    <StageFloor lx={22} ly={50} />
    <H at="slow" color={C.gold}>Set one aside</H>
    <Svg>
      <Defs />
      <Sheet {...SH} r={-1.6} head="SET LIST">
        <Write id="ig0" x={70} y={190} w={300} s={66} p={S.lin('slow', 12, 2)}>it_works</Write>
        <g transform={`translate(0,${yE - 310})`}><Write id="ig1" x={70} y={310} w={460} s={66} p={S.lin('slow', 14, 16)}>expensive_test</Write></g>
        {/* it takes an hour */}
        <g opacity={S.ease('slow', 12, 46) * (1 - S.ease('put', 10))} transform="translate(470,420)"><circle r={52} fill="none" stroke={INK} strokeWidth={7} /><path d={`M0,0 L0,-36 M0,0 L${30 * Math.sin(S.f / 14)},${-30 * Math.cos(S.f / 14)}`} stroke={INK} strokeWidth={7} strokeLinecap="round" /></g>
        {ruleP > 0 ? <path d="M40,268 C200,258 400,276 560,262" stroke="#b0413e" strokeWidth={9} strokeLinecap="round" fill="none" strokeDasharray="540 540" strokeDashoffset={540 * (1 - ruleP)} /> : null}
        <g opacity={S.ease('put', 12, 44)}><Tx x={SH.w / 2} y={420} s={58} c="#b0413e" mark>encore</Tx></g>
      </Sheet>
    </Svg>
    <RustCard x={850} y={216} w={960} s={25} at="slow" d={4} code={dedent(IGNORED_SRC)} lineAt={dedent(IGNORED_SRC).split('\n').map((_, i) => i === 7 ? 'put' : undefined)} hl={[{line: 7, at: 'put', from: 0, to: 9, color: C.orange}, {line: 9, at: 'slow', d: 50, out: 'put', color: C.gold, from: 4, to: 37}]} />
    <TerminalCard x={850} y={706} w={960} s={24} at="put" d={40} cmd="cargo test" lines={[{t: IGNORED_RUN[0], at: 'shows'}, {t: IGNORED_RUN[1], at: 'ign', c: C.gold}, {t: IGNORED_RUN[2], at: 'shows', d: 6, c: C.green}, {t: IGNORED_SUM, at: 'not'}]} />
    <Illus x={1584} y={714} t="output trimmed" o={S.ease('not', 10)} />
    <Verdict x={SH.x + SH.w - 2} y={784} v="ignored" at="ign" d={4} s={0.8} />
  </>);
};

// ------------------------------------------------------------------ S0405 And run it later
const Mini: React.FC<{x: number; y: number; top: number; bot: number; rule?: boolean; p: number}> = ({x, y, top, bot, rule, p}) => p <= 0 ? null : (
  <g transform={`translate(${x},${y}) scale(${p}) rotate(2)`}>
    <rect x={-90} y={-104} width={188} height={220} rx={3} fill="#000" opacity={0.35} /><rect x={-96} y={-112} width={188} height={220} rx={3} fill="#efe9da" />
    <path d="M-40,-82 L38,-84" stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
    <path d="M-68,-40 L6,-42" stroke={top ? '#1f9e63' : INK} strokeWidth={12} strokeLinecap="round" opacity={top ? 1 : 0.2} />
    {rule ? <path d="M-84,4 L80,0" stroke="#b0413e" strokeWidth={6} strokeLinecap="round" /> : null}
    <path d="M-68,54 L58,50" stroke={bot ? '#1f9e63' : INK} strokeWidth={12} strokeLinecap="round" opacity={bot ? 1 : 0.2} />
  </g>
);
export const S0405: React.FC = () => {
  const S = useS();
  const only = S.ease('only', 14, 6), ev = S.ease('every', 14, 6);
  const rub = S.ease('every', 22, 4);
  const topO = mix(1, mix(0.18, 1, ev), only);
  const spot = S.ease('time', 24, 20);
  const pool = <radialGradient id="enc"><stop offset="0" stopColor="#ffd98f" stopOpacity="0.85" /><stop offset="1" stopColor="#ffd98f" stopOpacity="0" /></radialGradient>;
  const box = (y: number, o: number) => <div style={{position: 'absolute', left: 740 + 32 + 13 * 14.4 - 5, top: y + 68, width: 2 * 14.4 + 10, height: 36, borderRadius: 6, background: rgba(C.gold, 0.32), opacity: o}} />;
  return (<>
    <StageFloor lx={22} ly={50} />
    <H at="time" color={C.gold}>And run it later</H>
    <Svg>
      <Defs /><defs>{pool}</defs>
      <Sheet {...SH} x={70} w={580} r={-1.6} head="SET LIST">
        <ellipse cx={290} cy={mix(526, 370, ev)} rx={290} ry={mix(130, 290, ev)} fill="url(#enc)" opacity={0.9 * Math.max(spot * 0.7, only)} />
        <g opacity={topO}><Tx x={66} y={190} s={66} c={INK} hand a="start">it_works</Tx></g>
        <Tx x={66} y={540} s={66} c={INK} hand a="start">expensive_test</Tx>
        <Under x={66} y={214} w={218} p={S.lin('every', 9, 14)} /><Under x={66} y={564} w={376} p={S.lin('only', 9, 10)} />
        <g opacity={1 - S.ease('every', 14, 14)}><Tx x={290} y={420} s={58} c="#b0413e" mark>encore</Tx></g>
        <clipPath id="rubbed"><rect x={570 * rub} y={230} width={600} height={70} /></clipPath>
        <path d="M36,268 C196,258 386,276 544,262" stroke="#b0413e" strokeWidth={9} strokeLinecap="round" fill="none" clipPath="url(#rubbed)" />
        {rub > 0 && rub < 1 ? <g transform={`translate(${540 * rub},${262 + 10 * Math.sin(rub * 30)}) rotate(-14)`}><rect x={-44} y={-26} width={88} height={52} rx={10} fill="#e79a9a" /><rect x={-44} y={-26} width={34} height={52} rx={10} fill="#6aa9ff" /><rect x={-44} y={-26} width={88} height={52} rx={10} fill="url(#w-shadeD)" opacity={0.6} /></g> : null}
      </Sheet>
      <Mini x={1740} y={400} top={0} bot={1} rule p={S.on('only') ? S.sp('only', 20) : 0} /><Mini x={1740} y={766} top={1} bot={1} p={S.on('every') ? S.sp('every', 24) : 0} />
    </Svg>
    <TerminalCard x={740} y={270} w={850} s={24} at="only" cmd="cargo test -- --ignored" lines={[{t: ONLY_IGNORED[0], at: 'only', d: 50}, {t: ONLY_IGNORED[1], at: 'only', d: 54, c: C.green}, {t: ONLY_IGNORED_SUM, at: 'only', d: 60}]}>{null}</TerminalCard>
    <TerminalCard x={740} y={610} w={850} s={24} at="every" cmd="cargo test -- --include-ignored" lines={[{t: INCLUDE_IGNORED[0], at: 'every', d: 60}, {t: INCLUDE_IGNORED[1], at: 'every', d: 64, c: C.green}, {t: INCLUDE_IGNORED[2], at: 'every', d: 68, c: C.green}, {t: INCLUDE_IGNORED_SUM, at: 'every', d: 72}]} />
    {S.on('only') ? <Illus x={1364} y={278} t="output trimmed" o={S.ease('only', 10, 60)} /> : null}{S.on('every') ? <Illus x={1364} y={618} t="output trimmed" o={S.ease('every', 10, 72)} /> : null}
    {box(270, S.ease('after', 12))}{box(610, S.ease('after', 12, 6))}
    <Lab x={740} y={920} s={30} c={C.gold} o={S.ease('after', 14, 10)}>options for the test program, so after the <span style={{fontFamily: MONOF}}>--</span></Lab>
  </>);
};
void HAND; void MARK;
