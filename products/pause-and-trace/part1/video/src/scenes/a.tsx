// Chapters 0–1: intro, Toolkit A (passing a parameter), Problem 1 (one fragment, three answers).
import React from 'react';
import {C, FONT, MONO, rgba, useS, Arrow, Svg, interpolate, CL} from '../kit';
import {L, INK, QScene, QStrip, Answer, Takeaway, Toolkit, Listing, Cell, Rows, Lab, Mono, Illus, codeX, codeY, ez, lerp, clamp01, typedN} from '../series';
import {runP1, Mode} from '../model';

// ================================================================ S0001 intro: the four-step strip as four memory cells
export const S0001: React.FC = () => {
  const S = useS();
  const title = 'Pause and Trace', sub = 'Names, Cells and Frames';
  const n1 = typedN(S, title.length, S.at('title'), S.at('title', 22));
  const n2 = typedN(S, sub.length, S.at('title', 18), S.at('title', 40));
  const cw = 330, ch = 150, gap = 46, x0 = (1920 - (4 * cw + 3 * gap)) / 2, cy = 640;
  const fills: {t: string; at: string; d?: number}[] = [
    {t: 'Question', at: 'pause'}, {t: '4 s', at: 'quiet'}, {t: 'Answer', at: 'trace'}, {t: 'In plain words', at: 'trace', d: 8},
  ];
  const cellsP = S.on('cells') ? ez(S, 'cells', 16) : 0;
  return (
    <>
      <Mono x={x0} y={240} s={120} c={C.text} style={{fontFamily: FONT, fontWeight: 800}}>{title.slice(0, n1)}</Mono>
      <Mono x={x0 + 6} y={400} s={64} c={C.teal} style={{fontFamily: FONT, fontWeight: 700}}>{sub.slice(0, n2)}</Mono>
      {fills.map((fl, i) => {
        const x = x0 + i * (cw + gap);
        const dropP = S.on(fl.at, fl.d || 0) ? S.sp(fl.at, fl.d || 0, {damping: 12, stiffness: 150}) : 0;
        return (
          <React.Fragment key={i}>
            <Cell x={x} y={cy + (1 - cellsP) * 30} w={cw} h={ch} o={cellsP} addr={String(100 + 4 * i)} color={C.slate} s={46}
              v={dropP > 0 ? <span style={{display: 'inline-flex', alignItems: 'center', gap: 16, fontFamily: FONT, fontWeight: 800, fontSize: fl.t.length > 9 ? 38 : 46, transform: `translateY(${(1 - dropP) * -90}px)`, opacity: clamp01(dropP * 2), color: i === 1 ? C.amber : C.text}}>
                {i === 1 ? <svg width={46} height={46}><circle cx={23} cy={23} r={18} fill="none" stroke={C.amber} strokeWidth={6} /></svg> : null}{fl.t}</span> : null} />
            {i < 3 ? <Lab x={x + cw + 6} y={cy + ch / 2 - 22} s={36} c={C.dim} o={cellsP}>→</Lab> : null}
          </React.Fragment>
        );
      })}
      <Illus x={x0} y={cy + ch + 26} t="addresses: illustration" o={cellsP} />
    </>
  );
};

// ================================================================ S0101 Toolkit A: passing a parameter
const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
/** The three mechanism pictures, small: value (grey copy), reference (blue viewport), name (violet recipe card). */
const MiniMech: React.FC<{x: number; y: number; kind: Mode; o?: number}> = ({x, y, kind, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 190, height: 120, opacity: o}}>
    {kind === 'value' ? <>
      <div style={{position: 'absolute', left: 14, top: 10, width: 70, height: 56, borderRadius: 8, border: `2.5px solid ${INK.value}`, background: rgba(INK.value, 0.12), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>10</div>
      <div style={{position: 'absolute', left: 104, top: 10, width: 70, height: 56, borderRadius: 8, border: `2.5px solid ${INK.value}`, background: rgba(INK.value, 0.28), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>10</div>
      <div style={{position: 'absolute', left: 104, top: 70, width: 70, textAlign: 'center', fontFamily: MONO, fontSize: 18, color: C.dim}}>x</div>
    </> : kind === 'reference' ? <>
      <div style={{position: 'absolute', left: 50, top: 10, width: 80, height: 56, borderRadius: 8, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.12), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>10</div>
      <div style={{position: 'absolute', left: 42, top: 2, width: 96, height: 72, borderRadius: 10, border: `4px solid ${INK.ref}`}} />
      <div style={{position: 'absolute', left: 42, top: 76, width: 96, textAlign: 'center', fontFamily: MONO, fontSize: 18, color: INK.ref, fontWeight: 700}}>x</div>
    </> : <>
      <div style={{position: 'absolute', left: 40, top: 12, width: 104, height: 52, borderRadius: 8, background: rgba(INK.name, 0.2), border: `2.5px solid ${INK.name}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: INK.name, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>a[i]</div>
      <div style={{position: 'absolute', left: 40, top: 70, width: 104, textAlign: 'center', fontFamily: MONO, fontSize: 18, color: INK.name, fontWeight: 700}}>x</div>
    </>}
    <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center', fontFamily: FONT, fontSize: 19, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: kind === 'value' ? INK.value : kind === 'reference' ? INK.ref : INK.name}}>{kind}</div>
  </div>
);

export const S0101: React.FC = () => {
  const S = useS();
  // device geometry
  const ax = 1500, ay = 300, cw = 180, chh = 120;       // a[1]
  const ix = 1210, iy = 300;                            // i
  const xx = 1500, xy = 570;                            // where the formal x waits
  const copyP = S.on('copied') ? ez(S, 'copied', 24) : 0;
  const valueOut = S.on('own') ? S.lin('own', 10) : 0;
  const viewP = S.on('own') ? ez(S, 'own', 22, 4) : 0;
  const viewOut = S.on('text') ? S.lin('text', 12) : 0;
  const cardP = S.on('text') ? S.sp('text', 8) : 0;
  const one = runP1('value').copied; // the copied value, 10
  return (
    <>
      <Toolkit title="Passing a parameter" w={1000} rows={[
        {at: 'formal', k: 'Formal and actual:', t: <>in {m('procedure p(x)')}, {m('x')} is the formal; in the call {m('p(a[i])')}, {m('a[i]')} is the actual.</>},
        {at: 'value', k: 'By value:', t: <>the actual's value is copied into a fresh cell for {m('x')}. Changing {m('x')} changes only the copy.</>},
        {at: 'ref', k: 'By reference:', t: <>{m('x')} names the actual's own cell, the one it denotes <i>at the call</i>. Changing {m('x')} changes that cell.</>},
        {at: 'name', k: 'By name:', t: <>{m('x')} stands for the actual's <i>text</i>, re-evaluated in the caller's environment every time {m('x')} is used.</>},
      ]} />
      {/* the tiny store */}
      <Cell x={ix} y={iy} w={130} h={chh} label="i" v="1" s={52} />
      <Cell x={ax} y={ay} w={cw} h={chh} label="a[1]" v={String(one)} s={52} />
      {/* the formal, unbound until a mechanism binds it */}
      <div style={{position: 'absolute', left: xx, top: xy, width: cw, height: chh, boxSizing: 'border-box', borderRadius: 12, border: `3px dashed ${rgba(C.dim, 0.5 * (1 - copyP))}`}} />
      <Lab x={xx - 56} y={xy + 30} s={34} c={C.dim} style={{fontFamily: MONO}}>x</Lab>
      {/* by value: a translucent copy of 10 lifts off a[1] and settles in a new grey cell for x */}
      {copyP > 0 && valueOut < 1 ? <>
        <Cell x={xx} y={xy} w={cw} h={chh} color={INK.value} v="" o={clamp01(copyP * 2) * (1 - valueOut)} />
        <Mono x={lerp(ax, xx, copyP) + cw / 2 - 31} y={lerp(ay, xy, copyP) + 28 - Math.sin(copyP * Math.PI) * 60} s={52} c={C.text} o={(0.45 + 0.55 * copyP) * (1 - valueOut)}>{String(one)}</Mono>
      </> : null}
      {/* by reference: a blue viewport labelled x slides onto a[1] itself */}
      {viewP > 0 && viewOut < 1 ? (
        <div style={{position: 'absolute', left: lerp(xx, ax, viewP) - 10, top: lerp(xy, ay, viewP) - 10, width: cw + 20, height: chh + 20, borderRadius: 16, border: `6px solid ${INK.ref}`, opacity: clamp01(viewP * 2) * (1 - viewOut), transform: `translateY(${-viewOut * 60}px)`, boxShadow: `0 0 30px ${rgba(INK.ref, 0.4)}`}}>
          <div style={{position: 'absolute', right: -6, top: -40, background: INK.ref, color: C.bg, fontFamily: MONO, fontWeight: 700, fontSize: 24, borderRadius: '8px 8px 0 0', padding: '2px 14px'}}>x</div>
        </div>
      ) : null}
      {/* by name: a violet recipe card a[i] clipped to x; each use follows it to i, then to the cell it names */}
      {cardP > 0 ? <>
        <div style={{position: 'absolute', left: xx - 10, top: xy + 6, width: cw + 20, height: 104, transform: `translateY(${(1 - cardP) * 50}px) rotate(${(1 - cardP) * -8}deg)`, opacity: clamp01(cardP * 1.6), borderRadius: 10, background: rgba(INK.name, 0.18), border: `3px solid ${INK.name}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: INK.name}}>
          a[i]
          <div style={{position: 'absolute', left: cw / 2 - 6, top: -18, width: 32, height: 30, borderRadius: 6, background: C.slate, opacity: 0.9}} />
        </div>
        <Lab x={xx + cw + 22} y={xy + 30} s={24} c={INK.name}>recipe</Lab>
      </> : null}
      <Svg>
        <Arrow x1={xx + 10} y1={xy + 20} x2={ix + 65} y2={iy + chh + 52} at="use" color={INK.name} w={5} bend={30} />
        <Arrow x1={ix + 130} y1={iy + chh / 2} x2={ax - 8} y2={ay + chh / 2} at="use" d={16} color={INK.name} w={5} bend={-30} />
      </Svg>
      {S.on('use') ? <Lab x={ix + 140} y={iy - 50} s={22} c={INK.name} o={S.lin('use', 10, 24)}>i is 1, so a[1]</Lab> : null}
      {/* legend: the three small pictures, kept for Problem 1 */}
      <Lab x={1180} y={790} s={20} c={C.dim} o={S.on('use') ? S.lin('use', 12, 30) : 0} style={{letterSpacing: 2, textTransform: 'uppercase'}}>legend</Lab>
      <MiniMech x={1180} y={826} kind="value" o={S.on('ref') ? S.lin('ref', 12) : 0} />
      <MiniMech x={1400} y={826} kind="reference" o={S.on('name') ? S.lin('name', 12) : 0} />
      <MiniMech x={1620} y={826} kind="name" o={S.on('use') ? S.lin('use', 12, 30) : 0} />
    </>
  );
};

// ================================================================ S0102 Problem 1 question
export const S0102: React.FC = () => (
  <QScene k={1} n={5} text={[
    'Write one short program fragment that gives a different result under each of ',
    {t: 'call-by-value', c: INK.value, at: 'v'}, ', ', {t: 'call-by-reference', c: INK.ref, at: 'r'}, ' and ', {t: 'call-by-name', c: INK.name, at: 'n'},
    '. Explain how it shows the differences. Aim for the smallest fragment that does it.',
  ]} />
);

// ================================================================ S0103 W1: what is essential
const FRAG = `var i : integer;  a : array [1..2] of integer;

procedure p(x : integer);
begin  i := 2;  x := 0  end;

begin  i := 1;  a[1] := 10;  a[2] := 20;  p(a[i])  end`;
const FL = FRAG.split('\n');
const P1STRIP = 'One fragment, three results: call-by-value, call-by-reference, call-by-name';

export const S0103: React.FC = () => {
  const S = useS();
  const cx = 100, cy = 236, s = 30, w = 1100;
  const col = (line: number, sub: string, from = 0) => FL[line - 1].indexOf(sub, from);
  const typeF = (i: number) => clamp01((S.f - S.at('code', 4 + i * 6)) / 14);
  // the box round x := 0, and the i inside a[i]
  const bx = codeX(cx, s, col(4, 'x := 0')) - 6, by = codeY(cy, s, 4) - s * 0.78, bw = 6 * s * 0.6 + 12;
  const asgP = S.on('asg') ? ez(S, 'asg', 14) : 0;
  const iCol = col(6, 'a[i]') + 2;
  const i0x = codeX(cx, s, iCol) + s * 0.3, i0y = codeY(cy, s, 6) - s * 0.62;
  const i2x = codeX(cx, s, col(4, 'i := 2')) + s * 0.3, i2y = codeY(cy, s, 4) + s * 0.6;
  // the time ruler under the code
  const ry = 760, rx0 = 150, rx1 = 1720;
  const tCall = 360, tI2 = 860, tX0 = 1300;
  const rulerP = S.on('call') ? ez(S, 'call', 16, -10) : 0;
  return (
    <>
      <QStrip k={1} n={5} text={P1STRIP} shrink />
      <Listing x={cx} y={cy} w={w} s={s} code={FRAG} lang="pascal" show={typeF} />
      {asgP > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        <rect x={bx} y={by} width={bw} height={s * 1.5} rx={8} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray={`${2 * (bw + s * 1.5)}`} strokeDashoffset={2 * (bw + s * 1.5) * (1 - asgP)} />
      </svg> : null}
      <Svg>
        <Arrow x1={i0x} y1={i0y} x2={i2x} y2={i2y} at="loc" color={C.gold} w={4} dash bend={0} dur={18} />
      </Svg>
      <Rows x={1260} y={250} w={560} s={31} rows={[
        {at: 'first', t: <>An assignment to the formal</>, why: <>so value differs from the other two</>, c: C.slate},
        {at: 'second', t: <>An actual whose <i>location</i> depends on a variable the procedure changes first</>, why: <>so reference differs from name</>, c: C.slate},
      ]} whyBelow num gap={34} />
      {/* the time ruler: one marker for the call; the two mechanisms find the location at different times */}
      {rulerP > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: rulerP}} width={1} height={1}>
        <line x1={rx0} y1={ry} x2={rx0 + (rx1 - rx0) * rulerP} y2={ry} stroke={C.line} strokeWidth={5} strokeLinecap="round" />
        {[{t: tCall, l: 'p(a[i])'}, {t: tI2, l: 'i := 2'}, {t: tX0, l: 'x := 0'}].map((e, i) => (
          <g key={i}><circle cx={rx0 + e.t} cy={ry} r={8} fill={C.dim} /><text x={rx0 + e.t} y={ry + 50} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={30}>{e.l}</text></g>
        ))}
        <text x={rx1 + 16} y={ry + 8} fill={C.dim} fontFamily={FONT} fontSize={26}>time</text>
      </svg> : null}
      {S.on('call') ? <div style={{position: 'absolute', left: rx0 + tCall - 5, top: ry - 70 + (1 - S.sp('call')) * -40, width: 10, height: 62, borderRadius: 5, background: INK.ref, opacity: clamp01(S.sp('call') * 2)}}>
        <Lab x={-70} y={-44} s={30} c={INK.ref}>at the call</Lab></div> : null}
      {S.on('use') ? <div style={{position: 'absolute', left: rx0 + tX0 - 5, top: ry - 70 + (1 - S.sp('use')) * -40, width: 10, height: 62, borderRadius: 5, background: INK.name, opacity: clamp01(S.sp('use') * 2)}}>
        <Lab x={-66} y={-44} s={30} c={INK.name}>at the use</Lab></div> : null}
    </>
  );
};

// ================================================================ S0104 W2: the three runs, one store replayed three times
const TAKES: {mode: Mode; start: string; zero: string; c: string}[] = [
  {mode: 'value', start: 'val', zero: 'zero1', c: INK.value},
  {mode: 'reference', start: 'ref', zero: 'zero2', c: INK.ref},
  {mode: 'name', start: 'name', zero: 'zero3', c: INK.name},
];
export const S0104: React.FC = () => {
  const S = useS();
  const runs = TAKES.map(t => runP1(t.mode));
  const ti = TAKES.reduce((a, t, i) => (S.on(t.start) ? i : a), 0);
  const tk = TAKES[ti], run = runs[ti];
  const st = S.at(tk.start);
  // within a take: rewind (frames 0–10 from its start), i := 2 (frame 14 or the {two} cue), then x := 0 (its zero cue)
  const rew = ti > 0 ? clamp01((S.f - st) / 10) : 1;
  const iSet = tk.mode === 'name' ? S.on('two') : S.f >= st + 16;
  const zeroed = S.on(tk.zero);
  const prev = ti > 0 ? runs[ti - 1].final : run.steps[0];
  const cur = zeroed ? run.final : iSet ? run.steps[1] : run.steps[0];
  const shown = rew < 1 ? prev : cur;
  const rolling = rew < 1; // values run backwards during the rewind
  const cy = 300, cells = [{k: 'i', x: 150, v: shown.i}, {k: 'a[1]', x: 340, v: shown.a[1]}, {k: 'a[2]', x: 530, v: shown.a[2]}];
  const zp = zeroed ? S.sp(tk.zero) : 0;
  const changed = (k: string) => zeroed && ((tk.mode === 'reference' && k === 'a[1]') || (tk.mode === 'name' && k === 'a[2]'));
  const three = S.on('three');
  return (
    <>
      <QStrip k={1} n={5} text={P1STRIP} />
      {/* take label */}
      <Lab x={150} y={222} s={26} c={tk.c} style={{letterSpacing: 2, textTransform: 'uppercase'}}>{`take ${ti + 1} · ${tk.mode}`}</Lab>
      {rolling ? <Lab x={470} y={222} s={24} c={C.dim}>◀◀ rewind</Lab> : null}
      {cells.map(c => (
        <Cell key={c.k} x={c.x} y={cy} w={150} h={100} label={c.k} v={String(c.v)} vColor={changed(c.k) ? C.red : undefined}
          style={{filter: rolling ? `blur(${(1 - rew) * 1.5}px)` : undefined, transform: changed(c.k) ? `scale(${1 + 0.08 * Math.sin(zp * Math.PI)})` : undefined}} />
      ))}
      {/* take 1: a private grey cell for x */}
      {tk.mode === 'value' && S.on('val', 6) ? <Cell x={760} y={cy} w={150} h={100} color={INK.value} label="x" v={String(zeroed ? run.local : 10)} o={S.lin('val', 10, 6)} vColor={zeroed ? C.red : undefined} /> : null}
      {/* take 2: the blue viewport on a[1] (callback to the Toolkit card) */}
      {tk.mode === 'reference' && S.on('ref', 8) ? (
        <div style={{position: 'absolute', left: 328, top: cy - 12 - (1 - S.sp('ref', 8)) * 50, width: 174, height: 124, borderRadius: 16, border: `6px solid ${INK.ref}`, opacity: clamp01(S.sp('ref', 8) * 2)}}>
          <div style={{position: 'absolute', right: -6, top: -40, background: INK.ref, color: C.bg, fontFamily: MONO, fontWeight: 700, fontSize: 24, borderRadius: '8px 8px 0 0', padding: '2px 14px'}}>x</div>
        </div>
      ) : null}
      {tk.mode === 'reference' && S.on('ref', 8) ? <Lab x={760} y={cy + 4} s={25} c={INK.ref} o={S.lin('ref', 10, 14)} w={220}>the viewport, from the toolkit card</Lab> : null}
      {/* take 3: the violet recipe card, read at the use: through i to a[2] */}
      {tk.mode === 'name' && S.on('name', 6) ? <>
        <div style={{position: 'absolute', left: 760, top: cy + 4, width: 150, height: 92, borderRadius: 10, background: rgba(INK.name, 0.18), border: `3px solid ${INK.name}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 700, color: INK.name, opacity: S.lin('name', 10, 6)}}>a[i]</div>
        <Lab x={760} y={cy + 108} s={24} c={INK.name} style={{fontFamily: MONO}}>x</Lab>
        <Svg>
          <Arrow x1={800} y1={cy - 4} x2={225} y2={cy - 12} at="two" d={8} color={INK.name} w={5} bend={80} dur={16} />
          <Arrow x1={245} y1={cy - 14} x2={600} y2={cy - 10} at="two" d={22} color={INK.name} w={5} bend={-50} dur={14} />
        </Svg>
      </> : null}
      {/* snapshots, one per take */}
      {TAKES.map((t, i) => {
        if (!S.on(t.zero, 16)) return null;
        const p = S.sp(t.zero, 16);
        const f = runs[i].final;
        return (
          <div key={t.mode} style={{position: 'absolute', left: 1010 + i * 275, top: 236, width: 250, opacity: clamp01(p * 1.6), transform: `translateY(${(1 - p) * 30}px) scale(${three ? 1 + 0.05 * S.ease('three', 12) : 1})`, boxSizing: 'border-box', borderRadius: 14, border: `${three ? 4 : 2}px solid ${t.c}`, background: rgba(t.c, 0.1), padding: '10px 16px'}}>
            <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: t.c}}>{t.mode}</div>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: three ? 800 : 600, color: C.text, marginTop: 4}}>a = {f.a[1]}, {f.a[2]}</div>
          </div>
        );
      })}
      {/* the table, a row per take */}
      <div style={{position: 'absolute', left: 100, top: 520, width: 1720, fontFamily: FONT}}>
        <div style={{display: 'flex', fontSize: 21, fontWeight: 800, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase', padding: '0 20px 8px', opacity: S.on('zero1', 10) ? 1 : 0}}>
          <div style={{width: 260}}>Mechanism</div><div style={{flex: 1}}>What x := 0 does</div><div style={{width: 150, textAlign: 'center'}}>a[1]</div><div style={{width: 150, textAlign: 'center'}}>a[2]</div>
        </div>
        {TAKES.map((t, i) => {
          if (!S.on(t.zero, 10)) return null;
          const p = ez(S, t.zero, 14, 10);
          const f = runs[i].final;
          const what = t.mode === 'value' ? "sets p's own copy of 10" : t.mode === 'reference' ? `sets the cell named at the call, ${runs[i].wrote}` : `re-evaluates a[i] now, with i = 2: sets ${runs[i].wrote}`;
          return (
            <div key={t.mode} style={{display: 'flex', alignItems: 'center', fontSize: 29, color: C.text, padding: '9px 20px', marginTop: 6, borderRadius: 10, background: rgba(t.c, 0.08), borderLeft: `6px solid ${t.c}`, opacity: p, transform: `translateX(${(1 - p) * 30}px)`}}>
              <div style={{width: 254, fontWeight: 800, color: t.c}}>{t.mode}</div><div style={{flex: 1}}>{what}</div>
              <div style={{width: 150, textAlign: 'center', fontFamily: MONO, fontWeight: 800}}>{f.a[1]}</div><div style={{width: 150, textAlign: 'center', fontFamily: MONO, fontWeight: 800}}>{f.a[2]}</div>
            </div>
          );
        })}
      </div>
      <Answer x={100} y={802} w={1720} at="three" s={31}>Value leaves a alone; reference zeroes a[1]; name zeroes a[2].</Answer>
      <Takeaway at="three" d={22} s={28}>Value copies a value; reference fixes a location at the call; name finds it again at every use.</Takeaway>
    </>
  );
};
