// Scenes for section 7: Changing an always-well-formed tree
import React from 'react';
import {skew} from '@remotion/effects/skew';
import {hue} from '@remotion/effects/hue';
import {C, M, FONT, MONO, H, In, rgba, useS} from '../kit';
import {CodeCard} from '../verus';
import {Fx, Illus} from '../fx';
import {Tree, TN, CCard, Err, Cap, Seal, Env, ResLine, lerp, c01, P, WT, WT_EDGES} from '../motifs';

const NOUNWIND_ERR = (call: string, col: number, line: string) => [
  'error: this function call takes a mutable reference to a field of a datatype with a user-defined type invariant; thus, this function should be marked `no_unwind`',
  ' 68 |     spec fn well_formed(self) -> bool {',
  '    |          ---------------------------- type invariant declared here',
  '...',
  `${line} |     ${call}`,
  '    |' + ' '.repeat(5 + col) + '^^^^',
  '    |' + ' '.repeat(5 + col - 20) + 'mutable reference to this place',
];

// ---------------------------------------------------------------- F19 Lift it out, work, put it back
/** S7-1: a panic halfway through would leave the tree out of true (skew); no_unwind can't be promised
    because Box::new allocates; so the tree is lifted onto a bench, worked on, and put back. */
export const F19: React.FC = () => {
  const S = useS();
  const F = {x: 100, y: 250, w: 600, h: 380};
  const sk0 = S.at('16.7s');
  const skT = (S.f - sk0) / 60;
  const skOn = skT > 0 && skT < 1;
  const skA = skOn ? 14 * Math.sin(Math.PI * Math.min(1, skT * 1.6)) * (1 - c01((skT - 0.6) / 0.4)) : 0;
  const crack = S.on('16.7s') && !S.on('s2') ? S.ease('16.7s', 12) : 0;
  const lift = S.ease('30.2s', 24), back = S.ease('37.1s', 24);
  const out = lift * (1 - back);
  const emptyIn = S.ease('30.2s', 16, 18) * (1 - S.ease('37.1s', 8));
  const hook = S.sp('35.2s');
  const W = WT(400, 340, 120, 70);
  const sm = {w: 100, h: 42, s: 22};
  const dy = 400 * out;
  const nodes: TN[] = ['50', '30', '70', '40', '35'].map(k => ({id: k, k, x: W['n' + k][0], y: W['n' + k][1] + dy, ...sm}));
  if (S.on('35.2s')) nodes.push({id: '60', k: '60', x: W.n70[0] - 50, y: W.n70[1] + 70 + (S.on('37.1s') ? dy : 400) - (1 - hook) * 30, o: Math.min(1, hook * 1.5), glow: rgba(C.gold, 0.5), ...sm});
  const edges = [...WT_EDGES, ...(S.on('35.2s') ? [{a: '70', b: '60'}] : [])];
  const half = S.on('14.3s') && !S.on('s2');
  const showTree = (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: F.w, height: F.h, borderRadius: 18, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.05)}} />
      <div style={{position: 'absolute', left: 20, top: -22, background: C.bg, padding: '0 10px', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>TreeMap</div>
      <Seal x={F.w - 40} y={0} r={30} crack={crack} />
      {emptyIn > 0 ? <div style={{position: 'absolute', left: 150, top: 150, opacity: emptyIn, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>root: None</div> : null}
      {emptyIn > 0 && S.on('33.4s') ? <div style={{position: 'absolute', left: 150, top: 200, opacity: S.lin('33.4s', 10), fontFamily: FONT, fontSize: 26, fontWeight: 700, color: M.ok}}>empty is well-formed</div> : null}
      <div style={{position: 'absolute', left: -F.x, top: -F.y}}>
        <Tree nodes={half ? nodes.map(n => (n.id === '40' ? {...n, x: n.x + 26, y: n.y + 14, rot: 22, c: M.bad} : n)) : nodes.filter(n => dy < 1 || n.id !== 'x')} edges={half ? edges.map(e => (e.b === '40' ? {...e, dash: true, o: 0.5} : e)) : edges} />
      </div>
      {half ? <div style={{position: 'absolute', left: W.n40[0] - F.x + 50, top: W.n40[1] - F.y - 70, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.bg, background: M.bad, borderRadius: 8, padding: '2px 12px'}}>panic</div> : null}
    </>
  );
  return (
    <>
      <H color={C.teal}>Lift it out, work, put it back</H>
      {/* the bench below the frame */}
      <div style={{position: 'absolute', left: F.x, top: 690, width: F.w, height: 290, borderRadius: 18, border: `2px dashed ${rgba(C.slate, 0.6)}`, background: rgba(C.slate, 0.05), opacity: S.ease('s3', 12)}} />
      {S.on('s3') ? <div style={{position: 'absolute', left: F.x + F.w + 20, top: 930, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.dim, opacity: S.ease('s3', 12)}}>let mut root (a local)</div> : null}
      {S.on('40.4s') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={F.x - 10} y1={668} x2={lerp(F.x - 10, F.x + F.w + 10, S.ease('40.4s', 14))} y2={668} stroke={C.gold} strokeWidth={4} strokeDasharray="12 8" />
          <text x={F.x + F.w + 20} y={704} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.gold} opacity={S.lin('40.4s', 10)}>out of sight</text>
        </svg>
      ) : null}
      <Fx x={F.x} y={F.y} w={F.w} h={F.h + 460} effects={skOn ? [skew({x: skA, y: skA * 0.3, origin: [0.5, 0.4]})] : []}>
        {showTree}
      </Fx>
      {S.on('5.0s') && !S.on('s1', 30) ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: 0.35 * S.lin('5.0s', 10)}}>
          <circle cx={400} cy={740} r={56} fill="none" stroke={C.text} strokeWidth={4} />
          <line x1={400} y1={740} x2={400} y2={702} stroke={C.text} strokeWidth={4} />
          <line x1={400} y1={740} x2={430} y2={750} stroke={C.text} strokeWidth={4} />
        </svg>
      ) : null}
      {S.on('5.0s') && !S.on('s1', 30) ? <Cap x={480} y={722} at="5.0s" s={24} c={C.dim}>any moment</Cap> : null}
      {/* first try */}
      <CodeCard x={780} y={250} w={1040} s={22} gut out="s2" title="pub fn insert: the obvious try" lines={[
        {t: 'proof { use_type_invariant(&*self); }', m: 'p'},
        {t: 'Node::<V>::insert_into_optional(&mut self.root, key, value);', m: 'e'},
      ]} marks={[{at: '10.2s', line: 2, a: 32, b: 46, c: C.gold}]} />
      {S.on('10.2s') && !S.on('s2') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M${1250},${345} Q${900},${260} ${lerp(1250, 440, S.ease('10.2s', 14))},${lerp(345, 330, S.ease('10.2s', 14))}`} fill="none" stroke={half ? M.bad : C.gold} strokeWidth={4} />
        </svg>
      ) : null}
      <Err x={780} y={420} w={1040} at="12.5s" out="s2" wrap rows={NOUNWIND_ERR('Node::<V>::insert_into_optional(&mut self.root, key, value);', 42, '143')}
        foot="(note: this check is currently implemented overly-conservatively …)" />
      <Cap x={780} y={890} at="17.6s" out="s2" s={26} c={C.text} w={1040}>{'so the call must be marked no_unwind: it never panics'}</Cap>
      {/* second try: no_unwind on the helper */}
      <CodeCard x={780} y={250} w={1040} s={22} gut at="s2" out="s3" lines={[
        {t: 'fn insert_into_optional(node: &mut Option<Box<Node<V>>>, key: u64, value: V)', m: 'e'},
        {t: '    …', m: 's'},
        {t: '    no_unwind', m: 's', c: C.teal},
        {t: '{', m: 'e'},
        {t: '    if node.is_none() {', m: 'e'},
        {t: '        *node = Some(Box::new(Node::<V> {', m: 'e'},
      ]} hl={[{at: '27.3s', a: 6, b: 6, c: C.amber}]} />
      {S.on('27.3s') && !S.on('s3') ? <Cap x={1500} y={455} at="27.3s" s={26} c={C.amber}>might unwind</Cap> : null}
      <Err x={780} y={540} w={1040} at="27.3s" d={10} out="s3" wrap rows={[
        'error: cannot show this call will not unwind, in function marked `no_unwind`',
        ' 96 |       *node = Some(Box::new(Node::<V> {',
        '...',
        '    | |______________^ call to alloc::boxed::impl&%0::new might unwind',
      ]} res={[18, 1]} />
      {/* the swap */}
      <CodeCard x={780} y={250} w={1040} s={22} gut at="s3" lines={[
        {t: 'pub fn insert(&mut self, key: u64, value: V)', m: 'e'},
        {t: '    ensures', m: 's'},
        {t: '        final(self)@ == old(self)@.insert(key, value),', m: 's'},
        {t: '{', m: 'e'},
        {t: '    proof { use_type_invariant(&*self); }', m: 'p'},
        {t: '    let mut root = None;', m: 'e'},
        {t: '    std::mem::swap(&mut root, &mut self.root);', m: 'e'},
        {t: '    Node::<V>::insert_into_optional(&mut root, key, value);', m: 'e'},
        {t: '    self.root = root;', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '30.2s', a: 6, b: 7, until: '35.2s'}, {at: '35.2s', a: 8, b: 8, until: '37.1s'}, {at: '37.1s', a: 9, b: 9, until: '40.4s'}]} />
      {S.on('38.5s') ? <ResLine x={780} y={640} v={19} e={0} at="38.5s" /> : null}
      {S.on('40.4s') ? <Cap x={780} y={720} at="40.4s" s={28} c={C.text} w={1040}>take the tree out of sight while you work on it</Cap> : null}
      {S.on('42.2s') ? <Cap x={780} y={780} at="42.2s" s={28} c={C.gold} w={1040}>delete: the same trick</Cap> : null}
      <Illus x={1600} y={960} at="5.0s" />
    </>
  );
};

// ---------------------------------------------------------------- F20 Writing through get_mut can't break the rule
/** S7-2: whatever is written through the envelope, only the value column changes (hue sweeps its colour);
    well_formed reads the keys only. The helpers can be no_unwind: they don't allocate. */
export const F20: React.FC = () => {
  const S = useS();
  const T: Record<string, [number, number]> = {'18': [420, 330], '12': [270, 450], '25': [570, 450], '15': [330, 570]};
  const vals: Record<string, string> = {'18': 'false', '12': 'true', '25': 'false', '15': 'true'};
  const NWd = 170;
  const pour = S.on('11.6s') ? (S.on('12.6s') ? '…' : S.on('12.2s') ? 'false' : 'true') : vals['18'];
  const h0 = S.at('12.6s');
  const hT = (S.f - h0) / 60;
  const hueOn = hT > 0 && hT < 1;
  const frame = S.ease('19.0s', 14);
  const scan = S.ease('29.6s', 30);
  const nodes: TN[] = Object.entries(T).map(([k, [x, y]]) => ({id: k, k, v: ' ', x, y, w: NWd, h: 56}));
  const edges = [{a: '18', b: '12'}, {a: '18', b: '25'}, {a: '12', b: '15'}];
  const valCol = (
    <>
      {Object.entries(T).map(([k, [x, y]]) => (
        <div key={k} style={{position: 'absolute', left: x + 9, top: y - 22, width: 72, height: 44}}>
          <div style={{width: 72, height: 44, borderRadius: 8, background: k === '18' ? '#3fa36b' : '#7a5fd0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: '#fff', filter: frame > 0 ? `grayscale(${frame})` : undefined, opacity: 1 - 0.4 * frame}}>{k === '18' ? pour : vals[k]}</div>
        </div>
      ))}
    </>
  );
  return (
    <>
      <H color={C.teal}>Writing through get_mut can't break the rule</H>
      <div style={{position: 'absolute', left: 120, top: 245, width: 640, height: 420, borderRadius: 18, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.04)}} />
      <div style={{position: 'absolute', left: 140, top: 228, background: C.bg, padding: '0 10px', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>TreeMap</div>
      <Seal x={725} y={252} r={30} />
      <Tree nodes={nodes.map(n => ({...n, kbg: undefined}))} edges={edges} />
      {/* key labels drawn in the left half; values in their own layer so hue touches only them */}
      <Fx x={0} y={0} w={900} h={700} effects={hueOn ? [hue({degrees: 360 * hT})] : []}>{valCol}</Fx>
      <Env x={T['18'][0] + 46} y={T['18'][1] - 62} w={74} q={S.on('7.2s') && !S.on('s1') ? 0.6 + 0.4 * Math.sin((S.f - S.at('7.2s')) / 3) : 0.5} />
      <div style={{position: 'absolute', left: T['18'][0] + 92, top: T['18'][1] - 80, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.teal}}>final(r)</div>
      {S.on('s1') ? <Cap x={120} y={690} at="s1" s={28} c={C.text} w={680}>{'true, false, anything: only the values change'}</Cap> : null}
      {/* well_formed's reading frame covers the key column only */}
      {frame > 0 ? <>
        {Object.entries(T).map(([k, [x, y]]) => <div key={k} style={{position: 'absolute', left: x - NWd / 2 - 6, top: y - 34 - 30 * (1 - frame), width: 94, height: 68, borderRadius: 10, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.1), opacity: frame}} />)}
        <Cap x={120} y={740} at="19.0s" s={28} c={C.violet} w={680}>well_formed reads only the keys</Cap>
      </> : null}
      <Illus x={130} y={620} at="s2" />
      {/* get_mut's ensures, first draft: the well_formed conjunct drops */}
      <CCard x={860} y={240} w={960} s={22} hideReq sig="pub fn get_mut(&mut self, key: u64) -> (ret: Option<&mut V>)" ens={[
        {t: 'Some(r) => old(self)@.dom().contains(key)', c: 's'},
        {t: '  && *r == old(self)@[key]', c: 's'},
        {t: '  && final(self).well_formed()', c: 'g', out: '24.2s'},
        {t: '  && final(self).as_map() == old(self)@.insert(key, *final(r)),', c: 's'},
      ]} />
      {/* the helper, no_unwind */}
      <CodeCard x={860} y={520} w={960} s={22} gut at="s3" out="s4" lines={[
        {t: 'fn get_mut_from_optional(node: &mut Option<Box<Node<V>>>, key: u64)', m: 'e'},
        {t: '    -> (ret: Option<&mut V>)', m: 'e'},
        {t: '    …', m: 's'},
        {t: '    no_unwind', m: 'p', c: C.teal},
        {t: '{', m: 'e'},
        {t: '    match node {', m: 'e'},
        {t: '        None => None,', m: 'e'},
        {t: '        Some(node) => { node.get_mut(key) }', m: 'e'},
      ]} />
      {S.on('29.6s') && !S.on('s4') ? <div style={{position: 'absolute', left: 870, top: lerp(660, 800, scan), width: 940, height: 4, background: C.gold, boxShadow: `0 0 16px ${C.gold}`, opacity: 1 - c01((scan - 0.9) * 10)}} /> : null}
      {S.on('29.6s', 32) && !S.on('s4') ? <Cap x={1500} y={480} at="29.6s" d={32} s={26} c={M.ok}>no allocation</Cap> : null}
      <Err x={830} y={520} w={990} at="34.6s" from="right" wrap rows={NOUNWIND_ERR('Node::<V>::get_mut_from_optional(&mut self.root, key)', 43, '354')} />
      {S.on('s4') && !S.on('34.6s') ? <Cap x={860} y={540} at="s4" s={26} c={C.dim}>{'remove the no_unwind mark…'}</Cap> : null}
    </>
  );
};
