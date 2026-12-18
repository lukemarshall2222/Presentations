// "rustfmt": one style for everyone; cargo fmt lifting a heap of tokens into place; style, never meaning.
import React, {useMemo} from 'react';
import Matter from 'matter-js';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {TerminalCard} from '../rustkit';
import {R} from '../palette';
import {Fx, Illus, Lab} from '../motifs';
import {Code, tokens, mono, lerp, cl01, smooth, mix} from '../world';
import {FMT_SQUASHED, FMT_FORMATTED, FMT_OUT, FMT_DIFF} from '../code';

// ------------------------------------------------------------------ S0101 One style for everyone
/** The if, pulled between two styles: b moves the opening brace down a line, n widens the indent. */
const IfCard: React.FC<{b: number; n: number; s: number}> = ({b, n, s}) => {
  const cw = s * 0.6, lh = s * 1.5, X = 34, Y = 30;
  const at = (col: number, row: number) => ({position: 'absolute' as const, left: X + col * cw, top: Y + row * lh, lineHeight: `${lh}px`, height: lh, whiteSpace: 'pre' as const});
  const head = tokens('if w.len() > 3', 2024), body = tokens('println!("{w} is long");', 2024);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: mono, fontSize: s}}>
      <div style={{position: 'absolute', left: 6, top: 6, right: 6, height: 2 * Y + lerp(3, 4, b) * lh, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`}} />
      <div style={at(0, 0)}>{head.map((t, i) => <span key={i} style={{color: t.c}}>{t.t}</span>)}</div>
      <div style={{...at(lerp(15, 0, b), lerp(0, 1, b)), color: R.punct}}>{'{'}</div>
      <div style={at(lerp(4, 8, n), lerp(1, 2, b))}>{body.map((t, i) => <span key={i} style={{color: t.c}}>{t.t}</span>)}</div>
      <div style={{...at(0, lerp(2, 3, b)), color: R.punct}}>{'}'}</div>
    </div>
  );
};
export const S0101: React.FC = () => {
  const S = useS();
  const s = 40, FX = 300, FY = 250, FW = 900, FH = 380;
  const calm = smooth(S.lin('settle', 30));
  const amt = 34 * (1 - calm);
  // the two hands: the brace and the indent drift back and forth until rustfmt settles them
  const t = S.f / 30;
  const b = (0.5 + 0.5 * Math.sin(t * 1.7)) * (1 - calm), n = (0.5 + 0.5 * Math.sin(t * 1.15 + 1.3)) * (1 - calm);
  const argue = [['braces', 'where the braces go'], ['indent', 'how far to indent'], ['indent', 'where to break a long line']] as const;
  const over = S.ease('over', 16);
  const pair = S.ease('pair', 14);
  const col = (k: string, top: string, bot: string, x: number) => S.on(k) ? (
    <div style={{position: 'absolute', left: x, top: 720, width: 360, textAlign: 'center', opacity: cl01(S.sp(k) * 1.5), transform: `translateY(${(1 - S.sp(k)) * 24}px)`}}>
      <div style={{fontFamily: mono, fontSize: 46, fontWeight: 700, color: C.blue}}>{top}</div>
      <div style={{width: 260, height: 3, background: C.line, margin: '12px auto'}} />
      <div style={{fontFamily: mono, fontSize: 40, fontWeight: 700, color: mix(C.dim, C.text, pair)}}>{bot}</div>
    </div>) : null;
  return (<>
    <H at="card">One style for everyone</H>
    <Fx x={FX} y={FY} w={FW} h={FH} effects={[turbulentDisplace({amount: amt, size: 110, complexity: 2, evolution: S.f * 4, seed: 7, pinning: 'all'})]}>
      <div style={{position: 'absolute', left: 40, top: 30, width: FW - 80, height: FH - 60}}><IfCard b={b} n={n} s={s} /></div>
    </Fx>
    <Illus x={FX + 40} y={FY - 24} />
    {argue.map(([k, txt], i) => S.on(k, i === 2 ? 30 : 0) ? <div key={txt} style={{position: 'absolute', left: 1290, top: 300 + i * 76, opacity: S.ease(k, 12, i === 2 ? 30 : 0) * (1 - 0.55 * calm), fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text}}>
      {txt}{over > 0 ? <div style={{position: 'absolute', left: -6, top: 22, height: 4, width: `${over * 104}%`, background: C.red, borderRadius: 2}} /> : null}
    </div> : null)}
    {S.on('name') ? <div style={{position: 'absolute', left: FX + FW - 240, top: FY + 2, opacity: S.ease('name', 12), fontFamily: mono, fontSize: 30, fontWeight: 700, color: C.bg, background: C.violet, borderRadius: 10, padding: '4px 14px'}}>rustfmt</div> : null}
    <Lab x={FX} y={FY + 300} w={FW} center s={30} c={C.violet} o={S.ease('style', 14)}>the community's style</Lab>
    {col('two', 'rustfmt', 'rustc', 520)}{col('cfmt', 'cargo fmt', 'cargo', 1040)}
    {S.on('pair') ? <><Lab x={520} y={926} w={360} center s={24} c={C.dim} o={pair}>the compiler</Lab><Lab x={1040} y={926} w={360} center s={24} c={C.dim} o={pair}>the build tool</Lab></> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 cargo fmt
const S2 = 32, CW2 = S2 * 0.6, LH2 = S2 * 1.5, KX = 100, KY = 210, KW = 1100, KH = 770, TOP = KY + 46 + 22;
type Tk = {t: string; c: string; w: number; x0: number; y0: number; x1: number; y1: number};
/** The squashed source's tokens, each with its place in the squashed file and in the formatted one (same tokens, same order). */
const useTokens = (): Tk[] => useMemo(() => {
  const lay = (src: string) => src.split('\n').flatMap((l, row) => tokens(l, 2024).filter(t => t.kind !== 'ws').map(t => ({t: t.t, c: t.c, row, col: t.col})));
  const a = lay(FMT_SQUASHED), b = lay(FMT_FORMATTED);
  if (a.length !== b.length || a.some((t, i) => t.t !== b[i].t)) throw new Error('cargo fmt changed the tokens');
  return a.map((t, i) => ({t: t.t, c: t.c, w: t.t.length * CW2, x0: KX + 32 + t.col * CW2, y0: TOP + t.row * LH2, x1: KX + 32 + b[i].col * CW2, y1: TOP + b[i].row * LH2}));
}, []);
type Snap = {x: number; y: number; a: number}[];
/** Fall into a heap, then (from `flip` on) fall upward into the card's top. One snapshot per frame. */
const bake = (T: Tk[], n: number, flip: number): Snap[] => {
  const {Engine, Bodies, Body, Composite} = Matter;
  (Matter.Common as any)._seed = 7;
  const e = Engine.create({positionIterations: 10, velocityIterations: 8});
  e.gravity.y = 1.1;
  const bodies = T.map((t, i) => Bodies.rectangle(t.x0 + t.w / 2, t.y0 + LH2 / 2, t.w, S2 * 1.1, {restitution: 0.15, friction: 0.5, frictionAir: 0.012, density: 0.002}));
  const wall = (x: number, y: number, w: number, h: number) => Bodies.rectangle(x, y, w, h, {isStatic: true});
  Composite.add(e.world, [...bodies, wall(KX + KW / 2, KY + KH + 10, KW, 40), wall(KX + KW / 2, TOP - 30, KW, 40), wall(KX - 10, KY + KH / 2, 40, KH), wall(KX + KW + 10, KY + KH / 2, 40, KH)]);
  bodies.forEach((b, i) => { Body.setVelocity(b, {x: (Matter.Common.random() - 0.5) * 3, y: Matter.Common.random() * -2}); Body.setAngularVelocity(b, (Matter.Common.random() - 0.5) * 0.12); void i; });
  const out: Snap[] = [];
  for (let k = 0; k < n; k++) {
    if (k === flip) { e.gravity.y = -0.9; bodies.forEach((b, i) => { Body.setVelocity(b, {x: (Matter.Common.random() - 0.5) * 2, y: -3 - Matter.Common.random() * 3}); Body.setAngularVelocity(b, (Matter.Common.random() - 0.5) * 0.1); void i; }); }
    out.push(bodies.map(b => ({x: b.position.x, y: b.position.y, a: b.angle})));
    for (let j = 0; j < 6; j++) Engine.update(e, 1000 / 30 / 6);
  }
  return out;
};
export const S0102: React.FC = () => {
  const S = useS();
  const T = useTokens();
  const f0 = S.at('heap'), flip = S.at('fmt') - f0, land = S.at('open') - f0, EASE = 15;
  const frames = useMemo(() => bake(T, land, flip), [T, land, flip]);
  const k = S.f - f0;
  const card = S.sp(0, 0, {damping: 18});
  const dots = S.ease('four', 14), ops = S.ease('space', 12);
  const braceLit = (row: number) => { const order = [5, 6, 7]; const j = order.indexOf(row); return j < 0 ? 0 : S.on('brace', j * 6) ? 1 - 0.6 * S.lin('brace', 12, j * 6 + 8) : 0; };
  const stmt = S.on('stmt') ? S.lin('stmt', 50) : 0;
  return (<>
    <H at="hurry">cargo fmt</H>
    <div style={{position: 'absolute', inset: 0, opacity: cl01(card * 1.5)}}>
      <Code code={'\n'.repeat(13)} x={KX} y={KY} w={KW} h={KH} s={S2} title="src/main.rs" border={C.violet} />
    </div>
    <Illus x={KX + KW - 170} y={KY - 34} t="for example" />
    {/* one row of light per statement, top to bottom */}
    {stmt > 0 && stmt < 1 ? [1, 2, 3, 4].map(r => { const p = cl01(stmt * 5 - (r - 1)); return <div key={r} style={{position: 'absolute', left: KX + 10, top: TOP + r * LH2, width: KW - 20, height: LH2, background: rgba(C.blue, 0.16 * Math.sin(p * Math.PI)), borderRadius: 6}} />; }) : null}
    {[5, 6, 7].map(r => { const p = braceLit(r); return p > 0 ? <div key={r} style={{position: 'absolute', left: KX + 10, top: TOP + r * LH2, width: KW - 20, height: LH2, background: rgba(C.gold, 0.18 * p), borderLeft: `5px solid ${rgba(C.gold, p)}`, borderRadius: 6}} /> : null; })}
    {/* the indent, as dots: four to a level */}
    {dots > 0 ? FMT_FORMATTED.split('\n').map((l, r) => { const n = l.length - l.trimStart().length; return Array.from({length: n}, (_, c) => <div key={r + '-' + c} style={{position: 'absolute', left: KX + 32 + c * CW2 + CW2 / 2 - 3, top: TOP + r * LH2 + LH2 / 2 - 3, width: 6, height: 6, borderRadius: 3, background: rgba(C.dim, 0.55 * dots)}} />); }) : null}
    {T.map((t, i) => {
      let x = t.x0, y = t.y0, a = 0;
      if (k >= 0) {
        const j = Math.max(0, Math.min(frames.length - 1, k));
        const p = frames[j][i];
        x = p.x - t.w / 2; y = p.y - LH2 / 2; a = p.a;
        const e = smooth(cl01((k - (land - EASE)) / EASE));
        if (e > 0) { const q = frames[Math.max(0, land - EASE)][i]; x = lerp(q.x - t.w / 2, t.x1, e); y = lerp(q.y - LH2 / 2, t.y1, e); a = lerp(q.a, Math.round(q.a / (2 * Math.PI)) * 2 * Math.PI, e); }
      }
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: t.w, height: LH2, lineHeight: `${LH2}px`, fontFamily: mono, fontSize: S2, whiteSpace: 'pre', color: t.c, transform: `rotate(${a}rad)`, textAlign: 'center'}}>{t.t}</div>;
    })}
    {/* the space on each side of every operator */}
    {ops > 0 ? T.filter(t => /^(=|>)$/.test(t.t)).flatMap((t, i) => [-1, 1].map(d => <div key={i + '' + d} style={{position: 'absolute', left: t.x1 + (d < 0 ? -CW2 + 3 : t.w + 3), top: t.y1 + LH2 - 12, width: CW2 - 6, height: 5, borderRadius: 3, background: C.teal, opacity: ops}} />)) : null}
    <TerminalCard x={1250} y={250} w={580} s={28} at="runs" d={-50} cmdAt="runs" cmd="cargo run -q" lines={[{t: FMT_OUT, at: 'runs', d: 26}]} />
    <TerminalCard x={1250} y={470} w={580} s={28} at="fmt" d={-30} cmdAt="fmt" cmd="cargo fmt" lines={[]} rows={2} />
    {S.on('nothing') ? <Lab x={1282} y={600} s={26} c={C.dim} o={S.ease('nothing', 12)}>(no output)</Lab> : null}
    {S.on('open') ? <Lab x={1250} y={720} w={580} s={30} c={C.text} o={S.ease('open', 14, 10)}>same tokens, none added or lost: only spaces and line breaks</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0103 Style, never meaning
const runLines = [FMT_OUT];
export const S0103: React.FC = () => {
  const S = useS();
  const slide = smooth(S.lin('never', 34));
  const away = smooth(S.lin('check', 12));
  const bx = 300, ax = lerp(1040, bx, slide), ty = 400;
  const same = S.on('never', 34) ? S.ease('never', 14, 34) : 0;
  const lineLit = S.ease('line', 12);
  const diff = FMT_DIFF.split('\n');
  return (<>
    <H at="same">Style, never meaning</H>
    {away < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - away, transform: `translateY(${-away * 40}px)`}}>
      <Lab x={bx} y={ty - 44} s={28} c={C.dim} o={1 - slide}>before cargo fmt</Lab>
      <Lab x={ax} y={ty - 44} s={28} c={C.green}>after</Lab>
      <TerminalCard x={bx} y={ty} w={640} s={40} at={0} cmd="cargo run -q" lines={runLines} />
      <div style={{position: 'absolute', inset: 0, opacity: 0.85}}><TerminalCard x={ax} y={ty} w={640} s={40} at={0} d={6} cmd="cargo run -q" lines={runLines} style={{mixBlendMode: 'normal'}} /></div>
      {lineLit > 0 ? <div style={{position: 'absolute', left: bx + 18, top: ty + 46 + 22 + 60 - 2, width: 604, height: 64, border: `3px solid ${rgba(C.green, lineLit)}`, borderRadius: 10}} /> : null}
      {same > 0 ? <Lab x={bx} y={ty + 270} w={640} center s={32} c={C.green} o={same}>the same line, to the pixel</Lab> : null}
    </div> : null}
    {S.on('check') ? <>
      <Code code={FMT_SQUASHED} x={90} y={300} s={22} title="src/main.rs" border={C.slate} o={S.ease('check', 14, 12)} />
      <Lab x={90} y={460} s={28} c={C.dim} o={S.ease('nochange', 14)}>unchanged</Lab>
      <TerminalCard x={940} y={230} w={900} s={24} at="check" d={14} cmdAt="check" cmd="cargo fmt --check"
        lines={diff.map((l, i) => ({t: l, at: 'prints', d: i * 3, c: l.startsWith('-') ? C.red : l.startsWith('+') ? C.green : undefined}))} />
      {S.on('fails') ? <div style={{position: 'absolute', left: 940, top: 790, opacity: cl01(S.sp('fails') * 1.5), transform: `scale(${0.8 + 0.2 * S.sp('fails')})`, transformOrigin: 'left center', fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.bg, background: C.red, borderRadius: 10, padding: '4px 16px'}}>exit 1</div> : null}
      {S.on('auto') ? <Lab x={1110} y={796} w={740} s={28} c={C.text} o={S.ease('auto', 14)}>so a check can run on every change</Lab> : null}
    </> : null}
  </>);
};
