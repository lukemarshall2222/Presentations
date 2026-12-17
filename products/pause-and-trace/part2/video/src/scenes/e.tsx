// Chapters 5–6: Problem 5 (a list that holds anything, four parts) and the recap.
import React from 'react';
import {emboss} from '@remotion/effects/emboss';
import {glow} from '@remotion/effects/glow';
import {C, FONT, MONO, rgba, useS, Svg, interpolate, CL, Num} from '../kit';
import {QScene, QStrip, Answer, Takeaway, Listing, Pane, Rows, Lab, Mono, Illus, Fx, Strike, ez, lerp, clamp01, codeX, codeY, paintCode} from '../series';
import {p1, p5, SRC, C_WRONG_RUN, typeOf} from '../model';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
const Q1 = 'Mixed lists in Scheme: a virtue, or a necessity? Discuss, with an example.';
const Q2 = 'Declare IBRSList (ints, bools, reals, strings); encode 1, true, "foo", 3.14';
const Q3 = 'Define sumints: the sum of all the integers in an IBRSList';
const Q4 = 'The same list type in C: compare the type checking. Is ML\'s sumints safer?';

/** An item token: a value, with its constructor pressed into it (the embossed look of S0504, recalled by CSS). */
const Token: React.FC<{con?: string; v: string; x: number; y: number; o?: number; dim?: boolean; press?: number; style?: React.CSSProperties}> = ({con, v, x, y, o = 1, dim, press = 1, style}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o * (dim ? 0.4 : 1), height: 76, display: 'flex', alignItems: 'center', gap: 12, padding: '0 22px', borderRadius: 14, background: 'linear-gradient(180deg, #2a3560, #1b2444)', border: `3px solid ${rgba(C.slate, 0.7)}`, boxShadow: '0 6px 16px rgba(0,0,0,0.45), inset 0 2px 0 rgba(255,255,255,0.12)', fontFamily: MONO, fontSize: 36, fontWeight: 800, color: C.text, whiteSpace: 'nowrap', ...style}}>
    {con ? <span style={{color: '#c9d3f5', textShadow: '-1px -1px 0 rgba(255,255,255,0.45), 2px 2px 2px rgba(0,0,0,0.85)', opacity: press, transform: `scale(${1 + (1 - press) * 0.5})`, display: 'inline-block'}}>{con}</span> : null}
    <span>{v}</span>
  </div>
);
const ITEMS = [{con: 'Int', v: '1'}, {con: 'Bool', v: 'true'}, {con: 'Str', v: '"foo"'}, {con: 'Real', v: '3.14'}];
/** Token widths, for laying a row out (monospace at 36 px, padding and gap). */
const tokW = (con: string | undefined, v: string) => (((con ? con.length + 1 : 0) + v.length) * 36 * 0.6) + 44 + (con ? 0 : 0);

// ================================================================ S0501 Q1
export const S0501: React.FC = () => (
  <QScene k={5} n={5} part={1} parts={4} text={[
    'Lists of mixed items in ', {t: 'Scheme', c: C.gold, at: 'q', b: true}, ' are sometimes praised as a virtue, but they\'re really a ', {t: 'necessity', b: true},
    ', because Scheme lacks other ways to structure data. Discuss, with an example.',
  ]} />
);

// ================================================================ S0502 W1: structure by convention
export const S0502: React.FC = () => {
  const S = useS();
  const P = p1();
  const cells = [{v: '"Ada"', l: 'name'}, {v: '36', l: 'age'}, {v: '#t', l: 'flag'}];
  const cx0 = 150, cy = 470, carW = 150, cdrW = 70, gap = 90;
  const smudge = S.on('nothing', 20) ? ez(S, 'nothing', 30, 20) : 0;
  const drop = S.on('ml') ? ez(S, 'ml', 26, 10) : 0;
  return (
    <>
      <QStrip k={5} n={5} part={1} parts={4} text={Q1} shrink />
      <Rows x={100} y={225} w={1720} s={29} gap={10} rows={[
        {at: 'only', t: <>Scheme's one way to structure data is the cons cell, the list: no records, no tuples, no tagged variants.</>},
      ]} />
      {/* the employee as a chain of three cons cells */}
      {S.on('emp') ? <div style={{opacity: S.lin('emp', 12)}}>
        <Mono x={cx0} y={cy - 120} s={30} c={C.dim}>{'a record:  emp = ("Ada" 36 #t)'}</Mono>
        {cells.map((c, i) => {
          const x = cx0 + i * (carW + cdrW + gap);
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: x, top: cy, width: carW, height: 90, boxSizing: 'border-box', border: `3px solid ${C.slate}`, borderRadius: '12px 0 0 12px', background: rgba(C.slate, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>{c.v}</div>
              <div style={{position: 'absolute', left: x + carW - 3, top: cy, width: cdrW, height: 90, boxSizing: 'border-box', border: `3px solid ${C.slate}`, borderRadius: '0 12px 12px 0', background: rgba(C.slate, 0.06)}}>
                {i === 2 ? <svg width={cdrW} height={90} style={{position: 'absolute', left: -3, top: -3}}><line x1={8} y1={82} x2={cdrW - 8} y2={8} stroke={C.slate} strokeWidth={3} /></svg> : null}
              </div>
              {/* pencilled labels: the structure lives in conventions */}
              {S.on('say', i * 6) ? <div style={{position: 'absolute', left: x, top: cy - 52, width: carW, textAlign: 'center', fontFamily: '"Comic Sans MS", "Bradley Hand", cursive', fontSize: 32, color: '#c8c2ae', opacity: S.lin('say', 10, i * 6) * (1 - 0.6 * smudge), filter: smudge > 0 ? `blur(${smudge * 3}px)` : undefined, transform: `translateX(${smudge * 8}px) rotate(${-3 + i * 2}deg)`}}>{c.l}</div> : null}
            </React.Fragment>
          );
        })}
        <Svg>
          {[0, 1].map(i => { const x = cx0 + i * (carW + cdrW + gap) + carW + cdrW / 2 - 3; return <g key={i}><circle cx={x} cy={cy + 45} r={7} fill={C.slate} /><line x1={x} y1={cy + 45} x2={x + cdrW / 2 + gap - 8} y2={cy + 45} stroke={C.slate} strokeWidth={4} /><polygon points={`${x + cdrW / 2 + gap - 2},${cy + 45} ${x + cdrW / 2 + gap - 18},${cy + 37} ${x + cdrW / 2 + gap - 18},${cy + 53}`} fill={C.slate} /></g>; })}
        </Svg>
      </div> : null}
      {S.on('say') ? <Illus x={cx0} y={cy + 108} t="pencilled labels: illustration" o={S.lin('say', 10)} /> : null}
      {/* a variant: the first symbol acts as the tag */}
      {S.on('tree') ? <div style={{opacity: S.lin('tree', 12)}}>
        <Mono x={1120} y={cy - 120} s={30} c={C.dim}>a variant:</Mono>
        <Mono x={1120} y={cy - 70} s={32}>{'(leaf 3)'}</Mono>
        <Mono x={1120} y={cy - 24} s={32}>{'(node 5 (leaf 1) (leaf 2))'}</Mono>
        <Lab x={1120} y={cy + 30} s={24} c={C.dim}>the first symbol is the tag</Lab>
      </div> : null}
      {/* nothing checks: the run stops at run time */}
      <Pane x={100} y={640} w={860} s={27} lang="plain" title="Scheme" o={S.on('nothing') ? S.lin('nothing', 10) : 0} lines={[
        {t: '> (+ 1 (car emp))', at: 'nothing'},
        {t: ';; stops with an error: + was given a string', reply: true, at: 'nothing', d: 24, c: C.red},
      ]} />
      {S.on('nothing', 24) ? <Lab x={110} y={792} s={21} c={C.dim} o={S.lin('nothing', 10, 28)}>only when it runs; the exact message varies by system</Lab> : null}
      {/* ML: the same three values in a typed tuple */}
      {S.on('ml') ? <div style={{opacity: S.lin('ml', 10)}}>
        <div style={{position: 'absolute', left: 1040, top: 640, width: 780, height: 120, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.08)}} />
        <Lab x={1060} y={604} s={22} c={C.blue} style={{letterSpacing: 2, textTransform: 'uppercase'}}>ML: a tuple</Lab>
        {['"Ada"', '36', 'true'].map((v, i) => (
          <Mono key={i} x={1080 + i * 190} y={lerp(600, 676, drop)} s={40} o={drop}>{v + (i < 2 ? ',' : '')}</Mono>
        ))}
        {drop >= 1 ? <div style={{position: 'absolute', left: 1060, top: 774, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue, background: rgba(C.blue, 0.14), border: `2.5px solid ${rgba(C.blue, 0.75)}`, borderRadius: 999, padding: '4px 22px'}}>{P.ada}</div> : null}
        {drop >= 1 ? <Mono x={1060} y={846} s={22} c={C.dim} o={S.lin('ml', 10, 46)}>{SRC.tree}</Mono> : null}
      </div> : null}
      <Takeaway at="ml" d={60} s={30}>Where lists are the only structure, they have to hold anything.</Takeaway>
    </>
  );
};

// ================================================================ S0503 Q2
export const S0503: React.FC = () => (
  <QScene k={5} n={5} part={2} parts={4} s={40} text={[
    'ML\'s type system is said to be obtrusive because it doesn\'t allow mixed lists. Show that this is not quite accurate: (a) declare a type ',
    {t: 'IBRSList', mono: true, c: C.gold, at: 'q'}, ' of lists whose items can be integers, booleans, reals or strings; (b) show how the list ',
    {t: '1, true, "foo", 3.14', mono: true}, ' is encoded.',
  ]} />
);

// ================================================================ S0504 W2: a constructor on every item
const DECL = `${SRC.item}

${SRC.example}`;
export const S0504: React.FC = () => {
  const S = useS();
  const P = p5();
  const y = 560, gapX = 36;
  const ws = ITEMS.map(it => tokW(it.con, it.v));
  const total = ws.reduce((a, b) => a + b, 0) + gapX * 3;
  const x0 = (1920 - total) / 2;
  let xx = x0;
  const xs = ws.map(w => { const r = xx; xx += w + gapX; return r; });
  const chip = S.on('one') ? S.sp('one', 0, {damping: 12}) : 0;
  return (
    <>
      <QStrip k={5} n={5} part={2} parts={4} text={Q2} shrink />
      <Listing x={100} y={225} w={1720} s={28} code={DECL} lang="ml" show={i => S.on(i < 2 ? (i === 0 ? 'dt' : 'abbr') : 'ex') ? clamp01((S.f - S.at(i < 2 ? (i === 0 ? 'dt' : 'abbr') : 'ex')) / 18) : 0} />
      {ITEMS.map((it, i) => {
        if (!S.on('ex', i * 6)) return null;
        const pressed = S.on('tag', i * 9);
        const pp = pressed ? ez(S, 'tag', 12, i * 9) : 0;
        const w = pressed ? ws[i] : tokW(undefined, it.v);
        const x = xs[i] + (ws[i] - w) / 2;
        // emboss (its only use): the tag pressed into the value, while it is being pressed
        const fxOn = pressed && !S.on('tag', i * 9 + 40);
        const el = <Token con={pressed ? it.con : undefined} v={it.v} x={0} y={0} press={pp} />;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, opacity: S.lin('ex', 10, i * 6)}}>
            {fxOn ? <Fx w={w + 10} h={86} effects={[emboss({amount: 0.85 * (1 - Math.max(0, pp - 0.6) * 1.5), size: 9, lineWidth: 3, depth: 0.8, angle: 0, lightAngle: 135})]}>{el}</Fx> : <div style={{position: 'relative', width: w + 10, height: 86}}>{el}</div>}
          </div>
        );
      })}
      {S.on('ex') ? <Mono x={x0} y={y - 60} s={24} c={C.dim} o={S.lin('ex', 10)}>example</Mono> : null}
      {chip > 0 ? <div style={{position: 'absolute', left: x0, top: y + 110 + (1 - chip) * 30, width: total, opacity: clamp01(chip * 2)}}>
        <div style={{height: 14, borderLeft: `3px solid ${C.blue}`, borderRight: `3px solid ${C.blue}`, borderBottom: `3px solid ${C.blue}`, borderRadius: '0 0 10px 10px'}} />
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 12}}>
          <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.blue, background: rgba(C.blue, 0.14), border: `2.5px solid ${rgba(C.blue, 0.75)}`, borderRadius: 999, padding: '4px 26px'}}>{P.example}</span>
        </div>
      </div> : null}
      {S.on('tag', 40) ? <Lab x={100} y={830} w={1720} center s={27} c={C.dim} o={S.lin('tag', 12, 40)}>Each item wears a constructor that says which kind it is; the list itself holds one type.</Lab> : null}
      <Takeaway at="one" d={30} s={30}>A datatype turns "one of several types" into one type.</Takeaway>
    </>
  );
};

// ================================================================ S0505 Q3
export const S0505: React.FC = () => (
  <QScene k={5} n={5} part={3} parts={4} text={['Define ', {t: 'sumints', mono: true, c: C.gold, at: 'q'}, ', which returns the sum of all the integers in an ', {t: 'IBRSList', mono: true}, '.']} />
);

// ================================================================ S0506 W3: match Int, skip the rest
export const S0506: React.FC = () => {
  const S = useS();
  const P = p5();
  const second = [{con: 'Int', v: '40'}, {con: 'Real', v: '2.5'}, ...ITEMS, {con: 'Int', v: '1'}];
  const fast = S.on('two');
  const items = fast ? second : ITEMS;
  // which token is under the clauses now
  const steps = fast ? [] : [S.at('int'), S.at('other'), S.at('other', 12), S.at('other', 24)];
  const cur = fast ? -1 : steps.reduce((a, f, i) => (S.f >= f ? i : a), -1);
  const isInt = (i: number) => items[i].con === 'Int';
  const winX = 880, y = 620, gapX = 30;
  const ws = items.map(it => tokW(it.con, it.v) * (fast ? 0.72 : 1));
  // the row slides left so the current token sits in the window
  const offs = ws.map((_, i) => ws.slice(0, i).reduce((a, b) => a + b + gapX, 0));
  const slide = fast ? interpolate(S.f, [S.at('two'), S.at('two', 50)], [0, offs[offs.length - 1]], CL) : cur >= 0 ? offs[cur] : -120;
  const hl = fast ? [] : [{at: 'nil', a: 1, b: 1}, {at: 'int', a: 2, b: 2, c: C.green}, {at: 'other', a: 3, b: 3, c: C.slate}];
  const sum = fast ? null : cur >= 0 && S.on('int', 10) ? 1 : 0;
  return (
    <>
      <QStrip k={5} n={5} part={3} parts={4} text={Q3} shrink />
      <Listing x={100} y={225} w={1150} s={32} code={SRC.sumints} lang="ml" hl={hl} show={i => clamp01((S.f - S.at('nil', 4 + i * 8)) / 14)} />
      {/* the window under the clauses */}
      <div style={{position: 'absolute', left: winX - 16, top: y - 20, width: 280, height: 116, borderRadius: 18, border: `3px dashed ${rgba(C.gold, 0.6)}`}} />
      <Lab x={winX - 16} y={y - 58} s={21} c={C.gold} style={{letterSpacing: 2, textTransform: 'uppercase'}}>{fast ? 'the longer list' : 'the example list, as before'}</Lab>
      <div style={{position: 'absolute', left: 0, top: y, width: 1920, height: 90, overflow: 'hidden'}}>
        {items.map((it, i) => {
          const x = winX + offs[i] - slide;
          const isCur = i === cur;
          const g = isCur && isInt(i) && S.on('int') ? ez(S, 'int', 12) : 0;
          const tok = <Token con={it.con} v={it.v} x={0} y={0} dim={!fast && cur >= 0 && (isCur ? !isInt(i) : false)} style={fast ? {transform: 'scale(0.72)', transformOrigin: '0 0'} : undefined} />;
          return (
            <div key={i} style={{position: 'absolute', left: x, top: 0}}>
              {g > 0 && !S.on('other') ? <Fx w={ws[i] + 60} h={90} effects={[glow({radius: 34 * g, intensity: 2.6 * g, threshold: 0.1, color: C.green})]}><div style={{position: 'absolute', left: 20, top: 4}}>{tok}</div></Fx>
                : <div style={{position: 'relative', left: g > 0 ? 20 : 0, top: g > 0 ? 4 : 0}}>{tok}</div>}
            </div>
          );
        })}
      </div>
      {/* the sum counter */}
      <div style={{position: 'absolute', left: 1360, top: 260, width: 460, height: 180, boxSizing: 'border-box', borderRadius: 18, background: C.panel, border: `2px solid ${rgba(C.green, 0.5)}`, padding: '16px 26px'}}>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.green}}>sum</div>
        <div style={{fontFamily: MONO, fontSize: 84, fontWeight: 800, color: C.text}}>{fast ? <Num at="two" from={0} to={+P.sum2} dp={0} dur={50} /> : S.on('one') ? P.sum1 : String(sum)}</div>
      </div>
      <Pane x={100} y={760} w={1720} s={26} lang="ml" o={S.on('one') ? S.lin('one', 10) : 0} lines={[
        {t: '- sumints example;', at: 'one'},
        {t: `val it = ${P.sum1} : int`, reply: true, at: 'one', d: 18},
        {t: '- sumints (Int 40 :: Real 2.5 :: example @ [Int 1]);', at: 'two'},
        {t: `val it = ${P.sum2} : int`, reply: true, at: 'two', d: 50},
      ]} />
      {S.on('two', 20) ? <Mono x={1360} y={470} s={28} c={C.blue} o={S.lin('two', 10, 20)}>{`sumints : ${P.sumints}`}</Mono> : null}
      <Takeaway at="two" d={60} s={30}>The only way to get the number out of Int n is to match Int.</Takeaway>
    </>
  );
};

// ================================================================ S0507 Q4
export const S0507: React.FC = () => (
  <QScene k={5} n={5} part={4} parts={4} text={[
    'How could you define such a list type in ', {t: 'C', c: C.gold, at: 'q', b: true}, '? Contrast it with the ML solution from the point of view of type checking. Is the ML ',
    {t: 'sumints', mono: true}, ' safer than a similar C function?',
  ]} />
);

// ================================================================ S0508 W4: a tag nothing ties down
const CSRC = `enum tag { INT, BOOL, REAL, STR };
struct item {
    enum tag tag;
    union { int i; int b; double r; char *s; } u;
    struct item *next;
};
int sumints(struct item *p) {
    int sum = 0;
    for (; p != NULL; p = p->next)
        if (p->tag == INT) sum += p->u.i;
    return sum;
}`;
export const S0508: React.FC = () => {
  const S = useS();
  const lx = 100, ly = 225, s = 25;
  const lines = CSRC.split('\n');
  const li = lines.findIndex(l => l.includes('if (p->tag'));
  const ln = lines[li];
  const yL = codeY(ly, s, li + 1);
  const xTest0 = codeX(lx, s, ln.indexOf('if')), xTest1 = codeX(lx, s, ln.indexOf(') sum') + 1);
  const xUi = codeX(lx, s, ln.indexOf('u.i') + 1.5), xTestMid = (xTest0 + xTest1) / 2;
  const linkP = S.on('test') ? ez(S, 'test', 18) : 0;
  const del = S.on('del') ? ez(S, 'del', 14) : 0;
  const okMl = typeOf(`${SRC.item}\nfun g (Int n) = n`).t;   // item -> int: n is an int
  return (
    <>
      <QStrip k={5} n={5} part={4} parts={4} text={Q4} shrink />
      <Listing x={lx} y={ly} w={1000} s={s} code={CSRC} lang="c" show={i => S.on('c') ? clamp01((S.f - S.at('c', i * 3)) / 10) : 0} />
      {/* the line tying the test to the member it guards */}
      {linkP > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        {del < 1 ? <path d={`M ${xTestMid} ${yL + s * 0.7} Q ${(xTestMid + xUi) / 2} ${yL + s * 2.4} ${xUi} ${yL + s * 0.7}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray={600} strokeDashoffset={600 * (1 - linkP)} opacity={1 - del} /> : null}
        {del > 0 ? <>
          <path d={`M ${xTestMid} ${yL + s * 0.7} Q ${xTestMid + 40} ${yL + s * 2.0 + 30 * del} ${xTestMid + 90} ${yL + s * 1.9 + 40 * del}`} fill="none" stroke={C.red} strokeWidth={4} />
          <path d={`M ${xUi} ${yL + s * 0.7} Q ${xUi - 40} ${yL + s * 2.0 + 30 * del} ${xUi - 90} ${yL + s * 1.9 + 40 * del}`} fill="none" stroke={C.red} strokeWidth={4} />
        </> : null}
      </svg> : null}
      <Strike x={xTest0 - 4} y={yL - s * 0.75} w={xTest1 - xTest0 + 8} h={s * 1.3} p={del} />
      {/* the three ways, briefly */}
      <Rows x={1180} y={225} w={640} s={24} gap={8} rows={[
        {at: 'c', t: <>a struct with a <b>tag and a union</b> (left)</>, c: C.text},
        {at: 'c', d: 18, t: <>a struct with all four fields and a tag (wasteful)</>, c: C.dim},
        {at: 'c', d: 36, t: <>{m('void *')} items plus a tag, cast back on use</>, c: C.dim},
      ]} />
      {S.on('del') ? <div style={{position: 'absolute', left: 1180, top: 420, opacity: S.lin('del', 10, 6), display: 'flex', alignItems: 'center', gap: 16}}>
        <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.bg, background: C.green, borderRadius: 10, padding: '6px 16px'}}>compiled · 0 warnings</span>
      </div> : null}
      {S.on('bits') ? <div style={{position: 'absolute', left: 1180, top: 490, opacity: S.lin('bits', 10)}}>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.red}}>sum</div>
        <div style={{fontFamily: MONO, fontSize: 64, fontWeight: 800, color: C.red}}><Num at="bits" from={1} to={C_WRONG_RUN} dp={0} dur={20} /></div>
        <div style={{fontFamily: FONT, fontSize: 20, color: C.dim}}>one run on one machine; it varies with the addresses</div>
      </div> : null}
      {S.on('ml') ? <div style={{opacity: S.lin('ml', 12)}}>
        <Token con="Int" v="n" x={1180} y={680} />
        <Lab x={1380} y={694} w={440} s={24} c={C.text}>the tag and the number are one piece</Lab>
        <Lab x={1180} y={776} s={20} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>the embossed token, as before</Lab>
        <Mono x={1180} y={808} s={26} c={C.blue}>{`matching Int n gives  n : ${okMl.split(' -> ')[1]}`}</Mono>
      </div> : null}
      <Answer x={100} y={800} w={1040} at="safe" s={28}>Yes, ML's is safer: the constructor is the tag, and the only way to the int is to match {m('Int')}.</Answer>
      <Takeaway at="safe" d={40} s={30}>ML ties the tag to the data; C leaves that to the programmer.</Takeaway>
    </>
  );
};

// ================================================================ S0601 recap: five lessons as a datatype
const LESSONS = [
  {c: 'RulesPerNode', t: 'rules per node', at: 'l1'},
  {c: 'StrongIsNotStatic', t: 'strong is not static', at: 'l2'},
  {c: 'StopAtRecords', t: 'same shape, different types', at: 'l3'},
  {c: 'MostGeneralTypes', t: 'most general types', at: 'l4'},
  {c: 'TagsYouCantForget', t: "tags you can't forget", at: 'l5'},
];
export const LESSON_DECL = 'datatype lesson = ' + LESSONS.map(l => l.c).join(' | ');
export const S0601: React.FC = () => {
  const S = useS();
  const s = 40, cw = s * 0.6, x0 = 200, y0 = 260, lh = s * 1.55;
  const pre = '- datatype lesson = ';
  const replyOn = S.on('l5', 26);
  return (
    <>
      <Lab x={x0} y={170} s={26} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>{S.on('five') ? 'Five problems, five lessons' : ''}</Lab>
      {S.on('five') ? <Mono x={x0} y={y0} s={s} o={S.lin('five', 10)}>{[<span key="p" style={{color: C.dim}}>- </span>, ...paintCode('datatype lesson =', 'ml')]}</Mono> : null}
      {LESSONS.map((l, i) => S.on(l.at) ? (
        <React.Fragment key={i}>
          <Mono x={x0 + (i === 0 ? pre.length : pre.length - 2) * cw} y={y0 + i * lh} s={s} o={S.lin(l.at, 8)} style={{clipPath: `inset(-10px ${(1 - S.lin(l.at, 16)) * 100}% -10px 0)`}}>
            {i > 0 ? <span style={{color: C.violet}}>| </span> : null}<span style={{color: C.text}}>{l.c}</span>{i === 4 ? ';' : ''}
          </Mono>
          <Lab x={1340} y={y0 + i * lh + 6} s={30} c={C.dim} o={S.lin(l.at, 12, 6)}>{l.t}</Lab>
        </React.Fragment>
      ) : null)}
      {replyOn ? <div style={{position: 'absolute', left: x0, top: y0 + 5 * lh + 30, display: 'flex', alignItems: 'center', gap: 22, opacity: S.lin('l5', 10, 26)}}>
        <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 600, color: C.teal}}>datatype lesson = …</span>
        <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue, background: rgba(C.blue, 0.14), border: `2.5px solid ${rgba(C.blue, 0.75)}`, borderRadius: 999, padding: '4px 22px'}}>lesson</span>
      </div> : null}
      {S.on('l1') ? <Illus x={x0} y={y0 + 5 * lh + 120} t="illustration" o={S.lin('l1', 10)} /> : null}
    </>
  );
};
