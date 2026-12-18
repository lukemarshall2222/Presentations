// "Macros by example".
import React from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {wave} from '@remotion/effects/wave';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL, Arrow, Ring} from '../kit';
import {Illus, Lab, Fx, Question, useGapDim, Tick} from '../motifs';
import {RustCard, rustGeom, TerminalCard, CompilerMessage, paintRust, ADV, msgGeom} from '../rustkit';
import {R} from '../palette';
import {BenchTop, Plate, Clamp, Chips, BrassTag, mono, lerp, smooth, cl01, BRASS, BRASS_D, BRASS_L, STEEL, STEEL_D, STEEL_L, useUid} from '../world';
import {MATCH_ILL, MACRO_ILL, VEC_DEF, PATTERN_LINE, CALL123, VEC_BODY, VEC_EXPAND, VEC_OUT1, VEC_OUT2, NO_RULE_CALL, NO_RULE_ERR} from '../code';

const ML = (code: string) => code.split('\n');
/** A run of mono text drawn character by character at a fixed advance, so parts can be boxed exactly. */
const Mono: React.FC<{x: number; y: number; s: number; t: string; color?: (i: number) => string | undefined; hide?: (i: number) => boolean; o?: number}> = ({x, y, s, t, color, hide, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, height: s * 1.5, opacity: o, fontFamily: mono, fontSize: s, fontWeight: 700, whiteSpace: 'pre', lineHeight: `${s * 1.5}px`}}>
    {[...t].map((ch, i) => <span key={i} style={{display: 'inline-block', width: s * ADV, textAlign: 'center', color: hide?.(i) ? 'transparent' : color?.(i) ?? C.text}}>{ch}</span>)}
  </div>
);
/** A soft box behind columns a..b of a Mono run. */
const ColBox: React.FC<{x: number; y: number; s: number; a: number; b: number; c: string; p: number; pad?: number}> = ({x, y, s, a, b, c, p, pad = 6}) => p <= 0 ? null : (
  <div style={{position: 'absolute', left: x + a * s * ADV - pad, top: y - 2, width: (b - a) * s * ADV + 2 * pad, height: s * 1.5 + 4, borderRadius: 10, background: rgba(c, 0.2 * p), border: `3px solid ${rgba(c, 0.9 * p)}`, boxSizing: 'border-box'}} />
);

// ------------------------------------------------------------------ S0201 A match on code
const S1 = 36, LX1 = 150, RX1 = 880, CY1 = 480;
const CALL = 'vec![1, 2, 3]', NUMS = [5, 8, 11];
export const S0201: React.FC = () => {
  const S = useS();
  const gm = rustGeom(LX1, CY1, S1), gr = rustGeom(RX1, CY1, S1);
  const mac = ML(MACRO_ILL);
  const codeAt = mac[2].indexOf('{ … }');
  // the call over the macro: numbers on their own layer, so only they pixelate
  const CS = 52, cw = CS * ADV, callW = CALL.length * cw, callX = RX1 + 160, callY = 290;
  const sweep = S.lin('struct', 46, 4);
  const front = lerp(-0.12, 1.08, sweep);
  const valIn = S.on('val') ? S.sp('val') : 0, callIn = S.on('code') ? S.sp('code') : 0;
  return (<>
    <H at={0} color={C.blue}>A match on code</H>
    <RustCard code={MACRO_ILL} x={RX1} y={CY1} s={S1} at="decl" border={C.blue}
      hl={[{line: 1, at: 'code', d: 22, out: 'code', color: C.red, from: 4, to: 6}, {line: 2, at: 'code', d: 40, color: C.green, from: 4, to: 22},
        {line: 2, at: 'repl', color: C.gold, from: codeAt, to: codeAt + 5}]} />
    <Lab x={RX1} y={CY1 + 44 + 4 * S1 * 1.5 + 16} s={26} c={C.dim} o={S.ease('decl', 14, 10)}>a declarative macro: compares code</Lab>
    <RustCard code={MATCH_ILL} x={LX1} y={CY1} s={S1} at="match" border={C.slate}
      hl={[{line: 1, at: 'arm', out: 'code', color: C.red, from: 4, to: 5}, {line: 2, at: 'arm', d: 16, color: C.green, from: 4, to: 5}]} />
    <Lab x={LX1} y={CY1 + 44 + 4 * S1 * 1.5 + 16} s={26} c={C.dim} o={S.ease('match', 14, 10)}>a match: compares a value</Lab>
    {S.on('arm', 4) ? <Tick x={LX1 + 440} y={gm.lineTop(1) + 4} at="arm" d={4} s={36} cross /> : null}
    {S.on('arm', 20) ? <Tick x={LX1 + 440} y={gm.lineTop(2) + 4} at="arm" d={20} s={36} /> : null}
    {S.on('code', 26) ? <Tick x={RX1 + 790} y={gr.lineTop(1) + 4} at="code" d={26} s={36} cross /> : null}
    {S.on('code', 44) ? <Tick x={RX1 + 790} y={gr.lineTop(2) + 4} at="code" d={44} s={36} /> : null}
    {/* the value a match looks at */}
    {valIn > 0 ? <div style={{position: 'absolute', left: LX1 + 90, top: 290 - (1 - valIn) * 40, opacity: Math.min(1, valIn * 1.5), display: 'flex', alignItems: 'center', gap: 16, fontFamily: mono, fontSize: 52, fontWeight: 700}}>
      <span style={{color: C.text}}>n =</span><span style={{color: R.val, background: rgba(C.gold, 0.12), border: `3px solid ${rgba(C.gold, 0.7)}`, borderRadius: 12, padding: '0 18px'}}>3</span>
    </div> : null}
    {/* the code a macro looks at */}
    {callIn > 0 ? <div style={{position: 'absolute', left: 0, top: -(1 - callIn) * 40, width: 1920, height: 1080, opacity: Math.min(1, callIn * 1.5)}}>
      <Mono x={callX} y={callY} s={CS} t={CALL} color={i => /[a-z!]/.test(CALL[i]) ? R.fn : R.punct} hide={i => NUMS.includes(i)} />
      <Fx x={callX - 20} y={callY - 20} w={callW + 40} h={CS * 1.5 + 40} effects={[linearProgressivePixelate({start: [front, 0.5], end: [front + 0.05, 0.5], startBlockSize: 22, endBlockSize: 1, disabled: sweep <= 0})]}>
        <Mono x={20} y={20} s={CS} t={CALL} color={() => R.val} hide={i => !NUMS.includes(i)} />
      </Fx>
    </div> : null}
    {/* what's left: the shape */}
    <Lab x={callX - 140} y={callY + CS * 1.5 + 12} w={callW + 280} center s={28} c={C.teal} o={S.ease('struct', 14, 40)}>expression , expression , expression</Lab>
    {/* the matching arm's code replaces the call */}
    <Svg><Arrow x1={gr.colX(codeAt + 2.5)} y1={gr.lineTop(2) - 4} x2={callX + callW + 30} y2={callY + 40} at="repl" d={8} bend={60} color={C.gold} w={4} /></Svg>
    <Lab x={callX + callW + 60} y={callY + 30} s={26} c={C.gold} o={S.ease('repl', 14, 18)}>replaces the call</Lab>
    <Illus x={1690} y={196} o={S.ease('decl', 14)} />
  </>);
};

// ------------------------------------------------------------------ S0202 A small vec
const VS = 26, PLX = 130, PLY = 214, PLW = 860, PLH = 600, EN = {x: 40, y: 40}; // enamel panel inside the plate
const VLINES = ML(VEC_DEF);
export const S0202: React.FC = () => {
  const S = useS();
  const lh = VS * 1.5, cw = VS * ADV;
  // when each line is engraved: line 0 on "macro export", 1 on "macro rules", 2 on "one arm", the rest on "the code to write"
  const lineStart = (i: number) => i === 0 ? S.at('mx') : i === 1 ? S.at('mr') : i === 2 ? S.at('arm', -10) : S.at('code', (i - 3) * 7);
  const cutDur = (i: number) => Math.max(8, VLINES[i].length * 0.7);
  const ox = PLX + EN.x + 26, oy = PLY + EN.y + 22;
  // the cutter: wherever the newest line is being cut
  let cut: [number, number] | null = null;
  VLINES.forEach((l, i) => { const t = (S.f - lineStart(i)) / cutDur(i); if (t >= 0 && t < 1) { const n = l.length, c0 = l.search(/\S/); cut = [ox + (c0 + (n - c0) * t) * cw, oy + (i + 0.5) * lh]; } });
  // "anything else": a stylus follows a path the arm doesn't have, and slips off the plate
  const slip = S.lin('else', 40, 4);
  // it starts past the end of the arm's line and runs down the empty right side, so the pen never lies on code
  const sPts: [number, number][] = [[ox + 29 * cw, oy + 2.5 * lh], [ox + 36 * cw, oy + 2.5 * lh], [ox + 40 * cw, oy + 2.8 * lh], [ox + 45 * cw, oy + 7 * lh], [ox + 48 * cw, PLY + PLH + 50]];
  const segAt = (t: number): [number, number] => { const k = Math.min(sPts.length - 2, Math.floor(t * (sPts.length - 1))), u = t * (sPts.length - 1) - k; return [lerp(sPts[k][0], sPts[k + 1][0], u), lerp(sPts[k][1], sPts[k + 1][1], u)]; };
  const tip = segAt(smooth(slip));
  const scratch = Array.from({length: 40}, (_, i) => segAt(smooth(slip) * i / 39));
  const hlBox = (line: number, a: number, b: number, c: string, p: number) => p <= 0 ? null : <div style={{position: 'absolute', left: ox + a * cw - 6, top: oy + line * lh, width: (b - a) * cw + 12, height: lh, borderRadius: 8, background: rgba(c, 0.2 * p), border: `2.5px solid ${rgba(c, 0.85 * p)}`, boxSizing: 'border-box'}} />;
  const pat = S.ease('pat', 10), arr = S.ease('arrow', 10), code = S.ease('code', 10);
  const armEnd = VLINES[2].indexOf('=>');
  const note = (cue: string, out: string | null) => S.ease(cue, 14) * (out ? 1 - S.lin(out, 12) : 1);
  return (<>
    <Svg><BenchTop /></Svg>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 175, background: 'linear-gradient(rgba(22,24,29,0.92), rgba(22,24,29,0.0))'}} />
    <H at={0} color={C.blue}>A small vec</H>
    <Svg>
      <Plate x={PLX} y={PLY} w={PLW} h={PLH} tone="brass">
        <rect x={EN.x} y={EN.y} width={PLW - 2 * EN.x} height={PLH - 2 * EN.y} rx={10} fill="#191b22" stroke={BRASS_D} strokeWidth={4} />
        <rect x={EN.x + 4} y={EN.y + 4} width={PLW - 2 * EN.x - 8} height={6} rx={3} fill="#000" opacity={0.45} />
      </Plate>
      <Clamp x={PLX - 4} y={PLY + 140} dir={1} />
      <Clamp x={PLX - 4} y={PLY + PLH - 140} dir={1} />
    </Svg>
    {hlBox(2, 4, armEnd - 1, C.teal, pat)}
    {hlBox(2, armEnd, armEnd + 2, C.gold, arr)}
    {code > 0 ? <div style={{position: 'absolute', left: ox + 4 * cw - 8, top: oy + 2.98 * lh, width: (43 - 4) * cw + 16, height: 7 * lh, borderRadius: 8, background: rgba(C.violet, 0.12 * code), border: `2.5px solid ${rgba(C.violet, 0.8 * code)}`, boxSizing: 'border-box'}} /> : null}
    {VLINES.map((l, i) => {
      const t = cl01((S.f - lineStart(i)) / cutDur(i));
      if (t <= 0) return null;
      const c0 = l.search(/\S/), shown = c0 + (l.length - c0) * t;
      return <div key={i} style={{position: 'absolute', left: ox, top: oy + i * lh, height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: VS, whiteSpace: 'pre', color: R.ident,
        clipPath: `inset(0 ${Math.max(0, (l.length - shown) * cw)}px 0 0)`, textShadow: '0 1px 0 rgba(255,255,255,0.12), 0 -1px 0 rgba(0,0,0,0.8)'}}>{paintRust(l)}</div>;
    })}
    <Svg>
      {cut ? <><circle cx={cut[0]} cy={cut[1]} r={9} fill={BRASS_L} opacity={0.9} /><circle cx={cut[0]} cy={cut[1]} r={18} fill={BRASS_L} opacity={0.25} /><Chips x={cut[0]} y={cut[1]} t={S.f} n={7} /></> : null}
      {slip > 0 ? <>
        <path d={'M' + scratch.map(p => p.join(',')).join(' L')} stroke="#f4efe0" strokeWidth={2.4} fill="none" opacity={0.75 * (1 - S.lin('else', 16, 64))} />
        <path d={'M' + scratch.map(p => p.join(',')).join(' L')} stroke={C.red} strokeWidth={1.2} fill="none" opacity={0.6 * (1 - S.lin('else', 16, 64))} transform="translate(1,2)" />
        {/* the stylus, seen from above: a steel pen pointing at its tip */}
        <g transform={`translate(${tip[0]},${tip[1]}) rotate(-35)`} opacity={1 - S.lin('else', 12, 60)}>
          <rect x={6} y={-9} width={130} height={18} rx={8} fill="#000" opacity={0.35} transform="translate(8,10)" />
          <path d="M0,0 L22,-7 L22,7 Z" fill={STEEL_D} />
          <rect x={22} y={-9} width={112} height={18} rx={8} fill={STEEL} /><rect x={22} y={-9} width={112} height={6} rx={3} fill={STEEL_L} opacity={0.6} />
          <rect x={70} y={-11} width={24} height={22} rx={4} fill={BRASS} />
        </g>
      </> : null}
    </Svg>
    {/* notes, at most a few at a time */}
    <Lab x={1040} y={oy - 4} s={28} c={C.orange} o={note('avail', 'arm')}>#[macro_export]</Lab>
    <Lab x={1040} y={oy + 36} w={760} s={26} c={C.text} o={note('avail', 'arm')}>usable by any code that brings this crate into scope</Lab>
    <Lab x={1040} y={oy + lh + 100} s={28} c={C.blue} o={note('mr', 'arm')}>macro_rules! vec</Lab>
    <Lab x={1040} y={oy + lh + 140} w={760} s={26} c={C.text} o={note('mr', 'arm')}>the name, without the exclamation mark</Lab>
    <Lab x={1040} y={oy + 2 * lh - 6} s={30} c={C.text} o={S.ease('arm', 14)}>one arm:</Lab>
    <Lab x={1040} y={oy + 2 * lh + 40} s={28} c={C.teal} o={pat}>a pattern</Lab>
    <Lab x={1260} y={oy + 2 * lh + 40} s={28} c={C.gold} o={arr}>an arrow</Lab>
    <Lab x={1460} y={oy + 2 * lh + 40} s={28} c={C.violet} o={code}>the code to write</Lab>
    <Lab x={1040} y={oy + 6 * lh} w={760} s={28} c={C.red} o={S.ease('else', 14, 30)}>no other way to call it: anything else is an error</Lab>
    <Lab x={1040} y={oy + 9 * lh} w={760} s={26} c={C.dim} o={S.ease('real', 14)}>the real vec! also reserves memory up front; left out here</Lab>
  </>);
};

// ------------------------------------------------------------------ S0203 Reading the pattern
const PAT = PATTERN_LINE.slice(0, PATTERN_LINE.indexOf(' =>'));   // ( $( $x:expr ),* )
const PS = 72, PW = PAT.length * PS * ADV, PX3 = 960 - PW / 2, PY3 = 460;
const CS3 = 52, CALL3 = CALL123.slice(CALL123.indexOf('vec!'), CALL123.indexOf(';'));    // vec![1, 2, 3]
const CW3 = CALL3.length * CS3 * ADV, CX3 = 960 - CW3 / 2, CY3 = 250;
const TAGX = [660, 960, 1260];
export const S0203: React.FC = () => {
  const S = useS();
  const pi = (ch: string, from = 0) => PAT.indexOf(ch, from);
  const ci = (ch: string, from = 0) => CALL3.indexOf(ch, from);
  // parts of the pattern and of the call, lit in the same colour
  const outer = S.ease('outer', 12), dollar = S.ease('dollar', 12), rep = S.ease('rep', 12), x = S.ease('x', 12), comma = S.ease('comma', 12), star = S.ease('star', 12);
  const nums = [ci('1'), ci('2'), ci('3')], commas = [ci(','), ci(',', ci(',') + 1)];
  const xEach = (k: number) => S.ease('x', 10, 24 + k * 14);
  const count = S.on('star') ? Math.min(3, 1 + Math.floor((S.f - S.at('star', 18)) / 14) + 0) : 0;
  const pc = (i: number) => {
    const ch = PAT[i];
    if (ch === '$') return R.kw;
    if (i >= pi('$x') + 1 && i < pi(':')) return R.ident;
    if (PAT.slice(pi(':') + 1, pi(':') + 5).length && i > pi(':') && i <= pi(':') + 4) return R.type;
    return R.punct;
  };
  return (<>
    <H at={0} color={C.blue}>Reading the pattern</H>
    {/* the call, above: its parts underlined in the matching colours */}
    {[{a: ci('['), c: C.gold, p: outer}, {a: ci(']'), c: C.gold, p: outer},
      ...nums.map((n, k) => ({a: n, c: S.on('x', 24 + k * 14) ? C.blue : C.violet, p: Math.max(S.ease('times', 10, k * 12), xEach(k))})),
      ...commas.map((n, k) => ({a: n, c: C.orange, p: S.ease('comma', 10, 12 + k * 10)}))].map((u, k) => u.p > 0 ?
      <div key={k} style={{position: 'absolute', left: CX3 + u.a * CS3 * ADV + 4, top: CY3 + CS3 * 1.5 + 2, width: (CS3 * ADV - 8) * u.p, height: 7, borderRadius: 4, background: u.c}} /> : null)}
    <Mono x={CX3} y={CY3} s={CS3} t={CALL3} color={i => /[a-z!]/.test(CALL3[i]) ? R.fn : /\d/.test(CALL3[i]) ? R.val : R.punct} />
    <Lab x={CX3 - 230} y={CY3 + 14} s={26} c={C.dim}>the call</Lab>
    {/* the pattern, very large */}
    <ColBox x={PX3} y={PY3} s={PS} a={0} b={1} c={C.gold} p={outer} pad={-2} />
    <ColBox x={PX3} y={PY3} s={PS} a={PAT.length - 1} b={PAT.length} c={C.gold} p={outer} pad={-2} />
    <ColBox x={PX3} y={PY3} s={PS} a={pi('$x')} b={pi('$x') + 1} c={C.violet} p={dollar * (1 - rep)} pad={-2} />
    {rep > 0 ? <div style={{position: 'absolute', left: PX3 + pi('$(') * PS * ADV, top: PY3 + PS * 1.5 + 8, width: (pi('*') - pi('$(') + 1) * PS * ADV * rep, height: 10, borderRadius: 5, background: C.violet}} /> : null}
    <ColBox x={PX3} y={PY3} s={PS} a={pi('$(')} b={pi('$(') + 2} c={C.violet} p={rep} pad={-2} />
    <ColBox x={PX3} y={PY3} s={PS} a={pi('$x')} b={pi(':') + 5} c={C.blue} p={x} pad={-2} />
    <ColBox x={PX3} y={PY3} s={PS} a={pi(',')} b={pi(',') + 1} c={C.orange} p={comma} pad={-2} />
    <ColBox x={PX3} y={PY3} s={PS} a={pi('*')} b={pi('*') + 1} c={C.green} p={star} pad={-2} />
    <Mono x={PX3} y={PY3} s={PS} t={PAT} color={pc} />
    {/* the star's counter */}
    {count > 0 ? <div style={{position: 'absolute', left: PX3 + (pi('*') + 0.5) * PS * ADV - 34, top: PY3 - 74, width: 68, height: 56, borderRadius: 14, background: rgba(C.green, 0.16), border: `3px solid ${C.green}`, fontFamily: mono, fontSize: 36, fontWeight: 700, color: C.green, textAlign: 'center', lineHeight: '50px', opacity: S.ease('star', 10, 16)}}>{count}</div> : null}
    {/* what each part does */}
    <Lab x={0} y={PY3 + PS * 1.5 + 34} w={1920} center s={30} c={C.text} o={S.ease('outer', 12) * (1 - S.lin('three', 10, -6))}>
      {S.on('star') ? <><span style={{color: C.green}}>*</span>: zero or more of them</> : S.on('comma') ? <><span style={{color: C.orange}}>,</span>: a comma between repeats</> : S.on('x') ? <><span style={{color: C.blue, fontFamily: mono}}>$x:expr</span>: any expression, called $x</> : S.on('rep') ? <><span style={{color: C.violet, fontFamily: mono}}>$( … )</span>: capture each match, however many</> : S.on('dollar') ? <><span style={{color: C.violet, fontFamily: mono}}>$</span>: a macro variable</> : <>the outer brackets hold the whole pattern</>}
    </Lab>
    {/* three matches, three tags */}
    <Svg>
      {TAGX.map((tx, k) => { const p = S.sp('three', k * 12); if (!S.on('three', k * 12)) return null;
        return <BrassTag key={k} x={tx} y0={PY3 + PS * 1.5 + 18} y={lerp(PY3 + PS * 1.5 + 18, 700, p)} t={`$x = ${k + 1}`} w={230} s={40} swing={4 * Math.sin((S.f - S.at('three', k * 12)) / 6) * Math.exp(-(S.f - S.at('three', k * 12)) / 18)} />; })}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0204 Writing the output
const ES = 24, BX = 100, BY = 410, EX = 1000, EY = 410;
const RAIL = {x0: 420, x1: 1500, y: 222}, TAGS = [660, 960, 1260];
const FXB = {x: 330, y: 180, w: 1260, h: 200};
export const S0204: React.FC = () => {
  const S = useS();
  const lam = 750, A = 20;
  // one slow wave for "written once for every match", another over the empty rail on "none"
  const run = (cue: string, d: number, dur: number) => S.lin(cue, dur, d);
  const w1 = run('once', 6, 100), w2 = run('none', 14, 70);
  const live = (w: number) => w > 0 && w < 1;
  const w = live(w2) ? w2 : w1;
  const crest = lerp(-200, FXB.w + 200, w);                 // crest x inside the layer
  const phase = Math.PI / 2 - 2 * Math.PI * crest / lam;
  const amp = live(w1) || live(w2) ? A * Math.sin(Math.PI * w) ** 0.5 : 0;
  // a push line is written when the crest passes its tag
  const passF = (k: number) => S.at('once', 6) + Math.round(((TAGS[k] - FXB.x + 200) / (FXB.w + 400)) * 100);
  const empty = S.ease('none', 12);
  const ex = ML(VEC_EXPAND), ge = rustGeom(EX, EY, ES);
  const lineIn = (i: number): number => {
    if (i >= 4 && i <= 6) return S.on('once') ? S.ease(passF(i - 4), 8) : 0;
    if (i <= 3) return S.ease('block', 10, (i) * 6);
    return S.ease('back', 10, (i - 7) * 6);
  };
  const close = S.ease('back', 16);
  return (<>
    <H at={0} color={C.blue}>Writing the output</H>
    {/* the tags on their rail, in a layer the wave can move */}
    <Fx x={FXB.x} y={FXB.y} w={FXB.w} h={FXB.h} effects={[wave({amplitude: amp, wavelength: lam, phase, direction: 'horizontal', disabled: amp <= 0.01})]}>
      <Svg style={{left: -FXB.x, top: -FXB.y}}>
        <rect x={RAIL.x0} y={RAIL.y - 6} width={RAIL.x1 - RAIL.x0} height={12} rx={6} fill={BRASS_D} /><rect x={RAIL.x0} y={RAIL.y - 6} width={RAIL.x1 - RAIL.x0} height={5} rx={3} fill={BRASS_L} opacity={0.7} />
        {[RAIL.x0 + 10, RAIL.x1 - 10].map((x, i) => <circle key={i} cx={x} cy={RAIL.y} r={10} fill={STEEL} stroke={STEEL_D} strokeWidth={3} />)}
        {TAGS.map((tx, k) => <BrassTag key={k} x={tx} y0={RAIL.y} y={lerp(RAIL.y + 34, RAIL.y + 34 + 80, empty)} t={`$x = ${k + 1}`} w={210} s={36} o={1 - empty} />)}
      </Svg>
    </Fx>
    {/* the template: the part inside $( … )* is written once per match */}
    <RustCard code={VEC_BODY} x={BX} y={BY} s={ES} at="code" border={C.violet} title="the code to write"
      hl={[{line: 2, at: 'rep', color: C.violet}, {line: 3, at: 'rep', color: C.violet}, {line: 4, at: 'rep', color: C.violet}]} />
    {/* the expansion, as rustc prints it */}
    {S.on('once') ? <div style={{position: 'absolute', left: EX, top: EY, width: 760, height: 46 + 44 + ex.length * ES * 1.5, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.green, 0.45)}`, borderTop: `5px solid ${C.green}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: S.ease('once', 12)}}>
      <div style={{position: 'absolute', left: 32, top: 10, fontFamily: FONT, fontSize: 22, color: C.dim}}>expanded</div>
      {close > 0 ? <div style={{position: 'absolute', left: 32 + 7 * ES * ADV, top: 46 + 22 + 2 * ES * 1.5, width: 6, height: 7 * ES * 1.5 * close, borderRadius: 3, background: C.gold}} /> : null}
      {ex.map((l, i) => { const p = lineIn(i); return p > 0 ? <div key={i} style={{position: 'absolute', left: 32, top: 46 + 22 + i * ES * 1.5, height: ES * 1.5, lineHeight: `${ES * 1.5}px`, fontFamily: mono, fontSize: ES, whiteSpace: 'pre', color: R.ident, opacity: p, transform: `translateY(${(1 - p) * -14}px)`}}>{paintRust(l)}</div> : null; })}
    </div> : null}
    <TerminalCard x={BX} y={BY + 46 + 44 + 7 * ES * 1.5 + 20} s={24} at="prints" lines={[{t: VEC_OUT1}, {t: VEC_OUT2, at: 'two'}]} />
    {S.on('none', 20) ? <Lab x={EX} y={EY + 46 + 44 + ex.length * ES * 1.5 + 22} s={28} c={C.dim} o={S.ease('none', 14, 60)}>no matches: no push lines</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0205 A semicolon (pause)
const QS = 30, QX = 960 - (NO_RULE_CALL.length * QS * ADV + 72) / 2, QY = 470;
const PP = PATTERN_LINE.slice(0, PATTERN_LINE.indexOf(' =>')), PPS = 44, PPW = PP.length * PPS * ADV, PLX5 = 892, PLY5 = 226;
export const S0205: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const gq = rustGeom(QX, QY, QS);
  const callCol = NO_RULE_CALL.indexOf('[') + 1;      // the 0
  const semi = NO_RULE_CALL.indexOf(';');
  const pAt = (c: number) => PLX5 + 50 + (c + 0.5) * PPS * ADV, pY = PLY5 + 62;
  // the stylus traces the pattern: '(' , '$(' , '$x:expr' matched with 0, then needs ',' and finds ';'
  const tr = S.lin('no', 34, 2);
  const tx = lerp(pAt(0), pAt(PP.indexOf(',')), smooth(tr));
  const lifted = S.on('no', 36), lift = S.ease('no', 16, 36); // it lifts off and is gone
  const zero = S.ease('no', 8, 22), bad = S.ease('no', 8, 36);
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <H at={0} color={C.blue}>A semicolon</H>
      <div style={{position: 'absolute', left: 100, top: 250, opacity: S.ease('real', 14), fontFamily: FONT, fontSize: 26, color: C.dim, width: 560}}>
        the real <span style={{fontFamily: mono, color: R.fn}}>vec!</span>: <span style={{fontFamily: mono}}>[0; 3]</span> makes three zeros
      </div>
    </div>
    {/* the engraved pattern (from the plate) */}
    <Svg><Plate x={PLX5} y={PLY5} w={PPW + 100} h={110} tone="brass" screws={false}>
      <rect x={18} y={18} width={PPW + 64} height={74} rx={8} fill="#191b22" stroke={BRASS_D} strokeWidth={3} />
    </Plate></Svg>
    <ColBox x={PLX5 + 50} y={PLY5 + 22} s={PPS} a={PP.indexOf('$x')} b={PP.indexOf(':expr') + 5} c={C.green} p={zero} />
    <ColBox x={PLX5 + 50} y={PLY5 + 22} s={PPS} a={PP.indexOf(',')} b={PP.indexOf(',') + 1} c={S.on('wants') ? C.orange : C.red} p={bad} />
    <Mono x={PLX5 + 50} y={PLY5 + 22} s={PPS} t={PP} color={i => PP[i] === '$' ? R.kw : (i > PP.indexOf(':') && i < PP.indexOf(':') + 5) ? R.type : R.punct} />
    <RustCard code={NO_RULE_CALL} x={QX} y={QY} s={QS} at="call" border={C.blue}
      hl={[{line: 0, at: 'no', d: 22, color: C.green, from: callCol, to: callCol + 1}, {line: 0, at: 'no', d: 36, color: C.red, from: semi, to: semi + 1}]} />
    <Svg>
      {/* the trace and the stylus tip */}
      {S.on('no', 2) ? <line x1={pAt(0)} y1={pY + 18} x2={tx} y2={pY + 18} stroke={C.gold} strokeWidth={4} strokeLinecap="round" opacity={0.9} /> : null}
      {S.on('no', 2) && lift < 1 ? <g transform={`translate(${tx + 30 * lift},${pY + 18 - 60 * lift}) rotate(-40)`} opacity={1 - lift}>
        <path d="M0,0 L18,-6 L18,6 Z" fill={STEEL_D} /><rect x={18} y={-8} width={120} height={16} rx={7} fill={STEEL} /><rect x={18} y={-8} width={120} height={5} rx={3} fill={STEEL_L} opacity={0.6} />
      </g> : null}
      {/* the matching: the 0 below matches $x:expr, the ; meets the , */}
      <Arrow x1={pAt(PP.indexOf('$x') + 3)} y1={PLY5 + 112} x2={gq.colX(callCol + 0.5)} y2={gq.lineTop(0) - 2} at="no" d={22} color={C.green} w={3} dur={10} />
      <Arrow x1={pAt(PP.indexOf(','))} y1={PLY5 + 112} x2={gq.colX(semi + 0.5)} y2={gq.lineTop(0) - 2} at="no" d={36} color={C.red} w={3} dur={10} />
    </Svg>
    {lifted ? <Lab x={gq.colX(semi) - 20} y={gq.lineTop(0) + QS * 1.5 + 30} s={26} c={C.red} o={S.ease('no', 12, 40)}>needs a comma here</Lab> : null}
    <CompilerMessage text={NO_RULE_ERR} x={960 - 650} y={660} s={22} at="rules" stagger={2} />
    {S.on('note') ? <div style={{position: 'absolute', left: 960 - 650 + 10, top: 660 + 22 + 6 * 33, width: 520, height: 33, borderRadius: 6, border: `2.5px solid ${rgba(C.orange, S.ease('note', 10))}`}} /> : null}
    <Illus x={960 - 650} y={660 + 44 + 7 * 33 + 12} t="output trimmed" o={S.ease('rules', 12)} />
    <div style={{position: 'absolute', inset: 0, opacity: dim}}><Illus x={QX} y={QY + 44 + 45 + 12} t="for example" o={S.ease('call', 12)} /></div>
    <Question at="q">Call our simplified vec with a semicolon. What happens?</Question>
    <Ring x={1660} y={850} />
  </>);
};
