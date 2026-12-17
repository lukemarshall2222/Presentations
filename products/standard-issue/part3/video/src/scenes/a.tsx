// Chapters 0 and 1: Refresher (S0001); naming types and declaring new ones (S0101–S0103).
import React from 'react';
import {C, FONT, MONO, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {Session, ex, Exchange, exReplyAt, TypeChip, VTree, treeOf, layoutTree, Mono, Cap, wordAt, clamp01, lerp, ERRC, TYC, VALC, CONC, KWC, val0, Ex} from '../motifs';
import {Enclosure, gateY, valueOf, must, SS} from '../p3motifs';

const LH = (s: number) => s * 1.42;
/** Frame the value of an exchange's reply line prints (chip first at R+6, value at R+14). */
const valueAt = (S: SS, e: Ex, at: string | number, line = 0, d = 0, reply?: string | number) => exReplyAt(S, {e, at, d, reply}) + 14 + line * 10;

// ---------------------------------------------------------------- S0001 What we lean on
const s0001 = new Session();
const R1 = {len: ex(s0001, 'fun length nil = 0\n  | length (_::t) = 1 + length t;'), run: must(ex(s0001, 'length [1,2,3];'), '3')};
const T123 = treeOf(valueOf('[1,2,3]'));
// the sum at each :: node, computed: length of the list from that node down
const SUMS = ['[1,2,3]', '[2,3]', '[3]', '[]'].map(l => val0(ex(s0001, `length ${l};`)).value);
const SPINE = ['r', 'r.1', 'r.1.1', 'r.1.1.1'];
export const S0001: React.FC = () => {
  const S = useS();
  const L = layoutTree(T123, 1120, 300, 150, 125);
  const run = S.at('run');
  const typed = run + Math.ceil(R1.run.phrase.length / 1.6) + 6;
  const DOWN = 16, UP = 18;
  const downAt = (k: number) => typed + k * DOWN;
  const upAt = (k: number) => typed + 4 * DOWN + 10 + (3 - k) * UP; // nil first, then climbing to the root
  const replyF = upAt(0) + 8;
  return (
    <>
      <H>What this rests on</H>
      <Exchange x={110} y={280} e={R1.len} at="length" reply="type" s={34} />
      <Exchange x={110} y={470} e={R1.run} at="run" reply={replyF} s={34} />
      <In at="lean" x={110} y={640} w={860} from="up">
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, lineHeight: 1.4}}>
          values are built by <span style={{color: CONC, fontWeight: 800}}>constructors</span><br />and taken apart by <span style={{color: CONC, fontWeight: 800}}>patterns</span>
        </div>
      </In>
      <VTree t={T123} x={0} y={0} lay={L} at="lean" s={28} style={p => {
        const k = SPINE.indexOf(p);
        if (k < 0) return undefined;
        const g = S.f >= downAt(k) ? Math.max(0, 1 - (S.f - downAt(k)) / 30) : 0;
        const g2 = S.f >= upAt(k) ? Math.max(0, 1 - (S.f - upAt(k)) / 30) : 0;
        return {glow: Math.max(g, g2), c: g2 > 0 ? C.gold : undefined};
      }} />
      {SPINE.map((p, k) => {
        if (S.f < downAt(k)) return null;
        const q = L[p];
        const climbed = S.f >= upAt(k);
        const label = climbed ? SUMS[k] : k === 3 ? '0' : '1 +';
        const col = climbed ? VALC : C.teal;
        const pop = S.sp(climbed ? upAt(k) : downAt(k));
        return (
          <div key={p} style={{position: 'absolute', left: q.x + (k === 3 ? 62 : 46), top: q.y - 24, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: col, opacity: Math.min(1, pop * 1.5), transform: `scale(${0.7 + 0.3 * pop})`, transformOrigin: 'left center', whiteSpace: 'pre', background: rgba(C.bg, 0.85), padding: '0 8px', borderRadius: 8, border: `2px solid ${rgba(col, 0.6)}`}}>{label}</div>
        );
      })}
      <In at="poly" x={110} y={800} w={1000} from="up">
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}>
          <div><TypeChip t="'a list" s={30} /> <span style={{marginLeft: 12}}>polymorphic: a list of anything</span></div>
          <div><span style={{fontFamily: MONO, fontSize: 32, fontWeight: 800, color: C.text, marginRight: 14}}>=</span>works on any type with no functions in it</div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Abbreviations
const s0101 = new Session();
const A1 = {
  ty: must(ex(s0101, 'type intpair = int * int;'), 'type intpair = int * int'),
  f: ex(s0101, 'fun f(x:intpair) =\n  let val (l, r) = x in l end;'),
  app: must(ex(s0101, 'f(3, 2);'), '3'),
  pair: ex(s0101, "type 'a pair = 'a * 'a;"),
  bool: ex(s0101, 'type boolpair = bool pair;'),
};
// the two spellings of f's type: both are accepted as f's type, so they are one type
const SPELL = ['intpair -> int', val0(A1.f).type];
for (const t of SPELL) { const r = s0101.run(`(f : ${t});`); if (r[0].k !== 'val') throw new Error(`f is not ${t}`); }
if (SPELL[1] !== 'int * int -> int') throw new Error('f: ' + SPELL[1]);
export const S0101: React.FC = () => {
  const S = useS();
  const s = 34, lh = LH(s);
  const R = exReplyAt(S, {e: A1.f, at: 'f'});
  const stop = S.at('prints');
  const flips = S.f < R + 30 ? 0 : Math.floor((S.f - R - 30) / 24);
  const spell = S.f >= stop ? 0 : flips % 2;
  const chip = S.sp(R + 6, 0, {damping: 14, stiffness: 160});
  const valP = clamp01((S.f - R - 14) / 6);
  return (
    <>
      <H>Naming a type</H>
      <Exchange x={110} y={260} e={A1.ty} at="type" s={s} />
      <Exchange x={110} y={410} e={A1.f} at="f" s={s} noReply />
      {S.f >= R ? (
        <div style={{position: 'absolute', left: 110, top: 410 + 2 * lh, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', opacity: clamp01((S.f - R) / 5)}}>
          <span style={{color: C.dim}}>&gt; </span><span style={{color: KWC, fontWeight: 700}}>val</span> f = <span style={{color: VALC, fontWeight: 700, opacity: valP}}>fn</span><span style={{color: C.dim}}> : </span>
          <span style={{display: 'inline-block', opacity: Math.min(1, chip * 1.5), transform: `translateY(${(1 - chip) * -34}px)`}}>
            <span key={spell} style={{display: 'inline-block', animation: 'none'}}><TypeChip t={SPELL[spell]} s={s * 0.86} c={S.f >= stop ? TYC : spell ? C.teal : TYC} /></span>
          </span>
        </div>
      ) : null}
      <Exchange x={110} y={620} e={A1.app} at="apply" s={s} />
      {S.on('prints') ? (
        <div style={{position: 'absolute', left: 1080, top: 430, width: 760, opacity: S.lin('prints', 12)}}>
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text}}>same type,<br /><span style={{color: C.teal}}>different spelling</span></div>
          <div style={{marginTop: 22, display: 'flex', flexDirection: 'column', gap: 12, fontFamily: MONO, fontSize: 28}}>
            <div><TypeChip t={SPELL[0]} s={28} /></div>
            <div><TypeChip t={SPELL[1]} s={28} c={C.teal} /></div>
          </div>
        </div>
      ) : null}
      <Exchange x={110} y={780} e={A1.pair} at="pair" s={30} typed />
      <Exchange x={110} y={880} e={A1.bool} at="pair" d={24} s={30} typed />
    </>
  );
};

// ---------------------------------------------------------------- S0102 datatype
const s0102 = new Session();
const D1 = {
  dt: ex(s0102, 'datatype color = Red | Blue | Yellow;'),
  fav: ex(s0102, 'fun favorite Red = true\n  | favorite Blue = false\n  | favorite Yellow = false;'),
  col: must(ex(s0102, 'val color = Red;'), 'Red'),
  fc: must(ex(s0102, 'favorite color;'), 'true'),
};
const COLORS = ['Red', 'Blue', 'Yellow'];
const FAVS = COLORS.map(c => val0(ex(s0102, `favorite ${c};`)).value);
if (D1.dt.lines.length !== 4) throw new Error('datatype color reply');
export const S0102: React.FC = () => {
  const S = useS();
  const s = 30, lh = LH(s);
  const slow = 2;
  const R = exReplyAt(S, {e: D1.dt, at: 'decl', reply: 'reply'});
  const lineAt = (i: number) => R + i * 10 * slow; // when reply line i opens
  const EX = 1080, EY = 280, EW = 380, EH = 330;
  const BX = 1080, BY = 720, BH = 210;
  const favR = exReplyAt(S, {e: D1.fav, at: 'fav'});
  const tokAt = valueAt(S, D1.fc, 'color', 0, 50) - 26;
  const tok = S.ease(tokAt, 34);
  return (
    <>
      <H><span style={{fontFamily: MONO, color: KWC}}>datatype</span>: a new type, and its constructors</H>
      <Exchange x={110} y={260} e={D1.dt} at="decl" reply="reply" slow={slow} s={s} />
      <Exchange x={110} y={500} e={D1.fav} at="fav" s={s} />
      <Exchange x={110} y={720} e={D1.col} at="color" s={s} />
      <Exchange x={110} y={830} e={D1.fc} at="color" d={50} s={s} />
      <Enclosure x={EX} y={EY} w={EW} h={EH} name="color" at="decl" gates={COLORS.map((c, i) => ({label: c, at: lineAt(i + 1)}))}
        lit={i => Math.max(clamp01((S.f - lineAt(i + 1)) / 6) * (1 - 0.6 * clamp01((S.f - lineAt(i + 1) - 20) / 20)), i === 0 ? tok * (1 - clamp01((S.f - tokAt - 40) / 20)) : 0)} />
      {S.on('reply') && S.f >= lineAt(0) ? <Cap x={EX + 24} y={EY + EH + 18} s={24} o={clamp01((S.f - lineAt(0)) / 8)}>no <span style={{fontFamily: MONO, color: C.text}}>=</span>: it equals no earlier type</Cap> : null}
      <Enclosure x={BX} y={BY} w={EW} h={BH} name="bool" at="bool" gates={[{label: 'true'}, {label: 'false'}]} />
      {S.on('bool') ? <Cap x={BX + EW + 80} y={BY + 60} w={330} s={24} o={S.lin('bool', 10, 8)}>as if <span style={{fontFamily: MONO, color: C.text}}>datatype bool<br />= true | false</span></Cap> : null}
      <Svg>
        {COLORS.map((c, i) => <Arrow key={c} x1={EX + EW + 16} y1={gateY(EY, EH, 3, i)} x2={EX + EW + 170} y2={gateY(EY, EH, 3, i)} at={favR} d={14 + i * 8} color={rgba(VALC, 0.85)} w={4} />)}
      </Svg>
      {COLORS.map((c, i) => S.f >= favR + 22 + i * 8 ? (
        <div key={c} style={{position: 'absolute', left: EX + EW + 186, top: gateY(EY, EH, 3, i) - 24, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: VALC, opacity: clamp01((S.f - favR - 22 - i * 8) / 6), textShadow: i === 0 && tok > 0.95 ? `0 0 18px ${rgba(VALC, 0.9)}` : undefined}}>{FAVS[i]}</div>
      ) : null)}
      {/* the value Red goes through its gate to its result */}
      {tok > 0 && tok < 1 ? (
        <div style={{position: 'absolute', left: lerp(EX + 90, EX + EW + 170, tok), top: gateY(EY, EH, 3, 0) - 22, fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.bg, background: VALC, borderRadius: 18, padding: '2px 14px', boxShadow: `0 0 18px ${rgba(VALC, 0.8)}`, transform: 'translateX(-50%)'}}>{val0(D1.col).value}</div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0103 Constructors with arguments, and equality
const s0103 = new Session();
const M1 = {
  dt: ex(s0103, 'datatype money = nomoney | coin of int\n  | note of int | check of string * int;'),
  amt: ex(s0103, 'fun amount(nomoney) = 0\n  | amount(coin(pence)) = pence\n  | amount(note(pounds)) = 100*pounds\n  | amount(check(bank, pence)) = pence;'),
  e1: must(ex(s0103, 'nomoney = nomoney;'), 'true'),
  e2: must(ex(s0103, 'nomoney = coin(5);'), 'false'),
  e3: must(ex(s0103, 'coin(5) = coin(3+2);'), 'true'),
  e4: must(ex(s0103, 'check("TSB",500) <> check("Clydesdale",500);'), 'true'),
};
const CONS = M1.dt.lines.slice(1).map(l => (l as any).text as string); // `con coin : int -> money`
const GATES = CONS.map(t => { const m = /^con (\w+) : (.*)$/.exec(t)!; const arg = m[2].includes(' -> ') ? m[2].slice(0, m[2].lastIndexOf(' -> ')) : undefined; return {label: m[1], intake: arg}; });
const TC5 = treeOf(valueOf('coin(5)', s0103)), TC32 = treeOf(valueOf('coin(3+2)', s0103));
const TK1 = treeOf(valueOf('check("TSB",500)', s0103)), TK2 = treeOf(valueOf('check("Clydesdale",500)', s0103));
export const S0103: React.FC = () => {
  const S = useS();
  const s = 30, lh = LH(s);
  const B = S.at('same');
  const phaseA = 1 - S.lin(B, 14);
  const EX = 1120, EY = 290, EW = 340, EH = 420;
  const amtR = exReplyAt(S, {e: M1.amt, at: 'amount'});
  const dtR = exReplyAt(S, {e: M1.dt, at: 'decl'});
  const clauseAt = (i: number) => amtR + 20 + i * 18;
  const clauseLit = (i: number) => S.f >= clauseAt(i) ? Math.max(0.0, 1 - (S.f - clauseAt(i)) / 40) : 0;
  // phase B: coin trees, then check trees
  const C1 = layoutTree(TC5, 1180, 330, 150, 130), C2 = layoutTree(TC32, 1580, 330, 150, 130);
  const K = S.at('check');
  const coinO = S.lin(B, 12, 4) * (1 - S.lin(K, 12));
  const rootPair = B + 40, leafPair = B + 74, reduce = B + 62;
  const K1 = layoutTree(TK1, 1100, 330, 190, 130), K2 = layoutTree(TK2, 1500, 330, 190, 130);
  const chkO = S.lin(K, 12, 6);
  const kRoot = K + 30, kNum = K + 56, kBank = K + 82;
  const glow = (f0: number) => S.f >= f0 ? 1 : 0;
  return (
    <>
      <H>Constructors with arguments</H>
      {phaseA > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: phaseA}}>
          <Exchange x={110} y={250} e={M1.dt} at="decl" s={s} />
          <Exchange x={110} y={580} e={M1.amt} at="amount" s={s} />
          {/* each clause takes one gate: its constructor is underlined as the gate lights */}
          {GATES.map((g, i) => {
            const L = clauseLit(i);
            if (S.f < clauseAt(i)) return null;
            const line = M1.amt.phrase.split('\n')[i];
            const col = line.indexOf(g.label);
            return <div key={i} style={{position: 'absolute', left: 110 + (2 + col) * s * 0.6, top: 580 + i * lh + lh - 6, width: g.label.length * s * 0.6, height: 4, borderRadius: 2, background: CONC, opacity: 0.4 + 0.6 * L}} />;
          })}
          <Enclosure x={EX} y={EY} w={EW} h={EH} name="money" at="decl" gates={GATES.map((g, i) => ({...g, at: dtR + (i + 1) * 10}))} s={28} lit={i => Math.max(clauseLit(i), clamp01((S.f - dtR - (i + 1) * 10) / 6) * (1 - clamp01((S.f - dtR - (i + 1) * 10 - 16) / 20)))} />
        </div>
      ) : null}
      {S.on(B) ? (
        <>
          <Exchange x={110} y={260} e={M1.e1} at={B} s={s} />
          <Exchange x={110} y={370} e={M1.e2} at={B} d={18} s={s} />
          <Exchange x={110} y={480} e={M1.e3} at={B} d={36} reply={leafPair + 26} s={s} />
          <Exchange x={110} y={590} e={M1.e4} at="check" reply={kBank + 26} s={s} />
          {coinO > 0 ? (
            <div style={{position: 'absolute', inset: 0, opacity: coinO}}>
              <VTree t={TC5} x={0} y={0} lay={C1} at={B} s={28} style={p => ({glow: p === 'r' ? glow(rootPair) : glow(leafPair), c: (p === 'r' && S.f >= rootPair) || (p !== 'r' && S.f >= leafPair) ? C.green : undefined})} />
              <VTree t={TC32} x={0} y={0} lay={C2} at={B} s={28} style={p => ({glow: p === 'r' ? glow(rootPair) : glow(leafPair), c: (p === 'r' && S.f >= rootPair) || (p !== 'r' && S.f >= leafPair) ? C.green : undefined, label: p !== 'r' && S.f < reduce ? '3+2' : undefined})} />
              {S.f >= rootPair ? <Cap x={1180} y={640} w={560} s={28} c={C.green} wt={700} o={clamp01((S.f - rootPair) / 8)} center>same constructor outside</Cap> : null}
              {S.f >= leafPair ? <Cap x={1180} y={690} w={560} s={28} c={C.green} wt={700} o={clamp01((S.f - leafPair) / 8)} center>equal parts inside</Cap> : null}
            </div>
          ) : null}
          {chkO > 0 ? (
            <div style={{position: 'absolute', inset: 0, opacity: chkO}}>
              {[[TK1, K1], [TK2, K2]].map(([t, L], j) => (
                <VTree key={j} t={t as any} x={0} y={0} lay={L as any} at={K} s={26} style={p => {
                  if (p === 'r') return {glow: glow(kRoot), c: S.f >= kRoot ? C.green : undefined};
                  if (p === 'r.1') return {glow: glow(kNum), c: S.f >= kNum ? C.green : undefined};
                  return {glow: glow(kBank), c: S.f >= kBank ? ERRC : undefined};
                }} />
              ))}
              {S.f >= kBank ? <Cap x={1080} y={640} w={760} s={28} c={ERRC} wt={700} o={clamp01((S.f - kBank) / 8)} center>the banks differ, so <span style={{fontFamily: MONO}}>&lt;&gt;</span> is true</Cap> : null}
            </div>
          ) : null}
          <In at="eq" x={110} y={760} w={1700} from="up">
            <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>
              a datatype admits <span style={{fontFamily: MONO}}>=</span> if every constructor&apos;s argument type does:&nbsp;
              <TypeChip t="int" s={30} /> <span style={{color: C.green}}>✓</span>&nbsp; <TypeChip t="string" s={30} /> <span style={{color: C.green}}>✓</span>
            </div>
          </In>
        </>
      ) : null}
    </>
  );
};
