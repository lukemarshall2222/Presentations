// Scenes for section 2: A tree, and the map it stands for
import React from 'react';
import {C, M, FONT, MONO, H, In, rgba, useS} from '../kit';
import {CodeCard} from '../verus';
import {Illus} from '../fx';
import {Tree, TN, TE, NodeG, MapT, Wire, Boundary, Cap, lerp, c01, P, WT, WT_EDGES} from '../motifs';

const KEYS = ['50', '30', '70', '40', '35'];

// ---------------------------------------------------------------- F04 The shape
/** S2-1: the node glyph is built from its fields; nodes hook together under a TreeMap box; the module
    boundary leaves only TreeMap public; two empty frames open for the next two slides. */
export const F04: React.FC = () => {
  const S = useS();
  const toTree = S.ease('s1', 24);
  const W = WT(1330, 600, 200, 100);
  // glyph: built big at (1330, 340), then shrinks into the root
  const gx = lerp(1330, W.n50[0], toTree), gy = lerp(360, W.n50[1], toTree), gs = lerp(1.7, 1, toTree);
  const keyP = S.ease('2.8s', 10), valP = S.ease('3.7s', 10), hookP = S.ease('5.4s', 12);
  const empty = S.on('11.1s') && !S.on('12.7s') ? S.ease('11.1s', 10) * (1 - S.ease('12.3s', 10)) : 0;
  const ty = 70 * empty;
  const hookOrder = ['30', '70', '40', '35'];
  const nodes: TN[] = KEYS.map(k => {
    const [x, y] = W['n' + k];
    if (k === '50') return {id: k, k: '50', v: 'v', x, y: y + ty, o: toTree > 0 ? 1 - 0.75 * empty : 0};
    const i = hookOrder.indexOf(k);
    const p = S.sp('s1', 14 + i * 9);
    return {id: k, k, v: 'v', x, y: y + ty - (1 - p) * 40, o: S.on('s1', 14 + i * 9) ? Math.min(1, p * 1.5) * (1 - 0.75 * empty) : 0};
  });
  const boxIn = S.sp('s1', 4);
  const bound = S.ease('s2', 24);
  const pub = S.ease('14.6s', 14);
  const frames = S.ease('s3', 18);
  return (
    <>
      <H color={C.blue}>The shape</H>
      <CodeCard x={100} y={250} w={760} s={24} lines={[
        {t: 'struct Node<V> {', dim: '16.9s'},
        {t: '    key: u64,', dim: '16.9s'},
        {t: '    value: V,', dim: '16.9s'},
        {t: '    left: Option<Box<Node<V>>>,', dim: '16.9s'},
        {t: '    right: Option<Box<Node<V>>>,', dim: '16.9s'},
        {t: '}', dim: '16.9s'},
        '',
        'pub struct TreeMap<V> {',
        '    root: Option<Box<Node<V>>>,',
        '}',
      ]} hl={[{at: '2.8s', a: 2, b: 2, until: '3.7s'}, {at: '3.7s', a: 3, b: 3, until: '5.4s'}, {at: '5.4s', a: 4, b: 5, until: 's1'}, {at: 's1', a: 8, b: 10, until: 's2'}]} />
      {/* the glyph, before it joins the tree */}
      {toTree < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - toTree}}>
          <div style={{position: 'absolute', left: gx - 70 * gs, top: gy - 30 * gs, width: 140 * gs, height: 60 * gs, display: 'flex', borderRadius: 14, border: `3px solid ${rgba(P.tree, 0.4 + 0.55 * Math.max(keyP, valP))}`, background: rgba(P.tree, 0.12), overflow: 'hidden'}}>
            <div style={{flex: 1.15, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28 * gs, color: C.text, opacity: keyP}}>key</div>
            <div style={{width: 3, background: rgba(P.tree, 0.8 * valP)}} />
            <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 24 * gs, color: C.dim, opacity: valP}}>value</div>
          </div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {[-1, 1].map(sd => (
              <g key={sd} opacity={hookP}>
                <path d={`M${gx + sd * 60},${gy + 30 * gs} l${sd * 40 * hookP},${70 * hookP} q${sd * 6},16 ${-sd * 12},14`} fill="none" stroke={P.tree} strokeWidth={4} strokeLinecap="round" />
              </g>
            ))}
          </svg>
          {[-1, 1].map(sd => <div key={sd} style={{position: 'absolute', left: gx + sd * 150 - 70, top: gy + 30 * gs + 74, width: 140, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold, opacity: hookP}}>{sd < 0 ? 'left' : 'right'}: Option</div>)}
          <div style={{position: 'absolute', left: 1330 - 300, top: 220, width: 600, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, opacity: hookP}}>no separate leaves: every node has both</div>
        </div>
      ) : null}
      {/* TreeMap box with its root hook */}
      {S.on('s1', 4) ? (
        <div style={{opacity: Math.min(1, boxIn * 1.5)}}>
          <div style={{position: 'absolute', left: 1330 - 110, top: 450 - (1 - boxIn) * 60, width: 220, height: 64, borderRadius: 12, background: rgba(C.gold, 0.1 + 0.2 * pub), border: `3px solid ${pub > 0 ? C.gold : C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: pub > 0 ? C.gold : C.text}}>TreeMap</div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={1330} y1={514} x2={1330} y2={empty > 0.3 ? 548 : 566} stroke={P.tree} strokeWidth={4} />
          </svg>
          <div style={{position: 'absolute', left: 1350, top: 520, fontFamily: MONO, fontSize: 24, color: C.dim}}>root</div>
          {empty > 0.3 ? <div style={{position: 'absolute', left: 1290, top: 552, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.gold, background: C.bg, padding: '0 6px', opacity: c01((empty - 0.3) * 3)}}>None</div> : null}
        </div>
      ) : null}
      {toTree > 0 ? <Tree nodes={nodes} edges={WT_EDGES} /> : null}
      {S.on('11.1s') && !S.on('13.3s') ? <Cap x={1460} y={460} at="11.1s" out="12.9s" s={26} c={C.dim}>empty tree: no root</Cap> : null}
      {/* the module boundary */}
      {bound > 0 ? <div style={{opacity: 1 - frames * 0.6}}><Boundary x={70} y={235} w={1780} h={760} p={bound} label="module" /></div> : null}
      {pub > 0 ? (
        <div style={{position: 'absolute', left: 1180, top: 213 - 30 * pub, opacity: pub * (1 - frames)}}>
          <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.bg, background: C.gold, padding: '4px 16px', borderRadius: 10}}>pub struct TreeMap</span>
          <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.gold, marginLeft: 16}}>public</span>
        </div>
      ) : null}
      {S.on('16.9s') ? <Cap x={110} y={830} at="16.9s" s={26} c={C.dim}>{'root and Node: implementation details'}</Cap> : null}
      {/* two empty frames for the next two slides */}
      {frames > 0 ? [['what it means?', '26.2s', 1130], ['a search tree?', '27.8s', 1600]].map(([t, k, x]) => (
        <div key={t as string} style={{position: 'absolute', left: (x as number) - 210, top: 250, width: 420, height: 150 * frames, borderRadius: 16, border: `3px dashed ${rgba(C.gold, 0.8)}`, background: rgba(C.gold, 0.05), overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.gold, opacity: S.lin(k as string, 10)}}>{t}</div>
        </div>
      )) : null}
    </>
  );
};

// ---------------------------------------------------------------- F05 The view: a tree is a map
const Mini: React.FC<{x: number; y: number; rows: string[]; o?: number; dash?: boolean; w?: number; top?: boolean}> = ({x, y, rows, o = 1, dash, w = 150, top}) => {
  if (o <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y - (rows.length * 32 + 12) / 2, width: w, opacity: o, borderRadius: 10, background: top ? rgba('#2a2440', 0.97) : rgba('#1d1a2c', 0.95), border: `2.5px ${dash ? 'dashed' : 'solid'} ${rgba(P.map, 0.85)}`, padding: '6px 0', boxShadow: '0 8px 22px rgba(0,0,0,0.4)'}}>
      {rows.length ? rows.map(r => <div key={r} style={{fontFamily: MONO, fontSize: 24, lineHeight: '32px', color: C.text, paddingLeft: 14, whiteSpace: 'nowrap'}}>{r} <span style={{color: P.map}}>⇒</span> v</div>)
        : <div style={{fontFamily: MONO, fontSize: 24, lineHeight: '32px', color: C.dim, paddingLeft: 14}}>{'{ }'}</div>}
    </div>
  );
};
/** S2-2: tables well up at the leaves and flow up the Box arrows like streams, merging at each node, and
    run out across the @ wire into the map; as_map is public but closed. */
export const F05: React.FC = () => {
  const S = useS();
  const W = WT(600, 330, 190, 105);
  const nodes: TN[] = KEYS.map(k => ({id: k, k, v: 'v', x: W['n' + k][0], y: W['n' + k][1]}));
  const L = (n: string) => [W[n][0] - 70 - 160, W[n][1]] as [number, number]; // table on a node's left
  const R = (n: string) => [W[n][0] + 82, W[n][1]] as [number, number];
  const mv = (a: [number, number], b: [number, number], p: number) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  // leaves
  const leaf = S.ease('s1', 14);
  const up35 = S.ease('13.8s', 16);           // 35's table flows up to 40
  const r40 = S.ease('16.5s', 12);             // 40's right stream (empty) runs in over it
  const own40 = S.ease('17.4s', 10);
  const up40 = S.ease('18.0s', 12);            // at 30, the same, faster
  const own30 = S.ease('18.6s', 8);
  const root = S.ease('s3', 18);
  const run = (k: string) => S.ease(k, 10);
  const p35 = mv(L('n35'), L('n40'), up35);
  const p40 = mv(L('n40'), L('n30'), up40);
  const p30 = mv(L('n30'), [W.n50[0] - 260, W.n50[1] - 30], root);
  const p70 = mv(R('n70'), [W.n50[0] - 260, W.n50[1] - 30], root);
  const rowKeys: [string, string][] = [['30', '22.4s'], ['35', '23.0s'], ['40', '24.0s'], ['50', '24.6s'], ['70', '25.4s']];
  const inPanel = S.on('22.4s');
  const s4 = S.ease('s4', 16);
  const frame = S.ease('40.2s', 16);
  const cur = S.ease('35.0s', 20);
  return (
    <>
      <H color={C.violet}>The view: a tree is a map</H>
      <Tree nodes={nodes} edges={WT_EDGES} />
      {/* streams */}
      {!S.on('s3') || root < 1 ? <>
        {up35 < 1 ? <Mini x={p35[0]} y={p35[1]} rows={['35']} o={leaf} /> : null}
        {S.on('13.8s') && up40 < 1 ? <>
          {up35 >= 1 ? <Mini x={L('n40')[0]} y={L('n40')[1] + 10} rows={own40 > 0.5 ? ['35', '40'] : ['35']} /> : null}
          {r40 > 0 && own40 < 0.5 ? <Mini x={L('n40')[0] + 14} y={L('n40')[1] - 30 + 20 * r40} rows={[]} dash o={r40} top /> : null}
        </> : null}
        {S.on('18.0s') ? <>
          {up40 > 0 ? <Mini x={own30 > 0.5 ? p30[0] : p40[0]} y={own30 > 0.5 ? p30[1] : p40[1]} rows={own30 > 0.5 ? ['30', '35', '40'] : ['35', '40']} o={1 - (inPanel ? 1 : 0)} /> : null}
        </> : null}
        <Mini x={p70[0]} y={p70[1]} rows={['70']} o={leaf * (inPanel ? 0 : 1)} />
      </> : null}
      {S.on('s3') && !inPanel ? <Mini x={W.n50[0] - 260} y={W.n50[1] - 30} rows={['30', '35', '40', '50', '70']} o={c01((root - 0.9) * 10)} /> : null}
      {S.on('12.6s') && !S.on('s3') ? <Cap x={100} y={880} at="12.6s" s={26} c={C.dim}>{'left map, right map laid over it (right wins a clash), then its own row'}</Cap> : null}
      <Wire x1={W.n50[0] + 72} y1={W.n50[1]} x2={1250} y2={W.n50[1]} p={S.ease('s3', 16, 20)} lit={S.on('29.5s') ? S.lin('29.5s', 8) : 0} />
      <div style={{position: 'absolute', left: 1260, top: 250, fontFamily: FONT, fontSize: 28, fontWeight: 800, letterSpacing: 2, color: P.map}}>THE MAP</div>
      <MapT x={1260} y={292} w={460} title="tree_map@" frame={frame} rows={rowKeys.map(([k, t]) => ({k, v: 'v', p: inPanel ? run(t) : 0}))} empty={inPanel ? undefined : ' '} />
      {/* code */}
      <CodeCard x={100} y={740} w={1040} s={22} gut out="s4" lines={[
        {t: 'spec fn as_map(self) -> Map<u64, V>', m: 's'},
        {t: '    decreases self,', m: 's'},
        {t: '{', m: 's'},
        {t: '    Node::<V>::optional_as_map(self.left)', m: 's'},
        {t: '      .union_prefer_right(Node::<V>::optional_as_map(self.right))', m: 's'},
        {t: '      .insert(self.key, self.value)', m: 's'},
        {t: '}', m: 's'},
      ]} hl={[{at: '13.8s', a: 4, b: 4, until: '16.5s'}, {at: '16.5s', a: 5, b: 5, until: '17.4s'}, {at: '17.4s', a: 6, b: 6, until: 's3'}]} />
      {S.on('s4') ? (
        <In at="s4" d={4} x={100} y={760} w={1040}>
          <div style={{borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, padding: '16px 26px', boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
            <div style={{fontFamily: MONO, fontSize: 26, whiteSpace: 'pre', color: C.text}}>
              <span style={{color: '#d6a8e8'}}>pub </span><span style={{color: M.sp, fontWeight: 700}}>closed spec </span><span style={{color: '#d6a8e8'}}>fn </span><span style={{color: C.gold, fontWeight: 700, background: rgba(C.gold, 0.15 * s4)}}>as_map</span>(self) -&gt; Map&lt;u64, V&gt; {'{'}
            </div>
            <div style={{position: 'relative', height: 44, margin: '6px 0 6px 52px'}}>
              <div style={{fontFamily: MONO, fontSize: 26, color: C.text, whiteSpace: 'pre'}}>Node::&lt;V&gt;::optional_as_map(self.root)</div>
              <div style={{position: 'absolute', left: -8, top: 0, width: 600, height: 40, borderRadius: 6, background: '#05060a', border: `2px solid ${C.line}`}} />
              <div style={{position: 'absolute', left: 620, top: 4, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>body: closed</div>
            </div>
            <div style={{fontFamily: MONO, fontSize: 26, color: C.text}}>{'}'}</div>
          </div>
        </In>
      ) : null}
      {S.on('35.0s') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform={`translate(${lerp(760, 520, cur)} ${lerp(980, 845, cur)}) rotate(${cur > 0.95 ? 6 * Math.sin((S.f - S.at('35.0s')) / 2) : 0})`}>
            <path d="M0,0 L0,34 L9,26 L16,40 L22,37 L15,24 L27,24 Z" fill={C.text} stroke={C.bg} strokeWidth={2} />
          </g>
          <text x={lerp(800, 560, cur)} y={lerp(990, 880, cur) + 34} fontFamily={FONT} fontSize={24} fontWeight={600} fill={C.dim}>client</text>
        </svg>
      ) : null}
      {S.on('s4') ? <Cap x={1260} y={680} at="s4" d={10} s={28} c={C.text} w={560}>{'clients may name it, never unfold it'}</Cap> : null}
      {S.on('40.2s') ? <Cap x={1260} y={745} at="40.2s" s={26} c={P.map} w={560}>{'every promise: a sentence about this table'}</Cap> : null}
    </>
  );
};

// ---------------------------------------------------------------- F06 The rule: a search tree
const kx = (k: number) => 960 + (k - 50) * 24;
const bx = (k: number) => 960 + (k - 6) * 130;
const AXY = 960;
/** S2-3: each node drops a plumb line to its key on an axis; the root's line becomes a wall with the left
    subtree to its left and the right to its right; the broken tree's lines cross. */
export const F06: React.FC = () => {
  const S = useS();
  const depth: Record<string, number> = {'50': 0, '30': 1, '70': 1, '40': 2, '35': 3};
  const ny = (d: number) => 600 + d * 88;
  const small = {w: 120, h: 52, s: 26};
  const swap = S.ease('s2', 16);
  const goneEmpty = S.ease('34.6s', 12);
  const wtO = 1 - swap;
  const nodes: TN[] = KEYS.map(k => ({id: k, k, v: 'v', x: kx(+k), y: ny(depth[k]), o: wtO, ...small}));
  const lineIn = S.ease(0, 20, 8);
  const wall = S.ease('s1', 12);
  const under = S.ease('16.4s', 10), over = S.ease('18.8s', 10);
  const every = (i: number) => S.on('21.0s', i * 8) ? 1 : 0;
  const plumbCol = (k: number) => (k < 50 && under > 0 ? C.blue : k > 50 && over > 0 ? C.violet : rgba(C.text, 0.6));
  // broken tree: 5 at the root, 7 on its left
  const b5 = S.sp('24.5s'), b7 = S.sp('25.8s');
  const fails = S.ease('28.0s', 10);
  const b5p = [1000, 640], b7p = [760, 760];
  // intersection of the two broken lines
  const l1 = [b5p[0], b5p[1] + 26, bx(5), AXY], l2 = [b7p[0], b7p[1] + 26, bx(7), AXY];
  const den = (l1[0] - l1[2]) * (l2[1] - l2[3]) - (l1[1] - l1[3]) * (l2[0] - l2[2]);
  const tI = ((l1[0] - l2[0]) * (l2[1] - l2[3]) - (l1[1] - l2[1]) * (l2[0] - l2[2])) / den;
  const ix = l1[0] + tI * (l1[2] - l1[0]), iy = l1[1] + tI * (l1[3] - l1[1]);
  const codeOut = S.ease('s3', 14);
  const brokenO = S.on('s2') ? 1 - goneEmpty : 0;
  return (
    <>
      <H color={C.violet}>The rule: a search tree</H>
      <CodeCard x={100} y={240} w={1720} s={22} gut out="s3" lines={[
        {t: 'spec fn well_formed(self) -> bool', m: 's'},
        {t: '    decreases self,', m: 's'},
        {t: '{', m: 's'},
        {t: '    &&& (forall |elem| Node::<V>::optional_as_map(self.left).dom().contains(elem) ==> elem < self.key)', m: 's', c: fails > 0 ? M.bad : undefined},
        {t: '    &&& (forall |elem| Node::<V>::optional_as_map(self.right).dom().contains(elem) ==> elem > self.key)', m: 's'},
        {t: '    &&& (match self.left { Some(left_node) => left_node.well_formed(), None => true })', m: 's'},
        {t: '    &&& (match self.right { Some(right_node) => right_node.well_formed(), None => true })', m: 's'},
        {t: '}', m: 's'},
      ]} hl={[{at: '7.0s', a: 4, b: 4, until: '10.6s'}, {at: '10.6s', a: 5, b: 5, until: '11.6s'}, {at: '11.6s', a: 6, b: 7, until: '22.0s'}, {at: '28.0s', a: 4, b: 4, c: M.bad}]} />
      {/* the axis */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: lineIn}}>
        <line x1={300} y1={AXY} x2={1620} y2={AXY} stroke={C.line} strokeWidth={4} strokeLinecap="round" />
        {wtO > 0.01 ? <g opacity={wtO}>
          {KEYS.map(k => {
            const x = kx(+k), y0 = ny(depth[k]) + 26;
            const isWall = k === '50' && wall > 0;
            const lit = every(['30', '70', '40', '35'].indexOf(k));
            return (
              <g key={k}>
                <line x1={x} y1={y0} x2={x} y2={lerp(y0, AXY, lineIn)} stroke={isWall ? C.gold : plumbCol(+k)} strokeWidth={isWall ? 6 : 3} strokeDasharray={isWall ? undefined : '6 6'} />
                {isWall ? <line x1={x} y1={AXY - 70 * wall} x2={x} y2={AXY + 30 * wall} stroke={C.gold} strokeWidth={8} strokeLinecap="round" /> : null}
                {k !== '50' && lit ? <rect x={x - 3} y={AXY - 40} width={6} height={60} fill={rgba(C.gold, 0.85)} rx={3} /> : null}
                <circle cx={x} cy={AXY} r={7} fill={C.text} />
                <text x={x} y={AXY + 40} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={C.dim}>{k}</text>
              </g>
            );
          })}
          {under > 0 ? <rect x={kx(28)} y={AXY - 16} width={(kx(50) - 10 - kx(28)) * under} height={32} rx={16} fill={rgba(C.blue, 0.25)} /> : null}
          {over > 0 ? <rect x={kx(50) + 10} y={AXY - 16} width={(kx(74) - kx(50) - 10) * over} height={32} rx={16} fill={rgba(C.violet, 0.25)} /> : null}
          {under > 0 ? <text x={kx(39)} y={AXY + 76} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.blue} opacity={under}>{'< 50'}</text> : null}
          {over > 0 ? <text x={kx(62)} y={AXY + 76} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.violet} opacity={over}>{'> 50'}</text> : null}
        </g> : null}
        {brokenO > 0 ? <g opacity={brokenO}>
          {[[5, b5p, b5, '24.5s'], [7, b7p, b7, '25.8s']].map(([k, p, sp, t]: any) => S.on(t) ? (
            <g key={k}>
              <line x1={p[0]} y1={p[1] + 26} x2={lerp(p[0], bx(k), Math.min(1, sp))} y2={lerp(p[1] + 26, AXY, Math.min(1, sp))} stroke={fails > 0 ? M.bad : rgba(C.text, 0.7)} strokeWidth={3} strokeDasharray="6 6" />
              <circle cx={bx(k)} cy={AXY} r={7} fill={C.text} opacity={sp} />
              <text x={bx(k)} y={AXY + 40} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={C.dim}>{k}</text>
            </g>
          ) : null)}
          {fails > 0 ? <circle cx={ix} cy={iy} r={14 * fails} fill={M.bad} /> : null}
        </g> : null}
      </svg>
      {wtO > 0.01 ? <Tree nodes={nodes} edges={WT_EDGES} /> : null}
      {brokenO > 0 ? <Tree nodes={[
        {id: '5', k: '5', v: 'v', x: b5p[0], y: b5p[1], o: S.on('24.5s') ? Math.min(1, b5 * 1.5) * brokenO : 0, ...small},
        {id: '7', k: '7', v: 'v', x: b7p[0], y: b7p[1], o: S.on('25.8s') ? Math.min(1, b7 * 1.5) * brokenO : 0, ...small, c: fails > 0 ? M.bad : undefined},
      ]} edges={[{a: '5', b: '7'}]} /> : null}
      {fails > 0 && brokenO > 0 ? <Cap x={1120} y={790} at="28.0s" s={28} c={M.bad}>lines cross: the first row fails</Cap> : null}
      <Illus x={1640} y={AXY - 16} at={8} />
      {S.on('34.6s') ? <Cap x={760} y={700} at="34.6s" s={30} c={C.dim} w={400} center>{'empty tree: no lines, nothing to cross'}</Cap> : null}
      {/* the two frames from S2-1, filled */}
      {S.on('s3') ? [['what it means', 'the view', '30.7s', 620], ['a search tree', 'well-formedness', '33.4s', 1300]].map(([a, b, k, x]) => (
        <div key={a as string} style={{position: 'absolute', left: (x as number) - 250, top: 260, width: 500, height: 170, borderRadius: 16, border: `3px ${S.on(k as string) ? 'solid' : 'dashed'} ${rgba(C.gold, 0.8)}`, background: rgba(C.gold, 0.05 + 0.07 * S.lin(k as string, 10)), opacity: codeOut}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.gold}}>{a}</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text, opacity: S.lin(k as string, 10)}}>{b}</div>
        </div>
      )) : null}
    </>
  );
};
