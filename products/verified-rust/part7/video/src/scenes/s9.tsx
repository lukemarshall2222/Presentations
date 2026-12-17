// Scenes for section 9: Cloning
import React from 'react';
import {paper} from '@remotion/effects/paper';
import {C, M, FONT, MONO, H, In, rgba, useS} from '../kit';
import {CodeCard, Mark, paintRust} from '../verus';
import {Fx, Illus} from '../fx';
import {Tree, TN, MapT, Err, Cap, ResLine, Seal, lerp, c01, P, WT, WT_EDGES} from '../motifs';

// ---------------------------------------------------------------- F25 What can a clone promise?
const Die: React.FC<{x: number; y: number; face: string; roll?: number; hl?: boolean; o?: number}> = ({x, y, face, roll = 0, hl, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 70, height: 44, opacity: o, transform: `rotate(${roll * 25}deg)`, borderRadius: 9, background: '#f3efe6', border: `3px solid ${hl ? C.gold : '#b9b09b'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#2a2d35', boxShadow: hl ? `0 0 16px ${C.gold}` : '0 4px 10px rgba(0,0,0,0.4)'}}>{face}</div>
);
/** S9-1: two tables; the key column is pressed across in one stroke; each copied value is a rolling die of
    possibilities until a socket ties it to whatever V::clone promises. */
export const F25: React.FC = () => {
  const S = useS();
  const keys = ['k1', 'k2', 'k3'], vals = ['a', 'b', 'c'];
  const press = S.ease('9.0s', 14);
  const dice = S.on('s2');
  const plug = S.ease('25.3s', 14);
  const rolling = dice && !S.on('25.3s');
  const faceAt = (i: number) => {
    if (S.on('36.6s') && i === 0) return vals[i];
    if (S.on('17.4s')) return ['a″', 'b″', 'c″'][i];
    if (S.on('16.0s')) return ['a′', 'b′', 'c′'][i];
    return '?';
  };
  const RY = (i: number) => 520 + 52 + i * 54 + 27;
  return (
    <>
      <H color={C.violet}>What can a clone promise?</H>
      <CodeCard x={100} y={240} w={1720} s={22} gut lines={[
        {t: 'impl<K: Copy + TotalOrdered, V: Clone> Clone for TreeMap<K, V> {', m: 'e'},
        {t: '    fn clone(&self) -> (res: Self)', m: 'e'},
        {t: '        ensures self@.dom() =~= res@.dom(),', m: 's'},
        {t: '            forall |key| #[trigger] res@.dom().contains(key) ==>', m: 's'},
        {t: '                cloned::<V>(self@[key], res@[key]),', m: 's'},
      ]} hl={[{at: 's1', a: 1, b: 3, c: C.violet, until: 's2'}, {at: 's2', a: 4, b: 5, c: C.violet, until: 's3'}]} />
      <MapT x={200} y={520} w={340} s={26} rh={54} title="self@" rows={keys.map((k, i) => ({k, v: vals[i]}))} />
      <MapT x={1100} y={520} w={340} s={26} rh={54} title="res@" rows={keys.map((k, i) => ({k: press > (i + 1) / 4 ? k : ' ', v: ' '}))} />
      {/* the press: the key column sweeps across in one stroke */}
      {S.on('9.0s') && press < 1 ? <div style={{position: 'absolute', left: lerp(230, 1130, press), top: 570, width: 60, height: 170, borderRadius: 10, background: rgba(C.text, 0.25), border: `2px solid ${C.text}`}} /> : null}
      {S.on('9.0s') ? <Cap x={600} y={470} at="9.0s" s={26} c={C.text} w={460} center>{'K: Copy: identical keys'}</Cap> : null}
      {/* values: dice */}
      {dice ? keys.map((k, i) => (
        <Die key={k} x={1300} y={RY(i) - 22} face={faceAt(i)} roll={rolling ? Math.sin((S.f + i * 7) / 3) : 0} hl={S.on('36.6s') && i === 0} />
      )) : null}
      {dice && !S.on('s3') ? <Illus x={1460} y={600} /> : null}
      {S.on('16.0s') && !S.on('25.3s') ? <Cap x={1460} y={650} at="16.0s" s={24} c={C.dim} w={380}>{S.on('17.4s') ? 'or something different each time' : 'a clone might return something unequal'}</Cap> : null}
      {plug > 0 ? keys.map((k, i) => (
        <svg key={k} width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={548} y1={RY(i)} x2={lerp(548, 1094, plug)} y2={RY(i)} stroke={rgba(C.teal, 0.7)} strokeWidth={3} strokeDasharray="8 6" />
          <rect x={790} y={RY(i) - 13} width={60} height={26} rx={13} fill={C.bg} stroke={C.teal} strokeWidth={3} opacity={plug} />
        </svg>
      )) : null}
      {plug > 0 ? <Cap x={570} y={770} at="25.3s" s={26} c={C.teal} w={500} center>{'whatever V::clone promises'}</Cap> : null}
      {S.on('s3') ? (
        <In at="s3" x={200} y={840} w={1520}>
          <div style={{borderRadius: 14, background: '#111318', border: `2px solid ${C.violet}`, padding: '14px 22px', fontFamily: FONT, fontSize: 28, color: C.text}}>
            <span style={{fontFamily: MONO, color: C.violet, fontWeight: 700}}>cloned(a, b)</span>: b could be what <span style={{fontFamily: MONO}}>a.clone()</span> returns, or is <span style={{fontFamily: MONO}}>a</span> itself
          </div>
        </In>
      ) : null}
      {S.on('36.6s') ? <Cap x={1400} y={770} at="36.6s" s={26} c={C.gold} w={420}>a plain copy counts too</Cap> : null}
    </>
  );
};

// ---------------------------------------------------------------- F26 Three value types
type Row3 = {y: number; h: number; name: string; sheet: React.ReactNode; carbon: React.ReactNode; k: string};
/** S9-2: each value type's clone contract is written on a sheet; the tree's contract lies under it as a
    carbon copy (paper grain while pressed); the client's asserts take what the carbon carries. */
export const F26: React.FC = () => {
  const S = useS();
  const pressWin = (k: string) => { const t = (S.f - S.at(k)) / 40; return t > 0 && t < 1 ? t : -1; };
  const rows: Row3[] = [
    {y: 250, h: 150, name: 'u32', k: '5.2s', sheet: <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: '#2a2d35'}}>clone: specified as a copy</div>, carbon: <>each value: <b>==</b></>},
    {y: 430, h: 150, name: 'IntWrapper', k: '10.4s', sheet: <div style={{fontFamily: MONO, fontSize: 23, color: '#2a2d35', whiteSpace: 'pre'}}>{'fn clone(&self) -> (s: Self)\n    ensures s == *self'}</div>, carbon: <>each value: <b>==</b></>},
    {y: 610, h: 200, name: 'WeirdInt', k: '24.4s', sheet: <div style={{fontFamily: MONO, fontSize: 23, color: '#2a2d35', whiteSpace: 'pre'}}>{'ensures\n    s.int_value == self.int_value,\n'}<span style={{color: '#9a9282'}}>{'    other: (nothing)'}</span></div>, carbon: <>each value: <b>.int_value ==</b></>},
  ];
  const shown = (r: Row3, i: number) => S.on(['s1', 's2', 's3'][i]);
  const pressed = (r: Row3) => S.ease(r.k, 10);
  const slide = S.ease('18.0s', 16);
  const assertLine = (x: number, y: number, t: string, mk: 'ok' | 'bad' | null, at: string, w = 700) => (
    <In at={at} x={x} y={y} w={w} from="fade">
      <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 22, whiteSpace: 'pre', color: C.text}}>
        <span>{paintRust(t, t)}</span>
      </div>
    </In>
  );
  return (
    <>
      <H color={C.violet}>Three value types</H>
      <div style={{position: 'absolute', left: 100, top: 214, width: 1720, display: 'flex', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>
        <span style={{width: 520}}>the value type's clone</span><span style={{width: 460}}>the tree's clone, carbon copy</span><span>the client</span>
      </div>
      {rows.map((r, i) => {
        if (!shown(r, i)) return null;
        const pw = pressWin(r.k);
        const p = pressed(r);
        const sheet = (
          <div style={{position: 'relative', width: 480, height: r.h, borderRadius: 8, background: '#ece6d8', border: '2px solid #b9b09b', padding: '14px 18px', boxSizing: 'border-box', transform: `scale(${1 - 0.03 * Math.sin(Math.PI * c01(pw < 0 ? 0 : pw * 2))})`}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: '#6b5f45', marginBottom: 6}}>{r.name}</div>
            {r.sheet}
          </div>
        );
        return (
          <React.Fragment key={r.name}>
            <In at={['s1', 's2', 's3'][i]} x={100} y={r.y} w={480} from="left">
              <Fx x={0} y={0} w={480} h={r.h} effects={pw >= 0 ? [paper({amount: 0.55 * Math.sin(Math.PI * pw), colorFront: '#cfc6b2', colorBack: '#ffffff', contrast: 0.4, roughness: 0.5, fiber: 0.5, crumples: 0.25, folds: 0.3, seed: 6 + i})] : []}>{sheet}</Fx>
            </In>
            {p > 0 ? (
              <div style={{position: 'absolute', left: 620 + (i === 1 ? 0 : 0), top: r.y + 30, width: 420, height: 90, opacity: p, transform: i === 1 ? `translateX(${0}px)` : undefined}}>
                <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: '#1b2140', border: `2px solid ${rgba('#7f9bff', 0.6)}`}} />
                <div style={{position: 'absolute', left: 18, top: 24, fontFamily: MONO, fontSize: 24, color: '#9fb4ff', whiteSpace: 'nowrap'}}>{r.carbon}</div>
              </div>
            ) : null}
            {i === 1 && slide > 0 ? <div style={{position: 'absolute', left: lerp(620, 1080, slide), top: r.y + 30 + 0, width: 120, height: 90, borderRadius: 8, background: rgba('#1b2140', 0.8 * (1 - slide)), border: `2px dashed ${rgba('#7f9bff', 0.6 * (1 - slide))}`}} /> : null}
          </React.Fragment>
        );
      })}
      {/* clients */}
      {assertLine(1080, 300, 'assert(tree_map2@ =~= tree_map@);', 'ok', 's1')}
      <Mark x={1560} y={290} kind="ok" s={44} at="7.4s" />
      {assertLine(1080, 480, 'assert(tree_map2@ =~= tree_map@);', 'ok', 's2')}
      <Mark x={1560} y={470} kind="ok" s={44} at="18.0s" d={12} />
      {S.on('18.0s') ? <Cap x={1080} y={530} at="18.0s" s={24} c={C.dim} w={740}>{'never calls IntWrapper::clone; its contract still arrives'}</Cap> : null}
      {assertLine(1080, 640, 'assert(tree_map2@ =~= tree_map@);', 'bad', 's3')}
      <Mark x={1560} y={630} kind="bad" s={44} at="28.4s" />
      {S.on('28.4s') ? <ResLine x={1080} y={690} v={34} e={1} at="28.4s" s={22} /> : null}
      <CodeCard x={1060} y={760} w={760} s={22} at="s4" lines={[
        'assert(forall |k| #[trigger]',
        '    tree_map@.dom().contains(k) ==>',
        '    tree_map2@[k].int_value == tree_map@[k].int_value);',
      ]} hl={[{at: '31.2s', a: 3, b: 3, c: M.ok}]} />
      <Mark x={1060} y={890} kind="ok" s={44} at="31.2s" />
      {S.on('s4') ? <Cap x={100} y={850} at="s4" s={28} c={C.text} w={900}>exactly what each clone promises, through every key, and not one fact more</Cap> : null}
    </>
  );
};

// ---------------------------------------------------------------- F27 Implementing it
/** S9-3: the copy grows beside the tree node by node; the proof block lines up the key sets; the checkpoint
    and cord return for TreeMap::clone; Option's clone would close a cycle. */
export const F27: React.FC = () => {
  const S = useS();
  const sm = {w: 104, h: 46, s: 22};
  const O = WT(330, 300, 120, 78), Cc = WT(860, 300, 120, 78);
  const order = ['50', '30', '70', '40', '35'];
  const grow = (i: number) => S.ease('3.6s', 12, i * 12);
  const orig: TN[] = order.map(k => ({id: 'o' + k, k: 'K', v: 'v', x: O['n' + k][0], y: O['n' + k][1], kc: C.slate, ...sm}));
  const red = S.on('16.2s') && !S.on('s3');
  const copy: TN[] = order.map((k, i) => ({id: 'c' + k, k: 'K', v: 'v', x: Cc['n' + k][0], y: Cc['n' + k][1], kc: C.slate, o: grow(i), c: red && k === '50' ? M.bad : undefined, glow: red && k === '50' ? rgba(M.bad, 0.6) : undefined, ...sm}));
  const eo = (e: {a: string; b: string}, p: string) => ({a: p + e.a, b: p + e.b});
  const frameP = S.ease('s3', 14);
  const bar = S.on('20.9s') ? S.ease('20.9s', 10) * (1 - S.ease('23.0s', 10, 22)) : 0;
  const cord = S.ease('23.0s', 18) * (1 - S.ease('23.0s', 12, 40));
  const cyc = S.ease('30.7s', 40);
  const ring = S.ease('35.1s', 10);
  return (
    <>
      <H color={C.teal}>Implementing it</H>
      <div style={{position: 'absolute', left: 120, top: 236, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>original</div>
      <div style={{position: 'absolute', left: 650, top: 236, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>its clone</div>
      <Tree nodes={orig} edges={WT_EDGES.map(e => eo(e, 'o'))} />
      <Tree nodes={copy} edges={WT_EDGES.map(e => ({...eo(e, 'c'), o: c01(grow(order.indexOf(e.b)))}))} />
      {S.on('4.8s') && !S.on('s1') ? <div style={{position: 'absolute', left: 560, top: 286, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.teal, border: `2px solid ${C.teal}`, borderRadius: 14, padding: '0 10px', background: C.bg}}>V::clone</div> : null}
      {S.on('11.0s') && !S.on('s2') ? <>
        <div style={{position: 'absolute', left: 1140, top: 330, fontFamily: MONO, fontSize: 24, color: C.gold}}>{'left keys:  same set'}</div>
        <div style={{position: 'absolute', left: 1140, top: 370, fontFamily: MONO, fontSize: 24, color: C.gold}}>{'right keys: same set'}</div>
        <Cap x={1140} y={420} at="11.0s" s={24} c={C.gold}>key sets line up</Cap>
      </> : null}
      {frameP > 0 ? <div style={{position: 'absolute', left: 640, top: 250, width: 460, height: 320, borderRadius: 16, border: `3px solid ${C.blue}`, opacity: frameP}}>
        <div style={{position: 'absolute', left: 16, top: -18, background: C.bg, padding: '0 8px', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>new TreeMap</div>
      </div> : null}
      {S.on('20.9s') && !S.on('s4') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={606} y={340} width={10} height={70} fill={C.slate} />
          <g transform={`rotate(${-80 * (1 - bar)} 611 352)`}><rect x={611} y={346} width={90} height={12} rx={6} fill={C.gold} /></g>
        </svg>
      ) : null}
      {S.on('20.9s') && !S.on('s4') ? <Cap x={1140} y={330} at="20.9s" s={24} c={C.gold}>checked here too</Cap> : null}
      {cord > 0 ? <>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={540} y1={230} x2={540} y2={lerp(230, 480, cord)} stroke={C.slate} strokeWidth={3} />
        </svg>
        <div style={{position: 'absolute', left: 440, top: lerp(230, 480, cord), fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 8, padding: '3px 10px', opacity: c01(cord * 3)}}>self.well_formed()</div>
      </> : null}
      {/* code */}
      <CodeCard x={100} y={590} w={1060} s={22} gut out="s3" lines={[
        {t: 'let res = Node {', m: 'e'},
        {t: '    key: self.key,', m: 'e'},
        {t: '    value: self.value.clone(),', m: 'e'},
        {t: '    left: (match &self.left { … }),', m: 'e'},
        {t: '    right: (match &self.right { … }),', m: 'e'},
        {t: '};', m: 'e'},
        {t: 'proof {', m: 'p', out: 's2'},
        {t: '    assert(Node::optional_as_map(res.left).dom() =~=', m: 'p', out: 's2'},
        {t: '        Node::optional_as_map(self.left).dom());', m: 'p', out: 's2'},
        {t: '    assert(Node::optional_as_map(res.right).dom() =~=', m: 'p', out: 's2'},
        {t: '        Node::optional_as_map(self.right).dom());', m: 'p', out: 's2'},
        {t: '}', m: 'p', out: 's2'},
      ]} hl={[{at: '3.6s', a: 2, b: 2, until: '4.8s'}, {at: '4.8s', a: 3, b: 3, until: '6.9s'}, {at: '6.9s', a: 4, b: 5, until: 's1'}, {at: 's1', a: 7, b: 12, c: C.teal, until: 's2'}]} />
      <CodeCard x={100} y={590} w={1060} s={22} gut at="s3" out="s4" title="TreeMap::clone" lines={[
        {t: 'fn clone(&self) -> (res: Self)', m: 'e'},
        {t: '    ensures self@.dom() =~= res@.dom(), …', m: 's'},
        {t: '{', m: 'e'},
        {t: '    proof {', m: 'p'},
        {t: '        use_type_invariant(self);', m: 'p'},
        {t: '    }', m: 'p'},
        {t: '    TreeMap {', m: 'e'},
        {t: '        root: self.root.clone(),', m: 'e'},
        {t: '    }', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '23.0s', a: 4, b: 6, c: C.teal}]} />
      <CodeCard x={100} y={590} w={1060} s={22} gut at="s4" title="Node::clone, the children" lines={[
        {t: 'left: (match &self.left {', m: 'e'},
        {t: '    Some(node) => Some(Box::new((&**node).clone())),', m: 'e'},
        {t: '    None => None,', m: 'e'},
        {t: '}),', m: 'e'},
        {t: '', m: ''},
        {t: '// not: right: self.right.clone(),', m: ''},
      ]} hl={[{at: '30.7s', a: 1, b: 4, c: C.gold}]} />
      {/* errors */}
      <Err x={1200} y={590} w={620} at="16.2s" out="s3" rows={[
        'error: postcondition not satisfied',
        '493 | self.well_formed() ==> res.well_formed(),',
        '    | ' + '^'.repeat(40),
        {t: '    failed this postcondition', c: M.bad},
        '...',
        '516 | return res;',
        '    | ---------- at this exit',
      ]} res={[34, 1]} />
      <Cap x={1200} y={590} at="s3" out="22.5s" s={26} c={C.dim} w={620}>{'remove use_type_invariant(self), and:'}</Cap>
      <Err x={1200} y={640} w={620} at="s3" d={10} out="23.0s" wrap rows={[
        'error: constructed value may fail to meet its declared type invariant',
        ' 96 | spec fn well_formed(self) -> bool {',
        '    |      ----------------------------',
        {t: '     type invariant declared here', c: M.bad},
      ]} res={[34, 1]} />
      {S.on('23.0s', 30) && !S.on('s4') ? <ResLine x={1200} y={640} v={35} e={0} at="23.0s" s={22} /> : null}
      {S.on('s4') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {[['Node::clone', 1380, 300], ['Option::clone', 1680, 440], ['Node::clone', 1380, 520]].map(([t, x, y], i) => (
            <text key={i} x={x as number} y={y as number} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={700} fill={ring > 0 ? M.bad : C.text} opacity={c01(cyc * 3 - i)}>{t}</text>
          ))}
          <path d="M1460,310 Q1640,330 1650,415" fill="none" stroke={ring > 0 ? M.bad : C.dim} strokeWidth={3} strokeDasharray="6 6" opacity={c01(cyc * 3 - 0.5)} />
          <path d="M1640,455 Q1600,520 1470,515" fill="none" stroke={ring > 0 ? M.bad : C.dim} strokeWidth={3} strokeDasharray="6 6" opacity={c01(cyc * 3 - 1.5)} />
          {ring > 0 ? <ellipse cx={1530} cy={410} rx={300 * ring} ry={170 * ring} fill="none" stroke={M.bad} strokeWidth={5} /> : null}
        </svg>
      ) : null}
      <Err x={1200} y={610} w={620} at="35.1s" wrap rows={[
        'error: found a cyclic self-reference in a definition, which may result in nontermination',
        '506 | right: self.right.clone(),',
        '    |        ------------------',
        {t: '     may be part of cycle (node 2 of 3)', c: M.bad},
      ]} />
      <Illus x={1200} y={236} at="s4" />
      <Illus x={260} y={236} />
    </>
  );
};
