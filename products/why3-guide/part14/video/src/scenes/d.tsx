// Chapters 4 and 5: the contract that vanished; close.
import React from 'react';
import {paper} from '@remotion/effects/paper';
import {C, FONT, MONO, In, H, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, W, GEN, GoalChip, CodeAt, cardH, Mark, Lb, Note, Term, ChipAt, m, YN, Tx, Slab, Drip, DRIPS, C_LINES, J_LINES, lerp, clamp01, mix, tok} from './_shared';
import {ADD_W, ADD_J, EXN_W, EXN_J, ADD2_W, ADD2_J} from './_code';
import {DIR1, DIR2, THROWN, INT32_MAX} from '../model';
const SRC = 'copied from the source';
const ATT = C.amber;

// ================================================================ S0401 Where did the precondition go? (paper)
const INK = '#2b2a26';
export const S0401: React.FC = () => {
  const S = useS();
  const Y1 = 222, Y2 = Y1 + cardH(ADD_W) + 14;
  const PX = 1440, PY = 222, PWd = 380, PH = 590;
  const up = S.sp('req', 4, {damping: 17});
  const walk = S.lin('walk', 80);
  const sig = (i: number, t: string) => S.on('sign', i * 14) ? <div style={{position: 'absolute', left: PX + 30, top: PY + 322 + i * 62, width: PWd - 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: S.lin('sign', 8, i * 14), color: INK}}><span style={{fontFamily: FONT, fontStyle: 'italic', fontWeight: 700, fontSize: 32, color: '#27407a'}}>{t}</span><YN ok s={36} /></div> : null;
  return (
    <>
      <H color={W.unknown}>Where did the precondition go?</H>
      <CodeAt at="why" x={100} y={Y1} code={ADD_W} title="WhyML" tag={SRC} kind="proved" hl={S.on('java') ? [] : S.on('ens') ? [4, 5, 6] : S.on('req') ? [3] : []} hlColor={W.spec} />
      <CodeAt at="java" x={100} y={Y2} w={1323} code={ADD_J} lang="java" title="Directory.java" tag="generated" kind="generated" hl={S.on('java', 30) ? [3] : []} hlColor={GEN} />
      {/* the agreement */}
      {S.on('req') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${(1 - up) * 30}px)`, opacity: clamp01(up * 1.5), color: C.text}}>
        <Fx x={PX} y={PY} w={PWd} h={PH} effects={[paper({amount: 0.85, colorFront: '#e6dcc2', colorBack: '#faf5e6', contrast: 0.3, roughness: 0.35, fiber: 0.45, crumples: 0.15, folds: 0.4, foldCount: 3, drops: 0.06, seed: 14, scale: 0.7})]}><div style={{width: PWd, height: PH, background: '#f4ecd6'}} /></Fx>
        <div style={{position: 'absolute', left: PX + 30, top: PY + 24, width: PWd - 60, color: INK, fontFamily: FONT}}>
          <div style={{fontSize: 34, fontWeight: 800, color: INK, borderBottom: `3px solid ${INK}`, paddingBottom: 8}}>Agreement</div>
          <div style={{fontSize: 27, lineHeight: 1.35, marginTop: 14, color: INK}}><b style={{color: '#6a3fa0'}}>requires</b> the name isn't there yet</div>
          <div style={{fontSize: 27, lineHeight: 1.35, marginTop: 10, color: INK, opacity: S.lin('ens', 10)}}><b style={{color: '#6a3fa0'}}>ensures</b> afterwards it is, with these details</div>
          <div style={{fontSize: 26, fontWeight: 700, marginTop: 14, color: '#6b6757', opacity: S.lin('sign', 8)}}>signed by its callers</div></div>
        {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: PX + 30, top: PY + 366 + i * 62 + (i === 2 ? 30 : 0), width: PWd - 60, height: 2, background: '#8d8671', opacity: S.lin('sign', 8)}} />)}
        {sig(0, 'WhyML caller')}{sig(1, 'WhyML caller')}
        {S.on('walk') ? <div style={{position: 'absolute', left: PX + 30, top: PY + 524, width: PWd - 60, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: '#a5453c', opacity: S.lin('walk', 10)}}>Java caller: not signed</div> : null}
      </div> : null}
      {S.on('walk') ? <div style={{position: 'absolute', left: lerp(100, 1180, walk), top: 868, color: C.text, display: 'flex', alignItems: 'center', gap: 16, opacity: S.lin('walk', 8)}}>
        <svg width={50} height={92}><g transform={`translate(25,90)`}><line x1={0} y1={-34} x2={14 * Math.sin(S.f / 4 * (walk < 1 ? 1 : 0))} y2={0} stroke={GEN} strokeWidth={11} strokeLinecap="round" /><line x1={0} y1={-34} x2={-14 * Math.sin(S.f / 4 * (walk < 1 ? 1 : 0))} y2={0} stroke={GEN} strokeWidth={11} strokeLinecap="round" /><rect x={-15} y={-68} width={30} height={40} rx={9} fill={GEN} /><circle cx={0} cy={-78} r={12} fill="#e6b78d" /></g></svg>
        <div style={{fontFamily: MONO, fontSize: 31, fontWeight: 700, color: C.text, background: '#1d2440', border: `3px solid ${GEN}`, borderRadius: 12, padding: '14px 22px', whiteSpace: 'nowrap'}}>dir.addEmployee("Ada", …);</div></div> : null}
      <Note at="java" d={20} y={968}>The two lists order phone and room differently: addEmployee(name, phone, room, …) builds new Employee(name, room, phone, …)</Note>
      <Illus x={1610} y={146} at="req" />
    </>
  );
};

// ================================================================ S0402, S0403 a wine rack
const Bottle: React.FC<{x: number; y: number; t: string; c: string; o?: number; clipId?: string}> = ({x, y, t, c, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <path d="M0,-44 H250 Q286,-44 306,-20 L366,-16 V16 L306,20 Q286,44 250,44 H0 Q-10,44 -10,34 V-34 Q-10,-44 0,-44 Z" fill={c} stroke="#0a0f1f" strokeWidth={4} /><rect x={360} y={-20} width={44} height={40} rx={6} fill="#b98a4a" stroke="#0a0f1f" strokeWidth={3} /><path d="M10,-30 H240" stroke="#fff" strokeWidth={6} opacity={0.2} strokeLinecap="round" />
    <rect x={18} y={-32} width={236} height={64} rx={6} fill="#f7efd9" /><Tx x={136} y={10} s={29} mono c="#2a2418">{t}</Tx>
  </g>
);
const RK = {x: 240, y: 620, w: 470, h: 150};
const Rack: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <g>
    <rect x={RK.x - 30} y={RK.y - 24} width={2 * RK.w + 90} height={2 * RK.h + 78} rx={16} fill="#6b4526" stroke="#3a2412" strokeWidth={6} />
    {[0, 1, 2, 3].map(i => { const x = RK.x + (i % 2) * (RK.w + 30), y = RK.y + Math.floor(i / 2) * (RK.h + 30); return <g key={i}><rect x={x} y={y} width={RK.w} height={RK.h - 30} rx={10} fill="#24160b" stroke={i === 0 ? C.gold : '#3a2412'} strokeWidth={i === 0 ? 5 : 4} /><rect x={x + RK.w / 2 - 90} y={y + RK.h - 32} width={180} height={38} rx={6} fill={i === 0 ? '#f0cf8a' : '#8a6a42'} /><Tx x={x + RK.w / 2} y={y + RK.h - 3} s={28} mono c="#2a1a08">{i === 0 ? '"Ada"' : '…'}</Tx></g>; })}
    {children}
  </g>
);
export const S0402: React.FC = () => (
  <>
    <H color={C.amber}>Your turn: twice the same name</H>
    <Svg><Rack /></Svg>
    <In at="q" x={240} y={250} from="left"><svg width={1100} height={110} style={{overflow: 'visible'}}><Tx x={0} y={64} s={34} c={C.slate} a="start">1st call</Tx><Bottle x={190} y={54} t="Ada · room 12" c="#7a2f46" /></svg></In>
    <In at="again" x={240} y={390} from="left"><svg width={1100} height={110} style={{overflow: 'visible'}}><Tx x={0} y={64} s={34} c={C.slate} a="start">2nd call</Tx><Bottle x={190} y={54} t="Ada · room 40" c="#2f6a55" /></svg></In>
    <Lb at="ask" x={900} y={290} w={560} s={44} wt={800} c={C.amber}>How many entries?</Lb>
    <Lb at="ask" d={8} x={900} y={420} w={560} s={44} wt={800} c={C.amber}>Which room?</Lb>
    <Illus x={1610} y={146} />
    <Ring x={1600} y={640} />
  </>
);

const Shield: React.FC<{x: number; y: number; k: number; draw: number; children?: React.ReactNode}> = ({x, y, k, draw, children}) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={draw}>
    <defs><clipPath id={`sh${k}`}><path d="M-200,-230 H200 V30 Q200,190 0,270 Q-200,190 -200,30 Z" /></clipPath></defs>
    <path d="M-200,-230 H200 V30 Q200,190 0,270 Q-200,190 -200,30 Z" fill="#24407a" /><g clipPath={`url(#sh${k})`}>{children}</g>
    <path d="M-200,-230 H200 V30 Q200,190 0,270 Q-200,190 -200,30 Z" fill="none" stroke="#e6c25c" strokeWidth={10} />
  </g>
);
const ParentArms: React.FC<{o?: number}> = ({o = 1}) => (
  <g opacity={o}><rect x={-200} y={-230} width={400} height={170} fill="#8c2f39" />{[-160, -80, 0, 80, 160].map(i => <path key={i} d={`M${i - 46},-78 L${i},-118 L${i + 46},-78`} fill="none" stroke="#e6c25c" strokeWidth={12} />)}<Tx x={0} y={-160} s={39} mono c="#fff3d0">RuntimeException</Tx></g>
);
export const S0403: React.FC = () => {
  const S = useS();
  const g1 = S.ease('one', 20), g2 = S.ease('one', 24, 26), push = S.ease('one', 20, 34);
  const out = 1 - S.lin('fix', 1, 0) * S.lin('cls', 10);
  const sl = {x: RK.x + 30, y: RK.y + 58};
  const arms = S.ease('asis', 26);
  const Y2 = 225 + cardH(EXN_W) + 14;
  return (
    <>
      <H color={W.unknown}>{S.on('cls') ? 'A class for the exception' : 'Answer: one entry, silently replaced'}</H>
      {out > 0 ? <div style={{opacity: out, color: C.text}}>
        <Svg>
          <Rack>
            {push < 1 ? <Bottle x={lerp(lerp(430, sl.x, g1), -330, push)} y={lerp(304, sl.y, g1)} t="Ada · room 12" c="#7a2f46" o={1 - push} /> : null}
            <Bottle x={lerp(430, sl.x, g2)} y={lerp(444, sl.y, g2)} t="Ada · room 40" c="#2f6a55" />
          </Rack>
        </Svg>
        <Illus x={1610} y={146} />
        <Lb at="one" d={44} x={900} y={250} s={50} wt={800} c={C.gold}>{DIR1.length} entry: {DIR1[0][0]}, room {DIR1[0][1]}</Lb>
        <Lb at="put" x={900} y={330} w={880} s={32} c={C.slate} wt={500}>{m('Map.put')} replaced the first entry, and nothing complained</Lb>
        <In at="never" x={1290} y={590} w={540} from="up"><div style={{boxSizing: 'border-box', padding: '20px 24px', borderRadius: 16, border: `2px solid ${rgba(W.invalid, 0.6)}`, background: rgba(W.invalid, 0.1), color: C.text, fontFamily: FONT, fontSize: 30, lineHeight: 1.4}}><GoalChip name="2nd call" status="invalid" size={27} /><div style={{marginTop: 14, color: C.text}}>in WhyML this call could never be proved: {m('"Ada"')} is already a key</div></div></In>
        <Lb at="fix" x={1290} y={860} w={540} s={38} wt={800} c={W.proved}>The fix: make the precondition a check</Lb>
      </div> : null}
      {S.on('cls') ? <>
        <CodeAt at="cls" x={100} y={225} w={1100} code={EXN_W} title="directory.mlw" tag={SRC} kind="proved" hl={S.on('msg') ? [3, 6] : S.on('exn') ? [4] : []} hlColor={C.teal} />
        <Mark r={tok(100, 225, EXN_W, '[@java:exception:RuntimeException]')} at="ext" c={ATT} fill={0.25} />
        <CodeAt at="ext" d={10} x={100} y={Y2} w={1100} code={EXN_J} lang="java" title="EmployeeAlreadyExistsException.java" tag="generated" kind="generated" hl={S.on('msg') ? [2] : []} hlColor={C.teal} />
        <Mark r={tok(100, Y2, EXN_J, 'extends RuntimeException')} at="asis" d={6} c={ATT} fill={0.25} />
        <Svg>
          {/* the parent's shield, and its arms copied into ours */}
          <Shield x={1690} y={340} k={0.46} draw={S.lin('ext', 12)}><ParentArms /></Shield>
          <Tx x={1500} y={300} s={27} c={C.slate} a="end" o={S.lin('ext', 12)}>the parent's arms</Tx>
          <Shield x={1500} y={710} k={0.94} draw={S.lin('cls', 14, 10)}>{arms > 0.95 ? <ParentArms /> : null}
            {S.on('exn') ? <g opacity={S.lin('exn', 12)}><circle cx={0} cy={60} r={78} fill="#e6c25c" /><Tx x={0} y={100} s={112} mono c="#24407a">E</Tx></g> : null}</Shield>
          {arms > 0 && arms <= 0.95 ? <g transform={`translate(${lerp(1690, 1500, arms)},${lerp(340, 710, arms)}) scale(${lerp(0.46, 0.94, arms)})`}><ParentArms o={0.95} /></g> : null}
          {S.on('msg') ? <g opacity={S.lin('msg', 12)}><path d="M1330,958 Q1500,984 1670,958 V1004 Q1500,1030 1330,1004 Z" fill="#f4e9cc" stroke="#b39a5c" strokeWidth={4} /><Tx x={1500} y={1006} s={34} mono c="#2a2418">msg</Tx></g> : null}
        </Svg>
        <Illus x={1610} y={146} at="cls" />
      </> : null}
    </>
  );
};

// ================================================================ S0404 From raises to throws: a goalkeeper
const Ball: React.FC<{x: number; y: number; t: string; s?: number; c?: string}> = ({x, y, t, s = 1, c = '#f1f4ff'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><circle r={30} fill={c} stroke="#22305a" strokeWidth={4} /><polygon points="0,-12 11,-4 7,10 -7,10 -11,-4" fill="#22305a" /><path d="M0,-12 V-28 M11,-4 L27,-11 M7,10 L17,24 M-7,10 L-17,24 M-11,-4 L-27,-11" stroke="#22305a" strokeWidth={4} /><Tx x={0} y={62} s={25} mono c={C.text}>{t}</Tx></g>
);
export const S0404: React.FC = () => {
  const S = useS();
  const Y1 = 216, Y2 = Y1 + cardH(ADD2_W) + 14;
  const cx = 1662;
  const fly = S.lin('throwit', 16), back = S.ease('throwit', 26, 20), caught = S.on('throwit', 16);
  const reach = S.on('throwit') ? Math.sin(Math.PI * clamp01(S.lin('throwit', 40))) : 0;
  const by = caught ? lerp(560, 800, back) : lerp(930, 560, fly);
  const codeOn = S.on('code');
  const l1 = tok(100, Y1, ADD2_W, 'if Map.containsKey self.employees name then'), l2 = tok(100, Y2, ADD2_J, 'if (this.employees.containsKey (name)) {');
  return (
    <>
      <H color={W.proved}>From raises to throws</H>
      <CodeAt at="why" x={100} y={Y1} w={1390} code={ADD2_W} title="WhyML" tag={SRC} kind="proved" hl={codeOn ? [9, 10] : S.on('throwit') ? [10] : S.on('chk') ? [9] : S.on('raises') ? [7] : []} hlColor={S.on('chk') ? W.proved : W.spec} />
      <CodeAt at="java" x={100} y={Y2} w={1390} code={ADD2_J} lang="java" title="Directory.java" tag="generated" kind="generated" hl={S.on('tests') ? [3, 4] : []} hlColor={W.proved} />
      <Mark r={tok(100, Y2, ADD2_J, 'throws EmployeeAlreadyExistsException')} at="java" d={12} c={ATT} />
      {S.on('tests') ? <Svg><path d={`M106,${l1.y + 33} C40,${l1.y + 90} 40,${l2.y - 60} 106,${l2.y + 33}`} fill="none" stroke={W.proved} strokeWidth={7} opacity={S.lin('tests', 12, 4)} /></Svg> : null}
      <Svg style={{opacity: S.lin('raises', 12, 20)}}>
        {/* goal */}
        <g stroke="#8fa3d6" strokeWidth={2} opacity={0.5}>{Array.from({length: 11}, (_, i) => <line key={i} x1={1512 + i * 30} y1={270} x2={1512 + i * 30} y2={440} />)}{Array.from({length: 6}, (_, i) => <line key={i} x1={1512} y1={280 + i * 30} x2={1812} y2={280 + i * 30} />)}</g>
        <path d="M1508,446 V266 H1816 V446" fill="none" stroke="#f1f4ff" strokeWidth={10} /><Tx x={cx} y={250} s={29} mono c={C.slate}>employees</Tx>
        <Ball x={cx} y={330} t={`${DIR2[0][0]} · room ${DIR2[0][1]}`} />
        {/* keeper */}
        <g transform={`translate(${cx},${545 - reach * 14})`}><rect x={-26} y={0} width={18} height={50} rx={7} fill="#22305a" /><rect x={8} y={0} width={18} height={50} rx={7} fill="#22305a" /><rect x={-34} y={-62} width={68} height={70} rx={16} fill={W.proved} /><circle cx={0} cy={-80} r={20} fill="#e6b78d" />
          <path d={`M-30,-44 L${lerp(-78, -34, reach)},${lerp(-50, 4, reach)} M30,-44 L${lerp(78, 34, reach)},${lerp(-50, 4, reach)}`} stroke={W.proved} strokeWidth={17} strokeLinecap="round" /><circle cx={lerp(-80, -34, reach)} cy={lerp(-50, 8, reach)} r={14} fill="#f1f4ff" /><circle cx={lerp(80, 34, reach)} cy={lerp(-50, 8, reach)} r={14} fill="#f1f4ff" /></g>
        <Tx x={cx} y={632} s={29} mono c={W.proved}>containsKey</Tx>
        {S.on('throwit') ? <Ball x={cx} y={by} t={caught ? '' : 'Ada · room 40'} c={caught ? '#ff9aa4' : '#f1f4ff'} /> : null}
      </Svg>
      {back > 0.5 ? <div style={{position: 'absolute', left: 1508, top: 846, width: 312, textAlign: 'center', fontFamily: MONO, fontSize: 25, fontWeight: 700, lineHeight: 1.3, color: '#ff9aa4', opacity: clamp01((back - 0.5) * 2)}}>{THROWN[0]}</div> : null}
      <Lb at="rt" x={1508} y={664} w={312} center s={25} c={C.slate} wt={600} style={{lineHeight: 1.2}}>callers needn't catch it</Lb>
      <Lb at="none" x={1508} y={930} w={312} center s={27} c={W.proved} wt={800} style={{lineHeight: 1.2}}>but no duplicate gets in</Lb>
      <Illus x={1610} y={146} at="raises" d={20} />
    </>
  );
};

// ================================================================ S0405 Libraries that follow Java: a rain gauge
const Jar: React.FC<{x: number; y: number; w?: number; t: string; sub?: string; lit: number; c: string}> = ({x, y, w = 170, t, sub, lit, c}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={w * 0.14} y={-176} width={w * 0.72} height={26} rx={7} fill="#8a6a42" stroke="#3a2412" strokeWidth={3} /><rect x={0} y={-150} width={w} height={150} rx={22} fill={mix('#1a2444', c, 0.12 + 0.4 * lit)} stroke={mix('#55638f', c, lit)} strokeWidth={5} />
    <Tx x={w / 2} y={sub ? -78 : -64} s={t.length > 8 ? 26 : 30} mono={!/ /.test(t)} c={mix('#9eabd0', '#ffffff', lit)}>{t}</Tx>{sub ? <Tx x={w / 2} y={-40} s={24} w={500} c={mix('#7d88ab', '#eaf0ff', lit)}>{sub}</Tx> : null}
  </g>
);
export const S0405: React.FC = () => {
  const S = useS();
  const lv = S.lin('size', 60), over = S.lin('size', 80, 60);
  const top = 400, bot = 840, gx = 1470;
  const nEl = lv < 1 ? Math.round(INT32_MAX * lv) : INT32_MAX + Math.round(3 * over);
  const fmt = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const rain = S.on('size') && over < 1;
  const l = (k: string, d = 0) => S.lin(k, 10, d);
  const shelf = (y: number, label: string, k: string) => <g><rect x={100} y={y} width={1150} height={20} rx={6} fill="#7a5a36" stroke="#3a2412" strokeWidth={3} /><rect x={110} y={y + 28} width={label.length * 17 + 36} height={46} rx={8} fill={mix('#1b2444', '#4a3a18', l(k))} stroke={mix('#55638f', C.gold, l(k))} strokeWidth={3} /><Tx x={128} y={y + 60} s={28} mono a="start" c={mix('#9eabd0', C.gold, l(k))}>{label}</Tx></g>;
  return (
    <>
      <H color={C.teal}>Libraries that follow Java</H>
      <Svg style={{opacity: S.lin('shelf', 12)}}>
        {shelf(460, 'mach.java.lang', 'lang')}{shelf(780, 'mach.java.util', 'util')}
        {['Short', 'Integer', 'Long'].map((t, i) => <Jar key={t} x={120 + i * 178} y={458} w={166} t={t} sub="bounded" lit={l('ints', 8 + i * 8)} c={C.blue} />)}
        <Jar x={654} y={458} w={176} t="String" sub="formatting" lit={l('str')} c={C.teal} /><Jar x={842} y={458} w={190} t="Array" sub="Java's arrays" lit={l('arr')} c={C.gold} /><Jar x={1044} y={458} w={194} t="exceptions" sub="standard ones" lit={l('exn')} c={W.invalid} />
        <Jar x={120} y={778} w={240} t="Map" sub="used here" lit={l('util')} c={C.violet} /><Jar x={380} y={778} w={300} t="…" sub="other containers" lit={l('util', 8) * 0.8} c={C.violet} />
      </Svg>
      {S.on('size') ? <Svg style={{opacity: S.lin('size', 10)}}>
        {rain ? Array.from({length: 14}, (_, i) => { const t = ((S.f * 1.6 + i * 37) % 100) / 100; return <line key={i} x1={gx - 70 + ((i * 53) % 140)} y1={250 + t * 140} x2={gx - 70 + ((i * 53) % 140)} y2={266 + t * 140} stroke="#7fb9e6" strokeWidth={5} strokeLinecap="round" />; }) : null}
        <path d={`M${gx - 100},330 L${gx - 70},${top - 20} V${bot} H${gx + 70} V${top - 20} L${gx + 100},330`} fill={rgba('#9fd0f0', 0.08)} stroke="#cfe6f5" strokeWidth={6} />
        <rect x={gx - 66} y={lerp(bot, top, lv)} width={132} height={(bot - top) * lv} fill="#3f8fd0" opacity={0.85} />
        {over > 0 ? <path d={`M${gx + 74},${top} q34,10 34,60 V${lerp(top + 60, bot, Math.min(1, over * 3))}`} fill="none" stroke="#3f8fd0" strokeWidth={13} strokeLinecap="round" opacity={0.85} /> : null}
        {[0, 1, 2, 3, 4].map(i => <line key={i} x1={gx - 66} y1={top + i * 110} x2={gx - 36} y2={top + i * 110} stroke="#cfe6f5" strokeWidth={4} />)}
        <line x1={gx - 100} y1={top} x2={gx + 66} y2={top} stroke={C.gold} strokeWidth={6} />
      </Svg> : null}
      <Lb at="size" d={6} x={1600} y={top - 30} s={26} c={C.gold} wt={700}>largest int<br />{m(fmt(INT32_MAX), C.gold)}</Lb>
      <Lb at="size" d={6} x={1600} y={500} w={220} s={26} c={C.slate}>{m('size()', '#8fc6f2')}<div style={{fontFamily: MONO, fontSize: 25, color: '#8fc6f2', marginTop: 4, whiteSpace: 'nowrap'}}>{fmt(Math.min(nEl, INT32_MAX))}</div></Lb>
      <Lb at="size" d={6} x={1600} y={610} w={220} s={26} c={C.slate}>elements<div style={{fontFamily: MONO, fontSize: 25, color: over > 0 ? W.invalid : C.text, marginTop: 4, whiteSpace: 'nowrap'}}>{fmt(nEl)}</div></Lb>
      <In at="size" d={70} x={100} y={886} w={1720} from="up"><div style={{boxSizing: 'border-box', padding: '18px 28px', borderRadius: 14, background: rgba(C.panel2, 0.9), borderLeft: `8px solid ${C.gold}`, fontFamily: FONT, fontSize: 32, fontStyle: 'italic', color: C.text}}>“If this collection contains more than {m('Integer.MAX_VALUE')} elements, returns {m('Integer.MAX_VALUE')}.”</div></In>
      <Illus x={1610} y={146} />
    </>
  );
};

// ================================================================ S0501 What crossed: the castings, called back
export const S0501: React.FC = () => {
  const S = useS();
  const pull = S.ease('check', 40);
  const tag = (k: string, x: number, t: React.ReactNode) => S.on(k) ? <div style={{position: 'absolute', left: x, top: 596, width: 264, transformOrigin: '50% 0', transform: `rotate(${7 * Math.exp(-(S.f - S.at(k)) / 16) * Math.sin((S.f - S.at(k)) / 4)}deg)`, opacity: S.lin(k, 8), color: C.text}}>
    <svg width={264} height={44}><line x1={132} y1={0} x2={132} y2={44} stroke="#c9b27a" strokeWidth={5} /></svg><div style={{background: '#f4e9cc', border: '3px solid #c9b27a', borderRadius: 12, color: '#3a2f16', fontFamily: FONT, fontWeight: 800, fontSize: 30, textAlign: 'center', padding: '14px 6px', boxSizing: 'border-box', width: 264}}>{t}</div></div> : null;
  const dx = [700, 870, 1050, 1220], dy = [842, 872, 872, 842];
  return (
    <>
      <In at={0} x={0} y={84} w={1920} from="down"><div style={{textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 88, lineHeight: 1, color: C.text}}>Down to C and Java</div></In>
      <Slab steel letter="C" x={150} y={260} w={600} h={340} lines={C_LINES.slice(0, 5)} o={S.lin('casts', 12)} s={29} />
      <Slab steel letter="Java" x={1170} y={260} w={600} h={340} lines={J_LINES.slice(0, 5)} o={S.lin('casts', 12, 6)} s={29} />
      <Lb at="cside" x={790} y={300} w={340} center s={30} c={C.slate} wt={600} out="jside">a modelled pointer,<br />a modest subset</Lb>
      <Lb at="jside" d={8} x={790} y={300} w={340} center s={30} c={C.slate} wt={600}>modules as classes, shaped by attributes</Lb>
      {tag('p1', 170, <span style={{fontFamily: MONO}}>valid a n</span>)}{tag('p2', 460, 'no aliasing')}
      {/* the dish of wax */}
      {S.on('stays') ? <>
        <Svg style={{opacity: S.lin('stays', 12)}}><ellipse cx={960} cy={900} rx={400} ry={70} fill="#2c3860" stroke="#8fa3d6" strokeWidth={6} /><ellipse cx={960} cy={888} rx={350} ry={48} fill="#1b2444" /></Svg>
        {DRIPS.map((t, k) => { const q = S.ease('stays', 18, k * 6); const p = k === 0 ? pull : 0; return p < 1 ? <Drip key={t} t={t} w={166} s={27} x={lerp(dx[k], 1470, p)} y={lerp(lerp(700, dy[k], q), 660, p)} o={S.lin('stays', 8, k * 6) * (1 - clamp01((p - 0.6) * 2.5))} /> : null; })}
        <Lb at="stays" d={16} x={760} y={980} w={400} center s={30} c={WAXT} wt={700}>the proof, at home</Lb>
        <ChipAt at="stays" d={22} x={1385} y={872} name="proved" status="proved" size={30} />
      </> : null}
      {S.on('check') ? <div style={{position: 'absolute', left: 1230, top: 636, width: 480, height: 78, opacity: clamp01((pull - 0.55) * 2.6), borderRadius: 12, background: 'linear-gradient(155deg,#e3e9f5,#aab4c8 45%,#5f6b85)', border: `4px solid ${W.proved}`, boxSizing: 'border-box', color: '#2a3348', fontFamily: MONO, fontWeight: 700, fontSize: 36, lineHeight: '68px', textAlign: 'center', textShadow: '0 2px 0 rgba(255,255,255,0.7)'}}>if … throw</div> : null}
      <Lb at="check" d={26} x={1170} y={730} w={600} center s={28} c={W.proved} wt={700}>the one part that crossed: it became code</Lb>
      <Illus x={100} y={980} />
    </>
  );
};
const WAXT = '#efe2c0';
