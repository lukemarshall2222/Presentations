// Chapter 2: expression notations.
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, Ring} from '../kit';
import {Foot} from '../lib';
import {P, StackTube, runPostfix, Spine, lerp, Tok} from '../motifs';

// ---------------------------------------------------------------- S0201 A mix of notations
const FORT = '(-b + sqrt(b*b - 4.0*a*c)) / (2.0*a)';
const FS = 46, FW = FS * 0.6, FX = 960 - (FORT.length * FW) / 2, FY = 520;
const BETWEEN = [4, 12, 15, 20, 22, 27, 33];
const BEFORE = [1, 6, 7, 8, 9];
export const S0201: React.FC = () => {
  const S = useS();
  const typed = Math.floor(S.lin('fortran', 40) * FORT.length + 0.001);
  const fm = S.lin('fortran', 14);
  // the operator chip in a + b: infix, then prefix, then postfix
  const k1 = S.ease('slide', 18, 40), k2 = S.ease('slide', 18, 80);
  const cw = 80;
  const ox = 960 - cw;
  // slots: infix a + b, prefix + a b, postfix a b +
  const pos = (inf: number, pre: number, post: number) => ox + cw * lerp(lerp(inf, pre, k1), post, k2);
  const plusX = pos(1, 0, 2), aX = pos(0, 1, 0), bX = pos(2, 2, 1);
  const label = k2 > 0.5 ? 'postfix' : k1 > 0.5 ? 'prefix' : 'infix';
  const par = S.on('paren') ? Math.sin(Math.min(1, S.lin('paren', 40)) * Math.PI) : 0;
  return (
    <>
      <H color={C.blue}>A mix of notations</H>
      {/* the formula as typeset */}
      <In at="formula" x={0} y={250} w={1920} from="fade">
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 58, color: C.text, opacity: 1 - 0.45 * fm}}>
          <span>x =</span>
          <div style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{padding: '0 10px'}}>−b + √<span style={{borderTop: `3px solid ${C.text}`, paddingTop: 2}}>b² − 4ac</span></div>
            <div style={{height: 3, background: C.text, alignSelf: 'stretch'}} />
            <div>2a</div>
          </div>
        </div>
      </In>
      {S.on('fortran') ? (
        <div style={{position: 'absolute', left: FX, top: FY, fontFamily: MONO, fontWeight: 700, fontSize: FS, color: P.spine, whiteSpace: 'pre'}}>
          {FORT.slice(0, typed)}<span style={{opacity: typed < FORT.length ? 1 : 0}}>▍</span>
        </div>
      ) : null}
      {S.on('fortran') ? <T s={24} w={700} c={C.dim} style={{position: 'absolute', left: FX, top: FY - 40}}>Fortran</T> : null}
      {/* position badges under the operators */}
      {[...BETWEEN.map(i => ({i, c: C.blue})), ...BEFORE.map(i => ({i, c: C.gold}))].map(({i, c}, n) => {
        const before = c === C.gold;
        const p = S.sp('badges', before ? 60 + n * 2 : n * 4);
        if (!S.on('badges', before ? 60 + n * 2 : n * 4)) return null;
        return <div key={i} style={{position: 'absolute', left: FX + i * FW + 3, top: FY + 66, width: FW - 6, height: 8, borderRadius: 4, background: c, opacity: Math.min(1, p * 1.5), transform: `scaleX(${p})`}} />;
      })}
      <In at="badges" x={FX} y={FY + 90} w={600}><T s={28} w={800} c={C.blue}>■ between its operands</T></In>
      <In at="badges" d={60} x={FX + 560} y={FY + 90} w={600}><T s={28} w={800} c={C.gold}>■ before its operand</T></In>
      {/* one operator, three places */}
      {S.on('slide') ? (
        <>
          <div style={{position: 'absolute', left: 0, top: 790, width: 1920, height: 90, opacity: S.lin('slide', 10)}}>
            <div style={{position: 'absolute', left: aX, top: 0, fontFamily: MONO, fontWeight: 700, fontSize: 64, color: C.text}}>a</div>
            <div style={{position: 'absolute', left: bX, top: 0, fontFamily: MONO, fontWeight: 700, fontSize: 64, color: C.text}}>b</div>
            <div style={{position: 'absolute', left: plusX - 8, top: -4, padding: '0 8px', borderRadius: 12, background: rgba(C.gold, 0.2), border: `3px solid ${C.gold}`, fontFamily: MONO, fontWeight: 700, fontSize: 60, color: C.text}}>+</div>
            {par > 0.02 ? (
              <>
                <div style={{position: 'absolute', left: ox - 60 - 30 * (1 - par), top: -6, fontFamily: MONO, fontSize: 72, color: C.slate, opacity: par}}>(</div>
                <div style={{position: 'absolute', left: ox + 2 * cw + 66 + 30 * (1 - par), top: -6, fontFamily: MONO, fontSize: 72, color: C.slate, opacity: par}}>)</div>
              </>
            ) : null}
          </div>
          <T s={34} w={800} c={C.gold} style={{position: 'absolute', left: 1240, top: 806}}>{label}</T>
        </>
      ) : null}
      <In at="paren" d={10} x={100} y={930} w={1720}><T s={30} w={700} c={P.val} center>same value with or without parentheses · prefix and postfix never need them</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Prefix, decoded left to right
type Brace = {a: number; b: number; op: number; val: string; c: string; at: string; d?: number; vat?: string; vd?: number; lvl: number};
const Line: React.FC<{toks: string[]; y: number; cur: number; braces: Brace[]}> = ({toks, y, cur, braces}) => {
  const S = useS();
  const tw = 150, x0 = 960 - (toks.length * tw) / 2;
  return (
    <>
      {toks.map((t, i) => {
        const op = '*+'.includes(t);
        return (
          <div key={i} style={{position: 'absolute', left: x0 + i * tw + 10, top: y, width: tw - 20, height: 88, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 50, color: C.text,
            background: rgba(op ? C.gold : C.blue, i === cur ? 0.35 : 0.13), border: `3px solid ${rgba(op ? C.gold : C.blue, i === cur ? 1 : 0.6)}`}}>{t}</div>
        );
      })}
      <Svg>
        {braces.map((b, i) => {
          if (!S.on(b.at, b.d || 0)) return null;
          const p = S.ease(b.at, 16, b.d || 0);
          const xa = x0 + b.a * tw + 14, xb = x0 + (b.b + 1) * tw - 14, yy = y + 104 + b.lvl * 64;
          const xo = x0 + b.op * tw + tw / 2;
          return (
            <g key={i} opacity={p}>
              <path d={`M${xa},${yy - 14} L${xa},${yy} L${xb},${yy} L${xb},${yy - 14}`} fill="none" stroke={b.c} strokeWidth={5} strokeLinejoin="round" />
              <path d={`M${xo},${y + 88} L${xo},${yy}`} stroke={b.c} strokeWidth={3} strokeDasharray="5 6" />
            </g>
          );
        })}
      </Svg>
      {braces.map((b, i) => b.vat && S.on(b.vat, b.vd || 0) ? (
        <div key={'v' + i} style={{position: 'absolute', left: x0 + ((b.a + b.b + 1) / 2) * tw - 80, top: y + 112 + b.lvl * 64, width: 160, textAlign: 'center', opacity: S.lin(b.vat, 10, b.vd || 0)}}>
          <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.bg, background: P.val, borderRadius: 10, padding: '2px 14px'}}>{b.val}</span>
        </div>
      ) : null)}
    </>
  );
};
export const S0202: React.FC = () => {
  const S = useS();
  const cur1 = S.on('second') ? -1 : S.on('fill') ? Math.min(4, 1 + Math.floor((S.f - S.at('fill')) / 14)) : S.on('open') ? 1 : S.on('scan') ? 0 : -1;
  const cur2 = S.on('arity') ? -1 : S.on('second') ? Math.min(4, Math.floor((S.f - S.at('second')) / 9)) : -1;
  return (
    <>
      <H color={C.gold}>Prefix, decoded left to right</H>
      <In at="scan" x={0} y={0} from="fade">
        <Line toks={['*', '+', '20', '30', '60']} y={270} cur={cur1} braces={[
          {a: 2, b: 3, op: 1, val: '50', c: C.gold, at: 'fill', d: 28, vat: 'fifty', lvl: 0},
          {a: 1, b: 4, op: 0, val: '3000', c: C.amber, at: 'fill', d: 44, vat: 'total', lvl: 1},
        ]} />
      </In>
      <In at="second" x={0} y={0} from="fade">
        <Line toks={['*', '20', '+', '30', '60']} y={560} cur={cur2} braces={[
          {a: 3, b: 4, op: 2, val: '90', c: C.gold, at: 'second', d: 40, vat: 'second', vd: 46, lvl: 0},
          {a: 1, b: 4, op: 0, val: '1800', c: C.amber, at: 'second', d: 52, vat: 'second', vd: 60, lvl: 1},
        ]} />
      </In>
      <In at="open" x={1500} y={300} w={360}><T s={26} w={600} c={C.dim}>after an operator: the next expression is operand 1, the one after is operand 2</T></In>
      {[1, 2, 3].map(k => (
        <In key={k} at="arity" d={k * 8} x={260 + (k - 1) * 480} y={860} w={440}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <Tok c={C.gold} s={34}>op</Tok>
            {Array.from({length: k}, (_, i) => <div key={i} style={{width: 54, height: 54, borderRadius: 10, border: `3px dashed ${C.blue}`}} />)}
            <T s={28} w={700} c={C.dim} style={{marginLeft: 8}}>arity {k}</T>
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0203 Prefix in disguise
const Glyphs: React.FC<{s: string; x: number; y: number; dim?: (i: number) => number; size?: number; color?: (i: number) => string}> = ({s, x, y, dim, size = 56, color}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontWeight: 700, fontSize: size, whiteSpace: 'pre'}}>
    {s.split('').map((ch, i) => <span key={i} style={{opacity: dim ? dim(i) : 1, color: color ? color(i) : C.text}}>{ch}</span>)}
  </div>
);
export const S0203: React.FC = () => {
  const S = useS();
  const f1 = S.lin('max', 16, 30);
  const w = S.on('write', 30);
  const l = S.ease('lisp', 26, 14);
  const cw = 56 * 0.6;
  return (
    <>
      <H color={C.gold}>Prefix in disguise</H>
      <In at="max" x={0} y={0} from="fade">
        <Glyphs s="read(x)" x={200} y={290} dim={i => ('()'.includes('read(x)'[i]) ? 1 - 0.8 * f1 : 1)} color={i => (i < 4 ? C.gold : C.text)} />
        <Glyphs s="max(x, y)" x={620} y={290} dim={i => ('(),'.includes('max(x, y)'[i]) ? 1 - 0.8 * f1 : 1)} color={i => (i < 3 ? C.gold : C.text)} />
        <T s={28} w={700} c={C.gold} style={{position: 'absolute', left: 1100, top: 304, opacity: f1, whiteSpace: 'nowrap'}}>operator first, then its operands</T>
      </In>
      <In at="write" x={0} y={0} from="fade">
        <Glyphs s={w ? 'write(root, a, b, c)' : 'write(root)'} x={200} y={440} color={i => (i < 5 ? C.gold : C.text)} />
        <div style={{position: 'absolute', left: 1100, top: 446, display: 'flex', gap: 10, alignItems: 'center'}}>
          {Array.from({length: w ? 4 : 1}, (_, i) => <div key={i} style={{width: 46, height: 46, borderRadius: 10, background: rgba(C.blue, 0.2), border: `3px solid ${C.blue}`, transform: `scale(${i === 0 ? 1 : S.sp('write', 30 + i * 5)})`}} />)}
          <T s={28} w={700} c={C.dim} style={{marginLeft: 10, whiteSpace: 'nowrap'}}>{w ? 'four operands' : 'one operand'}</T>
        </div>
      </In>
      <In at="lisp" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 200, top: 590, fontFamily: MONO, fontWeight: 700, fontSize: 56, whiteSpace: 'pre'}}>
          <span style={{position: 'absolute', left: lerp(3 * cw, 0, l), color: C.slate}}>(</span>
          <span style={{position: 'absolute', left: lerp(0, cw, l), color: C.gold}}>max</span>
          <span style={{position: 'absolute', left: lerp(4 * cw, 5 * cw, l), color: C.text}}>x</span>
          <span style={{position: 'absolute', left: 5 * cw + 6, color: C.slate, opacity: 1 - l}}>,</span>
          <span style={{position: 'absolute', left: lerp(7 * cw, 7 * cw, l), color: C.text}}>y</span>
          <span style={{position: 'absolute', left: 8 * cw, color: C.slate}}>)</span>
        </div>
        <T s={28} w={700} c={C.dim} style={{position: 'absolute', left: 1100, top: 604, whiteSpace: 'nowrap'}}>Lisp: the parenthesis moves left of the operator</T>
      </In>
      <In at="list" x={200} y={760} w={1500}>
        <div style={{display: 'flex', alignItems: 'center', gap: 34}}>
          <div style={{padding: '10px 22px', borderRadius: 14, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.1)}}>
            <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 52, color: C.text}}>(E)</span>
            <T s={22} w={700} c={C.teal}>a list holding E</T>
          </div>
          <T s={64} w={800} c={P.bad}>≠</T>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 52, color: C.text}}>E</span>
          <T s={28} w={600} c={C.dim} style={{marginLeft: 30}}>in Lisp, parentheses are never just grouping</T>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- the stack machine (S0204, S0205)
const Belt: React.FC<{toks: string[]; k: number; x?: number; y?: number}> = ({toks, k, x = 160, y = 330}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 14, alignItems: 'center'}}>
    {toks.map((t, i) => {
      const op = '+*−-'.includes(t);
      const done = i < k, curr = i === k - 1;
      return (
        <div key={i} style={{width: 96, height: 86, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.text,
          background: rgba(op ? C.gold : C.blue, curr ? 0.4 : 0.13), border: `3px solid ${rgba(op ? C.gold : C.blue, done && !curr ? 0.25 : 0.9)}`, opacity: done && !curr ? 0.35 : 1, transform: curr ? 'translateY(-10px)' : undefined}}>{t}</div>
      );
    })}
  </div>
);
const Strip: React.FC<{states: number[][]; k: number; y?: number; s?: number}> = ({states, k, y = 820, s = 32}) => (
  <div style={{position: 'absolute', left: 100, right: 100, top: y, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 700, fontSize: s}}>
    {states.slice(0, k).map((st, i) => (
      <React.Fragment key={i}>
        {i > 0 ? <span style={{color: C.dim}}>→</span> : null}
        <span style={{color: i === k - 1 ? C.text : C.slate, background: rgba(C.blue, i === k - 1 ? 0.22 : 0.08), borderRadius: 10, padding: '2px 12px'}}>{st.join(' ')}</span>
      </React.Fragment>
    ))}
  </div>
);
const T1 = ['20', '30', '+', '60', '*'];
const ST1 = runPostfix(T1);
export const S0204: React.FC = () => {
  const S = useS();
  const times = [S.at('push'), S.at('push', 22), S.at('op'), S.at('more'), S.at('more', 26)];
  const k = times.filter(t => S.f >= t).length;
  return (
    <>
      <H color={C.blue}>Postfix and a stack</H>
      <In at="rule" x={160} y={250} w={900}><T s={30} w={700} c={C.dim}>operator last: <span style={{fontFamily: MONO, color: C.text}}>E₁ E₂ op</span></T></In>
      <In at="belt" x={0} y={0} from="fade"><Belt toks={T1} k={k} /></In>
      <In at="belt" d={20} x={840} y={350} w={400}><T s={44} w={800} c={P.val}>= 3000</T></In>
      <In at="belt" d={10} x={0} y={0} from="fade"><StackTube x={1420} y={300} vals={k ? ST1[k - 1] : []} hi={S.on('end') ? 0 : -1} /></In>
      <In at="push" x={160} y={500} w={1100}><T s={32} w={700}>number → <span style={{color: C.blue}}>push it</span></T></In>
      <In at="op" x={160} y={570} w={1100}><T s={32} w={700}>operator → <span style={{color: C.gold}}>pop two, apply, push the result</span></T></In>
      <In at="end" x={160} y={640} w={1100}><T s={32} w={700}>end → <span style={{color: P.val}}>the value is on top</span></T></In>
      <Strip states={ST1} k={k} />
    </>
  );
};
const T2 = ['7', '7', '*', '4', '2', '*', '3', '*', '−'];
const ST2 = runPostfix(T2);
export const S0205: React.FC = () => {
  const S = useS();
  const k = S.on('run') ? Math.min(T2.length, 1 + Math.floor((S.f - S.at('run')) / 10)) : 0;
  const top = S.on('top');
  return (
    <>
      <H color={C.amber}>Run the stack</H>
      <In at="q" x={0} y={0} from="fade"><Belt toks={T2} k={k} x={100} /></In>
      <In at="q" x={0} y={0} from="fade"><StackTube x={1420} y={300} vals={k ? ST2[k - 1] : []} hi={top ? 0 : -1} mark={top ? 3 : undefined} /></In>
      <Ring x={1040} y={600} />
      <Strip states={ST2} k={k} y={780} s={28} />
      <In at="top" x={100} y={530} w={1000}><T s={40} w={800} c={P.val}>25 · never more than three deep</T></In>
      <Spine at="spine" x={100} y={640}>{S.on('spine', 40) ? '7*7 − 4*2*3' : 'b*b − 4*a*c'}</Spine>
      <In at="spine" d={40} x={520} y={656} w={700}><T s={30} w={700} c={C.dim}>with b = 7, a = 2, c = 3</T></In>
    </>
  );
};
