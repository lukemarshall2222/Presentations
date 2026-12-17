// Chapters 5 and 6: backtracking with exceptions (S0501); references (S0601–S0603).
import React from 'react';
import {noise} from '@remotion/effects/noise';
import {C, FONT, MONO, In, H, rgba, useS, Ring} from '../kit';
import {Session, ex, Exchange, exReplyAt, TypeChip, Question, Fx, Illus, Mono, Cap, paintML, clamp01, lerp, ERRC, TYC, VALC, CONC, KWC, val0, Ex} from '../motifs';
import {Locker, runAll, must, printed, tuples, SS} from '../p3motifs';

const LH = (s: number) => s * 1.42;

// ---------------------------------------------------------------- S0501 Eight queens
const QUEENS = `fun threat((x:int,y), (x',y')) =
  (x = x') orelse (y = y') orelse
  (x+y = x'+y') orelse (x-y = x'-y');
fun conflict(pos, []) = false
  | conflict(pos, h::t) =
      threat(pos,h) orelse conflict(pos,t);
exception Conflict;
fun addqueen(i,n,place) =
  let fun tryqueen(j) =
        (if conflict((i,j), place) then raise Conflict
         else if i=n then (i,j)::place
         else addqueen(i+1,n,(i,j)::place))
        handle Conflict =>
          if j = n then raise Conflict else tryqueen(j+1)
  in tryqueen(1) end;
fun queens(n) = addqueen(1, n, []);`;
const sq = new Session();
for (const ph of QUEENS.split(/;\n(?=fun|exception)/).map((p, i, a) => i < a.length - 1 ? p + ';' : p)) { const r = sq.run(ph); if (r[0].k !== 'val' && r[0].k !== 'type') throw new Error('queens: ' + ph); }
const Q4 = must(ex(sq, 'queens 4;'), '[(4,3),(3,1),(2,4),(1,2)]');
const Q8 = ex(sq, 'queens 8;');
// every solution, counted by the same search: a found board raises Conflict to keep searching
const sc = new Session();
for (const ph of [...QUEENS.split(/;\n(?=fun|exception)/).slice(0, 3), 'val count = ref 0',
  'fun allqueens(i,n,place) = let fun tryqueen(j) = (if conflict((i,j), place) then raise Conflict else if i=n then (count := !count + 1; raise Conflict) else allqueens(i+1,n,(i,j)::place)) handle Conflict => if j = n then raise Conflict else tryqueen(j+1) in tryqueen(1) end',
  '(allqueens(1, 8, []); ()) handle Conflict => ()']) { const r = sc.run(ph.replace(/;?$/, ';')); if (r[0].k !== 'val' && r[0].k !== 'type') throw new Error('count: ' + ph + JSON.stringify(r)); }
const COUNT = printed(sc, '!count');
if (COUNT !== '92') throw new Error('queens count ' + COUNT);
// the 4×4 search, step by step: the same program with a log of every try (0), conflict (1) and handled Conflict (2)
const st = new Session();
for (const ph of [...QUEENS.split(/;\n(?=fun|exception)/).slice(0, 3), 'val log = ref ([] : (int * int * int) list)',
  'fun addqueen(i,n,place) = let fun tryqueen(j) = (log := (0,i,j) :: !log; if conflict((i,j), place) then (log := (1,i,j) :: !log; raise Conflict) else if i=n then (i,j)::place else addqueen(i+1,n,(i,j)::place)) handle Conflict => (log := (2,i,j) :: !log; if j = n then raise Conflict else tryqueen(j+1)) in tryqueen(1) end',
  'fun rev l = let fun r([], a) = a | r(h::t, a) = r(t, h::a) in r(l, []) end',
  'addqueen(1, 4, [])']) { const r = st.run(ph.replace(/;?$/, ';')); if (r[0].k !== 'val' && r[0].k !== 'type') throw new Error('trace: ' + ph + JSON.stringify(r)); }
const LOG = tuples(printed(st, 'rev (!log)'));
type Step = {kind: 'place' | 'attacked' | 'retreat'; i: number; j: number};
const STEPS: Step[] = [];
for (let k = 0; k < LOG.length; k++) {
  const [e, i, j] = LOG[k];
  if (e === 0 && LOG[k + 1]?.[0] === 1) { STEPS.push({kind: 'attacked', i, j}); k += 2; continue; }
  if (e === 0) STEPS.push({kind: 'place', i, j});
  else if (e === 2) STEPS.push({kind: 'retreat', i, j});
}
const SOL4 = tuples(val0(Q4).value), SOL8 = tuples(val0(Q8).value);
/** The board after the first n steps: column of the queen in each row (0 = none). */
const boardAt = (n: number) => {
  const cols = [0, 0, 0, 0, 0];
  for (let k = 0; k < n; k++) { const s = STEPS[k]; if (s.kind === 'place') cols[s.i] = s.j; else if (s.kind === 'retreat') cols[s.i] = 0; }
  return cols;
};
const QueenGlyph: React.FC<{c?: string; s?: number; o?: number}> = ({c = C.gold, s = 64, o = 1}) => (
  <svg width={s} height={s} viewBox="0 0 64 64" style={{opacity: o}}>
    <path d="M10 50 L8 22 L20 34 L26 14 L32 30 L38 14 L44 34 L56 22 L54 50 Z" fill={c} stroke={rgba('#000000', 0.4)} strokeWidth={2} />
    <rect x={10} y={50} width={44} height={8} rx={3} fill={c} />
  </svg>
);
const Board: React.FC<{x: number; y: number; n: number; cell: number; children?: React.ReactNode; o?: number}> = ({x, y, n, cell, children, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: n * cell, height: n * cell, opacity: o, borderRadius: 8, overflow: 'visible', boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}}>
    {Array.from({length: n * n}, (_, k) => {
      const r = Math.floor(k / n), c = k % n;
      return <div key={k} style={{position: 'absolute', left: c * cell, top: r * cell, width: cell, height: cell, background: (r + c) % 2 ? '#2a3561' : '#3b4a80'}} />;
    })}
    {Array.from({length: n}, (_, k) => <div key={'r' + k} style={{position: 'absolute', left: -34, top: k * cell + cell / 2 - 14, fontFamily: MONO, fontSize: Math.min(24, cell * 0.4), color: C.dim}}>{k + 1}</div>)}
    {Array.from({length: n}, (_, k) => <div key={'c' + k} style={{position: 'absolute', top: -32, left: k * cell + cell / 2 - 7, fontFamily: MONO, fontSize: Math.min(24, cell * 0.4), color: C.dim}}>{k + 1}</div>)}
    {children}
  </div>
);
export const S0501: React.FC = () => {
  const S = useS();
  const F = S.at('four'), T = S.at('settle'), E = S.at('eight');
  const per = Math.max(5, Math.floor((T - F - 16) / STEPS.length));
  const n = S.f < F ? 0 : Math.min(STEPS.length, Math.floor((S.f - F) / per) + 1);
  const cur = n > 0 ? STEPS[n - 1] : null;
  const curP = n > 0 ? clamp01((S.f - F - (n - 1) * per) / per) : 0;
  const cols = boardAt(n);
  const cell = 108, BX = 1220, BY = 300;
  const B8 = S.lin(E, 12);
  const c8 = 55;
  const lit = S.f >= T + 6;
  return (
    <>
      <H>Backtracking with exceptions</H>
      <In at="code" x={100} y={250} w={950}>
        <div style={{fontFamily: MONO, fontSize: 21, fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.45, padding: '14px 20px', borderRadius: 14, background: rgba(C.panel, 0.7), border: `2px solid ${C.line}`}}>
          {QUEENS.split('\n').map((l, i) => {
            const hl = (i >= 12 && i <= 13) ? C.green : i === 9 ? ERRC : null;
            return <div key={i} style={{background: hl && S.on('code', 120) ? rgba(hl, 0.12) : undefined, borderRadius: 4}}>{paintML(l)}</div>;
          })}
        </div>
      </In>
      {!S.on('code') ? (
        <In at="rules" x={110} y={300} w={900}>
          <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, lineHeight: 1.4}}>n queens on an n × n board,<br />none threatening another</div>
          <div style={{marginTop: 18, fontFamily: FONT, fontSize: 26, color: C.dim, lineHeight: 1.45}}>row by row; columns 1, 2, … in turn</div>
          {S.on('raise') ? <div style={{marginTop: 18, fontFamily: FONT, fontSize: 26, color: C.dim, lineHeight: 1.45, opacity: S.lin('raise', 10)}}>a conflict later: <span style={{color: ERRC, fontFamily: MONO, fontWeight: 700}}>raise</span> it back to the last choice,<br />and try the next column there</div> : null}
        </In>
      ) : null}
      {/* the 4×4 search: every placement and retreat is the program's own, from its log */}
      <div style={{opacity: S.lin('rules', 12) * (1 - B8)}}>
        <Illus x={BX + 4 * cell - 150} y={BY - 90} />
        <Board x={BX} y={BY} n={4} cell={cell}>
          {[1, 2, 3, 4].map(i => cols[i] ? (
            <div key={i} style={{position: 'absolute', left: (cols[i] - 1) * cell + (cell - 72) / 2, top: (i - 1) * cell + (cell - 72) / 2, filter: lit && SOL4.some(([r, c]) => r === i && c === cols[i]) ? `drop-shadow(0 0 14px ${C.gold})` : undefined}}><QueenGlyph s={72} /></div>
          ) : null)}
          {cur && cur.kind === 'attacked' && n < STEPS.length ? <div style={{position: 'absolute', left: (cur.j - 1) * cell + (cell - 72) / 2, top: (cur.i - 1) * cell + (cell - 72) / 2}}><QueenGlyph s={72} c={ERRC} o={0.85 * (1 - curP * 0.6)} /></div> : null}
          {cur && cur.kind === 'retreat' && n < STEPS.length ? <div style={{position: 'absolute', left: (cur.j - 1) * cell + (cell - 72) / 2, top: (cur.i - 1) * cell + (cell - 72) / 2 - 40 * curP}}><QueenGlyph s={72} c={C.amber} o={1 - curP} /></div> : null}
          {lit ? SOL4.map(([r, c]) => <div key={`${r}${c}`} style={{position: 'absolute', left: (c - 1) * cell, top: (r - 1) * cell, width: cell, height: cell, boxShadow: `inset 0 0 0 4px ${C.gold}`, opacity: S.lin(T, 10, 6)}} />) : null}
        </Board>
        {S.on(F) && n < STEPS.length ? (
          <div style={{position: 'absolute', left: BX, top: BY + 4 * cell + 22, width: 4 * cell, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: cur?.kind === 'attacked' ? ERRC : cur?.kind === 'retreat' ? C.amber : C.green}}>
            {cur ? (cur.kind === 'place' ? `row ${cur.i}: column ${cur.j}` : cur.kind === 'attacked' ? `row ${cur.i}, column ${cur.j}: threatened` : `row ${cur.i}: Conflict raised back, next column`) : ''}
          </div>
        ) : null}
        <Exchange x={BX - 140} y={BY + 4 * cell + 70} e={Q4} at={T} s={28} />
      </div>
      {/* eight queens: the first solution, and the count of all of them */}
      {S.on(E) ? (
        <div style={{opacity: B8}}>
          <Board x={BX} y={BY - 10} n={8} cell={c8}>
            {SOL8.map(([r, c], k) => {
              const at = E + 10 + (8 - r) * 0 + (r - 1) * 7;
              return S.f >= at ? <div key={k} style={{position: 'absolute', left: (c - 1) * c8 + 4, top: (r - 1) * c8 + 4, opacity: S.lin(at, 6)}}><QueenGlyph s={c8 - 8} /></div> : null;
            })}
          </Board>
          <div style={{position: 'absolute', left: BX, top: BY + 8 * c8 + 20, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>columns {[...SOL8].sort((a, b) => a[0] - b[0]).map(([, c]) => c).join(', ')}</div>
          {S.f >= E + 80 ? <div style={{position: 'absolute', left: BX + 8 * c8 + 50, top: BY + 120, opacity: S.lin(E, 10, 80)}}>
            <div style={{fontFamily: MONO, fontSize: 96, fontWeight: 800, color: VALC, lineHeight: 1}}>{COUNT}</div>
            <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>solutions in all</div>
          </div> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0601 ref, ! and :=
const s0601 = new Session();
const R1 = {
  x: must(ex(s0601, 'val x = ref 0;'), 'ref 0'),
  r0: must(ex(s0601, '!x;'), '0'),
  w: must(ex(s0601, 'x := 3;'), '()'),
  r3: must(ex(s0601, '!x;'), '3'),
};
const OPS = ['ref', '!', ':='].map(o => ({o, t: val0(ex(new Session(), (o === 'ref' ? '' : 'op ') + o + ';')).type}));
const LX = 1080, LY = 470, LSTEP = 190;
export const S0601: React.FC = () => {
  const S = useS();
  const s = 32;
  const valAt = (e: Ex, at: string) => exReplyAt(S, {e, at}) + 14;
  const aA = valAt(R1.x, 'alloc'), rA = valAt(R1.r0, 'read'), wA = valAt(R1.w, 'write'), tA = valAt(R1.r3, 'after');
  // the door of locker #1: open for each operation, then shut
  const door = (f0: number) => S.f < f0 - 10 ? 0 : S.f < f0 + 30 ? S.ease(f0 - 10, 10) : 1 - S.ease(f0 + 30, 10);
  const open = Math.max(door(aA), door(rA), door(wA), door(tA));
  const content = S.f >= wA ? '3' : S.f >= aA ? '0' : '';
  const flash = (f0: number) => S.f >= f0 && S.f < f0 + 24 ? 1 - (S.f - f0) / 24 : 0;
  return (
    <>
      <H>References</H>
      <In at="refs" x={110} y={260} w={900}>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}><TypeChip t="τ ref" s={28} />&nbsp; references to τ values</div>
        <div style={{marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10, fontFamily: MONO, fontSize: 28, fontWeight: 700}}>
          {OPS.map(o => <div key={o.o}><span style={{display: 'inline-block', width: 60}}>{o.o}</span> : <TypeChip t={o.t} s={26} /></div>)}
        </div>
      </In>
      <Exchange x={110} y={540} e={R1.x} at="alloc" s={s} />
      <Exchange x={110} y={650} e={R1.r0} at="read" s={s} />
      <Exchange x={110} y={760} e={R1.w} at="write" s={s} />
      <Exchange x={110} y={870} e={R1.r3} at="after" s={s} />
      {/* the heap as a row of numbered lockers; x holds the key to #1 */}
      <div style={{opacity: S.lin('refs', 14)}}>
        <Cap x={LX} y={LY - 150} s={22} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>the heap</Cap>
        {[1, 2, 3, 4].map(k => (
          <Locker key={k} x={LX + (k - 1) * LSTEP} y={LY} n={String(k)} content={k === 1 ? <span key={content} style={{opacity: content === '3' ? clamp01((S.f - wA) / 6) : 1}}>{content}</span> : ''} open={k === 1 ? open : 0}
            key_={k === 1 && S.f >= aA ? 'x' : undefined} keyO={clamp01((S.f - aA) / 8)} flash={k === 1 ? Math.max(flash(rA), flash(tA)) : 0} tag={k === 1 && S.f >= aA ? val0(R1.x).type : undefined} />
        ))}
      </div>
    </>
  );
};

// ---------------------------------------------------------------- S0602 Same contents, different cells (pause 3)
const s0602 = runAll('val x = ref 0;', 'val y = ref 0;');
const R2 = {xy: must(ex(s0602, 'x = y;'), 'false'), cc: must(ex(s0602, '!x = !y;'), 'true')};
export const S0602: React.FC = () => {
  const S = useS();
  const A = S.at('answer'), K = S.at('contents');
  const qo = 1 - 0.6 * S.lin(A, 12);
  return (
    <>
      <H>Same contents, different cells</H>
      <div style={{opacity: qo}}>
        <In at="question" x={0} y={0} from="fade">
          <Question x={140} y={250} w={1380}>
            <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, whiteSpace: 'pre', lineHeight: 1.45}}>
              <div>{paintML('val x = ref 0;')}</div>
              <div>{paintML('val y = ref 0;')}</div>
              <div style={{marginTop: 16}}>x = y ?          !x = !y ?</div>
            </div>
          </Question>
        </In>
      </div>
      <Ring x={1690} y={350} />
      {S.on(A) ? (
        <div style={{opacity: S.lin(A, 10)}}>
          <Locker x={420} y={660} n="1" content="0" open={1} key_="x" />
          <Locker x={700} y={660} n="2" content="0" open={1} key_="y" />
          {/* first the keys are compared, then the contents */}
          <div style={{position: 'absolute', left: 1000, top: 600, fontFamily: MONO, fontSize: 34, fontWeight: 700, whiteSpace: 'pre', lineHeight: 1.6}}>
            <div style={{opacity: S.lin(A, 10, 10)}}>x = y      <span style={{color: C.dim}}>#1 vs #2</span>  <span style={{color: VALC}}>&gt; {val0(R2.xy).value}</span> : <TypeChip t={val0(R2.xy).type} s={28} /></div>
            {S.on(K) ? <div style={{opacity: S.lin(K, 10)}}>!x = !y    <span style={{color: C.dim}}>0 vs 0</span>    <span style={{color: VALC}}>&gt; {val0(R2.cc).value}</span> : <TypeChip t={val0(R2.cc).type} s={28} /></div> : null}
          </div>
          <div style={{position: 'absolute', left: 420, top: 602, width: 430, height: 6, borderRadius: 3, background: S.on(K) ? 'transparent' : rgba(ERRC, 0.7)}} />
          {S.on(K) ? <div style={{position: 'absolute', left: 452, top: 820, width: 366, height: 6, borderRadius: 3, background: rgba(C.green, 0.8), opacity: S.lin(K, 10)}} /> : null}
          {S.on(K, 40) ? <Cap x={1000} y={760} w={820} s={26} o={S.lin(K, 10, 40)}>equal cells have equal contents, but not the other way round: like Lisp&apos;s <span style={{fontFamily: MONO, color: C.text}}>eq</span>, not <span style={{fontFamily: MONO, color: C.text}}>equal</span></Cap> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0603 Statements are expressions of type unit
const s0603 = new Session();
const FACT = ex(s0603, 'fun fact n =\n  let val r = ref 1\n      val i = ref n\n  in while !i > 0 do (r := !r * !i; i := !i - 1);\n     !r\n  end;');
const F5 = must(ex(s0603, 'fact 5;'), '120');
// the lockers' contents after each pass of the loop, from the same loop with a log
const lt = runAll('val log = ref ([] : (int * int) list);',
  'fun fact n = let val r = ref 1 val i = ref n in (log := (!i, !r) :: !log; while !i > 0 do (r := !r * !i; i := !i - 1; log := (!i, !r) :: !log); !r) end;',
  'fun rev l = let fun r([], a) = a | r(h::t, a) = r(t, h::a) in r(l, []) end;', 'fact 5;');
const PASSES = tuples(printed(lt, 'rev (!log)'));
const UNIT = val0(ex(runAll('val z = ref 0;'), 'z := 1;')).type; // an assignment is an expression of type unit
export const S0603: React.FC = () => {
  const S = useS();
  const FA = S.at('fact');
  const step = 16;
  const loop0 = S.at('count');
  const R = loop0 + PASSES.length * step + 4;
  const k = S.f < loop0 ? 0 : Math.min(PASSES.length - 1, Math.floor((S.f - loop0) / step));
  const [iv, rv] = PASSES[k];
  const P = S.at('poly');
  const factO = 1 - S.lin(P, 12);
  const put = S.ease(P, 24, 40), read = S.at(P, 100), garble = S.ease(read, 30, 10);
  return (
    <>
      <H>Statements: expressions of type <span style={{fontFamily: MONO, color: TYC}}>unit</span></H>
      <In at="unit" x={110} y={260} w={1700}>
        <div style={{display: 'flex', gap: 40, fontFamily: MONO, fontSize: 30, fontWeight: 700}}>
          <div>e1 <span style={{color: KWC}}>;</span> e2 <span style={{fontFamily: FONT, fontSize: 24, color: C.dim, fontWeight: 600}}>&nbsp;do e1 for its effect, then e2</span></div>
          <div><span style={{color: KWC}}>while</span> e <span style={{color: KWC}}>do</span> e&apos; <span style={{fontFamily: FONT, fontSize: 24, color: C.dim, fontWeight: 600}}>&nbsp;repeat while e holds</span></div>
        </div>
        <div style={{marginTop: 12, fontFamily: FONT, fontSize: 24, color: C.dim}}>a statement is an expression of type <TypeChip t={UNIT} s={24} />, valued for what it does to the store</div>
      </In>
      <div style={{opacity: factO}}>
        <Exchange x={110} y={400} e={FACT} at="fact" s={28} />
        <Exchange x={110} y={720} e={F5} at={FA} d={100} reply={R} s={28} />
        {/* the lockers r and i count in step */}
        {S.on(FA) ? (
          <div style={{opacity: S.lin(FA, 12)}}>
            <Locker x={1150} y={430} n="1" content={<span key={rv}>{S.f >= loop0 ? rv : ''}</span>} open={S.f >= loop0 ? 1 : 0} key_="r" w={170} />
            <Locker x={1400} y={430} n="2" content={<span key={iv}>{S.f >= loop0 ? iv : ''}</span>} open={S.f >= loop0 ? 1 : 0} key_="i" w={170} />
            {S.f >= loop0 ? (
              <div style={{position: 'absolute', left: 1150, top: 700, fontFamily: MONO, fontSize: 28, fontWeight: 700, whiteSpace: 'pre', lineHeight: 1.6}}>
                <div><span style={{color: C.dim}}>i </span>{PASSES.slice(0, k + 1).map(p => String(p[0]).padStart(4)).join('')}</div>
                <div><span style={{color: C.dim}}>r </span><span style={{color: VALC}}>{PASSES.slice(0, k + 1).map(p => String(p[1]).padStart(4)).join('')}</span></div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      {/* illustration: what a polymorphic reference would let happen */}
      {S.on(P) ? (
        <div style={{opacity: S.lin(P, 12)}}>
          <Illus x={1600} y={370} />
          <Locker x={1110} y={470} n="1" content={put >= 1 ? '["a"]' : ''} open={1} w={300} h={210} tag="'a list ref" contentC={C.teal} />
          <div style={{position: 'absolute', left: 300, top: 470, width: 640, fontFamily: FONT, fontSize: 26, color: C.text}}>
            <div>one part of the program stores a <TypeChip t="string list" s={24} c={C.teal} /></div>
            {put > 0 && put < 1 ? <div style={{position: 'absolute', left: lerp(380, 900, put), top: 40, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.teal}}>["a"]</div> : null}
            {S.f >= read ? <div style={{marginTop: 120}}>another reads it back as an <TypeChip t="int list" s={24} /></div> : null}
          </div>
          {S.f >= read ? (
            <Fx x={300} y={680} w={560} h={110} effects={[noise({amount: 0.85 * garble, seed: Math.floor(S.f / 2)})]}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: C.panel2, border: `2px solid ${rgba(ERRC, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: ERRC}}>
                1 + hd(!r) = ?
              </div>
            </Fx>
          ) : null}
        </div>
      ) : null}
      {S.on('vr') ? (
        <In at="vr" x={110} y={860} w={1700}>
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}><span style={{fontFamily: MONO, color: C.text}}>val r = ref nil</span> is <span style={{color: C.amber}}>not generalised</span></div>
          <div style={{marginTop: 8, fontFamily: FONT, fontSize: 24, color: C.dim}}>the value restriction (1997): only a declaration whose right-hand side is a value, like an <span style={{fontFamily: MONO, color: C.text}}>fn</span>, gets a polymorphic type</div>
        </In>
      ) : null}
    </>
  );
};
