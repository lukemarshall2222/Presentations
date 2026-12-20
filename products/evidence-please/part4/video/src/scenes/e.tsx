// Functors: a map that visits every entry; one layer down on the course; a careless map; default methods.
import React from 'react';
import {C, FONT, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, paintLean, leanGeom} from '../lean';
import {Illus, Lab, Question, useGapDim, useAfterGap} from '../motifs';
import {CourseMap, ORIGINAL, SCALED, COLLAPSED, mixPts, sx, sy, MAPBOX} from '../coursemap';
import {Tx, lerp, cl01, smooth, mix, mono, settle, dk} from '../world';
import {MAP3, OP3, MAP3_OUT, FUNCTOR_NEL, FUNCTOR_PPOINT, COURSE, EVAL_COURSE, COURSE_OUT_TRIM, RULES, BOTHX, EVAL_BOTHX, BOTHX_OUT, SWAPPED_OUT,
  CONCAT, EVAL_CONCAT, CONCAT_OUT, FUNCTOR_CLASS, EVAL_MAPCONST, MAPCONST_OUT} from '../code';

/** A gold value cell. */
const VCell: React.FC<{x: number; y: number; t: string; w?: number; lit?: number; o?: number; c?: string}> = ({x, y, t, w = 92, lit = 0, o = 1, c = C.gold}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 70, borderRadius: 12, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: mix(C.panel2, c, 0.12 + 0.2 * lit), border: `2.5px solid ${mix(c, '#ffffff', 0.35 * lit)}`, boxShadow: '0 8px 20px rgba(0,0,0,0.4)', fontFamily: mono, fontSize: 34, fontWeight: 700, color: c, whiteSpace: 'pre'}}>{t}</div>
);
/** The blue function tag that visits cells. */
const FTag: React.FC<{x: number; y: number; t: string; o?: number}> = ({x, y, t, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -100%)', opacity: o, fontFamily: mono, fontSize: 26, fontWeight: 700, color: C.bg, background: C.blue, borderRadius: 10, padding: '4px 12px', whiteSpace: 'pre', boxShadow: '0 6px 16px rgba(0,0,0,0.4)'}}>
    {t}
    <div style={{position: 'absolute', left: '50%', bottom: -10, marginLeft: -9, width: 0, height: 0, borderLeft: '9px solid transparent', borderRight: '9px solid transparent', borderTop: `10px solid ${C.blue}`}} />
  </div>
);

// ------------------------------------------------------------------ S0401 Map
const SEG = [
  {f: '(· + 5)', a: '[1, 2, 3]'},
  {f: 'toString', a: '(some (List.cons 5 List.nil))'},
  {f: 'List.reverse', a: '[[1, 2, 3], [4, 5, 6]]'},
];
// the two forms are built from the same pieces; check they are exactly the lines Lean ran
SEG.forEach((g, i) => {
  if (`#eval Functor.map ${g.f} ${g.a}` !== MAP3.split('\n')[i] || `#eval ${g.f} <$> ${g.a}` !== OP3.split('\n')[i]) throw new Error('S0401: the map lines changed');
});
export const S0401: React.FC = () => {
  const S = useS();
  const CS = 26, cw = CS * 0.6, lh = CS * 1.45;
  const op = S.on('op') ? smooth(S.lin('op', 26)) : 0;
  // the tag visits each cell in turn; each value is replaced where it stands
  const visit = S.on('every') ? (S.f - S.at('every', 8)) / 16 : -1;
  const vals = [1, 2, 3].map((v, i) => (visit >= i + 0.5 ? v + 5 : v));
  const tagI = Math.max(0, Math.min(2, visit));
  const tagO = S.on('every') ? interpolate(visit, [-0.5, 0, 2.6, 3.2], [0, 1, 1, 0], CL) : 0;
  const box = S.sp('none', -6);
  const pass = S.on('none') ? cl01((S.f - S.at('none', 4)) / 16) : 0;
  const open = S.on('some') ? interpolate(S.f, [S.at('some', 4), S.at('some', 14), S.at('some', 34), S.at('some', 44)], [0, 1, 1, 0], CL) : 0;
  const changed = S.f >= S.at('some', 24);
  const rev = S.on('rev') ? smooth(S.lin('rev', 26)) : 0;
  const R1 = 330, R2 = 560, R3 = 800;
  return (<>
    <H at="functor" color={C.blue}>Map</H>
    {/* a list: the tag visits every entry */}
    <Lab x={100} y={R1 - 90} s={24} c={C.dim} o={S.ease('functor', 12)}>a list</Lab>
    {[0, 1, 2].map(i => <VCell key={i} x={150 + i * 120} y={R1} t={String(vals[i])} lit={visit >= i + 0.5 && visit < i + 1.5 ? 1 : 0} />)}
    <Svg>
      <path d={`M140,${R1 - 4} q-18,0 -18,18 v42 q0,18 18,18`} fill="none" stroke={C.dim} strokeWidth={3} opacity={S.ease('functor', 12)} />
      <path d={`M${150 + 3 * 120 - 18},${R1 - 4} q18,0 18,18 v42 q0,18 -18,18`} fill="none" stroke={C.dim} strokeWidth={3} opacity={S.ease('functor', 12)} />
    </Svg>
    {tagO > 0 ? <FTag x={150 + tagI * 120 + 46} y={R1 - 12 - Math.abs(Math.sin(Math.PI * tagI)) * 34} t="· + 5" o={tagO} /> : null}
    {/* options: none passed over, some opened */}
    {box > 0 ? <div style={{opacity: Math.min(1, box * 1.5)}}>
      <Lab x={100} y={R2 - 90} s={24} c={C.dim}>options</Lab>
      <OptBox x={150} y={R2} label="none" open={0} />
      <OptBox x={420} y={R2} label="some" open={open} inner={changed ? '"[5]"' : '[5]'} innerC={changed ? C.gold : C.gold} />
      {pass > 0 && pass < 1 ? <FTag x={lerp(150 + 90, 420 + 120, pass)} y={R2 - 30 - Math.sin(Math.PI * pass) * 60} t="toString" /> : null}
      {S.on('some') && open > 0 ? <FTag x={420 + 120} y={R2 - 40} t="toString" /> : null}
    </div> : null}
    {/* two inner lists: each flips in place, the outer order stays */}
    {S.on('rev', -20) ? <div style={{opacity: S.ease('rev', 12, -20)}}>
      <Lab x={100} y={R3 - 80} s={24} c={C.dim}>a list of lists</Lab>
      {[[1, 2, 3], [4, 5, 6]].map((L, k) => L.map((v, i) => {
        const x0 = 150 + k * 340 + i * 96, x1 = 150 + k * 340 + (2 - i) * 96;
        return <VCell key={k + '-' + i} x={lerp(x0, x1, rev)} y={R3 - Math.sin(Math.PI * rev) * (i === 1 ? 0 : 40) * (i === 0 ? 1 : -1)} t={String(v)} w={80} />;
      }))}
      <Svg>{[0, 1].map(k => <rect key={k} x={138 + k * 340} y={R3 - 12} width={3 * 96 + 8} height={94} rx={14} fill="none" stroke={C.dim} strokeWidth={2.5} strokeDasharray="8 6" />)}</Svg>
    </div> : null}
    {/* the code: Functor.map shrinks into <$> */}
    {S.on('add') ? <div style={{position: 'absolute', left: 860, top: 236, width: 970, opacity: S.ease('add', 12), transform: `translateY(${(1 - S.sp('add')) * 24}px)`}}>
      <div style={{borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', padding: `${CS * 0.5}px ${CS * 0.8}px`}}>
        {SEG.map((g, i) => {
          const at = i === 0 ? 'add' : i === 1 ? 'str' : 'rev';
          const show = S.ease(at, 12);
          const a = 'Functor.map ', b = ' <$> ';
          return (
            <div key={i} style={{height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: CS, whiteSpace: 'pre', opacity: i === 2 ? Math.max(show, 0) : show, display: 'flex'}}>
              <span>{paintLean('#eval ', 'e' + i)}</span>
              {op < 0.97 ? <span style={{display: 'inline-block', width: a.length * cw * (1 - op), overflow: 'hidden', opacity: 1 - op, flexShrink: 0}}>{paintLean(a, 'a' + i)}</span> : null}
              <span>{paintLean(g.f, 'f' + i)}</span>
              <span style={{display: 'inline-block', width: cw + (b.length - 1) * cw * op, overflow: 'hidden'}}><span style={{opacity: op, color: C.blue, fontWeight: 700}}>{b}</span></span>
              <span>{paintLean(g.a, 'g' + i)}</span>
            </div>
          );
        })}
      </div>
    </div> : null}
    {S.on('op') ? <Lab x={1240} y={420} s={26} c={C.blue} o={S.ease('op', 12, 16)}>{'<$>'} : read “map”</Lab> : null}
    <Info x={860} y={480} w={970} s={26} at="add" d={10} lines={MAP3_OUT.split('\n').map((t, i) => ({t, at: i === 0 ? 'add' : i === 1 ? 'str' : 'rev'}))} />
  </>);
};

/** An option as a box: none is an empty box; some holds a value, its lid lifting when opened. */
const OptBox: React.FC<{x: number; y: number; label: string; open: number; inner?: string; innerC?: string}> = ({x, y, label, open, inner, innerC = C.gold}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 220, height: 110}}>
    <svg width={220} height={150} style={{position: 'absolute', left: 0, top: -40, overflow: 'visible'}}>
      <rect x={10} y={58} width={200} height={88} rx={10} fill={mix(C.panel2, C.violet, 0.16)} stroke={C.violet} strokeWidth={2.5} />
      <rect x={18} y={66} width={184} height={8} rx={4} fill="#000" opacity={0.3} />
      <g transform={`translate(10,58) rotate(${-open * 38})`}><rect x={-4} y={-16} width={208} height={18} rx={6} fill={dk(C.violet, 0.15)} stroke={C.violet} strokeWidth={2} /></g>
    </svg>
    {inner ? <div style={{position: 'absolute', left: 0, right: 0, top: 44, textAlign: 'center', fontFamily: mono, fontSize: 30, fontWeight: 700, color: innerC}}>{inner}</div> : null}
    <div style={{position: 'absolute', left: 0, right: 0, top: 118, textAlign: 'center', fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.violet}}>{label}</div>
  </div>
);

// ------------------------------------------------------------------ S0402 One layer down
export const S0402: React.FC = () => {
  const S = useS();
  const g = leanGeom(90, 236, 26);
  const mapIn = S.on('course') ? S.sp('course') : 0;
  const draw = S.on('course') ? S.ease('course', 40, 6) : 0;
  // the outer map visits each control and lifts the whole point
  const lift = [0, 1, 2, 3, 4].map(i => ({i, p: S.on('whole') ? interpolate(S.f, [S.at('whole', 6 + i * 14), S.at('whole', 14 + i * 14), S.at('inner', -6), S.at('inner', 30)], [0, 1, 1, 0], CL) : 0}));
  // inside, each point's own map multiplies both coordinates by 1.5; the scales stay fixed
  const grow = S.on('inner') ? smooth(S.lin('inner', 40, 10)) : 0;
  const pts = mixPts(ORIGINAL, SCALED, grow);
  // the dashed space where an α might have gone, and three entry types passing through it
  const types = ['Nat', 'String', 'PPoint Nat'];
  const tp = S.on('alpha') ? (S.f - S.at('alpha', 10)) / 40 : -1;
  const slotO = S.ease('alpha', 12) * (1 - S.ease('course', 12));
  return (<>
    <H at="nel" color={C.blue}>One layer down</H>
    <LeanCard x={90} y={236} w={1060} s={26} lines={FUNCTOR_NEL.split('\n')} at="nel" hl={[{at: 'tail', a: 2, b: 2, c: C.blue, until: 'alpha'}]} marks={[{at: 'tail', line: 2, a: 42, b: 45, c: C.blue}]} />
    <LeanCard x={90} y={360} w={1060} s={26} lines={FUNCTOR_PPOINT.split('\n')} at="point" hl={[{at: 'point', a: 2, b: 2, c: C.blue, until: 'course'}]} />
    {slotO > 0 ? <div style={{position: 'absolute', left: 90, top: 500, opacity: slotO}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: mono, fontSize: 34, fontWeight: 700}}>
        <span style={{color: C.violet}}>instance</span><span style={{color: C.text}}>:</span><span style={{color: C.teal}}>Functor NonEmptyList</span>
        <span style={{position: 'relative', display: 'inline-block', width: 230, height: 58, border: `3px dashed ${C.dim}`, borderRadius: 10}}>
          {types.map((t, i) => {
            const u = tp - i;
            if (u < 0 || u > 1) return null;
            return <span key={t} style={{position: 'absolute', left: lerp(-60, 290, u), top: 8, opacity: interpolate(u, [0, 0.2, 0.8, 1], [0, 1, 1, 0], CL), color: C.teal, whiteSpace: 'nowrap'}}>{t}</span>;
          })}
        </span>
      </div>
      <div style={{marginTop: 14, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, opacity: S.ease('types', 12)}}>no α here: map must work whatever the entries are</div>
    </div> : null}
    <LeanCard x={90} y={500} w={1060} s={26} lines={[...COURSE.split('\n'), '', EVAL_COURSE]} at="course" d={4} />
    <Illus x={90} y={710} t="for example" o={S.ease('course', 12, 4)} />
    <Info x={90} y={770} w={1060} s={26} at="inner" d={20} lines={COURSE_OUT_TRIM.split('\n')} />
    {S.on('inner', 20) ? <Illus x={930} y={780} t="output trimmed" o={S.ease('inner', 12, 20)} /> : null}
    {mapIn > 0 ? <Svg style={{opacity: Math.min(1, mapIn * 1.5)}}>
      <CourseMap pts={pts} ghost={grow > 0 ? ORIGINAL : undefined} ghostO={0.4 * grow} draw={draw} lift={lift} coords={S.ease('course', 12, 40)} />
    </Svg> : null}
    {S.on('whole') && !S.on('inner', 30) ? <Lab x={MAPBOX.x} y={MAPBOX.y - 44} s={24} c={C.blue} o={S.ease('whole', 10) * (1 - S.ease('inner', 10, 20))}>the outer map: each whole point</Lab> : null}
    {S.on('inner', 10) ? <Lab x={MAPBOX.x} y={MAPBOX.y - 44} s={24} c={C.blue} o={S.ease('inner', 10, 20)}>the inner map: each coordinate × 1.5</Lab> : null}
    {mapIn > 0 ? <Illus x={MAPBOX.x + MAPBOX.w - 168} y={MAPBOX.y + MAPBOX.h + 8} t="illustration" o={mapIn} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 A careless map (pause)
const PX1 = BOTHX.indexOf('p.x'), PX2 = BOTHX.indexOf('p.x', PX1 + 1);
export const S0403: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const g = leanGeom(90, 470, 22);
  const fold = S.on('diag') ? smooth(S.lin('diag', 40)) : 0;
  const pts = mixPts(SCALED, COLLAPSED, fold);
  return (<>
    <div style={{opacity: dim}}><H at="rules" color={C.blue}>A careless map</H></div>
    <div style={{opacity: dim}}>
      <Lab x={90} y={236} s={24} c={C.dim} o={S.ease('rules', 12)}>two rules for every map</Lab>
      <LeanCard x={90} y={276} w={1100} s={28} lines={RULES.split('\n')} at="rules" plain hl={[{at: 'id', a: 1, b: 1, c: C.green, until: 'comp'}, {at: 'comp', a: 2, b: 2, c: C.green, until: 'bad'}, {at: 'ans', a: 1, b: 1, c: C.red}]} />
      <Svg>
        <CourseMap pts={pts} ghost={SCALED} ghostO={0.4 * fold} diag={S.ease('diag', 14)} />
      </Svg>
      <Illus x={MAPBOX.x + MAPBOX.w - 168} y={MAPBOX.y + MAPBOX.h + 8} t="illustration" />
    </div>
    {/* the careless map stays lit through the question */}
    <LeanCard x={90} y={470} w={1120} s={22} lines={[BOTHX, '', {t: EVAL_BOTHX, at: 'q'}]} at="bad" marks={[{at: 'bad', line: 1, a: PX1, b: PX1 + 3, c: C.gold}, {at: 'bad', line: 1, a: PX2, b: PX2 + 3, c: C.gold}]} />
    <Illus x={90} y={600} t="for example" o={S.ease('bad', 12)} />
    <Question at="q" x={90} y={660} w={1100}>Map the identity over {'{ x := 3, y := 5 }'}. What comes out?</Question>
    <Ring x={1000} y={880} />
    <Info x={90} y={680} w={560} s={28} at="ans" lines={[{t: BOTHX_OUT, c: C.gold}, {t: SWAPPED_OUT, at: 'swap', c: C.gold}]} />
    {S.on('ans') ? <Lab x={670} y={712} s={26} c={C.red} o={S.ease('ans', 12, 10)}>not {'{ x := 3, y := 5 }'}: rule one broken</Lab> : null}
    {S.on('swap') ? <Lab x={670} y={754} s={26} c={C.red} o={S.ease('swap', 12, 8)}>the swapping map: broken too</Lab> : null}
    {S.on('stop') ? <Lab x={90} y={860} s={28} c={C.green} wt={600} o={S.ease('stop', 14)}>the rules: no moving entries around, no losing them</Lab> : null}
    {S.on('diag', 10) ? <Lab x={MAPBOX.x + 80} y={MAPBOX.y + 20} s={24} c={C.red} o={S.ease('diag', 12, 24)}>every control on the diagonal</Lab> : null}
    {void after}
  </>);
};

// ------------------------------------------------------------------ S0404 Default methods
export const S0404: React.FC = () => {
  const S = useS();
  const join = S.on('wolf') ? smooth(S.lin('wolf', 26, 6)) : 0;
  const CL5 = FUNCTOR_CLASS.split('\n');
  const gC = leanGeom(980, 236, 24);
  // the pale default body under mapConst, and an instance's own body sliding over it
  const rep = S.on('replace') ? smooth(S.lin('replace', 26)) : 0;
  const zero = S.on('zero') ? (S.f - S.at('zero', 4)) / 8 : -1;
  return (<>
    <H at="usual" color={C.blue}>Default methods</H>
    <LeanCard x={90} y={236} w={850} s={24} lines={CONCAT.split('\n')} at="concat" />
    {/* "Wolf", " " and "Spider" slide together into one */}
    {S.on('wolf', -6) ? <div style={{opacity: S.ease('wolf', 10, -6)}}>
      {['"Wolf"', '" "', '"Spider"'].map((t, i) => {
        const x0 = 110 + i * 200, x1 = [110, 110 + 6 * 21, 110 + 9 * 21][i];
        return <div key={i} style={{position: 'absolute', left: lerp(x0, x1, join), top: 480, fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.gold, whiteSpace: 'pre',
          background: join < 0.95 ? mix(C.panel2, C.gold, 0.12) : 'transparent', border: join < 0.95 ? `2px solid ${rgba(C.gold, 0.6)}` : '2px solid transparent', borderRadius: 10, padding: '6px 10px'}}>{join > 0.95 ? (i === 0 ? '"Wolf Spider"' : '') : t}</div>;
      })}
    </div> : null}
    <LeanCard x={90} y={570} w={850} s={24} lines={[EVAL_CONCAT]} at="wolf" d={10} />
    <Info x={90} y={650} w={420} s={26} at="wolf" d={30} lines={[{t: CONCAT_OUT, c: C.gold}]} />
    {/* faster: a type's insides */}
    {S.on('faster') ? <Lab x={90} y={790} s={28} c={C.dim} wt={600} o={S.ease('faster', 12) * (1 - S.ease('def', 12))}>some operations are faster with the insides in view</Lab> : null}
    {S.on('knows') ? <Lab x={90} y={836} s={28} c={C.text} wt={600} o={S.ease('knows', 12) * (1 - S.ease('def', 12))}>a default method: a body in the class, written with the other methods</Lab> : null}
    {/* the class with its default method */}
    <LeanCard x={980} y={236} w={850} s={24} at="usual" d={20} lines={[CL5[0], CL5[1], {t: CL5[2], at: 'def'}, {t: CL5[3], at: 'def'}, {t: CL5[4], at: 'def', c: rgba(C.blue, 0.55)}]} marks={[{at: 'ce', line: 4, a: CL5[3].indexOf(':='), b: CL5[3].indexOf(':=') + 2, c: C.gold}]} />
    {S.on('def', 20) ? <Lab x={980} y={472} s={24} c={C.blue} o={S.ease('def', 12, 20) * (1 - rep)}>the default body: used unless an instance gives its own</Lab> : null}
    {/* an instance's own body slides over the pale default */}
    {S.on('replace') ? <div style={{position: 'absolute', left: lerp(1840, gC.col(4) - 12, rep), top: gC.line(5) - 6, width: 560, height: gC.lh + 12, borderRadius: 10, background: mix(C.panel2, C.violet, 0.25), border: `2.5px solid ${C.violet}`, display: 'flex', alignItems: 'center', paddingLeft: 16, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text, boxShadow: '0 10px 24px rgba(0,0,0,0.5)'}}>an instance's own, faster body</div> : null}
    {S.on('replace') ? <Illus x={980} y={500} t="sketch" o={S.ease('replace', 12)} /> : null}
    {/* mapConst 0: every cell gets the same 0, the old value unread */}
    {S.on('fun') ? <div style={{opacity: S.ease('fun', 12)}}>
      {[7, 8, 9].map((v, i) => {
        const p = cl01(zero - i);
        return (
          <React.Fragment key={i}>
            <VCell x={1000 + i * 120} y={590 + p * 60} t={String(v)} o={1 - p} />
            {p > 0 ? <VCell x={1000 + i * 120} y={590 - (1 - settle(p)) * 70} t="0" o={Math.min(1, p * 3)} lit={1 - p} /> : null}
          </React.Fragment>
        );
      })}
    </div> : null}
    <LeanCard x={980} y={720} w={560} s={24} lines={[EVAL_MAPCONST]} at="fun" d={10} />
    <Info x={1560} y={710} w={270} s={26} at="zero" d={30} lines={[{t: MAPCONST_OUT, c: C.gold}]} />
    <Illus x={980} y={800} t="for example" o={S.ease('fun', 12, 10)} />
  </>);
};
