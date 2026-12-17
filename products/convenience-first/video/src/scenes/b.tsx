// Chapter 2: down at the machine.
import React from 'react';
import {Easing} from 'remotion';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, interpolate, CL, Ring} from '../kit';
import {Box, Foot} from '../lib';
import {Prog, Arcs, Tape, Mem, Lens, Illus, FIG11, FIG111, runRam, jumpsOf, show, lerp, Ins} from '../motifs';
import {PunchTape} from './a';

// ---------------------------------------------------------------- S0201 Programming before computers
const STOPS = ['loom', 'engine', 'eniac', 'stored'];
const W = 1920;
// a woven pattern: 1 = thread over (lifted)
const PATTERN = [
  [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0], [0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0], [0, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0],
  [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0], [0, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0], [0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0], [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0],
];
const Loom: React.FC = () => {
  const S = useS();
  const rows = PATTERN.length;
  const prog = interpolate(S.f, [S.at('weave'), S.at('weave') + 7 * S.fps], [0, rows], CL);
  const r = Math.min(rows - 1, Math.floor(prog));
  const within = prog - Math.floor(prog);
  const lift = S.on('weave') && prog < rows ? Math.sin(Math.min(1, within * 1.4) * Math.PI) : 0;
  const x0 = 640, sp = 54;
  return (
    <>
      {/* punched card sliding up through the reader, one row per pick; only the part below the reader is visible */}
      <div style={{position: 'absolute', left: x0 - 30, top: 210, width: 12 * sp + 60, height: 92, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 40 - (S.on('weave') ? Math.min(prog, rows - 0.01) * 40 : 0), width: 12 * sp + 60, height: rows * 40 + 120, background: '#e9dfc4', borderRadius: 10}}>
          {PATTERN.map((row, i) => row.map((h, j) => h ? <div key={`${i}-${j}`} style={{position: 'absolute', left: 30 + j * sp + sp / 2 - 10, top: 10 + i * 40 + 10, width: 20, height: 20, borderRadius: 10, background: C.bg}} /> : null))}
        </div>
      </div>
      <T s={22} w={800} c={C.dim} style={{position: 'absolute', left: x0 + 12 * sp + 50, top: 230, letterSpacing: 2, textTransform: 'uppercase'}}>punched card</T>
      <div style={{position: 'absolute', left: x0 - 60, top: 300, width: 12 * sp + 120, height: 22, background: C.slate, borderRadius: 6}} />
      <T s={22} w={800} c={C.dim} style={{position: 'absolute', left: x0 - 60, top: 334, letterSpacing: 2, textTransform: 'uppercase'}}>reader</T>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={W} height={1080}>
        {Array.from({length: 12}, (_, j) => {
          const up = PATTERN[r][j] ? lift : 0;
          const x = x0 + j * sp + sp / 2;
          return <path key={j} d={`M${x},380 L${x},${470 - up * 50} L${x},560`} stroke={PATTERN[r][j] && up > 0.1 ? C.gold : rgba(C.slate, 0.7)} strokeWidth={5} fill="none" />;
        })}
      </svg>
      {/* the cloth: one woven row per pick */}
      {PATTERN.map((row, i) => (i < Math.floor(prog) || (i === r && within > 0.7)) ? (
        <div key={i} style={{position: 'absolute', left: x0, top: 580 + i * 34, display: 'flex'}}>
          {row.map((h, j) => <div key={j} style={{width: sp, height: 30, marginRight: 0, background: h ? C.gold : rgba(C.slate, 0.25), borderRadius: 4, border: `1px solid ${C.bg}`}} />)}
        </div>
      ) : null)}
      <In at="loom" d={60} x={x0 + 12 * sp + 60} y={600} w={440}><T s={30} w={600} c={C.dim}>one woven silk portrait took 24,000 cards</T></In>
      <In at="weave" d={200} x={x0 - 40} y={830} w={760}><T s={28} w={700} c={C.dim} center>hole: thread over · no hole: thread under</T></In>
    </>
  );
};
const Engine: React.FC = () => {
  const S = useS();
  const t = Math.max(0, S.f - S.at('engine', 30)) % 90;
  const go = interpolate(t, [0, 30], [0, 1], CL), back = interpolate(t, [45, 75], [0, 1], CL);
  const ox = W;
  return (
    <>
      <div style={{position: 'absolute', left: ox + 420, top: 300, width: 420, height: 380, borderRadius: 22, border: `4px solid ${C.blue}`, background: rgba(C.blue, 0.1)}}>
        <T s={40} w={800} c={C.blue} style={{margin: '18px 24px'}}>the store</T>
        <T s={26} w={500} c={C.dim} style={{margin: '0 24px'}}>the numbers being operated on, and the results</T>
        <div style={{display: 'flex', gap: 10, margin: '26px 24px'}}>{[7, 5, 12, 3].map((v, i) => <div key={i} style={{width: 74, height: 64, border: `2px solid ${rgba(C.blue, 0.6)}`, borderRadius: 10, fontFamily: MONO, fontSize: 32, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{v}</div>)}</div>
      </div>
      <div style={{position: 'absolute', left: ox + 1080, top: 300, width: 420, height: 380, borderRadius: 22, border: `4px solid ${C.amber}`, background: rgba(C.amber, 0.1)}}>
        <T s={40} w={800} c={C.amber} style={{margin: '18px 24px'}}>the mill</T>
        <T s={26} w={500} c={C.dim} style={{margin: '0 24px'}}>where the operations happen</T>
        <div style={{margin: '40px 24px', fontFamily: MONO, fontSize: 60, color: C.amber, textAlign: 'center'}}>+ − × ÷</div>
      </div>
      {S.on('engine', 30) ? (
        <>
          <div style={{position: 'absolute', left: lerp(ox + 470, ox + 1180, go), top: 600 - Math.sin(go * Math.PI) * 120, opacity: go > 0 && back === 0 ? 1 : 0, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.bg, background: C.blue, borderRadius: 12, padding: '4px 14px'}}>7, 5</div>
          <div style={{position: 'absolute', left: lerp(ox + 1180, ox + 470, back), top: 600 + Math.sin(back * Math.PI) * 120, opacity: back > 0 && back < 1 ? 1 : 0, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.bg, background: C.amber, borderRadius: 12, padding: '4px 14px'}}>12</div>
        </>
      ) : null}
      <Illus x={ox + 420} y={720} t="example numbers" />
    </>
  );
};
const Eniac: React.FC = () => {
  const S = useS();
  const plug = S.ease('eniac', 60, 20);
  const pull = S.ease('stored', 40);
  const ox = 2 * W;
  return (
    <>
      <div style={{position: 'absolute', left: ox + 260, top: 560, width: 1400, height: 120, borderRadius: 12, background: '#3a3f4f', border: `3px solid ${C.slate}`, backgroundImage: `radial-gradient(${C.bg} 7px, transparent 8px)`, backgroundSize: '56px 40px', backgroundPosition: '10px 20px'}} />
      <T s={26} w={700} c={C.dim} style={{position: 'absolute', left: ox + 260, top: 700}}>a program tray: about 8 feet long</T>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={4 * W} height={1080}>
        {Array.from({length: 9}, (_, i) => {
          const x2 = ox + 320 + i * 150, y2 = 600 + (i % 2) * 40;
          const x1 = ox + 380 + i * 120, y1 = 260;
          const p = interpolate(plug, [i / 12, i / 12 + 0.3], [0, 1], CL) * (1 - pull);
          if (p <= 0) return null;
          const ex = lerp(x1, x2, p), ey = lerp(y1, y2, p);
          return <path key={i} d={`M${x1},${y1} C${x1},${(y1 + ey) / 2 + 80} ${ex},${(y1 + ey) / 2 - 60} ${ex},${ey}`} stroke={[C.red, C.blue, C.gold, C.green, C.violet][i % 5]} strokeWidth={6} fill="none" />;
        })}
      </svg>
      <div style={{position: 'absolute', left: ox + 300, top: 200, width: 1320, height: 60, borderRadius: 10, background: rgba(C.slate, 0.25), border: `2px solid ${rgba(C.slate, 0.6)}`}} />
    </>
  );
};
const Stored: React.FC = () => {
  const S = useS();
  const n = Math.floor(interpolate(S.f, [S.at('stored', 30), S.at('stored', 30) + 4 * S.fps], [0, 60], CL));
  const ox = 3 * W;
  return (
    <>
      <div style={{position: 'absolute', left: ox + 420, top: 230, width: 1080, height: 420, borderRadius: 24, border: `4px solid ${C.amber}`, background: rgba(C.amber, 0.06)}}>
        <T s={24} w={800} c={C.amber} style={{margin: '14px 26px', letterSpacing: 2.5, textTransform: 'uppercase'}}>memory: instructions stored inside</T>
      </div>
      <div style={{position: 'absolute', left: ox + 470, top: 300, transform: 'scale(0.98)'}}><PunchTape x={0} y={0} n={n} /></div>
      <In at="stored" d={150} x={ox + 420} y={720} w={1080}><T s={40} w={800} center>a <span style={{color: C.amber}}>von Neumann architecture</span></T></In>
    </>
  );
};
export const S0201: React.FC = () => {
  const S = useS();
  // the camera dollies along one wide timeline, one stop per date
  let cam = 0;
  STOPS.forEach((k, i) => { if (i > 0) cam = lerp(cam, i * W, S.ease(k, 40)); });
  const dates = ['c. 1801', '1864', '1943–45', '1946'];
  const notes = ['a loom run by punched cards', 'the Analytical Engine (proposed)', 'ENIAC, programmed with cables', 'a stored-program machine'];
  return (
    <>
      <div style={{position: 'absolute', left: -cam, top: 0, width: 4 * W, height: 1080}}>
        <div style={{position: 'absolute', left: 0, top: 940, width: 4 * W, height: 6, background: rgba(C.slate, 0.4)}} />
        {dates.map((d, i) => (
          <div key={i} style={{position: 'absolute', left: i * W + 100, top: 880}}>
            <div style={{position: 'absolute', left: 0, top: 52, width: 18, height: 18, borderRadius: 9, background: C.gold}} />
            <T s={34} w={800} style={{position: 'absolute', left: 34, top: 36, whiteSpace: 'nowrap'}}>{d} <span style={{color: C.dim, fontWeight: 600}}>· {notes[i]}</span></T>
          </div>
        ))}
        <Loom />
        <Engine />
        <Eniac />
        <Stored />
      </div>
      <In at="loom" x={100} y={130} w={900}><T s={56} w={800}>Programming before computers</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Machine language is unintelligible
export const S0202: React.FC = () => {
  const S = useS();
  const lensP = S.lin('lens', 5 * S.fps);
  const show = S.ease('lens', 10) * (1 - S.ease('card', 10));
  const bits = <PunchTape x={160} y={250} n={60} cw={40} s={32} />;
  return (
    <>
      {bits}
      <In at="bits" d={10} x={160} y={540} w={900}><T s={30} w={600} c={C.dim}>adds locations 10 and 11, stores the sum in location 12</T></In>
      {show > 0 ? <Lens cx={lerp(220, 980, lensP)} cy={360} r={140} z={2.5} show={show}>{bits}</Lens> : null}
      <In at="lens" d={70} x={160} y={650} w={1000}>
        <div style={{borderLeft: `6px solid ${C.amber}`, paddingLeft: 24}}>
          <T s={38} w={600} lh={1.3}>“While this enumeration is virtually unintelligible to a human, it is exactly what the machine <i>understands</i>.”</T>
          <T s={26} w={600} c={C.dim} style={{marginTop: 12}}>Herman Goldstine, 1972</T>
        </div>
      </In>
      <In at="card" x={1240} y={250} w={540} from="right">
        <div style={{background: '#f2ecd9', borderRadius: 12, padding: '24px 28px', transform: 'rotate(-2deg)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
          <div style={{fontFamily: 'Georgia, serif', fontSize: 22, color: '#6a5f48', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10}}>symbolic notation</div>
          <div style={{fontFamily: '"Comic Sans MS", "Bradley Hand", cursive', fontSize: 38, color: '#2b2a40', lineHeight: 1.3}}>add 10 and 11,<br />put the sum in 12</div>
        </div>
      </In>
      <Svg><ArrowL x1={1230} y1={430} x2={1010} y2={430} at="card" /></Svg>
      <In at="card" d={14} x={1240} y={500} w={540}><T s={28} w={700} c={C.dim}>translated into machine code by hand</T></In>
      {S.on('card') ? <Illus x={1240} y={560} t="wording: illustration" /> : null}
    </>
  );
};
const ArrowL: React.FC<{x1: number; y1: number; x2: number; y2: number; at: string}> = ({x1, y1, x2, y2, at}) => {
  const S = useS();
  const p = S.ease(at, 18, 8);
  if (p <= 0) return null;
  return <g><line x1={x1} y1={y1} x2={lerp(x1, x2, p)} y2={lerp(y1, y2, p)} stroke={C.slate} strokeWidth={4} strokeDasharray="10 8" />{p > 0.9 ? <polygon points={`${x2},${y2} ${x2 + 18},${y2 - 10} ${x2 + 18},${y2 + 10}`} fill={C.slate} /> : null}</g>;
};

// ---------------------------------------------------------------- S0203 The RAM
const BINS: {k: string; t: string; c: string; ins: [string, string][]}[] = [
  {k: 'b1', t: 'store', c: C.gold, ins: [['M[l] := n', 'put n into location l']]},
  {k: 'b2', t: 'arithmetic', c: C.teal, ins: [['M[l] := M[j] + M[k]', 'sum of j and k into l'], ['M[l] := M[j] − M[k]', 'difference into l']]},
  {k: 'b3', t: 'indirect', c: C.violet, ins: [['M[l] := M[M[j]]', 'j holds the address to read'], ['M[M[j]] := M[k]', 'j holds the address to write']]},
  {k: 'b4', t: 'I/O and control', c: C.blue, ins: [['read(M[l])', 'next input into l'], ['writeln(M[j])', 'output the value in j'], ['goto i', 'next, instruction i'], ['if M[j] ≥ 0 then goto i', 'jump only if M[j] ≥ 0'], ['halt', 'stop']]},
];
export const S0203: React.FC = () => {
  const S = useS();
  const shrink = S.ease('deal', 30);
  const sc = lerp(1, 0.62, shrink), tx = lerp(0, -40, shrink), ty = lerp(0, 120, shrink);
  return (
    <>
      <H color={C.amber} sub={S.on('ram') ? 'a random-access machine (RAM)' : undefined}>Assembly: names for the codes</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '160px 300px', transform: `translate(${tx}px, ${ty}px) scale(${sc})`}}>
        <In at="mem" x={300} y={820} w={1200} from="up">
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <T s={28} w={800} c={C.amber} style={{width: 150}}>MEMORY</T>
            {[0, 1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} style={{textAlign: 'center'}}>
                <div style={{fontFamily: MONO, fontSize: 20, color: C.dim}}>{i}</div>
                <div style={{width: 110, height: 66, border: `2px solid ${rgba(C.amber, 0.6)}`, marginLeft: -2, background: rgba(C.amber, 0.06), fontFamily: MONO, fontSize: 30, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i === 1 ? 27 : ''}</div>
              </div>
            ))}
            <T s={34} w={700} c={C.dim}>…</T>
          </div>
        </In>
        <In at="prog" x={460} y={300} w={640} h={460} from="up">
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', border: `3px solid ${C.slate}`, borderRadius: 18, background: '#0d1328', padding: '16px 0'}}>
            <T s={24} w={800} c={C.dim} style={{margin: '0 22px 10px', letterSpacing: 2, textTransform: 'uppercase'}}>program</T>
            {[1, 2, 3, 4, 5, 6, 7].map(i => <div key={i} style={{display: 'flex', alignItems: 'center', height: 50, fontFamily: MONO, fontSize: 26, color: C.dim, paddingLeft: 22, background: S.on('ctl') && i === 1 ? rgba(C.gold, 0.2) : undefined}}>{i}:<div style={{marginLeft: 20, height: 10, width: 200 + (i * 53) % 180, borderRadius: 5, background: rgba(C.slate, 0.3)}} /></div>)}
          </div>
        </In>
        <In at="io" x={1220} y={300} w={420}><Tape x={0} y={0} vals={['', '', '', '', '']} label="input file" cell={76} /></In>
        <In at="io" d={12} x={1220} y={560} w={420}><Tape x={0} y={0} vals={['', '', '', '', '']} label="output file" cell={76} /></In>
        <Svg>
          {S.on('io') ? <path d="M1300,400 C1230,420 1180,420 1110,430" stroke={C.slate} strokeWidth={4} fill="none" strokeDasharray="8 8" /> : null}
          {S.on('io', 12) ? <path d="M1110,640 C1180,650 1230,660 1300,660" stroke={C.slate} strokeWidth={4} fill="none" strokeDasharray="8 8" /> : null}
          {S.on('prog') ? <line x1={780} y1={770} x2={780} y2={815} stroke={C.slate} strokeWidth={4} /> : null}
        </Svg>
        <In at="ctl" x={210} y={392} w={240} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}><T s={28} w={800} c={C.gold}>CONTROL</T><div style={{width: 80, height: 5, background: C.gold}} /><div style={{width: 0, height: 0, borderTop: '12px solid transparent', borderBottom: '12px solid transparent', borderLeft: `20px solid ${C.gold}`}} /></div>
        </In>
      </div>
      {/* the ten instructions, dealt into four bins */}
      {BINS.map((b, bi) => {
        const bx = 1040 + (bi % 2) * 430, by = 250 + Math.floor(bi / 2) * 370;
        return (
          <React.Fragment key={b.k}>
            <In at="deal" d={bi * 4} x={bx} y={by} w={410} h={b.k === 'b4' ? 360 : 340} from="fade">
              <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `2px dashed ${rgba(b.c, S.on(b.k) ? 0.9 : 0.4)}`, background: rgba(b.c, S.on(b.k) ? 0.08 : 0.02), padding: '10px 14px'}}>
                <T s={22} w={800} c={b.c} style={{letterSpacing: 2, textTransform: 'uppercase'}}>{b.t}</T>
              </div>
            </In>
            {b.ins.map(([code, mean], k) => {
              const p = S.sp(b.k, k * 5);
              if (!S.on(b.k, k * 5)) return null;
              const fx = 1400, fy = 1000;
              const tx2 = bx + 12, ty2 = by + 46 + k * (b.k === 'b4' ? 60 : 92);
              return (
                <div key={k} style={{position: 'absolute', left: lerp(fx, tx2, p), top: lerp(fy, ty2, p), width: 386, transform: `rotate(${(1 - p) * 14}deg)`, opacity: Math.min(1, p * 2)}}>
                  <div style={{background: C.panel2, border: `2px solid ${rgba(b.c, 0.7)}`, borderRadius: 10, padding: b.k === 'b4' ? '4px 12px' : '8px 12px'}}>
                    <div style={{fontFamily: MONO, fontSize: 23, color: C.text, whiteSpace: 'nowrap'}}>{code}</div>
                    {b.k === 'b4' ? null : <div style={{fontFamily: FONT, fontSize: 20, color: C.dim}}>{mean}</div>}
                  </div>
                </div>
              );
            })}
          </React.Fragment>
        );
      })}
      <Foot at="easy" y={985} s={32} c={C.green}>Each instruction, on its own, is easy to read.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0204 …but programs stay convoluted
const IN1 = [1, 1, 2, 2, 2, 3, 1, 4, 4, 0];
const RUN1 = runRam(FIG11, IN1);
export const RUN1_JUMPS = jumpsOf(RUN1);
export const PX = 360, PY = 200, LH = 44;
export const S0204: React.FC = () => {
  const S = useS();
  const a = S.at('run'), b = S.at('zero');
  const t = interpolate(S.f, [a, b], [0, 1], CL);
  const stepF = S.on('run') ? Math.pow(t, 1.9) * (RUN1.length - 1) : -1;
  const k = Math.max(0, Math.floor(stepF));
  const st = RUN1[k];
  const prev = RUN1[Math.max(0, k - 1)];
  const changed = st.mem.findIndex((v, i) => v !== prev.mem[i]);
  const firstUse = RUN1_JUMPS.map(([x, y]) => RUN1.findIndex(s => s.jump && s.pc === x && s.next === y));
  const jumps = jumpsOf(RUN1, k);
  const arcP = RUN1_JUMPS.map((_, i) => (stepF < 0 ? 0 : interpolate(stepF - firstUse[i], [0, 1.2], [0, 1], CL)));
  const lit: [number, number, string][] = [];
  if (S.on('hl1')) lit.push([3, 6, C.teal]);
  if (S.on('hl2')) lit.push([9, 13, C.violet]);
  const dimTo = S.lin('hl1', 10);
  return (
    <>
      <In at="prog" x={PX} y={PY - 50} w={600}><T s={24} w={800} c={C.dim} style={{letterSpacing: 2.5, textTransform: 'uppercase'}}>program · 16 instructions</T></In>
      <In at="prog" x={0} y={0} w={1920} h={1080} from="fade">
        <Prog x={PX} y={PY} w={640} prog={FIG11} lh={LH} s={27} pc={S.on('run') && !S.on('hl1') ? st.pc : undefined} lit={lit} dimTo={dimTo} />
      </In>
      <Arcs x={PX - 4} y={PY} lh={LH} jumps={RUN1_JUMPS.map((j, i) => [j[0], j[1], (jumps.find(q => q[0] === j[0] && q[1] === j[1]) || [0, 0, 1])[2]] as [number, number, number])} p={arcP} />
      <In at="run" x={0} y={0} w={1920} h={1080} from="fade">
        <Mem x={1120} y={210} vals={S.on('run') ? st.mem : []} changed={changed} />
        <Tape x={1120} y={420} vals={IN1} pos={st.inPos} label="input" cell={62} />
        <Tape x={1120} y={570} vals={st.out} slots={6} label="output" cell={62} color={C.green} consumed={false} />
      </In>
      <In at="regs" x={1120} y={720} w={700}>
        <T s={26} w={600} c={C.dim} lh={1.45}><span style={{fontFamily: MONO, color: C.text}}>M[0]</span> = 0 · <span style={{fontFamily: MONO, color: C.text}}>M[1]</span> last written · <span style={{fontFamily: MONO, color: C.text}}>M[2]</span> next read</T>
      </In>
      <In at="hl1" x={1120} y={800} w={700}><T s={30} w={700} c={C.teal}>lines 3–6: is <span style={{fontFamily: MONO}}>M[1]</span> zero? two tests, one subtraction</T></In>
      <In at="hl2" x={1120} y={870} w={700}><T s={30} w={700} c={C.violet}>lines 9–13: are <span style={{fontFamily: MONO}}>M[1]</span>, <span style={{fontFamily: MONO}}>M[2]</span> equal? two of each</T></In>
      <Foot at="moral" y={975} s={34} c={C.green}>Readability is a property of programs, not of instructions.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0205 Run the machine (pause beat 1)
export const S0205: React.FC = () => {
  const S = useS();
  const IN = [5, 5, 7, 0];
  const cell = 120, tx = 720, ty = 330;
  const dest = [{x: 400, y: 720}, {x: 1060, y: 760}, {x: 400 + cell, y: 720}, {x: 1500, y: 720}];
  const cues = ['a1', 'a2', 'a3', 'a4'];
  return (
    <>
      <H color={C.amber} sub="the duplicate-removing program, on a new input">Run the machine</H>
      <In at="q" x={tx} y={ty - 50} w={600}><T s={24} w={800} c={C.dim} style={{letterSpacing: 2.5, textTransform: 'uppercase'}}>input</T></In>
      <In at="q" x={tx} y={ty} w={4 * cell} from="fade"><div style={{display: 'flex'}}>{IN.map((_, i) => <div key={i} style={{width: cell, height: cell, marginLeft: i ? -2 : 0, border: `2px solid ${rgba(C.slate, 0.6)}`, boxSizing: 'border-box'}} />)}</div></In>
      <In at="q" x={400} y={670} w={500}><T s={24} w={800} c={C.green} style={{letterSpacing: 2.5, textTransform: 'uppercase'}}>output</T></In>
      <In at="q" x={400} y={720} w={3 * cell} from="fade"><div style={{display: 'flex'}}>{[0, 1, 2].map(i => <div key={i} style={{width: cell, height: cell, marginLeft: i ? -2 : 0, border: `2px solid ${rgba(C.green, 0.6)}`, boxSizing: 'border-box'}} />)}</div></In>
      <In at="q" x={980} y={660} w={280} from="fade">
        <svg width={280} height={260}><path d="M20,20 L260,20 L180,200 L100,200 Z" fill={rgba(C.slate, 0.12)} stroke={rgba(C.slate, 0.6)} strokeWidth={3} /></svg>
        <T s={24} w={800} c={C.dim} center style={{marginTop: -40, letterSpacing: 2, textTransform: 'uppercase'}}>skipped</T>
      </In>
      <In at="q" x={1440} y={690} w={200} from="fade">
        <div style={{width: 120, height: 120, margin: '0 auto', borderRadius: 60, border: `4px solid ${C.red}`, background: S.on('a4', 10) ? C.red : rgba(C.red, 0.08), boxShadow: S.on('a4', 10) ? `0 0 50px ${C.red}` : undefined}} />
        <T s={24} w={800} c={C.red} center style={{marginTop: 10, letterSpacing: 2, textTransform: 'uppercase'}}>halt</T>
      </In>
      {IN.map((v, i) => {
        if (!S.on('q')) return null;
        const p = S.ease(cues[i], 26);
        const d = dest[i];
        const x = lerp(tx + i * cell, d.x, p), y = lerp(ty, d.y, p) - Math.sin(p * Math.PI) * 80;
        const fade = i === 1 ? 1 - S.lin(cues[i], 12, 26) * 0.75 : i === 3 ? 1 - S.lin(cues[i], 8, 22) : 1;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: cell, height: cell, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 64, color: C.text, opacity: fade}}>{v}</div>;
      })}
      <Ring x={1640} y={360} />
      <Foot at="a4" d={30} y={930} s={40} c={C.green}>Output: 5 7</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0206 Two better tests
const LMAP: [number, number, number][] = [[1, 1, 1], [2, 2, 2], [3, 6, 3], [7, 7, 4], [8, 8, 5], [9, 13, 6], [14, 14, 7], [15, 15, 8], [16, 16, 9]];
export const S0206: React.FC = () => {
  const S = useS();
  const lx = 140, ly = 220, llh = 40, rx = 1180, ry = 250, rlh = 66;
  const yl = (n: number) => ly + 10 + (n - 1) * llh, yr = (n: number) => ry + 10 + (n - 1) * rlh;
  const amb = S.lin('amber', 12);
  return (
    <>
      <In at="two" x={lx} y={ly - 48} w={600}><T s={24} w={800} c={C.dim} style={{letterSpacing: 2.5, textTransform: 'uppercase'}}>{S.on('nine') ? '16 instructions' : 'only ≥ 0 tests'}</T></In>
      <In at="two" x={0} y={0} w={1920} h={1080} from="fade"><Prog x={lx} y={ly} w={600} prog={FIG11} lh={llh} s={24} /></In>
      <In at="nine" x={rx} y={ry - 48} w={600}><T s={24} w={800} c={C.green} style={{letterSpacing: 2.5, textTransform: 'uppercase'}}>9 instructions</T></In>
      <In at="nine" x={0} y={0} w={1920} h={1080} from="fade"><Prog x={rx} y={ry} w={620} prog={FIG111} lh={rlh} s={27} lit={[[3, 3, C.teal], [6, 6, C.violet]]} dimTo={1} noDim /></In>
      <In at="two" x={rx} y={ry - 120} w={640}>
        <div style={{display: 'flex', gap: 14}}>
          <span style={{fontFamily: MONO, fontSize: 26, color: C.teal, border: `2px solid ${C.teal}`, borderRadius: 10, padding: '4px 12px'}}>if M[j] = 0</span>
          <span style={{fontFamily: MONO, fontSize: 26, color: C.violet, border: `2px solid ${C.violet}`, borderRadius: 10, padding: '4px 12px'}}>if M[j] = M[k]</span>
        </div>
      </In>
      <Svg>
        {LMAP.map(([a, b, r], i) => {
          const p = S.ease('rib', 22, i * 6);
          if (p <= 0) return null;
          const x1 = lx + 600, x2 = rx, y1a = yl(a), y1b = yl(b + 1), y2a = yr(r) + 6, y2b = yr(r + 1) - 6;
          const xm = lerp(x1, x2, 0.5);
          const thick = b > a;
          const col = thick ? C.amber : C.blue;
          const op = thick ? 0.28 + 0.4 * amb : 0.24 * (1 - 0.5 * amb);
          return (
            <g key={i}>
              <clipPath id={`rc${i}`}><rect x={x1} y={0} width={(x2 - x1) * p} height={1080} /></clipPath>
              <path clipPath={`url(#rc${i})`} d={`M${x1},${y1a} C${xm},${y1a} ${xm},${y2a} ${x2},${y2a} L${x2},${y2b} C${xm},${y2b} ${xm},${y1b} ${x1},${y1b} Z`} fill={rgba(col, op)} stroke={rgba(col, 0.6)} strokeWidth={1.5} />
            </g>
          );
        })}
      </Svg>
      <In at="amber" x={770} y={140} w={380}><T s={26} w={700} c={C.amber} center>bookkeeping: tests the machine could not ask</T></In>
      <Foot at="moral" y={960} s={32} c={C.green}>The richer the notation, the more the program is about the problem.</Foot>
    </>
  );
};
export {show, lerp};
export type {Ins};
