// Part 1: "Result".
import React from 'react';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {Fx, Lab} from '../motifs';
import {R, monoStack} from '../palette';
import {NavLights} from '../ship';
import {OPEN} from '../values';

/** A file-handle glyph: a page with a folded corner. */
export const FileGlyph: React.FC<{x: number; y: number; s?: number; o?: number; color?: string}> = ({x, y, s = 1, o = 1, color = C.green}) => (
  <svg width={54 * s} height={66 * s} viewBox="0 0 54 66" style={{position: 'absolute', left: x - 27 * s, top: y - 33 * s, opacity: o, overflow: 'visible'}}>
    <path d="M4 4 H36 L50 18 V62 H4 Z" fill={rgba(color, 0.2)} stroke={color} strokeWidth={4} strokeLinejoin="round" />
    <path d="M36 4 V18 H50" fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round" />
    <path d="M12 30 H40 M12 40 H40 M12 50 H30" stroke={color} strokeWidth={3} strokeLinecap="round" />
  </svg>
);

/** A cargo hold: an open-topped box that a type letter drops into. */
const Hold: React.FC<{x: number; y: number; c: string; letter: string; fill: number; label: string}> = ({x, y, c, letter, fill, label}) => (
  <div style={{position: 'absolute', left: x - 110, top: y, width: 220}}>
    <svg width={220} height={170} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d="M10 20 L30 160 H190 L210 20" fill={rgba(c, 0.08)} stroke={rgba(c, 0.85)} strokeWidth={5} strokeLinejoin="round" />
      <path d="M0 20 H220" stroke={rgba(c, 0.85)} strokeWidth={5} strokeDasharray="12 10" />
    </svg>
    <div style={{position: 'absolute', left: 0, width: 220, top: 40 - (1 - fill) * 140, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 90, fontWeight: 700, color: R.type, opacity: Math.min(1, fill * 2)}}>{letter}</div>
    <div style={{position: 'absolute', left: -40, width: 300, top: 180, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: c, opacity: fill}}>{label}</div>
  </div>
);

// ------------------------------------------------------------------ S0401 Two variants
const RESULT = `enum Result<T, E> {\n    Ok(T),\n    Err(E),\n}`;
export const S0401: React.FC = () => {
  const S = useS();
  const X = 150, Y = 360, s = 50;
  const g = rustGeom(X, Y, s);
  const LX = 1080, LY = 300, ls = 1.3, gap = 260;
  const lampW = 92 * ls, gx = LX + lampW / 2, rx = LX + gap * ls + lampW / 2;
  return (<>
    <H at="enum" color={C.teal}>Result: two variants</H>
    <RustCard x={X} y={Y} s={s} at="enum" code={RESULT} type="enum" typeDur={36} hl={[{line: 1, at: 'ok', color: C.green}, {line: 2, at: 'err', color: C.red}]} />
    {S.on('enum') ? <NavLights x={LX} y={LY} s={ls} gap={gap} ok={S.ease('ok', 12)} err={S.ease('err', 12)} o={S.ease('enum', 14, 20)} /> : null}
    <Svg>
      <Arrow x1={g.colX(11)} y1={g.lineY(1)} x2={gx - 70} y2={LY + 70} at="ok" color={rgba(C.green, 0.8)} w={4} dash head={false} />
      <Arrow x1={g.colX(12)} y1={g.lineY(2)} x2={rx - 70} y2={LY + 110} at="err" color={rgba(C.red, 0.8)} w={4} dash head={false} bend={-40} />
    </Svg>
    <Hold x={gx} y={LY + 250} c={C.green} letter="T" fill={S.ease('t', 18)} label="the value, on success" />
    <Hold x={rx} y={LY + 250} c={C.red} letter="E" fill={S.ease('e', 18)} label="the error, on failure" />
  </>);
};

// ------------------------------------------------------------------ S0402 Opening a file can fail
const OPEN_SRC = `use std::fs::File;\n\nfn main() {\n    let greeting_file_result = File::open("hello.txt");\n}`;
export const S0402: React.FC = () => {
  const S = useS();
  const X = 150, Y = 290, s = 38;
  const g = rustGeom(X, Y, s, 'src/main.rs');
  const c0 = 31, c1 = 31 + 'File::open("hello.txt")'.length; // the call, columns on line 3
  const mist = S.ease('mist', 30);
  const MX = Math.round(g.colX(c0) - 90), MY = Math.round(g.lineTop(3) - 70), MW = Math.round((c1 - c0) * g.cw + 180), MH = Math.round(g.lh + 140);
  return (<>
    <H at="code" color={C.teal}>Opening a file can fail</H>
    <RustCard x={X} y={Y} s={s} at="code" title="src/main.rs" code={OPEN_SRC} hl={[{line: 3, at: 'code', d: 16, color: C.blue, from: c0, to: c1}]} />
    {/* sea mist around the call: from here you can't see whether the file is there */}
    {S.on('mist') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: 0.7 * mist, mixBlendMode: 'screen', filter: 'blur(16px)'}}>
      <Fx x={MX} y={MY} w={MW} h={MH} effects={[fractalNoise({fractalType: 'turbulent-smooth', scale: 140, complexity: 5, evolution: (S.f - S.at('mist')) * 3, offsetX: (S.f - S.at('mist')) * 1.6, contrast: 1.4, brightness: -0.12, seed: 11, amount: 1})]}>
        <div style={{width: '100%', height: '100%', background: '#000'}} />
      </Fx>
    </div> : null}
    {S.on('mist') ? <Lab x={MX + 20} y={MY + MH + 10} s={28} c={C.slate} o={S.ease('mist', 14, 16)}>is hello.txt there? you can't see from here</Lab> : null}
    {S.on('type') ? <>
      <div style={{position: 'absolute', left: X, top: 800, opacity: S.ease('type', 12), fontFamily: monoStack(MONO), fontSize: 46, fontWeight: 700}}>
        <span style={{color: C.dim}}>returns </span><span style={{color: R.type}}>Result</span><span style={{color: R.punct}}>&lt;</span><span style={{color: R.type}}>File</span><span style={{color: R.punct}}>, </span><span style={{color: R.type}}>io</span><span style={{color: R.punct}}>::</span><span style={{color: R.type}}>Error</span><span style={{color: R.punct}}>&gt;</span>
      </div>
      <NavLights x={1360} y={760} s={1.0} gap={170} ok={0.35} err={0.35} o={S.ease('type', 12, 8)} />
      <Lab x={1280} y={930} s={26} c={C.dim} w={480} center o={S.ease('type', 12, 14)}>a file handle, or an I/O error</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 Handle it with match
const MATCH_SRC = `use std::fs::File;

fn main() {
    let greeting_file_result = File::open("hello.txt");

    let greeting_file = match greeting_file_result {
        Ok(file) => file,
        Err(error) => {
            panic!("Problem opening the file: {error:?}");
        }
    };
}`;
export const S0403: React.FC = () => {
  const S = useS();
  const X = 100, Y = 245, s = 26;
  const g = rustGeom(X, Y, s, 'src/main.rs');
  const okOn = S.on('ok') && !S.on('err');
  const slide = S.ease('ok', 26, 14) * (1 - S.lin('err', 6));
  // the handle comes out of Ok(file) (line 6, col 11) and settles into greeting_file (line 5, col 8)
  const ax = g.colX(14), ay = g.lineY(6), bx = g.colX(14), by = g.lineY(5) - 4;
  const hx = ax + (bx - ax) * slide + Math.sin(slide * Math.PI) * 120, hy = ay + (by - ay) * slide;
  const TX = 100, TY = 845, ts = 21;
  const tg = termGeom(TX, TY, ts);
  const t0: string = OPEN[0];
  const iLoc = t0.indexOf('9:13');
  return (<>
    <H at="code" color={C.teal}>Handle it with match</H>
    <RustCard x={X} y={Y} s={s} at="code" title="src/main.rs" code={MATCH_SRC}
      hl={[{line: 6, at: 'ok', out: 'err', color: C.green}, {line: 7, at: 'err', color: C.red}, {line: 8, at: 'err', color: C.red}, {line: 9, at: 'err', color: C.red}, {line: 8, at: 'loc', color: C.gold}]} />
    {S.on('code') ? <div style={{position: 'absolute', left: 1280, top: 330, opacity: S.ease('code', 14, 10)}}>
      <NavLights x={0} y={0} s={1.3} gap={230} ok={okOn ? S.ease('ok', 10) : 0} err={S.on('err') ? S.ease('err', 10) : 0} />
    </div> : null}
    {/* the prelude: Ok and Err without Result:: */}
    {S.on('code') && !S.on('ok') ? <Lab x={1200} y={640} s={28} c={C.dim} w={620} center o={S.ease('code', 14, 30)}>
      <span style={{fontFamily: monoStack(MONO), color: R.type}}>Ok</span>, not <span style={{fontFamily: monoStack(MONO), color: R.type}}>Result::Ok</span>: the prelude brings them into scope
    </Lab> : null}
    {okOn && slide > 0 ? <FileGlyph x={hx} y={hy} s={0.8} /> : null}
    {okOn ? <Lab x={1200} y={640} s={30} c={C.green} w={620} center o={S.ease('ok', 12, 10)}>the file handle, stored in greeting_file</Lab> : null}
    {S.on('err') ? <Lab x={1200} y={640} s={30} c={C.red} w={620} center o={S.ease('err', 12, 6)}>this version panics</Lab> : null}
    <TerminalCard x={TX} y={TY} s={ts} at="err" d={8} title="Terminal · no hello.txt · build output trimmed" lines={[OPEN[0], OPEN[1]]} stagger={5} />
    {S.on('loc') ? <div style={{position: 'absolute', left: tg.colX(iLoc) - 4, top: tg.lineTop(1), width: 4 * tg.cw + 8, height: tg.lh, borderRadius: 6, border: `2px solid ${C.gold}`, background: rgba(C.gold, 0.2), opacity: S.ease('loc', 10)}} /> : null}
  </>);
};
