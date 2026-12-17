// Chapters 0 and 1: cold open, what a language is for.
import React from 'react';
import {Easing} from 'remotion';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Box, Foot} from '../lib';
import {Balance, P, lerp} from '../motifs';

export const BITS = ['00000010101111001010', '00000010111111001000', '00000011001110101000'];

/** The three 1946 words as amber punched tape; n = characters shown so far (all rows, in order). */
export const PunchTape: React.FC<{x: number; y: number; n?: number; cw?: number; s?: number}> = ({x, y, n = 60, cw = 44, s = 34}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    {BITS.map((row, r) => (
      <div key={r} style={{position: 'relative', height: cw * 1.7, width: 20 * cw + 40, marginBottom: 16, borderRadius: 8, background: rgba(C.amber, 0.12), border: `2px solid ${rgba(C.amber, 0.45)}`}}>
        <div style={{position: 'absolute', left: 20, top: cw * 0.85 - 3, width: 20 * cw, height: 6, backgroundImage: `radial-gradient(${rgba(C.amber, 0.5)} 2px, transparent 2.5px)`, backgroundSize: `${cw}px 6px`}} />
        {row.split('').map((ch, i) => {
          const k = r * 20 + i;
          if (k >= n) return null;
          return (
            <React.Fragment key={i}>
              {ch === '1' ? <div style={{position: 'absolute', left: 20 + i * cw + cw / 2 - 9, top: 8, width: 18, height: 18, borderRadius: 9, background: C.bg, border: `2px solid ${rgba(C.amber, 0.8)}`}} /> : null}
              <div style={{position: 'absolute', left: 20 + i * cw, top: cw * 0.7, width: cw, textAlign: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: ch === '1' ? C.amber : rgba(C.amber, 0.55)}}>{ch}</div>
            </React.Fragment>
          );
        })}
      </div>
    ))}
  </div>
);

// ---------------------------------------------------------------- S0001 Two ways to say it
export const S0001: React.FC = () => {
  const S = useS();
  // posterized: characters arrive at a teleprinter's pace, ten a second
  const n = Math.floor(interpolate(S.f, [S.at('bits'), S.at('bits') + 6 * S.fps], [0, 60], CL));
  const top = interpolate(S.ease('formula', 26), [0, 1], [300, 170]);
  const sc = interpolate(S.ease('formula', 26), [0, 1], [1, 0.72]);
  const link = S.ease('fortran', 22, 14);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '960px 0', transform: `translateY(${top - 300}px) scale(${sc})`}}>
        <PunchTape x={500} y={300} n={n} />
        <In at="means" x={500} y={630} w={920}><T s={32} w={600} c={C.dim} center>adds the numbers in two locations, and stores the sum in a third</T></In>
      </div>
      <In at="formula" d={8} x={360} y={520} w={1200}>
        <div style={{position: 'relative', height: 160, fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 120, color: C.blue}}>
          <span style={{position: 'absolute', left: 170, top: 0}}>b<sup style={{fontSize: 70}}>2</sup></span>
          <span style={{position: 'absolute', left: 470, top: 0, fontStyle: 'normal'}}>−</span>
          <span style={{position: 'absolute', left: 660, top: 0}}>4ac</span>
        </div>
      </In>
      <In at="fortran" x={360} y={770} w={1200}>
        <div style={{position: 'relative', height: 90, fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.text}}>
          <span style={{position: 'absolute', left: 150, top: 0}}>B**2</span>
          <span style={{position: 'absolute', left: 480, top: 0}}>-</span>
          <span style={{position: 'absolute', left: 590, top: 0}}>4.0*A*C</span>
        </div>
      </In>
      <Svg>
        {[[620, 690, 590, 770], [1140, 690, 1080, 770], [870, 690, 860, 770]].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={lerp(x1, x2, link)} y2={lerp(y1, y2, link)} stroke={rgba(C.blue, 0.7)} strokeWidth={3} strokeDasharray="8 8" opacity={link > 0 ? 1 : 0} />
        ))}
      </Svg>
      <In at="fortran" d={30} x={360} y={880} w={1200}>
        <T s={36} w={700} c={C.dim} center>
          <span style={{color: C.text}}>FOR</span>mula <span style={{color: C.text}}>TRAN</span>slation · 1957
        </T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0002 What a language is
export const S0002: React.FC = () => {
  const S = useS();
  const draw = S.ease('beam', 24);
  const lw = S.sp('people'), rw = S.sp('mach');
  const tip = S.on('tip') ? S.sp('tip', 0, {damping: 5, stiffness: 60, mass: 0.9}) : 0;
  return (
    <>
      <H color={C.blue} sub="for specifying, organizing and reasoning about computations">A programming language is a notation</H>
      <In at="range" x={260} y={330} w={1400} out="beam">
        <div style={{position: 'relative', height: 120}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 50, height: 14, borderRadius: 7, background: `linear-gradient(90deg, ${rgba(C.blue, 0.3)}, ${C.blue})`}} />
          <T s={30} w={700} style={{position: 'absolute', left: 0, top: 0}}>prototype, used once</T>
          <T s={30} w={700} style={{position: 'absolute', right: 0, top: 0}}>tool, shared and supported</T>
          <T s={28} w={500} c={C.dim} style={{position: 'absolute', left: 0, top: 78}}>notes</T>
          <T s={28} w={500} c={C.dim} style={{position: 'absolute', right: 0, top: 78}}>sonnets</T>
        </div>
      </In>
      <Svg>
        <Balance x={960} y={420} w={760} p={draw} tilt={9 * tip} lw={lw} rw={rw}
          left={S.on('people') ? <>convenient<br />for people</> : null} right={S.on('mach') ? <>efficient for<br />the machine</> : null} />
      </Svg>
      <Foot at="tip" d={10} y={900} c={C.green} s={40}>Convenience comes first. Without it, efficiency is irrelevant.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Seven answers
const SEVEN = [
  'a tool for instructing machines', 'a means of communication between programmers', 'a vehicle for expressing high-level designs',
  'a notation for algorithms', 'a way of expressing relationships between concepts', 'a tool for experimentation', 'a means of controlling computerized devices',
];
export const S0101: React.FC = () => {
  const S = useS();
  const cx = 960, cy = 590, rx = 610, ry = 300;
  const all = S.ease('all', 20);
  const nt = S.sp('neat');
  const fall = interpolate(S.f, [S.at('neat', 24), S.at('neat', 54)], [0, 1], {...CL, easing: Easing.in(Easing.quad)});
  return (
    <>
      <Svg>
        {SEVEN.map((_, i) => {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / 7;
          const ex = cx + Math.cos(a) * rx * 0.78, ey = cy + Math.sin(a) * ry * 0.78;
          const p = S.ease(`s${i + 1}`, 14);
          return <line key={i} x1={cx} y1={cy} x2={lerp(cx, ex, p)} y2={lerp(cy, ey, p)} stroke={all > 0 ? rgba(C.green, 0.4 + 0.5 * all) : rgba(C.blue, 0.6)} strokeWidth={4} />;
        })}
        {all > 0 ? <ellipse cx={cx} cy={cy} rx={rx * 0.78} ry={ry * 0.78} fill="none" stroke={rgba(C.green, 0.5)} strokeWidth={3} strokeDasharray={`${4000 * all} 4000`} /> : null}
      </Svg>
      <In at="centre" x={cx - 150} y={cy - 70} w={300} h={140} from="pop">
        <div style={{width: '100%', height: '100%', borderRadius: 70, background: rgba(C.blue, 0.2), border: `4px solid ${all > 0 ? C.green : C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
          <T s={32} w={800}>a programming<br />language</T>
        </div>
      </In>
      {SEVEN.map((t, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 7;
        const ex = cx + Math.cos(a) * rx, ey = cy + Math.sin(a) * ry;
        const p = S.sp(`s${i + 1}`, 6);
        if (!S.on(`s${i + 1}`, 6)) return null;
        return (
          <div key={i} style={{position: 'absolute', left: lerp(cx, ex, p) - 165, top: lerp(cy, ey, p) - 50, width: 330, opacity: Math.min(1, p * 1.5)}}>
            <div style={{background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(all > 0 ? C.green : C.blue, 0.7)}`, borderRadius: 18, padding: '12px 16px', textAlign: 'center'}}>
              <T s={25} w={650} lh={1.2}>{t}</T>
            </div>
          </div>
        );
      })}
      {S.on('neat') ? (
        <div style={{position: 'absolute', left: lerp(1940, 1480, nt) + fall * 40, top: 860 + fall * 380, width: 360, transform: `rotate(${fall * 24}deg)`, opacity: 1 - fall * 0.3}}>
          <div style={{background: rgba(C.red, 0.14), border: `2px dashed ${C.red}`, borderRadius: 18, padding: '12px 16px', textAlign: 'center'}}>
            <T s={25} w={700} c={C.red}>a mere collection of “neat” features</T>
          </div>
        </div>
      ) : null}
      <In at="centre" d={10} x={100} y={140} w={700}><T s={26} w={600} c={C.dim}>Bjarne Stroustrup, 1994</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Levels
const LEVELS = [
  {k: 'word', z: 7.0, t: 'word'}, {k: 'sent', z: 3.0, t: 'sentence'}, {k: 'para', z: 1.75, t: 'paragraph'}, {k: 'page', z: 1.0, t: 'page'},
];
const PageArt: React.FC = () => {
  // a page of greyed lines; one paragraph, one sentence and one word are real
  const lines = Array.from({length: 18}, (_, i) => i);
  return (
    <div style={{position: 'absolute', left: 560, top: 230, width: 800, height: 660, background: '#f4f1e8', borderRadius: 10, boxShadow: '0 30px 70px rgba(0,0,0,0.6)', padding: '40px 56px', boxSizing: 'border-box'}}>
      {lines.map(i => {
        const para = i >= 7 && i <= 10;
        if (i === 8) return (
          <div key={i} style={{fontFamily: 'Georgia, serif', fontSize: 21, color: '#222', height: 30, whiteSpace: 'nowrap'}}>
            Programs range from prototypes to <span style={{color: '#1d4fbf', fontWeight: 700}}>readable</span> production tools.
          </div>
        );
        return <div key={i} style={{height: 30, display: 'flex', alignItems: 'center'}}><div style={{height: 10, borderRadius: 5, width: `${[92, 88, 96, 70, 94, 90, 60][i % 7]}%`, background: para ? '#9aa6c0' : '#cfcabb'}} /></div>;
      })}
    </div>
  );
};
export const S0102: React.FC = () => {
  const S = useS();
  // the zoom steps between cues; scale moves in log space so every step feels the same size
  const idx = LEVELS.reduce((acc, l, i) => (S.on(l.k) ? i : acc), 0);
  const prev = LEVELS[Math.max(0, idx - 1)], cur = LEVELS[idx];
  const t = idx === 0 ? 1 : S.ease(cur.k, 34);
  const z = Math.exp(lerp(Math.log(prev.z), Math.log(cur.z), t));
  const fx = 1012, fy = 525; // the word "readable" on the page
  const phase1Out = S.lin('low', 12);
  return (
    <>
      {phase1Out < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - phase1Out}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${fx}px ${fy}px`, transform: `translate(${960 - fx}px, ${560 - fy}px) scale(${z})`}}>
            <PageArt />
          </div>
          <div style={{position: 'absolute', left: 80, top: 280, display: 'flex', flexDirection: 'column', gap: 18, background: rgba(C.bg, 0.92), border: `2px solid ${C.line}`, borderRadius: 18, padding: '22px 28px'}}>
            {LEVELS.map((l, i) => (
              <div key={l.k} style={{opacity: S.on(l.k) ? (i === idx ? 1 : 0.45) : 0.12, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: i === idx ? C.blue : C.text}}>
                {S.on(l.k) ? '✓ ' : '· '}{l.t}
              </div>
            ))}
          </div>
        </div>
      ) : null}
      <In at="low" d={6} x={160} y={260} w={760} out="chips">
        <T s={24} w={800} c={C.amber} style={{letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: 14}}>machine level</T>
        {['add two numbers', 'compare two characters', 'move a value', 'jump to an instruction'].map((t, i) => (
          <div key={i} style={{fontFamily: MONO, fontSize: 36, color: C.text, background: rgba(C.amber, 0.1), border: `2px solid ${rgba(C.amber, 0.5)}`, borderRadius: 12, padding: '10px 18px', marginBottom: 12, opacity: i < 2 ? 1 : 0.5}}>{t}</div>
        ))}
        <T s={26} w={500} c={C.dim} style={{marginTop: 10}}>details of the machine, not of the problem</T>
      </In>
      <Box at="defs" x={1000} y={260} w={760} c={C.blue} k="higher level" s={34} out="chips">independent of the underlying machine</Box>
      <Box at="defs" d={18} x={1000} y={450} w={760} c={C.teal} k="general purpose" s={34} out="chips">applicable to a wide range of problems</Box>
      <Fan />
    </>
  );
};
const FIRST = [
  {n: 'Fortran', t: 'numerical computing', c: P.imp}, {n: 'Lisp', t: 'artificial intelligence', c: P.fun},
  {n: 'Simula', t: 'simulation', c: P.oop}, {n: 'Prolog', t: 'natural language', c: P.log},
];
const Fan: React.FC = () => {
  const S = useS();
  if (!S.on('chips')) return null;
  const fan = S.ease('fan', 30);
  return (
    <>
      {FIRST.map((l, i) => {
        const y = 280 + i * 165;
        return (
          <React.Fragment key={l.n}>
            <In at="chips" d={i * 10} x={160} y={y} w={560}>
              <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: l.c, width: 170}}>{l.n}</div>
                <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 30, color: C.text, background: rgba(l.c, 0.14), border: `2px solid ${rgba(l.c, 0.7)}`, borderRadius: 999, padding: '6px 18px'}}>{l.t}</div>
              </div>
            </In>
            <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
              {Array.from({length: 7}, (_, k) => {
                const x2 = 1100 + k * 110 + (i % 2) * 40, y2 = y + 30 + (k % 3 - 1) * 46;
                const p = interpolate(fan, [k / 9, k / 9 + 0.35], [0, 1], CL);
                return (
                  <g key={k} opacity={p}>
                    <line x1={760} y1={y + 30} x2={lerp(760, x2, p)} y2={lerp(y + 30, y2, p)} stroke={rgba(l.c, 0.45)} strokeWidth={2.5} />
                    <circle cx={lerp(760, x2, p)} cy={lerp(y + 30, y2, p)} r={11} fill={rgba(l.c, 0.8)} />
                  </g>
                );
              })}
            </svg>
          </React.Fragment>
        );
      })}
      <In at="fan" d={20} x={1100} y={930} w={760}><T s={30} w={700} c={C.dim}>…and many other kinds of problem</T></In>
    </>
  );
};
