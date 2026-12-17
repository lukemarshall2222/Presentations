// Chapter 2: Toolkit B (scope and frames), Problem 2 (static or dynamic scope, four parts).
import React from 'react';
import {invert} from '@remotion/effects/invert';
import {C, FONT, MONO, rgba, useS, Arrow, Svg, interpolate, CL} from '../kit';
import {L, INK, QScene, QStrip, Answer, Takeaway, Toolkit, Listing, Pane, FrameCard, Rows, Lab, Mono, Illus, Fx, codeX, codeY, paintCode, ez, lerp, clamp01} from '../series';
import {showProgram, mlG2, frames} from '../model';

type SS = ReturnType<typeof useS>;
const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;

/** The scope program, as lines drawn one by one with room between them for tags. */
const SHOW = ['x := 1;', 'procedure show;  begin  print(x)  end;', 'procedure p;     var x;  begin  x := 2;  show  end;', 'p'];
const SHOW_Y = ['x := 1;', 'procedure show;  begin  print(x)  end;', 'procedure p;     var y;  begin  y := 2;  show  end;', 'p'];
const MiniProg: React.FC<{x: number; y: number; s: number; lh: number; lines: string[]; o?: number; hot?: (li: number) => React.CSSProperties | undefined}> = ({x, y, s, lh, lines, o = 1, hot}) => (
  <>{lines.map((ln, i) => <Mono key={i} x={x} y={y + i * lh} s={s} o={o} weight={500} style={hot?.(i)}>{paintCode(ln, 'pascal')}</Mono>)}</>
);
const colOf = (ln: string, sub: string, nth = 0) => { let k = -1; for (let j = 0; j <= nth; j++) k = ln.indexOf(sub, k + 1); return k; };

// ================================================================ S0201 Toolkit B: scope and frames
export const S0201: React.FC = () => {
  const S = useS();
  const px = 1040, py = 172, ps = 25, plh = 50;
  const cw = ps * 0.6;
  // the x inside show, and x := 1
  const sx = px + colOf(SHOW[1], 'x)') * cw + cw / 2, sy = py + plh + ps * 1.25;
  const gx = px + cw / 2, gy = py + ps * 1.25;
  const goldP = S.on('text') ? ez(S, 'text', 20) : 0;
  const goldOut = S.on('recent') ? S.lin('recent', 10) : 0;
  // the run strip of bindings, newest at the left
  const ry = 400, rx = 1040;
  const runP = S.on('recent') ? ez(S, 'recent', 14, 4) : 0;
  const tealP = S.on('recent') ? ez(S, 'recent', 20, 14) : 0;
  // three frames, main at the bottom
  const fx = 1440, fw = 300, fh = 70, fy = (k: number) => 830 - k * 96;
  const fr = [{n: 'main', at: 0}, {n: 'p', at: 7}, {n: 'show', at: 14}];
  return (
    <>
      <Toolkit title="Scope and frames" w={900} rows={[
        {at: 'static', k: 'Static (lexical) scope:', t: <>a free name means the declaration that encloses it in the program text.</>},
        {at: 'dyn', k: 'Dynamic scope:', t: <>a free name means the most recent binding still active when the code runs.</>},
        {at: 'frame', k: 'Activation record (frame):', t: <>storage for one call: parameters, locals, saved state. Frames come and go last-in, first-out, on a stack.</>},
        {at: 'links', k: 'Links:', t: <>the <b>control link</b> goes to the caller's frame; the <b>access link</b> to the frame of the procedure that encloses this one in the text.</>},
      ]} />
      <MiniProg x={px} y={py} s={ps} lh={plh} lines={SHOW} />
      <div style={{position: 'absolute', left: sx - cw / 2 - 1, top: sy + 4, width: cw + 2, height: 3, background: C.text}} />
      {/* static: a gold sightline climbs the text from show's x to x := 1 */}
      {goldP > 0 && goldOut < 1 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: 1 - goldOut}} width={1} height={1}>
        <path d={`M${sx},${sy - ps * 0.9} C${sx},${gy - 30} ${gx + 120},${gy + 6} ${gx + cw},${gy - ps * 0.2}`} fill="none" stroke={INK.gold} strokeWidth={4} strokeDasharray="600" strokeDashoffset={600 * (1 - goldP)} />
        {goldP > 0.95 ? <circle cx={gx} cy={gy - ps * 0.45} r={20} fill="none" stroke={INK.gold} strokeWidth={3} /> : null}
      </svg> : null}
      {/* dynamic: a run strip of the bindings, newest first; a teal sightline runs along it and stops at the first x */}
      {runP > 0 ? <div style={{position: 'absolute', left: rx, top: ry, opacity: runP}}>
        <Lab x={0} y={-6} s={19} c={C.dim} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>active bindings, newest first</Lab>
        {[{t: 'x = 2', k: 'in p'}, {t: 'x = 1', k: 'in main'}].map((b, i) => (
          <div key={i} style={{position: 'absolute', left: 40 + i * 230, top: 30, width: 200, height: 58, boxSizing: 'border-box', borderRadius: 10, border: `2px solid ${i === 0 && tealP > 0.95 ? INK.teal : C.line}`, background: rgba(i === 0 && tealP > 0.95 ? INK.teal : C.slate, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}>
            <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>{b.t}</span><span style={{fontFamily: FONT, fontSize: 18, color: C.dim}}>{b.k}</span>
          </div>
        ))}
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <line x1={0} y1={59} x2={lerp(0, 44, tealP) + (tealP > 0 ? 0 : 0)} y2={59} stroke={INK.teal} strokeWidth={5} strokeLinecap="round" />
          {tealP > 0.95 ? <circle cx={44} cy={59} r={7} fill={INK.teal} /> : null}
        </svg>
      </div> : null}
      {S.on('recent') ? <Svg><Arrow x1={sx} y1={sy + 10} x2={rx + 6} y2={ry + 52} at="recent" d={14} color={INK.teal} w={4} bend={30} dur={10} /></Svg> : null}
      {/* frames */}
      {fr.map((f, k) => S.on('frame', f.at) ? (
        <FrameCard key={f.n} x={fx} y={fy(k) - (1 - S.sp('frame', f.at)) * 40} w={fw} h={fh} name={f.n} o={clamp01(S.sp('frame', f.at) * 2)} color={k === 2 ? C.teal : C.blue} s={28} />
      ) : null)}
      {S.on('frame') ? <Lab x={fx} y={fy(0) + fh + 14} s={20} c={C.dim} o={S.lin('frame', 10)}>stack: newest on top</Lab> : null}
      <Svg>
        <Arrow x1={fx + fw + 8} y1={fy(2) + fh / 2} x2={fx + fw + 8} y2={fy(1) + fh / 2} at="control" color={C.amber} w={5} bend={-40} />
        <Arrow x1={fx - 8} y1={fy(2) + fh / 2} x2={fx - 8} y2={fy(0) + fh / 2} at="access" color={C.teal} w={5} dash bend={70} />
      </Svg>
      {S.on('control') ? <Lab x={fx + fw + 44} y={fy(2) + 40} s={22} c={C.amber} o={S.lin('control', 10)}>control</Lab> : null}
      {S.on('access') ? <Lab x={fx - 170} y={fy(1) + 14} s={22} c={C.teal} o={S.lin('access', 10)}>access</Lab> : null}
    </>
  );
};

// ================================================================ S0202 Q1
export const S0202: React.FC = () => (
  <QScene k={2} n={5} part={1} parts={4} text={[
    'Explain, with an example, the difference between ', {t: 'static', c: INK.gold, at: 'sd', u: true}, ' and ', {t: 'dynamic', c: INK.teal, at: 'sd', u: true}, ' scoping.',
  ]} />
);

// ================================================================ S0203 W1: one name, two answers
const P2STRIP = (k: number) => ['Static versus dynamic scoping, with an example', 'Why is static scoping the better design?', 'Does ML use static or dynamic scope? Back it up with a program', 'Access link and control link: what each is, why both are needed'][k - 1];
export const S0203: React.FC = () => {
  const S = useS();
  const px = 300, py = 300, s = 34, lh = 76, cw = s * 0.6;
  // the x in print(x), and x := 1
  const xc = colOf(SHOW[1], 'x)');
  const sx = px + xc * cw + cw / 2, sy = py + lh + s * 0.6;
  const gx = px + cw / 2, gy = py + s * 0.6;
  const b1 = 170, b2 = 240; // the two gutter brackets: whole program, and show
  const brP = S.on('static') ? ez(S, 'static', 14) : 0;
  // the gold step: from show's x out to the show bracket, to the program bracket, up, and in to x := 1
  const gapY = py + lh + s * 1.42; // the blank band under show's line
  const pts = [[sx, sy + s * 0.5], [sx, gapY], [b2 + 8, gapY], [b1 + 8, gapY], [b1 + 8, gy], [gx - 14, gy]];
  const stepP = S.on('static') ? clamp01((S.f - S.at('static', 12)) / Math.max(10, S.at('one') - S.at('static', 12))) : 0;
  const segL = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const tot = segL.reduce((a, b) => a + b, 0);
  let left = tot * stepP; let dot = pts[0]; const drawn: number[][] = [pts[0]];
  for (let i = 0; i < segL.length && left > 0; i++) { const t = Math.min(1, left / segL[i]); dot = [lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)]; drawn.push(dot); left -= segL[i]; }
  // dynamic: the run's stack
  const fx = 1380, fw = 380, fh = 112, fy = (k: number) => 720 - k * 136;
  const stack = [{n: 'main', sl: [{n: 'x', v: '1'}]}, {n: 'p', sl: [{n: 'x', v: '2'}]}, {n: 'show', sl: []}];
  const stat = showProgram(false), dyn = showProgram(true);
  return (
    <>
      <QStrip k={2} n={5} part={1} parts={4} text={P2STRIP(1)} shrink />
      <MiniProg x={px} y={py} s={s} lh={lh} lines={SHOW} />
      {/* gutter brackets: the program, and show */}
      {brP > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: brP}} width={1} height={1}>
        <path d={`M${b1 + 22},${py - 14} H${b1} V${py + 3 * lh + s * 1.4} H${b1 + 22}`} fill="none" stroke={C.dim} strokeWidth={4} />
        <path d={`M${b2 + 22},${py + lh - 10} H${b2} V${py + lh + s * 1.3} H${b2 + 22}`} fill="none" stroke={C.dim} strokeWidth={4} />
        <text x={b1 - 12} y={py + 2.6 * lh} fill={C.dim} fontFamily={FONT} fontSize={20} textAnchor="end">program</text>
        <text x={b2 - 12} y={py + lh + 26} fill={C.dim} fontFamily={FONT} fontSize={20} textAnchor="end">show</text>
      </svg> : null}
      {stepP > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        <polyline points={drawn.map(p => p.join(',')).join(' ')} fill="none" stroke={INK.gold} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={dot[0]} cy={dot[1]} r={10} fill={INK.gold} />
        {stepP >= 1 ? <circle cx={gx} cy={gy} r={24} fill="none" stroke={INK.gold} strokeWidth={3} /> : null}
      </svg> : null}
      {/* results under the program */}
      {S.on('one') ? <div style={{position: 'absolute', left: px, top: 660, opacity: clamp01(S.sp('one') * 2), transform: `translateY(${(1 - S.sp('one')) * -30}px)`, display: 'flex', gap: 16, alignItems: 'center'}}>
        <span style={{fontFamily: MONO, fontSize: 36, fontWeight: 800, color: C.bg, background: INK.gold, borderRadius: 999, padding: '4px 22px'}}>{stat}</span>
        <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: INK.gold}}>static scope prints {stat}</span>
      </div> : null}
      {S.on('two') ? <div style={{position: 'absolute', left: px, top: 740, opacity: clamp01(S.sp('two') * 2), transform: `translateY(${(1 - S.sp('two')) * -30}px)`, display: 'flex', gap: 16, alignItems: 'center'}}>
        <span style={{fontFamily: MONO, fontSize: 36, fontWeight: 800, color: C.bg, background: INK.teal, borderRadius: 999, padding: '4px 22px'}}>{dyn}</span>
        <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: INK.teal}}>dynamic scope prints {dyn}</span>
      </div> : null}
      {/* the run, replayed: main, p (x = 2), show; a teal pointer descends to the first frame with an x */}
      {stack.map((f, k) => S.on('dyn', k * 7) ? (
        <FrameCard key={f.n} x={fx} y={fy(k) - (1 - S.sp('dyn', k * 7)) * 40} w={fw} h={fh} name={f.n} slots={f.sl} o={clamp01(S.sp('dyn', k * 7) * 2)}
          color={S.on('two') && k === 1 ? INK.teal : C.blue} s={30} />
      ) : null)}
      {S.on('dyn') ? <Lab x={fx} y={fy(0) + fh + 14} s={21} c={C.dim} o={S.lin('dyn', 10)}>the run: newest frame on top</Lab> : null}
      <Svg><Arrow x1={fx - 16} y1={fy(2) + 34} x2={fx - 16} y2={fy(1) + 78} at="dyn" d={24} color={INK.teal} w={6} bend={50} dur={16} /></Svg>
      <Takeaway at="two" d={16}><span style={{textDecoration: 'underline', textDecorationColor: INK.gold, textDecorationThickness: 4, textUnderlineOffset: 7}}>Static scope looks at where the code is written</span>; <span style={{textDecoration: 'underline', textDecorationColor: INK.teal, textDecorationThickness: 4, textUnderlineOffset: 7}}>dynamic scope looks at who called it</span>.</Takeaway>
    </>
  );
};

// ================================================================ S0204 Q2
export const S0204: React.FC = () => (
  <QScene k={2} n={5} part={2} parts={4} text={['Static scoping is generally considered the better design. Explain why.']} />
);

// ================================================================ S0205 W2: three reasons
export const S0205: React.FC = () => {
  const S = useS();
  const px = 1020, py = 330, s = 24, lh = 66, cw = s * 0.6;
  const renamed = S.on('rename');
  const lines = renamed ? SHOW_Y : SHOW;
  const flash = renamed ? 1 - S.lin('rename', 16) : 0;
  const stat = showProgram(false, renamed), dynBefore = showProgram(true, false), dynAfter = showProgram(true, true);
  const cross = S.on('change') ? ez(S, 'change', 16) : 0;
  const tagsP = S.on('settle') ? ez(S, 'settle', 14, 10) : 0;
  // coordinate tags (depth, offset), an illustration
  const tags = [{li: 0, sub: 'x', t: '(1, 0)'}, {li: 1, sub: 'x)', t: '(1, 0)'}, {li: 2, sub: renamed ? 'y;' : 'x;', t: '(2, 0)'}, {li: 2, sub: renamed ? 'y :=' : 'x :=', t: '(2, 0)'}];
  const progP = S.on('safe') ? ez(S, 'safe', 14) : 0;
  return (
    <>
      <QStrip k={2} n={5} part={2} parts={4} text={P2STRIP(2)} shrink />
      <Rows x={100} y={250} w={860} s={32} gap={40} num rows={[
        {at: 'read', t: <><b>Readable.</b> A procedure's names can be understood from its text alone, not from every possible caller.</>},
        {at: 'safe', t: <><b>Renaming is safe.</b> Renaming p's local {m('x')} to {m('y')} doesn't change a static program; under dynamic scope it changes what show prints ({dynBefore} becomes {dynAfter}).</>},
        {at: 'settle', t: <><b>Checkable and fast.</b> The compiler resolves every name before the run, so it can type-check it and reach it at a fixed offset; dynamic scope needs a search at run time.</>},
      ]} />
      <div style={{position: 'absolute', left: 0, top: 0, opacity: progP}}>
        <MiniProg x={px} y={py} s={s} lh={lh} lines={lines} hot={li => li === 2 && flash > 0 ? {textShadow: `0 0 ${18 * flash}px ${C.gold}`} : undefined} />
        {/* output chips */}
        <div style={{position: 'absolute', left: px, top: py + 4 * lh + 10, display: 'flex', gap: 18}}>
          <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: INK.gold, border: `2.5px solid ${INK.gold}`, borderRadius: 999, padding: '6px 20px', whiteSpace: 'nowrap', background: rgba(INK.gold, 0.1)}}>static: {stat}</span>
          <span style={{position: 'relative', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: INK.teal, border: `2.5px solid ${INK.teal}`, borderRadius: 999, padding: '6px 20px', whiteSpace: 'nowrap', background: rgba(INK.teal, 0.1)}}>
            dynamic: <span style={{position: 'relative', display: 'inline-block', width: 20}}>
              <span style={{position: 'absolute', left: 0, opacity: 1 - cross}}>{dynBefore}</span>
              <span style={{position: 'absolute', left: 0, opacity: cross}}>{dynAfter}</span>&nbsp;</span>
          </span>
        </div>
      </div>
      {tagsP > 0 ? tags.map((tg, i) => {
        const c = colOf(lines[tg.li], tg.sub);
        return <Mono key={i} x={px + c * cw - 22} y={py + tg.li * lh - 28} s={20} c={C.dim} o={tagsP} weight={600}>{tg.t}</Mono>;
      }) : null}
      {tagsP > 0 ? <Illus x={px} y={py - 70} t="illustration: (depth, offset)" o={tagsP} /> : null}
    </>
  );
};

// ================================================================ S0206 Q3
const Prompt: React.FC = () => {
  const S = useS();
  if (!S.on('ml')) return null;
  const k = S.f - S.at('ml');
  const cursorOn = k > 32 || Math.floor(k / 8) % 2 === 0;
  return <div style={{marginTop: 26, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.dim, opacity: S.lin('ml', 6)}}>- <span style={{display: 'inline-block', width: 22, height: 40, background: cursorOn ? C.teal : 'transparent', verticalAlign: 'text-bottom'}} /></div>;
};
export const S0206: React.FC = () => (
  <QScene k={2} n={5} part={3} parts={4} text={['Does ML use static or dynamic scoping? Give a program that tells the two apart, and use it to back up your answer.']}>
    <Prompt />
  </QScene>
);

// ================================================================ S0207 W3: ML answers one
export const S0207: React.FC = () => {
  const S = useS();
  const x = 360, y = 280, s = 44, w = 1200;
  const stat = mlG2(false), dyn = mlG2(true);
  const ghostIn = S.on('gtwo') ? S.lin('gtwo', 10) : 0;
  const ghostOut = S.on('ml') ? S.lin('ml', 12) : 0;
  const rowY = (i: number) => y + s * 0.55 + (i - 1) * s * 1.42;
  const lines = [
    {t: '- val x = 1;', at: 'x'}, {t: '- fun f y = x + y;', at: 'f'}, {t: '- fun g x = f 0;', at: 'g'}, {t: '- g 2;', at: 'dyn', d: 10},
    {t: `val it = ${stat} : int`, reply: true, at: 'ml', d: 10},
  ];
  // f's x (line 2) and the x of val x = 1 (line 1)
  const fx = codeX(x, s, '- fun f y = '.length) + s * 0.3, fy = rowY(2) + 4;
  const vx = codeX(x, s, '- val '.length) + s * 0.3, vy = rowY(1) + s * 1.2;
  return (
    <>
      <QStrip k={2} n={5} part={3} parts={4} text={P2STRIP(3)} shrink />
      <Pane x={x} y={y} w={w} h={s * 1.42 * 5 + s * 1.1 + 4} s={s} lang="ml" lines={lines} />
      {/* the reply dynamic scope would give, shown as a negative: the answer that would be, but isn't */}
      {ghostIn > 0 && ghostOut < 1 ? (
        <div style={{position: 'absolute', left: x + 10, top: rowY(5) - 2, opacity: ghostIn * (1 - ghostOut)}}>
          <Fx w={560} h={s * 1.42 + 8} effects={[invert({amount: 1})]}>
            <div style={{width: 560, height: s * 1.42 + 8, background: '#0b1226', display: 'flex', alignItems: 'center', paddingLeft: s * 0.9 - 10, boxSizing: 'border-box', fontFamily: MONO, fontSize: s, fontWeight: 600, color: C.teal}}>{`val it = ${dyn} : int`}</div>
          </Fx>
          <Lab x={580} y={14} s={26} c={C.dim}>under dynamic scope</Lab>
        </div>
      ) : null}
      <Svg><Arrow x1={fx} y1={fy - 26} x2={vx + 6} y2={vy - 8} at="sight" color={INK.gold} w={5} bend={-60} /></Svg>
      {S.on('sight') ? <Lab x={x + 760} y={rowY(1) + 6} s={26} c={INK.gold} o={S.lin('sight', 12, 10)}>f's x: the one around f in the text</Lab> : null}
      <Answer x={x} y={700} w={w} at="ml" d={20}>ML answers {stat}, not {dyn}: ML is statically scoped.</Answer>
      <Takeaway at="sight" d={24}>ML answers {stat}, the static answer.</Takeaway>
    </>
  );
};

// ================================================================ S0208 Q4
const dashGlyph = <svg width={64} height={24} style={{margin: '0 6px', verticalAlign: 'middle'}}><line x1={4} y1={12} x2={48} y2={12} stroke={C.teal} strokeWidth={4} strokeDasharray="8 7" /><polygon points="60,12 46,5 46,19" fill={C.teal} /></svg>;
const solidGlyph = <svg width={64} height={24} style={{margin: '0 6px', verticalAlign: 'middle'}}><line x1={4} y1={12} x2={48} y2={12} stroke={C.amber} strokeWidth={4} /><polygon points="60,12 46,5 46,19" fill={C.amber} /></svg>;
export const S0208: React.FC = () => (
  <QScene k={2} n={5} part={4} parts={4} text={[
    'A frame for a language with nested procedures and lexical scope holds two links: the static (', {t: 'access', at: 'links', after: dashGlyph},
    ') link and the dynamic (', {t: 'control', at: 'links', after: solidGlyph}, ') link. Explain what each is and why both are needed.',
  ]} />
);

// ================================================================ S0209 W4: the control link follows calls, the access link follows text
const MAINPROG = `procedure main;
  var x : integer;
  procedure p;  begin  … x …  end;
  procedure q;  begin  p  end;
begin  q  end`;
export const S0209: React.FC = () => {
  const S = useS();
  const F = frames(['main', 'q', 'p', 'p', 'p', 'p']);
  const fx = 1260, fw = 320, fh = 70, fy = (k: number) => 840 - k * 92;
  const shownAt = (k: number) => k < 3 ? S.at('calls', k * 7) : S.at('rec', (k - 3) * 8);
  const accessCol = C.teal, controlCol = C.amber;
  return (
    <>
      <QStrip k={2} n={5} part={4} parts={4} text={P2STRIP(4)} shrink />
      <Listing x={100} y={250} w={880} s={32} code={MAINPROG} lang="pascal" />
      <Rows x={100} y={560} w={880} s={29} gap={20} rows={[
        {at: 'control', t: <><span style={{color: controlCol}}>Control link</span> → the caller's frame: where to return, which frame to restore.</>},
        {at: 'access', t: <><span style={{color: accessCol}}>Access link</span> → the frame where p is written: where p's non-local x lives.</>},
        {at: 'neither', t: <>They point to different frames, so neither can do the other's job.</>, c: C.dim},
      ]} />
      {F.map(f => S.f >= shownAt(f.i) ? (
        <FrameCard key={f.i} x={fx} y={fy(f.i) - (1 - clamp01((S.f - shownAt(f.i)) / 10)) * 40} w={fw} h={fh} name={f.proc}
          slots={[]} o={clamp01((S.f - shownAt(f.i)) / 8)} color={f.proc === 'main' ? C.blue : f.proc === 'q' ? C.slate : C.violet} s={30}
          style={{display: 'flex', alignItems: 'center'}} />
      ) : null)}
      <Svg>
        {F.filter(f => f.control !== null && f.proc === 'p').map(f => (
          <Arrow key={'c' + f.i} x1={fx + fw + 6} y1={fy(f.i) + fh / 2} x2={fx + fw + 6} y2={fy(f.control!) + fh / 2} at={f.i === 2 ? 'control' : 'rec'} d={f.i === 2 ? 0 : (f.i - 3) * 8 + 10} color={controlCol} w={5} bend={-34} dur={10} />
        ))}
        {F.filter(f => f.access !== null && f.proc === 'p').map(f => (
          <Arrow key={'a' + f.i} x1={fx - 6} y1={fy(f.i) + fh / 2} x2={fx - 6} y2={fy(f.access!) + fh / 2 - 6} at={f.i === 2 ? 'access' : 'sheaf'} d={f.i === 2 ? 0 : (f.i - 3) * 6} color={accessCol} w={4.5} dash bend={60 + (f.i - 2) * 46} dur={16} />
        ))}
      </Svg>
      {S.on('control') ? <Lab x={fx + fw + 58} y={fy(2) + 46} s={24} c={controlCol} o={S.lin('control', 10)}>control</Lab> : null}
      {S.on('access') ? <Lab x={fx - 200} y={fy(1) + 10} s={24} c={accessCol} o={S.lin('access', 10)}>access</Lab> : null}
      <Takeaway at="sheaf" d={18}>The control link follows the calls; the access link follows the text.</Takeaway>
    </>
  );
};
