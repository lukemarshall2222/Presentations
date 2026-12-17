// Chapter 4: Exceptions (S0401–S0405).
import React from 'react';
import {shatter} from '@remotion/effects/shatter';
import {C, FONT, MONO, In, H, rgba, useS, Ring} from '../kit';
import {Session, ex, Exchange, exReplyAt, TypeChip, Question, Fx, Illus, Mono, Cap, paintML, clamp01, lerp, ERRC, TYC, VALC, CONC, KWC, val0, Ex} from '../motifs';
import {Flare, Bracket, Ink, runAll, must, printed, SS} from '../p3motifs';

const LH = (s: number) => s * 1.42;
const typedEnd = (S: SS, e: Ex, at: string | number, d = 0, rate = 1.6) => S.at(at, d) + Math.ceil(e.phrase.length / rate);
/** The text of a failed phrase's reply, `uncaught exception Div`, as the engine gives it. */
const errText = (e: Ex) => { const l = e.lines[0]; if (l.k !== 'raise') throw new Error(`${e.phrase} should raise: ${JSON.stringify(l)}`); return l.text; };
/** An expression in a small mono box, the thing a flare rises from. */
const ExprBox: React.FC<{x: number; y: number; t: string; s?: number; o?: number; c?: string}> = ({x, y, t, s = 30, o = 1, c}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translateX(-50%)', fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre', padding: '8px 20px', borderRadius: 12, background: C.panel2, border: `2px solid ${rgba(c || C.line, 1)}`, opacity: o}}>{paintML(t)}</div>
);
/** Where the top level is drawn: a dashed line flares reach when nothing catches them. */
const TopLevel: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
    <div style={{height: 0, borderTop: `3px dashed ${rgba(C.slate, 0.6)}`}} />
    <div style={{marginTop: 6, textAlign: 'right', fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim}}>top level</div>
  </div>
);

// ---------------------------------------------------------------- S0401 Giving up gracefully
const s0401 = new Session();
const E1 = {
  exn: ex(s0401, 'exception Head;'),
  head: ex(s0401, 'fun head(nil) = raise Head\n  | head(x::l) = x;'),
  ok: must(ex(s0401, 'head [1,2,3];'), '1'),
  bad: ex(s0401, 'head nil;'),
  div: ex(s0401, '3 div 0;'),
};
// if head of nil were nil: the type that version would get, computed
const NILHEAD = val0(ex(new Session(), 'fun head nil = nil | head (x::l) = x;')).type;
if (NILHEAD !== "'a list list -> 'a list") throw new Error('nil head: ' + NILHEAD);
export const S0401: React.FC = () => {
  const S = useS();
  const s = 30;
  const R = exReplyAt(S, {e: E1.bad, at: 'raise'});
  const CX = 1000, CY = 650, FW = 860, FH = 420;
  const t = Math.max(0, (S.f - R) / 30);
  return (
    <>
      <H>Giving up gracefully</H>
      <In at="nil" x={110} y={280} w={800}>
        <div style={{fontFamily: MONO, fontSize: 50, fontWeight: 700}}>head nil = <span style={{color: C.amber}}>?</span></div>
        <div style={{marginTop: 30, display: 'flex', flexDirection: 'column', gap: 18, fontFamily: FONT, fontSize: 27, color: C.dim}}>
          <div><span style={{fontFamily: MONO, color: C.text}}>0</span>? which default value?</div>
          <div><span style={{fontFamily: MONO, color: C.text}}>nil</span>? then <span style={{fontFamily: MONO, color: C.text}}>head</span> : <TypeChip t={NILHEAD} s={26} />, lists of lists only</div>
        </div>
      </In>
      <Exchange x={CX} y={270} e={E1.exn} at="exn" s={s} />
      <Exchange x={CX} y={370} e={E1.head} at="exn" d={30} s={s} />
      <Exchange x={CX} y={530} e={E1.ok} at="ok" s={s} />
      {/* head nil: raised, uncaught; the phrase card shatters as the top level reports it */}
      {S.on('raise') ? (
        <Fx x={CX - 20} y={CY - 40} w={FW} h={FH} effects={S.f >= R ? [shatter({time: Math.min(t, 2.2), pattern: 'bricks', repetitions: 14, origin: [0.2, 0.15], center: [0.2, 0.12], radius: 0.25, strength: 4, gravity: 4, rotationSpeed: 0.35, seed: 3})] : []}>
          <div style={{position: 'absolute', left: 20, top: 40, fontFamily: MONO, fontSize: 32, fontWeight: 600, whiteSpace: 'pre', padding: '10px 22px', borderRadius: 14, background: C.panel2, border: `2px solid ${rgba(C.line, 1)}`}}>
            <span style={{color: C.dim}}>- </span>{paintML(E1.bad.phrase.slice(0, Math.max(0, Math.floor((S.f - S.at('raise')) * 1.6))))}
          </div>
        </Fx>
      ) : null}
      {S.f >= R + 4 ? <Mono x={CX} y={CY + 50} s={32} c={ERRC} style={{fontWeight: 700}} o={clamp01((S.f - R - 4) / 6)}>{errText(E1.bad)}</Mono> : null}
      <Exchange x={CX} y={850} e={E1.div} at="div" s={28} typed />
    </>
  );
};

// ---------------------------------------------------------------- S0402 Handlers
const s0402 = runAll('exception Head;', 'fun head(nil) = raise Head | head(x::l) = x;');
const E2 = {
  h2: ex(s0402, 'fun head2 l = head(l) handle Head => 0;'),
  ok: must(ex(s0402, 'head2 [1,2,3];'), '1'),
  nil: must(ex(s0402, 'head2 nil;'), '0'),
  odd: ex(s0402, 'exception Odd;'),
  foo: ex(s0402, 'fun foo n = if n mod 2 <> 0 then raise Odd\n            else 17 div n;'),
  bar: ex(s0402, 'fun bar m = foo(m) handle Odd => 0 | Div => 9999;'),
  f0: ex(s0402, 'foo 0;'),
  f3: ex(s0402, 'foo 3;'),
};
const exnOf = (e: Ex) => errText(e).replace('uncaught exception ', '');
export const S0402: React.FC = () => {
  const S = useS();
  const s = 30, lh = LH(s);
  const M = S.at('many');
  const A = 1 - S.lin(M, 12);
  const hn = S.at('head2', 40);
  const rise = S.ease(hn, 22);
  const caught = S.f >= hn + 22;
  const outP = S.ease(hn + 26, 14);
  const F = S.at('foo');
  const r0 = S.ease(F, 30, 6), r3 = S.ease(F, 30, 30);
  return (
    <>
      <H>Handlers</H>
      {A > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: A}}>
          <In at="handle" x={110} y={270} w={900}>
            <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, whiteSpace: 'pre'}}>e <span style={{color: KWC}}>handle</span> <span style={{color: ERRC}}>exn</span> =&gt; e&apos;</div>
            <div style={{marginTop: 14, fontFamily: FONT, fontSize: 26, color: C.dim, lineHeight: 1.45}}>a value from <span style={{fontFamily: MONO, color: C.text}}>e</span>: that&apos;s the answer<br /><span style={{fontFamily: MONO, color: ERRC}}>exn</span> raised: the answer is <span style={{fontFamily: MONO, color: C.text}}>e&apos;</span><br />any other exception: it passes on</div>
          </In>
          <Exchange x={110} y={560} e={E2.h2} at="handle" d={60} s={s} />
          <Exchange x={110} y={680} e={E2.ok} at="head2" s={s} />
          <Exchange x={110} y={780} e={E2.nil} at="head2" d={20} reply={hn + 30} s={s} />
          {/* the flare Head rises from head(l), meets the handler's arch, and 0 comes out */}
          {S.on('handle', 40) ? (
            <div style={{opacity: S.lin('handle', 12, 40)}}>
              <Bracket x={1220} y={560} w={420} h={200} label={<>Head =&gt; 0</>} catchP={caught ? Math.max(0.3, 1 - (S.f - hn - 22) / 30) : 0} />
              <ExprBox x={1430} y={660} t="head(l)" />
              {S.on(hn) && !caught ? <Flare x={1430} y={lerp(650, 572, rise)} label="Head" /> : null}
              {S.on(hn + 26) ? <div style={{position: 'absolute', left: 1680, top: 650, fontFamily: MONO, fontSize: 48, fontWeight: 800, color: VALC, opacity: outP, transform: `translateX(${(1 - outP) * -40}px)`}}>{val0(E2.nil).value}</div> : null}
            </div>
          ) : null}
        </div>
      ) : null}
      {S.on(M) ? (
        <>
          <Exchange x={110} y={270} e={E2.odd} at={M} s={s} />
          <Exchange x={110} y={370} e={E2.foo} at={M} d={20} s={s} />
          <Exchange x={110} y={530} e={E2.bar} at={M} d={80} s={s} />
          <Exchange x={110} y={680} e={E2.f0} at="foo" s={s} reply={S.at(F, 36)} />
          <Exchange x={110} y={780} e={E2.f3} at="foo" d={24} s={s} reply={S.at(F, 60)} />
          {/* no handler round them: Div and Odd rise to the top level */}
          {S.on(F) ? (
            <div style={{opacity: S.lin(F, 10)}}>
              <TopLevel x={1150} y={300} w={640} />
              <ExprBox x={1300} y={760} t="foo 0" />
              <ExprBox x={1640} y={760} t="foo 3" />
              <Flare x={1300} y={lerp(750, 330, r0)} label={exnOf(E2.f0)} />
              {S.on(F, 30) ? <Flare x={1640} y={lerp(750, 330, r3)} label={exnOf(E2.f3)} /> : null}
            </div>
          ) : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0403 bar's three answers (pause 2)
const s0403 = runAll('exception Odd;', 'fun foo n = if n mod 2 <> 0 then raise Odd else 17 div n;', 'fun bar m = foo(m) handle Odd => 0 | Div => 9999;');
const CALLS = [0, 3, 20].map(n => {
  const f = s0403.run(`foo ${n};`)[0];
  const raised = f.k === 'raise' ? f.text.replace('uncaught exception ', '') : null;
  const result = printed(s0403, `bar ${n}`);
  return {n, raised, clause: raised === 'Div' ? 'Div => 9999' : raised === 'Odd' ? 'Odd => 0' : null, fooVal: f.k === 'val' ? f.value : null, result};
});
if (CALLS.map(c => c.result).join() !== '9999,0,0') throw new Error('bar: ' + JSON.stringify(CALLS));
export const S0403: React.FC = () => {
  const S = useS();
  const A = S.at('answer');
  const rowAt = [A + 6, S.at('b3'), S.at('b20')];
  const qY = S.lin(A, 14);
  return (
    <>
      <H><span style={{fontFamily: MONO, color: C.text}}>bar</span>&apos;s three answers</H>
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${-qY * 0}px)`}}>
        <In at="question" x={0} y={0} from="fade">
          <Question x={140} y={250} w={1380}>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.5}}>
              <div>{paintML('fun foo n = if n mod 2 <> 0 then raise Odd else 17 div n')}</div>
              <div>{paintML('fun bar m = foo(m) handle Odd => 0 | Div => 9999')}</div>
              <div style={{marginTop: 18, fontSize: 40, fontWeight: 700}}>bar 0 ?    bar 3 ?    bar 20 ?</div>
            </div>
          </Question>
        </In>
      </div>
      <Ring x={1690} y={350} />
      {S.on(A) ? (
        <div style={{position: 'absolute', left: 140, top: 560, width: 1640, opacity: S.lin(A, 10)}}>
          <div style={{display: 'grid', gridTemplateColumns: '220px 520px 520px 300px', fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, paddingBottom: 10, borderBottom: `2px solid ${C.line}`}}>
            <div>call</div><div>raised</div><div>caught by</div><div>result</div>
          </div>
          {CALLS.map((c, i) => S.f >= rowAt[i] ? (
            <div key={c.n} style={{display: 'grid', gridTemplateColumns: '220px 520px 520px 300px', alignItems: 'center', height: 90, borderBottom: `1px solid ${rgba(C.line, 0.6)}`, fontFamily: MONO, fontSize: 36, fontWeight: 700, opacity: S.lin(rowAt[i], 10), transform: `translateY(${(1 - S.ease(rowAt[i], 12)) * 20}px)`}}>
              <div>bar {c.n}</div>
              <div>{c.raised ? <span style={{color: ERRC}}>▲ {c.raised}</span> : <span style={{color: C.dim, fontSize: 30}}>nothing: 17 div {c.n} = {c.fooVal}</span>}</div>
              <div style={{color: c.clause ? C.green : C.dim}}>{c.clause ?? '–'}</div>
              <div style={{color: VALC, fontSize: 44}}>{c.result}</div>
            </div>
          ) : null)}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0404 Exceptions are values
const s0404 = runAll('exception Head;', 'exception Odd;');
const E4 = {
  carry: ex(s0404, 'exception oddlist of int list\n      and oddstring of string;'),
  dec: ex(s0404, 'exception Theirs and Mine;'),
  f: ex(s0404, 'fun f(x) = if x=0 then raise Mine\n           else raise Theirs;'),
  m7: must(ex(s0404, 'f(0) handle Mine => 7;'), '7'),
  t: ex(s0404, 'f(1) handle Mine => 7;'),
  t8: must(ex(s0404, '(f(1) handle Mine => 7) handle Theirs => 8;'), '8'),
  any: ex(s0404, 'fun f(x) = raise (if x=0 then Mine else Theirs);'),
  wild: must(ex(s0404, 'f(1) handle _ => 0;'), '0'),
};
const CLAUSES = ['oddlist(nil) => 0', 'oddlist(h::t) => 17', 'oddstring("") => 0', 'oddstring(s) => size(s)-1'];
const CARRIED = 'oddstring "abc"';
const MATCHED = must(ex(s0404, `(raise ${CARRIED}) handle ${CLAUSES.join(' | ')};`), '2');
// which clause takes the carried value: each clause tried alone (an unmatched exception is re-raised)
const TAKES = CLAUSES.map(c => s0404.run(`(raise ${CARRIED}) handle ${c};`)[0].k === 'val');
if (TAKES.indexOf(true) !== 3) throw new Error('clauses: ' + TAKES);
export const S0404: React.FC = () => {
  const S = useS();
  const s = 30, lh = LH(s);
  const RR = S.at('reraise');
  const A = 1 - S.lin(RR, 12);
  const roster = ['Head', 'Div', 'Odd'];
  const carryR = exReplyAt(S, {e: E4.carry, at: 'carry'});
  const added = E4.carry.lines.map(l => (l as any).text.replace('exception ', '') as string);
  const mt = S.at('match');
  const stepAt = (i: number) => mt + 8 + i * 12;
  const tR = exReplyAt(S, {e: E4.t8, at: RR, d: 150});
  const rise = S.ease(tR - 40, 34);
  const passInner = rise > 0.45;
  const caught = S.f >= tR - 6;
  return (
    <>
      <H>Exceptions are values</H>
      {/* exn: an open-ended roster of constructors */}
      <In at="roster" x={1420} y={260} w={420} out={RR}>
        <div style={{borderRadius: 18, border: `3px solid ${rgba(C.slate, 0.6)}`, borderBottomStyle: 'dashed', padding: '14px 22px 30px', background: rgba(C.panel, 0.8)}}>
          <TypeChip t="exn" s={30} />
          <div style={{marginTop: 12, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: CONC, lineHeight: 1.55, whiteSpace: 'pre'}}>
            {roster.map(r => <div key={r}>{r}</div>)}
            {added.map((a, i) => S.f >= carryR + i * 10 ? <div key={a} style={{opacity: clamp01((S.f - carryR - i * 10) / 8)}}>{a.split(' of ')[0]}<span style={{color: TYC}}> of {a.split(' of ')[1]}</span></div> : null)}
            <div style={{color: C.dim}}>…</div>
          </div>
        </div>
      </In>
      {A > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: A}}>
          <Exchange x={110} y={270} e={E4.carry} at="carry" s={s} />
          {/* a carried value, tried against the handler's clauses one by one */}
          {S.on(mt) ? (
            <div style={{opacity: S.lin(mt, 10)}}>
              <Illus x={110} y={470} t="for example" />
              <div style={{position: 'absolute', left: 400, top: 462}}><Flare x={120} y={22} label={CARRIED} trail={0} /></div>
              {CLAUSES.map((c, i) => {
                const on = S.f >= stepAt(i);
                const ok = TAKES[i];
                const col = !on ? C.dim : ok ? C.green : ERRC;
                return (
                  <div key={c} style={{position: 'absolute', left: 140, top: 540 + i * 66, fontFamily: MONO, fontSize: 32, fontWeight: 700, whiteSpace: 'pre', color: on ? C.text : C.dim}}>
                    <span style={{color: C.dim}}>{i === 0 ? 'handle ' : '     | '}</span>{c}
                    {on ? <span style={{color: col, marginLeft: 24}}>{ok ? `✓  ${val0(MATCHED).value}` : '✗'}</span> : null}
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>
      ) : null}
      {S.on(RR) ? (
        <>
          <Exchange x={110} y={260} e={E4.dec} at={RR} s={s} />
          <Exchange x={110} y={400} e={E4.f} at={RR} d={20} s={s} />
          <Exchange x={110} y={560} e={E4.m7} at={RR} d={80} s={26} />
          <Exchange x={110} y={640} e={E4.t} at={RR} d={110} s={26} />
          <Exchange x={110} y={720} e={E4.t8} at={RR} d={150} s={26} />
          {/* Theirs rises through the inner Mine handler without stopping, and the outer one catches it */}
          <div style={{opacity: S.lin(RR, 10, 150)}}>
            <Bracket x={1270} y={430} w={480} h={420} label={<>Theirs =&gt; 8</>} catchP={caught ? Math.max(0.3, 1 - (S.f - tR + 6) / 30) : 0} />
            <Bracket x={1360} y={620} w={300} h={210} label={<>Mine =&gt; 7</>} c={C.amber} passP={passInner && !caught ? 1 : 0} />
            <ExprBox x={1510} y={740} t="f(1)" />
            {S.on(tR - 40) && !caught ? <Flare x={1510} y={lerp(730, 442, rise)} label="Theirs" /> : null}
            {caught ? <div style={{position: 'absolute', left: 1770, top: 470, fontFamily: MONO, fontSize: 48, fontWeight: 800, color: VALC, opacity: S.lin(tR, 10)}}>{val0(E4.t8).value}</div> : null}
          </div>
          <In at="any" x={110} y={830} w={1100}>
            <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.6}}>
              <div>{paintML(E4.any.phrase.replace(/;$/, ''))}</div>
              <div>{paintML('f(1) handle _ => 0')}   <span style={{color: C.dim}}>&gt;</span> <span style={{color: VALC, fontWeight: 700}}>{val0(E4.wild).value}</span>  <span style={{fontFamily: FONT, fontSize: 22, color: C.dim}}>the wildcard catches everything</span></div>
            </div>
          </In>
          {S.on('type') ? (
            <div style={{position: 'absolute', left: 760, top: 400 + 2 * lh - 4, fontFamily: FONT, fontSize: 24, color: C.text, opacity: S.lin('type', 10), width: 480, lineHeight: 1.3}}>
              <span style={{color: TYC, fontFamily: MONO, fontWeight: 700}}>{val0(E4.f).type}</span>: never returns, so<br />its result type commits to nothing
            </div>
          ) : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0405 Each declaration makes a new exception
const s0405 = new Session();
const E5 = {
  dec: ex(s0405, 'exception Exc;'),
  run: ex(s0405, '(let exception Exc in raise Exc end) handle Exc => 0;'),
  wild: must(ex(s0405, '(let exception Exc in raise Exc end) handle _ => 0;'), '0'),
};
const OUT = C.teal, INN = C.amber, INKS = [C.teal, C.amber, '#ff8fd0'];
export const S0405: React.FC = () => {
  const S = useS();
  const s = 30, lh = LH(s);
  const P = S.at('pass');
  const rise = S.ease(P, 40, 10);
  const R = S.at(P, 52);
  const rc = S.at('rec');
  return (
    <>
      <H>Each declaration makes a new exception</H>
      <In at="two" x={110} y={270} w={1700}>
        <Ink x={0} y={0} s={s} parts={[['- '], ['exception '], ['Exc', OUT], [';']]} />
        <Ink x={0} y={lh} s={s} parts={[['> '], [(E5.dec.lines[0] as any).text.replace('Exc', '')], ['Exc', OUT]]} />
      </In>
      <In at="two" d={40} x={110} y={420} w={1700}>
        <Ink x={0} y={0} s={s} parts={[['- (let exception '], ['Exc', INN], [' in raise '], ['Exc', INN], [' end) handle '], ['Exc', OUT], [' => 0;']]} />
      </In>
      {S.on(R) ? <Mono x={110} y={420 + lh} s={s} c={ERRC} style={{fontWeight: 700}} o={S.lin(R, 6)}>{errText(E5.run)}</Mono> : null}
      {/* the inner Exc, spelled the same and inked differently, passes the handler */}
      <div style={{opacity: S.lin('two', 12, 50) * (1 - S.lin(rc, 12))}}>
        <TopLevel x={1180} y={540} w={600} />
        <Bracket x={1240} y={690} w={480} h={170} label={<span style={{color: OUT}}>Exc =&gt; 0</span>} c={OUT} passP={S.f >= P + 24 ? 1 : 0} />
        <div style={{position: 'absolute', left: 1540, top: 780, transform: 'translateX(-50%)', fontFamily: MONO, fontSize: 26, fontWeight: 700, whiteSpace: 'pre', padding: '8px 18px', borderRadius: 12, background: C.panel2, border: `2px solid ${C.line}`}}>let exception <span style={{color: INN}}>Exc</span> in …</div>
        {S.on(P, 10) ? <Flare x={1600} y={lerp(770, 560, rise)} label="Exc" ink={INN} /> : null}
      </div>
      {S.on(P, 60) ? <Cap x={110} y={560} w={900} s={26} o={S.lin(P, 10, 60)}>outside its scope, only a wildcard catches it: <span style={{fontFamily: MONO, color: C.text}}>handle _ =&gt; 0</span> gives <span style={{fontFamily: MONO, color: VALC, fontWeight: 700}}>{val0(E5.wild).value}</span></Cap> : null}
      {/* a recursive function: each call mints its own Exc */}
      {S.on(rc) ? (
        <div style={{position: 'absolute', left: 110, top: 680, opacity: S.lin(rc, 10)}}>
          {[0, 1, 2].map(k => {
            const on = S.f >= rc + 10 + k * 18;
            return (
              <div key={k} style={{position: 'absolute', left: k * 90, top: k * 60, width: 860 - k * 180, height: 300 - k * 120, boxSizing: 'border-box', borderRadius: 18, border: `2.5px solid ${rgba(C.slate, 0.55)}`, background: rgba(C.panel, 0.5), opacity: on ? 1 : 0}}>
                <div style={{position: 'absolute', left: 18, top: 10, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>call {k + 1}</div>
                <div style={{position: 'absolute', right: 18, top: 8, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.bg, background: INKS[k], borderRadius: 14, padding: '0 12px'}}>Exc</div>
              </div>
            );
          })}
          <Cap x={900} y={60} w={720} s={26} o={S.lin(rc, 10, 60)}>each call makes a new <span style={{fontFamily: MONO, color: C.text}}>Exc</span>: an outer call can&apos;t catch an inner call&apos;s</Cap>
        </div>
      ) : null}
    </>
  );
};
