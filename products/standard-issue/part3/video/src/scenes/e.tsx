// Chapters 7 and 8: streams (S0701–S0702); close (S0801).
import React from 'react';
import {exposure} from '@remotion/effects/exposure';
import {C, FONT, MONO, In, H, rgba, useS} from '../kit';
import {Session, ex, Exchange, exReplyAt, TypeChip, Fx, Illus, Mono, Cap, paintML, clamp01, lerp, ERRC, TYC, VALC, CONC, KWC, val0, Ex} from '../motifs';
import {Coil, IPanel, Enclosure, Flare, Locker, runAll, must, printed, SS} from '../p3motifs';

const valueAt = (S: SS, e: Ex, at: string | number, line = 0, d = 0) => exReplyAt(S, {e, at, d}) + 14 + line * 10;
const STREAM = "abstype 'a stream = stream of unit -> ('a * 'a stream)\nwith fun next(stream f) = f()\n     val mkstream = stream\nend;";
const MEMO = "abstype 'a stream = stream of (unit -> ('a * 'a stream)) ref\nwith fun next(stream f) =\n       let val res = (!f)()\n       in (f := (fn () => res); res) end\n     fun mkstream f = stream(ref f)\nend;";

// ---------------------------------------------------------------- S0701 A list that isn't built yet
const s0701 = new Session();
const T1 = {
  abs: ex(s0701, STREAM),
  nat: ex(s0701, 'fun natural n = mkstream(fn () => (n, natural(n+1)));'),
  s: ex(s0701, 'val s = natural 0;'),
  first: ex(s0701, 'val (first, rest) = next s;'),
  second: ex(s0701, 'val (second, _) = next rest;'),
};
const pr = runAll(STREAM,
  'fun nextprime(n, l) = let fun check(n, []) = n | check(n, h::t) = if n mod h = 0 then check(n+1, l) else check(n, t) in check(n, l) end;',
  "fun primstream(n, l) = mkstream(fn () => let val n' = nextprime(n, l) in (n', primstream(n'+1, n'::l)) end);",
  'val primes = primstream(2, []);',
  'fun take(s, 0) = [] | take(s, n) = let val (h, t) = next s in h :: take(t, n-1) end;');
const PRIMES = (JSON.parse(printed(pr, 'take(primes, 10)')) as number[]).map(String);
if (PRIMES.join() !== '2,3,5,7,11,13,17,19,23,29') throw new Error('primes ' + PRIMES);
export const S0701: React.FC = () => {
  const S = useS();
  const s = 26;
  const nx = valueAt(S, T1.first, 'next'), ag = valueAt(S, T1.second, 'again');
  const P = S.at('primes');
  return (
    <>
      <H>Streams: a list that isn&apos;t built yet</H>
      <Exchange x={110} y={250} e={T1.abs} at="abs" s={s} />
      <Exchange x={110} y={530} e={T1.nat} at="natural" s={s} />
      <Exchange x={110} y={620} e={T1.s} at="natural" d={50} s={s} />
      <Exchange x={110} y={710} e={T1.first} at="next" s={s} />
      <Exchange x={110} y={830} e={T1.second} at="again" s={s} />
      <div style={{opacity: S.lin('abs', 14, 20)}}>
        <Illus x={1660} y={270} />
        <Coil x={1160} y={440} r={90} label="int stream" spin={-(S.f / 40)} cw={120}
          cells={[{t: val0(T1.first, 0).value, at: nx}, {t: val0(T1.second, 0).value, at: ag}]} />
      </div>
      {S.on(P) ? (
        <div style={{opacity: S.lin(P, 12)}}>
          <Coil x={1060} y={800} r={62} label="primes" spin={-(S.f / 40)} cw={70} s={22}
            cells={PRIMES.map((t, i) => ({t, at: S.at(P, 50 + i * 14)}))} />
          <div style={{position: 'absolute', left: 1856, top: 780, fontFamily: MONO, fontSize: 32, color: C.dim, opacity: S.lin(P, 10, 50 + 10 * 14)}}>…</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0702 Compute once, with a reference
// the work each version does: a counter in the stream's function, read after two calls of next on the same stream
const work = (decl: string) => {
  const w = runAll(decl, 'val calls = ref 0;', 'fun natural n = mkstream(fn () => (calls := !calls + 1; (n, natural(n+1))));', 'val s = natural 0;');
  const one = printed(w, '(next s; !calls)');
  const two = printed(w, '(next s; !calls)');
  return [one, two];
};
const PLAIN = work(STREAM), MEMOW = work(MEMO);
if (PLAIN.join() !== '1,2' || MEMOW.join() !== '1,1') throw new Error('work: ' + PLAIN + ' / ' + MEMOW);
const sm = new Session();
const M1 = ex(sm, MEMO);
const MEMOFIRST = printed(runAll(MEMO, 'fun natural n = mkstream(fn () => (n, natural(n+1)));', 'val s = natural 0;'), '#1 (next s)');
export const S0702: React.FC = () => {
  const S = useS();
  const T = S.at('twice'), F = S.at('fixed'), Hd = S.at('hidden');
  // before: two calls of next on the same cell, and the work runs twice
  const call = (f0: number) => S.f >= f0 && S.f < f0 + 26 ? Math.sin(((S.f - f0) / 26) * Math.PI) : 0;
  const c1 = T + 30, c2 = T + 80;
  const plainN = S.f >= c2 ? PLAIN[1] : S.f >= c1 ? PLAIN[0] : '0';
  const topO = 1 - S.lin('ref', 12);
  // after: the first next flashes under exposure as its value is fixed; the second does no work
  const m1 = F + 6, m2 = F + 60;
  const flash = S.f >= m1 && S.f < m1 + 24 ? Math.sin(((S.f - m1) / 24) * Math.PI) : 0;
  const memoN = S.f >= m1 ? MEMOW[S.f >= m2 ? 1 : 0] : '0';
  const hiddenO = S.lin(Hd, 12);
  return (
    <>
      <H>Compute once, with a reference</H>
      {topO > 0 ? (
        <div style={{opacity: topO}}>
          <Cap x={110} y={300} w={800} s={30} c={C.text} wt={700}>each <span style={{fontFamily: MONO}}>next</span> on the same cell computes it again</Cap>
          <Coil x={420} y={600} r={90} cells={[{t: MEMOFIRST, at: T + 10, flash: Math.max(call(c1), call(c2))}]} cw={120} spin={-(S.f / 40)} />
          {[c1, c2].map((f0, i) => S.f >= f0 ? <div key={i} style={{position: 'absolute', left: 560 + 20, top: 470 - i * 0, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.amber, opacity: clamp01((S.f - f0) / 6) * (i === 0 && S.f >= c2 ? 0 : 1)}}>next s → computing…</div> : null)}
          <div style={{position: 'absolute', left: 900, top: 560, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim}}>times computed: <span style={{fontFamily: MONO, fontSize: 52, color: C.amber}}>{plainN}</span></div>
        </div>
      ) : null}
      {S.on('ref') ? (
        <>
          <Exchange x={110} y={250} e={M1} at="ref" s={24} rate={4} />
          <div style={{opacity: S.lin(F, 12) * (1 - 0.6 * hiddenO)}}>
            <Coil x={1060} y={720} r={80} cells={[]} cw={120} spin={-(S.f / 40)} />
            <Fx x={1170} y={655} w={130} h={130} effects={flash > 0 ? [exposure({stops: 3.2 * flash})] : []}>
              <div style={{position: 'absolute', left: 10, top: 10, width: 106, height: 106, borderRadius: 12, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${rgba(C.teal, 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: VALC}}>{S.f >= m1 + 8 ? MEMOFIRST : ''}</div>
            </Fx>
            {S.f >= m1 ? <Mono x={1330} y={670} s={26} c={C.amber} o={clamp01((S.f - m1) / 6)}>next s: computed, then fixed</Mono> : null}
            {S.f >= m2 ? <Mono x={1330} y={720} s={26} c={C.green} o={clamp01((S.f - m2) / 6)}>next s: the same pair, no work</Mono> : null}
            <div style={{position: 'absolute', left: 1330, top: 790, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim}}>times computed: <span style={{fontFamily: MONO, fontSize: 52, color: C.green}}>{memoN}</span></div>
          </div>
          {/* the reference sits inside the interface panel, out of every client's sight */}
          {S.on(Hd) ? (
            <IPanel x={1080} y={300} w={780} title="abstype 'a stream" o={hiddenO} s={24}
              rows={M1.lines.filter(l => l.k === 'val').map(l => ({t: `val ${(l as any).name} : ${(l as any).type}`}))}>
              <div style={{margin: '0 22px 18px', padding: '10px 16px', borderRadius: 12, border: `2px dashed ${rgba(C.amber, 0.7)}`, background: rgba('#000000', 0.3), fontFamily: MONO, fontSize: 22, color: C.amber, whiteSpace: 'pre'}}>inside: (unit -&gt; &apos;a * &apos;a stream) ref<span style={{fontFamily: FONT, color: C.dim, fontSize: 20}}>   hidden from every client</span></div>
            </IPanel>
          ) : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0801 New types, typed failure, typed state
const fin = runAll('datatype color = Red | Blue | Yellow;', 'exception Head;');
const CHIPS = [val0(ex(fin, 'Red;')).type, val0(ex(fin, 'Red;')).type, val0(ex(fin, 'Head;')).type, val0(ex(fin, 'ref 0;')).type];
export const S0801: React.FC = () => {
  const S = useS();
  const K = S.at('chips');
  const line = S.ease(K, 24);
  const X = [150, 590, 1030, 1430];
  const chipY = lerp(690, 850, line);
  const UNDER = [300, 760, 1190, 1595];
  return (
    <>
      <H>New types, typed failure, typed state</H>
      <Enclosure x={X[0]} y={340} w={300} h={300} name="color" at="row" gates={['Red', 'Blue', 'Yellow'].map(label => ({label}))} s={26} />
      <In at="row" d={10} x={X[1]} y={330} w={340}>
        <div style={{position: 'relative', height: 320}}>
          <IPanel x={0} y={0} w={340} title="abstype color" s={20} rows={[{t: 'val white : color'}, {t: 'val red : color'}, {t: 'val mix : …'}]} />
        </div>
      </In>
      {S.on('row', 20) ? <Flare x={X[2] + 160} y={470} label="Head" o={S.lin('row', 10, 20)} s={34} /> : null}
      {S.on('row', 30) ? <Locker x={X[3] + 70} y={360} n="1" content="0" open={1} key_="x" o={S.lin('row', 10, 30)} /> : null}
      {CHIPS.map((t, i) => S.on('row', 40 + i * 6) ? (
        <div key={i} style={{position: 'absolute', left: lerp(UNDER[i], 610 + i * 230, line), top: chipY, transform: 'translateX(-50%)', opacity: S.lin('row', 10, 40 + i * 6)}}><TypeChip t={t} s={36} /></div>
      ) : null)}
      {S.on(K) ? <Cap x={0} y={930} w={1920} s={40} c={C.text} wt={800} center o={S.lin(K, 12, 14)}>checked before anything runs</Cap> : null}
    </>
  );
};
