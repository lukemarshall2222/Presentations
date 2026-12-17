// Scenes for section 6: Well-formedness moves into the type
import React from 'react';
import {C, M, FONT, MONO, H, In, rgba, useS} from '../kit';
import {CodeCard} from '../verus';
import {Illus} from '../fx';
import {Tree, TN, CCard, Err, Cap, Seal, Boundary, ResLine, lerp, c01, P} from '../motifs';
import {CallGraph} from './s5';

/** The type name with the seal on it (recurring element 4). */
export const TypePlate: React.FC<{x: number; y: number; press?: number; crack?: number; o?: number; name?: string}> = ({x, y, press = 1, crack = 0, o = 1, name = 'TreeMap<V>'}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <div style={{width: 300, height: 70, borderRadius: 12, background: rgba(C.blue, 0.14), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', paddingLeft: 22, boxSizing: 'border-box', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>{name}</div>
    <Seal x={290} y={35} r={36} press={press} crack={crack} />
  </div>
);

/** A checkpoint barrier: two posts and an arm, down (closed) 1, up (open) 0. */
const Barrier: React.FC<{x: number; y: number; down: number; label?: string; red?: boolean}> = ({x, y, down, label, red}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 150, height: 70}}>
    <svg width={150} height={70} style={{overflow: 'visible'}}>
      <rect x={0} y={10} width={10} height={60} fill={C.slate} />
      <g transform={`rotate(${-80 * (1 - down)} 5 22)`}>
        <rect x={5} y={16} width={140} height={12} rx={6} fill={red ? M.bad : C.gold} />
        {[0, 1, 2, 3].map(i => <rect key={i} x={20 + i * 32} y={16} width={14} height={12} fill={C.bg} opacity={0.6} />)}
      </g>
    </svg>
    {label ? <div style={{position: 'absolute', left: 18, top: 34, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>{label}</div> : null}
  </div>
);

// ---------------------------------------------------------------- F16 A rule stamped on the type
/** S6-1: the seal is pressed on the type; a checkpoint barrier at every door where a TreeMap is made or
    changed, and assume rays to every use; bad() rolls up and the barrier drops. */
export const F16: React.FC = () => {
  const S = useS();
  const swapK = S.at('5.4s') + 16;
  const press = S.ease('8.9s', 14);
  const doors = S.ease('13.2s', 16);
  const rays = S.ease('18.4s', 16);
  const roll = S.ease('23.2s', 28);
  const drop = S.on('s4');
  const SX = 1570, SY = 305; // the seal
  const doorsY = [470, 580, 690];
  const B = {x: 1040, y: 800};
  return (
    <>
      <H color={C.gold}>A rule stamped on the type</H>
      <CodeCard x={100} y={240} w={880} s={23} gut lines={[
        {t: 'impl<V> TreeMap<V> {', m: 'e'},
        {t: '    #[verifier::type_invariant]', m: 's', at: '3.6s', c: C.gold},
        {t: '    pub closed spec fn well_formed(self) -> bool {', m: 's', out: swapK},
        {t: '    spec fn well_formed(self) -> bool {', m: 's', at: swapK},
        {t: '        match self.root {', m: 's'},
        {t: '            Some(node) => node.well_formed(),', m: 's'},
        {t: '            None => true,', m: 's'},
        {t: '        }', m: 's'},
        {t: '    }', m: 's'},
        {t: '}', m: 'e'},
      ]} marks={[{at: '5.4s', line: 3, a: 4, b: 15, c: M.bad, out: swapK}]} />
      {S.on('5.4s') && S.f < swapK + 20 ? (
        <div style={{position: 'absolute', left: 100 + 25 + 4 * 13.8, top: 240 + 13 + 2 * 33.35 + 6 + 160 * c01((S.f - swapK) / 20) ** 2, opacity: 1 - c01((S.f - swapK) / 20), fontFamily: MONO, fontSize: 23, color: M.bad, textDecoration: 'line-through', transform: `rotate(${18 * c01((S.f - swapK) / 20)}deg)`}}>pub closed</div>
      ) : null}
      <Cap x={100} y={600} at="5.4s" s={26} c={C.dim} w={880}>no pub: clients can't even name it</Cap>
      {/* the type, sealed */}
      <TypePlate x={1270} y={270} press={press} />
      {S.on('8.9s') ? <Cap x={1270} y={360} at="8.9s" s={24} c={C.gold}>a rule stamped on the type</Cap> : null}
      {/* checked at every door where a TreeMap is made or changed */}
      {doors > 0 ? <>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {doorsY.map((y, i) => <path key={i} d={`M${SX - 20},${SY + 40} Q${1230},${y - 40} ${1200},${y + 20}`} fill="none" stroke={rgba(C.gold, 0.6 * doors)} strokeWidth={3} strokeDasharray="6 8" />)}
        </svg>
        {doorsY.map((y, i) => <div key={i} style={{opacity: doors}}><Barrier x={1110} y={y - 20} down={1} label={['new', 'insert', 'delete'][i]} /></div>)}
        <Cap x={1090} y={410} at="13.2s" s={24} c={C.gold}>checked</Cap>
      </> : null}
      {/* assumed anywhere it is used */}
      {rays > 0 ? <>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {doorsY.map((y, i) => <line key={i} x1={SX} y1={SY + 36} x2={lerp(SX, 1640, rays)} y2={lerp(SY + 36, y + 14, rays)} stroke={rgba(C.gold, 0.5)} strokeWidth={6} strokeLinecap="round" />)}
        </svg>
        {doorsY.map((y, i) => (
          <div key={i} style={{position: 'absolute', left: 1650, top: y - 6, opacity: rays, display: 'flex', gap: 10, alignItems: 'center'}}>
            <span style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.blue}}>{['get', 'get_mut', 'clients'][i]}</span>
            <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 6, padding: '1px 8px'}}>assume</span>
          </div>
        ))}
        <Cap x={1650} y={410} at="18.4s" s={24} c={C.gold}>no requires</Cap>
      </> : null}
      {/* try to break it */}
      <CodeCard x={100} y={600} w={1000} s={22} at="s3" lines={[
        'pub fn bad(v1: V, v2: V) -> (s: Self) {',
        '    let leaf = Node::<V> { key: 7, value: v2, left: None, right: None };',
        '    TreeMap::<V> { root: Some(Box::new(Node::<V> {',
        '        key: 5, value: v1, left: Some(Box::new(leaf)), right: None })) }',
        '}',
      ]} />
      {S.on('s3') ? <>
        <Tree nodes={[
          {id: '5', k: '5', v: 'v1', x: lerp(1640, 1370, roll), y: B.y + 10, w: 110, h: 48, s: 24},
          {id: '7', k: '7', v: 'v2', x: lerp(1640, 1370, roll) - 70, y: B.y + 90, w: 110, h: 48, s: 24},
        ].map(n => ({...n, o: S.lin('s3', 10) * (S.on('s3', 40) ? 1 : 0)}))} edges={[{a: '5', b: '7'}]} />
      </> : null}
      {S.on('s3') ? <Barrier x={1110} y={B.y - 10} down={drop ? S.ease('s4', 8) : 0} label="bad()" red={drop} /> : null}
      <Err x={100} y={810} w={900} at="s4" d={4} rows={[
        'error: constructed value may fail to meet its declared type invariant',
        ' 68 |     spec fn well_formed(self) -> bool {',
        '    |          ----------------------------',
        {t: '                    type invariant declared here', c: M.bad},
      ]} res={[19, 1]} />
      {S.on('s4', 14) ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M${830},${890} C${1300},${900} ${1500},${600} ${SX},${SY + 40}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="2 8" strokeLinecap="round" opacity={S.lin('s4', 12, 14)} />
        </svg>
      ) : null}
      <Illus x={1060} y={930} at="13.2s" />
    </>
  );
};

// ---------------------------------------------------------------- F17 Asking for it: use_type_invariant
/** S6-2: new loses its well_formed line; get loses its requires and asks for the fact with
    use_type_invariant: a fact card is lowered from the seal on a cord. */
export const F17: React.FC = () => {
  const S = useS();
  const SX = 1570, SY = 305;
  const pass = S.ease('s1', 24);
  const LY = (l: number) => 450 + 13 + (l - 1) * 31.9 + 16;
  const delK = 's3';
  // the cord: down for the first ask, up after the line is deleted, down once more on "ask"
  const down1 = S.ease('15.5s', 24) * (1 - S.ease(delK, 14));
  const down2 = S.ease('32.3s', 18);
  const reach = S.ease('25.1s', 10);
  const down = Math.max(down1, down2);
  const callY = S.on(delK) ? LY(7) : LY(8);
  const cardY = lerp(SY + 60, callY - 20, down);
  return (
    <>
      <H color={C.teal}>Asking for it: use_type_invariant</H>
      <CCard x={100} y={240} w={700} s={22} out="2.8s" sig="pub fn new() -> (tree_map: Self)" hideReq
        ens={[{t: 'tree_map.well_formed(),', c: 'g'}, {t: 'tree_map@ == Map::<u64, V>::empty(),', c: 's'}]} />
      <CCard x={100} y={240} w={700} s={22} at="2.8s" sig="pub fn new() -> (s: Self)" hideReq ens={[{t: 's@ == Map::<u64, V>::empty()', c: 's'}]} />
      {/* checkpoint at new's exit (callback) */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: 830, top: 270, opacity: S.lin('s1', 8)}}>
          <svg width={160} height={90} style={{overflow: 'visible'}}>
            <rect x={0} y={20} width={10} height={60} fill={C.slate} />
            <g transform={`rotate(${-45 * c01(pass * 2)} 5 32)`}><rect x={5} y={26} width={140} height={12} rx={6} fill={C.gold} /></g>
          </svg>
          <div style={{position: 'absolute', left: lerp(-40, 120, pass), top: 76, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text, background: rgba(C.blue, 0.2), border: `2px solid ${C.blue}`, borderRadius: 8, padding: '2px 8px', whiteSpace: 'nowrap'}}>{'TreeMap { root: None }'}</div>
        </div>
      ) : null}
      {S.on('s1') ? <Cap x={830} y={390} at="s1" s={24} c={C.gold}>still checked on the way out</Cap> : null}
      <TypePlate x={1270} y={270} />
      <CodeCard x={100} y={450} w={1150} s={22} gut lines={[
        {t: 'pub fn get(&self, key: u64) -> Option<&V>', m: 'e'},
        {t: '    requires', m: 's', out: '12.0s'},
        {t: '        self.well_formed(),', m: 's', out: '12.0s', c: P.grey},
        {t: '    returns', m: 's'},
        {t: '        (if self@.dom().contains(key) { Some(&self@[key]) } else { None }),', m: 's'},
        {t: '{', m: 'e'},
        {t: '    proof { use_type_invariant(&*self); }', m: 'p', out: delK},
        {t: '    Node::<V>::get_from_optional(&self.root, key)', m: 'e', c: S.on('25.1s') ? M.bad : undefined},
        {t: '}', m: 'e'},
      ]} hl={[{at: '15.5s', a: 5, b: 5, c: C.teal, until: delK}]} />
      {S.on('15.5s') ? <Cap x={100} y={790} at="15.5s" s={24} c={C.teal} w={1150} out={delK}>{'use_type_invariant(&x): assume x\'s type invariant, here'}</Cap> : null}
      {/* cord and fact card */}
      {S.on('15.5s') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M${SX},${SY + 36} Q${SX - 60},${(SY + cardY) / 2} ${1080},${cardY + 4}`} fill="none" stroke={C.slate} strokeWidth={3} />
          </svg>
          {down > 0.02 ? <div style={{position: 'absolute', left: 840, top: cardY, opacity: c01(down * 3), fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 8, padding: '4px 12px', whiteSpace: 'nowrap', boxShadow: '0 8px 20px rgba(0,0,0,0.5)'}}>self.well_formed()</div> : null}
        </>
      ) : null}
      {reach > 0 && down2 < 0.05 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={760} y1={callY - 10} x2={760 + 120 * reach} y2={callY - 10 - 80 * reach} stroke={M.bad} strokeWidth={4} strokeDasharray="6 6" />
          <text x={900} y={callY - 100} fontFamily={FONT} fontSize={30} fontWeight={800} fill={M.bad} opacity={reach}>?</text>
        </svg>
      ) : null}
      <Err x={100} y={790} w={1150} at="25.1s" rows={[
        'error: precondition not satisfied',
        '238 |     node.is_some() ==> node.unwrap().well_formed(),',
        '    |     ---------------------------------------------- failed precondition',
      ]} res={[18, 1]} />
      {S.on('32.3s') ? <Cap x={1290} y={830} at="32.3s" s={28} c={C.gold} w={560}>you ask for it where you need it</Cap> : null}
      <Illus x={1600} y={420} at="15.5s" />
    </>
  );
};

// ---------------------------------------------------------------- F18 The interface, cleaned
const STEMS = [
  {n: 'new', leaf: 's@ == Map::<u64, V>::empty()', grey: 'tree_map.well_formed(),'},
  {n: 'insert', leaf: 'final(self)@ == old(self)@.insert(key, value),', grey: 'old(self).well_formed(),  final(self).well_formed(),'},
  {n: 'delete', leaf: 'final(self)@ == old(self)@.remove(key),', grey: 'old(self).well_formed(),  final(self).well_formed(),'},
  {n: 'get', leaf: '(if self@.dom().contains(key) { Some(&self@[key]) } else { None }),', grey: 'self.well_formed(),'},
  {n: 'get_mut', leaf: 'final(self).as_map() == old(self)@.insert(key, *final(r)),', grey: 'self.well_formed(),  final(self).well_formed()'},
];
/** S6-3: five stems in one planter, each with one lilac leaf; the grey suckers (well_formed lines) are
    pinched off; the call graph loses its grey lines; a client outside the module can't name well_formed. */
export const F18: React.FC = () => {
  const S = useS();
  const grey = S.ease('2.6s', 12);
  const pinchK = (i: number) => S.at('s1') + i * 6;
  const gone = (i: number) => c01((S.f - pinchK(i) - 4) / 6);
  const plant = 1 - S.ease('s3', 14);
  const graph = S.ease('s3', 16) * (1 - S.ease('s4', 14));
  const strip = (i: number) => S.ease('s3', 10, 8 + (3 - i) * 8);
  const mod = S.ease('s4', 18, 10);
  const reach = S.ease('27.6s', 16);
  const ry = (i: number) => 300 + i * 135;
  const pi = Math.max(0, Math.min(4, Math.floor((S.f - S.at('s1')) / 6)));
  const pinching = S.on('s1') && !S.on('s2', 6);
  return (
    <>
      <H color={C.violet}>The interface, cleaned</H>
      {plant > 0 ? (
        <div style={{opacity: plant}}>
          {/* the planter */}
          <div style={{position: 'absolute', left: 90, top: 250, width: 90, height: 690, borderRadius: 16, background: 'linear-gradient(90deg, #5a4128, #3e2c1b)', border: '3px solid #7a5838'}} />
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {STEMS.map((st, i) => {
              const y = ry(i), g = 1 - gone(i);
              return (
                <g key={i}>
                  <path d={`M180,${y} C260,${y - 6} 340,${y + 4} 420,${y}`} stroke="#5fae6a" strokeWidth={7} fill="none" strokeLinecap="round" />
                  <path d={`M300,${y + 2} L360,${y + 40}`} stroke={P.grey} strokeWidth={5} opacity={g * (0.55 + 0.45 * grey)} strokeLinecap="round" />
                  <ellipse cx={430} cy={y} rx={14} ry={8} fill="#5fae6a" />
                </g>
              );
            })}
          </svg>
          {STEMS.map((st, i) => (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: 200, top: ry(i) - 44, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.blue}}>{st.n}</div>
              <div style={{position: 'absolute', left: 452, top: ry(i) - 20, fontFamily: MONO, fontSize: 22, fontWeight: 600, color: C.text, background: rgba(P.map, 0.2), border: `2px solid ${P.map}`, borderRadius: '6px 22px 6px 22px', padding: '2px 14px', whiteSpace: 'nowrap'}}>{st.leaf}</div>
              <div style={{position: 'absolute', left: 372, top: ry(i) + 30, opacity: (1 - gone(i)) * (0.55 + 0.45 * grey), fontFamily: MONO, fontSize: 22, color: P.grey, whiteSpace: 'nowrap', background: grey ? rgba(P.grey, 0.12 * grey) : undefined, borderRadius: 6, padding: '0 8px'}}>{st.grey}</div>
            </React.Fragment>
          ))}
          {pinching ? (
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              <g transform={`translate(${312} ${ry(pi) + 12})`}>
                <rect x={-34} y={-60} width={24} height={64} rx={12} fill="#e8c4a0" stroke="#a37a55" strokeWidth={2} transform={`rotate(-20)`} />
                <rect x={12} y={-60} width={24} height={64} rx={12} fill="#e8c4a0" stroke="#a37a55" strokeWidth={2} transform={`rotate(20)`} />
              </g>
            </svg>
          ) : null}
          {S.on('9.2s') ? <Cap x={1260} y={880} at="9.2s" s={28} c={P.map}>five functions, no requires</Cap> : null}
          {S.on('14.6s') ? <Cap x={1260} y={930} at="14.6s" s={28} c={C.text}>callable at any time</Cap> : null}
          <Illus x={1660} y={250} />
        </div>
      ) : null}
      {graph > 0 ? (
        <div style={{opacity: graph}}>
          <CallGraph spread={() => 1} strip={strip} green={S.on('23.9s') ? 1 : 0} />
          {S.on('23.9s') ? <Cap x={260} y={840} at="23.9s" s={30} c={M.ok}>{'test2 → test_callee, no requires: verifies'}</Cap> : null}
          <Illus x={1600} y={250} t="for example" />
        </div>
      ) : null}
      {mod > 0 ? (
        <div style={{opacity: mod}}>
          <Boundary x={100} y={290} w={640} h={420} p={mod} label="mod tree" />
          <TypePlate x={240} y={440} />
          <div style={{position: 'absolute', left: 900, top: 330, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>another module</div>
          <div style={{position: 'absolute', left: 900, top: 380, fontFamily: MONO, fontSize: 26, color: C.text, background: '#111318', border: `2px solid ${C.line}`, borderRadius: 10, padding: '8px 16px'}}><span style={{color: M.pf, fontWeight: 700}}>assert</span>(tree_map.well_formed());</div>
          {reach > 0 ? (
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              <line x1={900} y1={406} x2={lerp(900, 752, reach)} y2={lerp(406, 470, reach)} stroke={S.on('30.6s') ? M.bad : C.gold} strokeWidth={5} strokeLinecap="round" />
              {reach >= 1 ? <line x1={744} y1={450} x2={744} y2={490} stroke={M.bad} strokeWidth={8} strokeLinecap="round" /> : null}
            </svg>
          ) : null}
          <Err x={900} y={480} w={920} at="30.6s" rows={[
            'error[E0624]: method `well_formed` is private',
            ' 71 |     spec fn well_formed(self) -> bool {',
            '    |          ---------------------------- private method defined here',
            '...',
            '392 |     assert(tree_map.well_formed());',
            '    |                     ^^^^^^^^^^^ private method',
          ]} />
          {S.on('30.6s') ? <Cap x={900} y={780} at="30.6s" d={8} s={30} c={C.gold}>the tree carries its own rule</Cap> : null}
        </div>
      ) : null}
    </>
  );
};
