// Chapters 5 and 6: four ways of thinking; choosing a language.
import React from 'react';
import {Easing} from 'remotion';
import {Trail} from '@remotion/motion-blur';
import {glow} from '@remotion/effects/glow';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Box, Foot} from '../lib';
import {P, Fx, lerp} from '../motifs';

// ---------------------------------------------------------------- S0501 Families of languages
type Fam = 'imp' | 'fun' | 'oop' | 'log' | 'conc';
type LN = {n: string; y: number; x: number; f: Fam; star?: boolean; para?: boolean};
const LANGS: LN[] = [
  {n: 'Fortran', y: 1957, x: 380, f: 'imp', para: true}, {n: 'Algol 60', y: 1960, x: 260, f: 'imp'}, {n: 'CPL', y: 1963, x: 440, f: 'imp', star: true},
  {n: 'BCPL', y: 1967, x: 440, f: 'imp'}, {n: 'Algol 68', y: 1968, x: 280, f: 'imp'}, {n: 'Pascal', y: 1970, x: 230, f: 'imp'},
  {n: 'C', y: 1972, x: 440, f: 'imp'}, {n: 'Modula 2', y: 1980, x: 230, f: 'imp'}, {n: 'Oberon', y: 1987, x: 300, f: 'imp'},
  {n: 'Simula', y: 1967, x: 600, f: 'oop', para: true}, {n: 'Smalltalk', y: 1980, x: 620, f: 'oop'}, {n: 'C++', y: 1984, x: 450, f: 'oop'}, {n: 'C++ standard', y: 1995, x: 450, f: 'oop'},
  {n: 'Concurrent Pascal', y: 1974, x: 800, f: 'conc'}, {n: 'CSP', y: 1978, x: 980, f: 'conc', star: true}, {n: 'Ada', y: 1983, x: 860, f: 'conc'}, {n: 'Ada 95', y: 1995, x: 860, f: 'conc'},
  {n: 'Prolog', y: 1972, x: 1000, f: 'log', para: true},
  {n: 'Lisp', y: 1958, x: 1380, f: 'fun', para: true}, {n: 'ISWIM', y: 1966, x: 1120, f: 'fun', star: true}, {n: 'ML', y: 1974, x: 1120, f: 'fun'},
  {n: 'Standard ML', y: 1986, x: 1120, f: 'fun'}, {n: 'SASL', y: 1976, x: 1260, f: 'fun'}, {n: 'Miranda', y: 1985, x: 1280, f: 'fun'},
  {n: 'Haskell', y: 1990, x: 1330, f: 'fun'}, {n: 'Scheme', y: 1975, x: 1430, f: 'fun'}, {n: 'MacLisp', y: 1970, x: 1560, f: 'fun'},
  {n: 'InterLisp', y: 1970, x: 1720, f: 'fun'}, {n: 'Common Lisp', y: 1984, x: 1620, f: 'fun'}, {n: 'CLOS', y: 1988, x: 1620, f: 'fun'},
];
const LINKS: [string, string, boolean?][] = [
  ['Fortran', 'Algol 60'], ['Fortran', 'Lisp'], ['Algol 60', 'CPL'], ['CPL', 'BCPL'], ['BCPL', 'C'], ['Algol 60', 'Algol 68'], ['Algol 60', 'Pascal'],
  ['Pascal', 'Modula 2'], ['Modula 2', 'Oberon'], ['Algol 60', 'Simula'], ['Simula', 'Smalltalk'], ['Simula', 'C++'], ['C', 'C++'], ['C++', 'C++ standard'],
  ['Pascal', 'Concurrent Pascal'], ['Concurrent Pascal', 'Ada'], ['CSP', 'Ada'], ['Ada', 'Ada 95'],
  ['Lisp', 'ISWIM'], ['ISWIM', 'ML'], ['ML', 'Standard ML'], ['Miranda', 'Haskell'], ['SASL', 'Miranda'],
  ['Lisp', 'MacLisp'], ['Lisp', 'InterLisp'], ['Lisp', 'Scheme'], ['MacLisp', 'Common Lisp'], ['InterLisp', 'Common Lisp'], ['Scheme', 'Common Lisp'], ['Common Lisp', 'CLOS'],
  ['Algol 68', 'C', true], ['Lisp', 'Smalltalk', true],
];
const FC: Record<Fam, string> = {imp: P.imp, fun: P.fun, oop: P.oop, log: P.log, conc: P.conc};
const yr = (y: number) => 250 + (y - 1955) * 16;
const NodeL: React.FC<{l: LN; col: string; o: number; s?: number}> = ({l, col, o, s = 22}) => (
  <div style={{position: 'absolute', left: l.x - 90, top: yr(l.y) - 16, width: 180, textAlign: 'center', opacity: o, fontFamily: FONT, fontWeight: l.para ? 800 : 650, fontSize: l.para ? s + 4 : s, color: col}}>
    <span style={{background: C.bg, padding: '1px 8px', borderRadius: 8, border: `1.5px solid ${rgba(col, 0.55)}`}}>{l.n}{l.star ? '*' : ''}</span>
  </div>
);
export const S0501: React.FC = () => {
  const S = useS();
  const year = interpolate(S.f, [S.at('grow'), S.at('grow') + 9 * S.fps], [1955, 1996], CL);
  const fam = S.lin('fam', 20);
  const gl = S.ease('glow', 16) * (1 - fam);
  const find = (n: string) => LANGS.find(l => l.n === n)!;
  const colOf = (l: LN) => fam > 0 ? FC[l.f] : C.text;
  return (
    <>
      <In at="cost" x={100} y={130} w={1720} out="grow">
        <T s={56} w={800}>New languages are not introduced lightly</T>
        <div style={{display: 'flex', gap: 18, marginTop: 30}}>
          {['design', 'implement', 'teach', 'support'].map((t, i) => <In key={i} at="cost" d={40 + i * 20} x={0} y={0} style={{position: 'relative'}}><span style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.gold, border: `2px solid ${C.gold}`, borderRadius: 999, padding: '6px 22px'}}>{t}</span></In>)}
        </div>
      </In>
      {S.on('grow') ? (
        <>
          <div style={{position: 'absolute', left: 90, top: 140, fontFamily: MONO, fontSize: 48, fontWeight: 700, color: C.gold}}>{Math.min(1995, Math.floor(year))}</div>
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
            {[1955, 1965, 1975, 1985, 1995].map(y => <g key={y}><line x1={170} y1={yr(y)} x2={1800} y2={yr(y)} stroke={rgba(C.line, 0.5)} strokeWidth={1.5} /><text x={110} y={yr(y) + 8} fill={C.dim} fontFamily={MONO} fontSize={22}>{y}</text></g>)}
            {LINKS.map(([a, b, dot], i) => {
              const A = find(a), B = find(b);
              const p = interpolate(year, [B.y - 0.6, B.y + 0.4], [0, 1], CL) * (dot ? interpolate(year, [1990, 1995], [0, 1], CL) : 1);
              if (p <= 0) return null;
              const x1 = A.x, y1 = yr(A.y) + 14, x2 = B.x, y2 = yr(B.y) - 14;
              const col = fam > 0 ? rgba(FC[B.f], 0.6) : rgba(C.slate, 0.55);
              return <path key={i} d={`M${x1},${y1} C${x1},${(y1 + y2) / 2} ${lerp(x1, x2, p)},${(y1 + y2) / 2} ${lerp(x1, x2, p)},${lerp(y1, y2, p)}`} fill="none" stroke={col} strokeWidth={dot ? 2.5 : 3} strokeDasharray={dot ? '4 8' : undefined} />;
            })}
          </svg>
          {LANGS.map((l, i) => (year >= l.y ? <NodeL key={i} l={l} col={colOf(l)} o={interpolate(year, [l.y, l.y + 0.8], [0, 1], CL) * (1 - (gl > 0 && !l.para ? 0.55 * gl : 0))} /> : null))}
          {gl > 0 ? (
            <Fx x={0} y={0} w={1920} h={1080} effects={[glow({radius: 26, intensity: 1.6 * gl, color: C.gold})]}>
              {LANGS.filter(l => l.para).map((l, i) => <NodeL key={i} l={l} col={C.gold} o={gl} />)}
            </Fx>
          ) : null}
          <In at="glow" d={20} x={1320} y={120} w={520} out="fam"><T s={30} w={700} c={C.gold}>new paradigms: Fortran, Lisp, Simula, Prolog</T></In>
          <In at="grow" d={30} x={1340} y={920} w={480}><T s={20} w={600} c={C.dim}>* never fully implemented · dates approximate · selected links</T></In>
          {fam > 0 ? (
            <div style={{position: 'absolute', left: 280, top: 950, display: 'flex', gap: 26, opacity: fam}}>
              {([['imperative', P.imp], ['functional', P.fun], ['object-oriented', P.oop], ['logic', P.log], ['concurrent', P.conc]] as [string, string][]).map(([t, c]) => (
                <span key={t} style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: c}}>● {t}</span>
              ))}
            </div>
          ) : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0502 Imperative
export const S0502: React.FC = () => {
  const S = useS();
  const peel = S.ease('peel', 36, 6);
  const fly = S.ease('peel', 30, 36);
  return (
    <>
      <H color={P.imp} sub="a computation is a sequence of actions">Imperative languages</H>
      <In at="fortran" x={140} y={300} w={680} h={360}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', position: 'relative', borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(P.imp, 0.6)}`, borderTop: `8px solid ${P.imp}`, padding: '24px 30px', perspective: 900}}>
          <T s={56} w={800} c={P.imp}>Fortran <span style={{color: C.dim, fontSize: 34}}>· 1957</span></T>
          <T s={32} w={600} style={{marginTop: 18}}>familiar notation</T>
          <T s={32} w={600}>efficiency</T>
          <div style={{position: 'absolute', right: 26, top: 150, width: 280, height: 110, borderRadius: 14, border: `2px dashed ${rgba(C.green, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
            <T s={28} w={800} c={C.green}>largely machine independent</T>
          </div>
          {/* the sticker peels from its top-left corner, then flies off */}
          <div style={{position: 'absolute', right: 26, top: 150, width: 280, height: 110, transformOrigin: '0% 0%', transform: `translate(${fly * 260}px, ${-fly * 240}px) rotate3d(1, 1, 0, ${peel * 150}deg)`, opacity: 1 - fly,
            borderRadius: 14, background: 'linear-gradient(135deg, #3a64c8, #24408a)', border: '3px solid #a8c0ff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 ${10 + peel * 30}px ${20 + peel * 30}px rgba(0,0,0,0.5)`, backfaceVisibility: 'visible'}}>
            <span style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: '#fff', letterSpacing: 2}}>IBM 704</span>
          </div>
        </div>
      </In>
      <In at="fortran" d={60} x={140} y={690} w={680}>
        <T s={26} w={600} c={C.dim} lh={1.35}>in the 1950s, translated programs were widely expected to be longer and slower than hand-written machine code</T>
      </In>
      {[
        {k: 'algol', n: 'Algol 60', y: '1960', t: 'a common language, also for publishing algorithms; dominated the 1960s', bars: true},
        {k: 'pascal', n: 'Pascal', y: '1970', t: 'designed as a teaching language, close to Algol 60'},
        {k: 'c', n: 'C', y: '1972', t: 'for the software around Unix: rich operators, terse syntax, efficient access to the machine'},
      ].map((c, i) => (
        <In key={c.k} at={c.k} x={920} y={270 + i * 230} w={880} h={205} from="right">
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(P.imp, 0.5)}`, borderLeft: `8px solid ${P.imp}`, padding: '16px 24px', position: 'relative'}}>
            <T s={38} w={800} c={P.imp}>{c.n} <span style={{color: C.dim, fontSize: 26}}>· {c.y}</span></T>
            <T s={27} w={550} style={{marginTop: 6, width: c.bars ? 520 : undefined}}>{c.t}</T>
            {c.bars ? (
              <div style={{position: 'absolute', right: 24, top: 30, width: 260}}>
                {[['admired', 1], ['adopted', 0.45]].map(([t, w], j) => (
                  <div key={j} style={{marginBottom: 12}}>
                    <T s={20} w={700} c={C.dim}>{t}</T>
                    <div style={{height: 18, borderRadius: 9, background: rgba(P.imp, 0.75), width: `${(w as number) * 100 * S.ease('algol', 30, 40 + j * 20)}%`}} />
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0503 Functional
export const S0503: React.FC = () => {
  const S = useS();
  const b = S.ease('boxes', 30);
  // word positions: in the written list, and in the box diagram
  const words = [
    {t: 'shakespeare', x0: 200, x1: 210}, {t: 'wrote', x0: 445, x1: 470}, {t: 'the', x0: 600, x1: 700}, {t: 'tempest', x0: 680, x1: 820},
  ];
  const ty = lerp(330, 380, b);
  return (
    <>
      <H color={P.fun} sub="Lisp, 1958: from LISt Processor">Functional languages</H>
      {S.on('list') ? (
        <>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - b, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: P.fun}}>
            <span style={{position: 'absolute', left: 175, top: 326}}>(</span>
            <span style={{position: 'absolute', left: 575, top: 326}}>(</span>
            <span style={{position: 'absolute', left: 860, top: 326}}>))</span>
          </div>
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
            <rect x={lerp(180, 170, b)} y={lerp(330, 340, b)} width={lerp(720, 860, b)} height={lerp(50, 110, b)} rx={14} fill="none" stroke={P.fun} strokeWidth={4} opacity={b} />
            {b > 0 ? <><line x1={430} y1={340} x2={430} y2={340 + 110 * b} stroke={P.fun} strokeWidth={3} /><line x1={600} y1={340} x2={600} y2={340 + 110 * b} stroke={P.fun} strokeWidth={3} /></> : null}
            <rect x={lerp(580, 660, b)} y={lerp(330, 355, b)} width={lerp(300, 330, b)} height={lerp(50, 80, b)} rx={12} fill={rgba(P.fun, 0.1 * b)} stroke={P.fun} strokeWidth={3} opacity={b} />
            {b > 0 ? <line x1={760} y1={360} x2={760} y2={360 + 70 * b} stroke={P.fun} strokeWidth={2} /> : null}
          </svg>
          {words.map((w, i) => (
            <div key={i} style={{position: 'absolute', left: lerp(w.x0, w.x1, b), top: ty - 22, fontFamily: MONO, fontSize: lerp(40, 32, b), fontWeight: 700, color: C.text}}>{w.t}</div>
          ))}
          <In at="boxes" d={20} x={170} y={470} w={760}><T s={28} w={600} c={C.dim}>three elements; the third is itself a list</T></In>
        </>
      ) : null}
      <Box at="flpl" x={140} y={590} w={820} c={P.fun} s={30} k="why Lisp">its list operations came from a Fortran extension, which had no recursion and no conditionals inside expressions</Box>
      <In at="iswim" x={0} y={0} w={1920} h={1080} from="fade">
        <Svg><line x1={1120} y1={270} x2={1120} y2={270 + 640 * S.ease('iswim', 4 * S.fps)} stroke={P.fun} strokeWidth={6} strokeLinecap="round" /></Svg>
      </In>
      {[
        {k: 'iswim', n: 'ISWIM', y: '1966', t: 'a design, never implemented: free of parentheses and lists'},
        {k: 'ml', n: 'ML', y: '1970s', t: '“not meant to be the functional language”'},
        {k: 'scheme', n: 'Scheme', y: '1975', t: 'a spare, clean Lisp for teaching and research'},
        {k: 'common', n: 'Common Lisp', y: '1984', t: 'gathered the dialects; CLOS added objects'},
      ].map((c, i) => (
        <In key={c.k} at={c.k} x={1110} y={290 + i * 160} w={720} from="left">
          <div style={{display: 'flex', alignItems: 'center'}}>
            <div style={{width: 50, height: 5, background: P.fun}} />
            <div style={{flex: 1, borderRadius: 16, border: `2px solid ${rgba(P.fun, 0.6)}`, background: rgba(P.fun, 0.08), padding: '12px 20px'}}>
              <T s={32} w={800} c={P.fun}>{c.n} <span style={{color: C.dim, fontSize: 24}}>· {c.y}</span></T>
              <T s={25} w={550}>{c.t}</T>
            </div>
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0504 Object-oriented
const Vehicle: React.FC<{truck?: boolean; c: string; s?: number}> = ({truck, c, s = 1}) => (
  <svg width={(truck ? 150 : 104) * s} height={60 * s} viewBox={`0 0 ${truck ? 150 : 104} 60`}>
    {truck ? (
      <><rect x={2} y={6} width={100} height={38} rx={5} fill={rgba(c, 0.85)} /><rect x={104} y={18} width={42} height={26} rx={6} fill={c} /><rect x={118} y={22} width={20} height={10} rx={2} fill={C.bg} /></>
    ) : (
      <><rect x={2} y={22} width={100} height={22} rx={9} fill={c} /><path d="M22,22 L34,6 L70,6 L84,22 Z" fill={rgba(c, 0.8)} /></>
    )}
    <circle cx={22} cy={48} r={9} fill={C.text} /><circle cx={truck ? 124 : 82} cy={48} r={9} fill={C.text} />{truck ? <circle cx={44} cy={48} r={9} fill={C.text} /> : null}
  </svg>
);
const FLEET = [{t: false, x: 0, v: 7}, {t: true, x: 300, v: 5}, {t: false, x: 640, v: 6.5}, {t: true, x: 980, v: 4.6}, {t: false, x: 1250, v: 7.4}, {t: true, x: 1520, v: 5.2}];
const Road: React.FC = () => {
  const S = useS();
  const t0 = S.at('road');
  const tf = S.on('freeze') ? S.at('freeze') : S.f;
  const lift = S.ease('tree', 34);
  return (
    <>
      {FLEET.map((v, i) => {
        const run = Math.max(0, Math.min(S.f, tf) - t0);
        const x = 120 + ((v.x + run * v.v) % 1680);
        const k = FLEET.filter((u, j) => u.t === v.t && j < i).length;
        const tx = v.t ? 1180 + k * 155 : 520 + k * 112, ty = 790;
        return (
          <div key={i} style={{position: 'absolute', left: lerp(x, tx, lift), top: lerp(v.t ? 310 : 318, ty, lift) - Math.sin(lift * Math.PI) * 120}}>
            <Vehicle truck={v.t} c={v.t ? C.amber : C.blue} s={lerp(1, 0.9, lift)} />
          </div>
        );
      })}
    </>
  );
};
export const S0504: React.FC = () => {
  const S = useS();
  const tree = S.ease('tree', 24);
  return (
    <>
      <H color={P.oop} sub="Simula, 1960s: built for simulation">Object-oriented languages</H>
      <In at="road" x={0} y={0} w={1920} h={1080} from="fade" out="cpp">
        <div style={{position: 'absolute', left: 100, top: 290, width: 1720, height: 110, background: '#232a40', borderRadius: 12}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 53, height: 4, backgroundImage: `linear-gradient(90deg, ${rgba(C.text, 0.5)} 50%, transparent 50%)`, backgroundSize: '60px 4px'}} />
        </div>
        <Trail layers={4} lagInFrames={2} trailOpacity={0.45}><Road /></Trail>
        <svg style={{position: 'absolute', left: 0, top: 0, opacity: tree}} width={1920} height={1080}>
          <line x1={960} y1={620} x2={620} y2={720} stroke={P.oop} strokeWidth={4} />
          <line x1={960} y1={620} x2={1330} y2={720} stroke={P.oop} strokeWidth={4} />
        </svg>
        <In at="freeze" x={810} y={540} w={300} h={80} from="pop"><div style={{width: '100%', height: '100%', borderRadius: 16, border: `3px solid ${P.oop}`, background: rgba(P.oop, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={34} w={800}>vehicles</T></div></In>
        <In at="tree" x={400} y={720} w={470} h={150} from="pop"><div style={{width: '100%', height: '100%', borderRadius: 16, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.08)}}><T s={28} w={800} c={C.blue} style={{margin: '8px 16px'}}>cars</T></div></In>
        <In at="tree" d={6} x={1110} y={720} w={540} h={150} from="pop"><div style={{width: '100%', height: '100%', borderRadius: 16, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.08)}}><T s={28} w={800} c={C.amber} style={{margin: '8px 16px'}}>trucks</T></div></In>
        <In at="tree" d={40} x={100} y={930} w={1720}><T s={32} w={700} c={P.oop} center>objects, grouped into classes and subclasses</T></In>
      </In>
      <In at="cpp" d={10} x={180} y={330} w={720} h={480}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 22, border: `2px solid ${rgba(P.oop, 0.6)}`, borderTop: `8px solid ${P.oop}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, padding: '22px 28px', position: 'relative'}}>
          <T s={54} w={800} c={P.oop}>C++</T>
          <div style={{position: 'relative', height: 120, marginTop: 20}}>
            {(() => { const m = S.ease('cpp', 30, 30); return (<>
              <span style={{position: 'absolute', left: lerp(40, 150, m), top: 20, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: P.imp, border: `3px solid ${P.imp}`, borderRadius: 12, padding: '6px 22px'}}>C</span>
              <span style={{position: 'absolute', left: lerp(380, 250, m), top: 20, fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.violet, border: `3px solid ${C.violet}`, borderRadius: 12, padding: '8px 18px'}}>objects</span>
            </>); })()}
          </div>
          <T s={30} w={600} style={{marginTop: 20}}>brought objects to C, and kept C's efficiency</T>
        </div>
      </In>
      <In at="st" x={1020} y={330} w={720} h={480}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 22, border: `2px solid ${rgba(P.oop, 0.6)}`, borderTop: `8px solid ${P.oop}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, padding: '22px 28px'}}>
          <T s={54} w={800} c={P.oop}>Smalltalk</T>
          <div style={{marginTop: 20, width: 340, height: 140, borderRadius: 10, border: `3px solid ${C.slate}`, overflow: 'hidden'}}>
            <div style={{height: 28, background: rgba(C.slate, 0.4), display: 'flex', gap: 8, alignItems: 'center', paddingLeft: 10}}>{[0, 1, 2].map(i => <div key={i} style={{width: 12, height: 12, borderRadius: 6, background: C.bg}} />)}</div>
          </div>
          <T s={30} w={600} style={{marginTop: 18}}>an interactive system with a graphical interface</T>
          <span style={{display: 'inline-block', marginTop: 12, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: P.fun, border: `2px solid ${P.fun}`, borderRadius: 999, padding: '4px 14px'}}>influenced by Lisp</span>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0505 Logic
export const S0505: React.FC = () => {
  const S = useS();
  const F = [{t: 'Every psychiatrist is a person.', y: 300}, {t: 'Every person he analyzes is sick.', y: 450}, {t: 'Jacques is a psychiatrist in Marseille.', y: 600}];
  const Q = [{t: 'Is Jacques a person?', y: 300}, {t: 'Where is Jacques?', y: 450}, {t: 'Is Jacques sick?', y: 600}];
  const i1 = S.ease('infer', 30), i2 = S.ease('where', 24);
  return (
    <>
      <H color={P.log} sub="Prolog, 1972, Marseille · from “programmation en logique”">Logic: facts, rules and questions</H>
      {F.map((f, i) => (
        <In key={i} at="facts" d={i * 40} x={140} y={f.y} w={720} h={110} from="left">
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${rgba(P.log, 0.6)}`, background: rgba(P.log, 0.08), display: 'flex', alignItems: 'center', padding: '0 24px'}}><T s={32} w={600}>{f.t}</T></div>
        </In>
      ))}
      {Q.map((q, i) => (
        <In key={i} at="qs" d={i * 30} x={1100} y={q.y} w={560} h={110} from="right">
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${rgba(C.slate, 0.6)}`, background: C.panel, display: 'flex', alignItems: 'center', padding: '0 24px'}}><T s={32} w={700}>{q.t}</T></div>
        </In>
      ))}
      <Svg>
        {i1 > 0 ? <path d={`M860,655 C${lerp(860, 980, i1)},655 ${lerp(860, 980, i1)},355 ${lerp(860, 860, i1)},${lerp(655, 355, i1)}`} fill="none" stroke={C.green} strokeWidth={5} /> : null}
        {i1 > 0.98 ? <path d={`M860,355 L${lerp(860, 1100, S.ease('infer', 16, 30))},355`} stroke={C.green} strokeWidth={5} /> : null}
        {i2 > 0 ? <path d={`M860,640 C980,640 980,505 ${lerp(860, 1100, i2)},505`} fill="none" stroke={C.teal} strokeWidth={5} /> : null}
      </Svg>
      <In at="infer" d={48} x={1680} y={325} w={180}><span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.bg, background: C.green, borderRadius: 12, padding: '6px 18px'}}>yes</span></In>
      <In at="where" d={26} x={1680} y={475} w={220}><span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.bg, background: C.teal, borderRadius: 12, padding: '6px 14px'}}>Marseille</span></In>
      <Foot at="later" y={850} s={32} c={P.log}>Later: databases, expert systems. Programs with the brevity of logic.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0601 An afternoon, then years
const SENT = ['deu', 'to', 'a', 'programing', 'error'];
const SORTED = ['a', 'deu', 'error', 'programing', 'to'];
const BAD = ['deu', 'programing'];
export const S0601: React.FC = () => {
  const S = useS();
  const bx = [140, 580, 1020, 1460], by = 300;
  const steps = ['list the words', 'sort the list', 'remove duplicates', 'not in the dictionary?'];
  const stage = S.on('sieve') ? 3 : S.on('dedup') ? 2 : S.on('sort') ? 1 : 0;
  const move = S.on('sieve') ? S.ease('sieve', 24) : S.on('dedup') ? S.ease('dedup', 24) : S.on('sort') ? S.ease('sort', 30) : 1;
  const fall = S.ease('sieve', 30, 30);
  const yearsP = S.ease('years', 30);
  return (
    <>
      <H color={C.blue}>Choosing a language</H>
      <In at="choice" x={1180} y={130} w={640}><T s={28} w={600} c={C.dim} lh={1.3}>the job, and what is available, supported and taught</T></In>
      {steps.map((t, i) => (
        <In key={i} at="pipe" d={i * 8} x={bx[i]} y={by} w={340} h={110}>
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${S.on(['split', 'sort', 'dedup', 'sieve'][i]) ? C.blue : rgba(C.slate, 0.6)}`, background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}><T s={30} w={700}>{t}</T></div>
        </In>
      ))}
      <Svg>{S.on('pipe') ? [0, 1, 2].map(i => <polygon key={i} points={`${bx[i] + 350},${by + 45} ${bx[i] + 425},${by + 55} ${bx[i] + 350},${by + 65}`} fill={C.slate} />) : null}</Svg>
      <In at="pipe" d={30} x={140} y={240} w={800}><T s={26} w={600} c={C.dim}>input: <span style={{fontFamily: MONO, color: C.text}}>deu to a programing error</span></T></In>
      {S.on('split') ? SENT.map((w, i) => {
        const si = SORTED.indexOf(w);
        const col0 = bx[0] + 170, ycol = (k: number) => 470 + k * 64;
        let x = col0, y = ycol(i);
        if (stage >= 1) { x = lerp(stage === 1 ? col0 : bx[stage - 1] + 170, bx[stage] + 170, move); y = stage === 1 ? lerp(ycol(i), ycol(si), move) : ycol(si); }
        const bad = BAD.includes(w);
        const drop = stage === 3 && !bad ? fall : 0;
        const red = stage === 3 && bad && fall > 0.5;
        return (
          <div key={w} style={{position: 'absolute', left: x - 110, top: y + drop * 260, width: 220, textAlign: 'center', opacity: (S.sp('split', i * 4)) * (1 - drop)}}>
            <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: red ? C.red : C.text, background: red ? rgba(C.red, 0.15) : C.panel2, border: `2px solid ${red ? C.red : rgba(C.slate, 0.5)}`, borderRadius: 10, padding: '4px 14px'}}>{w}</span>
          </div>
        );
      }) : null}
      <In at="dedup" d={20} x={bx[2]} y={810} w={340}><T s={24} w={700} c={C.green} center>✓ no duplicates here</T></In>
      {S.on('sieve') ? <div style={{position: 'absolute', left: bx[3] + 20, top: 440, width: 300, height: 340, borderLeft: `3px dashed ${rgba(C.slate, 0.5)}`, borderRight: `3px dashed ${rgba(C.slate, 0.5)}`}} /> : null}
      <In at="sieve" d={60} x={bx[3]} y={810} w={360}><T s={26} w={800} c={C.red} center>reported: deu, programing</T></In>
      {S.on('pascal') ? (
        <div style={{position: 'absolute', left: lerp(1900, bx[3] + 120, S.ease('pascal', 30)), top: 870, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.amber, background: rgba(C.amber, 0.15), border: `2px solid ${C.amber}`, borderRadius: 10, padding: '4px 14px'}}>Pascal</div>
      ) : null}
      <In at="pascal" d={34} x={880} y={875} w={560}><T s={26} w={700} c={C.amber}>a name, not a misspelling →</T></In>
      {S.on('years') ? (
        <div style={{position: 'absolute', left: 140, top: 640, display: 'flex', alignItems: 'center', gap: 26}}>
          <div style={{width: lerp(240, 120, yearsP), height: lerp(170, 60, yearsP), borderRadius: 10, background: yearsP < 0.98 ? '#e9e1c8' : rgba(C.amber, 0.3), border: `3px solid ${yearsP < 0.98 ? '#bfae7a' : C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <span style={{fontFamily: yearsP < 0.98 ? 'Georgia, serif' : MONO, fontSize: lerp(30, 20, yearsP), fontWeight: 700, color: yearsP < 0.98 ? '#5a4a20' : C.text}}>{yearsP < 0.98 ? 'dictionary' : 'memory'}</span>
          </div>
          <T s={28} w={700} c={C.amber} style={{opacity: S.ease('years', 20, 30)}}>years later: a careful C version</T>
        </div>
      ) : null}
    </>
  );
};
