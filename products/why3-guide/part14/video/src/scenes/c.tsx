// Chapter 3: Java, modules become classes.
import React from 'react';
import {flannel} from '@remotion/effects/flannel';
import {C, FONT, MONO, In, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus, W, GEN, CodeAt, cardH, Mark, Lb, Note, Term, m, YN, Tx, lerp, clamp01, mix, tok} from './_shared';
import {EMP_W, EMP_W2, EMP_J, HASH_J, DIR_W1, DIR_W2, DIR_J} from './_code';
const SRC = 'copied from the source';
const ATT = C.amber;

// ================================================================ S0301 The Java driver: a root ball
const CMD = '$ why3 extract -L . -D java -o . --recursive --modular directory.Employee';
const Bush: React.FC<{x: number; y: number; k?: number; t: string; s?: number; pale?: number}> = ({x, y, k = 1, t, s = 28, pale = 0}) => (
  <g transform={`translate(${x},${y})`}>
    <g transform={`scale(${k})`}><rect x={-9} y={-40} width={18} height={60} rx={6} fill="#7a5532" />
      {[[-48, -62, 38], [48, -62, 38], [0, -100, 46], [0, -56, 40]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={mix(['#3f9a63', '#4fb37a', '#62c78c', '#4aa870'][i], '#3a4568', pale)} />)}</g>
    <g transform={`translate(0,${-78 * k})`}><rect x={-t.length * s * 0.3 - 14} y={-s * 0.8} width={t.length * s * 0.6 + 28} height={s * 1.55} rx={9} fill="#0e1428" stroke={mix('#4fb37a', '#55638f', pale)} strokeWidth={3} /><Tx x={0} y={s * 0.36} s={s} mono c={mix('#f1f4ff', '#7d88ab', pale)}>{t}</Tx></g>
  </g>
);
const PotS: React.FC<{x: number; y: number; w: number; file: string; on: number; warn?: boolean}> = ({x, y, w, file, on, warn}) => (
  <g opacity={on}><path d={`M${x - w / 2},${y} h${w} l-22,104 h${-(w - 44)} Z`} fill={warn ? '#8a6a24' : '#b5623c'} stroke="#5e2d18" strokeWidth={4} /><rect x={x - w / 2 - 10} y={y - 16} width={w + 20} height={30} rx={8} fill={warn ? '#a8842f' : '#cf7a50'} stroke="#5e2d18" strokeWidth={4} /><Tx x={x} y={y + 66} s={25} mono c="#fff3e6">{file}</Tx></g>
);
export const S0301: React.FC = () => {
  const S = useS();
  const lift = S.ease('modular', 26), go = S.ease('pots', 30);
  const cut = S.on('cut') ? S.lin('cut', 12) * (1 - S.lin('always', 14)) : 0;
  const DX = 640, EX = 330, XX = 1050;
  const main = {x: DX, y: lerp(560, 480, lift)}, e = {x: EX, y: 660}, x2 = {x: XX, y: 660};
  const py = 700;
  const P = [{x: 400, w: 330, f: 'Employee.java'}, {x: 800, w: 330, f: 'Directory.java'}, {x: 1340, w: 610, f: 'EmployeeAlreadyExistsException.java'}];
  const mv = (a: {x: number; y: number}, px: number) => ({x: lerp(a.x, px, go), y: lerp(a.y, py - 34, go)});
  const a = mv(main, P[1].x), b = mv(e, P[0].x), c = mv(x2, P[2].x);
  const root = lift * (1 - cut);
  const hl = (w: string) => { const r = tok(100, 232, CMD, w, {size: 28, titled: false}); return r; };
  return (
    <>
      <H color={ATT}>The Java driver</H>
      <CodeAt at="tree" x={100} y={232} size={28} lang="shell" code={CMD} />
      <Mark r={hl('-D java')} at="tree" d={10} out="modular" c={C.teal} /><Mark r={hl('--modular')} at="cmd" c={ATT} /><Mark r={hl('-o .')} at="dasho" c={ATT} /><Mark r={hl('--recursive')} at="rec" c={ATT} />
      <Svg>
        {/* roots */}
        <g opacity={root} fill="none" stroke="#8a6a42" strokeWidth={9} strokeLinecap="round">
          <path d={`M${a.x - 6},${a.y + 14} Q${(a.x + b.x) / 2},${a.y + 110} ${b.x + 20},${b.y - 120 + go * 60}`} /><path d={`M${a.x + 6},${a.y + 14} Q${(a.x + c.x) / 2},${a.y + 110} ${c.x - 20},${c.y - 120 + go * 60}`} />
        </g>
        <g opacity={root * (1 - go)} stroke="#8a6a42" strokeWidth={6} fill="none"><path d={`M${EX},676 q-20,40 -58,52 M${DX},${main.y + 14} V728`} />
          {[[262, 'mach.java.lang.String'], [640, 'mach.java.util.Map']].map(([bx, t]) => <g key={t as string} stroke="none"><ellipse cx={bx as number} cy={752} rx={30} ry={24} fill="#d9b36a" /><Tx x={bx as number} y={806} s={25} mono c="#e6cd95">{t as string}</Tx></g>)}</g>
        {/* the soil and the first pot, left behind when the plant is lifted */}
        {lift < 1 ? <g opacity={1 - lift}><rect x={120} y={580} width={1120} height={270} rx={26} fill="#4a3521" stroke="#2d1f12" strokeWidth={5} /><path d="M120,600 q560,-30 1120,0" fill="none" stroke="#6b4e31" strokeWidth={10} /></g> : null}
        {lift > 0.02 ? <><g opacity={lift * (1 - 0.75 * cut)}><Bush {...b} k={lerp(0.78, 1.15, go)} t="Employee" pale={cut} /></g><g opacity={lift * (1 - 0.75 * cut)}><Bush {...c} k={lerp(0.78, 1.15, go)} t="EmployeeAlreadyExistsException" s={25} pale={cut} /></g></> : null}
        <Bush {...a} k={lerp(1.15, 1.35, go)} t="Directory" />
        {go > 0.3 ? <><rect x={160} y={806} width={1560} height={22} rx={8} fill="#55638f" />
          {P.map((p, i) => <PotS key={p.f} x={p.x} y={py} w={p.w} file={p.f} on={S.lin('pots', 10, 10) * (i === 1 ? 1 : 1 - 0.8 * cut)} warn={i === 1 && cut > 0.5} />)}</> : null}
      </Svg>
      <Lb at="dasho" x={160} y={846} s={30} c={ATT} wt={700}>{m('-o .', ATT)} an existing directory for the files</Lb>
      <Lb at="cut" x={880} y={846} s={30} c={W.unknown} wt={700} out="always">without it: one class, its dependencies missing</Lb>
      <Lb at="always" d={6} x={880} y={846} s={30} c={W.proved} wt={700}>with {m('--recursive', W.proved)}: the whole tree, every time</Lb>
      <Term at="attr" x={160} y={918} c={ATT} word="attribute">a note in {m('[@…]', ATT)} that changes how code is extracted; Java's are {m('[@java:…]', ATT)}</Term>
      <Lb at="tree" d={16} x={1404} y={236} w={420} s={24} c={C.dim} it wt={500}>here: module Employee of the file directory.mlw, found with {m('-L .')}</Lb>
      <Illus x={1610} y={146} />
    </>
  );
};

// ================================================================ S0302 The Employee module: a business card
const STOCK = [['HUMAN_RES', '#f3b0a4'], ['TECHNICAL', '#a9d8f2'], ['BUSINESS', '#f2dc9a']] as const;
export const S0302: React.FC = () => {
  const S = useS();
  const CY2 = 862, pick = S.ease('noarg', 22, 46);
  const press = S.on('mark') ? Math.sin(Math.PI * clamp01(S.lin('mark', 18))) : 0;
  const bg = mix('#f7f3e8', STOCK[1][1], pick);
  const fields: [string, string, string][] = [['name', 'name', 'Ada'], ['room', 'room', '12'], ['phone', 'phone', '555-0100'], ['serv', 'service', 'TECHNICAL']];
  const hl = S.on('ctor') ? [] : S.on('alg') ? [4] : S.on('mimic') ? [2, 3] : S.on('serv') ? [9] : S.on('phone') ? [8] : S.on('room') ? [7] : S.on('name') ? [6] : [];
  return (
    <>
      <H color={ATT}>The Employee module</H>
      <CodeAt at="card" x={100} y={225} w={830} code={EMP_W} title="directory.mlw" tag={SRC} kind="proved" hl={hl} hlColor={S.on('alg') ? W.unknown : C.teal} />
      <CodeAt at="ctor" x={100} y={CY2} code={EMP_W2} hl={S.on('ctor') ? [1] : []} hlColor={C.teal} />
      <Mark r={tok(100, CY2, EMP_W2, '[@java:constructor]', {titled: false})} at="mark" c={ATT} fill={0.25} />
      {/* the card */}
      <div style={{position: 'absolute', left: 1080, top: 236 + press * 16, width: 600, height: 320, opacity: S.lin('card', 12, 8), borderRadius: 14, background: bg, boxShadow: '0 22px 44px rgba(0,0,0,0.5)', color: '#1f2740', boxSizing: 'border-box', padding: '30px 38px'}}>
        {fields.map(([k, l, v]) => <div key={k} style={{display: 'flex', alignItems: 'baseline', height: 66, color: '#1f2740', fontFamily: FONT}}>
          <span style={{width: 150, fontSize: 28, color: '#66708c', fontWeight: 600}}>{l}</span><span style={{fontFamily: MONO, fontSize: 38, fontWeight: 700, color: '#1f2740', opacity: k === 'serv' ? pick : S.lin(k, 8, 6)}}>{v}</span>
          {k === 'serv' ? <span style={{position: 'absolute', left: 188, fontFamily: MONO, fontSize: 30, color: '#8a93ab', opacity: S.lin(k, 8, 6) * (1 - pick)}}>service_id</span> : null}</div>)}
      </div>
      {S.on('mark') ? <div style={{position: 'absolute', left: 1050, top: 170 + press * 62, width: 660, height: 46, borderRadius: 10, background: 'linear-gradient(180deg,#8f9bb8,#4e5a78)', opacity: S.lin('mark', 6) * (1 - S.lin('mark', 12, 26)), boxShadow: '0 10px 20px rgba(0,0,0,0.5)'}} /> : null}
      {/* card stocks */}
      {STOCK.map(([t, c], i) => <In key={t} at="alg" d={i * 6} x={970 + i * 285} y={600 - (i === 1 ? pick * 12 : 0)} w={268} from="up"><div style={{height: 78, borderRadius: 8, background: c, color: '#1f2740', fontFamily: MONO, fontWeight: 700, fontSize: 29, lineHeight: '78px', textAlign: 'center', boxShadow: i === 1 && pick > 0.5 ? `0 0 0 5px ${C.gold}` : '0 10px 20px rgba(0,0,0,0.4)'}}>{t}</div></In>)}
      <In at="noarg" x={970} y={714} w={420} from="up"><div style={{position: 'relative', height: 78, borderRadius: 8, background: '#c9c3d6', color: '#1f2740', fontFamily: MONO, fontWeight: 700, fontSize: 27, lineHeight: '78px', paddingLeft: 18, boxSizing: 'border-box'}}>CONTRACTOR<div style={{position: 'absolute', right: -34, top: 0, width: 190, height: 78, background: '#e2ddea', borderRadius: 8, transform: 'skewY(-5deg)', textAlign: 'center', color: '#1f2740', borderLeft: '3px dashed #8c84a0', boxSizing: 'border-box'}}>of string</div></div></In>
      <In at="noarg" d={14} x={1440} y={728} from="pop"><div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: W.invalid, whiteSpace: 'nowrap'}}><YN ok={false} s={46} />no arguments allowed</div></In>
      <Term at="mimic" d={4} x={100} y={662} w={830} c={C.teal} word="integer, string">from library modules that mimic Java's own types</Term>
      <Term at="alg" d={10} x={100} y={732} w={830} c={W.unknown} word="constructor">a name an algebraic type can take; with no arguments, the type becomes a Java enum</Term>
      <Illus x={1610} y={146} />
    </>
  );
};

// ================================================================ S0303 What Employee.java holds: a flannel cloth
export const S0303: React.FC = () => {
  const S = useS();
  const YB = 730;
  const rub = S.lin('camel', 60, 2);
  const cx = 130 + 430 * rub + 26 * Math.sin(rub * Math.PI * 7);
  const shine = clamp01((rub - 0.45) * 3);
  const show = S.on('camel') && !S.on('first', 10);
  const fo = S.lin('camel', 8) * (1 - S.lin('first', 8));
  const jl = S.on('abs') ? [] : S.on('mut') ? [] : S.on('final') ? [9, 10, 11, 12] : S.on('gen') && !S.on('final') ? [3, 4, 5, 6, 7, 8] : [];
  const tri = S.ease('first', 24, 2);
  const L = 24 * 1.38, t0 = 225 + 60;
  const card = (k: string, i: number, head: string, body: React.ReactNode, c: string) => (
    <In at={k} d={k === 'first' ? 26 : 0} x={100 + i * 434} y={YB + 14} w={418} from="up"><div style={{boxSizing: 'border-box', height: 230, padding: '20px 24px', borderRadius: 18, background: rgba(C.panel2, 0.95), border: `2px solid ${rgba(c, 0.6)}`, borderTop: `7px solid ${c}`, color: C.text, fontFamily: FONT}}>
      <div style={{fontSize: 34, fontWeight: 800, color: c}}>{head}</div><div style={{fontSize: 29, lineHeight: 1.35, marginTop: 12, color: C.text}}>{body}</div></div></In>
  );
  return (
    <>
      <H color={ATT}>What Employee.java holds</H>
      <CodeAt at={0} x={100} y={225} w={830} code={EMP_W} title="WhyML" tag="proved" kind="proved" />
      <CodeAt at="gen" x={948} y={225} w={872} code={EMP_J} lang="java" title="Employee.java" tag="generated" kind="generated" hl={jl} hlColor={S.on('final') ? ATT : C.teal} />
      {S.on('final') && !S.on('mut') ? [0, 1, 2, 3].map(i => <Mark key={i} r={tok(948, 225, EMP_J, 'final', {nth: i})} at="final" d={i * 4} c={ATT} />) : null}
      {/* names polished into camel case */}
      {show ? <div style={{opacity: fo, color: C.text}}>
        <div style={{position: 'absolute', left: 130, top: YB + 46, height: 100, fontFamily: MONO, fontSize: 76, fontWeight: 700, whiteSpace: 'pre', color: C.text}}>
          <span style={{position: 'absolute', left: 0, top: 0, color: C.dim, opacity: 1 - shine}}>service_id</span>
          <span style={{position: 'absolute', left: 0, top: 0, color: C.gold, opacity: shine, textShadow: `0 0 24px ${rgba(C.gold, 0.5)}`}}>ServiceId</span></div>
        {rub < 1 ? <Fx x={cx - 40} y={YB + 20} w={230} h={170} effects={[flannel({amount: 0.95, size: 56, softness: 0.25, baseColor: '#b5483f', stripeColor: '#2a1a2c'})]}>
          <div style={{position: 'absolute', left: 8, top: 8, width: 214, height: 154, borderRadius: '38% 44% 40% 46% / 42% 38% 46% 40%', background: '#b5483f'}} /></Fx> : null}
        <Lb at="camel" d={56} x={130} y={YB + 170} s={30} c={C.slate} wt={500}>WhyML names become Java's camel case</Lb>
      </div> : null}
      {S.on('mut') && !S.on('first', 10) ? <div style={{opacity: 1 - S.lin('first', 8), color: C.text}}>
        <Lb at="mut" x={960} y={YB + 50} s={32} mono>mutable phone : string</Lb><Lb at="mut" d={10} x={960} y={YB + 106} s={32} mono c={C.teal}>→ public String phone;</Lb><Lb at="mut" d={18} x={960} y={YB + 166} s={28} c={C.dim} it wt={500}>no <span style={{fontFamily: MONO}}>final</span></Lb><Illus x={1500} y={YB + 166} at="mut" d={18} /></div> : null}
      {/* the class's own type */}
      {S.on('first') ? <Svg><polygon points="0,-15 26,0 0,15" fill={C.gold} transform={`translate(66,${lerp(t0 + 0.5 * L, t0 + 4.5 * L, tri)})`} /></Svg> : null}
      <Mark r={tok(100, 225, EMP_W, 'type t = {')} at="first" d={24} c={C.gold} />
      <Lb at="first" d={30} x={420} y={t0 + 4 * L + 2} s={26} c={C.gold} wt={700}>← the class's own type</Lb>
      {card('first', 0, 'a record', 'its fields become instance variables', C.gold)}
      {card('abs', 1, 'an abstract type', 'no data: an exception class, or an interface', C.teal)}
      {card('static', 2, 'no type at all', 'the functions become static methods', C.blue)}
      {card('clone', 3, 'careful: clones', 'a clone can add types before yours', W.unknown)}
    </>
  );
};

// ================================================================ S0304 Always generated: a waffle iron
const Waffle: React.FC<{x: number; y: number; o?: number; k?: number}> = ({x, y, o = 1, k = 1}) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
    <rect x={-135} y={-92} width={270} height={184} rx={30} fill="#d99a45" stroke="#8f5a1c" strokeWidth={6} />
    {[-3, -2, -1, 0, 1, 2, 3].map(i => <line key={i} x1={i * 36} y1={-84} x2={i * 36} y2={84} stroke="#b8772c" strokeWidth={6} opacity={0.55} />)}
    {[-2, -1, 0, 1, 2].map(i => <line key={i} x1={-127} y1={i * 34} x2={127} y2={i * 34} stroke="#b8772c" strokeWidth={6} opacity={0.55} />)}
    {[['equals', -34], ['hashCode', 38]].map(([t, yy]) => <g key={t as string}><rect x={-112} y={(yy as number) - 30} width={224} height={58} rx={12} fill="#e8b25f" /><Tx x={0} y={(yy as number) + 12} s={36} mono c="#5c3508">{t as string}</Tx></g>)}
  </g>
);
export const S0304: React.FC = () => {
  const S = useS();
  const n = S.on('always') ? (S.f - S.at('always')) / 26 : -1;
  const cyc = n >= 0 && n < 3 ? n % 1 : 1;
  const lid = n >= 0 && n < 3 ? Math.abs(Math.cos(Math.PI * cyc)) : S.on('locked') ? 0 : 1;
  const gone = S.lin('lost', 24);
  const YC = 566;
  const bowl = (k: string, y: number, t: string, d = 0) => (
    <In at={k} d={d} x={1320} y={y} w={500} from="right"><div style={{display: 'flex', alignItems: 'center', gap: 14, color: C.text}}>
      <svg width={56} height={42} viewBox="0 0 84 62" style={{flexShrink: 0}}><path d="M4,12 H80 Q76,58 42,58 Q8,58 4,12 Z" fill="#dfe5f0" stroke="#55638f" strokeWidth={4} /><ellipse cx={42} cy={12} rx={38} ry={9} fill="#f0cf8a" stroke="#55638f" strokeWidth={4} /></svg>
      <span style={{fontFamily: MONO, fontSize: t.length > 24 ? 24 : 26, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{t}</span></div></In>
  );
  return (
    <>
      <H color={ATT}>Always generated, always final</H>
      <Svg>
        {/* the iron */}
        <g opacity={S.lin(0, 12)}>
          <rect x={130} y={452} width={400} height={56} rx={22} fill="#3a4258" stroke="#171c2a" strokeWidth={5} /><rect x={160} y={440} width={340} height={20} rx={6} fill="#59637c" />
          <g transform={`rotate(${-17 * lid} 140 440)`}><rect x={130} y={384} width={400} height={54} rx={22} fill="#4a546d" stroke="#171c2a" strokeWidth={5} /><rect x={526} y={398} width={96} height={24} rx={12} fill="#7a5532" />
            <Tx x={330} y={421} s={27} mono c="#dfe5f0">equals · hashCode</Tx></g>
          <circle cx={140} cy={440} r={19} fill="#8f9bb8" stroke="#171c2a" strokeWidth={5} />
          {S.on('locked') ? <g opacity={S.lin('locked', 10)} transform="translate(588,392)"><path d="M-22,-8 V-34 Q-22,-62 0,-62 Q22,-62 22,-34 V-8" fill="none" stroke="#c8cfdf" strokeWidth={10} /><rect x={-36} y={-12} width={72} height={58} rx={10} fill={C.gold} stroke="#6b4f10" strokeWidth={4} /><circle cx={0} cy={14} r={8} fill="#6b4f10" /></g> : null}
        </g>
        {[0, 1, 2].map(i => n >= i + 0.75 ? <Waffle key={i} x={790 + i * 320} y={lerp(420, 380, clamp01((n - i - 0.75) * 3))} o={clamp01((n - i - 0.75) * 4)} /> : null)}
      </Svg>
      <Lb at="always" d={84} x={650} y={494} s={28} c={C.slate} wt={600}>every class gets both, field by field</Lb>
      <Lb at="locked" d={10} x={1140} y={494} s={28} c={C.gold} wt={700}>final: part of the plate; not callable from WhyML</Lb>
      <CodeAt at="always" d={8} x={100} y={YC} code={HASH_J} lang="java" title="Employee.java" tag="generated; equals shortened" kind="generated" hl={S.on('ctor') ? [10] : S.on('locked') ? [1, 2] : []} hlColor={ATT} />
      {/* the constructor's lost name */}
      <Lb at="ctor" x={1330} y={YC + 2} s={30} mono c={C.teal} style={{opacity: 1 - gone, transform: `translateY(${-gone * 46}px) rotate(${gone * 5}deg)`, filter: gone > 0 ? `blur(${gone * 5}px)` : undefined}}>create_employee</Lb>
      {bowl('ctor', YC + 48, 'public Employee(…)')}
      {bowl('several', YC + 150, 'Employee(String name)')}
      {bowl('several', YC + 230, 'Employee(String name, int room)', 12)}
      <Lb at="several" d={22} x={1326} y={YC + 314} w={494} s={28} c={C.slate} wt={500}>several constructors, told apart by their signatures</Lb>
      <Illus x={1610} y={146} />
    </>
  );
};

// ================================================================ S0305 The Directory: a pistachio shell
export const S0305: React.FC = () => {
  const S = useS();
  const crack = S.ease('crack', 22, 4) * (1 - S.ease('keep', 22));
  const op = S.lin('priv', 16), kept = S.lin('keep', 12, 8);
  const Y1 = 222, Y2 = Y1 + cardH(DIR_W1) + 8, X = 100;
  const cx = 1490, cy = 430;
  const half = (s: -1 | 1) => (
    <g transform={`translate(${s * crack * 150},${crack * 12}) rotate(${s * crack * 16} ${cx} ${cy})`} opacity={1 - crack * 0.5}>
      <path d={s < 0 ? `M${cx},${cy - 170} Q${cx - 160},${cy - 110} ${cx - 160},${cy + 20} Q${cx - 150},${cy + 150} ${cx},${cy + 170} Z` : `M${cx},${cy - 170} Q${cx + 160},${cy - 110} ${cx + 160},${cy + 20} Q${cx + 150},${cy + 150} ${cx},${cy + 170} Z`}
        fill="#e2cfa4" fillOpacity={lerp(0.34, 1, op)} stroke={kept > 0.5 ? ATT : '#a98d58'} strokeWidth={kept > 0.5 ? 8 : 6} />
    </g>
  );
  return (
    <>
      <H color={ATT}>The Directory: one private field</H>
      <CodeAt at="map" x={X} y={Y1} w={1040} code={DIR_W1} title="directory.mlw" tag={SRC} kind="proved" hl={S.on('one') ? [] : [5]} hlColor={C.teal} />
      <CodeAt at="map" d={4} x={X} y={Y2} w={1040} code={DIR_W2} hl={S.on('ctor') ? [4, 5, 6] : S.on('priv') ? [] : S.on('one') ? [1, 2, 3] : [2]} hlColor={C.teal} />
      <Mark r={tok(X, Y2, DIR_W2, '[@extraction:preserve_single_field]', {titled: false})} at="keep" c={ATT} fill={0.25} />
      <Mark r={tok(X, Y2, DIR_W2, '[@java:visibility:private]', {titled: false})} at="priv" c={ATT} fill={0.25} />
      {S.on('one') ? <Svg style={{opacity: S.lin('one', 12)}}>
        <ellipse cx={cx} cy={cy} rx={104} ry={128} fill="#8fbf5a" stroke="#557a2c" strokeWidth={6} /><path d={`M${cx - 40},${cy - 80} Q${cx - 80},${cy} ${cx - 30},${cy + 90}`} fill="none" stroke="#c3e08e" strokeWidth={10} opacity={0.6} strokeLinecap="round" />
        <Tx x={cx} y={cy + 2} s={30} mono c="#1c2b0c">employees</Tx><Tx x={cx} y={cy + 38} s={25} mono c="#1c2b0c">: Map.map</Tx>
        {half(-1)}{half(1)}
        {op > 0 ? <Tx x={cx} y={cy + 14} s={42} mono c="#5c4312" o={op}>private</Tx> : null}
        <Tx x={cx} y={cy - 188} s={30} mono c={C.text} o={1 - crack}>type t = {'{ … }'}</Tx>
      </Svg> : null}
      <In at="crack" d={10} x={1180} y={628} w={640} from="fade"><div style={{textAlign: 'center', color: C.text}}>
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>type t = {'{ a : int }'} <span style={{color: W.unknown}}>→</span> type t = int</div>
        <div style={{fontFamily: FONT, fontSize: 27, color: kept > 0.5 ? ATT : C.slate, marginTop: 8, fontWeight: 600}}>{kept > 0.5 ? 'not with the attribute: the record stays' : 'a lone field normally loses its record'}</div></div></In>
      <CodeAt at="java" x={1078} y={766} w={742} code={DIR_J} lang="java" title="Directory.java" tag="generated" kind="generated" hl={S.on('ctor') ? [3, 4, 5] : [2]} hlColor={ATT} />
      <Lb at="java" d={10} x={100} y={830} w={940} s={30} c={C.slate} wt={500}>one private final map, a constructor, and {m('addEmployee', C.text)}, shown next</Lb>
      <Illus x={1610} y={146} at="one" />
    </>
  );
};

// ================================================================ S0306 More attributes: a champagne tower
const Coupe: React.FC<{x: number; y: number; t: string; fill: number; c: string; tag?: string; side?: boolean}> = ({x, y, t, fill, c, tag, side}) => (
  <g transform={`translate(${x},${y})`}>
    {fill > 0.01 ? <path d={`M${-64 * Math.sqrt(fill)},${46 - 44 * fill} Q${-50 * fill},46 0,48 Q${50 * fill},46 ${64 * Math.sqrt(fill)},${46 - 44 * fill} Z`} fill={c} opacity={0.9} /> : null}
    <path d="M-70,0 Q-60,50 0,52 Q60,50 70,0" fill="none" stroke="#dcebff" strokeWidth={5} /><line x1={0} y1={52} x2={0} y2={100} stroke="#dcebff" strokeWidth={5} /><line x1={-36} y1={100} x2={36} y2={100} stroke="#dcebff" strokeWidth={6} strokeLinecap="round" />
    {side ? <Tx x={84} y={30} s={29} c={C.slate} a="start">{t}</Tx> : <Tx x={0} y={-14} s={27} c={C.slate}>{t}</Tx>}{tag ? <Tx x={side ? 84 : 0} y={side ? 66 : 130} s={26} mono c={c} a={side ? 'start' : 'middle'}>{tag}</Tx> : null}
  </g>
);
export const S0306: React.FC = () => {
  const S = useS();
  const M = {x: 1390, y: 300}, F = {x: 1210, y: 478}, T = {x: 1580, y: 478}, fs = [1410, 1580, 1750], FY = 672;
  const p1 = S.lin('pour', 18), p2 = S.lin('pour', 22, 18), p3 = S.lin('pour', 24, 46);
  const red = S.lin('whole', 16);
  const tint = mix('#3fd6c6', '#e5645e', red);
  const word = red > 0.5 ? 'private' : 'package';
  const line = (a: {x: number; y: number}, b: {x: number; y: number}, p: number) => p > 0 && p < 1 ? <path d={`M${a.x + (b.x > a.x ? 66 : -66)},${a.y + 6} Q${b.x},${a.y + 30} ${b.x},${lerp(a.y + 40, b.y + 40, p)}`} fill="none" stroke="#3fd6c6" strokeWidth={9} strokeLinecap="round" opacity={0.85} /> : null;
  const row = (k: string, y: number, code: string, gloss: React.ReactNode) => (
    <In at={k} x={100} y={y} w={930} from="left"><div style={{boxSizing: 'border-box', padding: '14px 24px', borderRadius: 14, background: rgba(C.panel2, 0.9), border: `2px solid ${rgba(ATT, 0.5)}`, color: C.text}}>
      <div style={{fontFamily: MONO, fontSize: 29, fontWeight: 700, color: ATT, whiteSpace: 'nowrap'}}>{code}</div><div style={{fontFamily: FONT, fontSize: 27, color: C.text, marginTop: 6, lineHeight: 1.35}}>{gloss}</div></div></In>
  );
  return (
    <>
      <H color={ATT}>More attributes</H>
      {row('kind', 232, '[@java:class_kind:abstract | interface | class]', 'what sort of class comes out')}
      {row('impl', 358, '[@java:implements:Comparable, Cloneable]', 'printed as it is; only the Java compiler checks it')}
      {row('pkg', 484, '[@java:package:some.package]', <>{m('-o out')} gives {m('out/some/package/Directory.java', C.teal)}</>)}
      {row('vis', 610, '[@java:visibility:public | package | private]', 'public unless you say otherwise; the driver doesn\'t check it')}
      <In at="vis" d={14} x={100} y={736} w={930} from="left"><div style={{boxSizing: 'border-box', padding: '10px 24px', borderRadius: 14, border: `2px dashed ${rgba(ATT, 0.4)}`, fontFamily: MONO, fontSize: 27, fontWeight: 700, color: rgba(ATT, 0.75)}}>[@java:exception:…]<span style={{fontFamily: FONT, fontWeight: 500, fontStyle: 'italic', color: C.dim}}>  explained shortly</span></div></In>
      <Illus x={1610} y={146} />
      {S.on('vis') ? <Svg style={{opacity: S.lin('vis', 12)}}>
        {S.on('pour') && p1 < 1 ? <rect x={M.x - 6} y={226} width={12} height={110} rx={6} fill="#3fd6c6" /> : null}
        {line(M, F, p2)}{line(M, T, p2)}{fs.slice(0, 2).map((x, i) => <React.Fragment key={i}>{line(T, {x: x === T.x ? T.x + 1 : x, y: FY}, p3)}</React.Fragment>)}
        {S.on('own') && S.lin('own', 30) < 1 ? <path d={`M${T.x + 66},${T.y + 6} Q${fs[2] + 88},${T.y + 60} ${fs[2] + 88},${lerp(T.y + 60, FY + 110, S.lin('own', 24))}`} fill="none" stroke="#3fd6c6" strokeWidth={9} strokeLinecap="round" opacity={0.85} /> : null}
        <Coupe {...M} side t="module" fill={S.on('pour') ? p1 : 0} c={tint} tag={p1 > 0.9 ? word : undefined} />
        <Coupe {...F} t="functions" fill={p2} c={tint} tag={p2 > 0.9 ? word : undefined} /><Coupe {...T} t="types" fill={p2} c={tint} tag={p2 > 0.9 ? word : undefined} />
        {fs.map((x, i) => <Coupe key={x} x={x} y={FY} t="field" fill={i === 2 ? S.lin('own', 8) : p3} c={i === 2 ? C.violet : tint} tag={i === 2 ? (S.on('own', 6) ? 'private' : undefined) : p3 > 0.9 ? word : undefined} />)}
      </Svg> : null}
      <Lb at="own" d={8} x={1240} y={822} w={580} center s={27} c={C.violet} wt={700}>this field sets its own</Lb>
      <CodeAt at="whole" d={10} x={100} y={868} w={930} size={32} lang="java" code={'private class Directory { … }'} kind="generated" />
      <In at="reject" x={1070} y={876} w={750} from="pop"><div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontSize: 31, fontWeight: 700, color: W.invalid, whiteSpace: 'nowrap'}}><YN ok={false} s={50} /><span style={{color: W.invalid}}>{m('javac', W.invalid)}: a top-level class can't be private</span></div></In>
    </>
  );
};
