// Cold open: overloading's limit; classes of types; the title on the course.
import React from 'react';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {C, FONT, MONO, useS, Svg, rgba, interpolate, CL, H} from '../kit';
import {Fx, Illus, Lab} from '../motifs';
import {Course} from '../course';
import {Sketch, Tile, ClassSlots, lerp, cl01, smooth, mix, LIL, TEAL, GREEN, ROSE, GOLD, SLATE} from '../world';
import {SK_PLUS} from '../code';

// ------------------------------------------------------------------ S0001 Plus, for some types only
const COLS = [300, 640, 980];
const TYPES = ['String s', 'byte[] b', 'File f'];
const LEVELS = [{m: 'size', y: 800}, {m: 'describe', y: 640}, {m: 'report', y: 480}];
const GT = ['int', 'double', 'String', 'File'];
const sensible = (a: number, b: number) => a === b || (a < 2 && b < 2);
export const S0001: React.FC = () => {
  const S = useS();
  // phase 1: the plus sign and its types
  const p1 = S.ease('many', 18);
  const gone1 = S.ease('limit', 22);
  const tk = (i: number) => S.sp('plus', i * 6);
  // BigNumber's first try: up to the plus, turned back
  const t1 = S.f - S.at('big', 6);
  const up1 = t1 < 0 ? 0 : t1 < 16 ? smooth(t1 / 16) : t1 < 40 ? 1 - 0.85 * smooth((t1 - 16) / 24) : 0.15;
  const shake = t1 >= 14 && t1 < 26 ? Math.sin((t1 - 14) * 1.9) * 7 * (1 - (t1 - 14) / 12) : 0;
  const crossP = S.on('big', 20) ? S.sp('big', 20) : 0;
  // overloading: a third version plate for BigNumber; the compiler picks by type
  const plate = S.sp('some', 8);
  const t2 = S.f - S.at('picks');
  const up2 = t2 < 0 ? 0 : smooth(t2 / 20);
  const pickP = S.ease('picks', 14, 18);
  const BX = 960, BY = 680;
  const bigY = lerp(900, 794, S.on('picks') ? 0.15 + 0.85 * up2 : up1);
  // phase 2: overloads, copied level by level
  const lv = [S.sp('three'), S.sp('once'), S.sp('up')];
  const q = S.on('cant') ? S.ease('cant', 14) * (1 - S.ease('once', 10)) : 0;
  const seal = S.on('seal') ? smooth(S.lin('seal', 34)) : 0;
  const grid = S.ease('pair', 16);
  const GX = 1290, GY = 420, CW = 118, CH = 82;
  return (<>
    {/* between the phases: overloading has a limit (a bar runs up to a wall) */}
    {S.on('limit', 10) && !S.on('three', 14) ? (() => {
      const o = S.ease('limit', 12, 10) * (1 - S.ease('three', 12));
      const fill = S.ease('limit', 36, 18);
      return <div style={{position: 'absolute', inset: 0, opacity: o}}>
        <Lab x={460} y={420} w={1000} center s={48} c={C.text}>overloading has a limit</Lab>
        <div style={{position: 'absolute', left: 560, top: 540, width: 760, height: 18, borderRadius: 9, background: rgba(SLATE, 0.25)}} />
        <div style={{position: 'absolute', left: 560, top: 540, width: 640 * fill, height: 18, borderRadius: 9, background: GOLD}} />
        <div style={{position: 'absolute', left: 1200, top: 516, width: 6, height: 66, borderRadius: 3, background: ROSE, opacity: S.ease('limit', 10, 30)}} />
      </div>;
    })() : null}
    {/* ---- phase 1 ---- */}
    {gone1 < 1 ? <div style={{position: 'absolute', inset: 0, opacity: p1 * (1 - gone1), transform: `translateY(${-gone1 * 60}px)`}}>
      <Sketch x={560} y={210} w={800} s={28} title="C or Java" lines={SK_PLUS.map((l, i) => (
        <span key={i} style={{opacity: i < 2 ? 1 : cl01(S.ease('big', 10)), display: 'flex', justifyContent: 'space-between'}}>
          <span>{l}</span>
          <span style={{fontFamily: FONT, fontWeight: 900, color: i < 2 ? GREEN : S.on('picks', 18) ? GREEN : ROSE, opacity: i < 2 ? cl01(tk(i)) : cl01(crossP)}}>{i < 2 || S.on('picks', 18) ? '✓' : '✗'}</span>
        </span>))} />
      {/* the version plates behind the plus: one per type it is overloaded for */}
      <Svg>
        <defs><radialGradient id="a1plus" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#4a5261" /><stop offset="1" stopColor="#262b35" /></radialGradient></defs>
        {['int', 'double', 'BigNumber'].map((t, i) => {
          const o = i < 2 ? (S.on('some') ? S.ease('some', 12) : 0) : plate;
          if (o <= 0) return null;
          const x = BX + 420, y = BY - 84 + i * 56;
          const pick = i === 2 ? pickP : 0;
          return (
            <g key={i} opacity={Math.min(1, o)}>
              <rect x={x} y={y} width={300} height={46} rx={10} fill={mix(C.panel2, SLATE, 0.08 + 0.1 * pick)} stroke={pick ? rgba(GREEN, 0.9) : rgba(SLATE, 0.55)} strokeWidth={2.5} />
              <text x={x + 20} y={y + 31} fontFamily={MONO} fontSize={24} fill={SLATE}>+ for {t}</text>
            </g>
          );
        })}
        {pickP > 0 ? <path d={`M${BX + 127},${bigY} Q${BX + 300},${bigY} ${BX + 418},${BY - 84 + 2 * 56 + 23}`} fill="none" stroke={GREEN} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pickP} /> : null}
        {/* the plus */}
        <circle cx={BX} cy={BY + 6} r={74} fill="#000" opacity={0.35} />
        <circle cx={BX} cy={BY} r={74} fill="url(#a1plus)" stroke={rgba(SLATE, 0.8)} strokeWidth={3} />
        <text x={BX} y={BY + 30} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={96} fill="#dfe3ea">+</text>
      </Svg>
      <Tile x={BX - 250} y={BY} w={200} text="int" />
      <Tile x={BX + 250} y={BY} w={220} text="double" />
      <Tile x={BX + shake} y={bigY} w={250} text="BigNumber" c={S.on('picks', 18) ? SLATE : mix(SLATE, ROSE, cl01(crossP) * (S.on('picks') ? 0 : 1))} o={S.on('big') ? cl01(S.ease('big', 10)) : 0} />
      {crossP > 0 && !S.on('picks') ? <Lab x={BX - 150} w={300} center y={bigY + 50} c={ROSE} s={30} o={cl01(crossP)}>turned back</Lab> : null}
      <Lab x={BX - 250 - 100} y={BY + 60} w={200} center s={22} c={GREEN} o={cl01(tk(0))}>built in</Lab>
      <Lab x={BX + 250 - 110} y={BY + 60} w={220} center s={22} c={GREEN} o={cl01(tk(1))}>built in</Lab>
      {S.on('some') ? <Lab x={BX + 420} y={BY - 130} s={24} c={C.dim} o={S.ease('some', 12)}>overloads, picked by type</Lab> : null}
    </div> : null}

    {/* ---- phase 2: one copy of each method per type ---- */}
    {S.on('three') ? <>
      <Fx x={120} y={400} w={1040} h={480} effects={seal > 0.01 ? [shrinkwrap({amount: 0.85 * seal, displacement: 3 * seal, highlightIntensity: 0.8 * seal, wrinkleDensity: 0.32, edgeTension: 0.7 * seal, phase: 0.4 * seal, seed: 7})] : []}>
        {LEVELS.map((L, li) => COLS.map((cx, ci) => {
          const p = li === 0 ? S.sp('three', ci * 5) : lv[li];
          if (p <= 0.001) return null;
          const fromY = li === 0 ? L.y + 40 : LEVELS[li - 1].y;
          const y = lerp(fromY, L.y, Math.min(1, p)) - 400;
          return <Tile key={li + '-' + ci} x={cx - 120} y={y} w={300} h={82} s={24} text={`${L.m}(${TYPES[ci]})`} o={Math.min(1, p * 1.5)} />;
        }))}
      </Fx>
      {/* links between levels */}
      <Svg>
        {[1, 2].map(li => COLS.map((cx, ci) => {
          const p = interpolate(lv[li], [0.5, 1], [0, 1], CL);
          if (p <= 0) return null;
          const y0 = LEVELS[li - 1].y - 41, y1 = LEVELS[li].y + 41;
          return <line key={li + '' + ci} x1={cx} y1={y0} x2={cx} y2={y0 - (y0 - y1) * p} stroke={rgba(SLATE, 0.6)} strokeWidth={3} strokeDasharray="6 6" />;
        }))}
      </Svg>
      {/* the second method that would like to take any of the three */}
      {q > 0 ? <Tile x={COLS[1]} y={LEVELS[1].y} w={470} h={82} s={24} dash text={<span>describe(<span style={{color: ROSE}}>any of them?</span>)</span>} o={q} /> : null}
      {/* type labels under each column */}
      {COLS.map((cx, ci) => <Lab key={ci} x={cx - 150} w={300} center y={858} s={24} c={TEAL} mono o={cl01(S.sp('three', ci * 5))}>{TYPES[ci].split(' ')[0]}</Lab>)}
      <Illus x={980} y={330} t="sketch" o={S.ease('three', 12)} />
      {seal > 0 ? <Lab x={150} y={330} s={28} c={C.text} o={seal}>each copy: one type only</Lab> : null}
    </> : null}

    {/* ---- the grid of == pairs ---- */}
    {grid > 0 ? <div style={{position: 'absolute', left: GX, top: GY - 110, opacity: grid}}>
      <Lab x={0} y={0} s={28} c={C.text}>== on every pair</Lab>
      <Lab x={0} y={40} s={22} c={C.dim}>rose: compiles, makes no sense</Lab>
    </div> : null}
    {grid > 0 ? <Svg style={{opacity: grid}}>
      {GT.map((t, i) => <text key={'r' + i} x={GX + 4} y={GY + 56 + i * CH + CH / 2 + 8} fontFamily={MONO} fontSize={22} fill={SLATE}>{t}</text>)}
      {GT.map((t, j) => <text key={'c' + j} x={GX + 100 + j * CW + CW / 2} y={GY + 36} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={SLATE}>{t}</text>)}
      {GT.map((_, i) => GT.map((__, j) => {
        const k = i * 4 + j;
        const bad = !sensible(i, j);
        const f = bad ? S.ease('pair', 10, 8 + k * 3) : 0;
        const x = GX + 100 + j * CW, y = GY + 56 + i * CH;
        const hot = S.on('crash') && ((i === 2 && j === 0) || (i === 3 && j === 1)) ? 0.5 + 0.5 * Math.sin((S.f - S.at('crash')) / 4) : 0;
        return (
          <g key={k}>
            <rect x={x + 4} y={y + 4} width={CW - 8} height={CH - 8} rx={10} fill={bad ? rgba(ROSE, 0.06 + 0.36 * f + 0.2 * hot) : rgba(SLATE, 0.1)} stroke={bad ? rgba(ROSE, 0.25 + 0.65 * f) : rgba(SLATE, 0.4)} strokeWidth={2} />
            <text x={x + CW / 2} y={y + CH / 2 + 8} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={bad && f > 0.5 ? '#ffd9d9' : SLATE}>==</text>
          </g>
        );
      }))}
    </Svg> : null}
    {S.on('crash') ? <Lab x={GX + 100} y={GY + 56 + 4 * CH + 24} s={24} c={ROSE} o={S.ease('crash', 12)}>a crash, or a quiet wrong answer</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Classes of types
const STRIP = [{t: 'interface', sub: 'Java, C#'}, {t: 'trait', sub: 'Rust'}, {t: 'type class', sub: 'Lean'}];
export const S0002: React.FC = () => {
  const S = useS();
  const dock = S.sp('inst', 0, {damping: 16});
  const fill = S.ease('inst', 14, 16);
  const oo = S.ease('oo', 14);
  const cross = S.ease('cross', 12);
  const strip = S.sp('iface');
  const SX = 760, SY = 700, SW = 340;
  return (<>
    <H at="lean" color={LIL}>Lean's answer: the type class</H>
    <div style={{position: 'absolute', left: 120, top: 270, opacity: S.ease('set', 12)}}>
      <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: LIL}}>type class</span><span style={{fontFamily: FONT, fontSize: 34, fontWeight: 500, color: C.text}}>: a set of overloadable operations</span>
    </div>
    <div style={{position: 'absolute', left: 120, top: 322, opacity: S.ease('over', 12)}}>
      <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.blue}}>instance</span><span style={{fontFamily: FONT, fontSize: 34, fontWeight: 500, color: C.text}}>: their code for one type</span>
    </div>
    {/* the class, with its empty slot; the instance docks under it and fills it */}
    <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('set', 14, 6)}}>
      <ClassSlots x={140} y={420} w={420} name="Add" s={30} lit={S.ease('add', 10) * (1 - S.ease('nat', 10))} slots={[{m: 'add', fill: 'Nat.add', p: fill}]} />
    </div>
    {S.on('inst') ? <div style={{position: 'absolute', left: 170, top: lerp(720, 600, dock), width: 360, opacity: Math.min(1, dock * 1.6)}}>
      <div style={{position: 'absolute', left: 168, top: -16, width: 24, height: 18, borderRadius: 4, background: rgba(C.blue, 0.6 * dock)}} />
      <div style={{position: 'relative', boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${rgba(C.blue, 0.8)}`, background: `linear-gradient(180deg, ${mix(C.panel2, C.blue, 0.1)}, ${C.panel})`, padding: '12px 20px', boxShadow: S.on('nat') ? `0 0 ${22 * S.ease('nat', 10)}px ${rgba(C.blue, 0.5)}` : undefined}}>
        <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700}}><span style={{color: LIL}}>instance </span><span style={{color: TEAL}}>Add Nat</span></span>
      </div>
    </div> : null}
    {/* an object-oriented class box (sketch), crossed off */}
    {oo > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: oo * (1 - 0.55 * S.ease('iface', 12))}}>
      <Svg>
        <g transform="translate(760,420)">
          <rect x={0} y={0} width={330} height={200} rx={12} fill={rgba(SLATE, 0.06)} stroke={SLATE} strokeWidth={2.5} strokeDasharray="8 6" />
          <line x1={0} y1={56} x2={330} y2={56} stroke={SLATE} strokeWidth={2} />
          <text x={20} y={38} fontFamily={MONO} fontSize={26} fill={SLATE} fontWeight={700}>class Robot</text>
          <text x={20} y={96} fontFamily={MONO} fontSize={22} fill={SLATE}>- name</text>
          <text x={20} y={128} fontFamily={MONO} fontSize={22} fill={SLATE}>- battery</text>
          <text x={20} y={176} fontFamily={MONO} fontSize={22} fill={SLATE}>+ move()</text>
          <path d="M330,100 C400,100 410,60 466,60" fill="none" stroke={SLATE} strokeWidth={2.5} strokeDasharray="6 5" />
          <circle cx={510} cy={60} r={44} fill={rgba(SLATE, 0.12)} stroke={SLATE} strokeWidth={2.5} />
          <text x={510} y={67} textAnchor="middle" fontFamily={FONT} fontSize={20} fill={SLATE} fontWeight={700}>object</text>
          {cross > 0 ? <line x1={-20} y1={220} x2={-20 + 580 * cross} y2={220 - 250 * cross} stroke={ROSE} strokeWidth={7} strokeLinecap="round" /> : null}
        </g>
      </Svg>
      <Illus x={1300} y={560} t="sketch" />
    </div> : null}
    {/* the strip */}
    {strip > 0 ? <div style={{position: 'absolute', left: SX, top: SY, opacity: Math.min(1, strip * 1.5), transform: `translateY(${(1 - strip) * 30}px)`}}>
      {STRIP.map((c, i) => {
        const lit = i === 1 ? S.ease('rust', 12) : 0;
        const tick = i > 0 ? S.sp('yours', (i - 1) * 8) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: i * (SW + 20), top: 0, width: SW, height: 210, boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${i === 2 ? rgba(LIL, 0.8) : rgba(SLATE, 0.6)}`, background: rgba(i === 2 ? LIL : SLATE, 0.07 + 0.08 * lit), boxShadow: lit ? `0 0 ${24 * lit}px ${rgba(GOLD, 0.4 * lit)}` : undefined}}>
            <div style={{textAlign: 'center', marginTop: 18, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: i === 2 ? LIL : C.text}}>{c.t}</div>
            <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>{c.sub}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 112, textAlign: 'center', fontFamily: FONT, fontSize: 56, fontWeight: 900, color: i ? GREEN : C.dim, transform: `scale(${i ? tick : 1})`, opacity: i ? Math.min(1, tick) : S.ease('yours', 10) * 0.6}}>{i ? '✓' : '–'}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, top: 226, width: 3 * SW + 40, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, opacity: S.ease('yours', 12)}}>instances for types you didn't write</div>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0003 Title
export const COURSE14 = [{x: 120, y: 500}, {x: 300, y: 370}, {x: 540, y: 470}, {x: 680, y: 250}, {x: 420, y: 140}];
export const S0003: React.FC = () => {
  const S = useS();
  const draw = S.lin('course', 54);
  const t = S.sp('title', 0, {damping: 18});
  const sub = S.ease('sub', 22);
  const und = interpolate(S.f, [S.at('sub', 14), S.at('sub', 30), S.at('sub', 80), S.at('sub', 96)], [0, 1, 1, 0], CL);
  return (<>
    <Svg><Course x={110} y={240} w={820} h={620} ctrls={COURSE14} draw={draw} under={1} underP={und} seed="cfo" r={32} /></Svg>
    <Illus x={110} y={884} t="illustration" o={S.ease('course', 12)} />
    <div style={{position: 'absolute', left: 1010, top: 330, opacity: Math.min(1, t * 1.5), transform: `translateX(${(1 - t) * 50}px)`}}>
      <div style={{fontFamily: FONT, fontSize: 132, fontWeight: 800, lineHeight: 1.02, color: C.text}}>Count<br />from One</div>
      <div style={{width: 120 * sub, height: 8, borderRadius: 4, background: C.gold, margin: '30px 0 26px'}} />
      <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 600, lineHeight: 1.3, color: C.dim, opacity: sub, width: 760}}>type classes, instances, and the search that finds them</div>
    </div>
  </>);
};
