// Chapter 3: Tuples, lists and records (S0301–S0305).
import React from 'react';
import {C, FONT, MONO, In, H, rgba, useS, Ring, interpolate, CL} from '../kit';
import {Session, ex, Exchange, TypeChip, VTree, treeOf, layoutTree, Question, Mono, Cap, wordAt, clamp01, lerp, ERRC, TYC, VALC, CONC, tyColor, val0, reply, Ex, Raise} from '../motifs';

const evalV = (src: string) => val0(ex(new Session(), src)).value;
/** The engine value of an expression, for drawing as a constructor tree. */
const valueOf = (src: string) => { const s = new Session(); s.run(`val it_ = ${src};`); return s.d.get('it_')!; };

// ---------------------------------------------------------------- segmented tuple bars
type Seg = {t: string; ty: string};
const segW = (t: string, s: number) => Math.max(s * 3, t.length * s * 0.6 + s * 1.3);
/** A tuple drawn as a bar of segments, one per component, each edged in its type's colour. */
const SegBar: React.FC<{x: number; y: number; segs: Seg[]; s?: number; o?: number; labels?: number; ticks?: boolean[]; widths?: number[]}> = ({x, y, segs, s = 34, o = 1, labels = 0, widths}) => {
  let cx = x;
  return (
    <>
      {segs.map((g, i) => {
        const w = widths?.[i] ?? segW(g.t, s);
        const left = cx; cx += w + 6;
        const col = tyColor(g.ty);
        return (
          <div key={i} style={{position: 'absolute', left, top: y, width: w, height: s * 1.9, boxSizing: 'border-box', borderRadius: i === 0 ? '16px 6px 6px 16px' : i === segs.length - 1 ? '6px 16px 16px 6px' : 6, border: `4px solid ${col}`, background: rgba(col, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: VALC, opacity: o, whiteSpace: 'pre'}}>
            {labels > 0 ? <span style={{position: 'absolute', left: 8, top: -s * 1.05, fontSize: s * 0.72, color: CONC, opacity: labels}}>{i + 1}=</span> : null}
            {g.t}
          </div>
        );
      })}
    </>
  );
};
const barWidth = (segs: Seg[], s: number, widths?: number[]) => segs.reduce((a, g, i) => a + (widths?.[i] ?? segW(g.t, s)) + 6, -6);

// ---------------------------------------------------------------- S0301 Tuples
const s0301 = new Session();
const E_blub = ex(s0301, '(1, false, 17, "Blubber");');
const E_yes = ex(s0301, '(if 3=5 then "Yes" else "No", 14 mod 3);');
const E_eq = ex(s0301, '(14 mod 3, not false) = (1+1, true);');
const E_bad = ex(s0301, '(true, 7) = ("abc", ());');
const RED = {a: [evalV('14 mod 3;'), evalV('not false;')], b: [evalV('1+1;'), evalV('true;')]};
export const S0301: React.FC = () => {
  const S = useS();
  const blubTypes = val0(E_blub).type.split(' * ');
  const blubVals = ['1', 'false', '17', '"Blubber"'];
  const W = [150, 190, 150, 270];
  const typeAt = (i: number) => S.at('bar', 46 + i * 10);
  const red = S.ease('eq', 16, 30);
  const tick = (i: number) => S.lin('eq', 8, 50 + i * 12);
  const clashSlide = interpolate(S.f, [S.at('clash', 10), S.at('clash', 34)], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
  const sameA = RED.a.every((v, i) => v === RED.b[i]);
  if (!sameA) throw new Error('S0301: components should agree');
  const bad = E_bad.lines[0];
  if (bad.k !== 'tyerr') throw new Error('S0301: expected a type clash');
  const eqW = [230, 230];
  const Y1 = 650, Y2 = 735;
  return (
    <>
      <H>Tuples</H>
      <Exchange x={110} y={250} e={E_blub} at="bar" s={32} />
      <In at="bar" d={30} x={0} y={0} from="fade">
        <SegBar x={110} y={370} segs={blubVals.map((t, i) => ({t, ty: blubTypes[i]}))} s={34} widths={W} />
      </In>
      {blubTypes.map((t, i) => {
        if (S.f < typeAt(i)) return null;
        const left = 110 + W.slice(0, i).reduce((a, b) => a + b + 6, 0);
        return (
          <div key={i} style={{position: 'absolute', left, top: 450, width: W[i], textAlign: 'center', opacity: S.lin(typeAt(i), 8), fontFamily: MONO, fontSize: 30, fontWeight: 700, whiteSpace: 'pre'}}>
            <span style={{color: tyColor(t)}}>{t}</span>{i < blubTypes.length - 1 ? <span style={{position: 'absolute', right: -14, color: C.dim}}>*</span> : null}
          </div>
        );
      })}
      <Exchange x={110} y={520} e={E_yes} at={wordAt('S0301', 'component')} s={28} />
      {/* equality, component by component */}
      {S.on('eq') ? (
        <>
          <SegBar x={110} y={Y1} segs={[{t: red > 0.5 ? RED.a[0] : '14 mod 3', ty: 'int'}, {t: red > 0.5 ? RED.a[1] : 'not false', ty: 'bool'}]} s={32} widths={eqW} o={S.lin('eq', 8)} />
          <SegBar x={110} y={Y2} segs={[{t: red > 0.5 ? RED.b[0] : '1+1', ty: 'int'}, {t: red > 0.5 ? RED.b[1] : 'true', ty: 'bool'}]} s={32} widths={eqW} o={S.lin('eq', 8, 4)} />
          {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: 110 + i * 236 + 100, top: Y1 + 58, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.green, opacity: tick(i)}}>✓</div>)}
          <Exchange x={760} y={Y1 + 10} e={E_eq} at="eq" d={6} reply="eq" rd={78} s={28} />
        </>
      ) : null}
      {/* different types: the bars refuse to line up */}
      {S.on('clash') ? (
        <>
          <SegBar x={110} y={850} segs={[{t: 'true', ty: 'bool'}, {t: '7', ty: 'int'}]} s={32} widths={eqW} o={S.lin('clash', 8)} />
          <SegBar x={110} y={lerp(990, 950, clashSlide)} segs={[{t: '"abc"', ty: 'string'}, {t: '()', ty: 'unit'}]} s={32} widths={eqW} o={S.lin('clash', 8)} />
          {clashSlide >= 1 ? <div style={{position: 'absolute', left: 100, top: 929, width: 490, height: 0, borderTop: `4px dashed ${ERRC}`, opacity: S.lin(S.at('clash', 34), 6)}} /> : null}
          <Exchange x={760} y={830} e={E_bad} at="clash" d={6} reply="clash" rd={40} s={28} />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0302 True or false? (pause 1)
const Q1 = '("abc", (5*4) div 2) = ("a"^"bc", 11)';
const E_q1 = ex(new Session(), Q1 + ';');
const STEPS = {abc: evalV('"a"^"bc";'), m: evalV('5*4;'), d: evalV(`${evalV('5*4;')} div 2;`)};
export const S0302: React.FC = () => {
  const S = useS();
  const A = S.at('answer');
  const st = (d: number) => S.f >= A + d;
  const ans = val0(E_q1);
  const box = (x: number, y: number, t: string, c: string = C.text, o = 1) => (
    <div style={{position: 'absolute', left: x, top: y, width: 380, height: 84, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${rgba(C.line, 1)}`, background: rgba(C.panel2, 0.9), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 700, color: c, opacity: o}}>{t}</div>
  );
  const X1 = 360, X2 = 900, Y1 = 560, Y2 = 700;
  return (
    <>
      <H>True or false?</H>
      <In at="question" x={0} y={0} from="fade">
        <Question x={160} y={260} w={1300}>
          <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>{Q1}</div>
        </Question>
      </In>
      <Ring x={1660} y={340} />
      {S.on('answer') ? (
        <div style={{opacity: S.lin('answer', 8)}}>
          <Cap x={X1 - 230} y={Y1 + 22} s={26}>left</Cap>
          <Cap x={X1 - 230} y={Y2 + 22} s={26}>right</Cap>
          {box(X1, Y1, '"abc"')}
          {box(X1, Y2, st(16) ? STEPS.abc : '"a"^"bc"', st(16) ? C.text : C.text)}
          {box(X2, Y1, st(70) ? STEPS.d : st(46) ? `${STEPS.m} div 2` : '(5*4) div 2', st(70) ? C.text : C.text)}
          {box(X2, Y2, '11')}
          {st(26) ? <div style={{position: 'absolute', left: X1 + 160, top: Y1 + 86, fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.green, opacity: S.lin(A + 26, 6)}}>=</div> : null}
          {st(80) ? <div style={{position: 'absolute', left: X2 + 160, top: Y1 + 86, fontFamily: FONT, fontSize: 44, fontWeight: 800, color: ERRC, opacity: S.lin(A + 80, 6)}}>≠</div> : null}
          <Exchange x={X1} y={850} e={E_q1} at={A + 92} typed replyOnly reply={A + 92} s={44} />
          {ans.value !== 'false' ? <div>wrong answer</div> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0303 Lists, built from nil and ::
const s0303 = new Session();
const L_EX = [ex(s0303, 'nil;'), ex(s0303, '3 :: 4 :: nil;'), ex(s0303, '(3 :: nil) :: (4 :: 5 :: nil) :: nil;'), ex(s0303, '["This", "is", "it"];')];
const T34 = treeOf(valueOf('3 :: 4 :: nil'));
const T345 = treeOf(valueOf('[[3],[4,5]]'));
const BUILD = ['r', 'r.0', 'r.1', 'r.1.0', 'r.1.1']; // cons by cons
export const S0303: React.FC = () => {
  const S = useS();
  const L = layoutTree(T34, 1000, 300, 190, 130);
  const fold = S.ease('brackets', 26, 10);
  const bra = S.ease('recursion', 18);
  const outO = 1 - fold;
  // the bracket abbreviation the spine folds into
  const bx = 1060, by = 640;
  return (
    <>
      <H>Lists, built from nil and ::</H>
      <Exchange x={110} y={260} e={L_EX[0]} at="spine" s={30} />
      <Exchange x={110} y={370} e={L_EX[1]} at="spine" d={110} s={30} />
      <Exchange x={110} y={480} e={L_EX[2]} at="brackets" d={30} s={28} />
      <Exchange x={110} y={590} e={L_EX[3]} at="brackets" d={60} s={28} />
      <div style={{position: 'absolute', left: 0, top: 0, opacity: outO, transform: `translateY(${fold * 120}px) scale(${1 - 0.3 * fold})`, transformOrigin: `${bx + 100}px ${by}px`}}>
        <VTree t={T34} x={1000} y={300} lay={L} appear={p => S.at('spine', 30 + BUILD.indexOf(p) * 14)} />
      </div>
      {/* a value followed by a list */}
      {bra > 0 && fold < 1 ? (
        <div style={{opacity: bra * outO}}>
          <div style={{position: 'absolute', left: L['r.1'].x - 120, top: L['r.1'].y - 50, width: L['r.1.1'].x - L['r.1'].x + 230, height: L['r.1.1'].y - L['r.1'].y + 110, border: `3px dashed ${C.teal}`, borderRadius: 26}} />
          <Cap x={L['r.1.1'].x + 70} y={L['r.1'].y - 20} s={28} c={C.teal} wt={800}>a list</Cap>
          <Cap x={L['r.0'].x - 150} y={L['r.0'].y + 34} s={28} c={VALC} wt={800}>a value</Cap>
          <Cap x={L['r'].x + 60} y={L['r'].y - 40} s={26} c={CONC} wt={700}>recursion case</Cap>
          <Cap x={L['r.1.1'].x - 40} y={L['r.1.1'].y + 66} s={26} c={CONC} wt={700}>base case</Cap>
          <Cap x={1000} y={710} w={700} s={32} c={C.text} wt={700}>a value followed by a list</Cap>
        </div>
      ) : null}
      {fold > 0 ? <Mono x={bx} y={by - 30} s={56} c={VALC} o={fold}>[3,4]</Mono> : null}
      {fold > 0 ? <Cap x={bx + 260} y={by - 14} s={26} o={fold}>an abbreviation for 3 :: 4 :: nil</Cap> : null}
      {S.on('brackets', 40) ? (
        <>
          <VTree t={T345} x={1000} y={740} dx={112} dy={56} s={22} at={S.at('brackets', 40)} />
          <Mono x={1600} y={780} s={32} c={VALC} o={S.lin('brackets', 10, 46)}>[[3],[4,5]]</Mono>
          <Cap x={1600} y={830} w={260} s={24} o={S.lin('brackets', 10, 52)}>a spine whose elements are spines</Cap>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0304 The type of nil
const s0304 = new Session();
const NILT = val0(ex(s0304, 'nil;')).type;
const USES = [
  {src: '3 :: []', x: 330, y: 300},
  {src: 'true :: []', x: 1590, y: 300},
  {src: '[3] :: []', x: 960, y: 760},
].map(u => ({...u, type: val0(ex(new Session(), u.src + ';')).type}));
const BADUSE = ex(new Session(), '[] + 1;');
const EQ_EX = [ex(s0304, '[1,2,3] = 1::2::3::nil;'), ex(s0304, '[[1],[2,4]] = [[2 div 2],[1+1, 9 div 3]];')];
const NINE3 = evalV('9 div 3;');
export const S0304: React.FC = () => {
  const S = useS();
  const TK = {x: 960, y: 470};
  const thread = (i: number) => S.ease('threads', 22, i * 14);
  const dimAll = 1 - 0.75 * S.lin('eq', 12);
  if (BADUSE.lines[0].k !== 'tyerr') throw new Error('S0304: [] + 1 should be rejected');
  const bad = S.ease('notlist', 18);
  return (
    <>
      <H>The type of nil</H>
      <div style={{opacity: dimAll}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {USES.map((u, i) => {
            const p = thread(i);
            if (p <= 0) return null;
            return <line key={i} x1={u.x} y1={u.y < TK.y ? u.y + 100 : u.y - 14} x2={lerp(u.x, TK.x, p)} y2={lerp(u.y < TK.y ? u.y + 100 : u.y - 14, TK.y + 40, p)} stroke={CONC} strokeWidth={4} />;
          })}
          {bad > 0 ? <line x1={470} y1={630} x2={lerp(470, lerp(470, TK.x, 0.6), bad)} y2={lerp(630, lerp(630, TK.y + 40, 0.6), bad)} stroke={ERRC} strokeWidth={4} /> : null}
          {bad >= 1 ? <circle cx={lerp(470, TK.x, 0.6)} cy={lerp(630, TK.y + 40, 0.6)} r={9} fill={ERRC} /> : null}
        </svg>
        <In at="token" x={TK.x - 90} y={TK.y} w={180} from="pop">
          <div style={{textAlign: 'center'}}>
            <div style={{display: 'inline-block', padding: '6px 26px', borderRadius: 14, border: `4px solid ${CONC}`, background: rgba(CONC, 0.2), fontFamily: MONO, fontSize: 52, fontWeight: 700, color: CONC}}>[]</div>
            <div style={{marginTop: 10}}><TypeChip t={NILT} s={34} /></div>
          </div>
        </In>
        {USES.map((u, i) => (
          <In key={i} at="threads" d={i * 14} x={u.x - 180} y={u.y} w={360} from="fade">
            <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>{u.src}</div>
            <div style={{textAlign: 'center', marginTop: 8, opacity: thread(i) >= 1 ? 1 : 0}}><TypeChip t={u.type} s={30} /></div>
          </In>
        ))}
        <In at="notlist" x={150} y={610} w={360} from="fade">
          <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>[] + 1</div>
          <div style={{textAlign: 'center', marginTop: 8, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: ERRC, opacity: bad >= 1 ? 1 : 0}}>not a list use: rejected</div>
        </In>
        {/* instances */}
        <In at="instances" x={1330} y={560} from="left">
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, marginBottom: 10}}>polytype and instances</div>
          <TypeChip t="'a list" s={34} />
          <div style={{marginTop: 14, marginLeft: 30, display: 'flex', gap: 14}}>
            <TypeChip t="int list" s={30} />
            <TypeChip t="(int * 'b) list" s={30} />
          </div>
        </In>
        <In at="instances" d={40} x={1360} y={740} from="fade">
          <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: TYC}}>int</span>
          <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginLeft: 14}}>a monotype: no type variables</span>
        </In>
      </div>
      {S.on('eq') ? (
        <>
          <Exchange x={150} y={820} e={EQ_EX[0]} at="eq" typed s={30} />
          <Exchange x={150} y={920} e={EQ_EX[1]} at="eq" d={10} typed s={30} />
          {/* 9 div 3 and the 4 it is compared with */}
          {S.on('eq', 30) ? <>
            {[[EQ_EX[1].phrase.indexOf('9 div 3'), 7], [EQ_EX[1].phrase.indexOf('4'), 1]].map(([i, n], k) => (
              <div key={k} style={{position: 'absolute', left: 150 + (2 + i) * 18 - 8, top: 916, width: n * 18 + 16, height: 50, borderRadius: 25, border: `3px solid ${ERRC}`, opacity: S.lin('eq', 8, 30)}} />
            ))}
            <Cap x={1000} y={926} s={28} c={ERRC} wt={700} o={S.lin('eq', 8, 36)}>9 div 3 is {NINE3}, not 4</Cap>
          </> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0305 Records, and the constructor principle
const s0305 = new Session();
const R_EX = ex(s0305, '{name="Foo", used=true};');
const R_EQ = ex(s0305, '{name="Foo", used=true} = {used=not false, name="Foo"};');
const T_EQ = ex(s0305, '(3,4) = {1=3, 2=4};');
const NOTF = evalV('not false;');
export const S0305: React.FC = () => {
  const S = useS();
  const sort = S.ease('cards', 22, 70);
  const cmp = S.lin('cards', 10, 110);
  const row = (x: number, y: number, lab: string, v: string, hl = 0) => (
    <div style={{position: 'absolute', left: x, top: y, width: 380, height: 60, boxSizing: 'border-box', borderRadius: 10, background: rgba(C.panel2, 0.95), border: `2px solid ${hl ? C.green : C.line}`, display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: MONO, fontSize: 30, whiteSpace: 'pre'}}>
      <span style={{color: CONC, fontWeight: 700}}>{lab}</span><span style={{color: C.dim}}> = </span><span style={{color: VALC, fontWeight: 700}}>{v}</span>
    </div>
  );
  const AX = 110, BX = 560, RY = 400;
  // card B's rows start as used, name and sort themselves into name, used
  const yName = lerp(RY + 70, RY, sort), yUsed = lerp(RY, RY + 70, sort);
  const labels = S.lin('labels', 12, 10);
  if (val0(R_EQ).value !== 'true' || val0(T_EQ).value !== 'true') throw new Error('S0305: equalities should hold');
  return (
    <>
      <H>Records</H>
      <Exchange x={110} y={250} e={R_EX} at="cards" s={30} />
      <In at="cards" d={20} x={0} y={0} from="fade">
        {row(AX, RY, 'name', '"Foo"', cmp)}
        {row(AX, RY + 70, 'used', 'true', cmp)}
        {row(BX, yName, 'name', '"Foo"', cmp)}
        {row(BX, yUsed, 'used', cmp > 0.5 ? NOTF : 'not false', cmp)}
      </In>
      <Exchange x={110} y={570} e={R_EQ} at="cards" d={120} typed reply="cards" rd={130} s={26} />
      {/* tuples are records */}
      {S.on('labels') ? (
        <div style={{opacity: S.lin('labels', 10)}}>
          <SegBar x={1250} y={420} segs={[{t: '3', ty: 'int'}, {t: '4', ty: 'int'}]} s={36} widths={[150, 150]} labels={labels} />
          <Mono x={1250} y={520} s={40} c={VALC}>{labels < 1 ? '(3,4)' : '{1=3, 2=4}'}</Mono>
          <Exchange x={1250} y={600} e={T_EQ} at="labels" d={30} typed s={26} />
        </div>
      ) : null}
      {/* the principle */}
      {S.on('principle') ? (
        <div style={{position: 'absolute', left: 110, top: 760, width: 1700, display: 'flex', gap: 30, opacity: S.lin('principle', 12)}}>
          <div style={{flex: '0 0 560px', padding: '18px 26px', borderRadius: 18, border: `3px solid ${rgba(VALC, 0.7)}`, background: rgba(VALC, 0.06)}}>
            <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: VALC}}>atomic types</div>
            <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, marginTop: 6}}>have constants</div>
          </div>
          <div style={{flex: 1, padding: '18px 26px', borderRadius: 18, border: `3px solid ${rgba(CONC, 0.7)}`, background: rgba(CONC, 0.06)}}>
            <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: CONC}}>compound values</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 6}}>
              <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text}}>are built by constructors</span>
              {['( , )', 'nil', '::', '[ ]', '{ }'].map((t, i) => (
                <span key={t} style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: CONC, padding: '2px 14px', borderRadius: 10, border: `2px solid ${CONC}`, opacity: S.lin('principle', 8, 20 + i * 8)}}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};
