// Part 1: "Different errors, different answers".
import React from 'react';
import {C, FONT, MONO, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {Lab, Question, useGapDim} from '../motifs';
import {R, monoStack} from '../palette';
import {Barometer} from '../ship';

// check/cases/open_kinds/src/main.rs
export const KINDS_SRC = `use std::fs::File;
use std::io::ErrorKind;

fn main() {
    let greeting_file_result = File::open("hello.txt");

    let greeting_file = match greeting_file_result {
        Ok(file) => file,
        Err(error) => match error.kind() {
            ErrorKind::NotFound => match File::create("hello.txt") {
                Ok(fc) => fc,
                Err(e) => panic!("Problem creating the file: {e:?}"),
            },
            _ => {
                panic!("Problem opening the file: {error:?}");
            }
        },
    };
}`;
// check/cases/unwrap_or_else/src/main.rs
export const UOE_SRC = `use std::fs::File;
use std::io::ErrorKind;

fn main() {
    let greeting_file = File::open("hello.txt").unwrap_or_else(|error| {
        if error.kind() == ErrorKind::NotFound {
            File::create("hello.txt").unwrap_or_else(|error| {
                panic!("Problem creating the file: {error:?}");
            })
        } else {
            panic!("Problem opening the file: {error:?}");
        }
    });
}`;

// ------------------------------------------------------------------ S0501 Match on the kind
export const S0501: React.FC = () => {
  const S = useS();
  const X = 90, Y = 235, s = 22;
  const L = KINDS_SRC.split('\n');
  const lineAt = L.map((_, i) => i === 9 ? 'nf' : i >= 10 && i <= 12 ? 'create' : i >= 13 && i <= 15 ? 'other' : undefined);
  // the needle: swings in on {kind}, hunts, and settles on NotFound by {nf}
  const k0 = S.at('kind', 8), k1 = S.at('nf');
  const t = interpolate(S.f, [k0, k1], [0, 1], CL);
  const needle = S.f < k0 ? 0.5 : 0.5 * Math.exp(-4 * t) * Math.cos(t * 9) * (1 - t) + 0 * t;
  const settled = S.on('nf');
  return (<>
    <H at="code" color={C.teal}>Match on the kind</H>
    <RustCard x={X} y={Y} s={s} at="code" title="src/main.rs" code={KINDS_SRC} lineAt={lineAt}
      hl={[{line: 8, at: 'kind', out: 'create', color: C.gold, from: 28, to: 40}, {line: 9, at: 'create', color: C.green}, {line: 10, at: 'create', color: C.green}, {line: 11, at: 'create', color: C.green}, {line: 12, at: 'create', color: C.green},
        {line: 13, at: 'other', out: S.at('other', 50), color: C.red}, {line: 14, at: 'other', out: S.at('other', 50), color: C.red}, {line: 15, at: 'other', out: S.at('other', 50), color: C.red}]} />
    {S.on('kind') ? <Barometer x={1500} y={580} r={235} marks={['NotFound', 'PermissionDenied', '…']} needle={Math.abs(needle)} lit={settled ? 0 : -1} o={S.ease('kind', 14)} /> : null}
    {S.on('kind') ? <Lab x={1240} y={300} s={28} c={C.dim} w={560} center o={S.ease('kind', 12, 6)}>
      <span style={{fontFamily: monoStack(MONO), color: R.fn}}>error.kind()</span>: why it failed
    </Lab> : null}
    {S.on('create') ? <Lab x={1240} y={860} s={30} c={C.green} w={560} center o={S.ease('create', 12)}>not found ⇒ create it</Lab> : null}
    {S.on('other') ? <Lab x={1240} y={910} s={30} c={C.red} w={560} center o={S.ease('other', 12)}>any other kind ⇒ panic</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 No file there (pause)
export const S0502: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.0);
  const TX = 360, TY = 300, ts = 26;
  const tg = termGeom(TX, TY, ts);
  const after = 'Cargo.lock  Cargo.toml  hello.txt  src  target';
  const ih = after.indexOf('hello.txt');
  return (<>
    <H at="q" color={C.teal}>No file there</H>
    <Question at="q" y={560} w={1240}>There is no <span style={{fontFamily: monoStack(MONO), color: R.str}}>hello.txt</span>, and you run the nested-<span style={{fontFamily: monoStack(MONO), color: R.kw}}>match</span> version. What happens?</Question>
    <Ring x={1660} y={620} />
    <TerminalCard x={TX} y={TY} s={ts} at="ls" cmd="ls" lines={[
      'Cargo.lock  Cargo.toml  src  target',
      {t: '$ cargo run', at: 'run', c: C.text},
      {t: 'warning: unused variable: `greeting_file`', at: 'run', d: 12, c: rgba(C.gold, 0.4)},
      {t: '… build output trimmed', at: 'run', d: 16, c: rgba(C.dim, 0.7)},
      {t: '    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.41s', at: 'run', d: 22},
      {t: '     Running `target/debug/error-handling`', at: 'run', d: 27},
      {t: '$ ls', at: 'after', c: C.text},
      {t: after, at: 'after', d: 10},
    ]} />
    {S.on('after', 10) ? <div style={{position: 'absolute', left: tg.colX(ih) - 6, top: tg.lineTop(8), width: 9 * tg.cw + 12, height: tg.lh, borderRadius: 6, background: rgba(C.green, 0.25), border: `2px solid ${C.green}`, transform: `translateX(${(1 - S.ease('after', 14, 10)) * 60}px)`, opacity: S.ease('after', 10, 10)}} /> : null}
    {S.on('run', 30) ? <Lab x={TX} y={tg.lineTop(9) + 40} s={30} c={C.green} o={S.ease('run', 12, 30)}>no panic: it finished normally</Lab> : null}
    {S.on('after', 10) ? <Lab x={TX + 640} y={tg.lineTop(9) + 40} s={30} c={C.green} o={S.ease('after', 12, 18)}>afterwards, hello.txt exists</Lab> : null}
    {void dim}
  </>);
};

// ------------------------------------------------------------------ S0503 Less match
export const S0503: React.FC = () => {
  const S = useS();
  const AX = 70, AY = 260, as = 18;
  const ga = rustGeom(AX, AY, as);
  const L = KINDS_SRC.split('\n');
  const ind = L.map(l => l.trim() ? (l.length - l.trimStart().length) / 4 : -1);
  // fill blank lines with the level above, so the gangway runs on
  for (let i = 0; i < ind.length; i++) if (ind[i] < 0) ind[i] = i > 0 ? ind[i - 1] : 0;
  // the three match keywords, folded one after another on {less}
  const matches = L.map((l, i) => ({i, c: l.indexOf('match')})).filter(m => m.c >= 0);
  const fold = (k: number) => S.ease('less', 14, k * 12);
  const total = matches.reduce((a, _, k) => a + fold(k), 0) / matches.length;
  const base = ga.colX(0) - 14;
  const xs = ind.map(n => base + (ga.colX(n * 4) - 14 - base) * (1 - total));
  let d = `M${xs[0]} ${ga.lineTop(0)}`;
  xs.forEach((x, i) => { d += ` H${x} V${ga.lineTop(i + 1)}`; });
  const leftO = 1 - 0.6 * S.ease('less', 20, 36);
  const BX = 950, BY = 300, bs = 19;
  const gb = rustGeom(BX, BY, bs);
  const UL = UOE_SRC.split('\n');
  const lineAt = UL.map((_, i) => S.at('less', 40 + i * 3));
  const clos = [4, 6].map(i => ({line: i, c: UL[i].indexOf('|error|')}));
  return (<>
    <H at="gang" color={C.teal}>Less match</H>
    <div style={{position: 'absolute', left: 0, top: 0, opacity: leftO}}>
      <RustCard x={AX} y={AY} s={as} at="gang" code={KINDS_SRC} />
      {/* cover each match keyword as it lifts away */}
      {matches.map((m, k) => fold(k) > 0 ? <div key={k} style={{position: 'absolute', left: ga.colX(m.c) - 2, top: ga.lineTop(m.i) + 3, width: 5 * ga.cw + 4, height: ga.lh - 6, background: R.code}} /> : null)}
    </div>
    {matches.map((m, k) => {
      const p = fold(k);
      if (p <= 0 || p >= 1) return null;
      return <div key={k} style={{position: 'absolute', left: ga.colX(m.c), top: ga.lineTop(m.i) - 90 * p, fontFamily: monoStack(MONO), fontSize: as, fontWeight: 700, color: R.kw, opacity: 1 - p, lineHeight: `${ga.lh}px`}}>match</div>;
    })}
    {/* the gangway: the indentation drawn as steps with a rail */}
    {S.on('gang') ? <Svg>
      <path d={d} fill="none" stroke={rgba(C.gold, 0.9 * leftO)} strokeWidth={4} opacity={S.ease('gang', 16)} />
      <path d={d} fill="none" stroke={rgba(C.gold, 0.35 * leftO)} strokeWidth={2} transform="translate(-10 -8)" opacity={S.ease('gang', 16)} />
    </Svg> : null}
    {S.on('gang') ? <Lab x={AX} y={AY + L.length * ga.lh + 60} s={24} c={C.gold} o={S.ease('gang', 12, 10) * leftO}>{total > 0.98 ? 'gangway stowed' : 'three matches deep'}</Lab> : null}
    {S.on('less', 40) ? <RustCard x={BX} y={BY} s={bs} at={S.at('less', 40)} code={UOE_SRC} lineAt={lineAt}
      hl={clos.map(c => ({line: c.line, at: 'closure', color: C.blue, from: c.c, to: c.c + 7}))} /> : null}
    {S.on('closure') ? <Lab x={BX} y={BY + UL.length * gb.lh + 70} s={28} c={C.blue} w={900} o={S.ease('closure', 12)}>
      <span style={{fontFamily: monoStack(MONO)}}>|error| {'{'} … {'}'}</span>: a small function written inline, called only on <span style={{fontFamily: monoStack(MONO), color: R.type}}>Err</span>
    </Lab> : null}
  </>);
};
