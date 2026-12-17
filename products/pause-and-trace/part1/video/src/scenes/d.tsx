// Chapter 4: Toolkit C (pointers and aliases), Problem 4 (what pointers break).
import React from 'react';
import {scanlines} from '@remotion/effects/scanlines';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {C, FONT, MONO, rgba, useS, Arrow, Svg} from '../kit';
import {L, QScene, QStrip, Takeaway, Toolkit, Listing, Pane, FrameCard, Rows, Lab, Mono, Fx, Illus, ez, lerp, clamp01} from '../series';
import {HEAP, reachable} from '../model';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
type SS = ReturnType<typeof useS>;
const P4STRIP = (k: number) => ['What problems commonly come with pointers in Pascal and C?', 'In C: a pointer into a frame that has been released', 'Which problems do Java, ML and Prolog avoid, and why?'][k - 1];

/** A small cell: solid, or a dotted outline once released. */
const Box: React.FC<{x: number; y: number; w?: number; h?: number; dotted?: boolean; o?: number; c?: string; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w = 120, h = 80, dotted, o = 1, c = C.slate, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 10, border: `3px ${dotted ? 'dashed' : 'solid'} ${rgba(c, dotted ? 0.6 : 0.95)}`, background: dotted ? 'transparent' : rgba(c, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, ...style}}>{children}</div>
);
/** A pointer variable: a small box with its name, from which arrows leave. */
const Ptr: React.FC<{x: number; y: number; n: string; o?: number; c?: string}> = ({x, y, n, o = 1, c = C.blue}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 70, height: 56, opacity: o, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${c}`, background: rgba(c, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{n}</div>
);

// ================================================================ S0401 Toolkit C: pointers and aliases
export const S0401: React.FC = () => {
  const S = useS();
  // the stage: one cell, acted on by each row in turn
  const cx = 1500, cy = 330, cw = 190, ch = 120;
  const freed = S.on('back') && !S.on('alias');
  const refill = S.on('alias') ? S.lin('alias', 10) : 0;
  const garbP = S.on('nothing') ? ez(S, 'nothing', 60) : 0;
  const icon = (k: number) => [S.on('back') ? S.lin('back', 10, 20) : 0, S.on('garb') ? S.lin('garb', 10) : 0, S.on('alias') ? S.lin('alias', 10) : 0, S.on('second') ? S.lin('second', 10, 24) : 0][k];
  return (
    <>
      <Toolkit title="Pointers and aliases" w={1000} rows={[
        {at: 'ptr', k: 'Pointer:', t: <>a value that holds the location of a cell. {m('new')} / {m('malloc')} makes a cell; {m('dispose')} / {m('free')} releases it.</>},
        {at: 'dang', k: 'Dangling pointer:', t: <>one that points to a cell that has been released.</>},
        {at: 'garb', k: 'Garbage:', t: <>a cell nothing points to any more.</>},
        {at: 'alias', k: 'Alias:', t: <>a second name for the same cell.</>},
      ]} />
      <Ptr x={1220} y={cy + 32} n="p" o={S.on('holds') ? S.lin('holds', 8) : 0} />
      <Box x={cx} y={cy} w={cw} h={ch} dotted={freed} o={S.on('ptr') ? S.lin('ptr', 10) : 0}>{freed ? '' : 'cell'}</Box>
      {freed ? <Lab x={cx} y={cy + ch + 12} s={24} c={C.red} w={cw} center o={S.lin('back', 10, 6)}>{S.on('dang') ? 'dangling' : 'given back'}</Lab> : null}
      {refill > 0 && refill < 1 ? <Lab x={cx} y={cy + ch + 12} s={22} c={C.dim} w={cw} center o={1 - refill}>a new cell</Lab> : null}
      <Svg>
        <Arrow x1={1292} y1={cy + 60} x2={cx - 6} y2={cy + 50} at="holds" color={C.blue} w={5} dur={12} />
        <Arrow x1={1292} y1={cy + 172} x2={cx - 6} y2={cy + 84} at="second" color={C.amber} w={5} dur={12} bend={-30} />
      </Svg>
      <Ptr x={1220} y={cy + 144} n="q" c={C.amber} o={S.on('alias') ? S.lin('alias', 8, 6) : 0} />
      {/* garbage: a second cell with no arrows drifts to the corner */}
      {garbP > 0 ? <Box x={lerp(1560, 1700, garbP)} y={lerp(560, 640, garbP)} w={110} h={70} o={clamp01(garbP * 4) * (1 - 0.4 * garbP)} style={{transform: `rotate(${garbP * 12}deg)`}} /> : null}
      {garbP > 0 ? <Lab x={1540} y={740} s={22} c={C.dim} o={clamp01(garbP * 3)}>garbage: nothing points here</Lab> : null}
      {/* the four situations, kept as icons in the margin */}
      {['pointer', 'dangling', 'garbage', 'alias'].map((t, k) => (
        <div key={t} style={{position: 'absolute', left: 1160 + k * 165, top: 840, width: 150, opacity: icon(k), textAlign: 'center'}}>
          <svg width={150} height={60}>
            {k !== 2 ? <line x1={14} y1={k === 3 ? 18 : 30} x2={78} y2={30} stroke={C.blue} strokeWidth={4} /> : null}
            {k === 3 ? <line x1={14} y1={44} x2={78} y2={32} stroke={C.amber} strokeWidth={4} /> : null}
            <rect x={84} y={12} width={52} height={36} rx={6} fill={k === 1 ? 'none' : rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} strokeDasharray={k === 1 ? '6 5' : undefined} />
          </svg>
          <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: C.dim}}>{t}</div>
        </div>
      ))}
    </>
  );
};

// ================================================================ S0402 Q1
export const S0402: React.FC = () => (
  <QScene k={4} n={5} part={1} parts={3} text={['What problems commonly arise from the pointer type in Pascal and C?']} />
);

// ================================================================ S0403 W1: five problems, each with a glyph
const Glyph: React.FC<{k: number; at: string}> = ({k, at}) => {
  const S = useS();
  const p = S.on(at) ? ez(S, at, 22, 8) : 0;
  const box: React.CSSProperties = {position: 'absolute', left: 100, width: 220, height: 100, overflow: 'hidden', borderRadius: 12, background: rgba(C.panel2, 0.6), border: `1.5px solid ${C.line}`};
  const cellS = (x: number, y: number, dotted = false, o = 1): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: 56, height: 40, boxSizing: 'border-box', borderRadius: 6, border: `3px ${dotted ? 'dashed' : 'solid'} ${C.slate}`, background: dotted ? 'transparent' : rgba(C.slate, 0.25), opacity: o});
  return (
    <div style={box}>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={220} height={100}>
        {k === 0 ? <><line x1={20} y1={50} x2={122} y2={50} stroke={C.blue} strokeWidth={4} /><polygon points="134,50 120,43 120,57" fill={C.blue} /></> : null}
        {k === 2 ? <line x1={30} y1={50} x2={30 + 90 * Math.max(0.15, p)} y2={50} stroke={C.blue} strokeWidth={4} strokeLinecap="round" /> : null}
        {k === 3 ? <><line x1={20} y1={30} x2={122} y2={46} stroke={C.blue} strokeWidth={4} /><polygon points="134,48 120,40 120,54" fill={C.blue} />
          {p > 0 ? <><line x1={20} y1={78} x2={20 + 102 * p} y2={78 - 24 * p} stroke={C.amber} strokeWidth={4} />{p > 0.9 ? <polygon points="134,54 120,52 124,66" fill={C.amber} /> : null}</> : null}</> : null}
      </svg>
      {k === 0 ? <div style={cellS(140, 30, p > 0.5)} /> : null}
      {k === 1 ? <div style={{...cellS(lerp(90, 240, p), 30), transform: `rotate(${p * 20}deg)`}} /> : null}
      {k === 3 ? <div style={cellS(140, 30)} /> : null}
      {k === 4 ? <>
        {[0, 1, 2, 3].map(i => <div key={i} style={{...cellS(14 + i * 44, 50), width: 40, height: 34}} />)}
        <div style={{position: 'absolute', left: 190, top: 50, width: 30, height: 34, background: rgba(C.dim, 0.3)}} />
        {(() => { const step = Math.min(4, Math.floor(p * 4.99)); const x = 34 + step * 44; return <svg style={{position: 'absolute', left: 0, top: 0}} width={220} height={100}><line x1={x} y1={6} x2={x} y2={40} stroke={step >= 4 ? C.red : C.blue} strokeWidth={4} /><polygon points={`${x},48 ${x - 7},36 ${x + 7},36`} fill={step >= 4 ? C.red : C.blue} /></svg>; })()}
      </> : null}
    </div>
  );
};
export const S0403: React.FC = () => {
  const S = useS();
  const rows = [
    {at: 'r1', g: 'freed', t: <><b>Dangling pointers:</b> {m('p := q; dispose(q)')}, then {m('p↑')} reads freed storage.</>},
    {at: 'r2', g: 'reach', t: <><b>Garbage and leaks:</b> {m('new(p); new(p)')}: the first cell can never be reached or freed.</>},
    {at: 'r3', g: 'set', t: <><b>Uninitialised or nil pointers:</b> following {m('p')} before it is set.</>},
    {at: 'r4', g: 'two', t: <><b>Aliasing:</b> {m('p')} and {m('q')} point to one cell, so a change through {m('p')} silently changes {m('q↑')}.</>},
    {at: 'r5', g: 'wander', t: <><b>C only, arithmetic and casts:</b> {m('*(p + 10)')} past an array's end; {m('(int *) &d')}: memory read as the wrong type.</>},
  ];
  return (
    <>
      <QStrip k={4} n={5} part={1} parts={3} text={P4STRIP(1)} shrink />
      {rows.map((r, i) => {
        const y = 222 + i * 142;
        if (!S.on(r.at)) return null;
        const p = ez(S, r.at, 14);
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: y, width: 1920, height: 110, opacity: p, transform: `translateX(${(1 - p) * 24}px)`}}>
            <Glyph k={i} at={r.g} />
            <div style={{position: 'absolute', left: 350, top: 0, width: 1470, height: 100, display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: 33, fontWeight: 600, color: C.text, lineHeight: 1.28}}><div>{r.t}</div></div>
          </div>
        );
      })}
      <Takeaway at="wander" d={20} s={28}>Pointers reach storage that's gone, lose storage that isn't, and read storage the wrong way.</Takeaway>
    </>
  );
};

// ================================================================ S0404 Q2
export const S0404: React.FC = () => (
  <QScene k={4} n={5} part={2} parts={3} text={['In C, a careless program can produce a pointer into an activation record that has already been released. Give a simple example.']} />
);

// ================================================================ S0405 W2: f returns &x
const DANGLE = `int *f(void) { int x = 42; return &x; }
int g(void)  { int y = 7;  return y; }

int main(void) {
    int *p = f();
    g();
    printf("%d\\n", *p);
}`;
export const S0405: React.FC = () => {
  const S = useS();
  const sx = 1260, sw = 420;
  const mainY = 700, topY = 520, fh = 130;
  const fP = S.on('addr') ? S.sp('addr') : 0;
  const released = S.on('pop');
  const stamp = S.on('lands') ? S.sp('lands', 0, {damping: 9, stiffness: 220}) : 0;
  const scan = S.on('ran') ? ez(S, 'ran', 10) : 0;
  const warn = S.on('warn') ? ez(S, 'warn', 16) : 0;
  return (
    <>
      <QStrip k={4} n={5} part={2} parts={3} text={P4STRIP(2)} shrink />
      {warn > 0 ? <div style={{position: 'absolute', left: 100, top: 200, width: 1060, height: 46, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - warn) * -1080}px)`, background: rgba(C.gold, 0.16), borderLeft: `6px solid ${C.gold}`, borderRadius: 8, display: 'flex', alignItems: 'center', padding: '0 16px', fontFamily: MONO, fontSize: 21, color: C.gold, whiteSpace: 'nowrap'}}>warning: address of stack memory associated with local variable 'x' returned</div>
      </div> : null}
      <Listing x={100} y={262} w={1060} s={30} code={DANGLE} lang="c" />
      {/* the stack */}
      <Lab x={sx} y={mainY + fh + 14} s={21} c={C.dim}>stack</Lab>
      <FrameCard x={sx} y={mainY} w={sw} h={fh} name="main" slots={[{n: 'p', v: '•'}]} color={C.blue} s={30} />
      {fP > 0 && stamp === 0 ? <FrameCard x={sx} y={topY - (1 - fP) * 40} w={sw} h={fh} name="f" slots={[{n: 'x', v: '42'}]} color={C.teal} s={30} released={released} o={clamp01(fP * 2)} /> : null}
      {stamp > 0 ? <FrameCard x={sx} y={topY} w={sw} h={fh} name="g" slots={[{n: 'y', v: '7'}]} color={C.violet} s={30} style={{transform: `scale(${1.25 - 0.25 * stamp})`, transformOrigin: '50% 50%', opacity: clamp01(stamp * 2)}} /> : null}
      {released && stamp === 0 ? <Lab x={sx + sw + 18} y={topY + 50} s={22} c={C.dim} o={S.lin('pop', 10)}>released</Lab> : null}
      {/* p still points where x was */}
      <Svg><Arrow x1={sx + sw - 30} y1={mainY + 88} x2={sx + sw - 50} y2={topY + 100} at="addr" d={10} color={C.amber} w={5} bend={-80} /></Svg>
      {stamp > 0 ? <Lab x={sx + sw + 18} y={topY + 80} s={22} c={C.amber} o={S.lin('lands', 10, 8)}>p now ends on 7</Lab> : null}
      {/* a real run, on one machine */}
      {scan > 0 ? <div style={{position: 'absolute', left: 100, top: 680, opacity: scan}}>
        <Fx w={560} h={150} effects={[scanlines({amount: 0.35, spacing: 4, thickness: 2, offset: S.f % 8})]}>
          <div style={{position: 'absolute', inset: 0, background: '#04130b', borderRadius: 14, border: `2px solid ${rgba(C.green, 0.5)}`, padding: '16px 24px', boxSizing: 'border-box', fontFamily: MONO, fontSize: 34, color: '#9df5b9', lineHeight: 1.45}}>
            <div>$ ./a.out</div><div>{S.f >= S.at('ran', 12) ? '7' : ''}</div>
          </div>
        </Fx>
      </div> : null}
      {scan > 0 ? <Lab x={680} y={700} s={22} c={C.dim} o={scan} w={300}>undefined behaviour: this is one run, on one machine</Lab> : null}
      <Takeaway at="warn" d={18} s={29}>Returning &x hands out the address of a frame that's about to disappear.</Takeaway>
    </>
  );
};

// ================================================================ S0406 Q3
export const S0406: React.FC = () => (
  <QScene k={4} n={5} part={3} parts={3} text={["Some of these problems don't occur in Java, ML or Prolog. Which ones, and why not? (Not one-word answers.)"]} />
);

// ================================================================ S0407 W3: no free, no &
const HPOS: Record<string, [number, number]> = {c1: [1280, 300], c2: [1480, 250], c3: [1480, 420], c4: [1680, 330], c5: [1700, 530]};
export const S0407: React.FC = () => {
  const S = useS();
  const live = reachable();
  const wash = S.on('reach') ? ez(S, 'reach', 30) : 0;
  const dissolve = S.on('reach') ? ez(S, 'reach', 26, 26) : 0;
  const amber = S.on('left') ? S.lin('left', 12, 8) : 0;
  const cw = 110, ch = 64;
  // which cells the wash has reached: by breadth-first depth from the root
  const depth: Record<string, number> = {c1: 0};
  for (let k = 0; k < 4; k++) for (const [a, b] of HEAP.edges) if (a in depth && !(b in depth)) depth[b] = depth[a] + 1;
  const lit = (c: string) => c in depth ? clamp01(wash * 3 - depth[c]) : 0;
  const aliasTo = 'c4';
  return (
    <>
      <QStrip k={4} n={5} part={3} parts={3} text={P4STRIP(3)} shrink />
      <Rows x={100} y={226} w={1050} s={25} gap={14} rows={[
        {at: 'gc', t: <><b>Dangling pointers and lost garbage don't occur.</b> There is no {m('dispose')} or {m('free')}: a garbage collector reclaims storage only when nothing can reach it.</>},
        {at: 'keys', t: <><b>No pointers into frames, no arithmetic.</b> No {m('&x')}, no unchecked casts. A reference comes only from an allocation ({m('new')} in Java, {m('ref')} in ML) and points to a whole object.</>},
        {at: 'typed', t: <><b>Typed and initialised.</b> An ML {m('ref')} is made with its first value and has no null; a Java reference starts as {m('null')}, and every use is checked: a bad one stops with an exception.</>},
        {at: 'prolog', t: <><b>Prolog has no pointer type.</b> Data are terms; a variable is bound by unification and unbound again on backtracking.</>},
        {at: 'left', t: <><b>What remains:</b> aliasing (two references to one object), and leaks of storage that is still reachable.</>, c: C.amber},
      ]} />
      {/* the heap: a root, five cells, arrows */}
      {S.on('gc') ? <>
        <Lab x={1230} y={212} s={21} c={C.dim} o={S.lin('gc', 10)} style={{letterSpacing: 2, textTransform: 'uppercase'}}>heap</Lab>
        <div style={{position: 'absolute', left: 1200, top: 316, opacity: S.lin('gc', 10), fontFamily: FONT, fontSize: 20, fontWeight: 800, color: C.green}}>root</div>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: S.lin('gc', 10)}} width={1} height={1}>
          {HEAP.edges.map(([a, b], i) => {
            if (a === 'c5' && dissolve >= 1) return null;
            const [ax, ay] = HPOS[a], [bx, by] = HPOS[b];
            const isAlias = b === aliasTo && live.includes(a);
            const col = isAlias && amber > 0 ? C.amber : lit(b) > 0.5 && a !== 'c5' ? C.green : C.slate;
            return <line key={i} x1={ax + cw / 2} y1={ay + ch / 2} x2={bx + cw / 2} y2={by + ch / 2} stroke={col} strokeWidth={isAlias && amber > 0 ? 6 : 4} opacity={a === 'c5' ? 1 - dissolve : 1} />;
          })}
        </svg>
        {HEAP.cells.map(c => {
          const [x, y] = HPOS[c];
          const box = <div style={{width: cw, height: ch, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${lit(c) > 0.5 ? C.green : C.slate}`, background: lit(c) > 0 ? rgba(C.green, 0.12 + 0.18 * lit(c)) : '#1d2747', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>{c}</div>;
          if (live.includes(c)) return <div key={c} style={{position: 'absolute', left: x, top: y, opacity: S.lin('gc', 10)}}>{box}</div>;
          // the unreachable cell is handed back: it dissolves into noise
          return dissolve >= 1 ? null : (
            <div key={c} style={{position: 'absolute', left: x - 10, top: y - 10, opacity: S.lin('gc', 10) * (1 - clamp01((dissolve - 0.6) / 0.4))}}>
              <Fx w={cw + 20} h={ch + 20} effects={dissolve > 0 ? [fractalNoise({amount: dissolve, scale: 14, complexity: 4, evolution: dissolve * 180, seed: 7, fractalType: 'turbulent-basic'})] : []}>
                <div style={{position: 'absolute', left: 10, top: 10}}>{box}</div>
              </Fx>
            </div>
          );
        })}
        <Svg><Arrow x1={1222} y1={346} x2={1276} y2={334} at="gc" color={C.green} w={4} dur={8} /></Svg>
        {dissolve > 0.3 ? <Lab x={1620} y={620} s={21} c={C.dim} o={clamp01(dissolve * 2 - 0.6)}>unreachable: handed back</Lab> : null}
      </> : null}
      {/* no free, no & */}
      {S.on('keys') ? ['free', '&'].map((k, i) => {
        const strike = ez(S, 'keys', 12, 14 + i * 6);
        return (
          <div key={k} style={{position: 'absolute', left: 1250 + i * 190, top: 690, width: 160, height: 76, opacity: S.lin('keys', 8, i * 4), boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.slate}`, borderBottomWidth: 8, background: '#202a4a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>
            {k}
            <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}><line x1={8} y1={64} x2={8 + 140 * strike} y2={64 - 52 * strike} stroke={C.red} strokeWidth={6} strokeLinecap="round" /></svg>
          </div>
        );
      }) : null}
      {/* a Prolog term: a tree with no arrows into it */}
      {S.on('prolog') ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: S.lin('prolog', 12)}} width={1} height={1}>
        {[[1700, 700, 1650, 780], [1700, 700, 1760, 780], [1760, 800, 1760, 870]].map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke={C.dim} strokeWidth={3} />)}
        {[[1700, 690, 'f'], [1650, 800, 'a'], [1760, 800, 'g'], [1760, 890, 'b']].map(([x, y, t], i) => <text key={i} x={x as number} y={y as number} textAnchor="middle" fill={t === 'f' || t === 'g' ? C.blue : C.text} fontFamily={MONO} fontWeight={700} fontSize={32}>{t}</text>)}
        <text x={1810} y={700} fill={C.dim} fontFamily={FONT} fontSize={20}>a term</text>
      </svg> : null}
      <Takeaway at="left" d={24}>Take away <span style={{fontFamily: MONO}}>free</span> and <span style={{fontFamily: MONO}}>&</span>, and a reference can't outlive what it points to.</Takeaway>
    </>
  );
};
