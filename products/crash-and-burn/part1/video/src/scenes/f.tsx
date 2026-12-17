// Part 1: "unwrap and expect", and the close.
import React from 'react';
import {tear} from '@remotion/effects/tear';
import {C, FONT, MONO, H, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {Fx, Lab, Question, useGapDim, useAfterGap} from '../motifs';
import {R, monoStack} from '../palette';
import {NavLights, Bell, Porthole, Crew, AbandonFlag, Bottle, Hull} from '../ship';
import {FileGlyph} from './d';
import {UNWRAP, EXPECT} from '../values';

/** The sealed Result wrapper: a parcel with its type on the label and both navigation lights. */
const Wrapper: React.FC<{ok: number; err: number}> = ({ok, err}) => (
  <div style={{position: 'relative', width: 520, height: 280}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(180deg, #8a7350, #6e5a3c)', border: '3px solid #e8c27a', boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 128, height: 22, background: rgba('#2a2218', 0.55)}} />
    <div style={{position: 'absolute', left: 246, top: 0, bottom: 0, width: 22, background: rgba('#2a2218', 0.55)}} />
    <div style={{position: 'absolute', left: 28, top: 24, background: '#f1e7cf', borderRadius: 8, padding: '6px 14px', fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: '#1c4c46'}}>Result&lt;File, io::Error&gt;</div>
    <NavLights x={300} y={150} s={0.62} gap={140} ok={ok} err={err} labels={false} />
  </div>
);

// ------------------------------------------------------------------ S0601 unwrap (pause)
const UNWRAP_SRC = `use std::fs::File;\n\nfn main() {\n    let greeting_file = File::open("hello.txt").unwrap();\n}`;
export const S0601: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.0);
  const after = useAfterGap();
  const X = 110, Y = 250, s = 30;
  const g = rustGeom(X, Y, s, 'src/main.rs');
  const WX = 1320, WY = 250;
  const rip = interpolate(S.f, [S.at('tear'), S.at('tear', 26)], [0, 0.85], CL);
  // after the ring: a fresh wrapper, green light lit, opened by the same motion without the effect
  const open2 = S.ease('ans', 20);
  const slide = S.ease('stored', 24);
  const gx = WX + 260 + (g.colX(2) - WX - 260) * slide, gy = WY + 140 + (g.lineY(3) - WY - 140) * slide - Math.sin(slide * Math.PI) * 120;
  const TX = 110, TY = 640, ts = 22;
  const half = (side: 0 | 1) => {
    const p = open2;
    const clip = side === 0 ? 'polygon(0 0, 52% 0, 47% 20%, 53% 40%, 47% 60%, 53% 80%, 49% 100%, 0 100%)' : 'polygon(52% 0, 100% 0, 100% 100%, 49% 100%, 53% 80%, 47% 60%, 53% 40%, 47% 20%)';
    return <div style={{position: 'absolute', inset: 0, clipPath: clip, transform: `translateX(${(side ? 1 : -1) * 28 * p}px) rotate(${(side ? 1 : -1) * 7 * p}deg)`, transformOrigin: side ? '100% 100%' : '0 100%'}}><Wrapper ok={1} err={0} /></div>;
  };
  return (<>
    <H at="unwrap" color={C.gold}>unwrap</H>
    <RustCard x={X} y={Y} s={s} at="unwrap" title="src/main.rs" code={UNWRAP_SRC} hl={[{line: 3, at: 'unwrap', d: 10, color: C.gold, from: 47, to: 56}]} />
    {/* the Err case: the wrapper is torn open and the panic spills out */}
    {S.on('unwrap') && after <= 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('unwrap', 14, 6) * dim}}>
      <Fx x={WX - 120} y={WY - 40} w={760} h={420} effects={[tear({progress: rip, angle: 0, rotation: 16, jaggedness: 18})]}>
        <div style={{position: 'absolute', left: 120, top: 40}}><Wrapper ok={0} err={1} /></div>
      </Fx>
      <Lab x={WX} y={WY + 330} s={24} c={C.dim} o={0.85}>no hello.txt: it's an Err</Lab>
    </div> : null}
    {S.on('tear', 10) && after <= 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: dim}}>
      <TerminalCard x={TX} y={TY} s={ts} at="tear" d={10} title="Terminal · no hello.txt · build output trimmed" lines={[UNWRAP[0], UNWRAP[1]]} stagger={5} />
    </div> : null}
    {/* the Ok case, after the ring */}
    {after > 0 ? <div style={{position: 'absolute', left: WX, top: WY, width: 520, height: 280, opacity: after}}>{half(0)}{half(1)}</div> : null}
    {after > 0 ? <Lab x={WX} y={WY + 330} s={24} c={C.green} o={after}>hello.txt exists: it's an Ok</Lab> : null}
    {S.on('ans') && slide < 1 ? <FileGlyph x={gx} y={gy} s={1} o={S.ease('ans', 10, 12)} /> : null}
    {S.on('stored') ? <>
      <FileGlyph x={g.colX(2)} y={g.lineY(3)} s={0.7} o={S.ease('stored', 8, 22)} />
      <Lab x={X} y={TY + 20} s={34} c={C.green} o={S.ease('stored', 12, 20)}>greeting_file holds the file handle; no panic</Lab>
    </> : null}
    <Question at="q" x={110} y={870} w={1340}><span style={{fontFamily: monoStack(MONO), color: R.str}}>hello.txt</span> exists. What does <span style={{fontFamily: monoStack(MONO)}}><span style={{color: R.type}}>File</span>::<span style={{color: R.fn}}>open</span>(<span style={{color: R.str}}>"hello.txt"</span>).<span style={{color: R.fn}}>unwrap</span>()</span> do?</Question>
    <Ring x={1690} y={880} />
  </>);
};

// ------------------------------------------------------------------ S0602 expect says why
const EXPECT_SRC = `use std::fs::File;\n\nfn main() {\n    let greeting_file = File::open("hello.txt")\n        .expect("hello.txt should be included in this project");\n}`;
const MSG = 'hello.txt should be included in this project';
export const S0602: React.FC = () => {
  const S = useS();
  const X = 110, Y = 250, s = 32;
  const g = rustGeom(X, Y, s, 'src/main.rs');
  const TX = 110, TY = 660, ts = 22;
  const tg = termGeom(TX, TY, ts);
  const e1: string = EXPECT[1];
  const rest = e1.slice(MSG.length);
  // the string travels from the code (line 4, col 17) to the start of the panic message (terminal row 2, col 0)
  const travel = S.ease('msg', 34, 8);
  const lifted = S.on('msg');
  const fx0 = g.colX(17), fy0 = g.lineTop(4), fx1 = tg.colX(0), fy1 = tg.lineTop(2);
  const fx = fx0 + (fx1 - fx0) * travel, fy = fy0 + (fy1 - fy0) * travel - Math.sin(travel * Math.PI) * 60;
  const fs = s + (ts - s) * travel;
  const loc = S.ease('loc', 10);
  const t0: string = EXPECT[0];
  const i510 = t0.indexOf('5:10');
  return (<>
    <H at="code" color={C.gold}>expect says why</H>
    <RustCard x={X} y={Y} s={s} at="code" title="src/main.rs" code={EXPECT_SRC} hl={[{line: 4, at: 'loc', color: C.gold}]} />
    {/* the outline left in the code where the message lifted off */}
    {lifted ? <div style={{position: 'absolute', left: g.colX(17) - 4, top: g.lineTop(4) + 2, width: MSG.length * g.cw + 8, height: g.lh - 4, borderRadius: 6, border: `2px dashed ${rgba(C.gold, 0.8)}`, background: rgba(R.code, 0.55 * (1 - S.lin('lands', 10)))}} /> : null}
    <TerminalCard x={TX} y={TY} s={ts} at="msg" d={6} title="Terminal · no hello.txt · build output trimmed" lines={[{t: t0, at: 'msg', d: 20}, {t: ' '.repeat(MSG.length) + rest, at: 'lands', d: 4}]} />
    {lifted ? <div style={{position: 'absolute', left: fx, top: fy, height: travel >= 1 ? tg.lh : g.lh, lineHeight: `${travel >= 1 ? tg.lh : g.lh}px`, fontFamily: monoStack(MONO), fontSize: fs, whiteSpace: 'pre', color: travel >= 1 ? R.termText : R.str,
      outline: travel >= 1 ? `2px dashed ${rgba(C.gold, 0.8)}` : undefined, outlineOffset: 2, borderRadius: 4}}>{MSG}</div> : null}
    {S.on('loc') ? <div style={{position: 'absolute', left: tg.colX(i510) - 4, top: tg.lineTop(1), width: 4 * tg.cw + 8, height: tg.lh, borderRadius: 6, border: `2px solid ${C.gold}`, background: rgba(C.gold, 0.2), opacity: loc}} /> : null}
    {S.on('loc') ? <div style={{position: 'absolute', left: X - 62, top: g.lineTop(4), height: g.lh, lineHeight: `${g.lh}px`, fontFamily: monoStack(MONO), fontSize: s * 0.8, fontWeight: 700, color: C.gold, opacity: loc}}>5</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0603 Say what you assumed
const EXP2 = `let greeting_file = File::open("hello.txt")\n    .expect("hello.txt should be included in this project");`;
export const S0603: React.FC = () => {
  const S = useS();
  const X = 200, Y = 290, s = 34;
  const g = rustGeom(X, Y, s);
  const roll = S.ease('why', 18, 10);
  const away = S.ease('why', 30, 28);
  const back = S.ease('wrong', 26);
  const uncork = S.ease('wrong', 12, 24);
  const unroll = S.ease('wrong', 18, 34);
  const bx = 820 + 1300 * away - 1300 * back, by = 560;
  return (<>
    <H at="prod" color={C.gold}>Say what you assumed</H>
    <RustCard x={X} y={Y} s={s} at="prod" code={EXP2} hl={[{line: 1, at: 'why', color: C.gold, from: 12, to: 59}]} />
    {S.on('prod') ? <div style={{position: 'absolute', left: X, top: 200, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim, opacity: S.ease('prod', 12, 10)}}>
      <span style={{fontFamily: monoStack(MONO), color: R.fn}}>expect</span> over <span style={{fontFamily: monoStack(MONO), color: R.fn}}>unwrap</span>, in production code
    </div> : null}
    {S.on('why') ? <Lab x={X + 12 * g.cw + 32} y={g.lineTop(1) + g.lh + 16} s={30} c={C.gold} o={S.ease('why', 12) * (1 - S.lin('why', 10, 24))}>↑ why it should succeed</Lab> : null}
    {/* the message rolls up into a bottle and floats off; it comes back when the assumption fails */}
    {S.on('why', 10) && bx < 1920 ? <Bottle x={bx} y={by} s={1.1} roll={Math.max(roll * (1 - unroll), 0.001)} cork={uncork} angle={-12 + 10 * Math.sin((S.f - S.at('why')) / 14)} /> : null}
    {S.on('why') && !S.on('why', 28) ? <div style={{position: 'absolute', left: X + 12 * g.cw + 32, top: g.lineTop(1) + 4 + (by - g.lineTop(1)) * roll, fontFamily: monoStack(MONO), fontSize: s * (1 - 0.7 * roll), color: R.str, opacity: 1 - roll, whiteSpace: 'pre'}}>"hello.txt should be included in this project"</div> : null}
    {S.on('wrong', 34) ? <>
      <div style={{position: 'absolute', left: 200, top: 740, width: 760 * unroll + 40, height: 96, overflow: 'hidden', background: '#f1e7cf', borderRadius: 10, border: '2px solid #c4b48a', boxShadow: '0 12px 30px rgba(0,0,0,0.45)'}}>
        <div style={{padding: '14px 22px', fontFamily: FONT, fontSize: 34, fontWeight: 700, color: '#2a2418', whiteSpace: 'nowrap'}}>hello.txt should be included in this project</div>
      </div>
      <TerminalCard x={200} y={880} s={20} at="wrong" d={48} cmd="" title="Terminal · the panic it explains · build output trimmed" lines={[EXPECT[0], EXPECT[1]]} stagger={4} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0701 Stop, or decide
export const S0701: React.FC = () => {
  const S = useS();
  const t = S.f - S.at('end');
  const swing = t < 0 ? 0 : 18 * Math.sin(t / 7) * Math.exp(-t / 22);
  const LX = 150, RX = 1010;
  const chip = (txt: string, k: number, c: string) => (
    <span key={k} style={{display: 'inline-block', marginRight: 16, padding: '6px 18px', borderRadius: 999, fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700, color: c, background: rgba(c, 0.14), border: `2px solid ${rgba(c, 0.7)}`, opacity: S.ease('fail', 10, 8 + k * 6)}}>{txt}</span>
  );
  return (<>
    {/* the two column headers: the repair crew and the abandon-ship signal, called back */}
    <div style={{position: 'absolute', left: LX, top: 170, opacity: S.ease('cols', 14)}}>
      <div style={{position: 'absolute', left: 60, top: 70, transform: 'scale(0.55)', transformOrigin: '0 0'}}><Porthole x={0} y={0} r={90} crack={1} mend={1} /><Crew x={-120} y={110} s={1.3} tool /></div>
      <div style={{position: 'absolute', left: 170, top: 30, fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.green}}>recoverable</div>
      <div style={{position: 'absolute', left: 0, top: 130, width: 760, height: 6, borderRadius: 3, background: C.green}} />
    </div>
    <div style={{position: 'absolute', left: RX, top: 170, opacity: S.ease('cols', 14, 4)}}>
      <div style={{position: 'absolute', left: 10, top: 0, transform: 'scale(0.6)', transformOrigin: '0 0'}}><AbandonFlag x={0} y={0} s={1} raise={1} /></div>
      <div style={{position: 'absolute', left: 170, top: 30, fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.red}}>unrecoverable</div>
      <div style={{position: 'absolute', left: 0, top: 130, width: 760, height: 6, borderRadius: 3, background: C.red}} />
    </div>
    {/* bugs: panic!, and a small deck plan for the backtrace */}
    {S.on('bugs') ? <div style={{position: 'absolute', left: RX, top: 340, opacity: S.ease('bugs', 12)}}>
      <div style={{fontFamily: monoStack(MONO), fontSize: 46, fontWeight: 700, color: R.fn}}>panic!</div>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, marginTop: 6}}>stops, says where, and how you got there</div>
    </div> : null}
    {S.on('bugs') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('bugs', 12, 12)}}>
      <Hull x={RX + 80} y={520} w={340} rowH={34} rows={[0, 1, 2, 3, 4, 5, 6, 7].map(k => ({tone: k === 6 ? 1 : 0.45, color: k === 6 ? '#3c5a44' : '#1d2128'}))} s={18} />
      <Lab x={RX + 80 + 450} y={520 + 6 * 34 - 2} s={24} c={C.green}>← the first frame that's yours</Lab>
    </div> : null}
    {/* failures you can expect: the lights, and the ways to handle a Result */}
    {S.on('fail') ? <>
      <NavLights x={LX + 10} y={350} s={0.9} gap={140} ok={1} err={1} o={S.ease('fail', 12)} />
      <div style={{position: 'absolute', left: LX + 300, top: 370, opacity: S.ease('fail', 12, 4), fontFamily: monoStack(MONO), fontSize: 46, fontWeight: 700, color: R.type}}>Result</div>
      <div style={{position: 'absolute', left: LX + 300, top: 440, width: 500}}>{chip('match', 0, C.violet)}{chip('unwrap', 1, C.blue)}<div style={{height: 14}} />{chip('expect', 2, C.blue)}</div>
    </> : null}
    {S.on('end') ? <>
      <Bell x={930} y={640} s={0.62} swing={swing} o={S.ease('end', 12)} />
      <div style={{position: 'absolute', left: 100, right: 100, top: 820, textAlign: 'center', fontFamily: FONT, fontSize: 46, fontWeight: 800, color: C.text, opacity: S.ease('end', 14, 4)}}>
        Panic for bugs, <span style={{fontFamily: monoStack(MONO), color: R.type}}>Result</span> for everything else,<br />and read the first frame that's yours.
      </div>
    </> : null}
  </>);
};
