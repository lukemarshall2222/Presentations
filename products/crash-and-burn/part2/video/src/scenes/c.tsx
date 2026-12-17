// "Where ? works" (slides 2–4) and "main can return Result".
import React from 'react';
import {C, FONT, MONO, H, In, Svg, Arrow, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Illus, Val, Tick, Fx, Question, useGapDim, useAfterGap} from '../motifs';
import {R, monoStack} from '../palette';
import {Walkie} from '../site';
import {E0277, E0277_HEAD2, FIX_RETURN, FIX_MATCH, LAST_FN, CONVERT, CONVERT_OUT, MAIN_RESULT, MAIN_TWO_LINE, ENOENT} from '../code';
import {invert} from '@remotion/effects/invert';

const mono = (t: React.ReactNode, c: string = C.gold) => <span style={{fontFamily: monoStack(MONO), color: c}}>{t}</span>;

// ------------------------------------------------------------------ S0302 Two ways out
export const S0302: React.FC = () => {
  const S = useS();
  const L = E0277.split('\n');
  const text = [L[0], E0277_HEAD2, ...L.slice(1)].join('\n');
  const ms = 15, MW = Math.round(Math.max(...text.split('\n').map(l => l.length)) * ms * 0.6 + 72), MX = Math.round((1920 - MW) / 2), MY = 300;
  const split = S.on('two') ? S.ease('two', 24) : 0;
  const s = 24, AX = 90, BX = 1000, Y = 330;
  const fixIn = S.on('two') ? interpolate(split, [0.55, 1], [0, 1], CL) : 0;
  return (<>
    <H at={0} color={C.green}>Two ways out</H>
    {split < 1 ? [0, 1].map(side => (
      <div key={side} style={{position: 'absolute', inset: 0, clipPath: side === 0 ? `inset(0 ${1920 - (MX + MW / 2)}px 0 0)` : `inset(0 0 0 ${MX + MW / 2}px)`,
        transform: `translateX(${(side === 0 ? -1 : 1) * 380 * split}px) rotate(${(side === 0 ? -1 : 1) * 4 * split}deg)`, opacity: 1 - interpolate(split, [0.4, 1], [0, 1], CL)}}>
        <CompilerMessage x={MX} y={MY} s={ms} at={0} stagger={0} text={text} />
      </div>
    )) : null}
    {S.on('two') ? <>
      <div style={{opacity: fixIn}}>
        <RustCard x={AX} y={Y} s={s} at="two" d={12} title="fix 1 · src/main.rs" code={FIX_RETURN} hl={[{line: 2, at: 'left', from: 10, to: 51, color: C.green}, {line: 4, at: 'left', d: 6, color: C.green}]} />
        <RustCard x={BX} y={Y} s={s} at="two" d={12} title="fix 2 · src/main.rs (for example)" code={FIX_MATCH} hl={[3, 4, 5, 6].map(l => ({line: l, at: 'right', color: C.green}))} />
      </div>
      <Lab x={AX} y={Y + 420} w={850} s={30} c={C.text} o={S.on('left') ? S.ease('left', 12) : 0}>give the function a return type <span style={{color: C.gold, fontFamily: monoStack(MONO)}}>?</span> fits</Lab>
      <Lab x={BX} y={Y + 420} w={850} s={30} c={C.text} o={S.on('right') ? S.ease('right', 12) : 0}>or handle the {mono('Result', C.teal)} right there</Lab>
      <Tick x={AX} y={Y + 480} at="left" d={8} s={46} />
      <Lab x={AX + 60} y={Y + 486} s={26} c={C.green} o={S.on('left') ? S.ease('left', 10, 10) : 0}>compiles</Lab>
      <Tick x={BX} y={Y + 480} at="right" d={8} s={46} />
      <Lab x={BX + 60} y={Y + 486} s={26} c={C.green} o={S.on('right') ? S.ease('right', 10, 10) : 0}>compiles</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 ? on Option (pause)
type Link = {t: string; w: number};
const LINKS: Link[] = [{t: 'text', w: 150}, {t: '.lines()', w: 200}, {t: '.next()?', w: 220}, {t: '.chars()', w: 200}, {t: '.last()', w: 190}];
export const S0303: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.08);
  const after = useAfterGap();
  const X0 = 110, LY = 610, LH = 96, GAP = 54;
  const xs: number[] = []; let x = X0; LINKS.forEach(l => { xs.push(x); x += l.w + GAP; });
  const outX = x + 10;
  // three runs through the chain: [cue, links reached, result, exits sideways at ?]
  const runs = [
    {k: 'hello', input: '"Hello, world\\nHow are you today?"', reach: 5, res: "Some('d')", side: false},
    {k: 'empty', input: '""', reach: 3, res: 'None', side: true},
    {k: 'ans', input: '"\\nhi"', reach: 5, res: 'None', side: false},
  ];
  const cur = [...runs].reverse().find(r => S.on(r.k));
  const step = cur ? S.lin(cur.k, 70, 8) * cur.reach : -1; // how far along the chain the value is
  const litN = cur ? Math.floor(step + 0.0001) : 0;
  const sideP = cur && cur.side ? interpolate(step, [2.6, 3], [0, 1], CL) : 0;
  const done = cur ? step >= cur.reach - 0.001 : false;
  // the value marker: rides along the chain, or drops out sideways at .next()?
  const linkCx = (i: number) => xs[i] + LINKS[i].w / 2;
  const mx = cur ? (cur.side && step > 2.6 ? linkCx(2) : interpolate(Math.min(step, 4.99), [0, 1, 2, 3, 4, 4.99], [xs[0] - 40, linkCx(0), linkCx(1), linkCx(2), linkCx(3), linkCx(4)])) : 0;
  const my = LY + LH / 2 + sideP * 170;
  const rows = runs.filter(r => S.on(r.k) && (r.k !== cur?.k || done));
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <H at="opt" color={C.teal}>{mono('?', C.gold)} on {mono('Option', C.teal)}</H>
      <Lab x={110} y={245} s={30} c={C.text} o={S.on('none') ? S.ease('none', 12) : 0}>{mono('None', C.teal)} returns early;</Lab>
      <Lab x={450} y={245} s={30} c={C.text} o={S.on('some') ? S.ease('some', 12) : 0}>{mono('Some', C.teal)} gives up its value</Lab>
      <RustCard x={110} y={310} s={30} at="fn" code={LAST_FN} />
    </div>
    {/* the chain: five links */}
    {S.on('chain') ? LINKS.map((l, i) => {
      const p = S.ease('chain', 10, i * 5);
      const lit = cur && i < litN + 1 && step >= i - 0.01 && !(cur.side && i > 2);
      const col = i === 2 ? C.gold : C.blue;
      return (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: xs[i], top: LY, width: l.w, height: LH, borderRadius: 48, border: `5px solid ${lit ? col : rgba(C.slate, 0.7)}`, background: lit ? rgba(col, 0.16) : rgba(C.panel2, 0.9), boxShadow: lit ? `0 0 22px ${rgba(col, 0.5)}` : undefined,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: lit ? C.text : C.dim, opacity: p, transform: `scale(${0.8 + 0.2 * p})`}}>{l.t}</div>
          {i < LINKS.length - 1 ? <div style={{position: 'absolute', left: xs[i] + l.w - 14, top: LY + LH / 2 - 9, width: GAP + 28, height: 18, borderRadius: 9, border: `4px solid ${rgba(C.slate, 0.7)}`, opacity: S.ease('chain', 10, i * 5 + 4)}} /> : null}
        </React.Fragment>
      );
    }) : null}
    {cur ? <>
      <Lab x={X0} y={LY - 62} s={28} c={C.gold} mono>{cur.input}</Lab>
      {!done || cur.side ? <div style={{position: 'absolute', left: mx - 16, top: my - 16, width: 32, height: 32, borderRadius: 16, background: C.gold, boxShadow: `0 0 18px ${rgba(C.gold, 0.8)}`}} /> : null}
      {cur.side ? <div style={{position: 'absolute', inset: 0, opacity: dim}}>
        <Svg><line x1={linkCx(2)} y1={LY + LH + 6} x2={linkCx(2)} y2={LY + LH + 6 + 110 * sideP} stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" /></Svg>
        <Lab x={linkCx(2) + 34} y={LY + LH + 90} s={28} c={C.text} o={sideP}>{mono('None', C.teal)}: back to the caller</Lab>
      </div> : null}
      {done && !cur.side ? <div style={{position: 'absolute', left: outX, top: LY + 14, opacity: S.lin(cur.k, 10, 78)}}><Val t={cur.res} color={C.teal} s={40} /></div> : null}
    </> : null}
    {/* results so far */}
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      {rows.map((r, i) => (
        <div key={r.k} style={{position: 'absolute', left: 1290, top: 320 + i * 62, fontFamily: monoStack(MONO), fontSize: 26, color: C.text, whiteSpace: 'pre'}}>
          <span style={{color: C.gold}}>{r.input.length > 12 ? '"Hello, world\\n…"' : r.input}</span><span style={{color: C.dim}}>  →  </span><span style={{color: C.teal}}>{r.res}</span>
        </div>
      ))}
    </div>
    <Question at="q" y={880} w={1000}>What does {mono('last_char_of_first_line("\\nhi")', C.blue)} return?</Question>
    <Ring x={1650} y={850} />
    {after > 0 ? <Lab x={X0} y={LY + LH + 40} s={28} c={C.text} o={after}>first line {mono('""', C.gold)}: it exists, but it's empty; {mono('hi', C.gold)} is never looked at</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 Don't mix them
const Kind: React.FC<{x: number; y: number; type: string; val: string; col: string; fx: number; label?: string}> = ({x, y, type, val, col, fx, label}) => (
  <Fx x={x} y={y} w={640} h={250} effects={fx > 0.01 ? [invert({amount: fx})] : []}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${rgba(col, 0.7)}`, borderTop: `8px solid ${col}`}} />
    <div style={{position: 'absolute', left: 34, top: 30, fontFamily: monoStack(MONO), fontSize: 34, color: C.teal}}>{type}</div>
    <div style={{position: 'absolute', left: 34, top: 110, fontFamily: monoStack(MONO), fontSize: 56, fontWeight: 700, color: C.gold}}>{val}</div>
    {label ? <div style={{position: 'absolute', right: 30, top: 196, fontFamily: monoStack(MONO), fontSize: 28, color: C.blue}}>{label}</div> : null}
  </Fx>
);
export const S0304: React.FC = () => {
  const S = useS();
  const okP = S.on('ok') ? S.ease('ok', 30, 6) : 0, orP = S.on('okor') ? S.ease('okor', 30, 6) : 0;
  const bump = (p: number) => Math.sin(Math.PI * p);
  return (<>
    <H at="mix" color={C.teal}>Don't mix them</H>
    <In at="mix" from="fade">
      <Kind x={170} y={260} col={okP > 0.5 ? C.violet : C.blue} fx={bump(okP)} type={okP > 0.5 ? 'Option<i32>' : 'Result<i32, String>'} val={okP > 0.5 ? 'None' : 'Err("bad")'} label={okP > 0.5 ? 'r.ok()' : undefined} />
      <Kind x={1110} y={260} col={orP > 0.5 ? C.blue : C.violet} fx={bump(orP)} type={orP > 0.5 ? 'Result<i32, &str>' : 'Option<i32>'} val={orP > 0.5 ? 'Err("nothing")' : 'None'} label={orP > 0.5 ? 'o.ok_or("nothing")' : undefined} />
    </In>
    {S.on('no') ? <div style={{position: 'absolute', left: 810, top: 320, width: 300, textAlign: 'center', opacity: S.ease('no', 12) * (1 - (S.on('ok') ? S.lin('ok', 10) : 0))}}>
      <div style={{fontFamily: FONT, fontSize: 70, fontWeight: 900, color: C.red, lineHeight: 1}}>⇄ ✗</div>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 10}}>? won't convert</div>
    </div> : null}
    <Lab x={170} y={530} s={28} c={C.text} o={S.on('ok') ? S.ease('ok', 12, 30) : 0}>{mono('.ok()', C.blue)}: {mono('Result', C.teal)} → {mono('Option', C.teal)}</Lab>
    <Lab x={1110} y={530} s={28} c={C.text} o={S.on('okor') ? S.ease('okor', 12, 30) : 0}>{mono('.ok_or(e)', C.blue)}: {mono('Option', C.teal)} → {mono('Result', C.teal)}</Lab>
    <RustCard x={100} y={630} s={20} at="out" code={CONVERT} title="src/main.rs (for example)" />
    <TerminalCard x={1020} y={660} s={28} w={560} at="out" d={10} cmd="cargo run -q" lines={CONVERT_OUT} stagger={8} />
  </>);
};

// ------------------------------------------------------------------ S0401 Box<dyn Error>
export const S0401: React.FC = () => {
  const S = useS();
  const X = 90, Y = 220, s = 28;
  const base = MAIN_RESULT.split('\n');
  const two = [...base.slice(0, 5), MAIN_TWO_LINE, ...base.slice(5)];
  const stays = S.on('stays');
  const g = rustGeom(X, Y, s, 'x');
  const WX = 1560, WY = 330;
  const anyP = S.on('any') ? S.ease('any', 16) : 0;
  const callers = [{t: 'io::Error', at: 'any', d: 14, y: 320}, {t: 'ParseIntError', at: 'any', d: 30, y: 480}, {t: '…', at: 'any', d: 46, y: 640}];
  const recv = (k: string, d: number) => { const t = S.f - S.at(k, d + 16); return t >= 0 && t < 14 ? 1 - t / 14 : 0; };
  const glow = Math.max(...callers.map(c => S.on(c.at) ? recv(c.at, c.d) : 0), stays ? recv('stays', 20) : 0, 0.15);
  return (<>
    <H at="main" color={C.teal}>{mono('main', C.blue)} can return {mono('Result', C.teal)}</H>
    <RustCard x={X} y={Y} s={s} at="code" title="src/main.rs" code={(stays ? two : base).join('\n')} lineAt={stays ? two.map((_, i) => i === 5 ? 'stays' : undefined) : undefined}
      hl={[{line: 3, at: 'any', from: 24, to: 38, color: C.gold}, ...(stays ? [{line: 5, at: 'stays', d: 6, from: MAIN_TWO_LINE.indexOf('?'), to: MAIN_TWO_LINE.indexOf('?') + 1, color: C.gold}] : [])]} />
    {S.on('any') ? <>
      <Svg><path d={`M${X + 49 * s * 0.6 + 72 + 8},${g.lineY(3)} C${1100},${150} ${1400},${150} ${WX - 6},${WY + 150}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 9" opacity={anyP} /></Svg>
      <div style={{opacity: anyP}}><Walkie x={WX} y={WY} s={1.1} glow={glow} /></div>
      <Lab x={WX - 160} y={WY - 150} w={420} center s={28} c={C.gold} o={anyP} mono>Box&lt;dyn Error&gt;</Lab>
      <Lab x={WX - 160} y={WY - 112} w={420} center s={24} c={C.dim} o={anyP}>any kind of error</Lab>
      <Illus x={WX - 20} y={WY + 310} o={anyP} />
      {callers.map((c, i) => S.on(c.at, c.d) ? (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: 1130, top: c.y + 90, opacity: S.ease(c.at, 12, c.d) * (S.on('now') && i > 0 && !stays ? 0.4 : 1), transform: `rotate(${[-3, 2, -1][i]}deg)`,
            fontFamily: monoStack(MONO), fontSize: 26, color: C.teal, background: rgba(C.red, 0.08), border: `2.5px solid ${rgba(C.red, 0.7)}`, borderRadius: [8, 22, 4][i], padding: '8px 16px', minWidth: 60, textAlign: 'center'}}>{c.t}</div>
          {[0, 1, 2].map(k => {
            const p = interpolate(S.f - S.at(c.at, c.d + 4), [k * 4, k * 4 + 14], [0, 1], CL);
            return p > 0 && p < 1 ? <Svg key={k}><path d={`M${1400 + p * 120},${c.y + 80 - 30 + p * 10} a 40 40 0 0 1 0 60`} fill="none" stroke={C.green} strokeWidth={4} opacity={1 - p} /></Svg> : null;
          })}
        </React.Fragment>
      ) : null)}
    </> : null}
    <Lab x={X} y={Y + 46 + 44 + 9 * s * 1.5 + 30} s={28} c={C.text} o={S.on('now') ? S.ease('now', 12) * (stays ? 0.5 : 1) : 0}>today it only meets an {mono('io::Error', C.teal)}</Lab>
    {stays ? <Lab x={X} y={Y + 46 + 44 + 9 * s * 1.5 + 74} s={28} c={C.gold} o={S.ease('stays', 12, 10)}>a new fallible line: the signature still fits</Lab> : null}
    {stays ? <Svg><Arrow x1={g.colX(33)} y1={g.lineY(5)} x2={1125} y2={570} at="stays" d={14} color={C.gold} w={4} bend={-30} /></Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 Exit status
export const S0402: React.FC = () => {
  const S = useS();
  const warn = {t: 'warning: unused variable: `greeting_file`   (build output trimmed)', c: rgba(C.gold, 0.4)};
  const Status: React.FC<{y: number; at: string; v: string; col: string}> = ({y, at, v, col}) => S.on(at) ? (
    <div style={{position: 'absolute', left: 1500, top: y, opacity: S.ease(at, 12), transform: `scale(${0.8 + 0.2 * S.sp(at)})`, transformOrigin: 'left center'}}>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>exit status</div>
      <div style={{fontFamily: monoStack(MONO), fontSize: 120, fontWeight: 700, color: col, lineHeight: 1}}>{v}</div>
    </div>
  ) : null;
  return (<>
    <H at="rule" color={C.green}>Exit status</H>
    <Lab x={100} y={240} s={30} c={C.text} o={S.ease('rule', 12, 4)}>{mono('Ok(())', C.green)} → status {mono('0', C.green)}      {mono('Err(e)', C.red)} → nonzero</Lab>
    <TerminalCard x={100} y={320} s={22} w={1340} at="run" cmd="cargo run" title="Terminal · no hello.txt" lines={[{...warn, at: 'run', d: 14}, {t: `Error: ${ENOENT}`, at: 'run', d: 20, c: R.termText}, {t: '$ echo $?', at: 'one'}, {t: '1', at: 'one', d: 6, c: C.red}]} />
    <Status y={330} at="one" v="1" col={C.red} />
    <TerminalCard x={100} y={600} s={22} w={1340} at="with" cmd="cargo run -q" title="Terminal · hello.txt present" lines={[{...warn, at: 'with', d: 14}, {t: '$ echo $?', at: 'zero'}, {t: '0', at: 'zero', d: 6, c: C.green}]} />
    <Status y={610} at="zero" v="0" col={C.green} />
    <Lab x={100} y={880} s={28} c={C.dim} o={S.on('term') ? S.ease('term', 12) : 0}>{mono('main', C.blue)} may return any type that implements {mono('std::process::Termination', C.teal)}</Lab>
  </>);
};
