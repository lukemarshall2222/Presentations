// Scenes for section 3: Every operation, stated over the map
import React from 'react';
import {C, M, FONT, MONO, H, In, rgba, useS} from '../kit';
import {CodeCard} from '../verus';
import {Illus} from '../fx';
import {Tree, TN, TE, MapT, MRow, Wire, CCard, Err, Cap, ResLine, lerp, c01, P, WT, WT_EDGES} from '../motifs';

// ---------------------------------------------------------------- F07 Contracts on the map side
/** S3-1: three contract cards; the map line lifts off the card and lays itself under the change it names;
    a find bar finds no node. */
export const F07: React.FC = () => {
  const S = useS();
  const grey = S.ease('13.2s', 12);
  const alg = S.ease('15.8s', 12);
  const g = (t: string): any => ({t, c: 'g', o: 1 - 0.55 * grey});
  const s = (t: string): any => ({t, c: 's', glow: alg * (S.on('s1') ? 0 : 1)});
  const split = S.ease('s1', 20);
  const W = WT(1080, 360, 150, 110);
  const add40 = S.sp('19.8s');
  const ghost70 = S.on('28.2s');
  const nodes: TN[] = [
    {id: '50', k: '50', v: 'v', x: W.n50[0], y: W.n50[1], o: split},
    {id: '30', k: '30', v: 'v', x: W.n30[0], y: W.n30[1], o: split},
    {id: '70', k: '70', v: 'v', x: W.n70[0], y: W.n70[1], o: split, ghost: ghost70, c: ghost70 ? M.bad : undefined},
    {id: '40', k: '40', v: 'v', x: W.n40[0], y: W.n40[1] - (1 - add40) * 30, o: S.on('19.8s') ? Math.min(1, add40 * 1.5) : 0, glow: S.on('19.8s') && !S.on('s2') ? rgba(C.gold, 0.6) : undefined},
  ];
  const edges: TE[] = [{a: '50', b: '30'}, {a: '50', b: '70', o: ghost70 ? 0.35 : 1, dash: ghost70}, {a: '30', b: '40'}];
  const fly1 = S.ease('25.0s', 18), fly2 = S.ease('30.2s', 18);
  const rows: MRow[] = [
    {k: '30'}, {k: '40', p: S.ease('22.8s', 14), glow: S.on('22.8s') && !S.on('s2') ? 1 : 0},
    {bar: 'old(self)@.insert(key, value)', p: fly1 >= 1 ? 1 : 0},
    {k: '50'}, {k: '70', strike: S.ease('28.9s', 12), o: S.on('28.9s') ? 0.6 : 1},
    {bar: 'old(self)@.remove(key)', p: fly2 >= 1 ? 1 : 0},
  ];
  const find = S.ease('s3', 14);
  const typed = Math.round(4 * S.lin('34.8s', 10));
  return (
    <>
      <H color={C.violet}>Contracts on the map side</H>
      <CCard x={100} y={260} w={680} s={22} sig="pub fn new() -> (tree_map: Self)" hideReq
        ens={[g('tree_map.well_formed(),'), s('tree_map@ == Map::<u64, V>::empty(),')]} />
      <CCard x={100} y={470} w={680} s={22} d={6} sig="pub fn insert(&mut self, key: u64, value: V)"
        req={[g('old(self).well_formed(),')]} ens={[g('final(self).well_formed(),'), s('final(self)@ == old(self)@.insert(key, value),')]} />
      <CCard x={100} y={730} w={680} s={22} d={12} sig="pub fn delete(&mut self, key: u64)"
        req={[g('old(self).well_formed(),')]} ens={[g('final(self).well_formed(),'), s('final(self)@ == old(self)@.remove(key),')]} />
      {S.on('13.2s') && !S.on('s1') ? <Cap x={820} y={560} at="13.2s" s={28} c={P.grey} w={500}>the grey pair: well-formedness</Cap> : null}
      {S.on('15.8s') && !S.on('s1') ? <Cap x={820} y={620} at="15.8s" s={28} c={P.map} w={500}>one line of map algebra each</Cap> : null}
      {/* split screen */}
      {S.on('s1') ? <>
        <Tree nodes={nodes} edges={edges} />
        <Wire x1={1230} y1={300} x2={1390} y2={300} p={split} />
        <div style={{position: 'absolute', left: 1400, top: 240, width: 440, opacity: split}}>
          <MapT x={0} y={0} w={440} s={26} rh={50} title="tree_map@" rows={rows} />
        </div>
        {S.on('19.8s') && !S.on('s2') ? <Cap x={880} y={640} at="19.8s" s={26} c={C.gold}>insert(40, v)</Cap> : null}
        {S.on('s2') ? <Cap x={880} y={640} at="s2" s={26} c={C.gold}>delete(70)</Cap> : null}
      </> : null}
      {/* the lines lift off the cards */}
      {fly1 > 0 && fly1 < 1 ? <div style={{position: 'absolute', left: lerp(150, 1412, fly1), top: lerp(650, 395, fly1), fontFamily: MONO, fontSize: 22, fontWeight: 700, color: P.map, background: rgba(P.map, 0.22), border: `2px solid ${P.map}`, borderRadius: 8, padding: '4px 12px', whiteSpace: 'nowrap'}}>old(self)@.insert(key, value)</div> : null}
      {fly2 > 0 && fly2 < 1 ? <div style={{position: 'absolute', left: lerp(150, 1412, fly2), top: lerp(910, 545, fly2), fontFamily: MONO, fontSize: 22, fontWeight: 700, color: P.map, background: rgba(P.map, 0.22), border: `2px solid ${P.map}`, borderRadius: 8, padding: '4px 12px', whiteSpace: 'nowrap'}}>old(self)@.remove(key)</div> : null}
      {/* find bar */}
      {find > 0 ? (
        <div style={{position: 'absolute', left: 900, top: 740 - 20 * (1 - find), opacity: find, display: 'flex', alignItems: 'center', gap: 16, background: '#0b0c10', border: `2px solid ${C.gold}`, borderRadius: 10, padding: '8px 16px', boxShadow: '0 10px 30px rgba(0,0,0,0.6)'}}>
          <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>find</span>
          <span style={{fontFamily: MONO, fontSize: 26, color: C.text, minWidth: 90, borderBottom: `2px solid ${C.line}`}}>{'node'.slice(0, typed)}</span>
          {S.on('36.3s') ? <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.gold}}>0 matches</span> : null}
        </div>
      ) : null}
      <Illus x={1660} y={196} at="s3" />
    </>
  );
};

// ---------------------------------------------------------------- F08 The proof is a hint
const NB = '\u00a0';
const BODY = (outK: string | undefined, inK: string | undefined) => {
  const a = (t: string) => ({t, m: 'p' as const, out: outK, at: inK, c: undefined});
  return [
    {t: 'if key == self.key {', m: 'e' as const},
    {t: '    self.value = value;', m: 'e' as const},
    a('    assert(!Node::<V>::optional_as_map(self.left).dom().contains(key));'),
    a('    assert(!Node::<V>::optional_as_map(self.right).dom().contains(key));'),
    {t: '} else if key < self.key {', m: 'e' as const},
    {t: '    Self::insert_into_optional(&mut self.left, key, value);', m: 'e' as const},
    a('    assert(!Node::<V>::optional_as_map(self.right).dom().contains(key));'),
    {t: '} else {', m: 'e' as const},
    {t: '    Self::insert_into_optional(&mut self.right, key, value);', m: 'e' as const},
    a('    assert(!Node::<V>::optional_as_map(self.left).dom().contains(key));'),
    {t: '}', m: 'e' as const},
  ];
};
/** S3-2: two transparent sheets, the right subtree's map on top: a key on the right would hide the insert;
    well-formedness says it can't be there. */
export const F08: React.FC = () => {
  const S = useS();
  const back = S.on('s3');
  const sheets = S.ease('s2', 18);
  const top = S.ease('17.8s', 16);
  const own = S.ease('18.8s', 12);
  const ins = S.ease('20.2s', 12);
  const sup = S.ease('22.3s', 12);
  const win = S.on('25.5s');
  const big = S.ease('31.0s', 12);
  const off = S.ease('34.7s', 18);
  const SX = 1260, SY = 300;
  const row = (y: number, t: React.ReactNode, o: number, dash?: boolean, bg?: string, x = 0) => (
    <div style={{position: 'absolute', left: SX + 30 + x, top: y, width: 420, height: 50, opacity: o, borderRadius: 8, border: dash ? `2.5px dashed ${C.gold}` : `2px solid ${rgba(P.map, 0.7)}`, background: bg, display: 'flex', alignItems: 'center', paddingLeft: 16, boxSizing: 'border-box', fontFamily: MONO, fontSize: 26, color: C.text, whiteSpace: 'nowrap'}}>{t}</div>
  );
  return (
    <>
      <H color={C.teal}>The proof is a hint</H>
      <CodeCard x={100} y={250} w={1100} s={22} gut lines={back ? BODY(undefined, 's3') : BODY('s1', undefined)}
        hl={[{at: '4.2s', a: 3, b: 10, c: C.teal, until: 's1'}, {at: '41.0s', a: 7, b: 7, c: C.gold}]} />
      <Err x={100} y={700} w={1100} at="11.2s" out="s3" rows={[
        'error: postcondition not satisfied',
        '115 |     final(self).as_map() =~= old(self).as_map().insert(key, value),',
        '    |     ' + '^'.repeat(62),
        '    |     ' + ' '.repeat(37) + 'failed this postcondition',
      ]} res={[19, 1]} />
      {back ? <ResLine x={100} y={720} v={20} e={0} at="s3" d={0} /> : null}
      {back ? <Cap x={100} y={800} at="s3" d={10} s={28} c={C.text} w={1100}>{'the solver could work it out; it just didn\'t know to look'}</Cap> : null}
      {S.on('41.0s') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M1130,${250 + 13 + 6.5 * 31.9} l40,0`} stroke={C.gold} strokeWidth={5} opacity={S.lin('41.0s', 8)} />
          <polygon points="1186,0 1170,-9 1170,9" transform={`translate(0 ${250 + 13 + 6.5 * 31.9})`} fill={C.gold} opacity={S.lin('41.0s', 8)} />
        </svg>
      ) : null}
      {/* the sheets */}
      {sheets > 0 ? (
        <div style={{opacity: sheets}}>
          <div style={{position: 'absolute', left: SX, top: SY + 40, width: 500, height: 290, borderRadius: 14, background: rgba('#20263a', 0.95), border: `2px solid ${rgba(C.blue, 0.6)}`}} />
          <div style={{position: 'absolute', left: SX + 18, top: SY + 280, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.blue}}>left subtree's map</div>
          {row(SY + 150, <>key{NB}<span style={{color: P.map}}>⇒</span>{NB}<span style={{color: C.green, fontWeight: 700}}>new</span></>, ins, false, rgba(C.green, 0.12))}
          {top > 0 ? <>
            <div style={{position: 'absolute', left: SX + 40, top: SY - 10 + 30 * (1 - top), width: 500, height: 230, opacity: top, borderRadius: 14, background: rgba('#2c2346', 0.5), border: `2px solid ${rgba(P.map, 0.8)}`}} />
            <div style={{position: 'absolute', left: SX + 40, top: SY - 50, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: P.map, opacity: top}}>right subtree's map, laid on top</div>
            {big > 0 ? <div style={{position: 'absolute', left: SX + 270, top: SY + 6, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold, opacity: big}}>{'keys > this node\'s'}</div> : null}
          </> : null}
          {own > 0 ? row(SY + 345, <>self.key{NB}<span style={{color: P.map}}>⇒</span>{NB}self.value</>, own, false, rgba('#16181d', 0.95), 0) : null}
          {own > 0 ? <div style={{position: 'absolute', left: SX + 470, top: SY + 355, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, opacity: own}}>own row</div> : null}
          {sup > 0 && off < 1 ? row(SY + 150, <>key{NB}<span style={{color: P.map}}>⇒</span>{NB}<span style={{color: C.gold, fontWeight: 700}}>old</span><span style={{fontFamily: FONT, fontSize: 22, color: C.gold, fontStyle: 'italic', marginLeft: 16}}>suppose</span></>, sup * (1 - off), true, win ? '#2c2346' : rgba('#2c2346', 0.4), 400 * off * off) : null}
          {win && off < 0.5 ? <Cap x={SX} y={SY + 420} at="25.5s" s={26} c={C.gold} w={560}>from above, the insert is invisible</Cap> : null}
          {off > 0 ? <Cap x={SX} y={SY + 420} at="34.7s" s={26} c={C.green} w={560}>key is smaller: it isn't there</Cap> : null}
          <Illus x={SX} y={SY + 480} />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F09 Delete, three ways
const Panel: React.FC<{x: number; t: string; children?: React.ReactNode}> = ({x, t, children}) => (
  <div style={{position: 'absolute', left: x, top: 240, width: 560, height: 390}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: rgba(C.panel, 0.7), border: `2px solid ${C.line}`}} />
    <div style={{position: 'absolute', left: 22, top: 14, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.text}}>{t}</div>
  </div>
);
/** S3-3: three case panels; the helper's walk, left once then right; 40 climbs; three promises as tick-boxes;
    the bug back in, and the box goes red. */
export const F09: React.FC = () => {
  const S = useS();
  const sm = {w: 110, h: 50, s: 24};
  // panel 1: no left child
  const p1 = S.ease('s1', 20), p2 = S.ease('s2', 20);
  const n1: TN[] = [
    {id: 'd', k: 'd', x: 380, y: 380, o: 1 - p1, c: C.gold, glow: rgba(C.gold, 0.4), ...sm},
    {id: 'r', k: 'r', v: 'v', x: lerp(470, 380, p1), y: lerp(500, 380, p1), ...sm},
  ];
  const n2: TN[] = [
    {id: 'd', k: 'd', x: 970, y: 380, o: 1 - p2, c: C.gold, glow: rgba(C.gold, 0.4), ...sm},
    {id: 'l', k: 'l', v: 'v', x: lerp(880, 970, p2), y: lerp(500, 380, p2), ...sm},
  ];
  // panel 3: the working tree, delete 50
  const W = WT(1560, 350, 130, 82);
  const walk1 = S.ease('15.7s', 12), walk2 = S.ease('16.6s', 12);
  const climb = S.ease('21.6s', 22);
  const rehook = S.ease('21.6s', 16, 16);
  const pos40 = (() => {
    const q = climb; const [x0, y0] = W.n40, [x1, y1] = W.n50;
    return [lerp(x0, x1, q) + 60 * Math.sin(q * Math.PI), lerp(y0, y1, q)];
  })();
  const pos35 = [lerp(W.n35[0], W.n40[0], rehook), lerp(W.n35[1], W.n40[1], rehook)];
  const n3: TN[] = [
    {id: '50', k: '50', v: 'v', x: W.n50[0], y: W.n50[1], o: S.on('21.6s') ? 1 - climb : 1, c: C.gold, glow: rgba(C.gold, 0.4), ...sm},
    {id: '30', k: '30', v: 'v', x: W.n30[0], y: W.n30[1], ...sm},
    {id: '70', k: '70', v: 'v', x: W.n70[0], y: W.n70[1], ...sm},
    {id: '40', k: '40', v: 'v', x: pos40[0], y: pos40[1], glow: S.on('21.6s') ? rgba(C.gold, 0.5) : undefined, ...sm},
    {id: '35', k: '35', v: 'v', x: pos35[0], y: pos35[1], kc: S.on('39.8s') ? M.bad : undefined, ...sm},
  ];
  const e3: TE[] = climb < 0.05
    ? [...WT_EDGES]
    : [{a: '30', b: '35', o: rehook}, {a: '40', b: '30', o: c01(climb * 2 - 1)}, {a: '40', b: '70', o: c01(climb * 2 - 1)}, {a: '50', b: '30', o: 1 - climb}, {a: '50', b: '70', o: 1 - climb}];
  const bugO = S.on('s5');
  const tick = (i: number, k: string, t: string) => {
    const on = S.on(k), red = i === 0 && S.on('36.7s');
    const sp = S.sp(k);
    return (
      <div key={i} style={{position: 'absolute', left: 640, top: 690 + i * 80, display: 'flex', alignItems: 'center', gap: 20, opacity: on ? Math.min(1, sp * 1.5) : 0}}>
        <div style={{width: 46, height: 46, borderRadius: 8, border: `3px solid ${red ? M.bad : M.ok}`, background: rgba(red ? M.bad : M.ok, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: red ? M.bad : M.ok}}>{red ? '✗' : '✓'}</div>
        <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: red ? M.bad : C.text}}>{t}</span>
        {red ? <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: M.bad, marginLeft: 16}}>error: postcondition not satisfied</span> : null}
      </div>
    );
  };
  const walkPath = `M${W.n50[0]},${W.n50[1] + 25} L${W.n30[0]},${W.n30[1] - 25}`;
  return (
    <>
      <H color={C.blue}>Delete, three ways</H>
      <Panel x={100} t="no left child" />
      <Panel x={690} t="no right child" />
      <Panel x={1280} t="two children" />
      <Tree nodes={n1} edges={[{a: 'd', b: 'r', o: 1 - p1}]} />
      <Tree nodes={n2} edges={[{a: 'd', b: 'l', o: 1 - p2}]} />
      <Tree nodes={n3} edges={e3} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {walk1 > 0 ? <path d={walkPath} stroke={C.gold} strokeWidth={4} strokeDasharray="3 9" strokeLinecap="round" fill="none" opacity={1 - climb} /> : null}
        {walk2 > 0 ? <path d={`M${W.n30[0]},${W.n30[1] + 25} L${lerp(W.n30[0], W.n40[0], walk2)},${lerp(W.n30[1] + 25, W.n40[1] - 25, walk2)}`} stroke={C.gold} strokeWidth={4} strokeDasharray="3 9" strokeLinecap="round" fill="none" opacity={1 - climb} /> : null}
      </svg>
      {S.on('15.7s') && !S.on('21.6s') ? <Cap x={1300} y={570} at="15.7s" s={24} c={C.gold}>left once, then right while there is a right child</Cap> : null}
      {S.on('21.6s') ? <Cap x={1300} y={570} at="21.6s" s={24} c={C.gold}>the largest key on the left climbs</Cap> : null}
      <Illus x={1660} y={256} at="s3" />
      {/* map and the three promises */}
      {S.on('s4') ? <>
        <MapT x={100} y={660} w={460} s={26} rh={46} title="the subtree's map, after" rows={[
          {k: '30'}, {k: '35', dash: S.on('39.8s'), red: S.on('39.8s') ? 1 : 0}, {k: '40'}, {k: '70'},
        ]} />
        {tick(0, '26.9s', 'one row removed')}
        {tick(1, '28.8s', 'it was there, with this value')}
        {tick(2, '32.4s', 'it was the largest')}
      </> : null}
      {bugO ? <In at="s5" x={1400} y={940} from="fade"><span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: M.bad, background: '#0b0c10', border: `2px solid ${M.bad}`, borderRadius: 8, padding: '6px 14px'}}>*node = None;</span></In> : null}
      {S.on('39.8s') ? <Cap x={640} y={940} at="39.8s" s={26} c={M.bad}>lose a subtree, and a key vanishes from the map</Cap> : null}
    </>
  );
};

// ---------------------------------------------------------------- F10 get, and returns
/** S3-4: `ensures result == e` contracts into `returns e`; a lookup pointer runs down the key column for
    40 (a row) and 45 (a gap); removing the hint turns the returns line red. */
export const F10: React.FC = () => {
  const S = useS();
  const morph = S.ease('9.4s', 18);
  const settle = S.ease('9.4s', 16, 18);
  const ptr = S.on('s3') ? S.ease('s3', 30) : S.ease('s2', 30);
  const keys = ['30', '35', '40', '50', '70'];
  const MY = 330, RH = 54;
  const rowY = (i: number) => MY + 50 + i * RH + RH / 2;
  const target = S.on('s3') ? (rowY(2) + rowY(3)) / 2 : rowY(2);
  const py = lerp(rowY(0) - 40, target, ptr);
  const red = '31.2s';
  return (
    <>
      <H color={C.violet}>get, and returns</H>
      <CCard x={100} y={250} w={1060} s={22} sig="pub fn get(&self, key: u64) -> Option<&V>" ensKw={S.on('9.4s', 30) ? 'returns' : ' '}
        req={[{t: 'self.well_formed(),', c: 'g'}]}
        ens={[{t: '(if self@.dom().contains(key) { Some(&self@[key]) } else { None }),', c: 's', red}]} />
      {S.on('s1') && settle < 1 ? (
        <div style={{position: 'absolute', left: lerp(620, 130, settle), top: lerp(500, 355, settle), opacity: S.lin('s1', 10) * (1 - settle), whiteSpace: 'nowrap', fontFamily: MONO, fontSize: lerp(34, 22, settle), fontWeight: 700}}>
          <span style={{color: C.teal, display: 'inline-block', opacity: 1 - morph, maxWidth: (1 - morph) * 200, overflow: 'hidden', verticalAlign: 'bottom'}}>ensures&nbsp;</span>
          <span style={{color: C.text, display: 'inline-block', opacity: 1 - morph, maxWidth: (1 - morph) * 300, overflow: 'hidden', verticalAlign: 'bottom'}}>result ==&nbsp;</span>
          <span style={{color: C.teal, display: 'inline-block', opacity: morph, maxWidth: morph * 200, overflow: 'hidden', verticalAlign: 'bottom'}}>returns&nbsp;</span>
          <span style={{color: C.violet}}>e</span>
        </div>
      ) : null}
      {S.on('s1') && !S.on('s2') ? <Cap x={100} y={560} at="s1" d={20} s={26} c={C.dim} w={1060}>{'when the result has no name: a reference to the value if the key is in the map, otherwise None'}</Cap> : null}
      {/* the map and the lookup pointer */}
      <MapT x={1320} y={MY} w={420} s={26} rh={RH} title="self@" rows={keys.map((k, i) => ({k, glow: S.on('17.4s') && !S.on('s3') && i === 2 ? 1 : 0}))} />
      {S.on('s2') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <polygon points="0,0 -26,-14 -26,14" fill={C.gold} transform={`translate(1316 ${py})`} />
          <text x={1260} y={py + 9} textAnchor="end" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.gold}>{S.on('s3') ? 'get(45)' : 'get(40)'}</text>
        </svg>
      ) : null}
      {S.on('18.5s') && !S.on('s3') ? <In at="18.5s" x={1500} y={rowY(2) - 22} from="left"><span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.bg, background: M.ok, borderRadius: 8, padding: '4px 12px'}}>{'Some(&…)'}</span></In> : null}
      {S.on('20.9s') && S.on('s3') ? <div style={{position: 'absolute', left: 1330, top: target - 3, width: 400, height: 6, background: rgba(C.gold, 0.7), borderRadius: 3}} /> : null}
      {S.on('22.0s') ? <In at="22.0s" x={1500} y={target + 12} from="left"><span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, background: C.panel2, border: `2px solid ${C.line}`, borderRadius: 8, padding: '4px 12px'}}>None</span></In> : null}
      {/* Node::get's left branch */}
      <CodeCard x={100} y={640} w={1160} s={22} gut at="s4" title="Node::get" lines={[
        {t: '} else if key < self.key {', m: 'e'},
        {t: '    proof { assert(!Node::<V>::optional_as_map(self.right).dom().contains(key)); }', m: 'p', out: '28.3s'},
        {t: '    Self::get_from_optional(&self.left, key)', m: 'e'},
        {t: '} else {', m: 'e'},
      ]} hl={[{at: 's4', a: 2, b: 2, c: C.teal, until: '28.3s'}]} />
      <Err x={100} y={860} w={1160} at={red} rows={['error: postcondition not satisfied']} res={[19, 1]} />
      {S.on(red) ? <Cap x={1320} y={870} at={red} d={6} s={26} c={C.dim} w={500}>same hint, same reason: the key can only be on one side</Cap> : null}
    </>
  );
};
