// Part 1: "panic!".
import React from 'react';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {lightning} from '@remotion/effects/lightning';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {Fx, Lab, Illus} from '../motifs';
import {R, monoStack} from '../palette';
import {Hull, Crew} from '../ship';
import {CRASH} from '../values';

// ------------------------------------------------------------------ S0201 Two ways to panic
export const S0201: React.FC = () => {
  const S = useS();
  const AX = 870, AY = 500;
  const steps = [['print', 'print'], ['unwind', 'unwind'], ['clean up', 'clean'], ['quit', 'quit']];
  const BX = 1010, BW = 182, BG = 14, BY = 440;
  const glow = S.ease('two', 12, 22);
  return (<>
    <H at="two" color={C.red}>Two ways to panic</H>
    {/* the two triggers (for example) */}
    {S.on('two') ? <>
      <div style={{position: 'absolute', left: 130, top: 330, opacity: S.ease('two', 12), transform: `translateX(${(1 - S.ease('two', 12)) * -30}px)`}}>
        <Lab x={0} y={0} s={26} c={C.dim} style={{position: 'relative', marginBottom: 10}}>your code does something that panics</Lab>
        <div style={{fontFamily: monoStack(MONO), fontSize: 40, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderRadius: 14, padding: '14px 26px', whiteSpace: 'pre', display: 'inline-block'}}>
          <span style={{color: R.ident}}>v</span><span style={{color: R.punct}}>[</span><span style={{color: R.val}}>99</span><span style={{color: R.punct}}>];</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 130, top: 580, opacity: S.ease('two', 12, 8), transform: `translateX(${(1 - S.ease('two', 12, 8)) * -30}px)`}}>
        <Lab x={0} y={0} s={26} c={C.dim} style={{position: 'relative', marginBottom: 10}}>you call the macro yourself</Lab>
        <div style={{fontFamily: monoStack(MONO), fontSize: 40, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderRadius: 14, padding: '14px 26px', whiteSpace: 'pre', display: 'inline-block'}}>
          <span style={{color: R.fn}}>panic!</span><span style={{color: R.punct}}>(</span><span style={{color: R.str}}>"crash and burn"</span><span style={{color: R.punct}}>);</span>
        </div>
      </div>
      <Illus x={130} y={780} t="for example" o={0.8 * S.ease('two', 12, 10)} />
    </> : null}
    <Svg>
      <Arrow x1={380} y1={440} x2={AX - 52} y2={AY - 16} at="two" d={12} color={C.red} w={5} bend={-30} />
      <Arrow x1={720} y1={690} x2={AX - 50} y2={AY + 22} at="two" d={18} color={C.red} w={5} bend={30} />
      <Arrow x1={AX + 54} y1={AY} x2={BX - 8} y2={AY} at="seq" color={C.red} w={5} />
    </Svg>
    {S.on('two', 18) ? <div style={{position: 'absolute', left: AX - 46, top: AY - 46, width: 92, height: 92, borderRadius: 46, background: rgba(C.red, 0.25 + 0.6 * glow), boxShadow: `0 0 ${50 * glow}px ${16 * glow}px ${rgba(C.red, 0.5)}`, border: `4px solid ${C.red}`, transform: `scale(${S.sp('two', 18)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 52, color: C.text}}>!</div> : null}
    <Lab x={AX - 80} y={AY + 66} w={160} center s={26} c={C.red} o={S.ease('two', 12, 22)}>a panic</Lab>
    {/* the shutdown sequence */}
    {S.on('seq') ? <Lab x={BX} y={BY - 60} s={28} c={C.dim} o={S.ease('seq', 12)}>by default</Lab> : null}
    {steps.map(([t, cue], k) => {
      if (!S.on('seq')) return null;
      const lit = S.ease(cue, 10);
      return (
        <div key={k} style={{position: 'absolute', left: BX + k * (BW + BG), top: BY, width: BW, height: 120, borderRadius: 16, boxSizing: 'border-box', opacity: S.ease('seq', 10, k * 3),
          background: lit > 0 ? rgba(C.red, 0.12 + 0.2 * lit) : rgba(C.panel2, 0.9), border: `3px solid ${lit > 0 ? rgba(C.red, 0.4 + 0.6 * lit) : C.line}`, boxShadow: lit > 0 ? `0 0 ${24 * lit}px ${rgba(C.red, 0.35 * lit)}` : undefined,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
          <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: lit > 0 ? C.red : C.dim}}>{k + 1}</div>
          <div style={{fontSize: 34, fontWeight: 800, color: lit > 0 ? C.text : C.dim}}>{t}</div>
        </div>
      );
    })}
  </>);
};

// ------------------------------------------------------------------ S0202 Unwinding, or aborting
const DECKS = ['c()', 'b()', 'a()', 'main()'];
const TOML = `[profile.release]\npanic = 'abort'`;
export const S0202: React.FC = () => {
  const S = useS();
  const rowH = 70, HW = 520;
  // unwinding: a crew marker musters off each deck in turn, top first; each deck dims once cleared
  const cleared = (k: number) => S.ease('walk', 12, 14 + k * 16);
  const leaving = (k: number) => S.ease('walk', 12, 6 + k * 16);
  const LX = 120, RX = 1010, Y = 300;
  const tv = S.lin('abort', 22, 4);
  const showFx = S.on('abort');
  const decks = (dim: (k: number) => number) => DECKS.map((d, k) => ({label: d, tone: 1 - 0.65 * dim(k)}));
  return (<>
    <H at="walk" color={C.red}>Unwinding, or aborting</H>
    <Lab x={LX} y={Y - 52} s={28} c={C.green} o={S.ease('walk', 12)}>unwind: clean up every level</Lab>
    {S.on('walk') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('walk', 12)}}>
      <Hull x={LX} y={Y} w={HW} rowH={rowH} rows={decks(cleared)} num={false} s={28} />
      {DECKS.map((d, k) => {
        const l = leaving(k);
        return <Crew key={k} x={LX + 420 + 220 * l} y={Y + k * rowH + rowH - 8 - 60 * l} s={0.62} o={1 - S.lin('walk', 8, 22 + k * 16)} />;
      })}
      <Illus x={LX + 300} y={Y + 4 * rowH + 50} t="illustration" o={0.75} />
    </div> : null}
    <Lab x={RX} y={Y - 52} s={28} c={C.red} o={S.ease('abort', 12)}>abort: end at once, no cleanup</Lab>
    {showFx ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('abort', 10)}}>
      <Fx x={RX - 20} y={Y - 40} w={HW + 150} h={4 * rowH + 100} effects={[tvSignalOff({amount: tv})]}>
        <Hull x={20} y={40} w={HW} rowH={rowH} rows={decks(() => 0)} num={false} s={28} />
        {DECKS.map((d, k) => <Crew key={k} x={20 + 420} y={40 + k * rowH + rowH - 8} s={0.62} />)}
      </Fx>
    </div> : null}
    {/* Cargo.toml and the release run */}
    <RustCard x={LX} y={730} s={30} at="toml" title="Cargo.toml" code={TOML} type="toml" typeDur={26} />
    <TerminalCard x={760} y={660} s={22} at="run" cmd="cargo run --release" lines={[
      {t: '… build output trimmed', c: C.dim},
      "thread 'main' (47780139) panicked at src/main.rs:2:5:",
      'crash and burn',
      'note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace',
      {t: '$ echo $?', at: 'sig', c: C.text},
      {t: '134', at: 'sig', d: 8, c: C.red},
    ]} />
    {S.on('sig', 12) ? <div style={{position: 'absolute', left: 120, top: 928, width: 620, opacity: S.ease('sig', 12, 12), fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.red, lineHeight: 1.3}}>
      134 = 128 + signal 6 (<span style={{fontFamily: monoStack(MONO)}}>SIGABRT</span>)<br /><span style={{color: C.dim}}>not exit code 101</span>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 Crash and burn
const CRASH_SRC = `fn main() {\n    panic!("crash and burn");\n}`;
const CRASH_OUT = [{t: '… build output trimmed', c: C.dim}, ...CRASH];
export const S0203: React.FC = () => {
  const S = useS();
  const CX = 200, CY = 300, s = 40;
  const g = rustGeom(CX, CY, s, 'src/main.rs');
  const TX = 140, TY = 610, ts = 28;
  const tg = termGeom(TX, TY, ts);
  const strike = S.on('panic') && !S.on('panic', 16);
  const bolt = interpolate(S.f, [S.at('panic'), S.at('panic', 3), S.at('panic', 12), S.at('panic', 16)], [0, 1, 0.8, 0], CL);
  // the panic! call sits on line 1 (0-based), columns 4..9
  const px = g.colX(4) + 3 * g.cw, py = g.lineY(1);
  const FXX = CX - 40, FXY = 120, FXW = 900, FXH = 480;
  const lineLit = S.ease('line', 10), colLit = S.ease('col', 10);
  const tl: string = CRASH[0];
  const i25 = tl.indexOf('2:5'), iTid = tl.indexOf('(45050861)');
  return (<>
    <H at="code" color={C.red}>Crash and burn</H>
    {strike ? (
      <Fx x={FXX} y={FXY} w={FXW} h={FXH} effects={[lightning({lightningType: 'strike', origin: [(px - FXX + 260) / FXW, 0], direction: [(px - FXX) / FXW, (py - FXY) / FXH], coreColor: '#ffffff', glowColor: C.gold, glowRadius: 40, glowOpacity: 0.9 * bolt, coreOpacity: bolt, coreRadius: 4, seed: Math.floor((S.f - S.at('panic')) / 3), conductivityState: 7 + Math.floor((S.f - S.at('panic')) / 3)})]}>
        <RustCard x={CX - FXX} y={CY - FXY} s={s} at={0} title="src/main.rs" code={CRASH_SRC} />
      </Fx>
    ) : (
      <RustCard x={CX} y={CY} s={s} at="code" title="src/main.rs" code={CRASH_SRC} hl={[{line: 1, at: 'line', color: C.gold}]} />
    )}
    {/* the gutter: line numbers beside the card */}
    {S.on('code') ? [1, 2, 3].map(n => (
      <div key={n} style={{position: 'absolute', left: CX - 70, top: g.lineTop(n - 1), height: g.lh, lineHeight: `${g.lh}px`, width: 50, textAlign: 'right', fontFamily: monoStack(MONO), fontSize: s * 0.8,
        color: n === 2 && lineLit > 0 ? C.gold : rgba(C.dim, 0.6), fontWeight: n === 2 && lineLit > 0 ? 700 : 400, opacity: S.ease('code', 12)}}>{n}</div>
    )) : null}
    {/* the caret on column 5 */}
    {S.on('col') ? <div style={{position: 'absolute', left: g.colX(4) - 2, top: g.lineTop(1) + g.lh - 6 - (1 - colLit) * 40, width: g.cw + 4, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, color: C.gold, opacity: colLit}}>^</div> : null}
    {S.on('col') ? <Lab x={g.colX(4) + g.cw + 18} y={g.lineTop(1) + g.lh + 4} s={26} c={C.gold} o={colLit}>character 5</Lab> : null}
    <TerminalCard x={TX} y={TY} s={ts} at="panic" lines={CRASH_OUT} stagger={4} />
    {/* 2:5 glows; the thread id gets its tag */}
    {S.on('line') ? <div style={{position: 'absolute', left: tg.colX(i25) - 4, top: tg.lineTop(2), width: 3 * tg.cw + 8, height: tg.lh, borderRadius: 6, background: rgba(C.gold, 0.25 * lineLit + 0.1 * colLit), border: `2px solid ${rgba(C.gold, lineLit)}`}} /> : null}
    {S.on('tid') ? <>
      <div style={{position: 'absolute', left: tg.colX(iTid) - 4, top: tg.lineTop(2), width: 10 * tg.cw + 8, height: tg.lh, borderRadius: 6, border: `2px dashed ${rgba(C.dim, S.ease('tid', 10))}`}} />
      <Lab x={tg.colX(iTid)} y={tg.lineTop(5) + 30} s={24} c={C.dim} o={S.ease('tid', 10)}>↑ thread id · yours will differ</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0204 Sometimes it's not your line
const MAIN = `mod gauge;\n\nfn main() {\n    let level = gauge::read(&[]);\n    println!("{level}");\n}`;
const GAUGE = `pub fn read(samples: &[u32]) -> u32 {\n    if samples.is_empty() {\n        panic!("no samples");\n    }\n    samples[0]\n}`;
export const S0204: React.FC = () => {
  const S = useS();
  const AX = 110, AY = 390, s = 28;
  const BX = 960, BY = 390;
  const ga = rustGeom(AX, AY, s, 'src/main.rs');
  const gb = rustGeom(BX, BY, s, 'src/gauge.rs');
  const jump = S.ease('called', 26);
  const ownGlow = S.ease('notyours', 14);
  // the location label rides on the arrow's tip
  const from = {x: ga.colX(16), y: ga.lineY(3)};
  const to = {x: gb.colX(8) + 3 * gb.cw, y: gb.lineY(2)};
  const tipX = from.x + (to.x - from.x) * jump, tipY = from.y + (to.y - from.y) * jump - Math.sin(jump * Math.PI) * 120;
  // the location chip rides above the cards, lifting as it jumps from one file to the other
  const cx = AX + 260 + (BX + 220 - AX - 260) * jump, cy = 280 - Math.sin(jump * Math.PI) * 30;
  const loc = jump < 0.5 ? 'src/main.rs' : 'src/gauge.rs:3:9';
  return (<>
    <H at="here" color={C.red} sub="the location is where panic! really is">Sometimes it isn't your line</H>
    <RustCard x={AX} y={AY} s={s} at="here" title="src/main.rs" code={MAIN} hl={[{line: 3, at: 'notyours', color: C.gold}]} />
    <Lab x={AX} y={AY - 44} s={22} c={C.blue} o={S.ease('here', 12)}>your code</Lab>
    <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('called', 14) * 0.62 + 0.08 * S.ease('here', 12)}}>
      <RustCard x={BX} y={BY} s={s} at={0} title="src/gauge.rs" code={GAUGE} border={C.slate} style={{filter: 'grayscale(0.85)'}} hl={[{line: 2, at: 'called', d: 22, color: C.red}]} />
    </div>
    <Lab x={BX} y={BY - 44} s={22} c={C.dim} o={S.ease('called', 14)}>code your code called</Lab>
    {S.on('here') ? <div style={{position: 'absolute', left: cx, top: cy, opacity: S.ease('here', 12)}}>
      <div style={{fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 8, padding: '4px 12px', whiteSpace: 'nowrap'}}>panicked at {loc}</div>
    </div> : null}
    {S.on('here') ? <Svg><line x1={cx + 40} y1={cy + 40} x2={tipX} y2={tipY} stroke={C.gold} strokeWidth={4} opacity={S.ease('here', 12)} /><circle cx={tipX} cy={tipY} r={8} fill={C.gold} opacity={S.ease('here', 12)} /></Svg> : null}
    {S.on('notyours') ? <div style={{position: 'absolute', left: ga.colX(4) - 10, top: ga.lineTop(3) - 4, width: 25 * ga.cw + 20, height: ga.lh + 8, borderRadius: 10, boxShadow: `0 0 ${30 * ownGlow}px ${rgba(C.gold, 0.45 * ownGlow)}`}} /> : null}
    <TerminalCard x={AX} y={800} s={24} at="called" d={24} lines={["thread 'main' (47779119) panicked at src/gauge.rs:3:9:", 'no samples']} stagger={4} />
  </>);
};
