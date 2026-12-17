// Chapters 0–1: intro, Toolkit D (types and checking), Problem 1 (type safety, four parts).
import React from 'react';
import {pixelate} from '@remotion/effects/pixelate';
import {C, FONT, MONO, rgba, useS, Arrow, Svg, interpolate, CL, Num} from '../kit';
import {L, QScene, QStrip, Answer, Wrong, Takeaway, Toolkit, Listing, Pane, Rows, Lab, Mono, Illus, Fx, ez, lerp, clamp01, typedN} from '../series';
import {p1, ifTree, floatBits, SRC} from '../model';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
const tyc = (t: string) => m(t, C.blue);

// ================================================================ S0001 intro: the four-step strip written as a function type
export const S0001: React.FC = () => {
  const S = useS();
  const title = 'Pause and Trace', sub = 'What Types Promise';
  const n1 = typedN(S, title.length, S.at('title'), S.at('title', 22));
  const n2 = typedN(S, sub.length, S.at('title', 18), S.at('title', 40));
  const words = ['Question', '4 s', 'Answer', 'In plain words'];
  const s = 58, cw = s * 0.6;
  // lay the words out on one line, with room for " -> " between them
  const text = words.join(' -> ');
  const x0 = (1920 - text.length * cw) / 2 - 120, y = 620;
  let col = 0;
  const pos = words.map(w => { const c = col; col += w.length + 4; return c; });
  const chipP = S.on('work') ? S.sp('work', 0, {damping: 12, stiffness: 140}) : 0;
  return (
    <>
      <Mono x={x0} y={250} s={120} c={C.text} style={{fontFamily: FONT, fontWeight: 800}}>{title.slice(0, n1)}</Mono>
      <Mono x={x0 + 6} y={410} s={64} c={C.teal} style={{fontFamily: FONT, fontWeight: 700}}>{sub.slice(0, n2)}</Mono>
      {words.map((w, i) => {
        const on = S.on('words', i * 9);
        const p = on ? ez(S, 'words', 14, i * 9) : 0;
        return <Mono key={i} x={x0 + pos[i] * cw} y={y + (1 - p) * 24} s={s} o={p} c={i === 1 ? C.amber : C.text}>{w}</Mono>;
      })}
      {words.slice(0, 3).map((w, i) => {
        const p = S.on('quiet') ? ez(S, 'quiet', 14, i * 6) : 0;
        const ax = x0 + (pos[i] + w.length + 1) * cw;
        return (
          <svg key={i} style={{position: 'absolute', left: ax - 4, top: y + 14, overflow: 'visible'}} width={cw * 2 + 8} height={s}>
            <line x1={4} y1={s * 0.5} x2={4 + (cw * 2 - 14) * p} y2={s * 0.5} stroke={C.violet} strokeWidth={6} strokeLinecap="round" />
            {p > 0.8 ? <polygon points={`${cw * 2 + 2},${s * 0.5} ${cw * 2 - 18},${s * 0.5 - 12} ${cw * 2 - 18},${s * 0.5 + 12}`} fill={C.violet} opacity={(p - 0.8) * 5} /> : null}
          </svg>
        );
      })}
      {chipP > 0 ? (
        <div style={{position: 'absolute', left: x0 + text.length * cw + 34, top: y + 6, transform: `translateX(${(1 - chipP) * 60}px)`, opacity: clamp01(chipP * 2), display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.dim}}>:</span>
          <span style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.blue, background: rgba(C.blue, 0.14), border: `2.5px solid ${rgba(C.blue, 0.75)}`, borderRadius: 999, padding: '6px 24px'}}>strip</span>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0101 Toolkit D: types and checking
export const S0101: React.FC = () => {
  const S = useS();
  // device: + with its signature, two argument slots; 3 and "a" slide in on "the wrong kind of value"
  const px = 1530, py = 360;
  const slots = [{x: 1340, v: '3', t: 'int', ok: true, d: 0}, {x: 1580, v: '"a"', t: 'string', ok: false, d: 16}];
  const devP = S.on('err') ? ez(S, 'err', 16) : 0;
  const apartP = S.on('apart') ? ez(S, 'apart', 14) : 0;
  return (
    <>
      <Toolkit title="Types and checking" w={1080} s={30} rows={[
        {at: 'err', k: 'Type error:', t: <>an operation applied to a value of the wrong type, like adding a string to a number.</>},
        {at: 'safe', k: 'Type safe:', t: <>no run of the program has a type error.</>},
        {at: 'check', k: 'Static checking:', t: <>before the run, from the text. <b style={{color: C.teal}}>Dynamic checking:</b> during the run, on the values.</>},
        {at: 'strong', k: 'Strongly typed:', t: <>no type error goes undetected. <span style={{display: 'inline-flex', alignItems: 'center', gap: 14}}><i>Strong</i><span style={{display: 'inline-block', width: 3, height: 40 * apartP, background: C.amber, borderRadius: 2, verticalAlign: 'middle', margin: `0 ${4 + 10 * apartP}px`}} /></span>is not the same as <i>static</i>.</>},
        {at: 'eq', k: 'Equivalence:', t: <><i>structural</i>, the same if built the same way; <i>by name</i>, the same only if the same name.</>},
      ]} />
      <div style={{position: 'absolute', left: 0, top: 0, opacity: devP}}>
        <Mono x={px - 190} y={py - 140} s={36} c={C.blue}>int * int -&gt; int</Mono>
        <div style={{position: 'absolute', left: px - 60, top: py - 60, width: 120, height: 120, borderRadius: 60, background: rgba(C.violet, 0.18), border: `4px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 70, fontWeight: 700, color: C.text}}>+</div>
        <Svg>
          <line x1={px - 40} y1={py + 50} x2={slots[0].x + 90} y2={py + 134} stroke={C.line} strokeWidth={5} />
          <line x1={px + 40} y1={py + 50} x2={slots[1].x + 90} y2={py + 134} stroke={C.line} strokeWidth={5} />
        </Svg>
        {slots.map((sl, i) => {
          const p = S.on('wrong') ? ez(S, 'wrong', 18, sl.d) : 0;
          const tx = lerp(sl.x + 20, sl.x + 20, p), ty = lerp(py + 470, py + 190, p);
          return (
            <React.Fragment key={i}>
              <Lab x={sl.x} y={py + 140} w={180} center s={24} c={C.dim} style={{fontFamily: MONO}}>needs int</Lab>
              <div style={{position: 'absolute', left: sl.x, top: py + 175, width: 180, height: 96, boxSizing: 'border-box', borderRadius: 14, border: `3px dashed ${rgba(C.dim, 0.6)}`}} />
              {p > 0 ? <div style={{position: 'absolute', left: tx, top: ty, width: 140, height: 72, borderRadius: 12, background: C.panel2, border: `3px solid ${p >= 1 ? (sl.ok ? C.blue : C.red) : C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.text}}>{sl.v}</div> : null}
              {p >= 1 ? <Lab x={sl.x} y={py + 290} w={180} center s={30} c={sl.ok ? C.blue : C.red} style={{fontFamily: MONO}}>{sl.ok ? 'int ✓' : 'string ✗'}</Lab> : null}
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};

// ================================================================ Problem 1, question cards and strips
const Q1 = 'What is type safety? What process guarantees it, and how does that process work?';
const Q2 = 'Is C a type-safe language? Why or why not?';
const Q3 = 'Static vs dynamic checking. Can a dynamically checked language be strongly typed?';
const Q4 = 'An ML program the checker rejects, but that would run without a type error';

export const S0102: React.FC = () => (
  <QScene k={1} n={5} part={1} parts={4} text={[
    'What is ', {t: 'type safety', c: C.gold, at: 'q', b: true}, '? What process do languages use to guarantee it, and how does that process work?',
  ]} />
);

// ================================================================ S0103 W1: one rule per node, bottom up
export const S0103: React.FC = () => {
  const S = useS();
  const T = ifTree();
  // the tree of  if x > 0 then 1 else "no"
  type N = {id: string; x: number; y: number; t: string; ty: string; leaf?: boolean};
  const nodes: N[] = [
    {id: 'if', x: 1520, y: 330, t: 'if', ty: '✗'},
    {id: 'gt', x: 1280, y: 520, t: '>', ty: T.gt},
    {id: 'one', x: 1520, y: 520, t: '1', ty: T.one, leaf: true},
    {id: 'no', x: 1740, y: 520, t: '"no"', ty: T.no, leaf: true},
    {id: 'x', x: 1170, y: 710, t: 'x', ty: T.x, leaf: true},
    {id: 'z', x: 1390, y: 710, t: '0', ty: T.zero, leaf: true},
  ];
  const E = [['if', 'gt'], ['if', 'one'], ['if', 'no'], ['gt', 'x'], ['gt', 'z']];
  const by = (id: string) => nodes.find(n => n.id === id)!;
  const treeP = S.on('rules') ? ez(S, 'rules', 18, 20) : 0;
  // the checking line rises from below the leaves to the if node
  const lineY = S.on('up') ? interpolate(S.f, [S.at('up'), S.at('gt'), S.at('branches') - 6], [800, 545, 355], CL) : 800;
  const lineOn = S.on('up') && !S.on('tags', 20);
  const gtTyped = S.on('gt');
  const ifStop = S.on('branches');
  return (
    <>
      <QStrip k={1} n={5} part={1} parts={4} text={Q1} shrink />
      <Rows x={100} y={225} w={830} s={29} gap={26} whyBelow rows={[
        {at: 'safety', t: <><b style={{color: C.gold}}>Type safety:</b> no run ever applies an operation to operands of the wrong type.</>, why: <>nothing adds a string to an integer, calls a number, or reads a float's bits as a pointer</>},
        {at: 'checking', t: <><b style={{color: C.gold}}>The process: type checking.</b> Every operation has a rule:</>, why: <>{m('+ : int * int -> int')}; a function {m('A -> B')} applied to an {m('A')} gives a {m('B')}; both branches of an {m('if')} have one type</>},
        {at: 'leaves', t: <><b style={{color: C.gold}}>How it works:</b> type the leaves, then work up the syntax tree, applying each node's rule to its children's types.</>, why: <>a node whose rule doesn't fit is a type error: the program is rejected before it runs</>},
        {at: 'tags', t: <><b style={{color: C.gold}}>Dynamically:</b> each value carries a tag; each operation checks its operands' tags first.</>, why: <>and stops with an error instead of computing nonsense</>},
      ]} />
      <div style={{opacity: treeP}}>
        <Mono x={1120} y={222} s={34} c={C.text}>{'if x > 0 then 1 else "no"'}</Mono>
        <Svg>
          {E.map(([a, b], i) => <line key={i} x1={by(a).x} y1={by(a).y + 34} x2={by(b).x} y2={by(b).y - 34} stroke={C.line} strokeWidth={4} />)}
        </Svg>
        {nodes.map(n => {
          const red = ifStop && (n.id === 'one' || n.id === 'no');
          return (
            <React.Fragment key={n.id}>
              <div style={{position: 'absolute', left: n.x - 70, top: n.y - 36, width: 140, height: 72, borderRadius: 14, background: C.panel2, border: `3px solid ${red ? C.red : n.id === 'if' && ifStop ? C.red : C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>{n.t}</div>
              {/* dynamic tags: a small gold tab on each leaf value */}
              {n.leaf && S.on('tags') ? <div style={{position: 'absolute', left: n.x + 46, top: n.y - 52, width: 38, height: 26, borderRadius: '6px 6px 2px 2px', background: C.gold, opacity: S.lin('tags', 10, 6), transform: `scale(${S.sp('tags', 6)})`}} /> : null}
            </React.Fragment>
          );
        })}
        {/* leaf types on "types the leaves" */}
        {nodes.filter(n => n.leaf).map((n, i) => S.on('leaves', i * 4) ? (
          <Lab key={n.id} x={n.x - 80} y={n.y + 42} w={160} center s={27} c={ifStop && (n.id === 'one' || n.id === 'no') ? C.red : C.blue} o={S.lin('leaves', 10, i * 4)} style={{fontFamily: MONO}}>{n.ty}</Lab>
        ) : null)}
        {/* the > node: its rule shows for a moment, then its type */}
        {S.on('gt', -12) && !S.on('gt', 30) ? <Mono x={by('gt').x - 318} y={by('gt').y - 18} s={22} c={C.dim} o={S.lin('gt', 8, -12)}>{'int * int -> bool'}</Mono> : null}
        {gtTyped ? <Lab x={by('gt').x - 250} y={by('gt').y - 16} s={28} c={C.blue} o={S.lin('gt', 10, 14)} style={{fontFamily: MONO}}>{S.on('gt', 30) ? `${T.gt} ✓` : ''}</Lab> : null}
        {ifStop ? <Mono x={by('if').x + 86} y={by('if').y - 22} s={24} c={C.red} o={S.lin('branches', 10)}>{`${T.whole.a} ≠ ${T.whole.b}`}</Mono> : null}
        {lineOn ? <div style={{position: 'absolute', left: 1080, top: lineY, width: 760, height: 4, background: `linear-gradient(90deg, transparent, ${C.teal}, transparent)`, opacity: ifStop ? 0.5 : 0.9}} /> : null}
        <Wrong x={1340} y={820} at="branches" d={8} s={28} size={56} reason="rejected before it runs" />
      </div>
      <Takeaway at="tags" d={40} s={28}>Type checking applies one rule per node, bottom up, and rejects the first node that doesn't fit.</Takeaway>
    </>
  );
};

// ================================================================ S0104 Q2
export const S0104: React.FC = () => (
  <QScene k={1} n={5} part={2} parts={4} text={['Is ', {t: 'C', c: C.gold, at: 'q', b: true}, ' a type-safe language? Why or why not?']} />
);

// ================================================================ S0105 W2: a float read as an int
const UNION = `union num { int i; float f; };
union num u;
u.f = 1.0f;
printf("%d\\n", u.i);       /* prints 1065353216 */`;
export const S0105: React.FC = () => {
  const S = useS();
  const fb = floatBits(1);
  const bits = fb.bits.replace(/ /g, '');
  const cx = 1020, cy = 300, cw = 800, chh = 120;
  const glyphOn = S.on('store');
  const pix = S.on('read') ? interpolate(S.f, [S.at('read'), S.at('read', 14)], [1, 30], CL) : 1;
  const breakP = S.on('read', 12) ? ez(S, 'read', 18, 12) : 0;   // squares fall into the 32 bit cells
  const countOn = S.on('billion');
  const bw = 22, bg = 1.6, bx0 = cx + (cw - 32 * (bw + bg)) / 2, by0 = cy + (chh - 40) / 2;
  const groups = [{a: 0, b: 1, t: 'sign'}, {a: 1, b: 9, t: 'exponent'}, {a: 9, b: 32, t: 'fraction'}];
  return (
    <>
      <QStrip k={1} n={5} part={2} parts={4} text={Q2} shrink />
      <Answer x={100} y={225} w={860} at="no" s={30}>No. C's checker accepts programs that misinterpret memory.</Answer>
      <Listing x={100} y={395} w={860} s={25} code={UNION} lang="c" show={i => S.on('no', 10) ? clamp01((S.f - S.at('no', 10 + i * 6)) / 10) : 0} />
      {/* the union u: one cell, drawn as a strip */}
      <Lab x={cx} y={cy - 46} s={26} c={C.dim} style={{fontFamily: MONO}}>u  (u.f and u.i: one cell)</Lab>
      <div style={{position: 'absolute', left: cx, top: cy, width: cw, height: chh, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.1), overflow: 'hidden'}} />
      {glyphOn && breakP < 1 ? (
        <div style={{position: 'absolute', left: cx + 3, top: cy + 3, opacity: 1 - breakP}}>
          <Fx w={cw - 6} h={chh - 6} effects={S.on('read') ? [pixelate({blockSize: Math.round(pix)})] : []}>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 68, fontWeight: 700, color: C.gold, opacity: S.lin('store', 10)}}>1.0f</div>
          </Fx>
        </div>
      ) : null}
      {/* 32 squares settle as the bits */}
      {S.on('read', 12) ? bits.split('').map((b, i) => {
        const p = clamp01(breakP * 1.6 - (i / 32) * 0.6);
        const sx = cx + 120 + (i % 8) * 64, sy = cy + 20 + Math.floor(i / 8) * 22;
        return <div key={i} style={{position: 'absolute', left: lerp(sx, bx0 + i * (bw + bg), p), top: lerp(sy, by0, p), width: bw, height: 40, borderRadius: 4, background: b === '1' ? rgba(C.gold, 0.85) : rgba(C.slate, 0.25), fontFamily: MONO, fontSize: 18, fontWeight: 700, color: b === '1' ? C.bg : C.dim, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp01(p * 3)}}>{p > 0.9 ? b : ''}</div>;
      }) : null}
      {breakP >= 1 ? groups.map(g => (
        <Lab key={g.t} x={bx0 + g.a * (bw + bg)} y={cy + chh + 10} w={(g.b - g.a) * (bw + bg)} center s={20} c={C.dim}>{g.t}</Lab>
      )) : null}
      {breakP >= 1 ? <Mono x={cx + 40} y={cy + chh + 56} s={30} c={C.dim}>{fb.bits}</Mono> : null}
      {countOn ? <div style={{position: 'absolute', left: cx, top: cy + chh + 130, width: cw, textAlign: 'center', fontFamily: MONO, fontSize: 64, fontWeight: 800, color: C.text}}>
        <span style={{color: C.dim, fontSize: 34}}>read as int: </span><Num at="billion" to={fb.asInt} dp={0} dur={26} />
      </div> : null}
      {/* the four other holes */}
      <div style={{position: 'absolute', left: 100, top: 790, width: 1720, display: 'flex', gap: 18}}>
        {['casts  *(int *) &d', 'pointer arithmetic', 'unchecked array indices', 'dangling pointers after free'].map((t, i) => {
          const on = S.on('list', i * 7);
          const p = on ? ez(S, 'list', 14, i * 7) : 0;
          return <div key={i} style={{opacity: p, transform: `translateY(${(1 - p) * 20}px)`, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.red, border: `2px solid ${rgba(C.red, 0.6)}`, background: rgba(C.red, 0.08), borderRadius: 999, padding: '8px 22px', whiteSpace: 'nowrap'}}>{t}</div>;
        })}
      </div>
      {S.on('nothing') ? <Lab x={100} y={868} s={26} c={C.dim} o={S.lin('nothing', 12)}>none of these is caught, statically or at run time</Lab> : null}
      <Takeaway at="nothing" d={30} s={30}>C trusts the programmer, so a type error can pass unnoticed.</Takeaway>
    </>
  );
};

// ================================================================ S0106 Q3
export const S0106: React.FC = () => (
  <QScene k={1} n={5} part={3} parts={4} text={[
    'Distinguish ', {t: 'dynamic', c: C.teal, at: 'q', b: true}, ' from ', {t: 'static', c: C.gold, at: 'q', b: true},
    ' type checking. Can a language check types dynamically and still be ', {t: 'strongly typed', b: true}, '? Explain.',
  ]} />
);

// ================================================================ S0107 W3: strong is not static
export const S0107: React.FC = () => {
  const S = useS();
  const bx = 980, by = 250, colW = 400, rowH = 170, headH = 150, labW = 140;
  const cols = [{t: 'checked before the run', sub: 'once, from the text · free at run time · rejects some safe programs', at: 'static', c: C.gold},
    {t: 'checked during the run', sub: 'on tagged values · a check per operation · errors can wait in rare code', at: 'dynamic', c: C.teal}];
  const rows = ['strong', 'weak'];
  const lit = (k: string) => S.on(k) ? ez(S, k, 14) : 0;
  const place = (at: string, col: number, row: number, t: string, c: string) => {
    if (!S.on(at)) return null;
    const p = S.sp(at, 0, {damping: 13});
    const x = bx + labW + col * colW + colW / 2 - 90, y = by + headH + row * rowH + rowH / 2 - 36;
    return <div style={{position: 'absolute', left: x + (1 - p) * 300, top: y, width: 180, height: 72, borderRadius: 14, background: rgba(c, 0.2), border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.text, opacity: clamp01(p * 2)}}>{t}</div>;
  };
  return (
    <>
      <QStrip k={1} n={5} part={3} parts={4} text={Q3} shrink />
      {/* the 2 × 2 board */}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('static', 12, -6)}}>
        {cols.map((c, i) => {
          const p = lit(c.at);
          return (
            <div key={i} style={{position: 'absolute', left: bx + labW + i * colW + 6, top: by, width: colW - 12, height: headH - 12, boxSizing: 'border-box', borderRadius: 14, padding: '12px 18px', background: rgba(c.c, 0.06 + 0.16 * p), border: `3px solid ${rgba(c.c, 0.3 + 0.7 * p)}`}}>
              <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 800, color: p > 0.5 ? c.c : C.dim}}>{c.t}</div>
              <div style={{fontFamily: FONT, fontSize: 19, fontWeight: 500, color: C.dim, marginTop: 6, lineHeight: 1.3, opacity: p}}>{c.sub}</div>
            </div>
          );
        })}
        {rows.map((r, j) => (
          <React.Fragment key={r}>
            <Lab x={bx} y={by + headH + j * rowH + rowH / 2 - 20} s={32} c={C.text}>{r}</Lab>
            {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: bx + labW + i * colW + 6, top: by + headH + j * rowH + 6, width: colW - 12, height: rowH - 12, boxSizing: 'border-box', borderRadius: 14, border: `2px solid ${rgba(C.line, 0.9)}`}} />)}
          </React.Fragment>
        ))}
      </div>
      {place('sq', 1, 0, 'Scheme', C.teal)}
      {place('c', 0, 1, 'C', C.gold)}
      <Answer x={100} y={225} w={820} at="can" d={10} s={29}>Yes. Strong is about whether a type error can go undetected, not when it is caught.</Answer>
      <Pane x={100} y={470} w={820} s={27} lang="plain" title="Scheme" lines={[
        {t: '> (+ 1 "a")', at: 'scheme'},
        {t: ';; stops with an error: + was given a string', reply: true, at: 'scheme', d: 26, c: C.red},
      ]} />
      {S.on('scheme', 26) ? <Lab x={110} y={650} s={21} c={C.dim} o={S.lin('scheme', 10, 30)}>the exact message varies by system</Lab> : null}
      {S.on('sq') ? <Lab x={100} y={720} w={820} s={27} c={C.text} o={S.lin('sq', 12)}>It never adds the bits of a string; it stops. <b style={{color: C.teal}}>Scheme:</b> dynamically checked, strongly typed. <b style={{color: C.gold, opacity: S.on('c') ? 1 : 0}}>C:</b> <span style={{opacity: S.on('c') ? 1 : 0}}>statically checked, weakly typed.</span></Lab> : null}
      <Takeaway at="c" d={30} s={30}>Strong is about whether errors are caught; static or dynamic is about when.</Takeaway>
    </>
  );
};

// ================================================================ S0108 Q4
export const S0108: React.FC = () => (
  <QScene k={1} n={5} part={4} parts={4} text={[
    'Give an ', {t: 'ML', c: C.gold, at: 'q', b: true}, ' program that the type checker ', {t: 'rejects', c: C.red, at: 'q', b: true}, ', but that would run without any type error if it were accepted.',
  ]} />
);

// ================================================================ S0109 W4: the checker is conservative
export const S0109: React.FC = () => {
  const S = useS();
  const P = p1();
  const why1 = `(rejected: the branches have types ${P.rejectIf.a} and ${P.rejectIf.b})`;
  const [fa, fb] = [P.rejectFn.a!, P.rejectFn.b!].sort().reverse();   // int, bool
  const why2 = `(rejected: f is applied to an ${fa} and to a ${fb})`;
  const letV = `val it = ${P.acceptLetV} : ${P.acceptLet.t}`;
  // ghost run of the if
  const gx = 1260, gy = 250;
  const ghost = S.on('ran') ? ez(S, 'ran', 16) : 0;
  const take = S.on('ran', 20) ? ez(S, 'ran', 22, 20) : 0;
  // f's one type slot
  const sx = 1300, sy = 640;
  const slotP = S.on('second', 20) ? ez(S, 'second', 14, 20) : 0;
  const t1 = S.on('single') ? S.sp('single') : 0, t2 = S.on('single', 14) ? S.sp('single', 14) : 0;
  return (
    <>
      <QStrip k={1} n={5} part={4} parts={4} text={Q4} shrink />
      <Pane x={100} y={225} w={1080} s={28} lang="ml" lines={[
        {t: '- ' + SRC.rejectIf + ';', at: 'pane'},
        {t: why1, reply: true, at: 'pane', d: 30, c: C.red},
        {t: '- ' + SRC.rejectFn + ';', at: 'second'},
        {t: why2, reply: true, at: 'single', c: C.red},
        {t: '- ' + SRC.acceptLet + ';', at: 'let'},
        {t: letV, reply: true, at: 'let', d: 34},
      ]} />
      {/* the ghost run: dashed, an illustration of what would happen if it were accepted */}
      {ghost > 0 ? <div style={{opacity: ghost * (S.on('second') ? 1 - 0.6 * S.lin('second', 12) : 1)}}>
        <div style={{position: 'absolute', left: gx, top: gy, width: 540, height: 300, boxSizing: 'border-box', borderRadius: 18, border: `3px dashed ${rgba(C.slate, 0.7)}`}} />
        <Illus x={gx + 16} y={gy + 14} t="illustration: if it ran" />
        <div style={{position: 'absolute', left: gx + 30, top: gy + 70, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>if true</div>
        <div style={{position: 'absolute', left: gx + 260, top: gy + 64, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, border: `2px dashed ${C.green}`, borderRadius: 10, padding: '2px 14px'}}>then 1</div>
        <div style={{position: 'absolute', left: gx + 260, top: gy + 150, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.dim, opacity: 1 - 0.6 * take, border: `2px dashed ${C.line}`, borderRadius: 10, padding: '2px 14px'}}>else "one"</div>
        <Svg>
          <Arrow x1={gx + 165} y1={gy + 90} x2={gx + 250} y2={gy + 88} at="ran" d={20} color={C.green} w={4} dash />
        </Svg>
        {take >= 1 ? <Mono x={gx + 290} y={gy + 220} s={34} c={C.green}>⇒ 1</Mono> : null}
      </div> : null}
      {/* f gets one type slot: int -> ? enters, bool -> ? arrives, both red */}
      {slotP > 0 ? <div style={{opacity: slotP}}>
        <Lab x={sx} y={sy - 44} s={26} c={C.dim} style={{fontFamily: MONO}}>f : one type</Lab>
        <div style={{position: 'absolute', left: sx, top: sy, width: 320, height: 130, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${t2 > 0.5 ? C.red : C.slate}`}} />
        {t1 > 0 ? <Mono x={sx + 40} y={sy + 14 - (1 - t1) * 60} s={34} c={t2 > 0.5 ? C.red : C.blue} o={clamp01(t1 * 2)}>{'int -> ?'}</Mono> : null}
        {t2 > 0 ? <Mono x={sx + 40 + (1 - t2) * 220} y={sy + 70} s={34} c={C.red} o={clamp01(t2 * 2)}>{'bool -> ?'}</Mono> : null}
      </div> : null}
      {S.on('let', 34) ? <Lab x={100} y={790} w={1080} s={26} c={C.dim} o={S.lin('let', 12, 34)}>A parameter gets one type inside the body; only a {m('let')}-bound function can be used at several types.</Lab> : null}
      <Takeaway at="let" d={50} s={30}>A static checker is conservative: it rejects some programs that would have run fine.</Takeaway>
    </>
  );
};
