// Two conveniences (instances are structures; an example) and the close (five lines; the course, scaled once more).
import React from 'react';
// @ts-ignore
import * as d3 from 'd3';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, leanGeom} from '../lean';
import {Illus, Lab, Tick} from '../motifs';
import {Course, MAP} from '../course';
import {PROFILES, profilePts} from '../lathe';
import {lerp, cl01, smooth, mix, mono, Pen, COURSE_PTS, LILAC, LILAC3} from '../world';
import {TREES, DISPLAY_CLASS, DISPLAY1, DISPLAY2, DISPLAY3, DISPLAY_OUT, EXAMPLES, EXAMPLE_COMMENT} from '../code';

// ------------------------------------------------------------------ S0701 Instances are structures
const TR = TREES.split('\n\n').map(t => t.split('\n'));   // oak, birch, sloe
const ROWS = [330, 440, 614];
const TAGS = ['⟨ … ⟩', '{ … }', 'where'];
export const S0701: React.FC = () => {
  const S = useS();
  const rowAt = ['angle', 'braces', 'where'];
  const ds = [DISPLAY1, DISPLAY2, DISPLAY3].map(d => d.split('\n'));
  const usual = S.on('usual') ? S.ease('usual', 14) : 0;
  const tup = S.on('tuple') ? interpolate(S.f, [S.at('tuple'), S.at('tuple', 10), S.at('lib'), S.at('lib', 10)], [0, 1, 1, 0.3], CL) : 0;
  const g3 = leanGeom(1000, ROWS[2], 22);
  const pic = 1 - S.ease('tree', 12);
  const drw = S.on('more') ? smooth(S.lin('more', 18)) : 0;
  const oL = S.on('outs') ? S.ease('outs', 10) : 0, sL = S.on('search') ? S.ease('search', 10) : 0;
  return (<>
    <H color={C.blue}>Instances are structures</H>
    {S.on('struct') ? <Lab x={90} y={222} s={28} c={C.text} wt={700} o={S.ease('struct', 12)}>a class is a structure type; an instance is a value of it</Lab> : null}
    {['outs', 'search'].map((k, i) => S.on(k) ? (
      <Lab key={k} x={90 + i * 520} y={270} s={24} c={C.dim} wt={600} o={S.ease(k, 12)}>{i === 0 ? '+ which parameters are outputs' : '+ which instances to search'}</Lab>
    ) : null)}
    {S.on('more') && !S.on('outs') ? <Lab x={90} y={270} s={24} c={C.dim} wt={600} o={S.ease('more', 12)}>with a little more stored:</Lab> : null}
    {/* before the trees: a structure type as a blueprint, an instance as a filled-in copy with a drawer of extras */}
    {S.on('struct') && pic > 0 ? <Svg>
      <g opacity={pic} transform="translate(170,0)">
        <g opacity={S.ease('struct', 14)}>
          <rect x={220} y={420} width={440} height={230} rx={18} fill={rgba(C.blue, 0.05)} stroke={C.blue} strokeWidth={2.5} strokeDasharray="10 7" />
          <text x={440} y={462} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={800} fill={C.blue}>a class: a structure type</text>
          {[0, 1].map(r => <rect key={r} x={260} y={500 + r * 66} width={360} height={46} rx={10} fill="none" stroke={rgba(C.blue, 0.7)} strokeWidth={2} strokeDasharray="6 6" />)}
          <text x={440} y={530} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={600} fill={C.dim}>a field for each method</text>
        </g>
        <g opacity={S.ease('struct', 14, 30)}>
          <path d={`M690,535 L${lerp(690, 860, S.ease('struct', 16, 30))},535`} stroke={C.dim} strokeWidth={3} />
          <path d={`M${lerp(690, 860, S.ease('struct', 16, 30)) - 12},525 l12,10 l-12,10`} fill="none" stroke={C.dim} strokeWidth={3} strokeLinecap="round" />
          {/* the drawer slides out from under the instance */}
          <g transform={`translate(0,${88 * drw})`} opacity={drw > 0 ? 1 : 0}>
            <rect x={910} y={562} width={420} height={88} rx={14} fill={C.panel2} stroke={C.line} strokeWidth={2.5} />
            {['outputs', 'which to search'].map((t, i) => {
              const lit = i === 0 ? oL : sL;
              return (<g key={t}>
                <rect x={926 + i * 202} y={576} width={186} height={60} rx={10} fill={rgba(C.gold, 0.18 * lit)} stroke={mix(C.line, C.gold, lit)} strokeWidth={2} />
                <text x={1019 + i * 202} y={614} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={700} fill={mix(C.dim, C.gold, lit)} opacity={0.4 + 0.6 * lit}>{t}</text>
              </g>);
            })}
          </g>
          <rect x={890} y={420} width={460} height={230} rx={18} fill={C.panel} stroke={C.text} strokeWidth={2.5} />
          <text x={1120} y={462} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={800} fill={C.text}>an instance: a value of it</text>
          {[0, 1].map(r => <rect key={r} x={930} y={500 + r * 66} width={380} height={46} rx={10} fill={rgba(C.gold, 0.16)} stroke={C.gold} strokeWidth={2} />)}
          <text x={1120} y={530} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={700} fill={C.gold}>each field filled in</text>
        </g>
      </g>
    </Svg> : null}
    {TR.map((ls, i) => <LeanCard key={i} x={90} y={ROWS[i]} w={760} s={22} at={rowAt[i]} lines={ls} />)}
    {ds.map((ls, i) => (
      <LeanCard key={i} x={1000} y={ROWS[i]} w={840} s={22} at="inst" d={i * 8} lines={ls} border={i === 2 && usual > 0 ? mix(C.line, C.gold, usual) : C.line}
        marks={i < 2 ? [{at: 'lib', line: 1, a: ls[0].indexOf(':='), b: ls[0].indexOf(':=') + 2, c: C.gold}] : []} />
    ))}
    {/* the row tags: one syntax per row, for a tree and for an instance alike */}
    {TAGS.map((t, i) => S.on(rowAt[i]) ? (
      <div key={i} style={{position: 'absolute', left: 864, top: ROWS[i] + 24, width: 122, textAlign: 'center', opacity: S.ease(rowAt[i], 12), fontFamily: MONO, fontSize: 24, fontWeight: 700,
        color: i === 2 && usual > 0 ? C.gold : i === 0 && tup > 0 ? C.gold : C.text, border: `2px solid ${i === 2 ? mix(C.line, C.gold, usual) : i === 0 ? mix(C.line, C.gold, tup) : C.line}`, borderRadius: 10, padding: '4px 0', background: C.panel}}>{t}</div>
    ) : null)}
    <Svg>
      {usual > 0 ? <rect x={g3.col(0)} y={ROWS[2] + 104} width={800 * usual} height={5} rx={2.5} fill={C.gold} /> : null}
    </Svg>
    {S.on('usual') ? <Lab x={1000} y={ROWS[2] + 122} s={24} c={C.gold} wt={700} o={usual}>where: the usual way for instances</Lab> : null}
    {S.on('tuple') ? <Lab x={1000} y={770} s={24} c={C.gold} wt={700} o={tup}>angle brackets: a structure that's really a tuple</Lab> : null}
    <LeanCard x={90} y={780} w={760} s={22} at="inst" lines={DISPLAY_CLASS.split('\n')} />
    <Info x={90} y={890} w={360} s={24} at="inst" d={30} lines={[DISPLAY_OUT]} />
    {S.on('lib') ? <Lab x={1000} y={830} w={840} s={24} c={C.text} wt={600} o={S.ease('lib', 12)}>colon-equals takes any expression: handy when a library function builds the instance</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0702 An example
const EX = EXAMPLES.split('\n\n').map(t => t.split('\n'));
export const S0702: React.FC = () => {
  const S = useS();
  const g2 = leanGeom(90, 600, 24);
  const L2 = EX[1][0];
  const a = L2.indexOf('(n'), b = L2.indexOf(') :') + 1;
  const tag = S.on('noname') ? S.sp('noname', 0, {damping: 9}) : 0;
  const comment = S.on('comment');
  const nameLine = comment ? 2 : 1;
  const tagX = g2.col(7.5), tagTop = g2.line(comment ? 4 : 3) + 24 * 0.5 + 2;
  return (<>
    <H color={C.blue}>An example</H>
    {S.on('eval') ? <Lab x={90} y={222} s={28} c={C.text} wt={700} o={S.ease('eval', 12)}><Code>#eval</Code> needs:</Lab> : null}
    {S.on('eval') ? <Lab x={340} y={226} s={24} c={C.green} wt={700} o={S.ease('eval', 12, 8)}>a type Lean can work out</Lab> : null}
    {S.on('print') ? <Lab x={680} y={226} s={24} c={C.green} wt={700} o={S.ease('print', 12)}>a value it can print</Lab> : null}
    {S.on('fns') ? <Lab x={980} y={226} s={24} c={C.red} wt={700} o={S.ease('fns', 12)}>functions can't be printed</Lab> : null}
    {S.on('ex') ? <Lab x={90} y={282} s={24} c={C.dim} wt={600} o={S.ease('ex', 12)}>an example: a definition with no name, checked like any other</Lab> : null}
    <LeanCard x={90} y={340} w={1000} s={24} at="birds" lines={EX[0].map((t, i) => ({t, at: S.at('birds', i * 6)}))} />
    <Tick x={1120} y={380} at="birds" d={40} s={34} />
    <LeanCard x={90} y={600} w={1000} s={24} at="args" lines={[{t: EXAMPLE_COMMENT, at: 'comment', c: C.dim}, ...EX[1]]}
      marks={[{at: 'args', line: 2, a, b, c: C.gold}]} />
    <Tick x={1120} y={640} at="args" d={30} s={34} />
    {comment ? <Illus x={760} y={560} t="for example: the comment" o={S.ease('comment', 12)} /> : null}
    {/* the infoview: empty */}
    {S.on('ex') ? <div style={{position: 'absolute', left: 1180, top: 340, width: 660, height: 380, opacity: S.ease('ex', 14), borderRadius: 14, background: rgba(C.teal, 0.05), border: `2px solid ${rgba(C.teal, 0.6)}`, padding: '12px 20px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.teal}}>Lean says</div>
      {S.on('nothing') ? <div style={{marginTop: 120, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 600, color: rgba(C.dim, 0.7), opacity: S.ease('nothing', 12)}}>nothing to print</div> : null}
    </div> : null}
    {/* the name tag, hanging empty where a name would be */}
    <Svg>
      {tag > 0 ? <g opacity={Math.min(1, tag * 2)}>
        <path d={`M${tagX - 8},${g2.under(nameLine) + 6} l8,-9 l8,9`} fill="none" stroke={C.gold} strokeWidth={3} strokeLinecap="round" />
        <line x1={tagX} y1={tagTop} x2={tagX} y2={tagTop + 70 * tag} stroke={C.dim} strokeWidth={2} />
        <g transform={`translate(${tagX},${tagTop + 70 * tag}) rotate(${(1 - tag) * 14})`}>
          <rect x={-70} y={0} width={140} height={46} rx={10} fill={C.panel} stroke={C.gold} strokeWidth={2.5} strokeDasharray="8 6" />
          <circle cx={0} cy={9} r={4} fill={C.bg} stroke={C.gold} strokeWidth={1.5} />
        </g>
      </g> : null}
    </Svg>
    {S.on('noname') ? <Lab x={tagX + 90} y={tagTop + 78} s={24} c={C.gold} wt={700} o={S.ease('noname', 12, 10)}>no name: nobody can call it</Lab> : null}
    {S.on('shows') ? <Lab x={tagX + 90} y={tagTop + 116} s={24} c={C.dim} wt={600} o={S.ease('shows', 12)}>but it shows the library working for any values</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0801 What Lean writes for you
const LATHE = profilePts(PROFILES.Spider);
const Pic: React.FC<{i: number; x: number; y: number}> = ({i, x, y}) => {
  if (i === 0) { // the matching swatches
    const c = `hsl(${(3 * 97 + 352) % 360}, 72%, 62%)`;
    return (<g transform={`translate(${x},${y})`}>
      {[-70, 70].map((dx, k) => <g key={k}><rect x={dx - 44} y={-40} width={88} height={80} rx={12} fill={c} stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
        <text x={dx} y={12} textAnchor="middle" fontFamily={mono} fontSize={30} fontWeight={800} fill="#1b1d22">3</text></g>)}
      <text x={0} y={12} textAnchor="middle" fontFamily={mono} fontSize={30} fontWeight={800} fill={C.text}>=</text>
    </g>);
  }
  if (i === 1) { // the turned solid, from the Spider's profile, lying on its axis
    const pts = LATHE.pts.map((p: {x: number; y: number}) => [p.y * 60, -p.x * 60]);
    const d = 'M' + pts.map(([a, b]: number[]) => `${a},${b}`).join(' L') + ' L' + [...pts].reverse().map(([a, b]: number[]) => `${a},${-b}`).join(' L') + ' Z';
    return (<g transform={`translate(${x},${y})`}>
      <defs><linearGradient id="lth" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f0b070" /><stop offset="0.45" stopColor="#c97a3a" /><stop offset="1" stopColor="#6e3c16" /></linearGradient></defs>
      <path d={d} fill="url(#lth)" stroke="#3b2210" strokeWidth={1.5} />
    </g>);
  }
  if (i === 2) { // the course, scaled
    const P = COURSE_PTS.map(([a, b]) => [a * 20 - 50, -b * 13 + 40]);
    const Q = COURSE_PTS.map(([a, b]) => [a * 30 - 75, -b * 15 + 48]);
    return (<g transform={`translate(${x},${y})`}>
      <rect x={-120} y={-56} width={240} height={112} rx={8} fill={MAP.paper} />
      <polyline points={P.map(p => p.join(',')).join(' ')} fill="none" stroke={MAP.mag} strokeWidth={2} strokeDasharray="4 4" opacity={0.5} />
      <polyline points={Q.map(p => p.join(',')).join(' ')} fill="none" stroke={MAP.mag} strokeWidth={3} />
      {Q.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r={6} fill="none" stroke={MAP.mag} strokeWidth={2.5} />)}
    </g>);
  }
  if (i === 3) { // the pale default body
    return (<g transform={`translate(${x},${y})`}>
      <rect x={-120} y={-50} width={240} height={100} rx={12} fill="#111318" stroke={C.line} strokeWidth={2} />
      <text x={-100} y={-14} fontFamily={mono} fontSize={20} fontWeight={700} fill={C.text}>mapConst … <tspan fill={C.gold}>:=</tspan></text>
      <rect x={-84} y={8} width={180} height={22} rx={6} fill={rgba(C.blue, 0.35)} />
    </g>);
  }
  return (<g transform={`translate(${x},${y})`}>
    {[38, 48, 58].map((r, k) => <circle key={k} cx={0} cy={0} r={r} fill="none" stroke={k === 1 ? LILAC3 : LILAC} strokeWidth={5} />)}
    <rect x={-30} y={-12} width={60} height={24} rx={6} fill={mix(C.panel2, C.gold, 0.2)} stroke={C.gold} strokeWidth={1.5} />
    <text x={0} y={5} textAnchor="middle" fontFamily={mono} fontSize={12} fontWeight={700} fill={C.gold}>"…"</text>
  </g>);
};
const Code: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = C.blue}) => <span style={{fontFamily: MONO, color: c, background: rgba(c, 0.1), borderRadius: 8, padding: '0 8px'}}>{children}</span>;
export const S0801: React.FC = () => {
  const S = useS();
  const keys = ['hash', 'der', 'map', 'def', 'coe'];
  const lines: React.ReactNode[] = [
    <><Code>hash</Code> agrees with <Code>==</Code></>,
    <><Code c={C.violet}>deriving</Code> writes instances from the type</>,
    <><Code>map</Code> changes only the entries</>,
    <>default methods fill in the rest</>,
    <><Code c={LILAC}>Coe</Code> <Code c={LILAC}>CoeDep</Code> <Code c={LILAC}>CoeSort</Code> <Code c={LILAC}>CoeFun</Code></>,
  ];
  return (<>
    <H color={C.green}>What Lean writes for you</H>
    <Svg>
      {keys.map((k, i) => S.on(k) ? <g key={k} opacity={S.ease(k, 14)} transform={`translate(${(1 - S.ease(k, 14)) * -30},0)`}><Pic i={i} x={260} y={290 + i * 150} /></g> : null)}
    </Svg>
    {keys.map((k, i) => S.on(k) ? (
      <div key={k} style={{position: 'absolute', left: 460, top: 290 + i * 150 - 30, height: 60, display: 'flex', alignItems: 'center', gap: 14, opacity: S.ease(k, 14), transform: `translateX(${(1 - S.ease(k, 14)) * 30}px)`,
        fontFamily: FONT, fontSize: 42, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{lines[i]}</div>
    ) : null)}
  </>);
};

// ------------------------------------------------------------------ S0802 The course, scaled
// the course from the cold open, through d3 linear scales; on "map" it is scaled once more about the start triangle
const SHEET = {x: 110, y: 196, w: 1700, h: 780};
const O = {x: 900, y: 900}, U = 85;
const FIN = {x: 770, y: 770};
export const S0802: React.FC = () => {
  const S = useS();
  const k = 1 + 0.2 * (S.on('map') ? smooth(S.lin('map', 36)) : 0);
  const X = d3.scaleLinear().domain([0, 1]).range([O.x, O.x + U * k]);
  const Y = d3.scaleLinear().domain([0, 1]).range([O.y, O.y - U * k]);
  const X1 = d3.scaleLinear().domain([0, 1]).range([O.x, O.x + U]);
  const Y1 = d3.scaleLinear().domain([0, 1]).range([O.y, O.y - U]);
  const ctrls = COURSE_PTS.map(([a, b]) => ({x: X(a), y: Y(b)}));
  const ghost = d3.line()(COURSE_PTS.map(([a, b]) => [X1(a), Y1(b)]));
  const leg = S.on('you', 6) ? smooth(S.lin('you', 34, 6)) : 0;
  const all = [...ctrls, FIN];
  const draw = (9 + 2 * leg) / 11;
  const last = ctrls[ctrls.length - 1];
  const t = S.f / 30;
  const home = smooth(interpolate(S.f, [S.at('you', -16), S.at('you', 6)], [0, 1], CL));   // idle hover → onto control 4
  const px = leg > 0 ? lerp(last.x, FIN.x, leg) : lerp(last.x - 80 + Math.sin(t * 0.9) * 16, last.x, home);
  const py = leg > 0 ? lerp(last.y, FIN.y, leg) : lerp(last.y + 40 + Math.cos(t * 0.7) * 12, last.y, home);
  const lift = leg > 0 ? (leg >= 1 ? 30 * S.ease('you', 14, 42) : 0) : interpolate(S.f, [S.at('you', -10), S.at('you', 6)], [44, 0], CL);
  const tb = S.on('course') ? S.ease('course', 16) : 0;
  return (<>
    <Svg style={{opacity: tb}}>
      <Course x={SHEET.x} y={SHEET.y} w={SHEET.w} h={SHEET.h} ctrls={[]} seed="wfy" />
      {k > 1.001 ? <path d={ghost} fill="none" stroke={MAP.mag} strokeWidth={3} strokeDasharray="7 8" opacity={0.4} /> : null}
      <Course x={0} y={0} w={1920} h={1080} ctrls={all} sheet={false} r={34} draw={draw} finish head={false} />
      <g transform={`translate(${SHEET.x + 40},${SHEET.y + 40})`}>
        <rect x={0} y={0} width={600} height={330} rx={4} fill={MAP.paper} stroke={MAP.ink} strokeWidth={2} opacity={0.97} />
      </g>
      <Pen x={px} y={py} lift={lift} o={S.ease('course', 16, 10)} rot={0} />
    </Svg>
    <div style={{position: 'absolute', left: SHEET.x + 76, top: SHEET.y + 70, width: 540, fontFamily: FONT, color: MAP.ink, opacity: tb}}>
      <div style={{fontSize: 26, fontWeight: 700, color: '#4b4f57'}}>the course: a list of points</div>
      {S.on('map') ? <div style={{fontSize: 32, fontWeight: 700, marginTop: 24, opacity: S.ease('map', 12)}}>map: every control moves together</div> : null}
      {S.on('writes') ? <div style={{fontSize: 28, fontWeight: 600, marginTop: 18, color: '#4b4f57', opacity: S.ease('writes', 12)}}>Lean writes the instances, the conversions{S.on('you') ? ' and the defaults' : ''}</div> : null}
      {S.on('you', 20) ? <div style={{fontSize: 40, fontWeight: 800, marginTop: 18, color: MAP.mag, opacity: S.ease('you', 12, 20)}}>You write the course.</div> : null}
    </div>
    <Illus x={SHEET.x + SHEET.w - 190} y={SHEET.y + SHEET.h + 10} t="illustration" o={tb} />
  </>);
};
