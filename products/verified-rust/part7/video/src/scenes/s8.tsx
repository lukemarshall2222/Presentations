// Scenes for section 8: Keys of any type
import React from 'react';
import {C, M, FONT, MONO, H, In, Ring, rgba, useS} from '../kit';
import {CodeCard, paintRust} from '../verus';
import {Illus} from '../fx';
import {Tree, TN, Err, Cap, ResLine, lerp, c01, P, WT, WT_EDGES} from '../motifs';

// ---------------------------------------------------------------- F21 An order you have to prove
const TRAIT: {t: string; m: any}[] = [
  {t: 'pub trait TotalOrdered : Sized {', m: 'e'},
  {t: '    spec fn le(self, other: Self) -> bool;', m: 's'},
  {t: '    proof fn reflexive(x: Self)', m: 'p'},
  {t: '        ensures Self::le(x, x);', m: 'p'},
  {t: '    proof fn transitive(x: Self, y: Self, z: Self)', m: 'p'},
  {t: '        requires Self::le(x, y), Self::le(y, z),', m: 'p'},
  {t: '        ensures Self::le(x, z);', m: 'p'},
  {t: '    proof fn antisymmetric(x: Self, y: Self)', m: 'p'},
  {t: '        requires Self::le(x, y), Self::le(y, x),', m: 'p'},
  {t: '        ensures x == y;', m: 'p'},
  {t: '    proof fn total(x: Self, y: Self)', m: 'p'},
  {t: '        ensures Self::le(x, y) || Self::le(y, x);', m: 'p'},
  {t: '    fn compare(&self, other: &Self) -> (c: Cmp)', m: 'e'},
  {t: '        ensures (match c {', m: 'e'},
  {t: '            Cmp::Less => self.le(*other) && self != other,', m: 'e'},
  {t: '            Cmp::Equal => self == other,', m: 'e'},
  {t: '            Cmp::Greater => other.le(*self) && self != other,', m: 'e'},
  {t: '        }),', m: 'e'},
  {t: '        no_unwind;', m: 'e'},
  {t: '}', m: 'e'},
];
const LH22 = 22 * 1.45;
const ly = (y0: number, l: number) => y0 + 2 + 11 + (l - 1) * LH22 + LH22 / 2;
/** S8-1: word-synced micro-diagrams for the four laws; a three-position switch for compare. */
export const F21: React.FC = () => {
  const S = useS();
  const Y0 = 240;
  const dot = (x: number, y: number, t: string, o = 1) => <g opacity={o}><circle cx={x} cy={y} r={10} fill={C.violet} /><text x={x} y={y + 36} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={C.dim}>{t}</text></g>;
  const arr = (x1: number, y1: number, x2: number, y2: number, p: number, bend = -30, c: string = C.teal) => {
    if (p <= 0) return null;
    const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + bend;
    return <path d={`M${x1},${y1} Q${cx},${cy} ${lerp(x1, x2, p)},${lerp(y1, y2, p)}`} fill="none" stroke={c} strokeWidth={3.5} markerEnd={p > 0.9 ? 'url(#ah)' : undefined} />;
  };
  const DX = 1240;
  const yLe = 310, yRe = 410, yTr = 480, yAn = 590, yTo = 690, yCo = 860;
  const pLe = S.ease('10.7s', 12), pRe = S.ease('17.4s', 14), pTr = S.ease('18.3s', 14), pAn = S.ease('19.1s', 14), pTo = S.ease('20.3s', 14);
  const fuse = S.ease('19.1s', 12, 14);
  const sw = S.on('28.6s') ? 2 : S.on('28.1s') ? 1 : S.on('27.4s') ? 0 : -1;
  const wires = S.ease('30.6s', 14);
  return (
    <>
      <H color={C.teal}>An order you have to prove</H>
      <CodeCard x={100} y={Y0} w={1080} s={22} gut lines={TRAIT.map((l, i) => ({...l, dim: undefined}))} hl={[
        {at: 's1', a: 2, b: 2, c: C.violet, until: 's2'}, {at: 's2', a: 3, b: 12, c: C.teal, until: 's3'}, {at: 's3', a: 13, b: 19, c: C.blue},
      ]} />
      {/* empty slots: each implementation fills these */}
      {S.on('22.6s') ? [3, 5, 8, 11].map(l => <div key={l} style={{position: 'absolute', left: 840, top: ly(Y0, l) - 15, width: 120, height: 30, borderRadius: 6, border: `2.5px dashed ${C.teal}`, opacity: S.lin('22.6s', 10)}} />) : null}
      {S.on('22.6s') ? <Cap x={980} y={ly(Y0, 4) - 16} at="22.6s" s={24} c={C.teal}>{'←'}</Cap> : null}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <defs><marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill={C.teal} /></marker></defs>
        {S.on('s1') ? <g opacity={S.lin('s1', 10)}>
          <line x1={DX} y1={yLe} x2={DX + 400} y2={yLe} stroke={C.line} strokeWidth={3} />
          {dot(DX + 100, yLe, 'a')}{dot(DX + 300, yLe, 'b')}
          {arr(DX + 110, yLe - 6, DX + 290, yLe - 6, pLe, -40)}
          {pLe > 0 ? <text x={DX + 200} y={yLe - 36} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={C.violet}>a ≤ b</text> : null}
        </g> : null}
        {pRe > 0 ? <g>{dot(DX + 100, yRe + 10, 'x')}<path d={`M${DX + 92},${yRe} C${DX + 60},${yRe - 50} ${DX + 140},${yRe - 50} ${DX + 108},${yRe}`} fill="none" stroke={C.teal} strokeWidth={3.5} strokeDasharray="200" strokeDashoffset={200 * (1 - pRe)} /><text x={DX + 200} y={yRe + 18} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.dim}>reflexive</text></g> : null}
        {pTr > 0 ? <g>
          {dot(DX + 40, yTr + 30, 'a')}{dot(DX + 160, yTr + 30, 'b')}{dot(DX + 280, yTr + 30, 'c')}
          {arr(DX + 50, yTr + 24, DX + 150, yTr + 24, pTr, -20)}{arr(DX + 170, yTr + 24, DX + 270, yTr + 24, pTr, -20)}
          {arr(DX + 50, yTr + 14, DX + 270, yTr + 14, S.ease('18.3s', 14, 12), -70, C.gold)}
          <text x={DX + 330} y={yTr + 38} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.dim}>transitive</text>
        </g> : null}
        {pAn > 0 ? <g>
          {dot(lerp(DX + 60, DX + 130, fuse), yAn + 30, fuse > 0.95 ? 'a = b' : 'a')}{dot(lerp(DX + 200, DX + 130, fuse), yAn + 30, fuse > 0.95 ? '' : 'b', 1 - c01((fuse - 0.9) * 10))}
          {fuse < 0.3 ? <>{arr(DX + 70, yAn + 20, DX + 190, yAn + 20, pAn, -24)}{arr(DX + 190, yAn + 40, DX + 70, yAn + 40, pAn, -24)}</> : null}
          <text x={DX + 280} y={yAn + 38} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.dim}>antisymmetric</text>
        </g> : null}
        {pTo > 0 ? <g>
          {dot(DX + 60, yTo + 30, 'x')}{dot(DX + 200, yTo + 30, 'y')}
          {arr(DX + 70, yTo + 22, DX + 190, yTo + 22, pTo, -24)}
          <text x={DX + 280} y={yTo + 38} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.dim}>total: one way or the other</text>
        </g> : null}
        {/* the switch */}
        {S.on('s3') ? <g opacity={S.lin('s3', 10)}>
          <rect x={DX} y={yCo - 70} width={180} height={150} rx={16} fill="#111318" stroke={C.blue} strokeWidth={3} />
          {['Less', 'Equal', 'Greater'].map((t, i) => (
            <g key={t}>
              <circle cx={DX + 36} cy={yCo - 36 + i * 44} r={11} fill={sw === i ? C.gold : '#2a2f3a'} stroke={C.slate} strokeWidth={2} />
              <text x={DX + 58} y={yCo - 28 + i * 44} fontFamily={MONO} fontSize={22} fill={sw === i ? C.gold : C.dim}>{t}</text>
              {wires > 0 ? <path d={`M${DX},${yCo - 36 + i * 44} C${DX - 60},${yCo - 36 + i * 44} ${DX - 40},${ly(Y0, 15 + i)} ${lerp(DX, 1100, wires)},${ly(Y0, 15 + i)}`} fill="none" stroke={rgba(C.gold, 0.7)} strokeWidth={2.5} /> : null}
            </g>
          ))}
        </g> : null}
      </svg>
      {S.on('s3') ? <Cap x={DX + 200} y={yCo - 40} at="s3" s={24} c={C.blue} w={420}>compute it, tied to le</Cap> : null}
      {S.on('30.6s') ? <Cap x={100} y={920} at="30.6s" s={30} c={C.gold}>a trait can demand proofs, not just code</Cap> : null}
      <Illus x={DX + 200} y={950} at="s1" />
    </>
  );
};

// ---------------------------------------------------------------- F22 For integers, the solver proves it
/** S8-2: the four empty proof bodies fill with ticks; the digits drain out of the tree's keys into blank K
    tiles that can only meet through a compare gate; < unfolds into le and !=, with a trigger. */
export const F22: React.FC = () => {
  const S = useS();
  const Y0 = 240;
  const glow = S.on('6.1s') && !S.on('9.5s');
  const tick = (i: number) => S.on('9.5s', i * 6);
  const drain = S.ease('19.7s', 20);
  const W = WT(1450, 290, 170, 75);
  const nodes: TN[] = ['50', '30', '70', '40', '35'].map(k => ({id: k, k: drain > 0.6 ? 'K' : k, v: 'v', x: W['n' + k][0], y: W['n' + k][1], kc: drain > 0.6 ? C.slate : undefined, kbg: drain > 0 ? rgba(C.slate, 0.3 * drain) : undefined, o: S.ease('s2', 14)}));
  const gate = S.ease('21.4s', 14);
  const codeOut = 's3';
  const unf = S.ease('25.8s', 20), trig = S.ease('29.0s', 12);
  const bodyLines = [4, 5, 6, 7];
  return (
    <>
      <H color={C.teal}>For integers, the solver proves it</H>
      <CodeCard x={100} y={Y0} w={1000} s={22} gut out={codeOut} lines={[
        {t: 'impl TotalOrdered for u64 {', m: 'e'},
        {t: '    open spec fn le(self, other: Self) -> bool { self <= other }', m: 's'},
        {t: '', m: ''},
        {t: '    proof fn reflexive(x: Self) { }', m: 'p'},
        {t: '    proof fn transitive(x: Self, y: Self, z: Self) { }', m: 'p'},
        {t: '    proof fn antisymmetric(x: Self, y: Self) { }', m: 'p'},
        {t: '    proof fn total(x: Self, y: Self) { }', m: 'p'},
        {t: '', m: ''},
        {t: '    fn compare(&self, other: &Self) -> (c: Cmp) {', m: 'e'},
        {t: '        if *self == *other { Cmp::Equal }', m: 'e'},
        {t: '        else if *self < *other { Cmp::Less }', m: 'e'},
        {t: '        else { Cmp::Greater }', m: 'e'},
        {t: '    }', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: 0, a: 2, b: 2, c: C.violet, until: 's1'}, {at: 's1', a: 4, b: 7, c: C.teal, until: 's2'}]} />
      {S.on(0) && !S.on(codeOut) ? bodyLines.map((l, i) => {
        const len = TRAITLEN[i];
        const x = 100 + 2 + 24.2 + len * 13.2;
        return (
          <React.Fragment key={l}>
            {glow ? <div style={{position: 'absolute', left: x - 6, top: ly(Y0, l) - 16, width: 46, height: 32, borderRadius: 8, border: `2.5px solid ${C.gold}`, boxShadow: `0 0 16px ${C.gold}`}} /> : null}
            {tick(i) ? <div style={{position: 'absolute', left: x + 50, top: ly(Y0, l) - 20, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: M.ok}}>✓</div> : null}
          </React.Fragment>
        );
      }) : null}
      {S.on('9.5s') && !S.on(codeOut) ? <Cap x={100} y={740} at="9.5s" d={20} s={28} c={M.ok} w={1000}>nothing written, everything proved: the solver knows integers</Cap> : null}
      {/* the tree, keys of any type */}
      {S.on('s2') ? <>
        <Tree nodes={nodes} edges={WT_EDGES} />
        {S.on('19.7s') ? <Cap x={1180} y={720} at="19.7s" s={26} c={C.slate} w={620}>{'to the tree, a key is a blank tile'}</Cap> : null}
        {gate > 0 ? <div style={{position: 'absolute', left: (W.n30[0] + W.n70[0]) / 2 - 80, top: W.n30[1] - 26, opacity: gate, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.bg, background: C.blue, borderRadius: 10, padding: '8px 16px', boxShadow: `0 0 20px ${rgba(C.blue, 0.6)}`}}>compare</div> : null}
        {gate > 0 ? <Cap x={1180} y={770} at="21.4s" s={26} c={C.blue} w={620}>only through the trait</Cap> : null}
        <Illus x={1660} y={240} at="s2" />
      </> : null}
      {/* well_formed's first row, u64 form, then generic */}
      {S.on('s3') ? (
        <In at="s3" x={100} y={560} w={1720}>
          <div style={{borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, padding: '18px 24px', fontFamily: MONO, fontSize: 22, whiteSpace: 'pre', color: C.text, lineHeight: 1.6}}>
            <div>
              {paintRust('&&& (forall |elem| ', 'a')}
              {trig > 0 ? <span style={{color: C.gold, fontWeight: 700, display: 'inline-block', maxWidth: 150 * trig, overflow: 'hidden', verticalAlign: 'bottom'}}>#[trigger] </span> : null}
              {paintRust(unf > 0 ? 'Node::<K, V>::optional_as_map(self.left).dom().contains(elem) ==>' : 'Node::<V>::optional_as_map(self.left).dom().contains(elem) ==>', 'b')}
              {unf <= 0 ? <>{' '}<span style={{color: C.gold, fontWeight: 700}}>elem &lt; self.key</span>)</> : null}
            </div>
            {unf > 0 ? <div style={{paddingLeft: 26 * 13.2}}><span style={{color: C.gold, fontWeight: 700, display: 'inline-block', maxWidth: 800 * unf, overflow: 'hidden', verticalAlign: 'bottom'}}>elem.le(self.key) &amp;&amp; elem != self.key</span>)</div> : null}
          </div>
        </In>
      ) : null}
      {S.on('s3') ? <Cap x={100} y={520} at="s3" s={24} c={C.dim}>{unf > 0 ? 'generic K: well-formedness, first row' : 'u64 keys: well-formedness, first row'}</Cap> : null}
      {S.on('32.6s') ? (
        <In at="32.6s" x={100} y={760} w={900}>
          <div style={{borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, padding: '12px 22px', fontFamily: MONO, fontSize: 22, color: C.text, display: 'flex', gap: 20, alignItems: 'center'}}>
            <span>{paintRust('spec fn as_map(self) -> Map<K, V>', 'c')}</span>
            <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, fontStyle: 'italic'}}>unchanged</span>
          </div>
        </In>
      ) : null}
    </>
  );
};
const TRAITLEN = ['    proof fn reflexive(x: Self) '.length, '    proof fn transitive(x: Self, y: Self, z: Self) '.length, '    proof fn antisymmetric(x: Self, y: Self) '.length, '    proof fn total(x: Self, y: Self) '.length];

// ---------------------------------------------------------------- F23 Your turn: the one-line hint, generic
const HINT = 'assert(!Node::<K, V>::optional_as_map(self.right).dom().contains(key));';
/** S8-3 (pause 2): the u64 tree's one-line hint is transplanted into the generic Less branch. */
export const F23: React.FC = () => {
  const S = useS();
  const fly = S.ease('7.5s', 18);
  const grow = S.ease('11.8s', 12);
  const red = S.on('20.9s');
  const GY = 520;
  return (
    <>
      <H color={C.gold}>Your turn: the one-line hint, generic</H>
      <div style={{opacity: 0.45}}>
        <CodeCard x={100} y={240} w={1300} s={22} gut at="3.9s" title="u64 keys: Node::get, left branch" lines={[
          {t: '} else if key < self.key {', m: 'e'},
          {t: '    proof { assert(!Node::<V>::optional_as_map(self.right).dom().contains(key)); }', m: 'p', out: '7.5s'},
          {t: '    Self::get_from_optional(&self.left, key)', m: 'e'},
        ]} />
      </div>
      <CodeCard x={100} y={GY} w={1300} s={22} gut title="generic K: Node::get, Less branch" lines={[
        {t: 'Cmp::Less => {', m: 'e'},
        {t: '    proof {', m: 'p'},
        {t: '        ' + HINT, m: 'p', at: S.at('7.5s') + 16, c: red ? M.bad : undefined},
        {t: '    }', m: 'p'},
        {t: '    Self::get_from_optional(&self.left, key)', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: 's1', a: 2, b: 4, c: C.teal, until: 's2'}, {at: '20.9s', a: 3, b: 3, c: M.bad}]} />
      {fly > 0 && fly < 1 ? (
        <div style={{position: 'absolute', left: lerp(100 + 26 + 14 * 13.2, 100 + 26 + 8 * 13.2, fly), top: lerp(240 + 40 + 11 + 32, GY + 40 + 11 + 2 * 31.9, fly), fontFamily: MONO, fontSize: 22, color: C.teal, whiteSpace: 'pre', background: rgba(C.teal, 0.15), borderRadius: 6}}>{'assert(!Node::<V>::optional_as_map(self.right).dom().contains(key));'}</div>
      ) : null}
      {grow > 0 && !S.on('s2') ? <div style={{position: 'absolute', left: 106, top: GY + 40 + 11 + 1 * 31.9 - 4, width: 1288, height: 3 * 31.9 + 8, borderRadius: 8, border: `3px solid ${C.teal}`, opacity: grow, boxShadow: `0 0 20px ${rgba(C.teal, 0.4)}`}} /> : null}
      <Cap x={100} y={790} at="s1" out="s2" s={30} c={C.text} w={1300}>{'With u64 keys, this one line was the whole proof.'}</Cap>
      <Cap x={100} y={840} at="s1" d={8} out="s2" s={36} c={C.gold} w={1300}>{'With a generic K, does it verify?'}</Cap>
      <Ring x={1760} y={160} />
      <Err x={100} y={790} w={1300} at="20.9s" rows={[
        'error: assertion failed',
        '349 |     ' + HINT,
        '    |            ' + '^'.repeat(62) + ' assertion failed',
      ]} res={[34, 1]} />
      {S.on('s2') ? <Cap x={1440} y={800} at="s2" s={34} c={M.bad}>No.</Cap> : null}
    </>
  );
};

// ---------------------------------------------------------------- F24 Why, and the fix: a lemma call
/** S8-4: two fact cards spark for integers and don't for K; a suppose bubble around the right subtree pops
    when antisymmetric's answer contradicts the comparison. */
export const F24: React.FC = () => {
  const S = useS();
  const tog1 = S.ease('s1', 14) * (1 - S.ease('20.5s', 12));
  const tog2 = S.ease('s2', 14) * (1 - S.ease('s3', 12));
  const tog = Math.max(tog1, tog2);
  const spark = S.on('17.3s') && !S.on('s2') ? S.ease('17.3s', 10) : 0;
  const card = (x: number, k: string, t: string, lab: string) => (
    <In at={k} x={x} y={250} w={620}>
      <div style={{borderRadius: 14, background: '#111318', border: `2px solid ${C.gold}`, padding: '12px 20px'}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.gold}}>{lab}</div>
        <div style={{fontFamily: MONO, fontSize: 24, color: C.text, whiteSpace: 'pre', marginTop: 6}}>{t}</div>
      </div>
    </In>
  );
  const bub = S.ease('27.2s', 14);
  const pop = S.ease('36.3s', 10);
  const W = WT(1500, 560, 150, 95);
  const nodes: TN[] = [
    {id: 'n', k: 'self.key', x: W.n50[0], y: W.n50[1], w: 170, h: 52, s: 22},
    {id: 'l', k: 'left', x: W.n30[0], y: W.n30[1], w: 120, h: 50, s: 22},
    {id: 'r', k: 'right', x: W.n70[0], y: W.n70[1], w: 120, h: 50, s: 22},
  ];
  return (
    <>
      <H color={C.teal}>Why, and the fix: a lemma call</H>
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${200 * tog}px)`}}>{card(100, '3.4s', 'key.le(self.key) && key != self.key', 'from compare')}</div>
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${-200 * tog}px)`}}>{card(1100, '9.4s', 'self.key.le(k) && k != self.key', 'from well-formedness: every k on the right')}</div>
      {spark > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {Array.from({length: 10}, (_, i) => {
            const a = (i / 10) * Math.PI * 2, r1 = 14, r2 = 14 + 50 * spark;
            return <line key={i} x1={920 + Math.cos(a) * r1} y1={320 + Math.sin(a) * r1} x2={920 + Math.cos(a) * r2} y2={320 + Math.sin(a) * r2} stroke={C.gold} strokeWidth={4} opacity={1 - spark * 0.5} />;
          })}
        </svg>
      ) : null}
      {S.on('s1') && !S.on('s2') ? <Cap x={100} y={410} at="s1" s={28} c={C.gold} w={1720} center>{'for integers: ≤ both ways ⇒ equal'}</Cap> : null}
      {S.on('s2') && !S.on('s3') ? <Cap x={100} y={410} at="s2" s={28} c={C.dim} w={1720} center>{'for K: nothing fires. le is just a name'}</Cap> : null}
      {/* the fix */}
      <CodeCard x={100} y={470} w={1120} s={22} gut at="s3" lines={[
        {t: 'Cmp::Less => {', m: 'e'},
        {t: '    proof {', m: 'p'},
        {t: '        if Node::<K, V>::optional_as_map(self.right).dom().contains(key) {', m: 'p'},
        {t: '            TotalOrdered::antisymmetric(self.key, key);', m: 'p'},
        {t: '            assert(false);', m: 'p', c: S.on('38.0s') ? M.ok : undefined},
        {t: '        }', m: 'p'},
        {t: '    }', m: 'p'},
        {t: '    Self::get_from_optional(&self.left, key)', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '27.2s', a: 3, b: 3, c: C.gold, until: '29.5s'}, {at: '29.5s', a: 4, b: 4, c: C.teal, until: '38.0s'}, {at: '38.0s', a: 5, b: 5, c: M.ok}]} />
      {S.on('s3') ? <>
        <Tree nodes={nodes.map(n => ({...n, o: S.lin('s3', 12)}))} edges={[{a: 'n', b: 'l'}, {a: 'n', b: 'r'}]} />
        {bub > 0 && pop < 1 ? (
          <div style={{position: 'absolute', left: W.n70[0] - 130, top: W.n70[1] - 70, width: 260, height: 220, borderRadius: 130, border: `3px dashed ${C.gold}`, background: rgba(C.gold, 0.06), opacity: bub * (1 - pop), transform: `scale(${1 + 0.4 * pop})`}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 136, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold}}>key</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 176, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontStyle: 'italic', color: C.gold}}>suppose</div>
          </div>
        ) : null}
        <Illus x={1600} y={830} at="s3" />
      </> : null}
      {S.on('33.2s') ? <In at="33.2s" x={1260} y={760} from="pop"><span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.bg, background: C.teal, borderRadius: 8, padding: '4px 12px'}}>self.key == key</span></In> : null}
      {S.on('35.4s') ? <In at="35.4s" x={1260} y={820} from="pop"><span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.gold, border: `2px solid ${C.gold}`, borderRadius: 8, padding: '4px 12px'}}>key != self.key</span></In> : null}
      {S.on('36.3s') ? <Cap x={1260} y={880} at="36.3s" s={26} c={C.text} w={560}>contradiction: the key isn't on the right</Cap> : null}
      {S.on('38.0s') ? <ResLine x={100} y={800} v={35} e={0} at="38.0s" /> : null}
      {S.on('42.9s') ? <Cap x={100} y={880} at="42.9s" s={28} c={C.teal} w={1120}>the generic tree calls antisymmetric 10 times</Cap> : null}
    </>
  );
};
