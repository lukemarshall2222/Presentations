// Scenes for section 5: The predicate the client carries
import React from 'react';
import {longShadows} from '@remotion/effects/long-shadows';
import {sphere} from '@remotion/effects/sphere';
import {C, M, FONT, MONO, H, In, Ring, rgba, useS, rnd} from '../kit';
import {CodeCard} from '../verus';
import {Fx, Illus} from '../fx';
import {Tree, TN, MapT, CCard, Err, Cap, ResLine, lerp, c01, P, WT, WT_EDGES} from '../motifs';

// ---------------------------------------------------------------- F13 A Map, as far as the client knows
const TEST = [
  'fn test() {',
  '    let mut tree_map = TreeMap::<bool>::new();',
  '    tree_map.insert(17, false);',
  '    tree_map.insert(18, false);',
  '    tree_map.insert(17, true);',
  '    assert(tree_map@ == map![17u64 => true, 18u64 => false]);',
  '    tree_map.delete(17);',
  '    assert(tree_map@ == map![18u64 => false]);',
  '    let elem17 = tree_map.get(17);',
  '    let elem18 = tree_map.get(18);',
  '    assert(elem17.is_none());',
  '    assert(elem18 == Some(&false));',
  '    *tree_map.get_mut(18).unwrap() = true;',
  '    assert(tree_map@ == map![18u64 => true]);',
  '}',
];
/** S5-1: the client faces a wall; the tree behind it throws a long shadow onto the wall, and the shadow is
    the map. The table changes line by line; six asserts counted. */
export const F13: React.FC = () => {
  const S = useS();
  const sh0 = S.at('4.7s'), f = S.f;
  const shP = c01((f - sh0) / 45);
  const shOn = f >= sh0 && f < sh0 + 96;
  const shFade = 1 - c01((f - sh0 - 66) / 30);
  const wallT = c01((f - sh0 - 50) / 30);
  const W = WT(215, 500, 70, 70);
  const sm = {w: 64, h: 40, s: 20};
  const nodes: TN[] = ['50', '30', '70', '40', '35'].map(k => ({id: k, k, x: W['n' + k][0], y: W['n' + k][1], ...sm}));
  const r17 = S.ease('8.6s', 12) * (1 - S.ease('s2', 14));
  const r18 = S.ease('10.1s', 12);
  const v17 = S.on('12.7s') ? 'true' : 'false';
  const v18 = S.on('24.2s') ? 'true' : 'false';
  const q17 = S.ease('s3', 14), q18 = S.ease('s3', 14, 30);
  const count = S.on('29.8s') ? Math.min(6, 1 + Math.floor((S.f - S.at('29.8s')) / 4)) : 0;
  return (
    <>
      <H color={C.violet}>A Map, as far as the client knows</H>
      {/* the wall */}
      <div style={{position: 'absolute', left: 1360, top: 250, width: 460, height: 700, borderRadius: 14, background: 'linear-gradient(90deg, #22252d, #2a2e38)', border: `2px solid ${C.line}`}} />
      <div style={{position: 'absolute', left: 1380, top: 266, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>the wall the client sees</div>
      {/* the tree, behind the client, lit from behind */}
      <div style={{position: 'absolute', left: 60, top: 380, width: 320, height: 330, borderRadius: 20, background: `radial-gradient(circle at 20% 50%, ${rgba(C.gold, 0.18)}, transparent 70%)`}} />
      <div style={{position: 'absolute', left: 100, top: 360, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>the tree</div>
      <Fx x={0} y={0} w={1920} h={1080} effects={shOn ? [longShadows({length: 1250 * shP, angle: 6, color: '#b39dff', opacity: 0.42 * shFade})] : []}>
        <Tree nodes={nodes} edges={WT_EDGES} />
      </Fx>
      <CodeCard x={400} y={240} w={900} s={22} lines={TEST} title="the client" hl={[
        {at: 's1', a: 3, b: 6, until: 's2'}, {at: 's2', a: 7, b: 8, until: 's3'}, {at: 's3', a: 9, b: 12, until: 's4'}, {at: 's4', a: 13, b: 14, until: 's5'},
      ]} />
      <div style={{opacity: wallT}}>
        <MapT x={1400} y={330} w={380} s={26} rh={52} title="tree_map@" rows={[
          {k: '17', v: v17, p: r17, key: '17', glow: S.on('12.7s') && !S.on('s2') ? 1 : 0},
          {k: '18', v: v18, p: r18, key: '18', glow: (S.on('s3', 30) && !S.on('s4')) || (S.on('24.2s') && !S.on('s5')) ? 1 : 0},
        ]} empty="{ }" />
      </div>
      {S.on('s3') && !S.on('s4') ? <>
        <div style={{position: 'absolute', left: lerp(1320, 1420, q17), top: 560, opacity: q17, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold}}>get(17) <span style={{color: C.text}}>→ None</span></div>
        <div style={{position: 'absolute', left: lerp(1320, 1420, q18), top: 620, opacity: q18, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold}}>get(18) <span style={{color: C.text}}>→ Some(&false)</span></div>
      </> : null}
      {S.on('12.7s') && !S.on('s2') ? <div style={{position: 'absolute', left: 1316, top: 240 + 13 + 5 * 31.9 + 11, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: M.ok}}>✓</div> : null}
      {count > 0 ? <>
        <In at="29.8s" x={400} y={800} from="fade"><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.text}}><span style={{color: M.ok, fontFamily: MONO}}>{count}</span> facts proved, not one about a node</div></In>
      </> : null}
      <Cap x={1380} y={900} at={0} s={24} c={C.dim} w={440}>the shadow is the map</Cap>
      <Illus x={100} y={740} at="4.7s" />
    </>
  );
};

// ---------------------------------------------------------------- F14 Your turn: a tree passed along
/** S5-2 (pause 1): the tree travels as a parcel tagged well-formed; at the function boundary the tag stays
    behind. */
export const F14: React.FC = () => {
  const S = useS();
  const CY = 250, LH = 23 * 1.45;
  const ly = (l: number) => CY + 2 + 23 * 0.5 + (l - 1) * LH + LH / 2;
  const go1 = S.ease('4.2s', 22), go2 = S.ease('s2', 26);
  const px = lerp(560, 860, go1), py = lerp(ly(3), lerp(ly(3), ly(8), go2), 1);
  const tagFall = S.ease('s2', 30, 12);
  const BY = (ly(4) + ly(6)) / 2;
  const tagY = go2 > 0 ? Math.min(BY - 30 + 200 * tagFall * tagFall, 1000) : py - 34;
  return (
    <>
      <H color={C.gold}>Your turn: a tree passed along</H>
      <CodeCard x={100} y={CY} w={980} s={23} lines={[
        'fn test2() {',
        '    let mut tree_map = TreeMap::<bool>::new();',
        '    test_callee(tree_map);',
        '}',
        '',
        'fn test_callee(tree_map: TreeMap<bool>) {',
        '    let mut tree_map = tree_map;',
        {t: '    tree_map.insert(25, true);', c: S.on('27.3s') ? M.bad : undefined},
        '    tree_map.insert(100, true);',
        '}',
      ]} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={110} y1={BY} x2={1070} y2={BY} stroke={rgba(C.gold, 0.6)} strokeWidth={3} strokeDasharray="10 8" />
      </svg>
      <div style={{position: 'absolute', left: 900, top: BY - 34, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.gold}}>function boundary</div>
      {/* the parcel */}
      <div style={{position: 'absolute', left: px, top: py - 22, width: 64, height: 44, borderRadius: 8, background: '#c9a46a', border: '3px solid #8a6420', boxShadow: '0 8px 18px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 28, top: 0, width: 6, height: '100%', background: '#8a6420'}} />
      </div>
      <div style={{position: 'absolute', left: px + 70 + (go2 > 0 ? 40 * tagFall : 0), top: tagY, opacity: 1 - c01(tagFall * 1.4 - 0.4), transform: `rotate(${30 * tagFall}deg)`, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.bg, background: M.ok, borderRadius: 8, padding: '2px 10px', whiteSpace: 'nowrap'}}>well-formed</div>
      <Illus x={100} y={640} />
      <CCard x={1120} y={380} w={700} s={22} sig="pub fn insert(&mut self, key: u64, value: V)"
        req={[{t: 'old(self).well_formed(),', c: 'g', glow: S.on('8.6s') ? 1 : 0, red: '30.6s'}]} ens={[{t: 'final(self)@ == old(self)@.insert(key, value),', c: 's'}]} />
      <Cap x={1120} y={600} w={700} at="s1" s={30} c={C.text}>{'Every TreeMap anyone can build is well-formed.'}</Cap>
      <Cap x={1120} y={650} w={700} at="s1" d={8} s={34} c={C.gold}>{'Does test_callee verify?'}</Cap>
      <Ring x={1760} y={160} />
      <Err x={100} y={700} w={980} at="27.3s" rows={[
        'error: precondition not satisfied',
        '138 |     old(self).well_formed(),',
        {t: '    |     ----------------------- failed precondition', at: '30.6s'},
        '...',
        '382 |     tree_map.insert(25, true);',
        '    |     ^^^^^^^^^^^^^^^^^^^^^^^^^',
      ]} res={[19, 1]} />
      {S.on('s2') ? <Cap x={1120} y={720} w={700} at="s2" s={30} c={M.bad}>No.</Cap> : null}
    </>
  );
};

// ---------------------------------------------------------------- F15 Why, and the cost of the fix
const GRID = Array.from({length: 40}, (_, i) => ({c: i % 8, r: Math.floor(i / 8), q: rnd('q' + i) < 0.35}));
const GraphN = [
  {id: 'run', t: 'fn run()', x: 260, y: 420},
  {id: 'load', t: 'fn load(t: TreeMap<bool>)', x: 760, y: 330},
  {id: 'update', t: 'fn update(t: TreeMap<bool>)', x: 760, y: 640},
  {id: 'report', t: 'fn report(t: TreeMap<bool>)', x: 1360, y: 330},
  {id: 'callee', t: 'fn test_callee(t: TreeMap<bool>)', x: 1360, y: 640},
];
const GraphE = [['run', 'load'], ['run', 'update'], ['load', 'report'], ['update', 'callee'], ['load', 'callee']];
export const CallGraph: React.FC<{spread: (i: number) => number; closed?: number; o?: number; green?: number; strip?: (i: number) => number}> = ({spread, closed = 0, o = 1, green = 0, strip}) => {
  const by: Record<string, any> = {};
  GraphN.forEach(n => (by[n.id] = n));
  return (
    <div style={{opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {GraphE.map(([a, b], i) => {
          const A = by[a], B = by[b];
          const isG = green > 0 && a === 'update' && b === 'callee';
          return <line key={i} x1={A.x + 230} y1={A.y + 45} x2={B.x - 12} y2={B.y + 45} stroke={isG ? M.ok : rgba(C.blue, 0.6)} strokeWidth={isG ? 6 : 3.5} />;
        })}
      </svg>
      {GraphN.map((n, i) => {
        const sp = i === 0 ? 0 : spread(i - 1) * (strip ? 1 - strip(i - 1) : 1);
        return (
          <div key={n.id} style={{position: 'absolute', left: n.x - 20, top: n.y, width: 480, boxSizing: 'border-box', borderRadius: 12, background: '#121419', border: `2px solid ${green > 0 && (n.id === 'callee' || n.id === 'update') ? M.ok : rgba(C.blue, 0.7)}`, padding: '10px 14px'}}>
            <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.blue, whiteSpace: 'nowrap'}}>{n.t}</div>
            <div style={{height: 34 * sp, overflow: 'hidden', opacity: sp, display: 'flex', alignItems: 'center', gap: 10}}>
              <span style={{fontFamily: MONO, fontSize: 22, color: P.grey, whiteSpace: 'nowrap'}}>requires t.well_formed(),</span>
              {closed > 0 ? <span style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.gold, opacity: closed, border: `2px solid ${C.gold}`, borderRadius: 6, padding: '0 6px'}}>closed</span> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};
/** S5-3: test_callee is checked against the whole world of callers at once (sphere); then the grey line
    spreads through a larger client's call graph. */
export const F15: React.FC = () => {
  const S = useS();
  const g0 = S.at('4.1s'), g1 = S.at('s1');
  const globe = S.f >= g0 && S.f < g1;
  const wrap = c01((S.f - g0) / 15);
  const settle = S.ease('s1', 14);
  const qs = S.ease('7.8s', 12);
  const pull = S.ease('s3', 20);
  const spread = (i: number) => S.ease('23.8s', 10, i * 10);
  const closed = S.ease('30.3s', 10);
  const grid = (
    <div style={{position: 'relative', width: 1100, height: 700}}>
      {GRID.map((g, i) => (
        <div key={i} style={{position: 'absolute', left: 10 + g.c * 136, top: 14 + g.r * 136, width: 120, height: 116, borderRadius: 12, background: '#1d2230', border: `2px solid ${rgba(C.blue, 0.7)}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4}}>
          <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.blue}}>caller</div>
          <div style={{width: 56, height: 30, borderRadius: 6, background: rgba(C.blue, 0.3), border: `2px solid ${C.blue}`}} />
          {g.q ? <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.gold, opacity: qs}}>?</div> : null}
        </div>
      ))}
    </div>
  );
  return (
    <>
      <H color={C.gold}>Why, and the cost of the fix</H>
      {pull < 1 ? (
        <div style={{opacity: 1 - pull}}>
          {S.on('4.1s') ? (
            globe ? (
              <Fx x={760} y={260} w={1100} h={700} style={{opacity: wrap}} effects={[sphere({radius: 330, rotationY: (S.f - g0) * 0.8, rotationX: -12, position: [0.5, 0.5], shading: 0.4})]}>{grid}</Fx>
            ) : (
              <div style={{position: 'absolute', left: 760, top: 260, width: 1100, height: 700, opacity: 0.18 * settle}}>{grid}</div>
            )
          ) : null}
          {S.on('4.1s') ? <Illus x={760} y={222} t="every possible caller · illustration" /> : null}
          {S.on('7.8s') && globe ? <Cap x={1180} y={940} at="7.8s" s={28} c={C.gold}>some TreeMap&lt;bool&gt;</Cap> : null}
          <CCard x={100} y={330} w={680} s={23} sig="fn test_callee(tree_map: TreeMap<bool>)" noReqLabel ens={[]}
            req={[{t: '— nothing about the tree —', color: C.dim, at: '13.0s', out: 's2'}, {t: 'requires', color: C.teal, at: 's2'}, {t: '    tree_map.well_formed(),', c: 'g', at: 's2', d: 0} as any]} />
          <Cap x={100} y={300} at={0} s={24} c={C.dim}>checked once, on its own</Cap>
          {S.on('s1') ? <Cap x={100} y={540} at="s1" s={28} c={C.text} w={640}>{'the solver can\'t assume the tree is well-formed'}</Cap> : null}
          {S.on('21.0s') ? <ResLine x={100} y={620} v={20} e={0} at="21.0s" /> : null}
        </div>
      ) : null}
      {pull > 0 ? <>
        <div style={{opacity: pull, transform: `scale(${lerp(1.15, 1, pull)})`, transformOrigin: '960px 560px'}}>
          <CallGraph spread={spread} closed={closed} />
        </div>
        <Illus x={1600} y={250} t="for example" />
        {S.on('30.3s') ? <Cap x={260} y={840} at="30.3s" s={28} c={C.gold} w={1400}>{'a predicate the client can\'t even read: it\'s closed'}</Cap> : null}
      </> : null}
      {S.on('s4') ? (
        <In at="s4" x={0} y={900} w={1920} from="up">
          <div style={{height: 96, background: rgba(C.gold, 0.16), borderTop: `3px solid ${C.gold}`, borderBottom: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 42, fontWeight: 800, color: C.gold}}>
            always true.{S.on('34.2s') ? <span style={{marginLeft: 18}}>Once, in one place?</span> : null}
          </div>
        </In>
      ) : null}
    </>
  );
};
