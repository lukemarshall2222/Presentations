// Chapters 4 (rest) and 5 (start): map (S0403), compose (S0404), fn (S0405), powerset (S0501).
import React from 'react';
import {tile} from '@remotion/effects/tile';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL, Ring} from '../kit';
import {Session, ex, val0, Exchange, exReplyAt, Tower, PlateD, Fx, Mono, Cap, Question, lerp, VALC, TYC, ERRC, CONC, KWC, paintML, TypeChip} from '../motifs';
import {evalV, VChip, Toks, must} from './common';

const CW = (s: number) => s * 0.6;
const MAP = 'fun map f nil = nil | map f (hd::tl) = f(hd) :: map f tl;';
const TWICE = 'fun twice x = 2*x;';

// ---------------------------------------------------------------- S0403 map
const s0403 = new Session();
s0403.run(TWICE); // twice, as defined earlier
const R_MAP = ex(s0403, MAP);
const R_L5 = ex(s0403, 'val l = [1,2,3,4,5];');
const R_MT = ex(s0403, 'map twice l;');
const R_LF = ex(s0403, 'fun listify x = [x];');
const R_ML = ex(s0403, 'map listify l;');
const ELS = [1, 2, 3, 4, 5];
const TW_OUT = ELS.map(n => evalV(`twice ${n};`, TWICE));
const LF_OUT = ELS.map(n => evalV(`listify ${n};`, 'fun listify x = [x];'));
must(`[${TW_OUT.join(',')}]`, val0(R_MT).value, 'S0403 map twice');
must(`[${LF_OUT.join(',')}]`, val0(R_ML).value, 'S0403 map listify');
/** The card that tile() repeats: left–right symmetric, so tile's mirrored copies look the same; names are laid on top. */
const TileCard: React.FC<{w: number; h: number; c: string}> = ({w, h, c}) => (
  <>
  {/* a barely-there backing, so the tile's bounds are exactly one cell wide */}
  <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h + 20, background: 'rgba(10,15,31,0.04)'}} />
  <div style={{position: 'absolute', left: 8, top: 0, width: w - 16, height: h, boxSizing: 'border-box', borderRadius: 16, border: `4px solid ${c}`, background: `linear-gradient(180deg, ${rgba(c, 0.35)}, ${rgba(c, 0.12)})`}}>
    <div style={{position: 'absolute', left: '50%', bottom: -16, width: 24, height: 24, marginLeft: -12, transform: 'rotate(45deg)', background: c}} />
  </div>
  </>
);
export const S0403: React.FC = () => {
  const S = useS();
  const ty = val0(R_MAP).type; // ('a -> 'b) -> 'a list -> 'b list
  const tieP = S.ease('ties', 24);
  const TX = 260, TY = 400, ts = 50;
  const pos = (sub: string, nth = 0) => { let i = -1; for (let k = 0; k <= nth; k++) i = ty.indexOf(sub, i + 1); return TX + CW(ts) * (i + 1); };
  const arc = (x1: number, x2: number, c: string, below: boolean, p: number) => {
    const y = TY + (below ? 70 : -8), h = below ? 60 : -60;
    const mx = lerp(x1, x2, p);
    return <path d={`M ${x1} ${y} Q ${(x1 + mx) / 2} ${y + h * 1.6} ${mx} ${y}`} fill="none" stroke={c} strokeWidth={4} />;
  };
  const listify = S.on('listify');
  const T0 = listify ? S.at('listify', 20) : S.at('tile', 50);
  const CX = 760, CY = 760, CWD = 150, CH = 70;
  const reveal = S.lin(T0, 50);
  const fire = (k: number) => S.lin(T0 + 56 + k * 10, 8);
  const outs = listify ? LF_OUT : TW_OUT;
  const name = listify ? 'listify' : 'twice';
  const col = listify ? C.teal : C.amber;
  return (
    <>
      <H>map</H>
      <Exchange x={110} y={250} e={R_MAP} at="def" s={28} />
      {S.on('ties') ? (
        <>
          <div style={{position: 'absolute', left: TX, top: TY, fontFamily: MONO, fontSize: ts, fontWeight: 700, whiteSpace: 'pre', opacity: S.lin('ties', 10)}}>
            {ty.split(/('[ab])/).map((t, i) => <span key={i} style={{color: t === "'a" ? C.teal : t === "'b" ? C.amber : TYC}}>{t}</span>)}
          </div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {arc(pos("'a"), pos("'a", 1), C.teal, false, tieP)}
            {arc(pos("'b"), pos("'b", 1), C.amber, true, S.ease('ties', 24, 30))}
          </svg>
          <Cap x={TX + 1060} y={TY - 40} w={520} s={24} c={C.teal} wt={700} o={tieP}>'a: the list's elements are the function's domain</Cap>
          <Cap x={TX + 1060} y={TY + 40} w={520} s={24} c={C.amber} wt={700} o={S.ease('ties', 24, 30)}>'b: the function's range is the result's elements</Cap>
        </>
      ) : null}
      {S.on('tile') ? <Exchange x={110} y={540} e={R_L5} at="tile" s={28} /> : null}
      {S.on('tile') ? <Exchange x={110} y={630} e={R_MT} at="tile" d={30} reply={T0 + 110} s={28} /> : null}
      {listify ? <Exchange x={110} y={720} e={R_LF} at="listify" s={28} /> : null}
      {listify ? <Exchange x={110} y={810} e={R_ML} at="listify" d={20} reply={T0 + 110} s={28} /> : null}
      {S.on('tile') ? (
        <>
          <Cap x={CX - 10} y={CY + CH + 20} s={22} o={S.lin('tile', 10)}>l</Cap>
          {ELS.map((n, k) => <div key={k} style={{position: 'absolute', left: CX + k * CWD + 25, top: CY + CH + 50, width: CWD - 50, height: 56, borderRadius: 10, border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: VALC, opacity: S.lin('tile', 10)}}>{n}</div>)}
          {/* one card, laid over every element by tile() */}
          <div key={name} style={{position: 'absolute', left: CX, top: CY, width: Math.max(CWD, reveal * CWD * 5), height: CH + 20, overflow: 'hidden'}}>
            <Fx x={0} y={0} w={CWD * 5} h={CH + 20} effects={[tile({horizontal: true, vertical: false})]}>
              <TileCard w={CWD} h={CH} c={col} />
            </Fx>
          </div>
          {ELS.map((n, k) => (reveal * 5 > k + 0.6 ? <div key={k} style={{position: 'absolute', left: CX + k * CWD, top: CY + 16, width: CWD, textAlign: 'center', fontFamily: MONO, fontSize: listify ? 22 : 26, fontWeight: 800, color: C.text}}>{name}</div> : null))}
          {/* each copy fires; the results drop into a new list */}
          {outs.map((v, k) => {
            const p = fire(k);
            if (p <= 0) return null;
            return <div key={k} style={{position: 'absolute', left: CX + k * CWD + 15, top: CY + CH + 140 + (1 - p) * -60, width: CWD - 30, height: 56, borderRadius: 10, border: `3px solid ${C.green}`, background: rgba(C.bg, 0.9), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: VALC, opacity: p}}>{v}</div>;
          })}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0404 Composition (pause 3)
const s0404 = new Session();
s0404.run(TWICE);
const COMPOSE = 'fun compose(f, g)(x) = f(g(x));';
const R_COMP = ex(s0404, COMPOSE);
const R_FT = ex(s0404, 'val fourtimes = compose(twice, twice);');
const R_F5 = ex(s0404, 'fourtimes 5;');
const MID5 = evalV('twice 5;', TWICE), OUT5 = evalV(`twice ${MID5};`, TWICE);
must(OUT5, val0(R_F5).value, 'S0404 fourtimes');
const CTYPE = val0(R_COMP).type; // ('a -> 'b) * ('c -> 'a) -> 'c -> 'b
export const S0404: React.FC = () => {
  const S = useS();
  const A = S.at('answer');
  const BY = 560, GX = 560, FX = 1060, BW = 260, BH = 140;
  const wireY = BY + BH / 2;
  const lab = (t: string, x: number, at: number, c = TYC) => S.f >= at ? <div style={{position: 'absolute', left: x, top: wireY - 64, transform: 'translateX(-50%)', opacity: S.lin(at, 8)}}><TypeChip t={t} s={32} c={c} /></div> : null;
  const four = S.on('four');
  const gather = S.ease('type', 22, 10);
  const trip = S.f >= S.at('four', 70) ? S.lin(S.at('four', 70), 70) : 0;
  const ballX = trip < 0.5 ? lerp(GX - 160, GX + BW + 40, trip * 2) : lerp(GX + BW + 40, FX + BW + 120, (trip - 0.5) * 2);
  const ballV = trip <= 0 ? '' : trip < 0.3 ? '5' : trip < 0.8 ? MID5 : OUT5;
  // the type variables as the answer names them
  const [fT, gT] = [CTYPE.slice(1, CTYPE.indexOf(')')), CTYPE.slice(CTYPE.indexOf('* (') + 3, CTYPE.indexOf(') ->'))]; // 'a -> 'b, 'c -> 'a
  const xT = gT.split(' -> ')[0], midT = gT.split(' -> ')[1], outT = fT.split(' -> ')[1];
  return (
    <>
      <H>Composition</H>
      {S.f < A ? <div style={{opacity: 1 - S.lin('question', 10)}}><Exchange x={110} y={260} e={R_COMP} at="def" s={40} noReply /><Cap x={110} y={340} w={1200} s={28} o={S.lin('def', 10, 40)}>takes a pair of functions, and returns the function that applies <span style={{fontFamily: MONO, color: C.text}}>g</span>, then <span style={{fontFamily: MONO, color: C.text}}>f</span></Cap></div> : null}
      {S.on('question') && S.f < A + 10 ? (
        <div style={{opacity: S.lin('question', 10) * (1 - S.lin(A, 10))}}>
          <Question x={110} y={300} w={1300}>
            <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>fun compose(f, g)(x) = f(g(x))</div>
            <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, marginTop: 14}}>What type does ML give <span style={{fontFamily: MONO, color: VALC}}>compose</span>?</div>
          </Question>
        </div>
      ) : null}
      <Ring x={1660} y={340} />
      {S.on('answer') ? (
        <div style={{opacity: S.lin('answer', 10)}}>
          <Mono x={110} y={260} s={36} c={C.text}>fun compose(f, g)(x) = f(g(x))</Mono>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={GX - 200} y1={wireY} x2={GX} y2={wireY} stroke={C.slate} strokeWidth={5} />
            <line x1={GX + BW} y1={wireY} x2={FX} y2={wireY} stroke={C.slate} strokeWidth={5} />
            <line x1={FX + BW} y1={wireY} x2={FX + BW + 200} y2={wireY} stroke={C.slate} strokeWidth={5} />
          </svg>
          {[[GX, four ? 'twice' : 'g'], [FX, four ? 'twice' : 'f']].map(([x, n], i) => (
            <div key={i} style={{position: 'absolute', left: x as number, top: BY, width: BW, height: BH, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.blue}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 800, color: C.text}}>{n}</div>
          ))}
          <Mono x={GX - 230} y={wireY - 22} s={36} c={VALC}>x</Mono>
          {!four ? <>
            {lab(`x : ${xT}`, GX - 110, A + 20)}
            {lab(midT, (GX + BW + FX) / 2, S.at('mid', 10))}
            {S.on('mid') ? <Cap x={(GX + BW + FX) / 2 - 170} y={wireY + 30} w={340} s={22} center o={S.lin('mid', 10, 20)}>g's range is f's domain</Cap> : null}
            {lab(outT, FX + BW + 110, S.at('out', 10))}
          </> : null}
          {S.on('type') ? (
            <div style={{position: 'absolute', left: 110, top: 380, opacity: gather}}>
              <Exchange x={0} y={0} e={R_COMP} at="type" typed replyOnly reply={S.at('type', 10)} s={40} />
            </div>
          ) : null}
          {four ? <Exchange x={110} y={790} e={R_FT} at="four" s={30} /> : null}
          {four ? <Exchange x={110} y={880} e={R_F5} at="four" d={40} reply={S.at('four', 150)} s={30} /> : null}
          {trip > 0 && trip < 1 ? <div style={{position: 'absolute', left: ballX, top: wireY - 30, transform: 'translateX(-50%)'}}><VChip v={ballV} ty="int" s={34} /></div> : null}
          {trip >= 1 ? <div style={{position: 'absolute', left: FX + BW + 120, top: wireY - 30, transform: 'translateX(-50%)'}}><VChip v={OUT5} ty="int" s={34} /></div> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0405 Functions without names
const s0405 = new Session();
s0405.run(MAP);
const R5 = {
  name: ex(s0405, 'val listify2 = fn x => [x];'), l7: ex(s0405, 'listify2 7;'), direct: ex(s0405, '(fn x => [x])(7);'),
  m1: ex(s0405, '(fn nil => nil | hd::tl => tl)([1,2,3]);'), m2: ex(s0405, '(fn nil => nil | hd::tl => tl)([4]);'),
};
const R_FACT = ex(new Session(), 'fun fact x = if x=0 then 1 else x*fact(x-1);');
export const S0405: React.FC = () => {
  const S = useS();
  const nm = val0(R5.name);
  const plateAt = exReplyAt(S, {e: R5.name, at: 'name'}) + 14;
  const arrowP = S.ease(plateAt + 8, 20);
  const VX = 110, VY = 270;
  const self = S.on('self'), fun = S.on('fun');
  const reach = S.ease('self', 30, 20);
  const nest = (k: number) => S.at('fun', 30 + k * 14);
  return (
    <>
      <H>Functions without names</H>
      {/* the function constant: a value with no name */}
      <In at="fn" x={VX} y={VY} from="pop">
        <div style={{padding: '18px 30px', borderRadius: 20, border: `3px solid ${C.blue}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, fontFamily: MONO, fontSize: 50, fontWeight: 800, whiteSpace: 'pre'}}>{paintML('fn x => [x]')}</div>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 10}}>a function constant (a lambda): a value, with no name</div>
      </In>
      <Exchange x={110} y={450} e={R5.name} at="name" s={28} />
      <Exchange x={110} y={540} e={R5.l7} at="name" d={80} s={28} />
      <Exchange x={110} y={630} e={R5.direct} at="direct" s={28} />
      {S.on('direct') ? <Cap x={700} y={636} w={400} s={24} c={C.dim} o={S.lin('direct', 10, 40)}>applied on the spot: no plate, no name</Cap> : null}
      <Exchange x={110} y={720} e={R5.m1} at="match" s={28} />
      <Exchange x={110} y={810} e={R5.m2} at="match" d={60} s={28} />
      {S.on('match') ? <Cap x={110} y={905} w={900} s={24} o={S.lin('match', 10, 30)}>two clauses, <span style={{fontFamily: MONO, color: CONC}}>nil =&gt; nil</span> and <span style={{fontFamily: MONO, color: CONC}}>hd::tl =&gt; tl</span>: a match</Cap> : null}
      <Tower plates={[{id: 'l2', name: 'listify2', value: nm.value, type: nm.type, at: plateAt} as PlateD]} at="name" label="environment" base={440} />
      {arrowP > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <defs><marker id="ah5" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={C.amber} /></marker></defs>
          <path d={`M 1430 ${410} Q ${lerp(1430, 520, 0.5)} 300 ${lerp(1430, 520, arrowP)} ${lerp(410, 330, arrowP)}`} fill="none" stroke={C.amber} strokeWidth={4} markerEnd={arrowP > 0.95 ? 'url(#ah5)' : undefined} />
        </svg>
      ) : null}
      {arrowP > 0 ? <Cap x={980} y={250} w={420} s={24} c={C.amber} wt={700} o={arrowP}>the name is added; the function was already there</Cap> : null}
      {/* an anonymous function can't call itself; fun gives it a name */}
      {self ? (
        <div style={{position: 'absolute', left: 1080, top: 560, opacity: S.lin('self', 10)}}>
          <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, whiteSpace: 'pre', color: C.text}}>{paintML('fn n => … ')}<span style={{color: ERRC}}>?</span>(n-1)</div>
          <svg width={700} height={120} style={{position: 'absolute', left: 0, top: 56}}>
            <path d={`M 300 0 Q 420 80 ${lerp(300, 620, reach)} ${lerp(0, 60, reach)}`} fill="none" stroke={ERRC} strokeWidth={3} strokeDasharray="10 8" opacity={1 - S.lin(S.at('self', 60), 20) * 0.8} />
          </svg>
          <Cap x={0} y={80} w={600} s={26} c={ERRC} wt={700} o={S.lin(S.at('self', 50), 10)}>reaches for its own name, and finds none</Cap>
        </div>
      ) : null}
      {fun ? (
        <div style={{position: 'absolute', left: 1080, top: 720, opacity: S.lin('fun', 10)}}>
          <Exchange x={0} y={0} e={R_FACT} at="fun" typed noReply s={22} />
          <Cap x={0} y={40} w={700} s={24}>callback: <span style={{fontFamily: MONO}}>fun</span> names it, and the nest opens again</Cap>
          {Array.from({length: 6}, (_, k) => {
            if (S.f < nest(k)) return null;
            const sc = Math.pow(0.76, k), w = 380 * sc, h = 170 * sc;
            return <div key={k} style={{position: 'absolute', left: (380 - w) * 0.62, top: 84 + (170 - h) * 0.7, width: w, height: h, boxSizing: 'border-box', borderRadius: 8, border: `2px solid ${k === 5 ? VALC : C.amber}`, background: k === 5 ? rgba(VALC, 0.35) : rgba(C.bg, 0.5), opacity: S.lin(nest(k), 8)}} />;
          })}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0501 All the subsets
const s0501 = new Session();
s0501.run(MAP);
const R_CONS = ex(s0501, 'fun cons h t = h :: t;');
const R_PS = ex(s0501, 'fun powerset [] = [[]] | powerset(h::t) = let val pst = powerset t in (map (cons h) pst) @ pst end;');
const R_P2 = ex(s0501, 'powerset [2];');
const R_P12 = ex(s0501, 'powerset [1,2];');
const R_P23 = ex(s0501, 'powerset [2,3];');
const R_P123 = ex(s0501, 'powerset [1,2,3];');
/** Split a printed int list list "[[1,2],[1],[2],[]]" into its elements. */
const parts = (v: string) => (v.slice(1, -1).match(/\[[^\]]*\]/g) || []);
const P2 = parts(val0(R_P2).value), P12 = parts(val0(R_P12).value), P23 = parts(val0(R_P23).value), P123 = parts(val0(R_P123).value);
// the doubling: powerset(h::t) = (map (cons h) (powerset t)) @ powerset t
must(JSON.stringify(P12), JSON.stringify([...P2.map(x => x === '[]' ? '[1]' : '[1,' + x.slice(1)), ...P2]), 'S0501 [1,2]');
must(JSON.stringify(P123), JSON.stringify([...P23.map(x => x === '[]' ? '[1]' : '[1,' + x.slice(1)), ...P23]), 'S0501 [1,2,3]');
const LCell: React.FC<{v: string; x: number; y: number; o?: number; hi?: boolean}> = ({v, x, y, o = 1, hi}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 190, height: 46, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${hi ? C.amber : C.blue}`, background: rgba(C.bg, 0.9), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: VALC, opacity: o}}>{v}</div>
);
/** A powerset column built by doubling: the old column stays below, its copy (with 1 consed on) stacks above. */
const Doubling: React.FC<{x: number; base: number; old: string[]; neu: string[]; at: number; label: string}> = ({x, base, old, neu, at, label}) => {
  const S = useS();
  const STEP = 54;
  const up = S.ease(at + 10, 24);
  const cons = S.lin(at + 40, 12);
  const n = old.length;
  return (
    <>
      <Mono x={x} y={base - (2 * n) * STEP - 50} s={24} c={C.dim} o={S.lin(at, 10)}>{label}</Mono>
      {old.map((v, i) => <LCell key={'o' + i} v={v} x={x} y={base - (n - i) * STEP} />)}
      {old.map((v, i) => <LCell key={'c' + i} v={cons > 0.5 ? neu[i] : v} hi={cons > 0.5} x={x + (1 - up) * 230} y={base - (n - i) * STEP - up * n * STEP} o={S.lin(at, 8)} />)}
      {cons > 0 ? <div style={{position: 'absolute', left: x + 210, top: base - 2 * n * STEP + (n * STEP) / 2 - 20, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.amber, opacity: cons, whiteSpace: 'pre'}}>{'← map (cons 1)'}</div> : null}
    </>
  );
};
export const S0501: React.FC = () => {
  const S = useS();
  const BASE = 960;
  const D = S.at('double', 60), E = S.at('eight', 10);
  return (
    <>
      <H>All the subsets</H>
      <Exchange x={110} y={250} e={R_CONS} at="def" s={26} />
      <Exchange x={110} y={335} e={R_PS} at="def" d={30} s={26} rate={3} />
      {S.on('base') && S.f < D ? (
        <>
          <Mono x={300} y={BASE - P2.length * 54 - 50} s={24} c={C.dim}>powerset [2]</Mono>
          {P2.map((v, i) => <LCell key={i} v={v} x={300} y={BASE - (P2.length - i) * 54} o={S.lin('base', 10, i * 8)} />)}
        </>
      ) : null}
      {S.f >= D ? <Doubling x={300} base={BASE} old={P2} neu={P12.slice(0, P2.length)} at={D} label="powerset [1,2]" /> : null}
      {S.f >= D ? <Exchange x={110} y={450} e={R_P12} at={D + 50} typed reply={D + 56} s={26} /> : null}
      {S.on('eight') ? <Doubling x={760} base={BASE} old={P23} neu={P123.slice(0, P23.length)} at={E} label="powerset [1,2,3]" /> : null}
      {S.on('eight') ? <Exchange x={1080} y={470} e={R_P123} at={E + 50} typed reply={E + 56} s={22} /> : null}
      {S.on('eight') ? <div style={{position: 'absolute', left: 1300, top: 760, fontFamily: FONT, fontSize: 80, fontWeight: 800, color: C.amber, opacity: S.lin(E + 60, 10)}}>{P123.length}<span style={{fontSize: 30, color: C.dim}}> subsets</span></div> : null}
      {S.on('eight') ? <Cap x={1080} y={555} w={700} s={22} o={S.lin(E, 10)}>(the copy here is of <span style={{fontFamily: MONO}}>powerset [2,3]</span>)</Cap> : null}
    </>
  );
};
