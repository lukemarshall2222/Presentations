// Chapter 2: Functors (S0201–S0204). The functor machine is introduced in S0201 and recurs.
import React from 'react';
import {C, FONT, MONO, In, H, Ring, rgba, useS} from '../kit';
import {Session, Exchange, Reply, exReplyAt, Mono, Cap, Illus, Question, paintML, lerp, ERRC, TYC, VALC} from '../motifs';
import {Frame, FRow, Machine, machineSlots, RowView, rowY, frameH, ROWH, Listing, Zoom, FUNC, SIGC} from '../mod5';
import {PROGRAMS} from '../programs';
import {runAll, rowsOf, ex, val0, same, Pill} from './common';

/** Writes a type in terms of t again (as the signature does): `(string * int) * (string * int) -> bool` with t = string * int is `t * t -> bool`. */
const inT = (ty: string, def: string) => {
  let out = ty.split(`(${def})`).join('t');
  if (!/[*>]/.test(def)) out = out.replace(new RegExp(`\\b${def}\\b`, 'g'), 't');
  else out = out.split(def).join('t');
  return out;
};
/** Frame rows with value types written in terms of the structure's own t. */
const tRows = (rows: FRow[]) => { const def = rows.find(r => r.kind === 'type' && r.name === 't')?.def; return def ? rows.map(r => r.kind === 'val' ? {...r, type: inT(r.type!, def)} : r) : rows; };

const sF = runAll(new Session(), PROGRAMS.functors);
const FUNCTOR_F = PROGRAMS.functors.split(';;').slice(0, 2).map(x => x.trim()).join('\n');
const R_S = tRows(rowsOf(sF, 'S')), R_SS = tRows(rowsOf(sF, 'SS'));
same(sF.typeText('SS.t'), 'int * int', 'SS.t');
const cmp = (a: string) => val0(ex(sF, a)).value === 'true';

// ---------------------------------------------------------------- S0201 Functions on structures
const E21t = ex(sF, 'SS.eq((1,2),(1,2));'), E21f = ex(sF, 'SS.eq((1,2),(1,3));');
const C21t = [cmp('S.eq(1,1);'), cmp('S.eq(2,2);')], C21f = [cmp('S.eq(1,1);'), cmp('S.eq(2,3);')];
same(String(C21t.every(Boolean)), val0(E21t).value, 'SS.eq true from its components');
same(String(C21f.every(Boolean)), val0(E21f).value, 'SS.eq false from its components');
const M21 = {x: 760, y: 530, w: 340, h: 290};
const Comps: React.FC<{x: number; y: number; pairs: [string, string][]; ok: boolean[]; at: string; s?: number}> = ({x, y, pairs, ok, at, s = 28}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 18}}>
      {pairs.map(([a, b], i) => {
        const p = S.lin(at, 8, 10 + i * 14);
        const c = ok[i] ? C.green : ERRC;
        return (
          <div key={i} style={{opacity: p, fontFamily: MONO, fontSize: s, fontWeight: 700, padding: '6px 16px', borderRadius: 12, border: `2.5px solid ${rgba(c, 0.9)}`, background: rgba(c, 0.12), color: C.text, whiteSpace: 'pre'}}>
            <span style={{color: C.dim}}>P.eq</span>({a},{b}) <span style={{color: c}}>{ok[i] ? '✓' : '✗'}</span>
          </div>
        );
      })}
    </div>
  );
};
export const S0201: React.FC = () => {
  const S = useS();
  const go = S.ease('apply', 30), outP = S.ease('apply', 26, 34);
  const slots = machineSlots(M21, 2);
  return (
    <>
      <H>Functions on structures</H>
      <Listing x={100} y={236} w={1100} code={FUNCTOR_F} s={27} at="machine" />
      <Machine {...M21} name="F" inSig="SIG" inSlots={['t', 'eq']} at="machine" d={10}
        tag={S.on('top') ? <span style={{opacity: S.lin('top', 10)}}><Pill c={C.amber} s={24}>top level only</Pill></span> : undefined} />
      <In at="machine" d={24} x={1240} y={300} w={620} from="fade"><Cap x={0} y={0} w={600} s={24}>any structure matching SIG in, a structure matching SIG out</Cap></In>
      {/* S goes into the intake */}
      <Frame x={lerp(100, M21.x - 120, go)} y={M21.y - 4} w={420} name="S" rows={R_S} at="apply" o={1 - S.lin('apply', 10, 22)} />
      {S.on('apply', 22) ? slots.in.map((p, i) => <div key={i} style={{position: 'absolute', left: p.x - 30, top: p.y - 22, width: 60, height: 44, borderRadius: 10, background: rgba(C.gold, 0.35 * (1 - S.lin('apply', 14, 30))), border: `2px solid ${rgba(C.gold, 1 - S.lin('apply', 14, 30))}`}} />) : null}
      <Frame x={lerp(M21.x + M21.w + 40, 1220, outP)} y={M21.y - 4} w={640} name="SS = F(S)" rows={R_SS} at="apply" d={34} />
      <Exchange x={1220} y={790} e={E21t} at="true" s={28} />
      <Comps x={120} y={880} pairs={[['1', '1'], ['2', '2']]} ok={C21t} at="true" />
      {S.on('false') ? (
        <>
          <Exchange x={1220} y={880} e={E21f} at="false" s={28} />
          <div style={{position: 'absolute', left: 120, top: 880, width: 600, height: 70, background: '#0b1020', opacity: S.lin('false', 6)}} />
          <Comps x={120} y={880} pairs={[['1', '1'], ['2', '3']]} ok={C21f} at="false" />
        </>
      ) : null}
      {S.on('true') ? <Cap x={120} y={836} w={600} s={24} o={S.lin('true', 8)}>component by component, through P.eq</Cap> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0202 Polymorphism for free
const sT = runAll(new Session(), PROGRAMS.functors.split(';;')[0] + ';; structure T = struct type t = string * int val eq : t * t -> bool = op = fun f(x:t) = (x,x) end');
const R_T = tRows(rowsOf(sT, 'T'));        // the structure itself: t, eq and f
const R_TT = tRows(rowsOf(sF, 'TT'));
same(sF.typeText('TT.t'), '(string * int) * (string * int)', 'TT.t');
same(sF.rows('T').map(r => r.name).join(','), 't,eq', 'T matched against SIG keeps t and eq');
const M22 = {x: 800, y: 400, w: 340, h: 290};
export const S0202: React.FC = () => {
  const S = useS();
  const slots = machineSlots(M22, 2);
  const TX = 100, TY = 400, TW = 520;
  const pass = (i: number) => S.ease('pass', 26, i * 10);
  const bump = S.on('pass') ? Math.sin(Math.min(1, S.lin('pass', 30, 6)) * Math.PI) : 0;
  const packOn = S.on('pack');
  const packP = S.ease('pack', 24, 26), packGo = S.ease('pack', 26, 70);
  const oldO = 1 - S.lin('pack', 10);
  return (
    <>
      <H>Polymorphism for free</H>
      <In at="slot" d={8} x={M22.x - 130} y={M22.y - 70} w={300} from="fade"><Cap x={0} y={0} w={300} s={22} c={SIGC}>the intake: a SIG-shaped slot</Cap></In>
      {/* T: the rows t and eq pass through the slot; f doesn't fit and stays */}
      {S.on('slot') && oldO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: oldO}}>
          <Frame x={TX} y={TY} w={TW} name="T" rows={R_T} at="slot" d={14} rowStyle={id => id === 'f' ? {transform: `translateX(${bump * 60}px)`, filter: bump > 0.2 ? `drop-shadow(0 0 10px ${rgba(ERRC, bump)})` : undefined} : {opacity: 0}} />
          {R_T.slice(0, 2).map((r, i) => {
            const p = pass(i);
            const x0 = TX + 18, y0 = rowY(TY, i);
            const tx = slots.in[i].x - 40, ty = slots.in[i].y - ROWH / 2;
            const sc = 1 - 0.85 * Math.max(0, (p - 0.6) / 0.4);
            return (
              <div key={r.id} style={{position: 'absolute', left: lerp(x0, tx, p), top: lerp(y0, ty, p), opacity: p >= 1 ? 0 : 1, transform: `scale(${sc})`, transformOrigin: '100% 50%'}}>
                <RowView r={r} w={TW - 36} />
              </div>
            );
          })}
          {S.on('pass', 40) ? <Cap x={TX} y={TY + frameH(3) + 14} w={TW} s={24} c={C.amber} o={S.lin('pass', 10, 40)}>f doesn't fit the slot: left behind</Cap> : null}
          <Frame x={lerp(M22.x + M22.w + 40, 1200, S.ease('out', 24))} y={TY} w={660} name="TT = F(T)" rows={R_TT} at="out" />
        </div>
      ) : null}
      {/* only one argument: two structures packed into one, as substructures (illustration) */}
      {packOn ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('pack', 10) * (1 - S.lin('reach', 10))}}>
          <Frame x={lerp(TX, M22.x - 300, packGo)} y={TY + 10} w={300} name="P" rows={[{id: 'A', kind: 'str', name: 'A'}, {id: 'B', kind: 'str', name: 'B'}]} at="pack" d={20} o={packP * (1 - S.lin('pack', 10, 92))} />
          {['A', 'B'].map((n, i) => (
            <div key={n} style={{position: 'absolute', left: lerp(TX + 20 + i * 170, TX + 18, packP), top: lerp(TY + 280, rowY(TY + 10, i), packP), opacity: 1 - packP}}>
              <Frame x={0} y={0} w={150} name={n} rows={[]} />
            </div>
          ))}
          <Illus x={TX} y={TY + 380} />
        </div>
      ) : null}
      {/* the functor closure restriction: the body reaches only its parameter, its own names, earlier functors and signatures, the built-ins */}
      {S.on('reach') ? (() => {
        const cx = M22.x + M22.w / 2, cy = M22.y + M22.h / 2;
        const ok: [string, number, number][] = [['its parameter P', 300, 760], ['its own local names', 760, 800], ['earlier functors and signatures', 230, 300], ['the built-ins: int, +, …', 1300, 300]];
        const cutP = S.lin('cut', 14);
        return (
          <>
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              {ok.map(([, x, y], i) => { const p = S.ease('reach', 16, i * 8); return <line key={i} x1={cx} y1={cy} x2={lerp(cx, x + 150, p)} y2={lerp(cy, y + 20, p)} stroke={C.green} strokeWidth={5} strokeLinecap="round" opacity={0.8} />; })}
              {S.on('cut') ? <><line x1={cx} y1={cy} x2={lerp(cx, 1330, cutP * 0.62)} y2={lerp(cy, 820, cutP * 0.62)} stroke={ERRC} strokeWidth={5} strokeLinecap="round" />
                <line x1={lerp(cx, 1330, 0.62) - 16} y1={lerp(cy, 820, 0.62) - 22} x2={lerp(cx, 1330, 0.62) + 22} y2={lerp(cy, 820, 0.62) + 8} stroke={ERRC} strokeWidth={6} opacity={cutP >= 1 ? 1 : 0} /></> : null}
            </svg>
            {ok.map(([t, x, y], i) => <div key={t} style={{position: 'absolute', left: x, top: y, opacity: S.lin('reach', 10, 10 + i * 8)}}><Pill c={C.green} s={24}>{t}</Pill></div>)}
            {S.on('cut') ? <div style={{position: 'absolute', left: 1330, top: 800, opacity: S.lin('cut', 10, 8)}}><Pill c={ERRC} s={24}>a value from outside</Pill><Cap x={0} y={56} w={420} s={22} c={ERRC}>not allowed: the functor closure restriction</Cap></div> : null}
          </>
        );
      })() : null}
      <Machine {...M22} name="F" inSig="SIG" inSlots={['t', 'eq']} at="slot" />
    </>
  );
};

// ---------------------------------------------------------------- S0203 Bodies that aren't struct (pause beat 2)
const EG_t = ex(sF, 'GS.eq(((1,2),(3,4)), ((1,2),(3,4)));'), EG_f = ex(sF, 'GS.eq(((1,2),(3,4)), ((1,2),(3,5)));');
const LEAVES = [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']], LEAVES_F = [['1', '1'], ['2', '2'], ['3', '3'], ['4', '5']];
const OK_t = LEAVES.map(([a, b]) => cmp(`S.eq(${a},${b});`)), OK_f = LEAVES_F.map(([a, b]) => cmp(`S.eq(${a},${b});`));
same(String(OK_t.every(Boolean)), val0(EG_t).value, 'G(S) true from leaves');
same(String(OK_f.every(Boolean)), val0(EG_f).value, 'G(S) false from leaves');
const R_S2 = rowsOf(sF, 'S2'), R_IS = rowsOf(sF, 'IS');
same(R_S2.map(r => r.name).join(','), 't,eq,f', 'S has t, eq, f');
same(R_IS.map(r => r.name).join(','), 't,eq', 'I(S) has t and eq');
const L23 = `functor G(P : SIG) : SIG = F(F(P))
functor I(P : SIG) : SIG = P`;
const L23q = 'structure S = struct type t = int val eq = op = fun f(x) = x end';
export const S0203: React.FC = () => {
  const S = useS();
  const qOn = S.on('question');
  const fadeQ = 1 - S.lin('question', 10);
  const G1 = {x: 470, y: 470, w: 220, h: 200}, G2 = {x: 870, y: 470, w: 220, h: 200};
  const MI = {x: 1500, y: 470, w: 220, h: 200};
  const nr = S.ease('norec', 20);
  const ans = S.on('answer');
  const go = S.ease('answer', 30, 10);
  const AM = {x: 880, y: 640, w: 220, h: 200};
  const slots = machineSlots(AM, 2);
  return (
    <>
      <H>Bodies that aren't struct</H>
      {!qOn || fadeQ > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: fadeQ}}>
          <Listing x={100} y={240} w={900} code={L23} s={28} at="G" hl={[{at: 'G', a: 1, b: 1, c: FUNC, out: 'I'}, {at: 'I', a: 2, b: 2, c: FUNC}]} />
          {S.on('G') ? <div style={{position: 'absolute', left: 360, top: 410, width: 840, height: 330, borderRadius: 26, border: `3px dashed ${rgba(FUNC, 0.6)}`, opacity: S.lin('G', 10)}}>
            <div style={{position: 'absolute', left: 20, top: 8, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: FUNC}}>functor G</div>
          </div> : null}
          <Machine {...G1} name="F" inSig="SIG" inSlots={['t', 'eq']} at="G" d={6} s={34} />
          <Machine {...G2} name="F" inSig="SIG" inSlots={['t', 'eq']} at="G" d={14} s={34} />
          {/* recursion: a pipe from G's outlet back to its own intake, dashed and struck through */}
          {S.on('norec') ? (
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              <path d="M 1196 575 C 1290 575, 1290 375, 780 375 C 300 375, 290 575, 380 575" fill="none" stroke={ERRC} strokeWidth={5} strokeDasharray="14 12" pathLength={1} opacity={0.9} style={{strokeDasharray: `${nr} 1`}} />
              {nr >= 1 ? <g stroke={ERRC} strokeWidth={8} strokeLinecap="round"><line x1={750} y1={345} x2={810} y2={405} /><line x1={810} y1={345} x2={750} y2={405} /></g> : null}
            </svg>
          ) : null}
          {S.on('norec') ? <Cap x={860} y={330} w={500} s={24} c={ERRC} o={S.lin('norec', 10, 16)}>functors can't be recursive</Cap> : null}
          {/* pairs of pairs, compared leaf by leaf */}
          {S.on('cmp') ? (
            <div style={{position: 'absolute', left: 130, top: 790, display: 'flex', gap: 14, alignItems: 'center', opacity: S.lin('cmp', 10)}}>
              {(S.on('red') ? LEAVES_F : LEAVES).map(([a, b], i) => {
                const ok = (S.on('red') ? OK_f : OK_t)[i];
                const c = ok ? C.green : ERRC;
                return <div key={i} style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, padding: '6px 14px', borderRadius: 12, border: `2.5px solid ${c}`, background: rgba(c, 0.12), whiteSpace: 'pre'}}>{a} = {b} <span style={{color: c}}>{ok ? '✓' : '✗'}</span></div>;
              })}
            </div>
          ) : null}
          <Exchange x={130} y={870} e={S.on('red') ? EG_f : EG_t} at="cmp" d={4} s={26} typed={S.on('red')} />
          <Machine {...MI} name="I" inSig="SIG" inSlots={['t', 'eq']} at="I" hollow s={34} />
          <In at="I" d={10} x={MI.x - 60} y={MI.y + MI.h + 40} w={360} from="fade"><Cap x={0} y={0} w={340} s={22} center>only its two openings</Cap></In>
        </div>
      ) : null}
      {qOn ? (
        <Question x={130} y={250} w={1300} o={S.lin('question', 10, 6)} k="Pause and try · what does I(S) contain?">
          <div style={{fontFamily: MONO, fontSize: 28, whiteSpace: 'pre', lineHeight: 1.5}}>{paintML(L23q)}</div>
          <div style={{fontFamily: MONO, fontSize: 28, whiteSpace: 'pre', lineHeight: 1.5}}>{paintML('functor I(P : SIG) : SIG = P')}</div>
        </Question>
      ) : null}
      {ans ? (
        <>
          <Machine {...AM} name="I" inSig="SIG" inSlots={['t', 'eq']} at="answer" hollow s={34} />
          <Frame x={130} y={600} w={500} name="S" rows={R_S2} at="answer" rowStyle={id => id === 'f' ? undefined : {opacity: 0}} />
          <Frame x={AM.x + AM.w + 120} y={620} w={500} name="I(S)" rows={R_IS} at="answer" d={40} rowStyle={() => (go >= 1 ? undefined : {opacity: 0})} />
          {go < 1 ? R_S2.slice(0, 2).map((r, i) => {
            const p = go;
            const x0 = 148, y0 = rowY(600, i);
            const x1 = AM.x + AM.w + 120 + 18, y1 = rowY(620, i);
            const mid = slots.in[i];
            const t = p < 0.5 ? p * 2 : (p - 0.5) * 2;
            const x = p < 0.5 ? lerp(x0, mid.x - 470, t) : lerp(mid.x + 150, x1, t);
            const y = p < 0.5 ? lerp(y0, mid.y - ROWH / 2, t) : lerp(mid.y - ROWH / 2, y1, t);
            return <div key={r.id} style={{position: 'absolute', left: x, top: y, opacity: p > 0.45 && p < 0.55 ? 0 : 1}}><RowView r={r} w={464} /></div>;
          }) : null}
          <Cap x={AM.x + AM.w + 120} y={620 + frameH(2) + 20} w={600} s={30} c={C.amber} wt={800} o={S.lin('answer', 10, 50)}>t and eq only: not the identity</Cap>
        </>
      ) : null}
      <Ring x={1700} y={330} />
    </>
  );
};

// ---------------------------------------------------------------- S0204 Sets as a functor
const sS = runAll(new Session(), PROGRAMS.sets);
runAll(sS, 'val u = IntSet.union(a, b);; val i = IntSet.intersect(a, b)');
const setList = (n: string): number[] => { const v: any = sS.value(n); const xs: number[] = []; let l = v.a; while (l.c === '::') { xs.push(l.a.f[0][1].n); l = l.a.f[1][1]; } return xs; };
const A = setList('a'), B = setList('b'), UN = setList('u'), IN = setList('i');
const M4 = val0(ex(sS, 'IntSet.member(4, a);')).value, M5 = val0(ex(sS, 'IntSet.member(5, a);')).value;
/** The elements member's search looks at before it stops (it stops at an equal element or a larger one). */
const walk = (e: number, l: number[]) => { const out: number[] = []; for (const h of l) { out.push(h); if (h === e || e < h) break; } return out; };
const W4 = walk(4, A), W5 = walk(5, A);
same(String(W4[W4.length - 1] === 4), M4, 'member 4 from the walk');
same(String(W5[W5.length - 1] === 5), M5, 'member 5 from the walk');
const L24 = `signature ORD = sig
  type elem
  val eq : elem * elem -> bool
  val lt : elem * elem -> bool
end
signature SET = sig
  type set
  structure O : ORD
  val emptyset : set
  val singleton : O.elem -> set
  val member : O.elem * set -> bool
  val union : set * set -> set
  val intersect : set * set -> set
end
functor Set(O : ORD) : SET = struct
  datatype set = set of O.elem list   (* kept sorted *)
  …
end`;
const TW = 96, TX0 = 1140;
const Tile: React.FC<{x: number; y: number; v: number; lit?: number; dim?: number; c?: string}> = ({x, y, v, lit = 0, dim = 0, c = C.gold}) => (
  <div style={{position: 'absolute', left: x, top: y, width: TW - 14, height: TW - 14, borderRadius: 16, background: rgba(c, 0.14 + 0.3 * lit), border: `3px solid ${rgba(c, 0.9)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.text, opacity: 1 - 0.7 * dim, boxShadow: lit ? `0 0 ${26 * lit}px ${rgba(c, 0.8 * lit)}` : undefined}}>{v}</div>
);
export const S0204: React.FC = () => {
  const S = useS();
  const u = S.ease('union', 34);
  const inter = S.lin('intersect', 10);
  const yA = 430, yB = 560, yU = 700;
  const memberOn = S.on('member4');
  const step = (k: string, path: number[]) => { const n = Math.min(path.length, 1 + Math.floor(Math.max(0, S.f - S.at(k, 2)) / 6)); return path[n - 1]; };
  const mk = memberOn ? (S.on('member5') ? step('member5', W5) : step('member4', W4)) : null;
  const doneW = (k: string, path: number[]) => S.f >= S.at(k, 2) + 6 * path.length;
  return (
    <>
      <H>Sets as a functor</H>
      <Listing x={90} y={236} w={850} code={L24} s={20} at="lists" lh={1.36} />
      <In at="apply" x={1000} y={250} w={860} from="fade">
        <div style={{fontFamily: MONO, fontSize: 22, whiteSpace: 'pre', lineHeight: 1.45}}>{paintML('structure IntSet = Set(struct type elem = int')}<br />{paintML('  fun eq(a, b) = a = b  fun lt(a, b) = a < b end)')}</div>
      </In>
      {S.on('apply') ? (
        <>
          <Mono x={1000} y={yA + 24} s={26} c={C.dim} o={S.lin('apply', 10, 10) * (1 - S.lin('union', 10))}>a</Mono>
          <Mono x={1000} y={yB + 24} s={26} c={C.dim} o={S.lin('apply', 10, 10) * (1 - S.lin('union', 10))}>b</Mono>
          {/* union: both rows slide into one sorted row; the two 3s stack into one */}
          {A.map((v, i) => { const j = UN.indexOf(v); return <Tile key={'a' + v} x={lerp(TX0 + i * TW, TX0 + j * TW, u)} y={lerp(yA, yU, u)} v={v} lit={inter && IN.includes(v) ? inter : 0} dim={inter && !IN.includes(v) ? inter : 0} />; })}
          {B.map((v, i) => { const j = UN.indexOf(v); const st = A.includes(v); return <Tile key={'b' + v} x={lerp(TX0 + i * TW, TX0 + j * TW + (st ? 8 * (1 - u) : 0), u)} y={lerp(yB, yU + (st ? -8 * (1 - u) : 0), u)} v={v} c={C.teal} lit={inter && IN.includes(v) ? inter : 0} dim={inter && !IN.includes(v) ? inter : 0} />; })}
        </>
      ) : null}
      {S.on('union') ? <Cap x={1000} y={yU + 96} w={880} s={30} c={C.text} wt={700} o={S.lin('union', 10, 34)}>union → <span style={{fontFamily: MONO, color: C.gold}}>{`{${UN.join(',')}}`}</span>{S.on('intersect') ? <>   intersect → <span style={{fontFamily: MONO, color: C.gold}}>{`{${IN.join(',')}}`}</span></> : null}</Cap> : null}
      {memberOn ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('member4', 10)}}>
          <Mono x={1000} y={924} s={26} c={C.dim}>a</Mono>
          {A.map((v, i) => <Tile key={'m' + v} x={TX0 + i * TW} y={900} v={v} lit={mk === v ? 1 : 0} />)}
          {mk !== null ? <div style={{position: 'absolute', left: TX0 + A.indexOf(mk) * TW + 22, top: 862, fontFamily: MONO, fontSize: 30, color: C.amber}}>▼</div> : null}
          {!S.on('member5') && doneW('member4', W4) ? <Mono x={TX0 + 3 * TW + 10} y={916} s={30} c={ERRC}>member(4, a) = {M4}</Mono> : null}
          {S.on('member5') && doneW('member5', W5) ? <Mono x={TX0 + 3 * TW + 10} y={916} s={30} c={C.green}>member(5, a) = {M5}</Mono> : null}
        </div>
      ) : null}
    </>
  );
};
