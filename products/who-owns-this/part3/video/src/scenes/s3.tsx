// Scenes for section 3: Caught
import React from 'react';
import {vibrance} from '@remotion/effects/vibrance';
import {contourLines} from '@remotion/effects/contour-lines';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {monoStack} from '../palette';
import {Lab, Strip, sg, Pencil, Panel, Tick, span, Rs, lerp, mix, interpolate, CL, clamp01} from '../motifs';

const HW = 'hello world'.split('').map(c => (c === ' ' ? '␣' : c));
const mo = (t: string, c: string = C.text) => <span style={{fontFamily: monoStack(MONO), color: c}}>{t}</span>;

// ---------------------------------------------------------------- S3-1 first_word returns a slice
const FW_STR = `fn first_word(s: &String) -> &str {
    let bytes = s.as_bytes();

    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }

    &s[..]
}`;
export const F10: React.FC = () => {
  const S = useS();
  const X = 80, Y = 240, s = 32;
  const code = FW_STR;
  const g = rustGeom(X, Y, s);
  const W = Math.round(48 * s * 0.6 + 2 * 32 + 8);
  const gs = sg(1150, 540, 8, 80, 96);
  const cells = [...HW.slice(0, 7), '…'];
  const v0 = S.at('18.00s'), v1 = S.at('20.40s');
  const vOn = S.f >= v0 && S.f < v1;
  const vAmt = interpolate(S.f, [v0, v0 + 12, v1 - 10, v1], [0, 0.6, 0.6, 0.2], CL);
  const lift = S.ease('18.00s', 14); // the frames' own colour comes up as they are named
  const helloFill = rgba(C.violet, 0.12 + 0.3 * lift);
  const reelO = S.ease('16.88s', 14);
  const CX = 1150, CY = 790, CW = 640;
  const lit = (k: string) => (S.on(k) ? S.ease(k, 10) : 0);
  const strip = (dx: number, dy: number, only?: boolean) => (
    <g transform={`translate(${-dx} ${-dy})`}>
      <Strip g={gs} s={36} cells={cells.map((t, i) => ({t, fill: i < 5 ? helloFill : undefined, stroke: i < 5 && lift > 0 ? C.violet : C.blue, o: only && i >= 5 ? 0 : 1}))} railO={only ? 0 : 1} />
    </g>
  );
  return (
    <>
      <H at="0.30s" color={C.violet}>first_word returns a slice</H>
      <RustCard code={code} x={X} y={Y} s={s} at="0.56s" border={C.orange}
        hl={[
          {...span(code, 0, '-> &str'), at: '4.56s', color: C.violet},
          {line: 1, at: '8.36s', out: '10.56s', color: C.slate}, {line: 3, at: '8.36s', out: '10.56s', color: C.slate}, {line: 4, at: '8.36s', out: '10.56s', color: C.slate},
          {...span(code, 5, 'return &s[0..i];'), at: '10.56s', color: C.green},
          {...span(code, 9, '&s[..]'), at: '15.68s', color: C.green},
        ]} />
      {S.on('5.68s') ? (
        <>
          <Svg><line x1={X + W + 6} y1={g.lineY(0)} x2={X + W + 30} y2={g.lineY(0)} stroke={C.violet} strokeWidth={3} opacity={S.ease('5.68s', 10)} /></Svg>
          <Lab x={X + W + 40} y={g.lineY(0) - 22} at="5.68s" c={C.violet} s={34} wt={700}>{mo('&str', C.violet)}: a string slice</Lab>
        </>
      ) : null}
      <Lab x={X + W + 40} y={g.lineY(3) - 20} at="8.36s" out="16.40s" c={C.slate} s={30}>same loop, unchanged</Lab>
      {/* the reel s and its cut list */}
      {S.on('16.88s') ? (
        <>
          <Svg><g opacity={reelO}>{strip(0, 0)}</g></Svg>
          <Lab x={gs.x} y={gs.y - 50} at="16.88s" c={C.blue} s={32} wt={700}>reel {mo('s', C.blue)}</Lab>
          <Illus x={gs.x + 330} y={gs.y - 44} at="16.88s" d={6} />
        </>
      ) : null}
      {vOn ? (
        <Fx x={gs.x} y={gs.y} w={5 * gs.fw} h={gs.y1 - gs.y} effects={[vibrance({amount: clamp01(vAmt)})]}>
          <svg width={5 * gs.fw} height={gs.y1 - gs.y} style={{position: 'absolute', left: 0, top: 0, background: '#1d2029'}}>{strip(gs.x, gs.y)}</svg>
        </Fx>
      ) : null}
      {S.on('18.00s') ? <Lab x={gs.x} w={5 * gs.fw} center y={gs.y1 + 14} at="18.00s" c={C.violet} s={28} wt={700}>the word: these very bytes</Lab> : null}
      {S.on('16.88s') ? (
        <Panel x={CX} y={CY} w={CW} c={C.blue} soft={0.06} o={reelO} style={{padding: '16px 24px'}}>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2.5, color: C.dim}}>CUT LIST</div>
          <div style={{display: 'flex', gap: 14, marginTop: 10, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>
            <span style={{color: C.blue}}>reel {mo('s', C.blue)}</span>
            <span style={{color: C.dim}}>·</span>
            <span style={{color: lit('19.44s') > 0.5 ? C.gold : C.text, background: rgba(C.gold, 0.18 * lit('19.44s')), borderRadius: 8, padding: '0 6px'}}>from frame 0</span>
            <span style={{color: C.dim}}>·</span>
            <span style={{color: lit('20.80s') > 0.5 ? C.gold : C.text, background: rgba(C.gold, 0.18 * lit('20.80s')), borderRadius: 8, padding: '0 6px'}}>5 frames</span>
          </div>
        </Panel>
      ) : null}
      {S.on('24.64s') ? (
        <>
          <Svg>
            <Arrow x1={CX - 4} y1={CY + 56} x2={gs.x - 6} y2={gs.y + 70} at="24.64s" color={C.violet} w={4} bend={-40} head={false} />
            {S.on('24.64s') ? <circle cx={gs.x - 6} cy={gs.y + 70} r={7} fill={C.violet} opacity={S.ease('24.64s', 10, 10)} /> : null}
          </Svg>
          <Lab x={CX} y={CY + 128} at="24.64s" d={8} c={C.violet} s={30} wt={700}>borrows from {mo('s', C.violet)}</Lab>
        </>
      ) : null}
      <Lab x={X} y={Y + 44 + 11 * 48 + 30} at="26.40s" c={C.dim} s={30}>a {mo('second_word', C.text)} would return a slice too</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S3-2 The stale bug, caught
const MAIN_STR = `fn main() {
    let mut s = String::from("hello world");

    let word = first_word(&s);

    s.clear(); // error!

    println!("the first word is: {word}");
}`;
const E0502 = `error[E0502]: cannot borrow \`s\` as mutable because it is also borrowed as immutable
16 |     let word = first_word(&s);
   |                           -- immutable borrow occurs here
18 |     s.clear(); // error!
   |     ^^^^^^^^^ mutable borrow occurs here
20 |     println!("the first word is: {word}");
   |                                   ---- immutable borrow later used here`;
export const F11: React.FC = () => {
  const S = useS();
  const X = 80, Y = 225, s = 28;
  const code = MAIN_STR;
  const g = rustGeom(X, Y, s);
  const W = Math.round(42 * s * 0.6 + 2 * 32 + 8);
  const MX = 80, MY = 672, ms = 24;
  const MW = Math.round(83 * ms * 0.6 + 2 * 32 + 8), MH = 2 * 22 + 7 * ms * 1.5;
  const amp = span(code, 3, '&s'), wd = span(code, 7, '{word}');
  const ax = g.colX(amp.from) + g.cw, ay = g.lineY(3);
  const wx = g.colX(wd.from) + 3 * g.cw, wy = g.lineY(7);
  // the high ground: a region from &s (line 3) to {word} (line 7)
  const RX = g.colX(2), RY = g.lineTop(2) + 6, RW = g.colX(42) - RX, RH = g.lineTop(9) - 6 - RY;
  const region = (dx: number, dy: number) => {
    const L = RX - dx, T = RY - dy, Rr = RX + RW - dx, B = RY + RH - dy;
    return `M${ax - dx - 120},${T + 10} C${ax - dx + 40},${T - 10} ${ax - dx + 170},${T + 20} ${ax - dx + 150},${ay - dy + 60} C${ax - dx + 140},${ay - dy + 120} ${wx - dx - 120},${wy - dy - 110} ${wx - dx - 40},${wy - dy - 60}`
      + ` C${wx - dx + 40},${wy - dy - 80} ${Rr - 10},${wy - dy - 50} ${Rr},${wy - dy} C${Rr},${B} ${wx - dx - 60},${B + 8} ${wx - dx - 200},${B - 6}`
      + ` C${L + 220},${B - 20} ${L + 10},${B - 40} ${L},${ay - dy + 80} C${L - 10},${ay - dy} ${L + 20},${T + 20} ${ax - dx - 120},${T + 10} Z`;
  };
  const c0 = S.at('18.64s'), c1 = S.at('22.00s');
  const cOn = S.f >= c0 && S.f < c1;
  const cOp = interpolate(S.f, [c0, c0 + 16, c1 - 14, c1], [0, 1, 1, 0.3], CL);
  const held = S.f >= c1 - 14 ? interpolate(S.f, [c1 - 14, c1], [0, 1], CL) : 0;
  const tagRed = S.ease('26.08s', 10);
  const clrEnd = g.colX(span(code, 5, '// error!').to);
  const peak = (x: number, y: number, rs: number[], o: number) => rs.map((r, k) => <ellipse key={k} cx={x} cy={y} rx={r * 1.9} ry={r} fill="none" stroke={C.violet} strokeWidth={2.5} opacity={o * (0.35 + 0.15 * k)} />);
  return (
    <>
      <H at="1.04s" color={C.red}>The stale bug, caught</H>
      <RustCard code={code} x={X} y={Y} s={s} at="1.04s" border={C.orange}
        hl={[{line: 3, at: '2.28s', out: 's1'}, {line: 5, at: '3.52s', out: 's1'}, {line: 7, at: '4.88s', out: 's1'}, {line: 5, at: '22.16s', color: C.red},
          {...wd, at: '20.24s', color: C.violet}]} />
      {/* contourLines: word's borrow as high ground over the code, 18.64–22.00 s, then plain SVG contours hold */}
      {cOn ? (
        <Fx x={RX - 20} y={RY - 20} w={RW + 40} h={RH + 40} style={{mixBlendMode: 'screen'}}
          effects={[contourLines({lineColor: '#b39dff', lineWidth: 1.6, spacing: 18, scale: 260, complexity: 0.35, smoothness: 0.85, seed: 5, offsetX: (S.f - c0) * 0.6, opacity: clamp01(0.75 * cOp), maskToSourceAlpha: true})]}>
          <svg width={RW + 40} height={RH + 40} style={{position: 'absolute', left: 0, top: 0}}><path d={region(RX - 20, RY - 20)} fill="#000000" /></svg>
        </Fx>
      ) : null}
      {held > 0 ? (
        <Svg>
          <g opacity={held}>
            <path d={region(0, 0)} fill={rgba(C.violet, 0.05)} stroke={C.violet} strokeWidth={2.5} opacity={0.7} />
            {peak(ax - 14, ay, [26, 42, 58], 1)}
            {peak(wx, wy, [26, 42, 58], 1)}
          </g>
        </Svg>
      ) : null}
      {/* the &mut s tag hanging from clear */}
      {S.on('24.56s') ? (
        <>
          <Svg><line x1={clrEnd + 12} y1={g.lineY(5)} x2={X + W + 24} y2={g.lineY(5)} stroke={mix(C.gold, C.red, tagRed)} strokeWidth={3} strokeDasharray="6 6" opacity={S.ease('24.56s', 10)} /></Svg>
          <div style={{position: 'absolute', left: X + W + 24, top: g.lineY(5) - 26, opacity: S.ease('24.56s', 10), transform: `translateY(${(1 - S.sp('24.56s')) * -20}px)`, fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700,
            color: mix(C.gold, C.red, tagRed), background: rgba(mix(C.gold, C.red, tagRed), 0.15), border: `3px solid ${mix(C.gold, C.red, tagRed)}`, borderRadius: 10, padding: '0 14px', lineHeight: '48px'}}>&amp;mut s</div>
        </>
      ) : null}
      <Lab x={940} y={236} w={880} at="16.48s" c={C.text} s={36} wt={700}>no {mo('&mut')} while a {mo('&')} is still in use</Lab>
      <Lab x={940} y={300} w={880} at="28.48s" c={C.dim} s={30}>{mo('clear', C.text)} needs {mo('&mut s', C.text)}; {mo('word', C.text)} still reads {mo('s', C.text)}</Lab>
      {S.on('7.36s') ? <div style={{position: 'absolute', left: MX, top: MY, width: MW, height: MH, borderRadius: 16, background: '#101216', border: `2px solid ${rgba(C.red, 0.45)}`, borderLeft: `6px solid ${C.red}`, opacity: S.ease('7.36s', 10), boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} /> : null}
      <CompilerMessage text={E0502} x={MX} y={MY} s={ms} at="8.88s" stagger={Math.round((S.at('14.48s') - S.at('8.88s')) / 6)} card={false} />
      <Lab x={1390} y={770} w={430} at="33.04s" c={C.green} s={40} wt={800}>caught before it runs</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S3-3 Your turn: swap two lines (pause)
export const F12: React.FC = () => {
  const S = useS();
  const code = `let mut s = String::from("hello world");\n\nlet word = first_word(&s);\nprintln!("the first word is: {word}");\ns.clear();`;
  const X = 100, Y = 240, s = 34;
  // the editing track
  const TY = 650, TH = 64, XA = 300, XB = 800, XC = 1150, TX0 = 140, TX1 = 1560;
  const lay = S.ease('11.27s', 18);
  const trim = S.ease('12.59s', 16);
  const wordEnd = lerp(TX1 - 40, XB + 80, trim);
  const wordW = (wordEnd - XA) * lay;
  const locked = S.on('14.11s');
  const mut = S.ease('15.55s', 16);
  const q = S.on('10.27s') ? 1 - S.lin('10.27s', 8) : 1;
  const empt = S.ease('24.03s', 20);
  const small = sg(780, 828, 11, 40, 50);
  return (
    <>
      <H at="0.32s" color={C.gold}>Your turn: swap two lines</H>
      <RustCard code={code} x={X} y={Y} s={s} at="0.32s" border={C.orange} lineAt={[undefined, undefined, undefined, '2.64s', '4.48s']} />
      {S.on('5.20s') && q > 0 ? (
        <Panel x={1080} y={300} w={480} c={C.gold} o={S.ease('5.20s', 12) * q} style={{fontSize: 40, fontWeight: 800, color: C.gold, textAlign: 'center'}}>Does it compile now?</Panel>
      ) : null}
      <Ring x={1760} y={190} />
      {S.on('10.27s') ? (
        <Panel x={1080} y={300} w={480} c={C.green} o={S.ease('10.27s', 10)} style={{fontSize: 44, fontWeight: 800, color: C.green, textAlign: 'center'}}>✓ yes</Panel>
      ) : null}
      {/* the track */}
      {S.on('10.27s') ? (
        <>
          <div style={{position: 'absolute', left: TX0, top: TY, width: TX1 - TX0, height: TH, borderRadius: 10, background: rgba(C.slate, 0.08), border: `2px solid ${rgba(C.slate, 0.45)}`, opacity: S.ease('10.27s', 12)}} />
          {[[XA, 'let word'], [XB, 'println!'], [XC, 's.clear()']].map(([x, t], k) => (
            <React.Fragment key={k}>
              <div style={{position: 'absolute', left: (x as number) - 1, top: TY - 14, width: 3, height: TH + 28, background: rgba(C.dim, 0.6), opacity: S.ease('10.27s', 12)}} />
              <div style={{position: 'absolute', left: (x as number) - 100, width: 200, top: TY + TH + 18, textAlign: 'center', fontSize: 28, opacity: S.ease('10.27s', 12), color: C.text}}><Rs t={t as string} /></div>
            </React.Fragment>
          ))}
          <Illus x={TX0} y={TY - 52} at="10.27s" />
        </>
      ) : null}
      {lay > 0 ? (
        <div style={{position: 'absolute', left: XA, top: TY + 8, width: wordW, height: TH - 16, borderRadius: 8, background: rgba(C.violet, 0.35), border: `3px solid ${C.violet}`, boxSizing: 'border-box',
          display: 'flex', alignItems: 'center', paddingLeft: 14, fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 700, color: C.text, overflow: 'hidden', whiteSpace: 'nowrap'}}>word</div>
      ) : null}
      {locked ? <div style={{position: 'absolute', left: XB + 80 - 10, top: TY - 6, width: 20, height: TH + 12, borderRadius: 6, background: C.violet, opacity: S.ease('14.11s', 8), transform: `scaleY(${S.sp('14.11s')})`}} /> : null}
      {mut > 0 ? (
        <div style={{position: 'absolute', left: XC, top: TY + 8, width: 300 * mut, height: TH - 16, borderRadius: 8, background: rgba(C.gold, 0.3), border: `3px solid ${C.gold}`, boxSizing: 'border-box',
          display: 'flex', alignItems: 'center', paddingLeft: 14, fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 700, color: C.text, overflow: 'hidden', whiteSpace: 'nowrap'}}>&amp;mut s</div>
      ) : null}
      {S.on('19.07s') ? (
        <>
          <Svg><Pencil x0={XB + 96} x1={XC - 12} y={TY - 12} p={S.ease('19.07s', 14)} c={C.green} up /></Svg>
          <Lab x={XB + 96} w={XC - XB - 108} center y={TY - 78} at="19.07s" d={4} c={C.green} s={32} wt={800}>no overlap</Lab>
        </>
      ) : null}
      <TerminalCard x={140} y={830} s={30} at="20.39s" cmd="" title="output" lines={[{t: 'the first word is: hello', at: '20.39s', d: 8}]} />
      {S.on('24.03s') ? (
        <>
          <Svg>
            <g opacity={1 - empt}><Strip g={small} cells={HW.map(t => ({t}))} s={22} /></g>
            {empt > 0.3 ? <rect x={small.x} y={small.y} width={120} height={small.fh + 48} rx={6} fill="none" stroke={C.slate} strokeWidth={2.5} strokeDasharray="9 7" opacity={(empt - 0.3) / 0.7} /> : null}
          </Svg>
          <Lab x={small.x} y={small.y - 40} at="24.03s" c={C.slate} s={26} mono>s</Lab>
          {empt > 0.5 ? <Lab x={small.x + 14} y={small.y + 38} c={C.slate} s={26} mono o={(empt - 0.5) * 2}>""</Lab> : null}
        </>
      ) : null}
      <Lab x={1260} y={850} w={560} at="25.35s" c={C.dim} s={32}>no slice left pointing into it</Lab>
    </>
  );
};
